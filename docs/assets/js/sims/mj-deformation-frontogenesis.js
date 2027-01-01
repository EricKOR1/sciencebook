/* 대기과학 8 전선 발생(②): u = ½(δ+E)x, v = ½(δ−E)y. 등온위선은 바람에 실려 가는 물질의 선(단열).
   ∇θ 의 성분: gx = gx0 e^{−½(δ+E)t}, gy = gy0 e^{−½(δ−E)t}. 증가율 (1/|∇θ|) D|∇θ|/Dt = ½(E cos2b − δ). */
Sims.register('mj-deformation-frontogenesis', {
  title: '변형장에서의 전선 발생 — 등온위선이 돌며 모인다',
  caption: '처음 각 b₀ 를 크게 두고 시간을 흘려 보자. 등온위선이 늘어나는 축 쪽으로 돌면서, 벌어지던 간격이 언제부터 좁아지는지 그래프와 함께 본다. 그다음 변형 속도와 발산을 바꾸어 무엇이 기온 기울기를 키우는지 견준다. ' +
    '단순화: 변형 속도와 발산이 어디서나 같고 시간에 따라 변하지 않는다고 보았다. 단열이며, 연직 운동의 기울이기와 2차 순환의 되먹임, 마찰은 뺐다. 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-deformation-frontogenesis', st = { E: 3.5, D: 0, b0: 75, t: 0 };
    /* calc-begin */
    function calc(s, hr) {
      var E = s.E * 1e-5, D = s.D * 1e-5, t = hr * 3600, b0 = s.b0 * Math.PI / 180;
      var gx = Math.sin(b0) * Math.exp(-(D + E) * t / 2), gy = Math.cos(b0) * Math.exp(-(D - E) * t / 2);
      if (s.b0 === 90) gy = 0;
      var b = Math.atan2(gx, gy), m = Math.hypot(gx, gy);
      return { gx: gx, gy: gy, b: b * 180 / Math.PI, ratio: m, rate: (E * Math.cos(2 * b) - D) / 2 * 1e5, ex: Math.exp((D + E) * t / 2), ey: Math.exp((D - E) * t / 2) };
    }
    /* calc-end */
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? (w + 250) / w : (w * 0.5 + 66) / w; }, label: '왼쪽은 바람과 등온위선을 그린 평면도, 오른쪽은 기온 기울기의 배수를 시간에 따라 그린 그래프.' }), ctx = cv.ctx;
    var rB = api.readout('지금의 각 b '), rR = api.readout('기울기 |∇θ| 는 처음의 '), rG = api.readout('지금의 증가율 '), rS = api.readout('지금 ');
    function num(v, d) { var s = Math.abs(v).toFixed(d); return (+s === 0 ? '' : v < 0 ? '−' : '+') + s; }
    function sl(id, label, k, a, b, step, f) { return api.slider({ id: ID + '-' + id, label: label, min: a, max: b, step: step, value: st[k], format: f, onInput: function (v) { st[k] = v; draw(); } }); }
    sl('e', '변형 속도 E', 'E', 0, 5, 0.1, function (v) { return v.toFixed(1) + '×10⁻⁵ /s'; });
    sl('d', '발산 δ (음수가 수렴)', 'D', -3, 3, 0.1, function (v) { return num(v, 1) + '×10⁻⁵ /s'; });
    sl('b', '처음 각 b₀ (등온위선과 늘어나는 축 사이)', 'b0', 0, 90, 1, function (v) { return v + '°'; });
    var sT = sl('t', '시간', 't', 0, 48, 0.1, function (v) { return v.toFixed(1) + '시간'; });
    var g = api.group(), loop = api.loop(function (dt) { var v = Math.min(48, st.t + dt * 6); sT.set(v); if (v >= 48) stop(); });
    loop.pause();
    var bt = api.button('시간 흘리기', function () { if (loop.wanted) { stop(); return; } if (st.t >= 48) sT.set(0); loop.play(); bt.textContent = '멈추기'; }, { parent: g, primary: true });
    function stop() { loop.pause(); bt.textContent = '시간 흘리기'; }
    api.button('처음으로', function () { stop(); sT.set(0); }, { parent: g });
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, q = calc(st, st.t), i;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(s, x, y, a, b, c, sz, bg) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = a || 'left'; ctx.strokeStyle = bg || T.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || T.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, c, lw, d) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function arrow(x, y, dx, dy, c, lw) { var L = Math.hypot(dx, dy); if (L < 2) return; var ux = dx / L, uy = -dy / L, hd = Math.min(8, L * 0.6), X = x + dx, Y = y - dy; ln(x, y, X - ux * hd * 0.8, Y - uy * hd * 0.8, c, lw); ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X - hd * ux - hd * 0.45 * uy, Y - hd * uy + hd * 0.45 * ux); ctx.lineTo(X - hd * ux + hd * 0.45 * uy, Y - hd * uy - hd * 0.45 * ux); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
      /* 평면도 */
      var P = small ? w - 8 : w * 0.5 - 10, x0 = 4, y0 = 24, cx = x0 + P / 2, cy = y0 + P / 2;
      tx('평면도 (위가 북쪽)', x0, 11, 'left', true, null, 13, T.figPaper);
      ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, P, P);
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, P, P); ctx.clip();
      var n = 7, gap = P / n, a = (st.D + st.E) / 2, c = (st.D - st.E) / 2, k = gap * 0.9 / (4 * 3);
      for (i = 0; i < n; i++) for (var j = 0; j < n; j++) { var X = i - 3, Y = j - 3, U = a * X * k, V = c * Y * k; arrow(cx + X * gap - U / 2, cy - Y * gap + V / 2, U, V, T.figMuted, 1.4); }
      ln(x0, cy, x0 + P, cy, T.figViolet, 2.6, [10, 6]);
      /* 물질의 원 → 타원 */
      ctx.beginPath(); ctx.ellipse(cx, cy, Math.min(1e4, P * 0.3 * q.ex), Math.max(0.5, Math.min(1e4, P * 0.3 * q.ey)), 0, 0, 7); ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.8; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
      var m = q.ratio, nx = -q.gx / m, ny = q.gy / m, lx = q.gy / m, ly = q.gx / m, s0 = P * 0.06;
      for (i = -5; i <= 5; i++) { var d = i * s0 / m; if (Math.abs(d) > P) continue; ln(cx + nx * d - lx * P, cy - ny * d + ly * P, cx + nx * d + lx * P, cy - ny * d - ly * P, T.figRed, i ? 1.7 : 2.8); }
      ctx.restore(); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, P, P);
      tx('참', cx + nx * P * 0.42, cy - ny * P * 0.42, 'center', true, null, 13); tx('따뜻함', cx - nx * P * 0.4, cy + ny * P * 0.42, 'center', true, null, 13);
      tx('늘어나는 축', x0 + P - 6, cy + 13, 'right', false, T.figViolet, 11);
      if (q.b > 4) { ctx.beginPath(); ctx.arc(cx, cy, 30, -q.b * Math.PI / 180, 0); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.stroke(); var hb = Math.min(q.b / 2, 40) * Math.PI / 180; tx('b', cx + 42 * Math.cos(hb), cy - 42 * Math.sin(hb) - 3, 'center', true, null, 13); }
      /* 그래프 */
      var gx0 = small ? 42 : P + 62, gx1 = w - 10, gy0 = small ? y0 + P + 34 : y0, gy1 = small ? h - 62 : y0 + P - 40;
      tx('기울기의 배수 |∇θ| / |∇θ|₀ (로그 눈금)', small ? 4 : P + 22, gy0 - 13, 'left', true, null, 13, T.figPaper);
      var mn = 1, mx = 1, pts = []; for (i = 0; i <= 96; i++) { var r = calc(st, i / 2).ratio; pts.push(r); mn = Math.min(mn, r); mx = Math.max(mx, r); }
      var lo = Math.min(0.5, mn * 0.9), hi = Math.max(2, mx * 1.1), ty = function (v) { return gy1 - (gy1 - gy0) * Math.log(v / lo) / Math.log(hi / lo); }, tt = function (v) { return gx0 + (gx1 - gx0) * v / 48; };
      ctx.fillStyle = T.figPanel; ctx.fillRect(gx0, gy0, gx1 - gx0, gy1 - gy0); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(gx0, gy0, gx1 - gx0, gy1 - gy0);
      var dec = Math.log10(hi / lo); (dec > 2.4 ? [0.001, 0.01, 0.1, 1, 10, 100, 1000] : [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200]).forEach(function (v) { if (v < lo || v > hi) return; ln(gx0, ty(v), gx1, ty(v), v === 1 ? T.figMuted : T.figLine, v === 1 ? 1.4 : 0.6, v === 1 ? [5, 4] : [2, 3]); tx(String(v), gx0 - 6, ty(v), 'right', false, T.figMuted, 11, T.figPaper); });
      for (i = 0; i <= 48; i += 12) { ln(tt(i), gy1, tt(i), gy1 + 4, T.figLine, 1); tx(String(i), tt(i), gy1 + 13, 'center', false, T.figMuted, 11, T.figPaper); }
      tx('시간', (gx0 + gx1) / 2, gy1 + 28, 'center', false, null, 12, T.figPaper);
      ctx.beginPath(); pts.forEach(function (v, k2) { ctx[k2 ? 'lineTo' : 'moveTo'](tt(k2 / 2), ty(v)); }); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.6; ctx.stroke();
      ln(tt(st.t), gy0, tt(st.t), gy1, T.figMuted, 1, [3, 3]); ctx.beginPath(); ctx.arc(tt(st.t), ty(q.ratio), 6, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figPanel; ctx.lineWidth = 2; ctx.stroke();
      tx(small ? '실선 = 등온위선, 굵은 파선 = 늘어나는 축' : '실선 = 등온위선(물질처럼 실려 감), 굵은 파선 = 늘어나는 축, 가는 파선 = 처음에 원이던 공기, 화살표 = 바람', 4, h - 26, 'left', false, T.figMuted, 11, T.figPaper);
      tx('원리를 보는 모형이며 예보·판단에 쓰지 않는다.', 4, h - 10, 'left', true, null, 11, T.figPaper);
      rB.set(q.b.toFixed(0) + '°'); rR.set((q.ratio >= 100 ? q.ratio.toFixed(0) : q.ratio >= 0.1 ? q.ratio.toFixed(2) : q.ratio.toFixed(3)) + '배'); rG.set(num(q.rate, 2) + '×10⁻⁵ /s');
      rS.set(Math.abs(q.rate) < 0.005 ? '기울기가 변하지 않음' : q.rate > 0 ? '전선 발생 (간격이 좁아지는 중)' : '전선 소멸 (간격이 넓어지는 중)');
    }
    api.onResize(draw); draw();
  }
});
