'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_WORK } from '@/lib/portfolio-stories';

gsap.registerPlugin(ScrollTrigger);

export default function WorkSequence() {
  const frame = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    const section = node.closest('.work-studies');
    if (!section) return;
    const media = gsap.matchMedia();
    media.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      const set = (i: number) => { node.dataset.project = String(i); };
      const shots = node.querySelectorAll('.work-sequence__shot');
      const scenes = Array.from(section.querySelectorAll<HTMLElement>('.scene-card'));
      scenes.forEach((scene, i) => {
        ScrollTrigger.create({
          trigger: scene,
          start: 'top 52%',
          end: 'bottom 52%',
          onEnter: () => set(i),
          onEnterBack: () => set(i),
          onRefresh: self => { if (self.isActive) set(i); },
        });
        gsap.fromTo(shots[i], { '--image-shift': '7%' }, {
          '--image-shift': '-5%', ease: 'none',
          scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: .4 },
        });
      });
      gsap.fromTo(node, { '--work-aperture': '12%', scale: .93 }, {
        '--work-aperture': '0%', scale: 1, ease: 'none',
        scrollTrigger: { trigger: section, start: 'top 90%', end: 'top 4%', scrub: .4 },
      });
      return () => { delete node.dataset.project; };
    });
    return () => media.revert();
  }, []);

  return (
    <figure className="work-sequence" ref={frame} aria-hidden="true">
      <div className="work-sequence__viewport">
        {FEATURED_WORK.map((project, i) => {
          const image = project.images[i === 0 ? 1 : 0];
          return <div key={project.kind} className="work-sequence__shot"><img src={image.src} width="1280" height="720" alt="" loading="lazy" /></div>;
        })}
      </div>
      <figcaption>{FEATURED_WORK.map(project => (
        <span className="work-sequence__title" key={project.kind}><span>{project.shortName}</span><span>{project.number} / 03</span></span>
      ))}</figcaption>
    </figure>
  );
}
