import { useMemo } from "react";

import {
  GROUP_TEXT,
  HSK_BOOK_META,
  LESSON_COVER_META,
} from "../../../shared/features/group-portal/data/group-content.js";
import { contentCount } from "../../../shared/features/group-portal/group.utils.js";
import { Group1ThreeHero } from "./Group1ThreeHero.jsx";
import { PinyinTonesGuide } from "./PinyinTonesGuide.jsx";
import "../group1-override.css";

// English titles for Group 1 lessons
const LESSON_TITLE_EN = {
  "hsk1-l1":  "AI Xiaoyu, Hello!",
  "hsk1-l2":  "My Name Is Li Wen",
  "hsk1-l3":  "I Am Chinese",
  "hsk1-l12": "It Snowed Yesterday",
  "hsk1-l14": "I Watched a Movie",
  "hsk2-l13": "We Love Chinese Class",
  "hsk3-l15": "I Am Half a Nanjing Person",
  "hsk3-l17": "I Must Learn More from Diligent People",
};

const BOOK_DESC_EN = {
  "HSK1": "Beginner · Greetings & daily life",
  "HSK2": "Elementary · Simple conversations",
  "HSK3": "Pre-intermediate · Extended expression",
};

export function Group1Overview({ group, groupId, meta, onSelectLevel, onSelectLesson, language }) {
  const text = GROUP_TEXT[language];

  const levels = useMemo(() => {
    const result = new Map();
    for (const lesson of group.lessons || []) {
      if (!result.has(lesson.book_id)) result.set(lesson.book_id, []);
      result.get(lesson.book_id).push(lesson);
    }
    return [...result.entries()];
  }, [group.lessons]);

  const available = (group.lessons || []).filter((l) => contentCount(l) > 0);

  const localizedGroupTitle = {
    th: group.theme || meta.labelTh,
    zh: meta.labelZh,
    en: meta.labelEn,
  }[language];

  const featuredLevel = levels.find(l => l[0] === "HSK1");
  const secondaryLevels = levels.filter(l => l[0] !== "HSK1");

  const renderLevelCard = (level, lessons, isFeatured = false) => {
    const book = HSK_BOOK_META[level] || {
      number: level.replace("HSK", ""),
      labelTh: text.bookFallback,
      labelZh: text.bookFallback,
      labelEn: text.bookFallback,
    };
    const ready = lessons.filter((l) => contentCount(l) > 0).length;
    const totalVocab = lessons.reduce((s, l) => s + (l.vocabulary?.length || 0), 0);
    const localizedBookLabel = { th: book.labelTh, zh: book.labelZh, en: book.labelEn }[language];

    return (
      <button
        className={`g1-level-card ${isFeatured ? 'featured' : ''}`}
        type="button"
        key={level}
        data-level={level}
        onClick={() => onSelectLevel(level)}
        aria-label={text.bookAria(level, lessons.length, ready)}
      >
        <div className="g1-level-top">
          <span className="g1-level-num">{book.number}</span>
          <div className="g1-level-meta">
            <small>{localizedBookLabel}</small>
            <strong>{level}</strong>
            {BOOK_DESC_EN[level] && (
              <span className="g1-level-desc-en">{BOOK_DESC_EN[level]}</span>
            )}
          </div>
        </div>

        <div className="g1-level-footer">
          <em>{lessons.length} {text.lessons} · {text.readyCount} {ready}</em>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            {totalVocab > 0 && (
              <span className="g1-level-vocab">
                {{ th: `${totalVocab} คำ`, zh: `${totalVocab}词`, en: `${totalVocab} vocab` }[language]}
              </span>
            )}
            <span className="g1-level-arrow">→</span>
          </div>
        </div>
      </button>
    );
  };

  return (
    <main className="group-main g1-redesign">
      <div className="g1-watermark" aria-hidden="true">你</div>

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="g1-hero" style={{ "--group-accent": meta.color }} aria-label="Group overview">
        <div className="g1-hero-copy">
          <p className="g1-eyebrow">HUAYUN LEARNING GROUP · {String(groupId).padStart(2, "0")}</p>

          <h1>
            <span>{meta.glyph}</span>
            {localizedGroupTitle}
          </h1>

          <div className="g1-hero-subtitle">
            <span>🇨🇳 {meta.labelZh}</span>
            <span>🇹🇭 {meta.labelTh}</span>
            <span>🇬🇧 {meta.labelEn}</span>
          </div>

          <p className="g1-desc">{text.standardHeroDescription}</p>

          <div className="g1-facts">
            <div className="g1-fact">
              <b>{group.lessons?.length || 0}</b>
              {text.plannedLessons}
            </div>
            <div className="g1-fact">
              <b>{available.length}</b>
              {text.availableLessons}
            </div>
            <div className="g1-fact">
              <b>{levels.length}</b>
              {text.hskBooks}
            </div>
          </div>
        </div>

        <div className="g1-hero-3d" aria-hidden="true">
          <Group1ThreeHero />
        </div>
      </section>

      {/* ── Pinyin & Tones Guide ─────────────────────────── */}
      <section
        className="group-section pinyin-tones-section g1-glass"
        style={{ borderTop: "1px solid var(--border)", paddingTop: "2.5rem", marginTop: "3rem", borderRadius: "1.5rem", padding: "2.5rem" }}
        aria-labelledby="pinyin-tones-title"
      >
        <div className="group-section-heading">
          <div>
            <p>PINYIN & TONES · สัทอักษรและวรรณยุกต์</p>
            <h2 id="pinyin-tones-title">
              {{ th: "ระบบสัทอักษรพินอินและวรรณยุกต์", zh: "拼音与声调指南", en: "Pinyin & Tones Guide" }[language]}
            </h2>
          </div>
        </div>
        <PinyinTonesGuide />
      </section>

      {/* ── Level / Book Cards ───────────────────────────── */}
      <section className="group-section" aria-labelledby="g1-level-title">
        <div className="group-section-heading">
          <div>
            <p>HSK 1–3 · LEARNING PATH</p>
            <h2 id="g1-level-title">{text.chooseLevel}</h2>
          </div>
          <span>{text.learningPath}</span>
        </div>

        <div className="g1-level-grid-asymmetric">
          <div className="g1-level-featured">
            {featuredLevel && renderLevelCard(featuredLevel[0], featuredLevel[1], true)}
          </div>
          <div className="g1-level-secondary">
            {secondaryLevels.map(levelInfo => renderLevelCard(levelInfo[0], levelInfo[1], false))}
          </div>
        </div>
      </section>

      {/* ── Ready to Learn ───────────────────────────────── */}
      {available.length > 0 && (
        <section className="group-section" aria-labelledby="g1-ready-title">
          <div className="group-section-heading">
            <div>
              <p>READY TO LEARN · 可学习</p>
              <h2 id="g1-ready-title">{text.readyTitle}</h2>
            </div>
            <span>{text.readyHint}</span>
          </div>

          <div className="g1-ready-grid">
            {available.map((lesson) => (
              <button
                className="g1-ready-card"
                type="button"
                key={lesson.id}
                onClick={() => onSelectLesson(lesson)}
              >
                <span className="g1-ready-num">
                  {String(lesson.lesson_number).padStart(2, "0")}
                </span>

                <span className="g1-ready-text">
                  <strong>{lesson.title_zh || text.lessonFallback(lesson.lesson_number)}</strong>
                  <span className="g1-sub-th">{lesson.title_th || text.translationPending}</span>
                  <span className="g1-sub-en">{LESSON_TITLE_EN[lesson.id] || "—"}</span>
                </span>

                <span className="g1-ready-badge">{text.ready}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── Dojo Team Section ───────────────────────────── */}
      <section className="group-section g1-dojo-section" aria-labelledby="g1-dojo-title">
        <div className="group-section-heading">
          <div>
            <p>TEAM · ทีมงานผู้สร้างสรรค์</p>
            <h2 id="g1-dojo-title">
              {{ th: "สำนักปรมาจารย์", zh: "大师道场", en: "Master Dojo" }[language] || "Master Dojo"}
            </h2>
          </div>
        </div>

        <div className="g1-dojo-grid">
          <div className="g1-dojo-card">
            <div className="g1-dojo-avatar">อุ้ม</div>
            <div className="g1-dojo-info">
              <h3>อุ้ม</h3>
              <p>เจ้าสำนักเนื้อหา<br/><span>Content Owner</span></p>
            </div>
          </div>
          <div className="g1-dojo-card">
            <div className="g1-dojo-avatar">พี</div>
            <div className="g1-dojo-info">
              <h3>พี</h3>
              <p>ผู้คัดลอกตำราโค้ด<br/><span>Developer</span></p>
            </div>
          </div>
          <div className="g1-dojo-card">
            <div className="g1-dojo-avatar">แอด</div>
            <div className="g1-dojo-info">
              <h3>แอด</h3>
              <p>ผู้พิทักษ์ด่านทดสอบ<br/><span>QA</span></p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Group1Overview;
