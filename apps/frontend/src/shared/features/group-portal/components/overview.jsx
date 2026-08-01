import { useMemo } from "react";

import {
  GROUP_TEXT,
  HSK_BOOK_META,
  LESSON_COVER_META,
} from "../data/group-content.js";
import { contentCount } from "../group.utils.js";

export function HskBook({ level, lessons, onSelect, language }) {
  const text = GROUP_TEXT[language];
  const book = HSK_BOOK_META[level] || {
    number: String(level).replace("HSK", ""),
    glyph: "学",
    labelTh: text.bookFallback,
    labelZh: text.bookFallback,
    labelEn: text.bookFallback,
    chinese: "中文学习",
  };
  const localizedBookLabel = { th: book.labelTh, zh: book.labelZh, en: book.labelEn }[language];
  const ready = lessons.filter((lesson) => contentCount(lesson) > 0).length;

  return (
    <button
      className={`home-hsk-book hsk-book-${book.number}`}
      type="button"
      onClick={() => onSelect(level)}
      aria-label={text.bookAria(level, lessons.length, ready)}
    >
      <span className="home-book-spine" aria-hidden="true"><b>新 HSK</b><i>{book.number}</i></span>
      <span className="home-book-face">
        <span className="home-book-series">华韵 · NEW HSK COURSE</span>
        <span className="home-book-glyph" aria-hidden="true">{book.glyph}</span>
        <span className="home-book-title"><span className="home-book-overline">{text.bookOverline}</span><strong>HSK <b>{book.number}</b></strong></span>
        <span className="home-book-theme"><b>{book.chinese}</b><span className="home-book-subtitle">{localizedBookLabel}</span></span>
        <span className="home-book-progress"><b>{lessons.length}</b> {text.lessons} <i>·</i> {text.readyCount} <b>{ready}</b></span>
        <span className="home-book-open">{text.openBook} <i aria-hidden="true">→</i></span>
      </span>
    </button>
  );
}

export function getRecentLessons(groupId) {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(`huayun_recent_lessons_g${groupId}`) || localStorage.getItem("huayun_recent_lessons");
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
}

export function recordRecentLesson(groupId, lesson) {
  if (!lesson || typeof window === "undefined") return;
  try {
    const key = `huayun_recent_lessons_g${groupId}`;
    const raw = localStorage.getItem(key);
    const list = raw ? JSON.parse(raw) : [];
    const filtered = list.filter((item) => String(item.id) !== String(lesson.id));
    const updated = [
      {
        id: lesson.id,
        book_id: lesson.book_id,
        lesson_number: lesson.lesson_number,
        title_zh: lesson.title_zh,
        title_th: lesson.title_th,
        openedAt: new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" }),
      },
      ...filtered,
    ].slice(0, 5);
    localStorage.setItem(key, JSON.stringify(updated));
    localStorage.setItem("huayun_recent_lessons", JSON.stringify(updated));
  } catch (_) {
    // Storage best effort
  }
}

