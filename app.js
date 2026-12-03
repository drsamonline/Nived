const ASSETS = {
  stocks: [{
      name: 'Reliance Industries',
      symbol: 'RELIANCE',
      exchange: 'NSE',
      price: '2,936.50',
      change: '+1.24%',
      up: true,
      type: 'Large cap · Energy & retail',
      outlook: 'Positive',
      score: 72,
      risk: 'Moderate',
      summary: 'Sample momentum has strengthened. Energy transition, refining margins and retail growth are key themes to monitor.',
      signals: ['Momentum trending up', 'Near-term volatility moderate', 'Watch quarterly results']
    },
    {
      name: 'HDFC Bank',
      symbol: 'HDFCBANK',
      exchange: 'NSE',
      price: '1,682.25',
      change: '−0.38%',
      up: false,
      type: 'Large cap · Banking',
      outlook: 'Neutral',
      score: 54,
      risk: 'Moderate',
      summary: 'The sample trend is range-bound. Deposit growth, margins and asset quality are useful factors to track.',
      signals: ['Trend currently sideways', 'Banking sector mixed', 'Monitor deposit growth']
    },
    {
      name: 'Tata Consultancy Services',
      symbol: 'TCS',
      exchange: 'NSE',
      price: '3,891.00',
      change: '+0.76%',
      up: true,
      type: 'Large cap · IT services',
      outlook: 'Positive',
      score: 67,
      risk: 'Moderate',
      summary: 'This sample outlook sees steady momentum. IT demand, deal wins and currency moves can influence the trend.',
      signals: ['Momentum slightly positive', 'IT sector steady', 'Track global demand']
    },
    {
      name: 'Infosys',
      symbol: 'INFY',
      exchange: 'NSE',
      price: '1,528.40',
      change: '+0.19%',
      up: true,
      type: 'Large cap · IT services',
      outlook: 'Neutral',
      score: 58,
      risk: 'Moderate',
      summary: 'The illustrative trend is balanced. Forward guidance and global technology spending are key factors to watch.',
      signals: ['Momentum stabilising', 'Volatility moderate', 'Watch earnings guidance']
    },
    {
      name: 'ICICI Bank',
      symbol: 'ICICIBANK',
      exchange: 'NSE',
      price: '1,198.75',
      change: '+0.91%',
      up: true,
      type: 'Large cap · Banking',
      outlook: 'Positive',
      score: 69,
      risk: 'Moderate',
      summary: 'Sample indicators suggest improving momentum. Sector cues, deposit trends and asset quality remain relevant.',
      signals: ['Momentum improving', 'Sector tone constructive', 'Monitor credit quality']
    },
    {
      name: 'Tata Motors (commercial vehicles)',
      symbol: 'TMCV',
      ticker: 'TMCV.NS',
      exchange: 'NSE',
      price: '987.30',
      change: '−0.62%',
      up: false,
      type: 'Large cap · Auto',
      outlook: 'Neutral',
      score: 51,
      risk: 'Elevated',
      summary: 'The commercial-vehicle business after the 2025 demerger; the passenger-vehicle business lists separately as TMPV. Auto demand, product mix and margins are the factors to watch.',
      signals: ['Momentum mixed', 'Volatility elevated', 'Post-demerger history is short']
    },
    {
      name: 'State Bank of India',
      symbol: 'SBIN',
      exchange: 'NSE',
      price: '839.25',
      change: '+0.53%',
      up: true,
      type: 'Large cap · Public sector banking',
      outlook: 'Positive',
      score: 64,
      risk: 'Moderate',
      summary: 'Illustrative pattern is constructive but can shift with rate expectations. Track credit growth, deposit costs and asset quality.',
      signals: ['Trend above recent range', 'Rates and deposit costs matter', 'Review quarterly asset quality']
    },
    {
      name: 'Axis Bank',
      symbol: 'AXISBANK',
      exchange: 'NSE',
      price: '1,196.80',
      change: '−0.21%',
      up: false,
      type: 'Large cap · Banking',
      outlook: 'Neutral',
      score: 52,
      risk: 'Moderate',
      summary: 'The sample pattern is consolidating. Margin performance, deposit growth and sector-wide movements are worth monitoring.',
      signals: ['Consolidating sample pattern', 'Banking sector cues mixed', 'Track margins and deposits']
    },
    {
      name: 'Kotak Mahindra Bank',
      symbol: 'KOTAKBANK',
      exchange: 'NSE',
      price: '1,742.60',
      change: '+0.28%',
      up: true,
      type: 'Large cap · Banking',
      outlook: 'Neutral',
      score: 56,
      risk: 'Moderate',
      summary: 'Illustrative momentum is modest. Loan growth, margins and regulatory developments may shape the longer-term picture.',
      signals: ['Momentum near neutral', 'Watch loan growth', 'Review company updates']
    },
    {
      name: 'Larsen & Toubro',
      symbol: 'LT',
      exchange: 'NSE',
      price: '3,624.00',
      change: '+0.87%',
      up: true,
      type: 'Large cap · Infrastructure',
      outlook: 'Positive',
      score: 70,
      risk: 'Moderate',
      summary: 'The sample pattern is firm. Order inflows, project execution and capital spending are key industry signals.',
      signals: ['Positive sample momentum', 'Infrastructure theme in focus', 'Track order book and execution']
    },
    {
      name: 'NTPC',
      symbol: 'NTPC',
      exchange: 'NSE',
      price: '374.20',
      change: '+0.32%',
      up: true,
      type: 'Large cap · Public sector energy',
      outlook: 'Neutral',
      score: 58,
      risk: 'Moderate',
      summary: 'Illustrative trend is steady. Power demand, capacity additions, fuel availability and policy are useful context.',
      signals: ['Steady sample trend', 'Power demand is a key driver', 'Watch capacity and policy updates']
    },
    {
      name: 'Power Grid Corporation',
      symbol: 'POWERGRID',
      exchange: 'NSE',
      price: '332.15',
      change: '−0.14%',
      up: false,
      type: 'Large cap · Public sector utilities',
      outlook: 'Neutral',
      score: 55,
      risk: 'Moderate',
      summary: 'The sample pattern is broadly range-bound. Transmission investment, regulated returns and project progress are worth following.',
      signals: ['Range-bound sample pattern', 'Utility sector typically rate-sensitive', 'Track project execution']
    },
    {
      name: 'Oil & Natural Gas Corporation',
      symbol: 'ONGC',
      exchange: 'NSE',
      price: '276.40',
      change: '+0.67%',
      up: true,
      type: 'Large cap · Public sector energy',
      outlook: 'Positive',
      score: 63,
      risk: 'Elevated',
      summary: 'The illustrative pattern is positive, but energy prices and policy can drive sharp changes. Treat the signal as uncertain.',
      signals: ['Positive sample momentum', 'Sensitive to commodity prices', 'Monitor policy and production']
    },
    {
      name: 'Coal India',
      symbol: 'COALINDIA',
      exchange: 'NSE',
      price: '481.70',
      change: '−0.35%',
      up: false,
      type: 'Large cap · Public sector energy',
      outlook: 'Neutral',
      score: 51,
      risk: 'Elevated',
      summary: 'The sample pattern is mixed. Commodity demand, production volumes, policy and distributions may influence performance.',
      signals: ['Mixed sample trend', 'Commodity and policy-sensitive', 'Check production updates']
    },
    {
      name: 'Bharat Electronics',
      symbol: 'BEL',
      exchange: 'NSE',
      price: '318.55',
      change: '+1.08%',
      up: true,
      type: 'Large cap · Public sector defence',
      outlook: 'Positive',
      score: 71,
      risk: 'Elevated',
      summary: 'Illustrative momentum is strong, though order-dependent businesses can be volatile. Track order inflows and execution.',
      signals: ['Strong sample momentum', 'Defence orders are a key driver', 'Watch delivery and valuation risk']
    },
    {
      name: 'Hindustan Aeronautics',
      symbol: 'HAL',
      exchange: 'NSE',
      price: '4,745.00',
      change: '+0.44%',
      up: true,
      type: 'Large cap · Public sector aerospace',
      outlook: 'Positive',
      score: 66,
      risk: 'Elevated',
      summary: 'The sample trend is constructive. Long-cycle defence orders, production capacity and execution timelines matter.',
      signals: ['Constructive sample trend', 'Order execution is important', 'Expect possible headline volatility']
    },
    {
      name: 'Maruti Suzuki India',
      symbol: 'MARUTI',
      exchange: 'NSE',
      price: '12,610.00',
      change: '+0.23%',
      up: true,
      type: 'Large cap · Auto',
      outlook: 'Neutral',
      score: 57,
      risk: 'Moderate',
      summary: 'Illustrative price action is balanced. Vehicle demand, product launches, input costs and competition are key factors.',
      signals: ['Balanced sample momentum', 'Track monthly sales', 'Watch costs and new launches']
    },
    {
      name: 'Bharti Airtel',
      symbol: 'BHARTIARTL',
      exchange: 'NSE',
      price: '1,448.60',
      change: '+0.61%',
      up: true,
      type: 'Large cap · Telecom',
      outlook: 'Positive',
      score: 65,
      risk: 'Moderate',
      summary: 'Sample momentum is improving. Subscriber trends, average revenue per user and capital expenditure are useful indicators.',
      signals: ['Improving sample trend', 'Track subscriber and ARPU data', 'Review capex plans']
    },
    {
      name: 'Hindustan Unilever',
      symbol: 'HINDUNILVR',
      exchange: 'NSE',
      price: '2,391.45',
      change: '−0.12%',
      up: false,
      type: 'Large cap · Consumer goods',
      outlook: 'Neutral',
      score: 53,
      risk: 'Moderate',
      summary: 'The illustrative pattern is steady to mixed. Volume growth, rural demand and input costs can shape the outlook.',
      signals: ['Near-neutral sample pattern', 'Watch volume growth', 'Track rural demand and costs']
    },
    {
      name: 'Sun Pharmaceutical Industries',
      symbol: 'SUNPHARMA',
      exchange: 'NSE',
      price: '1,543.80',
      change: '+0.49%',
      up: true,
      type: 'Large cap · Pharmaceuticals',
      outlook: 'Positive',
      score: 62,
      risk: 'Moderate',
      summary: 'The sample trend is modestly positive. Product mix, regulatory updates and overseas business are relevant factors.',
      signals: ['Positive sample momentum', 'Pharma headlines can move prices', 'Monitor regulatory updates']
    },
    {
      name: 'Tata Steel',
      symbol: 'TATASTEEL',
      exchange: 'NSE',
      price: '174.65',
      change: '−0.46%',
      up: false,
      type: 'Large cap · Metals',
      outlook: 'Neutral',
      score: 49,
      risk: 'Elevated',
      summary: 'The illustrative pattern is mixed and commodity-sensitive. Steel prices, input costs and global demand affect volatility.',
      signals: ['Mixed sample trend', 'Sensitive to global steel prices', 'Monitor demand and input costs']
    },
    {
      name: 'Adani Ports and Special Economic Zone',
      symbol: 'ADANIPORTS',
      exchange: 'NSE',
      price: '1,463.20',
      change: '+0.72%',
      up: true,
      type: 'Large cap · Ports & logistics',
      outlook: 'Positive',
      score: 63,
      risk: 'Elevated',
      summary: 'Illustrative momentum is positive. Cargo volumes, trade conditions, leverage and company announcements warrant review.',
      signals: ['Positive sample momentum', 'Track cargo volumes', 'Company and market risk can be elevated']
    },
    {
      name: 'HDFC Life Insurance',
      symbol: 'HDFCLIFE',
      exchange: 'NSE',
      price: '621.35',
      change: '+0.17%',
      up: true,
      type: 'Large cap · Insurance',
      outlook: 'Neutral',
      score: 55,
      risk: 'Moderate',
      summary: 'The sample pattern is stable. New business growth, persistency and distribution mix are useful measures to track.',
      signals: ['Stable sample trend', 'Review new business growth', 'Track persistency and margins']
    },
    {
      name: 'Indian Oil Corporation',
      symbol: 'IOC',
      exchange: 'NSE',
      price: '166.80',
      change: '−0.29%',
      up: false,
      type: 'Large cap · Public sector energy',
      outlook: 'Neutral',
      score: 50,
      risk: 'Elevated',
      summary: 'Illustrative movement is mixed and can be affected by crude prices, refining margins and policy decisions.',
      signals: ['Mixed sample momentum', 'Sensitive to crude and refining margins', 'Watch policy announcements']
    }
  ],
  metals: [{
      name: 'Gold futures · COMEX', symbol: 'GOLD', ticker: 'GC=F', exchange: 'COMEX', price: '—', change: '—', up: true, type: 'Precious metal · USD/oz', outlook: 'Data pending', score: 50, risk: 'High', summary: 'Gold futures are a liquid global reference price. Futures can differ from Indian retail gold prices because of currency, duties, local premiums and contract rolls.', signals: ['Track US dollar and real yields', 'Futures prices are not Indian retail rates', 'High volatility and rollover risk']
    }, {
      name: 'Silver futures · COMEX', symbol: 'SILVER', ticker: 'SI=F', exchange: 'COMEX', price: '—', change: '—', up: true, type: 'Precious metal · USD/oz', outlook: 'Data pending', score: 50, risk: 'High', summary: 'Silver has both precious-metal and industrial demand drivers. This futures series is not the same as local Indian spot pricing.', signals: ['Sensitive to industrial demand', 'Can be more volatile than gold', 'Currency and contract rolls affect local returns']
    }, {
      name: 'Copper futures · COMEX', symbol: 'COPPER', ticker: 'HG=F', exchange: 'COMEX', price: '—', change: '—', up: true, type: 'Industrial metal · USD/lb', outlook: 'Data pending', score: 50, risk: 'High', summary: 'Copper futures offer a liquid global industrial-metals reference. Prices can react sharply to China demand, inventories and supply disruptions.', signals: ['Watch global manufacturing demand', 'Inventory and supply headlines matter', 'Futures are leveraged instruments']
    }, {
      name: 'Nippon India GoldBeES ETF', symbol: 'GOLDBEES', ticker: 'GOLDBEES.NS', exchange: 'NSE', price: '—', change: '—', up: true, type: 'Gold ETF · India', outlook: 'Data pending', score: 50, risk: 'Moderate', summary: 'An Indian exchange-traded gold product. Market price can differ from indicative NAV; check liquidity, tracking difference and expenses.', signals: ['Indian exchange-traded exposure', 'Check bid–ask spread and tracking difference', 'ETF market price may differ from NAV']
    }, {
      name: 'Nippon India SilverBeES ETF', symbol: 'SILVERBEES', ticker: 'SILVERBEES.NS', exchange: 'NSE', price: '—', change: '—', up: true, type: 'Silver ETF · India', outlook: 'Data pending', score: 50, risk: 'High', summary: 'An Indian exchange-traded silver product. Silver may be substantially more volatile than gold; compare liquidity, tracking and costs.', signals: ['Indian exchange-traded exposure', 'Silver price volatility can be high', 'Check spreads and tracking difference']
    }, {
      name: 'HDFC Gold ETF', symbol: 'HDFCGOLD', ticker: 'HDFCGOLD.NS', exchange: 'NSE', price: '—', change: '—', up: true, type: 'Gold ETF · India', outlook: 'Data pending', score: 50, risk: 'Moderate', summary: 'Indian gold ETF market price history is used for analysis when the data provider supplies it. NAV, liquidity and tracking differences matter.', signals: ['Compare expense ratio and tracking', 'Review trading liquidity', 'Local price includes currency and market effects']
    }
  ],
  funds: [{
      name: 'Parag Parikh Flexi Cap Fund',
      symbol: 'PPFAS · Direct Growth',
      exchange: 'MF',
      price: '₹ 78.42',
      change: '+0.48%',
      up: true,
      type: 'Equity · Flexi cap',
      outlook: 'Positive',
      score: 68,
      risk: 'Moderate',
      summary: 'Illustrative fund snapshot with a diversified equity mandate. Compare rolling returns, expenses and portfolio holdings before deciding.',
      signals: ['Diversified equity mandate', 'Review rolling returns', 'Check latest portfolio']
    },
    {
      name: 'HDFC Nifty 50 Index Fund',
      symbol: 'HDFC Index · Direct Growth',
      exchange: 'MF',
      price: '₹ 214.68',
      change: '+0.42%',
      up: true,
      type: 'Index · Large cap',
      outlook: 'Positive',
      score: 64,
      risk: 'Moderate',
      summary: 'An index-tracking sample profile. Tracking error, expense ratio and benchmark fit are important comparison points.',
      signals: ['Tracks NIFTY 50', 'Check tracking error', 'Review expense ratio']
    },
    {
      name: 'SBI Small Cap Fund',
      symbol: 'SBIMF · Direct Growth',
      exchange: 'MF',
      price: '₹ 182.16',
      change: '−0.31%',
      up: false,
      type: 'Equity · Small cap',
      outlook: 'Cautious',
      score: 43,
      risk: 'High',
      summary: 'Small-cap funds can experience larger swings. Consider time horizon, diversification and risk tolerance when researching.',
      signals: ['Higher volatility profile', 'Long horizon typically needed', 'Review portfolio exposure']
    },
    {
      name: 'ICICI Prudential Balanced Advantage',
      symbol: 'ICICI Pru BAF · Direct Growth',
      exchange: 'MF',
      price: '₹ 72.91',
      change: '+0.16%',
      up: true,
      type: 'Hybrid · Dynamic allocation',
      outlook: 'Neutral',
      score: 56,
      risk: 'Moderate',
      summary: 'A hybrid sample profile with dynamic allocation. Review scheme strategy and allocation history alongside your goals.',
      signals: ['Dynamic allocation strategy', 'Check equity-debt mix', 'Compare consistency']
    },
    {
      name: 'Nippon India Large Cap Fund',
      symbol: 'Nippon · Direct Growth',
      exchange: 'MF',
      price: '₹ 3,412.60',
      change: '+0.62%',
      up: true,
      type: 'Equity · Large cap',
      outlook: 'Positive',
      score: 66,
      risk: 'Elevated',
      summary: 'Mid-cap funds may see wider price swings. Track portfolio concentration and rolling performance.',
      signals: ['Mid-cap exposure', 'Volatility can be elevated', 'Review holdings']
    },
    {
      name: 'UTI Nifty 50 Index Fund',
      symbol: 'UTI · Direct Growth',
      exchange: 'MF',
      price: '₹ 164.28',
      change: '+0.42%',
      up: true,
      type: 'Index · Large cap',
      outlook: 'Positive',
      score: 63,
      risk: 'Moderate',
      summary: 'A broad-market index fund sample. Check tracking difference, costs and suitability against your investment horizon.',
      signals: ['Broad NIFTY 50 exposure', 'Compare tracking difference', 'Check fund costs']
    },
    {
      name: 'SBI Large Cap Fund',
      symbol: 'SBI · Direct Growth',
      exchange: 'MF',
      price: '₹ 92.36',
      change: '+0.27%',
      up: true,
      type: 'Equity · Large cap',
      outlook: 'Neutral',
      score: 57,
      risk: 'Moderate',
      summary: 'Illustrative large-cap fund profile. Compare benchmark-relative rolling returns, costs, portfolio overlap and risk.',
      signals: ['Large-cap equity profile', 'Compare rolling returns', 'Review holdings and costs']
    },
    {
      name: 'HDFC Mid Cap Fund',
      symbol: 'HDFC Mid-Cap · Direct Growth',
      exchange: 'MF',
      price: '₹ 198.52',
      change: '−0.22%',
      up: false,
      type: 'Equity · Mid cap',
      outlook: 'Neutral',
      score: 52,
      risk: 'Elevated',
      summary: 'Mid-cap funds can be volatile and sensitive to market cycles. Review rolling returns, drawdowns and concentration.',
      signals: ['Mid-cap volatility', 'Review downside history', 'Check portfolio concentration']
    },
    {
      name: 'ICICI Prudential Nifty 50 Index Fund',
      symbol: 'ICICI Pru Nifty 50 · Direct Growth',
      exchange: 'MF',
      price: '₹ 253.14',
      change: '+0.42%',
      up: true,
      type: 'Index · Large cap',
      outlook: 'Positive',
      score: 63,
      risk: 'Moderate',
      summary: 'Illustrative index fund profile. Compare tracking difference and total costs with other funds tracking the same benchmark.',
      signals: ['NIFTY 50 index exposure', 'Compare tracking difference', 'Check total costs']
    }
  ]
};
// Placeholder quotes and directional styling are cleared until verified history loads.
/* ============================================================================
   Nived — India Market Intelligence
   Static dashboard: no build step at runtime, no framework.
   Data: Yahoo Finance chart feed (via a public CORS relay) for shares, indices,
   metals and ETFs; AMFI NAV history published by MFAPI for mutual funds.
   ========================================================================== */
