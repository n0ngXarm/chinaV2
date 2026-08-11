# SUMMARY.md — เอกสารวิเคราะห์ระบบของโปรเจกต์ Group 1 (G1 - Port 8102)

> **Source of Truth Warning:** เอกสารนี้วิเคราะห์และสรุปจาก Source Code จริงของ **Group 1 (G1 Surface - Port 8102)** ใน Repository **HuaYun China-v2** โดยตรง ไม่มีการคาดเดา สมมติ หรือสร้างข้อมูลที่ไม่มีอยู่จริง

---

## 1. Group 1 Overview

* **ชื่อระบบ:** Group 1 Surface Application — สำนักยุทธ์กลุ่ม 1 (HuaYun China-v2 Group 1)
* **พอร์ตบริการ:** Port 8102 (Container Service: `china-v2-group1-frontend`)
* **สัญลักษณ์ประจำกลุ่ม (Glyph):** "你" (nǐ - คุณ/เธอ)
* **สีธีมหลัก (Theme Color):** Cinnamon Red & Amber (`#d85b47`, Gradients: `from-red-600 to-amber-600`)
* **ธีมเนื้อหา (Group Theme):** *"การทักทายแนะนำตัว และประโยคต่างๆ ในชีวิตประจำวัน"* (问候与自我介绍)
* **สไตล์การนำเสนอ UI/UX:** สำนักยุทธ์จีนโบราณประยุกต์ (Martial Arts Theme / Shifu Aesthetic) ผสมผสาน Modern Glassmorphism และ Dark Mode
* **ผู้รับผิดชอบโครงการ:** สมาชิกกลุ่ม 1 (ผู้ร่วมพัฒนา 3 คน)
* **บทเรียนในความรับผิดชอบ:**
  * **HSK 1 (5 บท):** Lesson 1 (`AI小语，你好！`), Lesson 2 (`我叫李文`), Lesson 3 (`我是中国人`), Lesson 12 (`昨天下雪了`), Lesson 14 (`我看了一个电影`)
  * **HSK 2 (1 บท):** Lesson 13 (`我们爱上中文课`)
  * **HSK 3 (2 บท):** Lesson 15 (`我是半个南京人`), Lesson 17 (`我要多向认真的人学习`)
* **ฟีเจอร์เด่นประจำกลุ่ม 1:**
  1. **Hero Showcase & Martial Arts Banner:** ส่วนต้อนรับพร้อมสถิติจำนวนบทเรียน คำศัพท์ ผู้ร่วมพัฒนา และปุ่มทางลัดเข้าสู่ HSK 1-3
  2. **Vocab Flip Cards:** การ์ดคำศัพท์ภาษาจีนแบบเปิดพลิกดูคำแปลพินอิน
  3. **Pinyin Tones Guide:** คู่มือเรียนรู้วรรณยุกต์พินอิน
  4. **AI Speech Battle (สำนักยุทธ์ประลองการพูด):** เกมจำลองการประลองการออกเสียงภาษาจีนกับปรมาจารย์ Shifu
  5. **Interactive Sub-Pages:** หน้าเรียนรู้บทเรียนเฉพาะ (HSK1 L12, L14, HSK2 L13, HSK3 L15, L17)
  6. **Embedded 6-Mini-Game Suite:** ชุดเกมโต้ตอบ 6 เกมฝังใน HSK3 L15 & L17 (Memory Match, Sentence Builder, Fill in Blank, Speed Challenge, Memory Sequence, Who Am I?)
* **เทคโนโลยีหลัก:** React 19.2.7 + Vite 8.1.1 + GSAP 3.15 + Tailwind CSS 3.4 + Express API Backend (Port 5101) + PostgreSQL 16

---

## 2. Technology Stack (Group 1)

| Category | Technology | Version | Purpose |
| --- | --- | --- | --- |
| **Frontend Framework** | React | ^19.2.7 | UI Components & Dynamic View Switching |
| **Build Tool & Server** | Vite | ^8.1.1 | Multi-surface Bundle Compilation (`VITE_GROUP_ID=1`) |
| **Styling & Theme** | Tailwind CSS / CSS Variables | ^3.4.18 | `group1-override.css` Custom Design System |
| **Icons** | Custom Icon Library | Built-in | Lucide-inspired SVG Icons (`BookOpen`, `Shield`, `Sparkles`, `Users`, `Award`, `Flame`) |
| **Animation Engine** | GSAP (GreenSock) | ^3.15.0 | Hover Effects, Transitions & Card Lift |
| **Backend Integration** | Express API | Port 5101 | Data Fetching via `apiService.getGroupDetail(1)` |
| **Container Engine** | Nginx / Docker | Port 8102 | Standalone Container Serving Group 1 Surface |

