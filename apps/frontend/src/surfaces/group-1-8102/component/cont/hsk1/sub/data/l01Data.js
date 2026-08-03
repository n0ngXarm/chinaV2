// Data structures for HSK 1 Lesson 01 (AI小语，你好！)

export const HAS_IMAGE = ["cha", "gou", "mao", "beizi", "xuesheng"];

export const ESSENTIAL_20_PHRASES = [
  { id: 1, category: "greeting", zh: "你好", pinyin: "nǐ hǎo", th: "สวัสดี", note: "ใช้ทักทายทั่วไปได้ทุกเวลา" },
  { id: 2, category: "greeting", zh: "你好吗？", pinyin: "nǐ hǎo ma?", th: "คุณสบายดีไหม?", note: "ถามสารทุกข์สุขดิบ" },
  { id: 3, category: "greeting", zh: "我很好", pinyin: "wǒ hěn hǎo", th: "ฉันสบายดีมาก", note: "ตอบรับพื้นฐาน" },
  { id: 4, category: "courtesy", zh: "谢谢", pinyin: "xièxie", th: "ขอบคุณ", note: "คำขอบคุณยอดนิยม" },
  { id: 5, category: "courtesy", zh: "不客气", pinyin: "bú kèqi", th: "ยินดีครับ/ค่ะ", note: "ตอบรับขอบคุณ" },
  { id: 6, category: "greeting", zh: "再见", pinyin: "zàijiàn", th: "ลาก่อน", note: "กล่าวลา" },
  { id: 7, category: "courtesy", zh: "对不起", pinyin: "duìbuqǐ", th: "ขอโทษ", note: "แสดงความเสียใจ" },
  { id: 8, category: "courtesy", zh: "没关系", pinyin: "méi guānxi", th: "ไม่เป็นไร", note: "ตอบรับขอโทษ" },
  { id: 9, category: "courtesy", zh: "请问", pinyin: "qǐngwèn", th: "ขอถามหน่อย", note: "ขึ้นต้นถามทาง" },
  { id: 10, category: "intro", zh: "你叫什么名字？", pinyin: "nǐ jiào shénme míngzi?", th: "คุณชื่ออะไร?", note: "ถามชื่อยอดฮิต" },
  { id: 11, category: "intro", zh: "我叫李文", pinyin: "wǒ jiào Lǐ Wén", th: "ฉันชื่อหลี่เหวิน", note: "แนะนำชื่อ" },
  { id: 12, category: "intro", zh: "很高兴认识你", pinyin: "hěn gāoxìng rènshi nǐ", th: "ยินดีที่ได้รู้จัก", note: "เจอกันครั้งแรก" },
  { id: 13, category: "intro", zh: "我是中国人", pinyin: "wǒ shì Zhōngguórén", th: "ฉันเป็นคนจีน", note: "บอกสัญชาติ" },
  { id: 14, category: "intro", zh: "你是哪国人？", pinyin: "nǐ shì nǎ guó rén?", th: "คุณเป็นคนประเทศไหน?", note: "ถามสัญชาติ" },
  { id: 15, category: "greeting", zh: "早上好", pinyin: "zǎoshang hǎo", th: "สวัสดีตอนเช้า", note: "ทักทายช่วงเช้า" },
  { id: 16, category: "greeting", zh: "晚安", pinyin: "wǎn'ān", th: "ราตรีสวัสดิ์", note: "บอกเข้านอน" },
  { id: 17, category: "greeting", zh: "明天见", pinyin: "míngtiān jiàn", th: "พรุ่งนี้เจอกัน", note: "ลานัดพบ" },
  { id: 18, category: "daily", zh: "加油", pinyin: "jiāyóu", th: "สู้ๆ", note: "ให้กำลังใจ" },
  { id: 19, category: "daily", zh: "没问题", pinyin: "méi wèntí", th: "ไม่มีปัญหา", note: "ตกลงง่ายๆ" },
  { id: 20, category: "daily", zh: "好的", pinyin: "hǎo de", th: "ตกลง / โอเค", note: "ตอบรับสั้นๆ" }
];

export const MAIN_20_VOCAB = [
  { id: "cha", word: "茶", pinyin: "chá", th: "ชา", en: "Tea", emoji: "🍵", file: "cha.png" },
  { id: "gou", word: "狗", pinyin: "gǒu", th: "สุนัข", en: "Dog", emoji: "🐕", file: "gou.png" },
  { id: "mao", word: "猫", pinyin: "māo", th: "แมว", en: "Cat", emoji: "🐱", file: "mao.png" },
  { id: "cai", word: "菜", pinyin: "cài", th: "ผัก / อาหาร", en: "Vegetable / Dish", emoji: "🥬" },
  { id: "beizi", word: "杯子", pinyin: "bēizi", th: "แก้วน้ำ", en: "Cup / Glass", emoji: "🥤", file: "beizi.png" },
  { id: "xuesheng", word: "学生", pinyin: "xué shēng", th: "นักเรียน", en: "Student", emoji: "👨‍🎓", file: "xuesheng.png" },
  { id: "laoshi", word: "老师", pinyin: "lǎoshī", th: "ครู", en: "Teacher", emoji: "👩🏫" },
  { id: "jidan", word: "鸡蛋", pinyin: "jīdàn", th: "ไข่ไก่", en: "Egg", emoji: "🥚" },
  { id: "kou", word: "口", pinyin: "kǒu", th: "ปาก", en: "Mouth", emoji: "👄" },
  { id: "fan", word: "饭", pinyin: "fàn", th: "ข้าว", en: "Rice / Meal", emoji: "🍚" },
  { id: "he", word: "喝", pinyin: "hē", th: "ดื่ม", en: "Drink", emoji: "🧃" },
  { id: "er", word: "二", pinyin: "èr", th: "สอง", en: "Two", emoji: "✌️" },
  { id: "nihao", word: "你好", pinyin: "nǐ hǎo", th: "สวัสดี", en: "Hello", emoji: "👋" },
  { id: "pengyou", word: "朋友", pinyin: "péngyou", th: "เพื่อน", en: "Friend", emoji: "🤝" },
  { id: "mianbao", word: "面包", pinyin: "miànbāo", th: "ขนมปัง", en: "Bread", emoji: "🍞" },
  { id: "meimei", word: "妹妹", pinyin: "mèimei", th: "น้องสาว", en: "Younger Sister", emoji: "👧" },
  { id: "fangjian", word: "房间", pinyin: "fángjiān", th: "ห้อง", en: "Room", emoji: "🏠" },
  { id: "baitian", word: "白天", pinyin: "báitiān", th: "กลางวัน", en: "Daytime", emoji: "☀️" },
  { id: "fandian", word: "饭店", pinyin: "fàndiàn", th: "ร้านอาหาร", en: "Restaurant", emoji: "🍽️" },
  { id: "diannao", word: "电脑", pinyin: "diànnǎo", th: "คอมพิวเตอร์", en: "Computer", emoji: "💻" }
];

