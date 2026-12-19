(() => {
  const root = document.documentElement;
  const control = document.getElementById('wmol-appearance');
  if (!control) return;
  const paint = light => {
    root.setAttribute('data-wmol-mode', light ? 'light' : 'dark');
    control.setAttribute('aria-checked', String(light));
    const chrome = document.querySelector('meta[name="theme-color"]');
    if (chrome) chrome.setAttribute('content', getComputedStyle(root).getPropertyValue('--surface').trim());
  };
  paint(false);
  control.addEventListener('click', () => paint(control.getAttribute('aria-checked') !== 'true'));
})();
