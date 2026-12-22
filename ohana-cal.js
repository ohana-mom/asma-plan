/* أوهانا — كلندر السنة + قايمة المناسبات
   ------------------------------------------------------------------
   بيرسم في هولدين جوه قسم «سنوي»:
   • #ohana-cal-mount  → الكلندر (فوق خالص، قبل «أهداف السنة»)
   • #ohana-cal-list   → قايمة المناسبات (تحت «أهداف السنة» و«حاجتك إنتِ»)
   الألوان والخطوط كلها من متغيّرات الموقع نفسها، فدارك ولايت بيشتغلوا لوحدهم.
   البيانات في occasions.js.
   ------------------------------------------------------------------ */
(function () {
  'use strict';

  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var WEEK = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  var GROUPS = [
    { id: 'eg', name: 'مصر' },
    { id: 'gulf', name: 'الخليج' },
    { id: 'intl', name: 'عالمية' }
  ];
  var MIN_Y = 2026, MIN_M = 12, MAX_Y = 2027, MAX_M = 12;

  var state = { y: 2027, m: 1, sel: '', calOpen: false, calTouched: false, groups: { eg: false, gulf: false, intl: false } };
  var cal = null, lst = null;

  function ar(v) { return String(v).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(y, m, d) { return y + '-' + pad(m) + '-' + pad(d); }
  function todayIso() {
    var t = new Date();
    return iso(t.getFullYear(), t.getMonth() + 1, t.getDate());
  }
  function mk(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var BY_DATE = {};
  (window.OHANA_OCCASIONS || []).forEach(function (e) {
    (BY_DATE[e.date] = BY_DATE[e.date] || []).push(e);
  });
  function dayEvents(key) { return BY_DATE[key] || []; }

  /* ============ الكلندر ============ */
  function buildCal(host) {
    host.textContent = '';
    var card = mk('section', 'ocal ocal-calcard' + (state.calOpen ? ' is-open' : ''));
    card.setAttribute('aria-label', 'كلندر السنة');

    var head = mk('button', 'ocal-lhead');
    head.type = 'button';
    head.setAttribute('aria-expanded', state.calOpen ? 'true' : 'false');
    head.setAttribute('aria-controls', 'ocal-cal-body');
    var ic = mk('span', 'ocal-h-ic');
    ic.setAttribute('aria-hidden', 'true');
    ic.innerHTML = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="3"></rect><path d="M8 3.5v3M16 3.5v3M3.5 10h17"></path><path d="M8.2 14h.1M12 14h.1M15.8 14h.1M8.2 17h.1M12 17h.1"></path></svg>';
    var ttl = mk('span', 'ocal-lt', 'كلندر السنة');
    var right = mk('span', 'ocal-gright');
    var chev = mk('span', 'ocal-lchev');
    chev.setAttribute('aria-hidden', 'true');
    chev.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9.5l6 6 6-6"></path></svg>';
    right.appendChild(chev);
    head.appendChild(ic);
    head.appendChild(ttl);
    head.appendChild(right);
    card.appendChild(head);

    var body = mk('div', 'ocal-cbody');
    body.id = 'ocal-cal-body';
    if (!state.calOpen) body.hidden = true;

    var nav = mk('div', 'ocal-nav');
    var prev = mk('button', 'ocal-arrow');
    prev.type = 'button';
    prev.setAttribute('aria-label', 'الشهر اللي فات');
    prev.textContent = '›';
    var next = mk('button', 'ocal-arrow');
    next.type = 'button';
    next.setAttribute('aria-label', 'الشهر اللي جاي');
    next.textContent = '‹';
    var label = mk('div', 'ocal-month');
    label.setAttribute('aria-live', 'polite');
    var todayBtn = mk('button', 'ocal-today', 'النهاردة');
    todayBtn.type = 'button';
    var mid = mk('div', 'ocal-nav-mid');
    mid.appendChild(label);
    mid.appendChild(todayBtn);
    nav.appendChild(prev);
    nav.appendChild(mid);
    nav.appendChild(next);
    body.appendChild(nav);

    var chips = mk('div', 'ocal-chips');
    chips.setAttribute('role', 'group');
    chips.setAttribute('aria-label', 'شهور السنة');
    for (var m = 1; m <= 12; m++) {
      (function (mm) {
        var b = mk('button', 'ocal-chip', MONTHS[mm - 1]);
        b.type = 'button';
        b.addEventListener('click', function () { state.m = mm; state.sel = ''; paint(); });
        chips.appendChild(b);
      })(m);
    }
    body.appendChild(chips);

    var grid = mk('div', 'ocal-grid');
    grid.setAttribute('role', 'grid');
    body.appendChild(grid);

    var day = mk('div', 'ocal-day');
    day.setAttribute('aria-live', 'polite');
    body.appendChild(day);

    var key = mk('div', 'ocal-key');
    var k1 = mk('span', 'ocal-key-i');
    k1.appendChild(mk('span', 'ocal-dot'));
    k1.appendChild(mk('span', '', 'عطلة رسمية'));
    var k2 = mk('span', 'ocal-key-i');
    k2.appendChild(mk('span', 'ocal-dot is-obs'));
    k2.appendChild(mk('span', '', 'مناسبة'));
    key.appendChild(k1);
    key.appendChild(k2);
    body.appendChild(key);

    card.appendChild(body);
    host.appendChild(card);

    cal = { head: head, title: ttl, body: body, prev: prev, next: next, label: label, chips: chips, grid: grid, day: day };

    head.addEventListener('click', function () {
      state.calOpen = !state.calOpen;
      if (state.calOpen && !state.calTouched) {
        var t = new Date();
        if (t.getFullYear() >= MIN_Y && t.getFullYear() <= MAX_Y) {
          state.y = t.getFullYear();
          state.m = t.getMonth() + 1;
          state.sel = '';
        }
        state.calTouched = true;
      }
      head.setAttribute('aria-expanded', state.calOpen ? 'true' : 'false');
      card.classList.toggle('is-open', state.calOpen);
      body.hidden = !state.calOpen;
      paintCal();
    });

    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    todayBtn.addEventListener('click', function () {
      var t = new Date();
      if (t.getFullYear() >= MIN_Y && t.getFullYear() <= MAX_Y) {
        state.y = t.getFullYear();
        state.m = t.getMonth() + 1;
        state.sel = todayIso();
        paint();
      }
    });
  }

  function step(dir) {
    var y = state.y, m = state.m + dir;
    if (m < 1) { m = 12; y--; }
    if (m > 12) { m = 1; y++; }
    if (y < MIN_Y || (y === MIN_Y && m < MIN_M)) return;
    if (y > MAX_Y || (y === MAX_Y && m > MAX_M)) return;
    state.y = y; state.m = m; state.sel = '';
    paint();
  }

  function paintCal() {
    if (!cal) return;
    var t = todayIso();

    cal.title.textContent = 'كلندر السنة ' + ar(state.y);
    cal.label.textContent = MONTHS[state.m - 1] + ' ' + ar(state.y);
    cal.prev.disabled = (state.y === MIN_Y && state.m === MIN_M);
    cal.next.disabled = (state.y === MAX_Y && state.m === MAX_M);

    for (var i = 0; i < cal.chips.children.length; i++) {
      cal.chips.children[i].setAttribute('aria-current', (i + 1) === state.m ? 'true' : 'false');
    }

    cal.grid.textContent = '';
    WEEK.forEach(function (w) { cal.grid.appendChild(mk('div', 'ocal-wd', w)); });
    var first = new Date(state.y, state.m - 1, 1);
    var offset = (first.getDay() + 1) % 7;
    var days = new Date(state.y, state.m, 0).getDate();
    for (var b = 0; b < offset; b++) cal.grid.appendChild(mk('div', 'ocal-d is-empty'));
    for (var d = 1; d <= days; d++) {
      (function (dd) {
        var key = iso(state.y, state.m, dd);
        var evs = dayEvents(key);
        var cell = mk('button', 'ocal-d');
        cell.type = 'button';
        cell.setAttribute('data-key', key);
        cell.appendChild(mk('span', 'ocal-dn', ar(dd)));
        var dots = mk('span', 'ocal-dots');
        var hasOff = evs.some(function (e) { return e.k === 'off'; });
        var hasObs = evs.some(function (e) { return e.k !== 'off'; });
        if (hasOff) dots.appendChild(mk('span', 'ocal-dot'));
        if (hasObs) dots.appendChild(mk('span', 'ocal-dot is-obs'));
        cell.appendChild(dots);
        if (key === t) cell.classList.add('is-today');
        if (key === state.sel) cell.classList.add('is-sel');
        cell.setAttribute('aria-label', evs.length
          ? ar(dd) + ' ' + MONTHS[state.m - 1] + ' — ' + evs.map(function (e) { return e.n; }).join('، ')
          : ar(dd) + ' ' + MONTHS[state.m - 1]);
        cell.addEventListener('click', function () {
          state.sel = (state.sel === key) ? '' : key;
          paint();
        });
        cal.grid.appendChild(cell);
      })(d);
    }

    cal.day.textContent = '';
    if (state.sel) {
      var evs2 = dayEvents(state.sel);
      var p = state.sel.split('-');
      var dh = mk('div', 'ocal-day-h');
      dh.appendChild(mk('strong', '', ar(+p[2]) + ' ' + MONTHS[+p[1] - 1] + ' ' + ar(+p[0])));
      cal.day.appendChild(dh);
      if (!evs2.length) {
        cal.day.appendChild(mk('p', 'ocal-empty', 'مفيش مناسبة في اليوم ده.'));
      } else {
        evs2.forEach(function (e) { cal.day.appendChild(eventCard(e)); });
      }
    }
  }

  function eventCard(e) {
    var card = mk('div', 'ocal-ev');
    var top = mk('div', 'ocal-ev-top');
    top.appendChild(mk('strong', 'ocal-ev-name', e.n));
    var tags = mk('span', 'ocal-tags');
    if (e.k === 'off') tags.appendChild(mk('span', 'ocal-badge is-off', 'عطلة رسمية'));
    else tags.appendChild(mk('span', 'ocal-badge', 'مناسبة'));
    if (e.c) tags.appendChild(mk('span', 'ocal-badge', e.c));
    if (e.x) tags.appendChild(mk('span', 'ocal-badge is-exp', 'متوقع'));
    top.appendChild(tags);
    card.appendChild(top);
    if (e.note) card.appendChild(mk('p', 'ocal-ev-note', e.note));
    var src = (window.OHANA_SOURCES || {})[e.s];
    if (src) {
      var a = document.createElement('a');
      a.className = 'ocal-src';
      a.href = src.u;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = 'المصدر: ' + src.n;
      card.appendChild(a);
    }
    return card;
  }

  /* ============ القايمة: ٣ مجموعات كل واحدة تتفتح لوحدها ============ */
  function buildList(host) {
    host.textContent = '';
    var card = mk('section', 'ocal ocal-listcard');
    card.setAttribute('aria-label', 'المناسبات');

    var head = mk('div', 'ocal-lh');
    var lt = mk('span', 'ocal-lt', 'المناسبات');
    head.appendChild(lt);
    card.appendChild(head);

    var wrap = mk('div', 'ocal-groups');
    GROUPS.forEach(function (g) {
      var sec = mk('div', 'ocal-group' + (state.groups[g.id] ? ' is-open' : ''));
      var btn = mk('button', 'ocal-lhead');
      btn.type = 'button';
      btn.setAttribute('aria-expanded', state.groups[g.id] ? 'true' : 'false');
      btn.setAttribute('aria-controls', 'ocal-g-' + g.id);
      btn.appendChild(mk('span', 'ocal-gname', g.name));
      var right = mk('span', 'ocal-gright');
      right.appendChild(mk('span', 'ocal-count', ''));
      var chev = mk('span', 'ocal-lchev');
      chev.setAttribute('aria-hidden', 'true');
      chev.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9.5l6 6 6-6"></path></svg>';
      right.appendChild(chev);
      btn.appendChild(right);
      sec.appendChild(btn);

      var body = mk('div', 'ocal-gbody');
      body.id = 'ocal-g-' + g.id;
      if (!state.groups[g.id]) body.hidden = true;
      sec.appendChild(body);

      btn.addEventListener('click', function () {
        state.groups[g.id] = !state.groups[g.id];
        btn.setAttribute('aria-expanded', state.groups[g.id] ? 'true' : 'false');
        sec.classList.toggle('is-open', state.groups[g.id]);
        body.hidden = !state.groups[g.id];
        paintList();
      });

      wrap.appendChild(sec);
    });
    card.appendChild(wrap);
    card.appendChild(mk('p', 'ocal-note', 'الكلندر بيغطي ٢٠٢٧ كامل، وباقي ٢٠٢٦ من ٢٢ ديسمبر. كل التواريخ هنا من مصادر رسمية أو موثوقة، ومصدر كل مناسبة مكتوب في تفاصيلها، والتواريخ الهجرية «متوقع» لأن الشهر بيتحدد برؤية الهلال.'));

    host.appendChild(card);
    lst = { title: lt, groups: wrap };
  }

  function paintList() {
    if (!lst) return;
    var yearRows = (window.OHANA_OCCASIONS || []).filter(function (e) { return e.date.slice(0, 4) === String(state.y); });
    lst.title.textContent = 'المناسبات ' + ar(state.y) + ' (' + ar(yearRows.length) + ')';

    [].slice.call(lst.groups.children).forEach(function (sec, i) {
      var g = GROUPS[i];
      var rows = yearRows.filter(function (e) { return e.g === g.id; });
      var countEl = sec.querySelector('.ocal-count');
      if (countEl) countEl.textContent = ar(rows.length);
      var body = sec.querySelector('.ocal-gbody');
      if (!body) return;
      body.textContent = '';
      if (!state.groups[g.id]) return;
      if (!rows.length) {
        body.appendChild(mk('p', 'ocal-empty', 'مفيش مناسبات مسجّلة هنا في السنة دي.'));
        return;
      }
      rows.forEach(function (e) {
        var r = mk('button', 'ocal-row');
        r.type = 'button';
        var p = e.date.split('-');
        r.appendChild(mk('span', 'ocal-row-date', ar(+p[2]) + ' ' + MONTHS[+p[1] - 1]));
        var mid = mk('span', 'ocal-row-mid');
        mid.appendChild(mk('span', 'ocal-row-name', e.n));
        if (e.c) mid.appendChild(mk('span', 'ocal-row-c', e.c));
        r.appendChild(mid);
        var tags = mk('span', 'ocal-tags');
        if (e.k === 'off') tags.appendChild(mk('span', 'ocal-badge is-off', 'عطلة رسمية'));
        else tags.appendChild(mk('span', 'ocal-badge', 'مناسبة'));
        if (e.x) tags.appendChild(mk('span', 'ocal-badge is-exp', 'متوقع'));
        r.appendChild(tags);
        r.addEventListener('click', function () {
          state.y = +p[0]; state.m = +p[1]; state.sel = e.date;
          paint();
          var host = document.getElementById('ohana-cal-mount');
          if (host && host.scrollIntoView) host.scrollIntoView({ block: 'start', behavior: 'smooth' });
        });
        body.appendChild(r);
      });
    });
  }

  function paint() { paintCal(); paintList(); }

  /* ============ التركيب ============ */
  function mount() {
    var a = document.getElementById('ohana-cal-mount');
    if (a && a.getAttribute('data-cal') !== '1') {
      a.setAttribute('data-cal', '1');
      buildCal(a);
      paintCal();
    }
    var b = document.getElementById('ohana-cal-list');
    if (b && b.getAttribute('data-cal') !== '1') {
      b.setAttribute('data-cal', '1');
      buildList(b);
      paintList();
    }
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    setTimeout(function () { queued = false; mount(); }, 120);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
  else schedule();
  try {
    new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  } catch (err) { /* fallback: يرسم عند التحميل بس */ }
})();
