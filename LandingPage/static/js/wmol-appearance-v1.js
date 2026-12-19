(() => {
  const root = document.documentElement;
  const control = document.getElementById('wmol-appearance');
  if (!control) return;
  // The left end always means the page's own starting color scheme.
  const initial = root.dataset.wmolMode === 'light' ? 'light' : 'dark';
  const alternate = initial === 'light' ? 'dark' : 'light';
  control.setAttribute('aria-label', alternate === 'dark' ? 'Dark mode' : 'Light mode');
  const paint = switched => {
    root.dataset.wmolMode = switched ? alternate : initial;
    control.setAttribute('aria-checked', String(switched));
    const chrome = document.querySelector('meta[name="theme-color"]');
    if (chrome) chrome.setAttribute('content', getComputedStyle(root).getPropertyValue('--surface').trim());
  };
  paint(false);
  control.addEventListener('click', () => paint(control.getAttribute('aria-checked') !== 'true'));
})();
