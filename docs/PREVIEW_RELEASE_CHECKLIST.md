# Portfolio — free preview release checklist

Review: 2026-12-23. Local-only preparation, no hosting account or external deployment changes.

## Cloudflare target

Use a separate Cloudflare Workers Free preview (not a static Pages-only export). The current application has request-dependent `GET /` and `GET /language` handlers for Accept-Language, secure locale cookies and redirects. Dropping these to force a static export would regress validated behavior. Cloudflare's [Next.js guidance](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) recommends vinext; its [OpenNext adapter](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/) is another candidate if compatible with the pinned Next.js release. [Workers Free pricing](https://developers.cloudflare.com/workers/platform/pricing/) and [account limits](https://developers.cloudflare.com/workers/platform/limits/) apply; on 2026-12-23 the documented limits include 100,000 Worker requests per day, 10 ms CPU per HTTP request, 64 MiB Worker size and 25 MiB per static asset. Validate the actual adapter bundle and request CPU before deployment; do not enable a paid plan.

1. Owner reviews the actual EN/RU site and approved public contact channels; do not invent KOL/freelance outcomes or add unapproved CV/project URLs/screenshots.
2. Verify adapter compatibility in a disposable local copy; retain the existing `next build` entry point, route semantics, noindex/nofollow/robots, assets and security checks. Test the Workers preview runtime (`wrangler dev` or adapter preview), no upload. Check root locale resolution, `303` language choice and persisted cookie, deep links, 404, keyboard/no-JS and all routes/layouts; ensure asset and Worker bundle fit Free limits.
3. Obtain approval for an external preview and its audience. Use a dedicated project-scoped Cloudflare deployment identity or existing authorized session; do not share API tokens in chat. Create an isolated Worker preview on its free preview hostname, not a paid/custom domain, with `SITE_URL` matching that hostname. If the preview is private, restrict access before sharing. `noindex` and robots.txt are not authentication.
4. Run the same smoke QA on that exact host, verify no unintended private data or assets, and document the deployment identifier and rollback to the previous version. No production indexing, paid service, custom domain, CMS, analytics or public release until separately authorized.

The app does not require a database, CMS, paid hosting, a custom domain or a new external integration for the review. No adapter has been installed or compatibility-certified by this checklist.
