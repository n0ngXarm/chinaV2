# SUMMARY.md — เอกสารวิเคราะห์ระบบของโปรเจกต์ HuaYun China-v2 (ฉบับอ้างอิง Source Code จริง)

> **Source of Truth Warning:** เอกสารนี้วิเคราะห์และสรุปจาก Source Code จริงของ Repository **HuaYun China-v2** โดยตรง ไม่มีการคาดเดา สมมติ หรือสร้างข้อมูลที่ไม่มีอยู่จริง หากส่วนใดไม่พบใน Repository จะระบุว่า *"ไม่พบข้อมูลใน Repository"* อย่างชัดเจน

---

## 1. Project Overview

* **ชื่อโปรเจกต์:** HuaYun China-v2 (เว็บไซต์เรียนภาษาจีนสำหรับโปรเจกต์กลุ่ม)
* **เป้าหมายของระบบ:** เป็นแพลตฟอร์มการเรียนรู้ภาษาจีนแบบโต้ตอบ (Interactive Learning Platform) รวบรวมเนื้อหาบทเรียนตามหลักสูตร New HSK Course ระดับ HSK 1, HSK 2 และ HSK 3 รวมทั้งสิ้น 48 บทเรียน โดยแบ่งการนำเสนอตามธีมออกเป็น 5 กลุ่ม (Group 1-5) พร้อม Central Hub Dashboard (Port 8101 / 8111) สำหรับภาพรวมโปรเจกต์และติดตามสถานะงาน
* **ผู้ใช้งานเป้าหมาย:** นักเรียน/ผู้เรียนภาษาจีน HSK 1-3, อาจารย์/ผู้ประเมินโครงการ, และสมาชิกกลุ่มพัฒนาโปรเจกต์ (17 คน)
* **การแบ่งกลุ่มธีมและพอร์ต (Surface Architecture):**
  * **Central Hub Dashboard (Port 8101 / 8111):** ศูนย์กลางติดตามภาพรวม 48 บทเรียน, สถานะ 5 กลุ่ม, 3D Bookshelf, รายชื่อสมาชิกและ Task Progress, และระบบแจ้งรายงานปัญหา (Issue Report)
  * **Group 1 (Port 8102):** ธีม *"การทักทาย & แนะนำตัว"* — นำเสนอด้วย Martial Arts Theme, Vocab Flip Cards, Pinyin Tones Guide, AI Speech Battle และ Embedded Game Suite (Lesson 15 & 17)
  * **Group 2 (Port 8103):** ธีม *"ครอบครัว & ตัวเลข & เวลา"* — นำเสนอด้วย Standalone Game Hub (HSK1 Vocab Match, HSK2 Listen & Fill, HSK3 Speed Quiz, และ canvas กระดานคัดลายมือ 米字格 Rice Grid)
  * **Group 3 (Port 8104):** ธีม *"กิจกรรมประจำวัน & อาหาร & การซื้อของ"* — นำเสนอด้วย Reading Theatre (Story Reader / Visual Novel 48 บทเรียน) พร้อมฉากหลัง WebP 144 ฉาก, WebAudio Neural Audio, QTE และ Sentence Builder
  * **Group 4 (Port 8105):** ธีม *"การเดินทาง & สถานที่ & ทิศทาง"* — นำเสนอด้วย Group Portal Template จัดวางบทเรียน 10 บทตามธีม
  * **Group 5 (Port 8106):** ธีม *"การทำงาน & งานอดิเรก & สุขภาพ"* — นำเสนอด้วย Group Portal Template พร้อมระบบเสียงบทสนทนา Neural TTS (18 เสียง)
* **เทคโนโลยีหลัก:**
  * **Frontend:** React 19.2.7 + Vite 8.1.1 + GSAP 3.15 + Three.js 0.185 + Tailwind CSS 3.4
  * **Backend:** Node.js Express.js API (Port 5101) + `pg` (PostgreSQL client)
  * **Database:** PostgreSQL 16 (ใน Docker Compose volume `china_v2_pgdata`)
  * **Authentication:** ไม่มีระบบสมาชิก/เข้าสู่ระบบจริง (ลบ key เก่าใน `localStorage` และ query params ออกที่ `main.jsx`)
  * **API:** RESTful JSON APIs บน Express
  * **Deployment / Infra:** Docker Compose (Nginx Gateway + 6 Nginx Frontend Services + Express Backend + Postgres DB + Cloudflare Tunnel Service ใน profile production)

---

## 2. Technology Stack

| Category | Technology | Version | Purpose |
| --- | --- | --- | --- |
| **Frontend Framework** | React | ^19.2.7 | UI Component Architecture & State Rendering |
| **Frontend DOM** | React DOM | ^19.2.7 | React DOM Renderer |
| **Build Tool & Dev Server** | Vite | ^8.1.1 | ESM Build Tool, HMR, Multi-surface Environment Handling |
| **3D / Canvas Graphics** | Three.js | ^0.185.1 | 3D Bookshelf (`PremiumBookshelf3D.jsx`) & Background Visuals (`ThreeBackdrop.jsx`) |
| **Animation Library** | GSAP (GreenSock) | ^3.15.0 | Micro-interactions, UI Transitions, Hover animations |
| **Styling & Utilities** | Tailwind CSS | ^3.4.18 | Utility-first CSS classes & Design System tokens |
| **CSS Processing** | PostCSS / Autoprefixer | ^8.5.6 / ^10.4.23 | CSS Pre-processing & Browser Vendor Prefixing |
| **Backend Runtime** | Node.js (Built-in Test Runner) | ES Modules | Server Environment & Native Test Runner (`node --test`) |
| **Backend Framework** | Express.js | ^4.19.2 | REST API Web Server & Route Handling |
| **Database Engine** | PostgreSQL | 16-alpine | Relational Database Engine |
| **Database Driver** | `pg` (node-postgres) | ^8.13.1 | Database Connection Pool & Query Execution |
| **CORS Control** | `cors` | ^2.8.5 | Domain Origin Allowlist Enforcement |
| **Reverse Proxy / Gateway** | Nginx | Alpine | Gateway Port 8101 Forwarding & 6 Frontend Container Static Server |
| **Containerization** | Docker / Docker Compose | Compose v2 | Multi-container Orchestration & Resource Isolation |
| **Tunnel / Ingress** | Cloudflare Tunnel | cloudflared | Zero-trust HTTPS Production Ingress |

---

## 3. Project Structure

