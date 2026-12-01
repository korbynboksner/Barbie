// Browser-identification is best-effort. Instagram controls external browser handoff.
const isInAppBrowser = /Instagram|FBAN|FBAV/i.test(navigator.userAgent);
if (isInAppBrowser) {
  document.documentElement.classList.add('inside-inapp');
  document.getElementById('inapp-gate')?.classList.add('active');
}
document.getElementById('copy-browser-link')?.addEventListener('click', async () => {
  const output = document.getElementById('copy-status');
  try {
    await navigator.clipboard.writeText(location.href);
    output.textContent = 'Copied! Paste the link into Safari or Chrome.';
  } catch {
    output.textContent = 'Use Instagram’s ••• menu to copy the address or open externally.';
  }
});
