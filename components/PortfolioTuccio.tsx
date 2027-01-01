'use client';

import { useEffect, useRef, useState } from 'react';
import ProjectGallery, { type GalleryImage, type ProjectKind } from './portfolio/ProjectGallery';
import MonogramPlate from './portfolio/MonogramPlate';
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
  kind: ProjectKind;
  shortName: string;
  images: GalleryImage[];
};
const archiveGroups = { all: 'All projects', web: 'Web apps', ai: 'AI & data', tools: 'Tools & experiments' } as const;
type ArchiveWork = {
  group: Exclude<keyof typeof archiveGroups, 'all'>;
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
    summary: 'I built the publishing, results and admissions workflows for three colleges in Salem.',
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
    kind: 'campus',
    shortName: 'College websites',
    images: [
      { label: 'Engineering', src: '/images/case-avs-engineering-live.jpg', alt: 'AVS Engineering College website' },
      { label: 'Sakthi Kailash', src: '/images/project-thumb-sswc.png', alt: 'Sakthi Kailash Women’s College website' },
      { label: 'Omalur', src: '/images/case-avs-omalur-live.jpg', alt: 'AVS College of Arts & Science website' },
    ],
  },
  {
    number: '02',
    title: 'Valli Super Speciality Hospital',
    category: 'HEALTHCARE / PRODUCT ENGINEERING',
    summary: 'I built the registration system that verified payments and confirmed places for 2,000+ registrations across three hospital events.',
    details: [
      'A Next.js event-registration platform that processed 2,000+ paid registrations across three events, with server-side Razorpay verification and automated confirmation emails.',
      'A MERN marketing PWA used by 15+ staff, alongside task-management and performance tools for hospital teams.',
      'Hospital website maintenance, search visibility, event IT, campaign assets and day-to-day digital operations.',
    ],
    links: [
      { label: 'Valli Hospital website', href: 'https://www.vallihospital.in/' },
    ],
    kind: 'hospital',
    shortName: 'Valli Hospital',
    images: [
      { label: 'Website', src: '/images/case-valli-home.jpg', alt: 'Valli Super Speciality Hospital homepage' },
      { label: 'Conference', src: '/images/editorial/arise-conference.jpg', alt: 'ARISE conference campaign artwork' },
      { label: 'Registration', src: '/images/editorial/arise-registration.jpg', alt: 'ARISE registration campaign artwork' },
    ],
  },
  {
    number: '03',
    title: 'HashPrime',
    category: 'FULL-STACK PRODUCT / DIGITAL OPERATIONS',
    summary: 'I built the public site and the staff workflows for reviewing identities, verifying deposits and handling support requests.',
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
    kind: 'platform',
    shortName: 'HashPrime',
    images: [
      { label: 'Website', src: '/images/case-hashprime-home.jpg', alt: 'HashPrime public website' },
      { label: 'Features', src: '/images/case-hashprime-features.jpg', alt: 'HashPrime product features page' },
      { label: 'Portal', src: '/images/case-hashprime-portal.jpg', alt: 'HashPrime sign-in portal' },
    ],
  },
];

