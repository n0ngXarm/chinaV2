# PROMPT.md — Master AI Prompt for Generating Educational HTML Mockup & Prototype

> **คำชี้แจง:** ใช้ Prompt ในไฟล์นี้สำหรับส่งให้ AI Coding Agent (เช่น Claude, Gemini, ChatGPT หรือ Cursor) เพื่อสร้าง **HTML Mockup / Educational Prototype** ที่จำลองโครงสร้าง ดีไซน์ และ User Flow ของเว็บไซต์ **HuaYun China-v2** สำหรับใช้ในการเรียนการสอน โดยไม่ต้องเชื่อมต่อ Backend, Database หรือ API จริง

---

```markdown
# TASK PROMPT: Generate Interactive Educational HTML Mockup (HuaYun China-v2 Inspired)

คุณคือ Senior Frontend Developer และ UI/UX Designer 
เป้าหมายของคุณคือสร้าง **Single Page Web Application / Interactive HTML Mockup** สำหรับระบบเรียนภาษาจีนออนไลน์เพื่อการศึกษา โดยได้รับแรงบันดาลใจจากสถาปัตยกรรมและดีไซน์ของโปรเจกต์ **HuaYun China-v2**

---

## 1. TECHNICAL REQUIREMENTS & CONSTRAINTS

* **เทคโนโลยี:** HTML5, Vanilla CSS3 (หรือ Tailwind CSS ผ่าน CDN), Vanilla JavaScript (ES6+)
* **ไอคอน & ฟอนต์ (CDN):** 
  * FontAwesome หรือ Lucide Icons ผ่าน CDN
  * Google Fonts (`Inter`, `Noto Sans SC`, `Sarabun`)
* **ความสามารถในการรัน:** ต้องเปิดใช้งานด้วยไฟล์ HTML บน Web Browser ทั่วไปได้ทันทีโดยไม่ต้องผ่าน Build Tool หรือ Node.js Server
* **ข้อห้ามเด็ดขาด (HARD CONSTRAINTS):**
  * ❌ ห้ามเรียกใช้ API จริง หรือ Backend Server ใด ๆ
  * ❌ ห้ามเชื่อมต่อ Database จริง
  * ❌ ห้ามฝัง Secret, Password, หรือ API Key ใด ๆ ใน Code
  * ❌ ห้ามทำการ Copy Source Code ลิขสิทธิ์โดยตรง ให้เขียนใหม่ในรูปแบบ Mockup สำหรับการเรียนการสอน

---

## 2. MOCK DATA STRUCTURE (ใน script.js)

กำหนดโครงสร้างข้อมูลจำลอง (Mock Data) ไว้ในไฟล์ JavaScript ดังนี้:

```javascript
// ============================================================
// MOCK DATA (Educational Demonstration)
// In a real application, this data would be fetched from an API
// (e.g. GET /api/lessons, GET /api/books) connected to PostgreSQL.
// ============================================================

