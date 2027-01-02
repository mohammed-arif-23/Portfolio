import type { GalleryImage, ProjectKind } from '@/components/portfolio/ProjectGallery';

type WorkLink = { label: string; href: string };
export type FeaturedWork = {
  number: string;
  title: string;
  category: string;
  summary: string;
  details: string[];
  links: WorkLink[];
  kind: ProjectKind;
  shortName: string;
  outcome: string;
  outcomeLabel: string;
  images: GalleryImage[];
};
export const archiveGroups = { all: 'All projects', web: 'Web apps', ai: 'AI & data', tools: 'Tools & experiments' } as const;
export type ArchiveWork = {
  group: Exclude<keyof typeof archiveGroups, 'all'>;
  number: string;
  title: string;
  category: string;
  summary: string;
  href: string;
};

export const FEATURED_WORK: FeaturedWork[] = [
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
    outcome: '3',
    outcomeLabel: 'College platforms',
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
    outcome: '2,000+',
    outcomeLabel: 'Paid registrations',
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
    outcome: '3',
    outcomeLabel: 'Staff workflows',
    shortName: 'HashPrime',
    images: [
      { label: 'Website', src: '/images/case-hashprime-home.jpg', alt: 'HashPrime public website' },
      { label: 'Features', src: '/images/case-hashprime-features.jpg', alt: 'HashPrime product features page' },
      { label: 'Portal', src: '/images/case-hashprime-portal.jpg', alt: 'HashPrime sign-in portal' },
    ],
  },
];

export const ARCHIVE_WORK: ArchiveWork[] = [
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

export const CAPABILITIES = [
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
