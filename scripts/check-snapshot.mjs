/**
 * Fail the snapshot job when the data it produced is incomplete.
 *
 * A failed run is what raises the alert: GitHub notifies the owner of a failed
 * scheduled workflow. The snapshot itself is published first, so the dashboard
 * keeps working with whatever was fetched while the failure is looked at.
 */
import { readFile } from 'node:fs/promises';

const MIN_SERIES = 30;
const MIN_FUNDS = 8;

const snapshot = JSON.parse(await readFile(new URL('../data/market.json', import.meta.url), 'utf8'));
const series = Object.keys(snapshot.series || {}).length;
const funds = Object.keys(snapshot.funds || {}).length;
const missing = Array.isArray(snapshot.missing) ? snapshot.missing : [];
const ageMinutes = Math.round((Date.now() - (snapshot.generatedAt || 0)) / 60000);

console.log(`snapshot: ${series} price series, ${funds} funds, ${missing.length} missing, generated ${ageMinutes} min ago`);
if (missing.length) console.log(`missing tickers: ${missing.join(', ')}`);

const problems = [];
if (series < MIN_SERIES) problems.push(`only ${series} price series (expected at least ${MIN_SERIES})`);
if (funds < MIN_FUNDS) problems.push(`only ${funds} funds resolved (expected at least ${MIN_FUNDS} of 9)`);
if (missing.length) problems.push(`no data for ${missing.join(', ')}`);

if (problems.length) {
  console.error(`Snapshot problems: ${problems.join('; ')}`);
  process.exit(1);
}
console.log('snapshot is complete');
