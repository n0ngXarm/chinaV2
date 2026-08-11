# TASKS.md
*Shared task board for HuaYun China-v2 agents and team members.*

---

## Completed hotfix: Group 3 Arcade canonical game routes
Initiated: 2026-08-11
Status: Completed — production deployed and verified

Scope: แก้หน้า Group 3 Arcade ที่ปุ่มเกมส่ง internal IDs (`blitz/frenzy/sprint/dash`) แต่ canonical router และ direct URLs ใช้ `vocab-blitz/card-frenzy/sound-sprint/pinyin-dash` ทำให้คลิกแล้วอยู่ Hub และ direct game route เกิด React error #130

| Step | Owner | Task | Status | Output |
|---|---|---|---|---|
| 1 | Orchestrator | Reproduce production Hub/direct-route failure and identify the slug mismatch | done | Firecrawl rendered Hub แต่ direct scrape failed; Chromium captured React error #130; source audit confirmed button and component map used internal IDs against canonical slugs |
| 2 | Orchestrator | Add canonical slugs, align Hub navigation/component resolver and add regression coverage | done | Commit `e1d7ec7`; unknown active slug safely falls back to Hub; targeted 2/2, frontend 99/99 and isolated 339-module build passed |
| 3 | Orchestrator | Playtest and deploy only Group 3 | done | Local CDP clicked, started and exited all four games with theme preserved, exceptions/network failures 0. Production image `sha256:12469cd71674...` is healthy with restart 0; public Firecrawl click reached the game intro, Chromium direct route passed, full-stack smoke passed and Nginx errors were empty. Rollback: `china-v2-group3-frontend:rollback-pre-game-route-20260811` → `sha256:69dcc2f154df...` |

Hard exclusions preserved: no Group 2 dirty work, visual/gameplay rule change, shared routing/infrastructure, database or persistent-state mutation.

---

## Proposed plan: Group 3 One Character, One Voice
Initiated: 2026-08-11
Status: Completed — production deployed and verified

Scope: เปลี่ยน dialogue audio ทั้ง 48 lessons จาก 29 profiles ที่แชร์เสียงจริงเพียง 6 แบบ ให้เหลือ 28 canonical character identities และ 28 engineered personas จาก 6 native Mandarin base voices; regenerate canonical MP3 ครบ 868 บรรทัดโดยคุม loudness เท่ากัน

| Step | Owner | Task | Status | Output |
|---|---|---|---|---|
| 1 | Orchestrator | Audit speaker/profile/manifest identity across 48 lessons | done | 868 lines, 29 profiles, 25 visible labels, 6 underlying TTS voices; `王一飞` duplicated across two profiles and one `白家月、安妮` mixed-speaker line found |
| 2 | Owner | Review one-character-one-voice proposal | done | Owner approved with `yes` on 2026-08-11; `docs/proposals/2026-08-11-group-3-one-character-one-voice.html` |
| 3 | Owner + Orchestrator | Approve revised 28-persona design and add canonical casting registry | done | Owner approved `28 personas`; registry has 28 unique base/pitch/tempo signatures from six native Mandarin voices, with `teacherWang` absorbing legacy `yifei` |
| 4 | Orchestrator | Normalize identity references and regenerate all 868 canonical MP3 assets atomically | done | 868/868 MP3 regenerated through staging/backup promotion; mixed `白家月、安妮` line combines Bai and Annie personas; target loudness -23 LUFS |
| 5 | Orchestrator | Run identity/audio/manifest, loudness, tests/build and browser gates | done | Commit `c91f5a5`; checksums 868/868; codec mono MP3 24 kHz 868/868; 28 sampled personas -23.6…-21.6 LUFS, peak max -1.8 dBFS; targeted 3/3, frontend 99/99, Group 3 build 339 modules, static HTTP 30/30 |
| 6 | Owner + InfraAgent | Approve production upload separately, deploy Group 3 only and verify public delivery | done | Owner explicitly instructed production upload on 2026-08-11. Commit `52c6809` adds the independent `voice-cast-20260811-v1` cache revision and patches indirect `nanoid` to 3.3.18 (`npm audit`: 0 vulnerabilities). Only `group3-frontend` was recreated with image `sha256:69dcc2f154df...`; rollback is `china-v2-group3-frontend:rollback-pre-voice-20260811` (`sha256:0367a084d9e5...`). Direct/gateway/public routes returned 200, public manifest reports 28 profiles/868 files, one production MP3 per persona passed checksum 28/28, full-stack smoke passed, Chromium render was non-blank, container remained healthy with restart 0 and no Nginx errors. |

Hard exclusions preserved: no volume increase, lesson text/image/game/visual change, other surface/shared infrastructure/database mutation, pinyin draft or raw game JPG inclusion. Production deployment proceeded only after separate explicit owner confirmation and was limited to Group 3.

---

## Active plan: Group 1 (Port 8102) 6-Point Design & Logic Overhaul
Initiated: 2026-08-10
Status: Completed

