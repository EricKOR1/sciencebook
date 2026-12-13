/* 핵·입자물리학 4 ⑩~⑪: 가모프 봉우리, 반응률의 온도 지수, D–T 로슨 도표 */
Sims.register('mj-gamow-fusion-rate', {
  title: '가모프 봉우리와 융합 반응률 — 온도 지수와 로슨 도표',
  caption: '반응을 고르고 온도를 바꾸어 보자. 위 그래프는 맥스웰 꼬리 exp(−E/k_BT)(파랑 점선), 터널링 확률 exp(−√(E_G/E))(초록 쇄선)와 그 곱인 가모프 봉우리(빨강, 최댓값이 보이도록 키운 배율을 적음)이며, E₀ = (b k_BT/2)^(2/3), Δ = (4/√3)√(E₀k_BT), b = √E_G 를 숫자로 보인다. 가운데는 ⟨σv⟩ ∝ T^(−2/3) e^(−τ)(S 인자 일정)의 로그–로그 곡선과 현재 온도에서의 기울기 ν = (τ − 2)/3 이다. D–T 를 고르면 아래에 로슨 도표가 나타난다: 점화 곡선은 보슈–헤일 맞춤식 ⟨σv⟩ 과 E_α = 3.5 MeV, C_B = 5.35×10⁻³⁷ W·m³·keV^(−1/2) 로 계산하고, 밀도 n 과 가둠 시간 τ_E 로 찍은 점이 곡선 위에 있으면 점화이다. α + ⁸Be 는 비공명 가모프 그림만 보이며, 실제 삼중 알파는 호일 공명을 거친다(공명 경로의 ν = E_r/k_BT − 3, E_r = 379 keV 를 함께 적는다). E_G 는 원자 질량으로 구한 환산 질량을 쓴다.',
  init: function (api) {
    var U = 931494.1, AL = 1.440 / 197.327;
    var M = { H: 1.007825, D: 2.014102, T: 3.016049, He3: 3.016029, He4: 4.002603, C12: 12.0, N14: 14.003074, Be8: 8.005305 };
    var R = [
      { n: 'p–p', a: 'H', b: 'H', z: 1 },
      { n: 'D–D', a: 'D', b: 'D', z: 1 },
      { n: 'D–T', a: 'D', b: 'T', z: 1 },
      { n: 'D–³He', a: 'D', b: 'He3', z: 2 },
      { n: 'p + ¹²C', a: 'H', b: 'C12', z: 6 },
      { n: 'p + ¹⁴N', a: 'H', b: 'N14', z: 7 },
      { n: 'α + ⁸Be (3α)', a: 'He4', b: 'Be8', z: 8 },
    ];
    R.forEach(function (r) {
      var mu = M[r.a] * M[r.b] / (M[r.a] + M[r.b]) * U;
      r.EG = 2 * mu * Math.pow(Math.PI * AL * r.z, 2);
    });
    var KB = 8.617333e-8; // keV/K
    var st = { r: 2, T: 1.16e8, n: 1e20, tau: 1.0 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.78; }, label: '가모프 봉우리, 반응률의 온도 의존, 로슨 도표' });
    var ctx = cv.ctx;
    var rE0 = api.readout('E₀ '), rD = api.readout('Δ '), rNu = api.readout('ν '), rKT = api.readout('k_BT '), rIg = api.readout('로슨 ');
    var g1 = api.group(), rb = [];
    R.forEach(function (r, i) { rb.push(api.button(r.n, function () { st.r = i; sync(); }, { toggle: true, pressed: i === st.r, parent: g1 })); });
    var sT = api.slider({ id: 'mj-gamow-fusion-rate-T', label: '온도 T', min: 6, max: 9, step: 0.005, value: Math.log10(st.T),
      format: function () { return sci(st.T) + ' K'; }, onInput: function (v) { st.T = Math.pow(10, v); draw(); } });
    var sN = api.slider({ id: 'mj-gamow-fusion-rate-n', label: '이온 밀도 n (D–T)', min: 18, max: 22, step: 0.01, value: 20,
      format: function () { return sci(st.n) + ' m⁻³'; }, onInput: function (v) { st.n = Math.pow(10, v); draw(); } });
    var sTau = api.slider({ id: 'mj-gamow-fusion-rate-tau', label: '가둠 시간 τ_E (D–T)', min: -3, max: 2, step: 0.01, value: 0,
      format: function () { return (st.tau < 0.1 ? st.tau.toPrecision(2) : st.tau.toFixed(st.tau < 10 ? 2 : 1)) + ' s'; }, onInput: function (v) { st.tau = Math.pow(10, v); draw(); } });
    var g2 = api.group();
    function preset(T, r) { return function () { if (r !== undefined) st.r = r; sT.set(Math.log10(T)); st.T = T; sync(); }; }
    api.button('태양 중심 1.57×10⁷ K', preset(1.57e7), { parent: g2 });
    api.button('k_BT = 10 keV', preset(10 / KB), { parent: g2 });
    api.button('10⁸ K', preset(1e8), { parent: g2 });
    function sync() { rb.forEach(function (b, i) { b.setAttribute('aria-pressed', i === st.r ? 'true' : 'false'); }); draw(); }

    // 보슈–헤일 D–T (keV → m³/s)
    function bhDT(T) {
      var C = [1.17302e-9, 1.51361e-2, 7.51886e-2, 4.60643e-3, 1.35000e-2, -1.06750e-4, 1.36600e-5];
      var th = T / (1 - T * (C[1] + T * (C[3] + T * C[5])) / (1 + T * (C[2] + T * (C[4] + T * C[6]))));
      var xi = Math.pow(34.3827 * 34.3827 / (4 * th), 1 / 3);
      return C[0] * th * Math.sqrt(xi / (1124656 * T * T * T)) * Math.exp(-3 * xi) * 1e-6;
    }
    var KEV = 1.602176634e-16, CB = 5.35e-37, EA = 3500;
    function ntIgn(T) { var den = bhDT(T) * EA * KEV - 4 * CB * Math.sqrt(T); return den > 0 ? 12 * T * KEV / den : Infinity; }
    function ntNoRad(T) { return 12 * T / (bhDT(T) * EA); }
    function gam(EG, kT) { var b = Math.sqrt(EG), E0 = Math.pow(b * kT / 2, 2 / 3); var tau = 3 * E0 / kT; return { b: b, E0: E0, D: 4 / Math.sqrt(3) * Math.sqrt(E0 * kT), tau: tau, nu: (tau - 2) / 3 }; }

    api._test = { R: R, gam: gam, KB: KB, ntIgn: ntIgn };
    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      ctx.clearRect(0, 0, W, H);
      var r = R[st.r], kT = KB * st.T, g = gam(r.EG, kT), isDT = st.r === 2;
      rE0.set(fmtE(g.E0)); rD.set(fmtE(g.D)); rKT.set(fmtE(kT));
      rNu.set(g.nu.toFixed(1) + (st.r === 6 ? ' (공명 경로 ' + (379 / kT - 3).toFixed(0) + ')' : ''));
      var A, B, C;
      if (narrow) { A = { x: 0, y: 0, w: W, h: H * 0.36 }; B = { x: 0, y: H * 0.37, w: W, h: H * 0.31 }; C = { x: 0, y: H * 0.69, w: W, h: H * 0.31 }; }
      else { A = { x: 0, y: 0, w: W, h: H * 0.5 }; B = { x: 0, y: H * 0.52, w: W * 0.5, h: H * 0.48 }; C = { x: W * 0.5, y: H * 0.52, w: W * 0.5, h: H * 0.48 }; }
      // ── 위: 가모프 봉우리
      var Emax = Math.max(g.E0 + 2.6 * g.D, 4 * kT);
      var P = panel(A, r.n + ' — 질량 중심 에너지 E (keV)', 0, Emax, 0, 1.08, false, false);
      var N = 400, pk = 0, i, E;
      for (i = 1; i <= N; i++) { E = Emax * i / N; pk = Math.max(pk, Math.exp(-E / kT - Math.sqrt(r.EG / E))); }
      var sc = 1 / pk;
      curve(P, function (E) { return Math.exp(-E / kT); }, Emax, T.figBlue, [3, 4], 1.8);
      curve(P, function (E) { return Math.exp(-Math.sqrt(r.EG / E)); }, Emax, T.figGreen, [9, 4, 2, 4], 1.8);
      curve(P, function (E) { return sc * Math.exp(-E / kT - Math.sqrt(r.EG / E)); }, Emax, T.figRed, null, 2.8);
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([4, 4]); ctx.lineWidth = 1;
      vline(P, g.E0); ctx.setLineDash([]);
      var yE = P.Y(1 / Math.E * (pk * sc) * Math.exp(0)), xa = P.X(g.E0 - g.D / 2), xb = P.X(g.E0 + g.D / 2);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(xa, yE); ctx.lineTo(xb, yE); ctx.stroke();
      arrowHead(xa, yE, -1, T.figInk); arrowHead(xb, yE, 1, T.figInk);
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      var e0t = 'E₀ = ' + fmtE(g.E0), e0w = ctx.measureText(e0t).width, e0x = Math.min(P.X(g.E0) + 4, P.r - e0w - 2), e0y = P.t + 76;
      ctx.fillStyle = T.figPaper; ctx.fillRect(e0x - 2, e0y - 12, e0w + 4, 16); ctx.fillStyle = T.figInk;
      ctx.fillText(e0t, e0x, e0y);
      ctx.fillText('Δ', xb + 4, yE + 4);
      ctx.textAlign = 'right';
      ctx.fillStyle = T.figRed; ctx.fillText('곱 × ' + sci(sc) + ' (가모프 봉우리)', P.r - 4, P.t + 12);
      ctx.fillStyle = T.figBlue; ctx.fillText('맥스웰 꼬리', P.r - 4, P.t + 27);
      ctx.fillStyle = T.figGreen; ctx.fillText('터널링', P.r - 4, P.t + 42);
      ctx.fillStyle = T.figMuted; ctx.fillText('E_G = ' + (r.EG < 1e4 ? r.EG.toFixed(0) : sci(r.EG)) + ' keV', P.r - 4, P.t + 57);
      // ── 가운데: 반응률의 온도 의존(로그–로그, 상대)
      var lt0 = 6, lt1 = 9;
      function lrate(lT) { var gg = gam(r.EG, KB * Math.pow(10, lT)); return (-2 / 3 * lT * Math.LN10 - gg.tau) / Math.LN10; }
      var ymax = lrate(lt1), ycur = lrate(Math.log10(st.T)), ylo = Math.max(lrate(lt0), ymax - 30);
      var Q = panel(B, '⟨σv⟩ ∝ T^(−2/3) e^(−τ) (상대, 로그)', lt0, lt1, ylo, ymax + 1, true, true);
      ctx.save(); ctx.beginPath(); ctx.rect(Q.l, Q.t, Q.r - Q.l, Q.b - Q.t); ctx.clip();
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.2; ctx.beginPath();
      for (i = 0; i <= 200; i++) { var lT = lt0 + (lt1 - lt0) * i / 200; var y = lrate(lT); if (i === 0) ctx.moveTo(Q.X(lT), Q.Y(y)); else ctx.lineTo(Q.X(lT), Q.Y(y)); }
      ctx.stroke();
      var lc = Math.log10(st.T), dl = 0.35;
      ctx.strokeStyle = T.figInk; ctx.setLineDash([5, 3]); ctx.lineWidth = 1.2; ctx.beginPath();
      ctx.moveTo(Q.X(lc - dl), Q.Y(ycur - g.nu * dl)); ctx.lineTo(Q.X(lc + dl), Q.Y(ycur + g.nu * dl)); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      if (ycur >= ylo) { dot(Q.X(lc), Q.Y(ycur), T.figAmber, T.figInk); }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('기울기 ν = (τ − 2)/3 = ' + g.nu.toFixed(1), Q.r - 6, Q.b - 10);
      // ── 오른쪽(아래): 로슨 도표
      if (isDT) {
        var Lw = panel(C, 'D–T 로슨 도표: nτ_E (m⁻³·s)', 0, 2, 18, 22, true, true, 'keV');
        ctx.save(); ctx.beginPath(); ctx.rect(Lw.l, Lw.t, Lw.r - Lw.l, Lw.b - Lw.t); ctx.clip();
        [[ntNoRad, T.figMuted, [6, 4]], [ntIgn, T.figRed, null]].forEach(function (c) {
          ctx.strokeStyle = c[1]; ctx.lineWidth = 2; ctx.setLineDash(c[2] || []); ctx.beginPath(); var on = false;
          for (var j = 0; j <= 300; j++) { var lk = 2 * j / 300, v = c[0](Math.pow(10, lk)); if (!isFinite(v) || v > 1e23) { on = false; continue; }
            var X = Lw.X(lk), Y = Lw.Y(Math.log10(v)); if (!on) { ctx.moveTo(X, Y); on = true; } else ctx.lineTo(X, Y); }
          ctx.stroke(); ctx.setLineDash([]);
        });
        ctx.restore();
        var nt = st.n * st.tau, ign = ntIgn(kT), ok = kT >= 1 && kT <= 100;
        ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillStyle = T.figGreen; ctx.fillText('점화', Lw.X(1.4), Lw.Y(21.5));
        ctx.fillStyle = T.figMuted; ctx.fillText('점화 못 함', Lw.X(1.4), Lw.Y(19.0));
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillStyle = T.figRed; ctx.fillText('— 제동 복사 포함', Lw.l + 4, Lw.b - 36);
        ctx.fillStyle = T.figMuted; ctx.fillText('- - 복사 무시', Lw.l + 4, Lw.b - 22);
        if (ok) {
          var ly = Math.min(Math.max(Math.log10(nt), 18), 22);
          dot(Lw.X(Math.log10(kT)), Lw.Y(ly), nt >= ign ? T.figGreen : T.figAmber, T.figInk);
        }
        rIg.set(!ok ? 'k_BT 가 1~100 keV 밖' : (nt >= ign ? '점화 (nτ_E = ' + sci(nt) + ' ≥ ' + sci(ign) + ')' : (isFinite(ign) ? '점화 못 함 (필요 ' + sci(ign) + ' m⁻³·s)' : '복사 손실이 가열보다 큼(약 4.3 keV 아래)')));
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText('삼중곱 nTτ_E = ' + sci(nt * kT) + ' keV·s/m³', Lw.r - 4, Lw.b - 6);
      } else {
        rIg.set('D–T 를 고르면 표시');
        ctx.fillStyle = T.figMuted; ctx.font = '13px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('로슨 도표는 D–T 를 고르면 나타난다', C.x + C.w / 2, C.y + C.h / 2);
        if (st.r === 6) ctx.fillText('(3α: 실제 반응은 호일 공명 E_r = 379 keV 를 거친다)', C.x + C.w / 2, C.y + C.h / 2 + 20);
      }

      function curve(P, f, Em, col, dash, w) {
        ctx.save(); ctx.beginPath(); ctx.rect(P.l, P.t - 2, P.r - P.l, P.b - P.t + 4); ctx.clip();
        ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.beginPath();
        for (var k = 1; k <= 400; k++) { var e = Em * k / 400, v = f(e); if (k === 1) ctx.moveTo(P.X(e), P.Y(v)); else ctx.lineTo(P.X(e), P.Y(v)); }
        ctx.stroke(); ctx.setLineDash([]); ctx.restore();
      }
      function vline(P, x) { ctx.beginPath(); ctx.moveTo(P.X(x), P.b); ctx.lineTo(P.X(x), P.t); ctx.stroke(); }
      function arrowHead(x, y, s, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - s * 7, y - 3.5); ctx.lineTo(x - s * 7, y + 3.5); ctx.fill(); }
      function dot(x, y, f, s) { ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = s; ctx.lineWidth = 1.4; ctx.stroke(); }
      function panel(b, title, x0, x1, ya, yb, logx, logy, xunit) {
        var l = b.x + 48, rr = b.x + b.w - 12, t = b.y + 24, bt = b.y + b.h - 30;
        var o = { l: l, r: rr, t: t, b: bt, X: function (v) { return l + (v - x0) / (x1 - x0) * (rr - l); }, Y: function (v) { return bt - (v - ya) / (yb - ya) * (bt - t); } };
        ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, b.x + 6, b.y + 13);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(l, t); ctx.lineTo(l, bt); ctx.lineTo(rr, bt); ctx.stroke();
        ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
        var yt = [], v;
        if (logy) { var stp = (yb - ya) > 16 ? 5 : ((yb - ya) > 6 ? 2 : 1); for (v = Math.ceil(ya / stp) * stp; v <= yb; v += stp) yt.push(v); }
        else yt = [0, 0.5, 1];
        yt.forEach(function (v) {
          ctx.textAlign = 'right'; ctx.fillText(logy ? '10' + sup(v) : String(v), l - 4, o.Y(v) + 4);
          ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(l, o.Y(v)); ctx.lineTo(rr, o.Y(v)); ctx.stroke();
        });
        ctx.textAlign = 'center';
        var xt = [];
        if (logx) { for (v = Math.ceil(x0); v <= x1; v++) xt.push(v); }
        else { var tk = nice(x1 / 4); for (v = 0; v <= x1 + 1e-9; v += tk) xt.push(v); }
        xt.forEach(function (u) { ctx.fillText(logx ? (xunit ? String(Math.pow(10, u)) : '10' + sup(u)) : num(u), o.X(u), bt + 14); });
        if (xunit) { ctx.font = '11px ' + T.fontBody; ctx.fillText('k_BT (keV)', (l + rr) / 2, bt + 26); }
        else if (logx) { ctx.font = '11px ' + T.fontBody; ctx.fillText('T (K)', (l + rr) / 2, bt + 26); }
        return o;
      }
    }
    function nice(x) { var p = Math.pow(10, Math.floor(Math.log10(x))), n = x / p; return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * p; }
    function num(v) { return v >= 100 ? v.toFixed(0) : (+v.toPrecision(3)).toString(); }
    function fmtE(e) { return e >= 100 ? e.toFixed(0) + ' keV' : e >= 10 ? e.toFixed(1) + ' keV' : e >= 1 ? e.toFixed(2) + ' keV' : (e * 1000).toFixed(0) + ' eV'; }
    function sci(x) { var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); if (m >= 9.995) { m = 1; e++; } return m.toFixed(2) + '×10' + sup(e); }
    function sup(v) { var m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(v).split('').map(function (c) { return m[c] || c; }).join(''); }
    api.onResize(draw);
    draw();
  },
});
