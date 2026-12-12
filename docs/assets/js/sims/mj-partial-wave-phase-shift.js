/* 양자역학 12 ③: 부분파 위상 이동과 단면적.
   반지름 a(= 1) 인 구 대칭 퍼텐셜: 단단한 공(r < a 에서 V = ∞), 끌림 구형 우물(V = −V₀), 밀침 구형 장벽(V = +V₀).
   무차원 세기 K₀a = √(2mV₀)a/ħ, 파수 ka. 안쪽 해는 구면 베셀 함수로 해석적으로 쓴다:
     우물 R = j_l(Kr), K = √(k² + K₀²) / 장벽 E > V₀: R = j_l(Kr), K = √(k² − K₀²) / 장벽 E < V₀: R = i_l(κr), κ = √(K₀² − k²) / 단단한 공 R(a) = 0.
   r = a 에서 로그 미분을 이어 tan δ_l = [k j_l′(ka)R − j_l(ka)R′] / [k n_l′(ka)R − n_l(ka)R′] (R′ = dR/dr).
   (scratchpad 의 calc.py 에서 지름 방정식의 수치 적분과 대조했다.)
   σ/πa² = 4/(ka)² Σ (2l+1) sin²δ_l, 유니터리 한계 4(2l+1)/(ka)², 낮은 에너지 극한 4a_s²/a².
   δ_l(ka) 는 π 의 모호함을 풀어 연속으로 그린다: ka → 0 에서 δ_l → N_l π (N_l = 그 l 의 속박 상태 수, 레빈슨 정리). */
