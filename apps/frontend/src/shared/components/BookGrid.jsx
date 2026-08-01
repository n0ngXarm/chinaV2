import { useMemo } from "react";
import Icon from "./ui/Icon.jsx";
import { arrowRightIcon, bookOpenIcon } from "./ui/iconPaths.js";

export default function BookGrid({
  books = [],
  activeId = null,
  onSelectBook,
  language = "th",
  theme = "light"
}) {
  const gridBooks = useMemo(() => books, [books]);

  return (
    <div className="book-grid-view" role="list" aria-label={language === "th" ? "รายการหนังสือ 3D Codrops" : "Codrops 3D 书籍列表"}>
      {gridBooks.map((book) => {
        const bookTypeLabel = book.type === "unit"
          ? (language === "th" ? `หน่วย ${book.id}` : `第 ${book.id} 单元`)
          : book.type === "tips"
          ? (language === "th" ? "คู่มือ" : "指南")
          : (language === "th" ? "ทดสอบ" : "测验");

        return (
          <article
            key={book.id}
            className={`codrops-book-wrapper ${String(activeId) === String(book.id) ? "is-active" : ""}`}
            role="listitem"
            style={{
              "--book-color": book.color || "#c24e36",
              "--theme-book-color": theme === "light"
                ? `color-mix(in srgb, ${book.color || "#c24e36"} 65%, #F5EFEB 35%)`
                : `color-mix(in srgb, ${book.color || "#c24e36"} 75%, #15181f 25%)`
            }}
            onClick={() => onSelectBook?.(book.id)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelectBook?.(book.id); } }}
            tabIndex={0}
          >
            <div className="codrops-book-container">
              <figure className="book">

                {/* Hardcover Front */}
                <ul className="hardcover_front">
                  <li>
                    <div 
                      className="coverDesign"
                      style={{ 
                        backgroundImage: `url(/covers/cover${book.id}.webp)`,
                        backgroundColor: book.color || "#c24e36"
                      }}
                    >
                      <span className="ribbon">{bookTypeLabel}</span>
                      <div className="coverDesign-overlay">
                        <h1>{book.zhTitle || "华韵"}</h1>
                        <p>{book.title}</p>
                      </div>
                    </div>
                  </li>
                  <li>
                    <div className="hardcover_inside_left">
                      <span className="inside-tag">华韵 HSK 1-3</span>
                      <h3>{book.zhTitle || "华韵"}</h3>
                      <p>{book.title}</p>
                      <div className="inside-stamp">印</div>
                    </div>
                  </li>
                </ul>

                {/* Animated Pages (5 Leaves) */}
                <ul className="page">
                  <li />
                  <li>
                    <div className="page-inner-content">
                      <span>{book.subtitle}</span>
                    </div>
                  </li>
                  <li />
                  <li />
                  <li>
                    <div className="page-inner-content">
                      <strong>{book.title}</strong>
                      <span className="inside-action-badge">{book.actionLabel ?? (language === "th" ? "เริ่มเรียน" : "开始学习")}</span>
                    </div>
                  </li>
                </ul>

                {/* Hardcover Back */}
                <ul className="hardcover_back">
                  <li />
                  <li />
                </ul>

                {/* Book Spine */}
                <ul className="book_spine">
                  <li style={{ backgroundColor: book.color || "#c24e36" }}>
                    <span className="spine-title">{book.zhTitle || book.title}</span>
                  </li>
                  <li />
                </ul>

              </figure>
            </div>

            {/* Book Info Box & Button */}
            <div className="book-grid-info">
              <strong>{book.title}</strong>
              <small>{book.subtitle}</small>
              <button
                type="button"
                className="book-grid-start-btn"
                onClick={(e) => { e.stopPropagation(); onSelectBook?.(book.id); }}
              >
                <Icon paths={bookOpenIcon} />
                <span>{book.actionLabel ?? (language === "th" ? "เริ่มเรียน" : "开始学习")}</span>
                <Icon paths={arrowRightIcon} style={{ marginLeft: "auto" }} />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
