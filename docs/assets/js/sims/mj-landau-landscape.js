/* tstat-7 ⑦ 평균장 자기 일관 방정식과 란다우 자유 에너지 지형, 장을 왕복할 때의 이력.
   단위: τ = k_BT/zJ, η = h/zJ (평균장 T_c 에서 τ = 1).
   자기 일관 방정식 m = tanh[(m + η)/τ], 브래그–윌리엄스 f(m)/zJ = −m²/2 − ηm + τ[(1+m)/2 ln((1+m)/2) + (1−m)/2 ln((1−m)/2)],
   4차 란다우 전개 f ≈ −τ ln2 + (τ − 1)m²/2 + τm⁴/12 − ηm. */
(function () {
  function g(m, tau, eta) { return Math.tanh((m + eta) / tau); }
  function fBW(m, tau, eta) {
    var a = (1 + m) / 2, b = (1 - m) / 2;
    var S = (a > 0 ? a * Math.log(a) : 0) + (b > 0 ? b * Math.log(b) : 0);
    return -0.5 * m * m - eta * m + tau * S + tau * Math.LN2;   // m = 0, η = 0 에서 0 이 되게 상수를 더함
  }
  function fL(m, tau, eta) { return 0.5 * (tau - 1) * m * m + tau * Math.pow(m, 4) / 12 - eta * m; }
  function d2(m, tau) { return -1 + tau / (1 - m * m); }
  function roots(tau, eta) {   // m = g(m) 의 해와 종류
    var out = [], n = 4000, prev = null, pm = null;
    for (var k = 0; k <= n; k++) {
      var m = -0.999999 + 1.999998 * k / n, v = g(m, tau, eta) - m;
      if (prev !== null && (v === 0 || (v > 0) !== (prev > 0))) {
        var lo = pm, hi = m;
        for (var it = 0; it < 60; it++) { var mid = (lo + hi) / 2, vm = g(mid, tau, eta) - mid; if ((vm > 0) === (prev > 0)) lo = mid; else hi = mid; }
        var mr = (lo + hi) / 2;
        if (!out.length || Math.abs(out[out.length - 1].m - mr) > 1e-6) out.push({ m: mr });
      }
      prev = v; pm = m;
    }
    var mins = out.filter(function (r) { return d2(r.m, tau) > 0; });
    var best = null; mins.forEach(function (r) { if (!best || fBW(r.m, tau, eta) < fBW(best.m, tau, eta)) best = r; });
    out.forEach(function (r) { r.kind = d2(r.m, tau) <= 0 ? 'unstable' : (fBW(r.m, tau, eta) - fBW(best.m, tau, eta) < 1e-9 ? 'stable' : 'meta'); });
    return out;
  }
  function relax(m, tau, eta, n) { for (var k = 0; k < n; k++) m += 0.25 * (g(m, tau, eta) - m); return m; }
  var core = { g: g, fBW: fBW, fL: fL, roots: roots, relax: relax };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-landau-landscape', {
    title: '평균장 자기 일관 방정식과 란다우 자유 에너지 지형',
    caption: '왼쪽은 직선 y = m 과 곡선 y = tanh[(m + h/zJ)/(k_BT/zJ)]의 교점(채운 원: 안정, 빈 원: 준안정, ×: 불안정), 가운데는 브래그–윌리엄스 자유 에너지 f(m)(실선)과 그 4차 란다우 전개(파선), 공은 계의 현재 상태이다. '
      + '공은 자유 에너지를 낮추는 쪽으로 가장 가까운 골까지만 굴러가므로, 다른 골이 더 깊어져도 넘어가지 못하고 준안정 상태에 머물 수 있다. '
      + '"장 왕복"을 누르면 h 를 +0.3zJ → −0.3zJ → +0.3zJ 로 천천히 바꾸며 오른쪽에 m–h 궤적을 그린다. T < T_c 와 T > T_c 에서 궤적을 비교해 보자. '
      + '평균장(요동 무시) 모형이며 실제 계에서는 핵생성 때문에 이력의 폭이 이보다 좁다. 란다우 전개는 m 이 작을 때만 맞는다.',
    init: function (api) {
      var st = { tau: 0.8, eta: 0, m: 0.02, run: !api.reduced };
      var trace = [], sweep = null;
      var rM = api.readout('m = '), rS = api.readout('현재 상태: '), rR = api.readout('교점 수 = ');
      var sT = api.slider({ id: 'mj-landau-landscape-T', label: '온도 k_BT/zJ (= T/T_c)', min: 0.5, max: 1.5, step: 0.01, value: st.tau,
        format: function (v) { return (+v).toFixed(2); }, onInput: function (v) { st.tau = v; trace = []; settle(); show(); } });
      var sH = api.slider({ id: 'mj-landau-landscape-h', label: '외부 장 h/zJ', min: -0.3, max: 0.3, step: 0.005, value: st.eta,
        format: function (v) { return (+v).toFixed(3).replace('-', '−'); }, onInput: function (v) { st.eta = v; settle(); record(); show(); } });
      var hOut = sH.input.parentNode.querySelector('output');
      var g1 = api.group();
      api.button('장 왕복', function () { startSweep(); }, { primary: true, parent: g1 });
      api.button('m = 0 근처에서 다시', function () { st.m = (Math.random() < 0.5 ? -1 : 1) * 0.02; settle(); show(); }, { parent: g1 });
      api.button('궤적 지우기', function () { trace = []; show(); }, { parent: g1 });
      var g2 = api.group();
      [1.2, 1.0, 0.8].forEach(function (v) {
        api.button('T/T_c = ' + v.toFixed(1), function () { sweep = null; st.eta = 0; sH.set(0); sT.set(v); }, { parent: g2 });
      });

      function settle() { if (!st.run) st.m = relax(st.m, st.tau, st.eta, 4000); }
      function record() { trace.push([st.eta, st.m]); if (trace.length > 4000) trace.shift(); }
      function startSweep() {
        trace = []; sweep = { targets: [0.3, -0.3, 0.3], i: 0 };
        if (!st.run) {   // 움직임 줄이기: 한꺼번에 계산
          while (sweep) { advance(0.002); st.m = relax(st.m, st.tau, st.eta, 3000); record(); }
          sH.input.value = st.eta; hOut.textContent = st.eta.toFixed(3).replace('-', '−'); show();
        }
      }
      function advance(d) {
        var tgt = sweep.targets[sweep.i], dir = tgt > st.eta ? 1 : -1;
        st.eta += dir * d;
        if ((dir > 0 && st.eta >= tgt) || (dir < 0 && st.eta <= tgt)) { st.eta = tgt; sweep.i++; if (sweep.i >= sweep.targets.length) sweep = null; }
      }

      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.0 : 0.42; }, label: '자기 일관 방정식의 그래프, 자유 에너지 지형, m–h 궤적' });
      var ctx = cv.ctx;
      function txt(T, s, x, y, col, al, size) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (size || 12) + 'px ' + T.fontBody; ctx.fillText(s, x, y); }
      function txtBg(T, s, x, y, col) { ctx.font = '11px ' + T.fontBody; var w = ctx.measureText(s).width; ctx.globalAlpha = 0.85; ctx.fillStyle = T.figPaper; ctx.fillRect(x - 2, y - 11, w + 4, 15); ctx.globalAlpha = 1; txt(T, s, x, y, col, 'left', 11); }
      function frame(T, R, xr, yr, xl, yl, title, xt, yt) {
        var X = function (x) { return R.x + (x - xr[0]) / (xr[1] - xr[0]) * R.w; }, Y = function (y) { return R.y + R.h - (y - yr[0]) / (yr[1] - yr[0]) * R.h; };
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([2, 3]);
        xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), R.y); ctx.lineTo(X(v), R.y + R.h); ctx.stroke(); });
        yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(R.x, Y(v)); ctx.lineTo(R.x + R.w, Y(v)); ctx.stroke(); });
        ctx.setLineDash([]); ctx.strokeStyle = T.figInk; ctx.strokeRect(R.x, R.y, R.w, R.h);
        xt.forEach(function (v) { txt(T, String(v).replace('-', '−'), X(v), R.y + R.h + 13, T.figMuted, 'center', 11); });
        yt.forEach(function (v) { txt(T, String(v).replace('-', '−'), R.x - 4, Y(v) + 4, T.figMuted, 'right', 11); });
        txt(T, xl, R.x + R.w / 2, R.y + R.h + 27, T.figInk, 'center', 12);
        txt(T, title, R.x, R.y - 7, T.figInk, 'left', 12);
        if (yl) { ctx.save(); ctx.translate(R.x - 30, R.y + R.h / 2); ctx.rotate(-Math.PI / 2); txt(T, yl, 0, 0, T.figInk, 'center', 12); ctx.restore(); }
        return { X: X, Y: Y };
      }
      function curve(F, xs, fn, col, w, dash, yr) {
        ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.beginPath();
        var on = false;
        xs.forEach(function (x) {
          var y = fn(x);
          if (!isFinite(y) || y < yr[0] || y > yr[1]) { on = false; return; }
          if (on) ctx.lineTo(F.X(x), F.Y(y)); else { ctx.moveTo(F.X(x), F.Y(y)); on = true; }
        });
        ctx.stroke(); ctx.setLineDash([]);
      }
      function marker(T, F, m, y, kind) {
        var x = F.X(m), yy = F.Y(y);
        ctx.lineWidth = 2;
        if (kind === 'stable') { ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(x, yy, 5, 0, 7); ctx.fill(); }
        else if (kind === 'meta') { ctx.strokeStyle = T.figRed; ctx.fillStyle = T.figPaper; ctx.beginPath(); ctx.arc(x, yy, 5, 0, 7); ctx.fill(); ctx.stroke(); }
        else { ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(x - 5, yy - 5); ctx.lineTo(x + 5, yy + 5); ctx.moveTo(x - 5, yy + 5); ctx.lineTo(x + 5, yy - 5); ctx.stroke(); }
      }
      var MS = []; for (var k = 0; k <= 300; k++) MS.push(-0.999 + 1.998 * k / 300);
      function show() {
        var R = roots(st.tau, st.eta), near = null;
        R.forEach(function (r) { if (r.kind !== 'unstable' && (!near || Math.abs(r.m - st.m) < Math.abs(near.m - st.m))) near = r; });
        rM.set(st.m.toFixed(3).replace('-', '−'));
        var moving = !near || Math.abs(near.m - st.m) > 2e-3;
        rS.set(moving ? '골을 향해 움직이는 중' : (near.kind === 'stable' ? '안정(가장 깊은 골)' : '준안정(더 깊은 골이 따로 있음)'));
        rR.set(String(R.length));
        draw(R);
      }
      function draw(R) {
        var T = api.tokens(), w = cv.w, h = cv.h, wide = w >= 560, P;
        ctx.clearRect(0, 0, w, h);
        if (wide) { var pw = (w - 160) / 3; P = [0, 1, 2].map(function (i) { return { x: 44 + i * (pw + 50), y: 22, w: pw, h: h - 64 }; }); }
        else { var ph = (h - 3 * 66) / 3; P = [0, 1, 2].map(function (i) { return { x: 48, y: 22 + i * (ph + 66), w: w - 62, h: ph }; }); }
        var tau = st.tau, eta = st.eta;
        // (가) 자기 일관 방정식
        var A = frame(T, P[0], [-1, 1], [-1.1, 1.1], 'm', 'y', '자기 일관 방정식', [-1, 0, 1], [-1, 0, 1]);
        curve(A, MS, function (m) { return m; }, T.figInk, 1.5, null, [-1.1, 1.1]);
        curve(A, MS, function (m) { return g(m, tau, eta); }, T.figBlue, 2.2, null, [-1.1, 1.1]);
        R.forEach(function (r) { marker(T, A, r.m, r.m, r.kind); });
        txtBg(T, 'y = tanh[(m + h/zJ)/(k_BT/zJ)]', P[0].x + 4, P[0].y + 14, T.figBlue);
        // (나) 자유 에너지
        var fs = MS.map(function (m) { return fBW(m, tau, eta); }), lo = Math.min.apply(null, fs);
        var hi = Math.max(fBW(0.95, tau, eta), fBW(-0.95, tau, eta), lo + 0.05); hi = Math.min(hi, lo + 0.45);
        var pad = (hi - lo) * 0.1, yr = [lo - pad, hi + pad];
        var B = frame(T, P[1], [-1, 1], yr, 'm', 'f(m)/zJ', '자유 에너지 지형', [-1, 0, 1], []);
        curve(B, MS, function (m) { return fL(m, tau, eta); }, T.figAmber, 2, [6, 4], yr);
        curve(B, MS, function (m) { return fBW(m, tau, eta); }, T.figInk, 2.2, null, yr);
        var by = fBW(st.m, tau, eta), r0 = 7;
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(B.X(st.m), B.Y(by) - r0, r0, 0, 7); ctx.fill();
        txtBg(T, '실선: 평균장  파선: 4차 란다우', P[1].x + 4, P[1].y + 14, T.figMuted);
        // (다) m–h 궤적
        var Cc = frame(T, P[2], [-0.3, 0.3], [-1.05, 1.05], 'h/zJ', 'm', 'm–h 궤적', [-0.3, 0, 0.3], [-1, 0, 1]);
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.beginPath();
        trace.forEach(function (p, i) { var x = Cc.X(p[0]), y = Cc.Y(p[1]); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        ctx.stroke();
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(Cc.X(eta), Cc.Y(st.m), 5, 0, 7); ctx.fill();
        txtBg(T, 'k_BT/zJ = ' + tau.toFixed(2), P[2].x + 4, P[2].y + 14, T.figMuted);
      }
      var loop = api.loop(function (dt) {
        if (!(dt > 0)) return;
        if (sweep) { advance(Math.min(dt, 0.05) * 0.1); sH.input.value = st.eta; hOut.textContent = st.eta.toFixed(3).replace('-', '−'); }
        st.m = relax(st.m, st.tau, st.eta, 20);
        if (sweep) record();
        show();
      });
      if (!st.run) { loop.pause(); st.m = relax(st.m, st.tau, st.eta, 4000); }
      api.onResize(show);
      show();
    },
  });
})();
