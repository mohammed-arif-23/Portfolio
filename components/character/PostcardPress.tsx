'use client';

import { useState } from 'react';
import { ArrowUpRight, Code2, FileText, Mail, Printer } from 'lucide-react';
import { contact } from '@/lib/portfolio-content';

const cards = [
  { label: 'Email', icon: Mail, title: 'Let’s build something.', line: 'Tell me what you’re working on.', href: `mailto:${contact.email}`, action: 'Write to Arif' },
  { label: 'GitHub', icon: Code2, title: 'See how it’s built.', line: 'Browse my public repos and experiments.', href: contact.githubUrl, action: 'Open GitHub' },
  { label: 'Résumé', icon: FileText, title: 'Take my résumé.', line: 'My experience, projects, and skills in one PDF.', href: '/t-mohammed-arif.pdf', action: 'Open résumé' },
];

export default function PostcardPress() {
  const [selection, setSelection] = useState(0);
  const [printed, setPrinted] = useState<number | null>(null);
  const [revision, setRevision] = useState(0);
  const card = printed === null ? null : cards[printed];
  const Stamp = card?.icon ?? Mail;

  return (
    <footer className="arif-footer" id="contact" aria-labelledby="arif-contact-title">
      <div className="arif-shell">
        <div className="arif-footer-content">
          <div>
            <p className="arif-eyebrow">Contact</p>
            <h2 id="arif-contact-title">Let’s make<br /><em>something.</em></h2>
            <a className="arif-email" href={`mailto:${contact.email}`}>{contact.email} <ArrowUpRight size={19} aria-hidden /></a>
          </div>
          <section className="arif-press" aria-labelledby="arif-press-title">
            <div className="arif-press-head">
              <h3 id="arif-press-title">Postcard press</h3>
              <span aria-hidden="true"><Printer size={20} /></span>
            </div>
            <div className="arif-press-window" aria-live="polite">
              {card ? (
                <div className="arif-postcard arif-postcard--printed" key={revision}>
                  <span className="arif-card-stamp" aria-hidden="true"><Stamp size={23} /></span>
                  <strong>{card.title}</strong>
                  <p>{card.line}</p>
                  <a href={card.href}>{card.action} <ArrowUpRight size={15} aria-hidden /></a>
                </div>
              ) : (
                <div className="arif-postcard">
                  <span className="arif-card-stamp" aria-hidden="true"><Stamp size={23} /></span>
                  <strong>Send a little hello.</strong>
                  <p>Pick a stamp, then print a card.</p>
                </div>
              )}
            </div>
            <div className="arif-press-controls">
              <div role="group" aria-label="Postcard stamp">
                {cards.map((option, index) => (
                  <button key={option.label} type="button" aria-pressed={selection === index} onClick={() => setSelection(index)}>{option.label}</button>
                ))}
              </div>
              <button type="button" className="arif-print" onClick={() => { setPrinted(selection); setRevision((value) => value + 1); }}>
                Print card <ArrowUpRight size={16} aria-hidden />
              </button>
            </div>
          </section>
        </div>
        <div className="arif-footer-links">
          <a href={contact.githubUrl}>GitHub <ArrowUpRight size={14} aria-hidden /></a>
          <a href={contact.linkedinUrl}>LinkedIn <ArrowUpRight size={14} aria-hidden /></a>
          <a href="/t-mohammed-arif.pdf">Résumé <ArrowUpRight size={14} aria-hidden /></a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
