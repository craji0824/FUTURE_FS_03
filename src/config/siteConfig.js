/**
 * Configurable site details and placeholder links for Brew & Bloom.
 * Update these values before deploying to production.
 */
export const siteConfig = {
  brandName: 'Brew & Bloom',
  tagline: 'Specialty Coffee & Artisanal Patisserie',
  address: '128 Roastery Lane, Artisan Quarter, Chennai 6000116',
  hours: 'Monday – Sunday · 8:00 AM – 10:30 PM',
  hoursShort: 'Daily · 8:00 AM – 10:30 PM',
  phoneDisplay: '+91 0000000000',
  email: 'hello@brewandbloom.example',
  // Configurable placeholder WhatsApp number (digits only, with country code)
  whatsappNumber: '910000000000',
  whatsappDefaultMessage:
    'Hello Brew & Bloom! I would like to inquire about a table reservation.',
  // Configurable placeholder social media links
  socialLinks: {
    instagram: 'https://instagram.com/brewandbloom.example',
    facebook: 'https://facebook.com/brewandbloom.example',
    website: 'https://brewandbloom.example',
  },
};

export function buildWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(
    customMessage || siteConfig.whatsappDefaultMessage
  );
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
