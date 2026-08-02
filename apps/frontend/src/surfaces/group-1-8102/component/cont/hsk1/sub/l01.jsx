import React, { useState, useEffect } from "react";
import {
  BookOpen,
  ArrowLeft,
  MessageSquare,
  Volume2,
  CheckCircle2,
  Sparkles,
  Flame,
  Award,
  RefreshCw
} from "../../../ui/icon/index.jsx";

// Inline Custom Icons
function Sliders({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </svg>
  );
}

function Gamepad2({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5M9 5m6 0a3 3 0 013 3v8a3 3 0 01-3 3H9a3 3 0 01-3-3V8a3 3 0 013-3h6zM6 11h4m-2-2v4m7-2h.01M17 13h.01" />
    </svg>
  );
}

function Zap({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

// Assets path for Lesson 1 using Vite's dynamic asset URL resolution
const getAssetPath = (filename) => {
  try {
    return new URL(`../../../../doc/HSK1/lesson-01/assets/vocabulary/${filename}`, import.meta.url).href;
  } catch (e) {
    return `/src/surfaces/group-1-8102/doc/HSK1/lesson-01/assets/vocabulary/${filename}`;
  }
};

// AI Xiaoyu Fallback Image URL (Cyberpunk Tech AI Girl)
const AI_XIAOYU_FALLBACK = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80";

// Web Audio API Sound Effects Synthesizer
const playSuccessSound = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    
    // Chime 1 (C5 - 523.25Hz)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(523.25, now);
    gain1.gain.setValueAtTime(0.15, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.3);

    // Chime 2 (E5 - 659.25Hz)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(659.25, now + 0.1);
    gain2.gain.setValueAtTime(0.2, now + 0.1);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.1);
    osc2.stop(now + 0.5);
  } catch (e) {
    // Audio synthesis fallback
  }
};

const playErrorSound = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.linearRampToValueAtTime(100, now + 0.25);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  } catch (e) {
    // Audio synthesis fallback
  }
};

// 20 Essential Everyday Chinese Conversation & Practice Phrases
const ESSENTIAL_20_PHRASES = [
  { id: 1, category: "greeting", zh: "你好", pinyin: "nǐ hǎo", th: "สวัสดี", note: "ใช้ทักทายทั่วไปได้ทุกเวลา" },
  { id: 2, category: "greeting", zh: "你好吗？", pinyin: "nǐ hǎo ma?", th: "คุณสบายดีไหม?", note: "ใช้ถามสารพัดประโยชน์เมื่อเจอเพื่อน" },
  { id: 3, category: "greeting", zh: "我很好", pinyin: "wǒ hěn hǎo", th: "ฉันสบายดีมาก", note: "ประโยคตอบรับระดับพื้นฐาน" },
  { id: 4, category: "courtesy", zh: "谢谢", pinyin: "xièxie", th: "ขอบคุณ", note: "คำกล่าวขอบคุณยอดนิยม" },
  { id: 5, category: "courtesy", zh: "不客气", pinyin: "bú kèqi", th: "ไม่ต้องเกรงใจ / ยินดีครับ", note: "ใช้ตอบรับเมื่อมีคนขอบคุณ" },
  { id: 6, category: "greeting", zh: "再见", pinyin: "zàijiàn", th: "ลาก่อน / แล้วพบกันใหม่", note: "ใช้กล่าวลาเมื่อแยกย้าย" },
  { id: 7, category: "courtesy", zh: "对不起", pinyin: "duìbuqǐ", th: "ขอโทษ", note: "ใช้แสดงความเสียใจ/ขออภัย" },
  { id: 8, category: "courtesy", zh: "没关系", pinyin: "méi guānxi", th: "ไม่เป็นไร", note: "ใช้ตอบกลับเมื่อมีคนขอโทษ" },
  { id: 9, category: "courtesy", zh: "请问", pinyin: "qǐngwèn", th: "ขอถามหน่อยครับ/ค่ะ", note: "ใช้ขึ้นต้นประโยคเมื่อต้องการถามทางหรือข้อมูล" },
  { id: 10, category: "intro", zh: "你叫什么名字？", pinyin: "nǐ jiào shénme míngzi?", th: "คุณชื่ออะไร?", note: "ประโยคถามชื่อยอดฮิต" },
  { id: 11, category: "intro", zh: "我叫李文", pinyin: "wǒ jiào Lǐ Wén", th: "ฉันชื่อหลี่เหวิน", note: "รูปแบบการแนะนำชื่อตนเอง" },
  { id: 12, category: "intro", zh: "很高兴认识你", pinyin: "hěn gāoxìng rènshi nǐ", th: "ยินดีที่ได้รู้จักคุณ", note: "ใช้พูดเมื่อเจอกันครั้งแรก" },
  { id: 13, category: "intro", zh: "我是中国人", pinyin: "wǒ shì Zhōngguórén", th: "ฉันเป็นคนจีน", note: "บอกสัญชาติ/ภูมิภาค" },
  { id: 14, category: "intro", zh: "你是哪国人？", pinyin: "nǐ shì nǎ guó rén?", th: "คุณเป็นคนประเทศไหน?", note: "ถามสัญชาติคู่สนทนา" },
  { id: 15, category: "greeting", zh: "早上好", pinyin: "zǎoshang hǎo", th: "อรุณสวัสดิ์ / สวัสดีตอนเช้า", note: "ใช้ทักทายช่วงเช้า" },
  { id: 16, category: "greeting", zh: "晚安", pinyin: "wǎn'ān", th: "ราตรีสวัสดิ์", note: "ใช้บอกเข้านอนช่วงค่ำ" },
  { id: 17, category: "greeting", zh: "明天见", pinyin: "míngtiān jiàn", th: "พรุ่งนี้เจอกัน", note: "กล่าวลานัดพบวันถัดไป" },
  { id: 18, category: "daily", zh: "加油", pinyin: "jiāyóu", th: "สู้ๆ / เป็นกำลังใจให้", note: "คำให้กำลังใจยอดฮิต" },
  { id: 19, category: "daily", zh: "没问题", pinyin: "méi wèntí", th: "ไม่มีปัญหา", note: "ใช้ตกลงรับคำตกลงง่ายๆ" },
  { id: 20, category: "daily", zh: "好的", pinyin: "hǎo de", th: "ตกลง / โอเค", note: "คำตอบรับเห็นด้วยสั้นๆ" }
];

