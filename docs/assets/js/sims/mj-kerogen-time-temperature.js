/* 지구화학 8 성숙의 시간–온도 맞바꿈(⑥): TR = Σ p_i [1 − exp(−∫ A e^{−E_i/RT} dt)], A = 10¹⁴ /s 고정.
   온도는 20 ℃ 에서 일정한 빠르기로 오르고, 고른 온도에서 멈추어 머문 뒤 끝난다. */
Sims.register('mj-kerogen-time-temperature', {
  title: '성숙의 시간–온도 맞바꿈',
  caption: '가열 속도를 열 배 바꾸어도 전환율 곡선은 십몇 ℃ 만 옮겨 간다. 이번에는 멈출 온도를 몇 ℃ 만 바꾸고 머무는 동안의 변화를 견주어 보자. 에너지의 폭을 넓히면 곡선이 누워 생성 구간이 넓어진다. 「10 ℃ 에 두 배」 규칙을 겹치면(130 ℃ 에서 속도를 같게 맞추었다) 낮은 온도의 구실을 얼마나 부풀리는지 보인다. ' +
    '단순화: 나란히 가는 1차 반응만 있고 A 는 10¹⁴ /s 로 모두 같다. 온도는 20 ℃ 에서 일정한 빠르기로 오르며, 식거나 다시 묻히는 일과 압력, 생긴 것이 더 깨지는 일은 넣지 않았다. 폭은 종 모양 분포의 표준 편차이다.',
  init: function (api) {
    var ID = 'mj-kerogen-time-temperature', R = 8.314, A = 1e14, YR = 3.156e7, T0 = 20, HV = [0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20]; // 가열 속도의 칸(본문의 2·5·10 ℃ 를 정확히 고를 수 있게)
    var st = { h: 4, E: 215, sd: 5, stop: 135, hold: 0, three: false, rule: false };
    /* 에너지의 분포 → [[E, 몫], …] */
    function dist() {
      if (st.three) return [[210, 0.2], [220, 0.5], [230, 0.3]];
      if (st.sd < 0.05) return [[st.E, 1]];
      var a = [], s = 0, i, n = 30; for (i = -n; i <= n; i++) { var z = 3 * i / n, p = Math.exp(-z * z / 2); a.push([st.E + z * st.sd, p]); s += p; }
      a.forEach(function (q) { q[1] /= s; }); return a;
    }
    function kY(E, Tc) { return A * Math.exp(-E * 1000 / (R * (Tc + 273.15))) * YR * 1e6; } // /백만 년
    function center() { return st.three ? 220 : st.E; }
    function k2(Tc) { return kY(center(), 130) * Math.pow(2, (Tc - 130) / 10); }
    /* 데우는 동안의 곡선: 0.25 ℃ 칸(심프슨). I[j] = ∫k dt */
    var dT = 0.25, N = 1120; // 20 → 300 ℃
    function integ(k) { var I = new Float64Array(N + 1), f = k(T0), i; for (i = 1; i <= N; i++) { var a = T0 + (i - 1) * dT, m = k(a + dT / 2), g = k(a + dT); I[i] = I[i - 1] + (f + 4 * m + g) * dT / 6 / st.h; f = g; } return I; }
    function calc() {
      var d = dist(), Is = d.map(function (q) { return integ(function (T) { return kY(q[0], T); }); }), tr = new Float64Array(N + 1), i, j;
      for (i = 0; i <= N; i++) { var s = 0; for (j = 0; j < d.length; j++) s += d[j][1] * (1 - Math.exp(-Is[j][i])); tr[i] = s; }
      /* 생성이 가장 빠른 온도: Σ p k e^{−I} 의 꼭대기(포물선으로 다듬는다) */
      function rate(i) { var s = 0; for (var j = 0; j < d.length; j++) s += d[j][1] * kY(d[j][0], T0 + i * dT) * Math.exp(-Is[j][i]); return s; }
      var b = 1, rb = 0; for (i = 1; i < N; i++) { var r = rate(i); if (r > rb) { rb = r; b = i; } }
      var y0 = rate(b - 1), y2 = rate(b + 1), Tp = T0 + (b + 0.5 * (y0 - y2) / (y0 - 2 * rb + y2)) * dT;
      function at(v) { for (var i = 1; i <= N; i++) if (tr[i] >= v) return T0 + (i - 1 + (v - tr[i - 1]) / (tr[i] - tr[i - 1])) * dT; return NaN; }
      var is = (st.stop - T0) / dT; is = Math.round(is);
      function held(t) { var s = 0; for (var j = 0; j < d.length; j++) s += d[j][1] * (1 - Math.exp(-Is[j][is] - kY(d[j][0], st.stop) * t)); return s; }
      var I2 = integ(k2);
      return { tr: tr, Tp: Tp, t10: at(0.1), t90: at(0.9), a: tr[is], held: held, z: held(st.hold), is: is, r2: function (i) { return 1 - Math.exp(-I2[i]); }, r2h: function (t) { return 1 - Math.exp(-I2[is] - k2(st.stop) * t); } };
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.95 : 0.6; }, label: '왼쪽은 시간에 따른 온도의 경로, 오른쪽은 온도에 따른 전환율 곡선. 멈춘 동안의 전환율은 멈춘 온도에서 위로 오르는 화살표로 나타난다.' });
    var ctx = cv.ctx;
    var r1 = api.readout('생성이 가장 빠른 온도(계속 데울 때) '), r2 = api.readout('10~90 % 의 온도와 폭 '), r3 = api.readout('멈출 온도에 닿았을 때 TR '), r4 = api.readout('머문 뒤 TR '), r5 = api.readout('두 배 규칙이면 ');
    api.slider({ id: ID + '-h', label: '가열 속도(100만 년에)', min: 0, max: HV.length - 1, step: 1, value: HV.indexOf(st.h), format: function (v) { return hv(v).toFixed(hv(v) < 10 ? 1 : 0) + ' ℃'; }, onInput: function (v) { st.h = hv(v); draw(); } });
    function hv(v) { return HV[+v]; }
    api.slider({ id: ID + '-e', label: '활성화 에너지의 가운데 값', min: 200, max: 240, step: 1, value: st.E, format: function (v) { return v + ' kJ/mol'; }, onInput: function (v) { st.E = v; three(false); } });
    api.slider({ id: ID + '-w', label: '활성화 에너지의 폭', min: 0, max: 15, step: 0.5, value: st.sd, format: function (v) { return (+v === 0 ? '0 (한 가지)' : v + ' kJ/mol'); }, onInput: function (v) { st.sd = +v; three(false); } });
    api.slider({ id: ID + '-t', label: '멈출 온도', min: 80, max: 180, step: 1, value: st.stop, format: function (v) { return v + ' ℃'; }, onInput: function (v) { st.stop = v; draw(); } });
    api.slider({ id: ID + '-s', label: '멈춤 — 머무는 시간', min: 0, max: 50, step: 1, value: st.hold, format: function (v) { return +v === 0 ? '없음' : (v * 100).toLocaleString('ko-KR') + '만 년'; }, onInput: function (v) { st.hold = +v; draw(); } });
    var g = api.group(), b1 = api.button('「10 ℃ 에 두 배」 겹치기', function () { st.rule = !st.rule; b1.setAttribute('aria-pressed', String(st.rule)); draw(); }, { parent: g, toggle: true });
    var b2 = api.button('본문의 세 에너지(210·220·230)', function () { three(!st.three); }, { parent: g, toggle: true });
    function three(v) { st.three = v; b2.setAttribute('aria-pressed', String(v)); draw(); }
    function f2(x) { return x < 0.005 ? '0.01 아래' : x > 0.995 ? '0.99 넘음' : x.toFixed(2); }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, c = calc(), i;
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      function tx(q, x, y, col, a, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = a || 'left'; ctx.lineJoin = 'round'; ctx.strokeStyle = t.figPanel; ctx.lineWidth = 4; ctx.strokeText(q, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(q, x, y); }
      function ln(a, col, lw, dash) { if (a.length < 2) return; ctx.beginPath(); a.forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(dash || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function dot(x, y, r, f) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.5; ctx.stroke(); }
      var pW = small ? w - 66 : w / 2 - 76, pH = small ? h / 2 - 78 : h - 84, B = { L: 52, T: 30 }, C = { L: small ? 52 : w / 2 + 58, T: small ? h / 2 + 30 : 30 };
      function box(b, xs, xf, ys, yf, yl, xl, tt) { ctx.fillStyle = t.figPanel; ctx.fillRect(b.L, b.T, pW, pH); xs.forEach(function (v) { ln([[xf(v), b.T], [xf(v), b.T + pH]], t.figLine, 0.6); tx(String(v), xf(v), b.T + pH + 11, t.figInk, 'center', false, 11); }); ys.forEach(function (v) { ln([[b.L, yf(v)], [b.L + pW, yf(v)]], t.figLine, 0.6); tx(yl(v), b.L - 6, yf(v), t.figInk, 'right', false, 11); }); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(b.L, b.T, pW, pH); tx(xl, b.L + pW / 2, b.T + pH + 30, t.figInk, 'center'); tx(tt, b.L - 40, b.T - 15, t.figInk, 'left', true, 13); }
      /* 왼쪽: 온도–시간 경로 */
      var th = (st.stop - T0) / st.h, end = th + st.hold, raw = end / 5, p10 = Math.pow(10, Math.floor(Math.log10(raw))), stp = [1, 2, 5, 10].map(function (q) { return q * p10; }).filter(function (q) { return q >= raw * 0.8; })[0], xm = Math.max(end * 1.06, stp), xs = [];
      for (i = 0; i * stp <= xm + 1e-9; i++) xs.push(+(i * stp).toFixed(6));
      var bx = function (v) { return B.L + pW * v / xm; }, by = function (T) { return B.T + pH * (200 - T) / 200; };
      box(B, xs, bx, [0, 50, 100, 150, 200], by, String, '시간 (백만 년)', '온도 (℃) — 묻힌 경로');
      ln([[bx(0), by(T0)], [bx(th), by(st.stop)], [bx(end), by(st.stop)]], t.figRed, 3);
      /* 경로 위의 TR 0.1, 0.5, 0.9 */
      [0.1, 0.5, 0.9].forEach(function (v) {
        var x, y; if (c.a >= v) { for (i = 1; i <= c.is; i++) if (c.tr[i] >= v) break; var T = T0 + (i - 1 + (v - c.tr[i - 1]) / (c.tr[i] - c.tr[i - 1])) * dT; x = (T - T0) / st.h; y = T; }
        else if (c.z >= v) { var a = 0, b = st.hold; for (i = 0; i < 40; i++) { var m = (a + b) / 2; if (c.held(m) < v) a = m; else b = m; } x = th + b; y = st.stop; } else return;
        dot(bx(x), by(y), 4.5, t.figPaper); var fl = y < st.stop - 0.01; var lf = fl && bx(x) + 55 > B.L + pW; tx('TR ' + v, bx(x) + (lf ? -9 : fl ? 9 : 0), by(y) + (lf ? -9 : fl ? 9 : -14), t.figInk, lf ? 'right' : fl ? 'left' : 'center', false, 11);
      });
      dot(bx(end), by(st.stop), 5, t.figRed);
      /* 오른쪽: 전환율 */
      var X0 = 60, X1 = 200, cx = function (T) { return C.L + pW * (T - X0) / (X1 - X0); }, cy = function (v) { return C.T + pH * (1.04 - v) / 1.08; };
      box(C, [60, 80, 100, 120, 140, 160, 180, 200], cx, [0, 0.2, 0.4, 0.6, 0.8, 1], cy, function (v) { return v.toFixed(1); }, '온도 (℃)', '전환율 TR');
      ctx.save(); ctx.beginPath(); ctx.rect(C.L, C.T, pW, pH); ctx.clip();
      if (isFinite(c.t90)) { ctx.fillStyle = t.figSoftAmber; ctx.globalAlpha = 0.7; ctx.fillRect(cx(c.t10), C.T, cx(c.t90) - cx(c.t10), pH); ctx.globalAlpha = 1; }
      var a1 = [], a2 = [], ar = []; for (i = 0; i <= N; i++) { var T = T0 + i * dT; if (T < X0 || T > X1) continue; var p = [cx(T), cy(c.tr[i])]; if (i <= c.is) a1.push(p); if (i >= c.is) a2.push(p); if (st.rule) ar.push([cx(T), cy(c.r2(i))]); }
      ln([[cx(c.Tp), C.T], [cx(c.Tp), C.T + pH]], t.figMuted, 1.3, [2, 4]);
      if (st.rule) ln(ar, t.figViolet, 2.2, [8, 5]);
      ln(a2, t.figBlue, 1.5, [3, 3]); ln(a1, t.figBlue, 3);
      if (st.hold > 0) { var xx = cx(st.stop), ya = cy(c.a), yb = cy(c.z); ln([[xx, ya], [xx, yb]], t.figRed, 3); if (st.rule) { var yr = cy(c.r2h(st.hold)); ln([[xx + 5, cy(c.r2(c.is))], [xx + 5, yr]], t.figViolet, 2, [4, 3]); dot(xx + 5, yr, 4, t.figViolet); } dot(xx, yb, 5, t.figRed); }
      dot(cx(st.stop), cy(c.a), 5, t.figPaper); ctx.restore();
      if (isFinite(c.t90)) tx('10~90 %', Math.max(C.L + 26, Math.min(C.L + pW - 26, (cx(c.t10) + cx(c.t90)) / 2)), C.T + pH - 12, t.figInk, 'center', false, 11);
      if (st.rule) tx('파선: 두 배 규칙', C.L + 8, C.T + 28, t.figViolet, 'left', true, 12);
      tx('실선: 이 식', C.L + 8, C.T + 12, t.figBlue, 'left', true, 12);
      r1.set(c.Tp.toFixed(0) + ' ℃'); r2.set(c.t10.toFixed(0) + '~' + c.t90.toFixed(0) + ' ℃, 폭 ' + (Math.round(c.t90) - Math.round(c.t10)) + ' ℃'); r3.set(f2(c.a)); r4.set(st.hold > 0 ? f2(c.z) : '머물지 않음'); r5.set(st.rule ? f2(c.r2(c.is)) + (st.hold > 0 ? ' → ' + f2(c.r2h(st.hold)) : '') : '겹치지 않음');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
