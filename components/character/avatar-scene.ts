import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { StoryId } from './stories';

type Hooks = {
  ready: () => void;
  progress: (ratio: number) => void;
  fail: () => void;
  select: (story: StoryId) => void;
};

const modelUrl = '/models/arif-avatar.glb';

function objectProps(scene: T.Scene) {
  const cube = new RoundedBoxGeometry(1, 1, 1, 3, .13);
  const line = new RoundedBoxGeometry(1, 1, 1, 2, .19);
  const painted = (color: number) => new T.MeshStandardMaterial({ color, roughness: .53 });
  const ink = painted(0x3b2a53);
  const cream = painted(0xe6ed9e);
  const mauve = painted(0xa996d2);
  const apricot = painted(0xe9ac83);
  const add = (group: T.Group, geometry: T.BufferGeometry, material: T.Material, x: number, y: number, z: number, sx: number, sy: number, sz: number) => {
    const shape = new T.Mesh(geometry, material);
    shape.position.set(x, y, z);
    shape.scale.set(sx, sy, sz);
    group.add(shape);
    return shape;
  };

  const props = [
    { id: 'education' as const, group: new T.Group(), x: -1.44, y: 3.45, z: -.28, tint: cream, tilt: -.21 },
    { id: 'healthcare' as const, group: new T.Group(), x: 1.42, y: 3.09, z: -.21, tint: mauve, tilt: .21 },
    { id: 'product' as const, group: new T.Group(), x: -1.27, y: 2.10, z: .37, tint: apricot, tilt: -.25 },
  ];
  for (const item of props) {
    item.group.userData.story = item.id;
    add(item.group, cube, item.tint, 0, 0, 0, .5, .49, .146);
    if (item.id === 'education') {
      for (const sign of [-1, 1]) {
        const page = add(item.group, line, ink, sign * .078, -.004, .083, .133, .187, .046);
        page.rotation.z = sign * -.085;
        add(item.group, line, item.tint, sign * .078, .016, .111, .071, .019, .012);
        add(item.group, line, item.tint, sign * .078, -.022, .111, .071, .016, .012);
      }
    } else if (item.id === 'healthcare') {
      add(item.group, line, ink, 0, 0, .091, .262, .073, .047);
      add(item.group, line, ink, 0, 0, .091, .073, .262, .047);
    } else {
      for (const sign of [-1, 1]) {
        for (const y of [-1, 1]) {
          const bar = add(item.group, line, ink, sign * .097, y * .045, .086, .024, .105, .028);
          bar.rotation.z = -sign * y * .68;
        }
      }
    }
    scene.add(item.group);
  }
  return props;
}

function disposeObjects(root: T.Object3D) {
  const geometries = new Set<T.BufferGeometry>();
  const materials = new Set<T.Material>();
  root.traverse((node) => {
    if (!(node instanceof T.Mesh)) return;
    geometries.add(node.geometry);
    for (const mat of Array.isArray(node.material) ? node.material : [node.material]) materials.add(mat);
  });
  geometries.forEach((geometry) => geometry.dispose());
  materials.forEach((material) => material.dispose());
}

