'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

type ArchiveProject = {
  title: string;
  category: string;
  description: string;
  stack: string;
  href?: string;
  linkLabel?: string;
};

type ResearchProject = {
  title: string;
  status: string;
  description: string;
  stack: string;
};

const COLLEGE_SITES = [
  {
    name: 'AVS Engineering College',
    url: 'https://www.avsenggcollege.ac.in/',
    detail: 'A PHP and MySQL headless CMS, with content exposed through REST APIs for the public college website.',
    build: 'Publishing system',
  },
  {
    name: "Sakthi Kailash Women's College",
    url: 'https://www.sakthikailashcollege.org/',
    detail: 'A mobile-first college experience with a student-facing semester-results lookup powered by JSON records.',
    build: 'Student utility',
  },
  {
    name: 'AVS College of Arts & Science',
    url: 'https://www.avscollegeomalur.edu.in/',
    detail: 'A responsive public website for the Omalur campus, including programme information and admissions enquiries.',
    build: 'Institutional website',
  },
];

const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    title: 'Tutovyn',
    category: 'AI learning platform',
    description: 'An interactive classroom with an AI teacher, assistant and classmates. Learners can review lesson plans, explore simulations, ask questions by voice or text, and practise with quizzes. Formerly EduSphere AI; built on OpenMAIC.',
    stack: 'Next.js, TypeScript, AI agents, OpenMAIC',
    href: 'https://github.com/mohammed-arif-23/edusphere-ai',
    linkLabel: 'Source',
  },
  {
    title: 'Maruthuva Vazhikati',
    category: 'Bilingual healthcare guidance',
    description: 'A Tamil and English patient-guidance experience connecting people with consultations, diagnostics, specialties, follow-ups and a healthcare facilitator partner programme.',
    stack: 'Next.js, TypeScript, healthcare workflows',
    href: 'https://github.com/msmohanaaravindh-ops/maruthuva-vazhikati',
    linkLabel: 'Source',
  },
  {
    title: 'InterviewIQ',
    category: 'Voice-first interview practice',
    description: 'A practice studio for speaking answers aloud, correcting transcripts, retrying responses and comparing attempts against a clear feedback rubric.',
    stack: 'Python, LiveKit, LangGraph, Next.js',
    href: 'https://github.com/mohammed-arif-23/InterviewIQ',
    linkLabel: 'Source',
  },
  {
    title: 'ScreenCoder',
    category: 'Sketch-to-interface prototype',
    description: 'Turns a paper sketch into an editable interface. A structured design document powers the editor and preview, with validation, repair and fallback paths around model generation.',
    stack: 'JavaScript, vision LLM, schema validation',
    href: 'https://github.com/mohammed-arif-23/screencoder',
    linkLabel: 'Source',
  },
  {
    title: 'V8 Engine Digital Twin',
    category: 'Interactive simulation',
    description: 'A real-time digital twin of a V8-powered vehicle, combining physics-led dynamics, interactive 3D, live telemetry, analytics and a persistent backend.',
    stack: 'Next.js, Three.js, MongoDB, REST APIs',
    href: 'https://github.com/mohammed-arif-23/digital-twin',
    linkLabel: 'Source',
  },
  {
    title: 'Service Monitor',
    category: 'Operations dashboard',
    description: 'A triage dashboard for service usage, failures and reported spend, with date and service filters, data-quality counts and interactive trend analysis.',
    stack: 'TypeScript, Node.js, Apache ECharts',
    href: 'https://service-monitor-xi.vercel.app/',
    linkLabel: 'Live dashboard',
  },
  {
    title: '360° AVS Campus Tour',
    category: 'Interactive campus experience',
    description: 'A browser-based campus tour linking panoramic scenes through interactive hotspots, so visitors can move through the campus without installing an app.',
    stack: 'JavaScript, Pannellum, panoramic scene navigation',
    href: 'https://360-pano-avs.vercel.app/',
    linkLabel: 'Live tour',
  },
  {
    title: 'Zero-Waste Packaging Recommender',
    category: 'Sustainability tool',
    description: 'A packaging recommender that assesses product characteristics, fragility, material choices, cost and estimated environmental impact.',
    stack: 'React, FastAPI, Python, MongoDB',
    href: 'https://github.com/mohammed-arif-23/ai-zero-waste-management',
    linkLabel: 'Source',
  },
  {
    title: 'CinemaHub',
    category: 'Movie discovery and booking',
    description: 'A movie discovery and ticket-booking application with showtimes, interactive seat selection, user profiles, booking history and confirmations.',
    stack: 'Next.js, React, Firebase, Tailwind CSS',
    href: 'https://github.com/mohammed-arif-23/cinemahub',
    linkLabel: 'Source',
  },
  {
    title: 'Pixels to Plates',
    category: 'Computer vision',
    description: 'A food-image recognition project for exploring nutrition and recipe information from a submitted image.',
    stack: 'Python, Django, image recognition',
    href: 'https://github.com/mohammed-arif-23/pixelstoplates',
    linkLabel: 'Source',
  },
  {
    title: 'AI Movie Recommender',
    category: 'Recommendation system',
    description: 'A content-based movie recommender that compares genre similarity and release year to find relevant titles.',
    stack: 'Python, Streamlit, Pandas, scikit-learn',
    href: 'https://arif-nm-movieapi.streamlit.app/',
    linkLabel: 'Live app',
  },
  {
    title: 'Multi-digit Handwritten Recognition',
    category: 'Machine learning',
    description: 'A drawing interface that separates handwritten digit candidates with OpenCV and classifies each crop with a PyTorch CNN.',
    stack: 'Python, Flask, OpenCV, PyTorch',
    href: 'https://github.com/mohammed-arif-23/multi-digit-handwritten-number-predictor',
    linkLabel: 'Source',
  },
  {
    title: 'Voice-to-Text',
    category: 'Desktop utility',
    description: 'A desktop dictation utility with audio capture, transcription and text insertion into the active workflow.',
    stack: 'C#, audio capture, speech transcription',
    href: 'https://github.com/mohammed-arif-23/voice-to-text',
    linkLabel: 'Source',
  },
  {
    title: 'IT Panel',
    category: 'Student portal',
    description: 'A student portal concept covering attendance, coursework, exams, results and department resources.',
    stack: 'TypeScript, web application',
    href: 'https://github.com/mohammed-arif-23/it-panel',
    linkLabel: 'Source',
  },
  {
    title: 'REIZ Media',
    category: 'Business website',
    description: 'A marketing website for a media business, structured around its services, pricing and team.',
    stack: 'Next.js, TypeScript',
    href: 'https://github.com/mohammed-arif-23/reiz',
    linkLabel: 'Source',
  },
  {
    title: 'Browser Automation Suite',
    category: 'Testing and workflow automation',
    description: 'A Playwright and Python end-to-end testing workflow with resilient selectors, CI runs, failure traces and LLM-assisted log analysis.',
    stack: 'Python, Playwright, CI, LLM-assisted triage',
  },
  {
    title: 'Hospital Task Manager',
    category: 'Internal operations',
    description: 'A reception-focused task system with role-based access, task assignment, offline submission, audit history and department reporting.',
    stack: 'Next.js, React, MongoDB, IndexedDB',
    href: 'https://github.com/mohammed-arif-23/valli-taskmanager',
    linkLabel: 'Source',
  },
  {
    title: 'Menstrual Health Tracker',
    category: 'Health application',
    description: 'A web application concept for cycle tracking, a personal dashboard and chat-based support.',
    stack: 'Next.js, JavaScript',
    href: 'https://github.com/mohammed-arif-23/women_menstural',
    linkLabel: 'Source',
  },
];

