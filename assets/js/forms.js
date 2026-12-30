(function () {
  'use strict';
  var cfg = window.HAIR4YOU || {};
  var icons = window.HAIR4YOU_ICONS || {};
  function withIcon(name, field) { return '<div class="has-icon">' + (icons[name] || '') + field + '</div>'; }
  var ENTERED = 'hair4you-entered';

  /* ---------- Validation ---------- */
  function errorFor(field) {
    if (field.type === 'tel' && field.value) {
      var digits = field.value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
      if (!/^[6-9]\d{9}$/.test(digits)) return 'Enter a 10-digit Indian mobile number.';
    }
    if (field.validity.valid) return '';
    if (field.validity.valueMissing) return field.getAttribute('data-required') || 'Fill in this field.';
    if (field.type === 'email') return 'Enter an email address like name@example.com.';
    if (field.type === 'number') return 'Enter an age between ' + field.min + ' and ' + field.max + '.';
    if (field.type === 'date') return 'Choose a date from tomorrow onwards.';
    return field.validationMessage;
  }
  function showError(field, message) {
    var box = field.closest('.field');
    if (!box) return;
    var note = box.querySelector('.error');
    if (!note) {
      note = document.createElement('p');
      note.className = 'error';
      note.id = 'err-' + (field.id || field.name);
      box.appendChild(note);
    }
    note.textContent = message;
    note.hidden = !message;
    if (message) {
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', note.id);
    } else {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    }
  }
  function validate(area) {
    var first = null, seen = {};
    area.querySelectorAll('input, select, textarea').forEach(function (field) {
      if (!field.name || field.disabled) return;
      if (field.type === 'radio') { if (seen[field.name]) return; seen[field.name] = 1; }
      var message = errorFor(field);
      showError(field, message);
      if (message && !first) first = field;
    });
    if (first) {
      area.dispatchEvent(new CustomEvent('h4y:invalid', { bubbles: true, detail: first }));
      first.focus();
    }
    return !first;
  }

  /* ---------- Sending ---------- */
  function collect(form) {
    var data = {};
    new FormData(form).forEach(function (value, name) {
      value = String(value).trim();
      if (!value || name === 'Consent') return;
      data[name] = data[name] ? data[name] + ', ' + value : value;
    });
    return data;
  }
  /* Resolves to 'sent', 'whatsapp' or 'preview'. Rejects if the form service fails. */
  function send(title, data) {
    if (cfg.formEndpoint) {
      return fetch(cfg.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.assign({ Form: title }, data))
      }).then(function (res) {
        if (!res.ok) throw new Error('Form service answered ' + res.status);
        return 'sent';
      });
    }
    var number = String(cfg.whatsapp || '').replace(/\D/g, '');
    if (number) {
      var lines = [title].concat(Object.keys(data).map(function (k) { return k + ': ' + data[k]; }));
      window.open('https://wa.me/' + number + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
      return Promise.resolve('whatsapp');
    }
    return Promise.resolve('preview');
  }

  function wire(form, title, done) {
    form.noValidate = true;
    var status = form.querySelector('.form-status');
    var button = form.querySelector('[type=submit]');
    form.addEventListener('input', function (e) {
      var field = e.target;
      if (field.type === 'radio') field = form.querySelector('[name="' + field.name + '"][aria-invalid]') || field;
      if (field.getAttribute('aria-invalid')) showError(field, errorFor(field));
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = '';
      if (!validate(form)) return;
      button.disabled = true;
      send(title, collect(form)).then(done, function () {
        done('failed');
      }).then(function () { button.disabled = false; });
    });
    return status;
  }

  /* ---------- Entry enquiry form ---------- */
  function entered() { try { return localStorage.getItem(ENTERED) === '1'; } catch (e) { return false; } }
  /* Closed with the cross: stay away for this visit only */
  function closed() { try { return sessionStorage.getItem(ENTERED) === 'closed'; } catch (e) { return false; } }
  function rememberClosed() { try { sessionStorage.setItem(ENTERED, 'closed'); } catch (e) { /* private browsing */ } }
  function remember() { try { localStorage.setItem(ENTERED, '1'); } catch (e) { /* private browsing */ } }

  function openEntryForm() {
    var closable = cfg.entryForm !== 'required';
    var logo = document.querySelector('.site-header .logo');
    /* The page's hair as a background for the panel, drawn to its exact size */
    var hairBackground = function (side) {
      var w = side.clientWidth, h = side.clientHeight, out = '';
      if (!w || !h) return;
      var seed = 11;
      var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      var f = function (v) { return v.toFixed(1); };
      for (var x = w * 0.03; x < w + 14; x += Math.max(9, w * 0.075 * (1 - 0.72 * Math.pow(Math.min(1, x / w), 0.8))) * (0.75 + rnd() * 0.5)) {
        var k = Math.min(1, x / w);
        var full = Math.pow(k, 1.25);
        var len = h * (0.16 + 0.66 * full) * (0.82 + rnd() * 0.3);
        var lean = Math.min(len * (0.34 + rnd() * 0.16), w * 0.34);
        var r = 1.5 + 1.6 * full;
        out += '<g transform="translate(' + f(x) + ' ' + f(h - 14) + ')"><path style="animation-delay:' + Math.round(200 + k * 700) + 'ms" d="M0 ' + f(r * 2) +
          'C' + f(-r * 1.8) + ' ' + f(r * 2) + ' ' + f(-r * 1.6) + ' ' + f(-r) + ' ' + f(-r * 0.6) + ' ' + f(-r * 2.5) +
          'C' + f(-r * 0.2) + ' ' + f(-len * 0.5) + ' ' + f(lean * 0.35) + ' ' + f(-len * 0.82) + ' ' + f(lean) + ' ' + f(-len) +
          'C' + f(lean * 0.42) + ' ' + f(-len * 0.78) + ' ' + f(r * 1.3) + ' ' + f(-len * 0.45) + ' ' + f(r * 0.8) + ' ' + f(-r * 2.5) +
          'C' + f(r * 1.8) + ' ' + f(-r) + ' ' + f(r * 1.8) + ' ' + f(r * 2) + ' 0 ' + f(r * 2) + 'Z"/></g>';
      }
      var svg = side.querySelector('.tuft');
      svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      svg.innerHTML = out;
    };
    var dialog = document.createElement('dialog');
    dialog.className = 'entry';
    dialog.setAttribute('aria-labelledby', 'entry-title');
    dialog.innerHTML =
      '<div class="entry-side"><svg class="tuft" aria-hidden="true"></svg>' +
        '<div class="entry-logo" aria-hidden="true">' + (logo ? logo.innerHTML : '') + '</div>' +
        '<h2 id="entry-title">Let’s start with your hair</h2>' +
        '<p>We’ll book a free consultation in your nearest city.</p>' +
        '<ul class="entry-perks"><li>' + (icons.gift || '') + 'Free first consultation</li><li>' + (icons.pin || '') + 'Doctors in major Indian cities</li><li>' + (icons.lock || '') + 'Your details stay private</li></ul>' +
      '</div>' +
      '<form class="entry-form"><div class="entry-inner">' +
        '<div class="entry-who"><div class="field"><label for="e-name">Full name</label>' +
          withIcon('user', '<input id="e-name" name="Name" placeholder="Your full name" autocomplete="name" required data-required="Enter your name.">') + '</div>' +
        '<div class="field"><label for="e-phone">Mobile number</label>' +
          '<div class="phone"><span aria-hidden="true">+91</span><input id="e-phone" name="Mobile" placeholder="10-digit number" type="tel" inputmode="tel" autocomplete="tel-national" required data-required="Enter your mobile number."></div></div></div>' +
        '<div class="entry-pair">' +
          '<div class="field"><label for="e-city">City</label>' +
            withIcon('pin', '<input id="e-city" name="City" placeholder="Your city" autocomplete="address-level2" required data-required="Enter your city.">') + '</div>' +
          '<div class="field"><label for="e-concern">Your concern</label>' +
            withIcon('scan', '<select id="e-concern" name="Concern" required data-required="Choose your concern."><option value="">Choose one</option>' +
            ['Hair fall', 'Thinning', 'Hair transplant', 'PRP or GFC', 'Beard or eyebrows', 'Not sure yet'].map(function (c) {
              return '<option>' + c + '</option>';
            }).join('') + '</select>') + '</div></div>' +
        '<div class="field check"><label><input type="checkbox" name="Consent" checked required data-required="Tick this so we can contact you."> <span>Hair4you Clinic may contact me about this.</span></label></div>' +
        '<div class="actions"><button class="button" type="submit">Enter website</button>' +
        '</div>' +
        '<p class="form-status" role="status"></p>' +
      '</div></form>' +
      (closable ? '<button class="entry-close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' : '');
    document.body.appendChild(dialog);

    function enter(filledIn) {
      if (dialog.classList.contains('is-leaving')) return;
      if (filledIn) remember(); else rememberClosed();
      dialog.classList.add('is-leaving');
      document.documentElement.classList.remove('is-gated');
      setTimeout(function () { document.dispatchEvent(new CustomEvent('h4y:entered')); }, 250);
      setTimeout(function () { dialog.close(); dialog.remove(); }, 600);
    }
    function toast(message) {
      var note = document.createElement('p');
      note.className = 'toast';
      note.setAttribute('role', 'status');
      document.body.appendChild(note);
      note.textContent = message;
      setTimeout(function () { note.remove(); }, 9000);
    }

    dialog.addEventListener('cancel', function (e) { e.preventDefault(); if (closable) enter(false); });
    dialog.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !closable) e.preventDefault(); });
    var cross = dialog.querySelector('.entry-close');
    if (cross) cross.addEventListener('click', function () { enter(false); });

    wire(dialog.querySelector('form'), 'Website enquiry', function (result) {
      enter(true);
      toast({
        sent: 'Thank you. We have your details and will call you back.',
        whatsapp: 'WhatsApp has opened with your details. Press send there to finish.',
        preview: 'Preview mode: this form isn’t connected yet, so nothing was sent.',
        failed: 'Your details didn’t reach us. Please try the form on the contact page.'
      }[result]);
    });
    document.documentElement.classList.add('is-gated');
    dialog.showModal();
    var side = dialog.querySelector('.entry-side');
    hairBackground(side);
    if ('ResizeObserver' in window) new ResizeObserver(function () { hairBackground(side); }).observe(side);
  }

  if (cfg.entryForm !== 'off' && !entered() && !closed() && 'HTMLDialogElement' in window) openEntryForm();

  /* ---------- Contact form ---------- */
  var contact = document.getElementById('contact-form');
  if (contact) {
    var date = contact.querySelector('[type=date]');
    var d = new Date();
    d.setDate(d.getDate() + 1);
    date.min = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

    /* One part at a time. Without JavaScript the whole form shows on one page. */
    var steps = Array.prototype.slice.call(contact.querySelectorAll('fieldset'));
    var last = contact.querySelector('.last-step');
    var at = 0;
    var bar = document.createElement('ol');
    bar.className = 'progress';
    steps.forEach(function (step, i) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      var legend = step.querySelector('legend');
      b.innerHTML = (icons[legend.getAttribute('data-icon')] || '') + '<span>' + legend.textContent + '</span>';
      b.addEventListener('click', function () { go(i, true); });
      li.appendChild(b);
      bar.appendChild(li);
    });
    contact.prepend(bar);
    var moves = document.createElement('div');
    moves.className = 'step-actions';
    moves.innerHTML = '<button class="button quiet" type="button">' + (icons.back || '') + 'Back</button><button class="button" type="button">Continue' + (icons.next || '') + '</button>';
    steps[steps.length - 1].after(moves);
    var back = moves.firstChild, next = moves.lastChild;
    var go = function (i, focus) {
      contact.classList.toggle('is-back', i < at);
      at = i;
      steps.forEach(function (step, n) { step.hidden = n !== i; });
      Array.prototype.forEach.call(bar.children, function (li, n) {
        li.className = n < i ? 'is-done' : '';
        li.firstChild.disabled = n > i;
        if (n === i) li.firstChild.setAttribute('aria-current', 'step'); else li.firstChild.removeAttribute('aria-current');
      });
      var end = i === steps.length - 1;
      back.hidden = i === 0;
      next.hidden = end;
      moves.hidden = i === 0 && end;
      last.hidden = !end;
      if (!focus) return;
      var legend = steps[i].querySelector('legend');
      legend.tabIndex = -1;
      legend.focus({ preventScroll: true });
      if (contact.getBoundingClientRect().top < 0) contact.scrollIntoView();
    };
    back.addEventListener('click', function () { go(at - 1, true); });
    next.addEventListener('click', function () { if (validate(steps[at])) go(at + 1, true); });
    contact.addEventListener('h4y:invalid', function (e) {
      var i = steps.findIndex(function (step) { return step.contains(e.detail); });
      if (i > -1 && i !== at) go(i);
    });
    /* Pressing Enter part-way through means "Continue", not "send" */
    contact.addEventListener('submit', function (e) {
      if (at === steps.length - 1) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      next.click();
    });
    contact.classList.add('is-stepped');
    go(0);

    var status = wire(contact, 'Consultation request', function (result) {
      status.className = 'form-status ' + (result === 'failed' ? 'is-bad' : 'is-good');
      status.textContent = {
        sent: 'Request sent. We’ll contact you to confirm a time.',
        whatsapp: 'WhatsApp has opened with your request. Press send there to finish.',
        preview: 'Preview mode: every field checks out, but this form isn’t connected yet, so nothing was sent.',
        failed: 'Your request wasn’t sent. Check your connection and press “Request consultation” again.'
      }[result];
      if (result === 'sent') contact.reset();
    });
  }
})();
