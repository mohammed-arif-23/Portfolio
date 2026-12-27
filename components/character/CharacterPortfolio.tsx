'use client';

import Image from 'next/image';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Code2, HeartPulse, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { portfolioContent } from '@/lib/portfolio-content';
import AvatarStage from './AvatarStage';
import PostcardPress from './PostcardPress';
import { featured, stories, type StoryId } from './stories';
import './character.css';

const { contact } = portfolioContent;
const icons = { education: BookOpen, healthcare: HeartPulse, product: Code2 };

export default function CharacterPortfolio() {
  const [active, setActive] = useState<StoryId | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  function openStory(id: StoryId) {
    const focused = document.activeElement;
    opener.current = focused instanceof HTMLButtonElement
      ? focused
      : document.querySelector<HTMLButtonElement>(`[data-arif-story="${id}"]`);
    setActive(id);
  }

  useEffect(() => {
    const panel = dialog.current;
    if (!active || !panel || panel.open) return;
    panel.showModal();
    closeButton.current?.focus();
  }, [active]);

  function dismiss() {
    setActive(null);
    opener.current?.focus({ preventScroll: true });
  }

  const story = active ? stories[active] : null;

  return (
    <div className="arif-site" id="top">
      <a className="arif-skip" href="#main-content">Skip to content</a>
      <header className="arif-header arif-shell">
        <a className="arif-wordmark" href="#top" aria-label="Arif, home">
          <span aria-hidden="true">A<span>.</span></span> Arif
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="arif-resume" href="/t-mohammed-arif.pdf">Résumé <ArrowUpRight size={15} aria-hidden /></a>
      </header>
      <main id="main-content">
        <section className="arif-hero arif-shell" aria-labelledby="arif-title">
          <div className="arif-hero-copy">
            <p className="arif-eyebrow"><span />{contact.name} / Full-stack developer</p>
            <h1 id="arif-title">Software<br />with a <em>human</em><br />side.</h1>
            <p>From student result portals to hospital tools, I build web software for the people who rely on it.</p>
            <a className="arif-primary" href="#work">Explore my work <ArrowDown size={18} aria-hidden /></a>
          </div>
          <AvatarStage onStory={openStory} />
        </section>

        <section className="arif-work arif-shell" id="work" aria-labelledby="arif-work-title">
          <div className="arif-heading" id="proof">
            <p className="arif-eyebrow">Selected work</p>
            <h2 id="arif-work-title">Out in the <em>world.</em></h2>
            <p>Three builds, from education and healthcare to product operations.</p>
          </div>
          <div className="arif-work-grid">
            {featured.map(({ id, anchor, shortTitle }) => {
              const project = stories[id];
              const Icon = icons[id];
              return (
                <article className={`arif-project arif-project--${id}`} key={id} id={anchor}>
                  <button type="button" onClick={() => openStory(id)} aria-label={`Open ${shortTitle} case study`}>
                    <figure>
                      <Image src={project.image} alt={project.imageAlt} width={950} height={680} sizes="(max-width: 700px) 93vw, 31vw" />
                    </figure>
                    <div className="arif-project-caption">
                      <div>
                        <p className="arif-eyebrow"><Icon size={14} aria-hidden />{project.category}</p>
                        <h3>{shortTitle}</h3>
                      </div>
                      <span className="arif-project-arrow"><ArrowUpRight size={22} aria-hidden /></span>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
          <a href="/archive" className="arif-archive">Browse the full project archive <ArrowRight size={17} aria-hidden /></a>
        </section>

        <section className="arif-about arif-shell" id="about" aria-labelledby="arif-about-title">
          <div className="arif-heading">
            <p className="arif-eyebrow">About me</p>
            <h2 id="arif-about-title">I stay after <em>launch.</em></h2>
          </div>
          <div id="capabilities">
            <p>{stories.about.detail}</p>
            <ul aria-label="Areas of work">
              {stories.about.tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
            <a href="/t-mohammed-arif.pdf">Read my résumé <ArrowUpRight size={16} aria-hidden /></a>
          </div>
          <span id="systems" aria-hidden />
        </section>
      </main>

      <PostcardPress />

      <dialog ref={dialog} className="arif-dialog" onClose={dismiss} aria-labelledby="arif-story-title" data-lenis-prevent
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        {story && (
          <article className="arif-story">
            <button type="button" className="arif-story-close" ref={closeButton} onClick={() => dialog.current?.close()} aria-label="Close story"><X size={22} aria-hidden /></button>
            {story.image && (
              <Image className="arif-story-image" src={story.image} alt={story.imageAlt} width={840} height={460} sizes="(max-width: 640px) 94vw, 620px" />
            )}
            <div className="arif-story-body">
              <p className="arif-eyebrow">{story.category}</p>
              <h2 id="arif-story-title">{story.title}</h2>
              <p>{story.summary}</p>
              <p>{story.detail}</p>
              <ul aria-label="Skills used">{story.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
              <a className="arif-primary" href={story.href} onClick={() => dialog.current?.close()}>{story.action} <ArrowUpRight size={17} aria-hidden /></a>
            </div>
          </article>
        )}
      </dialog>
    </div>
  );
}
