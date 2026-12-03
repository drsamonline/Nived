# Roadmap — exhaustive enhancement list

Everything not yet built, grouped by area. Effort: **S** under an hour, **M** half a day, **L** a day or more. Items marked ✔ shipped in v1.1 or v1.2 and stay here as a record.

## 1. Correctness of the numbers

| # | Enhancement | Why it matters | Effort |
| --- | --- | --- | --- |
| 1.1 | ✔ Adjusted closes instead of raw closes | Splits and dividends distorted momentum and volatility | done |
| 1.2 | ✔ Pinned AMFI scheme codes, verified by name | Four schemes had been renamed; name matching was picking the wrong funds | done |
| 1.3 | ✔ Funds keyed by name, not by a duplicated symbol | Two pairs of funds collided in the cache and in selection | done |
| 1.4 | ✔ Delisted ticker handling (TATAMOTORS → TMCV) | One row returned no data with a generic error | done |
| 1.5 | ✔ Bootstrap a 90% interval around every analog median | Deterministic resample, shown under each cell | done |
| 1.6 | Report the hit rate of the bull/bear rule itself | The 1% / 58% thresholds are hand-picked and unvalidated | M |
| 1.7 | Volume and turnover in the regime panel | Already in the payload and currently discarded | S |
| 1.8 | INR conversion for COMEX metals (per 10 g) | Indian readers compare gold in ₹/10 g, not $/oz | M |
| 1.9 | ✔ Market open/closed, with the last trading day from the feed | A holiday calendar would mean inventing dates; the feed's last trade is the honest signal | done |
| 1.10 | Reconciliation against NSE/AMFI published closes | No independent check that the feed matches the exchange | M |

## 2. Research features

| # | Enhancement | Why it matters | Effort |
| --- | --- | --- | --- |
| 2.1 | ✔ Range selector on the detail chart (1Y/3Y/5Y) | The snapshot holds five years, so Max is 5Y | done |
| 2.2 | Chart crosshair with hover values | Reading a line without tooltips is guesswork | M |
| 2.3 | ✔ Compare mode: two assets normalised to 100 | A select in the detail panel; both series aligned on shared months | done |
| 2.4 | ✔ Deep links and restored selection | `#market%3ATCS` opens that asset; the last selection survives a reload | done |
| 2.5 | ✔ Sort the directory (price, change, name) | Every row now carries its own price from the snapshot, so the sort means something | done |
| 2.6 | ✔ Row sparklines | 24 points per row, coloured by direction, from the snapshot | done |
| 2.7 | Watchlist aggregates (count, average move) | The saved list is a filter, not a portfolio view | M |
| 2.8 | Local threshold alerts via the Notification API | No server needed: check on refresh | M |
| 2.9 | ✔ Print the detail panel as a research note | A PDF button prints the note alone | done |
| 2.10 | Sector view or heatmap | The sector filter exists; the view does not | M |

## 3. Interface and interaction

| # | Enhancement | Why it matters | Effort |
| --- | --- | --- | --- |
| 3.1 | ✔ Arrow-key navigation inside the asset list | Arrows move, Home/End jump to the ends | done |
| 3.2 | ✔ Persist the selection, sector, saved and sort filters | Reload returns to the same view | done |
| 3.3 | Dark mode from the existing tokens | Tokens are centralised; chart colours need auditing | M |
| 3.4 | Shape-accurate loading skeletons in the detail panel | Placeholders are text, not shape | S |
| 3.5 | Sticky sub-header on mobile showing the selected asset | The detail panel is far below the list on a phone | S |
| 3.6 | ✔ Retry before giving up, and a visible reason | The snapshot request retries once; a failure names each source | done |
| 3.7 | Fuzzy search (typo tolerance) | "Relaince" returns nothing today | S |
| 3.8 | Empty and error illustrations | Every state is text-only | S |

## 4. Accessibility

| # | Enhancement | Why it matters | Effort |
| --- | --- | --- | --- |
| 4.1 | ✔ 0 axe violations, `aria-current`, `aria-pressed`, list roles | 91 contrast failures in v1.0 | done |
| 4.2 | `aria-live` announcements when a panel finishes loading | Screen-reader users get no signal | S |
| 4.3 | Focus management when the detail panel re-renders | Focus is lost on every selection | S |
| 4.4 | Forced-colors / Windows high-contrast pass | Not covered by the default axe run | S |
| 4.5 | Data table alternative for the scenario band | Better than an SVG label for the range | M |
| 4.6 | 200% zoom and 320 px reflow test | WCAG 1.4.10; the metric grid is the break point | S |

## 5. Performance and reliability

