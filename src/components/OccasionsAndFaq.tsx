import { useState } from 'react';
import { Coffee, Plane, Gift, PartyPopper, ChevronDown } from 'lucide-react';
import { FAQS } from '../data/gamePopData';

const OCCASIONS = [
  {
    icon: Coffee,
    title: 'Café Dates',
    desc: 'Put phones away while waiting for your iced latte and play a quick round of Tic-Tac-Toe.',
  },
  {
    icon: Plane,
    title: 'Flights & Road Trips',
    desc: 'Magnetic pieces stay put on bumpy rides and fold-down tray tables.',
  },
  {
    icon: Gift,
    title: 'Thoughtful Gifts',
    desc: 'Personalize the tin with a friend’s name and favorite colors for a one-of-a-kind gift.',
  },
  {
    icon: PartyPopper,
    title: 'Party Favors & Eid',
    desc: 'Custom-themed mini boxes for birthdays, graduations, and Eid gatherings in Bahrain.',
  },
];

export function OccasionsAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Occasions Section */}
      <section className="section occasions-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Made to Go Everywhere</span>
            <h2 className="section-title">Tiny enough for any pocket, fun for any moment</h2>
          </div>

          <div className="occasions-grid">
            {OCCASIONS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="occasion-card">
                  <div className="occasion-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section faq-section">
        <div className="container faq-container">
          <div className="section-header">
            <span className="section-eyebrow">Questions &amp; Ordering</span>
            <h2 className="section-title">Everything you need to know</h2>
            <p className="section-subtitle">
              Handmade in Bahrain 🇧🇭 — DM <strong>@games4u.j</strong> anytime if you have a
              special request!
            </p>
          </div>

          <div className="faq-list">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={19} className="faq-chevron" />
                  </button>
                  {isOpen && <div className="faq-answer">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
