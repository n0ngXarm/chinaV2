# TASKS.md
*Shared task board for HuaYun China-v2 agents and team members.*

---

## Active plan: Stabilize and optimize production domain
Initiated: 2026-07-29
Status: In progress

| Step | Agent | Task | Status | Output |
|---|---|---|---|---|
| 1 | ScaffoldAgent | Register a narrowly scoped InfraAgent for Docker, Nginx, and Cloudflare Tunnel operations | done | `.agent/agents/InfraAgent.md`; registered in Orchestrator identity and assignment matrix |
| 2 | InfraAgent | Recover the production tunnel without touching database data or credentials | done | Added a network-namespace origin proxy for ports 8101-8106; `www` 302 -> 200, `/health` 200, `/group3/home/` 200, local smoke PASS; no tunnel, app, or DB recreation |
| 3 | DesignAgent | Define the production performance brief and no-regression visual constraints | done | Performance brief, visual preservation contract, adaptive Three.js tiers, and exact transfer/CWV/asset budgets recorded in `.agent/CONTEXT.md` |
| 4 | InfraAgent | Implement cache, compression, headers, healthchecks, and tunnel hardening | done | Gateway/frontend/tunnel-origin builds, `nginx -t`, Compose validation, and scoped diff validation PASS; no production restart or deploy performed |
| 5 | DevAgent | Optimize adaptive Three.js behavior and oversized frontend assets without visual redesign | done | Adaptive tiering, idle/deferred Three.js, hidden-state pause, CSS fallback, optimized favicon/logo/covers, and removal of the unused display font. Frontend tests and central build PASS. |
| 6 | TestAgent | Run all builds, backend tests, compose validation, smoke, production route, asset, and performance checks | done | Frontend 9/9; backend 26/26 against disposable PostgreSQL; all six production-base builds, Compose config, image builds, Nginx syntax, and smoke passed. npm audit and final external DNS retry skipped because registry/domain DNS was unavailable from the test host. |
| 7 | ReviewAgent | Review security, caching correctness, resource limits, and visual/runtime regressions | in progress | Initial review findings triggered anonymous-report/privacy, CORS, Compose, migration, and dependency-lock remediation. Final TestAgent evidence and ReviewAgent verdict remain pending; nothing in this plan is marked deployed. |
| 8 | DocsAgent | Reconcile deployment docs, CONTEXT.md, and source configuration examples | done (source only) | `.env.example`, deployment/tunnel guides, architecture progress-storage note, CONTEXT, and this handoff are aligned. Production was not executed; plan remains open pending step 7 and separate production approval. |

---

## Active plan: Build Game Hub for Group 2 (Port 8103)
Initiated: 2026-08-04
Status: Completed

| Step | Agent | Task | Status | Output |
|---|---|---|---|---|
| 1 | Agent | Propose Game Hub in HTML (Stage 2-4 Task Intake) | done | `docs/proposals/2026-08-04-group-2-game-hub.html` (user approved "yes") |
| 2 | Agent | Create game components + data layer under group-2 surface | done | `apps/frontend/src/surfaces/group-2-8103/games/` (GameHub, Hsk1MatchGame, Hsk2ListenFillGame, Hsk3SpeedQuizGame, WritingPractice, gameData, strokeCount, useGroup2Lessons, group2-games.css) |
| 3 | Agent | Add optional `gameHub` prop to shared GroupPortalApp + games route + nav button (backward-compatible) | done | `GroupPortalApp.jsx`, `navigation.jsx`, `group.routes.js`, `group-portal.css`; `Group2App.jsx` passes `<GameHub/>` |
| 4 | Agent | Unit tests for gameData/strokeCount + games route; run all quality gates | done | `group2-games.test.js` + games route tests in `group-routes.test.js`; 74/74 pass, `npm run build` clean |
| 5 | Agent | Deploy + headless verify | done | `china-v2-group2-frontend` rebuilt (8103); CDP: HUB 4 cards, HSK1 match 16, writing 49 chips/canvas, HSK2 1/18 4 options, HSK3 +100; PIL: both pages non-blank |

---

## Active plan: Implement custom design for Group 1 (Port 8102)
Initiated: 2026-07-30
Status: Completed

