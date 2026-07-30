import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
  UNITS,
  TOTAL_VOCAB,
  TEXT,
  getUnitCopy,
} from "../../../shared/data/constants.js";

import { Icon, ScrollReveal } from "../../../shared/components/ui/index.js";
import {
  arrowDownIcon,
  bookOpenIcon,
  cubeIcon,
  doorOpenIcon,
  fontIcon,
  graduationCapIcon,
  layerGroupIcon,
  thLargeIcon,
  userGroupIcon,
} from "../../../shared/components/ui/iconPaths.js";
import BookGrid from "../../../shared/components/BookGrid.jsx";
import BookReader from "../../../shared/components/BookReader.jsx";
import { getBrowserAdaptiveThreePolicy } from "../../../shared/lib/adaptive-performance.js";
import { surfaceHref } from "../../../shared/lib/surface-url.js";

const ThreeBookshelf = lazy(() => import("../../../shared/components/three/ThreeBookshelf.jsx"));

export function HeroSection({ onStart, language }) {
  const text = TEXT[language];

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="hero-wash" aria-hidden="true" />
      <div className="hero-watermark font-serif font-black" aria-hidden="true">
        学
      </div>
      <div className="animate-fade-in">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-vermillion/25 bg-vermillion/10 px-4 py-1.5 text-xs tracking-wider text-vermillion">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-vermillion" />
          {text.badge}
        </div>
      </div>
      <h1 className="hero-title mb-6 font-serif font-black leading-[1.1]">
        {text.heroTop}
        <br />
        <span className="text-vermillion">{text.heroAccent}</span>
        {text.heroBottom}
      </h1>
      <p className="mx-auto mb-10 max-w-lg text-base leading-relaxed text-muted">
        {text.heroBody}
      </p>

      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <button onClick={onStart} className="group cursor-pointer rounded-xl bg-vermillion px-8 py-3.5 text-sm font-semibold tracking-wide text-parchment shadow-red transition-all duration-300 hover:scale-105 active:scale-95">
          {text.start} <Icon paths={arrowDownIcon} className="ml-2 transition-transform group-hover:translate-y-0.5" />
        </button>
        <span className="hero-mini-stats">
          <Icon paths={fontIcon} />
          {text.heroStats}
        </span>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float" aria-hidden="true">
        <div className="flex h-8 w-5 items-start justify-center rounded-full border-2 border-white/10 pt-1.5">
          <div className="h-2 w-1 rounded-full bg-muted" />
        </div>
      </div>
    </section>
  );
}

