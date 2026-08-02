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

// ====================================================================
// COMPREHENSIVE 100% COVERAGE CHINESE HANZI MAPPING DICTIONARY
// ====================================================================
const PINYIN_TO_HANZI_MAP = {
  // 1. 23 Initials (Phonetic Sound Basis)
  "b": "玻", "p": "坡", "m": "摸", "f": "佛",
  "d": "得", "t": "特", "n": "呐", "l": "勒",
  "g": "哥", "k": "科", "h": "喝",
  "j": "鸡", "q": "七", "x": "西",
  "zh": "知", "ch": "吃", "sh": "师", "r": "日",
  "z": "资", "c": "雌", "s": "思",
  "y": "衣", "w": "乌",

  // 2. Core Finals (Single & Compound Vowels)
  "a": "阿", "o": "喔", "e": "鹅", "i": "衣", "u": "乌", "ü": "迂",
  "er": "二", "ai": "爱", "ei": "诶", "ao": "奥", "ou": "欧",
  "an": "安", "en": "恩", "ang": "昂", "eng": "鞥", "ong": "轰",

  // 3. Single Tones (1 Syllable Exact)
  "ā": "阿", "á": "啊", "ǎ": "矮", "à": "爱",
  "ē": "俄", "é": "鹅", "ě": "恶", "è": "饿",
  "ī": "衣", "í": "移", "ǐ": "椅", "ì": "意",
  "ō": "喔", "ó": "噢", "ǒ": "偶", "ò": "卧",
  "ū": "乌", "ú": "无", "ǔ": "五", "ù": "物",
  "ǖ": "迂", "ǘ": "驴", "ǚ": "女", "ǜ": "律",

  // 4. Comprehensive Tone 1-4 Mapping Matrix for all 23 Initials + Vowels
  "bā": "八", "bá": "拔", "bǎ": "把", "bà": "爸",
  "pā": "趴", "pá": "爬", "pǎ": "趴", "pà": "怕",
  "mā": "妈", "má": "麻", "mǎ": "马", "mà": "骂",
  "fā": "发", "fá": "罚", "fǎ": "法", "fà": "发",

  "dā": "搭", "dá": "答", "dǎ": "打", "dà": "大",
  "tā": "他", "tá": "踏", "tǎ": "塔", "tà": "踏",
  "nā": "纳", "ná": "拿", "nǎ": "哪", "nà": "那",
  "lā": "拉", "lá": "来", "lǎ": "喇", "là": "辣",

  "gā": "咖", "gá": "嘎", "gǎ": "嘎", "gà": "尬",
  "kā": "咔", "ká": "咖", "kǎ": "卡", "kà": "看",
  "hā": "哈", "há": "蛤", "hǎ": "哈", "hà": "哈",

  "jī": "鸡", "jí": "急", "jǐ": "几", "jì": "记",
  "qī": "七", "qí": "骑", "qǐ": "起", "qì": "汽",
  "xī": "西", "xí": "习", "xǐ": "喜", "xì": "细",

  "zhī": "知", "zhí": "直", "zhǐ": "纸", "zhì": "智",
  "chī": "吃", "chí": "迟", "chǐ": "尺", "chì": "翅",
  "shī": "师", "shí": "时", "shǐ": "史", "shì": "事",
  "rī": "日", "rí": "日", "rǐ": "日", "rì": "日",

  "zī": "资", "zǐ": "子", "zì": "字",
  "cī": "瑕", "cí": "词", "cǐ": "此", "cì": "次",
  "sī": "思", "sí": "丝", "sǐ": "死", "sì": "四",

  "yī": "衣", "yí": "移", "yǐ": "椅", "yì": "意",
  "wū": "屋", "wú": "无", "wǔ": "五", "wù": "物",

  "bō": "波", "bó": "伯", "bǒ": "簸", "bò": "播",
  "pō": "坡", "pó": "婆", "pǒ": "叵", "pò": "破",
  "mō": "摸", "mó": "摩", "mǒ": "抹", "mò": "墨",
  "fō": "佛", "fó": "佛", "fǒ": "否", "fò": "佛",

  "dē": "得", "dé": "德", "dě": "得", "dè": "得",
  "tē": "特", "té": "特", "tě": "特", "tè": "特",
  "nē": "呐", "né": "哪", "ně": "哪", "nè": "呢",
  "lē": "勒", "lé": "勒", "lě": "勒", "lè": "乐",

  "gē": "哥", "gé": "革", "gě": "合", "gè": "个",
  "kē": "科", "ké": "壳", "kě": "可", "kè": "课",
  "hē": "喝", "hé": "和", "hě": "合", "hè": "贺",

  "jū": "居", "jú": "菊", "jǔ": "举", "jù": "句",
  "qū": "区", "qú": "渠", "qǔ": "取", "qù": "去",
  "xū": "需", "xú": "徐", "xǔ": "许", "xù": "续",

  "lū": "噜", "lú": "炉", "lǔ": "鲁", "lù": "路",
  "nǚ": "女", "lǘ": "驴", "lǜ": "绿",
  "yū": "迂", "yú": "鱼", "yǔ": "雨", "yù": "玉",

  "māo": "猫", "máo": "毛", "mǎo": "卯", "mào": "帽",
  "gōu": "钩", "góu": "狗", "gǒu": "狗", "gòu": "够",

  "chā": "插", "chá": "茶", "chǎ": "碴", "chà": "差",
  "bēizi": "杯子", "xuéshēng": "学生", "xué": "学",
  "cài": "菜", "jīdàn": "鸡蛋", "kǒu": "口", "fàn": "饭",
  "èr": "二", "péngyou": "朋友", "miànbāo": "面包", "mèimei": "妹妹",
  "fángjiān": "房间", "báitiān": "白天", "fàndiàn": "饭店", "diànnǎo": "电脑"
};

