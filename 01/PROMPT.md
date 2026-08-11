# PROMPT.md — Master AI Prompt for Group 1 (G1) Educational HTML Mockup

> **คำชี้แจง:** ใช้ Prompt ในไฟล์นี้สำหรับส่งให้ AI Coding Agent (เช่น Claude, Gemini, ChatGPT หรือ Cursor) เพื่อสร้าง **Group 1 Interactive HTML Mockup / Educational Prototype** ธีม *"การทักทาย & แนะนำตัว"* (Martial Arts Theme / สำนักยุทธ์กลุ่ม 1) สำหรับใช้ในการเรียนการสอน โดยวิเคราะห์และอ้างอิงข้อมูลจาก `SUMMARY.md` ของ Group 1 เท่านั้น

---

```markdown
# TASK PROMPT: Generate Interactive Educational HTML Mockup for Group 1 ONLY (Port 8102)

คุณคือ Senior Frontend Developer และ UI/UX Designer 
เป้าหมายของคุณคือสร้าง **Single Page Web Application / Interactive HTML Mockup** สำหรับระบบเรียนภาษาจีนออนไลน์ของ **กลุ่ม 1 (Group 1 - Port 8102)** เท่านั้น ภายใต้ธีม *"การทักทาย & แนะนำตัว"* (问候与自我介绍) สไตล์สำนักยุทธ์จีนประยุกต์ (Martial Arts Theme / Red & Gold Palette)

---

## 1. MOCKUP SCOPE (Strictly Group 1 Only)

* **Target Group:** Group 1 (`group-1-8102` / Port 8102)
* **Glyph Emblem:** "你" (nǐ)
* **Color Theme:** Cinnamon Red (`#d85b47`), Amber Gold (`#f59e0b`), Deep Slate (`#0f172a`, `#1e293b`)
* **Responsible Lessons (8 Lessons):**
  * HSK 1 (5 บท): `hsk1-l1`, `hsk1-l2`, `hsk1-l3`, `hsk1-l12`, `hsk1-l14`
  * HSK 2 (1 บท): `hsk2-l13`
  * HSK 3 (2 บท): `hsk3-l15`, `hsk3-l17`
* ❌ **ห้ามสร้าง UI หรือเนื้อหาของ Group 2, Group 3, Group 4, Group 5 โดยเด็ดขาด**

---

## 2. TECHNICAL REQUIREMENTS & HARD CONSTRAINTS

* **เทคโนโลยี:** HTML5, Vanilla CSS3 (หรือ Tailwind CSS ผ่าน CDN), Vanilla JavaScript (ES6+)
* **ไอคอน & ฟอนต์ (CDN):** 
  * FontAwesome หรือ Lucide Icons ผ่าน CDN
  * Google Fonts (`Noto Sans SC`, `Inter`, `Sarabun`)
* **การรันงาน:** ต้องสามารถเปิดใช้งานด้วยไฟล์ HTML บน Web Browser ได้ทันทีโดยไม่ต้องใช้ Node.js หรือ Build Server
* **HARD CONSTRAINTS:**
  * ❌ ห้ามเรียกใช้ API จริง หรือ Backend Server
  * ❌ ห้ามเชื่อมต่อ Database จริง
  * ❌ ห้ามฝัง Secret, Password, หรือ API Key ใน Code
  * ❌ ห้าม Copy Source Code ลิขสิทธิ์โดยตรง ให้สร้างเป็น Educational Mockup ใหม่

---

## 3. MOCK DATA STRUCTURE (ใน script.js)

กำหนดข้อมูลจำลองสำหรับ Group 1 ให้สอดคล้องกับ `SUMMARY.md` ดังนี้:

