# ADR: Group 3 canonical routes and lesson-first files

- Status: Accepted and implemented in source
- Date: 2026-08-11
- Scope: Group 3 frontend (port 8104)
- Deployment: Pending separate owner approval

## Context

Group 3 had singular lesson URLs, query-based scene identity, games without durable deep links, a flat lesson/module tree, a 5,449-line stylesheet, and media names disconnected from their lesson/scene ownership. The surface contains 48 lessons, 144 scenes, four games, 288 responsive scene images, and 868 dialogue lines.

## Decision

1. Use plural resource routes as the canonical public contract:
   `/home/hskN/lessons/lesson-NN/{overview|contents|vocabulary|scenes/scene-NN|games[/game-slug]}/`.
2. Parse legacy singular/query URLs, preserve gateway mount, theme, and hash, then canonicalize with history replacement.
3. Organize source feature-first (`app`, `routing`, `features`, `services`, `shared`, `styles`) and learning content lesson-first (`content/lessons/hskN/lesson-NN`).
4. Store real media lesson-first under `assets/group3/lessons/hskN/lesson-NN/{scenes|audio}`. Keep shared and game media in explicit shared/game namespaces.
5. Keep relative symlink aliases for legacy media paths for a 30-day CDN grace period after production deployment. Alias removal is a separate Release B decision.
6. Keep route builders and media helpers as the only runtime path constructors; generators write canonical paths directly.

## Consequences

- Every lesson, scene, game, image, and voice line has a predictable durable address.
- Browser refresh, Back/Forward, direct port, subdomain, and `/group3` gateway navigation share one route contract.
- Old bundles continue resolving media during the CDN transition.
- Git records both canonical files and compatibility symlinks, increasing Release A file count; Release B removes aliases only after production evidence confirms the grace period is complete.
- Filesystems or packaging pipelines used for deployment must preserve relative symlinks. The production build gate verifies both canonical and legacy HTTP responses.

## Verification record

- Commits: `96e75c6`, `967e94b`, `6e4b982`, `063bdde`.
- Routes: all 48 lessons expose overview, contents, vocabulary, three scenes, game hub, and four game routes.
- Media: 1,156 canonical lesson files; 1,171 relative aliases; zero broken aliases; manifest covers 868 dialogue lines.
- Tests: targeted Group 3 media/game/audio 3/3; frontend 95/95.
- Build: Vite production build passed with 338 modules; existing unrelated Group 1 font/CSS/chunk warnings remain.
- Preview: canonical and legacy scene image, dialogue audio, and game cover returned HTTP 200 with identical byte sizes.

## Exclusions

No Group 1/shared infrastructure/database changes, no lesson text or visual redesign, no pinyin draft, no raw game JPGs, and no production deployment are part of this decision.
