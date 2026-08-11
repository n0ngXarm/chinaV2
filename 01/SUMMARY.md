# SUMMARY.md — Reverse Engineering Document (Group 1 ONLY)

> **Source of Truth Warning:** เอกสารนี้สกัดและสรุปข้อมูลขอบเขต **Group 1 (G1 Surface - Port 8102)** จาก Source Code จริงใน Repository **HuaYun China-v2** โดยตรง ไม่มีการวิเคราะห์ Group 2-5 และไม่มีการคาดเดา สมมติ หรือสร้างข้อมูลที่ไม่มีอยู่จริง

---

## 1. Group 1 Overview

* **Group ID:** 1
* **Group Name:** Group 1 (สำนักยุทธ์กลุ่ม 1 / Group 1 Greetings & Self-Introduction)
* **Surface Identifier:** `group-1-8102` (`data-surface="group-1"`)
* **Port:** 8102 (Container Service: `china-v2-group1-frontend`)
* **Theme Name:** *"การทักทายแนะนำตัว และประโยคต่าง ๆ ในชีวิตประจำวัน"* (问候与自我介绍)
* **Visual Style / Aesthetic:** สำนักยุทธ์จีนประยุกต์ (Martial Arts Theme / Shifu Aesthetic) ร่วมกับ Modern Dark Glassmorphism
* **Color Identity:** Cinnamon Red & Amber (`#d85b47`, Accent Gradients: `from-red-600 via-amber-600 to-amber-500`)
* **Glyph Emblem:** "你" (nǐ - คุณ/เธอ)
* **Purpose:** ระบบเรียนรู้ภาษาจีนระดับ HSK 1 - 3 เน้นทักษะการทักทาย การผูกมิตร การแนะนำตัว ประวัติส่วนตัว และประโยคพื้นฐานในชีวิตประจำวัน ผ่านการ์ดคำศัพท์ เกมโต้ตอบ และระบบประลองการพูด
* **Responsible Lessons (8 บทเรียน):**
  * **HSK 1 (5 บท):** Lesson 1 (`hsk1-l1`), Lesson 2 (`hsk1-l2`), Lesson 3 (`hsk1-l3`), Lesson 12 (`hsk1-l12`), Lesson 14 (`hsk1-l14`)
  * **HSK 2 (1 บท):** Lesson 13 (`hsk2-l13`)
  * **HSK 3 (2 บท):** Lesson 15 (`hsk3-l15`), Lesson 17 (`hsk3-l17`)
* **Main Features:**
  * **Hero Showcase & Stats Banner:** แบนเนอร์แสดงสถิติ (8 บทเรียน, 100+ คำศัพท์, 3 ผู้ร่วมพัฒนา)
  * **URL-Synced Tab Navigation:** สลับแท็บ `overview`, `hsk1`, `hsk2`, `hsk3` พร้อม PushState Sync
  * **Vocab Flip Cards & Pinyin Tones Guide:** การ์ดคำศัพท์เปิดพลิกและคู่มือวรรณยุกต์
  * **Interactive Sub-pages:** หน้าเรียนรู้เฉพาะสำหรับบทเรียน (l12, l14, l13, l15, l17)
  * **Embedded 6-Mini-Game Suite:** ชุดเกมโต้ตอบ 6 เกมฝังใน HSK3 L15 & L17
  * **Chinese Stroke Order Rules:** กฎลำดับขีดอักษรจีนใน L12 และ L14
* **Technology Used by Group 1:** React 19.2.7, Vite 8.1.1, GSAP 3.15, Tailwind CSS 3.4, Express API Backend (Port 5101), PostgreSQL 16
* **Group 1 Direct Dependencies:** `react`, `react-dom`, `gsap`, `tailwindcss`, `apiService`

---

## 2. Group File Structure

### Direct Group 1 Files (`apps/frontend/src/surfaces/group-1-8102/`)

