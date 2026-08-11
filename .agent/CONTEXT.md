# CONTEXT.md
*The project's living constitution — the agent reads this file first, every session.*

```yaml
setup_complete: true
setup_completed_on: 2026-07-20
setup_preset_used: Standard (Custom Fullstack Web App)
```

> If `setup_complete: true` is set above — **do not open SETUP.md.** Read `WORKFLOW.md` (the companion file) instead, unless the user explicitly asks to "re-run setup."

---

## Identity
- **Project:** HuaYun China-v2 (เว็บไซต์สอนภาษาจีนสำหรับโปรเจกต์กลุ่ม)
- **Purpose:** เว็บไซต์เรียนภาษาจีนสำหรับโปรเจกต์กลุ่ม รวบรวมเนื้อหาจากหนังสือ HSK1, HSK2, HSK3 รวม 48 บท ออกเป็น 5 กลุ่มตามธีม พร้อม Central Hub Dashboard (Port 8101), หน้ากลุ่มแยก Group 1-5 (Ports 8102-8106), หน้ารายละเอียดบทเรียน และระบบ Quiz ประเมินผล
- **Communication language:** Thai (ภาษาไทย)
- **Project Scale Profile:** Standard Fullstack (Multi-container Web Application)
- **Status:** In Development
- **Last updated:** 2026-08-11 by Orchestrator

## Tech stack
- **Frontend:** React 19.2.7 + Vite 8.1.1 + GSAP 3.15 + Three.js 0.185 + Tailwind CSS 3.4 (อยู่ใน `apps/frontend`)
- **Backend:** Express.js API + PostgreSQL `pg` client (อยู่ใน `apps/backend`)
- **Database:** PostgreSQL 16 (ใน Docker Compose, volume persistent, SQL schema ใน `database/init` และ `database/migrations`)
- **Containerization / Deployment:** Docker Compose (gateway port 8101, 6 port-owned Nginx frontend services, Express backend port 5101, PostgreSQL 16, และ Cloudflare tunnel/origin pair ใน profile `production`)
- **Testing & Tooling:** Node built-in tests (`apps/backend/tests`, `apps/frontend/tests`), smoke test (`scripts/test/smoke-test.mjs`), DB viewer (`scripts/data/db-viewer.py`)

## Scope boundaries
### In scope
- [x] Central Hub Dashboard (Port 8101) และ Group Frontend (Ports 8102-8106)
- [x] Express Backend API (Port 5101) สำหรับ Dashboard, Groups, Lessons และ Quiz; Progress API ปิดใช้งานด้วย HTTP 410 และไม่เก็บข้อมูลผู้เรียน
- [x] PostgreSQL Schema และ Seeds รองรับ HSK1 (15 บท), HSK2 (15 บท), HSK3 (18 บท) รวม 48 บท
- [x] เติมเนื้อหา vocabulary, grammar_points, dialogues, quiz_questions & quiz_options ครบทั้ง 48 บท (สรุปและสร้างข้อมูลสมบูรณ์แล้ว)
- [x] อัปเดตข้อมูลสมาชิกจริง (17 คน) และ task progress สำหรับทุกกลุ่ม (1-5)
- [x] ตรวจสอบชื่อบท placeholder เช่น `(อ่านไม่ชัด)` หรือ `(เกี่ยวกับ...)` ใน catalog (แก้ไขถูกต้องตาม HSK PDF)
- [x] ตรวจสอบและทดสอบ Responsive UI และ Quiz Flow หลังเติมข้อมูล (ทดสอบ smoke test & integration tests ผ่าน 100%)

### Out of scope — requires explicit approval before any action
- [X] การลบหรือ reset database volume ใน production/main โดยไม่ได้รับอนุญาต (ห้าม `docker compose down -v` โดยไม่ backup)
- [X] การเปลี่ยนโครงสร้าง Port หลัก (8101-8106, 5101) โดยไม่แจ้งทีม

