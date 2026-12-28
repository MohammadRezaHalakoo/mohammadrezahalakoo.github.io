# Ashegh Flow Academy – public frontend migration, Phase 1 (draft)

Blueprint: Atlas frontend-react-ts, production-tier gates. React/TypeScript/Vite are installed and executed here, not merely referenced. Tailwind v4 utilities (without global reset), Radix Slot and an original source-owned shadcn-style button primitive retain the existing visual system. This is not a full shadcn CLI install or a whole-site React conversion.

Build from the frontend directory using Node.js 24 and npm:

```sh
npm ci --ignore-scripts
npm run build
node tests/parity.mjs
```

The Vite build writes the nested site's frontend-assets/ directory. The static index imports only a small module loader. The React bundle is dynamically imported when the Risk Lab or Prompt Library opens. Existing public curriculum, historical replay, chart manifest/attachments, gates and local storage remain unchanged; their legacy DOM modules are separate from the migrated React islands.

## Public boundary and migration decision
- Public-only V6 base plus existing canonical/sitemap fix. No private books, source code, raw user CSV, images, cloud backup, worker, D1 or new database. Existing public progress export and localStorage keys remain.
- Phase 1 owns Risk Lab and Prompt Library. Educational risk math and prompt content are preserved exactly. Both support native browser form controls and keyboard focus.
- Remaining work: shell/navigation/dashboard, course selection and progress, lesson/exams, flashcard/deck, historical and custom replay, gallery, research ledger, study routines, two-sided lab, SEO static lesson pages (if required).
- Roles: product-stream owns user-visible behavior; enabling owns QA/security evidence; platform owns build/release. Independent reviewer and hosted CI not yet verified. No production release approved by this draft.
- Existing legacy files are retained for baseline parity; index no longer loads the migrated two lab scripts.
- Rollback: restore prior index and frontend-assets path via a reviewed revert; public storage schema unchanged.

## Local evidence
- 12 chapters, 36 sublessons, 108 quiz items; previous six regression scripts PASS (curriculum, historical, prompts, risk, study, two-sided).
- New TS/legacy exact parity: 768 numeric scenarios, 9 invalid inputs, 8 exact prompt templates and 24 filter cases.
- Typecheck and production Vite build passed; React 19.3.1, TypeScript 7.1.2, Vite 8.4.5, Tailwind 4.3.5, Radix Slot 1.5.6.
- Local browser test receipt in tests/local-browser-evidence.json. Scoped axe is not whole-site accessibility certification. Single-run LCP/CLS are lab readings, not field Core Web Vitals. INP/field Core Web Vitals NOT_RUN.
- Hosted CI, independent security review, complete React conversion and production deployment: HOLD.
