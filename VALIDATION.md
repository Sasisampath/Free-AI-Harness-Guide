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