const ARCHIVE_WORK: ArchiveWork[] = [
  {
    number: '04',
    group: 'tools',
    title: '360° AVS Campus Tour',
    category: 'IMMERSIVE WEB / PANORAMIC NAVIGATION',
    summary: 'A campus tour built from connected panoramic photographs, a draggable viewer and scene hotspots.',
    href: 'https://360-pano-avs.vercel.app/',
  },
  {
    number: '05',
    group: 'tools',
    title: 'V8 Engine Digital Twin',
    category: '3D / PHYSICS / TELEMETRY',
    summary: 'An interactive vehicle simulator combining engine and car dynamics, real-time 3D, telemetry and analytics.',
    href: 'https://github.com/mohammed-arif-23/digital-twin',
  },
  {
    number: '06',
    group: 'ai',
    title: 'ScreenCoder',
    category: 'AI / DESIGN TOOLING',
    summary: 'Turns a paper sketch into an editable interface with a shared design document, inspector and live preview.',
    href: 'https://github.com/mohammed-arif-23/screencoder',
  },
  {
    number: '07',
    group: 'ai',
    title: 'Interview IQ',
    category: 'AI / INTERVIEW PRACTICE',
    summary: 'A practice studio for recording answers, correcting transcripts and comparing a first response with a retry.',
    href: 'https://github.com/mohammed-arif-23/InterviewIQ',
  },
  {
    number: '08',
    group: 'ai',
    title: 'LeanSphere',
    category: 'AI / LEARNING MANAGEMENT',
    summary: 'A full-stack learning platform with student and admin experiences, study assistance and learning workflows.',
    href: 'https://github.com/mohammed-arif-23/leansphere-firebase',
  },
  {
    number: '09',
    group: 'ai',
    title: 'Zero-Waste Packaging Recommender',
    category: 'SUSTAINABILITY / RECOMMENDATION SYSTEM',
    summary: 'Recommends packaging materials using product traits, fragility, cost and environmental-impact estimates.',
    href: 'https://github.com/mohammed-arif-23/ai-zero-waste-management',
  },
  {
    number: '10',
    group: 'web',
    title: 'Certificate PWA',
    category: 'PWA / DOCUMENT GENERATION',
    summary: 'An installable certificate workflow with email verification, PDF generation and a feedback system.',
    href: 'https://github.com/mohammed-arif-23/certificate-pwa',
  },
  {
    number: '11',
    group: 'tools',
    title: 'Service Monitor',
    category: 'DASHBOARD / OBSERVABILITY',
    summary: 'A 30-day service-usage triage dashboard with a Node API, filters, data-quality checks and ECharts trends.',
    href: 'https://service-monitor-xi.vercel.app/',
  },
  {
    number: '12',
    group: 'web',
    title: 'CinemaHub',
    category: 'FULL-STACK / BOOKING PLATFORM',
    summary: 'A movie discovery and ticket-booking application with showtimes, interactive seat selection and booking history.',
    href: 'https://github.com/mohammed-arif-23/cinemahub',
  },
  {
    number: '13',
    group: 'web',
    title: 'ShopWeb',
    category: 'E-COMMERCE / NEXT.JS',
    summary: 'A responsive shopping application with Firebase authentication and a synchronised cart.',
    href: 'https://github.com/mohammed-arif-23/shopping',
  },
  {
    number: '14',
    group: 'ai',
    title: 'AI Movie Recommender',
    category: 'MACHINE LEARNING / RECOMMENDATIONS',
    summary: 'A Streamlit app that recommends films using genre similarity and release-year proximity.',
    href: 'https://github.com/mohammed-arif-23/nm-movieapi',
  },
  {
    number: '15',
    group: 'ai',
    title: 'Handwritten Digit Recognition',
    category: 'COMPUTER VISION / PYTORCH',
    summary: 'Separates multiple handwritten digits with OpenCV and classifies each crop using a CNN.',
    href: 'https://github.com/mohammed-arif-23/multi-digit-handwritten-number-predictor',
  },
  {
    number: '16',
    group: 'tools',
    title: 'Healthcare campaigns & Python automation',
    category: 'CREATIVE PRODUCTION / AUTOMATION',
    summary: 'Conference identities, registration creatives, session layouts, print assets, CSV-driven email and image-text workflows.',
    href: 'https://www.vallihospital.in/',
  },
  {
    number: '17',
    group: 'tools',
    title: 'No-Due Generator',
    category: 'COLLEGE UTILITY / WEB APP',
    summary: 'A focused college utility build.',
    href: 'https://no-due-generator-app.vercel.app/',
  },
  {
    number: '18',
    group: 'web',
    title: 'Maruthuva Vazhikati',
    category: 'HEALTHCARE / BILINGUAL GUIDANCE',
    summary: 'Tamil and English patient guidance for specialties, diagnostics, medical travel, elder care and follow-ups, with a facilitator partner programme.',
    href: 'https://github.com/msmohanaaravindh-ops/maruthuva-vazhikati',
  },
  {
    number: '19',
    group: 'ai',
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
    <article className="work-case" id={'case-' + project.kind} data-kind={project.kind}>
      <div className="work-case__body">
        <p className="work-case__category"><span>{project.number}</span> {project.category.split(' / ')[0]}</p>
        <h3>{project.title}</h3>
        <p className="work-case__summary">{project.summary}</p>
        <details className="work-case__notes">
          <summary>Implementation notes</summary>
          <ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
        </details>
        <div className="work-case__links">{project.links.map(link => (
          <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label}<Arrow diagonal /></a>
        ))}</div>
      </div>
      <ProjectGallery kind={project.kind} title={project.title} images={project.images} />
    </article>
  );
}

