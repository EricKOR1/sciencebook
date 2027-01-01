/* 해양학 6 ⑧⑨: 서쪽이 막히고 동쪽으로 열린 만. x 동쪽(막힌 끝 0), y 북쪽(가운데 0).
   η = a1 e^{y/L} cos(kx + ωt) + a2 e^{−y/L} cos(kx − ωt), L = c/f(남반구에서 음수), c = √(gh).
   = A cos ωt + B sin ωt, A = (a1E + a2/E) cos kx, B = (a2/E − a1E) sin kx, E = e^{y/L}. 위상 지연 κ = atan2(B, A).
   무조점: kx = 90°, y0 = (L/2) ln(a2/a1). */
Sims.register('mj-kelvin-amphidrome', {
  title: '두 켈빈파가 만드는 무조점',
  caption: '「움직이기」를 누르고 만조(＋가 큰 곳)가 해안을 따라 어느 쪽으로 도는지 보자. 위도를 남반구로 바꾸면 도는 방향이 뒤집히고, 적도 가까이에서는 점이 사라져 만을 가로지르는 마디선이 된다. 되돌아오는 파를 약하게 하면 무조점이 한쪽 해안으로 밀려난다. ' +
    '단순화: M₂ 하나만 있고 수심과 폭이 고르며, 두 켈빈파만 더했다. 막힌 벽에서 벽을 뚫는 흐름이 곳곳에서 0 이 되지 않으므로 벽 가까이는 이상화이고, 실제로는 벽 둘레의 다른 파가 더해진다. 마찰은 되돌아오는 파의 크기로만 나타냈다. 들어오는 파의 진폭을 만의 가운데에서 1 m 로 두었다. 위도의 크기가 10° 보다 작으면 자전을 무시한다. 지도의 가로와 세로는 축척이 다르다. 가상의 만이며 예보에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-kelvin-amphidrome', OM = 2 * Math.PI / (12.42 * 3600), D = Math.PI / 180;
    var st = { lat: 45, h: 60, W: 200, r: 1, g: 0.15 }, ph = 0, run = false;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.6 : 0.84; }, label: '위에서 본 만의 해면 높이, 무조점, 등조시선과 등조차선, 두 해안의 해면과 검조소의 조위 곡선.' }), ctx = cv.ctx;
    var rC = api.readout('파의 속력 '), rL = api.readout('변형 반지름 '), rX = api.readout('막힌 끝에서 무조점까지 '), rY = api.readout('가운데에서 벗어난 거리 '), rD = api.readout('만조가 도는 방향 ');
    function sl(k, label, a, b, s, f) { return api.slider({ id: ID + '-' + k, label: label, min: a, max: b, step: s, value: st[k], format: f, onInput: function (v) { st[k] = v; draw(); } }); }
    sl('lat', '위도', -60, 60, 1, function (v) { return v === 0 ? '0°' : Math.abs(v) + '°' + (v > 0 ? 'N' : 'S') + (Math.abs(v) < 10 ? '(자전 무시)' : ''); });
    sl('h', '수심', 20, 200, 5, function (v) { return v + ' m'; });
    sl('W', '만의 폭', 50, 400, 10, function (v) { return v + ' km'; });
    sl('r', '되돌아오는 파의 비 a₂/a₁', 0, 1, 0.05, function (v) { return v.toFixed(2); });
    sl('g', '검조소의 자리(막힌 끝에서, 파장에 대한 비)', 0, 0.55, 0.01, function (v) { return v.toFixed(2) + 'λ'; });
    var g0 = api.group(), bP = api.button('움직이기', function () { run = !run; bP.textContent = run ? '멈춤' : '움직이기'; if (run) loop.play(); else loop.pause(); }, { primary: true, parent: g0 });
    api.button('8분의 1 주기 보내기', function () { ph = (Math.round(ph / (Math.PI / 4)) + 1) * Math.PI / 4 % (2 * Math.PI); draw(); }, { parent: g0 });
    function par() { var c = Math.sqrt(9.81 * st.h), rot = Math.abs(st.lat) >= 10, f = 2 * 7.292e-5 * Math.sin(st.lat * D), L = rot ? c / f / 1e3 : Infinity, lam = c * 2 * Math.PI / OM / 1e3; return { c: c, rot: rot, L: L, lam: lam, k: 2 * Math.PI / lam, y0: rot && st.r > 0 ? L / 2 * Math.log(st.r) : null }; }
    function AB(p, x, y) { var E = p.rot ? Math.exp(y / p.L) : 1; return [(E + st.r / E) * Math.cos(p.k * x), (st.r / E - E) * Math.sin(p.k * x)]; }
    function sym(v, d) { var s = v.toFixed(d); return +s === 0 ? (0).toFixed(d) : s.replace('-', '−'); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, p = par(), i, j, n;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function tx(s, x, y, col, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(s, x, y); }
      function ln(q, col, lw, ds) { ctx.beginPath(); q.forEach(function (u, m) { if (m) ctx.lineTo(u[0], u[1]); else ctx.moveTo(u[0], u[1]); }); ctx.setLineDash(ds || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function head(x, y, a, hs, col) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - hs * Math.cos(a - 0.45), y - hs * Math.sin(a - 0.45)); ctx.lineTo(x - hs * Math.cos(a + 0.45), y - hs * Math.sin(a + 0.45)); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      var x0 = small ? 42 : 56, x1 = w - 12, band = 13, y0 = 24 + band, y1 = Math.round(h * (small ? 0.42 : 0.5)), XM = 0.55 * p.lam, HW = st.W / 2;
      var X = function (x) { return x0 + (x1 - x0) * x / XM; }, Y = function (y) { return (y0 + y1) / 2 - (y1 - y0) / 2 * y / HW; };
      var C = Math.cos(ph), S = Math.sin(ph), mx = 0;
      [-HW, HW].forEach(function (y) { for (i = 0; i <= 60; i++) { var q = AB(p, XM * i / 60, y); mx = Math.max(mx, Math.hypot(q[0], q[1])); } });
      /* 해면: 색과 ＋/− 의 크기 */
      var nx = small ? 50 : 88, ny = small ? 20 : 30, cw = (x1 - x0) / nx, ch = (y1 - y0) / ny;
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { var q = AB(p, XM * (i + 0.5) / nx, HW * (1 - 2 * (j + 0.5) / ny)), e = (q[0] * C + q[1] * S) / mx; ctx.globalAlpha = Math.min(1, Math.abs(e)) * 0.62; ctx.fillStyle = e > 0 ? T.figRed : T.figBlue; var ix = Math.round(x0 + i * cw), iy = Math.round(y0 + j * ch); ctx.fillRect(ix, iy, Math.round(x0 + (i + 1) * cw) - ix, Math.round(y0 + (j + 1) * ch) - iy); }
      ctx.globalAlpha = 1;
      var gx = small ? 8 : 14, gy = 4;
      for (j = 0; j < gy; j++) for (i = 0; i < gx; i++) { var xx = XM * (i + 0.5) / gx, yy = HW * (1 - 2 * (j + 0.5) / gy), r = AB(p, xx, yy), v = (r[0] * C + r[1] * S) / mx, L1 = 9 * Math.abs(v); if (L1 < 0.9) continue; var px = X(xx), py = Y(yy); ln([[px - L1, py], [px + L1, py]], T.figInk, 1.7); if (v > 0) ln([[px, py - L1], [px, py + L1]], T.figInk, 1.7); }
      /* 등치선 */
      function contour(fn, ok, col, lw, ds) {
        var i, j, n, Nx = small ? 70 : 120, Ny = 40, V = []; for (j = 0; j <= Ny; j++) { V.push([]); for (i = 0; i <= Nx; i++) V[j].push(fn(XM * i / Nx, HW * (2 * j / Ny - 1))); }
        var segs = []; for (j = 0; j < Ny; j++) for (i = 0; i < Nx; i++) { var c4 = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], hit = []; for (n = 0; n < 4; n++) { var a = c4[n], b = c4[(n + 1) % 4], va = V[a[1]][a[0]], vb = V[b[1]][b[0]]; if ((va < 0) !== (vb < 0)) { var u = va / (va - vb); hit.push([XM * (a[0] + u * (b[0] - a[0])) / Nx, HW * (2 * (a[1] + u * (b[1] - a[1])) / Ny - 1)]); } } for (n = 0; n + 1 < hit.length; n += 2) { var m0 = (hit[n][0] + hit[n + 1][0]) / 2, m1 = (hit[n][1] + hit[n + 1][1]) / 2; if (ok(m0, m1)) segs.push([hit[n], hit[n + 1]]); } }
        /* 토막을 한 줄로 이어야 점선이 제대로 보인다 */
        var at = {}, key = function (v) { return v[0].toFixed(3) + ',' + v[1].toFixed(3); }, L = segs.map(function (s) { return { p: s, used: false }; });
        L.forEach(function (z) { z.p.forEach(function (v) { (at[key(v)] = at[key(v)] || []).push(z); }); });
        function grow(q) { for (;;) { var e = q[q.length - 1], nb = (at[key(e)] || []).filter(function (z) { return !z.used; })[0]; if (!nb) return q; nb.used = true; q.push(key(nb.p[0]) === key(e) ? nb.p[1] : nb.p[0]); } }
        L.forEach(function (z) { if (z.used) return; z.used = true; var q = grow(grow([z.p[0], z.p[1]]).reverse()); ln(q.map(function (v) { return [X(v[0]), Y(v[1])]; }), col, lw, ds); });
        return segs;
      }
      [0.2, 0.4, 0.6, 0.8].forEach(function (F) { contour(function (x, y) { var q = AB(p, x, y); return Math.hypot(q[0], q[1]) - F * mx; }, function () { return true; }, T.figViolet, 1.8, [3, 4]); });
      var node = !p.rot && st.r === 1, lab = [];
      if (!node) for (i = 0; i < 12; i++) (function (k0) {
        var s = contour(function (x, y) { var q = AB(p, x, y); return q[0] * Math.sin(k0) - q[1] * Math.cos(k0); }, function (x, y) { var q = AB(p, x, y); return q[0] * Math.cos(k0) + q[1] * Math.sin(k0) > 0; }, T.figInk, 1);
        if (i % (small ? 3 : 1) === 0 && i % 6 !== 0) { var best = null; s.forEach(function (z) { var d = Math.abs(z[0][1]); if (!best || d > best[2]) best = [z[0][0], z[0][1], d]; }); if (best && best[2] > HW * 0.9) lab.push([best[0], best[1], (12.42 * i / 12).toFixed(1)]); }
      })(i * 30 * D);
      lab.forEach(function (q) { if (X(q[0]) > x0 + 10 && X(q[0]) < x1 - 10) tx(q[2], X(q[0]), Y(q[1]) + (q[1] > 0 ? 9 : -9), T.figInk, 'center', false, 11); });
      /* 뭍 */
      ctx.fillStyle = T.figSoftAmber; ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1; ctx.beginPath(); ctx.rect(x0 - band, y0 - band, x1 - x0 + band, band); ctx.rect(x0 - band, y1, x1 - x0 + band, band); ctx.rect(x0 - band, y0, band, y1 - y0); ctx.fill(); ctx.strokeStyle = T.figAmber; ctx.stroke();
      tx('위가 북쪽, ' + (Math.abs(st.lat) < 10 ? '적도 가까이' : st.lat > 0 ? '북반구' : '남반구'), 8, 12, T.figInk, 'left', true); tx('만조부터 ' + (ph / (2 * Math.PI) * 12.42).toFixed(1) + '시간 (막힌 벽 기준)', x1, 12, T.figInk, 'right', false, 11);
      /* 무조점과 회전 — 회전은 둘레에서 위상 지연을 직접 셈해 판정 */
      var dir = 0, inside = p.y0 !== null && Math.abs(p.y0) < HW, xa = p.lam / 4;
      if (p.y0 !== null) { var k1 = AB(p, xa + 1, p.y0), k2 = AB(p, xa, p.y0 + 1), dd = Math.atan2(k2[1], k2[0]) - Math.atan2(k1[1], k1[0]); dd = Math.atan2(Math.sin(dd), Math.cos(dd)); dir = dd > 0 ? 1 : -1; }   // 동 → 북으로 늦어지면 반시계
      if (inside) {
        var ax = X(xa), ay = Y(p.y0), R = small ? 17 : 24, aa = dir > 0 ? -0.5 : Math.PI + 0.5, ae = dir > 0 ? aa - 4.2 : aa + 4.2; ctx.beginPath(); ctx.arc(ax, ay, R, aa, ae, dir > 0); ctx.strokeStyle = T.figPanel; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 3; ctx.stroke();
        var ta = ae + (dir > 0 ? -Math.PI / 2 : Math.PI / 2); head(ax + R * Math.cos(ae) + 8 * Math.cos(ta), ay + R * Math.sin(ae) + 8 * Math.sin(ta), ta, 12, T.figInk); ctx.beginPath(); ctx.arc(ax, ay, 5, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.stroke(); tx('무조점', ax + R + 9, ay, T.figInk, 'left', true);
      }
      if (node) { ln([[X(xa), y0], [X(xa), y1]], T.figInk, 3); tx('마디선', X(xa) + 8, (y0 + y1) / 2, T.figInk, 'left', true); }
      /* 검조소 */
      var xg = st.g * p.lam; [[HW, '북'], [-HW, '남']].forEach(function (q) { ctx.beginPath(); ctx.rect(X(xg) - 5, Y(q[0]) - 5, 10, 10); ctx.fillStyle = q[0] > 0 ? T.figGreen : T.figAmber; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.stroke(); });
      var sx = p.lam > 1200 ? 200 : 100; for (i = 0; i * sx <= XM; i++) { ln([[X(i * sx), y1 + band], [X(i * sx), y1 + band + 4]], T.figInk, 1); if (!small || i % 2 === 0) tx(String(i * sx), X(i * sx), y1 + band + 12, T.figInk, 'center', false, 11); }
      [-HW, 0, HW].forEach(function (v) { tx(sym(v, 0), x0 - band - 3, Y(v) + (v > 0 ? 6 : v < 0 ? -6 : 0), T.figInk, 'right', false, 11); });
      var yb = y1 + band + 27; tx('막힌 끝에서 동쪽으로 잰 거리 (km)', (x0 + x1) / 2, yb, T.figInk, 'center', false, 11);
      tx(small ? '＋ 높다, − 낮다. 선: 등조시선(시간), 점선: 등조차선' : '＋ 평균보다 높다, − 낮다(클수록 많이). 가는 실선: 등조시선(만조 시각, 시간), 점선: 등조차선(최댓값의 0.2, 0.4, 0.6, 0.8 배)', w / 2, yb + 17, T.figInk, 'center', false, 11);
      /* 아래 두 칸 */
      var t0 = yb + 48, bot = h - 44, bx = small ? [[x0, x1, t0, t0 + (bot - t0 - 56) / 2], [x0, x1, t0 + (bot - t0 + 56) / 2, bot]] : [[x0, w / 2 - 20, t0, bot], [w / 2 + 36, x1, t0, bot]], lim = Math.max(1, Math.ceil(mx * 1.05));
      function frame(b, title, xl) { tx(title, b[0], b[2] - 12, T.figInk, 'left', true); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(b[0], b[2], b[1] - b[0], b[3] - b[2]); [-lim, 0, lim].forEach(function (v) { var yy = (b[2] + b[3]) / 2 - v * (b[3] - b[2]) / 2 / lim; if (!v) ln([[b[0], yy], [b[1], yy]], T.figLine, 1); tx(sym(v, 0), b[0] - 5, yy, T.figInk, 'right', false, 11); }); tx(xl, (b[0] + b[1]) / 2, b[3] + 13, T.figInk, 'center', false, 11); }
      function YY(b, v) { return (b[2] + b[3]) / 2 - v * (b[3] - b[2]) / 2 / lim; }
      var b1 = bx[0], b2 = bx[1]; frame(b1, '지금 두 해안을 따라 본 해면 (m)', '막힌 끝 → 열린 바다'); frame(b2, '두 검조소의 조위 (m)', '시간 (0~12.42시간)');
      [[HW, T.figGreen, null], [-HW, T.figAmber, [7, 4]]].forEach(function (q) {
        var a = [], b = []; for (i = 0; i <= 80; i++) { var z = AB(p, XM * i / 80, q[0]); a.push([b1[0] + (b1[1] - b1[0]) * i / 80, YY(b1, z[0] * C + z[1] * S)]); var g1 = AB(p, xg, q[0]), tt = 2 * Math.PI * i / 80; b.push([b2[0] + (b2[1] - b2[0]) * i / 80, YY(b2, g1[0] * Math.cos(tt) + g1[1] * Math.sin(tt))]); }
        ln(a, q[1], 2.4, q[2]); ln(b, q[1], 2.4, q[2]);
      });
      var xt = b2[0] + (b2[1] - b2[0]) * ph / (2 * Math.PI); ln([[xt, b2[2]], [xt, b2[3]]], T.figInk, 1.5);
      tx('실선: 북쪽 해안, 파선: 남쪽 해안. 네모: 검조소', w / 2, h - 8, T.figInk, 'center', false, 11);
      /* 읽을 거리 */
      rC.set(p.c.toFixed(1) + ' m/s'); rL.set(p.rot ? Math.abs(p.L).toFixed(0) + ' km' : '자전 무시');
      var side = p.y0 === null || Math.abs(p.y0) < 0.5 ? '' : (p.y0 < 0 ? '남쪽' : '북쪽') + ', 들어오는 파의 ' + (p.y0 < 0 ? '왼쪽' : '오른쪽');   // 들어오는 파는 서쪽을 본다
      if (st.r === 0) { rX.set('무조점 없음'); rY.set('–'); rD.set('돌지 않고 지나간다'); }
      else if (!p.rot) { rX.set(node ? xa.toFixed(0) + ' km (마디선)' : '무조점 없음'); rY.set('–'); rD.set('돌지 않는다'); }
      else { rX.set(xa.toFixed(0) + ' km'); rY.set(Math.abs(p.y0).toFixed(0) + ' km' + (side ? '(' + side + ')' : '') + (inside ? '' : ' — 뭍으로 올라감')); rD.set((dir > 0 ? '반시계' : '시계') + ' 방향'); }
    }
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; ph = (ph + 2 * Math.PI * dt / 7) % (2 * Math.PI); draw(); });
    loop.pause(); api.onResize(draw); draw();
  }
});
