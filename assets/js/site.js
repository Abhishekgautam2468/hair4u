(function () {
  'use strict';
  var cfg = window.HAIR4YOU || {};
  var icons = window.HAIR4YOU_ICONS || {};
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* WhatsApp chat, with the consultation message already typed */
  var chat = cfg.whatsapp && 'https://wa.me/' + String(cfg.whatsapp).replace(/\D/g, '') + (cfg.whatsappMessage ? '?text=' + encodeURIComponent(cfg.whatsappMessage) : '');

  /* WhatsApp button in the bottom right corner. The CSS hides it while the entry pop-up is open
     (is-gated) and while the contact form is on screen (form-on-screen). */
  if (chat) {
    var chatButton = document.createElement('a');
    chatButton.className = 'chat-button';
    chatButton.href = chat;
    chatButton.target = '_blank';
    chatButton.rel = 'noopener';
    chatButton.setAttribute('aria-label', 'Chat on WhatsApp');
    chatButton.innerHTML = icons.whatsapp || 'WhatsApp';
    document.body.appendChild(chatButton);
    document.documentElement.classList.add('has-chat');
    var bookingForm = document.getElementById('contact-form');
    if (bookingForm && 'IntersectionObserver' in window) {
      document.documentElement.classList.add('form-on-screen'); /* the page opens on the form */
      new IntersectionObserver(function (entries) {
        document.documentElement.classList.toggle('form-on-screen', entries[entries.length - 1].isIntersecting);
      }, { rootMargin: '-80px 0px 0px' }).observe(bookingForm);
    }
  }

  /* Phones: a call button on the right of the header */
  var headWrap = document.querySelector('.site-header .wrap');
  if (headWrap && cfg.phone) {
    var call = document.createElement('a');
    call.className = 'head-call';
    call.href = 'tel:' + String(cfg.phone).replace(/[^\d+]/g, '');
    call.innerHTML = (icons.phone || '') + 'Call us';
    headWrap.appendChild(call);
  }

  /* Phone tab bar: the marker slides over from the tab of the page you came from */
  var tabs = document.querySelector('.tab-bar');
  if (tabs) {
    var tabAt = tabs.style.getPropertyValue('--at').trim();
    try {
      var cameFrom = sessionStorage.getItem('hair4you-tab');
      if (tabAt && cameFrom && cameFrom !== tabAt && !calm) {
        tabs.style.setProperty('--at', cameFrom);
        tabs.classList.toggle('at-book', cameFrom === '2');
        tabs.getBoundingClientRect(); /* draw the old place first, then move */
        tabs.classList.add('is-sliding');
        tabs.style.setProperty('--at', tabAt);
        tabs.classList.toggle('at-book', tabAt === '2');
      } else {
        tabs.classList.toggle('at-book', tabAt === '2');
      }
      sessionStorage.setItem('hair4you-tab', tabAt);
      /* Back and forward restore a page as it was, so note it again */
      window.addEventListener('pageshow', function () { sessionStorage.setItem('hair4you-tab', tabAt); });
    } catch (e) { tabs.classList.toggle('at-book', tabAt === '2'); }

    /* Scrolling down tucks the bar away; scrolling up, or reaching the top or the end, brings it back */
    var root = document.documentElement;
    var turnedAt = window.scrollY, lastY = turnedAt, goingDown = false;
    window.addEventListener('scroll', function () {
      var end = root.scrollHeight - window.innerHeight;
      var y = Math.max(0, Math.min(window.scrollY, end)); /* ignore the iPhone bounce */
      if (y === lastY) return;
      if ((y > lastY) !== goingDown) { goingDown = y > lastY; turnedAt = lastY; }
      lastY = y;
      if (y < 80 || y > end - 40) root.classList.remove('bar-away');
      else if (Math.abs(y - turnedAt) > (goingDown ? 24 : 12)) root.classList.toggle('bar-away', goingDown);
    }, { passive: true });
  }

  /* Contact details from config.js; empty ones keep their placeholder text */
  document.querySelectorAll('[data-detail]').forEach(function (el) {
    var key = el.getAttribute('data-detail');
    var value = cfg[key];
    if (!value) return;
    var href = {
      phone: 'tel:' + String(value).replace(/[^\d+]/g, ''),
      whatsapp: chat,
      email: 'mailto:' + value,
      address: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Hair4you Clinic, ' + value)
    }[key];
    el.classList.remove('tbc');
    el.textContent = '';
    var text = key === 'whatsapp' ? 'Chat on WhatsApp' : value;
    if (href) {
      var a = document.createElement('a');
      a.href = href;
      if (key === 'whatsapp' || key === 'address') { a.target = '_blank'; a.rel = 'noopener'; }
      a.textContent = text;
      el.appendChild(a);
    } else {
      el.textContent = text;
    }
  });

  /* Patient stories: in a new order on each visit, sliding sideways */
  var stories = (window.HAIR4YOU_STORIES || []).slice();
  var storyList = document.getElementById('stories');
  if (storyList && stories.length) {
    for (var i = stories.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var keep = stories[i]; stories[i] = stories[j]; stories[j] = keep;
    }
    stories.forEach(function (s) {
      var card = document.createElement('li');
      card.className = 'voice';
      card.innerHTML = (icons[s.icon] || icons.quote || '') + '<h3></h3><p></p><p class="by"><strong></strong><span></span></p>';
      card.querySelector('h3').textContent = s.title;
      card.querySelector('p').textContent = s.text;
      card.querySelector('strong').textContent = s.name || s.treatment;
      card.querySelector('.by span').textContent = s.city;
      storyList.appendChild(card);
    });
    var move = document.querySelector('.voices-move');
    var arrows = move.children;
    var step = function () { return storyList.children[1].offsetLeft - storyList.children[0].offsetLeft; };
    var slide = function (way) {
      var many = Math.max(1, Math.floor(storyList.clientWidth / step()));
      storyList.scrollBy({ left: way * many * step(), behavior: calm ? 'auto' : 'smooth' });
    };
    var ends = function () {
      arrows[0].disabled = storyList.scrollLeft < 8;
      arrows[1].disabled = storyList.scrollLeft > storyList.scrollWidth - storyList.clientWidth - 8;
    };
    move.hidden = stories.length < 2;
    arrows[0].addEventListener('click', function () { slide(-1); });
    arrows[1].addEventListener('click', function () { slide(1); });
    storyList.addEventListener('scroll', ends, { passive: true });
    window.addEventListener('resize', ends);
    ends();
  }

  /* Social links: icons without a link in config.js stay marked as missing */
  document.querySelectorAll('[data-social]').forEach(function (a) {
    var key = a.getAttribute('data-social');
    var link = key === 'whatsapp' ? chat : cfg[key];
    if (!link) return;
    a.href = link;
    a.target = '_blank';
    a.rel = 'noopener';
    a.classList.remove('is-missing');
    a.setAttribute('aria-label', a.getAttribute('aria-label').split(',')[0]);
  });

  /* Hero: hair growing along a scalp line, sparse on the left and full on the right */
  var field = document.querySelector('.strands');
  if (field) {
    var NS = 'http://www.w3.org/2000/svg';
    var lastWidth = 0;
    var hairs = [];
    var draw = function () {
      var w = field.clientWidth, h = field.clientHeight;
      if (!w || w === lastWidth) return;
      lastWidth = w;
      hairs = [];
      var seed = 7;
      var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      var skin = function (x) { var t = x / w; return h * (0.86 - 0.16 * Math.sin(t * Math.PI * 0.62)); };
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      svg.setAttribute('preserveAspectRatio', 'none'); /* always reaches both edges, even if fonts change the height */
      var pts = '';
      for (var i = 0; i <= 40; i++) pts += (i ? 'L' : 'M') + (w * i / 40).toFixed(1) + ' ' + skin(w * i / 40).toFixed(1);
      var scalp = document.createElementNS(NS, 'path');
      scalp.setAttribute('d', pts + 'L' + w + ' ' + h + 'L0 ' + h + 'Z');
      scalp.setAttribute('class', 'scalp');
      svg.appendChild(scalp);
      var x = w * 0.03;
      while (x < w + 30) {
        var t = Math.min(1, x / w);
        var full = Math.pow(t, 1.5);
        var len = h * (0.1 + 0.52 * full) * (0.8 + rnd() * 0.35);
        var lean = len * (0.34 + rnd() * 0.16);
        var r = 1.6 + 1.7 * full;
        var g = document.createElementNS(NS, 'g');
        var place = 'translate(' + x.toFixed(1) + ' ' + (skin(x) + r * 3).toFixed(1) + ')';
        g.setAttribute('transform', place);
        hairs.push({ g: g, place: place, x: x + lean * 0.4, y: skin(x) - len * 0.5, reach: 60 + len * 0.45, a: 0, v: 0 });
        var p = document.createElementNS(NS, 'path');
        /* A bulb below the skin that tapers to a point, like the strand in the logo */
        p.setAttribute('d',
          'M0 ' + (r * 1.9).toFixed(1) +
          'C' + (-r * 1.7).toFixed(1) + ' ' + (r * 1.9).toFixed(1) + ' ' + (-r * 1.5).toFixed(1) + ' ' + (-r).toFixed(1) + ' ' + (-r * 0.55).toFixed(1) + ' ' + (-r * 2.4).toFixed(1) +
          'C' + (-r * 0.2).toFixed(1) + ' ' + (-len * 0.5).toFixed(1) + ' ' + (lean * 0.35).toFixed(1) + ' ' + (-len * 0.82).toFixed(1) + ' ' + lean.toFixed(1) + ' ' + (-len).toFixed(1) +
          'C' + (lean * 0.41).toFixed(1) + ' ' + (-len * 0.78).toFixed(1) + ' ' + (r * 1.3).toFixed(1) + ' ' + (-len * 0.45).toFixed(1) + ' ' + (r * 0.8).toFixed(1) + ' ' + (-r * 2.4).toFixed(1) +
          'C' + (r * 1.7).toFixed(1) + ' ' + (-r).toFixed(1) + ' ' + (r * 1.7).toFixed(1) + ' ' + (r * 1.9).toFixed(1) + ' 0 ' + (r * 1.9).toFixed(1) + 'Z');
        p.setAttribute('class', 'strand');
        p.style.transitionDelay = Math.round(t * 1100 + rnd() * 160) + 'ms';
        g.appendChild(p);
        svg.appendChild(g);
        x += (w < 700 ? 30 * (1 - 0.66 * Math.pow(t, 0.8)) : 58 * (1 - 0.8 * Math.pow(t, 0.8))) * (0.75 + rnd() * 0.5);
      }
      field.replaceChildren(svg);
    };
    draw();
    window.addEventListener('resize', draw);

    var hero = field.closest('.hero, .intro');
    var grow = function () {
      field.getBoundingClientRect(); /* settle the starting state so the growth animates */
      hero.classList.add('is-ready');
      hero.classList.remove('is-waiting');
      field.classList.add('is-grown');
    };
    hero.classList.add('is-waiting');
    /* If the entry form is showing, the hair grows once it closes */
    if (document.querySelector('dialog[open]')) document.addEventListener('h4y:entered', grow);
    else grow();

    /* Moving a pointer or finger through the hair combs it; each hair springs back */
    if (!calm) {
      var px = null, py = 0, push = 0, running = false;
      var tick = function () {
        var busy = false;
        hairs.forEach(function (s) {
          var force = 0;
          if (px !== null) {
            var d = Math.hypot(px - s.x, (py - s.y) * 0.7);
            if (d < s.reach) force = push * (1 - d / s.reach);
          }
          s.v = (s.v + force - s.a * 0.06) * 0.88;
          s.a = Math.max(-26, Math.min(26, s.a + s.v));
          if (Math.abs(s.a) > 0.05 || Math.abs(s.v) > 0.05) busy = true;
          else s.a = s.v = 0;
          s.g.setAttribute('transform', s.place + (s.a ? ' rotate(' + s.a.toFixed(2) + ')' : ''));
        });
        push *= 0.8;
        if (busy) requestAnimationFrame(tick); else running = false;
      };
      hero.addEventListener('pointermove', function (e) {
        var box = field.getBoundingClientRect();
        var x = e.clientX - box.left;
        if (px !== null) push = Math.max(-3.2, Math.min(3.2, push + (x - px) * 0.09));
        px = x;
        py = e.clientY - box.top;
        if (!running) { running = true; requestAnimationFrame(tick); }
      });
      hero.addEventListener('pointerleave', function () { px = null; });
    }
  }

  var slideTo = function (stage, v) {
    stage.style.setProperty('--at', v + '%');
    stage.classList.toggle('is-all-after', v < 38);
    stage.classList.toggle('is-all-before', v > 66);
  };

  /* Before and after: drag, tap or use the arrow keys */
  document.querySelectorAll('.compare-stage').forEach(function (stage) {
    var range = stage.querySelector('input');
    var set = function (v) { slideTo(stage, Number(v)); };
    range.addEventListener('input', function () { set(range.value); });
    /* Follow a finger directly, so sideways drags feel immediate */
    var drag = function (e) {
      var box = stage.getBoundingClientRect();
      range.value = Math.max(0, Math.min(100, (e.clientX - box.left) / box.width * 100));
      set(range.value);
    };
    range.addEventListener('pointerdown', function (e) { drag(e); range.addEventListener('pointermove', drag); });
    ['pointerup', 'pointercancel'].forEach(function (n) { range.addEventListener(n, function () { range.removeEventListener('pointermove', drag); }); });
  });

  /* Concern finder: on wide screens one answer always stays open beside its picture */
  document.querySelectorAll('.finder summary').forEach(function (s) {
    s.addEventListener('click', function (e) {
      if (s.parentNode.open && window.matchMedia('(min-width: 45.01rem)').matches) e.preventDefault();
    });
  });

  /* Treatment diagrams open full size */
  document.querySelectorAll('.treatment > img').forEach(function (img) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'enlarge';
    img.replaceWith(button);
    button.appendChild(img);
    var label = document.createElement('span');
    label.innerHTML = (icons.zoom || '') + 'View larger';
    button.appendChild(label);
    button.addEventListener('click', function () {
      var viewer = document.createElement('dialog');
      viewer.className = 'viewer';
      viewer.setAttribute('aria-label', img.alt);
      var close = document.createElement('button');
      close.type = 'button';
      close.className = 'button';
      close.innerHTML = (icons.close || '') + 'Close';
      var big = document.createElement('img');
      big.src = img.src;
      big.alt = img.alt;
      viewer.append(close, big);
      close.addEventListener('click', function () { viewer.close(); });
      viewer.addEventListener('click', function (e) { if (e.target === viewer) viewer.close(); });
      viewer.addEventListener('close', function () { viewer.remove(); button.focus(); });
      document.body.appendChild(viewer);
      viewer.showModal();
    });
  });

  if (!('IntersectionObserver' in window)) return;

  if (calm) return;

  /* Play once on arrival. Only things below the fold are held back. */
  var play = function (el) {
    el.classList.remove('will-play');
    if (el.classList.contains('compare-stage')) {
      var range = el.querySelector('input'), from = performance.now();
      var sweep = function (now) {
        var t = Math.min(1, (now - from) / 1300);
        if (Number(range.value) !== 50) return; /* the visitor has taken over */
        slideTo(el, 50 + Math.sin(t * Math.PI * 2) * 28 * (1 - t * 0.3));
        if (t < 1) requestAnimationFrame(sweep); else slideTo(el, 50);
      };
      requestAnimationFrame(sweep);
    }
    if (el.dataset.count) {
      var end = Number(el.dataset.count), final = el.textContent, start = performance.now();
      var digits = (el.dataset.count.split('.')[1] || '').length;
      var count = function (now) {
        var t = Math.min(1, (now - start) / 1400), v = end * (1 - Math.pow(1 - t, 4));
        el.textContent = t < 1 ? v.toLocaleString('en-IN', { minimumFractionDigits: digits, maximumFractionDigits: digits }) : final;
        if (t < 1) requestAnimationFrame(count);
      };
      requestAnimationFrame(count);
    }
  };
  var watch = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      watch.unobserve(entry.target);
      play(entry.target);
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.unveil, .steps, .desk, .compare-stage, [data-count]').forEach(function (el) {
    if (el.getBoundingClientRect().top > window.innerHeight * 0.9) el.classList.add('will-play');
    watch.observe(el);
  });
})();