---

## 3. Project Structure (Group 1 Specific)

```text
apps/frontend/src/surfaces/group-1-8102/
├── Group1App.jsx                        # Entry Point หลักของ Group 1 Surface (Tabs, Hero, Router)
├── config.js                            # Surface Configuration (groupId: 1, port: 8102, color: #d85b47)
├── index.js                             # Bundle Export Entry Point
├── group1-override.css                  # Design Tokens & Styles Specific to Group 1
├── component/
│   ├── cont/                            # Content Pages แยกตามระดับ HSK
│   │   ├── hsk1/
│   │   │   ├── page.jsx                 # HSK 1 Lesson Grid & Navigation Page
│   │   │   └── sub/                     # Interactive Lesson Sub-pages
│   │   │       ├── l01.jsx - l03.jsx    # HSK 1 Lesson 1 - 3 Components
│   │   │       ├── l12.jsx              # HSK 1 Lesson 12 Interactive Page (3 Mini-games + Stroke order)
│   │   │       └── l14.jsx              # HSK 1 Lesson 14 Interactive Page (3 Mini-games + Stroke order)
│   │   ├── hsk2/
│   │   │   ├── page.jsx                 # HSK 2 Lesson Grid Page
│   │   │   └── sub/
│   │   │       └── l13.jsx              # HSK 2 Lesson 13 Interactive Page
│   │   └── hsk3/
│   │       ├── page.jsx                 # HSK 3 Lesson Grid Page
│   │       └── sub/
│   │           ├── l15.jsx              # HSK 3 Lesson 15 + Embedded 6-Game Suite
│   │           └── l17.jsx              # HSK 3 Lesson 17 + Embedded 6-Game Suite
│   └── ui/                              # Group 1 Specific UI Components
│       ├── assets/                      # Image Assets (`hero-bg.jpg`, `hsk1.jpg`, `hsk2.jpg`, `hsk3.jpg`)
│       ├── custom/
│       │   └── layout/                  # Layout Components
│       │       ├── nav-normal.jsx       # Top Desktop Navigation Header
│       │       ├── nav-bottom.jsx       # Floating Bottom Mobile Navigation Bar
│       │       └── footer.jsx           # Group 1 Footer Component
│       └── icon/                        # SVG Icon Components
└── shared/features/games/               # Shared 6-Mini-Game Suite (Embedded in L15 & L17)
```

---

## 4. Group 1 Architecture & Flow

```mermaid
graph TD
    Client[User Browser Port 8102] -->|Loads App| Group1App[Group1App.jsx Surface Component]
    Group1App -->|Fetch Group Data| APIService[apiService.getGroupDetail(1)]
    APIService -->|HTTP REST GET| Backend[Express API Port 5101 /api/groups/group-1]
    Backend -->|Query Postgres| DB[(PostgreSQL 16)]
    Group1App -->|User Tab Navigation| TabState{Active Tab?}
    TabState -->|Overview| HeroView[Hero Showcase & Level Cards Grid]
    TabState -->|hsk1| Hsk1Page[Hsk1Page.jsx -> L1-L3, L12, L14]
    TabState -->|hsk2| Hsk2Page[Hsk2Page.jsx -> L13]
    TabState -->|hsk3| Hsk3Page[Hsk3Page.jsx -> L15, L17]
    Hsk1Page -->|Click Lesson| LessonSubPage[Interactive Sub-page e.g. l12.jsx / l14.jsx]
    Hsk3Page -->|Click Lesson 15/17| GameSuite[Embedded 6-Game Suite]
```

---

## 5. Group 1 Routes & Views

