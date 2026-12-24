# Decisions

Durable decisions are recorded here. Proposed changes that materially affect UX, architecture, security, scope, or cost require owner confirmation before implementation.

## D-001 — Preserve Portfolio 2023 with an immutable tag

- **Date:** 2026-10-06
- **Status:** Accepted
- **Decision:** Tag commit `0ff4ec1` as `portfolio-2023` and publish the tag before replacing the `main` working tree.
- **Reason:** Preserve the full historical site and Git history while continuing Portfolio 2026 in the same repository.

## D-002 — Continue Portfolio 2026 on the existing main history

- **Date:** 2026-10-06
- **Status:** Accepted
- **Decision:** Build Portfolio 2026 on `main` after the archival tag. Do not create a separate code copy or rewrite remote history.
- **Reason:** GitHub must remain the single source of truth from the bootstrap phase.

## D-003 — Keep Phase 0 dependencies minimal

- **Date:** 2026-10-06
- **Status:** Accepted
- **Decision:** Install Next.js, React, TypeScript, Tailwind CSS, Biome, and Vitest only. Add Motion, Three.js, React Three Fiber, Drei, Supabase, Drizzle, and PostHog when their implementing phases begin. Biome replaced ESLint during bootstrap to avoid the vulnerable dev-only glob dependency chain.
- **Reason:** Reduce initial dependency surface and avoid unused heavy runtime packages.

## D-004 — Separate repository memory from WorkHub control-plane memory

- **Date:** 2026-10-06
- **Status:** Accepted
- **Decision:** Keep detailed technical state, architecture, decisions, and development rules in this repository. Keep only cross-project status, next actions, blockers, risks, and links in WorkHub.
- **Reason:** Follow the existing WorkHub single-source and project-isolation model without duplicating technical documentation.

## D-005 — Preserve provider portability through boundaries

- **Date:** 2026-10-06
- **Status:** Accepted
- **Decision:** Keep analytics and infrastructure integrations behind project-owned modules and avoid host-specific application design where practical.
- **Reason:** The production host is intentionally undecided until cutover analysis.

## D-006 — Require locale prefixes on every public page

- **Date:** 2026-10-06
- **Status:** Accepted by owner
- **Decision:** All public pages use `/{locale}/...`, including `/en` and `/ru` Home. EN is the primary content locale; EN and RU ship in v1. Adding KG requires locale configuration and translations, without a routing redesign.
- **Resolution:** `/` uses a saved explicit selection first, then browser language preferences, then EN. A directly visited prefixed URL always renders that locale. Geolocation is never used for language selection.
- **Persistence:** A first-party locale-preference cookie stores an explicit switcher selection for one year. Switching preserves the current public path; unknown locale values are rejected.
- **SEO:** Localized pages have self-canonical URLs and reciprocal EN/RU hreflang alternatives; `x-default` points to the EN content URL. A deployment-provided site origin supplies absolute URLs. Unpublished skeletons and previews remain noindex.
- **Reason:** Predictable shareable URLs, stable SEO, respect for explicit preferences, and an extensible locale architecture.

## D-007 — Validate the complete Home interaction model in Phase 2

- **Date:** 2026-10-06
- **Status:** Accepted by owner in the Phase 2 request
- **Decision:** Phase 2 includes desktop/eligible-tablet sticky Selected Work as well as the mobile interaction prototype, bringing this validation forward from the baseline Phase 3. One persistent device surface serves all projects; narrow/short viewports use an active-project touch showcase instead of sticky narrative.
- **Implementation boundary:** Use native scrolling, CSS/SVG and small React client boundaries. Final R3F models, persistence, analytics and provider selection remain deferred. No new runtime dependency is required.
- **Content:** Screens are explicitly labelled placeholders, Lab records are temporary concepts, and unconfirmed contact destinations must not be invented.

## D-008 — Polish the accepted interaction architecture with audited assets

