import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { scrollToTopSmooth } from '../utils/smoothScroll';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={scrollToTopSmooth}
      aria-label="Back to top"
      className={`back-to-top${visible ? ' back-to-top--visible' : ''}`}
    >
      <ArrowUp size={18} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
