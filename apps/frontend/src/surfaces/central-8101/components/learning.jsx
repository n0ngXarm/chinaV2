import { useEffect, useRef, useState } from "react";

import {
  UNITS,
  TEXT,
  getUnitCopy,
  getMeaning,
} from "../../../shared/data/constants.js";
import Icon from "../../../shared/components/ui/Icon.jsx";
import {
  arrowRightIcon,
  checkIcon,
  redoIcon,
  trophyIcon,
  volumeUpIcon,
} from "../../../shared/components/ui/iconPaths.js";
import { shuffle, speakChinese } from "../central.utils.js";

export function UnitCard({ unit, completed, onClick, language }) {
  const text = TEXT[language];
  const copy = getUnitCopy(unit, language);

  return (
    <button onClick={() => onClick(unit.id)} className="unit-card group w-full cursor-pointer rounded-2xl p-6 text-left">
      <div className="mb-5 flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl font-serif text-xl font-black" style={{ background: `${unit.color}20`, color: unit.color }}>
          {unit.id}
        </span>
        {completed && (
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-500/15">
            <Icon paths={checkIcon} className="text-xs text-green-400" />
          </span>
        )}
      </div>
      <h3 className="mb-1 font-serif text-xl font-bold">{copy.title}</h3>
      <p className="mb-3 text-xs tracking-wider" style={{ color: unit.color }}>
        {copy.subtitle.toUpperCase()}
      </p>
      <p className="mb-5 text-sm leading-relaxed text-muted">{copy.desc}</p>
      <div className="mb-4 flex flex-wrap gap-2">
        {unit.vocab.slice(0, 4).map((item) => (
          <span key={item.char} className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-serif text-xs">
            {item.char}
          </span>
        ))}
        {unit.vocab.length > 4 && <span className="rounded-lg px-2.5 py-1 text-xs text-muted">+{unit.vocab.length - 4}</span>}
      </div>
      <span className="flex items-center gap-2 text-xs font-medium transition-all group-hover:gap-3" style={{ color: unit.color }}>
        {text.start} <Icon paths={arrowRightIcon} size="0.7rem" />
      </span>
    </button>
  );
}

export function UnitsGrid({ progress, onSelectUnit, language }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  const text = TEXT[language];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="mx-auto max-w-7xl px-6 py-24">
      <div className={`mb-14 transition-all duration-700 ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
        <span className="text-xs font-medium tracking-[0.3em] text-vermillion">{text.curriculum}</span>
        <h2 className="mb-4 mt-3 font-serif text-4xl font-black">{text.unitsTitle}</h2>
        <p className="max-w-md text-sm text-muted">{text.unitsDesc}</p>
      </div>
      <div className="grid grid-cols-1 gap-5 stagger-children md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" style={{ opacity: visible ? 1 : 0 }}>
        {UNITS.map((unit) => (
          <UnitCard key={unit.id} unit={unit} completed={Number(progress[unit.id]) >= 1} onClick={onSelectUnit} language={language} />
        ))}
      </div>
    </section>
  );
}

export function VocabCard({ item, language }) {
  const [flipped, setFlipped] = useState(false);
  const text = TEXT[language];
  const meaning = getMeaning(item, language);

  return (
    <div className="card-flip h-[230px]">
      <div className={`card-flip-inner h-full w-full ${flipped ? "flipped" : ""}`}>
        <div className="card-front vocab-card flex cursor-pointer flex-col items-center justify-center rounded-2xl p-6" onClick={() => setFlipped(true)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setFlipped(true); } }} role="button" tabIndex={0}>
          <span className="mb-3 font-serif text-5xl font-black">{item.char}</span>
          <span className="mb-3 text-sm text-vermillion">{item.pinyin}</span>
          <button
            type="button"
            className="speak-btn cursor-pointer"
            onClick={(event) => {
              event.stopPropagation();
              speakChinese(item.char);
            }}
            aria-label={text.playAudio}
          >
            <Icon paths={volumeUpIcon} className="text-lg text-muted" />
          </button>
          <span className="absolute bottom-3 text-[10px] text-muted/60">{text.tapFlip}</span>
        </div>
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

export function QuizSection({ unit, onComplete, language }) {
  const [questions, setQuestions] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);
  const text = TEXT[language];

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
  }, [unit, language]);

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
          <Icon paths={passed ? trophyIcon : redoIcon} className={`${passed ? "text-green-400" : "text-vermillion"} text-3xl`} />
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
          <Icon paths={volumeUpIcon} />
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

export function UnitDetail() {
  return null;
}

