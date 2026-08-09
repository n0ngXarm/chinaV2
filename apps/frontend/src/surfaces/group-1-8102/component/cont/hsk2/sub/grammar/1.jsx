import React from "react";
import { Sparkles, Volume2 } from "../../../../ui/icon/index.jsx";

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

export function Grammar1Page({ points = defaultGrammarPoints, speak }) {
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

  return (
    <section className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[var(--card)] via-[var(--card)] to-amber-950/20 p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
      <details className="group">
        <summary className="flex items-center justify-between cursor-pointer list-none">
          <div className="space-y-1">
            <span className="text-xs font-black uppercase text-amber-700 dark:text-amber-400 tracking-wider">
              ไวยากรณ์ประจำบท (Grammar)
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[var(--fg)] flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-amber-500" />
              ไวยากรณ์สำคัญประจำบท (Grammar - 小语讲堂)
            </h2>
            <p className="text-xs text-[var(--muted)]">
              (Key grammar points for Lesson 13 / ไวยากรณ์และโครงสร้างประโยคประจำบทเรียน HSK 2)
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-300 shrink-0 ml-2">
            <span>คลิกย่อ/ขยายเนื้อหา</span>
            <span className="transition-transform group-open:rotate-180">▼</span>
          </div>
        </summary>

        <div className="mt-4 pt-4 border-t border-[var(--border)] space-y-6 animate-fade-in">
          {points.map((g, idx) => (
            <div key={idx} className="rounded-2xl bg-[var(--control-bg)] p-5 border border-[var(--border)] space-y-3 shadow-sm">
              <h3 className="text-base font-black text-amber-700 dark:text-amber-300 tracking-wide">{g.title}</h3>
              
              <div className="flex items-center gap-2 rounded-xl bg-amber-500/15 dark:bg-amber-500/20 p-3.5 border border-amber-500/30 text-xs sm:text-sm font-black text-amber-900 dark:text-amber-200">
                <Sparkles className="h-4 w-4 text-amber-500 shrink-0" />
                <span>โครงสร้างไวยากรณ์: {g.pattern}</span>
              </div>

              <p className="text-xs text-[var(--fg)] font-medium leading-relaxed">
                {g.desc}
              </p>

              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-black uppercase text-amber-800 dark:text-amber-300 tracking-wider">
                  ตัวอย่างประโยคภาษาจีน:
                </span>
                {g.examples.map((ex, exIdx) => (
                  <div key={exIdx} className="flex items-center justify-between rounded-xl bg-[var(--card)] p-3.5 border border-[var(--border)] hover:border-amber-500/40 transition-all text-xs shadow-sm">
                    <div className="space-y-0.5">
                      <div className="font-black text-sm text-[var(--fg)] tracking-wide">{ex.zh}</div>
                      <div className="font-bold text-amber-700 dark:text-amber-400">{ex.pinyin}</div>
                      <div className="text-[var(--muted)] font-medium">{ex.th}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSpeak(ex.zh)}
                      className="p-2.5 rounded-xl bg-amber-500/20 text-amber-800 dark:text-amber-300 hover:bg-amber-500/30 transition-colors shrink-0 cursor-pointer border border-amber-500/30"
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
