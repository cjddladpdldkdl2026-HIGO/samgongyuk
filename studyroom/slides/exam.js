/* 시험지 모드 (A4 크기 · 2단 시험지) — 임상운동학 문제풀이·기말고사(kdeck.js), 기능해부학 순환학습(slide.js) 공용
   ExamPaper.mount(el, opts) → { destroy() }
   opts = { key(저장 이름), title, sub, brand, tools(왼쪽 위에 넣을 단추 HTML), exitLabel,
            questions: [{ id, q, c:[보기], a:정답 번호, exHtml(해설 HTML), src, tag, type:'short', ans, figs:[{src,cap,p,note}], extra(해설 아래 HTML) }],
            onCommit(q, pick)  ← 정답 확인 때 문제마다 한 번 (원래 화면의 기록에도 남기기),
            onExit() }
   - 문제마다 제출 단추 없음: 오른쪽에 따라다니는 "정답 확인" 한 번으로 그 쪽 전체를 채점
     (그 아래 이 쪽 문제 번호 막대: 푼 문제 초록 · 안 푼 문제 흰색 · 틀린 문제 빨강, 누르면 그 문제로)
   - 해설·그림은 정답 확인 뒤에만 보이고, 그때는 쪽이 A4보다 길어져도 됨
   - 쪽 넘기기는 아래 단추 (← → 키도 됨)
   ExamPaper.zoom(src, cap) → 그림 크게 보기 (✕ 로 닫기) */
