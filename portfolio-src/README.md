# Portfolio static frontend migration

Source for the owner's existing public portfolio, not another site or database. Astro 7.5.3 static generation, React 19.3.1 build-time control component, TypeScript 7.1.2 and a scoped Tailwind 4.3.5 utility layer. All published URLs remain. The homepage's existing section content is split into individually editable fragments; 11 secondary pages share an Astro layout and static route pipeline. Existing working secondary-page JavaScript and media stay byte-identical where possible to avoid unnecessary regressions. Future behavior can migrate from the compatibility fragments incrementally.

**Architecture:** Atlas frontend-react-ts with a static/SEO adaptation. React produces static control markup; the tiny interactions use typed DOM enhancement, because loading the full React hydration runtime for three existing buttons would increase client JavaScript by approximately 200 KiB. No new browser storage, backend, database, tracker, or external runtime dependency; Tailwind preflight is intentionally excluded so the approved appearance stays unchanged. The separate Ashegh Flow Academy directory is not part of this migration.

```sh
npm ci --ignore-scripts
npm run check
npm run build
npm run stage     # updates exactly 12 public HTML pages and referenced build assets in parent
npm test
npm run verify    # checks checked-in published files exactly match build output
```

GitHub Pages continues to serve the generated root files and preserved assets, rather than deploying the source tree's build folder as a replacement for unrelated shared routes. The root site's existing Pages publication mechanism is unchanged. Generated assets use a dedicated namespace to prevent path collisions. Do not edit the generated HTML by hand; re-run the build and staging script.

Baseline public commit: `4adb706769e76f7e31994952e2a7eab951652df6`. The stage manifest is an explicit 12-route allowlist, and parity tests cover all 167 existing anchor occurrences, including 65 on the homepage. Ten secondary pages lacking canonical tags receive their existing public canonical URLs. All 28 recorded non-page/media assets retain exact SHA-256. Existing 14-URL host sitemap and 40-title library are preserved. No new private content added. Browser/keyboard and performance evidence is required before merge. Local browser tests remain NOT_RUN because Chromium was not installed and the official Playwright binary download failed; the hosted PR browser gate is the acceptance path. Local build, typecheck, 14 test cases, and staged output verification passed. Static byte counts are not Core Web Vitals.

Rollback: leave main live until PR gates pass; if a later deployment regresses, revert the migration commit/merge on the existing Pages repo without changing the Academy subtree or prior approved assets. Re-check the 12 URLs after rollback.

## Build dependency security maintenance

The initial live migration's lock reported 2 high and 4 moderate package findings in the Astro 7.5.3 → SVGO 4.1.0 → css-select/css-what/domutils chain. The underlying reports are parser/selector processing scope escape or availability concerns: [css-what scope injection](https://github.com/advisories/GHSA-4x64-245j-54h4), [domutils excessive CPU](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), [domutils feed multiplication](https://github.com/advisories/GHSA-67qx-9g9r-35qr). The published portfolio contains only static files and no request-time SVG parsing, server, or uploaded SVG input. The advisory affects the build toolchain; it is not evidence that the site was exploited.

Pinned, narrowly scoped SVGO overrides select css-select 7.0.0, css-what 8.1.0, domutils 4.1.2. These override the upstream declared major-version ranges; do not generalize to other projects without testing. The framework versions remain unchanged and no blind forced downgrade is used. A benign SVG style/selector regression fixture and existing full static parity tests are required. The CI audit blocks high-severity findings. Review the overrides when upstream SVGO supports patched ranges; audit snapshots are time-dependent, not a blanket security certification.

2026-12-28 security-patch local evidence: clean `npm ci --ignore-scripts --no-audit --no-fund` succeeded; both full `npm audit --json` and `npm audit --omit=dev --json` returned exit 0 with zero reported findings. Patched lock SHA-256 `db50ff759f9957e4094aacc6c6b0d8a57dbd78e4edb6531d776404071c3b8dbe`. Astro build, TypeScript, 15/15 static + SVG tests, and exact 13/13 generated output artifacts verified unchanged from the live baseline. No HTML, CSS, JS, media, sitemap or unrelated Academy source is modified by this patch. Hosted browser regression remains the release gate.
