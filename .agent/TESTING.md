# TESTING.md
*Testing strategy, patterns, and conventions. Read this before writing or running any test.*

---

## Active HuaYun test matrix

| Surface | Command / check | Current verified baseline |
|---|---|---|
| Backend unit + integration | `cd apps/backend && npm test` | Node built-in `node:test`; 23/23 PASS in Phase 4 |
| Central frontend | `cd apps/frontend && npm run build` | build mode 0 |
| Group 1 | `cd apps/frontend && VITE_GROUP_ID=1 npm run build` | port 8102 surface |
| Group 2 | `cd apps/frontend && VITE_GROUP_ID=2 npm run build` | port 8103 surface |
| Group 3 | `cd apps/frontend && VITE_GROUP_ID=3 npm run build` | port 8104 story surface |
| Group 4 | `cd apps/frontend && VITE_GROUP_ID=4 npm run build` | port 8105 surface |
| Group 5 | `cd apps/frontend && VITE_GROUP_ID=5 npm run build` | port 8106 surface |
| Compose validation | `docker compose config` | service/port contract check |
| Full-stack smoke | `node scripts/test/smoke-test.mjs` | health, books, groups, lessons, stateless quiz, progress 410, roots 8101-8106 |

Backend testsอยู่ใน `apps/backend/tests/unit/` และ `apps/backend/tests/integration/` Browser verification ที่ใช้ระหว่าง refactor ครอบคลุม Central routes, direct generic `/home/hsk1/` routes บน 8102/8103/8105/8106 (expected lesson counts, runtime/console errors 0) และ HTTP checks สำหรับ Group 3 manifest/representative MP3

Final gate ต้องรัน backend tests, frontend ทั้ง 6 modes, compose validation, rebuild containers, smoke และ browser/asset checks หลัง documentation/compatibility cleanup

## Generic testing reference (not the active HuaYun toolchain)

เนื้อหาด้านล่างเป็นแนวทางข้าม framework เท่านั้น HuaYun ไม่ได้ติดตั้ง Vitest, Testing Library, Playwright หรือ MSW ในปัจจุบัน

### Testing tier by preset

Check `CONTEXT.md` -> `setup_preset_used` to confirm which tier applies.

| Preset | Unit | Integration | E2E | Coverage target |
|---|---|---|---|---|
| Solo / Prototype | critical paths only | no | no | none enforced |
| Indie SaaS | all services | API routes | auth + checkout | >= 70% critical paths |
| Growth Startup | all services | all API routes | all critical flows | >= 85% critical, >= 75% overall |
| Enterprise | all code | all routes | every user flow | >= 90% + mutation testing |

---

### Example stacks

| Tool | Purpose |
|---|---|
| Vitest | unit + integration (Next.js, Vite, Nuxt, SvelteKit) |
| Jest | unit + integration (if project uses Jest) |
| Testing Library | component rendering and interaction |
| Playwright | E2E browser automation |
| MSW | API mocking for integration tests |

---

### Generic file placement

```
tests/
  unit/
    services/           <- service layer tests
    utils/              <- utility function tests
    hooks/              <- custom hook tests
  integration/
    api/                <- API route tests
  e2e/
    fixtures/           <- shared test data
    pages/              <- Page Object Models
    specs/              <- test specs

components/[Feature]/
  [Feature].test.tsx    <- co-located component tests
```

---

### Generic test structure conventions

```typescript
describe('[unit under test]', () => {
  // Setup shared state
  beforeEach(() => { ... })
  afterEach(() => { ... })

  describe('[scenario or method]', () => {
    it('[expected behavior — present tense]', async () => {
      // Arrange
      // Act
      // Assert
    })
  })
})
```

### Required cases per function

Every function must cover at minimum:
- Happy path (valid input, expected output)
- Invalid input (wrong type, missing required field)
- Edge cases (empty string, zero, null, boundary values)
- Error state (thrown error, rejected promise)

---

### Example service-layer tests

```typescript
// tests/unit/services/auth.service.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { hashPassword, verifyPassword } from '@/services/auth.service'

describe('auth.service', () => {
  describe('hashPassword', () => {
    it('returns a bcrypt hash', async () => {
      const hash = await hashPassword('secret')
      expect(hash).toMatch(/^\$2[aby]\$/)
    })

    it('throws on empty string', async () => {
      await expect(hashPassword('')).rejects.toThrow()
    })
  })

  describe('verifyPassword', () => {
    it('returns true for correct password', async () => {
      const hash = await hashPassword('secret')
      expect(await verifyPassword('secret', hash)).toBe(true)
    })

    it('returns false for wrong password', async () => {
      const hash = await hashPassword('secret')
      expect(await verifyPassword('wrong', hash)).toBe(false)
    })
  })
})
```

---

### Example API route tests

```typescript
// tests/integration/api/users.test.ts
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { createServer } from '@/lib/test-server'

describe('GET /api/users', () => {
  it('returns 200 with user list for authenticated request', async () => {
    const res = await fetch('/api/users', {
      headers: { Authorization: 'Bearer test-token' }
    })
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(Array.isArray(data.items)).toBe(true)
  })

  it('returns 401 for unauthenticated request', async () => {
    const res = await fetch('/api/users')
    expect(res.status).toBe(401)
  })
})
```

---

### Example component tests

```typescript
// components/ui/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from './Button'

describe('Button', () => {
  it('renders children', () => {
    render(<Button>click me</Button>)
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    const handler = vi.fn()
    render(<Button onClick={handler}>click</Button>)
    fireEvent.click(screen.getByRole('button'))
    expect(handler).toHaveBeenCalledOnce()
  })

  it('is disabled when disabled prop is set', () => {
    render(<Button disabled>click</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
```

---

### Example E2E tests (Playwright)

```typescript
// tests/e2e/specs/auth-flow.spec.ts
import { test, expect } from '@playwright/test'

test.describe('authentication flow', () => {
  test('user can register, login, and access dashboard', async ({ page }) => {
    // Register
    await page.goto('/register')
    await page.fill('[name="email"]', 'test@example.com')
    await page.fill('[name="password"]', 'Password123!')
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/dashboard')

    // Logout and login
    await page.click('[data-testid="logout"]')
    await page.goto('/login')
    await page.fill('[name="email"]', 'test@example.com')
    await page.fill('[name="password"]', 'Password123!')
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/dashboard')
  })

  test('redirects unauthenticated users to login', async ({ page }) => {
    await page.goto('/dashboard')
    await expect(page).toHaveURL('/login')
  })
})
```

---

### Generic quality-gate commands

```bash
# Unit + integration
npx vitest run

# With coverage
npx vitest run --coverage

# Watch mode (development)
npx vitest

# E2E
npx playwright test

# E2E with UI
npx playwright test --ui
```

---

## What TestAgent must never do

- Skip edge cases because "the happy path passes"
- Write tests that only verify the implementation (test behavior, not code)
- Use `any` type in test files
- Mock what can be tested directly
- Leave TODO test stubs without a TASKS.md entry
