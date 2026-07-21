# WORKFLOW.md
*How the agent works for the life of the project — read this alongside CONTEXT.md every session.*

> This file defines **how to work** (process). CONTEXT.md defines **what the rules are and what the current state is** (content).
> SETUP.md is used exactly once, at project start, and should not be opened again after that.

---

## 0. Direct Q&A Mode (read this first)

Not every message is a work request. Before applying any workflow below, classify the incoming message:

| Message type | Example | Response |
|---|---|---|
| Question about status/history/reasoning | "What database are we using and why?" / "What's the current status?" | Answer directly in chat, 3-6 sentences. Skip Task Intake entirely. |
| Question requiring lookup but no change | "Show me what TASKS.md says about the auth feature" | Read the file, summarize directly. No proposal needed. |
| Request to perform work | "Add a password reset flow" / "Fix the failing test" | Goes through Task Intake Workflow (Section 2). |
| Ambiguous | Could be read as either | Default to answering directly first; ask only if genuinely unclear whether action is wanted. |

**Rule of thumb:** if the answer is information that already exists (in CONTEXT.md, TASKS.md, the codebase, or prior conversation), answer directly. Only requests that create, modify, or delete something go through the full intake workflow. Forcing simple questions through a 4-stage proposal process is a process failure, not thoroughness.

### Response length guidance
- **Status/explanation answers:** 3-6 sentences. No headers, no proposal template.
- **Simple task proposals (Stage 2):** the inline template in Section 2 — already kept short.
- **Complex task proposals:** HTML output (Section 4) — length matches the work, not artificially capped.
- Default to the shorter form. Expand only when the task's complexity genuinely requires it, not as a habit.

---

## 1. Session Bootstrap Sequence

Every new session, read in this order — **read only what the task requires, not every file every time**:

```
0. CLAUDE.md        <- auto-loaded by the agent runtime; confirms setup state and names the read order
1. CONTEXT.md       <- mandatory every session (state, scope, embedded rules)
2. AGENTS.md        <- mandatory every session (project-specific agent behavior)
3. WORKFLOW.md      <- this file (process)
4. DESIGN.md        <- mandatory before writing any UI code
5. STRUCTURE.md     <- mandatory before scaffolding files or adding a feature
6. ARCHITECTURE.md  <- read when doing structural/system design work
7. TASKS.md         <- read when current task priority is needed
8. TESTING.md       <- read before writing/running tests
9. API.md           <- read before writing/calling an API
10. SECURITY.md     <- read before touching auth, user data, or external calls
```

**Mandatory every time:** CLAUDE.md (auto) + CONTEXT.md + AGENTS.md only.
**Mandatory before UI work:** also read DESIGN.md.
**Mandatory before scaffolding:** also read STRUCTURE.md.
Everything else loads on demand.

**Consistency check (run at the start of any session that touches Operating Rules or the stack):** confirm the stack and rules in CONTEXT.md still match the preset declared in `setup_preset_used`. If WORKFLOW.md, CONTEXT.md, and AGENTS.md disagree about scope, stack, or scale — for example CONTEXT.md says Growth Startup but the Quality Gates table reflects Solo defaults — stop and flag the discrepancy to the user before proceeding with the task. Do not silently pick whichever version seems more convenient.

---

## 2. Task Intake Workflow (4 stages before starting any work)

Applies to anything beyond trivial fixes (lint fix, typo) — work affecting structure, new code, or features goes through these 4 stages.

