/* Boot guard — kept in a file rather than inline so the page can run under a
   strict Content-Security-Policy with no inline script. */
(function () {
  'use strict';

  function show(message) {
    var panel = document.getElementById('appError');
    if (!panel) return;
    panel.hidden = false;
    panel.textContent = message;
  }

  window.addEventListener('error', function (event) {
    var detail = event && (event.message || event.filename) ? ' (' + (event.message || event.filename) + ')' : '';
    show('A dashboard feature failed to start' + detail + '. The asset directory still works; reload to retry market data.');
  }, true);

  window.addEventListener('unhandledrejection', function (event) {
    var reason = event && event.reason && (event.reason.message || event.reason);
    show('A dashboard request could not finish' + (reason ? ' (' + reason + ')' : '') + '. Reload to retry.');
  });

  // If the main script never reports ready, say so instead of showing a blank shell.
  window.setTimeout(function () {
    if (window.nivedAppReady) return;
    show('The page is visible but its dashboard script did not start. Check that app.js is in the project root, then reload.');
  }, 8000);
}());
