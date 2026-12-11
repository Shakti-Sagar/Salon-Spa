import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.76, 0, 0.24, 1];
const EASE_OUT = [0.22, 1, 0.36, 1];

const Particles = ({ count }) => {
  const dots = useMemo(
    () => Array.from({ length: count }, () => ({
      left: Math.random() * 100,
      top: 25 + Math.random() * 70,
      size: 2 + Math.random() * 3.5,
      dur: 9 + Math.random() * 10,
      delay: Math.random() * 8,
    })), [count]
  );
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {dots.map((d, i) => (
        <span
          key={i}
          style={{
            position: 'absolute', left: `${d.left}%`, top: `${d.top}%`,
            width: d.size, height: d.size, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(198,164,107,0.95), rgba(198,164,107,0))',
            animation: `particle-float ${d.dur}s linear infinite`, animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

const KineticWord = ({ text, baseDelay, stagger = 0.085, reduce }) => (
  <span style={{ display: 'inline-block' }}>
    {text.split('').map((ch, i) => (
      <span key={i} className="slice-mask">
        <motion.span
          className="slice-inner metallic metallic-anim"
          initial={reduce ? false : { y: '115%', rotateX: -55, opacity: 0 }}
          animate={{ y: '0%', rotateX: 0, opacity: 1 }}
          transition={{ delay: baseDelay + i * stagger, duration: 1.05, ease: EASE_OUT }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      </span>
    ))}
  </span>
);

const Scissors = () => (
  <svg viewBox="0 0 100 100" className="w-20 h-20 sm:w-28 sm:h-28" fill="none" stroke="#C6A46B" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <circle cx="30" cy="72" r="10" /><circle cx="70" cy="72" r="10" />
    <path d="M36 64 L62 16 M64 64 L38 16" /><circle cx="50" cy="40" r="3" fill="#C6A46B" stroke="none" />
  </svg>
);

const Comb = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16 sm:w-24 sm:h-24" fill="none" stroke="#C6A46B" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M15 34 H85 V44 H15 Z" />
    <path d="M23 44 V74 M35 44 V68 M47 44 V76 M59 44 V68 M71 44 V74 M83 44 V70" />
  </svg>
);

export default function IntroScreen({ onExit }) {
  const reduce = useReducedMotion();
  const [leaving, setLeaving] = useState(null);
  const lite = useMemo(
    () => window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4, []
  );

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const finish = (mode) => {
    if (leaving) return;
    setLeaving(mode);
    setTimeout(onExit, reduce ? 250 : mode === 'full' ? 1650 : 450);
  };

  const s = lite ? { eyebrow: 0.35, word: 0.6, stagger: 0.05, sub: 1.35, tag: 1.9, cta: 2.3 }
                 : { eyebrow: 0.5, word: 0.95, stagger: 0.085, sub: 2.1, tag: 2.8, cta: 3.3 };

  const exitAnim = leaving === 'full'
    ? {
        scale: [1, 1.07, 1.22], rotateY: [0, 0, 15], rotateX: [0, 0, 4],
        x: ['0%', '0%', '60%'], opacity: [1, 1, 0],
        transition: { duration: 1.65, times: [0, 0.35, 1], ease: EASE },
      }
    : leaving === 'quick'
      ? { opacity: 0, scale: 0.985, transition: { duration: 0.42, ease: 'easeOut' } }
      : {};

  return (
    <div className="fixed inset-0 z-[1000] bg-[#080808] overflow-hidden" style={{ perspective: '1500px' }} data-testid="intro-screen">
      <motion.div
        className="absolute inset-0"
        style={{ transformStyle: 'preserve-3d' }}
        initial={reduce ? false : { opacity: 1 }}
        animate={exitAnim}
      >
        {/* ambient cinematic lighting */}
        <motion.div
          aria-hidden="true" className="absolute inset-0 pointer-events-none"
          initial={reduce ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.6, ease: 'easeOut' }}
          style={{ background: 'radial-gradient(ellipse 62% 46% at 50% 36%, rgba(198,164,107,0.16), transparent 72%)' }}
        />
        <motion.div
          aria-hidden="true" className="absolute inset-0 pointer-events-none"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 2.2 }}
          style={{ background: 'radial-gradient(ellipse 70% 30% at 50% 110%, rgba(198,164,107,0.08), transparent 70%)' }}
        />
        {/* deep vignette */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 55%, rgba(0,0,0,0.75))' }} />

        {!reduce && <Particles count={lite ? 10 : 22} />}

        {/* floating salon tools */}
        {!reduce && (
          <>
            <motion.div aria-hidden="true" className="absolute left-[8%] top-[22%] opacity-40 tool-float"
              initial={false} animate={{ opacity: 0.4 }} transition={{ delay: s.tag, duration: 1.2 }}>
              <Scissors />
            </motion.div>
            <motion.div aria-hidden="true" className="absolute right-[9%] bottom-[24%] opacity-35 tool-float-2"
              initial={false} animate={{ opacity: 0.35 }} transition={{ delay: s.tag + 0.3, duration: 1.2 }}>
              <Comb />
            </motion.div>
            <motion.div aria-hidden="true" className="absolute right-[14%] top-[18%] opacity-25 tool-float-2"
              initial={false} animate={{ opacity: 0.25 }} transition={{ delay: s.tag + 0.5, duration: 1.2 }}>
              <Scissors />
            </motion.div>
          </>
        )}

        {/* content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.p
            className="eyebrow"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }} transition={{ delay: s.eyebrow, duration: 0.9, ease: EASE_OUT }}
          >
            Luxury Grooming Atelier
          </motion.p>

          <h1 className="h-intro font-display font-semibold mt-5 relative" aria-label="SOMNATH">
            <KineticWord text="SOMNATH" baseDelay={s.word} stagger={s.stagger} reduce={reduce} />
            {/* light sweep across the word */}
            {!reduce && (
              <motion.span
                aria-hidden="true" className="absolute inset-y-0 left-0 w-1/3 pointer-events-none"
                style={{ background: 'linear-gradient(100deg, transparent, rgba(255,244,214,0.28), transparent)', mixBlendMode: 'screen' }}
                initial={{ x: '-120%', opacity: 0 }}
                animate={leaving ? {} : { x: [' -120%', '380%'], opacity: [0, 1, 1, 0] }}
                transition={{ delay: s.sub + 0.2, duration: 1.8, ease: 'easeInOut', repeat: Infinity, repeatDelay: 4.5, times: [0, 0.15, 0.85, 1] }}
              />
            )}
          </h1>

          <motion.p
            className="font-body text-[var(--gold)] mt-5 text-sm sm:text-lg uppercase"
            initial={reduce ? false : { opacity: 0, letterSpacing: '0.18em', y: 12 }}
            animate={{ opacity: 1, letterSpacing: '0.55em', y: 0 }}
            transition={{ delay: s.sub, duration: 1.1, ease: EASE_OUT }}
          >
            SALON & SPA
          </motion.p>

          <motion.div
            aria-hidden="true" className="h-px w-24 mt-6"
            style={{ background: 'linear-gradient(90deg, transparent, #C6A46B, transparent)' }}
            initial={reduce ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }} transition={{ delay: s.tag, duration: 1, ease: EASE_OUT }}
          />

          <motion.p
            className="font-display italic text-lg sm:text-2xl text-[var(--muted)] mt-6"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }} transition={{ delay: s.tag + 0.2, duration: 1, ease: EASE_OUT }}
          >
            &ldquo;Where Style Meets Excellence.&rdquo;
          </motion.p>

          <motion.div
            className="mt-12 flex flex-col items-center gap-4"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }} transition={{ delay: s.cta, duration: 0.9, ease: EASE_OUT }}
          >
            <button className="btn-gold" data-testid="intro-explore-btn" onClick={() => finish('full')}>
              Explore Experience
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
            <p className="text-[11px] tracking-[0.25em] uppercase text-[#6b6b6b] font-body">Appointments open on WhatsApp</p>
          </motion.div>
        </div>

        {/* skip intro */}
        <motion.button
          className="absolute top-6 right-6 sm:top-8 sm:right-10 z-20 text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[var(--muted)] hover:text-[var(--gold)] transition-colors font-body"
          data-testid="intro-skip-btn"
          onClick={() => finish('quick')}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: leaving ? 0 : 1 }} transition={{ delay: s.eyebrow + 0.4, duration: 0.8 }}
        >
          Skip Intro
        </motion.button>
      </motion.div>
    </div>
  );
}
