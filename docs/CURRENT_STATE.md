# Current State

## 2026-12-25 — isolated CMS editor workflow

- The editor lives in `tools/cms-editor` outside the Next.js application and runs on loopback only with `npm run cms:demo`. Three invented fixture projects, no browser credentials, provider, external requests, client material, storage or public admin route. The existing canonical public content and main branch are untouched.
- Project basics, RU/EN narrative, ordered list, featured/archive controls, approved synthetic media metadata, draft vs published preview, explicit publication with field-change summary, and new-version rollback. In-memory state resets on refresh. No authorisation claim: the fixture owner is internal to the local simulator, never exposed as a role switch. Media upload, durable storage, authentic owner/agent roles and integration with public snapshots are not implemented.
- Browser workflow on desktop 1440 and phone 390: four cases passed (both languages, ordering/featured, saved draft not reflected in published preview, publication/rollback, rejection of missing translations, media availability, Escape and accessibility). Unit/build verification: 47 tests, strict types, lint, 23 existing routes. No public route for the editor. Mac offline; native Safari/device and WorkHub/Obsidian sync remain pending.
- Repeat full public browser suite against production build with portable Chromium 153: 62 passed, 45 intentional profile skips, four desktop timeouts in the two-worker run. Serial retry passed Lab horizontal scrolling, Hub WebGL context-loss fallback and offscreen idle; conservative DPR/orientation/short viewport test still timed out at 90s waiting for software WebGL readiness. Across the runs, 65 distinct public checks passed; one remains unverified, not a proven product regression or release pass. No public code was changed in this editor block. Physical Safari/Mac GPU check remains required.
- Run `npm run cms:demo`, open http://127.0.0.1:4317; `npm run test:cms:browser` for isolated E2E. The dev-only Vite version 8.4.5 was already pinned transitively in the lockfile. Next: implement persistent server adapter and verified authentication/MFA, protected scoped agent, transactional publishing/read adapter and media review. Actual preview hosting and public release stay separate.

## 2026-12-25 — local project catalogue CMS domain foundation

- Added a provider-independent in-memory project catalogue, seeded directly from canonical project/case/screen modules (3 projects and 7 audited variants). It is **not** an exposed admin route, authentication implementation or replacement for current public content.
- Draft save is separate from owner-only publication. Trusted actor roles, revision/version checks, stable slugs, draft ordering/featured flags, owner-only archive, bilingual/approved-media validation, immutable snapshots with rollback and test-only audit metadata are covered. Unknown nested public fields are rejected. No database, account, external deployment, data change or paid service.
- Fresh `npm run check`: 93 files linted, strict types, 46 tests (11 new domain tests), production build 23 routes. Physical Mac/Safari and complete browser regression remain open. No WorkHub/Obsidian sync claimed because Mac is offline.
- Cloud Chromium multi-process regression found a genuine responsive Hub bug: after a layer was active, expanding Products could collapse all stage children to zero-sized layout boxes and lose Escape focus. A/B isolated inline-size containment on the aspect-ratio stage; moved the query container to the outer fieldset while retaining the same responsive typography. Fresh production build passes; direct regression on EN/RU × 390/834/1440 (24 layer activations), disclosure, stable stage geometry, Escape/focus and zero page errors all pass. Formal targeted Chromium regression: 10 passed, 2 intentional profile skips, zero failures (mobile/tablet/desktop Home overflow and axe, Hub focus/navigation, all sculpture targets and desktop contrast). Complete suite remains pending; the pre-fix suite also hit a software-rendering screenshot timeout.
- Next: isolated closed synthetic editor and verified server adapter, persistent transactional schema/auth (including MFA), scoped credentials, diff/audit, new-media approval and public read adapter; then analytics, SEO, private preview and release approval. Public readers continue using frozen canonical content until that integration is tested.


## 2026-12-24 — integrated completion candidate

- Original sculptural Product Hub was recovered from the retained private patch, SHA-256 verified, and applied cleanly to cb68be9. The separate Mac reconstruction is preserved, not merged or overwritten. Public main and live deployment unchanged.
- Added a visual portfolio catalogue with genuine screenshots, case editorial layouts, verified responsive variants, distinct About/Experience/Lab/Contact pages, no new factual assertions or provider dependencies. Refined the mobile Neon route and softened the Lab foreground so the line remains readable without masking whole sections.
- Detailed plan: COMPLETION_PLAN_2026-12-24.md. Editorial scope: CONTENT_REVIEW_2026-12-24.md. Next scoped CMS proposal: CMS_FOUNDATION_2026-12-24.md. New Portfolio-only real device sources (current integrated preview), original PNGs preserved. Fresh integrated npm run check passes lint (no warnings), strict types, 35 unit tests, 23 routes; HTTP smoke: 18 localized pages, noindex, 19 image URLs and 16 internal routes pass. Portable Chromium 153: formal editorial and canonical/axe checks (all EN/RU routes), verified device choices and Neon layering passed; some subsequent tests were blocked by the headless browser closing its reused context. A fresh single-context targeted run passed 4 RU/EN × 390/1440 Home combinations, 16 layer clicks, Products opening/closing, 12 inner-page captures, 3 device switches, Healthy desktop-only, 4 contact channels, actual Hub WebGL ready, zero uncaught page errors. Remaining full-suite repeat, physical Safari/device and field performance, owner editorial/visual acceptance, private external preview, CMS, agent, analytics and release remain outstanding. No payments or public launch.