```javascript
// ============================================================
// GROUP 1 MOCK DATA (Greetings & Self-Introduction Theme)
// ============================================================

const group1MockData = {
  groupInfo: {
    id: 1,
    name: "สำนักยุทธ์กลุ่ม 1",
    theme: "การทักทาย & แนะนำตัว",
    glyph: "你",
    color: "#d85b47",
    totalLessons: 8,
    totalVocab: 100,
    memberCount: 3,
    levels: ["HSK 1", "HSK 2", "HSK 3"]
  },
  hsk1Lessons: [
    { id: "hsk1-l1", number: 1, titleZh: "AI小语，你好！", titlePinyin: "AI Xiǎoyǔ, nǐ hǎo!", titleTh: "สวัสดีจ้า AI เสี่ยวหวี่!", vocabCount: 13 },
    { id: "hsk1-l2", number: 2, titleZh: "我叫李文", titlePinyin: "Wǒ jiào Lǐ Wén", titleTh: "ฉันชื่อหลี่เหวิน", vocabCount: 15 },
    { id: "hsk1-l3", number: 3, titleZh: "我是中国人", titlePinyin: "Wǒ shì Zhōngguó rén", titleTh: "ฉันเป็นคนจีน", vocabCount: 22 },
    { id: "hsk1-l12", number: 12, titleZh: "昨天下雪了", titlePinyin: "Zuótiān xià xuě le", titleTh: "เมื่อวานหิมะตก", vocabCount: 20 },
    { id: "hsk1-l14", number: 14, titleZh: "我看了一个电影", titlePinyin: "Wǒ kànle yí ge diànyǐng", titleTh: "ฉันดูหนังมาหนึ่งเรื่อง", vocabCount: 18 }
  ],
  hsk2Lessons: [
    { id: "hsk2-l13", number: 13, titleZh: "我们爱上中文课", titlePinyin: "Wǒmen ài shàng Zhōngwén kè", titleTh: "พวกเราหลงรักวิชาภาษาจีน", vocabCount: 25 }
  ],
  hsk3Lessons: [
    { id: "hsk3-l15", number: 15, titleZh: "我是半个南京人", titlePinyin: "Wǒ shì bàn ge Nánjīng rén", titleTh: "ฉันเป็นคนหนานจิงครึ่งหนึ่ง", vocabCount: 30, hasGameSuite: true },
    { id: "hsk3-l17", number: 17, titleZh: "我要多向认真的人学习", titlePinyin: "Wǒ yào duō xiàng rènzhēn de rén xuéxí", titleTh: "ฉันควรเรียนรู้จากคนที่ตั้งใจให้มากขึ้น", vocabCount: 28, hasGameSuite: true }
  ],
  vocabularies: [
    { id: 1, lessonId: "hsk1-l1", hanzi: "你好", pinyin: "nǐ hǎo", thai: "สวัสดี", example: "你好！很高兴认识你。" },
    { id: 2, lessonId: "hsk1-l1", hanzi: "我", pinyin: "wǒ", thai: "ฉัน, ผม", example: "我是学生。" },
    { id: 3, lessonId: "hsk1-l1", hanzi: "叫", pinyin: "jiào", thai: "ชื่อว่า, เรียก", example: "我叫李文。" },
    { id: 4, lessonId: "hsk1-l2", hanzi: "老师", pinyin: "lǎoshī", thai: "คุณครู", example: "他是中文老师。" },
    { id: 5, lessonId: "hsk1-l3", hanzi: "中国人", pinyin: "Zhōngguó rén", thai: "คนจีน", example: "我是中国人。" }
  ],
  miniGames: {
    memoryMatch: [
      { id: 1, hanzi: "你好", thai: "สวัสดี" },
      { id: 2, hanzi: "谢谢", thai: "ขอบคุณ" },
      { id: 3, hanzi: "再见", thai: "ลาก่อน" },
      { id: 4, hanzi: "老师", thai: "คุณครู" }
    ],
    sentenceBuilder: {
      targetSentence: "我是中国人",
      targetThai: "ฉันเป็นคนจีน",
      words: ["中国人", "是", "我"]
    }
  }
};
```

---

## 4. UI & DESIGN SYSTEM GUIDELINES (Group 1 Theme)

1. **Color Palette:**
   * Primary Theme Accent: Crimson Red (`#d85b47`) & Warm Amber Gold (`#f59e0b`)
   * Gradients: `from-red-600 via-amber-600 to-amber-500`
   * Background: Slate Dark (`#0f172a`, `#1e293b`)
   * Glassmorphic Cards: `rgba(30, 41, 59, 0.8)` พร้อม `backdrop-filter: blur(16px)` และขอบ `1px solid rgba(216, 91, 71, 0.3)`
2. **Typography:**
   * Headline: `Noto Sans SC` (ภาษาจีน), `Inter` (อังกฤษ/พินอิน)
   * Thai Content: `Sarabun`
3. **Group 1 Visual Assets / Badges:**
   * Badge "🛡️ สำนักยุทธ์กลุ่ม 1"
   * Tag " Sparkles: การทักทาย & แนะนำตัว"
   * Glyph Accent Character "你"

---

## 5. REQUIRED SCREENS FOR GROUP 1 MOCKUP

### Screen 1: Top Header Navigation & Floating Mobile Bar
* **Desktop Navigation Header:** แสดงตราสัญลักษณ์ "你 สำนักยุทธ์กลุ่ม 1" และแท็บเมนู: `ภาพรวม (Overview)`, `HSK 1 (5 บท)`, `HSK 2 (1 บท)`, `HSK 3 (2 บท)`
* **Mobile Floating Navigation Bar:** แถบ Navigation ลอยด้านล่างสำหรับมือถือ

