/* تلاوات الشيخ عبد الحميد زايد — سكربت الصفحة.
   لا يعتمد على أي مكتبة أو شبكة: يعمل بفتح index.html مباشرة. */
(function () {
  'use strict';

  var RECITER = 'الشيخ عبد الحميد زايد';

  // مرتّبة بترتيب المصحف. لكل تلاوة: اسم السورة، ورقمها، ونطاق الآيات، ومدتها بالثواني، وملفها.
  var TRACKS = [
    { surah: 'النساء',    number:  4, from: 105, to: 113, seconds:  226, file: 'audio/nisa-105-113.mp3' },
    { surah: 'المائدة',   number:  5, from:  18, to:  32, seconds:  494, file: 'audio/maidah-18-32.mp3' },
    { surah: 'المائدة',   number:  5, from:  67, to:  81, seconds:  461, file: 'audio/maidah-67-81.mp3' },
    { surah: 'الأنعام',   number:  6, from:  12, to:  28, seconds:  349, file: 'audio/anam-12-28.mp3' },
    { surah: 'الأنعام',   number:  6, from:  59, to:  73, seconds:  452, file: 'audio/anam-59-73.mp3' },
    { surah: 'الأنعام',   number:  6, from:  93, to: 108, seconds:  461, file: 'audio/anam-93-108.mp3' },
    { surah: 'الأعراف',   number:  7, from:  37, to:  51, seconds:  495, file: 'audio/araf-37-51.mp3' },
    { surah: 'الأعراف',   number:  7, from:  40, to:  53, seconds:  399, file: 'audio/araf-40-53.mp3' },
    { surah: 'الأعراف',   number:  7, from:  50, to:  57, seconds:  324, file: 'audio/araf-50-57.mp3' },
    { surah: 'الأعراف',   number:  7, from: 179, to: 188, seconds:  268, file: 'audio/araf-179-188.mp3' },
    { surah: 'التوبة',    number:  9, from:  34, to:  43, seconds:  390, file: 'audio/tawbah-34-43.mp3' },
    { surah: 'يونس',      number: 10, from:  17, to:  33, seconds:  631, file: 'audio/yunus-17-33.mp3' },
    { surah: 'هود',       number: 11, from:  96, to: 109, seconds:  289, file: 'audio/hud-96-109.mp3' },
    { surah: 'هود',       number: 11, from: 110, to: 117, seconds:  166, file: 'audio/hud-110-117.mp3' },
    { surah: 'إبراهيم',   number: 14, from:  28, to:  41, seconds:  331, file: 'audio/ibrahim-28-41.mp3' },
    { surah: 'إبراهيم',   number: 14, from:  42, to:  52, seconds:  255, file: 'audio/ibrahim-42-52.mp3' },
    { surah: 'الإسراء',   number: 17, from:   9, to:  24, seconds:  346, file: 'audio/isra-9-24.mp3' },
    { surah: 'الإسراء',   number: 17, from:   9, to:  27, seconds:  389, file: 'audio/isra-9-27.mp3' },
    { surah: 'الإسراء',   number: 17, from:  70, to:  85, seconds:  273, file: 'audio/isra-70-85.mp3' },
    { surah: 'الإسراء',   number: 17, from:  70, to:  96, seconds:  434, file: 'audio/isra-70-96.mp3' },
    { surah: 'الكهف',     number: 18, from:  30, to:  44, seconds:  304, file: 'audio/kahf-30-44.mp3' },
    { surah: 'الكهف',     number: 18, from:  45, to:  54, seconds:  273, file: 'audio/kahf-45-54.mp3' },
    { surah: 'مريم',      number: 19, from:  16, to:  50, seconds:  516, file: 'audio/maryam-16-50.mp3' },
    { surah: 'مريم',      number: 19, from:  59, to:  76, seconds:  274, file: 'audio/maryam-59-76.mp3' },
    { surah: 'مريم',      number: 19, from:  61, to:  98, seconds:  528, file: 'audio/maryam-61-98.mp3' },
    { surah: 'طه',        number: 20, from: 112, to: 135, seconds:  451, file: 'audio/taha-112-135.mp3' },
    { surah: 'الأنبياء',  number: 21, from:   1, to:  24, seconds:  365, file: 'audio/anbiya-1-24.mp3' },
    { surah: 'الأنبياء',  number: 21, from:  87, to:  94, seconds:  156, file: 'audio/anbiya-87-94.mp3' },
    { surah: 'الأنبياء',  number: 21, from:  94, to: 112, seconds:  371, file: 'audio/anbiya-94-112.mp3' },
    { surah: 'الأنبياء',  number: 21, from:  95, to: 104, seconds:  225, file: 'audio/anbiya-95-104.mp3' },
    { surah: 'المؤمنون',  number: 23, from:  97, to: 111, seconds:  281, file: 'audio/muminun-97-111.mp3' },
    { surah: 'النور',     number: 24, from:  34, to:  46, seconds:  438, file: 'audio/nur-34-46.mp3' },
    { surah: 'الفرقان',   number: 25, from:   1, to:  19, seconds:  494, file: 'audio/furqan-1-19.mp3' },
    { surah: 'الفرقان',   number: 25, from:  20, to:  44, seconds:  408, file: 'audio/furqan-20-44.mp3' },
    { surah: 'الفرقان',   number: 25, from:  71, to:  77, seconds:   95, file: 'audio/furqan-71-77.mp3' },
    { surah: 'الشعراء',   number: 26, from:  69, to: 104, seconds:  310, file: 'audio/shuara-69-104.mp3' },
    { surah: 'النمل',     number: 27, from:  54, to:  64, seconds:  307, file: 'audio/naml-54-64.mp3' },
    { surah: 'النمل',     number: 27, from:  87, to:  93, seconds:  158, file: 'audio/naml-87-93.mp3' },
    { surah: 'الروم',     number: 30, from:  41, to:  50, seconds:  220, file: 'audio/rum-41-50.mp3' },
    { surah: 'الروم',     number: 30, from:  50, to:  60, seconds:  204, file: 'audio/rum-50-60.mp3' },
    { surah: 'لقمان',     number: 31, from:  22, to:  34, seconds:  305, file: 'audio/luqman-22-34.mp3' },
    { surah: 'الأحزاب',   number: 33, from:  59, to:  73, seconds:  309, file: 'audio/ahzab-59-73.mp3' },
    { surah: 'فاطر',      number: 35, from:   1, to:  10, seconds:  259, file: 'audio/fatir-1-10.mp3' },
    { surah: 'فاطر',      number: 35, from:  11, to:  18, seconds:  242, file: 'audio/fatir-11-18.mp3' },
    { surah: 'فاطر',      number: 35, from:  19, to:  28, seconds:  173, file: 'audio/fatir-19-28.mp3' },
    { surah: 'فاطر',      number: 35, from:  29, to:  45, seconds:  511, file: 'audio/fatir-29-45.mp3' },
    { surah: 'يس',        number: 36, from:  18, to:  40, seconds:  379, file: 'audio/yasin-18-40.mp3' },
    { surah: 'يس',        number: 36, from:  36, to:  70, seconds:  480, file: 'audio/yasin-36-70.mp3' },
    { surah: 'الصافات',   number: 37, from:  39, to: 182, seconds: 1063, file: 'audio/saffat-39-182.mp3' },
    { surah: 'الصافات',   number: 37, from: 123, to: 182, seconds:  494, file: 'audio/saffat-123-182.mp3' },
    { surah: 'ص',         number: 38, from:  27, to:  44, seconds:  274, file: 'audio/sad-27-44.mp3' },
    { surah: 'ص',         number: 38, from:  45, to:  64, seconds:  253, file: 'audio/sad-45-64.mp3' },
    { surah: 'الزمر',     number: 39, from:   8, to:  26, seconds:  504, file: 'audio/zumar-8-26.mp3' },
    { surah: 'الزمر',     number: 39, from:  68, to:  75, seconds:  238, file: 'audio/zumar-68-75.mp3' },
    { surah: 'غافر',      number: 40, from:   1, to:  20, seconds:  476, file: 'audio/ghafir-1-20.mp3' },
    { surah: 'فصلت',      number: 41, from:  19, to:  36, seconds:  370, file: 'audio/fussilat-19-36.mp3' },
    { surah: 'فصلت',      number: 41, from:  39, to:  54, seconds:  496, file: 'audio/fussilat-39-54-b.mp3' },
    { surah: 'فصلت',      number: 41, from:  45, to:  51, seconds:  174, file: 'audio/fussilat-45-51.mp3' },
    { surah: 'الدخان',    number: 44, from:  38, to:  59, seconds:  210, file: 'audio/dukhan-38-59.mp3' },
    { surah: 'الجاثية',   number: 45, from:  12, to:  27, seconds:  352, file: 'audio/jathiya-12-27.mp3' },
    { surah: 'الفتح',     number: 48, from:  27, to:  29, seconds:  148, file: 'audio/fath-27-29.mp3' },
    { surah: 'ق',         number: 50, from:   1, to:  35, seconds:  569, file: 'audio/qaf-1-35.mp3' },
    { surah: 'الرحمن',    number: 55, from:   1, to:  25, seconds:  201, file: 'audio/rahman-1-25.mp3' },
    { surah: 'الرحمن',    number: 55, from:  26, to:  46, seconds:  236, file: 'audio/rahman-26-46.mp3' },
    { surah: 'الواقعة',   number: 56, from:  41, to:  74, seconds:  338, file: 'audio/waqia-41-74.mp3' },
    { surah: 'الواقعة',   number: 56, from:  75, to:  96, seconds:  229, file: 'audio/waqia-75-96.mp3' },
    { surah: 'الحديد',    number: 57, from:  11, to:  17, seconds:  235, file: 'audio/hadid-11-17.mp3' },
    { surah: 'الحديد',    number: 57, from:  18, to:  24, seconds:  285, file: 'audio/hadid-18-24.mp3' },
    { surah: 'التحريم',   number: 66, from:   6, to:  12, seconds:  231, file: 'audio/tahrim-6-12.mp3' },
    { surah: 'الحاقة',    number: 69, from:   1, to:  24, seconds:  196, file: 'audio/haqqah-b.mp3' },
    { surah: 'الحاقة',    number: 69, from:  19, to:  37, seconds:  212, file: 'audio/haqqah-19-37.mp3' },
    { surah: 'الحاقة',    number: 69, from:  25, to:  43, seconds:  130, file: 'audio/haqqah-a.mp3' },
    { surah: 'نوح',       number: 71, from:  17, to:  28, seconds:  157, file: 'audio/nuh-zayed.mp3' },
  ];

  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(value) {
    return String(value).replace(/[0-9]/g, function (d) { return AR[Number(d)]; });
  }
  function clock(seconds) {
    var total = Math.max(0, Math.floor(seconds || 0));
    var minutes = Math.floor(total / 60);
    return ar(minutes) + ':' + ar(String(total % 60).padStart(2, '0'));
  }
  function fileName(track) {
    return 'سورة ' + track.surah + ' - الآيات ' + ar(track.from) + ' إلى ' + ar(track.to) + '.mp3';
  }

  // البلايستات: كل بلايست له اسم وعنوان، وإما قائمة تلاوات أو رسالة «قريبًا».
  var PLAYLISTS = [
    { id: 'rawae', name: 'الروائع', heading: 'التلاوات', tracks: TRACKS },
    { id: 'videos', name: 'الفيديوهات', heading: 'الفيديوهات', soon: 'سيتم إضافة الفيديوهات قريبًا' },
    { id: 'full', name: 'السور الكاملة', heading: 'السور الكاملة', soon: 'سيتم إضافة السور الكاملة قريبًا' },
    { id: 'adhan', name: 'الأذان', heading: 'الأذان', soon: 'سيتم إضافة الأذان قريبًا' }
  ];
  var active = PLAYLISTS[0];

  var grid = document.getElementById('grid');
  var empty = document.getElementById('empty');
  var count = document.getElementById('count');
  var search = document.getElementById('search');
  var heroPlay = document.getElementById('hero-play');
  var sectionTitle = document.getElementById('section-title');
  var searchBox = document.getElementById('search-box');
  var panel = document.getElementById('library-panel');
  var library = document.getElementById('library');
  var soon = document.getElementById('soon');
  var soonText = document.getElementById('soon-text');

  var player = document.getElementById('player');
  var audio = document.getElementById('audio');
  var plTitle = document.getElementById('pl-title');
  var plRange = document.getElementById('pl-range');
  var plStatus = document.getElementById('pl-status');
  var plCur = document.getElementById('pl-cur');
  var plDur = document.getElementById('pl-dur');
  var plSeek = document.getElementById('pl-seek');
  var plToggle = document.getElementById('pl-toggle');
  var plPrev = document.getElementById('pl-prev');
  var plNext = document.getElementById('pl-next');
  var plDl = document.getElementById('pl-dl');
  var plClose = document.getElementById('pl-close');

  var current = -1;
  var cards = [];
  var seeking = false;

  /* ---------- بناء البطاقات ---------- */
  function buildCard(track, index) {
    var card = document.createElement('article');
    card.className = 'card';

    var top = document.createElement('div');
    top.className = 'card-top';

    var title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = 'سورة ' + track.surah;

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'card-play';
    button.setAttribute('aria-label', 'تشغيل سورة ' + track.surah);
    button.innerHTML =
      '<svg class="ico-play" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.5v13l10.5-6.5z"/></svg>' +
      '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>';
    button.querySelector('.eq').style.display = 'none';
    button.addEventListener('click', function () {
      if (current === index) toggle();
      else play(index);
    });

    top.appendChild(title);
    top.appendChild(button);

    var range = document.createElement('p');
    range.className = 'card-range';
    range.innerHTML = 'الآيات <bdi>' + ar(track.from) + '</bdi> إلى <bdi>' + ar(track.to) + '</bdi>';

    var foot = document.createElement('div');
    foot.className = 'card-foot';

    var time = document.createElement('span');
    time.className = 'card-time';
    time.textContent = clock(track.seconds);

    var dl = document.createElement('a');
    dl.className = 'card-dl';
    dl.href = track.file;
    dl.setAttribute('download', fileName(track));
    dl.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 4v9m0 0 3.5-3.5M12 13 8.5 9.5M5 17.5h14"/></svg>' +
      '<span>تحميل</span>';

    foot.appendChild(time);
    foot.appendChild(dl);

    card.appendChild(top);
    card.appendChild(range);
    card.appendChild(foot);

    return { el: card, button: button };
  }

  function render() {
    grid.innerHTML = '';
    cards = [];
    var tracks = active.tracks || [];
    if (tracks.length) {
      cards = tracks.map(function (track, index) {
        var built = buildCard(track, index);
        grid.appendChild(built.el);
        return built;
      });
    }
    paint();
  }

  /* ---------- البلايستات ---------- */
  function setPlaylist(id) {
    var picked = null;
    PLAYLISTS.forEach(function (item) { if (item.id === id) picked = item; });
    if (!picked) return;
    active = picked;

    var tracks = picked.tracks || [];
    var hasTracks = tracks.length > 0;

    library.hidden = false;
    panel.setAttribute('aria-label', picked.heading);
    sectionTitle.textContent = picked.heading;
    count.hidden = !hasTracks;
    count.textContent = hasTracks ? ar(tracks.length) + ' تلاوة' : '';
    searchBox.hidden = !hasTracks;
    grid.hidden = !hasTracks;
    empty.hidden = true;
    soon.hidden = hasTracks;
    soonText.textContent = hasTracks ? '' : picked.soon;
    search.value = '';

    var cardMeta = document.querySelector('[data-open-playlist="' + picked.id + '"] [data-card-meta]');
    if (cardMeta) cardMeta.textContent = ar(tracks.length) + ' تلاوة';

    render();

    if (library.scrollIntoView) {
      library.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ---------- حالة الأزرار ---------- */
  function paint() {
    var playing = current >= 0 && !audio.paused;
    cards.forEach(function (card, index) {
      var isCurrent = index === current;
      card.el.classList.toggle('is-current', isCurrent);
      var icon = card.button.querySelector('.ico-play');
      var eq = card.button.querySelector('.eq');
      icon.style.display = isCurrent && playing ? 'none' : '';
      eq.style.display = isCurrent && playing ? 'flex' : 'none';
      card.button.setAttribute('aria-label',
        (isCurrent && playing ? 'إيقاف مؤقت لسورة ' : 'تشغيل سورة ') + active.tracks[index].surah);
    });
    player.classList.toggle('is-playing', playing);
    plToggle.setAttribute('aria-label', playing ? 'إيقاف مؤقت' : 'تشغيل');
  }

  /* ---------- التشغيل ---------- */
  function play(index) {
    var track = (active.tracks || [])[index];
    if (!track) return;
    current = index;

    plStatus.textContent = '';
    player.hidden = false;
    document.body.classList.add('has-player');
    plTitle.textContent = 'سورة ' + track.surah;
    plRange.textContent = 'الآيات ' + ar(track.from) + ' إلى ' + ar(track.to);
    plDl.href = track.file;
    plDl.setAttribute('download', fileName(track));
    plDur.textContent = clock(track.seconds);
    plCur.textContent = '٠:٠٠';
    plSeek.value = 0;
    plSeek.style.setProperty('--fill', '0%');

    if ('mediaSession' in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: 'سورة ' + track.surah,
        artist: RECITER,
        album: 'الآيات ' + ar(track.from) + ' إلى ' + ar(track.to)
      });
    }

    audio.src = track.file;
    var started = audio.play();
    if (started && typeof started.catch === 'function') {
      started.catch(function () { plStatus.textContent = 'تعذّر بدء التشغيل، جرّب مرة أخرى.'; });
    }
    paint();
  }

  function toggle() {
    if (current < 0) return play(0);
    if (audio.paused) {
      var started = audio.play();
      if (started && typeof started.catch === 'function') {
        started.catch(function () { plStatus.textContent = 'تعذّر بدء التشغيل، جرّب مرة أخرى.'; });
      }
    } else {
      audio.pause();
    }
  }

  function step(delta) {
    if (current < 0) return play(0);
    var next = current + delta;
    if (next < 0) next = TRACKS.length - 1;
    if (next >= TRACKS.length) next = 0;
    play(next);
  }

  /* ---------- المشغّل ---------- */
  plToggle.addEventListener('click', toggle);
  plPrev.addEventListener('click', function () { step(-1); });
  plNext.addEventListener('click', function () { step(1); });
  plClose.addEventListener('click', function () {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    player.hidden = true;
    document.body.classList.remove('has-player');
    current = -1;
    paint();
  });

  audio.addEventListener('play', function () {
    plStatus.textContent = '';
    paint();
  });
  audio.addEventListener('pause', paint);
  audio.addEventListener('ended', function () { step(1); });
  audio.addEventListener('error', function () {
    if (current >= 0) plStatus.textContent = 'تعذّر تشغيل هذا الملف.';
  });

  audio.addEventListener('timeupdate', function () {
    if (seeking) return;
    var duration = audio.duration;
    if (!isFinite(duration) || duration <= 0) return;
    var ratio = audio.currentTime / duration;
    plSeek.value = Math.round(ratio * 1000);
    plSeek.style.setProperty('--fill', (ratio * 100).toFixed(2) + '%');
    plCur.textContent = clock(audio.currentTime);
  });

  plSeek.addEventListener('input', function () {
    seeking = true;
    var ratio = Number(plSeek.value) / 1000;
    plSeek.style.setProperty('--fill', (ratio * 100).toFixed(2) + '%');
    var duration = audio.duration;
    if (isFinite(duration) && duration > 0) plCur.textContent = clock(ratio * duration);
  });
  plSeek.addEventListener('change', function () {
    var duration = audio.duration;
    if (isFinite(duration) && duration > 0) audio.currentTime = (Number(plSeek.value) / 1000) * duration;
    seeking = false;
  });

  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.setActionHandler('play', function () { toggle(); });
      navigator.mediaSession.setActionHandler('pause', function () { audio.pause(); });
      navigator.mediaSession.setActionHandler('previoustrack', function () { step(-1); });
      navigator.mediaSession.setActionHandler('nexttrack', function () { step(1); });
    } catch (error) { /* المتصفح لا يدعم بعض الأوامر */ }
  }

  /* ---------- البحث ---------- */
  function normalize(text) {
    return String(text)
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/^سور[هة]\s+/, '')
      .trim();
  }
  search.addEventListener('input', function () {
    var query = normalize(search.value);
    var shown = 0;
    cards.forEach(function (card, index) {
      var hit = !query || normalize(active.tracks[index].surah).indexOf(query) !== -1;
      card.el.hidden = !hit;
      if (hit) shown += 1;
    });
    empty.hidden = shown !== 0;
  });

  /* ---------- المظهر ---------- */
  var THEMES = ['paper', 'olive', 'night'];
  var themeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-theme-btn]'));
  var META_COLORS = { paper: '#f4ecdd', olive: '#0f2721', night: '#0d0e12' };

  function applyTheme(name) {
    if (THEMES.indexOf(name) === -1) name = 'paper';
    document.documentElement.setAttribute('data-theme', name);
    themeButtons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-theme-btn') === name));
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', META_COLORS[name]);
    try { localStorage.setItem('talawat-theme', name); } catch (error) { /* التخزين غير متاح */ }
  }

  // رابط بمتغيّر ?theme=night يفتح الصفحة بالمظهر المطلوب، ويُحفظ بعدها على الجهاز.
  var wanted = 'paper';
  try { wanted = new URLSearchParams(location.search).get('theme') || localStorage.getItem('talawat-theme') || 'paper'; } catch (error) { /* التخزين غير متاح */ }
  applyTheme(wanted);

  themeButtons.forEach(function (button) {
    button.addEventListener('click', function () { applyTheme(button.getAttribute('data-theme-btn')); });
  });

  /* ---------- تشغيل سريع من الواجهة ---------- */
  /* ---------- بطاقات البلايستات في أعلى الصفحة ---------- */
  var plCards = Array.prototype.slice.call(document.querySelectorAll('[data-open-playlist]'));

  function playlistById(id) {
    var found = null;
    PLAYLISTS.forEach(function (item) { if (item.id === id) found = item; });
    return found;
  }

  plCards.forEach(function (card) {
    card.addEventListener('click', function () {
      setPlaylist(card.getAttribute('data-open-playlist'));
    });
  });

  /* ---------- روابط تفتح الروائع ---------- */
  var browseLinks = Array.prototype.slice.call(document.querySelectorAll('[data-open-rawae]'));
  browseLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      setPlaylist('rawae');
    });
  });

  heroPlay.addEventListener('click', function () { setPlaylist('rawae'); play(0); });

  /* الصفحة تبدأ فاضية: مفيش تلاوات غير لما الزائر يختار بلايست. */
  paint();
})();
