# STRUCTURE.md
*Reference file for project layout, naming conventions, and file organization. The agent reads this when scaffolding new projects, adding new features, or verifying that existing structure follows the convention for the active preset.*

---

## How to read this file

Each preset section below shows the full expected directory tree. Entries marked `[generated]` are created by tooling (build output, lock files) and should not be manually edited. Entries marked `[optional]` are added only when the feature is in scope.

The naming conventions in Section 5 apply to all presets regardless of scale. Structure scales up — conventions do not change.

---

## [P1] Solo / Prototype structure

Flat and direct. No unnecessary abstraction. Ship fast, refactor when patterns emerge.

```
project-root/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (fonts, providers, PageWrapper)
│   ├── page.tsx                  # Home route
│   ├── globals.css               # Tailwind base + custom CSS vars
│   ├── (auth)/                   # Route group — auth pages [optional]
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   └── [feature]/                # One folder per route
│       └── page.tsx
│
├── components/
│   ├── ui/                       # Generic, reusable primitives
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── index.ts              # Barrel export
│   └── [Feature]Card.tsx         # Feature-specific, one level up from ui/
│
├── lib/
│   ├── gsap.ts                   # GSAP setup (required — see DESIGN.md)
│   ├── db.ts                     # Prisma client singleton
│   └── utils.ts                  # Shared utility functions
│
├── prisma/
│   ├── schema.prisma
│   └── migrations/               # [generated]
│
├── public/                       # Static assets
│   └── og.png                    # [optional] Open Graph image
│
├── docs/                         # Project documentation (human-facing only — see WORKFLOW.md §4)
│
│  [ROOT — runtime entry points, stay here]
├── CLAUDE.md                         # Claude / Claude Code entry point
├── GEMINI.md                         # Google Gemini CLI entry point
├── AGENTS.md                         # OpenAI Codex + open standard entry point
├── README.md                         # human entry point
│
│  [.agent/ — all agent-managed docs]
├── .agent/
│   ├── CONTEXT.md                    # [READ EVERY SESSION] rules + state
│   ├── WORKFLOW.md                   # [READ EVERY SESSION] process
│   ├── DESIGN.md                     # design system; read before UI work
│   ├── STRUCTURE.md                  # directory layout; read before scaffolding
│   ├── SETUP.md                      # one-time wizard
│   ├── TASKS.md                      # live task board
│   ├── ARCHITECTURE.md               # ADRs
│   ├── API.md
│   ├── TESTING.md
│   ├── SECURITY.md
│   └── archive/
│       ├── CHANGELOG-archive.md
│       └── governance-reference.md
│
│  [Pointer files — 1 line each, redirect to CLAUDE.md]
├── .cursor/rules
├── .cursorrules
├── .windsurfrules
├── .clinerules
├── .github/
│   └── copilot-instructions.md
└── .idx/
    └── airules.md
├── .env                          # [gitignored]
├── .env.example
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

**When to graduate to P2:** when you add auth, a second route group, or a paid tier. Do not add the services/ or hooks/ layers to a prototype — that is P2 territory.

---

## [P2] Indie SaaS structure

Auth, subscription logic, and real users. Features are isolated; shared logic lives in lib/. No monorepo yet.

```
project-root/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── (marketing)/              # Public-facing pages
│   │   ├── page.tsx
│   │   ├── pricing/page.tsx
│   │   └── blog/
│   │       ├── page.tsx
│   │       └── [slug]/page.tsx
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── layout.tsx
│   └── (app)/                    # Protected app shell
│       ├── layout.tsx            # Auth guard lives here
│       ├── dashboard/page.tsx
│       └── [feature]/
│           ├── page.tsx
│           └── [id]/page.tsx
│
├── components/
│   ├── ui/                       # Primitives (Button, Input, Card, Modal, etc.)
│   │   └── index.ts
│   ├── layout/                   # Navbar, Sidebar, Footer, PageWrapper
│   │   └── index.ts
│   └── [Feature]/                # One folder per domain feature
│       ├── [Feature]List.tsx
│       ├── [Feature]Form.tsx
│       └── index.ts
│
├── lib/
│   ├── gsap.ts                   # Required
│   ├── db.ts                     # Prisma singleton
│   ├── auth.ts                   # NextAuth config
│   ├── stripe.ts                 # [optional] Stripe client
│   ├── email.ts                  # [optional] Resend / Postmark client
│   ├── validations/              # Zod schemas
│   │   └── [feature].schema.ts
│   └── utils.ts
│
├── hooks/                        # Custom React hooks
│   ├── useUser.ts
│   └── use[Feature].ts
│
├── services/                     # Business logic, no framework deps
│   └── [feature].service.ts
│
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── public/
│   ├── og.png
│   └── icons/
│
├── docs/
│   ├── proposals/                # Agent-generated HTML proposals
│   └── reviews/                  # PR review HTML files
│
├── tests/
│   ├── unit/
│   │   └── services/
│   └── integration/
│       └── api/
│
│  [ROOT — runtime entry points, stay here]
├── CLAUDE.md                         # Claude / Claude Code entry point
├── GEMINI.md                         # Google Gemini CLI entry point
├── AGENTS.md                         # OpenAI Codex + open standard entry point
├── README.md                         # human entry point
│
│  [.agent/ — all agent-managed docs]
├── .agent/
│   ├── CONTEXT.md                    # [READ EVERY SESSION] rules + state
│   ├── WORKFLOW.md                   # [READ EVERY SESSION] process
│   ├── DESIGN.md                     # design system; read before UI work
│   ├── STRUCTURE.md                  # directory layout; read before scaffolding
│   ├── SETUP.md                      # one-time wizard
│   ├── TASKS.md                      # live task board
│   ├── ARCHITECTURE.md               # ADRs
│   ├── API.md
│   ├── TESTING.md
│   ├── SECURITY.md
│   └── archive/
│       ├── CHANGELOG-archive.md
│       └── governance-reference.md
│
│  [Pointer files — 1 line each, redirect to CLAUDE.md]
├── .cursor/rules
├── .cursorrules
├── .windsurfrules
├── .clinerules
├── .github/
│   └── copilot-instructions.md
└── .idx/
    └── airules.md
