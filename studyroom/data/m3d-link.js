/* =====================================================================
   "🧊 3D로 보기" 버튼 (2026-12-16) — studyroom/3d.html (너에게닿기를 3D 근육 32개)
   - M3D_LINKS(q)  : 문제(기능해부학은 q.m, 임상운동학은 문제·정답·해설의 근육 이름)로 버튼 HTML
   - M3D_MUSCLE(id): 기능해부학 근육 id 하나로 버튼 HTML (이론 화면용)
   - 되돌리기: 이 파일과 3d.html, 3d/ 폴더를 지우고 각 화면의 M3D_ 호출을 빼면 끝
   ===================================================================== */
(function () {
  // 기능해부학 근육 id → 3D 근육 id
  var FA = { gluteusMax: 'gluteusMaximus', gluteusMed: 'gluteusMedius', iliacus: 'iliacus', sartorius: 'sartorius',
    rectusFemoris: 'rectusFemoris', adductorLongus: 'adductorLongus', bicepsFemoris: 'bicepsFemoris', semitendinosus: 'semitendinosus',
    gastrocnemius: 'gastrocnemius', soleus: 'soleus', tibialisAnt: 'tibialisAnterior', fibularisLong: 'fibularisLongus',
    fibularisBrev: 'fibularisBrevis', tibialisPost: 'tibialisPosterior', popliteus: 'popliteus', extHalLong: 'ehl' };
  // 한글 이름 → 3D 근육 id (임상운동학 문제 글에서 찾음; 긴 이름부터 검사)
  var KO = [['위팔두갈래근', 'biceps'], ['위팔세갈래근', 'triceps'], ['부리위팔근', 'coracobrachialis'], ['가시위근', 'supraspinatus'],
    ['가시아래근', 'infraspinatus'], ['작은원근', 'teresMinor'], ['어깨밑근', 'subscapularis'], ['원엎침근', 'pronatorTeres'],
    ['자쪽손목굽힘근', 'fcu'], ['노쪽손목굽힘근', 'fcr'], ['위팔노근', 'brachioradialis'], ['긴노쪽손목폄근', 'ecrl'],
    ['네모엎침근', 'pronatorQuadratus'], ['팔꿈치근', 'anconeus'], ['뒤침근', 'supinator'], ['위팔근', 'brachialis']];
  function base() { return /\/slides\/[^/]*$/.test(location.pathname) ? '../' : ''; }
  function btn(id, ko) {
    return '<a class="m3d-btn" href="' + base() + '3d.html?m=' + id + '" target="_blank" rel="noopener">🧊 3D로 보기' + (ko ? ': ' + ko : '') + '</a>';
  }
  var faKo = {};
  try { ((window.PT_DATA || {}).muscleUnits || []).forEach(function (u) { u.muscles.forEach(function (m) { faKo[m.id] = m.nameKo; }); }); } catch (e) {}
  window.M3D_MUSCLE = function (mid) { return FA[mid] ? btn(FA[mid], faKo[mid] || '') : ''; };
  window.M3D_LINKS = function (q) {
    if (!q) return '';
    var ids = [], seen = {};
    function push(id, ko) { if (id && !seen[id] && ids.length < 2) { seen[id] = 1; ids.push([id, ko]); } }
    (q.m || []).forEach(function (mid) { push(FA[mid], faKo[mid]); });
    if (!q.m) {
      var txt = String(q.q || '') + ' ' + String((q.c || [])[q.a] || '');
      var rest = txt;
      KO.forEach(function (k) { if (rest.indexOf(k[0]) >= 0) { push(k[1], k[0]); rest = rest.split(k[0]).join(' '); } });
    }
    if (!ids.length) return '';
    return '<div class="m3d">' + ids.map(function (x) { return btn(x[0], x[1]); }).join('') + '</div>';
  };
  try {
    var st = document.createElement('style');
    st.textContent = '.m3d{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.m3d-btn{display:inline-block;padding:5px 12px;border-radius:999px;background:#fdebef;color:#b0304a;border:1px solid #f2b8c4;font-size:.85em;font-weight:600;text-decoration:none}.m3d-btn:hover{background:#d9475f;color:#fff}';
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}
})();
