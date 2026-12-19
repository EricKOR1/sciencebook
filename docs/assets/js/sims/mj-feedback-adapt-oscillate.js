/* 세포생물학 7 음성 되먹임의 적응과 진동: 비일관 앞먹임 적응 회로(S·X·R)와 N단계 굿윈 고리(α, n, N에 따른 감쇠·지속 진동) */
Sims.register('mj-feedback-adapt-oscillate', {
  title: '음성 되먹임 고리 — 적응과 진동',
  caption: '적응 모드: dR/dt = k₁S − k₂XR, dX/dt = k₃S − k₄X (k₁ = k₂ = k₃ = 1, 시간 무차원). t = 0 에 자극 S 를 1 에서 S₁ 으로 올리면 R(빨강)는 곧바로 솟았다가 느린 억제자 X(파랑)가 따라오면서 원래 값 R* = k₁k₄/(k₂k₃) = k₄ 로 돌아온다(정확한 적응). 오른쪽은 계단 크기에 따른 봉우리 높이이다. 기본값(k₄ = 1, S₁ = 3)에서 봉우리는 t ≈ 0.64 에 약 1.55 이다. 굿윈 모드: dx₁/dt = α/(1 + x_Nⁿ) − x₁, dxᵢ/dt = xᵢ₋₁ − xᵢ (i = 2…N). 왼쪽은 마지막 단계 x_N 의 시간 경과(점선은 고정점 x*), 오른쪽은 x₁–x_N 위상 평면이다. 고정점의 고리 이득 g = n·x*ⁿ/(1 + x*ⁿ) 가 sec^N(π/N)(3단계 8, 4단계 4, 5단계 약 2.9, 6단계 2.37)을 넘으면 고정점이 불안정해져 지속 진동(한계 순환)이 생기고, 못 미치면 감쇠 진동으로 x* 에 가라앉는다. 판정은 선형화 행렬의 가장 큰 실수부 −1 + g^(1/N)·cos(π/N) 의 부호로 한다. 3단계에서 경계는 α = 100 일 때 n ≈ 8.1, α = 10 일 때 n ≈ 9.1 이고, α = 1 이면 x* < 1 이라 n = 16 까지 올려도 이득이 8 에 못 미쳐 진동하지 않는다. 적분은 4차 룽게–쿠타(간격 0.01)이다.',
  init: function (api) {
    var st = { mode: 'ad', k4: 1, S1: 3, n: 10, la: 2, N: 3, prog: 1 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.5; }, label: '적응 회로의 S, X, R 시간 경과 또는 굿윈 고리의 시간 경과와 위상 평면' });
    var ctx = cv.ctx;
    function ro(label) { var r = api.readout(label); return { set: r.set, span: api.readouts.lastChild }; }
    var rPk = ro('R 봉우리 '), rPt = ro('봉우리 시각 '), rRs = ro('적응 후 R* ');
    var rXs = ro('고정점 x* '), rG = ro('이득 g '), rNeed = ro('필요 이득 '), rEig = ro('최대 실수부 '), rV = ro('판정 '), rP = ro('주기 ');
    var adRo = [rPk, rPt, rRs], gwRo = [rXs, rG, rNeed, rEig, rV, rP];

    var gM = api.group();
    var bAd = api.button('적응 회로', function () { setMode('ad'); }, { parent: gM, toggle: true, pressed: true });
    var bGw = api.button('굿윈 고리', function () { setMode('gw'); }, { parent: gM, toggle: true });
    api.button('다시 재생', function () { replay(); }, { parent: gM });

    var gA = api.group();
    var sK4 = api.slider({ parent: gA, id: 'mj-feedback-adapt-oscillate-k4', label: '억제자 제거 속도 k₄', min: 0.1, max: 5, step: 0.05, value: st.k4,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.k4 = v; recompute(); } });
    var sS1 = api.slider({ parent: gA, id: 'mj-feedback-adapt-oscillate-s1', label: '자극 계단 1 → S₁', min: 1, max: 10, step: 0.1, value: st.S1,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.S1 = v; recompute(); } });
    var gA2 = api.group(gA);
    api.button('기본값(k₄ 1, S₁ 3)', function () { sK4.set(1); sS1.set(3); }, { parent: gA2, primary: true });
    api.button('큰 계단(S₁ 10)', function () { sS1.set(10); }, { parent: gA2 });

    var gG = api.group();
    var sN = api.slider({ parent: gG, id: 'mj-feedback-adapt-oscillate-n', label: '힐 계수 n', min: 1, max: 16, step: 0.1, value: st.n,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.n = v; recompute(); } });
    var sA = api.slider({ parent: gG, id: 'mj-feedback-adapt-oscillate-alpha', label: '최대 생성 속도 α (로그)', min: 0, max: 3, step: 0.01, value: st.la,
      format: function (v) { var a = Math.pow(10, v); return a >= 10 ? a.toFixed(0) : a.toFixed(2); }, onInput: function (v) { st.la = v; recompute(); } });
    var sNs = api.slider({ parent: gG, id: 'mj-feedback-adapt-oscillate-stages', label: '단계 수 N', min: 3, max: 6, step: 1, value: st.N,
      format: function (v) { return String(v); }, onInput: function (v) { st.N = v; recompute(); } });
    var gG2 = api.group(gG);
    api.button('기본값(α 100, n 10, 3단계)', function () { sA.set(2); sNs.set(3); sN.set(10); }, { parent: gG2, primary: true });
    api.button('경계 아래(n 7.5)', function () { sA.set(2); sNs.set(3); sN.set(7.5); }, { parent: gG2 });
    api.button('α = 1, n = 16', function () { sA.set(0); sNs.set(3); sN.set(16); }, { parent: gG2 });
    api.button('5단계, n = 4', function () { sA.set(2); sNs.set(5); sN.set(4); }, { parent: gG2 });

    function mn(s) { return String(s).replace(/-/g, '−'); }

    // ---------- 계산 ----------
    var res = null;
    function adapt() {
      var k4 = st.k4, S = st.S1, X = 1 / k4, R = k4, h = 0.01, Tend = Math.min(60, Math.max(8, 6 / k4)), t = 0;
      var pts = [{ t: -0.15 * Tend, S: 1, X: X, R: R }, { t: 0, S: 1, X: X, R: R }];
      var f = function (x, r) { return [S - k4 * x, S - x * r]; };
      var pk = R, pkt = 0, n = Math.round(Tend / h);
      for (var i = 0; i < n; i++) {
        var a = f(X, R), b = f(X + h / 2 * a[0], R + h / 2 * a[1]), c = f(X + h / 2 * b[0], R + h / 2 * b[1]), d = f(X + h * c[0], R + h * c[1]);
        X += h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); R += h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]); t += h;
        if (R > pk) { pk = R; pkt = t; }
        if (i % 4 === 3) pts.push({ t: t, S: S, X: X, R: R });
      }
      return { pts: pts, pk: pk, pkt: pkt, Rs: k4, Tend: Tend };
    }
    function peakOf(k4, S) {
      var X = 1 / k4, R = k4, h = 0.01, pk = R, Tend = Math.min(60, Math.max(8, 6 / k4));
      for (var i = 0; i < Tend / h; i++) {
        var dX = S - k4 * X, dR = S - X * R;
        var X2 = X + h / 2 * dX, R2 = R + h / 2 * dR;
        X += h * (S - k4 * X2); R += h * (S - X2 * R2);
        if (R > pk) pk = R;
        if (R < pk * 0.98 && dR < 0) break;
      }
      return pk;
    }
    function xstar(a, n) { var lo = 0, hi = a; for (var k = 0; k < 100; k++) { var m = (lo + hi) / 2; if (m * (1 + Math.pow(m, n)) < a) lo = m; else hi = m; } return (lo + hi) / 2; }
    function goodwin() {
      var a = Math.pow(10, st.la), n = st.n, N = st.N, xs = xstar(a, n), p = Math.pow(xs, n), g = n * p / (1 + p);
      var need = Math.pow(1 / Math.cos(Math.PI / N), N), eig = -1 + Math.pow(g, 1 / N) * Math.cos(Math.PI / N);
      var x = []; for (var i = 0; i < N; i++) x.push(xs); x[0] = xs * 1.5;
      var h = 0.01, Tend = 25 * N, steps = Math.round(Tend / h), t = 0, pts = [];
      var F = function (y) { var d = [a / (1 + Math.pow(Math.max(y[N - 1], 0), n)) - y[0]]; for (var j = 1; j < N; j++) d.push(y[j - 1] - y[j]); return d; };
      var add = function (y, k, s) { return y.map(function (v, j) { return v + s * k[j]; }); };
      var peaks = [], prev2 = null, prev1 = null;
      for (var s = 0; s < steps; s++) {
        if (s % 5 === 0) pts.push({ t: t, x1: x[0], xN: x[N - 1] });
        var k1 = F(x), k2 = F(add(x, k1, h / 2)), k3 = F(add(x, k2, h / 2)), k4 = F(add(x, k3, h));
        x = x.map(function (v, j) { return v + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]); }); t += h;
        var v = x[N - 1];
        if (prev2 !== null && prev1 > prev2 && prev1 >= v && t > Tend / 2) peaks.push(t - h);
        prev2 = prev1; prev1 = v;
      }
      pts.push({ t: t, x1: x[0], xN: x[N - 1] });
      var tail = pts.filter(function (q) { return q.t > Tend * 2 / 3; }), mx = -1e9, mi = 1e9;
      tail.forEach(function (q) { mx = Math.max(mx, q.xN); mi = Math.min(mi, q.xN); });
      var amp = (mx - mi) / 2, per = peaks.length > 2 ? (peaks[peaks.length - 1] - peaks[0]) / (peaks.length - 1) : NaN;
      return { a: a, xs: xs, g: g, need: need, eig: eig, pts: pts, amp: amp, per: per, Tend: Tend };
    }
    function recompute() {
      res = st.mode === 'ad' ? adapt() : goodwin();
      if (st.mode === 'ad') {
        rPk.set(res.pk.toFixed(3)); rPt.set('t ≈ ' + res.pkt.toFixed(2)); rRs.set(res.Rs.toFixed(2) + ' (= k₄, S 와 무관)');
      } else {
        rXs.set(res.xs.toFixed(3)); rG.set(res.g.toFixed(2)); rNeed.set(res.need.toFixed(2)); rEig.set(mn(res.eig.toFixed(3)));
        rV.set(res.eig > 0 ? '지속 진동(한계 순환)' : '감쇠 진동 → x* 에 가라앉음');
        rP.set(res.eig > 0 && isFinite(res.per) ? res.per.toFixed(2) : '−');
      }
      replay();
    }

    // ---------- 재생 ----------
    var loop = api.loop(function (dt) { st.prog = Math.min(1, st.prog + dt / 3); draw(); if (st.prog >= 1) loop.pause(); });
    function replay() { if (api.reduced) { st.prog = 1; draw(); return; } st.prog = 0; draw(); loop.play(); }

    function setMode(m) {
      st.mode = m;
      bAd.setAttribute('aria-pressed', m === 'ad' ? 'true' : 'false');
      bGw.setAttribute('aria-pressed', m === 'gw' ? 'true' : 'false');
      gA.style.display = m === 'ad' ? '' : 'none'; gG.style.display = m === 'gw' ? '' : 'none';
      adRo.forEach(function (r) { r.span.hidden = m !== 'ad'; });
      gwRo.forEach(function (r) { r.span.hidden = m !== 'gw'; });
      recompute();
    }

    // ---------- 그리기 ----------
    function grid(T, a, b, c, d) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); ctx.setLineDash([]); }
    function panel(T, b, xr, yr, xt, yt, xl, yl, title) {
      var x0 = b[0], y0 = b[1], w = b[2], h = b[3];
      var sx = function (v) { return x0 + (v - xr[0]) / (xr[1] - xr[0]) * w; };
      var sy = function (v) { return y0 + h - (v - yr[0]) / (yr[1] - yr[0]) * h; };
      ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, w, h);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, w, h);
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      xt.forEach(function (v) { var X = sx(v); grid(T, X, y0, X, y0 + h); ctx.fillStyle = T.figMuted; ctx.fillText(mn(+v.toPrecision(4)), X, y0 + h + 3); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      yt.forEach(function (v) { var Y = sy(v); grid(T, x0, Y, x0 + w, Y); ctx.fillStyle = T.figMuted; ctx.fillText(mn(+v.toPrecision(4)), x0 - 4, Y); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(xl, x0 + w / 2, y0 + h + 17);
      ctx.save(); ctx.translate(x0 - 36, y0 + h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(title, x0, y0 - 7);
      return { sx: sx, sy: sy, clip: [x0, y0, w, h] };
    }
    function poly(P, pts, col, wdt, dash) {
      if (pts.length < 2) return;
      ctx.save(); ctx.beginPath(); ctx.rect(P.clip[0], P.clip[1], P.clip[2], P.clip[3]); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.setLineDash(dash || []); ctx.lineJoin = 'round'; ctx.beginPath();
      pts.forEach(function (p, k) { var X = P.sx(p[0]), Y = P.sy(p[1]); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.stroke(); ctx.restore();
    }
    function dot(P, x, y, col, r) { ctx.beginPath(); ctx.arc(P.sx(x), P.sy(y), r || 5, 0, 7); ctx.fillStyle = col; ctx.fill(); }
    function legend(T, x, y, items) {
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      items.forEach(function (it, k) {
        ctx.strokeStyle = it[0]; ctx.lineWidth = 2.5; ctx.setLineDash(it[2] || []);
        ctx.beginPath(); ctx.moveTo(x, y + k * 15); ctx.lineTo(x + 16, y + k * 15); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figInk; ctx.fillText(it[1], x + 21, y + k * 15);
      });
    }
    function nice(v) { var e = Math.pow(10, Math.floor(Math.log10(v))), m = v / e; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e; }
    function ticks(a, b, n) { var s = nice((b - a) / n), out = []; for (var v = Math.ceil(a / s - 1e-9) * s; v <= b + 1e-9; v += s) out.push(+v.toFixed(6)); return out; }
    function boxes(W, H, narrow) {
      if (narrow) { var ph = (H - 10) / 2; return [[52, 26, W - 68, ph - 66], [52, 26 + ph, W - 68, ph - 66]]; }
      return [[56, 26, W * 0.6 - 76, H - 72], [W * 0.6 + 50, 26, W * 0.4 - 66, H - 72]];
    }

    function draw() {
      if (!res) return;
      var T = api.tokens(), W = cv.w, H = cv.h, B = boxes(W, H, W < 560);
      ctx.clearRect(0, 0, W, H);
      if (st.mode === 'ad') {
        var t0 = res.pts[0].t, tE = res.Tend, tc = t0 + (tE - t0) * st.prog;
        var ym = Math.max(st.S1, res.pk, 1 / st.k4) * 1.08;
        var P = panel(T, B[0], [t0, tE], [0, ym], ticks(0, tE, 4), ticks(0, ym, 4), '시간 (무차원)', '농도 (무차원)', '① 계단 자극에 대한 응답');
        var vis = res.pts.filter(function (q) { return q.t <= tc; });
        poly(P, [[t0, st.k4], [tE, st.k4]], T.figMuted, 1.2, [4, 4]);
        poly(P, vis.map(function (q) { return [q.t, q.S]; }).concat(tc > 0 ? [[0, st.S1], [Math.min(tc, tE), st.S1]] : []).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }), T.figMuted, 2.2);
        poly(P, vis.map(function (q) { return [q.t, q.X]; }), T.figBlue, 2.4);
        poly(P, vis.map(function (q) { return [q.t, q.R]; }), T.figRed, 2.8);
        if (tc >= res.pkt) {
          dot(P, res.pkt, res.pk, T.figRed, 5);
          ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figRed; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
          ctx.fillText('봉우리 ' + res.pk.toFixed(2), P.sx(res.pkt) + 7, P.sy(res.pk) - 2);
        }
        legend(T, P.clip[0] + P.clip[2] - 130, P.clip[1] + 14, [[T.figMuted, '자극 S'], [T.figBlue, '억제자 X'], [T.figRed, '반응 R'], [T.figMuted, 'R* = k₄', [4, 4]]]);
        // ② 봉우리 높이 대 계단 크기
        var cur = [], ymx = 0;
        for (var s = 1; s <= 10.001; s += 0.25) { var pk = peakOf(st.k4, s); cur.push([s, pk]); ymx = Math.max(ymx, pk); }
        ymx = Math.max(ymx, st.k4 * 1.2) * 1.1;
        var P2 = panel(T, B[1], [1, 10], [0, ymx], [1, 4, 7, 10], ticks(0, ymx, 4), '계단 크기 S₁', 'R 봉우리', '② 계단 크기와 봉우리');
        poly(P2, [[1, st.k4], [10, st.k4]], T.figMuted, 1.2, [4, 4]);
        poly(P2, cur, T.figRed, 2.4);
        dot(P2, st.S1, res.pk, T.figInk, 5);
      } else {
        var r = res, n = r.pts.length, k = Math.max(2, Math.round(n * st.prog));
        var vis2 = r.pts.slice(0, k);
        var mxN = 0, mx1 = 0; r.pts.forEach(function (q) { mxN = Math.max(mxN, q.xN); mx1 = Math.max(mx1, q.x1); });
        mxN *= 1.08; mx1 *= 1.08;
        var P3 = panel(T, B[0], [0, r.Tend], [0, mxN], ticks(0, r.Tend, 5), ticks(0, mxN, 4), '시간 (무차원)', 'x_N', '① 마지막 단계 x' + sub(st.N) + ' 의 시간 경과');
        poly(P3, [[0, r.xs], [r.Tend, r.xs]], T.figMuted, 1.2, [4, 4]);
        poly(P3, vis2.map(function (q) { return [q.t, q.xN]; }), r.eig > 0 ? T.figRed : T.figBlue, 2.2);
        ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
        ctx.fillText('점선: x* = ' + r.xs.toFixed(2), P3.clip[0] + P3.clip[2] - 6, P3.clip[1] + 6);
        var P4 = panel(T, B[1], [0, mx1], [0, mxN], ticks(0, mx1, 3), ticks(0, mxN, 4), 'x₁', 'x' + sub(st.N), '② 위상 평면 x₁–x' + sub(st.N));
        poly(P4, vis2.map(function (q) { return [q.x1, q.xN]; }), r.eig > 0 ? T.figRed : T.figBlue, 1.8);
        dot(P4, r.xs, r.xs, T.figInk, 5);
        var last = vis2[vis2.length - 1]; dot(P4, last.x1, last.xN, T.figViolet, 4);
      }
    }
    function sub(N) { return '₀₁₂₃₄₅₆₇₈₉'.charAt(N); }

    api.onResize(draw);
    api.onTheme(draw);
    setMode('ad');
  }
});
