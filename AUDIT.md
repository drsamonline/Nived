# Audit — v1.3 (3 December 2026)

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

## v1.2 — the numbers did not load

Reported symptom: no prices, no indices, no history. The cause was structural, not cosmetic.

| # | Severity | Finding | Status |
| --- | --- | --- | --- |
| 11 | Critical | The page depended on three public CORS relays. `corsproxy.io` now requires a key, and AllOrigins and CodeTabs rate-limit hard, so on a real network every series failed. Yahoo itself sends no CORS headers, so no relay means no data at all. | Fixed — a GitHub Actions job fetches every series server-side every 30 minutes and publishes `data/market.json` to the `data` branch. The page reads it from `raw.githubusercontent.com` (CORS-enabled, CDN-cached) and falls back to a same-origin copy. The relays are now only a last resort. |
| 12 | Critical | Fund name matching picked the wrong schemes: "HDFC Index Fund NIFTY 50" resolved to *HDFC NIFTY Next 50*, "UTI Nifty 50 Index Fund" to *UTI Nifty Midcap 150 Quality 50*, and "Nippon India Growth Fund" to *Nippon India Yearly Interval Fund Series 1*. The dashboard would have shown one fund's NAV under another fund's name. | Fixed — each fund is pinned to an AMFI code and verified against the scheme name before use; name matching remains only as a fallback with a contiguous-phrase rule. All 9 resolve correctly. |
| 13 | High | Three of the nine schemes had been renamed by their AMCs (Nippon India Growth Fund → Large Cap, SBI Bluechip → Large Cap, HDFC Mid-Cap Opportunities → HDFC Mid Cap), so the directory listed funds that no longer existed. | Fixed — names updated to the current AMFI names. |
| 14 | High | Two pairs of funds shared a `symbol` string. The history cache, the saved list and row selection were keyed on it, so clicking "HDFC Mid Cap" could open "HDFC Nifty 50 Index". | Fixed — funds are keyed by name and the symbols are distinct. |
| 15 | High | `TATAMOTORS.NS` no longer resolves: the 2025 demerger split it into TMCV and TMPV. The row showed a generic failure. | Fixed — the entry points at TMCV.NS and says so; a missing symbol now gets its own message. |
| 16 | Medium | Charts used raw closes, so a split or large dividend distorted momentum, RSI and the analog study. | Fixed — adjusted closes are preferred whenever the feed provides them. |
| 17 | Low | A failed fetch left no way to tell a blocked provider from a broken page. | Fixed — the status pill names the snapshot and its time, and each panel states its own source. |

Verified after the change, with no interception and no fixtures: NIFTY 25,668.30 · SENSEX 84,064.22 · VIX 15.11 · Reliance ₹1,345.10 · gold $3,692.80 · Parag Parikh ₹97.44 · ICICI Balanced Advantage ₹91.59, all 9 funds on their correct schemes, 6 technical cells and a chart for each, no console or page errors. The published snapshot holds 34 price series and 9 funds, 0 missing.

## v1.3 — the fix did not reach the browser

After v1.2 deployed, the live site still showed "Could not load · retry" on a phone. The data pipeline was fine; the browser was running the previous release.

| # | Severity | Finding | Status |
| --- | --- | --- | --- |
| 18 | Critical | The service worker served `index.html` stale-while-revalidate, so a cached copy won over the network on every visit. A browser that had cached v1.1 kept running v1.1 — which had no snapshot code at all — until it happened to be refreshed twice. The fix was deployed and invisible. | Fixed — documents are now network-first (cache is only the offline fallback), versioned assets are cache-first, and the old worker is replaced by a kill-switch `sw.js` that clears every cache and unregisters itself. The new worker lives at `sw-v2.js`. |
| 19 | High | A failed load said only "Could not load · retry", with no way to tell a blocked network from a missing file. | Fixed — the snapshot fetch retries once, records why each source failed, and the page shows it: "Live data could not be loaded — published snapshot: network blocked · bundled snapshot: HTTP 404", with a **Reload with fresh files** button that clears caches and unregisters the worker. |
| 20 | Medium | `cache.addAll` for the shell failed as a unit if any single file was missing, which silently broke the whole install. | Fixed — each shell file is added independently and failures are tolerated. |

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