- **Date:** 2026-10-06
- **Status:** Accepted by owner in the Phase 3 request
- **Decision:** Preserve Phase 2 interactions and one persistent project/device scene. Add only verified device imagery; missing variants remain labelled placeholders. Selected source paths, hashes, privacy exclusions and replacements are in `PROJECT_ASSETS.md`.
- **Visual language:** Near-black continuous canvas; object-local violet/blue light. Hub stays rounded rectangular with restrained depth/perspective and a visible-active connection pulse. Contact is a distinct circular 180° upward fan (scaled radius on mobile), sequential open/reverse close. Lab remains a quieter horizontal exploration strip.
- **Journey:** Neon Path runs through interior composition: Hub → behind device → under Lab → Contact. Text masks and opaque foreground objects/controls occlude it; it is never a viewport-edge border. Native scrolling and reduced-motion fallback remain intact.
- **Confirmed channels:** Telegram `https://t.me/to4ka_gr`, LinkedIn `https://www.linkedin.com/in/dmitrii-nadtochii`, GitHub `https://github.com/Dmitrii-front`, Email `mailto:d.nadtochii.dev@gmail.com`. No public phone/WhatsApp.
- **Delivery boundary:** Preoptimized static WebP/srcset, no runtime image provider. No Three.js/R3F, Motion, CMS, analytics or paid hosting commitment in Phase 3. Phase 4 requires a separate owner task and 3D/performance budget.

## D-009 — Limit public device choices to verified assets

- **Date:** 2026-10-06
- **Status:** Accepted by owner in Phase 3.1; Phase 3 architecture accepted
- **Decision:** Derive device availability from the audited project screen manifest, equally on mobile and desktop. Pnlwise/Healthy offer only MacBook; Portfolio has a neutral project fallback without a hardware frame or device controls. Keep preferred device selection separate from project selection, resolving to an available variant only; adding verified tablet/mobile records must not require section layout changes.
- **Polish boundary:** Independently tune mobile/tablet/desktop broad S-like Neon geometry; retain brightness, occlusion, scroll illumination and reduced motion. Desktop device presence +10–15% where space permits, step length −10–15%, slightly smaller gap. Lab uses one restrained inline SVG glyph family. Do not redesign sticky navigation, Contact or temporary Hub/device surfaces; no final 3D in Phase 3.1.

## D-010 — Enhance only Hub and device with optional WebGL

- **Date:** 2026-10-06
- **Status:** Accepted scope by owner in Phase 4; implementation policy
- **Decision:** Phase 3.1 is the accepted visual/interaction baseline. Lazy Three.js/R3F/Drei replace only Hub module surfaces and the persistent DeviceShowcase rendering boundary. DOM controls/content, sticky selection, Lab, Contact and SVG Neon geometry do not change.
- **Assets:** Project-owned procedural rounded modules and unbranded laptop; no downloaded models/HDRs. Only the audited Pnlwise/Healthy desktop WebP assets become screen textures. Portfolio remains neutral; missing variants remain unavailable.
- **Quality:** HIGH on fine-pointer desktop ≥1200px with reported ≥8 cores (DPR capped 1.5); STANDARD on other capable devices (DPR 1), including unknown CPU capability. FALLBACK for reduced motion, Save-Data, reported ≤2 CPU cores/≤2GB memory, absent WebGL2 or scene failure. Missing memory hints do not imply weakness; these conservative signals are not a GPU benchmark.
- **Loading/failure:** Meaningful CSS/static visuals remain until lazy scenes draw successfully, including after live reduced-motion resume. Load after essential UI and near each scene; catch chunk/initialization/draw/context failures locally, guarding before the first GPU draw. Hidden scenes pause; Hub idle is limited to 30Hz HIGH / 15Hz STANDARD while visible, device renders on demand with short settling/texture transitions. No full-page WebGL or provider dependency.
- **Verification:** Compare essential route JS separately from deferred 3D bytes; measure initialization/CLS/long tasks locally. Keep existing initial-content budgets; record the additional deferred cost transparently. Physical-device/field performance remains a release check.

## D-011 — Separate journey light from layout and scroll geometry

- **Date:** 2026-10-06
- **Status:** Accepted scope by owner in Phase 4.1; Phase 4 technically accepted
- **Decision:** Scroll tracks, section/narrative wrappers, padding, interaction areas and transparent canvas bounds are not Neon occluders. Journey anchors continue using stable document layout; actual foreground surfaces provide visual occlusion independently through alpha compositing. Remove wrapper-sized SVG masks and opaque backgrounds from invisible control/label/fallback regions. Keep opaque device pixels, Hub surfaces, Lab foreground and circular Contact controls above the SVG; no per-pixel WebGL readback or duplicated model silhouette.
- **Light:** Keep approved responsive curve geometry. Layer a thin core, close inner halo and low-opacity ambient halo; bound blur to small curve segments and the travelling scroll-energy pulse, never a page-sized filter. Reduced motion uses static light without a travelling pulse.
- **Boundary:** No changes to selection/sticky behavior, scroll-track heights, Home composition, 3D models, locale or later-phase infrastructure. Future sections must distinguish layout/scroll bounds, visible content and intentional occlusion.