├── .env
├── .env.example
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## [P3] Growth Startup structure

Monorepo with Turborepo. Multiple apps share packages. E2E tests have their own workspace. Feature flags required.

```
monorepo-root/
├── apps/
│   ├── web/                      # Main Next.js customer app
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   ├── (marketing)/
│   │   │   └── (app)/
│   │   ├── components/
│   │   │   ├── ui/               # Local overrides only (shared ui is in packages/)
│   │   │   └── [Feature]/
│   │   ├── lib/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── package.json
│   │
│   ├── admin/                    # Internal admin dashboard [optional]
│   │   ├── app/
│   │   └── package.json
│   │
│   └── api/                      # Standalone API service [optional]
│       ├── src/
│       └── package.json
│
├── packages/
│   ├── ui/                       # Shared component library
│   │   ├── src/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   └── index.ts
│   │   ├── tailwind.config.ts    # Extends root DESIGN.md tokens
│   │   └── package.json
│   │
│   ├── design-tokens/            # Single source for color/spacing tokens
│   │   ├── src/
│   │   │   └── tokens.ts         # Mirrors DESIGN.md Section 2
│   │   └── package.json
│   │
│   ├── db/                       # Shared Prisma schema + client
│   │   ├── prisma/
│   │   └── package.json
│   │
│   ├── auth/                     # Shared auth config
│   │   └── package.json
│   │
│   └── utils/                    # Shared utilities, validators
│       └── package.json
│
├── tests/
│   └── e2e/                      # Playwright E2E tests
│       ├── fixtures/
│       ├── pages/                # Page Object Model
│       └── specs/
│
├── docs/
│   ├── proposals/
│   ├── reviews/
│   ├── incidents/
│   └── architecture/             # ADR files
│
├── .github/
│   └── workflows/
│       ├── ci.yml                # Lint, typecheck, test, build
│       └── deploy.yml
│
│  [ROOT — runtime entry points, stay here]
├── CLAUDE.md                         # Claude / Claude Code entry point
├── GEMINI.md                         # Google Gemini CLI entry point
├── AGENTS.md                         # OpenAI Codex + open standard entry point
├── README.md                         # human entry point
│
│  [.agent/ — all agent-managed docs]
├── .agent/
│   ├── CONTEXT.md                    # [READ EVERY SESSION] rules + state
│   ├── WORKFLOW.md                   # [READ EVERY SESSION] process
│   ├── DESIGN.md                     # design system; read before UI work
│   ├── STRUCTURE.md                  # directory layout; read before scaffolding
│   ├── SETUP.md                      # one-time wizard
│   ├── TASKS.md                      # live task board
│   ├── ARCHITECTURE.md               # ADRs
│   ├── API.md
│   ├── TESTING.md
│   ├── SECURITY.md
│   └── archive/
│       ├── CHANGELOG-archive.md
│       └── governance-reference.md
│
│  [Pointer files — 1 line each, redirect to CLAUDE.md]
├── .cursor/rules
├── .cursorrules
├── .windsurfrules
├── .clinerules
├── .github/
│   └── copilot-instructions.md
└── .idx/
    └── airules.md
├── turbo.json
├── package.json                  # Root package (workspaces defined here)
└── pnpm-workspace.yaml
```

