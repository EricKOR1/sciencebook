/* 지구물리학 8 ⑤·⑥: 층진 땅(2·3층)의 베너 수직 탐사 곡선. 층 변환을 한켈 적분해 계산한다 */
Sims.register('mj-sounding-curve', {
  title: '수직 탐사 곡선 — 같은 곡선, 다른 땅',
  caption: '「이 곡선 붙들기」로 지금 땅을 점선으로 남기고 비저항과 두께를 바꾸어 두 곡선의 가장 큰 차이를 보자. 「S 유지」와 「T_r 유지」 단추는 붙든 것이 없으면 지금 곡선을 먼저 붙든다. 가운데층이 얇고 잘 통하면 S 를, 얇고 저항이 크면 T_r 를 지킬 때 곡선이 거의 그대로이다. 층을 두껍게 하면 그 성질이 어디서 깨지는지도 볼 수 있다. '
    + '곡선 위를 누르거나 간격을 바꾸면 그 점의 값과 중앙 탐사 깊이가 나온다. 층은 수평하고 고르며 맨 아래층은 끝없이 깊다고 놓았다(1차원). 두 층일 때의 값은 본문의 급수와 같다. 0.52a 는 비저항의 차이가 작을 때의 어림이며, 자료의 잡음은 넣지 않았다.',
  init: function (api) {
    var ID = 'mj-sounding-curve', D0 = { n: 3, r: [200, 10, 500], h: [10, 2] }, M = copy(D0), held = null, a0 = 20, note = '', lock = false, box = null;
    function copy(m) { return { n: m.n, r: m.r.slice(), h: m.h.slice() }; }
    function layers(m) { return m.n === 2 ? { r: [m.r[0], m.r[2]], h: [m.h[0]] } : { r: m.r, h: m.h }; }
    /* ── 계산: ρa = ρ1 + 2I(a) − I(2a),  I(r) = ∫ [T(v/r) − ρ1] J0(v) dv ── */
    function J0(x) {
      var y, z, p; if (x < 8) { y = x * x; return (57568490574 + y * (-13362590354 + y * (651619640.7 + y * (-11214424.18 + y * (77392.33017 + y * -184.9052456))))) / (57568490411 + y * (1029532985 + y * (9494680.718 + y * (59272.64853 + y * (267.8532712 + y))))); }
      z = 8 / x; y = z * z; p = x - 0.785398164;
      return Math.sqrt(0.636619772 / x) * (Math.cos(p) * (1 + y * (-0.1098628627e-2 + y * (0.2734510407e-4 + y * (-0.2073370639e-5 + y * 0.2093887211e-6)))) - z * Math.sin(p) * (-0.1562499995e-1 + y * (0.1430488765e-3 + y * (-0.6911147651e-5 + y * (0.7621095161e-6 - y * 0.934935152e-7)))));
    }
    var GX = [0.1834346424956498, 0.5255324099163290, 0.7966664774136267, 0.9602898564975363], GW = [0.3626837833783620, 0.3137066458778873, 0.2223810344533745, 0.1012285362903763], P = [];
    function panel(lo, hi) { var c = (lo + hi) / 2, d = (hi - lo) / 2, o = []; GX.forEach(function (x, i) { [-1, 1].forEach(function (s) { var v = c + s * d * x; o.push([v, GW[i] * d * J0(v)]); }); }); return o; }
    (function () { var e = 0.75 * Math.PI, k, hd = [], hi = e; for (k = 0; k < 24; k++) { hd = hd.concat(panel(hi / 2, hi)); hi /= 2; } P.push(hd.concat(panel(0, hi))); for (k = 0; k < 26; k++) P.push(panel(e + k * Math.PI, e + (k + 1) * Math.PI)); })();
    function trans(l, L) { var t = L.r[L.r.length - 1]; for (var i = L.h.length - 1; i >= 0; i--) { var th = Math.tanh(l * L.h[i]); t = (t + L.r[i] * th) / (1 + t * th / L.r[i]); } return t; }
    function hankel(r, L) {   // 영점 사이의 적분을 더하고, 번갈아 드는 꼬리는 되풀이 평균으로 모은다
      var s = 0, q = []; P.forEach(function (p, k) { for (var i = 0; i < p.length; i++) s += p[i][1] * (trans(p[i][0] / r, L) - L.r[0]); if (k >= 10) q.push(s); });
      while (q.length > 1) { for (var i = 0; i < q.length - 1; i++) q[i] = (q[i] + q[i + 1]) / 2; q.pop(); } return q[0];
    }
    function rhoa(a, m) { var L = layers(m); return L.r[0] + 2 * hankel(a, L) - hankel(2 * a, L); }
    var AA = []; for (var i = 0; i <= 60; i++) AA.push(Math.pow(10, i / 20));
    function curve(m) { return AA.map(function (a) { return rhoa(a, m); }); }
    function kind(m) {
      var r = m.r; if (m.n === 2) return r[0] < r[2] ? '두 층: 올라간다' : r[0] > r[2] ? '두 층: 내려간다' : '두 층의 비저항이 같다';
      if (r[0] > r[1] && r[1] < r[2]) return 'H 꼴'; if (r[0] < r[1] && r[1] > r[2]) return 'K 꼴'; if (r[0] < r[1] && r[1] < r[2]) return 'A 꼴'; if (r[0] > r[1] && r[1] > r[2]) return 'Q 꼴'; return '이웃한 두 층의 비저항이 같다';
    }
    function sg(v, n) { n = n || 3; if (!v) return '0'; var e = Math.floor(Math.log10(Math.abs(v)) + 1e-9), d = Math.max(0, n - 1 - e); return (+v.toPrecision(n)).toFixed(d); }
    function rd(v) { return +v.toPrecision(3); }
    /* ── 화면 ── */
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.0 : 0.56; }, label: '왼쪽은 층 기둥과 비저항, 오른쪽은 로그–로그의 겉보기 비저항 곡선' }), ctx = cv.ctx;
    var oK = api.readout('꼴 '), oV = api.readout('짚은 점 '), oZ = api.readout('중앙 탐사 깊이 0.52a '), oS = api.readout('S = h₂/ρ₂ '), oT = api.readout('T_r = h₂ρ₂ '), oD = api.readout('붙든 곡선과의 가장 큰 차이 ');
    var g0 = api.group();
    var b2 = api.button('두 층', function () { M.n = 2; note = ''; sync(); draw(); }, { toggle: true, parent: g0 }), b3 = api.button('세 층', function () { M.n = 3; note = ''; sync(); draw(); }, { toggle: true, parent: g0 });
    var bH = api.button('이 곡선 붙들기', function () { held = copy(M); note = ''; draw(); }, { primary: true, parent: g0 });
    api.button('놓기', function () { held = null; note = ''; draw(); }, { parent: g0 });
    api.button('처음 값으로', function () { M = copy(D0); held = null; a0 = 20; note = ''; sync(); draw(); }, { parent: g0 });
    var g1 = api.group();
    function twice(k) {
      if (M.n === 2) return; var h = rd(M.h[1] * 2), r = rd(k === 'S' ? M.r[1] * 2 : M.r[1] / 2);
      if (h > 50 || r > 5000 || r < 1) { note = '더 두 배로 하면 조절 범위를 벗어난다'; draw(); return; }
      if (!held) held = copy(M); M.h[1] = h; M.r[1] = r; note = ''; sync(); draw();
    }
    var bS = api.button('S 유지하며 h₂ 두 배', function () { twice('S'); }, { parent: g1 }), bT = api.button('T_r 유지하며 h₂ 두 배', function () { twice('T'); }, { parent: g1 });
    function lg(id, label, lo, hi, get, put, unit) { return api.slider({ id: ID + '-' + id, label: label, min: Math.log10(lo), max: Math.log10(hi), step: 'any', value: Math.log10(get()), format: function (v) { return sg(Math.pow(10, v)) + unit; }, onInput: function (v) { if (lock) return; put(Math.min(hi, Math.max(lo, rd(Math.pow(10, v))))); note = ''; draw(); } }); }
    var sl = [lg('r1', '위층 ρ₁', 1, 5000, function () { return M.r[0]; }, function (v) { M.r[0] = v; }, ' Ω·m'), lg('h1', '위층 두께 h₁', 1, 50, function () { return M.h[0]; }, function (v) { M.h[0] = v; }, ' m'),
      lg('r2', '가운데층 ρ₂', 1, 5000, function () { return M.r[1]; }, function (v) { M.r[1] = v; }, ' Ω·m'), lg('h2', '가운데층 두께 h₂', 1, 50, function () { return M.h[1]; }, function (v) { M.h[1] = v; }, ' m'),
      lg('r3', '맨 아래층 ρ₃', 1, 5000, function () { return M.r[2]; }, function (v) { M.r[2] = v; }, ' Ω·m'), lg('a', '짚은 간격 a', 1, 1000, function () { return a0; }, function (v) { a0 = v; }, ' m')];
    function sync() {
      lock = true; [M.r[0], M.h[0], M.r[1], M.h[1], M.r[2], a0].forEach(function (v, k) { sl[k].set(Math.log10(v)); }); lock = false;
      b2.setAttribute('aria-pressed', M.n === 2 ? 'true' : 'false'); b3.setAttribute('aria-pressed', M.n === 3 ? 'true' : 'false'); bS.disabled = bT.disabled = M.n === 2; sl[2].input.disabled = sl[3].input.disabled = M.n === 2;
    }
    function depth(m) { return m.n === 2 ? m.h[0] : m.h[0] + m.h[1]; }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, C = curve(M), H = held ? curve(held) : null, v0 = rhoa(a0, M), z0 = 0.52 * a0, i;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle';
      function lab(s, x, y, al, c, b, z) { ctx.font = (b ? 'bold ' : '') + (z || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = c || T.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, c, lw, d) { ctx.strokeStyle = c; ctx.lineWidth = lw || 1; ctx.setLineDash(d || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
      /* 층 기둥 */
      var X = 44, Y = 44, W = sm ? w - 60 : w * 0.34 - 20, Hc = sm ? h * 0.36 - 44 : h - 84, zm = Math.max(depth(M), held ? depth(held) : 0) > 56 ? 120 : 60;
      function zy(z) { return Y + z / zm * Hc; }
      var cw = held ? (W - 10) / 2 : W * 0.62;
      lab('깊이 (m)', 4, 14, 'left', T.figMuted); for (i = 0; i <= 6; i++) { ln(X - 5, zy(i * zm / 6), X, zy(i * zm / 6), T.figLine); lab('' + i * zm / 6, X - 8, zy(i * zm / 6), 'right', T.figMuted, false, 11); }
      function col(m, x, dash, name) {
        var L = layers(m), z = 0, soft = m.n === 2 ? [T.figSoftAmber, T.figSoftGreen] : [T.figSoftAmber, T.figSoftBlue, T.figSoftGreen], last = -99;
        lab(name, x, 30, 'left', null, true);
        L.r.forEach(function (r, k) {
          var y1 = zy(z), y2 = k < L.h.length ? zy(z + L.h[k]) : Y + Hc; ctx.fillStyle = soft[k]; ctx.fillRect(x, y1, cw, y2 - y1); z += L.h[k] || 0;
          if (k) ln(x, y1, x + cw, y1, T.figInk, 1.6, dash);
        });
        ctx.setLineDash(dash); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.strokeRect(x, Y, cw, Hc); ctx.setLineDash([]);
        z = 0; L.r.forEach(function (r, k) { var y1 = zy(z), y2 = k < L.h.length ? zy(z + L.h[k]) : Y + Hc, y = k === L.r.length - 1 ? Math.max(y1 + 16, Math.min(y1 + 40, (y1 + y2) / 2)) : (y1 + y2) / 2; if (k === 0) y = Math.max(y, Y + 8); y = Math.max(y, last + 15); last = y; lab(sg(r) + ' Ω·m', x + cw / 2, y, 'center', null, true, 12); z += L.h[k] || 0; });
      }
      col(M, X, [], held ? '지금' : '지금 땅'); if (held) col(held, X + cw + 10, [5, 4], '붙든 땅');
      var zq = Math.min(z0, zm), yq = zy(zq); ln(X, yq, X + cw, yq, T.figRed, 1.8, [2, 3]);
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.moveTo(X, yq); ctx.lineTo(X + 9, yq - 5); ctx.lineTo(X + 9, yq + 5); ctx.fill();
      if (!held) { lab('0.52a', X + cw + 6, Math.max(Y + 6, Math.min(yq, Y + Hc - 18)) - 0, 'left', T.figRed, true); lab(z0 > zm ? '더 깊다 ↓' : '= ' + sg(z0) + ' m', X + cw + 6, Math.max(Y + 6, Math.min(yq, Y + Hc - 18)) + 15, 'left', T.figRed); }
      else lab('붉은 세모: 0.52a = ' + sg(z0) + ' m' + (z0 > zm ? ' (더 깊다)' : ''), X, Y + Hc + 14, 'left', T.figRed, false, 11);
      /* 곡선 */
      var gx = sm ? 50 : w * 0.34 + 60, gy = sm ? h * 0.36 + 56 : 44, gw = w - gx - 14, gh = h - gy - 42; box = { x: gx, y: gy, w: gw, h: gh };
      function px(a) { return gx + Math.log10(a) / 3 * gw; } function py(r) { return gy + gh - Math.log10(r) / 4 * gh; }
      ctx.fillStyle = T.figPanel; ctx.fillRect(gx, gy, gw, gh);
      for (i = 0; i <= 3; i++) { ln(px(Math.pow(10, i)), gy, px(Math.pow(10, i)), gy + gh, T.figLine, 0.6); lab('' + Math.pow(10, i), px(Math.pow(10, i)), gy + gh + 12, 'center', T.figMuted, false, 11); }
      for (i = 0; i <= 4; i++) { ln(gx, py(Math.pow(10, i)), gx + gw, py(Math.pow(10, i)), T.figLine, 0.6); lab('' + Math.pow(10, i), gx - 6, py(Math.pow(10, i)), 'right', T.figMuted, false, 11); }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(gx, gy, gw, gh);
      lab('겉보기 비저항 ρₐ (Ω·m, 로그)', gx, gy - 14, 'left', null, true); lab('베너 간격 a (m, 로그)', gx + gw / 2, gy + gh + 30, 'center');
      function cur(c, k, lw, d) { ctx.strokeStyle = k; ctx.lineWidth = lw; ctx.setLineDash(d); ctx.beginPath(); c.forEach(function (r, q) { ctx[q ? 'lineTo' : 'moveTo'](px(AA[q]), py(r)); }); ctx.stroke(); ctx.setLineDash([]); }
      cur(C, T.figBlue, 2.8, []); if (H) cur(H, T.figInk, 1.8, [6, 5]);
      ln(px(a0), gy, px(a0), gy + gh, T.figRed, 1, [2, 3]); ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(px(a0), py(v0), 5.5, 0, 7); ctx.fill();
      ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1.5; ctx.stroke();
      lab('실선: 지금' + (H ? ',  점선: 붙든 곡선' : ''), gx + 8, gy + 14, 'left', T.figMuted, false, 11.5);
      if (note) lab(note, gx + 8, gy + 32, 'left', T.figRed, true);
      oK.set(kind(M)); oV.set('a = ' + sg(a0) + ' m 에서 ' + sg(v0, 4) + ' Ω·m'); oZ.set(sg(z0) + ' m');
      oS.set(M.n === 2 ? '–' : sg(M.h[1] / M.r[1]) + ' S'); oT.set(M.n === 2 ? '–' : sg(M.h[1] * M.r[1]) + ' Ω·m²');
      if (H) { var m = 0, q = 0; C.forEach(function (r, k) { var e = Math.abs(r / H[k] - 1); if (e > m) { m = e; q = k; } }); oD.set((100 * m).toFixed(m < 0.1 ? 1 : 0) + ' %' + (m > 5e-4 ? ' (a ≈ ' + sg(AA[q], 2) + ' m)' : '')); } else oD.set('– (붙든 곡선 없음)');
    }
    cv.canvas.style.cursor = 'crosshair';
    cv.canvas.addEventListener('click', function (e) { var q = cv.canvas.getBoundingClientRect(), t = (e.clientX - q.left - box.x) / box.w, y = e.clientY - q.top; if (t < 0 || t > 1 || y < box.y || y > box.y + box.h) return; a0 = rd(Math.pow(10, 3 * t)); sync(); draw(); });
    sync(); draw(); api.onResize(draw);
  }
});
