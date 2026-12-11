import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GalleryLightbox({ images, index, onClose }) {
  const [current, setCurrent] = useState(index);

  const prev = useCallback(() => setCurrent((c) => (c - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setCurrent((c) => (c + 1) % images.length), [images.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; };
  }, [onClose, prev, next]);

  const img = images[current];

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[800] flex items-center justify-center bg-[rgba(4,4,4,0.94)] backdrop-blur-md p-4"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        data-testid="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer"
        onClick={onClose}
      >
        <button className="absolute top-5 right-5 text-[var(--cream)] p-2 hover:text-[var(--gold)] transition-colors"
          onClick={onClose} aria-label="Close lightbox" data-testid="lightbox-close-btn">
          <X size={28} />
        </button>

        <button className="absolute left-3 sm:left-8 text-[var(--cream)] p-3 hover:text-[var(--gold)] transition-colors"
          onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous image" data-testid="lightbox-prev-btn">
          <ChevronLeft size={34} />
        </button>

        <motion.figure
          key={current}
          className="max-w-4xl w-full"
          initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <img src={img.src} alt={img.alt} className="w-full max-h-[80vh] object-contain rounded-sm" data-testid="lightbox-image" />
          <figcaption className="text-center mt-4">
            <p className="text-[var(--cream)] font-light">{img.alt}</p>
            <p className="text-[11px] tracking-[0.3em] uppercase text-[var(--gold)] mt-1">
              {img.category} · {current + 1} / {images.length}
            </p>
          </figcaption>
        </motion.figure>

        <button className="absolute right-3 sm:right-8 text-[var(--cream)] p-3 hover:text-[var(--gold)] transition-colors"
          onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next image" data-testid="lightbox-next-btn">
          <ChevronRight size={34} />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
