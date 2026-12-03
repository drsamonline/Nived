#!/usr/bin/env node
/**
 * Build a static market snapshot for Nived.
 *
 * The browser cannot call Yahoo Finance (it sends no CORS headers) and public
 * CORS relays are unreliable, so this script fetches every series server-side
 * in GitHub Actions and writes one JSON file the page can read directly.
 *
 * Output: data/market.json
 *   {
 *     generatedAt, source, missing: [ticker...], fundsDebug: {...},
 *     series: { "<ticker>": { "<range>|<interval>": payload } },
 *     funds:  { "<scheme name>": { schemeCode, schemeName, points: [{time, close}] } }
 *   }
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

// AMFI scheme names as they appear in the dashboard. Keys must match app.js.
const FUNDS = [
  'Parag Parikh Flexi Cap Fund',
  'HDFC Nifty 50 Index Fund',
  'SBI Small Cap Fund',
  'ICICI Prudential Balanced Advantage',
  'Nippon India Growth Fund',
  'UTI Nifty 50 Index Fund',
  'SBI Bluechip Fund',
  'HDFC Mid-Cap Opportunities Fund',
  'ICICI Prudential Nifty 50 Index Fund'
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function chartUrl(ticker, range, interval) {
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
    const { stdout } = await run('curl', ['-sS', '--max-time', '60', '-A', UA, '-H', 'accept: application/json', target], { maxBuffer: 64 * 1024 * 1024 });
    return JSON.parse(stdout);
  }
  const response = await fetch(target, {
    headers: { 'user-agent': UA, accept: 'application/json' },
    signal: AbortSignal.timeout(60000)
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function withRetry(fn, label) {
  for (let attempt = 0; attempt <= RETRIES; attempt += 1) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === RETRIES) {
        console.warn(`  ${label}: ${error.message} (giving up)`);
        return null;
      }
      await sleep(500 * 2 ** attempt);
    }
  }
  return null;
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

/* ---- mutual funds: AMFI NAV history published by MFAPI ---- */

const normalizeName = (value) => String(value).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * AMFI names are structured: "<base> - Direct Plan - Growth". A token-overlap
 * score is not safe here — "Nifty 50" also matches "Nifty Next 50", and
 * "Growth Fund" also matches "Yearly Interval Fund Series 1". So the base name
 * must be a prefix of the candidate and the plan/option must be Direct + Growth.
 */
function scoreCandidate(candidateName, wantedName) {
  const candidate = normalizeName(candidateName);
  const wanted = normalizeName(wantedName);
  if (!candidate.startsWith(wanted)) return -1;
  if (!candidate.includes('direct')) return -1;
  if (!candidate.includes('growth')) return -1;
  if (/(idcw|dividend|bonus|payout)/.test(candidate)) return -1;
  // Prefer the shortest candidate that still starts with the base name.
  return 1000 - candidate.length;
}

function pickScheme(list, name) {
  const scored = list
    .map((row) => ({ ...row, score: scoreCandidate(row.schemeName, name) }))
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored[0] || null;
}

function parseDdMmYyyy(value) {
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(String(value).trim());
  if (!match) return NaN;
  return Date.UTC(Number(match[3]), Number(match[2]) - 1, Number(match[1]));
}

function monthlyNav(payload) {
  const rows = (payload?.data || [])
    .map((row) => ({ time: parseDdMmYyyy(row.date), close: parseFloat(row.nav) }))
    .filter((point) => Number.isFinite(point.time) && Number.isFinite(point.close) && point.close > 0)
    .sort((a, b) => a.time - b.time);
  const months = [];
  rows.forEach((point) => {
    const date = new Date(point.time);
    const month = date.getUTCFullYear() * 12 + date.getUTCMonth();
    if (months.length && months[months.length - 1].month === month) {
      months[months.length - 1] = { month, time: point.time, close: point.close };
    } else {
      months.push({ month, time: point.time, close: point.close });
    }
  });
  return months.map(({ time, close }) => ({ time, close }));
}

async function fetchFund(name, debug, master) {
  // The search endpoint returns a truncated, fuzzy list, so match against the
  // full scheme master instead. Fall back to search only if the master failed.
  let search = master;
  if (!Array.isArray(search) || !search.length) {
    search = [];
    for (const query of [name, name.replace(/\s+(Fund|fund)$/, '')]) {
      const result = await withRetry(() => getJson(`https://api.mfapi.in/mf/search?q=${encodeURIComponent(query)}`), `fund search ${query}`);
      if (Array.isArray(result) && result.length) { search = result; break; }
    }
  }
  if (!search.length) {
    console.warn(`  fund ${name}: no scheme list available`);
    if (debug) debug[name] = { reason: 'no scheme list' };
    return null;
  }
  const best = pickScheme(search, name);
  if (!best) {
    console.warn(`  fund ${name}: no candidate started with the scheme name`);
    if (debug) debug[name] = { reason: 'no prefix match', candidates: search.slice(0, 6).map((row) => row.schemeName) };
    return null;
  }
  const payload = await withRetry(() => getJson(`https://api.mfapi.in/mf/${best.schemeCode}`), `fund nav ${name}`);
  const points = monthlyNav(payload);
  if (points.length < 6) {
    console.warn(`  fund ${name}: only ${points.length} monthly NAV points`);
    if (debug) debug[name] = { reason: 'too little history', candidates: [best.schemeName] };
    return null;
  }
  return {
    schemeCode: best.schemeCode,
    schemeName: payload?.meta?.scheme_name || best.schemeName,
    points
  };
}

/* ---- main ---- */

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
      const payload = await withRetry(async () => {
        const trimmed = slim(await getJson(chartUrl(job.ticker, job.range, job.interval)));
        if (!trimmed) throw new Error('no series');
        return trimmed;
      }, `${job.ticker} ${job.range}/${job.interval}`);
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

  const funds = {};
  const fundsDebug = {};
  const master = await withRetry(() => getJson('https://api.mfapi.in/mf'), 'AMFI scheme master');
  if (!Array.isArray(master)) console.warn('  scheme master unavailable, falling back to per-name search');
  for (const name of FUNDS) {
    const fund = await fetchFund(name, fundsDebug, master);
    if (fund) funds[name] = fund;
    await sleep(PAUSE_MS);
  }

  if (!ok) {
    console.error('No price series could be fetched — leaving any previous snapshot untouched.');
    process.exit(1);
  }

  const snapshot = {
    generatedAt: Date.now(),
    source: 'Yahoo Finance chart API and AMFI NAV via MFAPI, fetched server-side',
    missing,
    series,
    funds,
    fundsDebug
  };

  await mkdir(dirname(OUT), { recursive: true });
  const body = JSON.stringify(snapshot);
  await writeFile(OUT, body);
  console.log(`Wrote ${OUT} — ${ok} price series, ${Object.keys(funds).length}/${FUNDS.length} funds, ${failed} failed, ${(Buffer.byteLength(body) / 1024).toFixed(0)} kB`);
  if (missing.length) console.log(`Missing symbols: ${missing.join(', ')}`);
  if (Object.keys(fundsDebug).length) console.log(`Fund problems: ${Object.keys(fundsDebug).join(' | ')}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
