import { useEffect, useState } from "react";

function shuffle(items) {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }
  return next;
}

function VocabCard({ item, text, language, getMeaning, speakChinese }) {
  const [flipped, setFlipped] = useState(false);
  const meaning = getMeaning(item, language);

  return (
    <div className="card-flip h-[230px]">
      <div className={`card-flip-inner h-full w-full ${flipped ? "flipped" : ""}`}>
        <button className="card-front vocab-card flex cursor-pointer flex-col items-center justify-center rounded-2xl p-6" onClick={() => setFlipped(true)}>
          <span className="mb-3 font-serif text-5xl font-black">{item.char}</span>
          <span className="mb-3 text-sm text-vermillion">{item.pinyin}</span>
          <span
            className="speak-btn cursor-pointer"
            onClick={(event) => {
              event.stopPropagation();
              speakChinese(item.char);
            }}
            role="button"
            tabIndex={0}
            aria-label={text.playAudio}
          >
            <i className="fas fa-volume-up text-lg text-muted" aria-hidden="true" />
          </span>
          <span className="absolute bottom-3 text-[10px] text-muted/60">{text.tapFlip}</span>
        </button>
        <button className="card-back vocab-card flex cursor-pointer flex-col items-center justify-center rounded-2xl p-6" onClick={() => setFlipped(false)}>
          <span className="mb-2 text-xs tracking-wider text-gold">{text.meaningLabel}</span>
          <span className="mb-4 text-center text-xl font-semibold">{meaning}</span>
          <span className="mb-1 font-serif text-sm text-vermillion">{item.char}</span>
          <span className="text-xs text-muted">{item.pinyin}</span>
          <span className="absolute bottom-3 text-[10px] text-muted/60">{text.tapBack}</span>
        </button>
      </div>
    </div>
  );
}

