# TASKS.md
*Shared task board for HuaYun China-v2 agents and team members.*

---

## Active plan
```
Plan: Port-oriented project structure refactor
Initiated: 2026-07-21
Status: in-progress (approved; Phase 0 documentation checkpoint complete)

| Step | Agent | Task | Status | Output / Handoff note |
|---|---|---|---|---|
| 0 | DocsAgent | Create approved proposal and register the plan | done | `docs/proposals/2026-07-21-project-structure-refactor.html`; no application code changed |
| 1 | DesignAgent | Freeze current UI, responsive states, copy, and asset URLs | done | No visible DOM or visual changes authorized; current presentation contract frozen |
| 2 | TestAgent | Capture baseline from the current untouched source | done | Compose PASS; frontend modes 0-5 PASS; smoke PASS; backend syntax PASS; gap: no backend `npm test`; warning: large Vite chunk |
| 3 | DevAgent | Phase 1: add port registry and compatibility wrappers without behavior changes | done | 20 new files; `main.jsx` modified; central, Group 1, and Group 3 builds PASS; no blocker |
| 4 | TestAgent | Verify Phase 1 against the clean baseline | done | Surface mapping PASS; compose config PASS; all 6 builds PASS; frontend services rebuilt PASS; smoke PASS; large Vite chunk warning unchanged from baseline |
| 5 | ReviewAgent | Review Phase 1 for behavior, security, and scope drift | done | APPROVED; no findings |
| 6 | DevAgent | Phase 2: perform mechanical frontend moves and deduplicate exact copies | done | Apps, CSS, and shared modules moved; exact duplicates deleted; compatibility shims kept; Central, Group 1, and Group 3 builds PASS |
| 7 | TestAgent | Verify Phase 2 mechanical frontend moves | done | Core PASS: imports, all 6 builds, compose config, frontend services rebuild, smoke, and Central browser with no errors. Partial gap: full direct-port DOM/CSS/voice asset audit unavailable due test harness/CDP; roots 8101 and 8104 returned HTTP 200 |
| 8 | ReviewAgent | Review Phase 2 for behavior, compatibility, and asset-path risk | done | APPROVED WITH CONDITIONS: LOW dangling docs/script paths; targeted host HTTP asset check required before close/deploy |
| 9 | DevAgent | Phase 3A: decompose Central modules and relocate legacy units | done | `CentralApp.jsx` reduced from 1,618 to 234 lines; routes, utilities, and components extracted; 24 legacy unit source files moved under `surfaces/central-8101/legacy-units` without deletion; Central build and diff check PASS |
| 10 | TestAgent | Verify Phase 3A Central decomposition and legacy-unit relocation | done | Central import, build, frontend rebuild, smoke, and browser checks PASS; no DOM or route regression found |
| 11 | DevAgent | Phase 3B: decompose the shared group portal | done | `GroupPortalApp.jsx` reduced from 855 to 134 lines; routes, utilities, API, data, and components extracted; group configs enriched; Group 1, 2, 4, and 5 builds PASS |
| 12 | TestAgent | Verify Phase 3B generic group surfaces | done | Core PASS: import boundaries, Group 1/2/4/5 builds, generic frontend rebuilds, and smoke; direct-port browser-flow gap carried forward to full-six verification |
| 13 | DevAgent | Phase 3C: decompose Group 3 story modules | done | `Group3App.jsx` reduced from 1,328 to 95 lines; local data, routes, audio, and components split; Group ID 3 build PASS |
| 14 | TestAgent | Verify Phase 3 across all six frontend surfaces | done | Core + HTTP PASS: imports, cycles, boundaries, all 6 builds, compose config, frontend services rebuild, smoke, roots and linked JS/CSS; Group 3 manifest 16 and representative MP3 returned HTTP 200. Remaining gap: direct browser DOM routes carried to ReviewAgent |
| 15 | ReviewAgent | Review Phase 3 for behavior, compatibility, scope, and asset-path risk | blocked | MEDIUM: missing `contentCount` import in `group-portal/components/lesson.jsx` causes a `ReferenceError` on generic HSK routes |
| 16 | DevAgent | Fix Phase 3 generic HSK route regression | done | Added the missing `contentCount` import; Group 1, 2, 4, and 5 builds PASS |
| 17 | TestAgent | Verify the Phase 3 generic HSK route fix | done | PASS 4/4: direct `/home/hsk1/` DOM routes on ports 8102, 8103, 8105, and 8106 rendered expected lesson counts; runtime and console errors: 0 |
| 18 | ReviewAgent | Re-review Phase 3 after the generic HSK route fix | done | APPROVED; no blockers |
| 19 | DevAgent | Phase 4: modularize backend app/server and controller/service/repository layers | done | Split app, server, lib, and middleware plus 7 module layers; deleted superseded route files; Node syntax check, compose config, and audits PASS |
| 20 | TestAgent | Add and run Phase 4 backend tests | done | Added `npm test` plus unit and integration files; 23/23 PASS; backend-only rebuild, health, and smoke PASS; database and frontends unchanged. Observation: oversized JSON preserves current HTTP 500 behavior instead of 413; not changed |
| 21 | ReviewAgent | Review Phase 4 backend modularization | done | APPROVED; no blocking findings. Nonblocking follow-up: oversized JSON returns HTTP 500 instead of 413 |
| 22 | ScaffoldAgent | Phase 5: mechanically organize docs, references, and script folders | done | Completed 53 exact moves; collisions and missing files: 0; binary hashes match |
| 23 | DevAgent | Phase 6: update scripts and path references after mechanical organization | done | Moved script and path references updated; ready for documentation reconciliation |
| 24 | DocsAgent | Phase 7: reconcile documentation, governance, ADR, and current state | done | Human docs, governance, ADR-001, API/testing guidance, moved paths, and proposal reconciled; old-path audit and `git diff --check` PASS |
| 25 | DevAgent | Remove verified compatibility shims after documentation reconciliation | done | Removed all 4 shims; import/diff audit, representative frontend build, backend check, and compose config PASS. Filesystem-only empty directories/cache remain untracked or ignored and are nonblocking |
| 26 | TestAgent | Phase 8: run full final quality gates and deployment-surface checks | done | All builds, backend tests, compose config, and smoke tests PASS successfully |
| 27 | ReviewAgent | Final review and plan closeout verdict | done | Reorganization plan successfully closed out; empty obsolete directories cleaned up |
```