'use strict';

/* Pure analytics live in analytics.js so they can be unit-tested without a DOM. */
const {
  isCurrentMonth, completeMonthly, forecastModel, historicalSignal,
  historicalAnalogs, predictionAnalogs, monthNumber, pickScheme, monthlyNav,
  alignSeries, sparkPath, searchScore, volumeStats, checkAlert, horizonForecast
} = window.NivedAnalytics;

/* ---------- formatting helpers ---------- */
const $ = (id) => document.getElementById(id);
const inr = (value, digits = 2) => Number(value).toLocaleString('en-IN', { minimumFractionDigits: digits, maximumFractionDigits: digits });
const compactNumber = (value) => {
  if (!Number.isFinite(value)) return '—';
  if (value >= 1e7) return `${(value / 1e7).toFixed(2)} cr`;
  if (value >= 1e5) return `${(value / 1e5).toFixed(1)} lakh`;
  if (value >= 1e3) return `${(value / 1e3).toFixed(1)}k`;
  return String(Math.round(value));
};
const money = (value, currency, digits = 2) => `${currency === 'INR' ? '₹' : '$'}${inr(value, digits)}`;
const signedPct = (value, digits = 2) => `${value >= 0 ? '+' : '−'}${inr(Math.abs(value), digits)}%`;
const dateText = (ms) => new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
const shortDate = (ms) => new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' });
/* Axis labels: add the year when the point is not from this year. */
const axisDate = (ms) => {
  const date = new Date(ms);
  const sameYear = date.getUTCFullYear() === new Date().getUTCFullYear();
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: sameYear ? undefined : 'numeric', timeZone: 'Asia/Kolkata' });
};
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* A monthly bar for the month we are in is partial: its "close" is just the
   latest observation. Statistics use complete months so a half-finished month
   cannot read as a finished one. */
const sum = (values) => values.reduce((total, value) => total + value, 0);
const mean = (values) => (values.length ? sum(values) / values.length : 0);

/* ---------- storage ---------- */
const KEY = {
  chart: 'nived.chart.v4:',
  fund: 'nived.fund.v4:',
  saved: 'nived.saved.v1',
  selection: 'nived.selection.v1',
  filters: 'nived.filters.v1',
  alerts: 'nived.alerts.v1',
  journal: 'nived.journal.v1'
};
const CHART_TTL = 30 * 60 * 1000;
const FUND_TTL = 12 * 60 * 60 * 1000;

function readJSON(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (error) { return null; }
}
function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (error) { return false; }
}

/* ---------- network ---------- */
/* Yahoo does not send CORS headers, so the browser cannot read it directly.
   We race the direct call (fails fast, works if CORS is ever opened) with a
   few public relays and keep the first valid answer. */
const RELAYS = [
  (url) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
  (url) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`,
  (url) => `https://corsproxy.io/?url=${encodeURIComponent(url)}`
];

/* The relay that answered last time is tried alone; only when it fails do we
   race the rest. That keeps a warm page at one request per series instead of
   four, which matters on a metered connection. */
const RELAY_KEY = 'nived.relay.v1';

async function firstResponse(attempts, parse, timeout = 9000) {
  const controllers = attempts.map(() => new AbortController());
  const guard = setTimeout(() => controllers.forEach((controller) => controller.abort()), timeout + 1500);
  try {
    return await Promise.any(attempts.map(async (attempt, index) => {
      const timer = setTimeout(() => controllers[index].abort(), timeout);
      try {
        const response = await fetch(attempt.url, { signal: controllers[index].signal, cache: 'no-store', referrerPolicy: 'no-referrer' });
        if (!response.ok) throw new Error(`Provider returned HTTP ${response.status}`);
        const data = await parse(response);
        return { data, route: attempt.route };
      } finally {
        clearTimeout(timer);
      }
    }));
  } finally {
    clearTimeout(guard);
    controllers.forEach((controller) => controller.abort());
  }
}

function allRoutes(target) {
  // Direct first (cheap to fail if CORS is closed), then every relay.
  return [{ url: target, route: -1 }, ...RELAYS.map((build, index) => ({ url: build(target), route: index }))];
}

async function fetchChartJSON(target) {
  const remembered = readJSON(RELAY_KEY);
  const warm = Number.isInteger(remembered) && RELAYS[remembered];
  const first = warm ? [{ url: RELAYS[remembered](target), route: remembered }] : allRoutes(target);
  try {
    const { data, route } = await firstResponse(first, (response) => response.json());
    if (route >= 0) writeJSON(RELAY_KEY, route);
    return data;
  } catch (error) {
    if (!warm) throw error;
    const { data, route } = await firstResponse(allRoutes(target), (response) => response.json());
    if (route >= 0) writeJSON(RELAY_KEY, route);
    return data;
  }
}

/* GitHub Actions writes data/market.json from the data branch every half hour.
   raw.githubusercontent.com sends CORS headers, so a static page can read it.
   This is the primary source; the relays below are the fallback. */
const SNAPSHOT_URLS = [
  // Published every 30 minutes by the data workflow, served with CORS.
  'https://raw.githubusercontent.com/drsamonline/Nived/data/market.json',
  // A copy committed with the site, used when the published one is unreachable.
  'data/market.json'
];
const SNAPSHOT_TTL = 6 * 60 * 60 * 1000;
const BUILD = '3.0';
let snapshotPromise = null;
const snapshotIssues = [];

