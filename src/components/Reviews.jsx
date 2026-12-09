import { useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { guestReviews } from '../data/cafeData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sectionRef, isVisible] = useScrollReveal();

  const total = guestReviews.length;
  const activeReview = guestReviews[currentIndex];

  const showPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const showNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  return (
    <section id="reviews" className="section-band section-mocha">
      <div
        ref={sectionRef}
        className={`container container-narrow section-stack reveal-up${
          isVisible ? ' is-visible' : ''
        }`}
      >
        <div className="reviews-header">
          <div className="menu-header__titles">
            <span className="text-label-md eyebrow">
              Guest Notes · Illustrative Sample Testimonials
            </span>
            <h2 className="text-headline-lg">Words From Our Guests</h2>
          </div>

          <div className="reviews-controls">
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous testimonial"
              className="btn-icon btn-icon--sm btn-icon--surface"
            >
              <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next testimonial"
              className="btn-icon btn-icon--sm btn-icon--surface"
            >
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="review-card" aria-live="polite">
          <div key={activeReview.id} className="review-slide">
            <div
              className="review-stars"
              aria-label={`${activeReview.rating} out of 5 stars`}
            >
              {Array.from({ length: activeReview.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  size={16}
                  fill="currentColor"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ))}
            </div>

            <blockquote className="text-headline-sm review-quote">
              {activeReview.quote}
            </blockquote>

            <div className="review-footer">
              <span className="text-title-md review-author">
                {activeReview.author}
              </span>
              <span className="text-label-sm review-counter">
                Sample Review {currentIndex + 1} of {total}
              </span>
            </div>
          </div>

          <div className="review-dots" role="tablist" aria-label="Select testimonial">
            {guestReviews.map((review, idx) => (
              <button
                key={review.id}
                type="button"
                role="tab"
                aria-selected={idx === currentIndex}
                aria-label={`View sample review ${idx + 1} by ${review.author}`}
                onClick={() => setCurrentIndex(idx)}
                className={`review-dot${
                  idx === currentIndex ? ' review-dot--active' : ''
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
