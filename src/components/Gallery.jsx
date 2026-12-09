import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react';
import { galleryItems } from '../data/cafeData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useScrollLock } from '../hooks/useScrollLock';

export function ImageLightbox({
  items,
  activeIndex,
  singleItem,
  isClosing,
  onClose,
  onNavigate,
}) {
  const isOpen = Boolean(singleItem || (activeIndex !== null && items[activeIndex]));
  const current = singleItem || (activeIndex !== null ? items[activeIndex] : null);
  const canNavigate = !singleItem && items.length > 1;

  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (canNavigate && event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      } else if (canNavigate && event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, canNavigate, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !current) return null;

  return (
    <div
      className={`lightbox${isClosing ? ' lightbox--closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox__dialog">
        <div className="lightbox__topbar">
          <div>
            <span className="text-label-sm eyebrow">{current.category}</span>
            <h3 className="text-title-lg" style={{ color: 'var(--color-warm-cream)' }}>
              {current.title}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close image viewer"
            onClick={onClose}
            className="btn-icon btn-icon--sm btn-icon--surface"
          >
            <X size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="lightbox__image-wrap">
          <img
            key={current.image}
            src={current.image}
            alt={current.alt}
            className="lightbox__img"
          />

          {canNavigate && (
            <>
              <button
                type="button"
                aria-label="Previous gallery image"
                onClick={() =>
                  onNavigate((activeIndex - 1 + items.length) % items.length)
                }
                className="lightbox__nav-btn lightbox__nav-btn--prev"
              >
                <ArrowLeft size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next gallery image"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                className="lightbox__nav-btn lightbox__nav-btn--next"
              >
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="lightbox__footer">
          <p className="text-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            {current.caption}
          </p>
          {canNavigate && (
            <span className="text-label-sm tabular-nums" style={{ color: 'var(--color-primary)', flexShrink: 0 }}>
              {activeIndex + 1} / {items.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Gallery({ onOpenGalleryIndex }) {
  const [headerRef, headerVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal();

  return (
    <section id="gallery" className="section-band section-mocha">
      <div className="container section-stack">
        <div
          ref={headerRef}
          className={`menu-header reveal-up${headerVisible ? ' is-visible' : ''}`}
        >
          <div className="menu-header__titles">
            <span className="text-label-md eyebrow">Inside The Roastery</span>
            <h2 className="text-headline-lg">Café Moments &amp; Craft</h2>
          </div>
          <p className="text-body-sm menu-header__sub">
            Select any photograph to inspect the espresso bar, laminated
            pastries, and warm dining room up close.
          </p>
        </div>

        <div
          ref={gridRef}
          className={`gallery-grid reveal-up${gridVisible ? ' is-visible' : ''}`}
        >
          {galleryItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenGalleryIndex(idx)}
              aria-label={`Inspect ${item.title}`}
              className={`gallery-item gallery-item--${item.layout}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="gallery-item__img"
              />
              <div className="gallery-item__overlay">
                <div className="gallery-item__meta">
                  <span className="text-label-sm gallery-item__tag">
                    {item.category}
                  </span>
                  <span className="text-title-md gallery-item__caption">
                    {item.title}
                  </span>
                </div>
                <span className="gallery-item__expand" aria-hidden="true">
                  <Maximize2 size={16} strokeWidth={1.75} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
