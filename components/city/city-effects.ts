import * as T from 'three';
import { SUN } from './city-materials';

export function createAtmosphere(renderer: T.WebGLRenderer) {
  const supportsHdr = renderer.extensions.has('EXT_color_buffer_float');
  const target = new T.WebGLRenderTarget(1, 1, {
    type: supportsHdr ? T.HalfFloatType : T.UnsignedByteType,
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
    samples: supportsHdr ? Math.min(renderer.capabilities.maxSamples, 2) : 0,
  });
  const scene = new T.Scene();
  const camera = new T.Camera();
  const geometry = new T.PlaneGeometry(2, 2);
  const material = new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      image: { value: target.texture }, depth: { value: target.depthTexture },
      inverseCamera: { value: new T.Matrix4() }, previousCamera: { value: new T.Matrix4() },
      cameraWorld: { value: new T.Vector3() }, sunDirection: { value: SUN },
      elapsed: { value: 0 }, motion: { value: 0 }, density: { value: .7 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: `
      uniform sampler2D image;
      uniform sampler2D depth;
      uniform mat4 inverseCamera;
      uniform mat4 previousCamera;
      uniform vec3 cameraWorld;
      uniform vec3 sunDirection;
      uniform float elapsed;
      uniform float motion;
      uniform float density;
      varying vec2 vUv;

      float hash(vec3 p) {
        return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
      }

      float noise(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = mix(hash(i), hash(i + vec3(1,0,0)), f.x);
        float b = mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x);
        float c = mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x);
        float d = mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x);
        return mix(mix(a, b, f.y), mix(c, d, f.y), f.z);
      }

      void main() {
        float rawDepth = texture2D(depth, vUv).r;
        vec4 homogeneous = inverseCamera * vec4(vUv * 2.0 - 1.0, rawDepth * 2.0 - 1.0, 1.0);
        vec3 hit = homogeneous.xyz / homogeneous.w;
        vec3 direction = normalize(hit - cameraWorld);
        vec3 color = texture2D(image, vUv).rgb;
        if (motion > 0.0) {
          vec4 previous = previousCamera * vec4(hit, 1.0);
          vec2 previousUv = previous.xy / max(previous.w, 0.001) * 0.5 + 0.5;
          vec2 flow = clamp((previousUv - vUv) * motion, vec2(-0.014), vec2(0.014));
          float weight = 1.0;
          for (int i = 1; i <= 4; i++) {
            vec2 uv = clamp(vUv + flow * float(i) * 0.25, vec2(0.002), vec2(0.998));
            float sampleWeight = (1.0 - smoothstep(0.003, 0.024, abs(texture2D(depth, uv).r - rawDepth))) * (0.29 - float(i) * 0.046);
            color += texture2D(image, uv).rgb * sampleWeight;
            weight += sampleWeight;
          }
          color /= weight;
        }

        float reach = min(length(hit - cameraWorld), 34.0);
        float stepLength = reach / 10.0;
        float fog = 0.0;
        for (int i = 0; i < 10; i++) {
          vec3 p = cameraWorld + (0.5 + float(i)) * stepLength * direction;
          vec3 axis = p - vec3(-5.0, 2.5, -2.0);
          float beam = exp(-pow((axis.x + axis.y * 1.6 + axis.z * 0.33) * 0.45, 2.0));
          float air = exp(-max(p.y + 0.6, 0.0) * 0.38);
          float local = 1.0 - smoothstep(8.0, 18.0, length(p.xz));
          float drift = noise(vec3(p.x * 0.43 + elapsed * 0.07, p.y * 0.7, p.z * 0.38));
          fog += stepLength * air * local * (0.0013 + 0.007 * beam * drift);
        }
        float phase = 0.55 + 0.45 * pow(max(0.0, dot(-direction, sunDirection)), 2.0);
        color = mix(color, vec3(1.0, 0.72, 0.43) * 1.23, min(fog * phase * density, 0.22));
        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const quad = new T.Mesh(geometry, material);
  quad.frustumCulled = false;
  scene.add(quad);
  const viewProjection = new T.Matrix4();
  let hasPrevious = false;

  return {
    resize(width: number, height: number) {
      target.setSize(width, height);
      hasPrevious = false;
    },
    render(world: T.Scene, view: T.PerspectiveCamera, time: number, shutter: number) {
      view.updateMatrixWorld();
      viewProjection.multiplyMatrices(view.projectionMatrix, view.matrixWorldInverse);
      const uniforms = material.uniforms;
      uniforms.inverseCamera.value.copy(viewProjection).invert();
      uniforms.cameraWorld.value.copy(view.position);
      uniforms.elapsed.value = time;
      uniforms.motion.value = hasPrevious ? shutter : 0;
      if (!hasPrevious) uniforms.previousCamera.value.copy(viewProjection);
      renderer.setRenderTarget(target);
      renderer.render(world, view);
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
      uniforms.previousCamera.value.copy(viewProjection);
      hasPrevious = true;
    },
    dispose() {
      target.dispose();
      geometry.dispose();
      material.dispose();
    },
  };
}

export function createDust() {
  const count = 76;
  const vertices = new Float32Array(count * 3);
  const phase = new Float32Array(count);
  const random = T.MathUtils.seededRandom;
  for (let i = 0; i < count; i++) {
    vertices[i * 3] = (random() - .5) * 18;
    vertices[i * 3 + 1] = random() * 4.8 + .25;
    vertices[i * 3 + 2] = (random() - .5) * 9;
    phase[i] = random() * 6.28;
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.BufferAttribute(vertices, 3));
  geometry.setAttribute('phase', new T.BufferAttribute(phase, 1));
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: { elapsed: { value: 0 }, pixelRatio: { value: 1 } },
    vertexShader: `
      attribute float phase;
      uniform float elapsed;
      uniform float pixelRatio;
      varying float strength;
      void main() {
        vec3 drift = position + vec3(
          sin(elapsed * 0.18 + phase) * 0.44,
          cos(elapsed * 0.27 + phase) * 0.17,
          sin(elapsed * 0.11 + phase) * 0.27
        );
        vec4 view = modelViewMatrix * vec4(drift, 1.0);
        strength = 0.18 + 0.25 * pow(sin(phase + elapsed * 0.32), 2.0);
        gl_PointSize = clamp(43.0 / -view.z, 1.0, 4.0) * pixelRatio;
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: `
      varying float strength;
      void main() {
        float dotShape = 1.0 - smoothstep(0.05, 0.5, length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(1.0, 0.79, 0.48, dotShape * strength);
      }`,
  });
  return { points: new T.Points(geometry, material), material };
}
