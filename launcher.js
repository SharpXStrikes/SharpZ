const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  siteNav.classList.toggle('open', open);
});
siteNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  siteNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
}));
const themeButton = document.querySelector('.theme-toggle');
function applyTheme(light) {
  if (light) document.body.dataset.theme = 'light';
  else delete document.body.dataset.theme;
  themeButton.querySelector('.theme-icon').textContent = light ? '☾' : '☼';
  themeButton.querySelector('.theme-label').textContent = light ? 'MIDNIGHT' : 'LIGHT MODE';
  themeButton.setAttribute('aria-label', light ? 'Switch to midnight mode' : 'Switch to light mode');
}
applyTheme(localStorage.getItem('sharpstrikes-theme') === 'light');
themeButton.addEventListener('click', () => {
  const light = document.body.dataset.theme !== 'light';
  applyTheme(light);
  localStorage.setItem('sharpstrikes-theme', light ? 'light' : 'midnight');
});
document.querySelector('#launcher-download').addEventListener('click', () => {
  const url = window.SHARPX_LAUNCHER_URL?.trim();
  if (!url) {
    document.querySelector('#download-status').textContent = 'The Windows download is coming soon.';
    return;
  }
  const link = document.createElement('a');
  link.href = url;
  link.download = '';
  link.click();
});
