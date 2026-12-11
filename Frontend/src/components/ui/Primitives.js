import React from 'react';

export const Logo = ({ small = false }) => (
  <span className="flex items-center gap-3 select-none" data-testid="brand-logo">
    <img src={`${process.env.PUBLIC_URL}/logo.svg`} alt="Somnath Salon & Spa logo" className={small ? 'w-9 h-9' : 'w-11 h-11'} />
    <span className="leading-none">
      <span className="font-display text-xl sm:text-2xl tracking-[0.22em] text-[var(--cream)]">SOMNATH</span>
      <span className="block text-[9px] sm:text-[10px] tracking-[0.42em] text-[var(--gold)] mt-1 font-body">SALON & SPA</span>
    </span>
  </span>
);

export const Reveal = ({ children, delay = 0, y = 30, className = '', testid }) => (
  <motion.div
    data-testid={testid}
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

import { motion } from 'framer-motion';

export const SectionHeading = ({ eyebrow, title, description, align = 'left' }) => (
  <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
    <Reveal>
      <span className={`eyebrow ${align === 'center' ? 'justify-center' : ''}`}>{eyebrow}</span>
    </Reveal>
    <Reveal delay={0.1}>
      <h2 className="h-section font-display font-medium mt-4 text-[var(--cream)]">{title}</h2>
    </Reveal>
    {description && (
      <Reveal delay={0.2}>
        <p className="mt-5 text-[var(--muted)] font-body font-light leading-relaxed">{description}</p>
      </Reveal>
    )}
  </div>
);
