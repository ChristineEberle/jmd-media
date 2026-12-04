'use strict';
(() => {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('contact-status');
  const send = document.getElementById('contact-send');
  const fallback = document.getElementById('contact-fallback');
  if (!form || !status || !send || !fallback) return;
  let routing;
  fetch('/api/contact', {headers:{Accept:'application/json'}}).then(async response => {
    const data = await response.json();
    if (!response.ok || !data.available) throw new Error();
    routing = data;
    form.hidden = false; status.textContent = '';
  }).catch(() => { fallback.hidden = false; });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (send.disabled || !form.reportValidity()) return;
    send.disabled = true; send.textContent = 'Sending…'; status.textContent = '';
    const data = Object.fromEntries(new FormData(form));
    try {
      if (routing.transport === 'web3forms' && !data.website) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
          body:JSON.stringify({access_key:routing.accessKey,from_name:'JMD Media',name:data.name,email:data.email,subject:'JMD Media: '+data.subject.trim(),message:data.message})
        });
        const result = await response.json();
        if (!response.ok || result.success !== true) throw new Error('Your message could not be sent (service code '+response.status+'). Please use Instagram for now.');
      } else if (routing.transport !== 'web3forms') {
        const response = await fetch('/api/contact', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
        const result = await response.json();
        if (!response.ok || !result.ok) throw new Error(result.error || 'Your message could not be sent. Please try again later.');
      }
      status.textContent = 'Your message has been sent. Thank you for getting in touch.';
      form.reset();
    } catch(error) { status.textContent = error instanceof TypeError || error instanceof SyntaxError ? 'Sending could not be confirmed. Please wait before trying again, or use Instagram.' : error.message; }
    finally { send.disabled = false; send.textContent = 'Send message'; }
  });
})();