```text
apps/frontend/src/surfaces/group-1-8102/
├── Group1App.jsx                        # Entry Point หลักของ Group 1 (State, Tab Router, Hero Showcase)
├── config.js                            # Surface Metadata (groupId: 1, port: 8102, color: #d85b47, glyph: "你")
├── index.js                             # Component Export Mapping
├── group1-override.css                  # Style Tokens, Custom Colors & CSS Animations สำหรับ Group 1
├── component/
│   ├── cont/                            # HSK Content & Lesson Controllers
│   │   ├── hsk1/
│   │   │   ├── page.jsx                 # หน้ารวมและ Router ของ HSK 1 Group 1 (L1-L3, L12, L14)
│   │   │   └── sub/
│   │   │       ├── l01.jsx              # HSK 1 Lesson 1 Interactive View
│   │   │       ├── l02.jsx              # HSK 1 Lesson 2 Interactive View
│   │   │       ├── l03.jsx              # HSK 1 Lesson 3 Interactive View
│   │   │       ├── l12.jsx              # HSK 1 Lesson 12 Interactive Page (3 Mini-games + Stroke order)
│   │   │       └── l14.jsx              # HSK 1 Lesson 14 Interactive Page (3 Mini-games + Stroke order)
│   │   ├── hsk2/
│   │   │   ├── page.jsx                 # หน้ารวม HSK 2 Group 1
│   │   │   └── sub/
│   │   │       ├── l13.jsx              # HSK 2 Lesson 13 Interactive Page
│   │   │       ├── vocabulary/1.jsx     # Vocabulary Component สำหรับ L13
│   │   │       ├── grammar/1.jsx        # Grammar Component สำหรับ L13
│   │   │       ├── dialogue/1.jsx       # Dialogue Component สำหรับ L13
│   │   │       └── warmup/1.jsx         # Warmup Component สำหรับ L13
│   │   └── hsk3/
│   │       ├── page.jsx                 # หน้ารวม HSK 3 Group 1
│   │       └── sub/
│   │           ├── l15.jsx              # HSK 3 Lesson 15 + Embedded 6-Game Suite
│   │           └── l17.jsx              # HSK 3 Lesson 17 + Embedded 6-Game Suite
│   └── ui/                              # UI Components & Assets ของ Group 1
│       ├── custom/layout/
│       │   ├── nav-normal.jsx           # Top Header Bar สำหรับ Desktop
│       │   ├── nav-bottom.jsx           # Floating Navigation Bar สำหรับ Mobile
│       │   └── footer.jsx               # Footer Component สำหรับ Group 1
│       ├── icon/index.jsx               # SVG Icons (`BookOpen`, `Shield`, `Sparkles`, `Users`, `Award`, `Flame`)
│       └── assets/                      # รูปภาพแบนเนอร์ ฉากหลัง และภาพประกอบบทเรียน
```

### Shared Dependencies Used by Group 1

```text
apps/frontend/src/shared/
├── features/games/
│   ├── LessonGameSuite.jsx              # Shared Container ฝังเกม 6 เกม (ใช้โดย Group 1 HSK3 L15 & L17)
│   ├── MemoryMatchGame.jsx              # เกมจับคู่คำศัพท์
│   ├── SentenceBuilderGame.jsx          # เกมเรียงประโยค
│   ├── FillInTheBlankGame.jsx           # เกมเติมคำในช่องว่าง
│   ├── SpeedChallengeGame.jsx           # เกมสปีดควิซจับเวลา
│   ├── MemorySequenceGame.jsx           # เกมจำลำดับคำ
│   ├── WhoAmIGame.jsx                   # เกมทายคำศัพท์จากคำใบ้
│   ├── gameData.js                      # Mock/Static Data สำหรับเกม
│   └── games.css                        # Style สำหรับชุดเกม
├── features/group-portal/
│   ├── components/lesson.jsx            # LessonDetail Drawer Component สำหรับอ่านรายละเอียดบทเรียน
│   ├── components/overview.jsx          # Helper `recordRecentLesson(1, lesson)`
│   └── speech-battle.logic.js           # Logic คำนวณความแม่นยำ AI Speech Battle
└── services/
    └── api.service.js                   # API Client (`getGroupDetail(1)`)
```

---

## 3. Architecture Flow (Group 1)

