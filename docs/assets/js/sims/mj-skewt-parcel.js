/* 대기과학 3 ⑨·⑫: 스큐 T–로그 p 위의 공기 덩어리. 온위 보존(지수 0.286) → 상승 응결 고도 → ⑦의 식을 d ln p 로 적분(의사 단열, L_v 상수, 마그누스 꼴).
   CAPE = R_d ∫(T_par − T_env) d ln p, CIN 은 양수. 가로 자리 x = T + a ln(1000/p). */
Sims.register('mj-skewt-parcel', {
  title: '스큐 T 위의 공기 덩어리',
  caption: '지표의 이슬점을 1 ℃ 씩 낮추며 CAPE 와 CIN 이 얼마나 크게 바뀌는지 보자. 그다음 500 hPa 부근의 환경 기온을 낮추어 상층의 찬 공기가 하는 일을 보자. 눕힘 정도 a 를 0 으로 내리면 에마그램이 된다. 그림의 모양은 달라져도 두 선 사이의 넓이는 그대로이다. ' +
    '단순화: 환경은 예제 13 의 가상 탐측(1000~200 hPa)을 로그 기압으로 이은 것이고, CAPE 와 CIN 은 잘게 나누어 더하므로 예제의 사다리꼴 값과 조금 다르다. 덩어리는 둘레와 섞이지 않으며 응결한 물은 바로 떨어진다. 증발 잠열은 상수로 두고 얼음·가온도·물의 무게는 셈하지 않는다. 지표만 데우거나 식혀도 그 위의 환경은 그대로 둔다. 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-skewt-parcel', Rd = 287, Rv = 461, cp = 1004, Lv = 2.5e6, K = 0.286, K0 = 273.15;
    var EP = [1000, 950, 890, 850, 800, 700, 600, 500, 400, 300, 250, 200], ET = [30, 25.6, 21, 19, 16.4, 9.1, 1.3, -7.6, -18, -31.9, -40, -50.5];
    var st = { T: 30, Td: 22, d: 0, a: 40 }, LN = Math.log, N = 800, YM = LN(5);
    function es(t) { return 6.112 * Math.exp(17.67 * t / (t + 243.5)); }
    function rs(t, p) { return 0.622 * es(t) / (p - es(t)); }
    function dry(th, p) { return th * Math.pow(p / 1000, K) - K0; }
    function slope(t, l) { var T = t + K0, r = rs(t, Math.exp(l)); return Rd * T / cp * (1 + Lv * r / (Rd * T)) / (1 + Lv * Lv * r / (cp * Rv * T * T)); }
    function step(t, l, h) { var a = slope(t, l), b = slope(t + h / 2 * a, l + h / 2), c = slope(t + h / 2 * b, l + h / 2), d = slope(t + h * c, l + h); return t + h * (a + 2 * b + 2 * c + d) / 6; }
    function moist(t, p0, p1) { var n = Math.max(4, Math.ceil(Math.abs(LN(p1 / p0)) * 60)), h = LN(p1 / p0) / n, l = LN(p0); for (var i = 0; i < n; i++) { t = step(t, l, h); l += h; } return t; }
    function env(p) { var i = 0; while (i < EP.length - 2 && p < EP[i + 1]) i++; var t = ET[i] + (ET[i + 1] - ET[i]) * LN(EP[i] / p) / LN(EP[i] / EP[i + 1]);
      var w = p < 700 && p > 300 ? (p >= 500 ? LN(700 / p) / LN(700 / 500) : LN(p / 300) / LN(500 / 300)) : 0; return t + st.d * w; }
    function solve() {
      var Td = Math.min(st.Td, st.T), r = rs(Td, 1000), th = st.T + K0, a = 300, b = 1000, i, m;
      for (i = 0; i < 60; i++) { m = (a + b) / 2; if (rs(dry(th, m), m) > r) b = m; else a = m; }
      var q = { pL: b, tL: dry(th, b), p: [], P: [], E: [], D: [], r: r, th: th }, pc = b, tc = q.tL;
      for (i = 0; i <= N; i++) { var p = 1000 * Math.exp(-YM * i / N), t; if (p >= b) t = dry(th, p); else { t = moist(tc, pc, p); tc = t; pc = p; } q.p.push(p); q.P.push(t); q.E.push(env(p)); q.D.push(t - q.E[i]); }
      /* 자유 대류 고도: 상승 응결 고도와 그 위에서 덩어리가 둘레보다 따뜻해지는 첫 자리. 평형 고도: 마지막으로 다시 같아지는 자리 */
      var i0 = -1, i1 = -1, dl = YM / N, cape = 0, cin = 0;
      for (i = 0; i <= N; i++) if (q.p[i] <= b && q.D[i] > 0.02) { i0 = i; break; }
      if (i0 >= 0) { for (i = N; i > i0; i--) if (q.D[i] > 0) { i1 = i; break; }
        while (i0 > 0 && q.D[i0 - 1] > 0) i0--; /* 아래로 이어진 따뜻한 구간의 바닥 */
        for (i = 0; i < N; i++) { var d = (q.D[i] + q.D[i + 1]) / 2 * dl * Rd; if (i >= i0 && i <= i1) { if (d > 0) cape += d; else if (q.D[i] < 0 && q.D[i + 1] < 0) q.gap = true; } else if (i < i0 && d < 0) cin -= d; }
        function cross(j) { var d0 = q.D[j], d1 = q.D[j + 1]; return q.p[j] * Math.exp(-dl * d0 / (d0 - d1)); }
        q.lfc = i0 === 0 ? 1000 : cross(i0 - 1); q.top = i1 >= N; q.el = q.top ? 200 : cross(i1); }
      q.i0 = i0; q.i1 = i1; q.cape = cape; q.cin = cin; q.ok = i0 >= 0 && cape >= 1; return q;
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.86; }, label: '스큐 T–로그 p 선도. 세로축은 기압으로 위로 갈수록 작고, 환경의 기온선과 공기 덩어리의 길, 둘 사이의 넓이 CAPE 와 CIN 을 보인다.' }), ctx = cv.ctx;
    var rL = api.readout('상승 응결 고도 '), rF = api.readout('자유 대류 고도 '), rE = api.readout('평형 고도 '), rC = api.readout('CAPE '), rI = api.readout('CIN '), rW = api.readout('√(2 CAPE) '), rA = api.readout('그림에서 잰 CAPE 넓이 × R_d ');
    function f1(v) { return v.toFixed(1).replace('-', '−') + ' ℃'; }
    api.slider({ id: ID + '-t', label: '지표 기온', min: 26, max: 34, step: 0.5, value: st.T, format: f1, onInput: function (v) { st.T = v; draw(); } });
    api.slider({ id: ID + '-td', label: '지표 이슬점', min: 14, max: 25, step: 0.5, value: st.Td, format: f1, onInput: function (v) { st.Td = v; draw(); } });
    api.slider({ id: ID + '-d', label: '500 hPa 부근 환경 기온의 변화', min: -3, max: 3, step: 0.5, value: st.d, format: function (v) { return (v > 0 ? '+' : '') + f1(v); }, onInput: function (v) { st.d = v; draw(); } });
    api.slider({ id: ID + '-a', label: '등온선을 눕히는 정도 a', min: 0, max: 40, step: 5, value: st.a, format: function (v) { return v + ' ℃' + (v === 0 ? ' (에마그램)' : v === 40 ? ' (스큐 T)' : ''); }, onInput: function (v) { st.a = v; draw(); } });
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, q = solve(), a = st.a, i;
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      var L = small ? 38 : 54, T = 26, W = w - L - 10, H = h - T - (small ? 62 : 60), span = small ? 86 : 98, xa = a === 0 ? -56 : -56 + 30 * a / 40, sx = W / span;
      if (small) xa = -51.5 + 29.5 * a / 40; /* 눕힘 0 에서도 지표 34 ℃ 가 들어오게 */
      function X(T0, p) { return L + (T0 + a * LN(1000 / p) - xa) * sx; } function Y(p) { return T + H - H * LN(1000 / p) / YM; }
      function tx(s, x, y, c, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function ln(pts, c, lw, d) { ctx.beginPath(); pts.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function curve(fn, c, lw, d, p1) { var s = []; for (var j = 0; j <= 50; j++) { var p = 1000 * Math.pow((p1 || 200) / 1000, j / 50); s.push([X(fn(p), p), Y(p)]); } ln(s, c, lw, d); }
      ctx.fillStyle = t.figPanel; ctx.fillRect(0, 0, w, h); ctx.save(); ctx.beginPath(); ctx.rect(L, T, W, H); ctx.clip();
      [900, 800, 700, 600, 500, 400, 300].forEach(function (p) { ln([[L, Y(p)], [L + W, Y(p)]], t.figLine, 0.6); });
      for (i = -130; i <= 90; i += 10) ln([[X(i, 1000), Y(1000)], [X(i, 200), Y(200)]], t.figMuted, 0.7, [2, 3]);
      [280, 300, 320, 340].forEach(function (th) { curve(function (p) { return dry(th, p); }, t.figAmber, 0.8, [8, 4]); });
      [16, 20, 24, 28].forEach(function (tw) { var c = tw, pp = 1000; curve(function (p) { c = moist(c, pp, p); pp = p; return c; }, t.figBlue, 0.8); });
      /* 넓이 */
      function area(i0, i1, test) { ctx.beginPath(); var j, run = []; function flush() { if (run.length > 1) { run.forEach(function (k, n) { var x = X(q.P[k], q.p[k]), y = Y(q.p[k]); if (n) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); for (var n = run.length - 1; n >= 0; n--) ctx.lineTo(X(q.E[run[n]], q.p[run[n]]), Y(q.p[run[n]])); ctx.closePath(); } run = []; }
        for (j = i0; j <= i1; j++) { if (test(q.D[j])) run.push(j); else flush(); } flush(); }
      function hatch(c, dir) { ctx.save(); ctx.clip(); ctx.strokeStyle = c; ctx.lineWidth = 1.6; ctx.beginPath(); for (var k = -H; k < W + H; k += 7) { if (dir) { ctx.moveTo(L + k, T); ctx.lineTo(L + k + H, T + H); } } if (!dir) for (k = 0; k < H; k += 6) { ctx.moveTo(L, T + k); ctx.lineTo(L + W, T + k); } ctx.stroke(); ctx.restore(); }
      if (q.ok) {
        area(q.i0, q.i1, function (d) { return d > 0; }); ctx.fillStyle = t.figSoftRed; ctx.fill(); hatch(t.figRed, 0);
        area(0, q.i0, function (d) { return d < 0; }); hatch(t.figBlue, 1);
      }
      var A = [], B = []; for (i = 0; i <= N; i += 4) { A.push([X(q.P[i], q.p[i]), Y(q.p[i])]); B.push([X(q.E[i], q.p[i]), Y(q.p[i])]); }
      ln(B, t.figInk, 2.6); ln(A, t.figRed, 2.8, [12, 4, 2, 4]);
      curve(function (p) { var e = q.r * p / (0.622 + q.r), x = LN(e / 6.112); return 243.5 * x / (17.67 - x); }, t.figGreen, 2, [2, 4], q.pL);
      ctx.restore();
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, T, W, H);
      [1000, 900, 800, 700, 600, 500, 400, 300, 200].forEach(function (p) { tx(String(p), L - 6, Y(p), t.figInk, 'right', false, 11); });
      tx('기압 (hPa, 로그 눈금 — 위로 갈수록 작다)', 6, 11, t.figInk, 'left', false, small ? 11 : 12);
      for (i = -50; i <= 70; i += 10) { var bx = X(i, 1000); if (bx > L + 6 && bx < L + W - 6) tx(String(i).replace('-', '−'), bx, T + H + 11, t.figInk, 'center', false, 11); }
      tx(a === 0 ? '기온 (℃) — 등온선이 곧추선다' : small ? '1000 hPa 의 기온 (℃), 등온선은 오른쪽 위로' : '1000 hPa 에서의 기온 (℃) — 등온선(가는 점선)은 오른쪽 위로 기운다', L + W / 2, T + H + 27, t.figInk, 'center', false, small ? 11 : 12);
      /* 높이 표시: 가까우면 이름표를 벌린다 */
      var lab = [[q.pL, small ? '응결 고도' : '상승 응결 고도']]; if (q.ok) { lab.push([q.lfc, small ? '자유 대류' : '자유 대류 고도']); lab.push([q.el, q.top ? (small ? '200 hPa 위' : '200 hPa 에서도 따뜻함') : small ? '평형' : '평형 고도']); }
      lab.sort(function (u, v) { return v[0] - u[0]; }); var xr = L + W - 6, ly = null; lab.forEach(function (o) { var y = Y(o[0]), y2 = Math.min(Math.max(y, T + 10), T + H - 10); if (ly !== null && ly - y2 < 17) y2 = ly - 17; ly = y2; var xp = X(q.P[Math.min(N, Math.round(LN(1000 / o[0]) / YM * N))], o[0]); ctx.font = 'bold 12px ' + t.fontBody; var tw = ctx.measureText(o[1]).width; if (xp + 30 > xr - tw) { ln([[xp - 4, y], [L + tw + 24, y], [L + tw + 11, y2]], t.figInk, 1.2, [5, 3]); tx(o[1], L + 6, y2, t.figInk, 'left', true, 12); } else { ln([[xp + 4, y], [xr - tw - 20, y], [xr - tw - 5, y2]], t.figInk, 1.2, [5, 3]); tx(o[1], xr, y2, t.figInk, 'right', true, 12); } });
      var ky = T + H + (small ? 46 : 46), kx = L - (small ? 30 : 0), its = [['환경의 기온', t.figInk, []], ['덩어리의 길', t.figRed, [12, 4, 2, 4]], [small ? '이슬점 길' : '덩어리의 이슬점(등혼합비선)', t.figGreen, [2, 4]]];
      its.forEach(function (o) { ln([[kx, ky], [kx + 26, ky]], o[1], 2.6, o[2]); tx(o[0], kx + 31, ky, t.figInk, 'left', false, 11); ctx.font = '11px ' + t.fontBody; kx += 31 + ctx.measureText(o[0]).width + (small ? 12 : 26); });
      if (q.ok) { var im = q.i0, mx = 0; for (i = q.i0; i <= q.i1; i++) if (q.D[i] > mx) { mx = q.D[i]; im = i; } var yc = Y(q.p[im]), xe = X((q.P[im] + q.E[im]) / 2, q.p[im]); if (q.cape > 60) { ln([[xe, yc], [xe - (small ? 58 : 90), yc + 22]], t.figInk, 1.2); tx('CAPE', xe - (small ? 60 : 92), yc + 26, t.figRed, 'right', true, 13); }
        var ic = -1, mn = 0; for (i = 0; i < q.i0; i++) if (q.D[i] < mn) { mn = q.D[i]; ic = i; } if (ic >= 0 && q.cin >= 1) { var xc = X((q.P[ic] + q.E[ic]) / 2, q.p[ic]), y3 = Math.min(Y(q.p[ic]) + 6, T + H - 12); ln([[xc, Y(q.p[ic])], [xc - (small ? 42 : 70), y3]], t.figInk, 1.2); tx('CIN', xc - (small ? 44 : 72), y3, t.figBlue, 'right', true, 13); } }
      else tx('자유 대류 고도 없음', L + W - 12, T + 20, t.figInk, 'right', true, 15);
      /* 화면 좌표의 다각형 넓이(신발끈)를 되돌려 J/kg 으로 */
      var S = 0; if (q.ok) { var pg = []; for (i = q.i0; i <= q.i1; i++) if (q.D[i] > 0) pg.push([X(q.P[i], q.p[i]), Y(q.p[i])]); for (i = q.i1; i >= q.i0; i--) if (q.D[i] > 0) pg.push([X(q.E[i], q.p[i]), Y(q.p[i])]); for (i = 0; i < pg.length; i++) { var u = pg[i], v = pg[(i + 1) % pg.length]; S += u[0] * v[1] - v[0] * u[1]; } S = Math.abs(S) / 2 / sx / (H / YM) * Rd; }
      function r10(v) { return v < 100 ? v.toFixed(0) : (Math.round(v / 10) * 10).toLocaleString('ko-KR'); }
      rL.set(q.pL.toFixed(0) + ' hPa, ' + f1(q.tL)); rF.set(q.ok ? q.lfc > 999 ? '지표부터 따뜻하다' : q.lfc.toFixed(0) + ' hPa' : '없음'); rE.set(q.ok ? (q.top ? '200 hPa 보다 위(자료의 끝)' : q.el.toFixed(0) + ' hPa') : '없음');
      rC.set(q.ok ? r10(q.cape) + ' J/kg' + (q.top ? ' (200 hPa 까지)' : '') + (q.gap ? ' (따뜻한 구간만 더함 — 사이에 둘레보다 찬 구간이 있다)' : '') : '0 — 응결한 뒤 둘레보다 따뜻해지는 구간이 없다'); rI.set(q.ok ? q.cin.toFixed(0) + ' J/kg' : '정해지지 않음(자유 대류 고도가 없다)'); rW.set(q.ok ? Math.sqrt(2 * q.cape).toFixed(0) + ' m/s (넘기 어려운 천장)' : '—'); rA.set(q.ok ? r10(S) + ' J/kg (a = ' + a + ')' : '—');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
