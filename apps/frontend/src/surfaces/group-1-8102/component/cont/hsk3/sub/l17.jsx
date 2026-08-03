import React, { useState } from "react";
import { BookOpen, ArrowLeft, Volume2, CheckCircle2, Sparkles, MessageSquare } from "../../../ui/icon/index.jsx";

export function SubjectL17({ onBack }) {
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
    { id: 1, word: "向", pinyin: "xiàng", th: "ไปยัง / กับ", en: "towards; from", type: "คำบุพบท" },
    { id: 2, word: "害怕", pinyin: "hàipà", th: "กลัว", en: "afraid; fear", type: "คำกริยา" },
    { id: 3, word: "生气", pinyin: "shēngqì", th: "โกรธ", en: "angry", type: "คำกริยา" },
    { id: 4, word: "聪明", pinyin: "cōngmíng", th: "ฉลาด", en: "clever; smart", type: "คำคุณศัพท์" },
    { id: 5, word: "认真", pinyin: "rènzhēn", th: "ตั้งใจ / จริงจัง", en: "diligent; serious", type: "คำคุณศัพท์" },
  ];

  const dialogueLines = [
    { speaker: "李明", avatar: "李", role: "left", zh: "你为什么生气？", pinyin: "Nǐ wèishénme shēngqì?", th: "ทำไมคุณถึงโกรธ?" },
    { speaker: "王强", avatar: "王", role: "right", zh: "我要多向认真的人学习，不要害怕失败。", pinyin: "Wǒ yào duō xiàng rènzhēn de rén xuéxí, bú yào hàipà shībài.", th: "ฉันจะเรียนรู้จากคนที่ตั้งใจให้มากขึ้น ไม่ต้องกลัวความล้มเหลว" },
    { speaker: "李明", avatar: "李", role: "left", zh: "你说的很对，聪明的做法就是坚持下去。", pinyin: "Nǐ shuō de hěn duì, cōngmíng de zuòfǎ jiù shì jiānchí xiàqù.", th: "คุณพูดถูกมาก วิธีการที่ฉลาดก็คือการยืนหยัดทำต่อไป" },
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
      <header className="relative overflow-hidden rounded-3xl border border-cyan-500/40 p-8 sm:p-12 shadow-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950">
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/25 px-4 py-1.5 text-xs font-black text-cyan-400 border border-cyan-500/40 shadow-sm">
              <BookOpen className="h-4 w-4" />
              HSK 3 - Lesson 17
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-black text-emerald-400 border border-emerald-500/30">
              <CheckCircle2 className="h-3.5 w-3.5" />
              พร้อมเรียน
            </span>
          </div>

          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl font-black text-[var(--fg)] tracking-tight">
              我要多向认真的人学习
            </h1>
            <p className="text-base sm:text-lg font-bold text-cyan-400">
              ฉันจะเรียนรู้จากคนที่ตั้งใจและละเอียดรอบคอบให้มากขึ้น (I should learn from diligent people)
            </p>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl font-medium pt-2 border-t border-cyan-500/20">
            ในบทเรียนนี้ เราจะได้เรียนรู้โครงสร้างไวยากรณ์ 向...学习 และคำศัพท์บอกอารมณ์ความรู้สึก
          </p>
        </div>
      </header>

      {/* Vocabulary Collapsible Section */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-[var(--soft-shadow)]">
        <details className="group">
          <summary className="flex items-center justify-between cursor-pointer list-none">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase text-cyan-400">คำศัพท์ประจำบท (Vocabulary)</span>
              <h2 className="text-xl sm:text-2xl font-black text-[var(--fg)] flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-cyan-500" />
                คำศัพท์สำคัญประจำบท (Vocabulary - 生词 {vocabulary.length} คำ)
              </h2>
              <p className="text-xs text-[var(--muted)]">
                (Key vocabulary items for Lesson 17 / คำศัพท์และพินอินประจำบทเรียน HSK 3)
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
                  className="flex items-center justify-between rounded-2xl bg-[var(--control-bg)] p-3.5 border border-[var(--border)] hover:border-cyan-500/40 transition-all shadow-sm"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-bold text-[var(--muted)]">{v.id}.</span>
                      <span className="text-xl font-black text-cyan-400">{v.word}</span>
                      <span className="text-xs font-semibold text-[var(--gold)]">({v.pinyin})</span>
                    </div>
                    <div className="text-xs text-[var(--fg)] font-medium pl-5">{v.th}</div>
                    <div className="text-[10px] text-[var(--muted)] pl-5">{v.en} • {v.type}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speak(v.word)}
                    className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 active:scale-95 transition-colors shrink-0"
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
              <MessageSquare className="h-6 w-6 text-cyan-500" />
              ห้องสนทนาโต้ตอบ Virtual Chat Room
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1">
              课文 1: 我要多向认真的人学习 (บทสนทนาเรียนรู้จากคนที่ตั้งใจ)
            </p>
          </div>
          <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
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
                      : "rounded-tr-none bg-cyan-500/10 border-cyan-500/30 text-[var(--fg)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-1.5">
                    <span className={`text-xs font-black ${isLeft ? "text-amber-400" : "text-cyan-400"}`}>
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
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/20 font-black text-cyan-400 border border-cyan-500/40 shadow-sm text-sm">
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

export default SubjectL17;
