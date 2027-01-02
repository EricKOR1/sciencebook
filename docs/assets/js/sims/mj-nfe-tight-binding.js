/* 고체물리학 5 ③~⑤: 거의 자유로운 전자에서 꽉 묶음까지 — 1차원 퍼텐셜 U(x) = 2U_G cos(2πx/a) (U_G < 0, 이온이 x = 0, ±a, … 에서 전자를 끌어당김).
   단위 a = 1, E₁ = ħ²(π/a)²/2m_e = 1, k 는 π/a 단위. 평면파 G_m = 2πm/a (m = −10…10, 21개)의 중심 방정식은 3중 대각 행렬:
   대각 (k − 2m)², 이웃 비대각 U_G. 고유값은 스투름 수열 이분법, 고유 벡터는 역반복(토머스 알고리즘)으로 구한다.
   |ψ_k(x)|² = |Σ C_m e^{−2πimx}|² (한 칸 평균 1). 확장 영역: n 번째 띠를 (n−1)π/a < |k| < nπ/a 에, 주기 영역: 환원 영역 띠를 2π/a 마다 되풀이. */
(function () {
  var NG = 10, NB = 21;
  function sturm(d, e, x) {            // x 보다 작은 고유값의 수
    var c = 0, q = d[0] - x; if (q < 0) c++;
    for (var i = 1; i < d.length; i++) {
      if (q === 0) q = 1e-300;
      q = d[i] - x - e * e / q; if (q < 0) c++;
    }
    return c;
  }
  function diag(k) { var d = []; for (var m = -NG; m <= NG; m++) d.push((k - 2 * m) * (k - 2 * m)); return d; }
  function eig(k, U, nb) {             // 가장 낮은 nb 개 고유값(E₁ 단위)
    var d = diag(k), out = [], lo0 = -2 * Math.abs(U) - 1e-9, hi0 = 4 * NG * NG + 4 * Math.abs(U) + 10;
    for (var j = 0; j < nb; j++) {
      var lo = lo0, hi = hi0;
      for (var it = 0; it < 70; it++) { var mid = (lo + hi) / 2; if (sturm(d, U, mid) > j) hi = mid; else lo = mid; }
      out.push((lo + hi) / 2);
    }
    return out;
  }
  function vec(k, U, lam) {            // 역반복: (H − λ) y = x
    var d = diag(k), n = NB, x = [], i, it;
    for (i = 0; i < n; i++) x.push(1 / Math.sqrt(n) * (1 + 0.01 * i));
    var sh = lam + 1e-9 * (1 + Math.abs(lam));
    for (it = 0; it < 4; it++) {
      var a = U, c = U, b = d.map(function (v) { return v - sh; }), cp = [], dp = [];
      cp[0] = c / b[0]; dp[0] = x[0] / b[0];
      for (i = 1; i < n; i++) { var den = b[i] - a * cp[i - 1]; if (den === 0) den = 1e-300; cp[i] = c / den; dp[i] = (x[i] - a * dp[i - 1]) / den; }
      var y = []; y[n - 1] = dp[n - 1];
      for (i = n - 2; i >= 0; i--) y[i] = dp[i] - cp[i] * y[i + 1];
      var nr = 0; for (i = 0; i < n; i++) nr += y[i] * y[i]; nr = Math.sqrt(nr);
      for (i = 0; i < n; i++) x[i] = y[i] / nr;
    }
    return x;                          // x[m + NG] = C_m
  }
  function dens(C, xx) {               // |Σ C_m e^{−2πimx}|²
    var re = 0, im = 0;
    for (var m = -NG; m <= NG; m++) { var ph = -2 * Math.PI * m * xx; re += C[m + NG] * Math.cos(ph); im += C[m + NG] * Math.sin(ph); }
    return re * re + im * im;
  }
  var NUM = { eig: eig, vec: vec, dens: dens };
  if (typeof module !== 'undefined') module.exports = NUM;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-nfe-tight-binding', {
    title: '거의 자유로운 전자에서 꽉 묶음까지 — 1차원 띠와 두 정상파',
    caption: '퍼텐셜 세기 |U_G| 를 0 에서 키워 보자. U = 0 에서는 자유 전자 포물선을 접은 빈 격자 띠이고, |U_G| 를 키우면 k = 0, ±π/a 의 교차점에서 띠틈이 열리며(작을 때 E_g ≈ 2|U_G|) 띠가 점점 납작해져 꽉 묶음의 코사인 띠(점선)를 닮아 간다. ' +
      '확장·환원·주기 보기를 바꾸어 같은 띠를 세 방식으로 보고, 단위 세포당 전자 수(1 또는 2)로 찬 상태(굵은 선)와 페르미 준위 μ 를 확인하자. 오른쪽은 고른 k 에서 아래(파랑)·위(빨강) 띠의 |ψ|² 와 이온(+) 위치로, k = π/a 에서 이온 위·이온 사이에 몰린 두 정상파가 보인다. ' +
      '모형: 1차원, U(x) = 2U_G cos(2πx/a) (U_G < 0), 평면파 21개로 중심 방정식을 대각화, 에너지는 E₁ = ħ²(π/a)²/2m_e 단위.',
    init: function (api) {
      var UMAX = 5, LMIN = -2;
      var st = { U: 0.4, view: 'red', Z: 1, k: 0.8 };
      function pToU(p) { return p <= 0 ? 0 : Math.pow(10, LMIN + p * (Math.log10(UMAX) - LMIN)); }
      function uToP(u) { return u <= 0 ? 0 : (Math.log10(u) - LMIN) / (Math.log10(UMAX) - LMIN); }
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.56; }, label: '1차원 띠 구조와 고른 k 의 |ψ|²' });
      var ctx = cv.ctx;
      var rGap = api.readout('첫째 띠틈 E_g '), rTwo = api.readout('2|U_G| '), rW = api.readout('첫째 띠 너비 '), rM = api.readout('틈 가장자리 m*/m_e ');
      var sU = api.slider({ id: 'mj-nfe-tight-binding-u', label: '퍼텐셜 세기 |U_G|', min: 0, max: 1, value: uToP(st.U),
        format: function (p) { var u = pToU(p); return u === 0 ? '0' : (u < 0.1 ? u.toFixed(3) : u.toFixed(2)) + ' E₁'; },
        onInput: function (p) { st.U = pToU(p); draw(); } });
      var sK = api.slider({ id: 'mj-nfe-tight-binding-k', label: '고른 k', min: 0, max: 1, value: st.k,
        format: function (v) { return v.toFixed(2) + ' π/a'; }, onInput: function (v) { st.k = v; draw(); } });
      var g1 = api.group(), vb = {};
      [['ext', '확장 영역'], ['red', '환원 영역'], ['per', '주기 영역']].forEach(function (o) {
        vb[o[0]] = api.button(o[1], function () { st.view = o[0]; sync(); draw(); }, { toggle: true, pressed: o[0] === st.view, parent: g1 });
      });
      var g2 = api.group(), zb = {};
      [1, 2].forEach(function (z) { zb[z] = api.button('세포당 전자 ' + z + '개', function () { st.Z = z; sync(); draw(); }, { toggle: true, pressed: z === st.Z, parent: g2 }); });
      var g3 = api.group();
      function setU(u) { sU.set(uToP(u)); st.U = u; draw(); }
      api.button('U = 0 (빈 격자)', function () { setU(0); }, { parent: g3 });
      api.button('예제 3 조건 (|U_G| = 0.300 eV, E₁ = 2.350 eV)', function () { setU(0.300 / 2.350); }, { parent: g3 });
      api.button('센 퍼텐셜 (|U_G| = 3E₁)', function () { setU(3); }, { parent: g3 });
      function sync() {
        Object.keys(vb).forEach(function (k) { vb[k].setAttribute('aria-pressed', k === st.view ? 'true' : 'false'); });
        [1, 2].forEach(function (z) { zb[z].setAttribute('aria-pressed', z === st.Z ? 'true' : 'false'); });
      }
      function lab(T, t, x, y, col, al, sz) { ctx.fillStyle = col || T.figInk; ctx.textAlign = al || 'left'; ctx.font = (sz || 12) + 'px ' + T.fontBody; ctx.fillText(t, x, y); }
      function f3(v) { return (Math.abs(v) < 5e-4 ? 0 : v).toFixed(3).replace('-', '−'); }

      function draw() {
        var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
        ctx.clearRect(0, 0, W, H);
        var UG = -st.U, NK = 241, ks = [], B = [], i, n;
        for (i = 0; i < NK; i++) { var kk = -1 + 2 * i / (NK - 1); ks.push(kk); B.push(eig(kk, UG, 5)); }
        var e1min = Infinity, e1max = -Infinity, e2min = Infinity;
        for (i = 0; i < NK; i++) { e1min = Math.min(e1min, B[i][0]); e1max = Math.max(e1max, B[i][0]); e2min = Math.min(e2min, B[i][1]); }
        var edge = eig(1, UG, 2), gap = edge[1] - edge[0];
        var mu = st.Z === 1 ? eig(0.5, UG, 1)[0] : (e1max + e2min) / 2;
        // 배치
        var bx, by, bw, bh, px, py, pw, ph;
        if (narrow) { bx = 44; by = 22; bw = W - 56; bh = H * 0.52; px = 44; py = by + bh + 52; pw = W - 56; ph = H - py - 34; }
        else { bx = 52; by = 24; bw = W * 0.55 - 60; bh = H - 70; px = W * 0.55 + 46; py = 24; pw = W - px - 14; ph = H - 70; }
        var ylo = Math.min(-0.3, e1min - 0.5), yhi = ylo + 10.6;
        var kr = st.view === 'red' ? [-1, 1] : [-3, 3];
        if (st.view === 'ext') kr = [-4, 4];
        function X(k) { return bx + (k - kr[0]) / (kr[1] - kr[0]) * bw; }
        function Y(e) { return by + bh - (e - ylo) / (yhi - ylo) * bh; }
        // 축·영역 경계
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(bx, by, bw, bh);
        ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        for (var b = Math.ceil(kr[0]); b <= kr[1]; b++) {
          var isB = st.view === 'ext' ? true : (Math.abs(b) % 2 === 1);
          if (!isB || b === kr[0] || b === kr[1]) continue;
          ctx.beginPath(); ctx.moveTo(X(b), by); ctx.lineTo(X(b), by + bh); ctx.stroke();
        }
        ctx.setLineDash([]);
        ctx.font = '11px ' + T.fontBody;
        var stepE = (yhi - ylo) > 8 ? 2 : 1;
        for (var e = Math.ceil(ylo / stepE) * stepE; e <= yhi; e += stepE) lab(T, String(e).replace('-', '−'), bx - 5, Y(e) + 4, T.figMuted, 'right', 11);
        for (b = kr[0]; b <= kr[1]; b++) lab(T, b === 0 ? '0' : (b < 0 ? '−' : '') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'π', X(b), by + bh + 14, T.figInk, 'center', 11);
        lab(T, 'k (π/a 단위)', bx + bw / 2, by + bh + 30, T.figInk, 'center', 12);
        lab(T, 'ε/E₁', bx - 4, by - 8, T.figInk, 'right', 12);
        var vname = { ext: '확장', red: '환원', per: '주기' }[st.view];
        lab(T, vname + ' 영역 보기', bx + 6, by + 16, T.figInk, 'left', 12);
        ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
        var cols = [T.figBlue, T.figGreen, T.figAmber, T.figViolet, T.figTeal];
        function filled(nb, kred) { return st.Z === 2 ? nb === 0 : (nb === 0 && Math.abs(kred) <= 0.5 + 1e-9); }
        // 점(환원 k, 띠 번호) → 화면 k 목록
        function mapK(kred, nb) {
          if (st.view === 'red') return [kred];
          if (st.view === 'per') return [kred - 2, kred, kred + 2];
          var nn = nb + 1, s = kred >= 0 ? 1 : -1;
          return [nn % 2 === 1 ? kred + s * (nn - 1) : kred - s * nn];
        }
        for (n = 0; n < (st.view === 'ext' ? 4 : 5); n++) {
          // 환원 k 를 둘로 나눠(k < 0, k ≥ 0) 따로 그린다(확장 보기에서 이어지지 않으므로)
          [[0, (NK - 1) / 2], [(NK - 1) / 2, NK - 1]].forEach(function (rg) {
            var shifts = mapK(ks[rg[0]] + (rg[0] === 0 ? 0.001 : 0.001), n).length;
            for (var sIdx = 0; sIdx < shifts; sIdx++) {
              [false, true].forEach(function (fillPass) {
                ctx.strokeStyle = fillPass ? cols[n] : cols[n]; ctx.lineWidth = fillPass ? 4.2 : 1.8; ctx.globalAlpha = fillPass ? 1 : 0.75;
                ctx.beginPath(); var on = false;
                for (var j = rg[0]; j <= rg[1]; j++) {
                  var kred = ks[j], kx = mapK(kred === 0 && rg[0] > 0 ? 1e-9 : (kred === 0 ? -1e-9 : kred), n)[sIdx];
                  var ok = !fillPass || filled(n, kred);
                  if (ok) { if (on) ctx.lineTo(X(kx), Y(B[j][n])); else { ctx.moveTo(X(kx), Y(B[j][n])); on = true; } } else on = false;
                }
                ctx.stroke();
              });
            }
          });
        }
        ctx.globalAlpha = 1;
        // 코사인 맞춤(환원 보기, 첫째 띠)
        if (st.view === 'red' && st.U > 0) {
          var cen = (e1max + e1min) / 2, half = (e1max - e1min) / 2;
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.setLineDash([3, 4]); ctx.beginPath();
          for (i = 0; i <= 120; i++) { var kq = -1 + i / 60; var yy = Y(cen - half * Math.cos(Math.PI * kq)); if (i) ctx.lineTo(X(kq), yy); else ctx.moveTo(X(kq), yy); }
          ctx.stroke(); ctx.setLineDash([]);
        }
        // 페르미 준위
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4; ctx.setLineDash([7, 5]);
        ctx.beginPath(); ctx.moveTo(bx, Y(mu)); ctx.lineTo(bx + bw, Y(mu)); ctx.stroke(); ctx.setLineDash([]);
        // 고른 k
        var kSel = st.k, eSel = eig(kSel, UG, 2);
        var kxs = st.view === 'red' ? [kSel] : (st.view === 'per' ? [kSel - 2, kSel, kSel + 2] : [kSel, (kSel >= 0 ? kSel - 2 : kSel + 2)]);
        if (st.view === 'ext') { kxs = [mapK(kSel || 1e-9, 0)[0], mapK(kSel || 1e-9, 1)[0]]; }
        [0, 1].forEach(function (nb) {
          var kk2 = st.view === 'ext' ? [kxs[nb]] : kxs;
          kk2.forEach(function (kx) { ctx.fillStyle = nb ? T.figRed : T.figBlue; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X(kx), Y(eSel[nb]), 5.5, 0, 7); ctx.fill(); ctx.stroke(); });
        });
        ctx.restore();
        lab(T, 'μ', bx + bw - 4, Y(mu) - 5, T.figRed, 'right', 13);
        if (st.view === 'red' && st.U > 0) lab(T, '점선: 같은 너비의 코사인 띠', bx + bw - 6, by + 16, T.figMuted, 'right', 11);
        // 오른쪽: |ψ|²
        var C1 = vec(kSel, UG, eSel[0]), C2 = vec(kSel, UG, eSel[1]);
        var xr = [-1.5, 2.5], NX = 241, d1 = [], d2 = [], dmax = 2.2;
        for (i = 0; i < NX; i++) { var xx = xr[0] + (xr[1] - xr[0]) * i / (NX - 1); d1.push(dens(C1, xx)); d2.push(dens(C2, xx)); dmax = Math.max(dmax, d1[i] * 1.08, d2[i] * 1.08); }
        var uh = ph * 0.2, dy0 = py + uh + 14, dh = ph - uh - 14;
        function XX(x) { return px + (x - xr[0]) / (xr[1] - xr[0]) * pw; }
        function YY(v) { return dy0 + dh - v / dmax * dh; }
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(px, dy0, pw, dh);
        // 퍼텐셜(위쪽 작은 칸)
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.beginPath();
        for (i = 0; i <= 160; i++) { var xu = xr[0] + (xr[1] - xr[0]) * i / 160, yu = py + uh / 2 + (st.U > 0 ? 1 : 0) * (uh / 2 - 2) * Math.cos(2 * Math.PI * xu); if (i) ctx.lineTo(XX(xu), yu); else ctx.moveTo(XX(xu), yu); }
        ctx.stroke();
        lab(T, 'U(x)', px + pw, py + 8, T.figMuted, 'right', 11);
        [d1, d2].forEach(function (dd, nb) {
          ctx.strokeStyle = nb ? T.figRed : T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
          for (var j = 0; j < NX; j++) { var xx2 = xr[0] + (xr[1] - xr[0]) * j / (NX - 1); if (j) ctx.lineTo(XX(xx2), YY(dd[j])); else ctx.moveTo(XX(xx2), YY(dd[j])); }
          ctx.stroke();
        });
        ctx.strokeStyle = T.figMuted; ctx.setLineDash([4, 4]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px, YY(1)); ctx.lineTo(px + pw, YY(1)); ctx.stroke(); ctx.setLineDash([]);
        for (var ion = -1; ion <= 2; ion++) {
          ctx.fillStyle = T.figSoftRed; ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(XX(ion), dy0 + dh, 7, 0, 7); ctx.fill(); ctx.stroke();
          lab(T, '+', XX(ion), dy0 + dh + 4, T.figRed, 'center', 12);
          lab(T, String(ion).replace('-', '−'), XX(ion), dy0 + dh + 22, T.figInk, 'center', 11);
        }
        lab(T, 'x / a', px + pw / 2, dy0 + dh + 36, T.figInk, 'center', 12);
        lab(T, '|ψ|² (k = ' + kSel.toFixed(2) + 'π/a)', px, dy0 - 6, T.figInk, 'left', 12);
        lab(T, '아래 띠', px + pw - 70, dy0 + 16, T.figBlue, 'right', 12);
        lab(T, '위 띠', px + pw - 8, dy0 + 16, T.figRed, 'right', 12);
        // 읽기 값
        var h = 1e-3, top1 = eig(1 - h, UG, 2), mUp = 2 * h * h / (2 * (top1[1] - edge[1])), mLo = 2 * h * h / (2 * (top1[0] - edge[0]));
        rGap.set(f3(gap) + ' E₁'); rTwo.set(f3(2 * st.U) + ' E₁'); rW.set(f3(e1max - e1min) + ' E₁');
        rM.set(st.U === 0 ? '—' : '위 띠 바닥 ' + f3(mUp) + ', 아래 띠 꼭대기 ' + f3(mLo));
      }
      api.onResize(draw);
      draw();
    },
  });
})();