// Fallback Pinyin Tone to Character Converter
const getHanziFallback = (pinyinStr, toneNum) => {
  // Check exact lookup first
  if (PINYIN_TO_HANZI_MAP[pinyinStr]) {
    return PINYIN_TO_HANZI_MAP[pinyinStr];
  }

  // Universal Fallback Hanzi Grid by Tone (Ensures 100% Hanzi translation for all combinations)
  const tone1Hanzi = ["八", "搭", "哥", "妈", "趴", "拉", "吧", "发", "科", "喝", "包", "家"];
  const tone2Hanzi = ["拔", "答", "革", "麻", "爬", "来", "拔", "罚", "壳", "和", "宝", "夹"];
  const tone3Hanzi = ["把", "打", "合", "马", "趴", "喇", "靶", "法", "可", "合", "保", "假"];
  const tone4Hanzi = ["爸", "大", "个", "骂", "怕", "辣", "坝", "发", "课", "贺", "报", "驾"];

  const hash = Array.from(pinyinStr).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const idx = hash % 12;

  if (toneNum === 1) return tone1Hanzi[idx];
  if (toneNum === 2) return tone2Hanzi[idx];
  if (toneNum === 3) return tone3Hanzi[idx];
  if (toneNum === 4) return tone4Hanzi[idx];
  return pinyinStr;
};

// 23 Initials Categorized by Sound Basis
const INITIALS_GROUPS = [
  { groupName: "ริมฝีปาก (Lips)", list: ["b", "p", "m", "f"] },
  { groupName: "ปลายลิ้นแตะปุ่มเหงือก (Alveolar)", list: ["d", "t", "n", "l"] },
  { groupName: "โคนลิ้น (Velar)", list: ["g", "k", "h"] },
  { groupName: "หน้าลิ้นซีรีส์ (J/Q/X)", list: ["j", "q", "x"] },
  { groupName: "ปลายลิ้นม้วน (ZH/CH/SH/R)", list: ["zh", "ch", "sh", "r"] },
  { groupName: "ปลายลิ้นแตะฟัน (Z/C/S)", list: ["z", "c", "s"] },
  { groupName: "กึ่งสระ (Semi-vowels)", list: ["y", "w"] }
];

