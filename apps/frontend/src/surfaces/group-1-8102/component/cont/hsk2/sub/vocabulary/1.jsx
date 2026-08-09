import React from "react";
import { BookOpen, Volume2, Sparkles } from "../../../../ui/icon/index.jsx";

export const defaultVocabulary = [
  { id: 1, word: "新年", pinyin: "xīnnián", th: "วันปีใหม่", en: "New Year", type: "คำนาม", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80" },
  { id: 2, word: "教", pinyin: "jiāo", th: "สอน", en: "teach", type: "คำกริยา", image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=500&auto=format&fit=crop&q=80" },
  { id: 3, word: "花", pinyin: "huā", th: "ดอกไม้", en: "flower", type: "คำนาม", image: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=500&auto=format&fit=crop&q=80" },
  { id: 4, word: "希望", pinyin: "xīwàng", th: "หวัง / อวยพร", en: "hope; wish", type: "คำกริยา", image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=500&auto=format&fit=crop&q=80" },
  { id: 5, word: "上面", pinyin: "shàngmiàn", th: "ด้านบน / บน", en: "surface / top", type: "คำนาม", image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=500&auto=format&fit=crop&q=80" },
  { id: 6, word: "洗手间", pinyin: "xǐshǒujiān", th: "ห้องน้ำ", en: "restroom", type: "คำนาม", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&auto=format&fit=crop&q=80" },
  { id: 7, word: "里面", pinyin: "lǐmiàn", th: "ด้านใน / ข้างใน", en: "inside", type: "คำนาม", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500&auto=format&fit=crop&q=80" },
  { id: 8, word: "笔", pinyin: "bǐ", th: "ปากกา / ขีดอักษรจีน", en: "stroke / pen", type: "คำลักษณนาม", image: "https://images.unsplash.com/photo-1585336261026-6757c54e3ed7?w=500&auto=format&fit=crop&q=80" },
  { id: 9, word: "可能", pinyin: "kěnéng", th: "อาจจะ / เป็นไปได้", en: "probably; can", type: "คำกริยาช่วย", image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=500&auto=format&fit=crop&q=80" },
  { id: 10, word: "上网", pinyin: "shàngwǎng", th: "เล่นอินเทอร์เน็ต", en: "go online", type: "คำกริยา", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=80" },
  { id: 11, word: "那样", pinyin: "nàyàng", th: "แบบนั้น / อย่างนั้น", en: "like that", type: "คำสรรพนาม", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop&q=80" },
  { id: 12, word: "告诉", pinyin: "gàosu", th: "บอก / แจ้ง", en: "tell", type: "คำกริยา", image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=500&auto=format&fit=crop&q=80" },
  { id: 13, word: "班", pinyin: "bān", th: "ห้องเรียน / ชั้นเรียน", en: "class", type: "คำนาม", image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500&auto=format&fit=crop&q=80" },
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
      <details className="group" open>
        <summary className="flex items-center justify-between cursor-pointer list-none">
          <div className="space-y-1">
            <span className="text-xs font-black uppercase text-amber-700 dark:text-amber-400 tracking-wider">
              คำศัพท์ประจำบท (Vocabulary)
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[var(--fg)] flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-amber-500" />
              คำศัพท์สำคัญประจำบท (Vocabulary - 生词 {items.length} คำ)
            </h2>
            <p className="text-xs text-[var(--muted)] font-medium">
              (Key vocabulary items for Lesson 13 / คำศัพท์และรูปภาพพินอินประจำบทเรียน HSK 2)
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((v) => (
              <div
                key={v.id}
                className="overflow-hidden rounded-2xl bg-[var(--control-bg)] border border-[var(--border)] hover:border-amber-500/60 transition-all group/item shadow-sm flex flex-col justify-between"
              >
                {/* Visual Image Header */}
                {v.image && (
                  <div className="relative h-36 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={v.image}
                      alt={v.word}
                      className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-black border border-white/20">
                      #{v.id} · {v.type}
                    </span>
                    <div className="absolute bottom-2.5 left-3 text-white">
                      <h3 className="text-2xl font-black font-serif drop-shadow-md">
                        {v.word}
                      </h3>
                    </div>
                  </div>
                )}

                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    {!v.image && (
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-black text-amber-800 dark:text-amber-400">#{v.id}.</span>
                        <span className="text-xl font-black text-amber-600 dark:text-amber-300 font-serif">
                          {v.word}
                        </span>
                      </div>
                    )}
                    <div className="text-xs font-black text-amber-700 dark:text-amber-400">
                      {v.pinyin}
                    </div>
                    <div className="text-sm font-bold text-[var(--fg)]">{v.th}</div>
                    <div className="text-[11px] text-stone-600 dark:text-slate-400 font-medium">
                      {v.en}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSpeak(v.word);
                    }}
                    className="w-full py-2 rounded-xl bg-amber-500/20 text-amber-800 dark:text-amber-300 hover:bg-amber-500/40 font-extrabold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-amber-500/30 shadow-sm"
                    title={`ฟังเสียง ${v.word}`}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>ฟังเสียงอ่าน</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </details>
    </section>
  );
}

export default Vocabulary1Page;
