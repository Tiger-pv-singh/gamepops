import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { GamePopLogo } from './GamePopLogo';
import { InstagramIcon } from './InstagramIcon';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/gamePopData';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#games', label: "What's Inside" },
    { href: '#gallery', label: 'Gallery' },
    { href: '#play', label: 'Try & Play' },
    { href: '#customize', label: 'Custom Box' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header className="site-header">
      <div className="promo-strip">
        <div className="promo-track">
          <span>HANDMADE IN BAHRAIN</span>
          <span aria-hidden="true">•</span>
          <span>READY-MADE BOX 4.9 BHD</span>
          <span aria-hidden="true">•</span>
          <span>PERSONALIZED BOX 5.4 BHD</span>
          <span aria-hidden="true">•</span>
          <span>DM @{INSTAGRAM_HANDLE.toUpperCase()} TO ORDER</span>
        </div>
      </div>

      <div className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="brand-link" aria-label="Game Pop Home">
            <GamePopLogo size={42} />
            <div className="brand-text">
              <span className="brand-name">Game Pop</span>
              <span className="brand-sub">Bahrain • @{INSTAGRAM_HANDLE}</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="ig-pill"
              aria-label="Follow Game Pop on Instagram"
            >
              <InstagramIcon size={16} />
              <span className="ig-text">@{INSTAGRAM_HANDLE}</span>
            </a>

            <button
              type="button"
              className="bag-btn"
              onClick={onOpenBag}
              aria-label={`Open order bag (${bagCount} items)`}
            >
              <ShoppingBag size={18} />
              <span className="bag-label">Bag</span>
              {bagCount > 0 && <span className="bag-badge">{bagCount}</span>}
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