export const PINYIN_INITIALS = [
  { id: "b", letter: "b", th: "ป (ไม่มีลม)", desc: "ไม่พ่นลม เหมือน ป", example: { zh: "八", py: "bā", th: "แปด" } },
  { id: "p", letter: "p", th: "พ (มีลม)", desc: "พ่นลมแรง เหมือน พ/ผ", example: { zh: "朋友", py: "péngyou", th: "เพื่อน" } },
  { id: "m", letter: "m", th: "ม", desc: "ริมฝีปากทั้งสอง เหมือน ม", example: { zh: "猫", py: "māo", th: "แมว" } },
  { id: "f", letter: "f", th: "ฟ", desc: "ฟันบนจรดริมฝีปากล่าง เหมือน ฟ", example: { zh: "饭", py: "fàn", th: "ข้าว" } },
  { id: "d", letter: "d", th: "ต (ไม่มีลม)", desc: "ไม่พ่นลม เหมือน ต", example: { zh: "大", py: "dà", th: "ใหญ่" } },
  { id: "t", letter: "t", th: "ท (มีลม)", desc: "พ่นลมแรง เหมือน ท/ถ", example: { zh: "他", py: "tā", th: "เขา" } },
  { id: "n", letter: "n", th: "น", desc: "ปลายลิ้นจรดฟัน เหมือน น", example: { zh: "你", py: "nǐ", th: "คุณ" } },
  { id: "l", letter: "l", th: "ล", desc: "ปลายลิ้นจรดเพดาน เหมือน ล", example: { zh: "老师", py: "lǎoshī", th: "ครู" } },
  { id: "g", letter: "g", th: "ก (ไม่มีลม)", desc: "โคนลิ้น ไม่พ่นลม เหมือน ก", example: { zh: "狗", py: "gǒu", th: "สุนัข" } },
  { id: "k", letter: "k", th: "ค (มีลม)", desc: "โคนลิ้น พ่นลมแรง เหมือน ค", example: { zh: "口", py: "kǒu", th: "ปาก" } },
  { id: "h", letter: "h", th: "ฮ", desc: "ลมผ่านลำคอเบาๆ เหมือน ฮ", example: { zh: "喝", py: "hē", th: "ดื่ม" } }
];

export const PINYIN_FINALS = [
  { id: "a", letter: "a", th: "อา", example: { zh: "阿", py: "ā", th: "คำนำหน้าชื่อ" } },
  { id: "o", letter: "o", th: "โอ", example: { zh: "哦", py: "ò", th: "อ่อ/อ้อ" } },
  { id: "e", letter: "e", th: "เออ", example: { zh: "鹅", py: "é", th: "ห่าน" } },
  { id: "i", letter: "i", th: "อี", example: { zh: "一", py: "yī", th: "หนึ่ง" } },
  { id: "u", letter: "u", th: "อู", example: { zh: "五", py: "wǔ", th: "ห้า" } },
  { id: "er", letter: "er", th: "เออ-ร", example: { zh: "二", py: "èr", th: "สอง" } },
  { id: "ai", letter: "ai", th: "ไอ", example: { zh: "爱", py: "ài", th: "รัก" } },
  { id: "ei", letter: "ei", th: "เอย", example: { zh: "杯", py: "bēi", th: "แก้ว" } },
  { id: "ao", letter: "ao", th: "เอา", example: { zh: "好", py: "hǎo", th: "ดี" } },
  { id: "ou", letter: "ou", th: "โอว", example: { zh: "狗", py: "gǒu", th: "สุนัข" } },
  { id: "an", letter: "an", th: "อัน", example: { zh: "饭", py: "fàn", th: "ข้าว" } },
  { id: "en", letter: "en", th: "เอิน", example: { zh: "人", py: "rén", th: "คน" } },
  { id: "ang", letter: "ang", th: "อัง", example: { zh: "房", py: "fáng", th: "ห้อง" } },
  { id: "eng", letter: "eng", th: "เอง", example: { zh: "灯", py: "dēng", th: "หลอดไฟ" } },
  { id: "ong", letter: "ong", th: "โงง", example: { zh: "红", py: "hóng", th: "สีแดง" } }
];

export const SYLLABLE_BA_EXAMPLES = [
  { tone: "一声 ˉ", mark: "bā", zh: "八", th: "แปด (Eight)", desc: "เสียงสูงราบ" },
  { tone: "二声 ˊ", mark: "bá", zh: "拔", th: "ถอน/ดึง (Pull up)", desc: "เสียงขึ้นสูง" },
  { tone: "三声 ˇ", mark: "bǎ", zh: "把", th: "จับ/ลักษณะนาม (Handle)", desc: "กดลงแล้วขึ้น" },
  { tone: "四声 ˋ", mark: "bà", zh: "爸", th: "พ่อ (Dad)", desc: "เสียงตกฮวบ" }
];

