import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { UNIT_PAGE_COMPONENTS } from "./units/index.jsx";

const UNITS = [
  {
    id: 1,
    title: "汉语发音与汉字书写基础",
    subtitle: "Pronunciation & Characters",
    desc: "学习拼音、声调、笔画和笔顺，为中文发音与写字打好基础。",
    color: "#E23D28",
    vocab: [
      { char: "拼音", pinyin: "pīn yīn", en: "Pinyin" },
      { char: "声母", pinyin: "shēng mǔ", en: "Initials" },
      { char: "韵母", pinyin: "yùn mǔ", en: "Finals" },
      { char: "声调", pinyin: "shēng diào", en: "Tones" },
      { char: "汉字", pinyin: "hàn zì", en: "Chinese characters" },
      { char: "笔画", pinyin: "bǐ huà", en: "Strokes" },
      { char: "笔顺", pinyin: "bǐ shùn", en: "Stroke order" },
      { char: "横", pinyin: "héng", en: "Horizontal stroke" },
    ],
  },
  {
    id: 2,
    title: "你好",
    subtitle: "Hello",
    desc: "学习问候、道别和礼貌表达，能自然地开始一段中文对话。",
    color: "#D4A853",
    vocab: [
      { char: "你好", pinyin: "nǐ hǎo", en: "Hello" },
      { char: "您好", pinyin: "nín hǎo", en: "Hello, polite" },
      { char: "早上好", pinyin: "zǎo shang hǎo", en: "Good morning" },
      { char: "晚上好", pinyin: "wǎn shang hǎo", en: "Good evening" },
      { char: "再见", pinyin: "zài jiàn", en: "Goodbye" },
      { char: "谢谢", pinyin: "xiè xie", en: "Thank you" },
      { char: "对不起", pinyin: "duì bu qǐ", en: "Sorry" },
      { char: "没关系", pinyin: "méi guān xi", en: "It's okay" },
    ],
  },
  {
    id: 3,
    title: "你家有几口人",
    subtitle: "Family Members",
    desc: "学习询问家里有几个人，并介绍家庭成员。",
    color: "#E8726C",
    vocab: [
      { char: "家", pinyin: "jiā", en: "Home / family" },
      { char: "人", pinyin: "rén", en: "Person" },
      { char: "几口人", pinyin: "jǐ kǒu rén", en: "How many family members" },
      { char: "爸爸", pinyin: "bà ba", en: "Father" },
      { char: "妈妈", pinyin: "mā ma", en: "Mother" },
      { char: "哥哥", pinyin: "gē ge", en: "Older brother" },
      { char: "姐姐", pinyin: "jiě jie", en: "Older sister" },
      { char: "弟弟", pinyin: "dì di", en: "Younger brother" },
      { char: "妹妹", pinyin: "mèi mei", en: "Younger sister" },
    ],
  },
  {
    id: 4,
    title: "现在几点了",
    subtitle: "Time",
    desc: "学习时间表达，能询问和回答现在几点。",
    color: "#5BA8C8",
    vocab: [
      { char: "现在", pinyin: "xiàn zài", en: "Now" },
      { char: "几点", pinyin: "jǐ diǎn", en: "What time" },
      { char: "点", pinyin: "diǎn", en: "O'clock" },
      { char: "分", pinyin: "fēn", en: "Minute" },
      { char: "半", pinyin: "bàn", en: "Half" },
      { char: "上午", pinyin: "shàng wǔ", en: "Morning" },
      { char: "下午", pinyin: "xià wǔ", en: "Afternoon" },
      { char: "晚上", pinyin: "wǎn shang", en: "Evening" },
    ],
  },
  {
    id: 5,
    title: "中国有几个季节",
    subtitle: "Seasons in China",
    desc: "学习中国的四季、天气和冷热点表达。",
    color: "#E89B3F",
    vocab: [
      { char: "中国", pinyin: "zhōng guó", en: "China" },
      { char: "季节", pinyin: "jì jié", en: "Season" },
      { char: "春天", pinyin: "chūn tiān", en: "Spring" },
      { char: "夏天", pinyin: "xià tiān", en: "Summer" },
      { char: "秋天", pinyin: "qiū tiān", en: "Autumn" },
      { char: "冬天", pinyin: "dōng tiān", en: "Winter" },
      { char: "天气", pinyin: "tiān qì", en: "Weather" },
      { char: "热", pinyin: "rè", en: "Hot" },
      { char: "冷", pinyin: "lěng", en: "Cold" },
    ],
  },
  {
    id: 6,
    title: "洗手间在哪里",
    subtitle: "Where Is the Restroom",
    desc: "学习问路和方位词，能询问洗手间在哪里。",
    color: "#7B8EC2",
    vocab: [
      { char: "洗手间", pinyin: "xǐ shǒu jiān", en: "Restroom" },
      { char: "在", pinyin: "zài", en: "At / in" },
      { char: "哪里", pinyin: "nǎ lǐ", en: "Where" },
      { char: "这儿", pinyin: "zhè er", en: "Here" },
      { char: "那儿", pinyin: "nà er", en: "There" },
      { char: "左边", pinyin: "zuǒ biān", en: "Left side" },
      { char: "右边", pinyin: "yòu biān", en: "Right side" },
      { char: "前面", pinyin: "qián miàn", en: "In front" },
      { char: "后面", pinyin: "hòu miàn", en: "Behind" },
    ],
  },
];

const UNIT_COUNT = UNITS.length;
const REVIEW_INDEX = UNIT_COUNT + 1;
const FINAL_INDEX = UNIT_COUNT + 2;
const TOTAL_VOCAB = UNITS.reduce((sum, unit) => sum + unit.vocab.length, 0);
const SUBUNIT_IDS = {
  1: ["1.1", "1.2", "1.3"],
  2: ["2.1", "2.2", "2.3"],
  3: ["3.1", "3.2", "3.3", "3.4"],
  4: ["4.1", "4.2", "4.3"],
  5: ["5.1", "5.2", "5.3"],
  6: ["6.1", "6.2", "6.3"],
};

function parseRoute(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return { view: "home", unitId: null, subUnitId: null, scrollToUnits: false };
  if (path === "/units") return { view: "home", unitId: null, subUnitId: null, scrollToUnits: true };

  const unitMatch = path.match(/^\/units\/(\d+)(?:\/(\d+\.\d+))?$/);
  if (unitMatch) {
    const unitId = Number(unitMatch[1]);
    const subUnitId = unitMatch[2] ?? null;
    const subUnits = SUBUNIT_IDS[unitId] ?? [];
    if (UNITS.some((unit) => unit.id === unitId) && (!subUnitId || subUnits.includes(subUnitId))) {
      return { view: "unit", unitId, subUnitId, scrollToUnits: false };
    }
  }

  const simpleRoutes = new Set(["about", "review", "final", "practice", "dictionary", "dashboard", "ranking", "profile", "achievements", "settings"]);
  const simpleView = path.slice(1);
  if (simpleRoutes.has(simpleView)) return { view: simpleView, unitId: null, subUnitId: null, scrollToUnits: false };

  return { view: "home", unitId: null, subUnitId: null, scrollToUnits: false };
}

const UNIT_THAI = {
  1: {
    title: "พื้นฐานการออกเสียงภาษาจีนและการเขียนอักษรจีน",
    subtitle: "Pronunciation & Characters",
    desc: "ฝึกพินอิน เสียงวรรณยุกต์ เส้นขีด และลำดับการเขียนอักษรจีน",
  },
  2: {
    title: "สวัสดีครับ / ค่ะ",
    subtitle: "Hello",
    desc: "ฝึกคำทักทาย การบอกลา และประโยคสุภาพที่ใช้เริ่มบทสนทนา",
  },
  3: {
    title: "บ้านคุณมีกี่คน",
    subtitle: "Family Members",
    desc: "ฝึกถามจำนวนคนในบ้าน และแนะนำสมาชิกครอบครัว",
  },
  4: {
    title: "ตอนนี้กี่โมงแล้ว",
    subtitle: "Time",
    desc: "ฝึกถามและตอบเวลาเป็นภาษาจีน",
  },
  5: {
    title: "ประเทศจีนมีกี่ฤดู",
    subtitle: "Seasons in China",
    desc: "เรียนคำศัพท์เกี่ยวกับประเทศจีน ฤดูกาล และสภาพอากาศ",
  },
  6: {
    title: "ห้องน้ำอยู่ที่ไหน",
    subtitle: "Where Is the Restroom",
    desc: "ฝึกถามทางและคำบอกตำแหน่งพื้นฐาน",
  },
};

const THAI_MEANINGS = {
  拼音: "พินอิน",
  声母: "พยัญชนะต้น",
  韵母: "สระ / เสียงท้าย",
  声调: "วรรณยุกต์",
  汉字: "อักษรจีน",
  笔画: "เส้นขีด",
  笔顺: "ลำดับการเขียน",
  横: "เส้นขีดแนวนอน",
  你好: "สวัสดี",
  您好: "สวัสดีแบบสุภาพ",
  晚上好: "สวัสดีตอนเย็น",
  谢谢: "ขอบคุณ",
  再见: "ลาก่อน",
  对不起: "ขอโทษ",
  没关系: "ไม่เป็นไร",
  早上好: "อรุณสวัสดิ์",
  家: "บ้าน / ครอบครัว",
  人: "คน",
  几口人: "กี่คนในครอบครัว",
  爸爸: "พ่อ",
  妈妈: "แม่",
  哥哥: "พี่ชาย",
  姐姐: "พี่สาว",
  弟弟: "น้องชาย",
  妹妹: "น้องสาว",
  现在: "ตอนนี้",
  几点: "กี่โมง",
  点: "โมง",
  分: "นาที",
  半: "ครึ่ง",
  上午: "ตอนเช้า",
  下午: "ตอนบ่าย",
  晚上: "ตอนเย็น / กลางคืน",
  中国: "ประเทศจีน",
  季节: "ฤดูกาล",
  春天: "ฤดูใบไม้ผลิ",
  夏天: "ฤดูร้อน",
  秋天: "ฤดูใบไม้ร่วง",
  冬天: "ฤดูหนาว",
  天气: "อากาศ",
  热: "ร้อน",
  冷: "หนาว / เย็น",
  洗手间: "ห้องน้ำ",
  在: "อยู่ที่",
  哪里: "ที่ไหน",
  这儿: "ที่นี่",
  那儿: "ที่นั่น",
  左边: "ด้านซ้าย",
  右边: "ด้านขวา",
  前面: "ข้างหน้า",
  后面: "ข้างหลัง",
  想: "อยาก",
  吃: "กิน",
  喝: "ดื่ม",
  什么: "อะไร",
  米饭: "ข้าวสวย",
  面条: "บะหมี่",
  饺子: "เกี๊ยว",
  水: "น้ำ",
  茶: "ชา",
  这个: "อันนี้",
  卖: "ขาย",
  怎么卖: "ขายอย่างไร / ราคาเท่าไหร่",
  多少钱: "ราคาเท่าไหร่",
  块: "หยวน / หน่วยเงิน",
  便宜: "ถูก",
  贵: "แพง",
  买: "ซื้อ",
  一个: "หนึ่งอัน",
  爱好: "งานอดิเรก",
  喜欢: "ชอบ",
  唱歌: "ร้องเพลง",
  跳舞: "เต้น",
  看书: "อ่านหนังสือ",
  运动: "ออกกำลังกาย / กีฬา",
  打球: "เล่นกีฬาเกี่ยวกับลูกบอล",
  听音乐: "ฟังเพลง",
  画画: "วาดรูป",
};

const CREDIT_GROUPS = [
  {
    group: "กลุ่มที่ 1",
    unit: "Unit 1",
    topic: "พื้นฐานการออกเสียงภาษาจีนและการเขียนอักษรจีน",
    responsibility: "ดูแลเนื้อหาเสียงพินอิน วรรณยุกต์ เส้นขีด และพื้นฐานการเขียนอักษรจีน",
    members: [
      "พงศ์เทพ ลุงหย่า (อุ้ม)",
      "ภัทรดนัย แก้วจัน (พี)",
      "เสกสรรณ์ ชายกวินภพ (แอด)",
    ],
  },
  {
    group: "กลุ่มที่ 2",
    unit: "Unit 2",
    topic: "สวัสดีครับ / ค่ะ",
    responsibility: "ดูแลคำทักทาย การบอกลา ประโยคสุภาพ และบทสนทนาเริ่มต้น",
    members: [
      "วีรภัทร สมนะ (น้ำ)",
      "วีราพงศ์ ธรรมใจ (ปอน)",
      "พสิษฐ์ ประวรรณ (ซี)",
    ],
  },
  {
    group: "กลุ่มที่ 3",
    unit: "Unit 3",
    topic: "บ้านคุณมีกี่คน",
    responsibility: "ดูแลคำศัพท์ครอบครัว การถามจำนวนคนในบ้าน และการแนะนำสมาชิกครอบครัว",
    members: [
      "ณัฐฐ์ณนน โพธิ์อัมพล (ณนน)",
      "อัมรินทร์ ทองคำ (เอม)",
      "ศุภกิจ กิติทรัพย์ooo (คิว)",
      "อมรา อิศระภักดี (นิว)",
    ],
  },
  {
    group: "กลุ่มที่ 4",
    unit: "Unit 4",
    topic: "ตอนนี้กี่โมงแล้ว",
    responsibility: "ดูแลเนื้อหาเวลา การอ่านเวลา แบบฝึกหัดนาฬิกา และกิจกรรมตอบคำถาม",
    members: [
      "ศุภกร เปรมมะโน (โก้)",
      "พิสิษฐ์พงษ์ บุญเรือง (อาร์ม)",
      "เพชรระพีพัฒน์ นันตรัตน์ (เพชร)",
    ],
  },
  {
    group: "กลุ่มที่ 5",
    unit: "Unit 5",
    topic: "ประเทศจีนมีกี่ฤดู",
    responsibility: "ดูแลคำศัพท์ฤดูกาล สภาพอากาศ และกิจกรรมจับคู่ฤดูกาลของประเทศจีน",
    members: [
      "จตุพล หัวนา (ปาล์ม)",
      "นภดล ชัยยา (หนึ่ง)",
      "ทยากร อินตานอน (เคเบิ้ล)",
    ],
  },
  {
    group: "กลุ่มที่ 6",
    unit: "Unit 6",
    topic: "ห้องน้ำอยู่ที่ไหน",
    responsibility: "ดูแลการถามทาง คำบอกตำแหน่ง และสถานการณ์หาห้องน้ำในชีวิตประจำวัน",
    members: [
      "กฤษณะ พร้มโยธา (ต้า)",
      "สุดาแก้ว พญา (ฟ้าใส)",
      "อรชุมา จอต๊ะ (พิม)",
    ],
  },
];

