import React, { useState, useEffect, useCallback } from "react";
import { playSynthSound } from "../../../shared/features/games/gameSound.js";
import { playChineseTTS } from "../group-3.audio.js";
import { buildMatchCards, evaluateScore } from "./group3GameData.js";
import GameResults from "./GameResults.jsx";

export default function CardFrenzyGame({ lesson, onBack }) {
  const [cards, setCards] = useState([]);
  const [flippedIds, setFlippedIds] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [moves, setMoves] = useState(0);
  
  const [status, setStatus] = useState("playing");
  const [pairCount, setPairCount] = useState(6); // Default 6 pairs (12 cards)

  const initGame = useCallback(() => {
    // Generate 6 pairs
    const gameCards = buildMatchCards(lesson.vocabulary, 6);
    setCards(gameCards);
    setFlippedIds([]);
    setMatchedPairs([]);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setMoves(0);
    setPairCount(6);
    setStatus("playing");
  }, [lesson.vocabulary]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  useEffect(() => {
    if (flippedIds.length === 2) {
      setMoves(m => m + 1);
      const [id1, id2] = flippedIds;
      const card1 = cards.find(c => c.id === id1);
      const card2 = cards.find(c => c.id === id2);

      if (card1.matchId === card2.matchId) {
        // Match!
        setTimeout(() => {
          playSynthSound("correct");
          // Play TTS if there is a Chinese card
          const zhCard = card1.type === 'zh' ? card1 : card2.type === 'zh' ? card2 : null;
          if (zhCard) playChineseTTS(zhCard.content);

          setMatchedPairs(prev => {
            const newPairs = [...prev, card1.matchId];
            if (newPairs.length === pairCount) {
              setTimeout(() => {
                setStatus("results");
                playSynthSound("victory");
              }, 1000);
            }
            return newPairs;
          });

          const newCombo = combo + 1;
          setCombo(newCombo);
          setMaxCombo(m => Math.max(m, newCombo));

          let multiplier = 1;
          if (newCombo >= 5) multiplier = 3;
          else if (newCombo >= 3) multiplier = 2;
          else if (newCombo >= 2) multiplier = 1.5;

          setScore(s => s + Math.round(200 * multiplier));
          setFlippedIds([]);
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          playSynthSound("wrong");
          setCombo(0);
          setScore(s => Math.max(0, s - 20));
          setFlippedIds([]);
        }, 1000);
      }
    }
  }, [flippedIds, cards, combo, pairCount]);

  const handleCardClick = (id) => {
    if (flippedIds.length >= 2 || flippedIds.includes(id)) return;
    
    const card = cards.find(c => c.id === id);
    if (matchedPairs.includes(card.matchId)) return;

    playSynthSound("pop");
    setFlippedIds(prev => [...prev, id]);
  };

  if (status === "results") {
    // Scoring logic for Memory Match based on moves/accuracy
    const minMoves = pairCount; // 6 moves is perfect
    const correctCount = minMoves;
    let computedTotal = moves; // Less moves = better accuracy
    if (computedTotal < minMoves) computedTotal = minMoves;
    
    // Memory Match Accuracy = (MinMoves / ActualMoves) * 100
    // But we pass it to evaluateScore which expects correct/total
    // So we pass minMoves as correct, and moves as total
    
    const scoreData = evaluateScore(correctCount, computedTotal, lesson.level);

    return (
      <GameResults
        gameName="Card Frenzy"
        gameIcon="🎴"
        correct={correctCount}
        total={computedTotal}
        hskLevel={lesson.level}
        gameScore={score}
        stats={{ maxCombo, rounds: moves }}
        leaderboardKey="frenzy"
        onPlayAgain={initGame}
        onBack={onBack}
        scoreData={scoreData}
      />
    );
  }

  return (
    <div className="g3-arcade-game">
      <div className="g3-game-header">
        <div className="g3-game-score">{score.toLocaleString()} pts</div>
        {combo >= 2 && <div className="g3-game-combo is-active">🔥 x{combo}</div>}
        <div className="g3-game-lives" style={{ fontSize: '1rem', color: 'var(--g3-muted)' }}>
          Moves: {moves}
        </div>
      </div>

      <div className="g3-match-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {cards.map(card => {
          const isFlipped = flippedIds.includes(card.id) || matchedPairs.includes(card.matchId);
          const isMatched = matchedPairs.includes(card.matchId);
          
          return (
            <div 
              key={card.id} 
              className={`g3-match-card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
              onClick={() => handleCardClick(card.id)}
            >
              <div className="g3-match-card-front" />
              <div className={`g3-match-card-back type-${card.type}`}>
                {card.content}
                {card.type === 'zh' && <small>{card.pinyin}</small>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
