/**
 * BookScrollShelf — replaces the Three.js bookshelf.
 *
 * Layout: vertical scroll list of books.
 * Odd  books (0, 2, …) → image/info LEFT  | colour panel RIGHT
 * Even books (1, 3, …) → colour panel LEFT | image/info RIGHT
 *
 * The "colour panel" is a solid block in the book's theme colour,
 * carrying the Chinese title in large typography.
 *
 * Clicking either panel selects the book (calls onSelectBook).
 */

import { useRef } from "react";
import SingleBookCanvas from "./SingleBookCanvas.jsx";
import Icon from "./ui/Icon.jsx";
import { arrowRightIcon, bookOpenIcon } from "./ui/iconPaths.js";

// ── helper: convert hex/rgb color to a darker shade for text contrast ──
function darkenHex(hex, amount = 0.35) {
  const c = hex.replace("#", "");
  const n = parseInt(c.length === 3 ? c.split("").map((x) => x + x).join("") : c, 16);
  const r = Math.max(0, ((n >> 16) & 0xff) - Math.round(255 * amount));
  const g = Math.max(0, ((n >> 8)  & 0xff) - Math.round(255 * amount));
  const b = Math.max(0, ( n        & 0xff) - Math.round(255 * amount));
  return `rgb(${r},${g},${b})`;
}

// ── Single book row ────────────────────────────────────────────────────────────
function BookRow({ book, index, isActive, onSelect, language, theme }) {
  const isEven = index % 2 === 0;
  // colour panel is on the RIGHT for even, LEFT for odd
  const colorFirst = !isEven;

  const colorPanel = (
    <div
      className={`bss-color-panel ${isActive ? "is-active" : ""}`}
      style={{ "--bss-color": book.color, "--bss-dark": darkenHex(book.color) }}
      onClick={() => onSelect(book.id)}
      role="button"
      tabIndex={-1}
      aria-hidden="true"
    >
      <span className="bss-zh-big" aria-hidden="true">{book.zhTitle}</span>
      <SingleBookCanvas
        color={book.color}
        theme={theme}
        zhTitle={book.zhTitle}
        title={book.title}
        no={book.no}
      />
      <span className="bss-no-badge">{book.no}</span>
    </div>
  );

  const infoPanel = (
    <div
      className={`bss-info-panel ${isActive ? "is-active" : ""}`}
      onClick={() => onSelect(book.id)}
      role="button"
      tabIndex={0}
      aria-label={`${language === "th" ? "เลือก" : "选择"} ${book.title}`}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onSelect(book.id); }}
    >
      {/* Accent stripe on the inner edge */}
      <span className="bss-stripe" style={{ background: book.color }} aria-hidden="true" />

      <div className="bss-info-body">
        <div className="bss-meta">
          <span className="bss-tag" style={{ background: book.color }}>
            {book.type === "unit" ? (language === "th" ? "หน่วยเรียน" : "学习单元")
              : book.type === "tips" ? (language === "th" ? "เทคนิค" : "技巧")
              : (language === "th" ? "ทดสอบ" : "测验")}
          </span>
          <span className="bss-subtitle">{book.subtitle}</span>
        </div>

        <h3 className="bss-title">{book.title}</h3>
        <p className="bss-desc">{book.desc}</p>

        {book.items && book.items.length > 0 && (
          <ul className="bss-items" aria-label={language === "th" ? "หัวข้อ" : "主题"}>
            {book.items.slice(0, 3).map((item, i) => (
              <li key={i}>
                <span className="bss-item-dot" style={{ background: book.color }} />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="bss-cta" style={{ "--bss-color": book.color }}>
          <span className="bss-cta-inner">
            <Icon paths={bookOpenIcon} />
            {book.actionLabel ?? (language === "th" ? "ดูรายละเอียด" : "查看详情")}
          </span>
          <Icon paths={arrowRightIcon} className="bss-cta-arrow" />
        </div>
      </div>
    </div>
  );

  return (
    <article
      className={`bss-row ${isActive ? "is-active" : ""} ${colorFirst ? "color-first" : "color-second"}`}
      style={{ "--bss-color": book.color }}
    >
      {colorFirst ? colorPanel : infoPanel}
      {colorFirst ? infoPanel : colorPanel}
    </article>
  );
}

// ── Main export ────────────────────────────────────────────────────────────────
export default function BookScrollShelf({ books, activeId, onSelectBook, language, theme }) {
  const listRef = useRef(null);

  if (!books || books.length === 0) return null;

  return (
    <div className="bss-shelf" ref={listRef} aria-label={language === "th" ? "รายการหนังสือ" : "书籍列表"}>
      {books.map((book, index) => (
        <BookRow
          key={book.id}
          book={book}
          index={index}
          isActive={String(activeId) === String(book.id)}
          onSelect={onSelectBook}
          language={language}
          theme={theme}
        />
      ))}
    </div>
  );
}
