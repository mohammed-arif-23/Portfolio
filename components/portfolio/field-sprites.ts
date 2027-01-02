import { gsap } from 'gsap';

const WIDTH = 72;
const HEIGHT = 54;
const STARS = [
  [.69, .18], [.61, .28], [.78, .24], [.91, .23], [.56, .45], [.93, .50],
  [.73, .67], [.89, .69], [.52, .72], [.96, .75], [.65, .76], [.83, .77],
  [.42, .83], [.79, .87], [.08, .69], [.30, .73], [.74, .91], [.59, .82],
] as const;

export function playFieldSprites(canvas: HTMLCanvasElement, scene: HTMLElement, getProgress: () => number) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const atlas = new Image();
  atlas.src = '/images/field/plane-sprites.svg';

  let width = 0;
  let height = 0;
  let visible = false;
  let playing = false;
  let focusX = .73;
  let focusY = .42;
  let pilotX = focusX;
  let pilotY = focusY;

  function resize() {
    if (!context) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.imageSmoothingEnabled = false;
  }

  function paint(time: number, delta: number) {
    if (!context) return;
    const progress = getProgress();
    const settle = 1 - Math.exp(-Math.min(delta, 64) / 265);
    const arc = Math.sin(progress * Math.PI);
    pilotX += (focusX - pilotX) * settle;
    pilotY += (focusY - pilotY) * settle;
    const x = (pilotX + .065 * Math.sin(time * .66) + .16 * progress) * width;
    const y = (pilotY + .026 * Math.sin(time * 2.1) - .17 * arc + .2 * progress) * height;
    const planeSize = Math.min(150, Math.max(65, width * .092));
    const fade = Math.max(0, 1 - Math.max(0, progress - .78) / .22);
    context.clearRect(0, 0, width, height);
    STARS.forEach(([left, top], i) => {
      const blink = Math.max(0, Math.sin(time * (0.72 + (i % 4) * .14) + i * 1.91));
      if (blink < .15) return;
      context.globalAlpha = (blink * .72 + .12) * fade;
      context.fillStyle = i % 3 ? '#ffd59a' : '#a6dbff';
      const x = Math.round(width * left + Math.sin(time * .7 + i) * 9);
      const y = Math.round(height * top + Math.cos(time * .58 + i) * 7);
      const size = blink > .75 ? 3 : 2;
      context.fillRect(x, y, size, size);
      if (size === 3) {
        context.globalAlpha *= .37;
        context.fillRect(x - 4, y + 1, 11, 1);
        context.fillRect(x + 1, y - 4, 1, 11);
      }
    });

    for (let i = 1; i <= 11; i++) {
      const trail = ((time * 24 + i * 13) % 140) / 140;
      context.globalAlpha = (1 - trail) * .65 * fade;
      context.fillStyle = trail < .33 ? '#ffe4a6' : '#89c3e1';
      context.fillRect(Math.round(x - planeSize * .36 - trail * planeSize * 1.27),
        Math.round(y + trail * 25 + Math.sin(time * 2 + i) * (2 + trail * 5)), trail < .4 ? 3 : 2, 2);
    }

    if (atlas.complete && atlas.naturalWidth) {
      const frame = Math.floor(time * 13) % 16;
      const planeHeight = planeSize * HEIGHT / WIDTH;
      context.globalAlpha = fade;
      context.drawImage(atlas, frame % 4 * WIDTH, Math.floor(frame / 4) * HEIGHT, WIDTH, HEIGHT,
        Math.round(x - planeSize / 2), Math.round(y - planeHeight / 2), planeSize, planeHeight);
    }
    context.globalAlpha = 1;
  }

  function updatePlayback() {
    const next = visible && !document.hidden;
    if (next === playing) return;
    playing = next;
    if (playing) gsap.ticker.add(paint);
    else gsap.ticker.remove(paint);
  }

  function steer(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return;
    const bounds = canvas.getBoundingClientRect();
    focusX = .68 + .19 * (event.clientX - bounds.left) / bounds.width;
    focusY = .33 + .21 * (event.clientY - bounds.top) / bounds.height;
  }

  resize();
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }, { threshold: .04 });
  observer.observe(canvas);
  scene.addEventListener('pointermove', steer, { passive: true });
  document.addEventListener('visibilitychange', updatePlayback);
  return () => {
    gsap.ticker.remove(paint);
    size.disconnect();
    observer.disconnect();
    scene.removeEventListener('pointermove', steer);
    document.removeEventListener('visibilitychange', updatePlayback);
    context.clearRect(0, 0, width, height);
  };
}