| Step | Agent | Task | Status | Output |
|---|---|---|---|---|
| 1 | mascot_cleaner | Remove all mascot references/images in Group 1 except in HSK 1 L01 | done | Removed mascot from L12, L14, L15, L17; L01 preserved |
| 2 | layout_bg_fixer | Fix background image/color styling so it spans 100% viewport width without container clipping/borders | done | Updated `group1-override.css` and `Group1App.jsx` container for edge-to-edge full width |
| 3 | emoji_icon_replacer | Replace ALL emojis in Group 1 with Lucide SVG icons or image assets | done | Replaced unicode arrows/emojis across G1 with Lucide SVG icons (`ChevronRight`, `Sparkles`, `MessageSquare`, etc.) |
| 4 | game_logic_enhancer | Enhance G1 game logic (shuffle choices, dynamic positioning) | done | Shuffled choice option positions in L12 and L01 games |
| 5 | chat_theme_designer | Unify G1 color tone (Imperial Red & Gold) and redesign Virtual Chat UI in L12, L14, L13, L15, L17 | done | Unified theme variables and redesigned Virtual Chat UI for L12, L14, L13, L15, L17 with chat bubbles and header bar |
| 6 | Manager | Run build, tests, Docker container rebuild, and CDP/headless verification | done | Vite build exit 0; docker container `china-v2-group1-frontend` running on port 8102 |

---

## Active plan: Group 3 Route and File Architecture Refactor
Initiated: 2026-08-11
Status: Source implemented and verified — production deploy awaits separate owner approval

Scope: ปรับ Group 3 เท่านั้นให้ใช้ canonical resource paths แบบ HSK → lesson → scene/game และจัด source/content/public media แบบ feature-first + lesson-first โดยรักษา legacy URLs, theme/hash, 48 lessons, 144 scenes, 4 games, audio และภาพ production เดิม

| Step | Owner | Task | Status | Output |
|---|---|---|---|---|
| 1 | Orchestrator | Audit route contract, source tree, media inventory and dirty ownership | done | Current route uses `/home/hskN/lesson-N/` + scene query; games are internal state; 48 flat lesson files, 1,175 Group 3 assets, 869 voice artifacts, 5,449-line CSS; two dirty overlapping Group 3 files identified |
| 2 | Owner | Review canonical paths, compatibility strategy and two-release media migration | done | Owner approved with `yes` on 2026-08-11; `docs/proposals/2026-08-11-group-3-route-and-file-architecture.html` |
| 3 | Orchestrator | Implement route contract, legacy adapter and deep-linked games | done | Commit `96e75c6`; canonical plural routes across 48 lessons, three scenes and four game deep links; legacy routes preserve theme/hash/gateway mount |
| 4 | Orchestrator | Migrate source/content/styles into feature-first and lesson-first folders | done | Commits `967e94b`, `6e4b982`; feature-first source, 48 lesson folders and 11 bounded style files; pinyin draft preserved unstaged |
| 5 | Orchestrator | Migrate media/manifests with 30-day legacy alias grace | done (Release A) | Commit `063bdde`; 1,156 canonical lesson media files, canonical 868-line audio manifest and 1,171 relative aliases with zero broken links; generators now write canonical paths |
| 6 | Orchestrator | Run full route/content/asset/audio/build/runtime gates and document ADR | done | Targeted 3/3, frontend 95/95, Vite build 338 modules, canonical/legacy preview HTTP 200 with matching bytes; ADR at `docs/adr/2026-08-11-group-3-route-file-architecture.md` |
| 7 | Owner + InfraAgent | Approve and deploy Group 3 separately | blocked | Source commits exist; no production change in this plan yet. Requires separate explicit owner deploy approval, then post-deploy checks and a 30-day grace before Release B alias cleanup |

Hard exclusions: Group 1/2/4/5/Central, locked shared router/theme/Nginx/Compose, database/API, learning content/game rules/visual redesign, unrelated dirty drafts and production deployment without separate confirmation.

---

## Proposed plan: Group 3 Art-Directed Scene Restoration
Initiated: 2026-08-10
Status: Completed — production deployed and verified

Scope: ปรับภาพ Group 3 ครบ 48 lessons / 144 scenes ด้วย hybrid crop–enhance–generate โดยเลือกภาพที่ชัดที่สุดต่อฉาก คุมโทนเว็บจาก style anchors 3 ภาพ และส่ง WebP 1400×788 + 720×405 รวม 288 ไฟล์

