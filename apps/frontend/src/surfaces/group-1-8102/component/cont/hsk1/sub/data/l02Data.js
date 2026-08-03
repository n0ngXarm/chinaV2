// Data structures for HSK 1 Lesson 02 (我叫李文 - My name is Li Wen)

export const L02_PINYIN_JQX = [
  { initial: "j", finals: ["i", "ü", "ia", "ie", "iao", "iu (iou)", "ian", "in", "iang", "ing", "iong", "üe", "üan", "ün"] },
  { initial: "q", finals: ["i", "ü", "ia", "ie", "iao", "iu (iou)", "ian", "in", "iang", "ing", "iong", "üe", "üan", "ün"] },
  { initial: "x", finals: ["i", "ü", "ia", "ie", "iao", "iu (iou)", "ian", "in", "iang", "ing", "iong", "üe", "üan", "ün"] },
];

export const L02_PINYIN_RULES = [
  {
    title: "1. สระ i, u, ü เมื่อเป็นพยางค์เดี่ยว (Independent Syllables)",
    examples: [
      { orig: "i", rule: "i ➔ yi", zh: "一", py: "yī", th: "หนึ่ง" },
      { orig: "u", rule: "u ➔ wu", zh: "五", py: "wǔ", th: "ห้า" },
      { orig: "ü", rule: "ü ➔ yu (ตัดจุดสองจุดออก)", zh: "雨", py: "yǔ", th: "ฝน" },
    ]
  },
  {
    title: "2. กฎของพยัญชนะ j, q, x กับสระ ü (Magic Dots Rule)",
    description: "เมื่อ j, q, x ผสมกับสระ ü จะต้องตัดจุดสองจุดด้านบนออกและเขียนในรูป u เสมอ",
    examples: [
      { orig: "j + ü", rule: "ju", zh: "句", py: "jù", th: "ประโยค" },
      { orig: "q + ü", rule: "qu", zh: "七 (qī) / 去 (qù)", py: "qù", th: "ไป" },
      { orig: "x + ü", rule: "xu", zh: "许", py: "xǔ", th: "อนุญาต" },
    ]
  },
  {
    title: "3. กฎของสระ iou (iou -> you / iu)",
    description: "เมื่อเป็นพยางค์เดี่ยวเขียนเป็น you แต่เมื่อผสมพยัญชนะต้นจะลดรูปเป็น iu และวางวรรณยุกต์บน u เสมอ",
    examples: [
      { orig: "iou (พยางค์เดี่ยว)", rule: "you", zh: "有", py: "yǒu", th: "มี" },
      { orig: "j + iou", rule: "jiu", zh: "九", py: "jiǔ", th: "เก้า" },
      { orig: "n + iou + nai", rule: "niúnǎi", zh: "牛奶", py: "niúnǎi", th: "นมวัว" },
    ]
  }
];

export const L02_VOCAB_GROUPS = {
  main: [
    { id: "ji", word: "鸡", pinyin: "jī", th: "ไก่", en: "Chicken", emoji: "🐔" },
    { id: "qi", word: "七", pinyin: "qī", th: "เจ็ด", en: "Seven", emoji: "7️⃣" },
    { id: "xie", word: "写", pinyin: "xiě", th: "เขียน", en: "Write", emoji: "✍️" },
    { id: "qing", word: "请", pinyin: "qǐng", th: "เชิญ / กรุณา", en: "Please", emoji: "🙏" },
    { id: "zaijian", word: "再见", pinyin: "zàijiàn", th: "ลาก่อน / พบกันใหม่", en: "Goodbye", emoji: "👋" },
    { id: "xiexie", word: "谢谢", pinyin: "xièxie", th: "ขอบคุณ", en: "Thank you", emoji: "💐" },
    { id: "xingqi", word: "星期", pinyin: "xīngqī", th: "สัปดาห์", en: "Week", emoji: "📅" },
    { id: "gaoxing", word: "高兴", pinyin: "gāoxìng", th: "ดีใจ / มีความสุข", en: "Happy / Glad", emoji: "😄" },
  ],
  spelling: [
    { id: "yu", word: "雨", pinyin: "yǔ", th: "ฝน", en: "Rain", emoji: "🌧️" },
    { id: "wu", word: "五", pinyin: "wǔ", th: "ห้า", en: "Five", emoji: "5️⃣" },
    { id: "yi", word: "一", pinyin: "yī", th: "หนึ่ง", en: "One", emoji: "1️⃣" },
    { id: "yizi", word: "椅子", pinyin: "yǐzi", th: "เก้าอี้", en: "Chair", emoji: "🪑" },
  ],
  iu: [
    { id: "jiu", word: "九", pinyin: "jiǔ", th: "เก้า", en: "Nine", emoji: "9️⃣" },
    { id: "pengyou", word: "朋友", pinyin: "péngyou", th: "เพื่อน", en: "Friend", emoji: "🤝" },
    { id: "niunai", word: "牛奶", pinyin: "niúnǎi", th: "นมวัว", en: "Milk", emoji: "🥛" },
    { id: "xiuxi", word: "休息", pinyin: "xiūxi", th: "พักผ่อน", en: "Rest", emoji: "🛋️" },
  ]
};