Sims.register('mj-partial-wave-phase-shift', {
  title: '부분파의 위상 이동 δ_l 과 단면적',
  caption: '퍼텐셜과 세기 K₀a, 파수 ka 를 바꿔 보자. 왼쪽은 고른 l 의 지름 함수 u_l(r)(파랑)를 자유 해 kr j_l(kr)(회색 점선)와 겹친 것으로, 바깥 사인파의 마디가 안쪽으로 당겨지면(빨간 화살표가 왼쪽) δ_l > 0, 밖으로 밀리면 δ_l < 0 이다. 오른쪽 위는 ka 에 따른 δ_l(π 의 정수배를 풀어 이은 값), 오른쪽 아래는 전체 단면적(검은 실선)과 부분파별 기여 σ_l, 고른 l 의 유니터리 한계(점선), 낮은 에너지 극한 4a_s²/a²(회색 가로선)이다(세로 로그 눈금). 끌림 우물에서 K₀a 를 π/2 근처로 옮겨 a_s 가 어떻게 되는지, 우물을 깊게 하여 δ₀ 가 π 를 지나는 ka 에서 s파 기여가 어떻게 되는지 찾아보자. 비상대론적 탄성 산란, 퍼텐셜은 r = a 에서 끊기는 네모꼴이다.',
  init: function (api) {
    var LMAXSHOW = 5, NG = 560, LKMIN = -2, LKMAX = 1;
    var st = { pot: 'well', K0: 2.0, lk: Math.log10(0.5), l: 0, show: [true, true, true, false, false, false] };
    var COLS = ['figBlue', 'figRed', 'figGreen', 'figAmber', 'figViolet', 'figTeal'];

    /* ── 구면 베셀 함수 ── */
    function jl(l, x) {
      if (x < l + 2) {
        var df = 1; for (var k = 1; k <= 2 * l + 1; k += 2) df *= k;
        var term = Math.pow(x, l) / df, sum = term, y = -x * x / 2;
        for (var n = 1; n < 90; n++) { term *= y / (n * (2 * l + 2 * n + 1)); sum += term; if (Math.abs(term) < 1e-17 * Math.abs(sum)) break; }
        return sum;
      }
      var j0 = Math.sin(x) / x; if (l === 0) return j0;
      var j1 = Math.sin(x) / (x * x) - Math.cos(x) / x;
      for (var m = 1; m < l; m++) { var j2 = (2 * m + 1) / x * j1 - j0; j0 = j1; j1 = j2; }
      return j1;
    }
    function nl(l, x) {
      var n0 = -Math.cos(x) / x; if (l === 0) return n0;
      var n1 = -Math.cos(x) / (x * x) - Math.sin(x) / x;
      for (var m = 1; m < l; m++) { var n2 = (2 * m + 1) / x * n1 - n0; n0 = n1; n1 = n2; }
      return n1;
    }
    function il(l, x) {   // 변형 구면 베셀 함수(첫째 종류), 양의 항만 있는 급수
      var df = 1; for (var k = 1; k <= 2 * l + 1; k += 2) df *= k;
      var term = Math.pow(x, l) / df, sum = term, y = x * x / 2;
      for (var n = 1; n < 200; n++) { term *= y / (n * (2 * l + 2 * n + 1)); sum += term; if (term < 1e-17 * sum) break; }
      return sum;
    }
    function djl(l, x) { return l / x * jl(l, x) - jl(l + 1, x); }
    function dnl(l, x) { return l / x * nl(l, x) - nl(l + 1, x); }
    function dil(l, x) { return l / x * il(l, x) + il(l + 1, x); }

    /* 안쪽 해 R(r) 과 R′(r) (r ≤ 1). 단단한 공이면 null */
    function inner(l, k) {
      if (st.pot === 'hs') return null;
      var K0 = st.K0;
      if (st.pot === 'well' || k > K0 + 1e-9) {
        var q = Math.sqrt(st.pot === 'well' ? k * k + K0 * K0 : k * k - K0 * K0);
        return { f: function (r) { return jl(l, q * r); }, d: function (r) { return q * djl(l, q * r); }, q: q };
      }
      var kap = Math.sqrt(Math.max(K0 * K0 - k * k, 1e-12));
      return { f: function (r) { return il(l, kap * r); }, d: function (r) { return kap * dil(l, kap * r); }, q: kap };
    }
    function wrap(d) { while (d > Math.PI / 2) d -= Math.PI; while (d <= -Math.PI / 2) d += Math.PI; return d; }
    function deltaRaw(l, k) {
      var R, Rp, I = inner(l, k);
      if (!I) { R = 0; Rp = 1; } else { R = I.f(1); Rp = I.d(1); }
      var num = k * djl(l, k) * R - jl(l, k) * Rp, den = k * dnl(l, k) * R - nl(l, k) * Rp;
      return wrap(Math.atan2(num, den));
    }
    // 속박 상태 수(우물): l = 0 은 cos x 의 영점, l ≥ 1 은 j_{l−1}(x) 의 영점 가운데 x < K₀a 인 것의 수
    function boundCount(l) {
      if (st.pot !== 'well') return 0;
      var K0 = st.K0, c = 0;
      if (l === 0) return Math.floor(K0 / Math.PI + 0.5);
      var px = 0.05, pv = jl(l - 1, px);
      for (var x = px + 0.01; x <= K0; x += 0.01) { var v = jl(l - 1, x); if (v * pv < 0) c++; pv = v; }
      return c;
    }
    function scatLen() {
      if (st.pot === 'hs') return 1;
      var x = st.K0; if (x < 1e-6) return 0;
      if (st.pot === 'well') return 1 - Math.tan(x) / x;
      return 1 - Math.tanh(x) / x;
    }

    /* ── ka 격자 위의 미리 계산 ── */
    var grid = [], D = [], SIG = [], SL = [];
    for (var i = 0; i < NG; i++) grid.push(Math.pow(10, LKMIN + (LKMAX - LKMIN) * i / (NG - 1)));
    function precompute() {
      D = []; SL = []; SIG = [];
      for (var l = 0; l <= LMAXSHOW; l++) {
        var arr = [], sl = [], N = boundCount(l), prev = null;
        for (var i = 0; i < NG; i++) {
          var d = deltaRaw(l, grid[i]);
          if (prev === null) d += N * Math.PI;
          else d += Math.round((prev - d) / Math.PI) * Math.PI;
          arr.push(d); prev = d;
          var s = Math.sin(d); sl.push(4 * (2 * l + 1) * s * s / (grid[i] * grid[i]));
        }
        D.push(arr); SL.push(sl);
      }
      for (var i2 = 0; i2 < NG; i2++) SIG.push(sigmaTot(grid[i2]));
    }
    function sigmaTot(k) {
      var L = Math.ceil(k + 12), s = 0;
      for (var l = 0; l <= L; l++) { var sd = Math.sin(deltaRaw(l, k)); s += (2 * l + 1) * sd * sd; }
      return 4 * s / (k * k);
    }
    function deltaAt(l, k) {   // 연속 곡선의 가지에 맞춘 현재 δ_l
      var d = deltaRaw(l, k), t = (Math.log10(k) - LKMIN) / (LKMAX - LKMIN) * (NG - 1);
      var i = Math.max(0, Math.min(NG - 2, Math.floor(t))), f = t - i;
      var ref = D[l][i] * (1 - f) + D[l][i + 1] * f;
      return d + Math.round((ref - d) / Math.PI) * Math.PI;
    }

    /* ── 화면 ── */
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.62; }, label: '지름 함수와 자유 해, 위상 이동 곡선, 단면적 곡선' });
    var ctx = cv.ctx;
    var rD = api.readout('δ_l (고른 l)'), rS = api.readout('σ/πa²'), rSl = api.readout('σ_l/πa²'), rA = api.readout('산란 길이 a_s/a');

    var g1 = api.group();
    var potBtns = {};
    [['hs', '단단한 공'], ['well', '끌림 구형 우물'], ['bar', '밀침 구형 장벽']].forEach(function (p) {
      potBtns[p[0]] = api.button(p[1], function () { st.pot = p[0]; syncPot(); precompute(); draw(); }, { toggle: true, parent: g1, pressed: st.pot === p[0] });
    });
    var sK = api.slider({ id: 'mj-partial-wave-phase-shift-k0', label: '세기 K₀a', min: 0, max: 10, step: 0.01, value: st.K0, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.K0 = v; precompute(); draw(); } });
    api.slider({ id: 'mj-partial-wave-phase-shift-ka', label: '파수 ka (로그)', min: LKMIN, max: LKMAX, step: 0.002, value: st.lk, format: function (v) { var x = Math.pow(10, v); return x < 0.1 ? x.toFixed(3) : (x < 1 ? x.toFixed(3) : x.toFixed(2)); }, onInput: function (v) { st.lk = v; draw(); } });
    api.slider({ id: 'mj-partial-wave-phase-shift-l', label: '왼쪽 그림의 l', min: 0, max: LMAXSHOW, step: 1, value: 0, format: String, onInput: function (v) { st.l = v; draw(); } });
    var g2 = api.group();
    var lBtns = [];
    for (var l0 = 0; l0 <= LMAXSHOW; l0++) (function (l) {
      lBtns.push(api.button('l = ' + l, function (b) { st.show[l] = !st.show[l]; b.setAttribute('aria-pressed', st.show[l] ? 'true' : 'false'); draw(); }, { toggle: true, parent: g2, pressed: st.show[l] }));
    })(l0);
    function syncPot() {
      Object.keys(potBtns).forEach(function (k) { potBtns[k].setAttribute('aria-pressed', k === st.pot ? 'true' : 'false'); });
      sK.input.disabled = st.pot === 'hs';
    }
    syncPot();

    function line(x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
    function arrow(x1, y, x2, col) {
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2; line(x1, y, x2, y);
      var s = x2 > x1 ? 1 : -1; ctx.beginPath(); ctx.moveTo(x2, y); ctx.lineTo(x2 - s * 8, y - 4); ctx.lineTo(x2 - s * 8, y + 4); ctx.closePath(); ctx.fill();
    }
    function frame(T, G) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(G.x, G.y, G.w, G.h); }
    function txt(s, x, y, col, al, sz, bold) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (bold ? '600 ' : '') + (sz || 12) + 'px ' + api.tokens().fontBody; ctx.fillText(s, x, y); }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, k = Math.pow(10, st.lk);
      ctx.clearRect(0, 0, w, h);
      var GL, GD, GS;
      if (narrow) {
        var hh = (h - 120) / 3;
        GL = { x: 36, y: 22, w: w - 46, h: hh }; GD = { x: 44, y: GL.y + hh + 46, w: w - 54, h: hh }; GS = { x: 44, y: GD.y + hh + 46, w: w - 54, h: hh };
      } else {
        var lw = w * 0.46;
        GL = { x: 40, y: 24, w: lw - 50, h: h - 66 };
        GD = { x: lw + 52, y: 24, w: w - lw - 64, h: (h - 100) / 2 };
        GS = { x: lw + 52, y: GD.y + GD.h + 46, w: w - lw - 64, h: (h - 100) / 2 };
      }
      drawLeft(T, GL, k);
      drawDelta(T, GD, k);
      drawSigma(T, GS, k);
      // 읽기 값
      var dl = deltaAt(st.l, k), sl = 4 * (2 * st.l + 1) * Math.pow(Math.sin(dl), 2) / (k * k);
      rD.set('l = ' + st.l + ': ' + dl.toFixed(3) + ' rad');
      rS.set(sigmaTot(k).toPrecision(3));
      rSl.set(sl < 1e-4 ? sl.toExponential(1) : sl.toPrecision(3));
      var as = scatLen();
      rA.set(Math.abs(as) > 1e4 ? (as > 0 ? '+∞ 쪽으로 큼' : '−∞ 쪽으로 큼') : as.toFixed(2));
    }

    function drawLeft(T, G, k) {
      var l = st.l, d = deltaAt(l, k), cd = Math.cos(d), sd = Math.sin(d), RMAX = 6;
      var X = function (r) { return G.x + r / RMAX * G.w; };
      function uout(r) { var x = k * r; return x * (cd * jl(l, x) - sd * nl(l, x)); }
      function ufree(r) { var x = k * r; return x * jl(l, x); }
      var I = inner(l, k), C = 0;
      if (I) {
        var g0 = I.f(1), g0p = I.f(1) + I.d(1), U0 = uout(1), e = 1e-5, U0p = (uout(1 + e) - uout(1 - e)) / (2 * e), wt = 1 / (1 + I.q * I.q + k * k);
        C = (U0 * g0 + U0p * g0p * wt) / (g0 * g0 + g0p * g0p * wt);
      }
      function u(r) { if (r >= 1) return uout(r); if (!I) return 0; return C * r * I.f(r); }
      var N = 360, ys = [], yf = [], m = 1e-12;
      for (var i = 0; i <= N; i++) { var r = Math.max(1e-6, i / N * RMAX); ys.push(u(r)); yf.push(ufree(r)); m = Math.max(m, Math.abs(ys[i]), Math.abs(yf[i])); }
      var Y = function (v) { return G.y + G.h / 2 - v / (m * 1.12) * G.h / 2; };
      // 퍼텐셜 영역
      ctx.fillStyle = st.pot === 'hs' ? T.figSoftRed : (st.pot === 'well' ? T.figSoftTeal : T.figSoftAmber);
      ctx.fillRect(X(0), G.y, X(1) - X(0), G.h);
      frame(T, G);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; line(G.x, Y(0), G.x + G.w, Y(0));
      for (var t = 1; t <= RMAX; t++) { line(X(t), Y(0) - 3, X(t), Y(0) + 3); txt(t === 1 ? 'a' : t + 'a', X(t), G.y + G.h + 14, T.figMuted, 'center', 12); }
      txt(st.pot === 'hs' ? '단단한 공' : (st.pot === 'well' ? '우물' : '장벽'), X(0.5), G.y + 14, T.figInk, 'center', 12);
      txt('r', G.x + G.w, G.y + G.h + 28, T.figInk, 'right', 12);
      txt('u_' + l + '(r)  (크기는 임의 단위)', G.x + 4, G.y - 8, T.figInk, 'left', 12);
      // 자유 해
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.6; ctx.beginPath();
      for (var i2 = 0; i2 <= N; i2++) { var xx = X(i2 / N * RMAX), yy = Y(yf[i2]); if (i2) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); }
      ctx.stroke(); ctx.setLineDash([]);
      // 산란 해
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.beginPath();
      for (var i3 = 0; i3 <= N; i3++) { var x3 = X(i3 / N * RMAX), y3 = Y(ys[i3]); if (i3) ctx.lineTo(x3, y3); else ctx.moveTo(x3, y3); }
      ctx.stroke();
      // 마디의 어긋남 화살표: 자유 해의 마지막 마디 r_f 와 그 근처 산란 해의 마디
      var zf = [], zs = [];
      for (var j = 1; j <= N; j++) {
        var r0 = (j - 1) / N * RMAX, r1 = j / N * RMAX;
        if (r0 >= 1 && yf[j - 1] * yf[j] < 0) zf.push(r0 + (r1 - r0) * yf[j - 1] / (yf[j - 1] - yf[j]));
        if (r0 >= 1 && ys[j - 1] * ys[j] < 0) zs.push(r0 + (r1 - r0) * ys[j - 1] / (ys[j - 1] - ys[j]));
      }
      var dw = wrap(d), yA = G.y + G.h - 16;
      if (zf.length && zs.length) {
        var rf = zf[zf.length - 1], want = rf - dw / k, best = zs[0];
        zs.forEach(function (z) { if (Math.abs(z - want) < Math.abs(best - want)) best = z; });
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([2, 3]);
        line(X(rf), Y(0), X(rf), yA); line(X(best), Y(0), X(best), yA); ctx.setLineDash([]);
        if (Math.abs(X(best) - X(rf)) > 3) arrow(X(rf), yA, X(best), T.figRed);
        txt(dw > 0 ? '당겨짐' : '밀림', (X(rf) + X(best)) / 2, yA - 7, T.figRed, 'center', 12, true);
      } else {
        txt('마디가 6a 밖에 있다(파장이 길다)', G.x + G.w - 6, yA, T.figMuted, 'right', 12);
      }
      // 범례
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; line(G.x + G.w - 150, G.y + 14, G.x + G.w - 128, G.y + 14);
      txt('산란 해', G.x + G.w - 122, G.y + 18, T.figInk, 'left', 12);
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.6; line(G.x + G.w - 150, G.y + 32, G.x + G.w - 128, G.y + 32); ctx.setLineDash([]);
      txt('자유 해', G.x + G.w - 122, G.y + 36, T.figInk, 'left', 12);
    }

    function logX(G) { return function (k) { return G.x + (Math.log10(k) - LKMIN) / (LKMAX - LKMIN) * G.w; }; }
    function kaTicks(T, G) {
      var X = logX(G);
      [0.01, 0.1, 1, 10].forEach(function (v) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; line(X(v), G.y + G.h, X(v), G.y + G.h + 4); txt(String(v), X(v), G.y + G.h + 15, T.figMuted, 'center', 11); });
      txt('ka', G.x + G.w, G.y + G.h + 28, T.figInk, 'right', 12);
    }
    function drawDelta(T, G, k) {
      var X = logX(G), lo = 1e9, hi = -1e9, any = false;
      for (var l = 0; l <= LMAXSHOW; l++) if (st.show[l]) { any = true; D[l].forEach(function (v) { lo = Math.min(lo, v); hi = Math.max(hi, v); }); }
      if (!any) { lo = -1; hi = 1; }
      lo = Math.min(lo, -0.3); hi = Math.max(hi, 0.3);
      var pad = (hi - lo) * 0.08; lo -= pad; hi += pad;
      var Y = function (v) { return G.y + G.h - (v - lo) / (hi - lo) * G.h; };
      frame(T, G);
      // π/2 눈금
      var step = (hi - lo) > 8 ? Math.PI : Math.PI / 2;
      for (var v = Math.ceil(lo / step) * step; v <= hi; v += step) {
        ctx.strokeStyle = T.figLine; ctx.lineWidth = Math.abs(v) < 1e-9 ? 1.2 : 0.6; ctx.setLineDash(Math.abs(v) < 1e-9 ? [] : [2, 4]); line(G.x, Y(v), G.x + G.w, Y(v)); ctx.setLineDash([]);
        var n2 = Math.round(v / (Math.PI / 2)), lab = n2 === 0 ? '0' : (n2 % 2 === 0 ? (n2 / 2 === 1 ? 'π' : n2 / 2 === -1 ? '−π' : String(n2 / 2).replace('-', '−') + 'π') : (n2 === 1 ? '' : n2 === -1 ? '−' : String(n2).replace('-', '−')) + 'π/2');
        txt(lab, G.x - 4, Y(v) + 4, T.figMuted, 'right', 11);
      }
      kaTicks(T, G);
      txt('δ_l (rad)', G.x, G.y - 8, T.figInk, 'left', 12);
      var labY = [];   // 오른쪽 끝 l 이름표가 서로 겹치지 않게 12 px 이상 띄운다
      for (var l1 = 0; l1 <= LMAXSHOW; l1++) if (st.show[l1]) labY.push({ l: l1, y: Math.min(G.y + G.h - 4, Math.max(G.y + 12, Y(D[l1][NG - 1]) - 4)) });
      labY.sort(function (p, q) { return p.y - q.y; });
      for (var j1 = 1; j1 < labY.length; j1++) labY[j1].y = Math.max(labY[j1].y, labY[j1 - 1].y + 12);
      var over = labY.length ? labY[labY.length - 1].y - (G.y + G.h - 4) : 0;
      if (over > 0) labY.forEach(function (p) { p.y -= over; });
      var labAt = {}; labY.forEach(function (p) { labAt[p.l] = p.y; });
      for (var l2 = 0; l2 <= LMAXSHOW; l2++) {
        if (!st.show[l2]) continue;
        ctx.strokeStyle = T[COLS[l2]]; ctx.lineWidth = l2 === st.l ? 2.6 : 1.7; ctx.beginPath();
        for (var i = 0; i < NG; i++) { var x = X(grid[i]), y = Y(D[l2][i]); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.stroke();
        txt('l=' + l2, G.x + G.w - 4, labAt[l2], T[COLS[l2]], 'right', 11, true);
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); line(X(k), G.y, X(k), G.y + G.h); ctx.setLineDash([]);
      if (st.show[st.l]) { var dv = deltaAt(st.l, k); ctx.fillStyle = T[COLS[st.l]]; ctx.beginPath(); ctx.arc(X(k), Y(dv), 4.5, 0, 7); ctx.fill(); }
    }
    function drawSigma(T, G, k) {
      var X = logX(G), YL = -3, YH = 4;
      var Y = function (v) { var lv = Math.log10(Math.max(v, 1e-12)); lv = Math.max(YL - 0.2, Math.min(YH + 0.2, lv)); return G.y + G.h - (lv - YL) / (YH - YL) * G.h; };
      frame(T, G);
      for (var e = YL; e <= YH; e++) {
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.setLineDash([2, 4]); line(G.x, Y(Math.pow(10, e)), G.x + G.w, Y(Math.pow(10, e))); ctx.setLineDash([]);
        txt(e === 0 ? '1' : '10' + sup(e), G.x - 4, Y(Math.pow(10, e)) + 4, T.figMuted, 'right', 11);
      }
      kaTicks(T, G);
      txt('σ/πa² (로그 눈금)', G.x, G.y - 8, T.figInk, 'left', 12);
      ctx.save(); ctx.beginPath(); ctx.rect(G.x, G.y, G.w, G.h); ctx.clip();
      // 유니터리 한계(고른 l)
      ctx.strokeStyle = T[COLS[st.l]]; ctx.lineWidth = 1.3; ctx.setLineDash([6, 4]); ctx.beginPath();
      for (var i = 0; i < NG; i++) { var x = X(grid[i]), y = Y(4 * (2 * st.l + 1) / (grid[i] * grid[i])); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.stroke(); ctx.setLineDash([]);
      // 낮은 에너지 극한
      var as = scatLen();
      if (Math.abs(as) > 1e-4) { ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.setLineDash([2, 3]); line(G.x, Y(4 * as * as), G.x + G.w * 0.35, Y(4 * as * as)); ctx.setLineDash([]); }
      for (var l = 0; l <= LMAXSHOW; l++) {
        if (!st.show[l]) continue;
        ctx.strokeStyle = T[COLS[l]]; ctx.lineWidth = l === st.l ? 2.2 : 1.5; ctx.beginPath();
        for (var i2 = 0; i2 < NG; i2++) { var x2 = X(grid[i2]), y2 = Y(SL[l][i2]); if (i2) ctx.lineTo(x2, y2); else ctx.moveTo(x2, y2); }
        ctx.stroke();
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.6; ctx.beginPath();
      for (var i3 = 0; i3 < NG; i3++) { var x3 = X(grid[i3]), y3 = Y(SIG[i3]); if (i3) ctx.lineTo(x3, y3); else ctx.moveTo(x3, y3); }
      ctx.stroke();
      ctx.restore();
      if (Math.abs(as) > 1e-4 && Math.log10(4 * as * as) < YH && Math.log10(4 * as * as) > YL) txt('4a_s²/a²', G.x + 4, Y(4 * as * as) - 4, T.figMuted, 'left', 11);
      txt('합', G.x + G.w - 4, Math.max(G.y + 12, Y(SIG[NG - 1]) - 5), T.figInk, 'right', 11, true);
      txt('점선: l=' + st.l + ' 유니터리 한계', G.x + G.w - 4, G.y + 14, T[COLS[st.l]], 'right', 11);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); line(X(k), G.y, X(k), G.y + G.h); ctx.setLineDash([]);
    }
    function sup(e) { var m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴' }; return String(e).split('').map(function (c) { return m[c]; }).join(''); }

    precompute(); draw();
    api.onResize(draw);
    api.onTheme(draw);
  },
});
