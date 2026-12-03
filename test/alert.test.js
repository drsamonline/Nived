/* Tests for the price-alert rule. */
const test = require('node:test');
const assert = require('node:assert/strict');

const { checkAlert } = require('../analytics.js');

const above = (price) => ({ direction: 'above', price });
const below = (price) => ({ direction: 'below', price });

test('an "above" alert fires at or over the level', () => {
  assert.equal(checkAlert(above(100), 101), 'above');
  assert.equal(checkAlert(above(100), 100), 'above', 'the level itself counts');
  assert.equal(checkAlert(above(100), 99.99), null);
});

test('a "below" alert fires at or under the level', () => {
  assert.equal(checkAlert(below(100), 99), 'below');
  assert.equal(checkAlert(below(100), 100), 'below', 'the level itself counts');
  assert.equal(checkAlert(below(100), 100.01), null);
});

test('a missing or malformed alert never fires', () => {
  assert.equal(checkAlert(null, 100), null);
  assert.equal(checkAlert(undefined, 100), null);
  assert.equal(checkAlert({ direction: 'sideways', price: 100 }, 100), null);
  assert.equal(checkAlert({ direction: 'above', price: null }, 100), null);
  assert.equal(checkAlert(above(100), null), null);
  assert.equal(checkAlert(above(100), NaN), null);
});