| # | Enhancement | Why it matters | Effort |
| --- | --- | --- | --- |
| 5.1 | ✔ Server-side snapshot instead of CORS relays | The relays were why the numbers never loaded | done |
| 5.2 | ✔ Relay memory and request de-duplication | 28 remote calls per load became 7 | done |
| 5.3 | ✔ Rupee-only font subsets | 36 kB of Latin-Extended shipped for one glyph | done |
| 5.4 | ✔ Cache the snapshot in the service worker | The shell includes `data/market.json`, served network-first | done |
| 5.5 | Cap and evict the `localStorage` cache | A full quota silently stops caching | S |
| 5.6 | Inline the 2 kB `theme.css` into the head | One fewer render-blocking round trip | S |
| 5.7 | Preconnect to `raw.githubusercontent.com` | Saves a handshake on the first data request | S |
| 5.8 | Lighthouse CI budget in the pipeline | Turns "it feels fast" into a failing check | M |
| 5.9 | Snapshot only what is stale, not all 46 series | Wasteful once the job runs every 30 minutes | M |

## 6. Repository and operations

| # | Enhancement | Why it matters | Effort |
| --- | --- | --- | --- |
| 6.1 | ✔ Commit the CSS build (`src/input.css`, `tailwind.config.js`, `package.json`) | `npm run build:css` now reproduces `assets/app.css` byte for byte | done |
| 6.2 | ✔ Unit tests for the analytics (`node:test`) | 17 cases in `test/analytics.test.js`; writing them found a wrong-scheme match in the browser path | done |
| 6.3 | Puppeteer smoke test in CI | The fixture-driven audit script, committed | M |
| 6.4 | ESLint + Prettier + a lint job | 1,700 lines of hand-written JS with no linter | S |
| 6.5 | ✔ `CHANGELOG.md` and a version check | `npm run check:version` fails CI if the four strings drift | done |
| 6.6 | ✔ `LICENCE` (MIT) and `NOTICE` | Font copyright notices read from the files themselves; provider terms stated | done |
| 6.7 | ✔ `robots.txt`, `sitemap.xml`, `404.html` | Styled 404 that links back to the dashboard | done |
| 6.8 | ✔ OG/Twitter cards and a preview image | 1200×630 image generated with the brand gradient | done |
| 6.9 | README screenshots | A dashboard repo with no picture of the dashboard | S |
| 6.10 | ✔ CSP `<meta>`, no inline script | `script-src 'self'`; the boot guard moved to `boot.js` | done |
| 6.11 | Alert when the snapshot job fails or a ticker disappears | The job failing silently leaves stale numbers | S |

## 7. Coverage and content

| # | Enhancement | Why it matters | Effort |
| --- | --- | --- | --- |
| 7.1 | More indices: Midcap 150, Smallcap 250, sector indices | One broad index is thin for a "market" dashboard | S |
| 7.2 | Expand from 24 shares to 50–100 | Coverage is the product | M |
| 7.3 | Add Tata Motors Passenger Vehicles (TMPV) alongside TMCV | The demerger left one of the two listed halves out | S |
| 7.4 | Macro panel: repo rate, CPI, IIP from RBI | Today it is a link, not data | M |
| 7.5 | Company fundamentals (P/E, market cap) | Needs a new source — a scope decision, not a task | L |
| 7.6 | ~~Hindi and Marathi interface strings~~ | Dropped by request — the interface stays English | dropped |

## 8. Deliberately not doing

- **Server-side anything beyond the data job.** A database brings hosting, auth and a privacy policy; the snapshot in a branch is enough.
- **A single-number price prediction.** The band and the analog study are already at the edge of honest; a point forecast would be false precision.
- **Login or cloud-synced watchlists.** `localStorage` plus CSV export covers the real need.
- **A fourth CORS relay.** Three is already too many; the fix was removing the dependency, not adding to it.

## If you do five things next

1. Row sparklines (2.6) — the snapshot already holds 60 points per asset.
2. Market open/closed is there; add the holiday calendar (1.9).
4. Export the detail panel as a PDF research note (2.9).
5. Volume and turnover in the regime panel (1.7) — already in the payload.

Done since the list was written: CSS build sources (6.1), unit tests (6.2),
licences (6.6), the CI smoke test (6.3), the snapshot alert (6.11), filter
persistence (3.2), directory sorting (2.5), the bootstrap intervals (1.5),
compare mode (2.3), sparklines (2.6), the printable note (2.9) and the last
trading day (1.9). Interface languages (7.6) are dropped by request.

What is left: a chart crosshair (2.2), dark mode (3.3), watchlist aggregates
(2.7), local alerts (2.8), volume in the regime panel (1.7), a reconciliation
against NSE closes (1.10), lint (6.4), fuzzy search (3.7), skeleton loaders
(3.4), a sticky mobile header (3.5), forced-colors support (4.4), a data-table
alternative for the scenario band (4.5) and a 200% zoom check (4.6).
