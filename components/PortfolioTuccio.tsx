'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type ProjectKind = 'maruthuva' | 'tutovyn';

type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  role: string;
  summary: string;
  brief: string;
  build: string;
  stack: string[];
  status: string;
  href: string;
  kind: ProjectKind;
  footnote: string;
};

const PROJECTS: Project[] = [
  {
    id: 'maruthuva',
    number: '01',
    title: 'Maruthuva Vazhikati',
    category: 'TAMIL + ENGLISH / PATIENT GUIDANCE',
    role: 'Product direction / Web development',
    summary: 'A hometown guide connecting patients, facilitators and healthcare services.',
    brief: 'Finding the right specialist, diagnostic service or follow-up should not feel like navigating a maze—especially when a patient is already under pressure.',
    build: 'A Tamil and English healthcare-guidance experience organised around specialties, diagnostics, medical travel, elder care, patient follow-ups and a facilitator partner programme.',
    stack: ['Next.js', 'TypeScript', 'Responsive UI', 'Healthcare workflows'],
    status: 'In development',
    href: 'https://github.com/msmohanaaravindh-ops/maruthuva-vazhikati',
    kind: 'maruthuva',
    footnote: 'PRODUCT DIRECTION / NEXT.JS',
  },
  {
    id: 'tutovyn',
    number: '02',
    title: 'Tutovyn',
    category: 'AI CLASSROOM / MULTI-AGENT LEARNING',
    role: 'Product concept / Full-stack build',
    summary: 'An AI-powered classroom platform with multi-agents, voice doubts, auto lessons and quizzes.',
    brief: 'A learner needs more than a chatbot. They need a lesson that moves, a place to ask a question without breaking the flow, and a way to see whether the idea actually landed.',
    build: 'A multi-agent classroom with an AI teacher, assistant and classmates; voice and text doubts; lesson and presentation generation; interactive simulations; and quizzes that surface gaps in understanding.',
    stack: ['Next.js', 'TypeScript', 'OpenMAIC', 'AI agents'],
    status: 'Product build',
    href: 'https://github.com/mohammed-arif-23/edusphere-ai',
    kind: 'tutovyn',
    footnote: 'FORMERLY EDUSPHERE AI / BUILT ON OPENMAIC',
  },
];

const TOOLS = [
  { name: 'Next.js', src: '/images/logos/Next.js.svg' },
  { name: 'React', src: '/images/logos/React.svg' },
  { name: 'JavaScript', src: '/images/logos/JavaScript.svg' },
  { name: 'TypeScript', src: '/images/logos/TypeScript.svg' },
  { name: 'Python', src: '/images/logos/Python.svg' },
  { name: 'PostgreSQL', src: '/images/logos/PostgreSQL.svg' },
  { name: 'MongoDB', src: '/images/logos/MongoDB.svg' },
  { name: 'Node.js', src: '/images/logos/Node.js.svg' },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className="tuccio-arrow" viewBox="0 0 24 24" aria-hidden="true">
      {diagonal ? <path d="M5 19 19 5M7 5h12v12" /> : <path d="M3 12h17M13 5l7 7-7 7" />}
    </svg>
  );
}

function LogoMark() {
  return <span className="tuccio-logo">Arif<span>.</span></span>;
}

