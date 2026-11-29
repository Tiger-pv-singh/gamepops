import { useState } from 'react';
import { ZoomIn, X } from 'lucide-react';

interface GalleryShot {
  src: string;
  caption: string;
  alt: string;
  tilt: string;
}

const BASE = import.meta.env.BASE_URL;

const GALLERY_SHOTS: GalleryShot[] = [
  {
    src: `${BASE}images/box-open.jpg`,
    caption: 'All 4 games packed in',
    alt: 'Open Game Pop pocket tin with all four games inside',
    tilt: '-1.5deg',
  },
  {
    src: `${BASE}images/tic-tac-toe.jpg`,
    caption: 'Magnetic Tic-Tac-Toe',
    alt: 'Magnetic Tic-Tac-Toe played on the confetti tin lid',
    tilt: '1.2deg',
  },
  {
    src: `${BASE}images/finger-twister.jpg`,
    caption: 'Finger Twister dice & mat',
    alt: 'Finger Twister color dot mat with finger and color dice',
    tilt: '-1deg',
  },
  {
    src: `${BASE}images/mini-cards.jpg`,
    caption: 'Full 52-card mini deck',
    alt: 'Fanned mini playing card deck with King of Hearts mini box',
    tilt: '1.5deg',
  },
  {
    src: `${BASE}images/mini-dominoes.jpg`,
    caption: 'Mini Dominoes + sleeve',
    alt: 'Mini white domino tiles next to black DOMINO storage case',
    tilt: '-1.2deg',
  },
];

export function PolaroidGallery() {
  const [zoomedShot, setZoomedShot] = useState<GalleryShot | null>(null);

  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Real Product Photos</span>
          <h2 className="section-title">Peek inside the Game Pop tin</h2>
          <p className="section-subtitle">
            Tap any Polaroid to zoom in on the actual pieces handmade and packed in Bahrain.
          </p>
        </div>

        <div className="polaroid-strip">
          {GALLERY_SHOTS.map((shot) => (
            <button
              key={shot.src}
              type="button"
              className="polaroid-card"
              style={{ ['--tilt' as string]: shot.tilt }}
              onClick={() => setZoomedShot(shot)}
              aria-label={`Zoom in on ${shot.caption}`}
            >
              <div className="polaroid-img-wrap">
                <img src={shot.src} alt={shot.alt} loading="lazy" />
                <span className="zoom-hint" aria-hidden="true">
                  <ZoomIn size={15} />
                </span>
              </div>
              <span className="script-accent polaroid-label">{shot.caption}</span>
            </button>
          ))}
        </div>
      </div>

      {zoomedShot && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedShot.caption}
          onClick={() => setZoomedShot(null)}
        >
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setZoomedShot(null)}
              aria-label="Close photo preview"
            >
              <X size={20} />
            </button>
            <img src={zoomedShot.src} alt={zoomedShot.alt} className="lightbox-img" />
            <p className="script-accent lightbox-caption">{zoomedShot.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
