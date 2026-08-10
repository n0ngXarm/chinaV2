import React, { useState } from "react";
import "./group3-games.css";
import { loadHighScores } from "./group3GameData.js";
import VocabBlitzGame from "./VocabBlitzGame.jsx";
import CardFrenzyGame from "./CardFrenzyGame.jsx";
import SoundSprintGame from "./SoundSprintGame.jsx";
import PinyinDashGame from "./PinyinDashGame.jsx";

export default function Group3GameHub({ lesson, language, onBack }) {
  const [activeGame, setActiveGame] = useState(null);

  // Quick helper to read best score
  const getTopStars = (key) => {
    const scores = loadHighScores(key);
    if (scores.length === 0) return 0;
    return scores[0].stars || 0;
  };

  const games = [
    {
      id: "blitz",
      title: language === "th" ? "Vocab Blitz (ความหมาย)" : "Vocab Blitz",
      desc: language === "th" ? "ทดสอบความเร็ว เลือกความหมายให้ถูกก่อนหมดเวลา!" : "Test your speed, pick the right meaning before time runs out!",
      icon: "🔥",
      stars: getTopStars("blitz")
    },
    {
      id: "frenzy",
      title: language === "th" ? "Card Frenzy (จับคู่)" : "Card Frenzy",
      desc: language === "th" ? "ทดสอบความจำ จับคู่คำศัพท์จีนกับไทยให้ไวที่สุด" : "Test your memory, match Chinese and Thai words fast.",
      icon: "🎴",
      stars: getTopStars("frenzy")
    },
    {
      id: "sprint",
      title: language === "th" ? "Sound Sprint (ฟังเสียง)" : "Sound Sprint",
      desc: language === "th" ? "ฟังเสียงแล้วเลือกคำตอบ ฝึกทักษะการฟังแบบเร่งด่วน" : "Listen and choose, train your ear in a sprint.",
      icon: "🎧",
      stars: getTopStars("sprint")
    },
    {
      id: "dash",
      title: language === "th" ? "Pinyin Dash (พินอิน)" : "Pinyin Dash",
      desc: language === "th" ? "ลุยด่านพินอิน ตอบไวต่อเนื่องเพื่อเปิดโหมดเทอร์โบ!" : "Dash through pinyin, answer fast to activate turbo!",
      icon: "💨",
      stars: getTopStars("dash")
    }
  ];

  if (activeGame === "blitz") return <VocabBlitzGame lesson={lesson} onBack={() => setActiveGame(null)} />;
  if (activeGame === "frenzy") return <CardFrenzyGame lesson={lesson} onBack={() => setActiveGame(null)} />;
  if (activeGame === "sprint") return <SoundSprintGame lesson={lesson} onBack={() => setActiveGame(null)} />;
  if (activeGame === "dash") return <PinyinDashGame lesson={lesson} onBack={() => setActiveGame(null)} />;

  return (
    <div className="g3-arcade-hub">
      <header className="g3-arcade-header">
        <h1>🎮 {language === "th" ? "เกมเสริม Arcade" : "Bonus Arcade"}</h1>
        <p>{language === "th" ? `บทที่ ${lesson.id} - ${lesson.th}` : `Lesson ${lesson.id} - ${lesson.en}`}</p>
        <button 
          onClick={onBack} 
          style={{
            marginTop: '1rem',
            padding: '0.5rem 1.5rem',
            borderRadius: '99px',
            border: '1px solid var(--g3-line)',
            background: 'transparent',
            color: 'var(--g3-fg)',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          ← {language === "th" ? "กลับหน้าหลัก" : "Back to Home"}
        </button>
      </header>

      <div className="g3-arcade-grid">
        {games.map(game => (
          <div key={game.id} className="g3-arcade-card" onClick={() => setActiveGame(game.id)}>
            <span className="g3-arcade-card-icon">{game.icon}</span>
            <h2>{game.title}</h2>
            <p>{game.desc}</p>
            <div className="g3-arcade-card-score">
              <span>Best Score:</span>
              <span className="stars">{game.stars > 0 ? "⭐".repeat(game.stars) : "---"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
