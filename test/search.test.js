/* Tests for the typo-tolerant directory search. */
const test = require('node:test');
const assert = require('node:assert/strict');

const { searchScore, editDistance } = require('../analytics.js');

const RELIANCE = 'Reliance Industries RELIANCE Large cap Energy & retail';
const HDFC = 'HDFC Bank HDFCBANK Large cap Banking';

test('an exact substring scores highest', () => {
  assert.equal(searchScore(RELIANCE, 'reliance'), 3);
  assert.equal(searchScore(RELIANCE, 'ind'), 3);
  assert.equal(searchScore(HDFC, 'hdfc bank'), 3);
});

test('an empty query matches everything', () => {
  assert.equal(searchScore(RELIANCE, ''), 3);
  assert.equal(searchScore(RELIANCE, '   '), 3);
});

test('word prefixes match', () => {
  // A prefix that happens to be a substring scores 3; either way it matches.
  assert.ok(searchScore(HDFC, 'hdfc ban') >= 2);
  assert.equal(searchScore(RELIANCE, 'rel ind'), 2);
  assert.equal(searchScore(RELIANCE, 'indu reta'), 2);
});

test('a single typo still finds the asset', () => {
  assert.equal(searchScore(RELIANCE, 'relaince'), 1, 'transposed letters');
  assert.equal(searchScore(HDFC, 'hdfcc'), 1, 'doubled letter');
});

test('nonsense matches nothing', () => {
  assert.equal(searchScore(RELIANCE, 'xyzzy'), 0);
  assert.equal(searchScore(HDFC, 'zzzzzz'), 0);
});

test('editDistance counts a transposition as one edit', () => {
  assert.equal(editDistance('relaince', 'reliance'), 1);
  assert.equal(editDistance('bank', 'bank'), 0);
  assert.equal(editDistance('bank', 'banks'), 1);
  assert.ok(editDistance('bank', 'completely-different') > 2);
});
