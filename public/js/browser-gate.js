// Best-effort browser handoff for Instagram's in-app browser.
// The iOS instagram:// route is undocumented and can stop working.
const userAgent = navigator.userAgent;
const isInstagram = /Instagram/i.test(userAgent);
const isFacebook = /FBAN|FBAV/i.test(userAgent);
const isInAppBrowser = isInstagram || isFacebook;

if (isInAppBrowser) {
  document.documentElement.classList.add('inside-inapp');
  document.getElementById('inapp-gate')?.classList.add('active');
}

function externalBrowserUrl() {
  const pageUrl = new URL('/', window.location.origin).href;
  const isIOS = /iPhone|iPad|iPod/i.test(userAgent);
  const isAndroid = /Android/i.test(userAgent);

  // Instagram's private iOS URL scheme requests an external browser.
  if (isInstagram && isIOS) {
    return 'instagram://extbrowser/?url=' + encodeURIComponent(pageUrl);
  }

  // Android intent asks the OS to open the same public page in Chrome.
  if (isInstagram && isAndroid) {
    const url = new URL(pageUrl);
    return 'intent://' + url.host + url.pathname +
      '#Intent;scheme=https;action=android.intent.action.VIEW;package=com.android.chrome;end';
  }

  return null;
}

document.getElementById('open-external-browser')?.addEventListener('click', () => {
  const target = externalBrowserUrl();
  const status = document.getElementById('copy-status');

  if (!target) {
    status.textContent = 'Use the ••• menu and select Open in external browser.';
    return;
  }

  // Must run directly in the user's click event (no timers/async first).
  window.location.href = target;
  status.textContent = 'If nothing opens, use Instagram’s ••• menu and choose Open in external browser.';
});
