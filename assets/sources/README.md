# Portfolio desktop source

`portfolio-desktop.png` is a real local `/en` viewport capture of Portfolio 2026 at commit `520c9618e91147ce3954ede51c13b86d77042ffa`, captured 2026-10-06 with installed Chrome, 1920×1106 CSS px, DPR 1 and the supported reduced-motion preference. Public Home UI only; no browser chrome, private data, editor, debug overlay or fabricated device layout. No recursive Portfolio device appears in the captured viewport.

Owner authorized this current-site source in Phase 4.2; it is not evidence from the historical screenshot archive. Project-owned UI/capture. Original PNG remains unchanged. SHA-256: `5ae2a4764b0f1750f7ebe7412fc2a98fe9118ed151153f38441aaa6e0086e764`.

`node scripts/portfolio-capture.mjs NEW_PATH.png` captures a new candidate from a running local production server without overwriting an existing source. Review/re-audit and explicitly update the source hash before replacing assets. `npm run assets:prepare -- --portfolio` reproduces the three WebP derivatives offline without needing the external Pnlwise/Healthy archive.


## 2026-12-23 responsive captures
The four new PNGs are actual public Home page captures, not rendered mockups. Pnlwise source commit `18bd76e11e9d7082917c6945a2b3fcc958594d8b`; Portfolio baseline commit `fc0fa0529a04728d1fdc6fc1c98e4ef81039b1b2`. Each tablet 1536×1152 and phone 780×1688 is visually reviewed. Hashes/dimensions and exact derivative widths are recorded in `scripts/responsive-assets.mjs`. No real account, financial document, medical information or secrets are present. Healthy remains at its existing audited desktop source.

## 2026-12-24 integrated candidate
The portfolio self-case now uses a fresh, visually reviewed real /en Home viewport from integrated candidate 48ccc5ca06d56be5bf215e9783f53093dffb5229 (Chromium 153 headless, reduced-motion supported vector representation). Desktop: 1920×1106 CSS px, DPR 1. Tablet: 768×576 CSS px, DPR 2. Mobile: 390×844 CSS px, DPR 2. No display recreation, synthetic project UI or recursive device preview. Separate original sources retained unchanged. New SHA-256:

- portfolio-integrated-desktop.png: 656f0f2c1001663bbcfc6d391b8c20cd4b8cff2e7756173c7dca4ad25e2c5313
- portfolio-integrated-tablet.png: 373dc867a66f5f8c578c42d7e15c4428a8096afc391fa8ad13279dfd68440e06
- portfolio-integrated-mobile.png: 612c3b1fd5bac941a751b7a2553f9d01cbed99fbf6ad559024867439daabe2cb

Current Portfolio derivatives: npm run assets:prepare -- --portfolio and node scripts/responsive-assets.mjs --portfolio. Earlier Pnlwise/Healthy images unchanged.
