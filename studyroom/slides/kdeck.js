/* 임상운동학 장 슬라이드 (2교시) — 근육 카드가 아니라 장·주제별
   표지 → 주제 슬라이드(책 순서) → 한눈에 정리 → 문제(한 장에 1문제, 보기를 누르면 바로 채점·해설) → 결과
   데이터: window.KIN (data/kin-k5.js …), 장: window.KIN_CH */
(function () {
  'use strict';
  var CHS = ((window.KIN || {}).chapters || []).slice().sort(function (a, b) { return a.no - b.no; });
  var CID = window.KIN_CH || (CHS[0] && CHS[0].id);
  var C = CID === 'final' ? (window.KIN || {}).final : String(CID).indexOf('final-') === 0 ? ((window.KIN || {}).finals || {})[CID] : CHS.filter(function (c) { return c.id === CID; })[0];
  if (!C) { document.body.textContent = '장을 찾지 못했어요: ' + CID; return; }
  var QS = C.questions || [];
  var NUMS = ['①', '②', '③', '④', '⑤'];
  var CH = 'CHAPTER ' + C.no;
  var CNAME = C.no + '장 ' + C.name;
  var QUIZ = !!window.KIN_QUIZ;
  var KEY = 'mypt.kdeck.' + (QUIZ ? 'q.' : '') + CID, AKEY = 'mypt.kdeck.ans.' + CID;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hl(s) { return esc(s).replace(/==([\s\S]+?)==/g, '<mark class="hl">$1</mark>').replace(/\n/g, '<br>'); }
  function loadAns() { try { return JSON.parse(localStorage.getItem(AKEY)) || {}; } catch (e) { return {}; } }
  function saveAns(a) { try { localStorage.setItem(AKEY, JSON.stringify(a)); } catch (e) { /* 무시 */ } }
  var ANS = loadAns();

  var S = [];
  function eb(sec, pg) { return '<div class="eb"><span class="ch">' + CH + '</span><span class="sec">' + esc(sec) + '</span>' + (pg ? '<span class="pg">' + esc(pg) + '</span>' : '') + '</div>'; }

  // 1) 표지 (문제풀이 모드에서는 표지·주제·요약을 건너뜀)
  if (!QUIZ) {
  var secs = []; (C.slides || []).forEach(function (s) { if (secs.indexOf(s.sec) < 0) secs.push(s.sec); });
  S.push({
    sec: '표지', t: C.name, cls: 'cover',
    html: '<div class="l"><div class="kick">임상운동학 · CHAPTER</div><div class="num">' + C.no + '</div>' +
      '<h1>' + esc(C.name) + '</h1><div class="sub">' + esc(C.en || '') + '</div>' +
      '<div class="toc">' + secs.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div></div>' +
      '<div class="r"><div class="stat"><div><b>' + (C.slides || []).length + '</b><span>주제</span></div><div><b>' + QS.length + '</b><span>문제</span></div></div>' +
      '<p class="small" style="color:var(--ink2)">' + esc(C.lead || '') + '</p>' +
      '<p class="xs" style="color:var(--ink2)">시험 범위: 교과서 ' + esc(C.pages || '') + ' (교수님 밑줄 사진이 있는 쪽)</p></div>'
  });

  }
  // 2) 주제 슬라이드 (문제풀이 모드에서도 만들어 두고 "관련 이론 다시 보기"에 씀)
  var TP = [];
  function figs(cid, i) {
    var f = ((window.KIN_FIGS || {})[cid] || {})[i]; if (!f || !f.length) return '';
    return '<div class="kfigs">' + f.map(function (x) { return '<figure class="kfig"><img src="' + esc(x.src) + '" alt="' + esc(x.cap) + '"><figcaption>' + esc(x.cap) + ' <span>(교과서 ' + x.p + '쪽)</span>' + (x.note ? '<b class="kfig-note">' + esc(x.note) + '</b>' : '') + '</figcaption></figure>'; }).join('') + '</div>';
  }
  function words(t) { var o = {}; String(t).replace(/==/g, '').replace(/[가-힣]{2,}|[A-Za-z]{3,}/g, function (w) { o[w.toLowerCase()] = 1; }); return o; }
  (C.slides || []).forEach(function (s) {
    var left = '';
    if (s.items && s.items.length) left += '<ul class="small">' + s.items.map(function (x) { return '<li>' + hl(x) + '</li>'; }).join('') + '</ul>';
    if (s.cards && s.cards.length) left += '<div class="cards ' + (s.cards.length >= 3 ? 'c3' : 'c2') + '">' + s.cards.map(function (c, i) {
      return '<div class="card ' + ['b', 't', 'm', 'g'][i % 4] + '"><h4>' + hl(c.h) + '</h4>' + (c.items || []).map(hl).join('<br>') + '</div>';
    }).join('') + '</div>';
    if (s.table && s.table.rows) left += '<table class="tb"><thead><tr>' + s.table.head.map(function (h) { return '<th>' + hl(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      s.table.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + hl(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    left += s._fig ? figs(s._fig[0], s._fig[1]) : figs(C.id, TP.length);
    var right = '';
    if (s.prof && s.prof.length) right += '<div class="note prof" data-h="⭐ 교수님 강조">' + s.prof.map(hl).join('<br>') + '</div>';
    if (s.tip) right += '<div class="note" data-h="🎓 선배 팁">' + hl(s.tip) + '</div>';
    var pm = String(s.pg || '').match(/(\d{3})(?:\D+(\d{3}))?/);
    TP.push({
      sec: s.sec, t: s.t, pg: s.pg, lo: pm ? +pm[1] : 0, hi: pm ? +(pm[2] || pm[1]) : 0,
      words: words(s.t + ' ' + (s.items || []).join(' ') + ' ' + (s.cards || []).map(function (c) { return c.h + ' ' + (c.items || []).join(' '); }).join(' ') + ' ' + (s.table ? s.table.rows.map(function (r) { return r.join(' '); }).join(' ') : '') + ' ' + (s.prof || []).join(' ')),
      html: eb(s.sec, s.pg) + '<h2>' + esc(s.t) + '</h2>' +
        (right ? '<div class="body split narrow"><div class="col">' + left + '</div><div class="col">' + right + '</div></div>' : '<div class="body">' + left + '</div>')
    });
  });
  var tpStart = S.length;
  if (!QUIZ) TP.forEach(function (t) { S.push(t); });
  if (!QUIZ) {

  // 3) 한눈에 정리
  if (C.summary && C.summary.length) {
    for (var i = 0; i < C.summary.length; i += 6) {
      var part = C.summary.slice(i, i + 6);
      S.push({
        sec: '요약', t: '한눈에 정리' + (C.summary.length > 6 ? ' ' + (i / 6 + 1) : ''),
        html: eb('요약') + '<h2>한눈에 정리 <span class="en">Summary</span></h2>' +
          '<div class="cards ' + (part.length > 2 ? 'c3' : 'c2') + '">' + part.map(function (n) {
            return '<div class="card g"><h4>' + esc(n.title) + '</h4><ol>' + n.items.map(function (x) { return '<li>' + hl(x) + '</li>'; }).join('') + '</ol></div>';
          }).join('') + '</div>'
      });
    }
  }

  }
  // 문제마다 관련 주제 슬라이드 (해설·출처의 첫 쪽수 → 그 쪽이 들어 있는 주제, 같은 큰 제목 우선)
  function topicOf(q) {
    if (q._fixed != null) return q._fixed;
    var m = String((q.ex || '') + ' ' + (q.src || '')).match(/p\.\s?(\d{3})/), p = m ? +m[1] : 0, best = -1, bs = -1;
    var qw = Object.keys(words(q.q + ' ' + q.c[q.a] + ' ' + (q.ex || '')));
    TP.forEach(function (t, i) {
      var sc = 0;
      if (p && t.lo <= p && p <= t.hi) sc += 6; else if (p && Math.abs(p - t.lo) <= 1) sc += 2;
      if (q.sec && t.sec === q.sec) sc += 2;
      qw.forEach(function (w) { if (t.words[w]) sc += 0.6; });
      if (sc > bs) { bs = sc; best = i; }
    });
    return best;
  }
  // 4) 문제 (한 장에 1문제)
  var qStart = S.length;
  QS.forEach(function (q, k) {
    S.push({
      sec: '문제', t: (k + 1) + '. ' + q.q.replace(/\s+/g, ' ').slice(0, 30), pg: q.src || '',
      html: eb((q.hint ? q.hint + ' · ' : '') + '문제 ' + (k + 1) + ' / ' + QS.length, q.src || '') + '<h2 class="kq-q">' + esc(q.q) + '</h2>' +
        '<div class="kq" data-q="' + k + '">' + q.c.map(function (c, j) { return '<button type="button" class="kq-c" data-j="' + j + '"><span class="kq-n">' + NUMS[j] + '</span>' + esc(c) + '</button>'; }).join('') + '</div>' +
        '<div class="kq-ex" hidden></div>'
    });
  });
  // 5) 결과
  S.push({ sec: '문제', t: '결과', cls: 'kq-result', html: '' });

  // ---------- 화면 ----------
  document.title = CNAME;
  document.body.innerHTML =
    '<div id="stage"><div id="deck"><div id="prog"></div>' +
    S.map(function (s, i) { return '<section class="slide ' + (s.cls || '') + '" data-i="' + i + '">' + s.html + '</section>'; }).join('') +
    '</div></div>' +
    '<div id="bar"><button type="button" id="bToc" aria-label="목차 열기 (M)">☰ <span class="lbl">목차</span> <span class="k">M</span></button><span class="sep"></span>' +
    '<button type="button" id="bPrev" aria-label="이전 슬라이드">‹ <span class="lbl">이전</span></button><span class="num" id="num"></span>' +
    '<button type="button" id="bNext" aria-label="다음 슬라이드"><span class="lbl">다음</span> ›</button><span class="sep"></span>' +
    '<button type="button" id="bQuiz" aria-label="문제로 바로 가기">✎ <span class="lbl">문제</span></button>' +
    '<button type="button" id="bFs" aria-label="전체화면 (F)">⛶ <span class="lbl">전체화면</span> <span class="k">F</span></button></div>' +
    '<div id="th" hidden><div class="sheet" role="dialog" aria-label="관련 이론"><header><h2 id="thTitle"></h2><button type="button" id="thClose">닫기 ✕</button></header><div id="thBody"></div></div></div>' +
    '<div id="toc" hidden><div class="sheet" role="dialog" aria-label="목차"><header><h2>' + esc(CNAME) + '</h2><button type="button" id="tocClose">닫기 ✕</button></header><nav class="list" id="tocList"></nav></div></div>';

  var $ = function (id) { return document.getElementById(id); };
  var slides = [].slice.call(document.querySelectorAll('.slide'));
  var cur = 0;
  try { cur = Math.min(slides.length - 1, Math.max(0, parseInt(localStorage.getItem(KEY), 10) || 0)); } catch (e) { cur = 0; }

  // 문제 채점
  function paint(k) {
    var q = QS[k], box = document.querySelector('.kq[data-q="' + k + '"]'); if (!box) return;
    var pick = ANS[q.id], ex = box.parentElement.querySelector('.kq-ex');
    [].forEach.call(box.querySelectorAll('.kq-c'), function (b) {
      var j = +b.dataset.j; b.classList.remove('ok', 'no', 'dim');
      if (pick == null) return;
      if (j === q.a) b.classList.add('ok'); else if (j === pick) b.classList.add('no'); else b.classList.add('dim');
    });
    if (pick == null) { ex.hidden = true; ex.innerHTML = ''; return; }
    ex.hidden = false;
    ex.innerHTML = '<b class="' + (pick === q.a ? 'r' : 'w') + '">' + (pick === q.a ? '⭕ 정답!' : '❌ 오답 — 정답은 ' + NUMS[q.a]) + '</b> ' + hl(q.ex || '') +
      ' <button type="button" class="kq-re" data-q="' + k + '">다시 풀기</button>' +
      (TP.length && !q.noTheory ? ' <button type="button" class="kq-th' + (pick === q.a ? '' : ' hot') + '" data-q="' + k + '">📖 관련 이론 다시 보기</button>' : '');
  }
  function result() {
    var sl = slides[slides.length - 1], ok = 0, done = 0, wrong = [];
    QS.forEach(function (q, k) { var p = ANS[q.id]; if (p == null) return; done++; if (p === q.a) ok++; else wrong.push(k); });
    sl.innerHTML = eb('문제', '결과') + '<h2>결과 <span class="en">' + done + ' / ' + QS.length + ' 풀이 · 정답 ' + ok + '</span></h2>' +
      '<div class="body"><p class="small">' + (done ? '정답률 ' + Math.round(ok / done * 100) + '%' : '아직 푼 문제가 없어요.') + '</p>' +
      (wrong.length ? '<p class="small">틀린 문제 (누르면 그 문제로):</p><div class="toc">' + wrong.map(function (k) { return '<a href="#" class="kq-go" data-i="' + (qStart + k) + '">' + (k + 1) + '번</a>'; }).join('') + '</div>' : '') +
      '<p><button type="button" class="kq-reset">문제 처음부터 다시 풀기</button></p></div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.kq-c');
    if (b) { var k = +b.parentElement.dataset.q, q = QS[k]; if (ANS[q.id] == null) { ANS[q.id] = +b.dataset.j; saveAns(ANS); paint(k); } return; }
    var r = e.target.closest('.kq-re'); if (r) { delete ANS[QS[+r.dataset.q].id]; saveAns(ANS); paint(+r.dataset.q); return; }
    var th = e.target.closest('.kq-th'); if (th) { openTheory(topicOf(QS[+th.dataset.q])); return; }
    if (e.target.closest('#thClose') || e.target.id === 'th') { $('th').hidden = true; return; }
    var tn = e.target.closest('.th-nav'); if (tn) { openTheory(+tn.dataset.i); return; }
    var g = e.target.closest('.kq-go'); if (g) { e.preventDefault(); show(+g.dataset.i); return; }
    if (e.target.closest('.kq-reset')) { ANS = {}; saveAns(ANS); QS.forEach(function (_, k) { paint(k); }); show(qStart); }
  });

  // 관련 이론 창 (문제 화면 위에 띄움 → 닫으면 같은 문제로 돌아옴)
  function openTheory(i) {
    var t = TP[i]; if (!t) return;
    $('thTitle').textContent = '📖 ' + t.t + (t.pg ? ' (' + t.pg + ')' : '');
    $('thBody').innerHTML = '<section class="slide on th">' + t.html + '</section>' +
      '<div class="th-foot">' + (i > 0 ? '<button type="button" class="th-nav" data-i="' + (i - 1) + '">‹ 앞 주제</button>' : '') +
      '<button type="button" id="thBack">✎ 문제로 돌아가기</button>' +
      (i < TP.length - 1 ? '<button type="button" class="th-nav" data-i="' + (i + 1) + '">뒤 주제 ›</button>' : '') + '</div>';
    $('th').hidden = false; $('thBody').scrollTop = 0;
    $('thBack').onclick = function () { $('th').hidden = true; };
  }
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
  function fitSlide(sl) {
    if (isFlow()) return;
    var parts = [].slice.call(sl.querySelectorAll('.body, .cards, table.tb, .l, .r, .kq'));
    parts.forEach(function (p) { p.style.zoom = ''; });
    var z = 1, guard = 0;
    while (sl.scrollHeight > sl.clientHeight + 2 && z > 0.55 && guard++ < 20) {
      z -= 0.05;
      parts.forEach(function (p) { if (!p.parentElement.closest('.body, .cards, table.tb, .l, .r, .kq')) p.style.zoom = z; });
    }
  }
  function show(i) {
    cur = Math.max(0, Math.min(slides.length - 1, i));
    if (cur === slides.length - 1) result();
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
  $('bQuiz').onclick = function () { show(qStart); };
  $('bToc').onclick = function () { toc(true); };
  $('tocClose').onclick = function () { toc(false); };
  $('toc').onclick = function (e) { if (e.target.id === 'toc') toc(false); };
  $('tocList').onclick = function (e) { var a = e.target.closest('a'); if (!a) return; e.preventDefault(); show(+a.dataset.i); toc(false); };
  $('bFs').onclick = fs;
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key;
    if (cur >= qStart && cur < slides.length - 1 && /^[1-5]$/.test(k)) { var b = slides[cur].querySelector('.kq-c[data-j="' + (+k - 1) + '"]'); if (b) b.click(); return; }
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); show(cur + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); show(cur - 1); }
    else if (k === 'Home') show(0);
    else if (k === 'End') show(slides.length - 1);
    else if (k === 'm' || k === 'M') toc($('toc').hidden);
    else if (k === 'f' || k === 'F') fs();
    else if (k === 'Escape') { toc(false); $('th').hidden = true; }
  });
  var sx = null;
  $('stage').addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  $('stage').addEventListener('touchend', function (e) {
    if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 60) show(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });
  window.addEventListener('resize', function () { scale(); fitSlide(slides[cur]); });
  QS.forEach(function (_, k) { paint(k); });
  scale(); show(cur);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitSlide(slides[cur]); });
})();