| Step | Owner | Task | Status | Output |
|---|---|---|---|---|
| 1 | Orchestrator | Audit all 48 lessons / 144 scenes and incorporate owner production feedback | done | Hybrid rule: retain/crop clear PDF art, enhance when recoverable, generate only when source quality/composition fails; theme anchors remain lesson-13-classroom, scene-cups and lesson-13-dumpling-restaurant |
| 2 | Owner | Review proposal and approve the art direction | done | Owner approved with `yes` on 2026-08-10; `docs/proposals/2026-08-10-group-3-illustration-replacement.html` |
| 3 | ArtAgent | Produce and runtime-review HSK1 L1 three-scene hybrid pilot | done | PDF scenes failed clean-crop threshold; generated coherent Teacher Wang/Xiaoyu/student set, delivered 6 WebPs at 1400×788 + 720×405 (20–90 KiB), corrected alt/caption, passed 95/95 tests, 324-module build and dark desktop/light mobile QA |
| 4 | ArtAgent | Audit and produce remaining 141 HSK1, HSK2 and HSK3 scenes | done | Completed all 144 scenes: HSK1 = 39 Generate + 3 Enhance + 3 Retain; HSK2 = 45 Generate; HSK3 = 54 Generate because every legacy HSK2/3 scene was a full textbook-page capture. Delivered 288 responsive WebPs in one warm-paper/jade/muted-red character-led system and removed textbook-capture language from HSK3 alt copy |
| 5 | TestAgent + ReviewAgent | Asset integrity, visual/runtime, tests/build and isolation review | done | 288/288 assets pass 1400×788/720×405, sRGB and 160/70 KiB budgets; largest file 145,006 bytes. Level contact sheets passed; targeted lesson contract and full frontend tests passed 95/95; Group 3 build passed 324 modules; HSK3 L1/L8/L13/L18 light/dark mobile/desktop CDP passed with no overflow, console errors or failed requests |
| 6 | DocsAgent | Reconcile evidence and explicit-path asset commit | done | Evidence reconciled in CONTEXT/TASKS/proposal; completion change is isolated to Group 3 HSK3 lesson alt copy, scene WebPs and these three docs. Game JPG, pinyin and Group 1 dirty work remain excluded |
| 7 | InfraAgent | Deploy only after explicit owner confirmation and verify production | done | Owner instructed `อัพโหลดเลย` on 2026-08-11. Initial isolated image from `6b035dd` deployed only `group3-frontend`; follow-up report of old images exposed Cloudflare HITs with a 30-day cache on unchanged filenames. Commit `e8398f2` revisions every Group 3 WebP URL with `scene-art-20260811` while preserving audio URLs; 96/96 tests, builds, public DOM and HSK1/2/3 checksum checks passed. Production image is `sha256:0367a084d9e5...`; rollback tags: `rollback-pre-cache-20260811` and `rollback-pre-art-20260811` |

Hard exclusions preserved: Group 1/shared/database, lesson text/audio/game logic, pinyin draft and game JPGs. Production deployment was limited to the approved Group 3 image; no other service or persistent state changed.

---

## Active plan: Group 3 Arcade Completion
Initiated: 2026-08-10
Status: Implementation verified — source ready for isolated commit; deployment blocked by external Group 1 dependency and separate approval gate

Scope: ทำ 4 เกมเดิมให้เล่นจบได้จริงทุกบท พร้อม lesson-scoped scoring, safe timer/storage, TH/ZH/EN, keyboard/touch accessibility และ text-free responsive illustrations ตาม proposal ที่ owner อนุมัติด้วย `yes` เมื่อ 2026-08-10

| Step | Agent | Task | Status | Output |
|---|---|---|---|---|
| 1 | DesignAgent | Audit live/source UI, define measurable design brief and acceptance criteria | done | Editorial education + arcade utility; balanced hub/tight gameplay; typography/state-first; native controls, persistent exit, semantic timer, responsive text-free art |
| 2 | Art/DevAgent | Create four coherent text-free illustrations and production WebP variants within image budgets | done | 8 generated WebP assets: 640×360 = 23–27 KiB, 960×540 = 45–56 KiB; text-free ink/gold/jade art reviewed as a coherent set |
| 3 | DevAgent | Implement hub, four game flows, scoped scoring/storage, localization, safe timers and accessibility | done | Intro → play → results → replay/exit complete for 4 games; TH/ZH/EN, native controls, focus restore, finite deduped questions, lesson-scoped safe storage, visibility pause, semantic HUD; temp build PASS 324 modules |
| 4 | TestAgent | Add 48-lesson game contracts and run unit/runtime/mobile/asset gates | done | Targeted game contracts PASS; full frontend tests 95/95; Group 3 temp build PASS 324 modules in 4.97s; CDP full-flow passed 4 games with correct/wrong/results/save-once/replay/focus, TH/ZH/EN, light/dark, 320/768/1440, no overflow, console errors 0 and failed network 0; synthetic Visibility API evidence paused 5/5 then resumed 4/5 because headless timing limits direct background-tab observation |
| 5 | ReviewAgent | Review correctness, accessibility, performance, scope isolation and regression risk | done | APPROVED after lifecycle, contrast and live-region remediation; lesson-scoped state/storage, timer cleanup, focus, responsive art budgets and exclusion boundaries accepted with no blocking finding |
| 6 | DocsAgent | Reconcile CONTEXT/TASKS/proposal for the verified source implementation | done | Approval, design status, verification evidence and deployment blocker reconciled; exact-path staging and isolated source commit remain with Orchestrator |
| 7 | InfraAgent + TestAgent | Deploy only after separate production confirmation, then post-deploy CDP/PIL | blocked | Clean-archive build remains blocked by the pre-existing Group 1 tracked import of untracked `nav-bottom.jsx`; after its owner makes the dependency reproducible, deployment still requires separate explicit confirmation |

Proposal: `docs/proposals/2026-08-10-group-3-arcade-completion.html` (Approved 2026-08-10).

Hard exclusions: pinyin challenge draft, Group 1/shared infrastructure/database, raw 3.70 MiB JPG runtime assets, and production deployment without a separate confirmation.

---

## Previous plan: Group 3 Full HSK1-HSK3 Content Completion (48 Lessons)
Initiated: 2026-08-08
Status: Group 3 implementation verified — deployment blocked by a pre-existing clean-checkout build failure in Group 1

