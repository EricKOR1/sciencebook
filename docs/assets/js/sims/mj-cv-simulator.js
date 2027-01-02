/* 분석화학 6 ⑧: 순환 전압전류 곡선 시뮬레이터 — 유한 차분 확산 + 버틀러–볼머 경계 조건 + EC + 보정 안 된 저항 */
Sims.register('mj-cv-simulator', {
  title: '순환 전압전류 곡선 시뮬레이터',
  caption: '환원형 R만 녹아 있는 용액에서 E°′ − 0.4 V부터 양의 방향으로 훑었다가 E°′ + 0.4 V에서 되돌아오는 곡선을 확산 방정식(평면 전극, 유한 차분)과 버틀러–볼머 경계 조건으로 계산한다. k°를 줄이거나 v를 키우면 봉우리 간격이 57/n mV에서 벌어지고(가역 → 준가역 → 비가역), 뒤따르는 반응의 속도 상수 k_c를 키우면 역방향 봉우리가 줄었다가 v를 키우면 되살아난다. R_u를 키우면 준가역처럼 간격이 벌어진다. 주사 속도를 바꿀 때마다 오른쪽에 |i_pa| 대 v^(1/2) 점이 쌓인다. 기본값은 예제 11의 조건(A = 0.0707 cm², c = 2.00 mM, D = 2.4×10⁻⁵ cm²/s, E°′ = 0.435 V, 0.100 V/s)에 k° = 0.20 cm/s를 넣어 예제의 E_pa = 0.465 V, E_pc = 0.405 V, i_pa = 58.6 µA가 나오게 한 것이며(k°를 더 키우면 가역 한계 약 57~58 mV), 산화·환원형의 확산 계수는 같고 이중층 충전 전류는 넣지 않았다. 역방향 봉우리 전류는 정방향 주사를 계속했을 때의 꼬리를 바탕선으로 삼아 잰다. 전류 부호는 IUPAC(산화 +).',
  init: function (api) {
    var F = 96485.332, RT = 8.314462 * 298.15, f = F / RT, A = 0.0707, E0 = 0.435;
    var st = { lv: -1, c: 2.0, lD: -4.619, n: 1, lk: -0.7, alpha: 0.5, kc: 0, Ru: 0 };   // 예제 11: E_pa 0.465, E_pc 0.405 V, i_pa 58.6 µA
    var pts = [], sig = '';
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.52; }, label: '순환 전압전류 곡선과 봉우리 전류 대 주사 속도 제곱근' });
    var ctx = cv.ctx;
    var rA = api.readout('E_pa, i_pa'), rC = api.readout('E_pc, i_pc(0에서 잰 값)'), rD = api.readout('ΔE_p'), rR = api.readout('|i_pc/i_pa|'), rS = api.readout('i_pa / 랜들스–셰브치크');
    function sl(id, label, min, max, step, val, fmt, key, tr) {
      return api.slider({ id: 'mj-cv-simulator-' + id, label: label, min: min, max: max, step: step, value: val, format: fmt, onInput: function (v) { st[key] = v; run(); } });
    }
    function sci(x, d) { var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); if (m >= 9.995) { m /= 10; e += 1; } return m.toFixed(d) + '×10' + sup(e); }
    function sup(e) { var s = String(e), map = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return s.split('').map(function (ch) { return map[ch]; }).join(''); }
    sl('v', '주사 속도 v', -2, 2, 0.02, st.lv, function (v) { var x = Math.pow(10, v); return (x < 0.1 ? x.toFixed(3) : x < 10 ? x.toFixed(2) : x.toFixed(0)) + ' V/s'; }, 'lv');
    sl('c', '농도 c', 0.1, 10, 0.1, st.c, function (v) { return v.toFixed(1) + ' mM'; }, 'c');
    sl('d', '확산 계수 D', -6, -4, 0.001, st.lD, function (v) { return sci(Math.pow(10, v), 1) + ' cm²/s'; }, 'lD');
    sl('k', '표준 속도 상수 k°', -5, 0, 0.05, st.lk, function (v) { return sci(Math.pow(10, v), 1) + ' cm/s'; }, 'lk');
    sl('a', '전달 계수 α', 0.3, 0.7, 0.01, st.alpha, function (v) { return v.toFixed(2); }, 'alpha');
    sl('kc', '뒤따르는 반응 k_c', 0, 100, 0.5, st.kc, function (v) { return v.toFixed(1) + ' s⁻¹'; }, 'kc');
    sl('ru', '보정 안 된 저항 R_u', 0, 1000, 10, st.Ru, function (v) { return v.toFixed(0) + ' Ω'; }, 'Ru');
    var g = api.group();
    var b1 = api.button('n = 1', function () { st.n = 1; b1.setAttribute('aria-pressed', 'true'); b2.setAttribute('aria-pressed', 'false'); run(); }, { toggle: true, pressed: true, parent: g });
    var b2 = api.button('n = 2', function () { st.n = 2; b2.setAttribute('aria-pressed', 'true'); b1.setAttribute('aria-pressed', 'false'); run(); }, { toggle: true, pressed: false, parent: g });
    api.button('점 지우기', function () { pts = []; run(); }, { parent: g });

    // ── 유한 차분 풀이 (확장 격자, 후진 오일러, 표면 3점 기울기)
    function simulate(p) {
      var v = p.v, D = p.D, c = p.c * 1e-6, n = p.n, k0 = p.k0, al = p.alpha, kc = p.kc, Ru = p.Ru;
      var Es = E0 - 0.4, Esw = E0 + 0.4, dir2 = p.cont ? 1 : -1, dE = 5e-4, nseg = Math.round((Esw - Es) / dE), nstep = 2 * nseg + 1;
      var dt = dE / v, ttot = dt * nstep, L = Math.sqrt(D / (f * v)), h0 = 0.005 * L;
      if (kc > 0) h0 = Math.min(h0, 0.05 * Math.sqrt(D / kc));
      var xmax = 6 * Math.sqrt(D * ttot), gam = 1.04, x = [0, h0], hh = h0;
      while (x[x.length - 1] < xmax) { hh *= gam; x.push(x[x.length - 1] + hh); }
      var N = x.length - 1, m = N - 1, a = new Float64Array(m), b = new Float64Array(m);
      for (var j = 1; j < N; j++) { var hm = x[j] - x[j - 1], hp = x[j + 1] - x[j]; a[j - 1] = 2 * D / ((hm + hp) * hm); b[j - 1] = 2 * D / ((hm + hp) * hp); }
      // 토마스 분해(상수 행렬): 아래 -dt a, 대각 1 + dt(a+b) + dt k, 위 -dt b
      function factor(k) {
        var cp = new Float64Array(m), den = new Float64Array(m);
        for (var i = 0; i < m; i++) {
          var diag = 1 + dt * (a[i] + b[i]) + dt * k, lo = i > 0 ? -dt * a[i] : 0;
          den[i] = diag - (i > 0 ? lo * cp[i - 1] : 0);
          cp[i] = i < m - 1 ? -dt * b[i] / den[i] : 0;
        }
        return { cp: cp, den: den };
      }
      function solve(fc, rhs, out) {
        var dp = out;
        for (var i = 0; i < m; i++) { var lo = i > 0 ? -dt * a[i] : 0; dp[i] = (rhs[i] - (i > 0 ? lo * dp[i - 1] : 0)) / fc.den[i]; }
        for (var i2 = m - 2; i2 >= 0; i2--) dp[i2] -= fc.cp[i2] * dp[i2 + 1];
        return dp;
      }
      var fO = factor(kc), fR = factor(0);   // 처음에 R, 산화로 생긴 O 가 kc 로 사라짐(EC)
      var e1 = new Float64Array(m); e1[0] = dt * a[0];
      var QO = solve(fO, e1, new Float64Array(m)), QR = solve(fR, e1, new Float64Array(m));
      var H0 = x[1] - x[0], H1 = x[2] - x[1];
      var w0 = -(2 * H0 + H1) / (H0 * (H0 + H1)), w1 = (H0 + H1) / (H0 * H1), w2 = -H0 / (H1 * (H0 + H1));
      var cO = new Float64Array(N + 1), cR = new Float64Array(N + 1); for (var q = 0; q <= N; q++) cR[q] = c;
      var rO = new Float64Array(m), rR = new Float64Array(m), PO = new Float64Array(m), PR = new Float64Array(m);
      var bO = w0 + w1 * QO[0] + w2 * QO[1], bR = w0 + w1 * QR[0] + w2 * QR[1];
      var E = new Float64Array(nstep), I = new Float64Array(nstep), iprev = 0, nFA = n * F * A;
      for (var s = 0; s < nstep; s++) {
        var Eapp = s <= nseg ? Es + s * dE : Esw + dir2 * (s - nseg) * dE;
        for (var i3 = 0; i3 < m; i3++) { rO[i3] = cO[i3 + 1]; rR[i3] = cR[i3 + 1]; }
        rR[m - 1] += dt * b[m - 1] * c;
        solve(fO, rO, PO); solve(fR, rR, PR);
        var aO = w1 * PO[0] + w2 * PO[1], aR = w1 * PR[0] + w2 * PR[1];
        var cO0 = 0, cR0 = 0;
        var at = function (Et) {
          var eta = Et - E0, kf = k0 * Math.exp(-al * n * f * eta), kb = k0 * Math.exp((1 - al) * n * f * eta);
          var m11 = D * bO - kf, m12 = kb, m21 = kf, m22 = D * bR - kb, r1 = -D * aO, r2 = -D * aR, det = m11 * m22 - m12 * m21;
          cO0 = (r1 * m22 - m12 * r2) / det; cR0 = (m11 * r2 - m21 * r1) / det;
          return -nFA * D * (aO + bO * cO0);
        };
        var Et = Eapp, ii;
        if (Ru > 0) {
          Et = Eapp - iprev * Ru;
          for (var it = 0; it < 30; it++) {
            var i1 = at(Et), gg = Et - Eapp + i1 * Ru, i2 = at(Et + 1e-6), dg = 1 + (i2 - i1) / 1e-6 * Ru, stp = gg / dg;
            if (stp > 0.05) stp = 0.05; if (stp < -0.05) stp = -0.05; Et -= stp; if (Math.abs(stp) < 1e-9) break;
          }
        }
        ii = at(Et);
        cO[0] = cO0; cR[0] = cR0;
        for (var i4 = 0; i4 < m; i4++) { cO[i4 + 1] = PO[i4] + cO0 * QO[i4]; cR[i4 + 1] = PR[i4] + cR0 * QR[i4]; }
        E[s] = Eapp; I[s] = ii; iprev = ii;
      }
      return { E: E, I: I, nseg: nseg };
    }
    function analyze(r) {
      var E = r.E, I = r.I, k = r.nseg, ja = 0, jc = k;
      for (var j = 0; j <= k; j++) if (I[j] > I[ja]) ja = j;
      for (var j2 = k; j2 < E.length; j2++) if (I[j2] < I[jc]) jc = j2;
      function fine(j) { if (j < 2 || j > E.length - 3) return [E[j], I[j]]; var y0 = I[j - 1], y1 = I[j], y2 = I[j + 1], d = y0 - 2 * y1 + y2; if (d === 0) return [E[j], I[j]]; var t = 0.5 * (y0 - y2) / d, h = E[j + 1] - E[j]; return [E[j] + t * h, y1 - 0.25 * (y0 - y2) * t]; }
      var pa = fine(ja), pc = fine(jc);
      var edgeA = ja >= k - 2, edgeC = jc >= E.length - 3;
      // 역방향 봉우리는 정방향을 계속 진행한 꼬리(바탕선)에서 잰다
      var ratio = -(pc[1] - r.base[jc]) / pa[1];
      return { Epa: pa[0], ipa: pa[1], Epc: pc[0], ipc: pc[1], edgeA: edgeA, edgeC: edgeC, ratio: ratio };
    }
    var res, an, par;
    function run() {
      par = { v: Math.pow(10, st.lv), c: st.c, D: Math.pow(10, st.lD), n: st.n, k0: Math.pow(10, st.lk), alpha: st.alpha, kc: st.kc, Ru: st.Ru };
      res = simulate(par); var pc2 = Object.assign({}, par, { cont: true }); res.base = simulate(pc2).I; an = analyze(res);
      var s2 = [st.c, st.lD, st.n, st.lk, st.alpha, st.kc, st.Ru].join(',');
      if (s2 !== sig) { pts = []; sig = s2; }
      if (!an.edgeA) {
        var sv = Math.sqrt(par.v), found = false;
        pts.forEach(function (q) { if (Math.abs(q.x - sv) < 1e-9) { q.y = an.ipa; found = true; } });
        if (!found) pts.push({ x: sv, y: an.ipa });
      }
      readouts(); draw();
    }
    function rs(p) { return 2.69e5 * Math.pow(p.n, 1.5) * A * Math.sqrt(p.D) * p.c * 1e-6 * Math.sqrt(p.v); }
    function fI(i) { var a = Math.abs(i); return (i < 0 ? '−' : '+') + (a >= 1e-3 ? (a * 1e3).toFixed(2) + ' mA' : a >= 1e-6 ? (a * 1e6).toFixed(a * 1e6 >= 100 ? 0 : 1) + ' µA' : (a * 1e9).toFixed(1) + ' nA'); }
    function fE(e) { return e.toFixed(3).replace('-', '−') + ' V'; }
    function readouts() {
      rA.set(an.edgeA ? '봉우리 없음(창 밖)' : fE(an.Epa) + ', ' + fI(an.ipa));
      rC.set(an.edgeC ? '봉우리 없음' : fE(an.Epc) + ', ' + fI(an.ipc));
      rD.set(an.edgeA || an.edgeC ? '—' : ((an.Epa - an.Epc) * 1000).toFixed(0) + ' mV (가역 ' + (57 / par.n).toFixed(0) + ' mV)');
      rR.set(an.edgeA || an.edgeC ? '—' : Math.max(0, an.ratio).toFixed(2));
      rS.set(an.edgeA ? '—' : (an.ipa / rs(par)).toFixed(3));
    }
    function nice(v) { var e = Math.pow(10, Math.floor(Math.log10(v))), m = v / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * e; }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, stacked = w < 560;
      ctx.clearRect(0, 0, w, h);
      var P1 = stacked ? { x: 0, y: 0, w: w, h: h * 0.6 } : { x: 0, y: 0, w: w * 0.64, h: h };
      var P2 = stacked ? { x: 0, y: h * 0.62, w: w, h: h * 0.38 } : { x: w * 0.66, y: 0, w: w * 0.34, h: h };
      // ── i–E
      var L = P1.x + 62, R = P1.x + P1.w - 10, Tp = P1.y + 12, B = P1.y + P1.h - 40;
      var imax = 0; for (var j = 0; j < res.I.length; j++) imax = Math.max(imax, Math.abs(res.I[j]));
      var ui = imax >= 1e-3 ? 1e-3 : imax >= 1e-6 ? 1e-6 : 1e-9, un = ui === 1e-3 ? 'mA' : ui === 1e-6 ? 'µA' : 'nA';
      var top = imax / ui * 1.12, stp = nice(top / 3), ylim = Math.ceil(top / stp) * stp;
      var x0 = E0 - 0.4, x1 = E0 + 0.4;
      var X = function (e) { return L + (e - x0) / (x1 - x0) * (R - L); }, Y = function (i) { return (Tp + B) / 2 - i / ui / ylim * (B - Tp) / 2; };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      ctx.textAlign = 'center';
      for (var e = 0.1; e <= 0.81; e += 0.1) { ctx.beginPath(); ctx.moveTo(X(e), Tp); ctx.lineTo(X(e), B); ctx.stroke(); ctx.fillText(e.toFixed(1), X(e), B + 14); }
      ctx.textAlign = 'right';
      for (var yv = -ylim; yv <= ylim + 1e-9; yv += stp) { ctx.beginPath(); ctx.moveTo(L, Y(yv * ui)); ctx.lineTo(R, Y(yv * ui)); ctx.stroke(); ctx.fillText((yv < 0 ? '−' : '') + (Math.abs(yv) >= 10 ? Math.abs(yv).toFixed(0) : +Math.abs(yv).toPrecision(3)), L - 5, Y(yv * ui) + 4); }
      ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(L, Y(0)); ctx.lineTo(R, Y(0)); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('E (V vs Ag/AgCl)', (L + R) / 2, B + 32);
      ctx.save(); ctx.translate(P1.x + 14, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('i (' + un + ', 산화 +)', 0, 0); ctx.restore();
      ctx.beginPath();
      for (var k = 0; k < res.E.length; k += 2) { var px = X(res.E[k]), py = Y(res.I[k]); if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.font = '11px ' + T.fontBody;
      if (!an.edgeA) { ctx.beginPath(); ctx.arc(X(an.Epa), Y(an.ipa), 4.5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); }
      if (!an.edgeC) { ctx.beginPath(); ctx.arc(X(an.Epc), Y(an.ipc), 4.5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('E°′ = 0.435 V', X(E0) + 4, Tp + 12);
      ctx.setLineDash([3, 3]); ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(X(E0), Tp); ctx.lineTo(X(E0), B); ctx.stroke(); ctx.setLineDash([]);
      // ── |ipa| vs v^1/2
      var L2 = P2.x + 56, R2 = P2.x + P2.w - 10, T2 = P2.y + 12, B2 = P2.y + P2.h - 40;
      var xm = 10, ym = 0; pts.forEach(function (q) { ym = Math.max(ym, q.y); });
      var rsl = rs({ n: par.n, D: par.D, c: par.c, v: 1 }); ym = Math.max(ym, rsl * xm * 0.05, an.edgeA ? 0 : an.ipa);
      var uy = ym >= 1e-3 ? 1e-3 : ym >= 1e-6 ? 1e-6 : 1e-9, uyn = uy === 1e-3 ? 'mA' : uy === 1e-6 ? 'µA' : 'nA';
      var xmax = Math.max(1, Math.ceil(Math.max.apply(null, pts.map(function (q) { return q.x; }).concat([Math.sqrt(par.v)])) * 1.1 * 2) / 2);
      xmax = Math.min(xmax, 10);
      var ytop = Math.max(ym, rsl * xmax) / uy * 1.08; var ys = nice(ytop / 4); ytop = Math.ceil(ytop / ys) * ys;
      var X2 = function (s) { return L2 + s / xmax * (R2 - L2); }, Y2 = function (i) { return B2 - i / uy / ytop * (B2 - T2); };
      ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
      var xs = xmax <= 2 ? 0.5 : xmax <= 5 ? 1 : 2;
      for (var sx = 0; sx <= xmax + 1e-9; sx += xs) { ctx.beginPath(); ctx.moveTo(X2(sx), T2); ctx.lineTo(X2(sx), B2); ctx.stroke(); ctx.fillText(+sx.toFixed(1), X2(sx), B2 + 14); }
      ctx.textAlign = 'right';
      for (var sy = 0; sy <= ytop + 1e-9; sy += ys) { ctx.beginPath(); ctx.moveTo(L2, Y2(sy * uy)); ctx.lineTo(R2, Y2(sy * uy)); ctx.stroke(); ctx.fillText(+sy.toPrecision(3), L2 - 5, Y2(sy * uy) + 4); }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('v^(1/2) ((V/s)^(1/2))', (L2 + R2) / 2, B2 + 32);
      ctx.save(); ctx.translate(P2.x + 12, (T2 + B2) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('|i_pa| (' + uyn + ')', 0, 0); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(L2, T2, R2 - L2, B2 - T2); ctx.clip();
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(X2(0), Y2(0)); ctx.lineTo(X2(xmax), Y2(rsl * xmax)); ctx.stroke(); ctx.setLineDash([]);
      pts.forEach(function (q) { ctx.beginPath(); ctx.arc(X2(q.x), Y2(q.y), 4, 0, 7); ctx.fillStyle = Math.abs(q.x - Math.sqrt(par.v)) < 1e-9 ? T.figRed : T.figBlue; ctx.fill(); });
      ctx.restore();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('점선: 랜들스–셰브치크(가역)', L2 + 4, T2 + 12);
    }
    api.onResize(draw);
    run();
  },
});
