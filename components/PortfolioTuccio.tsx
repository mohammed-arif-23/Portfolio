'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type ProjectKind = 'tutovyn' | 'maruthuva' | 'sweety';

type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  stack: string[];
  brief: string;
  build: string;
  status: string;
  href: string;
  kind: ProjectKind;
};

const PROJECTS: Project[] = [
  {
    id: 'tutovyn',
    number: '01',
    title: 'Tutovyn',
    category: 'AI learning platform',
    summary: 'A classroom that feels less like a video call and more like a room full of people thinking together.',
    role: 'Product concept / Full-stack build',
    stack: ['Next.js', 'TypeScript', 'OpenMAIC', 'AI agents'],
    brief: 'A learner needs more than a chatbot. They need a lesson that moves, a place to ask a question without breaking the flow, and a way to see whether the idea actually landed.',
    build: 'A multi-agent classroom with an AI teacher, assistant and classmates; voice and text doubts; lesson and presentation generation; interactive simulations; and quizzes that surface gaps in understanding.',
    status: 'Product build',
    href: 'https://github.com/mohammed-arif-23/edusphere-ai',
    kind: 'tutovyn',
  },
  {
    id: 'maruthuva',
    number: '02',
    title: 'Maruthuva Vazhikati',
    category: 'Bilingual healthcare guidance',
    summary: 'A hometown guide that helps patients make sense of the next step in a medical journey.',
    role: 'Product direction / Web development',
    stack: ['Next.js', 'TypeScript', 'Responsive UI', 'Healthcare workflows'],
    brief: 'Finding the right specialist, diagnostic service or follow-up should not feel like navigating a maze—especially when a patient is already under pressure.',
    build: 'A Tamil and English healthcare-guidance experience organised around specialties, diagnostics, medical travel, elder care, patient follow-ups and a facilitator partner programme.',
    status: 'In development',
    href: 'https://github.com/msmohanaaravindh-ops/maruthuva-vazhikati',
    kind: 'maruthuva',
  },
  {
    id: 'sweety',
    number: '03',
    title: 'Sweety',
    category: 'Glucose tracking application',
    summary: 'A focused health-data interface for readings, trends and the people supporting a patient.',
    role: 'Full-stack assignment build',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Charts'],
    brief: 'A useful tracker has to do more than store numbers. It needs clear history, sensible access boundaries and a view that helps people notice patterns.',
    build: 'A glucose-reading workflow with patient and doctor roles, validated CRUD endpoints, paginated reading history and monthly trend charts.',
    status: 'Assignment build',
    href: 'https://github.com/mohammed-arif-23/sweety',
    kind: 'sweety',
  },
];

const COLLEGES = [
  {
    name: 'AVS Engineering College',
    note: 'PHP and MySQL headless CMS with REST APIs for the public college website.',
    href: 'https://www.avsenggcollege.ac.in/',
  },
  {
    name: "Sakthi Kailash Women's College",
    note: 'Mobile-first student result lookup powered by structured JSON records.',
    href: 'https://www.sakthikailashcollege.org/',
  },
  {
    name: 'AVS College of Arts & Science',
    note: 'Responsive public website for the Omalur campus and admissions enquiries.',
    href: 'https://www.avscollegeomalur.edu.in/',
  },
];

const CAPABILITIES = [
  ['01', 'Digital product thinking', 'Turning a rough brief into a clear user journey, a useful feature set and a buildable plan.'],
  ['02', 'Frontend engineering', 'Responsive interfaces, component systems, accessibility and motion that supports the content.'],
  ['03', 'Backend & integrations', 'REST APIs, authentication, validation, data models and the details that make workflows dependable.'],
  ['04', 'AI & automation', 'LLM workflows, agents, computer vision, OCR and small tools that remove repeated work.'],
  ['05', 'Launch & operations', 'Deployment, domains, SSL, search visibility, monitoring and support after release.'],
] as const;

const SKILLS = [
  ['Frontend', 'Next.js · React · TypeScript · JavaScript · HTML · CSS · Tailwind'],
  ['Backend', 'Node.js · REST APIs · PHP · Authentication · Validation'],
  ['Data', 'MongoDB · MySQL · PostgreSQL · Supabase · Firebase'],
  ['AI & automation', 'Python · OpenCV · OCR · LLM workflows · Agents'],
  ['Production', 'Git · Vercel · Domains · SSL · SEO · Monitoring'],
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className="tuccio-arrow" viewBox="0 0 24 24" aria-hidden="true">
      {diagonal ? <path d="M5 19 19 5M7 5h12v12" /> : <path d="M3 12h17M13 5l7 7-7 7" />}
    </svg>
  );
}

function LogoMark() {
  return (
    <span className="tuccio-logo" aria-label="Arif">
      Arif<span>.</span>
    </span>
  );
}

function LoaderMark() {
  return (
    <svg className="tuccio-loader__mark" viewBox="0 0 180 180" aria-hidden="true">
      <path className="tuccio-loader__construction" d="M90 18a72 72 0 0 1 72 72M90 18a72 72 0 0 0-72 72M18 90a72 72 0 0 0 72 72M162 90a72 72 0 0 1-72 72" />
      <path className="tuccio-loader__cross" d="M90 8v164M8 90h164" />
      <path className="tuccio-loader__letter" d="M39 145 90 31l52 114M59 103h62" />
      <circle className="tuccio-loader__point" cx="142" cy="145" r="5" />
    </svg>
  );
}

