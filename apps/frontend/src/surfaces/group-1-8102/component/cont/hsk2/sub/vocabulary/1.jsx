import React from "react";
import { BookOpen, Volume2, Sparkles } from "../../../../ui/icon/index.jsx";

export const defaultVocabulary = [
  { id: 1, word: "新年", pinyin: "xīnnián", th: "วันปีใหม่", en: "New Year", type: "คำนาม" },
  { id: 2, word: "教", pinyin: "jiāo", th: "สอน", en: "teach", type: "คำกริยา" },
  { id: 3, word: "花", pinyin: "huā", th: "ดอกไม้", en: "flower", type: "คำนาม" },
  { id: 4, word: "希望", pinyin: "xīwàng", th: "หวัง / อวยพร", en: "hope; wish", type: "คำกริยา" },
  { id: 5, word: "上面", pinyin: "shàngmiàn", th: "ด้านบน / บน", en: "surface / top", type: "คำนาม" },
  { id: 6, word: "洗手间", pinyin: "xǐshǒujiān", th: "ห้องน้ำ", en: "restroom", type: "คำนาม" },
  { id: 7, word: "里面", pinyin: "lǐmiàn", th: "ด้านใน / ข้างใน", en: "inside", type: "คำนาม" },
  { id: 8, word: "笔", pinyin: "bǐ", th: "เส้น (ขีดอักษรจีน) / ปากกา", en: "stroke / pen", type: "คำลักษณนาม" },
  { id: 9, word: "可能", pinyin: "kěnéng", th: "อาจจะ / เป็นไปได้", en: "probably; can", type: "คำกริยาช่วย" },
  { id: 10, word: "上网", pinyin: "shàngwǎng", th: "เล่นอินเทอร์เน็ต", en: "go online", type: "คำกริยา" },
  { id: 11, word: "那样", pinyin: "nàyàng", th: "แบบนั้น / อย่างนั้น", en: "like that", type: "คำสรรพนาม" },
  { id: 12, word: "告诉", pinyin: "gàosu", th: "บอก / แจ้ง", en: "tell", type: "คำกริยา" },
  { id: 13, word: "班", pinyin: "bān", th: "ห้องเรียน / ชั้นเรียน", en: "class", type: "คำนาม" },
];

export function Vocabulary1Page({ items = defaultVocabulary, speak }) {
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
    <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
      <details className="group">
        <summary className="flex items-center justify-between cursor-pointer list-none">
          <div className="space-y-1">
            <span className="text-xs font-black uppercase text-amber-700 dark:text-amber-400 tracking-wider">
              คำศัพท์ประจำบท (Vocabulary)
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[var(--fg)] flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-amber-500" />
              คำศัพท์สำคัญประจำบท (Vocabulary - 生词 {items.length} คำ)
            </h2>
            <p className="text-xs text-[var(--muted)]">
              (Key vocabulary items for Lesson 13 / คำศัพท์และพินอินประจำบทเรียน HSK 2)
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-300 shrink-0 ml-2">
            <span>คลิกย่อ/ขยายเนื้อหา</span>
            <span className="transition-transform group-open:rotate-180">▼</span>
          </div>
        </summary>

        <div className="mt-4 pt-4 border-t border-[var(--border)] space-y-4 animate-fade-in">
          <div className="flex items-center justify-between text-xs text-[var(--muted)] px-1 font-semibold">
            <span className="font-bold text-amber-700 dark:text-amber-400">คำศัพท์ภาษาจีน คำอ่าน & ความหมาย:</span>
            <span className="flex items-center gap-1 text-amber-700 dark:text-amber-300 font-bold">
              <Volume2 className="h-4 w-4" /> กดไอคอนลำโพงเพื่อฟังเสียงออกเสียง
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {items.map((v) => (
              <div
                key={v.id}
                className="flex items-center justify-between rounded-2xl bg-[var(--control-bg)] p-3.5 border border-[var(--border)] hover:border-amber-500/50 transition-all group/item shadow-sm"
              >
                <div className="space-y-0.5 min-w-0 pr-2">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-xs font-black text-amber-800 dark:text-amber-400">{v.id}.</span>
                    <span className="text-xl font-black text-amber-600 dark:text-amber-300 group-hover/item:scale-105 transition-transform tracking-wide">
                      {v.word}
                    </span>
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-400">
                      ({v.pinyin})
                    </span>
                  </div>
                  <div className="text-xs text-[var(--fg)] font-bold pl-5">{v.th}</div>
                  <div className="text-[10px] text-stone-600 dark:text-stone-400 pl-5 font-semibold">
                    {v.en} • {v.type}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSpeak(v.word);
                  }}
                  className="p-2.5 rounded-xl bg-amber-500/20 text-amber-800 dark:text-amber-300 hover:bg-amber-500/30 active:scale-95 transition-colors shrink-0 cursor-pointer border border-amber-500/30"
                  title={`ฟังเสียง ${v.word}`}
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </details>
    </section>
  );
}

export default Vocabulary1Page;