```text
China-v2/
├── .agent/                      # Agent Operating Governance & Rules
├── apps/
│   ├── backend/                 # Node.js Express Backend Service (Port 5101)
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── src/
│   │   │   ├── app.js           # Express App Configuration & Route Mounting
│   │   │   ├── server.js        # HTTP Server Listener Entry Point
│   │   │   ├── lib/             # Backend Config (`config.js`), Copy (`copy.js`), DB Client (`db.js`)
│   │   │   ├── middleware/      # Error Handler (`error-handler.js`), 404 (`not-found.js`)
│   │   │   └── modules/         # API Modules (books, dashboard, groups, health, lessons, quiz, reports, tasks)
│   │   └── tests/               # Backend Integration & Unit Tests
│   ├── frontend/                # React Vite Multi-Surface Web Application (Ports 8101-8106)
│   │   ├── Dockerfile
│   │   ├── nginx.conf           # Static Nginx Config & API Proxying
│   │   ├── package.json
│   │   ├── tailwind.config.js
│   │   ├── vite.config.js
│   │   ├── public/              # Static Web Assets (images, sound effects, audio files)
│   │   └── src/
│   │       ├── main.jsx         # React Entry Point, Cleanup Storage, Render SurfaceLoader
│   │       ├── app/             # Dynamic Surface Resolution (`SurfaceLoader.jsx`, `surface-registry.js`)
│   │       ├── shared/          # Shared Components, Features, Hooks, Services, Styles
│   │       │   ├── components/  # 3D Bookshelf, BookReader, Layout
│   │       │   ├── features/    # Embedded Mini-Games (`games/`), Group Portal Framework (`group-portal/`)
│   │       │   ├── hooks/       # `useGroup.js`, `useLesson.js`, `useTheme.js`, `useDeferredMedia.js`
│   │       │   ├── lib/         # `adaptive-performance.js`, `surface-url.js`, `copy.js`, `utils.js`
│   │       │   ├── services/    # `api.service.js` (Frontend API Consumer)
│   │       │   └── styles/      # `global.css`, `runtime.css`
│   │       └── surfaces/        # 6 Port-owned Surface Applications
│   │           ├── central-8101/# Port 8101 / 8111 Central Dashboard Hub
│   │           ├── group-1-8102/# Port 8102 Martial Arts & Speech Battle Surface
│   │           ├── group-2-8103/# Port 8103 Game Hub & Rice Grid Canvas Surface
│   │           ├── group-3-8104/# Port 8104 Interactive Reading Theatre (48 Lessons)
│   │           ├── group-4-8105/# Port 8105 Group Portal Surface
│   │           └── group-5-8106/# Port 8106 Group Portal Surface
│   ├── gateway/                 # Nginx Gateway Container (Port 8101 Routing)
│   └── tunnel-origin/           # Cloudflare Origin Proxy Config
├── database/                    # Database Initializations & Migrations
│   ├── init/                    # `001_schema.sql`, `002_seed.sql`, `003_current_data.sql`
│   ├── migrations/              # Migration Scripts `001` - `010`
│   └── runners/                 # Docker SQL Init Scripts
├── docs/                        # Project Documentation
│   └── system-analysis/         # System Analysis & HTML Mockup Generation Prompt (ใหม่)
│       ├── SUMMARY.md           # System Architecture Summary Document (ไฟล์นี้)
│       └── PROMPT.md            # HTML Mockup Prompt Document
├── docker-compose.yml           # Docker Infrastructure Definitions
└── scripts/                     # Utility & Smoke Test Scripts (`smoke-test.mjs`, `db-viewer.py`)
```

### รายละเอียด Folder / File สำคัญ

1. **`apps/backend/src/app.js`**
   * **Path:** `apps/backend/src/app.js`
   * **Purpose:** กำหนดค่า Express App, CORS Policy, Mount API Sub-routers (`/health`, `/api/books`, `/api/groups`, `/api/lessons`, `/api/quiz`, `/api/reports`, `/api/tasks`, `/api/dashboard`) และกำหนด `/api/progress` ให้คืนค่า HTTP 410 (Gone)
   * **Dependencies:** `express`, `cors`, `./lib/config.js`, `./lib/copy.js`
   * **Imported By:** `apps/backend/src/server.js`, `apps/backend/tests/*`
   * **Exports:** `app` (default)
2. **`apps/frontend/src/app/surface-registry.js`**
   * **Path:** `apps/frontend/src/app/surface-registry.js`
   * **Purpose:** ฟังก์ชัน `resolveSurfaceComponent(VITE_GROUP_ID)` เลือกโหลด Bundle และ CSS ตาม Build Time Flag (`VITE_GROUP_ID` = 0..5) แบบ Dynamic Lazy Import
   * **Dependencies:** `react` (lazy)
   * **Imported By:** `apps/frontend/src/app/SurfaceLoader.jsx`
   * **Exports:** `resolveSurfaceComponent`
3. **`apps/frontend/src/shared/services/api.service.js`**
   * **Path:** `apps/frontend/src/shared/services/api.service.js`
   * **Purpose:** Service ฝั่ง Client สำหรับดึงข้อมูล API จาก Backend Express
   * **Dependencies:** `import.meta.env.VITE_API_URL`
   * **Imported By:** `useGroup.js`, `useLesson.js`, `GroupPortalApp.jsx`, `CentralApp.jsx`
   * **Exports:** `apiService`
4. **`apps/frontend/src/surfaces/group-3-8104/ReadingTheatre.jsx`**
   * **Path:** `apps/frontend/src/surfaces/group-3-8104/ReadingTheatre.jsx`
   * **Purpose:** หน้าจอ Visual Novel Interactive Story Reader สำหรับบทเรียนทั้ง 48 บท รองรับโหมด 2D Roleplay, QTE, Sentence Builder, WebAudio TTS
   * **Dependencies:** `./data/lessons.js`, `./group-3.audio.js`, `./group-3.routes.js`
   * **Imported By:** `apps/frontend/src/surfaces/group-3-8104/Group3App.jsx`
   * **Exports:** `ReadingTheatre` (default)
5. **`database/init/001_schema.sql`**
   * **Path:** `database/init/001_schema.sql`
   * **Purpose:** กำหนดโครงสร้างตาราง PostgreSQL หลัก 13 ตาราง (`lesson_books`, `lessons`, `project_groups`, `group_lessons`, `group_members`, `vocabulary`, `grammar_points`, `dialogues`, `quiz_questions`, `quiz_options`, `group_tasks`, `deployment_status`, `issue_reports`)
   * **Dependencies:** PostgreSQL DDL
   * **Imported By:** Docker Compose container `china-v2-db` (`docker-entrypoint-initdb.d/`)

---

## 4. System Architecture

### Runtime Request & Component Flow

```mermaid
graph TD
    Client[User Browser] -->|Requests Port 8101-8106| Nginx[Nginx Gateway / Surface Container]
    Nginx -->|Serves Static Bundle| ReactApp[React Surface App]
    ReactApp -->|Main.jsx Initialization| SurfaceLoader[SurfaceLoader & surface-registry.js]
    SurfaceLoader -->|Loads Target Surface| SurfaceView[Surface Component e.g. Group3App / CentralApp]
    SurfaceView -->|Calls Service/Hook| APIService[apiService / useGroup / useLesson]
    APIService -->|HTTP REST Fetch| ExpressBackend[Express.js API Backend Port 5101]
    ExpressBackend -->|Executes SQL Query| PGDB[(PostgreSQL 16 Database)]
    PGDB -->|Returns Query Rows| ExpressBackend
    ExpressBackend -->|JSON Response| APIService
    APIService -->|React State Update| SurfaceView
    SurfaceView -->|Render Components & WebAudio TTS| UI[User Interface]
```

---

## 5. Routes / Pages

### 1) Central Hub (Port 8101 / 8111)

| Route | File | Purpose | API Used | Auth | User Actions |
| --- | --- | --- | --- | --- | --- |
| `/` or `/home` | `CentralApp.jsx` / `home.jsx` | Dashboard สรุปบทเรียน 48 บท, การ์ด 5 กลุ่ม, สถิติโปรเจกต์ | `/api/dashboard`, `/api/groups` | None | คลิกเลือกดูรายละเอียดกลุ่ม, ดูสถิติ |
| `/learning` | `CentralApp.jsx` / `learning.jsx` | 3D Bookshelf แสดงหนังสือ 3 เล่ม (HSK1-3) และบทเรียนทั้งหมด | `/api/books`, `/api/lessons` | None | หมุน/เลือกหนังสือ, คลิกเปิดบทเรียน |
| `/details` | `CentralApp.jsx` / `details.jsx` | รายละเอียดเชิงลึกโปรเจกต์ สมาชิก 17 คน งานที่ได้รับมอบหมาย | `/api/groups`, `/api/tasks` | None | กรองกลุ่มสมาชิก, ดูสถานะงาน |
| `/report` | `CentralApp.jsx` | Modal แจ้งรายงานปัญหา (Issue Report) | POST `/api/reports` | None | กรอกประเภท ความรุนแรง คำอธิบาย ส่งรายงาน |

