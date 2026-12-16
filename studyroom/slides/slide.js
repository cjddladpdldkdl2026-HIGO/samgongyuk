/* 근육 순환학습 슬라이드 (교수님 "순환학습실"과 같은 흐름: 단원 목차 → 이론학습 → 문제풀이, 오답은 이론으로)
   데이터: window.PT_DATA.muscleUnits (data/muscles.js), window.PT_DATA.questions (data/questions.js) */
(function () {
  'use strict';
  var D = window.PT_DATA || {};
  var FAB = /\/slides\/[^/]*$/.test(location.pathname) ? '../' : '';  // 슬라이드 폴더에서 바로 열 때 그림 주소 보정
  var UNITS = (D.muscleUnits || []).filter(function (u) { return !u.hidden; }); // hidden: true 인 단원은 숨김
  var QS = (D.questions || []).filter(function (q) { return UNITS.some(function (u) { return u.id === q.unit; }); });
  var KEY = 'mypt.slide.v1';
  var NUMS = ['①', '②', '③', '④', '⑤', '⑥'];

  // ---------- 저장 ----------
  var P = load();
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* 무시 */ } }
  P.seen = P.seen || {}; P.ans = P.ans || {};
  var S = { unit: P.unit || (UNITS[0] && UNITS[0].id), step: 'toc', idx: 0, qi: 0 };
  if (!UNITS.some(function (u) { return u.id === S.unit; })) S.unit = UNITS[0] && UNITS[0].id;

  // ---------- 도우미 ----------
  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hl(s) { return esc(s).replace(/==([\s\S]+?)==/g, '<mark class="hl">$1</mark>').replace(/\n/g, '<br>'); }
  function plain(s) { return String(s || '').replace(/==/g, ''); }
  function U() { return UNITS.filter(function (u) { return u.id === S.unit; })[0]; }
  function groupOf(u, m) { return (u.groups || []).filter(function (g) { return g.members.indexOf(m.id) >= 0; })[0]; }
  function qsOf(uid) { return QS.filter(function (q) { return q.unit === uid; }); }
  function qsOfMuscle(mid) { return QS.filter(function (q) { return (q.m || []).indexOf(mid) >= 0; }); }
  function countHl(x) {
    if (!x) return 0;
    if (Array.isArray(x)) return x.reduce(function (n, y) { return n + countHl(y); }, 0);
    return (String(x).match(/==[\s\S]+?==/g) || []).length;
  }
  // 중요도 S/A/B = 내 프린트 표시(☆·밑줄·형광) 개수 기준
  function grade(u, m) {
    var g = groupOf(u, m);
    var n = countHl([m.origin, m.insertion, m.action, m.nerve, m.features]) + (m.actionStar ? 2 : 0) + (m.featuresStar ? 2 : 0) + (g && g.star ? 1 : 0);
    return n >= 5 ? 'S' : n >= 2 ? 'A' : 'B';
  }
  function qState(q) { var a = P.ans[q.id]; if (q.type === 'short') return a == null ? '' : 'ok'; return a == null ? '' : (a === q.a ? 'ok' : 'no'); }

  // ---------- 그리기 ----------
  function render() {
    P.unit = S.unit; save();
    renderSteps(); renderSide();
    var main = $('#main');
    if (EXI) { EXI.destroy(); EXI = null; }
    if (S.step === 'exam' && !window.ExamPaper) S.step = 'quiz';
    document.body.classList.toggle('exam', S.step === 'exam');
    if (S.step === 'exam') { main.innerHTML = examHTML(); mountExam(); main.scrollTop = 0; window.scrollTo(0, 0); return; }
    var h = S.step === 'learn' ? learnHTML() : S.step === 'quiz' ? quizHTML() : tocHTML();
    main.innerHTML = '<div class="wrap fade">' + h + '</div>';
    main.scrollTop = 0; window.scrollTo(0, 0);
  }

  function renderSteps() {
    var u = U();
    $('#brandUnit').textContent = (u ? u.name : '') + ' 순환학습';
    var steps = [['toc', '단원 목차'], ['learn', '이론학습'], ['quiz', '문제풀이']];
    $('#steps').innerHTML = steps.map(function (s, i) {
      return (i ? '<span class="arrow">→</span>' : '') + '<button class="step" data-step="' + s[0] + '"' + (S.step === s[0] ? ' aria-current="step"' : '') + '><i>' + (i + 1) + '</i>' + s[1] + '</button>';
    }).join('') + '<span class="loop">↺ 오답은 이론으로</span>';
  }

  function renderSide() {
    var u = U(); if (!u) return;
    var tabs = '<div class="utabs" role="group" aria-label="단원">' + UNITS.map(function (x) {
      return '<button data-unit="' + x.id + '" aria-pressed="' + (x.id === S.unit) + '">' + esc(x.short || x.name) + '<small>' + x.muscles.length + '근육</small></button>';
    }).join('') + '</div>';
    var rows = u.muscles.map(function (m, i) {
      var qs = qsOfMuscle(m.id).filter(function (q) { return q.unit === u.id; });
      var done = qs.filter(function (q) { return P.ans[q.id] != null; }).length;
      var cur = S.step === 'learn' && S.idx === i;
      return '<tr data-go="' + i + '"' + (cur ? ' class="cur"' : '') + '><td class="tn">' + esc(m.nameKo) + '</td><td><span class="g ' + grade(u, m) + '">' + grade(u, m) + '</span></td><td><span class="dot' + (P.seen[m.id] ? ' on' : '') + '"></span></td><td>' +
        (qs.length ? '<span class="pip' + (done === qs.length ? ' done' : done ? ' part' : '') + '">' + done + '/' + qs.length + '</span>' : '<span class="muted">-</span>') + '</td></tr>';
    }).join('');
    var seen = u.muscles.filter(function (m) { return P.seen[m.id]; }).length;
    $('#side').innerHTML = tabs +
      '<div class="unit"><span class="path">' + esc(u.chapter || '') + '</span><h2>' + esc(u.name) + '</h2><span class="meta">근육 ' + u.muscles.length + '개 · 이론 ' + seen + '/' + u.muscles.length + ' · 문제 ' + qsOf(u.id).length + '개</span></div>' +
      (window.ExamPaper && qsOf(u.id).length ? '<button class="btn exam-btn' + (S.step === 'exam' ? '' : ' pri') + '" data-exam>' + (S.step === 'exam' ? '✎ 한 문제씩 풀기로' : '📝 시험지 모드로 풀기') + '</button>' : '') +
      '<div class="sec"><h3>근육 목록 <span>중요도 · 이론 · 문제</span></h3><table class="stbl"><thead><tr><th>근육</th><th>중요</th><th>이론</th><th>문제</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="src">중요도 <span class="g S">S</span> <span class="g A">A</span> <span class="g B">B</span> 는 내 정리 프린트의 ☆·밑줄·형광펜 표시 개수 기준입니다.<br>문제는 프린트 내용으로 만든 자작 문제입니다 (기출 아님).</p>';
  }

  // ---------- 시험지 모드 (slides/exam.js) ----------
  var EXI = null;
  function examHTML() { return '<div id="exam"></div>'; }
  function mountExam() {
    var u = U(), qs = qsOf(u.id);
    EXI = window.ExamPaper.mount($('#exam'), {
      key: 'mypt.exam.fa.' + u.id,
      title: '기능해부학 순환학습',
      sub: u.name + ' · ' + qs.length + '문항',
      brand: '비밀이에요 · 1교시 기능해부학',
      questions: qs.map(function (q) {
        var links = (q.m || []).map(function (mid) {
          var idx = u.muscles.map(function (m) { return m.id; }).indexOf(mid);
          return idx < 0 ? '' : '<button class="btn sm" data-learn="' + idx + '">↺ ' + esc(u.muscles[idx].nameKo) + ' 이론 보기</button>';
        }).join('');
        return {
          id: q.id, q: q.q, c: q.c, a: q.a, type: q.type, ans: q.ans, src: q.src || '자작', tag: u.name,
          exHtml: esc(q.ex || '') + (window.WHY_HTML ? WHY_HTML(q) : '') + (window.M3D_LINKS ? M3D_LINKS(q) : ''), extra: (q.check ? '<div class="check">⚠ 확인 필요: ' + esc(q.check) + '</div>' : '') + (links ? '<div>' + links + '</div>' : '')
        };
      }),
      onCommit: function (q, pick) { P.ans[q.id] = pick; save(); renderSide(); },
      onExit: function () { S.step = 'quiz'; S.qi = firstUnanswered(); render(); }
    });
  }

  function tocHTML() {
    var u = U(); if (!u) return '<p>단원 데이터가 없습니다.</p>';
    var qs = qsOf(u.id);
    var ok = qs.filter(function (q) { return qState(q) === 'ok'; }).length;
    var seen = u.muscles.filter(function (m) { return P.seen[m.id]; }).length;
    var checks = u.muscles.reduce(function (n, m) { return n + (m.check ? m.check.length : 0); }, 0);
    var h = '<div class="crumb">단원 목차 › ' + esc(u.name) + '</div>' +
      '<h2 style="font-size:24px">' + esc(u.name) + '</h2><p class="lead">' + esc(u.lead || '') + '</p>' +
      '<div class="ov-tiles"><div class="tile"><b class="num">' + u.muscles.length + '</b><span>근육</span></div><div class="tile"><b class="num">' + seen + '/' + u.muscles.length + '</b><span>이론 본 근육</span></div><div class="tile"><b class="num">' + ok + '/' + qs.length + '</b><span>맞힌 문제</span></div><div class="tile"><b class="num">' + checks + '</b><span>확인 필요</span></div></div>' +
      '<div class="row"><button class="btn pri" data-learn="0">이론부터 시작 →</button><button class="btn" data-step="quiz">문제 바로 풀기</button></div>';
    var goals = (D.chapterGoals || {})[u.chapter];
    if (goals && goals.length) {
      h += '<details class="panel goals"><summary><b>📋 학습목표</b> <small class="muted">교과서 ' + esc(u.chapter) + '</small></summary><ol>' + goals.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ol></details>';
    }
    if (u.notes && u.notes.length) {
      h += '<div class="ins">' + u.notes.map(function (n) {
        return '<div class="postit"><b>📌 ' + esc(n.title) + '</b><ol>' + n.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' + (n.tail ? '<div style="margin-top:6px">' + esc(n.tail) + '</div>' : '') + '</div>';
      }).join('') + '</div>';
    }
    h += '<div class="ins">' + u.muscles.map(function (m, i) {
      var g = grade(u, m);
      return '<article><h3><span class="g ' + g + '">' + g + '</span>' + esc(m.nameKo) + '</h3>' +
        '<p class="muted" style="font-size:12.5px">' + esc(m.nameEn || '') + '</p>' +
        '<p>' + esc(plain((m.action || [])[0] || '')) + '</p>' +
        (m.memo ? '<div class="memo">' + m.memo.map(function (x) { return '<span>✍ ' + esc(x) + '</span>'; }).join('') + '</div>' : '') +
        '<button class="btn' + (g === 'S' ? ' pri' : '') + '" data-learn="' + i + '">' + esc(m.nameKo) + ' 이론 →</button></article>';
    }).join('') + '</div>';
    return h;
  }

  function learnHTML() {
    var u = U(); var list = u.muscles;
    if (S.idx >= list.length) S.idx = list.length - 1;
    var m = list[S.idx]; P.seen[m.id] = true; save();
    var g = groupOf(u, m);
    var tbl = [['이는곳', m.origin], ['닿는곳', m.insertion], ['작용', (m.actionStar ? '<span class="star">☆</span>' : '') + (m.action || []).map(hl).join('<br>')], ['신경지배', m.nerve]];
    var body = '<table class="stab"><tbody>' + tbl.map(function (r, i) {
      var v = i === 2 ? r[1] : (r[1] ? hl(r[1]) : '<span class="muted">-</span>');
      return '<tr><th>' + r[0] + '</th><td>' + v + '</td></tr>';
    }).join('') + '</tbody></table>';
    var figs = (window.FA_FIGS || {})[m.id] || [];
    if (figs.length) body += '<div class="fafigs">' + figs.map(function (x) { return '<figure class="fafig"><img src="' + FAB + esc(x.src) + '" alt="' + esc(x.cap) + '" loading="lazy"><figcaption>' + esc(x.cap) + ' <span>(교과서 ' + x.p + '쪽)</span></figcaption></figure>'; }).join('') + '</div>';
    if (window.M3D_MUSCLE) body += M3D_MUSCLE(m.id);
    if (m.features && m.features.length) {
      body += '<div class="sl">' + (m.featuresStar ? '<span class="star">☆</span>' : '') + '특징</div><ul class="pts">' + m.features.map(function (f) { return '<li>' + hl(f) + '</li>'; }).join('') + '</ul>';
    }
    var aside = '';
    if (m.prof && m.prof.length) aside += '<div class="tip prof"><b>⭐ 교수님 강조 (마지막 수업)</b><ul>' + m.prof.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    if (m.memo && m.memo.length) aside += '<div class="tip"><b>✍ 포인트 (손글씨 메모)</b><ul>' + m.memo.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    if (g) {
      aside += '<div class="grpbox"><b>' + (g.star ? '<span class="star">☆</span>' : '') + esc(g.name) + ' 공통</b>' +
        (g.features || []).map(function (f) { return '<p>· ' + hl(f) + '</p>'; }).join('') +
        (g.shortening ? '<div class="sl">단축</div><p>' + hl(g.shortening) + '</p>' : '') +
        (g.weakness ? '<div class="sl">약화</div><p>' + hl(g.weakness) + '</p>' : '') + '</div>';
    }
    if (m.shortening) aside += '<div class="grpbox"><b>단축</b><p>' + hl(m.shortening) + '</p></div>';
    if (m.weakness) aside += '<div class="grpbox"><b>약화</b><p>' + hl(m.weakness) + '</p></div>';
    if (m.check && m.check.length) aside += '<div class="check"><b>⚠ 확인 필요</b>' + m.check.map(esc).join('<br>') + '</div>';
    if (m.filled && m.filled.length) aside += '<div class="filled"><b>📗 교과서로 채움 · 고침</b>' + m.filled.map(esc).join('<br>') + '</div>';
    var lq = qsOfMuscle(m.id);
    if (lq.length) {
      aside += '<div class="linked"><b>이 근육 문제 ' + lq.length + '</b><div class="qchips">' + lq.map(function (q) {
        var st = qState(q);
        return '<button class="qchip" data-q="' + q.id + '"><span class="st ' + st + '">' + (st === 'ok' ? '✓' : st === 'no' ? '✗' : '·') + '</span>' + esc(q.id) + '</button>';
      }).join('') + '</div></div>';
    }
    var dots = list.map(function (x, i) { return '<button data-learn="' + i + '" aria-label="' + esc(x.nameKo) + '"' + (i === S.idx ? ' aria-current="true"' : '') + (P.seen[x.id] ? ' class="seen"' : '') + '></button>'; }).join('');
    return '<div class="crumb"><button data-step="toc">단원 목차</button> › ' + esc(u.name) + ' <span class="g ' + grade(u, m) + '">' + grade(u, m) + '</span> › 이론 ' + (S.idx + 1) + '/' + list.length + '</div>' +
      '<div class="slide-frame"><section class="slide' + (aside ? '' : ' aside-off') + '">' +
      '<div class="s-head"><span class="chip">' + esc(u.short || u.name) + '</span>' + (g ? '<span>' + esc(g.name) + '</span>' : '') + '<span class="pg">' + String(S.idx + 1).padStart(2, '0') + ' / ' + String(list.length).padStart(2, '0') + '</span></div>' +
      '<h2>' + esc(m.nameKo) + '<small>' + esc(m.nameEn || '') + '</small></h2>' +
      '<div class="s-body"><div>' + body + '</div>' + (aside ? '<div class="aside">' + aside + '</div>' : '') + '</div>' +
      '<div class="s-nav"><button class="btn" data-prev ' + (S.idx === 0 ? 'disabled' : '') + '>‹ 이전</button><div class="dots">' + dots + '</div>' +
      (S.idx < list.length - 1 ? '<button class="btn pri" data-next>다음 ›</button>' : '<button class="btn pri" data-step="quiz">문제풀이 →</button>') + '</div>' +
      '</section></div><p class="kbd">키보드 ← → 로 넘기기 · 문제 칩을 누르면 그 문제부터 풉니다 · ' + ((m.src || []).length ? '사진 출처: 비둘기 ' + m.src.join(', ') + '번' : '출처: 교과서') + '</p>';
  }

  function quizHTML() {
    var u = U(); var qs = qsOf(u.id);
    if (!qs.length) return '<p>이 단원에는 아직 문제가 없습니다.</p>';
    if (S.qi >= qs.length) return resultHTML(u, qs);
    var q = qs[S.qi]; var a = P.ans[q.id];
    var answered = a != null && S.answeredNow !== false;
    var pips = qs.map(function (x, i) { var st = qState(x); return '<button data-qi="' + i + '" class="' + st + '"' + (i === S.qi ? ' aria-current="true"' : '') + '>' + (i + 1) + '</button>'; }).join('');
    var src = '<span class="srcbadge">' + esc(q.src || '자작') + '</span>';
    var chk = q.check ? '<div class="check"><b>⚠ 확인 필요</b>' + esc(q.check) + '</div>' : '';
    if (q.type === 'short') {   // 빈칸·주관식: 생각해 보고 "정답 보기"
      var shown = P.ans[q.id] != null;
      return '<div class="crumb"><button data-step="toc">단원 목차</button> › ' + esc(u.name) + ' › 문제풀이</div>' +
        '<div class="qtop"><div class="pips">' + pips + '</div><button class="btn sm" data-reset>이 단원 답 지우기</button></div>' +
        '<div class="qcard"><div class="qlabel">' + src + '<span>' + esc(u.name) + ' · ' + (S.qi + 1) + '번 / ' + qs.length + ' · 주관식</span></div>' +
        '<p class="stem">' + esc(q.q) + '</p>' +
        (shown ? '<div class="fb ok"><h3>정답</h3><p><b>' + esc(q.ans) + '</b>\n' + esc(q.ex || '') + '</p></div>' + chk +
          '<div class="row"><button class="btn" data-retry="' + q.id + '">다시 가리기</button><button class="btn pri" data-qnext>' + (S.qi < qs.length - 1 ? '다음 문제 ›' : '결과 보기 ›') + '</button></div>'
          : '<div class="row"><button class="btn pri" data-reveal="' + q.id + '">정답 보기</button></div>') + '</div>';
    }
    var chs = q.c.map(function (c, i) {
      var cls = '', tag = '';
      if (answered) { if (i === q.a) { cls = ' ok'; tag = '정답'; } else if (i === a) { cls = ' no'; tag = '내 답'; } }
      return '<button class="ch' + cls + '" data-ch="' + i + '"' + (answered ? ' disabled' : '') + '><span class="mk">' + NUMS[i] + '</span><span>' + esc(c) + '</span><span class="tag">' + tag + '</span></button>';
    }).join('');
    var fb = '';
    if (answered) {
      var right = a === q.a;
      var links = (q.m || []).map(function (mid) {
        var idx = u.muscles.map(function (m) { return m.id; }).indexOf(mid);
        if (idx < 0) return '';
        return '<button class="btn sm" data-learn="' + idx + '">↺ ' + esc(u.muscles[idx].nameKo) + ' 이론 보기</button>';
      }).join('');
      fb = '<div class="fb ' + (right ? 'ok' : 'no') + '"><h3>' + (right ? '정답입니다' : '오답 · 정답은 ' + NUMS[q.a]) + '</h3><p>' + esc(q.ex || '') + '</p>' + (window.WHY_HTML ? WHY_HTML(q, a) : '') + (window.M3D_LINKS ? M3D_LINKS(q) : '') + '<div class="row">' + links + '</div></div>' + chk +
        '<div class="row"><button class="btn" data-retry="' + q.id + '">다시 풀기</button>' + '<button class="btn pri" data-qnext>' + (S.qi < qs.length - 1 ? '다음 문제 ›' : '결과 보기 ›') + '</button></div>';
    }
    return '<div class="crumb"><button data-step="toc">단원 목차</button> › ' + esc(u.name) + ' › 문제풀이</div>' +
      '<div class="qtop"><div class="pips">' + pips + '</div><button class="btn sm" data-reset>이 단원 답 지우기</button></div>' +
      '<div class="qcard"><div class="qlabel">' + src + '<span>' + esc(u.name) + ' · ' + (S.qi + 1) + '번 / ' + qs.length + '</span></div>' +
      '<p class="stem">' + esc(q.q) + '</p><div class="chs">' + chs + '</div>' + fb + '</div>';
  }

  function resultHTML(u, qs) {
    var ok = qs.filter(function (q) { return qState(q) === 'ok'; });
    var wrong = qs.filter(function (q) { return qState(q) === 'no'; });
    var left = qs.length - ok.length - wrong.length;
    return '<div class="crumb"><button data-step="toc">단원 목차</button> › ' + esc(u.name) + ' › 결과</div>' +
      '<div class="result"><div class="score">' + ok.length + '<small> / ' + qs.length + '</small></div><div><b>' + esc(u.name) + '</b> 문제풀이 결과' + (left ? ' · 안 푼 문제 ' + left + '개' : '') + '<div class="row" style="margin-top:10px"><button class="btn" data-qi="0">처음부터 다시 보기</button><button class="btn" data-reset>답 지우고 다시 풀기</button></div></div></div>' +
      (wrong.length ? '<div class="panel"><h2>틀린 문제 <small>오답은 이론으로</small></h2><ul class="wl">' + wrong.map(function (q) {
        var mid = (q.m || [])[0]; var idx = u.muscles.map(function (m) { return m.id; }).indexOf(mid);
        return '<li><span>' + esc(q.q) + '</span><span class="row"><button class="btn sm" data-qi="' + qs.indexOf(q) + '">문제 다시</button>' + (idx >= 0 ? '<button class="btn sm pri" data-learn="' + idx + '">' + esc(u.muscles[idx].nameKo) + ' 이론</button>' : '') + '</span></li>';
      }).join('') + '</ul></div>' : '<div class="panel"><h2>틀린 문제 없음 🎉</h2></div>');
  }

  // ---------- 조작 ----------
  document.addEventListener('click', function (e) {
    var t = e.target.closest('button,tr[data-go]'); if (!t) return;
    var d = t.dataset;
    if (t.hasAttribute('data-exam')) { S.step = S.step === 'exam' ? 'quiz' : 'exam'; if (S.step === 'quiz') S.qi = firstUnanswered(); closeSide(); }
    else if (t.closest('#exam') && !t.hasAttribute('data-learn')) return;   // 시험지 안의 단추는 exam.js 가 처리
    else if (d.unit) { S.unit = d.unit; S.step = S.step === 'exam' ? 'exam' : 'toc'; S.idx = 0; S.qi = 0; closeSide(); }
    else if (d.step) { S.step = d.step; if (d.step === 'quiz') S.qi = firstUnanswered(); }
    else if (d.learn != null) { S.step = 'learn'; S.idx = +d.learn; closeSide(); }
    else if (d.go != null) { S.step = 'learn'; S.idx = +d.go; closeSide(); }
    else if (t.hasAttribute('data-prev')) { S.idx = Math.max(0, S.idx - 1); }
    else if (t.hasAttribute('data-next')) { S.idx++; }
    else if (d.q) { var qs = qsOf(S.unit); S.step = 'quiz'; S.qi = Math.max(0, qs.map(function (q) { return q.id; }).indexOf(d.q)); }
    else if (d.qi != null) { S.step = 'quiz'; S.qi = +d.qi; }
    else if (d.ch != null) { var q = qsOf(S.unit)[S.qi]; P.ans[q.id] = +d.ch; save(); }
    else if (d.retry) { delete P.ans[d.retry]; save(); }
    else if (d.reveal) { P.ans[d.reveal] = 'shown'; save(); }
    else if (t.hasAttribute('data-qnext')) { S.qi++; }
    else if (t.hasAttribute('data-reset')) { if (!confirm('이 단원의 문제 답을 모두 지울까요?')) return; qsOf(S.unit).forEach(function (q) { delete P.ans[q.id]; }); save(); S.qi = 0; S.step = 'quiz'; }
    else if (t.id === 'sideBtn') { var sd = $('#side'); var open = !sd.classList.contains('open'); sd.classList.toggle('open', open); t.setAttribute('aria-expanded', open); return; }
    else return;
    render();
  });
  function firstUnanswered() { var qs = qsOf(S.unit); for (var i = 0; i < qs.length; i++) if (P.ans[qs[i].id] == null) return i; return 0; }
  function closeSide() { var sd = $('#side'); if (sd) sd.classList.remove('open'); }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var u = U(); if (!u) return;
    if (S.step === 'learn') {
      if (e.key === 'ArrowLeft' && S.idx > 0) S.idx--;
      else if (e.key === 'ArrowRight' && S.idx < u.muscles.length - 1) S.idx++;
      else return;
    } else if (S.step === 'quiz') {
      var qs = qsOf(S.unit);
      if (e.key === 'ArrowLeft' && S.qi > 0) S.qi--;
      else if (e.key === 'ArrowRight' && S.qi < qs.length && P.ans[(qs[S.qi] || {}).id] != null) S.qi++;
      else return;
    } else return;
    e.preventDefault(); render();
  });

  render();
})();
