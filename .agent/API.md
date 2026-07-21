# API.md
*API contracts, conventions, and patterns. Read this before writing or calling any API route.*

---

## Active HuaYun Express contract

ไฟล์ส่วนนี้เป็นข้อกำหนดที่ใช้งานจริงของโปรเจกต์ ส่วนตัวอย่าง Next.js ด้านล่างเป็น reference ทั่วไปเท่านั้นและห้ามนำมาบังคับใช้กับ Express API นี้

- Process entry: `apps/backend/src/server.js`
- Express composition: `apps/backend/src/app.js`
- Domain routes: `apps/backend/src/modules/<domain>/<domain>.routes.js`
- Flow: route → controller → service → repository → `apps/backend/src/lib/db.js`
- Port: `5101`; PostgreSQL ใช้ service `db` พอร์ตภายใน `5432`
- Response contract เดิมต้องคงไว้: success คืน raw object/array ตาม endpoint; error คืน `{ "error": "..." }` ไม่มี global `{ ok, data }` envelope
- ทุก method ที่ `/api/progress` หรือ path ลูกคืน HTTP `410` พร้อม `{ "error": "Learner progress tracking is disabled" }`
- Quiz request validation อยู่ที่ `apps/backend/src/modules/quiz/quiz.validator.js`; ห้ามส่ง `is_correct` ให้ client
- Unknown route คืน HTTP `404`; unhandled error คืน HTTP `500` oversized JSON ปัจจุบันยังคืน `500` (nonblocking follow-up ไม่ใช่ส่วนของ structural refactor)

## Inactive generic reference: Next.js App Router

> ไม่ใช่ stack หรือ response contract ของ HuaYun China-v2 เก็บไว้เป็น reference สำหรับโปรเจกต์ Next.js อื่นเท่านั้น

```
app/api/
  [resource]/
    route.ts          <- GET (list), POST (create)
    [id]/
      route.ts        <- GET (single), PATCH (update), DELETE
```

### Handler convention

```typescript
// One named export per HTTP method — no default exports
export async function GET(req: Request) { ... }
export async function POST(req: Request) { ... }
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) { ... }
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) { ... }
```

---

## Request / Response conventions

### Always validate input with Zod

```typescript
import { z } from 'zod'
import { NextResponse } from 'next/server'

const CreateUserSchema = z.object({
  email:    z.string().email(),
  name:     z.string().min(1).max(100).optional(),
  password: z.string().min(8),
})

export async function POST(req: Request) {
  const body = await req.json()
  const result = CreateUserSchema.safeParse(body)

  if (!result.success) {
    return NextResponse.json(
      { ok: false, error: 'Invalid input', details: result.error.flatten() },
      { status: 400 }
    )
  }
  // result.data is fully typed
}
```

### Standard response envelope

All API responses use this shape — never return raw data:

```typescript
// Success
{ ok: true,  data: T }

// Error
{ ok: false, error: string, code?: string, details?: unknown }

// Paginated list
{
  ok:    true,
  data:  T[],
  meta:  { total: number; page: number; pages: number; limit: number }
}
```

### HTTP status codes

| Situation | Status |
|---|---|
| Success (with data) | 200 |
| Created | 201 |
| No content (delete) | 204 |
| Bad request / validation fail | 400 |
| Unauthenticated | 401 |
| Unauthorized (wrong role) | 403 |
| Not found | 404 |
| Conflict (duplicate) | 409 |
| Rate limited | 429 |
| Server error | 500 |

---

## Authentication

Every protected route must verify the session before touching any data:

```typescript
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthenticated' }, { status: 401 })
  }
  // session.user is available and typed
}
```

---

## Error handling pattern

Every route handler wraps its logic in try/catch — no unhandled promise rejections:

```typescript
export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ ok: false, error: 'Unauthenticated' }, { status: 401 })

    const data = await getItems()
    return NextResponse.json({ ok: true, data })

  } catch (error) {
    console.error('[GET /api/items]', error)
    // Never expose error details to client
    return NextResponse.json({ ok: false, error: 'Internal server error' }, { status: 500 })
  }
}
```

---

## Rate limiting

Auth endpoints must have rate limiting — see `lib/config.ts` for limits:

```typescript
import { rateLimit } from '@/lib/rate-limit'
import { config } from '@/lib/config'

export async function POST(req: Request) {
  const limited = await rateLimit(req, config.rateLimit.auth)
  if (limited) {
    return NextResponse.json({ ok: false, error: 'Too many requests' }, { status: 429 })
  }
  // proceed
}
```

---

## External API calls (from server)

Never call external APIs directly from components or route handlers — wrap in a service:

```typescript
// services/github.service.ts
export async function getRepository(repo: string) {
  const res = await fetch(`https://api.github.com/repos/${repo}`, {
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
    next: { revalidate: 3600 },   // Next.js cache: 1 hour
  })

  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`)
  return res.json()
}
```

---

## API route inventory

*HuaYun China-v2 Express Backend API inventory (ประกอบใน `apps/backend/src/app.js` จาก routers ใต้ `apps/backend/src/modules/`; รันผ่าน `server.js` บนพอร์ต 5101).*

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/health` | None | Service & Database health check |
| GET | `/api/books` | None | List HSK books (HSK1, HSK2, HSK3) |
| GET | `/api/groups` | None | List 5 project groups with members and lesson counts |
| GET | `/api/groups/:groupId` | None | Get specific group details with assigned lessons |
| GET | `/api/dashboard` | None | Central Hub overview (groups, stats, summary) |
| GET | `/api/tasks` | None | List tasks across all groups |
| GET | `/api/lessons` | None | List lessons with filter options (book_id, group_id) |
| GET | `/api/lessons/hsk/:level` | None | List lessons for one HSK level |
| GET | `/api/lessons/:lessonId` | None | Get lesson details, vocabulary, grammar, dialogue |
| GET | `/api/lessons/:lessonId/vocabulary` | None | Get vocabulary items for a lesson |
| GET | `/api/lessons/:lessonId/grammar` | None | Get grammar points for a lesson |
| GET | `/api/lessons/:lessonId/dialogues` | None | Get dialogues for a lesson |
| GET | `/api/lessons/:lessonId/quiz` | None | Get quiz questions & options for a lesson |
| POST | `/api/quiz/submit` | None | Submit quiz answers and record student score |
| ALL | `/api/progress` and `/api/progress/*` | None | Disabled contract: always HTTP 410 |


---

## Generic route guidance (inactive for current Express contracts unless adopted by ADR)

- Return raw error messages or stack traces to the client
- Skip input validation (Zod or equivalent required)
- Access the database directly in the route handler (use services/)
- Assume the request body is valid without parsing
- Omit authentication checks on protected routes
- Use `any` type for request body or response data