```mermaid
graph TD
    User[User Browser Port 8102] -->|Visits /group1| Group1App[Group1App.jsx]
    Group1App -->|Mount Effect| SurfaceTag[document.setAttribute 'data-surface', 'group-1']
    Group1App -->|Fetch Data| APIService[apiService.getGroupDetail(1)]
    APIService -->|HTTP GET /api/groups/group-1| Backend[Express Backend API Port 5101]
    Backend -->|SQL Query| DB[(PostgreSQL 16)]
    DB -->|Return JSON| Group1App
    
    Group1App -->|State: activeTab| Router{activeTab?}
    Router -->|overview| OverviewSection[Hero Showcase + Level Cards Grid]
    Router -->|hsk1| Hsk1Page[Hsk1Page.jsx -> L1, L2, L3, L12, L14]
    Router -->|hsk2| Hsk2Page[Hsk2Page.jsx -> L13]
    Router -->|hsk3| Hsk3Page[Hsk3Page.jsx -> L15, L17]
    
    Hsk1Page -->|Select L12/L14| InteractiveSub1[l12.jsx / l14.jsx -> 3 Mini-games + Stroke Order]
    Hsk2Page -->|Select L13| InteractiveSub2[l13.jsx -> Vocab, Grammar, Dialogue]
    Hsk3Page -->|Select L15/L17| EmbeddedGames[l15.jsx / l17.jsx -> LessonGameSuite 6 Games]
```

---

## 4. Routes / Tabs / Pages (Group 1)

1. **Route/Tab: `overview` (`/home/` or `/group1`)**
   * **File:** `Group1App.jsx`
   * **Purpose:** หน้าแรกแสดง Hero Banner สำนักยุทธ์กลุ่ม 1, สถิติรวม 8 บทเรียน, การ์ดเลือก HSK 1-3
   * **Components:** `NavNormal`, `NavBottom`, `Footer`, Hero Showcase Card, Level Showcase Cards Grid
   * **Functions:** `handleTabChange("hsk1")`, `getTabFromUrl()`
   * **Data:** `groupData` (ดึงจาก `apiService.getGroupDetail(1)`)
   * **API:** `GET /api/groups/group-1`
   * **User Actions:** คลิกสลับแท็บ, คลิกการ์ด HSK 1/2/3 เพื่อเปลี่ยนไปหน้าเรียนรู้
2. **Route/Tab: `hsk1` (`/hsk1/`)**
   * **File:** `Hsk1Page.jsx` (`component/cont/hsk1/page.jsx`)
   * **Purpose:** แสดงคลังบทเรียน HSK 1 ของกลุ่ม 1 ทั้ง 5 บทเรียน (`hsk1-l1` ถึง `hsk1-l3`, `hsk1-l12`, `hsk1-l14`)
   * **Components:** `Hsk1Page`, Lesson Cards, `l12.jsx`, `l14.jsx`
   * **Functions:** `onSelectLesson()`, `handleSelectLesson()`
   * **Data:** `hsk1Lessons` ( filtered `book_id === "HSK1"`)
   * **User Actions:** ค้นหาบทเรียนผ่าน `searchQuery`, คลิกเลือกบทเรียน L12 หรือ L14 เพื่อเข้าสู่ Interactive View
3. **Route/Tab: `hsk2` (`/hsk2/`)**
   * **File:** `Hsk2Page.jsx` (`component/cont/hsk2/page.jsx`)
   * **Purpose:** แสดงคลังบทเรียน HSK 2 ของกลุ่ม 1 (Lesson 13: `我们爱上中文课`)
   * **Components:** `Hsk2Page`, `l13.jsx`, `vocabulary/1.jsx`, `grammar/1.jsx`, `dialogue/1.jsx`
   * **Data:** `hsk2Lessons` (filtered `book_id === "HSK2"`)
   * **User Actions:** คลิกเข้าสู่บทเรียน L13 อ่านคำศัพท์ ไวยากรณ์ และฟังเสียง
4. **Route/Tab: `hsk3` (`/hsk3/`)**
   * **File:** `Hsk3Page.jsx` (`component/cont/hsk3/page.jsx`)
   * **Purpose:** แสดงคลังบทเรียน HSK 3 ของกลุ่ม 1 (Lesson 15 & Lesson 17)
   * **Components:** `Hsk3Page`, `l15.jsx`, `l17.jsx`, `LessonGameSuite`
   * **Data:** `hsk3Lessons` (filtered `book_id === "HSK3"`)
   * **User Actions:** คลิกเปิดบทเรียน L15 หรือ L17 เพื่อเล่นแบบฝึกหัดโต้ตอบผ่าน `LessonGameSuite` 6 เกม

---

## 5. Components (Group 1)

