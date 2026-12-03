/* Tests for the pure analytics. Run with: npm test  (node --test, no dependencies). */
const test = require('node:test');
const assert = require('node:assert/strict');

const {
  isCurrentMonth, completeMonthly, monthNumber, normalizeName, pickScheme,
  parseDdMmYyyy, monthlyNav, forecastModel, historicalSignal,
  historicalAnalogs, predictionAnalogs
} = require('../analytics.js');

/* A deterministic series: monthly points starting January 2020. */
function series(values, startYear = 2020) {
  return values.map((close, index) => ({
    time: Date.UTC(startYear + Math.floor(index / 12), index % 12, 1),
    close
  }));
}

function rising(count, from = 100, step = 1.5) {
  return series(Array.from({ length: count }, (_, i) => from + i * step));
}

function falling(count, from = 200, step = 1.5) {
  return series(Array.from({ length: count }, (_, i) => Math.max(1, from - i * step)));
}

test('parseDdMmYyyy reads AMFI dates as UTC', () => {
  assert.equal(parseDdMmYyyy('03-12-2026'), Date.UTC(2026, 11, 3));
  assert.ok(Number.isNaN(parseDdMmYyyy('2026-12-03')));
  assert.ok(Number.isNaN(parseDdMmYyyy('')));
});

test('monthlyNav keeps the last observation of each month, oldest first', () => {
  const payload = {
    data: [
      { date: '30-11-2026', nav: '110.5000' },
      { date: '03-12-2026', nav: '112.0000' },
      { date: '01-12-2026', nav: '111.0000' },
      { date: '31-10-2026', nav: '108.0000' },
      { date: '30-11-2026', nav: '109.0000' },
      { date: 'bad-date', nav: '999' }
    ]
  };
  const points = monthlyNav(payload);
  assert.deepEqual(points.map((p) => p.close), [108, 109, 112]);
  assert.deepEqual(points.map((p) => new Date(p.time).getUTCMonth()), [9, 10, 11]);
});

test('monthlyNav tolerates an empty payload', () => {
  assert.deepEqual(monthlyNav(null), []);
  assert.deepEqual(monthlyNav({ data: [] }), []);
});

test('completeMonthly drops a bar for the month in progress', () => {
  const now = new Date();
  const thisMonth = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1);
  const lastMonth = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1);
  const points = [{ time: lastMonth, close: 10 }, { time: thisMonth, close: 11 }];
  assert.equal(isCurrentMonth(thisMonth), true);
  assert.equal(isCurrentMonth(lastMonth), false);
  assert.deepEqual(completeMonthly(points).map((p) => p.close), [10]);
  // A closed month is left alone.
  assert.equal(completeMonthly([{ time: lastMonth, close: 10 }]).length, 1);
});

test('monthNumber counts months across a year boundary', () => {
  assert.equal(monthNumber(Date.UTC(2026, 0, 15)) - monthNumber(Date.UTC(2025, 11, 15)), 1);
});

test('forecastModel keeps drift small and volatility in range', () => {
  const steep = forecastModel(rising(60, 100, 8));
  assert.ok(steep.annualDrift <= 0.08 && steep.annualDrift >= -0.08);
  assert.ok(steep.annualVol >= 0.08 && steep.annualVol <= 1);
  // Too little history falls back to a flat, moderate assumption.
  assert.deepEqual(forecastModel(rising(5)), { annualDrift: 0, annualVol: 0.25 });
});

test('historicalSignal reads a rising series as constructive', () => {
  const signal = historicalSignal(rising(60));
  assert.ok(signal.score > 50, `score was ${signal.score}`);
  assert.match(signal.label, /Constructive/);
  assert.equal(signal.metrics.length, 6);
  assert.equal(signal.features.length, 5);
});

test('historicalSignal reads a falling series as weak', () => {
  const signal = historicalSignal(falling(60));
  assert.ok(signal.score < 50, `score was ${signal.score}`);
  assert.match(signal.label, /Weak/);
});

