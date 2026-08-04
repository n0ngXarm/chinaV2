import { useEffect, useRef, useState } from "react";

import { playChineseTTS, playSynthSound } from "../../../shared/features/games/gameSound.js";
import { buildSpeedQuestions, scoreForTime } from "./gameData.js";

const HIGH_SCORE_KEY = "huayun_game_high_scores_group2";

function readHighScores() {
  try {
    return JSON.parse(localStorage.getItem(HIGH_SCORE_KEY) || "{}");
  } catch {
    return {};
  }
}

export function Hsk3SpeedQuizGame({ words, onExit }) {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [highScores, setHighScores] = useState(() => readHighScores());
  const startedAtRef = useRef(0);

  useEffect(() => {
    setQuestions(buildSpeedQuestions(words));
    setIndex(0);
    setScore(0);
    setAnswered(null);
  }, [words]);

  const question = questions[index];
  const hasMore = index + 1 < questions.length;

  useEffect(() => {
    startedAtRef.current = performance.now();
  }, [index, questions]);

  const handleAnswer = (option) => {
    if (answered !== null) return;
    const elapsed = performance.now() - startedAtRef.current;
    const isCorrect = option === question.answer;
    let gained = 0;
    if (isCorrect) {
      gained = scoreForTime(elapsed);
      playSynthSound("correct");
      playChineseTTS(question.word.hanzi);
    } else {
      playSynthSound("wrong");
    }
    setScore((value) => value + gained);
    setAnswered({ selected: option, isCorrect, gained });
  };

  const finish = (finalScore) => {
    const next = { ...highScores };
    const best = Math.max(next[question.word.lessonId] || 0, finalScore);
    next[question.word.lessonId] = best;
    setHighScores(next);
    try {
      localStorage.setItem(HIGH_SCORE_KEY, JSON.stringify(next));
    } catch {
      // storage best effort
    }
  };

  const next = () => {
    if (!hasMore) {
      finish(score);
    }
    setIndex((value) => value + 1);
    setAnswered(null);
  };

  if (!question) {
    return (
      <section className="g2-game-panel" aria-label="เกมตอบไว HSK3">
        <p className="g2-game-desc">ไม่มีคำศัพท์สำหรับเกมนี้อีกแล้ว</p>
        <footer className="g2-game-actions">
          <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>← กลับเมนูเกม</button>
        </footer>
      </section>
    );
  }

  const done = answered !== null && !hasMore;
  const bestTotal = Math.max(highScores[question.word.lessonId] || 0, done ? score : 0);

  return (
    <section className="g2-game-panel g2-speed-game" aria-label="เกมตอบไว HSK3">
      <header className="g2-game-topbar">
        <div>
          <p className="g2-game-kicker">HSK 3 · ตอบไว / ทายคำ</p>
          <h2 className="g2-game-title">ทายตัวอักษรให้เร็วที่สุด</h2>
        </div>
        <div className="g2-game-stats">
          <span>ข้อ <b>{index + 1}/{questions.length}</b></span>
          <span>คะแนน <b>{score}</b></span>
        </div>
      </header>
      <p className="g2-game-desc">อ่านความหมายภาษาไทย แล้วเลือกตัวอักษรจีนที่ถูกต้องโดยเร็วที่สุด</p>

      <div className="g2-speed-prompt">
        <p className="g2-speed-thai">{question.word.thai}</p>
        <span className="g2-speed-meta">{question.word.pinyin} · บทที่ {question.word.lessonNumber}</span>
      </div>

      <div className="g2-option-grid is-hanzi">
        {question.options.map((option) => {
          const isAnswer = answered !== null && option === question.answer;
          const isWrongPick = answered !== null && answered.selected === option && !answered.isCorrect;
          return (
            <button
              type="button"
              key={option}
              className={`g2-option-card is-hanzi ${isAnswer ? "is-correct" : ""} ${isWrongPick ? "is-wrong" : ""}`}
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
          <b>{answered.isCorrect ? "ตอบถูก!" : "ยังไม่ถูก"}</b>
          <span>
            {answered.isCorrect
              ? `ได้ +${answered.gained} คะแนน`
              : `คำตอบที่ถูกคือ ${question.answer} (${question.word.pinyin})`}
          </span>
        </div>
      )}

      {done && (
        <div className="g2-game-result">
          <span className="g2-result-emoji" aria-hidden="true">⚡</span>
          <h3>จบเกม!</h3>
          <p>คะแนนรวม {score} · สถิติสูงสุด {bestTotal}</p>
        </div>
      )}

      <footer className="g2-game-actions">
        <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>← กลับเมนูเกม</button>
        {answered !== null && hasMore && (
          <button type="button" className="g2-btn g2-btn-primary" onClick={next}>ข้อถัดไป →</button>
        )}
        {done && (
          <button type="button" className="g2-btn g2-btn-primary" onClick={() => {
            setQuestions(buildSpeedQuestions(words));
            setIndex(0);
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
