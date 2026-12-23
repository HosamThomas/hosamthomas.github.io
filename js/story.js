/* صفحة الحكاية: الرسم والتفاعل. بدون ES modules. */
(function () {
  var C = window.Core, E = C.esc;
  var main = document.getElementById('story');
  var timers = [];
  var observers = [];
  var sectionEls = [];

  function clearAll() {
    timers.forEach(clearTimeout); timers = [];
    observers.forEach(function (o) { o.disconnect(); }); observers = [];
  }
  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function charStyle(sc) { return '--char:' + (sc.charSize || 220) + 'px'; }

  /* ---------- قوالب ---------- */
  function lineHTML(l, i, tw) {
    var txt = E(l.text);
    var inner = tw ? '<span class="t-on"></span><span class="t-off">' + txt + '</span>' : txt;
    var fld = 'lines.' + i + '.text';
    if (l.who === 'other') {
      return '<div class="ln other" data-full="' + txt + '"><span class="who">' + E(l.name || '') + '</span><q data-field="' + fld + '">' + inner + '</q></div>';
    }
    if (l.who === 'me') {
      return '<div class="ln me" data-full="' + txt + '"><div class="bubble" data-field="' + fld + '">' + inner + '</div></div>';
    }
    return '<p class="ln narr" data-full="' + txt + '" data-field="' + fld + '">' + inner + '</p>';
  }
  function baseKey(sc) { return sc.image ? 'img:' + sc.image : (sc.pose || ''); }
  function flipOf(sc, l) { return l && l.flip === 'yes' ? true : l && l.flip === 'no' ? false : !!(sc && sc.flip); }
  function lineKey(l) { return l.image ? 'img:' + l.image : (l.pose || ''); }
  function stageKey(sc, name, def) { return sc.image ? 'img:' + sc.image : (sc[name] || def); }
  function extraKeys(sc) {
    var k = [];
    (sc.lines || []).forEach(function (l) { var x = lineKey(l); if (x) k.push(x); });
    ['poseTalk', 'poseQuestion', 'poseButtons', 'poseTea'].forEach(function (n) { if (sc[n]) k.push(sc[n]); });
    if (sc.choice && sc.choice.on) ['yes', 'no'].forEach(function (n) { var x = lineKey(sc.choice[n] || {}); if (x) k.push(x); });
    return k;
  }
  function avatarCol(sc) {
    if (!baseKey(sc) || sc.side === 'none') return '';
    return '<div class="char" data-field="image">' + C.avatarHTML(baseKey(sc), sc.charSize, extraKeys(sc), sc.flip) + '</div>';
  }
  function cols(sc, body) {
    var av = avatarCol(sc);
    if (!av) return '<div class="wrap narrow">' + body + '</div>';
    var left = sc.side === 'left';
    return '<div class="wrap cols ' + (left ? 'av-left' : 'av-right') + '">' + (left ? '<div class="body">' + body + '</div>' + av : av + '<div class="body">' + body + '</div>') + '</div>';
  }
  function title(sc, cls) {
    return sc.title ? '<h2 class="' + (cls || 'h') + ' rv" data-field="title">' + E(sc.title) + '</h2>' : '';
  }
  function skipBtn() {
    return '<button type="button" class="skip" hidden>' + E(C.data.ui.skipTyping) + '</button>';
  }

  var T = {};
  T.welcome = function (sc) {
    var done = !C.preview && C.store.get('done') === '1';
    var R = C.data.returning;
    var cur = (C.data.greetings || [])[0] || '';
    var greeting = cur;
    if (C.data.greetings && C.data.greetings.length) {
      var last = parseInt(C.session.get('lastGreet'), 10);
      var idxs = C.data.greetings.map(function (g, i) { return i; }).filter(function (i) { return C.data.greetings.length < 2 || i !== last; });
      var pick = idxs[Math.floor(Math.random() * idxs.length)];
      greeting = C.data.greetings[pick];
      C.session.set('lastGreet', String(pick));
    }
    var firstLine, buttons;
    if (done && R.messages && R.messages.length) {
      firstLine = R.messages[Math.floor(Math.random() * R.messages.length)];
      buttons = '<a class="btn primary" href="' + C.href('contact.html') + '">' + E(R.btnContact) + '</a><button class="btn ghost" type="button" id="replay">' + E(R.btnReplay) + '</button>';
    } else {
      firstLine = greeting;
      buttons = '<button class="btn primary" type="button" id="w-story" data-field="btnStory">' + E(sc.btnStory) + '</button><a class="btn ghost" href="' + C.href('contact.html') + '" data-field="btnContact">' + E(sc.btnContact) + '</a>';
    }
    return '<div class="wrap cols av-right welcome-grid">' +
      '<div class="char enter" data-field="image">' + C.avatarHTML(baseKey(sc) || 'greeting', sc.charSize, extraKeys(sc), sc.flip) + '</div>' +
      '<div class="body"><div class="bubble big" id="w-bubble" data-field="' + (done ? 'x' : 'question') + '" data-first="' + E(firstLine) + '" data-q="' + E(done ? '' : sc.question) + '"><span class="t-on"></span><span class="t-off">' + E(firstLine) + '</span></div>' +
      '<div class="w-actions" id="w-actions">' + buttons + '</div></div></div>';
  };
  T.dialogue = function (sc) {
    var tw = sc.tw !== false;
    var body = title(sc, 'h big') + '<div class="lines' + (tw ? ' tw' : '') + '">' +
      (sc.lines || []).map(function (l, i) { return lineHTML(l, i, tw); }).join('') + '</div>' + (tw ? skipBtn() : '');
    return cols(sc, body);
  };
  function rxHTML(kind, o) {
    var txt = E((o && o.text) || '');
    return '<div class="ln me rx rx-' + kind + '" data-full="' + txt + '"><div class="bubble" data-field="choice.' + kind + '.text"><span class="t-on"></span><span class="t-off">' + txt + '</span></div></div>';
  }
  T.interlude = function (sc) {
    var ch = sc.choice && sc.choice.on ? sc.choice : null;
    var lines = (sc.lines || []).map(function (l, i) {
      var out = lineHTML(l, i, true);
      if (ch && i === (ch.after | 0)) {
        out += '<div class="choice" hidden><button type="button" class="btn small ch-yes" data-field="choice.yesLabel">' + E(ch.yesLabel || 'موافق') + '</button>' +
          '<button type="button" class="btn small ghost ch-no" data-field="choice.noLabel">' + E(ch.noLabel || 'مش موافق') + '</button></div>' +
          rxHTML('yes', ch.yes) + rxHTML('no', ch.no);
      }
      return out;
    }).join('');
    var body = '<div class="lines il">' + lines + '</div>' +
      '<button type="button" class="btn small il-next" data-field="btnNext">' + E(sc.btnNext || 'كمّل') + '</button>';
    return cols(sc, body);
  };
  T.facets = function (sc) {
    var body = title(sc, 'h big') +
      (sc.intro ? '<p class="lead rv" data-field="intro">' + E(sc.intro) + '</p>' : '') +
      '<dl class="facets">' + (sc.items || []).map(function (it, i) {
        return '<div class="facet rv"><dt data-field="items.' + i + '.label">' + E(it.label) + '</dt><dd data-field="items.' + i + '.text">' + E(it.text) + '</dd></div>';
      }).join('') + '</dl>';
    return cols(sc, body);
  };
  T.timeline = function (sc) {
    var body = title(sc, 'h big') + (sc.intro ? '<p class="lead rv" data-field="intro">' + E(sc.intro) + '</p>' : '') +
      '<ol class="tl">' + (sc.groups || []).map(function (g, gi) {
        return '<li class="tl-g rv"><div class="tl-label" data-field="groups.' + gi + '.label"><i></i>' + E(g.label) + '</div><ul>' +
          (g.items || []).map(function (x, xi) { return '<li data-field="groups.' + gi + '.items.' + xi + '">' + E(x) + '</li>'; }).join('') + '</ul></li>';
      }).join('') + '</ol>';
    return cols(sc, body);
  };
  T.story = function (sc) {
    var ps = (sc.paragraphs || []).map(function (p, i) { return '<p class="rv" data-field="paragraphs.' + i + '">' + E(p) + '</p>'; }).join('');
    var q = sc.quote ? '<blockquote class="rv" data-field="quote">' + E(sc.quote) + (sc.quoteNote ? '<footer data-field="quoteNote">' + E(sc.quoteNote) + '</footer>' : '') + '</blockquote>' : '';
    var body = title(sc, 'h big') + '<div class="prose">' + ps + '</div>' + q;
    return cols(sc, body);
  };
  T.skills = function (sc) {
    var body = title(sc, 'h big') + '<ul class="cloud">' + (sc.items || []).map(function (s, i) {
      return '<li class="sk sk' + (i % 5) + ' rv" data-field="items.' + i + '">' + E(s) + '</li>';
    }).join('') + '</ul>';
    return cols(sc, body);
  };
  T.album = function (sc) {
    var body = title(sc, 'h big') + '<div class="album">' + (C.data.album || []).map(function (a, i) {
      var src = C.asset(a.asset) || C.placeholder(a.shape, i);
      return '<figure class="ph ' + E(a.shape) + ' r' + (i % 5) + ' rv" data-album="' + E(a.id) + '"><button type="button" class="ph-btn" data-i="' + i + '" aria-label="كبّر الصورة"><img loading="lazy" src="' + E(src) + '" alt=""></button></figure>';
    }).join('') + '</div>';
    return '<div class="wrap">' + body + '</div>';
  };
  T.ending = function (sc) {
    var choc = '<svg class="choc" viewBox="0 0 120 70" aria-hidden="true"><rect x="6" y="8" width="108" height="54" rx="8" fill="#5a3320"/><g stroke="#3d2114" stroke-width="3"><path d="M42 8v54M78 8v54M6 35h108"/></g><rect x="6" y="8" width="108" height="14" rx="6" fill="var(--gold)" opacity=".9"/></svg>';
    if (sc.propImage && C.asset(sc.propImage)) choc = '<img class="choc" data-field="propImage" alt="" src="' + E(C.asset(sc.propImage)) + '">';
    var body = '<div class="lines il-all">' + (sc.lines || []).map(function (l, i) { return lineHTML(l, i, false); }).join('') + '</div>' + choc +
      '<a class="btn primary" href="' + C.href('contact.html') + '" data-field="btn">' + E(sc.btn) + '</a>';
    return cols(sc, body);
  };

  function sceneHTML(sc) {
    var f = T[sc.template] || T.story;
    var bg = sc.bgImage && C.asset(sc.bgImage) ? ';background-image:url(\'' + C.asset(sc.bgImage).replace(/'/g, '%27') + '\')' : '';
    return '<div class="scene t-' + E(sc.template) + (sc.variant ? ' v-' + E(sc.variant) : '') + (bg ? ' has-bg' : '') + '" data-scene="' + E(sc.id) + '" style="' + charStyle(sc) + bg + '">' + f(sc) + '</div>';
  }

  /* ---------- الرسم الكامل ---------- */
  function render() {
    clearAll();
    var d = C.data;
    var y = window.pageYOffset;
    main.innerHTML = d.sections.map(function (s) {
      return '<section class="sec" id="' + E(s.id) + '" aria-label="' + E(s.navTitle) + '">' + s.scenes.map(sceneHTML).join('') + '</section>';
    }).join('');
    sectionEls = d.sections.map(function (s) { return document.getElementById(s.id); });
    buildNav();
    initReveal();
    initTyping();
    initWelcome();
    initAlbum();
    initDone();
    var pn = document.getElementById('prev-next');
    if (pn) { pn.querySelector('.prev').textContent = d.ui.prev; pn.querySelector('.next').textContent = d.ui.next; }
    document.getElementById('menu-btn').firstElementChild.textContent = d.ui.menu;
    if (C.preview) window.scrollTo(0, y);
    activeUpdate();
    if (C.updateProgress) C.updateProgress();
  }

  function findScene(id) {
    var ss = C.data.sections;
    for (var i = 0; i < ss.length; i++) for (var j = 0; j < ss[i].scenes.length; j++) if (ss[i].scenes[j].id === id) return ss[i].scenes[j];
    return null;
  }

  /* ---------- القائمة الجانبية + السابق/التالي ---------- */
  function buildNav() {
    var d = C.data;
    var list = document.getElementById('nav-list');
    list.innerHTML = d.sections.map(function (s) {
      return '<li><a href="#' + E(s.id) + '" data-sec="' + E(s.id) + '">' + E(s.navTitle) + '</a></li>';
    }).join('') + '<li class="sep"><a href="' + C.href('contact.html') + '">' + E(d.ui.contactNav) + '</a></li>';
  }
  function setNav(open) {
    var p = document.getElementById('nav-panel');
    var b = document.getElementById('menu-btn');
    p.classList.toggle('open', open);
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.getElementById('nav-scrim').classList.toggle('open', open);
    if (open) { var a = p.querySelector('a'); a && a.focus(); }
  }
  function scrollToEl(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: C.reduced() ? 'auto' : 'smooth', block: 'start' });
  }
  var curIdx = 0;
  function activeUpdate() {
    if (!sectionEls.length) return;
    var line = window.innerHeight * 0.4, idx = 0;
    sectionEls.forEach(function (el, i) {
      if (el && el.getBoundingClientRect().top <= line) idx = i;
    });
    curIdx = idx;
    document.querySelectorAll('#nav-list a[data-sec]').forEach(function (a, i) {
      var on = i === idx;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    var pn = document.getElementById('prev-next');
    if (pn) {
      pn.querySelector('.prev').disabled = idx <= 0 && window.pageYOffset < 20;
      pn.querySelector('.next').disabled = idx >= sectionEls.length - 1;
    }
  }
  function initChrome() {
    document.getElementById('menu-btn').onclick = function () { setNav(!document.getElementById('nav-panel').classList.contains('open')); };
    document.getElementById('nav-close').onclick = function () { setNav(false); document.getElementById('menu-btn').focus(); };
    document.getElementById('nav-scrim').onclick = function () { setNav(false); };
    document.getElementById('nav-list').addEventListener('click', function (e) {
      var a = e.target.closest('a[data-sec]');
      if (a) { e.preventDefault(); setNav(false); scrollToEl(document.getElementById(a.getAttribute('data-sec'))); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { setNav(false); closeLb(); }
    });
    var pn = document.getElementById('prev-next');
    pn.querySelector('.prev').onclick = function () {
      var top = sectionEls[curIdx] ? sectionEls[curIdx].getBoundingClientRect().top : 0;
      var t = top < -60 ? curIdx : curIdx - 1;
      scrollToEl(sectionEls[Math.max(0, t)]);
    };
    pn.querySelector('.next').onclick = function () { scrollToEl(sectionEls[Math.min(sectionEls.length - 1, curIdx + 1)]); };
    var tick = false;
    window.addEventListener('scroll', function () {
      if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; activeUpdate(); }); }
    }, { passive: true });
    window.addEventListener('resize', activeUpdate);
  }

  /* ---------- ظهور تدريجي ---------- */
  function initReveal() {
    var els = main.querySelectorAll('.rv');
    if (C.reduced() || C.preview || !('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); }); return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach(function (e) { io.observe(e); });
    observers.push(io);
  }

  /* ---------- الكتابة التدريجية ---------- */
  function typeInto(el, full, cb, avatar) {
    var on = el.querySelector('.t-on'), off = el.querySelector('.t-off');
    if (!on || !off) { cb && cb(); return { stop: function () {} }; }
    var i = 0, stopped = false;
    var chars = Array.from(full);
    off.textContent = chars.join('');
    function step() {
      if (stopped) return;
      i++;
      on.textContent = chars.slice(0, i).join('');
      off.textContent = chars.slice(i).join('');
      if (i >= chars.length) { finish(); return; }
      var ch = chars[i - 1];
      later(step, /[.،؟!:]/.test(ch) ? 220 : 32);
    }
    function finish() {
      stopped = true;
      on.textContent = full; off.textContent = '';
      cb && cb();
    }
    step();
    return { stop: function () { if (!stopped) finish(); } };
  }
  function revealAll(el) {
    var on = el.querySelector('.t-on'), off = el.querySelector('.t-off');
    if (on && off) { on.textContent = el.getAttribute('data-full') ? decode(el.getAttribute('data-full')) : on.textContent + off.textContent; off.textContent = ''; }
  }
  function decode(s) { var t = document.createElement('textarea'); t.innerHTML = s; return t.value; }
  function plain(el) { return decode(el.getAttribute('data-full') || ''); }

  function initTyping() {
    var fast = C.reduced() || C.preview;
    /* مشاهد الحوار */
    main.querySelectorAll('.lines.tw').forEach(function (box) {
      var lines = Array.prototype.slice.call(box.querySelectorAll('.ln'));
      var scene = box.closest('.scene');
      var skip = scene.querySelector('.skip');
      var av = scene.querySelector('.avatar');
      if (av) av.__pose = av.getAttribute('data-pose');
      var scLines = (findScene(scene.getAttribute('data-scene')) || {}).lines || [];
      var scObj = findScene(scene.getAttribute('data-scene')) || {};
      function setFor(i) { if (av) { C.setFlip(av, flipOf(scObj, scLines[i])); C.setPose(av, lineKey(scLines[i] || {}) || av.__pose); } }
      if (fast) { lines.forEach(function (l) { l.classList.add('shown'); revealAll(l); }); return; }
      var cur = null, started = false, aborted = false;
      function run(i) {
        if (aborted || i >= lines.length) { if (skip) skip.hidden = true; return; }
        var l = lines[i];
        l.classList.add('shown'); setFor(i);
        cur = typeInto(l, plain(l), function () { later(function () { run(i + 1); }, 350); });
      }
      if (skip) skip.onclick = function () {
        aborted = true; if (cur) cur.stop();
        lines.forEach(function (l) { l.classList.add('shown'); revealAll(l); });
        skip.hidden = true; setFor(lines.length - 1);
      };
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting && !started) { started = true; if (skip) skip.hidden = false; run(0); io.disconnect(); }
        });
      }, { threshold: 0.35 });
      io.observe(box); observers.push(io);
    });
    /* الفواصل: سطر بسطر بالضغط (ومعاها اختيار موافق / مش موافق لو متفعّل) */
    main.querySelectorAll('.lines.il').forEach(function (box) {
      var lines = Array.prototype.slice.call(box.querySelectorAll('.ln:not(.rx)'));
      var btn = box.parentNode.querySelector('.il-next');
      var scene = box.closest('.scene');
      var av = scene.querySelector('.avatar');
      if (av) av.__pose = av.getAttribute('data-pose');
      var idx = 0, started = false;
      var scObj = findScene(scene.getAttribute('data-scene')) || {};
      var scLines2 = scObj.lines || [];
      var chc = scObj.choice && scObj.choice.on ? scObj.choice : null;
      var chBox = box.querySelector('.choice');
      var chAfter = chc ? (chc.after | 0) : -1;
      function pick(kind) {
        var o = chc[kind] || {}, rx = box.querySelector('.rx-' + kind);
        chBox.hidden = true;
        if (av) { C.setFlip(av, o.flip === 'yes' ? true : o.flip === 'no' ? false : !!scObj.flip); var k = lineKey(o); if (k) C.setPose(av, k); }
        rx.classList.add('shown');
        var fin = function () { btn.hidden = idx >= lines.length; };
        if (fast) { revealAll(rx); fin(); } else typeInto(rx, plain(rx), fin);
      }
      if (chBox) {
        chBox.querySelector('.ch-yes').onclick = function () { pick('yes'); };
        chBox.querySelector('.ch-no').onclick = function () { pick('no'); };
      }
      function show(i) {
        var l = lines[i]; l.classList.add('shown');
        var k = lineKey(scLines2[i] || {});
        if (av) { C.setFlip(av, flipOf(scObj, scLines2[i])); C.setPose(av, k || av.__pose); }
        var fin = function () { if (chBox && i === chAfter) chBox.hidden = false; };
        if (fast) { revealAll(l); fin(); } else typeInto(l, plain(l), fin);
        idx = i + 1;
        btn.hidden = (chBox && i === chAfter) || idx >= lines.length;
      }
      if (lines.length <= 1 && !fast && !chBox) btn.hidden = true;
      if (fast && !chBox) { lines.forEach(function (l, i) { l.classList.add('shown'); revealAll(l); }); btn.hidden = true; return; }
      btn.onclick = function () { if (idx < lines.length) show(idx); };
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting && !started) { started = true; show(0); io.disconnect(); } });
      }, { threshold: 0.5 });
      io.observe(box); observers.push(io);
    });
    main.querySelectorAll('.il-all .ln').forEach(function (l) { l.classList.add('shown'); });
  }

  /* ---------- الترحيب ---------- */
  function initWelcome() {
    var bubble = document.getElementById('w-bubble');
    if (!bubble) return;
    var acts = document.getElementById('w-actions');
    /* show the two buttons right away so a visitor never sees an empty faded row */
    if (acts) acts.classList.add('on');
    var scene = bubble.closest('.scene');
    var av = scene.querySelector('.avatar');
    var first = bubble.getAttribute('data-first');
    var q = bubble.getAttribute('data-q');
    var fast = C.reduced() || C.preview;
    var sc = C.data.sections[0].scenes[0];
    var rep = document.getElementById('replay');
    if (rep) rep.onclick = function () { C.store.del('done'); render(); window.scrollTo(0, 0); };
    function showButtons() { acts.classList.add('on'); }
    function setText(t) { bubble.innerHTML = '<span class="t-on">' + E(t) + '</span><span class="t-off"></span>'; }
    var storyBtn = document.getElementById('w-story');
    if (storyBtn) storyBtn.onclick = function () {
      acts.classList.remove('on');
      C.setPose(av, stageKey(sc, 'poseTea', 'tea'));
      bubble.innerHTML = '<span class="t-on"></span><span class="t-off">' + E(sc.storyReply) + '</span>';
      var next = sectionEls[1];
      var go = function () { later(function () { scrollToEl(next); }, 900); };
      if (fast) { setText(sc.storyReply); go(); } else typeInto(bubble, sc.storyReply, go);
    };
    if (fast) {
      setText(q || first); showButtons();
      return;
    }
    later(function () {
      bubble.classList.add('on');
      av && C.setPose(av, stageKey(sc, 'poseTalk', 'speaking'));
      typeInto(bubble, first, function () {
        if (!q) { C.setPose(av, stageKey(sc, 'poseButtons', 'greeting')); showButtons(); return; }
        later(function () {
          C.setPose(av, stageKey(sc, 'poseQuestion', 'thinking'));
          bubble.innerHTML = '<span class="t-on"></span><span class="t-off">' + E(q) + '</span>';
          typeInto(bubble, q, function () { C.setPose(av, stageKey(sc, 'poseButtons', 'greeting')); showButtons(); });
        }, 700);
      });
    }, 700);
  }

  /* ---------- حفظ إن الزائر خلّص الرحلة ---------- */
  function initDone() {
    if (C.preview || !('IntersectionObserver' in window)) return;
    var end = main.querySelector('.t-ending');
    if (!end) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { C.store.set('done', '1'); io.disconnect(); } });
    }, { threshold: 0.6 });
    io.observe(end); observers.push(io);
  }

  /* ---------- Lightbox ---------- */
  var lbIdx = 0;
  function lbImgs() { return Array.prototype.slice.call(main.querySelectorAll('.ph-btn img')); }
  function openLb(i) {
    var imgs = lbImgs(); if (!imgs.length) return;
    lbIdx = (i + imgs.length) % imgs.length;
    var lb = document.getElementById('lightbox');
    lb.querySelector('img').src = imgs[lbIdx].src;
    lb.hidden = false; lb.querySelector('.lb-close').focus();
    document.body.classList.add('lb-open');
  }
  function closeLb() {
    var lb = document.getElementById('lightbox');
    if (lb && !lb.hidden) { lb.hidden = true; document.body.classList.remove('lb-open'); }
  }
  function initAlbum() {
    main.querySelectorAll('.ph-btn').forEach(function (b) {
      b.onclick = function () { if (!C.preview) openLb(parseInt(b.getAttribute('data-i'), 10)); };
    });
  }
  function initLightbox() {
    var lb = document.getElementById('lightbox');
    lb.querySelector('.lb-close').onclick = closeLb;
    lb.querySelector('.lb-prev').onclick = function () { openLb(lbIdx + 1); };
    lb.querySelector('.lb-next').onclick = function () { openLb(lbIdx - 1); };
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'ArrowLeft') openLb(lbIdx + 1);
      if (e.key === 'ArrowRight') openLb(lbIdx - 1);
    });
  }

  /* ---------- تشغيل ---------- */
  C.applyTheme();
  C.setTheme(C.getTheme(), false);
  C.initThemeButton();
  C.initProgress();
  initChrome();
  initLightbox();
  if (qs_has('reset')) { C.store.del('done'); }
  function qs_has(k) { return new URLSearchParams(location.search).has(k); }
  C.initFX();
  if (C.preview || C.full) C.awaitData(); else render();
  C.initPreviewLink(render);
})();
