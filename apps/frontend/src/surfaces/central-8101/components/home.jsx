import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
  UNITS,
  TOTAL_VOCAB,
  TEXT,
  getUnitCopy,
} from "../../../shared/data/constants.js";

const ThreeBookshelf = lazy(() => import("../../../shared/components/three/index.js"));

export function DeferredBookshelf(props) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const boundaryRef = useRef(null);

  useEffect(() => {
    const boundary = boundaryRef.current;
    if (!boundary || shouldLoad) return undefined;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setShouldLoad(true);
      return undefined;
    }

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShouldLoad(true);
        observer.disconnect();
      },
      { rootMargin: "480px 0px" },
    );
    observer.observe(boundary);
    return () => observer.disconnect();
  }, [shouldLoad]);

  const loadingLabel = props.language === "th" ? "กำลังเตรียมชั้นหนังสือ 3D..." : "正在准备三维书架...";

  return (
    <div ref={boundaryRef} className="three-shelf-deferred">
      {shouldLoad ? (
        <Suspense fallback={<div className="three-shelf-placeholder" role="status"><span />{loadingLabel}</div>}>
          <ThreeBookshelf {...props} />
        </Suspense>
      ) : (
        <div className="three-shelf-placeholder" role="status"><span />{loadingLabel}</div>
      )}
    </div>
  );
}

