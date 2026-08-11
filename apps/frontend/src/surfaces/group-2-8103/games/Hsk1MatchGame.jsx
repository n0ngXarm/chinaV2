import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { playChineseTTS, playSynthSound } from "../../../shared/features/games/gameSound.js";
import { buildMatchPairs } from "./gameData.js";

export function Hsk1MatchGame({ words, onExit }) {
  const [cards, setCards] = useState([]);
  const [flippedIds, setFlippedIds] = useState([]);
  const [matchedIds, setMatchedIds] = useState(new Set());
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const lockTimer = useRef(null);

  const wordsKey = words.map((w) => w.hanzi).join(",");

  useEffect(() => {
    setCards(buildMatchPairs(words));
    setFlippedIds([]);
    setMatchedIds(new Set());
    setMoves(0);
    setIsLocked(false);
    if (lockTimer.current) clearTimeout(lockTimer.current);
  }, [wordsKey]);

  const cardById = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards]);

  const handleFlip = useCallback(
    (card) => {
      if (isLocked || matchedIds.has(card.id)) return;
      if (flippedIds.includes(card.id)) return;
      if (flippedIds.length >= 2) return;

      playSynthSound("flip");
      if (card.side === "hanzi") playChineseTTS(card.text);

      const nextFlipped = [...flippedIds, card.id];
      setFlippedIds(nextFlipped);

      if (nextFlipped.length < 2) return;

      const first = cardById.get(nextFlipped[0]);
      const second = cardById.get(nextFlipped[1]);
      setMoves((c) => c + 1);

      if (first.pairId === second.pairId) {
        playSynthSound("match");
        playChineseTTS(first.text);
        const nextMatched = new Set(matchedIds);
        nextMatched.add(first.id);
        nextMatched.add(second.id);
        setMatchedIds(nextMatched);
        setFlippedIds([]);
        if (nextMatched.size === cards.length) {
          playSynthSound("victory");
        }
      } else {
        playSynthSound("wrong");
        setIsLocked(true);
        lockTimer.current = window.setTimeout(() => {
          setFlippedIds([]);
          setIsLocked(false);
        }, 900);
      }
    },
    [cards, cardById, flippedIds, matchedIds, isLocked],
  );

  const win = cards.length > 0 && matchedIds.size === cards.length;

  const resetGame = () => {
    setCards(buildMatchPairs(words));
    setFlippedIds([]);
    setMatchedIds(new Set());
    setMoves(0);
    setIsLocked(false);
    if (lockTimer.current) clearTimeout(lockTimer.current);
  };

  return (
    <section className="g2-game-panel g2-match-game" aria-label="เกมจับคู่ HSK1">
      <header className="g2-game-topbar">
        <div>
          <p className="g2-game-kicker">HSK 1 · เปิดไพ่หาคำ</p>
          <h2 className="g2-game-title">จับคู่คำศัพท์</h2>
        </div>
        <div className="g2-game-stats">
          <span>
            คู่ที่จับได้ <b>{matchedIds.size / 2}/{cards.length / 2}</b>
          </span>
          <span>
            จำนวนครั้ง <b>{moves}</b>
          </span>
        </div>
      </header>
      <p className="g2-game-desc">แตะไพ่เพื่อเปิด แล้วจับคู่คำจีนกับความหมายภาษาไทยที่ตรงกัน</p>

      {win ? (
        <div className="g2-game-result">
          <span className="g2-result-emoji" aria-hidden="true">🏆</span>
          <h3>เยี่ยมมาก! จับคู่ครบแล้ว</h3>
          <p>ใช้ทั้งหมด {moves} ครั้ง · แตะปุ่มเพื่อเล่นใหม่</p>
        </div>
      ) : (
        <div className="g2-flip-grid">
          {cards.map((card) => {
            const isMatched = matchedIds.has(card.id);
            const isFlipped = flippedIds.includes(card.id) || isMatched;
            return (
              <button
                type="button"
                key={card.id}
                className={`g2-flip-card ${isFlipped ? "is-flipped" : ""} ${isMatched ? "is-matched" : ""} ${card.side === "hanzi" ? "is-hanzi" : "is-meaning"}`}
                onClick={() => handleFlip(card)}
                disabled={isMatched}
                aria-label={isFlipped ? `${card.text} ${card.sub || ""}` : "ไพ่คว่ำ"}
              >
                <div className="g2-flip-inner">
                  <div className="g2-flip-front">
                    <span className="g2-flip-back-icon">🎴</span>
                  </div>
                  <div className="g2-flip-back">
                    <span className="g2-flip-emoji" aria-hidden="true">{card.emoji}</span>
                    <span className="g2-flip-main">{card.text}</span>
                    {card.sub && <span className="g2-flip-sub">{card.sub}</span>}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <footer className="g2-game-actions">
        <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>
          ← กลับเมนูเกม
        </button>
        {win && (
          <button type="button" className="g2-btn g2-btn-primary" onClick={resetGame}>
            เล่นใหม่
          </button>
        )}
      </footer>
    </section>
  );
}
