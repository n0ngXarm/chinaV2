# Template: Express / Hono (API-only backend)
Detection: `express` OR `hono` in package.json AND no frontend framework config

## Framework variants
- **Express** — `express` in deps, likely `src/app.ts` or `src/index.ts`
- **Hono** — `hono` in deps, works on Node.js / Cloudflare Workers / Bun / Deno

## Required file layout

```
src/
  index.ts                  <- server entry: create app, register middleware, start

  routes/
    index.ts                <- register all routers on the app
    [feature].routes.ts     <- route definitions (thin — delegates to controller)

  controllers/
    [feature].controller.ts <- request parsing, response sending
                               calls service, never touches DB directly

  services/
    [feature].service.ts    <- business logic, DB queries, external calls
                               no HTTP objects (Request/Response) here

  middleware/
    auth.ts                 <- JWT verification / session check
    rateLimit.ts            <- rate limiting
    validate.ts             <- Zod body/query/param validation factory
    errorHandler.ts         <- global error handler (must be last middleware)
    requestLogger.ts        <- structured request logging

  lib/
    db.ts                   <- Prisma or Drizzle client singleton
    config.ts               <- ALL constants (port, limits, timeouts)
    copy.ts                 <- error messages and response strings
    logger.ts               <- structured logger (pino recommended)
    jwt.ts                  <- token generation and verification

  types/
    index.ts                <- shared types: ApiResult, PaginatedResult, User

  validations/
    [feature].schema.ts     <- Zod schemas (input validation only)

tests/
  unit/
    services/
  integration/
    routes/

prisma/                     <- [if using Prisma]
  schema.prisma
  migrations/
```

## Root config files
- `tsconfig.json`
- `.env.example`
- `.gitignore`
- `package.json`            <- scripts: dev, build, start, test, lint

## Key conventions

### Route → Controller → Service (never skip layers)
```typescript
// routes/project.routes.ts — thin: register and delegate
import { Router } from 'express'  // or Hono equivalent
import { validate } from '../middleware/validate'
import { requireAuth } from '../middleware/auth'
import { CreateProjectSchema } from '../validations/project.schema'
import * as controller from '../controllers/project.controller'

const router = Router()
router.get('/',    requireAuth, controller.list)
router.post('/',   requireAuth, validate(CreateProjectSchema), controller.create)
router.get('/:id', requireAuth, controller.getById)
export default router
```

```typescript
// controllers/project.controller.ts — parse request, call service, send response
import type { Request, Response, NextFunction } from 'express'
import * as projectService from '../services/project.service'
import { copy } from '../lib/copy'

export async function list(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await projectService.getProjects({
      userId: req.user!.id,
      page:   Number(req.query.page) || 1,
      limit:  Number(req.query.limit) || 20,
    })
    res.json({ ok: true, data: result.items, meta: result.meta })
  } catch (err) {
    next(err)
  }
}
```

### Standard response envelope (matches API.md)
```typescript
// Success
res.json({ ok: true, data: T })
res.status(201).json({ ok: true, data: T })

// Error (handled in errorHandler.ts)
res.status(400).json({ ok: false, error: 'Invalid input', details: {} })
res.status(401).json({ ok: false, error: 'Unauthenticated' })
res.status(500).json({ ok: false, error: 'Internal server error' })
// Never expose stack traces in production
```

### Hono variant (Cloudflare Workers / Bun)
```typescript
// src/index.ts
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import projectRoutes from './routes/project.routes'

const app = new Hono()
app.use('*', cors())
app.use('*', logger())
app.route('/api/projects', projectRoutes)
export default app
```

## Scaffold rules
- Controllers must not import from `prisma` or DB directly
- Services must not import from `express` or `hono`
- Validation middleware runs before controller in every route
- `errorHandler.ts` must be registered last: `app.use(errorHandler)`
- After scaffold, update `.agent/CONTEXT.md` -> Current state snapshot