export const DIALOGUE_SCENARIOS = [
  {
    id: 1,
    title: "👋 สถานการณ์ 1: ทักทายเพื่อนและแนะนำตัว",
    desc: "การเปิดทักทาย ถามชื่อ แนะนำสัญชาติ และยินดีที่ได้รู้จัก",
    quizzes: [
      {
        id: "q1", at: 0, q: "🗣️ เพื่อน (A) กล่าวต้อนรับ คุณจะตอบว่าอย่างไร?",
        options: [
          { zh: "你好！我是李文，我是学生。", py: "Nǐ hǎo! Wǒ jiào Lǐ Wén, wǒ shì xuéshēng.", th: "สวัสดี! ฉันชื่อหลี่เหวิน ฉันเป็นนักเรียน" },
          { zh: "谢谢！我很好。", py: "Xièxie! Wǒ hěn hǎo.", th: "ขอบคุณ! ฉันสบายดี" },
          { zh: "对不起，我迟到了。", py: "Duìbuqǐ, wǒ chídào le.", th: "ขอโทษ ฉันมาสาย" },
          { zh: "再见，明天见。", py: "Zàijiàn. Míngtiān jiàn.", th: "ลาก่อน พรุ่งนี้เจอกัน" }
        ], answer: 0
      },
      {
        id: "q2", at: 2, q: "🗣️ เพื่อนแนะนำตัวและดีใจที่ได้รู้จัก คุณจะตอบกลับว่าอย่างไร?",
        options: [
          { zh: "我也很高兴认识你！", py: "Wǒ yě hěn gāoxìng rènshi nǐ!", th: "ฉันก็ยินดีที่ได้รู้จักเช่นกัน!" },
          { zh: "我不高兴。", py: "Wǒ bù gāoxìng.", th: "ฉันไม่มีความสุข" },
          { zh: "我想喝水。", py: "Wǒ xiǎng hē shuǐ.", th: "ฉันอยากดื่มน้ำ" },
          { zh: "这是电脑。", py: "Zhè shì diànnǎo.", th: "นี่คือคอมพิวเตอร์" }
        ], answer: 0
      },
      {
        id: "q3", at: 4, q: "🗣️ เพื่อนถามว่าคุณเป็นคนประเทศไหน คุณเป็นคนไทย ควรตอบ?",
        options: [
          { zh: "我是泰国人。你呢？", py: "Wǒ shì Tàiguórén. Nǐ ne?", th: "ฉันเป็นคนไทย แล้วคุณล่ะ?" },
          { zh: "我是中国人。", py: "Wǒ shì Zhōngguórén.", th: "ฉันเป็นคนจีน" },
          { zh: "我是老师。", py: "Wǒ shì lǎoshī.", th: "ฉันเป็นครู" },
          { zh: "我要睡觉了。", py: "Wǒ yào shuìjiào le.", th: "ฉันจะไปนอนแล้ว" }
        ], answer: 0
      },
      {
        id: "q4", at: 6, q: "🗣️ เพื่อนบอกตัวเองเป็นคนจีนทำงานที่ไทย คุณจะตอบกลับ?",
        options: [
          { zh: "太好了！你教我们中文吧。", py: "Tài hǎo le! Nǐ jiāo wǒmen Zhōngwén ba.", th: "เยี่ยมไปเลย! คุณสอนภาษาจีนให้เราเถอะ" },
          { zh: "我想买电脑。", py: "Wǒ xiǎng mǎi diànnǎo.", th: "ฉันอยากซื้อคอมพิวเตอร์" },
          { zh: "再见，老师。", py: "Zàijiàn, lǎoshī.", th: "ลาก่อนคุณครู" },
          { zh: "你叫什么名字？", py: "Nǐ jiào shénme míngzi?", th: "คุณชื่ออะไร?" }
        ], answer: 0
      }
    ],
    lines: [
      { speaker: "A", name: "AI เสี่ยวอวี่", zh: "你好！欢迎来到中文班。", pinyin: "Nǐ hǎo! Huānyíng lái dào Zhōngwén bān.", th: "สวัสดี! ยินดีต้อนรับสู่ชั้นเรียนภาษาจีน", en: "Hello! Welcome to the Chinese class." },
      { speaker: "B", zh: "你好！我是李文，我是学生。", pinyin: "Nǐ hǎo! Wǒ jiào Lǐ Wén, wǒ shì xuéshēng.", th: "สวัสดี! ฉันชื่อหลี่เหวิน ฉันเป็นนักเรียน", en: "Hello! I'm Li Wen, I'm a student." },
      { speaker: "A", zh: "我叫小语，我是老师。很高兴认识你！", pinyin: "Wǒ jiào Xiǎoyǔ, wǒ shì lǎoshī. Hěn gāoxìng rènshi nǐ!", th: "ฉันชื่อเสี่ยวอวี่ ฉันเป็นครู ยินดีที่ได้รู้จัก!", en: "I'm Xiaoyu, I'm a teacher. Nice to meet you!" },
      { speaker: "B", zh: "我也很高兴认识你！", pinyin: "Wǒ yě hěn gāoxìng rènshi nǐ!", th: "ฉันก็ยินดีที่ได้รู้จักเช่นกัน!", en: "Nice to meet you too!" },
      { speaker: "A", zh: "你是哪国人？", pinyin: "Nǐ shì nǎ guó rén?", th: "คุณเป็นคนประเทศไหน?", en: "Which country are you from?" },
      { speaker: "B", zh: "我是泰国人。你呢？", pinyin: "Wǒ shì Tàiguórén. Nǐ ne?", th: "ฉันเป็นคนไทย แล้วคุณล่ะ?", en: "I am Thai. And you?" },
      { speaker: "A", zh: "我是中国人，我现在在泰国工作。", pinyin: "Wǒ shì Zhōngguórén, xiànzài zài Tàiguó gōngzuò.", th: "ฉันเป็นคนจีน ตอนนี้ฉันทำงานที่ไทย", en: "I am Chinese, working in Thailand." },
      { speaker: "B", zh: "太好了！你教我们中文吧。", pinyin: "Tài hǎo le! Nǐ jiāo wǒmen Zhōngwén ba.", th: "เยี่ยมเลย! คุณสอนภาษาจีนให้เราเถอะ", en: "Great! Teach us Chinese." },
      { speaker: "A", zh: "好，我教你们中文。", pinyin: "Hǎo, wǒ jiào nǐmen Zhōngwén.", th: "ได้ ฉันจะสอนภาษาจีนให้", en: "Okay, I'll teach you Chinese." },
      { speaker: "B", zh: "谢谢老师！", pinyin: "Xièxie lǎoshī!", th: "ขอบคุณอาจารย์!", en: "Thank you, teacher!" },
      { speaker: "A", zh: "不客气，我们是好朋友。", pinyin: "Bú kèqi, wǒmen shì hǎo péngyou.", th: "ไม่ต้องเกรงใจ เราเป็นเพื่อนกัน", en: "You're welcome, we are friends." },
      { speaker: "B", zh: "老师，我们今天学什么？", pinyin: "Lǎoshi, wǒmen jīntiān xué shénme?", th: "อาจารย์ วันนี้เราเรียนอะไร?", en: "Teacher, what do we learn today?" },
      { speaker: "A", zh: "我们今天学怎么打招呼。", pinyin: "Wǒmen jīntiān xué zénme dǎ zhāohu.", th: "วันนี้เราเรียนวิธีทักทาย", en: "Today we learn how to greet." },
      { speaker: "B", zh: "好，我们一起学习！加油！", pinyin: "Hǎo, wǒmen yìqǐ xuéxí! Jiāyóu!", th: "ดี เราเรียนด้วยกัน! สู้ๆ!", en: "OK, let's learn together! Go!" }
    ]
  },
  {
    id: 2,
    title: "👥 สถานการณ์ 2: ทักทายกลุ่มและแนะนำสัญชาติ",
    desc: "ทักทายคนหลายคน ถามสัญชาติ และแนะนำเพื่อน",
    quizzes: [
      {
        id: "q1", at: 0, q: "🗣️ ครู (A) ทักทายกลุ่ม '同学们，你们好！' คุณจะตอบว่าอย่างไร?",
        options: [
          { zh: "老师好！", py: "Lǎoshi hǎo!", th: "สวัสดีครับคุณครู!" },
          { zh: "我想喝茶。", py: "Wǒ xiǎng hē chá.", th: "ฉันอยากดื่มชา" },
          { zh: "再见！", py: "Zàijiàn!", th: "ลาก่อน!" },
          { zh: "我饿了。", py: "Wǒ è le.", th: "ฉันหิวแล้ว" }
        ], answer: 0
      },
      {
        id: "q2", at: 2, q: "🗣️ เพื่อนถาม '你们都是朋友吗？' ทุกคนเป็นเพื่อนกัน คุณจะตอบ?",
        options: [
          { zh: "对，我们都是好朋友。", py: "Duì, wǒmen dōu shì hǎo péngyou.", th: "ใช่ ทุกคนเป็นเพื่อนที่ดีกัน" },
          { zh: "我想回家。", py: "Wǒ xiǎng huí jiā.", th: "อยากกลับบ้าน" },
          { zh: "你好，老师。", py: "Nǐ hǎo, lǎoshī.", th: "สวัสดีคุณครู" },
          { zh: "不客气。", py: "Bú kèqi.", th: "ไม่เป็นไร" }
        ], answer: 0
      },
      {
        id: "q3", at: 4, q: "🗣️ เพื่อนถาม '她叫什么名字？' คุณจะแนะนำเพื่อนของคุณ?",
        options: [
          { zh: "她叫玛丽。我们是同学。", py: "Tā jiào Mǎlì. Wǒmen shì tóngxué.", th: "เธอชื่อ玛丽 ихาเป็นเพื่อนร่วมชั้น" },
          { zh: "他是我的电脑。", py: "Tā shì wǒ de diànnǎo.", th: "เขาเป็นคอมของฉัน" },
          { zh: "我很好。", py: "Wǒ hěn hǎo.", th: "ฉันสบายดี" },
          { zh: "我们走吧。", py: "Wǒmen zǒu ba.", th: "เราไปกันเถอะ" }
        ], answer: 0
      },
      {
        id: "q4", at: 8, q: "🗣️ ครูถาม '你们都想学中文吗？' คุณชอบภาษาจีนจะตอบ?",
        options: [
          { zh: "是的，我们都很喜欢中文。", py: "Shì de, wǒmen dōu hěn xǐhuan Zhōngwén.", th: "ใช่ เราทุกคนชอบภาษาจีน" },
          { zh: "不，我不会。", py: "Bù, wǒ bú huì.", th: "ไม่ ฉันไม่สามารถ" },
          { zh: "我要喝茶。", py: "Wǒ yào hē chá.", th: "ฉันอยากดื่มชา" },
          { zh: "对不起。", py: "Duìbuqǐ.", th: "ขอโทษ" }
        ], answer: 0
      }
    ],
    lines: [
      { speaker: "A", zh: "同学们，你们好！", pinyin: "Tóngxuémen, nǐmen hǎo!", th: "สวัสดีทุกคน!", en: "Hello, everyone!" },
      { speaker: "B", zh: "老师好！", pinyin: "Lǎoshi hǎo!", th: "สวัสดีคุณครู!", en: "Hello, teacher!" },
      { speaker: "A", zh: "你们都是朋友吗？", pinyin: "Nǐmen dōu shì péngyou ma?", th: "ทุกคนเป็นเพื่อนกันไหม?", en: "Are you all friends?" },
      { speaker: "B", zh: "对，我们都是好朋友。", pinyin: "Duì, wǒmen dōu shì hǎo péngyou.", th: "ใช่ ทุกคนเป็นเพื่อนที่ดีกัน", en: "Yes, we're all good friends." },
      { speaker: "A", zh: "她叫什么名字？", pinyin: "Tā jiào shénme míngzi?", th: "เธอชื่ออะไร?", en: "What is her name?" },
      { speaker: "B", zh: "她叫玛丽。我们是同学。", pinyin: "Tā jiào Mǎlì. Wǒmen shì tóngxué.", th: "เธอชื่อมาลี เราเป็นเพื่อนร่วมชั้น", en: "She is Mali, we are classmates." },
      { speaker: "A", zh: "她是哪国人？", pinyin: "Tā shì nǎ guó rén?", th: "เธอคนประเทศไหน?", en: "Which country is she from?" },
      { speaker: "B", zh: "她是美国人。", pinyin: "Tā shì Měiguórén.", th: "เธอเป็นคนอเมริกัน", en: "She is American." },
      { speaker: "A", zh: "你们都想学中文吗？", pinyin: "Nǐmen dōu xiǎng xué Zhōngwén ma?", th: "ทุกคนอยากเรียนภาษาจีนไหม?", en: "Do you all want to learn Chinese?" },
      { speaker: "B", zh: "是的，我们都很喜欢中文。", pinyin: "Shì de, wǒmen dōu hěn xǐhuan Zhōngwén.", th: "ใช่ ทุกคนชอบภาษาจีน", en: "Yes, we all like Chinese." },
      { speaker: "A", zh: "那我们一起去上课吧。", pinyin: "Nà wǒmen yìqǐ qù shàngkè ba.", th: "งั้นเราไปเรียนด้วยกันเถอะ", en: "Let's go to class together." },
      { speaker: "B", zh: "好，我们一起。加油！", pinyin: "Hǎo, wǒmen yìqǐ. Jiāyóu!", th: "ได้ ไปด้วยกัน สู้ๆ!", en: "OK, together. Let's go!" }
    ]
  },
  {
    id: 3,
    title: "🍵 สถานการณ์ 3: ชวนดื่มชาและสั่งเครื่องดื่ม",
    desc: "การเช็คเชิญ ถามสิ่งที่อยากดืม และการตอบรับมารยาท",
    quizzes: [
      {
        id: "q1", at: 0, q: "🗣️ เพื่อน (A) เชิญคุณเข้าไปนั่ง คุณจะตอบว่า?",
        options: [
          { zh: "谢谢你！你的房间真大。", py: "Xièxie nǐ! Nǐ de fángjāir hěn dà.", th: "ขอบคุณ! ห้องของคุณใหญ่จัง" },
          { zh: "再见！", py: "Zàijiàn!", th: "ลาก่อน!" },
          { zh: "我是学生。", py: "Wǒ shì xuéshēng.", th: "ฉันเป็นนักเรียน" },
          { zh: "我走了。", py: "Wǒ zǒu le.", th: "ฉันไปแล้ว" }
        ], answer: 0
      },
      {
        id: "q2", at: 2, q: "🗣️ เพื่อนถาม '你想喝什么？茶还是水？' คุณอยากดื่มชา ควรตอบ?",
        options: [
          { zh: "我想喝茶，可以吗？", py: "Wǒ xiǎng hē chá, kěyǐ ma?", th: "ฉันอยากดื่มชา ได้ไหม?" },
          { zh: "我想买电脑。", py: "Wǒ xiǎng mǎi diànnǎo.", th: "อยากซื้อคอมพิวเตอร์" },
          { zh: "你好！", py: "Nǐ hǎo!", th: "สวัสดี!" },
          { zh: "我吃了饭。", py: "Wǒ chī le fàn.", th: "ฉันทานข้าวแล้ว" }
        ], answer: 0
      },
      {
        id: "q3", at: 4, q: "🗣️ เพื่อนบอก '我也喜欢喝茶。' อยากไปดื่มชาด้วยกัน ควรตอบ?",
        options: [
          { zh: "那我们一起去喝茶吧。", py: "Nà wǒmen yìqǐ qù hē chá ba.", th: "งั้นเราไปดื่มชาด้วยกันเถอะ" },
          { zh: "我不想去。", py: "Wǒ bù xiǎng qù.", th: "ฉันไม่อยากไป" },
          { zh: "再见。", py: "Zàijiàn.", th: "ลาก่อน" },
          { zh: "加油。", py: "Jiāyóu.", th: "สู้ๆ" }
        ], answer: 0
      },
      {
        id: "q4", at: 6, q: "🗣️ เพื่อนยื่นชาจีนให้คุณ คุณจะถามรอบ ?",
        options: [
          { zh: "这个茶好喝吗？", py: "Zhège chá hǎo hē ma?", th: "ชานี้อร่อยไหม?" },
          { zh: "这个电脑很好。", py: "Zhège diànnǎo hěn hǎo.", th: "คอมนี้ดี" },
          { zh: "我饿了。", py: "Wǒ è le.", th: "หิว" },
          { zh: "明天见。", py: "Míngtiān jiàn.", th: "พรุ่งนี้เจอกัน" }
        ], answer: 0
      }
    ],
    lines: [
      { speaker: "A", zh: "请进！请坐！", pinyin: "Qǐng jìn! Qǐng zuò!", th: "เชิญเข้า! เชิญนั่ง!", en: "Come in! Please sit!" },
      { speaker: "B", zh: "谢谢你！你的房间真大。", pinyin: "Xièxie nǐ! Nǐ de fángjiān zhēn dà.", th: "ขอบคุณ! ห้องของคุณใหญ่จัง", en: "Thank you! Your room is so big." },
      { speaker: "A", zh: "你想喝什么？茶还是水？", pinyin: "Nǐ xiǎng hē shénme? Chá háishì shuǐ?", th: "อยากดื่มอะไร? ชาหรือน้ำ?", en: "What do you want to drink? Tea or water?" },
      { speaker: "B", zh: "我想喝茶，可以吗？", pinyin: "Wǒ xiǎng hē chá, kě yǐ ma?", th: "อยากดื่มชา ได้ไหม?", en: "I'd like tea, okay?" },
      { speaker: "A", zh: "可以！我也喜欢喝茶。", pinyin: "Kěyǐ! Wǒ yě xǐhuan hē chá.", th: "ได้ ฉันก็ชอบชา", en: "Sure! I like tea too." },
      { speaker: "B", zh: "那我们一起去喝茶吧。", pinyin: "Nà wǒmen yìqǐ qù hē chá ba.", th: "งั้นไปชาด้วยกันเถอะ", en: "Then let's go have tea." },
      { speaker: "A", zh: "好的，这是中国茶。", pinyin: "Hǎo de, zhè shì Zhōngguó chá.", th: "ได้ นี่คือชาจีน", en: "OK, this is Chinese tea." },
      { speaker: "B", zh: "这个茶好喝吗？", pinyin: "Zhège chá hǎo hē ma?", th: "ชานี้อร่อยไหม?", en: "Does this tea taste good?" },
      { speaker: "A", zh: "很好喝，你也喜欢吧。", pinyin: "Hěn hǎo hē, nǐ yě yǐhuan ba.", th: "อร่อยมาก คุณจะชอบมัน", en: "It's delicious, you'll like it." },
      { speaker: "B", zh: "我也喜欢！谢谢你的茶。", pinyin: "Wǒ yě xǐhuan! Xièxie nǐ de chá.", th: "ฉันก็ชอบ! ขอบคุณสำหรับชา", en: "I like it too! Thanks for the tea." },
      { speaker: "A", zh: "你带了杯子吗？", pinyin: "Nǐ dài le bēizi ma?", th: "เอาแก้วมาด้วหรือ?", en: "Did you bring a cup?" },
      { speaker: "B", zh: "有，这是我的杯子。", pinyin: "Yǒu, zhè shì wǒ de bēizi.", th: "มี นี่คือแก้วของฉัน", en: "Yes, this is my cup." },
      { speaker: "A", zh: "杯子很漂亮。", pinyin: "Bēizi hěn piàoliang.", th: "แก้วสวยมาก", en: "The cup is beautiful." },
      { speaker: "B", zh: "谢谢！你是好朋友。", pinyin: "Xièxie! Nǐ shì hǎo péngyou.", th: "ขอบคุณ! คุณเป็นเพื่อนที่ดี", en: "Thanks! You are a good friend." }
    ]
  },
  {
    id: 4,
    title: "🙏 สถานการณ์ 4: การขอบคุณและการตอบรับมารยาท",
    desc: "ช่วยเหลือ ยื่นสิ่งของ และตอบรับมารยาทเมื่อถูกขอบคุณ",
    quizzes: [
      {
        id: "q1", at: 0, q: "🗣️ เพื่อน (A) ถามว่าคอมนี้เป็นของคุณหรือไม่ คุณจะตอบ?",
        options: [
          { zh: "对，这是我的电脑。谢谢！", py: "Duì, zhè shì wǒ de diànnǎo. Xièxie!", th: "ใช่ นี่คือคอมของฉัน ขอบคุณ!" },
          { zh: "我不是。", py: "Wǒ bù shì.", th: "ไม่ใช่ฉัน" },
          { zh: "我想喝茶。", py: "Wǒ xiǎng hē chá.", th: "ฉันอยากดื่มชา" },
          { zh: "再见。", py: "Zàijiàn.", th: "ลาก่อน" }
        ], answer: 0
      },
      {
        id: "q2", at: 2, q: "🗣️ เพื่อนยื่นของบอก '给你。' คุณจะขอบคุณว่าอย่างไร?",
        options: [
          { zh: "你真好，谢谢你！", py: "Nǐ zhēn hǎo, xièxie nǐ!", th: "คุณใจดีมาก ขอบคุณนะ!" },
          { zh: "再见。", py: "Zàijiàn.", th: "ลาก่อน" },
          { zh: "我不开心。", py: "Wǒ bù kāixīn.", th: "ฉันไม่่ไม่มีความสุข" },
          { zh: "你吃饭了吗？", py: "Nǐ chīfàn le ma?", th: "คุณทานข้าวแล้ว?" }
        ], answer: 0
      },
      {
        id: "q3", at: 4, q: "🗣️ เพื่อนบอก '我们是朋友。' คุณอยากช่วยกัน ควรตอบ?",
        options: [
          { zh: "我们可以互相帮助。", py: "Wǒmen kěyǐ hùxiāng bāngzhù.", th: "เราสามารถช่วยเหลือกันได้" },
          { zh: "我想回家。", py: "Wǒ xiǎng huí jiā.", th: "อยากกลับบ้าน" },
          { zh: "这很好。", py: "Zhè hěn hǎo.", th: "นี้ดี" },
          { zh: "我是中国人。", py: "Wǒ shì Zhōngguórén.", th: "ฉันเป็นคนจีน" }
        ], answer: 0
      },
      {
        id: "q4", at: 6, q: "🗣️ เพื่อนบอก '我们是好朋友。' จะถามเรื่องหนังสือเล่มนั้น?",
        options: [
          { zh: "那本书也是你的吗？", py: "Nà běn shū yě shì nǐ de ma?", th: "หนังสือแิมน่คือของคุณหรอก?" },
          { zh: "好的，再见。", py: "Hǎo de, zàijiàn.", th: "ได้ ลาก่อน" },
          { zh: "我饿了。", py: "Wǒ è le.", th: "หิว" },
          { zh: "不客气。", py: "Bú kèqi.", th: "ไม่เป็นไร" }
        ], answer: 0
      }
    ],
    lines: [
      { speaker: "A", zh: "请问，这是你的电脑吗？", pinyin: "Qǐngwèn, zhè shì nǐ de diànnǎo ma?", th: "ขอถาม นี่คอมของคุณไหม?", en: "Excuse me, is this your computer?" },
      { speaker: "B", zh: "对，这是我的电脑。谢谢！", pinyin: "Duì, zhè shì wǒ de diànnǎo. Xièxie!", th: "ใช่ นี่ของฉัน ขอบคุณ!", en: "Yes, mine. Thank you!" },
      { speaker: "A", zh: "不客气！给你。", pinyin: "Bú kèqi! Gěi nǐ.", th: "ไม่เกรงใจ! ให้คุณ", en: "You're welcome! Here you go." },
      { speaker: "B", zh: "你真好，谢谢你。", pinyin: "Nǐ zhēn hǎo, xièxie nǐ.", th: "คุณใจดีมาก ขอบคุณ", en: "You're so kind, thank you." },
      { speaker: "A", zh: "不客气，我们是朋友。", pinyin: "Bú kèqi, wǒmen shì péngyou.", th: "ไม่ต้องเกรงใจ เราเป็นเพื่อนกัน", en: "We are friends." },
      { speaker: "B", zh: "我们可以互相帮助。", pinyin: "Wǒmen kěyǐ hùxiāng bāngzhù.", th: "ช่วยกันได้", en: "We can help each other." },
      { speaker: "A", zh: "当然可以，我们是好朋友。", pinyin: "Dāngrán kěyǐ, wǒmen shì hǎo péngyou.", th: "ได้เลย เราเป็นเพื่อนที่ดี", en: "Of course, we are good friends." },
      { speaker: "B", zh: "那本书也是你的吗？", pinyin: "Nà běn shū yě shì nǐ de ma?", th: "หนังสือเล่มนี้ของคุณด้วย?", en: "Is that book yours too?" },
      { speaker: "A", zh: "不是，那是小李的书。", pinyin: "Bú shì, nà shì xiǎolǐ de shū.", th: "ไม่ใช่ นั่นของหลี่", en: "No, it's Xiao Li's." },
      { speaker: "B", zh: "啊，我明白了，谢谢！", pinyin: "A, wǒ míngbai le, xièxie!", th: "อ่อ แล้วขอบคุณ!", en: "Oh I see, thanks!" },
      { speaker: "A", zh: "不客气，有问题就问。", pinyin: "Bú kèqi, yǒu wèntí jiù wèn.", th: "ไม่เป็นไร มีคำถามถามได้เลย", en: "You're welcome, ask freely." },
      { speaker: "B", zh: "好的，你真是一个好老师。", pinyin: "Hǎo de, nǐ zhēn shì yí gè hǎo lǎoshī.", th: "ได้ คุณเป็นครูที่ดี", en: "OK, you're a great teacher." },
      { speaker: "A", zh: "谢谢你，我们一起学习。", pinyin: "Xièxie nǐ, wǒmen yìqǐ xuéxí.", th: "ขอบคุณ เรามาเรียนด้วยกัน", en: "Thank you, let's study together." }
    ]
  },
  {
    id: 5,
    title: "😅 สถานการณ์ 5: การกล่าวขอโทษและการอภัย",
    desc: "ขอโทษเมื่อทำผิด ให้อภัย และปรับความเข้าใจ",
    quizzes: [
      {
        id: "q1", at: 0, q: "🗣️ เพื่อนขอโทษที่มาสาย คุณควรตอบ?",
        options: [
          { zh: "没关系！请坐吧。", py: "Méi guānxi! Qǐng zuò ba.", th: "ไม่เป็นไร! เชิญนั่ง" },
          { zh: "我不高兴。", py: "Wǒ bù gāoxìng.", th: "ไม่มีความสุข" },
          { zh: "再见。", py: "Zàijiàn.", th: "ลาก่อน" },
          { zh: "我很好。", py: "Wǒ hěn hǎo.", th: "สบายดี" }
        ], answer: 0
      },
      {
        id: "q2", at: 2, q: "🗣️ เพื่อนทำแก้วแตกโดยไม่ได้ตั้งใจคุณจะปลอบ?",
        options: [
          { zh: "没关系，不要紧。", py: "Méi guānxi, bú yàojǐn.", th: "ไม่เป็นไร ไม่ใช่เรื่องใหญ่" },
          { zh: "你迟到了。", py: "Nǐ chídào le.", th: "คุณมาสาย" },
          { zh: "我要走了。", py: "Wǒ yào zǒu le.", th: "ฉันจะไป" },
          { zh: "谢谢你。", py: "Xièxie nǐ.", th: "ขอบคุณ" }
        ], answer: 0
      },
      {
        id: "q3", at: 4, q: "🗣️ เพื่อนขอโทษซ้ำอีก คุณจะบอกว่าไม่เป็นไรจริง ๆ ?",
        options: [
          { zh: "真的没关系，别担心。", py: "Zhēn de méi guānxi, bié dānxīn.", th: "ไม่เป็นไรจริง ๆ ไม่ต้องกังวล" },
          { zh: "对不起。", py: "Duìbuqǐ.", th: "ขอโทษ" },
          { zh: "再见。", py: "Zàijiàn.", th: "ลาก่อน" },
          { zh: "加油。", py: "Jiāyóu.", th: "สู้ๆ" }
        ], answer: 0
      },
      {
        id: "q4", at: 6, q: "🗣️ เพื่อนขอบคุณที่ยกโทษ อะจะแนะนำให้ระวังมากขึ้น?",
        options: [
          { zh: "我们一起小心一点吧。", py: "Wǒmen yìqǐ xiǎoxīn yídiǎn ba.", th: "เรามาระวังกันอีกนิดเถอะ" },
          { zh: "不，我不原谅。", py: "Bù, wǒ bù yuánliàng.", th: "ไม่ ไม่อภัย" },
          { zh: "我走了。", py: "Wǒ zǒu le.", th: "ฉันไปแล้ว" },
          { zh: "你好。", py: "Nǐ hǎo.", th: "สวัสดี" }
        ], answer: 0
      }
    ],
    lines: [
      { speaker: "A", zh: "对不起！我迟到了。", pinyin: "Duìbuqǐ! Wǒ chídào le.", th: "ขอโทษ! ฉันมาสาย", en: "Sorry! I'm late." },
      { speaker: "B", zh: "没关系！请坐吧。", pinyin: "Méi guānxi! Qǐng zuò ba.", th: "ไม่เป็นไร! เชิญนั่ง", en: "OK, please sit." },
      { speaker: "A", zh: "对不起，我不小心打破杯子了。", pinyin: "Duìbuqǐ, wǒ bù xiǎoxīn dǎ pò bēizi le.", th: "ขอโทษ ฉันเผลอทำแก้วแตก", en: "Sorry I broke a cup." },
      { speaker: "B", zh: "没关系，不要紧！", pinyin: "Méi guānxi, bú yàojǐn.", th: "ไม่เป็นไร ไม่ใช่เรื่องใหญ่", en: "No problem, it's fine." },
      { speaker: "A", zh: "真的很抱歉。", pinyin: "Zhēn de hěn bàoqiàn.", th: "ต้องขอโทษจริง ๆ", en: "I'm truly sorry." },
      { speaker: "B", zh: "真的没关系，别担心。", pinyin: "Zhēn de méi guānxi, bié dānxīn.", th: "จริง ๆ ไม่เป็นไร อย่ากังวล", en: "Really, don't worry." },
      { speaker: "A", zh: "你太好心了，谢谢你原谅我！", pinyin: "Nǐ tài hǎoxīn le, xièxie nǐ yuánliàng wǒ!", th: "คุณใจดีจัง ขอบคุณที่ยกโทษ", en: "So kind of you, thanks for forgiving me." },
      { speaker: "B", zh: "我们一起小心一点吧。", pinyin: "Wǒmen yìqǐ xiǎoxīn yídiǎn.", th: "เรามาระวังกันเถอะ", en: "Let's be more careful." },
      { speaker: "A", zh: "好，我会小心的。", pinyin: "Hǎo, wǒ huì xiǎoxīn de.", th: "ได้ ฉันจะระวัง", en: "OK, I'll be careful." },
      { speaker: "B", zh: "没关系，我们继续学习吧。", pinyin: "Méi guānxi, wǒmen jìxù xuéxí ba.", th: "ไม่เป็นไร เรียนต่อกันเถอะ", en: "Let's continue studying." },
      { speaker: "A", zh: "好，我们看看新内容。", pinyin: "Hǎo, wǒmen kànkàn xīn nèiróng.", th: "ได้ เราไปดูเนื้อหาใหม่กันเถอะ", en: "OK, let's look at new content." },
      { speaker: "B", zh: "你真是一个好人，谢谢！", pinyin: "Nǐ zhēn shì yí gè hǎo rén, xièxie!", th: "คุณเป็นคนดีจริง ๆ ขอบคุณ", en: "You are a good person, thanks." }
    ]
  },
  {
    id: 6,
    title: "🤝 สถานการณ์ 6: การร่ำลาและการนัดหมาย",
    desc: "บอกลา นัดเวลา และราตรีสวัสดิ์",
    quizzes: [
      {
        id: "q1", at: 0, q: "🗣️ เพื่อนบอกว่าจะลาแล้ว คุณจะตอบ?",
        options: [
          { zh: "好的，今天我们学习很高兴。", py: "Hǎo de, jīntiān wǒmen xuéxí hěn gāoxìng.", th: "ได้ วันนี้เราเรียนอย่างมีความสุข" },
          { zh: "我想喝茶。", py: "Wǒ xiǎng hē chá.", th: "อยากดื่มชา" },
          { zh: "再见。", py: "Zàijiàn.", th: "ลาก่อน" },
          { zh: "我饿了。", py: "Wǒ è le.", th: "หิว" }
        ], answer: 0
      },
      {
        id: "q2", at: 2, q: "🗣️ เพื่อนบอก '明天见！' คุณจะร่ำลาและบอกระวัง ?",
        options: [
          { zh: "明天见！路上小心。", py: "Míngtiān jiàn! Lùshang xiǎoxīn.", th: "พรุ่งนี้เจอกัน! ระวังทางด้วยนะ" },
          { zh: "晚安。", py: "Wǎn'ān.", th: "ราตรีสวัสดิ์" },
          { zh: "再见。", py: "Zàijiàn.", th: "ลาก่อน" },
          { zh: "加油。", py: "Jiāyóu.", th: "สู้ ๆ" }
        ], answer: 0
      },
      {
        id: "q3", at: 4, q: "🗣️ เพื่อนบอก '再见！' คุณจะกล่าวลากับราตรีสวัสดิ์?",
        options: [
          { zh: "再见！晚安！", py: "Zàijiàn! Wǎn'ān!", th: "ลาก่อน! ราตรีสวัสดิ์" },
          { zh: "早上好。", py: "Zǎoshang hǎo.", th: "สวัสดีตอนเช้า" },
          { zh: "你好。", py: "Nǐ hǎo.", th: "สวัสดี" },
          { zh: "不客气。", py: "Bú kèqi.", th: "ไม่เป็นไร" }
        ], answer: 0
      },
      {
        id: "q4", at: 6, q: "🗣️ เพื่อนบอก '晚安' คุณอยากคุยต่อ จะถามคำ?",
        options: [
          { zh: "老师，我还有一个问题。", py: "Lǎoshī, wǒ hái yǒu yí gè wèntí.", th: "อาจารย์ ฉันยังมีคำถาม" },
          { zh: "我睡了。", py: "Wǒ shuì le.", th: "ฉันนอนแล้ว" },
          { zh: "明天见。", py: "Míngtiān jiàn.", th: "พรุ่งนี้เจอกัน" },
          { zh: "谢谢。", py: "Xièxie.", th: "ขอบคุณ" }
        ], answer: 0
      }
    ],
    lines: [
      { speaker: "A", zh: "时间不早了，我走了。", pinyin: "Shíjiān bù zǎo le, wǒ yào zǒu le.", th: "เวลาไม่ใช่ยังดึก ฉันไปก่อน", en: "It's getting late, I have to go." },
      { speaker: "B", zh: "好的，今天我们学习很高兴。", pinyin: "Hǎo de, jīntiān wǒmen xuéxí hěn gāoxìng.", th: "ตกลง วันนี้เราเรียนอย่างมีความสุข", en: "OK, we learned happily today." },
      { speaker: "A", zh: "我也很高兴，明天见！", pinyin: "Wǒ yě hěn gāoxìng, míngtiān jiàn!", th: "ฉันก็มีความสุขเช่นกัน เจอกันพรุ่งนี้!", en: "I'm happy too, see you tomorrow!" },
      { speaker: "B", zh: "明天见！路上小心。", pinyin: "Míngtiān jiàn! Lùshang xiǎoxīn.", th: "พรุ่งนี้เจอกัน! ระวังด้วยนะ", en: "See you! Take care." },
      { speaker: "A", zh: "好，再见！", pinyin: "Hǎo, zàijiàn!", th: "ลาก่อน!", en: "Goodbye!" },
      { speaker: "B", zh: "再见！晚安！", pinyin: "Zàijiàn! Wǎn'ān!", th: "ลาก่อน! ราตรีสวัสดิ์!", en: "Goodbye! Good night!" },
      { speaker: "A", zh: "晚安，好梦！", pinyin: "Wǎn'ān, hǎo mèng!", th: "ราตรีสวัสดิ์ ฝันดี!", en: "Good night, sweet dreams!" },
      { speaker: "B", zh: "老师，我还有问题。", pinyin: "Lǎoshī, wǒ hái yǒu yí gè wèntí.", th: "อาจารย์ ฉันมีคำถามหนึ่งข้อ", en: "Teacher, I have one more question." },
      { speaker: "A", zh: "请说，什么问题？", pinyin: "Qǐng shuō, shénme wèntí?", th: "เชิญถาม เรื่องอะไร?", en: "Go ahead, what is it?" },
      { speaker: "B", zh: "你明天有空吗？", pinyin: "Nǐ míngtiān yǒukòng ma?", th: "พรุ่งนี้คุณว่างไหม?", en: "Are you free tomorrow?" },
      { speaker: "A", zh: "有时间，明天我们一起学习。", pinyin: "Yǒu shíjiān, míngtiān wǒmen yìqǐ xuéxí.", th: "ว่าง พรุ่งนี้มาเรียนกัน", en: "I'm free, we'll study together tomorrow." },
      { speaker: "B", zh: "太好了，那明天见！", pinyin: "Tài hǎo le, nà míngtiān jiàn!", th: "ดีมาก งั้นพรุ่งนี้เจอกัน!", en: "Great, see you then!" },
      { speaker: "A", zh: "明天见，小心开车。", pinyin: "Míngtiān jiàn, xiǎoxīn kāichē.", th: "พรุ่งนี้เจอกัน ขับรถระวังด้วย", en: "See you, drive carefully." }
    ]
  }
];