export const L02_GRAMMAR = [
  {
    title: "1. โครงสร้างการบอกชื่อและแนะนำตนเอง: 我叫 + [ชื่อ]",
    pattern: "我叫 + [Name]",
    explanation: "ใช้ในการบอกชื่อตนเอง แปลว่า 'ฉันชื่อ...' หรือ 'ผมชื่อ...'",
    examples: [
      { zh: "我叫李文。", py: "Wǒ jiào Lǐ Wén.", th: "ฉันชื่อหลี่เวิน" },
      { zh: "大家好，我叫白家月。", py: "Dàjiā hǎo, wǒ jiào Bái Jiāyuè.", th: "สวัสดีทุกคน ฉันชื่อป๋ายเจียเยว่" }
    ]
  },
  {
    title: "2. การแสดงความยินดีที่ได้รู้จัก: 很高兴认识你",
    pattern: "很高兴认识你 / 认识你我也很高兴",
    explanation: "ใช้เมื่อทำความรู้จักกันครั้งแรก โดยตอบกลับด้วยการเพิ่มคำว่า 也 (ยี่ - ก็...ด้วย)",
    examples: [
      { zh: "很高兴认识你。", py: "Hěn gāoxìng rènshi nǐ.", th: "ยินดีที่ได้รู้จักเธอมากนะ" },
      { zh: "认识你我也很高兴。", py: "Rènshi nǐ wǒ yě hěn gāoxìng.", th: "ยินดีที่ได้รู้จักเธอเช่นกันนะ" }
    ]
  },
  {
    title: "3. การขอโทษและการรับคำขอโทษ: 对不起 - 没关系",
    pattern: "A: 对不起。 ➔ B: 没关系。",
    explanation: "เมื่อมีคนพูด ขอโทษ (Duìbuqǐ) ให้ตอบรับว่า ไม่เป็นไร (Méi guānxi)",
    examples: [
      { zh: "对不起。", py: "Duìbuqǐ.", th: "ขอโทษครับ/ค่ะ" },
      { zh: "没关系。", py: "Méi guānxi.", th: "ไม่เป็นไร" }
    ]
  }
];

