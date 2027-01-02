/* 생화학 5: 지방산 조성·콜레스테롤과 막 유동성 — 이중층 단면 애니메이션, DSC 곡선, 상대 옆 확산 계수 */
Sims.register('mj-membrane-fluidity', {
  title: '지방산 조성과 막 유동성 — 사슬 길이·불포화도·콜레스테롤·온도',
  caption: '상태 모형(경험식)이다. 포화 PC의 Tm은 표의 값 DMPC 24, DPPC 41, DSPC 55 ℃를 잇고 20탄소는 66 ℃로 늘였다. 불포화(시스 Δ9) 사슬 몰 분율 u에 대해 ' +
    'Tm = Tm,불포화 + (Tm,포화 − Tm,불포화)(1 − u)^1.66, Tm,불포화 = −17 + 2.5(n − 18) ℃ 로 두어 POPC(16탄소, u = 50 %) −2 ℃, DOPC(18탄소, u = 100 %) −17 ℃를 지나게 했다. ' +
    'DSC 봉우리는 너비 σ = 1 + 6u(1 − u) + 25c ℃의 가우스 꼴이고, 넓이(전이 엔탈피)는 콜레스테롤 몰 분율 c 가 33 %가 될 때까지 직선으로 줄어 그 이상에서는 0으로 두었다(실제로는 약 30 % 이상에서 거의 사라진다). Tm 자체의 콜레스테롤 이동은 무시했다. ' +
    '상대 옆 확산 계수는 액정 상 1, 겔 상 0.01 을 액정 분율로 섞고, 콜레스테롤이 액정 상은 1 − 1.2c, 겔 상은 0.01 + 0.8c 로 바꾸어 둘이 약 0.4 로 모이게 했다(액체 정렬 상). 온도에 따른 완만한 증가 exp[0.015(T − 20)] 을 곱했다. 값은 상대적인 경향만 나타낸다.',
  init: function (api) {
    var st = { n: 16, u: 0, c: 0, T: 37, t: 0 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.56; }, label: '이중층 단면 애니메이션, DSC 곡선, 상대 옆 확산 계수 대 온도' });
    var ctx = cv.ctx;
    var rTm = api.readout('Tm (모형)  '), rSt = api.readout('지금 온도에서  '), rD = api.readout('상대 옆 확산  ');
    var sN = api.slider({ id: 'mj-membrane-fluidity-n', label: '사슬 길이', min: 14, max: 20, step: 2, value: st.n,
      format: function (v) { return v.toFixed(0) + '탄소'; }, onInput: function (v) { st.n = v; draw(); } });
    var sU = api.slider({ id: 'mj-membrane-fluidity-u', label: '불포화 사슬', min: 0, max: 100, step: 5, value: 0,
      format: function (v) { return v.toFixed(0) + ' %'; }, onInput: function (v) { st.u = v / 100; draw(); } });
    var sC = api.slider({ id: 'mj-membrane-fluidity-c', label: '콜레스테롤', min: 0, max: 50, step: 1, value: 0,
      format: function (v) { return v.toFixed(0) + ' mol%'; }, onInput: function (v) { st.c = v / 100; draw(); } });
    var sT = api.slider({ id: 'mj-membrane-fluidity-t', label: '온도', min: -20, max: 60, step: 1, value: st.T,
      format: function (v) { return (v < 0 ? '−' + (-v) : v) + ' ℃'; }, onInput: function (v) { st.T = v; draw(); } });
    var gp = api.group();
    function preset(n, u, c) { return function () { sN.set(n); sU.set(u); sC.set(c); }; }
    api.button('DMPC', preset(14, 0, 0), { parent: gp });
    api.button('DPPC', preset(16, 0, 0), { parent: gp });
    api.button('DSPC', preset(18, 0, 0), { parent: gp });
    api.button('POPC', preset(16, 50, 0), { parent: gp });
    api.button('DOPC', preset(18, 100, 0), { parent: gp });
    api.button('DPPC + 콜레스테롤 30 %', preset(16, 0, 30), { parent: gp });
    var bPlay = api.button(api.reduced ? '움직이기' : '멈추기', function () {
      if (loop.playing) { loop.pause(); bPlay.textContent = '움직이기'; } else { loop.play(); bPlay.textContent = '멈추기'; }
    }, { parent: gp });

    // ── 모형
    var SAT = { 14: 24, 16: 41, 18: 55, 20: 66 };
    function tmSat(n) { return SAT[n]; }
    function tmUns(n) { return -17 + 2.5 * (n - 18); }
    var P = Math.log(63 / 20) / Math.log(2);   // POPC 맞춤 지수 ≈ 1.66
    function Tm() { return tmUns(st.n) + (tmSat(st.n) - tmUns(st.n)) * Math.pow(1 - st.u, P); }
    function sigma() { return 1 + 6 * st.u * (1 - st.u) + 25 * st.c; }
    function dH() { return (25 + 5 * (st.n - 14)) * (1 - 0.3 * st.u) * Math.max(0, 1 - st.c / 0.33); }   // kJ/mol (어림)
    function fluidFrac(T) { var s = sigma() / 1.7; return 1 / (1 + Math.exp(-(T - Tm()) / s)); }
    function Drel(T) {
      var f = fluidFrac(T), dF = 1 - 1.2 * st.c, dG = 0.01 + 0.8 * st.c;
      return (f * dF + (1 - f) * dG) * Math.exp(0.015 * (T - 20));
    }
    function cp(T) { var s = sigma(); return dH() / (s * Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * Math.pow((T - Tm()) / s, 2)); }

    // ── 이중층 입자(고정 배치)
    var NL = 18, rnd = (function () { var x = 12345; return function () { x = (x * 16807) % 2147483647; return x / 2147483647; }; })();
    var slots = [];
    for (var lf = 0; lf < 2; lf++) for (var i = 0; i < NL; i++) slots.push({ leaf: lf, i: i, r1: rnd(), r2: rnd(), r3: rnd(), ph: rnd() * 6.28 });

    function drawBilayer(T, x0, y0, W, H) {
      var Tk = api.tokens();
      var dx = W / NL, mid = y0 + H / 2, tail = H * 0.36, headR = Math.min(dx * 0.3, 6);
      var f = fluidFrac(st.T);
      ctx.fillStyle = Tk.figSoftBlue; ctx.globalAlpha = 0.35; ctx.fillRect(x0, y0, W, H * 0.1); ctx.fillRect(x0, y0 + H * 0.9, W, H * 0.1); ctx.globalAlpha = 1;
      ctx.fillStyle = Tk.figSoftAmber; ctx.globalAlpha = 0.35; ctx.fillRect(x0, y0 + H * 0.12, W, H * 0.76); ctx.globalAlpha = 1;
      slots.forEach(function (sl) {
        var x = x0 + dx * (sl.i + 0.5), sgn = sl.leaf ? -1 : 1, yh = sl.leaf ? y0 + H * 0.88 : y0 + H * 0.12;
        var isChol = sl.r1 < st.c, fluid = sl.r2 < f, unsat = sl.r3 < st.u;
        var amp = fluid ? 1 : 0.15, tt = st.t;
        if (isChol) {
          // 콜레스테롤: 작은 OH 머리 + 판(고리)과 짧은 꼬리
          var wob = Math.sin(tt * 2 + sl.ph) * 0.6 * amp;
          ctx.fillStyle = Tk.figRed; ctx.beginPath(); ctx.arc(x + wob, yh + sgn * 2, 2.6, 0, 6.29); ctx.fill();
          ctx.fillStyle = Tk.figViolet; ctx.globalAlpha = 0.85;
          ctx.fillRect(x - dx * 0.2 + wob, yh + (sgn > 0 ? 5 : -5 - tail * 0.55), dx * 0.4, tail * 0.55);
          ctx.globalAlpha = 1;
          ctx.strokeStyle = Tk.figViolet; ctx.lineWidth = 1.3; ctx.beginPath();
          ctx.moveTo(x + wob, yh + sgn * (5 + tail * 0.55)); ctx.lineTo(x + wob + 2, yh + sgn * (tail * 0.85)); ctx.stroke();
          return;
        }
        ctx.strokeStyle = Tk.figMuted; ctx.lineWidth = 1.6;
        for (var k = 0; k < 2; k++) {
          var bx = x + (k ? 2.2 : -2.2);
          ctx.beginPath(); ctx.moveTo(bx, yh + sgn * headR);
          var segs = 6;
          for (var m = 1; m <= segs; m++) {
            var y = yh + sgn * (headR + tail * m / segs);
            var jit = amp * 2.6 * Math.sin(tt * (3 + sl.r1 * 2) + sl.ph + m * 1.3 + k);
            var kink = (unsat && k === 1 && m >= 3) ? 4 * (m - 2) / segs * 2 : 0;
            if (fluid && m > 2) jit += amp * 1.5 * Math.sin(m * 2.1 + sl.ph);
            ctx.lineTo(bx + jit + kink, y);
          }
          ctx.stroke();
        }
        ctx.fillStyle = Tk.figSoftBlue; ctx.strokeStyle = Tk.figBlue; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(x + amp * 0.8 * Math.sin(tt * 2.4 + sl.ph), yh, headR, 0, 6.29); ctx.fill(); ctx.stroke();
      });
      ctx.font = '600 12px ' + Tk.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = Tk.figInk;
      var lab = f > 0.9 ? '액정(유동) 상' : (f < 0.1 ? '겔 상' : '상전이 중');
      if (st.c >= 0.3) lab = f > 0.5 ? '액체 정렬 상에 가까움' : '정렬되었지만 겔이 되지 않음';
      ctx.fillText('이중층 단면 — ' + lab, x0, y0 - 8);
    }
    function axes(L, Tp, R, B, ylab, yt, Y, xlabel) {
      var Tk = api.tokens();
      ctx.font = '11px ' + Tk.fontBody; ctx.textBaseline = 'middle';
      var X = function (t) { return L + (t + 20) / 80 * (R - L); };
      ctx.strokeStyle = Tk.figLine; ctx.lineWidth = 1; ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'center';
      for (var t = -20; t <= 60; t += 20) { ctx.beginPath(); ctx.moveTo(X(t), Tp); ctx.lineTo(X(t), B); ctx.stroke(); ctx.fillText(String(t).replace('-', '−'), X(t), B + 11); }
      ctx.textAlign = 'right';
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, Y(v[0])); ctx.lineTo(R, Y(v[0])); ctx.stroke(); ctx.fillText(v[1], L - 5, Y(v[0])); });
      ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.fillStyle = Tk.figInk; ctx.textAlign = 'center';
      if (xlabel) ctx.fillText('온도 (℃)', (L + R) / 2, B + 26);
      ctx.save(); ctx.translate(L - 34, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(ylab, 0, 0); ctx.restore();
      return X;
    }
    function draw() {
      var Tk = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var bx, by, bw, bh, g1, g2;
      if (narrow) { bx = 12; by = 24; bw = w - 24; bh = h * 0.3; g1 = [46, by + bh + 34, w - 12, by + bh + 34 + h * 0.24]; g2 = [46, g1[3] + 34, w - 12, g1[3] + 34 + h * 0.24]; }
      else { bx = 14; by = 26; bw = w * 0.4; bh = h - 60; g1 = [w * 0.47 + 40, 20, w - 14, h * 0.45]; g2 = [w * 0.47 + 40, h * 0.45 + 34, w - 14, h - 30]; }
      drawBilayer(st.T, bx, by, bw, bh);
      var tm = Tm();
      // DSC
      var peak = 0; for (var t = -20; t <= 60; t += 0.25) peak = Math.max(peak, cp(t));
      var ymax = Math.max(4, Math.ceil(peak * 1.15 / 4) * 4);
      var Y1 = function (v) { return g1[3] - v / ymax * (g1[3] - g1[1]); };
      var X1 = axes(g1[0], g1[1], g1[2], g1[3], 'ΔCp (kJ/mol·K)', [[0, '0'], [ymax / 2, String(ymax / 2)], [ymax, String(ymax)]], Y1, false);
      ctx.save(); ctx.beginPath(); ctx.rect(g1[0], g1[1], g1[2] - g1[0], g1[3] - g1[1]); ctx.clip();
      ctx.strokeStyle = Tk.figRed; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var t2 = -20; t2 <= 60; t2 += 0.2) { var x = X1(t2), y = Y1(cp(t2)); if (t2 === -20) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.stroke();
      ctx.strokeStyle = Tk.figViolet; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(X1(st.T), g1[1]); ctx.lineTo(X1(st.T), g1[3]); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      ctx.font = '600 12px ' + Tk.fontBody; ctx.fillStyle = Tk.figRed; ctx.textAlign = 'left';
      ctx.fillText('DSC 곡선', g1[0] + 6, g1[1] + 10);
      if (tm < -20 || tm > 60) { ctx.fillStyle = Tk.figMuted; ctx.fillText('Tm 이 그래프 범위 밖', g1[0] + 6, g1[1] + 26); }
      else if (dH() < 0.5) { ctx.fillStyle = Tk.figMuted; ctx.fillText('봉우리가 사라짐', g1[0] + 6, g1[1] + 26); }
      // 확산
      var lo = Math.log10(0.005), hi = Math.log10(3);
      var Y2 = function (v) { return g2[3] - (Math.log10(Math.max(v, 0.005)) - lo) / (hi - lo) * (g2[3] - g2[1]); };
      var X2 = axes(g2[0], g2[1], g2[2], g2[3], '상대 D (로그)', [[0.01, '0.01'], [0.1, '0.1'], [1, '1']], Y2, true);
      ctx.save(); ctx.beginPath(); ctx.rect(g2[0], g2[1], g2[2] - g2[0], g2[3] - g2[1]); ctx.clip();
      ctx.strokeStyle = Tk.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var t3 = -20; t3 <= 60; t3 += 0.2) { var x3 = X2(t3), y3 = Y2(Drel(t3)); if (t3 === -20) ctx.moveTo(x3, y3); else ctx.lineTo(x3, y3); }
      ctx.stroke();
      ctx.fillStyle = Tk.figViolet; ctx.beginPath(); ctx.arc(X2(st.T), Y2(Drel(st.T)), 4.5, 0, 6.29); ctx.fill();
      ctx.restore();
      ctx.font = '600 12px ' + Tk.fontBody; ctx.fillStyle = Tk.figBlue; ctx.textAlign = 'left';
      ctx.fillText('옆 확산 계수', g2[0] + 6, g2[1] + 10);
      var ff = fluidFrac(st.T);
      rTm.set((tm < 0 ? '−' + (-tm).toFixed(0) : tm.toFixed(0)) + ' ℃' + (st.n === 20 ? ' (20탄소: 표 밖 외삽값)' : '') + (st.c >= 0.3 ? ' (전이가 거의 없음)' : ''));
      rSt.set('액정 분율 ' + (ff * 100).toFixed(0) + ' %');
      rD.set(Drel(st.T).toFixed(2) + ' (DOPC 37 ℃ ≈ 1.3)');
    }
    var loop = api.loop(function (dt) { st.t += dt; draw(); });
    api.onResize(draw); api.onTheme(draw);
    draw();
    if (!api.reduced) loop.play();
  },
});