// 5 Main Generated Vocabulary Data
const MAIN_5_VOCAB = [
  {
    id: "cha",
    word: "茶",
    pinyin: "chá",
    th: "ชา",
    en: "Tea",
    file: "cha.png",
    fallback: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&auto=format&fit=crop&q=80",
    insight: "💡 เกร็ดความรู้จาก AI เสี่ยวอวี่: คำว่า '茶' (chá) ในภาษาจีนโบราณ เป็นที่มาของคำว่า 'Chai' และ 'Tea' ในภาษาต่างๆ ทั่วโลกเลยค่ะ!"
  },
  {
    id: "gou",
    word: "狗",
    pinyin: "gǒu",
    th: "สุนัข",
    en: "Dog",
    file: "gou.png",
    fallback: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&auto=format&fit=crop&q=80",
    insight: "💡 เกร็ดความรู้จาก AI เสี่ยวอวี่: ออกเสียงวรรณยุกต์เสียง 3 กดต่ำ (gǒu) จำง่ายๆ เหมือนน้องหมากำลังก้มหัวกวักหางค่ะ 🐶"
  },
  {
    id: "mao",
    word: "猫",
    pinyin: "māo",
    th: "แมว",
    en: "Cat",
    file: "mao.png",
    fallback: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&auto=format&fit=crop&q=80",
    insight: "💡 เกร็ดความรู้จาก AI เสี่ยวอวี่: เสียงพินอิน 'māo' (เสียง 1 สูงราบ) ลอกเลียนเสียงร้อง 'เหมียว' ของน้องแมวนั่นเองค่ะ 🐱"
  },
  {
    id: "beizi",
    word: "杯子",
    pinyin: "bēizi",
    th: "แก้วน้ำ",
    en: "Cup / Glass",
    file: "beizi.png",
    fallback: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&auto=format&fit=crop&q=80",
    insight: "💡 เกร็ดความรู้จาก AI เสี่ยวอวี่: คำว่า '子' (zi) ต่อท้ายคำนาม ทำหน้าที่เป็นพยางค์เบา (Neutral Tone) ออกเสียงสั้นและเบาค่ะ"
  },
  {
    id: "xuesheng",
    word: "学生",
    pinyin: "xuéshēng",
    th: "นักเรียน",
    en: "Student",
    file: "xuesheng.png",
    fallback: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&auto=format&fit=crop&q=80",
    insight: "💡 เกร็ดความรู้จาก AI เสี่ยวอวี่: '学' (xué - เรียน) + '生' (shēng - เกิด) รวมกันหมายถึง ผู้ที่เกิดมารับการศึกษาเรียนรู้นั่นเอง!"
  }
];

