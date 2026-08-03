import { useState, useEffect, useRef } from "react";
import { playSynthSound, playChineseTTS } from "./gameSound.js";

export function MemorySequenceGame({ gameData, onFinish, onBack }) {
  const [phase, setPhase] = useState("preview"); // preview | recall | result
  const [timeLeft, setTimeLeft] = useState(7);
  const [placedOrder, setPlacedOrder] = useState([]);
  const [shuffledTray, setShuffledTray] = useState([]);
  const [finalScore, setFinalScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const timerRef = useRef(null);

  // Preview countdown timer
  useEffect(() => {
    if (phase === "preview") {
      setTimeLeft(7);
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            startRecallPhase();
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [phase]);

  const startRecallPhase = () => {
    playSynthSound("flip");
    const tray = [...gameData.wordsSequence].sort(() => Math.random() - 0.5);
    setShuffledTray(tray);
    setPlacedOrder([]);
    setPhase("recall");
  };

  const handleSelectWord = (item) => {
    if (placedOrder.length >= gameData.wordsSequence.length) return;
    playSynthSound("flip");
    playChineseTTS(item.hanzi);
    setPlacedOrder([...placedOrder, item]);
    setShuffledTray(shuffledTray.filter((w) => w.id !== item.id));
  };

  const handleRemoveWord = (item) => {
    playSynthSound("flip");
    setPlacedOrder(placedOrder.filter((w) => w.id !== item.id));
    setShuffledTray([...shuffledTray, item]);
  };

  const evaluateResult = () => {
    let count = 0;
    gameData.wordsSequence.forEach((target, idx) => {
      if (placedOrder[idx] && placedOrder[idx].id === target.id) {
        count++;
      }
    });
    setCorrectCount(count);

    let calculated = 0;
    if (count === 10) calculated = 100;
    else if (count >= 8) calculated = 80;
    else if (count >= 6) calculated = 60;
    else calculated = Math.round((count / 10) * 50);

    setFinalScore(calculated);
    setPhase("result");

    if (calculated >= 80) playSynthSound("victory");
    else if (calculated >= 60) playSynthSound("correct");
    else playSynthSound("wrong");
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
            <span>สถานะ:</span> <strong>{phase === "preview" ? `⏳ จำลำดับ (${timeLeft}s)` : phase === "recall" ? "🧩 เรียงคืน" : "🏆 สรุปผล"}</strong>
          </div>
        </div>
      </div>

      {phase === "preview" && (
        <div className="sequence-preview-stage">
          <div className="timer-bar-container mb-4">
            <div className="timer-bar-fill" style={{ width: `${(timeLeft / 7) * 100}%`, background: gameData.accent }} />
          </div>

          <p className="sequence-guide">👀 จำลำดับคำศัพท์ 10 คำนี้ให้ดี! (ระบบจะซ่อนในอีก {timeLeft} วินาที)</p>

          <div className="sequence-words-grid">
            {gameData.wordsSequence.map((word, idx) => (
              <div key={word.id} className="sequence-card animate-scale-up" style={{ animationDelay: `${idx * 60}ms` }}>
                <span className="word-order-badge">#{idx + 1}</span>
                <span className="word-hanzi font-serif">{word.hanzi}</span>
                <span className="word-pinyin">{word.pinyin}</span>
                <span className="word-meaning">{word.meaningTh}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 text-center">
            <button type="button" onClick={startRecallPhase} className="btn-primary" style={{ background: gameData.accent }}>
              พร้อมแล้ว เริ่มเรียงทันที ➔
            </button>
          </div>
        </div>
      )}

      {phase === "recall" && (
        <div className="sequence-recall-stage">
          <p className="sequence-guide">แตะที่คำศัพท์ด้านล่างเพื่อใส่ลงในช่องลำดับที่ 1 ถึง 10 ให้ถูกต้อง:</p>

          <div className="sequence-slots-container">
            {gameData.wordsSequence.map((_, idx) => {
              const item = placedOrder[idx];
              return (
                <div key={`slot-${idx}`} className="sequence-slot">
                  <span className="slot-num">#{idx + 1}</span>
                  {item ? (
                    <button type="button" className="slot-filled-card" onClick={() => handleRemoveWord(item)}>
                      <span className="font-serif font-bold text-lg">{item.hanzi}</span>
                      <span className="text-xs opacity-75">{item.pinyin}</span>
                    </button>
                  ) : (
                    <span className="slot-empty-text">ว่าง</span>
                  )}
                </div>
              );
            })}
          </div>

          <p className="pool-label mt-6">คลังคำศัพท์ (แตะเพื่อเลือก):</p>
          <div className="sequence-tray-wrapper">
            {shuffledTray.map((word) => (
              <button key={`tray-${word.id}`} type="button" className="word-chip pool-chip font-serif" onClick={() => handleSelectWord(word)}>
                {word.hanzi} <small className="ml-1 opacity-70">({word.pinyin})</small>
              </button>
            ))}
          </div>

          <div className="game-actions mt-6">
            <button type="button" onClick={startRecallPhase} className="btn-secondary">
              🔄 ล้างเรียงใหม่
            </button>
            <button
              type="button"
              onClick={evaluateResult}
              disabled={placedOrder.length < gameData.wordsSequence.length}
              className="btn-primary"
              style={{ background: gameData.accent }}
            >
              ส่งคำตอบและตรวจทาน ✓
            </button>
          </div>
        </div>
      )}

      {phase === "result" && (
        <div className="sequence-result-stage animate-fade-in text-center">
          <div className="score-summary-circle mx-auto my-4" style={{ borderColor: gameData.accent }}>
            <span className="score-num">{finalScore}</span>
            <span className="score-label">คะแนน</span>
          </div>

          <h3 className="text-xl font-bold mb-2">
            จำถูกต้อง {correctCount} / 10 คำ
          </h3>

          <div className="result-details-list my-4 max-w-lg mx-auto text-left">
            {gameData.wordsSequence.map((target, idx) => {
              const placed = placedOrder[idx];
              const isMatch = placed && placed.id === target.id;
              return (
                <div key={`res-${target.id}`} className={`result-row ${isMatch ? "correct" : "wrong"}`}>
                  <span>#{idx + 1} {target.hanzi} ({target.pinyin})</span>
                  <span>{isMatch ? "✅ ถูกต้อง" : `❌ (คุณตอบ: ${placed ? placed.hanzi : "ไม่ได้ตอบ"})`}</span>
                </div>
              );
            })}
          </div>

          <div className="game-actions justify-center mt-6">
            <button type="button" onClick={onBack} className="btn-secondary">
              ← หน้าเลือกเกม
            </button>
            <button type="button" onClick={() => setPhase("preview")} className="btn-primary" style={{ background: gameData.accent }}>
              ลองใหม่อีกครั้ง 🔄
            </button>
            <button type="button" onClick={() => onFinish(finalScore)} className="btn-primary" style={{ background: "var(--accent)" }}>
              บันทึกคะแนน 🏆
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
