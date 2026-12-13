/* 핵·입자물리학 6 ⑮·⑯·⑰ 달리는 결합과 초기 우주: 에너지 눈금 하나로 세 결합 1/αᵢ, 우주의 온도·시각·g*, 살아 있는 입자, 핵합성(n/p 와 Y_p)을 함께 본다 */
Sims.register('mj-running-couplings-universe', {
  title: '달리는 결합과 초기 우주 — 에너지 눈금 하나로 시간을 거슬러 오르기',
  caption: '에너지 눈금 k_BT 를 움직이면 같은 눈금이 우주의 온도가 되고, 복사 지배기의 식 t ≈ (2.42/√g*)(1 MeV/k_BT)² 초로 그때의 시각이 나온다. 위 칸은 M_Z 에서 1/α₁ = 59.0, 1/α₂ = 29.6, 1/α₃ = 8.47 로 출발하는 표준 모형 1고리 직선(⑮)이고, ' +
    '가운데 칸은 연표와 그 온도에서 열평형으로 남아 있는 입자이다(진한 칸: k_BT > mc², 옅은 칸: mc²/3 < k_BT < mc² 로 줄어드는 중). g* 는 남아 있는 입자를 계단 근사로 센 값이며, 쿼크·글루온은 150 MeV 위에서만, 파이온은 그 아래에서만 센다. ' +
    'e⁺e⁻ 소멸 뒤에는 중성미자가 광자보다 차가워 g* 가 약 3.36(표준 값)으로 내려간다. k_BT < 1 eV 는 물질이 지배하므로 이 식으로 시각을 구하지 않는다. ' +
    '아래 칸(k_BT 가 0.01~3 MeV 일 때 켜짐)은 n/p 비이다. 동결 온도 T_f = 0.75 MeV × (g*/10.75)^(1/6) (g* = 5.5 + 1.75 N_ν) 까지는 평형 exp(−1.293 MeV/k_BT) 를 따르고, 그 뒤에는 중성자 붕괴 exp(−t/τ_n) 로만 줄다가 핵합성 시각에 모두 ⁴He 로 묶인다(Y_p = 2X_n). ' +
    '핵합성 시각은 예제 18 의 180 s(η = 6.1×10⁻¹⁰, N_ν = 3)를 기준으로 병목 온도 ∝ 1/ln(1/η) 와 팽창률 ∝ √g* 에 맞춰 옮긴 어림이다. 그래서 N_ν 를 바꾸면 핵합성 시각도 함께 당겨져, 시각을 180 s 로 고정하고 동결 온도만 바꾼 어림보다 Y_p 가 조금 더 변한다. 모든 값은 자릿수 어림이다.',
  init: function (api) {
    var MZ = 91.19, ST = [59.0, 29.6, 8.47], BI = [41 / 10, -19 / 6, -7];
    var st = { lT: -3, eta: 6.1, nnu: 3, tau: 878 };
    // 입자(질량 GeV, 자유도, 페르미온?, 종류)
    var P = [
      { n: 'γ', m: 0, g: 2, f: false }, { n: 'ν', m: 0, g: 6, f: true }, { n: 'e', m: 0.000511, g: 4, f: true },
      { n: 'μ', m: 0.1057, g: 4, f: true }, { n: 'π', m: 0.1396, g: 3, f: false, had: true },
      { n: 'u·d·s', m: 0.095, g: 36, f: true, qgp: true }, { n: 'g', m: 0, g: 16, f: false, qgp: true },
      { n: 'c', m: 1.27, g: 12, f: true }, { n: 'τ', m: 1.777, g: 4, f: true }, { n: 'b', m: 4.18, g: 12, f: true },
      { n: 'W', m: 80.37, g: 6, f: false }, { n: 'Z', m: 91.19, g: 3, f: false }, { n: 'H', m: 125.2, g: 1, f: false }, { n: 't', m: 172.6, g: 12, f: true }
    ];
    var TQCD = 0.15, ME = 0.000511, GLOW = 3.363;
    function state(p, T) { // 2 진함, 1 옅음, 0 없음
      if (p.qgp && T < TQCD) return 0;
      if (p.had && T >= TQCD) return 0;
      if (p.n === 'e' && T < ME / 6) return 0;
      if (T > p.m) return 2;
      if (T > p.m / 3) return 1;
      return 0;
    }
    function gsum(T) { var s = 0; P.forEach(function (p) { if (p.n === 'e') return; if (state(p, T)) s += p.f ? 7 / 8 * p.g : p.g; }); return s; }
    function gstar(T) {
      if (T >= ME) return gsum(T) + 7 / 8 * 4;
      var gh = gsum(ME) + 7 / 8 * 4; // 10.75
      if (T <= ME / 6) return GLOW;
      var s = Math.log(T / (ME / 6)) / Math.log(6);
      return GLOW + (gh - GLOW) * s;
    }
    function tOf(T) { var mev = T * 1000; return 2.42 / Math.sqrt(gstar(T)) / (mev * mev); }

    // 핵합성
    function bbn() {
      var gn = 5.5 + 1.75 * st.nnu;
      var Tf = 0.75 * Math.pow(gn / 10.75, 1 / 6); // MeV
      var np = Math.exp(-1.293 / Tf), Xf = np / (1 + np);
      var tf = 2.42 / Math.sqrt(gn) / (Tf * Tf);
      var tn = 180 * Math.pow(Math.log(1 / (st.eta * 1e-10)) / Math.log(1 / 6.1e-10), 2) * Math.sqrt(10.75 / gn);
      var Xn = Xf * Math.exp(-tn / st.tau);
      return { gn: gn, Tf: Tf, Xf: Xf, tf: tf, tn: tn, Xn: Xn, Y: 2 * Xn };
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.9; }, label: '세 결합의 달림, 초기 우주 연표와 입자, 핵합성의 n/p 비' });
    var ctx = cv.ctx;
    var rT = api.readout('k_BT ');
    var rK = api.readout('온도 ');
    var rt = api.readout('시각 t ');
    var rg = api.readout('g* ');
    var rY = api.readout('핵합성: Y_p ');

    var sT = api.slider({ id: 'mj-running-couplings-universe-t', label: '에너지 눈금 k_BT', min: -13, max: 19, step: 'any', value: st.lT,
      format: function (v) { return fmtE(Math.pow(10, v)); }, onInput: function (v) { if (lock) return; st.lT = v; draw(); } });
    var lock = false;
    var gB = api.group();
    [['M_Z (91.19 GeV)', MZ], ['전기·약 전이 (100 GeV)', 100], ['쿼크 가둠 (150 MeV)', 0.15], ['중성미자 분리 (1 MeV)', 0.001], ['핵합성 (0.08 MeV)', 0.00008], ['재결합 (0.26 eV)', 0.26e-9]].forEach(function (b) {
      api.button(b[0], function () { st.lT = Math.log10(b[1]); lock = true; sT.set(st.lT); lock = false; draw(); }, { parent: gB });
    });
    var gN = api.group();
    api.slider({ id: 'mj-running-couplings-universe-eta', label: 'η (×10⁻¹⁰)', min: 1, max: 10, step: 0.1, value: st.eta, parent: gN,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.eta = v; draw(); } });
    api.slider({ id: 'mj-running-couplings-universe-nnu', label: 'N_ν', min: 2, max: 5, step: 1, value: st.nnu, parent: gN,
      format: function (v) { return String(v) + '  (g* = ' + (5.5 + 1.75 * v).toFixed(2) + ')'; }, onInput: function (v) { st.nnu = v; draw(); } });
    api.slider({ id: 'mj-running-couplings-universe-tau', label: '중성자 수명 τ_n', min: 860, max: 900, step: 1, value: st.tau, parent: gN,
      format: function (v) { return v + ' s'; }, onInput: function (v) { st.tau = v; draw(); } });

    var SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '.': '·' };
    function sup(k) { return String(k).split('').map(function (c) { return SUP[c] || c; }).join(''); }
    function sci(x, d) {
      if (x === 0) return '0';
      var e = Math.floor(Math.log10(x) + 1e-9), m = x / Math.pow(10, e);
      if (e >= -2 && e <= 3) return String(+x.toPrecision(d || 3));
      return m.toFixed(d ? d - 1 : 2) + '×10' + sup(e);
    }
    function fmtE(g) {
      var ev = g * 1e9;
      if (g >= 1) return sci(g) + ' GeV';
      if (g >= 1e-3) return sci(g * 1e3) + ' MeV';
      if (g >= 1e-6) return sci(g * 1e6) + ' keV';
      return sci(ev) + ' eV';
    }
    function fmtT(s) {
      if (s < 60) return sci(s) + ' s';
      if (s < 3600) return (s / 60).toFixed(1) + ' 분 (' + sci(s) + ' s)';
      if (s < 86400 * 365.25) return sci(s) + ' s';
      return sci(s / (86400 * 365.25)) + ' 년';
    }

    function draw() {
      var Tk = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var T = Math.pow(10, st.lT);
      var A = { x: 40, y: 22, w: w - 56, h: h * (narrow ? 0.22 : 0.24) };
      var M = { x: 16, y: A.y + A.h + 40, w: w - 32, h: h * (narrow ? 0.37 : 0.31) };
      var B = { x: 48, y: M.y + M.h + 30, w: w - 64, h: h - (M.y + M.h + 30) - 34 };
      drawCoup(Tk, A, T, narrow);
      drawTime(Tk, M, T, narrow);
      drawBBN(Tk, B, T, narrow);
      rT.set(fmtE(T));
      rK.set(sci(T * 1e9 / 8.617e-5) + ' K');
      rt.set(T >= 1e-9 ? fmtT(tOf(T)) : '물질 지배기 — 이 식은 쓰지 않음');
      rg.set(gstar(T).toFixed(2));
      var b = bbn(); rY.set(b.Y.toFixed(3) + '  (n/p 동결 ' + (b.Xf / (1 - b.Xf)).toFixed(3) + ')');
    }
    function txt(s, x, y, c, f, al) { ctx.fillStyle = c; ctx.font = f; ctx.textAlign = al || 'left'; ctx.fillText(s, x, y); }

    function drawCoup(Tk, A, T, narrow) {
      var X = function (l) { return A.x + (l - 2) / 17 * A.w; }, Y = function (v) { return A.y + A.h - v / 70 * A.h; };
      ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1; ctx.strokeRect(A.x, A.y, A.w, A.h);
      ctx.strokeStyle = Tk.figLine; ctx.setLineDash([2, 4]);
      for (var k = 4; k <= 18; k += 2) { ctx.beginPath(); ctx.moveTo(X(k), A.y); ctx.lineTo(X(k), A.y + A.h); ctx.stroke(); }
      ctx.setLineDash([]);
      var col = [Tk.figBlue, Tk.figGreen, Tk.figRed], nm = ['1/α₁', '1/α₂', '1/α₃'];
      for (var i = 0; i < 3; i++) {
        ctx.strokeStyle = col[i]; ctx.lineWidth = 2; ctx.beginPath();
        for (var j = 0; j <= 40; j++) { var l = 2 + 17 * j / 40, t = (l - Math.log10(MZ)) * Math.LN10, v = ST[i] - BI[i] / (2 * Math.PI) * t; if (j) ctx.lineTo(X(l), Y(v)); else ctx.moveTo(X(l), Y(v)); }
        ctx.stroke();
        txt(nm[i], X(2) + 4, Y(ST[i]) - 5, col[i], '600 11px ' + Tk.fontBody);
      }
      ctx.font = '11px ' + Tk.fontMono; ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'center';
      for (k = 2; k <= 18; k += (narrow ? 4 : 2)) ctx.fillText('10' + sup(k), X(k), A.y + A.h + 13);
      ctx.textAlign = 'right'; [0, 35, 70].forEach(function (v) { ctx.fillText(String(v), A.x - 4, Y(v) + 4); });
      txt('세 게이지 결합 1/αᵢ (표준 모형 1고리, 가로: Q GeV)', A.x, A.y - 7, Tk.figInk, '600 12px ' + Tk.fontBody);
      var lT = Math.log10(T);
      if (lT >= Math.log10(MZ) - 1e-9) {
        var x = X(Math.min(lT, 19));
        ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x, A.y); ctx.lineTo(x, A.y + A.h); ctx.stroke();
        var t = (lT - Math.log10(MZ)) * Math.LN10;
        var vals = ST.map(function (s, i) { return (s - BI[i] / (2 * Math.PI) * t).toFixed(1); });
        txt(vals.join(' / '), x + (x > A.x + A.w * 0.6 ? -6 : 6), A.y + A.h - 8, Tk.figInk, '11px ' + Tk.fontMono, x > A.x + A.w * 0.6 ? 'right' : 'left');
      } else {
        txt(narrow ? 'k_BT < M_Z: M_Z 위에서만 그림' : 'k_BT < M_Z: 이 직선은 M_Z 위에서만 그린다', A.x + A.w - 6, A.y + A.h - 8, Tk.figMuted, '11px ' + Tk.fontBody, 'right');
      }
    }

    var EV = [
      [19, '플랑크', '~10⁻⁴³ s'], [2, '전기·약 전이', '~10⁻¹¹ s'], [Math.log10(0.15), '쿼크 가둠', '~10⁻⁵ s'],
      [-3, 'ν 분리', '~1 s'], [Math.log10(2e-4), 'e⁺e⁻ 소멸', '~10 s'], [Math.log10(8e-5), '핵합성', '~3 분'],
      [Math.log10(2.6e-10), '재결합', '약 38만 년'], [Math.log10(2.35e-13), '오늘', '138억 년']
    ];
    function drawTime(Tk, M, T, narrow) {
      var lo = -13, hi = 19;
      var X = function (l) { return M.x + (hi - l) / (hi - lo) * M.w; }; // 왼쪽 뜨거움(이름) → 오른쪽 차가움(나중)
      var ya = M.y + 20;
      txt((narrow ? '연표 (k_BT, GeV)  g* = ' : '연표 (눈금: k_BT, GeV — 왼쪽 = 이르고 뜨거움, 오른쪽 = 나중)  g* = ') + gstar(T).toFixed(2), M.x, M.y - 8, Tk.figInk, '600 12px ' + Tk.fontBody);
      ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(M.x, ya); ctx.lineTo(M.x + M.w, ya); ctx.stroke();
      ctx.font = '11px ' + Tk.fontMono; ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'center';
      var step = narrow ? 8 : 4;
      for (var k = -12; k <= 19; k += 1) { var x = X(k); ctx.beginPath(); ctx.moveTo(x, ya - (k % step === 0 ? 5 : 2)); ctx.lineTo(x, ya); ctx.strokeStyle = Tk.figInk; ctx.stroke(); if (k % step === 0) ctx.fillText('10' + sup(k), x, ya - 8); }
      // 급팽창(가설)
      ctx.setLineDash([4, 3]); ctx.strokeStyle = Tk.figViolet; ctx.lineWidth = 1.2;
      ctx.strokeRect(X(18), ya + 4, X(14) - X(18), 12); ctx.setLineDash([]);
      txt('급팽창? (가설)', X(14) + 4, ya + 15, Tk.figViolet, '11px ' + Tk.fontBody, 'left');
      // 사건
      var dr = narrow ? 24 : 26, R = function (r) { return ya + 46 + (r - 1) * dr; };
      var rowsY = [R(1), R(3), R(1), R(2), R(3), R(4), R(1), R(2)];
      EV.forEach(function (e, i) {
        var x = X(e[0]), y = rowsY[i];
        ctx.strokeStyle = Tk.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, ya); ctx.lineTo(x, y - 22); ctx.stroke();
        ctx.fillStyle = Tk.figAmber; ctx.beginPath(); ctx.arc(x, ya, 3.5, 0, 7); ctx.fill();
        var al = x < M.x + 50 ? 'left' : (x > M.x + M.w - 50 ? 'right' : 'center');
        txt(narrow && i === 1 ? '전기·약' : e[1], x, y - 10, Tk.figInk, '600 11px ' + Tk.fontBody, al);
        txt(e[2], x, y + 3, Tk.figMuted, '11px ' + Tk.fontBody, al);
      });
      var xn = X(Math.log10(T));
      ctx.strokeStyle = Tk.figRed; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xn, ya - 14); ctx.lineTo(xn, ya + 12); ctx.stroke();
      ctx.fillStyle = Tk.figRed; ctx.beginPath(); ctx.moveTo(xn, ya + 4); ctx.lineTo(xn - 6, ya - 8); ctx.lineTo(xn + 6, ya - 8); ctx.closePath(); ctx.fill();
      // 입자 칸
      var per = narrow ? 7 : 14, cw = (M.w) / per, chH = 26, y0 = M.y + M.h - (narrow ? 2 * chH + 6 : chH);
      P.forEach(function (p, i) {
        var r = Math.floor(i / per), c = i % per, x = M.x + c * cw, y = y0 + r * (chH + 6);
        var s = state(p, T);
        ctx.globalAlpha = s === 2 ? 1 : (s === 1 ? 0.45 : 0.12);
        ctx.fillStyle = p.f ? Tk.figSoftBlue : Tk.figSoftAmber; ctx.fillRect(x + 2, y, cw - 4, chH);
        ctx.strokeStyle = p.f ? Tk.figBlue : Tk.figAmber; ctx.lineWidth = 1.2; ctx.strokeRect(x + 2, y, cw - 4, chH);
        ctx.globalAlpha = s ? 1 : 0.35;
        txt(p.n, x + cw / 2, y + 17, Tk.figInk, (s === 2 ? '600 ' : '') + '12px ' + Tk.fontBody, 'center');
        ctx.globalAlpha = 1;
      });
    }

    function drawBBN(Tk, B, T, narrow) {
      var on = T >= 1e-5 && T <= 3e-3;
      var b = bbn();
      var l0 = -1, l1 = Math.log10(2e4);
      var X = function (t) { return B.x + (Math.log10(t) - l0) / (l1 - l0) * B.w; }, Y = function (v) { return B.y + B.h - v / 0.7 * B.h; };
      ctx.globalAlpha = on ? 1 : 0.3;
      ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1; ctx.strokeRect(B.x, B.y, B.w, B.h);
      txt('핵합성: n/p 비 (가로: 시각 t, 로그 눈금)', B.x, B.y - 8, Tk.figInk, '600 12px ' + Tk.fontBody);
      ctx.font = '11px ' + Tk.fontMono; ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'center';
      [0.1, 1, 10, 100, 1000, 10000].forEach(function (t) { ctx.fillText(t >= 1000 ? '10' + sup(Math.round(Math.log10(t))) : String(t), X(t), B.y + B.h + 13); });
      ctx.textAlign = 'right'; [0, 0.2, 0.4, 0.6].forEach(function (v) { ctx.fillText(String(v), B.x - 4, Y(v) + 4); });
      txt('t (s)', B.x + B.w, B.y + B.h + 26, Tk.figInk, '11px ' + Tk.fontBody, 'right');
      // 평형(점선)
      var Tt = function (t) { return Math.sqrt(2.42 / (Math.sqrt(b.gn) * t)); }; // MeV
      ctx.strokeStyle = Tk.figMuted; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4; ctx.beginPath();
      for (var i = 0; i <= 120; i++) { var lt = l0 + (Math.log10(40) - l0) * i / 120, t = Math.pow(10, lt), v = Math.exp(-1.293 / Tt(t)); if (i) ctx.lineTo(X(t), Y(v)); else ctx.moveTo(X(t), Y(v)); }
      ctx.stroke(); ctx.setLineDash([]);
      // 실제(동결 → 붕괴 → 헬륨)
      ctx.strokeStyle = Tk.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      var first = true;
      for (i = 0; i <= 240; i++) {
        lt = l0 + (l1 - l0) * i / 240; t = Math.pow(10, lt);
        if (t > b.tn) break;
        if (t < b.tf) v = Math.exp(-1.293 / Tt(t)); else { var Xn = b.Xf * Math.exp(-t / st.tau); v = Xn / (1 - Xn); }
        if (first) { ctx.moveTo(X(t), Y(v)); first = false; } else ctx.lineTo(X(t), Y(v));
      }
      ctx.stroke();
      var npn = b.Xn / (1 - b.Xn);
      ctx.fillStyle = Tk.figBlue; ctx.beginPath(); ctx.arc(X(b.tn), Y(npn), 4, 0, 7); ctx.fill();
      ctx.strokeStyle = Tk.figAmber; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
      [[b.tf, 'T_f = ' + b.Tf.toFixed(3) + ' MeV'], [b.tn, '핵합성 ' + Math.round(b.tn) + ' s']].forEach(function (q, j) {
        ctx.beginPath(); ctx.moveTo(X(q[0]), B.y); ctx.lineTo(X(q[0]), B.y + B.h); ctx.stroke();
        txt(q[1], X(q[0]) + 4, B.y + 14 + j * 15, Tk.figAmber, '11px ' + Tk.fontBody);
      });
      ctx.setLineDash([]);
      txt(narrow ? 'Y_p = ' + b.Y.toFixed(3) : 'n/p = ' + npn.toFixed(3) + ' → Y_p = 2Xₙ = ' + b.Y.toFixed(3) + ' (⁴He 로 묶임)', X(b.tn) - 6, Y(npn) - 10, Tk.figBlue, '600 11px ' + Tk.fontBody, 'right');
      if (!narrow) txt('점선: 평형 exp(−1.293 MeV/k_BT)', B.x + 6, B.y + B.h - 8, Tk.figMuted, '11px ' + Tk.fontBody);
      if (on) {
        var tn = tOf(T), xm = X(Math.min(Math.max(tn, 0.1), 2e4));
        ctx.strokeStyle = Tk.figRed; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(xm, B.y); ctx.lineTo(xm, B.y + B.h); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (!on) txt('k_BT 가 0.01~3 MeV 일 때 켜진다', B.x + B.w / 2, B.y + B.h / 2, Tk.figInk, '600 12px ' + Tk.fontBody, 'center');
    }
    api.onResize(draw);
    draw();
  },
});
