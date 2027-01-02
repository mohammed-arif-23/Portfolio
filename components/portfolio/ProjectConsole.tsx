'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_WORK } from '@/lib/portfolio-stories';
import type { mountConsole } from './console-scene';

gsap.registerPlugin(ScrollTrigger);

const channels = FEATURED_WORK.map((project, i) => ({
  ...project,
  image: project.images[i === 0 ? 1 : 0],
}));

function ConsolePoster({ image, name }: { image: string; name: string }) {
  return (
    <svg viewBox="0 0 720 512" aria-hidden="true" className="console-poster">
      <defs>
        <linearGradient id="desk-shell" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#b7c6ff" /><stop offset="1" stopColor="#414dcc" />
        </linearGradient>
        <linearGradient id="desk-front" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#fffef7" /><stop offset="1" stopColor="#c9ccde" />
        </linearGradient>
        <radialGradient id="desk-shadow"><stop stopColor="#101334" stopOpacity=".58" /><stop offset="1" stopColor="#101334" stopOpacity="0" /></radialGradient>
        <clipPath id="desk-screen"><rect x="104" y="100" width="414" height="203" rx="10" /></clipPath>
      </defs>
      <ellipse cx="362" cy="400" rx="291" ry="69" fill="url(#desk-shadow)" />
      <path d="M163 380 475 380 572 338 565 364 473 409 163 409Z" fill="#1e2445" />
      <path d="M163 380 475 380 572 338 264 338Z" fill="#646fda" stroke="#bbc6fd" strokeWidth="1.5" />
      <path d="M281 280v83l83-4 51-21v-74Z" fill="#5d6390" stroke="#b2b6cb" strokeWidth="2" />
      <path d="M68 82 152 34H603Q616 34 620 48V276L553 332Z" fill="url(#desk-shell)" stroke="#9ba8f0" strokeWidth="2" />
      <path d="M553 86 620 48v228l-67 56Z" fill="#323a8e" />
      <rect x="67" y="78" width="488" height="255" rx="21" fill="url(#desk-front)" stroke="#fff" strokeWidth="2" />
      <rect x="94" y="91" width="434" height="222" rx="14" fill="#191c33" />
      <image href={image} x="104" y="100" width="414" height="203" preserveAspectRatio="xMidYMin slice" clipPath="url(#desk-screen)" />
      <path d="M102 322h70m-67 3h62" stroke="#84859c" fill="none" strokeWidth="2" />
      <text x="323" y="326" fill="#363766" fontFamily="monospace" fontSize="8.5">{name.toUpperCase()}</text>
      <circle cx="513" cy="322" r="3" fill="#58a252" />
    </svg>
  );
}

export default function ProjectConsole({ selected, onSelect }: { selected: number; onSelect: (value: number) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<ReturnType<typeof mountConsole> | null>(null);
  const channel = useRef(selected);
  const changed = useRef(onSelect);
  const pressX = useRef<number | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    changed.current = onSelect;
    channel.current = selected;
    engine.current?.select(selected);
  }, [onSelect, selected]);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    let loading = false;
    let trigger: ScrollTrigger | undefined;

    const remove = () => {
      trigger?.kill();
      engine.current?.dispose();
      engine.current = null;
      if (!disposed) setReady(false);
    };
    const restore = async () => {
      if (motion.matches || loading || engine.current) return;
      loading = true;
      try {
        const module = await import('./console-scene');
        if (disposed || motion.matches) return;
        engine.current = module.mountConsole(node, channels.map(item => ({ title: item.shortName, image: item.image.src })), {
          onSelect: index => changed.current(index),
          onReady: () => setReady(true),
          onFailure: () => queueMicrotask(remove),
        });
        engine.current.select(channel.current);
        const hero = node.closest('#home');
        if (hero) trigger = ScrollTrigger.create({
          trigger: hero, start: 'top top', end: 'bottom top', onUpdate: self => engine.current?.setDepth(self.progress),
        });
      } catch {
        remove();
      } finally { loading = false; }
    };
    const update = () => motion.matches ? remove() : void restore();
    update();
    motion.addEventListener('change', update);
    return () => {
      disposed = true;
      motion.removeEventListener('change', update);
      remove();
    };
  }, []);

  const current = channels[selected];
  return (
    <div className="project-console">
      <div className="project-console__label"><span>PROJECT VIEWER</span><span>CH. {current.number} / 03</span></div>
      <div className="project-console__scene" data-ready={ready} onPointerDown={event => {
        if (event.pointerType === 'touch') pressX.current = event.clientX;
      }} onPointerCancel={() => { pressX.current = null; }} onPointerUp={event => {
        const start = pressX.current;
        pressX.current = null;
        if (event.pointerType !== 'touch' || start === null || Math.abs(event.clientX - start) < 45) return;
        onSelect((selected + (event.clientX < start ? 1 : 2)) % 3);
      }}>
        <ConsolePoster image={current.image.src} name={current.shortName} />
        <div className="project-console__canvas" ref={host} />
      </div>
      <div className="project-console__controls">
        <fieldset aria-label="Select a project" className="channel-control">
          <legend className="sr-only">Project channel</legend>
          {channels.map((item, i) => (
            <label key={item.kind}><input type="radio" name="console-channel" checked={selected === i} onChange={() => onSelect(i)} /><span><span className="sr-only">{item.shortName} </span>{item.number}</span></label>
          ))}
        </fieldset>
        <a href={`#case-${current.kind}`} className="project-console__open"><span>{current.shortName}</span><svg className="tuccio-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M7 5h12v12" /></svg><span className="sr-only"> case study</span></a>
      </div>
    </div>
  );
}