## Current state snapshot
**Last action:** Fixed and deployed the Group 2 Game Hub “กลับพอร์ทัล” regression (commit `5438cd3`). The button already changed the route to `/home/`, but the overview branch incorrectly rendered `gameHub` again whenever that prop existed; `GroupOverview` was still present and is now rendered for every overview route, while the Game Hub remains limited to `/home/games/`. Frontend 99/99 and the 340-module Group 2 build passed. CDP click verification confirmed `/home/` Portal → `/home/games/` with 4 games → `/home/` with 3 HSK levels and 8 lessons, zero overflow, runtime exceptions or network failures. Only `group2-frontend` was recreated as `sha256:c5e4a78eb4a7...`, healthy with restart 0. Rollback: `china-v2-group2-frontend:rollback-pre-portal-return-20260811` → `sha256:1b690750605d...`. Next action: monitor normal Group 2 navigation usage.
ก่อนหน้า: Fixed and deployed the Group 3 Arcade canonical-route incident reported on the HSK1 Lesson 13 light-theme URL. Root cause: Hub buttons and component lookup used internal IDs (`blitz/frenzy/sprint/dash`) while the router used canonical slugs (`vocab-blitz/card-frenzy/sound-sprint/pinyin-dash`), so clicks stayed on Hub and direct game routes crashed with React error #130. Commit `e1d7ec7`; frontend 99/99 and isolated Group 3 deployment passed.
ก่อนหน้า: เริ่มทำ HSK1 ให้ครบ 15 บท — รอบ 1 สำเร็จ L1-L5 (2026-08-04, commit `6eb6f14`): user สั่ง "ทำ HSK1 ให้ครบก่อน" + "แบ่ง 3 รอบ" (L1-5 / L6-9+L11 / L12+L14+L15) → OCR หน้าแรกหิ้วเล่ม: `hsk1-2.pdf` (146 หน้า) = หนังสือเรียน New HSK Course 1 (offset PDF=printed+16, TOC: L1 p1-4 ... L15 p112-119, บทละ 3 课文=3 scenes, L1-3 มี跟读绕口令, L4-15 เพิ่ม热身) / `hsk1.pdf` = workbook **ห้ามใช้** → OCR เนื้อหา L1-L5 (PDF 17-50) + 词语表ท้ายเล่ม (PDF 138-146) → สคริปต์ใหม่ `extract-group3-hsk1-images-8104.py` (crop 16:9 1636x920 จัดแนว saturation band; fix rotate/band-reset) → webp 30 ไฟล์ (15 ฉาก × 1400w/720w) → data ใหม่ 5 ไฟล์ (lesson-hsk1-l1..l5: vocab 13/15/22/21/22, grammar 2/2/3/3/3, 3 scenes, qte+builder+sourceRef ทุกแถว) + ตัวละครใหม่ xiaoyu (AI小语)/students/yang (杨同乐 — เพิ่ม voice profile Yunxi 0.8/0.88) + 60 mp3 (prefix h1l{N}- กันชน HSK2/3) → lessons.js=13 บท (hsk1 ใหม่ 5 บทเรียงก่อน) → **แก้บั๊กเก่า**: header SourceStamp hardcode `SOURCE` (story.js lesson-10) → ใช้ `lesson` prop (ทุกหน้าเคยโชว์ "Lesson 10" ไม่ว่าเปิดบทไหน) + copy.js catalogKicker "8 LESSONS" → `{count}` dynamic → เทสต์ HSK1 contract ใหม่ (lines 2-8, vocab≥10) 79/79 + build + deploy 8104 → verify CDP headless 11/11 (13 tabs, kicker 13, header = บทปัจจุบัน, dialogue 5 บท ถูกเนื้อหา, autoplay h1l1 mp3) + PIL 94% non-blank; commit แบบ explicit paths 104 ไฟล์ (งาน agent อื่น Dockerfile/group-portal/group-2/scratch_*.png ยังไม่แตะ)
ก่อนหน้า: เพิ่ม 6 บทเรียนใหม่ให้ group-3 reader (8104) ครบ 8 บท (2026-08-04): user สั่ง "ทำ story reader กลุ่ม 3 ให้ครบ 8 บท" (Plan 3 rounds, user เลือก "ทำครบ 6 บทในรอบเดียว") → OCR PDF 6 บท (hsk2 L1/L4/L9/L11, hsk3 L2/L7 จาก `hsk2.pdf`/`hsk3.pdf` — offset hsk2=+14, hsk3=+12; ห้ามใช้ hsk2-2.pdf workbook) → สกัดภาพ 54 JPEG ด้วย pdfimages → สร้าง webp 36 ไฟล์ (18 ฉาก × 1400w/720w) → เขียน data file ใหม่ 6 ไฟล์ (LESSON_HSK2_L1/L4/L9/L11, LESSON_HSK3_L2/L7: 20 vocab/3 grammar/3 scenes 6-7 lines + qte/builder/sourceRef ตามแพตเทิร์น lesson-13) → ลงทะเบียนใน lessons.js (GROUP3_LESSONS=8, FEATURED ยังเป็น lesson-13) → แก้ hardcoded: FRONT_MATTER_ROUTES→`frontMatterRoutes(lesson)`, exit/back/browse ใช้ `GROUP3_CATALOG_PATH` → copy.js เอา "บทที่ 10" ออก (start/frontMatterKicker/contentsTitle/catalogKicker/prefaceBody/vocabularyBody เป็น generic) → เสียง: เพิ่ม 6 โปรไฟล์ (annie/chen/liuXiaoxue/liWen/shopServer/bikeShop — **ระวัง edge-tts 7.2.8 ไม่มี Xiaoyan/Xiaomeng/Yunhao/Xiaohan** ใช้ Xiaoyi/Xiaoxiao/Yunxia/Yunjian แทน) + เจน 110 mp3 ผ่านสคริปต์ใหม่ `scripts/media/generate-group3-voices-8104.py` (ข้ามไฟล์ที่มีอยู่, merge manifest = 140) → เทสต์ 78/78 + build + deploy `china-v2-group3-frontend` (8104) → verify CDP headless: catalog 8 ปุ่ม / preface+front matter nav ของ hsk3 lesson-2 ไปถูก path / vocab 20 คำ / role picker 3 การ์ด → เลือก A → dialogue+hanzi แสดง, autoplay fetch mp3 200, voice labels ครบ, exit → catalog / PIL 2 หน้าไม่ blank
ก่อนหน้า: สร้าง Game Hub สำหรับกลุ่ม 2 (8103) (2026-08-04): user อนุมัติ proposal `docs/proposals/2026-08-04-group-2-group-2-game-hub.html` ("yes" ผ่าน Stage 2-4) → สร้าง `apps/frontend/src/surfaces/group-2-8103/games/` ใหม่ 9 ไฟล์ (GameHub, Hsk1MatchGame, Hsk2ListenFillGame, Hsk3SpeedQuizGame, WritingPractice canvas 米字格, gameData, strokeCount, useGroup2Lessons, group2-games.css) + แก้ shared `GroupPortalApp`/`navigation`/`group.routes`/`group-portal.css` แบบ backward-compatible ด้วย prop `gameHub` (กลุ่มอื่นไม่ส่ง = พฤติกรรมเดิม, route `/home/games` ตกเป็น overview) + `Group2App.jsx` ส่ง `gameHub` → verify CDP headless: HUB 4 cards / HSK1 match 16 cards / writing canvas+49 chips (ได้ 0% เมื่อยังไม่ลาก) / HSK2 4 options ข้อ 1/18 / HSK3 ตอบถูก +100 / PIL 2 หน้าไม่ blank — 74/74 tests, build clean, deployed `china-v2-group2-frontend` (8103)
ก่อนหน้า: embed ชุดเกม 6 เกมลงหน้า group-1 HSK3 Lesson 15/17 (2026-08-03, commit `52f85d1`): user สั่ง "สร้างเกมในส่วนของ hsk3 group-1-8102 lesson-15 และ lesson-17" + ให้ GDD ที่ตรงกับชุดเกมที่ทีมสร้างไว้แล้วใน `shared/features/games/` (l15: Memory Match/Sentence Builder/Fill in the Blank, l17: Speed Challenge/Memory Sequence/Who Am I? — ตอนนั้นใช้อยู่ที่ Central 8101) → เลือก embed ชุดเดิม → เพิ่ม prop `embedded` ใน `LessonGameSuite` (ซ่อนปุ่ม back ด้านบน + tab lessons), เพิ่มบล็อก `.game-suite-embed` ใน games.css (reset min-height/padding + fallback `auth-overlay`/`animate-fade-in`/`animate-scale-up` เพราะ group surfaces ไม่โหลด global.css), เพิ่ม section "🎮 เกมฝึกทักษะประจำบท" หลัง hero ใน l15.jsx/l17.jsx — ไฟล์ l15/l17 เจ้าของ `add000` (เขียนไม่ได้) user อนุญาตให้จัดการ → unlink + เขียนใหม่จาก backup ที่ md5 ตรง (owner กลายเป็น habibi) — verify CDP headless: l15 = 3 การ์ด 🧩🏗️✍️ / l17 = 3 การ์ด ⚡🧠🕵️, กดเปิดเกมได้ (Memory Match 12 การ์ด), PIL pixel check 2 หน้าไม่ blank มี accent สีการ์ด — build สะอาด + 60/60 + deploy `china-v2-group1-frontend` (8102)
ก่อนหน้า: reader พอดีตามข้อมูล ไม่เต็มจอ (2026-08-02, commit `6ab5d56`): user ลิงก์ `/group3/home/hsk1/lesson-10/?theme=dark&scene=1` แล้วบอก "เต็มหน้าจอเกินไป ปรับให้พอดีตามสัดส่วนของข้อมูลดีๆ" — ต้นตอ: `.g3-reader{height:calc(100svh-91px);overflow:hidden}` + `.g3-reading-stage{height:100%;overflow-y:auto}` บังคับหน้า reader ยึดความสูงเต็ม viewport ทั้งที่ข้อมูล (briefing copy ~637px) สั้นกว่า → ลบ height/overflow ออกทั้งคู่ (content-height ล้วน, หน้า scroll ตามธรรมชาติ), ปรับ padding ในบล็อก 701px จาก `1.2rem 2rem 0.65rem` เป็น `clamp(1.4rem,3.5vw,3rem) clamp(1.2rem,4vw,4.5rem) 6.5rem` (สงวน 6.5rem กัน dock ทับ) — verify CDP: 1440×800 briefing = reader 867px (เดิมบังคับ 709 จอไม่ scroll) docScrollH 958 scroll ตามเนื้อหา; 1024 = 941; mobile 390 เหมือนเดิม (1463); เล่นจริง desktop: picker → lines 221px พอดีเนื้อหา + dock ลอยทับล่าง, sticky rail top 91 ทำงาน, QTE เปิดครบ; lesson-13 briefing 680px เท่ากัน; 60/60 + build + deploy; commit 1 ไฟล์ (ระวัง docker compose up โดน db name conflict → ใช้ `up -d --no-deps`)
ก่อนหน้า: responsive ทั้ง frontend ทุก surfaces (2026-08-02, commit `d29835b`): user สั่ง "ปรับให้รองรับการใช้งานทุกแพลตฟอร์ม ทั้ง frontend เลย" — audit CDP script (`/tmp/opencode/audit.mjs`) 13 หน้า × 4 ขนาด (1440/1024/768/390) ทุก surface 8101-8106: พบจริง 2 จุด → (1) **group-3 reader briefing** 701-900px: `.g3-reader` ย่อ rail 2 คอลัมน์แล้ว (≤1180px) แต่ `.g3-scene-briefing` ยัง `minmax(15rem,.82fr) minmax(22rem,1.18fr)` → copy col ไปถึง x904 บน stage กว้าง 644 (stageScrollW 780) = เนื้อหาเข้าถึงไม่ได้ (grid `124px 644px`) — แก้: เพิ่มในบล็อก `@media (max-width:900px)`: briefing เป็น `1fr` + image `min-height:15rem;max-height:19rem` (mirror แบบ ≤700px) — verify: 768 = grid "564px" copy 164-728 offenders=0; 390 ผ่าน; 1024 ยัง 2 คอลัมน์ปกติ (336/484) (2) **group-portal header** 901-1100px (group 1/2/4/5): ปุ่ม "ศูนย์กลาง" (group-home-button) ยาวเกิน → หลุดขอบขวา 10px (l951-r1034) — แก้: `@media (max-width:1100px)` ซ่อน label `span` เหลือไอคอน 44px — verify 8102/8103/8105/8106 @1024/950/901 offenders=0; หลังแก้ต้อง rebuild frontend ทั้ง 6 ตัว (8104/8105 รันจาก image ต่างตัวกัน — แรก deploy แค่ group3 แล้ว 8105/8106 ยังเก่า) — ของเหลือใน audit เป็น design ทั้งหมด: breader-subtitle ellipsis (intentional), sidebar off-canvas ปิด (drawer ปกติ), lesson-index scroll แนวนอน (overflow-x auto); 60/60 + build + deploy 6 ตัว, commit 2 ไฟล์ (ระวัง: commit แรก `7d1421c` กวาด staged ของ agent อื่น 37 ไฟล์เพราะใช้ `git commit` ไม่มี path → soft reset + `git commit -- <files>` ใหม่ได้ `d29835b` เรียบร้อย)
ก่อนหน้า: ปรับสัดส่วนหน้าหลังจบบทตามอุปกรณ์ (2026-08-02, commit `1124b6f`): user สั่ง "ปรับสัดส่วนของหน้าตามอุปกรณ์การใช้งาน หลัง lesson" — `.g3-scene-complete`: desktop = กึ่งกลาง max 46rem 3 คอลัมน์ (读 84px | ข้อความ | ปุ่ม 2 อันเรียงแถว) + hover lift/primary shadow; tablet (≤900px) ย่อช่องไฟ/ฟอนต์ (68px/31px); mobile (≤700px) = 1 คอลัมน์กลาง ข้อความ center, ปุ่มกว้างเต็ม 348px ซ้อนแนวตั้ง (y1038/1102) — verify ด้วยการเล่นจริงจนจบ: primary → picker → autoplay → QTE (ตอบถูก) → builder (เรียงคำ 你|可以|打电话|问|一下 + check + continue) → complete — เช็ค 3 viewports CDP (grid/rect/btns) + PIL (แถบแดงเต็มความกว้าง mobile); 60/60 + build + deploy, commit 1 ไฟล์
ก่อนหน้า: แถบสีตามตัวละคร + แถบเวลา QTE หลายสี (commit `4ca653a`)
ก่อนหน้า: เพิ่มปุ่มเริ่มเล่นใหม่ตอน QTE (commit `8c4f639`) — `restartRoleplay()` replay บทตั้งแต่ line 0
ก่อนหน้า: 2D กลับเป็นภาพเล็ก + เน้นข้อความ + อนิเมชันโต้ตอบ (commit `af7800a`) — user บอก "น่ากลัวเกิน" (ตัวยืนใหญ่)
ก่อนหน้า: ตั้ง default 2D + ตัวละครยืนใหญ่ (commit `cb8e15b`) — user เฉลยหลังดูว่าหวาดเกินไป → revert เป็นภาพเล็ก (ดูข้างบน)
ก่อนหน้า: เพิ่มโหมด 2D roleplay (2026-08-02, commit `5ff74e6`): user สั่ง "ทำสองแบบเลย — แบบหนึ่ง 3D แบบที่สอง 2D เน้นรูปภาพ+ข้อความเหมือนตอนแรก" — component `Roleplay2D` ใหม่, state `mode`, ปุ่มสลับ 3D/2D แถบบน, effect deps เพิ่ม mode — verify: cards/avatars โหลดจริง, line แสดง — 60/60, commit 2 ไฟล์
ก่อนหน้า: dock fix (commit `56a8396`): transport `repeat(5,1fr)` 4 ปุ่ม → play ตก col 2/5 — แก้ 3 โซน `1fr auto 1fr` (side|play|sound) → play dead-center (verify 640=640), ปุ่ม 3.5rem กลม + ไอคอนใหญ่, dock glass (78% + blur 14px — headless คืน "none" แต่ Chrome จริงรองรับ)
ก่อนหน้า: autoplay เสียงทำงานจริง (2026-08-02, commit `004cbff`): user ว่า "auto play ยังไม่สมบูรณ์ ใช้งานจริงยังไม่ได้" — ต้นตอ 3: (1) lesson-13 ไม่มีไฟล์เสียงเลย (voices/ มีแค่ lesson-10: cup/fruit/clothes-01..NN + manifest); (2) Chrome autoplay policy — `new Audio().play()` หลังบรรทัดแรกโดน NotAllowedError; (3) headless speechSynthesis voices=0 → device TTS เงียบ — แก้: เขียน `group-3.audio.js` ใหม่เป็น WebAudio path (fetch→decodeAudioData→BufferSource, AudioContext singleton + resume = หลุด autoplay policy) + export `unlockChineseAudio()` wire เข้า beginReading/autoplay toggle/sound toggle/manual replay; element path เป็น fallback ไป device TTS; สร้างเสียง lesson-13 ครบ 14 ไฟล์ด้วย edge-tts 7.2.8 (classroom 4/cafe 4/dumplings 6; mapping: teacherWang/cafeServer→XiaoyiNeural -6% -5Hz, bai/wang→XiaoxiaoNeural -12% +10Hz, restaurantServer→YunyangNeural -8% -10Hz — Xiaomeng/Xiaohan ไม่อยู่ในรายการ voice แล้ว) + manifest เพิ่ม 5 profiles/14 files; tests audio กลุ่มใหม่ mock WebAudio (FakeAudioContext/fetch, export `resetChineseAudioForTests`) — 60/60 — verify CDP: คลิกจริงผ่าน Input.dispatchMouseEvent → ทุกบรรทัด fetch mp3 200, line เลื่อนตามเสียงจบ, QTE ขึ้นหลัง line qte.after + resolve → resume line ต่อ; container = group-3-8104-C_gWOXyb.js
ก่อนหน้า: full-screen fit ไม่ scroll (2026-08-02, commits `03c3b00`+`313b974`): user ต้องการ "จอเต็มๆ ไม่เอา scroll" (มีแต่ hsk1 — LESSON_10+13 ทั้งคู่ level hsk1) — desktop (min-width 701px) ย่อทุกหน้าให้พอดี stage 709px: reader 4 ส่วน (heading 230→116, context 105→74, role-map 74→68, dialogue-line ย้าย visual ไป column 3 ชิดขวา ไม่อยู่แถวล่างที่โดน dock ทับ 159px); briefing; และหน้า catalog hsk1 — ต้นตอหลักคือ `.g3-catalog{height:calc(100svh - 76px)}` ค้างจากยุค header 76px (แก้เป็น 91px) + `.g3-catalog-browser` grid 2 แถวแต่ลูก 3 ตัว → tabs ตกในแถว 1fr ถูกยืด 155px (แก้เป็น `auto auto minmax(0,1fr)`, tabs 74px, feature เติมที่เหลือ 538px) — verify CDP: docScrollH=vpH (800=800) ทั้ง 3 หน้า, 60/60; container = group-3-8104-C35YTM5p.js + group-3-story-DQOwLjwE.css
ก่อนหน้า: group-3 reader เป็น **video-mode** (commit `9cfb20d`): ไม่ scroll หน้าเลย, ไม่มีแถบขวา (lens ต้องไม่มี), dock fixed ล่างกลางทุกจอ min(90vw,36rem) details ซ่อน default (`.g3-playback-dock-details{display:none}` + `.is-details-open`), `.g3-reader` height calc(100svh-91px) overflow hidden + stage scroll ภายใน — verify CDP origin+public ครบ; container เดิม group-3-8104-FPYTZPND.js + group-3-story-Dlzga_Xh.css
ก่อนหน้า: กู้ autoplay คืน (commit `74cb49a`, css 550d616 + 24 rules จาก deployed), แก้ keyframes opacity (commit `0976639`), restore lens (commit `a520b53` — ถูก revert ตามคำยืนยัน user ว่าต้องไม่มี)
ก่อนหน้า: นักสืบกู้คืนพื้นหลัง (commit `105c405` + `a2ab6b9`): hanscan สลับ `hero-market-v2.webp` (342KB `daeb6749…` จาก `d095354`) เป็น 149KB (`f4f1610a…`) ที่ `3cb9fbc`; เอารูปเดิมกลับ + rebuild/deploy ตรวจ md5 ตรง, ลบ `hero-market-v3.webp` + `.bak` 34 ไฟล์ (เนื้อหายังอยู่ใน git history)
**Known issues:** clean checkout build ล้มเพราะ Group 1 tracked import `component/ui/custom/layout/nav-bottom.jsx` ที่ยัง untracked/owner `nobody:nogroup`; ไฟล์ gemini owner `add000` เหลือ `apps/frontend/src/surfaces/group-1-8102/components/{cont,ui}/` (6 ไฟล์) — ต้อง user รัน sudo ลบ; production database ยังไม่ได้รัน migration `007–009` (008 ยังไม่เคย apply — `canonical_group_lessons` ยังไม่มี, `hsk3-l17` อยู่ใน `lessons` แล้ว); `temp-group3/` เก็บอยู่ใน backup branch; image เก่า (c9d6a4095345 = rollback-good) ยังเก็บไว้ใน docker เป็น fallback
**Next recommended action:** ให้ owner review canonical plural-resource paths และตอบ `yes` เพื่อเริ่ม route/source refactor. เมื่ออนุมัติ ให้เริ่ม route contract + legacy adapter ก่อน แล้วค่อยย้าย source/content/media เป็น batch; ต้องรักษา dirty pinyin patch ใน `challenges.jsx`/`group-3-story.css`, ไม่รวม Group 1/raw game JPG และยังไม่ deploy จนได้รับคำยืนยัน production แยก

