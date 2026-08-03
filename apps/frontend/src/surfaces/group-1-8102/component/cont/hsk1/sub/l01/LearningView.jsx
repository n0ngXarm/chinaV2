import React, { useState } from "react";
import { useL01 } from "./L01Context.jsx";
import { BookOpen, Volume2, MessageSquare, Sparkles, Flame } from "../../../../ui/icon/index.jsx";
import {
  HAS_IMAGE,
  CULTURE_TIPS,
  ESSENTIAL_20_PHRASES,
  MAIN_20_VOCAB,
  CHAT_SCENARIOS
} from "../data/l01Data.js";

function Sliders({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </svg>
  );
}

const getAssetPath = (filename) => {
  try {
    return new URL(`../../../../../doc/HSK1/lesson-01/assets/vocabulary/${filename}`, import.meta.url).href;
  } catch (e) {
    return `/src/surfaces/group-1-8102/doc/HSK1/lesson-01/assets/vocabulary/${filename}`;
  }
};
const AI_XIAOYU_FALLBACK = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80";

const playSuccessSound = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx(); const now = ctx.currentTime;
    const o1 = ctx.createOscillator(); const g1 = ctx.createGain();
    o1.type="sine"; o1.frequency.setValueAtTime(523.25,now); g1.gain.setValueAtTime(0.15,now); g1.gain.exponentialRampToValueAtTime(0.001,now+0.3);
    o1.connect(g1); g1.connect(ctx.destination); o1.start(now); o1.stop(now+0.3);
  } catch(e){}
};

const playErrorSound = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx(); const now = ctx.currentTime;
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type="sawtooth"; o.frequency.setValueAtTime(150,now); o.frequency.linearRampToValueAtTime(100,now+0.25);
    g.gain.setValueAtTime(0.2,now); g.gain.exponentialRampToValueAtTime(0.001,now+0.25);
    o.connect(g); g.connect(ctx.destination); o.start(now); o.stop(now+0.25);
  } catch(e){}
};

