import React from 'react';
import { MapPin, Phone, Clock, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, isConfigured } from '../../config/site-config';
import { Reveal, SectionHeading } from '../ui/Primitives';
import AppointmentForm from '../ui/AppointmentForm';

const waLink = (text) => `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* info column */}
          <div>
            <SectionHeading
              eyebrow="Visit Us"
              title="BOOK YOUR EXPERIENCE."
              description="Walk in, call, or send a WhatsApp request — our team will make sure you leave looking and feeling exceptional."
            />

            <div className="space-y-5 mt-10">
              <Reveal delay={0.1} className="flex items-start gap-4">
                <span className="glass w-11 h-11 rounded-full flex items-center justify-center shrink-0"><MapPin size={17} className="text-[var(--gold)]" /></span>
                <span data-testid="contact-address">
                  <span className="block text-[10px] tracking-[0.28em] uppercase text-[var(--muted)] mb-1">Address</span>
                  <span className="text-[var(--cream)] font-light">{SITE_CONFIG.address}</span>
                </span>
              </Reveal>

              <Reveal delay={0.16} className="flex items-start gap-4">
                <span className="glass w-11 h-11 rounded-full flex items-center justify-center shrink-0"><Phone size={17} className="text-[var(--gold)]" /></span>
                <span data-testid="contact-phone">
                  <span className="block text-[10px] tracking-[0.28em] uppercase text-[var(--muted)] mb-1">Phone & WhatsApp</span>
                  {isConfigured(SITE_CONFIG.phoneRaw) && (
                    <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="block text-[var(--cream)] font-light hover:text-[var(--gold)] transition-colors" data-testid="contact-call-link">
                      {SITE_CONFIG.phone} <span className="text-[var(--gold)] text-xs tracking-widest uppercase">· Call</span>
                    </a>
                  )}
                  {!isConfigured(SITE_CONFIG.phoneRaw) && <span className="text-[var(--cream)] font-light">{SITE_CONFIG.phone}</span>}
                  {isConfigured(SITE_CONFIG.whatsappNumber) && (
                    <a href={waLink('Hello Somnath Salon & Spa!')} target="_blank" rel="noopener noreferrer"
                      className="block text-[var(--cream)] font-light hover:text-[var(--gold)] transition-colors mt-1" data-testid="contact-whatsapp-link">
                      {SITE_CONFIG.phone} <span className="text-[var(--gold)] text-xs tracking-widest uppercase">· WhatsApp</span>
                    </a>
                  )}
                  {!isConfigured(SITE_CONFIG.whatsappNumber) && (
                    <span className="block text-[11px] text-[#6b6b6b] italic mt-1">WhatsApp number pending — the owner can add it in the site configuration.</span>
                  )}
                </span>
              </Reveal>

              <Reveal delay={0.22} className="flex items-start gap-4">
                <span className="glass w-11 h-11 rounded-full flex items-center justify-center shrink-0"><Clock size={17} className="text-[var(--gold)]" /></span>
                <span data-testid="contact-hours">
                  <span className="block text-[10px] tracking-[0.28em] uppercase text-[var(--muted)] mb-1">Opening Hours</span>
                  {SITE_CONFIG.hours.map((h) => (
                    <span key={h.days} className="block text-[var(--cream)] font-light">{h.days} · {h.time}</span>
                  ))}
                </span>
              </Reveal>

              {(isConfigured(SITE_CONFIG.instagram) || isConfigured(SITE_CONFIG.facebook)) && (
                <Reveal delay={0.28} className="flex items-center gap-3 pt-2" testid="contact-socials">
                  {isConfigured(SITE_CONFIG.instagram) && (
                    <a href={SITE_CONFIG.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                      data-testid="contact-instagram-link"
                      className="glass w-11 h-11 rounded-full flex items-center justify-center text-[var(--gold)] hover:bg-[rgba(198,164,107,0.15)] transition-colors">
                      <Instagram size={17} />
                    </a>
                  )}
                  {isConfigured(SITE_CONFIG.facebook) && (
                    <a href={SITE_CONFIG.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                      data-testid="contact-facebook-link"
                      className="glass w-11 h-11 rounded-full flex items-center justify-center text-[var(--gold)] hover:bg-[rgba(198,164,107,0.15)] transition-colors">
                      <Facebook size={17} />
                    </a>
                  )}
                </Reveal>
              )}
            </div>

            {/* map */}
            <Reveal delay={0.3} className="mt-10">
              {isConfigured(SITE_CONFIG.mapEmbedUrl) ? (
                <iframe
                  title="Somnath Salon & Spa location"
                  src={SITE_CONFIG.mapEmbedUrl}
                  className="w-full h-64 rounded-xl border border-[rgba(198,164,107,0.25)] grayscale-[0.4] contrast-110"
                  loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"
                  data-testid="contact-map"
                />
              ) : (
                <div className="glass rounded-xl h-64 flex flex-col items-center justify-center text-center px-6" data-testid="contact-map-placeholder">
                  <MapPin size={26} className="text-[var(--gold)]" />
                  <p className="text-[var(--cream)] font-light mt-3">Google Maps embed appears here</p>
                  <p className="text-[11px] text-[#6b6b6b] italic mt-1">The owner can paste the Maps embed URL in the site configuration.</p>
                </div>
              )}
            </Reveal>
          </div>

          {/* form column */}
          <Reveal delay={0.15}>
            <AppointmentForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
