'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Layers3 } from 'lucide-react';

const scenes = [
  { name: 'Overview', title: 'Three districts, one city.', description: 'Choose a district to follow the software at work.', href: '#proof' },
  { name: 'Education', title: 'A student checks results.', description: 'A mobile lookup retrieves semester results.', href: '#work' },
  { name: 'Healthcare', title: 'A task changes hands.', description: 'Staff use the same system to assign, track and complete work.', href: '#health' },
  { name: 'Product', title: 'A support request arrives.', description: 'The request moves from the public site into the admin workflow.', href: '#hash' },
];

type CityController = { setView: (index: number, cutaway: boolean) => void; dispose: () => void };

export default function CityExplorer() {
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<CityController>(null);
  const selection = useRef({ index: 0, cutaway: false });
  const [active, setActive] = useState(0);
  const [cutaway, setCutaway] = useState(false);
  const [status, setStatus] = useState<'poster' | 'starting' | 'ready' | 'static' | 'unavailable'>('poster');
  const [requested, setRequested] = useState(false);
  const [manualAvailable, setManualAvailable] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let cancelled = false;
    let started = false;
    let attempt = 0;
    let idle = 0;
    let timer = 0;
    const start = async () => {
      if (started || cancelled || motion.matches) return;
      started = true;
      const currentAttempt = ++attempt;
      setStatus('starting');
      try {
        const { mountCity } = await import('./city-renderer');
        if (cancelled || motion.matches || currentAttempt !== attempt) return;
        const instance = mountCity(element, () => {
          if (!cancelled) setStatus('unavailable');
        });
        controller.current = instance;
        instance.setView(selection.current.index, selection.current.cutaway);
        setStatus('ready');
      } catch {
        if (!cancelled && currentAttempt === attempt) setStatus('unavailable');
      }
    };
    const schedule = () => {
      if (typeof window.requestIdleCallback === 'function') idle = window.requestIdleCallback(() => void start(), { timeout: 1000 });
      else timer = window.setTimeout(() => void start(), 100);
    };
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          observer?.disconnect();
          schedule();
        }, { rootMargin: '100px' })
      : null;
    const syncMotion = () => {
      setManualAvailable(Boolean(saveData && !requested && !motion.matches));
      if (motion.matches || (saveData && !requested)) {
        attempt++;
        controller.current?.dispose();
        controller.current = null;
        started = false;
        setStatus('static');
        return;
      }
      if (requested) void start();
      else if (observer) observer.observe(element);
      else schedule();
    };
    syncMotion();
    motion.addEventListener('change', syncMotion);

    return () => {
      cancelled = true;
      observer?.disconnect();
      if (idle) window.cancelIdleCallback(idle);
      if (timer) window.clearTimeout(timer);
      motion.removeEventListener('change', syncMotion);
      controller.current?.dispose();
      controller.current = null;
    };
  }, [requested]);

  const choose = (index: number, showCutaway = false) => {
    selection.current = { index, cutaway: showCutaway };
    setActive(index);
    setCutaway(showCutaway);
    controller.current?.setView(index, showCutaway);
  };

  const scene = scenes[active];
  return (
    <section className="city-explorer" aria-label="Explore the city" data-state={status}>
      <div className="city-view">
        <div ref={host} className="city-canvas" aria-hidden="true" />
        <div className="city-view-top">
          <span className="city-map-status"><i /> {status === 'ready' ? 'Interactive city' : 'City overview'}</span>
        </div>
        {status === 'ready' && active > 0 && (
          <button className="city-cutaway" type="button" aria-pressed={cutaway} onClick={() => choose(active, !cutaway)}>
            <Layers3 size={17} aria-hidden="true" /> {cutaway ? 'Close cutaway' : 'Open cutaway'}
          </button>
        )}
      </div>
      <div className="city-explorer-panel">
        <div className="city-districts" aria-label="City districts" role="group">
          {scenes.map((item, index) => (
            <button type="button" aria-pressed={index === active} key={item.name} onClick={() => choose(index)}>
              {item.name}
            </button>
          ))}
        </div>
        <div className="city-scene-detail" aria-live="polite">
          <div>
            <strong>{scene.title}</strong>
            <p>{scene.description}</p>
          </div>
          <a href={scene.href}>{active ? 'View case study' : 'View projects'} <ArrowUpRight size={15} aria-hidden="true" /></a>
          {status === 'static' && manualAvailable && (
            <button type="button" className="city-load" onClick={() => setRequested(true)}>Load 3D</button>
          )}
        </div>
      </div>
    </section>
  );
}
