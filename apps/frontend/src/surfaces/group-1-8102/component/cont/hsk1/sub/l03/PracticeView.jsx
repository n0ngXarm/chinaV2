import React, { useState } from "react";
import { useL03 } from "./L03Context.jsx";
import { L03_PRACTICE_EXERCISES } from "../data/l03Data.js";
import { ArrowLeft, Volume2, CheckCircle2, Sparkles } from "../../../../ui/icon/index.jsx";
import "./l03-theme.css";

export function PracticeView() {
  const { setCurrentView, speak, playSuccessSound, playErrorSound } = useL03();

  const [part, setPart] = useState(1);
  const [part1Answers, setPart1Answers] = useState({});
  const [part2Answers, setPart2Answers] = useState({});
  const [part3Answers, setPart3Answers] = useState({});

  const handlePart1Select = (item, chosenInitial) => {
    const isCorrect = chosenInitial === item.answer;
    if (isCorrect) playSuccessSound(); else playErrorSound();
    setPart1Answers(prev => ({ ...prev, [item.id]: chosenInitial }));
  };

  const handlePart2Select = (item, chosenIdx) => {
    const isCorrect = chosenIdx === item.answer;
    if (isCorrect) playSuccessSound(); else playErrorSound();
    setPart2Answers(prev => ({ ...prev, [item.id]: chosenIdx }));
  };

  const handlePart3Select = (item, chosenIdx) => {
    const isCorrect = chosenIdx === item.answer;
    if (isCorrect) playSuccessSound(); else playErrorSound();
    setPart3Answers(prev => ({ ...prev, [item.id]: chosenIdx }));
  };

  return (
    <div className="l03-view">
      <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
        <button
          type="button"
          onClick={() => setCurrentView("hub")}
          className="px-3.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>กลับ Hub</span>
        </button>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/60 border border-slate-800">
          {[
            { id: 1, label: "Part 1: เติมพยัญชนะม้วนลิ้น/แตะฟัน" },
            { id: 2, label: "Part 2: เติมวรรณยุกต์" },
            { id: 3, label: "Part 3: เลือกประโยคจากรูปภาพ" }
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPart(p.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                part === p.id
                  ? "bg-rose-600 text-white shadow-md"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* PART 1 */}
      {part === 1 && (
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6">
          <div>
            <h3 className="text-lg font-black text-rose-400">แบบฝึกหัดที่ 1: เติมพยัญชนะต้นที่ได้ยิน</h3>
            <p className="text-xs text-slate-400">ฟังเสียงพยัญชนะม้วนลิ้น zh/ch/sh/r หรือแตะฟัน z/c/s แล้วเลือกคำตอบ</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {L03_PRACTICE_EXERCISES.part1.map((item) => {
              const selected = part1Answers[item.id];
              const isCorrect = selected === item.answer;
              return (
                <div key={item.id} className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => speak(item.pinyin)}
                      className="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-bold flex items-center gap-2"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>ฟังเสียง</span>
                    </button>
                    <span className="text-xs font-mono text-slate-400">{item.hint}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {item.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handlePart1Select(item, opt)}
                        className={`flex-1 py-2 rounded-xl text-sm font-black transition-all ${
                          selected === opt
                            ? isCorrect
                              ? "bg-emerald-600 text-white"
                              : "bg-red-600 text-white"
                            : "bg-slate-800 hover:bg-slate-700 text-slate-200"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  {selected && (
                    <div className={`text-xs font-bold ${isCorrect ? "text-emerald-400" : "text-red-400"}`}>
                      {isCorrect ? "✨ ถูกต้อง!" : `❌ เฉลย: ${item.answer}`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PART 2 */}
      {part === 2 && (
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6">
          <div>
            <h3 className="text-lg font-black text-amber-400">แบบฝึกหัดที่ 2: เติมวรรณยุกต์ (Mark Tones)</h3>
            <p className="text-xs text-slate-400">เลือกรูปวรรณยุกต์ที่ถูกต้องตามเสียงที่ได้ยิน</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {L03_PRACTICE_EXERCISES.part2.map((item) => {
              const selectedIdx = part2Answers[item.id];
              const isCorrect = selectedIdx === item.answer;
              return (
                <div key={item.id} className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-amber-300">คำ: {item.word}</span>
                    <button
                      type="button"
                      onClick={() => speak(item.correctDisplay)}
                      className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 text-xs font-bold"
                    >
                      <Volume2 className="w-3.5 h-3.5 inline mr-1" />
                      ฟังเฉลย
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {item.choices.map((choice, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handlePart2Select(item, idx)}
                        className={`p-2.5 rounded-xl font-mono text-sm font-bold transition-all ${
                          selectedIdx === idx
                            ? isCorrect
                              ? "bg-emerald-600 text-white"
                              : "bg-red-600 text-white"
                            : "bg-slate-800 hover:bg-slate-700 text-slate-200"
                        }`}
                      >
                        {choice}
                      </button>
                    ))}
                  </div>

                  {selectedIdx !== undefined && (
                    <div className={`text-xs font-bold ${isCorrect ? "text-emerald-400" : "text-red-400"}`}>
                      {isCorrect ? "✨ ถูกต้อง!" : `❌ เฉลย: ${item.correctDisplay}`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PART 3: Pure Art Images */}
      {part === 3 && (
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6">
          <div>
            <h3 className="text-lg font-black text-cyan-400">แบบฝึกหัดที่ 3: เลือกประโยคบทสนทนาจากรูปภาพสถานการณ์</h3>
            <p className="text-xs text-slate-400">พิจารณารูปภาพ Pure Art แล้วเลือกบทสนทนาภาษาจีน พร้อมพินอินและคำแปลไทยที่ถูกต้อง</p>
          </div>

          <div className="space-y-8">
            {L03_PRACTICE_EXERCISES.part3.map((item) => {
              const selectedIdx = part3Answers[item.id];
              const isCorrect = selectedIdx === item.answer;
              const imgUrl = new URL(`../../doc/HSK1/lesson-03/assets/${item.imgAsset}`, import.meta.url).href;

              return (
                <div key={item.id} className="p-5 sm:p-6 rounded-3xl bg-slate-950/80 border border-cyan-500/20 space-y-5">
                  <h4 className="text-base font-black text-white">{item.scenario}</h4>
                  
                  {/* Clean Image without text */}
                  <div className="w-full max-w-md mx-auto aspect-square rounded-2xl overflow-hidden border-2 border-cyan-500/30 shadow-xl bg-slate-900">
                    <img
                      src={imgUrl}
                      alt={item.scenario}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Rich Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {item.options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handlePart3Select(item, idx)}
                        className={`p-3.5 rounded-2xl text-left transition-all space-y-1 border ${
                          selectedIdx === idx
                            ? isCorrect
                              ? "bg-emerald-600/30 border-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                              : "bg-red-600/30 border-red-500 text-white"
                            : "bg-slate-900/80 hover:bg-slate-800 border-slate-800 text-slate-200"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-base font-black text-cyan-300">{opt.zh}</span>
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); speak(opt.zh); }}
                            className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="text-xs font-mono text-amber-300/90">{opt.py}</div>
                        <div className="text-xs text-slate-300">{opt.th}</div>
                      </button>
                    ))}
                  </div>

                  {selectedIdx !== undefined && (
                    <div className={`p-3 rounded-xl text-xs font-bold ${isCorrect ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-red-500/20 text-red-300 border border-red-500/30"}`}>
                      {isCorrect ? "✨ เก่งมาก! ตอบถูกต้องแล้ว" : `❌ ตอบผิด ลองดูคำแปลภาษาไทยใหม่อีกครั้งนะ`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