### 2) Group 1 (Port 8102)

| Route | File | Purpose | API Used | Auth | User Actions |
| --- | --- | --- | --- | --- | --- |
| `/group1` or `/` | `Group1App.jsx` | Overview, Hero, Vocab Cards, Pinyin Guide, Speech Battle | `/api/groups/group-1` | None | สลับแท็บ, ฝึกออกเสียง, เล่นเกม Speech Battle |
| `/hsk1/lesson-12` | `l12.jsx` | บทเรียน HSK1 Lesson 12 Interactive (3 Mini-games) | Local Data / API | None | เล่น Vocab Sound Quiz, Sentence Builder, Matcher |
| `/hsk1/lesson-14` | `l14.jsx` | บทเรียน HSK1 Lesson 14 Interactive (3 Mini-games) | Local Data / API | None | เล่น Mini-games, อ่านกฎลำดับขีด |
| `/hsk2/lesson-13` | `l13.jsx` | บทเรียน HSK2 Lesson 13 Interactive | Local Data / API | None | เรียน Vocabulary/Grammar, เล่นแบบฝึกหัด |
| `/hsk3/lesson-15` | `l15.jsx` | บทเรียน HSK3 Lesson 15 + Embedded 6-Game Suite | Local Data / API | None | เล่น Memory Match, Sentence Builder, Fill Blank |
| `/hsk3/lesson-17` | `l17.jsx` | บทเรียน HSK3 Lesson 17 + Embedded 6-Game Suite | Local Data / API | None | เล่น Speed Challenge, Memory Sequence, Who Am I? |

### 3) Group 2 (Port 8103)

| Route | File | Purpose | API Used | Auth | User Actions |
| --- | --- | --- | --- | --- | --- |
| `/group2` or `/` | `Group2App.jsx` | Overview บทเรียนกลุ่ม 2 | `/api/groups/group-2` | None | ดูบทเรียนกลุ่ม 2, เข้าสู่ศูนย์เกม |
| `/home/games` | `GameHub.jsx` | ศูนย์กลางเกมกลุ่ม 2 (4 เกม) | `/api/groups/group-2` | None | เลือกเล่น 1 ใน 4 เกม, สะสมคะแนน high score |

### 4) Group 3 (Port 8104)

| Route | File | Purpose | API Used | Auth | User Actions |
| --- | --- | --- | --- | --- | --- |
| `/group3` or `/` | `Group3App.jsx` | Catalog คัดเลือกบทเรียนทั้ง 48 บทเรียน | Local Data / API | None | สลับแท็บ HSK1/2/3, เลือกบทเรียน |
| `/home/:level/:slug/` | `ReadingTheatre.jsx` | Interactive Reading Theatre (Story Reader) 48 บท | Local Data / Audio | None | เลือกบทบาท (Roleplay), เล่นเสียง Neural TTS, ตอบ QTE, เรียงประโยค |
| `/group3/games` | `Group3App.jsx` / `games/` | Arcade Hub เกมประจำบทเรียน | Local Data | None | เล่นเกมทดสอบความจำ/คำศัพท์ประจำบท |

### 5) Group 4 (Port 8105) & Group 5 (Port 8106)

| Route | File | Purpose | API Used | Auth | User Actions |
| --- | --- | --- | --- | --- | --- |
| `/group4`, `/group5` | `GroupPortalApp.jsx` | Portal แสดงข้อมูลกลุ่ม 10 บทเรียน, สมาชิก, เสียงสนทนา Neural TTS | `/api/groups/group-4`, `/group-5` | None | เลือกบทเรียน, ฟังเสียง Neural TTS ภาษาจีน, ดูคำศัพท์ |

---

## 6. Components

### หมวดจัดกลุ่ม Component ทั้งหมดใน Repository

1. **Layout & Framework:**
   * `SurfaceLoader.jsx` (`apps/frontend/src/app/SurfaceLoader.jsx`): Component โหลด Surface ตาม `VITE_GROUP_ID`
   * `GroupPortalApp.jsx` (`apps/frontend/src/shared/features/group-portal/GroupPortalApp.jsx`): Framework กลางสำหรับหน้า Group 1-5 Overview
   * `ThreeBackdrop.jsx` (`apps/frontend/src/shared/components/three/ThreeBackdrop.jsx`): Canvas 3D พื้นหลัง
2. **Dashboard & Central Hub:**
   * `CentralApp.jsx` (`apps/frontend/src/surfaces/central-8101/CentralApp.jsx`): แอปพลิเคชันศูนย์กลาง
   * `home.jsx` (`apps/frontend/src/surfaces/central-8101/components/home.jsx`): หน้า Dashboard สรุปข้อมูล
   * `learning.jsx` (`apps/frontend/src/surfaces/central-8101/components/learning.jsx`): หน้า Bookshelf รวมบทเรียน
   * `details.jsx` (`apps/frontend/src/surfaces/central-8101/components/details.jsx`): หน้าแสดงสมาชิกและ Task Board
3. **3D Bookshelf:**
   * `PremiumBookshelf3D.jsx` (`apps/frontend/src/shared/components/PremiumBookshelf3D.jsx`): ชั้นวางหนังสือ 3D Three.js Interctive
   * `BookReader.jsx` (`apps/frontend/src/shared/components/BookReader.jsx`): Modal/Drawer สำหรับอ่านบทเรียนจาก 3D Bookshelf
   * `SingleBookCanvas.jsx` (`apps/frontend/src/shared/components/SingleBookCanvas.jsx`): Canvas แสดงหนังสือ 3D แบบเดี่ยว
4. **Group 3 Reading Theatre (Visual Novel):**
   * `ReadingTheatre.jsx` (`apps/frontend/src/surfaces/group-3-8104/ReadingTheatre.jsx`): หน้าจออ่านเนื้อเรื่อง 48 บทเรียน
   * `Roleplay2D` (ใน `ReadingTheatre.jsx`): โหมด 2D Roleplay แสดงรูปตัวละครและกรอบคำพูด
   * `PlaybackDock` (ใน `ReadingTheatre.jsx`): Dock ควบคุมการเล่นเสียง เล่นอัตโนมัติ (Autoplay) ปรับระดับเสียง
5. **Interactive Mini-Games (Game Suite):**
   * `LessonGameSuite.jsx` (`apps/frontend/src/shared/features/games/LessonGameSuite.jsx`): Container รวม 6 เกม
   * `MemoryMatchGame.jsx`: เกมจับคู่คำศัพท์
   * `SentenceBuilderGame.jsx`: เกมเรียงประโยค
   * `FillInTheBlankGame.jsx`: เกมเติมคำในช่องว่าง
   * `SpeedChallengeGame.jsx`: เกมท้าทายความเร็ว
   * `MemorySequenceGame.jsx`: เกมจำลำดับคำ
   * `WhoAmIGame.jsx`: เกมทายตัวตนคำศัพท์
6. **Group 2 Standalone Game Hub:**
   * `GameHub.jsx` (`apps/frontend/src/surfaces/group-2-8103/games/GameHub.jsx`): ศูนย์กลางเกมกลุ่ม 2
   * `Hsk1MatchGame.jsx`: จับคู่ HSK 1 8 คู่
   * `Hsk2ListenFillGame.jsx`: ฟังเสียงแล้วเลือกตอบ 18 ข้อ
   * `Hsk3SpeedQuizGame.jsx`: ตอบคำถามสปีดควิซ 15 ข้อ
   * `WritingPractice.jsx`: Canvas ฝึกคัดลายมือภาษาจีนบนเส้นตาราง 米字格 (Rice Grid) 49 คำ
