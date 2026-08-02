// Data structures for HSK 1 Lesson 01 (你好, AI 小语) - Lean Game-First Spec

export const LESSON_OBJECTIVES = [
  { icon: "🗣️", title: "ทักทาย & แนะนำตัว" },
  { icon: "🔤", title: "พยัญชนะ & สระ" },
  { icon: "🎵", title: "วรรณยุกต์ 4 เสียง" },
  { icon: "🙏", title: "มารยาทจีน" }
];

export const CULTURE_TIPS = [
  {
    icon: "💡",
    title: "Tone Sandhi (3+3 ➔ 2+3)",
    zh: "你好 (nǐ + hǎo ➔ ní hǎo)",
    desc: "วรรณยุกต์ 3 ติดกัน 2 พยางค์ พยางค์แรกออกเสียงเป็น 2 อัตโนมัติ (ออกเสียงจริง: ní hǎo)"
  },
  {
    icon: "🇨🇳",
    title: "การทักทายผู้ใหญ่ (您好)",
    zh: "您好 (nín hǎo)",
    desc: "ใช้ 您 (ท่าน) แทน 你 (คุณ) เพื่อแสดงความเคารพแก่ครู ผู้ใหญ่ หรือผู้มีอายุมากกว่า"
  }
];

// 20 Vocabulary in 4 Batches (5 words each) - Pure Emojis strictly!
export const VOCAB_GROUPS = [
  {
    groupId: 1,
    title: "หมวด 1: เครื่องดื่ม & สัตว์เลี้ยง",
    words: [
      { id: "cha", word: "茶", pinyin: "chá", pos: "n.", posLabel: "คำนาม", th: "ชา", emoji: "🍵" },
      { id: "gou", word: "狗", pinyin: "gǒu", pos: "n.", posLabel: "คำนาม", th: "สุนัข", emoji: "🐶" },
      { id: "mao", word: "猫", pinyin: "māo", pos: "n.", posLabel: "คำนาม", th: "แมว", emoji: "🐱" },
      { id: "cai", word: "菜", pinyin: "cài", pos: "n.", posLabel: "คำนาม", th: "ผัก / อาหาร", emoji: "🥬" },
      { id: "beizi", word: "杯子", pinyin: "bēizi", pos: "n.", posLabel: "คำนาม", th: "แก้วน้ำ", emoji: "🥛" }
    ],
    quiz: [
      { q: "🍵", answer: "茶", opts: ["茶", "菜", "杯子"] },
      { q: "🐶", answer: "狗", opts: ["猫", "狗", "菜"] },
      { q: "🥛", answer: "杯子", opts: ["杯子", "茶", "狗"] }
    ]
  },
  {
    groupId: 2,
    title: "หมวด 2: บุคคล & อาหาร",
    words: [
      { id: "xuesheng", word: "学生", pinyin: "xuéshēng", pos: "n.", posLabel: "คำนาม", th: "นักเรียน", emoji: "🧑‍🎓" },
      { id: "laoshi", word: "老师", pinyin: "lǎoshī", pos: "n.", posLabel: "คำนาม", th: "ครู", emoji: "🧑‍🏫" },
      { id: "jidan", word: "鸡蛋", pinyin: "jīdàn", pos: "n.", posLabel: "คำนาม", th: "ไข่ไก่", emoji: "🥚" },
      { id: "kou", word: "口", pinyin: "kǒu", pos: "n.", posLabel: "คำนาม", th: "ปาก", emoji: "👄" },
      { id: "fan", word: "饭", pinyin: "fàn", pos: "n.", posLabel: "คำนาม", th: "ข้าว", emoji: "🍚" }
    ],
    quiz: [
      { q: "🧑‍🎓", answer: "学生", opts: ["老师", "学生", "口"] },
      { q: "🧑‍🏫", answer: "老师", opts: ["老师", "鸡蛋", "饭"] },
      { q: "🥚", answer: "鸡蛋", opts: ["饭", "鸡蛋", "口"] }
    ]
  },
  {
    groupId: 3,
    title: "หมวด 3: กริยา ตัวเลข & ทักทาย",
    words: [
      { id: "he", word: "喝", pinyin: "hē", pos: "v.", posLabel: "คำกริยา", th: "ดื่ม", emoji: "🫗" },
      { id: "er", word: "二", pinyin: "èr", pos: "num.", posLabel: "ตัวเลข", th: "สอง", emoji: "2️⃣" },
      { id: "nihao", word: "你好", pinyin: "nǐ hǎo", pos: "phrase", posLabel: "วลีทักทาย", th: "สวัสดี", emoji: "👋" },
      { id: "pengyou", word: "朋友", pinyin: "péngyou", pos: "n.", posLabel: "คำนาม", th: "เพื่อน", emoji: "🧑‍🤝‍🧑" },
      { id: "mianbao", word: "面包", pinyin: "miànbāo", pos: "n.", posLabel: "คำนาม", th: "ขนมปัง", emoji: "🍞" }
    ],
    quiz: [
      { q: "🫗", answer: "喝", opts: ["喝", "二", "面包"] },
      { q: "👋", answer: "你好", opts: ["你好", "朋友", "喝"] },
      { q: "🍞", answer: "面包", opts: ["面包", "二", "朋友"] }
    ]
  },
  {
    groupId: 4,
    title: "หมวด 4: สถานที่ & อุปกรณ์",
    words: [
      { id: "meimei", word: "妹妹", pinyin: "mèimei", pos: "n.", posLabel: "คำนาม", th: "น้องสาว", emoji: "👧" },
      { id: "fangjian", word: "房间", pinyin: "fángjiān", pos: "n.", posLabel: "คำนาม", th: "ห้อง", emoji: "🚪" },
      { id: "baitian", word: "白天", pinyin: "báitiān", pos: "n.", posLabel: "คำนาม", th: "กลางวัน", emoji: "☀️" },
      { id: "fandian", word: "饭店", pinyin: "fàndiàn", pos: "n.", posLabel: "คำนาม", th: "ร้านอาหาร", emoji: "🏨" },
      { id: "diannao", word: "电脑", pinyin: "diànnǎo", pos: "n.", posLabel: "คำนาม", th: "คอมพิวเตอร์", emoji: "💻" }
    ],
    quiz: [
      { q: "👧", answer: "妹妹", opts: ["妹妹", "房间", "电脑"] },
      { q: "💻", answer: "电脑", opts: ["电脑", "饭店", "白天"] },
      { q: "🏨", answer: "饭店", opts: ["房间", "饭店", "白天"] }
    ]
  }
];