Current inventory: 48 lessons — HSK1 15, HSK2 15, HSK3 18.

Remaining content scope: 0 lessons.

| Step | Agent | Task | Status | Output |
|---|---|---|---|---|
| 1 | DesignAgent | Prepare the expanded 48-lesson proposal and three-line design brief, preserving the established Group 3 reader pattern and defining repeatable content/media batch rules | done | `docs/proposals/2026-08-08-group-3-complete-hsk1-hsk3-content.html` (reviewed; user approved 2026-08-08) |
| 2 | DevAgent | Finish HSK1 by implementing L12, L14, and L15 with the established source-grounded data, responsive scene-image, voice/audio, and lesson-registration pattern | done | Added L12/L14/L15 lesson data, 18 responsive WebP scene images, 43 MP3 voice assets, and registry coverage for all 15 HSK1 lessons; TTS generation succeeded and the merged manifest contains 313 entries |
| 3 | TestAgent | Verify the HSK1 batch with lesson contracts, asset/audio checks, frontend tests/build, and representative catalog/reader browser flows | done | Tests PASS 11/11; asset/audio integrity PASS; after the user fixed `.vite-temp`/`dist` ownership, `VITE_GROUP_ID=3` build completed 222 modules in 3.76s with exit 0 |
| 4 | DevAgent | Complete the 11 remaining HSK2 lessons (L2, L3, L5-L8, L10, L12-L15) in controlled batches using the same reader pattern | done | Completed batches A-C: added all 11 remaining lessons, bringing HSK2 to L1-L15 and the registry to 32 total lessons; added 66 WebP and 216 MP3 assets (76 + 78 + 62) |
| 5 | TestAgent | Verify each HSK2 batch with lesson contracts, asset/audio checks, frontend tests/build, and representative browser flows | done | Batch checkpoints PASS 81/81, 85/85, and 88/88; final Group 3 build PASS |
| 6 | DevAgent | Complete the 16 remaining HSK3 lessons (L1, L3-L6, L8-L18) in controlled batches using the same reader pattern | done | Completed all 16 remaining HSK3 lessons across batches A-D, bringing the registry to 48 lessons; added 96 WebP and 339 MP3 in total (Batch D: 24 WebP, 88 MP3) |
| 7 | TestAgent | Verify each HSK3 batch and run the final all-48 lesson gates, including catalog counts, reader/dialogue/autoplay routes, asset/audio integrity, build, and non-blank browser evidence | done | Targeted remediation tests PASS 33/33; frontend tests PASS 105/105; Group 3 build PASS (249 modules, 9.88s); aggregate gates PASS for 48 lessons, 30 JS lesson files, 90 scenes, 180 WebP, 598 MP3, manifest 868, and generator 838 |
| 8 | ReviewAgent | Review source fidelity, all-level inventory completeness, Group 3 scope isolation, data/media consistency, runtime behavior, accessibility, and regression risk | remediation passed; clean-build gate blocked externally | Lazy split, async loading, accessibility, and test remediations verified: tests PASS 84/84 from a clean HEAD archive; asset audit PASS for 144 scenes, 180 new WebP, 598 new MP3, and manifest 868; initial HTML+JS+CSS totals 177.08 KiB (within the 180 KiB budget); browser/CDP reports zero errors. Clean production build is blocked because tracked Group 1 code imports the untracked `component/ui/custom/layout/nav-bottom.jsx`; this pre-existing Group 1 issue is outside this plan. |
| 9 | InfraAgent | Deploy the verified Group 3 frontend only without touching other surfaces, shared infrastructure, or database state | blocked by clean-build prerequisite and owner confirmation | Production has NOT been deployed. First resolve the pre-existing missing tracked Group 1 module without folding Group 1 dirty work into this plan, rerun the clean build/review gate, then obtain explicit owner confirmation. |
| 10 | TestAgent | Run post-deploy CDP/PIL runtime verification for the 48-lesson catalog, representative reader/dialogue/autoplay routes, audio delivery, and non-blank rendering | blocked by step 9 | — |
| 11 | DocsAgent | Close out the plan by reconciling TASKS.md and CONTEXT.md with the approved implementation, deployment result, and complete verification evidence | interim state updated; final closeout blocked by steps 8-10 | Implementation evidence and the clean-build blocker are recorded; clean build, deployment, and post-deploy evidence remain pending. |

Stage 4 approval: user explicitly approved the full 48-lesson implementation on 2026-08-08 (`okay งั้นทำให้ครบบทเลย`).

Deferred: games and reader redesign are out of this plan; address them only after all 48 lessons are complete and separately approved. Current pinyin and game-card dirty diffs are deferred/unverified and explicitly excluded from the Group 3 completion commit and deployment scope.

---

## Superseded plan: Group 3 HSK1 Round 3 (Lessons 12, 14, 15)
Initiated: 2026-08-08
Status: Superseded by full 48-lesson plan