test('historicalSignal labels RSI on the right grain', () => {
  const labels = historicalSignal(rising(60)).metrics.map((metric) => metric.label);
  assert.ok(labels.includes('RSI · 14 months'), labels.join(' | '));
  assert.ok(labels.includes('Drawdown vs 5-year high'), labels.join(' | '));
});

test('historicalAnalogs refuses a series that is too short', () => {
  const short = historicalSignal(rising(10));
  const analogs = historicalAnalogs(rising(10), short);
  assert.equal(analogs.cells.length, 0);
  assert.match(analogs.summary, /18 monthly observations/);
});

test('historicalAnalogs returns three forward windows on a long series', () => {
  const points = rising(60);
  const analogs = historicalAnalogs(points, historicalSignal(points));
  assert.equal(analogs.cells.length, 3);
  assert.deepEqual(analogs.cells.map((cell) => cell.label), ['1M forward', '3M forward', '6M forward']);
  // A strictly rising series must have a positive median in every window.
  for (const cell of analogs.cells) assert.match(cell.value, /^\+/);
});

test('predictionAnalogs needs at least eight setups', () => {
  const result = predictionAnalogs(rising(14), 3);
  assert.equal(result.enough, false);
  assert.ok(result.count < 8);
});

test('predictionAnalogs classifies a steadily rising series as bullish', () => {
  const result = predictionAnalogs(rising(80), 3);
  assert.equal(result.enough, true);
  assert.equal(result.label, 'Bullish');
  assert.ok(result.median > 0);
  assert.ok(result.positive >= 0.58);
});

test('normalizeName flattens punctuation and case', () => {
  assert.equal(normalizeName('HDFC  Mid-Cap Opportunities Fund'), 'hdfc mid cap opportunities fund');
  assert.equal(normalizeName('Nippon India Growth Fund - Direct Plan - Growth'), 'nippon india growth fund direct plan growth');
});

/* Regression tests for the wrong-scheme bug found in v1.2: a token-overlap
   score matched "Nifty Next 50" for "Nifty 50" and "Yearly Interval Fund" for
   "Growth Fund". The matcher must prefer the real scheme or nothing. */
const AMFI = [
  { schemeCode: 118632, schemeName: 'Nippon India Large Cap Fund - Direct Plan - Growth Option' },
  { schemeCode: 120799, schemeName: 'Nippon India Yearly Interval Fund - Series 1 - Direct Plan - Growth Plan - Growth Option' },
  { schemeCode: 119063, schemeName: 'HDFC Nifty 50 Index Fund - Direct Plan - Growth Option' },
  { schemeCode: 120684, schemeName: 'HDFC NIFTY Next 50 index Fund - Direct Plan - Growth Option' },
  { schemeCode: 120716, schemeName: 'UTI Nifty 50 Index Fund - Direct Plan - Growth' },
  { schemeCode: 120757, schemeName: 'UTI Bluechip Flexicap Fund - Direct Plan - Growth Option' },
  { schemeCode: 119598, schemeName: 'SBI Large Cap Fund - Direct Plan - Growth' },
  { schemeCode: 119585, schemeName: 'SBI Large Cap Fund - Direct Plan - IDCW' }
];

test('pickScheme prefers the exact base name over a near neighbour', () => {
  const hit = pickScheme(AMFI, { name: 'HDFC Nifty 50 Index Fund' });
  assert.equal(hit.schemeCode, 119063);
  const uti = pickScheme(AMFI, { name: 'UTI Nifty 50 Index Fund' });
  assert.equal(uti.schemeCode, 120716);
});

test('pickScheme never returns an IDCW or regular plan when a growth plan exists', () => {
  const hit = pickScheme(AMFI, { name: 'SBI Large Cap Fund' });
  assert.equal(hit.schemeCode, 119598);
});

test('pickScheme returns something only when the name really matches', () => {
  const miss = pickScheme(AMFI, { name: 'Nippon India Growth Fund' });
  // No scheme starts with that base name any more, so nothing may be chosen.
  assert.ok(!miss || normalizeName(miss.schemeName).startsWith('nippon india growth fund'), JSON.stringify(miss));
});