function MaruthuvaArtwork() {
  return (
    <svg viewBox="0 0 760 500" className="tuccio-project-art" role="img" aria-label="Maruthuva Vazhikati healthcare guidance website displayed on a laptop">
      <defs>
        <linearGradient id="maruthuva-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8f7f0" />
          <stop offset="1" stopColor="#dce9dc" />
        </linearGradient>
      </defs>
      <rect x="60" y="42" width="640" height="390" rx="10" fill="#c6d1c4" stroke="#171614" strokeWidth="2" />
      <rect x="78" y="60" width="604" height="350" rx="4" fill="url(#maruthuva-screen)" />
      <rect x="78" y="60" width="604" height="42" fill="#fbfaf5" />
      <text x="104" y="87" fill="#1b4535" fontSize="16" fontFamily="Georgia,serif">மருத்துவ வழிகாட்டி</text>
      <text x="500" y="86" fill="#344b3c" fontSize="9" letterSpacing="1.2">HOME  SERVICES  HELP</text>
      <text x="110" y="155" fill="#1b4535" fontSize="31" fontFamily="Georgia,serif">Your hometown guide</text>
      <text x="110" y="193" fill="#1b4535" fontSize="31" fontFamily="Georgia,serif">to your medical journey.</text>
      <text x="112" y="225" fill="#526557" fontSize="13">உங்கள் ஊரின் மருத்துவ வழிகாட்டி.</text>
      <rect x="112" y="258" width="154" height="38" rx="19" fill="#276b4c" />
      <text x="189" y="282" textAnchor="middle" fill="#fff" fontSize="11">Find guidance ↗</text>
      <circle cx="550" cy="235" r="94" fill="#d6e4d1" />
      <path d="M493 310c5-51 22-83 57-83s52 32 57 83" fill="#719d7c" />
      <circle cx="550" cy="194" r="35" fill="#c88f69" />
      <path d="M516 190c4-38 67-50 74 0-12-10-20-13-38-11-15 1-25 7-36 11" fill="#273f32" />
      <path d="M584 310c4-37 17-60 43-60s38 23 42 60" fill="#d6a16d" />
      <circle cx="626" cy="222" r="25" fill="#b77e5d" />
      <path d="M601 220c5-27 47-34 53 0-14-8-28-8-53 0" fill="#283f32" />
      <path d="M36 433h690l-78 43H110z" fill="#b9c3b7" stroke="#171614" strokeWidth="2" />
      <path d="M304 440h152l-20 20H325z" fill="#8c998e" />
      <circle cx="380" cy="51" r="3" fill="#171614" />
    </svg>
  );
}

function TutovynArtwork() {
  return (
    <svg viewBox="0 0 760 500" className="tuccio-project-art" role="img" aria-label="Tutovyn AI classroom interface displayed on a laptop">
      <defs>
        <linearGradient id="tutovyn-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#201238" />
          <stop offset=".56" stopColor="#56309b" />
          <stop offset="1" stopColor="#a36de2" />
        </linearGradient>
        <linearGradient id="tutovyn-wave" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8d5cf6" stopOpacity=".1" />
          <stop offset=".5" stopColor="#e0c5ff" stopOpacity=".85" />
          <stop offset="1" stopColor="#7d5af2" stopOpacity=".1" />
        </linearGradient>
      </defs>
      <rect x="60" y="42" width="640" height="390" rx="10" fill="#d4c9df" stroke="#171614" strokeWidth="2" />
      <rect x="78" y="60" width="604" height="350" rx="4" fill="url(#tutovyn-screen)" />
      <circle cx="380" cy="215" r="144" fill="#9a6cf2" opacity=".13" />
      <path d="M78 278c92-88 157 42 250-18s146-112 354-20v170H78z" fill="#5c3a9c" opacity=".85" />
      <path d="M78 311c112-74 163 40 278-5s164-75 326-25" fill="none" stroke="url(#tutovyn-wave)" strokeWidth="3" />
      <path d="M78 336c112-74 163 40 278-5s164-75 326-25" fill="none" stroke="#d9baff" strokeWidth="1.3" opacity=".65" />
      <path d="M78 360c112-74 163 40 278-5s164-75 326-25" fill="none" stroke="#d9baff" strokeWidth="1" opacity=".35" />
      <text x="112" y="111" fill="#f6f0ff" fontSize="19" fontFamily="Georgia,serif">Tutovyn.</text>
      <text x="112" y="150" fill="#d7c8f5" fontSize="10" letterSpacing="3">YOUR AI CLASSROOM</text>
      <text x="380" y="230" fill="#fffaf1" textAnchor="middle" fontSize="54" fontFamily="Georgia,serif">Learn together.</text>
      <text x="380" y="260" fill="#e4d7f8" textAnchor="middle" fontSize="12" letterSpacing="2">TEACHER / ASSISTANT / CLASSMATES</text>
      <rect x="270" y="295" width="220" height="42" rx="21" fill="#f3efe6" opacity=".95" />
      <text x="380" y="321" fill="#241a37" textAnchor="middle" fontSize="12" fontWeight="600">Enter the classroom ↗</text>
      <path d="M36 433h690l-78 43H110z" fill="#b8b1bd" stroke="#171614" strokeWidth="2" />
      <path d="M304 440h152l-20 20H325z" fill="#8e8792" />
      <circle cx="380" cy="51" r="3" fill="#171614" />
    </svg>
  );
}

