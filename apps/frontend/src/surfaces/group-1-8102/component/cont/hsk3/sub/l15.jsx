import React, { useState } from "react";
import { BookOpen, ArrowLeft, Volume2, CheckCircle2, Sparkles, MessageSquare } from "../../../ui/icon/index.jsx";

export function SubjectL15({ onBack }) {
  const [playingLine, setPlayingLine] = useState(null);

  const speak = (text) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  const vocabulary = [
    { id: 1, word: "半个", pinyin: "bàn gè", th: "ครึ่งหนึ่ง", en: "half a", type: "คำนาม" },
    { id: 2, word: "南京", pinyin: "Nánjīng", th: "หนานจิง (ชื่อเมือง)", en: "Nanjing (city)", type: "คำนามเฉพาะ" },
    { id: 3, word: "生活", pinyin: "shēnghuó", th: "การใช้ชีวิต / ใช้ชีวิต", en: "life; to live", type: "คำนาม/คำกริยา" },
    { id: 4, word: "容易", pinyin: "róngyì", th: "ง่าย", en: "easy", type: "คำคุณศัพท์" },
    { id: 5, word: "适应", pinyin: "shìyìng", th: "ปรับตัว / คุ้นเคย", en: "adapt to", type: "คำกริยา" },
  ];

  const dialogueLines = [
    { speaker: "马克", avatar: "马", role: "left", zh: "你在南京住了多久？", pinyin: "Nǐ zài Nánjīng zhù le duō jiǔ?", th: "คุณอาศัยอยู่ที่หนานจิงนานเท่าไหร่แล้ว?" },
    { speaker: "张华", avatar: "张", role: "right", zh: "我住了十年，我是半个南京人。", pinyin: "Wǒ zhù le shí nián, wǒ shì bàn gè Nánjīng rén.", th: "ฉันอยู่มาสิบปีแล้ว ฉันเป็นคนหนานจิงครึ่งหนึ่ง" },
    { speaker: "马克", avatar: "马", role: "left", zh: "刚来的时候，你适应这里的生活吗？", pinyin: "Gāng lái de shíhou, nǐ shìyìng zhèlǐ de shēnghuó ma?", th: "ตอนมาใหม่ๆ คุณปรับตัวกับการใช้ชีวิตที่นี่ได้ไหม?" },
    { speaker: "张华", avatar: "张", role: "right", zh: "一开始不太习惯，但朋友们帮助我，现在觉得很容易适应。", pinyin: "Yì kāishǐ bú tài xíguàn, dàn péngyou men bāngzhù wǒ, xiànzài juéde hěn róngyì shìyìng.", th: "แรกๆ ไม่ค่อยชิน แต่เพื่อนๆ ช่วยเหลือฉัน ตอนนี้รู้สึกปรับตัวได้ง่ายมาก" },
  ];

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto pb-12">
      
      {/* Top Back Navigation */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-xs font-bold text-[var(--gold)] hover:bg-[var(--control-hover)] transition-all shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          ย้อนกลับสู่รายการบทเรียน HSK 3
        </button>
      )}

      {/* Hero Banner */}
      <header className="relative overflow-hidden rounded-3xl border border-emerald-500/40 p-8 sm:p-12 shadow-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950">
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/25 px-4 py-1.5 text-xs font-black text-emerald-400 border border-emerald-500/40 shadow-sm">
              <BookOpen className="h-4 w-4" />
              HSK 3 - Lesson 15
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/20 px-3.5 py-1 text-xs font-black text-cyan-400 border border-cyan-500/30">
              <CheckCircle2 className="h-3.5 w-3.5" />
              พร้อมเรียน
            </span>
          </div>

          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl font-black text-[var(--fg)] tracking-tight">
              我是半个南京人
            </h1>
            <p className="text-base sm:text-lg font-bold text-emerald-400">
              ฉันเป็นคนหนานจิงครึ่งหนึ่ง (I'm half a Nanjinger)
            </p>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl font-medium pt-2 border-t border-emerald-500/20">
            ในบทเรียนนี้ เราจะได้เรียนรู้คำศัพท์เกี่ยวกับการบอกระยะเวลาในการอยู่อาศัยและการปรับตัวเข้ากับสภาพแวดล้อมใหม่
          </p>
        </div>
      </header>

      {/* Vocabulary Collapsible Section */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
        <details className="group">
          <summary className="flex items-center justify-between cursor-pointer list-none">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase text-emerald-400">คำศัพท์ประจำบท (Vocabulary)</span>
              <h2 className="text-xl sm:text-2xl font-black text-[var(--fg)] flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-emerald-500" />
                คำศัพท์สำคัญประจำบท (Vocabulary - 生词 {vocabulary.length} คำ)
              </h2>
              <p className="text-xs text-[var(--muted)]">
                (Key vocabulary items for Lesson 15 / คำศัพท์และพินอินประจำบทเรียน HSK 3)
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--gold)] shrink-0 ml-2">
              <span>คลิกย่อ/ขยายเนื้อหา</span>
              <span className="transition-transform group-open:rotate-180">▼</span>
            </div>
          </summary>

          <div className="mt-4 pt-4 border-t border-[var(--border)] space-y-4 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {vocabulary.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between rounded-2xl bg-[var(--control-bg)] p-3.5 border border-[var(--border)] hover:border-emerald-500/40 transition-all shadow-sm"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-bold text-[var(--muted)]">{v.id}.</span>
                      <span className="text-xl font-black text-emerald-400">{v.word}</span>
                      <span className="text-xs font-semibold text-[var(--gold)]">({v.pinyin})</span>
                    </div>
                    <div className="text-xs text-[var(--fg)] font-medium pl-5">{v.th}</div>
                    <div className="text-[10px] text-[var(--muted)] pl-5">{v.en} • {v.type}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speak(v.word)}
                    className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 active:scale-95 transition-colors shrink-0"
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

      {/* Dialogue Virtual Chat Section */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <h2 className="text-xl font-black text-[var(--fg)] flex items-center gap-2">
              <MessageSquare className="h-6 w-6 text-emerald-500" />
              ห้องสนทนาโต้ตอบ Virtual Chat Room
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1">
              课文 1: 在教室，马克和张华在聊天 (บทสนทนาในห้องเรียน)
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            HSK 3 Interactive Chat
          </span>
        </div>

        <div className="space-y-4 pt-2">
          {dialogueLines.map((line, idx) => {
            const isLeft = line.role === "left";
            return (
              <div
                key={idx}
                className={`flex items-start gap-3 ${isLeft ? "justify-start" : "justify-end"}`}
              >
                {isLeft && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-amber-500/20 font-black text-amber-400 border border-amber-500/40 shadow-sm text-sm">
                    {line.avatar}
                  </div>
                )}
                <div
                  className={`max-w-[85%] sm:max-w-[75%] space-y-1.5 rounded-3xl p-4 border shadow-sm transition-all ${
                    isLeft
                      ? "rounded-tl-none bg-amber-500/10 border-amber-500/30 text-[var(--fg)]"
                      : "rounded-tr-none bg-emerald-500/10 border-emerald-500/30 text-[var(--fg)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-1.5">
                    <span className={`text-xs font-black ${isLeft ? "text-amber-400" : "text-emerald-400"}`}>
                      {line.speaker}
                    </span>
                    <button
                      type="button"
                      onClick={() => speak(line.zh)}
                      className="flex items-center gap-1 text-[11px] font-bold text-[var(--gold)] hover:underline"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> ฟังเสียง
                    </button>
                  </div>
                  <div className="text-base font-black text-[var(--fg)] leading-relaxed">{line.zh}</div>
                  <div className="text-xs font-semibold text-[var(--gold)]">{line.pinyin}</div>
                  <div className="text-xs text-[var(--muted)] pt-0.5">{line.th}</div>
                </div>
                {!isLeft && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/20 font-black text-emerald-400 border border-emerald-500/40 shadow-sm text-sm">
                    {line.avatar}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}

export default SubjectL15;