export const L02_SCENARIOS = [
  {
    id: 1,
    type: "voice_call",
    badge: "🎙️ Voice Call Scenario",
    title: "สถานการณ์ 1: การอำลา (Goodbye Dialogue)",
    desc: "บทสนทนาบอกลาหลังเลิกเรียนระหว่างนักเรียนกับคุณครู",
    bgGradient: "from-amber-900/40 via-purple-900/30 to-slate-900",
    lines: [
      { speaker: "A", name: "นักเรียน (Student)", zh: "老师，再见！", pinyin: "Lǎoshī, zàijiàn!", th: "คุณครูครับ/ค่ะ ลาก่อนครับ/ค่ะ", en: "Goodbye teacher!" },
      { speaker: "B", name: "คุณครู (Teacher)", zh: "再见！明天见。", pinyin: "Zàijiàn! Míngtiān jiàn.", th: "ลาก่อน! พรุ่งนี้เจอกันนะ", en: "Goodbye! See you tomorrow." },
      { speaker: "A", name: "นักเรียน (Student)", zh: "谢谢老师！", pinyin: "Xièxie lǎoshī!", th: "ขอบคุณครับ/ค่ะคุณครู", en: "Thank you teacher!" },
      { speaker: "B", name: "คุณครู (Teacher)", zh: "不客气，路上小心！", pinyin: "Bú kèqi, lùshang xiǎoxīn!", th: "ไม่เป็นไร เดินทางกลับระวังด้วยนะ", en: "You're welcome, take care!" }
    ],
    quizzes: [
      {
        id: "s1_q1",
        q: "เมื่อนักเรียนกล่าว '老师，再见！' คุณครูควรตอบกลับว่าอย่างไร?",
        options: [
          { zh: "再见！明天见。", py: "Zàijiàn! Míngtiān jiàn.", th: "ลาก่อน! พรุ่งนี้เจอกัน" },
          { zh: "对不起！", py: "Duìbuqǐ!", th: "ขอโทษ!" },
          { zh: "谢谢！", py: "Xièxie!", th: "ขอบคุณ!" },
          { zh: "没关系！", py: "Méi guānxi!", th: "ไม่เป็นไร!" }
        ],
        answer: 0
      }
    ]
  },
  {
    id: 2,
    type: "comic_apology",
    badge: "💥 Comic Apology Scene",
    title: "สถานการณ์ 2: การขอโทษและการรับคำขอโทษ",
    desc: "เหตุการณ์เดินชนหรือทำของตกโดยไม่ได้ตั้งใจ",
    bgGradient: "from-rose-900/40 via-red-900/30 to-slate-900",
    lines: [
      { speaker: "A", name: "ผู้ทำของตก (A)", zh: "对不起！", pinyin: "Duìbuqǐ!", th: "ขอโทษครับ/ค่ะ!", en: "Sorry!" },
      { speaker: "B", name: "ผู้รับคำขอโทษ (B)", zh: "没关系。", pinyin: "Méi guānxi.", th: "ไม่เป็นไร", en: "It's okay / No problem." },
      { speaker: "A", name: "ผู้ทำของตก (A)", zh: "这是你的书吗？", pinyin: "Zhè shì nǐ de shū ma?", th: "นี่คือหนังสือของคุณใช่ไหม?", en: "Is this your book?" },
      { speaker: "B", name: "ผู้รับคำขอโทษ (B)", zh: "是的，谢谢你！", pinyin: "Shì de, xièxie nǐ!", th: "ใช่แล้ว ขอบคุณนะ!", en: "Yes, thank you!" }
    ],
    quizzes: [
      {
        id: "s2_q1",
        q: "เมื่อฝ่าย A กล่าว '对不起' (ขอโทษ) ฝ่าย B ควรตอบรับอย่างไรเพื่อมารยาท?",
        options: [
          { zh: "没关系。", py: "Méi guānxi.", th: "ไม่เป็นไร" },
          { zh: "我叫李文。", py: "Wǒ jiào Lǐ Wén.", th: "ฉันชื่อหลี่เวิน" },
          { zh: "再见。", py: "Zàijiàn.", th: "ลาก่อน" },
          { zh: "很高兴认识你。", py: "Hěn gāoxìng rènshi nǐ.", th: "ยินดีที่ได้รู้จัก" }
        ],
        answer: 0
      }
    ]
  },
  {
    id: 3,
    type: "card_exchange",
    badge: "🎴 Digital Card Exchange",
    title: "สถานการณ์ 3: การยินดีที่ได้รู้จัก",
    desc: "การทักทายทำความรู้จักกันในงานกิจกรรมภาษาจีน",
    bgGradient: "from-emerald-900/40 via-teal-900/30 to-slate-900",
    lines: [
      { speaker: "A", name: "เพื่อนใหม่ A", zh: "你好！我叫王明。", pinyin: "Nǐ hǎo! Wǒ jiào Wáng Míng.", th: "สวัสดี! ฉันชื่อหวังหมิง", en: "Hello! My name is Wang Ming." },
      { speaker: "B", name: "เพื่อนใหม่ B", zh: "你好！我叫李文。很高兴认识你。", pinyin: "Nǐ hǎo! Wǒ jiào Lǐ Wén. Hěn gāoxìng rènshi nǐ.", th: "สวัสดี! ฉันชื่อหลี่เวิน ยินดีที่ได้รู้จักนะ", en: "Hello! My name is Li Wen. Nice to meet you." },
      { speaker: "A", name: "เพื่อนใหม่ A", zh: "认识你我也很高兴！", pinyin: "Rènshi nǐ wǒ yě hěn gāoxìng!", th: "ยินดีที่ได้รู้จักเธอเช่นกันนะ!", en: "Nice to meet you too!" },
      { speaker: "B", name: "เพื่อนใหม่ B", zh: "你是学生吗？", pinyin: "Nǐ shì xuéshēng ma?", th: "คุณเป็นนักเรียนไหม?", en: "Are you a student?" }
    ],
    quizzes: [
      {
        id: "s3_q1",
        q: "คำว่า 'también / เช่นกัน' ในประโยค 'ยินดีที่ได้รู้จักเธอเช่นกันนะ' คือคำอักษรใด?",
        options: [
          { zh: "也 (yě)", py: "yě", th: "ก็...ด้วย / เช่นกัน" },
          { zh: "不 (bù)", py: "bù", th: "ไม่" },
          { zh: "很 (hěn)", py: "hěn", th: "มาก" },
          { zh: "我 (wǒ)", py: "wǒ", th: "ฉัน" }
        ],
        answer: 0
      }
    ]
  },
  {
    id: 4,
    type: "classroom_intro",
    badge: "📢 Live Broadcast / Self Intro",
    title: "สถานการณ์ 4: การแนะนำตัวเองกับทุกคน",
    desc: "การยืนแนะนำตัวต่อหน้าเพื่อนๆ ในห้องเรียน",
    bgGradient: "from-blue-900/40 via-indigo-900/30 to-slate-900",
    lines: [
      { speaker: "A", name: "ป๋ายเจียเยว่ (Bai Jiayue)", zh: "大家好，我叫白家月。", pinyin: "Dàjiā hǎo, wǒ jiào Bái Jiāyuè.", th: "สวัสดีทุกคน ฉันชื่อป๋ายเจียเยว่", en: "Hello everyone, my name is Bai Jiayue." },
      { speaker: "B", name: "เพื่อนๆ ในห้อง (Classmates)", zh: "白家月，你好！欢迎你！", pinyin: "Bái Jiāyuè, nǐ hǎo! Huānyíng nǐ!", th: "ป๋ายเจียเยว่ สวัสดีนะ! ยินดีต้อนรับ!", en: "Hello Bai Jiayue! Welcome!" },
      { speaker: "A", name: "ป๋ายเจียเยว่ (Bai Jiayue)", zh: "我是泰国人，很高兴认识大家。", pinyin: "Wǒ shì Tàiguórén, hěn gāoxìng rènshi dàjiā.", th: "ฉันเป็นคนไทย ยินดีที่ได้รู้จักทุกคนนะ", en: "I am Thai, nice to meet everyone." },
      { speaker: "B", name: "เพื่อนๆ ในห้อง (Classmates)", zh: "请坐！", pinyin: "Qǐng zuò!", th: "เชิญนั่งเลย!", en: "Please sit down!" }
    ],
    quizzes: [
      {
        id: "s4_q1",
        q: "คำว่า '大家好' (Dàjiā hǎo) มีความหมายว่าอย่างไร?",
        options: [
          { zh: "สวัสดีทุกคน", py: "Dàjiā hǎo", th: "สวัสดีทุกคน" },
          { zh: "ขอบคุณทุกคน", py: "Xièxie dàjiā", th: "ขอบคุณทุกคน" },
          { zh: "ลาก่อนทุกคน", py: "Dàjiā zàijiàn", th: "ลาก่อนทุกคน" },
          { zh: "ทุกคนสบายดี", py: "Dàjiā dōu hǎo", th: "ทุกคนสบายดี" }
        ],
        answer: 0
      }
    ]
  }
];