## Design tokens

### Production performance brief
Type: editorial learning platform
Density: balanced · Hierarchy: typography-first · Motion: expressive on capable desktop, functional on mobile/low-power
Patterns: top rail, full-screen reading flow, media hero · Accent: structural + primary action · Raw moment: one paper-grain wash only · Note: preserve each group's narrative identity while progressively reducing rendering cost

### Group 3 Arcade design brief (approved 2026-08-10; implemented and review-approved)
Type: editorial education + arcade utility
Density: balanced hub / tight gameplay · Hierarchy: typography-first on hub, state-first in play · Motion: functional
Patterns: existing top rail, game-card catalog, focused single-stage · Accent: state/feedback only · Raw moment: existing Group 3 backdrop unchanged · Note: preserve the reading-theatre identity; game art and feedback may energize it without becoming a separate neon visual system

### No-regression contract
- Preserve the existing light/dark palettes, serif-led hierarchy, five group identities, book-cover colors/titles, illustrations, dialogue/audio controls, language switch, routes, reading order, keyboard access, and the full-screen Group 3 reading flow.
- Optimization must not remove learning content or interaction. CSS/DOM book controls remain the accessible source of truth whenever WebGL is delayed, paused, unavailable, or intentionally disabled.
- Reserve media dimensions before load; theme/font/image swaps must not move controls or reading content. Reduced effects may change fidelity, not layout, copy, navigation, or task completion.

