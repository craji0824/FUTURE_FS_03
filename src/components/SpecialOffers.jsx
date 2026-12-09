import { ArrowRight } from 'lucide-react';
import { specialOffers } from '../data/cafeData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { scrollToSection } from '../utils/smoothScroll';

export default function SpecialOffers({ onSelectOffer }) {
  const [headerRef, headerVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal();

  const handleOfferClick = (event, offer) => {
    event.preventDefault();
    onSelectOffer?.(offer);
    scrollToSection('contact');
  };

  return (
    <section id="offers" className="section-band section-surface">
      <div className="container section-stack">
        <div
          ref={headerRef}
          className={`menu-header__titles reveal-up${
            headerVisible ? ' is-visible' : ''
          }`}
        >
          <span className="text-label-md eyebrow">Seasonal Pairings</span>
          <h2 className="text-headline-lg">Special Offers</h2>
        </div>

        <div
          ref={gridRef}
          className={`offers-grid reveal-up${gridVisible ? ' is-visible' : ''}`}
        >
          {specialOffers.map((offer) => (
            <article key={offer.id} className="offer-card">
              <div className="offer-card__content">
                <header className="offer-card__header">
                  <span className="text-label-md eyebrow">{offer.schedule}</span>
                  <h3 className="text-headline-sm offer-card__title">
                    {offer.title}
                  </h3>
                </header>
                <p className="text-body-md offer-card__desc">
                  {offer.description}
                </p>
              </div>

              <footer className="offer-card__footer">
                <span className="text-title-lg offer-card__price tabular-nums">
                  {offer.price}
                </span>
                <a
                  href="#contact"
                  onClick={(e) => handleOfferClick(e, offer)}
                  className="text-label-lg offer-card__cta"
                >
                  <span>{offer.ctaLabel}</span>
                  <ArrowRight
                    size={16}
                    strokeWidth={1.75}
                    className="offer-card__cta-arrow"
                    aria-hidden="true"
                  />
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
