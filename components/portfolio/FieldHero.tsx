'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_WORK } from '@/lib/portfolio-stories';
import { playFieldSprites } from './field-sprites';

gsap.registerPlugin(Flip, ScrollTrigger);

const covers = FEATURED_WORK.map((project, i) => project.images[i === 0 ? 1 : 0]);

function Arrow({ down = false }: { down?: boolean }) {
  return <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    {down ? <path d="M10 3v13M4.5 10.5 10 16l5.5-5.5" /> : <path d="M4 16 16 4M6 4h10v10" />}
  </svg>;
}

export default function FieldHero() {
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = hero.current;
    const spriteLayer = canvas.current;
    if (!node || !spriteLayer) return;

    const scene = node.querySelector<HTMLElement>('.field-screen');
    const artwork = node.querySelector<HTMLElement>('.field-artwork');
    const intro = node.querySelector<HTMLElement>('.field-intro');
    const harbor = node.querySelector<HTMLElement>('.field-harbor');
    const lead = node.querySelector<HTMLElement>('.field-print--lead');
    const points = [...node.querySelectorAll<HTMLElement>('[data-waypoint]')];
    if (!scene || !artwork || !intro || !harbor || !lead || !points.length) return;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      node.dataset.motion = 'true';
      let progress = 0;
      let previousStep = false;
      const dispose = playFieldSprites(spriteLayer, scene, () => progress);
      let sequence: gsap.Context | undefined;
      let queued = 0;

      const rebuild = () => {
        sequence?.revert();
        sequence = gsap.context(() => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: node, start: 'top top', end: 'bottom bottom', scrub: .55,
            },
            onUpdate: () => {
              progress = timeline.progress();
              const step = progress > .39;
              if (step === previousStep) return;
              previousStep = step;
              harbor.inert = !step;
              intro.inert = step;
            },
          });
          timeline
            .to(artwork, { scale: 1.29, xPercent: -4, yPercent: -5.5, ease: 'none', duration: 1 }, 0)
            .to('.field-vignette', { opacity: 1, duration: .64 }, .33)
            .to(intro, { yPercent: -14, autoAlpha: 0, ease: 'power2.in', duration: .36 }, .03)
            .fromTo(harbor, { autoAlpha: 0 }, { autoAlpha: 1, ease: 'power2.out', duration: .29 }, .37)
            .fromTo('.field-harbor__side', { yPercent: 26, scale: .72, autoAlpha: 0 }, {
              yPercent: 0, scale: 1, autoAlpha: 1, stagger: .075, ease: 'power3.out', duration: .34,
            }, .54);
          // Waypoint capture and consecutive Flip.fit tweens adapted from Codrops OneElementScroll (MIT).
          points.map(point => Flip.getState(point)).forEach((state, i) => {
            const tween = Flip.fit(lead, state, { duration: .26, ease: i ? 'sine.inOut' : 'none', scale: true });
            if (tween instanceof gsap.core.Tween) timeline.add(tween, .45 + i * .22);
          });
          ScrollTrigger.refresh();
        }, node);
      };

      rebuild();
      const resize = () => {
        cancelAnimationFrame(queued);
        queued = requestAnimationFrame(rebuild);
      };
      window.addEventListener('resize', resize, { passive: true });
      return () => {
        sequence?.revert();
        dispose?.();
        cancelAnimationFrame(queued);
        window.removeEventListener('resize', resize);
        harbor.inert = true;
        intro.inert = false;
        delete node.dataset.motion;
      };
    });
    return () => media.revert();
  }, []);

  return (
    <section id="home" className="field-hero" ref={hero} aria-labelledby="field-title">
      <div className="field-screen">
        <div className="field-artwork" aria-hidden="true">
          <img src="/images/field/salem-dusk.webp" width="1672" height="941" alt="" fetchPriority="high" />
        </div>
        <div className="field-shade" aria-hidden="true" />
        <div className="field-vignette" aria-hidden="true" />
        <span className="field-static-plane" aria-hidden="true" />
        <canvas className="field-sprites" ref={canvas} aria-hidden="true" />
        <div className="field-intro">
          <p className="field-role"><span /> FULL-STACK DEVELOPER / SALEM, INDIA</p>
          <h1 id="field-title"><span>Mohammed</span> <em>Arif.</em></h1>
          <p className="field-intro__summary">I build web apps and AI tools for colleges, healthcare teams, and the people they serve.</p>
          <a className="field-action" href="#work">Explore my work <Arrow down /></a>
        </div>
        <div className="field-harbor" inert>
          <div className="field-harbor__title"><span>SALEM, INDIA</span><h2>Out in the <em>world.</em></h2></div>
          <div data-waypoint="1" className="field-waypoint field-waypoint--first" aria-hidden="true" />
          <div data-waypoint="2" className="field-waypoint field-waypoint--last" aria-hidden="true" />
          {FEATURED_WORK.map((project, i) => (
            <a key={project.kind} className={`field-print ${i === 0 ? 'field-print--lead' : 'field-harbor__side field-print--' + project.kind}`} href={'#case-' + project.kind}>
              <img src={covers[i].src} alt="" width="1280" height="720" loading="lazy" />
              <span>{project.shortName}<Arrow /></span>
            </a>
          ))}
        </div>
        <div className="field-scene-info"><span>PORTFOLIO 2027</span><a href="#work">Selected work <Arrow down /></a></div>
      </div>
    </section>
  );
}