| Step | Agent | Task | Status | Output |
|---|---|---|---|---|
| 1 | DesignAgent | Prepare the Round 3 proposal and three-line design brief for integrating HSK1 Lessons 12, 14, and 15 into the existing Group 3 story-reader experience without redesigning established lesson behavior | done | `docs/proposals/2026-08-08-group-3-hsk1-round-3.html` (Draft for Review; superseded before approval) |
| 2 | DevAgent | Implement source-grounded lesson data, extracted responsive scene images, voice profiles/audio assets, lesson registration, and any narrowly required Group 3 integration updates for Lessons 12, 14, and 15 | superseded before implementation | — |
| 3 | TestAgent | Run Group 3 lesson contracts, frontend tests/build, asset and audio checks, then verify catalog/reader/dialogue/autoplay flows in a browser with non-blank visual evidence | superseded before implementation | — |
| 4 | ReviewAgent | Review source fidelity, Group 3 scope isolation, lesson/data consistency, media naming, runtime behavior, accessibility, and regression risk | superseded before implementation | — |
| 5 | DocsAgent | Close out the plan by reconciling TASKS.md and CONTEXT.md with the approved implementation and verified quality-gate evidence | superseded before implementation | — |

Superseded scope retained for history; its three HSK1 lessons are now batch 1 of the full 48-lesson plan.

---

## Active plan: Stabilize and optimize production domain
Initiated: 2026-07-29
Status: In progress

| Step | Agent | Task | Status | Output |
|---|---|---|---|---|
| 1 | ScaffoldAgent | Register a narrowly scoped InfraAgent for Docker, Nginx, and Cloudflare Tunnel operations | done | `.agent/agents/InfraAgent.md`; registered in Orchestrator identity and assignment matrix |
| 2 | InfraAgent | Recover the production tunnel without touching database data or credentials | done | Added a network-namespace origin proxy for ports 8101-8106; `www` 302 -> 200, `/health` 200, `/group3/home/` 200, local smoke PASS; no tunnel, app, or DB recreation |
| 3 | DesignAgent | Define the production performance brief and no-regression visual constraints | done | Performance brief, visual preservation contract, adaptive Three.js tiers, and exact transfer/CWV/asset budgets recorded in `.agent/CONTEXT.md` |
| 4 | InfraAgent | Implement cache, compression, headers, healthchecks, and tunnel hardening | done | Gateway/frontend/tunnel-origin builds, `nginx -t`, Compose validation, and scoped diff validation PASS; no production restart or deploy performed |
| 5 | DevAgent | Optimize adaptive Three.js behavior and oversized frontend assets without visual redesign | done | Adaptive tiering, idle/deferred Three.js, hidden-state pause, CSS fallback, optimized favicon/logo/covers, and removal of the unused display font. Frontend tests and central build PASS. |
| 6 | TestAgent | Run all builds, backend tests, compose validation, smoke, production route, asset, and performance checks | done | Frontend 9/9; backend 26/26 against disposable PostgreSQL; all six production-base builds, Compose config, image builds, Nginx syntax, and smoke passed. npm audit and final external DNS retry skipped because registry/domain DNS was unavailable from the test host. |
| 7 | ReviewAgent | Review security, caching correctness, resource limits, and visual/runtime regressions | in progress | Initial review findings triggered anonymous-report/privacy, CORS, Compose, migration, and dependency-lock remediation. Final TestAgent evidence and ReviewAgent verdict remain pending; nothing in this plan is marked deployed. |
| 8 | DocsAgent | Reconcile deployment docs, CONTEXT.md, and source configuration examples | done (source only) | `.env.example`, deployment/tunnel guides, architecture progress-storage note, CONTEXT, and this handoff are aligned. Production was not executed; plan remains open pending step 7 and separate production approval. |

---

## Active plan: Build Game Hub for Group 2 (Port 8103)
Initiated: 2026-08-04
Status: Completed — games 1/4 polished and deployed 2026-08-11

| Step | Agent | Task | Status | Output |
|---|---|---|---|---|
| 1 | Agent | Propose Game Hub in HTML (Stage 2-4 Task Intake) | done | `docs/proposals/2026-08-04-group-2-game-hub.html` (user approved "yes") |
| 2 | Agent | Create game components + data layer under group-2 surface | done | `apps/frontend/src/surfaces/group-2-8103/games/` (GameHub, Hsk1MatchGame, Hsk2ListenFillGame, Hsk3SpeedQuizGame, WritingPractice, gameData, strokeCount, useGroup2Lessons, group2-games.css) |
| 3 | Agent | Add optional `gameHub` prop to shared GroupPortalApp + games route + nav button (backward-compatible) | done | `GroupPortalApp.jsx`, `navigation.jsx`, `group.routes.js`, `group-portal.css`; `Group2App.jsx` passes `<GameHub/>` |
| 4 | Agent | Unit tests for gameData/strokeCount + games route; run all quality gates | done | `group2-games.test.js` + games route tests in `group-routes.test.js`; 74/74 pass, `npm run build` clean |
| 5 | Agent | Deploy + headless verify | done | `china-v2-group2-frontend` rebuilt (8103); CDP: HUB 4 cards, HSK1 match 16, writing 49 chips/canvas, HSK2 1/18 4 options, HSK3 +100; PIL: both pages non-blank |
| 6 | Agent | Polish game 1 Match and game 4 Writing without touching other groups | done | Commit `e7a7e3d`: score/time/progress/combo/stars/restart for Match; live canvas redraw, full grid, undo, guarded scoring, 65% mission, stats/completion/next-word for Writing; scoped `group2-game-polish.css` leaves the `nobody`-owned legacy CSS untouched |
| 7 | Agent | Final tests, responsive playtest and isolated Group 2 deploy | done | Frontend 99/99; Group 2 build 340 modules; CDP correct/wrong/win/reset + low/high/undo/next-word passed, desktop/390px overflow 0, canvas 342px, console/network errors 0; only `group2-frontend` recreated as `sha256:1b690750605d...` with restart 0 |
| 8 | Agent | Restore Game Hub “กลับพอร์ทัล” behavior and verify the Portal still exists | done | Commit `5438cd3`: overview now renders the existing `GroupOverview`; CDP `/home/` → `/home/games/` → `/home/` passed with 4 games, 3 HSK levels, 8 lessons and zero console/network errors; only `group2-frontend` recreated as `sha256:c5e4a78eb4a7...`, restart 0 |

