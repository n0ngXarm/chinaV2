import { useState, useEffect } from "react";
import { LESSON_15_GAMES, LESSON_17_GAMES } from "./gameData.js";
import { MemoryMatchGame } from "./MemoryMatchGame.jsx";
import { SentenceBuilderGame } from "./SentenceBuilderGame.jsx";
import { FillInTheBlankGame } from "./FillInTheBlankGame.jsx";
import { SpeedChallengeGame } from "./SpeedChallengeGame.jsx";
import { MemorySequenceGame } from "./MemorySequenceGame.jsx";
import { WhoAmIGame } from "./WhoAmIGame.jsx";
import "./games.css";

const STORAGE_KEY = "huayun_game_high_scores";

export function LessonGameSuite({ onBack, defaultLesson = "all", embedded = false }) {
  const [selectedLessonTab, setSelectedLessonTab] = useState(defaultLesson); // "all" | "lesson-15" | "lesson-17"
  const [activeGameId, setActiveGameId] = useState(null);
  const [highScores, setHighScores] = useState({});
  const [completedModal, setCompletedModal] = useState(null); // { gameTitle, score }

  // Load high scores from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setHighScores(JSON.parse(saved));
      }
    } catch {
      // Storage unavailable
    }
  }, []);

  const saveHighScore = (gameId, score) => {
    setHighScores((prev) => {
      const currentBest = prev[gameId] || 0;
      if (score > currentBest) {
        const nextScores = { ...prev, [gameId]: score };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(nextScores));
        } catch {
          // ignore
        }
        return nextScores;
      }
      return prev;
    });
  };

  const handleFinishGame = (game, finalScore) => {
    saveHighScore(game.id, finalScore);
    setCompletedModal({
      gameTitle: game.titleTh,
      score: finalScore,
      icon: game.icon,
      accent: game.accent,
    });
    setActiveGameId(null);
  };

  const allGames = [...LESSON_15_GAMES.games, ...LESSON_17_GAMES.games];

  const filteredGames =
    selectedLessonTab === "lesson-15"
      ? LESSON_15_GAMES.games
      : selectedLessonTab === "lesson-17"
      ? LESSON_17_GAMES.games
      : allGames;

  const activeGameObj = allGames.find((g) => g.id === activeGameId);

  return (
    <div className={embedded ? "game-suite-embed" : "game-suite-wrapper min-h-screen px-4 pb-20 pt-24 md:px-8"}>
      <div className="mx-auto max-w-6xl">
        {/* Navigation Topbar */}
        {!embedded && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={activeGameId ? () => setActiveGameId(null) : onBack}
              className="group flex cursor-pointer items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-vermillion"
            >
              ← {activeGameId ? "กลับสู่คลังเกม (Arcade Hub)" : "กลับสู่หน้าหลัก"}
            </button>

            {!activeGameId && (
              <div className="lesson-tab-pills">
                <button
                  type="button"
                  className={`tab-btn ${selectedLessonTab === "all" ? "active" : ""}`}
                  onClick={() => setSelectedLessonTab("all")}
                >
                  🎮 เกมทั้งหมด (6 Games)
                </button>
                <button
                  type="button"
                  className={`tab-btn ${selectedLessonTab === "lesson-15" ? "active" : ""}`}
                  onClick={() => setSelectedLessonTab("lesson-15")}
                >
                  📖 Lesson 15 (3 Games)
                </button>
                <button
                  type="button"
                  className={`tab-btn ${selectedLessonTab === "lesson-17" ? "active" : ""}`}
                  onClick={() => setSelectedLessonTab("lesson-17")}
                >
                  📖 Lesson 17 (3 Games)
                </button>
              </div>
            )}
          </div>
        )}

        {/* ACTIVE GAME RENDER */}
        {activeGameObj ? (
          <div>
            {activeGameObj.id === "l15-g1-memory" && (
              <MemoryMatchGame
                gameData={activeGameObj}
                onFinish={(s) => handleFinishGame(activeGameObj, s)}
                onBack={() => setActiveGameId(null)}
              />
            )}
            {activeGameObj.id === "l15-g2-builder" && (
              <SentenceBuilderGame
                gameData={activeGameObj}
                onFinish={(s) => handleFinishGame(activeGameObj, s)}
                onBack={() => setActiveGameId(null)}
              />
            )}
            {activeGameObj.id === "l15-g3-fill" && (
              <FillInTheBlankGame
                gameData={activeGameObj}
                onFinish={(s) => handleFinishGame(activeGameObj, s)}
                onBack={() => setActiveGameId(null)}
              />
            )}
            {activeGameObj.id === "l17-g4-speed" && (
              <SpeedChallengeGame
                gameData={activeGameObj}
                onFinish={(s) => handleFinishGame(activeGameObj, s)}
                onBack={() => setActiveGameId(null)}
              />
            )}
            {activeGameObj.id === "l17-g5-sequence" && (
              <MemorySequenceGame
                gameData={activeGameObj}
                onFinish={(s) => handleFinishGame(activeGameObj, s)}
                onBack={() => setActiveGameId(null)}
              />
            )}
            {activeGameObj.id === "l17-g6-whoami" && (
              <WhoAmIGame
                gameData={activeGameObj}
                onFinish={(s) => handleFinishGame(activeGameObj, s)}
                onBack={() => setActiveGameId(null)}
              />
            )}
          </div>
        ) : (
          /* GAME SELECTION SUITE HUB */
          <div className="arcade-hub-container animate-fade-up">
            <div className="arcade-banner">
              <div className="arcade-banner-content">
                <div className="arcade-kicker-row">
                  <span className="arcade-kicker">HUAYUN CHINESE ARCADE 🏮</span>
                  {selectedLessonTab !== "all" && (
                    <span className="arcade-lesson-badge">
                      บทเรียน {selectedLessonTab === "lesson-15" ? "Lesson 15" : "Lesson 17"}
                    </span>
                  )}
                </div>
                <h1 className="arcade-title font-serif text-2xl font-black sm:text-3xl md:text-4xl">
                  {selectedLessonTab === "lesson-15"
                    ? "ชุดเกมการเรียนรู้ Lesson 15"
                    : selectedLessonTab === "lesson-17"
                    ? "ชุดเกมการเรียนรู้ Lesson 17"
                    : "ชุดเกมการเรียนรู้ Lesson 15 & 17"}
                </h1>
                {selectedLessonTab === "lesson-15" && (
                  <p className="arcade-subtitle mt-1 text-sm font-semibold">{LESSON_15_GAMES.subtitleZh} · {LESSON_15_GAMES.titleTh}</p>
                )}
                {selectedLessonTab === "lesson-17" && (
                  <p className="arcade-subtitle mt-1 text-sm font-semibold">{LESSON_17_GAMES.subtitleZh} · {LESSON_17_GAMES.titleTh}</p>
                )}
                <p className="arcade-desc max-w-2xl mt-2 text-sm leading-relaxed text-muted">
                  {selectedLessonTab === "lesson-15"
                    ? "มินิเกมฝึกทักษะภาษาจีนประจำบท: จับคู่คำศัพท์, เรียงประโยค และเติมคำในบริบท!"
                    : selectedLessonTab === "lesson-17"
                    ? "มินิเกมฝึกทักษะภาษาจีนประจำบท: ตอบไวสปีด, จำลำดับคำศัพท์ และทายคำจากคำใบ้!"
                    : "มินิเกมฝึกทักษะภาษาจีนครบทุกมิติ: จับคู่คำศัพท์, เรียงประโยค, เติมคำในบริบท, ตอบไวสปีด, จำลำดับคำศัพท์ และทายคำจากคำใบ้!"}
                </p>
              </div>
            </div>

            {/* LESSON 15 SECTION */}
            {(selectedLessonTab === "all" || selectedLessonTab === "lesson-15") && (
              <div className="lesson-section-group mb-12">
                <div className="section-header-badge">
                  <span className="section-badge-tag bg-pink-500/20 text-pink-400">Lesson 15</span>
                  <h2 className="section-title text-xl font-bold">📖 {LESSON_15_GAMES.titleTh}</h2>
                </div>
                <div className="games-grid grid grid-cols-1 gap-6 md:grid-cols-3 mt-4">
                  {LESSON_15_GAMES.games.map((g) => (
                    <div
                      key={g.id}
                      className="game-card group cursor-pointer hover:border-gold/50"
                      onClick={() => setActiveGameId(g.id)}
                    >
                      <div className="game-card-top flex items-center justify-between">
                        <span className="game-card-icon text-4xl">{g.icon}</span>
                        {highScores[g.id] > 0 && (
                          <span className="highscore-badge">🏆 High: {highScores[g.id]}</span>
                        )}
                      </div>
                      <h3 className="game-card-title text-lg font-bold mt-3 group-hover:text-gold transition-colors">
                        {g.titleTh}
                      </h3>
                      <p className="game-card-desc text-xs text-muted mt-1 leading-relaxed">{g.descTh}</p>

                      <div className="game-card-footer mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                        <span className="text-xs font-semibold text-gold/80">{g.type}</span>
                        <button type="button" className="btn-play-sm">
                          เริ่มเล่น ▶
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* LESSON 17 SECTION */}
            {(selectedLessonTab === "all" || selectedLessonTab === "lesson-17") && (
              <div className="lesson-section-group mb-12">
                <div className="section-header-badge">
                  <span className="section-badge-tag bg-amber-500/20 text-amber-400">Lesson 17</span>
                  <h2 className="section-title text-xl font-bold">📖 {LESSON_17_GAMES.titleTh}</h2>
                </div>
                <div className="games-grid grid grid-cols-1 gap-6 md:grid-cols-3 mt-4">
                  {LESSON_17_GAMES.games.map((g) => (
                    <div
                      key={g.id}
                      className="game-card group cursor-pointer hover:border-amber-400/50"
                      onClick={() => setActiveGameId(g.id)}
                    >
                      <div className="game-card-top flex items-center justify-between">
                        <span className="game-card-icon text-4xl">{g.icon}</span>
                        {highScores[g.id] > 0 && (
                          <span className="highscore-badge">🏆 High: {highScores[g.id]}</span>
                        )}
                      </div>
                      <h3 className="game-card-title text-lg font-bold mt-3 group-hover:text-amber-400 transition-colors">
                        {g.titleTh}
                      </h3>
                      <p className="game-card-desc text-xs text-muted mt-1 leading-relaxed">{g.descTh}</p>

                      <div className="game-card-footer mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                        <span className="text-xs font-semibold text-amber-400/80">{g.type}</span>
                        <button type="button" className="btn-play-sm">
                          เริ่มเล่น ▶
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* VICTORY / COMPLETION MODAL */}
        {completedModal && (
          <div className="auth-overlay animate-fade-in" role="dialog" aria-modal="true">
            <div className="completed-modal-card animate-scale-up text-center p-8 bg-[var(--card)] border border-gold/30 rounded-2xl max-w-md mx-auto shadow-2xl">
              <div className="modal-icon-bounce text-6xl mb-3">{completedModal.icon}</div>
              <h3 className="text-2xl font-bold text-gold">ยินดีด้วย! จบเกมแล้ว 🎉</h3>
              <p className="text-sm text-muted mt-1">{completedModal.gameTitle}</p>

              <div className="modal-score-box my-6 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="text-xs text-muted block uppercase tracking-wider">คะแนนรวมที่ได้</span>
                <span className="text-4xl font-black text-white">{completedModal.score} <small className="text-sm font-normal text-muted">แต้ม</small></span>
              </div>

              <div className="flex gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => setCompletedModal(null)}
                  className="btn-primary py-2.5 px-6"
                >
                  เล่นเกมอื่นต่อ 🎮
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LessonGameSuite;