## 2026-12-24 — interactive Product Hub (D-018)

- Owner accepted a new sculptural visual concept. Candidate replaces the disconnected cards with a real procedural WebGL crystal, machined frame, dark AI network and foundation joined by a light axis. Every full-size layer target responds to pointer, focus and tap: active caption, localized highlight, subtle lift and parallax; Products opens the three existing destination links without resizing or hiding the sculpture; Escape returns focus. Static SVG uses the same four stations and interaction logic when WebGL or motion is unavailable. No new packages; main styling, Neon geometry, other sections and content remain unchanged.
- Fresh production `npm run check` passed lint, strict types, 35 unit tests and 23 routes. Actual Chromium: 4/4 direct center clicks, 4/4 mobile touch centers with reduced motion, Escape and Pnlwise destination, no page errors, 12/12 language × width combinations (320/375/390/768/1024/1440) and 12/12 expanded layout stability. Scoped axe active and expanded states EN/RU reported zero violations. Visible WebGL scene renders ~16.9k triangles / 76 first-frame draws; software-browser screen capture is not a physical FPS certification. Model is deliberately lighter than the illustrated reference; visual review and physical Safari/device QA are pending.
- Screen captures and short demonstration assembled from actual browser frames are saved for owner review. Isolated local review commit/Library patch preserved; public repository and live site unchanged. WorkHub/Obsidian unavailable while owner Mac is offline, so no local governance sync claimed. Next: owner visual review, then merge/sync/publish only as authorized. No production release or new hosting costs.

## 2026-12-23 — bounded visual refinement (D-017)

- Candidate branch: `miri/portfolio-2026-12-23`. Original dark design, one native sticky scene, Hub and Contact retained. Three real procedural device geometries (MacBook/iPad/iPhone), subtle viewport-focused growth, accessible selectors, no layout shift; seven real screen variants (Healthy desktop-only).
- Continuous neon uses cached SVG arc samples and scroll-aligned distance; softened origin, broad interior path, bounded glow tiles. Lab retains concept labels, expands a bilingual exploratory question and disables unavailable navigation.
- Fresh local `npm run check`: no lint warnings, strict types, 35 unit tests, 23 routes. Final Chrome browser suite: 58 pass / 41 profile skips; two added scenarios across profiles: 4 pass / 2 profile skips. Total 62 passed, 43 intentional profile skips, zero failures. Actual MacBook/tablet/phone textures visually checked in one canvas, phone fully framed; focus scale and reduced motion verified. Home CLS 0 at 375/768/1440 px, no external requests in browser test. Public main/site and noindex unchanged.
- Local preview: `http://127.0.0.1:3218/ru` or `/en` while running. No public deployment. Owner to review visual candidate and case text; actual physical-device checks and release approval remain.

## 2026-12-23 — local release-readiness review

- Local `main`, tracked `origin/main` and actual GitHub `main` initially matched `2bb72ac427eadea5d31a64adeafab2bde47bf83f`; the public repository and GitHub profile are reachable. Telegram returned HTTP 200; LinkedIn returned HTTP 999 (anti-automated access), so destination still needs human checking. Email format/owner-confirmed address is retained; delivery was not tested.
- Reviewed existing bilingual case evidence; dated Healthy's MVP status to October 2026 rather than claiming current team activity. No change to Healthy itself, original facts, dates, assets or project scope. Other unsupported results remain omitted.
- Fresh dependency audit identified four advisories. Updated Next.js 16.3.8 → 16.5.3 and compatible indirect dependencies (`cross-spawn` 7.1.2, `semver` 7.8.6, `vite` 8.4.5); both all-dependency and production audits reported zero vulnerabilities. No force used. Fresh `npm run check` passes lint, strict typecheck, 33 units, and 23-route build. Pre-upgrade browser suite: 58 pass, 41 profile skips. Post-upgrade isolated Chromium browser suite also passes 58 tests with 41 intentional profile skips (all 18 EN/RU reading routes, axe, internal links, 375/768/1024/1440px overflow, keyboard/no-JS locale/contact interactions and WebGL fallback). Desktop/mobile Hero captures visually reviewed; actual physical-device and hosted QA remain unverified.
- Local-only preview: `http://127.0.0.1:3196/en` or `/ru` while `npm run start -- --hostname 127.0.0.1 --port 3196` runs. Root browser-language redirect returns 307, robots still disallows all, page metadata remains noindex/nofollow.
- Prepared [free preview checklist](PREVIEW_RELEASE_CHECKLIST.md): Workers Free rather than naïve Pages static export (dynamic language handlers), pending adapter tests and explicit external-preview approval. No deployment/push, no index/hosting changes. CMS is not required for this preview; owner editorial review remains open.

