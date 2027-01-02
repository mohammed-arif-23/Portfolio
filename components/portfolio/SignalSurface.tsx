'use client';

import { useId, type PointerEvent } from 'react';

const pointCount = 120;
const ringCount = 36;

// Project cross-sections of a twisted ribbon through an orthographic camera.
const rings = Array.from({ length: ringCount }, (_, row) => {
  const spread = row / (ringCount - 1) - 0.5;
  const points = Array.from({ length: pointCount + 1 }, (_, column) => {
    const t = column / pointCount * Math.PI * 2;
    const twist = t * 1.5 + 0.42;
    const radius = 156 + 23 * Math.cos(t * 3) + 107 * spread * Math.cos(twist);
    const x = radius * Math.cos(t);
    const y = radius * Math.sin(t);
    const z = 46 * Math.sin(t * 2 + 0.5) + 135 * spread * Math.sin(twist);
    return [
      (320 + x * 1.25 + z * 0.37).toFixed(1),
      (257 + y * 0.74 - z * 1.12 + x * 0.18).toFixed(1),
    ].join(' ');
  });
  return 'M' + points.join('L');
});

export function SignalGeometry() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="signal-geometry">
      <defs>{rings.map((path, index) => <path key={index} id={`signal-ring-${index}`} d={path} pathLength="1" />)}</defs>
    </svg>
  );
}

export function SignalSurface({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 640 520" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={id} x1="125" y1="405" x2="520" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#008482" />
          <stop offset=".4" stopColor="#43d9b5" />
          <stop offset=".68" stopColor="#dffd7b" />
          <stop offset="1" stopColor="#f6ffd8" />
        </linearGradient>
      </defs>
      <g className="signal-surface__grid" stroke="currentColor" strokeWidth="1">
        <path d="M52 75H588V445H52ZM320 75V445M52 260H588" strokeDasharray="2 6" opacity=".54" />
        <path d="M45 75h14m-7-7v14m529-7h14m-7-7v14M45 445h14m-7-7v14m529-7h14m-7-7v14M313 260h14m-7-7v14" />
        <circle cx="320" cy="260" r="164" opacity=".45" />
        <circle cx="320" cy="260" r="197" opacity=".3" strokeDasharray="2 7" />
      </g>
      <g className="signal-surface__shape" stroke={`url(#${id})`} strokeLinecap="round">
        {rings.map((_, index) => <use key={index} href={`#signal-ring-${index}`} opacity={.38 + index / ringCount * .6} strokeWidth={index % 6 === 0 ? 1.65 : 1.05} />)}
      </g>
      <g className="signal-surface__marks" fill="currentColor">
        <circle cx="52" cy="260" r="2.6" />
        <circle cx="588" cy="260" r="2.6" />
        <circle cx="320" cy="75" r="2.6" />
        <circle cx="320" cy="445" r="2.6" />
      </g>
    </svg>
  );
}

function steer(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const stage = event.currentTarget;
  const bounds = stage.getBoundingClientRect();
  stage.style.setProperty('--steer-x', `${(event.clientX - bounds.left) / bounds.width * 20 - 10}deg`);
  stage.style.setProperty('--steer-y', `${(event.clientY - bounds.top) / bounds.height * -16 + 8}deg`);
}

export default function SignalDisplay() {
  return (
    <figure className="signal-display">
      <figcaption><span>ARIF / SIGNAL STUDY</span><span>LIVE SVG</span></figcaption>
      <div className="signal-display__stage" onPointerMove={steer} onPointerLeave={event => {
        event.currentTarget.style.removeProperty('--steer-x');
        event.currentTarget.style.removeProperty('--steer-y');
      }}>
        <SignalSurface className="signal-hero-art" />
      </div>
      <fieldset className="signal-display__modes">
        <legend className="sr-only">Artwork rendering mode</legend>
        <label><input name="signal-display" type="radio" value="signal" defaultChecked /> <span>Signal</span></label>
        <label><input name="signal-display" type="radio" value="wire" /> <span>Wireframe</span></label>
      </fieldset>
    </figure>
  );
}
