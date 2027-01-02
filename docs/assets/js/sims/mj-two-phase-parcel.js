/* 천문·천체물리학 7 ②: 같은 압력, 두 가지 답
   Λ/Γ₀ = g(T) = 10⁷e^(−118400/(T+1000)) + 0.014√T e^(−92/T) cm³, 균형: n = f/g(T), P/k = nT (f = Γ/Γ₀, Γ₀ = 2×10⁻³³ W)
   압력을 고정한 덩이: (5/2)k dT/dt = Γ₀[f − n g(T)], n = (P/k)/T */
Sims.register('mj-two-phase-parcel', {
  title: '같은 압력, 두 가지 답 — 덩이는 어느 상으로 가는가',
  caption: '처음 온도를 정하고 ‘놓기’를 눌러 보자. 압력이 그대로인 기체 덩이는 가로선을 따라 움직여 균형점에 멈춘다. 처음 온도를 조금씩 바꾸면 어느 온도를 사이에 두고 가는 곳이 갈린다. 압력이나 가열률을 바꾸면 균형점의 수가 셋에서 하나로 바뀐다. 본문의 어림식과 수소 하나의 열용량 5k/2 를 썼고, 입자 수의 1.1 은 1 로 두었다. 난류·자기장·열전도는 넣지 않았다. 실제 기체는 초신성과 난류가 자꾸 흔들어 균형에서 벗어나 있다.',
  init: function (api) {
    var id = 'mj-two-phase-parcel-', T, st = { p: 2300, f: 1, t0: 350 }, YR = 2.5 * 1.381e-23 / 2e-33 / 3.156e7;   // 1 K 마다 걸리는 햇수
    var run = null, pos = 1, N0 = 0.03, N1 = 1000, P0 = 300, P1 = 20000;
    function g(t) { return 1e7 * Math.exp(-118400 / (t + 1000)) + 0.014 * Math.sqrt(t) * Math.exp(-92 / t); }
    function rate(t) { return (st.f - st.p / t * g(t)) / YR; }   // K/년
    function roots() {
      var r = [], a = 4, fa = rate(a), i, b, fb, lo, hi, m, k;
      for (i = 1; i <= 900; i++) {
        b = 4 * Math.pow(30000 / 4, i / 900); fb = rate(b);
        if (fa * fb <= 0 && fa !== fb) { lo = a; hi = b; for (k = 0; k < 60; k++) { m = (lo + hi) / 2; if (rate(m) * fa > 0) lo = m; else hi = m; } r.push({ t: (lo + hi) / 2, ok: fa > 0 }); }   // 아래쪽에서 데워지고 위쪽에서 식으면 선다
        a = b; fa = fb;
      }
      return r;
    }
    function solve() {
      var t = st.t0, y = 0, pts = [[0, t]], eq = roots(), end = null, k1, k2, k3, k4, h, i;
      for (i = 0; i < 60000 && y < 1e8; i++) {
        k1 = rate(t); h = Math.min(Math.abs(0.004 * t / (k1 || 1e-30)), 2e5, 0.02 * t * YR / st.f);
        k2 = rate(t + h * k1 / 2); k3 = rate(t + h * k2 / 2); k4 = rate(t + h * k3); t += h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; y += h; pts.push([y, t]);
        eq.forEach(function (e) { if (e.ok && Math.abs(t / e.t - 1) < 0.004) end = e; }); if (end) break;
      }
      var s = y || 1, u = Math.pow(10, Math.floor(Math.log10(s * 1.15))), ax = [1, 1.5, 2, 3, 4, 5, 6, 8, 10].filter(function (q) { return q * u >= s * 1.15; })[0] * u;
      pts.push([ax, end ? end.t : t]); return { pts: pts, end: end, ax: ax, settle: y, p: st.p, f: st.f, t0: st.t0 };
    }
    function at(y) { var a = run.pts, i = 1; while (i < a.length - 1 && a[i][0] < y) i++; var p = a[i - 1], q = a[i], w = q[0] > p[0] ? Math.min(1, Math.max(0, (y - p[0]) / (q[0] - p[0]))) : 1; return p[1] + w * (q[1] - p[1]); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.8 : 0.56; }, label: '왼쪽은 밀도–압력 평면의 균형 곡선과 기체 덩이, 오른쪽은 덩이의 온도–시간 그래프' }), ctx = cv.ctx;
    var rN = api.readout('균형점 '), rE = api.readout('균형의 온도와 밀도 '), rP = api.readout('덩이의 온도 '), rD = api.readout('덩이의 밀도 '), rS = api.readout('덩이는 ');
    function sig(v) { return v >= 100 ? String(Math.round(v)) : v >= 10 ? v.toFixed(0) : v >= 1 ? v.toFixed(1) : v.toFixed(2); }
    function K(v) { return v >= 100 ? String(Math.round(v / 10) * 10) : v.toFixed(0); }
    function text(s, x, y, o) {
      o = o || {}; ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody; ctx.textAlign = o.a || 'left';
      if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = T.figPanel; ctx.strokeText(s, x, y); }
      ctx.fillStyle = o.c || T.figInk; ctx.fillText(s, x, y);
    }
    function seg(x1, y1, x2, y2, c, w, d) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.setLineDash(d || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
    function box(x0, y0, x1, y1) { ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0); }
    function dot(x, y, r, fill, c, w) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.stroke(); }
    function plane(x0, y0, x1, y1, eq, now) {
      var X = function (n) { return x0 + Math.log(n / N0) / Math.log(N1 / N0) * (x1 - x0); }, Y = function (p) { return y1 - Math.log(p / P0) / Math.log(P1 / P0) * (y1 - y0); };
      box(x0, y0, x1, y1);
      [0.1, 1, 10, 100, 1000].forEach(function (n) { seg(X(n), y0, X(n), y1, T.rule, 1); text(String(n), X(n) + (n === 1000 ? 8 : 0), y1 + 16, { a: n === 1000 ? 'right' : 'center', c: T.figMuted }); });
      [300, 1000, 3000, 10000].forEach(function (p) { seg(x0, Y(p), x1, Y(p), T.rule, 1); text(p >= 10000 ? '10 000' : String(p), x0 - 6, Y(p) + 4, { a: 'right', c: T.figMuted }); });
      text('수소 핵의 수 밀도 (cm⁻³)', (x0 + x1) / 2, y1 + 33, { a: 'center' }); text('P/k (K cm⁻³)', x0 - 44, y0 - 9, { b: true });
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
      // 기울기가 바뀌는 곳에서 선의 꼴을 바꾼다(내려가는 가지는 파선)
      var q = null, sg = null, i, t, c, s2;
      for (i = 0; i <= 700; i++) {
        t = 8 * Math.pow(12000 / 8, i / 700); c = [X(st.f / g(t)), Y(st.f * t / g(t))]; s2 = Math.log(g(t * 1.001) / g(t)) / Math.log(1.001) > 1;
        if (q) { if (s2 || i % 12 < 7) seg(q[0], q[1], c[0], c[1], s2 ? T.figAccent : T.figMuted, s2 ? 2.8 : 2.2); } q = c; sg = s2;
      }
      seg(x0, Y(st.p), x1, Y(st.p), T.figAmber, 2, [7, 4]);
      ctx.restore();
      text('지금 압력', x1 - 6, Y(st.p) - 7, { a: 'right', c: T.figAmber, halo: true });
      text('냉각이 이긴다', X(3), Y(13500), { a: 'center', c: T.figMuted, halo: true }); text('가열이 이긴다', X(8), Y(560), { a: 'center', c: T.figMuted, halo: true });
      eq.forEach(function (e) { var n = st.p / e.t; if (n < N0 || n > N1) return; dot(X(n), Y(st.p), 5, e.ok ? T.figAccent : T.figPanel, e.ok ? T.figAccent : T.figMuted, 2); });
      var nn = Math.min(N1, Math.max(N0, st.p / now)), dir = pos < 1 ? rate(now) : 0; dot(X(nn), Y(st.p), 8, T.figRed, T.figInk, 1.5);
      if (Math.abs(dir) * YR > 0.02) { var s = dir > 0 ? -1 : 1, ax = X(nn) + s * 30; seg(X(nn) + s * 10, Y(st.p), ax, Y(st.p), T.figRed, 2.5); ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.moveTo(ax + s * 8, Y(st.p)); ctx.lineTo(ax, Y(st.p) - 5); ctx.lineTo(ax, Y(st.p) + 5); ctx.fill(); }
      text('덩이', X(nn), Y(st.p) + 24, { a: X(nn) > x1 - 24 ? 'right' : X(nn) < x0 + 24 ? 'left' : 'center', b: true, halo: true });
    }
    function graph(x0, y0, x1, y1, eq) {
      var TA = 10, TB = 12000, Y = function (t) { return y1 - Math.log(Math.min(TB, Math.max(TA, t)) / TA) / Math.log(TB / TA) * (y1 - y0); }, ax = run ? run.ax : 1e6, X = function (y) { return x0 + y / ax * (x1 - x0); }, i, n;
      box(x0, y0, x1, y1);
      [10, 100, 1000, 10000].forEach(function (t) { seg(x0, Y(t), x1, Y(t), T.rule, 1); text(t >= 10000 ? '10 000' : String(t), x0 - 6, Y(t) + 4, { a: 'right', c: T.figMuted }); });
      for (i = 0; i <= 4; i++) { n = ax / 1e4 * i / 4; seg(X(ax * i / 4), y1, X(ax * i / 4), y1 + 4, T.figLine, 1); text(String(Number(n.toPrecision(3))), X(ax * i / 4), y1 + 16, { a: i === 4 ? 'right' : 'center', c: T.figMuted }); }
      text('시간 (만 년)', (x0 + x1) / 2, y1 + 33, { a: 'center' }); text('온도 (K, 로그)', x0 - 44, y0 - 9, { b: true });
      eq.forEach(function (e) { seg(x0, Y(e.t), x1, Y(e.t), e.ok ? T.figAccent : T.figMuted, 1.5, e.ok ? [] : [4, 4]); text(e.ok ? '서는 균형' : '서지 못하는 균형', x1 - 6, Y(e.t) + (run && run.t0 > e.t ? 14 : -5), { a: 'right', c: e.ok ? T.figAccent : T.figMuted, halo: true }); });
      if (!run) { dot(x0, Y(st.t0), 6, T.figRed, T.figInk, 1.5); text('‘놓기’를 누르면 시작', x0 + 12, Y(st.t0) + 18, { halo: true }); return; }
      var y = pos * ax; ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.8; ctx.beginPath();
      for (i = 0; i <= 300; i++) { n = y * i / 300; if (i) ctx.lineTo(X(n), Y(at(n))); else ctx.moveTo(X(n), Y(at(n))); } ctx.stroke(); dot(X(y), Y(at(y)), 6, T.figRed, T.figInk, 1.5);
    }
    function draw() {
      T = api.tokens(); var w = cv.w, h = cv.h, eq = roots(), now = run ? at(pos * run.ax) : st.t0; ctx.clearRect(0, 0, w, h);
      if (w < 560) { plane(50, 24, w - 10, h * 0.5 - 44, eq, now); graph(50, h * 0.5 + 24, w - 10, h - 42, eq); }
      else { plane(50, 24, w * 0.52, h - 42, eq, now); graph(w * 0.52 + 62, 24, w - 12, h - 42, eq); }
      rN.set(eq.length + '개'); rE.set(eq.map(function (e) { return K(e.t) + ' K·' + sig(st.p / e.t) + ' cm⁻³(' + (e.ok ? '선다' : '서지 못한다') + ')'; }).join(', '));
      rP.set(K(now) + ' K'); rD.set(sig(st.p / now) + ' cm⁻³');
      rS.set(!run ? (rate(st.t0) > 0 ? '놓으면 데워진다' : '놓으면 식는다') : pos < 1 && Math.abs(rate(now)) * YR > 0.01 ? (rate(now) > 0 ? '데워지며 성겨진다' : '식으며 촘촘해진다') : run.end ? (run.end.t > 2500 ? '따뜻한 쪽에 멈췄다' : '찬 쪽에 멈췄다') : '아직 움직인다');
    }
    function reset() { loop.pause(); run = null; pos = 1; draw(); }
    var loop = api.loop(function (dt) { if (!run) return; pos = Math.min(1, pos + dt / 5); if (pos >= 1) loop.pause(); draw(); });
    loop.pause();
    var fmt = function (v) { return Number(Math.pow(10, v).toPrecision(3)); };
    api.slider({ id: id + 'p', label: '압력 P/k', min: Math.log10(300), max: Math.log10(20000), step: 0.0005, value: Math.log10(st.p), format: function (v) { return fmt(v) + ' K cm⁻³'; }, onInput: function (v) { st.p = fmt(v); reset(); } });
    api.slider({ id: id + 'f', label: '가열률 Γ/Γ₀', min: Math.log10(0.3), max: Math.log10(5), step: 0.0005, value: 0, format: function (v) { return Math.pow(10, v).toFixed(2); }, onInput: function (v) { st.f = +Math.pow(10, v).toFixed(2); reset(); } });
    api.slider({ id: id + 't', label: '처음 온도', min: Math.log10(20), max: Math.log10(8000), step: 0.0005, value: Math.log10(st.t0), format: function (v) { return fmt(v) + ' K'; }, onInput: function (v) { st.t0 = fmt(v); reset(); } });
    api.button('놓기', function () { run = solve(); if (api.reduced) { pos = 1; draw(); } else { pos = 0; loop.play(); draw(); } }, { primary: true });
    api.button('처음 온도로', function () { reset(); });
    api.onResize(draw); draw();
  }
});
