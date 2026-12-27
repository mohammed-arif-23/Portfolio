import * as T from 'three';

export const SUN = new T.Vector3(-0.67, 0.76, 0.46).normalize();

function noise(x: number, y: number, period: number) {
  const px = Math.floor(x), py = Math.floor(y);
  const fx = x - px, fy = y - py;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const cell = (a: number, b: number) => {
    const ix = ((a % period) + period) % period;
    const iy = ((b % period) + period) % period;
    const value = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453;
    return value - Math.floor(value);
  };
  return T.MathUtils.lerp(
    T.MathUtils.lerp(cell(px, py), cell(px + 1, py), sx),
    T.MathUtils.lerp(cell(px, py + 1), cell(px + 1, py + 1), sx),
    sy,
  );
}

function surfaceTextures() {
  const size = 128;
  const height = new Float32Array(size * size);
  const normalBytes = new Uint8Array(size * size * 4);
  const pbrBytes = new Uint8Array(normalBytes.length);
  const colorBytes = new Uint8Array(normalBytes.length);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      height[y * size + x] = .56 * noise(u * 9, v * 9, 9) +
        .29 * noise(u * 33, v * 33, 33) + .15 * noise(u * 81, v * 81, 81);
    }
  }

  const sample = (x: number, y: number) => height[((y + size) % size) * size + (x + size) % size];
  const normal = new T.Vector3();
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const h = sample(x, y);
      normal.set((sample(x - 1, y) - sample(x + 1, y)) * 1.6, (sample(x, y - 1) - sample(x, y + 1)) * 1.6, 1).normalize();
      normalBytes.set([(normal.x * .5 + .5) * 255, (normal.y * .5 + .5) * 255, normal.z * .5 * 255 + 127.5, 255], i);
      pbrBytes.set([195 + h * 60, 158 + h * 95, 255, 255], i);
      const value = 204 + h * 51;
      colorBytes.set([value, value, value, 255], i);
    }
  }

  const texture = (data: Uint8Array) => {
    const map = new T.DataTexture(data, size, size, T.RGBAFormat);
    map.wrapS = map.wrapT = T.RepeatWrapping;
    map.magFilter = T.LinearFilter;
    map.minFilter = T.LinearMipmapLinearFilter;
    map.generateMipmaps = true;
    map.needsUpdate = true;
    return map;
  };
  const albedo = texture(colorBytes);
  albedo.colorSpace = T.SRGBColorSpace;
  return { albedo, normal: texture(normalBytes), roughnessAo: texture(pbrBytes) };
}

export function createMaterials() {
  const textures = surfaceTextures();
  const stone = (color: number, roughness = .9) => new T.MeshStandardMaterial({
    color, roughness, map: textures.albedo, normalMap: textures.normal,
    normalScale: new T.Vector2(.32, .32), roughnessMap: textures.roughnessAo, aoMap: textures.roughnessAo,
    aoMapIntensity: .85,
  });
  const solid = (color: number, roughness = .72) => new T.MeshStandardMaterial({ color, roughness });
  const sheet = new T.MeshPhysicalMaterial({
    color: 0xf8d6a3, metalness: 0, roughness: .61, side: T.DoubleSide,
    opacity: .89, transparent: true, depthWrite: false,
  });
  // Thin-sheet transmission tints back-light without adding a second material pass.
  sheet.onBeforeCompile = (shader) => {
    shader.uniforms.sunDirection = { value: SUN };
    shader.fragmentShader = 'uniform vec3 sunDirection;\n' + shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `vec3 sunInView = normalize((viewMatrix * vec4(sunDirection, 0.0)).xyz);
      float transmission = pow(max(0.0, dot(-normal, sunInView)), 1.6) * 0.3;
      outgoingLight += diffuseColor.rgb * vec3(1.0, 0.48, 0.19) * (0.09 + transmission);
      #include <opaque_fragment>`,
    );
  };
  return {
    textures,
    plinth: stone(0xb8a58d), concrete: stone(0xd9c6aa), cream: stone(0xf0dec1),
    paving: stone(0xb6a589), sand: stone(0xab9678), asphalt: stone(0x655f52),
    ground: solid(0xc6bba8), edge: solid(0x8d7762), green: solid(0x375b4e, .43),
    dark: solid(0x273c37, .42), orange: solid(0xb96d3f), trim: solid(0xcfb49a),
    glass: new T.MeshPhysicalMaterial({ color: 0x567570, metalness: .2, roughness: .29, clearcoat: .32 }),
    glassLit: new T.MeshStandardMaterial({ color: 0x70928b, roughness: .35, emissive: 0x324640, emissiveIntensity: .34 }),
    foliage: [solid(0x5d6441), solid(0x68734b), solid(0x8a8661), solid(0xa78a60)],
    bark: solid(0x736046), sheet,
    screen: new T.MeshStandardMaterial({ color: 0xebd8a5, roughness: .46, emissive: 0xaa7429, emissiveIntensity: .28 }),
    panelInk: solid(0x4d6456),
    signal: new T.MeshStandardMaterial({ color: 0xffba68, emissive: 0xff8a32, emissiveIntensity: 1.3, roughness: .52 }),
  };
}

export function createHdrSky() {
  const width = 192, height = 96;
  const pixels = new Uint16Array(width * height * 4);
  const direction = new T.Vector3();
  const zenith = new T.Color('#b7cdd6'), horizon = new T.Color('#f9e4c1'), ground = new T.Color('#a69279');
  const light = new T.Color('#fff1d7');
  const color = new T.Color();

  for (let y = 0; y < height; y++) {
    const lat = ((y + .5) / height - .5) * Math.PI;
    const elevation = Math.sin(lat), horizontal = Math.cos(lat);
    for (let x = 0; x < width; x++) {
      const u = (x + .5) / width;
      const azimuth = (u - .5) * Math.PI * 2;
      direction.set(Math.cos(azimuth) * horizontal, elevation, Math.sin(azimuth) * horizontal);
      color.copy(ground).lerp(horizon, T.MathUtils.smoothstep(elevation, -.22, .17));
      color.lerp(zenith, T.MathUtils.smoothstep(elevation, .03, .9) * .84);
      const clouds = Math.max(0, noise(u * 22, y / height * 17, 22) - .5)
        * T.MathUtils.smoothstep(elevation, .07, .38) * .36;
      color.lerp(light, clouds);
      const sun = Math.max(0, direction.dot(SUN));
      const radiance = 1.4 * sun ** 16 + 23 * sun ** 455;
      color.r += light.r * radiance;
      color.g += light.g * radiance;
      color.b += light.b * radiance;
      const offset = (y * width + x) * 4;
      pixels[offset] = T.DataUtils.toHalfFloat(color.r);
      pixels[offset + 1] = T.DataUtils.toHalfFloat(color.g);
      pixels[offset + 2] = T.DataUtils.toHalfFloat(color.b);
      pixels[offset + 3] = T.DataUtils.toHalfFloat(1);
    }
  }
  const sky = new T.DataTexture(pixels, width, height, T.RGBAFormat, T.HalfFloatType);
  sky.mapping = T.EquirectangularReflectionMapping;
  sky.magFilter = sky.minFilter = T.LinearFilter;
  sky.needsUpdate = true;
  return sky;
}