### 1) Group1App
* **Path:** `apps/frontend/src/surfaces/group-1-8102/Group1App.jsx`
* **Purpose:** Component หลักควบคุม State, Tab Routing, Layout และ Hero Showcase ของ Group 1
* **Props:** ไม่มี (Root Component)
* **State:** `activeTab`, `language`, `searchQuery`, `groupData`, `isLoading`, `error`, `selectedLesson`
* **Functions:** `getTabFromUrl`, `getPathFromTab`, `handleTabChange`, `handleSelectLesson`
* **Imports:** `NavNormal`, `NavBottom`, `Footer`, `Hsk1Page`, `Hsk2Page`, `Hsk3Page`, `apiService`, `LessonDetail`
* **Used By:** `app/surface-registry.js` (เมื่อ `VITE_GROUP_ID=1`)
* **API:** `GET /api/groups/group-1`

### 2) NavNormal
* **Path:** `apps/frontend/src/surfaces/group-1-8102/component/ui/custom/layout/nav-normal.jsx`
* **Purpose:** แถบ Header นำทางด้านบนสำหรับ Desktop แสดงโลโก้กลุ่ม 1 แท็บเมนู ปุ่มเปลี่ยนภาษา และช่องค้นหา
* **Props:** `activeTab`, `setActiveTab`, `language`, `setLanguage`, `searchQuery`, `setSearchQuery`

### 3) NavBottom
* **Path:** `apps/frontend/src/surfaces/group-1-8102/component/ui/custom/layout/nav-bottom.jsx`
* **Purpose:** แถบ Navigation ลอยชิดขอบล่างสำหรับ Mobile แสดงไอคอนสลับแท็บ
* **Props:** `activeTab`, `setActiveTab`, `language`, `setLanguage`, `searchQuery`, `setSearchQuery`

### 4) Hsk1Page Controller
* **Path:** `apps/frontend/src/surfaces/group-1-8102/component/cont/hsk1/page.jsx`
* **Purpose:** แสดงผลรายการบทเรียน HSK 1 และสลับ View ไปยัง `l12.jsx` หรือ `l14.jsx` เมื่อเลือกบทเรียน
* **Props:** `lessons`, `searchQuery`, `onSelectLesson`, `language`

### 5) HSK1 Lesson 12 Component (`l12.jsx`)
* **Path:** `apps/frontend/src/surfaces/group-1-8102/component/cont/hsk1/sub/l12.jsx`
* **Purpose:** บทเรียน HSK 1 Lesson 12 (`昨天下雪了`) Interactive View ประกอบด้วย 3 Mini-games (Vocab Sound Quiz, Sentence Builder, Matcher), WebAudio Sound Effects, Chinese TTS และคู่มือกฎลำดับขีด

### 6) HSK1 Lesson 14 Component (`l14.jsx`)
* **Path:** `apps/frontend/src/surfaces/group-1-8102/component/cont/hsk1/sub/l14.jsx`
* **Purpose:** บทเรียน HSK 1 Lesson 14 (`我看了一个电影`) Interactive View ประกอบด้วย 3 Mini-games, WebAudio SFX, เสียงอ่านภาษาจีน และวิธีเขียนอักษรจีน

### 7) HSK2 Lesson 13 Component (`l13.jsx`)
* **Path:** `apps/frontend/src/surfaces/group-1-8102/component/cont/hsk2/sub/l13.jsx`
* **Purpose:** บทเรียน HSK 2 Lesson 13 (`我们爱上中文课`) ประกอบด้วยแท็บคำศัพท์ ไวยากรณ์ บทสนทนา และ Warmup

### 8) HSK3 Lesson 15 Component (`l15.jsx`) & Lesson 17 Component (`l17.jsx`)
* **Path:** `apps/frontend/src/surfaces/group-1-8102/component/cont/hsk3/sub/l15.jsx`, `l17.jsx`
* **Purpose:** หน้าบทเรียน HSK 3 ฝังส่วน `LessonGameSuite` ( prop `embedded={true}`) เพื่อแสดงผลชุดเกม 6 เกม

### 9) LessonGameSuite (Shared Dependency)
* **Path:** `apps/frontend/src/shared/features/games/LessonGameSuite.jsx`
* **Purpose:** ชุดเกม 6 Mini-games ฝังใน HSK3 L15 & L17
* **Props:** `embedded`, `lessonId`

---

## 6. Functions (Group 1)