export const INITIALS_DATA = [
  { initial: "b", example: "八", pinyin: "bā", th: "แปด" },
  { initial: "p", example: "怕", pinyin: "pà", th: "กลัว" },
  { initial: "m", example: "妈", pinyin: "mā", th: "แม่" },
  { initial: "f", example: "饭", pinyin: "fàn", th: "ข้าว" },
  { initial: "d", example: "大", pinyin: "dà", th: "ใหญ่" },
  { initial: "t", example: "他", pinyin: "tā", th: "เขา" },
  { initial: "n", example: "你", pinyin: "nǐ", th: "คุณ" },
  { initial: "l", example: "老", pinyin: "lǎo", th: "เก่า/แก่" },
  { initial: "g", example: "狗", pinyin: "gǒu", th: "สุนัข" },
  { initial: "k", example: "口", pinyin: "kǒu", th: "ปาก" },
  { initial: "h", example: "喝", pinyin: "hē", th: "ดื่ม" }
];

export const FINALS_DATA = [
  { final: "a", example: "八", pinyin: "bā", th: "แปด" },
  { final: "o", example: "波", pinyin: "bō", th: "คลื่น" },
  { final: "e", example: "喝", pinyin: "hē", th: "ดื่ม" },
  { final: "i", example: "你", pinyin: "nǐ", th: "คุณ" },
  { final: "u", example: "五", pinyin: "wǔ", th: "ห้า" },
  { final: "er", example: "二", pinyin: "èr", th: "สอง" },
  { final: "ai", example: "白", pinyin: "bái", th: "ขาว" },
  { final: "ei", example: "北", pinyin: "běi", th: "เหนือ" },
  { final: "ao", example: "猫", pinyin: "māo", th: "แมว" },
  { final: "ou", example: "狗", pinyin: "gǒu", th: "สุนัข" },
  { final: "an", example: "饭", pinyin: "fàn", th: "ข้าว" },
  { final: "en", example: "们", pinyin: "men", th: "พวก" },
  { final: "ang", example: "房", pinyin: "fáng", th: "ห้อง" },
  { final: "eng", example: "朋", pinyin: "péng", th: "เพื่อน" },
  { final: "ong", example: "东", pinyin: "dōng", th: "ตะวันออก" }
];