function ArchiveRow({ project }: { project: ArchiveWork }) {
  return (
    <a className="archive-item" data-group={project.group} href={project.href} target="_blank" rel="noreferrer">
      <span className="archive-item__number">{project.number}</span>
      <div className="archive-item__text">
        <span className="archive-item__category">{project.category.split(' / ')[0]}</span>
        <h4>{project.title}</h4>
        <p>{project.summary}</p>
      </div>
      <Arrow diagonal />
    </a>
  );
}

export default function PortfolioTuccio() {
  const rootRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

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
        gsap.fromTo(element, { y: 24 }, {
          y: 0,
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

    }, root);

    const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-nav-section]'));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.getAttribute('data-nav-section') || 'home');
    }, { rootMargin: '-34% 0px -56% 0px', threshold: 0 });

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

        <section className="identity-hero" id="home" data-nav-section="home" aria-labelledby="identity-title">
          <div className="identity-hero__layout">
            <div className="identity-copy">
              <p className="identity-role"><i aria-hidden="true" /> Full-stack developer</p>
              <h1 id="identity-title"><span>Mohammed</span><em>Arif.</em></h1>
              <p className="identity-lead">I build software for the people behind hospital desks, college portals and digital classrooms.</p>
              <a className="identity-work" href="#work">Explore my work <Arrow /></a>
            </div>
            <MonogramPlate />
          </div>
          <div className="identity-footer"><span>SALEM, INDIA</span><span>PORTFOLIO / 2027</span></div>
        </section>

        <section className="work-studies" id="work" data-nav-section="work" aria-labelledby="work-heading">
          <div className="work-head">
            <h2 id="work-heading">Selected <em>work.</em></h2>
            <a href="#project-archive">Project archive <Arrow /></a>
          </div>
          <nav className="work-contents" aria-label="Featured case studies">
            {FEATURED_WORK.map(project => (
              <a key={project.kind} href={'#case-' + project.kind}><span>{project.number}</span>{project.shortName}<Arrow /></a>
            ))}
          </nav>
          {FEATURED_WORK.map(project => <FeaturedProject project={project} key={project.number} />)}
        </section>

        <section id="project-archive" className="work-archive" data-nav-section="work" aria-labelledby="archive-heading">
          <div className="archive-head"><h2 id="archive-heading">Project <em>archive.</em></h2></div>
          <fieldset className="archive-filter">
            <legend className="sr-only">Filter projects</legend>
            {(Object.entries(archiveGroups) as [keyof typeof archiveGroups, string][]).map(([group, label]) => (
              <label key={group}>
                <input type="radio" name="archive-group" value={group} defaultChecked={group === 'all'} />
                <span>{label} <small>{group === 'all' ? ARCHIVE_WORK.length : ARCHIVE_WORK.filter(work => work.group === group).length}</small></span>
              </label>
            ))}
          </fieldset>
          <div className="archive-list">{ARCHIVE_WORK.map(project => <ArchiveRow project={project} key={project.number} />)}</div>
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
