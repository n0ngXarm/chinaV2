# Template: Remix
Detection: `remix.config.*` OR `vite.config.*` with `@remix-run` in package.json

## Required file layout

Legend: **[T]** = physically provided in this template folder, `scaffold.sh` copies it verbatim.
**[A]** = not a template file — ScaffoldAgent/DevAgent authors it fresh, following this tree and DESIGN.md conventions, the first time it's needed.

```
app/
  root.tsx            [A] document shell: <html>, <head>, <body>, ScrollRestoration, Scripts
  entry.client.tsx    [A] client hydration entry
  entry.server.tsx    [A] server render entry
  globals.css         [A] Tailwind base + CSS variables

  routes/
    _index.tsx        [A] home route (/)
    _auth.tsx         <- auth layout route (pathless)
    _auth.login.tsx   <- /login
    _auth.register.tsx <- /register
    _app.tsx          <- protected layout route (pathless)
    _app.dashboard.tsx <- /dashboard

  components/
    ui/
      Button.tsx
      Input.tsx
      Card.tsx
      index.ts
    layout/
      Navbar.tsx
      Footer.tsx
      PageWrapper.tsx

  lib/
    gsap.ts           <- GSAP setup (client-only guard required)
    utils.ts
    db.server.ts      <- DB client (server-only — never imported in client code)
    session.server.ts <- session/cookie helpers

  types/
    index.ts

public/
  .gitkeep
```

## Root config files (create if missing)
- `vite.config.ts`
- `tailwind.config.ts`  <- same token config as nextjs-app template
- `tsconfig.json`
- `.env.example`
- `.gitignore`

## Key Remix conventions
- File-based routing with dot notation: `_app.dashboard.tsx` = `/dashboard` inside `_app` layout
- `*.server.ts` files are server-only — never bundle into client
- `loader` / `action` exports replace API routes
- GSAP must check `typeof window !== "undefined"` before importing (SSR guard)
- No React Query by default — use Remix `loader` + `useLoaderData` for data fetching

## Scaffold rules
- Detect v1 (remix.config.js) vs v2 (vite.config.ts) before creating route files — naming convention differs
- Do not create `entry.client.tsx` / `entry.server.tsx` if project hasn't ejected them yet
- After scaffold, update `.agent/CONTEXT.md` -> Current state snapshot
