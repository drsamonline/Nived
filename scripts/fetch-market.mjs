#!/usr/bin/env node
/**
 * Build a static market snapshot for Nived.
 *
 * The browser cannot call Yahoo Finance (it sends no CORS headers) and public
 * CORS relays are unreliable, so this script fetches the series server-side in
 * GitHub Actions and writes one JSON file the page can read directly.
 *
 * Output: data/market.json
 *   { generatedAt, source, missing: [ticker...], series: { "<ticker>": { "<range>|<interval>": payload } } }
 *
 * No dependencies: Node 18+ built-in fetch.
 */

import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const OUT = join(process.cwd(), 'data', 'market.json');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
const PAUSE_MS = 150;
const RETRIES = 2;
const CONCURRENCY = 4;

const INDICES = ['^NSEI', '^BSESN', '^NSEBANK', '^INDIAVIX'];
const INDEX_SERIES = [['5d', '1d'], ['5d', '15m'], ['3mo', '1d'], ['1y', '1d']];

// Shares and ETFs resolve to SYMBOL.NS; metals and index futures carry a ticker.
const ASSETS = [
  'RELIANCE.NS', 'HDFCBANK.NS', 'TCS.NS', 'INFY.NS', 'ICICIBANK.NS', 'TMCV.NS',
  'SBIN.NS', 'AXISBANK.NS', 'KOTAKBANK.NS', 'LT.NS', 'NTPC.NS', 'POWERGRID.NS',
  'ONGC.NS', 'COALINDIA.NS', 'BEL.NS', 'HAL.NS', 'MARUTI.NS', 'BHARTIARTL.NS',
  'HINDUNILVR.NS', 'SUNPHARMA.NS', 'TATASTEEL.NS', 'ADANIPORTS.NS', 'HDFCLIFE.NS', 'IOC.NS',
  'GC=F', 'SI=F', 'HG=F', 'GOLDBEES.NS', 'SILVERBEES.NS', 'HDFCGOLD.NS'
];
const ASSET_SERIES = [['5y', '1mo']];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function url(ticker, range, interval) {
  return `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}?range=${range}&interval=${interval}&events=div%2Csplits`;
}

/**
 * Global fetch ignores HTTPS_PROXY, which a sandboxed or corporate runner
 * needs. When a proxy is configured we shell out to curl instead; on a normal
 * GitHub runner this branch never runs.
 */
const PROXY = process.env.HTTPS_PROXY || process.env.https_proxy || '';
async function getJson(target) {
  if (PROXY) {
    const { execFile } = await import('node:child_process');
    const { promisify } = await import('node:util');
    const run = promisify(execFile);
    const { stdout } = await run('curl', ['-sS', '--max-time', '20', '-A', UA, '-H', 'accept: application/json', target], { maxBuffer: 32 * 1024 * 1024 });
    return JSON.parse(stdout);
  }
  const response = await fetch(target, {
    headers: { 'user-agent': UA, accept: 'application/json' },
    signal: AbortSignal.timeout(20000)
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

/** Keep only what the dashboard reads, so the snapshot stays small. */
function slim(payload) {
  const result = payload?.chart?.result?.[0];
  if (!result?.timestamp || !result.indicators?.quote?.[0]) return null;
  const quote = result.indicators.quote[0];
  const adj = result.indicators.adjclose?.[0]?.adjclose || null;
  return {
    chart: {
      result: [{
        meta: {
          currency: result.meta?.currency || null,
          symbol: result.meta?.symbol || null,
          exchangeName: result.meta?.exchangeName || null
        },
        timestamp: result.timestamp,
        indicators: {
          quote: [{ close: quote.close }],
          adjclose: adj ? [{ adjclose: adj }] : []
        }
      }],
      error: null
    }
  };
}

async function fetchSeries(ticker, range, interval) {
  for (let attempt = 0; attempt <= RETRIES; attempt += 1) {
    try {
      const payload = await getJson(url(ticker, range, interval));
      const trimmed = slim(payload);
      if (!trimmed) throw new Error(payload?.chart?.error?.description || 'no series');
      return trimmed;
    } catch (error) {
      if (attempt === RETRIES) {
        console.warn(`  ${ticker} ${range}/${interval}: ${error.message} (giving up)`);
        return null;
      }
      await sleep(500 * 2 ** attempt);
    }
  }
  return null;
}

async function main() {
  const series = {};
  const missing = [];
  let ok = 0, failed = 0;

  const jobs = [
    ...INDICES.flatMap((ticker) => INDEX_SERIES.map(([range, interval]) => ({ ticker, range, interval }))),
    ...ASSETS.flatMap((ticker) => ASSET_SERIES.map(([range, interval]) => ({ ticker, range, interval })))
  ];

  let cursor = 0;
  async function worker() {
    while (cursor < jobs.length) {
      const job = jobs[cursor];
      cursor += 1;
      const payload = await fetchSeries(job.ticker, job.range, job.interval);
      if (payload) {
        series[job.ticker] = series[job.ticker] || {};
        series[job.ticker][`${job.range}|${job.interval}`] = payload;
        ok += 1;
      } else {
        failed += 1;
        if (!missing.includes(job.ticker)) missing.push(job.ticker);
      }
      await sleep(PAUSE_MS);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  if (!ok) {
    console.error('No series could be fetched — leaving any previous snapshot untouched.');
    process.exit(1);
  }

  const snapshot = {
    generatedAt: Date.now(),
    source: 'Yahoo Finance chart API, fetched server-side',
    missing,
    series
  };

  await mkdir(dirname(OUT), { recursive: true });
  const body = JSON.stringify(snapshot);
  await writeFile(OUT, body);
  console.log(`Wrote ${OUT} — ${ok} series, ${failed} failed, ${(Buffer.byteLength(body) / 1024).toFixed(0)} kB`);
  if (missing.length) console.log(`Missing symbols: ${missing.join(', ')}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