## D-012 — Neon curvature and internal energy refinement

- **Date:** 2026-10-06
- **Status:** Owner-requested Phase 4.1 visual correction
- **Decision:** Refine the recognizable responsive journey itself, not stroke joins: distribute reversals with larger radii and continuous tangent/curvature. Preserve independent mobile/tablet/desktop composition and document anchors. Supersedes D-011's frozen curve geometry only.
- **Light:** Increase perceived thickness primarily through blended inner/ambient diffusion, not a thicker sharp core. Replace the travelling point/short stroke with a long feathered gain in the existing path's illumination; no separate head, dot or capsule. Reduced motion remains static.
- **Boundary:** Preserve foreground-alpha occlusion, bounded local filters, section geometry, models and interactions. No deployment or later phase.

## D-013 — One pinned Work scene and verified Portfolio capture

- **Date:** 2026-10-06
- **Status:** Owner-authorized Phase 4.2
- **Decision:** Pin the entire Selected Work presentation with CSS sticky and a native scroll track; progress selects one visible narrative in the persistent device scene. Direct controls and Hub destinations synchronize with that progress. Compact/short windows retain native flow and swipe/controls; no wheel interception or smooth-scroll engine.
- **Assets:** All three projects retain the same unbranded MacBook. Add a real, provenance-recorded desktop capture of the current local Portfolio 2026 Hero, not an invented responsive screen. This explicitly supersedes D-009/D-010's neutral Portfolio fallback for this newly verified desktop asset. Missing tablet/mobile assets stay unavailable; originals remain unchanged.
- **Neon:** A single logical curve uses independently composed responsive stations. Its Work portion shares the pinned scene's coordinate space rather than stretching through invisible scroll distance; before/after portions remain in document flow. Only actual foreground alpha occludes. Separate the global Hero arc from local Hub connectors, soften/thicken diffusion and strengthen the headless energy envelope. This supersedes earlier frozen document-anchor/section rules only within the authorized scope.
- **Contact:** Reduce only the open Close surface by 20–25%, retaining its hit area, fan geometry and dismissal/focus behavior.
- **Boundary:** No model redesign, new dependencies, later phase or deployment/provider integration. Await visual acceptance after QA, memory sync and coherent GitHub commit/CI.

## D-014 — Repair the verified three-layer memory references

- **Date:** 2026-10-12
- **Status:** Owner-authorized audit/documentation scope
- **Decision:** Repository owns code-adjacent technical truth; the registered iCloud Obsidian vault owns Portfolio product reasoning/ideas/roadmap; separate WorkHub owns cross-project operational summaries. Exact verified paths and resumption rules: `MEMORY.md`. No technical-document mirroring or large migration.
- **Finding:** No dedicated Portfolio vault notes/mirror existed at audit entry. Earlier repository/WorkHub updates do not establish prior Obsidian use. The audit creates only an index, roadmap and dedicated future idea; writes are verified from filesystem, not assumed from app presence.
- **Future idea:** Telegram Portfolio Bot stays BACKLOG / NOT STARTED, with shared controlled content across Website / Admin-CMS / Bot / AI Agent as a future consideration. No transport/schema/provider choice, code, credentials, API calls or active implementation task is authorized.
- **Boundary:** Phase 4.2 visual acceptance remains the next owner action. No Home changes, dependencies or later development phase.

## D-015 — Freeze the working visual baseline and prioritize content

