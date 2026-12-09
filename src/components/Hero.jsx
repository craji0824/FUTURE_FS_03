import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { heroData } from '../data/cafeData';
import { scrollToSection as smoothScrollToSection } from '../utils/smoothScroll';

export default function Hero() {
  const imgRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return undefined;

    let ticking = false;
    const updateParallax = () => {
      const offset = Math.min(window.scrollY * 0.15, 80);
      img.style.transform = `scale(1.05) translateY(${offset}px)`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (event, id) => {
    event.preventDefault();
    smoothScrollToSection(id);
  };

  return (
    <section id="home" className="hero">
      <div className="hero__media">
        <img
          ref={imgRef}
          src={heroData.image}
          alt={heroData.imageAlt}
          className="hero__img"
          fetchPriority="high"
        />
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="container hero__content-wrap">
        <div className="hero__content">
          <span className="text-label-md eyebrow">{heroData.eyebrow}</span>
          <h1 className="text-display-lg">{heroData.title}</h1>
          <p className="text-body-lg hero__lead">{heroData.subtitle}</p>
          <div className="hero__actions">
            <a
              href="#menu"
              onClick={(e) => scrollToSection(e, 'menu')}
              className="btn btn-primary"
            >
              Explore Our Menu
            </a>
            <a
              href="#about"
              onClick={(e) => scrollToSection(e, 'about')}
              className="btn btn-secondary"
            >
              Discover Our Story
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        onClick={(e) => scrollToSection(e, 'about')}
        aria-label="Scroll to About section"
        className="hero__scroll"
      >
        <span className="text-label-sm">Scroll</span>
        <ChevronDown
          size={20}
          strokeWidth={1.75}
          className="hero__scroll-icon"
          aria-hidden="true"
        />
      </a>
    </section>
  );
}
