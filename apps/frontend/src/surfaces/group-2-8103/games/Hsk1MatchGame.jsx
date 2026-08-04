import { useEffect, useMemo, useState } from "react";

import { playChineseTTS, playSynthSound } from "../../../shared/features/games/gameSound.js";
import { buildMatchPairs } from "./gameData.js";

export function Hsk1MatchGame({ words, onExit }) {
  const [cards, setCards] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [matchedIds, setMatchedIds] = useState(new Set());
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    setCards(buildMatchPairs(words));
    setSelectedId(null);
    setMatchedIds(new Set());
    setMoves(0);
    setIsLocked(false);
  }, [words]);

  const cardById = useMemo(() => new Map(cards.map((card) => [card.id, card])), [cards]);

  const handleSelect = (card) => {
    if (isLocked || matchedIds.has(card.id) || selectedId === card.id) return;
    playSynthSound("flip");
    if (card.side === "hanzi") playChineseTTS(card.text);

    if (selectedId === null) {
      setSelectedId(card.id);
      return;
    }

    const first = cardById.get(selectedId);
    setSelectedId(null);
    setMoves((count) => count + 1);

    if (first.pairId === card.pairId) {
      playSynthSound("match");
      const next = new Set(matchedIds);
      next.add(first.id);
      next.add(card.id);
      setMatchedIds(next);
      if (next.size === cards.length) {
        playSynthSound("victory");
        playChineseTTS(card.text);
      }
    } else {
      playSynthSound("wrong");
      setIsLocked(true);
      window.setTimeout(() => setIsLocked(false), 700);
    }
  };

  const win = cards.length > 0 && matchedIds.size === cards.length;

  return (
    <section className="g2-game-panel g2-match-game" aria-label="เกมจับคู่ HSK1">
      <header className="g2-game-topbar">
        <div>
          <p className="g2-game-kicker">HSK 1 · เกมจับคู่</p>
          <h2 className="g2-game-title">จับคู่คำศัพท์</h2>
        </div>
        <div className="g2-game-stats">
          <span>คำที่จับคู่แล้ว <b>{matchedIds.size / 2}/{cards.length / 2}</b></span>
          <span>จำนวนครั้ง <b>{moves}</b></span>
        </div>
      </header>
      <p className="g2-game-desc">แตะคำจีนกับความหมายภาษาไทยที่ตรงกันให้ครบทุกคู่</p>

      {win ? (
        <div className="g2-game-result">
          <span className="g2-result-emoji" aria-hidden="true">🏆</span>
          <h3>เยี่ยมมาก! จับคู่ครบแล้ว</h3>
          <p>ใช้ทั้งหมด {moves} ครั้ง · แตะปุ่มเพื่อเล่นใหม่</p>
        </div>
      ) : (
        <div className="g2-match-grid">
          {cards.map((card) => {
            const isMatched = matchedIds.has(card.id);
            const isSelected = selectedId === card.id;
            return (
              <button
                type="button"
                key={card.id}
                className={`g2-match-card ${card.side === "hanzi" ? "is-hanzi" : "is-meaning"} ${isMatched ? "is-matched" : ""} ${isSelected ? "is-selected" : ""}`}
                onClick={() => handleSelect(card)}
                disabled={isMatched}
              >
                <span className="g2-match-main">{card.text}</span>
                {card.side === "hanzi" && <span className="g2-match-sub">{card.sub}</span>}
              </button>
            );
          })}
        </div>
      )}

      <footer className="g2-game-actions">
        <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>← กลับเมนูเกม</button>
        {win && (
          <button type="button" className="g2-btn g2-btn-primary" onClick={() => {
            setCards(buildMatchPairs(words));
            setSelectedId(null);
            setMatchedIds(new Set());
            setMoves(0);
            setIsLocked(false);
          }}>
            เล่นใหม่
          </button>
        )}
      </footer>
    </section>
  );
}
