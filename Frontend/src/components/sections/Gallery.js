import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { GALLERY_IMAGES } from '../../data/gallery';
import GalleryLightbox from '../ui/GalleryLightbox';
import { Reveal, SectionHeading } from '../ui/Primitives';

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="gallery" className="relative py-24 sm:py-32" data-testid="gallery-section">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Gallery"
          title="MOMENTS OF TRANSFORMATION."
          description="A glimpse inside the salon — transformations, treatments and the spaces where they happen."
          align="center"
        />

        <div className="masonry mt-14">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.button
              key={img.id}
              data-testid={`gallery-item-${i}`}
              className="relative block w-full overflow-hidden rounded-sm group text-left border border-[rgba(198,164,107,0.12)]"
              onClick={() => setOpenIndex(i)}
              aria-label={`Open image: ${img.alt}`}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={img.src} alt={img.alt} loading="lazy"
                className="w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[rgba(8,8,8,0.8)] via-transparent to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-500" />
              <div className="absolute bottom-0 inset-x-0 p-4 flex items-end justify-between translate-y-1 opacity-90 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span>
                  <span className="block text-[9px] tracking-[0.3em] uppercase text-[var(--gold)]">{img.category}</span>
                  <span className="block text-sm text-[var(--cream)] font-light mt-1">{img.alt}</span>
                </span>
                <Expand size={16} className="text-[var(--gold)] shrink-0" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {openIndex !== null && (
        <GalleryLightbox images={GALLERY_IMAGES} index={openIndex} onClose={() => setOpenIndex(null)} />
      )}
    </section>
  );
}
