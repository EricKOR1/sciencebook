/* 고체물리학 6 반도체: 전하 중성 조건 n + N_A⁻ = p + N_D⁺ 를 이분법으로 풀어
   운반자 농도와 페르미 준위의 온도 의존(얼어붙음·외인성·진성, 보상)을 본다 */
(function () {
  // ── 계산(브라우저와 node 점검에서 함께 쓴다) ──
  var KB = 8.617333e-5;
  var MAT = {
    Si:   { Eg0: 1.170, a: 4.73e-4, b: 636, mde: 1.06, mdh: 0.81, dd: 0.045, da: 0.045, name: '규소 Si' },
    Ge:   { Eg0: 0.744, a: 4.77e-4, b: 235, mde: 0.56, mdh: 0.29, dd: 0.012, da: 0.010, name: '저마늄 Ge' },
    GaAs: { Eg0: 1.519, a: 5.41e-4, b: 204, mde: 0.067, mdh: 0.53, dd: 0.006, da: 0.026, name: '갈륨 비소 GaAs' }
  };
  function Eg(T, m) { var M = MAT[m]; return M.Eg0 - M.a * T * T / (T + M.b); }
  function NcNv(T, m) {
    var s = Math.pow(T / 300, 1.5);
    if (m === 'Si') return [2.7e19 * s, 1.8e19 * s];          // 원고 예제 3·5 의 값
    var M = MAT[m];
    return [2.51e19 * Math.pow(M.mde, 1.5) * s, 2.51e19 * Math.pow(M.mdh, 1.5) * s];
  }
  function ni(T, m) { var N = NcNv(T, m); return Math.sqrt(N[0] * N[1]) * Math.exp(-Eg(T, m) / (2 * KB * T)); }
  // E_v = 0 기준. g_D = 2, g_A = 4, 비축퇴(볼츠만) 운반자
  function solve(T, ND, NA, m) {
    var M = MAT[m], Ec = Eg(T, m), N = NcNv(T, m), kT = KB * T, Ed = Ec - M.dd, Ea = M.da;
    function parts(EF) {
      var n = N[0] * Math.exp(-(Ec - EF) / kT), p = N[1] * Math.exp(-EF / kT);
      var NDp = ND / (1 + 2 * Math.exp((EF - Ed) / kT)), NAm = NA > 0 ? NA / (1 + 4 * Math.exp((Ea - EF) / kT)) : 0;
      return [n, p, NDp, NAm];
    }
    var lo = -0.5, hi = Ec + 0.5;
    for (var i = 0; i < 200; i++) {
      var mid = 0.5 * (lo + hi), q = parts(mid);
      if (q[0] + q[3] > q[1] + q[2]) hi = mid; else lo = mid;
    }
    var EF = 0.5 * (lo + hi), r = parts(EF);
    var Ei = Ec / 2 + kT / 2 * Math.log(N[1] / N[0]);
    return { EF: EF, Ec: Ec, Ei: Ei, Ed: Ed, Ea: Ea, n: r[0], p: r[1], NDp: r[2], NAm: r[3], kT: kT,
      log10n: Math.log10(N[0]) - (Ec - EF) / (kT * Math.LN10), log10p: Math.log10(N[1]) - EF / (kT * Math.LN10) };
  }
  var calc = { MAT: MAT, Eg: Eg, NcNv: NcNv, ni: ni, solve: solve };
  if (typeof module !== 'undefined' && module.exports) module.exports = calc;
  if (typeof Sims === 'undefined') return;

  function sci(v) {
    if (!isFinite(v) || v <= 0) return '0';
    var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
    if (m >= 9.995) { m /= 10; e += 1; }
    var sup = String(e).replace(/-/g, '⁻').replace(/[0-9]/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; });
    return m.toFixed(2) + '×10' + sup;
  }

  Sims.register('mj-semiconductor-carriers-T', {
    title: '운반자 농도와 페르미 준위의 온도 의존 — 전하 중성 조건의 수치 해',
    caption: '물질 단추와 주개 농도 N_D, 받개 농도 N_A(보상), 온도 T 를 바꿔 본다. 왼쪽은 전하 중성 조건 n + N_A⁻ = p + N_D⁺ 를 온도마다 이분법으로 푼 log n(파랑)·log p(빨강)를 1000/T 에 대해 그린 것이고 점선은 n_i(T)이다. ' +
      '저온의 얼어붙음 구간은 기울기 −Δ_d/2k_B 로, 받개가 있어 n ≪ N_A 가 되면 −Δ_d/k_B 로 가파르게 바뀐다. 가운데 평탄한 외인성 구간(n ≈ N_D − N_A)을 지나 고온에서는 n_i 를 따라간다(기울기 약 −E_g/2k_B, 0 K 로 늘인 띠틈). ' +
      '오른쪽 띠 그림의 짧은 막대는 이온화된 주개·받개의 비율만큼 칠해진다. 가정: 비축퇴 볼츠만 운반자, 주개 축퇴 인수 2·받개 4, 띠틈은 바르시니 식, N_c·N_v ∝ T^3/2(규소는 300 K 에서 2.7×10¹⁹, 1.8×10¹⁹ cm⁻³). ' +
      '준위 깊이 Δ_d: Si 45, Ge 12, GaAs 6 meV, Δ_a: Si 45, Ge 10, GaAs 26 meV(탄소). E_F 가 띠 가장자리에 3k_BT 보다 가까워지면 비축퇴 근사가 깨진다는 경고가 뜬다.',
    init: function (api) {
      var st = { m: 'Si', lND: 16, lNA: 11, lT: Math.log10(150), wide: false };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.62 : 0.56; }, label: 'log n·log p 대 1000/T 그래프와 현재 온도의 띠 그림' });
      var ctx = cv.ctx;
      var gm = api.group(), mb = {};
      ['Si', 'Ge', 'GaAs'].forEach(function (k) {
        mb[k] = api.button(MAT[k].name, function () { st.m = k; mark(); draw(); }, { parent: gm, toggle: true });
      });
      function mark() { for (var k in mb) mb[k].setAttribute('aria-pressed', k === st.m ? 'true' : 'false'); }
      var bAx = api.button('가로축: 1000/T ≤ 40', function () { st.wide = !st.wide; bAx.textContent = st.wide ? '가로축: 1000/T ≤ 100(저온까지)' : '가로축: 1000/T ≤ 40'; bAx.setAttribute('aria-pressed', st.wide ? 'true' : 'false'); draw(); }, { parent: gm, toggle: true });
      api.slider({ id: 'mj-semiconductor-carriers-T-nd', label: '주개 농도 N_D (cm⁻³, 로그)', min: 12, max: 19, step: 0.1, value: st.lND, format: function (v) { return sci(Math.pow(10, v)); }, onInput: function (v) { st.lND = v; draw(); } });
      api.slider({ id: 'mj-semiconductor-carriers-T-na', label: '받개 농도 N_A (cm⁻³, 로그; 맨 왼쪽은 0)', min: 11, max: 19, step: 0.1, value: st.lNA, format: function (v) { return v <= 11.001 ? '0 (보상 없음)' : sci(Math.pow(10, v)); }, onInput: function (v) { st.lNA = v; draw(); } });
      api.slider({ id: 'mj-semiconductor-carriers-T-t', label: '온도 T (K, 로그)', min: 1, max: 3, step: 0.005, value: st.lT, format: function (v) { return Math.pow(10, v).toFixed(Math.pow(10, v) < 100 ? 1 : 0); }, onInput: function (v) { st.lT = v; draw(); } });
      var rN = api.readout('전자 n / 양공 p (cm⁻³)'), rI = api.readout('이온화 비율 N_D⁺/N_D'), rE = api.readout('E_c − E_F / E_F − E_i (eV)'), rS = api.readout('구간');
      mark();

      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
        ctx.clearRect(0, 0, w, h);
        ctx.font = '12px ' + T.fontBody;
        var ND = Math.pow(10, st.lND), NA = st.lNA <= 11.001 ? 0 : Math.pow(10, st.lNA), Tk = Math.pow(10, st.lT);
        var G, B;
        if (narrow) { G = { x: 46, y: 22, w: w - 58, h: h * 0.56 }; B = { x: 46, y: G.y + G.h + 62, w: w - 70, h: h - G.y - G.h - 62 - 34 }; }
        else { G = { x: 52, y: 26, w: w * 0.6 - 60, h: h - 66 }; B = { x: w * 0.6 + 40, y: 26, w: w * 0.4 - 100, h: h - 66 }; }
        var xmax = st.wide ? 100 : 40, ymin = 2, ymax = 20;
        function X(v) { return G.x + v / xmax * G.w; } function Y(v) { return G.y + G.h - (v - ymin) / (ymax - ymin) * G.h; }
        // 축
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
        for (var xv = 0; xv <= xmax; xv += (st.wide ? 20 : 10)) { ctx.beginPath(); ctx.moveTo(X(xv), G.y); ctx.lineTo(X(xv), G.y + G.h); ctx.stroke(); ctx.fillText(String(xv), X(xv), G.y + G.h + 15); }
        ctx.textAlign = 'right';
        for (var yv = ymin; yv <= ymax; yv += 2) { ctx.beginPath(); ctx.moveTo(G.x, Y(yv)); ctx.lineTo(G.x + G.w, Y(yv)); ctx.stroke(); ctx.fillText('10' + String(yv).replace(/[0-9]/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; }), G.x - 4, Y(yv) + 4); }
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(G.x, G.y, G.w, G.h);
        ctx.textAlign = 'center'; ctx.fillText('1000/T (K⁻¹)', G.x + G.w / 2, G.y + G.h + 30);
        ctx.textAlign = 'left'; ctx.fillText('농도 (cm⁻³)', G.x + 4, G.y - 8);
        // 곡선
        var N = 260, xs = [], sn = [], sp = [], si = [];
        for (var i = 0; i <= N; i++) {
          var xx = 0.6 + (xmax - 0.6) * i / N, TT = 1000 / xx, r = solve(TT, ND, NA, st.m);
          xs.push(xx); sn.push(r.log10n); sp.push(r.log10p); si.push(Math.log10(ni(TT, st.m)));
        }
        function line(arr, col, wd, dash) {
          ctx.save(); ctx.beginPath(); ctx.rect(G.x, G.y, G.w, G.h); ctx.clip();
          ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash || []); ctx.beginPath();
          for (var k = 0; k < arr.length; k++) { var px = X(xs[k]), py = Y(Math.max(ymin - 5, Math.min(ymax + 5, arr[k]))); if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
          ctx.stroke(); ctx.restore();
        }
        line(si, T.figMuted, 1.5, [6, 4]); line(sp, T.figRed, 2.2); line(sn, T.figBlue, 2.6);
        // 안내선
        var M = MAT[st.m], fac = 1 / (KB * 1000 * Math.LN10);
        function guide(xa, ya, slope, label, col) {
          if (xa < 0.6 || xa > xmax) return;
          var dx = xmax * 0.09, off = -0.7;
          ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
          ctx.beginPath(); ctx.moveTo(X(xa - dx), Y(ya + off - slope * dx)); ctx.lineTo(X(xa + dx), Y(ya + off + slope * dx)); ctx.stroke();
          ctx.setLineDash([]); ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.fillText(label, X(xa + dx) + 3, Y(ya + off + slope * dx) + 4); ctx.restore();
        }
        function findX(target) { for (var k = sn.length - 1; k > 0; k--) if (sn[k] < target && sn[k - 1] >= target) return k; return -1; }
        var Neff = Math.abs(ND - NA);
        if (NA > 0 && NA < ND) {
          var k1 = findX(Math.log10(0.03 * NA)); if (k1 > 0) guide(xs[k1], sn[k1], -M.dd * fac, '−Δ_d/k', T.figViolet);
          if (NA < 0.05 * ND) { var k2 = findX(Math.log10(Math.sqrt(NA * ND))); if (k2 > 0) guide(xs[k2], sn[k2], -M.dd / 2 * fac, '−Δ_d/2k', T.figAmber); }
        } else if (NA === 0) {
          var k3 = findX(Math.log10(0.03 * ND)); if (k3 > 0) guide(xs[k3], sn[k3], -M.dd / 2 * fac, '−Δ_d/2k', T.figAmber);
        }
        for (var k4 = 0; k4 < sn.length; k4++) if (si[k4] < Math.log10(Math.max(Neff, 1)) + 1) break;
        if (k4 > 1 && k4 < sn.length) {
          var Tm = 1000 / xs[k4], dE = (Eg(Tm + 1, st.m) - Eg(Tm - 1, st.m)) / 2, Eg0p = Eg(Tm, st.m) - Tm * dE;
          guide(xs[k4 - 1], sn[k4 - 1], -Eg0p / 2 * fac, '−E_g/2k', T.figGreen);
        }
        // 현재 온도
        var R = solve(Tk, ND, NA, st.m), xc = 1000 / Tk;
        if (xc <= xmax) {
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(X(xc), G.y); ctx.lineTo(X(xc), G.y + G.h); ctx.stroke(); ctx.setLineDash([]);
          [[R.log10n, T.figBlue], [R.log10p, T.figRed]].forEach(function (q) { if (q[0] > ymin && q[0] < ymax) { ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(X(xc), Y(q[0]), 4.5, 0, 7); ctx.fill(); } });
          ctx.fillStyle = T.figInk; ctx.textAlign = xc > xmax * 0.75 ? 'right' : 'left'; ctx.fillText('T = ' + Tk.toFixed(Tk < 100 ? 1 : 0) + ' K', X(xc) + (xc > xmax * 0.75 ? -4 : 4), G.y + 14);
        } else { ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('현재 T 는 가로축 밖(→ 저온까지 보기)', G.x + G.w - 4, G.y + 14); }
        ctx.textAlign = 'left'; ctx.fillStyle = T.figBlue; ctx.fillText('n', G.x + G.w - 50, G.y + G.h - 30); ctx.fillStyle = T.figRed; ctx.fillText('p', G.x + G.w - 38, G.y + G.h - 30); ctx.fillStyle = T.figMuted; ctx.fillText('n_i', G.x + G.w - 26, G.y + G.h - 30);
        // 띠 그림
        drawBand(T, B, R, ND, NA);
        // 숫자판
        rN.set(sci(R.n) + ' / ' + sci(R.p));
        rI.set((R.NDp / ND).toFixed(4) + (NA > 0 ? ' (N_A⁻/N_A ' + (R.NAm / NA).toFixed(3) + ')' : ''));
        rE.set((R.Ec - R.EF).toFixed(3) + ' / ' + (R.EF - R.Ei >= 0 ? '+' : '−') + Math.abs(R.EF - R.Ei).toFixed(3));
        var deg = (R.Ec - R.EF < 3 * R.kT) || (R.EF < 3 * R.kT);
        var nin = ni(Tk, st.m), zone = nin > Math.max(Neff, 1) ? '진성 구간' : (Math.max(R.n, R.p) > 0.9 * Neff ? '외인성 구간' : '얼어붙음 구간');
        if (NA >= ND && nin < NA - ND) zone = (NA > ND ? 'p형(받개가 더 많음) — ' : '') + zone;
        rS.set(zone + (deg ? ' · ⚠ 비축퇴 근사 위반(E_F 가 띠 가장자리에서 3k_BT 안)' : ''));
      }

      function drawBand(T, B, R, ND, NA) {
        var top = R.Ec + 0.08, bot = -0.08;
        function Y(e) { return B.y + B.h - (e - bot) / (top - bot) * B.h; }
        var x0 = B.x, x1 = B.x + B.w;
        ctx.fillStyle = T.figSoftBlue; ctx.fillRect(x0, B.y, B.w, Y(R.Ec) - B.y);
        ctx.fillStyle = T.figSoftRed; ctx.fillRect(x0, Y(0), B.w, B.y + B.h - Y(0));
        function hl(e, col, wd, dash) { ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x0, Y(e)); ctx.lineTo(x1, Y(e)); ctx.stroke(); ctx.setLineDash([]); }
        hl(R.Ec, T.figBlue, 2); hl(0, T.figRed, 2); hl(R.Ei, T.figMuted, 1.2, [5, 4]); hl(R.EF, T.figInk, 3);
        // 불순물 막대: 이온화 비율만큼 칠함
        function bars(e, frac, col, n0) {
          var nb = 8, bw = B.w * 0.6 / nb;
          for (var i = 0; i < nb; i++) {
            var bx = x0 + B.w * 0.08 + i * bw * 1.0, filled = (i + 0.5) / nb <= frac;
            ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.strokeRect(bx + 1, Y(e) - 3, bw - 3, 6);
            if (filled) { ctx.fillStyle = col; ctx.fillRect(bx + 1, Y(e) - 3, bw - 3, 6); }
          }
        }
        bars(R.Ed, R.NDp / ND, T.figBlue);
        if (NA > 0) bars(R.Ea, R.NAm / NA, T.figRed);
        ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        var lx = x1 + 4;
        function lab(e, s, col, dy) { ctx.fillStyle = col; ctx.fillText(s, lx, Y(e) + 4 + (dy || 0)); }
        var close = function (a, b) { return Math.abs(Y(a) - Y(b)) < 13; };
        lab(R.Ec, 'E_c', T.figBlue, -6); lab(0, 'E_v', T.figRed, 8);
        lab(R.Ei, 'E_i', T.figMuted, close(R.Ei, R.EF) ? (R.Ei > R.EF ? -8 : 8) : 0);
        lab(R.EF, 'E_F', T.figInk, close(R.Ei, R.EF) ? (R.EF > R.Ei ? -8 : 8) : (close(R.EF, R.Ec) ? 12 : 0));
        ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
        ctx.fillText(MAT[st.m].name + ', T = ' + Math.pow(10, st.lT).toFixed(0) + ' K', x0 + B.w / 2, B.y - 8);
        ctx.fillStyle = T.figMuted; ctx.fillText('막대: 칠한 몫 = 이온화 비율 (주개 E_d' + (NA > 0 ? ', 받개 E_a' : '') + ')', x0 + B.w / 2, B.y + B.h + 16);
        ctx.fillText('E_g = ' + R.Ec.toFixed(3) + ' eV', x0 + B.w / 2, (Y(R.Ec) + Y(0)) / 2 + 30);
      }

      if (api.onTheme) api.onTheme(draw);
      api.onResize(draw);
      draw();
    }
  });
})();
