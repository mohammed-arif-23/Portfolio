'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type WorkLink = { label: string; href: string };
type FeaturedWork = {
  number: string;
  title: string;
  category: string;
  summary: string;
  details: string[];
  links: WorkLink[];
  mark: string;
};
type ArchiveWork = {
  number: string;
  title: string;
  category: string;
  summary: string;
  href: string;
};

const FEATURED_WORK: FeaturedWork[] = [
  {
    number: '01',
    title: 'College websites',
    category: 'INSTITUTIONAL WEB / PHP + MYSQL',
    summary: 'Three college platforms built around the people who publish, study and enquire.',
    details: [
      'AVS Engineering College — a PHP/MySQL headless CMS with REST APIs for the public website.',
      'Sakthi Kailash Women’s College — a mobile-first PHP results portal using JSON, registration number and date of birth, with symposium registration and coordinator access.',
      'AVS College of Arts & Science — a responsive Omalur campus website with an admissions enquiry experience.',
    ],
    links: [
      { label: 'AVS Engineering College', href: 'https://www.avsenggcollege.ac.in/' },
      { label: 'Sakthi Kailash Women’s College', href: 'https://sakthikailashcollege.ac.in/' },
      { label: 'AVS College of Arts & Science', href: 'https://www.avscollegeomalur.edu.in/' },
    ],
    mark: '03',
  },
  {
    number: '02',
    title: 'Valli Super Speciality Hospital',
    category: 'HEALTHCARE / PRODUCT ENGINEERING',
    summary: 'Software, public web and event systems built inside a working hospital environment.',
    details: [
      'A Next.js event-registration platform that processed 2,000+ paid registrations across three events, with server-side Razorpay verification and automated confirmation emails.',
      'A MERN marketing PWA used by 15+ staff, alongside task-management and performance tools for hospital teams.',
      'Hospital website maintenance, search visibility, event IT, campaign assets and day-to-day digital operations.',
    ],
    links: [
      { label: 'Valli Hospital website', href: 'https://www.vallihospital.in/' },
    ],
    mark: 'V',
  },
  {
    number: '03',
    title: 'HashPrime',
    category: 'FULL-STACK PRODUCT / DIGITAL OPERATIONS',
    summary: 'A connected brand, public website, application and internal operating system.',
    details: [
      'Designed the public website and built the product experience with Next.js, MongoDB and Tailwind CSS.',
      'Implemented time-based two-factor authentication and admin workflows for identity review, deposit verification and support tickets.',
      'Handled CMS workflows, domain and SSL configuration, launch work and technical SEO audits.',
    ],
    links: [
      { label: 'HashPrime website', href: 'https://www.hashprime.in/' },
      { label: 'Business experience', href: 'https://www.hashprime.in/hash-prime-groups' },
      { label: 'Features', href: 'https://www.hashprime.in/features' },
    ],
    mark: 'H',
  },
];

