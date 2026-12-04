'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import PortfolioNav from '@/components/portfolio/PortfolioNav';
import PortfolioOpening from '@/components/portfolio/PortfolioOpening';
import HashPrimeLaunchTheatre from '@/components/portfolio/HashPrimeLaunchTheatre';
import { InteractionLayer } from '@/components/portfolio/InteractionLayer';
import CapabilityFlowStack from '@/components/portfolio/CapabilityFlowStack';
import { portfolioContent } from '@/lib/portfolio-content';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const CAPABILITY_LEDGER = [
  'Next.js',
  'React',
  'Node.js',
  'PHP',
  'MySQL',
  'MongoDB',
  'AJAX',
  'Python automation',
  'SEO / GEO',
  'Domain / SSL',
];

const HASH_OWNERSHIP = [
  ['Design', 'I designed the landing page and adapted its type, navigation and feature explanations for smaller screens.'],
  ['Application', 'I built the application with Next.js App Router, MongoDB and Tailwind CSS, including time-based two-factor authentication.'],
  ['Operations', 'I built the CMS and admin workflows for reviewing identities, verifying deposits and handling support tickets.'],
  ['Launch', 'I configured the domain, SSL and hosting, then carried out technical SEO audits after launch.'],
] as const;

const OPERATING_STRENGTHS = [
  ['Learn by building', 'While studying information technology at AVS Engineering College, I competed in web development and debugging. In 2025 I spent 25 days working with CUDA Python and NVIDIA boards at ADVI.'],
  ['Design for the room', 'For healthcare conferences, I translate the programme into registration creatives, session layouts, pamphlets and Meta campaign assets. The work moves between print, phone screens and the event itself.'],
  ['Automate repeated work', 'I build local Python tools for CSV-driven email, extracting text from images and preparing images for print. Those tools grew out of recurring campaign and administrative work.'],
  ['Stay after launch', 'My responsibilities continue into publishing, search visibility and troubleshooting. At Valli that means supporting staff software as well as the website patients find through search.'],
] as const;

const HEALTH_STAGES = [
  ['Patient website', 'I maintain public information about specialists, services and appointments.'],
  ['Search & discovery', 'I work on website SEO, AI-search visibility and the hospital’s Google Business Profile.'],
  ['Event IT', 'I manage IT infrastructure for hospital and partner events and produce digital campaign materials.'],
] as const;

const OPERATING_PANELS = [
  ['Campaign', 'Healthcare conferences', 'Event identity, registration artwork, session layouts, pamphlets and Meta campaign assets.'],
  ['Automate', 'CSV → Email workflow', 'I build Python utilities for CSV-driven email, extracting text from images and preparing artwork for print.'],
  ['Operate', 'Production & discovery', 'Deployment, content updates, website SEO and troubleshooting for teams using the software every day.'],
] as const;


function KineticLine({ children }: { children: ReactNode }) {
  return (
    <span className="sotd-kinetic-line">
      <span className="sotd-kinetic-line__inner" data-sc-cue>{children}</span>{' '}
    </span>
  );
}

