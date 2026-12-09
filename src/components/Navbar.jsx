import { useEffect, useRef, useState } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { navItems } from '../data/cafeData';
import { siteConfig } from '../config/siteConfig';
import { useScrollLock } from '../hooks/useScrollLock';
import { scrollToSection } from '../utils/smoothScroll';

export default function Navbar({ activeSection }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeBtnRef = useRef(null);
  const openBtnRef = useRef(null);

  useScrollLock(drawerOpen);

  useEffect(() => {
    if (drawerOpen) {
      closeBtnRef.current?.focus();
    }
  }, [drawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        openBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    const wasOpen = drawerOpen;
    setDrawerOpen(false);

    if (wasOpen) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => scrollToSection(sectionId));
      });
    } else {
      scrollToSection(sectionId);
    }
  };

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="brand-wordmark text-title-lg"
          >
            {siteConfig.brandName}
          </a>

          <nav aria-label="Primary navigation" className="desktop-nav">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`nav-link text-label-md${
                  activeSection === item.id ? ' nav-link--active' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            ref={openBtnRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            onClick={() => setDrawerOpen(true)}
            className="btn-icon mobile-menu-trigger"
          >
            <MenuIcon size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
        className={`mobile-drawer${drawerOpen ? ' mobile-drawer--open' : ''}`}
      >
        <div
          className="mobile-drawer__backdrop"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
        <aside className="mobile-drawer__panel">
          <div>
            <div className="mobile-drawer__header">
              <span className="brand-wordmark text-title-md">
                {siteConfig.brandName}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setDrawerOpen(false);
                  openBtnRef.current?.focus();
                }}
                className="btn-icon btn-icon--sm"
              >
                <X size={20} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="mobile-drawer__nav">
              {navItems.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  style={{
                    transitionDelay: drawerOpen ? `${idx * 45}ms` : '0ms',
                  }}
                  className={`drawer-link text-label-lg${
                    activeSection === item.id ? ' drawer-link--active' : ''
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mobile-drawer__footer">
            <p className="text-label-sm eyebrow">Open Daily</p>
            <p className="text-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
              8:00 AM – 10:30 PM
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