export function HeroSection({ onStart, language }) {
  const text = TEXT[language];

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="hero-wash" aria-hidden="true" />
      <div className="hero-watermark font-serif font-black" aria-hidden="true">
        学
      </div>
      <div className="translate-y-0 opacity-100">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-vermillion/25 bg-vermillion/10 px-4 py-1.5 text-xs tracking-wider text-vermillion">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-vermillion" />
          {text.badge}
        </div>
      </div>
      <h1
        className="hero-title mb-6 translate-y-0 font-serif font-black leading-[1.1] opacity-100"
      >
        {text.heroTop}
        <br />
        <span className="text-vermillion">{text.heroAccent}</span>
        {text.heroBottom}
      </h1>
      <p
        className="mx-auto mb-10 max-w-lg translate-y-0 text-base leading-relaxed text-muted opacity-100"
      >
        {text.heroBody}
      </p>
      <div className="flex translate-y-0 flex-col items-center gap-4 opacity-100 sm:flex-row">
        <button onClick={onStart} className="group cursor-pointer rounded-xl bg-vermillion px-8 py-3.5 text-sm font-semibold tracking-wide text-parchment shadow-red transition-all duration-300 hover:scale-105 active:scale-95">
          {text.start} <i className="fas fa-arrow-down ml-2 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
        </button>
        <span className="hero-mini-stats">
          <i className="fas fa-font" aria-hidden="true" />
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

export function FullBookReader({ book, language, onClose }) {
  const [spread, setSpread] = useState(0);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia?.("(max-width: 760px)").matches ?? false);
  const closeRef = useRef(null);
  const typeLabel = book.type === "unit"
    ? (language === "th" ? `เส้นทางกลุ่ม ${book.id}` : `第 ${book.id} 组路线`)
    : book.type === "tips"
      ? (language === "th" ? "คู่มือเสริมทักษะ" : "学习技巧指南")
      : book.type === "review"
        ? (language === "th" ? "คลังทบทวน" : "综合复习")
        : (language === "th" ? "สนามทดสอบ" : "最终挑战");

  useEffect(() => setSpread(0), [book.id]);

  useEffect(() => {
    const media = window.matchMedia?.("(max-width: 760px)");
    if (!media) return undefined;
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener?.("change", sync);
    return () => media.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);

    if (!isMobile) return () => window.removeEventListener("keydown", closeOnEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("full-book-popup-open");
    const frame = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("full-book-popup-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMobile, onClose]);

  const goToSpread = (next) => setSpread(Math.max(0, Math.min(1, next)));
  const pageLabel = spread === 0 ? "01—02" : "03—04";
  const trapPopupFocus = (event) => {
    if (!isMobile || event.key !== "Tab") return;
    const buttons = [...event.currentTarget.querySelectorAll("button:not(:disabled)")];
    if (!buttons.length) return;
    const first = buttons[0];
    const last = buttons.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const reader = (
    <div
      className={`full-book-reader ${isMobile ? "is-popup" : "is-inline"}`}
      role={isMobile ? "dialog" : "region"}
      aria-modal={isMobile || undefined}
      aria-label={`${language === "th" ? "หนังสือ" : "书籍"} ${book.title}`}
      onKeyDown={trapPopupFocus}
      onMouseDown={(event) => { if (isMobile && event.target === event.currentTarget) onClose(); }}
    >
      <div className="full-book-frame" style={{ "--book-accent": book.color }}>
        <header className="full-book-toolbar">
          <div><span>{typeLabel}</span><strong>{book.zhTitle}</strong></div>
          <div>
            <span>{language === "th" ? `หน้าคู่ ${pageLabel}` : `跨页 ${pageLabel}`}</span>
            <button ref={closeRef} type="button" onClick={onClose} aria-label={language === "th" ? "ปิดหนังสือ" : "合上书本"}>
              <i className="fas fa-xmark" aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="full-book-spread" key={`${book.id}-${spread}`}>
          {spread === 0 ? (
            <>
              <article className="full-book-page full-book-title-page">
                <span className="full-book-page-number">01</span>
                <div className="full-book-cover-mark" aria-hidden="true"><i>{book.no}</i><span>{book.zhTitle}</span></div>
                <p>{typeLabel}</p>
                <h3>{book.title}</h3>
                <small>{book.subtitle}</small>
                <footer><span>华韵学堂</span><b>HUAYUN LEARNING HUB</b></footer>
              </article>

              <article className="full-book-page full-book-overview-page">
                <span className="full-book-page-number">02</span>
                <p className="full-book-kicker">{language === "th" ? "เกี่ยวกับหนังสือเล่มนี้" : "关于这本书"}</p>
                <h3>{language === "th" ? "ภาพรวมการเรียนรู้" : "学习概览"}</h3>
                <p className="full-book-body">{book.desc}</p>
                <div className="full-book-facts">
                  {(book.items || []).slice(0, 3).map((item, index) => (
                    <div key={item.label}><span>{String(index + 1).padStart(2, "0")}</span><p>{item.label}</p></div>
                  ))}
                </div>
                {book.type === "unit" && <p className="full-book-private-note"><i className="fas fa-door-open" aria-hidden="true" /> {language === "th" ? "เปิดเรียนได้ทันที ไม่ต้องเข้าสู่ระบบ" : "无需登录，即刻学习"}</p>}
                <button type="button" className="full-book-turn-hint" onClick={() => goToSpread(1)}>
                  {language === "th" ? "เปิดสารบัญ" : "打开目录"}<i className="fas fa-arrow-right" aria-hidden="true" />
                </button>
              </article>
            </>
          ) : (
            <>
              <article className="full-book-page full-book-contents-page">
                <span className="full-book-page-number">03</span>
                <p className="full-book-kicker">CONTENTS · 目录</p>
                <h3>{language === "th" ? "สิ่งที่อยู่ในเล่ม" : "本书内容"}</h3>
                <div className="full-book-toc">
                  {(book.items || []).map((item, index) => (
                    <div key={item.label}><span>{String(index + 1).padStart(2, "0")}</span><p>{item.label}</p><i>{String((index + 1) * 4 + 1).padStart(2, "0")}</i></div>
                  ))}
                </div>
                <blockquote>{language === "th" ? "เรียนทีละส่วน ฝึกซ้ำ และกลับมาทบทวนได้ทุกเวลา" : "逐步学习、反复练习，随时回来复习。"}</blockquote>
              </article>

              <article className="full-book-page full-book-start-page">
                <span className="full-book-page-number">04</span>
                <div className="full-book-start-seal" aria-hidden="true">学</div>
                <p className="full-book-kicker">{language === "th" ? "พร้อมเริ่มแล้ว" : "准备开始"}</p>
                <h3>{book.title}</h3>
                <p className="full-book-body">{language === "th" ? "เปิดพื้นที่เรียนของเล่มนี้เพื่อดูบทเรียนและทำแบบฝึกได้ทันที โดยไม่มีการเก็บข้อมูลผู้เรียน" : "进入学习空间即可查看课程和练习，不收集学习者资料。"}</p>
                <button type="button" className="full-book-start-button" onClick={book.onStart}>
                  <span>{book.actionLabel}<small>{language === "th" ? "เข้าใช้ได้ทันทีโดยไม่ต้องสมัคร" : "无需注册即可使用"}</small></span>
                  <i className="fas fa-arrow-right" aria-hidden="true" />
                </button>
              </article>
            </>
          )}
        </div>

        <footer className="full-book-controls">
          <button type="button" disabled={spread === 0} onClick={() => goToSpread(spread - 1)}>
            <i className="fas fa-arrow-left" aria-hidden="true" />{language === "th" ? "หน้าก่อน" : "上一页"}
          </button>
          <div aria-label={language === "th" ? `หน้าคู่ที่ ${spread + 1} จาก 2` : `第 ${spread + 1} / 2 跨页`}>
            {[0, 1].map((index) => <button type="button" key={index} className={spread === index ? "active" : ""} onClick={() => goToSpread(index)} aria-label={`${language === "th" ? "ไปหน้าคู่" : "前往跨页"} ${index + 1}`} />)}
          </div>
          <button type="button" disabled={spread === 1} onClick={() => goToSpread(spread + 1)}>
            {language === "th" ? "หน้าถัดไป" : "下一页"}<i className="fas fa-arrow-right" aria-hidden="true" />
          </button>
        </footer>
      </div>
    </div>
  );

  return isMobile ? createPortal(reader, document.body) : reader;
}

export function LearningBoard({ language, theme, dashboard, onSelectUnit, onReview, onFinal, onPractice, onDictionary }) {
  const text = TEXT[language];
  const [activeId, setActiveId] = useState(null);
  const [category, setCategory] = useState("units");
  const detailRef = useRef(null);

  const books = useMemo(() => {
    const numerals = ["一", "二", "三", "四", "五"];
    const shortThaiTitles = ["ทักทาย", "ครอบครัว", "ช้อปปิ้ง", "เวลา", "เดินทาง"];

    const unitBooks = UNITS.map((unit, index) => {
      const copy = getUnitCopy(unit, language);
      const liveGroup = dashboard?.groups?.find((group) => group.id === unit.groupId);
      const lessonCount = Number(liveGroup?.lesson_count ?? unit.lessonCount);
      const memberCount = Number(liveGroup?.member_count ?? unit.memberCount);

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
        items: language === "th"
          ? [
              { label: `บทเรียน ${lessonCount} บท` },
              { label: `สมาชิก ${memberCount} คน` },
              { label: "หนังสือ HSK 1-3" },
            ]
          : [
              { label: `课程内容 ${lessonCount} 课` },
              { label: `学习团队 ${memberCount} 人` },
              { label: "HSK 1-3 教材" },
            ],
        actionLabel: language === "th" ? "เข้าสู่กลุ่ม" : "进入学习",
        onStart: () => onSelectUnit(unit.id),
      };
    });

    const guideBooks = [
      {
        type: "tips",
        id: "tips-memory",
        title: language === "th" ? "เทคนิคการจำ" : "记忆技巧",
        subtitle: "Memory",
        desc: language === "th"
          ? "จำคำศัพท์จีนด้วยการเชื่อมโยงภาพ เสียง และความหมาย เพื่อเรียกคืนได้ง่ายขึ้น"
          : "通过图像、声音和意义之间的联想，更轻松地记住中文词汇。",
        color: "#5B7E6C",
        progress: 0,
        no: "技",
        zhTitle: "记忆技巧",
        thTitle: "เทคนิคจำ",
        items: language === "th"
          ? [{ label: "จำด้วยภาพ" }, { label: "เชื่อมโยงเสียง" }, { label: "สร้างประโยค" }]
          : [{ label: "图像联想" }, { label: "声音联想" }, { label: "造句练习" }],
        actionLabel: language === "th" ? "เปิดโหมดฝึก" : "开始练习",
        onStart: onPractice,
      },
      {
        type: "tips",
        id: "tips-pronunciation",
        title: language === "th" ? "เทคนิคออกเสียง" : "发音技巧",
        subtitle: "Pronunciation",
        desc: language === "th"
          ? "ฝึกพินอิน วรรณยุกต์ทั้ง 4 เสียง และพยัญชนะจีนที่มักออกเสียงยาก"
          : "练习拼音、四声和容易混淆的中文声母。",
        color: "#7A4E8B",
        progress: 0,
        no: "音",
        zhTitle: "发音技巧",
        thTitle: "เทคนิคเสียง",
        items: language === "th"
          ? [{ label: "4 วรรณยุกต์" }, { label: "พยัญชนะยาก" }, { label: "ฝึกออกเสียง" }]
          : [{ label: "四声声调" }, { label: "难发声母" }, { label: "发音练习" }],
        actionLabel: language === "th" ? "เปิดคลังคำศัพท์" : "打开词典",
        onStart: onDictionary,
      },
    ];

    const examBooks = [
      {
        type: "review",
        id: "review",
        title: text.reviewTitle,
        subtitle: text.reviewSubtitle,
        desc: text.reviewDesc,
        color: "#7B8EC2",
        progress: 0,
        no: "七",
        zhTitle: "词汇复习",
        thTitle: "ทบทวนรวม",
        items: language === "th"
          ? [{ label: `คำศัพท์ ${TOTAL_VOCAB} คำ` }, { label: "ฝึกฟังและพูด" }]
          : [{ label: `词汇 ${TOTAL_VOCAB} 词` }, { label: "听说练习" }],
        actionLabel: text.openReview,
        onStart: onReview,
      },
      {
        type: "final",
        id: "final",
        title: text.finalTitle,
        subtitle: text.finalSubtitle,
        desc: text.finalDesc,
        color: "#D4A853",
        progress: 0,
        no: "八",
        zhTitle: "最终挑战",
        thTitle: "ด่านสุดท้าย",
        items: language === "th"
          ? [{ label: "แบบทดสอบรวมทุกบท" }, { label: "สุ่มคำถาม" }]
          : [{ label: "全课程测验" }, { label: "随机题目" }],
        actionLabel: text.finalStart,
        onStart: onFinal,
      },
    ];

    return [...unitBooks, ...guideBooks, ...examBooks];
  }, [dashboard, language, onDictionary, onFinal, onPractice, onReview, onSelectUnit, text]);

  const activeBook = books.find((book) => String(book.id) === String(activeId)) ?? null;
  const categories = [
    { id: "units", icon: "fa-book-open", label: language === "th" ? "5 กลุ่มเรียน" : "五个学习小组" },
    { id: "skills", icon: "fa-lightbulb", label: language === "th" ? "เทคนิคการเรียน" : "学习技巧" },
    { id: "challenges", icon: "fa-trophy", label: language === "th" ? "ทบทวนและทดสอบ" : "复习与挑战" },
    { id: "all", icon: "fa-layer-group", label: language === "th" ? "หนังสือทั้งหมด" : "全部书籍" },
  ];
  const visibleBooks = books.filter((book) => {
    if (category === "units") return book.type === "unit";
    if (category === "skills") return book.type === "tips";
    if (category === "challenges") return book.type === "review" || book.type === "final";
    return true;
  });
  const selectBook = useCallback((id) => {
    setActiveId((current) => (String(current) === String(id) ? null : id));
  }, []);

  useEffect(() => {
    if (!activeId || window.innerWidth <= 760) return undefined;
    const timer = setTimeout(() => {
      const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      detailRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }, 360);
    return () => clearTimeout(timer);
  }, [activeId]);

  return (
    <section className="library-experience" aria-labelledby="library-title">
      <div className="library-shell">
        <header className="library-heading">
          <div>
            <p><span aria-hidden="true">藏书阁</span>{language === "th" ? "หอสมุดการเรียนรู้" : "华韵互动藏书阁"}</p>
            <h2 id="library-title">{language === "th" ? "เลือกหนังสือ แล้วเริ่มเส้นทางของคุณ" : "选一本书，开始你的学习旅程"}</h2>
            <span>{language === "th" ? "หยิบหน้าปกเพื่อดูเนื้อหา แล้วเข้าสู่พื้นที่เรียนได้ทันที" : "点击封面查看内容，无需登录即可开始学习。"}</span>
          </div>
          <div className="library-progress-summary is-open-access">
            <span><i className="fas fa-unlock-keyhole" aria-hidden="true" /></span>
            <div><strong>{language === "th" ? "เปิดให้ทุกคน" : "向所有人开放"}</strong><small>{language === "th" ? "ไม่ต้อง Login หรือ Sign up" : "无需登录或注册"}</small></div>
          </div>
        </header>

        <div className="library-filters" role="group" aria-label={language === "th" ? "หมวดหนังสือ" : "书籍分类"}>
          {categories.map((item) => (
            <button
              type="button"
              key={item.id}
              className={category === item.id ? "active" : ""}
              aria-pressed={category === item.id}
              onClick={() => { setCategory(item.id); setActiveId(null); }}
            >
              <i className={`fas ${item.icon}`} aria-hidden="true" />
              {item.label}
              <span>{item.id === "units" ? 5 : item.id === "skills" ? 2 : item.id === "challenges" ? 2 : books.length}</span>
            </button>
          ))}
        </div>

        <div className={`library-stage ${activeBook ? "has-active-book" : ""}`}>
          <div className="library-shelf-panel">
            <div className="library-shelf-heading">
              <div><span aria-hidden="true">书</span><strong>{categories.find((item) => item.id === category)?.label}</strong></div>
              <small>{language === "th" ? `${visibleBooks.length} เล่ม · เลือกได้ทุกเล่ม` : `${visibleBooks.length} 本 · 均可选择`}</small>
            </div>
            <DeferredBookshelf
              books={visibleBooks}
              activeId={activeId}
              onSelectBook={selectBook}
              language={language}
              theme={theme}
            />
          </div>

          {activeBook ? (
            <div ref={detailRef} className="library-full-book-slot" aria-live="polite">
              <FullBookReader book={activeBook} language={language} onClose={() => setActiveId(null)} />
            </div>
          ) : (
            <aside ref={detailRef} className="library-book-detail" style={{ "--active-book": "var(--accent)" }}>
              <div className="library-book-guide">
                <div className="library-guide-seal" aria-hidden="true"><span>阅</span><i /></div>
                <p>{language === "th" ? "พร้อมให้คุณค้นพบ" : "等待你的探索"}</p>
                <h3>{language === "th" ? "หยิบหนังสือจากชั้น" : "从书架上选一本书"}</h3>
                <span>{language === "th" ? "คลิกหน้าปก 3D หรือชื่อหนังสือด้านล่าง แล้วหนังสือจะเปิดพร้อมรายละเอียด" : "点击三维封面或下方书名，即可打开并查看详细内容。"}</span>
                <div><b><i className="fas fa-hand-pointer" aria-hidden="true" />{language === "th" ? "เลือก" : "选择"}</b><span aria-hidden="true">→</span><b><i className="fas fa-book-open" aria-hidden="true" />{language === "th" ? "เปิด" : "打开"}</b><span aria-hidden="true">→</span><b><i className="fas fa-graduation-cap" aria-hidden="true" />{language === "th" ? "เรียน" : "学习"}</b></div>
              </div>
            </aside>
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
  const stats = [
    { label: text.statUnits, value: summary.total_groups ?? 5, icon: "fa-layer-group", color: "var(--accent)" },
    { label: text.statVocab, value: summary.total_lessons ?? 48, icon: "fa-book-open", color: "var(--gold)" },
    { label: text.statQuiz, value: "1—3", icon: "fa-graduation-cap", color: "#5BA8C8" },
    { label: text.statSpeech, value: memberTotal, icon: "fa-user-group", color: "#E8726C" },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 pb-16">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card text-center">
            <i className={`fas ${stat.icon} mb-2 text-lg`} style={{ color: stat.color }} aria-hidden="true" />
            <div className="mb-1 font-serif text-2xl font-bold">{stat.value}</div>
            <div className="text-xs text-muted">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}


