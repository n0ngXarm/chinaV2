import React, { useState, useEffect, useRef, useCallback } from "react";
import { playSynthSound } from "../../../shared/features/games/gameSound.js";
import { playChineseTTS } from "../group-3.audio.js";
import { buildPinyinQuestions, evaluateScore } from "./group3GameData.js";
import GameResults from "./GameResults.jsx";

export default function PinyinDashGame({ lesson, onBack }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [lives, setLives] = useState(3);
  const [correctCount, setCorrectCount] = useState(0);
  
  const [status, setStatus] = useState("playing");
  const [timeLeft, setTimeLeft] = useState(60000); // 60s
  const [isTurbo, setIsTurbo] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  
  const timerRef = useRef(null);
  const lastTickTime = useRef(Date.now());

  const initGame = useCallback(() => {
    const q = buildPinyinQuestions(lesson.vocabulary);
    setQuestions(q);
    setCurrentIndex(0);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setLives(3);
    setCorrectCount(0);
    setTimeLeft(60000);
    setStatus("playing");
    setIsTurbo(false);
    setSelectedOption(null);
  }, [lesson.vocabulary]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const handleGameOver = useCallback(() => {
    setStatus("gameover");
    playSynthSound("wrong");
    setIsTurbo(false);
    setTimeout(() => setStatus("results"), 1500);
  }, []);

  useEffect(() => {
    if (status !== "playing" || selectedOption !== null) return;

    lastTickTime.current = Date.now();
    timerRef.current = requestAnimationFrame(updateTimer);

    function updateTimer() {
      const now = Date.now();
      const delta = now - lastTickTime.current;
      lastTickTime.current = now;
      
      // Timer drains 2x fast if not in turbo, normal if in turbo (bonus time)
      const drain = isTurbo ? delta * 0.5 : delta * 1.5;

      setTimeLeft((prev) => {
        const next = prev - drain;
        if (next <= 0) {
          handleGameOver();
          return 0;
        }
        timerRef.current = requestAnimationFrame(updateTimer);
        return next;
      });
    }

    return () => cancelAnimationFrame(timerRef.current);
  }, [status, selectedOption, isTurbo, handleGameOver]);

  const handleOptionClick = (option, index) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(index);
    
    if (option.isCorrect) {
      playSynthSound("correct");
      playChineseTTS(questions[currentIndex].hanzi);
      
      const newCombo = combo + 1;
      setCombo(newCombo);
      setMaxCombo(m => Math.max(m, newCombo));
      setCorrectCount(c => c + 1);
      
      if (newCombo >= 10 && !isTurbo) {
        setIsTurbo(true);
        playSynthSound("victory"); // Turbo sound indicator
      }
      
      let base = 100;
      if (isTurbo) base = 300;
      else if (newCombo >= 5) base = 200;
      
      setScore(s => s + base);
      
      setTimeout(() => {
        setCurrentIndex(i => i + 1);
        setSelectedOption(null);
      }, 500);
    } else {
      playSynthSound("wrong");
      setCombo(0);
      setIsTurbo(false);
      
      setLives(l => {
        const next = l - 1;
        if (next <= 0) setTimeout(handleGameOver, 500);
        else {
          setTimeout(() => {
            setCurrentIndex(i => i + 1);
            setSelectedOption(null);
          }, 800);
        }
        return next;
      });
    }
  };

  if (status === "results") {
    const scoreData = evaluateScore(correctCount, currentIndex + 1, lesson.level);
    return (
      <GameResults
        gameName="Pinyin Dash"
        gameIcon="💨"
        correct={correctCount}
        total={currentIndex + 1}
        hskLevel={lesson.level}
        gameScore={score}
        stats={{ maxCombo, rounds: currentIndex + 1 }}
        leaderboardKey="dash"
        onPlayAgain={initGame}
        onBack={onBack}
        scoreData={scoreData}
      />
    );
  }

  const currentQ = questions[currentIndex];
  if (!currentQ) return null;

  const timerPercent = (timeLeft / 60000) * 100;
  const isUrgent = timerPercent < 20;

  return (
    <div className={`g3-arcade-game ${isTurbo ? 'g3-turbo-mode' : ''}`}>
      <div className="g3-game-header">
        <div className="g3-game-score">{score.toLocaleString()} pts</div>
        {isTurbo ? (
          <div className="g3-game-combo is-active" style={{color: '#ff00ff'}}>⚡ TURBO ⚡</div>
        ) : combo >= 3 ? (
          <div className="g3-game-combo is-active">🔥 x{combo}</div>
        ) : null}
        <div className="g3-game-lives">
          {[1, 2, 3].map(life => (
            <span key={life} className={lives >= life ? "" : "lost"}>❤️</span>
          ))}
        </div>
      </div>

      <div className="g3-game-timer-track">
        <div 
          className={`g3-game-timer-bar ${isUrgent && !isTurbo ? 'urgent' : ''}`}
          style={{ width: `${Math.max(0, timerPercent)}%` }}
        />
      </div>

      <div className="g3-game-stage">
        <div className="g3-game-question">
          <h2 className="g3-game-hanzi" key={currentIndex}>{currentQ.hanzi}</h2>
          <p className="g3-game-meaning" style={{ marginTop: '0.5rem' }}>{currentQ.th}</p>
        </div>

        <div className="g3-game-options" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {currentQ.options.map((opt, i) => {
            let className = "g3-game-option";
            if (selectedOption !== null) {
              if (opt.isCorrect) className += " correct";
              else if (selectedOption === i) className += " wrong";
            }
            return (
              <button
                key={i}
                className={className}
                style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', letterSpacing: '1px' }}
                onClick={() => handleOptionClick(opt, i)}
                disabled={selectedOption !== null}
              >
                {opt.text}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