export function LearningView({ mq1Score, mq2Score, mq3Score }) {
  const {
    showPinyin, showThai, showEnglish,
    speak, speakAs,
    audioSpeed, setAudioSpeed,
    mq1Ans, setMq1Ans,
    mq2Ans, setMq2Ans,
    mq3Ans, setMq3Ans,
    activeChatScenarioId, setActiveChatScenarioId
  } = useL01();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const filteredPhrases = ESSENTIAL_20_PHRASES.filter(p => selectedCategory === "all" || p.category === selectedCategory);

  const [imgErrors, setImgErrors] = useState({});
  const handleImageError = (id) => setImgErrors(prev => ({ ...prev, [id]: true }));
  const [aiImgError, setAiImgError] = useState(false);
  const aiAvatarSrc = aiImgError ? AI_XIAOYU_FALLBACK : getAssetPath("ai_xiaoyu.png");

  // Roleplay Interactive Modal States
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [lineIndex, setLineIndex] = useState(0);
  const [showQteModal, setShowQteModal] = useState(false);
  const [qteStatus, setQteStatus] = useState("active");
  const [qteChoice, setQteChoice] = useState(null);
  const [isAutoPlay, setIsAutoPlay] = useState(true); // Default to Auto-Play Mode

  const chatContainerRef = useRef(null);
  const currentMsg = selectedScenario ? selectedScenario.messages[lineIndex] : null;

  // Auto-scroll chat body to bottom when messages update
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [lineIndex, selectedScenario]);

  // Auto-Play Chat Loop: Speaks current message, then advances after audio/delay
  useEffect(() => {
    if (!selectedScenario || !isAutoPlay || showQteModal) return;

    const line = selectedScenario.messages[lineIndex];
    if (line) {
      // Speak current line automatically
      speakAs(line.zh, line.isAI);
    }

    // Timer to auto-advance to next line or trigger QTE
    const timer = setTimeout(() => {
      if (selectedScenario.qteAtLine !== undefined && lineIndex === selectedScenario.qteAtLine) {
        setShowQteModal(true);
      } else if (lineIndex < selectedScenario.messages.length - 1) {
        setLineIndex(prev => prev + 1);
      } else {
        setIsAutoPlay(false); // Stop autoplay when finished
      }
    }, 3800); // 3.8s per turn for natural chat rhythm

    return () => clearTimeout(timer);
  }, [selectedScenario, lineIndex, isAutoPlay, showQteModal]);

  // Micro-Quiz Questions Data
  const mq1Questions = [
    { id: 1, text: "bā (八)", speechText: "八", question: "คำนี้เป็นเสียงวรรณยุกต์ใด?", target: "เสียง 1 (一声)", options: ["เสียง 1 (一声)", "เสียง 2 (二声)", "เสียง 3 (三声)", "เสียง 4 (四声)"] },
    { id: 2, text: "bá (拔)", speechText: "拔", question: "คำนี้เป็นเสียงวรรณยุกต์ใด?", target: "เสียง 2 (二声)", options: ["เสียง 1 (一声)", "เสียง 2 (二声)", "เสียง 3 (三声)", "เสียง 4 (四声)"] },
    { id: 3, text: "bà (爸)", speechText: "爸", question: "คำนี้เป็นเสียงวรรณยุกต์ใด?", target: "เสียง 4 (四声)", options: ["เสียง 1 (一声)", "เสียง 2 (二声)", "เสียง 3 (三声)", "เสียง 4 (四声)"] }
  ];

  const mq2Checkpoints = [
    { id: "cp1", title: "ควิซเช็คคำศัพท์ 1-5 (茶, 狗, 猫, 菜, 杯子)", targetZh: "杯子", targetTh: "แก้วน้ำ", options: ["茶", "狗", "猫", "杯子"] },
    { id: "cp2", title: "ควิซเช็คคำศัพท์ 6-10 (学生, 老师, 鸡蛋, 口, 饭)", targetZh: "老师", targetTh: "ครู", options: ["学生", "老师", "鸡蛋", "饭"] },
    { id: "cp3", title: "ควิซเช็คคำศัพท์ 11-15 (喝, 二, 你好, 朋友, 面包)", targetZh: "朋友", targetTh: "เพื่อน", options: ["喝", "二", "朋友", "面包"] },
    { id: "cp4", title: "ควิซเช็คคำศัพท์ 16-20 (妹妹, 房间, 白天, 饭店, 电脑)", targetZh: "电脑", targetTh: "คอมพิวเตอร์", options: ["妹妹", "房间", "饭店", "电脑"] }
  ];

  const mq3Questions = [
    { id: 1, question: "เมื่อคำเสียง 3 (ǎ) สองคำอยู่ติดกัน เสียงคำแรกจะเปลี่ยนเป็นเสียงใด? (Tone Sandhi)", target: "เสียง 2 (á)", options: ["เสียง 1 (ā)", "เสียง 2 (á)", "เสียง 4 (à)", "ไม่เปลี่ยนเสียง"] },
    { id: 2, question: "หากต้องการทักทายคุณครูหรือผู้ใหญ่อย่างสุภาพ ควรใช้คำใด?", target: "您好 (nín hǎo)", options: ["你好 (nǐ hǎo)", "您好 (nín hǎo)", "再见 (zàijiàn)", "对不起 (duìbuqǐ)"] },
    { id: 3, question: "เมื่อมีคนพูดว่า '谢谢' (xièxie) ควรกล่าวตอบอย่างไร?", target: "不客气 (bú kèqi)", options: ["没关系 (méi guānxi)", "不客气 (bú kèqi)", "再见 (zàijiàn)", "你好 (nǐ hǎo)"] }
  ];

  const VocabCard = ({ item }) => {
    const hasFile = item.file && HAS_IMAGE.includes(item.id);
    const hasErr = imgErrors[item.id];
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-950/80 hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(239,68,68,0.2)] transition-all p-3.5 flex flex-col justify-between space-y-2 group">
        <div>
          {hasFile && !hasErr ? (
            <div className="w-full aspect-square rounded-xl overflow-hidden bg-slate-900 border border-slate-800 relative mb-2">
              <img src={getAssetPath(item.file)} alt={item.word} onError={() => handleImageError(item.id)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <button type="button" onClick={(e) => { e.stopPropagation(); speak(item.word); }} className="absolute top-1.5 right-1.5 p-1.5 rounded-xl bg-slate-950/90 text-amber-300 hover:bg-red-600 hover:text-white transition-colors border border-red-500/30 shadow-md">
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="w-full aspect-square rounded-xl bg-gradient-to-br from-slate-900 via-slate-850 to-slate-800 border border-slate-700/80 flex items-center justify-center relative mb-2 shadow-inner">
              <span className="text-4xl group-hover:scale-110 transition-transform">{item.emoji}</span>
              <button type="button" onClick={(e) => { e.stopPropagation(); speak(item.word); }} className="absolute top-1.5 right-1.5 p-1.5 rounded-xl bg-slate-950/90 text-amber-300 hover:bg-red-600 hover:text-white transition-colors border border-red-500/30 shadow-md">
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
          <div className="flex items-center justify-between gap-1">
            <span className="text-xl font-black text-red-400">{item.word}</span>
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-red-500/10 text-red-300 border border-red-500/30">{item.pos} {item.posLabel}</span>
          </div>
        </div>
        <div className="space-y-0.5 border-t border-slate-800/80 pt-2">
          {showPinyin && <div className="text-xs font-bold text-amber-300">{item.pinyin}</div>}
          {showThai && <div className="text-xs text-slate-200">{item.th}</div>}
          {showEnglish && <div className="text-[11px] text-cyan-300">{item.en}</div>}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between border-b border-amber-500/30 pb-3">
        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1 rounded-xl bg-amber-500 text-black font-black text-xs uppercase tracking-wider shadow-md">Section 1</span>
          <h2 className="text-2xl font-black text-white">📖 บทเรียน & ควิซย่อย (Interactive Lesson & Micro-Quizzes)</h2>
        </div>
        <span className="text-xs font-bold text-amber-300 bg-amber-950/60 px-3 py-1 rounded-xl border border-amber-500/30">
          ควิซย่อยรวม: {mq1Score + mq2Score + mq3Score} / 10
        </span>
      </div>

      {/* S1.1: Tone Lab */}
      <section className="rounded-3xl border border-amber-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20"><Flame className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-white">1.1 ห้องปฏิบัติการวรรณยุกต์ (Tone Lab)</h3>
            <p className="text-xs text-slate-400">ทดลองฟังเสียงวรรณยุกต์ 4 เสียง พร้อมปรับความเร็ว</p>
          </div>
        </div>

        <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-300"><Sliders className="h-4 w-4" /> ความเร็วเสียง: {audioSpeed}x</div>
          <input type="range" min="0.5" max="1.5" step="0.1" value={audioSpeed} onChange={e => setAudioSpeed(parseFloat(e.target.value))} className="w-full sm:w-64 accent-amber-500 cursor-pointer" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { tone:"一声 (เสียง 1)", mark:"ā", pitch:"55", desc:"สูงราบสม่ำเสมอ", sample:"bā (八 แปด)", text:"八" },
            { tone:"二声 (เสียง 2)", mark:"á", pitch:"35", desc:"ขึ้นสูงจากกลาง", sample:"bá (拔 ถอน)", text:"拔" },
            { tone:"三声 (เสียง 3)", mark:"ǎ", pitch:"214", desc:"กดต่ำทุ้มลึก", sample:"bǎ (把 จับ)", text:"把" },
            { tone:"四声 (เสียง 4)", mark:"à", pitch:"51", desc:"ตกจากสูงลงต่ำ", sample:"bà (爸 พ่อ)", text:"爸" }
          ].map((t,i) => (
            <div key={i} className="rounded-2xl bg-slate-950/90 p-4 border border-amber-500/20 space-y-3 hover:border-amber-500/50 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400">{t.tone}</span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">Pitch {t.pitch}</span>
              </div>
              <div className="text-4xl font-black text-red-400 my-2">{t.mark}</div>
              <p className="text-xs text-slate-400">{t.desc}</p>
              <div className="text-xs font-semibold text-amber-300">ตัวอย่าง: {t.sample}</div>
              <button type="button" onClick={() => speak(t.text, audioSpeed)} className="w-full py-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center justify-center gap-2 hover:bg-amber-500/30 transition-colors">
                <Volume2 className="h-4 w-4" /> ฟังเสียง
              </button>
            </div>
          ))}
        </div>

        {/* EMBEDDED MICRO-QUIZ 1 */}
        <div className="mt-6 rounded-2xl bg-amber-950/30 border border-amber-500/40 p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
            <span className="text-xs font-black text-amber-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4" /> 🎯 Micro-Quiz 1: Quick Tone Check (ทดสอบความเข้าใจเรื่องวรรณยุกต์)
            </span>
            <span className="text-xs font-bold text-amber-400 bg-amber-500/20 px-2.5 py-0.5 rounded-full border border-amber-500/30">{mq1Score}/3</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {mq1Questions.map(q => (
              <div key={q.id} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black text-red-400">{q.text}</span>
                  <button type="button" onClick={() => speak(q.speechText)} className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300 hover:bg-amber-500/40 flex items-center gap-1 text-xs font-bold" title="ฟังเสียง">
                    <Volume2 className="h-3.5 w-3.5" /> ฟัง 🔊
                  </button>
                </div>
                <p className="text-xs text-slate-300">{q.question}</p>
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  {q.options.map(opt => {
                    const sel = mq1Ans[q.id] === opt, cor = opt === q.target;
                    return (
                      <button key={opt} type="button" onClick={() => { setMq1Ans(p=>({...p, [q.id]: opt})); cor ? playSuccessSound() : playErrorSound(); }}
                        className={`py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all border ${sel ? (cor ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black" : "bg-red-500/20 border-red-500 text-red-300") : "bg-slate-900 border-slate-800 text-slate-300 hover:border-amber-500/40"}`}>
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S1.2: 20 Vocabulary Deck */}
      <section className="rounded-3xl border border-emerald-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><BookOpen className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-white">1.2 คลังคำศัพท์ 20 คำ (Vocabulary Deck)</h3>
            <p className="text-xs text-slate-400">คำศัพท์ HSK1 บทที่ 1 ครบ 20 คำ พร้อม Micro-Quiz สั้นๆ ทุกๆ 5 คำ</p>
          </div>
        </div>

        {[
          { title: "กลุ่มที่ 1: คำศัพท์พื้นฐาน 1 - 5", items: MAIN_20_VOCAB.slice(0, 5), cp: mq2Checkpoints[0] },
          { title: "กลุ่มที่ 2: คำศัพท์บุคคลและอาหาร 6 - 10", items: MAIN_20_VOCAB.slice(5, 10), cp: mq2Checkpoints[1] },
          { title: "กลุ่มที่ 3: กริยา และคำทักทาย 11 - 15", items: MAIN_20_VOCAB.slice(10, 15), cp: mq2Checkpoints[2] },
          { title: "กลุ่มที่ 4: คำนามในชีวิตประจำวัน 16 - 20", items: MAIN_20_VOCAB.slice(15, 20), cp: mq2Checkpoints[3] }
        ].map((group, groupIdx) => (
          <div key={groupIdx} className="space-y-4 border-b border-slate-800/80 pb-6 last:border-0 last:pb-0">
            <h4 className="text-xs font-black text-emerald-400 uppercase tracking-wider">{group.title}</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {group.items.map(item => <VocabCard key={item.id} item={item} />)}
            </div>

            {/* Micro-Quiz 2 Interleaved Checkpoint */}
            <div className="rounded-2xl bg-emerald-950/30 border border-emerald-500/40 p-4 space-y-3 shadow-inner">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-emerald-300 flex items-center gap-2">
                  <Sparkles className="h-4 w-4" /> 🎯 Micro-Quiz 2: {group.cp.title}
                </span>
                {mq2Ans[group.cp.id] === group.cp.targetZh && <span className="text-xs font-bold text-emerald-400">✓ ผ่านแล้ว</span>}
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-200">คำว่า <strong className="text-amber-300">{group.cp.targetTh}</strong> ในภาษาจีนคือตัวใด?</span>
                <div className="flex items-center gap-2 flex-wrap">
                  {group.cp.options.map(opt => {
                    const sel = mq2Ans[group.cp.id] === opt, cor = opt === group.cp.targetZh;
                    return (
                      <button key={opt} type="button" onClick={() => { setMq2Ans(p=>({...p, [group.cp.id]: opt})); cor ? playSuccessSound() : playErrorSound(); }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all border ${sel ? (cor ? "bg-emerald-500 text-black border-emerald-400 shadow-md" : "bg-red-500/20 border-red-500 text-red-300") : "bg-slate-900 border-slate-800 text-slate-200 hover:border-emerald-500/50"}`}>
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* S1.3: Culture & Grammar Notes */}
      <section className="rounded-3xl border border-purple-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20"><Sparkles className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-white">1.3 เกร็ดไวยากรณ์ & วัฒนธรรมน่ารู้ (Culture & Grammar Notes)</h3>
            <p className="text-xs text-slate-400">เกร็ดความรู้สำคัญในการใช้ภาษาจีนให้ถูกต้องและสุภาพในชีวิตจริง</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CULTURE_TIPS.map((tip, i) => (
            <div key={i} className="rounded-2xl bg-slate-950 p-5 border border-purple-500/20 space-y-3 hover:border-purple-500/50 transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{tip.icon}</span>
                  <h4 className="text-sm font-black text-white">{tip.title}</h4>
                </div>
              </div>
              <div className="text-lg font-black text-amber-300 bg-slate-900 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
                <span>{tip.zh}</span>
                <button type="button" onClick={() => speak(tip.zh)} className="p-1 rounded-lg bg-amber-500/20 text-amber-300 hover:bg-amber-500/40"><Volume2 className="h-4 w-4" /></button>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{tip.desc}</p>
            </div>
          ))}
        </div>

        {/* EMBEDDED MICRO-QUIZ 3 */}
        <div className="mt-6 rounded-2xl bg-purple-950/30 border border-purple-500/40 p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between border-b border-purple-500/20 pb-2">
            <span className="text-xs font-black text-purple-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4" /> 🎯 Micro-Quiz 3: Quick Context Check (เช็คความเข้าใจเรื่องบริบทและวัฒนธรรม)
            </span>
            <span className="text-xs font-bold text-purple-400 bg-purple-500/20 px-2.5 py-0.5 rounded-full border border-purple-500/30">{mq3Score}/3</span>
          </div>
          <div className="space-y-3">
            {mq3Questions.map(q => (
              <div key={q.id} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
                <p className="text-xs font-bold text-slate-200">ข้อ {q.id}: {q.question}</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {q.options.map(opt => {
                    const sel = mq3Ans[q.id] === opt, cor = opt === q.target;
                    return (
                      <button key={opt} type="button" onClick={() => { setMq3Ans(p=>({...p, [q.id]: opt})); cor ? playSuccessSound() : playErrorSound(); }}
                        className={`py-2 px-2 rounded-xl text-xs font-bold transition-all border ${sel ? (cor ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black" : "bg-red-500/20 border-red-500 text-red-300") : "bg-slate-900 border-slate-800 text-slate-300 hover:border-purple-500/40"}`}>
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S1.3 text heading adjustment */}

      {/* S1.4: Essential Daily Phrases Gallery */}
      <section className="rounded-3xl border border-cyan-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"><MessageSquare className="h-6 w-6" /></div>
          <div>
            <h3 className="text-lg font-black text-white">1.4 วลีฮิตและประโยคใช้จริงในชีวิตประจำวัน 20 ประโยค (Essential Phrases)</h3>
            <p className="text-xs text-slate-400">ประโยคทักทาย สารทุกข์สุขดิบ มารยาท แนะนำตัว และวลีฮิตใช้บ่อยในชีวิตจริง</p>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: "all", label: "ทั้งหมด (20)" },
            { id: "greeting", label: "👋 ทักทาย" },
            { id: "courtesy", label: "🙏 มารยาท" },
            { id: "intro", label: "🤝 แนะนำตัว" },
            { id: "daily", label: "💬 ประจำวัน" }
          ].map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${selectedCategory === cat.id ? "bg-cyan-500 text-black border-cyan-300 font-black shadow-md" : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {filteredPhrases.map(phrase => (
            <div key={phrase.id} className="rounded-2xl bg-slate-950 p-4 border border-slate-800 space-y-2 hover:border-cyan-500/50 transition-all flex flex-col justify-between">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-black text-white">{phrase.zh}</span>
                  <button type="button" onClick={() => speak(phrase.zh)} className="p-1 rounded-lg bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/40" title="ฟังเสียง">
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                {showPinyin && <div className="text-xs font-bold text-amber-300">{phrase.pinyin}</div>}
                {showThai && <div className="text-xs text-slate-200">{phrase.th}</div>}
              </div>
              <div className="text-[10px] text-slate-400 italic bg-slate-900 px-2 py-1 rounded-lg border border-slate-800/80">
                💡 {phrase.note}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* S1.5: Interactive Roleplay Scenarios */}
      <section className="rounded-3xl border border-red-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20"><MessageSquare className="h-6 w-6" /></div>
            <div>
              <h3 className="text-xl font-black text-white">1.5 ห้องสนทนาโต้ตอบ (Extended AI Chat Window)</h3>
              <p className="text-xs text-slate-400">ฝึกฟังและพูดโต้ตอบ 6 สถานการณ์ พร้อมเสียงแยกตัวละคร</p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold text-amber-400 block">เลือกสถานการณ์สนทนา (6 Scenarios):</span>
          <div className="flex flex-wrap gap-2">
            {CHAT_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setActiveChatScenarioId(sc.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                  activeChatScenarioId === sc.id
                    ? "bg-gradient-to-r from-red-600 to-amber-600 text-white border-amber-400/60 shadow-lg font-black scale-[1.02]"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white"
                }`}
              >
                <span>{sc.title}</span>
              </button>
            ))}
          </div>
        </div>

        {(() => {
          const currentScenario = CHAT_SCENARIOS.find(s => s.id === activeChatScenarioId) || CHAT_SCENARIOS[0];
          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 flex-wrap gap-2">
                <div>
                  <span className="text-sm font-black text-amber-300">{currentScenario.title}</span>
                  <p className="text-xs text-slate-400">{currentScenario.desc}</p>
                </div>
              </div>

              <div className="space-y-4 bg-slate-950/90 p-4 sm:p-6 rounded-2xl border border-slate-800 shadow-inner max-h-[450px] overflow-y-auto">
                {currentScenario.messages.map((d, idx) => (
                  <div key={idx} className={`flex items-start gap-3 ${d.isAI ? "flex-row" : "flex-row-reverse"}`}>
                    <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-slate-700 shadow-md">
                      {d.isAI ? (
                        <img src={aiAvatarSrc} alt="AI Xiaoyu" onError={() => setAiImgError(true)} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-amber-500/20 text-amber-300 flex items-center justify-center font-black text-xs">คุณ</div>
                      )}
                    </div>

                    <div className={`max-w-[80%] rounded-2xl p-4 border space-y-1.5 shadow-md ${
                      d.isAI ? "bg-slate-900 border-red-500/30 rounded-tl-none text-left" : "bg-amber-950/40 border-amber-500/30 rounded-tr-none text-right"
                    }`}>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-base font-black text-white">{d.zh}</span>
                        <button type="button" onClick={() => speakAs(d.zh, d.isAI)} className="p-1.5 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/40 transition-colors">
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {showPinyin && <div className="text-xs font-semibold text-amber-300">{d.pinyin}</div>}
                      {showThai && <div className="text-xs text-slate-300">{d.th}</div>}
                      {showEnglish && <div className="text-xs text-cyan-300">{d.en}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
      </section>
    </div>
  );
}