export const TONE_QUIZ = [
  { id: 1, audio: "八", target: "bā", opts: ["bā", "bá", "bǎ", "bà"] },
  { id: 2, audio: "狗", target: "gǒu", opts: ["gōu", "góu", "gǒu", "gòu"] },
  { id: 3, audio: "茶", target: "chá", opts: ["chā", "chá", "chǎ", "chà"] }
];

export const GRAMMAR_QUIZ = [
  {
    id: 1,
    q: "คำว่า 你好 (nǐ hǎo) พยางค์แรกออกเสียงจริงอย่างไร?",
    answer: "ní (เปลี่ยนเป็นเสียง 2)",
    opts: ["nǐ (เสียง 3 เดิม)", "ní (เปลี่ยนเป็นเสียง 2)", "nì (เสียง 4)"]
  },
  {
    id: 2,
    q: "ถ้าต้องการทักทายคุณครูอย่างสุภาพ ควรใช้คำไหน?",
    answer: "您好 (nín hǎo)",
    opts: ["你好 (nǐ hǎo)", "您好 (nín hǎo)", "再见 (zàijiàn)"]
  }
];

// Rich Scenarios (User requested to keep this feature!)
export const CHAT_SCENARIOS = [
  {
    id: "intro",
    title: "👋 1. ทักทาย & แนะนำตัว",
    desc: "การทักทายแรกพบ ถามชื่อ แนะนำตัว และกล่าวลา",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "你好！", pinyin: "Nǐ hǎo!", th: "สวัสดีครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "你好！我是AI小语，很高兴认识你。", pinyin: "Nǐ hǎo! Wǒ shì AI Xiǎoyǔ, hěn gāoxìng rènshi nǐ.", th: "สวัสดีค่ะ! ฉันคือ AI เสี่ยวอวี่ ยินดีที่ได้รู้จักนะคะ" },
      { sender: "ผู้เรียน", isAI: false, zh: "你叫什么名字？", pinyin: "Nǐ jiào shénme míngzi?", th: "คุณชื่ออะไรเหรอครับ/ค่ะ?" },
      { sender: "AI 小语", isAI: true, zh: "我叫AI小语。你叫什么名字？", pinyin: "Wǒ jiào AI Xiǎoyǔ. Nǐ jiào shénme míngzi?", th: "ฉันชื่อ AI เสี่ยวอวี่ คุณชื่ออะไรเหรอคะ?" },
      { sender: "ผู้เรียน", isAI: false, zh: "我叫李文，我是学生。", pinyin: "Wǒ jiào Lǐ Wén, wǒ shì xuéshēng.", th: "ฉันชื่อหลี่เหวิน เป็นนักเรียนครับ/ค่ะ" },
      { sender: "AI 小语", isAI: true, zh: "李文你好！再见！", pinyin: "Lǐ Wén nǐ hǎo! Zàijiàn!", th: "สวัสดีคุณหลี่เหวินนะคะ! ลาก่อนค่ะ!" }
    ]
  },
  {
    id: "tea",
    title: "🍵 2. ชวนดื่มชา",
    desc: "บทสนทนาถามไถ่และชวนดื่มชา",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "你好吗？", pinyin: "Nǐ hǎo ma?", th: "คุณสบายดีไหมครับ/ค่ะ?" },
      { sender: "AI 小语", isAI: true, zh: "我很好，谢谢你！你想喝茶吗？", pinyin: "Wǒ hěn hǎo, xièxie nǐ! Nǐ xiǎng hē chá ma?", th: "ฉันสบายดีมาก ขอบคุณนะคะ! คุณอยากดื่มชาไหมคะ?" },
      { sender: "ผู้เรียน", isAI: false, zh: "好的，我想喝茶。", pinyin: "Hǎo de, wǒ xiǎng hē chá.", th: "ตกลงครับ/ค่ะ ฉันอยากดื่มชา" },
      { sender: "AI 小语", isAI: true, zh: "给你杯子！请喝茶。", pinyin: "Gěi nǐ bēizi! Qǐng hē chá.", th: "นี่แก้วน้ำค่ะ เชิญดื่มชาได้เลยค่ะ" }
    ]
  },
  {
    id: "courtesy",
    title: "🙏 3. ขอบคุณ & ขอโทษ",
    desc: "การกล่าวขอบคุณ ขอโทษ และตอบรับสุภาพ",
    messages: [
      { sender: "ผู้เรียน", isAI: false, zh: "对不起！", pinyin: "Duìbuqǐ!", th: "ขอโทษครับ/ค่ะ!" },
      { sender: "AI 小语", isAI: true, zh: "没关系！请进！", pinyin: "Méi guānxi! Qǐng jìn!", th: "ไม่เป็นไรเลยค่ะ! เชิญเข้ามาเลยค่ะ" },
      { sender: "ผู้เรียน", isAI: false, zh: "谢谢你，AI小语！", pinyin: "Xièxie nǐ, AI Xiǎoyǔ!", th: "ขอบคุณนะ AI เสี่ยวอวี่!" },
      { sender: "AI 小语", isAI: true, zh: "不客气！没问题！", pinyin: "Bú kèqi! Méi wèntí!", th: "ยินดีค่ะ! ไม่มีปัญหา!" }
    ]
  }
];

export const DIALOGUE_MATCH = [
  { id: 1, q: "你好！", a: "你好！", aTh: "สวัสดี!" },
  { id: 2, q: "谢谢！", a: "不客气！", aTh: "ยินดีค่ะ!" },
  { id: 3, q: "对不起！", a: "没关系！", aTh: "ไม่เป็นไร!" }
];
