/* 대기과학 6 경계층과 난류: 지표층의 바람 — 거칠기와 안정도(대수 법칙, 모닌–오부코프 보정) */
(function () {
  var K = 0.4, G = 9.81, TH = 300;
  var M = {
    // 오부코프 길이. 열 플럭스가 0 이면 Infinity(중립)
    LO: function (us, F) { return F === 0 ? Infinity : -TH * us * us * us / (K * G * F); },
    S: function (x) { return x >= 0 ? 1 + 5 * x : Math.pow(1 - 16 * x, -0.25); },
    // ∫ S_m dz/z (z0→z). 안정·중립은 정확한 적분, 불안정은 심프슨 적분
    I: function (z, z0, L) {
      if (!(z > z0)) return 0;
      if (!isFinite(L)) return Math.log(z / z0);
      if (L > 0) return Math.log(z / z0) + 5 * (z - z0) / L;
      var a = Math.log(z0), n = 160, h = (Math.log(z) - a) / n, s = 0;
      for (var i = 0; i <= n; i++) s += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * M.S(Math.exp(a + i * h) / L);
      return s * h / 3;
    },
    u: function (z, z0, us, L) { return us / K * M.I(z, z0, L); },
    back: function (u2, u10) { var us = K * (u10 - u2) / Math.log(5); return { us: us, z0: 2 * Math.exp(-K * u2 / us) }; },
    shear: function (z, us) { return us * us * us / (K * z); },
    buoy: function (F) { return G / TH * F; },
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = M; return; }

  Sims.register('mj-surface-layer-wind', {
    title: '지표층의 바람 — 거칠기와 안정도',
    caption: '거칠기 길이, 마찰 속도, 지표의 열 플럭스를 바꾸며 점선(중립의 대수 법칙)과 실선(안정도 보정)이 얼마나 벌어지는지 보자. 높이 눈금을 로그로 바꾸면 점선은 곧은 직선이 된다. 오른쪽 막대는 높이마다 시어 항 u*³/(kz)와 부력 항 (g/θ)w′θ′ 가운데 큰 쪽을 1로 놓고 견준 것이다. 읽을 거리의 「되구한 값」은 실선의 2 m·10 m 풍속을 중립 식에 넣어 거꾸로 셈한 값이라, 중립이 아니면 참값과 어긋난다. 평균 온위는 300 K, 카르만 상수는 0.4로 두었다. 땅은 넓고 고르며 플럭스가 높이에 따라 같다고 놓았다. 보정식은 안정할 때 1+5z/L_O, 불안정할 때 (1−16z/L_O)^(−1/4)이고, 안정 쪽은 z ≤ L_O에서만 쓴다. 불안정 쪽도 높이가 |L_O|의 몇 배를 넘으면 어림이 거칠어져, |L_O|가 5 m보다 작으면(10 m가 |L_O|의 2배를 넘으면) 식이 맞지 않는 범위로 보고 되구한 값을 보이지 않는다.',
    init: function (api) {
      var P = 'mj-surface-layer-wind-', st = { z0: 0.03, us: 0.3, F: 0.15, log: false }, ZT = 50, busy = false;
      var cv = api.canvas({ aspect: function (w) { return w < 620 ? 1.95 : 0.58; }, label: '풍속의 연직 분포와, 높이마다 시어 항과 부력 항을 견준 막대' }), c = cv.ctx;
      var rL = api.readout('오부코프 길이 L_O '), rU = api.readout('풍속 2 m · 10 m '), rS = api.readout('되구한 u* (참값) '), rZ = api.readout('되구한 z₀ (참값) ');
      function sg(v, n) { return (+v.toPrecision(n)).toString().replace(/e-(\d+)/, function (_, d) { return '×10⁻' + d.replace(/\d/g, function (q) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+q]; }); }); }
      function z0s(z) { return (z < 0.00095 ? z.toFixed(5) : z < 0.0095 ? z.toFixed(4) : z < 0.0995 ? z.toFixed(3) : z.toFixed(2)) + ' m'; }
      function Ls(L) { return !isFinite(L) ? '±∞ (중립)' : (L > 0 ? '+' : '−') + (Math.abs(L) >= 1000 ? Math.round(Math.abs(L)) : Math.abs(L).toFixed(Math.abs(L) < 1 ? 2 : 1)) + ' m ' + (L > 0 ? '(안정)' : '(불안정)'); }
      var s1 = api.slider({ id: P + 'z0', label: '거칠기 길이 z₀', min: -4, max: 0, step: 0.001, value: Math.log10(0.03), format: function (v) { return z0s(Math.pow(10, v)); }, onInput: function (v) { if (!busy) { st.z0 = Math.pow(10, v); upd(); } } });
      var s2 = api.slider({ id: P + 'us', label: '마찰 속도 u*', min: 0.05, max: 0.8, step: 0.002, value: 0.3, format: function (v) { return v.toFixed(3) + ' m/s'; }, onInput: function (v) { if (!busy) { st.us = v; upd(); } } });
      var s3 = api.slider({ id: P + 'F', label: '열 플럭스 w′θ′', min: -0.05, max: 0.25, step: 0.005, value: 0.15, format: function (v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(3) + ' K m/s'; }, onInput: function (v) { if (!busy) { st.F = Math.abs(v) < 1e-9 ? 0 : v; upd(); } } });
      var g = api.group();
      var bl = api.button('높이를 로그 눈금으로', function () { st.log = !st.log; bl.setAttribute('aria-pressed', st.log ? 'true' : 'false'); draw(); }, { toggle: true, parent: g });
      function preset(z0, us, F) { busy = true; s1.set(Math.log10(z0)); s2.set(us); s3.set(F); busy = false; st.z0 = z0; st.us = us; st.F = F; upd(); }
      api.button('예제 8 의 낮', function () { preset(0.03, 0.3, 0.15); }, { parent: g });
      api.button('예제 6 의 들판(중립)', function () { preset(0.028, 0.348, 0); }, { parent: g });
      api.button('안정한 밤', function () { preset(0.03, 0.2, -0.015); }, { parent: g });

      function zmax(L) { return L > 0 && isFinite(L) ? Math.min(ZT, L) : ZT; }
      // 불안정 쪽: 10 m 가 |L_O| 의 2배를 넘으면 되구한 값이 뜻을 잃는다
      function rough(L) { return L < 0 && L > -5; }
      function upd() {
        var L = M.LO(st.us, st.F), lim = zmax(L); rL.set(Ls(L));
        if (rough(L)) {
          rU.set(M.u(2, st.z0, st.us, L).toFixed(1) + ' · ' + M.u(10, st.z0, st.us, L).toFixed(1) + ' m/s (거친 어림)'); rS.set('– (|L_O| < 5 m, 식이 맞지 않는 범위)'); rZ.set('–');
        } else if (lim >= 10) {
          var a = M.u(2, st.z0, st.us, L), b = M.u(10, st.z0, st.us, L), k = M.back(a, b);
          rU.set(a.toFixed(1) + ' · ' + b.toFixed(1) + ' m/s'); rS.set(k.us.toFixed(3) + ' (' + st.us.toFixed(3) + ') m/s'); rZ.set((k.z0 < 1e-4 ? sg(k.z0, 2) + ' m' : z0s(k.z0)) + ' (' + z0s(st.z0) + ')');
        } else {
          rU.set((lim >= 2 ? M.u(2, st.z0, st.us, L).toFixed(1) : '범위 밖') + ' · 범위 밖'); rS.set('– (10 m 가 식의 범위 밖)'); rZ.set('–');
        }
        draw();
      }
      function nice(m) { var s = [0.5, 1, 2, 5, 10, 20]; for (var i = 0; i < s.length; i++) if (m / s[i] <= 6) return s[i]; return 50; }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, nar = w < 620, L = M.LO(st.us, st.F), lim = zmax(L);
        c.clearRect(0, 0, w, h); c.textBaseline = 'alphabetic';
        function tx(s, x, y, o) { o = o || {}; c.font = (o.b ? '600 ' : '') + (o.s || 12) + 'px ' + T.fontBody; c.textAlign = o.a || 'left'; if (o.h) { c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = T.figPaper || T.paper; c.strokeText(s, x, y); } c.fillStyle = o.c || T.figInk; c.fillText(s, x, y); }
        function ln(x1, y1, x2, y2, col, lw, d) { c.strokeStyle = col; c.lineWidth = lw || 1; c.setLineDash(d || []); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]); }
        // ── 왼쪽(위): 풍속 분포
        var x0 = 50, x1 = nar ? w - 10 : w * 0.56, y0 = 46, y1 = nar ? h * 0.52 - 40 : h - 42;
        var um = Math.max(M.u(ZT, st.z0, st.us, Infinity), M.u(lim, st.z0, st.us, L)) * 1.06, du = nice(um);
        var zb = Math.pow(10, Math.floor(Math.log10(st.z0) + 1e-6)), ly = function (z) { return st.log ? y1 - Math.log(z / zb) / Math.log(ZT / zb) * (y1 - y0) : y1 - z / ZT * (y1 - y0); };
        var X = function (u) { return x0 + u / um * (x1 - x0); };
        tx('풍속의 연직 분포', x0, 16, { b: 1, s: 13 });
        ln(x0, 32, x0 + 22, 32, T.figInk, 1.8, [5, 4]); tx('중립', x0 + 27, 36); ln(x0 + 66, 32, x0 + 88, 32, T.figAccent, 2.8); tx('안정도 보정', x0 + 93, 36);
        c.strokeStyle = T.figLine; c.lineWidth = 1; c.strokeRect(x0, y0, x1 - x0, y1 - y0);
        for (var u = 0; u <= um; u += du) { if (u) ln(X(u), y0, X(u), y1, T.figLine, 0.5, [2, 3]); tx(String(+u.toFixed(1)), X(u), y1 + 15, { a: 'center', s: 11, c: T.figMuted }); }
        (st.log ? [1e-4, 1e-3, 0.01, 0.1, 1, 10, 50] : [0, 10, 20, 30, 40, 50]).forEach(function (z) { if (st.log && z < zb * 0.99) return; var y = ly(z); if (z !== ZT && y < y1 - 1) ln(x0, y, x1, y, T.figLine, 0.5, [2, 3]); tx(z === 1e-4 ? '0.0001' : String(z), x0 - 5, y + 4, { a: 'right', s: 11, c: T.figMuted }); });
        tx('풍속 (m/s)', (x0 + x1) / 2, y1 + 32, { a: 'center' });
        c.save(); c.translate(11, (y0 + y1) / 2); c.rotate(-Math.PI / 2); tx('높이 (m)', 0, 0, { a: 'center' }); c.restore();
        if (lim < ZT) {
          var yl = Math.max(y0, Math.min(y1, lim > zb || !st.log ? ly(lim) : y1)); c.save(); c.globalAlpha = 0.55; c.fillStyle = T.figSoftAmber; c.fillRect(x0, y0, x1 - x0, yl - y0); c.restore();
          ln(x0, yl, x1, yl, T.figAmber, 1.3, [2, 3]);
        }
        function curve(LL, top, col, lw, d) {
          if (top <= st.z0) return; c.strokeStyle = col; c.lineWidth = lw; c.setLineDash(d || []); c.beginPath();
          for (var i = 0; i <= 120; i++) { var z = st.z0 * Math.pow(top / st.z0, i / 120), px = X(M.u(z, st.z0, st.us, LL)), py = ly(z); if (i) c.lineTo(px, py); else c.moveTo(px, py); } c.stroke(); c.setLineDash([]);
        }
        curve(L, lim, T.figAccent, 2.8); curve(Infinity, ZT, T.figInk, 1.8, [5, 4]);
        [2, 10].forEach(function (z) { if (z > lim) return; var px = X(M.u(z, st.z0, st.us, L)), py = ly(z); c.beginPath(); c.arc(px, py, 4, 0, 7); c.fillStyle = T.figPaper || T.paper; c.fill(); c.strokeStyle = T.figAccent; c.lineWidth = 2; c.stroke(); var rt = px > x1 - 46; tx(z + ' m', px + (rt ? -9 : 9), py + (rt ? -6 : 13), { a: rt ? 'right' : 'left', h: 1, s: 11 }); });
        if (lim < ZT) tx('z > L_O : 상사 식의 범위 밖', x0 + 8, y0 + 16, { h: 1 });
        if (lim <= st.z0) tx('L_O 가 z₀ 보다 작아 보정식을 쓸 수 없다', x0 + 8, y0 + 34, { h: 1 });
        if (rough(L)) tx('|L_O| < 5 m : 식이 맞지 않는 범위', x0 + 8, y0 + 16, { h: 1 });
        // ── 오른쪽(아래): 시어와 부력
        var X0 = nar ? 50 : w * 0.56 + 56, X1 = w - 10, Y0 = nar ? h * 0.52 + 50 : 46, Y1 = nar ? h - 42 : h - 42, xm = (X0 + X1) / 2, hw = (X1 - X0) / 2 - 6;
        tx('난류 에너지의 두 항(높이마다 큰 쪽이 1)', X0 - (nar ? 0 : 18), Y0 - 30, { b: 1, s: 13 });
        c.strokeStyle = T.figLine; c.lineWidth = 1; c.strokeRect(X0, Y0, X1 - X0, Y1 - Y0);
        tx('← 없앤다', xm - 8, Y0 - 9, { a: 'right', s: 11, c: T.figMuted }); tx('만든다 →', xm + 8, Y0 - 9, { s: 11, c: T.figMuted });
        var zs = [50, 20, 10, 5, 2, 1, 0.5], rh = (Y1 - Y0) / zs.length, b = M.buoy(st.F), Yc = function (z) { var lz = Math.log(z); for (var i = 0; i < zs.length - 1; i++) { var a = Math.log(zs[i]), d = Math.log(zs[i + 1]); if (lz <= a && lz >= d) return Y0 + rh * (i + 0.5 + (a - lz) / (a - d)); } return null; };
        zs.forEach(function (z, i) {
          var y = Y0 + rh * i, s = M.shear(z, st.us), m = Math.max(s, Math.abs(b)), bh = Math.min(rh * 0.32, 13), out = z > lim + 1e-9;
          tx(z + ' m', X0 - 5, y + rh / 2 + 4, { a: 'right', s: 11, c: T.figMuted });
          c.globalAlpha = out ? 0.3 : 1;
          c.fillStyle = T.figSoftBlue; c.strokeStyle = T.figBlue; c.lineWidth = 1.3; c.fillRect(xm, y + rh / 2 - bh, hw * s / m, bh - 1); c.strokeRect(xm, y + rh / 2 - bh, hw * s / m, bh - 1);
          c.fillStyle = T.figRed; var bw = hw * Math.abs(b) / m; c.fillRect(b >= 0 ? xm : xm - bw, y + rh / 2 + 1, bw, bh - 1);
          c.globalAlpha = 1; if (i) ln(X0, y, X1, y, T.figLine, 0.5, [2, 3]);
        });
        ln(xm, Y0, xm, Y1, T.figInk, 1.2);
        var yL = isFinite(L) ? Yc(Math.abs(L)) : null;
        if (yL) { ln(X0, yL, X1, yL, T.figInk, 1.4, [6, 3]); tx('|L_O|', b > 0 ? X0 + 5 : X1 - 4, yL - 4, { a: b > 0 ? 'left' : 'right', b: 1, h: 1, s: 11 }); }
        var ky = Y1 + 16; c.fillStyle = T.figSoftBlue; c.strokeStyle = T.figBlue; c.lineWidth = 1.3; c.fillRect(X0, ky - 9, 12, 9); c.strokeRect(X0, ky - 9, 12, 9); tx('시어(위 막대)', X0 + 17, ky); c.fillStyle = T.figRed; c.fillRect(X0 + 106, ky - 9, 12, 9); tx('부력(아래 막대)', X0 + 123, ky);
        tx(b === 0 ? '부력 항이 0 이다.' : lim < ZT ? 'L_O 보다 높은 줄: 상사 식의 범위 밖' : '', X0, ky + 18, { s: 11, c: T.figMuted });
      }
      api.onResize(draw); upd();
    },
  });
})();
