// Flat config. Pragmatic rules: catch real mistakes, not formatting.
const browser = {
  window: 'readonly', document: 'readonly', navigator: 'readonly', location: 'readonly',
  history: 'readonly', localStorage: 'readonly', sessionStorage: 'readonly', caches: 'readonly',
  fetch: 'readonly', Request: 'readonly', Response: 'readonly', AbortController: 'readonly',
  setTimeout: 'readonly', clearTimeout: 'readonly', setInterval: 'readonly', clearInterval: 'readonly',
  console: 'readonly', performance: 'readonly', CSS: 'readonly', URL: 'readonly', Blob: 'readonly',
  self: 'readonly', Intl: 'readonly', requestAnimationFrame: 'readonly',
  // analytics.js exports itself to Node when loaded by the tests
  module: 'readonly'
};

module.exports = [
  {
    ignores: ['node_modules/**', 'assets/**', 'data/**', 'fonts/**', 'icons/**']
  },
  {
    files: ['eslint.config.js'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'commonjs', globals: { module: 'writable', require: 'readonly', __dirname: 'readonly' } },
    rules: {}
  },
  {
    files: ['app.js', 'analytics.js', 'boot.js', 'sw.js', 'sw-v2.js'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'script', globals: browser },
    rules: {
      'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none' }],
      'no-undef': 'error',
      eqeqeq: ['error', 'smart'],
      'no-var': 'error',
      'prefer-const': 'warn'
    }
  },
  {
    files: ['scripts/**/*.mjs'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { process: 'readonly', console: 'readonly', URL: 'readonly', fetch: 'readonly', AbortSignal: 'readonly', setTimeout: 'readonly', Buffer: 'readonly' }
    },
    rules: { 'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none' }], 'no-undef': 'error' }
  },
  {
    files: ['test/**/*.js', 'tailwind.config.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: { ...browser, process: 'readonly', require: 'readonly', module: 'writable', __dirname: 'readonly', Buffer: 'readonly' }
    },
    rules: { 'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none' }], 'no-undef': 'error', eqeqeq: ['error', 'smart'] }
  }
];
