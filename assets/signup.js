// The sign-up form (/signup/): a request for a demonstration or a new TreasuryPro subscription. GitHub Pages cannot store
// anything, so the form is posted to TreasuryPro itself (POST https://app.treasury.pro/api/signup), which keeps the
// request, emails the contact person a confirmation and tells the CAPIX team in Chatwoot. CAPIX then sets the
// organisation and its users up. See README.md, "Sign-up", and the app repository's docs/signup.md.
(() => {
  'use strict';

  // Served by `jekyll serve` (localhost), the form posts to TreasuryPro run locally (`dotnet run --launch-profile http`).
  const endpoint = location.hostname === 'localhost' ? 'http://localhost:5111/api/signup' : 'https://app.treasury.pro/api/signup';
  // Cloudflare Turnstile's site key (public). Empty: no Turnstile. The app checks the token only when its secret key is set.
  const turnstileSiteKey = '0x4AAAAAAHG09NVbML9sAkLP';

  const form = document.getElementById('signup-form');
  if (!form) return;
  const status = document.getElementById('signup-status');
  const submit = form.querySelector('button[type="submit"]');
  const userList = document.getElementById('signup-users');
  const template = document.getElementById('signup-user-template');
  const maxUsers = 50;

  // Users: one row to start; "Add another user" adds a row and each row's Remove takes it away.
  function renumber() {
    const rows = userList.querySelectorAll('.signup-user');
    rows.forEach((row, i) => {
      row.querySelector('.signup-user__number').textContent = 'User ' + (i + 1);
      row.querySelectorAll('input').forEach(input => {
        input.id = 'users-' + i + '-' + input.dataset.field;
        const label = row.querySelector('label[data-for="' + input.dataset.field + '"]');
        if (label) label.htmlFor = input.id;
      });
      row.querySelector('.signup-user__remove').hidden = rows.length === 1;
    });
    document.getElementById('signup-add-user').disabled = rows.length >= maxUsers;
  }
  function addUser(focus) {
    userList.appendChild(template.content.cloneNode(true));
    renumber();
    if (focus) userList.lastElementChild.querySelector('input').focus();
  }
  document.getElementById('signup-add-user').addEventListener('click', () => addUser(true));
  userList.addEventListener('click', e => {
    const remove = e.target.closest('.signup-user__remove');
    if (!remove) return;
    remove.closest('.signup-user').remove();
    renumber();
    userList.querySelector('input')?.focus();
  });
  addUser(false);

  // A user row needs both a name and an email address, or neither.
  userList.addEventListener('input', e => {
    const row = e.target.closest('.signup-user');
    if (!row) return;
    const name = row.querySelector('[data-field="name"]');
    const email = row.querySelector('[data-field="email"]');
    const any = name.value.trim() !== '' || email.value.trim() !== '';
    name.required = any;
    email.required = any;
  });

  // Turnstile, when a site key is set.
  let turnstileToken = '';
  let turnstileWidget = null;
  if (turnstileSiteKey) {
    const box = document.getElementById('signup-turnstile');
    box.hidden = false;
    window.tpTurnstileReady = () => { turnstileWidget = window.turnstile.render(box, {
      sitekey: turnstileSiteKey,
      action: 'signup', // the app accepts only tokens for this action (SignUpOptions.TurnstileAction)
      callback: token => { turnstileToken = token; },
      'expired-callback': () => { turnstileToken = ''; },
      'error-callback': () => { turnstileToken = ''; },
    }); };
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?onload=tpTurnstileReady&render=explicit';
    script.async = true;
    document.head.appendChild(script);
  }

  function showStatus(kind, message, details) {
    status.className = 'signup-status signup-status--' + kind;
    status.replaceChildren(document.createTextNode(message));
    if (details && details.length) {
      const list = document.createElement('ul');
      details.forEach(text => { const li = document.createElement('li'); li.textContent = text; list.appendChild(li); });
      status.appendChild(list);
    }
    status.hidden = false;
    status.focus();
  }

  function clearErrors() {
    form.querySelectorAll('[aria-invalid="true"]').forEach(el => el.removeAttribute('aria-invalid'));
    form.querySelectorAll('.signup-error').forEach(el => el.remove());
  }

  // The app names each problem's field (e.g. "email", "users[2].email"); the message goes beside that field.
  function fieldFor(name) {
    const user = /^users\[(\d+)\]\.(name|email)$/.exec(name);
    if (user) {
      const rows = [...userList.querySelectorAll('.signup-user')].filter(r =>
        r.querySelector('[data-field="name"]').value.trim() || r.querySelector('[data-field="email"]').value.trim());
      return rows[Number(user[1])]?.querySelector('[data-field="' + user[2] + '"]') || null;
    }
    return form.elements[name] instanceof RadioNodeList ? form.elements[name][0] : form.elements[name] || null;
  }

  function showErrors(errors) {
    const unplaced = [];
    let first = null;
    errors.forEach(error => {
      const field = fieldFor(error.field);
      if (!field) { unplaced.push(error.message); return; }
      field.setAttribute('aria-invalid', 'true');
      const note = document.createElement('p');
      note.className = 'signup-error';
      note.id = (field.id || field.name) + '-error';
      note.textContent = error.message;
      field.setAttribute('aria-describedby', note.id);
      (field.closest('.signup-field, .signup-check, .signup-choices') || field.parentElement).appendChild(note);
      first = first || field;
    });
    showStatus('error', 'Please check the form.', unplaced);
    if (first) first.focus();
  }

  function value(name) {
    const field = form.elements[name];
    return field ? String(field.value || '').trim() : '';
  }

  function collect() {
    return {
      form: {
        request: value('request'),
        organisation: value('organisation'),
        country: value('country'),
        signIn: value('signIn'),
        dynamics: value('dynamics'),
        firstName: value('firstName'),
        lastName: value('lastName'),
        jobTitle: value('jobTitle'),
        email: value('email'),
        phone: value('phone'),
        contactIsUser: form.elements.contactIsUser.checked,
        users: [...userList.querySelectorAll('.signup-user')].map(row => ({
          name: row.querySelector('[data-field="name"]').value.trim(),
          email: row.querySelector('[data-field="email"]').value.trim(),
          administrator: row.querySelector('[data-field="admin"]').checked,
        })).filter(u => u.name || u.email),
        message: value('message'),
        consent: form.elements.consent.checked,
      },
      website: value('website'),
      turnstileToken,
    };
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    status.hidden = true;
    clearErrors();
    if (!form.reportValidity()) return;
    if (turnstileSiteKey && !turnstileToken) {
      showStatus('error', 'Please wait for the check above the Send button to finish (or complete it), then send again.');
      return;
    }
    const body = collect();
    submit.disabled = true;
    submit.textContent = 'Sending...';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const answer = await response.json().catch(() => ({}));
      if (response.ok) {
        form.hidden = true;
        const who = body.form.firstName;
        showStatus('success', 'Thank you, ' + who + '. Your reference is ' + answer.reference + '. We have emailed a confirmation to '
          + body.form.email + ', and the CAPIX team will contact you '
          + (body.form.request === 'Demo' ? 'to arrange your demonstration.' : 'to set up ' + body.form.organisation + ' in TreasuryPro.'));
        document.getElementById('signup-title').scrollIntoView({ block: 'start' });
      } else if (response.status === 400 && Array.isArray(answer.errors)) {
        showErrors(answer.errors);
      } else if (response.status === 429) {
        showStatus('error', 'Too many sign-ups from your network. Please try again in a few minutes.');
      } else {
        throw new Error('The sign-up endpoint answered ' + response.status);
      }
    } catch (error) {
      console.error(error);
      showStatus('error', 'Sorry, your details could not be sent. Please try again in a minute, or contact CAPIX using the chat button at the bottom right.');
    } finally {
      submit.disabled = false;
      submit.textContent = 'Send';
      // A token is good once: after any attempt, get a fresh one before the next.
      if (turnstileWidget !== null && window.turnstile) { window.turnstile.reset(turnstileWidget); turnstileToken = ''; }
    }
  });
})();