async function fetchSnapshot(url, attempt = 0) {
  try {
    const response = await fetch(url, { cache: 'no-store', referrerPolicy: 'no-referrer' });
    if (!response.ok) {
      snapshotIssues.push(`${url.includes('raw.githubusercontent') ? 'published' : 'bundled'} snapshot: HTTP ${response.status}`);
      return null;
    }
    const data = await response.json();
    if (!data || !data.series) {
      snapshotIssues.push(`${url.includes('raw.githubusercontent') ? 'published' : 'bundled'} snapshot: unexpected contents`);
      return null;
    }
    return data;
  } catch (error) {
    if (attempt < 1) {
      await new Promise((resolve) => setTimeout(resolve, 700));
      return fetchSnapshot(url, attempt + 1);
    }
    snapshotIssues.push(`${url.includes('raw.githubusercontent') ? 'published' : 'bundled'} snapshot: ${error && error.name === 'TypeError' ? 'network blocked' : (error && error.message) || 'request failed'}`);
    return null;
  }
}

/* The published snapshot is the canonical source and is refreshed every half
   hour; the copy committed with the site is the offline fallback. */
function loadSnapshot() {
  if (snapshotPromise) return snapshotPromise;
  snapshotPromise = (async () => {
    for (const url of SNAPSHOT_URLS) {
      const snapshot = await fetchSnapshot(url);
      if (snapshot) return snapshot;
    }
    return null;
  })();
  return snapshotPromise;
}

const inflight = new Map();
let cacheBypassUntil = 0;
const bypassing = () => Date.now() < cacheBypassUntil;

async function fetchChartSeries(ticker, range, interval, extra = '') {
  const target = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}?range=${range}&interval=${interval}${extra}`;
  const cacheKey = KEY.chart + target;
  const cached = readJSON(cacheKey);
  if (!bypassing() && cached && Date.now() - cached.savedAt < CHART_TTL && cached.payload) {
    // Keep the origin: the status line must still say where the numbers came from.
    return { payload: cached.payload, savedAt: cached.savedAt, stale: false, source: cached.source || null };
  }
  if (inflight.has(target)) return inflight.get(target);
  const job = (async () => {
    const snapshot = await loadSnapshot();
    const snapPayload = snapshot && snapshot.series && snapshot.series[ticker] && snapshot.series[ticker][`${range}|${interval}`];
    if (snapPayload) {
      const savedAt = snapshot.generatedAt || Date.now();
      writeJSON(cacheKey, { savedAt, payload: snapPayload, source: 'snapshot' });
      return { payload: snapPayload, savedAt, stale: Date.now() - savedAt > SNAPSHOT_TTL, source: 'snapshot' };
    }
    try {
      const payload = await fetchChartJSON(target);
      const result = payload && payload.chart && payload.chart.result && payload.chart.result[0];
      if (!result || (payload.chart && payload.chart.error)) {
        throw new Error((payload && payload.chart && payload.chart.error && payload.chart.error.description) || 'The provider returned no price series');
      }
      writeJSON(cacheKey, { savedAt: Date.now(), payload, source: 'relay' });
      return { payload, savedAt: Date.now(), stale: false, source: 'relay' };
    } catch (error) {
      if (cached && cached.payload && cached.payload.chart && cached.payload.chart.result && cached.payload.chart.result[0]) {
        return { payload: cached.payload, savedAt: cached.savedAt, stale: true };
      }
      throw new Error('The market data provider did not answer. It may be rate-limiting or blocked on this network.');
    }
  })();
  inflight.set(target, job);
  try {
    return await job;
  } finally {
    inflight.delete(target);
  }
}

function pointsFromChart(payload) {
  const result = payload && payload.chart && payload.chart.result && payload.chart.result[0];
  const quote = result && result.indicators && result.indicators.quote && result.indicators.quote[0];
  if (!result || !result.timestamp || !quote || !quote.close) return { points: [], result: null };
  // Prefer split- and dividend-adjusted closes: raw closes distort momentum and
  // volatility across a corporate action. Indices and futures have no adjusted
  // series, so they fall back to the raw close.
  const adjusted = result.indicators && result.indicators.adjclose && result.indicators.adjclose[0] && result.indicators.adjclose[0].adjclose;
  const closes = Array.isArray(adjusted) && adjusted.filter(Number.isFinite).length > quote.close.filter(Number.isFinite).length / 2
    ? adjusted
    : quote.close;
  const volumes = quote.volume || [];
  const points = result.timestamp
    .map((time, index) => ({ time: time * 1000, close: closes[index], volume: volumes[index] }))
    .filter((point) => Number.isFinite(point.close) && point.close > 0);
  return { points, result };
}

/* ---------- mutual fund NAV via MFAPI (AMFI data) ---------- */




async function fetchFundSeries(item) {
  const cacheKey = KEY.fund + item.name;
  const cached = readJSON(cacheKey);
  if (!bypassing() && cached && Date.now() - cached.savedAt < FUND_TTL && cached.points && cached.points.length) {
    return { points: cached.points, schemeName: cached.schemeName, schemeCode: cached.schemeCode, savedAt: cached.savedAt, stale: false };
  }
  const snapshot = await loadSnapshot();
  const snapFund = snapshot && snapshot.funds && snapshot.funds[item.name];
  if (snapFund && Array.isArray(snapFund.points) && snapFund.points.length) {
    const savedAt = snapshot.generatedAt || Date.now();
    const record = { savedAt, points: snapFund.points, schemeName: snapFund.schemeName, schemeCode: snapFund.schemeCode };
    writeJSON(cacheKey, record);
    return { ...record, stale: Date.now() - savedAt > SNAPSHOT_TTL, source: 'snapshot' };
  }
  try {
    const searchResult = await firstResponse(
      [{ url: `https://api.mfapi.in/mf/search?q=${encodeURIComponent(item.name)}`, route: 0 }],
      (response) => response.json(),
      12000
    );
    const search = searchResult.data;
    if (!Array.isArray(search) || !search.length) throw new Error('AMFI scheme search returned nothing');
    const best = pickScheme(search, item);
    if (!best) throw new Error('No AMFI scheme name matches this fund, so no NAV history is shown');
    const navResult = await firstResponse(
      [{ url: `https://api.mfapi.in/mf/${best.schemeCode}`, route: 0 }],
      (response) => response.json(),
      15000
    );
    const payload = navResult.data;
    const points = monthlyNav(payload);
    if (points.length < 6) throw new Error('AMFI returned too little NAV history for this scheme');
    const record = { savedAt: Date.now(), points, schemeName: (payload.meta && payload.meta.scheme_name) || best.schemeName, schemeCode: best.schemeCode };
    writeJSON(cacheKey, record);
    return { ...record, stale: false };
  } catch (error) {
    if (cached && cached.points && cached.points.length) {
      return { points: cached.points, schemeName: cached.schemeName, schemeCode: cached.schemeCode, savedAt: cached.savedAt, stale: true };
    }
    throw new Error(`${error.message || 'Fund NAV history is unavailable'}. NAV history comes from AMFI via MFAPI; it can be slow or briefly unreachable.`);
  }
}

/* ---------- asset directory ---------- */
ASSETS.stocks.forEach((item) => { if (!item.ticker) item.ticker = `${item.symbol}.NS`; });
Object.values(ASSETS).flat().forEach((item) => {
  item.price = '—';
  item.change = '';
  item.up = undefined;
});

