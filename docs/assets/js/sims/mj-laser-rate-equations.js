/* 광학 6 레이저와 현대 광학: 비율 방정식 탐색기 — 4준위·3준위 연속 펌핑(문턱, 이득 고정, 완화 진동, 출력–펌프 직선)과 Q 스위칭 거대 펄스 */
(function () {
  // ───── 계산 핵심(무차원). node 로 검산할 수 있게 _core 로 내보낸다 ─────
  var C = 2.99792458e8, LEN = 0.10, NIDX = 1.82, ALPHA = 0.20, QR = 808 / 1064, BETA = 1e-8;
  function cavity(R2) {
    var gout = Math.log(1 / R2) / (2 * LEN), atot = ALPHA + gout;
    return { gout: gout, atot: atot, tp: NIDX / (C * atot), eta: QR * gout / atot };
  }
  var ATOT_REF = NIDX / (C * 1e-8);                          // τp = 10 ns 인 기준 공진기
  var R2_A = Math.exp(-2 * LEN * (ATOT_REF - ALPHA));         // 활동 A 조건(τp = 10 ns)의 R2
  function nuOf(atot) { return 200 * ATOT_REF / atot; }      // 3준위: N/N_th (기준에서 N/2N_th = 100)

  // 도르만–프린스 5(4) 적응 걸음. f(t, y, dy), y 는 길이 2. onStep(t, y) 를 걸음마다 부른다.
  function dopri(f, t0, y0, T, rtol, atol, hmax, onStep, maxSteps) {
    var a21 = 1 / 5, a31 = 3 / 40, a32 = 9 / 40, a41 = 44 / 45, a42 = -56 / 15, a43 = 32 / 9,
      a51 = 19372 / 6561, a52 = -25360 / 2187, a53 = 64448 / 6561, a54 = -212 / 729,
      a61 = 9017 / 3168, a62 = -355 / 33, a63 = 46732 / 5247, a64 = 49 / 176, a65 = -5103 / 18656,
      b1 = 35 / 384, b3 = 500 / 1113, b4 = 125 / 192, b5 = -2187 / 6784, b6 = 11 / 84,
      e1 = 71 / 57600, e3 = -71 / 16695, e4 = 71 / 1920, e5 = -17253 / 339200, e6 = 22 / 525, e7 = -1 / 40;
    var n = y0.length, y = y0.slice(), t = t0, h = Math.min(hmax, 1e-6), steps = 0;
    var k1 = [], k2 = [], k3 = [], k4 = [], k5 = [], k6 = [], k7 = [], yt = [], yn = [], i;
    f(t, y, k1);
    while (t < T && steps < maxSteps) {
      if (t + h > T) h = T - t;
      for (i = 0; i < n; i++) yt[i] = y[i] + h * a21 * k1[i]; f(t + h / 5, yt, k2);
      for (i = 0; i < n; i++) yt[i] = y[i] + h * (a31 * k1[i] + a32 * k2[i]); f(t + 0.3 * h, yt, k3);
      for (i = 0; i < n; i++) yt[i] = y[i] + h * (a41 * k1[i] + a42 * k2[i] + a43 * k3[i]); f(t + 0.8 * h, yt, k4);
      for (i = 0; i < n; i++) yt[i] = y[i] + h * (a51 * k1[i] + a52 * k2[i] + a53 * k3[i] + a54 * k4[i]); f(t + 8 / 9 * h, yt, k5);
      for (i = 0; i < n; i++) yt[i] = y[i] + h * (a61 * k1[i] + a62 * k2[i] + a63 * k3[i] + a64 * k4[i] + a65 * k5[i]); f(t + h, yt, k6);
      for (i = 0; i < n; i++) yn[i] = y[i] + h * (b1 * k1[i] + b3 * k3[i] + b4 * k4[i] + b5 * k5[i] + b6 * k6[i]);
      f(t + h, yn, k7);
      var err = 0;
      for (i = 0; i < n; i++) {
        var ei = h * (e1 * k1[i] + e3 * k3[i] + e4 * k4[i] + e5 * k5[i] + e6 * k6[i] + e7 * k7[i]);
        var sc = atol + rtol * Math.max(Math.abs(y[i]), Math.abs(yn[i]));
        err = Math.max(err, Math.abs(ei) / sc);
      }
      steps++;
      if (err <= 1 || h < 1e-14) {
        t += h; for (i = 0; i < n; i++) { y[i] = yn[i]; k1[i] = k7[i]; }
        onStep(t, y);
      }
      var fac = err > 0 ? 0.9 * Math.pow(err, -0.2) : 5;
      h = Math.min(hmax, h * Math.min(5, Math.max(0.2, fac)));
    }
    return { y: y, steps: steps };
  }

  // 로젠브록 2(3) (Shampine–Reichelt ode23s, 자율계). 뻣뻣한 구간(문턱 아래의 씨앗 항)에서도 안정하다.
  function ros23(f, jac, y0, T, rtol, atol, hmax, onStep, maxSteps) {
    var d = 1 / (2 + Math.SQRT2), e32 = 6 + Math.SQRT2;
    var y = y0.slice(), t = 0, h = 1e-7, steps = 0, J = [0, 0, 0, 0], F0 = [0, 0], F1 = [0, 0], F2 = [0, 0], yt = [0, 0];
    function solve(W, b) { var det = W[0] * W[3] - W[1] * W[2]; return [(W[3] * b[0] - W[1] * b[1]) / det, (W[0] * b[1] - W[2] * b[0]) / det]; }
    while (t < T && steps < maxSteps) {
      if (t + h > T) h = T - t;
      f(y, F0); jac(y, J);
      var W = [1 - h * d * J[0], -h * d * J[1], -h * d * J[2], 1 - h * d * J[3]];
      var k1 = solve(W, F0);
      yt[0] = y[0] + 0.5 * h * k1[0]; yt[1] = y[1] + 0.5 * h * k1[1]; f(yt, F1);
      var k2 = solve(W, [F1[0] - k1[0], F1[1] - k1[1]]); k2[0] += k1[0]; k2[1] += k1[1];
      var yn = [y[0] + h * k2[0], y[1] + h * k2[1]]; f(yn, F2);
      var k3 = solve(W, [F2[0] - e32 * (k2[0] - F1[0]) - 2 * (k1[0] - F0[0]), F2[1] - e32 * (k2[1] - F1[1]) - 2 * (k1[1] - F0[1])]);
      var err = 0;
      for (var i = 0; i < 2; i++) {
        var ei = h / 6 * (k1[i] - 2 * k2[i] + k3[i]);
        err = Math.max(err, Math.abs(ei) / (atol + rtol * Math.max(Math.abs(y[i]), Math.abs(yn[i]))));
      }
      steps++;
      if (err <= 1 || h < 1e-13) { t += h; y = yn; onStep(t, y); }
      h = Math.min(hmax, h * Math.min(4, Math.max(0.2, 0.8 * Math.pow(Math.max(err, 1e-12), -1 / 3))));
    }
    return { y: y, steps: steps };
  }

  // 연속 펌핑. scheme 4: x = N2/N_th, 3: x = (N2−N1)/N_th. 시간 단위 τ2. u = ln y (y = Φ/N_th).
  // Φ 표시 단위: φ = κy (4준위) 또는 2κy/(ν+1) (3준위) → 정상값이 r − 1.
  function runCW(scheme, r, kap, nu, T, NB, T0) {
    T0 = T0 || 0;     // 그림 칸은 [T0, T] 만 담는다(적분은 0 부터)
    var x0, f, jac, wth, w, phiScale;
    if (scheme === 4) {
      x0 = 0; phiScale = kap;
      f = function (s, d) { var y = Math.exp(s[1]); d[0] = r - s[0] - kap * s[0] * y; d[1] = kap * (s[0] - 1) + BETA * s[0] / y; };
      jac = function (s, J) { var y = Math.exp(s[1]); J[0] = -1 - kap * y; J[1] = -kap * s[0] * y; J[2] = kap + BETA / y; J[3] = -BETA * s[0] / y; };
    } else {
      wth = (nu + 1) / (nu - 1); w = r * wth; x0 = -nu; phiScale = 2 * kap / (nu + 1);
      f = function (s, d) { var y = Math.exp(s[1]); d[0] = w * (nu - s[0]) - (nu + s[0]) - 2 * kap * s[0] * y; d[1] = kap * (s[0] - 1) + BETA * (nu + s[0]) / 2 / y; };
      jac = function (s, J) { var y = Math.exp(s[1]); J[0] = -w - 1 - 2 * kap * y; J[1] = -2 * kap * s[0] * y; J[2] = kap + BETA / 2 / y; J[3] = -BETA * (nu + s[0]) / 2 / y; };
    }
    var bins = { xmin: new Float64Array(NB).fill(NaN), xmax: new Float64Array(NB).fill(NaN), pmin: new Float64Array(NB).fill(NaN), pmax: new Float64Array(NB).fill(NaN) };
    var peaks = [], prev = -Infinity, rising = false, pss = Math.max(r - 1, 0);
    var res = ros23(f, jac, [x0, Math.log(1e-12)], T, 2e-8, 2e-10, 0.02, function (t, s) {
      var p = phiScale * Math.exp(s[1]);
      var b = t < T0 ? -1 : Math.min(NB - 1, Math.floor((t - T0) / (T - T0) * NB));
      if (b >= 0) {
      if (!(bins.xmin[b] <= s[0])) bins.xmin[b] = s[0];
      if (!(bins.xmax[b] >= s[0])) bins.xmax[b] = s[0];
      if (!(bins.pmin[b] <= p)) bins.pmin[b] = p;
      if (!(bins.pmax[b] >= p)) bins.pmax[b] = p;
      }
      if (p < prev && rising && prev > 1.02 * pss && pss > 0) peaks.push(t);
      rising = p > prev; prev = p;
    }, 4e6);
    return { bins: bins, peaks: peaks, xEnd: res.y[0], phiEnd: phiScale * Math.exp(res.y[1]), steps: res.steps };
  }

  // Q 스위칭(4준위): 시간 단위 τp, 펌프·자연 붕괴 무시. x = N/N_th, z = Φ/N_th
  function runQ(ri, NB) {
    var pts = [], zmax = 0, tpk = 0;
    var f = function (t, s, d) { var z = Math.exp(s[1]); d[0] = -s[0] * z; d[1] = (s[0] - 1); };
    // 먼저 끝 시각을 찾는다(펄스가 지나가 z 가 봉우리의 1e-4 아래로)
    var Tend = 0;
    dopri(f, 0, [ri, Math.log(1e-9)], 4000, 1e-9, 1e-11, 0.1, function (t, s) {
      var z = Math.exp(s[1]); pts.push([t, s[0], z]);
      if (z > zmax) { zmax = z; tpk = t; }
      if (!Tend && zmax > 1e-6 && t > tpk && z < 1e-4 * zmax) Tend = t;
    }, 2e5);
    if (!Tend) Tend = pts.length ? pts[pts.length - 1][0] : 1;
    var xf = pts.length ? pts[pts.length - 1][1] : ri;
    // 반치 전폭
    var half = zmax / 2, tl = NaN, tr = NaN, i;
    for (i = 1; i < pts.length; i++) {
      if (isNaN(tl) && pts[i][2] >= half) tl = pts[i - 1][0] + (half - pts[i - 1][2]) / (pts[i][2] - pts[i - 1][2]) * (pts[i][0] - pts[i - 1][0]);
      if (!isNaN(tl) && pts[i][0] > tpk && pts[i][2] < half) { tr = pts[i - 1][0] + (pts[i - 1][2] - half) / (pts[i - 1][2] - pts[i][2]) * (pts[i][0] - pts[i - 1][0]); break; }
    }
    return { pts: pts, zmax: zmax, tpk: tpk, Tend: Tend, xf: xf, fwhm: tr - tl, extract: (ri - xf) / ri };
  }
  function extraction(r) {     // N_i − N_f = N_th ln(N_i/N_f) 의 해 (r > 1)
    if (r <= 1) return 0;
    var lo = 1e-9, hi = 1, i;
    for (i = 0; i < 200; i++) { var m = (lo + hi) / 2; if (r * (1 - m) - Math.log(1 / m) > 0) hi = m; else lo = m; }
    return 1 - (lo + hi) / 2;
  }

  var core = { ros23: ros23, cavity: cavity, R2_A: R2_A, ATOT_REF: ATOT_REF, nuOf: nuOf, runCW: runCW, runQ: runQ, extraction: extraction };

  Sims.register('mj-laser-rate-equations', {
    _core: core,
    title: '레이저 비율 방정식 탐색기 — 문턱, 이득 고정, 완화 진동, Q 스위칭',
    caption: '펌프를 t = 0 에 켜면 반전 ΔN(파랑)이 먼저 쌓이고, 문턱(점선)을 넘은 뒤 늦게 불어난 광자 밀도 Φ(빨강)가 반전을 깎아 내리며 뾰족한 봉우리들(완화 진동)을 거쳐 정상 상태에 닿는다. 펌프 비 r 을 1 아래로 내리면 Φ 가 자라지 않고, 1 위에서는 r 을 바꾸어도 반전은 문턱에 묶이며(이득 고정) 늘어난 펌프가 출력이 된다(아래 그래프). ' +
      '‘3준위’를 고르면 바닥 준위의 절반 이상을 비워야 해서 같은 매질에서 문턱 펌프가 약 N/2N_th 배로 커지고(완화 진동이 훨씬 빨라서 위 그래프는 첫 봉우리 둘레를 확대해 보인다),‘Q 스위칭’은 문턱의 r 배까지 쌓은 반전을 공진기를 연 순간 한꺼번에 쏟는 거대 펄스를 보인다(시간 눈금 ns). ' +
      '모형: ④의 4준위 비율 방정식(이득 매질이 공진기를 채움, L = 10 cm, n = 1.82, 뒤 거울 R₁ = 1, 내부 손실 α = 0.20 m⁻¹, 펌프 808 nm → 레이저 1064 nm), 자발 방출 씨앗 β = 10⁻⁸. 3준위는 같은 단면적·수명에서 아래 레이저 준위가 바닥 준위라고 본 비교(N/2N_th = 100), Q 스위칭은 펄스 동안 펌프와 자연 붕괴를 무시했다.',
    init: function (api) {
      var st = { mode: 4, r: 3, R2: R2_A, lt2: Math.log10(230e-6), log: true, reveal: 1 };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.3 : 0.7; }, label: '펌프를 켠 뒤의 반전과 광자 밀도, 아래에 출력–펌프 그래프' });
      var ctx = cv.ctx;
      var g1 = api.group();
      var modes = [[4, '4준위 연속 펌핑'], [3, '3준위 연속 펌핑'], [0, 'Q 스위칭(4준위)']];
      var mb = modes.map(function (m) {
        return api.button(m[1], function () { st.mode = m[0]; syncBtns(); recompute(); }, { toggle: true, pressed: st.mode === m[0], parent: g1 });
      });
      var sR = api.slider({ id: 'mj-laser-rate-equations-r', label: '펌프 비 r = R_p/R_p,th (Q 스위칭: N_i/N_th)', min: 0, max: 5, step: 0.01, value: st.r,
        format: function (v) { return (+v).toFixed(2); }, onInput: function (v) { st.r = +v; schedule(); } });
      var sM = api.slider({ id: 'mj-laser-rate-equations-r2', label: '출력 거울 반사율 R₂', min: 0.8, max: 0.999, step: 0.001, value: st.R2,
        format: function (v) { return (+v).toFixed(3); }, onInput: function (v) { st.R2 = +v; schedule(); } });
      var sT = api.slider({ id: 'mj-laser-rate-equations-tau', label: '위 준위 수명 τ₂ (로그 눈금)', min: -6, max: Math.log10(3e-3), step: 0.001, value: st.lt2,
        format: function (v) { return fmtTime(Math.pow(10, +v)); }, onInput: function (v) { st.lt2 = +v; schedule(); } });
      var g2 = api.group();
      [0.5, 1.5, 2, 4].forEach(function (r) {
        api.button('활동 A: r = ' + r, function () {
          st.mode = 4; st.r = r; st.R2 = R2_A; st.lt2 = Math.log10(230e-6);
          sR.set(r); sM.set(R2_A); sT.set(st.lt2);
          st.r = r; st.R2 = R2_A; st.lt2 = Math.log10(230e-6);     // 슬라이더 반올림과 무관하게 정확한 값
          syncBtns(); recompute();
        }, { parent: g2 });
      });
      var bLog = api.button('Φ 눈금: 로그', function () { st.log = !st.log; bLog.textContent = st.log ? 'Φ 눈금: 로그' : 'Φ 눈금: 선형'; draw(); }, {});
      var bPlay = api.button(api.reduced ? '처음부터 한 단계씩' : '펌프 켜는 순간부터 다시 보기', function () {
        if (api.reduced) { st.reveal = st.reveal >= 1 ? 0.2 : Math.min(1, st.reveal + 0.2); draw(); return; }
        st.reveal = 0; loop.play();
      }, { primary: true });
      var rTp = api.readout('광자 수명 τ_p'), rA = api.readout('반전 ΔN/ΔN_th (끝)'), rB = api.readout('완화 진동 f_R · Q 펄스 반치 전폭'), rC = api.readout('문턱 펌프 (4준위 = 1) · Q 추출 비율'), rD = api.readout('기울기 효율');
      var loop = api.loop(function (dt) {
        if (!(dt > 0)) return;
        st.reveal = Math.min(1, st.reveal + dt / 3.5); draw();
        if (st.reveal >= 1) loop.pause();
      });
      loop.pause();

      function fmtTime(s) { return s >= 1e-3 ? (s * 1e3).toFixed(2) + ' ms' : (s * 1e6 >= 10 ? (s * 1e6).toFixed(0) : (s * 1e6).toFixed(1)) + ' μs'; }
      function syncBtns() { mb.forEach(function (b, i) { b.setAttribute('aria-pressed', modes[i][0] === st.mode ? 'true' : 'false'); }); }
      var timer = null;
      function schedule() { if (timer) return; timer = setTimeout(function () { timer = null; recompute(); }, 40); }

      var R = null;
      function recompute() {
        var cav = cavity(st.R2), t2 = Math.pow(10, st.lt2), kap = t2 / cav.tp, nu = nuOf(cav.atot);
        R = { cav: cav, t2: t2, kap: kap, nu: nu, mode: st.mode, r: st.r };
        if (st.mode === 0) {
          R.q = st.r > 1.0001 ? runQ(st.r) : null;
        } else {
          var full = runCW(st.mode, st.r, kap, nu, 10, 4000);
          R.full = full;
          var pk = full.peaks;
          var Twin = pk.length ? Math.min(10, Math.max(0.3, pk[0] * 2.5)) : 3;
          // 3준위: 완화 진동이 MHz 로 빨라 0 부터 그리면 뭉개진다 → 첫 봉우리 둘레를 확대해 그린다
          var T0 = 0;
          if (st.mode === 3 && pk.length >= 2) { var D = 12 * (pk[1] - pk[0]); T0 = Math.max(0, pk[0] - D / 3); Twin = Math.min(10, pk[0] + D); }
          R.Twin = Twin; R.T0 = T0;
          R.win = runCW(st.mode, st.r, kap, nu, Twin, 1400, T0);
          if (pk.length >= 3) R.fMeas = 1 / ((pk[pk.length - 1] - pk[pk.length - 2]) * t2);
          R.fTh = st.r > 1 && st.mode === 4 ? Math.sqrt((st.r - 1) / (t2 * cav.tp)) / (2 * Math.PI) : NaN;
        }
        st.reveal = 1;
        draw();
      }
      function fmtF(f) { return !isFinite(f) ? '—' : (f >= 1e9 ? (f / 1e9).toFixed(2) + ' GHz' : f >= 1e6 ? (f / 1e6).toFixed(2) + ' MHz' : (f / 1e3).toFixed(1) + ' kHz'); }

      function axisText(T, s, x, y, al, col) { ctx.fillStyle = col || T.figMuted; ctx.textAlign = al || 'right'; ctx.fillText(s, x, y); }

      function draw() {
        if (!R) return;
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
        ctx.clearRect(0, 0, w, h);
        var top = { x: 50, y: 22, w: w - 100, h: h * 0.52 };
        var bot = { x: 50, y: top.y + top.h + 58, w: w - 100, h: h - top.h - 58 - 22 - 34 };
        ctx.font = '11px ' + T.fontMono; ctx.lineWidth = 1;
        rTp.set((R.cav.tp * 1e9).toFixed(2) + ' ns  (κ = τ₂/τ_p = ' + Math.round(R.kap).toLocaleString('en-US') + ')');
        if (R.mode === 0) { drawQ(T, top, bot); return; }
        var win = R.win, NB = win.bins.xmin.length, Tw = R.Twin - (R.T0 || 0), t2 = R.t2;
        var xlo = R.mode === 3 ? -3 : 0, xhi = 1.6, i;
        for (i = 0; i < NB; i++) if (win.bins.xmax[i] > xhi) xhi = win.bins.xmax[i];
        xhi = Math.min(xhi * 1.08, R.mode === 3 ? 12 : 8);
        var pmax = 0, pmin = 1e-12;
        for (i = 0; i < NB; i++) if (win.bins.pmax[i] > pmax) pmax = win.bins.pmax[i];
        var plo = 1e-9, phi = Math.max(10, pmax * 2);
        var X = function (t) { return top.x + t / Tw * top.w; };
        var YX = function (v) { return top.y + top.h - (Math.max(xlo, Math.min(xhi, v)) - xlo) / (xhi - xlo) * top.h; };
        var YP = st.log ? function (p) { var l = Math.log10(Math.max(plo, p)); return top.y + top.h - (l - Math.log10(plo)) / (Math.log10(phi) - Math.log10(plo)) * top.h; }
          : function (p) { var lm = Math.max(1, pmax * 1.05); return top.y + top.h - Math.min(p, lm) / lm * top.h; };
        // 틀
        ctx.strokeStyle = T.figInk; ctx.strokeRect(top.x, top.y, top.w, top.h);
        // 시간 눈금(μs)
        var Tus = Tw * t2 * 1e6, T0us = (R.T0 || 0) * t2 * 1e6, step = niceStep(Tus / 5);
        ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
        for (var tv = Math.ceil(T0us / step - 1e-9) * step; tv <= T0us + Tus + 1e-9; tv += step) { var xx = top.x + (tv - T0us) / Tus * top.w; ctx.fillText(fmtNum(tv), xx, top.y + top.h + 14); ctx.strokeStyle = T.rule; ctx.beginPath(); ctx.moveTo(xx, top.y); ctx.lineTo(xx, top.y + top.h); ctx.stroke(); }
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText('펌프를 켠 뒤의 시간 (μs)', top.x + top.w, top.y + top.h + 30);
        // 왼쪽 축: ΔN/ΔN_th
        ctx.font = '11px ' + T.fontMono;
        var xticks = R.mode === 3 ? [-2, 0, 1, 2, 4, 6, 8, 10] : [0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7];
        xticks.forEach(function (v) { if (v < xlo || v > xhi) return; axisText(T, String(v).replace('-', '−'), top.x - 5, YX(v) + 4, 'right', T.figBlue); });
        ctx.save(); ctx.translate(14, top.y + top.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figBlue; ctx.font = '12px ' + T.fontBody; ctx.fillText('반전 ΔN / ΔN_th', 0, 0); ctx.restore();
        // 오른쪽 축: Φ
        ctx.font = '11px ' + T.fontMono;
        if (st.log) { for (var e = -8; e <= Math.log10(phi); e += 2) axisText(T, '10' + sup(e), top.x + top.w + 5, YP(Math.pow(10, e)) + 4, 'left', T.figRed); }
        else { var lm = Math.max(1, pmax * 1.05), ps = niceStep(lm / 4); for (var pv = 0; pv <= lm; pv += ps) axisText(T, fmtNum(pv), top.x + top.w + 5, YP(pv) + 4, 'left', T.figRed); }
        ctx.save(); ctx.translate(w - 10, top.y + top.h / 2); ctx.rotate(Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figRed; ctx.font = '12px ' + T.fontBody; ctx.fillText('광자 밀도 Φ (r = 2 정상값 = 1)', 0, 0); ctx.restore();
        // 문턱 점선
        ctx.setLineDash([6, 4]); ctx.strokeStyle = T.figBlue; ctx.beginPath(); ctx.moveTo(top.x, YX(1)); ctx.lineTo(top.x + top.w, YX(1)); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figBlue; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('문턱 ΔN_th', top.x + 4, YX(1) - 4);
        // 곡선(칸마다 최소–최대)
        var nShow = Math.floor(NB * st.reveal);
        ctx.save(); ctx.beginPath(); ctx.rect(top.x, top.y, top.w, top.h); ctx.clip();
        strokeBins(win.bins.pmin, win.bins.pmax, nShow, NB, X, YP, Tw, T.figRed, 1.6);
        strokeBins(win.bins.xmin, win.bins.xmax, nShow, NB, X, YX, Tw, T.figBlue, 2.2);
        ctx.restore();
        if (R.mode === 3) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.fillText('처음 반전 −N/N_th = −' + Math.round(R.nu) + ' (창 아래)', top.x + 4, top.y + top.h - 6); }
        // 읽기
        var fin = R.full;
        rA.set(fin.xEnd.toFixed(3).replace('-', '−') + (R.r > 1 ? '  (Φ 정상값 ' + fin.phiEnd.toFixed(3) + ')' : '  (Φ ≈ 0)'));
        rB.set(R.r <= 1 ? '— (문턱 아래)' : (R.mode === 4 ? '이론 ' + fmtF(R.fTh) + ' · ' : '') + '끝 무렵 봉우리 간격 ' + (R.fMeas ? fmtF(R.fMeas) : '—'));
        var pth = R.mode === 3 ? (R.nu + 1) / 2 : 1;
        rC.set(pth.toFixed(pth > 10 ? 0 : 2) + (R.mode === 3 ? '  (3준위)' : ''));
        rD.set((R.cav.eta * 100).toFixed(1) + ' %  (양자 비 × γ_out/α_tot)');
        // 아래: 출력–펌프
        var xmax = 5 * pth, eta = R.cav.eta, ymax = eta * (xmax - pth) * 1.1 || 1;
        if (R.mode === 3) ymax = eta * (xmax - pth) * 1.1;
        var BX = function (p) { return bot.x + p / xmax * bot.w; }, BY = function (q) { return bot.y + bot.h - q / ymax * bot.h; };
        ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(bot.x, bot.y); ctx.lineTo(bot.x, bot.y + bot.h); ctx.lineTo(bot.x + bot.w, bot.y + bot.h); ctx.stroke();
        ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        var bs = niceStep(xmax / 5);
        for (var pv2 = 0; pv2 <= xmax + 1e-9; pv2 += bs) ctx.fillText(fmtNum(pv2), BX(pv2), bot.y + bot.h + 14);
        ctx.textAlign = 'right'; var ys = niceStep(ymax / 4);
        for (var q = 0; q <= ymax; q += ys) ctx.fillText(fmtNum(q), bot.x - 5, BY(q) + 4);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
        ctx.fillText('흡수한 펌프 일률 (4준위 문턱 = 1)', bot.x + bot.w, bot.y + bot.h + 30);
        ctx.textAlign = 'left'; ctx.fillText('정상 상태 출력 (같은 단위)', bot.x + 4, bot.y - 8);
        ctx.save(); ctx.beginPath(); ctx.rect(bot.x, bot.y - 4, bot.w + 2, bot.h + 4); ctx.clip();
        line(T.figBlue, R.mode === 4 ? 2.4 : 1.2, [[0, 0], [1, 0], [xmax, eta * (xmax - 1)]], BX, BY);
        var p3 = (R.nu + 1) / 2;
        line(T.figViolet, R.mode === 3 ? 2.4 : 1.2, [[0, 0], [Math.min(p3, xmax), 0], [xmax, Math.max(0, eta * (xmax - p3))]], BX, BY);
        ctx.restore();
        ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figBlue; ctx.textAlign = 'left';
        var lx = Math.min(xmax * 0.55, 1 + (xmax - 1) * 0.5);
        ctx.fillText('4준위', BX(R.mode === 4 ? 1.2 : 0) + 4, BY(Math.min(ymax * 0.9, eta * (lx - 1))) - 4);
        ctx.fillStyle = T.figViolet;
        if (p3 < xmax) { var lx3 = p3 + (xmax - p3) * 0.75; ctx.textAlign = 'left'; ctx.fillText('3준위 (문턱 ' + Math.round(p3) + ')', BX(lx3) + 6, BY(eta * (lx3 - p3)) + 14); }
        else { ctx.textAlign = 'right'; ctx.fillText('3준위 문턱 ≈ ' + Math.round(p3) + ' → 오른쪽 밖', bot.x + bot.w, bot.y + bot.h - 6); }
        // 현재 점
        var pNow = R.r * pth, qNow = Math.max(0, eta * (pNow - pth));
        ctx.fillStyle = T.figAccent; ctx.beginPath(); ctx.arc(BX(Math.min(pNow, xmax)), BY(Math.min(qNow, ymax)), 5, 0, 2 * Math.PI); ctx.fill();
      }
      function line(col, lw, pts, BX, BY) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); pts.forEach(function (p, i) { if (i) ctx.lineTo(BX(p[0]), BY(p[1])); else ctx.moveTo(BX(p[0]), BY(p[1])); }); ctx.stroke(); ctx.lineWidth = 1; }
      function strokeBins(lo, hi, nShow, NB, X, Y, Tw, col, lw) {
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
        var started = false;
        for (var i = 0; i < nShow; i++) {
          if (isNaN(lo[i])) continue;
          var x = X((i + 0.5) / NB * Tw);
          if (!started) { ctx.moveTo(x, Y(lo[i])); started = true; } else ctx.lineTo(x, Y(lo[i]));
          if (hi[i] !== lo[i]) ctx.lineTo(x, Y(hi[i]));
        }
        ctx.stroke(); ctx.lineWidth = 1;
      }
      function drawQ(T, top, bot) {
        var q = R.q, tp = R.cav.tp;
        ctx.strokeStyle = T.figInk; ctx.strokeRect(top.x, top.y, top.w, top.h);
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'right';
        ctx.fillText('공진기를 연 뒤의 시간 (ns)', top.x + top.w, top.y + top.h + 30);
        rB.set('—'); rD.set((R.cav.eta * 100).toFixed(1) + ' %');
        if (!q) {
          ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
          ctx.fillText('N_i/N_th ≤ 1: 열어도 이득이 손실보다 작아 펄스가 생기지 않는다', top.x + top.w / 2, top.y + top.h / 2);
          rA.set('처음 ' + R.r.toFixed(2) + ' (변하지 않음)'); rC.set('추출 0 %'); drawQcurve(T, bot, null); return;
        }
        var Tw = q.Tend * 1.15, ri = R.r;
        var X = function (s) { return top.x + s / Tw * top.w; };
        var YX = function (v) { return top.y + top.h - v / (ri * 1.1) * top.h; };
        var YZ = function (z) { return top.y + top.h - z / (q.zmax * 1.1) * top.h; };
        var Tns = Tw * tp * 1e9, step = niceStep(Tns / 5);
        ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        for (var tv = 0; tv <= Tns + 1e-9; tv += step) { var xx = top.x + tv / Tns * top.w; ctx.fillText(fmtNum(tv), xx, top.y + top.h + 14); ctx.strokeStyle = T.rule; ctx.beginPath(); ctx.moveTo(xx, top.y); ctx.lineTo(xx, top.y + top.h); ctx.stroke(); }
        [0, 1, 2, 3, 4, 5, 6].forEach(function (v) { if (v > ri * 1.1) return; axisText(T, String(v), top.x - 5, YX(v) + 4, 'right', T.figBlue); });
        ctx.save(); ctx.translate(14, top.y + top.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figBlue; ctx.font = '12px ' + T.fontBody; ctx.fillText('반전 ΔN / ΔN_th', 0, 0); ctx.restore();
        ctx.save(); ctx.translate(cv.w - 10, top.y + top.h / 2); ctx.rotate(Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figRed; ctx.font = '12px ' + T.fontBody; ctx.fillText('출력 ∝ Φ (봉우리 = 1)', 0, 0); ctx.restore();
        ctx.setLineDash([6, 4]); ctx.strokeStyle = T.figBlue; ctx.beginPath(); ctx.moveTo(top.x, YX(1)); ctx.lineTo(top.x + top.w, YX(1)); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figBlue; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText('문턱', top.x + top.w - 4, YX(1) - 4);
        var nShow = Math.floor(q.pts.length * st.reveal);
        ctx.save(); ctx.beginPath(); ctx.rect(top.x, top.y, top.w, top.h); ctx.clip();
        [[1, T.figBlue, 2.2, YX], [2, T.figRed, 2, YZ]].forEach(function (c) {
          ctx.strokeStyle = c[1]; ctx.lineWidth = c[2]; ctx.beginPath();
          for (var i = 0; i < nShow; i++) { var p = q.pts[i]; if (i) ctx.lineTo(X(p[0]), c[3](p[c[0]])); else ctx.moveTo(X(p[0]), c[3](p[c[0]])); }
          ctx.stroke();
        });
        ctx.restore(); ctx.lineWidth = 1;
        rA.set('처음 ' + ri.toFixed(2) + ' → 끝 ' + q.xf.toFixed(3));
        rC.set('추출 비율 ' + (q.extract * 100).toFixed(1) + ' %');
        rB.set('펄스 반치 전폭 ' + (q.fwhm * tp * 1e9).toFixed(1) + ' ns');
        drawQcurve(T, bot, ri);
      }
      function drawQcurve(T, bot, ri) {
        var BX = function (r) { return bot.x + (r - 1) / 5 * bot.w; }, BY = function (e) { return bot.y + bot.h - e * bot.h; };
        ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(bot.x, bot.y); ctx.lineTo(bot.x, bot.y + bot.h); ctx.lineTo(bot.x + bot.w, bot.y + bot.h); ctx.stroke();
        ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        for (var r = 1; r <= 6; r++) ctx.fillText(String(r), BX(r), bot.y + bot.h + 14);
        ctx.textAlign = 'right'; [0, 0.5, 1].forEach(function (e) { ctx.fillText(String(e), bot.x - 5, BY(e) + 4); });
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('처음 반전 N_i / N_th', bot.x + bot.w, bot.y + bot.h + 30);
        ctx.textAlign = 'left'; ctx.fillText('추출 비율 (N_i − N_f)/N_i — 식 N_i − N_f = N_th ln(N_i/N_f)', bot.x + 4, bot.y - 8);
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
        for (var i = 0; i <= 200; i++) { var rr = 1 + 5 * i / 200, e = extraction(rr); if (i) ctx.lineTo(BX(rr), BY(e)); else ctx.moveTo(BX(rr), BY(e)); }
        ctx.stroke(); ctx.lineWidth = 1;
        if (ri && ri > 1) { ctx.fillStyle = T.figAccent; ctx.beginPath(); ctx.arc(BX(Math.min(6, ri)), BY(R.q.extract), 5, 0, 2 * Math.PI); ctx.fill(); }
      }
      function niceStep(x) { var p = Math.pow(10, Math.floor(Math.log10(x))), m = x / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
      function fmtNum(v) { var a = Math.abs(v); return (a >= 100 || a === 0 ? v.toFixed(0) : a >= 1 ? +v.toFixed(2) + '' : +v.toPrecision(2) + '').replace('-', '−'); }
      function sup(e) { var m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(e).split('').map(function (c) { return m[c]; }).join(''); }
      api.onResize(draw);
      recompute();
    },
  });
})();
