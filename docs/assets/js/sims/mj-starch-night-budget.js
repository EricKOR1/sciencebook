/* 식물생리학 4 ⑧: 낮–밤 녹말 예산 조작기 — 낮 길이·광합성·녹말 몫·밤 수요와 분해 규칙(고정 속도 / 나눗셈)으로 하루의 잎 녹말을 계산한다 */
Sims.register('mj-starch-night-budget', {
  title: '낮–밤 녹말 예산 조작기 — 녹말은 새벽까지 버티는가',
  caption: '낮 길이, 낮 광합성 속도 A, 녹말로 보내는 몫, 밤 수요(잎 호흡 + 밤 수출)를 바꾸고, 밤의 분해 규칙을 고른 뒤 예고 없는 조기 소등을 넣어 보자. ' +
    '낮에는 A × 몫 만큼 녹말이 일정하게 쌓이고 나머지는 곧바로 수출된다. 새벽의 녹말은 전날 밤에서 넘어온 값으로, 평소(조기 소등 없음) 나눗셈 규칙의 정상 상태(새벽에 해 질 녘의 5 % 남김)를 쓴다. ' +
    '‘고정 속도’는 밤 수요만큼 꺼내 쓰다가 바닥나면 굶고(빨간 띠), ‘나눗셈’은 소등 순간의 녹말 × 0.95 를 원래 새벽(24 h)까지 남은 시간으로 나눈 속도로 쓴다. ' +
    '낮 호흡과 녹말 합성 비용, 소등 뒤의 광합성은 넣지 않은 단순 모형이다.',
  init: function (api) {
    var DEF = { D: 14, A: 16, f: 20, R: 3.0, e: 0, mode: 'div' };
    var st = JSON.parse(JSON.stringify(DEF));
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.5; }, label: '하루 동안의 잎 녹말과 탄소 공급 속도' });
    var ctx = cv.ctx;
    var rDawn = api.readout('새벽에 남는 녹말 ');
    var rStarve = api.readout('굶주림 ');
    var rNight = api.readout('밤 공급 / 수요 ');
    var rOut = api.readout('하루 동안 잎에서 나간 탄소 ');
    var rNeed = api.readout('정상 상태에 필요한 녹말 몫 ');
    var g1 = api.group();
    var sD = api.slider({ parent: g1, id: 'mj-starch-night-budget-day', label: '낮 길이 (h)', min: 6, max: 18, step: 1, value: st.D, format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.D = v; if (st.e > v - 1) { sE.set(Math.max(0, v - 1)); } update(); } });
    var sA = api.slider({ parent: g1, id: 'mj-starch-night-budget-a', label: '낮 광합성 A (µmol m⁻² s⁻¹)', min: 5, max: 25, step: 0.5, value: st.A, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.A = v; update(); } });
    var sF = api.slider({ parent: g1, id: 'mj-starch-night-budget-frac', label: '녹말로 보내는 몫 (%)', min: 0, max: 70, step: 1, value: st.f, format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.f = v; update(); } });
    var g2 = api.group();
    var sR = api.slider({ parent: g2, id: 'mj-starch-night-budget-rn', label: '밤 수요 (µmol C m⁻² s⁻¹)', min: 1, max: 5, step: 0.1, value: st.R, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.R = v; update(); } });
    var sE = api.slider({ parent: g2, id: 'mj-starch-night-budget-early', label: '예고 없는 조기 소등 (h 앞당김)', min: 0, max: 6, step: 0.5, value: st.e, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.e = Math.min(v, st.D - 1); update(); } });
    var g3 = api.group();
    var bF = api.button('고정 속도', function () { st.mode = 'fix'; update(); }, { parent: g3, toggle: true });
    var bV = api.button('나눗셈 규칙', function () { st.mode = 'div'; update(); }, { parent: g3, toggle: true });
    api.button('처음 값', function () { st.mode = DEF.mode; sD.set(DEF.D); sA.set(DEF.A); sF.set(DEF.f); sR.set(DEF.R); sE.set(DEF.e); update(); }, { parent: g3 });

    var m = null;
    function model(early) {
      var D = st.D, A = st.A * 1e-6, f = st.f / 100, Rn = st.R * 1e-6;
      var syn = f * A * 3600;                 // mol C m⁻² h⁻¹ 녹말 합성
      var S0 = 0.05 / 0.95 * syn * D;          // 평소 나눗셈 규칙의 정상 상태 새벽 잔량
      var toff = D - early;
      var Soff = S0 + syn * toff;
      var rate, tEmpty = null;
      if (st.mode === 'div') rate = 0.95 * Soff / ((24 - toff) * 3600);
      else { rate = Rn; if (Soff < rate * (24 - toff) * 3600) tEmpty = toff + Soff / (rate * 3600); }
      function S(t) {
        if (t <= toff) return S0 + syn * t;
        var v = Soff - rate * 3600 * (t - toff);
        return Math.max(0, v);
      }
      var dawn = S(24);
      // 공급 속도(µmol C m⁻² s⁻¹): 낮 수출 (1−f)A, 밤 녹말 분해
      var nightSupply = st.mode === 'div' ? rate : rate;
      var nightUsed = Soff - dawn;
      var out = (1 - f) * A * 3600 * toff + nightUsed;
      return { D: D, toff: toff, S0: S0, Soff: Soff, rate: rate, tEmpty: tEmpty, S: S, dawn: dawn, out: out, syn: syn, Rn: Rn,
        need: Rn * (24 - D) / (A * D) };
    }
    function fs(v, n) { return v.toFixed(n).replace('-', '−'); }
    function update() {
      bF.setAttribute('aria-pressed', st.mode === 'fix' ? 'true' : 'false');
      bV.setAttribute('aria-pressed', st.mode === 'div' ? 'true' : 'false');
      m = model(st.e); m.ref = model(0);
      var pct = m.Soff > 0 ? 100 * m.dawn / m.Soff : 0;
      rDawn.set(m.Soff > 0 ? pct.toFixed(0) + ' % (소등 때 녹말 기준)' : '녹말 없음');
      var starve = m.tEmpty !== null ? (24 - m.tEmpty) : (m.Soff <= 0 ? 24 - m.toff : 0);
      rStarve.set(starve > 0.01 ? starve.toFixed(1) + ' h (' + (m.tEmpty !== null ? m.tEmpty.toFixed(1) : m.toff.toFixed(1)) + ' h 부터)' : '없음');
      rNight.set((m.Soff > 0 ? m.rate * 1e6 : 0).toFixed(2) + ' / ' + st.R.toFixed(1) + ' µmol C m⁻² s⁻¹');
      rOut.set((m.out).toFixed(3) + ' mol C m⁻²');
      rNeed.set(m.need > 1 ? '100 % 넘음(불가능)' : (100 * m.need).toFixed(0) + ' %');
      draw();
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var r1 = narrow ? { x: 0, y: 0, w: w, h: h * 0.56 } : { x: 0, y: 0, w: w * 0.6, h: h };
      var r2 = narrow ? { x: 0, y: h * 0.58, w: w, h: h * 0.42 } : { x: w * 0.62, y: 0, w: w * 0.38, h: h };
      var ymax = Math.max(m.ref.Soff, m.Soff, 1e-4) * 1.15;
      var a = axes(T, r1, 0, 24, 0, ymax, '녹말 (mol C m⁻²)', '시각 (h, 0 = 새벽)', [0, 4, 8, 12, 16, 20, 24], ticks(ymax));
      band(T, a, m.toff);
      if (m.tEmpty !== null || m.Soff <= 0) {
        var t0 = m.tEmpty !== null ? m.tEmpty : m.toff;
        ctx.fillStyle = T.figSoftRed; ctx.fillRect(a.sx(t0), a.Tp, a.sx(24) - a.sx(t0), a.B - a.Tp);
        ctx.fillStyle = T.figRed; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('굶주림', (a.sx(t0) + a.sx(24)) / 2, a.Tp + 30);
      }
      if (st.e > 0) curve(a, m.ref.S, T.figMuted, 1.6, [5, 4]);
      curve(a, m.S, T.figBlue, 2.8, []);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      if (st.e > 0) ctx.fillText('점선: 조기 소등이 없을 때', a.L + 6, a.Tp + 30);
      // 오른쪽: 탄소 공급 속도
      var smax = Math.max(st.A, st.R, m.rate * 1e6) * 1.15;
      var b = axes(T, r2, 0, 24, 0, smax, '잎이 내보내는 탄소 (µmol m⁻² s⁻¹)', '시각 (h)', [0, 6, 12, 18, 24], ticks(smax));
      band(T, b, m.toff);
      var dayEx = (1 - st.f / 100) * st.A;
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2.6; ctx.beginPath();
      ctx.moveTo(b.sx(0), b.sy(dayEx)); ctx.lineTo(b.sx(m.toff), b.sy(dayEx)); ctx.lineTo(b.sx(m.toff), b.sy(m.rate * 1e6));
      var tEnd = m.tEmpty !== null ? m.tEmpty : 24;
      ctx.lineTo(b.sx(tEnd), b.sy(m.rate * 1e6)); if (tEnd < 24) { ctx.lineTo(b.sx(tEnd), b.sy(0)); ctx.lineTo(b.sx(24), b.sy(0)); }
      ctx.stroke();
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.beginPath();
      ctx.moveTo(b.sx(m.toff), b.sy(st.R)); ctx.lineTo(b.sx(24), b.sy(st.R)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('밤 수요', b.R - 4, b.sy(st.R) - 5);
      ctx.fillStyle = T.figAmber; ctx.textAlign = 'left';
      ctx.fillText('낮 수출 (1 − 몫)A', b.L + 4, Math.max(b.Tp + 12, b.sy(dayEx) - 6));
    }
    function band(T, a, toff) {
      ctx.fillStyle = T.figMuted; ctx.globalAlpha = 0.18;
      ctx.fillRect(a.sx(toff), a.Tp, a.sx(24) - a.sx(toff), a.B - a.Tp); ctx.globalAlpha = 1;
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('낮', a.sx(toff / 2), a.Tp + 13); ctx.fillText('밤', a.sx((toff + 24) / 2), a.Tp + 13);
    }
    function curve(a, fn, col, wd, dash) {
      ctx.setLineDash(dash); ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.beginPath();
      for (var i = 0; i <= 480; i++) { var t = 24 * i / 480; var x = a.sx(t), y = a.sy(fn(t)); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.stroke(); ctx.setLineDash([]);
    }
    function nice(x) { var e = Math.pow(10, Math.floor(Math.log10(x))), q = x / e; return (q <= 1 ? 1 : q <= 2 ? 2 : q <= 5 ? 5 : 10) * e; }
    function ticks(mx) { var s = nice(mx / 4), o = []; for (var v = 0; v <= mx + 1e-12; v += s) o.push(+v.toPrecision(6)); return o; }
    function axes(T, r, x0, x1, y0, y1, ylab, xlab, xt, yt) {
      var L = r.x + 50, R = r.x + r.w - 10, Tp = r.y + 24, B = r.y + r.h - 34;
      var sx = function (v) { return L + (v - x0) / (x1 - x0) * (R - L); };
      var sy = function (v) { return B - (v - y0) / (y1 - y0) * (B - Tp); };
      ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      ctx.textAlign = 'center';
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(sx(v), Tp); ctx.lineTo(sx(v), B); ctx.stroke(); ctx.fillText(String(v), sx(v), B + 14); });
      ctx.textAlign = 'right';
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); ctx.fillText(v < 1 ? (v < 0.01 && v > 0 ? v.toExponential(0).replace('-', '−') : v.toFixed(2)) : String(v), L - 5, sy(v) + 4); });
      ctx.strokeStyle = T.figInk; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(ylab, L, r.y + 14);
      ctx.textAlign = 'right'; ctx.fillText(xlab, R, B + 30);
      return { sx: sx, sy: sy, L: L, R: R, Tp: Tp, B: B };
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    update();
  }
});