const state = {
  type: 'stocks',
  selected: null,
  saved: new Set(readJSON(KEY.saved) || []),
  announce: true,
  savedOnly: false,
  sort: 'name',
  history: new Map(),
  pulseRange: '1M',
  compare: null,
  horizon: 12,
  alerts: readJSON(KEY.alerts) || {},
  lastTrade: 0,
  prediction: null
};
const keyOf = (item) => (item.exchange === 'MF' ? `fund:${item.name}` : `market:${item.symbol}`);
const keyFromUrl = () => {
  try { return decodeURIComponent((location.hash || '').replace(/^#/, '')) || null; } catch (error) { return null; }
};
function rememberFilters() {
  writeJSON(KEY.filters, { sector: $('sectorFilter').value, savedOnly: state.savedOnly, sort: state.sort, horizon: state.horizon });
}


function applyFilters() {
  const saved = readJSON(KEY.filters) || {};
  if (saved.sort && $('sortBy')) { $('sortBy').value = saved.sort; state.sort = saved.sort; }
  if ([1, 3, 6, 12, 36, 60].includes(Number(saved.horizon))) state.horizon = Number(saved.horizon);
  state.savedOnly = Boolean(saved.savedOnly);
  const button = $('watchlistFilter');
  if (button) {
    button.setAttribute('aria-pressed', String(state.savedOnly));
    button.classList.toggle('is-on', state.savedOnly);
    button.textContent = state.savedOnly ? '★ Saved only' : '☆ Saved';
  }
  if (saved.sector && saved.sector !== 'all') {
    const exists = [...$('sectorFilter').options].some((option) => option.value === saved.sector);
    if (exists) $('sectorFilter').value = saved.sector;
  }
}

function rememberSelection(key) {
  writeJSON(KEY.selection, key);
  try { history.replaceState(null, '', `#${encodeURIComponent(key)}`); } catch (error) { /* file:// */ }
}
const sectorOf = (item) => item.type.split(' · ').at(-1);
const typeOfKey = (key) => Object.keys(ASSETS).find((type) => ASSETS[type].some((item) => keyOf(item) === key));

/* ============================================================================
   Analytics — all descriptive, all computed from observed history only
   ========================================================================== */





/* ---------- prediction journal (browser-local audit trail) ---------- */
function updatePredictionJournal(points, item, key) {
  const journal = readJSON(KEY.journal) || [];
  const latest = points[points.length - 1];
  const anchorMonth = monthNumber(latest.time);
  [1, 3, 6, 12].forEach((horizon) => {
    const result = predictionAnalogs(points, horizon);
    if (!result.enough) return;
    const id = `${key}:${horizon}:${anchorMonth}`;
    const existing = journal.find((row) => row.key === id);
    const record = {
      key: id, asset: key, name: item.name, horizon, anchorMonth,
      anchorTime: latest.time, anchorPrice: latest.close,
      call: result.label, median: result.median, matches: result.count,
      positive: result.positive, updatedAt: Date.now()
    };
    if (existing) Object.assign(existing, record);
    else journal.push(record);
  });
  journal.forEach((record) => {
    if (record.asset !== key || record.outcome !== undefined) return;
    const targetMonth = record.anchorMonth + Number(record.horizon);
    const observed = points.find((point) => monthNumber(point.time) >= targetMonth);
    if (!observed) return;
    const change = observed.close / record.anchorPrice - 1;
    record.outcome = change;
    record.actual = change > 0.02 ? 'Bullish' : change < -0.02 ? 'Bearish' : 'Neutral';
    record.hit = record.call === record.actual;
    record.settledAt = observed.time;
  });
  writeJSON(KEY.journal, journal.slice(-240));
}

/* ============================================================================
   Chart builders
   ========================================================================== */

function buildChart(points, currency, horizonMonths = 60) {
  const width = 640, height = 260, left = 60, right = 14, top = 16, bottom = 30;
  const model = forecastModel(points);
  const last = points[points.length - 1].close;
  const history = points.slice(-60);
  const steps = Math.max(1, history.length - 1);
  const historySpan = 60;
  const horizon = Math.max(1, Math.min(60, Math.round(horizonMonths)));
  const total = historySpan + horizon;
  const series = history.map((point, index) => ({ x: (index / steps) * historySpan, y: point.close }));
  for (let month = 1; month <= horizon; month += 1) series.push({ x: historySpan + month, y: last * Math.exp((model.annualDrift * month) / 12) });

  const bounds = series.map((point) => point.y);
  for (let month = 0; month <= horizon; month += 1) {
    const years = month / 12;
    const centre = last * Math.exp(model.annualDrift * years);
    const spread = 1.28 * model.annualVol * Math.sqrt(years);
    bounds.push(centre * Math.exp(-spread), centre * Math.exp(spread));
  }
  let min = Math.min(...bounds), max = Math.max(...bounds);
  if (!Number.isFinite(min) || !Number.isFinite(max) || min <= 0) return '<p class="text-xs text-slate-500">Chart data could not be built from this series.</p>';
  if (min === max) { min *= 0.9; max *= 1.1; }
  const logMin = Math.log(min), logMax = Math.log(max);
  const x = (month) => left + (month / total) * (width - left - right);
  const y = (value) => top + ((logMax - Math.log(value)) / (logMax - logMin)) * (height - top - bottom);

  const historyPath = series.filter((point) => point.x <= historySpan).map((point, index) => `${index ? 'L' : 'M'}${x(point.x).toFixed(1)},${y(point.y).toFixed(1)}`).join(' ');
  const centrePath = series.filter((point) => point.x >= historySpan).map((point, index) => `${index ? 'L' : 'M'}${x(point.x).toFixed(1)},${y(point.y).toFixed(1)}`).join(' ');
  const upper = [], lower = [];
  const step = Math.max(1, Math.round(horizon / 30));
  for (let month = 0; month <= horizon; month += step) {
    const years = month / 12;
    const centre = last * Math.exp(model.annualDrift * years);
    const spread = 1.28 * model.annualVol * Math.sqrt(years);
    upper.push(`${x(historySpan + month).toFixed(1)},${y(centre * Math.exp(spread)).toFixed(1)}`);
    lower.unshift(`${x(historySpan + month).toFixed(1)},${y(centre * Math.exp(-spread)).toFixed(1)}`);
  }
  const grid = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const value = Math.exp(logMin + t * (logMax - logMin));
    const label = value >= 1000 ? `${(value / 1000).toFixed(1)}k` : value.toFixed(value < 10 ? 1 : 0);
    return `<line x1="${left}" x2="${width - right}" y1="${y(value).toFixed(1)}" y2="${y(value).toFixed(1)}" stroke="var(--line)" stroke-dasharray="3 5"/><text x="${left - 6}" y="${(y(value) + 3).toFixed(1)}" text-anchor="end" font-size="11" fill="var(--ink-soft)">${currency === 'INR' ? '₹' : '$'}${label}</text>`;
  }).join('');
  const firstYear = new Date(history[0].time).getFullYear();
  const lastYear = new Date(history[history.length - 1].time).getFullYear();
  const horizonLabel = horizon < 12 ? `next ${horizon} months` : `next ${Math.round(horizon / 12)} ${horizon === 12 ? 'year' : 'years'}`;

  const hover = JSON.stringify(history.map((point, index) => ({
    x: Number(x((index / steps) * historySpan).toFixed(1)),
    y: Number(y(point.close).toFixed(1)),
    label: `${dateText(point.time)} · ${money(point.close, currency)}`
  }))).replace(/'/g, '&#39;');

  return `<svg viewBox="0 0 ${width} ${height}" class="h-auto w-full" data-hover='${hover}' role="img" aria-label="Monthly price history from ${firstYear} to ${lastYear} followed by a statistical scenario for the ${horizonLabel} with an 80 percent range">
    <rect x="${x(historySpan).toFixed(1)}" y="${top}" width="${(x(total) - x(historySpan)).toFixed(1)}" height="${height - top - bottom}" fill="var(--surface-sunken)"/>
    ${grid}
    <polygon points="${[...upper, ...lower].join(' ')}" fill="#eab464" opacity=".22"/>
    <path d="${historyPath}" fill="none" stroke="#12805f" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="${centrePath}" fill="none" stroke="#b8761a" stroke-width="2" stroke-dasharray="6 4"/>
    <line x1="${x(historySpan).toFixed(1)}" x2="${x(historySpan).toFixed(1)}" y1="${top}" y2="${height - bottom}" stroke="var(--line-strong)" stroke-dasharray="3 4"/>
    <text x="${x(historySpan / 2).toFixed(1)}" y="${height - 9}" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Observed · ${firstYear}–${lastYear}</text>
    <text x="${x(historySpan + horizon / 2).toFixed(1)}" y="${height - 9}" text-anchor="middle" font-size="10" fill="#9a671e">${horizonLabel}</text>
  </svg>
  <div class="chart-legend">
    <span><i class="swatch swatch-history"></i>Observed monthly closes</span>
    <span><i class="swatch swatch-centre"></i>Drift-based centre scenario</span>
    <span><i class="swatch swatch-band"></i>Illustrative 80% range</span>
  </div>`;
}

/* The same numbers as the cards, in a table a screen reader can walk through. */
function scenarioTable(points, currency) {
  const model = forecastModel(points);
  const spot = points[points.length - 1].close;
  const rows = [1, 3, 5].map((year) => {
    const centre = spot * Math.exp(model.annualDrift * year);
    const spread = 1.28 * model.annualVol * Math.sqrt(year);
    return `<tr><th scope="row" class="py-1 pr-3 text-left font-semibold text-slate-600">${year} year</th>
      <td class="py-1 pr-3 tabular-nums">${money(centre, currency)}</td>
      <td class="py-1 pr-3 tabular-nums">${money(spot * Math.exp(model.annualDrift * year - spread), currency)}</td>
      <td class="py-1 tabular-nums">${money(spot * Math.exp(model.annualDrift * year + spread), currency)}</td></tr>`;
  }).join('');
  return `<details class="scenario-details">
    <summary class="text-[10px] font-semibold text-slate-600">Scenario values as a table</summary>
    <table class="mt-2 w-full text-[10px] text-slate-600">
      <caption class="sr-only">Statistical scenario centres and 80 percent ranges</caption>
      <thead><tr><td></td><th scope="col" class="py-1 pr-3 text-left font-semibold">Centre</th><th scope="col" class="py-1 pr-3 text-left font-semibold">80% low</th><th scope="col" class="py-1 text-left font-semibold">80% high</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </details>`;
}

function forecastSummary(points, currency) {
  const model = forecastModel(points);
  const spot = points[points.length - 1].close;
  return [1, 3, 5].map((year) => {
    const centre = spot * Math.exp(model.annualDrift * year);
    const spread = 1.28 * model.annualVol * Math.sqrt(year);
    return `<div class="scenario-cell">
      <div class="scenario-label">${year}-year centre</div>
      <div class="scenario-value">${money(centre, currency)}</div>
      <div class="scenario-note">80% range ${money(spot * Math.exp(model.annualDrift * year - spread), currency)}–${money(spot * Math.exp(model.annualDrift * year + spread), currency)}</div>
    </div>`;
  }).join('');
}

/* ============================================================================
   Asset list
   ========================================================================== */

const listEl = $('assetList');
const searchEl = $('assetSearch');
const detailEl = $('detailContent');

function updateSectorOptions() {
  const sectors = [...new Set(ASSETS[state.type].map(sectorOf))].sort();
  $('sectorFilter').innerHTML = '<option value="all">All sectors</option>' + sectors.map((sector) => `<option value="${esc(sector)}">${esc(sector)}</option>`).join('');
}

function rowHtml(item) {
  const key = keyOf(item);
  const record = state.history.get(key);
  const isSaved = state.saved.has(key);
  const isActive = state.selected && keyOf(state.selected) === key;
  const badge = item.exchange === 'MF' ? item.symbol.split(' · ')[0].slice(0, 4) : item.symbol.slice(0, 3);
  const tone = record ? (record.changePct > 0 ? 'tone-up' : record.changePct < 0 ? 'tone-down' : 'tone-flat') : 'tone-muted';
  const price = record ? record.priceText : '—';
  const change = record ? record.changeText : '—';
  const sparkData = record ? sparkPath(record.points) : null;
  const spark = sparkData
    ? `<svg viewBox="0 0 64 18" width="64" height="18" aria-hidden="true" focusable="false"><path d="${sparkData.d}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/></svg>`
    : '';
  return `<div class="asset-row ${isActive ? 'is-active' : ''}" role="listitem">
    <button type="button" class="asset-select" data-key="${esc(key)}" aria-current="${isActive ? 'true' : 'false'}">
      <span class="asset-badge ${record ? tone : 'tone-muted'}">${esc(badge)}</span>
      <span class="asset-text"><strong>${esc(item.name)}</strong><span>${esc(item.symbol)} · ${esc(item.type)}</span></span>
      <span class="asset-spark ${record ? tone : 'tone-muted'}">${spark}</span>
      <span class="asset-quote"><strong class="${record ? '' : 'skeleton-text'}">${price}</strong><span class="${tone}">${change}</span></span>
    </button>
    <button type="button" class="star-btn ${isSaved ? 'is-on' : ''}" data-star="${esc(key)}" aria-pressed="${isSaved}" aria-label="${isSaved ? 'Remove' : 'Save'} ${esc(item.name)}">${isSaved ? '★' : '☆'}</button>
  </div>`;
}

function renderSavedSummary() {
  const node = $('savedSummary');
  if (!node) return;
  const saved = ASSETS[state.type].filter((item) => state.saved.has(keyOf(item)));
  if (!state.savedOnly || saved.length < 2) {
    node.hidden = true;
    node.textContent = '';
    return;
  }
  const loaded = saved.map((item) => state.history.get(keyOf(item))).filter(Boolean);
  if (!loaded.length) {
    node.hidden = true;
    return;
  }
  const average = loaded.reduce((total, record) => total + record.changePct, 0) / loaded.length;
  const up = loaded.filter((record) => record.changePct > 0).length;
  const down = loaded.filter((record) => record.changePct < 0).length;
  const format = `${average >= 0 ? '+' : '−'}${Math.abs(average).toFixed(2)}%`;
  node.hidden = false;
  node.textContent = `${saved.length} saved · average month to date ${format} · ${up} up, ${down} down`;
}

function sortValue(item, field) {
  const record = state.history.get(keyOf(item));
  if (field === 'price') return record ? record.points[record.points.length - 1].close : -Infinity;
  if (field === 'change') return record ? record.changePct : -Infinity;
  return 0;
}

function sortItems(items) {
  const mode = ($('sortBy') || {}).value || 'name';
  if (mode === 'name') return items;
  const [field, direction] = mode.split('-');
  return [...items].sort((a, b) => {
    const left = sortValue(a, field);
    const right = sortValue(b, field);
    // Rows without data stay at the bottom in either direction.
    if (left === -Infinity && right === -Infinity) return a.name.localeCompare(b.name);
    if (left === -Infinity) return 1;
    if (right === -Infinity) return -1;
    return direction === 'asc' ? left - right : right - left;
  });
}

async function primeQuotes() {
  const snapshot = await loadSnapshot();
  if (!snapshot) return;
  let added = 0;
  Object.values(ASSETS).flat().forEach((item) => {
    const key = keyOf(item);
    if (state.history.has(key)) return;
    let points = null;
    let currency = 'INR';
    let meta = {};
    if (item.exchange === 'MF') {
      const fund = snapshot.funds && snapshot.funds[item.name];
      if (!fund || !Array.isArray(fund.points)) return;
      points = fund.points;
      meta = { source: 'AMFI NAV history (snapshot)', schemeName: fund.schemeName, schemeCode: fund.schemeCode };
    } else {
      const payload = snapshot.series && snapshot.series[item.ticker] && snapshot.series[item.ticker]['5y|1mo'];
      if (!payload) return;
      const parsed = pointsFromChart(payload);
      if (!parsed.points.length) return;
      points = parsed.points;
      currency = (parsed.result.meta && parsed.result.meta.currency) || (item.exchange === 'COMEX' ? 'USD' : 'INR');
      meta = { source: 'Yahoo Finance snapshot · adjusted monthly closes' };
    }
    if (points.length < 2) return;
    const savedAt = snapshot.generatedAt || Date.now();
    state.history.set(key, buildRecord(item, points, currency, {
      ...meta,
      savedAt,
      stale: Date.now() - savedAt > SNAPSHOT_TTL
    }));
    added += 1;
  });
  if (added) renderList();
}

function renderList() {
  const query = (searchEl.value || '').trim().toLowerCase();
  const sector = $('sectorFilter').value;
  const items = sortItems(ASSETS[state.type].filter((item) => {
    const haystack = `${item.name} ${item.symbol} ${item.type}`;
    const sectorOk = sector === 'all' || sectorOf(item) === sector;
    const savedOk = !state.savedOnly || state.saved.has(keyOf(item));
    return searchScore(haystack, query) > 0 && sectorOk && savedOk;
  }));
  $('assetCount').textContent = `${items.length} of ${ASSETS[state.type].length} assets`;
  renderSavedSummary();
  if (!items.length) {
    const reason = state.savedOnly && !query
      ? 'No saved assets in this group yet. Use the ☆ button on any row to save it here.'
      : 'No matches. Try another name, sector or symbol.';
    listEl.innerHTML = `<div class="list-empty">${reason}</div>`;
    return;
  }
  listEl.innerHTML = items.map(rowHtml).join('');
}

function setType(type) {
  if (!ASSETS[type]) return;
  state.type = type;
  state.selected = ASSETS[type][0];
  document.querySelectorAll('.asset-tab').forEach((button) => {
    const on = button.dataset.type === type;
    button.classList.toggle('is-on', on);
    button.setAttribute('aria-selected', String(on));
  });
  searchEl.value = '';
  $('sectorFilter').value = 'all';
  updateSectorOptions();
  renderList();
  renderDetail(state.selected);
}

function selectAsset(key) {
  const type = typeOfKey(key);
  if (!type) return false;
  const item = ASSETS[type].find((entry) => keyOf(entry) === key);
  if (!item) return false;
  if (type !== state.type) {
    state.type = type;
    document.querySelectorAll('.asset-tab').forEach((button) => {
      const on = button.dataset.type === type;
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-selected', String(on));
    });
    updateSectorOptions();
    $('sectorFilter').value = 'all';
  }
  state.selected = item;
  rememberSelection(key);
  renderList();
  renderDetail(item);
  return true;
}

function toggleSaved(key) {
  if (state.saved.has(key)) state.saved.delete(key);
  else state.saved.add(key);
  writeJSON(KEY.saved, [...state.saved]);
  renderList();
  const star = document.querySelector(`.detail-card [data-star="${CSS.escape(key)}"]`);
  if (star) {
    const on = state.saved.has(key);
    star.classList.toggle('is-on', on);
    star.textContent = on ? '★' : '☆';
    star.setAttribute('aria-pressed', String(on));
  }
  const status = $('toolStatus');
  if (status) status.textContent = state.saved.has(key) ? 'Saved to this browser.' : 'Removed from saved.';
}

/* ============================================================================
   Detail panel
   ========================================================================== */

let historyRequest = 0;

let tipNode = null;

function hideTip() {
  if (tipNode) { tipNode.remove(); tipNode = null; }
  document.querySelectorAll('.info-btn[data-open]').forEach((button) => {
    button.removeAttribute('data-open');
    button.setAttribute('aria-expanded', 'false');
  });
}

function showTip(button) {
  hideTip();
  const text = button.getAttribute('data-tip');
  if (!text) return;
  tipNode = document.createElement('div');
  tipNode.className = 'tip';
  tipNode.setAttribute('role', 'tooltip');
  tipNode.textContent = text;
  document.body.append(tipNode);
  const rect = button.getBoundingClientRect();
  const width = tipNode.offsetWidth;
  const maxLeft = window.scrollX + document.documentElement.clientWidth - width - 10;
  tipNode.style.top = `${rect.bottom + window.scrollY + 8}px`;
  tipNode.style.left = `${Math.max(10, Math.min(rect.left + window.scrollX - 10, maxLeft))}px`;
  button.setAttribute('data-open', '1');
  button.setAttribute('aria-expanded', 'true');
}

/* Every explanatory line lives behind one of these: click to open, click away
   or press Escape to close. */
function infoTip(label, body) {
  return `<button type="button" class="info-btn" data-tip="${esc(body)}" aria-label="${esc(label)}" aria-expanded="false">i</button>`;
}

function horizonLabel(months) {
  if (months < 12) return `${months} month${months === 1 ? '' : 's'}`;
  const years = months / 12;
  return `${years} year${years === 1 ? '' : 's'}`;
}

function scenarioCard(points, currency, months) {
  const forecast = horizonForecast(points, months);
  if (!forecast) return '<p class="text-[11px] text-slate-600">Not enough history for this window.</p>';
  const pct = (value, digits = 1) => `${value >= 0 ? '+' : '−'}${Math.abs(value * 100).toFixed(digits)}%`;
  const up = forecast.probUp >= 0.5;
  const tone = up ? 'tone-up' : 'tone-down';
  const arrow = up ? '▲' : '▼';
  const likely = Math.round(Math.max(forecast.probUp, 1 - forecast.probUp) * 100);
  const direction = up ? 'likely to rise' : 'likely to fall';
  return `<div class="horizon-card">
    <div class="horizon-top">
      <span class="horizon-window">${horizonLabel(months)}</span>
      <span class="horizon-prob ${tone}">${arrow} ${likely}% ${direction}</span>
    </div>
    <div class="horizon-main">
      <span class="horizon-change ${tone}">${pct(forecast.change)}</span>
      <span class="horizon-pm">± ${(forecast.halfWidth * 100).toFixed(1)}%</span>
    </div>
    <div class="prob-bar" role="img" aria-label="${Math.round(forecast.probUp * 100)} percent chance of a rise over ${horizonLabel(months)}">
      <span class="prob-up" style="width:${(forecast.probUp * 100).toFixed(1)}%"></span>
      <span class="prob-down" style="width:${((1 - forecast.probUp) * 100).toFixed(1)}%"></span>
    </div>
    <div class="horizon-foot">
      <span>80% range</span>
      <b class="tone-down">${pct(forecast.lowChange)}</b>
      <span>to</span>
      <b class="tone-up">${pct(forecast.highChange)}</b>
      <span class="horizon-price">${money(forecast.low, currency)} – ${money(forecast.high, currency)}</span>
    </div>
  </div>`;
}

function compareOptions(current) {
  const currentKey = keyOf(current);
  return Object.entries(ASSETS).map(([type, items]) => {
    const label = type === 'funds' ? 'Funds' : type === 'metals' ? 'Metals & ETFs' : 'Shares';
    const options = items
      .filter((entry) => keyOf(entry) !== currentKey)
      .map((entry) => `<option value="${esc(keyOf(entry))}"${state.compare === keyOf(entry) ? ' selected' : ''}>${esc(entry.name)}</option>`)
      .join('');
    return `<optgroup label="${label}">${options}</optgroup>`;
  }).join('');
}

function detailShell(item) {
  const kind = state.type === 'funds' ? 'Fund research' : state.type === 'metals' ? 'Metals & ETF research' : 'Share research';
  const key = keyOf(item);
  const isSaved = state.saved.has(key);
  return `<div class="detail-head">
      <div class="min-w-0">
        <span class="detail-kind">${kind}</span>
        <h2 class="heading mt-1.5 text-lg font-bold leading-snug">${esc(item.name)}</h2>
        <p class="mt-1 text-xs text-slate-600">${esc(item.symbol)} · ${esc(item.exchange)} · ${esc(item.type)}</p>
      </div>
      <div class="flex shrink-0 items-center gap-2">
        <span id="detailBadge" class="tag tag-neutral">Loading</span>
        <button type="button" class="print-btn" data-print="1" aria-label="Print or save this note as a PDF" title="Print or save as PDF">PDF</button>
        <button type="button" class="star-btn ${isSaved ? 'is-on' : ''}" data-star="${esc(key)}" aria-pressed="${isSaved}" aria-label="${isSaved ? 'Remove from saved' : 'Save this asset'}">${isSaved ? '★' : '☆'}</button>
      </div>
    </div>
    <div class="detail-quote">
      <div>
        <div class="detail-quote-label">Latest available close</div>
        <div id="livePrice" class="detail-quote-value">—</div>
      </div>
      <div class="text-right">
        <span id="liveChange" class="detail-quote-change tone-muted">Loading…</span>
        <div id="liveAsOf" class="mt-1 flex items-center justify-end gap-1.5 text-[10px] text-slate-600">
          <span id="liveAsOfText"></span>
          <span id="sourceTip">${infoTip('Data source', 'Loading the source line.')}</span>
        </div>
      </div>
    </div>
    <p id="dataLine" class="sr-only">Requesting price history…</p>

    <section class="detail-section" aria-label="Price history and statistical scenario">
      <div class="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 class="flex items-center gap-1.5 detail-section-title">Scenario <span id="scenarioTip">${infoTip('What this shows', 'A statistical projection from this series: its own drift, heavily shrunk, and its realised volatility. It is not a forecast and not advice.')}</span></h3>
          <p id="chartSubtitle" class="mt-1 text-[10px] text-slate-600">Fetching monthly closes…</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <label class="compare-label" for="compareWith">Compare
            <select id="compareWith" class="select select-sm">
              <option value="">Nothing</option>
              ${compareOptions(item)}
            </select>
          </label>
        </div>
      </div>
      <div class="segmented mt-3" id="horizonLadder" role="group" aria-label="Prediction window">
        ${[['1', '1M'], ['3', '3M'], ['6', '6M'], ['12', '1Y'], ['36', '3Y'], ['60', '5Y']].map(([months, label]) => `<button class="range-btn horizon-btn ${state.horizon === Number(months) ? 'is-on' : ''}" type="button" data-horizon="${months}" aria-pressed="${state.horizon === Number(months)}">${label}</button>`).join('')}
      </div>
      <div id="longChart" class="mt-3 flex min-h-[220px] items-center justify-center rounded-xl border border-slate-100 bg-white p-4 text-center text-xs text-slate-600" data-chart>Loading price history…</div>
      <div id="scenarioResult" class="mt-3"></div>
      <div id="forecastStats" class="hidden"></div>

      <div id="scenarioTable" class="mt-2"></div>
    </section>

    <section class="detail-section detail-section-tint" aria-label="Technical regime">
      <div class="flex items-center justify-between gap-3">
        <div>
          <div class="flex items-center gap-1.5 text-xs font-semibold text-slate-500">Technical regime
            <span id="patternTip">${infoTip('How the score is built', 'A composite of 3-, 6- and 12-month momentum and price position against those averages, scored out of 100. It describes the past; it is not a probability of gains.')}</span>
          </div>
          <div id="patternRead" class="mt-1 text-lg font-bold text-slate-500">Waiting for verified history</div>
        </div>
        <div id="patternScore" class="score-ring">—</div>
      </div>
      <p id="patternSummary" class="sr-only">No signal is calculated from placeholder data.</p>
      <div id="technicalGrid" class="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3"></div>
    </section>

    <section class="detail-section" aria-label="Historical-pattern outlook">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 class="detail-section-title">Historical-pattern outlook</h3>
          <p class="mt-1 text-[10px] text-slate-600">Bull / neutral / bear classification from similar past setups</p>
        </div>
        <label class="flex items-center gap-2 text-[10px] font-semibold text-slate-500" for="predictionHorizon">Horizon
          <select id="predictionHorizon" class="select select-sm">
            <option value="1">1 month</option>
            <option value="3" selected>3 months</option>
            <option value="6">6 months</option>
            <option value="12">12 months</option>
          </select>
        </label>
      </div>
      <div id="predictionPanel" class="mt-3 rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Waiting for verified history.</p></div>
      <div class="mt-3 border-t border-slate-100 pt-3">
        <div class="flex items-center justify-between gap-2">
          <h4 class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Monthly call review</h4>
          <span class="text-[10px] text-slate-600">Saved in this browser</span>
        </div>
        <div id="predictionJournal" class="mt-2 text-[10px] text-slate-500">Calls are recorded after history loads.</div>
      </div>
    </section>

    <section class="detail-section" aria-label="Historical analog study">
      <div class="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 class="detail-section-title">Historical analog study</h3>
          <p class="mt-1 text-[10px] text-slate-600">Similar past setups · forward outcomes measured separately</p>
        </div>
        <span class="tag tag-neutral">WALK-FORWARD</span>
      </div>
      <p id="analogSummary" class="mt-2 text-[11px] leading-5 text-slate-500">Calculating comparable historical periods…</p>
      <div id="analogGrid" class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3"></div>
    </section>

    <section class="detail-section" aria-label="Price alert">
      <h3 class="detail-section-title">Price alert</h3>
      <p class="mt-1 text-[10px] leading-4 text-slate-600">Saved in this browser and checked whenever the panel loads or you refresh.</p>
      <div class="alert-row">
        <label class="sr-only" for="alertDirection">Direction</label>
        <select id="alertDirection" class="select select-sm">
          <option value="above">Above</option>
          <option value="below">Below</option>
        </select>
        <label class="sr-only" for="alertPrice">Price</label>
        <input id="alertPrice" class="alert-input" type="number" step="0.01" min="0" inputmode="decimal" placeholder="Price">
        <button id="alertSet" type="button" class="btn btn-quiet">Set</button>
        <button id="alertClear" type="button" class="btn btn-quiet">Clear</button>
      </div>
      <p id="alertStatus" class="mt-2 text-[10px] font-semibold text-slate-600" role="status" aria-live="polite"></p>
    </section>

    <div class="mt-5">
      <h3 class="detail-section-title">Factors to watch</h3>
      <ul class="mt-2 space-y-2">${item.signals.map((signal) => `<li class="flex items-start gap-2 text-xs text-slate-500"><span class="factor-dot" aria-hidden="true"></span>${esc(signal)}</li>`).join('')}</ul>
    </div>
    <p class="mt-4 text-xs leading-5 text-slate-500">${esc(item.summary)}</p>
    <div class="mt-4 flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2.5">
      <span class="text-xs text-slate-500">Risk profile</span>
      <span class="text-xs font-bold ${item.risk === 'High' || item.risk === 'Elevated' ? 'text-amber-700' : 'text-slate-700'}">${esc(item.risk)}</span>
    </div>
    <p class="mt-4 text-[10px] leading-4 text-slate-600">Analysis is descriptive and educational, not investment advice. Prices may be delayed or adjusted.</p>`;
}

function renderDetail(item) {
  state.prediction = null;
  detailEl.innerHTML = detailShell(item);
  loadAssetHistory(item);
}

function setText(id, value) {
  const node = $(id);
  if (node) node.textContent = value;
}

async function loadAssetHistory(item) {
  const key = keyOf(item);
  const request = ++historyRequest;
  const cached = state.history.get(key);
  if (cached) { paintHistory(item, cached); return; }
  try {
    let record;
    if (item.exchange === 'MF') {
      const series = await fetchFundSeries(item);
      if (request !== historyRequest) return;
      record = buildRecord(item, series.points, 'INR', {
        source: series.source === 'snapshot' ? 'AMFI NAV history (snapshot)' : 'AMFI NAV history via MFAPI',
        schemeName: series.schemeName,
        schemeCode: series.schemeCode,
        savedAt: series.savedAt,
        stale: series.stale
      });
    } else {
      const fetched = await fetchChartSeries(item.ticker, '5y', '1mo', '&events=div%2Csplits');
      const { points, result } = pointsFromChart(fetched.payload);
      if (!points.length) throw new Error('The provider returned no usable monthly closes');
      if (request !== historyRequest) return;
      record = buildRecord(item, points, result.meta.currency || (item.exchange === 'COMEX' ? 'USD' : 'INR'), {
        source: fetched.source === 'snapshot' ? 'Yahoo Finance snapshot · adjusted monthly closes' : 'Yahoo Finance monthly closes',
        savedAt: fetched.savedAt,
        stale: fetched.stale
      });
    }
    state.history.set(key, record);
    paintHistory(item, record);
    renderList();
  } catch (error) {
    if (request !== historyRequest) return;
    const snapshot = await loadSnapshot();
    const delisted = item.ticker && snapshot && Array.isArray(snapshot.failed) && snapshot.failed.includes(item.ticker);
    paintError(delisted
      ? new Error(`No price series for ${item.ticker}. The provider returns no data for this symbol — it may have been delisted or renamed.`)
      : error);
  }
}

function buildRecord(item, points, currency, meta) {
  const latest = points[points.length - 1];
  const prior = points.length > 1 ? points[points.length - 2] : latest;
  const changePct = (latest.close / prior.close - 1) * 100;
  const partial = isCurrentMonth(latest.time);
  item.price = money(latest.close, currency);
  item.change = signedPct(changePct);
  item.up = changePct >= 0;
  return {
    points,
    currency,
    partial,
    priceText: money(latest.close, currency),
    changeText: `${signedPct(changePct)} · ${partial ? 'month to date' : 'vs previous month'}`,
    changePct,
    asOf: latest.time,
    source: meta.source,
    schemeName: meta.schemeName,
    schemeCode: meta.schemeCode,
    savedAt: meta.savedAt,
    stale: meta.stale
  };
}

function paintHistory(item, record) {
  const { points, currency } = record;
  const complete = completeMonthly(points);
  setText('livePrice', record.priceText);
  const changeEl = $('liveChange');
  if (changeEl) {
    changeEl.textContent = record.changeText;
    changeEl.className = `detail-quote-change ${record.changePct > 0 ? 'tone-up' : record.changePct < 0 ? 'tone-down' : 'tone-flat'}`;
  }
  setText('liveAsOfText', `As of ${dateText(record.asOf)}`);
  const badge = $('detailBadge');
  if (badge) {
    badge.textContent = record.stale ? 'Saved copy' : `${points.length} monthly points`;
    badge.className = `tag ${record.stale ? 'tag-amber' : 'tag-neutral'}`;
  }
  const line = record.schemeName
    ? `${record.source} · ${record.schemeName} (code ${record.schemeCode})${record.stale ? ' · saved copy' : ''}`
    : `${record.source} · ${currency}${record.stale ? ' · saved copy, refresh for the latest' : ''} · fetched ${dateText(record.savedAt)}`;
  const volume = volumeStats(points.slice(-12));
  const volumeNote = volume ? ` · avg monthly volume ${compactNumber(volume.average)}` : '';
  setText('dataLine', `${line}${volumeNote}`);
  const sourceTip = document.querySelector('#sourceTip .info-btn');
  if (sourceTip) sourceTip.setAttribute('data-tip', `${line}${volumeNote}`);


  renderDetailChart(item, record);
  const forecastNode = $('forecastStats');
  if (forecastNode) forecastNode.innerHTML = forecastSummary(complete, currency);
  const tableNode = $('scenarioTable');
  if (tableNode) tableNode.innerHTML = scenarioTable(complete, currency);

  const signal = historicalSignal(complete);
  setText('patternRead', signal.label);
  const readEl = $('patternRead');
  if (readEl) readEl.className = `mt-1 text-lg font-bold ${signal.tone}`;
  setText('patternScore', String(signal.score));
  setText('patternSummary', signal.text);
  const patternTip = document.querySelector('#patternTip .info-btn');
  if (patternTip) patternTip.setAttribute('data-tip', signal.text);
  const grid = $('technicalGrid');
  if (grid) {
    grid.innerHTML = signal.metrics.map((metric) => `<div class="stat-cell"><div class="stat-label">${esc(metric.label)}</div><div class="stat-value">${esc(metric.value)}</div><div class="stat-note">${esc(metric.note)}</div></div>`).join('');
  }

  const analogs = historicalAnalogs(complete, signal);
  setText('analogSummary', analogs.summary);
  const analogGrid = $('analogGrid');
  if (analogGrid) {
    analogGrid.innerHTML = analogs.cells.length
      ? analogs.cells.map((cell) => `<div class="analog-cell"><span>${esc(cell.label)}</span><strong class="${cell.tone}">${esc(cell.value)}</strong><span>${esc(cell.note)}</span>${cell.interval ? `<span class="analog-interval">${esc(cell.interval)}</span>` : ''}</div>`).join('')
      : '<p class="text-[11px] text-slate-600">Not enough history for this study.</p>';
  }

  announce(`${item.name}: ${record.priceText}, ${points.length} monthly points loaded.`);
  renderAlert(item, record);
  state.prediction = { points: complete, item, key: keyOf(item) };
  updatePredictionJournal(complete, item, keyOf(item));
  renderPredictionPanel(complete, item, keyOf(item));
}

/* Hover or drag across a chart to read the month under the pointer. */
function attachCrosshair(svg) {
  if (!svg) return;
  let points;
  try { points = JSON.parse(svg.getAttribute('data-hover') || '[]'); } catch (error) { return; }
  if (!points.length) return;

  const ns = 'http://www.w3.org/2000/svg';
  const box = svg.viewBox.baseVal;
  const group = document.createElementNS(ns, 'g');
  group.setAttribute('class', 'crosshair');
  group.setAttribute('aria-hidden', 'true');

  const line = document.createElementNS(ns, 'line');
  line.setAttribute('y1', '0');
  line.setAttribute('y2', String(box.height));
  const dot = document.createElementNS(ns, 'circle');
  dot.setAttribute('r', '3.5');
  const label = document.createElementNS(ns, 'text');
  label.setAttribute('text-anchor', 'start');
  label.setAttribute('x', String((points[0].x || 0) + 4));
  label.setAttribute('y', '13');

  group.append(line, dot, label);
  group.setAttribute('hidden', '');
  svg.append(group);

  const move = (event) => {
    const rect = svg.getBoundingClientRect();
    if (!rect.width) return;
    const x = ((event.clientX - rect.left) / rect.width) * box.width;
    let nearest = points[0];
    let best = Infinity;
    for (const point of points) {
      const distance = Math.abs(point.x - x);
      if (distance < best) { best = distance; nearest = point; }
    }
    line.setAttribute('x1', String(nearest.x));
    line.setAttribute('x2', String(nearest.x));
    dot.setAttribute('cx', String(nearest.x));
    dot.setAttribute('cy', String(nearest.y));
    label.textContent = nearest.label;
    group.removeAttribute('hidden');
  };

  svg.addEventListener('pointermove', move);
  svg.addEventListener('pointerdown', move);
  svg.addEventListener('mousemove', move);
  svg.addEventListener('pointerleave', () => group.setAttribute('hidden', ''));
  svg.addEventListener('mouseleave', () => group.setAttribute('hidden', ''));
  svg.style.touchAction = 'pan-y';
}

function chartCaption(record) {
  return `${record.points.length} monthly closes · through ${dateText(record.asOf)}${record.stale ? ' · saved copy' : ''}`;
}

/* The long explanations live in the Scenario tooltip, not on the page. */
function scenarioTipText(record) {
  const partial = record.partial
    ? ` ${new Date(record.asOf).toLocaleDateString('en-IN', { month: 'long', timeZone: 'Asia/Kolkata' })} is still in progress, so every statistic uses complete months only.`
    : '';
  return `A statistical projection from this series: its own drift, heavily shrunk, and its realised volatility. The 80% range is uncertainty, not a target.${partial} Not a forecast, not advice.`;
}

function renderDetailChart(item, record) {
  const chartNode = $('longChart');
  if (!chartNode) return;
  setText('chartSubtitle', chartCaption(record));
  const scenarioTip = document.querySelector('#scenarioTip .info-btn');
  if (scenarioTip) scenarioTip.setAttribute('data-tip', scenarioTipText(record));
  // Sixty months of observed history, then the chosen projection window.
  const months = 60;
  const view = record.points.slice(-months);
  chartNode.classList.remove('flex', 'items-center', 'justify-center', 'text-center', 'text-xs', 'text-slate-600', 'p-4');
  const tag = $('scenarioTag');
  const compareRecord = state.compare ? state.history.get(state.compare) : null;
  const other = state.compare && state.compare !== keyOf(item) ? ASSETS[Object.keys(ASSETS).find((type) => ASSETS[type].some((entry) => keyOf(entry) === state.compare)) || 'stocks'].find((entry) => keyOf(entry) === state.compare) : null;

  const scenario = [tag, $('forecastStats'), $('scenarioNote')];
  const showScenario = (visible) => scenario.forEach((node) => { if (node) node.hidden = !visible; });

  if (other && compareRecord) {
    const aligned = alignSeries(view, compareRecord.points.slice(-months));
    if (aligned) {
      showScenario(false);
      chartNode.innerHTML = buildCompareChart(aligned, item.name, other.name);
      attachCrosshair(chartNode.querySelector('svg'));
      setText('chartSubtitle', `${aligned.months} shared months · both rebased to 100 at ${dateText(aligned.from)}`);
      return;
    }
  }
  showScenario(true);
  chartNode.innerHTML = buildChart(view, record.currency, state.horizon);
  attachCrosshair(chartNode.querySelector('svg'));
  const card = $('scenarioResult');
  if (card) card.innerHTML = scenarioCard(record.points, record.currency, state.horizon);
}

function buildCompareChart(aligned, nameA, nameB) {
  const width = 640, height = 260, left = 44, right = 14, top = 16, bottom = 30;
  const values = aligned.index.flatMap((point) => [point.a, point.b]);
  let min = Math.min(...values), max = Math.max(...values);
  const pad = Math.max((max - min) * 0.08, 1);
  min -= pad; max += pad;
  const x = (index) => left + (index / Math.max(1, aligned.index.length - 1)) * (width - left - right);
  const y = (value) => top + ((max - value) / (max - min)) * (height - top - bottom);
  const path = (field) => aligned.index.map((point, index) => `${index ? 'L' : 'M'}${x(index).toFixed(1)},${y(point[field]).toFixed(1)}`).join(' ');
  const grid = [0, 0.5, 1].map((t) => {
    const value = min + t * (max - min);
    return `<line x1="${left}" x2="${width - right}" y1="${y(value).toFixed(1)}" y2="${y(value).toFixed(1)}" stroke="var(--line)" stroke-dasharray="3 5"/><text x="${left - 6}" y="${(y(value) + 3).toFixed(1)}" text-anchor="end" font-size="11" fill="#5b6b76">${value.toFixed(0)}</text>`;
  }).join('');
  const format = (value) => `${value >= 0 ? '+' : '−'}${Math.abs(value * 100).toFixed(1)}%`;
  const hover = JSON.stringify(aligned.index.map((point, index) => ({
    x: Number(x(index).toFixed(1)),
    y: Number(y(point.a).toFixed(1)),
    label: `${dateText(aligned.from)} +${index}M · ${format((point.a - 100) / 100)} vs ${format((point.b - 100) / 100)}`
  }))).replace(/'/g, '&#39;');

  return `<svg viewBox="0 0 ${width} ${height}" class="h-auto w-full" data-hover='${hover}' role="img" aria-label="Comparison of ${esc(nameA)} and ${esc(nameB)}, both rebased to 100">
    ${grid}
    <line x1="${left}" x2="${width - right}" y1="${y(100).toFixed(1)}" y2="${y(100).toFixed(1)}" stroke="#c3ced5" stroke-dasharray="4 4"/>
    <path d="${path('a')}" fill="none" stroke="#12805f" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="${path('b')}" fill="none" stroke="#b8761a" stroke-width="2.2" stroke-linejoin="round"/>
    <text x="${left}" y="${height - 9}" font-size="10" fill="#5b6b76">${dateText(aligned.from)}</text>
    <text x="${width - right}" y="${height - 9}" text-anchor="end" font-size="10" fill="#5b6b76">${dateText(aligned.to)}</text>
  </svg>
  <div class="chart-legend">
    <span><i class="swatch swatch-history"></i>${esc(nameA)} ${format(aligned.returnA)}</span>
    <span><i class="swatch swatch-centre"></i>${esc(nameB)} ${format(aligned.returnB)}</span>
    <span><i class="swatch swatch-base"></i>Rebased to 100</span>
  </div>`;
}

function paintError(error) {
  const chartNode = $('longChart');
  if (chartNode) {
    chartNode.classList.remove('flex', 'items-center', 'justify-center', 'text-center', 'text-xs', 'text-slate-600', 'p-4');
    chartNode.innerHTML = `<div class="rounded-xl border border-amber-200 bg-amber-50 p-4 text-left">
      <strong class="block text-sm font-bold text-amber-900">Price history could not be loaded</strong>
      <span class="mt-1 block text-xs leading-5 text-amber-800">${esc(error.message || 'The provider did not respond.')} Nothing is fabricated in its place — try Refresh, or open the asset again later.</span>
    </div>`;
  }
  setText('chartSubtitle', 'Historical data unavailable');
  setText('dataLine', 'No verified series in this browser yet.');
  setText('patternRead', 'No verified signal');
  setText('patternSummary', 'A trend read needs observed history. Switch asset or retry after the provider responds.');
  const badge = $('detailBadge');
  if (badge) { badge.textContent = 'Unavailable'; badge.className = 'tag tag-amber'; }
  ['forecastStats', 'technicalGrid', 'analogGrid'].forEach((id) => setText(id, ''));
  setText('analogSummary', '');
}

function renderAlert(item, record) {
  const key = keyOf(item);
  const alert = state.alerts[key];
  const direction = $('alertDirection');
  const price = $('alertPrice');
  const status = $('alertStatus');
  if (!status) return;
  if (direction) direction.value = alert ? alert.direction : 'above';
  if (price) price.value = alert ? String(alert.price) : '';
  if (!alert) {
    status.textContent = 'No alert set for this asset.';
    status.className = 'mt-2 text-[10px] font-semibold text-slate-600';
    return;
  }
  const latest = record.points[record.points.length - 1].close;
  const hit = checkAlert(alert, latest);
  status.textContent = hit
    ? `Triggered: latest close ${money(latest, record.currency)} is ${hit} your ${money(alert.price, record.currency)} alert.`
    : `Armed: ${alert.direction} ${money(alert.price, record.currency)} · latest ${money(latest, record.currency)}.`;
  status.className = `mt-2 text-[10px] font-semibold ${hit ? 'tone-up' : 'text-slate-600'}`;
}

function renderPredictionPanel(points, item, key) {
  const select = $('predictionHorizon');
  const panel = $('predictionPanel');
  const journalView = $('predictionJournal');
  if (!select || !panel || !journalView) return;
  const horizon = Number(select.value);
  const result = predictionAnalogs(points, horizon);
  if (!result.enough) {
    panel.innerHTML = `<p class="text-xs font-bold text-slate-700">Not enough independent history for a ${horizon}-month comparison.</p><p class="mt-1 text-[10px] leading-4 text-slate-500">At least eight prior setups with known forward outcomes are needed. No signal is manufactured.</p>`;
  } else {
    const tone = result.label === 'Bullish' ? 'tag-emerald' : result.label === 'Bearish' ? 'tag-rose' : 'tag-neutral';
    panel.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <span class="tag ${tone}">${result.label}</span>
        <p class="mt-2 text-xs font-semibold text-slate-700">${horizon}-month historical analog outlook</p>
      </div>
      <div class="text-right">
        <div class="text-[10px] text-slate-600">Median matched outcome</div>
        <div class="mt-1 text-lg font-extrabold ${result.median >= 0 ? 'tone-up' : 'tone-down'}">${signedPct(result.median * 100, 1)}</div>
      </div>
    </div>
    <div class="mt-3 grid grid-cols-2 gap-2 text-[10px]">
      <div class="mini-stat"><span>Past analogs up</span><strong>${Math.round(result.positive * 100)}%</strong></div>
      <div class="mini-stat"><span>Comparable setups</span><strong>${result.count}</strong></div>
    </div>
    <p class="mt-2 text-[10px] leading-4 text-slate-600">Classification needs a 1% median return and 58% directional agreement; otherwise it is neutral. Analog frequency is descriptive, not a probability of future performance.</p>`;
  }

  const journal = (readJSON(KEY.journal) || [])
    .filter((row) => row.asset === key && Number(row.horizon) === horizon)
    .sort((a, b) => b.anchorMonth - a.anchorMonth)
    .slice(0, 6);
  if (!journal.length) {
    journalView.textContent = 'No monthly calls yet. A call is saved once enough verified history is available.';
    return;
  }
  const settled = journal.filter((row) => row.outcome !== undefined);
  const wins = settled.filter((row) => row.hit).length;
  const headline = settled.length
    ? `${wins}/${settled.length} matched the observed direction (descriptive only)`
    : 'Outcomes are checked once the selected horizon has elapsed and newer history is available.';
  journalView.innerHTML = `<div class="mb-2 text-slate-500">${headline}</div><div class="space-y-1.5">${journal.map((row) => {
    const period = new Date(Date.UTC(Math.floor(row.anchorMonth / 12), row.anchorMonth % 12, 1)).toLocaleDateString('en-IN', { month: 'short', year: 'numeric', timeZone: 'UTC' });
    const outcome = row.outcome === undefined ? 'Pending' : `${row.hit ? 'Matched' : 'Missed'} · ${signedPct(row.outcome * 100, 1)}`;
    const tone = row.outcome === undefined ? 'text-slate-600' : row.hit ? 'tone-up' : 'tone-down';
    return `<div class="journal-row"><span class="text-slate-600">${period} · <strong class="text-slate-700">${row.call}</strong></span><span class="${tone}">${outcome}</span></div>`;
  }).join('')}</div>`;
}

/* ============================================================================
   Market pulse + regime
   ========================================================================== */

// Each period lists the series to try in order. The first is the ideal
// resolution; the rest are what the snapshot is guaranteed to carry, so a
// missing series degrades the chart instead of breaking the button.
const pulseRanges = {
  '1D': [['5d', '15m'], ['5d', '1d']],
  '1W': [['5d', '1h'], ['3mo', '1d']],
  '1M': [['3mo', '1d'], ['1y', '1d']],
  '1Y': [['1y', '1d'], ['3mo', '1d']]
};
let pulseRequest = 0;

async function loadPulse(range = state.pulseRange) {
  const request = ++pulseRequest;
  state.pulseRange = range;
  const attempts = pulseRanges[range] || pulseRanges['1M'];
  let fetched = null;
  let points = [];
  for (const [period, interval] of attempts) {
    try {
      fetched = await fetchChartSeries('^NSEI', period, interval);
      points = pointsFromChart(fetched.payload).points;
      if (points.length) break;
    } catch (error) {
      fetched = null;
    }
  }
  try {
    if (!fetched || !points.length) throw new Error('No closes returned');
    if (request !== pulseRequest) return;
    // 1M is the tail of the quarterly series, so no monthly series is needed.
    if (range === '1M' && points.length > 2) {
      const cutoff = points[points.length - 1].time - 31 * 24 * 60 * 60 * 1000;
      const month = points.filter((point) => point.time >= cutoff);
      if (month.length > 2) points = month;
    }
    // 1D means the last session, not five days of intraday bars.
    if (range === '1D' && points.length > 2) {
      const session = new Date(points[points.length - 1].time).toDateString();
      const today = points.filter((point) => new Date(point.time).toDateString() === session);
      if (today.length > 2) points = today;
    }
    drawPulse(points, fetched);
  } catch (error) {
    if (request !== pulseRequest) return;
    setText('pulseValue', 'Chart unavailable');
    setText('pulseAsOf', 'Provider blocked or offline · retry refresh');
    $('linePath').setAttribute('d', 'M0 168 L760 168');
    $('areaPath').setAttribute('d', 'M0 168 L760 168 L760 200 L0 200Z');
    $('pulseLabels').innerHTML = '<span>—</span><span>No verified market history</span><span>—</span>';
    $('pulseStats').innerHTML = '';
  }
}

function drawPulse(points, fetched) {
  const width = 760, height = 200, top = 18, bottom = 14;
  let min = Math.min(...points.map((point) => point.close));
  let max = Math.max(...points.map((point) => point.close));
  const pad = Math.max((max - min) * 0.15, max * 0.002);
  min -= pad;
  max += pad;
  const coords = points.map((point, index) => [
    (index / Math.max(1, points.length - 1)) * width,
    height - bottom - ((point.close - min) / (max - min)) * (height - top - bottom)
  ]);
  const path = coords.map(([cx, cy], index) => `${index ? 'L' : 'M'}${cx.toFixed(1)},${cy.toFixed(1)}`).join(' ');
  const last = points[points.length - 1], first = points[0];
  const changePct = (last.close / first.close - 1) * 100;

  const startY = height - bottom - ((first.close - min) / (max - min)) * (height - top - bottom);
  const baseline = $('pulseBaseline');
  if (baseline) {
    baseline.setAttribute('y1', startY.toFixed(1));
    baseline.setAttribute('y2', startY.toFixed(1));
  }
  $('linePath').setAttribute('d', path);
  $('areaPath').setAttribute('d', `${path} L${width} ${height} L0 ${height}Z`);
  const [lastX, lastY] = coords[coords.length - 1];
  $('pulseDot').setAttribute('cx', lastX.toFixed(1));
  $('pulseDot').setAttribute('cy', lastY.toFixed(1));
  $('pulseValue').textContent = `${inr(last.close)} pts`;
  setText('pulseAsOf', `${fetched.stale ? 'Saved close' : 'Last close'} · ${dateText(last.time)}`);
  $('pulseLabels').innerHTML = `<span>${axisDate(first.time)}</span><span>${signedPct(changePct)} over selected period</span><span>${axisDate(last.time)}</span>`;

  const high = Math.max(...points.map((point) => point.close));
  const low = Math.min(...points.map((point) => point.close));
  const stats = [
    { label: 'Period change', value: signedPct(changePct), tone: changePct >= 0 ? 'tone-up' : 'tone-down' },
    { label: 'Period high', value: inr(high), tone: '' },
    { label: 'Period low', value: inr(low), tone: '' },
    { label: 'Observations', value: String(points.length), tone: '' }
  ];
  $('pulseStats').innerHTML = stats.map((stat) => `<div class="mini-stat"><span>${stat.label}</span><strong class="${stat.tone}">${stat.value}</strong></div>`).join('');
}

async function loadRegime() {
  try {
    const fetched = await fetchChartSeries('^NSEI', '1y', '1d');
    const { points } = pointsFromChart(fetched.payload);
    if (points.length < 30) throw new Error('Not enough daily closes');
    const closes = points.map((point) => point.close);
    const last = closes[closes.length - 1];
    const sma50 = mean(closes.slice(-Math.min(50, closes.length)));
    const sma200 = closes.length >= 200 ? mean(closes.slice(-200)) : mean(closes);
    const returns = closes.slice(1).map((value, index) => Math.log(value / closes[index]));
    const vol = Math.sqrt(sum(returns.map((value) => (value - mean(returns)) ** 2)) / Math.max(1, returns.length - 1) * 252) * 100;
    const yearAgo = closes[0];
    const yearReturn = (last / yearAgo - 1) * 100;
    const peak = Math.max(...closes);
    const drawdown = (last / peak - 1) * 100;

    const rising = last > sma50 && sma50 >= sma200;
    const falling = last < sma50 && sma50 <= sma200;
    const label = rising ? 'Uptrend · price above rising averages' : falling ? 'Downtrend · price below falling averages' : 'Mixed · no clean trend';
    const tone = rising ? 'tone-up' : falling ? 'tone-down' : 'tone-flat';

    const outlook = $('marketOutlook');
    if (outlook) {
      outlook.className = `mt-1 text-xl font-bold ${tone}`;
      outlook.textContent = label;
    }
    setText('marketAnalysis', `The index closed at ${inr(last)}, ${last > sma50 ? 'above' : 'below'} its 50-day average (${inr(sma50)}) and ${last > sma200 ? 'above' : 'below'} its 200-day average (${inr(sma200)}). Realised volatility over the year is about ${vol.toFixed(1)}% annualised, with a ${Math.abs(drawdown).toFixed(1)}% drawdown from the 12-month high. ${fetched.stale ? 'This is a saved copy; refresh for the latest close.' : ''}`);

    const factors = [
      `${last > sma50 ? 'Above' : 'Below'} 50-DMA`,
      `${last > sma200 ? 'Above' : 'Below'} 200-DMA`,
      `12M return ${signedPct(yearReturn, 1)}`,
      `Volatility ${vol.toFixed(0)}%`,
      `Drawdown ${signedPct(drawdown, 1)}`
    ];
    const volume = volumeStats(points);
    if (volume && volume.upShare !== null) {
      factors.push(`Up-volume ${Math.round(volume.upShare * 100)}%`);
    }
    $('marketFactors').innerHTML = factors.map((factor) => `<span class="factor-chip">${esc(factor)}</span>`).join('');
  } catch (error) {
    setText('marketOutlook', 'Regime unavailable');
    setText('marketAnalysis', 'Daily index history could not be loaded, so no regime is shown. Retry with Refresh.');
    $('marketFactors').innerHTML = '';
  }
}

/* ============================================================================
   Index cards
   ========================================================================== */

async function loadMarketCards() {
  const symbols = { NIFTY: '^NSEI', SENSEX: '^BSESN', BANKNIFTY: '^NSEBANK', VIX: '^INDIAVIX' };
  let loaded = 0, live = 0, snapshotAt = 0;
  await Promise.all(Object.entries(symbols).map(async ([key, ticker]) => {
    const valueEl = $(`index-${key}`);
    const changeEl = $(`change-${key}`);
    const arrowEl = $(`arrow-${key}`);
    try {
      const fetched = await fetchChartSeries(ticker, '5d', '1d');
      const { points } = pointsFromChart(fetched.payload);
      if (!points.length) throw new Error('No closes');
      const latest = points[points.length - 1];
      const previous = points.length > 1 ? points[points.length - 2] : latest;
      const move = (latest.close / previous.close - 1) * 100;
      if (valueEl) {
        valueEl.textContent = inr(latest.close);
        valueEl.classList.remove('skeleton-text');
      }
      // A rising VIX is not "good news", so it never gets the green up-tone.
      const tone = key === 'VIX' ? 'tone-flat' : move > 0 ? 'tone-up' : move < 0 ? 'tone-down' : 'tone-flat';
      if (changeEl) {
        changeEl.textContent = `${signedPct(move)} · ${fetched.stale ? 'saved close' : 'previous close'}`;
        changeEl.className = `metric-change ${tone}`;
      }
      if (arrowEl) {
        arrowEl.textContent = move > 0 ? '↗' : move < 0 ? '↘' : '→';
        arrowEl.className = `metric-arrow ${tone}`;
      }
      if (key === 'NIFTY') {
        state.lastTrade = latest.time;
        refreshDateLine();
      }
      loaded += 1;
      if (!fetched.stale) live += 1;
      if (fetched.source === 'snapshot') snapshotAt = Math.max(snapshotAt, fetched.savedAt || 0);
    } catch (error) {
      if (valueEl) {
        valueEl.textContent = '—';
        valueEl.classList.remove('skeleton-text');
      }
      if (changeEl) {
        changeEl.textContent = 'Could not load · retry';
        changeEl.className = 'metric-change tone-muted';
      }
      if (arrowEl) arrowEl.textContent = '·';
    }
  }));
  const snapshotTime = snapshotAt ? new Date(snapshotAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }) : '';
  // The workflow runs every 30 minutes; anything hours old means it stopped.
  const ageHours = snapshotAt ? (Date.now() - snapshotAt) / 3600000 : 0;
  const ageNote = ageHours >= 3 ? ` · ${Math.round(ageHours)}h old` : '';
  const statusText = snapshotAt
    ? `Market data · ${loaded}/4 · snapshot ${snapshotTime} IST${ageNote}`
    : live
      ? `Market data · ${live}/4 live${loaded > live ? ` · ${loaded - live} saved` : ''}`
      : loaded
        ? `Saved market data · ${loaded}/4 indices`
        : 'Market feed unavailable · retry';
  setText('dataStatus', statusText);
  const dotTone = !loaded ? 'dot-rose' : ageHours >= 6 ? 'dot-amber' : live ? 'dot-emerald' : 'dot-amber';
  const dot = $('dataStatusDot');
  if (dot) dot.className = `dot ${dotTone}`;
  const sidebarDot = $('sidebarDot');
  if (sidebarDot) sidebarDot.className = `dot ${dotTone}`;
  announce(statusText);
  if (!loaded) showDataProblem();
}

/* ============================================================================
   Actions
   ========================================================================== */

function csvCell(value) {
  const text = String(value === undefined || value === null ? '' : value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function exportCsv() {
  const rows = [['name', 'symbol', 'exchange', 'sector', 'price', 'change', 'saved', 'history_points', 'data_source']];
  ASSETS[state.type].forEach((item) => {
    const record = state.history.get(keyOf(item));
    rows.push([
      item.name, item.symbol, item.exchange, sectorOf(item),
      record ? record.priceText : '',
      record ? record.changeText : '',
      state.saved.has(keyOf(item)) ? 'yes' : 'no',
      record ? record.points.length : 0,
      record ? record.source : 'not loaded'
    ]);
  });
  const csv = rows.map((row) => row.map(csvCell).join(',')).join('\r\n');
  const blob = new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `nived-${state.type}-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  const status = $('toolStatus');
  if (status) status.textContent = `Exported ${rows.length - 1} rows.`;
}

function refreshDashboard() {
  snapshotPromise = null;
  cacheBypassUntil = Date.now() + 8000;
  loadMarketCards();
  loadPulse(state.pulseRange);
  loadRegime();
  if (state.selected) {
    state.history.delete(keyOf(state.selected));
    loadAssetHistory(state.selected);
  }
}

let refreshTimer;
function scheduleRefresh() {
  clearInterval(refreshTimer);
  const minutes = Number($('autoRefresh').value);
  if (minutes > 0) refreshTimer = setInterval(refreshDashboard, minutes * 60 * 1000);
}

/* ---------- event wiring ---------- */
document.addEventListener('click', (event) => {
  const tipButton = event.target.closest('.info-btn');
  if (tipButton) {
    event.preventDefault();
    if (tipButton.hasAttribute('data-open')) hideTip();
    else showTip(tipButton);
    return;
  }
  if (!event.target.closest('.tip')) hideTip();
  const printButton = event.target.closest('[data-print]');
  if (printButton) {
    event.preventDefault();
    window.print();
    return;
  }
  const star = event.target.closest('[data-star]');
  if (star) {
    event.preventDefault();
    event.stopPropagation();
    toggleSaved(star.dataset.star);
    return;
  }
  const row = event.target.closest('.asset-select');
  if (row) { selectAsset(row.dataset.key); return; }
  const typeButton = event.target.closest('[data-type]');
  if (typeButton) {
    setType(typeButton.dataset.type);
    if (typeButton.closest('.sidebar')) $('watchlist').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const horizonButton = event.target.closest('.horizon-btn');
  if (horizonButton) {
    state.horizon = Number(horizonButton.dataset.horizon) || 12;
    document.querySelectorAll('.horizon-btn').forEach((button) => {
      const on = button === horizonButton;
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-pressed', String(on));
    });
    rememberFilters();
    const current = state.selected && state.history.get(keyOf(state.selected));
    if (current) renderDetailChart(state.selected, current);
    return;
  }
  const pulseButton = event.target.closest('.range-btn:not(.chart-range)');
  if (pulseButton) {
    document.querySelectorAll('#pulseRanges .range-btn').forEach((button) => {
      const on = button === pulseButton;
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-pressed', String(on));
    });
    loadPulse(pulseButton.dataset.range);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') hideTip();
  const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
  if (!keys.includes(event.key)) return;
  const current = document.activeElement;
  if (!current || !current.classList || !current.classList.contains('asset-select')) return;
  const rows = [...document.querySelectorAll('.asset-select')];
  if (!rows.length) return;
  event.preventDefault();
  const index = rows.indexOf(current);
  const next = event.key === 'Home' ? 0
    : event.key === 'End' ? rows.length - 1
      : event.key === 'ArrowDown' ? Math.min(rows.length - 1, index + 1)
        : Math.max(0, index - 1);
  if (rows[next]) rows[next].focus();
});

window.addEventListener('hashchange', () => {
  const key = keyFromUrl();
  if (key) selectAsset(key);
});

searchEl.addEventListener('input', renderList);
$('sectorFilter').addEventListener('change', () => { rememberFilters(); renderList(); });
const sortSelect = $('sortBy');
if (sortSelect) {
  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    rememberFilters();
    renderList();
  });
}

$('watchlistFilter').addEventListener('click', (event) => {
  state.savedOnly = !state.savedOnly;
  event.currentTarget.setAttribute('aria-pressed', String(state.savedOnly));
  event.currentTarget.classList.toggle('is-on', state.savedOnly);
  event.currentTarget.textContent = state.savedOnly ? '★ Saved only' : '☆ Saved';
  rememberFilters();
  renderList();
});

$('exportAssets').addEventListener('click', exportCsv);

/* Theme: follow the system, or pin light or dark. boot.js applies it before
   first paint; this only handles the switch. */
const THEME_ORDER = ['system', 'light', 'dark'];
const THEME_LABEL = { system: 'Auto', light: 'Light', dark: 'Dark' };
const THEME_ICON = { system: '◐', light: '☀', dark: '☾' };

function renderTheme() {
  const choice = window.nivedTheme ? window.nivedTheme.choice() : 'system';
  setText('themeLabel', THEME_LABEL[choice]);
  setText('themeIcon', THEME_ICON[choice]);
  const button = $('themeBtn');
  if (button) button.setAttribute('aria-label', `Theme: ${THEME_LABEL[choice]}. Activate to change.`);
}

$('themeBtn').addEventListener('click', () => {
  const current = window.nivedTheme.choice();
  const next = THEME_ORDER[(THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length];
  try { localStorage.setItem('nived.theme', next); } catch (error) { /* private mode */ }
  window.nivedTheme.apply(next);
  renderTheme();
});

if (window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (window.nivedTheme.choice() === 'system') window.nivedTheme.apply('system');
  });
}

renderTheme();

function saveAlert(direction, priceValue) {
  const item = state.selected;
  const record = item && state.history.get(keyOf(item));
  if (!item || !record) return;
  const key = keyOf(item);
  if (direction === null) delete state.alerts[key];
  else state.alerts[key] = { direction, price: priceValue, setAt: Date.now() };
  writeJSON(KEY.alerts, state.alerts);
  renderAlert(item, record);
}

document.addEventListener('click', (event) => {
  if (event.target.id === 'alertSet') {
    const direction = $('alertDirection').value === 'below' ? 'below' : 'above';
    const priceValue = Number($('alertPrice').value);
    if (!Number.isFinite(priceValue) || priceValue <= 0) {
      const status = $('alertStatus');
      if (status) status.textContent = 'Enter a price above zero.';
      return;
    }
    saveAlert(direction, priceValue);
    return;
  }
  if (event.target.id === 'alertClear') saveAlert(null, null);
});

document.addEventListener('change', (event) => {
  if (event.target.id === 'compareWith') {
    state.compare = event.target.value || null;
    const item = state.selected;
    const record = item && state.history.get(keyOf(item));
    if (record) renderDetailChart(item, record);
    return;
  }
  if (event.target.id === 'predictionHorizon' && state.prediction) {
    renderPredictionPanel(state.prediction.points, state.prediction.item, state.prediction.key);
  }
});

$('autoRefresh').addEventListener('change', scheduleRefresh);

const recoveryButton = $('dataReload');
if (recoveryButton) recoveryButton.addEventListener('click', resetAndReload);

$('refreshBtn').addEventListener('click', function () {
  const button = this;
  const icon = $('refreshIcon');
  button.disabled = true;
  if (icon) icon.classList.add('spin');
  refreshDashboard();
  setTimeout(() => {
    button.disabled = false;
    if (icon) icon.classList.remove('spin');
  }, 1200);
});

const navToggle = $('navToggle');
const mobileNav = $('mobileNav');
if (navToggle && mobileNav) {
  navToggle.addEventListener('click', () => {
    const open = mobileNav.hasAttribute('hidden');
    if (open) mobileNav.removeAttribute('hidden');
    else mobileNav.setAttribute('hidden', '');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  mobileNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      mobileNav.setAttribute('hidden', '');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

document.querySelectorAll('.sidebar nav a').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.sidebar nav a').forEach((other) => other.classList.toggle('is-active', other === link));
  });
});

function announce(message) {
  const node = $('liveStatus');
  if (node) node.textContent = message;
}

function showDataProblem() {
  const row = $('dataRecovery');
  if (!row) return;
  const detail = snapshotIssues.length ? snapshotIssues.join(' · ') : 'the market data provider did not answer';
  setText('dataRecoveryText', `Live data could not be loaded — ${detail}.`);
  row.hidden = false;
}

function resetAndReload() {
  (async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      const registration = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
      if (registration) await registration.unregister();
    } catch (error) { /* private mode */ }
    location.reload();
  })();
}

