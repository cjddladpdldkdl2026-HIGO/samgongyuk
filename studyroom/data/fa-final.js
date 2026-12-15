/* 기능해부학 기말고사 — 순환학습과 같은 문제(window.PT_DATA)를 임상운동학 기말고사 화면(slides/kdeck.js) 모양으로 바꿔 줌
   - 전체(모든 단원) · 단원별 · 무작위 20문제 · 단원 밑 근육별로 골라 풀기 · 시험지 모드
   - 순환학습(slide.js)의 기록과는 따로 저장 (mypt.kdeck.fa.… / mypt.exam.fa-final.…)
   - muscles.js · questions*.js 뒤에 불러옴 */
(function () {
  'use strict';
  var D = window.PT_DATA || {};
  var UNITS = (D.muscleUnits || []).filter(function (u) { return !u.hidden; });
  var QS = (D.questions || []).filter(function (q) { return q.c && q.a != null && q.type !== 'short' && UNITS.some(function (u) { return u.id === q.unit; }); });

  // 근육 하나 = 관련 이론 슬라이드 하나 (문제의 "📖 관련 이론 보기")
  function muscleSlide(u, m) {
    var L = function (x) { return x == null ? [] : Array.isArray(x) ? x : [x]; };
    var cards = [['이는곳', m.origin], ['닿는곳', m.insertion], ['작용', m.action], ['신경', m.nerve]]
      .filter(function (c) { return L(c[1]).length; })
      .map(function (c) { return { h: c[0], items: L(c[1]) }; });
    return { sec: u.name, t: m.nameKo + (m.nameEn ? ' (' + m.nameEn + ')' : ''), cards: cards, items: L(m.features), prof: L(m.prof), tip: L(m.memo).join(' · ') || '', _mid: m.id, _fig: ['fa', m.id] };
  }
  function muscleName(u, mid) { var m = u.muscles.filter(function (x) { return x.id === mid; })[0]; return m ? m.nameKo : ''; }

  // 문제집 하나 만들기: slides 안에서 그 문제 근육의 이론 번호를 _fixed 로 (정확히 그 근육 이론이 뜨게)
  function makeSet(id, no, name, label, units, qs, groupBy) {
    var slides = [];
    units.forEach(function (u) { u.muscles.forEach(function (m) { slides.push(muscleSlide(u, m)); }); });
    var at = {}; slides.forEach(function (s, i) { at[s._mid] = i; });
    var questions = qs.map(function (q) {
      var u = UNITS.filter(function (x) { return x.id === q.unit; })[0], mid = (q.m || [])[0];
      var grp = groupBy === 'unit' ? u.name : (mid && muscleName(u, mid)) || '단원 공통';
      return { id: q.id, sec: u.name, q: q.q, c: q.c, a: q.a, ex: q.ex || '', src: q.src || '자작', hint: grp, _fixed: mid && at[mid] != null ? at[mid] : undefined, noTheory: !(mid && at[mid] != null) };
    });
    return { id: id, no: no, name: name, label: label, kicker: '기능해부학', slides: slides, questions: questions, subName: groupBy === 'unit' ? '단원별 문제' : '근육별 문제' };
  }

  var finals = {};
  UNITS.forEach(function (u, i) {
    var S = makeSet('final-' + u.id, i + 1, u.name, u.name, [u], QS.filter(function (q) { return q.unit === u.id; }), 'muscle');
    S.tab = u.short || u.name; S.tabSub = u.muscles.length + '근육';
    finals[S.id] = S;
  });
  var all = makeSet('final', 0, '전체 문제', '전체 문제', UNITS, QS, 'unit');

  window.KIN = {
    meta: {
      ns: 'fa', side: '기능해부학', allTab: '📚 전체', allSub: QS.length + '문제',
      examTitle: '기능해부학 기말고사', brand: '비밀이에요 · 1교시 기능해부학', examPfx: 'mypt.exam.fa-final.'
    },
    chapters: [], final: all, finals: finals
  };
})();
