/* tstat-4 큰 바른틀 앙상블: 기체 저장고와 맞닿은 흡착 자리 20×20 격자의 큰 바른틀 몬테카를로(메트로폴리스).
   평균 점유율이 랭뮤어 곡선 f = p/(p + p₀(T))를, 붙은 입자 수의 분산이 Mf(1 − f)를 따르는지 보고, 이웃 끌림 J를 켜면 무엇이 달라지는지 본다. */
Sims.register('mj-langmuir-lattice-gas', {
  title: '저장고와 맞닿은 흡착 자리 — 랭뮤어 곡선과 입자 수 요동',
  caption: '압력 p를 바꾸면 기체(제논, m = 131.3 u, Z_int = 1)의 화학 퍼텐셜 μ = k_BT ln(p/k_BTn_Q)가 바뀌고, 400개 자리는 깁스 인자에 따라 붙었다 떨어지기를 되풀이한다(메트로폴리스 규칙: 자리 하나를 뒤집을 때 E − μN의 변화 Δ에 대해 확률 min(1, e^(−βΔ))로 받아들임). '
    + '"압력 훑기"를 누르면 여러 압력에서 잰 평균 점유율(점)이 랭뮤어 곡선 위에 찍히고, 아래 그래프에서 붙은 입자 수 N의 요동이 이론 표준 편차 √(Mf(1 − f))와 맞는지 볼 수 있다. '
    + '이웃 끌림 J를 켜면 곡선이 랭뮤어보다 가팔라지고 요동이 커진다(협동성). 끌림이 세면(|J|/k_BT가 약 1.76을 넘으면, 2차원 정사각 격자 기체의 임계값) 표면이 한꺼번에 차고 비어, 압력을 올리며 훑을 때(“압력 훑기”는 빈 표면에서 올린다)와 내리며 훑을 때 경로가 달라진다 — 열·통계물리학 7 「상호작용하는 계와 상전이」에서 다룬다. 붙은 원자의 진동은 무시했고(Z_ads = 1), 결합 에너지 ε의 범위는 반 점유 압력 p₀가 10⁻³~10⁵ Pa 안에 들도록 온도에 따라 좁혀진다. 위쪽 기체 입자의 수는 압력을 나타내는 모식이다.',
  init: function (api) {
    var KB = 1.380649e-23, EV = 1.602176634e-19, HBAR = 1.054571817e-34, U = 1.66053907e-27, M_XE = 131.3 * U;
    var L = 20, M = L * L;
    var s = new Uint8Array(M);
    var st = { T: 180, eps: -0.30, lp: 3.5, Jon: false, J: -0.01, run: !api.reduced };
    var hist = [], samples = [], pts = [], burn = 0, scan = null;
    var gas = [];
    for (var g = 0; g < 40; g++) gas.push({ x: Math.random(), y: Math.random(), vx: Math.random() - 0.5, vy: Math.random() - 0.5 });

    function kTnQ(T) { return KB * T * Math.pow(M_XE * KB * T / (2 * Math.PI * HBAR * HBAR), 1.5); }   // Pa
    function kT() { return KB * st.T / EV; }                                                       // eV
    function p() { return Math.pow(10, st.lp); }
    function mu() { return kT() * Math.log(p() / kTnQ(st.T)); }
    function p0() { return kTnQ(st.T) * Math.exp(st.eps / kT()); }
    function fL(pp) { return pp / (pp + p0()); }
    function J() { return st.Jon ? st.J : 0; }

    function sweep() {
      var b = 1 / kT(), a = st.eps - mu(), j = J();
      for (var k = 0; k < M; k++) {
        var i = (Math.random() * M) | 0, r = (i / L) | 0, c = i % L;
        var nb = s[((r + 1) % L) * L + c] + s[((r + L - 1) % L) * L + c] + s[r * L + (c + 1) % L] + s[r * L + (c + L - 1) % L];
        var d = b * (a + j * nb) * (s[i] ? -1 : 1);       // 채우면 +(ε − μ + J·nb), 비우면 그 반대
        if (d <= 0 || Math.random() < Math.exp(-d)) s[i] ^= 1;
      }
      var N = 0; for (k = 0; k < M; k++) N += s[k];
      hist.push(N); if (hist.length > 300) hist.shift();
      if (burn > 0) burn--; else samples.push(N);
    }
    function stats() {
      var n = samples.length; if (n < 2) return null;
      var m = 0, v = 0, k; for (k = 0; k < n; k++) m += samples[k]; m /= n;
      for (k = 0; k < n; k++) v += (samples[k] - m) * (samples[k] - m); v /= (n - 1);
      return { m: m, v: v, n: n };
    }
    function settle() { samples = []; burn = 40; }
    function commitPoint() { var S = stats(); if (S && S.n >= 60) pts.push({ lp: st.lp, f: S.m / M }); }
    function resetCurve() { pts = []; settle(); }

    // ── 조작부
    var rMu = api.readout('μ = '), rX = api.readout('x = β(μ − ε) = '), rP0 = api.readout('p₀(T) = ');
    var rF = api.readout('f 시늉 / 랭뮤어 = '), rV = api.readout('⟨ΔN²⟩ 시늉 / Mf(1−f) = ');
    var sT = api.slider({ id: 'mj-langmuir-lattice-gas-T', label: '온도 T', min: 100, max: 300, step: 5, value: st.T,
      format: function (v) { return v + ' K'; }, onInput: function (v) { st.T = v; limitEps(); if (sJ) sJ.set(st.J); resetCurve(); show(); } });
    var sE = api.slider({ id: 'mj-langmuir-lattice-gas-eps', label: '결합 에너지 ε', min: -0.5, max: -0.1, step: 0.005, value: st.eps,
      format: function (v) { return v.toFixed(3).replace('-', '−') + ' eV'; }, onInput: function (v) { st.eps = v; resetCurve(); show(); } });
    var sP = api.slider({ id: 'mj-langmuir-lattice-gas-p', label: '기체 압력 p (로그)', min: -4, max: 6, step: 0.05, value: st.lp,
      format: function (v) { return fmtP(Math.pow(10, v)); }, onInput: function (v) { if (!scan) commitPoint(); st.lp = v; settle(); show(); } });
    var sJ = api.slider({ id: 'mj-langmuir-lattice-gas-J', label: '이웃 끌림 J (켰을 때)', min: -0.05, max: 0, step: 0.002, value: st.J,
      format: function (v) { return v.toFixed(3).replace('-', '−') + ' eV (' + (Math.abs(v) / kT()).toFixed(2) + ' k_BT)'; }, onInput: function (v) { st.J = v; if (st.Jon) resetCurve(); show(); } });
    var grp = api.group();
    var bJ = api.button('이웃 끌림 J 켜기', function (b) { st.Jon = !st.Jon; b.setAttribute('aria-pressed', st.Jon); resetCurve(); show(); }, { toggle: true, parent: grp });
    api.button('압력 훑기', function () { startScan(); }, { primary: true, parent: grp });
    var bRun = api.button(st.run ? '멈춤' : '재생', function (b) { st.run = !st.run; b.textContent = st.run ? '멈춤' : '재생'; if (st.run) loop.play(); else loop.pause(); }, { parent: grp });
    api.button('점 지우기', function () { pts = []; show(); }, { parent: grp });

    function limitEps() {   // p₀ 가 10⁻³ ~ 10⁵ Pa 에 들도록 ε 범위를 좁힌다
      var kt = kT(), q = kTnQ(st.T);
      var lo = Math.max(-0.5, kt * Math.log(1e-3 / q)), hi = Math.min(-0.1, kt * Math.log(1e5 / q));
      lo = Math.ceil(lo / 0.005) * 0.005; hi = Math.floor(hi / 0.005) * 0.005;
      sE.input.min = lo; sE.input.max = hi;
      var v = Math.min(hi, Math.max(lo, st.eps)); if (Math.abs(v - st.eps) > 1e-9) { st.eps = v; sE.set(v); } else { sE.input.value = v; }
    }
    function fmtP(v) {
      if (v >= 1e3) return (v / 1e3 >= 100 ? (v / 1e3).toFixed(0) : (v / 1e3).toPrecision(2)) + ' kPa';
      if (v >= 1) return v.toPrecision(2) + ' Pa';
      var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
      return m.toFixed(1) + '×10' + sup(e) + ' Pa';
    }
    function sup(n) { var d = '⁰¹²³⁴⁵⁶⁷⁸⁹', o = n < 0 ? '⁻' : ''; String(Math.abs(n)).split('').forEach(function (ch) { o += d[+ch]; }); return o; }

    // 압력 훑기: p₀ 둘레 두 자릿수씩, 압력 범위 안에서
    function startScan() {
      pts = []; s.fill(0); var c = Math.log10(p0()), list = [];   // 빈 표면에서 압력을 올리며 훑는다
      for (var k = -2; k <= 2.001; k += 0.4) { var v = c + k; if (v >= -4 && v <= 6) list.push(v); }
      scan = { list: list, i: 0, left: 0 };
      nextScan();
      if (!st.run) {   // 움직임 줄이기: 한꺼번에 계산
        while (scan) { sweep(); scanTick(); }
        show();
      }
    }
    function nextScan() { st.lp = scan.list[scan.i]; sP.input.value = st.lp; sP.input.dispatchEvent(new Event('input')); scan.left = 160; settle(); }
    function scanTick() {
      if (!scan) return;
      if (--scan.left <= 0) { commitPoint(); scan.i++; if (scan.i >= scan.list.length) scan = null; else nextScan(); }
    }

    // ── 그리기
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.72 : 0.64; }, label: '흡착 자리 격자, 랭뮤어 곡선, 입자 수 기록' });
    var ctx = cv.ctx;
    function show() {
      var kt = kT(), m = mu(), x = (m - st.eps) / kt, f = fL(p()), S = stats();
      rMu.set(m.toFixed(3).replace('-', '−') + ' eV');
      rX.set(x.toFixed(2).replace('-', '−'));
      rP0.set(fmtP(p0()));
      rF.set((S ? (S.m / M).toFixed(3) : '–') + ' / ' + f.toFixed(3));
      rV.set((S ? S.v.toFixed(1) : '–') + ' / ' + (M * f * (1 - f)).toFixed(1) + (J() ? ' (J = 0 일 때)' : ''));
      draw();
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, wide = w >= 560;
      ctx.clearRect(0, 0, w, h);
      var A, B, C;   // A: 격자+기체, B: 랭뮤어, C: 기록
      if (wide) { A = { x: 8, y: 8, w: w * 0.42, h: h - 16 }; B = { x: w * 0.47 + 40, y: 12, w: w * 0.53 - 56, h: h * 0.5 - 44 }; C = { x: w * 0.47 + 40, y: h * 0.5 + 20, w: w * 0.53 - 56, h: h * 0.5 - 56 }; }
      else { A = { x: 8, y: 8, w: w - 16, h: h * 0.44 }; B = { x: 48, y: h * 0.46 + 14, w: w - 64, h: h * 0.27 - 44 }; C = { x: 48, y: h * 0.73 + 18, w: w - 64, h: h * 0.27 - 52 }; }
      drawLattice(T, A); drawLangmuir(T, B); drawRecord(T, C);
    }
    function txt(T, str, x, y, col, al, size) { ctx.fillStyle = col || T.figInk; ctx.textAlign = al || 'left'; ctx.font = (size || 12) + 'px ' + T.fontBody; ctx.fillText(str, x, y); }
    function drawLattice(T, A) {
      var gh = A.h * 0.26, side = Math.min(A.w, A.h - gh - 26), cell = side / L, x0 = A.x + (A.w - side) / 2, y0 = A.y + gh + 18;
      ctx.fillStyle = T.figSoftBlue; ctx.fillRect(x0, A.y, side, gh);
      txt(T, '기체 저장고: T, μ', x0 + 6, A.y + 15, T.figBlue, 'left', 12);
      var ng = Math.max(2, Math.min(40, Math.round(3.6 * (st.lp + 4.5))));
      ctx.fillStyle = T.figBlue;
      for (var g = 0; g < ng; g++) { ctx.beginPath(); ctx.arc(x0 + 4 + gas[g].x * (side - 8), A.y + 22 + gas[g].y * (gh - 28), 2.6, 0, 7); ctx.fill(); }
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(x0, y0, side, side);
      txt(T, '흡착 자리 M = 400', x0 + side / 2, y0 - 5, T.figMuted, 'center', 12);
      for (var i = 0; i < M; i++) {
        var cx = x0 + (i % L + 0.5) * cell, cy = y0 + (((i / L) | 0) + 0.5) * cell;
        ctx.beginPath(); ctx.arc(cx, cy, cell * (s[i] ? 0.4 : 0.16), 0, 7);
        if (s[i]) { ctx.fillStyle = T.figBlue; ctx.fill(); } else { ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1; ctx.stroke(); }
      }
    }
    function axes(T, R, xl, yl) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(R.x, R.y); ctx.lineTo(R.x, R.y + R.h); ctx.lineTo(R.x + R.w, R.y + R.h); ctx.stroke();
      txt(T, xl, R.x + R.w / 2, R.y + R.h + 30, T.figInk, 'center', 12);
      ctx.save(); ctx.translate(R.x - 34, R.y + R.h / 2); ctx.rotate(-Math.PI / 2); txt(T, yl, 0, 0, T.figInk, 'center', 12); ctx.restore();
    }
    function drawLangmuir(T, B) {
      var X = function (lp) { return B.x + (lp + 4) / 10 * B.w; }, Y = function (f) { return B.y + B.h - f * B.h; };
      axes(T, B, '압력 p (Pa, 로그)', '점유율 f');
      ctx.font = '11px ' + T.fontBody;
      for (var e = -4; e <= 6; e += 2) { txt(T, '10' + sup(e), X(e), B.y + B.h + 14, T.figMuted, 'center', 11); }
      [0, 0.5, 1].forEach(function (f) { txt(T, String(f), B.x - 5, Y(f) + 4, T.figMuted, 'right', 11); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(B.x, Y(f)); ctx.lineTo(B.x + B.w, Y(f)); ctx.stroke(); ctx.setLineDash([]); });
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath();
      for (var k = 0; k <= 200; k++) { var lp = -4 + k / 20, yy = Y(fL(Math.pow(10, lp))); if (k) ctx.lineTo(X(lp), yy); else ctx.moveTo(X(lp), yy); }
      ctx.stroke();
      txt(T, '랭뮤어 f = p/(p + p₀)', B.x + 4, B.y + 12, T.figRed, 'left', 12);
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(X(st.lp), B.y); ctx.lineTo(X(st.lp), B.y + B.h); ctx.stroke(); ctx.setLineDash([]);
      pts.forEach(function (q) { ctx.beginPath(); ctx.arc(X(q.lp), Y(q.f), 4, 0, 7); ctx.fillStyle = T.figBlue; ctx.fill(); });
      var S = stats(); if (S) { ctx.beginPath(); ctx.arc(X(st.lp), Y(S.m / M), 5, 0, 7); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.stroke(); }
    }
    function drawRecord(T, C) {
      var f = fL(p()), mT = M * f, sdT = Math.sqrt(M * f * (1 - f)), S = stats();
      var c = S ? S.m : mT, sd = Math.max(S ? Math.sqrt(S.v) : sdT, sdT, 2);
      var lo = Math.max(0, c - 5 * sd), hi = Math.min(M, c + 5 * sd); if (hi - lo < 20) { var mid = (hi + lo) / 2; lo = Math.max(0, mid - 10); hi = Math.min(M, lo + 20); }
      var tw = C.w * 0.66, hx = C.x + tw + 10, hw = C.w - tw - 10;
      var Y = function (N) { return C.y + C.h - (N - lo) / (hi - lo) * C.h; };
      axes(T, { x: C.x, y: C.y, w: tw, h: C.h }, '시간(훑기 횟수)', '붙은 수 N');
      [lo, (lo + hi) / 2, hi].forEach(function (N) { txt(T, String(Math.round(N)), C.x - 5, Y(N) + 4, T.figMuted, 'right', 11); });
      // 이론 띠
      ctx.fillStyle = T.figSoftRed; var y1 = Y(Math.min(hi, mT + sdT)), y2 = Y(Math.max(lo, mT - sdT));
      if (y2 > y1) { ctx.fillRect(C.x, y1, C.w, y2 - y1); }
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.5; ctx.setLineDash([5, 3]); ctx.beginPath(); ctx.moveTo(C.x, Y(mT)); ctx.lineTo(C.x + C.w, Y(mT)); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.3; ctx.beginPath();
      hist.forEach(function (N, k) { var xx = C.x + k / 300 * tw, yy = Y(Math.min(hi, Math.max(lo, N))); if (k) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); });
      ctx.stroke();
      // 히스토그램
      if (S) {
        var nb = 24, bins = new Array(nb).fill(0), mx = 0;
        samples.forEach(function (N) { var b = Math.floor((N - lo) / (hi - lo) * nb); if (b >= 0 && b < nb) { bins[b]++; if (bins[b] > mx) mx = bins[b]; } });
        ctx.fillStyle = T.figBlue; ctx.globalAlpha = 0.55;
        for (var b = 0; b < nb; b++) { var bh = C.h / nb; ctx.fillRect(hx, C.y + C.h - (b + 1) * bh, bins[b] / mx * hw, bh - 1); }
        ctx.globalAlpha = 1;
      }
      txt(T, '분포', hx + hw / 2, C.y + C.h + 14, T.figMuted, 'center', 11);
      txt(T, '빨간 띠: Mf ± √(Mf(1−f))' + (J() ? ' (J = 0 이론)' : ''), C.x + 4, C.y - 6, T.figRed, 'left', 12);
    }

    var frame = 0;
    var loop = api.loop(function (dt) {
      var n = scan ? 6 : 3;
      for (var k = 0; k < n; k++) { sweep(); scanTick(); }
      gas.forEach(function (q) { q.x += q.vx * dt * 0.6; q.y += q.vy * dt * 0.6; if (q.x < 0 || q.x > 1) q.vx *= -1; if (q.y < 0 || q.y > 1) q.vy *= -1; q.x = Math.min(1, Math.max(0, q.x)); q.y = Math.min(1, Math.max(0, q.y)); });
      if (++frame % 3 === 0) show(); else draw();
    });
    limitEps();
    for (var k0 = 0; k0 < M; k0++) s[k0] = Math.random() < fL(p()) ? 1 : 0;
    settle();
    if (!st.run) { loop.pause(); for (var k1 = 0; k1 < 300; k1++) sweep(); }
    var origSettle = settle;
    settle = function () { origSettle(); if (!st.run) { for (var k2 = 0; k2 < 300; k2++) sweep(); } };
    api.onResize(show);
    show();
  },
});
