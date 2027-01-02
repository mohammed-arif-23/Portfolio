'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ARCHIVE_WORK, CAPABILITIES, FEATURED_WORK, archiveGroups, type FeaturedWork } from '@/lib/portfolio-stories';
import FieldHero from './portfolio/FieldHero';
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

export default function PortfolioField() {
  const root = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const landscape = node.querySelector('.field-contact__city');
      const portrait = node.querySelector('.signal-portrait img');
      if (landscape) {
        gsap.fromTo(landscape, { scale: 1.08, yPercent: 8 }, {
          scale: 1.2, yPercent: 0, ease: 'none',
          scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'bottom bottom', scrub: .7 },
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
    <div className="portfolio-workbench portfolio-field" ref={root}>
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
        <noscript><style>{'.field-hero{height:auto}.field-screen{position:relative}.work-sequence{display:none}.work-storyboard{display:block}.work-storyboard .work-case{min-height:0}.work-case__mobile-cover{display:block}'}</style></noscript>
        <FieldHero />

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
          <img className="field-contact__city" src="/images/field/salem-dusk.webp" width="1672" height="941" alt="" loading="lazy" />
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