| Route / Tab | Component File | Purpose / Description | User Actions |
| --- | --- | --- | --- |
| `/home/` (tab: `overview`) | `Group1App.jsx` | หน้าแรกแสดง Hero Showcase ธีมสำนักยุทธ์, สถิติรวม, การ์ดทางลัด HSK 1-3 | คลิกเลือกบทเรียน HSK 1, 2, 3 |
| `/hsk1/` (tab: `hsk1`) | `Hsk1Page.jsx` | หน้ารวมบทเรียน HSK 1 ของกลุ่ม 1 (5 บทเรียน) | เลือกบทเรียน HSK 1 |
| `/hsk1/lesson-12` | `l12.jsx` | บทเรียน HSK 1 Lesson 12 (昨天下雪了) แบบโต้ตอบ | เล่น Vocab Sound Quiz, Sentence Builder, Matcher |
| `/hsk1/lesson-14` | `l14.jsx` | บทเรียน HSK 1 Lesson 14 (我看了一个电影) แบบโต้ตอบ | เล่น Mini-games, เรียนรู้กฎลำดับขีดอักษรจีน |
| `/hsk2/` (tab: `hsk2`) | `Hsk2Page.jsx` | หน้ารวมบทเรียน HSK 2 ของกลุ่ม 1 (Lesson 13) | เลือกบทเรียน HSK 2 |
| `/hsk2/lesson-13` | `l13.jsx` | บทเรียน HSK 2 Lesson 13 (我们爱上中文课) แบบโต้ตอบ | อ่านคำศัพท์ ไวยากรณ์ บทสนทนา แบบฝึกหัด |
| `/hsk3/` (tab: `hsk3`) | `Hsk3Page.jsx` | หน้ารวมบทเรียน HSK 3 ของกลุ่ม 1 (Lesson 15 & 17) | เลือกบทเรียน HSK 3 |
| `/hsk3/lesson-15` | `l15.jsx` | บทเรียน HSK 3 Lesson 15 + Embedded 6-Game Suite | เล่น Memory Match, Sentence Builder, Fill Blank |
| `/hsk3/lesson-17` | `l17.jsx` | บทเรียน HSK 3 Lesson 17 + Embedded 6-Game Suite | เล่น Speed Challenge, Memory Sequence, Who Am I? |

---

## 6. Group 1 Components

1. **`Group1App` (`Group1App.jsx`):** Root Controller ของกลุ่ม 1 ทำหน้าที่จัดการ State `activeTab`, `language`, `searchQuery`, `selectedLesson`, และประสานงาน layout
2. **`NavNormal` (`nav-normal.jsx`):** แถบ Header เมนูด้านบนสำหรับหน้าจอ Desktop
3. **`NavBottom` (`nav-bottom.jsx`):** แถบ Navigation ลอยด้านล่างสำหรับหน้าจอมือถือ (Mobile)
4. **`Hsk1Page` (`page.jsx`):** หน้ารายการบทเรียน HSK 1
5. **`Hsk2Page` (`page.jsx`):** หน้ารายการบทเรียน HSK 2
6. **`Hsk3Page` (`page.jsx`):** หน้ารายการบทเรียน HSK 3
7. **`l12.jsx` & `l14.jsx`:** Interactive Sub-pages สำหรับ HSK 1 พร้อม 3 Mini-games, WebAudio SFX, Chinese TTS และเครื่องมือฝึกดดลบอักษรจีน
8. **`l15.jsx` & `l17.jsx`:** Interactive Sub-pages สำหรับ HSK 3 ฝังชุดเกม `LessonGameSuite` 6 เกม
9. **`LessonGameSuite` (`shared/features/games/LessonGameSuite.jsx`):** Container รวม 6 เกมโต้ตอบ (Memory Match, Sentence Builder, Fill in Blank, Speed Challenge, Memory Sequence, Who Am I?)

---

## 7. Group 1 Functions

1. `getTabFromUrl()`: อ่านค่า URL Path/Params เพื่อกำหนดแท็บเริ่มต้น (`overview`, `hsk1`, `hsk2`, `hsk3`)
2. `handleTabChange(newTab)`: เปลี่ยนแท็บ active และอัปเดต URL ประวัติเบราว์เซอร์ผ่าน `window.history.pushState`
3. `handleSelectLesson(lesson)`: บันทึกประวัติบทเรียนล่าสุดลง `recordRecentLesson(1, lesson)` และเปิดหน้าเรียนรู้รายละเอียด
4. `apiService.getGroupDetail(1)`: ดึงข้อมูลกลุ่ม 1 สมาชิก งาน และบทเรียนจาก Express Backend API

---

## 8. Group 1 Data Flow

```text
PostgreSQL Database (project_groups id='group-1', lessons, vocabulary, etc.)
   ↓
Express Backend API (GET /api/groups/group-1 Port 5101)
   ↓
apiService.getGroupDetail(1) ใน Group1App.jsx
   ↓
State: groupData, lessons (กรองเป็น hsk1Lessons, hsk2Lessons, hsk3Lessons)
   ↓
Render Hsk1Page / Hsk2Page / Hsk3Page / Interactive Sub-pages (l12, l14, l15, l17)
   ↓
User Interaction (เล่น Mini-games / ฝึกออกเสียง / ทำ Quiz)
   ↓
Client Local State & Audio Playback
```

---

## 9. Group 1 API Endpoints Used

