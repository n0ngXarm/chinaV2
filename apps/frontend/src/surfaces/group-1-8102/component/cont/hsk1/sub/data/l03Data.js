// Data structures for HSK 1 Lesson 03 (我是中国人 - I'm Chinese)

export const L03_RETROFLEX_INITIALS = [
  { initial: "zh", example: "桌子 (zhuōzi)", py: "zhuōzi", th: "โต๊ะ", note: "ม้วนลิ้นออกเสียง จ-ฉ" },
  { initial: "ch", example: "出租车 (chūzūchē)", py: "chūzūchē", th: "รถแท็กซี่", note: "ม้วนลิ้นพ่นลม ช" },
  { initial: "sh", example: "书 (shū)", py: "shū", th: "หนังสือ", note: "ม้วนลิ้นออกเสียง ษ-ช" },
  { initial: "r", example: "人 (rén)", py: "rén", th: "คน", note: "ม้วนลิ้นออกเสียง ร-ย" },
];

export const L03_DENTAL_INITIALS = [
  { initial: "z", example: "坐 (zuò)", py: "zuò", th: "นั่ง", note: "ปลายลิ้นแตะฟันหน้าล่าง จ" },
  { initial: "c", example: "菜 (cài)", py: "cài", th: "ผัก/อาหาร", note: "ปลายลิ้นแตะฟันพ่นลม ช-ชิ" },
  { initial: "s", example: "三 (sān)", py: "sān", th: "สาม", note: "ปลายลิ้นแตะฟัน ซ" },
];

export const L03_PINYIN_RULES = [
  {
    title: "1. สระกึ่งเสียดแทรก i [ʅ/ɿ]",
    description: "เมื่อผสมกับ zh, ch, sh, r, z, c, s ตัวสระ i จะออกเสียงเฉพาะม้วนลิ้น/แตะฟัน ไม่ใช่ออกเสียง อี [i] แบบปกติ",
    examples: [
      { orig: "zhi", py: "zhī", zh: "只", th: "ตัว (ลักษณนาม)" },
      { orig: "chi", py: "chī", zh: "吃", th: "กิน" },
      { orig: "shi", py: "shì", zh: "是", th: "เป็น / คือ" },
      { orig: "ri", py: "rì", zh: "日", th: "วัน / อาทิตย์" },
      { orig: "zi", py: "zì", zh: "字", th: "อักษร" },
      { orig: "ci", py: "cì", zh: "次", th: "ครั้ง" },
      { orig: "si", py: "sì", zh: "四", th: "สี่" },
    ]
  },
  {
    title: "2. สระกลุ่มขึ้นต้นด้วย u เมื่อเป็นพยางค์เดี่ยว (u -> w)",
    description: "สระขึ้นต้นด้วย u เมื่อไม่มีพยัญชนะต้น จะเปลี่ยน u เป็น w เสมอ",
    examples: [
      { orig: "ua ➔ wa", py: "wā", zh: "蛙", th: "กบ" },
      { orig: "uo ➔ wo", py: "wǒ", zh: "我", th: "ฉัน / ผม" },
      { orig: "uei ➔ wei", py: "wèi", zh: "喂", th: "ฮัลโหล" },
      { orig: "uen ➔ wen", py: "wén", zh: "文", th: "อักษร / ภาษา" },
    ]
  },
  {
    title: "3. กฎลดรูปสระ uei ➔ ui และ uen ➔ un",
    description: "เมื่อผสมกับพยัญชนะต้น จะตัดตัว e ตรงกลางออกและเขียนรูปย่อเป็น ui และ un",
    examples: [
      { orig: "sh + uei", py: "shuǐ", zh: "水", th: "น้ำ" },
      { orig: "z + uei", py: "zuǐ", zh: "嘴", th: "ปาก" },
      { orig: "ch + uen", py: "chūn", zh: "春", th: "ฤดูใบไม้ผลิ" },
      { orig: "c + uen", py: "cūn", zh: "村", th: "หมู่บ้าน" },
    ]
  }
];

