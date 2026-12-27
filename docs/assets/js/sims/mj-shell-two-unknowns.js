/* 지구화학 5 껍데기 하나, 미지수 둘(⑭·⑮): t = 16.9 − 4.2x + 0.13x², Δ₄₇ = 0.0391×10⁶/T² + 0.154 */
Sims.register('mj-shell-two-unknowns', {
  title: '껍데기 하나, 미지수 둘',
  caption: '수온은 그대로 두고 빙상이나 강물만 바꾸어 보자. 껍데기의 δ¹⁸O 가 달라지므로, 물을 0 ‰ 로 가정하고 읽은 온도는 실제 수온에서 벗어난다. 고체 안의 짝만 보는 Δ₄₇ 로 읽은 온도는 수온과 같은 채로 있다. 얼음과 강물이 서로 반대쪽으로 어긋나게 하는 것도 확인해 보자. ' +
    '단순화: 껍데기는 물과 평형에서 자랐고 묻힌 뒤에도 변하지 않았다고 본다. 얼음은 −35 ‰, 강물은 −8 ‰, 바다의 평균 깊이는 3700 m 로 두었고 물의 산소는 직선으로 섞인다. 측정 오차는 넣지 않았다(실제로 Δ₄₇ 로 읽은 온도는 몇 ℃ 의 오차를 가진다). 위의 단면은 모식이다.',
  init: function (api) {
    var ID = 'mj-shell-two-unknowns', st = { t: 20, s: 0, f: 0.2 };
    function tOf(x) { return 16.9 - 4.2 * x + 0.13 * x * x; }
    function xOf(t) { return (4.2 - Math.sqrt(4.2 * 4.2 - 4 * 0.13 * (16.9 - t))) / 0.26; }
    function calc() {
      var sea = 35 * st.s / (3700 - st.s), dw = (1 - st.f) * sea + st.f * -8, x = xOf(st.t), dc = x + dw, T = st.t + 273.15, D = 0.0391e6 / (T * T) + 0.154;
      return { sea: sea, dw: dw, x: x, dc: dc, D: D, t0: tOf(dc), t47: Math.sqrt(0.0391e6 / (D - 0.154)) - 273.15 };
    }
    function n(v, k) { var s = Math.abs(v).toFixed(k); return (+s === 0 ? '' : v < 0 ? '−' : '+') + s; }
    function m(v) { return v.toFixed(1).replace('-', '−'); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.3 : 0.86; }, label: '위는 빙상과 강이 이어진 바다의 단면과 껍데기, 아래 왼쪽은 온도에 따른 껍데기 δ¹⁸O 곡선 둘, 아래 오른쪽은 물을 0 ‰ 로 가정해 읽은 온도와 Δ₄₇ 로 읽은 온도의 막대.' });
    var ctx = cv.ctx;
    var r1 = api.readout('물의 δ¹⁸O '), r2 = api.readout('껍데기 δ¹⁸O '), r3 = api.readout('Δ₄₇ '), r4 = api.readout('물을 0 ‰ 로 가정한 온도 '), r5 = api.readout('Δ₄₇ 로 읽은 온도 ');
    api.slider({ id: ID + '-t', label: '실제 수온', min: 0, max: 35, step: 0.1, value: 20, format: function (v) { return v.toFixed(1) + ' ℃'; }, onInput: function (v) { st.t = v; draw(); } });
    var sS = api.slider({ id: ID + '-s', label: '빙상이 가둔 물(해수면 하강)', min: 0, max: 130, step: 1, value: 0, format: function (v) { return v + ' m'; }, onInput: function (v) { st.s = v; draw(); } });
    var sF = api.slider({ id: ID + '-f', label: '섞인 강물의 몫', min: 0, max: 50, step: 1, value: 20, format: function (v) { return v + ' %'; }, onInput: function (v) { st.f = v / 100; draw(); } });
    api.button('얼음도 강물도 없음', function () { sS.set(0); sF.set(0); });
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, c = calc(), i;
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      function tx(q, x, y, col, a, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = a || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(q, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(q, x, y); }
      function ln(a, col, lw, dash) { ctx.beginPath(); a.forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(dash || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function shape(a, f, s) { ctx.beginPath(); a.forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); if (s) { ctx.strokeStyle = s; ctx.lineWidth = 1.4; ctx.stroke(); } }
      function dot(x, y, f) { ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; ctx.stroke(); }
      /* ── 위: 빙상 – 바다 – 강 ── */
      var L = 12, W = w - 24, T = 10, H = small ? 180 : h * 0.33, X = function (u) { return L + W * u; }, base = T + H * 0.42, sl = base + st.s / 130 * H * 0.16;
      ctx.save(); ctx.beginPath(); ctx.rect(L, T, W, H); ctx.clip(); ctx.fillStyle = t.figPanel; ctx.fillRect(L, T, W, H);
      shape([[X(0.24), sl], [X(0.86), sl], [X(0.86), T + H], [X(0.24), T + H]], t.figSoftBlue, null); ln([[X(0.24), sl], [X(0.86), sl]], t.figBlue, 2);
      ln([[X(0.27), base], [X(0.8), base]], t.figMuted, 1, [4, 4]);
      if (st.f > 0) { ctx.globalAlpha = 0.55; shape([[X(0.8), sl], [X(0.8 - 0.75 * st.f), sl], [X(0.78), sl + H * 0.16]], t.figTeal, null); ctx.globalAlpha = 1; }
      shape([[X(0), base - 8], [X(0.27), base - 8], [X(0.33), base + H * 0.22], [X(0.42), T + H * 0.88], [X(0.6), T + H * 0.9], [X(0.7), base + H * 0.24], [X(0.78), base - 6], [X(1), base - H * 0.16], [X(1), T + H + 4], [X(0), T + H + 4]], t.figSoftAmber, t.figInk);
      if (st.s > 0) { var ih = H * 0.34 * Math.sqrt(st.s / 130), a = [[X(0), base - 8]]; for (i = 0; i <= 20; i++) a.push([X(0.25 * i / 20), base - 8 - ih * Math.sqrt(Math.max(0, 1 - Math.pow(i / 20, 2)))]); shape(a, t.figSoftViolet, t.figViolet); }
      tx(st.s > 0 ? '빙상 −35 ‰' : '빙상 없음', X(0.02), base + 12, t.figInk, 'left', true, 12);
      if (st.f > 0) { ln([[X(1), base - H * 0.16 - 2], [X(0.785), base - 8]], t.figTeal, 2 + 14 * st.f); }
      tx(st.f > 0 ? '강물 −8 ‰' : '강물 없음', X(0.985), base + 16, t.figInk, 'right', true, 12);
      /* 껍데기 */
      var sx = X(0.51), sy = T + H * 0.83; ctx.beginPath(); ctx.arc(sx, sy, 15, Math.PI, 0); ctx.closePath(); ctx.fillStyle = t.figSoftRed; ctx.fill(); ctx.strokeStyle = t.figRed; ctx.lineWidth = 2; ctx.stroke(); for (i = 1; i < 6; i++) ln([[sx, sy], [sx - 15 * Math.cos(Math.PI * i / 6), sy - 15 * Math.sin(Math.PI * i / 6)]], t.figRed, 1);
      ctx.restore(); ctx.strokeStyle = t.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, T, W, H);
      tx((small ? '물 ' : '껍데기가 자란 물 ') + n(c.dw, 2) + ' ‰', X(0.52), sl + 17, t.figBlue, 'center', true, 13); tx('실제 수온 ' + m(st.t) + ' ℃', X(0.52), T + 15, t.figInk, 'center', true, 13);
      /* ── 아래 왼쪽: δ(껍데기)–온도 ── */
      var gt = T + H + 42, gH = small ? (h - gt - 128) * 0.55 : h - gt - 44, gW = small ? w - 58 - 12 : w * 0.56 - 66, gL = 56, gx = function (v) { return gL + gW * (v + 5) / 65; }, gy = function (v) { return gt + gH * (7 - v) / 16; };
      ctx.fillStyle = t.figPanel; ctx.fillRect(gL, gt, gW, gH);
      [0, 10, 20, 30, 40, 50, 60].forEach(function (v) { ln([[gx(v), gt], [gx(v), gt + gH]], t.figLine, 0.6); tx(String(v), gx(v), gt + gH + 11, t.figInk, 'center', false, 11); });
      [-8, -6, -4, -2, 0, 2, 4, 6].forEach(function (v) { ln([[gL, gy(v)], [gL + gW, gy(v)]], t.figLine, 0.6); tx(n(v, 0), gL - 5, gy(v), t.figInk, 'right', false, 11); });
      function cur(dw) { var a = [], v; for (v = -5; v <= 60; v += 0.5) { var y = xOf(v) + dw; if (y <= 7 && y >= -9) a.push([gx(v), gy(y)]); } return a; }
      ln(cur(0), t.figInk, 2, [7, 4]); ln(cur(c.dw), t.figBlue, 2.6);
      ln([[gx(st.t), gt + gH], [gx(st.t), gy(c.dc)]], t.figBlue, 1.4, [3, 3]); ln([[gx(st.t), gy(c.dc)], [gx(c.t0), gy(c.dc)]], t.figRed, 2); ln([[gx(c.t0), gy(c.dc)], [gx(c.t0), gt + gH]], t.figRed, 1.4, [3, 3]);
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(gL, gt, gW, gH);
      dot(gx(c.t0), gy(c.dc), t.figRed); dot(gx(st.t), gy(c.dc), t.figBlue);
      tx('껍데기 δ¹⁸O (‰ VPDB)', gL - 42, gt - 14, t.figInk, 'left', true, 12); tx('물의 온도 (℃)', gL + gW / 2, gt + gH + 28, t.figInk, 'center', false, 12);
      var kx = gL + gW - 142, ky = gt + 15; ln([[kx, ky], [kx + 26, ky]], t.figInk, 2, [7, 4]); tx('물 0 ‰ 로 가정', kx + 32, ky, t.figInk, 'left', false, 12); ln([[kx, ky + 19], [kx + 26, ky + 19]], t.figBlue, 2.6); tx('실제의 물', kx + 32, ky + 19, t.figInk, 'left', false, 12);
      /* ── 아래 오른쪽: 막대 ── */
      var bL = small ? 56 : w * 0.56 + 46, bT = small ? gt + gH + 66 : gt, bW = w - bL - 12, bH = h - bT - 44, yb = function (v) { return bT + bH * (67 - v) / 72; };
      ctx.fillStyle = t.figPanel; ctx.fillRect(bL, bT, bW, bH); [0, 10, 20, 30, 40, 50, 60].forEach(function (v) { ln([[bL, yb(v)], [bL + bW, yb(v)]], t.figLine, 0.6); tx(String(v), bL - 5, yb(v), t.figInk, 'right', false, 11); });
      [[c.t0, 0.27, t.figSoftRed, t.figRed, '물을 0 ‰ 로', '가정하고 읽음'], [c.t47, 0.73, t.figSoftGreen, t.figGreen, 'Δ₄₇ 로', '읽음']].forEach(function (q) {
        var x = bL + bW * q[1], bw = Math.min(64, bW * 0.3), y0 = yb(0), y1 = yb(q[0]); ctx.fillStyle = q[2]; ctx.fillRect(x - bw / 2, Math.min(y0, y1), bw, Math.abs(y0 - y1)); ctx.strokeStyle = q[3]; ctx.lineWidth = 2; ctx.strokeRect(x - bw / 2, Math.min(y0, y1), bw, Math.abs(y0 - y1));
        q.y = y1; tx(q[4], x, bT + bH + 13, t.figInk, 'center', false, 12); tx(q[5], x, bT + bH + 29, t.figInk, 'center', false, 12); });
      ln([[bL, yb(0)], [bL + bW, yb(0)]], t.figInk, 1.2); ln([[bL, yb(st.t)], [bL + bW, yb(st.t)]], t.figBlue, 2, [6, 4]);
      [[c.t0, 0.27], [c.t47, 0.73]].forEach(function (q) { var y = yb(q[0]) - 13; if (Math.abs(y - yb(st.t)) < 11) y = yb(st.t) - 13; tx(m(q[0]) + ' ℃', bL + bW * q[1], y, t.figInk, 'center', true, 13); });
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(bL, bT, bW, bH); tx('읽은 온도 (℃)', bL - 30, bT - 14, t.figInk, 'left', true, 12); tx('파선 = 실제 수온', bL + bW, bT - 14, t.figBlue, 'right', false, 12);
      r1.set(n(c.dw, 2) + ' ‰ (강물이 섞이기 전의 바닷물 ' + n(c.sea, 2) + ')'); r2.set(n(c.dc, 2) + ' ‰'); r3.set(c.D.toFixed(3) + ' ‰');
      var e = c.t0 - st.t; r4.set(m(c.t0) + ' ℃ (' + (Math.abs(e) < 0.05 ? '수온과 같다' : '수온보다 ' + Math.abs(e).toFixed(1) + ' ℃ ' + (e > 0 ? '높게' : '낮게') + ' 읽음') + ')'); r5.set(m(c.t47) + ' ℃');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
