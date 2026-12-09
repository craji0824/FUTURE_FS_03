import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { navItems } from '../data/cafeData';
import { scrollToSection } from '../utils/smoothScroll';

export default function Footer() {
  const handleScroll = (event, id) => {
    event.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="brand-wordmark text-title-lg">
            {siteConfig.brandName}
          </span>
          <p
            className="text-body-sm"
            style={{
              color: 'var(--color-on-surface-variant)',
              maxWidth: '384px',
            }}
          >
            A coffee house and artisanal patisserie dedicated
            to unhurried mornings, warm hospitality, and small-batch craft.
          </p>
        </div>

        <div className="footer-explore">
          <h3 className="text-label-md eyebrow">Explore</h3>
          <nav aria-label="Footer navigation" className="footer-nav">
            {navItems
              .filter((item) => item.id !== 'reviews' && item.id !== 'contact')
              .map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleScroll(e, item.id)}
                  className="text-body-sm footer-link"
                >
                  {item.label}
                </a>
              ))}
          </nav>
        </div>

        <div className="footer-hours">
          <h3 className="text-label-md eyebrow">Opening Hours</h3>
          <p className="text-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            Monday – Sunday: 8:00 AM – 10:30 PM
          </p>
          <div className="footer-socials">
            <a
              href={siteConfig.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-label-sm footer-social-link"
            >
              Instagram
            </a>
            <a
              href={siteConfig.socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-label-sm footer-social-link"
            >
              Facebook
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-label-sm footer-social-link"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom__inner">
          <p className="text-body-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            © 2026 {siteConfig.brandName}. Café
          </p>
          <p className="text-label-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
            Crafted with Espresso &amp; Warmth
          </p>
        </div>
      </div>
    </footer>
  );
}