const ARCHIVE_WORK: ArchiveWork[] = [
  {
    number: '04',
    title: '360° AVS Campus Tour',
    category: 'IMMERSIVE WEB / PANORAMIC NAVIGATION',
    summary: 'A campus tour built from connected panoramic photographs, a draggable viewer and scene hotspots.',
    href: 'https://360-pano-avs.vercel.app/',
  },
  {
    number: '05',
    title: 'V8 Engine Digital Twin',
    category: '3D / PHYSICS / TELEMETRY',
    summary: 'An interactive vehicle simulator combining engine and car dynamics, real-time 3D, telemetry and analytics.',
    href: 'https://github.com/mohammed-arif-23/digital-twin',
  },
  {
    number: '06',
    title: 'ScreenCoder',
    category: 'AI / DESIGN TOOLING',
    summary: 'Turns a paper sketch into an editable interface with a shared design document, inspector and live preview.',
    href: 'https://github.com/mohammed-arif-23/screencoder',
  },
  {
    number: '07',
    title: 'Interview IQ',
    category: 'AI / INTERVIEW PRACTICE',
    summary: 'A practice studio for recording answers, correcting transcripts and comparing a first response with a retry.',
    href: 'https://github.com/mohammed-arif-23/InterviewIQ',
  },
  {
    number: '08',
    title: 'LeanSphere',
    category: 'AI / LEARNING MANAGEMENT',
    summary: 'A full-stack learning platform with student and admin experiences, study assistance and learning workflows.',
    href: 'https://github.com/mohammed-arif-23/leansphere-firebase',
  },
  {
    number: '09',
    title: 'Zero-Waste Packaging Recommender',
    category: 'SUSTAINABILITY / RECOMMENDATION SYSTEM',
    summary: 'Recommends packaging materials using product traits, fragility, cost and environmental-impact estimates.',
    href: 'https://github.com/mohammed-arif-23/ai-zero-waste-management',
  },
  {
    number: '10',
    title: 'Certificate PWA',
    category: 'PWA / DOCUMENT GENERATION',
    summary: 'An installable certificate workflow with email verification, PDF generation and a feedback system.',
    href: 'https://github.com/mohammed-arif-23/certificate-pwa',
  },
  {
    number: '11',
    title: 'Service Monitor',
    category: 'DASHBOARD / OBSERVABILITY',
    summary: 'A 30-day service-usage triage dashboard with a Node API, filters, data-quality checks and ECharts trends.',
    href: 'https://service-monitor-xi.vercel.app/',
  },
  {
    number: '12',
    title: 'CinemaHub',
    category: 'FULL-STACK / BOOKING PLATFORM',
    summary: 'A movie discovery and ticket-booking application with showtimes, interactive seat selection and booking history.',
    href: 'https://github.com/mohammed-arif-23/cinemahub',
  },
  {
    number: '13',
    title: 'ShopWeb',
    category: 'E-COMMERCE / NEXT.JS',
    summary: 'A responsive shopping application with Firebase authentication and a synchronised cart.',
    href: 'https://github.com/mohammed-arif-23/shopping',
  },
  {
    number: '14',
    title: 'AI Movie Recommender',
    category: 'MACHINE LEARNING / RECOMMENDATIONS',
    summary: 'A Streamlit app that recommends films using genre similarity and release-year proximity.',
    href: 'https://github.com/mohammed-arif-23/nm-movieapi',
  },
  {
    number: '15',
    title: 'Handwritten Digit Recognition',
    category: 'COMPUTER VISION / PYTORCH',
    summary: 'Separates multiple handwritten digits with OpenCV and classifies each crop using a CNN.',
    href: 'https://github.com/mohammed-arif-23/multi-digit-handwritten-number-predictor',
  },
  {
    number: '16',
    title: 'Healthcare campaigns & Python automation',
    category: 'CREATIVE PRODUCTION / AUTOMATION',
    summary: 'Conference identities, registration creatives, session layouts, print assets, CSV-driven email and image-text workflows.',
    href: 'https://www.vallihospital.in/',
  },
  {
    number: '17',
    title: 'No-Due Generator',
    category: 'COLLEGE UTILITY / WEB APP',
    summary: 'A focused college utility build.',
    href: 'https://no-due-generator-app.vercel.app/',
  },
  {
    number: '18',
    title: 'Maruthuva Vazhikati',
    category: 'HEALTHCARE / BILINGUAL GUIDANCE',
    summary: 'Tamil and English patient guidance for specialties, diagnostics, medical travel, elder care and follow-ups, with a facilitator partner programme.',
    href: 'https://github.com/msmohanaaravindh-ops/maruthuva-vazhikati',
  },
  {
    number: '19',
    title: 'Tutovyn',
    category: 'AI CLASSROOM / MULTI-AGENT LEARNING',
    summary: 'An AI classroom with teacher, assistant and classmates, voice doubts, generated lessons, simulations and quizzes.',
    href: 'https://github.com/mohammed-arif-23/edusphere-ai',
  },
];

