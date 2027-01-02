/* 천문·천체물리학 11: 자와 촛불 — 적색 편이에 따른 각지름, 겉보기 밝기, 표면 밝기 */
Sims.register('mj-ruler-candle-redshift', {
  title: '자와 촛불 — 적색 편이를 바꾸면 얼마나 작고 어두워 보이나',
  caption: '적색 편이를 천천히 키우며 은하의 각지름이 계속 작아지기만 하는지 보자. 우주를 바꾸면 꺾이는 자리가 달라지고, 꺾이지 않는 우주도 있다. 겉보기 등급과 표면 밝기는 어느 우주에서나 멀수록 어두워지고, 표면 밝기의 감소는 우주를 가리지 않는다. H₀ = 70 km/(s·Mpc) 로 고정했다. K 보정과 소광, 은하가 스스로 변하는 몫은 넣지 않았다. 본문의 d_L = (1 + z)d_C 와 d_A = d_C/(1 + z) 는 편평한 우주의 식이다. 빈 우주는 공간이 음의 곡률로 휘어 있어, 시선 방향으로 잰 동행 거리 d_C 만으로는 빛이 퍼진 넓이와 각지름이 정해지지 않는다. 그래서 d_L = (c/H₀)(z + z²/2) 와 어느 우주에서나 통하는 d_A = d_L/(1 + z)² 을 썼다.',
  init: function (api) {
    var P = 'mj-ruler-candle-redshift-', C = 4283, ZM = 8, DM = 12;
    var s = { z: 0.3, u: 0, D: 20, M: -20 };
    var NAMES = ['기준 모형', '편평, 물질만', '빈 우주'];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.5; }, label: '은하의 겉보기 크기와 세 거리 곡선' }), ctx = cv.ctx;
    var rT = api.readout('각지름'), rMu = api.readout('거리 지수'), rm = api.readout('겉보기 등급'), rS = api.readout('표면 밝기의 감소'), rD = api.readout('d_C · d_L · d_A');

    // 기준 모형의 동행 거리: z 0.01 간격으로 심프슨 적분을 쌓는다
    var TAB = [0];
    function iE(z) { var q = 1 + z; return 1 / Math.sqrt(0.31 * q * q * q + 0.69); }
    for (var i = 1; i <= ZM * 100; i++) { var a = (i - 1) / 100, b = i / 100; TAB.push(TAB[i - 1] + (iE(a) + 4 * iE((a + b) / 2) + iE(b)) / 600); }
    function dist(z, u) {   // Mpc
      var dc, dl;
      if (u === 0) { var k = Math.min(Math.floor(z * 100 + 1e-9), TAB.length - 2), f = z * 100 - k; dc = C * (TAB[k] + f * (TAB[k + 1] - TAB[k])); dl = dc * (1 + z); }
      else if (u === 1) { dc = 2 * C * (1 - 1 / Math.sqrt(1 + z)); dl = dc * (1 + z); }
      else { dc = C * Math.log(1 + z); dl = C * (z + z * z / 2); }
      return { c: dc, l: dl, a: dl / ((1 + z) * (1 + z)) };
    }
    api.slider({ id: P + 'z', label: '적색 편이 z', min: 0.01, max: ZM, step: 0.01, value: s.z, format: function (v) { return v.toFixed(2); }, onInput: function (v) { s.z = v; update(); } });
    api.slider({ id: P + 'd', label: '은하의 지름', min: 5, max: 50, step: 1, value: s.D, format: function (v) { return v + ' kpc'; }, onInput: function (v) { s.D = v; update(); } });
    api.slider({ id: P + 'm', label: '절대 등급', min: -23, max: -17, step: 0.1, value: s.M, format: function (v) { return '−' + Math.abs(v).toFixed(1); }, onInput: function (v) { s.M = v; update(); } });
    var g = api.group(), bs = NAMES.map(function (n, i) { return api.button(n, function () { s.u = i; bs.forEach(function (b, j) { b.setAttribute('aria-pressed', i === j ? 'true' : 'false'); }); update(); }, { toggle: true, pressed: i === 0, parent: g }); });

    var d, th, sb;
    function update() {
      d = dist(s.z, s.u); th = s.D / (d.a * 1000) * 206265; sb = 10 * Math.log10(1 + s.z);
      var mu = 5 * Math.log10(d.l) + 25;
      rT.set(th.toFixed(th < 10 ? 2 : 1) + '″'); rMu.set(mu.toFixed(2)); rm.set((s.M + mu).toFixed(2)); rS.set(sb.toFixed(2) + ' 등급');
      rD.set([d.c, d.l, d.a].map(function (v) { return v < 1000 ? v.toFixed(0) + ' Mpc' : (v / 1000).toFixed(2) + ' Gpc'; }).join(' · '));
      draw();
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, F = (small ? 11 : 12) + 'px ' + T.fontBody;
      ctx.clearRect(0, 0, w, h); ctx.font = F;
      if (small) { sky(T, 0, 0, w, h * 0.47, F); graph(T, 0, h * 0.5, w, h * 0.5, F); }
      else { sky(T, 0, 0, w * 0.4, h, F); graph(T, w * 0.43, 0, w * 0.57, h, F); }
    }
    function sky(T, x, y, w, h, F) {
      var side = Math.min(w - 4, h - 74), x0 = x + (w - side) / 2, y0 = y + 22, field = 10, unit = 1;
      while (field < th * 1.05) { field *= 10; unit *= 10; }
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.fillText('하늘에서 본 은하 (칸 하나가 ' + unit + '″)', x + w / 2, y + 14);
      ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, side, side);
      var r = th / field * side / 2, cx = x0 + side / 2, cy = y0 + side / 2;
      ctx.fillStyle = T.figSoftBlue; ctx.beginPath(); ctx.arc(cx, cy, Math.max(r, 0.8), 0, 7); ctx.fill();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6;
      for (var i = 0; i <= 10; i++) { var q = side * i / 10; ctx.beginPath(); ctx.moveTo(x0 + q, y0); ctx.lineTo(x0 + q, y0 + side); ctx.moveTo(x0, y0 + q); ctx.lineTo(x0 + side, y0 + q); ctx.stroke(); }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, Math.max(r, 0.8), 0, 7); ctx.stroke();
      // 표면 밝기의 감소 막대 (0~10 등급)
      var by = y0 + side + 22; ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText('표면 밝기의 감소 (막대 끝 10등급)', x0, by - 6);
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(x0, by, side * Math.min(sb / 10, 1), 12); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(x0, by, side, 12);
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2; var ex = x0 + side * Math.min(sb / 10, 1); ctx.beginPath(); ctx.moveTo(ex, by - 2); ctx.lineTo(ex, by + 14); ctx.stroke();
    }
    function graph(T, x, y, w, h, F) {
      var L = x + 34, R = x + w - 10, t = y + 24, B = y + h - 40, X = function (z) { return L + z / ZM * (R - L); }, Y = function (v) { return B - v / 1000 / DM * (B - t); };
      ctx.font = F; ctx.fillStyle = T.figPanel; ctx.fillRect(L, t, R - L, B - t); ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.fillStyle = T.figMuted;
      var i; ctx.textAlign = 'center'; for (i = 0; i <= ZM; i++) { ctx.beginPath(); ctx.moveTo(X(i), t); ctx.lineTo(X(i), B); ctx.stroke(); ctx.fillText(i, X(i), B + 16); }
      ctx.textAlign = 'right'; for (i = 0; i <= DM; i += 2) { ctx.beginPath(); ctx.moveTo(L, Y(i * 1000)); ctx.lineTo(R, Y(i * 1000)); ctx.stroke(); ctx.fillText(i, L - 6, Y(i * 1000) + 4); }
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.fillText('적색 편이 z (오른쪽이 먼 과거)', (L + R) / 2, B + 33); ctx.textAlign = 'left'; ctx.fillText('거리 (Gpc), ' + NAMES[s.u], L, t - 9);
      ctx.save(); ctx.beginPath(); ctx.rect(L, t, R - L, B - t); ctx.clip();
      [['l', T.figRed, [8, 4]], ['c', T.figInk, []], ['a', T.figBlue, [2, 3]]].forEach(function (c) {
        ctx.strokeStyle = c[1]; ctx.lineWidth = 2.4; ctx.setLineDash(c[2]); ctx.beginPath();
        for (var i = 0; i <= 200; i++) { var z = ZM * i / 200, v = Math.min(dist(z, s.u)[c[0]], 3e4); if (i) ctx.lineTo(X(z), Y(v)); else ctx.moveTo(X(z), Y(v)); }
        ctx.stroke(); ctx.setLineDash([]);
      });
      ctx.restore();
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(s.z), t); ctx.lineTo(X(s.z), B); ctx.stroke(); ctx.setLineDash([]);
      [['l', T.figRed], ['c', T.figInk], ['a', T.figBlue]].forEach(function (c) {
        var v = d[c[0]]; ctx.fillStyle = c[1];
        if (v <= DM * 1000) { ctx.beginPath(); ctx.arc(X(s.z), Y(v), 5, 0, 7); ctx.fill(); ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1.5; ctx.stroke(); }
        else { ctx.beginPath(); ctx.moveTo(X(s.z), t + 1); ctx.lineTo(X(s.z) - 6, t + 12); ctx.lineTo(X(s.z) + 6, t + 12); ctx.closePath(); ctx.fill(); }
      });
      function lab(str, px, py, al) { ctx.textAlign = al; ctx.lineWidth = 4; ctx.strokeStyle = T.figPanel; ctx.lineJoin = 'round'; ctx.strokeText(str, px, py); ctx.fillStyle = T.figInk; ctx.fillText(str, px, py); }
      var zl = 1; while (dist(zl, s.u).l < 9800 && zl < ZM) zl += 0.02;
      lab('광도 거리 d_L', X(zl) + 8, Y(9800), 'left'); lab('동행 거리 d_C', X(6.6), Y(dist(6.6, s.u).c) + 20, 'center'); lab('각지름 거리 d_A', X(6.4), Y(dist(6.4, s.u).a) - 9, 'center');
      if (d.l > DM * 1000) lab('d_L 은 칸 밖', X(s.z) + (s.z > 5.5 ? -10 : 10), t + 12, s.z > 5.5 ? 'right' : 'left');
    }
    api.onResize(draw); update();
  },
});
