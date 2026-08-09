import React, { useState } from "react";
import {
  ArrowLeft,
  Volume2,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  BookOpen,
  Flame,
  Award
} from "../../../ui/icon/index.jsx";

// Web Audio API Sound Generator for games
const playAudioFeedback = (isSuccess) => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (isSuccess) {
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.15); // E5
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, ctx.currentTime); // A3
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.2); // Low
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    }
  } catch (e) {
    // Audio Context missing or disabled
  }
};

// Web Speech Synthesis Helper
const speakText = (text) => {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.error("Speech Synthesis error", e);
  }
};

// Vocabulary List (11 words from Lesson 12)
const VOCABULARY = [
  { id: 1, hanzi: "昨天", pinyin: "zuótiān", pos: "n.", thai: "เมื่อวาน", english: "yesterday", icon: "📅", example: "昨天的天气很好。" },
  { id: 2, hanzi: "下雪", pinyin: "xià xuě", pos: "v.", thai: "หิมะตก", english: "to snow", icon: "❄️", example: "今天天气不太好，下雪了。" },
  { id: 3, hanzi: "天气", pinyin: "tiānqì", pos: "n.", thai: "สภาพอากาศ", english: "weather", icon: "🌤️", example: "今天天气怎么样？" },
  { id: 4, hanzi: "冷", pinyin: "lěng", pos: "adj.", thai: "หนาว, เย็น", english: "cold", icon: "🧊", example: "我觉得有点儿冷。" },
  { id: 5, hanzi: "热", pinyin: "rè", pos: "adj.", thai: "ร้อน", english: "hot", icon: "🔥", example: "你想喝热水吗？" },
  { id: 6, hanzi: "生病", pinyin: "shēngbìng", pos: "v.", thai: "ล้มป่วย, ป่วย", english: "to get sick", icon: "🤒", example: "我女儿生病了。" },
  { id: 7, hanzi: "看病", pinyin: "kànbìng", pos: "v.", thai: "หาหมอ, ตรวจโรค", english: "to see a doctor", icon: "🏥", example: "老张去看病。" },
  { id: 8, hanzi: "医生", pinyin: "yīshēng", pos: "n.", thai: "หมอ, แพทย์", english: "doctor", icon: "👨‍⚕️", example: "医生说他要吃三天药。" },
  { id: 9, hanzi: "药", pinyin: "yào", pos: "n.", thai: "ยา", english: "medicine", icon: "💊", example: "他要吃三天药。" },
  { id: 10, hanzi: "水", pinyin: "shuǐ", pos: "n.", thai: "น้ำ", english: "water", icon: "💧", example: "你想喝热水吗？" },
  { id: 11, hanzi: "喝", pinyin: "hē", pos: "v.", thai: "ดื่ม", english: "to drink", icon: "🥤", example: "你想喝点儿什么？" }
];

