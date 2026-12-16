/* 교과서식 단원 슬라이드 (에크만 장 슬라이드와 같은 흐름)
   표지 → 근육마다 1장 (공통 설명은 따로 1장) → 한눈에 정리 → 요약표 → 복습 질문 → 정답
   데이터: window.PT_DATA (data/muscles.js, data/questions.js), 단원: window.DECK_UNIT */
(function () {
  'use strict';
  var D = window.PT_DATA || {};
  var UNITS = (D.muscleUnits || []).filter(function (u) { return !u.hidden; });
  var UID = window.DECK_UNIT || (UNITS[0] && UNITS[0].id);
  var UI = UNITS.map(function (u) { return u.id; }).indexOf(UID);
  var U = UNITS[UI];
  if (!U) { document.body.textContent = '단원을 찾지 못했어요: ' + UID; return; }
  var QS = (D.questions || []).filter(function (q) { return q.unit === UID; });
  var GOALS = (D.chapterGoals || {})[U.chapter] || [];
  var EN = {
    neck: 'Muscles of the Neck & Head', jaw: 'Muscles of Mastication', chest: 'Muscles of Respiration',
    abdomen: 'Abdominal Muscles', spine: 'Muscles of the Back', hip: 'Muscles of the Hip Joint',
    thigh: 'Muscles of the Thigh · Knee Joint', leg: 'Muscles of the Leg · Ankle'
  };
  var NUMS = ['①', '②', '③', '④', '⑤'];
  var CH = 'CHAPTER ' + (UI + 1);
  var KEY = 'mypt.deck.' + UID;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hl(s) { return esc(s).replace(/==([\s\S]+?)==/g, '<mark class="hl">$1</mark>').replace(/\n/g, '<br>'); }
  function plain(s) { return String(s || '').replace(/==/g, ''); }
  function chunk(a, n) { var r = []; for (var i = 0; i < a.length; i += n) r.push(a.slice(i, i + n)); return r; }
  function marks(list) { var out = []; (list || []).forEach(function (s) { String(s || '').replace(/==([\s\S]+?)==/g, function (_, m) { out.push(m); }); }); return out; }

  var S = []; // { sec, t, pg, cls, html }
  function eb(sec, pg) { return '<div class="eb"><span class="ch">' + CH + '</span><span class="sec">' + esc(sec) + '</span>' + (pg ? '<span class="pg">' + esc(pg) + '</span>' : '') + '</div>'; }

  // 1) 표지
  S.push({
    sec: '표지', t: U.name, cls: 'cover',
    html: '<div class="l"><div class="kick">기능해부학 · CHAPTER</div><div class="num">' + (UI + 1) + '</div>' +
      '<h1>' + esc(U.name) + '</h1><div class="sub">' + esc(EN[U.id] || '') + '</div>' +
      '<div class="toc">' + U.muscles.map(function (m) { return '<span>' + esc(m.nameKo) + '</span>'; }).join('') + '</div></div>' +
      '<div class="r"><div class="stat"><div><b>' + U.muscles.length + '</b><span>근육</span></div><div><b>' + QS.length + '</b><span>복습 문제</span></div></div>' +
      '<p class="small" style="color:var(--ink2)">' + esc(U.lead || '') + '</p>' +
      (GOALS.length ? '<div class="goals"><h3>학습목표 · 교과서 ' + esc(U.chapter) + '</h3><ol>' + GOALS.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ol></div>' : '') +
      '</div>'
  });

  // 2) 근육 (같은 무리의 공통 설명은 그 무리 첫 근육 앞에 1장)
  var doneGroups = {};
  function groupOf(m) { return (U.groups || []).filter(function (g) { return g.members.indexOf(m.id) >= 0; })[0]; }
  U.muscles.forEach(function (m) {
    var g = groupOf(m);
    if (g && !doneGroups[g.name]) {
      doneGroups[g.name] = true;
      var members = g.members.map(function (id) { return (U.muscles.filter(function (x) { return x.id === id; })[0] || {}).nameKo; });
      S.push({
        sec: g.name, t: g.name + ' 공통', pg: '정리 프린트',
        html: eb(g.name, '정리 프린트') + '<h2>' + esc(g.name) + ' 공통 <span class="en">' + members.map(esc).join(' · ') + '</span></h2>' +
          '<div class="body split narrow"><div class="col"><ul class="small">' + (g.features || []).map(function (f) { return '<li>' + hl(f) + '</li>'; }).join('') + '</ul></div>' +
          '<div class="col">' + (g.shortening ? '<div class="card m"><h4>단축</h4>' + hl(g.shortening) + '</div>' : '') +
          (g.weakness ? '<div class="card t"><h4>약화</h4>' + hl(g.weakness) + '</div>' : '') +
          '<div class="chips">' + members.map(function (n) { return '<span class="chip">' + esc(n) + '</span>'; }).join('') + '</div></div></div>'
      });
    }
    function card(cls, label, v) { return '<div class="card ' + cls + '"><h4>' + label + '</h4>' + (v ? v : '<span class="none">—</span>') + '</div>'; }
    var left = '<div class="cards c2">' +
      card('b', '이는곳', m.origin ? hl(m.origin) : '') + card('t', '닿는곳', m.insertion ? hl(m.insertion) : '') +
      card('m', '작용', (m.action || []).map(hl).join('<br>')) + card('g', '신경지배', m.nerve ? hl(m.nerve) : '') + '</div>';
    if (m.features && m.features.length) left += '<ul class="small">' + m.features.map(function (f) { return '<li>' + hl(f) + '</li>'; }).join('') + '</ul>';
    var right = '';
    var key = marks([m.origin, m.insertion, m.nerve].concat(m.action || [], m.features || [], [m.shortening, m.weakness]));
    if (key.length) right += '<div class="key"><ul>' + key.slice(0, 4).map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul></div>';
    if (m.prof && m.prof.length) right += '<div class="note prof" data-h="⭐ 교수님 강조 (마지막 수업)">' + m.prof.map(esc).join('<br>') + '</div>';
    if (m.memo && m.memo.length) right += '<div class="note" data-h="✍ 손글씨 메모">' + m.memo.map(esc).join('<br>') + '</div>';
    if (m.shortening) right += '<div class="card m"><h4>단축</h4>' + hl(m.shortening) + '</div>';
    if (m.weakness) right += '<div class="card t"><h4>약화</h4>' + hl(m.weakness) + '</div>';
    if (m.check && m.check.length) right += '<div class="note warn" data-h="⚠ 확인 필요">' + m.check.map(esc).join('<br>') + '</div>';
    if (m.filled && m.filled.length) right += '<p class="xs">📗 ' + m.filled.map(esc).join(' · ') + '</p>';
    var figs = (window.FA_FIGS || {})[m.id] || [];
    if (figs.length) right += '<div class="kfigs">' + figs.map(function (x) { return '<figure class="kfig"><img src="' + esc(x.src) + '" alt="' + esc(x.cap) + '"><figcaption>' + esc(x.cap) + ' <span>(교과서 ' + x.p + '쪽)</span></figcaption></figure>'; }).join('') + '</div>';
    if (window.M3D_MUSCLE) right += M3D_MUSCLE(m.id);
    S.push({
      sec: g ? g.name : U.short || U.name, t: m.nameKo, pg: '정리 프린트',
      html: eb(g ? g.name : (U.short || U.name), '정리 프린트') + '<h2>' + esc(m.nameKo) + ' <span class="en">' + esc(m.nameEn || '') + '</span></h2>' +
        '<div class="body split narrow"><div class="col">' + left + '</div><div class="col">' + right + '</div></div>'
    });
  });

  // 3) 한눈에 정리 (포스트잇)
  if (U.notes && U.notes.length) {
    S.push({
      sec: '요약', t: '한눈에 정리',
      html: eb('요약') + '<h2>한눈에 정리 <span class="en">Summary</span></h2>' +
        '<div class="cards ' + (U.notes.length > 2 ? 'c3' : 'c2') + '">' + U.notes.map(function (n) {
          return '<div class="card g"><h4>' + esc(n.title) + '</h4><ol>' + n.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' + (n.tail ? '<p class="xs" style="margin-top:8px">' + esc(n.tail) + '</p>' : '') + '</div>';
        }).join('') + '</div>'
    });
  }

  // 4) 요약표 (6근육씩)
  chunk(U.muscles, 6).forEach(function (part, pi, all) {
    var oneLine = function (s) { return esc(plain(s)).replace(/\n/g, ' · '); };
    S.push({
      sec: '요약', t: '요약표' + (all.length > 1 ? ' ' + (pi + 1) : ''),
      html: eb('요약') + '<h2>요약표' + (all.length > 1 ? ' ' + (pi + 1) + '/' + all.length : '') + ' <span class="en">이는곳 · 닿는곳 · 신경지배</span></h2>' +
        '<table class="tb"><thead><tr><th>근육</th><th>이는곳</th><th>닿는곳</th><th>신경지배</th></tr></thead><tbody>' +
        part.map(function (m) { return '<tr><td>' + esc(m.nameKo) + '</td><td>' + oneLine(m.origin) + '</td><td>' + oneLine(m.insertion) + '</td><td>' + oneLine(m.nerve) + '</td></tr>'; }).join('') +
        '</tbody></table>'
    });
  });

  // 5) 복습 질문 (10문제씩) + 정답
  if (QS.length) {
    chunk(QS, 10).forEach(function (part, pi) {
      var half = Math.ceil(part.length / 2);
      S.push({
        sec: '복습 질문', t: '복습 질문 ' + (pi * 10 + 1) + '–' + (pi * 10 + part.length),
        html: eb('복습 질문', '자작 문제') + '<h2>복습 질문 <span class="en">Review Questions</span></h2>' +
          '<div class="body split"><div class="q" style="--qs:' + (pi * 10) + '">' + part.slice(0, half).map(function (q) { return '<p>' + esc(q.q) + '</p>'; }).join('') + '</div>' +
          '<div class="q" style="--qs:' + (pi * 10 + half) + '">' + part.slice(half).map(function (q) { return '<p>' + esc(q.q) + '</p>'; }).join('') + '</div></div>'
      });
    });
    chunk(QS, 7).forEach(function (part, pi) {
      S.push({
        sec: '복습 질문', t: '정답' + (QS.length > 7 ? ' ' + (pi + 1) : ''),
        html: eb('복습 질문', '자작 문제') + '<h2>정답과 해설</h2>' +
          '<table class="tb"><thead><tr><th>번호</th><th>정답</th><th>해설</th></tr></thead><tbody>' +
          part.map(function (q, i) { return '<tr><td>' + (pi * 7 + i + 1) + '</td><td>' + (q.type === 'short' ? esc(q.ans) : NUMS[q.a] + ' ' + esc(q.c[q.a])) + '</td><td class="xs">' + esc(q.ex || '') + (q.src && q.src !== '자작' ? ' <span class="en2">(' + esc(q.src) + ')</span>' : '') + '</td></tr>'; }).join('') +
          '</tbody></table>'
      });
    });
  }

  // ---------- 화면 만들기 ----------
  document.title = (UI + 1) + '. ' + U.name;
  document.body.innerHTML =
    '<div id="stage"><div id="deck"><div id="prog"></div>' +
    S.map(function (s, i) { return '<section class="slide ' + (s.cls || '') + '" data-i="' + i + '">' + s.html + '</section>'; }).join('') +
    '</div></div>' +
    '<div id="bar"><button type="button" id="bToc" aria-label="목차 열기 (M)">☰ <span class="lbl">목차</span> <span class="k">M</span></button><span class="sep"></span>' +
    '<button type="button" id="bPrev" aria-label="이전 슬라이드">‹ <span class="lbl">이전</span></button><span class="num" id="num"></span>' +
    '<button type="button" id="bNext" aria-label="다음 슬라이드"><span class="lbl">다음</span> ›</button><span class="sep"></span>' +
    '<button type="button" id="bFs" aria-label="전체화면 (F)">⛶ <span class="lbl">전체화면</span> <span class="k">F</span></button></div>' +
    '<div id="toc" hidden><div class="sheet" role="dialog" aria-label="목차"><header><h2>' + esc((UI + 1) + '. ' + U.name) + '</h2><button type="button" id="tocClose">닫기 ✕</button></header><nav class="list" id="tocList"></nav></div></div>';

  var $ = function (id) { return document.getElementById(id); };
  var slides = [].slice.call(document.querySelectorAll('.slide'));
  var cur = 0;
  try { cur = Math.min(slides.length - 1, Math.max(0, parseInt(localStorage.getItem(KEY), 10) || 0)); } catch (e) { cur = 0; }

  // 목차
  var lastSec = null, tocHtml = '';
  S.forEach(function (s, i) {
    if (s.sec !== lastSec) { tocHtml += '<h3>' + esc(s.sec) + '</h3>'; lastSec = s.sec; }
    tocHtml += '<a href="#" data-i="' + i + '"><span class="n">' + (i + 1) + '</span><span class="tt">' + esc(s.t) + '</span>' + (s.pg ? '<span class="p">' + esc(s.pg) + '</span>' : '') + '</a>';
  });
  $('tocList').innerHTML = tocHtml;

  function isFlow() { return window.innerWidth < 760; }
  function scale() {
    document.body.classList.toggle('flow', isFlow());
    var deck = $('deck');
    if (isFlow()) { deck.style.transform = ''; return; }
    var st = $('stage'); var s = Math.min(st.clientWidth / 1920, st.clientHeight / 1080);
    deck.style.transform = 'scale(' + s + ')';
  }
  // 내용이 넘치면 본문을 조금씩 줄여서 한 장에 들어가게
  function fitSlide(sl) {
    if (isFlow()) return;
    var parts = [].slice.call(sl.querySelectorAll('.body, .cards, table.tb, .l, .r'));
    parts.forEach(function (p) { p.style.zoom = ''; });
    var z = 1, guard = 0;
    while (sl.scrollHeight > sl.clientHeight + 2 && z > 0.55 && guard++ < 20) {
      z -= 0.05;
      parts.forEach(function (p) { if (!p.parentElement.closest('.body, .cards, table.tb, .l, .r')) p.style.zoom = z; });
    }
  }
  function show(i) {
    cur = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach(function (s, k) { s.classList.toggle('on', k === cur); });
    $('num').textContent = (cur + 1) + ' / ' + slides.length;
    $('prog').style.width = ((cur + 1) / slides.length * 100) + '%';
    [].forEach.call(document.querySelectorAll('#tocList a'), function (a) { a.classList.toggle('cur', +a.dataset.i === cur); });
    try { localStorage.setItem(KEY, cur); } catch (e) { /* 무시 */ }
    fitSlide(slides[cur]);
    if (isFlow()) $('stage').scrollTop = 0;
  }
  function toc(open) { $('toc').hidden = !open; if (open) { var c = document.querySelector('#tocList a.cur'); if (c) c.scrollIntoView({ block: 'center' }); } }
  function fs() {
    var el = document.documentElement;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (el.requestFullscreen) el.requestFullscreen().catch(function () { /* 막히면 무시 */ });
  }

  $('bPrev').onclick = function () { show(cur - 1); };
  $('bNext').onclick = function () { show(cur + 1); };
  $('bToc').onclick = function () { toc(true); };
  $('tocClose').onclick = function () { toc(false); };
  $('toc').onclick = function (e) { if (e.target.id === 'toc') toc(false); };
  $('tocList').onclick = function (e) { var a = e.target.closest('a'); if (!a) return; e.preventDefault(); show(+a.dataset.i); toc(false); };
  $('bFs').onclick = fs;
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); show(cur + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); show(cur - 1); }
    else if (k === 'Home') show(0);
    else if (k === 'End') show(slides.length - 1);
    else if (k === 'm' || k === 'M') toc($('toc').hidden);
    else if (k === 'f' || k === 'F') fs();
    else if (k === 'Escape') toc(false);
  });
  // 폰: 좌우로 밀어서 넘기기
  var sx = null;
  $('stage').addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  $('stage').addEventListener('touchend', function (e) {
    if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 60) show(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });
  window.addEventListener('resize', function () { scale(); fitSlide(slides[cur]); });
  scale(); show(cur);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitSlide(slides[cur]); });
})();
