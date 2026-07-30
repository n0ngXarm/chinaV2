import {
  GROUP_TEXT,
  LESSON_COVER_META,
} from "../../../shared/features/group-portal/data/group-content.js";
import { contentCount } from "../../../shared/features/group-portal/group.utils.js";

// English titles for Group 1 lessons (Greetings & Self-Introduction theme)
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

export function Group1LessonList({ level, lessons, onBack, onSelect, language }) {
  const text = GROUP_TEXT[language];

  const lessonSubtitleTh = (lesson) =>
    lesson.title_th || text.translationPending;

  const lessonSubtitleZh = (lesson) =>
    LESSON_COVER_META[lesson.id]?.pinyin || text.translationPending;

  const lessonSubtitleEn = (lesson) =>
    LESSON_TITLE_EN[lesson.id] || "—";

  return (
    <main className="group-main group-inner-main">
      <button className="group-back" type="button" onClick={onBack}>
        ← {text.backOverview}
      </button>
      <section className="lesson-list-panel">
        <div className="lesson-list-intro">
          <p>{text.textbook}</p>
          <h1>{level}</h1>
          <span>{text.ownedLessons(lessons.length)}</span>
        </div>
        <div className="lesson-list">
          {lessons.map((lesson) => {
            const ready = contentCount(lesson) > 0;
            return (
              <button
                type="button"
                key={lesson.id}
                onClick={() => onSelect(lesson)}
                className={ready ? "is-ready" : "is-pending"}
              >
                <span className="lesson-number">
                  {String(lesson.lesson_number).padStart(2, "0")}
                </span>

                <span className="lesson-name">
                  <strong>{lesson.title_zh || text.lessonFallback(lesson.lesson_number)}</strong>

                  {/* Thai subtitle */}
                  <small style={{ display: "block", color: "var(--group-accent, #d85b47)", opacity: 0.85 }}>
                    {lessonSubtitleTh(lesson)}
                  </small>

                  {/* English subtitle — always show */}
                  <small style={{ display: "block", color: "#7c7264", fontStyle: "italic", fontSize: "0.8em" }}>
                    {lessonSubtitleEn(lesson)}
                  </small>
                </span>

                <span className="lesson-tags">
                  {ready ? <b>{text.ready}</b> : <em>{text.pending}</em>}
                </span>
                <span className="lesson-open" aria-hidden="true">→</span>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default Group1LessonList;
