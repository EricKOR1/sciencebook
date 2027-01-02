/* 분자생물학 4 원핵생물의 전사와 유전자 조절: lac 열역학적 점유 모형 탐색기 — 비특이 DNA 를 넣은 통계적 무게, 보조 작동 부위 고리, 유도 곡선의 c50 이동, LacY 양성 되먹임의 이력 */
Sims.register('mj-lac-occupancy-explorer', {
  title: 'lac 점유 모형 탐색기 — 억제자 몇 개, 얼마나 세게, 고리와 되먹임',
  caption: '열역학적 점유 모형: 중합 효소 무게 p = (P/N_NS)e^(−Δε_P), 억제자 무게 r = (R/N_NS)e^(−Δε_R), R = 2R₄(사량체의 결합 머리 둘), N_NS = 4.6×10⁶, P = 500, Δε_P = −5.3 k_BT(약한 프로모터, p ≈ 0.02). ' +
    '고리를 켜면 보조 작동 부위 O₃(Δε = −9.7 k_BT, 무게 r₃)와 고리 상태(무게 r·J/K₃, K₃ 는 O₃ 의 유효 해리 상수를 1 fL 세포의 농도로 바꾼 값)를 더한다. 전사는 O₁ 이 비어 있고 중합 효소가 붙은 상태에서만 일어난다. ' +
    '유도 물질 농도 c 에서 활성 억제자의 비율은 1/(1 + (c/K_I)ⁿ)이고 r, r₃, 고리 무게가 모두 그 비율로 준다. [무게·배수 변화]에서는 상태별 확률과 배수 변화–R₄ 로그 그래프(기울기 −1 구간)를, [유도 곡선]에서는 정규화 유도 곡선과 c₅₀ = K_I(1 + r₀)^(1/n)의 이동을 본다. ' +
    '[양성 되먹임]에서는 LacY 로 들어오는 유도 물질(TMG 처럼)의 세포 속 농도를 c_in = A·c·E(E = 최대 대비 발현)로 두고 dE/dt = 배수 변화(c_in) − E 를 세포 100 개에 대해 푼다(세포마다 억제자 수가 로그 정규로 ±35 % 다르고 작은 요동이 있다). 바깥 농도를 올렸다 내리면 이력과 켜짐/꺼짐 두 무리가 보인다. 되먹임을 끄면 c_in = c(IPTG 처럼)이다. 모든 수치는 크기를 보이기 위한 모형 값이다.',
  init: function (api) {
    var NNS = 4.6e6, P = 500, DEP = -5.3, DE3 = -9.7, NM = 1.66;
    var st = { view: 'w', lr: 1, de: -15.3, loop: false, lj: Math.log10(300), n: 2, lki: 1, lc: -1, fb: true, la: Math.log10(20), sweep: 0 };
    var cells = [], trace = [];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.6; }, label: 'lac 점유 모형의 상태 확률, 배수 변화 그래프, 유도 곡선, 되먹임 이력과 세포 100 개' });
    var ctx = cv.ctx;
    var rP = api.readout('p_bound '), rF = api.readout('배수 변화 '), rR = api.readout('r = R/K '), rK = api.readout('유효 K '), rC = api.readout('c₅₀ '), rOn = api.readout('켜진 세포 ');

    var gV = api.group();
    var vb = [['w', '무게·배수 변화'], ['i', '유도 곡선'], ['f', '양성 되먹임(이력)']].map(function (v) {
      return api.button(v[1], function () { st.view = v[0]; sync(); draw(); }, { toggle: true, pressed: v[0] === st.view, parent: gV });
    });
    var gA = api.group();
    var sR = api.slider({ parent: gA, id: 'mj-lac-occupancy-explorer-r4', label: '세포당 억제자 사량체 R₄ (로그)', min: 0, max: 3, step: 0.01, value: st.lr,
      format: function (v) { var x = Math.pow(10, v); return (x < 10 ? x.toFixed(1) : x.toFixed(0)) + '개'; }, onInput: function (v) { st.lr = v; changed(); } });
    var sE = api.slider({ parent: gA, id: 'mj-lac-occupancy-explorer-de', label: '주 작동 부위 Δε_R', min: -17, max: -8, step: 0.1, value: st.de,
      format: function (v) { return mn(v.toFixed(1)) + ' k_BT'; }, onInput: function (v) { st.de = v; changed(); } });
    var gO = api.group(gA);
    [['O₁', -15.3], ['O₂', -13.9], ['O₃', -9.7]].forEach(function (o) {
      api.button(o[0] + ' (' + mn(o[1]) + ')', function () { sE.set(o[1]); st.de = o[1]; changed(); }, { parent: gO });
    });
    var gL = api.group();
    var bL = api.button('보조 작동 부위 O₃ 와 고리', function () { st.loop = !st.loop; sync(); changed(); }, { toggle: true, pressed: st.loop, parent: gL });
    var sJ = api.slider({ parent: gL, id: 'mj-lac-occupancy-explorer-j', label: '고리의 유효 농도 J (로그)', min: 1, max: 3, step: 0.001, value: st.lj,
      format: function (v) { return Math.pow(10, v).toFixed(0) + ' nM'; }, onInput: function (v) { st.lj = v; changed(); } });
    var gI = api.group();
    var sN = api.slider({ parent: gI, id: 'mj-lac-occupancy-explorer-n', label: '힐 계수 n', min: 1, max: 4, step: 0.1, value: st.n,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.n = v; changed(); } });
    var sK = api.slider({ parent: gI, id: 'mj-lac-occupancy-explorer-ki', label: 'K_I (로그)', min: 0, max: 2, step: 0.01, value: st.lki,
      format: function (v) { return fmt(Math.pow(10, v)) + ' µM'; }, onInput: function (v) { st.lki = v; changed(); } });
    var sC = api.slider({ parent: gI, id: 'mj-lac-occupancy-explorer-c', label: '바깥 유도 물질 c (로그)', min: -1, max: 3, step: 0.01, value: st.lc,
      format: function (v) { return fmt(Math.pow(10, v)) + ' µM'; }, onInput: function (v) { st.lc = v; changed(true); } });
    var gF = api.group();
    var bF = api.button('LacY 양성 되먹임', function () { st.fb = !st.fb; sync(); changed(); }, { toggle: true, pressed: st.fb, parent: gF });
    var sA = api.slider({ parent: gF, id: 'mj-lac-occupancy-explorer-a', label: '되먹임 세기 A (로그)', min: 0, max: 2, step: 0.01, value: st.la,
      format: function (v) { return Math.pow(10, v).toFixed(1); }, onInput: function (v) { st.la = v; changed(); } });
    var gF2 = api.group(gF);
    api.button('꺼짐에서 출발', function () { reset(0); }, { parent: gF2 });
    api.button('켜짐에서 출발', function () { reset(1); }, { parent: gF2 });
    var bS = api.button('자동 쓸기(c 올렸다 내리기)', function () { if (st.sweep) { st.sweep = 0; } else { st.sweep = 1; sC.set(-1); st.lc = -1; trace = []; reset(0); } sync(); if (st.sweep) loop.play(); }, { toggle: true, parent: gF2 });
    api.button('되먹임 예시(R₄ 100, O₁, A 20)', function () { sR.set(2); st.lr = 2; sE.set(-15.3); st.de = -15.3; sA.set(Math.log10(20)); st.la = Math.log10(20); sN.set(2); st.n = 2; sK.set(1); st.lki = 1; st.fb = true; st.loop = false; sync(); reset(0); }, { parent: gF2 });

    function mn(s) { return String(s).replace(/-/g, '−'); }
    function fmt(v) { return v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v >= 1 ? v.toFixed(2) : v.toPrecision(2); }
    function sci(v) {
      if (v === 0) return '0';
      if (v >= 0.01 && v < 1000) return v >= 100 ? v.toFixed(0) : v >= 1 ? v.toPrecision(3) : v.toPrecision(2);
      var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
      return m.toFixed(1) + '×10' + String(e).split('').map(function (c) { return { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }[c]; }).join('');
    }

    // ---------- 모형 ----------
    var pW = P / NNS * Math.exp(-DEP);
    function weights(R4, de, c) {
      var KI = Math.pow(10, st.lki), act = c > 0 ? 1 / (1 + Math.pow(c / KI, st.n)) : 1;
      var r = 2 * R4 / NNS * Math.exp(-de) * act, w = { e: 1, p: pW, r: r, r3: 0, pr3: 0, rr3: 0, lp: 0 };
      if (st.loop) {
        var r3 = 2 * R4 / NNS * Math.exp(-DE3) * act, K3 = NNS * Math.exp(DE3) * NM, J = Math.pow(10, st.lj);
        w.r3 = r3; w.pr3 = pW * r3; w.rr3 = r * r3; w.lp = r * J / K3;
      }
      var Z = 0; for (var k in w) Z += w[k];
      return { w: w, Z: Z, pb: (w.p + w.pr3) / Z, r: r };
    }
    function fc(R4, de, c) { return weights(R4, de, c).pb / (pW / (1 + pW)); }
    function R4() { return Math.pow(10, st.lr); }
    function cin(c, E, mult) { return st.fb ? Math.pow(10, st.la) * c * E : c; }
    function c50() {   // 정규화 곡선이 0.5 가 되는 c (수치로)
      var f0 = fc(R4(), st.de, 0), f1 = fc(R4(), st.de, 1e9), lo = -4, hi = 6;
      for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2, v = (fc(R4(), st.de, Math.pow(10, m)) - f0) / (f1 - f0); if (v < 0.5) lo = m; else hi = m; }
      return Math.pow(10, (lo + hi) / 2);
    }
    // 세포 100 개
    var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function gauss() { var u = rnd() || 1e-9, v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    for (var i = 0; i < 100; i++) cells.push({ m: Math.exp(0.35 * gauss() - 0.06), E: 0 });
    function eqOff(cell) { return fc(R4() * cell.m, st.de, 0); }
    function reset(on) { cells.forEach(function (c) { c.E = on ? 1 : eqOff(c); }); trace = []; draw(); }
    function stepCells(dt) {
      var c = Math.pow(10, st.lc);
      cells.forEach(function (cell) {
        var target = fc(R4() * cell.m, st.de, cin(c, cell.E));
        cell.E += (target - cell.E) * dt + 0.02 * Math.sqrt(dt) * gauss();
        cell.E = Math.max(0, Math.min(1.05, cell.E));
      });
    }
    function relax(n) { for (var k = 0; k < n; k++) stepCells(0.05); }
    function meanE() { var s = 0; cells.forEach(function (c) { s += c.E; }); return s / cells.length; }
    function nOn() { var k = 0; cells.forEach(function (c) { if (c.E > 0.5) k++; }); return k; }

    var loop = api.loop(function (dt) {
      if (!(dt > 0) || st.view !== 'f') { loop.pause(); return; }
      if (st.sweep) {
        st.lc += st.sweep * dt * 0.35;
        if (st.lc >= 3) { st.lc = 3; st.sweep = -1; }
        if (st.lc <= -1 && st.sweep < 0) { st.lc = -1; st.sweep = 0; sync(); }
        sC.set(st.lc);
      }
      var sub = Math.ceil(dt * 3 / 0.05);
      for (var k = 0; k < sub; k++) stepCells(Math.min(0.05, dt * 3 / sub));
      trace.push([st.lc, meanE()]); if (trace.length > 3000) trace.shift();
      draw();
    });

    function changed(fromC) {
      if (st.view === 'f') {
        if (api.reduced || !loop.playing) { relax(300); trace.push([st.lc, meanE()]); }
        if (!api.reduced) loop.play();
      }
      draw();
    }
    function sync() {
      vb.forEach(function (b, k) { b.setAttribute('aria-pressed', String(['w', 'i', 'f'][k] === st.view)); });
      bL.setAttribute('aria-pressed', String(st.loop)); bF.setAttribute('aria-pressed', String(st.fb));
      bS.setAttribute('aria-pressed', String(!!st.sweep));
      [sJ].forEach(function (s) { s.input.disabled = !st.loop; s.input.parentNode.style.opacity = st.loop ? '' : '0.45'; });
      gF.style.display = st.view === 'f' ? '' : 'none';
      if (st.view === 'f' && !api.reduced) loop.play();
    }

    // ---------- 그리기 ----------
    var T;
    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y); }
    function frame(r, title) {
      ctx.fillStyle = T.figPanel; ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(r.x + 0.5, r.y + 0.5, r.w - 1, r.h - 1);
      txt(title, r.x + 8, r.y + 17, T.figInk, 'left', true, 13);
    }
    function plotBox(r, xr, yr, xlab, ylab, xt, yt) {
      var L = r.x + 50, R = r.x + r.w - 12, Tp = r.y + 30, B = r.y + r.h - 36;
      var sx = function (v) { return L + (v - xr[0]) / (xr[1] - xr[0]) * (R - L); }, sy = function (v) { return B - (v - yr[0]) / (yr[1] - yr[0]) * (B - Tp); };
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, Tp); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();
      ctx.font = '11px ' + T.fontBody;
      xt.forEach(function (t) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(sx(t[0]), B); ctx.lineTo(sx(t[0]), B + 4); ctx.stroke(); txt(t[1], sx(t[0]), B + 16, T.figMuted, 'center', false, 11); });
      yt.forEach(function (t) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(L - 4, sy(t[0])); ctx.lineTo(L, sy(t[0])); ctx.stroke(); txt(t[1], L - 6, sy(t[0]) + 4, T.figMuted, 'right', false, 11); });
      txt(xlab, (L + R) / 2, B + 31, T.figInk, 'center', false, 12);
      ctx.save(); ctx.translate(r.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); txt(ylab, 0, 0, T.figInk, 'center', false, 12); ctx.restore();
      return { sx: sx, sy: sy, L: L, R: R, Tp: Tp, B: B };
    }
    function curve(g, f, x0, x1, col, wd, dash) {
      ctx.save(); ctx.beginPath(); ctx.rect(g.L, g.Tp - 2, g.R - g.L, g.B - g.Tp + 4); ctx.clip(); ctx.beginPath();
      for (var j = 0; j <= 160; j++) { var x = x0 + (x1 - x0) * j / 160, y = f(x); if (j) ctx.lineTo(g.sx(x), g.sy(y)); else ctx.moveTo(g.sx(x), g.sy(y)); }
      ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash || []); ctx.stroke(); ctx.restore();
    }
    function dot(x, y, col) { ctx.beginPath(); ctx.arc(x, y, 5.5, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.5; ctx.stroke(); }
    var pw = ['10⁻⁴', '10⁻³', '10⁻²', '0.1', '1'];

    function draw() {
      T = api.tokens();
      var w = cv.w, h = cv.h, stk = w < 560;
      ctx.clearRect(0, 0, w, h);
      var r1 = stk ? { x: 0, y: 0, w: w, h: h * 0.49 } : { x: 0, y: 0, w: w * 0.49, h: h };
      var r2 = stk ? { x: 0, y: h * 0.51, w: w, h: h * 0.49 } : { x: w * 0.51, y: 0, w: w * 0.49, h: h };
      var c = Math.pow(10, st.lc), cIn = st.view === 'f' ? c : c;
      var W = weights(R4(), st.de, st.view === 'f' ? 0 : c);
      if (st.view === 'w') {
        frame(r1, '상태별 확률 (지금 c = ' + fmt(c) + ' µM)');
        var items = [['빔', W.w.e, T.figMuted], ['중합 효소', W.w.p, T.figGreen], ['억제자(O₁)', W.w.r, T.figBlue]];
        if (st.loop) items.push(['O₃ 만', W.w.r3, T.figViolet], ['중합 효소 + O₃', W.w.pr3, T.figGreen], ['O₁·O₃ 따로', W.w.rr3, T.figBlue], ['고리', W.w.lp, T.figRed]);
        var bx = r1.x + 110, bw = r1.w - 175, by = r1.y + 34, bh = Math.min(26, (r1.h - 60) / items.length);
        items.forEach(function (it, k) {
          var y = by + k * bh, pr = it[1] / W.Z;
          txt(it[0], bx - 6, y + bh * 0.62, T.figInk, 'right', false, 12);
          ctx.fillStyle = T.figLine; ctx.fillRect(bx, y + 3, bw, bh - 7);
          ctx.fillStyle = it[2]; ctx.fillRect(bx, y + 3, bw * pr, bh - 7);
          txt(pr < 0.001 ? sci(pr) : pr.toFixed(3), bx + bw + 4, y + bh * 0.62, T.figInk, 'left', false, 11);
        });
        txt('p_bound = ' + sci(W.pb) + ' (초록 막대의 합)', r1.x + 10, r1.y + r1.h - 10, T.figGreen, 'left', true, 12);
        // 배수 변화 대 R4
        frame(r2, '배수 변화 대 R₄ (로그–로그)');
        var g = plotBox(r2, [0, 3], [-4, 0], '사량체 수 R₄', '배수 변화', [[0, '1'], [1, '10'], [2, '100'], [3, '1000']], pw.map(function (s, k) { return [k - 4, s]; }));
        [-15.3, -13.9, -9.7].forEach(function (d) { curve(g, function (x) { return Math.log10(fc(Math.pow(10, x), d, 0)); }, 0, 3, T.figLine, 1.4, [4, 4]); });
        curve(g, function (x) { return Math.log10(fc(Math.pow(10, x), st.de, 0)); }, 0, 3, T.figBlue, 2.6);
        // 기울기 −1 안내선
        var K2 = NNS * Math.exp(st.de) / 2;
        curve(g, function (x) { return Math.log10(K2) - x; }, 0, 3, T.figAmber, 1.2, [2, 3]);
        txt('주황 점선: 배수 변화 = K/R (기울기 −1)', g.L + 4, g.B - 6, T.figAmber, 'left', false, 11);
        txt('회색 점선: O₁·O₂·O₃', g.L + 4, g.B - 20, T.figMuted, 'left', false, 11);
        var F = fc(R4(), st.de, 0); dot(g.sx(st.lr), g.sy(Math.max(-4, Math.log10(F))), T.figRed);
      } else if (st.view === 'i') {
        frame(r1, '정규화 유도 곡선');
        var f0 = fc(R4(), st.de, 0), f1 = fc(R4(), st.de, 1e9), cc = c50();
        var g1 = plotBox(r1, [-1, 3], [0, 1], '유도 물질 c (µM, 로그)', '정규화 반응', [[-1, '0.1'], [0, '1'], [1, '10'], [2, '100'], [3, '1000']], [[0, '0'], [0.5, '0.5'], [1, '1']]);
        curve(g1, function (x) { var v = Math.pow(10, x), y = Math.pow(v / Math.pow(10, st.lki), st.n); return y / (1 + y); }, -1, 3, T.figMuted, 1.6, [5, 4]);
        curve(g1, function (x) { return (fc(R4(), st.de, Math.pow(10, x)) - f0) / (f1 - f0); }, -1, 3, T.figBlue, 2.6);
        var xc = Math.log10(cc);
        if (xc > -1 && xc < 3) { ctx.save(); ctx.strokeStyle = T.figViolet; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(g1.sx(xc), g1.sy(0)); ctx.lineTo(g1.sx(xc), g1.sy(0.5)); ctx.stroke(); ctx.restore(); dot(g1.sx(xc), g1.sy(0.5), T.figViolet); }
        txt('파랑: 지금 모형, 회색: 억제자 없는 힐 함수(K_I)', g1.L + 4, g1.Tp + 4, T.figMuted, 'left', false, 11);
        txt('c₅₀ = ' + fmt(cc) + ' µM', g1.L + 4, g1.Tp + 20, T.figViolet, 'left', true, 12);
        frame(r2, '배수 변화 대 c (로그)');
        var g2 = plotBox(r2, [-1, 3], [-4, 0], '유도 물질 c (µM, 로그)', '배수 변화', [[-1, '0.1'], [0, '1'], [1, '10'], [2, '100'], [3, '1000']], pw.map(function (s, k) { return [k - 4, s]; }));
        curve(g2, function (x) { return Math.log10(fc(R4(), st.de, Math.pow(10, x))); }, -1, 3, T.figBlue, 2.6);
        dot(g2.sx(st.lc), g2.sy(Math.max(-4, Math.log10(fc(R4(), st.de, c)))), T.figRed);
        txt('유도 범위 = ' + fmt(f1 / f0) + ' 배', g2.L + 4, g2.Tp + 4, T.figInk, 'left', true, 12);
      } else {
        frame(r1, '정상 상태 E 와 이력 (대표 세포)');
        var g3 = plotBox(r1, [-1, 3], [0, 1.05], '바깥 유도 물질 c (µM, 로그)', '발현 E (최대 = 1)', [[-1, '0.1'], [0, '1'], [1, '10'], [2, '100'], [3, '1000']], [[0, '0'], [0.5, '0.5'], [1, '1']]);
        // 고정점: E = fc(c_in(E))
        var NE = 400;
        for (var j = 0; j <= 200; j++) {
          var lx = -1 + 4 * j / 200, cv0 = Math.pow(10, lx), prev = null;
          for (var q = 0; q <= NE; q++) {
            var E = q / NE * 1.02, gq = fc(R4(), st.de, cin(cv0, E)) - E;
            if (prev !== null && (gq > 0) !== (prev > 0)) {
              var stable = prev > 0;   // g 가 + 에서 − 로: 안정
              ctx.fillStyle = stable ? T.figBlue : T.figRed;
              ctx.beginPath(); ctx.arc(g3.sx(lx), g3.sy(E), stable ? 1.8 : 1.2, 0, 7); ctx.fill();
            }
            prev = gq;
          }
        }
        if (trace.length > 1) {
          ctx.save(); ctx.beginPath(); trace.forEach(function (p, k) { var X = g3.sx(p[0]), Y = g3.sy(Math.min(1.05, p[1])); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
          ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
        }
        dot(g3.sx(st.lc), g3.sy(Math.min(1.05, meanE())), T.figViolet);
        txt('파랑 안정, 빨강 불안정 고정점', g3.L + 4, g3.Tp + 4, T.figMuted, 'left', false, 11);
        txt('보라: 세포 평균이 지나온 길', g3.L + 4, g3.Tp + 18, T.figViolet, 'left', false, 11);
        frame(r2, '세포 100 개 (진할수록 E 가 큼)');
        var cols = 10, sz = Math.min((r2.w - 30) / cols, (r2.h - 70) / 10);
        var ox = r2.x + (r2.w - sz * cols) / 2, oy = r2.y + 30;
        cells.forEach(function (cell, k) {
          var x = ox + (k % cols + 0.5) * sz, y = oy + (Math.floor(k / cols) + 0.5) * sz;
          ctx.beginPath(); ctx.arc(x, y, sz * 0.4, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill();
          ctx.globalAlpha = Math.max(0.06, Math.min(1, cell.E)); ctx.fillStyle = T.figGreen; ctx.fill(); ctx.globalAlpha = 1;
          ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.stroke();
        });
        txt('켜짐(E > 0.5): ' + nOn() + ' / 100', r2.x + 10, r2.y + r2.h - 12, T.figGreen, 'left', true, 12);
        txt(st.fb ? '되먹임 켜짐 (TMG 처럼)' : '되먹임 꺼짐 (IPTG 처럼)', r2.x + r2.w - 10, r2.y + r2.h - 12, T.figMuted, 'right', false, 11);
      }
      // 읽기 값
      var Wc = weights(R4(), st.de, st.view === 'f' ? 0 : c), F0 = Wc.pb / (pW / (1 + pW));
      rP.set(sci(Wc.pb)); rF.set(sci(F0) + (st.view === 'f' ? ' (c = 0)' : ''));
      rR.set(sci(Wc.r));
      var K = NNS * Math.exp(st.de); rK.set(sci(K) + ' 결합 단위 = 사량체 ' + sci(K / 2) + '개 ≈ ' + sci(K / 2 * NM) + ' nM');
      rC.set(fmt(c50()) + ' µM'); rOn.set(st.view === 'f' ? nOn() + ' / 100' : '—');
    }
    sync();
    reset(0);
    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