export function SubjectL01({ onBack }) {
  // State for Currently Active Speech Audio
  const [activeSpeechText, setActiveSpeechText] = useState(null);
  const [voicePaceMode, setVoicePaceMode] = useState("normal");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [voiceStatus, setVoiceStatus] = useState("loading"); // "loading" | "ready" | "unavailable"

  // Persistent ref to cache the resolved Chinese voice object
  const chineseVoiceRef = React.useRef(null);

  // ====================================================================
  // VOICE RESOLUTION ENGINE — Waits for voiceschanged, caches Chinese voice
  // ====================================================================
  const resolveChineseVoice = React.useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setVoiceStatus("unavailable");
      return;
    }

    const voices = window.speechSynthesis.getVoices();

    if (!voices || voices.length === 0) {
      // Voices haven't loaded yet — keep waiting
      return;
    }

    // Priority 1: Named female Chinese voices (Xiaoxiao, Yaoyao, Huihui, Lili, etc.)
    const femaleChinese = voices.find((v) =>
      /^zh[-_]/i.test(v.lang) &&
      /xiaoxiao|yaoyao|huihui|lili|female|Google.*中文|Google.*Chinese|Google.*Mandarin/i.test(v.name)
    );

    // Priority 2: Any voice with zh lang
    const anyChinese = voices.find((v) => /^zh[-_]/i.test(v.lang));

    // Priority 3: Voice with chinese/mandarin/cmn in name
    const namedChinese = voices.find((v) =>
      /chinese|mandarin|cmn|zhongwen|putonghua/i.test(v.name)
    );

    const resolved = femaleChinese || anyChinese || namedChinese || null;

    if (resolved) {
      chineseVoiceRef.current = resolved;
      setVoiceStatus("ready");
      console.log("[AI Xiaoyu TTS] ✅ Chinese voice locked:", resolved.name, resolved.lang);
    } else {
      chineseVoiceRef.current = null;
      setVoiceStatus("unavailable");
      console.warn("[AI Xiaoyu TTS] ⚠️ No Chinese voice found. Available voices:", voices.map(v => `${v.name} (${v.lang})`));
    }
  }, []);

  // Bootstrap: listen for voiceschanged (Chrome loads voices async)
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setVoiceStatus("unavailable");
      return;
    }

    // Try immediately (Firefox loads voices sync)
    resolveChineseVoice();

    // Also listen for async load (Chrome/Edge)
    const synth = window.speechSynthesis;
    synth.addEventListener("voiceschanged", resolveChineseVoice);

    // Safety fallback: retry after 1s in case voiceschanged never fires
    const fallbackTimer = setTimeout(() => {
      if (!chineseVoiceRef.current) {
        resolveChineseVoice();
      }
    }, 1000);

    return () => {
      synth.removeEventListener("voiceschanged", resolveChineseVoice);
      clearTimeout(fallbackTimer);
    };
  }, [resolveChineseVoice]);

  // ====================================================================
  // SPEAK FUNCTION — REFUSES to speak if no Chinese voice is confirmed
  // ====================================================================
  const speak = (chineseText, customRate = null) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    // HARD BLOCK: If no Chinese voice is resolved, do NOT speak (prevents Thai fallback)
    if (!chineseVoiceRef.current) {
      console.warn("[AI Xiaoyu TTS] 🚫 Blocked: No Chinese voice available. Refusing to speak to prevent Thai fallback.");
      setActiveSpeechText("⚠️ ไม่พบเสียงภาษาจีนในเบราว์เซอร์");
      setTimeout(() => setActiveSpeechText(null), 2000);
      return;
    }

    window.speechSynthesis.cancel();
    const rate = customRate || (voicePaceMode === "slow" ? 0.65 : 0.88);

    const utterance = new SpeechSynthesisUtterance(chineseText);
    utterance.voice = chineseVoiceRef.current; // Force-assign cached Chinese voice
    utterance.lang = chineseVoiceRef.current.lang; // Match lang to voice's actual lang
    utterance.rate = rate;
    utterance.pitch = 1.12; // Slightly cute/bright pitch (Miku-like, natural range)

    utterance.onstart = () => setActiveSpeechText(chineseText);
    utterance.onend = () => setActiveSpeechText(null);
    utterance.onerror = () => setActiveSpeechText(null);

    window.speechSynthesis.speak(utterance);
  };

  // ====================================================================
  // WELCOME VOICE — Same strict Chinese-only engine with Miku-cute pitch
  // ====================================================================
  const playWelcomeVoice = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (!chineseVoiceRef.current) {
      console.warn("[AI Xiaoyu TTS] 🚫 Blocked welcome voice: No Chinese voice.");
      setActiveSpeechText("⚠️ ไม่พบเสียงภาษาจีน กรุณาใช้ Chrome");
      setTimeout(() => setActiveSpeechText(null), 2500);
      return;
    }

    window.speechSynthesis.cancel();

    const chineseMessage = "你好！我是AI小语，欢迎来到智能中文课堂！让我们开始学习吧！";
    const rate = voicePaceMode === "slow" ? 0.65 : 0.88;

    const utterance = new SpeechSynthesisUtterance(chineseMessage);
    utterance.voice = chineseVoiceRef.current; // Force-assign cached Chinese voice
    utterance.lang = chineseVoiceRef.current.lang;
    utterance.rate = rate;
    utterance.pitch = 1.15; // Cute Miku-like bright pitch

    utterance.onstart = () => setActiveSpeechText(chineseMessage);
    utterance.onend = () => setActiveSpeechText(null);
    utterance.onerror = () => setActiveSpeechText(null);

    window.speechSynthesis.speak(utterance);
  };

  const [imgErrors, setImgErrors] = useState({});
  const handleImageError = (id) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  const [aiImgError, setAiImgError] = useState(false);
  const aiAvatarSrc = aiImgError ? AI_XIAOYU_FALLBACK : getAssetPath("ai_xiaoyu.png");

  // ==========================================
  // PHASE 1: CYBER LEARNING STATES
  // ==========================================
  const [audioSpeed, setAudioSpeed] = useState(0.85);
  const [selectedVocabInsight, setSelectedVocabInsight] = useState(MAIN_5_VOCAB[0]);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const [aiEmotion, setAiEmotion] = useState("teaching");

  // Filter 20 Everyday Phrases
  const filteredPhrases = ESSENTIAL_20_PHRASES.filter((p) => {
    if (selectedCategory === "all") return true;
    return p.category === selectedCategory;
  });

  // ==========================================
  // PHASE 2: THE PLAYGROUND MINI-GAMES STATES
  // ==========================================
  const [g1Answers, setG1Answers] = useState({});
  const g1Questions = [
    { id: 1, target: "bā", audioText: "八", options: ["bā", "pá", "mǎ", "fà"] },
    { id: 2, target: "máo", audioText: "毛", options: ["mā", "máo", "mǎo", "mào"] },
    { id: 3, target: "gǒu", audioText: "狗", options: ["gōu", "góu", "gǒu", "gòu"] },
    { id: 4, target: "chá", audioText: "茶", options: ["chā", "chá", "chǎ", "chà"] },
    { id: 5, target: "xué", audioText: "学", options: ["xiē", "xué", "xǔe", "xuè"] }
  ];

  const handleG1Answer = (qId, option, isCorrect) => {
    setG1Answers(prev => ({ ...prev, [qId]: option }));
    if (isCorrect) {
      playSuccessSound();
    } else {
      playErrorSound();
    }
  };

  const [g2Answers, setG2Answers] = useState({});
  const g2Questions = [
    { id: 1, fullAudio: "八", finalPart: "ā", targetInitial: "b", options: ["b", "p", "m", "f"] },
    { id: 2, fullAudio: "他", finalPart: "ā", targetInitial: "t", options: ["d", "t", "n", "l"] },
    { id: 3, fullAudio: "狗", finalPart: "ǒu", targetInitial: "g", options: ["g", "k", "h", "j"] },
    { id: 4, fullAudio: "茶", finalPart: "á", targetInitial: "ch", options: ["zh", "ch", "sh", "r"] },
    { id: 5, fullAudio: "喝", finalPart: "ē", targetInitial: "h", options: ["g", "k", "h", "f"] }
  ];

  const handleG2Answer = (qId, initial, isCorrect) => {
    setG2Answers(prev => ({ ...prev, [qId]: initial }));
    if (isCorrect) {
      playSuccessSound();
    } else {
      playErrorSound();
    }
  };

  const [selectedWordMatch, setSelectedWordMatch] = useState(null);
  const [g3Matches, setG3Matches] = useState({});

  const handleMatchClick = (type, item) => {
    if (type === "word") {
      setSelectedWordMatch(item);
    } else if (type === "image" && selectedWordMatch) {
      const isCorrect = selectedWordMatch.id === item.id;
      setG3Matches(prev => ({ ...prev, [selectedWordMatch.id]: item.id }));
      if (isCorrect) {
        playSuccessSound();
      } else {
        playErrorSound();
      }
      setSelectedWordMatch(null);
    }
  };

  const g1Score = g1Questions.filter(q => g1Answers[q.id] === q.target).length;
  const g2Score = g2Questions.filter(q => g2Answers[q.id] === q.targetInitial).length;
  const g3Score = Object.keys(g3Matches).filter(wordId => g3Matches[wordId] === wordId).length;
  const totalPlaygroundScore = g1Score + g2Score + g3Score;

  const resetPlayground = () => {
    setG1Answers({});
    setG2Answers({});
    setG3Matches({});
    setSelectedWordMatch(null);
  };

  return (
    <div className="space-y-12 animate-fade-in max-w-5xl mx-auto pb-20 px-2 sm:px-4 text-slate-100">
      {/* Navigation Header */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-slate-900/90 px-4 py-2.5 text-xs font-bold text-amber-300 hover:bg-red-500/20 transition-all shadow-md backdrop-blur-md"
        >
          <ArrowLeft className="h-4 w-4" />
          กลับสู่รายการบทเรียน HSK 1
        </button>
      )}

      {/* ==========================================
          WELCOME HERO: Cyber-Classroom AI Companion
          ========================================== */}
      <header className="relative overflow-hidden rounded-3xl border border-red-500/30 bg-gradient-to-br from-red-950/90 via-slate-900/95 to-slate-950 p-6 sm:p-10 backdrop-blur-xl shadow-[0_0_40px_rgba(239,68,68,0.18)] space-y-6">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-red-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-black text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> AI System: Online
            </span>
            {/* Voice Status Indicator */}
            {voiceStatus === "ready" ? (
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-black text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Voice: 中文 Ready ✓
              </span>
            ) : voiceStatus === "loading" ? (
              <span className="rounded-full bg-amber-500/20 px-3 py-1 text-[10px] font-bold text-amber-300 border border-amber-500/40 flex items-center gap-1.5 animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> Voice: Loading...
              </span>
            ) : (
              <span className="rounded-full bg-red-500/20 px-3 py-1 text-[10px] font-bold text-red-300 border border-red-500/40 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400" /> ⚠️ No Chinese Voice
              </span>
            )}
            <span className="rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-bold text-amber-300 border border-amber-500/30 flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" /> Interactive AI Learning Companion
            </span>
          </div>

          {/* AI Voice Speed Toggle */}
          <div className="flex items-center gap-1 bg-slate-950/90 px-3 py-1 rounded-2xl border border-amber-500/30 text-xs font-bold text-amber-300">
            <span className="text-[11px] text-slate-400 mr-1">สวิตช์ระดับเสียง AI:</span>
            <button
              type="button"
              onClick={() => setVoicePaceMode("slow")}
              className={`px-2.5 py-1 rounded-xl transition-all ${voicePaceMode === "slow" ? "bg-amber-500 text-black font-black" : "text-slate-400 hover:text-white"}`}
            >
              🐢 ช้า (0.65x)
            </button>
            <button
              type="button"
              onClick={() => setVoicePaceMode("normal")}
              className={`px-2.5 py-1 rounded-xl transition-all ${voicePaceMode === "normal" ? "bg-amber-500 text-black font-black" : "text-slate-400 hover:text-white"}`}
            >
              ⚡️ ปกติ (1.0x)
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10 pt-2">
          {/* Interactive AI Xiaoyu Avatar (Click Image Directly to Play Chinese Welcome Voice!) */}
          <div
            className="relative group cursor-pointer"
            onClick={playWelcomeVoice}
            title="คลิกที่เสี่ยวอวี่เพื่อฟังเสียงต้อนรับภาษาจีน!"
          >
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-red-500 via-amber-400 to-red-500 opacity-75 blur group-hover:opacity-100 transition duration-500 animate-pulse" />
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-slate-950 border-2 border-amber-400/80 shrink-0 shadow-2xl group-hover:scale-105 transition-transform duration-300">
              <img
                src={aiAvatarSrc}
                alt="AI เสี่ยวอวี่ (AI Xiaoyu)"
                onError={() => setAiImgError(true)}
                className="w-full h-full object-cover"
              />
              
              {/* Subtle Sound Icon Overlay on Hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="p-2.5 rounded-full bg-red-600/90 text-amber-300 border border-amber-400 shadow-lg scale-90 group-hover:scale-100 transition-transform flex items-center gap-1.5 text-xs font-bold">
                  <Volume2 className="h-5 w-5 animate-bounce text-amber-300" />
                  <span>ฟังเสียง 🔊</span>
                </div>
              </div>

              {/* Visual Soundwave Bar when activeSpeechText is present */}
              {activeSpeechText && (
                <div className="absolute bottom-0 inset-x-0 bg-slate-950/90 p-1 flex items-center justify-center gap-1 border-t border-amber-500/40">
                  <span className="w-1.5 h-3 bg-amber-400 animate-bounce" />
                  <span className="w-1.5 h-5 bg-red-500 animate-bounce delay-75" />
                  <span className="w-1.5 h-2 bg-amber-300 animate-bounce delay-150" />
                  <span className="w-1.5 h-4 bg-emerald-400 animate-bounce delay-100" />
                  <span className="text-[10px] font-black text-amber-300 ml-1">กำลังพูด...</span>
                </div>
              )}
            </div>
            <span className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full bg-red-600 text-[10px] font-black text-white shadow-md border border-red-400 flex items-center gap-1">
              <Zap className="h-3 w-3" /> AI 小语
            </span>
          </div>

          <div className="space-y-2 text-center sm:text-left flex-1">
            <div className="inline-block px-3 py-1 rounded-xl bg-red-500/20 border border-red-500/30 text-xs font-bold text-red-300 mb-1">
              🤖 HSK 1 Lesson 01 Cyber-Classroom
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">
              AI 小语，你好！
            </h1>
            <p className="text-sm sm:text-base font-bold text-amber-300">
              AI Xiǎoyǔ, nǐ hǎo! (สวัสดี! ฉันคือ AI เสี่ยวอวี่ ผู้ช่วยการเรียนรู้ภาษาจีนของคุณ)
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
              (💡 <em>คลิกที่รูปน้องเสี่ยวอวี่ด้านซ้ายเพื่อฟังเสียงต้อนรับภาษาจีนได้เลยค่ะ!</em>)
            </p>
          </div>
        </div>
      </header>

      {/* ====================================================================
          📘 PHASE 1: CYBER LEARNING PHASE (ส่วนบทเรียนไซเบอร์)
          ==================================================================== */}
      <div className="space-y-10">
        <div className="flex items-center gap-3 border-b border-red-500/30 pb-3">
          <span className="px-3.5 py-1 rounded-xl bg-red-600 text-white font-black text-xs uppercase tracking-wider shadow-md">
            Phase 1
          </span>
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            📘 ส่วนบทเรียนสไตล์ Interactive AI Companion
          </h2>
        </div>

        {/* --------------------------------------------------
            1. 20 ESSENTIAL EVERYDAY CONVERSATION PHRASES (คลัง 20 ประโยคสนทนาติดปากประจำวัน)
            -------------------------------------------------- */}
        <section className="rounded-3xl border border-red-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">
                  ส่วนที่ 1: คลัง 20 ประโยคสนทนาติดปากประจำวัน (20 Essential Everyday Phrases)
                </h3>
                <p className="text-xs text-slate-400">
                  ฝึกฟังและออกเสียง 20 ประโยคจีนที่ใช้บ่อยที่สุดในชีวิตประจำวันสำหรับผู้เริ่มต้น
                </p>
              </div>
            </div>

            {/* Filter Category Chips */}
            <div className="flex flex-wrap gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
              {[
                { id: "all", label: "🌟 ทั้งหมด (20)" },
                { id: "greeting", label: "👋 ทักทาย & ลา" },
                { id: "courtesy", label: "🙏 มารยาท & ขอโทษ" },
                { id: "intro", label: "🙋‍♂️ แนะนำตัว" },
                { id: "daily", label: "⚡️ ติดปากประจำวัน" }
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    selectedCategory === cat.id
                      ? "bg-red-600 text-white shadow-md font-black"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* AI Intro Story */}
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-amber-950/40 border border-amber-500/40 text-amber-200 text-xs sm:text-sm">
            <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-amber-400 cursor-pointer" onClick={playWelcomeVoice} title="ฟังเสียงต้อนรับ">
              <img src={aiAvatarSrc} alt="AI Xiaoyu" onError={() => setAiImgError(true)} className="w-full h-full object-cover" />
            </div>
            <div className="space-y-1">
              <span className="font-bold text-amber-300 flex items-center gap-1.5">
                💡 คำแนะนำจาก AI เสี่ยวอวี่:
              </span>
              <p className="leading-relaxed">
                "คลิกฟังเสียงบนการ์ดคำศัพท์ทั้ง 20 ประโยคด้านล่างนี้ได้เลยค่ะ! เสียงพูดภาษาจีนแท้เป็นธรรมชาติ 100% ลองฝึกพูดตามเพื่อเสริมทักษะการสนทนาสำหรับบทเรียนแรกนะคะ!"
              </p>
            </div>
          </div>

          {/* 20 Phrase Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {filteredPhrases.map((phrase) => {
              const isSpeaking = activeSpeechText === phrase.zh;
              return (
                <div
                  key={phrase.id}
                  className={`group rounded-2xl p-4 border transition-all duration-300 flex flex-col justify-between space-y-3 ${
                    isSpeaking
                      ? "bg-slate-950 border-amber-400 ring-2 ring-amber-400/50 shadow-[0_0_20px_rgba(245,158,11,0.25)]"
                      : "bg-slate-950/80 border-slate-800 hover:border-red-500/40 hover:bg-slate-900"
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-slate-900 text-slate-400 border border-slate-800">
                        #{phrase.id}
                      </span>
                      <button
                        type="button"
                        onClick={() => speak(phrase.zh)}
                        className="p-1.5 rounded-lg bg-red-600/20 text-red-300 hover:bg-red-600 hover:text-white transition-colors border border-red-500/30 flex items-center gap-1 text-[11px] font-bold"
                        title="ฟังเสียง"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>ฟังเสียง</span>
                      </button>
                    </div>

                    <div className="text-2xl font-black text-red-400 tracking-wide pt-1">
                      {phrase.zh}
                    </div>
                    <div className="text-xs font-bold text-amber-300">
                      {phrase.pinyin}
                    </div>
                    <div className="text-xs text-slate-200 font-medium">
                      {phrase.th}
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-800/80 italic">
                    💡 {phrase.note}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* --------------------------------------------------
            2. Tone Laboratory & Pitch Frequency Story
            -------------------------------------------------- */}
        <section className="rounded-3xl border border-amber-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Flame className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">
                ส่วนที่ 2: ห้องปฏิบัติการวรรณยุกต์ (Tone Pitch Laboratory)
              </h3>
              <p className="text-xs text-slate-400">
                วิเคราะห์และทดลองปรับแต่งระดับความเร็ว/ Pitch การออกเสียงวรรณยุกต์ 4 เสียง
              </p>
            </div>
          </div>

          {/* Pitch Instability Warning Story */}
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-red-950/40 border border-red-500/40 text-red-200 text-xs sm:text-sm">
            <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-red-400 cursor-pointer" onClick={playWelcomeVoice} title="ฟังเสียงต้อนรับ">
              <img src={aiAvatarSrc} alt="AI Xiaoyu" onError={() => setAiImgError(true)} className="w-full h-full object-cover" />
            </div>
            <div className="space-y-1">
              <span className="font-bold text-red-400 flex items-center gap-1.5">
                ⚠️ ระดับเสียง Pitch ในระบบกำลังแปรปรวน!
              </span>
              <p className="leading-relaxed">
                "ระดับเสียงดนตรี 4 เสียง (55, 35, 214, 51) สูญเสียเสถียรภาพค่ะ! ปรับแถบ Slider ความเร็วการเล่นเสียงด้านล่าง แล้วคลิกฟังเสียงบนการ์ดแต่ละเสียงเพื่อช่วยปรับแต่งนะ!"
              </p>
            </div>
          </div>

          {/* Speed / Pitch Control Slider */}
          <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
              <Sliders className="h-4 w-4 text-amber-400" />
              <span>ความเร็วเสียงอ่าน AI (Playback Rate): {audioSpeed}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.1"
              value={audioSpeed}
              onChange={(e) => setAudioSpeed(parseFloat(e.target.value))}
              className="w-full sm:w-64 accent-amber-500 cursor-pointer"
            />
          </div>

          {/* 4 Tone Cards with Pitch Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { tone: "一声 (เสียง 1)", mark: "ā", pitch: "55", desc: "เสียงสูงราบสม่ำเสมอ", sample: "mā (妈 - แม่)", text: "妈" },
              { tone: "二声 (เสียง 2)", mark: "á", pitch: "35", desc: "เสียงขึ้นสูงจากกลาง", sample: "má (麻 - ป่าน)", text: "麻" },
              { tone: "三声 (เสียง 3)", mark: "ǎ", pitch: "214", desc: "เสียงกดต่ำทุ้มลึก", sample: "mǎ (马 - ม้า)", text: "马" },
              { tone: "四声 (เสียง 4)", mark: "à", pitch: "51", desc: "เสียงตกลงมาจากสูง", sample: "mà (骂 - ด่า)", text: "骂" }
            ].map((t, idx) => (
              <div key={idx} className="rounded-2xl bg-slate-950/90 p-4 border border-amber-500/20 space-y-3 flex flex-col justify-between hover:border-amber-500/50 transition-all">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400">{t.tone}</span>
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Pitch {t.pitch}
                    </span>
                  </div>
                  <div className="text-4xl font-black text-red-400 my-2 drop-shadow-md">{t.mark}</div>
                  <p className="text-xs text-slate-400">{t.desc}</p>
                  <div className="text-xs font-semibold text-amber-300 mt-2">ตัวอย่าง: {t.sample}</div>
                </div>

                <button
                  type="button"
                  onClick={() => speak(t.text, audioSpeed)}
                  className="w-full py-2.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center justify-center gap-2 hover:bg-amber-500/30 transition-colors"
                >
                  <Volume2 className="h-4 w-4" /> ฟังเสียง Pitch {t.pitch}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* --------------------------------------------------
            3. Vocab Gallery (5 Main Images) + AI Word Insights
            -------------------------------------------------- */}
        <section className="rounded-3xl border border-emerald-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">
                ส่วนที่ 3: คลังคำศัพท์หลัก 5 คำ (Main Vocab Gallery & AI Insights)
              </h3>
              <p className="text-xs text-slate-400">
                คลิกเลือกการ์ดคำศัพท์เพื่อเปิดอ่านเกร็ดความรู้และเทคนิคการจำจาก AI เสี่ยวอวี่
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 5 Main Vocab Grid */}
            <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {MAIN_5_VOCAB.map((item) => {
                const isSelected = selectedVocabInsight?.id === item.id;
                const hasError = imgErrors[item.id];
                const imgSrc = hasError ? item.fallback : getAssetPath(item.file);

                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedVocabInsight(item)}
                    className={`cursor-pointer rounded-2xl p-3 border transition-all duration-300 flex flex-col justify-between ${
                      isSelected
                        ? "bg-slate-950 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.25)] ring-2 ring-red-500/50"
                        : "bg-slate-950/70 border-slate-800 hover:border-red-500/40"
                    }`}
                  >
                    <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-800 mb-2">
                      <img
                        src={imgSrc}
                        alt={item.word}
                        onError={() => handleImageError(item.id)}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speak(item.word);
                        }}
                        className="absolute top-1.5 right-1.5 p-1.5 rounded-lg bg-slate-950/80 text-amber-300 hover:bg-red-600 hover:text-white transition-colors border border-red-500/30"
                        title="ฟังเสียง"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="text-center space-y-0.5">
                      <div className="text-xl font-black text-red-400">{item.word}</div>
                      <div className="text-xs font-bold text-amber-300">{item.pinyin}</div>
                      <div className="text-[11px] text-slate-300">{item.th}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* AI Word Insights Side Card */}
            <div className="rounded-2xl border border-red-500/30 bg-gradient-to-br from-slate-950 via-slate-900 to-red-950/50 p-5 space-y-4 shadow-xl flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
                  <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-red-400 cursor-pointer" onClick={playWelcomeVoice} title="ฟังเสียงต้อนรับ">
                    <img src={aiAvatarSrc} alt="AI Xiaoyu" onError={() => setAiImgError(true)} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-red-400 block">AI Word Insights</span>
                    <span className="text-sm font-black text-white">เทคนิคจำคำว่า "{selectedVocabInsight?.word}"</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-black text-red-400">{selectedVocabInsight?.word}</span>
                    <span className="text-sm font-bold text-amber-300">({selectedVocabInsight?.pinyin})</span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed italic bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
                    {selectedVocabInsight?.insight}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => speak(selectedVocabInsight?.word)}
                className="w-full py-2.5 rounded-xl bg-red-600 text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-red-500 transition-colors shadow-md"
              >
                <Volume2 className="h-4 w-4" /> ออกเสียงคำนี้อีกครั้ง
              </button>
            </div>
          </div>
        </section>

        {/* --------------------------------------------------
            4. Extended AI Chat Window & Character Emotion
            -------------------------------------------------- */}
        <section className="rounded-3xl border border-red-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20">
                <MessageSquare className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">
                  ส่วนที่ 4: ห้องสนทนาขยายเวลา (Extended AI Chat Window)
                </h3>
                <p className="text-xs text-slate-400">
                  แชตโต้ตอบยาวและมีมิติกับ AI เสี่ยวอวี่ พร้อมเปลี่ยนสถานะอารมณ์สดๆ
                </p>
              </div>
            </div>

            {/* AI Emotion Status Switcher */}
            <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
              <span className="text-[11px] font-bold text-slate-400 px-2">อารมณ์ AI:</span>
              {[
                { id: "teaching", label: "⚡️ Teaching" },
                { id: "happy", label: "😊 Happy" },
                { id: "thinking", label: "🧠 Thinking" }
              ].map((emo) => (
                <button
                  key={emo.id}
                  type="button"
                  onClick={() => setAiEmotion(emo.id)}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                    aiEmotion === emo.id
                      ? "bg-red-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {emo.label}
                </button>
              ))}
            </div>
          </div>

          {/* Extended Chat Bubbles */}
          <div className="space-y-4 bg-slate-950/90 p-4 sm:p-6 rounded-2xl border border-slate-800 shadow-inner">
            {[
              { sender: "ผู้เรียน", isAI: false, zh: "你好！", pinyin: "Nǐ hǎo!", th: "สวัสดีครับ/ค่ะ!" },
              { sender: "AI 小语", isAI: true, zh: "你好！我是AI小语，很高兴认识你。", pinyin: "Nǐ hǎo! Wǒ shì AI Xiǎoyǔ, hěn gāoxìng rènshi nǐ.", th: "สวัสดีค่ะ! ฉันคือ AI เสี่ยวอวี่ ยินดีที่ได้รู้จักนะคะ" },
              { sender: "ผู้เรียน", isAI: false, zh: "你叫什么名字？", pinyin: "Nǐ jiào shénme míngzi?", th: "คุณชื่ออะไรเหรอครับ/ค่ะ?" },
              { sender: "AI 小语", isAI: true, zh: "我叫AI小语，是你的中文学习助手。", pinyin: "Wǒ jiào AI Xiǎoyǔ, shì nǐ de Zhōngwén xuéxí zhùshǒu.", th: "ฉันชื่อ AI เสี่ยวอวี่ เป็นผู้ช่วยเรียนภาษาจีนของคุณค่ะ" },
              { sender: "ผู้เรียน", isAI: false, zh: "你好吗？", pinyin: "Nǐ hǎo ma?", th: "คุณสบายดีไหมครับ/ค่ะ?" },
              { sender: "AI 小语", isAI: true, zh: "我很好，谢谢你！你今天想喝茶还是喝水？", pinyin: "Wǒ hěn hǎo, xièxie nǐ! Nǐ jīntiān xiǎng hē chá háishì hē shuǐ?", th: "ฉันสบายดีมากค่ะ ขอบคุณนะคะ! วันนี้คุณอยากดื่มชาหรือดื่มน้ำคะ?" },
              { sender: "ผู้เรียน", isAI: false, zh: "谢谢你，AI小语！", pinyin: "Xièxie nǐ, AI Xiǎoyǔ!", th: "ขอบคุณนะ AI เสี่ยวอวี่!" },
              { sender: "AI 小语", isAI: true, zh: "不客气！加油！", pinyin: "Bú kèqi! Jiāyóu!", th: "ไม่ต้องเกรงใจค่ะ! สู้ๆ นะคะ!" }
            ].map((d, idx) => (
              <div key={idx} className={`flex items-start gap-3 ${d.isAI ? "flex-row" : "flex-row-reverse"}`}>
                <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-slate-700 shadow-md">
                  {d.isAI ? (
                    <img src={aiAvatarSrc} alt="AI Xiaoyu" onError={() => setAiImgError(true)} className="w-full h-full object-cover cursor-pointer" onClick={playWelcomeVoice} title="ฟังเสียงต้อนรับ" />
                  ) : (
                    <div className="w-full h-full bg-amber-500/20 text-amber-300 flex items-center justify-center font-black text-xs">
                      คุณ
                    </div>
                  )}
                </div>

                <div className={`max-w-[80%] rounded-2xl p-4 border space-y-1.5 shadow-md ${d.isAI ? "bg-slate-900 border-red-500/30 rounded-tl-none text-left" : "bg-amber-950/40 border-amber-500/30 rounded-tr-none text-right"}`}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-base font-black text-white">{d.zh}</span>
                    <button
                      type="button"
                      onClick={() => speak(d.zh)}
                      className="p-1.5 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/40 transition-colors"
                      title="ฟังเสียง AI"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {showPinyin && <div className="text-xs font-semibold text-amber-300">{d.pinyin}</div>}
                  {showTranslation && <div className="text-xs text-slate-300">{d.th}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ====================================================================
          🎮 PHASE 2: THE PLAYGROUND (ส่วนมินิเกมจุดขาย)
          ==================================================================== */}
      <div className="space-y-10 pt-6">
        <div className="flex items-center justify-between border-b border-amber-500/40 pb-3 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1 rounded-xl bg-amber-500 text-black font-black text-xs uppercase tracking-wider shadow-md">
              Phase 2
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2">
              🎮 ส่วนมินิเกมจุดขาย (The Playground)
            </h2>
          </div>
          <div className="text-xs font-bold text-amber-300 bg-amber-950/60 px-4 py-1.5 rounded-xl border border-amber-500/30">
            คะแนนสะสมมินิเกม: {totalPlaygroundScore} / 15
          </div>
        </div>

        {/* --------------------------------------------------
            GAME 1: Audio Word Ring (วงกลมคำจากเสียง)
            -------------------------------------------------- */}
        <section className="rounded-3xl border border-amber-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Gamepad2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">
                  เกมที่ 1: วงกลมคำจากเสียงที่ได้ยิน (Audio Word Ring - 5 ข้อ)
                </h3>
                <p className="text-xs text-slate-400">
                  กดฟังเสียงแล้วคลิกเลือกพยางค์ที่ถูกต้อง (วงกลมสีเขียว = ตอบถูก / สีแดง = ตอบผิด)
                </p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              {g1Score} / 5 ข้อ
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {g1Questions.map((q) => {
              const userAns = g1Answers[q.id];
              return (
                <div key={q.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400">ข้อที่ {q.id}</span>
                    <button
                      type="button"
                      onClick={() => speak(q.audioText)}
                      className="px-3 py-1.5 rounded-xl bg-amber-500 text-black font-black text-xs flex items-center gap-1.5 shadow-md hover:bg-amber-400 transition-colors"
                    >
                      <Volume2 className="h-4 w-4" /> กดฟังเสียง 🔊
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {q.options.map((opt) => {
                      const isSelected = userAns === opt;
                      const isCorrectOpt = opt === q.target;
                      
                      let ringStyle = "bg-slate-900 border-slate-800 text-slate-200 hover:border-amber-500/40";
                      if (isSelected) {
                        if (isCorrectOpt) {
                          ringStyle = "bg-emerald-500/20 border-emerald-500 text-emerald-300 ring-4 ring-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.4)] font-black scale-105";
                        } else {
                          ringStyle = "bg-red-500/20 border-red-500 text-red-300 ring-4 ring-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.4)] font-black";
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleG1Answer(q.id, opt, isCorrectOpt)}
                          className={`py-3 rounded-2xl border text-center font-bold text-sm transition-all duration-300 ${ringStyle}`}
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

        {/* --------------------------------------------------
            GAME 2: Fill in the Blank (เติมพยัญชนะจากเสียง)
            -------------------------------------------------- */}
        <section className="rounded-3xl border border-red-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20">
                <Gamepad2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">
                  เกมที่ 2: เติมพยัญชนะจากเสียงที่ได้ยิน (Fill in the Blank - 5 ข้อ)
                </h3>
                <p className="text-xs text-slate-400">
                  ฟังเสียงเต็มของพยางค์ แล้วคลิกเลือกพยัญชนะต้นมาเติมในช่องว่าง
                </p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/30">
              {g2Score} / 5 ข้อ
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {g2Questions.map((q) => {
              const userAns = g2Answers[q.id];
              return (
                <div key={q.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-400">ข้อที่ {q.id}:</span>
                      <div className="text-xl font-black text-amber-400 flex items-center gap-1 bg-slate-900 px-3 py-1 rounded-xl border border-slate-800">
                        <span className="text-red-400 underline decoration-wavy underline-offset-4 font-extrabold">
                          {userAns || "_"}
                        </span>
                        <span>{q.finalPart}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => speak(q.fullAudio)}
                      className="px-3 py-1.5 rounded-xl bg-red-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-md hover:bg-red-500 transition-colors"
                    >
                      <Volume2 className="h-4 w-4" /> ฟังเสียงเต็ม 🔊
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {q.options.map((init) => {
                      const isSelected = userAns === init;
                      const isCorrect = init === q.targetInitial;

                      let btnStyle = "bg-slate-900 border-slate-800 text-slate-200 hover:border-red-500/40";
                      if (isSelected) {
                        if (isCorrect) {
                          btnStyle = "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black shadow-[0_0_15px_rgba(16,185,129,0.3)]";
                        } else {
                          btnStyle = "bg-red-500/20 border-red-500 text-red-300 font-black";
                        }
                      }

                      return (
                        <button
                          key={init}
                          type="button"
                          onClick={() => handleG2Answer(q.id, init, isCorrect)}
                          className={`py-2.5 rounded-xl border text-center font-bold text-sm transition-all ${btnStyle}`}
                        >
                          {init}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* --------------------------------------------------
            GAME 3: Click to Match (ลากเส้น/คลิกจับคู่ 5 รูป)
            -------------------------------------------------- */}
        <section className="rounded-3xl border border-emerald-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Gamepad2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">
                  เกมที่ 3: จับคู่คำศัพท์กับรูปภาพ (Click to Match - 5 ข้อ)
                </h3>
                <p className="text-xs text-slate-400">
                  1. คลิกเลือกคำศัพท์ฝั่งซ้าย ➔ 2. คลิกเลือกรูปภาพฝั่งขวาที่ถูกต้อง
                </p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              {g3Score} / 5 ข้อ
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column: Words */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-amber-400 block mb-2">ฝั่งที่ 1: คลิกเลือกคำศัพท์จีน</span>
              {MAIN_5_VOCAB.map((v) => {
                const isSelected = selectedWordMatch?.id === v.id;
                const matchedImgId = g3Matches[v.id];
                const isMatchedCorrectly = matchedImgId === v.id;

                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => handleMatchClick("word", v)}
                    className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      isMatchedCorrectly
                        ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-black shadow-md"
                        : isSelected
                        ? "bg-amber-500/20 border-amber-500 text-amber-300 font-bold ring-2 ring-amber-500/50"
                        : "bg-slate-950 border-slate-800 text-slate-200 hover:border-emerald-500/40"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-black text-red-400">{v.word}</span>
                      <span className="text-xs font-bold text-amber-300">({v.pinyin})</span>
                    </div>
                    {isMatchedCorrectly && <CheckCircle2 className="h-5 w-5 text-emerald-400" />}
                  </button>
                );
              })}
            </div>

            {/* Right Column: Images */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-emerald-400 block mb-2">ฝั่งที่ 2: คลิกจับคู่กับรูปภาพ</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  MAIN_5_VOCAB[2], // mao
                  MAIN_5_VOCAB[0], // cha
                  MAIN_5_VOCAB[4], // xuesheng
                  MAIN_5_VOCAB[1], // gou
                  MAIN_5_VOCAB[3]  // beizi
                ].map((imgItem) => {
                  const hasError = imgErrors[imgItem.id];
                  const imgSrc = hasError ? imgItem.fallback : getAssetPath(imgItem.file);

                  return (
                    <button
                      key={imgItem.id}
                      type="button"
                      onClick={() => handleMatchClick("image", imgItem)}
                      className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 hover:border-emerald-500 transition-all p-1"
                    >
                      <img src={imgSrc} alt="Vocabulary Illustration" onError={() => handleImageError(imgItem.id)} className="w-full h-full object-cover rounded-xl" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs">
                        คลิกจับคู่
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* --------------------------------------------------
            AI DIAGNOSTIC CENTER (สรุปผลคะแนนรวม)
            -------------------------------------------------- */}
        <section className="rounded-3xl border border-amber-500/40 bg-gradient-to-br from-slate-950 via-slate-900 to-red-950/70 p-6 sm:p-10 text-center space-y-6 shadow-2xl relative overflow-hidden backdrop-blur-xl">
          <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-amber-500/20 to-red-500/20 text-amber-300 border border-amber-500/40 shadow-inner mb-1">
            <Award className="h-10 w-10" />
          </div>

          <div>
            <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              📊 AI Diagnostic Center (สรุปผลประเมินขั้นสูง)
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              รายงานวิเคราะห์ทักษะและคะแนนจากมินิเกม Playground ทั้ง 3 เกม
            </p>
          </div>

          {/* AI Xiaoyu Final Feedback */}
          <div className="max-w-xl mx-auto p-5 rounded-2xl bg-slate-950/80 border border-red-500/30 text-left space-y-3 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-red-400 cursor-pointer" onClick={playWelcomeVoice} title="ฟังเสียงต้อนรับ">
                <img src={aiAvatarSrc} alt="AI Xiaoyu" onError={() => setAiImgError(true)} className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-xs font-bold text-red-400">AI เสี่ยวอวี่ (AI Diagnostic Report)</div>
                <div className="text-xs text-amber-300 font-semibold">
                  {totalPlaygroundScore >= 12
                    ? "Status: Mastered 🚀"
                    : totalPlaygroundScore >= 7
                    ? "Status: Intermediate ⚡️"
                    : "Status: Need Practice 🔄"}
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
              {totalPlaygroundScore >= 12
                ? `"ยอดเยี่ยมที่สุดเลยค่ะ! คุณทำคะแนนได้ ${totalPlaygroundScore}/15 ในระดับเหรียญทองคำ! คุณเข้าใจการออกเสียงพยางค์ วรรณยุกต์ และคำศัพท์ได้อย่างแม่นยำที่สุด!"`
                : totalPlaygroundScore >= 7
                ? `"ทำได้ดีมากค่ะ! ได้คะแนน ${totalPlaygroundScore}/15 ลองกลับไปทบทวนในเฟสที่ 1 แล้วกดเล่นใหม่อีกครั้งเพื่อเก็บให้ครบ 15 คะแนนนะคะ!"`
                : `"ไม่ต้องกังวลนะคะ! ค่อยๆ ฝึกฟังเสียงในเฟสที่ 1 แล้วกลับมาลองกดเล่นใน Playground ใหม่ได้ไม่จำกัดค่ะ!"`}
            </p>
          </div>

          <div className="inline-flex items-center justify-center gap-4 bg-slate-950/90 px-8 py-4 rounded-2xl border border-slate-800 shadow-md flex-wrap">
            <div className="text-xs text-slate-400 font-bold">
              เกม 1: <span className="text-amber-400">{g1Score}/5</span>
            </div>
            <div className="text-xs text-slate-400 font-bold">
              เกม 2: <span className="text-red-400">{g2Score}/5</span>
            </div>
            <div className="text-xs text-slate-400 font-bold">
              เกม 3: <span className="text-emerald-400">{g3Score}/5</span>
            </div>
            <div className="text-sm font-black text-white border-l border-slate-700 pl-4">
              รวม: <span className="text-2xl font-black text-amber-400">{totalPlaygroundScore} / 15</span>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={resetPlayground}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 text-white text-xs font-black shadow-xl hover:brightness-110 transition-all border border-red-400/40"
            >
              <RefreshCw className="h-4 w-4" /> รีเซ็ตคะแนนและเริ่มเล่น Playground ใหม่ (Re-Sync)
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SubjectL01;