const TEXT = {
  zh: {
    homeLabel: "返回首页",
    completed: "完成",
    switchToThai: "เปลี่ยนเป็นภาษาไทย",
    switchToChinese: "切换到中文",
    lightMode: "切换到浅色模式",
    darkMode: "切换到深色模式",
    badge: `中文学习平台 · UNITS 1-${UNIT_COUNT}`,
    heroTop: "开启你的",
    heroAccent: "中文",
    heroBottom: "学习之旅",
    heroBody: "从发音、问候、家庭、时间、季节到问路，六个单元带你循序渐进掌握中文核心表达。",
    start: "开始学习",
    heroStats: `${TOTAL_VOCAB} 个核心词汇 · ${UNIT_COUNT} 个互动测验`,
    curriculum: "CURRICULUM",
    unitsTitle: `${UNIT_COUNT} 个学习单元`,
    unitsDesc: "从发音与汉字基础到问候、家庭、时间、季节和问路表达，每一步都为你精心设计。点击任意单元开始学习。",
    backUnits: "返回全部单元",
    learnVocab: "学习词汇",
    quiz: "测验",
    tapFlip: "点击翻转",
    tapBack: "点击翻回",
    meaningLabel: "ENGLISH",
    question: "问题",
    score: "得分",
    chooseTranslation: "选择正确的英文翻译",
    next: "下一题",
    viewResult: "查看结果",
    great: "太棒了！",
    keepGoing: "继续加油！",
    accuracy: "正确率",
    completeUnit: "完成单元",
    unitComplete: (unitId, percent) => `单元 ${unitId} 完成！正确率 ${percent}%`,
    statUnits: "学习单元",
    statVocab: "核心词汇",
    statQuiz: "互动测验",
    statSpeech: "发音练习",
    footer: `中文学习平台 · Units 1-${UNIT_COUNT} · Web Speech API 发音`,
    playAudio: "播放发音",
    reviewTitle: "综合复习",
    reviewSubtitle: "Review",
    reviewDesc: "快速浏览所有核心词汇，适合测验前复习。",
    finalTitle: "最终挑战",
    finalSubtitle: "Final Challenge",
    finalDesc: "混合所有单元的题目，测试你的中文词汇掌握度。",
    openReview: "开始复习",
    finalStart: "开始挑战",
    boardKicker: "LEARNING BOARD",
    boardTitle: "选择你的学习卡片",
    boardDesc: `${UNIT_COUNT} 个单元、一次综合复习、一次最终挑战，按顺序完成中文学习路线。`,
    introNav: "Intro",
    unitsNav: "Units",
    aboutNav: "About",
    practiceNav: "Practice",
    dictionaryNav: "Dictionary",
    menu: "Menu",
    reviewNav: "Review",
    finalNav: "Final",
    login: "登录",
    signUp: "注册",
    logout: "退出",
    dashboard: "Dashboard",
    ranking: "Ranking",
    profile: "Profile",
    level: "Lv.",
    exp: "EXP",
    streak: "Streak",
    days: "days",
    rank: "Rank",
    guestName: "Guest Learner",
    loginTitle: "Welcome back",
    signupTitle: "Create learner profile",
    authDesc: "Use a mock profile for now. Real database login can be connected later.",
    nameLabel: "Name",
    emailLabel: "Email",
    passwordLabel: "Password",
    continue: "Continue",
    dashboardTitle: "学习仪表板",
    dashboardDesc: "查看你的学习进度、等级、连续学习和单元完成情况。",
    rankingTitle: "排行榜",
    rankingDesc: "模拟排名，用来测试未来的学习竞赛体验。",
    profileTitle: "个人资料",
    profileDesc: "学习者身份、等级、EXP 和成就摘要。",
    aboutTitle: "About HuaYun",
    aboutDesc: "เว็บไซต์สอนภาษาจีนแบบ interactive สำหรับฝึกคำศัพท์ พินอิน เสียงอ่าน แบบทดสอบ และการเรียนรู้ราย Unit",
    aboutProjectTitle: "เว็บไซต์นี้ทำอะไร",
    aboutProjectDesc: "HuaYun เป็นแพลตฟอร์มเรียนภาษาจีนที่จัดบทเรียนเป็น 6 Unit ตั้งแต่พื้นฐานการออกเสียง การทักทาย ครอบครัว เวลา ฤดูกาล ไปจนถึงการถามทาง พร้อมระบบสลับภาษาไทย/จีนและ Web Speech API สำหรับฟังเสียงอ่าน",
    aboutTeamTitle: "ผู้จัดทำและหน้าที่รับผิดชอบ",
    achievements: "Achievements",
    settings: "Settings",
    practiceTitle: "练习中心",
    practiceDesc: "把复习、最终挑战、听力和口语练习集中在一个地方。",
    dictionaryTitle: "词汇字典",
    dictionaryDesc: "搜索全部中文词汇、拼音、英文和泰文意思。",
    searchPlaceholder: "Search hanzi, pinyin, English or Thai",
    speakingPractice: "Speaking",
    listeningPractice: "Listening",
    flashcards: "Flashcards",
    achievementsTitle: "成就",
    achievementsDesc: "模拟徽章，用来展示完成度、连续学习和挑战状态。",
    settingsTitle: "设置",
    settingsDesc: "管理语言、主题、声音和学习进度。",
    creditsTitle: "Project Credits",
    creditsDesc: "ผู้จัดทำเว็บไซต์สอนภาษาจีน",
    sound: "Sound",
    resetProgress: "Reset progress",
    comingSoon: "Coming soon",
    completedUnits: "Completed Units",
    nextGoal: "Next Goal",
    nextGoalText: "Complete one more unit quiz",
    noAccountHint: "Log in to track level, EXP and ranking.",
    noAccountText: "Don't have an account?",
    haveAccountText: "Already have an account?",
    switchLogin: "Log in",
    switchSignup: "Sign up",
    passwordPlaceholder: "••••••••",
    emailPlaceholder: "learner@huayun.local",
    namePlaceholder: "Your character name",
    learnStartQuote: "华夏韵味，由浅入深",
    tagline: "Step into your Chinese learning journey",
  },
  th: {
    homeLabel: "กลับหน้าแรก",
    completed: "สำเร็จ",
    switchToThai: "เปลี่ยนเป็นภาษาไทย",
    switchToChinese: "切换到中文",
    lightMode: "เปลี่ยนเป็นโหมดสว่าง",
    darkMode: "เปลี่ยนเป็นโหมดมืด",
    badge: `แพลตฟอร์มเรียนภาษาจีน · UNITS 1-${UNIT_COUNT}`,
    heroTop: "เริ่มต้นเส้นทาง",
    heroAccent: "ภาษาจีน",
    heroBottom: "ของคุณ",
    heroBody: "เรียนจากพื้นฐานเสียงและตัวอักษรจีน ไปจนถึงการทักทาย ครอบครัว เวลา ฤดูกาล และการถามทาง",
    start: "เริ่มเรียน",
    heroStats: `คำศัพท์หลัก ${TOTAL_VOCAB} คำ · แบบทดสอบ ${UNIT_COUNT} ชุด`,
    curriculum: "หลักสูตร",
    unitsTitle: `${UNIT_COUNT} บทเรียน`,
    unitsDesc: "เรียงตามหัวข้อใหม่ตั้งแต่การออกเสียงและการเขียน ไปจนถึงบทสนทนาใช้จริงในชีวิตประจำวัน",
    backUnits: "กลับไปหน้าบทเรียน",
    learnVocab: "เรียนคำศัพท์",
    quiz: "แบบทดสอบ",
    tapFlip: "แตะเพื่อพลิก",
    tapBack: "แตะเพื่อกลับ",
    meaningLabel: "ภาษาไทย",
    question: "ข้อ",
    score: "คะแนน",
    chooseTranslation: "เลือกคำแปลภาษาไทยที่ถูกต้อง",
    next: "ข้อต่อไป",
    viewResult: "ดูผลลัพธ์",
    great: "ยอดเยี่ยม!",
    keepGoing: "ฝึกต่ออีกนิด!",
    accuracy: "ความถูกต้อง",
    completeUnit: "จบบทเรียน",
    unitComplete: (unitId, percent) => `บทที่ ${unitId} สำเร็จ! ความถูกต้อง ${percent}%`,
    statUnits: "บทเรียน",
    statVocab: "คำศัพท์หลัก",
    statQuiz: "แบบทดสอบ",
    statSpeech: "ฝึกออกเสียง",
    footer: `แพลตฟอร์มเรียนภาษาจีน · Units 1-${UNIT_COUNT} · Web Speech API`,
    playAudio: "เล่นเสียงอ่าน",
    reviewTitle: "ทบทวนรวม",
    reviewSubtitle: "Review",
    reviewDesc: "ดูคำศัพท์หลักทั้งหมดแบบเร็ว เหมาะสำหรับทบทวนก่อนทำแบบทดสอบ",
    finalTitle: "ด่านท้าทายสุดท้าย",
    finalSubtitle: "Final Challenge",
    finalDesc: "รวมคำถามจากทุกบท เพื่อเช็กว่าจำคำศัพท์ภาษาจีนได้แค่ไหน",
    openReview: "เริ่มทบทวน",
    finalStart: "เริ่มท้าทาย",
    boardKicker: "LEARNING BOARD",
    boardTitle: "เลือกการ์ดบทเรียน",
    boardDesc: `${UNIT_COUNT} บทเรียนตามลำดับใหม่ พร้อมทบทวนรวมและด่านท้าทายสุดท้าย`,
    introNav: "Intro",
    unitsNav: "Units",
    aboutNav: "About",
    practiceNav: "Practice",
    dictionaryNav: "Dictionary",
    menu: "Menu",
    reviewNav: "Review",
    finalNav: "Final",
    login: "Login",
    signUp: "Sign up",
    logout: "ออก",
    dashboard: "Dashboard",
    ranking: "Ranking",
    profile: "Profile",
    level: "Lv.",
    exp: "EXP",
    streak: "Streak",
    days: "วัน",
    rank: "Rank",
    guestName: "Guest Learner",
    loginTitle: "ยินดีต้อนรับกลับ",
    signupTitle: "สร้างโปรไฟล์ผู้เรียน",
    authDesc: "ตอนนี้เป็น mock profile ก่อน ระบบ login จริงค่อยต่อ database ทีหลังได้",
    nameLabel: "ชื่อ",
    emailLabel: "อีเมล",
    passwordLabel: "รหัสผ่าน",
    continue: "ดำเนินการต่อ",
    dashboardTitle: "แดชบอร์ดการเรียน",
    dashboardDesc: "ดูความคืบหน้า เลเวล EXP streak และบทเรียนที่ทำสำเร็จ",
    rankingTitle: "ตารางอันดับ",
    rankingDesc: "อันดับจำลองสำหรับลองประสบการณ์แข่งขันการเรียนในอนาคต",
    profileTitle: "โปรไฟล์",
    profileDesc: "ข้อมูลผู้เรียน เลเวล EXP และสรุป achievement",
    aboutTitle: "เกี่ยวกับเว็บไซต์",
    aboutDesc: "เว็บไซต์สอนภาษาจีนแบบ interactive สำหรับฝึกคำศัพท์ พินอิน เสียงอ่าน แบบทดสอบ และการเรียนรู้ราย Unit",
    aboutProjectTitle: "เว็บไซต์นี้ทำอะไร",
    aboutProjectDesc: "HuaYun เป็นแพลตฟอร์มเรียนภาษาจีนที่จัดบทเรียนเป็น 6 Unit ตั้งแต่พื้นฐานการออกเสียง การทักทาย ครอบครัว เวลา ฤดูกาล ไปจนถึงการถามทาง พร้อมระบบสลับภาษาไทย/จีนและ Web Speech API สำหรับฟังเสียงอ่าน",
    aboutTeamTitle: "ผู้จัดทำและหน้าที่รับผิดชอบ",
    achievements: "Achievements",
    settings: "Settings",
    practiceTitle: "ศูนย์ฝึกฝน",
    practiceDesc: "รวมทบทวน ด่านสุดท้าย ฟัง และพูดไว้ในที่เดียว",
    dictionaryTitle: "คลังคำศัพท์",
    dictionaryDesc: "ค้นหาคำศัพท์จีน พินอิน อังกฤษ และไทยทั้งหมด",
    searchPlaceholder: "ค้นหา hanzi, pinyin, อังกฤษ หรือไทย",
    speakingPractice: "ฝึกพูด",
    listeningPractice: "ฝึกฟัง",
    flashcards: "Flashcards",
    achievementsTitle: "Achievements",
    achievementsDesc: "badge จำลองสำหรับแสดงบทที่สำเร็จ streak และ challenge",
    settingsTitle: "Settings",
    settingsDesc: "จัดการภาษา ธีม เสียง และความคืบหน้าการเรียน",
    creditsTitle: "เครดิตผู้จัดทำ",
    creditsDesc: "รายชื่อสมาชิกประจำ Unit นี้",
    sound: "เสียง",
    resetProgress: "รีเซ็ต progress",
    comingSoon: "เร็ว ๆ นี้",
    completedUnits: "บทที่สำเร็จ",
    nextGoal: "เป้าหมายถัดไป",
    nextGoalText: "ทำ quiz ให้ผ่านอีก 1 บท",
    noAccountHint: "Login เพื่อเก็บ level, EXP และ ranking",
    noAccountText: "ยังไม่มีบัญชีใช่ไหม?",
    haveAccountText: "มีบัญชีผู้ใช้งานแล้ว?",
    switchLogin: "เข้าสู่ระบบ",
    switchSignup: "สมัครสมาชิก",
    passwordPlaceholder: "••••••••",
    emailPlaceholder: "learner@huayun.local",
    namePlaceholder: "ชื่อตัวละครของคุณ",
    learnStartQuote: "ร้อยเรียงทำนองภาษาจีน จากง่ายไปยาก",
    tagline: "ก้าวแรกสู่การฝึกฝนภาษาจีนอย่างมีระดับ",
  },
};

