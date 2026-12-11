import React from 'react';
import { SITE_CONFIG } from '../../config/site-config';
import { Reveal, SectionHeading } from '../ui/Primitives';
import { Instagram, Facebook } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="relative py-16 sm:py-24 lg:py-32" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* image composition */}
        <Reveal className="relative">
          <div className="relative" data-testid="about-image-frame">
            <div aria-hidden="true" className="absolute -inset-3 border border-[rgba(198,164,107,0.35)] translate-x-4 translate-y-4 rounded-sm" />
            <div className="relative overflow-hidden rounded-sm group">
              <img src={SITE_CONFIG.aboutImage} alt={SITE_CONFIG.aboutImageAlt} loading="lazy"
                className="w-full h-[clamp(18rem,75vw,26.25rem)] sm:h-[520px] object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[rgba(8,8,8,0.65)] via-transparent to-[rgba(8,8,8,0.2)]" />
            </div>
            <div className="absolute -bottom-6 -right-2 sm:right-6 glass px-6 py-4 rounded-sm">
              <p className="font-display italic text-[var(--gold)] text-lg">Est. Somnath</p>
              <p className="text-[10px] tracking-[0.35em] uppercase text-[var(--muted)] mt-1">Grooming Atelier</p>
            </div>
          </div>
        </Reveal>

        {/* copy */}
        <div className="min-w-0">
          <SectionHeading
            eyebrow="About the Brand"
            title="MORE THAN A SALON. AN EXPERIENCE."
          />
          <Reveal delay={0.25}>
            <p className="mt-6 text-[var(--muted)] font-light leading-relaxed">
              At Somnath Salon & Spa, personal grooming is treated as a craft. Every haircut is measured,
              every beard sculpted and every treatment delivered with an obsessive attention to detail —
              in an atmosphere designed for complete comfort.
            </p>
          </Reveal>
          <Reveal delay={0.35}>
            <p className="mt-4 text-[var(--muted)] font-light leading-relaxed">
              Our professional stylists combine time-honoured technique with contemporary style, using quality
              products and uncompromising hygiene. From a quick refresh to a full spa ritual, each visit is
              tailored to you — because great style never happens by accident.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 mt-5" data-testid="about-stats">
            {SITE_CONFIG.stats.map((s, i) => (
              <Reveal key={s.label} delay={0.15 + i * 0.08} className="glass rounded-sm px-5 py-2">
                <p className="font-display text-3xl text-[var(--gold)]">{s.value}</p>
                <p className="text-[11px] tracking-[0.22em] uppercase text-[var(--muted)] mt-1.5">{s.label}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.55}>
            <div className="grid w-full max-w-md grid-cols-2 gap-3 mt-7">
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 px-3 sm:px-5 border border-[rgba(198,164,107,0.4)] text-[var(--gold)] rounded-sm hover:bg-[var(--gold)] hover:text-black transition-all duration-300"
              >
                <Instagram size={17} className="shrink-0" />
                <span className="text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.18em] uppercase font-medium">
                  Instagram
                </span>
              </a>

              <a
                href={SITE_CONFIG.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 px-3 sm:px-5 border border-[rgba(198,164,107,0.4)] text-[var(--gold)] rounded-sm hover:bg-[var(--gold)] hover:text-black transition-all duration-300"
              >
                <Facebook size={17} className="shrink-0" />
                <span className="text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.18em] uppercase font-medium">
                  Facebook
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
