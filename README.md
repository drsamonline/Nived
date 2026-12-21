# Nived — India Market Intelligence

<!-- shot:start -->

![Screenshot](docs/shot.png)

<!-- shot:end -->

<!-- visual:start -->
<p align="center">
  <img src="assets/readme/card.svg" alt="Nived: A static, browser-only market research workspace for Indian markets - index dashboard, regime read, 24 shares and 9 funds with scenario bands and a call journal." width="100%">
</p>
<!-- visual:end -->

A static, browser-only market research workspace for Indian markets. There is no build step and no server: plain HTML, CSS and JavaScript that GitHub Pages can serve directly.

Live site: **https://drsamonline.github.io/Nived/**

The review — what was found, fixed and left alone — is in [AUDIT.md](AUDIT.md). What is not built yet is in [ROADMAP.md](ROADMAP.md).

## What it does

- **Index dashboard** — NIFTY 50, SENSEX, NIFTY Bank and India VIX, with the latest close and the change against the previous close.
- **Market pulse** — NIFTY 50 history for 1D, 1W, 1M and 1Y lookbacks, plus period high, low and change.
- **Market regime** — trend and volatility read from one year of daily NIFTY closes (position against the 50- and 200-day averages, realised volatility, drawdown from the 12-month high, share of volume on up days).
- **Asset research** — 24 Indian shares, 9 mutual-fund schemes and 6 metal/ETF references. Each opens a detail panel with:
  - five-year price or NAV history and a statistical five-year scenario band;
  - a technical regime score (3/6/12-month momentum, moving-average position, RSI, realised volatility, drawdown);
  - a historical-pattern outlook by horizon (1, 3, 6, 12 months) with a browser-local call journal;
  - a walk-forward analog study of similar past setups.
- **Saved assets and CSV export** — star any row to keep it in this browser; export the current group as CSV.
- **Compare** — pick a second asset in the detail panel and both series are rebased to 100 on their shared months, with the total return of each leg in the legend.
- **A populated directory** — every row shows its latest close, month-to-date change and a sparkline of its recent path, sortable by name, price or change. The sector, saved and sort filters survive a reload, and a saved list reports its own count and average move.
- **Forgiving search** — a substring, a word prefix, or one typo ("relaince") still finds the asset.
- **Chart range** — 1Y, 3Y or 5Y on the detail chart; statistics always use the full history.
- **Price alerts** — set an above or below level per asset; it is kept in this browser and checked whenever the panel loads or you refresh.
- **Print or save as PDF** — the PDF button in the detail panel prints the research note alone: price, source line, chart, technicals and the disclaimer, without the rest of the page.

## Data sources and limits

| Data | Source | Notes |
| --- | --- | --- |
| Share, index, ETF and futures prices | Yahoo Finance chart feed | Fetched server-side by `scripts/fetch-market.mjs` in GitHub Actions, because Yahoo sends no CORS headers to browsers. |
| Mutual-fund NAV history | AMFI data published by MFAPI | Fetched server-side too, with each scheme pinned to its AMFI code and verified by name. |
| Reference links | Google Finance, MSN Money, RBI, NSE, BSE, AMFI, MFAPI | Research links only — not feeds. |

### Where the numbers come from

```
GitHub Actions (every 30 min)
  scripts/fetch-market.mjs
    → Yahoo Finance: 4 index series + 30 asset series
    → MFAPI: 9 AMFI schemes, pinned by code
    → data/market.json  (~150 kB)
    → force-pushed as a single commit to the `data` branch

Browser
  raw.githubusercontent.com/.../data/market.json   ← primary (CORS-enabled, CDN-cached)
  data/market.json                                 ← copy committed with the site
  public CORS relays + Yahoo direct                ← last resort
```

The dashboard therefore needs no third-party call at runtime and no API key. The status pill shows which snapshot is in use and when it was taken; a snapshot older than six hours is labelled as a saved copy.

Nothing is fabricated. When a provider does not answer, the dashboard says so and shows no numbers in its place. Recent responses are cached in `localStorage` (30 minutes for prices, 12 hours for NAV) and clearly labelled as a saved copy when used offline.

Everything here is descriptive and educational. Historical patterns and statistical ranges are uncertain, can fail, and are **not investment advice**.

### How the data layer behaves

- **One relay at a time.** The relay that answered last is remembered in `localStorage` and tried alone; the others are only raced when it fails. A warm page makes one request per series instead of four.
- **Duplicate requests are merged.** Two widgets asking for the same series share one in-flight request.
- **Complete months only.** A monthly bar for the current month is partial, so its close is just the latest observation. Price changes are labelled "month to date" while that is true, and every statistic (trend score, analogs, scenarios, journal) uses complete months only.
- **Version stamp.** The footer shows the build version, and assets are loaded with a `?v=` query so a stale copy is obvious rather than silent.

## Project structure

