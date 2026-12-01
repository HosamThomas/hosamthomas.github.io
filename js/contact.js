/* صفحة التواصل */
(function () {
  var C = window.Core, E = C.esc;
  var root = document.getElementById('contact');
  function render() {
    var c = C.data.contact;
    document.title = c.name + ' | ' + c.title;
    var back = document.getElementById('back-link');
    back.textContent = c.back; back.setAttribute('href', C.href('index.html'));
    var cover = C.asset(c.cover), prof = C.asset(c.profile);
    var links = (c.links || []).filter(function (l) { return l.url || C.preview; });
    var h = '<div class="c-cover' + (cover ? '' : ' empty') + '" data-scene="contact" data-field="cover">' + (cover ? '<img alt="" src="' + E(cover) + '">' : '<svg viewBox="0 0 800 220" preserveAspectRatio="none" aria-hidden="true"><path d="M0 150Q120 90 260 140T520 120T800 90V220H0z" fill="var(--purple)" opacity=".16"/><path d="M0 185Q160 140 330 175T640 160T800 150V220H0z" fill="var(--gold)" opacity=".35"/></svg>') + '</div>' +
      '<div class="c-body"><div class="c-prof" data-scene="contact" data-field="profile">' + (prof ? '<img alt="' + E(c.name) + '" src="' + E(prof) + '">' : '<div class="avatar-wrap">' + C.avatarHTML('greeting', 150) + '</div>') + '</div>' +
      '<h1 class="c-title" data-scene="contact" data-field="title">' + E(c.title) + '</h1>' +
      '<p class="c-name" dir="ltr" data-scene="contact" data-field="name">' + E(c.name) + '</p>' +
      '<p class="c-bio" data-scene="contact" data-field="bio">' + E(c.bio) + '</p>' +
      '<ul class="c-links">' + links.map(function (l, i) {
        var inner = '<span class="ci">' + C.icon(l.kind) + '</span><span class="cl">' + E(l.label) + '</span>';
        return '<li>' + (l.url ? '<a href="' + E(l.url) + '" target="_blank" rel="noopener noreferrer" data-scene="contact" data-field="links.' + i + '.url">' + inner + '</a>' : '<span class="off" data-scene="contact" data-field="links.' + i + '.url">' + inner + '<small>الرابط لسه مش متضاف</small></span>') + '</li>';
      }).join('') + '</ul></div>';
    root.innerHTML = h;
    renderShare(c);
  }
  /* قسم المشاركة: لينك + QR + نسخ + مشاركة */
  function shareUrl(c) {
    var s = c.share || {};
    if (s.url && /^https?:\/\//i.test(s.url.trim())) return s.url.trim();
    if (/^https?:$/.test(location.protocol)) return location.origin + location.pathname;
    return '';
  }
  function renderShare(c) {
    var s = c.share;
    if (!s || s.on === false) return;
    var url = shareUrl(c);
    if (!url && !(C.preview || C.full)) return;
    var body = root.querySelector('.c-body');
    var sec = document.createElement('section');
    sec.className = 'c-share'; sec.setAttribute('data-scene', 'contact');
    var qr = '';
    try { qr = url && window.QR ? window.QR.svg(url, 168) : ''; } catch (e) {}
    sec.innerHTML = '<h2 data-scene="contact" data-field="share.title">' + E(s.title || '') + '</h2>' +
      '<p data-scene="contact" data-field="share.text">' + E(s.text || '') + '</p>' +
      (url ? '<div class="c-share-row"><div class="qr" data-scene="contact" data-field="share.url">' + qr + '</div>' +
        '<div class="c-share-act"><input class="su" type="text" readonly dir="ltr" value="' + E(url) + '" aria-label="رابط الصفحة">' +
        '<div class="sb"><button type="button" class="btn small" id="sh-copy">انسخ الرابط</button>' +
        (navigator.share ? '<button type="button" class="btn small ghost" id="sh-native">شارك</button>' : '') +
        '<a class="btn small ghost" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=' + encodeURIComponent((s.title || '') + ' ' + url) + '">واتساب</a></div>' +
        '<span class="sh-msg" id="sh-msg" aria-live="polite"></span></div></div>'
        : '<p class="note-off" data-scene="contact" data-field="share.url">الـQR هيظهر هنا بعد ما تكتب رابط موقعك في المحرر (تبويب التواصل > رابط المشاركة).</p>');
    body.appendChild(sec);
    var msg = sec.querySelector('#sh-msg');
    function say(t) { if (msg) { msg.textContent = t; setTimeout(function () { msg.textContent = ''; }, 2200); } }
    var cp = sec.querySelector('#sh-copy');
    if (cp) cp.onclick = function () {
      var inp = sec.querySelector('.su');
      function fb() { inp.select(); try { document.execCommand('copy'); say('اتنسخ'); } catch (e) { say('انسخه من الخانة'); } }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { say('اتنسخ'); }, fb); else fb();
    };
    var nt = sec.querySelector('#sh-native');
    if (nt) nt.onclick = function () { navigator.share({ title: c.title, url: url }).catch(function () {}); };
  }
  C.applyTheme(); C.setTheme(C.getTheme(), false); C.initThemeButton();
  C.initFX();
  if (C.preview || C.full) C.awaitData(); else render();
  C.initPreviewLink(render);
})();
