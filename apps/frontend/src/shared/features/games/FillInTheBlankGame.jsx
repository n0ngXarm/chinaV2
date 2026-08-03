import { useState, useMemo } from "react";
import { playSynthSound, playChineseTTS } from "./gameSound.js";

export function FillInTheBlankGame({ gameData, onFinish, onBack }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);

  const question = gameData.questions[currentIdx];

  // Shuffle options ทุกครั้งที่เปลี่ยนข้อ
  const shuffledOptions = useMemo(
    () => [...question.options].sort(() => Math.random() - 0.5),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentIdx]
  );

  const handleSelect = (option) => {
    if (isAnswered) return;
    setSelectedOpt(option);
    setIsAnswered(true);

    playChineseTTS(option.text);

    if (option.isCorrect) {
      playSynthSound("correct");
      setScore((s) => s + gameData.pointsPerQuestion);
    } else {
      playSynthSound("wrong");
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < gameData.questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOpt(null);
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
            <span>ข้อที่:</span> <strong>{currentIdx + 1} / {gameData.questions.length}</strong>
          </div>
          <div className="game-pill">
            <span>คะแนน:</span> <strong>{score}</strong>
          </div>
        </div>
      </div>

      <div className="quiz-question-box">
        <h3 className="question-sentence font-serif">{question.sentence}</h3>
        <p className="question-pinyin">{question.pinyin}</p>
        <p className="question-meaning">🇹🇭 {question.meaningTh}</p>
      </div>

      <div className="options-grid">
        {shuffledOptions.map((opt, idx) => {
          let stateClass = "";
          if (isAnswered) {
            if (opt.isCorrect) stateClass = "correct";
            else if (selectedOpt === opt) stateClass = "wrong";
          }

          return (
            <button
              key={`opt-${idx}`}
              type="button"
              className={`quiz-option-btn ${stateClass}`}
              onClick={() => handleSelect(opt)}
              disabled={isAnswered}
            >
              <span className="opt-text">{opt.text}</span>
              {isAnswered && (
                <span className="opt-note">{opt.note}</span>
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="quiz-explanation animate-fade-in">
          {selectedOpt?.isCorrect ? (
            <p className="text-green-400 font-semibold">🎉 เก่งมาก! ตอบถูกต้อง (+{gameData.pointsPerQuestion} คะแนน)</p>
          ) : (
            <p className="text-red-400 font-semibold">
              💡 คำตอบที่ถูกต้องคือ: <strong className="underline">{question.options.find(o => o.isCorrect)?.text}</strong> ({question.options.find(o => o.isCorrect)?.note})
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
            {currentIdx + 1 < gameData.questions.length ? "ข้อถัดไป ➔" : "สรุปผลคะแนน 🏆"}
          </button>
        )}
      </div>
    </div>
  );
}
