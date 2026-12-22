const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');

toggle.addEventListener('click', () => {
  const isOpen = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  nav.classList.toggle('open', !isOpen);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  });
});

const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('sharpstrikes-theme');
if (savedTheme === 'light') document.body.dataset.theme = 'light';

function updateThemeControl() {
  const isLight = document.body.dataset.theme === 'light';
  themeToggle.setAttribute('aria-label', isLight ? 'Switch to midnight mode' : 'Switch to light mode');
  themeToggle.querySelector('.theme-icon').textContent = isLight ? '☾' : '☼';
  themeToggle.querySelector('.theme-label').textContent = isLight ? 'MIDNIGHT' : 'LIGHT MODE';
}

updateThemeControl();
themeToggle.addEventListener('click', () => {
  const nextTheme = document.body.dataset.theme === 'light' ? 'midnight' : 'light';
  if (nextTheme === 'light') document.body.dataset.theme = 'light';
  else delete document.body.dataset.theme;
  localStorage.setItem('sharpstrikes-theme', nextTheme === 'light' ? 'light' : 'midnight');
  updateThemeControl();
});

const subscriberCount = document.querySelector('#subscriber-count');
const youtubeApiKey = window.SHARPSTRIKES_CONFIG?.youtubeApiKey?.trim();

async function refreshSubscriberCount() {
  if (!youtubeApiKey) {
    subscriberCount.textContent = 'Add a YouTube API key to activate';
    subscriberCount.closest('.subscriber-card').classList.add('needs-setup');
    return;
  }

  try {
    const endpoint = new URL('https://www.googleapis.com/youtube/v3/channels');
    endpoint.search = new URLSearchParams({
      part: 'statistics',
      forHandle: '@sharp_544',
      key: youtubeApiKey
    });
    const response = await fetch(endpoint);
    if (!response.ok) throw new Error('YouTube did not return channel stats');
    const data = await response.json();
    const stats = data.items?.[0]?.statistics;
    if (!stats || stats.hiddenSubscriberCount) throw new Error('Subscriber count is unavailable');
    subscriberCount.textContent = Number(stats.subscriberCount).toLocaleString('en-US');
    subscriberCount.closest('.subscriber-card').classList.remove('needs-setup');
  } catch {
    subscriberCount.textContent = 'Subscriber count temporarily unavailable';
  }
}

refreshSubscriberCount();
window.setInterval(refreshSubscriberCount, 120_000);

const cursor = document.querySelector('.custom-cursor');
const cursorRing = document.querySelector('.custom-cursor-ring');
let cursorX = -100;
let cursorY = -100;
let ringX = -100;
let ringY = -100;

window.addEventListener('pointermove', (event) => {
  cursorX = event.clientX;
  cursorY = event.clientY;
  cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
  document.body.classList.add('cursor-ready');
}, { passive: true });

function animateCursorRing() {
  ringX += (cursorX - ringX) * 0.2;
  ringY += (cursorY - ringY) * 0.2;
  cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
  window.requestAnimationFrame(animateCursorRing);
}
animateCursorRing();

document.querySelectorAll('a, button').forEach((element) => {
  element.addEventListener('pointerenter', () => document.body.classList.add('cursor-hover'));
  element.addEventListener('pointerleave', () => document.body.classList.remove('cursor-hover'));
});

const snowCanvas = document.querySelector('#winter-snow');
const snowContext = snowCanvas.getContext('2d');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let snowWidth = 0;
let snowHeight = 0;
let snowflakes = [];

function resizeSnow() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
  snowWidth = window.innerWidth;
  snowHeight = window.innerHeight;
  snowCanvas.width = Math.round(snowWidth * pixelRatio);
  snowCanvas.height = Math.round(snowHeight * pixelRatio);
  snowCanvas.style.width = `${snowWidth}px`;
  snowCanvas.style.height = `${snowHeight}px`;
  snowContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  snowflakes = Array.from({ length: Math.min(90, Math.round(snowWidth / 15)) }, () => ({
    x: Math.random() * snowWidth,
    y: Math.random() * snowHeight,
    radius: Math.random() * 2.1 + 0.7,
    speed: Math.random() * 0.65 + 0.25,
    drift: Math.random() * 0.55 - 0.275,
    opacity: Math.random() * 0.48 + 0.22
  }));
}

function drawSnow() {
  snowContext.clearRect(0, 0, snowWidth, snowHeight);
  const flakeColor = document.body.dataset.theme === 'light' ? '44, 93, 154' : '202, 230, 255';
  for (const flake of snowflakes) {
    snowContext.beginPath();
    snowContext.fillStyle = `rgba(${flakeColor}, ${flake.opacity})`;
    snowContext.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    snowContext.fill();
    flake.y += flake.speed;
    flake.x += flake.drift + Math.sin(flake.y / 80) * 0.16;
    if (flake.y > snowHeight + 3) { flake.y = -4; flake.x = Math.random() * snowWidth; }
    if (flake.x < -4) flake.x = snowWidth + 4;
    if (flake.x > snowWidth + 4) flake.x = -4;
  }
  if (!reducedMotion.matches) window.requestAnimationFrame(drawSnow);
}

resizeSnow();
if (!reducedMotion.matches) drawSnow();
window.addEventListener('resize', resizeSnow, { passive: true });
reducedMotion.addEventListener?.('change', () => { if (!reducedMotion.matches) drawSnow(); });