// Example Sentences
const SENTENCES = [
  { id: 1, hanzi: "我女儿生病了。", pinyin: "Wǒ nǚ'ér shēngbìng le.", thai: "ลูกสาวของฉันล้มป่วยแล้ว", english: "My daughter is sick." },
  { id: 2, hanzi: "今天天气不太好，下雪了。", pinyin: "Jīntiān tiānqì bú tài hǎo, xià xuě le.", thai: "วันนี้อากาศไม่ค่อยดี หิมะตกแล้ว", english: "Today's weather is not very good; it snowed." },
  { id: 3, hanzi: "12:00了，你们怎么还在看电视？", pinyin: "Shí'èr diǎn le, nǐmen zěnme hái zài kàn diànshì?", thai: "12 โมงแล้ว ทำไมพวกเธอยังดูทีวีอยู่อีก?", english: "It's 12 o'clock, why are you still watching TV?" },
  { id: 4, hanzi: "问：你怎么了？ 答：我病了。", pinyin: "Wèn: Nǐ zěnme le? Dá: Wǒ bìng le.", thai: "ถาม: คุณเป็นอะไรไป? ตอบ: ฉันป่วยแล้ว", english: "Q: What's wrong with you? A: I got sick." },
  { id: 5, hanzi: "问：你想喝点儿什么？ 答：热水。", pinyin: "Wèn: Nǐ xiǎng hē diǎnr shénme? Dá: Rè shuǐ.", thai: "ถาม: คุณอยากดื่มอะไรหน่อยไหม? ตอบ: น้ำร้อน", english: "Q: What would you like to drink? A: Hot water." },
  { id: 6, hanzi: "问：外边雨大吗？ 答：很大，我觉得有点儿冷。", pinyin: "Wèn: Wàibian yǔ dà ma? Dá: Hěn dà, wǒ juéde yǒudiǎnr lěng.", thai: "ถาม: ข้างนอกฝนตกหนักไหม? ตอบ: ตกหนักมาก ฉันรู้สึกหนาวนิดหน่อย", english: "Q: Is it raining hard outside? A: Very hard, I feel a bit cold." },
  { id: 7, hanzi: "昨天的天气很好，我和朋友们去外边玩了。", pinyin: "Zuótiān de tiānqì hěn hǎo, wǒ hé péngyoumen qù wàibian wán le.", thai: "เมื่อวานอากาศดีมาก ฉันกับเพื่อนๆ ออกไปเที่ยวข้างนอกกัน", english: "Yesterday's weather was very good; my friends and I went outside to play." },
  { id: 8, hanzi: "老张去看病，医生说他要吃三天药。", pinyin: "Lǎo Zhāng qù kànbìng, yīshēng shuō tā yào chī sān tiān yào.", thai: "เหล่าจางไปหาหมอ หมอบอกว่าเขาต้องทานยา 3 วัน", english: "Lao Zhang went to see a doctor. The doctor said he needs to take medicine for three days." }
];

// Tone Distinction & Character stroke details
const TONE_GROUPS = [
  { id: 1, label: "(1) เสียงเปลี่ยนรูป", items: [{ text: "shuǐ", audio: "水" }, { text: "shuì", audio: "睡" }, { text: "hěn", audio: "很" }] },
  { id: 2, label: "(2) สองพยางค์ - ผสมเสียง 2 & 4", items: [{ text: "wèntí", audio: "问题" }, { text: "kànbìng", audio: "看病" }, { text: "diànshì", audio: "电视" }] },
  { id: 3, label: "(3) สองพยางค์ - ผสมเสียง 1 & 4", items: [{ text: "gāoxìng", audio: "高兴" }, { text: "fēicháng", audio: "非常" }, { text: "zhīdào", audio: "知道" }] },
  { id: 4, label: "(4) วลี 3 พยางค์", items: [{ text: "qù chāoshì", audio: "去超市" }, { text: "zài shāngdiàn", audio: "在商店" }, { text: "duìbuqǐ", audio: "对不起" }] }
];

const STROKES = [
  { symbol: "乛", pinyin: "héng zhé gōu", thai: "นอน-หัก-ขอ" },
  { symbol: "乚", pinyin: "shù wān gōu", thai: "ตั้ง-โค้ง-ขอ" },
  { symbol: "乙", pinyin: "héng zhé wān gōu", thai: "นอน-หัก-โค้ง-ขอ" },
  { symbol: "丂", pinyin: "shù zhé zhé gōu", thai: "ตั้ง-หัก-หัก-ขอ" }
];

const PRACTICE_CHARS = [
  { char: "书", pinyin: "shū", thai: "หนังสือ" },
  { char: "几", pinyin: "jǐ", thai: "กี่ / เท่าไหร่" },
  { char: "吃", pinyin: "chī", thai: "กิน" },
  { char: "妈", pinyin: "mā", thai: "แม่" },
  { char: "少", pinyin: "shǎo", thai: "น้อย" }
];

