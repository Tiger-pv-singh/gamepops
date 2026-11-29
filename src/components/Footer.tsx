import { Heart } from 'lucide-react';
import { GamePopLogo } from './GamePopLogo';
import { InstagramIcon } from './InstagramIcon';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/gamePopData';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <GamePopLogo size={48} />
          <div>
            <span className="footer-title">Game Pop</span>
            <p className="footer-tagline">
              Games for your pockets • Handmade in Bahrain 🇧🇭
            </p>
          </div>
        </div>

        <div className="footer-links">
          <a href="#games">What&apos;s Inside</a>
          <a href="#play">Try &amp; Play</a>
          <a href="#customize">Custom Box</a>
          <a href="#faq">FAQ</a>
        </div>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="btn btn-secondary btn-sm"
        >
          <InstagramIcon size={16} />
          <span>@{INSTAGRAM_HANDLE}</span>
        </a>
      </div>

      <div className="container footer-bottom">
        <p>
          Made with <Heart size={13} fill="#e84c88" color="#e84c88" className="inline-heart" /> for
          Game Pop Bahrain
        </p>
      </div>
    </footer>
  );
}