1. `getTabFromUrl()` (`Group1App.jsx`): อ่านค่า `pathname` หรือ `searchParams` จาก `window.location` เพื่อคืนค่าแท็บ (`overview`, `hsk1`, `hsk2`, `hsk3`)
2. `getPathFromTab(tab)` (`Group1App.jsx`): แปลงชื่อแท็บเป็น Path String (`/hsk1/`, `/hsk2/`, `/hsk3/`, `/home/`)
3. `handleTabChange(newTab)` (`Group1App.jsx`): อัปเดต State `activeTab`, ล้าง `selectedLesson`, และสั่ง `window.history.pushState`
4. `handleSelectLesson(lesson)` (`Group1App.jsx`): เรียก `recordRecentLesson(1, lesson)` และเปิด View บทเรียน
5. `recordRecentLesson(groupId, lesson)` (`shared/features/group-portal/components/overview.jsx`): บันทึกประวัติบทเรียนล่าสุดลง `localStorage`
6. `apiService.getGroupDetail(1)` (`shared/services/api.service.js`): เรียก REST GET `/api/groups/group-1`

---

## 7. State Management (Group 1)

| State Name | Component Location | Initial Value | Updated By | Purpose |
| --- | --- | --- | --- | --- |
| `activeTab` | `Group1App.jsx` | `getTabFromUrl()` | `handleTabChange()` | ควบคุมแท็บที่แสดงผล (`overview`, `hsk1`, `hsk2`, `hsk3`) |
| `language` | `Group1App.jsx` | `"th"` | `NavNormal` / `NavBottom` | ภาษาของ UI (`"th"`, `"zh"`, `"en"`) |
| `searchQuery` | `Group1App.jsx` | `""` | Input ใน Navbar | คีย์เวิร์ดค้นหาบทเรียน |
| `groupData` | `Group1App.jsx` | `null` | Promise จาก `getGroupDetail(1)` | ข้อมูลกลุ่ม สมาชิก งาน และบทเรียนจาก API |
| `isLoading` | `Group1App.jsx` | `true` | API Request Finished | สถานะกำลังโหลดข้อมูล |
| `error` | `Group1App.jsx` | `null` | API Catch Block | ข้อความแจ้งข้อผิดพลาดเมื่อ API ล้มเหลว |
| `selectedLesson` | `Group1App.jsx` | `null` | `handleSelectLesson()` | บทเรียนที่ผู้เรียนคลิกเปิดดูรายละเอียด |

---

## 8. Data Fetching (Group 1 Flow)

```text
PostgreSQL 16 Database (ตาราง project_groups, group_members, lessons)
   ↓ (SQL execution)
Express Backend API (GET /api/groups/group-1)
   ↓ (JSON response)
apiService.getGroupDetail(1) (apps/frontend/src/shared/services/api.service.js)
   ↓
Group1App.jsx (useEffect mount hook)
   ↓
State: groupData -> lessons -> hsk1Lessons / hsk2Lessons / hsk3Lessons
   ↓
Pass Props -> Hsk1Page / Hsk2Page / Hsk3Page -> Sub-page Components (l12, l14, l13, l15, l17)
```

---

## 9. API Used by Group 1

### 1) Shared API: GET `/api/groups/group-1`
* **Method:** `GET`
* **Endpoint:** `/api/groups/group-1`
* **Called By:** `Group1App.jsx` (`apiService.getGroupDetail(1)`)
* **Purpose:** ดึงรายละเอียดของ Group 1 ประกอบด้วยชื่อกลุ่ม ธีม สมาชิก งาน และรายการบทเรียนที่รับผิดชอบ
* **Response:** JSON Object `{ id: "group-1", name: "Group 1", theme: "การทักทาย & แนะนำตัว", members: [...], tasks: [...], lessons: [...] }`
* **Database Tables:** `project_groups`, `group_members`, `group_tasks`, `lessons`

### 2) Shared API: GET `/api/lessons/:lessonId`
* **Method:** `GET`
* **Endpoint:** `/api/lessons/:lessonId`
* **Called By:** `LessonDetail.jsx`
* **Purpose:** ดึงรายละเอียดบทเรียนเดี่ยว คำศัพท์ ไวยากรณ์ บทสนทนา ควิซ
* **Database Tables:** `lessons`, `vocabulary`, `grammar_points`, `dialogues`, `quiz_questions`

### 3) Shared API: POST `/api/quiz/submit`
* **Method:** `POST`
* **Endpoint:** `/api/quiz/submit`
* **Called By:** Quiz Component ใน `LessonDetail.jsx`
* **Body:** `{ lessonId, answers }`
* **Purpose:** ส่งคำตอบแบบทดสอบและตรวจประมวลผลคะแนน

---

## 10. Database Tables Used by Group 1