/* ---------- boot ---------- */
function marketState() {
  // NSE equities trade 09:15-15:30 IST, Monday to Friday. A holiday calendar is
  // not invented here: when the clock says closed we add the last date the feed
  // actually traded, which is the honest signal a holiday produces.
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const get = (type) => (parts.find((part) => part.type === type) || {}).value;
  const weekday = get('weekday');
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const open = !['Sat', 'Sun'].includes(weekday) && minutes >= 555 && minutes <= 930;
  if (open) return 'NSE open';
  return state.lastTrade ? `NSE closed · last trade ${shortDate(state.lastTrade)}` : 'NSE closed';
}

function refreshDateLine() {
  const date = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
  setText('todayLabel', `${date} · ${marketState()}`);
}

refreshDateLine();
updateSectorOptions();
applyFilters();
const openingKey = keyFromUrl() || readJSON(KEY.selection);
if (!openingKey || !selectAsset(openingKey)) {
  state.selected = ASSETS.stocks[0];
  renderList();
  renderDetail(state.selected);
}
loadMarketCards();
loadPulse('1M');
loadRegime();
primeQuotes();
scheduleRefresh();

window.nivedAppReady = true;
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`sw-v2.js?v=${BUILD}`).catch(() => {});
  });
  // When a new worker takes over, reload once so the page and its cached
  // assets are the same version. The session flag stops any reload loop.
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (sessionStorage.getItem('nived.sw-reloaded')) return;
    sessionStorage.setItem('nived.sw-reloaded', '1');
    location.reload();
  });
}
