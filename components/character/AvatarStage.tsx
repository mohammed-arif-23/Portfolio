'use client';

import { ArrowUpRight, BookOpen, Code2, Hand, HeartPulse, RotateCw, Sparkles } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { AvatarController } from './avatar-scene';
import type { StoryId } from './stories';

const options = [
  { id: 'about', icon: Hand, label: 'Meet Arif' },
  { id: 'education', icon: BookOpen, label: 'Education' },
  { id: 'healthcare', icon: HeartPulse, label: 'Healthcare' },
  { id: 'product', icon: Code2, label: 'Product' },
] as const;

function Intro({ finished, progress }: { finished: boolean; progress: number | null }) {
  const [phase, setPhase] = useState<'hidden' | 'loading' | 'revealing'>('hidden');
  const earliest = useRef(0);
  const done = useRef(false);
  const skip = useCallback(() => {
    done.current = true;
    setPhase((state) => state === 'hidden' ? state : 'revealing');
    try { sessionStorage.setItem('arif-intro-seen', '1'); } catch { /* Storage is optional. */ }
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.location.hash) return;
    try {
      if (sessionStorage.getItem('arif-intro-seen')) return;
    } catch { /* The intro still works without storage. */ }
    earliest.current = performance.now() + 450;
    setPhase('loading');
    const max = window.setTimeout(skip, 2400);
    const handleEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') skip(); };
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.clearTimeout(max);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [skip]);

  useEffect(() => {
    if (!finished || phase !== 'loading' || done.current) return;
    const timer = window.setTimeout(skip, Math.max(0, earliest.current - performance.now()));
    return () => window.clearTimeout(timer);
  }, [finished, phase, skip]);

  useEffect(() => {
    if (phase !== 'revealing') return;
    const timer = window.setTimeout(() => setPhase('hidden'), 525);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === 'hidden') return null;
  return (
    <div className="arif-intro" data-phase={phase} aria-hidden={phase === 'revealing'} inert={phase === 'revealing'}>
      <div className="arif-intro-center">
        <span className="arif-intro-mark" aria-hidden="true">A<span>.</span></span>
        <div className="arif-intro-status" role="status">Loading the studio</div>
        <div className="arif-intro-progress" data-known={progress !== null}>
          <span style={progress === null ? undefined : { transform: `scaleX(${progress})` }} />
        </div>
        {progress !== null && <span className="arif-intro-percent" aria-hidden="true">{Math.round(progress * 100)}%</span>}
      </div>
      <button type="button" onClick={skip}>Skip intro <ArrowUpRight size={17} aria-hidden /></button>
    </div>
  );
}

export default function AvatarStage({ onStory }: { onStory: (story: StoryId) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<AvatarController | null>(null);
  const storyHandler = useRef(onStory);
  storyHandler.current = onStory;
  const [status, setStatus] = useState<'loading' | 'ready' | 'still'>('loading');
  const [progress, setProgress] = useState<number | null>(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let generation = 0;
    const setMode = async () => {
      const current = ++generation;
      controller.current?.dispose();
      controller.current = null;
      if (preference.matches) {
        setStatus('still');
        return;
      }
      setStatus('loading');
      setProgress(null);
      try {
        const { mountAvatar } = await import('./avatar-scene');
        if (current !== generation) return;
        const instance = mountAvatar(element, {
          ready() { if (current === generation) { setProgress(1); setStatus('ready'); } },
          progress(value) { if (current === generation) setProgress(value); },
          fail() {
            if (current !== generation) return;
            controller.current?.dispose();
            controller.current = null;
            setStatus('still');
          },
          select(id) { storyHandler.current(id); },
        });
        controller.current = instance;
      } catch {
        if (current === generation) setStatus('still');
      }
    };
    const update = () => { void setMode(); };
    update();
    preference.addEventListener('change', update);
    return () => {
      generation++;
      preference.removeEventListener('change', update);
      controller.current?.dispose();
      controller.current = null;
    };
  }, []);

  return (
    <section className="arif-avatar" aria-label="Interactive character and project stories" data-status={status}>
      <Intro progress={progress} finished={status !== 'loading'} />
      <div className="arif-avatar-stage">
        <div className="arif-avatar-backdrop" aria-hidden="true" />
        <div className="arif-avatar-render" ref={host} aria-hidden="true" />
        <span className="arif-avatar-spark" aria-hidden="true"><Sparkles size={25} /></span>
        <span className="arif-avatar-hint">{status === 'ready' ? 'Drag to rotate · tap a token' : 'Explore my work below'}</span>
        {status === 'ready' && (
          <button className="arif-avatar-rotate" type="button" aria-label="Rotate the avatar" onClick={() => controller.current?.rotate()}>
            <RotateCw size={19} aria-hidden />
          </button>
        )}
      </div>
      <div className="arif-avatar-controls" role="group" aria-label="Open an introduction or project story">
        {options.map(({ id, icon: Icon, label }) => (
          <button key={id} type="button" data-arif-story={id} onClick={() => {
            if (id === 'about') controller.current?.greet();
            onStory(id);
          }}>
            <Icon size={16} aria-hidden />{label}
          </button>
        ))}
      </div>
    </section>
  );
}
