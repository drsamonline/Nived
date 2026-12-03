/* Tests for the comparison alignment used by the two-asset chart. */
const test = require('node:test');
const assert = require('node:assert/strict');

const { alignSeries } = require('../analytics.js');

function monthly(values, startYear = 2020) {
  return values.map((close, index) => ({
    time: Date.UTC(startYear + Math.floor(index / 12), index % 12, 1),
    close
  }));
}

test('alignSeries rebases both series to 100 at the first shared month', () => {
  const aligned = alignSeries(monthly([10, 11, 12, 13]), monthly([100, 105, 102, 120]));
  assert.equal(aligned.months, 4);
  assert.deepEqual(aligned.index[0], { a: 100, b: 100 });
  assert.ok(Math.abs(aligned.index[3].a - 130) < 1e-9);
  assert.ok(Math.abs(aligned.index[3].b - 120) < 1e-9);
});

test('alignSeries reports the total return of each leg', () => {
  const aligned = alignSeries(monthly([10, 15]), monthly([100, 80]));
  assert.ok(Math.abs(aligned.returnA - 0.5) < 1e-9);
  assert.ok(Math.abs(aligned.returnB - (-0.2)) < 1e-9);
});

test('alignSeries keeps only the months both series share', () => {
  const longer = monthly([10, 11, 12, 13, 14]);
  const shorter = monthly([100, 105, 110], 2020);
  const aligned = alignSeries(longer, shorter);
  assert.equal(aligned.months, 3);
});

test('alignSeries refuses a series with nothing in common', () => {
  const first = monthly([10, 11, 12], 2020);
  const later = monthly([10, 11, 12], 2024);
  assert.equal(alignSeries(first, later), null);
});

test('alignSeries refuses too few points or bad input', () => {
  assert.equal(alignSeries(monthly([10]), monthly([100, 110])), null);
  assert.equal(alignSeries(null, monthly([100, 110])), null);
  assert.equal(alignSeries(monthly([10, 11]), []), null);
});

test('alignSeries ignores non-positive prices', () => {
  const aligned = alignSeries(monthly([10, 0, 12]), monthly([100, 110, 120]));
  assert.equal(aligned.months, 2);
});
