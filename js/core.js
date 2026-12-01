/* الأساسيات المشتركة بين صفحة الحكاية وصفحة التواصل. بدون ES modules عشان يشتغل بالفتح المباشر. */
(function () {
  var W = window;
  var qs = new URLSearchParams(location.search);
  var C = (W.Core = {});
  C.preview = qs.get('preview') === '1';
  C.full = qs.get('preview') === '2';
  C.href = function (p) { return p + (C.full ? '?preview=2' : ''); };
  C.target = function () { return W.opener || W.parent; };
  /* ترتيب ثابت لمشاهد العشا: عشا، ميزانية الكلاينت، البسكويت، "كل وإنت ساكت". بيتطبق على أي بيانات (مسودة قديمة أو مصدّرة) والصور بتفضل مع مشاهدها. */
  C.normalize = function (D) {
    try {
      if (!D || !Array.isArray(D.sections)) return D;
      D.sections.forEach(function (sec) { (sec.scenes || []).forEach(function (sc) { if (sc.id === 'sc_dinner' && (!sc.btnNext || sc.btnNext === 'كمّل' || sc.btnNext === 'كمل')) sc.btnNext = 'اضغط هنا عشان نكمل العشا'; }); });
      var want = ['sc_budget', 'sc_biscuit', 'sc_budget2'], found = [], anchor = null, i, j;
      D.sections.forEach(function (sec, si) { (sec.scenes || []).forEach(function (sc, ci) {
        if (sc.id === 'sc_dinner') anchor = si;
        if (want.indexOf(sc.id) >= 0) found.push({ id: sc.id, si: si, ci: ci }); }); });
      if (found.length < 2) return D;
      var byId = {}; found.forEach(function (f) { byId[f.id] = f; });
      var ord = want.filter(function (id) { return byId[id]; });
      var si0 = anchor != null ? anchor : byId[ord[0]].si;
      var sec0 = D.sections[si0].scenes;
      /* هل هما أصلا ورا بعض وبالترتيب الصح؟ */
      var ok = ord.every(function (id, k) { return byId[id].si === si0 && (k === 0 || byId[id].ci === byId[ord[k - 1]].ci + 1); });
      if (ok) return D;
      var moved = [];
      ord.forEach(function (id) {
        for (i = 0; i < D.sections.length; i++) { var a = D.sections[i].scenes; for (j = 0; j < a.length; j++) if (a[j].id === id) { moved.push(a.splice(j, 1)[0]); return; } }
      });
      var at = -1; sec0.forEach(function (sc, k) { if (sc.id === 'sc_dinner') at = k; });
      if (at < 0) at = Math.min.apply(null, found.filter(function (f) { return f.si === si0; }).map(function (f) { return f.ci; })) - 1;
      Array.prototype.splice.apply(sec0, [Math.max(at + 1, 0), 0].concat(moved));
    } catch (e) {}
    return D;
  };
  C.data = C.normalize(W.SITE_DATA);
  C.assets = (C.data && C.data.assets) || {};

  C.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  /* الصور الكبيرة بتتحول لروابط blob مرة واحدة، عشان متتكررش كنصوص ضخمة في كل مكان */
  var blobCache = {};
  C.blobify = function (map) {
    var out = {};
    Object.keys(map || {}).forEach(function (k) {
      var u = map[k];
      if (typeof u !== 'string' || u.indexOf('data:') !== 0 || u.length < 60000) { out[k] = u; return; }
      var key = k + ':' + u.length;
      if (!blobCache[key]) {
        try {
          var i = u.indexOf(','), mime = u.slice(5, u.indexOf(';')), bin = atob(u.slice(i + 1)), arr = new Uint8Array(bin.length);
          for (var j = 0; j < bin.length; j++) arr[j] = bin.charCodeAt(j);
          blobCache[key] = URL.createObjectURL(new Blob([arr], { type: mime }));
        } catch (e) { blobCache[key] = u; }
      }
      out[k] = blobCache[key];
    });
    return out;
  };
  C.asset = function (id) { return id && C.assets[id] ? C.assets[id] : ''; };
  C.reduced = function () {
    return (C.data.theme && C.data.theme.motion === false) ||
      (W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };
  C.store = {
    get: function (k) { try { return localStorage.getItem('thomas.' + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem('thomas.' + k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem('thomas.' + k); } catch (e) {} }
  };
  C.session = {
    get: function (k) { try { return sessionStorage.getItem('thomas.' + k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem('thomas.' + k, v); } catch (e) {} }
  };

  /* ---------- الثيم والخطوط ---------- */
  var FONT_STACKS = {
    kufi: "'KufiTh','Noto Kufi Arabic','Segoe UI',Tahoma,sans-serif",
    sans: "'SansTh','Noto Sans Arabic','Segoe UI',Tahoma,sans-serif"
  };
  C.fontStack = function (key) {
    if (FONT_STACKS[key]) return FONT_STACKS[key];
    return "'" + key + "'," + FONT_STACKS.sans;
  };
  C.applyTheme = function () {
    var t = C.data.theme || {};
    var r = document.documentElement.style;
    r.setProperty('--purple', t.purple); r.setProperty('--gold', t.gold);
    r.setProperty('--cream', t.cream); r.setProperty('--gray', t.gray);
    r.setProperty('--dark-bg', t.darkBg); r.setProperty('--dark-text', t.darkText);
    r.setProperty('--radius', (t.radius == null ? 14 : t.radius) + 'px');
    r.setProperty('--f-head', C.fontStack(t.fontHeading));
    r.setProperty('--f-body', C.fontStack(t.fontBody));
    r.setProperty('--f-btn', C.fontStack(t.fontButton));
    r.setProperty('--body-size', (t.bodySize || 19) + 'px');
    r.setProperty('--body-weight', t.bodyWeight || 400);
    r.setProperty('--lh', t.lineHeight || 1.9);
    document.documentElement.classList.toggle('no-motion', C.reduced());
    var css = '';
    (C.data.fonts || []).forEach(function (f) {
      var u = C.asset(f.asset);
      if (u) css += "@font-face{font-family:'" + f.name.replace(/'/g, '') + "';src:url('" + u + "');font-display:swap}\n";
    });
    var el = document.getElementById('custom-fonts');
    if (!el) { el = document.createElement('style'); el.id = 'custom-fonts'; document.head.appendChild(el); }
    el.textContent = css;
    document.title = (C.data.meta && C.data.meta.title) || 'توماس';
  };
  C.getTheme = function () {
    var s = C.store.get('theme');
    if (s) return s;
    return W.matchMedia && W.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };
  C.setTheme = function (m, save) {
    document.documentElement.setAttribute('data-theme', m);
    if (save) C.store.set('theme', m);
    var b = document.getElementById('theme-btn');
    if (b) b.setAttribute('aria-label', m === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي');
  };
  C.initThemeButton = function () {
    var b = document.getElementById('theme-btn');
    if (!b) return;
    b.innerHTML =
      '<svg class="ic-sun" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>' +
      '<svg class="ic-moon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg>';
    b.onclick = function () {
      var m = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      C.setTheme(m, !C.preview || true);
    };
  };

  /* ---------- الشخصية (placeholder بـ SVG) ---------- */
  var POSES = ['greeting', 'tea', 'thinking', 'laughing', 'surprised', 'speaking', 'angry'];
  C.POSES = POSES;
  function face(p) {
    var eyes, mouth, brows = '';
    var eyeY = 96;
    if (p === 'angry') {
      eyes = '<circle cx="82" cy="98" r="4.5" fill="#2b2233"/><circle cx="118" cy="98" r="4.5" fill="#2b2233"/>';
      brows = '<path d="M66 82l26 9M134 82l-26 9" stroke="#2b2233" stroke-width="5" stroke-linecap="round"/>';
      mouth = '<path d="M82 128q18 -14 36 0" stroke="#2b2233" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
    } else if (p === 'laughing') {
      eyes = '<path d="M72 ' + eyeY + 'q8 -10 16 0M112 ' + eyeY + 'q8 -10 16 0" stroke="#2b2233" stroke-width="4" fill="none" stroke-linecap="round"/>';
      mouth = '<path d="M80 114q20 26 40 0z" fill="#2b2233"/><path d="M88 118q12 10 24 0" stroke="#e88" stroke-width="3" fill="none"/>';
    } else if (p === 'surprised') {
      eyes = '<circle cx="80" cy="96" r="7" fill="#fff" stroke="#2b2233" stroke-width="3"/><circle cx="120" cy="96" r="7" fill="#fff" stroke="#2b2233" stroke-width="3"/><circle cx="80" cy="96" r="3" fill="#2b2233"/><circle cx="120" cy="96" r="3" fill="#2b2233"/>';
      brows = '<path d="M68 78q12 -10 24 0M108 78q12 -10 24 0" stroke="#2b2233" stroke-width="4" fill="none" stroke-linecap="round"/>';
      mouth = '<ellipse cx="100" cy="123" rx="8" ry="11" fill="#2b2233"/>';
    } else if (p === 'thinking') {
      eyes = '<circle cx="84" cy="94" r="4.5" fill="#2b2233"/><circle cx="124" cy="94" r="4.5" fill="#2b2233"/>';
      brows = '<path d="M70 82l20 -4M110 78l20 4" stroke="#2b2233" stroke-width="4" stroke-linecap="round"/>';
      mouth = '<path d="M88 122q14 -5 26 2" stroke="#2b2233" stroke-width="4" fill="none" stroke-linecap="round"/>';
    } else if (p === 'speaking') {
      eyes = '<circle cx="80" cy="96" r="4.5" fill="#2b2233"/><circle cx="120" cy="96" r="4.5" fill="#2b2233"/>';
      mouth = '<path d="M86 114q14 22 28 0z" fill="#2b2233"/>';
    } else {
      eyes = '<circle cx="80" cy="96" r="4.5" fill="#2b2233"/><circle cx="120" cy="96" r="4.5" fill="#2b2233"/>';
      mouth = '<path d="M82 114q18 18 36 0" stroke="#2b2233" stroke-width="4" fill="none" stroke-linecap="round"/>';
    }
    return eyes + brows + mouth;
  }
  function arms(p) {
    var arm = function (d) { return '<path d="' + d + '" stroke="var(--av-shirt)" stroke-width="26" fill="none" stroke-linecap="round"/>'; };
    var hand = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="12" fill="var(--av-skin)"/>'; };
    if (p === 'greeting') return arm('M48 214Q20 190 30 150') + hand(30, 140) + arm('M152 222L150 250');
    if (p === 'tea') return arm('M152 220Q150 190 128 184') + hand(126, 182) +
      '<g><path d="M108 164h34v22q0 12 -12 12h-10q-12 0 -12 -12z" fill="#fff" stroke="#2b2233" stroke-width="3"/><path d="M142 170q14 0 14 10t-14 10" fill="none" stroke="#2b2233" stroke-width="3"/><path d="M118 156q4 -8 0 -14M130 156q4 -8 0 -14" stroke="var(--av-gold)" stroke-width="3" fill="none" stroke-linecap="round"/></g>' +
      arm('M48 222L52 250');
    if (p === 'thinking') return arm('M152 222Q154 176 118 150') + hand(114, 146) + arm('M48 222L52 250') +
      '<g fill="var(--av-gold)"><circle cx="158" cy="48" r="4"/><circle cx="172" cy="32" r="6"/><circle cx="190" cy="14" r="8"/></g>';
    if (p === 'laughing') return arm('M48 222L40 250') + arm('M152 222L160 250');
    if (p === 'angry') return arm('M48 214Q22 196 40 166') + hand(40, 156) + arm('M152 214Q178 196 160 166') + hand(160, 156);
    if (p === 'surprised') return arm('M48 214Q30 190 34 160') + hand(34, 150) + arm('M152 214Q170 190 166 160') + hand(166, 150);
    return arm('M48 222L52 250') + arm('M152 222Q160 196 150 178') + hand(148, 172);
  }
  C.avatarSVG = function (p) {
    return '<svg viewBox="0 0 200 260" role="img" aria-hidden="true" style="--av-skin:#e8cdab;--av-shirt:var(--purple);--av-gold:var(--gold)">' +
      '<ellipse cx="100" cy="254" rx="62" ry="5" fill="#000" opacity=".12"/>' +
      '<path d="M40 258Q38 196 76 182h48q38 14 36 76z" fill="var(--av-shirt)"/>' +
      '<path d="M82 182l18 22 18-22z" fill="var(--av-gold)"/>' +
      '<rect x="88" y="150" width="24" height="36" rx="10" fill="var(--av-skin)"/>' +
      arms(p) +
      '<ellipse cx="100" cy="102" rx="46" ry="52" fill="var(--av-skin)"/>' +
      '<path d="M52 92q-2 -46 48 -46t48 46q-14 -22 -48 -24t-48 24z" fill="#2b2233"/>' +
      '<ellipse cx="54" cy="104" rx="6" ry="10" fill="var(--av-skin)"/><ellipse cx="146" cy="104" rx="6" ry="10" fill="var(--av-skin)"/>' +
      face(p) + (p === 'angry' ? '<ellipse cx="66" cy="114" rx="10" ry="6" fill="#e5533d" opacity=".4"/><ellipse cx="134" cy="114" rx="10" ry="6" fill="#e5533d" opacity=".4"/><g class="vein" stroke="#d33" stroke-width="4" stroke-linecap="round" fill="none"><path d="M146 54l10 6M156 50l-4 12M150 66l10 0"/></g>' : '') + '</svg>';
  };
  /* عنصر الشخصية: كل الأوضاع فوق بعض وبنبدّل بينهم بـ opacity */
  /* مفتاح الوضع: اسم وضع جاهز، أو id وضع مخصص، أو img:<id ملف> لصورة معينة */
  C.customPoses = function () { return (C.data.avatar && C.data.avatar.custom) || []; };
  C.keyAsset = function (key) {
    if (!key) return '';
    if (key.indexOf('img:') === 0) return key.slice(4);
    var pz = (C.data.avatar && C.data.avatar.poses) || {};
    if (POSES.indexOf(key) >= 0) return pz[key] || '';
    var c = C.customPoses().filter(function (x) { return x.id === key; })[0];
    return c ? c.asset : '';
  };
  function keyFallback(key) { return POSES.indexOf(key) >= 0 ? key : 'greeting'; }
  C.avatarHTML = function (pose, size, extra, flip) {
    var keys = POSES.concat(C.customPoses().map(function (x) { return x.id; }));
    (extra || []).concat([pose]).forEach(function (k) { if (k && keys.indexOf(k) < 0) keys.push(k); });
    var cur = keys.indexOf(pose) >= 0 ? pose : 'greeting';
    var h = '<div class="avatar' + (flip ? ' flip' : '') + '" data-pose="' + C.esc(cur) + '" style="--av-size:' + (size || 220) + 'px">';
    keys.forEach(function (k) {
      var url = C.asset(C.keyAsset(k));
      h += '<div class="av-layer' + (k === cur ? ' on' : '') + '" data-p="' + C.esc(k) + '">' +
        (url ? '<img src="' + C.esc(url) + '" alt="">' : C.avatarSVG(keyFallback(k))) + '</div>';
    });
    return h + '</div>';
  };
  C.setFlip = function (el, on) { if (el) el.classList.toggle('flip', !!on); };
  C.setPose = function (el, pose) {
    if (!el || !pose) return;
    var found = false;
    el.querySelectorAll('.av-layer').forEach(function (l) { if (l.getAttribute('data-p') === pose) found = true; });
    if (!found) return;
    el.setAttribute('data-pose', pose);
    el.querySelectorAll('.av-layer').forEach(function (l) {
      l.classList.toggle('on', l.getAttribute('data-p') === pose);
    });
  };

  /* ---------- صور مؤقتة للألبوم (SVG بدون كلام) ---------- */
  var PH = { portrait: [300, 400], landscape: [400, 280], square: [340, 340], wide: [520, 260] };
  C.placeholder = function (shape, i) {
    var d = PH[shape] || PH.square;
    var cols = [['#d9c7ee', '#5b2a86'], ['#f3e3b0', '#b88a12'], ['#e3dccb', '#7a6a4a'], ['#cfc2e6', '#43206a']];
    var c = cols[i % cols.length];
    var w = d[0], h = d[1];
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '"><rect width="' + w + '" height="' + h + '" fill="' + c[0] + '"/>' +
      '<g fill="none" stroke="' + c[1] + '" stroke-width="5" opacity=".55" stroke-linejoin="round" stroke-linecap="round">' +
      '<rect x="' + (w / 2 - 40) + '" y="' + (h / 2 - 26) + '" width="80" height="54" rx="9"/>' +
      '<circle cx="' + w / 2 + '" cy="' + (h / 2 + 1) + '" r="15"/><path d="M' + (w / 2 - 14) + ' ' + (h / 2 - 26) + 'l5 -9h18l5 9"/></g></svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  };

  /* ---------- أيقونات السوشيال ---------- */
  var IC = {
    facebook: '<path d="M14 8.5V7c0-.8.3-1.2 1.3-1.2H17V3h-2.5C11.7 3 10.5 4.7 10.5 6.8v1.7H8v3h2.5V21H14v-9.5h2.6l.4-3z" fill="currentColor"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="7" r="1.2" fill="currentColor"/>',
    whatsapp: '<path d="M4 20l1.2-4A8 8 0 1 1 8.2 19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z" fill="currentColor"/>',
    youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9.2v5.6l5-2.8z" fill="currentColor"/>',
    tiktok: '<path d="M13 3v11.2a3.2 3.2 0 1 1-3.2-3.2M13 3c.3 2.6 2 4.2 4.5 4.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    other: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
  };
  C.icon = function (kind) {
    return '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">' + (IC[kind] || IC.other) + '</svg>';
  };

  /* خلفية متحركة هادية: عناصر صغيرة جدًا بتطفو ببطء، مش بتشد الانتباه */
  C.initFX = function () {
    if (document.getElementById('fx')) return;
    var box = document.createElement('div'); box.id = 'fx'; box.setAttribute('aria-hidden', 'true');
    var kinds = ['star', 'dot', 'ring', 'plus', 'star', 'dot', 'ring', 'heart', 'dot', 'plus', 'star', 'ring'];
    var seed = 7, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    kinds.forEach(function (k, i) {
      var e = document.createElement('i');
      e.className = 'fx fx-' + k + (i % 3 === 0 ? ' g' : '');
      e.style.left = Math.round(4 + rnd() * 92) + '%';
      e.style.setProperty('--sz', Math.round(10 + rnd() * 14) + 'px');
      e.style.setProperty('--dur', Math.round(26 + rnd() * 26) + 's');
      e.style.setProperty('--del', '-' + Math.round(rnd() * 40) + 's');
      e.style.setProperty('--dx', Math.round(-40 + rnd() * 80) + 'px');
      box.appendChild(e);
    });
    document.body.appendChild(box);
    C.initFab();
  };

  /* زرار عايم على جنب كل صفحة بيفتح اختصار لحسابات التواصل. بيقرا من نفس خانات صفحة التواصل، والفاضي مش بيظهر للزوار. */
  C.refreshFab = function () {
    var root = document.getElementById('fab'); if (!root) return;
    var c = (C.data && C.data.contact) || {}, f = c.fab || {}, on = f.on !== false;
    var isContact = /contact\.html$/.test(location.pathname);
    var links = (c.links || []).filter(function (l) { return l.url || C.preview; });
    var real = (c.links || []).filter(function (l) { return l.url; });
    var label = f.label || 'حساباتي';
    root.hidden = !on || (!C.preview && !real.length);
    root.querySelector('.fab-btn span').textContent = label; root.querySelector('.fab-btn').setAttribute('aria-label', label);
    var list = root.querySelector('.fab-list');
    list.innerHTML = '<p class="fab-t">' + C.esc(f.title || 'حساباتي على السوشيال') + '</p>' + (links.length ? '<ul>' + links.map(function (l, i) {
      var inner = '<span class="ci">' + C.icon(l.kind) + '</span><span class="cl">' + C.esc(l.label) + '</span>';
      return '<li>' + (l.url ? '<a href="' + C.esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + inner + '</a>' : '<span class="off">' + inner + '</span>') + '</li>';
    }).join('') + '</ul>' : '') + (!real.length ? '<p class="fab-hint">لسه مفيش روابط. حطها من تبويب «التواصل» في المحرر.</p>' : '');
  };
  C.initFab = function () {
    if (document.getElementById('fab')) return;
    var root = document.createElement('div'); root.id = 'fab'; root.hidden = true;
    root.innerHTML = '<div class="fab-panel" hidden role="dialog" aria-label="حساباتي"><div class="fab-list"></div></div>' +
      '<button type="button" class="fab-btn" aria-expanded="false"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="8" r="3.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 20c.8-4 3.4-6 7-6s6.2 2 7 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span></span></button>';
    document.body.appendChild(root);
    var btn = root.querySelector('.fab-btn'), pn = root.querySelector('.fab-panel');
    var set = function (o) { pn.hidden = !o; btn.setAttribute('aria-expanded', o ? 'true' : 'false'); root.classList.toggle('open', o); };
    btn.addEventListener('click', function () { set(pn.hidden); });
    document.addEventListener('click', function (e) { if (!pn.hidden && !root.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    C.refreshFab();
  };

  /* ---------- رسائل المحرر (للمعاينة فقط) ---------- */
  C.onData = null;
  /* في المعاينة: مانرسمش حاجة قبل ما بيانات المحرر توصل، عشان مايظهرش الأصلي لحظة */
  C.awaitData = function () {
    var d = document.documentElement;
    d.classList.add('await-data');
    var box = document.createElement('div');
    box.id = 'await-box'; box.textContent = 'بحمّل مسودتك...';
    document.body.appendChild(box);
    C.dataArrived = function () { d.classList.remove('await-data'); if (box.parentNode) box.parentNode.removeChild(box); };
    setTimeout(function () {
      if (d.classList.contains('await-data') && box.parentNode) box.textContent = 'المحرر مش مفتوح أو لسه بيحمّل. افتح المعاينة من زرار «معاينة كاملة» جوه المحرر.';
    }, 12000);
  };
  C.initPreviewLink = function (rerender) {
    if (!C.preview && !C.full) return;
    if (C.preview) document.documentElement.classList.add('preview-mode');
    var got = false, good = null;
    W.addEventListener('message', function (e) {
      var m = e.data;
      if (!m || typeof m !== 'object') return;
      if (m.type === 'data') {
        if (!m.data || !Array.isArray(m.data.sections)) return;
        if (m.assets) C.assets = C.blobify(m.assets);
        C.data = C.normalize(m.data);
        C.data.assets = C.assets;
        got = true;
        try { C.applyTheme(); rerender(); if (C.refreshFab) C.refreshFab(); }
        catch (err) {
          /* لو حصل خطأ مانسيبش الصفحة فاضية: نرجع لآخر بيانات سليمة أو الأصلية */
          try { if (W.console) console.error(err); } catch (e3) {}
          try { C.data = good || W.SITE_DATA; C.assets = (C.data && C.data.assets) || {}; C.applyTheme(); rerender(); } catch (e4) {}
          return;
        }
        good = m.data;
        if (C.dataArrived) C.dataArrived();
      } else if (m.type === 'slot') {
        document.querySelectorAll('.slot-hl').forEach(function (x) { x.classList.remove('slot-hl'); });
        if (!m.on || !m.spec) return;
        var sp = m.spec, sc = sp.scene && document.querySelector('[data-scene="' + sp.scene + '"]'), els = [];
        if (sp.kind === 'char' && sc) els = [sc.querySelector('.char')];
        else if (sp.kind === 'prop' && sc) els = [sc.querySelector('.choc')];
        else if (sp.kind === 'bg' && sc) els = [sc];
        else if (sp.kind === 'line' && sc) { els = [sc.querySelector('.char'), sc.querySelectorAll('.ln')[sp.i]]; }
        else if (sp.kind === 'pose') els = Array.prototype.map.call(document.querySelectorAll('.avatar[data-pose="' + sp.key + '"]'), function (a) { return a.closest('.char') || a; });
        else if (sp.kind === 'album') els = [document.querySelectorAll('.ph')[sp.i]];
        els = els.filter(Boolean);
        els.forEach(function (x) { x.classList.add('slot-hl'); });
        if (sp.scroll && els[0]) els[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (m.type === 'theme') {
        C.setTheme(m.value, false);
      } else if (m.type === 'reset-visitor') {
        ['done'].forEach(C.store.del);
        try { sessionStorage.clear(); } catch (e2) {}
        rerender();
      } else if (m.type === 'scrollTo') {
        var el = document.querySelector('[data-scene="' + m.scene + '"]') || document.getElementById(m.scene);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (m.type === 'highlight') {
        document.querySelectorAll('.sel').forEach(function (x) { x.classList.remove('sel'); });
        var t = document.querySelector('[data-scene="' + m.scene + '"]');
        if (t) t.classList.add('sel');
      }
    });
    if (C.preview) document.addEventListener('click', function (ev) {
      var scene = ev.target.closest && ev.target.closest('[data-scene]');
      var field = ev.target.closest && ev.target.closest('[data-field]');
      var album = ev.target.closest && ev.target.closest('[data-album]');
      var link = ev.target.closest && ev.target.closest('a');
      if (link && link.getAttribute('href') && link.getAttribute('href').charAt(0) !== '#') ev.preventDefault();
      if (scene || album) {
        C.target().postMessage({
          type: 'select',
          scene: scene && scene.getAttribute('data-scene'),
          field: field && field.getAttribute('data-field'),
          album: album && album.getAttribute('data-album')
        }, '*');
      }
    }, true);
    function askData(n) {
      if (got || n > 8) return;
      try { if (C.target() && C.target() !== W) C.target().postMessage({ type: 'ready', page: location.pathname.split('/').pop() }, '*'); } catch (e5) {}
      setTimeout(function () { askData(n + 1); }, 1200);
    }
    askData(0);
  };

  /* ---------- شريط التقدم والقائمة المشتركين ---------- */
  C.initProgress = function () {
    var bar = document.getElementById('progress-fill');
    if (!bar) return;
    function upd() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, (W.pageYOffset || h.scrollTop) / max)) : 0;
      bar.style.transform = 'scaleX(' + p + ')';
      var pb = document.getElementById('progress');
      if (pb) pb.setAttribute('aria-valuenow', Math.round(p * 100));
    }
    W.addEventListener('scroll', upd, { passive: true });
    W.addEventListener('resize', upd);
    C.updateProgress = upd;
    upd();
  };
})();
