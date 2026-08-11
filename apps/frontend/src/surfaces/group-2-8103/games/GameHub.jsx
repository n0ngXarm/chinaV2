import { useMemo, useState } from "react";

import "./group2-games.css";
import { Hsk1MatchGame } from "./Hsk1MatchGame.jsx";
import { Hsk2ListenFillGame } from "./Hsk2ListenFillGame.jsx";
import { Hsk3SpeedQuizGame } from "./Hsk3SpeedQuizGame.jsx";
import { WritingPractice } from "./WritingPractice.jsx";
import { useGroup2Lessons } from "./useGroup2Lessons.js";

const GAME_CARDS = [
  {
    id: "hsk1",
    level: "HSK1",
    icon: "🧩",
    titleTh: "จับคู่คำศัพท์",
    titleZh: "词语配对",
    descTh: "จับคู่ตัวอักษรจีนกับความหมายภาษาไทย",
    accent: "#c79646",
  },
  {
    id: "hsk2",
    level: "HSK2",
    icon: "🎧",
    titleTh: "ฟังแล้วเติม",
    titleZh: "听音选词",
    descTh: "ฟังเสียงแล้วเลือกพินอินที่ถูกต้อง",
    accent: "#4c6478",
  },
  {
    id: "hsk3",
    level: "HSK3",
    icon: "⚡",
    titleTh: "ตอบไว / ทายคำ",
    titleZh: "极速猜词",
    descTh: "ทายตัวอักษรจีนให้เร็วที่สุด",
    accent: "#4e6440",
  },
  {
    id: "writing",
    level: "HSK1–3",
    icon: "✍️",
    titleTh: "ฝึกเขียน 米字格",
    titleZh: "米字格书写",
    descTh: "ลากตามรอยตัวอักษรบนกระดานฝึกเขียน",
    accent: "#bd6e5c",
  },
];

export function GameHub({ onExit }) {
  const { status, byLevel, error, reload } = useGroup2Lessons();
  const [activeGame, setActiveGame] = useState(null);

  const hsk1Words = useMemo(() => byLevel["HSK1"] || [], [byLevel]);
  const hsk2Words = useMemo(() => byLevel["HSK2"] || [], [byLevel]);
  const hsk3Words = useMemo(() => byLevel["HSK3"] || [], [byLevel]);

  const wordsFor = (level) => byLevel[level] || [];

  if (status === "loading") {
    return (
      <main className="g2-game-hub g2-state" aria-live="polite">
        <span className="g2-spinner" />
        <p>กำลังโหลดคำศัพท์จากบทเรียนของกลุ่ม 2…</p>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className="g2-game-hub g2-state is-error">
        <b>โหลดข้อมูลไม่สำเร็จ</b>
        <span>{error}</span>
        <button type="button" className="g2-btn g2-btn-primary" onClick={reload}>ลองใหม่</button>
        <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>← กลับพอร์ทัล</button>
      </main>
    );
  }

  if (activeGame === "hsk1") return <Hsk1MatchGame words={hsk1Words} onExit={() => setActiveGame(null)} />;
  if (activeGame === "hsk2") return <Hsk2ListenFillGame words={hsk2Words} onExit={() => setActiveGame(null)} />;
  if (activeGame === "hsk3") return <Hsk3SpeedQuizGame words={hsk3Words} onExit={() => setActiveGame(null)} />;
  if (activeGame === "writing") return <WritingPractice words={[...hsk1Words, ...hsk2Words, ...hsk3Words]} onExit={() => setActiveGame(null)} />;

  const counts = {
    HSK1: wordsFor("HSK1").length,
    HSK2: wordsFor("HSK2").length,
    HSK3: wordsFor("HSK3").length,
  };

  return (
    <main className="g2-game-hub">
      <section className="g2-hub-hero">
        <div className="g2-hub-copy">
          <p className="g2-game-kicker">GAME HUB · GROUP 02 · 家</p>
          <h1>เกมฝึกคำศัพท์ HSK 1–3</h1>
          <p>คำศัพท์ทั้งหมดมาจากบทเรียนที่กลุ่ม 2 รับผิดชอบ ({counts.HSK1 + counts.HSK2 + counts.HSK3} คำ) เลือกเกมตามระดับความยาก แล้วเล่นได้เลย</p>
        </div>
        <div className="g2-hub-facts">
          <span><b>{counts.HSK1}</b> คำ HSK1</span>
          <span><b>{counts.HSK2}</b> คำ HSK2</span>
          <span><b>{counts.HSK3}</b> คำ HSK3</span>
        </div>
      </section>

      <section className="g2-hub-grid" aria-label="เลือกเกม">
        {GAME_CARDS.map((game) => (
          <button type="button" key={game.id} className="g2-game-card" onClick={() => setActiveGame(game.id)}>
            <span className="g2-game-icon" aria-hidden="true">{game.icon}</span>
            <span className="g2-game-level">{game.level}</span>
            <strong>{game.titleTh}</strong>
            <em>{game.titleZh}</em>
            <p>{game.descTh}</p>
            <span className="g2-game-play">เล่นเลย <i aria-hidden="true">→</i></span>
          </button>
        ))}
      </section>

      <footer className="g2-game-actions">
        <button type="button" className="g2-btn g2-btn-ghost" onClick={onExit}>← กลับพอร์ทัล</button>
      </footer>
    </main>
  );
}
