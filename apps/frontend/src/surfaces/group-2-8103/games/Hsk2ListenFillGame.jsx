import { useEffect, useMemo, useState } from "react";

import { playChineseTTS, playSynthSound } from "../../../shared/features/games/gameSound.js";
import { buildListenQuestions } from "./gameData.js";

const MAX_REPLAYS = 3;

export function Hsk2ListenFillGame({ words, onExit }) {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [replays, setReplays] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(null);

  const wordsKey = words.map((w) => w.hanzi).join(",");

  useEffect(() => {
    setQuestions(buildListenQuestions(words));
    setIndex(0);
    setReplays(0);
    setScore(0);
    setAnswered(null);
  }, [wordsKey]);

  const question = questions[index];
  const hasMore = index + 1 < questions.length;

  const handleListen = () => {
    if (question) playChineseTTS(question.word.hanzi);
  };

  const handleReplay = () => {
    if (replays >= MAX_REPLAYS) return;
    playChineseTTS(question.word.hanzi);
    setReplays((count) => count + 1);
    playSynthSound("tick");
  };

  const handleAnswer = (option) => {
    if (answered !== null) return;
    const isCorrect = option === question.answer;
    if (isCorrect) {
      playSynthSound("correct");
      setScore((value) => value + 10);
    } else {
      playSynthSound("wrong");
    }
    setAnswered({ selected: option, isCorrect });
  };

  const next = () => {
    setIndex((value) => value + 1);
    setReplays(0);
    setAnswered(null);
  };

  if (!question) {
    return (
      <section className="g2-game-panel" aria-label="เกมฟังแล้วเติม HSK2">
        <p className="g2-game-desc">ไม่มีคำศัพท์สำหรับเกมนี้อีกแล้ว</p>
        <footer className="g2-game-actions">
          <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>← กลับเมนูเกม</button>
        </footer>
      </section>
    );
  }

  const done = answered !== null && !hasMore;

  return (
    <section className="g2-game-panel g2-listen-game" aria-label="เกมฟังแล้วเติม HSK2">
      <header className="g2-game-topbar">
        <div>
          <p className="g2-game-kicker">HSK 2 · ฟังเสียง + ความหมาย</p>
          <h2 className="g2-game-title">ฟังแล้วเลือกคำแปลไทย</h2>
        </div>
        <div className="g2-game-stats">
          <span>ข้อ <b>{index + 1}/{questions.length}</b></span>
          <span>คะแนน <b>{score}</b></span>
        </div>
      </header>
      <p className="g2-game-desc">ฟังเสียงคำศัพท์ แล้วเลือกความหมายภาษาไทยที่ถูกต้อง (ฟังซ้ำได้อีก {Math.max(0, MAX_REPLAYS - replays)} ครั้ง)</p>

      <div className="g2-listen-stage">
        <button type="button" className="g2-listen-button" onClick={handleReplay} aria-label="เล่นเสียงคำศัพท์">
          <span className="g2-listen-char" aria-hidden="true">{question.word.hanzi}</span>
          <span className="g2-listen-icon-sub" aria-hidden="true">🔊</span>
        </button>
        <span className="g2-listen-hint">แตะเพื่อฟังเสียงคำศัพท์ ({question.word.pinyin})</span>
      </div>

      <div className="g2-option-grid">
        {question.options.map((option) => {
          const isAnswer = answered !== null && option === question.answer;
          const isWrongPick = answered !== null && answered.selected === option && !answered.isCorrect;
          return (
            <button
              type="button"
              key={option}
              className={`g2-option-card ${isAnswer ? "is-correct" : ""} ${isWrongPick ? "is-wrong" : ""}`}
              onClick={() => handleAnswer(option)}
              disabled={answered !== null}
            >
              {option}
            </button>
          );
        })}
      </div>

      {answered !== null && (
        <div className={`g2-feedback ${answered.isCorrect ? "is-correct" : "is-wrong"}`}>
          <b>{answered.isCorrect ? "ถูกต้อง!" : "ยังไม่ถูก"}</b>
          <span>
            คำตอบที่ถูกคือ <b>{question.answer}</b> (พินอิน: <i>{question.word.pinyin}</i>)
            {answered.isCorrect && (
              <button type="button" className="g2-inline-listen" onClick={() => playChineseTTS(question.word.hanzi)}>
                ฟังอีกครั้ง 🔊
              </button>
            )}
          </span>
        </div>
      )}

      {done && (
        <div className="g2-game-result">
          <span className="g2-result-emoji" aria-hidden="true">🎉</span>
          <h3>จบเกม!</h3>
          <p>คะแนนรวม {score} / {questions.length * 10}</p>
        </div>
      )}

      <footer className="g2-game-actions">
        <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>← กลับเมนูเกม</button>
        {answered !== null && hasMore && (
          <button type="button" className="g2-btn g2-btn-primary" onClick={next}>ข้อถัดไป →</button>
        )}
        {done && (
          <button type="button" className="g2-btn g2-btn-primary" onClick={() => {
            setQuestions(buildListenQuestions(words));
            setIndex(0);
            setReplays(0);
            setScore(0);
            setAnswered(null);
          }}>
            เล่นใหม่
          </button>
        )}
      </footer>
    </section>
  );
}
