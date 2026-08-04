import { useEffect, useRef, useState } from "react";

import { playChineseTTS, playSynthSound } from "../../../shared/features/games/gameSound.js";
import { buildSpeedQuestions, scoreForTime } from "./gameData.js";

const HIGH_SCORE_KEY = "huayun_game_high_scores_group2";
const LEADERBOARD_KEY = "huayun_game_speed_leaderboard_group2";
const PLAYER_NAME_KEY = "huayun_game_player_name";
const QUESTION_TIME_LIMIT = 15; // 15 seconds per question for relaxed & accurate assessment

function readHighScores() {
  try {
    return JSON.parse(localStorage.getItem(HIGH_SCORE_KEY) || "{}");
  } catch {
    return {};
  }
}

function readLeaderboard() {
  try {
    const data = JSON.parse(localStorage.getItem(LEADERBOARD_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveLeaderboard(list) {
  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(list));
  } catch {
    // storage best effort
  }
}

function readPlayerName() {
  try {
    return localStorage.getItem(PLAYER_NAME_KEY) || "ผู้เข้าทดสอบ";
  } catch {
    return "ผู้เข้าทดสอบ";
  }
}

export function Hsk3SpeedQuizGame({ words, onExit }) {
  const [gameState, setGameState] = useState("intro"); // 'intro' | 'playing' | 'gameover'
  const [playerName, setPlayerName] = useState(() => readPlayerName());
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_LIMIT);
  const [highScores, setHighScores] = useState(() => readHighScores());
  const [leaderboard, setLeaderboard] = useState(() => readLeaderboard());
  const [currentRank, setCurrentRank] = useState(null);

  const startedAtRef = useRef(0);
  const timerRef = useRef(null);
  const autoNextTimerRef = useRef(null);
  const panelRef = useRef(null);

  const clearAutoNextTimer = () => {
    if (autoNextTimerRef.current) {
      clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = null;
    }
  };

  const scrollToPanelTop = () => {
    setTimeout(() => {
      if (panelRef.current) {
        panelRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 50);
  };

  const startGame = () => {
    clearAutoNextTimer();
    if (timerRef.current) clearInterval(timerRef.current);
    const qList = buildSpeedQuestions(words);
    setQuestions(qList);
    setIndex(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setCorrectCount(0);
    setAnswered(null);
    setTimeLeft(QUESTION_TIME_LIMIT);
    setCurrentRank(null);
    setGameState("playing");
    startedAtRef.current = performance.now();
    scrollToPanelTop();
  };

  const question = questions[index];
  const hasMore = index + 1 < questions.length;

  useEffect(() => {
    if (gameState !== "playing" || !question) {
      if (timerRef.current) clearInterval(timerRef.current);
      clearAutoNextTimer();
      return;
    }

    if (answered !== null) {
      if (timerRef.current) clearInterval(timerRef.current);
      // ตั้งเวลาเปลี่ยนหน้าไปข้อถัดให้อัตโนมัติใน 10 วินาที เพื่อให้ผู้เรียนมีเวลาอ่านเฉลยคำตอบอย่างเต็มที่
      autoNextTimerRef.current = setTimeout(() => {
        nextQuestion();
      }, 10000);

      return () => clearAutoNextTimer();
    }

    startedAtRef.current = performance.now();
    setTimeLeft(QUESTION_TIME_LIMIT);

    timerRef.current = setInterval(() => {
      const elapsed = (performance.now() - startedAtRef.current) / 1000;
      const remaining = Math.max(0, QUESTION_TIME_LIMIT - elapsed);
      setTimeLeft(remaining);

      if (remaining <= 0) {
        clearInterval(timerRef.current);
        handleTimeout();
      }
    }, 50);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [index, question, answered, gameState]);

  const handleNameChange = (e) => {
    const val = e.target.value;
    setPlayerName(val);
    try {
      localStorage.setItem(PLAYER_NAME_KEY, val);
    } catch {
      // storage best effort
    }
  };

  const handleTimeout = () => {
    if (answered !== null) return;
    playSynthSound("wrong");
    setStreak(0);
    setAnswered({
      selected: null,
      isCorrect: false,
      gained: 0,
      isTimeout: true,
    });

    // ออกเสียงศัพท์ภาษาจีนทันทีเมื่อเฉลย/หมดเวลา
    if (question?.word?.hanzi) {
      playChineseTTS(question.word.hanzi);
    }
  };

  const handleAnswer = (option) => {
    if (answered !== null) return;
    if (timerRef.current) clearInterval(timerRef.current);

    const elapsedMs = performance.now() - startedAtRef.current;
    const isCorrect = option === question.answer;

    let gained = 0;
    if (isCorrect) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setMaxStreak((prev) => Math.max(prev, nextStreak));
      setCorrectCount((c) => c + 1);

      const multiplier = 1 + Math.min(1.0, (nextStreak - 1) * 0.2);
      const baseGained = scoreForTime(elapsedMs);
      gained = Math.round(baseGained * multiplier);

      playSynthSound("correct");
    } else {
      setStreak(0);
      playSynthSound("wrong");
    }

    // ออกเสียงศัพท์ภาษาจีนทันทีเมื่อตอบคำถามเสร็จทุกกรณี
    if (question?.word?.hanzi) {
      playChineseTTS(question.word.hanzi);
    }

    setScore((val) => val + gained);
    setAnswered({
      selected: option,
      isCorrect,
      gained,
      isTimeout: false,
    });
  };

  const finishGame = (finalScore, finalMaxStreak) => {
    clearAutoNextTimer();
    if (timerRef.current) clearInterval(timerRef.current);
    const lessonId = question?.word?.lessonId || "group2_hsk3";

    const nextHighs = { ...highScores };
    const best = Math.max(nextHighs[lessonId] || 0, finalScore);
    nextHighs[lessonId] = best;
    setHighScores(nextHighs);
    try {
      localStorage.setItem(HIGH_SCORE_KEY, JSON.stringify(nextHighs));
    } catch {
      // storage best effort
    }

    const today = new Date().toISOString().split("T")[0];
    const newEntry = {
      id: `score-${Date.now()}`,
      name: playerName.trim() || "ผู้เข้าทดสอบ",
      score: finalScore,
      date: today,
      maxStreak: finalMaxStreak,
    };

    const updatedLb = [...leaderboard, newEntry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    setLeaderboard(updatedLb);
    saveLeaderboard(updatedLb);

    const rankIdx = updatedLb.findIndex((e) => e.id === newEntry.id);
    if (rankIdx >= 0 && rankIdx < 5) {
      setCurrentRank(rankIdx + 1);
    } else {
      setCurrentRank(null);
    }

    setGameState("gameover");
    scrollToPanelTop();
  };

  const nextQuestion = () => {
    clearAutoNextTimer();
    if (!hasMore) {
      finishGame(score, maxStreak);
      return;
    }
    setIndex((v) => v + 1);
    setAnswered(null);
    scrollToPanelTop();
  };

  if (gameState === "intro") {
    const lessonId = words[0]?.lessonId || "group2_hsk3";
    const personalBest = highScores[lessonId] || 0;

    return (
      <section ref={panelRef} className="g2-game-panel g2-speed-game g2-speed-intro" aria-label="แบบทดสอบสปีด HSK3">
        <header className="g2-game-topbar">
          <div>
            <p className="g2-game-kicker">HSK 3 · Vocabulary Assessment</p>
            <h2 className="g2-game-title">แบบทดสอบความเร็วและการจดจำคำศัพท์ HSK 3</h2>
          </div>
          <div className="g2-game-stats">
            <span>สถิติสูงสุดส่วนตัว: <b>{personalBest}</b> คะแนน</span>
          </div>
        </header>

        <p className="g2-game-desc">
          ประเมินความแม่นยำและความเร็วในการระบุคำศัพท์ HSK 3 โดยโจทย์จะสลับ 3 รูปแบบ (ตัวอักษรจีน➔ความหมายไทย, ความหมายไทย➔ตัวอักษรจีน และ พินอิน➔ความหมายไทย) ให้เวลาข้อละ {QUESTION_TIME_LIMIT} วินาที
        </p>

        <div className="g2-player-name-box">
          <label htmlFor="speed-player-name" className="g2-player-label">
            ชื่อผู้เข้าทดสอบ (สำหรับบันทึกในตารางอันดับสถิติ):
          </label>
          <input
            id="speed-player-name"
            type="text"
            className="g2-player-input"
            value={playerName}
            onChange={handleNameChange}
            placeholder="กรอกชื่อของคุณที่นี่..."
            maxLength={25}
          />
        </div>

        <div className="g2-game-actions g2-center-actions g2-intro-cta" style={{ margin: "1.25rem 0 1.75rem" }}>
          <button type="button" className="g2-btn g2-btn-primary g2-btn-play-hero" onClick={startGame}>
            <span>เริ่มทำแบบทดสอบ</span>
          </button>
          <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>
            กลับเมนูหลัก
          </button>
        </div>

        <LeaderboardCard leaderboard={leaderboard.slice(0, 5)} currentRank={null} />
      </section>
    );
  }

  if (gameState === "gameover") {
    const lessonId = question?.word?.lessonId || "group2_hsk3";
    const bestTotal = Math.max(highScores[lessonId] || 0, score);
    const accuracy = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

    let gradeTitle = "ทำแบบทดสอบเสร็จสิ้น";
    let gradeDesc = "ระดับความแม่นยำผ่านเกณฑ์มาตรฐาน";
    if (accuracy >= 90) {
      gradeTitle = "ผลการประเมิน: ดีเยี่ยม (Excellent)";
      gradeDesc = "มีความเชี่ยวชาญและการตอบสนองต่อคำศัพท์ HSK 3 ในระดับสูงมาก";
    } else if (accuracy >= 70) {
      gradeTitle = "ผลการประเมิน: ดี (Good)";
      gradeDesc = "มีความเข้าใจคำศัพท์ HSK 3 และตอบสนองได้รวดเร็วในระดับดี";
    } else {
      gradeTitle = "ผลการประเมิน: ผ่านการทดสอบ (Passed)";
      gradeDesc = "ควรหมั่นทบทวนความหมายและตัวอักษรจีนเพื่อเพิ่มความแม่นยำ";
    }

    return (
      <section ref={panelRef} className="g2-game-panel g2-speed-game g2-speed-results" aria-label="สรุปผลการประเมิน">
        <header className="g2-game-topbar">
          <div>
            <p className="g2-game-kicker">HSK 3 · Assessment Summary</p>
            <h2 className="g2-game-title">สรุปผลการทำแบบทดสอบ</h2>
          </div>
        </header>

        <div className="g2-game-result g2-result-hero">
          <h3>{gradeTitle}</h3>
          <p className="g2-result-subtitle">{gradeDesc}</p>

          <div className="g2-score-badge-box">
            <div className="g2-score-pill">
              <span>คะแนนรวม</span>
              <strong>{score}</strong>
            </div>
            <div className="g2-score-pill">
              <span>ตอบถูกต่อเนื่องสูงสุด</span>
              <strong>{maxStreak} ข้อ</strong>
            </div>
            <div className="g2-score-pill">
              <span>ความแม่นยำ</span>
              <strong>{correctCount}/{questions.length} ({accuracy}%)</strong>
            </div>
            <div className="g2-score-pill">
              <span>สถิติสูงสุดส่วนตัว</span>
              <strong>{bestTotal}</strong>
            </div>
          </div>

          {currentRank && (
            <div className="g2-rank-announcement">
              <span>ติดอันดับในตารางสถิติผู้เข้าทดสอบ</span>
              <strong>อันดับที่ {currentRank} บน Leaderboard</strong>
            </div>
          )}
        </div>

        <LeaderboardCard leaderboard={leaderboard.slice(0, 5)} currentRank={currentRank} />

        <footer className="g2-game-actions g2-center-actions" style={{ marginTop: "1.5rem" }}>
          <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>
            กลับเมนูหลัก
          </button>
          <button type="button" className="g2-btn g2-btn-primary g2-btn-play-hero" onClick={startGame}>
            <span>ทำแบบทดสอบอีกครั้ง</span>
          </button>
        </footer>
      </section>
    );
  }

  if (!question) {
    return (
      <section ref={panelRef} className="g2-game-panel" aria-label="แบบทดสอบ HSK3">
        <p className="g2-game-desc">ไม่มีรายการคำศัพท์สำหรับแบบทดสอบนี้</p>
        <footer className="g2-game-actions">
          <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>กลับเมนูหลัก</button>
        </footer>
      </section>
    );
  }

  const timePercent = (timeLeft / QUESTION_TIME_LIMIT) * 100;
  const isUrgent = timeLeft < 3.0;

  return (
    <section ref={panelRef} className="g2-game-panel g2-speed-game" aria-label="แบบทดสอบความเร็ว HSK 3">
      <header className="g2-game-topbar">
        <div>
          <p className="g2-game-kicker">{question.typeLabel || "HSK 3 · แบบทดสอบความเร็ว"}</p>
          <h2 className="g2-game-title">คำถามข้อที่ {index + 1} จาก {questions.length}</h2>
        </div>
        <div className="g2-game-stats">
          <span>คะแนน <b>{score}</b></span>
          {streak > 1 && <span className="g2-streak-chip">ตอบถูกต่อเนื่อง x{streak}</span>}
        </div>
      </header>

      <div className="g2-speed-timer-container">
        <div className="g2-speed-timer-header">
          <span className="g2-timer-label">เวลาที่เหลือในการตอบ</span>
          <span className={`g2-timer-text ${isUrgent ? "is-urgent" : ""}`}>
            {timeLeft.toFixed(1)} วินาที
          </span>
        </div>
        <div className="g2-speed-timer-track">
          <div
            className={`g2-speed-timer-fill ${isUrgent ? "is-urgent" : ""}`}
            style={{ width: `${timePercent}%` }}
          />
        </div>
      </div>

      <div className="g2-speed-prompt">
        <p className="g2-speed-thai">{question.promptText}</p>
        <div className="g2-speed-meta-row">
          <span className="g2-speed-meta">{question.promptSub}</span>
          <button
            type="button"
            className="g2-sound-btn"
            onClick={() => playChineseTTS(question.word.hanzi)}
            title="ฟังเสียงอ่านภาษาจีน"
          >
            ฟังเสียงอ่าน
          </button>
        </div>
      </div>

      <div className="g2-option-grid">
        {question.options.map((option) => {
          const isAnswer = answered !== null && option === question.answer;
          const isWrongPick = answered !== null && answered.selected === option && !answered.isCorrect;
          const isHanzi = /[\u4e00-\u9fa5]/.test(option);

          return (
            <button
              type="button"
              key={option}
              className={`g2-option-card ${isHanzi ? "is-hanzi" : ""} ${isAnswer ? "is-correct" : ""} ${isWrongPick ? "is-wrong" : ""}`}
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
          <b>
            {answered.isCorrect
              ? "คำตอบถูกต้อง"
              : answered.isTimeout
              ? "หมดเวลาในการตอบ"
              : "คำตอบยังไม่ถูกต้อง"}
          </b>
          <span>
            {answered.isCorrect
              ? `ได้รับคะแนน +${answered.gained} คะแนน ${streak > 1 ? `(โบนัสตอบถูกต่อเนื่อง x${streak})` : ""}`
              : `คำตอบที่ถูกต้องคือ "${question.answer}" (${question.word.hanzi} - ${question.word.pinyin}: ${question.word.thai})`}
          </span>
        </div>
      )}

      <footer className="g2-game-actions">
        <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>กลับเมนูหลัก</button>
        {answered !== null && (
          <button type="button" className="g2-btn g2-btn-primary g2-btn-formal" onClick={nextQuestion}>
            <span>{hasMore ? "ข้อถัดไป ➔" : "สรุปผลการทดสอบ"}</span>
          </button>
        )}
      </footer>
    </section>
  );
}

function LeaderboardCard({ leaderboard, currentRank }) {
  const rankLabels = ["อันดับ 1", "อันดับ 2", "อันดับ 3", "อันดับ 4", "อันดับ 5"];

  return (
    <div className="g2-leaderboard-card">
      <div className="g2-leaderboard-header">
        <h4>ตารางอันดับสถิติผู้เข้าทดสอบ Top 5 Rankings</h4>
      </div>

      {leaderboard.length === 0 ? (
        <div className="g2-lb-empty-box">
          <p className="g2-lb-empty-title">ยังไม่มีสถิติผู้เข้าทำแบบทดสอบ</p>
          <p className="g2-lb-empty-sub">ร่วมประเดิมเป็นคนแรก โดยกรอกชื่อแล้วเริ่มทำแบบทดสอบเพื่อบันทึกสถิติ</p>
        </div>
      ) : (
        <ul className="g2-leaderboard-list">
          {leaderboard.map((item, idx) => {
            const rankLabel = rankLabels[idx] || `อันดับ ${idx + 1}`;
            const isHighlight = currentRank === idx + 1;

            return (
              <li
                key={item.id || idx}
                className={`g2-leaderboard-item ${idx < 3 ? `is-top-${idx + 1}` : ""} ${
                  isHighlight ? "is-current-user" : ""
                }`}
              >
                <span className="g2-lb-rank-badge">{rankLabel}</span>
                <div className="g2-lb-user-info">
                  <strong className="g2-lb-name">{item.name}</strong>
                  {item.maxStreak > 0 && (
                    <span className="g2-lb-streak">ตอบถูกต่อเนื่อง {item.maxStreak} ข้อ</span>
                  )}
                </div>
                <div className="g2-lb-score-box">
                  <span className="g2-lb-score">{item.score.toLocaleString()}</span>
                  <span className="g2-lb-pts">คะแนน</span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}


