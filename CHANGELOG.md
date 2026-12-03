# Changelog

Every release keeps the same number in `index.html`, `app.js` and `sw-v2.js`;
`npm run check:version` fails the build if they drift.

## 3.0 — 3 December 2026

The scenario is now the centre of the page instead of a paragraph beside it.

- **Six prediction windows** — 1M, 3M, 6M, 1Y, 3Y, 5Y — as a ladder above the
  chart. The projection on the chart follows the chosen window, so "1 year"
  draws one year, not five.
- **The answer is a number**: expected move with its ± half-width, an 80% range
  in percentages and in rupees, and a two-colour probability bar. "52% likely
  to rise" replaces three centre-price cells.
- The probability is the model's own: drift over the horizon divided by its
  standard deviation, read through a normal CDF. Seven tests cover it.
- **Text moved behind ⓘ**: the data source, the scenario explanation, the
  regime paragraph and the technical score's derivation are now click-to-open
  tooltips. Click away or press Escape to close. Screen readers still get the
  text, which stays in the document.
- **Sponsor block** at the foot of the page and in the README, using the links
  already published on the other repositories.

## 2.9 — 3 December 2026

Optimisation and cleanup pass.

- The snapshot is 252 kB -> 216 kB: the two unused index ranges are gone (1M
  now slices the quarterly series), and fund history is capped at ten years,
  which is more than the analog study can use.
- The service worker no longer precaches the shell. It was downloading every
  asset a second time on the first visit; assets are cached as they are used.
- The "Updated" chip is gone. It repeated the snapshot time already in the
  status pill.
- Dead code removed: an unused utility override, an unused export, a write to
  a removed element. The version checker no longer expects an asset list the
  worker no longer has.

## 2.8 — 3 December 2026

- 1D now shows the last session rather than five days of intraday bars, so the
  four periods no longer read as duplicates of each other.

## 2.7 — 3 December 2026

- Fixed the dead period buttons. The pulse chart offered 1D/1W/1M/1Y but the
  snapshot only carried three of the five series they need, so 1W and 1M fell
  through to a relay that cannot answer and the chart never changed. The
  snapshot now carries every range the UI offers.
- A period also degrades instead of dead-ending: each range lists the series to
  try in order, so a missing one falls back to a coarser window.
- 1W now shows five trading days at hourly resolution and 1M one month daily,
  instead of a month and three months under those labels.
- Axis labels add the year when the point is not from this year.

## 2.6 — 3 December 2026

- A theme switch in the top bar: Auto, Light or Dark. The choice is kept and
  applied by `boot.js` before first paint, so there is no flash. The dark rules
  now key off `data-theme`, which is what makes a manual choice possible.

## 2.5 — 3 December 2026

- Dark theme that follows the system setting. Surfaces, text, chips, inputs and
  the charts are all tokenised, and axe reports zero violations in both themes.
- Fixed in passing: slate-500 sat at 4.49:1 on the chip background in light
  mode, and the journal row was just under the threshold.

## 2.4 — 3 December 2026

- A price alert per asset: above or below a level you type, stored in this
  browser, re-checked every time the panel loads or you refresh. The panel says
  whether it is armed or triggered, and against which close.

## 2.3 — 3 December 2026

- Volume: the snapshot now carries it, the regime panel reports the share of
  volume on up days, and the detail panel shows average monthly volume.
- Fixed: the data source was dropped when a series came from the local cache,
  so a returning visitor saw "live" for snapshot data. The cache now keeps its
  origin.

## 2.2 — 3 December 2026

- Hover or drag across either chart to read the month under the pointer: date
  and price, or both legs in compare mode.
- The scenario values are also a table, so the numbers are not locked inside a
  chart.
- On a phone the asset name stays pinned at the top of the panel while it
  scrolls.

## 2.1 — 3 December 2026

- Search forgives a typo: a substring, a word prefix, or one edit (including a
  transposition) still finds the asset. Six new tests.
- The saved list reports its count, average month-to-date move and how many are
  up or down.
- Rows without a price yet show a loading shimmer instead of an em dash.
- Windows high-contrast support: borders, outlines and sparkline strokes follow
  the system palette.
- ESLint flat config and a CI lint step; the tree is clean and three unused
  imports were removed.

## 2.0 — 3 December 2026

- Chart range selector (1Y / 3Y / 5Y) on the detail panel. The drawing window
  changes; every statistic keeps the full history.
- Content-Security-Policy with no inline script: the boot guard moved to
  `boot.js`, so `script-src 'self'` holds.
- Share metadata: Open Graph and Twitter cards with a generated 1200×630
  preview, canonical URL, `robots.txt`, `sitemap.xml` and a styled `404.html`.
- `scripts/check-version.mjs` and a CI step, so the release number cannot drift
  between the four places it appears.

## 1.9 — 3 December 2026

- A sparkline on every directory row, coloured by direction.
- A PDF button that prints the research note alone.
- The header shows the last trading day from the feed when the market is shut.

## 1.8 — 3 December 2026

- Compare two assets on one axis, both rebased to 100 on their shared months.
- `[hidden]` is now authoritative; Tailwind display utilities no longer win.

## 1.7 — 3 December 2026

- Every directory row carries its own price and month-to-date change.
- Sort by name, price or change; the sector, saved and sort filters persist.
- A 90% bootstrap interval beside each analog median.

## 1.6 — 3 December 2026

- CI workflow with a browser smoke test, and a CSS-reproducibility check.
- `check-snapshot.mjs` fails the data job when the feed is incomplete.
- The status pill shows the snapshot's age.

## 1.5 — 3 December 2026

- The CSS build sources are committed; `npm run build:css` reproduces the file.
- Analytics extracted to `analytics.js` with 17 unit tests, which found a
  wrong-scheme match in the browser path.
- `LICENCE` (MIT) and `NOTICE` (SIL OFL 1.1 for the fonts, provider terms).

## 1.4 — 3 December 2026

- Refresh actually refreshes: it drops the in-memory snapshot and the caches.

## 1.3 — 3 December 2026

- Documents are network-first, so a deploy reaches the browser on the next load.
- `sw.js` becomes a kill switch for the stale worker; the real one is `sw-v2.js`.
- A failed load says why, with a **Reload with fresh files** action.
- Deep links, restored selection, arrow-key navigation, live announcements and
  the NSE open/closed line.

## 1.2 — 3 December 2026

- The numbers load: a GitHub Actions job fetches every series server-side and
  publishes `data/market.json` to the `data` branch; the page reads it directly.
- Fund schemes pinned to AMFI codes and verified, after name matching was found
  to pick the wrong fund.
- Adjusted closes; the delisted Tata Motors ticker corrected to TMCV.

## 1.1 — 3 December 2026

- 91 colour-contrast failures fixed; axe reports none.
- Relay memory and request de-duplication: 28 remote calls per load became 7.
- Partial months no longer read as completed ones; RSI relabelled.
- Saved assets, CSV export, market regime panel and date line wired up.

## 1.0 — 2 December 2026

- First release: index dashboard, market pulse, asset research, scenario band,
  technical regime, analog study and the prediction journal.
