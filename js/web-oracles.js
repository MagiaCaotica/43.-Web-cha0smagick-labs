/* web-oracles.js — 5 free web apps built on Cha0smagick app logic/data (2026-12-24):
 *  lunar  : AstroCore (Sol/Luna Meeus/ELP) — phases, sign, next new/full moon
 *  iching : 64 hexagrams from the Android I Ching app (data/oracle-iching.json)
 *  tarot  : 78 Rider-Waite cards + meanings + images from the Android app
 *  runes  : 24 Elder Futhark runes from VÖLVA's Rune.kt (data/oracle-runes.json)
 *  goetia : 72 spirits from the Goetic Altar app (data/oracle-goetia.json)
 * No dependencies. Everything runs in the browser.
 */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function rnd(n) {
    if (window.crypto && crypto.getRandomValues) { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
    return Math.floor(Math.random() * n);
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function fmtDate(d) { return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }); }
  function setShareText(text) {
    var el = $('#oracle-share-text'); if (el) el.textContent = text;
  }
  function copyText(text, btn) {
    var done = function () { if (btn) { var o = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = o; }, 1400); } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
    else { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); done(); }
  }
  var fetched = {};
  function loadJson(name) {
    if (!fetched[name]) fetched[name] = fetch('../data/' + name).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
    return fetched[name];
  }
  function errorBox(el, msg) { el.innerHTML = '<div class="oracle-error">' + esc(msg) + '</div>'; }

  /* ============================================================ LUNAR */
  var PHASES = [
    { n: 'New Moon', key: 'new', meaning: 'Reset and set one clear intention.', best: 'Naming the aim, starting a sigil, clearing the slate' },
    { n: 'Waxing Crescent', key: 'waxing-crescent', meaning: 'Take the first concrete step; feed the intention.', best: 'Small actions, study, first contact, planting' },
    { n: 'First Quarter', key: 'first-quarter', meaning: 'Decision point: push through the first resistance.', best: 'Action, commitment, breaking inertia' },
    { n: 'Waxing Gibbous', key: 'waxing-gibbous', meaning: 'Refine the work and keep momentum before the peak.', best: 'Editing, practice, strengthening the working' },
    { n: 'Full Moon', key: 'full', meaning: 'Peak charge and visibility: complete or release.', best: 'Charging tools, gratitude, closing a cycle' },
    { n: 'Waning Gibbous', key: 'waning-gibbous', meaning: 'Share what worked and integrate the lesson.', best: 'Teaching, reflection, giving back' },
    { n: 'Last Quarter', key: 'last-quarter', meaning: 'Cut what no longer serves; clear the space.', best: 'Banishing, decluttering, ending obligations' },
    { n: 'Waning Crescent', key: 'waning-crescent', meaning: 'Rest and let the cycle finish before the next seed.', best: 'Recovery, sleep, silence, closing the journal' }
  ];
  function lunarPhaseName(angle) {
    var a = core().norm360(angle);
    var idx = Math.floor(((a + 22.5) / 45)) % 8;
    return PHASES[idx];
  }
  function core() { return window.AstroCore; }
  function angleAt(jd) { var c = core(); return c.norm360(c.moonLongitude(jd) - c.sunLongitude(jd)); }
  function illumAt(angle) { return Math.round((1 - Math.cos(angle * Math.PI / 180)) / 2 * 100); }
  function nextPhaseJD(startJD, target) {
    var diff = function (a) { var d = ((a - target) % 360 + 360) % 360; return d > 180 ? d - 360 : d; };
    var prev = diff(angleAt(startJD)), jd = startJD;
    for (var i = 1; i <= 240; i++) { // 60 days in 6h steps
      var njd = startJD + i * 0.25, cur = diff(angleAt(njd));
      if (prev < 0 && cur >= 0) {
        var frac = -prev / (cur - prev || 1);
        return startJD + (i - 1) * 0.25 + frac * 0.25;
      }
      prev = cur;
    }
    return null;
  }
  function jdToDate(jd) { return new Date((jd - 2440587.5) * 86400000); }
  function renderLunar() {
    var root = $('#oracle-app'); if (!root) return;
    var c = core(); if (!c) { errorBox(root, 'Astro core failed to load.'); return; }
    var dateEl = $('#lunar-date'), btn = $('#lunar-go'), out = $('#lunar-result');
    if (!dateEl) return;
    var today = new Date();
    dateEl.value = today.toISOString().slice(0, 10);
    function run() {
      var val = dateEl.value || today.toISOString().slice(0, 10);
      var d = new Date(val + 'T12:00:00Z');
      var jd = c.julianDay(d);
      var angle = angleAt(jd), ph = lunarPhaseName(angle), pct = illumAt(angle);
      var moonLon = c.moonLongitude(jd), ms = c.signOf(moonLon), sunLon = c.sunLongitude(jd), ss = c.signOf(sunLon);
      var nNew = nextPhaseJD(jd, 0), nFull = nextPhaseJD(jd, 180);
      var nNewD = nNew ? fmtDate(jdToDate(nNew)) : '—', nFullD = nFull ? fmtDate(jdToDate(nFull)) : '—';
      var summary = ph.n + ' · ' + pct + '% illuminated · Moon in ' + ms.name + ' ' + c.fmtDeg(ms.degree) + ' (' + val + '). Next new moon: ' + nNewD + ' · next full moon: ' + nFullD + '.';
      out.innerHTML =
        '<div class="oracle-result-head"><div class="moon-meter" style="--lit:' + pct + '%" aria-hidden="true"><span>' + pct + '%</span></div>' +
        '<div><p class="oracle-kicker">' + esc(val) + ' · phase ' + esc(ph.n) + '</p><h3>' + esc(ph.n) + '</h3><p class="oracle-lead-sm">' + esc(ph.meaning) + '</p></div></div>' +
        '<div class="oracle-grid oracle-grid--4">' +
        '<div class="oracle-stat"><span>Illuminated</span><strong>' + pct + '%</strong></div>' +
        '<div class="oracle-stat"><span>Moon sign</span><strong>' + esc(ms.name) + ' ' + c.fmtDeg(ms.degree) + '</strong></div>' +
        '<div class="oracle-stat"><span>Sun sign</span><strong>' + esc(ss.name) + ' ' + c.fmtDeg(ss.degree) + '</strong></div>' +
        '<div class="oracle-stat"><span>Next new / full</span><strong>' + esc(nNewD) + ' / ' + esc(nFullD) + '</strong></div>' +
        '</div>' +
        '<div class="oracle-panel"><h4>Best use of this window</h4><p>' + esc(ph.best) + '.</p></div>' +
        '<div class="oracle-row"><button type="button" class="oracle-btn oracle-btn--ghost" id="lunar-copy">Copy this reading</button></div>' +
        '<p class="oracle-note">Computed with the Sol/Luna engine ported from the Natal Chart app (Meeus/ELP lunar terms). Phase times are approximate to a few hours; practical lunar work is inside that margin.</p>';
      setShareText(summary);
      var copyBtn = $('#lunar-copy'); if (copyBtn) copyBtn.addEventListener('click', function () { copyText(summary, copyBtn); });
    }
    btn.addEventListener('click', run);
    dateEl.addEventListener('change', run);
    run();
  }

  /* ============================================================ I CHING */
  function initIChing() {
    var root = $('#oracle-app'); if (!root) return;
    var btn = $('#iching-go'), out = $('#iching-result'), qEl = $('#iching-question');
    loadJson('oracle-iching.json').then(function (hex) {
      var byBin = {}; hex.forEach(function (h) { byBin[h.binary] = h; });
      function hexGlyph(bin) { // bottom-to-top binary -> unicode hexagram from King Wen id
        var h = byBin[bin]; return h ? String.fromCodePoint(0x4DC0 + (h.id - 1)) : '䷀';
      }
      function lineRows(lines) {
        var html = '<div class="iching-lines" aria-label="Six lines, bottom to top">';
        for (var i = lines.length - 1; i >= 0; i--) {
          var l = lines[i], yang = (l === 7 || l === 9), moving = (l === 6 || l === 9);
          html += '<div class="iching-line' + (yang ? ' is-yang' : ' is-yin') + (moving ? ' is-moving' : '') + '">' +
            (yang ? '<span class="bar"></span>' : '<span class="bar"></span><span class="bar"></span>') +
            '<em>' + (i + 1) + (moving ? ' · moving' : '') + '</em></div>';
        }
        return html + '</div>';
      }
      function run() {
        var lines = [];
        for (var i = 0; i < 6; i++) {
          var sum = 0; for (var k = 0; k < 3; k++) sum += rnd(2) ? 3 : 2;
          lines.push(sum);
        }
        var binary = lines.map(function (l) { return (l === 7 || l === 9) ? '1' : '0'; }).join('');
        var changed = lines.map(function (l) { return (l === 6 || l === 9) ? ((l === 6) ? '1' : '0') : ((l === 7 || l === 9) ? '1' : '0'); }).join('');
        var primary = byBin[binary], next = byBin[changed];
        var moved = lines.map(function (l, ix) { return (l === 6 || l === 9) ? ix + 1 : 0; }).filter(Boolean);
        var q = (qEl && qEl.value || '').trim();
        var html = '';
        if (q) html += '<p class="oracle-question">Question: “' + esc(q) + '”</p>';
        html += '<div class="iching-layout">' + lineRows(lines) + '<div class="iching-reading">';
        html += '<p class="oracle-kicker">Primary hexagram ' + primary.id + ' · ' + esc(primary.pinyin) + '</p>' +
          '<h3>' + hexGlyph(binary) + ' ' + esc(primary.name) + '</h3>' +
          '<p class="oracle-keywords">' + esc(primary.keyword) + '</p>' +
          '<p><strong>Judgment.</strong> ' + esc(primary.judgment) + '</p>' +
          '<p><strong>Image.</strong> ' + esc(primary.image) + '</p>' +
          '<p><strong>Advice.</strong> ' + esc(primary.advice) + '</p>';
        if (moved.length && next && changed !== binary) {
          html += '<div class="oracle-subresult"><p class="oracle-kicker">Moving line' + (moved.length > 1 ? 's' : '') + ' ' + moved.join(', ') + ' → transformed hexagram ' + next.id + '</p>' +
            '<h3>' + hexGlyph(changed) + ' ' + esc(next.name) + '</h3><p class="oracle-keywords">' + esc(next.keyword) + '</p>' +
            '<p><strong>Judgment.</strong> ' + esc(next.judgment) + '</p><p><strong>Advice.</strong> ' + esc(next.advice) + '</p></div>';
        } else {
          html += '<p class="oracle-note">No moving lines in this cast: read the primary hexagram as a single, stable answer.</p>';
        }
        html += '</div></div><div class="oracle-row"><button type="button" class="oracle-btn oracle-btn--ghost" id="iching-copy">Copy this reading</button></div>';
        out.innerHTML = html;
        var summary = 'I Ching: ' + primary.name + ' (' + primary.judgment + ')' + (moved.length && next && changed !== binary ? ' → ' + next.name + ' (' + next.judgment + ')' : '') + '.';
        setShareText(summary);
        var cb = $('#iching-copy'); if (cb) cb.addEventListener('click', function () { copyText(summary, cb); });
      }
      btn.addEventListener('click', run);
      run();
    }).catch(function (e) { errorBox(out, 'Could not load the hexagram data: ' + e.message); });
  }

  /* ============================================================ TAROT */
  function initTarot() {
    var root = $('#oracle-app'); if (!root) return;
    var btn = $('#tarot-go'), out = $('#tarot-result'), modeEl = $('#tarot-mode'), revEl = $('#tarot-reversed');
    loadJson('oracle-tarot.json').then(function (cards) {
      function run() {
        var n = modeEl && modeEl.value === '3' ? 3 : 1;
        var allowRev = !revEl || revEl.checked;
        var draw = shuffle(cards).slice(0, n);
        var labels = n === 3 ? ['Past / grounding', 'Present / the knot', 'Future / counsel'] : ['Today’s card'];
        var html = '<div class="tarot-row tarot-row--' + n + '">';
        var texts = [];
        draw.forEach(function (c, i) {
          var rev = allowRev && (rnd(2) === 0);
          var meaning = rev ? c.reversed : c.upright;
          html += '<article class="tarot-card">' +
            '<div class="tarot-img-wrap' + (rev ? ' is-reversed' : '') + '"><img src="../' + esc(c.image) + '" alt="' + esc(c.name) + (rev ? ' (reversed)' : '') + '" loading="lazy" width="300" height="527"></div>' +
            '<p class="tarot-pos">' + esc(labels[i]) + '</p>' +
            '<h3>' + esc(c.name) + '</h3>' +
            '<p class="tarot-orient">' + (rev ? 'Reversed' : 'Upright') + ' · Yes/No: ' + esc(c.yesNo || '—') + '</p>' +
            '<p class="tarot-kw">' + esc((c.keywords || []).join(' · ')) + '</p>' +
            '<p>' + esc(meaning) + '</p>' +
            '<p class="oracle-note">' + esc(c.advice) + '</p>' +
            '</article>';
          texts.push(c.name + (rev ? ' (reversed)' : '') + ': ' + meaning);
        });
        html += '</div><div class="oracle-row"><button type="button" class="oracle-btn oracle-btn--ghost" id="tarot-copy">Copy this reading</button></div>';
        out.innerHTML = html;
        var summary = 'Rider-Waite draw: ' + texts.join(' | ');
        setShareText(summary);
        var cb = $('#tarot-copy'); if (cb) cb.addEventListener('click', function () { copyText(summary, cb); });
      }
      btn.addEventListener('click', run);
      if (modeEl) modeEl.addEventListener('change', function () { run(); });
      run();
    }).catch(function (e) { errorBox(out, 'Could not load the tarot deck: ' + e.message); });
  }

  /* ============================================================ RUNES */
  function initRunes() {
    var root = $('#oracle-app'); if (!root) return;
    var btn = $('#runes-go'), out = $('#runes-result'), modeEl = $('#runes-mode'), revEl = $('#runes-reversed');
    loadJson('oracle-runes.json').then(function (runes) {
      function run() {
        var n = modeEl && modeEl.value === '3' ? 3 : 1;
        var allowRev = !revEl || revEl.checked;
        var draw = shuffle(runes).slice(0, n);
        var labels = n === 3 ? ['Situation', 'Challenge', 'Counsel'] : ['The rune'];
        var html = '<div class="rune-row rune-row--' + n + '">';
        var texts = [];
        draw.forEach(function (r, i) {
          var rev = allowRev && rnd(2) === 0;
          var meaning = rev ? (r.reversed || r.upright) : r.upright;
          html += '<article class="rune-card">' +
            '<span class="rune-symbol' + (rev ? ' is-reversed' : '') + '" aria-hidden="true">' + esc(r.symbol) + '</span>' +
            '<p class="tarot-pos">' + esc(labels[i]) + '</p>' +
            '<h3>' + esc(r.name) + ' · ' + (rev ? 'Reversed' : 'Upright') + '</h3>' +
            '<p class="tarot-kw">' + esc(r.summary) + '</p>' +
            '<p>' + esc(meaning) + '</p>' +
            (r.uprightWork ? '<p class="oracle-note"><strong>Work:</strong> ' + esc(rev && r.reversedWork ? r.reversedWork : r.uprightWork) + '</p>' : '') +
            '</article>';
          texts.push(r.name + ' (' + (rev ? 'reversed' : 'upright') + '): ' + meaning);
        });
        html += '</div><div class="oracle-row"><button type="button" class="oracle-btn oracle-btn--ghost" id="runes-copy">Copy this reading</button></div>';
        out.innerHTML = html;
        var summary = 'Elder Futhark draw: ' + texts.join(' | ');
        setShareText(summary);
        var cb = $('#runes-copy'); if (cb) cb.addEventListener('click', function () { copyText(summary, cb); });
      }
      btn.addEventListener('click', run);
      if (modeEl) modeEl.addEventListener('change', function () { run(); });
      run();
    }).catch(function (e) { errorBox(out, 'Could not load the rune data: ' + e.message); });
  }

  /* ============================================================ GOETIA */
  function initGoetia() {
    var root = $('#oracle-app'); if (!root) return;
    var searchEl = $('#goetia-search'), listEl = $('#goetia-list'), detailEl = $('#goetia-detail'), countEl = $('#goetia-count'), randomBtn = $('#goetia-random');
    loadJson('oracle-goetia.json').then(function (spirits) {
      var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      var dayRuler = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
      var now = new Date();
      var todayLine = $('#goetia-today'); if (todayLine) todayLine.textContent = 'Today on this device: ' + days[now.getDay()] + ' — planetary day of ' + dayRuler[now.getDay()] + '.';
      function filtered(q) {
        q = (q || '').trim().toLowerCase();
        if (!q) return spirits.slice(0, 12);
        var ALIAS = { invisibility: 'invisible', invisible: 'invisible', languages: 'language', language: 'language', treasure: 'treasure', healing: 'heal', health: 'heal', protection: 'protect', knowledge: 'know', learning: 'learn', love: 'love', luck: 'fortune', money: 'treasure', wealth: 'wealth', runaways: 'runaway', secrets: 'secret', wisdom: 'wisdom', past: 'past', future: 'future' };
        var tokens = q.split(/\s+/).map(function (w) { return ALIAS[w] || w; }).filter(Boolean);
        return spirits.filter(function (s) {
          var hay = [s.name, s.rank, s.affinity, s.description, s.planet, s.element, s.day, s.hour].join(' ').toLowerCase();
          return tokens.every(function (t) { return hay.indexOf(t) !== -1; });
        });
      }
      function show(sp) {
        detailEl.innerHTML = '<p class="oracle-kicker">Spirit ' + sp.id + ' · ' + esc(sp.rank) + ' · ' + esc(sp.legions) + '</p>' +
          '<h3>' + esc(sp.name) + '</h3>' +
          '<p class="oracle-keywords">' + esc(sp.affinity) + '</p>' +
          '<p>' + esc(sp.description) + '</p>' +
          '<div class="oracle-grid oracle-grid--3">' +
          '<div class="oracle-stat"><span>Planet</span><strong>' + esc(sp.planet) + '</strong></div>' +
          '<div class="oracle-stat"><span>Element</span><strong>' + esc(sp.element) + '</strong></div>' +
          '<div class="oracle-stat"><span>Direction</span><strong>' + esc(sp.direction) + '</strong></div>' +
          '<div class="oracle-stat"><span>Day / hour</span><strong>' + esc(sp.day) + ' · ' + esc(sp.hour) + '</strong></div>' +
          '<div class="oracle-stat"><span>Metal / colour</span><strong>' + esc(sp.metal) + ' · ' + esc(sp.color) + '</strong></div>' +
          '<div class="oracle-stat"><span>Incense / gem</span><strong>' + esc(sp.incense) + ' · ' + esc(sp.gemstone) + '</strong></div>' +
          '</div>' +
          '<div class="oracle-panel"><p class="oracle-kicker">Optimal hour</p><p>' + esc(sp.optimalHour) + '</p></div>' +
          '<div class="oracle-panel oracle-code"><p class="oracle-kicker">Invocation command (app protocol)</p><code>' + esc(sp.invocation) + '</code><p class="oracle-note">Key: ' + esc(sp.key) + ' · Zodiac span: ' + esc(sp.zodiac) + '</p></div>' +
          '<div class="oracle-row"><button type="button" class="oracle-btn oracle-btn--ghost" id="goetia-copy">Copy invocation</button></div>';
        setShareText('Goetia: ' + sp.name + ' (' + sp.rank + ') — ' + sp.affinity + '. Command: ' + sp.invocation);
        var cb = $('#goetia-copy'); if (cb) cb.addEventListener('click', function () { copyText(sp.name + ' — ' + sp.invocation, cb); });
      }
      function renderList() {
        var q = searchEl ? searchEl.value : '';
        var res = filtered(q);
        if (countEl) countEl.textContent = res.length ? (q.trim() ? res.length + ' match' + (res.length > 1 ? 'es' : '') : '72 spirits · showing 12, type to filter') : 'No matches';
        listEl.innerHTML = res.map(function (s) {
          return '<button type="button" class="spirit-btn" data-id="' + s.id + '"><strong>' + esc(s.name) + '</strong><span>' + esc(s.rank) + ' · ' + esc(s.affinity) + '</span></button>';
        }).join('') || '<p class="oracle-note">Try: invisibility, languages, love, treasure, healing, hidden things.</p>';
        $$('.spirit-btn', listEl).forEach(function (b) {
          b.addEventListener('click', function () {
            var sp = spirits.filter(function (x) { return String(x.id) === b.getAttribute('data-id'); })[0];
            if (sp) show(sp);
          });
        });
      }
      if (searchEl) searchEl.addEventListener('input', renderList);
      if (randomBtn) randomBtn.addEventListener('click', function () { show(spirits[rnd(spirits.length)]); });
      renderList();
      // Default: show the first spirit only if detail is empty
      if (detailEl && !detailEl.innerHTML.trim()) show(spirits[0]);
    }).catch(function (e) { if (detailEl) errorBox(detailEl, 'Could not load the Goetia data: ' + e.message); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var root = $('#oracle-app'); if (!root) return;
    var kind = root.getAttribute('data-oracle');
    if (kind === 'lunar') renderLunar();
    else if (kind === 'iching') initIChing();
    else if (kind === 'tarot') initTarot();
    else if (kind === 'runes') initRunes();
    else if (kind === 'goetia') initGoetia();
  });
})();
