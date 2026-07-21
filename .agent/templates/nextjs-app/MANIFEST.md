# Template: Next.js — App Router
Detection: `next.config.*` exists AND (`app/` directory exists OR no `pages/` directory)

## Required file layout

Legend: **[T]** = physically provided in this template folder, `scaffold.sh` copies it verbatim.
**[A]** = not a template file — ScaffoldAgent/DevAgent authors it fresh, following this tree and DESIGN.md conventions, the first time it's needed.

```
app/
  layout.tsx          [T] root layout: fonts, providers, PageWrapper
  page.tsx            [A] home page stub
  globals.css         [T] Tailwind base + CSS variables
  loading.tsx         [A] global loading UI
  error.tsx           [A] global error boundary (must be client component)
  not-found.tsx       [A] 404 page
  (auth)/
    layout.tsx
    login/page.tsx
    register/page.tsx
  (app)/
    layout.tsx        <- auth guard lives here
    dashboard/page.tsx

components/
  ui/
    Button.tsx          [T]
    Input.tsx           [T]
    Card.tsx            [T]
    index.ts          <- barrel export
  layout/
    Navbar.tsx
    Footer.tsx
    PageWrapper.tsx     [T] GSAP page transition wrapper
    index.ts

lib/
  gsap.ts             [T] GSAP plugin registration (required — see DESIGN.md)
  utils.ts            [T] cn() + shared helpers
  db.ts               <- Prisma singleton [add if DB in stack]
  auth.ts             <- NextAuth config [add if Auth in stack]
  validations/        <- Zod schemas [add per feature]

hooks/                <- custom React hooks [add as needed]

types/
  index.ts            <- global TypeScript types

public/
  .gitkeep

services/             <- business logic, no framework deps [add per feature]
```

## Root config files (create if missing)
- `tailwind.config.ts`
- `next.config.ts`
- `tsconfig.json`
- `.env.example`
- `.gitignore`

## Scaffold rules
- Never overwrite a file that already has content beyond the stub
- If a folder exists but is missing files, add only the missing ones
- After scaffold, update `.agent/CONTEXT.md` -> Current state snapshot
- Confirm scaffold completion in chat before starting feature work
