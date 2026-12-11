import React from 'react';
import { MapPin, Phone, Instagram, Facebook } from 'lucide-react';
import { Logo } from '../ui/Primitives';
import { SITE_CONFIG, isConfigured } from '../../config/site-config';
import { scrollToSection, scrollTop } from '../../utils/scroll';

const QUICK = ['Home', 'About', 'Services', 'Pricing', 'Gallery', 'Reviews', 'Contact'];

export default function Footer({ onReplayIntro }) {
  return (
    <footer className="relative bg-[#060606] border-t border-[rgba(198,164,107,0.15)]" data-testid="footer">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo small />
          <p className="text-[var(--muted)] text-sm font-light leading-relaxed mt-5">
            Where style meets excellence. Premium grooming, restorative spa care and personalised attention — crafted for every guest who sits in our chair.
          </p>
          <div className="flex gap-3 mt-5">
            {isConfigured(SITE_CONFIG.instagram) && (
              <a href={SITE_CONFIG.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" data-testid="footer-instagram-link"
                className="glass w-10 h-10 rounded-full flex items-center justify-center text-[var(--gold)] hover:bg-[rgba(198,164,107,0.15)] transition-colors"><Instagram size={16} /></a>
            )}
            {isConfigured(SITE_CONFIG.facebook) && (
              <a href={SITE_CONFIG.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" data-testid="footer-facebook-link"
                className="glass w-10 h-10 rounded-full flex items-center justify-center text-[var(--gold)] hover:bg-[rgba(198,164,107,0.15)] transition-colors"><Facebook size={16} /></a>
            )}
            {isConfigured(SITE_CONFIG.whatsappNumber) && (
              <a href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" data-testid="footer-whatsapp-link"
                className="glass w-10 h-10 rounded-full flex items-center justify-center text-[var(--gold)] hover:bg-[rgba(198,164,107,0.15)] transition-colors"><Phone size={16} /></a>
            )}
          </div>
        </div>

        <nav aria-label="Footer quick navigation">
          <h4 className="text-[11px] tracking-[0.32em] uppercase text-[var(--gold)]">Quick Links</h4>
          <ul className="mt-5 space-y-2.5">
            {QUICK.map((l) => (
              <li key={l}>
                <button onClick={() => scrollToSection(l.toLowerCase())} data-testid={`footer-link-${l.toLowerCase()}`}
                  className="text-[var(--muted)] text-sm font-light hover:text-[var(--gold)] hover:pl-1.5 transition-all duration-300">
                  {l}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h4 className="text-[11px] tracking-[0.32em] uppercase text-[var(--gold)]">Services</h4>
          <ul className="mt-5 space-y-2.5">
            {['Haircut Services', 'Beard Services', 'Spa & Skincare', 'Grooming Packages'].map((s) => (
              <li key={s}>
                <button onClick={() => scrollToSection('services')} data-testid={`footer-service-${s.toLowerCase().replace(/[^a-z]+/g, '-')}`}
                  className="text-[var(--muted)] text-sm font-light hover:text-[var(--gold)] hover:pl-1.5 transition-all duration-300">
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] tracking-[0.32em] uppercase text-[var(--gold)]">Contact</h4>
          <ul className="mt-5 space-y-3 text-[var(--muted)] text-sm font-light">
            <li className="flex items-start gap-2.5"><MapPin size={15} className="text-[var(--gold)] shrink-0 mt-0.5" />{SITE_CONFIG.address}</li>
            <li className="flex items-center gap-2.5"><Phone size={15} className="text-[var(--gold)] shrink-0" />{SITE_CONFIG.phone}</li>
            {SITE_CONFIG.hours.map((h) => (
              <li key={h.days} className="text-xs">{h.days} · {h.time}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[rgba(198,164,107,0.12)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--muted)] tracking-wide text-center sm:text-left">© 2026 Somnath Salon & Spa. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <button onClick={onReplayIntro} data-testid="footer-replay-intro-btn"
              className="text-[10px] tracking-[0.3em] uppercase text-[var(--muted)] hover:text-[var(--gold)] transition-colors">
              Replay Intro
            </button>
            <button onClick={scrollTop} data-testid="footer-back-to-top-btn"
              className="glass w-10 h-10 rounded-full flex items-center justify-center text-[var(--gold)] hover:bg-[rgba(198,164,107,0.15)] transition-colors"
              aria-label="Back to top">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
