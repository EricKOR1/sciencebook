/* 지구물리학 7 ⑧~⑩: 모기 모형의 지표 변위를 시선 방향으로 비춘 간섭 무늬 */
Sims.register('mj-insar-mogi-fringes', {
  title: '간섭도 읽기 — 부푼 땅을 비스듬히 내려다보면',
  caption: '깊이와 부피 변화를 바꾸며 무늬의 수와 폭이 어떻게 달라지는지, 상승·하강 궤도를 바꾸며 무늬의 가운데가 압력원(×)의 어느 쪽으로 가는지 본다. 부피 변화의 부호를 뒤집으면 무늬의 수는 그대로이고 위상의 차례만 거꾸로 된다. ' +
    '부호는 위성 쪽으로 가까워지면 양이고 Δψ = −4π d_LOS / Λ 이다. 압력원은 점이고 땅은 고르고 평평한 탄성 반공간이라고 보았으며(푸아송 비 0.25), 대기 지연·지형·결어긋남은 넣지 않았다. 화산은 가상이고, 부풂이 분화를 뜻하지는 않는다.',
  init: function (api) {
    var ID = 'mj-insar-mogi-fringes', R = Math.PI / 180, N = 400, HALF = 20, NU = 0.25;
    var st = { d: 6, dv: 12, th: 34, asc: true, lam: 5.6, x: -5, mark: false };
    function sHat() { var a = (st.asc ? 348 : 192) * R, s = Math.sin(st.th * R); return [-s * Math.cos(a), s * Math.sin(a), Math.cos(st.th * R)].map(function (v) { return Math.round(v * 100) / 100; }); }   /* 본문처럼 소수 둘째 자리까지 */
    /* 변위(cm). x, y 는 km, 동·북이 양 */
    function disp(x, y) { var c = (1 - NU) * st.dv * 1e6 / Math.PI * 1e-6 * 100, k = c / Math.pow(st.d * st.d + x * x + y * y, 1.5); return [k * x, k * y, k * st.d]; }
    function los(x, y, s) { var u = disp(x, y); return u[0] * s[0] + u[1] * s[1] + u[2] * s[2]; }
    /* 가장 크게 변한 곳: ŝ 의 수평 방향을 따라 1차원으로 찾는다(대칭이므로 그 방향 위에 있다) */
    function peak(s) {
      var h = Math.hypot(s[0], s[1]), ex = s[0] / h, ey = s[1] / h, b = 0, bv = -1;
      for (var i = 0; i <= 2000; i++) { var r = st.d * i / 2000, v = Math.abs(los(r * ex, r * ey, s)); if (v > bv) { bv = v; b = r; } }
      return { x: b * ex, y: b * ey, v: los(b * ex, b * ey, s) };
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.12 : 0.98; }, label: '위는 접힌 위상을 그린 간섭도(북이 위, 40 km × 40 km)와 위상 막대, 아래는 압력원을 지나는 동서 단면의 연직·동서·시선 방향 변위이다.' }), ctx = cv.ctx;
    var r0 = api.readout('압력원 바로 위의 솟음 '), r1 = api.readout('바로 위의 d_LOS '), r2 = api.readout('가장 크게 변한 곳의 d_LOS '), r3 = api.readout('단면의 눈금 자리에서 '), r4 = api.readout('ŝ (동, 북, 위) ');
    api.slider({ id: ID + '-d', label: '압력원의 깊이 d', min: 2, max: 10, step: 0.1, value: st.d, format: function (v) { return v.toFixed(1) + ' km'; }, onInput: function (v) { st.d = v; draw(); } });
    api.slider({ id: ID + '-dv', label: '부피 변화 (백만 m³)', min: -20, max: 20, step: 0.1, value: st.dv, format: function (v) { return Math.abs(v) < 0.05 ? '0' : sg(v, 1); }, onInput: function (v) { st.dv = Math.abs(v) < 0.05 ? 0 : v; draw(); } });
    api.slider({ id: ID + '-th', label: '입사각 θ', min: 20, max: 45, step: 1, value: st.th, format: function (v) { return v + '°'; }, onInput: function (v) { st.th = v; draw(); } });
    api.slider({ id: ID + '-x', label: '단면에서 값을 읽을 자리', min: -20, max: 20, step: 0.5, value: st.x, format: function (v) { return v === 0 ? '바로 위' : (v > 0 ? '동쪽 ' : '서쪽 ') + Math.abs(v).toFixed(1) + ' km'; }, onInput: function (v) { st.x = v; draw(); } });
    function pair(a, b, on, set) {
      var g = api.group(), A = api.button(a, function () { go(true); }, { toggle: true, pressed: on, parent: g }), B = api.button(b, function () { go(false); }, { toggle: true, pressed: !on, parent: g });
      function go(v) { A.setAttribute('aria-pressed', v ? 'true' : 'false'); B.setAttribute('aria-pressed', v ? 'false' : 'true'); set(v); draw(); }
    }
    pair('상승 궤도', '하강 궤도', true, function (v) { st.asc = v; });
    pair('C 대역 (5.6 cm)', 'L 대역 (24 cm)', true, function (v) { st.lam = v ? 5.6 : 24; });
    var bM = api.button('무늬의 가운데 표시', function () { st.mark = !st.mark; bM.setAttribute('aria-pressed', st.mark ? 'true' : 'false'); draw(); }, { toggle: true, pressed: false });
    function sg(v, n) { var s = Math.abs(v).toFixed(n); return +s === 0 ? s : (v > 0 ? '+' : '−') + s; }
    function rgb(c) { c = c.trim(); if (c[0] === '#') { if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; } return (c.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number); }
    /* 위상 → 색: −π, −π/2, 0, +π/2 의 네 이름 사이를 잇고 +π 에서 처음으로 */
    function table(t) { var a = [t.figBlue, t.figGreen, t.figAmber, t.figRed].map(rgb), o = []; for (var i = 0; i < 256; i++) { var u = i / 64, k = Math.floor(u), f = u - k, p = a[k % 4], q = a[(k + 1) % 4]; o.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f]); } return o; }
    var off = document.createElement('canvas'); off.width = off.height = N; var ox = off.getContext('2d'), img = ox.createImageData(N, N), psi = new Float32Array(N * N);
    function paint(t, s) {
      var tb = table(t), ink = rgb(t.figInk), K = -4 * Math.PI / st.lam, T = 2 * Math.PI, i, j, n = 0, broken = 0, D = img.data;
      for (j = 0; j < N; j++) for (i = 0; i < N; i++) psi[n++] = K * los((i + 0.5) / N * 2 * HALF - HALF, HALF - (j + 0.5) / N * 2 * HALF, s);
      for (n = 0, j = 0; j < N; j++) for (i = 0; i < N; i++, n++) {
        var p = psi[n], w = Math.floor((p + Math.PI) / T), c = tb[Math.min(255, Math.floor((p + Math.PI - w * T) / T * 256))], line = 0;
        for (var q = 0; q < 4; q++) if ([i < N - 1, j < N - 1, i > 0, j > 0][q]) { var p2 = psi[n + [1, N, -1, -N][q]]; if (Math.abs(p2 - p) > Math.PI) broken++; else if (Math.floor((p2 + Math.PI) / T) !== w) line = 1; }
        if (line) c = ink; D[4 * n] = c[0]; D[4 * n + 1] = c[1]; D[4 * n + 2] = c[2]; D[4 * n + 3] = 255;
      }
      ox.putImageData(img, 0, 0); return broken;
    }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, s = sHat(), pk = peak(s), half = st.lam / 2, broken = paint(t, s);
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function lab(x, a, b, al, col, bo, sz) { ctx.font = (bo ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(x, a, b); ctx.fillStyle = col || t.figInk; ctx.fillText(x, a, b); }
      function ln(a, b, c, d, col, lw, ds) { ctx.setLineDash(ds || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); ctx.setLineDash([]); }
      function arr(a, b, c, d, col, lw) { var q = Math.atan2(d - b, c - a), z = 6 + lw * 1.6; ln(a, b, c - z * 0.7 * Math.cos(q), d - z * 0.7 * Math.sin(q), col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(c, d); ctx.lineTo(c - z * Math.cos(q - 0.42), d - z * Math.sin(q - 0.42)); ctx.lineTo(c - z * Math.cos(q + 0.42), d - z * Math.sin(q + 0.42)); ctx.fill(); }
      /* 지도 */
      var M = sm ? w - 40 : Math.min(w * 0.55, h * 0.56), mx = sm ? 34 : 40, my = 26; if (sm) M = w - 44;
      lab('간섭도 (북이 위)', mx, 11, 'left', t.figInk, true, 13);
      ctx.imageSmoothingEnabled = true; ctx.drawImage(off, mx, my, M, M); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; ctx.strokeRect(mx, my, M, M);
      function MX(x) { return mx + (x + HALF) / (2 * HALF) * M; } function MY(y) { return my + (HALF - y) / (2 * HALF) * M; }
      [-20, -10, 0, 10, 20].forEach(function (v) { ln(MX(v), my + M, MX(v), my + M + 4, t.figInk, 1); lab(v ? sg(v, 0) : '0', MX(v), my + M + 13, v === 20 ? 'right' : 'center', t.figInk, false, 11); ln(mx - 4, MY(v), mx, MY(v), t.figInk, 1); lab(v ? sg(v, 0) : '0', mx - 6, MY(v) + (v === -20 ? -4 : 0), 'right', t.figInk, false, 11); });
      lab('동서 (km, 동쪽이 양)', mx + M / 2, my + M + 29, 'center');
      function halo(f, a) { f(t.figPaper, a + 3.5); f(t.figInk, a); }
      halo(function (c, lw) { ln(MX(-0.7), MY(-0.7), MX(0.7), MY(0.7), c, lw); ln(MX(-0.7), MY(0.7), MX(0.7), MY(-0.7), c, lw); }, 2);
      halo(function (c, lw) { ln(mx, MY(0), mx + M, MY(0), c, Math.min(lw, 2.5) * 0.6, [5, 6]); }, 1.4);
      if (st.mark && st.dv) { halo(function (c, lw) { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(MX(pk.x), MY(pk.y), 8, 0, 6.29); ctx.stroke(); }, 2); }
      /* 위성 쪽·비행 방향 */
      var hz = Math.hypot(s[0], s[1]), ax = MX(st.asc ? -11 : 11), ay = MY(15), L = M * 0.13, al = (st.asc ? 348 : 192) * R;
      ctx.fillStyle = t.figPaper; ctx.globalAlpha = 0.86; ctx.fillRect(st.asc ? mx + 2 : mx + M - M * 0.5 - 2, my + 2, M * 0.5, M * 0.245); ctx.globalAlpha = 1;
      arr(ax, ay, ax + s[0] / hz * L, ay - s[1] / hz * L, t.figInk, 2.6); lab('위성 쪽', ax + s[0] / hz * L, ay - s[1] / hz * L + 15, 'center', t.figInk, true);
      var fx = MX(st.asc ? -5 : 5), fy = ay; arr(fx - Math.sin(al) * L * 0.5, fy + Math.cos(al) * L * 0.5, fx + Math.sin(al) * L * 0.5, fy - Math.cos(al) * L * 0.5, t.figMuted, 2.2); lab('비행', fx + (st.asc ? 8 : -8), fy, st.asc ? 'left' : 'right', t.figInk);
      if (broken > 0) { lab('가운데 둘레: 이웃한 화소(100 m) 사이가', mx + M / 2, my + M - 28, 'center', t.figRed, true); lab('반 바퀴를 넘어 무늬를 셀 수 없다', mx + M / 2, my + M - 12, 'center', t.figRed, true); }
      /* 위상 막대 */
      var B = sm ? { x: mx, y: my + M + 62, l: M, v: false } : { x: mx + M + 34, y: my + 28, l: M - 36, v: true }, tb = table(t), i;
      lab('접힌 위상 Δψ (rad)', B.v ? B.x - 6 : B.x, B.v ? my + 6 : B.y - 14, 'left', t.figInk, true);
      for (i = 0; i < 256; i++) { ctx.fillStyle = 'rgb(' + tb[i].map(Math.round).join(',') + ')'; if (B.v) ctx.fillRect(B.x, B.y + B.l * (255 - i) / 256, 18, B.l / 256 + 0.8); else ctx.fillRect(B.x + B.l * i / 256, B.y, B.l / 256 + 0.8, 16); }
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1; if (B.v) ctx.strokeRect(B.x, B.y, 18, B.l); else ctx.strokeRect(B.x, B.y, B.l, 16);
      [['−π', 0], ['−π/2', 0.25], ['0', 0.5], ['+π/2', 0.75], ['+π', 1]].forEach(function (q) { if (B.v) { ln(B.x + 18, B.y + B.l * (1 - q[1]), B.x + 23, B.y + B.l * (1 - q[1]), t.figInk, 1); lab(q[0], B.x + 27, B.y + B.l * (1 - q[1])); } else lab(q[0], B.x + B.l * q[1], B.y + 27, q[1] === 0 ? 'left' : q[1] === 1 ? 'right' : 'center'); });
      if (!sm) {
        var tx = B.x + 78, ty = B.y + 8, W = w - tx - 4; [['실선', '위상이 −π 와 +π 사이를', '뛰는 자리(무늬의 경계)'], ['× ', '압력원 바로 위'], ['가로 점선', '아래 단면의 자리'], ['무늬 하나', half.toFixed(1) + ' cm 의 시선 방향', '변위 (Λ/2)']].forEach(function (q) { q.forEach(function (z, k) { lab(z.trim(), tx, ty, 'left', k ? t.figMuted : t.figInk, !k); ty += 17; }); ty += 7; });
      } else lab('실선: ±π 에서 뛰는 자리. 무늬 하나 = ' + half.toFixed(1) + ' cm', mx, B.y + 46, 'left', t.figMuted);
      /* 단면 */
      var gy = sm ? B.y + 88 : my + M + 66, G = { x: 48, y: gy, w: w - 62, h: h - gy - 38 }, mxv = 0.1, xs = [], a, b, c;
      for (i = 0; i <= 320; i++) { var x = -HALF + i / 8, u = disp(x, 0); xs.push([x, u[2], u[0], los(x, 0, s)]); mxv = Math.max(mxv, Math.abs(u[2]), Math.abs(u[0]), Math.abs(xs[i][3])); }
      var lo = 0, hi = 0; xs.forEach(function (q) { for (var k = 1; k < 4; k++) { lo = Math.min(lo, q[k]); hi = Math.max(hi, q[k]); } }); if (hi - lo < 0.5) { lo = -1; hi = 1; } var pad = (hi - lo) * 0.08; lo -= pad; hi += pad;
      function X(v) { return G.x + (v + HALF) / (2 * HALF) * G.w; } function Y(v) { return G.y + (hi - v) / (hi - lo) * G.h; }
      ctx.fillStyle = t.figPanel; ctx.fillRect(G.x, G.y, G.w, G.h);
      var stp = [0.2, 0.5, 1, 2, 5, 10, 20, 50].filter(function (z) { return (hi - lo) / z <= (G.h < 130 ? 5 : 7); })[0] || 100;
      for (a = Math.ceil(lo / stp) * stp; a <= hi + 1e-9; a += stp) { ln(G.x, Y(a), G.x + G.w, Y(a), Math.abs(a) < 1e-9 ? t.figInk : t.figLine, Math.abs(a) < 1e-9 ? 1.2 : 0.7); lab(Math.abs(a) < 1e-9 ? '0' : sg(a, stp < 1 ? 1 : 0), G.x - 5, Y(a), 'right', t.figInk, false, 11); }
      [-20, -10, 0, 10, 20].forEach(function (v) { ln(X(v), G.y, X(v), G.y + G.h, t.figLine, 0.7); lab(v ? sg(v, 0) : '0', X(v), G.y + G.h + 11, 'center', t.figInk, false, 11); });
      lab('압력원에서 동쪽으로 잰 거리 (km)', G.x + G.w / 2, G.y + G.h + 27, 'center');
      [[1, t.figRed, 2, [8, 4]], [2, t.figGreen, 2, [2, 4]], [3, t.figBlue, 3, []]].forEach(function (q) { ctx.setLineDash(q[3]); ctx.strokeStyle = q[1]; ctx.lineWidth = q[2]; ctx.beginPath(); xs.forEach(function (p, k) { if (k) ctx.lineTo(X(p[0]), Y(p[q[0]])); else ctx.moveTo(X(p[0]), Y(p[q[0]])); }); ctx.stroke(); ctx.setLineDash([]); });
      var lx = G.x; [['실선 d_LOS', t.figBlue], ['파선 솟음 u_U', t.figRed], ['점선 동쪽 u_E', t.figGreen]].forEach(function (q) { lab(q[0], lx, gy - 13, 'left', q[1], true); lx += ctx.measureText(q[0]).width + 14; }); if (!sm) lab('단위 cm', G.x + G.w, gy - 13, 'right', t.figMuted);
      var uu = disp(st.x, 0), dl = los(st.x, 0, s); ln(X(st.x), G.y, X(st.x), G.y + G.h, t.figInk, 1.2, [4, 3]);
      [[uu[2], t.figRed], [uu[0], t.figGreen], [dl, t.figBlue]].forEach(function (q) { ctx.beginPath(); ctx.arc(X(st.x), Y(q[0]), 4.5, 0, 6.29); ctx.fillStyle = q[1]; ctx.fill(); ctx.strokeStyle = t.figPanel; ctx.lineWidth = 1.5; ctx.stroke(); });
      if (st.mark && st.dv) { ctx.beginPath(); ctx.arc(X(pk.x), Y(los(pk.x, 0, s)), 8, 0, 6.29); ctx.strokeStyle = t.figInk; ctx.lineWidth = 2; ctx.stroke(); }
      var c0 = los(0, 0, s); function fr(v) { return st.dv ? ' (무늬 ' + (Math.abs(v) / half).toFixed(Math.abs(v) / half < 1 ? 2 : 1) + '개)' : ' (무늬 없음)'; }
      r0.set(sg(disp(0, 0)[2], 1) + ' cm'); r1.set(sg(c0, 1) + ' cm' + fr(c0)); r2.set(sg(pk.v, 1) + ' cm' + fr(pk.v));
      r3.set('u_U ' + sg(uu[2], 1) + ', u_E ' + sg(uu[0], 1) + ', d_LOS ' + sg(dl, 1) + ' cm'); r4.set('(' + s.map(function (v) { return sg(v, 2); }).join(', ') + ')');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
