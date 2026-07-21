# ARCHITECTURE.md
*Architectural Decision Records (ADRs). Agent adds an entry whenever a structural decision is made.*

## Template
```
### ADR-[NNN]: [Title]
- Date: [YYYY-MM-DD]
- Status: Proposed / Accepted / Deprecated
- Context: [why this decision was needed]
- Decision: [what was decided]
- Consequences: [trade-offs and implications]
```

## Project surface patterns

These patterns define the scope and file structure conventions for different project types.
When starting a new project, pick the pattern that matches the surface. Document the choice
as an ADR below. Agents must read the active pattern before scaffolding any files.

---

### Pattern A — Full-stack (frontend + backend)

Default pattern. Applies to Next.js App Router, Nuxt, Remix, SvelteKit, T3, Vite+React+Express.

```
Surface:   Browser UI + API/server logic in one codebase or monorepo
Template:  .agent/templates/[framework]/MANIFEST.md (e.g. nextjs-app)
Design:    DESIGN.md fully applies — token system, GSAP, component patterns
Testing:   Unit (services) + Component (UI) + Integration (API routes) + E2E (critical flows)
```

Agent rules:
- DESIGN.md Section 8 applies in full — run design research protocol before any new UI
- All 5 architecture layers apply: types → service → component → query → page
- E2E tests must cover at least 2 critical user flows before first production deploy

---

### Pattern B — Backend-only / API-only

Applies to: Express, Hono, Fastify, NestJS, Django, Laravel, Rails, standalone API services.

```
Surface:   HTTP API or background service — no browser-rendered UI
Template:  .agent/templates/express-hono/MANIFEST.md (or django / laravel / rails)
Design:    DESIGN.md does NOT apply — skip Section 1–10 entirely
Testing:   Unit (business logic) + Integration (HTTP endpoints) + Contract (if consumed by other services)
```

File layout for backend-only projects:

```
src/
  routes/           <- HTTP route handlers (thin — delegate to services)
  services/         <- business logic (no framework imports)
  middleware/        <- auth, rate limit, error handler, request logging
  validators/       <- input validation schemas (Zod / Joi / class-validator)
  types/            <- TypeScript interfaces and DTOs
  lib/
    db.ts           <- database client singleton
    logger.ts       <- structured logger (pino / winston)
    config.ts       <- typed env config (never import process.env outside this file)

tests/
  unit/             <- services in isolation (mock DB)
  integration/      <- real HTTP calls against test DB
  contracts/        <- Pact or similar if this API is consumed by other services

.env.example        <- all required env vars with placeholder values
```

Architecture layers for backend-only:

```
Request -> Route handler (validate input, call service, return response)
        -> Service       (business logic, no framework coupling)
        -> Repository    (DB queries — never raw SQL unless via ORM)
        -> Database
```

Hard constraints for backend-only projects:
- Route handlers must not contain business logic — delegate to services
- Services must not import framework modules (no `express`, `fastify`, `Request`, `Response`)
- `process.env` must not be imported outside `lib/config.ts`
- Every route must have input validation before reaching the service layer
- No direct DB calls in route handlers — use the service → repository chain
- Error handler middleware must catch and format all unhandled errors before they reach the client
- DESIGN.md token system and GSAP rules are irrelevant — do not reference them

Quality gates for backend-only:
| Gate | Command | Blocks merge |
|---|---|---|
| Typecheck | `tsc --noEmit` | Yes |
| Lint | `eslint` | Yes |
| Unit tests | `vitest` or `pytest` | Yes |
| Integration tests | `vitest --project=integration` | Yes |
| Build | framework-specific | Yes — non-negotiable |
| Security audit | `npm audit` / `pip-audit` | Yes (critical/high) |

