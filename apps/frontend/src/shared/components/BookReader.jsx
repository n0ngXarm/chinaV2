import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function BookReader({ book, language, onClose }) {
  const [spread, setSpread] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const closeRef = useRef(null);
  const frameRef = useRef(null);

  const typeLabel = book.type === "unit"
    ? (language === "th" ? `เส้นทางกลุ่ม ${book.id}` : `第 ${book.id} 组路线`)
    : book.type === "tips"
    ? (language === "th" ? "คู่มือเสริมทักษะ" : "学习技巧指南")
    : book.type === "review"
    ? (language === "th" ? "คลังทบทวน" : "综合复习")
    : (language === "th" ? "สนามทดสอบ" : "最终挑战");

  useEffect(() => { setSpread(0); setFlipping(false); }, [book.id]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("book-reader-open");
    const raf = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove("book-reader-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const goToSpread = useCallback((next) => {
    const target = Math.max(0, Math.min(1, next));
    if (target === spread || flipping) return;
    setFlipping(true);
    setTimeout(() => {
      setSpread(target);
      setFlipping(false);
    }, 380);
  }, [spread, flipping]);

  const trapFocus = useCallback((e) => {
    if (e.key !== "Tab") return;
    const btns = [...e.currentTarget.querySelectorAll("button:not(:disabled), a")];
    if (!btns.length) return;
    const first = btns[0], last = btns[btns.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }, []);

  const modal = (
    <div
      className="breader-backdrop"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label={`${language === "th" ? "หนังสือ" : "书籍"} ${book.title}`}
      onKeyDown={trapFocus}
    >
      <div
        ref={frameRef}
        className="breader-frame"
        style={{ "--book-accent": book.color }}
      >
        {/* ─── Toolbar ─── */}
        <header className="breader-toolbar">
          <div className="breader-meta">
            <span className="breader-tag" style={{ background: book.color }}>
              {typeLabel}
            </span>
            <strong>{book.zhTitle}</strong>
            <span className="breader-subtitle">{book.title}</span>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="breader-close"
            onClick={onClose}
            aria-label={language === "th" ? "ปิดหนังสือ" : "合上书本"}
          >
            <i className="fas fa-xmark" aria-hidden="true" />
          </button>
        </header>

        {/* ─── Open Book Body ─── */}
        <div className={`breader-body ${flipping ? "is-flipping" : ""}`}>
          {/* Spine crease */}
          <div className="book-spine-crease" aria-hidden="true" />

          {/* LEFT PAGE */}
          <article className={`book-page book-page-left ${spread === 0 ? "page-cover" : "page-toc"}`}>
            <span className="book-page-num">{spread === 0 ? "01" : "03"}</span>

            {spread === 0 ? (
              /* ── Cover page ── */
              <>
                <div className="book-cover-emblem" aria-hidden="true">
                  <div className="book-cover-circle" style={{ background: book.color }}>
                    <span>{book.no}</span>
                  </div>
                </div>
                <p className="book-kicker">{typeLabel}</p>
                <h2>{book.title}</h2>
                <small>{book.subtitle}</small>
                <div className="book-cover-footer" aria-hidden="true">
                  <span>华韵学堂</span>
                  <b>HUAYUN LEARNING HUB</b>
                </div>
              </>
            ) : (
              /* ── TOC page ── */
              <>
                <header className="book-toc-header">
                  <i className="fas fa-list" aria-hidden="true" />
                  <p className="book-kicker">{language === "th" ? "สารบัญ" : "目 录"}</p>
                </header>
                <div className={`book-toc ${(book.items || []).length > 8 ? "has-many" : ""}`}>
                  {(book.items || []).map((item, idx) => {
                    const clickable = !!item.lessonId && typeof book.onSelectLesson === "function";
                    const inner = (
                      <>
                        <span className="toc-num">{String(idx + 1).padStart(2, "0")}</span>
                        <span className="toc-label">{item.label}</span>
                        <span className="toc-page">{String((idx + 1) * 4 + 1).padStart(2, "0")}</span>
                      </>
                    );
                    return clickable ? (
                      <button key={item.label} type="button" className="toc-row toc-row-btn"
                        onClick={() => book.onSelectLesson(item)}>
                        {inner}
                      </button>
                    ) : (
                      <div key={item.label} className="toc-row">{inner}</div>
                    );
                  })}
                </div>
                {(book.items || []).length <= 8 && (
                  <footer className="book-toc-quote">
                    <i className="fas fa-quote-left" aria-hidden="true" />
                    <blockquote>{language === "th" ? "เรียนทีละส่วน ฝึกซ้ำ และกลับมาทบทวนได้ทุกเวลา" : "逐步学习、反复练习，随时回来复习。"}</blockquote>
                  </footer>
                )}
              </>
            )}
          </article>

          {/* RIGHT PAGE */}
          <article className={`book-page book-page-right ${spread === 0 ? "page-overview" : "page-start"}`}>
            <span className="book-page-num">{spread === 0 ? "02" : "04"}</span>

            {spread === 0 ? (
              /* ── Overview page ── */
              <>
                <p className="book-kicker">{language === "th" ? "เกี่ยวกับหนังสือเล่มนี้" : "关于这本书"}</p>
                <h3>{language === "th" ? "ภาพรวมการเรียนรู้" : "学习概览"}</h3>
                <p className="book-body">{book.desc}</p>

                <div className="book-facts">
                  {(book.items || []).slice(0, 4).map((item, idx) => (
                    <div key={item.label} className="book-fact-row">
                      <span>{String(idx + 1).padStart(2, "0")}</span>
                      <p>{item.label}</p>
                    </div>
                  ))}
                </div>

                {book.type === "unit" && (
                  <p className="book-open-note">
                    <i className="fas fa-door-open" aria-hidden="true" />
                    {language === "th" ? "เปิดเรียนได้ทันที ไม่ต้องเข้าสู่ระบบ" : "无需登录，即刻学习"}
                  </p>
                )}

                <button type="button" className="book-turn-btn" onClick={() => goToSpread(1)}>
                  <i className="fas fa-book-open" aria-hidden="true" />
                  {language === "th" ? "เปิดสารบัญ" : "打开目录"}
                  <i className="fas fa-arrow-right" aria-hidden="true" />
                </button>
              </>
            ) : (
              /* ── Start page ── */
              <>
                <div className="book-start-seal" aria-hidden="true">学</div>
                <p className="book-kicker">{language === "th" ? "พร้อมเริ่มแล้ว" : "准备开始"}</p>
                <h3>{book.title}</h3>
                <p className="book-body">
                  {language === "th"
                    ? "เปิดพื้นที่เรียนของเล่มนี้เพื่อดูบทเรียนและทำแบบฝึกได้ทันที โดยไม่มีการเก็บข้อมูลผู้เรียน"
                    : "进入学习空间即可查看课程和练习，不收集学习者资料。"}
                </p>
                <button type="button" className="book-start-btn" onClick={book.onStart}>
                  <span>
                    {book.actionLabel}
                    <small>{language === "th" ? "เข้าใช้ได้ทันทีโดยไม่ต้องสมัคร" : "无需注册即可使用"}</small>
                  </span>
                  <i className="fas fa-arrow-right" aria-hidden="true" />
                </button>
              </>
            )}
          </article>
        </div>

        {/* ─── Bottom Controls ─── */}
        <footer className="breader-controls">
          <button type="button" disabled={spread === 0} onClick={() => goToSpread(spread - 1)}
            aria-label={language === "th" ? "หน้าก่อน" : "上一页"}>
            <i className="fas fa-arrow-left" aria-hidden="true" />
            <span>{language === "th" ? "หน้าก่อน" : "上一页"}</span>
          </button>

          <div className="breader-dots" aria-label={`หน้าคู่ ${spread + 1} / 2`}>
            {[0, 1].map(idx => (
              <button key={idx} type="button"
                className={spread === idx ? "active" : ""}
                onClick={() => goToSpread(idx)}
                aria-label={`หน้าคู่ ${idx + 1}`}
              />
            ))}
          </div>

          <button type="button" disabled={spread === 1} onClick={() => goToSpread(spread + 1)}
            aria-label={language === "th" ? "หน้าถัดไป" : "下一页"}>
            <span>{language === "th" ? "หน้าถัดไป" : "下一页"}</span>
            <i className="fas fa-arrow-right" aria-hidden="true" />
          </button>
        </footer>

        {/* Cover image strip on left edge */}
        <div
          className="breader-cover-strip"
          style={{ backgroundImage: `url(/covers/cover${book.id}.webp)` }}
          aria-hidden="true"
        />
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}
