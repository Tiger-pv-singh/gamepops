import { useEffect, useState } from 'react';
import { RotateCcw, Dices, Sparkles, Bot, Users } from 'lucide-react';

type Player = 'plum' | 'teal' | null;

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const FINGERS = ['Thumb', 'Pointer', 'Middle', 'Ring', 'Pinky'] as const;
const TWISTER_COLORS = [
  { name: 'Red', hex: '#e63946' },
  { name: 'Orange', hex: '#f77f00' },
  { name: 'Yellow', hex: '#fcbf49' },
  { name: 'Green', hex: '#21867a' },
  { name: 'Blue', hex: '#277da1' },
] as const;

function getWinner(board: Player[]): Player {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function pickBotMove(board: Player[]): number {
  const empty = board.map((v, i) => (v === null ? i : -1)).filter((i) => i !== -1);
  if (empty.length === 0) return -1;

  // Win if possible, else block plum, else center, else random
  for (const target of ['teal', 'plum'] as const) {
    for (const idx of empty) {
      const test = [...board];
      test[idx] = target;
      if (getWinner(test) === target) return idx;
    }
  }
  if (board[4] === null) return 4;
  return empty[Math.floor(Math.random() * empty.length)];
}

export function MiniArcade() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [turn, setTurn] = useState<'plum' | 'teal'>('plum');
  const [vsBot, setVsBot] = useState(true);
  const [scores, setScores] = useState({ plum: 0, teal: 0, ties: 0 });

  const winner = getWinner(board);
  const isDraw = !winner && board.every((cell) => cell !== null);

  function commitBoard(nextBoard: Player[], nextTurn: 'plum' | 'teal') {
    setBoard(nextBoard);
    setTurn(nextTurn);
    const roundWinner = getWinner(nextBoard);
    const roundDraw = !roundWinner && nextBoard.every((cell) => cell !== null);
    if (roundWinner || roundDraw) {
      setScores((prev) => ({
        plum: prev.plum + (roundWinner === 'plum' ? 1 : 0),
        teal: prev.teal + (roundWinner === 'teal' ? 1 : 0),
        ties: prev.ties + (roundDraw ? 1 : 0),
      }));
    }
  }

  // Pop Bot turn
  useEffect(() => {
    if (!vsBot || turn !== 'teal' || winner || isDraw) return;
    const timer = setTimeout(() => {
      const move = pickBotMove(board);
      if (move !== -1) {
        const next = [...board];
        next[move] = 'teal';
        commitBoard(next, 'plum');
      }
    }, 380);
    return () => clearTimeout(timer);
  }, [vsBot, turn, board, winner, isDraw]);

  // Finger Twister state
  const [finger, setFinger] = useState<(typeof FINGERS)[number]>('Pointer');
  const [colorIdx, setColorIdx] = useState<number>(4);
  const [activeRow, setActiveRow] = useState<number>(1);
  const [rolling, setRolling] = useState(false);
  const [rollCount, setRollCount] = useState(1);

  function handleCellClick(idx: number) {
    if (board[idx] || winner) return;
    if (vsBot && turn === 'teal') return;
    const next = [...board];
    next[idx] = turn;
    commitBoard(next, turn === 'plum' ? 'teal' : 'plum');
  }

  function resetBoard() {
    setBoard(Array(9).fill(null));
    setTurn('plum');
  }

  function rollTwister() {
    setRolling(true);
    setTimeout(() => {
      const nextFinger = FINGERS[Math.floor(Math.random() * FINGERS.length)];
      const nextColor = Math.floor(Math.random() * TWISTER_COLORS.length);
      const nextRow = Math.floor(Math.random() * 4);
      setFinger(nextFinger);
      setColorIdx(nextColor);
      setActiveRow(nextRow);
      setRollCount((c) => c + 1);
      setRolling(false);
    }, 240);
  }

  const currentColor = TWISTER_COLORS[colorIdx];

  return (
    <section id="play" className="section arcade-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Interactive Preview</span>
          <h2 className="section-title">Try the pocket games right here</h2>
          <p className="section-subtitle">
            Challenge Pop Bot on the confetti tin lid or roll the Finger Twister dice.
          </p>
        </div>

        <div className="arcade-grid">
          {/* Magnetic Tic-Tac-Toe Widget */}
          <div className="arcade-card">
            <div className="arcade-card-head">
              <div>
                <h3>Magnetic Tic-Tac-Toe</h3>
                <p className="arcade-status">
                  {winner
                    ? `${winner === 'plum' ? 'Plum' : vsBot ? 'Pop Bot' : 'Teal'} wins!`
                    : isDraw
                      ? "It's a tie! Play again."
                      : vsBot && turn === 'teal'
                        ? 'Pop Bot is thinking...'
                        : `Turn: ${turn === 'plum' ? 'Plum Magnet' : 'Teal Magnet'}`}
                </p>
              </div>
              <button type="button" className="btn btn-secondary btn-sm" onClick={resetBoard}>
                <RotateCcw size={15} aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="arcade-toolbar">
              <div className="mode-toggle" role="group" aria-label="Tic-Tac-Toe game mode">
                <button
                  type="button"
                  className={`mode-pill ${vsBot ? 'is-active' : ''}`}
                  onClick={() => {
                    setVsBot(true);
                    resetBoard();
                  }}
                >
                  <Bot size={14} aria-hidden="true" />
                  <span>vs Pop Bot</span>
                </button>
                <button
                  type="button"
                  className={`mode-pill ${!vsBot ? 'is-active' : ''}`}
                  onClick={() => {
                    setVsBot(false);
                    resetBoard();
                  }}
                >
                  <Users size={14} aria-hidden="true" />
                  <span>2 Players</span>
                </button>
              </div>

              <div className="score-pills" aria-label="Session score">
                <span className="score-chip">Plum {scores.plum}</span>
                <span className="score-chip">Ties {scores.ties}</span>
                <span className="score-chip">
                  {vsBot ? 'Bot' : 'Teal'} {scores.teal}
                </span>
              </div>
            </div>

            <div className="tin-lid-board confetti-pattern">
              <div className="ttt-grid" role="grid" aria-label="Magnetic Tic-Tac-Toe board">
                {board.map((cell, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="ttt-cell"
                    onClick={() => handleCellClick(idx)}
                    aria-label={`Square ${idx + 1}: ${cell ?? 'empty'}`}
                  >
                    {cell && <span className={`magnet-piece magnet-${cell}`} />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Finger Twister Dice Roller Widget */}
          <div className="arcade-card">
            <div className="arcade-card-head">
              <div>
                <h3>Finger Twister Roller</h3>
                <p className="arcade-status">
                  Move #{rollCount}: Place <strong>{finger}</strong> on{' '}
                  <strong>{currentColor.name}</strong>!
                </p>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={rollTwister}
                disabled={rolling}
              >
                <Dices size={16} aria-hidden="true" />
                {rolling ? 'Rolling...' : 'Roll Dice'}
              </button>
            </div>

            <div className="twister-stage">
              <div className="twister-dice-row">
                <div className={`mini-die ${rolling ? 'is-rolling' : ''}`}>
                  <span className="die-label">Finger Die</span>
                  <span className="die-value">{finger}</span>
                </div>
                <div className={`mini-die ${rolling ? 'is-rolling' : ''}`}>
                  <span className="die-label">Color Die</span>
                  <span
                    className="color-dot-die"
                    style={{ backgroundColor: currentColor.hex }}
                    aria-label={currentColor.name}
                  />
                </div>
              </div>

              <div className="twister-mat" aria-label="Finger Twister mini mat">
                {[0, 1, 2, 3].map((row) => (
                  <div key={row} className="twister-row">
                    {TWISTER_COLORS.map((col, cIdx) => {
                      const isTarget = row === activeRow && cIdx === colorIdx;
                      return (
                        <div
                          key={col.name}
                          className={`twister-dot ${isTarget ? 'is-target' : ''}`}
                          style={{ backgroundColor: col.hex }}
                        >
                          {isTarget && <Sparkles size={12} color="#ffffff" aria-hidden="true" />}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
