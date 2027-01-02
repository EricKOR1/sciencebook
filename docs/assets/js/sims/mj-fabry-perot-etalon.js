/* 광학 3 간섭과 결맞음: 패브리–페로 에탈론 — 거울 반사율·간격·흡수·두 선의 파장 간격과 세기 비·관찰 각을 바꾸며
   에어리 투과 곡선(주사 신호), 넓은 광원이 만드는 고리 무늬, 피네스·자유 스펙트럼 영역·분해능, 두 선의 분해 여부를 본다 */
Sims.register('mj-fabry-perot-etalon', {
  title: '패브리–페로 에탈론 — 피네스, 자유 스펙트럼 영역, 두 선의 분해',
  caption: '반사율 R 을 키우면 봉우리와 고리가 가늘어지고(피네스 𝓕 = π√R/(1 − R)), 간격 d 를 키우면 자유 스펙트럼 영역 c/2d 가 좁아져 분해능 𝓡 = m𝓕 은 커지지만 두 선의 봉우리가 이웃 차수와 뒤섞인다. ' +
    '위 그래프는 간격을 조금씩 바꾸며 훑을 때 기록되는 투과 신호(두 선 각각: 가는 선, 합: 굵은 선)이고, 가로축은 그 훑기를 진동수로 환산한 것이다. 두 선의 간격(이웃 차수까지 고려한 가장 가까운 거리)이 봉우리 반치 전폭보다 크면 "분해됨"으로 판정한다. ' +
    '고리 그림은 넓은 광원으로 비춘 공기 에탈론을 초점 거리 f 인 렌즈로 본 것이다(빨강: 파장이 짧은 선 a, 하늘색: 긴 선 b). 거울 반사율·흡수는 두 거울이 같고, 거울 사이는 공기(n = 1)라고 가정했다. 고리 그림의 각 범위는 d 에 맞춰 저절로 바뀌므로(아래 가장자리 θ 값을 읽는다), "고리 각 범위 고정"을 누른 뒤 d 를 키우면 고리가 촘촘해지는 것을 직접 볼 수 있다.',
  init: function (api) {
    var c = 2.998e8;
    var st = { R: 0.90, d: 3.0, A: 0, lam: 643.8, dl: 19.4, ratio: 1.0, th: 0.0, zoom: false, fixTh: 0 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.6; }, label: '넓은 광원이 만든 고리 무늬와 에탈론 주사 신호 그래프' });
    var ctx = cv.ctx;
    var rF = api.readout('피네스 계수 F, 피네스 𝓕');
    var rFSR = api.readout('자유 스펙트럼 영역');
    var rW = api.readout('봉우리 반치 전폭');
    var rRes = api.readout('차수 m, 분해능 𝓡 = m𝓕');
    var rT = api.readout('봉우리 투과율');
    var rSep = api.readout('두 선 간격');
    var rJ = api.readout('판정');
    var rTh = api.readout('관찰 각 θ 에서 투과율 a, b');

    var gp = api.group();
    api.button('예제 8 조건', function () { preset(0.95, 5.0, 0.010, 632.8, 0, 1); }, { parent: gp });
    api.button('예제 9 조건(두 성분)', function () { preset(0.90, 3.0, 0, 643.8, 19.4, 1); }, { parent: gp });
    var bZoom = api.button('두 선 근처 확대', function () { st.zoom = !st.zoom; bZoom.setAttribute('aria-pressed', st.zoom ? 'true' : 'false'); draw(); }, { toggle: true, parent: gp });
    var bFix = api.button('고리 각 범위 고정', function () { st.fixTh = st.fixTh ? 0 : Math.sqrt(2 * 5.5 / params().m); bFix.setAttribute('aria-pressed', st.fixTh ? 'true' : 'false'); draw(); }, { toggle: true, parent: gp });

    var sR = api.slider({ id: 'mj-fabry-perot-etalon-r', label: '거울 반사율 R', min: 0.04, max: 0.99, step: 0.01, value: st.R, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.R = v; draw(); } });
    var sD = api.slider({ id: 'mj-fabry-perot-etalon-d', label: '간격 d', min: -1, max: Math.log10(20), step: 0.001, value: Math.log10(st.d), format: function (v) { var d = Math.pow(10, v); return (d < 1 ? d.toFixed(3) : d.toFixed(2)) + ' mm'; }, onInput: function (v) { st.d = Math.pow(10, v); draw(); } });
    var sA = api.slider({ id: 'mj-fabry-perot-etalon-a', label: '거울 흡수 A', min: 0, max: 0.02, step: 0.001, value: st.A, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.A = v; draw(); } });
    var sL = api.slider({ id: 'mj-fabry-perot-etalon-lam', label: '두 선의 중심 파장', min: 400, max: 800, step: 0.1, value: st.lam, format: function (v) { return v.toFixed(1) + ' nm'; }, onInput: function (v) { st.lam = v; draw(); } });
    var sDl = api.slider({ id: 'mj-fabry-perot-etalon-dl', label: '두 선의 파장 간격 Δλ', min: 0, max: 50, step: 0.1, value: st.dl, format: function (v) { return v.toFixed(1) + ' pm'; }, onInput: function (v) { st.dl = v; draw(); } });
    var sQ = api.slider({ id: 'mj-fabry-perot-etalon-q', label: '세기 비 I_b/I_a', min: 0.1, max: 1, step: 0.05, value: st.ratio, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.ratio = v; draw(); } });
    var sTh = api.slider({ id: 'mj-fabry-perot-etalon-th', label: '관찰 각 θ', min: 0, max: 3, step: 0.01, value: st.th, format: function (v) { return v.toFixed(2) + '°'; }, onInput: function (v) { st.th = v; draw(); } });

    function preset(R, d, A, lam, dl, q) { sR.set(R); sD.set(Math.log10(d)); sA.set(A); sL.set(lam); sDl.set(dl); sQ.set(q); st.d = d; draw(); }   // 슬라이더 칸 때문에 d 가 어긋나지 않게

    // ── 물리 (원고 ⑦의 식) ──
    function Tm() { return Math.max(0, 1 - st.R - st.A); }
    function airy(delta) {          // 흡수 포함 투과율: Tm² / [(1 − R)² + 4R sin²(δ/2)]
      var s = Math.sin(delta / 2), t = Tm();
      return t * t / ((1 - st.R) * (1 - st.R) + 4 * st.R * s * s);
    }
    function params() {
      var R = st.R, d = st.d * 1e-3, lam = st.lam * 1e-9;
      var F = 4 * R / ((1 - R) * (1 - R));
      var fin = Math.PI * Math.sqrt(R) / (1 - R);
      var fwhmPh = 4 * Math.asin(Math.min(1, 1 / Math.sqrt(F)));      // 정확한 반치 전폭(위상)
      var fsr = c / (2 * d);                                           // Hz
      var width = fsr * fwhmPh / (2 * Math.PI);                        // Hz (반치 전폭)
      var la = lam - st.dl * 0.5e-12, lb = lam + st.dl * 0.5e-12;      // a: 짧은 파장(진동수 큼)
      var nua = c / la, nub = c / lb;
      return { F: F, fin: fin, fsr: fsr, width: width, m: 2 * d / lam, la: la, lb: lb, nua: nua, nub: nub, dnu: nua - nub, Tpk: Math.pow(Tm() / (1 - R), 2), fwhmPh: fwhmPh };
    }
    function fmtHz(v) { return v >= 1e9 ? (v / 1e9).toFixed(v >= 1e11 ? 0 : 2) + ' GHz' : (v / 1e6).toFixed(0) + ' MHz'; }
    function fmtPm(v) { return v >= 1e-9 ? (v * 1e9).toFixed(2) + ' nm' : (v * 1e12).toFixed(v < 1e-12 ? 3 : 2) + ' pm'; }
    function sci(v) { var e = Math.floor(Math.log10(v)); var m = v / Math.pow(10, e); return e < 4 ? v.toFixed(0) : m.toFixed(1) + '×10' + sup(e); }
    function sup(n) { var s = '⁰¹²³⁴⁵⁶⁷⁸⁹'; return String(n).split('').map(function (ch) { return s[+ch]; }).join(''); }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var P = params();
      var RG, PL;
      if (narrow) { var sz = Math.min(w - 16, h * 0.44); RG = { x: (w - sz) / 2, y: 8, s: sz }; PL = { x: 46, y: sz + 52, w: w - 60, h: h - sz - 100 }; }
      else { var sz2 = Math.min(h - 40, w * 0.4); RG = { x: 10, y: 10, s: sz2 }; PL = { x: sz2 + 70, y: 26, w: w - sz2 - 86, h: h - 78 }; }
      drawRings(T, RG, P);
      drawPlot(T, PL, P);

      rF.set('F = ' + (P.F < 10 ? P.F.toFixed(3) : P.F.toFixed(0)) + ',  𝓕 = ' + P.fin.toFixed(1));
      rFSR.set(fmtHz(P.fsr) + ' (' + fmtPm(st.lam * 1e-9 * st.lam * 1e-9 * P.fsr / c) + ')');
      rW.set(fmtHz(P.width) + ' (' + fmtPm(st.lam * 1e-9 * st.lam * 1e-9 * P.width / c) + ')');
      rRes.set('m = ' + P.m.toFixed(0) + ',  𝓡 = ' + sci(P.m * P.fin));
      rT.set(P.Tpk.toFixed(3) + (st.A > 0 ? ' (흡수 A = ' + st.A.toFixed(3) + ')' : ' (흡수 없음)') + (1 - st.R - st.A <= 0 ? ' — R + A ≥ 1' : ''));
      var sep = sepEff(P);
      rSep.set(st.dl === 0 ? '한 선' : fmtHz(P.dnu) + ' = 자유 스펙트럼 영역의 ' + (P.dnu / P.fsr).toFixed(2) + '배');
      if (st.dl === 0) rJ.set('선이 하나이다');
      else {
        var j = sep >= P.width ? '분해됨' : '분해되지 않음';
        j += ' (가장 가까운 봉우리 거리 ' + fmtHz(sep) + ' / 반치 전폭 ' + fmtHz(P.width) + ')';
        if (P.dnu > P.fsr / 2) j += ' — 이웃 차수와 뒤섞임';
        rJ.set(j);
      }
      var th = st.th * Math.PI / 180, ct = Math.cos(th);
      var Ta = airy(4 * Math.PI * st.d * 1e-3 * ct / P.la), Tb = airy(4 * Math.PI * st.d * 1e-3 * ct / P.lb);
      rTh.set(Ta.toFixed(3) + ', ' + Tb.toFixed(3));
    }
    function sepEff(P) { var k = Math.round(P.dnu / P.fsr); return Math.abs(P.dnu - k * P.fsr); }

    // 고리 무늬: 관찰 각 θ 에서 δ = 4π d cos θ/λ (렌즈의 초점면 반지름 r = f θ)
    var img = null, imgS = 0;
    function drawRings(T, G, P) {
      var S = Math.max(40, Math.floor(G.s));
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var N = Math.floor(S * dpr);
      if (!img || imgS !== N) { img = ctx.createImageData(N, N); imgS = N; }
      var thMax = st.fixTh ? Math.min(st.fixTh, Math.sqrt(2 * 16 / P.m)) : Math.sqrt(2 * 5.5 / P.m);   // 가장자리까지 고리 약 5~6개(고정하면 그 각 범위 유지, 고리 16개 이하 — 더 촘촘하면 화소에 맺히지 않는다)
      var nb = Math.ceil(N * 0.75) * 4, lutA = new Float32Array(nb + 1), lutB = new Float32Array(nb + 1);
      var dd = st.d * 1e-3, rmax = Math.SQRT2 * N / 2;
      for (var i = 0; i <= nb; i++) {
        var th = (i / nb) * rmax / (N / 2) * thMax, ct = Math.cos(th);
        lutA[i] = airy(4 * Math.PI * dd * ct / P.la);
        lutB[i] = airy(4 * Math.PI * dd * ct / P.lb) * st.ratio;
      }
      var D = img.data, half = N / 2, k = 0;
      for (var y = 0; y < N; y++) {
        for (var x = 0; x < N; x++) {
          var r = Math.sqrt((x + 0.5 - half) * (x + 0.5 - half) + (y + 0.5 - half) * (y + 0.5 - half));
          var idx = Math.min(nb, Math.round(r / rmax * nb));
          var a = lutA[idx], b = st.dl === 0 ? 0 : lutB[idx];
          if (st.dl === 0) { a = lutA[idx] * (1 + st.ratio) / 2; }
          var rr = 12 + 243 * a + 40 * b, gg = 12 + 70 * a + 200 * b, bb = 18 + 50 * a + 243 * b;
          if (st.dl === 0) { rr = 12 + 243 * a; gg = 12 + 90 * a; bb = 18 + 70 * a; }
          D[k++] = rr > 255 ? 255 : rr; D[k++] = gg > 255 ? 255 : gg; D[k++] = bb > 255 ? 255 : bb; D[k++] = 255;
        }
      }
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.putImageData(img, Math.round(G.x * dpr), Math.round(G.y * dpr));
      ctx.restore();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(G.x, G.y, S, S);
      // 관찰 각 표시
      var cx = G.x + S / 2, cy = G.y + S / 2, rth = (st.th * Math.PI / 180) / thMax * S / 2;
      ctx.setLineDash([4, 4]); ctx.strokeStyle = '#ffd34d'; ctx.lineWidth = 1.3;
      if (rth > 1 && rth < S * 0.7) { ctx.beginPath(); ctx.arc(cx, cy, rth, 0, 2 * Math.PI); ctx.stroke(); }
      ctx.setLineDash([]);
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = '#e8eef7'; ctx.textAlign = 'left';
      ctx.fillText('고리 무늬(초점면)', G.x + 6, G.y + 16);
      ctx.fillText('가장자리 θ = ' + (thMax * 180 / Math.PI).toFixed(2) + '°' + (st.fixTh ? (thMax < st.fixTh ? ' (너무 촘촘해 범위 줄임)' : ' (고정)') : ''), G.x + 6, G.y + S - 8);
      if (rth >= S * 0.7) { ctx.fillStyle = '#ffd34d'; ctx.fillText('θ 원은 그림 밖', G.x + 6, G.y + 32); }
    }

    function drawPlot(T, A, P) {
      // 가로축: 훑기를 진동수로 환산한 값 s (두 선의 평균 진동수 기준), 범위 ±FSR 또는 확대
      var nubar = (P.nua + P.nub) / 2, xa = P.nua - nubar, xb = P.nub - nubar;
      var span = st.zoom ? Math.max(3 * Math.abs(P.dnu), 6 * P.width) : P.fsr;    // 반폭
      var x0 = -span, x1 = span;
      var unit = span > 5e11 ? 1e12 : 1e9, uname = unit === 1e12 ? 'THz' : 'GHz';
      function X(v) { return A.x + (v - x0) / (x1 - x0) * A.w; }
      function Y(v) { return A.y + A.h - v / 2.05 * A.h; }
      var Itot = 1 + st.ratio;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(A.x, A.y, A.w, A.h);
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      [0, 0.5, 1, 1.5, 2].forEach(function (v) {
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.5; ctx.setLineDash([3, 4]);
        ctx.beginPath(); ctx.moveTo(A.x, Y(v)); ctx.lineTo(A.x + A.w, Y(v)); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillText(v.toFixed(1), A.x - 5, Y(v) + 4);
      });
      ctx.save(); ctx.translate(A.x - 34, A.y + A.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center';
      ctx.fillText('투과 신호 (I_a = 1)', 0, 0); ctx.restore();
      // 눈금
      var step = niceStep((x1 - x0) / unit / 5) * unit;
      ctx.textAlign = 'center';
      for (var t = Math.ceil(x0 / step) * step; t <= x1 + 1e-6; t += step) {
        ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(X(t), A.y + A.h); ctx.lineTo(X(t), A.y + A.h + 4); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.fillText(fmtNum(t / unit).replace('-', '−'), X(t), A.y + A.h + 16);
      }
      ctx.fillText('훑은 진동수 − 두 선의 평균 진동수 (' + uname + ')', A.x + A.w / 2, A.y + A.h + 32);
      // 곡선: 각 선은 진동수 ν_i 에서 Airy(2π(ν_i − s)/FSR)
      var n = Math.max(800, Math.round(A.w * 3));
      var xs = [];
      for (var i = 0; i <= n; i++) xs.push(x0 + (x1 - x0) * i / n);
      for (var kk = -3; kk <= 3; kk++) { [xa, xb].forEach(function (xc) { var v = xc + kk * P.fsr; if (v > x0 && v < x1) xs.push(v); }); }
      xs.sort(function (a, b) { return a - b; });
      function curve(fn, col, lw) {
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
        xs.forEach(function (v, i) { var y = Y(Math.min(2.05, fn(v))); if (i === 0) ctx.moveTo(X(v), y); else ctx.lineTo(X(v), y); });
        ctx.stroke();
      }
      function fa(v) { return airy(2 * Math.PI * (xa - v) / P.fsr); }
      function fb(v) { return st.dl === 0 ? 0 : st.ratio * airy(2 * Math.PI * (xb - v) / P.fsr); }
      if (st.dl > 0) { curve(fa, T.figRed, 1.2); curve(fb, T.figTeal, 1.2); }
      curve(function (v) { return st.dl === 0 ? (1 + st.ratio) * fa(v) : fa(v) + fb(v); }, T.figInk, 2.2);
      // 자유 스펙트럼 영역 표시
      if (!st.zoom) {
        var yA = A.y + 12;
        ctx.strokeStyle = T.figViolet; ctx.fillStyle = T.figViolet; ctx.lineWidth = 1.2;
        var p1 = X(xa), p2 = X(xa + P.fsr > x1 ? xa - P.fsr : xa + P.fsr);
        ctx.beginPath(); ctx.moveTo(p1, yA); ctx.lineTo(p2, yA); ctx.stroke();
        [p1, p2].forEach(function (p) { ctx.beginPath(); ctx.moveTo(p, yA - 5); ctx.lineTo(p, yA + 5); ctx.stroke(); });
        ctx.textAlign = 'center'; ctx.fillText('자유 스펙트럼 영역 c/2d', (p1 + p2) / 2, yA + 16);
      }
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
      var lx = A.x + 6, ly = A.y + A.h - 10;
      if (st.dl > 0) {
        ctx.fillStyle = T.figRed; ctx.fillText('선 a ' + (P.la * 1e9).toFixed(4) + ' nm', lx, ly - 32);
        ctx.fillStyle = T.figTeal; ctx.fillText('선 b ' + (P.lb * 1e9).toFixed(4) + ' nm', lx, ly - 16);
      }
      ctx.fillStyle = T.figInk; ctx.fillText('굵은 선: 합', lx, ly);
    }
    function niceStep(v) { var e = Math.pow(10, Math.floor(Math.log10(v))), m = v / e; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e; }
    function fmtNum(v) { var a = Math.abs(v); if (a < 1e-9) return '0'; return a >= 100 ? v.toFixed(0) : a >= 10 ? v.toFixed(0) : a >= 1 ? v.toFixed(1) : v.toFixed(2); }

    api.onResize(draw);
    draw();
  },
});
