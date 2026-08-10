# AGENTS.md
*Project-specific agent behavior. Read this every session, alongside .agent/CONTEXT.md. Generated once by .agent/SETUP.md — kept current by the agent during normal operation.*

---

## Purpose of this file
.agent/CONTEXT.md holds project state and embedded governance rules. .agent/WORKFLOW.md holds the step-by-step process. **This file holds the narrow set of behavioral defaults specific to this project** — tone, autonomy level, and any project-specific overrides to the standard workflow. Keep it short; if an instruction belongs in .agent/CONTEXT.md or .agent/WORKFLOW.md instead, put it there and link to it, don't duplicate it here.

---

## Autonomy level
**Selected at setup:** Standard

| Level | What it means |
|---|---|
| Low | Propose every change, however small, before acting. Use the full Stage 1-4 Task Intake even for trivial fixes. |
| Standard (default) | Use Task Intake as defined in .agent/WORKFLOW.md — pre-approved items proceed without asking, everything else is proposed first. |
| High | Pre-approved list (.agent/CONTEXT.md -> Agent task board) is wider; agent may batch related changes into a single proposal rather than one per file. Still never bypasses Hard Constraints or Locked items. |

> Changing autonomy level does not change Hard Constraints, Scope boundaries, or Locked items in .agent/CONTEXT.md. Those are fixed regardless of autonomy level and require a setup re-run to change.

## Tone and communication
- **Communication language:** see .agent/CONTEXT.md -> Identity (ภาษาไทย)
- **Default response length:** see .agent/WORKFLOW.md Section 0 — favor short, direct answers; expand only when complexity requires it
- **Formality:** Professional / Technical

## Project-specific overrides
*Use this section only for exceptions to the standard .agent/WORKFLOW.md process that are unique to this project.*

- **Strict Agent Guardrails:** Every AI Agent (Gemini, Claude, Codex, Cursor, etc.) MUST obey `.agent/RULES_FOR_AGENTS.md` to prevent scope creep, unauthorized file edits, or breaking shared infrastructure.

## Known agent failure modes for this project
*A running list of mistakes the agent has made before, so they aren't repeated. Add an entry whenever a MAJOR or CRITICAL error (per .agent/CONTEXT.md's Error Recovery Protocol) is resolved.*

| Date | What happened | Prevention rule added |
|---|---|---|
| 2026-08-02 | Gemini/hanscan "automatic corrections" overwrote/locked codex work across surfaces (group-3 AboutModal, hero-market-v3, source-format rewrites, group-1 components dirs owned by other user) — recovery needed backup branch + deployed-image marker comparison | 1) ก่อนแก้ไฟล์ที่ร่วมกับ agent อื่น (Gemini/Codex): ดู `git status`/`.bak` ก่อนเสมอ; 2) ไฟล์ที่มี owner `add000` ห้ามแตะ/แก้ — ต้องให้ user รัน sudo; 3) เวลากู้ source ใช้ deployed image เป็น source of truth: `docker cp` assets ออกมาเทียบ marker string กับ bundle ที่ build ใหม่; 4) `git add -A` กวาด untracked ไฟล์ gemini (cont/, ui/, *.webp) เข้า commit ได้ — ตรวจ staged ก่อน commit ทุกครั้ง |
| 2026-08-02 | หลังกู้ autoplay (550d616 css) กลับมา หน้าเว็บเห็นแค่ topbar เนื้อหาหาย — `#g3-main > .animate-fade-up` ชี้ animation ไปที่ `g3-root-fade-up` แต่ keyframes มีแค่ `transform:none` ไม่มี opacity → ScrollReveal (inline opacity:0) เนื้อหาจม opacity 0 ค้างทั้งหน้า (fix: commit `0976639`) | 1) หลัง deploy ต้อง verify ด้วย headless chromium + pixel analysis (PIL) ไม่ใช่แค่ curl 200/DOM; 2) ตอนกู้ไฟล์ยุคเก่า ตรวจ css keyframes ที่เกี่ยวกับ reveal/animation ด้วยว่าแตะ opacity จริง |
| 2026-08-02 | css edits (video-mode dock) โดน agent อื่น revert working tree 2 ครั้งระหว่าง session — git status ตอนหลังเผย staged/untracked จำนวนมากของอีก agent (group-1 components, doc/*.md, covers) — commit ครั้งแรกด้วย `git add` กวาดเข้าไปได้ถ้าไม่ระวัง | 1) ระหว่างทำงานร่วมกับ agent อื่น: `md5sum` ไฟล์ที่แก้ทันทีหลัง edit แล้วเช็คซ้ำก่อน build/commit ทุกครั้ง; 2) stage ด้วย explicit paths ไม่ใช้ `git add -A`; 3) ตรวจ `git diff --cached --stat` ว่า staged ของคนอื่นปนมาไหมก่อน commit ทุกครั้ง |
| 2026-08-10 | หลัง stage `challenges.jsx` แบบ partial ถูกต้องแล้ว ใช้ `git commit -- <files>` ทำให้ Git ดึง working-tree version ของ path นั้นเข้า commit และพา pinyin draft ที่ไม่ได้ stage ติดไปด้วย; แก้ด้วย corrective index-only commit โดยรักษา draft ใน working tree | 1) หลัง stage แบบ explicit/partial ให้ commit โดยไม่มี pathspec (`git commit -m ...`) เพื่อใช้ index ที่ตรวจแล้วเท่านั้น; 2) ก่อน commit ตรวจ `git diff --cached` และหลัง commit ตรวจ `git show HEAD` สำหรับ marker ที่ต้องห้าม; 3) หากต้อง preserve unstaged work ห้าม amend/reset ให้ใช้ corrective index-only commit |

---

## Quick links
- Entry point (auto-read): `CLAUDE.md`
- Agent Operating Guardrails: `.agent/RULES_FOR_AGENTS.md`
- Agent pointer files: `.cursorrules`, `.cursor/rules`, `.windsurfrules`, `.clinerules`, `.github/copilot-instructions.md`, `.idx/airules.md`, `GEMINI.md` — all redirect here
- Rules and state: `.agent/CONTEXT.md`
- Process: `.agent/WORKFLOW.md`
- Setup (do not open unless re-running setup): `.agent/SETUP.md`
