# Portfolio — free preview release checklist

Review: 2026-12-23. Local-only preparation, no hosting account or external deployment changes.

## Cloudflare target

Use a separate Cloudflare Workers Free preview (not a static Pages-only export). The current application has request-dependent `GET /` and `GET /language` handlers for Accept-Language, secure locale cookies and redirects. Dropping these to force a static export would regress validated behavior. Cloudflare's [Next.js guidance](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) recommends vinext; its [OpenNext adapter](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/) is another candidate if compatible with the pinned Next.js release. [Workers Free pricing](https://developers.cloudflare.com/workers/platform/pricing/) and [account limits](https://developers.cloudflare.com/workers/platform/limits/) apply; on 2026-12-23 the documented limits include 100,000 Worker requests per day, 10 ms CPU per HTTP request, 64 MiB Worker size and 25 MiB per static asset. Validate the actual adapter bundle and request CPU before deployment; do not enable a paid plan.

1. Owner reviews the actual EN/RU site and approved public contact channels; do not invent KOL/freelance outcomes or add unapproved CV/project URLs/screenshots.
2. Verify adapter compatibility in a disposable local copy; retain the existing `next build` entry point, route semantics, noindex/nofollow/robots, assets and security checks. Test the Workers preview runtime (`wrangler dev` or adapter preview), no upload. Check root locale resolution, `303` language choice and persisted cookie, deep links, 404, keyboard/no-JS and all routes/layouts; ensure asset and Worker bundle fit Free limits.
3. Obtain approval for an external preview and its audience. Use a dedicated project-scoped Cloudflare deployment identity or existing authorized session; do not share API tokens in chat. Create an isolated Worker preview on its free preview hostname, not a paid/custom domain, with `SITE_URL` matching that hostname. If the preview is private, restrict access before sharing. `noindex` and robots.txt are not authentication.
4. Run the same smoke QA on that exact host, verify no unintended private data or assets, and document the deployment identifier and rollback to the previous version. No production indexing, paid service, custom domain, CMS, analytics or public release until separately authorized.

The app does not require a database, CMS, paid hosting, a custom domain or a new external integration for the review.

## 25 December local adapter validation

- Candidate base `79901bbb101cd7f92734e967913154935ef520eb`; ported only the previous adapter commit `b338f9ad8418b2127a790f645fb144f8e5d259bb` (7 files, no public page or case data reverted). The approved integrated Product Hub fix, new captures and CMS domain remain intact.
- `npm ci`, `npm run check` (46 unit tests, lint/typecheck, 23 routes), and OpenNext 1.21.2 Worker build passed. Fresh npm audit: 0 reported vulnerabilities across dependencies. Local Wrangler 4.177.0 dry-run: 6,284.19 KiB uncompressed, 1,293.63 KiB gzip, far below the 64 MiB uncompressed cap; largest emitted static file 379,578 bytes. No upload or account mutation.
- `npm run test:worker` passed: 18 EN/RU pages, language redirects, cookie attributes, redirect safety, 400/404, canonical preview origin, security and noindex headers. New `npm run test:worker:hub` passed against the actual local Worker runtime: RU phone viewport, four layer taps, Products reveal and stable geometry, Escape focus, Pnlwise link and no page errors. Use normal installed Playwright Chromium or pass PLAYWRIGHT_CHROMIUM_EXECUTABLE for a separately installed compatible test browser.
- The restricted cloud shell could not enumerate host interfaces; a temporary synthetic loopback-only interface fixture was used for the Wrangler process (not committed or part of deployment). No live network or provider credentials were involved. Local responses succeeded; wall times are not hosted CPU measurements. The production CPU limit of 10 ms per HTTP invocation and real-world traffic/account quotas remain unverified on an actual hosted Worker.
- Official current [limits](https://developers.cloudflare.com/workers/platform/limits/) and [pricing](https://developers.cloudflare.com/workers/platform/pricing/) confirm the documented Free sizing and CPU/request limits. [Worker-wide Access](https://developers.cloudflare.com/workers/configuration/cloudflare-access/) can protect all URLs for this one Worker and its assets; verify the actual configured owner allow-list and anonymous denial of HTML, static files, version/preview URLs, and any alternate hosts. Keep `workers_dev=false`, `preview_urls=false` until the isolated deployment is protected. Never change account-wide Access or other existing projects.
- Hosted preview is NOT created. Next: owner-authorized audience and existing scoped Cloudflare access, verify free account, apply Worker-specific restriction before exposing URL, run authenticated/anonymous and real iPhone checks. If the 10 ms limit is exceeded, optimize or evaluate a static/edge-locale alternative before any paid plan. No paid account setting or public indexing.

Local reproduction on a connected development machine:
```sh
SITE_URL=http://127.0.0.1:3197 npm run build:worker
npm run preview:worker
# In another shell:
npm run test:worker
npm run test:worker:hub
```
