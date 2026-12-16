/* 임상운동학 순환학습 (기능해부학 순환학습과 같은 흐름: 장 목차 → 이론학습 → 문제풀이, 오답은 이론으로)
   이론 = 장의 주제 슬라이드 한 장씩, 문제는 관련 주제(교과서 쪽수 + 단어)로 연결
   데이터: window.KIN (data/kin-k5.js …) */
(function () {
  'use strict';
  var CHS = ((window.KIN || {}).chapters || []).slice().sort(function (a, b) { return a.no - b.no; });
  if ((window.KIN || {}).final) CHS.push(window.KIN.final);   // 9장 기말고사
  var KEY = 'mypt.kcycle.v1';
  var NUMS = ['①', '②', '③', '④', '⑤'];

  // ---------- 저장 ----------
  var P = load();
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* 무시 */ } }
  P.seen = P.seen || {}; P.ans = P.ans || {};
  var S = { ch: P.ch || (CHS[0] && CHS[0].id), step: 'toc', idx: 0, qi: 0 };
  if (!CHS.some(function (c) { return c.id === S.ch; })) S.ch = CHS[0] && CHS[0].id;

  // ---------- 도우미 ----------
  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hl(s) { return esc(s).replace(/==([\s\S]+?)==/g, '<mark class="hl">$1</mark>').replace(/\n/g, '<br>'); }
  function C() { return CHS.filter(function (c) { return c.id === S.ch; })[0]; }
  function words(t) { var o = {}; String(t).replace(/==/g, '').replace(/[가-힣]{2,}|[A-Za-z]{3,}/g, function (w) { o[w.toLowerCase()] = 1; }); return o; }
  function tid(c, i) { return c.id + ':' + i; }

  // 주제마다 쪽수·단어 준비, 문제마다 관련 주제 번호 붙이기
  CHS.forEach(function (c) {
    (c.slides || []).forEach(function (s) {
      var pm = String(s.pg || '').match(/(\d{3})(?:\D+(\d{3}))?/);
      s._lo = pm ? +pm[1] : 0; s._hi = pm ? +(pm[2] || pm[1]) : 0;
      s._w = words(s.t + ' ' + (s.items || []).join(' ') + ' ' + (s.cards || []).map(function (x) { return x.h + ' ' + (x.items || []).join(' '); }).join(' ') + ' ' +
        (s.table ? s.table.rows.map(function (r) { return r.join(' '); }).join(' ') : '') + ' ' + (s.prof || []).join(' '));
    });
    (c.questions || []).forEach(function (q) {
      var m = String((q.ex || '') + ' ' + (q.src || '')).match(/p\.\s?(\d{3})/), p = m ? +m[1] : 0, best = 0, bs = -1;
      var qw = Object.keys(words(q.q + ' ' + q.c[q.a] + ' ' + (q.ex || '')));
      (c.slides || []).forEach(function (t, i) {
        var sc = 0;
        if (p && t._lo <= p && p <= t._hi) sc += 6; else if (p && Math.abs(p - t._lo) <= 1) sc += 2;
        if (q.sec && t.sec === q.sec) sc += 2;
        qw.forEach(function (w) { if (t._w[w]) sc += 0.6; });
        if (sc > bs) { bs = sc; best = i; }
      });
      q._t = q._fixed != null ? q._fixed : best;
    });
  });
  function qsOf(c) { return c.questions || []; }
  function qsOfTopic(c, i) { return qsOf(c).filter(function (q) { return q._t === i; }); }
  function qState(q) { var a = P.ans[q.id]; return a == null ? '' : (a === q.a ? 'ok' : 'no'); }
  // 중요도: ⭐ 교수님 강조(별표 ★✱ 있으면 S) · 선배 팁 · 형광 표시 개수
  function grade(s) {
    var star = (s.prof || []).some(function (x) { return /[★✱☆]/.test(x); });
    var n = (s.prof || []).length * 2 + (s.tip ? 2 : 0) + (JSON.stringify(s).match(/==/g) || []).length / 2;
    return star || n >= 6 ? 'S' : n >= 2 ? 'A' : 'B';
  }

  // ---------- 그리기 ----------
  function render() {
    P.ch = S.ch; save();
    renderSteps(); renderSide();
    var main = $('#main');
    var h = S.step === 'learn' ? learnHTML() : S.step === 'quiz' ? quizHTML() : tocHTML();
    main.innerHTML = '<div class="wrap fade">' + h + '</div>';
    main.scrollTop = 0; window.scrollTo(0, 0);
  }

  function renderSteps() {
    var c = C();
    $('#brandUnit').textContent = (c ? c.no + '장 ' + c.name : '') + ' 순환학습';
    var steps = [['toc', '장 목차'], ['learn', '이론학습'], ['quiz', '문제풀이']];
    $('#steps').innerHTML = steps.map(function (s, i) {
      return (i ? '<span class="arrow">→</span>' : '') + '<button class="step" data-step="' + s[0] + '"' + (S.step === s[0] ? ' aria-current="step"' : '') + '><i>' + (i + 1) + '</i>' + s[1] + '</button>';
    }).join('') + '<span class="loop">↺ 오답은 이론으로</span>';
  }

  function renderSide() {
    var c = C(); if (!c) return;
    var tabs = '<div class="utabs" role="group" aria-label="장">' + CHS.map(function (x) {
      return '<button data-ch="' + x.id + '" aria-pressed="' + (x.id === S.ch) + '">' + x.no + '장 ' + esc(x.name) + '<small>주제 ' + (x.slides || []).length + '</small></button>';
    }).join('') + '</div>';
    var lastSec = null;
    var rows = (c.slides || []).map(function (s, i) {
      var qs = qsOfTopic(c, i), done = qs.filter(function (q) { return P.ans[q.id] != null; }).length;
      var cur = S.step === 'learn' && S.idx === i;
      var head = s.sec !== lastSec ? '<tr class="secrow"><td colspan="4">' + esc(s.sec) + '</td></tr>' : ''; lastSec = s.sec;
      return head + '<tr data-go="' + i + '"' + (cur ? ' class="cur"' : '') + '><td class="tn">' + esc(s.t) + '</td><td><span class="g ' + grade(s) + '">' + grade(s) + '</span></td><td><span class="dot' + (P.seen[tid(c, i)] ? ' on' : '') + '"></span></td><td>' +
        (qs.length ? '<span class="pip' + (done === qs.length ? ' done' : done ? ' part' : '') + '">' + done + '/' + qs.length + '</span>' : '<span class="muted">-</span>') + '</td></tr>';
    }).join('');
    var seen = (c.slides || []).filter(function (s, i) { return P.seen[tid(c, i)]; }).length;
    $('#side').innerHTML = tabs +
      '<div class="unit"><span class="path">임상운동학 · 교과서 ' + esc(c.pages || '') + '</span><h2>' + c.no + '장 ' + esc(c.name) + '</h2><span class="meta">주제 ' + (c.slides || []).length + '개 · 이론 ' + seen + '/' + (c.slides || []).length + ' · 문제 ' + qsOf(c).length + '개</span></div>' +
      '<div class="sec"><h3>주제 목록 <span>중요도 · 이론 · 문제</span></h3><table class="stbl"><thead><tr><th>주제</th><th>중요</th><th>이론</th><th>문제</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="src">중요도 <span class="g S">S</span> <span class="g A">A</span> <span class="g B">B</span> 는 교수님 별표·손글씨, 선배 팁, 밑줄 표시 개수 기준입니다.</p>';
  }

  function tocHTML() {
    var c = C(); if (!c) return '<p>장 데이터가 없습니다.</p>';
    var qs = qsOf(c), ok = qs.filter(function (q) { return qState(q) === 'ok'; }).length, wrong = qs.filter(function (q) { return qState(q) === 'no'; }).length;
    var seen = (c.slides || []).filter(function (s, i) { return P.seen[tid(c, i)]; }).length;
    var h = '<div class="crumb">장 목차 › ' + c.no + '장 ' + esc(c.name) + '</div>' +
      '<h2 style="font-size:24px">' + c.no + '장 ' + esc(c.name) + ' <small class="muted">' + esc(c.en || '') + '</small></h2><p class="lead">' + esc(c.lead || '') + '</p>' +
      '<div class="ov-tiles"><div class="tile"><b class="num">' + (c.slides || []).length + '</b><span>주제</span></div><div class="tile"><b class="num">' + seen + '/' + (c.slides || []).length + '</b><span>이론 본 주제</span></div>' +
      '<div class="tile"><b class="num">' + ok + '/' + qs.length + '</b><span>맞힌 문제</span></div><div class="tile"><b class="num">' + wrong + '</b><span>틀린 문제</span></div></div>' +
      '<div class="row"><button class="btn pri" data-learn="0">이론부터 시작 →</button><button class="btn" data-step="quiz">문제 바로 풀기</button></div>' +
      '<p class="muted" style="font-size:13px">시험 범위: 교과서 ' + esc(c.pages || '') + ' (교수님 밑줄 사진이 있는 쪽)</p>';
    if (c.summary && c.summary.length) {
      h += '<div class="ins">' + c.summary.map(function (n) {
        return '<div class="postit"><b>📌 ' + esc(n.title) + '</b><ol>' + n.items.map(function (x) { return '<li>' + hl(x) + '</li>'; }).join('') + '</ol></div>';
      }).join('') + '</div>';
    }
    var lastSec = null;
    h += '<div class="ins">' + (c.slides || []).map(function (s, i) {
      var g = grade(s), qn = qsOfTopic(c, i).length;
      var head = s.sec !== lastSec ? '<h3 style="grid-column:1/-1;margin:14px 0 0">' + esc(s.sec) + '</h3>' : ''; lastSec = s.sec;
      return head + '<article><h3><span class="g ' + g + '">' + g + '</span>' + esc(s.t) + '</h3><p class="muted" style="font-size:12.5px">' + esc(s.pg || '') + (qn ? ' · 문제 ' + qn + '개' : '') + '</p>' +
        ((s.prof || []).length ? '<div class="memo">' + s.prof.slice(0, 2).map(function (x) { return '<span>⭐ ' + esc(String(x).replace(/==/g, '')) + '</span>'; }).join('') + '</div>' : '') +
        '<button class="btn' + (g === 'S' ? ' pri' : '') + '" data-learn="' + i + '">이론 →</button></article>';
    }).join('') + '</div>';
    return h;
  }

  function learnHTML() {
    var c = C(), list = c.slides || [];
    if (S.idx >= list.length) S.idx = list.length - 1;
    var s = list[S.idx]; P.seen[tid(c, S.idx)] = true; save();
    var body = '';
    if (s.items && s.items.length) body += '<ul class="pts">' + s.items.map(function (x) { return '<li>' + hl(x) + '</li>'; }).join('') + '</ul>';
    if (s.cards && s.cards.length) body += s.cards.map(function (x) { return '<div class="grpbox"><b>' + hl(x.h) + '</b>' + (x.items || []).map(function (y) { return '<p>· ' + hl(y) + '</p>'; }).join('') + '</div>'; }).join('');
    if (s.table && s.table.rows) body += '<table class="stab"><thead><tr>' + s.table.head.map(function (h) { return '<th>' + hl(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      s.table.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + hl(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    var fk = s._fig || [c.id, S.idx], fg = ((window.KIN_FIGS || {})[fk[0]] || {})[fk[1]] || [];
    if (fg.length) body += '<div class="kfigs">' + fg.map(function (x) { return '<figure class="kfig"><img src="' + esc(x.src) + '" alt="' + esc(x.cap) + '"><figcaption>' + esc(x.cap) + ' <span>(교과서 ' + x.p + '쪽)</span>' + (x.note ? '<b class="kfig-note">' + esc(x.note) + '</b>' : '') + '</figcaption></figure>'; }).join('') + '</div>';
    var aside = '';
    if (s.prof && s.prof.length) aside += '<div class="tip prof"><b>⭐ 교수님 강조</b><ul>' + s.prof.map(function (x) { return '<li>' + hl(x) + '</li>'; }).join('') + '</ul></div>';
    if (s.tip) aside += '<div class="tip"><b>🎓 선배 팁</b>' + hl(s.tip) + '</div>';
    var lq = qsOfTopic(c, S.idx);
    if (lq.length) {
      aside += '<div class="linked"><b>이 주제 문제 ' + lq.length + '</b><div class="qchips">' + lq.map(function (q) {
        var st = qState(q);
        return '<button class="qchip" data-q="' + q.id + '"><span class="st ' + st + '">' + (st === 'ok' ? '✓' : st === 'no' ? '✗' : '·') + '</span>' + esc(q.id) + '</button>';
      }).join('') + '</div></div>';
    }
    var dots = list.map(function (x, i) { return '<button data-learn="' + i + '" aria-label="' + esc(x.t) + '"' + (i === S.idx ? ' aria-current="true"' : '') + (P.seen[tid(c, i)] ? ' class="seen"' : '') + '></button>'; }).join('');
    return '<div class="crumb"><button data-step="toc">장 목차</button> › ' + c.no + '장 ' + esc(c.name) + ' <span class="g ' + grade(s) + '">' + grade(s) + '</span> › 이론 ' + (S.idx + 1) + '/' + list.length + '</div>' +
      '<div class="slide-frame"><section class="slide' + (aside ? '' : ' aside-off') + '">' +
      '<div class="s-head"><span class="chip">' + c.no + '장</span><span>' + esc(s.sec) + '</span><span class="pg">' + esc(s.pg || '') + ' · ' + String(S.idx + 1).padStart(2, '0') + ' / ' + String(list.length).padStart(2, '0') + '</span></div>' +
      '<h2>' + esc(s.t) + '</h2>' +
      '<div class="s-body"><div>' + body + '</div>' + (aside ? '<div class="aside">' + aside + '</div>' : '') + '</div>' +
      '<div class="s-nav"><button class="btn" data-prev ' + (S.idx === 0 ? 'disabled' : '') + '>‹ 이전</button><div class="dots">' + dots + '</div>' +
      (S.idx < list.length - 1 ? '<button class="btn pri" data-next>다음 ›</button>' : '<button class="btn pri" data-step="quiz">문제풀이 →</button>') + '</div>' +
      '</section></div><p class="kbd">키보드 ← → 로 넘기기 · 문제 칩을 누르면 그 문제부터 풉니다 · 출처: 뉴만 Kinesiology 4판 ' + esc(s.pg || '') + '</p>';
  }

  function quizHTML() {
    var c = C(), qs = qsOf(c);
    if (!qs.length) return '<p>이 장에는 아직 문제가 없습니다.</p>';
    if (S.qi >= qs.length) return resultHTML(c, qs);
    var q = qs[S.qi], a = P.ans[q.id], answered = a != null;
    var pips = qs.map(function (x, i) { var st = qState(x); return '<button data-qi="' + i + '" class="' + st + '"' + (i === S.qi ? ' aria-current="true"' : '') + '>' + (i + 1) + '</button>'; }).join('');
    var chs = q.c.map(function (x, i) {
      var cls = '', tag = '';
      if (answered) { if (i === q.a) { cls = ' ok'; tag = '정답'; } else if (i === a) { cls = ' no'; tag = '내 답'; } }
      return '<button class="ch' + cls + '" data-pick="' + i + '"' + (answered ? ' disabled' : '') + '><span class="mk">' + NUMS[i] + '</span><span>' + esc(x) + '</span><span class="tag">' + tag + '</span></button>';
    }).join('');
    var fb = '';
    if (answered) {
      var right = a === q.a, t = (c.slides || [])[q._t];
      fb = '<div class="fb ' + (right ? 'ok' : 'no') + '"><h3>' + (right ? '정답입니다' : '오답 · 정답은 ' + NUMS[q.a]) + '</h3><p>' + hl(q.ex || '') + '</p>' + (window.WHY_HTML ? WHY_HTML(q, a) : '') + (window.M3D_LINKS ? M3D_LINKS(q) : '') +
        (t ? '<div class="row"><button class="btn sm' + (right ? '' : ' pri') + '" data-learn="' + q._t + '">↺ 이론 보기: ' + esc(t.t) + '</button></div>' : '') + '</div>' +
        '<div class="row"><button class="btn" data-retry="' + q.id + '">다시 풀기</button><button class="btn pri" data-qnext>' + (S.qi < qs.length - 1 ? '다음 문제 ›' : '결과 보기 ›') + '</button></div>';
    }
    return '<div class="crumb"><button data-step="toc">장 목차</button> › ' + c.no + '장 ' + esc(c.name) + ' › 문제풀이</div>' +
      '<div class="qtop"><div class="pips">' + pips + '</div><button class="btn sm" data-reset>이 장 답 지우기</button></div>' +
      '<div class="qcard"><div class="qlabel"><span class="srcbadge">' + esc(q.src || '자작') + '</span><span>' + c.no + '장 ' + esc(c.name) + ' · ' + (S.qi + 1) + '번 / ' + qs.length + '</span></div>' +
      '<p class="stem">' + esc(q.q) + '</p><div class="chs">' + chs + '</div>' + fb + '</div>';
  }

  function resultHTML(c, qs) {
    var ok = qs.filter(function (q) { return qState(q) === 'ok'; }), wrong = qs.filter(function (q) { return qState(q) === 'no'; });
    var left = qs.length - ok.length - wrong.length;
    return '<div class="crumb"><button data-step="toc">장 목차</button> › ' + c.no + '장 ' + esc(c.name) + ' › 결과</div>' +
      '<div class="result"><div class="score">' + ok.length + '<small> / ' + qs.length + '</small></div><div><b>' + c.no + '장 ' + esc(c.name) + '</b> 문제풀이 결과' + (left ? ' · 안 푼 문제 ' + left + '개' : '') +
      '<div class="row" style="margin-top:10px"><button class="btn" data-qi="0">처음 문제부터</button><button class="btn" data-step="toc">장 목차</button></div></div></div>' +
      (wrong.length ? '<div class="panel"><h2>틀린 문제 <small>오답은 이론으로</small></h2><ul class="wl">' + wrong.map(function (q) {
        var t = (c.slides || [])[q._t];
        return '<li><span>' + esc(q.q) + '</span><span class="row"><button class="btn sm" data-qi="' + qs.indexOf(q) + '">문제 다시</button>' + (t ? '<button class="btn sm pri" data-learn="' + q._t + '">' + esc(t.t) + ' 이론</button>' : '') + '</span></li>';
      }).join('') + '</ul></div>' : '<div class="panel"><h2>틀린 문제 없음 🎉</h2></div>');
  }

  // ---------- 조작 ----------
  document.addEventListener('click', function (e) {
    var t = e.target.closest('button,tr[data-go]'); if (!t) return;
    var d = t.dataset, c = C();
    if (d.ch) { S.ch = d.ch; S.step = 'toc'; S.idx = 0; S.qi = 0; closeSide(); }
    else if (d.step) { S.step = d.step; if (d.step === 'quiz') S.qi = firstUnanswered(); }
    else if (d.learn != null) { S.step = 'learn'; S.idx = +d.learn; closeSide(); }
    else if (d.go != null) { S.step = 'learn'; S.idx = +d.go; closeSide(); }
    else if (t.hasAttribute('data-prev')) { S.idx = Math.max(0, S.idx - 1); }
    else if (t.hasAttribute('data-next')) { S.idx++; }
    else if (d.q) { S.step = 'quiz'; S.qi = Math.max(0, qsOf(c).map(function (q) { return q.id; }).indexOf(d.q)); }
    else if (d.qi != null) { S.step = 'quiz'; S.qi = +d.qi; }
    else if (d.pick != null) { var q = qsOf(c)[S.qi]; P.ans[q.id] = +d.pick; save(); }
    else if (d.retry) { delete P.ans[d.retry]; save(); }
    else if (t.hasAttribute('data-qnext')) { S.qi++; }
    else if (t.hasAttribute('data-reset')) { if (!confirm('이 장의 문제 답을 모두 지울까요?')) return; qsOf(c).forEach(function (q) { delete P.ans[q.id]; }); save(); S.qi = 0; S.step = 'quiz'; }
    else if (t.id === 'sideBtn') { var sd = $('#side'); var open = !sd.classList.contains('open'); sd.classList.toggle('open', open); t.setAttribute('aria-expanded', open); return; }
    else return;
    render();
  });
  function firstUnanswered() { var qs = qsOf(C()); for (var i = 0; i < qs.length; i++) if (P.ans[qs[i].id] == null) return i; return 0; }
  function closeSide() { var sd = $('#side'); if (sd) sd.classList.remove('open'); }
  document.addEventListener('keydown', function (e) {
    var c = C(); if (!c) return;
    if (S.step === 'quiz' && /^[1-5]$/.test(e.key)) { var b = document.querySelector('.ch[data-pick="' + (+e.key - 1) + '"]:not([disabled])'); if (b) b.click(); return; }
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (S.step === 'learn') {
      if (e.key === 'ArrowLeft' && S.idx > 0) S.idx--;
      else if (e.key === 'ArrowRight' && S.idx < (c.slides || []).length - 1) S.idx++;
      else return;
    } else if (S.step === 'quiz') {
      var qs = qsOf(c);
      if (e.key === 'ArrowLeft' && S.qi > 0) S.qi--;
      else if (e.key === 'ArrowRight' && S.qi < qs.length && P.ans[(qs[S.qi] || {}).id] != null) S.qi++;
      else return;
    } else return;
    e.preventDefault(); render();
  });

  render();
})();
// 그림 누르면 크게 (새 창)
document.addEventListener('click', function (e) { var im = e.target.closest('.kfig img'); if (!im) return; if (window.ExamPaper) window.ExamPaper.zoom(im.src, im.alt); else window.open(im.src, '_blank'); });
