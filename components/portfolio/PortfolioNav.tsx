'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { sound } from '@/lib/sound';
import styles from './PortfolioNav.module.css';

const CHAPTERS = [
  { id: 'proof', label: 'Career', title: ['Career'] },
  { id: 'work', label: 'College work', title: ['College', 'work'] },
  { id: 'health', label: 'Valli Hospital', title: ['Valli', 'Hospital'] },
  { id: 'hash', label: 'Hash Prime', title: ['Hash', 'Prime'] },
  { id: 'systems', label: 'Campaigns & tools', title: ['Campaigns', '& tools'] },
  { id: 'capabilities', label: 'Capabilities', title: ['Capabilities'] },
  { id: 'about', label: 'About', title: ['About'] },
  { id: 'contact', label: 'Contact', title: ['Contact'] },
] as const;

type ChapterId = 'top' | (typeof CHAPTERS)[number]['id'];

const enterEase = [0.23, 1, 0.32, 1] as const;
const exitEase = [0.55, 0, 1, 0.45] as const;

export default function PortfolioNav() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<ChapterId>('top');
  const [hoveredId, setHoveredId] = useState<ChapterId | null>(null);
  const [focusedId, setFocusedId] = useState<ChapterId | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const destinationRef = useRef<ChapterId | null>(null);
  const reducedMotion = useReducedMotion();

  const previewId = hoveredId ?? focusedId ?? activeId;
  const preview = CHAPTERS.find(({ id }) => id === previewId) ?? CHAPTERS[0];
  const docked = activeId !== 'top';

  useEffect(() => sound.subscribe(setSoundEnabled), []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const sections = ['top', ...CHAPTERS.map(({ id }) => id)].map((id) => document.getElementById(id));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setActiveId(visible.target.id as ChapterId);
    }, { rootMargin: '-34% 0px -60% 0px' });

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  function showMenu() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    dialog.scrollTop = 0;
    setOpen(true);
    closeRef.current?.focus({ preventScroll: true });
    sound.playClick(950);
  }

  function hideMenu() {
    setOpen(false);
    sound.playClick(650);
    if (reducedMotion) dialogRef.current?.close();
  }

  function selectChapter(event: MouseEvent<HTMLAnchorElement>, id: ChapterId) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    destinationRef.current = id;
    hideMenu();
  }

  function completeClose() {
    setOpen(false);
    setHoveredId(null);
    setFocusedId(null);
    const destination = destinationRef.current;
    destinationRef.current = null;
    const section = destination ? document.getElementById(destination) : null;

    if (!section) {
      triggerRef.current?.focus({ preventScroll: true });
      return;
    }

    if (!section.hasAttribute('tabindex')) section.tabIndex = -1;
    section.focus({ preventScroll: true });
    window.history.replaceState(null, '', `#${destination}`);
    section.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
  }

  return (
    <>
      <button
        type="button"
        ref={triggerRef}
        className={styles.trigger}
        data-docked={docked}
        aria-label="Open portfolio menu"
        aria-expanded={open}
        aria-controls="portfolio-menu"
        onClick={showMenu}
      >
        {docked ? <span className={styles.triggerBrand}>T Mohammed Arif</span> : <span className={styles.triggerIndex} aria-hidden="true">01</span>}
        <Menu aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        id="portfolio-menu"
        aria-label="Portfolio navigation"
        data-lenis-prevent
        onCancel={(event) => {
          event.preventDefault();
          hideMenu();
        }}
        onClose={completeClose}
      >
        <motion.div
          className={styles.surface}
          initial="closed"
          animate={open ? 'open' : 'closed'}
          variants={{
            open: {
              clipPath: 'inset(0% 0% 0% 0%)',
              transition: { duration: reducedMotion ? 0 : 0.45, ease: enterEase },
            },
            closed: {
              clipPath: 'inset(100% 0% 0% 0%)',
              transition: { duration: reducedMotion ? 0 : 0.3, ease: exitEase },
            },
          }}
          onAnimationComplete={(state) => {
            if (state === 'closed' && !open && dialogRef.current?.open) dialogRef.current.close();
          }}
        >
          <div className={styles.sheets} aria-hidden="true">
            {[0, 1, 2].map((sheet) => (
              <motion.span key={sheet} className={styles.sheet} variants={{
                open: { y: '0%', transition: { duration: reducedMotion ? 0 : 0.51, delay: reducedMotion ? 0 : sheet * 0.055, ease: enterEase } },
                closed: { y: reducedMotion ? '0%' : '36%', transition: { duration: reducedMotion ? 0 : 0.28, ease: exitEase } },
              }} />
            ))}
          </div>

          <div className={styles.content}>
            <a className={styles.identity} href="#top" onClick={(event) => selectChapter(event, 'top')}>
              <strong>T Mohammed Arif</strong>
              <em aria-hidden="true"> / Developer Portfolio</em>
            </a>
            <button ref={closeRef} type="button" className={styles.close} onClick={hideMenu}>
              Close
            </button>

            <nav className={styles.chapters} aria-label="Portfolio chapters">
              <ul>
                {CHAPTERS.map(({ id, label }, index) => (
                  <li key={id}>
                    <motion.a
                      href={`#${id}`}
                      aria-current={activeId === id ? 'location' : undefined}
                      data-previewed={preview.id === id}
                      onPointerEnter={(event) => {
                        if (event.pointerType === 'mouse') setHoveredId(id);
                      }}
                      onPointerLeave={() => setHoveredId(null)}
                      onFocus={() => setFocusedId(id)}
                      onBlur={() => setFocusedId(null)}
                      onClick={(event) => selectChapter(event, id)}
                      variants={{
                        open: {
                          y: 0,
                          opacity: 1,
                          transition: { duration: reducedMotion ? 0 : 0.37, delay: reducedMotion ? 0 : 0.08 + index * 0.034, ease: enterEase },
                        },
                        closed: {
                          y: reducedMotion ? 0 : 20,
                          opacity: 0,
                          transition: { duration: reducedMotion ? 0 : 0.16, ease: exitEase },
                        },
                      }}
                    >
                      {label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={styles.preview} aria-hidden="true">
              <AnimatePresence initial={false} mode="wait">
                <motion.p
                  key={preview.id}
                  data-chapter={preview.id}
                  initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reducedMotion ? 0 : -10 }}
                  transition={{ duration: reducedMotion ? 0 : 0.18, ease: enterEase }}
                >
                  {preview.title.map((line) => <span key={line}>{line}</span>)}
                </motion.p>
              </AnimatePresence>
            </div>

            <button
              className={styles.sound}
              type="button"
              aria-label="Sound effects"
              aria-pressed={soundEnabled}
              title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              onClick={() => sound.toggle()}
            >
              {soundEnabled ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
            </button>
          </div>
        </motion.div>
      </dialog>
    </>
  );
}