- **Date:** 2026-10-12
- **Status:** Accepted strategy from owner; Phase 5 architecture/content proposals still await approval
- **Decision:** Pause visual polishing after Phase 4.2. Preserve/reuse Hero, Hub, Selected Work, MacBook, Lab, Contact, Neon and responsive/3D foundations as a frozen working visual baseline, not necessarily the final design. This is not rejection or final visual acceptance.
- **Reason:** Presentation details consumed time before the Portfolio had complete information architecture, real content and credible case studies. Complete the information product first; eventual layout/design should adapt to its verified content.
- **Priority:** Structure → information architecture → real content → useful assets → complete working public site → distribution/layout review → final visual polish. Supersedes D-013/D-014's visual-acceptance-first next-action gate; does not erase their implementation/quality rules or historical pending acceptance.
- **Boundary:** This request authorizes analysis/planning/documentation only. No Phase 5 implementation, application changes, Neon work, dependency installation, CMS/Supabase/Admin/analytics/bot or production indexing. `PHASE_5_CONTENT_ARCHITECTURE_AUDIT.md` contains the proposals and consolidated questionnaire; a later explicit task is required to implement them.

## D-016 — Canonical public content from approved facts

- **Date:** 2026-10-12
- **Status:** Owner-authorized Phase 5.0 / 5.1 implementation, not approval of later stages.
- **Decision:** Extend typed static Project records and add focused Profile/Experience/case narratives, not a CMS/content framework. Shared roles/dates/IDs/assets/contacts have one owner; EN/RU narrative fields have no silent English fallback. Home uses concise projections; long case bodies stay in server routes.
- **Facts:** Owner-confirmed positioning/background/education, four technology Experience entries, product roles/dates/team boundaries and honest AI-assisted Portfolio attribution. Dentistry belongs About/Education; KGanimation/KOL is one record; freelance stays minimal. Evidence/omissions: CANONICAL_CONTENT.md.
- **Claims:** Healthy is an almost-complete unlaunched MVP with test participants, not traction. Pnlwise technical implementation is source-backed, not revenue/customers/Live payment readiness. Screenshot counts/sample P&L and targets never become metrics. Lab stays concepts. Private/unknown/future facts are not public payloads.
- **Boundary:** Preserve D-015 visual baseline; copy-only USER NEEDS avoids implied adoption. No Neon/Hub/Work/3D/Contact design/behavior changes, dependencies, CMS/database/auth/analytics/agent/bot/provider or indexing activation. Cases ready for owner editorial review, not launch-certified. STOP after QA/memory/Git delivery.

## D-017 — Bounded design refinement, real responsive project evidence

- **Date:** 2026-12-23
- **Status:** Owner explicitly authorized bounded visual/functional polish of the established portfolio, superseding D-015's visual freeze only for this work.
- **Decision:** Retain the near-black palette, type, global native-scroll composition, Hub, Contact, and one persistent Work scene. Keep the continuous neon path clear of the main heading, soften its origin, use arc-length sampling cached at geometry changes, and preserve reduced-motion/static fallback. Scale the visible device subtly without changing layout geometry.
- **Devices:** Own procedural MacBook, landscape tablet and portrait phone frames; actual per-device project screenshots only. Pnlwise and Portfolio have verified adaptations; Healthy remains desktop-only until real assets are available. No generated project UI, missing-asset disguise or fabricated achievements.
- **Lab:** Keep concepts distinct from shipped products; native details expose one exploratory question and navigation buttons reflect scroll boundaries.
- **Release boundary:** No production publication, CMS, new runtime packages or indexing; separate candidate branch and local preview for owner review.

## D-018 — Interactive sculptural Product Hub

- **Date:** 2026-12-24
- **Status:** Owner approved the illustrated four-layer visual concept and requested motion plus individual interactive elements.
- **Decision:** Replace the five disconnected rectangular nodes with one native 3D assembly: faceted violet idea crystal, recessed machined development frame, dark glass AI network layer, and graphite foundation for people's needs. A thin shared axis links the four; localized lighting, annotations and existing palette remain. The illustration was a visual direction, not a promise of pixel-exact photorealism.
- **Interaction:** Entire layer zones and labels are accessible buttons. Hover/focus/tap/click reveal the existing bilingual description, highlight and subtly lift the selected part; Products opens the existing featured-project destinations, Escape closes and restores focus. Retain native scroll, one optional demand-driven Canvas, low-power/WebGL-failure and reduced-motion vector fallback.
- **Boundary:** Keep Hero typography, background, Neon geometry, remaining sections, project data, deployment and dependencies unchanged. Isolated review branch only; visual acceptance of the implementation and physical-device QA are pending.
