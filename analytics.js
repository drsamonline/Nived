/* Nived analytics — pure functions over a price series.
 *
 * Kept out of app.js so they can be tested without a DOM: see test/analytics.test.js.
 * Loaded as a plain script (window.NivedAnalytics) and exported for Node.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.NivedAnalytics = api;
}(typeof self !== 'undefined' ? self : this, function () {
  const sum = (values) => values.reduce((total, value) => total + value, 0);

  /* A deterministic PRNG, so a resample gives the same interval on every
     refresh instead of jittering between page loads. */
  function seededRandom(seed) {
    let value = seed >>> 0;
    return () => {
      value = (value * 1664525 + 1013904223) >>> 0;
      return value / 4294967296;
    };
  }

  /**
   * Search that forgives a typo. Returns 3 for a substring hit, 2 for a token
   * prefix hit, 1 for a single-edit typo on a word of four letters or more, and
   * 0 when nothing matches.
   */
  function editDistance(a, b) {
    const left = String(a), right = String(b);
    if (Math.abs(left.length - right.length) > 2) return 3;
    const rows = left.length + 1;
    const cols = right.length + 1;
    const grid = Array.from({ length: rows }, (_, i) => [i, ...Array(cols - 1).fill(0)]);
    for (let j = 1; j < cols; j += 1) grid[0][j] = j;
    for (let i = 1; i < rows; i += 1) {
      for (let j = 1; j < cols; j += 1) {
        const cost = left[i - 1] === right[j - 1] ? 0 : 1;
        grid[i][j] = Math.min(grid[i - 1][j] + 1, grid[i][j - 1] + 1, grid[i - 1][j - 1] + cost);
        // A transposition costs one edit, so "relaince" still finds "reliance".
        if (i > 1 && j > 1 && left[i - 1] === right[j - 2] && left[i - 2] === right[j - 1]) {
          grid[i][j] = Math.min(grid[i][j], grid[i - 2][j - 2] + 1);
        }
      }
    }
    return grid[rows - 1][cols - 1];
  }

  function searchScore(haystack, query) {
    const text = String(haystack || '').toLowerCase();
    const wanted = String(query || '').trim().toLowerCase();
    if (!wanted) return 3;
    if (text.includes(wanted)) return 3;
    const tokens = text.split(/[^a-z0-9]+/).filter(Boolean);
    const words = wanted.split(/\s+/).filter(Boolean);
    if (words.every((word) => tokens.some((token) => token.startsWith(word)))) return 2;
    if (words.every((word) => word.length >= 4 && tokens.some((token) => token.length >= 4 && editDistance(word, token) <= 1))) return 1;
    return 0;
  }

  /**
   * A price alert fires when the latest close crosses the level in the chosen
   * direction. Kept pure so the rule is testable and identical everywhere.
   */
  function checkAlert(alert, value) {
    if (!alert || !Number.isFinite(value) || !Number.isFinite(alert.price)) return null;
    if (alert.direction === 'above' && value >= alert.price) return 'above';
    if (alert.direction === 'below' && value <= alert.price) return 'below';
    return null;
  }

  /**
   * Volume context: the average and how much of it came on up days. Returns
   * null when the series carries no volume, so a panel can stay quiet rather
   * than show a zero.
   */
  function volumeStats(points) {
    if (!Array.isArray(points) || points.length < 3) return null;
    const usable = points.filter((point) => Number.isFinite(point.volume) && point.volume > 0);
    if (usable.length < 3) return null;
    const total = usable.reduce((sum, point) => sum + point.volume, 0);
    let upVolume = 0;
    for (let i = 1; i < usable.length; i += 1) {
      if (usable[i].close > usable[i - 1].close) upVolume += usable[i].volume;
    }
    const average = total / usable.length;
    return {
      average,
      samples: usable.length,
      upShare: total ? upVolume / total : null
    };
  }

  /**
   * A tiny path for the directory rows: the last N closes, scaled into a box.
   * Returns null when there is too little to draw, so a row can show nothing
   * rather than a misleading flat line.
   */
  function sparkPath(points, { width = 64, height = 18, samples = 24 } = {}) {
    if (!Array.isArray(points) || points.length < 3) return null;
    const slice = points.slice(-samples);
    const values = slice.map((point) => point.close).filter(Number.isFinite);
    if (values.length < 3) return null;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const step = width / (values.length - 1);
    const d = values
      .map((value, index) => `${index ? 'L' : 'M'}${(index * step).toFixed(1)},${(height - ((value - min) / span) * height).toFixed(1)}`)
      .join(' ');
    return { d, rising: values[values.length - 1] >= values[0], low: min, high: max, count: values.length };
  }

  /* Standard normal CDF, Abramowitz-Stegun 7.1.26 (|error| < 7.5e-8). */
  function normalCdf(z) {
    const sign = z < 0 ? -1 : 1;
    const x = Math.abs(z) / Math.SQRT2;
    const t = 1 / (1 + 0.3275911 * x);
    const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return 0.5 * (1 + sign * y);
  }

  /**
   * One horizon of the scenario, in the units a reader can act on: a
   * percentage move, its 80% range, and the chance the horizon ends higher.
   * The probability comes from the same lognormal model as the band — drift
   * over the horizon divided by its standard deviation.
   */
  function horizonForecast(points, months) {
    if (!Array.isArray(points) || points.length < 13) return null;
    const model = forecastModel(points);
    const spot = points[points.length - 1].close;
    if (!Number.isFinite(spot) || spot <= 0) return null;
    const years = months / 12;
    const drift = model.annualDrift * years;
    const sd = Math.max(1e-6, model.annualVol * Math.sqrt(years));
    const centre = spot * Math.exp(drift);
    const low = spot * Math.exp(drift - 1.28 * sd);
    const high = spot * Math.exp(drift + 1.28 * sd);
    return {
      months,
      spot,
      centre,
      low,
      high,
      change: centre / spot - 1,
      lowChange: low / spot - 1,
      highChange: high / spot - 1,
      halfWidth: (high - low) / 2 / spot,
      probUp: normalCdf(drift / sd),
      annualVol: model.annualVol,
      annualDrift: model.annualDrift
    };
  }

  /**
   * Align two monthly series on their common months and rebase both to 100 at
   * the first shared point, so two assets of different price and currency can
   * be compared on one axis.
   */
  function alignSeries(primary, secondary) {
    if (!Array.isArray(primary) || !Array.isArray(secondary) || primary.length < 2 || secondary.length < 2) return null;
    const monthKey = (time) => {
      const date = new Date(time);
      return date.getUTCFullYear() * 12 + date.getUTCMonth();
    };
    const secondaryByMonth = new Map(secondary.map((point) => [monthKey(point.time), point.close]));
    const pairs = primary
      .map((point) => ({ time: point.time, a: point.close, b: secondaryByMonth.get(monthKey(point.time)) }))
      .filter((pair) => Number.isFinite(pair.a) && Number.isFinite(pair.b) && pair.a > 0 && pair.b > 0);
    if (pairs.length < 2) return null;
    const baseA = pairs[0].a;
    const baseB = pairs[0].b;
    const last = pairs[pairs.length - 1];
    return {
      months: pairs.length,
      from: pairs[0].time,
      to: last.time,
      index: pairs.map((pair) => ({ a: (pair.a / baseA) * 100, b: (pair.b / baseB) * 100 })),
      returnA: last.a / baseA - 1,
      returnB: last.b / baseB - 1
    };
  }

  /**
   * Percentile bootstrap of the median. With 8-24 overlapping setups the
   * median alone reads more certain than it is, so every analog cell carries
   * an interval beside it.
   */
  function bootstrapMedianCI(values, { confidence = 0.9, samples = 400, seed = 7 } = {}) {
    if (!Array.isArray(values) || values.length < 3) return null;
    const random = seededRandom(seed + values.length * 131);
    const medians = [];
    for (let sample = 0; sample < samples; sample += 1) {
      const resample = [];
      for (let i = 0; i < values.length; i += 1) resample.push(values[Math.floor(random() * values.length)]);
      resample.sort((a, b) => a - b);
      medians.push(resample[Math.floor(resample.length / 2)]);
    }
    medians.sort((a, b) => a - b);
    const tail = (1 - confidence) / 2;
    const low = medians[Math.floor(tail * samples)];
    const high = medians[Math.min(samples - 1, Math.ceil((1 - tail) * samples) - 1)];
    return { low, high, confidence, samples };
  }
  const mean = (values) => (values.length ? sum(values) / values.length : 0);
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