function ProjectArtwork({ kind }: { kind: ProjectKind }) {
  return kind === 'maruthuva' ? <MaruthuvaArtwork /> : <TutovynArtwork />;
}

function ProjectSection({ project }: { project: Project }) {
  return (
    <section className={'tuccio-project tuccio-project--' + project.kind} id={project.id} aria-labelledby={project.id + '-title'}>
      <div className="tuccio-project__top">
        <span>{project.number} / PROJECT</span>
        <span>{project.category}</span>
      </div>
      <div className="tuccio-project__main">
        <div className="tuccio-project__copy">
          <p className="tuccio-project__role">{project.category}</p>
          <h2 id={project.id + '-title'}>
            {project.kind === 'maruthuva' ? <>Maruthuva<br /><em>Vazhikati.</em></> : <>Tutovyn<span>.</span></>}
          </h2>
          <p className="tuccio-project__lead">{project.summary}</p>
          <p className="tuccio-project__body">{project.build}</p>
          <div className="tuccio-project__tags">
            {project.stack.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <a href={project.href} target="_blank" rel="noreferrer" className="tuccio-text-link">Explore the source <Arrow diagonal /></a>
        </div>
        <div className="tuccio-project__visual">
          <ProjectArtwork kind={project.kind} />
        </div>
      </div>
      <div className="tuccio-project__details">
        <div><span>THE BRIEF</span><p>{project.brief}</p></div>
        <div><span>WHAT I BUILT</span><p>{project.build}</p></div>
        <div><span>ROLE / STACK</span><p>{project.role}<br />{project.stack.join(' · ')}</p></div>
      </div>
      <div className="tuccio-project__foot">
        <span>PROJECT / {project.number}</span>
        <span>{project.footnote}</span>
      </div>
    </section>
  );
}

export default function PortfolioTuccio() {
  const rootRef = useRef<HTMLElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const loaderWordRef = useRef<HTMLSpanElement>(null);
  const loaderCountRef = useRef<HTMLSpanElement>(null);
  const loaderDotRef = useRef<HTMLElement>(null);
  const loaderBarRef = useRef<HTMLSpanElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const root = rootRef.current;
    const loader = loaderRef.current;
    const wipe = wipeRef.current;
    const word = loaderWordRef.current;
    const count = loaderCountRef.current;
    const dot = loaderDotRef.current;
    const bar = loaderBarRef.current;
    const page = root?.querySelector<HTMLElement>('.tuccio-page');

    if (!root || !loader || !wipe || !word || !count || !dot || !bar || !page) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      loader.style.display = 'none';
      wipe.style.display = 'none';
      page.style.visibility = 'visible';
      page.style.opacity = '1';
      return undefined;
    }

    gsap.set(page, { autoAlpha: 0 });
    gsap.set(wipe, { autoAlpha: 0, yPercent: 0 });
    gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(dot, { autoAlpha: 0, y: 8 });
    word.textContent = 'A';

    const setProgress = (value: number) => {
      count.textContent = String(value).padStart(2, '0') + '%';
    };

    const loaderTimeline = gsap.timeline({
      onComplete: () => {
        loader.style.display = 'none';
        gsap.set(page, { clearProps: 'visibility,opacity,transform' });
        wipe.style.display = 'none';
        ScrollTrigger.refresh();
      },
    });

    loaderTimeline
      .call(() => setProgress(12), [], 0)
      .to(bar, { scaleX: .12, duration: .22, ease: 'power2.out' }, 0)
      .call(() => { word.textContent = 'AR'; setProgress(38); })
      .to(bar, { scaleX: .38, duration: .28, ease: 'power2.out' }, '+=.12')
      .call(() => { word.textContent = 'ARIF'; setProgress(76); })
      .to(bar, { scaleX: .76, duration: .34, ease: 'power2.out' }, '+=.1')
      .call(() => { setProgress(100); })
      .to(dot, { autoAlpha: 1, y: 0, duration: .18, ease: 'power2.out' }, '<')
      .to(bar, { scaleX: 1, duration: .22, ease: 'power2.out' }, '<')
      .to(loader, { yPercent: -105, duration: .72, ease: 'expo.inOut' }, '+=.18')
      .set(wipe, { autoAlpha: 1 })
      .to(wipe, { yPercent: -105, duration: .82, ease: 'expo.inOut' })
      .to(page, { autoAlpha: 1, duration: .42, ease: 'power2.out' }, '-=.38');

    return () => { loaderTimeline.kill(); };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('.tuccio-reveal', { autoAlpha: 1, y: 0, clearProps: 'all' });
        return;
      }

      gsap.fromTo('.tuccio-hero__eyebrow, .tuccio-hero__title-line, .tuccio-hero__summary, .tuccio-hero__meta', {
        y: 30,
        opacity: 0,
        filter: 'blur(6px)',
      }, {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: .9,
        stagger: .09,
        ease: 'power3.out',
        delay: 2.45,
      });

      gsap.fromTo('.tuccio-hero__portrait', { y: 40, opacity: 0, scale: .97 }, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.15,
        ease: 'power3.out',
        delay: 2.55,
      });

      gsap.utils.toArray<HTMLElement>('.tuccio-reveal', root).forEach((element) => {
        gsap.fromTo(element, { y: 34, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: .85,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 86%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('.tuccio-project__visual', root).forEach((visual) => {
        gsap.fromTo(visual, { y: 34, opacity: 0, scale: .975 }, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: visual, start: 'top 88%', once: true },
        });
      });
    }, root);

    const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-nav-section]'));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection((visible.target as HTMLElement).dataset.navSection || 'home');
    }, { rootMargin: '-34% 0px -56% 0px', threshold: [.1, .25, .45, .65] });

    sections.forEach((section) => observer.observe(section));
    return () => {
      context.revert();
      observer.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="tuccio-root" id="main-content" ref={rootRef}>
      <noscript><style>{'.tuccio-loader{display:none!important}.tuccio-page{visibility:visible!important;opacity:1!important}'}</style></noscript>

      <div className="tuccio-loader" ref={loaderRef} role="status" aria-live="polite">
        <div className="tuccio-loader__top"><span>PORTFOLIO / LOADING</span><span>HOME ↗</span></div>
        <div className="tuccio-loader__center">
          <span className="tuccio-loader__word"><span ref={loaderWordRef}>A</span><i className="tuccio-loader__dot" ref={loaderDotRef}>.</i></span>
        </div>
        <div className="tuccio-loader__bottom">
          <div className="tuccio-loader__track"><span ref={loaderBarRef} /></div>
          <span className="tuccio-loader__count" ref={loaderCountRef}>12%</span>
          <span className="tuccio-loader__note">T MOHAMMED ARIF</span>
        </div>
      </div>

      <div className="tuccio-name-wipe" ref={wipeRef} aria-hidden="true"><span>Arif<i>.</i></span></div>

      <div className="tuccio-page">
        <header className="tuccio-nav">
          <a href="#home" className="tuccio-nav__brand" onClick={closeMenu} aria-label="Arif home"><LogoMark /></a>
          <nav className={menuOpen ? 'tuccio-nav__links tuccio-nav__links--open' : 'tuccio-nav__links'} aria-label="Main navigation">
            <a href="#home" data-active={activeSection === 'home'} onClick={closeMenu}>Home</a>
            <a href="#work" data-active={activeSection === 'work'} onClick={closeMenu}>Work</a>
            <a href="#about" data-active={activeSection === 'about'} onClick={closeMenu}>About</a>
            <a href="#contact" data-active={activeSection === 'contact'} onClick={closeMenu}>Contact</a>
          </nav>
          <a href="#contact" className="tuccio-nav__cta">Let&apos;s talk <Arrow diagonal /></a>
          <button className="tuccio-nav__menu" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span />
          </button>
        </header>

        <section className="tuccio-hero" id="home" data-nav-section="home" aria-labelledby="tuccio-hero-title">
          <div className="tuccio-hero__topline">
            <p className="tuccio-kicker"><span className="tuccio-square" /> FULL-STACK DEVELOPER</p>
            <span>01 / 05</span>
          </div>
          <div className="tuccio-hero__grid">
            <div className="tuccio-hero__copy">
              <p className="tuccio-hero__eyebrow">T. MOHAMMED ARIF</p>
              <h1 className="tuccio-hero__title" id="tuccio-hero-title">
                <span className="tuccio-hero__title-line">Full-Stack</span>
                <span className="tuccio-hero__title-line tuccio-hero__title-line--highlight">Developer.</span>
              </h1>
              <p className="tuccio-hero__summary">I build real-world products, AI experiences and scalable web applications.</p>
              <div className="tuccio-hero__meta">
                <span>SALEM, INDIA</span>
                <span className="tuccio-hero__meta-dot">•</span>
                <span>OPEN FOR OPPORTUNITIES</span>
              </div>
            </div>
            <div className="tuccio-hero__portrait">
              <span className="tuccio-hero__portrait-disc" aria-hidden="true" />
              <Image src="/images/arif-transparent.webp" alt="T Mohammed Arif" width={900} height={900} priority className="tuccio-hero__portrait-image" />
            </div>
          </div>
          <div className="tuccio-hero__bottom"><span>SCROLL TO EXPLORE</span><span>↓</span></div>
        </section>

        <section className="tuccio-intro" aria-labelledby="tuccio-intro-title">
          <div className="tuccio-intro__eyebrow"><span className="tuccio-square" /> 02 / INTRO / WHO I AM</div>
          <div className="tuccio-intro__grid">
            <h2 id="tuccio-intro-title">Everything I build<br />starts from a<br /><em>real problem.</em></h2>
            <div className="tuccio-intro__copy">
              <p>I&apos;m a developer who loves turning ideas into useful, people-centred products using modern web, AI and automation.</p>
              <p>My work moves from the first interface to the API, the data and the operational details that make a product useful after launch.</p>
              <a href="#work" className="tuccio-text-link">Explore selected work <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="tuccio-work-index" id="work" data-nav-section="work" aria-labelledby="tuccio-work-title">
          <div className="tuccio-work-index__head tuccio-reveal">
            <div>
              <p className="tuccio-kicker"><span className="tuccio-square" /> 03 / SELECTED WORK</p>
              <h2 id="tuccio-work-title">Products,<br />experiments &amp;<br /><em>real-world work.</em></h2>
            </div>
            <div className="tuccio-work-index__side">
              <p>A selection of projects I&apos;ve built across AI, healthcare and everyday software.</p>
              <span>02 FEATURED PROJECTS <Arrow /></span>
            </div>
          </div>
          <div className="tuccio-project-list">
            {PROJECTS.map((project) => (
              <a className="tuccio-project-row" href={'#' + project.id} key={project.id}>
                <span className="tuccio-project-row__number">{project.number}</span>
                <span className="tuccio-project-row__name"><b>{project.title}</b><small>{project.category}</small></span>
                <span className="tuccio-project-row__status">{project.status}</span>
                <Arrow diagonal />
              </a>
            ))}
          </div>
          <div className="tuccio-work-index__foot"><span>01 — 02 / FEATURED PROJECTS</span><span>BUILT WITH INTENT / DESIGNED FOR USE</span></div>
        </section>

        <ProjectSection project={PROJECTS[0]} />

        <section className="tuccio-project-chapter" aria-label="Tutovyn project chapter">
          <span className="tuccio-project-chapter__eyebrow">PROJECT / 02</span>
          <h2>Tutovyn<span>.</span></h2>
          <span className="tuccio-project-chapter__caption">AI CLASSROOM PLATFORM</span>
        </section>

        <ProjectSection project={PROJECTS[1]} />

        <section className="tuccio-experience" id="experience" aria-labelledby="tuccio-experience-title">
          <div className="tuccio-experience__head tuccio-reveal">
            <div>
              <p className="tuccio-kicker"><span className="tuccio-square" /> 07 / EXPERIENCE &amp; WORK</p>
              <h2 id="tuccio-experience-title">Experience<span>.</span></h2>
            </div>
            <p>Real-world development, product building and the responsibility of keeping digital systems useful after launch.</p>
          </div>
          <div className="tuccio-experience__timeline">
            <article className="tuccio-experience__row">
              <span className="tuccio-experience__marker" aria-hidden="true" />
              <div className="tuccio-experience__role">
                <h3>Valli Super Speciality Hospital</h3>
                <p>Developer &amp; Digital Operations</p>
              </div>
              <div className="tuccio-experience__meta"><strong>1 Year (Employment)</strong><span>Salem / Hybrid</span></div>
            </article>
            <article className="tuccio-experience__row">
              <span className="tuccio-experience__marker" aria-hidden="true" />
              <div className="tuccio-experience__role">
                <h3>Video Editor</h3>
                <p>Content Production &amp; Editing</p>
              </div>
              <div className="tuccio-experience__meta"><strong>Freelance</strong><span>Independent projects</span></div>
            </article>
          </div>
        </section>

        <section className="tuccio-capabilities" id="capabilities" aria-labelledby="tuccio-capabilities-title">
          <div className="tuccio-capabilities__head tuccio-reveal">
            <p className="tuccio-kicker"><span className="tuccio-square" /> 08 / SKILLS</p>
            <h2 id="tuccio-capabilities-title">Skills &amp;<br /><em>Tools.</em></h2>
          </div>
          <div className="tuccio-tool-grid">
            {TOOLS.map((tool) => (
              <div className="tuccio-tool-tile" key={tool.name}>
                <Image src={tool.src} alt="" width={52} height={52} />
                <b>{tool.name}</b>
              </div>
            ))}
          </div>
        </section>

        <section className="tuccio-about" id="about" data-nav-section="about" aria-labelledby="tuccio-about-title">
          <div className="tuccio-about__heading tuccio-reveal">
            <p className="tuccio-kicker"><span className="tuccio-square" /> 09 / ABOUT / MORE</p>
            <h2 id="tuccio-about-title">A bit<br /><em>about me.</em></h2>
          </div>
          <div className="tuccio-about__copy">
            <p className="tuccio-about__lead">B.Tech (IT) student (2027) with real-world development experience, product building, and a strong interest in AI, healthcare tech and solving practical problems.</p>
            <p>I enjoy taking a product from the first idea through interface design, application logic, APIs, deployment and the details that make it useful to real people.</p>
            <a href="/t-mohammed-arif.pdf" target="_blank" rel="noreferrer" className="tuccio-about__resume">Read more <Arrow diagonal /></a>
          </div>
        </section>

        <section className="tuccio-stats" aria-label="Portfolio highlights">
          <div><strong>10<span>+</span></strong><p>Projects built</p></div>
          <div><strong>1 <em>Yr</em></strong><p>Professional experience</p></div>
          <div><strong>8.4</strong><p>CGPA / B.Tech IT</p></div>
        </section>

        <section className="tuccio-contact" id="contact" data-nav-section="contact" aria-labelledby="tuccio-contact-title">
          <div className="tuccio-contact__copy">
            <p className="tuccio-kicker"><span className="tuccio-square" /> 11 / CONTACT / CTA</p>
            <h2 id="tuccio-contact-title">Let&apos;s build<br />something<br /><em>together.</em></h2>
            <p>I&apos;m open to internships, full-time roles and interesting collaborations.</p>
            <a href="mailto:mohammedarif2303@gmail.com" className="tuccio-contact__cta">Get in touch <Arrow diagonal /></a>
          </div>
          <div className="tuccio-contact__links">
            <a href="mailto:mohammedarif2303@gmail.com"><span>EMAIL</span><b>mohammedarif2303@gmail.com</b><Arrow diagonal /></a>
            <a href="https://github.com/mohammed-arif-23" target="_blank" rel="noreferrer"><span>GITHUB</span><b>mohammed-arif-23</b><Arrow diagonal /></a>
            <a href="https://linkedin.com/in/mohammedarif2303" target="_blank" rel="noreferrer"><span>LINKEDIN</span><b>/in/mohammedarif</b><Arrow diagonal /></a>
          </div>
        </section>

        <footer className="tuccio-footer">
          <a href="#home" className="tuccio-footer__brand"><LogoMark /><span>FULL-STACK DEVELOPER / SALEM, INDIA</span></a>
          <nav aria-label="Footer navigation"><a href="#home">Home</a><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
          <div className="tuccio-footer__bottom"><span>© 2027 T MOHAMMED ARIF</span><a href="#home">BACK TO TOP ↑</a><span>MADE WITH INTENT</span></div>
        </footer>
      </div>
    </main>
  );
}