export const TONE_DRILL = [
  { id: 1, label: "กลุ่ม ā/á/ǎ/à — b+a สี่เสียง", tones: ["ā","á","ǎ","à"], chars: ["bā (八 แปด)","bá (ศึก)", "bǎ (把 กำ)","bà (爸 พ่อ)"], audioTexts: ["八","拔","把","爸"] },
  { id: 2, label: "กลุ่ม mā/má/mǎ/mà — m+a สี่เสียง", tones: ["mā","má","mǎ","mà"], chars: ["mā (妈 แม่)", "má (麻 ป่าน)", "mǎ (马 ม้า)", "mà (骂 ด่า)"], audioTexts: ["妈","麻","马","骂"] },
  { id: 3, label: "กลุ่ม dā/dá/dǎ/dà — d+a สี่เสียง", tones: ["dā","dá","dǎ","dà"], chars: ["dā (搭 วาง)","dá (答 ตอบ)","dǎ (打 ตี)","dà (大 ใหญ่)"], audioTexts: ["搭","答","打","大"] },
  { id: 4, label: "กลุ่ม kē/kē/kē/kè — k+e สี่เสียง", tones: ["kē","kē","kē","kè"], chars: ["kē (科 สาขา)","ké (壳 เปลือก)","kě (可 ได้)","kè (课 บทเรียน)"], audioTexts: ["科","壳","可","课"] },
  { id: 5, label: "กลุ่ม ér/ěr/èr — er สามเสียง", tones: ["ér","ěr","èr"], chars: ["ér (儿 เด็ก)","ěr (耳 หู)","èr (二 สอง)"], audioTexts: ["儿","耳","二"] }
];