const mockData = {
  hsk: [
    { id: "HSK1", name: "HSK 1 — ภาษาระดับเริ่มต้น", totalLessons: 15, level: 1, color: "from-emerald-500 to-teal-700" },
    { id: "HSK2", name: "HSK 2 — ภาษาระดับพื้นฐาน", totalLessons: 15, level: 2, color: "from-blue-500 to-indigo-700" },
    { id: "HSK3", name: "HSK 3 — ภาษาระดับกลาง", totalLessons: 18, level: 3, color: "from-purple-500 to-violet-700" }
  ],
  lessons: [
    {
      id: "hsk1-l1",
      hskId: "HSK1",
      number: 1,
      titleZh: "AI小语，你好！",
      titlePinyin: "AI Xiǎoyǔ, nǐ hǎo!",
      titleTh: "สวัสดีจ้า AI เสี่ยวหวี่!",
      groupTheme: "การทักทาย & แนะนำตัว",
      vocabularyCount: 13,
      grammarCount: 2
    },
    {
      id: "hsk1-l2",
      hskId: "HSK1",
      number: 2,
      titleZh: "我叫李文",
      titlePinyin: "Wǒ jiào Lǐ Wén",
      titleTh: "ฉันชื่อหลี่เหวิน",
      groupTheme: "การทักทาย & แนะนำตัว",
      vocabularyCount: 15,
      grammarCount: 2
    },
    {
      id: "hsk2-l1",
      hskId: "HSK2",
      number: 1,
      titleZh: "她请我们吃了北京烤鸭",
      titlePinyin: "Tā qǐng wǒmen chī le Běijīng Kǎoyā",
      titleTh: "เธอเลี้ยงเป็ดปักกิ่งให้พวกเรา",
      groupTheme: "ครอบครัว & อาหาร",
      vocabularyCount: 20,
      grammarCount: 3
    },
    {
      id: "hsk3-l1",
      hskId: "HSK3",
      number: 1,
      titleZh: "我们去机场接你们",
      titlePinyin: "Wǒmen qù jīchǎng jiē nǐmen",
      titleTh: "พวกเราจะไปรับพวกคุณที่สนามบิน",
      groupTheme: "การเดินทาง & สถานที่",
      vocabularyCount: 20,
      grammarCount: 3
    }
  ],
  vocabulary: [
    { id: 1, lessonId: "hsk1-l1", hanzi: "你好", pinyin: "nǐ hǎo", thai: "สวัสดี", example: "你好！很高兴认识你。" },
    { id: 2, lessonId: "hsk1-l1", hanzi: "我", pinyin: "wǒ", thai: "ฉัน, ผม", example: "我是学生。" },
    { id: 3, lessonId: "hsk1-l1", hanzi: "叫", pinyin: "jiào", thai: "ชื่อว่า, เรียก", example: "我叫李文。" },
    { id: 4, lessonId: "hsk1-l2", hanzi: "老师", pinyin: "lǎoshī", thai: "คุณครู", example: "他是中文老师。" }
  ],
  grammar: [
    {
      id: 1,
      lessonId: "hsk1-l1",
      pattern: "主语 + 叫 + 名字",
      explanation: "ใช้ในการบอกชื่อของตนเองหรือผู้อื่น",
      example: "我叫王明。(ฉันชื่อหวังหมิง)"
    }
  ],
  quiz: [
    {
      id: 101,
      lessonId: "hsk1-l1",
      question: "คำว่า '你好' (nǐ hǎo) มีความหมายตรงกับข้อใด?",
      options: [
        { id: "a", text: "ขอบคุณ", isCorrect: false },
        { id: "b", text: "สวัสดี", isCorrect: true },
        { id: "c", text: "ลาก่อน", isCorrect: false },
        { id: "d", text: "ขอโทษ", isCorrect: false }
      ]
    },
    {
      id: 102,
      lessonId: "hsk1-l1",
      question: "ประโยค '我叫李文' แปลว่าอะไร?",
      options: [
        { id: "a", text: "ฉันเป็นครู", isCorrect: false },
        { id: "b", text: "ฉันเรียนภาษาจีน", isCorrect: false },
        { id: "c", text: "ฉันชื่อหลี่เหวิน", isCorrect: true },
        { id: "d", text: "ฉันไปสนามบิน", isCorrect: false }
      ]
    }
  ],
  userProgress: {
    completedLessons: ["hsk1-l1"],
    quizScores: { "hsk1-l1": 100 },
    streakDays: 3
  }
};
```

---

## 3. UI & DESIGN SYSTEM GUIDELINES

ออกแบบ UI ให้มีความหรูหรา น่าประทับใจ (WOW Factor) สไตล์ Modern Dark Glassmorphism:

1. **Color Palette:**
   * Background: Deep Charcoal & Slate (`#0f172a`, `#1e293b`)
   * Card Background: Glassmorphic Semi-transparent (`rgba(30, 41, 59, 0.7)`) พร้อม `backdrop-filter: blur(12px)`
   * Accent Colors: Emerald Jade (`#10b981`), Warm Gold (`#f59e0b`), และ Coral Red (`#ef4444`)
   * Text: High-contrast Off-white (`#f8fafc`) และ Muted Gray (`#94a3b8`)
