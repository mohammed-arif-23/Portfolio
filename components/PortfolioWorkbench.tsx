'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ARCHIVE_WORK, CAPABILITIES, FEATURED_WORK, archiveGroups, type FeaturedWork } from '@/lib/portfolio-stories';
import ProjectConsole from './portfolio/ProjectConsole';
import WorkSequence from './portfolio/WorkSequence';
import ProjectGallery from './portfolio/ProjectGallery';

gsap.registerPlugin(ScrollTrigger);

const nav = [
  { label: 'Work', hash: '#work' },
  { label: 'About', hash: '#about' },
  { label: 'Contact', hash: '#contact' },
];
const email = 'mohammedarif2303@gmail.com';

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className="tuccio-arrow" viewBox="0 0 24 24" aria-hidden="true">
      {diagonal ? <path d="M5 19 19 5M7 5h12v12" /> : <path d="M3 12h17M13 5l7 7-7 7" />}
    </svg>
  );
}

function ProjectStory({ project }: { project: FeaturedWork }) {
  const cover = project.images[project.kind === 'campus' ? 1 : 0];
  return (
    <article className="work-case scene-card" id={'case-' + project.kind} data-kind={project.kind}>
      <div className="work-case__body">
        <p className="work-case__category"><span>{project.number}</span> {project.category.split(' / ')[0]}</p>
        <h3>{project.title}</h3>
        <p className="work-case__summary">{project.summary}</p>
        <div className="scene-outcome"><strong>{project.outcome}</strong><span>{project.outcomeLabel}</span></div>
        <details className="work-case__notes">
          <summary>Implementation notes</summary>
          <ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
        </details>
        <div className="work-case__links">{project.links.map(link => (
          <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label}<Arrow diagonal /></a>
        ))}</div>
      </div>
      <figure className="work-case__mobile-cover">
        <img src={cover.src} alt={cover.alt} loading="lazy" width="1280" height="720" />
      </figure>
      <details className="work-case__gallery">
        <summary>Project screenshots</summary>
        <ProjectGallery kind={project.kind} title={project.title} images={project.images} />
      </details>
    </article>
  );
}