export const L03_VOCAB_GROUPS = {
  main: [
    { id: "ren", word: "人", pinyin: "rén", th: "คน", en: "Person", emoji: "🧑" },
    { id: "zuo", word: "坐", pinyin: "zuò", th: "นั่ง", en: "Sit", emoji: "🪑" },
    { id: "cai", word: "菜", pinyin: "cài", th: "ผัก / อาหาร", en: "Vegetable / Dish", emoji: "🥗" },
    { id: "shu", word: "书", pinyin: "shū", th: "หนังสือ", en: "Book", emoji: "📖" },
    { id: "shouji", word: "手机", pinyin: "shǒujī", th: "มือถือ", en: "Mobile Phone", emoji: "📱" },
    { id: "yisheng", word: "医生", pinyin: "yīshēng", th: "หมอ", en: "Doctor", emoji: "👨‍⚕️" },
    { id: "zhuozi", word: "桌子", pinyin: "zhuōzi", th: "โต๊ะ", en: "Table", emoji: "🛋️" },
    { id: "chuzuche", word: "出租车", pinyin: "chūzūchē", th: "รถแท็กซี่", en: "Taxi", emoji: "🚕" },
  ],
  ui_un: [
    { id: "chun", word: "春", pinyin: "chūn", th: "ฤดูใบไม้ผลิ", en: "Spring", emoji: "🌸" },
    { id: "cun", word: "村", pinyin: "cūn", th: "หมู่บ้าน", en: "Village", emoji: "🏡" },
    { id: "shui", word: "睡", pinyin: "shuì", th: "นอนหลับ", en: "Sleep", emoji: "😴" },
    { id: "zui", word: "嘴", pinyin: "zuǐ", th: "ปาก", en: "Mouth", emoji: "👄" },
  ]
};

export const L03_GRAMMAR = [
  {
    title: "1. โครงสร้างการบอกสัญชาติ: 我是 + [ประเทศ] + 人",
    pattern: "我是 + [Country] + 人",
    explanation: "ใช้ในการบอกสัญชาติของตนเองหรือผู้อื่น",
    examples: [
      { zh: "我是中国人。", py: "Wǒ shì Zhōngguó rén.", th: "ฉันเป็นคนจีน" },
      { zh: "我是泰国人。你也是泰国人吗？", py: "Wǒ shì Tàiguó rén. Nǐ yě shì Tàiguó rén ma?", th: "ฉันเป็นคนไทย คุณก็เป็นคนไทยด้วยไหม?" }
    ]
  },
  {
    title: "2. การระบุความเป็นเจ้าของ: [สรรพนาม/นาม] + de + [คำนาม]",
    pattern: "A + de + B (ของ)",
    explanation: "แสดงความเป็นเจ้าของ (ในภาษาพูดที่เป็นกันเอง สามารถละคำว่า de ได้ เช่น 我女朋友)",
    examples: [
      { zh: "这是我的手机。", py: "Zhè shì wǒ de shǒujī.", th: "นี่คือโทรศัพท์มือถือของฉัน" },
      { zh: "王老师是你的中文老师吗？", py: "Wáng lǎoshī shì nǐ de Zhōngwén lǎoshī ma?", th: "อาจารย์หวังเป็นครูสอนภาษาจีนของคุณใช่ไหม?" },
      { zh: "这是我女朋友。", py: "Zhè shì wǒ nǚpéngyou.", th: "นี่คือแฟนสาวของฉัน (ละ de)" }
    ]
  }
];

