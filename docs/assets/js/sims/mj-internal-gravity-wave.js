/* 대기과학 7 ③: 내부 중력파의 위상과 군속도(동서 연직 단면).
   고유 각진동수 ω̂ = ±Nk/K (k > 0, K² = k² + m²), 땅에서 본 ω = ūk + ω̂.
   c_x = ω/k, c_z = ω/m, c_gx = ū ± Nm²/K³, c_gz = ∓Nkm/K³ (위 부호: 바람에 대해 동쪽으로 가는 파). */
Sims.register('mj-internal-gravity-wave', {
  title: '내부 중력파 — 마루가 가는 쪽과 에너지가 가는 쪽',
  caption: '「움직이기」를 누르고 마루 하나에 붙은 네모 표식과 묶음의 중심(속 찬 점)이 어느 쪽으로 가는지 견주어 보자. 에너지의 방향을 위에서 아래로 바꾸면 마루 선의 기울기와 연직 위상 속도의 부호가 함께 뒤집힌다. 바람이 0 이면 마루의 연직 이동은 언제나 에너지와 반대이다. 수평 파장을 줄이고 연직 파장을 늘리면 마루 선이 곧게 서고, 공기에서 본 주기가 부력 진동의 주기 2π/N 에 다가간다. ' +
    '단순화: N 과 바람은 높이에 따라 고르고, 회전과 밀도의 감소(진폭이 커지는 것)는 넣지 않았다. 묶음은 모양을 바꾸지 않고 군속도로 옮긴다고 두어 퍼짐은 보이지 않는다. 세로를 가로보다 크게 늘려 그려 위상 화살표가 마루에 수직으로 보이지 않으며, 공기 덩어리의 흔들림은 과장했다. 화살표는 방향만 나타낸다. 원리를 보는 모형이므로 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-internal-gravity-wave', XM = 120, ZM = 20, RATE = 360;   // 화면 1초 = 실제 6분
    var st = { N: 0.015, lx: 30, lz: 6, up: 1, east: 1, U: 0 }, t = 0, xc = 0, zc = 0, crest = null, run = false;
    function calc() {
      var k = 2 * Math.PI / (st.lx * 1e3), M = 2 * Math.PI / (st.lz * 1e3), K = Math.sqrt(k * k + M * M);
      var s = st.east, m = -s * st.up * M;                       // c_gz = −sNkm/K³ 의 부호가 st.up 이 되게
      var oh = s * st.N * k / K, om = st.U * k + oh;
      return { k: k, m: m, K: K, oh: oh, om: om, cx: om / k, cz: om / m, cgx: st.U + s * st.N * m * m / (K * K * K), cgz: -s * st.N * k * m / (K * K * K) };
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.46; }, label: '동서 연직 단면에서 움직이는 내부 중력파 묶음. 마루 선, 위상 화살표, 군속도 화살표, 마루 선을 따라 오가는 공기 덩어리.' }), ctx = cv.ctx;
    var rP = api.readout('공기에서 본 주기 '), rB = api.readout('부력 진동 주기 2π/N '), rG = api.readout('땅에서 본 주기 '), rX = api.readout('동서 위상 속도 '), rZ = api.readout('연직 위상 속도 '), rGX = api.readout('동서 군속도 '), rGZ = api.readout('연직 군속도 ');
    function sl(key, label, min, max, step, f) { api.slider({ id: ID + '-' + key, label: label, min: min, max: max, step: step, value: st[key], format: f, onInput: function (v) { st[key] = v; reset(); } }); }
    sl('N', '부력 진동수 N', 0.005, 0.025, 0.001, function (v) { return v.toFixed(3) + ' /s'; });
    sl('lx', '수평 파장', 5, 50, 1, function (v) { return v + ' km'; });
    sl('lz', '연직 파장', 2, 15, 0.5, function (v) { return v.toFixed(1) + ' km'; });
    sl('U', '바람(서풍이 양)', -20, 20, 1, function (v) { return String(v).replace('-', '−') + ' m/s'; });
    var g1 = api.group(), bU = api.button('에너지 위로', function () { st.up = 1; sync(); }, { toggle: true, parent: g1 }), bD = api.button('에너지 아래로', function () { st.up = -1; sync(); }, { toggle: true, parent: g1 });
    var g2 = api.group(), bE = api.button('바람에 대해 동쪽으로', function () { st.east = 1; sync(); }, { toggle: true, parent: g2 }), bW = api.button('바람에 대해 서쪽으로', function () { st.east = -1; sync(); }, { toggle: true, parent: g2 });
    var g3 = api.group(), bP = api.button('움직이기', function () { run = !run; bP.textContent = run ? '멈춤' : '움직이기'; if (run) loop.play(); else loop.pause(); }, { primary: true, parent: g3 });
    api.button('5분 보내기', function () { step(300); draw(); }, { parent: g3 });
    api.button('처음으로', function () { reset(); }, { parent: g3 });
    function sync() { bU.setAttribute('aria-pressed', st.up > 0); bD.setAttribute('aria-pressed', st.up < 0); bE.setAttribute('aria-pressed', st.east > 0); bW.setAttribute('aria-pressed', st.east < 0); reset(); }
    function sig() { return { x: Math.min(22, Math.max(9, 0.75 * st.lx)), z: Math.min(4.5, Math.max(2.6, 0.7 * st.lz)) }; }
    function reset() { var c = calc(); t = 0; xc = c.cgx > 0.3 ? 34 : c.cgx < -0.3 ? 86 : 60; zc = st.up > 0 ? 5.5 : 14.5; crest = null; draw(); }
    function phase(c, x, z) { return c.k * x * 1e3 + c.m * z * 1e3 - c.om * t; }
    function env(x, z, s) { var a = (x - xc) / s.x, b = (z - zc) / s.z; return Math.exp(-(a * a + b * b) / 2); }
    function anchor(c) { var p = phase(c, xc, zc), d = Math.atan2(Math.sin(p), Math.cos(p)); crest = { x: xc - d * c.k / (c.K * c.K) / 1e3, z: zc - d * c.m / (c.K * c.K) / 1e3 }; }
    function step(dt) {
      var c = calc(), s = sig(); if (!crest) anchor(c);
      t += dt; xc += c.cgx * dt / 1e3; zc += c.cgz * dt / 1e3;
      crest.x += c.om * c.k / (c.K * c.K) * dt / 1e3; crest.z += c.om * c.m / (c.K * c.K) * dt / 1e3;
      if (env(crest.x, crest.z, s) < 0.3 || crest.z < 2 || crest.z > ZM - 2) anchor(c);
      if (xc > XM + 8 || xc < -8 || zc > ZM + 1.5 || zc < -1.5) reset();
    }
    function sg(v, d) { var s = v.toFixed(d); if (+s === 0) return (0).toFixed(d); return (v > 0 ? '+' : '−') + Math.abs(v).toFixed(d); }
    function per(w) { if (Math.abs(w) < 1e-7) return '없음(멈춘 파동)'; var m = 2 * Math.PI / Math.abs(w) / 60; return m >= 600 ? (m / 60).toFixed(0) + '시간' : m < 20 ? m.toFixed(1) + '분' : m.toFixed(0) + '분'; }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, c = calc(), s = sig(); if (!crest) anchor(c);
      var x0 = 42, x1 = w - 12, y0 = 30, y1 = h - (small ? 84 : 62), X = function (x) { return x0 + (x1 - x0) * x / XM; }, Y = function (z) { return y1 - (y1 - y0) * z / ZM; };
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(str, x, y, col, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(str, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(str, x, y); }
      function ln(p, col, lw, d) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function arrow(ax, ay, dx, dy, L, col, lw) { var n = Math.hypot(dx, dy); if (n < 1e-9) return null; dx /= n; dy /= n; var bx = ax + dx * L, by = ay + dy * L, a = Math.atan2(dy, dx), hs = lw * 3 + 3; ln([[ax, ay], [bx - dx * hs * 0.8, by - dy * hs * 0.8]], col, lw); ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - hs * Math.cos(a - 0.45), by - hs * Math.sin(a - 0.45)); ctx.lineTo(bx - hs * Math.cos(a + 0.45), by - hs * Math.sin(a + 0.45)); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); return [bx, by]; }
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
      /* 마루 쪽 띠(cos > 0) 를 칠한다 */
      var px = 4, gx, gy;
      ctx.fillStyle = T.figBlue;
      for (gx = x0; gx < x1; gx += px) for (gy = y0; gy < y1; gy += px) {
        var xx = (gx + px / 2 - x0) / (x1 - x0) * XM, zz = (y1 - gy - px / 2) / (y1 - y0) * ZM, e = env(xx, zz, s); if (e < 0.05) continue;
        var v = e * Math.cos(phase(c, xx, zz)); if (v > 0.04) { ctx.globalAlpha = Math.min(0.6, 0.6 * v); ctx.fillRect(gx, gy, px, px); }
      }
      ctx.globalAlpha = 1;
      /* 마루 선(실선)·골 선(점선): z = (ωt + nπ − kx)/m */
      var n0 = phase(c, xc, zc) / Math.PI, i, j;
      for (i = Math.ceil(n0 - 14); i <= n0 + 14; i++) {
        var seg = []; for (j = 0; j <= 160; j++) { var xq = xc + (j / 80 - 1) * 2.3 * s.x, zq = (i * Math.PI + c.om * t - c.k * xq * 1e3) / c.m / 1e3; if (env(xq, zq, s) > 0.18) seg.push([X(xq), Y(zq)]); }
        if (seg.length > 1) ln(seg, T.figBlue, i % 2 === 0 ? 2.4 : 1.3, i % 2 === 0 ? [] : [3, 5]);
      }
      /* 공기 덩어리: 평균 자리는 바람을 타고, 마루 선을 따라 오간다. w′ 의 위상을 cos 로 두면 변위는 −sin(φ)/ω̂ 꼴 */
      var ex = -c.m / c.K, ez = c.k / c.K, S = 4.2, sp = 10, nx = XM / sp + 2;
      [3.5, 8, 12.5, 17].forEach(function (z, r) {
        for (i = -1; i < nx; i++) {
          var off = ((st.U * t / 1e3) % sp + sp) % sp, xm = i * sp + off + (r % 2) * sp / 2, E = env(xm, z, s), q = -Math.sin(phase(c, xm, z)) * (c.oh > 0 ? 1 : -1) * S * E;
          if (E > 0.12) ln([[X(xm - ex * S * E), Y(z - ez * S * E)], [X(xm + ex * S * E), Y(z + ez * S * E)]], T.figGreen, 1.3);
          ctx.beginPath(); ctx.arc(X(xm + ex * q), Y(z + ez * q), 3.6, 0, 7); ctx.fillStyle = T.figGreen; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 0.9; ctx.stroke();
        }
      });
      /* 화살표: 화면(자료 좌표)에서의 방향 */
      var sx = (x1 - x0) / XM, sz = (y1 - y0) / ZM, LA = small ? 62 : 92;
      var pg = arrow(X(xc), Y(zc), c.cgx * sx, -c.cgz * sz, LA, T.figRed, 4.5);
      var still = Math.abs(c.cx) < 0.05, pp = still ? null : arrow(X(crest.x), Y(crest.z), c.om * c.k * sx, -c.om * c.m * sz, LA * 0.62, T.figInk, 3);
      ctx.restore();
      ctx.beginPath(); ctx.arc(X(xc), Y(zc), 6, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = T.figPaper; ctx.fillRect(X(crest.x) - 5.5, Y(crest.z) - 5.5, 11, 11); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.strokeRect(X(crest.x) - 5.5, Y(crest.z) - 5.5, 11, 11);
      function lab(p, str, col, dy) { if (!p) return; ctx.font = 'bold 12px ' + T.fontBody; var ww = ctx.measureText(str).width / 2; tx(str, Math.max(x0 + ww + 4, Math.min(x1 - ww - 4, p[0])), Math.max(y0 + 10, Math.min(y1 - 10, p[1] + dy)), col, 'center', true); }
      lab(pg, '군속도(에너지)', T.figRed, c.cgz > 0 ? -13 : 13); lab(pp, '위상(마루)', T.figInk, -c.om * c.m > 0 ? 13 : -13); if (still) lab([X(crest.x), Y(crest.z)], '마루는 멈춤', T.figInk, 18);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      for (i = 0; i <= 20; i += 5) { ln([[x0 - 4, Y(i)], [x0, Y(i)]], T.figInk, 1); tx(String(i), x0 - 7, Y(i), T.figInk, 'right', false, 11); }
      for (i = 0; i <= 120; i += small ? 40 : 20) { ln([[X(i), y1], [X(i), y1 + 4]], T.figInk, 1); tx(String(i), X(i), y1 + 13, T.figInk, 'center', false, 11); }
      tx('높이(km)', 6, 14, T.figInk, 'left', false, 11); tx('서 ← 수평 거리(km) → 동', (x0 + x1) / 2, y1 + 29, T.figInk, 'center', false, 11);
      tx('지난 시간 ' + (t / 60).toFixed(0) + '분', x1, 14, T.figInk, 'right', true, 12);
      if (st.U !== 0) { var wa = arrow(small ? 90 : 130, 14, st.U, 0, 14 + Math.abs(st.U) * 1.6, T.figTeal, 2.4); tx('바람', wa[0] + (st.U > 0 ? 8 : 14 + Math.abs(st.U) * 1.6 + 8), 14, T.figTeal, 'left', true, 12); }
      var L1 = '굵은 실선: 마루, 점선: 골, 네모: 마루 하나의 표식', L2 = '속 찬 큰 점: 묶음의 중심, 작은 점: 공기 덩어리';
      if (small) { tx(L1, x0 - 30, y1 + 50, T.figInk, 'left', false, 11); tx(L2, x0 - 30, y1 + 68, T.figInk, 'left', false, 11); } else tx(L1 + '. ' + L2, (x0 + x1) / 2, y1 + 49, T.figInk, 'center', false, 12);
      rP.set(per(c.oh)); rB.set(per(st.N)); rG.set(per(c.om)); rX.set(sg(c.cx, 1) + ' m/s' + (still ? '' : c.cx > 0 ? ' (동쪽)' : ' (서쪽)')); rZ.set(still ? '0.0 m/s' : sg(c.cz, 1) + ' m/s' + (Math.abs(c.cz) < 0.05 ? '' : c.cz > 0 ? ' (위로)' : ' (아래로)'));
      rGX.set(sg(c.cgx, 1) + ' m/s' + (Math.abs(c.cgx) < 0.05 ? '' : c.cgx > 0 ? ' (동쪽)' : ' (서쪽)')); rGZ.set(sg(c.cgz, 1) + ' m/s' + (Math.abs(c.cgz) < 0.05 ? '' : c.cgz > 0 ? ' (위로)' : ' (아래로)'));
    }
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; step(dt * RATE); draw(); });
    loop.pause(); api.onResize(draw); sync();
  }
});
