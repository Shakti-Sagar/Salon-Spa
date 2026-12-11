import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function ReviewCard({ review, onOpen, index }) {
  return (
    <motion.button
      data-testid={`review-card-${index}`}
      onClick={() => onOpen(review)}
      className="glass glass-sheen rounded-xl p-6 text-left w-full flex flex-col hover:border-[var(--gold)] transition-colors duration-500"
      style={{ transformPerspective: 800 }}
      whileHover={{ y: -6, rotateX: 2, rotateY: -1.5 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
    >
      <div className="flex items-center gap-1" aria-label={`${review.rating} star rating`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={14} className={i < review.rating ? 'fill-[#C6A46B] text-[#C6A46B]' : 'text-[#3a3a3a]'} />
        ))}
      </div>
      <p className="font-display italic text-lg text-[var(--cream)]/90 mt-4 leading-relaxed flex-1">
        &ldquo;{review.short}&rdquo;
      </p>
      <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[rgba(198,164,107,0.15)]">
        <span className="w-10 h-10 rounded-full border border-[rgba(198,164,107,0.4)] flex items-center justify-center text-[var(--gold)] font-display text-sm">
          {review.initials}
        </span>
        <span className="flex-1">
          <span className="block text-sm text-[var(--cream)] font-medium">{review.name}</span>
          <span className="block text-[11px] text-[var(--muted)] tracking-wide">{review.date}</span>
        </span>
        <span className="text-[10px] tracking-[0.22em] uppercase text-[var(--gold)]">Read full</span>
      </div>
    </motion.button>
  );
}
