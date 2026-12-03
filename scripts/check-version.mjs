/**
 * Fail when the version strings drift apart.
 *
 * The release number appears in several places because a static site cannot
 * read a build constant: the asset query strings, the footer stamp and the meta
 * tag in index.html, BUILD in app.js, VERSION in sw-v2.js, and package.json.
 * This check keeps them honest.
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFile(join(root, file), 'utf8');

const [html, app, worker, pkg] = await Promise.all([
  read('index.html'),
  read('app.js'),
  read('sw-v2.js'),
  read('package.json')
]);

const found = {};
found['index.html ?v='] = [...new Set([...html.matchAll(/\?v=([0-9]+\.[0-9]+)/g)].map((match) => match[1]))];
found['index.html stamp'] = (html.match(/id="buildStamp">v([0-9]+\.[0-9]+)/) || [])[1];
found['index.html meta'] = (html.match(/name="nived-build" content="([0-9]+\.[0-9]+)"/) || [])[1];
found['app.js BUILD'] = (app.match(/const BUILD = '([0-9]+\.[0-9]+)'/) || [])[1];
found['sw-v2.js VERSION'] = (worker.match(/const VERSION = 'nived-v([0-9]+\.[0-9]+)'/) || [])[1];
// The worker no longer carries an asset list, so this is optional.
const shellVersions = [...new Set([...worker.matchAll(/\?v=([0-9]+\.[0-9]+)/g)].map((match) => match[1]))];
if (shellVersions.length) found['sw-v2.js shell'] = shellVersions;
found['package.json'] = JSON.parse(pkg).version;

// package.json carries a patch number; the site only tracks major.minor.
const normalise = (value) => String(value).split('.').slice(0, 2).join('.');
const flat = Object.entries(found).map(([label, value]) => [label, (Array.isArray(value) ? value : [value]).map(normalise)]);

const versions = new Set();
const problems = [];

for (const [label, values] of flat) {
  if (!values.length || values.some((value) => !value || value === 'undefined')) {
    problems.push(`${label}: missing`);
    continue;
  }
  if (values.length > 1) problems.push(`${label}: mixed (${values.join(', ')})`);
  values.forEach((value) => versions.add(value));
}

if (versions.size > 1) problems.push(`versions disagree: ${[...versions].join(' vs ')}`);

for (const [label, values] of flat) console.log(`${label.padEnd(20)} ${values.join(', ') || '—'}`);

if (problems.length) {
  console.error(`\nVersion problems:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`\nversion ${[...versions][0]} is consistent`);