Agent rules for backend-only:
- Skip DESIGN.md entirely — there is no UI surface
- DesignAgent is not activated for backend-only projects
- ScaffoldAgent uses the backend file layout above, not the frontend template
- TestAgent must achieve ≥ 80% line coverage on services/ before first production deploy
- ReviewAgent focuses on: input validation completeness, error handling, auth middleware, SQL injection, secrets management

---

### Pattern C — Mobile (React Native / Expo)

Applies to React Native + Expo projects targeting iOS and/or Android.

```
Surface:   Native mobile UI — no web browser rendering
Template:  No dedicated template yet — scaffold manually using Pattern C rules
Design:    DESIGN.md color tokens and typography scale apply; GSAP does NOT apply
           Use React Native Reanimated for animation instead
Testing:   Unit (services/hooks) + Component (React Native Testing Library) + E2E (Detox / Maestro)
```

File layout for mobile:

```
app/                <- Expo Router screens (or src/screens/ for bare RN)
  (tabs)/
  (auth)/
components/
  ui/               <- primitive components: Button, Input, Card, Text
  layout/           <- Screen, SafeAreaWrapper, KeyboardAvoidingWrapper
services/           <- business logic (no React Native imports)
hooks/              <- custom hooks
lib/
  config.ts         <- typed env (use expo-constants or react-native-config)
  storage.ts        <- AsyncStorage or MMKV wrapper
types/
```

Hard constraints for mobile:
- GSAP must not be used — use React Native Reanimated 3 only
- All animation must respect `useReduceMotion()` — never play animation when reduce motion is enabled
- DESIGN.md color tokens apply — import them into a `theme.ts` file, not raw hex values
- DESIGN.md GSAP section (Section 4) does not apply — substitute Reanimated patterns
- Every screen must handle the safe area (top notch + bottom home indicator)
- Keyboard avoiding behavior must be implemented for any screen with text inputs

Agent rules for mobile:
- DesignAgent applies the color/typography tokens from DESIGN.md but ignores Section 4 (GSAP)
- DevAgent must not introduce web-only APIs (window, document, localStorage)
- TestAgent uses React Native Testing Library for components and Detox/Maestro for E2E

---

### Choosing a pattern — decision guide

```
Has a browser-rendered UI?
  yes -> Pattern A (Full-stack)
  no  ->
    Has a mobile app UI?
      yes -> Pattern C (Mobile)
      no  -> Pattern B (Backend-only / API)
```

If a project spans multiple surfaces (e.g., a mobile app + a backend API), treat each surface
as a separate module with its own pattern. Document the split as an ADR.

---

## Decisions
| # | Title | Date | Status |
|---|---|---|---|
| ADR-001 | Port-owned frontend surfaces with shared layers and a modular backend | 2026-07-21 | Accepted |

### ADR-001: Port-owned frontend surfaces with shared layers and a modular backend
- **Date:** 2026-07-21
- **Status:** Accepted
- **Context:** One Vite source tree produces six Docker frontend builds. The former root-level hub/group applications and monolithic Express routes obscured ownership, duplicated structure, and made changes difficult to verify by port.
- **Decision:** Keep one frontend package and map build mode 0-5 through `apps/frontend/src/app/surface-registry.js` to port-owned surfaces: Central 8101 and Groups 1-5 on 8102-8106. Put reusable UI, Three.js, hooks, services, styles, and the generic Group 1/2/4/5 portal in `apps/frontend/src/shared/`; keep Group 3's story implementation within its 8104 surface. Keep one Express backend on 5101, with `app.js` separate from `server.js` and each of seven domains split into route, controller, service, and repository layers. All domains share one PostgreSQL 16 database on the internal Docker network at 5432.
- **Consequences:** Ports, `VITE_GROUP_ID`, API response contracts, progress HTTP 410 behavior, SQL/schema, asset URLs, and database volume remain unchanged. Port ownership and import boundaries are explicit, while generic group code remains shared instead of copied. Each frontend mode and the single backend require coordinated verification. Central legacy units remain retained but disconnected until a product decision authorizes their removal.