---

## Active plan: Implement custom design for Group 1 (Port 8102)
Initiated: 2026-07-30
Status: Completed

| Step | Agent | Task | Status | Output |
|---|---|---|---|---|
| 1 | DesignAgent | Propose custom design in HTML and detail layout structure | done | `docs/proposals/2026-07-30-group-1-custom-redesign.html` |
| 2 | ScaffoldAgent | Scaffold custom components and folders for Group 1 | done | `apps/frontend/src/surfaces/group-1-8102/components/` (`Group1ThreeHero.jsx`, `VocabFlipCards.jsx`, `PinyinTonesGuide.jsx`, `index.js`) |
| 3 | DesignAgent | Implement 3D Hero, Flip Cards, and Pinyin Guide UI/CSS/GSAP | done | `apps/frontend/src/surfaces/group-1-8102/components/` populated, CSS updated |
| 4 | DevAgent | Integrate custom UI into Group1App, fetch dynamic API data, and wire speech battle | done | `apps/frontend/src/surfaces/group-1-8102/Group1App.jsx`, `apps/frontend/src/surfaces/group-1-8102/components/Group1LessonDetail.jsx` |
| 5 | TestAgent | Validate builds, routes, voice fallbacks, and run smoke tests | done | `npm run build` and `smoke-test` passed 100% |
| 6 | DocsAgent | Update TASKS.md active plan and CONTEXT.md changelog | done | Reconciled TASKS.md and CONTEXT.md changelog |

---

## Active plan: Implement Speech Battle game for Group 1
Initiated: 2026-07-27
Status: Completed

| Step | Agent | Task | Status | Output |
|---|---|---|---|---|
| 1 | DesignAgent | Generate high-quality assets (arena background, master, warrior) | done | shifu_arena.jpg, master_shifu.png, young_warrior.png |
| 2 | DevAgent | Create SpeechBattle React component with voice recognition and simulator | done | SpeechBattle.jsx |
| 3 | DevAgent | Integrate SpeechBattle component as the 5th tab for Group 1 lessons | done | lesson.jsx, index.js |
| 4 | DevAgent | Implement custom visual LessonCover for Group 1 based on martial arts theme | done | lesson.jsx (custom rendering based on groupId) |
| 5 | TestAgent | Run frontend build, backend tests, and smoke tests | done | All quality gates PASS |
| 6 | DocsAgent | Update TASKS.md and CONTEXT.md | done | Completed updates |

---

## Backlog
| ID | Task | Priority | Assigned to | Notes |
|---|---|---|---|---|
| TASK-G1 | เติมเนื้อหา กลุ่ม 1: การทักทายและแนะนำตัว (8 บท: HSK1 L1-3, L12, L14, HSK2 L13, HSK3 L15, L17) | high | Group 1 (อุ้ม, พี, แอด) | done (seeded dialogues/grammar/quiz) |
| TASK-G2 | เติมเนื้อหา กลุ่ม 2: ครอบครัวและชีวิตประจำวัน (8 บท: HSK1 L4-5, L8, HSK2 L6, L14, HSK3 L3, L13, L18) | high | Group 2 (ปาล์ม, หนึ่ง, เคเบิ้ล) | done (seeded dialogues/grammar/quiz) |
| TASK-G3 | เติมเนื้อหา กลุ่ม 3: ช้อปปิ้ง อาหาร และร้านค้า (7 บทที่เหลือ: HSK1 L13, HSK2 L1, L4, L9, L11, HSK3 L2, L7) | high | Group 3 (โก้, อาร์ม, เพชร) | done (seeded dialogues/grammar/quiz) |
| TASK-G4 | เติมเนื้อหา กลุ่ม 4: เวลา วันที่ และการนัดหมาย (12 บท) | high | Group 4 (ณนน, เอม, คิว, นิว) | done (seeded dialogues/grammar/quiz) |
| TASK-G5 | เติมเนื้อหา กลุ่ม 5: การเดินทางและสถานที่ (12 บท) | high | Group 5 (น้ำ, ปอน, ซี, ต้า) | done (seeded dialogues/grammar/quiz) |
| TASK-CATALOG | ตรวจสอบชื่อบทที่เป็น placeholder เช่น `(อ่านไม่ชัด)` หรือ `(เกี่ยวกับ...)` | medium | All / Agent | done (verified correct in 004_correct_lesson_catalog.sql) |
| TASK-MEMBERS | อัปเดต task/progress และสมาชิกจริง 17 คนสำหรับทุกกลุ่มใน DB migration | medium | Agent | ต่อยอดจาก `002_populate_members_and_tasks.sql` |
| TASK-UI-TEST | ทดสอบ responsive UI และ quiz flow สำหรับทุก group ports (8101-8106) | medium | QA / Agent | Run smoke tests |