```
index.html            markup and the static shell
app.js                asset directory, data layer, rendering
analytics.js          pure analytics (tested, no DOM)
theme.css             design tokens and self-hosted @font-face rules
src/input.css         Tailwind source for the component CSS
assets/app.css        compiled Tailwind CSS (generated — do not edit by hand)
fonts/                Manrope and DM Sans, latin subsets plus a one-glyph rupee subset
icons/                app icons for the web manifest
manifest.webmanifest  installable web app metadata
boot.js               boot guard (kept out of the HTML so the CSP can forbid inline script)
sw-v2.js              service worker: network-first documents, assets cached on use (nothing precached)
sw.js                 kill switch for the v1.2 worker; unregisters itself
scripts/fetch-market.mjs  server-side snapshot builder (Yahoo + AMFI)
test/                 node --test suite for analytics.js
data/market.json      committed snapshot seed, refreshed by the workflow
LICENCE, NOTICE       MIT for the code; OFL and provider terms for fonts and data
CHANGELOG.md          release history
robots.txt, sitemap.xml, 404.html, og-image.png   crawl and share metadata
```

## Security and sharing

The page carries a `Content-Security-Policy` meta tag: `script-src 'self'` with no
inline script (the boot guard lives in `boot.js`), connections limited to this
origin, the published snapshot and the documented fallbacks, and no framing.
Share cards use Open Graph and Twitter metadata with a generated 1200×630 image.

## Run locally

Any static file server works; the service worker needs `http://` rather than `file://`.

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages

1. Push these files to the repository root of the `main` branch.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and the `/(root)` folder, then save.
4. The site appears at `https://USERNAME.github.io/REPOSITORY/`.

All internal links are relative, so the site works from a project subfolder or a user-site root.

## Editing the CSS

`assets/app.css` is generated from Tailwind and the sources are committed, so anyone can rebuild it:

```bash
npm install          # tailwindcss only, a dev dependency
npm run build:css    # src/input.css + tailwind.config.js -> assets/app.css
npm run watch:css    # same, on save
```

`tailwind.config.js` scans `index.html`, `app.js` and `analytics.js` for class names.

## Tests

```bash
npm test              # everything
npm run lint          # eslint, no dependencies beyond the dev ones
npm run check:version # the release number agrees across index.html, app.js and sw-v2.js
npm run test:unit    # analytics only — no browser needed
npm run test:smoke   # browser smoke test against data/market.json
```

`node test-node.js` runs the suite and prints the total, which is the number this section states:

```
53 passed, 0 failed
```

- `test/analytics.test.js` — 17 cases over the price-series analytics and the
  AMFI scheme matcher, including the cases that once matched the wrong fund.
- `test/intervals.test.js` — the bootstrap interval beside each analog median:
  it brackets the median, never jitters between calls, and declines to guess
  from too few values.
- `test/compare.test.js` — aligning two series on their shared months and
  rebasing both to 100.
- `test/sparkline.test.js` — the row sparkline path: scaling, direction,
  sampling and a flat series.
- `test/search.test.js` — the typo-tolerant search: substrings, word prefixes,
  a single transposition, and nonsense that must not match.
- `test/smoke.test.js` — loads the real page in Chrome with every external
  request blocked, so it must render from the committed snapshot: index value,
  price, 24 rows, six technical cells, a chart, a working deep link, no page
  errors. It skips itself when no browser is available.

## Continuous checks

| Workflow | Runs | Fails when |
| --- | --- | --- |
| `CI` | every push and pull request | a test fails, lint reports an error, the version strings disagree, or `assets/app.css` no longer matches `src/input.css` |
| `Market data snapshot` | every 30 minutes | the snapshot is incomplete — a missing ticker, fewer than 8 funds, or fewer than 30 series |

The snapshot is published before it is checked, so a red run still leaves the
dashboard with the data it has. A failed scheduled workflow is what raises the
alert.

## Refreshing the data by hand

```bash
npm run data         # writes data/market.json
```

On a runner without the egress proxy this is the same script the scheduled
workflow runs; behind a proxy it shells out to curl, because Node's fetch
ignores `HTTPS_PROXY`.

## Versioning

Bump the version in three places together: the `?v=` query strings in `index.html`, `VERSION` in `sw.js`, and the `#buildStamp` text in the footer.

## Adding an asset

Add an entry to the relevant array in `app.js`:

```js
{ name: 'Example Ltd', symbol: 'EXAMPLE', exchange: 'NSE', type: 'Large cap · Industrials',
  outlook: 'Neutral', score: 50, risk: 'Moderate', summary: '…', signals: ['…', '…'] }
```

Shares resolve to `SYMBOL.NS` automatically; set `ticker` explicitly for anything else. Fund entries need `exchange: 'MF'` and are matched to an AMFI scheme by name.

## Sponsor

Nived stays free, offline and accountless — no tracking, no paywall, no sign-up.

| | |
|---|---|
| UPI (India) | `drsohilboi@ybl` — payee Dr Sohil Momin, open amount |
| GitHub Sponsors | [github.com/sponsors/drsamonline](https://github.com/sponsors/drsamonline) |
| Ko-fi | [ko-fi.com/matneo](https://ko-fi.com/matneo) |
| My books | [Amazon author store](https://www.amazon.com/stores/author/B08ZT331LY/allbooks) |
| More apps | [drsamonline.github.io](https://drsamonline.github.io/) |