import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowUpRight } from 'lucide-react';
import { scrollToSection } from '../../utils/scroll';

export default function ServiceCard({ service, index }) {
  const book = () => {
    window.dispatchEvent(new CustomEvent('sss:book-service', { detail: service.name }));
    scrollToSection('contact');
  };

  return (
    <motion.article
      data-testid={`service-card-${service.id}`}
      className="glass glass-sheen rounded-xl overflow-hidden group flex flex-col h-full"
      style={{ transformPerspective: 900 }}
      whileHover={{ y: -8, rotateX: 2.5, rotateY: -2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="relative h-44 overflow-hidden">
        <img src={service.image} alt={service.name} loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[rgba(8,8,8,0.85)] via-[rgba(8,8,8,0.25)] to-transparent" />
        <span className="absolute top-3 left-3 glass rounded-full px-3 py-1 text-[9px] tracking-[0.25em] uppercase text-[var(--gold)]">
          {service.category.replace('haircut', 'Haircut').replace('beard', 'Beard').replace('spa', 'Spa & Skincare').replace('additional', 'Signature')}
        </span>
        <span className="absolute bottom-3 right-4 font-display text-2xl metallic metallic-anim font-semibold">{service.price}</span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-xl text-[var(--cream)]">{service.name}</h3>
        <p className="text-[var(--muted)] text-sm font-light mt-2 leading-relaxed flex-1">{service.description}</p>
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-[rgba(198,164,107,0.15)]">
          <span className="flex items-center gap-2 text-xs text-[var(--muted)] tracking-wide">
            <Clock size={13} className="text-[var(--gold)]" /> {service.duration}
          </span>
          <button
            onClick={book}
            data-testid={`service-book-btn-${service.id}`}
            className="flex items-center gap-1.5 text-[11px] tracking-[0.22em] uppercase text-[var(--gold)] hover:text-[var(--cream)] transition-colors font-medium"
          >
            Book Now <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
