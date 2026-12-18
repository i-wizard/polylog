import { useRegisterSW } from 'virtual:pwa-register/react';

/**
 * Asks the browser to look for a new service worker whenever the app comes
 * back to the foreground.
 *
 * A home-screen app on a phone is usually resumed from memory rather than
 * reloaded, so the check that normally happens on page load never runs and
 * a new deploy can go unnoticed for days.
 */
function checkForUpdatesOnResume(_swUrl: string, registration: ServiceWorkerRegistration | undefined) {
  if (!registration) {
    return;
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && navigator.onLine) {
      void registration.update();
    }
  });
}

/**
 * Tells the learner a new version is ready. Reloading is left to them so an
 * update never interrupts a lesson.
 */
export function UpdateBanner() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({ onRegisteredSW: checkForUpdatesOnResume });

  if (!needRefresh) {
    return null;
  }
  return (
    <div className="update-banner" role="status">
      <span>A new version is available.</span>
      <button type="button" className="button button--small button--primary" onClick={() => void updateServiceWorker(true)}>
        Reload
      </button>
      <button type="button" className="button button--small" onClick={() => setNeedRefresh(false)}>
        Later
      </button>
    </div>
  );
}
