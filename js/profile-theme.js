const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themeColor = document.querySelector('meta[name="theme-color"]');

function currentTheme() {
  return root.dataset.theme || (systemTheme.matches ? 'dark' : 'light');
}

function updateThemeControl() {
  const dark = currentTheme() === 'dark';
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeColor.content = dark ? '#20212b' : '#ffffff';
}

themeToggle.addEventListener('click', () => {
  const nextTheme = currentTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = nextTheme;
  updateThemeControl();
  try {
    localStorage.setItem('theme', nextTheme);
  } catch {
    // The selected theme still applies for this visit.
  }
});

systemTheme.addEventListener('change', updateThemeControl);
updateThemeControl();
themeToggle.hidden = false;
