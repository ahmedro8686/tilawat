/* المصحف: فهرس السور والأجزاء، قراءة، حجم الخط، وحفظ الموضع. */
(function () {
  'use strict';

  var DATA_URL = 'assets/js/quran-data.js';
  var SIZE_KEY = 'talawat-mushaf-size';
  var MARK_KEY = 'talawat-mushaf-mark';
  var THEME_KEY = 'talawat-theme';
  var META_COLORS = { paper: '#f4ecdd', olive: '#0f2721', night: '#0d0e12' };
  var THEMES = ['paper', 'olive', 'night'];

  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; });
  }

  /* ---------- المظهر ---------- */
  var themeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-theme-btn]'));

  function applyTheme(name) {
    if (THEMES.indexOf(name) === -1) name = 'paper';
    document.documentElement.setAttribute('data-theme', name);
    themeButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-btn') === name));
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', META_COLORS[name]);
    try { localStorage.setItem(THEME_KEY, name); } catch (e) { /* التخزين غير متاح */ }
  }

  var wanted = 'paper';
  try {
    wanted = new URLSearchParams(location.search).get('theme') || localStorage.getItem(THEME_KEY) || 'paper';
  } catch (e) { /* التخزين غير متاح */ }
  applyTheme(wanted);

  themeButtons.forEach(function (b) {
    b.addEventListener('click', function () { applyTheme(b.getAttribute('data-theme-btn')); });
  });

  /* ---------- عناصر الصفحة ---------- */
  var indexBox = document.getElementById('mf-index');
  var reader = document.getElementById('mf-reader');
  var textBox = document.getElementById('mf-text');
  var titleBox = document.getElementById('mf-title');
  var rangeBox = document.getElementById('mf-range');
  var loading = document.getElementById('mf-loading');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-mf-tab]'));
  var sizeBtns = Array.prototype.slice.call(document.querySelectorAll('[data-mf-size]'));
  var contBox = document.getElementById('mf-cont');
  var contBtn = document.getElementById('mf-cont-btn');
  var contWhere = document.getElementById('mf-cont-where');

  var Q = null;
  var mode = 'surah';
  var size = 1.45;

  /* ---------- حجم الخط ---------- */
  try {
    var saved = parseFloat(localStorage.getItem(SIZE_KEY));
    if (saved >= 1 && saved <= 3) size = saved;
  } catch (e) { /* التخزين غير متاح */ }

  function applySize() {
    textBox.style.setProperty('--mf-size', size.toFixed(2) + 'rem');
    try { localStorage.setItem(SIZE_KEY, String(size)); } catch (e) { /* التخزين غير متاح */ }
  }

  sizeBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var step = Number(b.getAttribute('data-mf-size'));
      size = Math.min(3, Math.max(1, +(size + step * 0.12).toFixed(2)));
      applySize();
    });
  });

  /* ---------- بيانات القرآن ---------- */
  function loadData(done) {
    if (Q) { done(); return; }
    var s = document.createElement('script');
    s.src = DATA_URL;
    s.onload = function () {
      Q = window.QURAN;
      done();
    };
    s.onerror = function () {
      loading.textContent = 'تعذّر تحميل النص. جرّب تحديث الصفحة.';
    };
    document.head.appendChild(s);
  }

  /* فهرس الآيات: بداية كل سورة في المصفوفة العامة */
  var start = [];
  function starts() {
    if (start.length) return start;
    var acc = 0;
    for (var i = 0; i < Q.counts.length; i++) { start.push(acc); acc += Q.counts[i]; }
    return start;
  }

  function juzRange(j) {
    var from = juzStart(j);
    var to = (j < 30) ? juzStart(j + 1) - 1 : 6235;
    return [from, to];
  }

  function juzStart(j) {
    var s = Q.juz[j - 1];
    return starts()[s[0] - 1] + (s[1] - 1);
  }

  function surahOf(flat) {
    var st = starts();
    for (var i = 113; i >= 0; i--) if (flat >= st[i]) return i + 1;
    return 1;
  }

  /* ---------- الفهرس ---------- */
  function renderIndex() {
    var html = '';
    if (mode === 'surah') {
      for (var i = 0; i < 114; i++) {
        html += '<button type="button" class="mf-item" data-open-surah="' + (i + 1) + '">' +
          '<span class="mf-num">' + ar(i + 1) + '</span>' +
          '<span><span class="mf-item-name">' + Q.names[i] + '</span>' +
          '<span class="mf-item-meta">' + ar(Q.counts[i]) + ' آية</span></span></button>';
      }
    } else {
      for (var j = 1; j <= 30; j++) {
        var s0 = Q.juz[j - 1][0];
        html += '<button type="button" class="mf-item" data-open-juz="' + j + '">' +
          '<span class="mf-num">' + ar(j) + '</span>' +
          '<span><span class="mf-item-name">الجزء ' + ar(j) + '</span>' +
          '<span class="mf-item-meta">يبدأ من ' + Q.names[s0 - 1] + '</span></span></button>';
      }
    }
    indexBox.innerHTML = html;
    indexBox.hidden = false;
    reader.hidden = true;
    loading.hidden = true;
    document.body.classList.remove('mf-reading');
    autoBox.hidden = true;
    setAuto(false);
  }

  indexBox.addEventListener('click', function (event) {
    var b = event.target.closest('[data-open-surah],[data-open-juz]');
    if (!b) return;
    if (b.hasAttribute('data-open-surah')) location.hash = '#/s/' + b.getAttribute('data-open-surah');
    else location.hash = '#/j/' + b.getAttribute('data-open-juz');
  });

  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      mode = t.getAttribute('data-mf-tab');
      tabs.forEach(function (x) { x.setAttribute('aria-pressed', String(x === t)); });
      location.hash = '';
      renderIndex();
    });
  });

  /* ---------- القراءة ---------- */
  function basmalaHtml(s) {
    if (s === 1 || s === 9) return '';
    return '<span class="mf-basmala">' + Q.basmala + '</span>';
  }

  function ayahHtml(s, a, txt) {
    return '<span class="mf-ayah" id="a' + s + '-' + a + '" data-s="' + s + '" data-a="' + a + '">' +
      txt + ' <span class="mf-mark-ayah">' + ar(a) + '</span></span> ';
  }

  function renderSurah(s, jumpTo) {
    var st = starts();
    var from = st[s - 1];
    var to = from + Q.counts[s - 1] - 1;
    var html = basmalaHtml(s);
    for (var i = from; i <= to; i++) {
      html += ayahHtml(s, i - from + 1, Q.ayahs[i]);
    }
    textBox.innerHTML = html;
    titleBox.textContent = 'سورة ' + Q.names[s - 1];
    rangeBox.textContent = ar(Q.counts[s - 1]) + ' آية · الجزء ' + ar(juzOf(from));
    showReader(jumpTo);
  }

  function renderJuz(j, jumpTo) {
    var r = juzRange(j);
    var html = '';
    var lastS = 0;
    for (var i = r[0]; i <= r[1]; i++) {
      var s = surahOf(i);
      var a = i - starts()[s - 1] + 1;
      if (s !== lastS) {
        html += '<div class="mf-sura-head">سورة ' + Q.names[s - 1] + '</div>' + basmalaHtml(s);
        lastS = s;
      }
      html += ayahHtml(s, a, Q.ayahs[i]);
    }
    textBox.innerHTML = html;
    titleBox.textContent = 'الجزء ' + ar(j);
    rangeBox.textContent = 'من ' + Q.names[surahOf(r[0]) - 1] + ' إلى ' + Q.names[surahOf(r[1]) - 1];
    showReader(jumpTo);
  }

  function juzOf(flat) {
    var j = 1;
    for (var k = 1; k <= 30; k++) if (flat >= juzStart(k)) j = k;
    return j;
  }

  function showReader(jumpTo) {
    loading.hidden = true;
    indexBox.hidden = true;
    reader.hidden = false;
    document.body.classList.add('mf-reading');
    autoBox.hidden = false;
    applySize();
    if (jumpTo) {
      var el = document.getElementById('a' + jumpTo[0] + '-' + jumpTo[1]);
      if (el) {
        el.setAttribute('data-hl', '1');
        setTimeout(function () { el.scrollIntoView({ block: 'center' }); }, 60);
        return;
      }
    }
    window.scrollTo(0, 0);
    requestAnimationFrame(function () { window.scrollTo(0, 0); });
  }

  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    var m = h.match(/^([sj])\/(\d+)$/);
    if (!m) {
      renderIndex();
      window.scrollTo({ top: 0 });
      return;
    }
    var n = Number(m[2]);
    if (m[1] === 's' && n >= 1 && n <= 114) renderSurah(n, pendingJump);
    else if (m[1] === 'j' && n >= 1 && n <= 30) renderJuz(n, pendingJump);
    else renderIndex();
    pendingJump = null;
  }

  var pendingJump = null;

  window.addEventListener('hashchange', route);

  function goIndex() {
    location.hash = '';
    if (!location.hash) renderIndex();
  }
  document.getElementById('mf-back').addEventListener('click', goIndex);
  document.getElementById('mf-back2').addEventListener('click', goIndex);

  /* ---------- حفظ الموضع ---------- */
  function readMark() {
    try {
      var v = JSON.parse(localStorage.getItem(MARK_KEY) || 'null');
      if (v && v.s >= 1 && v.s <= 114 && v.a >= 1) return v;
    } catch (e) { /* التخزين غير متاح */ }
    return null;
  }

  function saveMark(s, a) {
    try { localStorage.setItem(MARK_KEY, JSON.stringify({ s: s, a: a, t: Date.now() })); } catch (e) { /* التخزين غير متاح */ }
    paintContinue();
  }

  function paintContinue() {
    var m = readMark();
    if (!m || !Q) { contBox.hidden = true; return; }
    contWhere.textContent = '— ' + Q.names[m.s - 1] + '، الآية ' + ar(m.a);
    contBox.hidden = false;
  }

  contBtn.addEventListener('click', function () {
    var m = readMark();
    if (!m) return;
    pendingJump = [m.s, m.a];
    if (location.hash === '#/s/' + m.s) renderSurah(m.s, pendingJump);
    else location.hash = '#/s/' + m.s;
  });

  document.getElementById('mf-mark').addEventListener('click', function () {
    var top = topAyah();
    if (top) saveMark(top[0], top[1]);
  });

  function topAyah() {
    var nodes = textBox.querySelectorAll('.mf-ayah');
    if (!nodes.length) return null;
    var limit = 120;
    for (var i = 0; i < nodes.length; i++) {
      var r = nodes[i].getBoundingClientRect();
      if (r.bottom > limit) {
        return [Number(nodes[i].getAttribute('data-s')), Number(nodes[i].getAttribute('data-a'))];
      }
    }
    return null;
  }

  var lastSaved = '';
  var saveTimer = null;
  window.addEventListener('scroll', function () {
    if (reader.hidden || !Q) return;
    if (saveTimer) return;
    saveTimer = setTimeout(function () {
      saveTimer = null;
      var t = topAyah();
      if (!t) return;
      var key = t[0] + ':' + t[1];
      if (key === lastSaved) return;
      lastSaved = key;
      try { localStorage.setItem(MARK_KEY, JSON.stringify({ s: t[0], a: t[1], t: Date.now() })); } catch (e) { /* التخزين غير متاح */ }
    }, 900);
  });

  /* ---------- التمرير التلقائي ---------- */
  var SPEEDS = [10, 18, 28, 42, 60];
  var SPEED_NAMES = ['بطيء جدًا', 'بطيء', 'متوسط', 'سريع', 'سريع جدًا'];
  var autoBox = document.getElementById('mf-auto');
  var autoToggle = document.getElementById('mf-auto-toggle');
  var speedLabel = document.getElementById('mf-speed-label');
  var speedBtns = Array.prototype.slice.call(document.querySelectorAll('[data-mf-speed]'));
  var level = 2;
  var autoOn = false;
  var rafId = null;
  var lastT = 0;
  var acc = 0;

  try {
    var lv = parseInt(localStorage.getItem('talawat-mushaf-speed'), 10);
    if (lv >= 0 && lv <= 4) level = lv;
  } catch (e) { /* التخزين غير متاح */ }

  function paintSpeed() {
    speedLabel.textContent = SPEED_NAMES[level];
    try { localStorage.setItem('talawat-mushaf-speed', String(level)); } catch (e) { /* التخزين غير متاح */ }
  }

  speedBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      level = Math.min(4, Math.max(0, level + Number(b.getAttribute('data-mf-speed'))));
      paintSpeed();
    });
  });

  function tick(t) {
    if (!autoOn) return;
    if (!lastT) { lastT = t; acc = window.scrollY; }
    var dt = (t - lastT) / 1000;
    lastT = t;
    if (dt > 0.2) dt = 0.2;
    acc += SPEEDS[level] * dt;
    var target = Math.round(acc);
    if (target > window.scrollY) window.scrollTo(0, target);
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) { setAuto(false); return; }
    rafId = requestAnimationFrame(tick);
  }

  function setAuto(on) {
    autoOn = on;
    autoToggle.setAttribute('aria-pressed', String(on));
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    lastT = 0;
    acc = window.scrollY;
    if (on) rafId = requestAnimationFrame(tick);
  }

  autoToggle.addEventListener('click', function () { setAuto(!autoOn); });
  ['wheel', 'touchstart'].forEach(function (ev) {
    window.addEventListener(ev, function () { if (autoOn) setAuto(false); }, { passive: true });
  });
  paintSpeed();

  /* ---------- الإقلاع ---------- */
  loadData(function () {
    starts();
    paintContinue();
    route();
  });

  /* ---------- تنبيه الأوفلاين والتركيب ---------- */
  var offlineBox = document.getElementById('mf-offline');
  var installBtn = document.getElementById('mf-offline-install');
  var offlineClose = document.getElementById('mf-offline-close');
  var OFFLINE_KEY = 'talawat-offline-note';
  var deferredPrompt = null;

  function installed() {
    if (window.navigator.standalone === true) return true;
    return !!(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  }

  function noteDismissed() {
    try { return localStorage.getItem(OFFLINE_KEY) === '1'; } catch (e) { return false; }
  }

  if (offlineBox) {
    if (!installed() && !noteDismissed()) offlineBox.hidden = false;

    window.addEventListener('beforeinstallprompt', function (event) {
      event.preventDefault();
      deferredPrompt = event;
      if (installBtn && !installed()) installBtn.hidden = false;
    });

    if (installBtn) {
      installBtn.addEventListener('click', function () {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        var choice = deferredPrompt.userChoice;
        deferredPrompt = null;
        installBtn.hidden = true;
        if (choice && choice.then) choice.then(function () { /* لا يهم */ });
      });
    }

    if (offlineClose) {
      offlineClose.addEventListener('click', function () {
        offlineBox.hidden = true;
        try { localStorage.setItem(OFFLINE_KEY, '1'); } catch (e) { /* التخزين غير متاح */ }
      });
    }

    window.addEventListener('appinstalled', function () { offlineBox.hidden = true; });
  }

  /* تسجيل عامل الخدمة هنا كمان: اللي بيفتح المصحف على طول يشتغل عنده أوفلاين. */
  var swOk = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if ('serviceWorker' in navigator && swOk) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () { /* لا يهم */ });
    });
  }
})();