export const TRANSLATION_QUIZ = [
  { id: 1, th: "ชา", answer: "茶", options: [{ zh: "茶", py: "chá" }, { zh: "菜", py: "cài" }, { zh: "饭", py: "fàn" }, { zh: "喝", py: "hē" }] },
  { id: 2, th: "ครู", answer: "老师", options: [{ zh: "学生", py: "xuéshēng" }, { zh: "老师", py: "lǎoshī" }, { zh: "朋友", py: "péngyou" }, { zh: "妹妹", py: "mèimei" }] },
  { id: 3, th: "คอมพิวเตอร์", answer: "电脑", options: [{ zh: "电脑", py: "diànnǎo" }, { zh: "房间", py: "fángjiān" }, { zh: "饭店", py: "fàndiàn" }, { zh: "面包", py: "miànbāo" }] },
  { id: 4, th: "สวัสดี", answer: "你好", options: [{ zh: "再见", py: "zàijiàn" }, { zh: "谢谢", py: "xièxie" }, { zh: "你好", py: "nǐ hǎo" }, { zh: "对不起", py: "duìbuqǐ" }] },
  { id: 5, th: "เพื่อน", answer: "朋友", options: [{ zh: "妹妹", py: "mèimei" }, { zh: "老师", py: "lǎoshī" }, { zh: "学生", py: "xuéshēng" }, { zh: "朋友", py: "péngyou" }] }
];