const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    title: 'Offline Public Bus Identification for Visually Impaired Passengers',
    status: 'Final-year project · approved',
    description: 'An offline smartphone system that identifies moving buses using Tamil and English destination-board recognition, multi-frame evidence, route-conflict checks and uncertainty-aware audio or vibration announcements.',
    stack: 'Kotlin, Android, OpenCV, YOLO / ByteTrack, PaddleOCR, TensorFlow Lite',
  },
  {
    title: 'Damaged Document Recovery Without Information Fabrication',
    status: 'Research project',
    description: 'Combines multiple photographs of the same damaged document, corrects perspective, recovers legible regions and clearly marks characters that cannot be recovered instead of inventing missing information.',
    stack: 'Python, OpenCV, PaddleOCR, PyTorch, FastAPI, React',
  },
  {
    title: 'Adaptive Touch Correction for People with Hand Tremors',
    status: 'Academic project',
    description: 'An adaptive touch-processing layer that learns an individual movement pattern, filters unintended taps and adjusts touch sensitivity to reduce selection errors.',
    stack: 'Kotlin, Android Accessibility API, TensorFlow Lite, Python',
  },
  {
    title: 'Failure-Replay Digital Twin for Solar Microgrids',
    status: 'Hardware-oriented exploration',
    description: 'A solar-microgrid digital-twin direction focused on replaying failures and studying system behaviour under fault conditions.',
    stack: 'Digital twin, sensor data, hardware integration',
  },
  {
    title: 'AI Missing Person Finder',
    status: 'Early prototype',
    description: 'An AI and computer-vision workflow for matching registered reference photos against camera footage, capturing evidence and surfacing candidate matches for human review.',
    stack: 'Python, computer vision, face embeddings, database, alerts',
  },
];

const SKILL_GROUPS = [
  {
    title: 'Interface',
    items: 'Next.js, React, TypeScript, JavaScript, HTML, CSS, Tailwind',
  },
  {
    title: 'Application',
    items: 'Node.js, REST APIs, authentication, validation, integrations',
  },
  {
    title: 'Data',
    items: 'MongoDB, MySQL, Supabase, Firebase, SQL',
  },
  {
    title: 'AI and automation',
    items: 'Python, computer vision, LLM workflows, agents, OCR, automation',
  },
  {
    title: 'Production',
    items: 'Git, deployment, domains, SSL, SEO, performance, monitoring',
  },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="pe-arrow">
      {diagonal ? (
        <path d="M5 19 19 5M7 5h12v12" />
      ) : (
        <path d="M3 12h17M13 5l7 7-7 7" />
      )}
    </svg>
  );
}

