/* 분석화학 2: 얽힌 평형의 용해도 탐색기 — 전하·질량 균형과 평형식을 수치로 풀어 정확해와 단순 근사를 나란히 비교한다 */
Sims.register('mj-solubility-explorer', {
  title: '얽힌 평형의 용해도 탐색기 — 근사는 언제 무너지는가',
  caption: '염을 고르고 pH·공통 이온(또는 리간드) 농도·구경꾼 염의 이온 세기를 바꾸어 보자. 실선은 전하 균형·질량 균형·평형식을 이분법으로 푼 정확해, 점선은 일반화학식 단순 근사(가수 분해·착물·이온쌍을 무시)이다. 옆(좁은 화면에서는 아래)의 표는 근사가 무시한 항이 남긴 항의 몇 %인지 보여 주며, 5 %를 넘으면 빨갛게 바뀐다. 예제 단추를 누르면 본문 예제의 조건이 들어간다. 활동도는 확장 디바이–휘켈 식(25 ℃)으로 이온 세기를 반복 계산해 넣었고, I > 0.1에서는 식의 적용 범위를 벗어난다. CaF⁺·CaOH⁺·고차 클로로 착물·완충 성분 자신의 이온은 넣지 않았다. 낮은 pH에서 방해석처럼 s가 1 M를 넘는 구간은 용액이 될 수 없는 농도이므로 붉게 칠해 의미 없는 영역으로 표시했다.',
  init: function (api) {
    var LN10 = Math.LN10, Kw = 1e-14;
    function G(z, a, I, on) { if (!on || I <= 0) return 1; var r = Math.sqrt(I); return Math.pow(10, -0.509 * z * z * r / (1 + a / 305 * r)); }
    function bis(f, lo, hi, n) {           // f(lo) 와 f(hi) 의 부호가 다르다고 보고 log 변수에서 이분법
      var flo = f(lo);
      for (var i = 0; i < (n || 70); i++) { var m = (lo + hi) / 2, fm = f(m); if ((fm > 0) === (flo > 0)) { lo = m; flo = fm; } else hi = m; }
      return (lo + hi) / 2;
    }
    var P = { Ksp_caf2: 3.9e-11, Ka_hf: 6.8e-4, Ksp_caco3: 4.5e-9, Ka1: Math.pow(10, -6.37), Ka2: Math.pow(10, -10.33),
      Ksp_agcl: 1.8e-10, b1cl: Math.pow(10, 3.3), b2cl: Math.pow(10, 5.3), b1n: Math.pow(10, 3.31), b2n: Math.pow(10, 7.22), Kb: 1.8e-5,
      Ksp_gyp: 2.4e-5, Kip: 200 };
    var st = { salt: 'caf2', pH: 7, lc: -6.5, Isp: 0, act: false, free: false, showApprox: false };
    var SALTS = {
      caf2: { name: 'CaF₂', ca: true, lig: 'CaCl₂(공통 이온 Ca²⁺)', x: 'pH', comp: ['F⁻', 'HF'], compTitle: '녹은 F의 분포' },
      caco3: { name: '방해석 CaCO₃', ca: true, lig: 'CaCl₂(공통 이온 Ca²⁺)', x: 'pH', comp: ['CO₃²⁻', 'HCO₃⁻', 'H₂CO₃'], compTitle: '녹은 탄산계의 분포' },
      agclcl: { name: 'AgCl + Cl⁻', lig: '자유 [Cl⁻](NaCl로 넣음)', x: 'lc', comp: ['Ag⁺', 'AgCl(aq)', 'AgCl₂⁻'], compTitle: '녹은 Ag의 분포' },
      agclnh3: { name: 'AgCl + NH₃', lig: 'NH₃ 형식 농도', x: 'lc', comp: ['Ag⁺', 'Ag(NH₃)⁺', 'Ag(NH₃)₂⁺'], compTitle: '녹은 Ag의 분포' },
      caso4: { name: '석고 CaSO₄·2H₂O', lig: '', x: 'Isp', comp: ['Ca²⁺(자유)', 'CaSO₄(aq) 이온쌍'], compTitle: '녹은 Ca의 분포' }
    };
    function cOf(lc) { return lc < -6 ? 0 : Math.pow(10, lc); }

    /* ── 각 염의 풀이: 정확해(ex)와 근사(ap) ── */
    function solve(salt, pH, lc, Isp, act, free) {
      var c = cOf(lc), r = { pH: null, I: Isp, ex: 0, ap: 0, comp: [], apcomp: [], checks: [], cb: null, cbNote: '' };
      var I = Isp, k, it;
      if (salt === 'caf2' || salt === 'caco3') {
        var gCa, g1, g2, gH, gOH, aH, sx = 0, sa = 0, h = 0, OH = 0, fr = [];
        var core = function (aHv) {      // 주어진 a(H⁺)에서 정확한 s 와 분포
          if (salt === 'caf2') {
            var rHF = aHv * g1 / P.Ka_hf, fF = 1 / (1 + rHF), K = P.Ksp_caf2 / (gCa * g1 * g1);
            var ls = bis(function (L) { var s = Math.pow(10, L); return (c + s) * Math.pow(2 * s * fF, 2) - K; }, -14, 1);
            var s = Math.pow(10, ls); return { s: s, fr: [fF, 1 - fF], F: 2 * s * fF, HF: 2 * s * (1 - fF), rat: rHF };
          }
          var r1 = aHv * g2 / (P.Ka2 * g1), r0 = aHv * g1 / P.Ka1, f2 = 1 / (1 + r1 + r1 * r0), K2 = P.Ksp_caco3 / (gCa * g2);
          var ls2 = bis(function (L) { var s = Math.pow(10, L); return (c + s) * s * f2 - K2; }, -14, 2);
          var s2 = Math.pow(10, ls2); return { s: s2, fr: [f2, f2 * r1, f2 * r1 * r0], CO3: s2 * f2, HCO3: s2 * f2 * r1, rat: r1, rat0: r0 };
        };
        var o;
        for (it = 0; it < (act ? 40 : 1); it++) {
          gCa = G(2, 600, I, act); g1 = salt === 'caf2' ? G(1, 350, I, act) : G(1, 400, I, act); g2 = G(2, 450, I, act); gH = G(1, 900, I, act); gOH = G(1, 350, I, act);
          if (!free) { aH = Math.pow(10, -pH); o = core(aH); h = aH / gH; OH = Kw / aH / gOH; }
          else {
            var lp = bis(function (p) {
              var a = Math.pow(10, -p), q = core(a), hh = a / gH, oh = Kw / a / gOH;
              return salt === 'caf2' ? 2 * q.s + hh - q.F - oh : 2 * q.s + hh - 2 * q.CO3 - q.HCO3 - oh;
            }, 0, 14, 60);
            aH = Math.pow(10, -lp); o = core(aH); h = aH / gH; OH = Kw / aH / gOH;
          }
          var In = salt === 'caf2' ? Isp + 0.5 * (4 * (c + o.s) + 2 * c + o.F + (free ? h + OH : 0))
            : Isp + 0.5 * (4 * (c + o.s) + 2 * c + 4 * o.CO3 + o.HCO3 + (free ? h + OH : 0));
          if (Math.abs(In - I) < 1e-12 * (1 + In)) { I = In; break; }
          I = In;
        }
        r.I = I; r.ex = o.s; r.comp = o.fr; r.pH = -Math.log10(aH);
        // 근사: 가수 분해(양성자 첨가) 무시
        var Kap = salt === 'caf2' ? P.Ksp_caf2 / (gCa * g1 * g1) : P.Ksp_caco3 / (gCa * g2);
        r.ap = Math.pow(10, bis(function (L) { var s = Math.pow(10, L); return salt === 'caf2' ? (c + s) * 4 * s * s - Kap : (c + s) * s - Kap; }, -14, 2));
        r.apcomp = salt === 'caf2' ? [1, 0] : [1, 0, 0];
        if (salt === 'caf2') {
          r.checks = [['[HF] / [F⁻]', o.rat]];
          if (free) { r.cb = (2 * (c + o.s) + h - o.F - OH - 2 * c) / (2 * (c + o.s)); }
        } else {
          r.checks = [['[HCO₃⁻] / [CO₃²⁻]', o.rat], ['[H₂CO₃] / [HCO₃⁻]', o.rat0]];
          if (free) { r.cb = (2 * (c + o.s) + h - 2 * o.CO3 - o.HCO3 - OH - 2 * c) / (2 * (c + o.s)); }
        }
        if (!free) r.cbNote = '완충 성분이 전하를 맞춘다';
        if (c > 0) r.checks.push(['녹은 Ca / 넣은 Ca', o.s / c]);
      } else if (salt === 'agclcl') {
        var L = Math.pow(10, lc < -6 ? -6 : lc), gAg, gCl, gC2, Ag, aq, c2;
        for (it = 0; it < (act ? 40 : 1); it++) {
          gAg = G(1, 250, I, act); gCl = G(1, 300, I, act); gC2 = G(1, 300, I, act);
          Ag = P.Ksp_agcl / (gAg * gCl * L); aq = P.b1cl * P.Ksp_agcl; c2 = P.b2cl * P.Ksp_agcl * gCl * L / gC2;
          var In2 = Isp + L + 0.5 * (Ag + c2) + 0.5 * c2;   // Na⁺ ≈ 전체 Cl, Cl⁻ = L
          if (Math.abs(In2 - I) < 1e-14) { I = In2; break; } I = In2;
        }
        r.I = I; r.ex = Ag + aq + c2; r.comp = [Ag / r.ex, aq / r.ex, c2 / r.ex];
        r.ap = Ag; r.apcomp = [1, 0, 0];
        r.checks = [['[AgCl(aq)] / [Ag⁺]', aq / Ag], ['[AgCl₂⁻] / [Ag⁺]', c2 / Ag]];
        r.cbNote = 'Na⁺(넣은 NaCl)가 전하를 맞춘다';
      } else if (salt === 'agclnh3') {
        var F = lc < -6 ? 0 : Math.pow(10, lc), gA, gC, g1n, g2n, gN4, gO, gHh, out;
        var inner = function (lN) {
          var N = Math.pow(10, lN), phi = 1 + P.b1n * gA * N / g1n + P.b2n * gA * N * N / g2n;
          var s = Math.sqrt(P.Ksp_agcl * phi / (gA * gC)), Ag = s / phi;
          var p = P.Kb * N / (gN4 * gO), q = Kw / (gHh * gO), OH = Math.sqrt(p + q);
          return { N: N, s: s, Ag: Ag, A1: P.b1n * gA * Ag * N / g1n, A2: P.b2n * gA * Ag * N * N / g2n, NH4: p / OH, OH: OH, H: q / OH };
        };
        for (it = 0; it < (act ? 40 : 1); it++) {
          gA = G(1, 250, I, act); gC = G(1, 300, I, act); g1n = G(1, 300, I, act); g2n = G(1, 300, I, act); gN4 = G(1, 250, I, act); gO = G(1, 350, I, act); gHh = G(1, 900, I, act);
          if (F <= 0) out = inner(-30);
          else { var lN = bis(function (v) { var q = inner(v); return q.N + q.NH4 + q.A1 + 2 * q.A2 - F; }, -30, Math.log10(F)); out = inner(lN); }
          var In3 = Isp + 0.5 * (out.Ag + out.A1 + out.A2 + out.s + out.NH4 + out.OH + out.H);
          if (Math.abs(In3 - I) < 1e-14) { I = In3; break; } I = In3;
        }
        r.I = I; r.ex = out.s; r.comp = [out.Ag / out.s, out.A1 / out.s, out.A2 / out.s];
        r.pH = -Math.log10(Kw / (gO * out.OH));
        var Kp = P.Ksp_agcl * P.b2n * gA / (g2n * gA * gC), sq = Math.sqrt(Kp);   // [A2][Cl]/N² (γ_Ag 는 약분됨)
        r.ap = F * sq / (1 + 2 * sq); r.apcomp = [0, 0, 1];
        r.checks = [['[Ag⁺] / s', out.Ag / out.s], ['[Ag(NH₃)⁺] / [Ag(NH₃)₂⁺]', out.A1 / Math.max(out.A2, 1e-300)], ['[NH₄⁺] / [NH₃]', out.NH4 / Math.max(out.N, 1e-300)]];
        r.cb = (out.Ag + out.A1 + out.A2 + out.NH4 + out.H - out.s - out.OH) / out.s;
      } else {   // 석고
        var gc, gs, cf;
        for (it = 0; it < (act ? 60 : 1); it++) {
          gc = G(2, 600, I, act); gs = G(2, 400, I, act); cf = Math.sqrt(P.Ksp_gyp / (gc * gs));
          var In4 = Isp + 4 * cf; if (Math.abs(In4 - I) < 1e-14) { I = In4; break; } I = In4;
        }
        var ip = P.Kip * P.Ksp_gyp;
        r.I = I; r.ex = cf + ip; r.comp = [cf / r.ex, ip / r.ex]; r.ap = cf; r.apcomp = [1, 0];
        r.checks = [['[CaSO₄(aq)] / [Ca²⁺]', ip / cf]];
        r.cb = 0; r.cbNote = '';
      }
      return r;
    }

    /* ── 조작 ── */
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.58; }, label: '용해도 곡선, 화학종 분포 막대, 근사 검증 표' });
    var ctx = cv.ctx;
    var rS = api.readout('정확해 s'), rA = api.readout('단순 근사 s'), rD = api.readout('근사의 오차'), rP = api.readout('pH'), rI = api.readout('이온 세기 I'), rC = api.readout('전하 균형 잔차');
    var gSalt = api.group(), saltBtns = {};
    Object.keys(SALTS).forEach(function (k) {
      saltBtns[k] = api.button(SALTS[k].name, function () { setSalt(k); draw(); }, { toggle: true, pressed: k === st.salt, parent: gSalt });
    });
    var sPH = api.slider({ id: 'mj-solubility-explorer-ph', label: 'pH(완충)', min: 0, max: 14, step: 0.01, value: st.pH,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.pH = v; draw(); } });
    var sLC = api.slider({ id: 'mj-solubility-explorer-lc', label: '공통 이온·리간드 농도', min: -6.5, max: 0, step: 0.01, value: st.lc,
      format: function (v) { return v < -6 ? '없음' : sci(Math.pow(10, v), 2) + ' M'; }, onInput: function (v) { st.lc = v; draw(); } });
    var sIS = api.slider({ id: 'mj-solubility-explorer-is', label: '구경꾼 염의 이온 세기', min: 0, max: 0.1, step: 0.001, value: 0,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.Isp = v; draw(); } });
    var gT = api.group();
    var bFree = api.button('완충 없음(pH를 계산)', function () { st.free = !st.free; sync(); draw(); }, { toggle: true, parent: gT });
    var bAct = api.button('활동도 고려', function () { st.act = !st.act; sync(); draw(); }, { toggle: true, parent: gT });
    var bAp = api.button('막대를 근사로 보기', function () { st.showApprox = !st.showApprox; sync(); draw(); }, { toggle: true, parent: gT });
    var gP = api.group();
    var PRE = [
      ['예제 7', { salt: 'caf2', pH: 7, lc: -6.5, Isp: 0, free: true, act: false }],
      ['예제 8', { salt: 'caco3', pH: 9.94, lc: -6.5, Isp: 0, free: true, act: false }],
      ['예제 9 (pH 3.17)', { salt: 'caf2', pH: 3.17, lc: -6.5, Isp: 0, free: false, act: false }],
      ['예제 10', { salt: 'agclnh3', lc: 0, Isp: 0, act: false }],
      ['예제 11 (최소점)', { salt: 'agclcl', lc: -2.65, Isp: 0, act: false }],
      ['예제 12', { salt: 'caso4', Isp: 0, act: true }]
    ];
    PRE.forEach(function (p) {
      api.button(p[0], function () {
        var o = p[1]; setSalt(o.salt);
        if (o.pH != null) { st.pH = o.pH; sPH.input.value = o.pH; }
        st.lc = o.lc != null ? o.lc : -6.5; sLC.input.value = st.lc;
        st.Isp = o.Isp || 0; sIS.input.value = st.Isp;
        if (o.free != null) st.free = o.free;
        if (o.act != null) st.act = o.act;
        refreshOut(); sync(); draw();
      }, { parent: gP });
    });
    function refreshOut() {
      [sPH, sLC, sIS].forEach(function (s) { s.input.dispatchEvent(new Event('input')); });
    }
    function setLabel(s, t) { s.input.parentNode.firstChild.firstChild.nodeValue = t + ' '; }
    function show(s, on) { s.input.parentNode.style.display = on ? '' : 'none'; }
    function setSalt(k) { st.salt = k; Object.keys(saltBtns).forEach(function (j) { saltBtns[j].setAttribute('aria-pressed', String(j === k)); }); sync(); }
    function sync() {
      var S = SALTS[st.salt];
      show(sPH, !!S.ca); show(sLC, !!S.lig); bFree.style.display = S.ca ? '' : 'none';
      if (S.lig) setLabel(sLC, S.lig);
      setLabel(sIS, st.salt === 'caso4' ? '구경꾼 염의 이온 세기(가로축)' : '구경꾼 염의 이온 세기');
      setLabel(sPH, st.free && S.ca ? 'pH(계산값이 쓰임 — 완충 없음)' : 'pH(완충)');
      sPH.input.disabled = !!(st.free && S.ca);
      bFree.setAttribute('aria-pressed', String(st.free)); bAct.setAttribute('aria-pressed', String(st.act)); bAp.setAttribute('aria-pressed', String(st.showApprox));
    }
    sync();

    function sci(v, d) {
      if (!isFinite(v) || v <= 0) return '0';
      var e = Math.floor(Math.log10(v) + 1e-12), m = v / Math.pow(10, e);
      if (m >= 9.9995 && d <= 3) { m /= 10; e += 1; }
      if (e >= -2 && e <= 0) return v.toPrecision(d + 1);
      var sup = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
      return m.toFixed(d) + '×10' + String(e).split('').map(function (ch) { return sup[ch]; }).join('');
    }
    function pct(v) { return v * 100 < 0.01 ? (v * 100).toExponential(1).replace('-', '−') + ' %' : v * 100 >= 1000 ? sci(v * 100, 2) + ' %' : (v * 100 < 10 ? (v * 100).toFixed(2) : (v * 100).toPrecision(3)) + ' %'; }

    /* ── 그리기 ── */
    function xRange() { var S = SALTS[st.salt]; return S.x === 'pH' ? [0, 14] : S.x === 'lc' ? [-6, 0] : [0, 0.1]; }
    function xNow() { var S = SALTS[st.salt]; return S.x === 'pH' ? null : S.x === 'lc' ? Math.max(-6, st.lc) : st.Isp; }
    function evalAt(x) {
      var S = SALTS[st.salt];
      if (S.x === 'pH') return solve(st.salt, x, st.lc, st.Isp, st.act, false);
      if (S.x === 'lc') return solve(st.salt, st.pH, x, st.Isp, st.act, false);
      return solve(st.salt, st.pH, st.lc, x, st.act, false);
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var cur = solve(st.salt, st.pH, st.lc, st.Isp, st.act, st.free);
      var S = SALTS[st.salt];
      var gA = narrow ? { x: 0, y: 0, w: w, h: h * 0.44 } : { x: 0, y: 0, w: w * 0.58, h: h };
      var gB = narrow ? { x: 0, y: h * 0.46, w: w, h: h * 0.24 } : { x: w * 0.61, y: 0, w: w * 0.39, h: h * 0.45 };
      var gC = narrow ? { x: 0, y: h * 0.72, w: w, h: h * 0.28 } : { x: w * 0.61, y: h * 0.5, w: w * 0.39, h: h * 0.5 };
      drawCurve(T, gA, cur, S); drawBars(T, gB, cur, S); drawTable(T, gC, cur);
      rS.set(sci(cur.ex, 3) + ' M'); rA.set(sci(cur.ap, 3) + ' M');
      var err = (cur.ap - cur.ex) / cur.ex; rD.set((err >= 0 ? '+' : '−') + Math.abs(err * 100).toFixed(1) + ' %');
      rP.set(cur.pH == null ? '—' : cur.pH.toFixed(2) + (S.ca && !st.free ? ' (고정)' : ''));
      rI.set(cur.I < 1e-3 ? sci(cur.I, 2) : cur.I.toFixed(4));
      rC.set(cur.cb == null ? (cur.cbNote || '—') : (Math.abs(cur.cb) < 1e-9 ? '0 (풀렸음)' : cur.cb.toExponential(1).replace('-', '−')));
    }
    function drawCurve(T, r, cur, S) {
      var L = r.x + 52, R = r.x + r.w - 12, Tp = r.y + 26, B = r.y + r.h - 40;
      var xr = xRange(), N = 90, ex = [], ap = [];
      for (var i = 0; i <= N; i++) { var x = xr[0] + (xr[1] - xr[0]) * i / N, q = evalAt(x); ex.push([x, Math.log10(q.ex)]); ap.push([x, q.ap > 0 ? Math.log10(q.ap) : -99]); }
      var lo = Infinity, hi = -Infinity;
      ex.forEach(function (p) { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); });
      ap.forEach(function (p) { if (p[1] > -40) { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); } });
      hi = Math.min(Math.ceil(hi + 0.2), 1); lo = Math.max(Math.floor(lo - 0.2), hi - 9); if (hi - lo < 2) lo = hi - 2;
      var sx = function (x) { return L + (x - xr[0]) / (xr[1] - xr[0]) * (R - L); }, sy = function (y) { return B - (y - lo) / (hi - lo) * (B - Tp); };
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.strokeStyle = T.rule; ctx.lineWidth = 1;
      var stepY = hi - lo > 5 ? 2 : 1;
      ctx.textAlign = 'right';
      for (var yv = lo; yv <= hi + 1e-9; yv += stepY) { ctx.beginPath(); ctx.moveTo(L, sy(yv)); ctx.lineTo(R, sy(yv)); ctx.stroke(); ctx.fillText(String(yv).replace('-', '−'), L - 5, sy(yv) + 4); }
      ctx.textAlign = 'center';
      var xt = S.x === 'pH' ? [0, 2, 4, 6, 8, 10, 12, 14] : S.x === 'lc' ? [-6, -5, -4, -3, -2, -1, 0] : [0, 0.02, 0.04, 0.06, 0.08, 0.1];
      xt.forEach(function (v) { ctx.fillText(String(v).replace('-', '−'), sx(v), B + 14); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText(S.x === 'pH' ? 'pH' : S.x === 'lc' ? (st.salt === 'agclcl' ? 'log [Cl⁻] (자유)' : 'log F(NH₃)') : '구경꾼 염의 이온 세기 I', (L + R) / 2, B + 30);
      ctx.save(); ctx.translate(r.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('log s (M)', 0, 0); ctx.restore();
      ctx.textAlign = 'left'; ctx.font = '600 12px ' + T.fontBody; ctx.fillText(S.name + (st.act ? ' · 활동도 고려' : ' · 활동도 무시'), L, r.y + 14);
      function line(pts, col, dash, wd) {
        ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash); ctx.beginPath(); var on = false;
        pts.forEach(function (p) { if (p[1] < lo - 0.5 || p[1] > hi + 0.5) { on = false; return; } var X = sx(p[0]), Y = Math.max(Tp, Math.min(B, sy(p[1]))); if (on) ctx.lineTo(X, Y); else { ctx.moveTo(X, Y); on = true; } });
        ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.save(); ctx.beginPath(); ctx.rect(L, Tp - 2, R - L, B - Tp + 4); ctx.clip();
      // s > 1 M 인 구간(낮은 pH 의 방해석 등): 용액이 될 수 없는 농도이므로 의미 없는 영역으로 칠한다
      var over = ex.filter(function (p) { return p[1] > 0; }), oxa = null, oxb = null;
      if (over.length) {
        var hx = (xr[1] - xr[0]) / N / 2;
        oxa = Math.max(xr[0], over[0][0] - hx); oxb = Math.min(xr[1], over[over.length - 1][0] + hx);
        ctx.globalAlpha = 0.14; ctx.fillStyle = T.figRed; ctx.fillRect(sx(oxa), Tp, sx(oxb) - sx(oxa), B - Tp); ctx.globalAlpha = 1;
      }
      line(ap, T.figAmber, [6, 4], 2); line(ex, T.figBlue, [], 2.6);
      // 현재 조건 점
      var xn = S.x === 'pH' ? cur.pH : xNow();
      if (xn != null && xn >= xr[0] && xn <= xr[1]) {
        [[cur.ap, T.figAmber], [cur.ex, T.figBlue]].forEach(function (q) {
          if (q[0] <= 0) return; var Y = sy(Math.log10(q[0])); if (Y < Tp || Y > B) return;
          ctx.beginPath(); ctx.arc(sx(xn), Y, 5, 0, 2 * Math.PI); ctx.fillStyle = q[1]; ctx.fill(); ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.5; ctx.stroke();
        });
      }
      ctx.restore();
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.strokeRect(L, Tp, R - L, B - Tp);
      if (oxa != null) {
        var oy = Math.min(B - 30, Math.max(Tp + 40, (sy(0) + B) / 2));
        ctx.font = '600 11px ' + T.fontBody; ctx.fillStyle = T.figRed; ctx.textAlign = oxa > xr[0] ? 'right' : 'left';
        var ox = oxa > xr[0] ? sx(oxb) - 4 : sx(oxa) + 4;
        ctx.fillText('s > 1 M: 의미 없는 영역', ox, oy); ctx.font = '11px ' + T.fontBody; ctx.fillText('(용액이 될 수 없는 농도)', ox, oy + 14); ctx.textAlign = 'left';
      }
      // 범례
      ctx.font = '11px ' + T.fontBody; var lx = R - 150, ly = Tp + 14;
      ctx.fillStyle = T.figPanel; ctx.fillRect(lx - 6, ly - 11, 152, 36);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(lx, ly - 3); ctx.lineTo(lx + 22, ly - 3); ctx.stroke();
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(lx, ly + 13); ctx.lineTo(lx + 22, ly + 13); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figInk; ctx.fillText('정확해(균형식+평형식)', lx + 28, ly + 1); ctx.fillText('단순 근사', lx + 28, ly + 17);
      if (S.ca && st.free) { ctx.fillStyle = T.figMuted; ctx.fillText('곡선: pH를 고정했을 때 · 점: 완충 없이 푼 해', L + 4, B - 6); }
      if (cur.I > 0.1) { ctx.fillStyle = T.figRed; ctx.fillText('I = ' + cur.I.toFixed(2) + ' > 0.1: 활동도 식의 범위 밖', L + 4, Tp + 14); }
    }
    function drawBars(T, r, cur, S) {
      var fr = st.showApprox ? cur.apcomp : cur.comp, names = S.comp, n = names.length;
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText(S.compTitle + (st.showApprox ? ' — 근사가 가정한 것' : ' — 정확해'), r.x + 4, r.y + 16);
      var top = r.y + 26, rowH = Math.min(26, (r.h - 32) / n), L = r.x + 110, R = r.x + r.w - 52;
      var cols = [T.figBlue, T.figViolet, T.figTeal];
      for (var i = 0; i < n; i++) {
        var y = top + i * rowH, v = fr[i] || 0;
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText(names[i], L - 6, y + rowH * 0.62);
        ctx.fillStyle = T.figPanel; ctx.fillRect(L, y + 3, R - L, rowH - 7);
        ctx.fillStyle = cols[i % 3]; ctx.fillRect(L, y + 3, (R - L) * Math.max(0, Math.min(1, v)), rowH - 7);
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontMono; ctx.fillText(v < 0.001 && v > 0 ? '<0.1 %' : (v * 100).toFixed(1) + ' %', R + 4, y + rowH * 0.62);
      }
    }
    function drawTable(T, r, cur) {
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody;
      ctx.fillText('근사의 검증 — 무시한 항 / 남긴 항', r.x + 4, r.y + 16);
      var y = r.y + 38;
      cur.checks.forEach(function (c) {
        var bad = c[1] > 0.05;
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.fillText(c[0], r.x + 4, y);
        ctx.textAlign = 'right'; ctx.font = '600 12px ' + T.fontMono; ctx.fillStyle = bad ? T.figRed : T.figGreen;
        ctx.fillText(pct(c[1]) + (bad ? '  ✗' : '  ✓'), r.x + r.w - 6, y); ctx.textAlign = 'left';
        y += 22;
      });
      var err = Math.abs(cur.ap - cur.ex) / cur.ex;
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = err > 0.05 ? T.figRed : T.figGreen;
      ctx.fillText(err > 0.05 ? '근사가 무너졌다: 정확해와 ' + (err * 100).toFixed(0) + ' % 차이' : '근사가 5 % 안에서 맞는다', r.x + 4, y + 6);
    }
    api.onResize(draw);
    draw();
  }
});
