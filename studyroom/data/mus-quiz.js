/* 근육 (3교시) — 교수님이 표시한 근육 16개 (새용어 사람해부학 5판 표 5-9 · 5-16 · 5-19 · 5-21, 빨간 줄로 가린 근육은 뺌)
   근육마다 5문제: 이는곳 · 닿는곳 · 신경지배 · 작용 각 1문제 + 이는곳·닿는곳·신경지배·작용을 보고 근육 맞히기
   풀면(맞든 틀리든) 해설 대신 그 근육 그림을 보여 줌 (그림: 청암대 물리치료 공부방 근육 공부하기, 교수님 허락)
   화면은 slides/kdeck.js (기말고사와 같은 한 문제씩 풀기 · 시험지 모드 없음) */
(function () {
  'use strict';
  // [한글 이름, 영어 이름, 그림 파일, 이는곳, 닿는곳, 신경지배, 작용]
  var M = [
    ['등세모근', 'trapezius', 'trapezius', '뒤통수뼈의 위목덜미선과 바깥뒤통수뼈융기, 목덜미인대, 일곱째목뼈와 모든 등뼈의 가시돌기', '빗장뼈 가쪽 1/3, 어깨뼈봉우리, 어깨뼈가시', '더부신경, 셋째와 넷째 목신경', '어깨뼈 올림, 내림, 모음, 돌림'],
    ['어깨올림근', 'levator scapulae', 'levator-scapulae', '첫째~넷째목뼈의 가로돌기', '어깨뼈의 위각과 어깨뼈가시 사이의 안쪽모서리', '어깨등신경', '어깨뼈 올림'],
    ['넓은등근', 'latissimus dorsi', 'latissimus-dorsi', '일곱째~열두째등뼈와 모든 허리뼈의 가시돌기, 등허리근막, 엉덩뼈능선', '위팔뼈의 결절사이고랑', '가슴등신경', '위팔뼈 폄, 모음, 안쪽돌림'],
    ['위팔두갈래근', 'biceps brachii', 'biceps-brachii', '긴갈래: 어깨뼈의 관절오목위결절, 짧은갈래: 어깨뼈의 부리돌기', '노뼈의 거친면', '근육피부신경', '아래팔의 굽힘, 뒤침, 아래팔 고정 시 위팔의 굽힘'],
    ['위팔근', 'brachialis', 'brachialis', '위팔뼈 앞면 아래 2/3', '자뼈의 갈고리돌기, 자뼈의 거친면', '근육피부신경', '아래팔의 굽힘'],
    ['위팔세갈래근', 'triceps brachii', 'triceps-brachii', '긴갈래: 어깨뼈의 관절오목아래결절, 가쪽갈래: 위팔뼈의 뒷면 위가쪽, 안쪽갈래: 위팔뼈의 뒷면 아래안쪽', '자뼈의 팔꿈치머리', '노신경', '아래팔의 폄, 위팔의 폄'],
    ['원엎침근', 'pronator teres', 'pronator-teres', '위팔뼈의 안쪽위관절융기, 자뼈의 갈고리돌기', '노뼈 중앙부 가쪽면', '정중신경', '아래팔의 엎침, 아래팔의 굽힘 보조'],
    ['노쪽손목굽힘근', 'flexor carpi radialis', 'flexor-carpi-radialis', '위팔뼈의 안쪽위관절융기', '둘째와 셋째 손허리뼈의 바닥', '정중신경', '손목의 굽힘, 벌림(노쪽 치우침), 아래팔의 굽힘'],
    ['긴손바닥근', 'palmaris longus', 'palmaris-longus', '위팔뼈의 안쪽위관절융기', '손바닥널힘줄', '정중신경', '손목의 굽힘, 아래팔의 굽힘'],
    ['자쪽손목굽힘근', 'flexor carpi ulnaris', 'flexor-carpi-ulnaris', '위팔뼈의 안쪽위관절융기, 자뼈의 팔꿈치머리의 뒷면', '콩알뼈, 갈고리뼈, 다섯째손허리뼈', '자신경', '손목의 굽힘·모음(자쪽 치우침), 아래팔의 굽힘'],
    ['네모엎침근', 'pronator quadratus', 'pronator-quadratus', '자뼈의 먼쪽 1/4 앞면', '노뼈의 먼쪽 1/4 앞면', '정중신경', '아래팔의 엎침'],
    ['위팔노근', 'brachioradialis', 'brachioradialis', '위팔뼈의 가쪽위관절융기 위쪽', '노뼈의 붓돌기', '노신경', '아래팔의 굽힘'],
    ['긴노쪽손목폄근', 'extensor carpi radialis longus', 'ecrl', '위팔뼈의 가쪽위관절융기 위쪽', '둘째손허리뼈의 바닥', '노신경', '손목의 폄과 벌림'],
    ['짧은노쪽손목폄근', 'extensor carpi radialis brevis', 'ecrb', '위팔뼈의 가쪽위관절융기', '셋째손허리뼈의 바닥', '노신경', '손목의 폄과 벌림'],
    ['자쪽손목폄근', 'extensor carpi ulnaris', 'extensor-carpi-ulnaris', '위팔뼈의 가쪽위관절융기', '다섯째손허리뼈의 바닥', '노신경', '손목의 폄, 모음'],
    ['손뒤침근', 'supinator', 'supinator', '위팔뼈의 가쪽위관절융기, 자뼈 위쪽, 노뼈의 고리인대', '노뼈 위쪽 1/3의 가쪽면과 앞면', '노신경', '아래팔의 뒤침']
  ];
  var F = [['이는곳', 3, '은'], ['닿는곳', 4, '은'], ['신경지배', 5, '는'], ['작용', 6, '은']];

  // 늘 같은 보기·순서가 나오게 (새로 고쳐도 답 기록이 맞도록) 이름으로 정해지는 난수
  function rng(seed) {
    var h = 2166136261; for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function shuffle(a, r) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(s) { return String(s).replace(/[\s,·()]/g, ''); }
  // 오답 보기: 정답과 같거나, 정답을 품거나 정답에 들어가는 것(반쯤 맞는 보기)은 뺌
  function okWrong(ans, d) { var a = norm(ans), b = norm(d); return a !== b && a.indexOf(b) < 0 && b.indexOf(a) < 0; }
  function nm(m) { return m[0] + '(' + m[1] + ')'; }

  var qs = [];
  function push(id, m, q, ans, pool, r) {
    var wrong = [], seen = {};
    shuffle(pool, r).forEach(function (d) { if (wrong.length < 4 && !seen[norm(d)] && okWrong(ans, d)) { seen[norm(d)] = 1; wrong.push(d); } });
    var c = shuffle(wrong, r); c.splice(qs.length % 5, 0, ans);   // 정답 자리를 ①~⑤ 고르게
    qs.push({ id: id, q: q, c: c, a: c.indexOf(ans), ex: '', src: '', img: 'img/mus/' + m[2] + '.jpg', imgCap: nm(m), noTheory: true });
  }
  M.forEach(function (m, i) {
    F.forEach(function (f) {
      var r = rng(m[1] + '|' + f[0]);
      push('MU-' + m[2] + '-' + f[1], m, nm(m) + '의 ' + f[0] + f[2] + '?', m[f[1]],
        M.filter(function (x) { return x !== m; }).map(function (x) { return x[f[1]]; }), r);
    });
    var r2 = rng(m[1] + '|name');
    push('MU-' + m[2] + '-name', m, '다음에 맞는 근육은?', nm(m), M.filter(function (x) { return x !== m; }).map(nm), r2);
    qs[qs.length - 1].clues = F.map(function (f) { return [f[0], m[f[1]]]; });   // 문제 밑 상자에 이는곳·닿는곳·신경지배·작용
  });

  var all = { id: 'final', no: 3, name: '근육', label: '근육 ' + qs.length + '문제', kicker: '근육', slides: [], questions: qs };
  window.KIN = {
    meta: {
      ns: 'mus', side: '근육', allTab: '💪 근육', allSub: M.length + '개 · ' + qs.length + '문제', allName: '근육 전체',
      examTitle: '근육', brand: '비밀이에요 · 3교시 근육', noExam: true, noRand: true
    },
    chapters: [], final: all, finals: {}
  };
})();
