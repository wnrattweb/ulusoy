(() => {
  const form = document.querySelector('#contact-email-form');
  const status = document.querySelector('#contact-email-status');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const name = fields.get('name').trim();
    const email = fields.get('email').trim();
    const phone = fields.get('phone').trim();
    const subject = fields.get('subject').trim() || 'Website enquiry';
    const message = fields.get('comment').trim();
    const body = [`Name: ${name}`, `Email: ${email}`];
    if (phone) body.push(`Phone: ${phone}`);
    body.push('', message);

    status.hidden = false;
    window.location.href = form.getAttribute('action')
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(body.join('\r\n'));
  });
})();
