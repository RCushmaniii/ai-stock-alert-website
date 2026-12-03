# Session Log — ai-stock-alert-website

Entries are newest-first. Each entry documents one Claude Code working session.

---

## Open Items

> Standing register. Not a dated entry — it is the CURRENT state of what is unfinished.
> **An item leaves this list only when it has been verified end to end.** "Tests pass" and
> "the config looks right" are not verification. Nothing here, when the repo genuinely has
> open work, is a false green.

### Features copy describes the cooldown; the next installer will not have one

**Low** · opened 2026-12-03 · blocks: nothing today; becomes a false product claim the day a new installer is published

The `stock-alert` repo shipped new alert rules on 2026-12-02 (PRs #30/#31 there): alert once on crossing, re-arm after a 2% move back, one "still below" reminder at 09:35 New York on the first trading day of the week. The installer this site links to is still `StockAlert-4.1.0-Setup.exe` on this repo's v2.0.0 release (`src/app/[locale]/download/DownloadOptions.tsx:65`), which has the old cooldown, so the copy is accurate for what visitors download today. The cooldown copy is in `src/messages/en.json` and `src/messages/es.json`, lines 140 and 616 in each.

**Next:** in the same PR that points the download link at a new installer, rewrite those four strings (EN + es-MX, copywriting skill) to describe crossing / re-arm / weekly reminder. Do not change the copy before the installer.

---

## Session: 2026-12-03

### Accomplished

- Patched critical Next.js advisories: Next.js 16.2.10 → 16.4.5 plus zod, sharp, postcss, nanoid, source-map-js (PR #34). `npm audit` 0; Dependabot open alerts 52 → 0. Netlify preview and production smoke-tested (all routes 200, EN/ES).
- Fixed the 3 mobile-project e2e tests that had always failed (header controls hidden in the collapsed mobile menu): new `openMobileMenuIfPresent()` in `e2e/helpers.ts`. Suite 46/46; fixed files 70/70 at `--repeat-each=5` (PR #35).
- Corrected AGENTS.md: the site is NOT a static export (PR #35).
- Corrected public README: removed "fictional product", "No attack surface", and "Contact form is UI only"; updated versions, test setup, and deployment instructions (PR #36).

### Decisions Made

- Jumped the quarterly Dependabot schedule (risk_class 1): production runs Next.js server functions via `@netlify/plugin-nextjs` and `src/middleware.ts`, so the unauthenticated RCE advisories applied to the live site.
- README now states the installer is not code-signed (SmartScreen warning): honest expectation-setting beats a surprise. Robert may ask to remove it.

### Immediate Next Steps

- [ ] When a new installer is published, update the download link and the cooldown copy in one PR (see Open Items). Principle: don't let a public claim go false.

### Technical Debt

- CI (`.github/workflows/ci.yml`) runs lint + build only, not Playwright. The mobile failures went unnoticed for that reason.
- `netlify.toml` has no ignore rule, so docs/test-only merges redeploy production.
- Collapsed mobile menu (`max-h-0 overflow-hidden`) keeps hidden links keyboard-focusable.

### Open Questions / Blockers

- None

---

<!-- New entries go above this line -->
