/* Browser smoke test: loads the real page against the committed snapshot.
 *
 * Runs offline — every request that leaves the machine is aborted, so the page
 * must fall back to data/market.json. That makes the test deterministic and
 * keeps CI from depending on GitHub raw or Yahoo.
 *
 * Skipped automatically when puppeteer-core or a Chrome binary is missing, so
 * `npm test` still works on a machine without a browser.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

let puppeteer = null;
try {
  puppeteer = require('puppeteer-core');
} catch (error) {
  puppeteer = null;
}

const ROOT = path.join(__dirname, '..');
const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2', '.md': 'text/markdown'
};

function findChrome() {
  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/local/bin/chromium'
  ].filter(Boolean);
  return candidates.find((candidate) => fs.existsSync(candidate)) || null;
}

function startServer() {
  const server = http.createServer((request, response) => {
    const requested = decodeURIComponent(request.url.split('?')[0]);
    const file = path.join(ROOT, requested === '/' ? 'index.html' : requested);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      response.writeHead(404);
      response.end('not found');
      return;
    }
    response.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

const skip = !puppeteer ? 'puppeteer-core is not installed' : !findChrome() ? 'no Chrome binary found' : false;

test('the dashboard renders numbers from the committed snapshot', { skip }, async () => {
  const { server, port } = await startServer();
  const browser = await puppeteer.launch({
    executablePath: findChrome(),
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    page.on('console', (message) => {
      if (message.type() !== 'error') return;
      // The aborted cross-origin requests are deliberate; only real errors count.
      if (/Failed to load resource/.test(message.text())) return;
      errors.push(message.text());
    });

    await page.setRequestInterception(true);
    page.on('request', (request) => {
      if (request.url().startsWith(`http://127.0.0.1:${port}`)) request.continue();
      else request.abort();
    });

    await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle2', timeout: 60000 });
    await page.waitForFunction(() => document.querySelectorAll('.asset-row').length > 0, { timeout: 30000 });
    // The snapshot is applied asynchronously; wait for the index to leave its placeholder.
    await page.waitForFunction(() => document.getElementById('index-NIFTY').textContent.trim() !== '—', { timeout: 30000 });

    const state = await page.evaluate(() => ({
      nifty: document.getElementById('index-NIFTY').textContent,
      price: document.getElementById('livePrice').textContent,
      rows: document.querySelectorAll('.asset-row').length,
      technical: document.querySelectorAll('#technicalGrid .stat-cell').length,
      chart: document.querySelectorAll('#longChart svg').length,
      status: document.getElementById('dataStatus').textContent,
      recovery: document.getElementById('dataRecovery').hidden
    }));

    assert.match(state.nifty, /[\d,]{4,}/, `index value was "${state.nifty}"`);
    assert.match(state.price, /^[₹$]/, `detail price was "${state.price}"`);
    assert.equal(state.rows, 24, 'expected 24 shares in the directory');
    assert.equal(state.technical, 6, 'expected six technical cells');
    assert.equal(state.chart, 1, 'expected one history chart');
    assert.equal(state.recovery, true, 'the recovery banner should stay hidden');
    assert.match(state.status, /snapshot/, `status was "${state.status}"`);
    assert.deepEqual(errors, [], `page errors: ${errors.join(' | ')}`);

    // A deep link must open that asset.
    await page.goto(`http://127.0.0.1:${port}/#market%3ATCS`, { waitUntil: 'networkidle2', timeout: 60000 });
    await page.waitForFunction(() => document.getElementById('livePrice').textContent !== '—', { timeout: 30000 });
    const linked = await page.evaluate(() => ({
      name: document.querySelector('#detailContent h2').textContent,
      price: document.getElementById('livePrice').textContent
    }));
    assert.equal(linked.name, 'Tata Consultancy Services');
    assert.match(linked.price, /^₹/);
  } finally {
    await browser.close();
    server.close();
  }
});
