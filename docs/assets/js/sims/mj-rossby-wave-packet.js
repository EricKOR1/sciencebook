/* 대기과학 7 ⑦⑧: 로스비파의 위상과 에너지(북반구 베타 면).
   ω = ūk − βk/(k² + l² + F), F = 0(발산 무시) 또는 1/L_R²(L_R = 1000 km), β = 2Ω cosφ/R_E.
   F 는 본문처럼 정지한 바탕(ū = 0)에서만 켠다: 얕은 물에 평균류가 있으면 겉면의 기울기가 분자에 ūF 를 더해 이 식이 아니다.
   c = ω/k, c_gx = ū + β(k² − l² − F)/(k² + l² + F)², c_gy = 2βkl/(k² + l² + F)². */
Sims.register('mj-rossby-wave-packet', {
  title: '로스비파 — 무늬가 가는 쪽과 에너지가 가는 쪽',
  caption: '「움직이기」를 누르고 마루 하나에 붙은 네모 표식과 묶음의 중심(속 찬 점)을 견주어 보자. 평균 서풍을 조금씩 바꾸어 마루가 땅에 대해 멈추는 바람을 찾고, 그때에도 묶음이 움직이는지 보자. 평균 바람을 음수(동풍)로 하면 어떤 파장에서도 마루가 멈추지 않는다. 공기 덩어리는 평균 바람에 실려 가며 처음 위도(파선)의 남북으로 오갈 뿐이다. ' +
    '단순화: 북반구의 한 위도에서 f 가 남북으로 곧게 변한다고 보고(베타 면), 평균 바람은 고르며 진폭은 작다고 둔다. 묶음은 모양을 바꾸지 않고 군속도로 옮긴다고 두어 퍼짐은 보이지 않고, 묶음의 남북 폭은 보기 좋게 고른 것이다. 공기 덩어리의 흔들림은 과장했다. 「변형 반지름 보정」은 공기 기둥의 늘고 줆을 넣은 것으로, 변형 반지름을 1000 km 로 두고 본문의 식대로 정지한 바탕(평균 바람 0)에서만 셈한다. 그래서 켜 두는 동안 평균 바람은 0 에 묶이고, 끄면 앞의 값으로 돌아간다. 원리를 보는 모형이므로 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-rossby-wave-packet', XM = 30000, YH = 5000, DAY = 86400, RATE = 0.5, LYM = 20000;   // 화면 1초 = 0.5일
    var st = { lat: 40, U: 18, lx: 4500, ly: 9000, F: 0 }, U0 = 18, t = 0, xc = 0, yc = 0, crest = null, run = false;
    function calc(lx) {
      var b = 2 * 7.292e-5 * Math.cos(st.lat * Math.PI / 180) / 6.371e6, k = 2 * Math.PI / ((lx || st.lx) * 1e3), l = st.ly > LYM ? 0 : 2 * Math.PI / (st.ly * 1e3), F = st.F ? 1e-12 : 0, Q = k * k + l * l + F;
      return { b: b, k: k, l: l, om: st.U * k - b * k / Q, c: st.U - b / Q, cgx: st.U + b * (k * k - l * l - F) / (Q * Q), cgy: 2 * b * k * l / (Q * Q) };
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.68; }, label: '위에서 본 지도에서 움직이는 로스비파 묶음과, 동서 파장에 따른 위상 속도 곡선.' }), ctx = cv.ctx;
    var rB = api.readout('β '), rR = api.readout('바람에 대한 마루의 속도 c − ū '), rC = api.readout('땅에서 본 마루의 속도 c '), rX = api.readout('동서 군속도 '), rY = api.readout('남북 군속도 ');
    function sl(key, label, min, max, step, f) { return api.slider({ id: ID + '-' + key, label: label, min: min, max: max, step: step, value: st[key], format: f, onInput: function (v) { st[key] = v; reset(); } }); }
    sl('lat', '위도', 20, 70, 1, function (v) { return v + '°N'; });
    var sU = sl('U', '평균 바람 ū(서풍이 양)', -10, 40, 0.2, function (v) { return v.toFixed(1).replace('-', '−') + ' m/s' + (st.F ? '(보정을 켠 동안 0)' : ''); });
    sl('lx', '동서 파장', 2000, 12000, 100, function (v) { return v + ' km'; });
    sl('ly', '남북 파장', 4000, LYM + 100, 100, function (v) { return v > LYM ? '무한대(남북으로 고름)' : v + ' km'; });
    var g0 = api.group(), bF = api.button('변형 반지름 보정(바람 0)', function () { st.F = st.F ? 0 : 1; if (st.F) U0 = st.U; bF.setAttribute('aria-pressed', st.F ? 'true' : 'false'); sU.input.disabled = !!st.F; sU.set(st.F ? 0 : U0); }, { toggle: true, parent: g0 });
    var bP = api.button('움직이기', function () { run = !run; bP.textContent = run ? '멈춤' : '움직이기'; if (run) loop.play(); else loop.pause(); }, { primary: true, parent: g0 });
    api.button('반나절 보내기', function () { step(0.5); draw(); }, { parent: g0 });
    api.button('처음으로', function () { reset(); }, { parent: g0 });
    function sig() { return { x: Math.min(6000, Math.max(3200, 0.9 * st.lx)), y: 2100 }; }
    function reset() { var c = calc(); t = 0; xc = c.cgx > 2 ? 8000 : c.cgx < -2 ? 22000 : 15000; yc = c.cgy > 1 ? -1700 : 0; crest = null; draw(); }
    function phase(c, x, y) { return c.k * x * 1e3 + c.l * y * 1e3 - c.om * t * DAY; }
    function env(x, y, s) { var a = (x - xc) / s.x, b = (y - yc) / s.y; return Math.exp(-(a * a + b * b) / 2); }
    function anchor(c) { var p = phase(c, xc, yc), d = Math.atan2(Math.sin(p), Math.cos(p)); crest = { x: xc - d / c.k / 1e3, y: yc }; }
    function step(d) {
      var c = calc(), s = sig(), q = DAY / 1e3 * d; if (!crest) anchor(c);
      t += d; xc += c.cgx * q; yc += c.cgy * q; crest.x += c.c * q;     // 표식은 한 위도에서 동서로만(동서 자취 속도)
      if (env(crest.x, crest.y, s) < 0.3) anchor(c);
      if (xc > XM + 2500 || xc < -2500 || yc > YH + 600) reset();
    }
    function sg(v, d) { var s = v.toFixed(d); if (+s === 0) return (0).toFixed(d); return (v > 0 ? '+' : '−') + Math.abs(v).toFixed(d); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, c = calc(), s = sig(); if (!crest) anchor(c);
      var x0 = small ? 12 : 54, x1 = w - 12, y0 = 30, mh = small ? h * 0.40 : (x1 - x0) * 2 * YH / XM, ym = y0 + mh / 2;
      var X = function (x) { return x0 + (x1 - x0) * x / XM; }, Y = function (y) { return ym - mh / 2 * y / YH; };
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(str, x, y, col, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(str, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(str, x, y); }
      function ln(p, col, lw, d) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function head(x, y, a, hs, col) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - hs * Math.cos(a - 0.45), y - hs * Math.sin(a - 0.45)); ctx.lineTo(x - hs * Math.cos(a + 0.45), y - hs * Math.sin(a + 0.45)); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      function arrow(ax, ay, dx, dy, col, lw) { var n = Math.hypot(dx, dy), a = Math.atan2(dy, dx), hs = Math.min(lw * 3 + 3, n); if (n < 1) return null; ln([[ax, ay], [ax + dx - Math.cos(a) * hs * 0.8, ay + dy - Math.sin(a) * hs * 0.8]], col, lw); head(ax + dx, ay + dy, a, hs, col); return [ax + dx, ay + dy]; }
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, mh); ctx.clip();
      /* ψ′ 의 등치선(유선): 낱칸에서 잇기 */
      var nx = small ? 90 : 150, ny = small ? 36 : 50, P = [], i, j, lv = [-0.8, -0.55, -0.3, -0.1, 0.1, 0.3, 0.55, 0.8];
      for (j = 0; j <= ny; j++) { P.push([]); for (i = 0; i <= nx; i++) { var xx = XM * i / nx, yy = YH * (2 * j / ny - 1); P[j].push(env(xx, yy, s) * Math.cos(phase(c, xx, yy))); } }
      lv.forEach(function (L) {
        var segs = [], at = {}, key = function (v) { return v[0].toFixed(2) + ',' + v[1].toFixed(2); };
        for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
          var q = [[i, j, P[j][i]], [i + 1, j, P[j][i + 1]], [i + 1, j + 1, P[j + 1][i + 1]], [i, j + 1, P[j + 1][i]]], hit = [];
          for (var e = 0; e < 4; e++) { var a = q[e], b = q[(e + 1) % 4]; if ((a[2] - L) * (b[2] - L) < 0) { var f = a[0] + a[1] < b[0] + b[1] ? [a, b] : [b, a], u = (L - f[0][2]) / (f[1][2] - f[0][2]); hit.push([X(XM * (f[0][0] + u * (f[1][0] - f[0][0])) / nx), Y(YH * (2 * (f[0][1] + u * (f[1][1] - f[0][1])) / ny - 1))]); } }
          for (e = 0; e + 1 < hit.length; e += 2) { var sgm = { p: [hit[e], hit[e + 1]], used: false }; segs.push(sgm); sgm.p.forEach(function (v) { (at[key(v)] = at[key(v)] || []).push(sgm); }); }
        }
        /* 토막을 한 줄로 이어야 파선이 제대로 보인다 */
        function grow(line) { for (;;) { var end = line[line.length - 1], nb = (at[key(end)] || []).filter(function (z) { return !z.used; })[0]; if (!nb) return line; nb.used = true; line.push(key(nb.p[0]) === key(end) ? nb.p[1] : nb.p[0]); } }
        segs.forEach(function (z) { if (z.used) return; z.used = true; var line = grow([z.p[0], z.p[1]]); line = grow(line.reverse()); ln(line, L > 0 ? T.figRed : T.figBlue, Math.abs(L) > 0.5 ? 1.9 : 1.4, L < 0 ? [6, 4] : []); });
      });
      ctx.setLineDash([]); ln([[x0, ym], [x1, ym]], T.figInk, 1.2, [7, 5]);
      /* 소용돌이: ψ′ 마루는 시계(ζ′ < 0), 골은 반시계(ζ′ > 0) — 묶음 중심의 조금 북쪽에서, 같은 위상의 선 위에 */
      var n0 = phase(c, xc, yc) / Math.PI, gap = Math.PI / c.k / 1e3 * (x1 - x0) / XM, rr = Math.min(small ? 9 : 13, 0.36 * gap), hv = Math.max(4.5, 0.72 * rr);
      for (i = Math.ceil(n0 - 6); i <= n0 + 6; i++) {
        var dv = (small ? 2000 : 1700) / (1 + 0.5 * c.l * c.l / (c.k * c.k)), yv = yc + dv, xv = xc + (i - n0) * Math.PI / c.k / 1e3 - c.l * dv / c.k; if (env(xc + (i - n0) * Math.PI / c.k / 1e3, yc, s) < 0.33) continue;
        var cw = i % 2 === 0, cx = X(xv), cy = Y(yv), a0 = cw ? -2.2 : 2.2 + Math.PI, a1 = cw ? 1.45 : -1.45 + Math.PI, ta = a1 + (cw ? Math.PI / 2 : -Math.PI / 2);
        ctx.beginPath(); ctx.arc(cx, cy, rr, a0, a1, !cw); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.8; ctx.stroke(); head(cx + rr * Math.cos(a1) + hv * 0.9 * Math.cos(ta), cy + rr * Math.sin(a1) + hv * 0.9 * Math.sin(ta), ta, hv, T.figInk);
        if (!small && gap > 38) tx(cw ? '시계' : '반시계', cx, cy - rr - 9, T.figInk, 'center', false, 11);
      }
      /* 공기 덩어리: 평균 자리는 바람을 타고, 남북 변위는 ψ′ 와 같은 위상(ω̂ < 0) */
      var sp = 1500, off = ((st.U * t * DAY / 1e3) % sp + sp) % sp;
      for (i = -1; i <= XM / sp; i++) { var xp = i * sp + off, yp = 900 * env(xp, 0, s) * Math.cos(phase(c, xp, 0)); ctx.beginPath(); ctx.arc(X(xp), Y(yp), small ? 2.8 : 4, 0, 7); ctx.fillStyle = T.figGreen; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 0.9; ctx.stroke(); }
      var sc = (x1 - x0) / XM * 130, pg = arrow(X(xc), Y(yc), c.cgx * sc, -c.cgy * sc, T.figRed, 4), cyq = Y(crest.y) + (small ? 16 : 24);
      ln([[X(crest.x), Y(crest.y)], [X(crest.x), cyq]], T.figInk, 1.2); var pc = arrow(X(crest.x), cyq, c.c * sc, 0, T.figInk, 3);
      ctx.beginPath(); ctx.arc(X(xc), Y(yc), small ? 5 : 6.5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = T.figPaper; ctx.fillRect(X(crest.x) - 5, cyq - 5, 10, 10); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.strokeRect(X(crest.x) - 5, cyq - 5, 10, 10);
      ctx.restore();
      function lab(p, str, col, dx, dy) { ctx.font = 'bold 12px ' + T.fontBody; var ww = ctx.measureText(str).width, lft = dx < 0; var x = p[0] + dx - (lft ? ww : 0); x = Math.max(x0 + 4, Math.min(x1 - ww - 4, x)); tx(str, x, Math.max(y0 + 10, Math.min(y0 + mh - 10, p[1] + dy)), col, 'left', true); }
      var stop = Math.abs(c.c) < 0.05;
      if (X(xc) > x0 && X(xc) < x1) lab(pg || [X(xc), Y(yc)], '군속도(에너지)', T.figRed, c.cgx < 0 ? -6 : 6, -10);
      lab(pc || [X(crest.x), cyq], stop ? '마루: 멈춤' : '위상(마루)', T.figInk, c.c < 0 ? -8 : 10, 12);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x0, y0, x1 - x0, mh);
      for (i = 0; i <= 30000; i += small ? 10000 : 5000) { ln([[X(i), y0 + mh], [X(i), y0 + mh + 4]], T.figInk, 1); tx(String(i), Math.max(x0 + 2, Math.min(x1 - 16, X(i))), y0 + mh + 13, T.figInk, 'center', false, 11); }
      if (!small) [-4000, -2000, 0, 2000, 4000].forEach(function (v) { ln([[x0 - 4, Y(v)], [x0, Y(v)]], T.figInk, 1); tx(String(v).replace('-', '−'), x0 - 7, Y(v), T.figInk, 'right', false, 11); });
      tx(small ? '북반구, 위가 북쪽' : '북반구 지도(위가 북쪽). 파선: 처음 위도 ' + st.lat + '°N. 세로는 남북 거리(km)', x0, 14, T.figInk, 'left', true, 12); tx('지난 시간 ' + t.toFixed(1) + '일', x1, 14, T.figInk, 'right', true, 12);
      var yb = y0 + mh + 29; tx('서 ← 동서 거리(km) → 동', (x0 + x1) / 2, yb, T.figInk, 'center', false, 11);
      var L1 = '실선: 시계 방향(마루), 파선: 반시계 방향(골)', L2 = '네모: 마루 하나의 표식, 큰 점: 묶음의 중심, 작은 점: 공기 덩어리';
      if (small) { tx(L1, x0, yb + 18, T.figInk, 'left', false, 11); tx('네모: 마루의 표식, 큰 점: 묶음, 작은 점: 공기 덩어리', x0, yb + 34, T.figInk, 'left', false, 11); } else tx(L1 + '. ' + L2, (x0 + x1) / 2, yb + 18, T.figInk, 'center', false, 12);
      /* 분산 곡선 c(동서 파장) */
      var qx0 = small ? 42 : 54, qy0 = yb + (small ? 72 : 52), qy1 = h - 36, lo = -60, hi = 40, QX = function (v) { return qx0 + (x1 - qx0) * (v - 2000) / 10000; }, QY = function (v) { return qy1 - (qy1 - qy0) * (v - lo) / (hi - lo); };
      tx(small ? '땅에서 본 마루의 속도 c (m/s, 동쪽이 양)' : '땅에서 본 마루의 속도 c (m/s, 동쪽이 양) — 위도와 남북 파장은 지금 값', small ? 12 : qx0, qy0 - 14, T.figInk, 'left', true, small ? 11 : 12);
      [-60, -40, -20, 0, 20, 40].forEach(function (v) { ln([[qx0, QY(v)], [x1, QY(v)]], v === 0 ? T.figInk : T.figLine, v === 0 ? 1.4 : 0.6); tx(String(v).replace('-', '−'), qx0 - 5, QY(v), T.figInk, 'right', false, 11); });
      for (i = 2000; i <= 12000; i += 2000) { ln([[QX(i), qy1], [QX(i), qy1 + 4]], T.figInk, 1); tx(String(i), Math.min(x1 - 14, QX(i)), qy1 + 13, T.figInk, 'center', false, 11); }
      tx('동서 파장 (km)', (qx0 + x1) / 2, qy1 + 27, T.figInk, 'center', false, 11);
      ctx.save(); ctx.beginPath(); ctx.rect(qx0, qy0, x1 - qx0, qy1 - qy0); ctx.clip();
      ln([[qx0, QY(st.U)], [x1, QY(st.U)]], T.figTeal, 1.6, [7, 4]); var cu = []; for (i = 2000; i <= 12000; i += 50) cu.push([QX(i), QY(calc(i).c)]); ln(cu, T.figRed, 2.6); ctx.restore();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(qx0, qy0, x1 - qx0, qy1 - qy0);
      tx('파선: 평균 바람 ū', x1 - 6, QY(st.U) + (st.U > 30 || st.U < 3 ? 10 : -10), T.figTeal, 'right', true, 11);
      var pv = Math.max(lo, Math.min(hi, c.c)); ctx.beginPath(); ctx.arc(QX(st.lx), QY(pv), 6, 0, 7); ctx.fillStyle = T.figPaper; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.4; ctx.stroke();
      if (pv !== c.c) tx('눈금 밖', QX(st.lx) + (st.lx > 9000 ? -10 : 10), QY(pv) - 12, T.figInk, st.lx > 9000 ? 'right' : 'left', true, 11);
      rB.set((c.b * 1e11).toFixed(2) + ' × 10⁻¹¹ m⁻¹s⁻¹'); rR.set(sg(c.c - st.U, 1) + ' m/s (서쪽)'); rC.set(stop ? '0.0 m/s (멈춤)' : sg(c.c, 1) + ' m/s' + (c.c > 0 ? ' (동쪽)' : ' (서쪽)'));
      rX.set(sg(c.cgx, 1) + ' m/s' + (Math.abs(c.cgx) < 0.05 ? '' : c.cgx > 0 ? ' (동쪽)' : ' (서쪽)')); rY.set(sg(c.cgy, 1) + ' m/s' + (c.cgy > 0.05 ? ' (북쪽)' : ''));
    }
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; step(dt * RATE); draw(); });
    loop.pause(); api.onResize(draw); reset();
  }
});