function ScrubCopy({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const words = children.trim().split(/\s+/);

  return (
    <p className={`${className ?? ''} sotd-reading`} data-sotd-reading data-sc-cue aria-label={children}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="sotd-reading__word" aria-hidden="true">{word}</span>
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </p>
  );
}


export default function PortfolioExperienceSOTD() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeCollegeIndex, setActiveCollegeIndex] = useState(0);
  const {
    contact,
    institutionalScreens,
    valliExperience,
    hashPrimeProject,
    skills,
    education,
    awardsAndCredentials,
  } = portfolioContent;
  const activeCollege = institutionalScreens[activeCollegeIndex];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const revealTargets = Array.from(root.querySelectorAll<HTMLElement>('[data-sotd-reveal]'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    const show = (element: HTMLElement) => {
      element.dataset.sotdRevealState = 'shown';
    };

    if (reducedMotion || saveData || !('IntersectionObserver' in window)) {
      revealTargets.forEach(show);
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        show(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      });
    }, {
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.06,
    });

    revealTargets.forEach((element) => {
      const bounds = element.getBoundingClientRect();
      if (bounds.top < window.innerHeight) show(element);
      else {
        element.dataset.sotdRevealState = 'pending';
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  const hashSlides = useMemo(
    () => [
      {
        src: '/images/case-hashprime-home.jpg',
        alt: 'Hash Prime public homepage',
        label: 'Homepage system',
        caption: 'The public front door: brand hierarchy, clear paths, and responsive structure.',
        href: 'https://www.hashprime.in/',
      },
      {
        src: '/images/case-hashprime-business.jpg',
        alt: 'Hash Prime multi-business public website page',
        label: 'Public business experience',
        caption: 'Verified live capture of the responsive multi-business experience.',
        href: 'https://www.hashprime.in/hash-prime-groups',
      },
      {
        src: '/images/case-hashprime-features.jpg',
        alt: 'Hash Prime public features page',
        label: 'Public feature system',
        caption: 'Verified live capture showing the project feature hierarchy.',
        href: 'https://www.hashprime.in/features',
      },
      {
        src: '/images/case-hashprime-portal.jpg',
        alt: 'Hash Prime public portal page',
        label: 'Portal experience',
        caption: 'A live public page from the same system, shaped to keep the route clear.',
        href: 'https://www.hashprime.in/',
      },
    ],
    [],
  );

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return undefined;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
      const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
      if (reducedMotion || saveData) return undefined;

      gsap.utils.toArray<HTMLElement>('[data-sotd-kinetic]', root).forEach((heading) => {
        const lines = heading.querySelectorAll<HTMLElement>('.sotd-kinetic-line__inner');
        if (!lines.length || heading.getBoundingClientRect().top < window.innerHeight) return;

        gsap.fromTo(lines, { yPercent: 110 }, {
          yPercent: 0,
          stagger: .07,
          duration: coarsePointer ? .46 : .61,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: heading, start: 'top 92%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-sotd-reading]', root).forEach((block) => {
        const words = block.querySelectorAll<HTMLElement>('.sotd-reading__word');
        if (!words.length || block.getBoundingClientRect().top < window.innerHeight) return;

        gsap.fromTo(words, { y: 7, opacity: .52 }, {
          y: 0,
          opacity: 1,
          stagger: .025,
          duration: .38,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: block, start: 'top 90%', once: true },
        });
      });

      const media = gsap.matchMedia();
      media.add('(min-width: 981px)', () => {

        const hashCarousel = root.querySelector<HTMLElement>('.sotd-hash__carousel');
        if (hashCarousel) {
          gsap.fromTo(hashCarousel, {
            scale: 0.96,
            clipPath: 'inset(8% 5% 8% 5%)',
          }, {
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: hashCarousel,
              start: 'top 90%',
              end: 'top 35%',
              scrub: 0.5,
            },
          });
        }
      });


      const workReceipt = root.querySelector<HTMLElement>('.sotd-work-receipt');
      if (workReceipt) {
        const receiptMetrics = gsap.utils.toArray<HTMLElement>('[data-receipt-metric]', workReceipt);
        const receiptLead = workReceipt.querySelector<HTMLElement>('[data-receipt-lead]');
        const receiptCopy = workReceipt.querySelector<HTMLElement>('[data-receipt-copy]');
        const receiptSweep = workReceipt.querySelector<HTMLElement>('[data-receipt-sweep]');
        const receiptMeta = [receiptLead, receiptCopy].filter((element): element is HTMLElement => Boolean(element));

        gsap.timeline({
          scrollTrigger: {
            trigger: workReceipt,
            start: 'top 94%',
            end: 'top 34%',
            scrub: 0.5,
          },
        })
          .fromTo(workReceipt, {
            clipPath: 'inset(0 0 100% 0)',
          }, {
            clipPath: 'inset(0 0 0% 0)',
            ease: 'expo.inOut',
            duration: 0.72,
          }, 0)
          .fromTo(receiptSweep, {
            scaleX: 0,
          }, {
            scaleX: 1,
            transformOrigin: 'left center',
            ease: 'power3.inOut',
            duration: 0.68,
          }, 0.08)
          .fromTo(receiptMetrics, {
            yPercent: (index) => index % 2 === 0 ? 42 : -42,
            rotate: (index) => index % 2 === 0 ? -1.2 : 1.2,
          }, {
            yPercent: 0,
            rotate: 0,
            stagger: 0.08,
            ease: 'expo.out',
            duration: 0.62,
          }, 0.16)
          .fromTo(receiptMeta, {
            x: -28,
          }, {
            x: 0,
            stagger: 0.12,
            ease: 'power3.out',
            duration: 0.5,
          }, 0.2);
      }


      let active = true;
      document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      }).catch(() => undefined);

      return () => {
        active = false;
        media.revert();
      };
    },
    { scope: rootRef },
  );

  return (
    <main className="sotd-site" id="main-content" ref={rootRef} tabIndex={-1}>
      <InteractionLayer />
      <a className="sotd-skip" href="#work">Skip to featured work</a>
      <PortfolioNav />

      <PortfolioOpening />

      <section id="proof" className="career-path" aria-labelledby="career-path-heading">
        <h2 id="career-path-heading" data-sotd-kinetic><KineticLine>How I got <em>here.</em></KineticLine></h2>
        <svg className="edition-career-path" viewBox="0 0 1000 145" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 2 139 C 296 128 663 63 998 4" pathLength="1" />
        </svg>
        <ol>
          <li><small>Academic work · AVS</small><h3>From learning to shipping</h3><p>While studying IT, I built websites for three colleges. At AVS Engineering College I built a PHP/MySQL CMS. At Sakthi Kailash, students could look up semester results on their phones.</p><a href="#work">Explore the college builds ↗</a></li>
          <li><small>November 2025 · Valli</small><h3>Inside hospital operations</h3><p>As a software technician, I built a task management app and performance tracking software for a team of 80+. My work also spans the hospital website, search visibility and event IT.</p><a href="#health">Explore the hospital work ↗</a></li>
          <li><small>2026 · Hash Prime</small><h3>From landing page to operations</h3><p>I designed the public site and built the Next.js and MongoDB application behind it, including two-factor authentication and admin workflows for verification and support.</p><a href="#hash">Explore the product build ↗</a></li>
        </ol>
        <div className="edition-career-collage" data-sotd-reveal aria-hidden="true">
          <Image src="/images/editorial/career-collage.jpg" alt="" fill sizes="94vw" />
        </div>
      </section>


      <section className="sotd-institutional" id="work" aria-labelledby="institutional-title" tabIndex={-1} data-sc-act="flow">
        <header className="sotd-work-masthead">
          <div className="sotd-work-masthead__meta">
            <span>Public web / no copy-paste energy</span>
            <strong>03 / LIVE BUILDS</strong>
          </div>
          <h2 id="institutional-title" data-sotd-kinetic><KineticLine>Three college websites.</KineticLine></h2>
          <ScrubCopy>I built and maintained three college websites while studying IT in Salem. Behind the homepages were publishing tools for staff and services students could use on a phone.</ScrubCopy>
        </header>

        <div className="edition-gallery" data-sotd-reveal>
          <figure className="edition-gallery__stage" id="college-preview" key={activeCollege.institution}>
            <a href={activeCollege.href} target="_blank" rel="noreferrer" aria-label={`Visit ${activeCollege.institution}`}>
              <Image src={activeCollege.src} alt={activeCollege.alt} fill sizes="(max-width: 800px) 94vw, 62vw" />
            </a>
            <figcaption aria-live="polite">
              <strong>{activeCollege.institution}</strong>
              <p>{activeCollege.contribution}</p>
              <a href={activeCollege.href} target="_blank" rel="noreferrer">Open the live site ↗</a>
            </figcaption>
          </figure>
          <div className="edition-gallery__controls" role="group" aria-label="Choose a college">
            {institutionalScreens.map((screen, index) => (
              <button key={screen.institution} type="button" aria-controls="college-preview"
                aria-pressed={activeCollegeIndex === index} onClick={() => setActiveCollegeIndex(index)}>
                <Image src={screen.src} width={104} height={64} alt="" />
                <span>{screen.institution}</span><ArrowUpRight aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        <footer className="sotd-work-receipt">
          <span data-receipt-lead>What actually moved</span>
          <strong aria-label="40% faster loads, 60% more mobile engagement, 30% stronger user experience">
            <span data-receipt-metric><b>40%</b><small>faster loads</small></span>
            <span data-receipt-metric><b>60%</b><small>more mobile engagement</small></span>
            <span data-receipt-metric><b>30%</b><small>stronger UX</small></span>
          </strong>
          <p data-receipt-copy>One person owning the build, the responsive logic, and the live hand-off. That is the receipt.</p>
          <i className="sotd-work-receipt__sweep" data-receipt-sweep aria-hidden="true" />
        </footer>
      </section>


      <section className="edition-health" id="health" aria-labelledby="health-title">
        <p className="edition-health__role">Software Technician · {valliExperience.period}</p>
        <h2 id="health-title" data-sotd-kinetic><KineticLine>Valli</KineticLine><KineticLine>Hospital</KineticLine></h2>
        <div className="edition-health__impact">
          <strong>80+</strong>
          <p>Employees supported by the staff task management and performance tracking software I built.</p>
        </div>
        <div className="edition-health__detail" data-sotd-reveal>
          <a href="https://www.vallihospital.in/" target="_blank" rel="noreferrer" aria-label="Open the Valli Hospital website">
            <Image src={valliExperience.visual.src ?? '/images/case-valli-home.jpg'} alt={valliExperience.visual.alt}
              width={1280} height={720} sizes="(max-width: 800px) 94vw, 42vw" />
          </a>
          <div>
            {HEALTH_STAGES.map(([title, copy]) => (
              <details className="edition-disclosure" name="valli-work" key={title}>
                <summary>{title}<ArrowUpRight aria-hidden="true" /></summary>
                <p>{copy}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sotd-hash" id="hash" aria-labelledby="hash-title" data-sc-act="flow">
        <header className="sotd-hash__heading">
          <div>
            <span>{hashPrimeProject.role}</span>
            <p>{hashPrimeProject.period}</p>
          </div>
          <h2 id="hash-title" data-sotd-kinetic><KineticLine>Hash Prime.</KineticLine><KineticLine>Brand to live build.</KineticLine></h2>
          <p className="sotd-section-summary" data-sc-cue>Brand, frontend, CMS, and launch handled as one connected product build.</p>
        </header>

        <div className="edition-hash-spread">
        <div className="sotd-hash__ownership" data-sotd-reveal>
          {HASH_OWNERSHIP.map(([title, copy]) => (
            <details className="edition-disclosure" name="hash-release" key={title} open={title === 'Application' || undefined}>
              <summary>{title}<ArrowUpRight aria-hidden="true" /></summary>
              <p>{copy}</p>
            </details>
          ))}
        </div>
        <div className="sotd-hash__carousel">
          <HashPrimeLaunchTheatre artifacts={hashSlides} />
        </div>
        </div>

        <div className="sotd-hash__deployment" data-sotd-reveal>
          <p>These captures show the public product. Behind it, the operations team uses a separate admin interface for content, verification and support.</p>
          <ol>
            <li><span>Domain</span><i /></li>
            <li><span>SSL</span><i /></li>
            <li><span>Encrypted hosting</span></li>
          </ol>
          <a href="https://www.hashprime.in/" target="_blank" rel="noreferrer" data-magnetic data-cursor="VISIT">
            Peep the live build <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="edition-systems" id="systems" aria-labelledby="systems-title">
        <h2 id="systems-title" data-sotd-kinetic><KineticLine>Campaigns</KineticLine><KineticLine>and tools.</KineticLine></h2>
        <div className="edition-campaign-art" aria-label="Selected ARISE 2026 campaign artwork">
          <figure>
            <Image src="/images/editorial/arise-registration.jpg" width={720} height={900} alt="ARISE 2026 registration poster" />
            <figcaption>Registration campaign</figcaption>
          </figure>
          <figure>
            <Image src="/images/editorial/arise-conference.jpg" width={720} height={900} alt="ARISE 2026 online conference poster" />
            <figcaption>Conference promotion</figcaption>
          </figure>
        </div>
        <div className="edition-systems__panels" data-sotd-reveal>
          {OPERATING_PANELS.map(([verb, title, copy]) => (
            <details className="edition-disclosure" name="operating-work" key={verb} open={verb === 'Automate' || undefined}>
              <summary>{verb}<ArrowUpRight aria-hidden="true" /></summary>
              <div className="edition-systems__body">
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="sotd-capabilities" id="capabilities" aria-labelledby="capabilities-title" data-sc-act="flow">
        <header className="sotd-capabilities__heading">
          <span>Capability stack / six modes / zero “not my job” replies</span>
          <h2 id="capabilities-title" data-sotd-kinetic><KineticLine>What I build with.</KineticLine></h2>
          <ScrubCopy>Different surfaces, same brain. If it touches the build, I can get in there and make it make sense.</ScrubCopy>
        </header>

        <div className="sotd-capability-stack">
          <CapabilityFlowStack groups={skills} />
        </div>
        <div className="edition-capability-tools" aria-label="Core tools">
          {CAPABILITY_LEDGER.map((tool) => <span key={tool}>{tool}</span>)}
        </div>
      </section>

      <section className="sotd-about" id="about" aria-labelledby="about-title" data-sc-act="flow">
        <div className="edition-about">
        <header className="edition-about__heading">
          <h2 id="about-title" data-sotd-kinetic><KineticLine><em>I stay after</em></KineticLine><KineticLine><em>launch.</em></KineticLine></h2>
          <p>I work across design, development and operations, including the updates and support that start once a site goes live.</p>
        </header>
        <div className="edition-about__topics" data-sotd-reveal>
          {OPERATING_STRENGTHS.map(([title, copy], index) => (
            <details className="edition-disclosure" key={title} name="about-topics" open={index === 0 || undefined}>
              <summary>{title}<ArrowUpRight aria-hidden="true" /></summary>
              <p>{copy}</p>
            </details>
          ))}
        </div>
        </div>

        <div className="sotd-about__records">
          <section className="sotd-about__education" aria-labelledby="education-title" data-sotd-reveal>
            <h3 id="education-title">Education / the origin story</h3>
            {education.map((entry) => (
              <article key={entry.institution}>
                <div><strong>{entry.qualification}</strong><span>{entry.institution}</span></div>
                <time>{entry.period}</time>
              </article>
            ))}
          </section>

          <section className="sotd-about__credentials" aria-labelledby="credentials-title" data-sotd-reveal>
            <h3 id="credentials-title">Credentials / more receipts</h3>
            {awardsAndCredentials.map((credential) => (
              <article key={`${credential.title}-${credential.issuer}`}>
                <span>{credential.type}</span>
                <div><strong>{credential.title}</strong><p>{credential.issuer}{credential.detail ? ` · ${credential.detail}` : ''}</p></div>
                <time>{credential.year}</time>
              </article>
            ))}
          </section>
        </div>
      </section>

      <section className="edition-contact" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title" data-sotd-kinetic><KineticLine>Have something</KineticLine><KineticLine>to build?</KineticLine></h2>
        <a className="edition-contact__email" href={`mailto:${contact.email}`}>{contact.email}</a>
        <a className="edition-contact__arrow" href={`mailto:${contact.email}`} aria-label={`Email ${contact.name}`}>
          <ArrowUpRight aria-hidden="true" />
        </a>
        <footer>
          <a href={contact.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={contact.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
          <span>{contact.location}</span>
        </footer>
      </section>

    </main>
  );
}