| Method | Endpoint | Purpose in Group 1 | Auth | Database Table |
| --- | --- | --- | --- | --- |
| `GET` | `/api/groups/group-1` | ดึงข้อมูลกลุ่ม 1 สมาชิก งาน และรายการบทเรียน | None | `project_groups`, `group_members`, `lessons` |
| `GET` | `/api/lessons/:lessonId` | ดึงข้อมูลรายละเอียดบทเรียน คำศัพท์ ไวยากรณ์ | None | `lessons`, `vocabulary`, `grammar_points`, `dialogues` |
| `POST` | `/api/quiz/submit` | ส่งคำตอบ Quiz ประจำบทเรียนและตรวจคะแนน | None | `quiz_options` |

---

## 10. Group 1 Lessons Breakdown (บทเรียนในความรับผิดชอบ)

### HSK 1 (5 บทเรียน)
1. **HSK 1 Lesson 1 — AI小语，你好！ (Hello, AI Xiaoyu!):** การทักทายเบื้องต้น คำศัพท์ 13 คำ ไวยากรณ์ `叫`
2. **HSK 1 Lesson 2 — 我叫李文 (My name is Li Wen):** การแนะนำชื่อและสัญชาติ คำศัพท์ 15 คำ ไวยากรณ์ `是`
3. **HSK 1 Lesson 3 — 我是中国人 (I'm Chinese):** ครอบครัวและสัญชาติ คำศัพท์ 22 คำ ไวยากรณ์ `有`
4. **HSK 1 Lesson 12 — 昨天下雪了 (It snowed yesterday):** ดินฟ้าอากาศและอดีตกาล มี 3 Mini-games ใน `l12.jsx`
5. **HSK 1 Lesson 14 — 我看了一个电影 (I watched a movie):** กิจกรรมยามว่างและคำกริยา มี 3 Mini-games ใน `l14.jsx`

### HSK 2 (1 บทเรียน)
1. **HSK 2 Lesson 13 — 我们爱上中文课 (We love attending Chinese class):** ความรู้สึกและการเรียนภาษาจีน ใน `l13.jsx`

### HSK 3 (2 บทเรียน)
1. **HSK 3 Lesson 15 — 我是半个南京人 (I am half a Nanjing local):** ภูมิหลังและสถานที่ ฝัง 6 Mini-games ใน `l15.jsx`
2. **HSK 3 Lesson 17 — 我要多向认真的人学习 (I should learn more from conscientious people):** การพัฒนาตนเอง ฝัง 6 Mini-games ใน `l17.jsx`

---

## 11. UI / UX Design System (Group 1)

* **Theme Aesthetics:** สำนักยุทธ์จีน (Martial Arts Theme / Shifu Style)
* **Gradients & Accents:** Red-to-Amber Gradients (`from-red-600 to-amber-600`), Gold Accents (`var(--gold)`), Emerald Highlights
* **Glassmorphism:** Card backgrounds with `backdrop-blur-md` & semi-transparent borders
* **Responsive Layout:**
  * Desktop (≥ 1024px): Top Header Bar (`NavNormal`) + 3-Column Level Cards Grid
  * Mobile (≤ 768px): Floating Bottom Navigation Bar (`NavBottom`) + Stacked Cards View

---

## 12. Group 1 Feature Matrix

| Feature | Frontend File | Backend API | Status |
| --- | --- | --- | --- |
| Hero Showcase & Stats Banner | `Group1App.jsx` | `GET /api/groups/group-1` | Implemented |
| HSK 1 - 3 Navigation Tabs | `Group1App.jsx` | N/A (URL Query / State) | Implemented |
| HSK 1 Interactive Sub-pages (L12, L14) | `l12.jsx`, `l14.jsx` | Local Data / API | Implemented |
| HSK 2 Interactive Sub-page (L13) | `l13.jsx` | Local Data / API | Implemented |
| HSK 3 Embedded 6-Game Suite (L15, L17) | `l15.jsx`, `l17.jsx` | `shared/features/games/` | Implemented |
| Desktop Nav Header & Mobile Bottom Bar | `nav-normal.jsx`, `nav-bottom.jsx` | N/A | Implemented |

---

## 13. Summary for Group 1

Group 1 Surface (Port 8102) เป็นเว็บแอปพลิเคชันสอนภาษาจีน HSK 1-3 ธีม *"การทักทาย & แนะนำตัว"* โดดเด่นด้วยสไตล์ดีไซน์สำนักยุทธ์จีน, ระบบนำทางสลับแท็บแบบ URL Sync, และชุดมินิเกมโต้ตอบ 6 เกมที่ฝังในบทเรียน HSK 3 อย่างสมบูรณ์
