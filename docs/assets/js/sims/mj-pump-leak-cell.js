/* 세포생물학 2 생체막과 막 수송: 펌프–누출 모형 세포 — 막 전위·이온·부피가 함께 정해지는 동역학 */
Sims.register('mj-pump-leak-cell', {
  title: '펌프–누출 모형 세포 — 펌프를 끄면 부풀고, 저장액에서는 부피를 되돌린다',
  caption: '탐구 활동 A 의 모형이다. 세포 안 Na⁺·K⁺·Cl⁻ 의 양과 갇힌 음이온(전하 −1, 양 고정)으로 매 순간 GHK 전류 세 개와 펌프 전류의 합이 0 이 되는 막 전위를 찾고, 그 전위에서 이온이 새는 만큼 양을 바꾼다. 물은 늘 삼투 평형(세포 안 삼투 농도 = 바깥)이라 부피는 삼투 물질의 양에 비례한다. ' +
    '펌프는 3Na⁺ : 2K⁺ 이고 회전 속도가 세포 안 Na⁺ 에 따라 늘어난다(K½ 15 mM, 3제곱). ‘우아바인’을 누르면 펌프가 멈춰 Na⁺ 가 들어오고 K⁺ 가 나가며 막이 탈분극하고, 갇힌 음이온의 도난 효과로 세포가 몇 시간에 걸쳐 끝없이 부푼다. ' +
    '‘저장액’은 바깥을 200 mOsm 으로 묽힌다(바깥 이온을 같은 비율로 줄임). 부피가 바로 1.5배가 된 뒤, 부피 민감 K⁺·Cl⁻ 통로(부피가 2 % 넘게 늘면 P_K·P_Cl 이 최대 5배)가 KCl 을 내보내 부피를 되돌리는데, 세포 안 Cl⁻ 가 적으면 되돌릴 수 있는 양도 적다. NKCC1(Na⁺·K⁺·2Cl⁻ 를 구동력에 비례해 들여옴)을 켜면 세포 안 Cl⁻ 가 평형보다 많이(약 30 mM, ⑥ 표의 값) 모이고(이때 정상 상태 부피도 약 1.18배가 된다 — 상대 부피는 늘 NKCC1 없는 기본 상태가 기준) 그만큼 부피 회복도 커진다. 바깥: Na⁺ 145, K⁺ 5, Cl⁻ 150 mM(300 mOsm), 37 °C, 시간 눈금은 어림이다.',
  init: function (api) {
    var P = 'mj-pump-leak-cell', RTF = 26.7, PK = 0.002, KNA = 15, JMAX0 = 0.04, GNK = 0.004, DT = 2;   // 세포 투과도(pL/s), 펌프 K½(mM), 최대 펌프(fmol/s), NKCC1 계수
    var st = { jm: 1, rna: 0.03, rcl: 0.2, pio: 300, xr: 1, vs: false, nkcc: false, fast: false, t: 0, hist: [] };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.56; }, label: '세포 부피, 막 전위, 세포 안 이온 농도의 시간 변화' });
    var ctx = cv.ctx;
    var rV = api.readout('막 전위'), rW = api.readout('상대 부피'), rC = api.readout('세포 안 Na⁺ / K⁺ / Cl⁻'), rJ = api.readout('펌프 회전(정상 = 1)'), rT = api.readout('시간');
    var sJ = api.slider({ id: P + '-jp', label: '펌프 최대 속도(기본의 배수)', min: 0, max: 3, step: 0.05, value: 1, format: function (v) { return v === 0 ? '0 (우아바인)' : '×' + v.toFixed(2); }, onInput: function (v) { st.jm = v; } });
    var sN = api.slider({ id: P + '-pna', label: 'P_Na/P_K', min: Math.log10(0.005), max: Math.log10(0.3), step: 0.01, value: Math.log10(0.03), format: function (v) { return Math.pow(10, v).toFixed(3); }, onInput: function (v) { st.rna = Math.pow(10, v); } });
    var sC = api.slider({ id: P + '-pcl', label: 'P_Cl/P_K', min: Math.log10(0.02), max: Math.log10(2), step: 0.01, value: Math.log10(0.2), format: function (v) { return Math.pow(10, v).toFixed(2); }, onInput: function (v) { st.rcl = Math.pow(10, v); } });
    var sO = api.slider({ id: P + '-osm', label: '바깥 삼투 농도', min: 150, max: 400, step: 5, value: 300, format: function (v) { return v + ' mOsm'; }, onInput: function (v) { setOsm(v); } });
    var sX = api.slider({ id: P + '-x', label: '갇힌 음이온 양(기본의 배수)', min: 0.6, max: 1.4, step: 0.02, value: 1, format: function (v) { return '×' + v.toFixed(2); }, onInput: function (v) { setX(v); } });
    var g = api.group();
    api.button('우아바인(펌프 끄기)', function () { sJ.set(0); }, { parent: g });
    api.button('저장액 200 mOsm', function () { sO.set(200); }, { parent: g });
    var bVs = api.button('부피 민감 K⁺·Cl⁻ 통로', function (b) { st.vs = !st.vs; b.setAttribute('aria-pressed', st.vs ? 'true' : 'false'); }, { toggle: true, parent: g });
    var bNk = api.button('NKCC1(Cl⁻ 모으기)', function (b) { st.nkcc = !st.nkcc; b.setAttribute('aria-pressed', st.nkcc ? 'true' : 'false'); }, { toggle: true, parent: g });
    api.button('처음 정상 상태로', function () { reset(); }, { primary: true, parent: g });
    var bF = api.button('빠르게 ×5', function (b) { st.fast = !st.fast; b.setAttribute('aria-pressed', st.fast ? 'true' : 'false'); }, { toggle: true, parent: g });

    function outside(pi) { var s = Math.min(1, pi / 300); return { na: 145 * s, k: 5 * s, cl: 150 * s }; }
    function ghk(pa, z, ci, co, V) { var u = z * V / RTF; if (Math.abs(u) < 1e-6) return pa * (ci - co); return pa * u * (ci - co * Math.exp(-u)) / (1 - Math.exp(-u)); }
    function pump(na) { return JMAX0 * st.jm * na * na * na / (na * na * na + KNA * KNA * KNA); }
    function mfac(W) { return st.vs ? 1 + 4 * Math.min(1, Math.max(0, (W / W0 - 1.02) / 0.08)) : 1; }
    // 막 전위(알짜 전류 0) — 상태 s = { na, k, cl, x } (fmol), 부피 pL
    function solve(s, pio) {
      var W = (s.na + s.k + s.cl + s.x) / pio, o = outside(pio), m = mfac(W);
      var na = s.na / W, k = s.k / W, cl = s.cl / W, J = pump(na);
      function I(V) { return ghk(PK * m, 1, k, o.k, V) + ghk(PK * st.rna, 1, na, o.na, V) - ghk(PK * st.rcl * m, -1, cl, o.cl, V) + J; }
      var a = -200, b = 150, fa = I(a);
      for (var it = 0; it < 50; it++) { var c = (a + b) / 2, fc = I(c); if (fa * fc <= 0) b = c; else { a = c; fa = fc; } }
      return { V: (a + b) / 2, W: W, na: na, k: k, cl: cl, J: J, m: m, o: o };
    }
    function step(s, dt) {
      var r = solve(s, st.pio), o = r.o;
      var nk = st.nkcc ? GNK * Math.log((o.na * o.k * o.cl * o.cl) / (r.na * r.k * r.cl * r.cl)) : 0;   // NKCC1 유입(구동력에 비례)
      var fK = ghk(PK * r.m, 1, r.k, o.k, r.V) - 2 * r.J - nk;
      var fNa = ghk(PK * st.rna, 1, r.na, o.na, r.V) + 3 * r.J - nk;
      var fCl = ghk(PK * st.rcl * r.m, -1, r.cl, o.cl, r.V) - 2 * nk;
      s.na = Math.max(1e-3, s.na - fNa * dt); s.k = Math.max(1e-3, s.k - fK * dt); s.cl = Math.max(1e-3, s.cl - fCl * dt);
      return r;
    }
    // 기본값(활동 A)의 정상 상태를 미리 구해 기준 부피로 삼는다
    var X0 = 284, W0 = 1, J0 = 1, S0;
    function relax(s, n) { for (var i = 0; i < n; i++) step(s, 20); return solve(s, st.pio); }
    (function () {
      var s = { na: 20, k: 0, cl: 16, x: X0 }; s.k = s.x + s.cl - s.na;
      W0 = 1e9; var r = relax(s, 6000); W0 = r.W; J0 = r.J; S0 = { na: s.na, k: s.k, cl: s.cl, x: s.x };
    })();
    var S;
    function reset() {
      st.t = 0; st.hist = [];
      sJ.input.value = 1; st.jm = 1; sN.input.value = Math.log10(0.03); st.rna = 0.03; sC.input.value = Math.log10(0.2); st.rcl = 0.2;
      sO.input.value = 300; st.pio = 300; sX.input.value = 1; st.xr = 1;
      [sJ, sN, sC, sO, sX].forEach(function (q) { q.input.dispatchEvent(new Event('input')); });
      st.vs = false; bVs.setAttribute('aria-pressed', 'false'); st.nkcc = false; bNk.setAttribute('aria-pressed', 'false');
      S = { na: S0.na, k: S0.k, cl: S0.cl, x: S0.x };
      record(); draw();
      if (!api.reduced) loop.play();
    }
    function setOsm(v) { st.pio = v; }
    function setX(v) { if (!S) return; var nx = X0 * v; S.k += nx - S.x; if (S.k < 1) S.k = 1; S.x = nx; st.xr = v; }   // 갇힌 음이온을 K⁺ 염으로 넣고 뺀다
    function record() {
      var r = solve(S, st.pio);
      st.hist.push({ t: st.t / 60, w: r.W / W0, v: r.V, na: r.na, k: r.k, cl: r.cl });
      if (st.hist.length > 4000) st.hist.splice(0, st.hist.length - 4000);
      rV.set((r.V < 0 ? '−' : '+') + Math.abs(r.V).toFixed(1) + ' mV');
      rW.set((r.W / W0).toFixed(3));
      rC.set(r.na.toFixed(1) + ' / ' + r.k.toFixed(1) + ' / ' + r.cl.toFixed(1) + ' mM');
      rJ.set((r.J / J0).toFixed(2));
      rT.set((st.t / 60).toFixed(0) + ' min');
    }
    var acc = 0;
    var loop = api.loop(function (dt) {
      var simsec = dt * 360 * (st.fast ? 5 : 1);   // 화면 1 초 = 6 분(빠르게 30 분)
      var n = Math.ceil(simsec / DT);
      for (var i = 0; i < n; i++) { step(S, simsec / n); st.t += simsec / n; }
      acc += simsec;
      if (acc >= 30) { record(); acc = 0; }
      draw();
    });

    var T0;
    function frame(r, xr, yr, o) {
      var T = T0, L = r.x + 50, R = r.x + r.w - 10, Tp = r.y + 20, B = r.y + r.h - (o.xlab ? 32 : 16);
      var sx = function (x) { return L + (x - xr[0]) / (xr[1] - xr[0]) * (R - L); }, sy = function (y) { return B - (y - yr[0]) / (yr[1] - yr[0]) * (B - Tp); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Tp, R - L, B - Tp); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      o.yt.forEach(function (q) { ctx.textAlign = 'right'; ctx.fillText(q[1], L - 4, sy(q[0]) + 4); ctx.save(); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(L, sy(q[0])); ctx.lineTo(R, sy(q[0])); ctx.stroke(); ctx.restore(); });
      o.xt.forEach(function (q) { ctx.textAlign = 'center'; ctx.fillText(q[1], sx(q[0]), B + 13); });
      if (o.xlab) { ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(o.xlab, (L + R) / 2, B + 27); }
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(o.title, L, r.y + 13);
      return { sx: sx, sy: sy, L: L, R: R, Tp: Tp, B: B };
    }
    function line(f, key, col, w, dash) {
      ctx.save(); ctx.beginPath(); ctx.rect(f.L, f.Tp, f.R - f.L, f.B - f.Tp); ctx.clip();
      ctx.beginPath(); st.hist.forEach(function (q, i) { var X = f.sx(q.t), Y = f.sy(q[key]); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.stroke(); ctx.restore();
    }
    function draw() {
      if (!S) return;
      var T = T0 = api.tokens(), w = cv.w, h = cv.h, stk = w < 560;
      ctx.clearRect(0, 0, w, h);
      var tmax = Math.max(240, Math.ceil((st.t / 60) / 60) * 60), tmin = Math.max(0, tmax - 240);
      if (st.t / 60 > tmax) tmin = st.t / 60 - 240;
      var xt = []; for (var x = Math.ceil(tmin / 60) * 60; x <= tmax; x += 60) xt.push([x, String(x)]);
      // 셀 그림 영역 + 그래프 셋
      var cellR, gr;
      if (stk) { cellR = { x: 0, y: 0, w: w, h: h * 0.22 }; gr = [0, 1, 2].map(function (q) { return { x: 0, y: h * 0.22 + q * h * 0.26, w: w, h: h * 0.26 }; }); }
      else { cellR = { x: 0, y: 0, w: w * 0.26, h: h }; gr = [0, 1, 2].map(function (q) { return { x: w * 0.26, y: q * h / 3, w: w * 0.74, h: h / 3 }; }); }
      var r = solve(S, st.pio);
      // 세포 그림: 부피에 따라 크기
      var cx = cellR.x + cellR.w / 2, cy = cellR.y + cellR.h / 2, rad0 = Math.min(cellR.w, cellR.h) * 0.25, rad = rad0 * Math.cbrt(r.W / W0);
      ctx.beginPath(); ctx.arc(cx, cy, rad0, 0, 2 * Math.PI); ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(cx, cy, Math.min(rad, Math.min(cellR.w, cellR.h) * 0.46), 0, 2 * Math.PI); ctx.fillStyle = T.figSoftAmber; ctx.fill(); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 3; ctx.stroke();
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText('부피 ×' + (r.W / W0).toFixed(2), cx, cy + 4);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.fillText('점선 = 처음 크기', cx, cellR.y + cellR.h - 6);
      ctx.fillText('바깥 ' + st.pio + ' mOsm', cx, cellR.y + 14);
      // 그래프
      var wmax = 1.2; st.hist.forEach(function (q) { if (q.t >= tmin) wmax = Math.max(wmax, q.w * 1.05); }); wmax = Math.ceil(wmax * 5) / 5;
      var wt = []; var ws = wmax > 2.4 ? 0.5 : 0.2; for (var v = 0.8; v <= wmax + 1e-9; v += ws) wt.push([v, v.toFixed(1)]);
      var f1 = frame(gr[0], [tmin, tmax], [0.8, wmax], { title: '상대 부피', yt: wt, xt: xt });
      line(f1, 'w', T.figAmber, 2.4);
      var f2 = frame(gr[1], [tmin, tmax], [-100, 0], { title: '막 전위 (mV)', yt: [[-100, '−100'], [-75, '−75'], [-50, '−50'], [-25, '−25'], [0, '0']], xt: xt });
      line(f2, 'v', T.figBlue, 2.4);
      var f3 = frame(gr[2], [tmin, tmax], [0, 160], { title: '세포 안 농도 (mM)', yt: [[0, '0'], [40, '40'], [80, '80'], [120, '120'], [160, '160']], xt: xt, xlab: '시간 (min)' });
      line(f3, 'na', T.figRed, 2.2); line(f3, 'k', T.figViolet, 2.2); line(f3, 'cl', T.figGreen, 2.2);
      ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'right';
      [['Na⁺', T.figRed], ['K⁺', T.figViolet], ['Cl⁻', T.figGreen]].forEach(function (q, i) { ctx.fillStyle = q[1]; ctx.fillText(q[0], f3.R - 4 - (2 - i) * 34, f3.Tp - 5); });
    }
    api.onResize(draw);
    reset();
    if (api.reduced) loop.pause();
  },
});