| Step | Agent | Task | Status | Output |
|---|---|---|---|---|
| 1 | DesignAgent | Propose custom design in HTML and detail layout structure | done | `docs/proposals/2026-07-30-group-1-custom-redesign.html` |
| 2 | ScaffoldAgent | Scaffold custom components and folders for Group 1 | done | `apps/frontend/src/surfaces/group-1-8102/components/` (`Group1ThreeHero.jsx`, `VocabFlipCards.jsx`, `PinyinTonesGuide.jsx`, `index.js`) |
| 3 | DesignAgent | Implement 3D Hero, Flip Cards, and Pinyin Guide UI/CSS/GSAP | done | `apps/frontend/src/surfaces/group-1-8102/components/` populated, CSS updated |
| 4 | DevAgent | Integrate custom UI into Group1App, fetch dynamic API data, and wire speech battle | done | `apps/frontend/src/surfaces/group-1-8102/Group1App.jsx`, `apps/frontend/src/surfaces/group-1-8102/components/Group1LessonDetail.jsx` |
| 5 | TestAgent | Validate builds, routes, voice fallbacks, and run smoke tests | done | `npm run build` and `smoke-test` passed 100% |
| 6 | DocsAgent | Update TASKS.md active plan and CONTEXT.md changelog | done | Reconciled TASKS.md and CONTEXT.md changelog |

---

## Active plan: Implement Speech Battle game for Group 1
Initiated: 2026-07-27
Status: Completed

| Step | Agent | Task | Status | Output |
|---|---|---|---|---|
| 1 | DesignAgent | Generate high-quality assets (arena background, master, warrior) | done | shifu_arena.jpg, master_shifu.png, young_warrior.png |
| 2 | DevAgent | Create SpeechBattle React component with voice recognition and simulator | done | SpeechBattle.jsx |
| 3 | DevAgent | Integrate SpeechBattle component as the 5th tab for Group 1 lessons | done | lesson.jsx, index.js |
| 4 | DevAgent | Implement custom visual LessonCover for Group 1 based on martial arts theme | done | lesson.jsx (custom rendering based on groupId) |
| 5 | TestAgent | Run frontend build, backend tests, and smoke tests | done | All quality gates PASS |
| 6 | DocsAgent | Update TASKS.md and CONTEXT.md | done | Completed updates |

---

## Backlog
| ID | Task | Priority | Assigned to | Notes |
|---|---|---|---|---|
| TASK-G1 | เติมเนื้อหา กลุ่ม 1: การทักทายและแนะนำตัว (8 บท: HSK1 L1-3, L12, L14, HSK2 L13, HSK3 L15, L17) | high | Group 1 (อุ้ม, พี, แอด) | done (seeded dialogues/grammar/quiz) |
| TASK-G2 | เติมเนื้อหา กลุ่ม 2: ครอบครัวและชีวิตประจำวัน (8 บท: HSK1 L4-5, L8, HSK2 L6, L14, HSK3 L3, L13, L18) | high | Group 2 (ปาล์ม, หนึ่ง, เคเบิ้ล) | done (seeded dialogues/grammar/quiz) |
| TASK-G3 | เติมเนื้อหา กลุ่ม 3: ช้อปปิ้ง อาหาร และร้านค้า (7 บทที่เหลือ: HSK1 L13, HSK2 L1, L4, L9, L11, HSK3 L2, L7) | high | Group 3 (โก้, อาร์ม, เพชร) | done (seeded dialogues/grammar/quiz) |
| TASK-G4 | เติมเนื้อหา กลุ่ม 4: เวลา วันที่ และการนัดหมาย (12 บท) | high | Group 4 (ณนน, เอม, คิว, นิว) | done (seeded dialogues/grammar/quiz) |
| TASK-G5 | เติมเนื้อหา กลุ่ม 5: การเดินทางและสถานที่ (12 บท) | high | Group 5 (น้ำ, ปอน, ซี, ต้า) | done (seeded dialogues/grammar/quiz) |
| TASK-CATALOG | ตรวจสอบชื่อบทที่เป็น placeholder เช่น `(อ่านไม่ชัด)` หรือ `(เกี่ยวกับ...)` | medium | All / Agent | done (verified correct in 004_correct_lesson_catalog.sql) |
| TASK-MEMBERS | อัปเดต task/progress และสมาชิกจริง 17 คนสำหรับทุกกลุ่มใน DB migration | medium | Agent | ต่อยอดจาก `002_populate_members_and_tasks.sql` |
| TASK-UI-TEST | ทดสอบ responsive UI และ quiz flow สำหรับทุก group ports (8101-8106) | medium | QA / Agent | Run smoke tests |

