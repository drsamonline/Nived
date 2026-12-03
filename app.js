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

/* ---------- formatting helpers ---------- */
const $ = (id) => document.getElementById(id);
const inr = (value, digits = 2) => Number(value).toLocaleString('en-IN', { minimumFractionDigits: digits, maximumFractionDigits: digits });
const money = (value, currency, digits = 2) => `${currency === 'INR' ? '₹' : '$'}${inr(value, digits)}`;
const signedPct = (value, digits = 2) => `${value >= 0 ? '+' : '−'}${inr(Math.abs(value), digits)}%`;
const dateText = (ms) => new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
const shortDate = (ms) => new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' });
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isCurrentMonth = (time) => {
  const now = new Date(), date = new Date(time);
  return date.getUTCFullYear() === now.getUTCFullYear() && date.getUTCMonth() === now.getUTCMonth();
};
/* A monthly bar for the month we are in is partial: its "close" is just the
   latest observation. Statistics use complete months so a half-finished month
   cannot read as a finished one. */
const completeMonthly = (points) => (points.length > 2 && isCurrentMonth(points[points.length - 1].time) ? points.slice(0, -1) : points);
const sum = (values) => values.reduce((total, value) => total + value, 0);
const mean = (values) => (values.length ? sum(values) / values.length : 0);