function HeroArchitecture() {
  return (
    <svg className="tuccio-architecture" viewBox="0 0 720 760" role="img" aria-label="Engraved architectural tower illustration with a mustard sun">
      <defs>
        <clipPath id="tuccio-tower-clip">
          <path d="M280 740V390l44-28V280l42-29 40-118 39 118 42 29v82l42 28v350z" />
        </clipPath>
        <pattern id="tuccio-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
          <path d="M0 0v8" stroke="#171614" strokeWidth=".8" opacity=".18" />
        </pattern>
      </defs>
      <circle cx="472" cy="404" r="224" fill="#f3bd28" />
      <path d="M250 740V394l49-34V278l44-29 43-132 42 132 45 29v82l48 34v346z" fill="#d7d0c2" stroke="#171614" strokeWidth="2" />
      <path d="M385 117h83l-42-91z" fill="#171614" />
      <path d="M398 117h57M409 117V80h36v37M421 80V57h12v23" fill="none" stroke="#f3efe6" strokeWidth="2" />
      <path d="M342 248h139M350 262h124M366 282h92" fill="none" stroke="#171614" strokeWidth="2" />
      <path d="M379 282v-29h64v29M392 282v-16h38v16" fill="none" stroke="#171614" strokeWidth="1.4" />
      <path d="M301 389h224M316 404h193M333 423h159" fill="none" stroke="#171614" strokeWidth="2" />
      <path d="M323 404v-32h180v32M340 404v-20h146v20" fill="none" stroke="#171614" strokeWidth="1.4" />
      <g clipPath="url(#tuccio-tower-clip)">
        <path d="M280 390h250v350H280z" fill="url(#tuccio-hatch)" />
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={'M' + (300 + i * 21) + ' 430v310'} stroke="#171614" strokeWidth=".8" opacity=".35" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={'M290 ' + (454 + i * 42) + 'h240'} stroke="#171614" strokeWidth=".8" opacity=".35" />
        ))}
      </g>
      <path d="M280 740V390l44-28V280l42-29 40-118 39 118 42 29v82l42 28v350" fill="none" stroke="#171614" strokeWidth="3" />
      <path d="M361 740V481h110v259M380 740V504h72v236M397 740V523h38v217" fill="none" stroke="#171614" strokeWidth="2" />
      <path d="M365 474h104M365 486h104M377 505h80M390 524h54" fill="none" stroke="#171614" strokeWidth="1.5" />
      <path d="M282 740h284M260 753h326" stroke="#171614" strokeWidth="2" />
      <path d="M542 740V524l48-28v244M590 740V546l36-19v213" fill="#c5bdaf" stroke="#171614" strokeWidth="2" />
      <path d="M548 536h34M548 558h34M548 580h34M548 602h34M548 624h34M548 646h34M548 668h34M548 690h34" stroke="#171614" strokeWidth="1" />
      <path d="M76 706c52-23 90-23 132 0M70 720c60-18 108-18 166 0" fill="none" stroke="#171614" strokeWidth="1" opacity=".35" />
      <text x="74" y="682" fill="#171614" fontSize="10" letterSpacing="3">SALEM / INDIA</text>
    </svg>
  );
}