## Done
| ID | Task | Agent | Completed | Notes |
|---|---|---|---|---|
| TASK-INIT-AGENT | นำ agent-system มาใช้และปรับเทียบเข้ากับ HuaYun China-v2 | Agent | 2026-07-20 | ไม่ต้อง setup projectใหม่ |
| TASK-BOOK-TOC | ปรับปรุงชั้นหนังสือหน้าแรกให้โหลดสารบัญจริงจาก DB และกดลิงก์ข้ามพอร์ตเข้าสู่บทเรียนได้ทันที พร้อมแก้บักสไตล์หน้าอ่านหนังสือ | Agent | 2026-07-27 | ดึงข้อมูลบทเรียนสำเร็จ, แก้ class names book-reader เป็น full-book ให้ตรงกับ CSS, และเพิ่มเอฟเฟกต์โฮเวอร์สารบัญ |
| TASK-DOCKER-COMBINE | รวม Docker services ของ frontend ทั้ง 6 ตัวเข้าเป็น container เดียว | Agent | 2026-07-27 | รวมเป็น `china-v2-frontend` รันบน Nginx โดยแยกตาม ports 8101-8106 และทดสอบ smoke test ผ่านสำเร็จ |
| TASK-UNIT1-UI | ออกแบบและสร้างหน้า Unit 1 ด้วย Tailwind + GSAP + Three.js | Agent | 2026-07-20 | Three.js 3D Emblem, GSAP Animations, Flashcards, Quiz |
| TASK-ORG-STRUCTURE | จัดโครงสร้างไฟล์โปรเจกต์ตามข้อกำหนดใน agent system (.agent/STRUCTURE.md) | Agent | 2026-07-20 | lib layer, types layer, API service layer, root scripts/docs cleanup |
| TASK-FRONTEND-STRUCTURE | จัดระเบียบไฟล์ Frontend ครบตาม 5-Layer Template (ui, layout, hooks, services, lib, types) | Agent | 2026-07-20 | Layout/UI primitives, custom hooks, barrel exports |
| TASK-COMPONENT-ORG | แยกหมวดหมู่ UI, Layout, และ Bookshelf Components พร้อม Barrel Exports | Agent | 2026-07-20 | modular ui/, layout/, bookshelf/ components |
| TASK-UNIFY-COMPONENTS | ย้ายรวมหมวดหมู่ Components ทั้งหมดให้อยู่ภายใต้ src/components/ | Agent | 2026-07-20 | src/components/{ui, layout, bookshelf} master directory |
| TASK-LAYOUT-SEPARATION | แยก layout ออกจาก components มาอยู่ที่ src/layout/ ตามโครงสร้างหลัก | Agent | 2026-07-20 | top-level src/layout/{Navbar, Footer, ThreeBackdrop} |
| TASK-SRC-AUDIT | ตรวจสอบและจัดระเบียบไฟล์ใน src/ ซ้ำซ้อน (re-export ThreeBookshelf, constants.js) | Agent | 2026-07-20 | clean modular structure in apps/frontend/src/ |
| TASK-FIX-UNITS-ROUTE | แก้หน้า Central Hub `/units` ว่างหลังเลือกกลุ่ม | Agent | 2026-07-21 | แก้ ThreeBookshelf barrel export; build, smoke test และ browser flow ผ่าน |








---

## Agent log

