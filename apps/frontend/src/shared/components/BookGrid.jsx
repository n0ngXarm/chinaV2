import { useMemo } from "react";

export default function BookGrid({
  books = [],
  activeId = null,
  onSelectBook,
  language = "th",
  theme = "dark"
}) {
  const gridBooks = useMemo(() => books, [books]);

  return (
    <div className="book-grid-view" role="list" aria-label={language === "th" ? "รายการหนังสือ" : "书籍列表"}>
      {gridBooks.map((book) => (
        <article
          key={book.id}
          className={`book-grid-card ${String(activeId) === String(book.id) ? "is-active" : ""}`}
          role="listitem"
          style={{
            "--book-color": book.color,
            "--theme-book-color": theme === "light"
              ? `color-mix(in srgb, ${book.color} 65%, #F5EFEB 35%)`
              : `color-mix(in srgb, ${book.color} 75%, #15181f 25%)`
          }}
          onClick={() => onSelectBook?.(book.id)}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelectBook?.(book.id); } }}
          tabIndex={0}
        >
          <div 
            className="book-grid-cover" 
            style={{ 
              backgroundImage: `url(/covers/cover${book.id}.webp)`,
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >
            <span className="book-grid-type">
              {book.type === "unit"
                ? (language === "th" ? `หน่วย ${book.id}` : `第 ${book.id} 单元`)
                : book.type === "tips"
                ? (language === "th" ? "คู่มือ" : "指南")
                : (language === "th" ? "ทดสอบ" : "测验")}
            </span>
          </div>
          <div className="book-grid-info">
            <strong>{book.title}</strong>
            <small>{book.subtitle}</small>
            <button
              type="button"
              className="book-grid-start-btn"
              onClick={(e) => { e.stopPropagation(); onSelectBook?.(book.id); }}
            >
              <i className="fas fa-book-open" aria-hidden="true" />
              <span>{book.actionLabel ?? (language === "th" ? "เริ่มเรียน" : "开始学习")}</span>
              <i className="fas fa-arrow-right" aria-hidden="true" style={{ marginLeft: "auto" }} />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
