import React, { useEffect } from "react";
import { saveHighScore } from "./group3GameData.js";
import { playSynthSound } from "../../../shared/features/games/gameSound.js";

export default function GameResults({
  gameName,
  gameIcon,
  correct,
  total,
  hskLevel,
  gameScore,
  stats,
  leaderboardKey,
  onPlayAgain,
  onBack,
  scoreData
}) {
  const { accuracy, thaiGrade, hskBand, stars, cefr, hskRef } = scoreData;

  useEffect(() => {
    // Save to leaderboard on mount
    const playerName = localStorage.getItem("huayun_g3_player_name") || "Guest";
    saveHighScore(leaderboardKey, {
      name: playerName,
      score: gameScore,
      stars,
      date: new Date().toISOString()
    });
    playSynthSound("victory");
  }, [gameScore, leaderboardKey, stars]);

  const top5 = JSON.parse(localStorage.getItem(`huayun_g3_${leaderboardKey}`) || "[]").slice(0, 5);

  const starString = "⭐".repeat(stars);

  return (
    <div className="g3-results">
      <div className="g3-results-header">
        <h2>{gameIcon} ผลการเล่น — {gameName}</h2>
        <div className="g3-results-stars">{starString || "💔"}</div>
        <div className="g3-results-accuracy">
          {accuracy}%
        </div>
      </div>

      <div className="g3-results-grades">
        <div className="g3-grade-row">
          <span className="g3-grade-label">เกรด (Thai Univ.)</span>
          <span className="g3-grade-value">{thaiGrade.grade} ({thaiGrade.gpa.toFixed(1)}) {thaiGrade.th}</span>
        </div>
        <div className="g3-grade-row">
          <span className="g3-grade-label">HSK Band</span>
          <span className="g3-grade-value">{hskBand.zh} ({hskBand.en})</span>
        </div>
        <div className="g3-grade-row">
          <span className="g3-grade-label">ระดับ CEFR</span>
          <span className="g3-grade-value">{hskRef.level} · {cefr}</span>
        </div>
        <div className="g3-grade-row">
          <span className="g3-grade-label">HSK Simulated</span>
          <span className={`g3-grade-value ${hskRef.passed ? "highlight" : ""}`}>
            {hskRef.simulatedScore}/{hskRef.maxScore} (ผ่าน &ge; {hskRef.passScore} {hskRef.passed ? "✅" : "❌"})
          </span>
        </div>
      </div>

      <div className="g3-results-stats">
        <div className="g3-stat-box">
          <span className="g3-stat-label">คะแนนรวม</span>
          <span className="g3-stat-value">{gameScore.toLocaleString()} pts</span>
        </div>
        <div className="g3-stat-box">
          <span className="g3-stat-label">ตอบถูก</span>
          <span className="g3-stat-value">{correct}/{total}</span>
        </div>
        {stats.maxCombo !== undefined && (
          <div className="g3-stat-box">
            <span className="g3-stat-label">Combo สูงสุด</span>
            <span className="g3-stat-value">🔥 x{stats.maxCombo}</span>
          </div>
        )}
        {stats.rounds !== undefined && (
          <div className="g3-stat-box">
            <span className="g3-stat-label">รอบที่เล่น</span>
            <span className="g3-stat-value">{stats.rounds}</span>
          </div>
        )}
      </div>

      <div className="g3-leaderboard">
        <h3>🏅 Leaderboard — Top 5</h3>
        <ul className="g3-leaderboard-list">
          {top5.length > 0 ? top5.map((entry, idx) => (
            <li key={idx} className="g3-leaderboard-item">
              <span className="g3-leaderboard-rank">
                {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `${idx + 1}️⃣`}
              </span>
              <span className="g3-leaderboard-name">{entry.name}</span>
              <span className="g3-leaderboard-score">{entry.score.toLocaleString()} pts</span>
              <span className="g3-leaderboard-stars">{"⭐".repeat(entry.stars)}</span>
            </li>
          )) : (
            <li className="g3-leaderboard-item">ยังไม่มีสถิติ</li>
          )}
        </ul>
      </div>

      <div className="g3-results-actions">
        <button className="primary" onClick={onPlayAgain}>🔄 เล่นอีกครั้ง</button>
        <button className="secondary" onClick={onBack}>🏠 กลับ Arcade Hub</button>
      </div>
    </div>
  );
}
