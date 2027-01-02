/* 양자역학 9 섭동 세기 비교: 턱이 있는 무한 우물(사인 기저)과 비조화 진동자 ħω(N+½)+βξ⁴+cξ³(수 상태 기저)를 행렬 대각화로 정확히 풀고,
   1차·2차 섭동 결과와 겹쳐 그려 섭동 전개가 무너지는 지점을 본다 */
(function () {
  var NB = 80; // 기저 수

  /* ── 실대칭 행렬 고유값 문제: 하우스홀더 삼중대각화 + QL (JAMA tred2/tql2) ── */
  function eigSym(A, n, wantV) {
    var V = [], d = new Float64Array(n), e = new Float64Array(n), i, j, k;
    for (i = 0; i < n; i++) { V.push(Float64Array.from(A[i])); }
    for (j = 0; j < n; j++) d[j] = V[n - 1][j];
    for (i = n - 1; i > 0; i--) {
      var scale = 0, h = 0;
      for (k = 0; k < i; k++) scale += Math.abs(d[k]);
      if (scale === 0) {
        e[i] = d[i - 1];
        for (j = 0; j < i; j++) { d[j] = V[i - 1][j]; V[i][j] = 0; V[j][i] = 0; }
      } else {
        for (k = 0; k < i; k++) { d[k] /= scale; h += d[k] * d[k]; }
        var f = d[i - 1], g = Math.sqrt(h);
        if (f > 0) g = -g;
        e[i] = scale * g; h = h - f * g; d[i - 1] = f - g;
        for (j = 0; j < i; j++) e[j] = 0;
        for (j = 0; j < i; j++) {
          f = d[j]; V[j][i] = f; g = e[j] + V[j][j] * f;
          for (k = j + 1; k <= i - 1; k++) { g += V[k][j] * d[k]; e[k] += V[k][j] * f; }
          e[j] = g;
        }
        f = 0;
        for (j = 0; j < i; j++) { e[j] /= h; f += e[j] * d[j]; }
        var hh = f / (h + h);
        for (j = 0; j < i; j++) e[j] -= hh * d[j];
        for (j = 0; j < i; j++) {
          f = d[j]; g = e[j];
          for (k = j; k <= i - 1; k++) V[k][j] -= (f * e[k] + g * d[k]);
          d[j] = V[i - 1][j]; V[i][j] = 0;
        }
      }
      d[i] = h;
    }
    for (i = 0; i < n - 1; i++) {
      V[n - 1][i] = V[i][i]; V[i][i] = 1;
      var h2 = d[i + 1];
      if (h2 !== 0) {
        for (k = 0; k <= i; k++) d[k] = V[k][i + 1] / h2;
        for (j = 0; j <= i; j++) {
          var g2 = 0;
          for (k = 0; k <= i; k++) g2 += V[k][i + 1] * V[k][j];
          for (k = 0; k <= i; k++) V[k][j] -= g2 * d[k];
        }
      }
      for (k = 0; k <= i; k++) V[k][i + 1] = 0;
    }
    for (j = 0; j < n; j++) { d[j] = V[n - 1][j]; V[n - 1][j] = 0; }
    V[n - 1][n - 1] = 1; e[0] = 0;
    // tql2
    for (i = 1; i < n; i++) e[i - 1] = e[i];
    e[n - 1] = 0;
    var f3 = 0, tst1 = 0, eps = Math.pow(2, -52), l, m;
    for (l = 0; l < n; l++) {
      tst1 = Math.max(tst1, Math.abs(d[l]) + Math.abs(e[l]));
      m = l;
      while (m < n) { if (Math.abs(e[m]) <= eps * tst1) break; m++; }
      if (m > l) {
        do {
          var g3 = d[l], p = (d[l + 1] - g3) / (2 * e[l]), r = Math.hypot(p, 1);
          if (p < 0) r = -r;
          d[l] = e[l] / (p + r); d[l + 1] = e[l] * (p + r);
          var dl1 = d[l + 1], hq = g3 - d[l];
          for (i = l + 2; i < n; i++) d[i] -= hq;
          f3 += hq;
          p = d[m];
          var c = 1, c2 = c, c3 = c, el1 = e[l + 1], s = 0, s2 = 0;
          for (i = m - 1; i >= l; i--) {
            c3 = c2; c2 = c; s2 = s;
            g3 = c * e[i]; hq = c * p; r = Math.hypot(p, e[i]);
            e[i + 1] = s * r; s = e[i] / r; c = p / r;
            p = c * d[i] - s * g3; d[i + 1] = hq + s * (c * g3 + s * d[i]);
            if (wantV) for (k = 0; k < n; k++) { hq = V[k][i + 1]; V[k][i + 1] = s * V[k][i] + c * hq; V[k][i] = c * V[k][i] - s * hq; }
          }
          p = -s * s2 * c3 * el1 * e[l] / dl1; e[l] = s * p; d[l] = c * p;
        } while (Math.abs(e[l]) > eps * tst1);
      }
      d[l] = d[l] + f3; e[l] = 0;
    }
    var idx = []; for (i = 0; i < n; i++) idx.push(i);
    idx.sort(function (a, b) { return d[a] - d[b]; });
    var vals = idx.map(function (q) { return d[q]; });
    var vecs = wantV ? idx.map(function (q) { var v = new Float64Array(n); for (k = 0; k < n; k++) v[k] = V[k][q]; return v; }) : null;
    return { vals: vals, vecs: vecs };
  }

  /* ── 두 계의 행렬 ── */
  function wellParts() { // E1 단위, 기저 √2 sin(mπx), m = 1..NB ; H = diag(m²) + u h
    var E0 = [], h = [];
    for (var m = 1; m <= NB; m++) {
      E0.push(m * m); var row = [];
      for (var n = 1; n <= NB; n++) {
        if (m === n) row.push(0.5);
        else row.push((Math.sin((m - n) * Math.PI / 2) / (m - n) - Math.sin((m + n) * Math.PI / 2) / (m + n)) / Math.PI);
      }
      h.push(row);
    }
    return { E0: E0, h: h };
  }
  function oscParts() { // ħω 단위, ξ = (a + a†)/√2, 잘림 오차를 피하려고 큰 기저에서 거듭제곱한 뒤 자른다
    var K = NB + 6, X = [], i, j, k;
    for (i = 0; i < K; i++) { X.push(new Float64Array(K)); }
    for (i = 0; i < K - 1; i++) { X[i][i + 1] = X[i + 1][i] = Math.sqrt((i + 1) / 2); }
    function mul(A, B) { var C = []; for (i = 0; i < K; i++) { C.push(new Float64Array(K)); for (k = 0; k < K; k++) { if (!A[i][k]) continue; for (j = 0; j < K; j++) C[i][j] += A[i][k] * B[k][j]; } } return C; }
    var X2 = mul(X, X), X3 = mul(X2, X), X4 = mul(X2, X2);
    var E0 = [], x3 = [], x4 = [];
    for (i = 0; i < NB; i++) { E0.push(i + 0.5); x3.push(Array.from(X3[i].slice(0, NB))); x4.push(Array.from(X4[i].slice(0, NB))); }
    return { E0: E0, x3: x3, x4: x4 };
  }
  var WELL = null, OSC = null;
  function parts(sys) { if (sys === 'well') { if (!WELL) WELL = wellParts(); return WELL; } if (!OSC) OSC = oscParts(); return OSC; }
  function Hp(sys, s, c) { // 섭동 행렬
    var P = parts(sys), M = [];
    for (var i = 0; i < NB; i++) {
      var row = new Array(NB);
      for (var j = 0; j < NB; j++) row[j] = sys === 'well' ? s * P.h[i][j] : s * P.x4[i][j] + c * P.x3[i][j];
      M.push(row);
    }
    return M;
  }
  function pert(sys, W, k) {
    var P = parts(sys), e2 = 0, mix = 0, coef = [];
    for (var m = 0; m < NB; m++) {
      if (m === k) { coef.push(1); continue; }
      var de = P.E0[k] - P.E0[m], q = W[m][k] / de;
      e2 += W[m][k] * W[m][k] / de; coef.push(q);
      if (Math.abs(q) > mix) mix = Math.abs(q);
    }
    return { E0: P.E0[k], e1: W[k][k], e2: e2, mix: mix, coef: coef };
  }
  function solve(sys, s, c, k, wantV) {
    var P = parts(sys), W = Hp(sys, s, c), H = [];
    for (var i = 0; i < NB; i++) { H.push(W[i].slice()); H[i][i] += P.E0[i]; }
    var r = eigSym(H, NB, wantV);
    var q = pert(sys, W, k);
    q.exact = r.vals[k]; q.vals = r.vals; q.vec = wantV ? r.vecs[k] : null; q.W = W;
    return q;
  }

  /* ── 기저 함수 값 ── */
  function basisVals(sys, x) {
    var out = new Float64Array(NB), i;
    if (sys === 'well') { for (i = 0; i < NB; i++) out[i] = Math.SQRT2 * Math.sin((i + 1) * Math.PI * x); return out; }
    var p0 = Math.pow(Math.PI, -0.25) * Math.exp(-x * x / 2); out[0] = p0;
    if (NB > 1) out[1] = Math.SQRT2 * x * p0;
    for (i = 1; i < NB - 1; i++) out[i + 1] = Math.sqrt(2 / (i + 1)) * x * out[i] - Math.sqrt(i / (i + 1)) * out[i - 1];
    return out;
  }

  var def = {
    title: '시간 무관 섭동 이론은 어디까지 맞나 — 1차·2차 결과와 행렬 대각화 엄밀해',
    caption: '계를 고르고 섭동의 세기(턱 높이 V₀/E₁, 또는 4차 계수 β)와 준위를 바꾸면, 왼쪽에는 퍼텐셜 위에 엄밀 고유 함수(파란 실선), 0차 함수(회색 점선), 1차 섭동 함수(주황 파선)가, 오른쪽에는 세기에 따른 엄밀해·1차·2차 에너지가 그려진다. 섭동이 작을 때는 세 곡선이 붙어 있다가, 가장 큰 섞임 계수 |H′ₘₙ/(Eₙ⁰ − Eₘ⁰)| 가 0.3 을 넘는 무렵부터 2차 결과가 엄밀해에서 떨어져 나간다(턱 우물의 2차 근사는 V₀ ≈ 2E₁ 에서 1 % 벌어진다). 엄밀해는 기저 80개(사인 함수 또는 진동자 수 상태)로 만든 행렬을 대각화한 값이고, 2차 보정도 같은 기저에서 합한다. 단위는 우물 E₁·a, 진동자 ħω·x₀. 3차 계수 c 가 0 이 아니면 β ≥ 9c²/16 으로 묶어 퍼텐셜에 둘째 우물이 생기지 않게 한다. 파동 함수의 세로 크기는 임의 단위이고 1차 함수는 정규화하지 않았다.',
    init: function (api) {
      var st = { sys: 'well', u: 2, beta: 0.1, c: 0, k: 0 };
      var curves = null, curvesKey = '';
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.56; }, label: '퍼텐셜과 고유 함수, 섭동 세기에 따른 에너지' });
      var ctx = cv.ctx;
      var rEx = api.readout('엄밀해'), r1 = api.readout('1차까지'), r2 = api.readout('2차까지'), rErr = api.readout('2차의 상대 오차'), rMix = api.readout('가장 큰 섞임 계수');
      var g0 = api.group();
      var bW = api.button('턱이 있는 우물', function () { setSys('well'); }, { toggle: true, pressed: true, parent: g0 });
      var bO = api.button('비조화 진동자', function () { setSys('osc'); }, { toggle: true, pressed: false, parent: g0 });
      function bmin() { return Math.max(0.01, Math.ceil(9 * st.c * st.c / 16 * 1000) / 1000); }
      var sS = api.slider({ id: 'mj-perturbation-vs-exact-s', label: '턱 높이 V₀/E₁', min: 0, max: 15, step: 0.1, value: st.u,
        format: function (v) { return v.toFixed(st.sys === 'well' ? 1 : 3); },
        onInput: function (v) { if (st.sys === 'well') st.u = v; else { st.beta = Math.max(v, bmin()); if (v < st.beta) { sS.input.value = st.beta; sS.input.parentNode.querySelector('output').textContent = st.beta.toFixed(3); } } draw(); } });
      var sC = api.slider({ id: 'mj-perturbation-vs-exact-c', label: '3차 계수 c (진동자)', min: -0.3, max: 0.3, step: 0.01, value: 0,
        format: function (v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(2); },
        onInput: function (v) { st.c = v; if (st.sys === 'osc' && st.beta < bmin()) { st.beta = bmin(); sS.input.value = st.beta; sS.input.parentNode.querySelector('output').textContent = st.beta.toFixed(3); } draw(); } });
      var sK = api.slider({ id: 'mj-perturbation-vs-exact-k', label: '준위', min: 0, max: 5, step: 1, value: 0,
        format: function (v) { return 'n = ' + (st.sys === 'well' ? v + 1 : v); }, onInput: function (v) { st.k = v; draw(); } });
      var g1 = api.group();
      api.button('예제 6의 우물 (V₀ = 2E₁)', function () { setSys('well'); sK.set(0); sS.set(2); }, { parent: g1 });
      api.button('예제 3의 진동자 (β = 0.01)', function () { setSys('osc'); sC.set(0); sK.set(0); sS.set(0.01); }, { parent: g1 });
      function setSys(s) {
        st.sys = s;
        bW.setAttribute('aria-pressed', s === 'well' ? 'true' : 'false'); bO.setAttribute('aria-pressed', s === 'osc' ? 'true' : 'false');
        var lab = sS.input.parentNode.querySelector('span');
        if (s === 'well') { sS.input.min = 0; sS.input.max = 15; sS.input.step = 0.1; sS.input.value = st.u; lab.firstChild.textContent = '턱 높이 V₀/E₁ '; }
        else { sS.input.min = 0.01; sS.input.max = 0.5; sS.input.step = 0.005; sS.input.value = st.beta; lab.firstChild.textContent = '4차 계수 β '; }
        sC.input.disabled = s === 'well';
        sK.input.dispatchEvent(new Event('input')); sS.input.dispatchEvent(new Event('input'));
        draw();
      }
      sC.input.disabled = true;

      function getCurves() {
        var key = st.sys + (st.sys === 'osc' ? st.c.toFixed(3) : '');
        if (key === curvesKey) return curves;
        var xs = [], ex = [], p1 = [], p2 = [], i, n = 31;
        var lo = st.sys === 'well' ? 0 : bmin(), hi = st.sys === 'well' ? 15 : 0.5;
        for (i = 0; i <= n; i++) {
          var s = lo + (hi - lo) * i / n, rows = [], r1s = [], r2s = [];
          var sol = solve(st.sys, s, st.c, 0, false);
          for (var k = 0; k < 6; k++) {
            var q = pert(st.sys, sol.W, k);
            rows.push(sol.vals[k]); r1s.push(q.E0 + q.e1); r2s.push(q.E0 + q.e1 + q.e2);
          }
          xs.push(s); ex.push(rows); p1.push(r1s); p2.push(r2s);
        }
        curves = { xs: xs, ex: ex, p1: p1, p2: p2, lo: lo, hi: hi }; curvesKey = key;
        return curves;
      }
      function fmt(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }

      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
        ctx.clearRect(0, 0, w, h);
        var s = st.sys === 'well' ? st.u : st.beta, k = st.k;
        var sol = solve(st.sys, s, st.c, k, true);
        var C = getCurves();
        var unit = st.sys === 'well' ? 'E₁' : 'ħω';
        var e1v = sol.E0 + sol.e1, e2v = e1v + sol.e2, err = (e2v - sol.exact) / sol.exact * 100;
        rEx.set(sol.exact.toFixed(6) + ' ' + unit); r1.set(e1v.toFixed(6)); r2.set(e2v.toFixed(6));
        rErr.set(fmt(err, Math.abs(err) < 0.1 ? 4 : 2) + ' %'); rMix.set(sol.mix.toFixed(3) + (sol.mix > 0.3 ? '  ⚠ 섭동 전개가 위험한 영역' : ''));
        // 영역
        var L = narrow ? { x: 46, y: 26, w: w - 60, h: h * 0.44 } : { x: 46, y: 26, w: w * 0.46 - 50, h: h - 66 };
        var R = narrow ? { x: 46, y: h * 0.44 + 70, w: w - 60, h: h * 0.56 - 112 } : { x: w * 0.54 + 10, y: 26, w: w * 0.46 - 26, h: h - 66 };
        ctx.font = '12px ' + T.fontBody; ctx.lineWidth = 1;
        /* 왼쪽: 퍼텐셜과 함수 */
        var xr = st.sys === 'well' ? [0, 1] : [-5, 5];
        var Etop = st.sys === 'well' ? Math.max(sol.exact + 6, st.u + 3, 12) : Math.max(sol.exact + 3, 7);
        var X = function (x) { return L.x + (x - xr[0]) / (xr[1] - xr[0]) * L.w; };
        var Y = function (E) { return L.y + L.h - E / Etop * L.h; };
        ctx.strokeStyle = T.figInk; ctx.strokeRect(L.x, L.y, L.w, L.h);
        // 퍼텐셜
        ctx.beginPath(); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 2;
        if (st.sys === 'well') {
          ctx.fillStyle = T.figSoftAmber; ctx.fillRect(X(0), Y(st.u), X(0.5) - X(0), Y(0) - Y(st.u));
          ctx.moveTo(X(0), Y(st.u)); ctx.lineTo(X(0.5), Y(st.u)); ctx.lineTo(X(0.5), Y(0)); ctx.lineTo(X(1), Y(0)); ctx.stroke();
        } else {
          ctx.save(); ctx.beginPath(); ctx.rect(L.x, L.y, L.w, L.h); ctx.clip(); ctx.beginPath();
          for (var i = 0; i <= 200; i++) { var x = xr[0] + (xr[1] - xr[0]) * i / 200, V = x * x / 2 + st.beta * Math.pow(x, 4) + st.c * x * x * x; if (i) ctx.lineTo(X(x), Y(V)); else ctx.moveTo(X(x), Y(V)); }
          ctx.stroke(); ctx.restore();
        }
        // 준위선
        ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L.x, Y(sol.exact)); ctx.lineTo(L.x + L.w, Y(sol.exact)); ctx.stroke(); ctx.setLineDash([]);
        // 함수들
        var amp = st.sys === 'well' ? Etop * 0.12 : Etop * 0.16, sign = sol.vec[k] >= 0 ? 1 : -1;
        var sets = [['muted', [5, 4], 1.6, function (b) { return b[k]; }],
          ['amber', [8, 4], 2, function (b) { var t = 0; for (var m = 0; m < NB; m++) t += sol.coef[m] * b[m]; return t; }],
          ['blue', [], 2.4, function (b) { var t = 0; for (var m = 0; m < NB; m++) t += sol.vec[m] * b[m]; return sign * t; }]];
        var colorOf = { muted: T.figMuted, amber: T.figAmber, blue: T.figBlue };
        var samples = []; for (i = 0; i <= 240; i++) { var xx = xr[0] + (xr[1] - xr[0]) * i / 240; samples.push([xx, basisVals(st.sys, xx)]); }
        ctx.save(); ctx.beginPath(); ctx.rect(L.x, L.y, L.w, L.h); ctx.clip();
        sets.forEach(function (S) {
          ctx.strokeStyle = colorOf[S[0]]; ctx.setLineDash(S[1]); ctx.lineWidth = S[2]; ctx.beginPath();
          samples.forEach(function (p, j) { var yv = Y(sol.exact + amp * S[3](p[1]) * (st.sys === "well" ? 0.7 : 1.2)); if (j) ctx.lineTo(X(p[0]), yv); else ctx.moveTo(X(p[0]), yv); });
          ctx.stroke();
        });
        ctx.restore(); ctx.setLineDash([]);
        ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
        ctx.fillText(st.sys === 'well' ? 'x/a' : 'ξ = x/x₀', L.x + L.w / 2, L.y + L.h + 18);
        ctx.fillText(st.sys === 'well' ? '0' : '−5', L.x, L.y + L.h + 18); ctx.fillText(st.sys === 'well' ? '1' : '5', L.x + L.w, L.y + L.h + 18);
        ctx.textAlign = 'left'; ctx.fillText('에너지(' + unit + ')와 파동 함수(임의 단위)', L.x, L.y - 8);
        ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
        [0, Etop / 2, Etop].forEach(function (v) { ctx.fillText(v.toFixed(v < 10 && v % 1 ? 1 : 0), L.x - 4, Y(v) + 4); });
        // 범례
        ctx.textAlign = 'left'; var ly = L.y + 14;
        [['엄밀(대각화)', T.figBlue, []], ['0차', T.figMuted, [5, 4]], ['1차 섭동', T.figAmber, [8, 4]]].forEach(function (q, j) {
          ctx.strokeStyle = q[1]; ctx.setLineDash(q[2]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L.x + L.w - 112, ly + j * 16 - 4); ctx.lineTo(L.x + L.w - 88, ly + j * 16 - 4); ctx.stroke();
          ctx.fillStyle = T.figInk; ctx.fillText(q[0], L.x + L.w - 84, ly + j * 16);
        });
        ctx.setLineDash([]);
        /* 오른쪽: E_n(세기) */
        var ys = []; C.ex.forEach(function (r, j) { ys.push(r[k], C.p1[j][k]); });
        var ymin = Math.min.apply(null, ys), ymax = Math.max.apply(null, ys);
        ymin = Math.min(ymin, sol.E0) - 0.3; ymax = ymax + 0.3;
        var p2min = sol.E0 - (ymax - ymin) * 0.4; ymin = Math.min(ymin, Math.max(p2min, Math.min.apply(null, C.p2.map(function (r) { return r[k]; }))));
        var XR = function (v) { return R.x + (v - C.lo) / (C.hi - C.lo) * R.w; };
        var YR = function (E) { return R.y + R.h - (E - ymin) / (ymax - ymin) * R.h; };
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(R.x, R.y, R.w, R.h);
        ctx.save(); ctx.beginPath(); ctx.rect(R.x, R.y, R.w, R.h); ctx.clip();
        [[C.ex, T.figBlue, [], 2.6], [C.p1, T.figAmber, [2, 4], 2], [C.p2, T.figTeal, [8, 4], 2]].forEach(function (q) {
          ctx.strokeStyle = q[1]; ctx.setLineDash(q[2]); ctx.lineWidth = q[3]; ctx.beginPath();
          C.xs.forEach(function (v, j) { if (j) ctx.lineTo(XR(v), YR(q[0][j][k])); else ctx.moveTo(XR(v), YR(q[0][j][k])); });
          ctx.stroke();
        });
        ctx.setLineDash([]);
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(XR(s), R.y); ctx.lineTo(XR(s), R.y + R.h); ctx.stroke();
        [[sol.exact, T.figBlue], [e1v, T.figAmber], [e2v, T.figTeal]].forEach(function (q) { ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(XR(s), YR(q[0]), 4, 0, 7); ctx.fill(); });
        ctx.restore();
        ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
        ctx.fillText(st.sys === 'well' ? 'V₀/E₁' : 'β (c = ' + fmt(st.c, 2) + ')', R.x + R.w / 2, R.y + R.h + 18);
        ctx.fillText(C.lo.toFixed(st.sys === 'well' ? 0 : 2), R.x, R.y + R.h + 18); ctx.fillText(C.hi.toFixed(st.sys === 'well' ? 0 : 1), R.x + R.w, R.y + R.h + 18);
        ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
        ctx.fillText(ymax.toFixed(2), R.x - 4, R.y + 10); ctx.fillText(ymin.toFixed(2), R.x - 4, R.y + R.h);
        ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
        ctx.fillText('E (' + unit + '), n = ' + (st.sys === 'well' ? k + 1 : k), R.x, R.y - 8);
        var lx = R.x + 8, ly2 = R.y + 16;
        [['엄밀', T.figBlue, []], ['1차', T.figAmber, [2, 4]], ['2차', T.figTeal, [8, 4]]].forEach(function (q, j) {
          ctx.strokeStyle = q[1]; ctx.setLineDash(q[2]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx, ly2 + j * 16 - 4); ctx.lineTo(lx + 24, ly2 + j * 16 - 4); ctx.stroke();
          ctx.fillStyle = T.figInk; ctx.fillText(q[0], lx + 30, ly2 + j * 16);
        });
        ctx.setLineDash([]);
        if (sol.mix > 0.3) { ctx.fillStyle = T.figRed; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText('섭동 전개가 위험한 영역', R.x + R.w - 6, R.y + R.h - 8); }
      }
      api.onResize(draw);
      draw();
    },
  };
  def._calc = { solve: solve };
  Sims.register('mj-perturbation-vs-exact', def);
})();