| Time | From | To | Note |
|---|---|---|---|
| 2026-07-20 | User | Agent | Integrates agent-system with calibration |
| 2026-07-21 | User | Agent | แจ้งหน้าเว็บเล่นไม่ได้; แก้ `/units` และยืนยันเข้า Group 3 บทที่ 10 ได้ |
| 2026-07-21 | DesignAgent | TestAgent | `[DesignAgent -> TestAgent] visual freeze recorded; capture baseline before code` |
| 2026-07-21 | TestAgent | DevAgent | `[TestAgent -> DevAgent] Baseline clean; implement DOM-transparent surface registry/wrappers.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Surface registry/wrappers complete; verify all six builds, mapping, compose and smoke.` |
| 2026-07-21 | TestAgent | ReviewAgent | `[TestAgent -> ReviewAgent] Phase 1 verification PASS: surface mapping, compose config, all 6 builds, frontend rebuild, and smoke; large Vite chunk warning unchanged from baseline.` |
| 2026-07-21 | ReviewAgent | DevAgent | `[ReviewAgent -> DevAgent] Phase 1 approved; proceed with mechanical moves, preserve behavior and compatibility.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Phase 2 mechanical frontend moves complete; verify all 6 builds, frontend services rebuild, smoke, import resolution, and visual behavior.` |
| 2026-07-21 | TestAgent | ReviewAgent | `[TestAgent -> ReviewAgent] Phase 2 core verification PASS; please provide a verdict and targeted direct-port DOM/CSS/voice asset check for the test harness/CDP audit gap.` |
| 2026-07-21 | ReviewAgent | DevAgent | `[ReviewAgent -> DevAgent] Phase 2 approved with conditions; proceed with Phase 3A, preserve behavior and compatibility, and track dangling docs/script paths plus the targeted host HTTP asset check before close/deploy.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Phase 3A complete; verify Central build/runtime at /, /units, and a representative lesson, confirm legacy units remain non-imported, and check for no DOM or route regression.` |
| 2026-07-21 | TestAgent | DevAgent | `[TestAgent -> DevAgent] Phase 3A verification PASS: Central import, build, frontend rebuild, smoke, and browser checks are clean; proceed with Phase 3B shared group portal decomposition.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Phase 3B complete; verify import boundaries, Group 1/2/4/5 builds, generic frontend rebuilds, smoke, and representative generic browser flows.` |
| 2026-07-21 | TestAgent | DevAgent | `[TestAgent -> DevAgent] Phase 3B core verification PASS; proceed with Phase 3C Group 3 story decomposition, with the direct-port browser-flow gap carried to full-six verification.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Phase 3C complete; run full-six verification and close the carried browser gaps for generic direct routes and Group 3 story, voice, and asset flows.` |
| 2026-07-21 | TestAgent | ReviewAgent | `[TestAgent -> ReviewAgent] Phase 3 core and HTTP verification PASS, including all 6 builds, rebuild, smoke, linked JS/CSS, and Group 3 voice assets; review the remaining direct browser DOM routes gap and provide the Phase 3 verdict.` |
| 2026-07-21 | ReviewAgent | DevAgent | `[ReviewAgent -> DevAgent] Phase 3 blocked by a MEDIUM finding: restore the missing contentCount import in group-portal/components/lesson.jsx, then hand off for direct DOM, build, and smoke verification.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Phase 3 contentCount fix complete with Group 1/2/4/5 builds PASS; rebuild generic services, verify direct /home/hsk*/ DOM routes on ports 8102/8103/8105/8106, and run smoke.` |
| 2026-07-21 | TestAgent | ReviewAgent | `[TestAgent -> ReviewAgent] Phase 3 regression verification PASS 4/4: direct /home/hsk1/ DOM routes on ports 8102/8103/8105/8106 show expected lesson counts with zero runtime or console errors; re-review the Phase 3 verdict.` |
| 2026-07-21 | ReviewAgent | DevAgent | `[ReviewAgent -> DevAgent] Phase 3 approved with no blockers; proceed with Phase 4 backend modularization, preserve API contracts, SQL behavior, and progress 410 semantics, with no schema or dependency changes.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Backend Phase 4 modularization complete; add built-in Node tests and the package test script, then run backend container integration and smoke verification.` |
| 2026-07-21 | TestAgent | ReviewAgent | `[TestAgent -> ReviewAgent] Backend Phase 4 tests complete: npm test unit/integration 23/23 PASS, backend-only rebuild plus health/smoke PASS, DB/frontends unchanged; oversized JSON still returns the preserved HTTP 500 rather than 413.` |
| 2026-07-21 | ReviewAgent | ScaffoldAgent | `[ReviewAgent -> ScaffoldAgent] Backend Phase 4 approved with no blocking findings; begin the approved mechanical closeout organization for docs, references, and script folders, preserving history and behavior.` |
| 2026-07-21 | ScaffoldAgent | DevAgent | `[ScaffoldAgent -> DevAgent] Phase 5 mechanical organization complete: 53 exact moves, zero collisions or missing files, and matching binary hashes; update scripts and path references without behavior changes.` |
| 2026-07-21 | DevAgent | DocsAgent | `[DevAgent -> DocsAgent] Phase 6 script and path reference updates complete; reconcile documentation, governance, ADR, API, testing, and current state against the implemented structure.` |
| 2026-07-21 | DocsAgent | DevAgent | `[DocsAgent -> DevAgent] Phase 7 documentation reconciliation complete; old-path audit and diff check PASS. Remove the four verified compatibility shims (frontend App.jsx, GroupApp.jsx, Group3App.jsx; backend db.js), then run import/build/test checks.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Compatibility cleanup complete: 4 shims removed and import/diff audit, representative frontend build, backend check, and compose config PASS; run the full final gates. Filesystem-only empty directories/cache are untracked or ignored and nonblocking.` |
| 2026-07-29 | ScaffoldAgent | InfraAgent | `[ScaffoldAgent -> InfraAgent] InfraAgent is registered; recover the production tunnel with reversible, non-secret, database-safe operations.` |
| 2026-07-29 | InfraAgent | DesignAgent | `[InfraAgent -> DesignAgent] Production recovery is verified; www redirect/final, health, Group 3 path, and local smoke pass. Define the production performance brief before optimization.` |
| 2026-07-29 | DesignAgent | InfraAgent | `[DesignAgent -> InfraAgent] Preserve the no-regression contract in CONTEXT.md; implement cache, compression, headers, healthchecks, and tunnel hardening against the exact production budgets without changing UI or learning behavior.` |
| 2026-07-29 | InfraAgent | DevAgent | `[InfraAgent -> DevAgent] Infra hardening source validated; proceed with adaptive Three.js and oversized frontend asset optimization under the no-regression contract.` |
| 2026-07-29 | DocsAgent | TestAgent | `[DocsAgent -> TestAgent] documentation/config examples aligned; production not executed` |
