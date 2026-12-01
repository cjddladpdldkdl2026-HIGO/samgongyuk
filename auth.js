/* 삼공육 로그인 접속 — 허브와 게임이 같이 쓰는 파일 (동아리 Supabase 프로젝트 samgongyuk, 서울)
 *
 *  쓰기 전에: <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"></script>
 *  로그인·회원가입 화면은 허브의 ☰ 사이드바(account.js)에 있어요. 게임은 같은 로그인 상태를 읽기만 해요.
 *
 *  SamAuth.client               → Supabase 클라이언트 (account.js 도 이걸 써요)
 *  SamAuth.ready                → Promise, 로그인 상태를 다 읽으면 끝나요
 *  SamAuth.user / .profile      → 로그인한 사람 / { kind: 'student'|'admin', name, login_id, approved }
 *  SamAuth.displayName          → 랭킹에 보이는 이름 (학생: 김*수 (26), 관리자: 닉네임)
 *  SamAuth.record({ game, mode, score, accuracy, detail })  → 로그인한 사람만 저장, 실패해도 게임은 그대로
 *  SamAuth.ranking(game, mode)  → { top: [{ nickname, score, accuracy }], myBest, myRank, total }
 *  SamAuth.answer({ game, item, cat, ok, mode, picked, ms, reason })  → 문제 하나 풀 때마다 (내 약점 분석용, supabase/answers.sql)
 *      item = 문제 이름 (관절오목 (Glenoid cavity)), cat = 묶음 · 단원 (어깨뼈), ok = 첫 시도에 맞았나
 *      picked = 틀렸을 때 고른 것 (헷갈린 짝), ms = 걸린 시간, reason = 'timeout' | 'no_voice' (마이크가 못 들음)
 *      회원만, 모아서 보내요. 실패해도 게임은 그대로. 한 판의 문제들은 같은 play 번호 → record() 때 detail.play 로 끝 표시
 *  SamAuth.onChange(fn)
 *  (part3) 화면을 보는 동안 1분마다 ops_ping — 지금 접속자 수 (supabase/ops.sql)
 *
 *  키는 Supabase 의 공개용(publishable) 키예요. 웹 페이지에 넣는 용도이고, 표마다 RLS 로 막혀 있어요.
 *  DB 구조: supabase/schema.sql
 */
