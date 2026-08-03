import { useState, useEffect } from "react";
import { playSynthSound, playChineseTTS } from "./gameSound.js";

export function SentenceBuilderGame({ gameData, onFinish, onBack }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [assembled, setAssembled] = useState([]);
  const [available, setAvailable] = useState([]);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState("building"); // building | correct | incorrect

  const sentence = gameData.sentences[currentIdx];

  useEffect(() => {
    if (sentence) {
      setAssembled([]);
      // Shuffle ใหม่ทุกครั้งที่เปลี่ยนประโยค (ไม่ใช้ sentence.shuffled คงที่)
      setAvailable([...sentence.targetOrder].sort(() => Math.random() - 0.5));
      setStatus("building");
    }
  }, [currentIdx, sentence]);

  const addChip = (word, idx) => {
    if (status !== "building") return;
    playSynthSound("flip");
    playChineseTTS(word);
    const newAvailable = [...available];
    newAvailable.splice(idx, 1);
    setAvailable(newAvailable);
    setAssembled([...assembled, word]);
  };

  const removeChip = (word, idx) => {
    if (status !== "building") return;
    playSynthSound("flip");
    const newAssembled = [...assembled];
    newAssembled.splice(idx, 1);
    setAssembled(newAssembled);
    setAvailable([...available, word]);
  };

  const checkSentence = () => {
    const isCorrect = JSON.stringify(assembled) === JSON.stringify(sentence.targetOrder);
    if (isCorrect) {
      playSynthSound("correct");
      setStatus("correct");
      const nextScore = score + gameData.pointsPerSentence;
      setScore(nextScore);

      playChineseTTS(sentence.targetOrder.join(""));
    } else {
      playSynthSound("wrong");
      setStatus("incorrect");
    }
  };

  const nextSentence = () => {
    if (currentIdx + 1 < gameData.sentences.length) {
      setCurrentIdx((i) => i + 1);
    } else {
      playSynthSound("victory");
      onFinish(score);
    }
  };

  const resetCurrent = () => {
    setAssembled([]);
    // Shuffle ใหม่ทุกครั้งรีเซ็ต
    setAvailable([...sentence.targetOrder].sort(() => Math.random() - 0.5));
    setStatus("building");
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
            <span>ประโยคที่:</span> <strong>{currentIdx + 1} / {gameData.sentences.length}</strong>
          </div>
          <div className="game-pill">
            <span>คะแนน:</span> <strong>{score}</strong>
          </div>
        </div>
      </div>

      <div className="sentence-prompt-card">
        <p className="prompt-meaning">💡 {sentence.meaningTh}</p>
        <p className="prompt-pinyin">{sentence.pinyin}</p>
      </div>

      <div className={`sentence-drop-zone ${status}`}>
        {assembled.length === 0 ? (
          <span className="drop-placeholder">แตะที่คำด้านล่างเพื่อเรียงประโยคที่นี่...</span>
        ) : (
          assembled.map((word, idx) => (
            <button
              key={`assembled-${idx}`}
              type="button"
              className="word-chip active-chip animate-scale-up"
              onClick={() => removeChip(word, idx)}
            >
              {word}
            </button>
          ))
        )}
      </div>

      <div className="sentence-chips-pool">
        <p className="pool-label">คลังคำศัพท์ (แตะเพื่อเลือก):</p>
        <div className="chips-wrapper">
          {available.map((word, idx) => (
            <button
              key={`available-${idx}`}
              type="button"
              className="word-chip pool-chip"
              onClick={() => addChip(word, idx)}
            >
              {word}
            </button>
          ))}
        </div>
      </div>

      {status === "correct" && (
        <div className="feedback-banner success animate-bounce-short">
          <span>🎉 ถูกต้องแล้ว! +{gameData.pointsPerSentence} คะแนน</span>
        </div>
      )}

      {status === "incorrect" && (
        <div className="feedback-banner error">
          <span>❌ ลำดับยังไม่ถูกต้อง ลองเรียงใหม่อีกครั้ง!</span>
        </div>
      )}

      <div className="game-actions">
        <button type="button" onClick={onBack} className="btn-secondary">
          ← หน้าเลือกเกม
        </button>

        {status === "building" && (
          <>
            <button type="button" onClick={resetCurrent} className="btn-secondary">
              🔄 รีเซ็ต
            </button>
            <button
              type="button"
              onClick={checkSentence}
              disabled={assembled.length === 0}
              className="btn-primary"
              style={{ background: gameData.accent }}
            >
              ตรวจประโยค ✓
            </button>
          </>
        )}

        {status !== "building" && (
          <button
            type="button"
            onClick={status === "correct" ? nextSentence : resetCurrent}
            className="btn-primary"
            style={{ background: gameData.accent }}
          >
            {status === "correct" ? (currentIdx + 1 < gameData.sentences.length ? "ประโยคถัดไป ➔" : "ดูผลคะแนน 🏆") : "ลองอีกครั้ง 🔄"}
          </button>
        )}
      </div>
    </div>
  );
}
