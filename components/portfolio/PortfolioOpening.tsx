'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ArrowRight, FileText } from 'lucide-react';
import styles from './PortfolioOpening.module.css';

const PORTRAIT = '/images/arif-transparent.webp';
const MIN_COUNT_TIME = 560;
const ASSET_TIMEOUT = 1100;

export default function PortfolioOpening() {
  const [loaderVisible, setLoaderVisible] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLElement>(null);
  const meterRef = useRef<HTMLSpanElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const finish = () => {
      document.documentElement.classList.add('sc-ready');
      setLoaderVisible(false);
    };
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const linkedChapter = window.location.hash && window.location.hash !== '#top';
    if (preference.matches || saveData || linkedChapter || window.scrollY > 72 || document.documentElement.classList.contains('sc-ready')) {
      finish();
      return;
    }

    const paper = paperRef.current;
    const curtain = curtainRef.current;
    const count = countRef.current;
    const meter = meterRef.current;
    const disc = discRef.current;
    const portrait = portraitRef.current;
    const caption = captionRef.current;
    const actions = actionsRef.current;
    if (!paper || !curtain || !count || !meter || !disc || !portrait || !caption || !actions) {
      finish();
      return;
    }

    const progress = { value: 0 };
    const setMeter = gsap.quickSetter(meter, 'scaleX');
    const drawCount = () => {
      const value = String(Math.round(progress.value));
      if (count.textContent !== value) count.textContent = value;
      setMeter(progress.value / 100);
    };

    gsap.set(disc, { clipPath: 'inset(100% 0 0 0)' });
    gsap.set(portrait, { clipPath: 'inset(100% 0 0 0)', y: 14 });
    gsap.set([caption, actions], { autoAlpha: 0, y: 10 });
    const countUp = gsap.to(progress, { value: 86, duration: .72, ease: 'power2.out', onUpdate: drawCount });

    const release = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' }, onComplete: finish });
    release
      .to(progress, { value: 100, duration: .17, ease: 'power2.out', onUpdate: drawCount }, 0)
      .to(paper, { yPercent: -101, duration: .57, ease: 'power3.inOut' }, .23)
      .to(curtain, { yPercent: -101, duration: .51, ease: 'power3.inOut' }, .41)
      .to(disc, { clipPath: 'inset(0% 0 0 0)', duration: .55 }, .48)
      .to(portrait, { clipPath: 'inset(0% 0 0 0)', y: 0, duration: .52 }, .56)
      .to(caption, { autoAlpha: 1, y: 0, duration: .37 }, .63)
      .to(actions, { autoAlpha: 1, y: 0, duration: .38 }, .7)
      .set([disc, portrait, caption, actions], { clearProps: 'clipPath,transform,opacity,visibility' });

    let disposed = false;
    let minimumTimer: number | undefined;
    let maximumTimer: number | undefined;
    const minimum = new Promise<void>((resolve) => { minimumTimer = window.setTimeout(resolve, MIN_COUNT_TIME); });
    const maximum = new Promise<void>((resolve) => { maximumTimer = window.setTimeout(resolve, ASSET_TIMEOUT); });
    const portraitReady = portrait.decode().catch(() => undefined);
    const fontsReady = document.fonts.ready.catch(() => undefined);

    Promise.race([Promise.all([minimum, portraitReady, fontsReady]), maximum]).then(() => {
      if (disposed) return;
      window.clearTimeout(maximumTimer);
      countUp.kill();
      release.play();
    });

    const onMotionPreference = () => {
      if (!preference.matches || disposed) return;
      disposed = true;
      countUp.kill();
      release.totalProgress(1).pause();
    };
    preference.addEventListener('change', onMotionPreference);

    return () => {
      disposed = true;
      window.clearTimeout(minimumTimer);
      window.clearTimeout(maximumTimer);
      preference.removeEventListener('change', onMotionPreference);
    };
  }, { scope: stageRef });

  return (
    <div ref={stageRef}>
      <noscript><style>{'[data-portfolio-intro-loader]{display:none!important}'}</style></noscript>
      {loaderVisible && (
        <div className={styles.loader} data-portfolio-intro-loader role="status">
          <span className="sotd-sr-only">Loading portfolio</span>
          <div className={styles.curtain} ref={curtainRef} aria-hidden="true" />
          <div className={styles.paper} ref={paperRef} aria-hidden="true">
            <span className={styles.loaderIdentity}>T Mohammed Arif</span>
            <div className={styles.count}><b ref={countRef}>0</b><span>%</span></div>
            <div className={styles.meter}><span ref={meterRef} /></div>
          </div>
        </div>
      )}

      <section className={styles.hero} id="top" aria-labelledby="sotd-hero-title" data-sc-act="flow">
        <h1 className={styles.name} id="sotd-hero-title"><span>T Mohammed</span> <span>Arif</span></h1>
        <div className={styles.caption} ref={captionRef}>
          <p>Full-stack developer · Salem</p>
          <span>College websites, hospital software, and product launches.</span>
        </div>

        <div className={styles.art}>
          <div className={styles.disc} ref={discRef} aria-hidden="true" />
          <Image ref={portraitRef} src={PORTRAIT} alt="T Mohammed Arif" fill preload sizes="(max-width: 700px) 90vw, 52vw" />
        </div>

        <div className={styles.actions} ref={actionsRef}>
          <a className={styles.workLink} href="#work">Explore my work <ArrowRight aria-hidden="true" /></a>
          <a className={styles.resumeLink} href="/t-mohammed-arif.pdf" target="_blank" rel="noreferrer">
            <FileText aria-hidden="true" /> Résumé
          </a>
        </div>
      </section>
    </div>
  );
}
