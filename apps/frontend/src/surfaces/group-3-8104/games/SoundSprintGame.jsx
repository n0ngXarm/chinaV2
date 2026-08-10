import React, { useState, useEffect, useRef, useCallback } from "react";
import { playSynthSound } from "../../../shared/features/games/gameSound.js";
import { playChineseTTS } from "../group-3.audio.js";
import { buildListenQuestions, evaluateScore } from "./group3GameData.js";
import GameResults from "./GameResults.jsx";

export default function SoundSprintGame({ lesson, onBack }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [lives, setLives] = useState(3);
  
  const [status, setStatus] = useState("playing");
  const [timeLeft, setTimeLeft] = useState(60000); // 60 seconds total
  const [isPlayingSound, setIsPlayingSound] = useState(false);
  const [reaction, setReaction] = useState(null); // 'perfect', 'fast', 'good', 'slow'
  const [selectedOption, setSelectedOption] = useState(null);
  
  const timerRef = useRef(null);
  const lastTickTime = useRef(Date.now());
  const soundStartTime = useRef(0);

  const initGame = useCallback(() => {
    // Generate endless stream on the fly or just 100
    const q = [];
    for(let i=0; i<100; i++) {
      q.push(buildListenQuestions(lesson.vocabulary, 4));
    }
    setQuestions(q);
    setCurrentIndex(0);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setCorrectCount(0);
    setLives(3);
    setTimeLeft(60000);
    setStatus("playing");
    setReaction(null);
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
    if (status !== "playing" || questions.length === 0) return;

    lastTickTime.current = Date.now();
    timerRef.current = requestAnimationFrame(updateTimer);

    function updateTimer() {
      const now = Date.now();
      const delta = now - lastTickTime.current;
      lastTickTime.current = now;

      setTimeLeft((prev) => {
        const next = prev - delta;
        if (next <= 0) {
          handleGameOver();
          return 0;
        }
        timerRef.current = requestAnimationFrame(updateTimer);
        return next;
      });
    }

    return () => cancelAnimationFrame(timerRef.current);
  }, [status, handleGameOver, questions.length]);

  // Auto-play sound on new question
  useEffect(() => {
    if (status === "playing" && questions[currentIndex] && selectedOption === null) {
      playSound();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, status]);

  const playSound = () => {
    if (status !== "playing" || !questions[currentIndex]) return;
    setIsPlayingSound(true);
    soundStartTime.current = Date.now();
    playChineseTTS(questions[currentIndex].hanzi);
    setTimeout(() => setIsPlayingSound(false), 800);
  };

  const handleOptionClick = (option, index) => {
    if (selectedOption !== null || status !== "playing") return;
    
    setSelectedOption(index);
    const reactionTime = Date.now() - soundStartTime.current;
    
    if (option.isCorrect) {
      playSynthSound("correct");
      
      let reactType = "slow";
      let basePts = 50;
      if (reactionTime < 1200) { reactType = "perfect"; basePts = 200; }
      else if (reactionTime < 2000) { reactType = "fast"; basePts = 150; }
      else if (reactionTime < 3500) { reactType = "good"; basePts = 100; }
      
      setReaction(reactType);
      
      const newCombo = combo + 1;
      setCombo(newCombo);
      setMaxCombo(m => Math.max(m, newCombo));
      setCorrectCount(c => c + 1);
      
      const comboMult = 1 + (Math.min(newCombo, 10) * 0.1);
      setScore(s => s + Math.round(basePts * comboMult));
      
      // Bonus time
      setTimeLeft(t => Math.min(60000, t + 2000));
      
      setTimeout(() => {
        setReaction(null);
        setCurrentIndex(i => i + 1);
        setSelectedOption(null);
      }, 1000);
    } else {
      playSynthSound("wrong");
      setCombo(0);
      setLives(l => {
        const next = l - 1;
        if (next <= 0) setTimeout(handleGameOver, 1000);
        else {
          setTimeout(() => {
            setCurrentIndex(i => i + 1);
            setSelectedOption(null);
          }, 1000);
        }
        return next;
      });
    }
  };

  if (status === "results") {
    const scoreData = evaluateScore(correctCount, currentIndex + 1, lesson.level);
    return (
      <GameResults
        gameName="Sound Sprint"
        gameIcon="🎧"
        correct={correctCount}
        total={currentIndex + 1}
        hskLevel={lesson.level}
        gameScore={score}
        stats={{ maxCombo, rounds: currentIndex + 1 }}
        leaderboardKey="sprint"
        onPlayAgain={initGame}
        onBack={onBack}
        scoreData={scoreData}
      />
    );
  }

  const currentQ = questions[currentIndex];
  if (!currentQ) return null;

  const timerPercent = (timeLeft / 60000) * 100;
  const isUrgent = timerPercent < 15;

  return (
    <div className="g3-arcade-game">
      <div className="g3-game-header">
        <div className="g3-game-score">{score.toLocaleString()} pts</div>
        {combo >= 2 && <div className="g3-game-combo is-active">🔥 x{combo}</div>}
        <div className="g3-game-lives">
          {[1, 2, 3].map(life => (
            <span key={life} className={lives >= life ? "" : "lost"}>❤️</span>
          ))}
        </div>
      </div>

      <div className="g3-game-timer-track">
        <div 
          className={`g3-game-timer-bar ${isUrgent ? 'urgent' : ''}`}
          style={{ width: `${Math.max(0, timerPercent)}%` }}
        />
      </div>

      <div className="g3-game-stage" style={{ position: 'relative' }}>
        {reaction && (
          <div className={`g3-reaction-badge g3-reaction-${reaction}`}>
            {reaction.toUpperCase()}!
          </div>
        )}

        <button 
          className={`g3-sprint-speaker ${isPlayingSound ? 'playing' : ''}`}
          onClick={playSound}
          disabled={selectedOption !== null}
        >
          🔊
        </button>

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