(function () {
  const URL_ = 'https://ptlhjxtvwcoyrhemimjw.supabase.co';
  const KEY_ = 'sb_publishable_cuv4DoFYqHSJFiL2FF28aQ_B03qGNkl';
  const GAMES = ['landmark', 'ddan', 'wizard', 'neoege', 'golf', 'yesno'];   // yesno = 문제풀기 (문항 기록만, 랭킹 없음)

  const listeners = [];
  const mask = (p) => p.length <= 1 ? p : p.length === 2 ? p[0] + '*' : p[0] + '*'.repeat(p.length - 2) + p[p.length - 1];
  const A = {
    url: URL_, key: KEY_, client: null, user: null, profile: null,
    get loggedIn() { return !!this.user; },
    get joined() { return !!this.profile; },
    // 게스트(첫 화면에서 "게스트로 둘러보기", login/gate.js): 이 창을 닫을 때까지. 로그인하면 풀려요. 통계(접속 신호 · 방문 기록)에 안 쌓여요
    get guest() { if (this.user) return false; try { return sessionStorage.getItem('samgongyuk-guest') === '1'; } catch { return false; } },
    get displayName() {
      const p = this.profile; if (!p) return '';
      return p.kind === 'student' ? `${mask(p.name)} (${String(p.login_id).slice(0, 2)})` : p.name;
    },
    // 학년: 관리자가 회원 관리에서 정한 학년(grade_override) → 없으면 학번(입학 연도)으로 계산. 관리자·비회원은 null
    get grade() {
      const p = this.profile; if (!p || p.kind !== 'student') return null;
      if (p.grade_override) return p.grade_override;
      if (!p.entry_year) return 1;
      const now = new Date(), sy = now.getMonth() < 2 ? now.getFullYear() - 1 : now.getFullYear();
      return Math.max(1, sy - p.entry_year + 1);
    },
    onChange(fn) { listeners.push(fn); try { fn(A); } catch { /* ignore */ } },
  };
  const emit = () => listeners.forEach(fn => { try { fn(A); } catch { /* ignore */ } });
  window.SamAuth = A;

  if (!window.supabase || !window.supabase.createClient) {
    console.warn('[SamAuth] supabase-js 가 없어요');
    A.ready = Promise.resolve(A);
    A.record = async () => null;
    A.answer = () => {};
    A.ranking = async () => { throw new Error('auth unavailable'); };
    A.rankPeriod = async () => { throw new Error('auth unavailable'); };
    return;
  }

  const sb = A.client = window.supabase.createClient(URL_, KEY_, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: 'samgongyuk-auth' },
  });

  async function loadProfile() {
    if (!A.user) { A.profile = null; return; }
    const { data } = await sb.from('profiles').select('id, kind, name, login_id, approved, entry_year, grade_override').eq('id', A.user.id).maybeSingle();
    A.profile = data || null;
  }

  A.ready = (async () => {
    try {
      const { data } = await sb.auth.getSession();
      A.user = data.session ? data.session.user : null;
      await loadProfile();
    } catch { /* offline */ }
    emit();
    return A;
  })();

  sb.auth.onAuthStateChange((event, session) => {
    if (event === 'INITIAL_SESSION') return;
    const was = A.user && A.user.id;
    A.user = session ? session.user : null;
    if ((A.user && A.user.id) !== was || event === 'SIGNED_OUT') {
      setTimeout(async () => { await loadProfile(); emit(); }, 0);   // 콜백 안에서 바로 await 하지 않기 (supabase 안내)
    }
  });

  A.record = async (row) => {
    try {
      const play = A._endPlay ? A._endPlay(row && row.game) : null;   // 끝까지 한 판 → 그 판의 문제들과 연결 (어디서 그만두나 분석)
      await A.ready;
      if (!A.profile || GAMES.indexOf(row.game) < 0) return null;
      const acc = Number(row.accuracy);
      const { error } = await sb.from('runs').insert({
        game: row.game, mode: String(row.mode || '').slice(0, 30), score: Math.round(Number(row.score) || 0),
        accuracy: row.accuracy === '' || row.accuracy == null || !isFinite(acc) ? null : Math.max(0, Math.min(100, acc)),
        detail: Object.assign({}, row.detail || {}, play ? { play } : {}),
      });
      return error ? null : true;
    } catch { return null; }
  };

  A.ranking = async (game, mode) => {
    await A.ready;
    const { data, error } = await sb.rpc('ranking', { p_game: game, p_mode: mode || '', p_limit: 10 });
    if (error) throw error;
    return data;
  };

  /* 문항 기록 (내 약점 분석 · 관리자 문항 분석, supabase/answers.sql)
   * 게임이 문제 하나를 판정할 때마다 부르면 모아 두었다가 20개가 차거나 8초마다, 창을 닫거나 숨길 때 한 번에 보내요.
   * 로그인한 회원만. answers.sql 을 아직 안 돌렸으면 한 번 실패하고 조용히 멈춰요. */
  (function answers() {
    const buf = [];
    let token = null, stop = false, timer = 0;
    const keep = (s) => { token = s ? s.access_token : null; };
    sb.auth.getSession().then(({ data }) => keep(data.session)).catch(() => {});
    sb.auth.onAuthStateChange((_e, s) => keep(s));
    const take = () => buf.splice(0, 300);
    const uuid = () => (crypto.randomUUID ? crypto.randomUUID()
      : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
    let play = null;   // 지금 하는 판 { game, id } — 게임이 바뀌거나 record() 로 끝나면 새 번호
    A._endPlay = (game) => { const id = play && (!game || play.game === game) ? play.id : null; play = null; return id; };
    // 랭킹 기록(record)이 없는 게임이 한 판을 끝까지 했을 때 — 관리자 '끝까지 한 비율'에 세요 (supabase/insight.sql)
    A.endPlay = async (game) => {
      try {
        const id = A._endPlay(game);
        if (!id) return;
        await A.ready;
        if (!A.profile) return;
        await sb.rpc('log_play_end', { p_play: id, p_game: String(game || '').slice(0, 30) });   // 아직 insight.sql 전이면 조용히 실패
      } catch { /* 기록 실패해도 게임은 그대로 */ }
    };
    async function flush() {
      clearTimeout(timer); timer = 0;
      if (stop || !buf.length) return;
      await A.ready;
      if (!A.profile) { buf.length = 0; return; }
      const rows = take();
      try {
        const { error } = await sb.rpc('log_answers', { p_rows: rows });
        if (error && (error.code === 'PGRST202' || error.code === '42883')) stop = true;
      } catch { /* 오프라인: 이번 것은 버려요 */ }
    }
    // 창을 닫을 때: fetch keepalive 로 바로 보내기 (페이지가 사라져도 전송돼요)
    function flushNow() {
      if (stop || !buf.length || !A.profile || !token) return;
      try {
        fetch(`${URL_}/rest/v1/rpc/log_answers`, {
          method: 'POST', keepalive: true,
          headers: { apikey: KEY_, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ p_rows: take() }),
        }).catch(() => {});
      } catch { /* ignore */ }
    }
    A.answer = (r) => {
      try {
        if (stop || !r || GAMES.indexOf(r.game) < 0 || typeof r.ok !== 'boolean') return;
        const item = String(r.item || '').trim().slice(0, 120);
        if (!item) return;
        if (!play || play.game !== r.game) play = { game: r.game, id: uuid() };
        const ms = Math.round(Number(r.ms));
        buf.push({ game: r.game, item, cat: String(r.cat || '').slice(0, 60), mode: String(r.mode || '').slice(0, 30), ok: r.ok,
          picked: String(r.picked || '').trim().slice(0, 120), ms: ms >= 0 && ms <= 600000 ? ms : null,
          reason: r.reason === 'timeout' || r.reason === 'no_voice' ? r.reason : '', play: play.id });
        if (buf.length >= 20) flush(); else if (!timer) timer = setTimeout(flush, 8000);
      } catch { /* 기록 실패해도 게임은 그대로 */ }
    };
    addEventListener('pagehide', flushNow);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushNow(); });
  })();

  /* 기간별 순위: 일일(오늘 0시) · 주간(이번 주 월요일 0시) · 월별(이번 달 1일 0시) · 전체 — 한국 시간
   * SamAuth.rankPeriod('overall' | 'board', { p_game, p_mode, p_limit }, 'day' | 'week' | 'month' | 'all')
   * answers.sql 의 ranking_*_since 를 써요. 아직 없으면 예전 함수로 최근 1·7·30일 순위를 보여 주고 data._approx = true */
  const PERIOD = { day: 1, week: 7, month: 30, all: null };
  const KST = 9 * 3600e3;
  A.periodStart = (kind) => {
    if (!PERIOD[kind]) return null;
    const k = new Date(Date.now() + KST);   // UTC 칸에 한국 시각이 들어 있어요
    let t = Date.UTC(k.getUTCFullYear(), k.getUTCMonth(), kind === 'month' ? 1 : k.getUTCDate());
    if (kind === 'week') t -= ((k.getUTCDay() + 6) % 7) * 864e5;
    return new Date(t - KST);
  };
  A.periodEnd = (kind) => {
    const s0 = A.periodStart(kind); if (!s0) return null;
    if (kind !== 'month') return new Date(s0.getTime() + PERIOD[kind] * 864e5);
    const k = new Date(s0.getTime() + KST);
    return new Date(Date.UTC(k.getUTCFullYear(), k.getUTCMonth() + 1, 1) - KST);
  };
  A.periodText = (kind) => {   // 예: "11월 26일 (오늘)" · "11월 24일(월)부터" · "11월" · 다음 시작까지 남은 시간
    const s0 = A.periodStart(kind); if (!s0) return { range: '처음부터 지금까지', left: '' };
    const k = new Date(s0.getTime() + KST), mo = k.getUTCMonth() + 1, d = k.getUTCDate();
    const ms = A.periodEnd(kind) - Date.now(), h = Math.floor(ms / 3600e3), dd = Math.floor(h / 24);
    return { range: kind === 'day' ? `${mo}월 ${d}일 (오늘)` : kind === 'week' ? `${mo}월 ${d}일(월)부터` : `${mo}월`,
             left: dd ? `${dd}일 ${h % 24}시간` : h ? `${h}시간 ${Math.floor(ms / 6e4) % 60}분` : `${Math.max(1, Math.floor(ms / 6e4))}분` };
  };
  let sinceOk = true;
  A.rankPeriod = async (which, args, kind) => {
    await A.ready;
    const since = A.periodStart(kind);
    if (sinceOk) {
      const { data, error } = await sb.rpc(`ranking_${which}_since`, Object.assign({}, args, { p_since: since ? since.toISOString() : null }));
      if (!error) return data;
      if (error.code !== 'PGRST202' && error.code !== '42883') throw error;
      sinceOk = false;   // answers.sql 을 아직 안 돌림 → 예전 함수
    }
    const { data, error } = await sb.rpc(`ranking_${which}`, Object.assign({}, args, { p_days: PERIOD[kind] || null }));
    if (error) throw error;
    if (since && data) data._approx = true;
    return data;
  };

  /* 지금 접속 중 알리기 (part3 · supabase/ops.sql) — 화면을 보고 있을 때 1분마다 한 번.
   * 관리자 '데이터 관리'의 동시 접속 숫자와 자동 백업 기준(동시 접속 4만 명)에 쓰여요.
   * 창(탭)마다 번호 하나. ops.sql 을 아직 안 돌렸으면 한 번 실패하고 조용히 멈춰요. */
  (function heartbeat() {
    let sid;
    try {
      sid = sessionStorage.getItem('samgongyuk-sid');
      if (!sid) { sid = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36); sessionStorage.setItem('samgongyuk-sid', sid); }
    } catch { sid = 'tmp-' + Math.random().toString(36).slice(2) + Date.now().toString(36); }
    const PAGE_KO = { highgo: 'hub', index: 'hub', '': 'hub', DdanDdan: '딴딴/딴', Vertebral_Wizard: '뭐라구요!?',
      'HIGO_뼈게임_사이트판': 'LandMark', '너에게닿기를': '너에게 닿기를', LongDrive: '사랑하는 그대에게 기대세요' };
    let path = location.pathname;
    try { path = decodeURIComponent(path); } catch { /* keep */ }
    const raw = (/\/games\/([^/]+)/.exec(path) || /([^/]*?)(?:\.html)?$/.exec(path) || [])[1] || '';
    const page = (PAGE_KO[raw] || raw || 'hub').slice(0, 60);
    // 기기 종류 한 낱말만 (휴대폰 · 태블릿 · PC) — 폰으로 많이 하는 게임부터 터치 조작을 고치려고 (supabase/insight.sql)
    const device = (() => {
      try {
        const coarse = matchMedia('(pointer: coarse)').matches, short = Math.min(screen.width, screen.height);
        if (/iPad|Tablet/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent))) return 'tablet';
        if (coarse && short < 600) return 'phone';
        if (coarse) return 'tablet';
        return 'pc';
      } catch { return ''; }
    })();
    let stop = false, last = 0, withDevice = true;
    const ping = async () => {
      if (stop || A.guest || document.visibilityState === 'hidden' || Date.now() - last < 50000) return;   // 게스트는 접속자 통계에서 빼요
      last = Date.now();
      try {
        await A.ready;
        let { error } = await sb.rpc('ops_ping', withDevice ? { p_sid: sid, p_page: page, p_device: device } : { p_sid: sid, p_page: page });
        if (error && withDevice && (error.code === 'PGRST202' || error.code === '42883')) {   // insight.sql 을 아직 안 돌림 → 예전 방식으로
          withDevice = false;
          ({ error } = await sb.rpc('ops_ping', { p_sid: sid, p_page: page }));
        }
        if (error && (error.code === 'PGRST202' || error.code === '42883')) stop = true;   // 함수가 아직 없음
      } catch { /* offline */ }
    };
    setTimeout(ping, 2000);
    setInterval(ping, 60000);
    document.addEventListener('visibilitychange', ping);
  })();
})();
