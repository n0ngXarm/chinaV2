# Template: Vite + React
Detection: `vite.config.*` exists AND `react` in package.json (no framework-specific config)

## Required file layout

```
src/
  main.tsx            <- React root: createRoot + BrowserRouter
  App.tsx             <- router + layout shell
  index.css           <- Tailwind base + CSS variables

  pages/
    Home.tsx          <- / route
    NotFound.tsx      <- catch-all 404

  components/
    ui/
      Button.tsx      <- same as nextjs-app template
      Input.tsx
      Card.tsx
      index.ts
    layout/
      Navbar.tsx
      Footer.tsx
      PageWrapper.tsx <- GSAP page transition (useLocation hook)

  lib/
    gsap.ts           <- GSAP setup
    utils.ts
    queryClient.ts    <- TanStack Query client setup [if used]

  hooks/              <- custom hooks
  types/
    index.ts

  services/           <- API call functions [add per feature]

public/
  .gitkeep
```

## Root config files (create if missing)
- `vite.config.ts`
- `tailwind.config.ts`  <- same token config as nextjs-app template
- `tsconfig.json`
- `tsconfig.node.json`
- `.env.example`        <- Vite uses VITE_ prefix, not NEXT_PUBLIC_
- `.gitignore`

## Key Vite + React conventions
- No file-based routing — use React Router v6 (`createBrowserRouter`)
- Environment variables must use `VITE_` prefix to be exposed to client
- `import.meta.env.VITE_*` instead of `process.env.NEXT_PUBLIC_*`
- No built-in API routes — use a separate Express/Hono server or external API
- GSAP initializes normally (no SSR concerns)

## Path aliases (add to vite.config.ts)
```typescript
resolve: {
  alias: { "@": path.resolve(__dirname, "./src") }
}
```

## Scaffold rules
- Check if React Router is already installed before creating router setup
- Do not create `pages/` if project uses a different routing library (TanStack Router, etc.)
- After scaffold, update `.agent/CONTEXT.md` -> Current state snapshot
