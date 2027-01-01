/* 천문·천체물리학 8 ③·문항 18: 고른 공의 비리얼 식 R'' = 5c0²/R·(R0/R)^(3γ−3) − GM/R² (처음에 정지, μ = 2.33).
   단위: 길이 pc, 속도 km/s, 질량 M⊙ → 시간 1 = 97.8만 년. */
Sims.register('mj-collapse-or-swell', {
  title: '무너지는가, 부푸는가 — 고른 공 하나의 운명',
  caption: '질량·반지름·온도를 바꾸며 문턱 질량을 넘길 때와 못 넘길 때를 견주자. 무너지는 공을 하나 찾았으면 지수 γ 만 바꾸어 본다. 등온(γ = 1)과 7/5, 5/3 에서 끝이 어떻게 다른가? 왼쪽의 두 막대 가운데 어느 쪽이 오그라들수록 빨리 커지는가? ' +
    '단순화: 공은 늘 고른 밀도를 지키고 처음에 멈춰 있으며, 난류·자기장·회전·바깥 압력은 없다. γ 는 처음부터 끝까지 한 값이다(실제 구름은 밀도가 오르며 γ 가 바뀐다). 200만 년까지, 또는 반지름이 처음의 1 % 가 될 때까지 셈한다.',
  init: function (api) {
    var ID = 'mj-collapse-or-swell', G = 4.304e-3, UT = 97.8, GM = [1, 7 / 5, 5 / 3], GN = ['1 (등온)', '7/5', '5/3'];
    var st = { m: 5, r: 0.08, t: 12, g: 0, u: 0.45 }, sol = null, playing = false;
    function c2(T) { return 1.381e-23 * T / (2.33 * 1.66e-27) / 1e6; }
    function solve() {
      var M = st.m, R0 = st.r, c = c2(st.t), e = 3 * GM[st.g] - 3, tff = Math.PI / (2 * Math.SQRT2) * Math.sqrt(R0 * R0 * R0 / (G * M)), TM = 200 / UT;
      function acc(r) { return 5 * c / r * Math.pow(R0 / r, e) - G * M / (r * r); }
      var r = R0, v = 0, t = 0, a = [[0, 1]], kind = acc(R0) < 0 ? 'fall' : 'swell', bounce = 0, tb = 0, end = TM, hit = false, turn = 0, tt = 0, n = 0, lastT = 0;
      while (t < TM && n++ < 400000) {
        var h = 0.01 * Math.min(r / Math.max(Math.abs(v), 1e-9), Math.sqrt(r / Math.max(Math.abs(acc(r)), 1e-12)), tff); if (t + h > TM) h = TM - t;
        var k1 = acc(r), r2 = r + h / 2 * v, v2 = v + h / 2 * k1, k2 = acc(r2), r3 = r + h / 2 * v2, v3 = v + h / 2 * k2, k3 = acc(r3), r4 = r + h * v3, v4 = v + h * k3, k4 = acc(r4);
        var rn = r + h / 6 * (v + 2 * v2 + 2 * v3 + v4), vn = v + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4);
        if (kind === 'fall' && !bounce && v < 0 && vn >= 0) { bounce = rn / R0; tb = t + h; end = Math.min(TM, tb * 2.6); }
        if (kind === 'swell' && !turn && v > 0 && vn <= 0) { turn = rn / R0; tt = t + h; }
        t += h; r = rn; v = vn;
        if (r <= 0.01 * R0) { a.push([t, 0.01]); hit = true; end = t; break; }
        if (t - lastT > tff / 400 || t >= TM) { a.push([t, r / R0]); lastT = t; }
        if (bounce && t > end) break;
        if (h <= 0) break;
      }
      if (kind === 'swell') { end = Math.min(TM, tff * 8); if (tt > end) turn = 0; }
      var max = 1; a.forEach(function (p) { if (p[0] <= end) max = Math.max(max, p[1]); });
      sol = { a: a, tff: tff, end: end, max: max, kind: kind, bounce: bounce, tb: tb, turn: turn, tt: tt, hit: hit, c: c, e: e, mth: 5 * c * R0 / G, view: kind === 'fall' ? Math.max(end, tff) * 1.08 : end };
    }
    function at(t) { var a = sol.a, i = 1; while (i < a.length - 1 && a[i][0] < t) i++; var p = a[i - 1], q = a[i], f = q[0] > p[0] ? (t - p[0]) / (q[0] - p[0]) : 0; return p[1] + (q[1] - p[1]) * Math.max(0, Math.min(1, f)); }
    function yr(t) { var v = t * UT; return v >= 100 ? v.toFixed(0) + '만 년' : v.toFixed(1) + '만 년'; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.95 : 0.58; }, label: '고른 기체 공의 크기와 힘, 반지름과 시간의 그래프' }), ctx = cv.ctx;
    var oK = api.readout('문턱 질량 5c²R₀/G '), oF = api.readout('자유 낙하 시간 '), oJ = api.readout('지금의 진스 질량 '), oN = api.readout('지금 '), oS = api.readout('운명 ');
    function sl(k, lab, a, b, s, f) { return api.slider({ id: ID + '-' + k, label: lab, min: a, max: b, step: s, value: st[k], format: f, onInput: function (v) { st[k] = v; if (k !== 'u') solve(); draw(); } }); }
    sl('m', '질량 M', 0.5, 10, 0.1, function (v) { return v.toFixed(1) + ' M⊙'; });
    sl('r', '처음 반지름 R₀', 0.02, 0.2, 0.005, function (v) { return v.toFixed(3) + ' pc'; });
    sl('t', '온도 T', 5, 50, 1, function (v) { return v + ' K'; });
    var us = sl('u', '시각', 0, 1, 0.001, function (v) { return Math.round(v * 100) + ' %'; });
    var g = api.group(), gb = GN.map(function (n, i) { return api.button('γ = ' + n, function () { st.g = i; gb.forEach(function (b, j) { b.setAttribute('aria-pressed', i === j ? 'true' : 'false'); }); solve(); draw(); }, { toggle: true, pressed: i === 0, parent: g }); });
    var pb = api.button('재생', function () { if (playing) return stop(); playing = true; if (st.u >= 0.999) st.u = 0; pb.textContent = '멈춤'; loop.play(); }, { primary: true });
    function stop() { playing = false; pb.textContent = '재생'; loop.pause(); }
    var loop = api.loop(function (dt) { if (!playing) return; var u = st.u + dt / 7; if (u >= 1) { u = 1; } us.set(u); st.u = u; if (u >= 1) stop(); draw(); });
    loop.pause();
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, i;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(t, x, y, al, b, sz, col) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(t, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(t, x, y); }
      function ln(p, col, lw, d) { ctx.beginPath(); p.forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function arr(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1), hd = Math.min(8, L); if (L < 1) return; ln([[x1, y1], [x2 - hd * 0.7 * Math.cos(a), y2 - hd * 0.7 * Math.sin(a)]], col, 2.4); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hd * Math.cos(a - 0.45), y2 - hd * Math.sin(a - 0.45)); ctx.lineTo(x2 - hd * Math.cos(a + 0.45), y2 - hd * Math.sin(a + 0.45)); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      var t = st.u * sol.end, x = at(t), R = x * st.r, press = 5 * sol.c / R * Math.pow(1 / x, sol.e), grav = G * st.m / (R * R), ek = 3 * st.m * sol.c * Math.pow(1 / x, sol.e), eg = 0.6 * G * st.m * st.m / R;
      /* 공 */
      var pw = small ? w : w * 0.42, ph = small ? h * 0.56 : h, half = Math.min(pw / 2 - 16, (ph - 128) / 2), cx = pw / 2, cy = 30 + half, top = Math.max(1, sol.max), base = (half - 36) / top, rad = Math.max(1.5, base * x);
      tx('공의 크기 (비례)', cx, 14, 'center', true, 13);
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 7); ctx.fillStyle = T.figSoftBlue; ctx.fill(); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, base, 0, 7); ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.5; ctx.stroke(); ctx.setLineDash([]);
      var mx = Math.max(press, grav), AL = 30;
      for (i = 0; i < 4; i++) { var a = i * Math.PI / 2 + Math.PI / 4, c = Math.cos(a), s = Math.sin(a), q = rad + 3, lg = AL * grav / mx; arr(cx + c * (q + lg), cy + s * (q + lg), cx + c * q, cy + s * q, T.figViolet); a -= Math.PI / 4; c = Math.cos(a); s = Math.sin(a); lg = AL * press / mx; arr(cx + c * q, cy + s * q, cx + c * (q + lg), cy + s * (q + lg), T.figRed); }
      var ly = cy + half + 12; tx('점선 원: 처음 크기 · 비스듬한 안쪽 화살표: 중력', cx, ly, 'center', false, 11); tx('가로·세로 바깥쪽 화살표: 압력 (긴 쪽을 같은 길이로)', cx, ly + 15, 'center', false, 11);
      var by = ly + 32, bl = 58, bw = pw - bl - 62, em = Math.max(ek, eg);
      [['2E', 'K', ek, T.figRed, T.figSoftRed], ['|E', 'G', eg, T.figViolet, T.figSoftViolet]].forEach(function (b, j) { var y = by + j * 22; b.splice(1, 1).forEach(function (sb) { tx(b[0], bl - 18, y + 7, 'right', true); tx(sb, bl - 17, y + 11, 'left', true, 11); if (j) tx('|', bl - 8, y + 7, 'left', true); }); ctx.fillStyle = b[3]; ctx.fillRect(bl, y, bw * b[1] / em, 15); ctx.strokeStyle = b[2]; ctx.lineWidth = 1.5; ctx.strokeRect(bl, y, bw * b[1] / em, 15); tx((b[1] / em).toFixed(2), bl + bw * b[1] / em + 6, y + 7); });
      /* 그래프 */
      var L = small ? 44 : pw + 52, Rr = w - 16, t0 = small ? ph + 46 : 48, b0 = h - 42, ym = top <= 1 ? 1.05 : top * 1.08, X = function (v) { return L + v / sol.view * (Rr - L); }, Y = function (v) { return b0 - v / ym * (b0 - t0); };
      tx('반지름의 변화', (L + Rr) / 2, t0 - 32, 'center', true, 13); tx('R / R₀', L - 34, t0 - 14);
      function nice(m, n) { var s = m / n, p = Math.pow(10, Math.floor(Math.log10(s))), q = s / p; return (q < 1.5 ? 1 : q < 3.5 ? 2 : q < 7.5 ? 5 : 10) * p; }
      var dy = nice(ym, 5), dx = nice(sol.view * UT, small ? 4 : 5), v;
      for (v = 0; v <= ym + 1e-9; v += dy) { ln([[L, Y(v)], [Rr, Y(v)]], T.figLine, 0.5); tx(String(+v.toFixed(2)), L - 6, Y(v), 'right', false, 11); }
      for (v = 0; v <= sol.view * UT + 1e-9; v += dx) { ln([[X(v / UT), t0], [X(v / UT), b0]], T.figLine, 0.5); tx(String(+v.toFixed(2)), X(v / UT), b0 + 12, 'center', false, 11); }
      tx('시간 (만 년)', Rr, b0 + 29, 'right');
      var ff = []; for (i = 0; i <= 60; i++) { var xi = i / 60 * Math.PI / 2, tt = 2 / Math.PI * (xi + 0.5 * Math.sin(2 * xi)) * sol.tff; if (tt <= sol.view) ff.push([X(tt), Y(Math.pow(Math.cos(xi), 2))]); }
      ln(ff, T.figMuted, 1.8, [3, 4]); var pts = []; sol.a.forEach(function (p) { if (p[0] <= sol.end + 1e-9) pts.push([X(p[0]), Y(p[1])]); }); ln(pts, T.figBlue, 3);
      var l1 = Rr - 228; [['압력이 있을 때', T.figBlue, 3, []], ['압력이 없을 때', T.figMuted, 1.8, [3, 4]]].forEach(function (q, j) { var a = l1 + j * 116; ln([[a, t0 - 14], [a + 22, t0 - 14]], q[1], q[2], q[3]); tx(q[0], a + 27, t0 - 14, 'left', false, 11); });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, t0, Rr - L, b0 - t0);
      ctx.beginPath(); ctx.arc(X(t), Y(x), 5.5, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.2; ctx.stroke();
      /* 숫자판 */
      var rho = 3 * st.m / (4 * Math.PI * R * R * R), cj = Math.sqrt(sol.c * Math.pow(1 / x, sol.e));
      oK.set(sol.mth.toFixed(2) + ' M⊙'); oF.set(yr(sol.tff)); var mj = Math.PI / 6 * Math.pow(Math.PI, 1.5) * cj * cj * cj / (Math.pow(G, 1.5) * Math.sqrt(rho)); oJ.set((mj >= 1000 ? String(Math.round(mj / 100) * 100) : mj.toPrecision(3)) + ' M⊙'); oN.set(yr(t) + ', R/R₀ = ' + (x < 0.1 ? x.toFixed(3) : x.toFixed(2)));
      oS.set(sol.kind === 'swell' ? (sol.turn ? '부풀다가 R/R₀ = ' + sol.turn.toFixed(2) + ' 에서 돌아선다 (' + yr(sol.tt) + ')' : '부푼다') : sol.hit ? (GM[st.g] > 4 / 3 ? '1 % 까지 오그라든다 (' + yr(sol.end) + ') — 되튀는 자리는 더 안쪽' : '무너진다 — ' + yr(sol.end) + '에 1 %') : sol.bounce ? 'R/R₀ = ' + sol.bounce.toFixed(sol.bounce < 0.1 ? 3 : 2) + ' 에서 되튄다 (' + yr(sol.tb) + ')' : '오그라드는 중 (200만 년까지)');
    }
    api.onResize(draw); solve(); draw();
  },
});
