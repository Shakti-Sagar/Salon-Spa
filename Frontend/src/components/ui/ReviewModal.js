import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star } from 'lucide-react';

export default function ReviewModal({ review, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[800] flex items-center justify-center bg-[rgba(4,4,4,0.9)] backdrop-blur-md p-4"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose} role="dialog" aria-modal="true" aria-label="Customer review"
        data-testid="review-modal"
      >
        <motion.div
          className="glass rounded-xl max-w-lg w-full p-8 relative"
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="absolute top-4 right-4 text-[var(--muted)] hover:text-[var(--gold)] transition-colors p-1"
            onClick={onClose} aria-label="Close review" data-testid="review-modal-close-btn">
            <X size={22} />
          </button>

          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} className={i < review.rating ? 'fill-[#C6A46B] text-[#C6A46B]' : 'text-[#3a3a3a]'} />
            ))}
          </div>

          <p className="font-display italic text-xl text-[var(--cream)]/95 leading-relaxed mt-5" data-testid="review-modal-text">
            &ldquo;{review.full}&rdquo;
          </p>

          <div className="flex items-center gap-3 mt-7 pt-5 border-t border-[rgba(198,164,107,0.2)]">
            <span className="w-11 h-11 rounded-full border border-[rgba(198,164,107,0.4)] flex items-center justify-center text-[var(--gold)] font-display">
              {review.initials}
            </span>
            <span>
              <span className="block text-[var(--cream)] font-medium">{review.name}</span>
              <span className="block text-[11px] text-[var(--muted)] tracking-wide">{review.date} · Sample review</span>
            </span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
