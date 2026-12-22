let installPrompt;
const installButton = document.createElement('button');
installButton.type = 'button';
installButton.className = 'app-install';
installButton.textContent = 'Install app';
installButton.hidden = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
document.body.appendChild(installButton);
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
});
installButton.addEventListener('click', async () => {
  if (installPrompt) {
    await installPrompt.prompt();
    installPrompt = null;
  } else {
    alert('To install SharpStrikes, open your browser menu and choose Install app or Add to Home Screen. On iPhone, use Share > Add to Home Screen in Safari.');
  }
});
window.addEventListener('appinstalled', () => { installButton.hidden = true; });
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
