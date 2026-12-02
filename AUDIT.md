# Audit — v1.1 (3 December 2026)

A review of the dashboard against accessibility, performance, analytics-correctness and interface criteria. Every finding below was reproduced before it was fixed; every fix was re-measured after.

## Method

| Check | How it ran |
| --- | --- |
| Accessibility | axe-core 4 (WCAG 2.0/2.1 A + AA, best-practice) in headless Chromium at 1440 px, with the full interface rendered and a live asset loaded |
| Performance | Navigation Timing, paint timings and resource sizes in headless Chromium (software rendering, no GPU); request counts cold, warm, and with the chart cache cleared |
| Behaviour | Puppeteer script driving the real page: asset selection, asset-class tabs, saved filter, CSV export, range switching, fund NAV path, and a run with every network call blocked |
| Code | Full read of `app.js`, `sw.js`, `index.html` and the CSS, checking the analytics against their own labels |

## Findings

| # | Severity | Area | Finding | Status |
| --- | --- | --- | --- | --- |
| 1 | High | Accessibility | 91 elements failed WCAG AA colour contrast. Muted greys measured 2.37–3.51:1 against the surfaces they sat on, at 8.5–10 px. | Fixed — greys darkened to 4.5:1 or better on every surface; smallest type raised to 10 px. axe now reports 0 violations. |
| 2 | High | Performance | Every load made 28 market-data requests: 7 series × 4 routes raced in parallel, most aborted. | Fixed — the relay that answers is remembered and used alone; the others are only raced on failure. Cold 28 → warm 7 remote calls. |
| 3 | Medium | Analytics | The current, incomplete month was treated as a completed one. Momentum, volatility, analogs, the prediction journal and the "latest monthly move" label all used a part-month as if it had closed. | Fixed — statistics use complete months; the price change is labelled "month to date" while the last bar is partial, and the panel says so. |
| 4 | Medium | Analytics | RSI was labelled "14 bars" on monthly data, which reads as 14 days. | Fixed — labelled "RSI · 14 months". |
| 5 | Medium | Analytics | A rising India VIX was coloured green like a rising index, and the VIX arrow's two branches returned the same glyph. | Fixed — VIX changes never get the up-tone; the arrow reflects direction for all four indices. |
| 6 | Low | Performance | The webfonts shipped 36 kB of Latin-Extended subsets to render a single glyph (₹). | Fixed — the extended subsets are cut to the rupee sign only (36 kB → 2.2 kB). |
| 7 | Low | Interface | 23 rows repeated the phrase "Load history" in a column the eye scans for numbers. | Fixed — empty rows show an em dash; the footnote explains the data source once. |
| 8 | Low | Operations | Assets were unversioned and the page carried no build stamp, so a stale cached copy was invisible. | Fixed — `?v=` query strings, service worker version bumped, footer stamp added. |
| 9 | Low | Accessibility | List selection used `aria-pressed`; the range buttons exposed no pressed state; tabs had no `aria-controls`. | Fixed — `aria-current` for selection, `aria-pressed` on range buttons, `aria-controls` on tabs, `role="list"`/`listitem` on the directory. |
| 10 | Low | Interface | Panels stretched to the height of the tallest sibling, leaving dead space; the hero carried unused vertical room; the save control was too faint to read as interactive. | Fixed — panels size to content, hero tightened, star darkened. |

## Measured before and after

| Metric | Before | After |
| --- | --- | --- |
| axe violations (serious/critical) | 91 nodes, 1 rule | 0 |
| Remote requests, cold load | 28 | 28 (unchanged: the first visit must find a relay) |
| Remote requests, warm load with chart cache cleared | 28 | 7 |
| Remote requests, fully warm | 0 | 0 |
| Font bytes | 94.9 kB | 63.7 kB |
| Total page weight | ~187 kB | ~170 kB |
| First contentful paint (headless, software rendering) | 0.7–1.1 s | 0.7–1.0 s |

## Not fixed, and why

- **Yahoo Finance sends no CORS headers.** A static site cannot read it directly, so a public relay is unavoidable. If all three relays are down the dashboard shows an empty, labelled state rather than inventing numbers.
- **Fund scheme matching is name-based.** AMFI codes are resolved at runtime from the scheme name; the matched scheme name and code are displayed in the panel so a wrong match is visible, but it cannot be eliminated without pinning codes by hand.
- **Analog samples overlap.** Consecutive monthly setups share history. This is disclosed in the panel copy and is not corrected by an overlapping-sample adjustment.
- **Paint timings are not device timings.** The figures above come from software-rendered headless Chromium with no GPU, which makes paint several times slower than a real device. Treat them as a regression baseline, not a user-facing number.
- **The published site was not checked live.** GitHub Pages has to be switched on once from repository settings; the deployment itself is unverified until it is.
