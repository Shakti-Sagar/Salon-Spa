import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SAMPLE_REVIEWS } from '../../data/reviews';
import ReviewCard from '../ui/ReviewCard';
import ReviewModal from '../ui/ReviewModal';
import { Reveal, SectionHeading } from '../ui/Primitives';
import { SITE_CONFIG, isConfigured } from '../../config/site-config';

export default function Reviews() {
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState(null);
  const visible = showAll ? SAMPLE_REVIEWS : SAMPLE_REVIEWS.slice(0, 3);

  return (
    <section id="reviews" className="relative py-24 sm:py-32 bg-[#0a0a0a] border-y border-[rgba(198,164,107,0.1)]" data-testid="reviews-section">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Client Stories"
          title="WORDS FROM OUR CHAIRS."
          description="Sample reviews are shown during development — genuine customer feedback will replace them soon."
          align="center"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {visible.map((r, i) => (
            <ReviewCard key={r.id} review={r} index={i} onOpen={setActive} />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-12">
          <button className="btn-ghost" data-testid="view-all-reviews-btn" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Show Fewer' : 'View All Reviews'}
          </button>
          <a
            className="btn-gold" data-testid="write-review-link"
            href={isConfigured(SITE_CONFIG.googleReviewUrl) ? SITE_CONFIG.googleReviewUrl : 'https://www.google.com/maps'}
            target="_blank" rel="noopener noreferrer"
          >
            Write a Review
          </a>
        </div>
        {!isConfigured(SITE_CONFIG.googleReviewUrl) && (
          <Reveal delay={0.2}>
            <p className="text-[11px] text-[#6b6b6b] italic mt-4 text-center">
              The owner can point &ldquo;Write a Review&rdquo; to the salon's Google review link in the site configuration.
            </p>
          </Reveal>
        )}
      </div>

      <AnimatePresence>
        {active && <ReviewModal review={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}
