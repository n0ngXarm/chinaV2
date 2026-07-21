# Template: T3 Stack
Detection: `next.config.*` exists AND `src/server/api/` directory exists OR `trpc` in package.json

## Stack composition
- Next.js App Router + TypeScript
- tRPC (type-safe API layer — no REST routes)
- Prisma (database ORM)
- NextAuth.js (authentication)
- Tailwind CSS (design tokens from DESIGN.md)

## Required file layout

```
src/
  app/
    layout.tsx              <- root layout with TRPCReactProvider
    page.tsx
    globals.css             <- Tailwind base + CSS variables
    (auth)/
      login/page.tsx
      register/page.tsx
    (app)/
      layout.tsx            <- auth guard (uses NextAuth session)
      dashboard/page.tsx

  components/
    ui/
      Button.tsx            <- soft precision (quiet radius), accent-fill token
      Card.tsx
      Input.tsx
      index.ts
    layout/
      Navbar.tsx
      Footer.tsx
      PageWrapper.tsx       <- GSAP page transition

  server/
    api/
      routers/
        _app.ts             <- root router (merges all routers)
        [feature].ts        <- one router per domain feature
      root.ts               <- createTRPCRouter export
      trpc.ts               <- tRPC context + procedure builders

    auth.ts                 <- NextAuth config (server-only)
    db.ts                   <- Prisma client singleton (server-only)

  lib/
    gsap.ts
    utils.ts
    config.ts               <- ALL constants
    copy.ts                 <- ALL strings

  types/
    index.ts

  trpc/
    react.tsx               <- createTRPCReact client
    server.ts               <- server-side caller (for server components)

prisma/
  schema.prisma
  migrations/

public/
  .gitkeep
```

## Root config files
- `next.config.ts`
- `tailwind.config.ts`     <- same token config as nextjs-app
- `tsconfig.json`
- `.env.example`
- `.gitignore`

## Key T3 conventions

### tRPC router pattern
```typescript
// src/server/api/routers/project.ts
import { z } from 'zod'
import { createTRPCRouter, protectedProcedure, publicProcedure } from '../trpc'

export const projectRouter = createTRPCRouter({
  list: protectedProcedure
    .input(z.object({ limit: z.number().min(1).max(100).default(20) }))
    .query(async ({ ctx, input }) => {
      return ctx.db.project.findMany({
        where:   { userId: ctx.session.user.id },
        take:    input.limit,
        orderBy: { createdAt: 'desc' },
      })
    }),

  create: protectedProcedure
    .input(z.object({ title: z.string().min(1).max(100) }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.project.create({
        data: { title: input.title, userId: ctx.session.user.id }
      })
    }),
})
```

### Calling tRPC from client components
```typescript
'use client'
import { api } from '@/trpc/react'

export function ProjectList() {
  const { data, isLoading } = api.project.list.useQuery({ limit: 20 })
  if (isLoading) return <ProjectsSkeleton />
  return data?.map(p => <GridRow key={p.id} label={p.title} />)
}
```

### Calling tRPC from server components (no client bundle cost)
```typescript
import { api } from '@/trpc/server'

export default async function Page() {
  const projects = await api.project.list({ limit: 20 })
  return <ProjectList initialData={projects} />
}
```

## Scaffold rules
- Never use `pages/api/` — T3 uses tRPC, not REST
- `server/` directory is server-only: never import from client components
- After scaffold, update `.agent/CONTEXT.md` -> Current state snapshot
