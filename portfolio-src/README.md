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
