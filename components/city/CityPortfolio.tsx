import Image from 'next/image';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { portfolioContent } from '@/lib/portfolio-content';
import CityExplorer from './CityExplorer';
import './city.css';

const { contact, institutionalScreens, valliExperience, hashPrimeProject } = portfolioContent;

const studies = [
  {
    id: 'work', chapter: 'Education', title: 'Results in your pocket.',
    text: 'I built and maintained three college websites and developed a mobile-first semester-results lookup for Sakthi Kailash Women’s College.',
    detail: institutionalScreens[0].contribution,
    image: institutionalScreens[1].src, alt: institutionalScreens[1].alt,
    caption: 'Sakthi Kailash Women’s College · public website',
    href: institutionalScreens[1].href, label: 'Visit college website',
    tags: ['PHP', 'MySQL', 'REST APIs'],
  },
  {
    id: 'health', chapter: 'Healthcare operations', title: 'A clearer hospital shift.',
    text: valliExperience.highlights[1],
    detail: 'I also maintain the hospital’s public website and support its day-to-day IT and event operations.',
    image: valliExperience.visual.src, alt: valliExperience.visual.alt,
    caption: 'Valli Super Specialty Hospital · public website',
    href: 'https://www.vallihospital.in/', label: 'Visit hospital website',
    tags: ['Staff software', 'Performance tracking', 'Web operations'],
  },
  {
    id: 'hash', chapter: 'Product engineering', title: 'The work behind launch.',
    text: 'I designed the public site and built the Next.js application and admin workflows behind Hash Prime.',
    detail: 'The build brought the landing page, CMS, multi-factor authentication and support tools into a single product.',
    image: '/images/case-hashprime-home.jpg', alt: 'Hash Prime public homepage',
    caption: 'Hash Prime · public homepage',
    href: 'https://www.hashprime.in/', label: 'Visit product website',
    tags: ['Next.js', 'MongoDB', 'CMS'],
  },
] as const;

export default function CityPortfolio() {
  return (
    <div className="city-site" id="top">
      <a className="city-skip" href="#main-content">Skip to content</a>
      <header className="city-header city-shell">
        <a className="city-wordmark" href="#top" aria-label="Arif, home"><span>A<span>.</span></span> Arif</a>
        <nav aria-label="Main navigation">
          <a href="#proof">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="city-resume" href="/t-mohammed-arif.pdf">Résumé <ArrowUpRight size={15} aria-hidden="true" /></a>
      </header>

      <main id="main-content">
        <section className="city-hero city-shell" aria-labelledby="city-title">
          <div className="city-hero-copy">
            <p className="city-kicker"><span /> {contact.name} / Full-stack developer</p>
            <h1 id="city-title">A city that <em>responds.</em></h1>
            <div className="city-hero-intro">
              <p>I build software for the places people rely on.</p>
              <a href="#proof"><ArrowDown size={17} aria-hidden="true" /> Explore the work</a>
            </div>
          </div>
          <CityExplorer />
        </section>

        <section className="city-work city-shell" id="proof" aria-labelledby="city-work-title">
          <div className="city-section-heading">
            <p className="city-kicker">Selected work</p>
            <h2 id="city-work-title">Behind the <em>city.</em></h2>
          </div>
          {studies.map((study, index) => (
            <article className="city-case" key={study.id} id={study.id} aria-labelledby={`city-${study.id}-title`}>
              <div className="city-case-copy">
                <p className="city-kicker">0{index + 1} / {study.chapter}</p>
                <h3 id={`city-${study.id}-title`}>{study.title}</h3>
                <p>{study.text}</p>
                <p>{study.detail}</p>
                <ul aria-label="Project technologies and responsibilities">
                  {study.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <a href={study.href}>{study.label} <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
              <figure className="city-case-figure">
                <Image src={study.image} alt={study.alt} width={1200} height={740} sizes="(max-width: 800px) 95vw, 58vw" />
                <figcaption>{study.caption}</figcaption>
              </figure>
            </article>
          ))}
        </section>

        <section className="city-more city-shell" id="systems" aria-labelledby="city-more-title">
          <div>
            <p className="city-kicker">Campaigns &amp; tools</p>
            <h2 id="city-more-title">Beyond the <em>build.</em></h2>
          </div>
          <div>
            <p>Healthcare events and campaigns, Python utilities for repeated work, and the deployment and troubleshooting that keep projects running.</p>
            <a className="city-about-link" href="/archive">Browse the project archive <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </section>

        <section className="city-about city-shell" id="about" aria-labelledby="city-about-title">
          <div>
            <p className="city-kicker">About</p>
            <h2 id="city-about-title">I stay after <em>launch.</em></h2>
            <p>I'm Arif, a full-stack developer and IT student based in Salem, India. My work spans college publishing systems, hospital operations, and product launches.</p>
            <a className="city-about-link" href="/t-mohammed-arif.pdf">Read my résumé <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
          <div id="capabilities">
            <p className="city-kicker">Capabilities</p>
            <ul>
              <li>Frontend engineering and product design</li>
              <li>APIs, databases and internal workflows</li>
              <li>Automation, deployment and production support</li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="city-footer" id="contact">
        <div className="city-shell">
          <p className="city-kicker">Contact</p>
          <h2>Have something <em>to build?</em></h2>
          <a className="city-email" href={`mailto:${contact.email}`}>{contact.email} <ArrowUpRight size={21} aria-hidden="true" /></a>
          <div className="city-footer-links">
            <a href={contact.githubUrl}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href={contact.linkedinUrl}>LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
