# Template: Astro
Detection: `astro.config.*` exists

## Required file layout

```
src/
  pages/
    index.astro           <- home page
    404.astro             <- custom 404
    [...slug].astro       <- catch-all [optional]
    api/                  <- Astro API endpoints [if SSR enabled]
      health.ts

  layouts/
    Base.astro            <- HTML shell: head, fonts, global CSS
    Page.astro            <- page wrapper with Navbar + Footer

  components/
    ui/
      Button.astro        <- soft precision (quiet radius), accent-fill token
      Card.astro          <- hairline border + soft shadow + quiet radius, eyebrow label (replaces old §XX marker)
      MetaRow.astro       <- · separated metadata
    layout/
      Navbar.astro
      Footer.astro

  content/                <- Astro content collections [if used]
    config.ts             <- collection schemas
    [collection]/
      *.md or *.mdx

  lib/
    gsap.ts               <- GSAP setup (client-only guard required)
    utils.ts
    config.ts             <- ALL constants
    copy.ts               <- ALL user-facing strings

  types/
    index.ts

  styles/
    global.css            <- Tailwind base + CSS variables

public/
  .gitkeep
```

## Root config files (create if missing)
- `astro.config.ts`
- `tailwind.config.ts`     <- same token config as nextjs-app template
- `tsconfig.json`
- `.env.example`
- `.gitignore`

## Key Astro conventions

- `.astro` files use frontmatter (`---`) for server-side logic — no React needed
- `client:load`, `client:idle`, `client:visible` directives for island hydration
- GSAP must be in a `<script>` tag or imported with `client:only="vanilla"` — never in frontmatter
- API endpoints use `.ts` files in `pages/api/` (SSR mode only — requires adapter)
- Content Collections use `src/content/` with a `config.ts` schema file
- Tailwind applied via `@astrojs/tailwind` integration

## GSAP in Astro

```astro
---
// No GSAP in frontmatter — server-side only here
---
<div id="hero-text">hello</div>

<script>
  // Client-side only
  import { gsap } from '../lib/gsap'
  gsap.from('#hero-text', { y: 24, opacity: 0, duration: 0.5, ease: 'power1.out' })
</script>
```

## Adapter selection by deployment target

| Target | Adapter |
|---|---|
| Vercel | `@astrojs/vercel/serverless` |
| Netlify | `@astrojs/netlify` |
| Node.js / Docker | `@astrojs/node` |
| Static only | No adapter (default) |

## Scaffold rules
- Check `output` in `astro.config.*` — `static` vs `server` changes what's possible
- Do not create `pages/api/` if output is `static`
- After scaffold, update `.agent/CONTEXT.md` -> Current state snapshot
