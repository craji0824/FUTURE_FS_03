import { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Clock,
  Globe,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { specialOffers } from '../data/cafeData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatReservationDate(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function Contact({
  offerChoice,
  onOfferChoiceChange,
  reservation,
  onReservationChange,
}) {
  const todayStr = getTodayDateString();
  const [sectionRef, isVisible] = useScrollReveal();
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState('2 Guests');
  const [reservationDate, setReservationDate] = useState(todayStr);
  const [preferredTime, setPreferredTime] = useState('Morning (8 AM – 11 AM)');
  const [notes, setNotes] = useState('');

  const activeWhatsAppMsg = offerChoice
    ? `Hello Brew & Bloom! I would like to reserve a table with "${offerChoice}".`
    : siteConfig.whatsappDefaultMessage;

  const handleReservationSubmit = (event) => {
    event.preventDefault();
    onReservationChange({
      name: guestName.trim(),
      guests: guestCount,
      date: formatReservationDate(reservationDate),
      time: preferredTime,
      offer: offerChoice || 'Regular Table Seating',
      notes: notes.trim(),
    });
  };

  return (
    <section id="contact" className="section-band section-surface">
      <div
        ref={sectionRef}
        className={`container contact-grid reveal-up${
          isVisible ? ' is-visible' : ''
        }`}
      >
        <div className="contact-info">
          <span className="text-label-md eyebrow">Visit &amp; Connect</span>
          <h2 className="text-headline-lg">Find Your Table</h2>
          <p
            className="text-body-md"
            style={{ color: 'var(--color-on-surface-variant)' }}
          >
            Drop in for a morning pour-over, afternoon pastry, or quiet evening
            espresso. Reserve a table or reach us directly below.
          </p>

          <div className="contact-details">
            <div className="contact-detail-row">
              <MapPin
                size={20}
                strokeWidth={1.75}
                className="contact-detail-icon"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-label-md contact-detail-label">
                  Café Address
                </h3>
                <p className="text-body-sm contact-detail-value">
                  {siteConfig.address}
                </p>
              </div>
            </div>

            <div className="contact-detail-row">
              <Clock
                size={20}
                strokeWidth={1.75}
                className="contact-detail-icon"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-label-md contact-detail-label">
                  Opening Hours
                </h3>
                <p className="text-body-sm contact-detail-value">
                  {siteConfig.hours}
                </p>
              </div>
            </div>

            <div className="contact-detail-row">
              <Phone
                size={20}
                strokeWidth={1.75}
                className="contact-detail-icon"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-label-md contact-detail-label">
                  Phone &amp; Email
                </h3>
                <p className="text-body-sm contact-detail-value tabular-nums">
                  {siteConfig.phoneDisplay} · {siteConfig.email}
                </p>
              </div>
            </div>
          </div>

          <div className="contact-actions">
            <a
              href={buildWhatsAppUrl(activeWhatsAppMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle size={17} strokeWidth={1.75} aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>

            <div className="social-group">
              <a
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Brew & Bloom on Instagram"
                title="Instagram"
                className="btn-icon btn-icon--surface"
              >
                <Camera size={17} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socialLinks.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Brew & Bloom Website"
                title="Website"
                className="btn-icon btn-icon--surface"
              >
                <Globe size={17} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <div className="reservation-card">
            <div>
              <span className="text-label-sm eyebrow">Table Reservations</span>
              <h3
                className="text-headline-sm"
                style={{ color: 'var(--color-warm-cream)', marginTop: '4px' }}
              >
                Reserve a Table or Claim Offer
              </h3>
            </div>

            {reservation ? (
              <div className="reservation-confirmation" role="status">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    color: 'var(--color-primary)',
                  }}
                >
                  <CheckCircle2 size={20} strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-title-md">
                    Reservation Request Ready
                  </span>
                </div>
                <p
                  className="text-body-sm"
                  style={{ color: 'var(--color-on-surface-variant)' }}
                >
                  Thank you, <strong>{reservation.name}</strong>. Your table for{' '}
                  <strong>{reservation.guests}</strong> on{' '}
                  <strong>{reservation.date}</strong> during{' '}
                  <strong>{reservation.time}</strong> ({reservation.offer}) is
                  prepared. Send via WhatsApp to confirm with our café team.
                </p>
                {reservation.notes && (
                  <p
                    className="text-body-sm"
                    style={{
                      color: 'var(--color-warm-cream)',
                      borderLeft: '2px solid var(--color-primary)',
                      paddingLeft: '12px',
                    }}
                  >
                    <span
                      className="text-label-sm eyebrow"
                      style={{ display: 'block', marginBottom: '2px' }}
                    >
                      Notes
                    </span>
                    {reservation.notes}
                  </p>
                )}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '12px',
                    paddingTop: '4px',
                  }}
                >
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Brew & Bloom! Table Reservation: ${reservation.name}, ${reservation.guests}, ${reservation.date}, ${reservation.time}, ${reservation.offer}.${
                        reservation.notes ? ` Notes: ${reservation.notes}` : ''
                      }`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <MessageCircle size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>Confirm via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onReservationChange(null)}
                    className="btn btn-secondary"
                  >
                    Edit Reservation
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleReservationSubmit}
                className="reservation-form-grid"
              >
                <div className="form-field">
                  <label
                    htmlFor="reservation-name"
                    className="text-label-sm eyebrow"
                  >
                    Your Name
                  </label>
                  <input
                    id="reservation-name"
                    type="text"
                    required
                    placeholder="e.g., Aarav"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-field">
                  <label
                    htmlFor="reservation-guests"
                    className="text-label-sm eyebrow"
                  >
                    Party Size
                  </label>
                  <select
                    id="reservation-guests"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="form-input"
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="6 Guests">6 Guests</option>
                  </select>
                </div>

                <div className="form-field">
                  <label
                    htmlFor="reservation-date"
                    className="text-label-sm eyebrow"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="reservation-date"
                    type="date"
                    required
                    min={todayStr}
                    value={reservationDate}
                    onChange={(e) => setReservationDate(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-field">
                  <label
                    htmlFor="reservation-time"
                    className="text-label-sm eyebrow"
                  >
                    Preferred Window
                  </label>
                  <select
                    id="reservation-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="form-input"
                  >
                    <option value="Morning (8 AM – 11 AM)">
                      Morning (8 AM – 11 AM)
                    </option>
                    <option value="Midday (11 AM – 3 PM)">
                      Midday (11 AM – 3 PM)
                    </option>
                    <option value="Evening (4 PM – 8 PM)">
                      Evening (4 PM – 8 PM)
                    </option>
                    <option value="Late (8 PM – 10:30 PM)">
                      Late (8 PM – 10:30 PM)
                    </option>
                  </select>
                </div>

                <div className="form-field form-field--full">
                  <label
                    htmlFor="reservation-offer"
                    className="text-label-sm eyebrow"
                  >
                    Selected Offer
                  </label>
                  <select
                    id="reservation-offer"
                    value={offerChoice}
                    onChange={(e) => onOfferChoiceChange(e.target.value)}
                    className="form-input"
                  >
                    <option value="">Regular Table Seating</option>
                    {specialOffers.map((offer) => {
                      const val = `${offer.title} (${offer.price})`;
                      return (
                        <option key={offer.id} value={val}>
                          {val}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="form-field form-field--full">
                  <label
                    htmlFor="reservation-notes"
                    className="text-label-sm eyebrow"
                  >
                    Seating or Pastry Notes (Optional)
                  </label>
                  <input
                    id="reservation-notes"
                    type="text"
                    placeholder="Window corner, oat milk preference, etc."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-field form-field--full">
                  <button type="submit" className="btn btn-primary">
                    Reserve Table
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
