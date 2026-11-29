import { useState } from 'react';
import { Check, Sparkles, PackageCheck, ShoppingBag, Wand2 } from 'lucide-react';
import {
  BOX_PRESETS,
  CUSTOM_BOX_PRICE_BHD,
  EXTRA_CUSTOM_GAMES,
  LID_PATTERNS,
  PIECE_COLORS,
  READY_MADE_PRICE_BHD,
  SIGNATURE_GAMES,
  TIN_DESIGNS,
  type BoxPreset,
  type CartItem,
} from '../data/gamePopData';

interface CustomBoxBuilderProps {
  onAddToBag: (item: Omit<CartItem, 'id' | 'quantity'>) => void;
}

const ALL_SELECTABLE_GAMES = [
  ...SIGNATURE_GAMES.map((g) => ({ id: g.id, name: g.name, tagline: g.tagline })),
  ...EXTRA_CUSTOM_GAMES,
];

export function CustomBoxBuilder({ onAddToBag }: CustomBoxBuilderProps) {
  const [selectedTin, setSelectedTin] = useState(TIN_DESIGNS[0]);
  const [selectedLid, setSelectedLid] = useState(LID_PATTERNS[0]);
  const [selectedPieces, setSelectedPieces] = useState(PIECE_COLORS[0]);
  const [selectedGames, setSelectedGames] = useState<string[]>([
    'tic-tac-toe',
    'finger-twister',
    'mini-cards',
    'mini-dominoes',
  ]);
  const [customLabel, setCustomLabel] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [activePresetId, setActivePresetId] = useState<string | null>(null);

  function applyPreset(preset: BoxPreset) {
    setActivePresetId(preset.id);
    const tin = TIN_DESIGNS.find((t) => t.id === preset.tinId);
    const lid = LID_PATTERNS.find((l) => l.id === preset.lidId);
    const piece = PIECE_COLORS.find((p) => p.id === preset.pieceId);
    if (tin) setSelectedTin(tin);
    if (lid) setSelectedLid(lid);
    if (piece) setSelectedPieces(piece);
    setSelectedGames(preset.games);
    setCustomLabel(preset.sampleName);
  }

  function toggleGame(gameId: string) {
    setActivePresetId(null);
    setSelectedGames((prev) => {
      if (prev.includes(gameId)) {
        if (prev.length <= 1) return prev;
        return prev.filter((id) => id !== gameId);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), gameId];
      }
      return [...prev, gameId];
    });
  }

  function handleAddReadyMade() {
    onAddToBag({
      type: 'ready-made',
      title: 'Ready-Made 4-in-1 Pocket Box',
      priceBHD: READY_MADE_PRICE_BHD,
      details: [
        'Includes: Magnetic Tic-Tac-Toe, Finger Twister, Mini Card Deck, Mini Dominoes',
        'Classic Silver Pocket Tin + Signature Confetti Lid',
      ],
    });
  }

  function handleAddCustomBox() {
    const gameNames = selectedGames
      .map((id) => ALL_SELECTABLE_GAMES.find((g) => g.id === id)?.name)
      .filter(Boolean)
      .join(', ');

    const details = [
      `Outside Tin: ${selectedTin.name} (${selectedTin.finish})`,
      `Inside Lid Pattern: ${selectedLid.name}`,
      `Magnet Colors: ${selectedPieces.name}`,
      `Games (${selectedGames.length}/4): ${gameNames}`,
    ];

    if (customLabel.trim()) {
      details.push(`Lid Name / Text: "${customLabel.trim()}"`);
    }
    if (giftNote.trim()) {
      details.push(`Gift Note: "${giftNote.trim()}"`);
    }

    onAddToBag({
      type: 'custom',
      title: customLabel.trim()
        ? `Custom Box — "${customLabel.trim()}"`
        : `Custom ${selectedTin.name} Box`,
      priceBHD: CUSTOM_BOX_PRICE_BHD,
      details,
    });
  }

  return (
    <section id="customize" className="section builder-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Choose Your Box</span>
          <h2 className="section-title">Ready-Made or Personalize Your Own</h2>
          <p className="section-subtitle">
            Grab our classic 4-in-1 box for <strong>{READY_MADE_PRICE_BHD.toFixed(1)} BHD</strong>,
            or design a custom pocket box for{' '}
            <strong>{CUSTOM_BOX_PRICE_BHD.toFixed(1)} BHD</strong>.
          </p>
        </div>

        {/* Ready-Made Quick Banner */}
        <div className="ready-made-banner">
          <div className="ready-made-info">
            <span className="ready-pill">Best Seller • Ready to Ship</span>
            <h3>Ready-Made Pocket Game Box — {READY_MADE_PRICE_BHD.toFixed(1)} BHD</h3>
            <p>
              Pre-packed with all 4 signature games (Magnetic Tic-Tac-Toe, Finger Twister, Mini
              Card Deck &amp; Mini Dominoes) in our signature confetti-lid pocket tin.
            </p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={handleAddReadyMade}>
            <PackageCheck size={18} aria-hidden="true" />
            Add Ready-Made ({READY_MADE_PRICE_BHD.toFixed(1)} BHD)
          </button>
        </div>

        {/* Quick Inspiration Presets */}
        <div className="presets-bar">
          <span className="presets-label">
            <Wand2 size={15} aria-hidden="true" />
            Quick Custom Ideas:
          </span>
          <div className="presets-list">
            {BOX_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`preset-chip ${activePresetId === preset.id ? 'is-active' : ''}`}
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Custom Box Studio */}
        <div className="builder-grid">
          <div className="preview-column">
            <div className="preview-sticky-card">
              <div className="preview-header">
                <span className="preview-badge">
                  <Sparkles size={14} aria-hidden="true" /> Live Tin Preview
                </span>
                <span className="preview-price">{CUSTOM_BOX_PRICE_BHD.toFixed(1)} BHD</span>
              </div>

              <div className="tin-mockup-wrapper">
                <div
                  className="tin-outside"
                  style={{
                    backgroundColor: selectedTin.color,
                    borderColor: selectedTin.accent,
                  }}
                >
                  <span className="tin-finish-tag" style={{ color: selectedTin.accent }}>
                    {selectedTin.name} • {selectedTin.finish}
                  </span>
                  <div className="tin-label-plate" style={{ borderColor: selectedTin.accent }}>
                    <span className="script-accent tin-brand-script">game pop</span>
                    <span className="tin-custom-name">
                      {customLabel.trim() ? customLabel.trim() : 'Your Name Here'}
                    </span>
                  </div>
                </div>

                <div
                  className={`tin-inside-lid ${selectedLid.previewClass}`}
                  style={{ backgroundColor: selectedLid.bg }}
                >
                  <div className="mini-grid-lines">
                    {Array.from({ length: 9 }).map((_, idx) => (
                      <span key={idx} className="mini-grid-cell">
                        {idx === 1 && (
                          <span
                            className="mini-dot-piece"
                            style={{ backgroundColor: selectedPieces.playerOne }}
                          />
                        )}
                        {idx === 4 && (
                          <span
                            className="mini-dot-piece"
                            style={{ backgroundColor: selectedPieces.playerTwo }}
                          />
                        )}
                        {idx === 7 && (
                          <span
                            className="mini-dot-piece"
                            style={{ backgroundColor: selectedPieces.playerOne }}
                          />
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="preview-games-list">
                  <span className="preview-games-heading">
                    Games inside ({selectedGames.length}/4 selected):
                  </span>
                  <div className="preview-chips">
                    {selectedGames.map((id) => {
                      const game = ALL_SELECTABLE_GAMES.find((g) => g.id === id);
                      return (
                        <span key={id} className="preview-chip">
                          {game?.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary builder-add-btn"
                onClick={handleAddCustomBox}
              >
                <ShoppingBag size={18} aria-hidden="true" />
                Add Custom Box to Bag — {CUSTOM_BOX_PRICE_BHD.toFixed(1)} BHD
              </button>
            </div>
          </div>

          <div className="controls-column">
            <div className="builder-step-card">
              <div className="step-title-row">
                <span className="step-num">1</span>
                <div>
                  <h3>Choose Outside Tin Design</h3>
                  <p>Pick the outer color &amp; finish of your pocket tin</p>
                </div>
              </div>
              <div className="swatch-grid">
                {TIN_DESIGNS.map((tin) => {
                  const active = tin.id === selectedTin.id;
                  return (
                    <button
                      key={tin.id}
                      type="button"
                      className={`swatch-btn ${active ? 'is-selected' : ''}`}
                      onClick={() => {
                        setActivePresetId(null);
                        setSelectedTin(tin);
                      }}
                    >
                      <span
                        className="swatch-circle"
                        style={{ backgroundColor: tin.color, borderColor: tin.accent }}
                      >
                        {active && <Check size={14} color={tin.accent} aria-hidden="true" />}
                      </span>
                      <span className="swatch-label">{tin.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="builder-step-card">
              <div className="step-title-row">
                <span className="step-num">2</span>
                <div>
                  <h3>Inside Lid Pattern &amp; Magnet Colors</h3>
                  <p>Style your built-in Magnetic Tic-Tac-Toe board</p>
                </div>
              </div>

              <div className="pattern-grid">
                {LID_PATTERNS.map((pat) => {
                  const active = pat.id === selectedLid.id;
                  return (
                    <button
                      key={pat.id}
                      type="button"
                      className={`pattern-btn ${active ? 'is-selected' : ''}`}
                      onClick={() => {
                        setActivePresetId(null);
                        setSelectedLid(pat);
                      }}
                    >
                      <span
                        className={`pattern-swatch ${pat.previewClass}`}
                        style={{ backgroundColor: pat.bg }}
                      />
                      <span>{pat.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="piece-color-row">
                <span className="sub-label">Magnetic Piece Pair:</span>
                <div className="piece-options">
                  {PIECE_COLORS.map((pc) => {
                    const active = pc.id === selectedPieces.id;
                    return (
                      <button
                        key={pc.id}
                        type="button"
                        className={`piece-pill ${active ? 'is-selected' : ''}`}
                        onClick={() => {
                          setActivePresetId(null);
                          setSelectedPieces(pc);
                        }}
                      >
                        <span className="piece-pair-dots" aria-hidden="true">
                          <span style={{ backgroundColor: pc.playerOne }} />
                          <span style={{ backgroundColor: pc.playerTwo }} />
                        </span>
                        <span>{pc.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="builder-step-card">
              <div className="step-title-row">
                <span className="step-num">3</span>
                <div>
                  <h3>Pick Your Games (Up to 4)</h3>
                  <p>Keep all 4 classics or swap in extra mini games</p>
                </div>
              </div>

              <div className="games-check-grid">
                {ALL_SELECTABLE_GAMES.map((game) => {
                  const checked = selectedGames.includes(game.id);
                  return (
                    <button
                      key={game.id}
                      type="button"
                      className={`game-pick-btn ${checked ? 'is-selected' : ''}`}
                      onClick={() => toggleGame(game.id)}
                      aria-pressed={checked}
                    >
                      <span className="game-check-box">
                        {checked && <Check size={14} color="#ffffff" aria-hidden="true" />}
                      </span>
                      <div className="game-pick-text">
                        <strong>{game.name}</strong>
                        <span>{game.tagline}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="builder-step-card">
              <div className="step-title-row">
                <span className="step-num">4</span>
                <div>
                  <h3>Add Your Name or Gift Note</h3>
                  <p>Optional custom label for the outside lid</p>
                </div>
              </div>

              <div className="input-stack">
                <label className="field-label">
                  <span>Custom Name / Initials on Lid</span>
                  <input
                    type="text"
                    maxLength={24}
                    placeholder="e.g. Sara's Box, Besties, J & M"
                    value={customLabel}
                    onChange={(e) => setCustomLabel(e.target.value)}
                    className="text-input"
                  />
                </label>

                <label className="field-label">
                  <span>Special Request or Gift Note (Optional)</span>
                  <input
                    type="text"
                    maxLength={80}
                    placeholder="e.g. Pink ribbon gift wrap, Eid Mubarak!"
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    className="text-input"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
