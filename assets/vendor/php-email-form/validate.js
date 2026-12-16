/**
 * Contact form handler using FormSubmit's hosted AJAX endpoint.
 * The recipient must activate the first verification email from FormSubmit.
 */
(function () {
  "use strict";
  document.querySelectorAll('.php-email-form:not(.no-ajax-contact)').forEach(function (form) {
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      const loading = form.querySelector('.loading');
      const errorBox = form.querySelector('.error-message');
      const sentBox = form.querySelector('.sent-message');
      const button = form.querySelector('button[type="submit"]');
      loading.classList.add('d-block');
      errorBox.classList.remove('d-block');
      sentBox.classList.remove('d-block');
      if (button) button.disabled = true;
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });
        let result;
        try { result = await response.json(); }
        catch (_) { throw new Error('The email service returned an unreadable response. Please try again later.'); }
        if (!response.ok || !result || result.success !== 'true') {
          throw new Error((result && result.message) || 'Your message could not be sent. Please try again later.');
        }
        sentBox.textContent = 'Your message has been submitted. Thank you!';
        sentBox.classList.add('d-block');
        form.reset();
      } catch (error) {
        errorBox.textContent = error.message || 'Something went wrong. Please try again.';
        errorBox.classList.add('d-block');
      } finally {
        loading.classList.remove('d-block');
        if (button) button.disabled = false;
      }
    });
  });
})();
