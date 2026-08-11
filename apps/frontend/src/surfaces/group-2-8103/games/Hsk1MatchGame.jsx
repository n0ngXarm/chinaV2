import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { playChineseTTS, playSynthSound } from "../../../shared/features/games/gameSound.js";
import { buildMatchPairs } from "./gameData.js";
import "./group2-game-polish.css";

export function Hsk1MatchGame({ words, onExit }) {
  const [cards, setCards] = useState([]);
  const [flippedIds, setFlippedIds] = useState([]);
  const [matchedIds, setMatchedIds] = useState(new Set());
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const lockTimer = useRef(null);
  const roundStartedAt = useRef(Date.now());

  const wordsKey = words.map((w) => w.hanzi).join(",");
  const win = cards.length > 0 && matchedIds.size === cards.length;
  const pairCount = cards.length / 2;
  const matchedCount = matchedIds.size / 2;
  const progress = pairCount > 0 ? (matchedCount / pairCount) * 100 : 0;

  useEffect(() => {
    setCards(buildMatchPairs(words));
    setFlippedIds([]);
    setMatchedIds(new Set());
    setMoves(0);
    setIsLocked(false);
    setCombo(0);
    setBestCombo(0);
    setScore(0);
    setElapsedSeconds(0);
    setFeedback(null);
    roundStartedAt.current = Date.now();
    if (lockTimer.current) clearTimeout(lockTimer.current);
  }, [wordsKey]);

  useEffect(() => {
    if (win || cards.length === 0) return undefined;
    const tick = window.setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - roundStartedAt.current) / 1000));
    }, 1000);
    return () => window.clearInterval(tick);
  }, [cards.length, win]);

  useEffect(() => () => {
    if (lockTimer.current) clearTimeout(lockTimer.current);
  }, []);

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
        const matchedWord = first.side === "hanzi" ? first : second;
        playChineseTTS(matchedWord.text);
        const nextCombo = combo + 1;
        const nextMatched = new Set(matchedIds);
        nextMatched.add(first.id);
        nextMatched.add(second.id);
        setMatchedIds(nextMatched);
        setFlippedIds([]);
        setCombo(nextCombo);
        setBestCombo((current) => Math.max(current, nextCombo));
        setScore((current) => current + 100 + nextCombo * 20);
        setFeedback({ type: "correct", text: `จับคู่สำเร็จ · คอมโบ ×${nextCombo}` });
        if (nextMatched.size === cards.length) {
          playSynthSound("victory");
        }
      } else {
        playSynthSound("wrong");
        setIsLocked(true);
        setCombo(0);
        setScore((current) => Math.max(0, current - 15));
        setFeedback({ type: "wrong", text: "ยังไม่ตรงกัน · จำตำแหน่งแล้วลองอีกครั้ง" });
        lockTimer.current = window.setTimeout(() => {
          setFlippedIds([]);
          setIsLocked(false);
          setFeedback(null);
        }, 900);
      }
    },
    [cards, cardById, combo, flippedIds, matchedIds, isLocked],
  );

  const resetGame = () => {
    setCards(buildMatchPairs(words));
    setFlippedIds([]);
    setMatchedIds(new Set());
    setMoves(0);
    setIsLocked(false);
    setCombo(0);
    setBestCombo(0);
    setScore(0);
    setElapsedSeconds(0);
    setFeedback(null);
    roundStartedAt.current = Date.now();
    if (lockTimer.current) clearTimeout(lockTimer.current);
  };

  const starCount = moves <= pairCount + 2 ? 3 : moves <= pairCount + 6 ? 2 : 1;

  return (
    <section className="g2-game-panel g2-match-game" aria-label="เกมจับคู่ HSK1">
      <header className="g2-game-topbar">
        <div>
          <p className="g2-game-kicker">HSK 1 · เปิดไพ่หาคำ</p>
          <h2 className="g2-game-title">จับคู่คำศัพท์</h2>
        </div>
        <div className="g2-game-stats">
          <span>
            คู่ที่จับได้ <b>{matchedCount}/{pairCount}</b>
          </span>
          <span>คะแนน <b>{score}</b></span>
          <span>เวลา <b>{elapsedSeconds} วิ</b></span>
        </div>
      </header>
      <p className="g2-game-desc">แตะไพ่เพื่อเปิด แล้วจับคู่คำจีนกับความหมายภาษาไทยที่ตรงกัน</p>

      <div className="g2-match-hud" aria-label={`จับคู่แล้ว ${matchedCount} จาก ${pairCount} คู่`}>
        <div className="g2-match-progress" aria-hidden="true">
          <i style={{ width: `${progress}%` }} />
        </div>
        <span><b>{Math.round(progress)}%</b> สำเร็จ</span>
        <span className={`g2-combo-badge ${combo > 1 ? "is-hot" : ""}`}>🔥 คอมโบ ×{combo}</span>
      </div>

      <div className="g2-match-feedback" role="status" aria-live="polite">
        {feedback && (
          <span className={`is-${feedback.type}`}>
            {feedback.type === "correct" ? "✓" : "↺"} {feedback.text}
          </span>
        )}
      </div>

      {win ? (
        <div className="g2-game-result">
          <span className="g2-result-emoji" aria-hidden="true">{starCount === 3 ? "🏆" : "🎉"}</span>
          <div className="g2-result-stars" aria-label={`ได้ ${starCount} ดาว`}>
            {[1, 2, 3].map((star) => <span key={star} className={star <= starCount ? "is-earned" : ""}>★</span>)}
          </div>
          <h3>เยี่ยมมาก! จับคู่ครบแล้ว</h3>
          <p>คะแนน {score} · ลองจับคู่ {moves} ครั้ง · {elapsedSeconds} วินาที · คอมโบสูงสุด ×{bestCombo}</p>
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
                aria-pressed={isFlipped}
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
        <button type="button" className={win ? "g2-btn g2-btn-primary" : "g2-btn g2-btn-ghost"} onClick={resetGame}>
          ↻ {win ? "เล่นรอบใหม่" : "เริ่มใหม่"}
        </button>
      </footer>
    </section>
  );
}
