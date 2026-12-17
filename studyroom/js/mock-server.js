/* =====================================================================
   가짜 서버 (교수님 공부방 코드의 window.__mockServer 자리에 끼움)
   - 교수님 화면 코드는 그대로 두고, 서버(/api/rpc) 대신 이 파일이 대답한다.
   - 데이터: data/muscles.js, data/questions.js (window.PT_DATA)
   - 로그인·기록은 이 기기(브라우저 localStorage)에만 저장된다. 서버 없음.
   ===================================================================== */
(function () {
  'use strict';

  // ---------- 설정 (여기만 고치면 됨) ----------
  var CONFIG = {
    examName: '물리치료사 국가고시',
    examDate: '2026-12-13',
    notice: '',
    // 교시 > 과목 (사이드바 "과목별 공부하기")
    sessions: [{ session: '1교시', subjects: ['기능해부학 기말고사', '기능해부학 포인트 카드', '기능해부학 슬라이드', '기능해부학 순환학습'] }, { session: '2교시', subjects: ['임상운동학 기말고사', '임상운동학 슬라이드', '임상운동학 순환학습', '임상운동학 문제풀이'] }, { session: '3교시', subjects: ['근육'] }],
    // 과목 안의 슬라이드. key 로 아래 SLIDE_FILES 를 찾는다 (단원 슬라이드는 아래에서 단원마다 자동으로 붙음)
    slides: [{ subject: '기능해부학 순환학습', key: 'muscle-units', title: '🔁 기능해부학 순환학습', tool: 1, desc: '단원 목차 → 이론 → 문제풀이, 틀리면 이론으로' }]
  };
  var SLIDE_FILES = {
    // 기능해부학 기말고사: 순환학습과 같은 문제를 임상운동학 기말고사 화면(kdeck)으로 (data/fa-final.js 가 모양을 바꿔 줌)
    'faq-final': { kind: 'kdeck', ch: 'final', quiz: true, title: '기능해부학 기말고사', data: ['data/muscles.js', 'data/questions.js', 'data/questions-more.js', 'data/questions-exam.js', 'data/questions-goals.js', 'data/questions-underline.js', 'data/questions-prof.js', 'data/questions-core.js', 'data/fa-figs.js', 'data/terms-en.js', 'data/why.js', 'data/why-fa.js', 'data/m3d-link.js', 'data/fa-final.js', 'data/terms-kin.js', 'data/dumb-fa.js', 'data/dumb.js'], css: 'slides/deck.css', js: 'slides/kdeck.js' },
    'muscle-units': { title: '기능해부학 단원별 학습', brand: '내 공부방 · 1교시 기능해부학', data: ['data/muscles.js', 'data/questions.js', 'data/questions-more.js', 'data/questions-exam.js', 'data/questions-goals.js', 'data/questions-underline.js', 'data/questions-prof.js', 'data/questions-core.js', 'data/fa-figs.js', 'data/terms-en.js', 'data/why.js', 'data/why-fa.js', 'data/m3d-link.js'], css: 'slides/slide.css', js: 'slides/slide.js' }
  };

  var D0 = window.PT_DATA || {};
  // hidden: true 인 단원(진도 전)과 그 문제는 빼고 씀
  var D = {
    muscleUnits: (D0.muscleUnits || []).filter(function (u) { return !u.hidden; }),
    questions: []
  };
  D.questions = (D0.questions || []).filter(function (q) { return D.muscleUnits.some(function (u) { return u.id === q.unit; }); });
  // 기능해부학 기말고사 입구 (단원·근육별·무작위 20문제는 그 화면 사이드바에서)
  (function () {
    var n = D.questions.filter(function (q) { return q.c && q.a != null && q.type !== 'short'; }).length;
    if (n) CONFIG.slides.push({ subject: '기능해부학 기말고사', key: 'faq-final', title: '🎯 기능해부학 기말고사 — ' + D.muscleUnits.length + '단원 ' + n + '문제', tool: 0, desc: '단원별·근육별·무작위 20문제 · 시험지 모드' });
  })();

  // 교과서식 단원 슬라이드 (에크만 장 슬라이드 같은 것): 보이는 단원마다 1개씩 "근육 슬라이드" 아래에 붙임
  D.muscleUnits.forEach(function (u, i) {
    var n = D.questions.filter(function (q) { return q.unit === u.id; }).length;
    CONFIG.slides.splice(i, 0, { subject: '기능해부학 슬라이드', key: 'deck-' + u.id, title: '📖 ' + (i + 1) + '. ' + u.name, tool: 10 + i, desc: '근육 ' + u.muscles.length + '개 · 복습 질문 ' + n + '개' });
    SLIDE_FILES['deck-' + u.id] = { kind: 'deck', unit: u.id, title: (i + 1) + '. ' + u.name, data: ['data/muscles.js', 'data/questions.js', 'data/questions-more.js', 'data/questions-exam.js', 'data/questions-goals.js', 'data/questions-underline.js', 'data/questions-prof.js', 'data/questions-core.js', 'data/fa-figs.js', 'data/terms-en.js', 'data/why.js', 'data/why-fa.js', 'data/m3d-link.js'], css: 'slides/deck.css', js: 'slides/deck.js' };
  });
  // 임상운동학 (2교시): 장마다 슬라이드 1개 (주제 슬라이드 + 문제)
  var KCH = ((window.KIN || {}).chapters || []).slice().sort(function (a, b) { return a.no - b.no; });
  var KDATA = ['data/kin-k5.js', 'data/kin-k6.js', 'data/kin-k7.js', 'data/kin-k8.js', 'data/kin-final.js', 'data/kin-figs.js', 'data/why.js', 'data/why-kin.js', 'data/m3d-link.js', 'data/qfigs-kin.js', 'data/terms-en.js', 'data/terms-kin.js', 'data/dumb-kin.js', 'data/dumb.js'];
  if (KCH.length) {
    CONFIG.slides.push({ subject: '임상운동학 순환학습', key: 'kin-cycle', title: '🔁 임상운동학 순환학습', tool: 2, desc: '장 목차 → 이론 → 문제풀이, 틀리면 이론으로' });
    SLIDE_FILES['kin-cycle'] = { title: '임상운동학 순환학습', brand: '내 공부방 · 2교시 임상운동학', side: '주제 목록·진도', data: KDATA, css: 'slides/slide.css', js: 'slides/kcycle.js' };
  }
  var FIN = (window.KIN || {}).final;
  if (FIN) {
    CONFIG.slides.push({ subject: '임상운동학 기말고사', key: 'kinq-final', title: '🎯 9장 기말고사 — 교수님 힌트 ' + FIN.hints + '개', tool: 3, desc: '힌트 순서대로 ' + FIN.questions.length + '문제 · 누르면 바로 채점·해설' });
    SLIDE_FILES['kinq-final'] = { kind: 'kdeck', ch: 'final', quiz: true, title: '임상운동학 기말고사', data: KDATA, css: 'slides/deck.css', js: 'slides/kdeck.js' };
    // 같은 기말고사 문제를 장별로 나눈 것 (위 힌트 순서 기말고사 아래에)
    Object.keys((window.KIN || {}).finals || {}).forEach(function (fid, i) {
      var F = window.KIN.finals[fid];
      CONFIG.slides.push({ subject: '임상운동학 기말고사', key: 'kinq-' + fid, title: '🎯 기말고사 · ' + F.no + '장 ' + F.name.replace(' 기말고사', ''), tool: 4 + i, desc: F.no + '장 문제만 ' + F.questions.length + '개 · 누르면 바로 채점·해설' });
      SLIDE_FILES['kinq-' + fid] = { kind: 'kdeck', ch: fid, quiz: true, title: F.no + '장 ' + F.name, data: KDATA, css: 'slides/deck.css', js: 'slides/kdeck.js' };
    });
  }
  KCH.forEach(function (c, i) {
    CONFIG.slides.push({ subject: '임상운동학 슬라이드', key: 'kin-' + c.id, title: '📗 ' + c.no + '장 ' + c.name, tool: 30 + i, desc: '주제 ' + (c.slides || []).length + '장 · 문제 ' + (c.questions || []).length + '개' });
    CONFIG.slides.push({ subject: '임상운동학 문제풀이', key: 'kinq-' + c.id, title: '✎ ' + c.no + '장 ' + c.name + ' 문제', tool: 40 + i, desc: '5지선다 ' + (c.questions || []).length + '문제 · 누르면 바로 채점·해설' });
    SLIDE_FILES['kinq-' + c.id] = { kind: 'kdeck', ch: c.id, quiz: true, title: c.no + '장 ' + c.name + ' 문제', data: KDATA, css: 'slides/deck.css', js: 'slides/kdeck.js' };
    SLIDE_FILES['kin-' + c.id] = { kind: 'kdeck', ch: c.id, title: c.no + '장 ' + c.name, data: KDATA, css: 'slides/deck.css', js: 'slides/kdeck.js' };
  });
  // 기능해부학 포인트 카드 (1교시): 근육마다 중요한 것만 카드 + 핵심 포인트(토마스 검사는? → …) · 목/골반/다리 (slides/cards.js)
  CONFIG.slides.push({ subject: '기능해부학 포인트 카드', key: 'fa-cards', title: '🗂 근육 포인트 카드 — 목 · 골반 · 다리', tool: 9, desc: '근육마다 이는곳·닿는곳·신경·작용 + 교수님 강조 · 핵심 포인트 · 답 가리기' });
  SLIDE_FILES['fa-cards'] = { kind: 'cards', title: '기능해부학 포인트 카드', data: ['data/muscles.js', 'data/fa-figs.js', 'data/fa-points.js'], css: 'slides/cards.css', js: 'slides/cards.js' };
  // 근육 (3교시): 교수님 표시 근육 16개 × 5문제, 풀면 근육 그림 (data/mus-quiz.js)
  CONFIG.slides.push({ subject: '근육', key: 'mus-quiz', title: '💪 근육 — 16개 · 80문제', tool: 60, desc: '이는곳·닿는곳·신경지배·작용 · 근육 맞히기 · 풀면 근육 그림' });
  SLIDE_FILES['mus-quiz'] = { kind: 'kdeck', ch: 'final', quiz: true, title: '근육', data: ['data/mus-quiz.js'], css: 'slides/deck.css', js: 'slides/kdeck.js' };
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 무시 */ } }
  };
  var USERS_KEY = 'mypt.users', LOG_KEY = 'mypt.logs', SCORE_KEY = 'mypt.scores';
  function abs(p) { return new URL(p, location.href).href; }
  function users() { return LS.get(USERS_KEY, {}); }
  function settings() { return { quizGrades: ['3'], notice: CONFIG.notice, slides: CONFIG.slides }; }
  function loginOk(id) {
    var u = users()[id];
    return { approved: true, token: 'local:' + id, user: { id: id, name: u.name, grade: '3', isAdmin: false }, settings: settings() };
  }
  function userOfToken(token) { var id = String(token || '').replace(/^local:/, ''); return users()[id] ? id : null; }

  // 슬라이드 HTML 만들기 (iframe srcdoc 으로 들어감 → 주소는 절대주소로)
  function slideHtml(key) {
    var f = SLIDE_FILES[key]; if (!f) return '';
    if (f.kind === 'kdeck') {
      return '<!doctype html><html lang="ko"><head><meta charset="utf-8"><base href="' + abs('./') + '"><meta name="viewport" content="width=device-width, initial-scale=1">' +
        '<title>' + f.title + '</title>' +
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;800&family=Noto+Serif+KR:wght@500;700&display=swap">' +
        '<link rel="stylesheet" href="' + abs(f.css) + '"></head><body>' +
        f.data.map(function (d) { return '<script src="' + abs(d) + '"></scr' + 'ipt>'; }).join('') +
        '<script>window.KIN_CH=' + JSON.stringify(f.ch) + ';window.KIN_QUIZ=' + (f.quiz ? 'true' : 'false') + ';</scr' + 'ipt>' +
        '<script src="' + abs('slides/exam.js') + '"></scr' + 'ipt>' +
        '<script src="' + abs(f.js) + '"></scr' + 'ipt></body></html>';
    }
    if (f.kind === 'cards') {
      return '<!doctype html><html lang="ko"><head><meta charset="utf-8"><base href="' + abs('./') + '"><meta name="viewport" content="width=device-width, initial-scale=1">' +
        '<title>' + f.title + '</title>' +
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;800&display=swap">' +
        '<link rel="stylesheet" href="' + abs(f.css) + '"></head><body>' +
        f.data.map(function (d) { return '<script src="' + abs(d) + '"></scr' + 'ipt>'; }).join('') +
        '<script src="' + abs(f.js) + '"></scr' + 'ipt></body></html>';
    }
    if (f.kind === 'deck') {
      return '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
        '<title>' + f.title + '</title>' +
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;800&family=Noto+Serif+KR:wght@500;700&display=swap">' +
        '<link rel="stylesheet" href="' + abs(f.css) + '"></head><body>' +
        f.data.map(function (d) { return '<script src="' + abs(d) + '"></scr' + 'ipt>'; }).join('') +
        '<script>window.DECK_UNIT=' + JSON.stringify(f.unit) + ';</scr' + 'ipt>' +
        '<script src="' + abs(f.js) + '"></scr' + 'ipt></body></html>';
    }
    return '<!doctype html><html lang="ko"><head><meta charset="utf-8"><base href="' + abs('./') + '"><meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<title>' + f.title + '</title>' +
      '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;800&family=IBM+Plex+Mono:wght@500;600&display=swap">' +
      '<link rel="stylesheet" href="' + abs(f.css) + '"></head><body>' +
      '<header class="top"><div class="brand"><small>' + f.brand + '</small><b id="brandUnit">' + f.title + '</b></div><nav class="steps" id="steps"></nav>' +
      '<button class="sidebtn" id="sideBtn" aria-expanded="false" aria-controls="side">' + (f.side || '근육 목록·진도') + '</button></header>' +
      '<div class="shell"><aside class="side" id="side"></aside><main id="main" tabindex="-1"></main></div>' +
      f.data.map(function (d) { return '<script src="' + abs(d) + '"></scr' + 'ipt>'; }).join('') +
      '<script src="' + abs('slides/exam.js') + '"></scr' + 'ipt>' +
      '<script src="' + abs(f.js) + '"></scr' + 'ipt></body></html>';
  }

  // 내 문제 → 교수님 문제풀이 화면 형식 (모의고사 1교시: 2026년, 단원마다 1회·2회 …)
  function myExamRows() {
    var units = D.muscleUnits || [];
    // 주관식(빈칸)은 교수님 5지선다 풀이 화면에 맞지 않아 빼고, 슬라이드 쪽에서만 보여 줌
    return (D.questions || []).filter(function (q) { return q.type !== 'short' && q.c && q.a != null; }).map(function (q) {
      var ui = units.map(function (u) { return u.id; }).indexOf(q.unit);
      return {
        id: 'my_' + q.id, year: '2026', round: String(ui + 1), number: q.id,
        question: q.q, choices: q.c, answer: q.a, explanation: q.ex,
        chapter: ui >= 0 ? units[ui].name : '', publisher: q.src || '자작'
      };
    });
  }

  // 임상운동학 문제 → 모의고사 2교시 형식 (장마다 1회)
  function kinExamRows() {
    var rows = [];
    KCH.forEach(function (c) { (c.questions || []).forEach(function (q) { rows.push({ id: 'kin_' + q.id, year: '2026', round: String(c.no), number: q.id, question: q.q, choices: q.c, answer: q.a, explanation: q.ex, chapter: c.no + '장 ' + c.name, publisher: q.src || '자작' }); }); });
    return rows;
  }

  // 근육 데이터 → 교수님 "근육 공부하기" 형식
  function muscleRegions() {
    return (D.muscleUnits || []).map(function (u) {
      return {
        region: u.name,
        muscles: u.muscles.map(function (m) {
          var strip = function (s) { return String(s || '').replace(/==/g, ''); };
          return { nameKo: m.nameKo, nameEn: m.nameEn || '', origin: strip(m.origin), insertion: strip(m.insertion), nerve: strip(m.nerve), action: (m.action || []).map(strip).join('\n'), imageUrl: '' };
        })
      };
    }).filter(function (r) { return r.muscles.length; });
  }

  var server = {
    getAppInfo: function () { return { version: undefined, pinMinLen: 4, pinMaxLen: 6 }; },
    verifyStudentLogin: function (id, name, pin) {
      id = String(id || '').trim();
      var u = users()[id];
      if (!u) return { approved: false, needsPinSetup: true, message: '이 기기에서 처음 쓰는 학번이에요. 이름과 PIN을 정해 주세요. (이 기기에만 저장됩니다)' };
      if (!pin) return { approved: false, needsPin: true, message: 'PIN을 입력해 주세요.' };
      if (String(pin) !== u.pin) return { approved: false, needsPin: true, message: 'PIN이 맞지 않습니다.' };
      return loginOk(id);
    },
    setupPin: function (id, name, pin) {
      var all = users(); all[id] = { name: name, pin: String(pin) }; LS.set(USERS_KEY, all);
      return loginOk(id);
    },
    changePin: function (token, oldPin, newPin) {
      var id = userOfToken(token); var all = users();
      if (!id) return { ok: false, error: '로그인 정보가 없습니다.' };
      if (String(oldPin) !== all[id].pin) return { ok: false, message: '현재 PIN이 맞지 않습니다.' };
      all[id].pin = String(newPin); LS.set(USERS_KEY, all); return { ok: true };
    },
    // 로그인 없이 바로 입장: 어떤 토큰이 와도 "학습자"로 들어감
    resumeSession: function (token) { var id = userOfToken(token); return loginOk(id || GUEST_ID); },
    portalLogin: function () { return { approved: false, message: '포털 로그인은 사용하지 않습니다.' }; },
    logout: function () { return { ok: true }; },
    logAttemptsBatch: function (token, kind, batch) {
      var logs = LS.get(LOG_KEY, {}); logs[kind] = (logs[kind] || []).concat(batch || []); LS.set(LOG_KEY, logs); return { ok: true };
    },
    // 아래부터는 교수님 코드의 api()/call() 이 부름 → 첫 번째 값은 로그인 토큰 (t)
    logExamResult: function (t, rec) { var s = LS.get(SCORE_KEY, []); rec.at = Date.now(); s.push(rec); LS.set(SCORE_KEY, s); return { ok: true }; },

    getStudyMaterials: function () { return { sessions: CONFIG.sessions, rows: [], slides: CONFIG.slides }; },
    getStudySlideChunk: function (t, key, i) { return { total: 1, chunk: i ? '' : slideHtml(key) }; },
    getStudySlideStatus: function () { return []; },
    getMuscleData: function () { return muscleRegions(); },
    getImageAsDataUri: function () { return { ok: false, error: '그림 없음' }; },
    getSkeletonData: function () { return []; },
    getMedicalTerms: function () { return []; },

    getPastExamData: function () { return []; },
    getMockPeriodData: function (t, period) { return period === 1 ? myExamRows() : period === 2 ? kinExamRows() : []; },
    getPracticalExamData: function () { return []; },
    getPracticalImageData: function () { return []; },

    getStudentReport: function () { return { totalAttempts: 0 }; },
    getMockReport: function () { return { totalAttempts: 0, scores: [] }; },
    getPracticalReport: function () { return { totalAttempts: 0 }; },
    getMuscleReport: function () { return { totalAttempts: 0 }; },
    getStudyCalendar: function () { return []; },
    getExamDday: function () { return { examDate: CONFIG.examDate, examName: CONFIG.examName }; },

    getBoardPosts: function () { return []; },
    createBoardPost: function () { return { ok: false, error: '게시판은 이 사이트에서 쓰지 않습니다.' }; },
    clearDataCache: function () { return { ok: true }; }
  };

  // ---------- 로그인 화면 없이 바로 들어가기 ----------
  // 교수님 코드는 "이 탭에 저장된 로그인 표가 있으면 resumeSession 으로 바로 입장"한다 → 표를 미리 넣어 둠
  var GUEST_ID = 'guest';
  (function () {
    var all = users();
    if (!all[GUEST_ID]) { all[GUEST_ID] = { name: '학습자', pin: '' }; LS.set(USERS_KEY, all); }
    try { if (!sessionStorage.getItem('pt_session_v2')) sessionStorage.setItem('pt_session_v2', JSON.stringify({ token: 'local:' + GUEST_ID })); } catch (e) { /* 무시 */ }
    // 로그아웃·PIN 변경 단추는 필요 없으니 숨김
    var st = document.createElement('style');
    st.textContent = '.pt-sidebar-footer-links{display:none!important}';
    document.head.appendChild(st);
  })();

  window.__mockServer = server;
  window.__mySlideHtml = slideHtml;
})();