export const DIALOGUE_MATCH = [
  { id: 1, q: "你好！", qTh: "สวัสดี!", qPy: "Nǐ hǎo!", a: "你好！", aTh: "สวัสดี!", aPy: "Nǐ hǎo!" },
  { id: 2, q: "谢谢！", qTh: "ขอบคุณ!", qPy: "Xièxie!", a: "不客气！", aTh: "ยินดีค่ะ!", aPy: "Bú kèqí!" },
  { id: 3, q: "对不起！", qTh: "ขอโทษ!", qPy: "Duìbuqǐ!", a: "没关系！", aTh: "ไม่เป็นไร!", aPy: "Méi guānxi!" },
  { id: 4, q: "你叫什么名字？", qTh: "คุณชื่ออะไร?", qPy: "Nǐ jiào shénme míngzi?", a: "我叫李文。", aTh: "ฉันชื่อหลี่เหวิน", aPy: "Wǒ jiào Lǐ Wén." },
  { id: 5, q: "你想喝茶吗？", qTh: "อยากดื่มชาไหม?", qPy: "Nǐ xiǎng hē chá ma?", a: "好的，谢谢！", aTh: "ตกลง ขอบคุณค่ะ!", aPy: "Hǎo de, xièxie!" }
];

export const SHUFFLED_ANSWERS = [
  DIALOGUE_MATCH[2],
  DIALOGUE_MATCH[4],
  DIALOGUE_MATCH[0],
  DIALOGUE_MATCH[3],
  DIALOGUE_MATCH[1]
];