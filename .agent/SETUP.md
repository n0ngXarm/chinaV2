# PROJECT SETUP WIZARD
**Version 5.1 — Lean Edition**
*Single purpose: select a preset, generate CONTEXT.md + WORKFLOW.md + AGENTS.md, then retire itself.*

> **[NOTICE] This file is used exactly once, at project start.**
> Once setup is complete (`setup_complete: true` is present in CONTEXT.md), **the agent must not read this file again.**
> All day-to-day work follows `WORKFLOW.md` instead.

---

## Why This File Is Short

The previous setup guide (v4.0) was 2,600+ lines long and instructed the agent to "read the entire file every session" — wasting context and risking that rules near the end would be overlooked.

New approach: this file runs once, then **moves all relevant rules into `CONTEXT.md`** based on the selected preset. Everything else (full compliance checklists, reference framework structures, etc.) is archived in `.agent/archive/governance-reference.md` — available on demand, not loaded by default.

---

## Agent Procedure (follow this order only)

```
STEP 1 -> Ask which language to communicate in
STEP 2 -> Have the user pick a Preset (1 question, button choice)
STEP 3 -> Ask only what the preset cannot infer (max 5 questions, one batch)
STEP 4 -> Summarize everything in one table; get explicit yes or edits
STEP 5 -> Generate CONTEXT.md (rules + project data embedded) + WORKFLOW.md + AGENTS.md
STEP 6 -> Write setup_complete: true into CONTEXT.md and announce setup closure
```

Do not skip steps. Do not guess answers on the user's behalf in STEP 2-4.

---

## STEP 1 — Language

Always ask first:
> "Which language should I use to communicate with you? (English / Thai / Japanese / Chinese / other)"

Record the result in CONTEXT.md -> `Communication language`. Internal artifacts (code, commit messages, comments) are always written in English regardless of the chosen communication language.

---

## STEP 2 — Select a Preset

Show this table and have the user pick exactly one (use a button/choice UI if available):

| Preset | Team size | Default stack | Compliance | Testing | Typical use case |
|---|---|---|---|---|---|
| **[P1] Solo / Prototype** | 1 person | Next.js + TS + Tailwind + SQLite | None | Unit tests where needed | Hackathon, personal MVP |
| **[P2] Indie SaaS** | 1-5 people | Next.js + TS + Tailwind + Postgres + NextAuth | Basic GDPR/PDPA | Unit + Integration | Solo founder, small agency |
| **[P3] Growth Startup** | 5-20 people | Next.js/Nuxt + TS + Postgres + Auth + Monorepo (if needed) | Full GDPR/PDPA | Unit + Integration + E2E | Series A, mid-size agency |
| **[P4] Enterprise / Regulated** | 20+ people | Custom + Monorepo + SSO | Full (select HIPAA/PCI/FedRAMP) | Full coverage + mutation testing | Large company, regulated industry |
| **[P5] Custom** | — | Ask everything | Ask everything | Ask everything | Doesn't fit any preset above |

**Default rule:** if the user is unsure, recommend Indie SaaS as the most balanced middle ground (sufficiently safe, no unnecessary overhead).

Each preset has a full set of pre-embedded defaults (see Appendix B). Once selected, the agent **must not re-ask any value the preset already defines**, unless the user explicitly asks to change it.

---

## STEP 3 — Supplementary Questions (only what the preset cannot guess)

Regardless of preset, there are 5 things the agent can never infer and must always ask, **as a single batch**:

1. **Project name + one-line description** — what it is, what problem it solves
2. **Framework** — the preset already recommends one; change it? (if not, use the preset default)
3. **Deployment target** — Vercel / Netlify / AWS / GCP / Docker / VPS / other
4. **Approximate monthly cloud budget** — <$100 / $100-500 / $500-2,000 / >$2,000
5. **Any legacy systems or special constraints to integrate with?** — if yes, describe briefly

If **Custom** was selected -> ask the full Appendix C question set instead of these 5.

If **Enterprise/Regulated** was selected -> add question 6: "Which standards must you comply with specifically? (HIPAA / PCI-DSS / FedRAMP / none)"

---

## STEP 4 — Summarize and Confirm

Display the full summary as a single table, for example:

```
## Project Setup Summary

| Item | Selected value |
|---|---|
| Communication language | English |
| Preset | [P2] Indie SaaS |
| Project | [name] — [description] |
| Framework | Next.js 14 + TypeScript + Tailwind |
| Database | PostgreSQL + Prisma |
| Auth | NextAuth.js |
| Compliance | Basic GDPR/PDPA |
| Testing | Unit + Integration |
| Deploy | Vercel |
| Budget | $100-500/month |
| Special constraints | None |

Confirm to generate CONTEXT.md, WORKFLOW.md, AGENTS.md — type **yes** or state what to change.
```

**Do not generate any file before receiving an explicit yes.** Silence is not confirmation.

---

## STEP 5 — Generate Files

After confirmation, generate four files and verify two companion files exist:

