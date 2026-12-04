/* 분석화학 9: 운반 기체와 반 딤터 곡선 — 열린 관의 골레이 식으로 N₂·He·H₂ 의 H–u 곡선, 최적 유속, 이론단 수, 모의 크로마토그램 */
Sims.register('mj-carrier-gas-vandeemter', {
  title: '운반 기체와 반 딤터 곡선',
  caption: '운반 기체를 고르고 선속도 u를 움직여 보자. 세 곡선은 열린 관의 골레이 식 H = 2Dm/u + (1 + 6k + 11k²)r²u/[24(1 + k)²Dm] + 2k df² u/[3(1 + k)²Ds]로 계산했다. ' +
    '가벼운 기체는 이동상 확산 계수 Dm이 커서(여기서는 N₂ 0.05, He 0.15, H₂ 0.20 cm²/s에 배율을 곱함) 최적 유속이 빠르고 최솟점 오른쪽이 평평하므로, 빠르게 흘려도 이론단을 덜 잃는다. ' +
    '안지름을 줄이면 Hmin이 작아지고, 막을 두껍게 하면 정지상 항(Ds = 5×10⁻⁶ cm²/s로 가정)이 커진다. ' +
    '기체의 압축성(입구와 출구의 압력 차)은 무시했고, k는 막 두께·온도와 따로 정하는 값으로 두었다.',
  init: function (api) {
    var GAS = [
      { n: 'N₂', D: 0.05, col: 'figViolet' },
      { n: 'He', D: 0.15, col: 'figBlue' },
      { n: 'H₂', D: 0.20, col: 'figRed' }
    ];
    var Ds = 5e-6;     // cm²/s
    var st = { g: 1, id: 0.25, df: 0.25, k: 5, L: 30, u: 30, f: 1 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.62; }, label: '세 운반 기체의 반 딤터 곡선과 모의 크로마토그램' });
    var ctx = cv.ctx;
    var rOpt = api.readout('최적  '), rNow = api.readout('선택한 u  '), rCh = api.readout('크로마토그램  ');
    var gb = api.group();
    var btns = GAS.map(function (g, i) {
      return api.button(g.n, function () { st.g = i; sync(); draw(); }, { toggle: true, pressed: i === st.g, parent: gb });
    });
    function sync() { btns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === st.g)); }); }
    api.slider({ id: 'mj-carrier-gas-vandeemter-u', label: '선속도 u (cm/s)', min: 5, max: 80, step: 0.5, value: st.u,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.u = v; draw(); } });
    api.slider({ id: 'mj-carrier-gas-vandeemter-id', label: '안지름 (mm)', min: 0.10, max: 0.53, step: 0.01, value: st.id,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.id = v; draw(); } });
    api.slider({ id: 'mj-carrier-gas-vandeemter-df', label: '막 두께 (μm)', min: 0.1, max: 3, step: 0.05, value: st.df,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.df = v; draw(); } });
    api.slider({ id: 'mj-carrier-gas-vandeemter-k', label: '머무름 인자 k', min: 1, max: 20, step: 0.1, value: st.k,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.k = v; draw(); } });
    api.slider({ id: 'mj-carrier-gas-vandeemter-l', label: '칼럼 길이 (m)', min: 10, max: 60, step: 1, value: st.L,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.L = v; draw(); } });
    api.slider({ id: 'mj-carrier-gas-vandeemter-f', label: 'Dm 배율 (온도·용질)', min: 0.5, max: 2, step: 0.05, value: st.f,
      format: function (v) { return '×' + v.toFixed(2); }, onInput: function (v) { st.f = v; draw(); } });

    // 골레이 계수 (cm, s)
    function coef(gi) {
      var D = GAS[gi].D * st.f, r = st.id / 20, k = st.k, df = st.df * 1e-4;
      var B = 2 * D;
      var Cm = (1 + 6 * k + 11 * k * k) * r * r / (24 * (1 + k) * (1 + k) * D);
      var Cs = 2 * k * df * df / (3 * (1 + k) * (1 + k) * Ds);
      var C = Cm + Cs;
      return { B: B, Cm: Cm, Cs: Cs, C: C, uopt: Math.sqrt(B / C), Hmin: 2 * Math.sqrt(B * C) };
    }
    function H(c, u) { return c.B / u + c.C * u; }   // cm

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var cs = [coef(0), coef(1), coef(2)], sel = cs[st.g];
      // 그래프 영역
      var gL = narrow ? 46 : 54, gR = narrow ? w - 10 : Math.round(w * 0.6), gT = 40, gB = narrow ? Math.round(h * 0.52) : h - 44;
      var uMax = 80, Hmax = niceUp(Math.max(cs[1].Hmin * 10 * 3.2, 0.2));      // mm
      var X = function (u) { return gL + u / uMax * (gR - gL); }, Y = function (Hmm) { return gB - Hmm / Hmax * (gB - gT); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(gL, gT, gR - gL, gB - gT);
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      ctx.textAlign = 'center';
      for (var u = 0; u <= 80; u += 10) { ctx.beginPath(); ctx.moveTo(X(u), gT); ctx.lineTo(X(u), gB); ctx.stroke(); ctx.fillText(String(u), X(u), gB + 14); }
      var hs = niceStep(Hmax / 4);
      ctx.textAlign = 'right';
      for (var hv = 0; hv <= Hmax + 1e-9; hv += hs) { ctx.beginPath(); ctx.moveTo(gL, Y(hv)); ctx.lineTo(gR, Y(hv)); ctx.stroke(); ctx.fillText(hv.toFixed(hs < 0.1 ? 2 : 1), gL - 5, Y(hv) + 4); }
      ctx.strokeStyle = T.figLine; ctx.strokeRect(gL, gT, gR - gL, gB - gT);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('선속도 u (cm/s)', (gL + gR) / 2, gB + 30);
      ctx.save(); ctx.translate(13, (gT + gB) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('단 높이 H (mm)', 0, 0); ctx.restore();
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
      ctx.fillText('가벼운 기체일수록 최적 유속이 빠르고 곡선이 평평하다', gL, 18);
      ctx.save(); ctx.beginPath(); ctx.rect(gL, gT, gR - gL, gB - gT); ctx.clip();
      [0, 1, 2].forEach(function (gi) {
        if (gi === st.g) return;
        line(cs[gi], T[GAS[gi].col], 1.6);
      });
      line(sel, T[GAS[st.g].col], 3.4);
      cs.forEach(function (c, gi) {
        ctx.fillStyle = T[GAS[gi].col];
        ctx.beginPath(); ctx.arc(X(c.uopt), Y(c.Hmin * 10), gi === st.g ? 6 : 4.5, 0, 7); ctx.fill();
      });
      // 선택한 u
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(X(st.u), gT); ctx.lineTo(X(st.u), gB); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T[GAS[st.g].col]; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(X(st.u), Y(H(sel, st.u) * 10), 6, 0, 7); ctx.fill(); ctx.stroke();
      ctx.restore();
      // 범례
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      GAS.forEach(function (g, gi) {
        var lx = gR - (narrow ? 64 : 70), ly = gT + 16 + gi * 17;
        ctx.fillStyle = T.figPanel; ctx.fillRect(lx - 4, ly - 11, 66, 15);
        ctx.fillStyle = T[g.col]; ctx.fillRect(lx, ly - 6, 16, gi === st.g ? 4 : 2);
        ctx.fillStyle = T.figInk; ctx.font = (gi === st.g ? '600 ' : '') + '12px ' + T.fontBody; ctx.fillText(g.n, lx + 22, ly);
      });

      // 계산값
      var Hn = H(sel, st.u), N = st.L * 100 / Hn, tMs = st.L * 100 / st.u, tR = tMs * (1 + st.k) / 60;
      rOpt.set(GAS[st.g].n + ': u_opt ' + sel.uopt.toFixed(1) + ' cm/s, H_min ' + (sel.Hmin * 10).toFixed(3) + ' mm  (N₂ ' + cs[0].uopt.toFixed(1) + ' · He ' + cs[1].uopt.toFixed(1) + ' · H₂ ' + cs[2].uopt.toFixed(1) + ' cm/s)');
      rNow.set('H ' + (Hn * 10).toFixed(3) + ' mm, N = ' + fmtN(N) + ', 죽은 시간 ' + (tMs / 60).toFixed(2) + ' min');

      // 모의 크로마토그램: 이웃한 두 성분(α = 1.05, B의 k = 슬라이더 값)
      var alpha = 1.05, kB = st.k, kA = kB / alpha;
      var tA = tMs / 60 * (1 + kA), tB = tMs / 60 * (1 + kB);
      var sA = tA / Math.sqrt(N), sB = tB / Math.sqrt(N);
      var Rs = (tB - tA) / (2 * (sA + sB));
      rCh.set('tR ' + tA.toFixed(2) + ' / ' + tB.toFixed(2) + ' min, Rₛ = ' + Rs.toFixed(2) + ' (α = 1.05)');
      var cL, cR, sT, sB2, zT, zB;
      if (narrow) { cL = 14; cR = w - 10; sT = gB + 58; sB2 = sT + 46; zT = sB2 + 40; zB = h - 26; }
      else { cL = gR + 30; cR = w - 12; sT = gT + 18; sB2 = sT + 56; zT = sB2 + 58; zB = gB; }
      // (1) 시간 막대: 0 ~ u = 5 cm/s 일 때의 tR
      var tFull = st.L * 100 / 5 / 60 * (1 + kB) * 1.05;
      var TX = function (t) { return cL + t / tFull * (cR - cL); };
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('분석 시간 (0 ~ ' + tFull.toFixed(0) + ' min, 같은 눈금)', cL, sT - 8);
      ctx.fillStyle = T.figPanel; ctx.fillRect(cL, sT, cR - cL, sB2 - sT);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(cL, sT, cR - cL, sB2 - sT);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.beginPath();
      var hA = 1 / sA, hB = 1 / sB, hm = Math.max(hA, hB);
      for (var i = 0; i <= 600; i++) {
        var t = tFull * i / 600;
        var v = (Math.exp(-(t - tA) * (t - tA) / (2 * sA * sA)) / sA + Math.exp(-(t - tB) * (t - tB) / (2 * sB * sB)) / sB) / hm;
        // 막대 위에서는 봉우리가 아주 좁으므로 위치만 보이게 최소 너비를 준다
        var vv = Math.max(v, Math.exp(-Math.pow((t - tA) / (tFull / 300), 2)) * hA / hm, Math.exp(-Math.pow((t - tB) / (tFull / 300), 2)) * hB / hm);
        var yy = sB2 - 3 - Math.min(vv, 1) * (sB2 - sT - 8);
        if (i) ctx.lineTo(TX(t), yy); else ctx.moveTo(TX(t), yy);
      }
      ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
      [0, 0.25, 0.5, 0.75, 1].forEach(function (f) { ctx.fillText((tFull * f).toFixed(0), TX(tFull * f), sB2 + 13); });
      // (2) 확대: 두 봉우리 사이 간격의 몇 배 창
      var dT = tB - tA, lo = tA - 1.6 * dT, hi = tB + 1.6 * dT;
      var ZX = function (t) { return cL + (t - lo) / (hi - lo) * (cR - cL); };
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('두 봉우리 확대 (' + lo.toFixed(2) + ' ~ ' + hi.toFixed(2) + ' min)', cL, zT - 8);
      ctx.fillStyle = T.figPanel; ctx.fillRect(cL, zT, cR - cL, zB - zT);
      ctx.strokeStyle = T.figLine; ctx.strokeRect(cL, zT, cR - cL, zB - zT);
      // 세로 눈금은 고정: N = 3×10⁵ 일 때의 높이를 위쪽 끝으로
      var href = Math.sqrt(3e5) / tA;
      ctx.save(); ctx.beginPath(); ctx.rect(cL, zT, cR - cL, zB - zT); ctx.clip();
      ctx.strokeStyle = T[GAS[st.g].col]; ctx.lineWidth = 2.4; ctx.beginPath();
      for (i = 0; i <= 400; i++) {
        t = lo + (hi - lo) * i / 400;
        v = Math.exp(-(t - tA) * (t - tA) / (2 * sA * sA)) / sA + Math.exp(-(t - tB) * (t - tB) / (2 * sB * sB)) / sB;
        yy = zB - 3 - v / href * (zB - zT - 10);
        if (i) ctx.lineTo(ZX(t), yy); else ctx.moveTo(ZX(t), yy);
      }
      ctx.stroke(); ctx.restore();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('Rₛ = ' + Rs.toFixed(2), cR - 6, zT + 15);

      function line(c, col, lw) {
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
        for (var j = 0; j <= 400; j++) { var uu = 1 + 79 * j / 400, yy2 = Y(H(c, uu) * 10); if (j) ctx.lineTo(X(uu), yy2); else ctx.moveTo(X(uu), yy2); }
        ctx.stroke();
      }
    }
    function fmtN(N) { return N >= 1e5 ? (N / 1e5).toFixed(2) + '×10⁵' : (N / 1e4).toFixed(2) + '×10⁴'; }
    function niceStep(x) { var p = Math.pow(10, Math.floor(Math.log10(x))), m = x / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
    function niceUp(x) { var s = niceStep(x / 4); return Math.ceil(x / s) * s; }
    api.onResize(draw);
    draw();
  },
});