2. **Typography:**
   * Headers: `Noto Sans SC` ผสม `Inter` (Font-weight: 700)
   * Thai Body Copy: `Sarabun` หรือ `Inter` (Font-weight: 400, 500)
3. **Card & Button Styles:**
   * Border Radius: `rounded-2xl` หรือ `16px`
   * Subtle Border: `1px solid rgba(255, 255, 255, 0.1)`
   * Hover Effects: Smooth lift `transform: translateY(-4px)`, Glow Box Shadow (`box-shadow: 0 10px 25px -5px rgba(16, 185, 129, 0.3)`)
4. **Responsive Layouts:**
   * Mobile (≤ 640px): Bottom/Top Fixed Bar, Stacked Single Column, Off-canvas Navigation Drawer
   * Tablet (641px - 1024px): 2-Column Grid
   * Desktop (≥ 1025px): Sidebar + Main Container (Max-width 1280px)

---

## 4. REQUIRED SCREENS & VIEWS (Single Page App Navigation)

สร้างระบบ View Switcher ใน JavaScript เพื่อให้ผู้ใช้งานสลับ View ได้โดยไม่ต้อง Reload หน้า:

### View 1: Top Navigation & Header
* แสดง โลโก้ **HuaYun Chinese Learning Mockup**
* แท็บเมนู: `หน้าหลัก (Dashboard)`, `คลังบทเรียน (HSK Books)`, `มินิเกม (Games)`, `แบบทดสอบ (Quiz)`
* แสดงจำลอง Progress Bar รวม และ Badge สถิติการเรียน (เช่น ` streak 3 วัน`, ` สำเร็จ 1/48 บท`)

### View 2: Dashboard Overview (หน้าหลัก)
* **Hero Banner:** ข้อความต้อนรับเข้าสู่ระบบเรียนภาษาจีน พร้อมปุ่ม *"เริ่มเรียนบทเรียนถัดไป"*
* **HSK Book Cards Grid:** การ์ด 3 ใบแสดง HSK 1 (15 บท), HSK 2 (15 บท), HSK 3 (18 บท) พร้อม Progress Bar ของแต่ละเล่ม
* **Featured Lesson Card:** แสดงการ์ดบทเรียนแนะนำประจำวัน
* **Recent Activity & Quick Action:** รายการบทเรียนที่เรียนล่าสุด

### View 3: Lesson Catalog & Level Filter
* แท็บสลับระดับ HSK (ทั้งหมด, HSK 1, HSK 2, HSK 3)
* การ์ดบทเรียน (Lesson Cards) แสดง: เลขบทเรียน, ชื่อภาษาจีน (`titleZh`), พินอิน, ความหมายไทย, ธีมกลุ่ม, และปุ่ม *"เข้าสู่บทเรียน"*

### View 4: Interactive Lesson Detail Screen (หน้าเรียนรู้)
* **Header บทเรียน:** ชื่อบทเรียน 3 ภาษา (จีน, พินอิน, ไทย)
* **Tab Navigation ภายในบทเรียน:**
  1. **คำศัพท์ (Vocabulary):** แสดงการ์ดคำศัพท์ภาษาจีน (Hanzi), พินอิน, คำแปล, และประโยคตัวอย่าง พร้อมปุ่ม 🔊 จำลองการฟังเสียง
  2. **ไวยากรณ์ (Grammar):** แสดงแพตเทิร์นไวยากรณ์และคำอธิบาย
  3. **แบบฝึกหัดโต้ตอบ (Interactive Exercise):** เกมเรียงประโยค (Sentence Builder) ให้ผู้เรียนคลิกเรียงบล็อกคำศัพท์ภาษาจีนให้ถูกต้อง
  4. **แบบทดสอบ (Quiz):** แบบเลือกตอบ 4 ตัวเลือก พร้อมปุ่มส่งคำตอบ และแสดงหน้าสรุปคะแนน (Quiz Result Modal)