### Measurable production budgets
| Area | Budget / acceptance target |
|---|---|
| Core Web Vitals (75th percentile) | Mobile LCP <= 2.5 s; desktop LCP <= 2.0 s; CLS <= 0.05; INP <= 200 ms |
| Critical shell | HTML + critical CSS + route JS <= 180 KiB compressed; primary content must render without waiting for Three.js or webfonts |
| First-view transfer by LCP | Cap at 650 KiB desktop, 450 KiB standard mobile, and 250 KiB for Save-Data/low-end mode, all compressed and excluding user-triggered audio |
| Three.js payload | Shared Three.js + initial scene module <= 150 KiB compressed and deferred until after primary content; no duplicate Three.js runtime per route |
| Fonts | <= 160 KiB compressed in the first view; at most two font families on the critical path; `font-display: swap`; system fallback must preserve line boxes |
| Images | LCP image <= 300 KiB desktop / 180 KiB mobile; other first-view raster images <= 160 KiB each; avatar/character thumbnails <= 80 KiB each; explicit width/height or `aspect-ratio` required |
| Favicon | <= 32 KiB for the browser favicon; larger install icons must be separately sized and must not be requested as the page favicon |
| Audio | No MP3 preload beyond metadata; fetch voice audio only after intent/user action; stop playback on route exit |
| Runtime memory | WebGL allocation target <= 96 MiB desktop and <= 48 MiB mobile; active rendering contexts <= 2 desktop and <= 1 mobile |

