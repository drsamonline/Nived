/* Tests for the bootstrap interval that now sits beside every analog median. */
const test = require('node:test');
const assert = require('node:assert/strict');

const {
  bootstrapMedianCI, historicalAnalogs, historicalSignal
} = require('../analytics.js');

function rising(count, from = 100, step = 1.5) {
  return Array.from({ length: count }, (_, index) => ({
    time: Date.UTC(2020 + Math.floor(index / 12), index % 12, 1),
    close: from + index * step
  }));
}

test('bootstrapMedianCI brackets the median and does not jitter', () => {
  const values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const first = bootstrapMedianCI(values);
  const second = bootstrapMedianCI(values);
  assert.deepEqual(first, second, 'the interval must be the same on every call');
  assert.ok(first.low <= 6.5 && first.high >= 6.5, JSON.stringify(first));
  assert.ok(first.low < first.high, 'the interval must have width');
  assert.equal(first.confidence, 0.9);
});

test('bootstrapMedianCI declines to guess from too few values', () => {
  assert.equal(bootstrapMedianCI([1, 2]), null);
  assert.equal(bootstrapMedianCI([]), null);
  assert.equal(bootstrapMedianCI(null), null);
});

test('every analog window carries an interval', () => {
  const points = rising(60);
  const analogs = historicalAnalogs(points, historicalSignal(points));
  assert.equal(analogs.cells.length, 3);
  for (const cell of analogs.cells) {
    assert.match(cell.interval, /^90% interval [+−]/, `cell ${cell.label} had "${cell.interval}"`);
  }
});

test('a series too short for the study still produces no cells', () => {
  const points = rising(10);
  const analogs = historicalAnalogs(points, historicalSignal(points));
  assert.equal(analogs.cells.length, 0);
});
