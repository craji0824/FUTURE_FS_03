import { ArrowRight } from 'lucide-react';
import { aboutData } from '../data/cafeData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { scrollToSection } from '../utils/smoothScroll';

export default function About() {
  const [mediaRef, mediaVisible] = useScrollReveal();
  const [copyRef, copyVisible] = useScrollReveal();

  const handleScrollToMenu = (event) => {
    event.preventDefault();
    scrollToSection('menu');
  };

  return (
    <section id="about" className="section-band section-mocha">
      <div className="container about-grid">
        <div
          ref={mediaRef}
          className={`about-media reveal-up${mediaVisible ? ' is-visible' : ''}`}
        >
          <div className="about-frame">
            <img
              src={aboutData.image}
              alt={aboutData.imageAlt}
              loading="lazy"
              className="about-img"
            />
          </div>
        </div>

        <div
          ref={copyRef}
          className={`about-copy reveal-up${copyVisible ? ' is-visible' : ''}`}
        >
          <span className="text-label-md eyebrow">{aboutData.eyebrow}</span>
          <h2 className="text-display-md">{aboutData.title}</h2>
          <div className="hairline-divider" aria-hidden="true" />
          {aboutData.paragraphs.map((paragraph, idx) => (
            <p key={idx} className="text-body-md about-body">
              {paragraph}
            </p>
          ))}
          <div style={{ paddingTop: '8px' }}>
            <a
              href="#menu"
              onClick={handleScrollToMenu}
              className="btn btn-secondary"
            >
              <span>Our Story</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