export const L03_SCENARIOS = [
  {
    id: 1,
    type: "cafe_nationality",
    badge: "☕ Campus Cafe Dialogue",
    title: "สถานการณ์ 1: การบอกสัญชาติของตนเอง",
    desc: "บทสนทนาถาม-ตอบสัญชาติระหว่างเพื่อนนักศึกษาในร้านกาแฟ",
    bgGradient: "from-amber-900/40 via-orange-900/30 to-slate-900",
    lines: [
      { speaker: "A", name: "มารี (Marie)", zh: "你好！你是哪国人？", pinyin: "Nǐ hǎo! Nǐ shì nǎ guó rén?", th: "สวัสดี! คุณเป็นคนประเทศไหน?", en: "Hello! Which country are you from?" },
      { speaker: "B", name: "หลี่เวิน (Li Wen)", zh: "你好！我是中国人。你呢？", pinyin: "Nǐ hǎo! Wǒ shì Zhōngguó rén. Nǐ ne?", th: "สวัสดี! ฉันเป็นคนจีน แล้วคุณล่ะ?", en: "Hello! I am Chinese. And you?" },
      { speaker: "A", name: "มารี (Marie)", zh: "我是法国人。很高兴认识你！", pinyin: "Wǒ shì Fǎguó rén. Hěn gāoxìng rènshi nǐ!", th: "ฉันเป็นคนฝรั่งเศส ยินดีที่ได้รู้จักนะ!", en: "I am French. Nice to meet you!" },
      { speaker: "B", name: "หลี่เวิน (Li Wen)", zh: "认识你我也很高兴！", pinyin: "Rènshi nǐ wǒ yě hěn gāoxìng!", th: "ยินดีที่ได้รู้จักเธอเช่นกันนะ!", en: "Nice to meet you too!" }
    ],
    quizzes: [
      {
        id: "s1_q1",
        q: "เมื่อต้องการถามว่า 'คุณเป็นคนประเทศไหน?' ต้องใช้ประโยคใด?",
        options: [
          { zh: "你是哪国人？", py: "Nǐ shì nǎ guó rén?", th: "คุณเป็นคนประเทศไหน?" },
          { zh: "你叫什么名字？", py: "Nǐ jiào shénme míngzi?", th: "คุณชื่ออะไร?" },
          { zh: "你好吗？", py: "Nǐ hǎo ma?", th: "คุณสบายดีไหม?" },
          { zh: "老师再见！", py: "Lǎoshī zàijiàn!", th: "ลาก่อนคุณครู" }
        ],
        answer: 0
      }
    ]
  },
  {
    id: 2,
    type: "campus_girlfriend",
    badge: "🌸 Campus Path Walk",
    title: "สถานการณ์ 2: การแนะนำแฟนสาวให้เพื่อนรู้จัก",
    desc: "การทักทายและแนะนำบุคคลสำคัญบนทางเดินในมหาวิทยาลัย",
    bgGradient: "from-pink-900/40 via-rose-900/30 to-slate-900",
    lines: [
      { speaker: "A", name: "หวังหมิง (Wang Ming)", zh: "王老师，你好！这是我女朋友。", pinyin: "Wáng lǎoshī, nǐ hǎo! Zhè shì wǒ nǚpéngyou.", th: "อาจารย์หวังสวัสดีครับ! นี่คือแฟนสาวของผมครับ", en: "Hello Teacher Wang! This is my girlfriend." },
      { speaker: "B", name: "แฟนสาว (Girlfriend)", zh: "老师好！我叫白家月。", pinyin: "Lǎoshī hǎo! Wǒ jiào Bái Jiāyuè.", th: "สวัสดีค่ะคุณครู! หนูชื่อป๋ายเจียเยว่ค่ะ", en: "Hello Teacher! My name is Bai Jiayue." },
      { speaker: "C", name: "อาจารย์หวัง (Teacher Wang)", zh: "你好！很高兴认识你。", pinyin: "Nǐ hǎo! Hěn gāoxìng rènshi nǐ.", th: "สวัสดีจ้ะ! ยินดีที่ได้รู้จักนะ", en: "Hello! Nice to meet you." },
      { speaker: "B", name: "แฟนสาว (Girlfriend)", zh: "认识您我也很高兴！", pinyin: "Rènshi nín wǒ yě hěn gāoxìng!", th: "ยินดีที่ได้รู้จักคุณครูเช่นกันค่ะ!", en: "Nice to meet you too!" }
    ],
    quizzes: [
      {
        id: "s2_q1",
        q: "ประโยค 'นี่คือแฟนสาวของฉัน' พูดเป็นภาษาจีนว่าอย่างไร?",
        options: [
          { zh: "这是我女朋友。", py: "Zhè shì wǒ nǚpéngyou.", th: "นี่คือแฟนสาวของฉัน" },
          { zh: "我是医生。", py: "Wǒ shì yīshēng.", th: "ฉันเป็นหมอ" },
          { zh: "这是出租车。", py: "Zhè shì chūzūchē.", th: "นี่คือรถแท็กซี่" },
          { zh: "我工作不忙。", py: "Wǒ gōngzuò bù máng.", th: "งานฉันไม่ยุ่ง" }
        ],
        answer: 0
      }
    ]
  },
  {
    id: 3,
    type: "photo_teacher",
    badge: "📱 Photo Sharing",
    title: "สถานการณ์ 3: การถามถึงครูสอนภาษาจีน",
    desc: "เปิดรูปในมือถือดูและถามความสัมพันธ์อาจารย์ภาษาจีน",
    bgGradient: "from-indigo-900/40 via-purple-900/30 to-slate-900",
    lines: [
      { speaker: "A", name: "เพื่อน A", zh: "王老师是你的中文老师吗？", pinyin: "Wáng lǎoshī shì nǐ de Zhōngwén lǎoshī ma?", th: "อาจารย์หวังเป็นครูสอนภาษาจีนของคุณใช่ไหม?", en: "Is Teacher Wang your Chinese teacher?" },
      { speaker: "B", name: "เพื่อน B", zh: "是的，她是我的中文老师。", pinyin: "Shì de, tā shì wǒ de Zhōngwén lǎoshī.", th: "ใช่แล้ว ท่านเป็นครูสอนภาษาจีนของฉันเอง", en: "Yes, she is my Chinese teacher." },
      { speaker: "A", name: "เพื่อน A", zh: "她是哪国人？", pinyin: "Tā shì nǎ guó rén?", th: "ท่านเป็นคนประเทศไหนเหรอ?", en: "Which country is she from?" },
      { speaker: "B", name: "เพื่อน B", zh: "她是中国人，人很好！", pinyin: "Tā shì Zhōngguó rén, rén hěn hǎo!", th: "ท่านเป็นคนจีน และเป็นคนดีมากเลย!", en: "She is Chinese, and a very nice person!" }
    ],
    quizzes: [
      {
        id: "s3_q1",
        q: "คำว่า 'ของฉัน' ในประโยค 'ครูสอนภาษาจีนของฉัน' คือคำว่าอะไร?",
        options: [
          { zh: "我的 (wǒ de)", py: "wǒ de", th: "ของฉัน" },
          { zh: "你的 (nǐ de)", py: "nǐ de", th: "ของคุณ" },
          { zh: "他的 (tā de)", py: "tā de", th: "ของเขา" },
          { zh: "好的 (hǎo de)", py: "hǎo de", th: "ตกลง/โอเค" }
        ],
        answer: 0
      }
    ]
  },
  {
    id: 4,
    type: "office_phone",
    badge: "📞 Office Call Scenario",
    title: "สถานการณ์ 4: การโทรศัพท์ไถ่ถามเรื่องงาน",
    desc: "การคุยโทรศัพท์ถามสารทุกข์สุกดิบและการทำงาน",
    bgGradient: "from-cyan-900/40 via-blue-900/30 to-slate-900",
    lines: [
      { speaker: "A", name: "เพื่อน A", zh: "喂，你工作忙吗？", pinyin: "Wèi, nǐ gōngzuò máng ma?", th: "ฮัลโหล งานของคุณยุ่งไหม?", en: "Hello, are you busy with work?" },
      { speaker: "B", name: "เพื่อน B (พนักงาน)", zh: "喂！我不忙，你呢？", pinyin: "Wèi! Wǒ bù máng, nǐ ne?", th: "ฮัลโหล! ฉันไม่ยุ่งหรอก แล้วคุณล่ะ?", en: "Hello! I'm not busy, how about you?" },
      { speaker: "A", name: "เพื่อน A", zh: "我也工作不忙。出来喝茶吧！", pinyin: "Wǒ yě gōngzuò bù máng. Chūlái hē chá ba!", th: "ฉันก็งานไม่ยุ่งเหมือนกัน ออกมาดื่มชากันเถอะ!", en: "I'm not busy either. Let's get tea!" },
      { speaker: "B", name: "เพื่อน B (พนักงาน)", zh: "太好了，一会儿见！", pinyin: "Tài hǎo le, yíhuìr jiàn!", th: "เยี่ยมไปเลย อีกสักครู่เจอกันนะ!", en: "Great, see you in a bit!" }
    ],
    quizzes: [
      {
        id: "s4_q1",
        q: "คำว่า '不忙' (bù máng) แปลว่าอะไร?",
        options: [
          { zh: "ไม่ยุ่ง", py: "bù máng", th: "ไม่ยุ่ง" },
          { zh: "ยุ่งมาก", py: "hěn máng", th: "ยุ่งมาก" },
          { zh: "เหนื่อยมาก", py: "hěn lěi", th: "เหนื่อยมาก" },
          { zh: "สบายดี", py: "hěn hǎo", th: "สบายดี" }
        ],
        answer: 0
      }
    ]
  }
];