### Adaptive Three.js tiers
| Tier | Frame/DPR budget | Preserved fidelity | Allowed degradation |
|---|---|---|---|
| Capable desktop | 60 fps target (16.7 ms/frame), scripting <= 4 ms/frame, DPR <= 1.75 | Up to 20 floating characters, 160 particles, pointer parallax, interactive book motion | Shadows limited to the foreground bookshelf; no invisible/offscreen rendering |
| Standard mobile/tablet | 30 fps floor (33.3 ms/frame), scripting <= 8 ms/frame, DPR <= 1.25 | Book selection and cover identity remain fully interactive | Up to 10 characters and 64 particles; backdrop antialiasing/shadows disabled; motion amplitude may be halved |
| Low-end or `Save-Data` | Primary content first; DPR <= 1; no continuous backdrop loop | Complete DOM/CSS reading and book-selection controls | CSS backdrop instead of animated WebGL; zero particles/shadows; bookshelf may render one static frame or animate at <= 20 fps only during direct interaction |
| `prefers-reduced-motion` | Zero continuous animation | Static composed scene or CSS fallback with all controls/content intact | No float, parallax, particle drift, stagger, or camera motion |
| Hidden/offscreen | 0 fps within 250 ms | State retained for return | Pause RAF/animation loop and media; resume only when visible/intersecting |

### Loading policy
- Render the route shell, title, navigation, and primary lesson content first. Initialize decorative Three.js work during idle time or near intersection, with a CSS fallback visible immediately.
- Only the actual LCP image may use eager/high-priority loading. All below-fold scene art and character media use lazy loading plus asynchronous decoding; responsive variants must match the rendered dimensions.
- Local build snapshot before optimization: critical central shell is approximately 121 KiB gzip; immediate Three.js/background payload adds approximately 131 KiB gzip. The current favicon is 1,349,865 bytes and several source rasters exceed 1 MiB, so those assets are outside the budgets above.



## Agent task board
### Pre-approved (proceed without asking)
- Lint, format, typecheck ใน `apps/frontend` และ `apps/backend`
- ปรับปรุง/เติม SQL migration & seed ข้อมูลบทเรียน
- ปรับแต่ง UI component, CSS styles, responsive layouts
- ทดสอบระบบผ่าน `scripts/test/smoke-test.mjs`

### Propose-before-acting
- เปลี่ยนแปลง database schema หลัก (`database/init/001_schema.sql`)
- เพิ่ม npm dependency ใหม่ทั้งใน frontend และ backend
- เปลี่ยนโครงสร้าง API routes หรือ Docker Compose services

### Locked — human only
- Production environment variables / credentials
- Tailscale IP / Network configuration

---

## OPERATING RULES

### Core Engineering Principles
| Category | Principle | Detail |
|---|---|---|
| Security | Security first | Prevent XSS, CSRF, SQL injection; parameterize queries |
| Structure | Clean architecture | Clear layer separation: React UI, Express Services, SQL Migrations |
| Quality | Testing required | Smoke tests & API integration checks before reporting complete |
| Delivery | Containerized | Docker Compose configuration with zero-downtime service mapping |
| Secrets | No hardcoded secrets | `.env` file for database credentials — never commit credentials |
| Maintenance | Documentation-as-code | `README.md`, `GROUP_TASKS.md`, and `CONTEXT.md` stay current with code |

### Hard Constraints (never violate, under any circumstance)
- Never fabricate information or invent API/library behavior that doesn't exist
- Never add a feature, library, or pattern outside the scope defined in CONTEXT.md without approval
- Any action touching production or real user data requires explicit confirmation first, every time
- Never mark untested code as "done" or "final"
- **The build gate is universal: after any code change, run `npm run build` or test commands and keep fixing until clean exit.**
- When unsure whether to proceed — stop and ask

### Quality Gates
| Gate | Command | Blocks merge | Blocks deploy |
|---|---|---|---|
| Frontend Build | `cd apps/frontend && npm run build` | Yes | Yes |
| Backend Test | `cd apps/backend && npm test` | Yes | Yes |
| Docker Compose Validation | `docker compose config` | Yes | Yes |

### Error Recovery Protocol
| Severity | Examples | Agent action |
|---|---|---|
| MINOR | lint/format error, test failure in new code | Fix and continue; log in Changelog |
| MEDIUM | build failure, dependency conflict | Stop -> diagnose -> propose a fix -> wait for confirmation |
| MAJOR | migration failure, data-loss risk, production incident | Stop immediately -> notify user -> do not proceed until confirmed |
| CRITICAL | exposed secret, irreversible action | Stop -> notify -> propose a remedy -> wait |

---

## Environment variables
| Variable | Purpose | Required |
|---|---|---|
| `POSTGRES_USER` | DB user | Yes |
| `POSTGRES_PASSWORD` | DB password | Yes |
| `POSTGRES_DB` | Database name | Yes |
| `DATABASE_URL` | DB connection string | Yes |
| `FRONTEND_PORT` | Host-facing gateway port (`8101`) | Optional; defaults to 8101 |
| `API_PORT` | Loopback backend API port (`5101`) | Optional; defaults to 5101 |
| `VITE_API_URL` | Frontend API override; blank uses same-origin `/api` | Optional |
| `CORS_ORIGIN` | Explicit comma-separated browser-origin allowlist | Recommended; source default is explicit, never `*` |
| `CLOUDFLARE_TUNNEL_TOKEN` | Cloudflare Tunnel credential | Production profile only |