export function FeatureCards({ language }) {
  const features = [
    { icon: bookOpenIcon, title: language === "th" ? "48 บทเรียน" : language === "zh" ? "48 课" : "48 Lessons", desc: language === "th" ? "ครบ HSK 1-3" : language === "zh" ? "覆盖 HSK 1-3" : "Covers HSK 1-3" },
    { icon: layerGroupIcon, title: language === "th" ? "5 กลุ่ม" : language === "zh" ? "5 组" : "5 Groups", desc: language === "th" ? "ตามสถานการณ์จริง" : language === "zh" ? "按主题分组" : "Thematic groups" },
    { icon: graduationCapIcon, title: "HSK 1—3", desc: language === "th" ? "คำศัพท์ ไวยากรณ์ บทสนทนา" : language === "zh" ? "词汇、语法、对话" : "Vocab, grammar, dialogues" },
    { icon: doorOpenIcon, title: language === "th" ? "เข้าเรียนฟรี" : language === "zh" ? "免费学习" : "Open Access", desc: language === "th" ? "ไม่ต้องสมัคร ไม่ต้องล็อกอิน" : language === "zh" ? "无需注册，无需登录" : "No sign-up, no login" },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {features.map((f, i) => (
          <ScrollReveal key={f.title} animation="animate-fade-up" delay={i * 100}>
            <div className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-white/15 hover:bg-white/[0.06]">
              <Icon paths={f.icon} className="mb-3 text-2xl text-vermillion" />
              <div className="text-base font-bold">{f.title}</div>
              <div className="mt-1 text-xs leading-relaxed text-muted/80">{f.desc}</div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export function LearningBoard({ language, theme, dashboard, lessons, onSelectUnit, onReview, onFinal, onPractice, onDictionary }) {
  const text = TEXT[language];
  const threePolicy = useMemo(() => getBrowserAdaptiveThreePolicy(), []);
  const [activeId, setActiveId] = useState(null);
  const [viewMode, setViewMode] = useState(threePolicy.allowDecorativeWebGL ? "3d" : "grid");
  const [mountThreeBookshelf, setMountThreeBookshelf] = useState(false);
  const [readingBook, setReadingBook] = useState(null);
  const [category, setCategory] = useState("units");
  const detailRef = useRef(null);
  const shelfPanelRef = useRef(null);

  const books = useMemo(() => {
    const numerals = ["一", "二", "三", "四", "五"];
    const shortThaiTitles = ["ทักทาย", "ครอบครัว", "ช้อปปิ้ง", "เวลา", "เดินทาง"];

    const unitBooks = UNITS.map((unit, index) => {
      const copy = getUnitCopy(unit, language);
      const liveGroup = dashboard?.groups?.find((group) => group.id === unit.groupId);
      const lessonCount = Number(liveGroup?.lesson_count ?? unit.lessonCount);
      const memberCount = Number(liveGroup?.member_count ?? unit.memberCount);

      const groupLessons = Array.isArray(lessons) ? lessons.filter((l) => l.group_id === unit.groupId) : [];
      const hasLessons = groupLessons.length > 0;
      const liveLessonCount = groupLessons.length || lessonCount;
      const items = hasLessons
        ? groupLessons.map((l) => ({
            label: language === "th"
              ? `บท ${l.lesson_number}: ${l.title_zh} (${l.title_th || 'รอคำแปล'})`
              : language === "zh"
              ? `第 ${l.lesson_number} 课: ${l.title_zh}`
              : `${language === "th" ? "บทที่" : "Lesson"} ${l.lesson_number}: ${l.title_zh}`,
            lessonId: l.id,
            groupId: l.group_id,
            bookId: l.book_id,
            lessonNumber: l.lesson_number
          }))
        : (language === "th"
          ? [
              { label: `📖 ${lessonCount} บทเรียนที่วางแผนไว้` },
              { label: `👥 สมาชิก ${memberCount} คน` },
              { label: "📚 เนื้อหา HSK 1-3" },
            ]
          : language === "zh"
          ? [
              { label: `📖 计划 ${lessonCount} 课` },
              { label: `👥 团队成员 ${memberCount} 人` },
              { label: "📚 HSK 1-3 教材" },
            ]
          : [
              { label: `📖 ${lessonCount} planned lessons` },
              { label: `👥 ${memberCount} members` },
              { label: "📚 HSK 1-3 materials" },
            ]);

      return {
        type: "unit",
        id: unit.id,
        title: copy.title,
        subtitle: copy.subtitle,
        desc: copy.desc,
        color: unit.color,
        no: numerals[index],
        zhTitle: unit.title,
        thTitle: shortThaiTitles[index],
        items,
        actionLabel: language === "th" ? "เข้าสู่กลุ่ม" : "进入学习",
        onStart: () => onSelectUnit(unit.id),
        onSelectLesson: (item) => {
          const groupIdNum = Number(item.groupId.replace("group-", ""));
          const cleanPath = `/home/${item.bookId.toLowerCase()}/lesson-${item.lessonNumber}/`;
          if (import.meta.env.DEV) {
            const targetPort = 8101 + groupIdNum;
            alert(`[Local Dev] ระบบจริงจะนำทางตรงเข้าสู่บทเรียน: HSK ${item.lessonNumber} ที่พอร์ต ${targetPort}\n(ในโหมดพัฒนา กรุณาสตาร์ท VITE_GROUP_ID=${groupIdNum} ใน Terminal)`);
            return;
          }
          window.location.href = surfaceHref(groupIdNum, cleanPath, {
            sourceGroupId: "central",
            theme,
          });
        }
      };
    });

    return unitBooks;
  }, [dashboard, language, lessons, theme, onSelectUnit]);

  const visibleBooks = useMemo(() => {
    return books.filter((book) => {
      if (category === "units") return book.type === "unit";
      if (category === "skills") return book.type === "tips";
      if (category === "challenges") return book.type === "review" || book.type === "final";
      return true;
    });
  }, [books, category]);

  const selectBook = useCallback((id) => {
    setActiveId((current) => (String(current) === String(id) ? null : id));
    const found = books.find((b) => String(b.id) === String(id)) ?? null;
    setReadingBook(found);
  }, [books]);

  useEffect(() => {
    if (!activeId || window.innerWidth <= 760) return undefined;
    const timer = setTimeout(() => {
      const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      detailRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }, 360);
    return () => clearTimeout(timer);
  }, [activeId]);

  useEffect(() => {
    if (viewMode !== "3d" || !threePolicy.allowDecorativeWebGL || mountThreeBookshelf) {
      return undefined;
    }
    const target = shelfPanelRef.current;
    if (!target || !("IntersectionObserver" in window)) {
      setMountThreeBookshelf(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setMountThreeBookshelf(true);
        observer.disconnect();
      },
      { rootMargin: "320px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [mountThreeBookshelf, threePolicy.allowDecorativeWebGL, viewMode]);

  return (
    <section className="library-experience" aria-labelledby="library-title">
      <div className="library-shell">
        <header className="library-heading">
          <div>
            <p><span aria-hidden="true">藏书阁</span>{language === "th" ? "หอสมุดการเรียนรู้" : "华韵互动藏书阁"}</p>
            <h2 id="library-title">{language === "th" ? "เลือกหนังสือ แล้วเริ่มเส้นทางของคุณ" : "选一本书，开始你的学习旅程"}</h2>
            <span>{language === "th" ? "หยิบหน้าปกเพื่อดูเนื้อหา แล้วเข้าสู่พื้นที่เรียนได้ทันที" : "点击封面查看内容，无需登录即可开始学习。"}</span>
          </div>
        </header>

        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1.2rem" }}>
          <div className="view-mode-toggle" role="group" aria-label={language === "th" ? "มุมมอง" : "视图模式"}>
            <button
              type="button"
              className={viewMode === "3d" ? "active" : ""}
              aria-pressed={viewMode === "3d"}
              onClick={() => setViewMode("3d")}
              disabled={!threePolicy.allowDecorativeWebGL}
              title={language === "th" ? "มุมมอง 3D" : "3D 视图"}
            >
              <Icon paths={cubeIcon} />
            </button>
            <button
              type="button"
              className={viewMode === "grid" ? "active" : ""}
              aria-pressed={viewMode === "grid"}
              onClick={() => setViewMode("grid")}
              title={language === "th" ? "มุมมองกริด" : "网格视图"}
            >
              <Icon paths={thLargeIcon} />
            </button>
          </div>
        </div>

        <div className={`library-stage ${readingBook ? "has-reader" : ""}`}>
          <div className="library-shelf-panel" ref={shelfPanelRef}>
            <div className="library-shelf-heading">
              <div><span aria-hidden="true">书</span><strong>{language === "th" ? "กลุ่มเรียนทั้งหมด" : "所有学习小组"}</strong></div>
              <small>{language === "th" ? `${visibleBooks.length} เล่ม · เลือกได้ทุกเล่ม` : `${visibleBooks.length} 本 · 均可选择`}</small>
            </div>
            {viewMode === "3d" && threePolicy.allowDecorativeWebGL && mountThreeBookshelf ? (
              <Suspense
                fallback={(
                  <BookGrid
                    books={visibleBooks}
                    activeId={activeId}
                    onSelectBook={selectBook}
                    language={language}
                    theme={theme}
                  />
                )}
              >
                <ThreeBookshelf
                  books={visibleBooks}
                  activeId={activeId}
                  onSelectBook={selectBook}
                  language={language}
                  theme={theme}
                />
              </Suspense>
            ) : (
              <BookGrid
                books={visibleBooks}
                activeId={activeId}
                onSelectBook={selectBook}
                language={language}
                theme={theme}
              />
            )}
          </div>

          {readingBook && (
            <BookReader
              book={readingBook}
              language={language}
              onClose={() => { setReadingBook(null); setActiveId(null); }}
              forcePopup
            />
          )}
        </div>
      </div>
    </section>
  );
}

export function StatsBar({ dashboard, projectGroups, language }) {
  const text = TEXT[language];
  const summary = dashboard?.summary ?? {};
  const memberTotal = projectGroups?.length
    ? projectGroups.reduce((sum, group) => sum + Number(group.member_count ?? 0), 0)
    : 17;
  const totalContent = projectGroups?.length
    ? projectGroups.reduce((sum, group) => sum + (group.lesson_count ?? 0), 0)
    : 48;
  const stats = [
    { label: text.statUnits, value: summary.total_groups ?? 5, icon: layerGroupIcon, color: "var(--accent)", detail: language === "th" ? "กลุ่มการเรียนรู้" : language === "zh" ? "学习组" : "Learning groups" },
    { label: text.statVocab, value: totalContent, icon: bookOpenIcon, color: "var(--gold)", detail: language === "th" ? "บทเรียนทั้งหมด" : language === "zh" ? "总课程数" : "Total lessons" },
    { label: "HSK", value: "1—3", icon: graduationCapIcon, color: "#5BA8C8", detail: language === "th" ? "ระดับภาษา" : language === "zh" ? "语言等级" : "Language levels" },
    { label: text.statSpeech, value: memberTotal, icon: userGroupIcon, color: "#E8726C", detail: language === "th" ? "สมาชิกโครงการ" : language === "zh" ? "项目成员" : "Project members" },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 pb-16">
      <div className="mb-6 text-center">
        <p className="text-xs font-bold tracking-[0.3em] text-vermillion uppercase">
          {language === "th" ? "ภาพรวมโครงการ" : language === "zh" ? "项目概览" : "Project Overview"}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card text-center">
            <Icon paths={stat.icon} className="mb-2 text-lg" style={{ color: stat.color }} />
            <div className="mb-1 font-serif text-2xl font-bold">{stat.value}</div>
            <div className="text-xs text-muted">{stat.label}</div>
            <div className="mt-1 text-[9px] leading-tight text-muted/60">{stat.detail}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
