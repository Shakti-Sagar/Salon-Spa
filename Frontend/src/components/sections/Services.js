import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES, SERVICE_CATEGORIES } from '../../data/services';
import ServiceCard from '../ui/ServiceCard';
import { Reveal, SectionHeading } from '../ui/Primitives';

export default function Services() {
  const [cat, setCat] = useState('all');
  const list = cat === 'all' ? SERVICES : SERVICES.filter((s) => s.category === cat);

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-[#0a0a0a] border-y border-[rgba(198,164,107,0.1)]" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <SectionHeading
            eyebrow="Services & Pricing"
            title="CRAFTED FOR EVERY DETAIL."
            description="From precision haircuts to restorative spa rituals — each service is delivered with premium products and unhurried care."
          />
          {/* filters */}
          <Reveal delay={0.2} className="flex flex-wrap gap-2.5" testid="service-filters">
            {SERVICE_CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                data-testid={`service-filter-${c.id}`}
                aria-pressed={cat === c.id}
                className={`px-4 py-2 rounded-full text-[10px] sm:text-[11px] tracking-[0.2em] uppercase border transition-all duration-400 ${
                  cat === c.id
                    ? 'bg-[var(--gold)] text-[#080808] border-[var(--gold)] font-semibold'
                    : 'text-[var(--muted)] border-[rgba(198,164,107,0.25)] hover:border-[var(--gold)] hover:text-[var(--gold)]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </Reveal>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={cat}
            id="pricing"
            data-testid="pricing-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-14 scroll-mt-28"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {list.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        <Reveal delay={0.2}>
          <p className="text-[11px] text-[#6b6b6b] italic mt-10 text-center">
            Sample prices & durations shown for demonstration — the business owner can update them in the services configuration.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