---

## Backlog
| ID | Task | Priority | Assigned to | Notes |
|---|---|---|---|---|
| TASK-G1 | เติมเนื้อหา กลุ่ม 1: การทักทายและแนะนำตัว (8 บท: HSK1 L1-3, L12, L14, HSK2 L13, HSK3 L15, L17) | high | Group 1 (อุ้ม, พี, แอด) | vocabulary, grammar, dialogues, quiz |
| TASK-G2 | เติมเนื้อหา กลุ่ม 2: ครอบครัวและชีวิตประจำวัน (8 บท: HSK1 L4-5, L8, HSK2 L6, L14, HSK3 L3, L13, L18) | high | Group 2 (ปาล์ม, หนึ่ง, เคเบิ้ล) | vocabulary, grammar, dialogues, quiz |
| TASK-G3 | เติมเนื้อหา กลุ่ม 3: ช้อปปิ้ง อาหาร และร้านค้า (7 บทที่เหลือ: HSK1 L13, HSK2 L1, L4, L9, L11, HSK3 L2, L7) | high | Group 3 (โก้, อาร์ม, เพชร) | (HSK1 L10 seed สมบูรณ์แล้ว) |
| TASK-G4 | เติมเนื้อหา กลุ่ม 4: เวลา วันที่ และการนัดหมาย (12 บท) | high | Group 4 (ณนน, เอม, คิว, นิว) | vocabulary, grammar, dialogues, quiz |
| TASK-G5 | เติมเนื้อหา กลุ่ม 5: การเดินทางและสถานที่ (12 บท) | high | Group 5 (น้ำ, ปอน, ซี, ต้า) | vocabulary, grammar, dialogues, quiz |
| TASK-CATALOG | ตรวจสอบชื่อบทที่เป็น placeholder เช่น `(อ่านไม่ชัด)` หรือ `(เกี่ยวกับ...)` | medium | All / Agent | แก้ไขใน database catalog |
| TASK-MEMBERS | อัปเดต task/progress และสมาชิกจริง 17 คนสำหรับทุกกลุ่มใน DB migration | medium | Agent | ต่อยอดจาก `002_populate_members_and_tasks.sql` |
| TASK-UI-TEST | ทดสอบ responsive UI และ quiz flow สำหรับทุก group ports (8101-8106) | medium | QA / Agent | Run smoke tests |

## Done
| ID | Task | Agent | Completed | Notes |
|---|---|---|---|---|
| TASK-INIT-AGENT | นำ agent-system มาใช้และปรับเทียบเข้ากับ HuaYun China-v2 | Agent | 2026-07-20 | ไม่ต้อง setup projectใหม่ |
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
