/* 천문·천체물리학 4 ⑩·④: 폴리트로프 별. 레인–엠든 해에서 ρ_c = ρ̄·ξ₁³/3ω, P_c = GM²/R⁴ ÷ [4π(n+1)θ'(ξ₁)²],
   T_c = μ m_u P_c/(k_B ρ_c) (이상 기체). 지도의 경계선은 ④ 의 식: 현재 μ 와 μ_e = 1.18 (μ = 0.6 이면 본문의 세 선). */
Sims.register('mj-polytrope-star-builder', {
  title: '별 하나를 세워 본다 — 폴리트로프 별 만들기',
  caption: '네 값을 정하면 레인–엠든 방정식을 풀어 별 하나를 세운다. 지수 n 만 바꾸면 중심의 밀도와 온도 가운데 어느 쪽이 더 크게 달라지는가? 질량만 키우면 P_rad/P_gas 는 몇 제곱으로 커지는가? 반지름만 바꾸면 그 비는 어떻게 되는가? 「이 중심점 남기기」로 자취를 남겨 견주자. ' +
    '단순화: 압력이 밀도만의 함수 P = Kρ^(1+1/n) 인 공이고, 중심 온도는 이상 기체로 구한다. 중심점이 이상 기체의 칸을 벗어나면 그 온도는 믿을 수 없다. 질량과 반지름을 따로 고르므로 실제로는 없는 별도 만들어진다. 지도의 경계선은 지금의 μ 와 전자 하나당 질량 μ_e = 1.18 로 그렸다.',
  init: function (api) {
    var ID = 'mj-polytrope-star-builder', G = 6.674e-11, K = 1.381e-23, MU = 1.661e-27, A = 7.566e-16, MS = 1.99e30, RS = 6.96e8, K1 = 1.00e7, K2 = 1.24e10, ME = 1.18;
    var st = { n: 2.2, lm: 0.5, lr: 0.3, mu: 0.65 }, pins = [], sol = null, soln = -1;
    function r2(v) { return +v.toPrecision(2); }
    function solve(n) {
      if (soln === n) return sol;
      var h = 0.005, x = h, t = 1 - h * h / 6 + n * h * h * h * h / 120, u = -h * h * h / 3, a = [[0, 1]], f = function (x, t, u) { return [u / (x * x), -x * x * Math.pow(Math.max(t, 0), n)]; }, x1, u1;
      while (x < 30) { a.push([x, t]);
        var p = f(x, t, u), q = f(x + h / 2, t + h / 2 * p[0], u + h / 2 * p[1]), r = f(x + h / 2, t + h / 2 * q[0], u + h / 2 * q[1]), s = f(x + h, t + h * r[0], u + h * r[1]);
        var tn = t + h / 6 * (p[0] + 2 * q[0] + 2 * r[0] + s[0]), un = u + h / 6 * (p[1] + 2 * q[1] + 2 * r[1] + s[1]);
        if (tn <= 0) { var z = t / (t - tn); x1 = x + h * z; u1 = u + (un - u) * z; break; } t = tn; u = un; x += h; }
      var w = -u1, d = w / (x1 * x1); a.push([x1, 0]); soln = n; sol = { a: a, x1: x1, conc: x1 * x1 * x1 / (3 * w), pc: 1 / (4 * Math.PI * (n + 1) * d * d) }; return sol;
    }
    function star() {
      var s = solve(st.n), M = r2(Math.pow(10, st.lm)), R = r2(Math.pow(10, st.lr)), m = M * MS, r = R * RS, rb = 3 * m / (4 * Math.PI * r * r * r), rc = s.conc * rb, Pc = s.pc * G * m * m / Math.pow(r, 4), Tc = st.mu * MU * Pc / (K * rc);
      var deg = Math.min(K1 * Math.pow(rc / ME, 5 / 3), K2 * Math.pow(rc / ME, 4 / 3));
      return { s: s, M: M, R: R, conc: s.conc, rc: rc, Pc: Pc, Tc: Tc, prad: A * Math.pow(Tc, 4) / 3 / Pc, pdeg: deg / Pc };
    }
    var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    function sup(e) { return String(e).split('').map(function (c) { return SUP[c]; }).join(''); }
    function sci(v, d) { if (v >= 0.01 && v < 1000) return String(+v.toPrecision(3)); var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (+m.toFixed(d) >= 10) { m /= 10; e++; } return m.toFixed(d) + '×10' + sup(e); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.2 : 0.62; }, label: '별 안의 밀도·온도·압력 분포와, 밀도–온도 지도 위의 중심점.' }), ctx = cv.ctx;
    var oD = api.readout('중심 밀도 ρ_c '), oC = api.readout('ρ_c ÷ 평균 밀도 '), oP = api.readout('중심 압력 P_c '), oT = api.readout('중심 온도 T_c '), oQ = api.readout('P_rad/P_gas '), oV = api.readout('중심을 받치는 것 ');
    function sl(k, lab, a, b, s, f) { api.slider({ id: ID + '-' + k, label: lab, min: a, max: b, step: s, value: st[k], format: f, onInput: function (v) { st[k] = v; draw(); } }); }
    sl('n', '폴리트로프 지수 n', 0, 4, 0.1, function (v) { return v.toFixed(1); });
    sl('lm', '질량 M', -1, 1.78, 0.01, function (v) { return r2(Math.pow(10, v)) + ' M⊙'; });
    sl('lr', '반지름 R', -1, 1.3, 0.01, function (v) { return r2(Math.pow(10, v)) + ' R⊙'; });
    sl('mu', '평균 분자량 μ', 0.5, 1.35, 0.01, function (v) { return v.toFixed(2); });
    var g = api.group();
    api.button('이 중심점 남기기', function () { var s = star(); pins.push([s.Tc, s.rc]); if (pins.length > 12) pins.shift(); draw(); }, { primary: true, parent: g });
    api.button('남긴 점 지우기', function () { pins = []; draw(); }, { parent: g });
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, s = star(), i;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(t, x, y, al, b, sz, col) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(t, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(t, x, y); }
      function ln(p, col, lw, d) { ctx.beginPath(); p.forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      /* 분포 */
      var l = 40, r = small ? w - 14 : w * 0.45, t = 58, b = small ? h * 0.41 : h - 44, X = function (v) { return l + v * (r - l); }, Y = function (v) { return b - v * (b - t); };
      tx('별 안의 분포 (중심의 값 = 1)', (l + r) / 2, 14, 'center', true, 13);
      var cs = [['밀도', T.figBlue, [], st.n], ['온도', T.figRed, [8, 4], 1], ['압력', T.figGreen, [2, 4], st.n + 1]], sw = (r - l) / 3;
      cs.forEach(function (c, j) { ln([[l + j * sw, 38], [l + j * sw + 28, 38]], c[1], 2.8, c[2]); tx(c[0], l + j * sw + 34, 38); });
      for (i = 0; i <= 5; i++) { ln([[X(i / 5), t], [X(i / 5), b]], T.figLine, 0.5); ln([[l, Y(i / 5)], [r, Y(i / 5)]], T.figLine, 0.5); tx((i / 5).toFixed(1), X(i / 5), b + 12, 'center', false, 11); tx((i / 5).toFixed(1), l - 6, Y(i / 5), 'right', false, 11); }
      tx('반지름 r/R', r, b + 29, 'right'); var a = s.s.a, step = Math.max(1, Math.floor(a.length / 160));
      cs.forEach(function (c) { var p = []; for (i = 0; i < a.length; i += step) p.push([X(a[i][0] / s.s.x1), Y(Math.pow(Math.max(a[i][1], 0), c[3]))]); p.push([X(1), Y(c[3] === 0 ? 1 : 0)]); if (c[3] === 0) p.push([X(1), Y(0)]); ln(p, c[1], 2.8, c[2]); });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(l, t, r - l, b - t);
      /* ρ–T 지도 */
      var L = small ? 44 : w * 0.45 + 62, R = w - 14, B0 = h - 44, T0 = small ? h * 0.41 + 98 : 58, lg = Math.log10;
      var PX = function (v) { return L + (lg(v) - 5) / 4 * (R - L); }, PY = function (v) { return B0 - (lg(v) + 3) / 14 * (B0 - T0); };
      tx('중심은 지도의 어디에 있는가', (L + R) / 2, T0 - 44, 'center', true, 13); tx('밀도 ρ (kg/m³)', L - 36, T0 - 15, 'left', false, 12);
      for (i = 5; i <= 9; i++) { ln([[PX(Math.pow(10, i)), T0], [PX(Math.pow(10, i)), B0]], T.figLine, 0.5); tx('10' + sup(i), PX(Math.pow(10, i)), B0 + 12, i === 9 ? 'right' : 'center', false, 11); }
      for (i = -3; i <= 11; i += 2) { ln([[L, PY(Math.pow(10, i))], [R, PY(Math.pow(10, i))]], T.figLine, 0.5); tx('10' + sup(i), L - 5, PY(Math.pow(10, i)), 'right', false, 11); }
      tx('온도 T (K)', R, B0 + 29, 'right');
      var mm = st.mu * MU, rad = function (q) { return A * mm / (3 * K) * q * q * q; }, dg = function (q) { var v = Math.pow(K * q / (mm * K1), 1.5) * Math.pow(ME, 2.5), c = ME * Math.pow(K2 / K1, 3); return v <= c ? v : Math.pow(K * q / (mm * K2), 3) * Math.pow(ME, 4); }, p1 = [], p2 = [], RC = ME * Math.pow(K2 / K1, 3);
      ctx.save(); ctx.beginPath(); ctx.rect(L, T0, R - L, B0 - T0); ctx.clip();
      for (i = 0; i <= 80; i++) { var q = Math.pow(10, 5 + i / 20); p1.push([PX(q), PY(rad(q))]); p2.push([PX(q), PY(dg(q))]); }
      ln(p1, T.figAmber, 2.4); ln(p2, T.figBlue, 2.4); var qx = 1e5; while (dg(qx) < RC && qx < 1e9) qx *= 1.02; ln([[L, PY(RC)], [PX(Math.min(qx, 1e9)), PY(RC)]], T.figViolet, 2.2, [7, 4]); ctx.restore();
      tx('복사압', PX(1.5e8), PY(3), 'center', true, 14); tx('이상 기체', PX(1.1e6), PY(30), 'center', true, 14); tx('비상대론 축퇴', PX(small ? 9e5 : 7e5), PY(2e7), 'center', true, 13); tx('극상대론 축퇴', PX(6e6), PY(1.6e10), 'center', true, 13);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, T0, R - L, B0 - T0);
      function mark(q, now) {
        var x = PX(q[0]), y = PY(q[1]), cx = Math.max(L + 7, Math.min(R - 7, x)), cy = Math.max(T0 + 7, Math.min(B0 - 7, y)), out = x < L || x > R || y < T0 || y > B0;
        ctx.beginPath(); ctx.arc(cx, cy, now ? 6.5 : 4.5, 0, 7); ctx.fillStyle = now ? T.figRed : T.figPanel; ctx.fill(); ctx.strokeStyle = now ? T.figInk : T.figRed; ctx.lineWidth = 2; ctx.stroke();
        if (now) { var left = cx > L + (R - L) * 0.62; tx(out ? '중심(지도 밖)' : '중심', cx + (left ? -12 : 12), cy, left ? 'right' : 'left', true, 13); }
      }
      pins.forEach(function (q) { mark(q, false); }); mark([s.Tc, s.rc], true);
      oD.set(sci(s.rc, 1) + ' kg/m³'); oC.set(s.conc.toPrecision(3).replace(/\.0+$/, '') + '배'); oP.set(sci(s.Pc, 2) + ' Pa'); oT.set(sci(s.Tc, 2) + ' K'); oQ.set(sci(s.prad, 1));
      oV.set(s.pdeg > 1 && s.pdeg >= s.prad ? '축퇴압이 더 크다 — 구한 온도는 맞지 않는다' : s.prad > 1 ? '복사압이 더 크다 — 구한 온도는 맞지 않는다' : '이상 기체');
    }
    api.onResize(draw); draw();
  },
});