---

## 5. INTERACTIVE JAVASCRIPT LOGIC

เขียนสคริปต์ควบคุม Interactivity ดังนี้:

1. **Navigation Handler:** สลับคลาส `hidden` ของแต่ละ `<section>` ตาม View ที่เลือก
2. **HSK Level Filter:** กรองการ์ดบทเรียนตาม `hskId` เมื่อผู้ใช้คลิกเลือกแท็บ HSK 1 / HSK 2 / HSK 3
3. **Audio Playback Simulation:** เมื่อผู้ใช้คลิกปุ่ม 🔊 ฟังเสียง ให้ใช้ Web Speech API (`window.speechSynthesis`) อ่านออกเสียงอักษรจีน หรือแสดง Toast Notification *"🔊 กำลังเล่นเสียงพากย์..."*
4. **Sentence Builder Game Logic:**
   * สลับลำดับคำศัพท์ภาษาจีน (Shuffle)
   * เมื่อผู้เรียนคลิกตัวเลือกคำ ให้เพิ่มลงในกล่องคำตอบ
   * ปุ่ม *"ตรวจคำตอบ"*: เช็คคำตอบกับประโยคที่ถูกต้อง พร้อมแสดงเอฟเฟกต์สีเขียว (ถูกต้อง) หรือสีแดง (ลองใหม่)
5. **Quiz Submission & Scoring Engine:**
   * ตรวจคำตอบที่เลือกกับ `isCorrect` ใน Mock Data
   * คำนวณคะแนนเปอร์เซ็นต์สุทธิ
   * อัปเดต UI Progress Bar และแสดง Modal สรุปผลคะแนน

---

## 6. EDUCATIONAL CODE COMMENTS REQUIREMENT

ใน Code ที่สร้างขึ้น ให้ใส่ Comment อธิบายเชิงการศึกษา เพื่อให้ผู้เรียนเข้าใจโครงสร้างระบบจริง เช่น:

```javascript
// ============================================================
// EDUCATIONAL NOTE: MOCKUP vs REAL APPLICATION
// 
// In this educational mockup:
// - State is held in local JavaScript variables (`mockData`, `userProgress`).
// - Quiz checking is calculated client-side in the browser.
// 
// In the real Production Application (HuaYun China-v2):
// - Data is stored in a PostgreSQL 16 relational database.
// - Quiz answers are submitted via HTTP POST to `/api/quiz/submit`.
// - The Express.js backend evaluates answers securely against database records.
// ============================================================
```

---

## 7. OUTPUT STRUCTURE SPECIFICATION

กำหนดให้สร้างโครงสร้างไฟล์ในโฟลเดอร์ `mockup/` ดังนี้:

```text
mockup/
├── index.html       # Single Page Application HTML Structure
├── style.css        # CSS Custom Tokens, Glassmorphism, Animations
└── script.js        # Mock Data, View Router, Event Listeners, Quiz Engine
```

*(หรือหากต้องการความสะดวก สามารถรวมทั้ง HTML, CSS, JS เข้าไว้ในไฟล์ `mockup/index.html` เพียงไฟล์เดียวได้)*

---

## 8. DEMONSTRATION VERIFICATION CHECKLIST

ก่อนส่งมอบ HTML Mockup ให้ตรวจสอบว่า:
- [x] หน้าเว็บสามารถเปิดด้วย Web Browser ได้ทันทีโดยไม่ขึ้น Error ใน Console
- [x] สามารถกดสลับหน้า Dashboard, Catalog, และ Lesson Detail ได้สมบูรณ์
- [x] การ์ดคำศัพท์ และแบบฝึกหัดเรียงประโยคสามารถคลิกโต้ตอบได้จริง
- [x] ทำ Quiz และกดส่งคำตอบแล้วแสดงคะแนนย้อนกลับได้ถูกต้อง
- [x] รองรับการแสดงผลทั้งบนหน้าจอมือถือ (Mobile) และหน้าจอคอมพิวเตอร์ (Desktop)
```
