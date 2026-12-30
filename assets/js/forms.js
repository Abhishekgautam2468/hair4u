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
    return field.validationMessage;
  }
  function showError(field, message) {
    var box = field.closest('.field');
    if (!box) return;
    var note = box.querySelector(':scope > .error');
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
    area.querySelectorAll('input').forEach(function (field) {
      if (!field.name || field.disabled) return;
      /* A group of choices is checked once, on its first box */
      if (field.type === 'radio' || field.type === 'checkbox') { if (seen[field.name]) return; seen[field.name] = 1; }
      var message = errorFor(field);
      showError(field, message);
      if (message && !first) first = field;
    });
    if (first) {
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
      /* Google Sheet (Apps Script): plain text, because it can't answer the browser's extra check for JSON.
         It says "ok" only once the row is saved. */
      if (/^https:\/\/script\.google\.com\//.test(cfg.formEndpoint)) {
        return fetch(cfg.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(Object.assign({ Form: title }, data))
        }).then(function (res) { return res.text(); }).then(function (answer) {
          if (answer.trim() !== 'ok') throw new Error('The sheet did not save the enquiry');
          return 'sent';
        });
      }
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
      if (field.type === 'radio' || field.type === 'checkbox') field = form.querySelector('[name="' + field.name + '"][aria-invalid]') || field;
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

  /* At least one treatment is needed; writing in the Other box ticks Other */
  function treatments(form) {
    var boxes = Array.prototype.slice.call(form.querySelectorAll('[name=Treatment]'));
    var other = boxes[boxes.length - 1];
    var otherText = form.querySelector('[name="Other treatment"]');
    var needOne = function () {
      boxes[0].setCustomValidity(boxes.some(function (b) { return b.checked; }) ? '' : 'Choose at least one treatment.');
    };
    needOne();
    form.addEventListener('input', function (e) {
      if (e.target === otherText && otherText.value.trim() && !other.checked) {
        other.checked = true;
        needOne();
        showError(boxes[0], '');
      }
      if (e.target === other && !other.checked) otherText.value = '';
      needOne();
    });
    form.addEventListener('reset', function () { setTimeout(needOne); });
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
    /* The page's hair behind the photo, growing from the photo's bottom edge */
    var hairBackground = function (side) {
      var face = side.querySelector('.entry-face');
      var w = side.clientWidth, h = face.offsetTop + face.offsetHeight, out = '';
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
      svg.style.height = h + 'px';
      svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      svg.innerHTML = out;
    };
    var services = [['transplant', 'Hair transplant'], ['beard', 'Beard transplant'], ['prp', 'PRP'], ['gfc', 'GFC'], ['regrowth', 'Hair regrowth'], ['fall', 'Hair fall treatment']];
    var choices = ['Hair transplant', 'GFC', 'Beard transplant', 'Hair regrowth', 'PRP', 'Hair fall treatment'];
    var dialog = document.createElement('dialog');
    dialog.className = 'entry';
    dialog.setAttribute('aria-labelledby', 'entry-title');
    dialog.innerHTML =
      '<div class="entry-side"><svg class="tuft" aria-hidden="true"></svg>' +
        '<div class="entry-brand"><div class="entry-logo" aria-hidden="true">' + (logo ? logo.innerHTML : '') + '</div><p>Best experts in India</p></div>' +
        '<div class="entry-face"><img src="assets/img/popup/man.webp" width="336" height="441" alt=""><p>Healthy hair, happy you.</p></div>' +
        '<div class="entry-services"><h3>Our hair services</h3><ul>' + services.map(function (s) {
          return '<li><img src="assets/img/popup/' + s[0] + '.jpg" width="204" height="86" alt=""><span>' + s[1] + '</span></li>';
        }).join('') + '</ul></div>' +
        '<ul class="entry-perks"><li>' + (icons.shield || '') + 'Safe and comfortable</li><li>' + (icons.doctor || '') + 'Expert doctors</li><li>' + (icons.award || '') + 'Natural results</li></ul>' +
      '</div>' +
      '<form class="entry-form"><div class="entry-inner">' +
        '<div class="entry-head"><h2 id="entry-title" tabindex="-1" autofocus>Hair treatment enquiry</h2><p>Book your <strong>free</strong> consultation</p></div>' +
        '<div class="entry-pair"><div class="field"><label for="e-name">Your name</label>' +
          withIcon('user', '<input id="e-name" name="Name" placeholder="Your name *" autocomplete="name" required data-required="Enter your name.">') + '</div>' +
        '<div class="field"><label for="e-phone">Mobile number</label>' +
          withIcon('phone', '<input id="e-phone" name="Mobile" placeholder="Mobile number *" type="tel" inputmode="tel" autocomplete="tel-national" required data-required="Enter your mobile number.">') + '</div>' +
        '<div class="field"><label for="e-city">Your location</label>' +
          withIcon('pin', '<input id="e-city" name="Location" placeholder="Your location *" autocomplete="address-level2" required data-required="Enter your city or area.">') + '</div>' +
        '<div class="field"><label for="e-message">Your message (optional)</label>' +
          withIcon('talk', '<input id="e-message" name="Message" placeholder="Message (optional)">') + '</div></div>' +
        '<div class="field entry-treat" role="group" aria-labelledby="e-treat"><span class="group-label" id="e-treat">Choose your treatment *</span><div class="entry-choices">' +
          choices.map(function (c) { return '<label><input type="checkbox" name="Treatment" value="' + c + '"><span>' + c + '</span></label>'; }).join('') +
          '<div class="entry-other"><label><input type="checkbox" name="Treatment" value="Other"><span>Other</span></label>' +
          '<div class="field"><label for="e-other">Other hair treatment</label><input id="e-other" name="Other treatment" placeholder="Please specify"></div></div></div></div>' +
        '<div class="field check"><label><input type="checkbox" name="Consent" checked required data-required="Tick this so we can contact you."> <span>Hair4you Clinic may contact me and share these details with the doctor it books for me. See the <a href="privacy.html" target="_blank">Privacy Policy</a>.</span></label></div>' +
        '<div class="actions"><button class="button" type="submit">Submit enquiry' + (icons.next || '') + '</button></div>' +
        '<p class="form-status" role="status"></p>' +
      '</div></form>' +
      '<div class="entry-band"><p>Take the first step towards <strong>a confident you</strong></p><div class="entry-logo" aria-hidden="true">' + (logo ? logo.innerHTML : '') + '</div></div>' +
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

    treatments(dialog.querySelector('form'));
    wire(dialog.querySelector('form'), 'Hair treatment enquiry', function (result) {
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

  /* Not over the Privacy Policy and Terms, so they can be read first */
  if (cfg.entryForm !== 'off' && !document.body.hasAttribute('data-no-entry') && !entered() && !closed() && 'HTMLDialogElement' in window) openEntryForm();

  /* ---------- Contact form ---------- */
  var contact = document.getElementById('contact-form');
  if (contact) {
    treatments(contact);

    /* Phones: the top bar's Back and Call */
    var book = contact.closest('.book');
    book.querySelector('.book-back').addEventListener('click', function (e) {
      if (document.referrer.indexOf(location.origin + '/') === 0) {
        e.preventDefault();
        history.back();
      }
    });
    if (cfg.phone) {
      var call = document.createElement('a');
      call.href = 'tel:' + String(cfg.phone).replace(/[^\d+]/g, '');
      call.setAttribute('aria-label', 'Call us');
      call.innerHTML = icons.phone || 'Call';
      book.querySelector('.book-bar').appendChild(call);
    }
    var status = wire(contact, 'Hair treatment enquiry (contact page)', function (result) {
      status.className = 'form-status ' + (result === 'failed' ? 'is-bad' : 'is-good');
      status.textContent = {
        sent: 'Thank you. We have your details and will call you back.',
        whatsapp: 'WhatsApp has opened with your details. Press send there to finish.',
        preview: 'Preview mode: every field checks out, but this form isn’t connected yet, so nothing was sent.',
        failed: 'Your details didn’t reach us. Check your connection and press “Submit enquiry” again.'
      }[result];
      if (result === 'sent') contact.reset();
    });
  }
})();
