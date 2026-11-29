import { useState } from 'react';
import { Users, CheckCircle2, BookOpen, ListChecks } from 'lucide-react';
import { SIGNATURE_GAMES } from '../data/gamePopData';

export function GamesShowcase() {
  const [activeId, setActiveId] = useState(SIGNATURE_GAMES[0].id);
  const [detailTab, setDetailTab] = useState<'overview' | 'rules'>('overview');

  const activeGame = SIGNATURE_GAMES.find((g) => g.id === activeId) ?? SIGNATURE_GAMES[0];

  return (
    <section id="games" className="section games-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">What&apos;s Inside Every Ready-Made Box</span>
          <h2 className="section-title">Four classic games, shrunk to fit your pocket</h2>
          <p className="section-subtitle">
            Tap any game to inspect the real pieces and read the 30-second pocket rulebook.
          </p>
        </div>

        <div className="games-layout">
          <div className="games-selector" role="tablist" aria-label="Games included in the box">
            {SIGNATURE_GAMES.map((game, index) => {
              const isSelected = game.id === activeId;
              return (
                <button
                  key={game.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`game-tab-card ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActiveId(game.id)}
                >
                  <span
                    className="game-tab-number"
                    style={{ backgroundColor: game.badgeColor }}
                  >
                    0{index + 1}
                  </span>
                  <div className="game-tab-text">
                    <h3>{game.name}</h3>
                    <p>{game.tagline}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="game-detail-card" role="tabpanel">
            <div className="game-detail-media">
              <img src={activeGame.image} alt={activeGame.name} className="game-detail-img" />
              <span className="game-players-pill">
                <Users size={14} aria-hidden="true" />
                {activeGame.players}
              </span>
            </div>

            <div className="game-detail-body">
              <div className="detail-mode-switch" role="group" aria-label="Game details view">
                <button
                  type="button"
                  className={`mode-pill ${detailTab === 'overview' ? 'is-active' : ''}`}
                  onClick={() => setDetailTab('overview')}
                >
                  <ListChecks size={14} aria-hidden="true" />
                  <span>Overview</span>
                </button>
                <button
                  type="button"
                  className={`mode-pill ${detailTab === 'rules' ? 'is-active' : ''}`}
                  onClick={() => setDetailTab('rules')}
                >
                  <BookOpen size={14} aria-hidden="true" />
                  <span>Pocket Rules</span>
                </button>
              </div>

              <h3 className="game-detail-title">{activeGame.name}</h3>

              {detailTab === 'overview' ? (
                <>
                  <p className="game-detail-desc">{activeGame.description}</p>
                  <ul className="game-highlights">
                    {activeGame.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={17} color={activeGame.badgeColor} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <ol className="game-rules-list">
                  {activeGame.quickRules.map((rule, idx) => (
                    <li key={rule}>
                      <span
                        className="rule-step-badge"
                        style={{ backgroundColor: activeGame.badgeColor }}
                      >
                        {idx + 1}
                      </span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
