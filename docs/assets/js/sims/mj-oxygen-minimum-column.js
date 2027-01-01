/* 해양학 8 ⑦: 생물 펌프와 산소 최소층(한 기둥). F = F100 (d/100)^-b, R_O = (138/106) b F100/100 (d/100)^-(b+1) / 1025 × 10^6, AOU = R_O × 나이, 산소 = 포화 − AOU.
   나이·출발 수온은 예제 8 의 여섯 깊이를 깊이의 로그에 대해 직선으로 잇는다. 포화 농도는 가르시아–고든(1992), 염분 35 */
Sims.register('mj-oxygen-minimum-column', {
  title: '생물 펌프와 산소 최소층 — 바다 한 기둥',
  caption: '나이 배율을 올려 환기를 늦추고, 되돌린 뒤 출발 수온만 올려 보자. 어느 쪽이 산소를 더 크게 흔드는가? 재광물화 지수를 줄이면 얕은 곳과 깊은 곳의 산소가 반대로 움직인다. ' +
    '점은 예제 8 의 여섯 깊이이고, 그 사이는 나이와 출발 수온을 깊이의 로그에 대해 직선으로 이었다. 그래서 가장 적은 깊이가 표의 깊이 사이에 놓일 수 있다. ' +
    '단순화: 물은 포화된 채 떠나 같은 깊이로만 흘러왔고 옆 섞임은 없다. 생산이나 수온을 바꾸어도 나이는 저절로 변하지 않는다. 산소가 바닥난 뒤의 탈질은 넣지 않았다.',
  init: function (api) {
    var ID = 'mj-oxygen-minimum-column', D0 = { F: 4, b: 0.86, m: 1, dT: 0 }, st = { F: 4, b: 0.86, m: 1, dT: 0 };
    var DD = [200, 300, 500, 800, 1000, 2000], AG = [8, 35, 90, 200, 280, 600], TT = [15, 12, 8, 5, 4, 2], L = Math.log;
    function ip(d, Y) { var i = 0; while (i < 4 && d > DD[i + 1]) i++; return Y[i] + (Y[i + 1] - Y[i]) * L(d / DD[i]) / L(DD[i + 1] / DD[i]); }
    function sat(t) {
      var x = L((298.15 - t) / (273.15 + t)), S = 35;
      return Math.exp(5.80871 + x * (3.20291 + x * (4.17887 + x * (5.10006 + x * (-0.0986643 + x * 3.80369)))) - S * (0.00701577 + x * (0.00770028 + x * (0.0113864 + x * 0.00951519))) - 2.75915e-7 * S * S);
    }
    function flux(d, q) { return q.F * Math.pow(d / 100, -q.b); }
    function rate(d, q) { return 138 / 106 * q.b * q.F / 100 * Math.pow(d / 100, -(q.b + 1)) / 1025 * 1e6; }
    function oxy(d, q) { var s = sat(ip(d, TT) + q.dT), a = rate(d, q) * ip(d, AG) * q.m; return { s: s, a: a, o: Math.max(0, s - a), out: s - a <= 0 }; }
    api.model = { flux: flux, rate: rate, oxy: oxy, st: st };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.58; }, label: '깊이를 세로축으로 한 세 칸. 가라앉는 탄소의 흐름, 산소 소비 속도, 산소 농도와 포화선.' }), ctx = cv.ctx;
    var r0 = api.readout('1000 m 의 F/F₁₀₀ '), r1 = api.readout('300 m 산소 '), r2 = api.readout('1000 m 산소 '), r3 = api.readout('산소가 가장 적은 곳 ');
    var sl = {};
    function add(k, label, a, b, s, f) { sl[k] = api.slider({ id: ID + '-' + k, label: label, min: a, max: b, step: s, value: st[k], format: f, onInput: function (v) { st[k] = v; draw(); } }); }
    add('F', '수출 생산 F₁₀₀', 1, 6, 0.1, function (v) { return v.toFixed(1) + ' mol C/m²/년'; });
    add('b', '재광물화 지수 b', 0.5, 1.3, 0.01, function (v) { return v.toFixed(2); });
    add('m', '물의 나이 배율', 0.5, 1.5, 0.05, function (v) { return v.toFixed(2) + ' 배'; });
    add('dT', '출발 수온 변화', 0, 3, 0.1, function (v) { return '+' + v.toFixed(1) + ' ℃'; });
    api.button('처음 값으로', function () { ['F', 'b', 'm', 'dT'].forEach(function (k) { sl[k].set(D0[k]); }); });
    function draw() {
      var t = api.tokens(), w = cv.w, H = cv.h, small = w < 560;
      ctx.clearRect(0, 0, w, H); ctx.fillStyle = t.figPanel; ctx.fillRect(0, 0, w, H); ctx.textBaseline = 'middle'; ctx.setLineDash([]);
      function tx(s, x, y, c, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.lineJoin = 'round'; ctx.strokeStyle = t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function pl(p, c, lw, ds) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(ds || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      var ml = 50, B;
      if (small) { var hw = (w - ml - 26) / 2, hh = H * 0.5 - 92; B = [[ml, 48, hw, hh], [ml + hw + 16, 48, hw, hh], [ml, H * 0.5 + 48, w - ml - 12, hh]]; }
      else { var g = 20, tw = w - ml - 14 - 2 * g, h2 = H - 100; B = [[ml, 52, tw * 0.28, h2], [ml + tw * 0.28 + g, 52, tw * 0.28, h2], [ml + tw * 0.56 + 2 * g, 52, tw * 0.44, h2]]; }
      function Y(bx, d) { return bx[1] + bx[3] * (d - 100) / 1900; }
      var ttl = ['탄소 흐름 F', '산소 소비 R', '산소'], un = ['mol C/m²/년', 'µmol/kg/년(로그)', 'µmol/kg'];
      var tk = [[0, 2, 4, 6], [0.01, 0.1, 1, 10, 100], [0, 100, 200, 300]];
      var Xf = [function (v) { return v / 6; }, function (v) { return (L(v) / Math.LN10 + 2) / 4; }, function (v) { return v / 350; }];
      function X(i, v) { return B[i][0] + B[i][2] * Xf[i](v); }
      B.forEach(function (bx, i) {
        tx(ttl[i], bx[0] + bx[2] / 2, bx[1] - 30, t.figInk, 'center', true, 13); tx(un[i], bx[0] + bx[2] / 2, bx[1] - 13, t.figInk, 'center', false, 11);
        [200, 500, 1000, 1500, 2000].forEach(function (d) { pl([[bx[0], Y(bx, d)], [bx[0] + bx[2], Y(bx, d)]], t.figLine, 0.6); if (bx[0] === ml) tx(String(d), ml - 6, Y(bx, d), t.figInk, 'right', false, 11); });
        tk[i].forEach(function (v) { pl([[X(i, v), bx[1] + bx[3]], [X(i, v), bx[1] + bx[3] + 5]], t.figInk, 1); tx(String(v), X(i, v), bx[1] + bx[3] + 15, t.figInk, 'center', false, 11); });
        if (bx[0] === ml) { ctx.save(); ctx.translate(11, bx[1] + bx[3] / 2); ctx.rotate(-Math.PI / 2); tx('깊이(m)', 0, 0, t.figInk, 'center', false, 12); ctx.restore(); }
      });
      var ds = [], i, d; for (i = 0; i <= 180; i++) ds.push(100 * Math.pow(20, i / 180));
      var dz = []; for (i = 0; i <= 180; i++) dz.push(200 * Math.pow(10, i / 180));
      function cur(k, f, a) { return a.map(function (z) { return [X(k, f(z)), Y(B[k], z)]; }); }
      var moved = ['F', 'b', 'm', 'dT'].some(function (k) { return Math.abs(st[k] - D0[k]) > 1e-9; });
      if (moved) { pl(cur(0, function (z) { return flux(z, D0); }, ds), t.figInk, 1.1, [2, 3]); pl(cur(1, function (z) { return rate(z, D0); }, ds), t.figInk, 1.1, [2, 3]); }
      pl(cur(0, function (z) { return flux(z, st); }, ds), t.figGreen, 2.6); pl(cur(1, function (z) { return rate(z, st); }, ds), t.figViolet, 2.6);
      var S = cur(2, function (z) { return oxy(z, st).s; }, dz), O = cur(2, function (z) { return oxy(z, st).o; }, dz);
      ctx.beginPath(); S.concat(O.slice().reverse()).forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = t.figSoftTeal; ctx.fill();
      if (moved) pl(cur(2, function (z) { return oxy(z, D0).o; }, dz), t.figInk, 1.1, [2, 3]);
      pl(S, t.figRed, 2.2, [7, 4]); pl(O, t.figBlue, 2.8);
      function dot(x, y, c) { ctx.beginPath(); ctx.arc(x, y, 3.8, 0, 7); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1; ctx.stroke(); }
      DD.forEach(function (z) { dot(X(0, flux(z, st)), Y(B[0], z), t.figGreen); dot(X(1, rate(z, st)), Y(B[1], z), t.figViolet); dot(X(2, oxy(z, st).o), Y(B[2], z), t.figBlue); });
      /* 가장 적은 깊이 */
      var mn = 1e9, md = 0, o1 = null, o2 = null;
      for (d = 200; d <= 2000; d += 5) { var q = oxy(d, st); if (q.out) { if (o1 === null) o1 = d; o2 = d; } if (q.s - q.a < mn) { mn = q.s - q.a; md = d; } }
      var A = oxy(900, st), bx = B[2], yA = Y(bx, 900);
      tx('AOU', (X(2, A.s) + X(2, A.o)) / 2, yA, t.figInk, 'center', true, 12);
      tx('포화', X(2, oxy(1650, st).s) - 6, Y(bx, 1650), t.figRed, 'right', true, 12);
      var q7 = oxy(1850, st); tx('산소', X(2, q7.o) - 7, Y(bx, 1850), t.figBlue, q7.o < 60 ? 'left' : 'right', true, 12);
      if (o1 !== null) { ctx.fillStyle = t.figRed; ctx.fillRect(bx[0] - 1, Y(bx, o1), 6, Math.max(3, Y(bx, o2) - Y(bx, o1))); tx('산소가 바닥났다', bx[0] + 9, Math.max(Y(bx, 150), Y(bx, o1) - 9), t.figRed, 'left', true, 12); }
      if (moved) tx('점선: 처음 값', B[0][0] + B[0][2] - 6, B[0][1] + B[0][3] - 12, t.figInk, 'right', false, 11);
      B.forEach(function (b2) { ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(b2[0], b2[1], b2[2], b2[3]); });
      function ox(z) { var v = oxy(z, st); return v.out ? '0 (바닥났다)' : v.o.toFixed(0) + ' µmol/kg'; }
      r0.set((flux(1000, st) / st.F).toFixed(2)); r1.set(ox(300)); r2.set(ox(1000));
      r3.set(o1 !== null ? '약 ' + o1 + '~' + o2 + ' m 에서 바닥났다' : '약 ' + md + ' m, ' + mn.toFixed(0) + ' µmol/kg');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
