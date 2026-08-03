import React, { useState } from "react";
import { Sparkles, Volume2, CheckCircle2, RotateCcw } from "../../../../ui/icon/index.jsx";

export const defaultGrammarPoints = [
  {
    title: "1. 双宾语句 (2) Double-Object Sentences (โครงสร้างประโยคที่มีกรรมสองตัว)",
    pattern: "Subject + Verb + 给 + Target Person + Object",
    desc: "ประโยคที่มีกริยานำกรรม 2 ตัว โดยกรรมตัวแรกเป็นบุคคล (ผู้รับ) และกรรมตัวที่สองเป็นสิ่งของ",
    examples: [
      { zh: "王老师喜欢花，就送给她花吧。", pinyin: "Wáng lǎoshī xǐhuan huā, jiù sòng gěi tā huā ba.", th: "อาจารย์หวังชอบดอกไม้ งั้นมอบดอกไม้ให้เธอกันเถอะ" },
      { zh: "她拿给我一杯水。", pinyin: "Tā ná gěi wǒ yì bēi shuǐ.", th: "เธอยื่นน้ำให้ฉันแก้วหนึ่ง" },
      { zh: "安妮送给我一个新本子。", pinyin: "Ānnì sòng gěi wǒ yí gè xīn běnzi.", th: "แอนนี่มอบสมุดเล่มใหม่ให้ฉันเล่มหนึ่ง" },
    ],
  },
  {
    title: "2. 比较句 (7) Comparative Sentences (โครงสร้างประโยคเปรียบเทียบ)",
    pattern: "A + 比 + B + Adjective + 数量短语 / 一点儿",
    desc: "การเปรียบเทียบขั้นกว่าโดยใช้ 比 แล้วระบุจำนวนหรือความแตกต่างไว้ข้างหลังคำคุณศัพท์",
    examples: [
      { zh: "今天的词比昨天多了十个。", pinyin: "Jīntiān de cí bǐ zuótiān duō le shí gè.", th: "คำศัพท์วันนี้เยอะกว่าเมื่อวาน 10 คำ" },
      { zh: "这个本子比我们买的那本贵一点儿。", pinyin: "Zhège běnzi bǐ wǒmen mǎi de nà běn guì yìdiǎnr.", th: "สมุดเล่มนี้แพงกว่าเล่มที่เราซื้อนิดหน่อย" },
      { zh: "“日”比“口”多一笔。", pinyin: "“Rì” bǐ “kǒu” duō yì bǐ.", th: "'日' มีขีดมากกว่า '口' 1 ขีด" },
    ],
  },
];

export const grammarQuizQuestions = [
  {
    id: 1,
    title: "ข้อที่ 1: จัดเรียงประโยคกรรมสองตัว (Double-Object Sentence)",
    pattern: "Subject + Verb + 给 + Target Person + Object",
    targetTh: "แอนนี่มอบสมุดเล่มใหม่ให้ฉันเล่มหนึ่ง",
    availableWords: ["安妮", "给", "送", "我", "一个", "新本子"],
    correct: ["安妮", "送", "给", "我", "一个", "新本子"],
    fullZh: "安妮送给我一个新本子。",
    fullPinyin: "Ānnì sòng gěi wǒ yí gè xīn běnzi.",
  },
  {
    id: 2,
    title: "ข้อที่ 2: จัดเรียงประโยคเปรียบเทียบ (Comparative Sentence)",
    pattern: "A + 比 + B + Adjective + 数量短语",
    targetTh: "คำศัพท์วันนี้เยอะกว่าเมื่อวาน 10 คำ",
    availableWords: ["比", "今天的词", "昨天", "多了", "十个"],
    correct: ["今天的词", "比", "昨天", "多了", "十个"],
    fullZh: "今天的词比昨天多了十个。",
    fullPinyin: "Jīntiān de cí bǐ zuótiān duō le shí gè.",
  },
  {
    id: 3,
    title: "ข้อที่ 3: จัดเรียงประโยคเปรียบเทียบ (Comparative Sentence)",
    pattern: "A + 比 + B + Adjective + 一点儿",
    targetTh: "สมุดเล่มนี้แพงกว่าเล่มที่เราซื้อนิดหน่อย",
    availableWords: ["这个本子", "比", "我们买的那本", "贵", "一点儿"],
    correct: ["这个本子", "比", "我们买的那本", "贵", "一点儿"],
    fullZh: "这个本子比我们买的那本贵一点儿。",
    fullPinyin: "Zhège běnzi bǐ wǒmen mǎi de nà běn guì yìdiǎnr.",
  },
];