const CAPABILITIES = [
  {
    title: 'Frontend',
    items: 'Next.js · React · TypeScript · JavaScript · HTML · CSS · Tailwind',
  },
  {
    title: 'Backend & APIs',
    items: 'Node.js · REST APIs · Authentication · Validation · Payment verification · Webhooks',
  },
  {
    title: 'Data',
    items: 'MongoDB · PostgreSQL · MySQL · Firebase · Supabase',
  },
  {
    title: 'AI & automation',
    items: 'Python · AI integrations · Agent workflows · OCR · CSV automation · Model evaluation',
  },
  {
    title: 'Production',
    items: 'Git · Vercel · Domain & SSL · SEO · GEO · Performance · Monitoring',
  },
  {
    title: 'Product & visual systems',
    items: 'Information architecture · Responsive design · Interaction design · Campaign production',
  },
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

function FeaturedProject({ project }: { project: FeaturedWork }) {
  return (
    <article className="tuccio-featured-work tuccio-reveal">
      <div className="tuccio-featured-work__index">
        <span>{project.number}</span>
        <span>SELECTED WORK</span>
      </div>
      <div className="tuccio-featured-work__body">
        <div className="tuccio-featured-work__copy">
          <p className="tuccio-kicker">{project.category}</p>
          <h3>{project.title}<span>.</span></h3>
          <p className="tuccio-featured-work__summary">{project.summary}</p>
          <ul>
            {project.details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
          <div className="tuccio-featured-work__links">
            {project.links.map((link) => (
              <a href={link.href} key={link.href} target="_blank" rel="noreferrer">
                {link.label}<Arrow diagonal />
              </a>
            ))}
          </div>
        </div>
        <div className="tuccio-featured-work__mark" aria-hidden="true">
          <span>{project.mark}</span>
          <svg viewBox="0 0 240 240">
            <circle cx="120" cy="120" r="93" />
            <circle cx="120" cy="120" r="67" />
            <path d="M28 120h184M120 28v184M55 55l130 130M185 55 55 185" />
          </svg>
        </div>
      </div>
    </article>
  );
}

function ArchiveRow({ project }: { project: ArchiveWork }) {
  return (
    <a className="tuccio-archive-row" href={project.href} target="_blank" rel="noreferrer">
      <span className="tuccio-archive-row__number">{project.number}</span>
      <span className="tuccio-archive-row__name">{project.title}</span>
      <span className="tuccio-archive-row__category">{project.category}</span>
      <span className="tuccio-archive-row__summary">{project.summary}</span>
      <Arrow diagonal />
    </a>
  );
}

export default function PortfolioTuccio() {
  const rootRef = useRef<HTMLElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const loaderWordRef = useRef<HTMLSpanElement>(null);
  const loaderCountRef = useRef<HTMLSpanElement>(null);
  const loaderBarRef = useRef<HTMLSpanElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const wipeCircleRef = useRef<HTMLSpanElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const root = rootRef.current;
    const loader = loaderRef.current;
    const word = loaderWordRef.current;
    const count = loaderCountRef.current;
    const bar = loaderBarRef.current;
    const wipe = wipeRef.current;
    const circle = wipeCircleRef.current;

    if (!root || !loader || !word || !count || !bar || !wipe || !circle) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem('arif-portfolio-intro') === 'seen';
    } catch {
      alreadySeen = false;
    }

    const skipIntro = () => {
      loader.style.display = 'none';
      wipe.style.display = 'none';
    };

    if (reducedMotion || alreadySeen || window.location.hash || window.scrollY > 40) {
      skipIntro();
      return;
    }

    let cancelled = false;
    let timeline: gsap.core.Timeline | undefined;

    gsap.set(wipe, { autoAlpha: 0 });
    gsap.set(circle, { scale: 0.02, transformOrigin: '50% 50%' });
    gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(word, { yPercent: 115, autoAlpha: 0, filter: 'blur(12px)' });

    const setProgress = (value: number) => {
      count.textContent = String(value).padStart(2, '0') + '%';
    };

    const ready = Promise.race([
      document.fonts.ready.then(() => undefined),
      new Promise<void>((resolve) => window.setTimeout(resolve, 500)),
    ]);

    ready.then(() => {
      if (cancelled) return;

      timeline = gsap.timeline({
        onComplete: () => {
          loader.style.display = 'none';
          wipe.style.display = 'none';
          try {
            window.sessionStorage.setItem('arif-portfolio-intro', 'seen');
          } catch {
            // The page remains usable when storage is unavailable.
          }
          ScrollTrigger.refresh();
        },
      });

      timeline
        .call(() => setProgress(32), [], 0)
        .to(bar, { scaleX: 0.32, duration: 0.24, ease: 'power2.out' }, 0)
        .to(word, { yPercent: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.72, ease: 'expo.out' }, 0.02)
        .call(() => setProgress(68), [], 0.35)
        .to(bar, { scaleX: 0.68, duration: 0.24, ease: 'power2.inOut' }, 0.35)
        .call(() => setProgress(100), [], 0.72)
        .to(bar, { scaleX: 1, duration: 0.22, ease: 'power2.inOut' }, 0.72)
        .to(loader, { yPercent: -105, duration: 0.62, ease: 'expo.inOut' }, 0.9)
        .to(wipe, { autoAlpha: 1, duration: 0.01 }, 0.88)
        .to(circle, { scale: 4, duration: 0.82, ease: 'expo.inOut' }, 1.02)
        .to(wipe, { autoAlpha: 0, duration: 0.01 }, 1.86);
    });

    return () => {
      cancelled = true;
      timeline?.kill();
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('.tuccio-reveal', { autoAlpha: 1, y: 0, clearProps: 'all' });
        return;
      }

      gsap.utils.toArray<HTMLElement>('.tuccio-reveal', root).forEach((element) => {
        gsap.fromTo(element, {
          y: 34,
          autoAlpha: 0,
          filter: 'blur(5px)',
        }, {
          y: 0,
          autoAlpha: 1,
          filter: 'blur(0px)',
          immediateRender: false,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.fromTo('.tuccio-hero__title-line', {
        yPercent: 110,
        autoAlpha: 0,
      }, {
        yPercent: 0,
        autoAlpha: 1,
        duration: 1.1,
        stagger: 0.1,
        ease: 'expo.out',
        delay: 0.12,
      });
    }, root);

    const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-nav-section]'));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.getAttribute('data-nav-section') || 'home');
    }, { rootMargin: '-34% 0px -56% 0px', threshold: [0.1, 0.25, 0.45, 0.65] });

    sections.forEach((section) => observer.observe(section));

    return () => {
      context.revert();
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="tuccio-root" id="main-content" ref={rootRef}>
      <noscript>
        <style>{'.tuccio-loader,.tuccio-name-wipe{display:none!important}.tuccio-page{visibility:visible!important;opacity:1!important}'}</style>
      </noscript>

      <div className="tuccio-loader" ref={loaderRef} role="status" aria-live="polite">
        <div className="tuccio-loader__top">
          <span>T MOHAMMED ARIF</span>
          <span>LOADING EXPERIENCE</span>
        </div>
        <div className="tuccio-loader__center">
          <span className="tuccio-loader__word" ref={loaderWordRef}>Arif<span>.</span></span>
        </div>
        <div className="tuccio-loader__bottom">
          <div className="tuccio-loader__track"><span ref={loaderBarRef} /></div>
          <span className="tuccio-loader__count" ref={loaderCountRef}>00%</span>
          <span className="tuccio-loader__note">PORTFOLIO / 2027</span>
        </div>
      </div>

      <div className="tuccio-name-wipe" ref={wipeRef} aria-hidden="true">
        <span className="tuccio-name-wipe__word">Arif<span>.</span></span>
        <span className="tuccio-name-wipe__circle" ref={wipeCircleRef} />
      </div>

      <div className="tuccio-page">
        <header className="tuccio-nav">
          <a href="#home" className="tuccio-nav__brand" onClick={closeMenu} aria-label="Arif home">
            <LogoMark />
          </a>
          <nav className={menuOpen ? 'tuccio-nav__links tuccio-nav__links--open' : 'tuccio-nav__links'} aria-label="Main navigation">
            <a href="#home" data-active={activeSection === 'home'} onClick={closeMenu}>Home</a>
            <a href="#work" data-active={activeSection === 'work'} onClick={closeMenu}>Work</a>
            <a href="#about" data-active={activeSection === 'about'} onClick={closeMenu}>About</a>
            <a href="#contact" data-active={activeSection === 'contact'} onClick={closeMenu}>Contact</a>
          </nav>
          <a href="#contact" className="tuccio-nav__cta">Let&apos;s talk <Arrow diagonal /></a>
          <button
            className="tuccio-nav__menu"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span />
          </button>
        </header>

        <section className="tuccio-hero" id="home" data-nav-section="home" aria-labelledby="tuccio-hero-title">
          <div className="tuccio-hero__topline">
            <p className="tuccio-kicker"><span className="tuccio-square" /> FULL-STACK DEVELOPER</p>
            <span>SALEM, INDIA / 2027</span>
          </div>
          <div className="tuccio-hero__grid">
            <div className="tuccio-hero__copy">
              <p className="tuccio-hero__eyebrow">T. MOHAMMED ARIF</p>
              <h1 className="tuccio-hero__title" id="tuccio-hero-title">
                <span className="tuccio-hero__title-line">Building</span>
                <span className="tuccio-hero__title-line tuccio-hero__title-line--highlight">useful products.</span>
              </h1>
              <p className="tuccio-hero__summary">I build real-world software, AI experiences and digital systems — from the first interface to the details that make them work after launch.</p>
              <div className="tuccio-hero__meta">
                <span>FULL-STACK DEVELOPMENT</span>
                <span className="tuccio-hero__meta-dot">•</span>
                <span>OPEN FOR OPPORTUNITIES</span>
              </div>
            </div>
          </div>
          <div className="tuccio-hero__bottom"><span>SCROLL TO EXPLORE</span><span>↓</span></div>
        </section>

        <section className="tuccio-intro tuccio-reveal" aria-labelledby="tuccio-intro-title">
          <div className="tuccio-intro__eyebrow"><span className="tuccio-square" /> 02 / THE APPROACH</div>
          <div className="tuccio-intro__grid">
            <h2 id="tuccio-intro-title">Everything I build<br />starts from a<br /><em>real problem.</em></h2>
            <div className="tuccio-intro__copy">
              <p>I work across interface design, application logic, APIs, data and deployment. The goal is not just to make a screen look finished — it is to make the product useful to the people relying on it.</p>
              <p>My strongest work comes from real environments: college websites, hospital operations, product systems and tools that solve repeated problems.</p>
              <a href="#work" className="tuccio-text-link">Explore the work <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="tuccio-text-rail" aria-label="Build learn iterate">
          <div className="tuccio-text-rail__track">
            <span>BUILD WITH INTENT</span><i>✳</i><span>LEARN BY SHIPPING</span><i>✳</i><span>MAKE IT USEFUL</span><i>✳</i><span>BUILD WITH INTENT</span><i>✳</i><span>LEARN BY SHIPPING</span><i>✳</i><span>MAKE IT USEFUL</span><i>✳</i>
          </div>
        </section>

        <section className="tuccio-work-index" id="work" data-nav-section="work" aria-labelledby="tuccio-work-title">
          <div className="tuccio-work-index__head tuccio-reveal">
            <div>
              <p className="tuccio-kicker"><span className="tuccio-square" /> 03 / SELECTED WORK</p>
              <h2 id="tuccio-work-title">Built for<br />real <em>people.</em></h2>
            </div>
            <div className="tuccio-work-index__side">
              <p>First, the work with real users. Then the products, experiments and systems built along the way.</p>
              <span>19 PROJECTS / SELECTED ARCHIVE <Arrow /></span>
            </div>
          </div>

          <div className="tuccio-featured-list">
            {FEATURED_WORK.map((project) => <FeaturedProject project={project} key={project.number} />)}
          </div>

          <div className="tuccio-archive">
            <div className="tuccio-archive__heading">
              <p className="tuccio-kicker"><span className="tuccio-square" /> THE REST / PROJECT ARCHIVE</p>
              <span>04 — 19</span>
            </div>
            <div className="tuccio-archive__list">
              {ARCHIVE_WORK.map((project) => <ArchiveRow project={project} key={project.number} />)}
            </div>
          </div>
          <div className="tuccio-work-index__foot"><span>01 — 19 / BUILDS & EXPERIMENTS</span><span>TUTOVYN / FINAL FEATURE</span></div>
        </section>

        <section className="tuccio-experience" id="experience" aria-labelledby="tuccio-experience-title">
          <div className="tuccio-experience__head tuccio-reveal">
            <div>
              <p className="tuccio-kicker"><span className="tuccio-square" /> 04 / EXPERIENCE</p>
              <h2 id="tuccio-experience-title">Work that<br /><em>stays live.</em></h2>
            </div>
            <p>Real-world development means owning the work after deployment: updates, support, reliability, content and the people using the system.</p>
          </div>
          <div className="tuccio-experience__timeline">
            <article className="tuccio-experience__row">
              <span className="tuccio-experience__marker" aria-hidden="true" />
              <div className="tuccio-experience__role">
                <h3>Valli Super Speciality Hospital</h3>
                <p>Software Technician / Digital Operations</p>
              </div>
              <div className="tuccio-experience__meta"><strong>1 year</strong><span>Salem / Hybrid</span></div>
            </article>
            <article className="tuccio-experience__row">
              <span className="tuccio-experience__marker" aria-hidden="true" />
              <div className="tuccio-experience__role">
                <h3>Video Editor</h3>
                <p>Content production & editing</p>
              </div>
              <div className="tuccio-experience__meta"><strong>Freelance</strong><span>Independent projects</span></div>
            </article>
          </div>
        </section>

        <section className="tuccio-capabilities" id="capabilities" aria-labelledby="tuccio-capabilities-title">
          <div className="tuccio-capabilities__head tuccio-reveal">
            <p className="tuccio-kicker"><span className="tuccio-square" /> 05 / CAPABILITIES</p>
            <h2 id="tuccio-capabilities-title">Tools are<br /><em>the medium.</em></h2>
          </div>
          <div className="tuccio-capabilities__list">
            {CAPABILITIES.map((capability, index) => (
              <article className="tuccio-capability" key={capability.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div><h3>{capability.title}</h3><p>{capability.items}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="tuccio-about" id="about" data-nav-section="about" aria-labelledby="tuccio-about-title">
          <div className="tuccio-about__heading tuccio-reveal">
            <p className="tuccio-kicker"><span className="tuccio-square" /> 06 / ABOUT</p>
            <h2 id="tuccio-about-title">Developer.<br />Builder.<br /><em>Learner.</em></h2>
          </div>
          <div className="tuccio-about__copy">
            <p className="tuccio-about__lead">I&apos;m T. Mohammed Arif, a B.Tech Information Technology student graduating in 2027, based in Salem, India.</p>
            <p>I started building with JavaScript and kept learning by shipping projects, reading documentation, debugging real systems and working with people who depend on the software.</p>
            <p>My interests sit where full-stack development, AI, healthcare technology and thoughtful interface design meet.</p>
            <a href="/t-mohammed-arif.pdf" target="_blank" rel="noreferrer" className="tuccio-about__resume">Read my résumé <Arrow diagonal /></a>
          </div>
        </section>

        <section className="tuccio-stats" aria-label="Portfolio highlights">
          <div><strong>15<span>+</span></strong><p>Builds & experiments</p></div>
          <div><strong>1 <em>Yr</em></strong><p>Professional experience</p></div>
          <div><strong>8.4</strong><p>CGPA / B.Tech IT</p></div>
        </section>

        <section className="tuccio-contact" id="contact" data-nav-section="contact" aria-labelledby="tuccio-contact-title">
          <div className="tuccio-contact__copy">
            <p className="tuccio-kicker"><span className="tuccio-square" /> 07 / GET IN TOUCH</p>
            <h2 id="tuccio-contact-title">Let&apos;s build<br />something<br /><em>useful.</em></h2>
            <p>Open to software engineering roles, internships and thoughtful collaborations.</p>
            <a href="mailto:mohammedarif2303@gmail.com" className="tuccio-contact__cta">Send an email <Arrow diagonal /></a>
          </div>
          <div className="tuccio-contact__links">
            <a href="mailto:mohammedarif2303@gmail.com"><span>EMAIL</span><b>mohammedarif2303@gmail.com</b><Arrow diagonal /></a>
            <a href="https://github.com/mohammed-arif-23" target="_blank" rel="noreferrer"><span>GITHUB</span><b>mohammed-arif-23</b><Arrow diagonal /></a>
            <a href="https://linkedin.com/in/mohammedarif2303" target="_blank" rel="noreferrer"><span>LINKEDIN</span><b>/in/mohammedarif2303</b><Arrow diagonal /></a>
          </div>
        </section>

        <footer className="tuccio-footer">
          <a href="#home" className="tuccio-footer__brand"><LogoMark /><span>FULL-STACK DEVELOPER / SALEM, INDIA</span></a>
          <nav aria-label="Footer navigation"><a href="#home">Home</a><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
          <div className="tuccio-footer__bottom"><span>© 2027 T MOHAMMED ARIF</span><a href="#home">BACK TO TOP ↑</a><span>BUILT WITH INTENT</span></div>
        </footer>
      </div>
    </main>
  );
}
