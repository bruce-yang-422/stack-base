/* Flash-free synchronous theme bootstrap for MV3 extension pages (CSP-safe external script) */
(function () {
  try {
    var mode = localStorage.getItem('stack-base-ext-theme') || 'system';
    var prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var resolved =
      mode === 'dark' || (mode !== 'light' && prefersDark) ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.setAttribute('data-theme-mode', mode);
  } catch (e) {}
})();