---

## Reference documents
| Document | Location | Last updated |
|---|---|---|
| CLAUDE.md | /CLAUDE.md | 2026-07-20 |
| WORKFLOW.md | /.agent/WORKFLOW.md | 2026-07-20 |
| DESIGN.md | /.agent/DESIGN.md | 2026-07-20 |
| STRUCTURE.md | /.agent/STRUCTURE.md | 2026-07-21 |
| TASKS.md | /.agent/TASKS.md | 2026-08-10 |
| ARCHITECTURE.md | /.agent/ARCHITECTURE.md | 2026-07-21 |
| API.md | /.agent/API.md | 2026-07-21 |
| TESTING.md | /.agent/TESTING.md | 2026-07-21 |
| Architecture guide | /docs/guides/architecture.md | 2026-07-29 |
| Ports guide | /docs/guides/ports.md | 2026-07-21 |
| Deployment guide | /docs/guides/deployment.md | 2026-07-29 |
| Cloudflare Tunnel guide | /docs/guides/cloudflare-tunnel-setup.md | 2026-07-29 |
| InfraAgent role | /.agent/agents/InfraAgent.md | 2026-07-29 |
| Project structure refactor proposal (Implemented — Pending Final Verification) | /docs/proposals/2026-07-21-project-structure-refactor.html | 2026-07-21 |
| Group 1 custom design proposal (Draft for Review) | /docs/proposals/2026-07-30-group-1-custom-redesign.html | 2026-07-30 |
| Group 2 Game Hub proposal (Approved 2026-08-04) | /docs/proposals/2026-08-04-group-2-game-hub.html | 2026-08-04 |
| Group 3 HSK1 Round 3 proposal (Superseded) | /docs/proposals/2026-08-08-group-3-hsk1-round-3.html | 2026-08-08 |
| Group 3 complete HSK1-HSK3 content proposal (Approved 2026-08-08) | /docs/proposals/2026-08-08-group-3-complete-hsk1-hsk3-content.html | 2026-08-08 |
| Group 3 Arcade Completion proposal (Approved and source implementation verified 2026-08-10) | /docs/proposals/2026-08-10-group-3-arcade-completion.html | 2026-08-10 |
| Group 3 Scene Illustration Replacement proposal (Completed; production deployed 2026-08-11) | /docs/proposals/2026-08-10-group-3-illustration-replacement.html | 2026-08-10 |
| Group 3 Route and File Architecture Refactor proposal (Approved; source implemented and verified) | /docs/proposals/2026-08-11-group-3-route-and-file-architecture.html | 2026-08-11 |
| Group 3 Route and File Architecture ADR (Accepted; deployment pending) | /docs/adr/2026-08-11-group-3-route-file-architecture.md | 2026-08-11 |
| Group 3 One Character, One Voice proposal (Revised; source implemented and verified) | /docs/proposals/2026-08-11-group-3-one-character-one-voice.html | 2026-08-11 |

