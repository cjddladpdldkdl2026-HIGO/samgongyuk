/* =====================================================================
   보기별 해설 (오답 이유) — 2026-12-16
   - 데이터: data/why-kin.js (임상운동학), data/why-fa.js (기능해부학)
       Q_WHY['문제 id'] = ['①번 보기 이유', '②번 …', 0(정답 자리), …]  ← 보기 순서와 같게
   - 기말고사 복사본(기말12 같은 id)은 q.orig 로 원래 문제를 찾음
   - WHY_HTML(q, pick) → 해설 밑에 붙는 "보기별 해설" 목록 HTML (고른 오답은 강조)
   ===================================================================== */
(function () {
  window.Q_WHY = window.Q_WHY || {};
  var NUMS = ['①', '②', '③', '④', '⑤', '⑥'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  window.WHY_HTML = function (q, pick) {
    if (!q || !q.c) return '';
    var w = window.Q_WHY[q.orig || q.id] || window.Q_WHY[q.id];
    if (!w) return '';
    var li = q.c.map(function (c, i) {
      if (i === q.a || !w[i]) return '';
      return '<li' + (i === pick ? ' class="me"' : '') + '><b>' + NUMS[i] + '</b> ' + esc(w[i]) + '</li>';
    }).join('');
    return li ? '<ul class="why"><li class="why-h">보기별 해설</li>' + li + '</ul>' : '';
  };
  // 화면마다 따로 css 를 고치지 않도록 여기서 한 번만 스타일을 넣음
  try {
    var st = document.createElement('style');
    st.textContent = '.why{list-style:none;margin:10px 0 0;padding:10px 0 0;border-top:1px dashed rgba(0,0,0,.18);display:flex;flex-direction:column;gap:4px;font-size:.88em;line-height:1.5}' +
      '.why .why-h{font-weight:700;opacity:.75}.why b{margin-right:4px}.why li.me{color:#c0392b;font-weight:600}';
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}
})();
