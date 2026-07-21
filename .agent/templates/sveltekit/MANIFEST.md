# Template: SvelteKit
Detection: `svelte.config.*` exists

## Required file layout

Legend: **[T]** = physically provided in this template folder, `scaffold.sh` copies it verbatim.
**[A]** = not a template file — ScaffoldAgent/DevAgent authors it fresh, following this tree and DESIGN.md conventions, the first time it's needed.

```
src/
  app.html            [A] HTML template shell
  app.css             [A] Tailwind base + CSS variables
  app.d.ts            [A] ambient type declarations

  routes/
    +layout.svelte    [A] root layout: Navbar, Footer, PageWrapper
    +layout.ts        [A] root load function (if needed)
    +page.svelte      [A] home page
    +error.svelte     [A] custom error page
    (auth)/
      +layout.svelte
      login/+page.svelte
      register/+page.svelte
    (app)/
      +layout.svelte  <- auth guard
      dashboard/+page.svelte

  lib/
    components/
      ui/
        Button.svelte
        Input.svelte      [T]
        Card.svelte
        index.ts      <- re-exports
      layout/
        Navbar.svelte
        Footer.svelte
        PageWrapper.svelte  <- GSAP page transition (onMount + afterNavigate)
    gsap.ts           <- GSAP setup with browser guard
    utils.ts          <- cn() equivalent for Svelte class merging

  params/             <- route param matchers [add as needed]

static/
  .gitkeep

types/                <- global TypeScript types
```

## Root config files (create if missing)
- `svelte.config.js`
- `vite.config.ts`
- `tailwind.config.ts`  <- same token config as nextjs-app template
- `tsconfig.json`
- `.env.example`
- `.gitignore`

## Key SvelteKit conventions
- `$lib` alias maps to `src/lib/` — always use `$lib/` for imports, never relative paths across feature boundaries
- `+page.svelte` = route UI, `+page.ts` = client load, `+page.server.ts` = server load/actions
- GSAP init in `onMount()` only (browser-only lifecycle)
- `afterNavigate` hook for page transition animations (replaces usePathname in React)
- CSS scoped by default in `.svelte` files — global styles go in `app.css`

## Scaffold rules
- Check if project uses `adapter-auto`, `adapter-node`, or `adapter-static` before creating server routes
- Never create `+page.server.ts` in a project using `adapter-static` (no server)
- After scaffold, update `.agent/CONTEXT.md` -> Current state snapshot
