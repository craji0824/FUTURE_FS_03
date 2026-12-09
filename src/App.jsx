import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery, { ImageLightbox } from './components/Gallery';
import SpecialOffers from './components/SpecialOffers';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import { galleryItems, navItems } from './data/cafeData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [galleryIndex, setGalleryIndex] = useState(null);
  const [menuPreviewItem, setMenuPreviewItem] = useState(null);
  const [isLightboxClosing, setIsLightboxClosing] = useState(false);
  const [offerChoice, setOfferChoice] = useState('');
  const [reservation, setReservation] = useState(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!('IntersectionObserver' in window) || elements.length === 0) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openMenuPreview = (item) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsLightboxClosing(false);
    setGalleryIndex(null);
    setMenuPreviewItem(item);
  };

  const openGalleryLightbox = (idx) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsLightboxClosing(false);
    setMenuPreviewItem(null);
    setGalleryIndex(idx);
  };

  const closeLightbox = () => {
    if (isLightboxClosing) return;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {
      setGalleryIndex(null);
      setMenuPreviewItem(null);
      setIsLightboxClosing(false);
      return;
    }

    setIsLightboxClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setGalleryIndex(null);
      setMenuPreviewItem(null);
      setIsLightboxClosing(false);
      closeTimerRef.current = null;
    }, 240);
  };

  const handleSelectOffer = (offer) => {
    setOfferChoice(`${offer.title} (${offer.price})`);
    setReservation(null);
  };

  return (
    <div className="app-shell">
      <Navbar activeSection={activeSection} />

      <main className="main-content">
        <Hero />
        <About />
        <Menu onInspectImage={openMenuPreview} />
        <Gallery onOpenGalleryIndex={openGalleryLightbox} />
        <SpecialOffers onSelectOffer={handleSelectOffer} />
        <Reviews />
        <Contact
          offerChoice={offerChoice}
          onOfferChoiceChange={setOfferChoice}
          reservation={reservation}
          onReservationChange={setReservation}
        />
      </main>

      <Footer />
      <BackToTop />

      <ImageLightbox
        items={galleryItems}
        activeIndex={galleryIndex}
        singleItem={menuPreviewItem}
        isClosing={isLightboxClosing}
        onClose={closeLightbox}
        onNavigate={(nextIdx) => setGalleryIndex(nextIdx)}
      />
    </div>
  );
}
