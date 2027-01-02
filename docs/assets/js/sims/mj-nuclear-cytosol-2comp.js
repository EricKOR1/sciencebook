/* 세포생물학 3: 핵–사이토졸 2구획 수송 모형 — d[N]/dt = (kin + kp)[C] − (kex + kp)[N], 총량 보존 Vn[N] + Vc[C] = 일정. 핵 광표백 뒤 회복 곡선에 지수 함수를 맞춰 시간 상수를 읽는다 */
Sims.register('mj-nuclear-cytosol-2comp', {
  title: '핵–사이토졸 2구획 수송과 핵 광표백',
  caption: '농도 기준 식 d[N]/dt = (k_in + k_p)[C] − (k_ex + k_p)[N] 을 풀고, 사이토졸 농도는 총량 보존 V_n[N] + V_c[C] = 일정으로 계산한다. ' +
    '수동 확산 속도 상수는 화물 크기에 따라 k_p = 1.8 e^(−M/4.9 kDa) s⁻¹ 로 지수적으로 작아진다고 둔 모식 값이다(20 kDa ≈ 0.03, 40 kDa ≈ 0.0005 s⁻¹). ' +
    'Ran–GTP 기울기는 능동 수송 항(k_in, k_ex)에 곱해지며, 0 이면 능동 수송이 꺼지고 k_p 만 남아 농도비가 1 로 간다. ' +
    '기본값은 예제 4(27 kDa, 부피비 0 = 사이토졸이 매우 큼)에 맞춘 값이라 정상 상태 비가 약 8, 광표백 회복 시간 상수가 약 40 s 이다. ' +
    '‘핵 광표백’은 핵 안의 형광 분자를 모두 없앤 뒤(사이토졸 형광은 그대로) 핵 형광 회복 곡선에 N(t) = N∞(1 − e^(−t/τ)) 를 최소 제곱으로 맞춘다. 시간은 실제보다 15배 빠르게 흐른다.',
  init: function (api) {
    var NAME = 'mj-nuclear-cytosol-2comp';
    var SPEED = 15, WIN = 400, DT = 0.25;
    function kpOf(M) { return 1.8 * Math.exp(-M / 4.9); }
    var st = { M: 27, kin: 0.1926, kex: 0.0177, G: 1, r: 0 };   // k_in + k_p = 0.200, k_ex + k_p = 0.0250 s⁻¹ (예제 4: 비 8.0, τ 40 s)
    var S = { t: 0, N: 0, C: 1, Ctot: 1, hist: [], tb: null, fit: null };

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.46; }, label: '왼쪽: 세포 모식(핵과 사이토졸의 형광 진하기, 들어가고 나오는 흐름). 오른쪽: 핵·사이토졸 농도의 시간 변화와 맞춘 회복 곡선' });
    var ctx = cv.ctx;
    var gb = api.group();
    var bPlay = api.button('일시 정지', function () { if (L.wanted) { L.pause(); bPlay.textContent = '재생'; } else { L.play(); bPlay.textContent = '일시 정지'; } }, { parent: gb });
    api.button('핵 광표백', function () { bleach(); }, { primary: true, parent: gb });
    api.button('처음부터(핵 0 에서 시작)', function () { reset(); }, { parent: gb });
    if (api.reduced) bPlay.textContent = '재생';
    var f2 = function (v) { return v.toFixed(4) + ' s⁻¹'; };
    api.slider({ id: NAME + '-m', label: '화물 크기', min: 5, max: 80, step: 1, value: st.M, format: function (v) { return v.toFixed(0) + ' kDa (k_p = ' + fmtK(kpOf(v)) + ' s⁻¹)'; }, onInput: function (v) { st.M = v; changed(); } });
    api.slider({ id: NAME + '-kin', label: 'NLS 세기 k_in', min: 0, max: 0.5, step: 0.0001, value: st.kin, format: f2, onInput: function (v) { st.kin = v; changed(); } });
    api.slider({ id: NAME + '-kex', label: 'NES 세기 k_ex', min: 0, max: 0.2, step: 0.0001, value: st.kex, format: f2, onInput: function (v) { st.kex = v; changed(); } });
    api.slider({ id: NAME + '-g', label: 'Ran–GTP 기울기', min: 0, max: 1, step: 0.05, value: st.G, format: function (v) { return v === 0 ? '0 (능동 수송 꺼짐)' : v.toFixed(2) + ' 배'; }, onInput: function (v) { st.G = v; changed(); } });
    api.slider({ id: NAME + '-r', label: '부피비 V_n/V_c', min: 0, max: 0.5, step: 0.01, value: st.r, format: function (v) { return v === 0 ? '0 (사이토졸이 매우 큼)' : v.toFixed(2); }, onInput: function (v) { st.r = v; S.Ctot = S.C + v * S.N; changed(); } });
    var rRatio = api.readout('지금 [N]/[C]  '), rSS = api.readout('정상 상태 비 (이론)  '), rTau = api.readout('시간 상수 τ: 이론  '), rFit = api.readout('광표백 회복에 맞춘 τ  '), rG = api.readout('비를 유지하는 최소 ΔG (37 °C)  ');

    function fmtK(k) { return k >= 0.01 ? k.toFixed(3) : (k >= 0.0001 ? k.toFixed(4) : k.toExponential(1).replace('-', '−')); }
    function rates() {
      var kp = kpOf(st.M);
      return { kp: kp, a: st.G * st.kin + kp, b: st.G * st.kex + kp };
    }
    // 해석해로 한 걸음: Ctot = C + rN 보존
    function stepTo(h) {
      var R = rates(), lam = R.b + R.a * st.r;
      var Nss = lam > 0 ? R.a * S.Ctot / lam : S.N;
      S.N = Nss + (S.N - Nss) * Math.exp(-lam * h);
      S.C = S.Ctot - st.r * S.N;
      S.t += h;
      S.hist.push([S.t, S.N, S.C]);
      while (S.hist.length && S.hist[0][0] < S.t - WIN) S.hist.shift();
    }
    function advance(simSec) { var n = Math.ceil(simSec / DT); for (var i = 0; i < n; i++) stepTo(simSec / n); fitNow(); }
    function fitNow() {
      if (S.tb == null) { S.fit = null; return; }
      var pts = S.hist.filter(function (p) { return p[0] >= S.tb; });
      if (pts.length < 8) { S.fit = null; return; }
      var best = null;
      for (var k = 0; k <= 160; k++) {
        var tau = Math.pow(10, k / 40);   // 1 ~ 10^4 s
        var sg = 0, sng = 0;
        pts.forEach(function (p) { var g = 1 - Math.exp(-(p[0] - S.tb) / tau); sg += g * g; sng += p[1] * g; });
        if (sg <= 0) continue;
        var A = sng / sg, sse = 0;
        pts.forEach(function (p) { var e = p[1] - A * (1 - Math.exp(-(p[0] - S.tb) / tau)); sse += e * e; });
        if (!best || sse < best.sse) best = { tau: tau, A: A, sse: sse };
      }
      if (best) {   // 근처에서 다듬기
        var lo = best.tau / 1.06, hi = best.tau * 1.06;
        for (var j = 0; j <= 40; j++) {
          var tau2 = lo * Math.pow(hi / lo, j / 40), sg2 = 0, sng2 = 0;
          pts.forEach(function (p) { var g = 1 - Math.exp(-(p[0] - S.tb) / tau2); sg2 += g * g; sng2 += p[1] * g; });
          var A2 = sng2 / sg2, sse2 = 0;
          pts.forEach(function (p) { var e = p[1] - A2 * (1 - Math.exp(-(p[0] - S.tb) / tau2)); sse2 += e * e; });
          if (sse2 < best.sse) best = { tau: tau2, A: A2, sse: sse2 };
        }
      }
      S.fit = best ? { tau: best.tau, A: best.A, span: pts[pts.length - 1][0] - S.tb } : null;
    }
    function reset() { S.t = 0; S.N = 0; S.C = 1; S.Ctot = 1; S.hist = [[0, 0, 1]]; S.tb = null; S.fit = null; afterAction(); }
    function bleach() { S.N = 0; S.Ctot = S.C; S.tb = S.t; S.hist.push([S.t, 0, S.C]); S.fit = null; afterAction(); }
    function changed() { if (S.tb != null) { S.tb = null; S.fit = null; } afterAction(); }
    function afterAction() { if (api.reduced && !L.wanted) advance(WIN * 0.75); draw(); }

    var acc = 0;
    var L = api.loop(function (dt) { acc += dt * SPEED; if (acc >= DT) { advance(acc); acc = 0; } draw(); });

    function niceMax(v) { var e = Math.pow(10, Math.floor(Math.log10(v))), m = v / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * e; }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var R = rates();
      var ymax = 1;
      S.hist.forEach(function (p) { ymax = Math.max(ymax, p[1], p[2]); });
      ymax = niceMax(ymax * 1.05);
      // ── 세포 모식
      var cx, cy, rx, ry, rn;
      if (narrow) { cx = w / 2; cy = h * 0.2; rx = Math.min(w * 0.42, 190); ry = h * 0.17; }
      else { cx = w * 0.18; cy = h * 0.52; rx = w * 0.16; ry = h * 0.4; }
      rn = Math.min(rx, ry) * 0.5;
      var nx = cx, ny = cy;
      ctx.save();
      ctx.fillStyle = T.figPanel || T.figPaper; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 2 * Math.PI); ctx.fill();
      ctx.globalAlpha = Math.min(1, 0.06 + 0.94 * S.C / ymax); ctx.fillStyle = T.figGreen; ctx.fill();
      ctx.globalAlpha = 1; ctx.strokeStyle = T.figMuted; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = T.figPanel || T.figPaper; ctx.beginPath(); ctx.arc(nx, ny, rn, 0, 2 * Math.PI); ctx.fill();
      ctx.globalAlpha = Math.min(1, 0.06 + 0.94 * S.N / ymax); ctx.fillStyle = T.figGreen; ctx.fill();
      ctx.globalAlpha = 1; ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.restore();
      // 흐름 화살표(굵기 ∝ 흐름)
      var Jin = R.a * S.C, Jout = R.b * S.N, Jm = Math.max(Jin, Jout, 1e-9);
      function arr(x1, y1, x2, y2, col, J) {
        var lw = 1 + 5 * J / Jm, a = Math.atan2(y2 - y1, x2 - x1);
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - 8 * Math.cos(a), y2 - 8 * Math.sin(a)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 12 * Math.cos(a) - 6 * Math.sin(a), y2 - 12 * Math.sin(a) + 6 * Math.cos(a));
        ctx.lineTo(x2 - 12 * Math.cos(a) + 6 * Math.sin(a), y2 - 12 * Math.sin(a) - 6 * Math.cos(a)); ctx.fill();
      }
      var off = rn + 6, len = Math.min(rx, ry) * 0.38;
      arr(nx - off - len, ny - 10, nx - off, ny - 10, T.figBlue, Jin);
      arr(nx + off, ny + 10, nx + off + len, ny + 10, T.figRed, Jout);
      ctx.font = '600 12px ' + T.fontBody; ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
      ctx.fillStyle = T.figInk;
      ctx.fillText('핵', nx, ny - 9);
      ctx.font = '12px ' + T.fontMono; ctx.fillText('[N] ' + S.N.toFixed(2), nx, ny + 9);
      ctx.font = '600 12px ' + T.fontBody;
      ctx.fillText('사이토졸 [C] ' + S.C.toFixed(2), cx, cy + ry - 18);
      ctx.fillStyle = T.figBlue; ctx.fillText('들어감', nx - off - len / 2, ny - 26);
      ctx.fillStyle = T.figRed; ctx.fillText('나감', nx + off + len / 2, ny + 27);
      // ── 시간 그래프
      var gL, gR, gT, gB;
      if (narrow) { gL = 46; gR = w - 12; gT = h * 0.43; gB = h - 34; }
      else { gL = w * 0.38 + 30; gR = w - 14; gT = 22; gB = h - 34; }
      var t1 = Math.max(S.t, WIN), t0 = t1 - WIN;
      var X = function (t) { return gL + (t - t0) / WIN * (gR - gL); };
      var Y = function (v) { return gB - v / ymax * (gB - gT); };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.textAlign = 'right';
      for (var k = 0; k <= 4; k++) { var v = ymax * k / 4; ctx.beginPath(); ctx.moveTo(gL, Y(v)); ctx.lineTo(gR, Y(v)); ctx.stroke(); ctx.fillText(Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(v < 1 ? 2 : 1), gL - 5, Y(v)); }
      ctx.textAlign = 'center';
      var tstep = 100;
      for (var tt = Math.ceil(t0 / tstep) * tstep; tt <= t1; tt += tstep) { ctx.beginPath(); ctx.moveTo(X(tt), gT); ctx.lineTo(X(tt), gB); ctx.stroke(); ctx.fillText(tt.toFixed(0), X(tt), gB + 12); }
      ctx.fillStyle = T.figInk; ctx.fillText('시간 (s)', (gL + gR) / 2, gB + 26);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(gL, gT, gR - gL, gB - gT);
      function line(idx, col, wd) {
        ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.beginPath();
        S.hist.forEach(function (p, i) { var x = X(p[0]), y = Y(p[idx]); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        ctx.stroke();
      }
      line(2, T.figMuted, 2);
      line(1, T.figBlue, 2.4);
      if (S.tb != null) {
        ctx.strokeStyle = T.figRed; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(X(S.tb), gT); ctx.lineTo(X(S.tb), gB); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figRed; ctx.textAlign = 'left'; ctx.font = '600 11px ' + T.fontBody;
        if (X(S.tb) > gL) ctx.fillText('광표백', Math.min(X(S.tb) + 4, gR - 40), gT + 34);   // 범례 줄(gT + 14) 아래
      }
      if (S.fit) {
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath();
        var first = true;
        for (var q = Math.max(S.tb, t0); q <= S.t; q += WIN / 200) {
          var y = Y(S.fit.A * (1 - Math.exp(-(q - S.tb) / S.fit.tau)));
          if (first) { ctx.moveTo(X(q), y); first = false; } else ctx.lineTo(X(q), y);
        }
        ctx.stroke(); ctx.setLineDash([]);
      }
      // 범례
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      var lx = gL + 8, ly = gT + 14;
      [[T.figBlue, '핵 [N]', []], [T.figMuted, '사이토졸 [C]', []], [T.figAmber, '맞춘 지수 곡선', [6, 4]]].forEach(function (it) {
        ctx.strokeStyle = it[0]; ctx.lineWidth = 2.4; ctx.setLineDash(it[2]);
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 18, ly); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figInk; ctx.fillText(it[1], lx + 23, ly);
        lx += 34 + ctx.measureText(it[1]).width;
      });
      ctx.save(); ctx.translate(narrow ? 11 : gL - 32, (gT + gB) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk;
      ctx.fillText('농도 (처음 사이토졸 = 1)', 0, 0); ctx.restore();
      // ── 읽기
      var ratio = R.a / R.b, lam = R.b + R.a * st.r;
      rRatio.set(S.C > 1e-9 ? (S.N / S.C).toFixed(2) : '–');
      rSS.set('(k_in + k_p)/(k_ex + k_p) = ' + R.a.toFixed(4) + '/' + R.b.toFixed(4) + ' = ' + ratio.toFixed(2));
      rTau.set('1/(k_ex + k_p + (k_in + k_p)·V_n/V_c) = ' + (1 / lam < 1e4 ? (1 / lam).toFixed(1) + ' s' : '매우 김'));
      rFit.set(S.tb == null ? '‘핵 광표백’을 누르세요' : (S.fit ? S.fit.tau.toFixed(1) + ' s (회복 ' + S.fit.span.toFixed(0) + ' s 자료)' : '자료 모으는 중…'));
      var dG = 2.578 * Math.log(ratio);
      rG.set('RT ln(' + ratio.toFixed(2) + ') = ' + dG.toFixed(1).replace('-', '−') + ' kJ/mol');
    }
    reset();
    if (!api.reduced) { advance(0); }
    api.onResize(draw); api.onTheme(draw);
    draw();
  },
});