export const L03_PRACTICE_EXERCISES = {
  part1: [
    { id: "p1_1", sound: "zhān", pinyin: "zhān", options: ["zh", "z", "ch"], answer: "zh", hint: "_ ān ➔ zhān" },
    { id: "p1_2", sound: "chǒu", pinyin: "chǒu", options: ["ch", "c", "sh"], answer: "ch", hint: "_ ǒu ➔ chǒu" },
    { id: "p1_3", sound: "shèng", pinyin: "shèng", options: ["sh", "s", "r"], answer: "sh", hint: "_ èng ➔ shèng" },
    { id: "p1_4", sound: "rén", pinyin: "rén", options: ["r", "l", "sh"], answer: "r", hint: "_ én ➔ rén" },
    { id: "p1_5", sound: "zuò", pinyin: "zuò", options: ["z", "zh", "c"], answer: "z", hint: "_ uò ➔ zuò" },
    { id: "p1_6", sound: "cài", pinyin: "cài", options: ["c", "ch", "s"], answer: "c", hint: "_ ài ➔ cài" },
  ],
  part2: [
    { id: "p2_1", word: "ren", choices: ["rēn", "rén", "rěn", "rèn"], answer: 1, correctDisplay: "rén" },
    { id: "p2_2", word: "shu", choices: ["shū", "shú", "shǔ", "shù"], answer: 0, correctDisplay: "shū" },
    { id: "p2_3", word: "zui", choices: ["zuī", "zuí", "zuǐ", "zuì"], answer: 2, correctDisplay: "zuǐ" },
    { id: "p2_4", word: "chun", choices: ["chūn", "chún", "chǔn", "chùn"], answer: 0, correctDisplay: "chūn" },
    { id: "p2_5", word: "shui", choices: ["shuī", "shuí", "shuǐ", "shuì"], answer: 3, correctDisplay: "shuì" },
    { id: "p2_6", word: "zuo", choices: ["zuō", "zuó", "zuǒ", "zuò"], answer: 3, correctDisplay: "zuò" }
  ],
  part3: [
    {
      id: "p3_1",
      scenario: "1. นั่งคุยตอบรับสัญชาติกับเพื่อนในร้านกาแฟอย่างอบอุ่น",
      imgAsset: "l03_p3_1_nationality_clean_1785752898183.jpg",
      options: [
        { zh: "我是中国人。你呢？", py: "Wǒ shì Zhōngguó rén. Nǐ ne?", th: "ฉันเป็นคนจีน แล้วคุณล่ะ?" },
        { zh: "这是我女朋友。", py: "Zhè shì wǒ nǚpéngyou.", th: "นี่คือแฟนสาวของฉัน" },
        { zh: "王老师是你的中文老师吗？", py: "Wáng lǎoshī shì nǐ de Zhōngwén lǎoshī ma?", th: "อาจารย์หวังเป็นครูสอนภาษาจีนของคุณใช่ไหม?" },
        { zh: "喂，你工作忙吗？", py: "Wèi, nǐ gōngzuò máng ma?", th: "ฮัลโหล งานยุ่งไหม?" }
      ],
      answer: 0
    },
    {
      id: "p3_2",
      scenario: "2. เดินทักทายและพาแฟนสาวมาแนะนำให้เพื่อนรู้จัก",
      imgAsset: "l03_p3_2_girlfriend_clean_1785752909024.jpg",
      options: [
        { zh: "这是我女朋友。", py: "Zhè shì wǒ nǚpéngyou.", th: "นี่คือแฟนสาวของฉัน" },
        { zh: "我是法国人。", py: "Wǒ shì Fǎguó rén.", th: "ฉันเป็นคนฝรั่งเศส" },
        { zh: "我工作不忙。", py: "Wǒ gōngzuò bù máng.", th: "งานฉันไม่ยุ่ง" },
        { zh: "老师，再见！", py: "Lǎoshī, zàijiàn!", th: "คุณครูครับ/ค่ะ ลาก่อน!" }
      ],
      answer: 0
    },
    {
      id: "p3_3",
      scenario: "3. เปิดรูปครูสอนภาษาจีนในมือถือดูและถามความสัมพันธ์",
      imgAsset: "l03_p3_3_teacher_clean_1785752919431.jpg",
      options: [
        { zh: "王老师是你的中文老师吗？", py: "Wáng lǎoshī shì nǐ de Zhōngwén lǎoshī ma?", th: "อาจารย์หวังเป็นครูสอนภาษาจีนของคุณใช่ไหม?" },
        { zh: "我是中国人。", py: "Wǒ shì Zhōngguó rén.", th: "ฉันเป็นคนจีน" },
        { zh: "对不起。", py: "Duìbuqǐ.", th: "ขอโทษครับ/ค่ะ" },
        { zh: "很高兴认识你。", py: "Hěn gāoxìng rènshi nǐ.", th: "ยินดีที่ได้รู้จัก" }
      ],
      answer: 0
    },
    {
      id: "p3_4",
      scenario: "4. นั่งที่โต๊ะทำงานในออฟฟิศแล้วโทรคุยถามสารทุกข์สุกดิบเรื่องงาน",
      imgAsset: "l03_p3_4_work_clean_1785752929540.jpg",
      options: [
        { zh: "喂，你工作忙吗？", py: "Wèi, nǐ gōngzuò máng ma?", th: "ฮัลโหล งานยุ่งไหม?" },
        { zh: "大家好，我叫白家月。", py: "Dàjiā hǎo, wǒ jiào Bái Jiāyuè.", th: "สวัสดีทุกคน ฉันชื่อป๋ายเจียเยว่" },
        { zh: "认识你我也很高兴。", py: "Rènshi nǐ wǒ yě hěn gāoxìng.", th: "ยินดีที่ได้รู้จักเธอเช่นกัน" },
        { zh: "老师，再见！", py: "Lǎoshī, zàijiàn!", th: "คุณครูครับ/ค่ะ ลาก่อน!" }
      ],
      answer: 0
    },
    {
      id: "p3_5",
      scenario: "5. ยืนโบกเรียกรถแท็กซี่ข้างถนนในเมืองใหญ่",
      imgAsset: "l03_p3_5_taxi_clean.jpg",
      options: [
        { zh: "这是出租车。我要坐出租车。", py: "Zhè shì chūzūchē. Wǒ yào zuò chūzūchē.", th: "นี่คือรถแท็กซี่ ฉันจะนั่งรถแท็กซี่" },
        { zh: "这是我的手机。", py: "Zhè shì wǒ de shǒujī.", th: "นี่คือโทรศัพท์มือถือของฉัน" },
        { zh: "他是医生。", py: "Tā shì yīshēng.", th: "เขาเป็นหมอ" },
        { zh: "桌子上有书。", py: "Zhuōzi shang yǒu shū.", th: "บนโต๊ะมีหนังสือ" }
      ],
      answer: 0
    },
    {
      id: "p3_6",
      scenario: "6. หมอกำลังตรวจและพูดคุยกับคนไข้ในคลินิก",
      imgAsset: "l03_p3_6_doctor_clean.jpg",
      options: [
        { zh: "他是医生，我是病人。", py: "Tā shì yīshēng, wǒ shì bìngrén.", th: "เขาเป็นหมอ ฉันเป็นคนไข้" },
        { zh: "我是中国人。", py: "Wǒ shì Zhōngguó rén.", th: "ฉันเป็นคนจีน" },
        { zh: "这是我的书。", py: "Zhè shì wǒ de shū.", th: "นี่คือหนังสือของฉัน" },
        { zh: "很高兴认识你。", py: "Hěn gāoxìng rènshi nǐ.", th: "ยินดีที่ได้รู้จัก" }
      ],
      answer: 0
    }
  ]
};
