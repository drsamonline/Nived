/* Boot guard — kept in a file rather than inline so the page can run under a
   strict Content-Security-Policy with no inline script.
   It also decides the theme before first paint, so there is no flash. */
(function () {
  'use strict';

  const STORAGE_KEY = 'nived.theme';

  function stored() {
    try {
      const value = window.localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : 'system';
    } catch (error) {
      return 'system';
    }
  }

  function resolve(choice) {
    if (choice === 'light' || choice === 'dark') return choice;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  // Exposed so app.js can re-apply when the user changes the setting.
  window.nivedTheme = {
    choice: stored,
    resolve,
    apply(choice) {
      const theme = resolve(choice);
      document.documentElement.setAttribute('data-theme', theme);
      document.documentElement.style.colorScheme = theme;
      return theme;
    }
  };

  window.nivedTheme.apply(stored());

  function show(message) {
    const panel = document.getElementById('appError');
    if (!panel) return;
    panel.hidden = false;
    panel.textContent = message;
  }

  window.addEventListener('error', function (event) {
    const detail = event && (event.message || event.filename) ? ` (${event.message || event.filename})` : '';
    show(`A dashboard feature failed to start${detail}. The asset directory still works; reload to retry market data.`);
  }, true);

  window.addEventListener('unhandledrejection', function (event) {
    const reason = event && event.reason && (event.reason.message || event.reason);
    show(`A dashboard request could not finish${reason ? ` (${reason})` : ''}. Reload to retry.`);
  });

  // If the main script never reports ready, say so instead of showing a blank shell.
  window.setTimeout(function () {
    if (window.nivedAppReady) return;
    show('The page is visible but its dashboard script did not start. Check that app.js is in the project root, then reload.');
  }, 8000);
}());
