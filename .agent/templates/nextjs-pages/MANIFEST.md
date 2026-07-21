# Template: Next.js — Pages Router
Detection: `pages/` directory exists AND `next.config.*` exists

## Required file layout

```
pages/
  _app.tsx            <- global wrapper: fonts, providers, GSAP PageWrapper
  _document.tsx       <- HTML shell
  index.tsx           <- home page stub
  404.tsx             <- custom 404
  500.tsx             <- custom 500
  api/
    health.ts         <- health check endpoint stub

components/
  ui/
    Button.tsx        <- same as nextjs-app template
    Input.tsx
    Card.tsx
    index.ts
  layout/
    Navbar.tsx
    Footer.tsx
    PageWrapper.tsx

lib/
  gsap.ts             <- same as nextjs-app template
  utils.ts
  db.ts               <- [if DB in stack]
  auth.ts             <- [if Auth in stack]

hooks/
types/
  index.ts

public/
  .gitkeep
```

## Root config files (create if missing)
- `tailwind.config.ts`   <- same token config as nextjs-app template
- `next.config.ts`
- `tsconfig.json`
- `.env.example`
- `.gitignore`

## Key difference from App Router
- `pages/_app.tsx` replaces `app/layout.tsx` as root wrapper
- No `loading.tsx` / `error.tsx` conventions — use React error boundaries manually
- API routes live in `pages/api/` not `app/api/`
- No Server Components — everything is client-rendered unless using getServerSideProps/getStaticProps

## Scaffold rules
- Never overwrite existing `_app.tsx` or `_document.tsx` that has been customized
- Check for existing pages before creating stubs
- After scaffold, update `.agent/CONTEXT.md` -> Current state snapshot