### 1) Table: `project_groups`
* **Used By Group 1:** กรองแถว `id = 'group-1'`
* **Columns Used:** `id`, `name`, `theme`, `member_count`, `lesson_count`, `status`

### 2) Table: `group_members`
* **Used By Group 1:** ดึงรายชื่อสมาชิก 3 คนของ Group 1
* **Columns Used:** `id`, `group_id`, `name`, `role`, `responsibility`

### 3) Table: `group_tasks`
* **Used By Group 1:** ดึงรายการงานของสมาชิก Group 1
* **Columns Used:** `id`, `group_id`, `title`, `owner`, `status`, `due_label`

### 4) Table: `lessons` & `group_lessons`
* **Used By Group 1:** ดึงรายการบทเรียน 8 บทในความรับผิดชอบของ Group 1
* **Columns Used:** `id`, `book_id`, `lesson_number`, `title_zh`, `title_th`, `sort_order`

### 5) Tables: `vocabulary`, `grammar_points`, `dialogues`, `quiz_questions`, `quiz_options`
* **Used By Group 1:** ดึงเนื้อหาประจำบทเรียน 8 บทเมื่อผู้เรียนเปิดอ่าน

---

## 11. HSK Structure (Group 1 ONLY)

Group 1 รับผิดชอบบทเรียนในหลักสูตร HSK ทั้งหมด **8 บทเรียน**:

```text
Group 1 HSK Structure
├── HSK 1 (5 บทเรียน)
│   ├── Lesson 1: AI小语，你好！ (hsk1-l1)
│   ├── Lesson 2: 我叫李文 (hsk1-l2)
│   ├── Lesson 3: 我是中国人 (hsk1-l3)
│   ├── Lesson 12: 昨天下雪了 (hsk1-l12)
│   └── Lesson 14: 我看了一个电影 (hsk1-l14)
├── HSK 2 (1 บทเรียน)
│   └── Lesson 13: 我们爱上中文课 (hsk2-l13)
└── HSK 3 (2 บทเรียน)
    ├── Lesson 15: 我是半个南京人 (hsk3-l15)
    └── Lesson 17: 我要多向认真的人学习 (hsk3-l17)
```

---

## 12. Every Lesson Assigned to Group 1 (วิเคราะห์ครบ 8 บท)

### 1) HSK 1 — Lesson 1
* **ID:** `hsk1-l1`
* **Chinese Title:** `AI小语，你好！`
* **Pinyin:** `AI Xiǎoyǔ, nǐ hǎo!`
* **Thai Title:** `สวัสดีจ้า AI เสี่ยวหวี่!`
* **File:** `component/cont/hsk1/sub/l01.jsx`
* **Content:** คำศัพท์ 13 คำ (`你好`, `你`, `好`, `我`, `叫`...), ไวยากรณ์การใช้ `叫` และคำถาม `几岁`/`多大`
* **Interactive Features:** การ์ดคำศัพท์, บทสนทนา, Quiz
* **User Capabilities:** ฝึกทักทายและบอกชื่อตนเองเบื้องต้น

### 2) HSK 1 — Lesson 2
* **ID:** `hsk1-l2`
* **Chinese Title:** `我叫李文`
* **Pinyin:** `Wǒ jiào Lǐ Wén`
* **Thai Title:** `ฉันชื่อหลี่เหวิน`
* **File:** `component/cont/hsk1/sub/l02.jsx`
* **Content:** คำศัพท์ 15 คำ (`是`, `老师`, `学生`, `人`, `中国`...), ไวยากรณ์ปฏิเสธ `不` และประโยคคำถาม `吗`
* **Interactive Features:** การ์ดคำศัพท์, Audio TTS

### 3) HSK 1 — Lesson 3
* **ID:** `hsk1-l3`
* **Chinese Title:** `我是中国人`
* **Pinyin:** `Wǒ shì Zhōngguó rén`
* **Thai Title:** `ฉันเป็นคนจีน`
* **File:** `component/cont/hsk1/sub/l03.jsx`
* **Content:** คำศัพท์ 22 คำ (`家`, `有`, `口`, `爸爸`, `妈妈`...), ไวยากรณ์การใช้ `有` และลักษณนาม `口`
* **Interactive Features:** การ์ดคำศัพท์, สื่อภาพประกอบ