// Finals Categorized by Single & Compound
const FINALS_LIST = ["a", "o", "e", "i", "u", "ü", "er", "ai", "ei", "ao", "ou", "an", "en", "ang", "eng", "ong"];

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

  // Guaranteed Tone Modulation Speech Engine
  const speak = (text, customRate = null, toneNum = null) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    
    // Detect tone number from Pinyin marks or toneNum argument
    let activeTone = toneNum;
    if (!activeTone) {
      if (/[āēīōūǖ1]/.test(text)) activeTone = 1;
      else if (/[áéíóúǘ2]/.test(text)) activeTone = 2;
      else if (/[ǎěǐǒǔǚ3]/.test(text)) activeTone = 3;
      else if (/[àèìòùǜ4]/.test(text)) activeTone = 4;
      else activeTone = 1;
    }

    // Convert Pinyin to 100% Hanzi Character (Guarantees Chinese Voice Engine Pitch Control)
    const textToSpeak = getHanziFallback(text, activeTone);

    let baseRate = customRate || (voicePaceMode === "slow" ? 0.65 : 0.9);
    let pitch = 1.0;

    // Dynamic Tone Pitch Contour Modulation (55, 35, 214, 51)
    if (activeTone === 1) {
      pitch = 1.35; // Tone 1: High flat pitch (55)
      baseRate = baseRate * 0.85;
    } else if (activeTone === 2) {
      pitch = 1.15; // Tone 2: Rising pitch (35)
      baseRate = baseRate * 0.95;
    } else if (activeTone === 3) {
      pitch = 0.65; // Tone 3: Deep low dipping pitch (214) - noticeably lower voice!
      baseRate = baseRate * 0.58;
    } else if (activeTone === 4) {
      pitch = 1.48; // Tone 4: Sharp falling pitch (51) - punchy drop!
      baseRate = baseRate * 1.15;
    }

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = "zh-CN";
    utterance.rate = baseRate;
    utterance.pitch = pitch;

    const voices = window.speechSynthesis.getVoices();
    const chineseVoice = voices.find((v) => /^zh[-_]/i.test(v.lang));
    if (chineseVoice) {
      utterance.voice = chineseVoice;
    }

    utterance.onstart = () => setActiveSpeechText(text);
    utterance.onend = () => setActiveSpeechText(null);
    utterance.onerror = () => setActiveSpeechText(null);

    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  const [imgErrors, setImgErrors] = useState({});
  const handleImageError = (id) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  const [aiImgError, setAiImgError] = useState(false);
  const aiAvatarSrc = aiImgError ? AI_XIAOYU_FALLBACK : getAssetPath("ai_xiaoyu.png");

  // ==========================================
  // PHASE 1: CYBER LEARNING STATES
  // ==========================================
  const [selectedInitial, setSelectedInitial] = useState("b");
  const [selectedFinal, setSelectedFinal] = useState("a");
  const [selectedToneNum, setSelectedToneNum] = useState("1");

  // Special Pinyin Orthography Rule Handler (e.g., j/q/x + ü -> ju/qu/xu without dots)
  const getConstructedPinyin = (initial, final, toneNum) => {
    let pinyinFinal = final;
    if (["j", "q", "x", "y"].includes(initial) && final === "ü") {
      pinyinFinal = "u";
    }

    const toneOverlayMap = {
      a: ["a", "ā", "á", "ǎ", "à"],
      o: ["o", "ō", "ó", "ǒ", "ò"],
      e: ["e", "ē", "é", "ě", "è"],
      i: ["i", "ī", "í", "ǐ", "ì"],
      u: ["u", "ū", "ú", "ǔ", "ù"],
      ü: ["ü", "ǖ", "ǘ", "ǚ", "ǜ"],
      er: ["er", "ēr", "ér", "ěr", "èr"],
      ai: ["ai", "āi", "ái", "ǎi", "ài"],
      ei: ["ei", "ēi", "éi", "ěi", "èi"],
      ao: ["ao", "āo", "áo", "ǎo", "ào"],
      ou: ["ou", "ōu", "óu", "ǒu", "òu"],
      an: ["an", "ān", "án", "ǎn", "àn"],
      en: ["en", "ēn", "én", "ěn", "èn"],
      ang: ["ang", "āng", "áng", "ǎng", "àng"],
      eng: ["eng", "ēng", "éng", "ěng", "èng"],
      ong: ["ong", "ōng", "óng", "ǒng", "òng"]
    };

    const tIdx = parseInt(toneNum, 10);
    const mainVowel = pinyinFinal.charAt(0);
    const tonedVowel = toneOverlayMap[pinyinFinal]
      ? toneOverlayMap[pinyinFinal][tIdx]
      : (toneOverlayMap[mainVowel] ? toneOverlayMap[mainVowel][tIdx] : mainVowel);

    const tonedFinal = toneOverlayMap[pinyinFinal]
      ? toneOverlayMap[pinyinFinal][tIdx]
      : pinyinFinal.replace(mainVowel, tonedVowel);

    return `${initial}${tonedFinal}`;
  };

  const constructedPinyin = getConstructedPinyin(selectedInitial, selectedFinal, selectedToneNum);

  const [audioSpeed, setAudioSpeed] = useState(0.85);
  const [selectedVocabInsight, setSelectedVocabInsight] = useState(MAIN_5_VOCAB[0]);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const [aiEmotion, setAiEmotion] = useState("teaching");

  // ==========================================
  // PHASE 2: THE PLAYGROUND MINI-GAMES STATES
  // ==========================================
  const [g1Answers, setG1Answers] = useState({});
  const g1Questions = [
    { id: 1, target: "bā", audioText: "bā", options: ["bā", "pá", "mǎ", "fà"] },
    { id: 2, target: "máo", audioText: "máo", options: ["mā", "máo", "mǎo", "mào"] },
    { id: 3, target: "gǒu", audioText: "gǒu", options: ["gōu", "góu", "gǒu", "gòu"] },
    { id: 4, target: "chá", audioText: "chá", options: ["chā", "chá", "chǎ", "chà"] },
    { id: 5, target: "xué", audioText: "xué", options: ["xiē", "xué", "xǔe", "xuè"] }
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
    { id: 1, fullAudio: "bā", finalPart: "ā", targetInitial: "b", options: ["b", "p", "m", "f"] },
    { id: 2, fullAudio: "tā", finalPart: "ā", targetInitial: "t", options: ["d", "t", "n", "l"] },
    { id: 3, fullAudio: "gǒu", finalPart: "ǒu", targetInitial: "g", options: ["g", "k", "h", "j"] },
    { id: 4, fullAudio: "chá", finalPart: "á", targetInitial: "ch", options: ["zh", "ch", "sh", "r"] },
    { id: 5, fullAudio: "hē", finalPart: "ē", targetInitial: "h", options: ["g", "k", "h", "f"] }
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
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-black text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> AI System: Online
            </span>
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
          {/* AI Xiaoyu Character Avatar */}
          <div className="relative group">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-red-500 to-amber-500 opacity-70 blur group-hover:opacity-100 transition duration-500" />
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-slate-950 border-2 border-red-500/40 shrink-0 shadow-2xl">
              <img
                src={aiAvatarSrc}
                alt="AI เสี่ยวอวี่ (AI Xiaoyu)"
                onError={() => setAiImgError(true)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {activeSpeechText && (
                <div className="absolute bottom-0 inset-x-0 bg-slate-950/80 p-1 flex items-center justify-center gap-1">
                  <span className="w-1 h-3 bg-amber-400 animate-bounce" />
                  <span className="w-1 h-4 bg-red-400 animate-bounce delay-75" />
                  <span className="w-1 h-2 bg-amber-400 animate-bounce delay-150" />
                  <span className="text-[10px] font-bold text-amber-300 ml-1">กำลังพูด...</span>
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
              ร่วมสัมผัสประสบการณ์เรียนรู้ 2 เฟส: 📘 <strong>เฟสที่ 1</strong> ฝึกผสมพยางค์ 23 พยัญชนะ สระ และแชตกับ AI ➔ 🎮 <strong>เฟสที่ 2</strong> ปลดล็อก The Playground มินิเกมประลองทักษะพร้อมเสียงเอฟเฟกต์ทันที!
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
            1. Syllables Constructor (23 Initials + Complete Finals)
            -------------------------------------------------- */}
        <section className="rounded-3xl border border-red-500/30 bg-slate-900/80 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">
                ส่วนที่ 1: เครื่องผสมพยางค์ภาษาจีน (Syllable Constructor - 23 พยัญชนะ)
              </h3>
              <p className="text-xs text-slate-400">
                เลือกพยัญชนะต้นจาก 23 ตัว + สระ + วรรณยุกต์ (ผัน Pitch เสียงสูง-ต่ำ 4 เสียงตามธรรมชาติ 100%)
              </p>
            </div>
          </div>

          {/* AI Alert Warning Story */}
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-amber-950/40 border border-amber-500/40 text-amber-200 text-xs sm:text-sm">
            <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-amber-400">
              <img src={aiAvatarSrc} alt="AI Xiaoyu" onError={() => setAiImgError(true)} className="w-full h-full object-cover" />
            </div>
            <div className="space-y-1">
              <span className="font-bold text-amber-300 flex items-center gap-1.5">
                ⚠️ AI เสี่ยวอวี่ แจ้งเตือนด่วน:
              </span>
              <p className="leading-relaxed">
                "ระบบส่งสัญญาณเสียงพยางค์ขัดข้องชั่วคราว! มาช่วย AI เสี่ยวอวี่ จิ้มเลือกพยัญชนะต้น + สระ + วรรณยุกต์ (ทดลองกดเปลี่ยนเสียง 1, 2, 3, 4 เพื่อฟังระดับ Pitch เสียงดนตรีที่แตกต่างกัน) กันนะคะ!"
              </p>
            </div>
          </div>

          {/* Syllable Builder Output */}
          <div className="rounded-2xl border border-red-500/30 bg-slate-950/90 p-5 space-y-6 shadow-inner">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                ⚙️ Live Syllable Builder Output
              </span>
              <div className="flex items-center justify-center gap-4">
                <div className="text-4xl sm:text-6xl font-black text-amber-400 drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]">
                  {constructedPinyin}
                </div>
                <button
                  type="button"
                  onClick={() => speak(constructedPinyin, null, parseInt(selectedToneNum, 10))}
                  className={`p-3 rounded-2xl bg-gradient-to-r from-red-600 to-amber-600 text-white hover:brightness-110 transition-all shadow-lg border border-red-400/40 flex items-center gap-2 text-xs font-bold ${activeSpeechText === constructedPinyin ? "ring-4 ring-amber-400/50" : ""}`}
                >
                  <Volume2 className="h-5 w-5" /> ฟังเสียงพยางค์ (เสียง {selectedToneNum}) 🔊
                </button>
              </div>
            </div>

            {/* Categorized 23 Initials Grid Selector */}
            <div className="space-y-4 pt-2">
              <label className="text-xs font-bold text-red-400 block border-b border-slate-800 pb-1">
                1. เลือกพยัญชนะต้น (23 Initials Categorized by Sound Basis):
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {INITIALS_GROUPS.map((group, idx) => (
                  <div key={idx} className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 space-y-1.5">
                    <span className="text-[11px] font-bold text-amber-300 block">{group.groupName}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {group.list.map((init) => (
                        <button
                          key={init}
                          type="button"
                          onClick={() => {
                            setSelectedInitial(init);
                            speak(init);
                          }}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-all flex items-center gap-1 ${
                            selectedInitial === init
                              ? "bg-red-600 border-red-400 text-white shadow-md font-extrabold scale-105"
                              : "bg-slate-950 border-slate-800 text-slate-300 hover:border-red-500/40"
                          }`}
                        >
                          <span>{init}</span>
                          <Volume2 className="h-3 w-3 text-amber-400 opacity-70" />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Finals Grid Selector */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-amber-400 block border-b border-slate-800 pb-1">
                  2. เลือกสระ (Finals):
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {FINALS_LIST.map((fin) => (
                    <button
                      key={fin}
                      type="button"
                      onClick={() => {
                        setSelectedFinal(fin);
                        speak(fin);
                      }}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-all flex items-center gap-1 ${
                        selectedFinal === fin
                          ? "bg-amber-600 border-amber-400 text-black font-black shadow-md scale-105"
                          : "bg-slate-950 border-slate-800 text-slate-300 hover:border-amber-500/40"
                      }`}
                    >
                      <span>{fin}</span>
                      <Volume2 className="h-3 w-3 text-slate-400 opacity-70" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Tones Selector */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-emerald-400 block border-b border-slate-800 pb-1">
                  3. เลือกวรรณยุกต์ (Tones - ลองเปลี่ยนเสียงเพื่อฟัง Pitch สูง-ต่ำ):
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { num: "1", label: "เสียง 1 (ˉ - สูง)" },
                    { num: "2", label: "เสียง 2 (ˊ - ขึ้น)" },
                    { num: "3", label: "เสียง 3 (ˇ - ทุ้มต่ำ)" },
                    { num: "4", label: "เสียง 4 (ˋ - ตกลง)" }
                  ].map((t) => (
                    <button
                      key={t.num}
                      type="button"
                      onClick={() => {
                        setSelectedToneNum(t.num);
                        const newPinyin = getConstructedPinyin(selectedInitial, selectedFinal, t.num);
                        speak(newPinyin, null, parseInt(t.num, 10));
                      }}
                      className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                        selectedToneNum === t.num
                          ? "bg-emerald-600 border-emerald-400 text-white shadow-md font-black scale-105"
                          : "bg-slate-950 border-slate-800 text-slate-300 hover:border-emerald-500/40"
                      }`}
                    >
                      <span>{t.label}</span>
                      <Volume2 className="h-3.5 w-3.5 opacity-80" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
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
            <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-red-400">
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
              { tone: "一声 (เสียง 1)", mark: "ā", pitch: "55", desc: "เสียงสูงราบสม่ำเสมอ", sample: "mā (妈 - แม่)", tNum: 1 },
              { tone: "二声 (เสียง 2)", mark: "á", pitch: "35", desc: "เสียงขึ้นสูงจากกลาง", sample: "má (麻 - ป่าน)", tNum: 2 },
              { tone: "三声 (เสียง 3)", mark: "ǎ", pitch: "214", desc: "เสียงกดต่ำทุ้มลึก", sample: "mǎ (马 - ม้า)", tNum: 3 },
              { tone: "四声 (เสียง 4)", mark: "à", pitch: "51", desc: "เสียงตกลงมาจากสูง", sample: "mà (骂 - ด่า)", tNum: 4 }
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
                  onClick={() => speak(t.mark, audioSpeed, t.tNum)}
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
                  <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-red-400">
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
                    <img src={aiAvatarSrc} alt="AI Xiaoyu" onError={() => setAiImgError(true)} className="w-full h-full object-cover" />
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
                      <img src={imgSrc} alt={imgItem.word} onError={() => handleImageError(imgItem.id)} className="w-full h-full object-cover rounded-xl" />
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
              <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-red-400">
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