## Done
| ID | Task | Agent | Completed | Notes |
|---|---|---|---|---|
| TASK-INIT-AGENT | นำ agent-system มาใช้และปรับเทียบเข้ากับ HuaYun China-v2 | Agent | 2026-07-20 | ไม่ต้อง setup projectใหม่ |
| TASK-BOOK-TOC | ปรับปรุงชั้นหนังสือหน้าแรกให้โหลดสารบัญจริงจาก DB และกดลิงก์ข้ามพอร์ตเข้าสู่บทเรียนได้ทันที พร้อมแก้บักสไตล์หน้าอ่านหนังสือ | Agent | 2026-07-27 | ดึงข้อมูลบทเรียนสำเร็จ, แก้ class names book-reader เป็น full-book ให้ตรงกับ CSS, และเพิ่มเอฟเฟกต์โฮเวอร์สารบัญ |
| TASK-DOCKER-COMBINE | รวม Docker services ของ frontend ทั้ง 6 ตัวเข้าเป็น container เดียว | Agent | 2026-07-27 | รวมเป็น `china-v2-frontend` รันบน Nginx โดยแยกตาม ports 8101-8106 และทดสอบ smoke test ผ่านสำเร็จ |
| TASK-UNIT1-UI | ออกแบบและสร้างหน้า Unit 1 ด้วย Tailwind + GSAP + Three.js | Agent | 2026-07-20 | Three.js 3D Emblem, GSAP Animations, Flashcards, Quiz |
| TASK-ORG-STRUCTURE | จัดโครงสร้างไฟล์โปรเจกต์ตามข้อกำหนดใน agent system (.agent/STRUCTURE.md) | Agent | 2026-07-20 | lib layer, types layer, API service layer, root scripts/docs cleanup |
| TASK-FRONTEND-STRUCTURE | จัดระเบียบไฟล์ Frontend ครบตาม 5-Layer Template (ui, layout, hooks, services, lib, types) | Agent | 2026-07-20 | Layout/UI primitives, custom hooks, barrel exports |
| TASK-COMPONENT-ORG | แยกหมวดหมู่ UI, Layout, และ Bookshelf Components พร้อม Barrel Exports | Agent | 2026-07-20 | modular ui/, layout/, bookshelf/ components |
| TASK-UNIFY-COMPONENTS | ย้ายรวมหมวดหมู่ Components ทั้งหมดให้อยู่ภายใต้ src/components/ | Agent | 2026-07-20 | src/components/{ui, layout, bookshelf} master directory |
| TASK-LAYOUT-SEPARATION | แยก layout ออกจาก components มาอยู่ที่ src/layout/ ตามโครงสร้างหลัก | Agent | 2026-07-20 | top-level src/layout/{Navbar, Footer, ThreeBackdrop} |
| TASK-SRC-AUDIT | ตรวจสอบและจัดระเบียบไฟล์ใน src/ ซ้ำซ้อน (re-export ThreeBookshelf, constants.js) | Agent | 2026-07-20 | clean modular structure in apps/frontend/src/ |
| TASK-FIX-UNITS-ROUTE | แก้หน้า Central Hub `/units` ว่างหลังเลือกกลุ่ม | Agent | 2026-07-21 | แก้ ThreeBookshelf barrel export; build, smoke test และ browser flow ผ่าน |








---

## Agent log

