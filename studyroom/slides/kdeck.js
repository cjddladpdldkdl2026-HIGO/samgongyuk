/* 임상운동학 장 슬라이드 (2교시) — 근육 카드가 아니라 장·주제별
   표지 → 주제 슬라이드(책 순서) → 한눈에 정리 → 문제(한 장에 1문제, 보기를 누르면 바로 채점·해설) → 결과
   문제풀이 모드(KIN_QUIZ): 위쪽 문제 번호 줄 + 왼쪽 장 사이드바(둘 다 접을 수 있음) + 해설 옆 교과서 그림
   데이터: window.KIN (data/kin-k5.js …), 장: window.KIN_CH */
(function () {
  'use strict';
  var KIN = window.KIN || {};
  var CHS = (KIN.chapters || []).slice().sort(function (a, b) { return a.no - b.no; });
  var NUMS = ['①', '②', '③', '④', '⑤'];
  var QUIZ = !!window.KIN_QUIZ;
  // 과목 설정 (기능해부학 기말고사는 data/fa-final.js 가 meta 를 채움 · 없으면 임상운동학)
  var META = KIN.meta || {};
  var PFX = 'mypt.kdeck.' + (META.ns ? META.ns + '.' : '');   // 과목마다 기록을 따로
  var EXPFX = META.examPfx || 'mypt.exam.kin.';
  var UIKEY = PFX + 'ui';
  var MINFIG = 5;   // 해설에 그림 번호가 있거나 교과서 같은 쪽 그림일 때만 붙임 (그 외엔 그림 없음)

  var RANDKEY = PFX + 'rand', RAND_N = 20;
  // 문제집 찾기: 장(k5…), 기말고사(final, final-k5…), 무작위(final-rand), 주제만 골라 풀기(<문제집>~<주제 번호>)
  function findC(cid) {
    cid = String(cid);
    if (cid === 'final-rand') return randC();
    var t = cid.indexOf('~');
    if (t > 0) {
      var B = findC(cid.slice(0, t)), g = B && subGroups(B)[+cid.slice(t + 1)];
      if (!g) return null;
      return { id: cid, no: B.no, name: B.name, en: B.en, pages: B.pages, slides: B.slides, questions: g.qs,
        label: labelOf(B) + ' · ' + g.label, kicker: B.kicker, figId: B.figId || B.id, ansId: B.id };
    }
    return cid === 'final' ? KIN.final : cid.indexOf('final-') === 0 ? ((KIN.finals || {})[cid] || (KIN.extras || {})[cid]) : CHS.filter(function (c) { return c.id === cid; })[0];
  }
  function isFinal(id) { return String(id) === 'final' || String(id).indexOf('final-') === 0; }
  function baseOf(id) { return String(id).split('~')[0]; }
  function labelOf(B) { return B.label || (B.id === 'final' ? (META.allName || '힌트 순서 전체') : B.no + '장 ' + String(B.name).replace(' 기말고사', '')); }
  // 장 안의 주제 묶음: 기말고사는 교수님 힌트, 장 문제풀이는 교과서 큰 제목(골학·관절학 …)
  function subGroups(B) {
    if (B._groups) return B._groups;
    var out = [], at = {};
    (B.questions || []).forEach(function (q) {
      var k = isFinal(B.id) ? q.hint : q.sec; if (!k) return;
      if (at[k] == null) { at[k] = out.length; out.push({ key: k, label: String(k).replace(/^힌트\s*/, ''), qs: [] }); }
      out[at[k]].qs.push(q);
    });
    B._groups = out.length > 1 || isFinal(B.id) ? out : [];
    return B._groups;
  }
  // 기말고사 전체(145문제)에서 무작위 20문제 — 뽑은 문제는 기억해 두고 "새로 뽑기" 때만 바꿈
  function drawRand() {
    var all = ((KIN.final || {}).questions || []).map(function (q) { return q.id; });
    for (var i = all.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = all[i]; all[i] = all[j]; all[j] = t; }
    // 뉴만 기말고사처럼 힌트(묶음)가 있으면 힌트마다 1문제씩 (24힌트 → 24문제), 없으면 예전처럼 RAND_N문제
    var byHint = {}, order = [];
    ((KIN.final || {}).questions || []).forEach(function (q) { var h = /^힌트 \d+/.test(q.hint || '') ? q.hint : ''; if (!h) return; if (!byHint[h]) { byHint[h] = []; order.push(h); } byHint[h].push(q.id); });
    var pick = order.length > 1 ? order.map(function (h) { var a = byHint[h]; return a[Math.floor(Math.random() * a.length)]; }) : all.slice(0, RAND_N);
    saveJ(RANDKEY, { ids: pick, at: Date.now() });
    [PFX + 'ans.final-rand', EXPFX + 'final-rand', PFX + 'q.final-rand'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) { /* 무시 */ } });
  }
  function randN() { var h = {}; ((KIN.final || {}).questions || []).forEach(function (q) { if (/^힌트 \d+/.test(q.hint || '')) h[q.hint] = 1; }); var k = Object.keys(h).length; return k > 1 ? k : RAND_N; }
  function randC() {
    var F = KIN.final; if (!F) return null;
    var R = loadJ(RANDKEY); if (!R.ids || !R.ids.length) { drawRand(); R = loadJ(RANDKEY); }
    var by = {}; F.questions.forEach(function (q) { by[q.id] = q; });
    var qs = R.ids.map(function (id) { return by[id]; }).filter(Boolean);
    return { id: 'final-rand', no: F.no, name: '무작위 ' + qs.length + '문제', label: '🎲 무작위 ' + qs.length + '문제', kicker: F.kicker, en: F.en, slides: F.slides, questions: qs, figId: F.id };
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hl(s) { return esc(s).replace(/==([\s\S]+?)==/g, '<mark class="hl">$1</mark>').replace(/\n/g, '<br>'); }
  function loadJ(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function saveJ(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 무시 */ } }
  function words(t) { var o = {}; String(t).replace(/==/g, '').replace(/[가-힣]{2,}|[A-Za-z]{3,}/g, function (w) { o[w.toLowerCase()] = 1; }); return o; }
  var $ = function (id) { return document.getElementById(id); };

  // ---------- 지금 열려 있는 장의 상태 (load 가 채움) ----------
  var CID, C, QS, CH, CNAME, KEY, AKEY, ANS, S, TP, qStart, slides, cur;
  var UI = loadJ(UIKEY);
  if (UI.qn == null) UI.qn = 1;
  if (UI.cs == null) UI.cs = window.innerWidth >= 900 ? 1 : 0;

  function eb(sec, pg) { return '<div class="eb"><span class="ch">' + CH + '</span><span class="sec">' + esc(sec) + '</span>' + (pg ? '<span class="pg">' + esc(pg) + '</span>' : '') + '</div>'; }
  function figRef(ref) { return (((window.KIN_FIGS || {})[ref[0]]) || {})[ref[1]] || []; }
  function figHtml(x) { return '<figure class="kfig"><img src="' + esc(x.src) + '" alt="' + esc(x.cap) + '"><figcaption>' + esc(x.cap) + ' <span>(교과서 ' + x.p + '쪽)</span>' + (x.note ? '<b class="kfig-note">' + esc(x.note) + '</b>' : '') + '</figcaption></figure>'; }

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

  // 해설 옆에 보여 줄 교과서 그림: 해설에 "그림 5.4" 처럼 적힌 것 > 같은 쪽 > 관련 주제의 그림 중 단어가 겹치는 것
  function relFigs(q) {
    var F = window.KIN_FIGS || {};
    if (!Object.keys(F).length || q.noTheory) return [];
    var qf = (window.Q_FIGS || {})[q.orig || q.id];   // 문제별로 직접 지정한 그림(data/qfigs-kin.js)이 있으면 그것을 씀
    if (qf) { var got = []; Object.keys(F).forEach(function (cid) { Object.keys(F[cid]).forEach(function (i) { (F[cid][i] || []).forEach(function (x) { if (qf.indexOf(x.src.replace(/^.*\//, '').replace(/\.jpg$/, '')) >= 0 && got.indexOf(x) < 0) got.push(x); }); }); });
      got.sort(function (a, b) { return qf.indexOf(a.src.replace(/^.*\//, '').replace(/\.jpg$/, '')) - qf.indexOf(b.src.replace(/^.*\//, '').replace(/\.jpg$/, '')); });
      if (got.length) return got.slice(0, 2); }
    var pool = [], seen = {};
    function add(x, sc) {
      if (seen[x.src]) { seen[x.src].sc += sc; return; }
      seen[x.src] = { f: x, sc: sc }; pool.push(seen[x.src]);
    }
    var t = TP[topicOf(q)];
    if (t) figRef(t.fig).forEach(function (x) { add(x, q._fixed != null && t.fig[0] === 'fa' ? 6 : 2); });  // 기능해부학: 문제의 그 근육 그림은 늘 붙임
    var m = String((q.ex || '') + ' ' + (q.src || '')).match(/p\.\s?(\d{3})/), pg = m ? +m[1] : 0;
    if (pg) TP.forEach(function (tt) { figRef(tt.fig).forEach(function (x) { if (x.p === pg) add(x, 5); }); });
    var refs = (String(q.q) + ' ' + String(q.ex || '')).match(/그림\s?\d+\.\d+/g) || [];
    refs.forEach(function (r) {
      var re = new RegExp('^' + r.replace(/\s/g, '\\s?').replace(/\./g, '\\.') + '(?!\\d)');
      Object.keys(F).forEach(function (cid) { Object.keys(F[cid]).forEach(function (i) { (F[cid][i] || []).forEach(function (x) { if (re.test(x.cap)) add(x, 10); }); }); });
    });
    var qw = words(q.q + ' ' + q.c[q.a] + ' ' + (q.ex || ''));
    pool.forEach(function (p) { Object.keys(words(p.f.cap)).forEach(function (w) { if (qw[w]) p.sc += 0.6; }); });
    pool.sort(function (a, b) { return b.sc - a.sc; });
    if (!pool.length || pool[0].sc < MINFIG) return [];
    var top = pool[0].sc;
    return pool.filter(function (p) { return p.sc >= Math.max(MINFIG, top * 0.35); }).slice(0, 2).map(function (p) { return p.f; });
  }

  // 사이드바 위쪽 장 단추 (장 문제풀이면 5~8장, 기말고사면 힌트 순서 · 5~8장 · 무작위 20문제)
  function groupItems() {
    if (isFinal(CID)) {
      var a = KIN.final ? [{ id: 'final', label: META.allTab || '🎯 힌트 순서', sub: META.allSub || '전체' }] : [];
      Object.keys(KIN.finals || {}).forEach(function (id) { var F = KIN.finals[id]; a.push({ id: id, label: F.tab || F.no + '장', sub: F.tabSub || F.name.replace(' 기말고사', '') }); });
      if (KIN.final && !META.noRand) a.push({ id: 'final-rand', label: '🎲 무작위', sub: randN() + '문제' });
      Object.keys(KIN.extras || {}).forEach(function (id) { var X = KIN.extras[id]; a.push({ id: id, label: X.tab || X.label, sub: X.tabSub || '' }); });   // 멍청이들 문제 (data/dumb.js) — 맨 밑
      return a;
    }
    return CHS.map(function (c) { return { id: c.id, label: c.no + '장', sub: c.name }; });
  }

  function load(cid) {
    CID = cid; C = findC(cid); thCur = -1;
    if (!C) { document.body.textContent = '장을 찾지 못했어요: ' + cid; return; }
    QS = C.questions || [];
    CH = C.kicker || 'CHAPTER ' + C.no;
    CNAME = C.label || (C.no + '장 ' + C.name);
    KEY = PFX + (QUIZ ? 'q.' : '') + CID; AKEY = PFX + 'ans.' + (C.ansId || CID);
    ANS = loadJ(AKEY);
    S = []; TP = [];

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
    (C.slides || []).forEach(function (s) {
      var left = '', fref = s._fig || [C.figId || C.id, TP.length], fl = figRef(fref);
      if (s.items && s.items.length) left += '<ul class="small">' + s.items.map(function (x) { return '<li>' + hl(x) + '</li>'; }).join('') + '</ul>';
      if (s.cards && s.cards.length) left += '<div class="cards ' + (s.cards.length >= 3 ? 'c3' : 'c2') + '">' + s.cards.map(function (c, i) {
        return '<div class="card ' + ['b', 't', 'm', 'g'][i % 4] + '"><h4>' + hl(c.h) + '</h4>' + (c.items || []).map(hl).join('<br>') + '</div>';
      }).join('') + '</div>';
      if (s.table && s.table.rows) left += '<table class="tb"><thead><tr>' + s.table.head.map(function (h) { return '<th>' + hl(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        s.table.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + hl(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
      if (fl.length) left += '<div class="kfigs">' + fl.map(figHtml).join('') + '</div>';
      var right = '';
      if (s.prof && s.prof.length) right += '<div class="note prof" data-h="⭐ 교수님 강조">' + s.prof.map(hl).join('<br>') + '</div>';
      if (s.tip) right += '<div class="note" data-h="🎓 선배 팁">' + hl(s.tip) + '</div>';
      var pm = String(s.pg || '').match(/(\d{3})(?:\D+(\d{3}))?/);
      TP.push({
        sec: s.sec, t: s.t, pg: s.pg, lo: pm ? +pm[1] : 0, hi: pm ? +(pm[2] || pm[1]) : 0, fig: fref,
        words: words(s.t + ' ' + (s.items || []).join(' ') + ' ' + (s.cards || []).map(function (c) { return c.h + ' ' + (c.items || []).join(' '); }).join(' ') + ' ' + (s.table ? s.table.rows.map(function (r) { return r.join(' '); }).join(' ') : '') + ' ' + (s.prof || []).join(' ')),
        html: eb(s.sec, s.pg) + '<h2>' + esc(s.t) + '</h2>' +
          (right ? '<div class="body split narrow"><div class="col">' + left + '</div><div class="col">' + right + '</div></div>' : '<div class="body">' + left + '</div>')
      });
    });
    if (!QUIZ) {
      TP.forEach(function (t) { S.push(t); });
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
    // 4) 문제 (한 장에 1문제)
    qStart = S.length;
    QS.forEach(function (q, k) {
      S.push({
        sec: '문제', t: (k + 1) + '. ' + q.q.replace(/\s+/g, ' ').slice(0, 30), pg: q.src || '',
        html: eb((q.hint ? q.hint + ' · ' : '') + '문제 ' + (k + 1) + ' / ' + QS.length, q.src || '') +
          '<h2 class="kq-q"><span class="kq-no">' + (k + 1) + '</span>' + esc(q.q) + '</h2>' +
          (q.clues ? '<dl class="kq-clue">' + q.clues.map(function (c) { return '<dt>' + esc(c[0]) + '</dt><dd>' + esc(c[1]) + '</dd>'; }).join('') + '</dl>' : '') +
          '<div class="kq-main"><div class="kq-left"><div class="kq" data-q="' + k + '">' + q.c.map(function (c, j) { return '<button type="button" class="kq-c" data-j="' + j + '"><span class="kq-n">' + NUMS[j] + '</span>' + esc(c) + '</button>'; }).join('') + '</div>' +
          '<div class="kq-ex" hidden></div></div><div class="kq-side" hidden></div></div>'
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
      (QUIZ ? navHtml() + sideHtml() : '') +
      '<div id="bar"><button type="button" id="bToc" aria-label="목차 열기 (M)">☰ <span class="lbl">목차</span> <span class="k">M</span></button><span class="sep"></span>' +
      '<button type="button" id="bPrev" aria-label="이전 슬라이드">‹ <span class="lbl">이전</span></button><span class="num" id="num"></span>' +
      '<button type="button" id="bNext" aria-label="다음 슬라이드"><span class="lbl">다음</span> ›</button><span class="sep"></span>' +
      '<button type="button" id="bQuiz" aria-label="문제로 바로 가기">✎ <span class="lbl">문제</span></button>' +
      '<button type="button" id="bFs" aria-label="전체화면 (F)">⛶ <span class="lbl">전체화면</span> <span class="k">F</span></button></div>' +
      '<div id="th" hidden><div class="sheet" role="dialog" aria-label="관련 이론"><header><h2 id="thTitle"></h2><button type="button" id="thClose" aria-label="닫기" title="닫기 (Esc)">✕</button></header><div id="thBody"></div></div></div>' +
      '<div id="toc" hidden><div class="sheet" role="dialog" aria-label="목차"><header><h2>' + esc(CNAME) + '</h2><button type="button" id="tocClose">닫기 ✕</button></header><nav class="list" id="tocList"></nav></div></div>';

    slides = [].slice.call(document.querySelectorAll('.slide'));
    cur = 0;
    try { cur = Math.min(slides.length - 1, Math.max(0, parseInt(localStorage.getItem(KEY), 10) || 0)); } catch (e) { cur = 0; }

    // 목차
    var lastSec = null, tocHtml = '';
    S.forEach(function (s, i) {
      if (s.sec !== lastSec) { tocHtml += '<h3>' + esc(s.sec) + '</h3>'; lastSec = s.sec; }
      tocHtml += '<a href="#" data-i="' + i + '"><span class="n">' + (i + 1) + '</span><span class="tt">' + esc(s.t) + '</span>' + (s.pg ? '<span class="p">' + esc(s.pg) + '</span>' : '') + '</a>';
    });
    $('tocList').innerHTML = tocHtml;

    $('bPrev').onclick = function () { show(cur - 1); };
    $('bNext').onclick = function () { show(cur + 1); };
    $('bQuiz').onclick = function () { show(qStart); };
    $('bToc').onclick = function () { toc(true); };
    $('tocClose').onclick = function () { toc(false); };
    $('toc').onclick = function (e) { if (e.target.id === 'toc') toc(false); };
    $('tocList').onclick = function (e) { var a = e.target.closest('a'); if (!a) return; e.preventDefault(); show(+a.dataset.i); toc(false); };
    $('bFs').onclick = fs;

    QS.forEach(function (_, k) { paint(k); });
    layout(); show(cur);
    if (QUIZ) applyExam();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitSlide(slides[cur]); });
  }

  // ---------- 문제 번호 줄 · 장 사이드바 ----------
  function navHtml() {
    return '<div id="qnav" class="' + (UI.qn ? '' : 'closed') + (UI.qall ? ' all' : '') + '"><div class="qh">' +
      '<button type="button" class="tg" id="csToggle" aria-label="장 목록 접기·펴기">☰ 장</button>' +
      '<b class="t">' + esc(CNAME) + '</b><span class="cl" id="qnCur"></span><span class="sp"></span>' +
      '<button type="button" class="tg" id="qnAll" aria-label="문제 번호 한 줄·전체 보기"></button>' +
      '<button type="button" class="tg" id="qnReset" aria-label="모든 문제 다시 풀기">↺ <span class="lbl">모든 문제 </span>다시 풀기</button>' +
      '<button type="button" class="tg" id="qnToggle" aria-label="문제 번호 접기·펴기"></button></div>' +
      '<div id="qnList">' + QS.map(function (_, k) { return '<button type="button" class="qn" data-k="' + k + '">' + (k + 1) + '</button>'; }).join('') + '<button type="button" class="qn res" data-k="res">결과</button></div></div>';
  }
  function sideHtml() {
    return '<aside id="cside" aria-label="장 선택"><h3>' + esc(META.side || '뉴만 임상운동학') + ' · ' + (isFinal(CID) ? '기말고사' : '문제풀이') + '</h3><div id="csList"></div></aside>';
  }

  // ---------- 시험지 모드 (slides/exam.js) ----------
  var EXI = null;
  // 시험지 모드는 문제집(장·기말고사)마다 따로 기억
  function examOn() { return QUIZ && !META.noExam && !!(UI.exams || {})[CID] && !!window.ExamPaper; }
  function setExam(id, on) { UI.exams = UI.exams || {}; if (on) UI.exams[id] = 1; else delete UI.exams[id]; delete UI.exam; saveJ(UIKEY, UI); }
  function applyExam() {
    if (EXI) { EXI.destroy(); EXI = null; }
    var box = $('exam'); if (box) box.remove();
    var on = examOn();
    document.body.classList.toggle('exam', on);
    updSide();
    if (on) {
      box = document.createElement('div'); box.id = 'exam'; document.body.appendChild(box);
      var fin = isFinal(CID);
      EXI = window.ExamPaper.mount(box, {
        key: EXPFX + CID,
        title: META.examTitle || '임상운동학 ' + (fin ? '기말고사' : '문제풀이'),
        sub: CNAME + ' · ' + QS.length + '문항',
        brand: META.brand || '비밀이에요 · 뉴만 Kinesiology 4판',
        tools: '<button type="button" id="exCs" aria-label="장 목록 접기·펴기">☰ 장</button>',
        questions: QS.map(function (q, k) {
          return {
            id: q.id, q: q.q, c: q.c, a: q.a, src: q.src || '', tag: q.hint || q.sec || '',
            exHtml: hl(q.ex || '') + (window.WHY_HTML ? WHY_HTML(q) : '') + (window.M3D_LINKS ? M3D_LINKS(q) : ''), figs: relFigs(q),
            extra: TP.length && !q.noTheory ? '<button type="button" class="kq-th" data-q="' + k + '">📖 관련 이론 보기</button>' : ''
          };
        }),
        onCommit: function (q, pick) { ANS[q.id] = pick; saveJ(AKEY, ANS); paint(QS.map(function (x) { return x.id; }).indexOf(q.id)); },
        onExit: function () { setExam(CID, false); applyExam(); }
      });
    }
    layout();
  }
  // 답 기록: 주제만 골라 푼 것도 그 장의 기록에 같이 남음 (ansId)
  function progressOf(ansId, qs) {
    var A = ansId === (C.ansId || CID) ? ANS : loadJ(PFX + 'ans.' + ansId), done = 0, ok = 0;
    qs.forEach(function (q) { var p = A[q.id]; if (p == null) return; done++; if (p === q.a) ok++; });
    return { done: done, ok: ok, n: qs.length };
  }
  function pipHtml(p) { return '<span class="cs-pip' + (p.done === p.n && p.n ? ' done' : p.done ? ' part' : '') + '">' + p.done + '/' + p.n + '</span>'; }
  // 기능해부학 순환학습 사이드바와 같은 모양: 장 단추 → 장 이름·현황 → 시험지 단추 → 주제 목록(누르면 그 주제 문제만)
  function updSide() {
    var el = $('csList'); if (!el) return;
    var base = baseOf(CID), B = findC(base) || C;
    var tabs = '<div class="cs-tabs" role="group" aria-label="장">' + groupItems().map(function (g) {
      var c = g.id === base ? B : findC(g.id), p = progressOf(g.id, (c && c.questions) || []);
      // 장마다 마지막으로 푼 기록: 맞힌 수 / 푼 수
      var sc = p.done ? '<b class="cs-sc' + (p.ok / p.done >= 0.8 ? ' hi' : p.ok / p.done < 0.6 ? ' lo' : '') + '">' + p.ok + '/' + p.done + ' 맞힘</b>' : '<b class="cs-sc">' + p.n + '문제</b>';
      return '<button type="button" class="cs-go" data-id="' + esc(g.id) + '" aria-pressed="' + (g.id === base) + '" title="' + esc(g.label + ' ' + g.sub + ' · ' + p.n + '문제 중 ' + p.done + '개 풂, ' + p.ok + '개 맞힘') + '">' +
        '<span class="cs-l">' + esc(g.label) + '</span><small>' + esc(g.sub) + '</small>' + sc + '</button>';
    }).join('') + '</div>';
    var pb = progressOf(B.id, B.questions || []), pc = progressOf(C.ansId || CID, QS);
    var head = '<div class="cs-unit"><span class="path">' + (isFinal(CID) ? '기말고사' : '문제풀이') + (CID !== base ? ' · ' + esc(labelOf(B)) : '') + '</span>' +
      '<h2>' + esc(CID !== base ? CNAME.split(' · ').slice(1).join(' · ') : labelOf(B)) + '</h2>' +
      '<span class="meta">' + QS.length + '문제 · 푼 ' + pc.done + ' · 정답 ' + pc.ok + (pc.done ? ' (' + Math.round(pc.ok / pc.done * 100) + '%)' : '') + '</span></div>';
    var exb = window.ExamPaper && !META.noExam ? '<button type="button" id="exToggle" class="cs-exam' + (examOn() ? '' : ' pri') + '">' + (examOn() ? '✎ 한 문제씩 풀기로' : '📝 시험지 모드로 풀기') + '</button>' : '';
    var list = '';
    if (base === 'final-rand') {
      list = '<div class="cs-sec"><h4>무작위 문제 <span>기말고사 전체 ' + ((KIN.final || {}).questions || []).length + '문제 중</span></h4>' +
        '<button type="button" id="csRand" class="cs-new">🔄 새로 ' + RAND_N + '문제 뽑기</button><p class="cs-note">새로 뽑으면 지금 무작위 문제의 답은 지워져요.</p></div>';
    } else {
      var gs = subGroups(B);
      if (gs.length) list = '<div class="cs-sec"><h4>' + (B.subName || (isFinal(base) ? '힌트별 문제' : '주제별 문제')) + ' <span>누르면 그 문제만</span></h4><table class="cs-tbl"><tbody>' +
        '<tr class="cs-go' + (CID === base ? ' cur' : '') + '" data-id="' + esc(base) + '"><td class="tn">전체 문제</td><td>' + pipHtml(pb) + '</td></tr>' +
        gs.map(function (g, i) {
          var id = base + '~' + i;
          return '<tr class="cs-go' + (CID === id ? ' cur' : '') + '" data-id="' + esc(id) + '"><td class="tn">' + esc(g.label) + '</td><td>' + pipHtml(progressOf(B.id, g.qs)) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    el.innerHTML = tabs + head + exb + list;
    var cr = el.querySelector('tr.cur'); if (cr && cr.offsetTop > el.parentElement.clientHeight - 60) cr.scrollIntoView({ block: 'nearest' });
  }
  function updNav() {
    var nav = $('qnav'); if (!nav) return;
    [].forEach.call(nav.querySelectorAll('.qn[data-k]'), function (b) {
      if (b.dataset.k === 'res') { b.classList.toggle('cur', cur === slides.length - 1); return; }
      var k = +b.dataset.k, q = QS[k], p = ANS[q.id];
      b.className = 'qn' + (p == null ? '' : p === q.a ? ' ok' : ' no') + (cur === qStart + k ? ' cur' : '');
    });
    var k0 = cur - qStart, ok = 0, done = 0;
    QS.forEach(function (q) { var p = ANS[q.id]; if (p == null) return; done++; if (p === q.a) ok++; });
    $('qnCur').textContent = (k0 >= 0 && k0 < QS.length ? '지금 ' + (k0 + 1) + '번 · ' : '') + '푼 ' + done + '/' + QS.length + ' · 정답 ' + ok;
    $('qnToggle').textContent = UI.qn ? '번호 접기' : '문제 번호 펴기 ▼';
    $('qnAll').textContent = UI.qall ? '한 줄로 ▲' : '번호 전체 ▼'; $('qnAll').hidden = !UI.qn;
    $('csToggle').setAttribute('aria-expanded', UI.cs ? 'true' : 'false');
    var c = nav.querySelector('.qn.cur'), l = $('qnList');
    if (c && UI.qn && UI.qall) { var top = c.offsetTop - l.offsetTop; if (top < l.scrollTop || top + c.offsetHeight > l.scrollTop + l.clientHeight) l.scrollTop = Math.max(0, top - 6); }
    else if (c && UI.qn) { var left = c.offsetLeft - l.offsetLeft; if (left < l.scrollLeft || left + c.offsetWidth > l.scrollLeft + l.clientWidth) l.scrollLeft = Math.max(0, left - l.clientWidth / 2); }
  }
  // 위·왼쪽 줄 높이·폭만큼 슬라이드 판을 비켜 줌
  function layout() {
    var nav = $('qnav'), flow = window.innerWidth < 760;
    if (nav) { nav.classList.toggle('closed', !UI.qn); nav.classList.toggle('all', !!UI.qall); }
    document.body.classList.toggle('cs-off', !UI.cs);
    document.body.classList.toggle('qn-on', !!nav);
    document.body.style.setProperty('--qn-h', nav && !examOn() ? nav.offsetHeight + 'px' : '0px');
    document.body.style.setProperty('--cs-w', nav && UI.cs && !flow ? '250px' : '0px');
    scale(); if (slides) fitSlide(slides[cur]);
    if (EXI) EXI.fit();
    updNav();
  }

  // ---------- 문제 채점 ----------
  function paint(k) {
    var q = QS[k], box = document.querySelector('.kq[data-q="' + k + '"]'); if (!box) return;
    var pick = ANS[q.id], main = box.closest('.kq-main'), ex = main.querySelector('.kq-ex'), side = main.querySelector('.kq-side');
    [].forEach.call(box.querySelectorAll('.kq-c'), function (b) {
      var j = +b.dataset.j; b.classList.remove('ok', 'no', 'dim');
      if (pick == null) return;
      if (j === q.a) b.classList.add('ok'); else if (j === pick) b.classList.add('no'); else b.classList.add('dim');
    });
    if (pick == null) { ex.hidden = true; ex.innerHTML = ''; side.hidden = true; side.innerHTML = ''; main.classList.remove('has-fig'); updNav(); updSide(); return; }
    ex.hidden = false;
    if (q.img) {   // 근육(data/mus-quiz.js): 해설 대신 그 근육 그림
      ex.innerHTML = '<b class="' + (pick === q.a ? 'r' : 'w') + '">' + (pick === q.a ? '⭕ 정답!' : '❌ 오답 — 정답은 ' + NUMS[q.a]) + '</b> <button type="button" class="kq-re" data-q="' + k + '">다시 풀기</button>' +
        '<figure class="kfig kq-img"><img src="' + esc(q.img) + '" alt="' + esc(q.imgCap || '') + '"><figcaption>' + esc(q.imgCap || '') + '</figcaption></figure>';
      side.hidden = true; side.innerHTML = ''; main.classList.remove('has-fig');
      updNav(); updSide();
      if (slides && slides[cur] && slides[cur].contains(box)) fitSlide(slides[cur]);
      return;
    }
    ex.innerHTML = '<b class="' + (pick === q.a ? 'r' : 'w') + '">' + (pick === q.a ? '⭕ 정답!' : '❌ 오답 — 정답은 ' + NUMS[q.a]) + '</b> ' + hl(q.ex || '') + (window.WHY_HTML ? WHY_HTML(q, pick) : '') + (window.M3D_LINKS ? M3D_LINKS(q) : '') +
      ' <button type="button" class="kq-re" data-q="' + k + '">다시 풀기</button>' +
      (TP.length && !q.noTheory ? ' <button type="button" class="kq-th' + (pick === q.a ? '' : ' hot') + '" data-q="' + k + '">📖 관련 이론 다시 보기</button>' : '');
    var fl = relFigs(q);
    side.hidden = !fl.length; side.innerHTML = fl.map(figHtml).join(''); main.classList.toggle('has-fig', !!fl.length);
    updNav(); updSide();
    if (slides && slides[cur] && slides[cur].contains(box)) fitSlide(slides[cur]);
  }
  function result() {
    var sl = slides[slides.length - 1], ok = 0, done = 0, wrong = [];
    QS.forEach(function (q, k) { var p = ANS[q.id]; if (p == null) return; done++; if (p === q.a) ok++; else wrong.push(k); });
    sl.innerHTML = eb('문제', '결과') + '<h2>결과 <span class="en">' + done + ' / ' + QS.length + ' 풀이 · 정답 ' + ok + '</span></h2>' +
      '<div class="body"><p class="small">' + (done ? '정답률 ' + Math.round(ok / done * 100) + '%' : '아직 푼 문제가 없어요.') + '</p>' +
      (wrong.length ? '<p class="small">틀린 문제 (누르면 그 문제로):</p><div class="toc">' + wrong.map(function (k) { return '<a href="#" class="kq-go" data-i="' + (qStart + k) + '">' + (k + 1) + '번</a>'; }).join('') + '</div>' : '') +
      '<p><button type="button" class="kq-reset">문제 처음부터 다시 풀기</button></p></div>';
  }

  // 관련 이론 창 (문제 화면 위에 띄움 → 닫으면 같은 문제로 돌아옴)
  // 슬라이드 그대로(1920×1080) 팝업으로 띄움 — 화면에 맞춰 줄이고, 글이 넘치면 슬라이드처럼 조금 줄여 맞춤
  var thCur = -1;
  function openTheory(i) {
    var t = TP[i]; if (!t) return;
    thCur = i;
    $('thTitle').textContent = '📖 ' + t.t + (t.pg ? ' (' + t.pg + ')' : '');
    $('thBody').innerHTML = '<div class="th-deck"><section class="slide on th">' + t.html + '</section></div>';
    var foot = $('th').querySelector('.th-foot');
    if (!foot) { foot = document.createElement('div'); foot.className = 'th-foot'; $('th').querySelector('.sheet').appendChild(foot); }
    foot.innerHTML = '<button type="button" class="th-nav" data-i="' + (i - 1) + '"' + (i > 0 ? '' : ' disabled') + '>‹ 앞 주제</button>' +
      '<button type="button" id="thBack">✎ 문제로 돌아가기</button>' +
      '<button type="button" class="th-nav" data-i="' + (i + 1) + '"' + (i < TP.length - 1 ? '' : ' disabled') + '>뒤 주제 ›</button>';
    $('th').hidden = false;
    $('thBack').onclick = closeTheory;
    fitTheory();
    var sl = $('thBody').querySelector('.slide');
    [].forEach.call(sl.querySelectorAll('img'), function (im) { if (!im.complete) im.addEventListener('load', fitTheory); });
    $('thClose').focus();
  }
  function closeTheory() { var th = $('th'); if (th) th.hidden = true; thCur = -1; }
  function fitTheory() {
    var th = $('th'); if (!th || th.hidden) return;
    var foot = th.querySelector('.th-foot'), fh = foot ? foot.offsetHeight : 0;
    var s = Math.min(window.innerWidth * 0.94 / 1920, (window.innerHeight * 0.94 - fh) / 1080);
    var body = $('thBody'), deck = body.querySelector('.th-deck'); if (!deck) return;
    body.style.width = Math.round(1920 * s) + 'px'; body.style.height = Math.round(1080 * s) + 'px';
    deck.style.transform = 'scale(' + s + ')';
    var sl = deck.querySelector('.slide'), parts = [].slice.call(sl.querySelectorAll(FIT)), z = 1, guard = 0;
    parts.forEach(function (p) { p.style.zoom = ''; });
    while (sl.scrollHeight > sl.clientHeight + 2 && z > 0.5 && guard++ < 24) {
      z -= 0.05;
      parts.forEach(function (p) { if (!p.parentElement.closest(FIT)) p.style.zoom = z; });
    }
  }

  function isFlow() { return window.innerWidth < 760; }
  // 문제풀이 모드는 큰 슬라이드를 줄여 보이지 않고, 화면 폭에 맞춰 글자가 흐르게 (글씨가 작아지지 않게)
  function noScale() { return isFlow() || QUIZ; }
  function scale() {
    document.body.classList.toggle('flow', isFlow());
    var deck = $('deck');
    document.body.classList.toggle('qflow', QUIZ && !isFlow());
    if (noScale()) { deck.style.transform = ''; return; }
    var st = $('stage'); var s = Math.min(st.clientWidth / 1920, st.clientHeight / 1080);
    deck.style.transform = 'scale(' + s + ')';
  }
  var FIT = '.body, .cards, table.tb, .l, .r, .kq-main';
  function fitSlide(sl) {
    if (!sl || noScale()) return;
    var parts = [].slice.call(sl.querySelectorAll(FIT));
    parts.forEach(function (p) { p.style.zoom = ''; });
    var z = 1, guard = 0;
    while (sl.scrollHeight > sl.clientHeight + 2 && z > 0.5 && guard++ < 24) {
      z -= 0.05;
      parts.forEach(function (p) { if (!p.parentElement.closest(FIT)) p.style.zoom = z; });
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
    updNav(); updSide();
    if (noScale()) $('stage').scrollTop = 0;
  }
  function toc(open) { $('toc').hidden = !open; if (open) { var c = document.querySelector('#tocList a.cur'); if (c) c.scrollIntoView({ block: 'center' }); } }
  function fs() {
    var el = document.documentElement;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (el.requestFullscreen) el.requestFullscreen().catch(function () { /* 막히면 무시 */ });
  }

  // ---------- 조작 (한 번만 등록) ----------
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.kq-c');
    if (b) { var k = +b.parentElement.dataset.q, q = QS[k]; if (ANS[q.id] == null) { ANS[q.id] = +b.dataset.j; saveJ(AKEY, ANS); paint(k); } return; }
    var r = e.target.closest('.kq-re'); if (r) { delete ANS[QS[+r.dataset.q].id]; saveJ(AKEY, ANS); paint(+r.dataset.q); fitSlide(slides[cur]); return; }
    var th = e.target.closest('.kq-th'); if (th) { openTheory(topicOf(QS[+th.dataset.q])); return; }
    if (e.target.closest('#thClose') || e.target.id === 'th') { closeTheory(); return; }
    var tn = e.target.closest('.th-nav'); if (tn && !tn.disabled) { openTheory(+tn.dataset.i); return; }
    var g = e.target.closest('.kq-go'); if (g) { e.preventDefault(); show(+g.dataset.i); return; }
    if (e.target.closest('.kq-reset')) { ANS = {}; saveJ(AKEY, ANS); QS.forEach(function (_, k) { paint(k); }); show(qStart); return; }
    var qn = e.target.closest('.qn'); if (qn) { show(qn.dataset.k === 'res' ? slides.length - 1 : qStart + (+qn.dataset.k)); return; }
    if (e.target.closest('#qnReset')) {   // 지금 문제집의 답을 모두 지우고 1번부터
      if (!confirm('지금 문제 ' + QS.length + '개의 답을 모두 지우고 처음부터 다시 풀까요?')) return;
      QS.forEach(function (q) { delete ANS[q.id]; }); saveJ(AKEY, ANS); QS.forEach(function (_, k) { paint(k); }); show(qStart); return;
    }
    if (e.target.closest('#qnAll')) { UI.qall = UI.qall ? 0 : 1; saveJ(UIKEY, UI); layout(); return; }
    if (e.target.closest('#qnToggle')) { UI.qn = UI.qn ? 0 : 1; saveJ(UIKEY, UI); layout(); return; }
    if (e.target.closest('#exToggle')) { setExam(CID, !examOn()); applyExam(); return; }
    if (e.target.closest('#csToggle') || e.target.closest('#exCs')) { UI.cs = UI.cs ? 0 : 1; saveJ(UIKEY, UI); layout(); return; }
    if (e.target.closest('#csRand')) {
      if (!confirm('무작위 ' + randN() + '문제를 새로 뽑을까요? 지금 무작위 문제의 답은 지워져요.')) return;
      drawRand(); load('final-rand'); return;
    }
    var ci = e.target.closest('.cs-go');
    if (ci) { if (ci.dataset.id !== CID) { if (examOn()) setExam(ci.dataset.id, true); load(ci.dataset.id); } if (window.innerWidth < 760 && UI.cs) { UI.cs = 0; saveJ(UIKEY, UI); layout(); } return; }
    var im = e.target.closest('.kfig img');
    if (im) { if (window.ExamPaper) window.ExamPaper.zoom(im.src, im.alt); else window.open(im.src, '_blank'); }
  });
  // 그림이 늦게 뜨면 높이가 바뀌니 다시 맞춤
  document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'IMG' && slides) fitSlide(slides[cur]); }, true);
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key;
    if (document.getElementById('kzoom')) return;   // 그림 크게 보기 중 (✕·Esc 로 닫힘)
    if (thCur >= 0) {   // 관련 이론 팝업: Esc 닫기 · ← → 앞뒤 주제
      if (k === 'Escape') closeTheory();
      else if (k === 'ArrowLeft' && thCur > 0) openTheory(thCur - 1);
      else if (k === 'ArrowRight' && thCur < TP.length - 1) openTheory(thCur + 1);
      else return;
      e.preventDefault(); e.stopImmediatePropagation(); return;
    }
    if (examOn()) return;   // 시험지 모드: 쪽 넘기기는 exam.js 가
    if (cur >= qStart && cur < slides.length - 1 && /^[1-5]$/.test(k)) { var b = slides[cur].querySelector('.kq-c[data-j="' + (+k - 1) + '"]'); if (b) b.click(); return; }
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); show(cur + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); show(cur - 1); }
    else if (k === 'Home') show(0);
    else if (k === 'End') show(slides.length - 1);
    else if (k === 'm' || k === 'M') toc($('toc').hidden);
    else if (k === 'f' || k === 'F') fs();
    else if (k === 'Escape') { toc(false); closeTheory(); }
  });
  var sx = null;
  document.addEventListener('touchstart', function (e) { sx = e.target.closest && e.target.closest('#stage') ? e.touches[0].clientX : null; }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 60) show(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });
  window.addEventListener('resize', function () { layout(); fitTheory(); });

  load(window.KIN_CH || (CHS[0] && CHS[0].id));
})();
