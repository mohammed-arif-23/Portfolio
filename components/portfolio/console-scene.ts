import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { gsap } from 'gsap';

type Channel = { title: string; image: string };
type SceneOptions = { onReady: () => void; onFailure: () => void; onSelect: (index: number) => void };

const screenFragment = `
  uniform sampler2D previousFrame;
  uniform sampler2D nextFrame;
  uniform float progress;
  varying vec2 uvScreen;

  void main() {
    vec2 uv = uvScreen;
    vec2 pos = uv - 0.5;
    float sweep = progress * 1.32 - 0.16;
    float edge = uv.x + (uv.y - 0.5) * 0.16;
    float mask = 1.0 - smoothstep(sweep - 0.04, sweep + 0.04, edge);
    vec3 color = mix(texture2D(previousFrame, uv).rgb, texture2D(nextFrame, uv).rgb, mask);
    float light = 0.95 - 0.28 * dot(pos, pos) + 0.026 * sin(uv.y * 740.0);
    color *= light;
    color += vec3(0.19, 0.37, 0.88) * (1.0 - smoothstep(0.0, 0.023, abs(edge - sweep))) * sin(progress * 3.14159);
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

function textureFromCanvas(canvas: HTMLCanvasElement) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function mountConsole(host: HTMLElement, channels: Channel[], options: SceneOptions) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setClearColor(0, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4, 4, 3, -3, 0.1, 60);
  camera.position.set(4.3, 3.25, 10);
  camera.lookAt(0, .18, 0);
  const instrument = new THREE.Group();
  scene.add(instrument);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xa3a3e8, 2.15));
  const key = new THREE.DirectionalLight(0xffffff, 3.05);
  key.position.set(-4, 6, 7);
  const rim = new THREE.DirectionalLight(0x96a3ff, 3.25);
  rim.position.set(5, 3, -6);
  scene.add(key, rim);

  const ivory = new THREE.MeshStandardMaterial({ color: 0xe7e4df, roughness: .59 });
  const cobalt = new THREE.MeshStandardMaterial({ color: 0x3038db, roughness: .39, metalness: .12 });
  const edge = new THREE.MeshStandardMaterial({ color: 0x12132e, roughness: .67 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xa9a9c4, roughness: .35, metalness: .42 });
  const inactive = new THREE.MeshStandardMaterial({ color: 0x5b65b8, roughness: .45 });
  const active = new THREE.MeshStandardMaterial({ color: 0xbefca9, emissive: 0x91eea5, emissiveIntensity: .9, roughness: .35 });

  function box(w: number, h: number, d: number, x: number, y: number, z: number, material: THREE.Material, radius = .04) {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, radius), material);
    mesh.position.set(x, y, z);
    instrument.add(mesh);
    return mesh;
  }

  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = shadowCanvas.height = 128;
  const shadowContext = shadowCanvas.getContext('2d')!;
  const shadowGradient = shadowContext.createRadialGradient(64, 64, 8, 64, 64, 64);
  shadowGradient.addColorStop(0, 'rgba(11,12,55,.55)');
  shadowGradient.addColorStop(1, 'rgba(11,12,55,0)');
  shadowContext.fillStyle = shadowGradient;
  shadowContext.fillRect(0, 0, 128, 128);
  const shadowTexture = textureFromCanvas(shadowCanvas);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(7.9, 4.3), new THREE.MeshBasicMaterial({
    map: shadowTexture, transparent: true, depthWrite: false,
  }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(.3, -1.57, 0);
  scene.add(shadow);

  box(4.35, .22, 1.55, 0, -1.36, -.11, edge, .09);
  box(4.16, .16, 1.42, 0, -1.21, -.16, cobalt, .05);
  box(1.12, .55, .69, 0, -.97, -.26, steel, .08);
  box(4.67, 2.68, .84, 0, .53, -.35, cobalt, .2);
  box(4.57, 2.59, .23, 0, .53, .104, ivory, .12);
  box(4.16, 1.99, .15, -.015, .67, .24, edge, .1);
  for (let i = 0; i < 8; i++) {
    box(.118, .012, .014, -1.985 + i * .16, -.454, .225, steel, .004);
    box(.012, .019, .37, 2.325, 1.34 - i * .105, -.36, edge, .003);
  }
  const controlMesh = box(.34, .14, .04, 1.83, -.43, .25, cobalt, .015);
  box(.22, .017, .008, 1.83, -.43, .273, active, .004);
  const LEDs = channels.map((_, i) => box(.074, .05, .044, .93 + i * .19, -.43, .25, i === 0 ? active : inactive, .015));

  let disposed = false;
  let visible = false;
  let running = false;
  let firstFrame = false;
  let selected = 0;
  let desired = 0;
  let switchTween: gsap.core.Tween | undefined;
  let mouseX = 0;
  let mouseY = 0;
  let scrollAngle = 0;
  let depth = 0;
  let previousTime = 0;
  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 1000;
  screenCanvas.height = 500;
  const screenContext = screenCanvas.getContext('2d')!;
  screenContext.fillStyle = '#181c46';
  screenContext.fillRect(0, 0, 1000, 500);
  const empty = textureFromCanvas(screenCanvas);
  const uniforms = { previousFrame: { value: empty }, nextFrame: { value: empty }, progress: { value: 1 } };
  const display = new THREE.Mesh(
    new THREE.PlaneGeometry(3.99, 1.86),
    new THREE.ShaderMaterial({
      uniforms,
      toneMapped: false,
      vertexShader: 'varying vec2 uvScreen; void main(){ uvScreen=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: screenFragment,
    }),
  );
  display.position.set(-.015, .67, .324);
  instrument.add(display);
  const textures = new Map<number, THREE.CanvasTexture>();
  const loading = new Set<number>();
  const pick = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');

  function render(time = 0) {
    if (disposed) return;
    const dt = Math.min(.05, Math.max(.01, time - previousTime));
    previousTime = time;
    const settle = 1 - Math.exp(-dt * 9);
    instrument.rotation.y += (mouseX * .23 + scrollAngle - instrument.rotation.y) * settle;
    instrument.rotation.x += (mouseY * .15 - depth * .11 - instrument.rotation.x) * settle;
    instrument.position.y = Math.sin(time * 1.35) * .043 + depth * .29;
    renderer.render(scene, camera);
    if (!firstFrame && textures.has(desired)) {
      firstFrame = true;
      options.onReady();
    }
  }

  function syncTicker() {
    const shouldRender = !disposed && visible && !document.hidden;
    if (shouldRender === running) return;
    running = shouldRender;
    if (running) gsap.ticker.add(render);
    else gsap.ticker.remove(render);
  }

  function select(index: number) {
    desired = index;
    const texture = textures.get(index);
    if (texture) {
      if (uniforms.nextFrame.value === texture) return;
      if (switchTween?.isActive()) return;
      selected = index;
      LEDs.forEach((led, i) => { led.material = i === index ? active : inactive; });
      uniforms.previousFrame.value = uniforms.nextFrame.value;
      uniforms.nextFrame.value = texture;
      if (!firstFrame) {
        uniforms.previousFrame.value = texture;
        uniforms.progress.value = 1;
        render();
      } else {
        uniforms.progress.value = 0;
        switchTween = gsap.to(uniforms.progress, {
          value: 1, duration: .62, ease: 'power3.inOut', onComplete: () => {
            switchTween = undefined;
            if (selected !== desired) select(desired);
          },
        });
      }
      return;
    }
    if (loading.has(index)) return;
    loading.add(index);
    const image = new Image();
    image.onload = () => {
      if (disposed) return;
      const frame = document.createElement('canvas');
      frame.width = 1000;
      frame.height = 500;
      const ctx = frame.getContext('2d')!;
      ctx.fillStyle = '#151936';
      ctx.fillRect(0, 0, 1000, 500);
      const imageHeight = 449;
      const cropHeight = Math.min(image.height, image.width * imageHeight / 1000);
      const cropWidth = Math.min(image.width, image.height * 1000 / imageHeight);
      ctx.drawImage(image, (image.width - cropWidth) / 2, Math.max(0, (image.height - cropHeight) * .18), cropWidth, cropHeight, 0, 0, 1000, imageHeight);
      ctx.fillStyle = '#e0e9ff';
      ctx.font = '22px monospace';
      ctx.fillText(`0${index + 1} / ${channels[index].title.toUpperCase()}`, 25, 482);
      ctx.fillStyle = '#bbfaa5';
      ctx.fillRect(956, 468, 12, 12);
      textures.set(index, textureFromCanvas(frame));
      loading.delete(index);
      if (desired === index) select(index);
    };
    image.onerror = () => {
      loading.delete(index);
      if (!firstFrame) options.onFailure();
    };
    image.src = channels[index].image;
  }

  function getPointer(event: PointerEvent) {
    const bounds = canvas.getBoundingClientRect();
    pointer.set((event.clientX - bounds.left) / bounds.width * 2 - 1, -(event.clientY - bounds.top) / bounds.height * 2 + 1);
  }

  function move(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return;
    getPointer(event);
    mouseX = pointer.x;
    mouseY = -pointer.y;
    pick.setFromCamera(pointer, camera);
    canvas.style.cursor = pick.intersectObject(controlMesh).length ? 'pointer' : 'auto';
  }
  function leave() { mouseX = mouseY = 0; }
  function click(event: PointerEvent) {
    if (event.button !== 0) return;
    getPointer(event);
    pick.setFromCamera(pointer, camera);
    if (pick.intersectObject(controlMesh).length) options.onSelect((desired + 1) % channels.length);
  }

  function size() {
    const { clientWidth: width, clientHeight: height } = host;
    if (!width || !height) return;
    const aspect = width / height;
    const halfHeight = Math.max(2.04, 3.05 / aspect);
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setSize(width, height, false);
    if (visible) render();
  }
  function lost(event: Event) {
    event.preventDefault();
    options.onFailure();
  }

  host.append(canvas);
  size();
  const resize = new ResizeObserver(size);
  resize.observe(host);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncTicker();
  }, { rootMargin: '0px' });
  observer.observe(host);
  document.addEventListener('visibilitychange', syncTicker);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerleave', leave);
  canvas.addEventListener('pointerup', click);
  canvas.addEventListener('webglcontextlost', lost);

  return {
    select,
    setDepth(value: number) {
      depth = value;
      scrollAngle = value * -.28;
    },
    dispose() {
      disposed = true;
      syncTicker();
      switchTween?.kill();
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener('visibilitychange', syncTicker);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('pointerup', click);
      canvas.removeEventListener('webglcontextlost', lost);
      const materials = new Set<THREE.Material>();
      scene.traverse(object => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        materials.add(object.material);
      });
      materials.forEach(material => material.dispose());
      textures.forEach(texture => texture.dispose());
      shadowTexture.dispose();
      empty.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