### 4) HSK 1 — Lesson 12
* **ID:** `hsk1-l12`
* **Chinese Title:** `昨天下雪了`
* **Pinyin:** `Zuótiān xià xuě le`
* **Thai Title:** `เมื่อวานหิมะตก`
* **File:** `component/cont/hsk1/sub/l12.jsx`
* **Content:** คำศัพท์สภาพอากาศ อดีตกาล `了`
* **Interactive Features:** 3 Mini-games (Vocab Sound Quiz, Sentence Builder, Matcher), WebAudio SFX, Chinese TTS, คู่มือกฎลำดับขีด

### 5) HSK 1 — Lesson 14
* **ID:** `hsk1-l14`
* **Chinese Title:** `我看了一个电影`
* **Pinyin:** `Wǒ kànle yí ge diànyǐng`
* **Thai Title:** `ฉันดูหนังมาหนึ่งเรื่อง`
* **File:** `component/cont/hsk1/sub/l14.jsx`
* **Content:** คำศัพท์กิจกรรมยามว่าง กริยา + ลักษณนาม
* **Interactive Features:** 3 Mini-games, WebAudio SFX, เสียงพากย์ภาษาจีน, เครื่องมือเรียนรู้ลำดับขีด

### 6) HSK 2 — Lesson 13
* **ID:** `hsk2-l13`
* **Chinese Title:** `我们爱上中文课`
* **Pinyin:** `Wǒmen ài shàng Zhōngwén kè`
* **Thai Title:** `พวกเราหลงรักวิชาภาษาจีน`
* **File:** `component/cont/hsk2/sub/l13.jsx`
* **Content:** คำศัพท์ 25 คำ ไวยากรณ์กริยานุเคราะห์ `爱`
* **Interactive Features:** แท็บ Warmup, Vocabulary, Grammar, Dialogue, Quiz

### 7) HSK 3 — Lesson 15
* **ID:** `hsk3-l15`
* **Chinese Title:** `我是半个南京人`
* **Pinyin:** `Wǒ shì bàn ge Nánjīng rén`
* **Thai Title:** `ฉันเป็นคนหนานจิงครึ่งหนึ่ง`
* **File:** `component/cont/hsk3/sub/l15.jsx`
* **Content:** คำศัพท์ 30 คำ ประโยคบอกภูมิลำเนา
* **Interactive Features:** ฝังชุดเกม 6 Mini-Games (`LessonGameSuite`: Memory Match, Sentence Builder, Fill in Blank)

### 8) HSK 3 — Lesson 17
* **ID:** `hsk3-l17`
* **Chinese Title:** `我要多向认真的人学习`
* **Pinyin:** `Wǒ yào duō xiàng rènzhēn de rén xuéxí`
* **Thai Title:** `ฉันควรเรียนรู้จากคนที่ตั้งใจให้มากขึ้น`
* **File:** `component/cont/hsk3/sub/l17.jsx`
* **Content:** คำศัพท์ 28 คำ โครงสร้างไวยากรณ์ `向...学习`
* **Interactive Features:** ฝังชุดเกม 6 Mini-Games (`LessonGameSuite`: Speed Challenge, Memory Sequence, Who Am I?)

---

## 13. Vocabulary & Grammar (Group 1)

* **Vocabulary:** ครอบคลุมคำศัพท์การทักทาย สัญชาติ ครอบครัว สภาพอากาศ กิจกรรมยามว่าง และภูมิลำเนา รวมกว่า 100+ คำ
* **Grammar Points:**
  1. `叫` (การเรียกชื่อ): `主语 + 叫 + 名字`
  2. `是` (ประโยคบอกเล่าสัญชาติ/อาชีพ): `主语 + 是 + 身份`
  3. `有` (การแสดงการมี): `主语 + 有 + 数量 + 宾语`
  4. `了` (การเกิดเหตุการณ์ในอดีต): `动词 + 了`
  5. `向...学习` (การเรียนรู้จากผู้อื่น): `向 + 人 + 学习`

---

## 14. Mini-Games Used by Group 1

1. **Vocab Sound Quiz (ใน L12 & L14):** ฟังเสียงพากย์ภาษาจีนแล้วเลือกคำศัพท์ที่ถูกต้อง
2. **Sentence Builder (ใน L12, L14 & L15):** เรียงบล็อกคำศัพท์ภาษาจีนให้เป็นประโยคตามไวยากรณ์
3. **Matcher / Memory Match (ใน L12, L14 & L15):** เปิดการ์ดจับคู่คำศัพท์จีน-ไทย
4. **Fill in the Blank (ใน L15):** เลือกคำศัพท์เติมลงในช่องว่างของประโยค
5. **Speed Challenge (ใน L17):** เกมตอบคำถามสปีดควิซจับเวลา
6. **Memory Sequence (ใน L17):** เกมจำลำดับคำศัพท์แล้วกดตาม
7. **Who Am I? (ใน L17):** เกมทายตัวตนคำศัพท์จากคำใบ้ภาษาจีน

