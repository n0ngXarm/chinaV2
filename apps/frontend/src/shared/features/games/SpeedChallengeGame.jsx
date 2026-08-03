import { useState, useEffect, useRef, useMemo } from "react";
import { playSynthSound, playChineseTTS } from "./gameSound.js";

export function SpeedChallengeGame({ gameData, onFinish, onBack }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(gameData.timeLimitSec);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const timerRef = useRef(null);
  const question = gameData.questions[currentIdx];

  // Shuffle options + อัปเดต correctIndex ให้ตามตำแหน่งใหม่ ทุกครั้งที่เปลี่ยนข้อ
  const { shuffledOpts, shuffledCorrectIdx } = useMemo(() => {
    const originalCorrectText = question.options[question.correctIndex];
    const opts = [...question.options].sort(() => Math.random() - 0.5);
    return {
      shuffledOpts: opts,
      shuffledCorrectIdx: opts.indexOf(originalCorrectText),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIdx]);

  // Timer loop
  useEffect(() => {
    if (isAnswered) return;
    setTimeLeft(gameData.timeLimitSec);

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleTimeout();
          return 0;
        }
        playSynthSound("tick");
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [currentIdx, isAnswered]);

  const handleTimeout = () => {
    setIsAnswered(true);
    setCombo(0);
    playSynthSound("wrong");
  };

  const handleAnswer = (idx) => {
    if (isAnswered) return;
    clearInterval(timerRef.current);
    setSelectedIdx(idx);
    setIsAnswered(true);

    playChineseTTS(question.word);

    if (idx === shuffledCorrectIdx) {
      playSynthSound("correct");
      const currentCombo = combo + 1;
      setCombo(currentCombo);
      const points = gameData.basePoints + (currentCombo > 1 ? gameData.comboBonus : 0);
      setScore((s) => s + points);
    } else {
      playSynthSound("wrong");
      setCombo(0);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < gameData.questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
      setIsAnswered(false);
    } else {
      playSynthSound("victory");
      onFinish(score);
    }
  };

  const timePct = (timeLeft / gameData.timeLimitSec) * 100;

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
          {combo > 1 && (
            <div className="game-pill combo-pill animate-pulse">
              🔥 Combo <strong>x{combo}</strong>
            </div>
          )}
          <div className="game-pill">
            <span>คะแนน:</span> <strong>{score}</strong>
          </div>
        </div>
      </div>

      {/* Countdown Progress Bar */}
      <div className="timer-bar-container">
        <div
          className={`timer-bar-fill ${timeLeft <= 2 ? "urgent" : ""}`}
          style={{ width: `${timePct}%`, background: gameData.accent }}
        />
        <span className="timer-counter">{timeLeft}s</span>
      </div>

      <div className="speed-target-box">
        <span className="speed-hanzi font-serif">{question.word}</span>
        <span className="speed-pinyin">{question.pinyin}</span>
        <p className="speed-question">{question.questionTh}</p>
      </div>

      <div className="speed-options-grid">
        {shuffledOpts.map((opt, idx) => {
          let btnClass = "";
          if (isAnswered) {
            if (idx === shuffledCorrectIdx) btnClass = "correct";
            else if (idx === selectedIdx) btnClass = "wrong";
          }

          return (
            <button
              key={`speed-opt-${idx}`}
              type="button"
              className={`speed-option-btn ${btnClass}`}
              onClick={() => handleAnswer(idx)}
              disabled={isAnswered}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="quiz-explanation animate-fade-in">
          {selectedIdx === shuffledCorrectIdx ? (
            <p className="text-amber-400 font-bold">
              ⚡ ตอบถูกอย่างรวดเร็ว! +{gameData.basePoints} {combo > 1 ? `(+${gameData.comboBonus} Combo Bonus!)` : ""}
            </p>
          ) : timeLeft === 0 ? (
            <p className="text-red-400 font-semibold">⏰ หมดเวลา! คำตอบที่ถูกคือ: {shuffledOpts[shuffledCorrectIdx]}</p>
          ) : (
            <p className="text-red-400 font-semibold">❌ ตอบผิด! คำตอบที่ถูกคือ: {shuffledOpts[shuffledCorrectIdx]}</p>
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
            {currentIdx + 1 < gameData.questions.length ? "ข้อถัดไป (สปีด!) ⚡" : "ดูสรุปคะแนน 🏆"}
          </button>
        )}
      </div>
    </div>
  );
}