**Monorepo rules:**
- All apps import from `@repo/ui`, `@repo/db`, `@repo/auth` — never copy-paste between apps
- `packages/design-tokens` is the programmatic mirror of DESIGN.md — update both together
- No cross-app direct imports: `apps/web` must not import from `apps/admin`

---

## [P4] Enterprise / Regulated structure

Full monorepo with domain-driven separation, dedicated infra config, and compliance artifacts.

```
enterprise-root/
├── apps/
│   ├── web/                      # Customer-facing app
│   ├── admin/                    # Internal operations dashboard
│   ├── api/                      # Core API service
│   └── docs-site/                # [optional] Public documentation
│
├── packages/
│   ├── ui/                       # Shared design system
│   ├── design-tokens/            # Token source of truth
│   ├── db/                       # Shared schema, migrations, seeds
│   ├── auth/                     # SSO / enterprise auth config
│   ├── utils/
│   ├── logger/                   # Structured logging (OpenTelemetry)
│   └── feature-flags/            # Flag client wrapper
│
├── services/                     # Backend microservices [only if justified]
│   └── [service-name]/
│       ├── src/
│       ├── Dockerfile
│       └── package.json
│
├── infra/                        # Infrastructure as code
│   ├── terraform/                # or pulumi/, cdk/
│   │   ├── environments/
│   │   │   ├── staging/
│   │   │   └── production/
│   │   └── modules/
│   └── k8s/                      # Kubernetes manifests [optional]
│
├── tests/
│   ├── e2e/
│   ├── performance/              # k6 / Lighthouse CI scripts
│   └── security/                 # DAST scan configs
│
├── docs/
│   ├── proposals/
│   ├── reviews/
│   ├── incidents/
│   ├── architecture/             # ADRs required for all major decisions
│   ├── runbooks/                 # On-call runbooks
│   └── compliance/               # Audit artifacts — never auto-generated
│       ├── hipaa/                # [if applicable]
│       ├── pci-dss/              # [if applicable]
│       └── fedramp/              # [if applicable]
│
├── .github/
│   └── workflows/
│       ├── ci.yml
│       ├── sast.yml              # Semgrep
│       ├── dast.yml              # OWASP ZAP
│       └── deploy.yml
│
│  [ROOT — runtime entry points, stay here]
├── CLAUDE.md                         # Claude / Claude Code entry point
├── GEMINI.md                         # Google Gemini CLI entry point
├── AGENTS.md                         # OpenAI Codex + open standard entry point
├── README.md                         # human entry point
│
│  [.agent/ — all agent-managed docs]
├── .agent/
│   ├── CONTEXT.md                    # [READ EVERY SESSION] rules + state
│   ├── WORKFLOW.md                   # [READ EVERY SESSION] process
│   ├── DESIGN.md                     # design system; read before UI work
│   ├── STRUCTURE.md                  # directory layout; read before scaffolding
│   ├── SETUP.md                      # one-time wizard
│   ├── TASKS.md                      # live task board
│   ├── ARCHITECTURE.md               # ADRs
│   ├── API.md
│   ├── TESTING.md
│   ├── SECURITY.md
│   └── archive/
│       ├── CHANGELOG-archive.md
│       └── governance-reference.md
│
│  [Pointer files — 1 line each, redirect to CLAUDE.md]
├── .cursor/rules
├── .cursorrules
├── .windsurfrules
├── .clinerules
├── .github/
│   └── copilot-instructions.md
└── .idx/
    └── airules.md
├── turbo.json
└── package.json
```

**Additional rules for Enterprise:**
- Every architectural decision that affects more than one app must have an ADR in `docs/architecture/`
- Compliance artifacts in `docs/compliance/` are human-authored and human-approved — agents may draft but must not mark them final
- Infrastructure changes require a proposal (HTML format per WORKFLOW.md) before any `terraform apply`

---

## HuaYun China-v2 active JavaScript overlay

โปรเจกต์นี้ใช้ Standard Custom Fullstack แบบ Vite + React + Express ใน repository เดียว โครงสร้างด้านล่างเป็น source of truth ที่ override ตัวอย่าง TypeScript/Next.js/Turborepo ใน preset sections; งาน refactor นี้ไม่ใช่การย้ายไป TypeScript หรือ Turborepo

```text
apps/
├── frontend/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── app/                         # SurfaceLoader + mode registry
│   │   ├── surfaces/
│   │   │   ├── central-8101/
│   │   │   │   └── legacy-units/       # retained, not imported
│   │   │   ├── group-1-8102/
│   │   │   ├── group-2-8103/
│   │   │   ├── group-3-8104/            # dedicated story/data/audio/CSS
│   │   │   ├── group-4-8105/
│   │   │   └── group-5-8106/
│   │   └── shared/
│   │       ├── components/              # layout, Three.js, UI
│   │       ├── features/group-portal/   # shared by Groups 1, 2, 4, 5
│   │       ├── data/ hooks/ lib/ services/ styles/ types/
│   └── public/assets/
└── backend/
    ├── src/
    │   ├── app.js                       # Express composition
    │   ├── server.js                    # process entry
    │   ├── lib/                         # config, copy, PostgreSQL client
    │   ├── middleware/
    │   └── modules/                     # 7 domains, each route/controller/service/repository
    └── tests/
        ├── unit/
        └── integration/
database/{init,migrations}/
docs/{guides,lessons,project,proposals,references,reports}/
scripts/{data,dev,media,test}/
```