export function GroupOverview({ group, groupId, meta, onSelectLevel, onSelectLesson, language }) {
  const text = GROUP_TEXT[language];
  const levels = useMemo(() => {
    const result = new Map();
    for (const lesson of group.lessons || []) {
      if (!result.has(lesson.book_id)) result.set(lesson.book_id, []);
      result.get(lesson.book_id).push(lesson);
    }
    return [...result.entries()];
  }, [group.lessons]);
  const available = (group.lessons || []).filter((lesson) => contentCount(lesson) > 0);
  const recentLessons = useMemo(() => getRecentLessons(groupId), [groupId, group]);

  const handleSelectLesson = (lesson) => {
    recordRecentLesson(groupId, lesson);
    onSelectLesson(lesson);
  };

  const localizedGroupTitle = {
    th: group.theme || meta.labelTh,
    zh: meta.labelZh,
    en: meta.labelEn,
  }[language];
  const lessonSubtitle = (lesson) => ({
    th: lesson.title_th || text.translationPending,
    zh: LESSON_COVER_META[lesson.id]?.pinyin || text.practicalLesson,
    en: text.educationalUnavailable,
  })[language];

  if (meta.visual !== "market") {
    return (
      <main className="group-main group-overview-standard">
        <section className="group-hero standard-group-hero" style={{ "--group-accent": meta.color }}>
          <div className="group-hero-copy">
            <p className="group-eyebrow">HUAYUN LEARNING GROUP · {String(groupId).padStart(2, "0")}</p>
            <h1><span>{meta.glyph}</span>{localizedGroupTitle}</h1>
            <p>{text.standardHeroDescription}</p>
            <div className="group-facts">
              <span><b>{group.lessons?.length || 0}</b> {text.plannedLessons}</span>
              <span><b>{available.length}</b> {text.availableLessons}</span>
              <span><b>{levels.length}</b> {text.hskBooks}</span>
            </div>
          </div>
          <div className="group-symbol" aria-hidden="true"><span>{meta.glyph}</span></div>
        </section>

        <section className="group-section standard-level-section" aria-labelledby="standard-level-title">
          <div className="group-section-heading">
            <div><p>HSK 1–3 · LEARNING PATH</p><h2 id="standard-level-title">{text.chooseLevel}</h2></div>
            <span>{text.learningPath}</span>
          </div>
          <div className="level-grid">
            {levels.map(([level, lessons]) => {
              const book = HSK_BOOK_META[level] || { number: level.replace("HSK", ""), labelTh: text.bookFallback, labelZh: text.bookFallback, labelEn: text.bookFallback };
              const ready = lessons.filter((lesson) => contentCount(lesson) > 0).length;
              const totalVocab = lessons.reduce((sum, l) => sum + (l.vocabulary?.length || 0), 0);
              const localizedBookLabel = { th: book.labelTh, zh: book.labelZh, en: book.labelEn }[language];
              return (
                <button className="level-card" type="button" key={level} onClick={() => onSelectLevel(level)} aria-label={text.bookAria(level, lessons.length, ready)}>
                  <span className="level-index">{book.number}</span>
                  <span className="level-copy">
                    <small>{localizedBookLabel}</small>
                    <strong>{level}</strong>
                    <em>{lessons.length} {text.lessons} · {text.readyCount} {ready}</em>
                    {totalVocab > 0 && <span className="level-vocab-count">{{ th: `คำศัพท์ ${totalVocab} คำ`, zh: `${totalVocab} 个词汇`, en: `${totalVocab} vocabulary` }[language]}</span>}
                  </span>
                  <span className="level-arrow" aria-hidden="true">→</span>
                </button>
              );
            })}
          </div>
        </section>

        {available.length > 0 && (
          <section className="group-section standard-ready-section" aria-labelledby="standard-recent-title">
            <div className="group-section-heading">
              <div>
                <p>RECENTLY VIEWED · 最近学习</p>
                <h2 id="standard-recent-title">
                  {{ th: "ประวัติการเรียนล่าสุด", zh: "最近学习历史", en: "Recently Viewed Lessons" }[language]}
                </h2>
              </div>
              <span>
                {{ th: "บทเรียนที่คุณเคยเปิดศึกษาล่าสุดในกลุ่มนี้", zh: "最近在本项目中打开学习的课程", en: "Lessons you recently opened or studied in this group" }[language]}
              </span>
            </div>

            {recentLessons.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                {recentLessons.map((item) => {
                  const fullLesson = (group.lessons || []).find((l) => String(l.id) === String(item.id)) || item;
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleSelectLesson(fullLesson)}
                      className="group cursor-pointer rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition-all duration-200 hover:border-[var(--gold)] hover:shadow-lg text-left space-y-3"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="rounded-full bg-red-500/10 px-2.5 py-0.5 font-bold text-red-500 border border-red-500/20">
                          {item.book_id || "HSK 1"} · บทที่ {item.lesson_number}
                        </span>
                        {item.openedAt && (
                          <span className="text-[10px] text-[var(--muted)]">
                            เปิดล่าสุด {item.openedAt}
                          </span>
                        )}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[var(--fg)] group-hover:text-[var(--gold)] transition-colors">
                          {item.title_zh}
                        </h3>
                        <p className="text-xs text-[var(--muted)] line-clamp-1">
                          {item.title_th || "บทเรียนภาษาจีนเพื่อการใช้งานจริง"}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[var(--border)] text-xs font-bold text-[var(--gold)]">
                        <span>เรียนต่อ →</span>
                        <span className="text-[10px] text-[var(--muted)] font-normal">กดเพื่อเปิดอ่าน</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="my-6 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] p-8 text-center space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--control-bg)] text-[var(--gold)] border border-[var(--border)]">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[var(--fg)]">
                  {{ th: "ยังไม่มีประวัติการเปิดเรียน", zh: "暂无学习历史记录", en: "No Recently Viewed Lessons" }[language]}
                </h3>
                <p className="text-xs text-[var(--muted)] max-w-md mx-auto leading-relaxed">
                  {{ th: "เมื่อคุณเลือกเปิดอ่านบทเรียน HSK ด้านบน ประวัติบทเรียนที่คุณเรียนล่าสุดจะถูกบันทึกไว้ที่นี่เพื่อให้เข้าเรียนต่อได้ทันที", zh: "在上方选择并打开任意 HSK 课程后，您的学习历史将显示于此，方便快速复习。", en: "Once you open any HSK lesson above, your recently viewed lessons will appear here so you can easily resume." }[language]}
                </p>
              </div>
            )}

            <div className="lesson-list standard-ready-list">
              {available.map((lesson) => (
                <button type="button" key={lesson.id} onClick={() => handleSelectLesson(lesson)}>
                  <span className="lesson-number">{String(lesson.lesson_number).padStart(2, "0")}</span>
                  <span className="lesson-name"><strong>{lesson.title_zh || text.lessonFallback(lesson.lesson_number)}</strong><small>{lessonSubtitle(lesson)}</small></span>
                  <span className="lesson-tags">
                    <b>{text.ready}</b>
                  </span>
                  <span className="lesson-open" aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    );
  }

  return (
    <main className="group-main group-overview-main group-overview-market">
      <section className="group-hero group-library-hero" style={{ "--group-accent": meta.color }}>
        <div className="market-side-sign" aria-hidden="true"><span>夜市书铺</span><small>BOOK STALL · 03</small></div>
        <div className="group-hero-copy">
          <p className="group-eyebrow">CHINESE MARKET LIBRARY · GROUP {String(groupId).padStart(2, "0")}</p>
          <h1><span>{meta.glyph}</span>{localizedGroupTitle}</h1>
          <p>{text.heroDescription}</p>
          <div className="group-facts">
            <span><b>{group.lessons?.length || 0}</b> {text.plannedLessons}</span>
            <span><b>{available.length}</b> {text.availableLessons}</span>
            <span><b>{levels.length}</b> {text.hskBooks}</span>
          </div>
        </div>
        <div className="home-book-library" aria-labelledby="home-library-title">
          <div className="home-library-heading">
            <span>{text.chooseBook}</span>
            <strong id="home-library-title">HSK 1–3</strong>
          </div>
          <div className="home-book-row">
            {levels.map(([level, lessons]) => (
              <HskBook key={level} level={level} lessons={lessons} onSelect={onSelectLevel} language={language} />
            ))}
          </div>
          <p className="home-library-hint"><i aria-hidden="true">↗</i> {text.libraryHint(groupId)}</p>
        </div>
      </section>

      {available.length > 0 && (
        <section className="group-section ready-market-section" aria-labelledby="ready-title">
          <div className="group-section-heading"><div><p>NOW SERVING · 今日推荐</p><h2 id="ready-title">{text.readyTitle}</h2></div><span>{text.readyHint}</span></div>
          <div className="ready-lessons">
            {available.map((lesson) => {
              const coverMeta = LESSON_COVER_META[lesson.id];
              return (
                <button className="ready-lesson-feature" type="button" key={lesson.id} onClick={() => onSelectLesson(lesson)}>
                  <span className="ready-lesson-index">
                    <small>{lesson.book_id}</small>
                    <strong>{String(lesson.lesson_number).padStart(2, "0")}</strong>
                    <i>LESSON</i>
                  </span>
                  <span className="ready-lesson-copy">
                    <span>SHOPPING CHINESE · 实用汉语</span>
                    <strong>{lesson.title_zh}</strong>
                    <small>{lessonSubtitle(lesson)}</small>
                    <em>{(coverMeta?.topics?.[language] || text.defaultTopics).join(" · ")}</em>
                  </span>
                  {lesson.id === "hsk1-l10" ? (
                    <span className="ready-market-visual" aria-hidden="true">
                      <span className="ready-apple"><i /></span>
                      <span className="ready-price"><small>新鲜苹果</small><strong>¥3</strong><i>/ 斤</i></span>
                    </span>
                  ) : <span className="ready-market-visual is-generic" aria-hidden="true">{lesson.title_zh?.slice(0, 1) || "学"}</span>}
                  <span className="ready-lesson-action">{text.openLesson} <i aria-hidden="true">→</i></span>
                </button>
              );
            })}
          </div>
        </section>
      )}

    </main>
  );
}
