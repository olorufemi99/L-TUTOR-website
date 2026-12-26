/* L-TUTOR installable app support */
(() => {
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js').catch(error => {
        console.warn('L-TUTOR offline support could not be enabled:', error);
      });
    });
  }

  const isStandalone = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  let installPrompt = null;
  let installButton;

  function showMessage(message) {
    let panel = document.getElementById('ltInstallMessage');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'ltInstallMessage';
      panel.className = 'lt-install-message';
      panel.setAttribute('role', 'status');
      document.body.appendChild(panel);
    }
    panel.textContent = message;
    panel.hidden = false;
    window.clearTimeout(showMessage.timer);
    showMessage.timer = window.setTimeout(() => { panel.hidden = true; }, 6500);
  }

  function updateButton() {
    if (!installButton) return;
    if (isStandalone()) {
      installButton.hidden = true;
      return;
    }
    installButton.hidden = false;
    installButton.innerHTML = '<span aria-hidden="true">↓</span> Install L-TUTOR App';
  }

  function createButton() {
    if (document.getElementById('ltInstallApp')) return;
    installButton = document.createElement('button');
    installButton.id = 'ltInstallApp';
    installButton.className = 'lt-install-app';
    installButton.type = 'button';
    installButton.setAttribute('aria-label', 'Install L-TUTOR app');
    installButton.innerHTML = '<span aria-hidden="true">↓</span> Install L-TUTOR App';
    installButton.addEventListener('click', async () => {
      if (installPrompt) {
        installPrompt.prompt();
        const choice = await installPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          showMessage('L-TUTOR is being installed on your device.');
        }
        installPrompt = null;
        updateButton();
        return;
      }
      const ua = navigator.userAgent || '';
      if (/iphone|ipad|ipod/i.test(ua)) {
        showMessage('To install L-TUTOR on iPhone/iPad: tap Share, then “Add to Home Screen”.');
      } else if (/android/i.test(ua)) {
        showMessage('Open your browser menu (⋮) and choose “Install app” or “Add to Home screen”.');
      } else {
        showMessage('Use your browser menu and choose “Install L-TUTOR” or “Install page as app”.');
      }
    });
    document.body.appendChild(installButton);
    updateButton();
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    updateButton();
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    if (installButton) installButton.hidden = true;
    showMessage('L-TUTOR has been installed successfully.');
  });
  window.addEventListener('pageshow', updateButton);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createButton, { once: true });
  } else {
    createButton();
  }
})();