function BrandMark() {
  return (
    <svg viewBox="0 0 42 42" aria-hidden="true" className="pe-brand__mark">
      <path d="M7 34 20.8 6 35 34M12.2 23.5h17.2" />
      <path d="M20.8 6 26 16.2" className="pe-brand__cut" />
      <circle cx="35.2" cy="34" r="2.1" />
    </svg>
  );
}

function HeroArtwork() {
  return (
    <svg className="pe-hero__art" viewBox="0 0 1440 780" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="pe-hero-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4E4BFF" />
          <stop offset=".54" stopColor="#8C84FF" />
          <stop offset="1" stopColor="#F15B42" />
        </linearGradient>
        <filter id="pe-hero-blur">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>
      <path className="pe-hero__halo" d="M-40 450C150 90 390 110 530 330S810 680 1010 330 1300 30 1490 260" />
      <path className="pe-hero__ribbon" data-morph-path d="M-60 560C170 150 360 120 520 350S820 690 1000 350 1290 120 1500 480" />
      <path className="pe-hero__ribbon pe-hero__ribbon--fine" data-morph-path d="M-60 250C170 650 360 660 520 430S820 90 1000 430 1290 660 1500 300" />
      <path className="pe-hero__ribbon pe-hero__ribbon--soft" d="M-80 410C220 40 440 90 610 360S940 730 1120 370 1350 170 1500 350" />
      <circle className="pe-hero__node" cx="520" cy="350" r="5" />
      <circle className="pe-hero__node pe-hero__node--second" cx="1000" cy="350" r="4" />
      <circle className="pe-hero__node pe-hero__node--third" cx="1120" cy="370" r="3" />
    </svg>
  );
}

function ValliArtwork() {
  return (
    <svg viewBox="0 0 760 510" className="pe-case-art pe-case-art--valli" role="img" aria-label="Abstract vector pulse illustration representing hospital systems">
      <defs>
        <linearGradient id="pe-valli-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4E4BFF" />
          <stop offset="1" stopColor="#F15B42" />
        </linearGradient>
      </defs>
      <circle cx="380" cy="255" r="198" className="pe-valli-orbit pe-valli-orbit--outer" />
      <circle cx="380" cy="255" r="148" className="pe-valli-orbit pe-valli-orbit--inner" />
      <circle cx="380" cy="255" r="91" className="pe-valli-core" />
      <path d="M62 270h118l32-58 48 124 52-205 57 264 48-126 37 1h244" className="pe-valli-pulse" />
      <path d="M62 270h118l32-58 48 124 52-205 57 264 48-126 37 1h244" className="pe-valli-pulse pe-valli-pulse--ghost" />
      <circle cx="380" cy="255" r="7" className="pe-valli-dot" />
      <text x="380" y="452" textAnchor="middle" className="pe-svg-label">CARE / SYSTEMS / CONTINUITY</text>
    </svg>
  );
}

function HashArtwork() {
  return (
    <svg viewBox="0 0 760 510" className="pe-case-art pe-case-art--hash" role="img" aria-label="Abstract vector grid representing HashPrime's product architecture">
      <defs>
        <linearGradient id="pe-hash-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4E4BFF" />
          <stop offset="1" stopColor="#A9A5FF" />
        </linearGradient>
      </defs>
      <g className="pe-hash-grid">
        <path d="M90 105h580M90 205h580M90 305h580M90 405h580M190 55v400M290 55v400M390 55v400M490 55v400M590 55v400" />
      </g>
      <g className="pe-hash-blocks">
        <rect x="190" y="105" width="100" height="100" />
        <rect x="390" y="205" width="100" height="100" />
        <rect x="490" y="305" width="100" height="100" />
        <rect x="290" y="305" width="100" height="100" />
      </g>
      <path d="M190 155h100M240 105v100M390 255h100M440 205v100M490 355h100M540 305v100" className="pe-hash-cross" />
      <text x="380" y="475" textAnchor="middle" className="pe-svg-label">DESIGN / APPLICATION / OPERATIONS</text>
    </svg>
  );
}

function CollegeArtwork() {
  return (
    <svg viewBox="0 0 760 350" className="pe-college-art" role="img" aria-label="Abstract vector drawing of three connected website layouts">
      <rect x="36" y="35" width="208" height="270" rx="2" />
      <rect x="276" y="35" width="208" height="270" rx="2" />
      <rect x="516" y="35" width="208" height="270" rx="2" />
      <path d="M58 84h164M58 106h104M58 160h164M58 181h126M58 202h142M298 84h164M298 106h118M298 160h164M298 181h126M298 202h142M538 84h164M538 106h104M538 160h164M538 181h126M538 202h142" />
      <path d="M58 57h56M298 57h56M538 57h56" className="pe-college-art__accent" />
      <rect x="58" y="230" width="164" height="48" className="pe-college-art__block" />
      <rect x="298" y="230" width="164" height="48" className="pe-college-art__block" />
      <rect x="538" y="230" width="164" height="48" className="pe-college-art__block" />
    </svg>
  );
}

