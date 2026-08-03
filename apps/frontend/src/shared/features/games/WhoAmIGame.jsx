import { useState, useMemo } from "react";
import { playSynthSound, playChineseTTS } from "./gameSound.js";

export function WhoAmIGame({ gameData, onFinish, onBack }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [hintsUnlocked, setHintsUnlocked] = useState(1);
  const [selectedHanzi, setSelectedHanzi] = useState(null);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);

  const puzzle = gameData.puzzles[currentIdx];

  // Shuffle ตัวเลือกทุกครั้งที่เปลี่ยนคำปริศนา
  const shuffledPuzzleOptions = useMemo(
    () => [...puzzle.options].sort(() => Math.random() - 0.5),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentIdx]
  );

  const unlockNextHint = () => {
    if (hintsUnlocked < puzzle.hints.length) {
      playSynthSound("flip");
      setHintsUnlocked((h) => h + 1);
    }
  };

  const handleGuess = (hanzi) => {
    if (isAnswered) return;
    setSelectedHanzi(hanzi);
    setIsAnswered(true);

    playChineseTTS(puzzle.answerHanzi);

    if (hanzi === puzzle.answerHanzi) {
      playSynthSound("correct");
      const earned = gameData.pointsByHint[hintsUnlocked - 1] || 10;
      setScore((s) => s + earned);
    } else {
      playSynthSound("wrong");
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < gameData.puzzles.length) {
      setCurrentIdx((i) => i + 1);
      setHintsUnlocked(1);
      setSelectedHanzi(null);
      setIsAnswered(false);
    } else {
      playSynthSound("victory");
      onFinish(score);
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
            <span>คำปริศนาที่:</span> <strong>{currentIdx + 1} / {gameData.puzzles.length}</strong>
          </div>
          <div className="game-pill">
            <span>คะแนน:</span> <strong>{score}</strong>
          </div>
        </div>
      </div>

      <div className="whoami-mystery-box">
        <div className="mystery-avatar">🕵️‍♂️</div>
        <h3 className="mystery-title">"ฉันคือคำศัพท์คำไหน?"</h3>
        <p className="text-xs text-muted">ปลดล็อกคำใบ้เท่าที่จำเป็น ยิ่งใช้คำใบ้น้อย ยิ่งได้คะแนนสูง!</p>
      </div>

      <div className="hints-container">
        {puzzle.hints.slice(0, hintsUnlocked).map((hint, idx) => (
          <div key={`hint-${idx}`} className="hint-card animate-scale-up" style={{ borderColor: gameData.accent }}>
            <span className="hint-tag">คำใบ้ {idx + 1}</span>
            <span className="hint-text">{hint}</span>
          </div>
        ))}

        {!isAnswered && hintsUnlocked < puzzle.hints.length && (
          <button type="button" onClick={unlockNextHint} className="unlock-hint-btn">
            🔓 ปลดล็อกคำใบ้ถัดไป (คำใบ้ที่ {hintsUnlocked + 1})
          </button>
        )}
      </div>

      <p className="pool-label mt-4">เลือกคำตอบที่คุณคิดว่าถูกต้อง:</p>
      <div className="whoami-options-grid">
        {shuffledPuzzleOptions.map((optionHanzi) => {
          let btnClass = "";
          if (isAnswered) {
            if (optionHanzi === puzzle.answerHanzi) btnClass = "correct";
            else if (optionHanzi === selectedHanzi) btnClass = "wrong";
          }

          return (
            <button
              key={`whoami-opt-${optionHanzi}`}
              type="button"
              className={`whoami-option-btn ${btnClass}`}
              onClick={() => handleGuess(optionHanzi)}
              disabled={isAnswered}
            >
              <span className="font-serif text-2xl font-bold">{optionHanzi}</span>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="quiz-explanation animate-fade-in">
          {selectedHanzi === puzzle.answerHanzi ? (
            <p className="text-cyan-400 font-bold">
              🎉 ถอดรหัสสำเร็จ! คำคือ <span className="font-serif text-xl">{puzzle.answerHanzi}</span> ({puzzle.answerPinyin} - {puzzle.answerMeaningTh}) +{gameData.pointsByHint[hintsUnlocked - 1]} คะแนน
            </p>
          ) : (
            <p className="text-red-400 font-semibold">
              ❌ ยังไม่ใช่! คำตอบที่แท้จริงคือ <span className="font-serif text-xl">{puzzle.answerHanzi}</span> ({puzzle.answerPinyin} - {puzzle.answerMeaningTh})
            </p>
          )}
        </div>
      )}

      <div className="game-actions">
        <button type="button" onClick={onBack} className="btn-secondary">
          ← หน้าเลือกเกม
        </button>

        {isAnswered && (
          <button
            type="button"
            onClick={handleNext}
            className="btn-primary"
            style={{ background: gameData.accent }}
          >
            {currentIdx + 1 < gameData.puzzles.length ? "คำถัดไป ➔" : "ดูผลคะแนน 🏆"}
          </button>
        )}
      </div>
    </div>
  );
}