// Mini-Games Data
const GAME_1_QUESTIONS = [
  { id: 1, audioText: "下雪", target: "xià xuě", opts: ["xià xuě", "xià yǔ", "tiānqì", "zuótiān"] },
  { id: 2, audioText: "医生", target: "yīshēng", opts: ["yīshēng", "kànbìng", "shēngbìng", "yào"] },
  { id: 3, audioText: "冷", target: "lěng", opts: ["lěng", "rè", "hē", "shuǐ"] },
  { id: 4, audioText: "生病", target: "shēngbìng", opts: ["shēngbìng", "kànbìng", "yīshēng", "yào"] },
  { id: 5, audioText: "热水", target: "rè shuǐ", opts: ["rè shuǐ", "lěng shuǐ", "hē shuǐ", "tiānqì"] }
];

const GAME_2_QUESTIONS = [
  { id: 1, sentence: "今天 _____ 不太好，下雪了。", pinyin: "Jīntiān _____ bú tài hǎo, xià xuě le.", target: "天气", opts: ["天气", "医生", "药", "喝"], hint: "วันนี้ [สภาพอากาศ] ไม่ค่อยดี หิมะตกแล้ว" },
  { id: 2, sentence: "我女儿 _____ 了，要去医院。", pinyin: "Wǒ nǚ'ér _____ le, yào qù yīyuàn.", target: "生病", opts: ["生病", "下雪", "昨天", "水"], hint: "ลูกสาวของฉัน [ป่วย] แล้ว ต้องไปโรงพยาบาล" },
  { id: 3, sentence: "外边雨很大，我觉得有点儿 _____。", pinyin: "Wàibian yǔ dà, wǒ juéde yǒudiǎnr _____.", target: "冷", opts: ["冷", "热", "喝", "看病"], hint: "ข้างนอกฝนตกหนักมาก ฉันรู้สึก [หนาว] นิดหน่อย" },
  { id: 4, sentence: "老张去看病，医生说เขา要吃三天 _____。", pinyin: "Lǎo Zhāng qù kànbìng, yīshēng shuō tā yào chī sān tiān _____.", target: "药", opts: ["药", "水", "天气", "昨天"], hint: "เหล่าจางไปหาหมอ หมอบอกว่าเขาต้องกิน [ยา] 3 วัน" },
  { id: 5, sentence: "你想 _____ 点儿什么？热水。", pinyin: "Nǐ xiǎng _____ diǎnr shénme? Rè shuǐ.", target: "喝", opts: ["喝", "冷", "生病", "医生"], hint: "คุณอยาก [ดื่ม] อะไรหน่อยไหม? น้ำร้อน" }
];

const GAME_3_ITEMS = [
  { id: "g3-1", hanzi: "昨天", pinyin: "zuótiān", thai: "เมื่อวาน" },
  { id: "g3-2", hanzi: "下雪", pinyin: "xià xuě", thai: "หิมะตก" },
  { id: "g3-3", hanzi: "医生", pinyin: "yīshēng", thai: "หมอ / แพทย์" },
  { id: "g3-4", hanzi: "看病", pinyin: "kànbìng", thai: "หาหมอ / ตรวจโรค" },
  { id: "g3-5", hanzi: "水", pinyin: "shuǐ", thai: "น้ำ" }
];

// Shuffled Thai options for Game 3
const GAME_3_THAI_OPTIONS = [
  { id: "g3-4", text: "หาหมอ / ตรวจโรค" },
  { id: "g3-1", text: "เมื่อวาน" },
  { id: "g3-5", text: "น้ำ" },
  { id: "g3-2", text: "หิมะตก" },
  { id: "g3-3", text: "หมอ / แพทย์" }
];