const MOCK_RANKINGS = [
  { name: "Mali", level: 9, exp: 2460, streak: 14 },
  { name: "Chen", level: 8, exp: 2210, streak: 11 },
  { name: "Narin", level: 7, exp: 1980, streak: 9 },
  { name: "Anya", level: 6, exp: 1710, streak: 8 },
  { name: "HuaYun Guest", level: 5, exp: 1360, streak: 6 },
];

const CARD_ART = {
  1: { className: "art-greeting", icon: "fa-pen-nib", chars: ["拼", "字"], label: "PINYIN" },
  2: { className: "art-numbers", icon: "fa-comments", chars: ["你", "好"], label: "HELLO" },
  3: { className: "art-family", icon: "fa-people-roof", chars: ["家"], label: "FAMILY" },
  4: { className: "art-time", icon: "fa-clock", chars: ["点"], label: "TIME" },
  5: { className: "art-colors", icon: "fa-cloud-sun", chars: ["春", "冬"], label: "SEASON" },
  6: { className: "art-phrases", icon: "fa-location-dot", chars: ["哪"], label: "WHERE" },
  review: { className: "art-review", icon: "fa-layer-group", chars: ["习"], label: "REVIEW" },
  final: { className: "art-final", icon: "fa-trophy", chars: ["龙"], label: "FINAL" },
};

function getAllVocab() {
  return UNITS.flatMap((unit) => unit.vocab);
}

function getFinalUnit(language) {
  return {
    id: "final",
    title: TEXT[language].finalTitle,
    subtitle: TEXT[language].finalSubtitle,
    desc: TEXT[language].finalDesc,
    color: "#E23D28",
    vocab: getAllVocab(),
  };
}

function getUnitCopy(unit, language) {
  if (language === "th") return UNIT_THAI[unit.id] ?? unit;
  return unit;
}

function getMeaning(item, language) {
  return language === "th" ? THAI_MEANINGS[item.char] ?? item.en : item.en;
}

function getLearnerStats(progress) {
  const completed = Object.values(progress).filter(Boolean).length;
  const exp = 420 + completed * 180;
  const level = Math.max(1, Math.floor(exp / 500) + 1);
  const currentLevelExp = exp % 500;
  const expPercent = Math.min(100, Math.round((currentLevelExp / 500) * 100));
  const streak = Math.max(1, 3 + completed);
  const rank = Math.max(1, 18 - completed * 2);

  return { completed, exp, level, currentLevelExp, expPercent, streak, rank };
}

function makeCharTexture(char, color, size = 256) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, size, size);
  ctx.font = `900 ${size * 0.6}px "Noto Serif SC", serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = color;
  ctx.shadowBlur = 25;
  ctx.fillStyle = color;
  ctx.fillText(char, size / 2, size / 2);
  ctx.shadowBlur = 0;
  ctx.fillText(char, size / 2, size / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function makeParticleTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);

  gradient.addColorStop(0, "rgba(212,168,83,1)");
  gradient.addColorStop(0.2, "rgba(226,61,40,0.6)");
  gradient.addColorStop(1, "rgba(226,61,40,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);

  return new THREE.CanvasTexture(canvas);
}

function ThreeBackdrop() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return undefined;

    let frameId = 0;
    let disposed = false;
    const container = containerRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    const clock = new THREE.Clock();
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const meshes = [];
    const disposables = [];

    camera.position.z = 30;
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const onMouseMove = (event) => {
      mouse.tx = (event.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = -(event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const setupScene = async () => {
      if (document.fonts?.ready) await document.fonts.ready;
      if (disposed) return;

      const chars = ["中", "华", "文", "学", "好", "人", "大", "天", "心", "爱", "美", "龙", "风", "月", "山", "水", "道", "德", "仁", "义"];
      const colors = ["#E23D28", "#D4A853", "#E23D28", "#D4A853", "#c94043"];

      chars.forEach((char, index) => {
        const texture = makeCharTexture(char, colors[index % colors.length]);
        const material = new THREE.MeshBasicMaterial({
          map: texture,
          transparent: true,
          opacity: 0.12 + Math.random() * 0.13,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const geometry = new THREE.PlaneGeometry(3, 3);
        const mesh = new THREE.Mesh(geometry, material);

        mesh.position.set((Math.random() - 0.5) * 55, (Math.random() - 0.5) * 45, (Math.random() - 0.5) * 20 - 5);
        mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * 0.5 * Math.PI);
        mesh.userData = {
          fs: 0.3 + Math.random() * 0.5,
          fa: 0.5 + Math.random() * 1.5,
          rx: (Math.random() - 0.5) * 0.005,
          ry: (Math.random() - 0.5) * 0.008,
          iy: mesh.position.y,
          ph: Math.random() * Math.PI * 2,
        };

        scene.add(mesh);
        meshes.push(mesh);
        disposables.push(texture, material, geometry);
      });

      const particleCount = 160;
      const particleGeometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);

      for (let index = 0; index < particleCount; index += 1) {
        positions[index * 3] = (Math.random() - 0.5) * 65;
        positions[index * 3 + 1] = (Math.random() - 0.5) * 55;
        positions[index * 3 + 2] = (Math.random() - 0.5) * 30 - 5;
      }

      particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const particleTexture = makeParticleTexture();
      const particleMaterial = new THREE.PointsMaterial({
        map: particleTexture,
        transparent: true,
        opacity: 0.55,
        size: 0.8,
        sizeAttenuation: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const particles = new THREE.Points(particleGeometry, particleMaterial);

      scene.add(particles);
      disposables.push(particleGeometry, particleMaterial, particleTexture);

      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();

        mouse.x += (mouse.tx - mouse.x) * 0.05;
        mouse.y += (mouse.ty - mouse.y) * 0.05;
        camera.position.x = mouse.x * 3;
        camera.position.y = mouse.y * 2;
        camera.lookAt(0, 0, 0);

        meshes.forEach((mesh) => {
          const data = mesh.userData;
          mesh.position.y = data.iy + Math.sin(elapsed * data.fs + data.ph) * data.fa;
          mesh.rotation.x += data.rx;
          mesh.rotation.y += data.ry;
        });

        const particlePositions = particleGeometry.attributes.position.array;
        for (let index = 0; index < particleCount; index += 1) {
          particlePositions[index * 3 + 1] += Math.sin(elapsed * 0.5 + index) * 0.003;
          particlePositions[index * 3] += Math.cos(elapsed * 0.3 + index * 0.5) * 0.002;
        }
        particleGeometry.attributes.position.needsUpdate = true;
        particles.rotation.y = elapsed * 0.02;
        renderer.render(scene, camera);
      };

      animate();
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", onResize);
    setupScene();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      disposables.forEach((item) => item.dispose?.());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={containerRef} className="three-container" aria-hidden="true" />;
}

function speakChinese(text) {
  if (!window.speechSynthesis) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = 0.7;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function shuffle(items) {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }
  return next;
}

function Toast({ message, visible, onClose }) {
  useEffect(() => {
    if (!visible) return undefined;
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div className="fixed right-6 top-6 z-50 toast-enter">
      <div className="flex items-center gap-3 rounded-xl border border-gold/30 px-5 py-3 toast-panel">
        <i className="fas fa-check-circle text-green-400" aria-hidden="true" />
        <span className="text-sm font-medium">{message}</span>
      </div>
    </div>
  );
}

function Navbar({
  currentView,
  progress,
  learner,
  stats,
  onHome,
  onUnits,
  onAbout,
  onPractice,
  onDictionary,
  onDashboard,
  onRanking,
  onProfile,
  onAchievements,
  onSettings,
  onLogin,
  onSignup,
  onLogout,
  theme,
  onToggleTheme,
  language,
  onToggleLanguage,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const done = Object.values(progress).filter(Boolean).length;
  const percent = Math.round((done / UNITS.length) * 100);
  const text = TEXT[language];

  const openRoute = (action) => {
    setMenuOpen(false);
    setProfileOpen(false);
    action();
  };

  const isActive = (views) => views.includes(currentView);
  const moreActive = isActive(["ranking", "dashboard", "profile", "achievements", "settings", "review", "final"]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const dropdownMarkup = menuOpen && (
    <div className="more-dropdown animate-fade-in">
      {/* Mobile View Profile Header */}
      <div className="mobile-only w-full mb-3">
        {learner ? (
          <div className="mobile-nav-profile-card w-full">
            <div className="flex items-center gap-3 mb-3">
              <span className="profile-chip flex h-9 w-9 items-center justify-center rounded-full bg-vermillion text-parchment font-bold">
                {learner.name.slice(0, 1).toUpperCase()}
              </span>
              <div>
                <strong className="block text-sm font-bold text-fg leading-tight">{learner.name}</strong>
                <span className="block text-[10px] text-muted">{text.level} {stats.level} ({stats.exp} {text.exp})</span>
              </div>
            </div>
            <div className="mobile-nav-profile-stats">
              <div className="flex items-center justify-between text-[10px] mb-1">
                <span className="text-muted">Progress</span>
                <span className="text-gold font-bold">{percent}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <span className="progress-fill block h-full rounded-full" style={{ width: `${percent}%` }} />
              </div>
            </div>
          </div>
        ) : (
          <div className="mobile-nav-auth-banner w-full">
            <span className="block text-[10px] font-bold text-gold tracking-wider mb-1">JOIN HUAYUN</span>
            <p className="text-xs text-muted mb-3 leading-relaxed">{text.noAccountHint}</p>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => openRoute(onLogin)} className="mobile-nav-card-btn"><i className="fas fa-right-to-bracket" /> {text.login}</button>
              <button onClick={() => openRoute(onSignup)} className="mobile-nav-card-btn active"><i className="fas fa-user-plus" /> {text.signUp}</button>
            </div>
          </div>
        )}
      </div>

      <div className="dropdown-section">
        <span className="dropdown-section-title">Learn</span>
        <div className="dropdown-section-grid">
          <button className={`mobile-only ${isActive(["home"]) ? "active" : ""}`} onClick={() => openRoute(onHome)}><i className="fas fa-house" /> {text.introNav}</button>
          <button className={`mobile-only ${isActive(["unit"]) ? "active" : ""}`} onClick={() => openRoute(onUnits)}><i className="fas fa-table-cells-large" /> {text.unitsNav}</button>
          <button className={isActive(["about"]) ? "active" : ""} onClick={() => openRoute(onAbout)}><i className="fas fa-circle-info" /> {text.aboutNav}</button>
          <button className={isActive(["ranking"]) ? "active" : ""} onClick={() => openRoute(onRanking)}><i className="fas fa-ranking-star" /> {text.ranking}</button>
          {learner && <button className={isActive(["dashboard"]) ? "active" : ""} onClick={() => openRoute(onDashboard)}><i className="fas fa-chart-line" /> {text.dashboard}</button>}
        </div>
      </div>

      <div className="dropdown-section">
        <span className="dropdown-section-title">Practice</span>
        <div className="dropdown-section-grid">
          <button className={`mobile-only ${isActive(["practice"]) ? "active" : ""}`} onClick={() => openRoute(onPractice)}><i className="fas fa-dumbbell" /> {text.practiceNav}</button>
          <button className={`mobile-only ${isActive(["dictionary"]) ? "active" : ""}`} onClick={() => openRoute(onDictionary)}><i className="fas fa-book" /> {text.dictionaryNav}</button>
          <button className={isActive(["review"]) ? "active" : ""} onClick={() => openRoute(onPractice)}><i className="fas fa-layer-group" /> {text.reviewNav}</button>
          <button className={isActive(["final"]) ? "active" : ""} onClick={() => openRoute(onPractice)}><i className="fas fa-trophy" /> {text.finalNav}</button>
        </div>
      </div>

      <div className="dropdown-section">
        <span className="dropdown-section-title">System</span>
        <div className="dropdown-section-grid">
          {learner && <button className={isActive(["profile"]) ? "active" : ""} onClick={() => openRoute(onProfile)}><i className="fas fa-user" /> {text.profile}</button>}
          {learner && <button className={isActive(["achievements"]) ? "active" : ""} onClick={() => openRoute(onAchievements)}><i className="fas fa-medal" /> {text.achievements}</button>}
          <button className={isActive(["settings"]) ? "active" : ""} onClick={() => openRoute(onSettings)}><i className="fas fa-gear" /> {text.settings}</button>
          {learner ? (
            <button className="logout-btn" onClick={() => openRoute(onLogout)}><i className="fas fa-right-from-bracket" /> {text.logout}</button>
          ) : (
            <>
              <button className="desktop-only" onClick={() => openRoute(onLogin)}><i className="fas fa-right-to-bracket" /> {text.login}</button>
              <button className="desktop-only" onClick={() => openRoute(onSignup)}><i className="fas fa-user-plus" /> {text.signUp}</button>
            </>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <nav className={`fixed left-0 top-0 z-40 w-full transition-all duration-500 ${scrolled ? "py-3 nav-solid" : "py-5"}`}>
      <div className="nav-inner">
        <div className="nav-left">
        <button onClick={onHome} className="nav-brand" aria-label={text.homeLabel}>
          <span className="nav-logo">华</span>
          <span className="text-left">
            <span className="block font-serif text-lg font-bold leading-tight">华韵</span>
            <span className="block text-xs tracking-widest text-muted">HUAYUN</span>
          </span>
        </button>

        <div className="main-nav-cluster" aria-label="Primary navigation">
          <button className={`nav-primary-item ${isActive(["home"]) ? "active" : ""}`} onClick={() => openRoute(onHome)}><i className="fas fa-house" aria-hidden="true" />{text.introNav}</button>
          <button className={`nav-primary-item ${isActive(["unit"]) ? "active" : ""}`} onClick={() => openRoute(onUnits)}><i className="fas fa-table-cells-large" aria-hidden="true" />{text.unitsNav}</button>
          <button className={`nav-primary-item ${isActive(["about"]) ? "active" : ""}`} onClick={() => openRoute(onAbout)}><i className="fas fa-circle-info" aria-hidden="true" />{text.aboutNav}</button>
          <button className={`nav-primary-item ${isActive(["practice", "review", "final"]) ? "active" : ""}`} onClick={() => openRoute(onPractice)}><i className="fas fa-dumbbell" aria-hidden="true" />{text.practiceNav}</button>
          <button className={`nav-primary-item ${isActive(["dictionary"]) ? "active" : ""}`} onClick={() => openRoute(onDictionary)}><i className="fas fa-book" aria-hidden="true" />{text.dictionaryNav}</button>
          
          {/* Desktop Menu Trigger - Aligned left inside the pill cluster */}
          <div className="more-menu-wrap desktop-only">
            <button className={`more-menu-trigger ${menuOpen || moreActive ? "active" : ""}`} onClick={() => { setMenuOpen((current) => !current); setProfileOpen(false); }} aria-expanded={menuOpen}>
              <i className={`fas ${menuOpen ? "fa-xmark" : "fa-ellipsis"}`} aria-hidden="true" />
              {text.menu}
            </button>
            {dropdownMarkup}
          </div>
        </div>
        </div>

        <div className="nav-right">
          {learner ? (
            <>
              <button className={`learner-pill ${isActive(["dashboard"]) ? "active" : ""}`} onClick={() => openRoute(onDashboard)}>
                <i className="fas fa-wand-magic-sparkles" aria-hidden="true" />
                <span>{text.level} {stats.level}</span>
                <span className="learner-exp-track">
                  <span style={{ width: `${stats.expPercent}%` }} />
                </span>
              </button>
              <button className={`rank-pill ${isActive(["ranking"]) ? "active" : ""}`} onClick={() => openRoute(onRanking)}>
                <i className="fas fa-ranking-star" aria-hidden="true" />
                #{stats.rank}
              </button>
              <div className="profile-menu-wrap navbar-profile-wrap">
                <button className={`profile-chip ${isActive(["profile", "achievements", "settings"]) ? "active" : ""}`} onClick={() => { setProfileOpen((current) => !current); setMenuOpen(false); }} aria-label={text.profile} aria-expanded={profileOpen}>
                  <span>{learner.name.slice(0, 1).toUpperCase()}</span>
                </button>
                {profileOpen && (
                  <div className="profile-dropdown">
                    <button className={isActive(["dashboard"]) ? "active" : ""} onClick={() => openRoute(onDashboard)}><i className="fas fa-chart-line" aria-hidden="true" />{text.dashboard}</button>
                    <button className={isActive(["profile"]) ? "active" : ""} onClick={() => openRoute(onProfile)}><i className="fas fa-user" aria-hidden="true" />{text.profile}</button>
                    <button className={isActive(["achievements"]) ? "active" : ""} onClick={() => openRoute(onAchievements)}><i className="fas fa-medal" aria-hidden="true" />{text.achievements}</button>
                    <button className={isActive(["settings"]) ? "active" : ""} onClick={() => openRoute(onSettings)}><i className="fas fa-gear" aria-hidden="true" />{text.settings}</button>
                    <button onClick={() => { setProfileOpen(false); onLogout(); }}><i className="fas fa-right-from-bracket" aria-hidden="true" />{text.logout}</button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="auth-actions">
              <button onClick={onLogin}><i className="fas fa-right-to-bracket" aria-hidden="true" />{text.login}</button>
              <button onClick={onSignup}><i className="fas fa-user-plus" aria-hidden="true" />{text.signUp}</button>
            </div>
          )}
          <span className="hidden h-9 w-9 items-center justify-center rounded-full bg-gold/15 text-sm font-bold text-gold sm:flex">{percent}%</span>
          <button
            onClick={onToggleLanguage}
            className="theme-toggle language-toggle"
            aria-label={language === "zh" ? text.switchToThai : text.switchToChinese}
            title={language === "zh" ? "ภาษาไทย" : "中文"}
          >
            <i className="fas fa-language" aria-hidden="true" />
            <span className="control-mini-label">{language === "zh" ? "TH" : "中"}</span>
          </button>
          <button
            onClick={onToggleTheme}
            className="theme-toggle"
            aria-label={theme === "dark" ? text.lightMode : text.darkMode}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            <i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`} aria-hidden="true" />
          </button>

          {/* Mobile Menu Trigger - Aligned to the far right on mobile viewports */}
          <div className="more-menu-wrap mobile-only">
            <button className={`more-menu-trigger ${menuOpen || moreActive ? "active" : ""}`} onClick={() => { setMenuOpen((current) => !current); setProfileOpen(false); }} aria-expanded={menuOpen}>
              <i className={`fas ${menuOpen ? "fa-xmark" : "fa-ellipsis"}`} aria-hidden="true" />
              {text.menu}
            </button>
            {dropdownMarkup}
          </div>
        </div>
      </div>
    </nav>
  );
}