7. **Utility Components:**
   * `IssueReportModal` (ใน `CentralApp.jsx`): Modal ส่งฟีดแบ็ก/รายงานปัญหา

---

## 7. Functions

### ฟังก์ชันสำคัญของระบบ Backend & Frontend

1. **Backend Service Functions (`apps/backend/src/modules/`):**
   * `getDashboard()` (`dashboard/dashboard.service.js`): ดึงข้อมูลสรุปหนังสือ บทเรียน กลุ่ม สมาชิก และงานทั้งหมด
   * `getLesson(lessonId)` (`lessons/lessons.service.js`): ดึงข้อมูลบทเรียนเดี่ยว พร้อมคำศัพท์ ไวยากรณ์ บทสนทนา และควิซ
   * `submitQuiz({ lessonId, answers })` (`quiz/quiz.service.js`): ตรวจคำตอบควิซ คำนวณคะแนน เปรียบเทียบตัวเลือกถูก/ผิด
   * `submitAnonymousReport(report)` (`reports/reports.service.js`): บันทึกรายงานปัญหาลงตาราง `issue_reports`
2. **Frontend Service & Audio Functions:**
   * `apiService.getLessons(params)` (`shared/services/api.service.js`): เรียก REST GET `/api/lessons`
   * `unlockChineseAudio()` (`surfaces/group-3-8104/group-3.audio.js`): ปลดล็อก WebAudio Context สำหรับ Browser Autoplay Policy
   * `playSentenceAudio(audioKey)` (`surfaces/group-3-8104/group-3.audio.js`): เล่นไฟล์เสียง Neural MP3 ประจำประโยค หรือ Fallback ไปยัง Browser TTS
   * `resolveSurfaceComponent(rawGroupId)` (`app/surface-registry.js`): แมป Dynamic Bundle ตาม `VITE_GROUP_ID`

---

## 8. Data Flow

```text
PostgreSQL 16 Database
   ↓ (pg pool query execution)
Express.js Router & Service Layer (apps/backend/src/modules/*)
   ↓ (JSON response via HTTP REST Port 5101)
Frontend API Service (`apiService.js` / `fetchJson`)
   ↓ (Async promise resolution)
React Custom Hooks (`useGroup.js`, `useLesson.js`, `useState`)
   ↓ (State distribution to components)
React Surface Component Rendering (`GroupPortalApp`, `ReadingTheatre`, `CentralApp`)
   ↓ (Event Handler / User Click e.g. Submit Quiz or Play Audio)
State Update / WebAudio Playback / POST `/api/quiz/submit`
```

---

## 9. Data Fetching

* **Source:** Backend API Express (`http://127.0.0.1:5101`) หรือ Direct Embedded Static JSON Data (สำหรับ Group 3 & Mini-games)
* **Function ดึงข้อมูล:** `apiService.getLessons()`, `apiService.getGroupDetail()`, `useLesson()`, `useGroup()`
* **HTTP Method:** `GET` สำหรับการดึงข้อมูลทั้งหมด, `POST` สำหรับ `/api/quiz/submit` และ `/api/reports`
* **Loading / Error Handling:** ใช้ React `useState` (`loading`, `error`) แสดง Spinner ล้อหมุน หรือข้อความ Error Alert กรณี Network หรือ API ขัดข้อง
* **Pagination / Filtering / Sorting:**
  * **Filtering:** กรองบทเรียนตามระดับ HSK (1, 2, 3) ใน API `/api/lessons/hsk/:level` หรือ client-side filter
  * **Sorting:** เรียงลำดับบทเรียนตาม `sort_order` หรือ `lesson_number` ใน SQL query (`ORDER BY sort_order ASC`)
* **Caching / Revalidation:** ไม่พบการใช้ SWR/React Query; ใช้ React State Caching ระดับ Component Mount

---

## 10. API

| Method | Endpoint | Purpose | Auth | Database Table Used |
| --- | --- | --- | --- | --- |
| `GET` | `/health` | ตรวจสอบสถานะ Server & DB Connection | None | Connection Test (`SELECT 1`) |
| `GET` | `/api/books` | ดึงรายชื่อหนังสือเรียนทั้งหมด (HSK 1-3) | None | `lesson_books` |
| `GET` | `/api/groups` | ดึงรายชื่อ 5 กลุ่มธีม | None | `project_groups`, `group_members`, `deployment_status` |
| `GET` | `/api/groups/:groupId` | ดึงรายละเอียดกลุ่ม สมาชิก งาน บทเรียน | None | `project_groups`, `group_members`, `group_tasks`, `lessons` |
| `GET` | `/api/lessons` | ดึงรายการบทเรียนทั้งหมด 48 บท | None | `lessons`, `lesson_books` |
| `GET` | `/api/lessons/hsk/:level` | ดึงรายการบทเรียนแยกตาม HSK (1..3) | None | `lessons` |
| `GET` | `/api/lessons/:lessonId` | ดึงรายละเอียดบทเรียน 1 บทพร้อมองค์ประกอบ | None | `lessons`, `vocabulary`, `grammar_points`, `dialogues`, `quiz_questions` |
| `GET` | `/api/lessons/:lessonId/vocabulary` | ดึงคำศัพท์ประจำบท | None | `vocabulary` |
| `GET` | `/api/lessons/:lessonId/grammar` | ดึงไวยากรณ์ประจำบท | None | `grammar_points` |
| `GET` | `/api/lessons/:lessonId/dialogues` | ดึงบทสนทนาประจำบท | None | `dialogues` |
| `GET` | `/api/lessons/:lessonId/quiz` | ดึงควิซและตัวเลือกประจำบท | None | `quiz_questions`, `quiz_options` |
| `POST` | `/api/quiz/submit` | ส่งคำตอบควิซและตรวจคะแนน | None | `quiz_options` |
| `POST` | `/api/reports` | ส่งรายงานปัญหา (Bug/Suggestion) | None | `issue_reports` |
| `GET` | `/api/tasks` | ดึงรายการ Task งานสมาชิกทุกกลุ่ม | None | `group_tasks` |
| `GET` | `/api/dashboard` | ดึงข้อมูลภาพรวมระบบทั้งหมด | None | ทุกตารางหลัก |
| `ALL` | `/api/progress` | **ปิดใช้งาน** (คืนค่า HTTP 410 Gone) | None | N/A (`learner_progress` ถูกลบแล้ว) |

---

## 11. Database

### ER Diagram (Mermaid)

```mermaid
erDiagram
    lesson_books ||--o{ lessons : contains
    lessons ||--o{ vocabulary : has
    lessons ||--o{ grammar_points : has
    lessons ||--o{ dialogues : has
    lessons ||--o{ quiz_questions : has
    quiz_questions ||--o{ quiz_options : has
    project_groups ||--o{ group_lessons : maps
    lessons ||--o{ group_lessons : maps
    project_groups ||--o{ group_members : has
    project_groups ||--o{ group_tasks : manages
    project_groups ||--x| deployment_status : has
    issue_reports

    lesson_books {
        string id PK
        string name
        int total_lessons
        int sort_order
    }
    lessons {
        string id PK
        string book_id FK
        int lesson_number
        string title_zh
        string title_th
        int page_start
        int sort_order
    }
    project_groups {
        string id PK
        string name
        string theme
        int member_count
        int lesson_count
        string status
    }
    vocabulary {
        bigint id PK
        string lesson_id FK
        string hanzi
        string pinyin
        string thai
        string example
    }
    grammar_points {
        bigint id PK
        string lesson_id FK
        string pattern
        string explanation
        string example
    }
    dialogues {
        bigint id PK
        string lesson_id FK
        string speaker
        string hanzi
        string pinyin
        string thai
    }
    quiz_questions {
        bigint id PK
        string lesson_id FK
        string question
    }
    quiz_options {
        bigint id PK
        bigint question_id FK
        string label
        boolean is_correct
    }
    issue_reports {
        bigint id PK
        string category
        string severity
        string description
        string steps
    }
```