export function Grammar1Page({ points = defaultGrammarPoints, speak }) {
  const [showQuiz, setShowQuiz] = useState(false);
  const [userAnswers, setUserAnswers] = useState({});
  const [quizResults, setQuizResults] = useState({});

  const handleSpeak = (text) => {
    if (speak) {
      speak(text);
      return;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  const handleSelectWord = (qId, word, index) => {
    const current = userAnswers[qId] || [];
    setUserAnswers({
      ...userAnswers,
      [qId]: [...current, { word, originalIdx: index }],
    });
  };

  const handleRemoveWord = (qId, removeIndex) => {
    const current = userAnswers[qId] || [];
    setUserAnswers({
      ...userAnswers,
      [qId]: current.filter((_, idx) => idx !== removeIndex),
    });
  };

  const handleCheckQuestion = (qId) => {
    const question = grammarQuizQuestions.find((q) => q.id === qId);
    const userArr = (userAnswers[qId] || []).map((item) => item.word);
    const isCorrect = userArr.join("") === question.correct.join("");

    setQuizResults({
      ...quizResults,
      [qId]: isCorrect ? "correct" : "incorrect",
    });

    if (isCorrect) {
      handleSpeak(question.fullZh);
    }
  };

  const handleResetQuestion = (qId) => {
    setUserAnswers({
      ...userAnswers,
      [qId]: [],
    });
    setQuizResults({
      ...quizResults,
      [qId]: null,
    });
  };

  return (
    <section className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[var(--card)] via-[var(--card)] to-amber-950/20 p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
      <details className="group">
        <summary className="flex items-center justify-between cursor-pointer list-none">
          <div className="space-y-1">
            <span className="text-xs font-black uppercase text-amber-400">
              ไวยากรณ์ประจำบท (Grammar)
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[var(--fg)] flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-amber-400" />
              ไวยากรณ์สำคัญประจำบท (Grammar - 小语讲堂)
            </h2>
            <p className="text-xs text-[var(--muted)]">
              (Key grammar points for Lesson 13 / ไวยากรณ์และโครงสร้างประโยคประจำบทเรียน HSK 2)
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--gold)] shrink-0 ml-2">
            <span>คลิกย่อ/ขยายเนื้อหา</span>
            <span className="transition-transform group-open:rotate-180">▼</span>
          </div>
        </summary>

        <div className="mt-4 pt-4 border-t border-[var(--border)] space-y-6 animate-fade-in">
          
          {/* Top Bar for Quiz Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-amber-500/10 p-4 border border-amber-500/20">
            <div>
              <h3 className="text-sm font-black text-amber-400">📝 แบบทดสอบไวยากรณ์ประจำบท</h3>
              <p className="text-xs text-[var(--muted)]">ฝึกจัดเรียงคำศัพท์ให้ถูกต้องตามโครงสร้างไวยากรณ์ภาษาจีน</p>
            </div>
            <button
              type="button"
              onClick={() => setShowQuiz(!showQuiz)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-600 to-emerald-600 px-4 py-2 text-xs font-bold text-white shadow hover:scale-105 transition-all shrink-0"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{showQuiz ? "ซ่อนแบบทดสอบ" : "ทำแบบทดสอบ (Quiz)"}</span>
            </button>
          </div>

          {/* Interactive Grammar Quiz Section */}
          {showQuiz && (
            <div className="space-y-6 rounded-3xl border border-amber-500/30 bg-[var(--control-bg)] p-5 sm:p-7 shadow-lg animate-fade-in">
              <div className="border-b border-[var(--border)] pb-3">
                <h3 className="text-base font-black text-amber-400 flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  แบบทดสอบจัดเรียงประโยคตามโครงสร้างไวยากรณ์ (Grammar Reordering Quiz)
                </h3>
                <p className="text-xs text-[var(--muted)] mt-1">
                  คลิกที่บล็อกคำศัพท์ด้านล่างเพื่อจัดเรียงประโยคให้ถูกต้องตามโครงสร้าง
                </p>
              </div>

              <div className="space-y-6">
                {grammarQuizQuestions.map((q) => {
                  const currentArr = userAnswers[q.id] || [];
                  const usedIndices = currentArr.map((item) => item.originalIdx);
                  const resultStatus = quizResults[q.id];

                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 space-y-4 shadow-sm"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black text-amber-400">{q.title}</span>
                          {resultStatus === "correct" && (
                            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 flex items-center gap-1">
                              <CheckCircle2 className="h-3.5 w-3.5" /> ถูกต้อง!
                            </span>
                          )}
                          {resultStatus === "incorrect" && (
                            <span className="text-xs font-bold text-red-400 bg-red-500/10 px-2.5 py-0.5 rounded-full border border-red-500/20">
                              ยังไม่ถูกต้อง ลองดูโครงสร้าง
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-semibold text-amber-300">
                          📌 โครงสร้าง: {q.pattern}
                        </div>
                        <div className="text-xs text-[var(--muted)]">
                          คำแปลไทย: "{q.targetTh}"
                        </div>
                      </div>

                      {/* Answer Tray */}
                      <div className="min-h-[56px] rounded-xl border-2 border-dashed border-amber-500/30 bg-[var(--control-bg)] p-3 flex flex-wrap gap-2 items-center">
                        {currentArr.length === 0 ? (
                          <span className="text-xs text-[var(--muted)] italic">
                            คลิกเลือกคำศัพท์ด้านล่างเรียงใส่ที่นี่...
                          </span>
                        ) : (
                          currentArr.map((item, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleRemoveWord(q.id, idx)}
                              className="rounded-lg bg-amber-500/20 px-3 py-1.5 text-xs font-black text-amber-300 border border-amber-500/40 hover:bg-red-500/20 hover:text-red-300 transition-all shadow-sm flex items-center gap-1"
                              title="คลิกเพื่อยกเลิกคำนี้"
                            >
                              <span>{item.word}</span>
                              <span className="text-[10px] opacity-70">✕</span>
                            </button>
                          ))
                        )}
                      </div>

                      {/* Word Pool */}
                      <div className="flex flex-wrap gap-2">
                        {q.availableWords.map((word, wIdx) => {
                          const isUsed = usedIndices.includes(wIdx);
                          return (
                            <button
                              key={wIdx}
                              type="button"
                              disabled={isUsed}
                              onClick={() => handleSelectWord(q.id, word, wIdx)}
                              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all border ${
                                isUsed
                                  ? "bg-[var(--control-bg)] text-[var(--muted)] border-transparent opacity-40 cursor-not-allowed"
                                  : "bg-[var(--card)] text-[var(--fg)] border-[var(--border)] hover:border-amber-500 hover:text-amber-400 shadow-sm"
                              }`}
                            >
                              {word}
                            </button>
                          );
                        })}
                      </div>

                      {/* Result Feedback and Controls */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border)]">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleCheckQuestion(q.id)}
                            disabled={currentArr.length === 0}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-1.5 text-xs font-black text-slate-950 hover:bg-amber-400 disabled:opacity-50 transition-all shadow"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>ตรวจคำตอบ</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleResetQuestion(q.id)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--control-bg)] px-3 py-1.5 text-xs font-bold text-[var(--muted)] hover:text-[var(--fg)] transition-all border border-[var(--border)]"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            <span>รีเซ็ต</span>
                          </button>
                        </div>

                        {resultStatus === "correct" && (
                          <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold">
                            <span>เฉลยคำอ่าน: {q.fullPinyin}</span>
                            <button
                              type="button"
                              onClick={() => handleSpeak(q.fullZh)}
                              className="p-1 rounded bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                              title="ฟังเสียง"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Grammar Points Cards List */}
          {points.map((g, idx) => (
            <div key={idx} className="rounded-2xl bg-[var(--control-bg)] p-5 border border-[var(--border)] space-y-3">
              <h3 className="text-base font-black text-amber-400">{g.title}</h3>
              
              <div className="rounded-xl bg-amber-500/10 p-3 border border-amber-500/20 text-xs font-bold text-amber-300">
                📌 โครงสร้าง: {g.pattern}
              </div>

              <p className="text-xs text-[var(--muted)] leading-relaxed">
                {g.desc}
              </p>

              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-black uppercase text-[var(--gold)]">
                  ตัวอย่างประโยค:
                </span>
                {g.examples.map((ex, exIdx) => (
                  <div key={exIdx} className="flex items-center justify-between rounded-xl bg-[var(--card)] p-3 border border-[var(--border)] text-xs">
                    <div className="space-y-0.5">
                      <div className="font-black text-[var(--fg)]">{ex.zh}</div>
                      <div className="font-semibold text-[var(--gold)]">{ex.pinyin}</div>
                      <div className="text-[var(--muted)]">{ex.th}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSpeak(ex.zh)}
                      className="p-2 rounded-lg text-amber-400 hover:bg-amber-500/10 transition-colors shrink-0"
                      title="ฟังเสียงตัวอย่าง"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </details>
    </section>
  );
}

export default Grammar1Page;