| Time | From | To | Note |
|---|---|---|---|
| 2026-07-20 | User | Agent | Integrates agent-system with calibration |
| 2026-07-21 | User | Agent | แจ้งหน้าเว็บเล่นไม่ได้; แก้ `/units` และยืนยันเข้า Group 3 บทที่ 10 ได้ |
| 2026-07-21 | DesignAgent | TestAgent | `[DesignAgent -> TestAgent] visual freeze recorded; capture baseline before code` |
| 2026-07-21 | TestAgent | DevAgent | `[TestAgent -> DevAgent] Baseline clean; implement DOM-transparent surface registry/wrappers.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Surface registry/wrappers complete; verify all six builds, mapping, compose and smoke.` |
| 2026-07-21 | TestAgent | ReviewAgent | `[TestAgent -> ReviewAgent] Phase 1 verification PASS: surface mapping, compose config, all 6 builds, frontend rebuild, and smoke; large Vite chunk warning unchanged from baseline.` |
| 2026-07-21 | ReviewAgent | DevAgent | `[ReviewAgent -> DevAgent] Phase 1 approved; proceed with mechanical moves, preserve behavior and compatibility.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Phase 2 mechanical frontend moves complete; verify all 6 builds, frontend services rebuild, smoke, import resolution, and visual behavior.` |
| 2026-07-21 | TestAgent | ReviewAgent | `[TestAgent -> ReviewAgent] Phase 2 core verification PASS; please provide a verdict and targeted direct-port DOM/CSS/voice asset check for the test harness/CDP audit gap.` |
| 2026-07-21 | ReviewAgent | DevAgent | `[ReviewAgent -> DevAgent] Phase 2 approved with conditions; proceed with Phase 3A, preserve behavior and compatibility, and track dangling docs/script paths plus the targeted host HTTP asset check before close/deploy.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Phase 3A complete; verify Central build/runtime at /, /units, and a representative lesson, confirm legacy units remain non-imported, and check for no DOM or route regression.` |
| 2026-07-21 | TestAgent | DevAgent | `[TestAgent -> DevAgent] Phase 3A verification PASS: Central import, build, frontend rebuild, smoke, and browser checks are clean; proceed with Phase 3B shared group portal decomposition.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Phase 3B complete; verify import boundaries, Group 1/2/4/5 builds, generic frontend rebuilds, smoke, and representative generic browser flows.` |
| 2026-07-21 | TestAgent | DevAgent | `[TestAgent -> DevAgent] Phase 3B core verification PASS; proceed with Phase 3C Group 3 story decomposition, with the direct-port browser-flow gap carried to full-six verification.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Phase 3C complete; run full-six verification and close the carried browser gaps for generic direct routes and Group 3 story, voice, and asset flows.` |
| 2026-07-21 | TestAgent | ReviewAgent | `[TestAgent -> ReviewAgent] Phase 3 core and HTTP verification PASS, including all 6 builds, rebuild, smoke, linked JS/CSS, and Group 3 voice assets; review the remaining direct browser DOM routes gap and provide the Phase 3 verdict.` |
| 2026-07-21 | ReviewAgent | DevAgent | `[ReviewAgent -> DevAgent] Phase 3 blocked by a MEDIUM finding: restore the missing contentCount import in group-portal/components/lesson.jsx, then hand off for direct DOM, build, and smoke verification.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Phase 3 contentCount fix complete with Group 1/2/4/5 builds PASS; rebuild generic services, verify direct /home/hsk*/ DOM routes on ports 8102/8103/8105/8106, and run smoke.` |
| 2026-07-21 | TestAgent | ReviewAgent | `[TestAgent -> ReviewAgent] Phase 3 regression verification PASS 4/4: direct /home/hsk1/ DOM routes on ports 8102/8103/8105/8106 show expected lesson counts with zero runtime or console errors; re-review the Phase 3 verdict.` |
| 2026-07-21 | ReviewAgent | DevAgent | `[ReviewAgent -> DevAgent] Phase 3 approved with no blockers; proceed with Phase 4 backend modularization, preserve API contracts, SQL behavior, and progress 410 semantics, with no schema or dependency changes.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Backend Phase 4 modularization complete; add built-in Node tests and the package test script, then run backend container integration and smoke verification.` |
| 2026-07-21 | TestAgent | ReviewAgent | `[TestAgent -> ReviewAgent] Backend Phase 4 tests complete: npm test unit/integration 23/23 PASS, backend-only rebuild plus health/smoke PASS, DB/frontends unchanged; oversized JSON still returns the preserved HTTP 500 rather than 413.` |
| 2026-07-21 | ReviewAgent | ScaffoldAgent | `[ReviewAgent -> ScaffoldAgent] Backend Phase 4 approved with no blocking findings; begin the approved mechanical closeout organization for docs, references, and script folders, preserving history and behavior.` |
| 2026-07-21 | ScaffoldAgent | DevAgent | `[ScaffoldAgent -> DevAgent] Phase 5 mechanical organization complete: 53 exact moves, zero collisions or missing files, and matching binary hashes; update scripts and path references without behavior changes.` |
| 2026-07-21 | DevAgent | DocsAgent | `[DevAgent -> DocsAgent] Phase 6 script and path reference updates complete; reconcile documentation, governance, ADR, API, testing, and current state against the implemented structure.` |
| 2026-07-21 | DocsAgent | DevAgent | `[DocsAgent -> DevAgent] Phase 7 documentation reconciliation complete; old-path audit and diff check PASS. Remove the four verified compatibility shims (frontend App.jsx, GroupApp.jsx, Group3App.jsx; backend db.js), then run import/build/test checks.` |
| 2026-07-21 | DevAgent | TestAgent | `[DevAgent -> TestAgent] Compatibility cleanup complete: 4 shims removed and import/diff audit, representative frontend build, backend check, and compose config PASS; run the full final gates. Filesystem-only empty directories/cache are untracked or ignored and nonblocking.` |
| 2026-07-29 | ScaffoldAgent | InfraAgent | `[ScaffoldAgent -> InfraAgent] InfraAgent is registered; recover the production tunnel with reversible, non-secret, database-safe operations.` |
| 2026-07-29 | InfraAgent | DesignAgent | `[InfraAgent -> DesignAgent] Production recovery is verified; www redirect/final, health, Group 3 path, and local smoke pass. Define the production performance brief before optimization.` |
| 2026-07-29 | DesignAgent | InfraAgent | `[DesignAgent -> InfraAgent] Preserve the no-regression contract in CONTEXT.md; implement cache, compression, headers, healthchecks, and tunnel hardening against the exact production budgets without changing UI or learning behavior.` |
| 2026-07-29 | InfraAgent | DevAgent | `[InfraAgent -> DevAgent] Infra hardening source validated; proceed with adaptive Three.js and oversized frontend asset optimization under the no-regression contract.` |
| 2026-07-29 | DocsAgent | TestAgent | `[DocsAgent -> TestAgent] documentation/config examples aligned; production not executed` |
