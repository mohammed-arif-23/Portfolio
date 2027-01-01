'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

const section = 'M36 304 144 50 Q148 40 158 40 H216 L319 304 H249 L229 250 H127 L104 304 Z M147 194 H208 L179 111 Z';
const layers = Array.from({ length: 26 }, (_, index) => index);

function Sculpture() {
  return (
    <svg className="plate-sculpture" viewBox="0 0 440 390" fill="none" aria-hidden="true">
      <g transform="translate(7,5) rotate(-8 220 195) skewX(-4)" strokeLinejoin="round" fillRule="evenodd">
        {layers.map((index) => (
          <path key={index} className={index === layers.length - 1 ? 'plate-face' : 'plate-layer'}
            style={{ '--sheet': index } as CSSProperties}
            d={section} transform={`translate(${76 - index * 2.5} ${index * 1.45})`} />
        ))}
      </g>
    </svg>
  );
}

export default function MonogramPlate() {
  const plate = useRef<HTMLDivElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLOutputElement>(null);
  const [replays, setReplays] = useState(0);
  const [wireframe, setWireframe] = useState(false);

  useEffect(() => {
    const panel = plate.current;
    const overlay = cover.current;
    const counter = progress.current;
    if (!panel || !overlay || !counter) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches || (!replays && (location.hash || window.scrollY > 10))) return;
    try {
      if (!replays && sessionStorage.getItem('arif-plate-intro')) return;
    } catch { /* Storage is optional. */ }

    const target = panel.querySelector<SVGSVGElement>('.plate-sculpture');
    const drawing = overlay.querySelector<SVGSVGElement>('.plate-sculpture');
    if (!target || !drawing || !drawing.animate) return;
    const animations: Animation[] = [];
    let frame = 0;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      overlay.hidden = true;
      animations.forEach(animation => animation.cancel());
      cancelAnimationFrame(frame);
    };

    counter.value = '00%';
    overlay.hidden = false;
    const from = drawing.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const dx = to.x + to.width / 2 - from.x - from.width / 2;
    const dy = to.y + to.height / 2 - from.y - from.height / 2;
    const scale = to.width / from.width;
    const duration = 2000;
    const motion = { duration, fill: 'both' as const };
    animations.push(drawing.animate([
      { transform: 'scale(.92)', offset: 0 },
      { transform: 'scale(1)', offset: .56, easing: 'cubic-bezier(.65,0,.2,1)' },
      { transform: `translate(${dx}px,${dy}px) scale(${scale})` },
    ], motion));
    animations.push(overlay.animate([
      { backgroundColor: '#edbe55', offset: 0 },
      { backgroundColor: '#edbe55', offset: .57 },
      { backgroundColor: 'rgba(237,190,85,0)', offset: .91 },
      { backgroundColor: 'transparent' }
    ], motion));
    const started = performance.now();
    const tick = (now: number) => {
      counter.value = String(Math.min(100, Math.floor((now - started) / 12))).padStart(2, '0') + '%';
      if (!finished) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const dismiss = () => {
      finish();
      try { sessionStorage.setItem('arif-plate-intro', '1'); } catch { /* Storage is optional. */ }
    };
    animations[0].onfinish = dismiss;
    const timeout = window.setTimeout(dismiss, duration + 150);
    const skipEvents = ['resize', 'pagehide', 'pointerdown', 'keydown', 'scroll'] as const;
    skipEvents.forEach(type => window.addEventListener(type, dismiss, { passive: true }));
    preference.addEventListener('change', dismiss);
    return () => {
      finish();
      window.clearTimeout(timeout);
      skipEvents.forEach(type => window.removeEventListener(type, dismiss));
      preference.removeEventListener('change', dismiss);
    };
  }, [replays]);

  return (
    <>
      <figure className="identity-plate" data-wire={wireframe}>
        <figcaption><span>ARIF / LETTERFORM STUDY</span><span>FIG. A</span></figcaption>
        <div className="plate-stage" ref={plate}>
          <svg className="plate-guides" viewBox="0 0 440 390" aria-hidden="true">
            <ellipse cx="213" cy="298" rx="184" ry="42" transform="rotate(-12 213 298)" />
            <path d="M24 330 413 248M67 25v332M370 25v332M23 66h393" />
          </svg>
          <Sculpture />
        </div>
        <button type="button" className="plate-replay" onClick={() => setReplays(count => count + 1)}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true">
            <path d="M2.4 7.2a5.6 5.6 0 1 1 .8 3.9M2 2.8v4.7h4.7" />
          </svg>Replay intro
        </button>
        <button type="button" className="plate-switch" aria-pressed={wireframe} onClick={() => setWireframe(!wireframe)}>
          <span aria-hidden="true">⌗</span> Wireframe
        </button>
      </figure>
      <div ref={cover} className="plate-intro" aria-hidden="true" hidden>
        <div className="plate-intro__guides" />
        <div className="plate-intro__caption"><span>T. MOHAMMED ARIF</span><output ref={progress}>00%</output></div>
        <Sculpture />
      </div>
    </>
  );
}