function HeroSection({ onStart, language }) {
  const [visible, setVisible] = useState(false);
  const text = TEXT[language];

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="hero-wash" aria-hidden="true" />
      <div className="hero-watermark font-serif font-black" aria-hidden="true">
        学
      </div>
      <div className={`transition-all duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-vermillion/25 bg-vermillion/10 px-4 py-1.5 text-xs tracking-wider text-vermillion">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-vermillion" />
          {text.badge}
        </div>
      </div>
      <h1
        className={`hero-title mb-6 font-serif font-black leading-[1.1] transition-all delay-200 duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        {text.heroTop}
        <br />
        <span className="text-vermillion">{text.heroAccent}</span>
        {text.heroBottom}
      </h1>
      <p
        className={`mx-auto mb-10 max-w-lg text-base leading-relaxed text-muted transition-all delay-300 duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        {text.heroBody}
      </p>
      <div className={`flex flex-col items-center gap-4 transition-all delay-500 duration-1000 sm:flex-row ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
        <button onClick={onStart} className="group cursor-pointer rounded-xl bg-vermillion px-8 py-3.5 text-sm font-semibold tracking-wide text-parchment shadow-red transition-all duration-300 hover:scale-105 active:scale-95">
          {text.start} <i className="fas fa-arrow-down ml-2 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
        </button>
        <span className="hero-mini-stats">
          <i className="fas fa-font" aria-hidden="true" />
          {text.heroStats}
        </span>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float" aria-hidden="true">
        <div className="flex h-8 w-5 items-start justify-center rounded-full border-2 border-white/10 pt-1.5">
          <div className="h-2 w-1 rounded-full bg-muted" />
        </div>
      </div>
    </section>
  );
}

function LessonArt({ art }) {
  return (
    <div className={`lesson-art ${art.className}`} aria-hidden="true">
      <div className="lesson-art-orbit">
        <i className={`fas ${art.icon}`} />
      </div>
      <div className="lesson-art-chars">
        {art.chars.map((char) => (
          <span key={char}>{char}</span>
        ))}
      </div>
      <div className="lesson-art-label">{art.label}</div>
    </div>
  );
}

function BoardCard({ item, completed, language, onOpen }) {
  const text = TEXT[language];
  const isUnit = item.type === "unit";
  const unit = item.unit;
  const copy = isUnit ? getUnitCopy(unit, language) : item.copy;
  const art = CARD_ART[isUnit ? unit.id : item.type];
  const actionLabel = isUnit ? text.start : item.actionLabel;
  const color = isUnit ? unit.color : item.color;

  return (
    <button onClick={onOpen} className="board-card group" style={{ "--card-accent": color }}>
      <LessonArt art={art} />
      <div className="board-card-body">
        <div className="mb-2 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="board-card-kicker">{copy.subtitle}</p>
            <h3 className="board-card-title">{copy.title}</h3>
          </div>
          <span className="board-card-index">{isUnit ? unit.id : item.index}</span>
        </div>
        <p className="board-card-desc">{copy.desc}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <div className="board-card-vocab">
            {isUnit
              ? unit.vocab.slice(0, 3).map((entry) => <span key={entry.char}>{entry.char}</span>)
              : item.preview.map((entry) => <span key={entry}>{entry}</span>)}
          </div>
          {completed ? (
            <span className="board-complete">
              <i className="fas fa-check" aria-hidden="true" />
            </span>
          ) : (
            <span className="board-action">
              {actionLabel}
              <i className="fas fa-arrow-right" aria-hidden="true" />
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

function LearningBoard({ progress, language, onSelectUnit, onReview, onFinal }) {
  const text = TEXT[language];
  const [activeId, setActiveId] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  // ─── Shelf 1: บทเรียนหลัก ────────────────────────────────────────────
  const lessonBooks = useMemo(() => {
    const zhTitles = ["发音与写字", "你好", "有几口人", "现在几点", "季节天气", "洗手间"];
    const thTitles = ["สระพยัญชนะ", "คำทักทาย", "ครอบครัว", "วันและเวลา", "ฤดูกาล", "การถามทาง"];
    const illusKeys = ["greet", "numbers", "family", "time", "food", "travel"];

    return UNITS.map((unit, index) => {
      const copy = getUnitCopy(unit, language);
      const isDone = Boolean(progress[unit.id]);
      const items = [
        { label: "生词卡", th: "บัตรคำศัพท์", count: `${unit.vocab.length} คำ` },
        { label: "语法点", th: "จุดไวยากรณ์", count: "3-5 เรื่อง" },
        { label: "小测验", th: "แบบทดสอบท้ายบท", count: "แบบปรนัย" },
      ];
      return {
        type: "unit", id: unit.id, title: copy.title, subtitle: copy.subtitle,
        desc: copy.desc, color: unit.color, vocabCount: unit.vocab.length,
        progress: isDone ? 1 : 0, illus: illusKeys[index] || "greet", items,
        no: ["一","二","三","四","五","六"][index] || "一",
        onStart: () => onSelectUnit(unit.id),
        zhTitle: zhTitles[index] || "", thTitle: thTitles[index] || "",
      };
    });
  }, [progress, language, onSelectUnit]);

  // ─── Shelf 2: คลังเทคนิค ─────────────────────────────────────────────
  const tipsBooks = useMemo(() => [
    {
      type: "tips", id: "tips-memory", title: "记忆技巧", subtitle: "ทริกในการจำ",
      desc: language === "th"
        ? "เทคนิคการจำคำศัพท์จีนอย่างรวดเร็ว ด้วยการเชื่อมโยงรูปภาพ เสียง และความหมาย แบบที่สมองจำได้ตลอดกาล"
        : "通过图像联想、谐音记忆等方法，快速记住中文词汇。",
      color: "#5B7E6C",
      vocabCount: 15,
      progress: 0,
      illus: "memory",
      no: "技",
      zhTitle: "记忆法",
      thTitle: "ทริกจำ",
      items: [
        { label: "การจำด้วยภาพ", th: "Mnemonic Image", count: "10 เทคนิค" },
        { label: "เสียงพ้อง", th: "Phonetic Link", count: "5 เทคนิค" },
        { label: "การสร้างประโยค", th: "Sentence Building", count: "ฝึกด้วยตัวเอง" },
      ],
      onStart: () => alert("🧠 ทริกในการจำ — เร็วๆ นี้!"),
    },
    {
      type: "tips", id: "tips-pronunciation", title: "发音技巧", subtitle: "ทริกออกเสียง-พินิน",
      desc: language === "th"
        ? "เรียนรู้การออกเสียงพินิน 4 วรรณยุกต์ และเสียงพยัญชนะจีนที่ยุ่งยาก เช่น zh/ch/sh, x/q/j ด้วยวิธีเข้าใจง่าย"
        : "掌握四声声调和难发音声母，如zh/ch/sh、x/q/j等的发音技巧。",
      color: "#7A4E8B",
      vocabCount: 12,
      progress: 0,
      illus: "pronunciation",
      no: "音",
      zhTitle: "发音法",
      thTitle: "ทริกเสียง",
      items: [
        { label: "4 วรรณยุกต์", th: "Four Tones", count: "เสียง 1-4" },
        { label: "พยัญชนะยาก", th: "Tricky Initials", count: "zh/ch/sh/x/q/j" },
        { label: "ฝึกออกเสียง", th: "Pronunciation Practice", count: "TTS" },
      ],
      onStart: () => alert("🗣️ ทริกออกเสียง — เร็วๆ นี้!"),
    },
  ], [language]);

  // ─── Shelf 3: ห้องสอบ ────────────────────────────────────────────────
  const examBooks = useMemo(() => [
    {
      type: "review", id: "review", title: text.reviewTitle, subtitle: text.reviewSubtitle,
      desc: text.reviewDesc, color: "#7B8EC2", vocabCount: 20, progress: 0,
      illus: "review", no: "七", onStart: onReview, zhTitle: "词汇复习", thTitle: "ทบทวนรวม",
      items: [
        { label: "คลังคำศัพท์", th: "คำศัพท์ทั้งหมด", count: "50+ คำ" },
        { label: "ฝึกฟังและพูด", th: "ออกเสียงภาษาจีน", count: "TTS" },
      ],
    },
    {
      type: "final", id: "final", title: text.finalTitle, subtitle: text.finalSubtitle,
      desc: text.finalDesc, color: "#D4A853", vocabCount: 30, progress: 0,
      illus: "final", no: "八", onStart: onFinal, zhTitle: "最终挑战", thTitle: "ด่านสุดท้าย",
      items: [
        { label: "ด่านท้าทาย", th: "รวมแบบทดสอบทุกบท", count: "สุ่มคำถาม" },
      ],
    },
  ], [text, onReview, onFinal]);

  // ─── All chapters flat for activeChapter lookup ───────────────────────
  const allBooks = useMemo(
    () => [...lessonBooks, ...tipsBooks, ...examBooks],
    [lessonBooks, tipsBooks, examBooks]
  );
  const activeChapter = allBooks.find(b => b.id === activeId) || null;

  // ─── Illustration SVG renderer ────────────────────────────────────────
  const renderIllus = (key) => {
    switch (key) {
      case "greet": return (
        <svg viewBox="0 0 300 220" className="w-full max-w-[240px] text-fg select-none">
          <circle cx="150" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="4"/>
          <g stroke="currentColor" strokeWidth="4" strokeLinecap="round">
            <line x1="150" y1="26" x2="150" y2="10"/><line x1="182" y1="38" x2="194" y2="26"/><line x1="118" y1="38" x2="106" y2="26"/>
          </g>
          <path d="M90 210 C90 160 110 140 130 140 C150 140 150 165 140 180 L100 210 Z" fill="var(--jade)"/>
          <circle cx="128" cy="128" r="16" fill="var(--jade)"/>
          <path d="M210 210 C210 160 190 138 172 140 C158 142 158 168 168 182 L200 210 Z" fill="var(--seal)"/>
          <circle cx="176" cy="126" r="16" fill="var(--seal)"/>
        </svg>
      );
      case "numbers": return (
        <svg viewBox="0 0 300 220" className="w-full max-w-[240px] text-fg select-none">
          <rect x="30" y="150" width="240" height="8" rx="2" fill="currentColor"/>
          <g stroke="currentColor" strokeWidth="4"><line x1="60" y1="60" x2="60" y2="150"/><line x1="120" y1="60" x2="120" y2="150"/><line x1="180" y1="60" x2="180" y2="150"/><line x1="240" y1="60" x2="240" y2="150"/></g>
          <circle cx="60" cy="80" r="14" fill="var(--brass)"/><circle cx="120" cy="95" r="14" fill="var(--jade)"/><circle cx="180" cy="75" r="14" fill="var(--seal)"/><circle cx="240" cy="100" r="14" fill="currentColor"/>
        </svg>
      );
      case "family": return (
        <svg viewBox="0 0 300 220" className="w-full max-w-[240px] text-fg select-none">
          <path d="M150 30 L230 90 L210 90 L210 190 L90 190 L90 90 L70 90 Z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round"/>
          <circle cx="120" cy="140" r="16" fill="var(--jade)"/><rect x="105" y="156" width="30" height="34" fill="var(--jade)"/>
          <circle cx="160" cy="132" r="20" fill="var(--seal)"/><rect x="141" y="152" width="38" height="38" fill="var(--seal)"/>
          <circle cx="195" cy="150" r="11" fill="var(--brass)"/><rect x="185" y="161" width="20" height="24" fill="var(--brass)"/>
        </svg>
      );
      case "time": return (
        <svg viewBox="0 0 300 220" className="w-full max-w-[240px] text-fg select-none">
          <circle cx="150" cy="110" r="70" fill="none" stroke="currentColor" strokeWidth="5"/>
          <line x1="150" y1="110" x2="150" y2="70" stroke="var(--seal)" strokeWidth="5" strokeLinecap="round"/>
          <line x1="150" y1="110" x2="190" y2="120" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
          <circle cx="150" cy="110" r="6" fill="currentColor"/>
        </svg>
      );
      case "food": return (
        <svg viewBox="0 0 300 220" className="w-full max-w-[240px] text-fg select-none">
          <path d="M70 120 C70 160 105 185 150 185 C195 185 230 160 230 120 Z" fill="var(--paper-2)" stroke="currentColor" strokeWidth="4"/>
          <ellipse cx="150" cy="120" rx="80" ry="16" fill="none" stroke="currentColor" strokeWidth="4"/>
          <path d="M120 118 Q130 100 120 90" fill="none" stroke="var(--brass)" strokeWidth="5" strokeLinecap="round"/>
          <path d="M150 118 Q160 96 150 84" fill="none" stroke="var(--brass)" strokeWidth="5" strokeLinecap="round"/>
          <path d="M180 118 Q190 100 180 90" fill="none" stroke="var(--brass)" strokeWidth="5" strokeLinecap="round"/>
        </svg>
      );
      case "travel": return (
        <svg viewBox="0 0 300 220" className="w-full max-w-[240px] text-fg select-none">
          <rect x="70" y="30" width="160" height="160" rx="10" fill="none" stroke="currentColor" strokeWidth="4"/>
          <circle cx="150" cy="110" r="50" fill="none" stroke="currentColor" strokeWidth="3"/>
          <path d="M150 70 L160 110 L150 120 L140 110 Z" fill="var(--seal)"/>
          <path d="M150 120 L160 110 L150 150 L140 110 Z" fill="var(--jade)"/>
          <circle cx="150" cy="110" r="5" fill="currentColor"/>
          <text x="145" y="60" className="zh fill-current" fontSize="12" fontWeight="bold">北</text>
          <text x="145" y="170" className="zh fill-current" fontSize="12" fontWeight="bold">南</text>
        </svg>
      );
      case "memory": return (
        <svg viewBox="0 0 300 220" className="w-full max-w-[240px] text-fg select-none">
          <circle cx="150" cy="100" r="65" fill="none" stroke="currentColor" strokeWidth="4"/>
          <path d="M150 35 C150 35 120 60 120 95 C120 115 135 130 150 130 C165 130 180 115 180 95 C180 60 150 35 150 35Z" fill="var(--jade)" opacity="0.6"/>
          <path d="M110 70 C90 80 85 110 100 125 C110 135 130 138 150 130" fill="none" stroke="var(--brass)" strokeWidth="4"/>
          <path d="M190 70 C210 80 215 110 200 125 C190 135 170 138 150 130" fill="none" stroke="var(--seal)" strokeWidth="4"/>
          <circle cx="150" cy="155" r="8" fill="currentColor"/>
          <rect x="146" y="163" width="8" height="20" rx="2" fill="currentColor"/>
          <text x="135" y="98" className="zh fill-current" fontSize="18" fontWeight="black">记</text>
        </svg>
      );
      case "pronunciation": return (
        <svg viewBox="0 0 300 220" className="w-full max-w-[240px] text-fg select-none">
          <path d="M120 50 C120 50 100 80 100 110 C100 140 120 160 150 160 C180 160 200 140 200 110 C200 80 180 50 180 50" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
          <rect x="135" y="48" width="30" height="65" rx="15" fill="var(--seal)" opacity="0.8"/>
          <path d="M80 115 C80 155 115 180 150 180 C185 180 220 155 220 115" fill="none" stroke="var(--brass)" strokeWidth="5" strokeLinecap="round"/>
          <line x1="150" y1="180" x2="150" y2="200" stroke="currentColor" strokeWidth="4"/>
          <line x1="130" y1="200" x2="170" y2="200" stroke="currentColor" strokeWidth="4"/>
          <text x="58" y="85" className="fill-current" fontSize="11" fontWeight="bold" fill="var(--jade)">1</text>
          <text x="68" y="68" className="fill-current" fontSize="11" fontWeight="bold" fill="var(--jade)">2</text>
          <text x="56" y="70" className="fill-current" fontSize="11" fontWeight="bold" fill="var(--brass)">3</text>
          <text x="56" y="88" className="fill-current" fontSize="11" fontWeight="bold" fill="var(--seal)">4</text>
        </svg>
      );
      case "review": return (
        <svg viewBox="0 0 300 220" className="w-full max-w-[240px] text-fg select-none">
          <rect x="60" y="140" width="180" height="30" rx="4" fill="var(--jade)" stroke="currentColor" strokeWidth="4"/>
          <rect x="80" y="100" width="150" height="30" rx="4" fill="var(--brass)" stroke="currentColor" strokeWidth="4"/>
          <rect x="70" y="60" width="160" height="30" rx="4" fill="var(--seal)" stroke="currentColor" strokeWidth="4"/>
        </svg>
      );
      case "final": return (
        <svg viewBox="0 0 300 220" className="w-full max-w-[240px] text-fg select-none">
          <path d="M100 60 L200 60 L180 140 C180 160 120 160 120 140 Z" fill="var(--gold)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round"/>
          <path d="M120 160 L180 160 L190 190 L110 190 Z" fill="currentColor" stroke="currentColor" strokeWidth="4"/>
          <path d="M150 85 L153 95 L163 95 L155 101 L158 111 L150 105 L142 111 L145 101 L137 95 L147 95 Z" fill="var(--paper)"/>
        </svg>
      );
      default: return null;
    }
  };

  // ─── Book selection handler ───────────────────────────────────────────
  const selectBook = (id) => {
    if (activeId === id) {
      setIsOpen(false);
      setTimeout(() => setActiveId(null), 300);
      return;
    }
    if (isOpen) {
      setIsOpen(false);
      setTimeout(() => { setActiveId(id); setTimeout(() => setIsOpen(true), 50); }, 350);
    } else {
      setActiveId(id);
      setTimeout(() => setIsOpen(true), 50);
    }
  };

  // ─── Shared book spine renderer ───────────────────────────────────────
  const renderSpine = (c, orderLabel, isFirst = false) => {
    const isActive = activeId === c.id;
    const widthPx = 88 + (c.vocabCount || 10) * 1.6;
    const heightPx = 260 + Math.floor(Math.random() * 0 + (c.vocabCount > 15 ? 25 : 0));
    const hasStarted = c.progress > 0 && c.progress < 1;

    return (
      <div
        key={c.id}
        onClick={() => selectBook(c.id)}
        style={{ 
          width: `${widthPx}px`, 
          height: `${heightPx}px`, 
          backgroundColor: c.color 
        }}
        className={`spine relative rounded-t-sm rounded-b-[2px] flex flex-col items-center justify-between py-4 shadow-xl transition-all duration-300 cursor-pointer ${isActive ? "active" : ""}`}
      >
        {hasStarted && <div className="bookmark absolute -top-5 right-3 w-4 h-11 bg-[var(--seal)] rounded-b-sm shadow-md" />}

        {isFirst && (
          <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap flex flex-col items-center gap-0.5 animate-bounce">
            <span className="bg-[var(--seal)] text-parchment text-[9px] font-black px-2 py-0.5 rounded-full tracking-wide shadow-md">เริ่มที่นี่!</span>
            <svg width="8" height="6" viewBox="0 0 8 6" className="text-[var(--seal)] fill-current"><path d="M4 6L0 0h8z"/></svg>
          </div>
        )}

        {/* Order badge */}
        <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm border-2 border-white/40 flex items-center justify-center shadow-md">
          <span className="text-white font-black text-sm leading-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.6)]">{orderLabel}</span>
        </div>

        {/* Vertical Chinese title */}
        <span className="vertical zh text-2xl font-black text-white leading-tight tracking-wider my-auto py-2 select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
          {c.zhTitle}
        </span>

        {/* Thai subtitle horizontal */}
        <span className="text-[12px] text-white font-black text-center px-2 pb-1.5 leading-tight tracking-wide select-none drop-shadow-[0_2px_2px_rgba(0,0,0,0.95)]">
          {c.thTitle}
        </span>

        {/* Progress dot */}
        <div
          className="w-5 h-5 rounded-full flex items-center justify-center border-2 shadow-sm"
          style={{
            borderColor: c.progress >= 1 ? "var(--paper)" : "rgba(255,255,255,0.45)",
            background: c.progress >= 1 ? "var(--paper)" : "transparent",
          }}
        >
          {c.progress >= 1 && <span className="text-[7px] text-slate-900 zh font-black">已</span>}
        </div>
      </div>
    );
  };

  // ─── Shared shelf plank renderer ─────────────────────────────────────
  const renderPlank = () => (
    <div className="relative">
      <div className="shelf-plank h-7 rounded-sm -mt-1 mx-2 md:mx-4" />
      <div className="flex justify-between px-4 md:px-8 -mt-2">
        <div className="w-4 h-6 bg-black/60 rounded-b-sm" />
        <div className="w-4 h-6 bg-black/60 rounded-b-sm" />
      </div>
    </div>
  );

  return (
    <section className="board-screen">
      <div className="board-shell mx-auto max-w-6xl px-6 pb-20 pt-8 relative z-10 flex flex-col w-full">

        {/* Library Header */}
        <div className="text-center mb-10">
          <p className="brush text-2xl text-[var(--seal)] mb-1 rotate-[-1deg] inline-block">图书馆</p>
          <h1 className="font-serif text-3xl font-black text-fg tracking-wide mb-3">
            {language === "th" ? "ห้องสมุดการเรียนรู้" : "学习图书馆"}
          </h1>
          <p className="text-sm text-muted max-w-md mx-auto">
            {language === "th"
              ? "เลือกหมวดที่ต้องการ แต่ละชั้นวางคือหมวดหมู่ต่างกัน — เริ่มจากชั้นบนสุดก่อนเลยครับ!"
              : "每层书架代表不同的学习模块，从上往下依次进阶。"}
          </p>
        </div>

        {/* ── ชั้น 1: ตำราเรียนหลัก ──────────────────── */}
        <div className="mb-2">
          <div className="flex items-center gap-3 px-4 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[var(--seal)]/20 border border-[var(--seal)]/30 flex items-center justify-center">
              <span className="text-[var(--seal)] text-sm">📚</span>
            </div>
            <div>
              <p className="text-xs text-[var(--seal)] font-black tracking-widest uppercase">ชั้น 1</p>
              <p className="text-base font-bold text-fg leading-tight">ตำราเรียนหลัก · 教科书</p>
            </div>
            <div className="flex-1 h-px bg-white/8 ml-2" />
            <span className="text-[10px] text-muted bg-white/5 px-2 py-0.5 rounded-full border border-white/10">เรียงตามลำดับ 1 → 6</span>
          </div>
          <div className="relative select-none w-full">
            <div className="shelf-row flex items-end gap-3 md:gap-4 justify-start md:justify-center px-4 overflow-x-auto pb-6 pt-12">
              {lessonBooks.map((c, i) => renderSpine(c, i + 1, i === 0))}
            </div>
            {renderPlank()}
          </div>
        </div>

        {/* ── ชั้น 2: คลังเทคนิค ──────────────────────── */}
        <div className="mt-8 mb-2">
          <div className="flex items-center gap-3 px-4 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#5B7E6C]/20 border border-[#5B7E6C]/30 flex items-center justify-center">
              <span className="text-sm">💡</span>
            </div>
            <div>
              <p className="text-xs text-[#5B7E6C] font-black tracking-widest uppercase">ชั้น 2</p>
              <p className="text-base font-bold text-fg leading-tight">คลังเทคนิค · 技巧手册</p>
            </div>
            <div className="flex-1 h-px bg-white/8 ml-2" />
            <span className="text-[10px] text-muted bg-white/5 px-2 py-0.5 rounded-full border border-white/10">อ่านร่วมกับตำราได้เลย</span>
          </div>
          <div className="relative select-none w-full">
            <div className="shelf-row flex items-end gap-3 md:gap-4 justify-start md:justify-center px-4 overflow-x-auto pb-6 pt-12">
              {tipsBooks.map((c) => renderSpine(c, c.no))}
            </div>
            {renderPlank()}
          </div>
        </div>

        {/* ── ชั้น 3: ห้องสอบ ─────────────────────────── */}
        <div className="mt-8 mb-2">
          <div className="flex items-center gap-3 px-4 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#D4A853]/20 border border-[#D4A853]/30 flex items-center justify-center">
              <span className="text-sm">🏆</span>
            </div>
            <div>
              <p className="text-xs text-[#D4A853] font-black tracking-widest uppercase">ชั้น 3</p>
              <p className="text-base font-bold text-fg leading-tight">ห้องสอบ · 考试专区</p>
            </div>
            <div className="flex-1 h-px bg-white/8 ml-2" />
            <span className="text-[10px] text-muted bg-white/5 px-2 py-0.5 rounded-full border border-white/10">เรียนจบบทก่อนแล้วค่อยมาที่นี่</span>
          </div>
          <div className="relative select-none w-full">
            <div className="shelf-row flex items-end gap-3 md:gap-4 justify-start md:justify-center px-4 overflow-x-auto pb-6 pt-12">
              {examBooks.map((c) => renderSpine(c, c.no))}
            </div>
            {renderPlank()}
          </div>
        </div>

        {/* ── Book Detail Modal ───────────────────────────── */}
        <div
          className={`book-modal-backdrop ${isOpen ? "open" : ""}`}
          onClick={(e) => { if (e.target === e.currentTarget) { setIsOpen(false); setTimeout(() => setActiveId(null), 300); } }}
        >
          {activeChapter && (
            <div className="book-modal">
              <button
                className="book-modal-close"
                onClick={() => { setIsOpen(false); setTimeout(() => setActiveId(null), 300); }}
                aria-label="ปิด"
              >✕</button>

              <div className="book-stage">
                <div className="pages grid grid-cols-1 md:grid-cols-2 rounded-xl overflow-hidden shadow-2xl bg-card border border-gold/15" style={{ minHeight: "420px" }}>
                  <div className="page-illus bg-white/[0.03] flex items-center justify-center p-8 border-r border-white/5">
                    <div className="w-full flex items-center justify-center">
                      {renderIllus(activeChapter.illus)}
                    </div>
                  </div>
                  <div className="page-seam absolute top-0 bottom-0 left-1/2 w-6 -ml-3 hidden md:block pointer-events-none" />
                  <div className="page-content p-8 flex flex-col justify-center">
                    <span className="text-xs text-muted mb-1">第{activeChapter.no}课 · CHAPTER</span>
                    <h3 className="zh text-3xl font-black text-fg mb-1">{activeChapter.title}</h3>
                    <p className="text-sm text-vermillion font-medium tracking-wide mb-5">{activeChapter.subtitle}</p>
                    <p className="text-xs text-muted leading-relaxed mb-5 bg-white/[0.02] border border-white/5 p-3 rounded-lg">
                      {activeChapter.desc}
                    </p>
                    <div className="space-y-3 mb-7">
                      {activeChapter.items.map((it, idx) => (
                        <div key={idx} className="flex items-center justify-between border-b border-white/5 pb-2">
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded bg-white/5 flex items-center justify-center zh text-xs font-black text-gold">{idx + 1}</span>
                            <div>
                              <p className="text-xs font-bold text-fg">{it.label}</p>
                              <p className="text-[10px] text-muted">{it.th}</p>
                            </div>
                          </div>
                          <span className="text-[10px] text-muted/80 bg-white/5 px-2 py-0.5 rounded border border-white/5">{it.count}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={activeChapter.onStart}
                        className="cursor-pointer bg-vermillion text-parchment px-6 py-3 rounded-xl text-xs font-bold hover:scale-105 active:scale-95 transition-all shadow-md shadow-vermillion/25 flex items-center gap-2"
                      >
                        <i className="fas fa-book-open" /> {activeChapter.progress > 0 ? "เรียนต่อ" : "เริ่มเรียน"}
                      </button>
                      <button
                        onClick={() => { setIsOpen(false); setTimeout(() => setActiveId(null), 300); }}
                        className="cursor-pointer bg-white/5 text-muted hover:text-fg hover:bg-white/10 px-5 py-3 rounded-xl text-xs font-bold transition-all"
                      >
                        ปิดปก
                      </button>
                    </div>
                  </div>
                  <div
                    className={`cover flex flex-col items-center justify-center gap-2 text-center ${isOpen ? "pointer-events-none" : ""}`}
                    style={{ background: activeChapter.color, display: activeId !== null ? "flex" : "none" }}
                  >
                    <span className="zh text-5xl font-black text-parchment drop-shadow-md select-none">{activeChapter.title}</span>
                    <span className="text-xs tracking-widest text-parchment/70 font-semibold select-none">第{activeChapter.no}课 · {activeChapter.subtitle}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}




function UnitCard({ unit, completed, onClick, language }) {
  const text = TEXT[language];
  const copy = getUnitCopy(unit, language);

  return (
    <button onClick={() => onClick(unit.id)} className="unit-card group w-full cursor-pointer rounded-2xl p-6 text-left">
      <div className="mb-5 flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl font-serif text-xl font-black" style={{ background: `${unit.color}20`, color: unit.color }}>
          {unit.id}
        </span>
        {completed && (
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-500/15">
            <i className="fas fa-check text-xs text-green-400" aria-hidden="true" />
          </span>
        )}
      </div>
      <h3 className="mb-1 font-serif text-xl font-bold">{copy.title}</h3>
      <p className="mb-3 text-xs tracking-wider" style={{ color: unit.color }}>
        {copy.subtitle.toUpperCase()}
      </p>
      <p className="mb-5 text-sm leading-relaxed text-muted">{copy.desc}</p>
      <div className="mb-4 flex flex-wrap gap-2">
        {unit.vocab.slice(0, 4).map((item) => (
          <span key={item.char} className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-serif text-xs">
            {item.char}
          </span>
        ))}
        {unit.vocab.length > 4 && <span className="rounded-lg px-2.5 py-1 text-xs text-muted">+{unit.vocab.length - 4}</span>}
      </div>
      <span className="flex items-center gap-2 text-xs font-medium transition-all group-hover:gap-3" style={{ color: unit.color }}>
        {text.start} <i className="fas fa-arrow-right text-[10px]" aria-hidden="true" />
      </span>
    </button>
  );
}

function UnitsGrid({ progress, onSelectUnit, language }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  const text = TEXT[language];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="mx-auto max-w-7xl px-6 py-24">
      <div className={`mb-14 transition-all duration-700 ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
        <span className="text-xs font-medium tracking-[0.3em] text-vermillion">{text.curriculum}</span>
        <h2 className="mb-4 mt-3 font-serif text-4xl font-black">{text.unitsTitle}</h2>
        <p className="max-w-md text-sm text-muted">{text.unitsDesc}</p>
      </div>
      <div className="grid grid-cols-1 gap-5 stagger-children md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" style={{ opacity: visible ? 1 : 0 }}>
        {UNITS.map((unit) => (
          <UnitCard key={unit.id} unit={unit} completed={Boolean(progress[unit.id])} onClick={onSelectUnit} language={language} />
        ))}
      </div>
    </section>
  );
}

function VocabCard({ item, language }) {
  const [flipped, setFlipped] = useState(false);
  const text = TEXT[language];
  const meaning = getMeaning(item, language);

  return (
    <div className="card-flip h-[230px]">
      <div className={`card-flip-inner h-full w-full ${flipped ? "flipped" : ""}`}>
        <button className="card-front vocab-card flex cursor-pointer flex-col items-center justify-center rounded-2xl p-6" onClick={() => setFlipped(true)}>
          <span className="mb-3 font-serif text-5xl font-black">{item.char}</span>
          <span className="mb-3 text-sm text-vermillion">{item.pinyin}</span>
          <span
            className="speak-btn cursor-pointer"
            onClick={(event) => {
              event.stopPropagation();
              speakChinese(item.char);
            }}
            role="button"
            tabIndex={0}
            aria-label={text.playAudio}
          >
            <i className="fas fa-volume-up text-lg text-muted" aria-hidden="true" />
          </span>
          <span className="absolute bottom-3 text-[10px] text-muted/60">{text.tapFlip}</span>
        </button>
        <button className="card-back vocab-card flex cursor-pointer flex-col items-center justify-center rounded-2xl p-6" onClick={() => setFlipped(false)}>
          <span className="mb-2 text-xs tracking-wider text-gold">{text.meaningLabel}</span>
          <span className="mb-4 text-center text-xl font-semibold">{meaning}</span>
          <span className="mb-1 font-serif text-sm text-vermillion">{item.char}</span>
          <span className="text-xs text-muted">{item.pinyin}</span>
          <span className="absolute bottom-3 text-[10px] text-muted/60">{text.tapBack}</span>
        </button>
      </div>
    </div>
  );
}

function QuizSection({ unit, onComplete, language }) {
  const [questions, setQuestions] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);
  const text = TEXT[language];

  useEffect(() => {
    const nextQuestions = unit.vocab.map((item) => {
      const others = shuffle(unit.vocab.filter((candidate) => candidate.pinyin !== item.pinyin))
        .slice(0, 3)
        .map((candidate) => getMeaning(candidate, language));

      const correct = getMeaning(item, language);
      return { ...item, options: shuffle([correct, ...others]), correct };
    });

    setQuestions(shuffle(nextQuestions).slice(0, Math.min(6, nextQuestions.length)));
    setQuestionIndex(0);
    setScore(0);
    setSelected(null);
    setAnswered(false);
    setFinished(false);
  }, [unit, language]);

  const pick = (option) => {
    if (answered) return;
    setSelected(option);
    setAnswered(true);
    if (option === questions[questionIndex].correct) setScore((current) => current + 1);
  };

  const next = () => {
    if (questionIndex + 1 >= questions.length) {
      setFinished(true);
      return;
    }

    setQuestionIndex((current) => current + 1);
    setSelected(null);
    setAnswered(false);
  };

  if (!questions.length) return null;

  if (finished) {
    const percent = Math.round((score / questions.length) * 100);
    const passed = percent >= 80;

    return (
      <div className="animate-fade-up py-12 text-center">
        <div className={`mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full ${passed ? "bg-green-500/15" : "bg-vermillion/15"}`}>
          <i className={`fas ${passed ? "fa-trophy text-green-400" : "fa-redo text-vermillion"} text-3xl`} aria-hidden="true" />
        </div>
        <h3 className="mb-2 font-serif text-2xl font-bold">{passed ? text.great : text.keepGoing}</h3>
        <p className="mb-1 text-lg text-gold">
          {score} / {questions.length}
        </p>
        <p className="mb-6 text-sm text-muted">
          {text.accuracy} {percent}%
        </p>
        <button onClick={() => onComplete(score)} className="cursor-pointer rounded-xl bg-vermillion px-6 py-3 text-sm font-semibold text-parchment transition-all hover:scale-105 active:scale-95">
          {text.completeUnit}
        </button>
      </div>
    );
  }

  const question = questions[questionIndex];

  return (
    <div className="animate-fade-up">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-xs text-muted">
          {text.question} {questionIndex + 1} / {questions.length}
        </span>
        <span className="text-xs font-medium text-gold">
          {text.score}: {score}
        </span>
      </div>
      <div className="mb-8 h-1 w-full rounded-full bg-white/[0.06]">
        <div className="progress-fill h-full rounded-full" style={{ width: `${((questionIndex + (answered ? 1 : 0)) / questions.length) * 100}%` }} />
      </div>
      <div className="mb-8 text-center">
        <div className="mb-3 font-serif text-6xl font-black">{question.char}</div>
        <div className="text-sm text-muted">{question.pinyin}</div>
        <button className="speak-btn mt-2 cursor-pointer text-vermillion" onClick={() => speakChinese(question.char)} aria-label={text.playAudio}>
          <i className="fas fa-volume-up" aria-hidden="true" />
        </button>
      </div>
      <p className="mb-4 text-center text-xs text-muted">{text.chooseTranslation}</p>
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {question.options.map((option) => {
          let className = "quiz-option cursor-pointer rounded-xl px-5 py-4 text-center text-sm font-medium";
          if (answered) {
            if (option === question.correct) className += " correct";
            else if (option === selected) className += " wrong";
          }

          return (
            <button key={option} className={className} onClick={() => pick(option)} disabled={answered}>
              {option}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="animate-fade-up text-center">
          <button onClick={next} className="cursor-pointer rounded-xl bg-vermillion px-6 py-3 text-sm font-semibold text-parchment transition-all hover:scale-105 active:scale-95">
            {questionIndex + 1 >= questions.length ? text.viewResult : text.next}
          </button>
        </div>
      )}
    </div>
  );
}

function UnitDetail({ unitId, subUnitId, onBack, onSubUnitSelect, onProgressUpdate, onToast, language }) {
  const unit = UNITS.find((item) => item.id === unitId);
  const text = TEXT[language];
  if (!unit) return null;
  const Page = UNIT_PAGE_COMPONENTS[unit.id];
  const copy = getUnitCopy(unit, language);

  if (!Page) return null;

  return (
    <Page
      unit={unit}
      copy={copy}
      text={text}
      language={language}
      subUnits={SUBUNIT_IDS[unit.id] ?? []}
      activeSubUnitId={subUnitId}
      onSubUnitSelect={(nextSubUnitId) => onSubUnitSelect(unit.id, nextSubUnitId)}
      onBack={onBack}
      onProgressUpdate={onProgressUpdate}
      onToast={onToast}
      getMeaning={getMeaning}
      speakChinese={speakChinese}
    />
  );
}

function ReviewDetail({ onBack, language }) {
  const text = TEXT[language];
  const [mode, setMode] = useState("review");
  const finalUnit = useMemo(() => getFinalUnit(language), [language]);

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.3em] text-vermillion">{text.reviewSubtitle}</p>
            <h1 className="font-serif text-4xl font-black">{text.reviewTitle}</h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.reviewDesc}</p>
          </div>
          <div className="flex w-fit gap-2 rounded-xl bg-white/[0.04] p-1">
            <button
              onClick={() => setMode("review")}
              className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-medium transition-all ${mode === "review" ? "shadow-lg" : ""}`}
              style={{ background: mode === "review" ? "var(--accent)" : "transparent", color: mode === "review" ? "var(--fg)" : "var(--muted)" }}
            >
              <i className="fas fa-layer-group mr-2" aria-hidden="true" />
              {text.openReview}
            </button>
            <button
              onClick={() => setMode("quiz")}
              className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-medium transition-all ${mode === "quiz" ? "shadow-lg" : ""}`}
              style={{ background: mode === "quiz" ? "var(--gold)" : "transparent", color: mode === "quiz" ? "#080810" : "var(--muted)" }}
            >
              <i className="fas fa-trophy mr-2" aria-hidden="true" />
              {text.finalStart}
            </button>
          </div>
        </div>

        {mode === "review" ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {getAllVocab().map((item) => (
              <VocabCard key={`review-${item.char}-${item.pinyin}`} item={item} language={language} />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-lg">
            <QuizSection unit={finalUnit} onComplete={() => setMode("review")} language={language} />
          </div>
        )}
      </div>
    </div>
  );
}

function FinalDetail({ onBack, onToast, language }) {
  const text = TEXT[language];
  const finalUnit = useMemo(() => getFinalUnit(language), [language]);

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-5xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-bold tracking-[0.3em] text-gold">{text.finalSubtitle}</p>
          <h1 className="font-serif text-4xl font-black">{text.finalTitle}</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.finalDesc}</p>
        </div>
        <div className="mx-auto max-w-lg">
          <QuizSection
            unit={finalUnit}
            onComplete={(finalScore) => {
              const total = Math.min(6, finalUnit.vocab.length);
              onToast(text.unitComplete(text.finalTitle, Math.round((finalScore / total) * 100)));
            }}
            language={language}
          />
        </div>
      </div>
    </div>
  );
}

function PracticeDetail({ onBack, onReview, onFinal, language }) {
  const text = TEXT[language];
  const cards = [
    { title: text.flashcards, desc: text.reviewDesc, icon: "fa-clone", action: text.openReview, onClick: onReview },
    { title: text.finalTitle, desc: text.finalDesc, icon: "fa-trophy", action: text.finalStart, onClick: onFinal },
    { title: text.listeningPractice, desc: text.comingSoon, icon: "fa-headphones", action: text.playAudio, onClick: onReview },
    { title: text.speakingPractice, desc: text.comingSoon, icon: "fa-microphone-lines", action: text.start, onClick: onReview },
  ];

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><i className="fas fa-dumbbell" aria-hidden="true" />{text.practiceNav}</p>
          <h1 className="font-serif text-4xl font-black">{text.practiceTitle}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.practiceDesc}</p>
        </div>
        <div className="practice-grid">
          {cards.map((card) => (
            <button key={card.title} className="practice-card" onClick={card.onClick}>
              <i className={`fas ${card.icon}`} aria-hidden="true" />
              <strong>{card.title}</strong>
              <span>{card.desc}</span>
              <small>{card.action} <i className="fas fa-arrow-right" aria-hidden="true" /></small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function DictionaryDetail({ onBack, language }) {
  const text = TEXT[language];
  const [query, setQuery] = useState("");
  const vocab = getAllVocab();
  const rows = vocab.filter((item) => {
    const haystack = `${item.char} ${item.pinyin} ${item.en} ${THAI_MEANINGS[item.char] ?? ""}`.toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><i className="fas fa-book" aria-hidden="true" />{text.dictionaryNav}</p>
          <h1 className="font-serif text-4xl font-black">{text.dictionaryTitle}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.dictionaryDesc}</p>
        </div>
        <label className="dictionary-search">
          <i className="fas fa-magnifying-glass" aria-hidden="true" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={text.searchPlaceholder} />
        </label>
        <div className="dictionary-grid">
          {rows.map((item) => (
            <button key={`${item.char}-${item.pinyin}`} className="dictionary-row" onClick={() => speakChinese(item.char)}>
              <span className="font-serif text-3xl font-black">{item.char}</span>
              <div className="dictionary-row-details">
                <span>{item.pinyin}</span>
                <span>{item.en}</span>
                <span>{THAI_MEANINGS[item.char]}</span>
              </div>
              <i className="fas fa-volume-up" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function AuthModal({ mode, language, onClose, onSubmit }) {
  const text = TEXT[language];
  const [localMode, setLocalMode] = useState(mode);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    setLocalMode(mode);
  }, [mode]);

  if (!mode) return null;

  const isSignup = localMode === "signup";

  const handleSubmit = (event) => {
    event.preventDefault();
    const finalName = isSignup ? (name.trim() || text.guestName) : (event.currentTarget.email.value.split('@')[0] || text.guestName);
    onSubmit({
      name: finalName,
      email: event.currentTarget.email.value,
      joinedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="auth-overlay animate-fade-in" role="dialog" aria-modal="true">
      <div className="auth-modal-card animate-scale-up">
        {/* Left Side: Calligraphy & Graphic branding (Hidden on small mobile) */}
        <div className="auth-graphic-side">
          <div className="auth-graphic-pattern" />
          <div className="auth-graphic-content">
            <div className="auth-graphic-watermark">华</div>
            <div className="auth-graphic-texts">
              <span className="auth-graphic-kicker">HUAYUN CHINESE</span>
              <h3 className="auth-graphic-title">{text.learnStartQuote}</h3>
              <p className="auth-graphic-desc">{text.tagline}</p>
            </div>
            <div className="auth-graphic-footer">
              <i className="fas fa-gem text-gold mr-2 animate-float" />
              <span>Units 1-{UNIT_COUNT} Vocabulary Platform</span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Form */}
        <form className="auth-form-side" onSubmit={handleSubmit}>
          <button type="button" className="auth-close-btn" onClick={onClose} aria-label="Close">
            <i className="fas fa-xmark" aria-hidden="true" />
          </button>
          
          <div className="auth-form-header">
            <div className="auth-logo-badge">
              <i className={`fas ${isSignup ? "fa-user-plus" : "fa-user"}`} aria-hidden="true" />
            </div>
            <h2>{isSignup ? text.signupTitle : text.loginTitle}</h2>
            <p className="auth-form-subtitle">{text.authDesc}</p>
          </div>

          {/* Sliding Tab Bar */}
          <div className="auth-tab-bar">
            <div className={`auth-tab-slider ${isSignup ? "translate-x-full" : "translate-x-0"}`} />
            <button
              type="button"
              onClick={() => setLocalMode("login")}
              className={`auth-tab-btn ${!isSignup ? "active" : ""}`}
            >
              {text.switchLogin}
            </button>
            <button
              type="button"
              onClick={() => setLocalMode("signup")}
              className={`auth-tab-btn ${isSignup ? "active" : ""}`}
            >
              {text.switchSignup}
            </button>
          </div>

          <div className="auth-fields-container">
            {isSignup && (
              <div className="auth-input-group">
                <span className="auth-input-label">{text.nameLabel}</span>
                <div className="auth-input-wrapper">
                  <i className="fas fa-user auth-input-icon" />
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={text.namePlaceholder}
                    required
                  />
                </div>
              </div>
            )}

            <div className="auth-input-group">
              <span className="auth-input-label">{text.emailLabel}</span>
              <div className="auth-input-wrapper">
                <i className="fas fa-envelope auth-input-icon" />
                <input
                  name="email"
                  type="email"
                  defaultValue="learner@huayun.local"
                  placeholder={text.emailPlaceholder}
                  required
                />
              </div>
            </div>

            <div className="auth-input-group">
              <span className="auth-input-label">{text.passwordLabel}</span>
              <div className="auth-input-wrapper">
                <i className="fas fa-lock auth-input-icon" />
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  defaultValue="demo-password"
                  placeholder={text.passwordPlaceholder}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="auth-password-toggle"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`} />
                </button>
              </div>
            </div>
          </div>

          <button className="auth-submit-btn" type="submit">
            <span>{isSignup ? text.switchSignup : text.switchLogin}</span>
            <i className="fas fa-arrow-right" />
          </button>

          <div className="auth-footer-prompt">
            {isSignup ? (
              <>
                <span>{text.haveAccountText} </span>
                <button type="button" onClick={() => setLocalMode("login")}>
                  {text.switchLogin}
                </button>
              </>
            ) : (
              <>
                <span>{text.noAccountText} </span>
                <button type="button" onClick={() => setLocalMode("signup")}>
                  {text.switchSignup}
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

function DashboardDetail({ progress, learner, stats, onBack, onRanking, onProfile, language }) {
  const text = TEXT[language];
  const completedUnits = UNITS.filter((unit) => progress[unit.id]);

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="profile-hero">
          <div>
            <p className="board-kicker">{text.dashboard}</p>
            <h1>{text.dashboardTitle}</h1>
            <p>{text.dashboardDesc}</p>
          </div>
          <button className="profile-avatar-large" onClick={onProfile}>{(learner?.name ?? text.guestName).slice(0, 1).toUpperCase()}</button>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card wide">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span>{text.level} {stats.level}</span>
                <strong>{stats.exp} {text.exp}</strong>
              </div>
              <i className="fas fa-bolt text-3xl text-gold" aria-hidden="true" />
            </div>
            <div className="dashboard-exp"><span style={{ width: `${stats.expPercent}%` }} /></div>
          </div>
          <div className="dashboard-card">
            <i className="dashboard-icon fas fa-fire" aria-hidden="true" />
            <span>{text.streak}</span>
            <strong>{stats.streak} {text.days}</strong>
          </div>
          <button className="dashboard-card text-left" onClick={onRanking}>
            <i className="dashboard-icon fas fa-ranking-star" aria-hidden="true" />
            <span>{text.rank}</span>
            <strong>#{stats.rank}</strong>
          </button>
          <div className="dashboard-card">
            <i className="dashboard-icon fas fa-circle-check" aria-hidden="true" />
            <span>{text.completedUnits}</span>
            <strong>{stats.completed}/{UNIT_COUNT}</strong>
          </div>
          <div className="dashboard-card wide">
            <i className="dashboard-icon fas fa-bullseye" aria-hidden="true" />
            <span>{text.nextGoal}</span>
            <strong>{text.nextGoalText}</strong>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {UNITS.map((unit) => {
            const copy = getUnitCopy(unit, language);
            const done = completedUnits.some((completed) => completed.id === unit.id);
            return (
              <div key={unit.id} className="lesson-progress-row">
                <span style={{ background: `${unit.color}24`, color: unit.color }}>{unit.id}</span>
                <div>
                  <strong>{copy.title}</strong>
                  <small>{copy.subtitle}</small>
                </div>
                <i className={`fas ${done ? "fa-check text-green-400" : "fa-lock text-muted"}`} aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function RankingDetail({ learner, stats, onBack, language }) {
  const text = TEXT[language];
  const rows = learner
    ? [...MOCK_RANKINGS, { name: learner.name, level: stats.level, exp: stats.exp, streak: stats.streak }].sort((a, b) => b.exp - a.exp)
    : MOCK_RANKINGS;

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-5xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><i className="fas fa-ranking-star" aria-hidden="true" />{text.ranking}</p>
          <h1 className="font-serif text-4xl font-black">{text.rankingTitle}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.rankingDesc}</p>
        </div>
        <div className="ranking-table">
          {rows.map((row, index) => (
            <div key={`${row.name}-${index}`} className={row.name === learner?.name ? "active" : ""}>
              <span>#{index + 1}</span>
              <strong>{row.name}</strong>
              <div className="ranking-row-details">
                <small>{text.level} {row.level}</small>
                <small>{row.exp} {text.exp}</small>
                <small>{row.streak} {text.days}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProfileDetail({ learner, stats, onBack, onDashboard, onLogout, language }) {
  const text = TEXT[language];
  const name = learner?.name ?? text.guestName;

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-4xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="profile-card">
          <div className="profile-avatar-large">{name.slice(0, 1).toUpperCase()}</div>
          <div>
            <p className="board-kicker">{text.profile}</p>
            <h1>{name}</h1>
            <p>{text.profileDesc}</p>
          </div>
          <div className="profile-actions">
            <button onClick={onDashboard}>{text.dashboard}</button>
            <button onClick={onLogout}>{text.logout}</button>
          </div>
        </div>
        <div className="dashboard-grid mt-6">
          <div className="dashboard-card">
            <i className="dashboard-icon fas fa-star" aria-hidden="true" />
            <span>{text.level}</span>
            <strong>{stats.level}</strong>
          </div>
          <div className="dashboard-card">
            <i className="dashboard-icon fas fa-bolt" aria-hidden="true" />
            <span>{text.exp}</span>
            <strong>{stats.exp}</strong>
          </div>
          <div className="dashboard-card">
            <i className="dashboard-icon fas fa-fire" aria-hidden="true" />
            <span>{text.streak}</span>
            <strong>{stats.streak} {text.days}</strong>
          </div>
          <div className="dashboard-card">
            <i className="dashboard-icon fas fa-ranking-star" aria-hidden="true" />
            <span>{text.rank}</span>
            <strong>#{stats.rank}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutDetail({ onBack, language }) {
  const text = TEXT[language];

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>

        <div className="mb-8">
          <p className="board-kicker"><i className="fas fa-circle-info" aria-hidden="true" />{text.aboutNav}</p>
          <h1 className="font-serif text-4xl font-black">{text.aboutTitle}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{text.aboutDesc}</p>
        </div>

        <section className="mb-8 rounded-lg border border-gold/20 bg-gold/[0.06] p-5">
          <h2 className="mb-3 text-lg font-bold text-gold">{text.aboutProjectTitle}</h2>
          <p className="max-w-4xl text-sm leading-relaxed text-muted">{text.aboutProjectDesc}</p>
        </section>

        <section>
          <div className="mb-5">
            <p className="board-kicker"><i className="fas fa-users" aria-hidden="true" />{text.aboutTeamTitle}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {CREDIT_GROUPS.map((creditGroup, index) => {
              const unit = UNITS[index];
              const copy = unit ? getUnitCopy(unit, language) : null;

              return (
                <article key={creditGroup.group} className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">{creditGroup.unit}</p>
                      <h2 className="mt-1 text-lg font-bold">{copy?.title ?? creditGroup.topic}</h2>
                    </div>
                    <span className="rounded-full border border-gold/30 px-3 py-1 text-xs font-bold text-gold">{creditGroup.group}</span>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-muted">{creditGroup.responsibility}</p>
                  <ol className="space-y-2 text-sm text-muted">
                    {creditGroup.members.map((member, memberIndex) => (
                      <li key={member} className="flex gap-2 leading-relaxed">
                        <span className="text-gold">{memberIndex + 1}.</span>
                        <span>{member}</span>
                      </li>
                    ))}
                  </ol>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

function AchievementsDetail({ progress, stats, onBack, language }) {
  const text = TEXT[language];
  const badges = [
    { icon: "fa-seedling", title: "Starter", desc: text.completedUnits, done: stats.completed >= 1 },
    { icon: "fa-fire", title: "Streak", desc: `${stats.streak} ${text.days}`, done: stats.streak >= 5 },
    { icon: "fa-star", title: "Level Up", desc: `${text.level} ${stats.level}`, done: stats.level >= 2 },
    { icon: "fa-trophy", title: "Final", desc: text.finalTitle, done: false },
    { icon: "fa-book", title: "Dictionary", desc: text.dictionaryTitle, done: true },
    { icon: "fa-medal", title: "Mastery", desc: `${UNIT_COUNT}/${UNIT_COUNT}`, done: Object.values(progress).filter(Boolean).length >= UNIT_COUNT },
  ];

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><i className="fas fa-medal" aria-hidden="true" />{text.achievements}</p>
          <h1 className="font-serif text-4xl font-black">{text.achievementsTitle}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.achievementsDesc}</p>
        </div>
        <div className="achievement-grid">
          {badges.map((badge) => (
            <div key={badge.title} className={`achievement-card ${badge.done ? "done" : ""}`}>
              <i className={`fas ${badge.icon}`} aria-hidden="true" />
              <strong>{badge.title}</strong>
              <span>{badge.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsDetail({ progress, onBack, onToggleTheme, onToggleLanguage, onResetProgress, language }) {
  const text = TEXT[language];

  return (
    <div className="min-h-screen px-6 pb-20 pt-28">
      <div className="mx-auto max-w-4xl">
        <button onClick={onBack} className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-vermillion">
          <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true" /> {text.backUnits}
        </button>
        <div className="mb-8">
          <p className="board-kicker"><i className="fas fa-gear" aria-hidden="true" />{text.settings}</p>
          <h1 className="font-serif text-4xl font-black">{text.settingsTitle}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{text.settingsDesc}</p>
        </div>
        <div className="settings-list">
          <button onClick={onToggleLanguage}>
            <i className="fas fa-language" aria-hidden="true" />
            <span>{language === "zh" ? text.switchToThai : text.switchToChinese}</span>
          </button>
          <button onClick={onToggleTheme}>
            <i className="fas fa-circle-half-stroke" aria-hidden="true" />
            <span>{text.darkMode} / {text.lightMode}</span>
          </button>
          <button>
            <i className="fas fa-volume-up" aria-hidden="true" />
            <span>{text.sound}: {text.comingSoon}</span>
          </button>
          <button onClick={onResetProgress}>
            <i className="fas fa-rotate-left" aria-hidden="true" />
            <span>{text.resetProgress} ({Object.values(progress).filter(Boolean).length}/{UNIT_COUNT})</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function StatsBar({ progress, language }) {
  const text = TEXT[language];
  const done = Object.values(progress).filter(Boolean).length;
  const totalVocab = UNITS.reduce((sum, unit) => sum + unit.vocab.length, 0);
  const stats = [
    { label: text.statUnits, value: `${done}/${UNIT_COUNT}`, icon: "fa-layer-group", color: "var(--accent)" },
    { label: text.statVocab, value: totalVocab, icon: "fa-font", color: "var(--gold)" },
    { label: text.statQuiz, value: UNIT_COUNT, icon: "fa-pen-to-square", color: "#5BA8C8" },
    { label: text.statSpeech, value: "TTS", icon: "fa-microphone", color: "#E8726C" },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 pb-16">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card text-center">
            <i className={`fas ${stat.icon} mb-2 text-lg`} style={{ color: stat.color }} aria-hidden="true" />
            <div className="mb-1 font-serif text-2xl font-bold">{stat.value}</div>
            <div className="text-xs text-muted">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer({ language, unitId = null }) {
  const text = TEXT[language];
  const visibleCreditGroups = unitId ? [CREDIT_GROUPS[unitId - 1]].filter(Boolean) : CREDIT_GROUPS;
  const isUnitFooter = Boolean(unitId);

  return (
    <footer className="relative z-10 border-t border-gold/15 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="board-kicker"><i className="fas fa-users" aria-hidden="true" />{text.creditsTitle}</p>
          <p className="mt-2 max-w-xl text-sm text-muted">
            {isUnitFooter ? `${text.creditsDesc}: ${visibleCreditGroups[0]?.group ?? ""}` : text.creditsDesc}
          </p>
        </div>

        <div className={`grid gap-4 ${isUnitFooter ? "max-w-2xl" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {visibleCreditGroups.map((creditGroup) => (
            <section key={creditGroup.group} className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
              <h2 className="mb-3 text-sm font-bold text-gold">{creditGroup.group}</h2>
              <ol className="space-y-2 text-sm text-muted">
                {creditGroup.members.map((member, index) => (
                  <li key={member} className="flex gap-2 leading-relaxed">
                    <span className="text-gold">{index + 1}.</span>
                    <span>{member}</span>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-vermillion font-serif text-xs font-bold text-parchment">华</span>
            <span className="text-sm text-muted">华韵 HuaYun</span>
          </div>
          <p className="text-xs text-muted/70">{text.footer}</p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const initialRoute = parseRoute(window.location.pathname);
  const [view, setView] = useState(initialRoute.view);
  const [selectedUnit, setSelectedUnit] = useState(initialRoute.unitId);
  const [selectedSubUnit, setSelectedSubUnit] = useState(initialRoute.subUnitId);
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("huayun_theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      return "dark";
    }

    return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem("huayun_language");
      if (saved === "zh" || saved === "th") return saved;
    } catch {
      return "zh";
    }

    return "zh";
  });
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem("huayun_p");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [learner, setLearner] = useState(() => {
    try {
      const saved = localStorage.getItem("huayun_learner");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [authMode, setAuthMode] = useState(null);
  const [toast, setToast] = useState({ visible: false, message: "" });
  const stats = useMemo(() => getLearnerStats(progress), [progress]);

  useEffect(() => {
    localStorage.setItem("huayun_p", JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    if (learner) localStorage.setItem("huayun_learner", JSON.stringify(learner));
    else localStorage.removeItem("huayun_learner");
  }, [learner]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("huayun_theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language === "th" ? "th" : "zh-CN";
    localStorage.setItem("huayun_language", language);
  }, [language]);

  const closeToast = useCallback(() => setToast({ visible: false, message: "" }), []);
  const toggleTheme = useCallback(() => setTheme((current) => (current === "dark" ? "light" : "dark")), []);
  const toggleLanguage = useCallback(() => setLanguage((current) => (current === "zh" ? "th" : "zh")), []);

  const applyRoute = useCallback((route, scrollBehavior = "smooth") => {
    setView(route.view);
    setSelectedUnit(route.unitId);
    setSelectedSubUnit(route.subUnitId);

    if (route.scrollToUnits) {
      setTimeout(() => document.getElementById("units-section")?.scrollIntoView({ behavior: scrollBehavior }), 0);
    } else {
      window.scrollTo({ top: 0, behavior: scrollBehavior });
    }
  }, []);

  const navigateTo = useCallback((path, options = {}) => {
    const route = parseRoute(path);
    const nextPath = path.replace(/\/+$/, "") || "/";
    if (window.location.pathname !== nextPath) {
      const method = options.replace ? "replaceState" : "pushState";
      window.history[method]({}, "", nextPath);
    }
    applyRoute(route, options.scrollBehavior ?? "smooth");
  }, [applyRoute]);

  useEffect(() => {
    const handlePopState = () => applyRoute(parseRoute(window.location.pathname), "auto");
    window.addEventListener("popstate", handlePopState);

    if (initialRoute.scrollToUnits) {
      setTimeout(() => document.getElementById("units-section")?.scrollIntoView({ behavior: "auto" }), 0);
    }

    return () => window.removeEventListener("popstate", handlePopState);
  }, [applyRoute, initialRoute.scrollToUnits]);

  const goHome = () => {
    navigateTo("/");
  };

  const goUnits = () => {
    navigateTo("/units");
  };

  const goAbout = () => {
    navigateTo("/about");
  };

  const goUnit = (id) => {
    navigateTo(`/units/${id}`);
  };

  const goSubUnit = (unitId, subUnitId) => {
    navigateTo(`/units/${unitId}/${subUnitId}`);
  };

  const goReview = () => {
    navigateTo("/review");
  };

  const goFinal = () => {
    navigateTo("/final");
  };

  const goPractice = () => {
    navigateTo("/practice");
  };

  const goDictionary = () => {
    navigateTo("/dictionary");
  };

  const goDashboard = () => {
    if (!learner) {
      setAuthMode("login");
      return;
    }
    navigateTo("/dashboard");
  };

  const goRanking = () => {
    navigateTo("/ranking");
  };

  const goProfile = () => {
    if (!learner) {
      setAuthMode("login");
      return;
    }
    navigateTo("/profile");
  };

  const goAchievements = () => {
    navigateTo("/achievements");
  };

  const goSettings = () => {
    navigateTo("/settings");
  };

  const handleAuth = (profile) => {
    setLearner(profile);
    setAuthMode(null);
    setToast({ visible: true, message: `${TEXT[language].profile}: ${profile.name}` });
  };

  const logout = () => {
    setLearner(null);
    navigateTo("/");
    setToast({ visible: true, message: TEXT[language].logout });
  };

  const updateProgress = (id, value) => {
    setProgress((current) => ({ ...current, [id]: value }));
  };

  const resetProgress = () => {
    setProgress({});
    setToast({ visible: true, message: TEXT[language].resetProgress });
  };

  return (
    <div className="app-shell min-h-screen">
      <ThreeBackdrop />
      <div className="relative z-10">
        <Navbar
          currentView={view}
          progress={progress}
          learner={learner}
          stats={stats}
          onHome={goHome}
          onUnits={goUnits}
          onAbout={goAbout}
          onPractice={goPractice}
          onDictionary={goDictionary}
          onDashboard={goDashboard}
          onRanking={goRanking}
          onProfile={goProfile}
          onAchievements={goAchievements}
          onSettings={goSettings}
          onLogin={() => setAuthMode("login")}
          onSignup={() => setAuthMode("signup")}
          onLogout={logout}
          theme={theme}
          onToggleTheme={toggleTheme}
          language={language}
          onToggleLanguage={toggleLanguage}
        />
        <AuthModal mode={authMode} language={language} onClose={() => setAuthMode(null)} onSubmit={handleAuth} />
        <Toast message={toast.message} visible={toast.visible} onClose={closeToast} />
        {view === "home" ? (
          <>
            <HeroSection onStart={goUnits} language={language} />
            <StatsBar progress={progress} language={language} />
            <div id="units-section">
              <LearningBoard progress={progress} language={language} onSelectUnit={goUnit} onReview={goReview} onFinal={goFinal} />
            </div>
          </>
        ) : view === "unit" ? (
          <UnitDetail
            key={selectedUnit}
            unitId={selectedUnit}
            subUnitId={selectedSubUnit}
            onBack={goHome}
            onSubUnitSelect={goSubUnit}
            onProgressUpdate={updateProgress}
            onToast={(message) => setToast({ visible: true, message })}
            language={language}
          />
        ) : view === "review" ? (
          <ReviewDetail onBack={goHome} language={language} />
        ) : view === "final" ? (
          <FinalDetail onBack={goHome} onToast={(message) => setToast({ visible: true, message })} language={language} />
        ) : view === "practice" ? (
          <PracticeDetail onBack={goHome} onReview={goReview} onFinal={goFinal} language={language} />
        ) : view === "dictionary" ? (
          <DictionaryDetail onBack={goHome} language={language} />
        ) : view === "about" ? (
          <AboutDetail onBack={goHome} language={language} />
        ) : view === "dashboard" ? (
          <DashboardDetail progress={progress} learner={learner} stats={stats} onBack={goHome} onRanking={goRanking} onProfile={goProfile} language={language} />
        ) : view === "ranking" ? (
          <RankingDetail learner={learner} stats={stats} onBack={goHome} language={language} />
        ) : view === "achievements" ? (
          <AchievementsDetail progress={progress} stats={stats} onBack={goHome} language={language} />
        ) : view === "settings" ? (
          <SettingsDetail
            progress={progress}
            onBack={goHome}
            onToggleTheme={toggleTheme}
            onToggleLanguage={toggleLanguage}
            onResetProgress={resetProgress}
            language={language}
          />
        ) : (
          <ProfileDetail learner={learner} stats={stats} onBack={goHome} onDashboard={goDashboard} onLogout={logout} language={language} />
        )}
        <Footer language={language} unitId={view === "unit" ? selectedUnit : null} />
      </div>
    </div>
  );
}

export default App;
