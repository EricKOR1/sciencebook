/* 해양학 7 ⑫: u = −u_s(1 − 9ξ² − 8ξ³) − 1.5u_R(1 − ξ²), ξ = z/h, u_s = gβ_S|∂S/∂x|h³/(48A_z). u 는 육지(상류) 쪽이 양.
   방향이 바뀌는 깊이: 인수 (1 + ξ) 를 떼면 8ξ² + (1 + r)ξ − (1 + r) = 0, r = 1.5u_R/u_s. u_R ≥ 2u_s 이면 바닥까지 바다 쪽. */
Sims.register('mj-estuary-two-layer', {
  title: '하구의 두 층 흐름 — 염분의 기울기가 모는 순환',
  caption: '수심과 연직 에디 점성을 하나씩 바꾸며 육지 쪽으로 가는 아래층이 어떻게 달라지는지 보자. 섞임을 세게 하면(에디 점성을 키우면) 순환은 세지는가 약해지는가? 강의 유속을 얼마까지 올려야 아래층의 거꾸로 흐름이 사라지는가? 반구를 바꾸면 가로 단면에서 묽은 위층이 두꺼운 기슭만 바뀌고, 두 층의 방향은 그대로이다. ' +
    '단순화: 본문의 식 그대로이며 조석으로 평균한 정상 상태, 깊이에 따라 고른 염분 기울기와 에디 점성, 바닥에서 유속 0 을 둔다. 관성과 바람은 넣지 않아 유속이 큰 값으로 나오면 실제와 멀어진다. 가로 단면의 기울기는 방향만 나타내는 모식이다. 가상의 하구에서 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-estuary-two-layer', G = 9.81, BS = 7.6e-4;
    var st = { s: 3, h: 12, a: Math.log10(2e-3), r: 0.01, north: true }, run = false, ph = 0;
    function us() { return G * BS * st.s / 1e4 * st.h * st.h * st.h / (48 * Math.pow(10, st.a)); }
    function u(x, U) { return -U * (1 - 9 * x * x - 8 * x * x * x) - 1.5 * st.r * (1 - x * x); }
    function I(x, U) { return -U * (x - 3 * x * x * x - 2 * x * x * x * x) - 1.5 * st.r * (x - x * x * x / 3); }        // u 의 부정적분(ξ)
    function zero(U) { if (!(U > 0) || st.r >= 2 * U) return null; var k = 1 + 1.5 * st.r / U; return -(k + Math.sqrt(k * k + 32 * k)) / 16; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.72; }, label: '하구의 연직 종단면, 유속의 연직 분포, 가로 단면.' }), ctx = cv.ctx;
    var oU = api.readout('순환의 세기 u_s '), oS = api.readout('겉면의 유속 '), oB = api.readout('육지 쪽으로 가장 센 곳 '), oZ = api.readout('방향이 바뀌는 깊이 '), oT = api.readout('위층의 수송(폭 1 m) '), oL = api.readout('아래층의 수송(폭 1 m) ');
    function sl(k, lab, a, b, s, f) { return api.slider({ id: ID + '-' + k, label: lab, min: a, max: b, step: s, value: st[k], format: f, onInput: function (v) { st[k] = v; draw(); } }); }
    var SUP = { 3: '⁻³', 4: '⁻⁴', 2: '⁻²' };
    sl('s', '염분의 수평 기울기 |∂S/∂x|', 0, 10, 0.1, function (v) { return v.toFixed(1) + ' /10 km'; });
    sl('h', '수심 h', 4, 20, 0.5, function (v) { return v.toFixed(1) + ' m'; });
    sl('a', '연직 에디 점성 A_z', Math.log10(3e-4), -2, 'any', function (v) { var e = Math.floor(v + 1e-9), m = Math.pow(10, v - e); if (m > 9.95) { m = 1; e++; } return m.toFixed(1) + '×10' + SUP[-e] + ' m²/s'; });
    sl('r', '강의 유속 u_R', 0, 0.2, 0.005, function (v) { return v.toFixed(3) + ' m/s'; });
    var g = api.group(), bP = api.button('흐름 보기', function () { run = !run; bP.textContent = run ? '멈춤' : '흐름 보기'; if (run) loop.play(); else loop.pause(); }, { primary: true, parent: g });
    var bH = api.button('반구: 북반구', function () { st.north = !st.north; bH.textContent = '반구: ' + (st.north ? '북반구' : '남반구'); draw(); }, { parent: g });
    var fm = function (v, n) { var s = Math.abs(v).toFixed(n); return (+s === 0 ? '' : v < 0 ? '−' : '+') + s; }, side = function (v) { return Math.abs(v) < 5e-4 ? '' : v < 0 ? ' 바다 쪽' : ' 육지 쪽'; };
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, U = us(), zc = zero(U), i, k;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(t, x, y, al, b, sz, col) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(t, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(t, x, y); }
      function ln(p, col, lw, d) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function harr(x, y, L, col, lw) { if (Math.abs(L) < 2) { ctx.beginPath(); ctx.arc(x, y, 1.8, 0, 7); ctx.fillStyle = col; ctx.fill(); return; } var s = L < 0 ? -1 : 1, hd = Math.min(9, Math.abs(L) * 0.7); ln([[x, y], [x + L - s * hd * 0.7, y]], col, lw); ctx.beginPath(); ctx.moveTo(x + L, y); ctx.lineTo(x + L - s * hd, y - hd / 2); ctx.lineTo(x + L - s * hd, y + hd / 2); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      function box(a, b, c, d) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(a, b, c - a, d - b); }
      var um = 0, ub = -1e9, xb = 0; for (i = 0; i <= 400; i++) { var v = u(-i / 400, U); um = Math.max(um, Math.abs(v)); if (v > ub) { ub = v; xb = -i / 400; } }
      /* 배치: 넓은 화면은 위에 종단면 | 프로파일, 아래에 가로 단면. 좁은 화면은 셋을 위아래로 */
      var a0 = 36, a1 = small ? w - 10 : w * 0.56, t0 = 44, t1 = small ? h * 0.33 : h * 0.60, b0 = small ? 36 : w * 0.56 + 46, b1 = w - 14, s0 = small ? t1 + 72 : t0, s1 = small ? h * 0.7 : t1, c0 = small ? 36 : w * 0.2, c1 = small ? w - 10 : w * 0.8, r0 = (small ? s1 + 78 : t1 + 82), r1 = h - 26;
      var Z = function (x, p, q) { return p - x * (q - p); };
      /* 종단면 */
      ctx.fillStyle = T.figSoftBlue; ctx.fillRect(a0, t0, a1 - a0, t1 - t0);
      tx('← 바다 (짜다)', a0, 14, 'left', true, 12); tx('강 (묽다) →', a1, 14, 'right', true, 12); tx(small ? '종단면 (길이 10 km)' : '연직 종단면 (길이 10 km)', (a0 + a1) / 2, small ? 32 : 32, 'center', false, 11);
      for (k = 0; k < st.s - 1e-9; k++) { var xs = a0 + (a1 - a0) * (k + 0.5) / st.s; if (xs < a1) ln([[xs, t0], [xs, t1]], T.figGreen, 1.1, [3, 4]); }
      ln([[a0, t0], [a1, t0]], T.figBlue, 2); ln([[a0, t1], [a1, t1]], T.figAmber, 4);
      for (i = 0; i <= 4; i++) { tx((st.h * i / 4).toFixed(1), a0 - 5, Z(-i / 4, t0, t1), 'right', false, 11); }
      var n = 9, sp = (a1 - a0) / (small ? 3 : 4), Lm = sp * 0.8;
      for (i = 0; i < n; i++) { var x = -(i + 0.5) / n, uu = u(x, U), L = um > 0 ? uu / um * Lm : 0, y = Z(x, t0, t1);
        ctx.save(); ctx.beginPath(); ctx.rect(a0, t0, a1 - a0, t1 - t0); ctx.clip();
        var off = um > 0 ? ((ph * uu / um * sp) % sp + sp) % sp : 0; for (k = -1; k <= 5; k++) harr(a0 + k * sp + off + sp * 0.5 - L / 2, y, L, uu < 0 ? T.figBlue : T.figRed, 2.4); ctx.restore(); }
      if (zc !== null) ln([[a0, Z(zc, t0, t1)], [a1, Z(zc, t0, t1)]], T.figInk, 1.5, [7, 4]);
      box(a0, t0, a1, t1); tx(st.s > 0 ? '세로 점선: 염분 1 간격 · 가로 파선: 방향이 바뀌는 깊이' : '염분의 기울기가 없다', (a0 + a1) / 2, t1 + 16, 'center', false, 11);
      if (small) tx('깊이 (m)', a0 - 30, t0 - 12, 'left', false, 11); else tx('깊이 (m)', a0 - 30, t0 - 12, 'left', false, 11);
      /* 프로파일 */
      var sc = [0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5].filter(function (v) { return v >= um * 1.05; })[0] || 5, UX = function (v) { return (b0 + b1) / 2 + v / sc * (b1 - b0) / 2; }, P = [];
      ctx.fillStyle = T.figPanel; ctx.fillRect(b0, s0, b1 - b0, s1 - s0);
      tx('← 바다 쪽', b0, s0 - 30, 'left', true, 12); tx('육지 쪽 →', b1, s0 - 30, 'right', true, 12); tx('유속 u', (b0 + b1) / 2, s0 - 12, 'center', false, 11);
      for (i = -2; i <= 2; i++) { ln([[UX(i * sc / 2), s0], [UX(i * sc / 2), s1]], i ? T.figLine : T.figInk, i ? 0.6 : 1.3, i ? [2, 3] : []); if (!small || i % 2 === 0 || true) tx(i ? fm(i * sc / 2, sc < 0.1 ? 3 : 2).replace(/0$/, '') : '0', UX(i * sc / 2), s1 + 12, 'center', false, 11); }
      tx('m/s', b1, s1 + 27, 'right', false, 11);
      for (i = 0; i <= 200; i++) P.push([UX(u(-i / 200, U)), Z(-i / 200, s0, s1)]);
      for (i = 0; i <= 4; i++) tx((st.h * i / 4).toFixed(1), b0 - 5, Z(-i / 4, s0, s1), 'right', false, 11);
      ln(P, T.figBlue, 3); if (zc !== null) { ln([[b0, Z(zc, s0, s1)], [b1, Z(zc, s0, s1)]], T.figInk, 1.5, [7, 4]); ctx.beginPath(); ctx.arc(UX(0), Z(zc, s0, s1), 4.5, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.stroke(); }
      box(b0, s0, b1, s1);
      /* 가로 단면: 바다를 바라본다. 나가는 위층 ⊗, 들어오는 아래층 ⊙. 북반구에서 위층은 오른쪽 기슭이 두껍다 */
      var dd = zc === null ? 0 : -zc, ti = Math.min(0.14, dd * 0.6, (1 - dd) * 0.6), sgn = st.north ? 1 : -1, yL = Z(-(dd - sgn * ti), r0, r1), yR = Z(-(dd + sgn * ti), r0, r1);
      tx('가로 단면 — ' + (st.north ? '북반구' : '남반구') + ', 바다를 바라본 모습(모식)', (c0 + c1) / 2, r0 - 14, 'center', true, 12);
      ctx.fillStyle = T.figSoftBlue; ctx.fillRect(c0, r0, c1 - c0, r1 - r0);
      if (zc !== null) { ctx.beginPath(); ctx.moveTo(c0, yL); ctx.lineTo(c1, yR); ctx.lineTo(c1, r1); ctx.lineTo(c0, r1); ctx.closePath(); ctx.fillStyle = T.figSoftRed; ctx.fill(); ln([[c0, yL], [c1, yR]], T.figInk, 2); }
      function sym(x, y, inn, col) { var r = 8; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); if (inn) { var k = r * 0.7; ln([[x - k, y - k], [x + k, y + k]], col, 2); ln([[x - k, y + k], [x + k, y - k]], col, 2); } else { ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 7); ctx.fillStyle = col; ctx.fill(); } }
      var cx = (c0 + c1) / 2 + sgn * (c1 - c0) * 0.28, cz = (c0 + c1) / 2 - sgn * (c1 - c0) * 0.28, yI = function (x) { return yL + (yR - yL) * (x - c0) / (c1 - c0); };
      if (um > 0) { if (zc === null) { sym((c0 + c1) / 2, (r0 + r1) / 2, true, T.figBlue); tx('모두 바다 쪽', (c0 + c1) / 2 + 16, (r0 + r1) / 2, 'left', false, 12); } else { sym(cx, (r0 + yI(cx)) / 2, true, T.figBlue); sym(cz, (r1 + yI(cz)) / 2, false, T.figRed); } }
      box(c0, r0, c1, r1); tx('왼쪽 기슭', c0 + 4, r1 + 13, 'left', false, 11); tx('오른쪽 기슭', c1 - 4, r1 + 13, 'right', false, 11); tx('⊗ 바다로 나감  ⊙ 상류로 들어옴', (c0 + c1) / 2, r1 + 13, 'center', false, 11);
      var up = -I(zc === null ? -1 : zc, U) * st.h, lo = zc === null ? 0 : (I(zc, U) - I(-1, U)) * st.h;                        // ∫ u dz, 육지 쪽이 양
      oU.set(U.toFixed(3) + ' m/s'); oS.set(Math.abs(u(0, U)).toFixed(3) + ' m/s' + side(u(0, U))); oB.set(zc === null ? '없음' : ub.toFixed(3) + ' m/s (깊이 ' + (-xb * st.h).toFixed(1) + ' m)');
      oZ.set(zc === null ? (um > 0 ? '없음 (모두 바다 쪽)' : '흐름이 없다') : (-zc * st.h).toFixed(1) + ' m'); oT.set(Math.abs(up).toFixed(2) + ' m²/s' + side(up)); oL.set(zc === null ? '0' : lo.toFixed(2) + ' m²/s' + side(lo));
      warn.textContent = um > 0.5 ? '⚠ 유속이 0.5 m/s 를 넘는 값이다. 관성을 버린 이 식은 실제보다 훨씬 큰 흐름을 준다 — 모양과 방향만 본다.' : '화살표의 길이는 이 화면에서 가장 빠른 유속에 맞춘 비율이다. 실제 크기는 오른쪽(좁은 화면에서는 가운데) 칸의 눈금으로 읽는다.';
    }
    var warn = api.el('p', 'sim-hint', ''); api.stage.appendChild(warn);
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; ph += Math.min(dt, 0.1) * 0.5; draw(); });
    loop.pause(); api.onResize(draw); draw();
  }
});
