/* 동물생리학 2: 호지킨–헉슬리 전압 고정·전류 고정 실험대 (본문 ⑤의 매개변수, 6.3 °C 기준, Q10 = 3) */
Sims.register('mj-hh-clamp-bench', {
  title: '호지킨–헉슬리 막 실험대 — 전압 고정과 전류 고정',
  caption: '전압 고정에서는 유지 전위와 계단 전압을 바꾸고 TTX·TEA, 바깥 Na⁺ 비율을 조절해 Na⁺ 전류와 K⁺ 전류가 어떻게 갈라지는지 보고, 계단을 바꿀 때마다 정점 Na⁺ 전류와 끝의 K⁺ 전류가 오른쪽 전류–전압 그림에 점으로 쌓인다. 전류 고정에서는 펄스 두 개의 세기·길이·간격을 바꾸어 두 번째 펄스에 활동 전위가 생기는지(펄스 끝 값보다 5 mV 넘게 더 오르고 0 mV 를 넘으면 발화) 본다. 매개변수는 본문 ⑤의 표(누출 평형 전위 −54.387 mV, 안정 막 전위 −65 mV), 속도 상수에 Q10 = 3 을 곱해 온도를 바꾸며, 전류 고정은 4차 룽게–쿠타로 푼다. 전류 부호는 막 전류 외향 +(위쪽), 주입 전류는 세포 안으로 넣는 양전하 +. HH 식을 30 °C 넘게 데우면 활동 전위가 생기지 않는 것은 모형의 정상 동작이다(본문 ⑥).',
  init: function (api) {
    var gNa = 120, gK = 36, gL = 0.3, EK = -77, EL = -54.387;
    var st = { mode: 'vc', Vh: -65, Vs: -10, na: 100, ttx: false, tea: false, T: 6.3,
      a1: 40, a2: 20, dur: 0.5, gap: 12, pts: [] };
    function rates(V) {
      var x = V + 40, am = Math.abs(x) < 1e-6 ? 1 : 0.1 * x / (1 - Math.exp(-x / 10));
      var y = V + 55, an = Math.abs(y) < 1e-6 ? 0.1 : 0.01 * y / (1 - Math.exp(-y / 10));
      return [am, 4 * Math.exp(-(V + 65) / 18), 0.07 * Math.exp(-(V + 65) / 20), 1 / (1 + Math.exp(-(V + 35) / 10)), an, 0.125 * Math.exp(-(V + 65) / 80)];
    }
    function inf(V) { var r = rates(V); return [r[0] / (r[0] + r[1]), r[2] / (r[2] + r[3]), r[4] / (r[4] + r[5])]; }
    function tau(V, phi) { var r = rates(V); return [1 / (phi * (r[0] + r[1])), 1 / (phi * (r[2] + r[3])), 1 / (phi * (r[4] + r[5]))]; }
    function phiOf() { return Math.pow(3, (st.T - 6.3) / 10); }
    function ENa() { return 50 + 0.08617 * (273.15 + st.T) * Math.log(st.na / 100); }
    var fx = function (v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); };

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.62; }, label: '호지킨–헉슬리 막의 전압 고정·전류 고정 기록' });
    var ctx = cv.ctx;
    var r1 = api.readout('Na⁺ 평형 전위 '), r2 = api.readout('정점 Na⁺ 전류 '), r3 = api.readout('끝의 K⁺ 전류 ');
    var rLab = [].slice.call(api.readouts.children).map(function (sp) { return sp.firstChild; });
    function setLabels(a) { a.forEach(function (t, i) { rLab[i].textContent = t; }); }

    var gMode = api.group();
    var bVC = api.button('전압 고정', function () { setMode('vc'); }, { toggle: true, pressed: true, parent: gMode });
    var bCC = api.button('전류 고정', function () { setMode('cc'); }, { toggle: true, parent: gMode });
    var vcEls = [], ccEls = [];
    function lab(s) { return s.input.parentNode; }
    var sVh = api.slider({ id: 'mj-hh-clamp-bench-vh', label: '유지 전위', min: -100, max: -40, step: 1, value: st.Vh, format: function (v) { return fx(v, 0) + ' mV'; }, onInput: function (v) { st.Vh = v; draw(); } });
    var sVs = api.slider({ id: 'mj-hh-clamp-bench-vs', label: '계단 전압', min: -100, max: 60, step: 1, value: st.Vs, format: function (v) { return fx(v, 0) + ' mV'; }, onInput: function (v) { st.Vs = v; draw(true); } });
    var sNa = api.slider({ id: 'mj-hh-clamp-bench-na', label: '바깥 Na⁺', min: 10, max: 100, step: 1, value: st.na, format: function (v) { return v.toFixed(0) + ' %'; }, onInput: function (v) { st.na = v; st.pts = []; draw(); } });
    var gDrug = api.group();
    var bTTX = api.button('TTX (Na⁺ 전류 제거)', function (b) { st.ttx = !st.ttx; b.setAttribute('aria-pressed', st.ttx); st.pts = []; draw(); }, { toggle: true, parent: gDrug });
    var bTEA = api.button('TEA (K⁺ 전류 제거)', function (b) { st.tea = !st.tea; b.setAttribute('aria-pressed', st.tea); st.pts = []; draw(); }, { toggle: true, parent: gDrug });
    var bSweep = api.button('I–V 한꺼번에 쌓기', function () { sweep(); }, { parent: gDrug });
    var bClear = api.button('점 지우기', function () { st.pts = []; draw(); }, { parent: gDrug });
    vcEls = [lab(sVh), lab(sVs), lab(sNa), gDrug];
    var sA1 = api.slider({ id: 'mj-hh-clamp-bench-a1', label: '첫 펄스 세기', min: 0, max: 100, step: 0.1, value: st.a1, format: function (v) { return v.toFixed(1) + ' µA/cm²'; }, onInput: function (v) { st.a1 = v; draw(); } });
    var sA2 = api.slider({ id: 'mj-hh-clamp-bench-a2', label: '둘째 펄스 세기', min: 0, max: 100, step: 0.1, value: st.a2, format: function (v) { return v.toFixed(1) + ' µA/cm²'; }, onInput: function (v) { st.a2 = v; draw(); } });
    var sDur = api.slider({ id: 'mj-hh-clamp-bench-dur', label: '펄스 길이', min: 0.1, max: 2, step: 0.1, value: st.dur, format: function (v) { return v.toFixed(1) + ' ms'; }, onInput: function (v) { st.dur = v; draw(); } });
    var sGap = api.slider({ id: 'mj-hh-clamp-bench-gap', label: '펄스 간격(시작 사이)', min: 2, max: 30, step: 0.5, value: st.gap, format: function (v) { return v.toFixed(1) + ' ms'; }, onInput: function (v) { st.gap = v; draw(); } });
    ccEls = [lab(sA1), lab(sA2), lab(sDur), lab(sGap)];
    api.slider({ id: 'mj-hh-clamp-bench-temp', label: '온도', min: 6.3, max: 37, step: 0.1, value: st.T, format: function (v) { return v.toFixed(1) + ' °C'; }, onInput: function (v) { st.T = v; st.pts = []; draw(); } });

    function setMode(m) {
      st.mode = m; bVC.setAttribute('aria-pressed', m === 'vc'); bCC.setAttribute('aria-pressed', m === 'cc');
      vcEls.forEach(function (e) { e.style.display = m === 'vc' ? '' : 'none'; });
      ccEls.forEach(function (e) { e.style.display = m === 'cc' ? '' : 'none'; });
      setLabels(m === 'vc' ? ['Na⁺ 평형 전위 ', '정점 Na⁺ 전류 ', '끝의 K⁺ 전류 '] : ['첫 펄스 ', '둘째 펄스 ', '속도 배율(Q₁₀) ']);
      draw();
    }

    /* ── 전압 고정: 고정 전위에서 개폐 변수는 지수 함수(해석 해) ── */
    var VC_T = 14, VC_ON = 1, VC_OFF = 11;
    function vcTrace(Vh, Vs) {
      var phi = phiOf(), x0 = inf(Vh), xi = inf(Vs), ta = tau(Vs, phi), xi2 = inf(Vh), ta2 = tau(Vh, phi), E = ENa();
      var n = 700, out = { t: [], ina: [], ik: [], il: [], m: [], h: [], n: [] };
      var mOff, hOff, nOff;
      for (var i = 0; i <= n; i++) {
        var t = VC_T * i / n, V, mm, hh, nn;
        if (t < VC_ON) { V = Vh; mm = x0[0]; hh = x0[1]; nn = x0[2]; }
        else if (t < VC_OFF) { var s = t - VC_ON; V = Vs; mm = xi[0] - (xi[0] - x0[0]) * Math.exp(-s / ta[0]); hh = xi[1] - (xi[1] - x0[1]) * Math.exp(-s / ta[1]); nn = xi[2] - (xi[2] - x0[2]) * Math.exp(-s / ta[2]); }
        else {
          var s2 = t - VC_OFF, s1 = VC_OFF - VC_ON; V = Vh;
          mOff = xi[0] - (xi[0] - x0[0]) * Math.exp(-s1 / ta[0]); hOff = xi[1] - (xi[1] - x0[1]) * Math.exp(-s1 / ta[1]); nOff = xi[2] - (xi[2] - x0[2]) * Math.exp(-s1 / ta[2]);
          mm = xi2[0] - (xi2[0] - mOff) * Math.exp(-s2 / ta2[0]); hh = xi2[1] - (xi2[1] - hOff) * Math.exp(-s2 / ta2[1]); nn = xi2[2] - (xi2[2] - nOff) * Math.exp(-s2 / ta2[2]);
        }
        out.t.push(t); out.m.push(mm); out.h.push(hh); out.n.push(nn);
        out.ina.push(st.ttx ? 0 : gNa * mm * mm * mm * hh * (V - E));
        out.ik.push(st.tea ? 0 : gK * nn * nn * nn * nn * (V - EK));
        out.il.push(gL * (V - EL));
      }
      var pk = 0; for (var k = 0; k < out.t.length; k++) if (out.t[k] >= VC_ON && out.t[k] < VC_ON + 4 && Math.abs(out.ina[k]) > Math.abs(pk)) pk = out.ina[k];
      var iEnd = Math.floor((VC_OFF - 0.01) / VC_T * n);
      out.peakNa = pk; out.endK = out.ik[iEnd]; out.endTot = out.ina[iEnd] + out.ik[iEnd] + out.il[iEnd];
      return out;
    }
    function addPoint(V, tr) {
      st.pts = st.pts.filter(function (p) { return p.V !== V; });
      st.pts.push({ V: V, na: tr.peakNa, k: tr.endK });
    }
    function sweep() { for (var V = -100; V <= 60; V += 10) addPoint(V, vcTrace(st.Vh, V)); draw(); }

    /* ── 전류 고정: RK4 ── */
    function ccRun() {
      var phi = phiOf(), E = ENa(), dt = Math.min(0.01, 0.03 / phi), T = Math.max(40, st.gap + 25);
      var t1 = 2, t2 = 2 + st.gap, du = st.dur;
      var x0 = inf(-65), y = [-65, x0[0], x0[1], x0[2]];
      function I(t) { return (t >= t1 && t < t1 + du ? st.a1 : 0) + (t >= t2 && t < t2 + du ? st.a2 : 0); }
      function f(y, Ii) {
        var V = y[0], r = rates(V);
        var ina = st.ttx ? 0 : gNa * y[1] * y[1] * y[1] * y[2] * (V - E), ik = st.tea ? 0 : gK * Math.pow(y[3], 4) * (V - EK);
        return [Ii - ina - ik - gL * (V - EL), phi * (r[0] * (1 - y[1]) - r[1] * y[1]), phi * (r[2] * (1 - y[2]) - r[3] * y[2]), phi * (r[4] * (1 - y[3]) - r[5] * y[3])];
      }
      var N = Math.round(T / dt), every = Math.max(1, Math.round(N / 900)), out = { t: [], V: [], m: [], h: [], n: [], T: T, t1: t1, t2: t2 };
      var vEnd2 = null, max2 = -1e9, max1 = -1e9;
      for (var k = 0; k <= N; k++) {
        var t = k * dt;
        if (k % every === 0) { out.t.push(t); out.V.push(y[0]); out.m.push(y[1]); out.h.push(y[2]); out.n.push(y[3]); }
        if (Math.abs(t - (t2 + du)) < dt / 2) vEnd2 = y[0];
        if (vEnd2 !== null) max2 = Math.max(max2, y[0]);
        if (t < t2) max1 = Math.max(max1, y[0]);
        if (k === N) break;
        var Ii = I(t + dt / 2);
        var k1 = f(y, Ii), y2 = y.map(function (v, i) { return v + dt / 2 * k1[i]; }), k2 = f(y2, Ii);
        var y3 = y.map(function (v, i) { return v + dt / 2 * k2[i]; }), k3 = f(y3, Ii), y4 = y.map(function (v, i) { return v + dt * k3[i]; }), k4 = f(y4, Ii);
        y = y.map(function (v, i) { return v + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
      }
      out.fire2 = vEnd2 !== null && max2 > vEnd2 + 5 && max2 > 0;
      out.fire1 = max1 > 0; out.max1 = max1;
      return out;
    }

    /* ── 그리기 도구 ── */
    function frame(T, r, xr, yr, yt, ylab, xlab, xt) {
      var L = r.x + 54, R = r.x + r.w - 8, Tp = r.y + 8, B = r.y + r.h - (xlab ? 30 : 10);
      var sx = function (v) { return L + (v - xr[0]) / (xr[1] - xr[0]) * (R - L); };
      var sy = function (v) { return B - (v - yr[0]) / (yr[1] - yr[0]) * (B - Tp); };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); ctx.fillText(fx(v, 0), L - 5, sy(v) + 4); });
      ctx.strokeStyle = T.figMuted; ctx.strokeRect(L, Tp, R - L, B - Tp);
      if (xt) { ctx.textAlign = 'center'; xt.forEach(function (v) { ctx.fillText(fx(v, 0), sx(v), B + 14); }); }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      if (xlab) { ctx.textAlign = 'center'; ctx.fillText(xlab, (L + R) / 2, B + 28); }
      ctx.save(); ctx.translate(r.x + 11, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText(ylab, 0, 0); ctx.restore();
      return { sx: sx, sy: sy, L: L, R: R, Tp: Tp, B: B };
    }
    function line(F, xs, ys, col, lw, dash) {
      ctx.save(); ctx.beginPath(); ctx.rect(F.L, F.Tp, F.R - F.L, F.B - F.Tp); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = lw || 2; ctx.setLineDash(dash || []); ctx.beginPath();
      for (var i = 0; i < xs.length; i++) { var X = F.sx(xs[i]), Y = F.sy(ys[i]); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.stroke(); ctx.restore();
    }
    function label(t, x, y, col, align) { ctx.fillStyle = col; ctx.font = '600 12px ' + api.tokens().fontBody; ctx.textAlign = align || 'left'; ctx.fillText(t, x, y); }
    function niceMax(v) { var e = Math.pow(10, Math.floor(Math.log10(v))), m = v / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * e; }

    function draw(addPt) {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      if (st.mode === 'vc') drawVC(T, w, h, narrow, addPt); else drawCC(T, w, h, narrow);
    }
    function drawVC(T, w, h, narrow, addPt) {
      var tr = vcTrace(st.Vh, st.Vs);
      if (addPt || st.pts.length === 0) addPoint(st.Vs, tr);
      var left = narrow ? { x: 0, y: 0, w: w, h: h * 0.62 } : { x: 0, y: 0, w: w * 0.6, h: h };
      var right = narrow ? { x: 0, y: h * 0.64, w: w, h: h * 0.36 } : { x: w * 0.62, y: 0, w: w * 0.38, h: h };
      var tot = tr.t.map(function (_, i) { return tr.ina[i] + tr.ik[i] + tr.il[i]; });
      var mx = 0; tot.concat(tr.ina, tr.ik).forEach(function (v) { mx = Math.max(mx, Math.abs(v)); });
      var lim = niceMax(Math.max(mx * 1.1, 50));
      var r0 = { x: left.x, y: left.y, w: left.w, h: left.h * 0.17 }, r1b = { x: left.x, y: left.y + left.h * 0.19, w: left.w, h: left.h * 0.5 }, r2b = { x: left.x, y: left.y + left.h * 0.71, w: left.w, h: left.h * 0.29 };
      var F0 = frame(T, r0, [0, VC_T], [-110, 70], [Math.round(st.Vh), Math.round(st.Vs)].filter(function (v, i, a) { return a.indexOf(v) === i; }), 'mV');
      line(F0, [0, VC_ON, VC_ON, VC_OFF, VC_OFF, VC_T], [st.Vh, st.Vh, st.Vs, st.Vs, st.Vh, st.Vh], T.figInk, 2);
      var F1 = frame(T, r1b, [0, VC_T], [-lim, lim], [-lim, -lim / 2, 0, lim / 2, lim], '전류 (µA/cm²)');
      line(F1, tr.t, tot, T.figInk, 2.4);
      line(F1, tr.t, tr.ina, T.figRed, 1.6, [6, 4]);
      line(F1, tr.t, tr.ik, T.figBlue, 1.6, [6, 4]);
      label('전체', F1.R - 4, F1.Tp + 14, T.figInk, 'right');
      label('Na⁺ 전류', F1.R - 4, F1.Tp + 30, T.figRed, 'right');
      label('K⁺ 전류', F1.R - 4, F1.Tp + 46, T.figBlue, 'right');
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('외향 + (위)', F1.L + 4, F1.Tp + 13);
      var F2 = frame(T, r2b, [0, VC_T], [0, 1], [0, 1], '개폐 변수', '시간 (ms)', [0, 2, 4, 6, 8, 10, 12, 14]);
      line(F2, tr.t, tr.m, T.figRed, 2); line(F2, tr.t, tr.h, T.figBlue, 2); line(F2, tr.t, tr.n, T.figGreen, 2);
      label('m', F2.R - 46, F2.Tp + 14, T.figRed); label('h', F2.R - 30, F2.Tp + 14, T.figBlue); label('n', F2.R - 14, F2.Tp + 14, T.figGreen);
      // I–V
      var pm = 100; st.pts.forEach(function (p) { pm = Math.max(pm, Math.abs(p.na), Math.abs(p.k)); });
      var lim2 = niceMax(pm * 1.1);
      var F3 = frame(T, right, [-100, 60], [-lim2, lim2], [-lim2, 0, lim2], '전류 (µA/cm²)', '계단 전압 (mV)', [-100, -60, -20, 20, 60]);
      ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(F3.L, F3.sy(0)); ctx.lineTo(F3.R, F3.sy(0)); ctx.stroke();
      var ps = st.pts.slice().sort(function (a, b) { return a.V - b.V; });
      [['na', T.figRed], ['k', T.figBlue]].forEach(function (s) {
        if (ps.length > 1) line(F3, ps.map(function (p) { return p.V; }), ps.map(function (p) { return p[s[0]]; }), s[1], 1, [3, 3]);
        ps.forEach(function (p) { ctx.fillStyle = s[1]; ctx.beginPath(); ctx.arc(F3.sx(p.V), F3.sy(p[s[0]]), p.V === st.Vs ? 5 : 3.5, 0, 7); ctx.fill(); });
      });
      label('정점 Na⁺ 전류', F3.L + 6, F3.B - 8, T.figRed); label('끝의 K⁺ 전류', F3.L + 6, F3.Tp + 16, T.figBlue);
      rA.set(fx(ENa(), 1) + ' mV'); rB.set(fx(tr.peakNa, 0) + ' µA/cm²'); rC.set(fx(tr.endK, 0) + ' µA/cm²');
    }
    function drawCC(T, w, h, narrow) {
      var o = ccRun();
      var r0 = { x: 0, y: 0, w: w, h: h * 0.62 }, r2b = { x: 0, y: h * 0.64, w: w, h: h * 0.36 };
      var F1 = frame(T, r0, [0, o.T], [-90, 60], [-80, -40, 0, 40], '막 전위 (mV)');
      [[o.t1, st.a1], [o.t2, st.a2]].forEach(function (p) {
        ctx.fillStyle = T.figSoftAmber; ctx.fillRect(F1.sx(p[0]), F1.Tp, Math.max(2, F1.sx(p[0] + st.dur) - F1.sx(p[0])), F1.B - F1.Tp);
      });
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(F1.L, F1.sy(0)); ctx.lineTo(F1.R, F1.sy(0)); ctx.stroke(); ctx.setLineDash([]);
      line(F1, o.t, o.V, T.figInk, 2.2);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('펄스 1', F1.sx(o.t1) + 4, F1.B - 6); ctx.fillText('펄스 2', F1.sx(o.t2) + 4, F1.B - 6);
      var msg = o.fire2 ? '둘째 펄스: 활동 전위 생김' : '둘째 펄스: 활동 전위 없음';
      label(msg, F1.R - 6, F1.Tp + 16, o.fire2 ? T.figGreen : T.figRed, 'right');
      var xt = []; for (var x = 0; x <= o.T; x += o.T > 45 ? 10 : 5) xt.push(x);
      var F2 = frame(T, r2b, [0, o.T], [0, 1], [0, 1], '개폐 변수', '시간 (ms)', xt);
      line(F2, o.t, o.m, T.figRed, 1.8); line(F2, o.t, o.h, T.figBlue, 1.8); line(F2, o.t, o.n, T.figGreen, 1.8);
      label('m', F2.R - 46, F2.Tp + 14, T.figRed); label('h', F2.R - 30, F2.Tp + 14, T.figBlue); label('n', F2.R - 14, F2.Tp + 14, T.figGreen);
      rA.set(o.fire1 ? '발화' : '발화 없음'); rB.set(o.fire2 ? '발화' : '발화 없음');
      var ph = phiOf(); rC.set('×' + ph.toFixed(ph < 10 ? 2 : 1));
    }
    var rA = r1, rB = r2, rC = r3;
    api.onResize(function () { draw(); });
    setMode('vc');
  },
});