export function SubjectL12({ onBack }) {
  // Active tab state
  const [activeTab, setActiveTab] = useState("vocab"); // 'vocab', 'sentences', 'phonetics', 'games'

  // Game 1 state
  const [g1Answers, setG1Answers] = useState({});
  // Game 2 state
  const [g2Answers, setG2Answers] = useState({});
  // Game 3 state
  const [g3SelectedChinese, setG3SelectedChinese] = useState(null);
  const [g3MatchedPairs, setG3MatchedPairs] = useState({});

  // Score calculations
  const scoreG1 = GAME_1_QUESTIONS.filter((q) => g1Answers[q.id] === q.target).length;
  const scoreG2 = GAME_2_QUESTIONS.filter((q) => g2Answers[q.id] === q.target).length;
  const scoreG3 = Object.keys(g3MatchedPairs).filter((key) => g3MatchedPairs[key] === key).length;
  const totalScore = scoreG1 + scoreG2 + scoreG3;

  const handleResetGames = () => {
    setG1Answers({});
    setG2Answers({});
    setG3SelectedChinese(null);
    setG3MatchedPairs({});
  };

  const handleG1Select = (qId, option, target) => {
    setG1Answers((prev) => ({ ...prev, [qId]: option }));
    const isCorrect = option === target;
    playAudioFeedback(isCorrect);
  };

  const handleG2Select = (qId, option, target) => {
    setG2Answers((prev) => ({ ...prev, [qId]: option }));
    const isCorrect = option === target;
    playAudioFeedback(isCorrect);
  };

  const handleG3ThaiClick = (thaiItem) => {
    if (!g3SelectedChinese) return;
    const isCorrect = g3SelectedChinese.id === thaiItem.id;
    setG3MatchedPairs((prev) => ({
      ...prev,
      [g3SelectedChinese.id]: thaiItem.id
    }));
    playAudioFeedback(isCorrect);
    setG3SelectedChinese(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-slate-950 text-stone-800 dark:text-slate-100 p-3 sm:p-6 transition-colors">
      <div className="w-full max-w-[1800px] 2xl:max-w-full mx-auto space-y-6 pb-24">
        {/* Top Header / Navigation Bar */}
        <header className="flex items-center justify-between flex-wrap gap-4 bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-stone-200 dark:border-slate-800 shadow-md">
          <button
            type="button"
            onClick={onBack || (() => window.history.back())}
            className="inline-flex items-center gap-2 rounded-xl border border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 px-4 py-2 text-xs font-bold text-stone-800 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-slate-700 transition-all shadow-sm active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>ย้อนกลับ (Back)</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1 text-xs font-extrabold rounded-full bg-cyan-100 dark:bg-cyan-950/80 text-cyan-800 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-800">
              HSK 1 · Lesson 12
            </span>
            <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-300 font-extrabold text-xs border border-amber-300 dark:border-amber-800 shadow-sm">
              <Award className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span>คะแนนมินิเกม: {totalScore} / 15</span>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-800 p-6 sm:p-10 text-white shadow-xl">
          <div className="absolute right-[-20px] bottom-[-20px] text-9xl opacity-10 pointer-events-none select-none">
            ❄️
          </div>
          <div className="relative z-10 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold tracking-wide">
              <Sparkles className="h-4 w-4 text-amber-300" />
              บทเรียนเรื่อง สภาพอากาศ & อาการป่วย
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-serif tracking-tight leading-tight">
              12 昨天下雪了
            </h1>
            <p className="text-sky-100 font-medium text-sm sm:text-base max-w-2xl">
              It snowed yesterday / เมื่อวานหิมะตกแล้ว — เรียนรู้คำศัพท์เกี่ยวกับสภาพอากาศ (下雪, 冷, 热) และอาการป่วย (生病, 看病, 医生, 药, 水, 喝)
            </p>
          </div>
        </section>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-stone-200 dark:border-slate-800 scrollbar-none">
          {[
            { id: "vocab", label: "📚 คำศัพท์ (Vocabulary)", icon: BookOpen },
            { id: "sentences", label: "💬 ประโยคตัวอย่าง (Sentences)", icon: Volume2 },
            { id: "phonetics", label: "✍️ เสียงอ่าน & ตัวเขียน (Phonetics)", icon: Flame },
            { id: "games", label: "🎮 โซน มินิเกม (Mini-Games)", icon: Sparkles }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
                  active
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-stone-600 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Tab 1: Vocabulary Cards */}
        {activeTab === "vocab" && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-stone-900 dark:text-white font-serif flex items-center gap-2">
                <span>คำศัพท์ประจำบทเรียน (11 คำ)</span>
              </h2>
              <span className="text-xs font-bold text-stone-500 dark:text-slate-400">
                แตะไอคอน 🔊 เพื่อฟังเสียงอ่านภาษาจีน
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {VOCABULARY.map((v) => (
                <div
                  key={v.id}
                  className="group relative bg-white dark:bg-slate-900 p-5 rounded-2xl border border-stone-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-400 shadow-sm hover:shadow-md transition-all space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl p-2 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-100 dark:border-sky-900">
                        {v.icon}
                      </span>
                      <div>
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-900">
                          #{v.id} · {v.pos}
                        </span>
                        <h3 className="text-2xl font-black text-stone-900 dark:text-white font-serif mt-1">
                          {v.hanzi}
                        </h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(v.hanzi)}
                      className="p-2.5 rounded-xl bg-blue-600 text-white shadow-sm hover:bg-blue-700 active:scale-95 transition-all"
                      title="ฟังเสียงอ่าน"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-1 pt-2 border-t border-stone-100 dark:border-slate-800">
                    <div className="text-sm font-extrabold text-amber-700 dark:text-amber-400">
                      {v.pinyin}
                    </div>
                    <div className="text-sm font-bold text-stone-800 dark:text-slate-200">
                      🇹🇭 {v.thai}
                    </div>
                    <div className="text-xs font-medium text-stone-500 dark:text-slate-400">
                      🇬🇧 {v.english}
                    </div>
                  </div>

                  <div className="bg-stone-50 dark:bg-slate-950 p-2.5 rounded-xl border border-stone-100 dark:border-slate-850 text-xs font-medium text-stone-600 dark:text-slate-400 flex items-center justify-between gap-2">
                    <span className="truncate">例: {v.example}</span>
                    <button
                      type="button"
                      onClick={() => speakText(v.example)}
                      className="text-blue-600 dark:text-blue-400 font-bold hover:underline shrink-0"
                    >
                      🔊
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Sentences */}
        {activeTab === "sentences" && (
          <div className="space-y-4 animate-fade-in">
            <h2 className="text-xl font-black text-stone-900 dark:text-white font-serif">
              ประโยคตัวอย่างน่ารู้ (Example Sentences)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SENTENCES.map((s) => (
                <div
                  key={s.id}
                  className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-stone-200 dark:border-slate-800 space-y-3 shadow-sm hover:border-blue-400 transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-stone-100 dark:bg-slate-800 text-stone-600 dark:text-slate-300">
                      ประโยคที่ {s.id}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakText(s.hanzi)}
                      className="px-3 py-1.5 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-blue-700 shadow-sm transition-all"
                    >
                      <Volume2 className="h-4 w-4" />
                      <span>ฟังเสียง</span>
                    </button>
                  </div>
                  <div className="text-xl font-black text-stone-900 dark:text-white font-serif leading-relaxed">
                    {s.hanzi}
                  </div>
                  <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                    {s.pinyin}
                  </div>
                  <div className="space-y-0.5 pt-2 border-t border-stone-100 dark:border-slate-800 text-xs">
                    <div className="font-bold text-stone-800 dark:text-slate-200">
                      🇹🇭 {s.thai}
                    </div>
                    <div className="text-stone-500 dark:text-slate-400">
                      🇬🇧 {s.english}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Phonetics & Writing */}
        {activeTab === "phonetics" && (
          <div className="space-y-6 animate-fade-in">
            {/* Tone Distinction Section */}
            <section className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-stone-200 dark:border-slate-800 space-y-4 shadow-sm">
              <div className="border-b border-stone-200 dark:border-slate-800 pb-3">
                <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif">
                  1. 声调辨析 (Tone Distinction / ฝึกแยกวรรณยุกต์)
                </h3>
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  คลิกที่ปุ่มเพื่อฟังเสียงและสังเกตความแตกต่างของวรรณยุกต์
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TONE_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className="bg-[#FAF8F5] dark:bg-slate-950 p-4 rounded-2xl border border-stone-200 dark:border-slate-800 space-y-3"
                  >
                    <div className="text-xs font-bold text-blue-700 dark:text-blue-400">
                      {group.label}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => speakText(item.audio)}
                          className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-stone-300 dark:border-slate-700 hover:border-blue-500 text-stone-800 dark:text-slate-200 font-bold text-sm flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
                        >
                          <span>{item.text}</span>
                          <Volume2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Character Writing Section */}
            <section className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-stone-200 dark:border-slate-800 space-y-5 shadow-sm">
              <div className="border-b border-stone-200 dark:border-slate-800 pb-3">
                <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif">
                  2. 汉字书写 (Chinese Character Writing / การเขียนตัวอักษรจีน)
                </h3>
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  เรียนรู้เส้นขีดหลัก (Strokes) และลำดับขีด (Stroke Order Rules)
                </p>
              </div>

              {/* Stroke Types */}
              <div className="space-y-2">
                <span className="text-xs font-extrabold text-stone-600 dark:text-slate-300">
                  📌 笔画 (เส้นขีดสำคัญประจำบท):
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {STROKES.map((st, idx) => (
                    <div
                      key={idx}
                      className="bg-sky-50/70 dark:bg-sky-950/40 p-3 rounded-2xl border border-sky-200 dark:border-sky-900 text-center space-y-1"
                    >
                      <div className="text-3xl font-black text-blue-700 dark:text-blue-400 font-serif">
                        {st.symbol}
                      </div>
                      <div className="text-xs font-bold text-stone-800 dark:text-slate-200">
                        {st.pinyin}
                      </div>
                      <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                        ({st.thai})
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stroke Order Rule */}
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-amber-900 dark:text-amber-300">
                    📜 笔顺规则 (กฎลำดับขีด):
                  </span>
                  <button
                    type="button"
                    onClick={() => speakText("水")}
                    className="text-xs font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1 hover:underline"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> ฟังเสียง "水"
                  </button>
                </div>
                <p className="text-sm font-bold text-stone-800 dark:text-slate-200">
                  先中间后两边 (ตรงกลางก่อน สองข้างทีหลัง) — ตัวอย่างคำ:{" "}
                  <span className="text-2xl font-black text-blue-600 dark:text-blue-400 font-serif ml-1">
                    水 (shuǐ)
                  </span>
                </p>
              </div>

              {/* Practice Characters */}
              <div className="space-y-2">
                <span className="text-xs font-extrabold text-stone-600 dark:text-slate-300">
                  ✍️ 抄写字词 (ตัวอักษรสำหรับฝึกคัด):
                </span>
                <div className="flex flex-wrap gap-3">
                  {PRACTICE_CHARS.map((c, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-950 border border-stone-300 dark:border-slate-700 shadow-sm"
                    >
                      <span className="text-3xl font-black text-stone-900 dark:text-white font-serif">
                        {c.char}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                          {c.pinyin}
                        </div>
                        <div className="text-xs text-stone-500 dark:text-slate-400">
                          {c.thai}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakText(c.char)}
                        className="text-blue-600 dark:text-blue-400 p-1 hover:bg-stone-100 dark:hover:bg-slate-800 rounded-lg"
                      >
                        🔊
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Tab 4: Mini-Games */}
        {activeTab === "games" && (
          <div className="space-y-8 animate-fade-in">
            {/* Game Score Banner */}
            <div className="flex items-center justify-between flex-wrap gap-4 bg-gradient-to-r from-amber-500 to-orange-600 p-6 rounded-3xl text-white shadow-lg">
              <div>
                <h2 className="text-2xl font-black font-serif flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-yellow-200" />
                  <span>ศูนย์รวมมินิเกมประจำบทที่ 12</span>
                </h2>
                <p className="text-xs text-amber-100 mt-1">
                  ทบทวนสภาพอากาศ อุณหภูมิ และคำศัพท์การหาหมอ/ทานยา ผ่าน 3 เกมสนุก!
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-white/20 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-white/30 text-center">
                  <div className="text-xs text-amber-100 font-bold uppercase">คะแนนรวม</div>
                  <div className="text-2xl font-black">{totalScore} / 15</div>
                </div>
                <button
                  type="button"
                  onClick={handleResetGames}
                  className="px-4 py-2.5 rounded-2xl bg-white text-stone-900 font-bold text-xs hover:bg-amber-100 transition-all flex items-center gap-1.5 shadow-md active:scale-95"
                >
                  <RotateCcw className="h-4 w-4 text-orange-600" />
                  <span>เริ่มใหม่ (Reset)</span>
                </button>
              </div>
            </div>

            {/* Game 1: Audio Quiz */}
            <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-stone-200 dark:border-slate-800 space-y-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-stone-200 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 text-xs font-bold">
                      เกมที่ 1
                    </span>
                    <span>ฟังเสียงแล้วเลือก พินอิน / คำศัพท์ที่ถูกต้อง (5 ข้อ)</span>
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
                    กดปุ่ม "ฟัง 🔊" เพื่อฟังเสียงภาษาจีน แล้วคลิกเลือกพินอินที่ตรงกับเสียง
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  คะแนน: {scoreG1} / 5
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {GAME_1_QUESTIONS.map((q) => (
                  <div
                    key={q.id}
                    className="bg-[#FAF8F5] dark:bg-slate-950 p-4 rounded-2xl border border-stone-200 dark:border-slate-800 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-stone-500 dark:text-slate-400">
                        ข้อที่ {q.id}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakText(q.audioText)}
                        className="px-3 py-1.5 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center gap-1 hover:bg-blue-700 shadow-sm active:scale-95 transition-all"
                      >
                        <Volume2 className="h-4 w-4" />
                        <span>ฟัง 🔊</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {q.opts.map((opt) => {
                        const selected = g1Answers[q.id] === opt;
                        const isCorrect = opt === q.target;
                        let btnStyle =
                          "bg-white dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-stone-800 dark:text-slate-200 hover:border-blue-500";
                        if (selected) {
                          btnStyle = isCorrect
                            ? "bg-emerald-600 text-white border-emerald-600 font-black shadow"
                            : "bg-red-600 text-white border-red-600 font-black shadow";
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleG1Select(q.id, opt, q.target)}
                            className={`py-3 px-3 rounded-xl border text-center font-bold text-sm transition-all ${btnStyle}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Game 2: Fill in the Blank */}
            <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-stone-200 dark:border-slate-800 space-y-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-stone-200 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-orange-100 dark:bg-orange-950/80 text-orange-800 dark:text-orange-300 text-xs font-bold">
                      เกมที่ 2
                    </span>
                    <span>เติมคำในช่องว่างจากสถานการณ์ (5 ข้อ)</span>
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
                    อ่านประโยคและคำแปล แล้วเลือกคำศัพท์จีนที่หายไปให้ถูกต้อง
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-950/80 text-orange-800 dark:text-orange-300 border border-orange-200 dark:border-orange-800">
                  คะแนน: {scoreG2} / 5
                </span>
              </div>

              <div className="space-y-4">
                {GAME_2_QUESTIONS.map((q) => {
                  const selectedOpt = g2Answers[q.id];
                  return (
                    <div
                      key={q.id}
                      className="bg-[#FAF8F5] dark:bg-slate-950 p-5 rounded-2xl border border-stone-200 dark:border-slate-800 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xl font-black text-stone-900 dark:text-white font-serif leading-relaxed">
                            {q.id}. {q.sentence.replace("_____", selectedOpt ? `[ ${selectedOpt} ]` : "[ _____ ]")}
                          </div>
                          <div className="text-xs font-bold text-amber-700 dark:text-amber-400 mt-1">
                            {q.pinyin}
                          </div>
                          <div className="text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                            💡 คำแปล: {q.hint}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(q.sentence.replace("_____", q.target))}
                          className="p-2 rounded-xl bg-orange-600 text-white hover:bg-orange-700 shrink-0"
                          title="ฟังเฉลยเสียงประโยคเต็ม"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {q.opts.map((opt) => {
                          const selected = selectedOpt === opt;
                          const isCorrect = opt === q.target;
                          let btnStyle =
                            "bg-white dark:bg-slate-900 border-stone-300 dark:border-slate-700 text-stone-800 dark:text-slate-200 hover:border-orange-500";
                          if (selected) {
                            btnStyle = isCorrect
                              ? "bg-emerald-600 text-white border-emerald-600 font-black shadow"
                              : "bg-red-600 text-white border-red-600 font-black shadow";
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleG2Select(q.id, opt, q.target)}
                              className={`px-4 py-2 rounded-xl border font-extrabold text-sm transition-all ${btnStyle}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Game 3: Matching Game */}
            <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-stone-200 dark:border-slate-800 space-y-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-stone-200 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-black text-stone-900 dark:text-white font-serif flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
                      เกมที่ 3
                    </span>
                    <span>เกมจับคู่ คำศัพท์ภาษาจีน ↔ คำแปลภาษาไทย (5 ข้อ)</span>
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
                    คลิกเลือกฝั่งภาษาจีนก่อน แล้วจึงคลิกคำแปลภาษาไทยที่ถูกต้อง
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  คะแนน: {scoreG3} / 5
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Side: Chinese Hanzi */}
                <div className="space-y-3">
                  <span className="text-xs font-extrabold text-blue-700 dark:text-blue-400 block">
                    1. เลือกคำศัพท์ภาษาจีน:
                  </span>
                  {GAME_3_ITEMS.map((item) => {
                    const isSelected = g3SelectedChinese?.id === item.id;
                    const matchedTargetId = g3MatchedPairs[item.id];
                    const isMatchedCorrect = matchedTargetId === item.id;
                    const isMatchedWrong = matchedTargetId && matchedTargetId !== item.id;

                    let cardStyle =
                      "bg-[#FAF8F5] dark:bg-slate-950 border-stone-200 dark:border-slate-800 text-stone-800 dark:text-slate-200 hover:border-blue-500";
                    if (isSelected) {
                      cardStyle =
                        "bg-blue-100 dark:bg-blue-950 border-blue-600 dark:border-blue-400 ring-2 ring-blue-400 text-blue-900 dark:text-blue-200 font-black";
                    } else if (isMatchedCorrect) {
                      cardStyle =
                        "bg-emerald-100 dark:bg-emerald-950 border-emerald-600 text-emerald-900 dark:text-emerald-200 font-black";
                    } else if (isMatchedWrong) {
                      cardStyle =
                        "bg-red-100 dark:bg-red-950 border-red-500 text-red-900 dark:text-red-200 font-black";
                    }

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setG3SelectedChinese(item);
                          speakText(item.hanzi);
                        }}
                        className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${cardStyle}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl font-black font-serif">
                            {item.hanzi}
                          </span>
                          <span className="text-xs font-bold text-amber-700 dark:text-amber-400">
                            ({item.pinyin})
                          </span>
                        </div>
                        {isMatchedCorrect && (
                          <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Right Side: Thai Translations */}
                <div className="space-y-3">
                  <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 block">
                    2. คลิกเลือกคำแปลภาษาไทยที่ตรงกัน:
                  </span>
                  {GAME_3_THAI_OPTIONS.map((thaiOpt) => {
                    return (
                      <button
                        key={thaiOpt.id}
                        type="button"
                        onClick={() => handleG3ThaiClick(thaiOpt)}
                        className="w-full p-4 rounded-2xl border border-stone-200 dark:border-slate-800 bg-[#FAF8F5] dark:bg-slate-950 text-left font-bold text-sm text-stone-800 dark:text-slate-200 hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-all"
                      >
                        {thaiOpt.text}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

export default SubjectL12;