(function () {
  'use strict';
  var NUMS = ['①', '②', '③', '④', '⑤', '⑥'];
  var PAGE_W = 794, PAGE_H = 1123;     // A4 (96dpi 기준 px)
  var RAIL_W = 150;                    // 오른쪽 정답 확인 막대 폭 (사이 띄움 포함)

  (function css() {
    if (document.getElementById('exam-css')) return;
    var l = document.createElement('link'); l.id = 'exam-css'; l.rel = 'stylesheet';
    var me = document.currentScript && document.currentScript.src;
    l.href = me ? me.replace(/exam\.js(\?.*)?$/, 'exam.css') : 'slides/exam.css';
    document.head.appendChild(l);
  })();

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function loadJ(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function saveJ(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 무시 */ } }

  // ---------- 그림 크게 보기 ----------
  function zoom(src, cap) {
    var old = document.getElementById('kzoom'); if (old) old.remove();
    var d = document.createElement('div'); d.id = 'kzoom'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', '그림 크게 보기');
    d.innerHTML = '<button type="button" class="kz-x" aria-label="닫기">✕</button><figure><img src="' + esc(src) + '" alt="' + esc(cap || '') + '">' + (cap ? '<figcaption>' + esc(cap) + '</figcaption>' : '') + '</figure>';
    document.body.appendChild(d);
    function close() { d.remove(); document.removeEventListener('keydown', key, true); }
    function key(e) { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); close(); } }
    d.addEventListener('click', function (e) { if (e.target.closest('.kz-x') || !e.target.closest('img')) close(); });
    document.addEventListener('keydown', key, true);
    d.querySelector('.kz-x').focus();
  }

  // ---------- 시험지 ----------
  function mount(el, o) {
    var QS = o.questions || [];
    var st = loadJ(o.key); st.pick = st.pick || {}; st.done = st.done || {}; st.page = st.page || 0;
    function save() { saveJ(o.key, st); }
    var pages = [], dead = false;

    function figHtml(x) { return '<figure class="ex-fig"><img src="' + esc(x.src) + '" alt="' + esc(x.cap) + '" data-cap="' + esc(x.cap + ' (교과서 ' + x.p + '쪽)') + '"><figcaption>' + esc(x.cap) + ' <span>(교과서 ' + x.p + '쪽)</span>' + (x.note ? '<b>' + esc(x.note) + '</b>' : '') + '</figcaption></figure>'; }
    function qHtml(q, i) {
      var shown = !!st.done[q.id], pick = st.pick[q.id], short = q.type === 'short' || !q.c;
      var mark = '';
      if (shown && !short) mark = pick == null ? '<span class="ex-mark nb">안 풂</span>' : pick === q.a ? '<span class="ex-mark ok">정답</span>' : '<span class="ex-mark no">오답</span>';
      var h = '<div class="ex-q' + (shown ? ' shown' : '') + '" data-i="' + i + '">' +
        '<div class="ex-qh"><b class="ex-no">' + (i + 1) + '.</b>' + (q.src ? '<span class="ex-src">' + esc(q.src) + '</span>' : '') + (q.tag ? '<span class="ex-tag">' + esc(q.tag) + '</span>' : '') + mark + '</div>' +
        '<p class="ex-stem">' + esc(q.q) + '</p>';
      if (short) h += '<p class="ex-blank">답: ' + (shown ? '<b>' + esc(q.ans || '') + '</b>' : '<span></span>') + '</p>';
      else h += '<ol class="ex-chs">' + q.c.map(function (c, j) {
        var cls = j === pick ? ' sel' : '';
        if (shown) { if (j === q.a) cls += ' ans'; else if (j === pick) cls += ' wrong'; }
        return '<li><button type="button" class="ex-c' + cls + '" data-j="' + j + '"' + (shown ? ' disabled' : '') + '><span class="n">' + NUMS[j] + '</span><span class="t">' + esc(c) + '</span></button></li>';
      }).join('') + '</ol>';
      if (shown) {
        h += '<div class="ex-ex">' + (short ? '' : '<b class="ex-ans">정답 ' + NUMS[q.a] + '</b> ') + (q.exHtml || '') +
          (q.figs && q.figs.length ? '<div class="ex-figs">' + q.figs.map(figHtml).join('') + '</div>' : '') + (q.extra || '') + '</div>';
      }
      return h + '</div>';
    }
    function rowsHtml(idx) {
      var h = '';
      for (var r = 0; r < idx.length; r += 2) h += '<div class="ex-row">' + qHtml(QS[idx[r]], idx[r]) + (idx[r + 1] != null ? qHtml(QS[idx[r + 1]], idx[r + 1]) : '<div class="ex-q empty"></div>') + '</div>';
      return h;
    }
    function headHtml() {
      return '<header class="ex-head"><h1>' + esc(o.title) + '</h1><p>' + esc(o.sub || '') + '</p></header>' +
        '<div class="ex-meta"><span>' + esc(o.brand || '') + '</span><span>답을 고른 뒤 오른쪽 <b>정답 확인</b>을 누르면 이 쪽이 채점돼요</span></div>';
    }

    // 쪽 나누기: 해설을 감춘 상태에서 2문제씩 한 줄로 높이를 재서 A4 한 장에 들어가는 만큼
    function paginate() {
      var saved = st.done; st.done = {};
      var m = document.createElement('div'); m.className = 'ex-measure';
      var idx = QS.map(function (_, i) { return i; });
      m.innerHTML = '<article class="ex-page"><div class="ex-top"><span>0</span></div>' + headHtml() + '<div class="ex-rows">' + rowsHtml(idx) + '</div><footer class="ex-foot">- 1 -</footer></article>';
      el.appendChild(m);
      var page = m.querySelector('.ex-page'), cs = getComputedStyle(page);
      var pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
      var fixed = pad + m.querySelector('.ex-top').offsetHeight + m.querySelector('.ex-foot').offsetHeight + 8;
      var headH = m.querySelector('.ex-head').offsetHeight + m.querySelector('.ex-meta').offsetHeight + 12;
      var rows = [].slice.call(m.querySelectorAll('.ex-row')).map(function (r) { return r.offsetHeight; });
      m.remove(); st.done = saved;
      var out = [], cur = [], used = 0, avail = PAGE_H - fixed - headH;
      rows.forEach(function (h, r) {
        if (cur.length && used + h > avail) { out.push(cur); cur = []; used = 0; avail = PAGE_H - fixed; }
        cur.push(r * 2); if (r * 2 + 1 < QS.length) cur.push(r * 2 + 1); used += h;
      });
      if (cur.length) out.push(cur);
      return out.length ? out : [[]];
    }

    function counts(list) {
      var done = 0, ok = 0, n = 0;
      list.forEach(function (i) { var q = QS[i]; if (q.type === 'short' || !q.c) return; n++; if (!st.done[q.id]) return; done++; if (st.pick[q.id] === q.a) ok++; });
      return { n: n, done: done, ok: ok };
    }
    // 쪽마다 채점 결과·틀린 문제 모아 보기 (맨 끝 "결과" 쪽)
    function resultHtml() {
      var all = counts(QS.map(function (_, i) { return i; })), wrong = [], left = [];
      QS.forEach(function (q, i) { if (q.type === 'short' || !q.c) return; if (!st.done[q.id]) left.push(i); else if (st.pick[q.id] !== q.a) wrong.push(i); });
      function pageOf(i) { for (var k = 0; k < pages.length; k++) if (pages[k].indexOf(i) >= 0) return k; return 0; }
      var h = '<div class="ex-top"><span>결과</span></div><header class="ex-head"><h1>채점 결과</h1><p>' + esc(o.sub || '') + '</p></header>' +
        '<div class="ex-res"><div class="ex-big"><b>' + all.ok + '</b><span>/ ' + all.n + '</span></div><div>채점한 문제 ' + all.done + '개 · 정답률 ' + (all.done ? Math.round(all.ok / all.done * 100) : 0) + '%' + (left.length ? '<br>아직 채점 안 한 문제 ' + left.length + '개' : '') + '</div></div>' +
        '<h3 class="ex-h3">쪽별 점수</h3><div class="ex-plist">' + pages.map(function (pp, k) {
          var c = counts(pp), done = pp.every(function (i) { return st.done[QS[i].id]; });
          return '<button type="button" class="ex-pg ex-pitem' + (done ? ' done' : '') + '" data-pg="' + k + '">' + (k + 1) + '쪽 <small>' + (pp[0] + 1) + '~' + (pp[pp.length - 1] + 1) + '번 · ' + (done ? c.ok + '/' + c.n : '채점 전') + '</small></button>';
        }).join('') + '</div>' +
        '<h3 class="ex-h3">틀린 문제 ' + wrong.length + '개 <small>누르면 그 쪽으로</small></h3>' +
        (wrong.length ? '<ul class="ex-wl">' + wrong.map(function (i) {
          var q = QS[i]; return '<li><button type="button" class="ex-pg" data-pg="' + pageOf(i) + '"><b>' + (i + 1) + '.</b> ' + esc(String(q.q).slice(0, 70)) + (String(q.q).length > 70 ? '…' : '') + ' <small>' + (pageOf(i) + 1) + '쪽</small></button></li>';
        }).join('') + '</ul>' : '<p class="ex-none">' + (all.done ? '틀린 문제가 없어요 🎉' : '아직 채점한 쪽이 없어요.') + '</p>');
      return h;
    }
    // 문제 번호 막대 하나의 상태: 채점 전엔 고름=초록/안 고름=흰색, 채점 뒤엔 맞음=초록/틀림=빨강/안 풂=흰색
    function barCls(i) {
      var q = QS[i], pick = st.pick[q.id];
      if (q.type === 'short' || !q.c) return st.done[q.id] ? ' sh' : '';
      if (pick == null) return '';
      return st.done[q.id] && pick !== q.a ? ' no' : ' ok';
    }
    function railHtml(p, checked, pc) {
      return '<aside class="ex-rail" aria-label="정답 확인">' +
        // 안 푼 문제는 그대로 두고 푼 것만 채점 → 남은 문제가 있으면 정답 확인 단추가 계속 있음
        (checked ? '' : '<button type="button" class="ex-check">정답 확인</button>') +
        (pc.done ? '<div class="ex-rscore">이 쪽 정답<b>' + pc.ok + ' / ' + pc.done + '</b></div><button type="button" class="ex-redo">↺ 이 쪽 다시 풀기</button>' : '') +
        '<div class="ex-bars">' + p.map(function (i) {
          return '<button type="button" class="ex-bar' + barCls(i) + '" data-i="' + i + '" aria-label="' + (i + 1) + '번으로"><b>' + (i + 1) + '</b><i></i></button>';
        }).join('') + '</div>' +
        '<div class="ex-legend"><span><i class="ok"></i>' + (pc.done ? '푼 문제·맞음' : '푼 문제') + '</span>' + (pc.done ? '<span><i class="no"></i>틀림</span>' : '') + '<span><i></i>안 푼 문제</span></div>' +
        '</aside>';
    }
    function render() {
      if (dead) return;
      if (st.page > pages.length) st.page = pages.length - 1;
      var res = st.page === pages.length, last = pages.length;   // 결과 쪽 번호 = pages.length
      var p = res ? [] : pages[st.page], checked = !res && p.every(function (i) { return st.done[QS[i].id]; }), all = counts(QS.map(function (_, i) { return i; })), pc = counts(p);
      var nav = '<button type="button" class="ex-pg" data-pg="' + (st.page - 1) + '"' + (st.page ? '' : ' disabled') + '>‹ 이전 쪽</button><span class="ex-pgs">' +
        pages.map(function (pp, k) {
          // 쪽이 많으면 처음·끝·지금 쪽 주변만 보이고 나머지는 … 로
          var far = pages.length > 13 && k > 0 && k < pages.length - 1 && Math.abs(k - st.page) > 3;
          if (far) return Math.abs(k - st.page) === 4 ? '<span class="ex-gap">…</span>' : '';
          var c = pp.every(function (i) { return st.done[QS[i].id]; });
          return '<button type="button" class="ex-pg n' + (k === st.page ? ' cur' : '') + (c ? ' done' : '') + '" data-pg="' + k + '" aria-label="' + (k + 1) + '쪽">' + (k + 1) + '</button>';
        }).join('') + '<button type="button" class="ex-pg n res' + (res ? ' cur' : '') + '" data-pg="' + last + '">결과</button></span>' +
        '<button type="button" class="ex-pg" data-pg="' + (st.page + 1) + '"' + (res ? ' disabled' : '') + '>' + (st.page === last - 1 ? '결과 보기 ›' : '다음 쪽 ›') + '</button>';
      var body = res ? resultHtml() :
        '<div class="ex-top"><span>' + (st.page + 1) + '쪽 / ' + pages.length + ' · ' + (p.length ? (p[0] + 1) + '~' + (p[p.length - 1] + 1) + '번' : '') + '</span>' +
        (pc.done ? '<span class="ex-pscore">이 쪽 정답 ' + pc.ok + ' / ' + pc.done + '</span>' : '') + '</div>' +
        (st.page === 0 ? headHtml() : '') +
        '<div class="ex-rows">' + rowsHtml(p) + '</div><footer class="ex-foot">- ' + (st.page + 1) + ' -</footer>';
      el.innerHTML = '<div class="ex-wrap">' +
        '<div class="ex-tool">' + (o.tools || '') + '<b class="ex-tt">📝 시험지 모드</b><span class="ex-sum">' + esc(o.sub || '') + ' · 채점 ' + all.done + '/' + all.n + ' · 정답 ' + all.ok + '</span><span class="sp"></span>' +
        '<button type="button" class="ex-reset">시험지 답 모두 지우기</button><button type="button" class="ex-exit">' + esc(o.exitLabel || '✎ 한 문제씩 풀기') + '</button></div>' +
        '<div class="ex-body"><div class="ex-scale"><article class="ex-page' + (checked ? ' checked' : '') + (res ? ' result' : '') + '">' + body + '</article></div>' +
        (res ? '' : railHtml(p, checked, pc)) + '</div>' +
        '<nav class="ex-nav" aria-label="쪽 넘기기">' + nav + '</nav></div>';
      fit();
    }
    function fit() {
      var s = el.querySelector('.ex-scale'); if (!s) return;
      // 시험지를 화면 폭의 약 85%까지 키움 (좁으면 줄이고, 넓으면 키움 · 최대 1.3배 — 너무 키우면 한 화면에 문제가 잘림)
      var w = el.clientWidth - 4 - (el.querySelector('.ex-rail') ? RAIL_W : 0), z = w > 0 ? Math.max(Math.min(1, w / (PAGE_W + 20)), Math.min(1.3, w * 0.85 / (PAGE_W + 20))) : 1;
      s.style.zoom = Math.abs(z - 1) < 0.01 ? '' : z.toFixed(3);
    }
    function goPage(k) {
      if (k < 0 || k > pages.length || k === st.page) return;   // pages.length = 결과 쪽
      st.page = k; save(); render();
      var sc = scroller(); if (sc) sc.scrollTop = 0; window.scrollTo(0, 0);
    }
    function scroller() { var n = el; while (n && n !== document.body) { var oy = getComputedStyle(n).overflowY; if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight) return n; n = n.parentElement; } return null; }

    function onClick(e) {
      var t = e.target;
      var c = t.closest('.ex-c');
      if (c && !c.disabled) {   // 고르기 (같은 보기를 다시 누르면 취소) — 쪽 전체를 다시 그리지 않고 표시만 바꿈
        var box = c.closest('.ex-q'), q = QS[+box.dataset.i], j = +c.dataset.j;
        if (st.pick[q.id] === j) delete st.pick[q.id]; else st.pick[q.id] = j;
        [].forEach.call(box.querySelectorAll('.ex-c'), function (b) { b.classList.toggle('sel', +b.dataset.j === st.pick[q.id]); });
        var bar = el.querySelector('.ex-bar[data-i="' + box.dataset.i + '"]'); if (bar) bar.className = 'ex-bar' + barCls(+box.dataset.i);
        save(); return;
      }
      if (t.closest('.ex-check')) {
        // 고른 문제만 채점 (안 푼 문제는 묻지 않고 그대로 둠 — 옆 막대에 흰색으로 보임)
        var p = pages[st.page];
        p.forEach(function (i) {
          var q = QS[i], sh = q.type === 'short' || !q.c;
          if (st.done[q.id] || (!sh && st.pick[q.id] == null)) return;
          st.done[q.id] = 1;
          if (o.onCommit) o.onCommit(q, sh ? 'shown' : st.pick[q.id]);
        });
        save(); keepScroll(render); return;
      }
      if (t.closest('.ex-redo')) { pages[st.page].forEach(function (i) { var q = QS[i]; delete st.done[q.id]; delete st.pick[q.id]; }); save(); keepScroll(render); return; }
      if (t.closest('.ex-reset')) { if (!confirm('시험지에 고른 답과 채점을 모두 지울까요? (한 문제씩 풀기 기록은 그대로예요)')) return; st = { pick: {}, done: {}, page: 0 }; save(); render(); return; }
      if (t.closest('.ex-exit')) { if (o.onExit) o.onExit(); return; }
      var br = t.closest('.ex-bar');
      if (br) { var qe = el.querySelector('.ex-q[data-i="' + br.dataset.i + '"]'); if (qe) { toView(qe); qe.classList.remove('flash'); void qe.offsetWidth; qe.classList.add('flash'); } return; }
      var pg = t.closest('.ex-pg'); if (pg && !pg.disabled) { goPage(+pg.dataset.pg); return; }
      var im = t.closest('.ex-fig img'); if (im) { zoom(im.src, im.dataset.cap); }
    }
    // 그 문제가 화면 가운데 오도록 (시험지를 zoom 으로 키워서 scrollIntoView 가 어긋나므로 직접 계산)
    function toView(qe) {
      var sc = scroller(), r = qe.getBoundingClientRect();
      if (sc) { var sr = sc.getBoundingClientRect(); sc.scrollTo({ top: sc.scrollTop + r.top - sr.top - Math.max(60, (sc.clientHeight - r.height) / 2), behavior: 'smooth' }); }
      else window.scrollTo({ top: window.scrollY + r.top - Math.max(90, (window.innerHeight - r.height) / 2), behavior: 'smooth' });
    }
    function keepScroll(fn) { var sc = scroller(), y = sc ? sc.scrollTop : window.scrollY; fn(); if (sc) sc.scrollTop = y; else window.scrollTo(0, y); }
    function onKey(e) {
      if (dead || document.getElementById('kzoom') || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); goPage(st.page - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); goPage(st.page + 1); }
    }
    el.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', fit);
    pages = paginate(); render();
    // 글꼴이 늦게 오면 높이가 달라지니 한 번 더 나눔
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (dead) return; pages = paginate(); render(); });
    return {
      fit: fit,
      destroy: function () { dead = true; el.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); window.removeEventListener('resize', fit); el.innerHTML = ''; }
    };
  }

  window.ExamPaper = { mount: mount, zoom: zoom };
})();