### Screen 2: Hero Showcase & Stat Cards (Overview Tab)
* **Hero Banner:** ข้อความ *"问候与自我介绍 — เรียนรู้ภาษาจีน HSK 1 - 3 กับกลุ่ม 1"*
* **Stat Cards Matrix:** 4 การ์ดสถิติ (8 บทเรียนรวม, 100+ คำศัพท์ & สำนวน, 3 คนผู้ร่วมพัฒนา, ระดับ HSK 1-3)
* **Level Showcase Cards:** 3 การ์ดเล่ม HSK 1 (5 บท), HSK 2 (1 บท), HSK 3 (2 บท) พร้อมปุ่ม *"เข้าเรียน"*

### Screen 3: HSK Lesson List & Vocabulary Flip Cards
* แสดงรายการบทเรียนแยกตาม HSK 1, 2, 3
* **Vocab Flip Cards Section:** การ์ดคำศัพท์ภาษาจีนแบบโต้ตอบ เมื่อผู้ใช้คลิกจะพลิกการ์ด (Flip Card Animation) แสดงคำแปลไทยและตัวอย่างประโยค

### Screen 4: Group 1 Interactive Mini-Game Suite (Embedded in HSK3 L15/L17)
* **Memory Match Game (จับคู่คำศัพท์):** คลิกเลือกการ์ดภาษาจีนให้ตรงกับคำแปลไทย
* **Sentence Builder Game (เรียงประโยค):** คลิกเลือกบล็อกคำศัพท์ภาษาจีน (เช่น `"我"`, `"是"`, `"中国人"`) เรียงเป็นประโยคที่ถูกต้อง

---

## 6. INTERACTIVE JAVASCRIPT LOGIC FOR GROUP 1

1. **Tab Switcher:** สลับหน้า `Overview`, `HSK 1`, `HSK 2`, `HSK 3` โดยไม่ต้อง Reload
2. **Vocab Flip Card Toggle:** สลับคลาส `.is-flipped` เมื่อผู้เรียนคลิกที่การ์ดคำศัพท์
3. **Memory Match Logic:**
   * ตรวจจับเมื่อคลิกเลือกการ์ด 2 ใบ
   * หากจับคู่ถูกต้อง ให้ค้างหน้าการ์ดและเล่นเอฟเฟกต์กรอบสีเขียว
   * หากผิด ให้พลิกกลับอัตโนมัติหลัง 1 วินาที
4. **Sentence Builder Logic:**
   * สลับบล็อกคำศัพท์ให้ผู้เรียนคลิกเลือกใส่กล่องคำตอบ
   * ปุ่ม *"ตรวจคำตอบ"*: เช็คกับ `targetSentence` และแสดง Toast Notification ผลตรวจ

---

## 7. EDUCATIONAL CODE COMMENTS REQUIREMENT

ใส่ Comment อธิบายเชิงการศึกษาลงใน Code เช่น:

```javascript
// ============================================================
// EDUCATIONAL NOTE: GROUP 1 MOCKUP vs PRODUCTION SYSTEM
// 
// In this Group 1 educational mockup:
// - State is held in local JS variables (`group1MockData`).
// - Games evaluate logic client-side.
// 
// In the Production HuaYun China-v2 System (Port 8102):
// - Group 1 fetches group details from `GET /api/groups/group-1`.
// - HSK 3 Lesson 15 & 17 embed `LessonGameSuite.jsx` from shared features.
// ============================================================
```

---

## 8. OUTPUT FILE STRUCTURE SPECIFICATION

กำหนดให้สร้างไฟล์ไว้ในโฟลเดอร์ `01/mockup/` ดังนี้:

```text
01/
├── SUMMARY.md       # เอกสาร Reverse Engineering ของ Group 1
├── PROMPT.md        # Master Prompt ของ Group 1 (ไฟล์นี้)
└── mockup/
    ├── index.html   # Group 1 Single Page HTML Structure
    ├── style.css    # Group 1 Red/Amber Design Tokens & Animations
    └── script.js    # Group 1 Mock Data & Interactive Game Engines
```

---

## 9. VERIFICATION CHECKLIST FOR GROUP 1

- [x] มีเฉพาะ Scope ของ Group 1 (ไม่มี Group 2-5 ปะปน)
- [x] บทเรียนของ Group 1 ครบทั้ง 8 บท (HSK 1: 5 บท, HSK 2: 1 บท, HSK 3: 2 บท)
- [x] หน้าเว็บแสดงธีมสำนักยุทธ์กลุ่ม 1 (สีส้ม-แดง-ทอง) พร้อมตราสัญลักษณ์ "你"
- [x] สามารถสลับแท็บ Overview / HSK 1 / HSK 2 / HSK 3 ได้อย่างราบรื่น
- [x] การ์ดคำศัพท์พลิกได้ (Vocab Flip Cards)
- [x] เกมจับคู่ Memory Match และเกมเรียงประโยค Sentence Builder เล่นได้จริง
- [x] รองรับการแสดงผล Responsive ทั้ง Mobile (Bottom Bar) และ Desktop (Top Header)
- [x] ไม่มี API จริง ไม่มี Database จริง ไม่มี Secret
```