function QuizSection({ unit, text, language, getMeaning, speakChinese, onComplete }) {
  const [questions, setQuestions] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const nextQuestions = unit.vocab.map((item) => {
      const others = shuffle(unit.vocab.filter((candidate) => candidate.pinyin !== item.pinyin))
        .slice(0, 3)
        .map((candidate) => getMeaning(candidate, language));

      const correct = getMeaning(item, language);
      return { ...item, options: shuffle([correct, ...others]), correct };
    });

    setQuestions(shuffle(nextQuestions).slice(0, Math.min(6, nextQuestions.length)));
    setQuestionIndex(0);
    setScore(0);
    setSelected(null);
    setAnswered(false);
    setFinished(false);
  }, [unit, language, getMeaning]);

  const pick = (option) => {
    if (answered) return;
    setSelected(option);
    setAnswered(true);
    if (option === questions[questionIndex].correct) setScore((current) => current + 1);
  };

  const next = () => {
    if (questionIndex + 1 >= questions.length) {
      setFinished(true);
      return;
    }

    setQuestionIndex((current) => current + 1);
    setSelected(null);
    setAnswered(false);
  };

  if (!questions.length) return null;

  if (finished) {
    const percent = Math.round((score / questions.length) * 100);
    const passed = percent >= 80;

    return (
      <div className="animate-fade-up py-12 text-center">
        <div className={`mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full ${passed ? "bg-green-500/15" : "bg-vermillion/15"}`}>
          <i className={`fas ${passed ? "fa-trophy text-green-400" : "fa-redo text-vermillion"} text-3xl`} aria-hidden="true" />
        </div>
        <h3 className="mb-2 font-serif text-2xl font-bold">{passed ? text.great : text.keepGoing}</h3>
        <p className="mb-1 text-lg text-gold">
          {score} / {questions.length}
        </p>
        <p className="mb-6 text-sm text-muted">
          {text.accuracy} {percent}%
        </p>
        <button onClick={() => onComplete(score)} className="cursor-pointer rounded-xl bg-vermillion px-6 py-3 text-sm font-semibold text-parchment transition-all hover:scale-105 active:scale-95">
          {text.completeUnit}
        </button>
      </div>
    );
  }

  const question = questions[questionIndex];

  return (
    <div className="animate-fade-up">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-xs text-muted">
          {text.question} {questionIndex + 1} / {questions.length}
        </span>
        <span className="text-xs font-medium text-gold">
          {text.score}: {score}
        </span>
      </div>
      <div className="mb-8 h-1 w-full rounded-full bg-white/[0.06]">
        <div className="progress-fill h-full rounded-full" style={{ width: `${((questionIndex + (answered ? 1 : 0)) / questions.length) * 100}%` }} />
      </div>
      <div className="mb-8 text-center">
        <div className="mb-3 font-serif text-6xl font-black">{question.char}</div>
        <div className="text-sm text-muted">{question.pinyin}</div>
        <button className="speak-btn mt-2 cursor-pointer text-vermillion" onClick={() => speakChinese(question.char)} aria-label={text.playAudio}>
          <i className="fas fa-volume-up" aria-hidden="true" />
        </button>
      </div>
      <p className="mb-4 text-center text-xs text-muted">{text.chooseTranslation}</p>
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {question.options.map((option) => {
          let className = "quiz-option cursor-pointer rounded-xl px-5 py-4 text-center text-sm font-medium";
          if (answered) {
            if (option === question.correct) className += " correct";
            else if (option === selected) className += " wrong";
          }

          return (
            <button key={option} className={className} onClick={() => pick(option)} disabled={answered}>
              {option}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="animate-fade-up text-center">
          <button onClick={next} className="cursor-pointer rounded-xl bg-vermillion px-6 py-3 text-sm font-semibold text-parchment transition-all hover:scale-105 active:scale-95">
            {questionIndex + 1 >= questions.length ? text.viewResult : text.next}
          </button>
        </div>
      )}
    </div>
  );
}

export default function UnitLessonPage({
  unit,
  copy,
  text,
  language,
  subUnits = [],
  activeSubUnitId = null,
  onSubUnitSelect,
  onBack,
  onProgressUpdate,
  onToast,
  getMeaning,
  speakChinese,
}) {
  const [mode, setMode] = useState("learn");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [unit.id]);

  const handleComplete = (finalScore) => {
    onProgressUpdate(unit.id, true);
    const total = Math.min(6, unit.vocab.length);
    onToast(text.unitComplete(unit.id, Math.round((finalScore / total) * 100)));
  };

  return (
    <div className={`min-h-screen px-6 pb-20 pt-28 transition-all duration-500 ${visible ? "opacity-100" : "opacity-0"}`}>
      <div className="mx-auto max-w-5xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl font-serif text-2xl font-black" style={{ background: `${unit.color}20`, color: unit.color }}>
              {unit.id}
            </span>
            <span>
              <h1 className="font-serif text-3xl font-black">{copy.title}</h1>
              <p className="text-sm tracking-wider" style={{ color: unit.color }}>
                {copy.subtitle.toUpperCase()}
              </p>
            </span>
          </div>
          <p className="text-sm text-muted">{copy.desc}</p>
        </div>

        {subUnits.length > 0 && (
          <div className="mb-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-muted">
              {language === "th" ? "ยูนิตย่อย" : "Sub-units"}
            </p>
            <div className="flex flex-wrap gap-2">
              {subUnits.map((subUnitId) => {
                const active = activeSubUnitId === subUnitId;
                return (
                  <button
                    key={subUnitId}
                    onClick={() => onSubUnitSelect?.(subUnitId)}
                    className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-semibold transition-all ${active ? "border-gold bg-gold/15 text-gold" : "border-white/10 bg-white/[0.04] text-muted hover:border-vermillion/40 hover:text-vermillion"}`}
                  >
                    {subUnitId}
                  </button>
                );
              })}
            </div>
            {activeSubUnitId && (
              <p className="mt-3 text-xs text-muted">
                {language === "th" ? "กำลังใช้งาน path" : "Current path"}: /units/{unit.id}/{activeSubUnitId}
              </p>
            )}
          </div>
        )}

        <div className="mb-10 flex w-fit gap-2 rounded-xl bg-white/[0.04] p-1">
          <button
            onClick={() => setMode("learn")}
            className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-medium transition-all ${mode === "learn" ? "shadow-lg" : ""}`}
            style={{ background: mode === "learn" ? "var(--accent)" : "transparent", color: mode === "learn" ? "var(--fg)" : "var(--muted)" }}
          >
            <i className="fas fa-book-open mr-2" aria-hidden="true" />
            {text.learnVocab}
          </button>
          <button
            onClick={() => setMode("quiz")}
            className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-medium transition-all ${mode === "quiz" ? "shadow-lg" : ""}`}
            style={{ background: mode === "quiz" ? "var(--gold)" : "transparent", color: mode === "quiz" ? "#080810" : "var(--muted)" }}
          >
            <i className="fas fa-pen-to-square mr-2" aria-hidden="true" />
            {text.quiz}
          </button>
        </div>

        {mode === "learn" ? (
          <div className="grid grid-cols-1 gap-5 stagger-children sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {unit.vocab.map((item) => (
              <VocabCard key={`${unit.id}-${item.char}`} item={item} text={text} language={language} getMeaning={getMeaning} speakChinese={speakChinese} />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-lg">
            <QuizSection unit={unit} text={text} language={language} getMeaning={getMeaning} speakChinese={speakChinese} onComplete={handleComplete} />
          </div>
        )}
      </div>
    </div>
  );
}
