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
- **Last updated:** 2026-07-21 by DocsAgent

## Tech stack
- **Frontend:** React 19.2.7 + Vite 8.1.1 + GSAP 3.15 + Three.js 0.185 + Tailwind CSS 3.4 (อยู่ใน `apps/frontend`)
- **Backend:** Express.js API + PostgreSQL `pg` client (อยู่ใน `apps/backend`)
- **Database:** PostgreSQL 16 (ใน Docker Compose, volume persistent, SQL schema ใน `database/init` และ `database/migrations`)
- **Containerization / Deployment:** Docker Compose (6 Frontend services ports 8101-8106, 1 Backend service port 5101, PostgreSQL port 5432)
- **Testing & Tooling:** Node built-in test runner (`apps/backend/tests`, 23/23 ณ Phase 4), smoke test (`scripts/test/smoke-test.mjs`), DB viewer (`scripts/data/db-viewer.py`)

## Scope boundaries
### In scope
- [x] Central Hub Dashboard (Port 8101) และ Group Frontend (Ports 8102-8106)
- [x] Express Backend API (Port 5101) สำหรับ Dashboard, Groups, Lessons, Progress และ Quiz
- [x] PostgreSQL Schema และ Seeds รองรับ HSK1 (15 บท), HSK2 (15 บท), HSK3 (18 บท) รวม 48 บท
- [ ] เติมเนื้อหา vocabulary, grammar_points, dialogues, quiz_questions & quiz_options ครบทั้ง 48 บท (ปัจจุบัน seed รายละเอียดสมบูรณ์แล้วใน HSK1 L10 ของกลุ่ม 3)
- [ ] อัปเดตข้อมูลสมาชิกจริง (17 คน) และ task progress สำหรับทุกกลุ่ม (1-5)
- [ ] ตรวจสอบชื่อบท placeholder เช่น `(อ่านไม่ชัด)` หรือ `(เกี่ยวกับ...)` ใน catalog
- [ ] ตรวจสอบและทดสอบ Responsive UI และ Quiz Flow หลังเติมข้อมูล

### Out of scope — requires explicit approval before any action
- [X] การลบหรือ reset database volume ใน production/main โดยไม่ได้รับอนุญาต (ห้าม `docker compose down -v` โดยไม่ backup)
- [X] การเปลี่ยนโครงสร้าง Port หลัก (8101-8106, 5101) โดยไม่แจ้งทีม

## Current state snapshot
**Last action:** จัดเตรียมระบบเสียงตัวละครในหน้าบทสนทนา (Dialogues) เจนเสียง Neural ด้วย edge-tts รวม 18 เสียงแยกชาย/หญิงสำหรับกลุ่ม 5 และพัฒนาปุ่มกดฟังเสียงในหน้ารายละเอียดบทเรียนของกลุ่มต่างๆ พร้อมระบบจำลองเสียงของเบราว์เซอร์แยกเสียงชาย/หญิงเป็น fallback เรียบร้อยแล้ว
**Known issues:** oversized JSON ยังคืน HTTP 500 ตาม contract ปัจจุบัน (nonblocking follow-up); เนื้อหาไวยากรณ์และแบบทดสอบของบทเรียนส่วนใหญ่ยังรอการป้อนข้อมูลเพิ่มเติม
**Next recommended action:** ดำเนินการทดสอบผู้ใช้ (User Testing) บนพอร์ตของแต่ละกลุ่มเพื่อดูการทำงานของเสียงพูด และป้อนข้อมูลส่วนอื่นๆ ต่อไป
**Do NOT start until:** none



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
| `POSTGRES_DB` | Database name (`chinav2`) | Yes |
| `DATABASE_URL` | DB connection string | Yes |
| `PORT` | Backend API port (`5101`) | Yes |

---

## Reference documents
| Document | Location | Last updated |
|---|---|---|
| CLAUDE.md | /CLAUDE.md | 2026-07-20 |
| WORKFLOW.md | /.agent/WORKFLOW.md | 2026-07-20 |
| DESIGN.md | /.agent/DESIGN.md | 2026-07-20 |
| STRUCTURE.md | /.agent/STRUCTURE.md | 2026-07-21 |
| TASKS.md | /.agent/TASKS.md | 2026-07-21 |
| ARCHITECTURE.md | /.agent/ARCHITECTURE.md | 2026-07-21 |
| API.md | /.agent/API.md | 2026-07-21 |
| TESTING.md | /.agent/TESTING.md | 2026-07-21 |
| Architecture guide | /docs/guides/architecture.md | 2026-07-21 |
| Ports guide | /docs/guides/ports.md | 2026-07-21 |
| Deployment guide | /docs/guides/deployment.md | 2026-07-21 |
| Project structure refactor proposal (Implemented — Pending Final Verification) | /docs/proposals/2026-07-21-project-structure-refactor.html | 2026-07-21 |

---

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-07-20 | Agent | Integrated agent-system and calibrated CONTEXT.md for HuaYun China-v2 |
| 2026-07-20 | Agent | Refactored project structure: modular backend routes, frontend lib layer, and cleaned up root docs |
| 2026-07-21 | Agent | Fixed invalid ThreeBookshelf barrel export, rebuilt Central Hub, and verified the Group 3 lesson flow |
| 2026-07-21 | DocsAgent | Created the approved port-oriented project structure refactor plan; implementation remains in progress |
| 2026-07-21 | DocsAgent | Reconciled project documentation and governance with the implemented port-owned frontend surfaces, modular backend, moved docs/scripts, API contracts, and test commands; final gates remain pending |
| 2026-07-21 | Antigravity | Cleaned up obsolete directories and generated/seeded standard HSK 1-3 vocabularies (258 words) across all 48 lessons |
| 2026-07-21 | Antigravity | Generated 18 edge-tts neural voices for Group 5, implemented dialogue play buttons in LessonDetail, and added gender-matched browser TTS fallbacks |