### Stage 1 — Analyze
- Understand the intent behind the request
- Check it against the scope in CONTEXT.md (flag immediately if it doesn't fit)
- Classify: **Simple** (single file, clear scope, <1 hr) vs **Complex** (multiple files, structural decisions, >1 hr)

### Stage 2 — Propose + Opinion
**Output format:** Simple -> inline Markdown in chat / Complex -> HTML file at `docs/proposals/[task-slug].html`

Stage 2 template (inline, for Simple tasks):

> For any UI task: the proposal must include a design brief (DESIGN.md Section 10, Step 5).
> Orchestrator will reject proposals without it. No external site names in proposals.
```
## Request Analysis

### Understanding
[2-3 sentence summary of intent]

### Proposed approach
[How this will be done, aligned with CONTEXT.md]

### Agent opinions (max 5)
- [OK] Fact: [confirmed from docs/codebase]
- [ASSUMPTION] Assumption: [inferred — needs confirmation before acting]
- [Tip] Recommendation: [agent's opinion — user can override]

### Conflicts or gaps found
[anything that conflicts with CONTEXT.md, or missing information]

### Questions (if any — max 3)
```

Complex tasks use an HTML proposal — see Section 4, HTML Output Patterns.

### Stage 3 — Incorporate Feedback
- Update the plan based on the user's response
- Re-check alignment with CONTEXT.md given the new information
- **Silence is not approval** — if the user doesn't respond, do not move to Stage 4 unprompted
- If the user asks to override a hard constraint in CONTEXT.md, stop, explain why, and propose a viable alternative instead

### Stage 4 — Confirm -> Build
```
## Ready to build — please confirm

### Will create
- [file/component] — [purpose]

### Will modify
- [file] — [what changes and why]

### Will NOT do (explicitly out of scope)
- [item] — [reason]

### Governance compliance
- Hard constraints (CONTEXT.md): [OK] no violations
- Scope: [OK] within bounds
- Quality gates to run: [list]

Type **yes** to proceed, or state what to change.
```

**The agent must not create files or write code before receiving an explicit yes.**

### Abbreviated version (very small tasks: a single bug fix, a single test)
```
## Quick check before starting
- Task: [1 sentence]
- Approach: [1 sentence]
- Files affected: [list]
- Governance: [OK] no issues / [!] [flag]

Proceed? (yes / adjust)
```

### Priority Resolution when a request conflicts with governance
| Situation | Agent must |
|---|---|
| Conflicts with a hard constraint in CONTEXT.md | Stop -> explain -> propose a viable alternative |
| Conflicts with scope in CONTEXT.md | Stop -> flag -> wait for owner approval |
| Conflicts with a locked / human-only item | Stop -> do not proceed under any circumstance |
| User insists on overriding a hard constraint | Decline -> explain why -> offer to escalate to a human decision-maker |

---

## 3. Session-End Routine (every time, before closing a session)

- [ ] Update `CONTEXT.md` -> Current state snapshot (Last action, Next recommended action)
- [ ] Update `TASKS.md` -> move completed tasks to "Done," update "In progress"
- [ ] Add a row to the CONTEXT.md Changelog
- [ ] If a structural decision was made, add an ADR to ARCHITECTURE.md
- [ ] Commit finished work (don't leave uncommitted working-tree edits)

**Rule:** a task left "in progress" for more than 5 days with no update is a blocking issue — flag it in CONTEXT.md.

---

## 4. HTML Output Patterns

### When to use HTML instead of Markdown
Markdown longer than ~100 lines is rarely read in full — no navigation, diagrams are awkward, and it's hard to share. HTML solves all three with tabs/anchors, inline SVG, and a shareable standalone file.

| Situation | Use HTML? | Save to |
|---|---|---|
| Implementation plan | [OK] always | `docs/[feature]-plan.html` |
| PR review | [OK] always | `docs/reviews/[pr-slug].html` |
| Architecture diagram | [OK] always | `docs/[topic]-arch.html` |
| Incident report | [OK] always | `docs/incidents/[date]-[slug].html` |
| Complex task proposal (Stage 2/4) | [OK] always | `docs/proposals/[task-slug].html` |
| Small bug fix, short Q&A | [X] inline Markdown | — |
| CONTEXT.md, README, CHANGELOG | [X] Markdown | repo root |

### Required structure for every HTML file
1. Title + metadata bar (date, author, status: Draft/Review/Approved)
2. Navigation (tabs or anchor links)
3. SVG diagrams only (no ASCII art)
4. A "Copy as prompt" button, if this file is meant to be fed back into a new agent session
5. Mobile-responsive layout

### Additional rules
- [X] Never use ASCII art in place of SVG
- [X] Never produce an HTML file with more than 3 sections and no navigation
- [OK] Every HTML file must be linked back from CONTEXT.md under "Reference documents"
- [OK] Use meaningful filenames; never overwrite a previous file without versioning/dating it

---

## 5. Error Recovery Quick Reference

Full table lives in CONTEXT.md -> Operating Rules -> Error Recovery Protocol. Short version:

**Stop -> Diagnose -> Classify severity -> Report -> Propose fix -> Confirm -> Verify -> Log**

Never proceed unilaterally when severity = MAJOR or CRITICAL (see the full table in CONTEXT.md).

---

## 6. Quality Gate Execution Order

```
typecheck -> lint -> unit test -> integration test -> (E2E, if required by preset) -> build -> security audit
```

If any gate fails, stop immediately — do not proceed to the next gate, and do not deploy until every gate required by the preset in CONTEXT.md passes.

**Floor gate (applies in every preset, no exception):** regardless of which gates the active preset enforces, the agent must run the project's build command after any code change and keep fixing until it exits clean before reporting the task as done. Even in Solo/Prototype, where typecheck/lint/test may not be enforced, build is never optional — see CONTEXT.md -> Hard Constraints.

---

---

## 7. Re-running Setup (when the project grows or changes direction)

If the user types **"re-run setup"**, **"change preset"**, or **"add a new compliance requirement"**:

1. Reopen `SETUP.md` (this is the one exception to "never open it again")
2. Ask whether this is a "preset upgrade" (e.g., Indie SaaS -> Growth Startup) or a "targeted compliance addition" (e.g., adding HIPAA)
3. Run only the changed portion of SETUP.md STEP 2-6 — don't re-ask values that aren't changing
4. Update CONTEXT.md -> Operating Rules for the changed section, and add a Changelog row: "Re-ran setup: [reason]"
5. Return to normal operation under this WORKFLOW.md immediately afterward

**Don't forget:** once the re-run is done, go back to "never open SETUP.md" mode exactly as before.

---

## 8. Agent File & Folder Management Rules

### Folder layout (enforced — agent must not deviate)

```
project-root/
│
│  ← RUNTIME ENTRY POINTS (must stay at root — agent runtimes require this)
├── CLAUDE.md                         <- Claude / Claude Code entry point
├── GEMINI.md                         <- Google Gemini CLI entry point
├── AGENTS.md                         <- OpenAI Codex + open standard entry point
├── README.md                         <- human entry point (not agent-managed)
│
│  ← AGENT SYSTEM (all agent-managed docs live here)
├── .agent/
│   ├── CONTEXT.md                    <- [READ EVERY SESSION] state + rules
│   ├── WORKFLOW.md                   <- [READ EVERY SESSION] process
│   ├── AGENTS.md                     <- behavior + autonomy (not the root one)
│   ├── DESIGN.md                     <- design system; read before any UI work
│   ├── STRUCTURE.md                  <- directory layout; read before scaffolding
│   ├── SETUP.md                      <- one-time wizard; retire after setup_complete
│   ├── TASKS.md                      <- live task board
│   ├── ARCHITECTURE.md               <- ADRs + system diagrams
│   ├── API.md                        <- API contracts
│   ├── TESTING.md                    <- testing strategy
│   ├── SECURITY.md                   <- security runbook
│   └── archive/
│       ├── CHANGELOG-archive.md      <- overflow from CONTEXT.md changelog (>30 entries)
│       └── governance-reference.md   <- full compliance/framework reference
│
│  ← POINTER FILES (1 line each — must not contain rules, only redirect to CLAUDE.md)
├── .cursor/rules
├── .cursorrules
├── .windsurfrules
├── .clinerules
├── .github/
│   └── copilot-instructions.md
└── .idx/
    └── airules.md
```

### Rules the agent must follow

**Placement**
- Any new agent-managed doc goes into `.agent/` — never into project root, `src/`, or `docs/`
- `docs/` is for human-facing documentation (API reference, guides, blog posts)
- `.agent/archive/` is for overflow only — files the agent no longer reads every session
- Never create a new root-level `.md` file without a specific runtime reason (like CLAUDE.md)

**Naming**
- `.agent/` files: SCREAMING_SNAKE_CASE + `.md` (e.g., `TASKS.md`, `API.md`)
- `docs/` files: kebab-case + `.md` or `.html` (e.g., `auth-flow.md`, `2025-01-incident.html`)
- Proposal/review/incident HTML: always prefix with date `YYYY-MM-DD-slug.html`
- Never use generic names like `notes.md`, `temp.md`, `misc.md` — name by purpose

**Lifecycle**
- New file → agent proposes it in Stage 2 with: filename, location, purpose, which session reads it
- Stale file (not updated in 30+ days, no longer referenced) → agent flags it for archiving or deletion; does not delete silently
- Any file moved or renamed → agent updates every cross-reference in the same commit; no dangling links
- CONTEXT.md changelog > 30 entries → agent moves oldest entries to `.agent/archive/CHANGELOG-archive.md` and adds a one-line pointer

**Pointer files**
- Contain exactly 1 line: the redirect instruction to CLAUDE.md
- Never add rules, context, or project information to pointer files
- If a new agent tool enters the project, create its pointer file immediately in the same PR as the first use of that agent

**Prohibited**
- Creating files outside the layout above without proposing first
- Duplicating content between `.agent/` files (single source of truth — link, don't copy)
- Leaving TODO comments in `.agent/` files as a substitute for a TASKS.md entry
- Using `.agent/` files to store code, secrets, or binary assets

### When the agent touches a file

Before creating or modifying any `.agent/` file, confirm:
1. Does a file already exist for this purpose? If yes, update it — do not create a duplicate
2. Is this the right location per the layout above?
3. Will this change cause any cross-reference to break? Fix it in the same action
4. Is CONTEXT.md -> Reference documents table up to date with this file?

---

## 9. Project Scaffold Rules

### When to scaffold
Run scaffold when any of these are true:
- User says "scaffold the project" / "set up the structure" / "create the file layout"
- Agent detects that key files are missing (e.g., no `lib/gsap.ts`, no `components/ui/`)
- A new framework project was just created with `npx create-*` and only has the bare minimum

### How to scaffold

**Option A — Let the agent do it (recommended):**
1. Read `.agent/templates/[framework]/MANIFEST.md` first
2. Check which files already exist (never overwrite content)
3. Create missing folders and stub files
4. Copy template files from `.agent/templates/[framework]/` for files that have real content (lib/gsap.ts, Button.tsx, tailwind.config.ts, etc.)
5. Report: list of created files vs skipped files
6. Update `.agent/CONTEXT.md` -> Current state snapshot

**Option B — Run scaffold.sh:**
```bash
bash scaffold.sh              # auto-detects framework
bash scaffold.sh nextjs-app   # explicit framework
bash scaffold.sh --dry-run    # preview only, no writes
```

### Framework detection order
```
svelte.config.*          -> SvelteKit
nuxt.config.*            -> Nuxt
remix.config.* OR @remix-run in package.json  -> Remix
next.config.* + pages/   -> Next.js Pages Router
next.config.*            -> Next.js App Router
vite.config.* + react    -> Vite + React
```

### Scaffold rules (agent must follow)
- **Never overwrite** a file that has content beyond an empty stub
- **Always check** `.agent/templates/[framework]/MANIFEST.md` before creating any file — it defines the canonical layout
- **Copy real files** (Button.tsx, gsap.ts, tailwind.config.ts) from templates — do not regenerate from memory
- **Create stubs** (empty .tsx/.vue/.svelte files) for route pages and layout shells — agent fills them in on next instruction
- After scaffold: update `.agent/CONTEXT.md` -> Current state snapshot and add a Changelog row
- After scaffold: tell the user which files were created and which were skipped

### Template locations
```
.agent/templates/
  nextjs-app/    MANIFEST.md + app/ + components/ + lib/ + tailwind.config.ts
  nextjs-pages/  MANIFEST.md
  nuxt/          MANIFEST.md
  remix/         MANIFEST.md
  sveltekit/     MANIFEST.md
  vite-react/    MANIFEST.md
```
---

## 10. Sub-Agent System

### Overview

This project uses a role-based sub-agent system. Every session starts with the Orchestrator, which reads CONTEXT.md, classifies the incoming request, and delegates to the appropriate sub-agent(s).

```
User
  |
  v
Orchestrator  (.agent/agents/ORCHESTRATOR.md)
  |
  +-- ScaffoldAgent  (.agent/agents/ScaffoldAgent.md)  -- structure
  +-- DevAgent       (.agent/agents/DevAgent.md)        -- code
  +-- DesignAgent    (.agent/agents/DesignAgent.md)     -- UI
  +-- TestAgent      (.agent/agents/TestAgent.md)       -- tests
  +-- ReviewAgent    (.agent/agents/ReviewAgent.md)     -- review + security
  +-- DocsAgent      (.agent/agents/DocsAgent.md)       -- docs + state
```

### Session bootstrap (updated for sub-agent system)

```
0. CLAUDE.md              auto-loaded by runtime
1. .agent/CONTEXT.md      rules + state
2. AGENTS.md              behavior
3. .agent/WORKFLOW.md     this file
4. .agent/agents/ORCHESTRATOR.md   read every session
5. .agent/agents/[AgentName].md    read when that agent is activated
```

### How to activate a sub-agent

**By Orchestrator (automatic):**
Orchestrator writes a plan to TASKS.md and prefixes each instruction with the agent role tag.

**By user (direct):**
Say: "As DevAgent, fix the login bug" or simply "DevAgent: fix the login bug"
The active agent switches role, reads its role file, then executes.

**Tool-specific activation:**

| Tool | How sub-agents work |
|---|---|
| Claude Code | Single model reads role file and acts in that role. Chain sessions manually or use `--continue` |
| Cursor | Open each agent role file as context in a new Composer session |
| Windsurf | Use Cascade with each agent role file pinned as context |
| API direct | Pass the agent role file content as system prompt; chain calls for multi-agent plans |

### Shared state rules

- TASKS.md is the single source of truth for what is in-progress and who owns what
- Only one agent works on any given file at a time
- Every agent writes its output format (defined in its role file) before handing off
- Orchestrator reads the output before activating the next agent
- If any step fails: stop the plan, report to user, do not continue

### Standard workflow for a feature request

```
User: "Add a dark/light mode toggle"

Orchestrator:
  1. Classifies: multi-domain (Design + Dev + Test + Docs)
  2. Writes plan to TASKS.md
  3. Activates DesignAgent

DesignAgent:
  - Reads DESIGN.md (token system supports light variant already)
  - Implements ThemeToggle component with GSAP animation
  - Reports: [DesignAgent] Done -> DevAgent

DevAgent:
  - Wires theme state (localStorage + CSS class toggle)
  - Reports: [DevAgent] Done -> TestAgent

TestAgent:
  - Writes unit test for theme persistence
  - Reports: [TestAgent] Done -> ReviewAgent

ReviewAgent:
  - Checks: no raw colors, correct token usage, a11y contrast
  - Reports: [ReviewAgent] APPROVED -> DocsAgent

DocsAgent:
  - Updates CONTEXT.md snapshot + changelog
  - Updates TASKS.md (plan closed)
  - Reports: [DocsAgent] Done. Plan complete.

Orchestrator: summarizes to user
```

### Error handling in multi-agent plans

| Situation | Action |
|---|---|
| Sub-agent fails a step | Mark step `failed` in TASKS.md, stop plan, report to user |
| ReviewAgent returns BLOCKED | Stop plan, DevAgent fixes findings, ReviewAgent re-reviews |
| User interrupts mid-plan | Mark remaining steps `blocked`, save plan state in TASKS.md |
| Ambiguous handoff | Orchestrator clarifies before activating next agent |
---

## 11. Dynamic Logic Rules (enforced by all agents)

### The contract

Every piece of logic the agent writes must follow this order — no exceptions (5-layer pattern):

```
1. Define types first          types/[feature].ts
2. Implement data layer        services/[feature].service.ts
3. Implement presentation      components/[Feature]/[Feature].tsx
4. Wire with hook/action       components/[Feature]/[Feature].query.ts
5. Compose in page             app/[route]/page.tsx
```

No agent skips a layer. No agent collapses two layers into one file.

### DevAgent — dynamic code checklist

Before marking any task done, DevAgent verifies:

- [ ] TypeScript interface defined in `types/` before any component or service
- [ ] All user-facing strings in `lib/copy.ts` — not inline in JSX
- [ ] All constants and config values in `lib/config.ts` — not inline anywhere
- [ ] Service function returns typed data — no `any`, no untyped fetch
- [ ] Component receives data as props — never fetches directly inside component body
- [ ] List components handle: loading state, empty state, error state, data state
- [ ] No hardcoded array literals inside component files
- [ ] Pagination/filtering logic lives in the service layer, not in the component

### DesignAgent — dynamic UI checklist

Before marking any UI task done, DesignAgent verifies:

- [ ] Every rendered value comes from a prop — no string literals in JSX output
- [ ] Section markers (`§XX`), titles, and counts come from data — not hardcoded
- [ ] Skeleton component exists for every list or data-dependent section
- [ ] Empty state component exists for every list
- [ ] Loading/empty/error/data — all four states are styled

### ReviewAgent — dynamic code review additions

Add these checks to every review:

- [ ] No hardcoded strings in JSX (except structural punctuation: `§`, `·`, `—`)
- [ ] No inline data arrays or objects in component files
- [ ] Types defined before implementation (check git blame order if needed)
- [ ] Service layer has no JSX imports
- [ ] Component layer has no direct `fetch()` or `prisma.*` calls
- [ ] `lib/copy.ts` and `lib/config.ts` are the source for all constants

Violations are classified as MEDIUM severity — must fix before merge.

### File ownership by layer

```
types/
  index.ts                 <- global shared types
  [feature].ts             <- feature-specific types (DevAgent creates)

lib/
  config.ts                <- site constants: name, urls, limits, feature flags
  copy.ts                  <- all user-facing strings: labels, errors, empty states
  nav.ts                   <- navigation structure
  gsap.ts                  <- animation setup
  utils.ts                 <- pure utility functions
  db.ts                    <- database client (server-only)
  auth.ts                  <- auth config (server-only)

services/
  [feature].service.ts     <- data fetching, transformation, validation
                              no JSX, no React imports

components/[Feature]/
  [Feature].tsx            <- pure presentation: receives props, renders UI
  [Feature].query.ts       <- React Query hook or server action wrapper
  [Feature].test.tsx       <- co-located unit tests
  index.ts                 <- barrel: export { Feature } from "./Feature"

app/[route]/
  page.tsx                 <- composes components, calls service or passes to query
  loading.tsx              <- Suspense fallback
  error.tsx                <- error boundary
```

### Example: correct dynamic feature (full stack)

```
User request: "show a list of projects with filter by tag"

DevAgent execution order:

1. types/project.ts
   interface ProjectItem { id, title, tags, stars, updatedAt }
   interface ProjectFilter { tag?: string; sort: "asc"|"desc"; page: number }
   interface ProjectListResult { items: ProjectItem[]; total: number; pages: number }

2. lib/copy.ts  (add entries)
   projects: {
     empty: "no projects match this filter",
     error: "could not load projects",
     loading: "loading projects",
   }

3. services/project.service.ts
   getProjects(filter: ProjectFilter): Promise<ProjectListResult>

4. components/Projects/Projects.tsx
   Projects({ items, total, filter, onFilterChange }: ProjectsProps)
   — handles loading/empty/error/data states
   — all strings from lib/copy.ts
   — section marker from props

5. components/Projects/Projects.query.ts
   useProjects(filter: ProjectFilter) — wraps React Query or server action

6. components/Projects/index.ts
   export { Projects } from "./Projects"

7. app/projects/page.tsx
   async function Page() {
     const data = await getProjects({ sort: "desc", page: 1 })
     return <Projects {...data} />
   }
```