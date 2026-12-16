/* 멍청이들 문제 (2026-12-16) — 기말고사 화면 사이드바 맨 밑 "🤪 멍청이들 문제"
   - 임상운동학: data/dumb-kin.js (교수님 힌트 24개에 맞춰 82문제) · 기능해부학: data/dumb-fa.js (80문제)
   - 원래 기말고사 문제를 그대로 두고, 같은 내용을 쉽게 바꾼 문제를 따로 모음 (KIN.extras['final-dumb'])
   - 해설·관련 이론·그림은 원래 문제 것을 씀 / 보기별 해설은 Q_WHY 에 넣음
   - 되돌리기: 이 파일(과 dumb-*.js)을 안 불러오면 사이드바에서 사라짐 */
(function () {
  'use strict';
  var K = window.KIN; if (!K || !K.final) return;
  var fa = !!(K.meta && K.meta.ns === 'fa');
  var D = fa ? window.DUMB_FA : window.DUMB_KIN; if (!D) return;
  var W = window.Q_WHY = window.Q_WHY || {}, FIGS = window.Q_FIGS = window.Q_FIGS || {};
  // 원래 해설에서 "③은 …" 처럼 원래 보기 번호를 가리키는 문장은 뺌 (보기가 달라졌으니)
  function cleanEx(s) { return String(s || '').replace(/[^.]*[①②③④⑤][^.]*\.?/g, '').replace(/\s{2,}/g, ' ').trim(); }
  // 용어 뒤에 (영어) — 기능해부학 용어(terms-en.js) + 임상운동학 용어(terms-kin.js)
  var EN = window.TERM_EN_MAKE ? window.TERM_EN_MAKE(window.KIN_TERMS) : function (s) { return s; };
  var qs = [];
  K.final.questions.forEach(function (q) {
    var key = fa ? q.id : q.orig, e = D[key]; if (!e) return;
    var n = qs.length, wrong = e.slice(2), len = wrong.length + 1, pos = (n * 2 + 1) % len;
    var c = [], why = [];
    wrong.forEach(function (w) { c.push(w[0]); why.push(w[1]); });
    c.splice(pos, 0, e[1]); why.splice(pos, 0, 0);
    var o = {}, k; for (k in q) o[k] = q[k];
    o.id = '멍청' + (n + 1); o.orig = 'DUMB-' + (fa ? 'fa-' : '') + key;
    o.q = EN(e[0]); o.c = c.map(EN); o.a = pos; o.ex = cleanEx(q.ex) || q.ex;
    W[o.orig] = why;
    if (FIGS[key]) FIGS[o.orig] = FIGS[key];
    qs.push(o);
  });
  if (!qs.length) return;
  K.extras = K.extras || {};
  K.extras['final-dumb'] = { id: 'final-dumb', no: K.final.no, name: '멍청이들 문제', label: '🤪 멍청이들 문제', tab: '🤪 멍청이들', tabSub: '쉬운 문제',
    kicker: K.final.kicker, en: 'Easy', pages: K.final.pages, slides: K.final.slides, questions: qs, figId: K.final.figId || K.final.id,
    subName: fa ? '단원별 문제' : '힌트별 문제' };
})();
