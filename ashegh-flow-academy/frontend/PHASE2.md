# Phase 2 migration candidate

Actual React JSX with strict TypeScript for the dashboard's 12 chapter tiles, gallery's 12 schematic charts and flashcard workspace (review, browse, Feynman, search, grade, due scope). Existing learning progression and scheduleCard contracts are bridged unchanged; no new DB or private content.

Five-width Chromium local QA passed for baseline and candidate: 320/360/390/768/1280, dashboard/gallery counts, review grade persistence, browse, temporary Feynman note, search, Space reveal, due scope, previous risk/prompt checks, no horizontal overflow and zero JavaScript errors. Scoped axe labs zero. All six pre-existing regression scripts passed.

Performance HOLD: idle React dashboard runtime increases initial decoded resource total (417468 → 723966 bytes, lab bundle still excluded), single-run LCP/CLS not improved; desktop CLS 0.318. Do not claim speed gain. Field INP NOT_RUN. Next: remove legacy imperative shell/lesson/replay/research/two-sided and port state contracts, optimize initial rendering, run full acceptance before merge. Existing private academy unchanged.
