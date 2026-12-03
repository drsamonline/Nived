/* Tests for the row sparkline path. */
const test = require('node:test');
const assert = require('node:assert/strict');

const { sparkPath } = require('../analytics.js');

const series = (values) => values.map((close, index) => ({ time: Date.UTC(2020, index, 1), close }));

test('sparkPath scales a series into the box', () => {
  const spark = sparkPath(series([10, 20, 30]));
  assert.equal(spark.rising, true);
  assert.equal(spark.count, 3);
  assert.match(spark.d, /^M0\.0,18\.0/);
  // Every y must sit inside the 0-18 box.
  for (const point of spark.d.split('L')) {
    const y = Number(point.split(',')[1]);
    assert.ok(y >= 0 && y <= 18, `y was ${y}`);
  }
});

test('sparkPath reports a falling series', () => {
  assert.equal(sparkPath(series([30, 20, 10])).rising, false);
  assert.equal(sparkPath(series([10, 10, 10])).rising, true, 'a flat series counts as not falling');
});

test('sparkPath uses only the last N points', () => {
  const values = Array.from({ length: 40 }, (_, index) => 100 + index);
  const spark = sparkPath(values.map((close, index) => ({ time: index, close })), { samples: 24 });
  assert.equal(spark.count, 24);
});

test('sparkPath refuses too little data', () => {
  assert.equal(sparkPath(series([1, 2])), null);
  assert.equal(sparkPath([]), null);
  assert.equal(sparkPath(null), null);
});

test('sparkPath survives a flat series without dividing by zero', () => {
  const spark = sparkPath(series([50, 50, 50, 50]));
  assert.ok(Number.isFinite(spark.low) && Number.isFinite(spark.high));
  assert.ok(!/NaN/.test(spark.d));
});
