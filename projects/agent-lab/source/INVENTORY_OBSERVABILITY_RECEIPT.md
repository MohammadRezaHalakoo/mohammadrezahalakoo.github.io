# ERP inventory observability candidate (2027-01-02)

**Scope:** existing Agent Lab > Agent loop > Evidence. Source-only DRAFT, not live page. No external API or production ERP data. Uses the existing public ERP chapter 04 inventory link. Actual counts are synthetic: 12 ledger − 10 physical = 2 to investigate; no cause claim.

Four selectable scenarios: complete evidence; missing evidence; denied write (before any fixture call); invalid quantity/schema. Route → Policy → Read → Verify → Report, with trace IDs, parent IDs, one accountable owner, and evidence references. A denied or insufficient-evidence scenario has no variance claim. Real billed tokens, latency and cost remain unknown/null, not zero. The fixture read count is explicitly an educational count, not live calls.

The module's 10 tests executed on Node 24.24.0 by importing the same source through a percent-encoded data URL (read-only host). All 10 passed; first attempt had shell import quoting failure, corrected without module changes. This is bounded engine acceptance only. React/TypeScript build, browser keyboard/mobile/RTL/dark/light, exact generated artifacts, hosted CI and publish: NOT_RUN. Do not merge on this receipt. Next: build with existing lockfile, verify native browser matrix/reduced motion and Pages bytes, then publish only after gates. No external calls, money, live ERP writes, production or model performance claim.

## CI byte-parity repair
Original hosted run 53282377582, job 165007812242: dependencies install and 24/24 unit tests + TypeScript/client+SSR build PASS; exact public route output FAIL (dist/index.html), native UI/voice QA SKIPPED. Cause: generated client assets not staged in source-only candidate. Rebuilt in isolated scratch using existing pinned dependencies; setup-only missing index/sitemap fixtures corrected using unchanged prior files, then 24/24 local tests and full build PASS. Vite emitted exactly the same new asset names as the logged hosted build. 12/15 generated public files already matched earlier PR Git blob SHA; only these three differ:
- index.html (19711 bytes): SHA256 564dd6ffe7300c10042fd080b6290d4cc60353409a4efaa887b0501950cc8d58
- assets/main-DCgMeG8R.css (44634 bytes): SHA256 67caa703175f94ddbfc42065faafc73c504d7837ccf95bab4d80da9491395edd
- assets/main-acKUA9an.js (75847 bytes): SHA256 7edb6d88713bb6354a2a55741e74258a066f6933a435e10f54632311c8cd620a
No workflow or test modified or bypassed; existing legacy hash assets retained for cache. New hosted CI/browser and public release still pending.
