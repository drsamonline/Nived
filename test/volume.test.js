/* Tests for the volume summary used by the regime and detail panels. */
const test = require('node:test');
const assert = require('node:assert/strict');

const { volumeStats } = require('../analytics.js');

const point = (close, volume) => ({ time: 0, close, volume });

test('volumeStats averages the usable points', () => {
  const stats = volumeStats([point(10, 100), point(11, 300), point(12, 200)]);
  assert.equal(stats.samples, 3);
  assert.equal(stats.average, 200);
});

test('volumeStats ignores missing volume instead of counting it as zero', () => {
  const stats = volumeStats([point(10, 100), point(11, null), point(12, 300), point(13, 500), point(14, 0)]);
  assert.equal(stats.samples, 3);
  assert.equal(stats.average, 300);
});

test('volumeStats reports the share of volume on up days', () => {
  // One up day (200) and one down day (100).
  const stats = volumeStats([point(10, 50), point(11, 200), point(10, 100)]);
  assert.ok(Math.abs(stats.upShare - (200 / 350)) < 1e-9, String(stats.upShare));
});

test('volumeStats stays quiet when there is nothing to say', () => {
  assert.equal(volumeStats([point(10, null), point(11, null)]), null);
  assert.equal(volumeStats([]), null);
  assert.equal(volumeStats(null), null);
  assert.equal(volumeStats([point(10, 100), point(11, 200)]), null, 'two points is too few');
});
