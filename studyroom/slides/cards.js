/* 기능해부학 근육 포인트 카드 (1교시) — 근육마다 중요한 것만 카드 한 장
   이는곳·닿는곳·신경·작용 + ⭐ 교수님 강조(prof) + 교과서 밑줄(==…==) 문장 + 단축·약화 + 키워드(memo) + 위치 그림
   + 🔑 핵심 포인트 카드 (단원 정리 notes → "토마스 검사는? → …")
   목 · 골반 · 다리 로 묶어 고르기 · 검색 · 답 가리기(누르면 하나씩 보임)
   데이터: data/muscles.js (window.PT_DATA), data/fa-figs.js (window.FA_FIGS) */
(function () {
  'use strict';
  var D = window.PT_DATA || {}, FIGS = window.FA_FIGS || {};
  var UNITS = (D.muscleUnits || []).filter(function (u) { return !u.hidden; });
  var UIKEY = 'mypt.facards.ui';
  var UI = (function () { try { return JSON.parse(localStorage.getItem(UIKEY)) || {}; } catch (e) { return {}; } })();
  function save() { try { localStorage.setItem(UIKEY, JSON.stringify(UI)); } catch (e) { /* 무시 */ } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function L(x) { return x == null || x === '' ? [] : Array.isArray(x) ? x : String(x).split('\n'); }
  function plain(s) { return String(s).replace(/==/g, ''); }
  // ==밑줄== 부분만 뽑기 (교과서에서 교수님이 밑줄 친 곳)
  function marks(list) {
    var out = [];
    L(list).forEach(function (t) { String(t).replace(/==([\s\S]+?)==/g, function (_, x) { x = x.trim(); if (x && out.indexOf(x) < 0) out.push(x); }); });
    return out;
  }
  function lines(x) { return L(x).map(function (s) { return esc(plain(s)); }).join('<br>'); }

  function card(u, m) {
    var f = (FIGS[m.id] || [])[0];
    var rows = [['이는곳', m.origin, 'o'], ['닿는곳', m.insertion, 'i'], ['신경', m.nerve, 'n'], ['작용', m.action, 'a']]
      .filter(function (r) { return L(r[1]).length; })
      .map(function (r) { return '<div class="row ' + r[2] + '"><dt>' + r[0] + '</dt><dd class="ans" tabindex="0">' + lines(r[1]) + '</dd></div>'; }).join('');
    var prof = L(m.prof).map(function (x) { return '<li>' + esc(plain(x)) + '</li>'; }).join('');
    var key = marks(m.features).slice(0, 4).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    var sw = '';
    var sh = marks(m.shortening)[0], wk = marks(m.weakness)[0];
    if (sh) sw += '<p class="sw"><b>단축되면</b> ' + esc(sh) + '</p>';
    if (wk) sw += '<p class="sw"><b>약해지면</b> ' + esc(wk) + '</p>';
    var memo = L(m.memo).map(function (x) { return '<span>' + esc(plain(x)) + '</span>'; }).join('');
    var hay = [m.nameKo, m.nameEn, plain(L(m.origin).join(' ')), plain(L(m.insertion).join(' ')), plain(L(m.nerve).join(' ')), plain(L(m.action).join(' ')), L(m.prof).join(' '), L(m.memo).join(' ')].join(' ').toLowerCase();
    return '<article class="mc" data-u="' + esc(u.id) + '" data-hay="' + esc(hay) + '">' +
      '<header><div class="nm"><h3>' + esc(m.nameKo) + '</h3><small>' + esc(m.nameEn || '') + '</small></div>' +
      '</header>' +
      (f ? '<button type="button" class="fig" aria-label="' + esc(m.nameKo) + ' 그림 크게 보기"><img loading="lazy" src="' + esc(f.src) + '" alt="' + esc(f.cap) + '"></button>' : '') +
      '<dl class="oina">' + rows + '</dl>' +
      (prof ? '<div class="blk prof"><h4>⭐ 교수님 강조</h4><ul>' + prof + '</ul></div>' : '') +
      (key ? '<div class="blk key"><h4>✏️ 밑줄 핵심</h4><ul>' + key + '</ul></div>' : '') +
      sw +
      (memo ? '<div class="memo">' + memo + '</div>' : '') +
      '</article>';
  }

  // 큰 묶음 3개: 목 · 골반 · 다리 (사용자 요청)
  var REG = [{ id: 'neck', name: '목', sub: '목·머리 · 턱 · 가슴', units: ['neck', 'jaw', 'chest'] },
    { id: 'pelvis', name: '골반', sub: '배 · 척추 · 엉덩관절', units: ['abdomen', 'spine', 'hip'] },
    { id: 'leg', name: '다리', sub: '넙다리 · 종아리·발', units: ['thigh', 'leg'] }];
  var placed = {}; REG.forEach(function (r) { r.units.forEach(function (id) { placed[id] = 1; }); });
  var rest = UNITS.filter(function (u) { return !placed[u.id]; }).map(function (u) { return u.id; });
  if (rest.length) REG.push({ id: 'etc', name: '그 밖', sub: '', units: rest });
  REG.forEach(function (r) { r.U = UNITS.filter(function (u) { return r.units.indexOf(u.id) >= 0; }); });

  // 핵심 포인트 카드: 단원 정리(notes) → "토마스 검사는? → 이러이러" 모양
  function josa(w) { var c = w.charCodeAt(w.length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? '은' : '는'; }
  function point(u, n) {
    if (n.q) return '<article class="pc" data-hay="' + esc((n.q + ' ' + n.items.join(' ')).toLowerCase()) + '"><h3><span class="qq">Q</span>' + esc(n.q) + '</h3>' +
      '<div class="ans pa" tabindex="0"><ul>' + n.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></article>';
    var t = String(n.title), cut = t.search(/\s(\(|—|→)/), main = cut > 0 ? t.slice(0, cut) : t, sub = cut > 0 ? t.slice(cut).trim().replace(/^—\s*/, '') : '', lead = '';
    if (/^→/.test(sub)) { lead = sub.replace(/^→\s*/, ''); sub = ''; }   // "→ 모두 …" 는 답 쪽으로
    var hay = (t + ' ' + (n.items || []).join(' ') + ' ' + (n.tail || '')).toLowerCase();
    return '<article class="pc" data-hay="' + esc(hay) + '"><h3><span class="qq">Q</span>' + esc(main) + josa(main) + '?' + (sub ? ' <small>' + esc(sub) + '</small>' : '') + '</h3>' +
      '<div class="ans pa" tabindex="0">' + (lead ? '<p class="lead">' + esc(lead) + '</p>' : '') + '<ul>' + (n.items || []).map(function (x) { return '<li>' + esc(plain(x)) + '</li>'; }).join('') + '</ul>' +
      (n.tail ? '<p class="tail">' + esc(plain(n.tail)) + '</p>' : '') + '</div></article>';
  }
  // 단원마다: 단원 정리(notes) + 더한 핵심 포인트(data/fa-points.js)
  function points(u) { var o = []; (u.notes || []).forEach(function (n) { if (!/^시험 범위 아님/.test(n.title)) o.push(point(u, n)); }); ((window.FA_POINTS || {})[u.id] || []).forEach(function (n) { o.push(point(u, n)); }); return o; }

  var total = 0;
  UNITS.forEach(function (u) { total += u.muscles.length; });
  document.title = '기능해부학 포인트 카드';
  document.body.innerHTML =
    '<header class="top"><div class="tt"><small>비밀이에요 · 1교시 기능해부학</small><h1>근육 포인트 카드 <span id="cnt"></span></h1></div>' +
    '<div class="tools"><input id="q" type="search" placeholder="🔍 근육·신경·작용 찾기" aria-label="근육 찾기">' +
    '<button type="button" id="hide" aria-pressed="false">🙈 답 가리기</button></div>' +
    '<nav class="units" id="units" aria-label="부위">' +
    '<button type="button" data-u="" class="u">전체 <b>' + total + '</b></button>' +
    REG.map(function (r) { var n = 0; r.U.forEach(function (u) { n += u.muscles.length; }); return '<span class="grp"><button type="button" data-u="' + r.id + '" class="u r">' + esc(r.name) + ' <b>' + n + '</b></button>' +
      r.U.map(function (u) { return '<button type="button" data-u="' + u.id + '" class="u">' + esc(u.short || u.name) + ' <b>' + u.muscles.length + '</b></button>'; }).join('') + '</span>'; }).join('') +
    '</nav></header>' +
    '<p class="help" id="help">답 가리기를 켜면 답이 가려져요. 가려진 칸을 누르면 하나씩 보여요.</p>' +
    '<main id="grid">' + REG.map(function (r) {
      return '<section class="reg" data-u="' + r.id + '"><h2>' + esc(r.name) + ' <small>' + esc(r.sub) + '</small></h2>' +
        r.U.map(function (u, k) {
          var P = points(u);
          return '<div class="unit" data-u="' + u.id + '"><h3 class="un">' + (UNITS.indexOf(u) + 1) + '. ' + esc(u.name) + ' <small>근육 ' + u.muscles.length + '개 · 포인트 ' + P.length + '개</small></h3>' +
            (P.length ? '<h4 class="sh">🔑 핵심 포인트</h4><div class="pcs">' + P.join('') + '</div>' : '') +
            '<h4 class="sh">💪 근육 카드</h4><div class="cards">' + u.muscles.map(function (m) { return card(u, m); }).join('') + '</div></div>';
        }).join('') +
        '</section>';
    }).join('') + '<p class="none" id="none" hidden>찾는 근육이 없어요.</p></main>' +
    '<div id="zoom" hidden><img alt=""><button type="button" aria-label="닫기">✕</button></div>';

  var $ = function (id) { return document.getElementById(id); };
  function apply() {
    var u = UI.u || '', q = ($('q').value || '').trim().toLowerCase(), n = 0;
    if (u && !REG.some(function (r) { return r.id === u; }) && !UNITS.some(function (x) { return x.id === u; })) u = UI.u = '';
    [].forEach.call(document.querySelectorAll('#units .u'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.u === u)); });
    [].forEach.call(document.querySelectorAll('.reg'), function (sec) {
      var shown = 0;
      [].forEach.call(sec.querySelectorAll('.mc, .pc'), function (c) {
        var uu = c.closest('.unit').dataset.u, on = !u || sec.dataset.u === u || uu === u;
        var ok = on && (!q || c.dataset.hay.indexOf(q) >= 0);
        c.hidden = !ok; if (ok && c.classList.contains('mc')) n++; if (ok) shown++;
      });
      [].forEach.call(sec.querySelectorAll('.pcs, .cards, .unit'), function (b) { var any = b.querySelector('.mc:not([hidden]), .pc:not([hidden])'); b.hidden = !any; var h = b.previousElementSibling; if (!b.classList.contains('unit') && h) h.hidden = !any; });
      sec.hidden = !shown;
    });
    $('cnt').textContent = n + '개';
    $('none').hidden = !!document.querySelector('.mc:not([hidden]), .pc:not([hidden])');
    document.body.classList.toggle('hide', !!UI.hide);
    $('hide').setAttribute('aria-pressed', String(!!UI.hide));
    $('hide').textContent = UI.hide ? '👀 답 모두 보기' : '🙈 답 가리기';
    [].forEach.call(document.querySelectorAll('.ans.open'), function (a) { a.classList.remove('open'); });
  }
  $('units').onclick = function (e) { var b = e.target.closest('.u'); if (!b) return; UI.u = b.dataset.u; save(); apply(); window.scrollTo(0, 0); };
  $('q').oninput = apply;
  $('hide').onclick = function () { UI.hide = UI.hide ? 0 : 1; save(); apply(); };
  document.addEventListener('click', function (e) {
    var a = e.target.closest('.ans'); if (a && UI.hide) { a.classList.toggle('open'); return; }
    var f = e.target.closest('.fig'); if (f) { var im = f.querySelector('img'); $('zoom').querySelector('img').src = im.src; $('zoom').querySelector('img').alt = im.alt; $('zoom').hidden = false; return; }
    if (e.target.closest('#zoom')) $('zoom').hidden = true;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') $('zoom').hidden = true;
    var a = e.target.closest && e.target.closest('.ans'); if (a && UI.hide && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); a.classList.toggle('open'); }
  });
  apply();
})();