1. **`CLAUDE.md`** — the universal entry point (≤50 lines); this is the first file any agent reads automatically; it contains only the boot sequence and a pointer to CONTEXT.md. Generate this first.
2. **`CONTEXT.md`** — fill in the template already shipped at `.agent/CONTEXT.md` (do not create a new file from scratch), embedding **only the governance rules relevant to the selected preset** into the "Operating Rules" section (not a reference link — the actual rules the agent must follow for the project's lifetime).
3. **`WORKFLOW.md`** — fill in the template already shipped at `.agent/WORKFLOW.md`, adjusting Quality Gates / testing tier to match the preset.
4. **`AGENTS.md`** — fill in the template already shipped at `AGENTS.md` (project root), short (<150 lines), referencing CONTEXT.md and WORKFLOW.md.

Verify these two reference files also exist under `.agent/` (do not regenerate — alert the user if missing):
- **`.agent/DESIGN.md`** — 2-tone Tailwind + GSAP token system; every agent reads this before writing any UI code
- **`.agent/STRUCTURE.md`** — directory layout and naming conventions for all four presets

Rule for what gets embedded in CONTEXT.md per preset:

| Preset | What gets embedded into CONTEXT.md |
|---|---|
| Solo/Prototype | Hard Constraints, minimal Security, abbreviated Error Recovery |
| Indie SaaS | + GDPR/PDPA checklist, standard Quality Gates, Cost governance |
| Growth Startup | + E2E testing rules, Monorepo standard (if used), Observability |
| Enterprise | + full Compliance checklist (per STEP 3 selection), Vendor risk, DR drill, SAST/DAST |

Full reference content for any compliance/framework not in use is kept in `.agent/archive/governance-reference.md` (a local archive the agent can copy from — no need to regenerate it each time).

### Consistency check (mandatory before writing files)
Before writing CONTEXT.md, verify the chosen stack and rule set actually match the selected preset's Appendix B defaults (or the user's explicit overrides). If a mismatch exists (e.g., preset is Growth Startup but the stack table reflects Solo defaults), stop and flag it to the user before generating anything. A silent mismatch here is the single most common source of drift between what CONTEXT.md *says* the preset is and what rules it *actually* contains.

---

## STEP 6 — Close Out Setup

Add to the top of CONTEXT.md:

```
setup_complete: true
setup_completed_on: [YYYY-MM-DD]
setup_preset_used: [preset name]
```

Then tell the user (as the final message of the setup flow):

> [OK] Setup complete — CLAUDE.md, CONTEXT.md, WORKFLOW.md, and AGENTS.md have been generated.
> From now on, every agent session starts by reading CLAUDE.md automatically, which boots into CONTEXT.md + AGENTS.md. SETUP.md will not be opened again.
> If you need a major structural change later (e.g., switching presets, adding a compliance standard), tell the agent to "re-run setup" — that is the only trigger.

**Critical rule:** in any future session, if the agent sees `setup_complete: true` in CONTEXT.md, **it must not automatically open SETUP.md.** Start instead from WORKFLOW.md, unless the user explicitly types "re-run setup" or "change preset."

---

## Appendix B — Preset Defaults (Agent Reference)

**Universal floor (applies to every preset below, including Custom):** the Build gate always blocks merge and deploy — no preset selection may disable, downgrade, or skip it. Presets only vary in which *additional* gates (Typecheck/Lint/Test/E2E/SAST/DAST) they enforce on top of Build.

### [P1] Solo / Prototype
- Stack: Next.js 14 (App Router) + TypeScript + Tailwind CSS + SQLite/Prisma
- Auth: not required (can be added later)
- Testing: unit tests for critical paths only, no enforced coverage %
- CI: Lint + Build only (no enforced test gate) — Build must still pass every time; this is the floor, not an optional item
- Compliance: none (if real user data is involved, recommend at least basic GDPR/PDPA)
- Agent approval required for: file deletion / production deploys only

### [P2] Indie SaaS
- Stack: Next.js 14 + TypeScript (strict) + Tailwind + PostgreSQL + Prisma + NextAuth.js
- Testing: Unit + Integration, critical-path coverage >= 70%
- CI: Lint -> Typecheck -> Test -> Build, all required to pass before merge
- Compliance: basic GDPR/PDPA (consent, right to erasure, data minimization)
- Security: full OWASP Top 10 checklist, secret rotation every 180 days
- Cost: budget alerts at 70/90/100%

### [P3] Growth Startup
- Stack: same as Indie SaaS + consider Monorepo if running multiple apps
- Testing: Unit + Integration + E2E (Playwright), critical-path coverage >= 85%, overall >= 75%
- CI: + SAST (semgrep), high/critical findings block merge
- Observability: error tracking (Sentry) + structured logs required
- Release: semver + feature flags
- Compliance: full GDPR/PDPA + quarterly review

### [P4] Enterprise / Regulated
- Stack: team-defined + SSO + standard Monorepo
- Testing: full coverage + mutation testing, E2E on every critical flow
- CI: + SAST + DAST (OWASP ZAP) required before deploy
- Compliance: as selected (HIPAA/PCI-DSS/FedRAMP) — embed the full checklist from .agent/archive/governance-reference.md
- Observability: OpenTelemetry, tamper-evident audit logging
- DR: defined RTO/RPO + quarterly DR drill
- Vendor: DPA required + sub-processor register maintained

---

## Appendix C — Full Question Set (Custom preset only)

Ask all of these in a single batch (use multi-select/single-select UI where possible, not free-form prose):

**Architecture:** Framework / project structure (Monolith / separate Frontend-Backend / Monorepo) / Database+ORM / Auth strategy / TypeScript yes or no / styling framework / mobile scope / i18n

**Quality & Delivery:** Testing strategy + coverage target / deployment target / existing integrations / monthly cloud budget

**Team & Process:** Git strategy / PR review process / branch naming convention

**Compliance & Constraints:** compliance standards required / internal security policy / timeline pressure / resource constraints / legacy system constraints

After all answers are collected, group them into a "Custom Profile" and proceed to STEP 4 as normal.
