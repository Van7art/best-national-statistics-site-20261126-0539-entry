# NOTES — best-national-statistics-site-20261126-0539

## Bounty
- "Make the best national statistics site", program/v1, FREE, $50 (top 10, 1st $12).
- Opened 2026-11-26T05:39Z, entries close 2026-11-29T05:39Z, result due 2026-12-16.
- 13 submissions at build time; 123 in flight. One rival already entered an
  Indonesia/BPS portal — this entry differentiates on design density, six
  live charts, a full 38-province explorer and sourced figures throughout.

## Entry: Statistika — Indonesia in Numbers
- Static site under app/, no build step, no network requests, desktop + phone.
- Pages (hash routes): Overview, Economy, People, Prices & jobs, Provinces, Sources.
- Charts are hand-built SVG from data.js (no chart library — keeps the first
  load small, which the judge's 5th criterion rewards).
- Figures: BPS (population, CPI, Sakernas, poverty), IMF WEO (GDP, debt),
  World Bank (HDI inputs, urban share, life expectancy), UNDP (HDI 0.728).
  Every figure shows source + year on the page.

## Variants (all built and screenshot in this session)
- vA "dashboard": deep-teal header, white cards, 3-col KPI tiles. Solid but
  generic; GDP chart cut off at the fold in the cover shot.
- vB "editorial": warm paper, serif display, brick-red accents. Most
  distinctive look; same fold problem as vA; KPI row border artifact.
- vC "minimal dense": white, black ink, monospace figures, hairline rules,
  6-across KPI strip. CHOSEN — cleanest, most content visible per
  screenshot, full GDP chart in the cover, densest province table.

## Files
- main.ts — my own hand-in program (copy app/ + screenshots/, buildDossier).
- vendor/makefun-frontend.ts — kit copy, unchanged (required).
- app/data.js, app/views.js, app/main.js, app/style.css, app/index.html —
  all written by the agent in this session.
- screenshots/ — 4 real renders (1-home, 2-economy, 3-provinces, 4-phone),
  each ≤256 KiB, long side ≤1280, short side ≥360.
- shots.json — the views each screenshot was taken of.

## Verification (local, before push)
- main.ts run with MAKEFUN_OUTPUT_DIR=out: dossier builds (472,772 bytes;
  first load 5 files, 12,017 bytes gzip-9). Screenshots viewed: home,
  economy, provinces, phone all render correctly; search, region chips and
  column sort work on the provinces page.
- Kit check on the local git repo (commit b6abc04): 4 passed (competition
  open, snapshot, license MIT, entrypoint node22), 1 failed
  (transcripts_present — no bundle yet, expected), rest skipped or
  at-submission (repo not created yet).
- No van7art submission exists (API check, 50 listed, none ours).

## Submit state
- Repo: Van7art/best-national-statistics-site-20261126-0539-entry (to be
  created via browser AFTER the competition opened — 2026-11-26T05:39Z).
- Bundle-route submit: --bundle/--keypair/--competition/--repo-url/--commit/--title only.
