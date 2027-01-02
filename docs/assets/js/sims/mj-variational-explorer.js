/* 양자역학 10 변분 원리와 WKB 근사: 변분 원리 탐색기 — 퍼텐셜과 시험 함수 족을 고르고 매개변수 b 를 바꾸며 E(b) 가 정확한 준위 아래로 내려가지 않음, 최적점의 비리얼 비, 겹침을 본다 */
Sims.register('mj-variational-explorer', {
  title: '변분 원리 탐색기 — 어떤 b 에서도 E(b) 는 참값 위에 있다',
  caption: '퍼텐셜과 시험 함수 족을 고르고 매개변수 b 를 움직여 보자. 왼쪽(좁은 화면에서는 위)은 퍼텐셜(가는 선)과 정확한 상태(회색 칠), 현재 시험 함수(파랑)를 기준 준위 높이에 겹친 것이고(파동 함수 높이는 임의 단위), 오른쪽(아래)은 E(b) 곡선과 정확한 준위(점선)이다. 곡선은 어떤 b 에서도 점선 아래로 내려가지 않는다. 짝 퍼텐셜에서 홀 함수 x e^(−bx²) 는 바닥 상태와 직교하므로 E₁ 과 비교하고, 대칭이 없는 모스 퍼텐셜에서는 E₀ 의 상한일 뿐이다. 동차 퍼텐셜(진동자 n = 2, 델타와 수소 n = −1)에서는 최적점에서 비리얼 비 2⟨T⟩/(n⟨V⟩) 가 1 이 된다. 단위는 ħ = m = 1(진동자 ω = 1, 델타 세기 λ = 1, 네모 우물 너비 2, 모스 D = 8·α = 1), 수소는 원자 단위이며 기댓값은 격자 적분으로 계산했다.',
  init: function (api) {
    var PI = Math.PI;
    var POT = [
      { key: 'ho', n: '조화 진동자', deg: 2, xr: [-4.5, 4.5], grid: [-9, 9, 3601], br: { g: [0.05, 8], e: [0.15, 10], o: [0.05, 8] }, scale: 1, vr: [-0.3, 3.2] },
      { key: 'delta', n: '델타 우물', deg: -1, xr: [-5, 5], grid: [-14, 14, 5601], br: { g: [0.03, 12], e: [0.08, 12], o: [0.03, 8] }, scale: 0.6, vr: [-1.1, 1.4] },
      { key: 'well', n: '네모 우물', deg: null, xr: [-4, 4], grid: [-12, 12, 3601], br: { g: [0.02, 12], e: [0.06, 14], o: [0.02, 12] }, scale: 1, vr: null },
      { key: 'morse', n: '모스', deg: null, xr: [-1.6, 5], grid: [-15, 12, 5401], br: { g: [0.3, 30], e: [1.3, 30], o: [0.3, 30] }, scale: 4, vr: [-0.6, 11] },
      { key: 'h', n: '수소 (지름)', deg: -1, xr: [0, 14], grid: [0, 45, 4501], br: { g: [0.02, 4], e: [0.12, 6], o: [0.01, 2] }, scale: 0.5, vr: [-1.3, 0.35] },
    ];
    var FAM = [{ k: 'g', n: '가우스 e^(−bx²)' }, { k: 'e', n: '지수 e^(−b|x|)' }, { k: 'o', n: '홀 x e^(−bx²)' }];
    var FAMH = ['가우스 e^(−br²)', '지수 e^(−br)', 'l = 1: z e^(−br²)'];
    var MD = 8, MA = 1;                       // 모스 D, α
    var st = { p: 0, f: 0, lb: Math.log10(0.8), V0: 4 };

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.32 : 0.5; }, label: '퍼텐셜과 시험 함수, 그리고 매개변수 b 에 따른 변분 에너지 E(b) 곡선' });
    var ctx = cv.ctx;
    var rE = api.readout('E(b) ');
    var rTV = api.readout('⟨T⟩, ⟨V⟩ ');
    var rVir = api.readout('비리얼 비 2⟨T⟩/(n⟨V⟩) ');
    var rOv = api.readout('겹침 ');

    var g1 = api.group();
    var pb = POT.map(function (q, i) { return api.button(q.n, function () { setPot(i); }, { toggle: true, pressed: i === 0, parent: g1 }); });
    var g2 = api.group();
    var fb = FAM.map(function (q, i) { return api.button(q.n, function () { setFam(i); }, { toggle: true, pressed: i === 0, parent: g2 }); });
    var sB = api.slider({ id: 'mj-variational-explorer-b', label: '매개변수 b (로그 눈금)', min: -2, max: 1.5, step: 0.005, value: st.lb,
      format: function (v) { return fmtN(Math.pow(10, v)); }, onInput: function (v) { st.lb = v; draw(); } });
    var sV = api.slider({ id: 'mj-variational-explorer-v0', label: '네모 우물 깊이 V₀', min: 0.5, max: 10, step: 0.1, value: st.V0,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.V0 = v; if (POT[st.p].key === 'well') { prep(); draw(); } } });
    api.button('최적 b 로', function () { var m = cur.bmin; sB.set(Math.log10(m)); }, {});

    function fmtN(v) { var a = Math.abs(v); if (a !== 0 && (a < 0.01 || a >= 1000)) return v.toExponential(2).replace('e', '×10^').replace('+', ''); return v.toPrecision(a >= 1 ? 4 : 3); }
    function sgnStr(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }

    // ── 격자와 적분 ──
    var G = null;     // { x[], h, n }
    function makeGrid(q) { var a = q.grid[0], b = q.grid[1], n = q.grid[2], x = new Float64Array(n), h = (b - a) / (n - 1); for (var i = 0; i < n; i++) x[i] = a + i * h; return { x: x, h: h, n: n }; }
    function trap(f, G) { var s = 0, n = G.n; for (var i = 0; i < n; i++) s += (i === 0 || i === n - 1 ? 0.5 : 1) * f[i]; return s * G.h; }

    // 시험 함수: ψ, ψ′ (또는 u, u′) 와 ln|ψ| (모스의 퍼텐셜 항을 로그로 계산)
    function trial(fk, b, x, isH) {
      var r, e;
      if (isH) {
        if (fk === 'g') { e = Math.exp(-b * x * x); return [x * e, (1 - 2 * b * x * x) * e]; }
        if (fk === 'e') { e = Math.exp(-b * x); return [x * e, (1 - b * x) * e]; }
        e = Math.exp(-b * x * x); return [x * x * e, (2 * x - 2 * b * x * x * x) * e];
      }
      if (fk === 'g') { e = Math.exp(-b * x * x); return [e, -2 * b * x * e]; }
      if (fk === 'e') { e = Math.exp(-b * Math.abs(x)); return [e, -b * (x < 0 ? -1 : 1) * e]; }   // 꺾인 점에서도 |ψ′| = b (사다리꼴 적분의 오차를 막는다)
      e = Math.exp(-b * x * x); return [x * e, (1 - 2 * b * x * x) * e];
    }
    function lnTrial2(fk, b, x) {   // ln ψ² (1차원)
      if (fk === 'g') return -2 * b * x * x;
      if (fk === 'e') return -2 * b * Math.abs(x);
      return x === 0 ? -1e300 : Math.log(x * x) - 2 * b * x * x;
    }
    function Vof(q, x) {
      if (q.key === 'ho') return 0.5 * x * x;
      if (q.key === 'well') { var ax = Math.abs(x); return Math.abs(ax - 1) < 1e-9 ? -st.V0 / 2 : (ax < 1 ? -st.V0 : 0); }
      if (q.key === 'morse') { var t = 1 - Math.exp(-MA * x); return MD * t * t; }
      if (q.key === 'h') return x > 0 ? -1 / x : -1e9;
      return 0;
    }
    // 기댓값 ⟨T⟩, ⟨V⟩
    function expect(q, fk, b) {
      var n = G.n, x = G.x, A = new Float64Array(n), B = new Float64Array(n), C = new Float64Array(n), isH = q.key === 'h', l = (isH && fk === 'o') ? 1 : 0;
      for (var i = 0; i < n; i++) {
        var t = trial(fk, b, x[i], isH), u = t[0], up = t[1];
        A[i] = u * u; B[i] = up * up;
        if (isH) { C[i] = x[i] > 0 ? -u * u / x[i] : 0; if (l && x[i] > 0) B[i] += 2 * u * u / (x[i] * x[i]); }
        else if (q.key === 'morse') { var s = 1 - Math.exp(-MA * x[i]); C[i] = s === 0 ? 0 : MD * Math.exp(Math.log(s * s) + lnTrial2(fk, b, x[i])); }
        else if (q.key !== 'delta') C[i] = Vof(q, x[i]) * u * u;
      }
      var N = trap(A, G), T = 0.5 * trap(B, G) / N, V;
      if (q.key === 'delta') { var p0 = trial(fk, b, 0, false)[0]; V = -1 * p0 * p0 / N; }
      else V = trap(C, G) / N;
      return { T: T, V: V, E: T + V, N: N };
    }

    // ── 정확한 상태 ──
    function eigTri(d, e, k) {      // 대칭 삼중 대각(비대각 상수 e)의 가장 낮은 k 개 고유값 (스투름 이분법)
      var n = d.length, lo = Infinity, hi = -Infinity, out = [];
      for (var i = 0; i < n; i++) { lo = Math.min(lo, d[i] - 2 * Math.abs(e)); hi = Math.max(hi, d[i] + 2 * Math.abs(e)); }
      function count(x) { var c = 0, qv = d[0] - x; if (qv < 0) c++; for (var i = 1; i < n; i++) { qv = d[i] - x - e * e / (qv === 0 ? 1e-300 : qv); if (qv < 0) c++; } return c; }
      for (var j = 0; j < k; j++) { var a = lo, b = hi; for (var it = 0; it < 64; it++) { var m = 0.5 * (a + b); if (count(m) > j) b = m; else a = m; } out.push(0.5 * (a + b)); }
      return out;
    }
    function eigVec(d, e, lam) {    // 역반복(토마스 알고리즘)
      var n = d.length, v = new Float64Array(n), cp = new Float64Array(n), dp = new Float64Array(n);
      for (var i = 0; i < n; i++) v[i] = 1;
      for (var it = 0; it < 3; it++) {
        var b0 = d[0] - lam + 1e-12; cp[0] = e / b0; dp[0] = v[0] / b0;
        for (i = 1; i < n; i++) { var den = d[i] - lam + 1e-12 - e * cp[i - 1]; cp[i] = e / den; dp[i] = (v[i] - e * dp[i - 1]) / den; }
        var y = new Float64Array(n); y[n - 1] = dp[n - 1];
        for (i = n - 2; i >= 0; i--) y[i] = dp[i] - cp[i] * y[i + 1];
        var s = 0; for (i = 0; i < n; i++) s += y[i] * y[i]; s = Math.sqrt(s);
        for (i = 0; i < n; i++) v[i] = y[i] / s;
      }
      return v;
    }
    function fdStates(q) {          // 네모 우물·모스: 가운데 영역을 유한 차분으로
      var a = q.key === 'morse' ? -2.5 : -9, b = q.key === 'morse' ? 12 : 9, n = q.key === 'morse' ? 2400 : 2699, h = (b - a) / (n + 1), d = new Float64Array(n), xs = new Float64Array(n);   // 우물: h = 1/150 으로 x = ±1 이 격자점(경계값 −V₀/2)
      for (var i = 0; i < n; i++) { xs[i] = a + (i + 1) * h; d[i] = 1 / (h * h) + Vof(q, xs[i]); }
      var ev = eigTri(d, -0.5 / (h * h), 2);
      return { xs: xs, E: ev, v: ev.map(function (l) { return eigVec(d, -0.5 / (h * h), l); }) };
    }
    function interp(xs, v, x) { if (x <= xs[0] || x >= xs[xs.length - 1]) return 0; var h = xs[1] - xs[0], k = Math.floor((x - xs[0]) / h), t = (x - xs[0]) / h - k; return v[k] * (1 - t) + v[k + 1] * t; }

    var ref = null, cur = null;
    function reference(q, fk) {
      var odd = fk === 'o', x = G.x, n = G.n, ps = new Float64Array(n), E = null, lab = '', note = '';
      if (q.key === 'ho') {
        E = odd ? 1.5 : 0.5; lab = odd ? 'E₁ (정확) = 1.5' : 'E₀ (정확) = 0.5';
        for (var i = 0; i < n; i++) ps[i] = (odd ? x[i] : 1) * Math.exp(-x[i] * x[i] / 2);
      } else if (q.key === 'delta') {
        if (odd) { E = 0; lab = 'E = 0: 연속 상태 문턱'; note = '델타 우물에는 홀 속박 상태가 없다 — E(b) 는 0 위로만'; ps = null; }
        else { E = -0.5; lab = 'E₀ (정확) = −0.5'; for (i = 0; i < n; i++) ps[i] = Math.exp(-Math.abs(x[i])); }
      } else if (q.key === 'h') {
        if (odd) { E = -0.125; lab = 'E(2p) (정확) = −0.125'; for (i = 0; i < n; i++) ps[i] = x[i] * x[i] * Math.exp(-x[i] / 2); }
        else { E = -0.5; lab = 'E(1s) (정확) = −0.5'; for (i = 0; i < n; i++) ps[i] = x[i] * Math.exp(-x[i]); }
      } else {
        var S = fdStates(q), k = 0;
        if (q.key === 'morse') odd = false;
        if (q.key === 'well' && odd) {
          // 둘째 상태가 홀이고 속박 상태인지
          var v1 = S.v[1], m = v1.length, asym = 0, tot = 0;
          for (i = 0; i < m; i++) { asym += Math.abs(v1[i] + v1[m - 1 - i]); tot += Math.abs(v1[i]); }
          if (S.E[1] < -1e-3 && asym < 0.05 * tot) k = 1; else k = -1;
        }
        if (k < 0) { E = 0; lab = 'E = 0: 연속 상태 문턱'; note = '이 깊이에서는 홀 속박 상태가 없다 (V₀ > π²/8 이면 생긴다)'; ps = null; }
        else {
          E = S.E[k];
          lab = (k ? 'E₁' : 'E₀') + ' (정확) = ' + sgnStr(E, 4);
          if (q.key === 'morse' && fk === 'o') note = '모스 퍼텐셜은 짝·홀 대칭이 없어 홀 함수도 E₀ 의 상한일 뿐이다';
          for (i = 0; i < n; i++) ps[i] = interp(S.xs, S.v[k], x[i]);
        }
      }
      if (ps) { var A = new Float64Array(n); for (i = 0; i < n; i++) A[i] = ps[i] * ps[i]; var nn = Math.sqrt(trap(A, G)); for (i = 0; i < n; i++) ps[i] /= nn; }
      return { E: E, psi: ps, lab: lab, note: note };
    }

    function prep() {
      var q = POT[st.p], fk = FAM[st.f].k;
      G = makeGrid(q);
      ref = reference(q, fk);
      var br = q.br[fk], L0 = Math.log10(br[0]), L1 = Math.log10(br[1]), curve = [], emin = Infinity, bmin = br[0];
      for (var i = 0; i <= 150; i++) { var lb = L0 + (L1 - L0) * i / 150, b = Math.pow(10, lb), r = expect(q, fk, b); curve.push([lb, r.E]); if (r.E < emin) { emin = r.E; bmin = b; } }
      // 최소점 다듬기(황금 분할)
      var a = Math.log10(bmin) - (L1 - L0) / 150, c = Math.log10(bmin) + (L1 - L0) / 150;
      for (var it = 0; it < 40; it++) { var m1 = a + 0.382 * (c - a), m2 = a + 0.618 * (c - a); if (expect(q, fk, Math.pow(10, m1)).E < expect(q, fk, Math.pow(10, m2)).E) c = m2; else a = m1; }
      bmin = Math.pow(10, 0.5 * (a + c)); emin = expect(q, fk, bmin).E;
      cur = { curve: curve, L0: L0, L1: L1, emin: emin, bmin: bmin };
      sB.input.min = L0; sB.input.max = L1;
      if (st.lb < L0 || st.lb > L1) { st.lb = Math.min(L1, Math.max(L0, st.lb)); }
      sB.input.value = st.lb;
      sB.input.dispatchEvent(new Event('input'));
    }
    function setPot(i) { st.p = i; pb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); relabel(); sV.input.disabled = POT[i].key !== 'well'; prep(); draw(); }
    function setFam(i) { st.f = i; fb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); prep(); draw(); }
    function relabel() { var isH = POT[st.p].key === 'h'; fb.forEach(function (b, j) { b.textContent = isH ? FAMH[j] : FAM[j].n; }); }

    function draw() {
      if (!cur) return;
      var Tk = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var q = POT[st.p], fk = FAM[st.f].k, b = Math.pow(10, st.lb), r = expect(q, fk, b), isH = q.key === 'h';
      var P1, P2;
      if (narrow) { P1 = { x: 40, y: 24, w: w - 52, h: h * 0.44 - 30 }; P2 = { x: 52, y: h * 0.5 + 18, w: w - 64, h: h * 0.5 - 60 }; }
      else { P1 = { x: 40, y: 24, w: w * 0.48 - 44, h: h - 64 }; P2 = { x: w * 0.54 + 34, y: 24, w: w * 0.46 - 46, h: h - 64 }; }
      ctx.font = '12px ' + Tk.fontBody;
      // ── 왼쪽: 퍼텐셜과 파동 함수
      var xr = q.xr, vr = q.vr || [-st.V0 * 1.25, st.V0 * 0.55];
      var sx = function (x) { return P1.x + (x - xr[0]) / (xr[1] - xr[0]) * P1.w; }, sy = function (v) { return P1.y + P1.h - (v - vr[0]) / (vr[1] - vr[0]) * P1.h; };
      ctx.strokeStyle = Tk.figLine; ctx.lineWidth = 1; ctx.strokeRect(P1.x, P1.y, P1.w, P1.h);
      ctx.save(); ctx.beginPath(); ctx.rect(P1.x, P1.y, P1.w, P1.h); ctx.clip();
      // 0 에너지
      ctx.strokeStyle = Tk.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(P1.x, sy(0)); ctx.lineTo(P1.x + P1.w, sy(0)); ctx.stroke(); ctx.setLineDash([]);
      // 퍼텐셜
      ctx.strokeStyle = Tk.figMuted; ctx.lineWidth = 1.8; ctx.beginPath();
      if (q.key === 'delta') { ctx.moveTo(P1.x, sy(0)); ctx.lineTo(P1.x + P1.w, sy(0)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(sx(0), sy(0)); ctx.lineTo(sx(0), P1.y + P1.h); ctx.stroke(); }
      else { for (var i = 0; i <= 400; i++) { var xx = xr[0] + (xr[1] - xr[0]) * i / 400, vv = Vof(q, xx); if (q.key === 'well') vv = Math.abs(xx) < 1 ? -st.V0 : 0; vv = Math.max(Math.min(vv, vr[1] + 5), vr[0] - 5); if (i) ctx.lineTo(sx(xx), sy(vv)); else ctx.moveTo(sx(xx), sy(vv)); } ctx.stroke(); }
      // 파동 함수 (기준 준위 높이에)
      var base = sy(ref.E), x = G.x, n = G.n, tn = Math.sqrt(r.N), maxA = 0, i0 = 0, i1 = n - 1;
      while (i0 < n && x[i0] < xr[0]) i0++; while (i1 > 0 && x[i1] > xr[1]) i1--;
      var stp = Math.max(1, Math.floor((i1 - i0) / 500));
      for (i = i0; i <= i1; i += stp) { var tv = trial(fk, b, x[i], isH)[0] / tn; maxA = Math.max(maxA, Math.abs(tv), ref.psi ? Math.abs(ref.psi[i]) : 0); }
      var amp = 0.3 * P1.h / Math.max(maxA, 1e-9);
      var sgn = 1, ov = null;
      if (ref.psi) {
        var A = new Float64Array(n); for (i = 0; i < n; i++) A[i] = ref.psi[i] * trial(fk, b, x[i], isH)[0] / tn;
        ov = trap(A, G); sgn = ov < 0 ? -1 : 1;
        ctx.fillStyle = Tk.figMuted; ctx.globalAlpha = 0.32; ctx.beginPath(); ctx.moveTo(sx(x[i0]), base);
        for (i = i0; i <= i1; i += stp) ctx.lineTo(sx(x[i]), base - sgn * ref.psi[i] * amp);
        ctx.lineTo(sx(x[i1]), base); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = Tk.figBlue; ctx.lineWidth = 2.4; ctx.beginPath();
      for (i = i0; i <= i1; i += stp) { var yv = base - trial(fk, b, x[i], isH)[0] / tn * amp; if (i === i0) ctx.moveTo(sx(x[i]), yv); else ctx.lineTo(sx(x[i]), yv); }
      ctx.stroke();
      // 기준 준위 선
      ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1.2; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(P1.x, base); ctx.lineTo(P1.x + P1.w, base); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      ctx.fillStyle = Tk.figInk; ctx.textAlign = 'left'; ctx.font = '600 12px ' + Tk.fontBody;
      ctx.fillText(q.n + (q.key === 'well' ? ' (V₀ = ' + st.V0.toFixed(1) + ')' : ''), P1.x + 4, P1.y - 8);
      ctx.font = '11px ' + Tk.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = Tk.figMuted;
      ctx.fillText(isH ? 'r (a₀) — 지름 함수 u(r) = rR(r)' : 'x', P1.x + P1.w / 2, P1.y + P1.h + 14);
      ctx.textAlign = 'left';
      ctx.fillStyle = Tk.figBlue; ctx.fillText('시험 함수', P1.x + 6, P1.y + 16);
      ctx.fillStyle = Tk.figMuted; ctx.fillText(ref.psi ? '■ 정확한 상태' : '', P1.x + 6, P1.y + 30);
      ctx.fillText(q.key === 'delta' ? 'V = −λδ(x)' : (isH ? 'V = −1/r' : 'V(x)'), P1.x + P1.w - (q.key === 'delta' ? 78 : 52), P1.y + 16);
      // ── 오른쪽: E(b)
      var Er = ref.E, top = Er + Math.max(3 * (cur.emin - Er), 0.6 * (q.key === 'well' ? Math.max(1, st.V0 * 0.3) : q.scale)), bot = Er - 0.14 * (top - Er);
      var sxb = function (lb) { return P2.x + (lb - cur.L0) / (cur.L1 - cur.L0) * P2.w; }, syb = function (e) { return P2.y + P2.h - (e - bot) / (top - bot) * P2.h; };
      ctx.strokeStyle = Tk.figLine; ctx.lineWidth = 1; ctx.strokeRect(P2.x, P2.y, P2.w, P2.h);
      // 금지 띠
      ctx.fillStyle = Tk.figSoftRed; ctx.fillRect(P2.x, syb(Er), P2.w, P2.y + P2.h - syb(Er));
      ctx.fillStyle = Tk.figRed; ctx.font = '11px ' + Tk.fontBody; ctx.textAlign = 'center';
      ctx.fillText('이 아래로는 내려갈 수 없다', P2.x + P2.w / 2, Math.min(P2.y + P2.h - 4, syb(Er) + 14));
      // 눈금
      ctx.fillStyle = Tk.figMuted; ctx.strokeStyle = Tk.figLine; ctx.font = '11px ' + Tk.fontMono;
      for (var d = Math.ceil(cur.L0); d <= Math.floor(cur.L1); d++) {
        var X = sxb(d); ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(X, P2.y); ctx.lineTo(X, P2.y + P2.h); ctx.stroke(); ctx.globalAlpha = 1;
        ctx.textAlign = 'center'; ctx.fillText(d === 0 ? '1' : '10' + String(d).replace('-', '⁻').replace(/\d/g, function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]; }), X, P2.y + P2.h + 13);
      }
      var stepE = niceStep((top - bot) / 5), e0 = Math.ceil(bot / stepE) * stepE;
      ctx.textAlign = 'right';
      for (var e = e0; e <= top + 1e-9; e += stepE) { var Y = syb(e); ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(P2.x, Y); ctx.lineTo(P2.x + P2.w, Y); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillText(sgnStr(e, stepE < 0.1 ? 2 : 1), P2.x - 4, Y + 4); }
      ctx.save(); ctx.beginPath(); ctx.rect(P2.x, P2.y, P2.w, P2.h); ctx.clip();
      ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(P2.x, syb(Er)); ctx.lineTo(P2.x + P2.w, syb(Er)); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = Tk.figBlue; ctx.lineWidth = 2.4; ctx.beginPath();
      cur.curve.forEach(function (p, j) { var Yc = syb(Math.min(p[1], top + (top - bot))); if (j) ctx.lineTo(sxb(p[0]), Yc); else ctx.moveTo(sxb(p[0]), Yc); });
      ctx.stroke();
      // 최소점과 현재 점
      ctx.strokeStyle = Tk.figBlue; ctx.lineWidth = 1.5; ctx.fillStyle = Tk.figPaper; ctx.beginPath(); ctx.arc(sxb(Math.log10(cur.bmin)), syb(cur.emin), 4.5, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = Tk.figRed; ctx.beginPath(); ctx.arc(sxb(st.lb), syb(Math.min(r.E, top)), 6, 0, 7); ctx.fill();
      ctx.restore();
      ctx.fillStyle = Tk.figInk; ctx.font = '11px ' + Tk.fontBody; ctx.textAlign = 'left';
      ctx.fillText(ref.lab, P2.x + 4, syb(Er) - 5);
      if (r.E > top) { ctx.fillStyle = Tk.figRed; ctx.textAlign = 'center'; ctx.fillText('↑ 현재 E(b) 는 눈금 위', Math.min(Math.max(sxb(st.lb), P2.x + 60), P2.x + P2.w - 60), P2.y + 14); }
      ctx.font = '600 12px ' + Tk.fontBody; ctx.fillStyle = Tk.figInk; ctx.textAlign = 'left';
      ctx.fillText('E(b) — 빈 점: 최소, 빨간 점: 현재 b', P2.x, P2.y - 8);
      ctx.font = '11px ' + Tk.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = Tk.figMuted;
      ctx.fillText('b (로그 눈금)', P2.x + P2.w / 2, P2.y + P2.h + 28);
      if (ref.note) { ctx.fillStyle = Tk.figAmber; ctx.textAlign = 'left'; wrap(ref.note, P2.x + 4, P2.y + 16, P2.w - 8, 14); }
      // 읽은 값
      rE.set(sgnStr(r.E, 4) + ' (기준 ' + sgnStr(Er, 4) + ', 차이 +' + Math.max(0, r.E - Er).toFixed(4) + ')');
      rTV.set(r.T.toFixed(4) + ', ' + sgnStr(r.V, 4));
      if (q.deg && Math.abs(r.V) > 1e-9) { var vir = 2 * r.T / (q.deg * r.V); rVir.set(vir.toFixed(3) + ' (n = ' + (q.deg > 0 ? q.deg : '−1') + (Math.abs(vir - 1) < 0.005 ? ', 최적점' : '') + ')'); }
      else rVir.set(q.deg ? '— (⟨V⟩ = 0)' : '— (동차 퍼텐셜이 아님)');
      rOv.set(ov === null ? '— (비교할 속박 상태 없음)' : '|⟨ψ_정확|ψ_t⟩|² = ' + (ov * ov).toFixed(4));
    }
    function niceStep(s) { var p = Math.pow(10, Math.floor(Math.log10(s))), m = s / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
    function wrap(t, x, y, wmax, lh) { var words = t.split(' '), line = ''; words.forEach(function (wd) { var test = line ? line + ' ' + wd : wd; if (ctx.measureText(test).width > wmax && line) { ctx.fillText(line, x, y); y += lh; line = wd; } else line = test; }); if (line) ctx.fillText(line, x, y); }

    sV.input.disabled = true;
    api.onResize(draw);
    prep(); draw();
  },
});
