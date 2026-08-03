import { useState, useEffect } from "react";
import { playSynthSound, playChineseTTS } from "./gameSound.js";

export function MemoryMatchGame({ gameData, onFinish, onBack }) {
  const [cards, setCards] = useState([]);
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState(new Set());
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    // Shuffle cards on mount
    const shuffled = [...gameData.cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setMatchedPairs(new Set());
    setFlippedIndices([]);
    setScore(0);
    setMoves(0);
  }, [gameData]);

  const handleCardClick = (index) => {
    if (isLocked) return;
    if (flippedIndices.includes(index)) return;
    const card = cards[index];
    if (matchedPairs.has(card.pairId)) return;

    playSynthSound("flip");
    if (card.type === "hanzi") {
      playChineseTTS(card.text);
    }

    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setIsLocked(true);
      setMoves((m) => m + 1);
      const [idx1, idx2] = nextFlipped;
      const card1 = cards[idx1];
      const card2 = cards[idx2];

      if (card1.pairId === card2.pairId) {
        // Match!
        playSynthSound("match");
        const nextMatched = new Set(matchedPairs);
        nextMatched.add(card1.pairId);
        setMatchedPairs(nextMatched);
        setScore((s) => s + gameData.pointsPerMatch);
        setFlippedIndices([]);
        setIsLocked(false);

        // Check complete
        if (nextMatched.size * 2 === cards.length) {
          playSynthSound("victory");
          setTimeout(() => {
            onFinish(score + gameData.pointsPerMatch);
          }, 800);
        }
      } else {
        // No match
        playSynthSound("wrong");
        setTimeout(() => {
          setFlippedIndices([]);
          setIsLocked(false);
        }, 1100);
      }
    }
  };

  return (
    <div className="game-card-container animate-fade-up">
      <div className="game-header">
        <div>
          <span className="game-badge" style={{ background: `${gameData.accent}25`, color: gameData.accent }}>
            {gameData.icon} {gameData.type}
          </span>
          <h2 className="game-title">{gameData.titleTh}</h2>
        </div>
        <div className="game-stats-pills">
          <div className="game-pill">
            <span>คะแนน:</span> <strong>{score}</strong>
          </div>
          <div className="game-pill">
            <span>จำนวนครั้ง:</span> <strong>{moves}</strong>
          </div>
        </div>
      </div>

      <p className="game-desc">{gameData.descTh}</p>

      <div className="memory-grid">
        {cards.map((card, idx) => {
          const isFlipped = flippedIndices.includes(idx);
          const isMatched = matchedPairs.has(card.pairId);

          return (
            <button
              key={`${card.id}-${idx}`}
              type="button"
              className={`memory-card ${isFlipped ? "flipped" : ""} ${isMatched ? "matched" : ""}`}
              onClick={() => handleCardClick(idx)}
              disabled={isMatched || isLocked}
            >
              <div className="memory-card-inner">
                <div className="memory-card-front">
                  <span className="card-qmark">?</span>
                </div>
                <div className="memory-card-back" style={{ borderColor: isMatched ? gameData.accent : undefined }}>
                  <span className="card-icon">{card.icon}</span>
                  <span className={`card-main-text ${card.type === "hanzi" ? "font-serif text-2xl font-bold" : "text-base font-semibold"}`}>
                    {card.text}
                  </span>
                  <span className="card-sub-text">{card.sub}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="game-actions">
        <button type="button" onClick={onBack} className="btn-secondary">
          ← กลับหน้าเลือกเกม
        </button>
      </div>
    </div>
  );
}
