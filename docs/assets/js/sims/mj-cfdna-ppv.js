/* genet-4 염색체 변이와 세포유전학: 세포 유리 DNA 검사의 z 점수와 양성 예측도 */
(function () {
  function erf(x) { var s = x < 0 ? -1 : 1; x = Math.abs(x); var t = 1 / (1 + 0.3275911 * x); var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; }
  function Phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }
  var P = 0.013;   // 정상 임신의 21번 조각 비율 p (1.30 %)
  // 상태: f(태아 분율), N(읽기 수), k(잡음 배수), z*(문턱), pi(사전 확률). sigOverride 가 있으면 σ 를 그 값으로.
  function calc(s) {
    var sc = Math.sqrt(P * (1 - P) / s.N), sig = s.sig != null ? s.sig : s.k * sc;
    var mu1 = P * (1 + s.f / 2), zexp = (mu1 - P) / sig;
    var sp = Phi(s.zs), se = 1 - Phi(s.zs - zexp);
    var ppv = s.pi * se / (s.pi * se + (1 - s.pi) * (1 - sp));
    var npv = (1 - s.pi) * sp / ((1 - s.pi) * sp + s.pi * (1 - se));
    return { sc: sc, sig: sig, mu1: mu1, zexp: zexp, se: se, sp: sp, ppv: ppv, npv: npv, fmin: 2 * s.zs * sig / P };
  }
  if (typeof module !== 'undefined') module.exports = { calc: calc, Phi: Phi };
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-cfdna-ppv', {
    title: '세포 유리 DNA 검사 — 두 분포의 겹침에서 양성 예측도까지',
    caption: '태아 분율 f, 읽기 수 N, 실험 잡음 배수, 판정 문턱 z*, 사전 확률을 바꿔 보자. 위 그래프는 정상 임신(평균 p = 1.30 %)과 21번 삼염색체 임신(평균 p(1 + f/2))의 21번 조각 비율 분포이고, 세로선이 문턱 p + z*σ 이다. '
      + '문턱 오른쪽의 넓이가 삼염색체 쪽에서는 민감도, 정상 쪽에서는 위양성률(1 − 특이도)이 된다. 그 값과 사전 확률로 가상의 10만 명 2×2 표와 양성 예측도를 계산한다. f 를 낮추면 두 분포가 겹치고, 사전 확률을 낮추면 같은 검사라도 양성 예측도가 떨어지는 것을 보자. '
      + '가정: 정규 근사, σ = 잡음 배수 × 계수 잡음 √(p(1 − p)/N), 태아 쪽 21번 비율은 1.5p 로 근사, 태반 국한 모자이크·어머니 쪽 원인은 넣지 않았다.',
    init: function (api) {
      var Pn = 'mj-cfdna-ppv';
      var st = { f: 0.10, N: 1e7, k: 2, zs: 3, pi: 1 / 400, sig: null };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.4 : 0.52; }, label: '정상과 삼염색체 임신의 21번 조각 비율 분포와 2×2 표' });
      var ctx = cv.ctx;
      var rSig = api.readout('σ '), rZ = api.readout('기대 z '), rSe = api.readout('민감도 '), rSp = api.readout('특이도 '), rF = api.readout('최소 태아 분율 '), rPPV = api.readout('양성 예측도 ');
      var g1 = api.group(), g2 = api.group();
      function pct(v, d) { return (v * 100).toFixed(d == null ? 1 : d) + ' %'; }
      var sF = api.slider({ id: Pn + '-f', label: '태아 분율 f', min: 1, max: 25, step: 0.1, value: st.f * 100, parent: g1, format: function (v) { return v.toFixed(1) + ' %'; }, onInput: function (v) { st.f = v / 100; draw(); } });
      var sN = api.slider({ id: Pn + '-n', label: '읽기 수 N', min: 6, max: 8, step: 0.01, value: Math.log10(st.N), parent: g1, format: function () { return fmtN(st.N); }, onInput: function (v) { st.N = Math.pow(10, v); st.sig = null; draw(); } });
      var sK = api.slider({ id: Pn + '-k', label: '실험 잡음 배수', min: 1, max: 4, step: 0.05, value: st.k, parent: g2, format: function () { return st.sig != null ? '(σ 직접 지정)' : st.k.toFixed(2); }, onInput: function (v) { st.k = v; st.sig = null; draw(); } });
      var sZ = api.slider({ id: Pn + '-z', label: '판정 문턱 z*', min: 2, max: 5, step: 0.05, value: st.zs, parent: g2, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.zs = v; draw(); } });
      var sPi = api.slider({ id: Pn + '-pi', label: '사전 확률', min: Math.log10(1 / 2000), max: Math.log10(1 / 50), step: 0.001, value: Math.log10(st.pi), parent: g2, format: function () { return '1/' + Math.round(1 / st.pi); }, onInput: function (v) { st.pi = Math.pow(10, v); draw(); } });
      api.button('예제 17 조건(σ = 0.0080 %)', function () {
        st.N = 1.2e7; st.sig = 0.000080; st.zs = 3; st.f = 0.04;
        sN.input.value = Math.log10(st.N); sZ.input.value = 3; sF.input.value = 4; sK.input.value = 0.000080 / Math.sqrt(P * (1 - P) / 1.2e7);
        refreshLabels(); draw();
      }, { parent: g1 });
      function refreshLabels() { ['-f', '-n', '-k', '-z', '-pi'].forEach(function (id) { var o = api.root.querySelector('output[for="' + Pn + id + '"]'); if (!o) return; o.textContent = id === '-n' ? fmtN(st.N) : id === '-k' ? (st.sig != null ? '(σ 직접 지정)' : st.k.toFixed(2)) : id === '-pi' ? '1/' + Math.round(1 / st.pi) : id === '-z' ? st.zs.toFixed(2) : (st.f * 100).toFixed(1) + ' %'; }); }
      function fmtN(n) { var e = Math.floor(Math.log10(n + 1e-9)), m = n / Math.pow(10, e), sup = '⁰¹²³⁴⁵⁶⁷⁸⁹'; return m.toFixed(1) + '×10' + String(e).split('').map(function (c) { return sup[+c]; }).join(''); }
      function txt(s, x, y, col, size, align, bold) { ctx.fillStyle = col; ctx.font = (bold ? '700 ' : '') + (size || 12) + 'px ' + T.fontBody; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); }
      var T;
      function draw() {
        T = api.tokens();
        var R = calc(st), W = cv.w, H = cv.h;
        ctx.clearRect(0, 0, W, H); ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, W, H);
        var wide = W >= 560;
        var gx0 = 46, gx1 = wide ? W * 0.62 : W - 14, gy0 = 26, gy1 = wide ? H - 44 : H * 0.52;
        // 가로축 범위: 정상 평균 −4σ ~ 삼염색체 평균 +4σ (최소 폭 확보)
        var lo = P - 4 * R.sig, hi = Math.max(R.mu1, P + 8 * R.sig) + 4 * R.sig;
        function X(v) { return gx0 + (v - lo) / (hi - lo) * (gx1 - gx0); }
        var pk = 1 / (R.sig * Math.sqrt(2 * Math.PI));
        function Y(d) { return gy1 - d / pk * (gy1 - gy0 - 18); }
        function curve(mu, col, fillFrom) {
          ctx.beginPath();
          var n = 240, first = true;
          for (var i = 0; i <= n; i++) { var v = lo + (hi - lo) * i / n, d = pk * Math.exp(-0.5 * Math.pow((v - mu) / R.sig, 2)); if (first) { ctx.moveTo(X(v), Y(d)); first = false; } else ctx.lineTo(X(v), Y(d)); }
          ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.stroke();
          // 문턱 오른쪽 넓이 칠하기
          ctx.beginPath(); ctx.moveTo(X(fillFrom), gy1);
          for (var j = 0; j <= n; j++) { var v2 = fillFrom + (hi - fillFrom) * j / n, d2 = pk * Math.exp(-0.5 * Math.pow((v2 - mu) / R.sig, 2)); ctx.lineTo(X(v2), Y(d2)); }
          ctx.lineTo(X(hi), gy1); ctx.closePath(); ctx.globalAlpha = 0.22; ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1;
        }
        var thr = P + st.zs * R.sig;
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gx0, gy1 + 0.5); ctx.lineTo(gx1, gy1 + 0.5); ctx.stroke();
        curve(P, T.figBlue, thr);
        curve(R.mu1, T.figRed, thr);
        ctx.strokeStyle = T.figInk; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(X(thr), gy0); ctx.lineTo(X(thr), gy1); ctx.stroke(); ctx.setLineDash([]);
        txt('문턱 z* = ' + st.zs.toFixed(2), X(thr) + 4, gy0 + 10, T.figInk, 12, 'left', true);
        txt('정상', X(P), Y(pk) - 4, T.figBlue, 12, 'center', true);
        txt('삼염색체', X(R.mu1), Y(pk) - 4, T.figRed, 12, 'center', true);
        // 눈금(%)
        var span = hi - lo, step = Math.pow(10, Math.floor(Math.log10(span / 4))); if (span / step > 8) step *= 2; if (span / step > 8) step *= 2.5;
        for (var v = Math.ceil(lo / step) * step; v <= hi; v += step) {
          ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(X(v), gy1); ctx.lineTo(X(v), gy1 + 4); ctx.stroke();
          txt((v * 100).toFixed(step * 100 < 0.001 ? 4 : 3), X(v), gy1 + 16, T.figMuted, 11, 'center');
        }
        txt('21번 조각 비율(%)', (gx0 + gx1) / 2, gy1 + 32, T.figInk, 12, 'center');
        // 2×2 표
        var tx0 = wide ? W * 0.64 + 6 : 16, ty0 = wide ? 30 : gy1 + 52, tw = wide ? W - tx0 - 10 : W - 32;
        var Nn = 100000, D = Nn * st.pi, ND = Nn - D, TP = D * R.se, FN = D - TP, FP = ND * (1 - R.sp), TN = ND - FP;
        txt('가상의 10만 명', tx0, ty0, T.figInk, 13, 'left', true);
        var cw = tw / 3, rh = 24, y = ty0 + 12;
        var rows = [['', '삼염색체', '정상'], ['양성', fmt(TP), fmt(FP)], ['음성', fmt(FN), fmt(TN)], ['합', fmt(D), fmt(ND)]];
        rows.forEach(function (row, i) {
          row.forEach(function (c, j) {
            if (i > 0 && j > 0 && i < 3) { ctx.fillStyle = (i === 1 && j === 1) || (i === 2 && j === 2) ? T.figSoftGreen : T.figSoftRed; ctx.fillRect(tx0 + j * cw, y + i * rh, cw - 2, rh - 2); }
            txt(c, tx0 + j * cw + cw / 2, y + i * rh + 16, i === 0 || j === 0 ? T.figMuted : T.figInk, 12, 'center', i === 0 || j === 0);
          });
        });
        var yy = y + 4 * rh + 18;
        txt('양성 예측도 = ' + fmt(TP) + ' / (' + fmt(TP) + ' + ' + fmt(FP) + ')', tx0, yy, T.figInk, 12, 'left');
        txt('= ' + pct(R.ppv), tx0, yy + 18, T.figAccent, 14, 'left', true);
        txt('음성 예측도 = ' + pct(R.npv, 3), tx0, yy + 38, T.figInk, 12, 'left');
        rSig.set((R.sig * 100).toFixed(4) + ' % (계수 잡음 ' + (R.sc * 100).toFixed(4) + ' %)');
        rZ.set(R.zexp.toFixed(2)); rSe.set(pct(R.se, 1)); rSp.set(pct(R.sp, 2)); rF.set(pct(R.fmin, 1)); rPPV.set(pct(R.ppv, 1));
      }
      function fmt(v) { return v >= 100 ? Math.round(v).toLocaleString('ko-KR') : v.toFixed(1); }
      api.onResize(draw);
      draw();
    },
  });
})();