---

## 12. Authentication

> **สถานะจริงใน Repository:** ระบบ **ไม่มี** Authentication, Login, Register, Password, JWT, Token, หรือ Session Cookie
>
> ในไฟล์ `main.jsx` มีการสั่งเคลียร์ข้อมูลคีย์เกี่ยวกับ learner เก่า (`huayun_client_id`, `huayun_learner`, `huayun_p`) ออกจาก `localStorage` โดยอัตโนมัติเมื่อโหลดเว็บ

---

## 13. HSK Structure

โครงสร้างเนื้อหาตามหลักสูตร New HSK Course ใน Repository มีอยู่จริง **สมบูรณ์ทั้ง 48 บทเรียน (100%)**:

```text
HSK Structural Overview
├── HSK 1 (15 Lessons: hsk1-l1 ถึง hsk1-l15) — คำศัพท์ 258+ คำ, ไวยากรณ์, บทสนทนา, 3D/Visual Novel Scenes 45 ฉาก
├── HSK 2 (15 Lessons: hsk2-l1 ถึง hsk2-l15) — คำศัพท์ 250+ คำ, ไวยากรณ์, บทสนทนา, Visual Novel Scenes 45 ฉาก
└── HSK 3 (18 Lessons: hsk3-l1 ถึง hsk3-l18) — คำศัพท์ 300+ คำ, ไวยากรณ์, บทสนทนา, Visual Novel Scenes 54 ฉาก
```

* **จำนวนหนังสือ:** 3 เล่ม (`HSK1`, `HSK2`, `HSK3`)
* **จำนวนบทเรียนทั้งหมด:** 48 บทเรียน
* **องค์ประกอบต่อบท:** คำศัพท์ (Vocabulary), ไวยากรณ์ (Grammar), บทสนทนา (Dialogue), คำถามแบบทดสอบ (Quiz Questions & Options), ฉาก Visual Novel (Group 3 Scenes), ไฟล์เสียง Neural MP3 Audio

---

## 14. Chapter / Unit

ระบบจัดกลุ่ม 48 บทเรียนลงใน 5 กลุ่มธีมหลัก ดังนี้:

* **Group 1 (ธีม การทักทาย & แนะนำตัว):** HSK1 L1..L3, HSK1 L12, L14, HSK2 L13, HSK3 L15, L17
* **Group 2 (ธีม ครอบครัว & ตัวเลข & เวลา):** HSK1 L4..L6, HSK2 L1..L6, HSK3 L1..L3
* **Group 3 (ธีม กิจกรรมประจำวัน & อาหาร & การซื้อของ):** รวบรวม Visual Novel Story Reader ครบ 48 บทเรียน (HSK1 15 บท, HSK2 15 บท, HSK3 18 บท)
* **Group 4 (ธีม การเดินทาง & สถานที่ & ทิศทาง):** HSK1 L7..L9, HSK2 L7..L10, HSK3 L4..L6
* **Group 5 (ธีม การทำงาน & งานอดิเรก & สุขภาพ):** HSK1 L10..L11, HSK1 L13, HSK2 L11..L12, HSK2 L14..L15, HSK3 L7..L10

---

## 15. Lesson — วิเคราะห์บทเรียนที่มีอยู่จริงทั้ง 48 บท

### รายการบทเรียน HSK 1 (15 บทเรียน)

1. **HSK 1 Lesson 1 — AI小语，你好！ (Hello, AI Xiaoyu!)**
   * Lesson ID: `hsk1-l1`
   * Location: `database/init/003_current_data.sql`, `surfaces/group-3-8104/data/lesson-hsk1-l1.js`
   * Purpose: การทักทายและแนะนำตัวเบื้องต้น
   * Vocabulary: คำศัพท์ 13 คำ (你好, 你, 好, 陆星, 杨同乐, 华云, 小语, 我, 叫, 几, 岁, 多, 大)
   * Grammar: ไวยากรณ์ 2 หัวข้อ (`叫` แสดงการเรียกชื่อ, คำถาม `几岁`/`多大`)
   * Exercise & Quiz: มีคำถามควิซประจำบท + QTE + Sentence Builder ใน Group 3 Reader
2. **HSK 1 Lesson 2 — 我叫李文 (My name is Li Wen)**
   * Lesson ID: `hsk1-l2`
   * Vocabulary: คำศัพท์ 15 คำ (是, 老师, 学生, 人, 中国, 美国, 吗, 不...)
