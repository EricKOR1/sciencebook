/* 분석화학 9: 크로마토그램 분리도 탐색기 — 이론단 수 N, 선택 인자 α, 머무름 인자 kB 로 두 가우스 봉우리의 분리도를 본다 */
Sims.register('mj-chrom-resolution', {
  title: '크로마토그램 분리도 탐색기',
  caption: '이론단 수 N, 선택 인자 α, 늦은 성분의 머무름 인자 kB를 바꾸고, 아래 버튼으로 세 손잡이 가운데 무엇이 분리도를 가장 크게 바꾸는지 견주어 보자. ' +
    '봉우리는 tR = tM(1 + k), σ = tR/√N(tM = 1.50 min, 예제 5와 같게)인 가우스 곡선이고, Rₛ는 바닥 너비 w = 4σ로 잰 값 ΔtR/w(평균)와 분리도 식 (√N/4)·[(α − 1)/α]·[kB/(1 + kB)]를 함께 보인다. ' +
    '두 봉우리의 너비 비로 정한 경계에서 잘랐을 때 서로 넘어간 넓이와, B가 작을 때 B 분획에 A가 섞이는 비율도 함께 계산한다. ' +
    '두 봉우리의 N이 같고 모양이 대칭(가우스)이라고 가정했으며, 꼬리 끌림과 칼럼 밖 넓어짐은 넣지 않았다.',
  init: function (api) {
    var tM = 1.5;
    var st = { logN: 4, alpha: 1.05, kB: 5, rB: 1 };
    var prev = null;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.0 : 0.56; }, label: '두 성분의 모의 크로마토그램과 분리도' });
    var ctx = cv.ctx;
    var rRs = api.readout('분리도 Rₛ  '), rOv = api.readout('겹침  '), rT = api.readout('머무름  '), rCmp = api.readout('직전 → 지금  ');

    function erf(x) {   // Abramowitz–Stegun 7.1.26 (오차 < 1.5×10⁻⁷)
      var s = x < 0 ? -1 : 1; x = Math.abs(x);
      var t = 1 / (1 + 0.3275911 * x);
      var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
      return s * y;
    }
    function Phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }

    function calc() {
      var N = Math.pow(10, st.logN), kB = st.kB, kA = kB / st.alpha;
      var tA = tM * (1 + kA), tB = tM * (1 + kB);
      var sA = tA / Math.sqrt(N), sB = tB / Math.sqrt(N);
      var RsW = (tB - tA) / (0.5 * (4 * sA + 4 * sB));
      var RsE = Math.sqrt(N) / 4 * (st.alpha - 1) / st.alpha * kB / (1 + kB);
      var z = (tB - tA) / (sA + sB);           // 같은 z 에서 자르는 경계
      var q = 1 - Phi(z);                      // 각 봉우리에서 넘어간 넓이 분율
      var mix = q / (q + st.rB * (1 - q));     // B 분획에 섞인 A 의 비율
      return { N: N, kA: kA, kB: kB, tA: tA, tB: tB, sA: sA, sB: sB, RsW: RsW, RsE: RsE, q: q, mix: mix,
        tc: tA + z * sA };
    }

    var sN = api.slider({ id: 'mj-chrom-resolution-n', label: '이론단 수 N', min: 3, max: 6, step: 0.001, value: st.logN,
      format: function (v) { return fmtN(Math.pow(10, v)); }, onInput: function (v) { st.logN = v; draw(); } });
    var sA = api.slider({ id: 'mj-chrom-resolution-a', label: '선택 인자 α', min: 1, max: 1.3, step: 0.0005, value: st.alpha,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.alpha = v; draw(); } });
    var sK = api.slider({ id: 'mj-chrom-resolution-k', label: '늦은 성분 B의 k', min: Math.log10(0.2), max: Math.log10(20), step: 0.001, value: Math.log10(st.kB),
      format: function (v) { return fmtK(Math.pow(10, v)); }, onInput: function (v) { st.kB = Math.pow(10, v); draw(); } });
    var sR = api.slider({ id: 'mj-chrom-resolution-r', label: 'B의 넓이 (A = 1)', min: 0.1, max: 1, step: 0.01, value: st.rB,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.rB = v; draw(); } });

    function fmtN(N) { return N >= 1e5 ? (N / 1e5).toFixed(2) + '×10⁵' : N >= 1e4 ? (N / 1e4).toFixed(2) + '×10⁴' : Math.round(N).toString(); }
    function fmtK(k) { return k < 1 ? k.toFixed(2) : k < 10 ? k.toFixed(2) : k.toFixed(1); }
    function pct(x) { x *= 100; return x < 0.01 ? '< 0.01 %' : (x < 1 ? x.toFixed(2) : x.toFixed(1)) + ' %'; }

    function setAll(logN, alpha, kB, rB) {
      sN.set(Math.min(6, Math.max(3, logN))); sA.set(Math.min(1.3, Math.max(1, alpha))); sK.set(Math.log10(Math.min(20, Math.max(0.2, kB)))); if (rB != null) sR.set(rB);
      st.logN = Math.min(6, Math.max(3, logN)); st.alpha = Math.min(1.3, Math.max(1, alpha)); st.kB = Math.min(20, Math.max(0.2, kB)); if (rB != null) st.rB = rB;
      draw();
    }
    function knob(label, f) {
      return api.button(label, function () {
        var c = calc(); prev = { Rs: c.RsW, t: c.tB, what: label };
        f(); var d = calc();
        prev.Rs2 = d.RsW; prev.t2 = d.tB; showCmp();
      });
    }
    var g = api.group();
    knob('N을 4배', function () { setAll(st.logN + Math.log10(4), st.alpha, st.kB); });
    knob('α를 0.02 증가', function () { setAll(st.logN, st.alpha + 0.02, st.kB); });
    knob('kB를 2배', function () { setAll(st.logN, st.alpha, st.kB * 2); });
    var g2 = api.group();
    api.button('예제 5·6 조건', function () {
      prev = null;
      setAll(Math.log10(40000), 8.90 / 8.50, 8.90 / 1.50, 0.75);
      rCmp.set('N = 4.00×10⁴, α = 1.047, kB = 5.93 (예제 5·6: 1.96 / 1.92)');
    }, { parent: g2 });
    api.button('처음 상태', function () { prev = null; setAll(4, 1.05, 5, 1); rCmp.set('버튼으로 손잡이를 하나씩 돌려 보자'); }, { parent: g2 });

    function showCmp() {
      if (!prev) return;
      rCmp.set(prev.what + ': Rₛ ' + prev.Rs.toFixed(2) + ' → ' + prev.Rs2.toFixed(2) + ' (×' + (prev.Rs2 / Math.max(prev.Rs, 1e-9)).toFixed(2) + '), ' +
        '분석 시간 ' + prev.t.toFixed(2) + ' → ' + prev.t2.toFixed(2) + ' min');
    }

    function gauss(t, tr, s, area) { return area / (s * Math.sqrt(2 * Math.PI)) * Math.exp(-(t - tr) * (t - tr) / (2 * s * s)); }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, c = calc();
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var L = narrow ? 14 : 22, R = w - (narrow ? 10 : 18);
      // 전체 크로마토그램 띠 (위)
      var oT = 26, oB = narrow ? 70 : 74;
      var tEnd = Math.max(c.tB * 1.12, 3);
      var OX = function (t) { return L + t / tEnd * (R - L); };
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('전체 크로마토그램 (0 ~ ' + tEnd.toFixed(1) + ' min)', L, 16);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, oT, R - L, oB - oT);
      var lo = c.tA - 5 * c.sA, hi = c.tB + 5 * c.sB;
      if (hi - lo < 1e-6) hi = lo + 1;
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(OX(lo), oT + 1, Math.max(2, OX(hi) - OX(lo)), oB - oT - 2);
      var hmax = 0, i, t, y;
      for (i = 0; i <= 400; i++) { t = lo + (hi - lo) * i / 400; hmax = Math.max(hmax, gauss(t, c.tA, c.sA, 1) + gauss(t, c.tB, c.sB, st.rB)); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.beginPath();
      var n = 1200;
      for (i = 0; i <= n; i++) {
        t = tEnd * i / n;
        y = oB - 2 - (gauss(t, c.tA, c.sA, 1) + gauss(t, c.tB, c.sB, st.rB)) / hmax * (oB - oT - 6);
        if (i) ctx.lineTo(OX(t), y); else ctx.moveTo(OX(t), y);
      }
      ctx.stroke();
      ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(OX(tM), oB); ctx.lineTo(OX(tM), oB - 10); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('tM', OX(tM), oB + 13);
      ctx.textAlign = 'left'; ctx.fillText('칠한 구간을 아래에 확대', Math.min(OX(lo), R - 140), oB + 13);
      // 확대 그래프
      var pT = oB + 34, pB = h - (narrow ? 40 : 40);
      var X = function (t) { return L + 8 + (t - lo) / (hi - lo) * (R - L - 16); };
      var Y = function (v) { return pB - v / (hmax * 1.12) * (pB - pT); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, pT, R - L, pB - pT);
      ctx.strokeStyle = T.figLine; ctx.strokeRect(L, pT, R - L, pB - pT);
      // 시간 눈금
      var span = hi - lo, step = niceStep(span / (narrow ? 4 : 7));
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (var tk = Math.ceil(lo / step) * step; tk <= hi + 1e-9; tk += step) {
        ctx.strokeStyle = T.rule; ctx.beginPath(); ctx.moveTo(X(tk), pT); ctx.lineTo(X(tk), pB); ctx.stroke();
        ctx.fillText(tk.toFixed(step < 0.01 ? 3 : step < 0.1 ? 2 : step < 1 ? 1 : 0), X(tk), pB + 14);
      }
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.fillText('시간 (min)', (L + R) / 2, pB + 30);
      // 넘어간 넓이 칠하기
      ctx.save(); ctx.beginPath(); ctx.rect(L, pT, R - L, pB - pT); ctx.clip();
      fillTail(c.tA, c.sA, 1, c.tc, hi, T.figSoftRed);
      fillTail(c.tB, c.sB, st.rB, lo, c.tc, T.figSoftBlue);
      // 경계선
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(X(c.tc), pT + 4); ctx.lineTo(X(c.tc), pB); ctx.stroke(); ctx.setLineDash([]);
      curve(function (tt) { return gauss(tt, c.tA, c.sA, 1); }, T.figRed, 1.6, [6, 4]);
      curve(function (tt) { return gauss(tt, c.tB, c.sB, st.rB); }, T.figBlue, 1.6, [6, 4]);
      curve(function (tt) { return gauss(tt, c.tA, c.sA, 1) + gauss(tt, c.tB, c.sB, st.rB); }, T.figInk, 2.8, null);
      // 바닥 너비 막대
      var yb = pB - 8;
      bar(c.tA - 2 * c.sA, c.tA + 2 * c.sA, yb, T.figRed);
      bar(c.tB - 2 * c.sB, c.tB + 2 * c.sB, yb - 8, T.figBlue);
      ctx.restore();
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillStyle = T.figRed; ctx.fillText('A', X(c.tA), Math.max(pT + 14, Y(gauss(c.tA, c.tA, c.sA, 1)) - 8));
      ctx.fillStyle = T.figBlue; ctx.fillText('B', X(c.tB) + (st.alpha < 1.0005 ? 14 : 0), Math.max(pT + 14, Y(gauss(c.tB, c.tB, c.sB, st.rB)) - 8));
      // 큰 글씨 Rₛ
      ctx.textAlign = 'right'; ctx.font = '600 13px ' + T.fontBody; ctx.fillStyle = T.figInk;
      ctx.fillText('Rₛ = ' + c.RsW.toFixed(2) + (c.RsW >= 1.5 ? '  바탕선 분리' : c.RsW >= 1 ? '  골은 있으나 겹침' : '  겹침'), R - 8, pT + 18);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.fillText('가는 막대: 바닥 너비 w = 4σ', R - 8, pT + 34);

      rRs.set('너비로 잰 값 ' + c.RsW.toFixed(2) + ' · 분리도 식 ' + c.RsE.toFixed(2));
      rOv.set('서로 넘어간 넓이 ' + pct(c.q) + ' · B 분획에 섞인 A ' + pct(c.mix));
      rT.set('kA = ' + fmtK(c.kA) + ', tR = ' + c.tA.toFixed(2) + ' / ' + c.tB.toFixed(2) + ' min, 분석 시간 약 ' + c.tB.toFixed(1) + ' min');

      function curve(f, col, lw, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.beginPath();
        for (var j = 0; j <= 500; j++) { var tt = lo + (hi - lo) * j / 500, yy = Y(f(tt)); if (j) ctx.lineTo(X(tt), yy); else ctx.moveTo(X(tt), yy); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      function fillTail(tr, s, area, a, b, col) {
        if (b <= a) return;
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(X(a), Y(0));
        for (var j = 0; j <= 200; j++) { var tt = a + (b - a) * j / 200; ctx.lineTo(X(tt), Y(gauss(tt, tr, s, area))); }
        ctx.lineTo(X(b), Y(0)); ctx.closePath(); ctx.fill();
      }
      function bar(a, b, yy, col) {
        ctx.strokeStyle = col; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(X(a), yy); ctx.lineTo(X(b), yy);
        ctx.moveTo(X(a), yy - 4); ctx.lineTo(X(a), yy + 4); ctx.moveTo(X(b), yy - 4); ctx.lineTo(X(b), yy + 4); ctx.stroke();
      }
    }
    function niceStep(x) {
      var p = Math.pow(10, Math.floor(Math.log10(x))), m = x / p;
      return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
    }
    api.onResize(draw);
    draw();
    rCmp.set('버튼으로 손잡이를 하나씩 돌려 보자');
  },
});