/* ---------- storage ---------- */
const KEY = {
  chart: 'nived.chart.v4:',
  fund: 'nived.fund.v4:',
  saved: 'nived.saved.v1',
  selection: 'nived.selection.v1',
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
const BUILD = '1.4';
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
    return { payload: cached.payload, savedAt: cached.savedAt, stale: false };
  }
  if (inflight.has(target)) return inflight.get(target);
  const job = (async () => {
    const snapshot = await loadSnapshot();
    const snapPayload = snapshot && snapshot.series && snapshot.series[ticker] && snapshot.series[ticker][`${range}|${interval}`];
    if (snapPayload) {
      const savedAt = snapshot.generatedAt || Date.now();
      writeJSON(cacheKey, { savedAt, payload: snapPayload });
      return { payload: snapPayload, savedAt, stale: Date.now() - savedAt > SNAPSHOT_TTL, source: 'snapshot' };
    }
    try {
      const payload = await fetchChartJSON(target);
      const result = payload && payload.chart && payload.chart.result && payload.chart.result[0];
      if (!result || (payload.chart && payload.chart.error)) {
        throw new Error((payload && payload.chart && payload.chart.error && payload.chart.error.description) || 'The provider returned no price series');
      }
      writeJSON(cacheKey, { savedAt: Date.now(), payload });
      return { payload, savedAt: Date.now(), stale: false };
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
  const points = result.timestamp
    .map((time, index) => ({ time: time * 1000, close: closes[index] }))
    .filter((point) => Number.isFinite(point.close) && point.close > 0);
  return { points, result };
}

/* ---------- mutual fund NAV via MFAPI (AMFI data) ---------- */
const normalizeName = (value) => String(value).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

function pickScheme(list, item) {
  const wanted = normalizeName(item.name).split(' ').filter(Boolean);
  const scored = list.map((row) => {
    const name = normalizeName(row.schemeName);
    const tokens = new Set(name.split(' '));
    let score = wanted.filter((token) => tokens.has(token)).length / Math.max(1, wanted.length);
    if (name.includes('direct')) score += 0.35;
    else if (name.includes('regular')) score -= 0.4;
    if (name.includes('growth')) score += 0.2;
    if (/(idcw|dividend|bonus|payout)/.test(name)) score -= 0.6;
    return { ...row, score };
  }).sort((a, b) => b.score - a.score);
  return scored[0];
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
    if (!best || best.score < 0.45) throw new Error('No AMFI scheme matched this fund closely enough');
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
  history: new Map(),
  pulseRange: '1M',
  prediction: null
};
const keyOf = (item) => (item.exchange === 'MF' ? `fund:${item.name}` : `market:${item.symbol}`);
const keyFromUrl = () => {
  try { return decodeURIComponent((location.hash || '').replace(/^#/, '')) || null; } catch (error) { return null; }
};
function rememberSelection(key) {
  writeJSON(KEY.selection, key);
  try { history.replaceState(null, '', `#${encodeURIComponent(key)}`); } catch (error) { /* file:// */ }
}
const sectorOf = (item) => item.type.split(' · ').at(-1);
const typeOfKey = (key) => Object.keys(ASSETS).find((type) => ASSETS[type].some((item) => keyOf(item) === key));

/* ============================================================================
   Analytics — all descriptive, all computed from observed history only
   ========================================================================== */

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
    return {
      label,
      value: `${median >= 0 ? '+' : '−'}${Math.abs(median * 100).toFixed(1)}% median`,
      note: `${Math.round(upShare * 100)}% positive · ${pool.length} matches`,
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

/* ---------- prediction journal (browser-local audit trail) ---------- */
function monthNumber(time) {
  const date = new Date(time);
  return date.getUTCFullYear() * 12 + date.getUTCMonth();
}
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

function buildChart(points, currency) {
  const width = 640, height = 260, left = 60, right = 14, top = 16, bottom = 30;
  const model = forecastModel(points);
  const last = points[points.length - 1].close;
  const history = points.slice(-60);
  const steps = Math.max(1, history.length - 1);
  const series = history.map((point, index) => ({ x: (index / steps) * 60, y: point.close }));
  for (let month = 1; month <= 60; month += 1) series.push({ x: 60 + month, y: last * Math.exp((model.annualDrift * month) / 12) });

  const bounds = series.map((point) => point.y);
  for (let year = 1; year <= 5; year += 1) {
    const centre = last * Math.exp(model.annualDrift * year);
    const spread = 1.28 * model.annualVol * Math.sqrt(year);
    bounds.push(centre * Math.exp(-spread), centre * Math.exp(spread));
  }
  let min = Math.min(...bounds), max = Math.max(...bounds);
  if (!Number.isFinite(min) || !Number.isFinite(max) || min <= 0) return '<p class="text-xs text-slate-500">Chart data could not be built from this series.</p>';
  if (min === max) { min *= 0.9; max *= 1.1; }
  const logMin = Math.log(min), logMax = Math.log(max);
  const x = (month) => left + (month / 120) * (width - left - right);
  const y = (value) => top + ((logMax - Math.log(value)) / (logMax - logMin)) * (height - top - bottom);

  const historyPath = series.filter((point) => point.x <= 60).map((point, index) => `${index ? 'L' : 'M'}${x(point.x).toFixed(1)},${y(point.y).toFixed(1)}`).join(' ');
  const centrePath = series.filter((point) => point.x >= 60).map((point, index) => `${index ? 'L' : 'M'}${x(point.x).toFixed(1)},${y(point.y).toFixed(1)}`).join(' ');
  const upper = [], lower = [];
  for (let month = 0; month <= 60; month += 2) {
    const years = month / 12;
    const centre = last * Math.exp(model.annualDrift * years);
    const spread = 1.28 * model.annualVol * Math.sqrt(years);
    upper.push(`${x(60 + month).toFixed(1)},${y(centre * Math.exp(spread)).toFixed(1)}`);
    lower.unshift(`${x(60 + month).toFixed(1)},${y(centre * Math.exp(-spread)).toFixed(1)}`);
  }
  const grid = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const value = Math.exp(logMin + t * (logMax - logMin));
    const label = value >= 1000 ? `${(value / 1000).toFixed(1)}k` : value.toFixed(value < 10 ? 1 : 0);
    return `<line x1="${left}" x2="${width - right}" y1="${y(value).toFixed(1)}" y2="${y(value).toFixed(1)}" stroke="#eef2f0" stroke-dasharray="3 5"/><text x="${left - 6}" y="${(y(value) + 3).toFixed(1)}" text-anchor="end" font-size="11" fill="#94a3a0">${currency === 'INR' ? '₹' : '$'}${label}</text>`;
  }).join('');
  const firstYear = new Date(history[0].time).getFullYear();
  const lastYear = new Date(history[history.length - 1].time).getFullYear();

  return `<svg viewBox="0 0 ${width} ${height}" class="h-auto w-full" role="img" aria-label="Monthly price history from ${firstYear} to ${lastYear} followed by a statistical five-year scenario with an 80 percent range">
    <rect x="${x(60).toFixed(1)}" y="${top}" width="${(x(120) - x(60)).toFixed(1)}" height="${height - top - bottom}" fill="#fffaf0"/>
    ${grid}
    <polygon points="${[...upper, ...lower].join(' ')}" fill="#eab464" opacity=".22"/>
    <path d="${historyPath}" fill="none" stroke="#12805f" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="${centrePath}" fill="none" stroke="#b8761a" stroke-width="2" stroke-dasharray="6 4"/>
    <line x1="${x(60).toFixed(1)}" x2="${x(60).toFixed(1)}" y1="${top}" y2="${height - bottom}" stroke="#cbd5d1" stroke-dasharray="3 4"/>
    <text x="${x(30).toFixed(1)}" y="${height - 9}" text-anchor="middle" font-size="10" fill="#64748b">Observed · ${firstYear}–${lastYear}</text>
    <text x="${x(90).toFixed(1)}" y="${height - 9}" text-anchor="middle" font-size="10" fill="#9a671e">Scenario · next 5 years</text>
  </svg>
  <div class="chart-legend">
    <span><i class="swatch swatch-history"></i>Observed monthly closes</span>
    <span><i class="swatch swatch-centre"></i>Drift-based centre scenario</span>
    <span><i class="swatch swatch-band"></i>Illustrative 80% range</span>
  </div>`;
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
  return `<div class="asset-row ${isActive ? 'is-active' : ''}" role="listitem">
    <button type="button" class="asset-select" data-key="${esc(key)}" aria-current="${isActive ? 'true' : 'false'}">
      <span class="asset-badge ${record ? tone : 'tone-muted'}">${esc(badge)}</span>
      <span class="asset-text"><strong>${esc(item.name)}</strong><span>${esc(item.symbol)} · ${esc(item.type)}</span></span>
      <span class="asset-quote"><strong>${price}</strong><span class="${tone}">${change}</span></span>
    </button>
    <button type="button" class="star-btn ${isSaved ? 'is-on' : ''}" data-star="${esc(key)}" aria-pressed="${isSaved}" aria-label="${isSaved ? 'Remove' : 'Save'} ${esc(item.name)}">${isSaved ? '★' : '☆'}</button>
  </div>`;
}

function renderList() {
  const query = (searchEl.value || '').trim().toLowerCase();
  const sector = $('sectorFilter').value;
  const items = ASSETS[state.type].filter((item) => {
    const haystack = `${item.name} ${item.symbol} ${item.type}`.toLowerCase();
    const sectorOk = sector === 'all' || sectorOf(item) === sector;
    const savedOk = !state.savedOnly || state.saved.has(keyOf(item));
    return haystack.includes(query) && sectorOk && savedOk;
  });
  $('assetCount').textContent = `${items.length} of ${ASSETS[state.type].length} assets`;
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
        <div id="liveAsOf" class="mt-1 text-[10px] text-slate-600"></div>
      </div>
    </div>
    <p id="dataLine" class="mt-2 text-[10px] leading-4 text-slate-600">Requesting price history…</p>

    <section class="detail-section" aria-label="Price history and statistical scenario">
      <div class="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 class="detail-section-title">Five-year history &amp; scenario</h3>
          <p id="chartSubtitle" class="mt-1 text-[10px] text-slate-600">Fetching monthly closes…</p>
        </div>
        <span class="tag tag-amber">Illustrative scenario</span>
      </div>
      <div id="longChart" class="mt-3 flex min-h-[220px] items-center justify-center rounded-xl border border-slate-100 bg-white p-4 text-center text-xs text-slate-600">Loading price history…</div>
      <div id="forecastStats" class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3"></div>
      <p class="mt-2 text-[10px] leading-4 text-slate-600">The scenario uses heavily shrunk historical drift and realised volatility. The wide band is uncertainty, not a target or a promise.</p>
    </section>

    <section class="detail-section detail-section-tint" aria-label="Technical regime">
      <div class="flex items-center justify-between gap-3">
        <div>
          <div class="text-xs font-semibold text-slate-500">Technical regime · derived from observed history</div>
          <div id="patternRead" class="mt-1 text-lg font-bold text-slate-500">Waiting for verified history</div>
        </div>
        <div id="patternScore" class="score-ring">—</div>
      </div>
      <p id="patternSummary" class="mt-2 text-[11px] leading-5 text-slate-500">No signal is calculated from placeholder data.</p>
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
  setText('liveAsOf', `As of ${dateText(record.asOf)}`);
  const badge = $('detailBadge');
  if (badge) {
    badge.textContent = record.stale ? 'Saved copy' : `${points.length} monthly points`;
    badge.className = `tag ${record.stale ? 'tag-amber' : 'tag-neutral'}`;
  }
  const line = record.schemeName
    ? `${record.source} · ${record.schemeName} (code ${record.schemeCode})${record.stale ? ' · saved copy' : ''}`
    : `${record.source} · ${currency}${record.stale ? ' · saved copy, refresh for the latest' : ''} · fetched ${dateText(record.savedAt)}`;
  setText('dataLine', line);
  const monthNote = record.partial ? ` · ${new Date(record.asOf).toLocaleDateString('en-IN', { month: 'long', timeZone: 'Asia/Kolkata' })} is in progress, so statistics use complete months only` : '';
  setText('chartSubtitle', `${points.length} monthly observations · through ${dateText(record.asOf)}${monthNote}${record.stale ? ' · saved copy' : ''}`);

  const chartNode = $('longChart');
  if (chartNode) {
    chartNode.classList.remove('flex', 'items-center', 'justify-center', 'text-center', 'text-xs', 'text-slate-600', 'p-4');
    chartNode.innerHTML = buildChart(points, currency);
  }
  const forecastNode = $('forecastStats');
  if (forecastNode) forecastNode.innerHTML = forecastSummary(complete, currency);

  const signal = historicalSignal(complete);
  setText('patternRead', signal.label);
  const readEl = $('patternRead');
  if (readEl) readEl.className = `mt-1 text-lg font-bold ${signal.tone}`;
  setText('patternScore', String(signal.score));
  setText('patternSummary', signal.text);
  const grid = $('technicalGrid');
  if (grid) {
    grid.innerHTML = signal.metrics.map((metric) => `<div class="stat-cell"><div class="stat-label">${esc(metric.label)}</div><div class="stat-value">${esc(metric.value)}</div><div class="stat-note">${esc(metric.note)}</div></div>`).join('');
  }

  const analogs = historicalAnalogs(complete, signal);
  setText('analogSummary', analogs.summary);
  const analogGrid = $('analogGrid');
  if (analogGrid) {
    analogGrid.innerHTML = analogs.cells.length
      ? analogs.cells.map((cell) => `<div class="analog-cell"><span>${esc(cell.label)}</span><strong class="${cell.tone}">${esc(cell.value)}</strong><span>${esc(cell.note)}</span></div>`).join('')
      : '<p class="text-[11px] text-slate-600">Not enough history for this study.</p>';
  }

  announce(`${item.name}: ${record.priceText}, ${points.length} monthly points loaded.`);
  state.prediction = { points: complete, item, key: keyOf(item) };
  updatePredictionJournal(complete, item, keyOf(item));
  renderPredictionPanel(complete, item, keyOf(item));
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
    return `<div class="journal-row"><span class="text-slate-500">${period} · <strong class="text-slate-700">${row.call}</strong></span><span class="${tone}">${outcome}</span></div>`;
  }).join('')}</div>`;
}

/* ============================================================================
   Market pulse + regime
   ========================================================================== */

const pulseRanges = { '1D': ['5d', '15m'], '1W': ['1mo', '1h'], '1M': ['3mo', '1d'], '1Y': ['1y', '1d'] };
let pulseRequest = 0;

async function loadPulse(range = state.pulseRange) {
  const request = ++pulseRequest;
  state.pulseRange = range;
  const [period, interval] = pulseRanges[range] || pulseRanges['1M'];
  try {
    const fetched = await fetchChartSeries('^NSEI', period, interval);
    const { points } = pointsFromChart(fetched.payload);
    if (!points.length) throw new Error('No closes returned');
    if (request !== pulseRequest) return;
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
  $('pulseLabels').innerHTML = `<span>${shortDate(first.time)}</span><span>${signedPct(changePct)} over selected period</span><span>${shortDate(last.time)}</span>`;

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
  const statusText = snapshotAt
    ? `Market data · ${loaded}/4 · snapshot ${snapshotTime} IST`
    : live
      ? `Market data · ${live}/4 live${loaded > live ? ` · ${loaded - live} saved` : ''}`
      : loaded
        ? `Saved market data · ${loaded}/4 indices`
        : 'Market feed unavailable · retry';
  setText('dataStatus', statusText);
  const dot = $('dataStatusDot');
  if (dot) dot.className = `dot ${live ? 'dot-emerald' : loaded ? 'dot-amber' : 'dot-rose'}`;
  const sidebarDot = $('sidebarDot');
  if (sidebarDot) sidebarDot.className = `dot ${live ? 'dot-emerald' : loaded ? 'dot-amber' : 'dot-rose'}`;
  setText('lastUpdated', new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }));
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
  const rangeButton = event.target.closest('.range-btn');
  if (rangeButton) {
    document.querySelectorAll('.range-btn').forEach((button) => {
      const on = button === rangeButton;
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-pressed', String(on));
    });
    loadPulse(rangeButton.dataset.range);
  }
});

document.addEventListener('keydown', (event) => {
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
$('sectorFilter').addEventListener('change', renderList);

$('watchlistFilter').addEventListener('click', (event) => {
  state.savedOnly = !state.savedOnly;
  event.currentTarget.setAttribute('aria-pressed', String(state.savedOnly));
  event.currentTarget.classList.toggle('is-on', state.savedOnly);
  event.currentTarget.textContent = state.savedOnly ? '★ Saved only' : '☆ Saved';
  renderList();
});

$('exportAssets').addEventListener('click', exportCsv);

document.addEventListener('change', (event) => {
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
  // NSE equities: 09:15-15:30 IST, Monday to Friday. Holidays are not modelled.
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const get = (type) => (parts.find((part) => part.type === type) || {}).value;
  const weekday = get('weekday');
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const open = !['Sat', 'Sun'].includes(weekday) && minutes >= 555 && minutes <= 930;
  return open ? 'NSE open' : 'NSE closed';
}

setText('todayLabel', `${new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' })} · ${marketState()}`);
updateSectorOptions();
const openingKey = keyFromUrl() || readJSON(KEY.selection);
if (!openingKey || !selectAsset(openingKey)) {
  state.selected = ASSETS.stocks[0];
  renderList();
  renderDetail(state.selected);
}
loadMarketCards();
loadPulse('1M');
loadRegime();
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
