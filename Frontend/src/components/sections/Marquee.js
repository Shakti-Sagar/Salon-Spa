import React from 'react';
import { motion } from 'framer-motion';

const ITEMS = ['Haircuts', 'Beard Styling', 'Spa & Skincare', 'Hair Colour', 'Grooming Rituals', 'Expert Care'];

export default function Marquee() {
  return (
    <div className="relative py-7 border-y border-[rgba(198,164,107,0.15)] bg-[#0a0a0a] overflow-hidden" aria-label="Our services">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center shrink-0" aria-hidden={copy === 1}>
            {ITEMS.map((item, i) => (
              <React.Fragment key={i}>
                <span className="font-display text-xl sm:text-3xl tracking-[0.14em] text-[var(--cream)]/85 px-8 whitespace-nowrap">{item.toUpperCase()}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="3" y="3" width="6" height="6" transform="rotate(45 6 6)" fill="#C6A46B" /></svg>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
      <motion.div aria-hidden="true" className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, #080808 0%, transparent 12%, transparent 88%, #080808 100%)' }} />
    </div>
  );
}
