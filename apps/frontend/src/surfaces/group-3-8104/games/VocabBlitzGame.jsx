import React, { useState, useEffect, useRef, useCallback } from "react";
import { playSynthSound } from "../../../shared/features/games/gameSound.js";
import { playChineseTTS } from "../group-3.audio.js";
import { buildBlitzQuestions, evaluateScore } from "./group3GameData.js";
import GameResults from "./GameResults.jsx";

export default function VocabBlitzGame({ lesson, onBack }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [lives, setLives] = useState(3);
  const [status, setStatus] = useState("playing"); // playing, gameover, results
  const [correctCount, setCorrectCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5000);
  const [timerSpeed, setTimerSpeed] = useState(5000); // 5s initially
  const [selectedOption, setSelectedOption] = useState(null);
  
  const timerRef = useRef(null);
  const lastTickTime = useRef(Date.now());

  const initGame = useCallback(() => {
    const q = buildBlitzQuestions(lesson.vocabulary);
    setQuestions(q);
    setCurrentIndex(0);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setLives(3);
    setCorrectCount(0);
    setTimerSpeed(5000);
    setTimeLeft(5000);
    setStatus("playing");
    setSelectedOption(null);
  }, [lesson.vocabulary]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const handleGameOver = useCallback(() => {
    setStatus("gameover");
    playSynthSound("wrong");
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

      setTimeLeft((prev) => {
        const next = prev - delta;
        if (next <= 0) {
          handleTimeout();
          return 0;
        }
        timerRef.current = requestAnimationFrame(updateTimer);
        return next;
      });
    }

    return () => cancelAnimationFrame(timerRef.current);
  }, [status, selectedOption, timerSpeed]);

  const handleTimeout = () => {
    playSynthSound("wrong");
    setCombo(0);
    setLives(l => {
      const nextLives = l - 1;
      if (nextLives <= 0) handleGameOver();
      else nextQuestion();
      return nextLives;
    });
  };

  const handleOptionClick = (option, index) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(index);
    const isCorrect = option.isCorrect;
    
    if (isCorrect) {
      playSynthSound("correct");
      playChineseTTS(questions[currentIndex].hanzi);
      
      const newCombo = combo + 1;
      setCombo(newCombo);
      setMaxCombo(m => Math.max(m, newCombo));
      setCorrectCount(c => c + 1);
      
      let multiplier = 1;
      if (newCombo >= 12) multiplier = 5;
      else if (newCombo >= 8) multiplier = 3;
      else if (newCombo >= 5) multiplier = 2;
      else if (newCombo >= 3) multiplier = 1.5;
      
      const timeBonus = timeLeft > timerSpeed * 0.5 ? 1.5 : 1;
      setScore(s => s + Math.round(100 * multiplier * timeBonus));
      
      setTimeout(nextQuestion, 800);
    } else {
      playSynthSound("wrong");
      setCombo(0);
      setLives(l => {
        const nextLives = l - 1;
        if (nextLives <= 0) setTimeout(handleGameOver, 800);
        else setTimeout(nextQuestion, 800);
        return nextLives;
      });
    }
  };

  const nextQuestion = () => {
    setSelectedOption(null);
    setCurrentIndex(i => i + 1);
    
    // Ramp difficulty
    const nextQIdx = currentIndex + 1;
    let newSpeed = timerSpeed;
    if (nextQIdx === 5) newSpeed = 4000;
    else if (nextQIdx === 10) newSpeed = 3500;
    else if (nextQIdx >= 15) newSpeed = 3000;
    
    setTimerSpeed(newSpeed);
    setTimeLeft(newSpeed);
  };

  if (status === "results") {
    const scoreData = evaluateScore(correctCount, currentIndex + 1, lesson.level);
    return (
      <GameResults
        gameName="Vocab Blitz"
        gameIcon="🔥"
        correct={correctCount}
        total={currentIndex + 1}
        hskLevel={lesson.level}
        gameScore={score}
        stats={{ maxCombo, rounds: currentIndex + 1 }}
        leaderboardKey="blitz"
        onPlayAgain={initGame}
        onBack={onBack}
        scoreData={scoreData}
      />
    );
  }

  const currentQ = questions[currentIndex];
  if (!currentQ) return null;

  const timerPercent = (timeLeft / timerSpeed) * 100;
  const isUrgent = timerPercent < 25;
  const isWarning = timerPercent < 50 && !isUrgent;

  return (
    <div className="g3-arcade-game">
      <div className="g3-game-header">
        <div className="g3-game-score">{score.toLocaleString()} pts</div>
        {combo >= 3 && <div className="g3-game-combo is-active">🔥 x{combo}</div>}
        <div className="g3-game-lives">
          {[1, 2, 3].map(life => (
            <span key={life} className={lives >= life ? "" : "lost"}>❤️</span>
          ))}
        </div>
      </div>

      <div className="g3-game-timer-track">
        <div 
          className={`g3-game-timer-bar ${isUrgent ? 'urgent' : isWarning ? 'warning' : ''}`}
          style={{ width: `${Math.max(0, timerPercent)}%` }}
        />
      </div>

      <div className="g3-game-stage">
        <div className="g3-game-question">
          <h2 className="g3-game-hanzi" key={currentIndex}>{currentQ.hanzi}</h2>
        </div>

        <div className="g3-game-options">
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
