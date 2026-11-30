/**
 * Stack Base — PWA Lifecycle Manager
 * Handles install prompt (beforeinstallprompt / iOS hint), offline detection,
 * and non-disruptive Service Worker updates (SKIP_WAITING).
 */

export function isStandaloneMode() {
  return (
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true
  );
}

export function isIosSafari() {
  const ua = navigator.userAgent || '';
  const isIos = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
  return isIos && isSafari;
}

export function createPwaController({
  installBtn,
  offlineBadge,
  updateBanner,
  updateApplyBtn,
  updateDismissBtn,
  getCopy,
  showToast,
  onInstallStateChange,
}) {
  let deferredPrompt = null;
  let waitingWorker = null;
  let refreshing = false;

  const canOfferInstall = () => !isStandaloneMode() && (Boolean(deferredPrompt) || isIosSafari());

  function syncInstallUi() {
    const visible = canOfferInstall();
    if (installBtn) {
      installBtn.hidden = !visible;
    }
    if (typeof onInstallStateChange === 'function') {
      onInstallStateChange(visible);
    }
  }

  function syncOfflineUi(notify = false) {
    const offline = navigator.onLine === false;
    if (offlineBadge) {
      offlineBadge.hidden = !offline;
    }
    if (notify && showToast && getCopy) {
      const copy = getCopy();
      showToast(offline ? copy.toastOffline : copy.toastOnline);
    }
  }

  function showUpdateBanner(worker) {
    waitingWorker = worker;
    if (updateBanner) {
      updateBanner.hidden = false;
    }
  }

  function hideUpdateBanner() {
    if (updateBanner) {
      updateBanner.hidden = true;
    }
  }

  async function triggerInstall() {
    const copy = getCopy();
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try {
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          showToast(copy.toastInstalled);
        }
      } catch {
        // Ignore dismissed prompt errors
      }
      deferredPrompt = null;
      syncInstallUi();
      return true;
    }

    if (isIosSafari() && !isStandaloneMode()) {
      showToast(copy.toastIosInstallHint);
      return true;
    }

    return false;
  }

  function applyUpdate() {
    if (waitingWorker) {
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    }
    hideUpdateBanner();
  }

  function registerServiceWorker() {
    if (
      !('serviceWorker' in navigator) ||
      (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1')
    ) {
      return;
    }

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js')
        .then((reg) => {
          if (reg.waiting && navigator.serviceWorker.controller) {
            showUpdateBanner(reg.waiting);
          }

          reg.addEventListener('updatefound', () => {
            const installing = reg.installing;
            if (!installing) return;
            installing.addEventListener('statechange', () => {
              if (installing.state === 'installed' && navigator.serviceWorker.controller) {
                showUpdateBanner(reg.waiting || installing);
              }
            });
          });
        })
        .catch(() => {});
    });
  }

  function init() {
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      deferredPrompt = event;
      syncInstallUi();
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      syncInstallUi();
      if (showToast && getCopy) {
        showToast(getCopy().toastInstalled);
      }
    });

    window.addEventListener('online', () => syncOfflineUi(true));
    window.addEventListener('offline', () => syncOfflineUi(true));

    if (installBtn) {
      installBtn.addEventListener('click', triggerInstall);
    }
    if (updateApplyBtn) {
      updateApplyBtn.addEventListener('click', applyUpdate);
    }
    if (updateDismissBtn) {
      updateDismissBtn.addEventListener('click', hideUpdateBanner);
    }

    syncInstallUi();
    syncOfflineUi(false);
    registerServiceWorker();
  }

  return {
    init,
    canOfferInstall,
    triggerInstall,
    syncInstallUi,
  };
}