3. **HSK 1 Lesson 3 — 我是中国人 (I'm Chinese)**
   * Lesson ID: `hsk1-l3`
   * Vocabulary: คำศัพท์ 22 คำ (家, 有, 口, 爸爸, 妈妈, 哥哥, 姐姐...)
4. **HSK 1 Lesson 4 — 我有两个孩子 (I have two children)**
   * Lesson ID: `hsk1-l4`
   * Vocabulary: คำศัพท์ 21 คำ (工作, 医生, 医院, 想, 做, 钱, 块...)
5. **HSK 1 Lesson 5 — 今天我休息 (I'm off today)**
   * Lesson ID: `hsk1-l5`
   * Vocabulary: คำศัพท์ 22 คำ (今天, 明天, 昨天, 星期, 月, 号, 生日...)
6. **HSK 1 Lesson 6 — 你的手机号是多少 (What's your cell phone number?)** (`hsk1-l6`)
7. **HSK 1 Lesson 7 — 我晚上六点半下班 (I'll finish work at 6:30 in the evening)** (`hsk1-l7`)
8. **HSK 1 Lesson 8 — 我爸爸也在医院工作 (My father also works at a hospital)** (`hsk1-l8`)
9. **HSK 1 Lesson 9 — 我明天上午在学校学习 (I'll be studying at school tomorrow morning)** (`hsk1-l9`)
10. **HSK 1 Lesson 10 — 这里的汉字你认识吗 (Do you recognize the characters here?)** (`hsk1-l10`)
11. **HSK 1 Lesson 11 — 我读大学呢 (I'm studying at university)** (`hsk1-l11`)
12. **HSK 1 Lesson 12 — 昨天下雪了 (It snowed yesterday)** (`hsk1-l12` — มี Interactive Page พิเศษใน Group 1 `l12.jsx`)
13. **HSK 1 Lesson 13 — 我去商店买杯子 (I'm going to the store to buy a cup)** (`hsk1-l13`)
14. **HSK 1 Lesson 14 — 我看了一个电影 (I watched a movie)** (`hsk1-l14` — มี Interactive Page พิเศษใน Group 1 `l14.jsx`)
15. **HSK 1 Lesson 15 — 大兴机场见！ (See you at Daxing Airport!)** (`hsk1-l15`)

### รายการบทเรียน HSK 2 (15 บทเรียน)

1. **HSK 2 Lesson 1 — 她请我们吃了北京烤鸭 (She treated us to Peking Duck)** (`hsk2-l1`)
2. **HSK 2 Lesson 2 — 还是打车去北大吧 (Let’s take a taxi to Peking University instead)** (`hsk2-l2`)
3. **HSK 2 Lesson 3 — 我想去西安旅游 (I want to visit Xi’an)** (`hsk2-l3`)
4. **HSK 2 Lesson 4 — 你穿红色的很好看 (You look pretty good in red)** (`hsk2-l4`)
5. **HSK 2 Lesson 5 — 第一次去中国朋友家 (Visiting a Chinese friend’s home for the first time)** (`hsk2-l5`)
6. **HSK 2 Lesson 6 — 小雪，生日快乐！ (Happy birthday, Xiaoxue!)** (`hsk2-l6` — มีเกมเฉพาะใน Group 2 `Hsk2Lesson6Game.jsx`)
7. **HSK 2 Lesson 7 — 他篮球打得很好 (He plays basketball very well)** (`hsk2-l7`)
8. **HSK 2 Lesson 8 — 虽然你忘了，但是我记得 (Even though you forgot, I remembered)** (`hsk2-l8`)
9. **HSK 2 Lesson 9 — 我去买杯奶茶 (I’m going to buy a cup of bubble tea)** (`hsk2-l9`)
10. **HSK 2 Lesson 10 — 就要考试了 (The exam is coming)** (`hsk2-l10`)
11. **HSK 2 Lesson 11 — 我最喜欢吃中国菜 (I like Chinese food the most)** (`hsk2-l11`)
12. **HSK 2 Lesson 12 — 这里比北京冷多了 (It’s much colder here than in Beijing)** (`hsk2-l12`)
13. **HSK 2 Lesson 13 — 我们爱上中文课 (We love attending Chinese class)** (`hsk2-l13` — มี Interactive Page พิเศษใน Group 1 `l13.jsx`)
14. **HSK 2 Lesson 14 — 一个人过年多没意思啊 (Spending Spring Festival alone is so boring)** (`hsk2-l14`)
15. **HSK 2 Lesson 15 — 我想再去一次中国 (I want to visit China again)** (`hsk2-l15`)

### รายการบทเรียน HSK 3 (18 บทเรียน)

1. **HSK 3 Lesson 1 — 我们去机场接你们 (We will pick you up at the airport)** (`hsk3-l1`)
2. **HSK 3 Lesson 2 — 你们想吃什么就点什么 (You can order whatever you feel like)** (`hsk3-l2`)
3. **HSK 3 Lesson 3 — 这个小区挺好的 (This neighborhood is pretty nice)** (`hsk3-l3`)
4. **HSK 3 Lesson 4 — 这家宾馆跟别的都不一样 (This hotel is unlike any other)** (`hsk3-l4`)
5. **HSK 3 Lesson 5 — 这样的照片才好看 (Photos like these are the best)** (`hsk3-l5`)
6. **HSK 3 Lesson 6 — 高铁上还可以点外卖 (You can even order takeout on a high-speed train)** (`hsk3-l6`)
7. **HSK 3 Lesson 7 — 那条裙子比短裤更好看 (That skirt looks even better than the shorts)** (`hsk3-l7`)
8. **HSK 3 Lesson 8 — 今天我出院了 (Today I was discharged from the hospital)** (`hsk3-l8`)
9. **HSK 3 Lesson 9 — 打不好没关系 (It doesn’t matter if you can’t play well)** (`hsk3-l9`)
10. **HSK 3 Lesson 10 — 你明天再把书还给我 (Return the book to me tomorrow)** (`hsk3-l10`)
11. **HSK 3 Lesson 11 — 看来我没办法解决这个问题 (It seems I cannot solve this problem)** (`hsk3-l11`)
12. **HSK 3 Lesson 12 — 这个季节天气变化很快 (The weather changes rapidly in this season)** (`hsk3-l12`)
13. **HSK 3 Lesson 13 — 我的新邻居来自英国 (My new neighbors come from the UK)** (`hsk3-l13`)
14. **HSK 3 Lesson 14 — 这本书被别人借走了 (This book is checked out)** (`hsk3-l14`)
15. **HSK 3 Lesson 15 — 我是半个南京人 (I am half a Nanjing local)** (`hsk3-l15` — มี Embedded 6-Game Suite ใน Group 1 `l15.jsx`)
16. **HSK 3 Lesson 16 — 我听说有的熊猫出国了 (I heard some pandas went abroad)** (`hsk3-l16`)
17. **HSK 3 Lesson 17 — 我要多向认真的人学习 (I should learn more from conscientious people)** (`hsk3-l17` — มี Embedded 6-Game Suite ใน Group 1 `l17.jsx`)
18. **HSK 3 Lesson 18 — 我学会了包饺子 (I learned how to make dumplings)** (`hsk3-l18`)

---

## 16. Vocabulary

* **องค์ประกอบข้อมูลคำศัพท์:** `hanzi` (อักษรจีน), `pinyin` (พินอิน), `thai` (คำแปลภาษาไทย), `example` (ประโยคตัวอย่าง), `sort_order`
* **ข้อมูลในระบบ:** มีครบทั้ง 48 บทเรียน รวมมากกว่า 800+ คำศัพท์
* **ระบบไฟล์เสียง (TTS):** Group 3 และ Group 5 มีการเจนไฟล์เสียง Neural TTS (.mp3) แยกตามเพศ/ตัวละคร และมี Fallback เป็น Web Speech API (`window.speechSynthesis`)
* **UI Components:** `VocabFlipCards.jsx` (Group 1 การ์ดพลิกคำศัพท์), `BookReader.jsx` (ตารางคำศัพท์), `ReadingTheatre.jsx` (คำศัพท์ประจำบท)

---

## 17. Grammar

* **องค์ประกอบไวยากรณ์:** `pattern` (โครงสร้างประโยค), `explanation` (คำอธิบาย), `example` (ประโยคตัวอย่าง)
* **การนำเสนอ:** แสดงผลในหน้าอ่านบทเรียน Drawer (`BookReader.jsx`), Interactive Lesson Sub-pages, และ Group 3 Story Reader Front Matter

---

## 18. Exercise — แบบฝึกหัดโต้ตอบ

ในระบบมีแบบฝึกหัดโต้ตอบหลากหลายประเภท ได้แก่:

1. **Embedded 6-Game Suite (`shared/features/games/`):**
   * **Memory Match:** จับคู่คำศัพท์ภาษาจีนกับคำแปลไทย
   * **Sentence Builder:** ลาก/คลิกเรียงคำศัพท์เป็นประโยคที่ถูกต้อง
   * **Fill in the Blank:** เลือกคำศัพท์เติมลงในช่องว่างของประโยค
   * **Speed Challenge:** เกมจับเวลาตอบคำถามคำศัพท์
   * **Memory Sequence:** จำลำดับคำศัพท์แล้วกดตาม
   * **Who Am I?:** เกมทายตัวตนคำศัพท์
2. **Group 2 Standalone Game Hub (`surfaces/group-2-8103/games/`):**
   * **HSK 1 Match Game:** จับคู่คำศัพท์ 8 คู่
   * **HSK 2 Listen & Fill Game:** ฟังเสียงภาษาจีนแล้วตอบคำถาม 18 ข้อ
   * **HSK 3 Speed Quiz Game:** ตอบคำถามคำศัพท์จับเวลา 15 ข้อ
   * **Rice Grid Writing Practice (`WritingPractice.jsx`):** Canvas ฝึกคัดอักษรจีนตามเส้นตาราง 米字格 49 คำ พร้อมระบบคำนวณการลากเส้น
3. **AI Speech Battle (`surfaces/group-1-8102/`):**
   * เกมจำลองการประลองการพูดภาษาจีน โต้ตอบกับปรมาจารย์ Shifu และวิเคราะห์ระดับความแม่นยำ

---

## 19. Quiz

* **โครงสร้าง Quiz:** ตาราง `quiz_questions` ผูกกับ `quiz_options` (มี `is_correct` กำหนดคำตอบที่ถูกต้อง)
* **การทำงาน API:** เมื่อผู้เรียนกดส่งคำตอบ Client จะเรียก `POST /api/quiz/submit` ส่ง `{ lessonId, answers: { [questionId]: optionId } }`
* **การคำนวณคะแนน:** Backend จะวนลูปตรวจคำตอบ สรุปเป็นคะแนนสุทธิ (`score`), จำนวนข้อที่ถูก (`correctCount`), จำนวนข้อทั้งหมด (`totalQuestions`), และเฉลยรายข้อส่งกลับเป็น JSON

---

## 20. Progress

* **การคำนวณ Progress:** ในอดีตรักษาด้วยตาราง `learner_progress` แต่ในเวอร์ชันปัจจุบัน **ระบบยกเลิกการเก็บบันทึก Progress ของผู้เรียนบน Backend DB แล้ว** (โดย Migration 009 สั่ง `DROP TABLE learner_progress` และ Endpoint `/api/progress` ถูกตั้งค่าให้ตอบกลับ HTTP 410 Gone)
* **การจัดเก็บในปัจจุบัน:** Progress ระหว่างเล่นเกมและ High Score จะถูกบันทึกไว้ใน Client LocalStorage ชั่วคราว (เช่น คีย์ `huayun_game_high_scores_group2`)

---

## 21. Dashboard

* **Central Dashboard (Port 8101 / 8111):**
  * **Header Stat Cards:** แสดงจำนวนเล่ม (3 เล่ม HSK1-3), จำนวนบทเรียนรวม (48 บท), จำนวนกลุ่มธีม (5 กลุ่ม), จำนวนสมาชิกโปรเจกต์ (17 คน)
  * **Group Cards Matrix:** แสดงการ์ดทั้ง 5 กลุ่ม พร้อมธีม จำนวนบทเรียน รายชื่อสมาชิก และสถานะ Task Progress (Todo, In Progress, Done)
  * **3D Interactive Bookshelf:** ชั้นวางหนังสือ 3D หมุนได้ เลือกคลิกเปิดอ่านบทเรียนจากหนังสือ HSK 1, HSK 2, HSK 3

---

## 22. User Flow

```text
ผู้ใช้งานเปิดเว็บไซต์ (Port 8101 หรือ 8102-8106)
  ↓
หน้า Dashboard / Catalog (เลือกกลุ่ม หรือ เลือกระดับ HSK)
  ↓
เลือกบทเรียน (Lesson 1 - 48)
  ↓
เข้าสู่หน้าบทเรียน / Visual Novel Reader / Interactive Sub-page
  ↓
เรียนรู้เนื้อหา (อ่านบทสนทนา / ฟังเสียง Neural Audio / ดูคำศัพท์ / ศึกษาไวยากรณ์)
  ↓
ทำแบบฝึกหัดโต้ตอบ (Mini-Games / Sentence Builder / QTE / Rice Grid Writing)
  ↓
ทำแบบทดสอบประจำบท (Quiz) และส่งคำตอบ
  ↓
แสดงผลคะแนน Quiz Result / แสดงคะแนน High Score เกม
```

---

## 23. UI / UX / Design System

* **Color Palette:**
  * Primary Theme: Dark Slate / Deep Charcoal (`#0f172a`, `#1e293b`) ผสม Accent Gold / Emerald Jade (`#10b981`, `#f59e0b`)
  * Group 3 Theme: Warm Paper Wash (`#fdfbf7`), Slate Text (`#1c1917`), Muted Jade Accent (`#0d9488`), Cinnamon Red (`#991b1b`)
* **Typography:** ใช้ Google Fonts (Inter, Noto Sans SC / Traditional Chinese, Sarabun / Kanit สำหรับภาษาไทย)
* **Design Elements:** Glassmorphism (`backdrop-filter: blur`), Card Elevation Shadows, Micro-interactions (GSAP hover lift, scale up transitions)
* **Dark / Light Mode:** รองรับการสลับ Theme ผ่าน `useTheme.js` และ `theme-init.js` โดยส่งผ่าน URL query `?theme=dark` หรือ `?theme=light`

---

## 24. Responsive Design

* **Breakpoints:** Mobile (≤ 700px / 390px), Tablet (701px - 1100px / 768px - 1024px), Desktop (≥ 1101px / 1440px)
* **Adaptive Adjustments:**
  * **Header Bar:** บน Mobile/Tablet จะย่อปุ่มเมนูเหลือไอคอน 44px
  * **Group 3 Reading Theatre Stage:** ที่ความกว้าง ≤ 900px จะยุบ Layout จาก 2 คอลัมน์เป็น 1 คอลัมน์แนวตั้ง และย่อขนาดภาพ WebP
  * **3D Bookshelf / Canvas:** ปรับแต่ง Target Frame Rate, DPR, และจำนวนละออง Particle ตาม Adaptive Performance Tiers

---

## 25. State Management

* **React Component State:** `useState` บริหารจัดการ UI Interactivity, Quiz Selected Option, Audio Playing Index, Game Score
* **Client Side Caching / LocalStorage:** `localStorage.getItem("huayun_game_high_scores_group2")` สำหรับเก็บบันทึก High Score ของเกมกลุ่ม 2
* **URL State:** ควบคุมโหมดการอ่าน บทเรียน และ Theme ผ่าน URL Search Parameters (เช่น `?theme=dark&scene=1`)

---

## 26. Error / Loading / Empty State

* **Loading State:** แสดง Spinner ล้อหมุนข้อความ *"กำลังโหลด..."* หรือ Skeleton layout ระหว่างรอ Fetch JSON / Dynamic Lazy Import
* **Error State:** แสดง Alert Card สดใส พร้อมข้อความแจ้งความผิดพลาด และปุ่ม *"ลองใหม่อีกครั้ง"*
* **Not Found State:** Route 404 ปรับแต่งด้วย `notFoundHandler` (Backend) และ Catch-all fallback UI (Frontend)

---

## 27. Feature Matrix

| Feature | Frontend | Backend | API Endpoint | Database Table | Status |
| --- | --- | --- | --- | --- | --- |
| Central Hub Dashboard | Yes | Yes | `GET /api/dashboard` | `project_groups`, `lessons` | Implemented |
| 3D Bookshelf Browser | Yes | Yes | `GET /api/books`, `/api/lessons` | `lesson_books`, `lessons` | Implemented |
| Group 1 Martial Arts & Speech Battle | Yes | Yes | `GET /api/groups/group-1` | `project_groups` | Implemented |
| Group 2 Standalone Game Hub (4 Games) | Yes | Yes | `GET /api/groups/group-2` | `vocabulary`, `lessons` | Implemented |
| Group 3 Story Reader (48 Lessons) | Yes | Partial | Static JSON + Express API | `lessons`, `dialogues` | Implemented |
| Group 4 & 5 Group Portals | Yes | Yes | `GET /api/groups/group-4`, `/group-5` | `project_groups`, `group_members` | Implemented |
| Embedded 6-Game Suite | Yes | No | Local Data | Local State | Implemented |
| Rice Grid Writing Canvas | Yes | No | Client Canvas | Local State | Implemented |
| Quiz Assessment & Scoring | Yes | Yes | `POST /api/quiz/submit` | `quiz_questions`, `quiz_options` | Implemented |
| Anonymous Issue Report | Yes | Yes | `POST /api/reports` | `issue_reports` | Implemented |
| Learner Progress Storage | No | No | `/api/progress` (410) | N/A (`learner_progress` dropped) | Disabled / Retired |

---

## 28. File → Feature Mapping

| File | Feature | Key Function | API Endpoint | Database Table |
| --- | --- | --- | --- | --- |
| `apps/backend/src/app.js` | Backend Gateway | `app.use()` | All REST Routes | All Tables |
| `apps/backend/src/modules/lessons/lessons.service.js` | Lesson Catalog Service | `getLesson()` | `GET /api/lessons/:id` | `lessons`, `vocabulary`, `grammar_points` |
| `apps/backend/src/modules/quiz/quiz.service.js` | Quiz Evaluator | `submitQuiz()` | `POST /api/quiz/submit` | `quiz_options` |
| `apps/backend/src/modules/reports/reports.service.js` | Bug Report Processor | `submitAnonymousReport()` | `POST /api/reports` | `issue_reports` |
| `apps/frontend/src/app/surface-registry.js` | Multi-Surface Router | `resolveSurfaceComponent()` | N/A | N/A |
| `apps/frontend/src/shared/components/PremiumBookshelf3D.jsx` | 3D Bookshelf | Three.js Mesh Renders | `GET /api/books` | `lesson_books` |
| `apps/frontend/src/surfaces/group-3-8104/ReadingTheatre.jsx` | Visual Novel Story Reader | `ReadingTheatre()` | Local / API | `lessons`, `dialogues` |
| `apps/frontend/src/surfaces/group-2-8103/games/WritingPractice.jsx` | Rice Grid Writing Canvas | `WritingPractice()` | N/A | N/A |
| `apps/frontend/src/shared/features/games/LessonGameSuite.jsx` | Embedded Mini-Games | `LessonGameSuite()` | N/A | N/A |

---

## 29. Dependencies

### Frontend Dependencies (`apps/frontend/package.json`)

* `react` (^19.2.7) / `react-dom` (^19.2.7): Core UI Engine
* `vite` (^8.1.1) / `@vitejs/plugin-react` (^6.0.3): Dev Server & Build Bundler
* `three` (^0.185.1): 3D Graphics Canvas Renderer
* `gsap` (^3.15.0): Smooth Motion & Animation Engine
* `tailwindcss` (^3.4.18) / `postcss` (^8.5.6) / `autoprefixer` (^10.4.23): UI Utility Design System

### Backend Dependencies (`apps/backend/package.json`)

* `express` (^4.19.2): Web Server Framework
* `pg` (^8.13.1): PostgreSQL Database Client
* `cors` (^2.8.5): Cross-Origin Resource Sharing Protection

---

## 30. Configuration

* **`docker-compose.yml`:**
  * `gateway` Container (Port 8101)
  * `central-frontend` (Port 8111), `group1-frontend` (Port 8102), `group2-frontend` (Port 8103), `group3-frontend` (Port 8104), `group4-frontend` (Port 8105), `group5-frontend` (Port 8106)
  * `backend` Container (Port 5101)
  * `db` Container (PostgreSQL 16)
  * `cloudflare-tunnel` & `tunnel-origin-proxy` (Production profile)
* **Environment Variables:**
  * `FRONTEND_PORT` (Default: 8101)
  * `API_PORT` (Default: 5101)
  * `DATABASE_URL` (`[REDACTED]`)
  * `POSTGRES_USER` (`[REDACTED]`)
  * `POSTGRES_PASSWORD` (`[REDACTED]`)
  * `POSTGRES_DB` (`[REDACTED]`)
  * `CORS_ORIGIN` (Domain Allowlist)
  * `CLOUDFLARE_TUNNEL_TOKEN` (`[REDACTED]`)

---

## 31. Mock / Placeholder / TODO

* **Unused / Dropped Features:**
  * `learner_progress` Table ถูกลบอย่างสมบูรณ์ใน Migration `009_drop_learner_progress.sql`
  * Route `/api/progress` คืนค่า HTTP 410 Gone (มีเจตนาปิดใช้งานการเก็บความก้าวหน้าบน Server DB)
* **Client-side Mock / Local Data:**
  * Group 3 Story Reader ใช้นำเข้า Static Data ES Module (`lesson-hsk1-l1.js` ถึง `lesson-hsk3-l18.js`) สำหรับเรนเดอร์ Visual Novel Stage

---

## 32. สิ่งที่ระบบทำได้ (Implemented Capabilities)

1. **โต้ตอบบทเรียน 48 บทครบถ้วน:** แสดงผลคำศัพท์ ไวยากรณ์ บทสนทนา และแบบทดสอบของ HSK 1 (15 บท), HSK 2 (15 บท), HSK 3 (18 บท)
2. **Visual Novel Story Reader (Group 3):** อ่านเนื้อเรื่องจำลองสถานการณ์ 48 บทเรียน พร้อมฉากหลัง WebP 144 ฉาก, เสียงพากย์ Neural TTS MP3, และปุ่มเลือกบทบาทโต้ตอบ
3. **Interactive Mini-Games (10+ เกม):** ชุดเกม 6 Mini-Games embedded ใน Group 1 HSK3 L15 & L17, Standalone Game Hub ใน Group 2 (HSK1 Match, HSK2 Listen & Fill, HSK3 Speed Quiz), และกระดานคัดอักษรจีน 米字格 Rice Grid Canvas
4. **3D Interactive Bookshelf:** ชั้นวางหนังสือ 3D Three.js หมุนเลือกเล่ม HSK1-3 ใน Central Hub
5. **ระบบตรวจข้อสอบ (Quiz Submission API):** ตรวจและประมวลผลคะแนนควิซรายข้อผ่าน Express API Backend
6. **ระบบรายงานปัญหา (Issue Reporting):** ส่งรายงาน Bug หรือข้อเสนอแนะเข้าสู่ตาราง `issue_reports` ใน PostgreSQL

---

## 33. สิ่งที่ระบบยังไม่มี (Unimplemented / Intentionally Excluded)

1. **ไม่มีระบบ Login / Authentication / User Account:** ไม่มีตารางผู้ใช้ ไม่มีการเช็ค JWT/Session
2. **ไม่มีระบบบันทึก Progress ผู้เรียนบน Server Database:** ตารางถูกลบใน Migration 009 และ Endpoint `/api/progress` คืนค่า 410 Gone
3. **ไม่มีระบบชำระเงิน / Subscription / Commerce:** เป็นระบบการเรียนรู้เพื่อการศึกษาและโปรเจกต์กลุ่มโดยเฉพาะ

---

## 34. Final Architecture Summary

```text
System Overview: HuaYun China-v2 Multi-Surface Educational Platform
Architecture: Docker Compose 6 Frontend Surfaces + Express Backend + Postgres DB
Technology Stack: React 19 + Vite 8 + GSAP 3.15 + Three.js 0.185 + Tailwind CSS 3.4 + Express + PostgreSQL 16
Main Features: 48 HSK Lessons, 3D Bookshelf, Visual Novel Reading Theatre, 10+ Interactive Mini-Games, Rice Grid Canvas
Learning Hierarchy: HSK Book (1-3) ──> Group Theme (1-5) ──> Lesson (1-48) ──> Vocabulary / Grammar / Dialogue ──> Interactive Games / Quiz

Learning Data Hierarchy Flow:
HSK 1-3 Books
 ↓
Chapter / Group Theme (1-5)
 ↓
Lesson (1 - 48)
 ↓
Vocabulary & Grammar & Dialogue
 ↓
Interactive Exercises & Mini-Games
 ↓
Quiz Assessment
 ↓
Client Result & Local Score
```