function ArchiveGlyph({ index }: { index: number }) {
  const variants = [
    'M10 50C10 18 36 8 54 28S88 62 112 34',
    'M12 22C36 22 36 78 60 78S84 22 108 22',
    'M16 16h88v68H16zM16 50h88M60 16v68',
    'M12 78 60 12l48 66M31 50h58',
    'M12 50c0-26 22-40 48-40s48 14 48 40-22 40-48 40-48-14-48-40z',
  ];
  return (
    <svg viewBox="0 0 120 100" aria-hidden="true" className="pe-archive-row__glyph-svg">
      <path d={variants[index % variants.length]} />
      <circle cx={60 + ((index % 3) - 1) * 16} cy="50" r="4" />
    </svg>
  );
}

function BusSignalArtwork() {
  return (
    <svg viewBox="0 0 780 320" className="pe-lab__art" role="img" aria-label="Vector schematic of an offline bus destination display">
      <rect x="70" y="74" width="640" height="172" rx="8" className="pe-bus-frame" />
      <rect x="95" y="98" width="590" height="124" rx="2" className="pe-bus-screen" />
      <path d="M128 136h120M128 165h210M128 194h165" className="pe-bus-lines" />
      <path d="M448 133h196M448 164h144M448 195h180" className="pe-bus-lines pe-bus-lines--accent" />
      <circle cx="652" cy="120" r="6" className="pe-bus-status" />
      <path d="M165 258v22M615 258v22M132 280h516" className="pe-bus-base" />
      <text x="390" y="44" textAnchor="middle" className="pe-svg-label">OFFLINE / MULTI-FRAME / TAMIL + ENGLISH</text>
    </svg>
  );
}