export const L02_PRACTICE_EXERCISES = {
  part1: [
    { id: "p1_1", sound: "jián", pinyin: "jián", options: ["j", "q", "x"], answer: "j", hint: "_ ián ➔ jián" },
    { id: "p1_2", sound: "qīn", pinyin: "qīn", options: ["j", "q", "x"], answer: "q", hint: "_ īn ➔ qīn" },
    { id: "p1_3", sound: "xiǎng", pinyin: "xiǎng", options: ["j", "q", "x"], answer: "x", hint: "_ iǎng ➔ xiǎng" },
    { id: "p1_4", sound: "jiào", pinyin: "jiào", options: ["j", "q", "x"], answer: "j", hint: "_ iào ➔ jiào" },
    { id: "p1_5", sound: "qiě", pinyin: "qiě", options: ["j", "q", "x"], answer: "q", hint: "_ iě ➔ qiě" },
    { id: "p1_6", sound: "xǐng", pinyin: "xǐng", options: ["j", "q", "x"], answer: "x", hint: "_ ǐng ➔ xǐng" },
  ],
  part2: [
    { id: "p2_1", word: "xue", choices: ["xūe", "xué", "xǔe", "xuè"], answer: 1, correctDisplay: "xué" },
    { id: "p2_2", word: "jiao", choices: ["jiāo", "jiáo", "jiǎo", "jiào"], answer: 3, correctDisplay: "jiào" },
    { id: "p2_3", word: "qun", choices: ["qūn", "qún", "qǔn", "qùn"], answer: 1, correctDisplay: "qún" },
    { id: "p2_4", word: "jiu", choices: ["jiū", "jiú", "jiǔ", "jiù"], answer: 2, correctDisplay: "jiǔ" },
    { id: "p2_5", word: "xin", choices: ["xīn", "xín", "xǐn", "xìn"], answer: 0, correctDisplay: "xīn" },
    { id: "p2_6", word: "qing", choices: ["qīng", "qíng", "qǐng", "qìng"], answer: 2, correctDisplay: "qǐng" }
  ],
  part3: [
    {
      id: "p3_1",
      scenario: "1. จับมือและโค้งกล่าวอำลาคุณครูหลังจบคาบเรียน",
      imgAsset: "l02_p3_1_goodbye_clean.jpg",
      options: [
        { zh: "老师，再见！", py: "Lǎoshī, zàijiàn!", th: "คุณครูครับ/ค่ะ ลาก่อน!" },
        { zh: "对不起。", py: "Duìbuqǐ.", th: "ขอโทษครับ/ค่ะ" },
        { zh: "很高兴认识你。", py: "Hěn gāoxìng rènshi nǐ.", th: "ยินดีที่ได้รู้จักเธอ" },
        { zh: "大家好，我叫白家月。", py: "Dàjiā hǎo, wǒ jiào Bái Jiāyuè.", th: "สวัสดีทุกคน ฉันชื่อป๋ายเจียเยว่" }
      ],
      answer: 0
    },
    {
      id: "p3_2",
      scenario: "2. ทำหนังสือตกแล้วรีบกล่าวขอโทษเพื่อน",
      imgAsset: "l02_p3_2_apology_clean.jpg",
      options: [
        { zh: "对不起。", py: "Duìbuqǐ.", th: "ขอโทษครับ/ค่ะ" },
        { zh: "再见！", py: "Zàijiàn!", th: "ลาก่อน!" },
        { zh: "谢谢！", py: "Xièxie!", th: "ขอบคุณ!" },
        { zh: "认识你我也很高兴。", py: "Rènshi nǐ wǒ yě hěn gāoxìng.", th: "ยินดีที่ได้รู้จักเธอเช่นกัน" }
      ],
      answer: 0
    },
    {
      id: "p3_3",
      scenario: "3. พบเพื่อนใหม่เป็นครั้งแรกในงานกิจกรรม จับมือและทักทาย",
      imgAsset: "l02_p3_3_meet_clean.jpg",
      options: [
        { zh: "很高兴认识你。", py: "Hěn gāoxìng rènshi nǐ.", th: "ยินดีที่ได้รู้จักเธอ" },
        { zh: "再见！", py: "Zàijiàn!", th: "ลาก่อน!" },
        { zh: "没关系。", py: "Méi guānxi.", th: "ไม่เป็นไร" },
        { zh: "老师，再见！", py: "Lǎoshī, zàijiàn!", th: "คุณครูครับ/ค่ะ ลาก่อน!" }
      ],
      answer: 0
    },
    {
      id: "p3_4",
      scenario: "4. ยืนแนะนำชื่อตัวเองให้เพื่อนๆ ทั้งห้องฟัง",
      imgAsset: "l02_p3_4_intro_clean.jpg",
      options: [
        { zh: "大家好，我叫白家月。", py: "Dàjiā hǎo, wǒ jiào Bái Jiāyuè.", th: "สวัสดีทุกคน ฉันชื่อป๋ายเจียเยว่" },
        { zh: "没关系。", py: "Méi guānxi.", th: "ไม่เป็นไร" },
        { zh: "对不起。", py: "Duìbuqǐ.", th: "ขอโทษครับ/ค่ะ" },
        { zh: "老师，再见！", py: "Lǎoshī, zàijiàn!", th: "คุณครูครับ/ค่ะ ลาก่อน!" }
      ],
      answer: 0
    }
  ]
};
