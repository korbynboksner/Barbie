const verificationForm = document.getElementById('age-form');
const confirmButton = document.getElementById('confirm-button');
const ageCheckbox = document.getElementById('age-confirmed');
const errorMessage = document.getElementById('error-message');
document.getElementById('close-verification').addEventListener('click', () => document.getElementById('verification-dialog').close());
verificationForm.addEventListener('submit', async event => {
  event.preventDefault();
  errorMessage.textContent = '';
  if (!ageCheckbox.checked) { errorMessage.textContent = 'You must confirm you are at least 18.'; return; }
  const token = new FormData(verificationForm).get('cf-turnstile-response');
  if (!token) { errorMessage.textContent = 'Please complete the security check.'; return; }
  confirmButton.disabled = true;
  confirmButton.textContent = 'Verifying...';
  try {
    const response = await fetch('/api/verify-turnstile', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({token, ageConfirmed:true})
    });
    const result = await response.json();
    if (!response.ok || !result.success || !result.redirectUrl) throw new Error(result.message || 'Verification failed.');
    window.location.assign(result.redirectUrl);
  } catch (error) {
    errorMessage.textContent = error.message || 'Unable to verify.';
    confirmButton.disabled = false;
    confirmButton.textContent = 'Confirm and Continue';
    if (window.turnstile) window.turnstile.reset();
  }
});
