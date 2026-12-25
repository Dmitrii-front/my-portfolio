# Portfolio 2026 — CMS foundation proposal

This is the next autonomous engineering slice after the integrated public candidate. No database, production account, provider subscription or authentication is created by this document. The Product Hub and public pages stay usable if the editor is unavailable.

## One canonical content boundary
Use the existing Project, CaseStudy, Profile, Experience, Lab and screen manifest data as the initial deterministic seed. Do not create a second public copy of project facts. Extend the catalogue model so projects can be added without code edits, while preserving stable IDs, unique locale-independent slugs, explicit ordering and featured status. Each localizable fact requires both locales for publication. Store verified asset references and accessibility metadata; never turn sample financial values or test users into business metrics.

Start with versioned aggregates rather than a general page builder. A read-only adapter serves the last approved published version. A distinct editor repository holds drafts, with revision checks to prevent lost updates. Keep original static content as a safe bootstrap/rollback, not another independently edited CMS. Add DB and provider adapters only after local contracts and tests work.

## Draft/publication contract
- Draft save validates data but cannot change public pages. Only the owner can publish; show changed entities/fields and require explicit publication separate from Save.
- Publish validates all required EN/RU content, unique slugs, approved links, media references/rights, no missing image variants, and no draft-only data. Build or materialize an immutable published version, atomically replace the active pointer only after validation; last valid version remains available through editor failure.
- Rollback chooses an earlier immutable approved version (no deletion) and logs the actor and version; test restoration.
- Public read exposes the published projection only, not the draft, editing metadata, audit actor identities or private asset references. Keep noindex on preview.

## Roles and trust boundaries
- Owner authentication with server-side authorization and MFA for sensitive operations. Do not reuse SUNMAX database, accounts or service credentials. Verify the chosen provider's current docs, isolation, available free quota, email delivery, storage and backup before any connection.
- Agent credential separate from human session: read approved data, draft create/update, tightly scoped media proposal. No publish, delete, role changes, provider settings or access secrets. Revocable, hashed where applicable, rate-limited; never send service keys or tokens to browser.
- Every mutation carries actor, operation, entity ID, revision, timestamp and outcome. Logs are server-side append-only; never record secret values or private document contents. Authorization and revision checks must be enforced on server, not just hidden UI buttons.
- If using baseline Supabase/Postgres, inspect current Auth, RLS and Data API rules; least-privilege grants, policies scoped by verified owner identity, storage private-by-default. Do not grant anon/auth broad write or expose auth/session internals. Use separate local project/test database, synthetic content and negative authorization tests. Determine ongoing cost before live provisioning.

## Store media efficiently
Accept only validated raster formats and bounded dimensions/size; decode and re-encode WebP, strip EXIF, store immutable versioned derivatives. Never publish unsigned or draft-only uploads. Asset manifest identifies desktop/tablet/phone and dimensions/alt in each locale; unknown variants remain unavailable, not invented. Limit initial size/count; storage quotas and backup measured before provisioning.

## Sequence, acceptance, and owner involvement
1. Pure domain validators and draft/publish/rollback test fixtures, separate from public pages. Tests: invalid locale, duplicate slug, stale revision, missing media/alt, agent forbidden publish/delete, owner publish, immutable last good snapshot survives invalid draft.
2. Local synthetic editor: Overview, Projects/edit, case narrative fields, EN/RU, order, media selection and separate preview/publish. Serve with no external credentials and no actual public action. Test keyboard/mobile and realistic work flow.
3. Provider-backed isolated preview after reviewing free quota, auth+MFA, server-side validation, RLS/permissions, backups, and failed publish rollback. Never expose private drafts or activate public indexing. Owner account setup/passwords/MFA, production provider decision and public launch require owner participation; ordinary local code and tests do not.
4. Analytics: minimal first-party event vocabulary from spec and adapter using synthetic local test events first (page view, project/case/device, contact click). No fingerprinting or secret/PII fields. Choose provider and retention only before external connection, after cost/privacy review.

Acceptance: content can be edited without code, owner controls releases, agent cannot publish, public site remains accessible from last valid snapshot, and all relevant unit/integration/E2E/security checks pass. Pending CV, experience details, actual client-project permission and production release are editorial decisions, not blockers for synthetic implementation.

## 25 December implementation checkpoint

`src/lib/cms/project-catalogue.ts` implements the initial project/case/screen aggregate against an in-memory repository; `project-seed.ts` bootstraps from the same canonical modules. The public app is deliberately untouched. Tests exercise separate draft/save/publish, ordering and featured status, optimistic draft and release revisions, stable slug/ID, no physical deletion, owner-only archive/publish/rollback, immutable copied snapshots, bilingual content, known device variants, approved screen/link references, unknown field rejection, and metadata-only mutation audit. Rollback creates a new immutable release to avoid a stale version collision.

This is a testable domain prototype, not production security. Actor objects are trusted internal context, never an HTTP input. Before exposing any route, implement strict runtime request parsing, verified authentication/MFA, scoped and revocable credentials, transaction isolation and database-backed append-only audit with entity/diff metadata. Media review policy is a separate trusted boundary; adding a new gallery asset requires a review adapter, not a flag supplied by an agent. Projects referenced by existing Profile/Experience cannot be archived until those relationships can be updated as part of the same valid snapshot. The synthetic editor and public read adapter remain next; no provider or external persistence was activated.


## Isolated local editor checkpoint — 25 December

Run `npm run cms:demo` from the checked-out candidate and visit http://127.0.0.1:4317. Vite binds only to loopback, separate from the public Next.js build. The UI uses `editor-demo-fixture.ts` and the same in-memory catalogue aggregate, but never loads the production catalogue or actual project screenshots. The explicit owner is a synthetic internal actor, not a real session. The browser never authenticates, calls a provider or writes anything outside its in-memory state. Reload resets all changes.

Workflow: select a project → edit RU/EN basics or case text → review the available fictional device placeholders/alt → change order or featured/archive → compare draft and previous release → save draft → inspect changed fields and confirm publication → rollback to an earlier release as a new version. The last valid release stays visible when validation rejects incomplete bilingual text. Desktop and mobile include keyboard navigation, named controls and mobile jump links. The local simulator does not create real projects, upload images, persist data or publish the actual website; those remain separate server work.

`npm run test:cms:browser` covers desktop and phone happy-path, invalid translation, available device controls, keyboard Escape, overflow and axe. The full domain tests still enforce owner/agent restrictions and immutable snapshots. No exposed role switch, admin path, provider or real credentials. Before even a private real editor, implement authenticated server-side actor derivation, transaction isolation, strict schema parsing, reviewed media, append-only audit and scoped revocable agent credentials; never ship the simulator as a public route.