export function mountAvatar(host: HTMLDivElement, hooks: Hooks) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.10;
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  host.append(canvas);

  const scene = new T.Scene();
  scene.add(new T.HemisphereLight(0xfaf1ff, 0xb19a9e, 2.0));
  const key = new T.DirectionalLight(0xffe5cf, 2.05);
  key.position.set(-3.2, 5.4, 5.1);
  scene.add(key);
  const fill = new T.DirectionalLight(0xddcfff, 1.13);
  fill.position.set(3.6, 3.6, 1.8);
  scene.add(fill);
  const edge = new T.DirectionalLight(0xf3e1ff, 2.8);
  edge.position.set(1.8, 4.2, -3.3);
  scene.add(edge);

  const turntable = new T.Group();
  scene.add(turntable);

  const props = objectProps(scene);
  const targets = props.map(({ group }) => group);
  const camera = new T.OrthographicCamera(-2, 2, 2, -2, .05, 35);
  camera.position.set(0, 2.78, 8);
  camera.lookAt(0, 2.76, 0);
  const ray = new T.Raycaster();
  const uv = new T.Vector2();
  const pointer = new T.Vector2();
  const sockets: T.Object3D[] = [];
  const eyes: T.Object3D[] = [];
  let head: T.Object3D | undefined;
  let model: T.Group | null = null;
  let frame = 0;
  let startTime = 0;
  let previous = 0;
  let elapsed = 0;
  let blinkAt = 2.4;
  let currentYaw = 0;
  let desiredYaw = 0;
  let greetingAt = -5;
  let seen = false;
  let disposed = false;
  let aspect = 1;
  let drag: { pointerId: number; x: number; y: number; rotation: number; moved: boolean } | null = null;

  const observer = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    queue();
  }, { rootMargin: '32px' });

  // Authoring keeps the named head, gaze and eyelid pivots available after compression.
  new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load(modelUrl, (gltf) => {
    if (disposed) {
      disposeObjects(gltf.scene);
      return;
    }
    model = gltf.scene;
    model.traverse((node) => {
      const name = node.name.replaceAll('_', ' ');
      if (name === 'Head Pivot') head = node;
      if (name.startsWith('Eye Socket ')) sockets.push(node);
      if (name.startsWith('Gaze ')) eyes.push(node);
      if (node instanceof T.Mesh) {
        for (const material of Array.isArray(node.material) ? node.material : [node.material]) {
          material.side = T.DoubleSide;
        }
      }
    });
    turntable.add(model);
    drawNow(0);
    queue();
    hooks.ready();
  }, (event) => {
    if (!disposed && event.lengthComputable && event.total) hooks.progress(event.loaded / event.total);
  }, () => { if (!disposed) hooks.fail(); });

  function resize() {
    const width = Math.max(host.clientWidth, 1), height = Math.max(host.clientHeight, 1);
    aspect = width / height;
    const vertical = Math.max(3.96, 3.26 / aspect);
    camera.left = -vertical * aspect / 2;
    camera.right = vertical * aspect / 2;
    camera.top = vertical / 2;
    camera.bottom = -vertical / 2;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.55, Math.sqrt(600000 / (width * height))));
    renderer.setSize(width, height, false);
    drawNow(elapsed);
  }

  function drawNow(time: number) {
    for (let i = 0; i < props.length; i++) {
      const item = props[i];
      const x = item.x * Math.min(1.12, Math.max(.78, aspect));
      item.group.position.set(x, item.y + Math.sin(time * 1.51 + i * 2) * .08, item.z);
      item.group.rotation.set(.11 + Math.sin(time + i) * .07, (i % 2 ? 1 : -1) * .20, item.tilt + Math.sin(time * 1.13 + i) * .08);
    }
    renderer.render(scene, camera);
  }

  function queue() {
    if (!frame && model && seen && !document.hidden && !disposed) frame = requestAnimationFrame(animate);
  }

  function animate(now: number) {
    frame = 0;
    if (!seen || document.hidden || disposed) return;
    queue();
    if (!startTime) startTime = now;
    if (previous && now - previous < 25) return;

    const dt = Math.min((previous ? now - previous : 16.7) / 1000, .10);
    previous = now;
    elapsed = (now - startTime) / 1000;
    const ease = 1 - Math.exp(-dt * 8);
    currentYaw = T.MathUtils.lerp(currentYaw, desiredYaw, ease);
    turntable.rotation.y = currentYaw + pointer.x * .075;
    turntable.position.y = Math.sin(elapsed * 1.65) * .019;

    if (head) {
      const sinceGreeting = elapsed - greetingAt;
      const nod = sinceGreeting < .85 ? Math.sin(sinceGreeting * 9.4) * Math.exp(-sinceGreeting * 4.4) * .27 : 0;
      head.rotation.y = T.MathUtils.lerp(head.rotation.y, pointer.x * .26, ease);
      head.rotation.x = T.MathUtils.lerp(head.rotation.x, pointer.y * .13 + nod, ease);
      head.rotation.z = T.MathUtils.lerp(head.rotation.z, pointer.x * -.052, ease);
    }
    for (const eye of eyes) {
      eye.position.x = T.MathUtils.lerp(eye.position.x, pointer.x * .025, ease);
    }
    if (elapsed > blinkAt + .22) blinkAt = elapsed + 3.3 + Math.random() * 2;
    const blink = T.MathUtils.clamp((elapsed - blinkAt) / .2, 0, 1);
    for (const socket of sockets) socket.scale.y = Math.max(.1, 1 - Math.sin(blink * Math.PI) * .9);
    drawNow(elapsed);
  }

  const pointerMove = (event: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    if (!seen || event.pointerType === 'touch') return;
    pointer.set(
      T.MathUtils.clamp((event.clientX - rect.left) / rect.width * 2 - 1, -1, 1),
      T.MathUtils.clamp((event.clientY - rect.top) / rect.height * 2 - 1, -1, 1),
    );
  };
  const down = (event: PointerEvent) => {
    if (event.button !== 0) return;
    drag = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, rotation: desiredYaw, moved: false };
    canvas.setPointerCapture(event.pointerId);
  };
  const move = (event: PointerEvent) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.abs(dx) < 7 && Math.abs(dy) < 7 && !drag.moved) return;
    drag.moved = true;
    if (Math.abs(dx) >= Math.abs(dy)) desiredYaw = drag.rotation + dx * .012;
  };
  const up = (event: PointerEvent) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    if (!drag.moved && model) {
      const area = canvas.getBoundingClientRect();
      uv.set((event.clientX-area.left)/area.width*2-1, -(event.clientY-area.top)/area.height*2+1);
      ray.setFromCamera(uv, camera);
      const hit = ray.intersectObjects(targets, true)[0];
      if (hit?.object.parent?.userData.story) {
        hooks.select(hit.object.parent.userData.story as StoryId);
      } else if (ray.intersectObject(turntable, true).length) {
        greetingAt = elapsed;
        hooks.select('about');
      }
    }
    drag = null;
  };
  const cancel = () => { drag = null; };
  const resetPointer = () => pointer.set(0, 0);
  const contextLost = (event: Event) => {
    event.preventDefault();
    hooks.fail();
  };
  const bounds = new ResizeObserver(resize);
  bounds.observe(host);
  observer.observe(host);
  document.addEventListener('visibilitychange', queue);
  window.addEventListener('pointermove', pointerMove, { passive: true });
  document.addEventListener('pointerleave', resetPointer);
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', cancel);
  canvas.addEventListener('webglcontextlost', contextLost);
  resize();

  return {
    greet() { greetingAt = elapsed; },
    rotate() {
      desiredYaw = (Math.round(desiredYaw / (Math.PI / 2)) + 1) * (Math.PI / 2);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(frame);
      bounds.disconnect();
      observer.disconnect();
      document.removeEventListener('visibilitychange', queue);
      window.removeEventListener('pointermove', pointerMove);
      document.removeEventListener('pointerleave', resetPointer);
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', cancel);
      canvas.removeEventListener('webglcontextlost', contextLost);
      disposeObjects(scene);
      renderer.dispose();
      canvas.remove();
    },
  };
}

export type AvatarController = ReturnType<typeof mountAvatar>;
