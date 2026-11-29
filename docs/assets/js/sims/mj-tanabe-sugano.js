/* 무기화학 8: 다나베–스가노 도표 탐색기 — d²~d⁸ 팔면체의 모든 상태를 리간드장 행렬(행렬식 기저)의 대각화로 계산 */
(function () {
  // 실수 d 오비탈 [xy, xz, yz, x²−y², z²] 의 2전자 적분 <pq|rs> = cb·B + cc·C (A 는 모든 상태에 같은 값이라 뺐다)
  var GI = [[0,4.0,3.0],[6,3.0,1.0],[12,3.0,1.0],[18,0.0,1.0],[24,4.0,1.0],[26,-2.0,1.0],[30,3.0,1.0],[38,3.0,-0.0],[39,1.73205081,-0.0],[47,-3.46410162,0.0],[52,-2.0,1.0],[58,-3.0,0.0],[59,1.73205081,-0.0],[60,3.0,1.0],[71,-3.46410162,0.0],[78,4.0,1.0],[82,-3.0,0.0],[86,3.0,0.0],[90,0.0,1.0],[104,-4.0,1.0],[107,1.73205081,-0.0],[111,1.73205081,-0.0],[120,4.0,1.0],[126,3.0,1.0],[130,-2.0,1.0],[139,-3.46410162,0.0],[142,3.0,-0.0],[147,1.73205081,-0.0],[150,3.0,1.0],[156,4.0,3.0],[162,3.0,1.0],[168,3.0,1.0],[169,1.73205081,-0.0],[173,1.73205081,-0.0],[174,1.0,1.0],[178,-3.0,0.0],[179,1.73205081,-0.0],[182,-2.0,1.0],[186,3.0,1.0],[190,3.0,0.0],[195,1.73205081,-0.0],[202,-3.0,0.0],[208,-2.0,1.0],[209,-3.46410162,0.0],[216,3.0,1.0],[221,1.73205081,-0.0],[227,1.73205081,-0.0],[233,-3.46410162,0.0],[234,2.0,1.0],[235,-3.46410162,0.0],[241,1.73205081,-0.0],[246,1.0,1.0],[252,3.0,1.0],[259,-3.46410162,0.0],[260,-2.0,1.0],[266,-3.0,0.0],[271,1.73205081,-0.0],[278,3.0,0.0],[279,1.73205081,-0.0],[282,3.0,1.0],[286,-2.0,1.0],[290,-3.0,0.0],[295,1.73205081,-0.0],[300,3.0,1.0],[306,3.0,1.0],[312,4.0,3.0],[318,3.0,1.0],[319,-1.73205081,0.0],[323,-1.73205081,0.0],[324,1.0,1.0],[326,3.0,-0.0],[338,-2.0,1.0],[339,3.46410162,-0.0],[342,3.0,1.0],[347,-1.73205081,0.0],[351,1.73205081,-0.0],[355,-3.46410162,0.0],[363,3.46410162,-0.0],[364,2.0,1.0],[367,-1.73205081,0.0],[372,1.0,1.0],[378,0.0,1.0],[382,3.0,0.0],[386,-3.0,0.0],[390,4.0,1.0],[408,3.0,1.0],[409,1.73205081,-0.0],[410,-3.0,0.0],[416,-2.0,1.0],[421,-3.46410162,0.0],[430,3.0,-0.0],[438,3.0,1.0],[439,-1.73205081,0.0],[442,-2.0,1.0],[447,3.46410162,-0.0],[450,0.0,1.0],[456,3.0,1.0],[462,3.0,1.0],[468,4.0,3.0],[474,4.0,1.0],[481,1.73205081,-0.0],[487,-1.73205081,0.0],[494,-4.0,1.0],[498,4.0,1.0],[504,4.0,1.0],[507,1.73205081,-0.0],[511,1.73205081,-0.0],[520,-4.0,1.0],[527,-3.46410162,0.0],[533,1.73205081,-0.0],[534,1.0,1.0],[535,1.73205081,-0.0],[541,-3.46410162,0.0],[546,2.0,1.0],[551,-3.46410162,0.0],[555,1.73205081,-0.0],[563,-1.73205081,0.0],[564,1.0,1.0],[567,3.46410162,-0.0],[572,2.0,1.0],[581,1.73205081,-0.0],[587,-1.73205081,0.0],[594,4.0,1.0],[598,-4.0,1.0],[600,4.0,1.0],[606,1.0,1.0],[612,1.0,1.0],[618,4.0,1.0],[624,4.0,3.0]];
  var gB = new Float64Array(625), gC = new Float64Array(625);
  GI.forEach(function (e) { gB[e[0]] = e[1]; gC[e[0]] = e[2]; });
  var CF = [-4, -4, -4, 6, 6];                        // Dq 단위 결정장(t2g −4, eg +6)
  var C4 = [[0, -1], [2, 1], [1, -1], [3, -1], [4, 1]]; // z축 90° 회전: 오비탈 → (오비탈, 부호)
  var LAB = { '1,1': 'A₁g', '1,-1': 'A₂g', '2,0': 'Eg', '3,1': 'T₁g', '3,-1': 'T₂g' };
  var CB0 = { 2: 4.42, 3: 4.5, 4: 4.61, 5: 4.48, 6: 4.8, 7: 4.63, 8: 4.71 };

  function sortSign(a) {
    var s = 1, i, j, t;
    for (i = 0; i < a.length; i++) for (j = 0; j < a.length - 1 - i; j++) if (a[j] > a[j + 1]) { t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; s = -s; }
    return s;
  }
  function key(a) { var k = 0; for (var i = 0; i < a.length; i++) k |= 1 << a[i]; return k; }
  function buildSys(n) {
    var msx2 = n % 2, D = [], idx = {}, i, j;
    (function rec(start, cur) {
      if (cur.length === n) {
        var na = 0; cur.forEach(function (s) { if (s < 5) na++; });
        if (na - (n - na) === msx2) { idx[key(cur)] = D.length; D.push(cur.slice()); }
        return;
      }
      for (var s = start; s < 10; s++) { cur.push(s); rec(s + 1, cur); cur.pop(); }
    })(0, []);
    var N = D.length, Hd = new Float64Array(N * N), HB = new Float64Array(N * N), HC = new Float64Array(N * N);
    var S2 = [], perm = new Int32Array(N), sgn = new Int8Array(N);
    function orb(s) { return s % 5; } function sp(s) { return s < 5 ? 0 : 1; }
    function g(a, b, c, d, T) { if (sp(a) !== sp(c) || sp(b) !== sp(d)) return 0; return T[orb(a) * 125 + orb(b) * 25 + orb(c) * 5 + orb(d)]; }
    for (i = 0; i < N; i++) {
      var d = D[i], occ = {}, vir = [], a, b, r, t, p, q, u, w;
      d.forEach(function (s) { occ[s] = 1; });
      for (a = 0; a < 10; a++) if (!occ[a]) vir.push(a);
      var e = 0, eb = 0, ec = 0;
      for (p = 0; p < n; p++) {
        e += CF[orb(d[p])];
        for (q = p + 1; q < n; q++) { a = d[p]; b = d[q]; eb += g(a, b, a, b, gB) - g(a, b, b, a, gB); ec += g(a, b, a, b, gC) - g(a, b, b, a, gC); }
      }
      Hd[i * N + i] = e; HB[i * N + i] = eb; HC[i * N + i] = ec;
      for (p = 0; p < n; p++) for (u = 0; u < vir.length; u++) {
        a = d[p]; r = vir[u];
        var nw = d.slice(); nw[p] = r; var s1 = sortSign(nw); j = idx[key(nw)];
        if (j === undefined || j <= i) continue;
        var vb = 0, vc = 0;
        for (q = 0; q < n; q++) { if (q === p) continue; b = d[q]; vb += g(a, b, r, b, gB) - g(a, b, b, r, gB); vc += g(a, b, r, b, gC) - g(a, b, b, r, gC); }
        HB[i * N + j] = HB[j * N + i] = s1 * vb; HC[i * N + j] = HC[j * N + i] = s1 * vc;
      }
      for (p = 0; p < n; p++) for (q = p + 1; q < n; q++) for (u = 0; u < vir.length; u++) for (w = u + 1; w < vir.length; w++) {
        a = d[p]; b = d[q]; r = vir[u]; t = vir[w];
        var nw2 = d.slice(); nw2[p] = r; nw2[q] = t; var s2 = sortSign(nw2); j = idx[key(nw2)];
        if (j === undefined || j <= i) continue;
        HB[i * N + j] = HB[j * N + i] = s2 * (g(a, b, r, t, gB) - g(a, b, t, r, gB));
        HC[i * N + j] = HC[j * N + i] = s2 * (g(a, b, r, t, gC) - g(a, b, t, r, gC));
      }
      // S² = S−S+ + Sz² + Sz
      var ms = msx2 / 2; S2.push([i, i, ms * ms + ms]);
      d.forEach(function (bb, pb) {
        if (sp(bb) !== 1 || occ[orb(bb)]) return;
        var d1 = d.slice(); d1[pb] = orb(bb); var sA = sortSign(d1), o1 = {};
        d1.forEach(function (s) { o1[s] = 1; });
        d1.forEach(function (aa, pa) {
          if (sp(aa) !== 0 || o1[aa + 5]) return;
          var d2 = d1.slice(); d2[pa] = aa + 5; var sB = sortSign(d2), jj = idx[key(d2)];
          if (jj !== undefined) S2.push([jj, i, sA * sB]);
        });
      });
      var nr = [], sr = 1;
      d.forEach(function (s) { var m = C4[orb(s)]; nr.push(m[0] + 5 * sp(s)); sr *= m[1]; });
      sr *= sortSign(nr); perm[i] = idx[key(nr)]; sgn[i] = sr;
    }
    return { N: N, Hd: Hd, HB: HB, HC: HC, S2: S2, perm: perm, sgn: sgn };
  }
  // 대칭 행렬 고윳값·고유 벡터 (JAMA 의 tred2 + tql2)
  function eig(A, n) {
    var V = [], d = new Float64Array(n), e = new Float64Array(n), i, j, k, f, g, h, hh, scale;
    for (i = 0; i < n; i++) { V.push(new Float64Array(n)); for (j = 0; j < n; j++) V[i][j] = A[i * n + j]; }
    for (j = 0; j < n; j++) d[j] = V[n - 1][j];
    for (i = n - 1; i > 0; i--) {
      scale = 0; h = 0;
      for (k = 0; k < i; k++) scale += Math.abs(d[k]);
      if (scale === 0) {
        e[i] = d[i - 1];
        for (j = 0; j < i; j++) { d[j] = V[i - 1][j]; V[i][j] = 0; V[j][i] = 0; }
      } else {
        for (k = 0; k < i; k++) { d[k] /= scale; h += d[k] * d[k]; }
        f = d[i - 1]; g = Math.sqrt(h); if (f > 0) g = -g;
        e[i] = scale * g; h -= f * g; d[i - 1] = f - g;
        for (j = 0; j < i; j++) e[j] = 0;
        for (j = 0; j < i; j++) {
          f = d[j]; V[j][i] = f; g = e[j] + V[j][j] * f;
          for (k = j + 1; k <= i - 1; k++) { g += V[k][j] * d[k]; e[k] += V[k][j] * f; }
          e[j] = g;
        }
        f = 0;
        for (j = 0; j < i; j++) { e[j] /= h; f += e[j] * d[j]; }
        hh = f / (h + h);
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
      V[n - 1][i] = V[i][i]; V[i][i] = 1; h = d[i + 1];
      if (h !== 0) {
        for (k = 0; k <= i; k++) d[k] = V[k][i + 1] / h;
        for (j = 0; j <= i; j++) {
          g = 0; for (k = 0; k <= i; k++) g += V[k][i + 1] * V[k][j];
          for (k = 0; k <= i; k++) V[k][j] -= g * d[k];
        }
      }
      for (k = 0; k <= i; k++) V[k][i + 1] = 0;
    }
    for (j = 0; j < n; j++) { d[j] = V[n - 1][j]; V[n - 1][j] = 0; }
    V[n - 1][n - 1] = 1; e[0] = 0;
    for (i = 1; i < n; i++) e[i - 1] = e[i];
    e[n - 1] = 0;
    var ff = 0, tst1 = 0, EPS = Math.pow(2, -52), l, m, p, r, c, c2, c3, el1, s, s2, dl1, iter;
    for (l = 0; l < n; l++) {
      tst1 = Math.max(tst1, Math.abs(d[l]) + Math.abs(e[l]));
      m = l; while (m < n) { if (Math.abs(e[m]) <= EPS * tst1) break; m++; }
      if (m > l) {
        iter = 0;
        do {
          iter++;
          g = d[l]; p = (d[l + 1] - g) / (2 * e[l]); r = Math.hypot(p, 1); if (p < 0) r = -r;
          d[l] = e[l] / (p + r); d[l + 1] = e[l] * (p + r); dl1 = d[l + 1]; h = g - d[l];
          for (i = l + 2; i < n; i++) d[i] -= h;
          ff += h;
          p = d[m]; c = 1; c2 = c; c3 = c; el1 = e[l + 1]; s = 0; s2 = 0;
          for (i = m - 1; i >= l; i--) {
            c3 = c2; c2 = c; s2 = s;
            g = c * e[i]; h = c * p; r = Math.hypot(p, e[i]); e[i + 1] = s * r; s = e[i] / r; c = p / r;
            p = c * d[i] - s * g; d[i + 1] = h + s * (c * g + s * d[i]);
            for (k = 0; k < n; k++) { h = V[k][i + 1]; V[k][i + 1] = s * V[k][i] + c * h; V[k][i] = c * V[k][i] - s * h; }
          }
          p = -s * s2 * c3 * el1 * e[l] / dl1; e[l] = s * p; d[l] = c * p;
        } while (Math.abs(e[l]) > EPS * tst1 && iter < 60);
      }
      d[l] = d[l] + ff; e[l] = 0;
    }
    var ord = []; for (i = 0; i < n; i++) ord.push(i);
    ord.sort(function (a, b) { return d[a] - d[b]; });
    return { w: ord.map(function (i) { return d[i]; }), vec: function (q) { var o = ord[q], v = new Float64Array(n); for (var k = 0; k < n; k++) v[k] = V[k][o]; return v; } };
  }
  var SYS = {};
  function states(n, x, CB) {
    var S = SYS[n] || (SYS[n] = buildSys(n)), N = S.N, H = new Float64Array(N * N), Dq = x / 10, i;
    for (i = 0; i < N * N; i++) H[i] = Dq * S.Hd[i] + S.HB[i] + CB * S.HC[i];
    var E = eig(H, N), out = [], q = 0, bad = false;
    while (q < N) {
      var r = q; while (r + 1 < N && Math.abs(E.w[r + 1] - E.w[q]) < 1e-6) r++;
      var s2 = 0, ch = 0, deg = r - q + 1;
      for (var k = q; k <= r; k++) {
        var v = E.vec(k);
        S.S2.forEach(function (t) { s2 += v[t[0]] * t[2] * v[t[1]]; });
        for (i = 0; i < N; i++) ch += v[S.perm[i]] * S.sgn[i] * v[i];
      }
      s2 /= deg;
      var Sv = Math.round(-1 + Math.sqrt(1 + 4 * s2)) / 2, lab = LAB[deg + ',' + Math.round(ch)];
      if (!lab) bad = true;
      out.push({ E: E.w[q], S: Math.round(2 * ((-1 + Math.sqrt(1 + 4 * s2)) / 2)) / 2, sym: lab });
      q = r + 1;
    }
    if (bad) return null;
    var e0 = out[0].E; out.forEach(function (o) { o.E -= e0; });
    return out;
  }
  // 닫힌 식: d², d³, d⁸ 의 스핀 허용 띠 세 개 (E/B, 바닥 기준)
  function closed(n, x) {
    var r, g;
    if (n === 3 || n === 8) {
      r = Math.sqrt(Math.pow(15 - 0.6 * x, 2) / 4 + 0.16 * x * x);
      return [x, 1.2 * x + (0.6 * x + 15) / 2 - r, 1.2 * x + (0.6 * x + 15) / 2 + r];
    }
    if (n === 2) {
      r = Math.sqrt(Math.pow(15 + 0.6 * x, 2) / 4 + 0.16 * x * x); g = (-0.6 * x + 15) / 2 - r;
      return [0.2 * x - g, (-0.6 * x + 15) / 2 + r - g, 1.2 * x - g];
    }
    return null;
  }
  var ENGINE = { states: states, closed: closed, CB0: CB0 };

  var SUPN = { 0: '¹', 0.5: '²', 1: '³', 1.5: '⁴', 2: '⁵', 2.5: '⁶' };
  var DN = ['', '', 'd²', 'd³', 'd⁴', 'd⁵', 'd⁶', 'd⁷', 'd⁸'];
  // CIE 1931 등색 함수(와이먼–슬론–셜리 다중 가우스 어림)
  function gp(l, m, s1, s2) { var t = (l - m) / (l < m ? s1 : s2); return Math.exp(-0.5 * t * t); }
  function cmf(l) {
    return [1.056 * gp(l, 599.8, 37.9, 31.0) + 0.362 * gp(l, 442.0, 16.0, 26.7) - 0.065 * gp(l, 501.1, 20.4, 26.2),
      0.821 * gp(l, 568.8, 46.9, 40.5) + 0.286 * gp(l, 530.9, 16.3, 31.1),
      1.217 * gp(l, 437.0, 11.8, 36.0) + 0.681 * gp(l, 459.0, 26.0, 13.8)];
  }
  function gam(c) { c = Math.max(0, Math.min(1, c)); return Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055)); }

  Sims.register('mj-tanabe-sugano', {
    title: '다나베–스가노 도표 탐색기 — 띠 위치에서 Δo와 B 읽기',
    caption: 'd 전자 수와 C/B를 고르고, 도표 위를 끌거나 Δo/B 슬라이더로 세로선을 옮겨 보자. 세로선이 각 상태 선과 만나는 높이 E/B에 B를 곱한 값이 흡수 파수이며, 아래 칸은 그 띠들로 합성한 흡수 스펙트럼(스핀 허용 띠는 넓고 진하게, 스핀 금지 띠는 가늘고 약하게)과 남는 빛의 색이다. ' +
      '‘띠 비로 찾기’에 관측한 두 스핀 허용 띠 ν₁, ν₂를 넣으면 높이 비가 ν₂/ν₁인 Δo/B를 찾아 B = ν₁/(E₁/B)와 Δo를 구한다. 곡선은 dⁿ 전자 배치 전체의 리간드장 행렬(결정장 Dq와 라카 B, C)을 대각화해 계산했고(d², d³, d⁸의 스핀 허용 띠는 2×2 닫힌 식), 굵은 선은 바닥 상태와 스핀 다중도가 같은 상태이다. ' +
      '스핀–궤도 결합과 얀–텔러 뒤틀림은 넣지 않았고, 띠 너비·세기와 색은 어림이다.',
    init: function (api) {
      var st = { n: 3, CB: 4.5, x: 17400 / 729, B: 729, cache: null }, tmr = 0;
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.78; }, label: '다나베–스가노 도표와 합성 흡수 스펙트럼' });
      var ctx = cv.ctx;
      var rG = api.readout('바닥 상태 '), rP = api.readout('Δo, B '), rB = api.readout('스핀 허용 띠 '), rM = api.readout('찾기 결과 ');
      rM.set('—');
      var gN = api.group(), nb = [];
      [2, 3, 4, 5, 6, 7, 8].forEach(function (n) { nb.push(api.button(DN[n], function () { setN(n); }, { toggle: true, pressed: n === st.n, parent: gN })); });
      var sCB = api.slider({ id: 'mj-tanabe-sugano-cb', label: 'C/B', min: 3.5, max: 5.5, step: 0.01, value: st.CB, format: function (v) { return v.toFixed(2); },
        onInput: function (v) { st.CB = v; clearTimeout(tmr); if (!st.cache) draw(); else { draw(); tmr = setTimeout(function () { st.cache = null; draw(); }, 160); } } });
      var sX = api.slider({ id: 'mj-tanabe-sugano-x', label: 'Δo/B', min: 0, max: 40, step: 0.05, value: st.x, format: function (v) { return v.toFixed(1); },
        onInput: function (v) { st.x = v; draw(); } });
      var sB = api.slider({ id: 'mj-tanabe-sugano-b', label: 'B', min: 400, max: 1200, step: 1, value: st.B, format: function (v) { return v + ' cm⁻¹'; },
        onInput: function (v) { st.B = v; draw(); } });
      var gA = api.group();
      function numIn(id, lab, val) {
        var l = api.el('label'); l.setAttribute('for', id); l.textContent = lab + ' ';
        var i = api.el('input'); i.type = 'number'; i.id = id; i.value = val; i.step = '10'; i.min = '1000'; i.max = '60000'; i.style.width = '6.5em';
        l.appendChild(i); gA.appendChild(l); return i;
      }
      var in1 = numIn('mj-tanabe-sugano-n1', 'ν₁ (cm⁻¹)', 17400), in2 = numIn('mj-tanabe-sugano-n2', 'ν₂', 24600);
      api.button('띠 비로 찾기', fit, { parent: gA, primary: true });

      function setN(n) {
        st.n = n; st.cache = null; nb.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i + 2 === n)); });
        sCB.set(CB0[n]); clearTimeout(tmr); st.cache = null; draw();
      }
      // 격자 위에서 모든 상태를 계산해 둔다
      function compute() {
        var xs = [0.02], k, curves = {}, gS = [], allowed = [];
        for (k = 0.5; k <= 40.001; k += 0.5) xs.push(k);
        xs.forEach(function (x, ix) {
          var s = states(st.n, x, st.CB);
          if (!s) s = states(st.n, x + 1e-3, st.CB);
          var cnt = {};
          gS.push(s[0].S);
          s.forEach(function (o) {
            var kk = o.S + o.sym, c = cnt[kk] || 0; cnt[kk] = c + 1;
            var id = kk + '#' + c;
            (curves[id] = curves[id] || { S: o.S, sym: o.sym, i: c, pts: [] }).pts.push([x, o.E]);
          });
        });
        // 바닥 다중도가 바뀌는 곳(d⁴~d⁷)
        var cross = null;
        for (k = 1; k < xs.length; k++) if (gS[k] !== gS[k - 1]) {
          // 두 바닥 후보의 에너지 차가 0 이 되는 곳을 선형 보간
          cross = (xs[k - 1] + xs[k]) / 2;
          var lo = xs[k - 1], hi = xs[k];
          for (var it = 0; it < 30; it++) { var mid = (lo + hi) / 2, sm = states(st.n, mid, st.CB) || states(st.n, mid + 1e-4, st.CB); if (sm[0].S === gS[k - 1]) lo = mid; else hi = mid; }
          cross = (lo + hi) / 2;
        }
        return { xs: xs, curves: curves, gS: gS, cross: cross };
      }
      function at(x) {   // 세로선 위치의 상태들(정확히 계산)
        var s = states(st.n, x, st.CB) || states(st.n, x + 1e-4, st.CB);
        var gs = s[0].S, al = s.filter(function (o, i) { return i > 0 && o.S === gs; });
        var cl = closed(st.n, x);
        if (cl) { al = al.slice(); for (var i = 0; i < Math.min(3, al.length); i++) al[i] = { E: cl[i], S: al[i].S, sym: al[i].sym }; al.sort(function (a, b) { return a.E - b.E; }); }
        return { all: s, ground: s[0], allowed: al };
      }
      function ratioAt(x) {
        var cl = closed(st.n, x);
        if (cl) return { r: cl[1] / cl[0], e1: cl[0] };
        var a = at(x).allowed; if (a.length < 2) return null;
        return { r: a[1].E / a[0].E, e1: a[0].E };
      }
      function fit() {
        var v1 = +in1.value, v2 = +in2.value;
        if (!(v1 > 0 && v2 > v1)) { rM.set('ν₂ > ν₁ > 0 으로 넣으세요'); return; }
        var R = v2 / v1, best = null, prev = null, x;
        var step = closed(st.n, 1) ? 0.02 : 0.25;
        for (x = 0.5; x <= 40; x += step) {
          var q = ratioAt(x); if (!q) { prev = null; continue; }
          if (prev && (prev.q.r - R) * (q.r - R) <= 0) {
            var t = (R - prev.q.r) / (q.r - prev.q.r), xx = prev.x + t * (x - prev.x);
            if (!best) best = xx;
          }
          prev = { x: x, q: q };
        }
        if (best === null) { rM.set('이 dⁿ·C/B 에서는 비 ' + R.toFixed(3) + ' 가 나오지 않음'); return; }
        var e1 = ratioAt(best).e1, B = v1 / e1;
        sX.set(best); sB.set(Math.max(400, Math.min(1200, Math.round(B))));
        st.x = best; st.B = Math.round(B); draw();
        rM.set('ν₂/ν₁ = ' + R.toFixed(3) + ' → Δo/B = ' + best.toFixed(1) + ', B = ' + Math.round(B) + ' cm⁻¹, Δo = ' + fmt(best * B) + ' cm⁻¹' + (B < 400 || B > 1200 ? ' (B 가 슬라이더 범위 밖)' : ''));
      }
      function fmt(v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
      function lab(o) { return SUPN[o.S] + o.sym; }

      var L = {};
      function draw() {
        if (!st.cache) st.cache = compute();
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, C = st.cache;
        ctx.clearRect(0, 0, w, h);
        var f = T.fontBody, fs = narrow ? 11 : 12;
        var Y = st.n === 2 || st.n === 8 || st.n === 7 ? 80 : 70;
        var px0 = 44, px1 = w - (narrow ? 58 : 74), py0 = 14, py1 = h * (narrow ? 0.6 : 0.64);
        L = { px0: px0, px1: px1, py0: py0, py1: py1 };
        var sx = function (x) { return px0 + (px1 - px0) * x / 40; }, sy = function (e) { return py1 - (py1 - py0) * e / Y; };
        ctx.font = fs + 'px ' + f; ctx.lineWidth = 1;
        ctx.strokeStyle = T.figLine; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        for (var gx = 0; gx <= 40; gx += 5) { ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(sx(gx), py0); ctx.lineTo(sx(gx), py1); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillText(gx, sx(gx), py1 + 14); }
        ctx.textAlign = 'right';
        for (var gy = 0; gy <= Y; gy += 10) { ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(px0, sy(gy)); ctx.lineTo(px1, sy(gy)); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillText(gy, px0 - 4, sy(gy) + 4); }
        ctx.textAlign = 'center'; ctx.fillText('Δo/B', (px0 + px1) / 2, py1 + 28);
        ctx.save(); ctx.translate(12, (py0 + py1) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('E/B', 0, 0); ctx.restore();
        ctx.strokeStyle = T.figMuted; ctx.strokeRect(px0, py0, px1 - px0, py1 - py0);
        if (C.cross) {
          ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(sx(C.cross), py0); ctx.lineTo(sx(C.cross), py1); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.fillText('고스핀', sx(C.cross) - 4, py0 + 14); ctx.textAlign = 'left'; ctx.fillText('저스핀', sx(C.cross) + 4, py0 + 14);
        }
        ctx.save(); ctx.beginPath(); ctx.rect(px0, py0, px1 - px0, py1 - py0); ctx.clip();
        var labs = [];
        Object.keys(C.curves).forEach(function (id) {
          var c = C.curves[id];
          for (var k = 1; k < c.pts.length; k++) {
            var bold = c.S === C.gS[k] && c.S === C.gS[k - 1];
            ctx.strokeStyle = bold ? T.figRed : T.figMuted; ctx.lineWidth = bold ? 2.4 : 0.9; ctx.globalAlpha = bold ? 1 : 0.6;
            ctx.beginPath(); ctx.moveTo(sx(c.pts[k - 1][0]), sy(c.pts[k - 1][1])); ctx.lineTo(sx(c.pts[k][0]), sy(c.pts[k][1])); ctx.stroke();
          }
          ctx.globalAlpha = 1;
          var last = c.pts[c.pts.length - 1];
          if (c.S === C.gS[C.gS.length - 1] && last[1] <= Y && last[1] > 0.01) labs.push([last[1], lab(c), true]);
          else if (last[1] <= Y && c.i === 0 && last[1] > 0.01 && labs.length < 40) labs.push([last[1], lab(c), false]);
        });
        ctx.restore();
        // 오른쪽 이름표(겹치지 않게 아래에서부터 밀어 올림)
        labs.sort(function (a, b) { return a[0] - b[0]; });
        var lastY = 1e9; ctx.textAlign = 'left';
        labs.forEach(function (l) {
          var yy = sy(l[0]) + 4; if (yy > lastY - fs) { if (!l[2]) return; yy = lastY - fs; }
          lastY = yy; ctx.fillStyle = l[2] ? T.figRed : T.figMuted; ctx.font = (l[2] ? 'bold ' : '') + (fs - 1) + 'px ' + f; ctx.fillText(l[1], px1 + 4, yy);
        });
        ctx.font = fs + 'px ' + f;
        // 세로선과 교점
        var A = at(st.x), x = st.x;
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(sx(x), py0); ctx.lineTo(sx(x), py1); ctx.stroke();
        A.allowed.forEach(function (o, i) {
          if (o.E > Y) return;
          ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(sx(x), sy(o.E), 4.5, 0, 7); ctx.fill();
          if (i < 3) { ctx.textAlign = x > 30 ? 'right' : 'left'; ctx.fillText('ν' + '₁₂₃'[i] + ' ' + o.E.toFixed(1), sx(x) + (x > 30 ? -8 : 8), sy(o.E) - 6); }
        });
        rG.set(lab(A.ground) + (A.ground.S === 0 ? ' (반자기성)' : ''));
        rP.set('Δo = ' + fmt(x * st.B) + ' cm⁻¹, B = ' + st.B + ' cm⁻¹');
        rB.set(A.allowed.length ? A.allowed.slice(0, 3).map(function (o, i) { var nu = o.E * st.B; return 'ν' + '₁₂₃'[i] + ' ' + fmt(nu) + ' cm⁻¹ (' + Math.round(1e7 / nu) + ' nm)'; }).join(', ') : '없음 — 스핀 허용 d–d 전이가 없다');
        // 스펙트럼
        var qy0 = py1 + (narrow ? 46 : 44), qy1 = h - 26, qx0 = px0, qx1 = narrow ? px1 : px1 - 90;
        var NU0 = 5000, NU1 = 45000, qx = function (nu) { return qx0 + (qx1 - qx0) * (nu - NU0) / (NU1 - NU0); };
        // 가시광 띠
        for (var lam = 400; lam <= 700; lam += 4) {
          var c3 = cmf(lam), X = c3[0], Yc = c3[1], Z = c3[2];
          var r = 3.2406 * X - 1.5372 * Yc - 0.4986 * Z, g = -0.9689 * X + 1.8758 * Yc + 0.0415 * Z, b = 0.0557 * X - 0.2040 * Yc + 1.0570 * Z, m = Math.max(r, g, b, 1e-6);
          ctx.fillStyle = 'rgb(' + gam(r / m) + ',' + gam(g / m) + ',' + gam(b / m) + ')';
          var a1 = qx(1e7 / lam), a2 = qx(1e7 / (lam + 4)); ctx.fillRect(Math.min(a1, a2), qy1 + 2, Math.abs(a1 - a2) + 1, 6);
        }
        var bands = [];
        A.all.forEach(function (o, i) { if (i === 0) return; var nu = o.E * st.B; var al = o.S === A.ground.S; bands.push({ nu: nu, w: al ? 2800 : 500, a: al ? 1 : 0.06, al: al }); });
        A.allowed.forEach(function (o) { bands.forEach(function (bd) { if (bd.al && Math.abs(bd.nu - o.E * st.B) < 5 * st.B) bd.nu = o.E * st.B; }); });
        function Aof(nu) { var s = 0; bands.forEach(function (bd) { var t = (nu - bd.nu) / bd.w; s += bd.a * Math.exp(-2.7726 * t * t); }); return s; }
        var maxA = 0.3; for (var nu = NU0; nu <= NU1; nu += 100) maxA = Math.max(maxA, Aof(nu));
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.strokeRect(qx0, qy0, qx1 - qx0, qy1 - qy0);
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        [10000, 20000, 30000, 40000].forEach(function (v) { ctx.fillText(fmt(v), qx(v), qy1 + 20); });
        ctx.textAlign = 'left'; ctx.fillText('흡광도(상대) — 파수 cm⁻¹', qx0 + 4, qy0 + 13);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath();
        for (nu = NU0; nu <= NU1; nu += 100) { var yy = qy1 - (qy1 - qy0 - 18) * Aof(nu) / maxA; if (nu === NU0) ctx.moveTo(qx(nu), yy); else ctx.lineTo(qx(nu), yy); }
        ctx.stroke();
        // 남는 빛의 색: 스핀 허용 띠 최대 흡광도를 1 로 둔 투과 스펙트럼 × 등색 함수
        var XYZ = [0, 0, 0], W = [0, 0, 0], peak = 0;
        bands.forEach(function (bd) { if (bd.al) peak = Math.max(peak, Aof(bd.nu)); }); if (!peak) peak = 1;
        for (lam = 380; lam <= 780; lam += 5) { var cm = cmf(lam), tr = Math.pow(10, -Aof(1e7 / lam) / peak); for (var j = 0; j < 3; j++) { XYZ[j] += cm[j] * tr; W[j] += cm[j]; } }
        var Xn = XYZ[0] / W[1], Yn = XYZ[1] / W[1], Zn = XYZ[2] / W[1];
        var col = 'rgb(' + gam(3.2406 * Xn - 1.5372 * Yn - 0.4986 * Zn) + ',' + gam(-0.9689 * Xn + 1.8758 * Yn + 0.0415 * Zn) + ',' + gam(0.0557 * Xn - 0.2040 * Yn + 1.0570 * Zn) + ')';
        var bx = narrow ? qx1 - 44 : qx1 + 20, by = narrow ? qy0 + 4 : qy0 + 8, bs = narrow ? 40 : 60;
        ctx.fillStyle = col; ctx.fillRect(bx, by, bs, bs); ctx.strokeStyle = T.figInk; ctx.strokeRect(bx, by, bs, bs);
        if (!narrow) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText('예상 색', bx + bs / 2, by + bs + 15); ctx.fillText('(투과광)', bx + bs / 2, by + bs + 29); }
      }
      function pick(ev) {
        var r = cv.canvas.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top;
        if (my < L.py0 || my > L.py1 || mx < L.px0 - 6 || mx > L.px1 + 6) return false;
        var x = Math.max(0, Math.min(40, (mx - L.px0) / (L.px1 - L.px0) * 40));
        sX.set(Math.round(x / 0.05) * 0.05); return true;
      }
      var drag = false;
      cv.canvas.addEventListener('pointerdown', function (e) { if (pick(e)) { drag = true; cv.canvas.setPointerCapture(e.pointerId); e.preventDefault(); } });
      cv.canvas.addEventListener('pointermove', function (e) { if (drag) pick(e); });
      cv.canvas.addEventListener('pointerup', function () { drag = false; });
      cv.canvas.style.touchAction = 'pan-y';
      api.onResize(draw);
      draw();
    },
    _engine: ENGINE,
  });
})();
