/* Tests for the horizon forecasts behind the scenario card. */
const test = require('node:test');
const assert = require('node:assert/strict');

const { horizonForecast, normalCdf } = require('../analytics.js');

/* A series that compounds at a fixed monthly rate. */
function compound(months, monthlyRate, start = 100) {
  return Array.from({ length: months }, (_, index) => ({
    time: Date.UTC(2015 + Math.floor(index / 12), index % 12, 1),
    close: start * Math.pow(1 + monthlyRate, index)
  }));
}

test('normalCdf matches known values', () => {
  assert.ok(Math.abs(normalCdf(0) - 0.5) < 1e-6);
  assert.ok(Math.abs(normalCdf(1.96) - 0.975) < 1e-3);
  assert.ok(Math.abs(normalCdf(-1.96) - 0.025) < 1e-3);
  assert.ok(normalCdf(3) > normalCdf(1));
});

test('a rising series has a better than even chance of rising', () => {
  const forecast = horizonForecast(compound(60, 0.01), 12);
  assert.ok(forecast.probUp > 0.5, String(forecast.probUp));
  assert.ok(forecast.change > 0, 'the centre should be above spot');
});

test('a falling series has a worse than even chance of rising', () => {
  const forecast = horizonForecast(compound(60, -0.01), 12);
  assert.ok(forecast.probUp < 0.5, String(forecast.probUp));
  assert.ok(forecast.change < 0, 'the centre should be below spot');
});

test('the range brackets the centre and widens with the horizon', () => {
  const points = compound(60, 0.004);
  const short = horizonForecast(points, 3);
  const long = horizonForecast(points, 60);
  for (const forecast of [short, long]) {
    assert.ok(forecast.low < forecast.centre && forecast.centre < forecast.high);
    assert.ok(forecast.lowChange < forecast.change && forecast.change < forecast.highChange);
  }
  assert.ok(long.halfWidth > short.halfWidth, 'a longer horizon is less certain');
});

test('percentages are relative to the latest close', () => {
  const points = compound(36, 0.002);
  const forecast = horizonForecast(points, 12);
  const spot = points[points.length - 1].close;
  assert.ok(Math.abs(forecast.change - (forecast.centre / spot - 1)) < 1e-12);
  assert.ok(Math.abs(forecast.low - spot * (1 + forecast.lowChange)) < 1e-9);
});

test('horizonForecast refuses too little history', () => {
  assert.equal(horizonForecast(compound(6, 0.01), 12), null);
  assert.equal(horizonForecast(null, 12), null);
  assert.equal(horizonForecast([], 12), null);
});

test('every offered window produces a usable forecast', () => {
  const points = compound(60, 0.003);
  for (const months of [1, 3, 6, 12, 36, 60]) {
    const forecast = horizonForecast(points, months);
    assert.ok(forecast, `no forecast for ${months}`);
    assert.equal(forecast.months, months);
    assert.ok(forecast.probUp > 0 && forecast.probUp < 1, `probability out of range for ${months}`);
    assert.ok(Number.isFinite(forecast.change));
  }
});