---

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-08-11 | Orchestrator | Fixed Group 2 Game Hub return navigation in commit `5438cd3`: `/home/` now always renders the existing `GroupOverview`, rather than cloning `gameHub` again. Frontend 99/99, 340-module build, and CDP Portal → 4-game Hub → Portal click flow passed with 3 HSK levels, 8 lessons, zero overflow/runtime/network errors. Recreated only `group2-frontend` as `sha256:c5e4a78eb4a7...`; rollback tag `rollback-pre-portal-return-20260811`. |
| 2026-08-11 | Orchestrator | Polished only Group 2 games 1/4 in commit `e7a7e3d`: Match gained score/time/progress/combo/stars/restart; Writing gained visible live ink, complete grid rendering, undo, guarded evaluation, mission/stars/session progress and next-word flow. Added scoped responsive/focus/reduced-motion CSS without modifying the `nobody`-owned legacy stylesheet. Frontend 99/99, 340-module build and full CDP playtest passed at 1440/390px with runtime/network errors 0. Recreated only `group2-frontend` as `sha256:1b690750605d...`; rollback tag `rollback-pre-game-polish-20260811`. |
| 2026-08-11 | Orchestrator | Fixed the production Group 3 Arcade slug mismatch that made Hub cards appear inert and direct game URLs crash with React error #130. Commit `e1d7ec7` aligns all four canonical slugs across definitions, navigation and component lookup with regression coverage. Targeted 2/2, frontend 99/99, isolated build, local four-game CDP playtest, public Firecrawl click, Chromium route render and full-stack smoke passed. Deployed only `group3-frontend` as image `sha256:12469cd71674...`; rollback tag is `rollback-pre-game-route-20260811`. |
| 2026-08-11 | Orchestrator | Implemented the owner-approved revised Group 3 28-persona voice design across all 48 lessons. A central registry now defines 28 unique base/pitch/tempo signatures from six native Mandarin voices; duplicate `yifei` was normalized to `teacherWang`; all 868 canonical MP3s were regenerated with atomic staging/rollback and a -23 LUFS target; the Bai/Annie mixed line uses both personas. Checksums/codecs passed 868/868, sampled loudness was -23.6…-21.6 LUFS with no clipping, targeted 3/3, frontend 99/99, 339-module build and 30/30 static HTTP checks passed. Production remains unchanged pending separate upload approval. |
| 2026-08-11 | Orchestrator | After owner approval, stopped the one-character-one-voice task at its first availability gate: edge exposes only six standard Mandarin voices plus two dialect voices, Xiaohan/Xiaochen probes returned no audio, and no alternate provider credentials exist. No source or MP3 changed; owner decision is required between a new provider and 28 engineered personas from six native bases. |
| 2026-08-11 | Orchestrator | Audited Group 3 dialogue casting: 868 lines and 29 profile IDs currently collapse to six real TTS voices. Proposed 28 canonical identities with 28 distinct Mandarin voice IDs, one stable voice per character, and two-segment synthesis for the sole mixed-speaker line. No implementation or deployment; awaiting owner approval. |
| 2026-08-11 | Orchestrator | Completed approved Group 3 architecture Release A: canonical plural routes/game deep links (`96e75c6`), feature-first source and lesson folders (`967e94b`), bounded style split (`6e4b982`), and lesson-first media plus 30-day legacy aliases (`063bdde`). Targeted 3/3, frontend 95/95, 338-module build, zero broken aliases and canonical/legacy HTTP checks passed. ADR recorded; no production deploy. |
| 2026-08-11 | Orchestrator | Audited the requested Group 3 structural overhaul and drafted a canonical route/file architecture proposal: plural resource paths with legacy compatibility, deep links for all four games, feature-first source, lesson-first content/media and a two-release 30-day CDN-safe asset migration. No runtime or production change; awaiting explicit owner approval. |
| 2026-08-11 | Orchestrator | Remediated stale Group 3 production scene art caused by Cloudflare caching unchanged asset filenames for 30 days. Commit `e8398f2` adds revisioned URLs to all Group 3 WebPs while preserving audio URLs; frontend 96/96, 324-module working build, isolated 117-module Docker build, public bundle/DOM revision, representative HSK1/2/3 checksums and full-stack smoke passed. Recreated only `group3-frontend` with image `sha256:0367a084d9e5...`; rollback tag `china-v2-group3-frontend:rollback-pre-cache-20260811`. |
| 2026-08-11 | Orchestrator | Deployed the approved 48-lesson / 144-scene Group 3 art set to production from commit `6b035dd` using isolated image `sha256:fe6b236e251f...`; recreated only `group3-frontend` and retained `china-v2-group3-frontend:rollback-pre-art-20260811`. Frontend 95/95, backend 31/31, Compose validation, Docker build (117 modules), full-stack smoke, direct/gateway/public checksum verification and public mobile CDP all passed; no Group 1/shared/database/tunnel state changed. |
| 2026-08-11 | Orchestrator | Completed the approved Group 3 art-directed scene restoration across all 48 lessons / 144 scenes. Final mix: 138 generated, 3 enhanced and 3 retained scenes; 288 responsive WebPs at 1400×788 + 720×405 passed dimensions, sRGB and size budgets (largest 145,006 bytes). HSK3 54-scene contact sheet, targeted contract, frontend 95/95, 324-module Group 3 build and representative HSK3 light/dark mobile/desktop CDP passed with no overflow, page console errors or failed requests. Production remains undeployed pending separate owner confirmation and the external Group 1 `nav-bottom.jsx` clean-archive fix. |
| 2026-08-10 | Orchestrator | Completed the HSK2 art checkpoint across all 15 lessons / 45 scenes. All legacy scene assets were full textbook-page captures and failed the clean-crop threshold, so 45 coherent text-free editorial illustrations and 90 responsive WebPs replaced them. Dimensions/sRGB/budgets/contact-sheet QA, alt cleanup, targeted contract, frontend 95/95, Group 3 build (324 modules), and four representative light/dark mobile/desktop CDP routes passed with no overflow or page console/network errors. HSK1+HSK2 total 90/144 scenes; HSK3 54 remain; no deployment. |
| 2026-08-10 | Orchestrator | Completed the HSK1 art checkpoint across all 15 lessons / 45 scenes: 39 generated, 3 enhanced clear source photographs, and 3 retained established anchors. Delivered 90 responsive WebPs with scene-specific alt; dimensions/sRGB/budget/contact-sheet QA, targeted contract, frontend 95/95, Group 3 build (324 modules), and representative light/dark mobile/desktop CDP passed with no overflow or page console/network errors. HSK2/HSK3 99 scenes remain; no deployment. |
| 2026-08-10 | Orchestrator | Revised the 48-lesson/144-scene art proposal from all-generated to a quality-first hybrid pipeline after owner feedback: crop clear full-resolution PDF art, enhance recoverable scenes, and generate only where source quality or composition fails. All 288 responsive outputs share the Group 3 warm paper/jade/muted-red grade; no runtime assets or deployment changed pending explicit `yes`. |
| 2026-08-10 | Orchestrator | Owner approved the hybrid scene-art proposal with `yes`; completed the HSK1 L1 three-scene generated pilot after the flattened PDF art failed clean-crop quality, replaced six responsive WebPs, corrected multilingual scene alt/caption copy, and passed 95/95 tests, Group 3 build, and representative dark/light desktop/mobile visual QA. Remaining 141 scenes are in production; no deployment. |
| 2026-08-10 | Orchestrator + DevAgent + TestAgent + ReviewAgent + DocsAgent | Completed the owner-approved Group 3 Arcade source implementation: four complete game lifecycles, lesson-scoped scoring/storage, safe timers, accessible localized UI and eight text-free responsive WebP assets (23–56 KiB). Targeted contracts, frontend 95/95, Group 3 temp build (324 modules/4.97s) and CDP full-flow gates passed with no overflow/console/network errors; Review APPROVED after lifecycle/contrast/live-region remediation. Source is ready for an isolated commit. Production remains undeployed and blocked by the external Group 1 `nav-bottom.jsx` clean-archive dependency plus the separate explicit deploy confirmation. |
| 2026-08-10 | Orchestrator + DesignAgent + TestAgent | Audited the live Group 3 game route and all four source flows, then created the Stage 2 Arcade Completion proposal covering lesson-scoped correctness, accessible input/focus, safe timers/storage, TH/ZH/EN copy, text-free responsive art, asset budgets, tests and runtime playthroughs. Owner approved the proposal with `yes` on 2026-08-10. |
| 2026-08-10 | Agent | Committed Group 3 media (`ef77235`), lazy/runtime/a11y/tests (`84a517a`), and a corrective pinyin-draft exclusion (`c6f3092`). A clean HEAD archive passes 84/84 tests and the complete Group 3 asset audit, but the production build is blocked by a pre-existing Group 1 tracked import of untracked `nav-bottom.jsx`; production remains undeployed. |
| 2026-08-10 | DocsAgent | Updated the approved Group 3 48-lesson plan to implementation/performance verified: inventory 15/15/18 with zero lessons remaining, remediation and 84/84 tests passed, asset audit confirmed 144 scenes/180 new WebP/598 new MP3/manifest 868, initial HTML+JS+CSS met the 180 KiB budget at 177.08 KiB, and browser/CDP had zero errors. Production remains undeployed pending explicit owner confirmation; deferred/unverified pinyin and game-card dirty diffs are excluded from completion commit/deploy. |
| 2026-07-20 | Agent | Integrated agent-system and calibrated CONTEXT.md for HuaYun China-v2 |
| 2026-07-20 | Agent | Refactored project structure: modular backend routes, frontend lib layer, and cleaned up root docs |
| 2026-07-21 | Agent | Fixed invalid ThreeBookshelf barrel export, rebuilt Central Hub, and verified the Group 3 lesson flow |
| 2026-07-21 | DocsAgent | Created the approved port-oriented project structure refactor plan; implementation remains in progress |
| 2026-07-21 | DocsAgent | Reconciled project documentation and governance with the implemented port-owned frontend surfaces, modular backend, moved docs/scripts, API contracts, and test commands; final gates remain pending |
| 2026-07-21 | Antigravity | Cleaned up obsolete directories and generated/seeded standard HSK 1-3 vocabularies (258 words) across all 48 lessons |
| 2026-07-21 | Antigravity | Generated 18 edge-tts neural voices for Group 5, implemented dialogue play buttons in LessonDetail, and added gender-matched browser TTS fallbacks |
| 2026-07-27 | Antigravity | Combined 6 frontend Docker containers into a single `china-v2-frontend` Nginx service routing ports 8101-8106, reducing resource footprint |
| 2026-07-27 | Antigravity | Added dev-mode alert triggers in Central and Group portals to guide local port redirection |
| 2026-07-27 | Antigravity | Fixed BookReader classname bugs, mapped real database lessons to bookshelf index, and enabled direct lesson deep linking with smooth hover animations |
| 2026-07-27 | Antigravity | Simplified bookshelf to only show 5 unit books and cleaned up unused filters tab UI |
| 2026-07-27 | Antigravity | Seeded detailed HSK lessons data (dialogues, grammar, quizzes) for all 48 lessons and updated all 5 group tasks, passing 100% tests |
| 2026-07-27 | Antigravity | Implemented "AI Speech Battle" game for Group 1 with interactive onboarding, simulated speech input, and high-quality character/arena assets, passing 100% tests |
| 2026-07-27 | Antigravity | Added custom animated LessonCover for Group 1 based on the martial arts assets and Shifu dialog, matching the aesthetic quality of Group 3 |
| 2026-07-29 | ScaffoldAgent | Added a narrowly scoped InfraAgent for Docker Compose, Nginx, Cloudflare Tunnel runtime, healthchecks, resource limits, and controlled production deployment operations |
| 2026-07-29 | DesignAgent | Recorded the production performance brief, no-regression visual contract, adaptive Three.js tiers, and measurable CWV/transfer/asset budgets; handed infrastructure optimization to InfraAgent |
| 2026-07-29 | DocsAgent | Aligned public environment examples, deployment/tunnel guides, architecture progress-storage note, CONTEXT, and this handoff are aligned. Production was not executed; plan remains open pending step 7 and separate production approval. |
| 2026-07-30 | Antigravity | Separated Group 1 app code (`Group1App.jsx`, `Group1Overview.jsx`, `Group1LessonDetail.jsx`) using custom 3D Hero, VocabFlipCards, and Pinyin Tones Guide components. Passed 100% build and smoke tests. |
| 2026-08-02 | Agent | Responsive audit + fix for all platforms across every frontend surface (8101-8106): stacked group3 reader briefing at ≤900px (content was unreachable at 701-900px) and icon-only central button at ≤1100px in the shared group portal header (was overflowing 10px at 901-1024px). Rebuilt and deployed all 6 frontend containers. 60/60 tests. |
| 2026-08-02 | Agent | Made group3 lesson reader content-proportional instead of full-viewport: removed forced `height: calc(100svh - 91px)` + internal scroll on `.g3-reader`/`.g3-reading-stage` (scene briefing was stretching to the whole screen with sparse content); page now sizes to content and scrolls naturally. Verified desktop/tablet/mobile + full roleplay flow + QTE. 60/60 tests, commit `6ab5d56`. |
| 2026-08-03 | Antigravity | Implemented 6 mini-games suite for Lesson 15 (Memory Match, Sentence Builder, Fill in Blank) & Lesson 17 (Speed Challenge, Memory Sequence, Who Am I?) with WebAudio sound effects, Chinese TTS, Arcade Hub, and high scores. Rebuilt and deployed central-frontend container to production. |
| 2026-08-03 | Agent | Embedded the shared 6-game suite into group-1 HSK3 Lesson 15/17 pages (l15.jsx/l17.jsx): added `embedded` prop to `LessonGameSuite` (hides suite top back + lesson tabs) + scoped `.game-suite-embed` CSS in games.css (reset min-height/padding, plus `auth-overlay`/`animate-fade-in`/`animate-scale-up` fallbacks for group surfaces that don't load global.css). Games section placed after hero banner. l15/l17 files were `add000`-owned → user authorized ownership fix, so they were rebuilt from md5-verified backups. Verified via CDP (l15: 3 cards 🧩🏗️✍️ / l17: 3 cards ⚡🧠🕵️, opening Memory Match shows 12 cards) + PIL pixel check. Build clean, 60/60 tests, deployed `china-v2-group1-frontend` (8102). Committed in `52f85d1`. |
| 2026-08-03 | Antigravity | Spawned 2 subagents to build HSK 1 Lesson 12 (`l12.jsx`) & Lesson 14 (`l14.jsx`) interactive sub-pages with 3 mini-games each (Vocab Sound Quiz, Sentence Builder, Vocab Matcher) + WebAudio SFX + Chinese TTS + stroke order rules, and wired them into Group 1 Hsk1Page router. Passed 100% Vite build. |
| 2026-08-04 | Agent | Expanded the Group 3 story reader (port 8104) from 2 to 8 lessons: added HSK2 L1/L4/L9/L11 and HSK3 L2/L7 data files (20 vocab / 3 grammar points / 3 scenes with QTE + sentence builder + local PDF source trails, pattern of lesson-13), 36 scene webp assets extracted from the scanned textbooks, and 110 edge-tts voice lines (6 new voice profiles; edge-tts 7.2.8 lacks Xiaoyan/Xiaomeng/Yunhao/Xiaohan, so they map to Xiaoyi/Xiaoxiao/Yunxia/Yunjian). Made routes lesson-aware (`frontMatterRoutes(lesson)`, `GROUP3_CATALOG_PATH`) and removed the hardcoded "Lesson 10" copy strings. Verified headless CDP (catalog 8 tabs, per-lesson front matter nav, roleplay dialogue + mp3 fetch 200, exit → catalog) + PIL pixel check; 78/78 tests, clean build, deployed `china-v2-group3-frontend`. |
| 2026-08-04 | Agent | Created a standalone Game Hub for Group 2 (port 8103) with 4 games per user request: HSK1 vocab match (8 pairs), HSK2 listen+fill (18 items), HSK3 speed quiz (with localStorage high scores `huayun_game_high_scores_group2`), and a 米字格 writing canvas (49 words, stroke-count + pinyin + TTS, coverage check). Data comes live from the group-2 API (8 lessons = 49 words: HSK1 16 / HSK2 18 / HSK3 15). Shared `GroupPortalApp` gained an optional `gameHub` prop (route `/home/games`, games button in navigation) — fully backward-compatible, groups 4/5 unaffected. Verified via headless CDP + PIL pixel check; 74/74 tests, clean build, deployed `china-v2-group2-frontend`. |
| 2026-08-04 | Agent | Processed HanScan audit report (`hanscan-report-China-v2 (2).html`): corrected Chinese text typo in unit 4.1 (`好的，那我们星期一见面吧！`) and standardized compound pinyins in `story.js` (`bēizi`, `shòuhuòyuán`, `zhèbiān`, etc.). Rebuilt and redeployed `central-frontend` (8101/8111) and `group3-frontend` (8104) Docker containers. Passed 100% build and 60/60 tests. Commit `38b86f2`. |
