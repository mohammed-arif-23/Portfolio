import { Fragment } from 'react';

export type GalleryImage = { label: string; src: string; alt: string };
export type ProjectKind = 'campus' | 'hospital' | 'platform';

function CampusPrint() {
  return (
    <>
      <g fill="none" stroke="#dbeabc" strokeWidth="1" opacity=".52">
        {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${-270 + i * 66} 480 600 92`} />)}
        {[163, 180, 205, 237, 285, 348, 430].map(y => <path key={y} d={`M0 ${y}H800`} />)}
      </g>
      <g transform="translate(128 150) rotate(-10 230 115)">
        <path d="M-14 20 489 -4 489 238 -14 267Z" fill="#172e26" />
        <path d="M-3 16 487 -8 487 225 -3 250Z" fill="#f5dfae" stroke="#172e26" strokeWidth="2" />
        <path d="M-10 -2 481 -25 481 211 -10 237Z" fill="#d2e6a8" stroke="#172e26" strokeWidth="2" />
        <path d="M5 15 462 -7M5 22 462 0M5 29 462 7" stroke="#507054" />
      </g>
      <g transform="translate(157 69) rotate(4 235 133)">
        <rect x="6" y="10" width="495" height="300" rx="4" fill="#172e26" />
        <rect width="495" height="300" rx="4" fill="#f6f2d8" stroke="#172e26" strokeWidth="2.5" />
        <g fill="#46684f">{[15,25,35].map(x => <circle key={x} cx={x} cy="11" r="2.7" />)}</g>
        <image href="/images/project-thumb-sswc.png" x="7" y="22" width="481" height="270" preserveAspectRatio="xMidYMin slice" />
      </g>
    </>
  );
}

function HospitalPrint() {
  return (
    <>
      <g stroke="#f3caac" fill="none" opacity=".68">
        {Array.from({ length: 15 }, (_, i) => <ellipse key={i} cx="450" cy="385" rx={230+i*10} ry={44+i*7} transform="rotate(-15 450 385)" />)}
      </g>
      <g transform="translate(270 40) rotate(10 125 160)">
        <rect x="10" y="10" width="257" height="325" fill="#4d2926" />
        <rect width="257" height="325" fill="#fff1dc" stroke="#59352f" strokeWidth="2" />
        <image href="/images/editorial/arise-registration.jpg" x="8" y="8" width="241" height="309" preserveAspectRatio="xMidYMid meet" />
      </g>
      <g transform="translate(161 45) rotate(-10 132 169)">
        <rect x="6" y="8" width="264" height="335" fill="#412723" />
        <rect width="264" height="335" fill="#fff8eb" stroke="#59352f" strokeWidth="2" />
        <image href="/images/editorial/arise-conference.jpg" x="8" y="8" width="248" height="319" preserveAspectRatio="xMidYMid meet" />
      </g>
      <g transform="translate(409 269) rotate(-9)">
        <path d="M0 0h184v22a9 9 0 0 0 0 18v22H0V40a9 9 0 0 0 0-18Z" fill="#ffe9b2" stroke="#5f342e" strokeWidth="2" />
        <path d="M143 4v54" stroke="#5f342e" strokeDasharray="3 4" />
        <text x="14" y="25" fill="#512d27" fontSize="10" fontFamily="monospace" letterSpacing="1.5">REGISTRATION</text>
        <text x="13" y="47" fill="#512d27" fontSize="19" fontFamily="serif" fontStyle="italic">Confirmed</text>
        <path d="m153 30 5 5 12-12" fill="none" stroke="#512d27" strokeWidth="2.5" />
      </g>
    </>
  );
}

function PlatformPrint() {
  return (
    <>
      <g fill="none" stroke="#d1bff0" opacity=".42">
        {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-300+i*49} 454l490-390m-355 390 490-390`} />)}
      </g>
      <g transform="translate(124 100) skewY(-5)">
        <path d="M-18 81 19 45h519v223l-37 33H-18Z" fill="#4d3f65" stroke="#eadff1" strokeWidth="2" />
        <path d="M-1 61 31 28h519v225l-32 30H-1Z" fill="#a391b7" stroke="#382d4c" strokeWidth="2" />
        <rect x="18" y="36" width="502" height="237" fill="#eee3ed" stroke="#382d4c" strokeWidth="2" />
        <path d="M35 20 59 0h495v246l-24 19H35Z" fill="#b9a4cb" stroke="#382d4c" strokeWidth="2" />
        <rect x="35" y="20" width="495" height="245" fill="#211d29" stroke="#eaddf0" strokeWidth="2" />
        <path d="M36 36h492" stroke="#aba0b5" />
        {[49,59,69].map(x => <circle key={x} cx={x} cy="28" r="2" fill="#e6b14e" />)}
        <image href="/images/case-hashprime-home.jpg" x="42" y="42" width="481" height="214" preserveAspectRatio="xMidYMin slice" />
      </g>
    </>
  );
}

function ProjectPrint({ kind }: { kind: ProjectKind }) {
  return (
    <svg viewBox="0 0 800 440" className="case-print" aria-hidden="true">
      {kind === 'campus' ? <CampusPrint /> : kind === 'hospital' ? <HospitalPrint /> : <PlatformPrint />}
    </svg>
  );
}

export default function ProjectGallery({ kind, title, images }: { kind: ProjectKind; title: string; images: GalleryImage[] }) {
  const views = [{ label: 'Overview', src: '', alt: '' }, ...images];
  return (
    <fieldset className="case-gallery">
      <legend className="sr-only">{title} gallery</legend>
      <div className="case-gallery__stage">
        {views.map((view, i) => (
          <Fragment key={view.label}>
            <input className="case-radio" type="radio" name={kind + '-gallery'} id={kind + '-view-' + i} defaultChecked={i === 0} value={i} />
            <div className="case-gallery__frame">
              {i === 0 ? <ProjectPrint kind={kind} /> : <img src={view.src} alt={view.alt} loading="lazy" width="1280" height="720" />}
            </div>
          </Fragment>
        ))}
      </div>
      <div className="case-gallery__views">
        {views.map((view, i) => <label key={view.label} htmlFor={kind + '-view-' + i}>{view.label}</label>)}
      </div>
    </fieldset>
  );
}