function TutovynArtwork() {
  return (
    <svg viewBox="0 0 760 500" className="tuccio-project-art" role="img" aria-label="Tutovyn AI classroom interface illustration">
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

function MaruthuvaArtwork() {
  return (
    <svg viewBox="0 0 760 500" className="tuccio-project-art" role="img" aria-label="Maruthuva Vazhikati bilingual healthcare guide interface illustration">
      <defs>
        <linearGradient id="maruthuva-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6f1e6" />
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

function SweetyArtwork() {
  return (
    <svg viewBox="0 0 760 500" className="tuccio-project-art" role="img" aria-label="Sweety glucose tracker dashboard illustration">
      <rect x="60" y="42" width="640" height="390" rx="10" fill="#d8d1e2" stroke="#171614" strokeWidth="2" />
      <rect x="78" y="60" width="604" height="350" rx="4" fill="#211b34" />
      <rect x="78" y="60" width="144" height="350" fill="#2e2448" />
      <text x="102" y="96" fill="#fff" fontSize="19" fontFamily="Georgia,serif">sweety.</text>
      <path d="M100 132h94M100 157h76M100 182h88M100 207h64M100 232h88" stroke="#b3a5d4" strokeWidth="5" strokeLinecap="round" opacity=".55" />
      <text x="252" y="102" fill="#f5f0ff" fontSize="18" fontFamily="Georgia,serif">Overview</text>
      <text x="252" y="128" fill="#b7aacd" fontSize="10" letterSpacing="2">YOUR READINGS / LAST 30 DAYS</text>
      <rect x="252" y="150" width="175" height="70" rx="5" fill="#382b55" />
      <rect x="444" y="150" width="198" height="70" rx="5" fill="#382b55" />
      <text x="270" y="178" fill="#c5b5e9" fontSize="10">AVERAGE</text>
      <text x="270" y="205" fill="#fff" fontSize="25" fontFamily="Georgia,serif">108 mg/dL</text>
      <text x="462" y="178" fill="#c5b5e9" fontSize="10">READINGS</text>
      <text x="462" y="205" fill="#fff" fontSize="25" fontFamily="Georgia,serif">124</text>
      <path d="M255 335c37-64 60-10 92-42s50 11 80-28 53 17 81-8 44 3 70-43" fill="none" stroke="#d6b7ff" strokeWidth="3" />
      <path d="M255 335c37-64 60-10 92-42s50 11 80-28 53 17 81-8 44 3 70-43v106H255z" fill="#8e67bd" opacity=".2" />
      <path d="M255 248h385M255 292h385M255 336h385" stroke="#76638f" strokeWidth="1" opacity=".45" />
      <path d="M36 433h690l-78 43H110z" fill="#b8b1bd" stroke="#171614" strokeWidth="2" />
      <path d="M304 440h152l-20 20H325z" fill="#8e8792" />
      <circle cx="380" cy="51" r="3" fill="#171614" />
    </svg>
  );
}

function ProjectArtwork({ kind }: { kind: ProjectKind }) {
  if (kind === 'maruthuva') return <MaruthuvaArtwork />;
  if (kind === 'sweety') return <SweetyArtwork />;
  return <TutovynArtwork />;
}

function ProjectStamp({ project }: { project: Project }) {
  return (
    <a className={'tuccio-stamp tuccio-stamp--' + project.kind} href={'#' + project.id} aria-label={'Explore ' + project.title}>
      <span className="tuccio-stamp__edge" aria-hidden="true" />
      <span className="tuccio-stamp__art">
        <span className="tuccio-stamp__sun" aria-hidden="true" />
        <span className="tuccio-stamp__word">{project.title}</span>
        <span className="tuccio-stamp__category">{project.category}</span>
        <span className="tuccio-stamp__lines" aria-hidden="true">
          <i /><i /><i /><i />
        </span>
        <span className="tuccio-stamp__number">{project.number} / 03</span>
      </span>
      <span className="tuccio-stamp__caption"><b>{project.number}</b> {project.title} <Arrow diagonal /></span>
    </a>
  );
}

function TowerStamp() {
  return (
    <svg viewBox="0 0 420 510" className="tuccio-tower-stamp" role="img" aria-label="A postage stamp featuring an engraved Salem-inspired tower">
      <defs>
        <clipPath id="tuccio-stamp-photo">
          <rect x="40" y="40" width="340" height="420" />
        </clipPath>
        <pattern id="tuccio-stamp-grain" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".6" fill="#1b1916" opacity=".24" />
        </pattern>
      </defs>
      <circle cx="274" cy="225" r="132" fill="#f3bd28" />
      <rect x="28" y="28" width="364" height="454" fill="#e6dfd2" stroke="#171614" strokeWidth="1.5" strokeDasharray="3 6" />
      <g clipPath="url(#tuccio-stamp-photo)">
        <path d="M120 455V235l42-25V156l37-27 25-73 27 73 36 27v54l38 25v220z" fill="#c8c1b5" stroke="#171614" strokeWidth="2" />
        <path d="M185 130h80M200 130V91h48v39M222 91V67h6v24" fill="none" stroke="#171614" strokeWidth="2" />
        <path d="M155 235h212M168 252h185M182 272h160M202 300h123" fill="none" stroke="#171614" strokeWidth="2" />
        <path d="M150 455V320h190v135M176 455V346h140v109M206 455V370h80v85" fill="none" stroke="#171614" strokeWidth="2" />
        <path d="M40 385 150 310l80 56 95-100 55 38v158H40z" fill="url(#tuccio-stamp-grain)" />
        <path d="M40 455h340M40 470h340" stroke="#171614" strokeWidth="2" />
        <path d="M55 95h55M55 110h90M55 125h70" stroke="#171614" strokeWidth="1.5" opacity=".4" />
      </g>
      <path d="M28 28h364v454H28z" fill="none" stroke="#f3efe6" strokeWidth="9" strokeDasharray="1 9" />
      <text x="55" y="450" fill="#171614" fontSize="10" letterSpacing="2">ARIF / SALEM</text>
      <text x="340" y="65" fill="#171614" fontSize="18" fontFamily="Georgia,serif">A.</text>
    </svg>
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
    const loader = loaderRef.current;
    const wipe = wipeRef.current;
    const word = loaderWordRef.current;
    const count = loaderCountRef.current;
    const dot = loaderDotRef.current;
    const bar = loaderBarRef.current;
    const root = rootRef.current;
    if (!loader || !wipe || !word || !count || !dot || !bar || !root) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      loader.style.display = 'none';
      wipe.style.display = 'none';
      return undefined;
    }

    const page = root.querySelector<HTMLElement>('.tuccio-page');
    if (!page) {
      loader.style.display = 'none';
      return undefined;
    }
    const setProgress = (value: number) => {
      count.textContent = String(value).padStart(2, '0') + '%';
      gsap.set(bar, { scaleX: value / 100 });
    };

    const timeline = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      onComplete: () => {
        loader.style.display = 'none';
        gsap.set(page, { clearProps: 'visibility,opacity,transform' });
        ScrollTrigger.refresh();
      },
    });

    gsap.set(page, { autoAlpha: 0 });
    gsap.set(wipe, { autoAlpha: 0, yPercent: 0 });
    gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(dot, { autoAlpha: 0, y: 8 });
    word.textContent = 'A';
    setProgress(12);

    timeline
      .to(bar, { scaleX: 0.12, duration: 0.2 }, 0)
      .to({}, { duration: 0.18 })
      .call(() => { word.textContent = 'AR'; setProgress(38); })
      .to(bar, { scaleX: 0.38, duration: 0.28 }, '<')
      .to({}, { duration: 0.12 })
      .call(() => { word.textContent = 'ARIF'; setProgress(76); })
      .to(bar, { scaleX: 0.76, duration: 0.38 }, '<')
      .to({}, { duration: 0.12 })
      .call(() => { word.textContent = 'ARIF'; setProgress(100); })
      .to(dot, { autoAlpha: 1, y: 0, duration: 0.2, ease: 'power2.out' }, '<')
      .to(bar, { scaleX: 1, duration: 0.28 }, '<')
      .to(loader, { yPercent: -105, duration: 0.72, ease: 'expo.inOut' }, '+=0.18')
      .set(wipe, { autoAlpha: 1 })
      .to(wipe, { yPercent: -105, duration: 0.86, ease: 'expo.inOut' })
      .to(page, { autoAlpha: 1, duration: 0.48 }, '-=0.42')
      .set(wipe, { display: 'none' });

    return () => { timeline.kill(); };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('.tuccio-reveal', { autoAlpha: 1, y: 0, clearProps: 'all' });
        return;
      }

      gsap.fromTo('.tuccio-hero__eyebrow, .tuccio-hero__title-line, .tuccio-hero__summary, .tuccio-hero__meta', {
        y: 36,
        opacity: 0,
        filter: 'blur(7px)',
      }, {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 3.35,
      });

      gsap.fromTo('.tuccio-hero__art', {
        y: 50,
        opacity: 0,
        scale: 0.96,
      }, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.25,
        ease: 'power3.out',
        delay: 3.45,
      });

      gsap.fromTo('.tuccio-hero__title-line--highlight', { scaleX: 0, transformOrigin: 'left center' }, {
        scaleX: 1,
        duration: 1.15,
        delay: 4.05,
        ease: 'power3.inOut',
      });

      gsap.utils.toArray<HTMLElement>('.tuccio-reveal', root).forEach((element) => {
        gsap.fromTo(element, { y: 46, opacity: 0, filter: 'blur(5px)' }, {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });

      const desktopTransitions = window.matchMedia('(min-width: 761px)').matches;
      gsap.utils.toArray<HTMLElement>('.tuccio-transition', root).forEach((section) => {
        const title = section.querySelector<HTMLElement>('.tuccio-transition__word');
        const ghost = section.querySelector<HTMLElement>('.tuccio-transition__ghost');
        if (!title) return;

        if (desktopTransitions) {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: '+=92%',
              scrub: 1,
              pin: true,
              anticipatePin: 1,
            },
          });
          timeline.fromTo(title, {
            scale: 1.42,
            opacity: 0.25,
            filter: 'blur(22px)',
            letterSpacing: '-0.12em',
          }, {
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
            letterSpacing: '-0.075em',
            duration: 0.55,
            ease: 'power3.out',
          }, 0);
          timeline.to(title, {
            scale: 0.88,
            opacity: 0,
            filter: 'blur(16px)',
            duration: 0.45,
            ease: 'power2.in',
          }, 0.55);
          if (ghost) timeline.fromTo(ghost, { opacity: 0, scale: 0.75 }, { opacity: 0.1, scale: 1.1, duration: 0.6 }, 0.12);
        } else {
          gsap.fromTo(title, { scale: 1.16, opacity: 0.3, filter: 'blur(14px)' }, {
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top 78%', end: 'center center', scrub: 0.65 },
          });
          if (ghost) gsap.fromTo(ghost, { opacity: 0, scale: 0.82 }, {
            opacity: 0.08,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top 75%', end: 'center center', scrub: 0.65 },
          });
        }
      });

      gsap.utils.toArray<HTMLElement>('.tuccio-stamp', root).forEach((stamp, index) => {
        gsap.fromTo(stamp, { y: 56, rotate: index % 2 === 0 ? -4 : 4, opacity: 0 }, {
          y: 0,
          rotate: index % 2 === 0 ? -2 : 2,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: stamp, start: 'top 92%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('.tuccio-project__visual', root).forEach((visual) => {
        gsap.fromTo(visual, { clipPath: 'inset(8% 4% 8% 4%)', scale: 0.96 }, {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: visual, start: 'top 90%', end: 'top 35%', scrub: 0.6 },
        });
      });

      gsap.fromTo('.tuccio-contact__stamp', { rotate: 8, y: 45, opacity: 0 }, {
        rotate: -5,
        y: 0,
        opacity: 1,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.tuccio-contact', start: 'top 75%', once: true },
      });

      const fontsReady = document.fonts && document.fonts.ready;
      if (fontsReady) fontsReady.then(() => ScrollTrigger.refresh()).catch(() => undefined);
    }, root);

    const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-nav-section]'));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection((visible.target as HTMLElement).dataset.navSection || 'home');
    }, { rootMargin: '-36% 0px -54% 0px', threshold: [0.1, 0.25, 0.45, 0.65] });
    sections.forEach((section) => observer.observe(section));

    return () => {
      ctx.revert();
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
          <a href="#home" className="tuccio-nav__brand" onClick={closeMenu}><LogoMark /></a>
          <span className="tuccio-nav__rule" aria-hidden="true" />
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
            <span className="tuccio-square" />
            <span>FULL-STACK DEVELOPER / SALEM, INDIA</span>
          </div>
          <div className="tuccio-hero__grid">
            <div className="tuccio-hero__copy">
              <p className="tuccio-hero__eyebrow">T. MOHAMMED ARIF</p>
              <h1 className="tuccio-hero__title" id="tuccio-hero-title">
                <span className="tuccio-hero__title-line">Building</span>
                <span className="tuccio-hero__title-line">useful</span>
                <span className="tuccio-hero__title-line tuccio-hero__title-line--highlight">products.</span>
              </h1>
              <p className="tuccio-hero__summary">I build real-world products, AI experiences and scalable web applications.</p>
              <div className="tuccio-hero__meta">
                <span>B.TECH INFORMATION TECHNOLOGY / 2027</span>
                <a href="#work" aria-label="Scroll to selected work">Explore the work <span>↓</span></a>
              </div>
            </div>
            <div className="tuccio-hero__art">
              <TowerStamp />
              <span className="tuccio-hero__art-note">SALEM / INDIA / 2027</span>
            </div>
          </div>
          <div className="tuccio-hero__bottom"><span>01 / 04</span><span>SCROLL TO EXPLORE <b>↓</b></span></div>
        </section>

        <section className="tuccio-intro" aria-labelledby="tuccio-intro-title">
          <div className="tuccio-intro__eyebrow"><span className="tuccio-square" /> INTRO / THE WAY I THINK</div>
          <div className="tuccio-intro__grid">
            <h2 id="tuccio-intro-title">Everything I build<br />starts from a<br /><em>real problem.</em></h2>
            <div className="tuccio-intro__copy">
              <p>I&apos;m a developer who loves turning ideas into useful, people-centred products using modern web, AI and automation.</p>
              <p>My work moves from the first interface to the API, the data and the operational details that make a product useful after launch.</p>
              <a href="#work" className="tuccio-text-link">Explore selected work <Arrow /></a>
            </div>
          </div>
          <div className="tuccio-intro__index"><span>01</span><span>PROBLEM / PRODUCT / PROGRESS</span><span>02 / 04</span></div>
        </section>

        <section className="tuccio-transition tuccio-transition--work" aria-label="Work chapter transition">
          <span className="tuccio-transition__ghost" aria-hidden="true">SELECTED</span>
          <span className="tuccio-transition__label">CHAPTER 02 / SELECTED WORK</span>
          <h2 className="tuccio-transition__word">Work<span>.</span></h2>
          <span className="tuccio-transition__hint">SCROLL TO EXPLORE</span>
        </section>

        <section className="tuccio-work-index" id="work" data-nav-section="work" aria-labelledby="tuccio-work-title">
          <div className="tuccio-work-index__head tuccio-reveal">
            <div>
              <p className="tuccio-kicker"><span className="tuccio-square" /> SELECTED WORK / BUILT &amp; SHIPPED</p>
              <h2 id="tuccio-work-title">Products,<br />experiments &amp;<br /><em>real-world work.</em></h2>
            </div>
            <div className="tuccio-work-index__side">
              <p>A selection of projects I&apos;ve built across AI, healthcare and everyday software.</p>
              <div className="tuccio-work-index__stamp"><TowerStamp /></div>
              <span>SCROLL TO EXPLORE <Arrow /></span>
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
          <div className="tuccio-work-index__foot"><span>01 — 03 / FEATURED PROJECTS</span><span>BUILT WITH INTENT / DESIGNED FOR USE</span></div>
        </section>

        <section className="tuccio-project-chapter tuccio-reveal" aria-label="Tutovyn project chapter">
          <span className="tuccio-project-chapter__eyebrow">PROJECT / 01</span>
          <h2>Tutovyn<span>.</span></h2>
          <span className="tuccio-project-chapter__caption">AI CLASSROOM PLATFORM</span>
        </section>

        <section className="tuccio-project tuccio-project--tutovyn" id="tutovyn" aria-labelledby="tutovyn-title">
          <div className="tuccio-project__top"><span>01 / PROJECT</span><span>AI / LEARNING / MULTI-AGENT</span></div>
          <div className="tuccio-project__main">
            <div className="tuccio-project__copy">
              <p className="tuccio-project__role">AI CLASSROOM PLATFORM</p>
              <h2 id="tutovyn-title">Tutovyn<span>.</span></h2>
              <p className="tuccio-project__lead">{PROJECTS[0].summary}</p>
              <p className="tuccio-project__body">{PROJECTS[0].build}</p>
              <div className="tuccio-project__tags">{PROJECTS[0].stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <a href={PROJECTS[0].href} target="_blank" rel="noreferrer" className="tuccio-text-link">Explore the source <Arrow diagonal /></a>
            </div>
            <div className="tuccio-project__visual tuccio-project__visual--device"><ProjectArtwork kind="tutovyn" /></div>
          </div>
          <div className="tuccio-project__details">
            <div><span>THE BRIEF</span><p>{PROJECTS[0].brief}</p></div>
            <div><span>WHAT I BUILT</span><p>{PROJECTS[0].build}</p></div>
            <div><span>ROLE / STACK</span><p>{PROJECTS[0].role}<br />{PROJECTS[0].stack.join(' · ')}</p></div>
          </div>
          <div className="tuccio-project__foot"><span>PROJECT / 01</span><span>FORMERLY EDUSPHERE AI · BUILT ON OPENMAIC</span></div>
        </section>

        <section className="tuccio-project tuccio-project--maruthuva" id="maruthuva" aria-labelledby="maruthuva-title">
          <div className="tuccio-project__top"><span>02 / PROJECT</span><span>HEALTHCARE / BILINGUAL / GUIDANCE</span></div>
          <div className="tuccio-project__main">
            <div className="tuccio-project__copy">
              <p className="tuccio-project__role">TAMIL + ENGLISH / PATIENT GUIDANCE</p>
              <h2 id="maruthuva-title">Maruthuva<br /><em>Vazhikati.</em></h2>
              <p className="tuccio-project__lead">{PROJECTS[1].summary}</p>
              <p className="tuccio-project__body">{PROJECTS[1].build}</p>
              <div className="tuccio-project__tags">{PROJECTS[1].stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <a href={PROJECTS[1].href} target="_blank" rel="noreferrer" className="tuccio-text-link">Explore the source <Arrow diagonal /></a>
            </div>
            <div className="tuccio-project__visual tuccio-project__visual--device"><ProjectArtwork kind="maruthuva" /></div>
          </div>
          <div className="tuccio-project__details">
            <div><span>THE BRIEF</span><p>{PROJECTS[1].brief}</p></div>
            <div><span>WHAT IT CONNECTS</span><p>Specialties, diagnostics, international medical tourism, elder care, patient follow-ups and a healthcare facilitator partner programme.</p></div>
            <div><span>STATUS</span><p>In development. The product is being shaped around a clear patient journey, not presented as a finished clinical service.</p></div>
          </div>
          <div className="tuccio-project__foot"><span>PROJECT / 02</span><span>PRODUCT DIRECTION / NEXT.JS</span></div>
        </section>

        <section className="tuccio-project tuccio-project--sweety" id="sweety" aria-labelledby="sweety-title">
          <div className="tuccio-project__top"><span>03 / PROJECT</span><span>HEALTH DATA / DASHBOARD / ASSIGNMENT</span></div>
          <div className="tuccio-project__main">
            <div className="tuccio-project__copy">
              <p className="tuccio-project__role">GLUCOSE TRACKING / PATIENT + DOCTOR</p>
              <h2 id="sweety-title">Sweety<span>.</span></h2>
              <p className="tuccio-project__lead">{PROJECTS[2].summary}</p>
              <p className="tuccio-project__body">{PROJECTS[2].build}</p>
              <div className="tuccio-project__tags">{PROJECTS[2].stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <a href={PROJECTS[2].href} target="_blank" rel="noreferrer" className="tuccio-text-link">Explore the source <Arrow diagonal /></a>
            </div>
            <div className="tuccio-project__visual tuccio-project__visual--device"><ProjectArtwork kind="sweety" /></div>
          </div>
          <div className="tuccio-project__details">
            <div><span>THE BRIEF</span><p>{PROJECTS[2].brief}</p></div>
            <div><span>WHAT I BUILT</span><p>Role-aware workflows, validated reading endpoints, paginated history and a monthly trend view for understanding changes over time.</p></div>
            <div><span>ENGINEERING FOCUS</span><p>Data integrity, predictable API responses, access boundaries and a dashboard that stays readable as history grows.</p></div>
          </div>
          <div className="tuccio-project__foot"><span>PROJECT / 03</span><span>FULL-STACK ASSIGNMENT</span></div>
        </section>

        <section className="tuccio-experience" id="experience" aria-labelledby="tuccio-experience-title">
          <div className="tuccio-experience__head tuccio-reveal">
            <p className="tuccio-kicker"><span className="tuccio-square" /> EXPERIENCE / LIVE SYSTEMS</p>
            <h2 id="tuccio-experience-title">Built in the<br /><em>real world.</em></h2>
            <p>Work becomes different when real people rely on it. These are the environments where I learned to think beyond the happy path.</p>
          </div>
          <article className="tuccio-experience__valli">
            <div className="tuccio-experience__copy">
              <span className="tuccio-experience__number">01 / NOV 2025 — DEC 2026</span>
              <p className="tuccio-experience__role">DIGITAL OPERATIONS &amp; SYSTEMS MANAGER / PART-TIME</p>
              <h3>Valli Super<br /><em>Speciality Hospital.</em></h3>
              <p>A year inside a live healthcare operation—building software, supporting teams and keeping digital systems useful beyond launch.</p>
              <a href="https://www.vallihospital.in/" target="_blank" rel="noreferrer" className="tuccio-text-link">Visit hospital website <Arrow diagonal /></a>
            </div>
            <div className="tuccio-experience__image">
              <Image src="/images/case-valli-home.jpg" alt="Valli Super Speciality Hospital public website" fill sizes="(max-width: 800px) 100vw, 55vw" />
              <span>LIVE WEBSITE / DIGITAL OPERATIONS</span>
            </div>
            <div className="tuccio-experience__metrics">
              <div><strong>2,000<span>+</span></strong><small>paid event registrations processed</small></div>
              <div><strong>15<span>+</span></strong><small>marketing staff supported by the PWA</small></div>
              <div><strong>3</strong><small>events supported by the platform</small></div>
            </div>
            <div className="tuccio-experience__responsibilities">
              <div><span>01 / EVENT PLATFORM</span><p>Built a Next.js registration platform with configurable forms, server-side Razorpay verification, duplicate prevention and automated confirmation emails.</p></div>
              <div><span>02 / STAFF OPERATIONS</span><p>Built a MERN progressive web app for marketing staff, replacing scattered WhatsApp and spreadsheet follow-ups with structured records and dashboards.</p></div>
              <div><span>03 / DIGITAL PRESENCE</span><p>Maintained the public website and Google Business Profile, worked on SEO and AI-search visibility, and supported HMS administration.</p></div>
              <div><span>04 / CAMPAIGN &amp; EVENT IT</span><p>Handled event IT infrastructure and created campaign assets for Active Salem Marathon and ARISE 2026.</p></div>
            </div>
            <div className="tuccio-experience__foot"><span>FORMAL ROLE ENDED DEC 2026</span><span>SEPARATE PAID ON-CALL SUPPORT CONTINUES</span></div>
          </article>

          <article className="tuccio-experience__hash" id="hashprime">
            <div className="tuccio-experience__hash-copy">
              <span className="tuccio-experience__number">02 / EARLY 2026</span>
              <p className="tuccio-experience__role">LEAD DEVELOPER &amp; DESIGNER</p>
              <h3>HashPrime<span>.</span></h3>
              <p>A connected product build spanning brand, responsive frontend, application logic and the operational tools behind the public experience.</p>
              <a href="https://www.hashprime.in/" target="_blank" rel="noreferrer" className="tuccio-text-link">Visit HashPrime <Arrow diagonal /></a>
            </div>
            <div className="tuccio-experience__hash-image">
              <Image src="/images/case-hashprime-home.jpg" alt="HashPrime public website homepage" fill sizes="(max-width: 800px) 100vw, 55vw" />
            </div>
            <div className="tuccio-experience__hash-details">
              <div><span>DESIGN</span><p>Landing page, responsive navigation and feature explanations.</p></div>
              <div><span>APPLICATION</span><p>Next.js App Router, MongoDB and time-based two-factor authentication.</p></div>
              <div><span>OPERATIONS</span><p>CMS and admin workflows for identity review, deposit verification, content and support tickets.</p></div>
              <div><span>LAUNCH</span><p>Domain, SSL, hosting, deployment and technical SEO checks.</p></div>
            </div>
          </article>

          <article className="tuccio-experience__other">
            <div>
              <span>03 / FREELANCE</span>
              <h3>Video editor<span>.</span></h3>
            </div>
            <p>Content production and editing for digital communication—another part of the work where timing, hierarchy and a clear message matter.</p>
            <span className="tuccio-experience__other-note">FREELANCE / CONTENT PRODUCTION</span>
          </article>
        </section>

        <section className="tuccio-colleges" aria-labelledby="tuccio-colleges-title">
          <div className="tuccio-colleges__heading tuccio-reveal">
            <p className="tuccio-kicker"><span className="tuccio-square" /> INSTITUTIONAL WEB / SALEM</p>
            <h2 id="tuccio-colleges-title">Made for<br /><em>the campus.</em></h2>
            <p>Three public college websites, with the publishing and student-facing utilities behind them—not just a homepage refresh.</p>
          </div>
          <div className="tuccio-colleges__list">
            {COLLEGES.map((college, index) => (
              <a className="tuccio-college-row" href={college.href} target="_blank" rel="noreferrer" key={college.name}>
                <span className="tuccio-college-row__number">0{index + 1}</span>
                <span className="tuccio-college-row__main"><b>{college.name}</b><small>{college.note}</small></span>
                <span className="tuccio-college-row__arrow"><Arrow diagonal /></span>
              </a>
            ))}
          </div>
          <div className="tuccio-colleges__foot"><span>PHP / MYSQL / REST APIs / RESPONSIVE UI</span><span>PUBLIC INSTITUTIONAL BUILDS</span></div>
        </section>

        <section className="tuccio-transition tuccio-transition--about" aria-label="About chapter transition">
          <span className="tuccio-transition__ghost tuccio-transition__ghost--light" aria-hidden="true">ARIF</span>
          <span className="tuccio-transition__label">CHAPTER 03 / THE PERSON BEHIND THE BUILD</span>
          <h2 className="tuccio-transition__word">About<span>.</span></h2>
          <span className="tuccio-transition__hint">A LITTLE MORE CONTEXT</span>
        </section>

        <section className="tuccio-about" id="about" data-nav-section="about" aria-labelledby="tuccio-about-title">
          <div className="tuccio-about__heading">
            <p className="tuccio-kicker"><span className="tuccio-square" /> ABOUT / T. MOHAMMED ARIF</p>
            <h2 id="tuccio-about-title">Developer,<br />Builder &amp;<br /><em>Learner.</em></h2>
          </div>
          <div className="tuccio-about__copy">
            <p className="tuccio-about__lead">I&apos;m T Mohammed Arif, a full-stack developer who loves turning ideas into practical, real-world products with a focus on AI, healthcare and useful software.</p>
            <p>I learn by building. I work across interface design, application logic, APIs, data and deployment—and I care about what happens after a product goes live.</p>
            <p>Based in Salem, India. Currently completing my B.Tech in Information Technology at AVS Engineering College.</p>
            <a href="/t-mohammed-arif.pdf" target="_blank" rel="noreferrer" className="tuccio-about__resume">View résumé <Arrow diagonal /></a>
          </div>
          <div className="tuccio-about__facts">
            <div><span>EDUCATION</span><b>B.Tech / Information Technology</b><small>AVS Engineering College · 2023—2027</small></div>
            <div><span>ACADEMICS</span><b>CGPA 8.40</b><small>Current reported result</small></div>
            <div><span>BASED IN</span><b>Salem, Tamil Nadu</b><small>India · Open to opportunities</small></div>
            <div><span>RECOGNITION</span><b>1st place / Web Development</b><small>KSR College of Technology · 2024</small></div>
            <div><span>RECOGNITION</span><b>1st place / Code Debugging</b><small>Mahendra Institutions of Technology · 2024</small></div>
            <div><span>EARLY EXPERIENCE</span><b>CUDA Python &amp; NVIDIA Boards</b><small>ADVI Group of Technologies · 25 days · 2025</small></div>
          </div>
          <div className="tuccio-about__stamp"><TowerStamp /></div>
        </section>

        <section className="tuccio-stats" aria-label="Portfolio highlights">
          <div><strong>10<span>+</span></strong><p>Projects built</p></div>
          <div><strong>1<em> yr</em></strong><p>Professional experience</p></div>
          <div><strong>8.4</strong><p>CGPA / B.Tech IT</p></div>
        </section>

        <section className="tuccio-philosophy" aria-labelledby="tuccio-philosophy-title">
          <div className="tuccio-philosophy__left">
            <p className="tuccio-kicker"><span className="tuccio-square" /> PHILOSOPHY / THE PROCESS</p>
            <h2 id="tuccio-philosophy-title">Build.<br />Learn.<br /><em>Iterate.</em></h2>
            <svg viewBox="0 0 420 110" aria-hidden="true"><path d="M10 72C94 8 250 7 405 48" /></svg>
          </div>
          <div className="tuccio-philosophy__right">
            <span>MAKE / TEST / MAKE BETTER</span>
            <p>I believe great products come from consistent building, real feedback and a willingness to keep iterating.</p>
            <p>Start with a real problem. Make the smallest useful version. Listen to the people using it. Then improve the system—not just the surface.</p>
          </div>
        </section>

        <section className="tuccio-capabilities" id="capabilities" aria-labelledby="tuccio-capabilities-title">
          <div className="tuccio-capabilities__head tuccio-reveal">
            <p className="tuccio-kicker"><span className="tuccio-square" /> CAPABILITIES / WHAT I BRING</p>
            <h2 id="tuccio-capabilities-title">A few things<br /><em>I work across.</em></h2>
            <p>Not a list of buzzwords. A practical range built by connecting the parts of a real product.</p>
          </div>
          <div className="tuccio-tool-grid">
            <div className="tuccio-tool-tile"><span className="tuccio-tool-icon tuccio-tool-icon--next">N</span><b>Next.js</b></div>
            <div className="tuccio-tool-tile"><span className="tuccio-tool-icon tuccio-tool-icon--react"><svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="32" rx="27" ry="10" /><ellipse cx="32" cy="32" rx="27" ry="10" transform="rotate(60 32 32)" /><ellipse cx="32" cy="32" rx="27" ry="10" transform="rotate(120 32 32)" /><circle cx="32" cy="32" r="4" /></svg></span><b>React</b></div>
            <div className="tuccio-tool-tile"><span className="tuccio-tool-icon tuccio-tool-icon--ts">TS</span><b>TypeScript</b></div>
            <div className="tuccio-tool-tile"><span className="tuccio-tool-icon tuccio-tool-icon--node"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5 55 18v28L32 59 9 46V18z" /><text x="32" y="37" textAnchor="middle">JS</text></svg></span><b>Node.js</b></div>
            <div className="tuccio-tool-tile"><span className="tuccio-tool-icon tuccio-tool-icon--python"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M31 7c-12 0-15 5-15 14v8h24v4H13C6 33 5 39 5 47s4 10 12 10h9v-9c0-8 5-12 13-12h8c8 0 12-5 12-13V21C59 12 54 7 44 7z" /><circle cx="24" cy="16" r="2.5" /><circle cx="41" cy="48" r="2.5" /></svg></span><b>Python</b></div>
            <div className="tuccio-tool-tile"><span className="tuccio-tool-icon tuccio-tool-icon--sql"><svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="14" rx="20" ry="8" /><path d="M12 14v34c0 5 9 9 20 9s20-4 20-9V14M12 30c0 5 9 9 20 9s20-4 20-9M12 43c0 5 9 9 20 9s20-4 20-9" /></svg></span><b>SQL</b></div>
            <div className="tuccio-tool-tile"><span className="tuccio-tool-icon tuccio-tool-icon--mongo"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5C21 20 17 29 20 42c2 8 8 13 12 17 4-4 10-9 12-17C47 29 43 20 32 5Z" /><path d="M32 20v36" /></svg></span><b>MongoDB</b></div>
            <div className="tuccio-tool-tile"><span className="tuccio-tool-icon tuccio-tool-icon--vercel"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 8 58 54H6z" /></svg></span><b>Vercel</b></div>
          </div>
          <div className="tuccio-capabilities__list">
            {CAPABILITIES.map((item) => (
              <article className="tuccio-capability-row" key={item[0]}>
                <span>{item[0]}</span>
                <h3>{item[1]}</h3>
                <p>{item[2]}</p>
                <Arrow diagonal />
              </article>
            ))}
          </div>
          <div className="tuccio-skills">
            <div className="tuccio-skills__heading"><span>TOOLS / TECHNOLOGIES</span><strong>What I build with.</strong></div>
            <div className="tuccio-skills__list">
              {SKILLS.map((item) => <div className="tuccio-skill-row" key={item[0]}><b>{item[0]}</b><span>{item[1]}</span></div>)}
            </div>
          </div>
        </section>

        <section className="tuccio-transition tuccio-transition--contact" aria-label="Contact chapter transition">
          <span className="tuccio-transition__ghost" aria-hidden="true">LET&apos;S</span>
          <span className="tuccio-transition__label">CHAPTER 04 / START A CONVERSATION</span>
          <h2 className="tuccio-transition__word">Let&apos;s talk<span>.</span></h2>
          <span className="tuccio-transition__hint">THE NEXT PART STARTS HERE</span>
        </section>

        <section className="tuccio-contact" id="contact" data-nav-section="contact" aria-labelledby="tuccio-contact-title">
          <div className="tuccio-contact__top">
            <p className="tuccio-kicker"><span className="tuccio-square" /> GET IN TOUCH</p>
            <span>OPEN TO INTERNSHIPS / FULL-TIME ROLES / COLLABORATIONS</span>
          </div>
          <div className="tuccio-contact__hero">
            <h2 id="tuccio-contact-title">Get<br /><em>in touch.</em></h2>
            <p>Have an idea, an opportunity or a system that needs to work better? I&apos;d love to hear from you.</p>
          </div>
          <div className="tuccio-contact__grid">
            <div className="tuccio-contact__direct">
              <a className="tuccio-contact__email" href="mailto:mohammedarif2303@gmail.com">mohammedarif2303@gmail.com <Arrow diagonal /></a>
              <div className="tuccio-contact__socials">
                <a href="https://github.com/mohammed-arif-23" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
                <a href="https://linkedin.com/in/mohammedarif2303" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
              </div>
            </div>
            <div className="tuccio-contact__aside">
              <p>I&apos;m open to internships, full-time roles and interesting collaborations.</p>
              <a className="tuccio-contact__cta" href="mailto:mohammedarif2303@gmail.com">Send a message <Arrow diagonal /></a>
              <div className="tuccio-contact__stamp"><TowerStamp /></div>
            </div>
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
