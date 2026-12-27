/* 지구화학 6 산화환원 띠와 흐름(⑪): CH₂O 1 mmol 에 O₂ 1, NO₃⁻ 0.8, SO₄²⁻ 0.5 를 쓰고 CH₄ 0.5 를 만든다. 띠의 너비 = 받개가 태울 CH₂O × 유속 / 산화 속도.
   고체 산화물(켤 때만): Mn 몫 CH₂O 0.01 → Mn²⁺ 0.02, Fe 몫 CH₂O 0.04 → Fe²⁺ 0.16 mmol/kg (MnO₂ 2, Fe(OH)₃ 4 개가 CH₂O 하나) */
Sims.register('mj-redox-zones-flow', {
  title: '산화환원 띠와 흐름 — 띠는 어디까지 뻗나',
  caption: '유속과 유기물 산화 속도를 바꾸며 위쪽 로그 자에서 띠의 경계가 어떻게 움직이는지 보자. 물이 두 배 빨라지면 모든 경계가 두 배 멀어지고, 산화가 두 배 빨라지면 절반으로 당겨진다. 받개의 차례는 바뀌지 않고, 한 받개의 농도를 바꾸면 그 띠의 너비가 달라지며 뒤의 띠들이 통째로 밀린다. ' +
    '단순화: 유속과 산화 속도는 어디서나 같고, 받개는 앞의 것이 다 떨어져야 다음 것이 쓰이며(실제로는 이웃한 띠가 겹친다), 섞임·퍼짐과 새로 드는 산소는 없다. 고체 산화물의 몫은 기본으로 꺼 두었고, 켜면 물 1 kg 이 유기물 0.05 mmol 을 태울 만큼의 망가니즈·철 산화물을 만난다고 두었다(지어낸 값). 생긴 Mn²⁺·Fe²⁺ 가 황화물 등으로 침전하는 것은 넣지 않았다. 메테인을 만들 이산화 탄소는 모자라지 않는다고 보았다.',
  init: function (api) {
    var ID = 'mj-redox-zones-flow', st = { lv: 1, lr: -1.7, o: 0.2, n: 0.1, s: 0.25, solid: false };
    function two(l) { return +Math.pow(10, l).toPrecision(2); }
    function model() {
      var v = two(st.lv), R = two(st.lr), c = [st.o, st.n * 5 / 4, st.solid ? 0.01 : 0, st.solid ? 0.04 : 0, st.s * 2], x = [0], i; for (i = 0; i < 5; i++) x.push(x[i] + c[i] * v / R);
      function at(d) { var b = d * R / v, u = c.map(function (q, j) { var q0 = 0, m; for (m = 0; m < j; m++) q0 += c[m]; return Math.max(0, Math.min(q, b - q0)); }), tot = c.reduce(function (p, q) { return p + q; }, 0);
        return { o: st.o - u[0], n: st.n - 0.8 * u[1], mn: 2 * u[2], fe: 4 * u[3], s: st.s - 0.5 * u[4], ch4: 0.5 * Math.max(0, b - tot) }; }
      return { v: v, R: R, x: x, at: at };
    }
    api.model = { calc: model, st: st };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.68; }, label: '위는 1 m 에서 1000 km 까지의 로그 자에 놓은 산화환원 띠, 아래는 흐른 거리에 따른 산소·질산염·황산염·메테인의 농도 곡선.' }), ctx = cv.ctx;
    var a0 = api.readout('산소 띠의 끝 '), a1 = api.readout('질산염 띠의 끝 '), a3 = api.readout('망가니즈·철 띠의 끝 '), a2 = api.readout('황산염 띠의 끝 '), a4 = api.readout('받개를 모두 쓰는 데 걸리는 시간 ');
    function sig(v) { return v >= 10 ? v.toFixed(0) : v.toFixed(1); }
    api.slider({ id: ID + '-v', label: '유속', min: 0, max: 2, step: 'any', value: st.lv, format: function (v) { return sig(two(v)) + ' m/년'; }, onInput: function (v) { st.lv = v; draw(); } });
    api.slider({ id: ID + '-r', label: '유기물 산화 속도', min: -3, max: -1, step: 'any', value: st.lr, format: function (v) { return two(v).toFixed(two(v) < 0.00995 ? 4 : two(v) < 0.0995 ? 3 : 2) + ' mmol/(kg·년)'; }, onInput: function (v) { st.lr = v; draw(); } });
    [['o', 'O₂', 0.35], ['n', 'NO₃⁻', 0.6], ['s', 'SO₄²⁻', 1]].forEach(function (q) { api.slider({ id: ID + '-' + q[0], label: '들어오는 ' + q[1], min: 0, max: q[2], step: 0.01, value: st[q[0]], format: function (v) { return v.toFixed(2) + ' mmol/kg'; }, onInput: function (v) { st[q[0]] = v; draw(); } }); });
    var bS = api.button('고체 산화물(Mn·Fe)의 몫 넣기', function () { st.solid = !st.solid; bS.setAttribute('aria-pressed', st.solid ? 'true' : 'false'); draw(); }, { toggle: true, pressed: false });
    function dist(v) { return v >= 9995 ? (v / 1000).toFixed(1) + ' km' : v >= 100 ? v.toFixed(0) + ' m' : v.toFixed(1) + ' m'; }
    function nice(v) { var p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, m = model(), i, x = m.x;
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      function tx(q, X, Y, col, a, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = a || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(q, X, Y); ctx.fillStyle = col || t.figInk; ctx.fillText(q, X, Y); }
      function ln(a, col, lw, dash) { ctx.beginPath(); a.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(dash || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      var Z = [['산소', 0, 1, t.figSoftBlue, t.figBlue], ['질산염', 1, 2, t.figSoftTeal, t.figTeal], ['Mn·Fe', 2, 4, t.figSoftAmber, t.figAmber], ['황산염', 4, 5, t.figSoftViolet, t.figViolet], ['메테인', 5, 9, t.figSoftRed, t.figRed]];
      function band(fx, L, R, y, hh, sz) { Z.forEach(function (z) { var a = Math.max(L, Math.min(R, fx(x[z[1]]))), b = z[2] === 9 ? R : Math.max(L, Math.min(R, fx(x[z[2]]))); if (z[2] !== 9 && x[z[2]] <= x[z[1]] || b - a < 0.5) return; ctx.fillStyle = z[3]; ctx.fillRect(a, y, b - a, hh); ctx.strokeStyle = z[4]; ctx.lineWidth = 1.6; ctx.strokeRect(a, y, b - a, hh); ctx.font = 'bold ' + sz + 'px ' + t.fontBody; if (ctx.measureText(z[0]).width < b - a - 6) tx(z[0], (a + b) / 2, y + hh / 2, t.figInk, 'center', true, sz); }); }
      /* 로그 자 */
      var L = small ? 38 : 52, W = w - L - (small ? 14 : 22), lx = function (d) { return d <= 0 ? L - 1 : L + W * Math.log10(d) / 6; }, y = 36;
      tx('띠가 놓인 거리 — 로그 자', L, 16, t.figInk, 'left', true, 13); band(lx, L, L + W, y, 34, 12);
      for (i = 0; i <= 6; i++) { ln([[lx(Math.pow(10, i)), y + 34], [lx(Math.pow(10, i)), y + 41]], t.figInk, 1.2); tx(['1 m', '10 m', '100 m', '1 km', '10 km', '100 km', small ? '10³ km' : '1000 km'][i], lx(Math.pow(10, i)) + (small && i === 6 ? 12 : 0), y + 52, t.figInk, small && i === 6 ? 'right' : 'center', false, 11); }
      /* 농도 곡선 */
      var T = y + 118, H = h - T - 50, end = x[5] > 0 ? x[5] * 1.3 : 0.2 * m.v / m.R, stp = nice(end / (small ? 4 : 6)), gx = function (d) { return L + W * d / end; }, top = Math.max(0.1, st.o, st.n, st.s, m.at(end).ch4, st.solid ? 0.16 : 0) * 1.12, ys = nice(top / 5), gy = function (c) { return T + H * (1 - c / top); };
      tx('흐른 거리에 따른 농도 (mmol/kg)', L, y + 78, t.figInk, 'left', true, 13); band(gx, L, L + W, T - 24, 22, 11);
      ctx.fillStyle = t.figPanel; ctx.fillRect(L, T, W, H);
      for (i = 0; i * stp <= end * 1.0001; i++) { ln([[gx(i * stp), T], [gx(i * stp), T + H]], t.figLine, 0.6); tx(end > 5000 ? String(+(i * stp / 1000).toPrecision(3)) : String(+(i * stp).toPrecision(3)), gx(i * stp), T + H + 13, t.figInk, 'center', false, 11); }
      for (i = 0; i * ys <= top; i++) { ln([[L, gy(i * ys)], [L + W, gy(i * ys)]], t.figLine, 0.6); tx(String(+(i * ys).toPrecision(2)), L - 6, gy(i * ys), t.figInk, 'right', false, 11); }
      x.slice(1).forEach(function (d) { ln([[gx(d), T], [gx(d), T + H]], t.figMuted, 1.2, [3, 4]); });
      var S = [['o', 'O₂', t.figBlue, []], ['n', 'NO₃⁻', t.figTeal, [9, 4]], ['s', 'SO₄²⁻', t.figViolet, [14, 3, 3, 3]], ['ch4', 'CH₄', t.figRed, []]]; if (st.solid) S.push(['mn', 'Mn²⁺', t.figAmber, [2, 3]], ['fe', 'Fe²⁺', t.figAmber, [6, 3]]);
      S.forEach(function (q) { var a = [], pts = x.concat([end]); pts.sort(function (p, r) { return p - r; }); pts.forEach(function (d) { a.push([gx(d), gy(m.at(d)[q[0]])]); }); ln(a, q[2], 2.8, q[3]); });
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(L, T, W, H);
      /* 이름표: 곡선의 가운데 옆 */
      var used = []; function lab(q, d, c, dx, al, col, dy) { var X = gx(d) + dx, Y = gy(c) + (dy || 0), g = 0; while (used.some(function (p) { return Math.abs(p[0] - X) < 40 && Math.abs(p[1] - Y) < 15; }) && g++ < 12) Y += 15; Y = Math.max(T + 11, Math.min(T + H - 10, Y)); used.push([X, Y]); tx(q, X, Y, col, al, true, 13); }
      if (st.o > 0) lab('O₂', x[1] * 0.4, st.o * 0.6, 8, 'left', t.figBlue); if (st.n > 0) lab('NO₃⁻', x[1] + (x[2] - x[1]) * 0.55, st.n * 0.45, 9, 'left', t.figTeal); if (st.s > 0) lab('SO₄²⁻', x[4] + (x[5] - x[4]) * 0.5, st.s * 0.5, 9, 'left', t.figViolet);
      lab('CH₄', end * 0.985, m.at(end).ch4, -4, 'right', t.figRed); if (st.solid) { lab('Fe²⁺', x[4], 0.16, 8, 'left', t.figAmber, -11); lab('Mn²⁺', x[4], 0.02, 8, 'left', t.figAmber, -11); }
      tx(end > 5000 ? '흐른 거리 (km)' : '흐른 거리 (m)', L + W / 2, T + H + 33, t.figInk, 'center', false, 12); if (!small) tx('가로 눈금은 띠에 맞추어 늘고 준다', L + W, y + 78, t.figMuted, 'right', false, 12);
      a0.set(st.o > 0 ? dist(x[1]) : '띠가 없다'); a1.set(st.n > 0 ? dist(x[2]) : '띠가 없다'); a3.set(st.solid ? dist(x[4]) : '꺼 둠'); a2.set(st.s > 0 ? dist(x[5]) : '띠가 없다'); var yr = x[5] / m.v; a4.set((yr >= 100 ? yr.toFixed(0) : yr.toFixed(1)) + '년');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
