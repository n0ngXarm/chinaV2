import React, { useState } from "react";
import { useL02 } from "./L02Context.jsx";
import { L02_PINYIN_JQX, L02_PINYIN_RULES, L02_VOCAB_GROUPS, L02_GRAMMAR } from "../data/l02Data.js";
import { Volume2, ArrowLeft, BookOpen, Sparkles, CheckCircle2 } from "../../../../ui/icon/index.jsx";
import "./l02-theme.css";

export function LearningView() {
  const {
    learningTab, setLearningTab, setCurrentView, speak,
    showPinyin, setShowPinyin, showThai, setShowThai
  } = useL02();

  const [activeMagicDemo, setActiveMagicDemo] = useState(null); // 'ju' | 'qu' | 'xu'

  return (
    <div className="l02-view space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
        <button
          type="button"
          onClick={() => setCurrentView("hub")}
          className="px-3.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>กลับ Hub</span>
        </button>

        {/* Tab Selection */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-900/60 border border-slate-800">
          {[
            { id: "pinyin", label: "🔤 พินอิน j,q,x" },
            { id: "vocab", label: "📚 คำศัพท์ (Vocab)" },
            { id: "grammar", label: "💡 ไวยากรณ์" }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setLearningTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                learningTab === tab.id
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION 1: PINYIN & RULES */}
      {learningTab === "pinyin" && (
        <div className="space-y-6">
          {/* Intro Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-900/30 to-indigo-900/30 border border-blue-500/20 space-y-3">
            <h2 className="text-xl font-black text-blue-300 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-400" />
              พยัญชนะ j, q, x & กฎการผสมสระ
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              พยัญชนะกลุ่ม <span className="font-bold text-cyan-300">j, q, x</span> จะผสมเฉพาะกับสระ <span className="font-bold text-amber-300">i</span> และ <span className="font-bold text-rose-300">ü</span> (รวมทั้งสระผสมที่ขึ้นต้นด้วย i, ü) เท่านั้น! <span className="text-rose-400 font-bold">ไม่ผสมกับ a หรือ u โดยตรง</span>
            </p>
          </div>

          {/* Matrix Table */}
          <div className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-4">
            <h3 className="text-sm font-bold text-slate-200">ตารางการผสมคำ j, q, x (Combinations)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-700/60 bg-slate-900/40 text-slate-400">
                    <th className="p-3">พยัญชนะ (Initial)</th>
                    <th className="p-3">สระที่ผสมได้ (Finals)</th>
                    <th className="p-3">ลองฟังเสียงตัวอย่าง</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {L02_PINYIN_JQX.map((item) => (
                    <tr key={item.initial} className="hover:bg-slate-800/30">
                      <td className="p-3 font-black text-cyan-400 text-base">{item.initial}</td>
                      <td className="p-3 text-slate-300 font-mono">{item.finals.join(", ")}</td>
                      <td className="p-3">
                        <button
                          type="button"
                          onClick={() => speak(`${item.initial}i`)}
                          className="px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 font-semibold text-xs flex items-center gap-1 transition-all"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{item.initial}i</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Magic Dots Rules */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {L02_PINYIN_RULES.map((rule, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                <h4 className="text-xs font-black text-indigo-300">{rule.title}</h4>
                {rule.description && <p className="text-[11px] text-slate-400">{rule.description}</p>}
                <div className="space-y-2 pt-2">
                  {rule.examples.map((ex, i) => (
                    <div
                      key={i}
                      onClick={() => speak(ex.zh || ex.rule)}
                      className="group cursor-pointer p-2.5 rounded-xl bg-slate-800/40 hover:bg-indigo-900/30 border border-slate-700/50 flex items-center justify-between transition-all"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-amber-400 text-sm">{ex.zh || ex.orig}</span>
                          <span className="text-xs text-slate-300 font-mono">({ex.py || ex.rule})</span>
                        </div>
                        {ex.th && <p className="text-[10px] text-slate-400">{ex.th}</p>}
                      </div>
                      <Volume2 className="w-4 h-4 text-slate-500 group-hover:text-indigo-300" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 2: VOCABULARY */}
      {learningTab === "vocab" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-purple-900/20 border border-purple-500/20">
            <div>
              <h2 className="text-lg font-black text-purple-300">คำศัพท์ประจำบทเรียน (Lesson 02 Vocabulary)</h2>
              <p className="text-xs text-slate-400">คลิกที่การ์ดเพื่อฟังเสียงออกเสียงภาษาจีน</p>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPinyin(!showPinyin)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                  showPinyin ? "bg-purple-600 text-white border-purple-500" : "bg-slate-800 text-slate-400 border-slate-700"
                }`}
              >
                Pinyin {showPinyin ? "ON" : "OFF"}
              </button>
              <button
                type="button"
                onClick={() => setShowThai(!showThai)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                  showThai ? "bg-purple-600 text-white border-purple-500" : "bg-slate-800 text-slate-400 border-slate-700"
                }`}
              >
                แปลไทย {showThai ? "ON" : "OFF"}
              </button>
            </div>
          </div>

          {/* Group 1: Main Vocab */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-cyan-400 flex items-center gap-2">
              <span>📌 คำศัพท์หลัก (Main Vocabulary)</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {L02_VOCAB_GROUPS.main.map((v) => (
                <div
                  key={v.id}
                  onClick={() => speak(v.word)}
                  className="group cursor-pointer p-4 rounded-2xl bg-slate-900/60 hover:bg-purple-900/30 border border-slate-800 hover:border-purple-500/40 transition-all text-center space-y-2"
                >
                  <div className="text-3xl">{v.emoji}</div>
                  <div className="text-xl font-black text-white group-hover:text-purple-300 transition-colors">{v.word}</div>
                  {showPinyin && <div className="text-xs font-mono text-cyan-300">{v.pinyin}</div>}
                  {showThai && <div className="text-xs text-slate-400">{v.th}</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Group 2: Spelling Rules */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2">
              <span>📌 กลุ่มกฎสะกดพยางค์เดี่ยว (Spelling Rules)</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {L02_VOCAB_GROUPS.spelling.map((v) => (
                <div
                  key={v.id}
                  onClick={() => speak(v.word)}
                  className="group cursor-pointer p-4 rounded-2xl bg-slate-900/60 hover:bg-amber-900/30 border border-slate-800 hover:border-amber-500/40 transition-all text-center space-y-2"
                >
                  <div className="text-3xl">{v.emoji}</div>
                  <div className="text-xl font-black text-white group-hover:text-amber-300 transition-colors">{v.word}</div>
                  {showPinyin && <div className="text-xs font-mono text-cyan-300">{v.pinyin}</div>}
                  {showThai && <div className="text-xs text-slate-400">{v.th}</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Group 3: Additional iu Vocab */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
              <span>📌 กลุ่มคำศัพท์เสริมสระ "iu"</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {L02_VOCAB_GROUPS.iu.map((v) => (
                <div
                  key={v.id}
                  onClick={() => speak(v.word)}
                  className="group cursor-pointer p-4 rounded-2xl bg-slate-900/60 hover:bg-emerald-900/30 border border-slate-800 hover:border-emerald-500/40 transition-all text-center space-y-2"
                >
                  <div className="text-3xl">{v.emoji}</div>
                  <div className="text-xl font-black text-white group-hover:text-emerald-300 transition-colors">{v.word}</div>
                  {showPinyin && <div className="text-xs font-mono text-cyan-300">{v.pinyin}</div>}
                  {showThai && <div className="text-xs text-slate-400">{v.th}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: GRAMMAR */}
      {learningTab === "grammar" && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-amber-900/20 border border-amber-500/20">
            <h2 className="text-lg font-black text-amber-300">ไวยากรณ์และโครงสร้างประโยค (Grammar Points)</h2>
          </div>

          <div className="space-y-4">
            {L02_GRAMMAR.map((g, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
                <h3 className="text-base font-black text-amber-400">{g.title}</h3>
                <div className="px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono text-xs inline-block">
                  โครงสร้าง: {g.pattern}
                </div>
                <p className="text-xs text-slate-300">{g.explanation}</p>

                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold text-slate-400">ตัวอย่างประโยค:</h4>
                  {g.examples.map((ex, i) => (
                    <div
                      key={i}
                      onClick={() => speak(ex.zh)}
                      className="group cursor-pointer p-3 rounded-xl bg-slate-800/40 hover:bg-amber-900/30 border border-slate-700/50 flex items-center justify-between transition-all"
                    >
                      <div>
                        <div className="text-sm font-bold text-white group-hover:text-amber-200">{ex.zh}</div>
                        <div className="text-xs font-mono text-cyan-400">{ex.py}</div>
                        <div className="text-xs text-slate-400">{ex.th}</div>
                      </div>
                      <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-amber-300" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