export default function PortfolioWorkbench() {
  const root = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const [selected, setSelected] = useState(0);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    const node = root.current;
    if (!node || (!replay && (location.hash || scrollY > 10))) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power4.out', clearProps: 'transform,opacity,clipPath' } })
        .fromTo(node.querySelectorAll('[data-boot-line]'), { yPercent: 63, opacity: .45 }, { yPercent: 0, opacity: 1, duration: .87, stagger: .095 })
        .fromTo('.project-console', { clipPath: 'inset(3% 12% 8% 0%)', opacity: .5 }, { clipPath: 'inset(0 0 0 0)', opacity: 1, duration: .95 }, .08)
        .fromTo('.project-console__scene', { scale: .92, yPercent: 7 }, { scale: 1, yPercent: 0, duration: 1.05 }, .16);
    });
    return () => media.revert();
  }, [replay]);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const console = node.querySelector('.project-console__scene');
      const print = node.querySelector('.desk-end__print');
      const portrait = node.querySelector('.signal-portrait img');
      if (console) {
        gsap.fromTo(console, { '--console-grid': '0px' }, {
          '--console-grid': '68px', ease: 'none',
          scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: .45 },
        });
      }
      if (print) {
        gsap.fromTo(print, { xPercent: 12, rotation: -23, scale: .85 }, {
          xPercent: 0, rotation: -8, scale: 1.12, ease: 'none',
          scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'bottom bottom', scrub: .5 },
        });
      }
      if (portrait) {
        gsap.fromTo(portrait, { yPercent: 12, scale: 1.14 }, {
          yPercent: 0, scale: 1, ease: 'none',
          scrollTrigger: { trigger: '.signal-portrait', start: 'top bottom', end: 'center center', scrub: .45 },
        });
      }
    });
    return () => media.revert();
  }, []);

  return (
    <div className="portfolio-workbench" ref={root}>
      <header className="signal-nav">
        <a href="#home" className="signal-brand" aria-label="Arif home"><span className="signal-brand__mark" aria-hidden="true" /> Mohammed Arif</a>
        <nav className="signal-nav__links" aria-label="Main navigation">
          {nav.map(link => <a key={link.hash} href={link.hash}>{link.label}</a>)}
        </nav>
        <a className="signal-nav__resume" href="/t-mohammed-arif.pdf" target="_blank" rel="noreferrer">Résumé <Arrow diagonal /></a>
        <details className="signal-nav__menu" ref={menu} onKeyDown={event => {
          if (event.key !== 'Escape' || !menu.current?.open) return;
          menu.current.open = false;
          menu.current.querySelector('summary')?.focus();
        }}>
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">
            {nav.map(link => <a key={link.hash} href={link.hash} onClick={() => {
              if (menu.current) menu.current.open = false;
            }}>{link.label}<Arrow /></a>)}
          </nav>
        </details>
      </header>
      <main id="main-content">
        <noscript><style>{'.work-sequence{display:none}.work-storyboard{display:block}.work-storyboard .work-case{min-height:0}.work-case__mobile-cover{display:block}.desk-replay,.channel-control{display:none}'}</style></noscript>
        <section id="home" className="desk-hero" aria-labelledby="desk-title">
          <div className="desk-hero__layout">
            <div className="desk-hero__intro">
              <p className="desk-role"><i /> FULL-STACK DEVELOPER</p>
              <h1 id="desk-title">
                <span><span data-boot-line>Software</span></span>
                <span><em data-boot-line>people use.</em></span>
              </h1>
              <p>I’m Arif. I build web apps and AI tools for colleges, healthcare teams, and the people they serve.</p>
              <a className="desk-cta" href="#work">Explore my work <Arrow diagonal /></a>
            </div>
            <ProjectConsole selected={selected} onSelect={setSelected} />
          </div>
          <div className="desk-hero__footer">
            <span>SALEM, INDIA <span className="desk-footer-divider">/</span> PORTFOLIO 2027</span>
            <button type="button" className="desk-replay" onClick={() => setReplay(value => value + 1)}><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M2.4 7.2a5.6 5.6 0 1 1 .8 3.9M2 2.8v4.7h4.7" /></svg> Replay intro</button>
          </div>
        </section>

        <section className="work-studies" id="work" aria-labelledby="work-heading">
          <div className="work-head">
            <h2 id="work-heading" data-mask><span>Selected <em>work.</em></span></h2>
            <a href="#project-archive">Project archive <Arrow /></a>
          </div>
          <nav className="work-contents" aria-label="Featured case studies">
            {FEATURED_WORK.map(project => (
              <a key={project.kind} href={'#case-' + project.kind}><span>{project.number}</span>{project.shortName}<Arrow /></a>
            ))}
          </nav>
          <div className="work-storyboard">
            <WorkSequence />
            <div className="work-storyboard__chapters">{FEATURED_WORK.map(project => <ProjectStory project={project} key={project.kind} />)}</div>
          </div>
        </section>

        <section id="project-archive" className="work-archive" aria-labelledby="archive-heading">
          <div className="archive-head"><h2 id="archive-heading" data-mask><span>Project <em>archive.</em></span></h2></div>
          <fieldset className="archive-filter">
            <legend className="sr-only">Filter projects</legend>
            {(Object.entries(archiveGroups) as [keyof typeof archiveGroups, string][]).map(([group, label]) => (
              <label key={group}>
                <input type="radio" name="archive-group" value={group} defaultChecked={group === 'all'} />
                <span>{label} <small>{group === 'all' ? ARCHIVE_WORK.length : ARCHIVE_WORK.filter(work => work.group === group).length}</small></span>
              </label>
            ))}
          </fieldset>
          <div className="archive-list">{ARCHIVE_WORK.map(project => (
            <a className="archive-item" data-group={project.group} href={project.href} key={project.number} target="_blank" rel="noreferrer">
              <span className="archive-item__number">{project.number}</span>
              <div className="archive-item__text">
                <span className="archive-item__category">{project.category.split(' / ')[0]}</span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
              <Arrow diagonal />
            </a>
          ))}</div>
        </section>

        <section className="signal-about" id="about" aria-labelledby="about-heading">
          <div className="signal-about__intro">
            <div>
              <p className="signal-label">ABOUT ME</p>
              <h2 id="about-heading" data-mask><span>Hi, I’m <em>Arif.</em></span></h2>
              <p>I’m a full-stack developer from Salem, finishing my B.Tech in Information Technology in 2027. I started with JavaScript and learned to ship by building tools for the people around me.</p>
              <a className="signal-cta" href="/t-mohammed-arif.pdf" target="_blank" rel="noreferrer">Read my résumé <Arrow diagonal /></a>
            </div>
            <figure className="signal-portrait">
              <img src="/images/arif-transparent.webp" width="1254" height="1254" alt="T. Mohammed Arif" loading="lazy" />
            </figure>
          </div>
          <div className="signal-practice">
            <div id="experience">
              <h3>Experience</h3>
              <dl>
                <div><dt>Valli Super Speciality Hospital</dt><dd>Software Technician / Digital Operations · 1 year</dd></div>
                <div><dt>Video Editor</dt><dd>Freelance content production and editing</dd></div>
              </dl>
            </div>
            <div id="capabilities">
              <h3>What I work with</h3>
              <dl>{CAPABILITIES.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.items}</dd></div>)}</dl>
            </div>
          </div>
        </section>

        <section className="signal-end" id="contact" aria-labelledby="contact-heading">
          <svg className="desk-end__print" viewBox="0 0 500 340" fill="none" aria-hidden="true">
            <path d="M78 52H412V257H78ZM206 257V289H284V257M152 290H338M98 68H391V231H98Z" />
            <path d="M152 119 120 150 152 181M336 119 368 150 336 181M266 106 221 196" />
            <path d="M403 246h-14M78 15v21m-28 16H29m411 0h21m-49-37v21m0 237v22m28-38h21m-383 16v22m-28-38H29" strokeDasharray="2 5" />
          </svg>
          <div className="signal-end__inner">
            <p className="signal-label">OPEN TO ROLES AND COLLABORATIONS</p>
            <h2 id="contact-heading" data-mask><span>Let’s <em>talk.</em></span></h2>
            <a href={'mailto:' + email} className="signal-contact">{email} <Arrow diagonal /></a>
          </div>
          <footer className="signal-footer">
            <span>© 2027 T. MOHAMMED ARIF</span>
            <nav aria-label="Social links">
              <a href="https://github.com/mohammed-arif-23" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
              <a href="https://linkedin.com/in/mohammedarif2303" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
              <a href="#home">Back to top <Arrow /></a>
            </nav>
          </footer>
        </section>
      </main>
    </div>
  );
}
