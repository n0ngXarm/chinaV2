import React, { useState } from "react";
import { useL03 } from "./L03Context.jsx";
import { L03_RETROFLEX_INITIALS, L03_DENTAL_INITIALS, L03_PINYIN_RULES, L03_VOCAB_GROUPS, L03_GRAMMAR } from "../data/l03Data.js";
import { Volume2, ArrowLeft, Sparkles, BookOpen } from "../../../../ui/icon/index.jsx";
import "./l03-theme.css";

export function LearningView() {
  const {
    learningTab, setLearningTab, setCurrentView, speak,
    showPinyin, setShowPinyin, showThai, setShowThai
  } = useL03();

  return (
    <div className="l03-view">
      <div className="space-y-6 pb-12">
      {/* Top Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
        <button
          type="button"
          onClick={() => setCurrentView("hub")}
          className="px-3.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>กลับ Hub</span>
        </button>

        {/* Tab Selector */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-900/60 border border-slate-800">
          {[
            { id: "pinyin", label: "👅 พินอิน (zh,ch,sh,r & z,c,s)" },
            { id: "vocab", label: "📚 คำศัพท์ (Vocab)" },
            { id: "grammar", label: "💡 ไวยากรณ์" }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setLearningTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                learningTab === tab.id
                  ? "bg-rose-600 text-white shadow-md"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: PINYIN */}
      {learningTab === "pinyin" && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-r from-rose-900/30 to-red-900/30 border border-rose-500/20 space-y-3">
            <h2 className="text-xl font-black text-rose-300 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-rose-400" />
              พยัญชนะม้วนลิ้น (Retroflex) vs ลิ้นแตะฟัน (Dental)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              เปรียบเทียบพยัญชนะกลุ่มออกเสียงม้วนลิ้น <span className="font-bold text-amber-300">zh, ch, sh, r</span> กับกลุ่มออกเสียงปลายลิ้นแตะฟัน <span className="font-bold text-cyan-300">z, c, s</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Retroflex */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-amber-500/30 space-y-4">
              <h3 className="text-base font-black text-amber-300">1. กลุ่มม้วนลิ้น (Retroflex: zh, ch, sh, r)</h3>
              <div className="space-y-2">
                {L03_RETROFLEX_INITIALS.map((item) => (
                  <div
                    key={item.initial}
                    onClick={() => speak(item.py)}
                    className="group cursor-pointer p-3 rounded-xl bg-slate-800/40 hover:bg-amber-900/30 border border-slate-700/50 flex items-center justify-between transition-all"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-black text-amber-400 font-mono">{item.initial}</span>
                        <span className="text-sm font-bold text-white">ตัวอย่าง: {item.example}</span>
                      </div>
                      <div className="text-xs text-slate-400">{item.note} • แปล: {item.th}</div>
                    </div>
                    <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-amber-300" />
                  </div>
                ))}
              </div>
            </div>

            {/* Dental */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-cyan-500/30 space-y-4">
              <h3 className="text-base font-black text-cyan-300">2. กลุ่มลิ้นแตะฟัน (Dental: z, c, s)</h3>
              <div className="space-y-2">
                {L03_DENTAL_INITIALS.map((item) => (
                  <div
                    key={item.initial}
                    onClick={() => speak(item.py)}
                    className="group cursor-pointer p-3 rounded-xl bg-slate-800/40 hover:bg-cyan-900/30 border border-slate-700/50 flex items-center justify-between transition-all"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-black text-cyan-400 font-mono">{item.initial}</span>
                        <span className="text-sm font-bold text-white">ตัวอย่าง: {item.example}</span>
                      </div>
                      <div className="text-xs text-slate-400">{item.note} • แปล: {item.th}</div>
                    </div>
                    <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-cyan-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Rules Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {L03_PINYIN_RULES.map((rule, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                <h4 className="text-xs font-black text-rose-300">{rule.title}</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">{rule.description}</p>
                <div className="space-y-2 pt-2">
                  {rule.examples.map((ex, i) => (
                    <div
                      key={i}
                      onClick={() => speak(ex.zh || ex.py)}
                      className="group cursor-pointer p-2.5 rounded-xl bg-slate-800/40 hover:bg-rose-900/30 border border-slate-700/50 flex items-center justify-between transition-all"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-amber-400 text-sm">{ex.zh || ex.orig}</span>
                          <span className="text-xs text-slate-300 font-mono">({ex.py})</span>
                        </div>
                        <p className="text-[10px] text-slate-400">{ex.th}</p>
                      </div>
                      <Volume2 className="w-4 h-4 text-slate-500 group-hover:text-rose-300" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: VOCABULARY */}
      {learningTab === "vocab" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-rose-900/20 border border-rose-500/20">
            <div>
              <h2 className="text-lg font-black text-rose-300">คำศัพท์ประจำบทเรียน (Lesson 03 Vocabulary)</h2>
              <p className="text-xs text-slate-400">คลิกที่การ์ดเพื่อฟังเสียงออกเสียงภาษาจีน</p>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPinyin(!showPinyin)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                  showPinyin ? "bg-rose-600 text-white border-rose-500" : "bg-slate-800 text-slate-400 border-slate-700"
                }`}
              >
                Pinyin {showPinyin ? "ON" : "OFF"}
              </button>
              <button
                type="button"
                onClick={() => setShowThai(!showThai)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                  showThai ? "bg-rose-600 text-white border-rose-500" : "bg-slate-800 text-slate-400 border-slate-700"
                }`}
              >
                แปลไทย {showThai ? "ON" : "OFF"}
              </button>
            </div>
          </div>

          {/* Group 1: Main */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-cyan-400">📌 กลุ่มคำศัพท์หลัก</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {L03_VOCAB_GROUPS.main.map((v) => (
                <div
                  key={v.id}
                  onClick={() => speak(v.word)}
                  className="group cursor-pointer p-4 rounded-2xl bg-slate-900/60 hover:bg-rose-900/30 border border-slate-800 hover:border-rose-500/40 transition-all text-center space-y-2"
                >
                  <div className="text-3xl">{v.emoji}</div>
                  <div className="text-xl font-black text-white group-hover:text-rose-300 transition-colors">{v.word}</div>
                  {showPinyin && <div className="text-xs font-mono text-cyan-300">{v.pinyin}</div>}
                  {showThai && <div className="text-xs text-slate-400">{v.th}</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Group 2: ui / un */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-amber-400">📌 กลุ่มคำศัพท์กฎสะกด "ui / un"</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {L03_VOCAB_GROUPS.ui_un.map((v) => (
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
        </div>
      )}

      {/* TAB 3: GRAMMAR */}
      {learningTab === "grammar" && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-amber-900/20 border border-amber-500/20">
            <h2 className="text-lg font-black text-amber-300">ไวยากรณ์หลัก (Grammar Points)</h2>
          </div>

          <div className="space-y-4">
            {L03_GRAMMAR.map((g, idx) => (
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
    </div>
  );
}
