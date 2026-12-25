# Vercel deployment correction — 25 December 2026

Vercel successfully compiled, type-checked and exported commit `bf54aca`, but failed during packaging (`NEXT_NO_ROUTES_MANIFEST`) because the Next.js preset looked for an internal routing manifest in the static `out` directory. The corrected `vercel.json` uses `framework: null` (Other/static-site preset), while preserving build commands, output directory, dependencies, security and review-indexing headers. A new Vercel deployment will validate the packaging.

---

# Production build validation — 25 December 2026

**Status: PASS (local production export). No deployment initiated.**

This supersedes the environment-limited build statements in the historical review below.

## Reproducible build
- Node.js 24.24.0, npm 11.21.3, Next.js 15.5.31, PostCSS 8.5.35.
- A clean `npm ci` from the checked-in lockfile succeeded; `npm run typecheck` passed; `NEXT_TELEMETRY_DISABLED=1 npm run build` exited 0.
- Next.js compiled without build/compiler warnings and generated the static homepage and 404 into `out/`. First Load JS reported by Next: 105 kB.
- `npm audit --omit=dev` reported 0 known vulnerabilities at verification time. The patched PostCSS override addresses the prior transitive audit findings.
- Vercel settings: Other (static-site) preset, Node 24.x, `npm ci`, `npm run build`, output `out`. No environment variables required.

## Actual compiled-export browser smoke test
- Served the real `out/` directory by local HTTP (no preview HTML substituted) and exercised it using headless Chromium.
- 320, 390, 768 and 1440px: no horizontal page overflow; headings, local logos and internal anchor targets present.
- Download links returned the exact static PDF/ZIP bytes and browser download completed; external JazzClub registration links use a new tab and noopener.
- All five explorer switches, unsafe-configuration warning, count and reset, and the mobile navigation toggle.
- No JS page errors, HTTP errors, third-party network requests, cookies or local/session storage entries during the test.
- HTML meta robots remains noindex/nofollow; disallow-all robots.txt and Vercel X-Robots-Tag configuration retained.

## Remaining pre-publication checks
- Vercel-hosted build itself has not been run; no project was deployed. Import the verified revision only after launch approval.
- Device-specific Instagram in-app, iOS Safari, Android and full screen-reader testing have not been performed. Validate the external registration form independently without submitting personal information.
- Keep the indexing restrictions during review. Existing screenshots belong to the original review previews, not the production-export browser smoke test.

---

# Historical review record (before production verification)

# Validation report — 24 December 2026

## Repository review

Read-only reference inspection: `Sasisampath/Buyer-Guidehttp.github.io` (design tokens, header patterns, local SVG logo) and `sksasikumar0712-cell/JAZZHQ-UPDATE-Chennai` (editorial cards, spacing, resource layout). Target `Sasisampath/Free-AI-Harness-Guide` existed but was empty at inspection. No remote writes performed.

## Verified in this environment

- Six `.ts`/`.tsx` source files parsed with the local TypeScript compiler, zero syntax errors.
- Four-page PDF checklist generated with ReportLab, rendered to page images and visually reviewed.
- All resource copy present in the standalone review build, including eight architecture parts, three fictional workflows, five explorer controls, six roadmap steps, FAQ, source references and community registration.
- SVG parses as XML and renders with browser screenshots.
- Standalone HTML review: Chromium (Playwright `set_content`) rendered 1440px desktop, 390px mobile, and 320px mobile views. No JavaScript page errors and no horizontal overflow (`scrollWidth == viewportWidth` for each).
- Explorer has 4 of 5 toggles enabled by default; disabling permissions changes the warning to `High risk — authorization controls missing`; reset returns to initial state. Mobile menu toggles.
- PDF file exists at the exact same path as the website download link.
- `noindex` enabled in Next metadata, preview document and Vercel header configuration; no cookies, analytics, third-party scripts, API calls or browser storage in app code.
- Sticky CTA is in the header, not a fixed bottom overlay.

## Not verified / deployment gates

- `npm install --offline` fails because the required packages are not in the local npm cache (`ENOTCACHED`). The container has no public npm registry access. Therefore `npm run typecheck` and `npm run build` have not been executed. TypeScript **syntax** was checked, but comprehensive type checking and a production bundle were not.
- The responsive browser screenshots are generated from `public/preview.html`, a standalone HTML implementation using the same CSS/content/interaction logic. They are not screenshots of a compiled Next.js build. Run a fresh browser and accessibility pass against `out/index.html` or the Vercel preview after installation.
- External registration form availability was not tested by automated navigation; the supplied URL is preserved exactly and uses `target="_blank" rel="noopener noreferrer"`.

## Required pre-publication tests

1. With internet-connected Node 20+, run `npm install`, `npm run typecheck` and `npm run build`.
2. Serve the `out/` directory and check desktop and mobile navigation, download, external registration and explorer behavior.
3. Run keyboard, reduced-motion, screen reader and mobile Safari/Instagram in-app browser checks.
4. Review technical claims with current primary docs; preserve the distinction between conceptual examples and security-enforced systems.
5. Keep the site `noindex` until internal review is complete. Obtain explicit approval before push/deploy.