---

## 15. Audio / TTS / Stroke Order (Group 1)

* **WebAudio & Sound Effects:** เล่นเสียงเอฟเฟกต์โต้ตอบเมื่อตอบถูก/ตอบผิดในมินิเกม
* **Chinese TTS:** รองรับ Web Speech API (`window.speechSynthesis`) สำหรับอ่านออกเสียงตัวอักษรจีนในหน้าเรียนรู้
* **Stroke Order Rules:** แสดงกฎลำดับขีดการเขียนตัวอักษรจีน (เช่น จากซ้ายไปขวา จากบนลงล่าง) ในหน้า `l12.jsx` และ `l14.jsx`

---

## 16. UI / UX Design System (Group 1)

* **Theme Aesthetics:** สำนักยุทธ์จีนประยุกต์ (Martial Arts Theme / Shifu Style)
* **Primary Colors:** Cinnamon Red (`#d85b47`), Amber Gold (`#f59e0b`), Deep Slate (`#0f172a`, `#1e293b`)
* **Typography:** `Noto Sans SC`, `Inter`, `Sarabun`
* **Responsive Layout:**
  * Desktop (≥ 1024px): Top Header Bar (`NavNormal`) + Grid Layout
  * Mobile (≤ 768px): Bottom Floating Bar (`NavBottom`) + Stacked Cards View

---

## 17. Feature Matrix (Group 1 ONLY)

| Feature | Group 1 File | Shared Dependency | API Endpoint | Database Table | Status |
| --- | --- | --- | --- | --- | --- |
| Hero Showcase Banner | `Group1App.jsx` | N/A | `GET /api/groups/group-1` | `project_groups` | Implemented |
| HSK 1 - 3 Tab Router | `Group1App.jsx` | N/A | N/A | N/A | Implemented |
| HSK 1 Sub-pages (L12, L14) | `l12.jsx`, `l14.jsx` | N/A | Local Data / API | `vocabulary` | Implemented |
| HSK 2 Sub-page (L13) | `l13.jsx` | N/A | Local Data / API | `lessons` | Implemented |
| HSK 3 Mini-Games (L15, L17) | `l15.jsx`, `l17.jsx` | `LessonGameSuite.jsx` | Local Data | N/A | Implemented |
| Desktop & Mobile Layout | `nav-normal.jsx`, `nav-bottom.jsx` | N/A | N/A | N/A | Implemented |

---

## 18. Limitations & Missing Features (Group 1)

* **ไม่พบระบบ Persistent Progress สำหรับ Group 1 บน Server Database:** (ตาราง `learner_progress` ถูกลบแล้ว และ Endpoint `/api/progress` คืนค่า HTTP 410)
* **การเก็บประวัติล่าสุด:** ใช้วิธีบันทึกความก้าวหน้าลงใน Client `localStorage` ชั่วคราวผ่าน `recordRecentLesson(1, lesson)`

---

## 19. Final Group 1 Summary Architecture

```text
Group 1 (Port 8102 — Theme: การทักทาย & แนะนำตัว)
 ↓
Architecture: React 19 + Vite 8 + GSAP 3.15 + Tailwind CSS 3.4 + Express API (Port 5101)
 ↓
HSK Responsible Lessons (8 Lessons Total):
 - HSK 1 (5 Lessons): hsk1-l1, hsk1-l2, hsk1-l3, hsk1-l12, hsk1-l14
 - HSK 2 (1 Lesson):  hsk2-l13
 - HSK 3 (2 Lessons): hsk3-l15, hsk3-l18
 ↓
Key Features: Hero Showcase Banner, URL Tab Router, Vocab Flip Cards, Stroke Order Guides, Embedded 6-Mini-Game Suite
 ↓
Data Flow: Database -> Express GET /api/groups/group-1 -> apiService -> Group1App State -> HSK Sub-pages & Games
 ↓
Design: Martial Arts Theme (Red #d85b47 / Amber Gold Gradient / Dark Glassmorphic Cards)
```
