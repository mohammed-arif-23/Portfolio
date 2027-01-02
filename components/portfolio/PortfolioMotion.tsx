'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SignalSurface } from './SignalSurface';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

export function usePortfolioMotion(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!root.current) return;
    const layout = root.current;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      layout.querySelectorAll<HTMLElement>('[data-mask]').forEach(mask => {
        const type = mask.firstElementChild;
        if (!type) return;
        gsap.fromTo(type, { yPercent: 75 }, {
          yPercent: 0, duration: .82, ease: 'power4.out', immediateRender: false, clearProps: 'transform',
          scrollTrigger: { trigger: mask, start: 'top 93%', once: true },
        });
      });

      const artwork = layout.querySelector('.signal-hero-art');
      const landing = layout.querySelector('#home');
      if (artwork && landing) {
        gsap.to(artwork, {
          yPercent: 10, scale: .94, ease: 'none',
          scrollTrigger: { trigger: landing, start: 'top top', end: 'bottom top', scrub: .45 },
        });
      }

      layout.querySelectorAll<HTMLElement>('.scene-card').forEach(card => {
        const picture = card.querySelector('.case-print');
        if (!picture) return;
        gsap.fromTo(picture, { yPercent: 9, scale: .95 }, {
          yPercent: -5, scale: 1.045, ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: card, start: 'top 96%', end: 'bottom 20%', scrub: .42 },
        });
      });

      const close = layout.querySelector('.signal-end__art');
      if (close) gsap.fromTo(close, { rotation: -14, scale: .8 }, {
        rotation: 10, scale: 1.25, ease: 'none', immediateRender: false,
        scrollTrigger: { trigger: '.signal-end', start: 'top bottom', end: 'bottom bottom', scrub: .4 },
      });
    });
    return () => media.revert();
  }, [root]);
}

export default function PortfolioOpening({ replay }: { replay: number }) {
  const cover = useRef<HTMLDivElement>(null);
  const stamp = useRef<HTMLOutputElement>(null);

  useEffect(() => {
    const overlay = cover.current;
    const output = stamp.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (!overlay || !output || motion.matches || (!replay && (location.hash || scrollY > 8))) return;
    try {
      if (!replay && sessionStorage.getItem('arif-signal-opening')) return;
    } catch { /* Storage is optional. */ }

    const art = overlay.querySelector<SVGSVGElement>('.signal-opening__art');
    const shade = overlay.querySelector<HTMLElement>('.signal-opening__shade');
    const target = document.querySelector<SVGSVGElement>('.signal-hero-art');
    if (!art || !shade || !target) return;

    const value = { progress: 0 };
    let finished = false;
    let timeline: gsap.core.Timeline | undefined;
    let timeout: number;
    let targetVisibility: string;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timeout);
      timeline?.kill();
      overlay.hidden = true;
      target.style.visibility = targetVisibility;
      try { sessionStorage.setItem('arif-signal-opening', '1'); } catch { /* Storage is optional. */ }
    };

    overlay.hidden = false;
    output.value = '00%';
    gsap.set(art, { clearProps: 'transform' });
    const from = art.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    targetVisibility = target.style.visibility;
    target.style.visibility = 'hidden';
    const shiftX = to.left + to.width / 2 - from.left - from.width / 2;
    const shiftY = to.top + to.height / 2 - from.top - from.height / 2;
    timeout = window.setTimeout(finish, 2450);
    const triggers = ['resize', 'scroll', 'pagehide', 'keydown'] as const;
    triggers.forEach(type => window.addEventListener(type, finish, { passive: true }));
    motion.addEventListener('change', finish);
    timeline = gsap.timeline({ onComplete: finish });
    timeline
      .set(shade, { scaleY: 1, opacity: 1 }, 0)
      .fromTo(art.querySelectorAll('.signal-surface__shape use'), { strokeDasharray: 1, strokeDashoffset: 1, opacity: .15 }, {
        strokeDashoffset: 0, opacity: (_, node) => Number(node.getAttribute('opacity')),
        duration: .89, stagger: .011, ease: 'power2.inOut',
      }, 0)
      .to(value, {
        progress: 100, duration: 1.24, ease: 'power2.inOut',
        onUpdate: () => { output.value = String(Math.round(value.progress)).padStart(2, '0') + '%'; },
      }, 0)
      .to(shade, { scaleY: 0, duration: .73, ease: 'power4.inOut' }, 1.24)
      .to(art, {
        x: shiftX, y: shiftY, scale: to.width / from.width,
        duration: .74, ease: 'power4.inOut',
      }, 1.24);
    return () => {
      finish();
      triggers.forEach(type => window.removeEventListener(type, finish));
      motion.removeEventListener('change', finish);
    };
  }, [replay]);

  return (
    <div className="signal-opening" hidden ref={cover} aria-hidden="true">
      <div className="signal-opening__shade">
        <div className="signal-opening__line"><span>T. MOHAMMED ARIF</span><span>PORTFOLIO 2027</span></div>
        <div className="signal-opening__line signal-opening__line--bottom"><span>DRAWING THE SIGNAL</span><output ref={stamp}>00%</output></div>
      </div>
      <SignalSurface className="signal-opening__art" />
    </div>
  );
}