## Historical Phase 5.0 / 5.1 handoff (2026-10-12)

**Updated:** 2026-10-12 — Phase 5.0 / 5.1 canonical content.
**Application:** Content implementation on the frozen Phase 4.2 working visual baseline.
**Status:** Implemented for owner editorial review. STOP; no later phase or visual polish authorized.

## Completed

- D-016: canonical Project, server case narratives, Profile/education and four Experience records. Home/index/cases/About/Experience render approved facts; Lab records/route remain concepts. Existing contacts/media are reused.
- Owner-approved Pnlwise role/period/sole ownership; Healthy role/period/team4/MVP-only/test-participant limits. Pnlwise technical scope inspected read-only at `2ba3238`; Healthy current documentation backs bounded context, with stale/conflicting stack/future claims excluded. Sources, field ownership and gaps: [CANONICAL_CONTENT.md](CANONICAL_CONTENT.md).
- KGanimation/KOL is one Apr–Dec2025 Team Lead Frontend entry; freelance2023–2025 remains minimal. Dentistry/education belong About only. Portfolio credits Dmitry's direction/acceptance and Codex engineering assistance.
- EN/RU narratives/metadata/labels use shared slugs/dates/references, no whole-case English fallback. Cases are ready for review, not release-certified.
- Copy projections and minimal case image/caption sizing only. No Home stylesheet, Neon, Hub, pinning, model or Contact behavior/design changes. No packages/integrations added. Locale routing/noindex stay unchanged.

## Retained visual baseline

D-013's whole-scene native Work pin at ≥1024×900, one persistent three-screen MacBook, compact swipe/controls, C2 Neon in shared visual coordinates, bounded headless glow and approved Contact fan remain intact. D-010 optional scenes retain capability/error/offscreen/reduced-motion boundaries. Three verified desktop assets only; six responsive slots unavailable, originals/source hashes unchanged. D-015 freezes the working visual baseline, not final visual acceptance. Historical implementation/QA detail: DEVELOPMENT, NEON_INFRASTRUCTURE, THREE_ENHANCEMENT, PROJECT_ASSETS and AUDIT_2026-10-12.

## Fresh validation — 2026-10-12

- `npm run check`: lint, strict typecheck, 33 unit tests in10 files, production build (23 routes).
- Installed Chrome full suite:58 pass /41 intentional profile skips. EN/RU axe on all9 reading routes, internal href resolution, case images and four Experience records; both locales ×9 routes ×375/768/1024/1440 overflow checks. Existing locale/keyboard/no-JS/Work/Neon/Lab/Contact/3D checks pass.
- Content-only desktop WebKit and Firefox: 2 pass each (axe, internal links, EN/RU routes and all four widths); these are not fresh full-engine 3D runs.
- Initial Home JS 152,774–153,377B, CSS 8,260B; initial images 12,854–36,674B, CLS 0, no external requests. Paint timings not reprofiled. Browser automation is not physical-device/field certification.
- Review captures: ignored `artifacts/phase5-content/README.md`; EN/RU Home/index/three cases/About/Experience, extra narrow Home views. Reduced motion gives stable reading captures; full Home includes technical native pin travel.

## Next action / STOP

Owner EN/RU editorial and attribution review. Then separately authorize bounded content/evidence refinement: detailed KGanimation/KOL/freelance facts, optional approved CV and sanitized useful workflow evidence. No automatic 5.8 layout review, CMS, deployment, visual polish or bot work.

## Gaps / risks / not implemented

- No public approved CV, institution expansion/residency institution, detailed freelance/KOL accomplishments or confirmed Pnlwise/Healthy public links; absent facts are omitted.
- Healthy older notes include contradictory future stack/scope; current overview is used only as documentation-backed context, not independent backend certification.
- Sample P&L, captured catalog counts, old targets and test participants are not revenue/traction. No users/customers/seniority invented.
- Lab runtime, CMS/Supabase/Drizzle/Admin/auth/agent/Audit Log/analytics/bot/payment integrations and external hosting are NOT IMPLEMENTED here. Noindex remains pending separate publication/SEO review.
- Six missing tablet/mobile screens; no iPad/iPhone model. Physical-mobile, actual Safari, cold/high-DPR and assistive-technology release QA remains.
- WorkHub began22 commits ahead with unrelated dirty files; only Portfolio summary is synchronized locally, never unrelated history pushed. Obsidian local writes do not certify iCloud replication.

## Memory / preview / delivery

Repository owns technical truth (DECISIONS through D-016, CANONICAL_CONTENT, architecture/development/source/unchanged spec). Preparation/audit are dated snapshots, not current phase gates. Exact Obsidian and WorkHub paths/resumption: MEMORY.md. The four Portfolio notes were read; product index/roadmap/content note reflect this block, Bot note remains Future/Backlog / NOT STARTED.

Local production preview: `npm run start -- --hostname 127.0.0.1 --port 3001`, then `http://127.0.0.1:3001/en` or `/ru`. No external deployment/provider selected. Main commit/push/CI and scoped WorkHub commit are verified/reported after delivery; no force push.
