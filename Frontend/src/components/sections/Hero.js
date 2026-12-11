import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site-config';
import { scrollToSection } from '../../utils/scroll';

const LINES = ['YOUR STYLE.', 'YOUR IDENTITY.', 'OUR EXPERTISE.'];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1.16]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] flex items-center overflow-hidden" data-testid="hero-section">
      {/* parallax backdrop */}
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        <img src={SITE_CONFIG.heroImage} alt="Barber crafting a precision haircut at Somnath Salon & Spa"
          className="w-full h-full object-cover" fetchPriority="high" />
      </motion.div>
      {/* cinematic overlays */}
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(8,8,8,0.82) 0%, rgba(8,8,8,0.45) 45%, rgba(8,8,8,0.95) 100%)' }} />
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 25% 55%, transparent 30%, rgba(8,8,8,0.6) 100%)' }} />

      <motion.div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-28 pb-20" style={{ opacity: fade }}>
        <motion.p className="eyebrow"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.8 }}>
          Somnath Salon & Spa
        </motion.p>

        <h1 className="h-display font-display font-semibold mt-6 max-w-4xl">
          {LINES.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-1">
              <motion.span
                className={`block ${i === 2 ? 'metallic metallic-anim' : 'text-[var(--cream)]'}`}
                initial={{ y: '112%' }} animate={{ y: '0%' }}
                transition={{ delay: 0.7 + i * 0.18, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p className="mt-7 max-w-xl text-[var(--muted)] font-light leading-relaxed text-base sm:text-lg"
          initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45, duration: 0.9 }}>
          Experience professional grooming, exceptional care and a touch of luxury at Somnath Salon & Spa.
        </motion.p>

        <motion.div className="mt-10 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.9 }}>
          <button className="btn-gold" data-testid="hero-explore-services-btn" onClick={() => scrollToSection('services')}>
            Explore Services <ArrowRight size={15} />
          </button>
          <button className="btn-ghost" data-testid="hero-book-btn" onClick={() => scrollToSection('contact')}>
            Book Appointment
          </button>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.div aria-hidden="true" className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 1 }}>
        <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--muted)]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[var(--gold)] to-transparent" />
      </motion.div>
    </section>
  );
}