const isCurrentMonth = (time) => {
  const now = new Date(), date = new Date(time);
  return date.getUTCFullYear() === now.getUTCFullYear() && date.getUTCMonth() === now.getUTCMonth();
};

const completeMonthly = (points) => (points.length > 1 && isCurrentMonth(points[points.length - 1].time) ? points.slice(0, -1) : points);

function monthNumber(time) {
  const date = new Date(time);
  return date.getUTCFullYear() * 12 + date.getUTCMonth();
}

const normalizeName = (value) => String(value).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * The same rule the snapshot script uses: the fund's base name must appear in
 * the AMFI scheme name, the plan must be Direct and the option Growth or
 * Cumulative. A token-overlap score is not safe — "Nifty 50" also matches
 * "Nifty Next 50", and "Growth Fund" also matches "Yearly Interval Fund".
 * Returns null when nothing qualifies, so the caller can say so instead of
 * showing the wrong fund.
 */
function pickScheme(list, item) {
  const wanted = normalizeName(item.name);
  if (!wanted) return null;
  return list
    .map((row) => {
      const candidate = normalizeName(row.schemeName);
      if (!candidate.includes(wanted)) return null;
      if (!candidate.includes('direct')) return null;
      if (!/growth|cumulative/.test(candidate)) return null;
      if (/(idcw|dividend|bonus|payout)/.test(candidate)) return null;
      return { ...row, score: 1000 - candidate.length };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)[0] || null;
}

function parseDdMmYyyy(value) {
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(String(value).trim());
  if (!match) return NaN;
  return Date.UTC(Number(match[3]), Number(match[2]) - 1, Number(match[1]));
}

function monthlyNav(payload) {
  const rows = (payload && payload.data ? payload.data : [])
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

function forecastModel(points) {
  const returns = [];
  for (let i = 1; i < points.length; i += 1) returns.push(Math.log(points[i].close / points[i - 1].close));
  const sample = returns.slice(-60);
  if (sample.length < 12) return { annualDrift: 0, annualVol: 0.25 };
  const average = mean(sample);
  const variance = sample.reduce((total, value) => total + (value - average) ** 2, 0) / Math.max(1, sample.length - 1);
  // Long-horizon drift is pulled hard toward zero: recent returns are not assumed to persist.
  const annualDrift = clamp(average * 12 * 0.2, -0.08, 0.08);
  const annualVol = clamp(Math.sqrt(variance * 12), 0.08, 1);
  return { annualDrift, annualVol };
}

function historicalSignal(points) {
  const closes = points.map((point) => point.close);
  const last = closes[closes.length - 1];
  const average = (n) => mean(closes.slice(-Math.min(n, closes.length)));
  const momentum = (n) => (closes.length > n ? last / closes[closes.length - 1 - n] - 1 : 0);
  const m3 = momentum(3), m6 = momentum(6), m12 = momentum(12);
  const sma3 = average(3), sma6 = average(6), sma12 = average(12);
  const recent = closes.slice(1).map((value, index) => Math.log(value / closes[index])).slice(-12);
  const centre = mean(recent);
  const vol = Math.sqrt(sum(recent.map((value) => (value - centre) ** 2)) / Math.max(1, recent.length - 1) * 12);
  let gains = 0, losses = 0;
  const daily = closes.slice(-15);
  for (let i = 1; i < daily.length; i += 1) {
    const delta = daily[i] - daily[i - 1];
    if (delta > 0) gains += delta; else losses -= delta;
  }
  const rsi = gains + losses ? (100 * gains) / (gains + losses) : 50;
  const peak = Math.max(...closes.slice(-Math.min(60, closes.length)));
  const drawdown = last / peak - 1;
  const trendPoints = (last > sma3 ? 1 : -1) + (last > sma6 ? 1 : -1) + (last > sma12 ? 1 : -1) + (m3 > 0 ? 1 : -1) + (m6 > 0 ? 1 : -1) + (m12 > 0 ? 1 : -1);
  const score = Math.round(50 + trendPoints * 5);
  const up = trendPoints >= 3, down = trendPoints <= -3;
  const pct = (value) => `${value >= 0 ? '+' : '−'}${Math.abs(value * 100).toFixed(1)}%`;
  return {
    score,
    label: up ? 'Constructive trend structure' : down ? 'Weak trend structure' : 'Mixed / range-bound structure',
    tone: up ? 'tone-up' : down ? 'tone-down' : 'tone-flat',
    text: `Composite trend score ${score}/100 from 3-, 6- and 12-month momentum plus price position against the 3-, 6- and 12-month averages. Momentum: 3M ${pct(m3)}, 6M ${pct(m6)}, 12M ${pct(m12)}. This is a descriptive technical score, not a probability of gains.`,
    metrics: [
      { label: '3-month return', value: pct(m3), note: last > sma3 ? 'Above 3M average' : 'Below 3M average' },
      { label: '6-month return', value: pct(m6), note: last > sma6 ? 'Above 6M average' : 'Below 6M average' },
      { label: '12-month return', value: pct(m12), note: last > sma12 ? 'Above 12M average' : 'Below 12M average' },
      { label: 'RSI · 14 months', value: rsi.toFixed(0), note: rsi > 70 ? 'Historically stretched high' : rsi < 30 ? 'Historically stretched low' : 'Middle range' },
      { label: 'Annualised volatility', value: `${(vol * 100).toFixed(1)}%`, note: 'From recent monthly returns' },
      { label: 'Drawdown vs 5-year high', value: pct(drawdown), note: 'Latest close vs the 60-month peak' }
    ],
    features: [m3, m6, m12, last > sma6 ? 1 : -1, vol]
  };
}

function historicalAnalogs(points, current) {
  const closes = points.map((point) => point.close);
  const rows = [];
  for (let i = 13; i < closes.length - 6; i += 1) {
    const prior = closes.slice(0, i + 1);
    const price = prior[prior.length - 1];
    const feature = [3, 6, 12].map((n) => price / prior[prior.length - 1 - n] - 1);
    const avg6 = mean(prior.slice(-6));
    const returns = prior.slice(1).map((value, index) => Math.log(value / prior[index])).slice(-12);
    const centre = mean(returns);
    const vol = Math.sqrt(sum(returns.map((value) => (value - centre) ** 2)) / Math.max(1, returns.length - 1) * 12);
    feature.push(price > avg6 ? 1 : -1, vol);
    const scales = [0.12, 0.2, 0.35, 2, 0.35];
    const distance = Math.sqrt(sum(feature.map((value, index) => ((value - current.features[index]) / scales[index]) ** 2)));
    rows.push({ distance, forward: [1, 3, 6].map((horizon) => closes[i + horizon] / price - 1) });
  }
  rows.sort((a, b) => a.distance - b.distance);
  const pool = rows.slice(0, Math.min(24, Math.max(8, Math.ceil(rows.length * 0.2))));
  if (pool.length < 6) {
    return { summary: 'At least 18 monthly observations are needed for a meaningful analog study. No comparable sample is available yet.', cells: [] };
  }
  const labels = ['1M forward', '3M forward', '6M forward'];
  const cells = labels.map((label, index) => {
    const values = pool.map((row) => row.forward[index]).sort((a, b) => a - b);
    const median = values[Math.floor(values.length / 2)];
    const upShare = pool.filter((row) => row.forward[index] > 0).length / pool.length;
    const interval = bootstrapMedianCI(values);
    const format = (value) => `${value >= 0 ? '+' : '−'}${Math.abs(value * 100).toFixed(1)}%`;
    return {
      label,
      value: `${format(median)} median`,
      note: `${Math.round(upShare * 100)}% positive · ${pool.length} matches`,
      interval: interval ? `90% interval ${format(interval.low)} to ${format(interval.high)}` : '',
      tone: median >= 0 ? 'tone-up' : 'tone-down'
    };
  });
  return {
    summary: `Compared the current 3/6/12-month momentum, 6-month trend position and volatility with the ${pool.length} nearest historical monthly setups. Forward returns are measured only after each past setup, so there is no look-ahead inside a comparison. This is a small, overlapping sample — not a calibrated forecast.`,
    cells
  };
}

function predictionAnalogs(points, horizon) {
  const closes = points.map((point) => point.close);
  const rows = [];
  // Each setup uses only data available at that date; its outcome is taken strictly later.
  for (let i = 13; i < closes.length - horizon; i += 1) {
    const price = closes[i];
    const momentum = (n) => price / closes[i - n] - 1;
    const windowReturns = [];
    for (let j = Math.max(1, i - 11); j <= i; j += 1) windowReturns.push(Math.log(closes[j] / closes[j - 1]));
    const centre = mean(windowReturns);
    const volatility = Math.sqrt(sum(windowReturns.map((value) => (value - centre) ** 2)) / Math.max(1, windowReturns.length - 1) * 12);
    const avg6 = mean(closes.slice(i - 5, i + 1));
    rows.push({
      feature: [momentum(3), momentum(6), momentum(12), price > avg6 ? 1 : -1, volatility],
      outcome: closes[i + horizon] / price - 1
    });
  }
  if (rows.length < 8) return { enough: false, count: rows.length };
  const now = closes.length - 1;
  const spot = closes[now];
  const recentReturns = [];
  for (let j = Math.max(1, now - 11); j <= now; j += 1) recentReturns.push(Math.log(closes[j] / closes[j - 1]));
  const centre = mean(recentReturns);
  const volatility = Math.sqrt(sum(recentReturns.map((value) => (value - centre) ** 2)) / Math.max(1, recentReturns.length - 1) * 12);
  const current = [
    now >= 3 ? spot / closes[now - 3] - 1 : 0,
    now >= 6 ? spot / closes[now - 6] - 1 : 0,
    now >= 12 ? spot / closes[now - 12] - 1 : 0,
    spot > mean(closes.slice(-6)) ? 1 : -1,
    volatility
  ];
  const scales = [0.12, 0.2, 0.35, 2, 0.35];
  rows.forEach((row) => { row.distance = Math.sqrt(sum(row.feature.map((value, index) => ((value - current[index]) / scales[index]) ** 2))); });
  rows.sort((a, b) => a.distance - b.distance);
  const matches = rows.slice(0, Math.min(24, Math.max(8, Math.ceil(rows.length * 0.2))));
  const outcomes = matches.map((row) => row.outcome).sort((a, b) => a - b);
  const median = outcomes[Math.floor(outcomes.length / 2)];
  const positive = matches.filter((row) => row.outcome > 0).length / matches.length;
  const negative = matches.filter((row) => row.outcome < 0).length / matches.length;
  const label = median > 0.01 && positive >= 0.58 ? 'Bullish' : median < -0.01 && negative >= 0.58 ? 'Bearish' : 'Neutral';
  return { enough: true, count: matches.length, median, positive, negative, label };
}

  return {
    isCurrentMonth, completeMonthly, monthNumber, normalizeName, pickScheme,
    parseDdMmYyyy, monthlyNav, forecastModel, historicalSignal, historicalAnalogs,
    predictionAnalogs, bootstrapMedianCI, alignSeries, sparkPath,
    searchScore, editDistance, volumeStats, checkAlert, horizonForecast, normalCdf
  };
}));
