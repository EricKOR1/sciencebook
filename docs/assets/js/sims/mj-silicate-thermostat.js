/* 지구화학 7 ⑧⑨ 규산염 풍화 온도 조절기: dM/dt = 2(J필요 − J규), J규 = 0.08 w (M/M₀)^(2n), p = 280 (M/M₀)² , ΔT = 3 log₂(p/280). 시간의 단위는 만 년 */
Sims.register('mj-silicate-thermostat', {
  title: '규산염 풍화 온도 조절기',
  caption: '화산의 탈기량, 풍화성, 되먹임의 지수를 하나씩 바꾸어 보자. 0 년에 값이 바뀌고 그 뒤 300만 년을 그린다. 풍화의 흐름은 끝내 「화산 − 유기 매장」의 값으로 돌아가고, 풍화성은 그 양을 어떤 농도와 기온에서 해내는가를 정한다. 먼저 끝값을 짐작한 뒤 「새 정상 상태 보기」로 맞추어 보자. 세로 안내선은 탄소량 M 의 벗어남이 1/e 로 주는 때를 곡선에서 읽은 것이다(농도와 기온의 벗어남은 그때 꼭 1/e 이 아니다). n = 0.50 이면 이때가 곧 시간 상수이고(풍화성 1 에서 본문의 24.1만 년, 풍화성이 크면 그만큼 짧다), 다른 n 에서는 풍화가 M 에 곧게 비례하지 않아 벗어남이 클수록 시간 상수에서 멀어진다. ' +
    '가정: 대기와 바다를 38600 GtC 의 한 상자로 묶고, 바다가 탄산 칼슘과 평형을 지키며 칼슘 농도는 일정하다고 본다(p 는 M 의 제곱에 비례하고, 풍화가 1몰 앞서면 바다의 탄소가 2몰 준다). 유기 탄소의 알짜 매장은 0.02 GtC/년 으로 붙박이이고, 이산화 탄소가 두 배일 때 3 ℃ 오른다. 수만 년보다 짧은 변화와 광물의 공급이 모자라는 일은 넣지 않았다.',
  init: function (api) {
    var ID = 'mj-silicate-thermostat', M0 = 38600, TM = 300, H = 0.25, N = TM / H;
    var st = { V: 0.10, w: 1.0, n: 0.50, t: 100, show: false };
    function pOf(m) { return 280 * m * m; }
    function dT(p) { return 3 * Math.log(p / 280) / Math.LN2; }
    /* m = M/M₀, 시간 만 년 */
    function solve() {
      var need = st.V - 0.02, e = 2 * st.n, c = 2e4 / M0, f = function (m) { return c * (need - 0.08 * st.w * Math.pow(Math.max(m, 0), e)); }, m = 1, a = [1], i;
      for (i = 0; i < N; i++) { var k1 = f(m), k2 = f(m + H * k1 / 2), k3 = f(m + H * k2 / 2), k4 = f(m + H * k3); m += H * (k1 + 2 * k2 + 2 * k3 + k4) / 6; a.push(m); }
      var m1 = Math.pow(need / 0.08 / st.w, 1 / e), same = Math.abs(m1 - 1) < 1e-9, te = null;
      if (!same) for (i = 1; i <= N; i++) if (Math.abs(a[i] - m1) <= Math.abs(1 - m1) / Math.E) { var d0 = Math.abs(a[i - 1] - m1), d1 = Math.abs(a[i] - m1); te = H * (i - 1 + (d0 - Math.abs(1 - m1) / Math.E) / (d0 - d1)); break; }
      return { a: a, need: need, m1: m1, same: same, te: te, tau: m1 * M0 / (4 * st.n * need) / 1e4 };
    }
    function sg(v, d) { var s = Math.abs(v).toFixed(d); return (+s === 0 ? '' : v < 0 ? '−' : '+') + s; }
    function pp(p) { p += 1e-6; return p >= 1000 ? Math.round(p / 10) * 10 : p >= 10 ? Math.round(p) : +p.toFixed(1); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.5 : 0.8; }, label: '시간에 따른 이산화 탄소 농도, 기온 변화, 화산과 풍화의 흐름을 그린 세 도표. 새 정상값의 가로 점선과 탄소량의 벗어남이 1/e 로 주는 때의 세로 안내선이 있다.' });
    var ctx = cv.ctx;
    var rP = api.readout('읽는 때의 농도 '), rT = api.readout('기온 변화 '), rJ = api.readout('규산염 풍화 '), rN = api.readout('새 정상 상태 '), rA = api.readout('탄소량의 벗어남이 1/e 로 주는 때 '), rW = api.readout('식의 범위 ');
    function sl(id, label, min, max, step, v, fmt, key) { return api.slider({ id: ID + '-' + id, label: label, min: min, max: max, step: step, value: v, format: fmt, onInput: function (q) { st[key] = q; draw(); } }); }
    sl('v', '화산 탈기량 V', 0.06, 0.16, 0.01, st.V, function (v) { return v.toFixed(2) + ' GtC/년'; }, 'V');
    sl('w', '풍화성 w', 0.7, 1.5, 0.1, st.w, function (v) { return v.toFixed(1); }, 'w');
    sl('n', '되먹임의 지수 n', 0.3, 0.6, 0.05, st.n, function (v) { return v.toFixed(2); }, 'n');
    var sT = sl('t', '읽는 때', 0, TM, 1, st.t, function (v) { return Math.round(v) + '만 년'; }, 't');
    var bN = api.button('새 정상 상태 보기', function () { st.show = !st.show; bN.setAttribute('aria-pressed', st.show ? 'true' : 'false'); draw(); }, { toggle: true });
    var run = false, acc = 0, bP = api.button('시간 흐르게', function () { if (run) { stop(); return; } acc = st.t >= TM ? 0 : st.t; run = true; bP.textContent = '멈춤'; loop.play(); }, { primary: true });
    function stop() { run = false; loop.pause(); bP.textContent = '시간 흐르게'; }

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, R = solve(), i, x = st.t / H, i0 = Math.min(N - 1, Math.floor(x)), m = R.a[i0] + (R.a[i0 + 1] - R.a[i0]) * (x - i0);
      var P = R.a.map(pOf), p = pOf(m), p1 = pOf(R.m1), jw = 0.08 * st.w * Math.pow(m, 2 * st.n), lo = Math.min.apply(null, P), hi = Math.max.apply(null, P);
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      function tx(q, X, Y, col, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(q, X, Y); ctx.fillStyle = col || t.figInk; ctx.fillText(q, X, Y); }
      function ln(a, col, lw, d) { if (a.length < 2) return; ctx.beginPath(); a.forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function dot(X, Y, col) { ctx.beginPath(); ctx.arc(X, Y, 5.5, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; ctx.stroke(); }
      var top = 26, T0 = -30, g1W = small ? w - 58 : w / 2 - 62, g1H = small ? (h - top - 3 * 62 - 20) / 3 : h * 0.44, g3T = small ? top + 2 * (g1H + 72) : top + g1H + 78, g3W = w - 58, g3H = small ? g1H : h - g3T - 44;
      function panel(b, y0, y1, ticks, title, fmt) {
        var Y = function (v) { return b.T + b.H * (y1 - v) / (y1 - y0); }, X = function (v) { return b.L + b.W * (v - T0) / (TM - T0); };
        ctx.fillStyle = t.figPanel; ctx.fillRect(b.L, b.T, b.W, b.H);
        ticks.forEach(function (v) { ln([[b.L, Y(v)], [b.L + b.W, Y(v)]], t.figLine, 0.6); tx(fmt ? fmt(v) : String(v), b.L - 5, Y(v), t.figInk, 'right', false, 11); });
        [0, 50, 100, 150, 200, 250, 300].forEach(function (v) { ln([[X(v), b.T + b.H], [X(v), b.T + b.H + 4]], t.figInk, 1); tx(String(v), X(v), b.T + b.H + 13, t.figInk, 'center', false, 11); });
        tx('시간 (만 년)', b.L + b.W / 2, b.T + b.H + 30, t.figInk, 'center', false, 12); tx(title, b.L - 38, b.T - 14, t.figInk, 'left', true, 12);
        ln([[X(0), b.T], [X(0), b.T + b.H]], t.figMuted, 1);
        if (R.te !== null) ln([[X(R.te), b.T], [X(R.te), b.T + b.H]], t.figViolet, 1.6, [2, 3]);
        return { X: X, Y: Y, b: b };
      }
      function rng(a, b, d) { var o = [], v; for (v = a; v <= b + 1e-9; v += d) o.push(+v.toFixed(4)); return o; }
      function lab1e(g, up) { if (R.te !== null) tx('탄소량의 벗어남이 1/e', g.X(R.te) + 6, up ? g.b.T + 12 : g.b.T + g.b.H - 12, t.figViolet, 'left', true, 11); }
      function series(g, fn, col) { var a = [[g.X(T0), g.Y(fn(1, true))], [g.X(0), g.Y(fn(1, true))]]; for (i = 0; i <= N; i += 4) a.push([g.X(i * H), g.Y(fn(R.a[i]))]); ln(a, col, 2.8); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(g.b.L, g.b.T, g.b.W, g.b.H); }
      /* 농도 */
      var pm = [600, 1000, 1500, 3000, 6000, 8000].filter(function (v) { return v >= Math.max(hi, p1) * 1.08; })[0] || 10000, pd = { 600: 100, 1000: 200, 1500: 500, 3000: 500, 6000: 1000, 8000: 2000 }[pm] || 2000;
      var A = panel({ L: 48, T: top, W: g1W, H: g1H }, 0, pm, rng(0, pm, pd), '농도 p (ppm)');
      if (!R.same) ln([[A.X(0), A.Y(p1)], [A.X(TM), A.Y(p1)]], t.figGreen, 1.8, [8, 4]);
      series(A, pOf, t.figBlue); dot(A.X(st.t), A.Y(p), t.figBlue); lab1e(A, p1 < 280);
      if (!R.same) tx('새 정상값' + (st.show ? ' ' + pp(p1) : ''), A.X(TM) - 4, A.Y(p1) + (p1 > 280 ? -10 : A.Y(p1) > A.b.T + A.b.H - 18 ? -14 : 11), t.figGreen, 'right', true, 12);
      /* 기온 */
      var d1 = dT(p1), dhi = Math.max(dT(hi), d1), dlo = Math.min(dT(lo), d1), a1 = [4, 8, 14].filter(function (v) { return v >= dhi * 1.1; })[0] || 16, a0 = [-4, -8, -12, -18].filter(function (v) { return v <= dlo * 1.1; })[0] || -20;
      var B = panel(small ? { L: 48, T: top + g1H + 72, W: g1W, H: g1H } : { L: w / 2 + 52, T: top, W: g1W, H: g1H }, a0, a1, rng(Math.ceil(a0 / (a1 - a0 > 14 ? 4 : 2)) * (a1 - a0 > 14 ? 4 : 2), a1, a1 - a0 > 14 ? 4 : 2), '기온 변화 ΔT (℃)', function (v) { return sg(v, 0); });
      ln([[B.X(T0), B.Y(0)], [B.X(TM), B.Y(0)]], t.figMuted, 1.2);
      if (!R.same) ln([[B.X(0), B.Y(d1)], [B.X(TM), B.Y(d1)]], t.figGreen, 1.8, [8, 4]);
      series(B, function (q) { return dT(pOf(q)); }, t.figRed); dot(B.X(st.t), B.Y(dT(p)), t.figRed); lab1e(B, d1 < 0);
      if (!R.same) tx('새 정상값' + (st.show ? ' ' + sg(d1, 1) : ''), B.X(TM) - 4, B.Y(d1) + (d1 > 0 ? -10 : B.Y(d1) > B.b.T + B.b.H - 20 ? -11 : 11), t.figGreen, 'right', true, 12);
      /* 흐름 */
      var fm = Math.max(st.V, 0.08 * st.w, 0.12) > 0.145 ? 0.2 : 0.16, C = panel({ L: 48, T: g3T, W: g3W, H: g3H }, 0, fm, rng(0, fm, 0.04), '흐름 (GtC/년)', function (v) { return v.toFixed(2); });
      ln([[C.X(T0), C.Y(0.10)], [C.X(0), C.Y(0.10)], [C.X(0), C.Y(st.V)], [C.X(TM), C.Y(st.V)]], t.figAmber, 2.2, [3, 3]);
      ln([[C.X(T0), C.Y(0.08)], [C.X(0), C.Y(0.08)], [C.X(0), C.Y(R.need)], [C.X(TM), C.Y(R.need)]], t.figGreen, 2.2, [8, 4]);
      series(C, function (q, before) { return before ? 0.08 : 0.08 * st.w * Math.pow(q, 2 * st.n); }, t.figInk); dot(C.X(st.t), C.Y(jw), t.figPanel);
      tx('화산', C.X(TM) - 4, C.Y(st.V) - 9, t.figAmber, 'right', true, 12); tx('화산 − 유기 매장', C.X(TM) - 4, Math.max(C.Y(R.need), C.Y(0.08 * st.w * Math.pow(R.a[Math.max(0, Math.round(N * (1 - 110 / g3W * 1.1)))], 2 * st.n))) + 11, t.figGreen, 'right', true, 12);
      var lx = C.b.L; ln([[lx + 12, C.b.T + C.b.H - 14], [lx + 40, C.b.T + C.b.H - 14]], t.figInk, 2.8); tx('규산염 풍화 (0 년에 풍화성이 바뀐다)', lx + 46, C.b.T + C.b.H - 14, t.figInk, 'left', false, 12);
      /* 읽을 거리 */
      var bad = lo < 100 || hi > 3000 || p1 < 100 || p1 > 3000;
      rP.set(pp(p) + ' ppm'); rT.set(sg(dT(p), 1) + ' ℃'); rJ.set(jw.toFixed(3) + ' GtC/년 (맞출 값 ' + R.need.toFixed(2) + ')');
      rN.set(st.show ? pp(p1) + ' ppm, ' + sg(d1, 1) + ' ℃' : '숨김');
      rA.set(!st.show ? '숨김' : R.same ? '벗어남이 없다' : R.te.toFixed(1) + '만 년' + (Math.abs(R.te - R.tau) < 0.05 ? '' : ' (벗어남이 아주 작다면 ' + R.tau.toFixed(1) + '만 년)'));
      rW.set(bad ? '100~3000 ppm 밖 — 이 식을 믿기 어려운 범위' : '100~3000 ppm 안');
    }
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; acc = Math.min(TM, acc + dt * 30); sT.set(Math.round(acc)); if (acc >= TM) stop(); });
    loop.pause(); api.onResize(draw); api.onTheme(draw); draw();
  }
});
