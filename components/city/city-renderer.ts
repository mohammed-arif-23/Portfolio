import * as T from 'three';
import { createAtmosphere, createDust } from './city-effects';
import { createHdrSky, createMaterials, SUN } from './city-materials';
import { createCity, DISTRICT_X } from './city-model';

const overviewPosition = new T.Vector3(9.0, 9.65, 20.7);
const overviewTarget = new T.Vector3(0, .03, -.08);
const fixedOffset = new T.Vector3(4.86, 3.32, 7.35);
const cutawayOffset = new T.Vector3(3.52, 2.73, 6.26);

export function mountCity(host: HTMLDivElement, onContextLost: () => void) {
  const desktop = window.matchMedia('(min-width: 780px) and (pointer: fine)').matches;
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.07;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  host.append(renderer.domElement);

  const world = new T.Scene();
  const sky = createHdrSky();
  const pmrem = new T.PMREMGenerator(renderer);
  const environment = pmrem.fromEquirectangular(sky);
  world.environment = environment.texture;
  world.environmentIntensity = .75;
  world.background = sky;
  world.backgroundBlurriness = .054;
  world.backgroundIntensity = .83;
  const fill = new T.HemisphereLight(0xffeddb, 0x817261, 1.08);
  world.add(fill);
  const sunlight = new T.DirectionalLight(0xffdfb1, 2.48);
  sunlight.position.copy(SUN).multiplyScalar(15);
  sunlight.castShadow = true;
  const shadowSize = desktop ? 2048 : 1024;
  sunlight.shadow.mapSize.set(shadowSize, shadowSize);
  sunlight.shadow.camera.left = -13;
  sunlight.shadow.camera.right = 13;
  sunlight.shadow.camera.top = 10;
  sunlight.shadow.camera.bottom = -10;
  sunlight.shadow.camera.near = .5;
  sunlight.shadow.camera.far = 35;
  sunlight.shadow.normalBias = .019;
  sunlight.shadow.bias = -.00053;
  sunlight.shadow.radius = desktop ? 3 : 2;
  world.add(sunlight);

  const materials = createMaterials();
  const model = createCity(materials);
  world.add(model.world);
  const sweep = new T.Mesh(new T.PlaneGeometry(100, 100), materials.ground);
  sweep.position.y = -.19;
  sweep.rotation.x = -Math.PI / 2;
  sweep.receiveShadow = true;
  world.add(sweep);
  const dust = createDust();
  world.add(dust.points);
  const effect = desktop ? createAtmosphere(renderer) : null;

  const camera = new T.PerspectiveCamera(35, 1, .09, 65);
  camera.position.copy(overviewPosition);
  camera.lookAt(overviewTarget);

  const currentTarget = overviewTarget.clone();
  const currentPosition = overviewPosition.clone();
  const desiredTarget = new T.Vector3();
  const desiredPosition = new T.Vector3();
  const cursor = new T.Vector2();
  const renderSize = new T.Vector2();
  const planetFocus = [0, .285, .55, .79];
  let active = 0;
  let showInterior = false;
  let signalProgress = 0;
  let frame = 0;
  let previousTime = 0;
  let time = 0;
  let visible = true;
  let tabVisible = !document.hidden;
  let disposed = false;
  let field = 35;
  let quality = 1;
  let slowFrames = 0;

  function resize() {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    const pixelBudget = desktop ? 1050000 : 370000;
    const budgetRatio = Math.sqrt(pixelBudget / (width * height));
    const ratio = Math.min(window.devicePixelRatio || 1, desktop ? 1.45 : 1.2, budgetRatio) * quality;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    renderer.getDrawingBufferSize(renderSize);
    effect?.resize(renderSize.x, renderSize.y);
    dust.material.uniforms.pixelRatio.value = ratio;
    renderer.shadowMap.needsUpdate = true;
  }

  function draw(now: number) {
    frame = 0;
    if (disposed || !visible || !tabVisible) return;
    frame = requestAnimationFrame(draw);
    const movingCamera = currentPosition.distanceToSquared(desiredPosition) > .0006;
    const limit = desktop && movingCamera ? 14 : 29;
    const interval = previousTime ? now - previousTime : 0;
    if (previousTime && interval < limit) return;
    if (interval > 49 && interval < 400) slowFrames++;
    else slowFrames = Math.max(0, slowFrames - 1);
    if (slowFrames >= 13 && quality > .64) {
      quality = Math.max(.64, quality * .8);
      slowFrames = 0;
      resize();
    }
    const shadowTick = Math.floor(time * 20);
    const dt = Math.min(.18, previousTime ? interval / 1000 : 1 / 60);
    previousTime = now;
    time += dt;

    if (active) {
      const x = DISTRICT_X[active - 1];
      desiredTarget.set(x, showInterior ? 1.15 : 1.37, showInterior ? 1.65 : .76);
      desiredPosition.copy(desiredTarget).add(showInterior ? cutawayOffset : fixedOffset);
    } else {
      desiredTarget.copy(overviewTarget);
      desiredPosition.copy(overviewPosition);
    }
    const damp = 1 - Math.exp(-dt * 3.6);
    currentTarget.lerp(desiredTarget, damp);
    currentPosition.lerp(desiredPosition, damp);
    camera.position.copy(currentPosition);
    if (!active && desktop) {
      camera.position.x += cursor.x * .16;
      camera.position.y += cursor.y * .09;
    }
    camera.lookAt(currentTarget);
    const viewHeight = active
      ? Math.max(showInterior ? 3.95 : 4.73, (showInterior ? 5.2 : 6.45) / camera.aspect)
      : Math.max(8.0, 19.9 / camera.aspect);
    const nextField = T.MathUtils.radToDeg(2 * Math.atan(viewHeight / (2 * currentPosition.distanceTo(currentTarget))));
    field = T.MathUtils.lerp(field, nextField, 1 - Math.exp(-dt * 5.2));
    if (Math.abs(camera.fov - field) > .002) {
      camera.fov = field;
      camera.updateProjectionMatrix();
    }

    for (let i = 0; i < model.panels.length; i++) {
      const lift = showInterior && i + 1 === active ? 1 : 0;
      const housing = model.roofs[i];
      const restY = housing.userData.restY as number;
      const target = restY + lift * .77;
      if (Math.abs(housing.position.y - target) > .003) {
        housing.position.y = T.MathUtils.lerp(housing.position.y, target, damp);
        if (Math.floor(time * 20) !== shadowTick) renderer.shadowMap.needsUpdate = true;
      }
      const panel = model.panels[i];
      const scale = T.MathUtils.lerp(panel.userData.scale ?? 0, lift, damp);
      panel.userData.scale = scale;
      panel.visible = scale > .021;
      panel.children.forEach((layer, index) => {
        const reveal = T.MathUtils.smoothstep(scale, index * .16, .65 + index * .16);
        layer.visible = reveal > .003;
        layer.position.y = index * .13 - (1 - reveal) * .38;
        layer.scale.setScalar(Math.max(.001, reveal));
      });
    }

    const signalDestination = active ? planetFocus[active] : (time * .074) % 1;
    if (!active && signalProgress > .9 && signalDestination < .08) signalProgress = 0;
    signalProgress = T.MathUtils.lerp(signalProgress, signalDestination, 1 - Math.exp(-dt * 5));
    model.path.getPointAt(signalProgress, model.signal.position);
    model.signal.position.y += .053;
    dust.material.uniforms.elapsed.value = time;

    if (effect) {
      const moving = currentPosition.distanceToSquared(desiredPosition) > .0006;
      effect.render(world, camera, time, moving ? Math.min(.72, .013 / dt) : 0);
    } else {
      renderer.render(world, camera);
    }
  }

  function resume() {
    if (!frame && !disposed && visible && tabVisible) {
      previousTime = 0;
      frame = requestAnimationFrame(draw);
    }
  }

  const visibility = () => {
    tabVisible = !document.hidden;
    resume();
  };
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    resume();
  });
  const bounds = new ResizeObserver(resize);
  const pointer = (event: PointerEvent) => {
    if (!desktop || event.pointerType === 'touch') return;
    const rect = host.getBoundingClientRect();
    cursor.set((event.clientX - rect.left) / rect.width * 2 - 1, (event.clientY - rect.top) / rect.height * 2 - 1);
  };
  const pointerLeave = () => cursor.set(0, 0);
  const lost = (event: Event) => {
    event.preventDefault();
    visible = false;
    onContextLost();
  };

  document.addEventListener('visibilitychange', visibility);
  host.addEventListener('pointermove', pointer);
  host.addEventListener('pointerleave', pointerLeave);
  renderer.domElement.addEventListener('webglcontextlost', lost);
  bounds.observe(host);
  intersection.observe(host);
  resize();
  field = T.MathUtils.radToDeg(2 * Math.atan(Math.max(8, 19.9 / camera.aspect) / (2 * currentPosition.distanceTo(currentTarget))));
  camera.fov = field;
  camera.updateProjectionMatrix();
  resume();

  return {
    setView(index: number, cutaway: boolean) {
      active = T.MathUtils.clamp(index, 0, DISTRICT_X.length);
      showInterior = cutaway && active > 0;
      resume();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(frame);
      bounds.disconnect();
      intersection.disconnect();
      document.removeEventListener('visibilitychange', visibility);
      host.removeEventListener('pointermove', pointer);
      host.removeEventListener('pointerleave', pointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', lost);
      const geometries = new Set<T.BufferGeometry>();
      const surfaces = new Set<T.Material>();
      const textures = new Set<T.Texture>();
      world.traverse((object) => {
        if (!(object instanceof T.Mesh || object instanceof T.Points)) return;
        geometries.add(object.geometry);
        for (const surface of Array.isArray(object.material) ? object.material : [object.material]) {
          surfaces.add(surface);
          for (const value of Object.values(surface)) if (value instanceof T.Texture) textures.add(value);
        }
        if (object instanceof T.InstancedMesh) object.dispose();
      });
      geometries.forEach((geometry) => geometry.dispose());
      surfaces.forEach((surface) => surface.dispose());
      textures.forEach((texture) => texture.dispose());
      effect?.dispose();
      sunlight.shadow.dispose();
      environment.dispose();
      sky.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