export default function PortfolioEditorial() {
  const rootRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [formMessage, setFormMessage] = useState('');

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const context = gsap.context(() => {
      const loader = root.querySelector<HTMLElement>('.pe-loader');
      const counter = root.querySelector<HTMLElement>('.pe-loader__counter');
      const page = root.querySelector<HTMLElement>('.pe-page');

      if (reducedMotion) {
        if (loader) loader.style.display = 'none';
        if (page) gsap.set(page, { autoAlpha: 1 });
      } else {
        let hasSeenLoader = false;
        try {
          hasSeenLoader = window.sessionStorage.getItem('arif-editorial-loader') === 'seen';
          window.sessionStorage.setItem('arif-editorial-loader', 'seen');
        } catch {
          hasSeenLoader = false;
        }

        if (hasSeenLoader) {
          if (loader) loader.style.display = 'none';
          if (page) gsap.set(page, { autoAlpha: 1 });
        } else if (loader && page) {
          const mark = loader.querySelector<SVGPathElement>('.pe-loader__mark');
          const fill = loader.querySelector<HTMLElement>('.pe-loader__fill');
          const timeline = gsap.timeline({ defaults: { ease: 'power4.inOut' } });
          if (mark) {
            const length = mark.getTotalLength();
            gsap.set(mark, { strokeDasharray: length, strokeDashoffset: length });
            timeline.to(mark, { strokeDashoffset: 0, duration: 1.05, ease: 'power2.inOut' }, 0.1);
          }
          if (fill) timeline.to(fill, { scaleX: 1, duration: 1.45, ease: 'power3.inOut' }, 0.1);
          if (counter) {
            const count = { value: 0 };
            timeline.to(count, {
              value: 100,
              duration: 1.5,
              ease: 'power2.out',
              onUpdate: () => { counter.textContent = String(Math.round(count.value)).padStart(2, '0'); },
            }, 0.05);
          }
          timeline.to(loader, { yPercent: -105, duration: 0.9, ease: 'expo.inOut' }, 1.55);
          timeline.set(page, { autoAlpha: 1 }, 1.72);
          timeline.set(loader, { display: 'none' });
        }
      }

      if (reducedMotion) return;

      const scrollBar = root.querySelector<HTMLElement>('.pe-scroll-progress__fill');
      if (scrollBar) {
        gsap.to(scrollBar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.25 },
        });
      }

      const heroLines = gsap.utils.toArray<HTMLElement>('.pe-hero__line-inner', root);
      if (heroLines.length) {
        gsap.fromTo(heroLines, { yPercent: 115, rotateX: -16, opacity: 0 }, {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.13,
          ease: 'expo.out',
          delay: 1.8,
        });
      }

      const heroPaths = gsap.utils.toArray<SVGPathElement>('.pe-hero__ribbon', root);
      heroPaths.forEach((path, index) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 2.4 + index * 0.25,
          ease: 'power2.out',
          delay: 1.1 + index * 0.16,
        });
      });

      const morphPaths = gsap.utils.toArray<SVGPathElement>('[data-morph-path]', root);
      morphPaths.forEach((path, index) => {
        const alternate = index === 0
          ? 'M-60 470C170 310 360 40 520 270S820 740 1000 430 1290 20 1500 330'
          : 'M-60 350C170 80 360 260 520 490S820 260 1000 180 1290 500 1500 410';
        gsap.to(path, {
          attr: { d: alternate },
          duration: 7 + index,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      const theatre = root.querySelector<HTMLElement>('.pe-theatre');
      if (theatre && window.matchMedia('(min-width: 760px)').matches) {
        const scenes = gsap.utils.toArray<HTMLElement>('.pe-theatre__scene', theatre);
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: theatre,
            start: 'top top',
            end: '+=' + (scenes.length * 105) + '%',
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        scenes.forEach((scene, index) => {
          const title = scene.querySelector<HTMLElement>('.pe-theatre__title');
          const note = scene.querySelector<HTMLElement>('.pe-theatre__note');
          const start = index * 1.05;
          timeline.fromTo(scene, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18 }, start);
          if (title) {
            timeline.fromTo(title, {
              scaleX: 1.26,
              scaleY: 0.72,
              filter: 'blur(18px)',
              letterSpacing: '-0.15em',
              '--wght': 380,
              '--opsz': 18,
            }, {
              scaleX: 1,
              scaleY: 1,
              filter: 'blur(0px)',
              letterSpacing: '-0.075em',
              '--wght': 850,
              '--opsz': 92,
              duration: 0.82,
              ease: 'power3.out',
            }, start + 0.08);
          }
          if (note) timeline.fromTo(note, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.38 }, start + 0.42);
          timeline.to(scene, { autoAlpha: 0, duration: 0.18 }, start + 0.88);
        });
      }

      gsap.utils.toArray<HTMLElement>('[data-pe-reveal]', root).forEach((element) => {
        gsap.fromTo(element, { y: 54, opacity: 0, clipPath: 'inset(0 0 12% 0)' }, {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0 0 0% 0)',
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('.pe-archive-row', root).forEach((row, index) => {
        gsap.fromTo(row, { x: index % 2 === 0 ? -34 : 34, opacity: 0 }, {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 92%', once: true },
        });
      });

      gsap.utils.toArray<SVGPathElement>('.pe-draw-path', root).forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: path, start: 'top 88%', once: true },
        });
      });

      const fontReady = document.fonts && document.fonts.ready;
      if (fontReady) fontReady.then(() => ScrollTrigger.refresh()).catch(() => undefined);
    }, root);

    return () => context.revert();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormState('sending');
    setFormMessage('');

    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const payload = {
      name: String(form.get('name') || ''),
      email: String(form.get('email') || ''),
      message: String(form.get('message') || ''),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || 'The message could not be sent.');
      setFormState('sent');
      setFormMessage('Message sent. I will get back to you.');
      formElement.reset();
    } catch (error) {
      setFormState('error');
      setFormMessage(error instanceof Error ? error.message : 'The message could not be sent.');
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="pe-root" id="main-content" ref={rootRef}>
      <div className="pe-loader" aria-hidden="true">
        <div className="pe-loader__top"><span>PORTFOLIO / 2027</span><span>INDEPENDENT DEVELOPER</span></div>
        <div className="pe-loader__center">
          <svg viewBox="0 0 120 120" className="pe-loader__symbol">
            <path className="pe-loader__mark" d="M18 99 58 17 102 99M33 70h55" />
          </svg>
          <span className="pe-loader__word">ARIF<span>.</span></span>
        </div>
        <div className="pe-loader__bottom">
          <div className="pe-loader__track"><span className="pe-loader__fill" /></div>
          <span className="pe-loader__counter">00</span>
          <span className="pe-loader__bottom-note">MADE WITH INTENT</span>
        </div>
      </div>

      <div className="pe-page">
        <div className="pe-scroll-progress" aria-hidden="true"><span className="pe-scroll-progress__fill" /></div>

        <header className="pe-nav">
          <a href="#home" className="pe-brand" aria-label="Arif home" onClick={closeMenu}>
            <BrandMark /><span>Arif<span className="pe-brand__period">.</span></span>
          </a>
          <span className="pe-nav__rule" aria-hidden="true" />
          <nav className={menuOpen ? 'pe-nav__links pe-nav__links--open' : 'pe-nav__links'} aria-label="Main navigation">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#lab" onClick={closeMenu}>Lab</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
          <span className="pe-nav__rule pe-nav__rule--right" aria-hidden="true" />
          <a href="#contact" className="pe-nav__cta">Let&apos;s talk <ArrowIcon diagonal /></a>
          <button className="pe-nav__menu" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span />
          </button>
        </header>

        <section className="pe-hero" id="home" aria-labelledby="pe-hero-title">
          <HeroArtwork />
          <div className="pe-hero__top">
            <span>T MOHAMMED ARIF</span>
            <span>SALEM, INDIA / AVAILABLE FOR GOOD WORK</span>
          </div>
          <div className="pe-hero__main">
            <p className="pe-hero__eyebrow">Full-stack developer / product-minded builder</p>
            <h1 className="pe-hero__title" id="pe-hero-title">
              <span className="pe-hero__line"><span className="pe-hero__line-inner">I make</span></span>
              <span className="pe-hero__line pe-hero__line--second"><span className="pe-hero__line-inner"><em>digital</em> systems</span></span>
              <span className="pe-hero__line pe-hero__line--third"><span className="pe-hero__line-inner">that <i>move.</i></span></span>
            </h1>
            <p className="pe-hero__summary">I design, build and operate useful digital products — from the first interface to the systems that keep them working.</p>
          </div>
          <div className="pe-hero__bottom">
            <span>PRODUCT THINKING / FULL-STACK ENGINEERING</span>
            <a href="#theatre">Scroll to enter <span className="pe-scroll-arrow">↓</span></a>
          </div>
        </section>

        <section className="pe-theatre" id="theatre" aria-label="A short statement about how I work">
          <div className="pe-theatre__top"><span>HOW I THINK</span><span>SCROLL TO TRANSFORM</span></div>
          <div className="pe-theatre__scene pe-theatre__scene--one">
            <span className="pe-theatre__index">01 / UNDERSTAND</span>
            <h2 className="pe-theatre__title">Start with<br /><em>the problem.</em></h2>
            <p className="pe-theatre__note">Useful software begins with a real person, a real constraint and a clear reason to build.</p>
            <svg viewBox="0 0 600 180" aria-hidden="true"><path className="pe-draw-path" d="M12 142C112 142 106 32 206 32S302 148 400 148 496 42 588 42" /></svg>
          </div>
          <div className="pe-theatre__scene pe-theatre__scene--two">
            <span className="pe-theatre__index">02 / CONNECT</span>
            <h2 className="pe-theatre__title">Make the<br /><em>parts work.</em></h2>
            <p className="pe-theatre__note">Interface, data, APIs and operations are one product — not separate hand-offs.</p>
            <svg viewBox="0 0 600 180" aria-hidden="true"><path className="pe-draw-path" d="M12 90C82 90 82 18 152 18S222 162 292 162 362 18 432 18 502 90 588 90" /></svg>
          </div>
          <div className="pe-theatre__scene pe-theatre__scene--three">
            <span className="pe-theatre__index">03 / KEEP GOING</span>
            <h2 className="pe-theatre__title">Stay after<br /><em>launch.</em></h2>
            <p className="pe-theatre__note">The real work includes testing, fixing, listening and making the next version better.</p>
            <svg viewBox="0 0 600 180" aria-hidden="true"><path className="pe-draw-path" d="M12 150C92 150 92 30 172 30S252 150 332 150 412 30 492 30 552 90 588 90" /></svg>
          </div>
          <div className="pe-theatre__bottom"><span>01 — 03</span><span>THOUGHT → SYSTEM → IMPACT</span></div>
        </section>

        <section className="pe-work" id="work" aria-labelledby="pe-work-title">
          <header className="pe-section-heading" data-pe-reveal>
            <p className="pe-kicker">Selected work / shipped systems</p>
            <h2 id="pe-work-title">Work with<br /><em>real weight.</em></h2>
            <p className="pe-section-heading__note">A closer look at the products and systems where I owned meaningful parts of the build, the launch or the day-to-day operation.</p>
          </header>

          <article className="pe-case pe-case--valli" aria-labelledby="valli-title">
            <div className="pe-case__top"><span>01 / CLIENT SYSTEMS</span><span>NOV 2025 — DEC 2026</span></div>
            <div className="pe-case__body">
              <div className="pe-case__copy">
                <p className="pe-case__role">Valli Super Speciality Hospital / Part-time</p>
                <h3 id="valli-title">Valli<br /><em>Super Speciality</em><br />Hospital.</h3>
                <p className="pe-case__intro">A year inside a live healthcare operation — building software, supporting teams and keeping digital systems useful beyond launch.</p>
                <a className="pe-text-link" href="https://www.vallihospital.in/" target="_blank" rel="noreferrer">Visit hospital website <ArrowIcon diagonal /></a>
              </div>
              <div className="pe-case__visual"><ValliArtwork /><span className="pe-case__visual-note">DIGITAL OPERATIONS / SYSTEMS / CARE</span></div>
            </div>
            <div className="pe-case__metrics">
              <div><strong>2,000<span>+</span></strong><span>paid event registrations processed</span></div>
              <div><strong>15<span>+</span></strong><span>marketing staff using the PWA</span></div>
              <div><strong>3</strong><span>events supported by the platform</span></div>
            </div>
            <div className="pe-case__details">
              <div><span>01 / Registration platform</span><p>Built a Next.js event-registration platform with configurable forms, server-side Razorpay verification, duplicate prevention and automated confirmation emails.</p></div>
              <div><span>02 / Staff operations</span><p>Built a MERN progressive web app for marketing staff, replacing scattered WhatsApp and spreadsheet follow-ups with structured records and dashboards.</p></div>
              <div><span>03 / Hospital digital presence</span><p>Maintained the public website and Google Business Profile, worked on SEO and AI-search visibility, and supported HMS administration.</p></div>
              <div><span>04 / Campaign and event IT</span><p>Handled event IT infrastructure and created campaign assets for Active Salem Marathon and ARISE 2026, alongside registration creatives, conference layouts and Meta campaigns.</p></div>
            </div>
            <div className="pe-case__foot"><span>Digital Operations &amp; Systems Manager</span><span>Separate paid on-call support continues</span></div>
          </article>

          <article className="pe-case pe-case--hash" aria-labelledby="hash-title">
            <div className="pe-case__top"><span>02 / PRODUCT BUILD</span><span>EARLY 2026</span></div>
            <div className="pe-case__body">
              <div className="pe-case__copy">
                <p className="pe-case__role">HashPrime / Lead developer &amp; designer</p>
                <h3 id="hash-title"><em>Hash</em>Prime.</h3>
                <p className="pe-case__intro">A connected product build spanning brand, responsive frontend, application logic and the operational tools behind the public experience.</p>
                <a className="pe-text-link" href="https://www.hashprime.in/" target="_blank" rel="noreferrer">Visit HashPrime <ArrowIcon diagonal /></a>
              </div>
              <div className="pe-case__visual"><HashArtwork /><span className="pe-case__visual-note">DESIGN / APPLICATION / OPERATIONS</span></div>
            </div>
            <div className="pe-case__details pe-case__details--hash">
              <div><span>01 / Brand and interface</span><p>Designed the landing page, navigation and feature explanations, then adapted the experience for smaller screens.</p></div>
              <div><span>02 / Application</span><p>Built the Next.js application with MongoDB and Tailwind CSS, including time-based two-factor authentication.</p></div>
              <div><span>03 / Admin workflows</span><p>Created CMS and admin workflows for identity review, deposit verification, content updates and support tickets.</p></div>
              <div><span>04 / Launch and operations</span><p>Handled domain configuration, SSL, hosting, deployment and technical SEO checks after launch.</p></div>
            </div>
            <div className="pe-case__foot"><span>Next.js / MongoDB / Tailwind CSS</span><span>Live public product</span></div>
          </article>

          <article className="pe-colleges" aria-labelledby="colleges-title">
            <div className="pe-case__top"><span>03 / INSTITUTIONAL WEB</span><span>THREE COLLEGE WEBSITES</span></div>
            <div className="pe-colleges__heading">
              <div><p className="pe-case__role">College websites / Salem</p><h3 id="colleges-title">Built for<br /><em>the campus.</em></h3></div>
              <CollegeArtwork />
            </div>
            <div className="pe-colleges__list">
              {COLLEGE_SITES.map((site, index) => (
                <article className="pe-college-row" key={site.name}>
                  <span className="pe-college-row__index">0{index + 1}</span>
                  <div><h4>{site.name}</h4><p>{site.detail}</p><span>{site.build}</span></div>
                  <a href={site.url} target="_blank" rel="noreferrer" aria-label={'Visit ' + site.name}><ArrowIcon diagonal /></a>
                </article>
              ))}
            </div>
            <div className="pe-case__foot"><span>PHP / MySQL / REST APIs / Responsive UI</span><span>Public institutional websites</span></div>
          </article>
        </section>

        <section className="pe-archive" id="archive" aria-labelledby="archive-title">
          <header className="pe-archive__heading" data-pe-reveal>
            <p className="pe-kicker">More things made / selected archive</p>
            <h2 id="archive-title">The work<br /><em>keeps going.</em></h2>
            <p>Products, prototypes and smaller systems. Each one taught me something about turning an idea into something people can use.</p>
          </header>
          <div className="pe-archive__list">
            {ARCHIVE_PROJECTS.map((project, index) => (
              <article className="pe-archive-row" key={project.title}>
                <span className="pe-archive-row__number">{String(index + 1).padStart(2, '0')}</span>
                <div className="pe-archive-row__glyph"><ArchiveGlyph index={index} /></div>
                <div className="pe-archive-row__copy">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <div className="pe-archive-row__meta">
                  <p>{project.stack}</p>
                  {project.href ? (
                    <a href={project.href} target="_blank" rel="noreferrer">{project.linkLabel || 'Explore'} <ArrowIcon diagonal /></a>
                  ) : <span>Workflow / internal tooling</span>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="pe-lab" id="lab" aria-labelledby="lab-title">
          <header className="pe-lab__heading" data-pe-reveal>
            <p className="pe-kicker">Research / academic work</p>
            <h2 id="lab-title">Questions<br /><em>worth solving.</em></h2>
            <p>These are research directions and academic builds, not presented as shipped commercial products.</p>
          </header>
          <div className="pe-lab__feature">
            <div className="pe-lab__feature-copy">
              <span className="pe-lab__status">CURRENT FINAL-YEAR PROJECT / APPROVED</span>
              <h3>Offline Public Bus<br /><em>Identification.</em></h3>
              <p>Helping visually impaired passengers identify the right bus using an ordinary smartphone — offline, with Tamil and English destination-board recognition, multi-frame evidence and uncertainty-aware announcements.</p>
              <div className="pe-lab__stack">Kotlin / OpenCV / YOLO / ByteTrack / PaddleOCR / TensorFlow Lite</div>
            </div>
            <BusSignalArtwork />
          </div>
          <div className="pe-lab__list">
            {RESEARCH_PROJECTS.slice(1).map((project, index) => (
              <article className="pe-research-row" key={project.title}>
                <span className="pe-research-row__number">0{index + 2}</span>
                <div><span className="pe-research-row__status">{project.status}</span><h3>{project.title}</h3><p>{project.description}</p><small>{project.stack}</small></div>
                <span className="pe-research-row__glyph" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="pe-about" id="about" aria-labelledby="about-title">
          <div className="pe-about__intro" data-pe-reveal>
            <p className="pe-kicker">A little about me</p>
            <h2 id="about-title">I care about<br /><em>the whole thing.</em></h2>
            <p>I am T Mohammed Arif, an Information Technology student and full-stack developer based in Salem. I enjoy moving between interface design, application logic, data, deployment and the practical details that make a product dependable.</p>
          </div>
          <div className="pe-about__records">
            <div className="pe-record">
              <span>EDUCATION</span>
              <div><h3>B.Tech Information Technology</h3><p>AVS Engineering College, Salem</p><p>2023 — 2027 / CGPA 8.40</p></div>
            </div>
            <div className="pe-record">
              <span>RECOGNITION</span>
              <div><h3>First place / Web Development</h3><p>KSR College of Technology · 2024</p><h3>First place / Code Debugging</h3><p>Mahendra Institutions of Technology · 2024</p></div>
            </div>
            <div className="pe-record">
              <span>EARLY EXPERIENCE</span>
              <div><h3>CUDA Python &amp; NVIDIA Boards</h3><p>ADVI Group of Technologies · 25-day internship · 2025</p><h3>React.js</h3><p>Infosys Springboard · course completion · 2024</p></div>
            </div>
          </div>
        </section>

        <section className="pe-capabilities" aria-labelledby="capabilities-title">
          <div className="pe-capabilities__heading"><p className="pe-kicker">Tools and methods</p><h2 id="capabilities-title">A broad<br /><em>working range.</em></h2></div>
          <div className="pe-capabilities__list">
            {SKILL_GROUPS.map((group, index) => (
              <div className="pe-skill-row" key={group.title}>
                <span>0{index + 1}</span><h3>{group.title}</h3><p>{group.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pe-contact" id="contact" aria-labelledby="contact-title">
          <svg className="pe-contact__orbit" viewBox="0 0 900 500" preserveAspectRatio="none" aria-hidden="true">
            <path className="pe-draw-path" d="M-30 360C160 20 360 20 450 240S730 470 930 100" />
            <path className="pe-draw-path pe-contact__orbit-second" d="M-30 100C160 440 360 440 450 240S730 10 930 400" />
          </svg>
          <div className="pe-contact__top"><p className="pe-kicker">Have a good problem?</p><span>OPEN TO WORK / COLLABORATIONS</span></div>
          <h2 id="contact-title">Let&apos;s make<br /><em>something useful.</em></h2>
          <div className="pe-contact__grid">
            <div className="pe-contact__direct">
              <p>Tell me what you are building, what is broken or what needs to work better.</p>
              <a href="mailto:mohammedarif2303@gmail.com" className="pe-contact__email">mohammedarif2303@gmail.com <ArrowIcon diagonal /></a>
              <div className="pe-socials">
                <a href="https://github.com/mohammed-arif-23" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
                <a href="https://linkedin.com/in/mohammedarif2303" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
              </div>
            </div>
            <form className="pe-contact-form" onSubmit={handleSubmit}>
              <label>Your name<input name="name" type="text" autoComplete="name" placeholder="Name" required /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
              <label>What would you like to build?<textarea name="message" rows={4} placeholder="A little context helps..." required /></label>
              <button type="submit" className="pe-send" data-state={formState} disabled={formState === 'sending' || formState === 'sent'}>
                <span>{formState === 'sending' ? 'Sending' : formState === 'sent' ? 'Message sent' : formState === 'error' ? 'Try again' : 'Send message'}</span>
                <svg viewBox="0 0 40 40" aria-hidden="true"><path className="pe-send__plane" d="M4 19 35 5 24 35 18 23 4 19Z" /><path className="pe-send__fold" d="m18 23 17-18" /><path className="pe-send__check" d="m10 21 6 6 13-14" /></svg>
              </button>
              <p className="pe-contact-form__status" aria-live="polite">{formMessage}</p>
            </form>
          </div>
        </section>

        <footer className="pe-footer">
          <a href="#home" className="pe-footer__brand"><BrandMark /><span>Arif<span>.</span></span></a>
          <p>Built with intent. Kept in motion.</p>
          <div><span>© 2027 T Mohammed Arif</span><a href="#home">Back to top ↑</a></div>
        </footer>
      </div>
    </main>
  );
}
