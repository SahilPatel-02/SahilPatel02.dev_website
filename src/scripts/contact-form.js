// Sends the contact form to Web3Forms, which emails it to Sahil.
// The access key is public on purpose (Web3Forms keys only allow sending to your inbox).
const ACCESS_KEY = '34dbdeda-1832-461b-80dd-7ae6ed618241';
const FALLBACK_EMAIL = 'sahil02.jp@gmail.com';

document.querySelectorAll('[data-contact-form]').forEach((form) => {
  const status = form.querySelector('[data-form-status]');
  const button = form.querySelector('[type="submit"]');

  const say = (type, text) => {
    status.hidden = false;
    status.dataset.type = type;
    status.textContent = text;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Built-in browser validation (required fields, valid email).
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return; // a bot filled the hidden field

    const service = data.service ? form.elements.service.selectedOptions[0].text : '';
    const payload = {
      access_key: ACCESS_KEY,
      name: data.name.trim(),
      email: data.email.trim(),
      from_name: data.name.trim(),
      subject: service ? `Contact Form: ${service}` : 'Contact Form Submission',
      message: service ? `Service: ${service}\n\nMessage:\n${data.message.trim()}` : data.message.trim(),
    };

    const label = button.textContent;
    button.disabled = true;
    button.textContent = 'Sending...';
    status.hidden = true;

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.message);

      say('success', "Thank you for your message! I'll get back to you soon.");
      form.reset();
    } catch (err) {
      console.error('Form submission error:', err);
      say('error', `Sorry, there was an error sending your message. Please try again later or contact me directly at ${FALLBACK_EMAIL}`);
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
});