Port ownership is explicit; shared code stays in `shared/`. JavaScript uses `.js`/`.jsx` and existing lowercase domain filenames. Do not introduce TypeScript, workspace packages, or a second backend without a separate approved architecture decision.

## 3b. Required lib/ and types/ files (all presets)

The following files are required in every project regardless of framework or preset:

```
lib/
  config.ts       <- ALL site constants — never hardcode values in components
  copy.ts         <- ALL user-facing strings — never write string literals in JSX
  gsap.ts         <- GSAP setup (required — see DESIGN.md)
  utils.ts        <- shared utilities

types/
  index.ts        <- global shared types (define before implementation)
  [feature].ts    <- per-feature types (one file per domain)

services/
  [feature].service.ts  <- data layer: fetch, transform, validate — no JSX
```

These are the 5-layer pattern files required by WORKFLOW.md Section 11 and DESIGN.md Section 9.

## 5. Naming conventions (all presets)

### Files and folders
| Type | Convention | Example |
|---|---|---|
| React component | PascalCase | `UserCard.tsx` |
| Hook | camelCase, `use` prefix | `useCurrentUser.ts` |
| Service / util | camelCase | `billing.service.ts` |
| Validation schema | camelCase, `.schema.ts` suffix | `user.schema.ts` |
| Route page | lowercase, Next.js convention | `page.tsx` inside `app/[route]/` |
| Route layout | lowercase | `layout.tsx` |
| Config file | kebab-case or camelCase (tooling-defined) | `tailwind.config.ts` |
| Test file | same name as target + `.test.ts` | `UserCard.test.tsx` |
| E2E spec | descriptive kebab-case | `checkout-flow.spec.ts` |
| HTML doc output | kebab-case with date prefix | `2025-01-auth-plan.html` |

### Barrel exports
Every component folder exposes an `index.ts` that re-exports all public symbols. Consumers import from the folder, not from individual files:
```typescript
// Good
import { Button, Input } from "@/components/ui";

// Bad
import { Button } from "@/components/ui/Button";
```

### Branches
| Branch | Purpose |
|---|---|
| `main` | Production — protected, no direct push |
| `develop` | Integration branch (Growth/Enterprise only) |
| `feat/[ticket]-short-description` | Feature work |
| `fix/[ticket]-short-description` | Bug fix |
| `chore/description` | Non-functional change (deps, config) |
| `docs/description` | Documentation only |

### Commit messages (Conventional Commits)
```
<type>(<scope>): <imperative summary, max 72 chars>

[optional body: why, not what]
[optional footer: BREAKING CHANGE, closes #issue]
```

Types: `feat` / `fix` / `chore` / `docs` / `style` / `refactor` / `test` / `perf` / `ci`

```
feat(auth): add refresh token rotation on every session
fix(billing): prevent double-charge on concurrent checkout
chore(deps): upgrade Prisma to 5.14
docs(context): update snapshot after auth migration
```

### API routes (Next.js App Router)
```
app/api/
├── [resource]/
│   ├── route.ts          # GET (list), POST (create)
│   └── [id]/
│       └── route.ts      # GET (single), PATCH (update), DELETE
```

Handler structure inside route.ts:
```typescript
// One exported function per HTTP method, named exactly
export async function GET(req: Request) { ... }
export async function POST(req: Request) { ... }
export async function PATCH(req: Request, { params }: { params: { id: string } }) { ... }
export async function DELETE(req: Request, { params }: { params: { id: string } }) { ... }
```

### Environment variables
```
DATABASE_URL              # Third-party service connections: SCREAMING_SNAKE_CASE
NEXT_PUBLIC_APP_URL       # Client-accessible: must have NEXT_PUBLIC_ prefix
AUTH_SECRET               # Secrets: no NEXT_PUBLIC_ prefix, never exposed to client
STRIPE_SECRET_KEY         # Provider prefix, then service noun, then role
RESEND_API_KEY
```

---

## 6. What does not belong in this file

- Actual code implementation — see individual feature files
- Compliance checklists — see CONTEXT.md (active) and .agent/archive/governance-reference.md (archive)
- Animation or style decisions — see DESIGN.md
- Work process — see WORKFLOW.md
