/* 미생물학 6 ⑤ 범유전체 표본 추출 실험대: 핵심 유전자 C 개와, j 번째 유전자가 확률 p_j = min(0.95, (j/j0)^(−a)) 로 들어 있는 부속 유전자 풀 M 개로
   가상 균주를 만들고, 무작위 순서로 유전체를 더해 범유전체·핵심 유전자 곡선, 새 유전자 수의 로그–로그 맞춤(α), 유전자 빈도 분포(U 자),
   그리고 '거의 같은 균주'의 비율(표본 편향)에 따른 α 의 변화를 기록한다 */
Sims.register('mj-pangenome-sampling-bench', {
  title: '범유전체 표본 추출 실험대 — 열린 범유전체와 표본 편향',
  caption: '가상 종: 핵심 유전자는 모든 균주에 있고, 부속 유전자 j 는 확률 p_j = min[0.95, (j/j₀)^(−a)] 로 들어 있다(j₀ 는 「균주당 부속 유전자 수」가 맞도록 정한다). 균주 N 개의 순서를 20번 섞어 더하며 ① 범유전체와 핵심 유전자 수(굵은 선은 중앙값, 띠는 20번의 범위), ② 새 유전자 수 n(N) 의 로그–로그 그래프와 최소 제곱 직선(기울기 −α; α ≤ 1 이면 열림), ③ 유전자가 몇 개의 균주에 있는지의 분포(양 끝이 높은 U 자)를 그린다. 「거의 같은 균주의 비율」은 표본 가운데 그만큼을 한 균주와 부속 유전자가 99% 같은 균주로 바꾼다(표본 수 N 은 그대로). 「기록」을 누르면 지금의 (편향 비율, α) 가 ④에 점으로 쌓인다. 거의 같은 균주가 많을수록 범유전체는 작게 잡히지만, α 는 한 방향으로 움직이지 않는다. 「새 균주 뽑기」와 「기록」을 되풀이하면 α 가 크게 흩어지는 비율이 있어, 이런 표본으로는 열림·닫힘을 판정하기 어렵다. 유전자 풀이 유한하므로 N 을 키워도 α 가 달라진다. 「핵심의 정의」 단추는 「모든 균주에 있음」과 「95% 이상에 있음」을 바꾼다. 「활동 A 설정」은 탐구 활동 A 의 조건을 불러온다. 가정: 유전자마다 독립, 조립의 빈틈 없음, 같은 유전자는 늘 같은 이름으로 묶임.',
  init: function (api) {
    var st = { C: 2500, M: 30000, a: 1.0, acc: 1500, N: 40, bias: 0, strict: true };
    var PMAX = 0.95, NORD = 20;
    var seed = 11;
    function rnd() { seed = (seed + 0x6D2B79F5) | 0; var t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.0 : 0.78; }, label: '범유전체 곡선, 새 유전자 수의 로그–로그 그래프, 유전자 빈도 분포, α 기록 그래프' });
    var ctx = cv.ctx;
    var rP = api.readout('범유전체(N) ');
    var rC = api.readout('핵심 ');
    var rA = api.readout('α ');
    var rJ = api.readout('j₀ ');
    var rec = [];
    var res = null, p = null, j0 = 200;

    function expAcc(jj) { var s = 0; for (var j = 1; j <= st.M; j++) s += Math.min(PMAX, Math.pow(j / jj, -st.a)); return s; }
    function solveJ0() {
      if (st.M === 0) { j0 = 1; return; }
      var maxAcc = PMAX * st.M;
      var target = Math.min(st.acc, 0.9 * maxAcc);
      var lo = Math.log(1e-3), hi = Math.log(st.M);
      for (var i = 0; i < 40; i++) { var m = (lo + hi) / 2; if (expAcc(Math.exp(m)) < target) lo = m; else hi = m; }
      j0 = Math.exp((lo + hi) / 2);
    }
    function makeP() { p = new Float64Array(st.M + 1); for (var j = 1; j <= st.M; j++) p[j] = Math.min(PMAX, Math.pow(j / j0, -st.a)); }
    var cum = null;
    function drawGene() { var u = rnd() * cum[st.M], lo = 1, hi = st.M; while (lo < hi) { var m = (lo + hi) >> 1; if (cum[m] < u) lo = m + 1; else hi = m; } return lo; }
    function makeStrain() { var g = []; for (var j = 1; j <= st.M; j++) if (rnd() < p[j]) g.push(j); return g; }
    function nearClone(base) {
      var g = [], lost = 0, have = {};
      base.forEach(function (j) { if (rnd() < 0.99) { g.push(j); have[j] = 1; } else lost++; });
      var tries = 0;
      while (lost > 0 && tries < 100000) { var j = drawGene(); tries++; if (!have[j]) { have[j] = 1; g.push(j); lost--; } }
      return g;
    }
    function simulate() {
      solveJ0(); makeP();
      cum = new Float64Array(st.M + 1); for (var j = 1; j <= st.M; j++) cum[j] = cum[j - 1] + p[j];
      var N = st.N, nb = Math.round(st.bias * N), strains = [];
      for (var i = 0; i < N - nb; i++) strains.push(makeStrain());
      for (i = 0; i < nb; i++) strains.push(st.M ? nearClone(strains[0]) : []);
      var pan = [], core = [], nw = [];
      var seen = new Uint8Array(st.M + 1), cnt = new Uint16Array(st.M + 1);
      for (var r = 0; r < NORD; r++) {
        var ord = strains.map(function (s, k) { return k; });
        for (i = ord.length - 1; i > 0; i--) { var k = Math.floor(rnd() * (i + 1)), t = ord[i]; ord[i] = ord[k]; ord[k] = t; }
        seen.fill(0); cnt.fill(0);
        var P = st.C, pr = [], cr = [], nr = [], touched = [];
        for (var n = 0; n < N; n++) {
          var g = strains[ord[n]], nn = 0;
          for (var q = 0; q < g.length; q++) { var jj = g[q]; if (!seen[jj]) { seen[jj] = 1; nn++; touched.push(jj); } cnt[jj]++; }
          P += nn;
          var need = st.strict ? n + 1 : Math.ceil(0.95 * (n + 1)), cc = 0;
          for (q = 0; q < touched.length; q++) if (cnt[touched[q]] >= need) cc++;
          pr.push(P); cr.push(st.C + cc); nr.push(n === 0 ? st.C + nn : nn);
        }
        pan.push(pr); core.push(cr); nw.push(nr);
      }
      // 빈도 분포(마지막 순서의 cnt: 순서와 상관없이 같다)
      var freq = new Array(N + 1).fill(0);
      for (j = 1; j <= st.M; j++) if (cnt[j]) freq[cnt[j]]++;
      freq[N] += st.C;
      function stat(arr, n) { var v = arr.map(function (a) { return a[n]; }).sort(function (x, y) { return x - y; }); return [v[0], v[Math.floor(v.length / 2)], v[v.length - 1]]; }
      var S = { pan: [], core: [], nw: [] };
      for (n = 0; n < N; n++) { S.pan.push(stat(pan, n)); S.core.push(stat(core, n)); S.nw.push(stat(nw, n)); }
      // 로그–로그 맞춤: N = 2..N, 중앙값 > 0
      var xs = [], ys = [];
      for (n = 1; n < N; n++) if (S.nw[n][1] > 0) { xs.push(Math.log(n + 1)); ys.push(Math.log(S.nw[n][1])); }
      var alpha = NaN, kap = NaN;
      if (xs.length >= 3) {
        var mx = 0, my = 0; xs.forEach(function (x, i) { mx += x; my += ys[i]; }); mx /= xs.length; my /= xs.length;
        var sxy = 0, sxx = 0; xs.forEach(function (x, i) { sxy += (x - mx) * (ys[i] - my); sxx += (x - mx) * (x - mx); });
        alpha = -sxy / sxx; kap = Math.exp(my + alpha * mx);
      }
      res = { S: S, freq: freq, alpha: alpha, kap: kap, N: N, accMean: strains.reduce(function (s, g) { return s + g.length; }, 0) / N };
    }

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) { var ph = h / 4; return [0, 1, 2, 3].map(function (i) { return { x: 54, y: i * ph + 24, w: w - 70, h: ph - 64 }; }); }
      var cw = w / 2, chh = h / 2;
      return [[0, 0], [1, 0], [0, 1], [1, 1]].map(function (c) { return { x: c[0] * cw + 62, y: c[1] * chh + 26, w: cw - 84, h: chh - 70 }; });
    }
    function frame(R, T, title, xl, yl) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText(title, R.x - 40, R.y - 6);
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(xl, R.x + R.w / 2, R.y + R.h + 18);
      ctx.save(); ctx.translate(R.x - 46, R.y + R.h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
    }
    function ticksX(R, T, vals, X, fmt) {
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      vals.forEach(function (v) { var x = X(v); if (x < R.x - 1 || x > R.x + R.w + 1) return; ctx.fillText(fmt ? fmt(v) : v, x, R.y + R.h + 3);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(x, R.y); ctx.lineTo(x, R.y + R.h); ctx.stroke(); });
    }
    function ticksY(R, T, vals, Y, fmt) {
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      vals.forEach(function (v) { var y = Y(v); if (y < R.y - 1 || y > R.y + R.h + 1) return; ctx.fillText(fmt ? fmt(v) : v, R.x - 4, y);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(R.x, y); ctx.lineTo(R.x + R.w, y); ctx.stroke(); });
    }
    function niceStep(range, n) { var s = range / n, m = Math.pow(10, Math.floor(Math.log10(s))), f = s / m; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * m; }
    function kfmt(v) { return v >= 10000 ? (v / 1000).toFixed(0) + 'k' : v >= 1000 ? (v / 1000).toFixed(1).replace('.0', '') + 'k' : String(Math.round(v)); }
    function band(arr, X, Y, idx, col) {
      ctx.fillStyle = col; ctx.beginPath();
      arr.forEach(function (s, n) { var x = X(n + 1), y = Y(s[0]); if (n) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
      for (var n = arr.length - 1; n >= 0; n--) ctx.lineTo(X(n + 1), Y(arr[n][2]));
      ctx.closePath(); ctx.fill();
    }
    function curve(arr, X, Y, col, w) {
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
      arr.forEach(function (s, n) { var x = X(n + 1), y = Y(s[1]); if (n) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke();
    }

    function draw() {
      var T = api.tokens(), L = layout(), S = res.S, N = res.N;
      ctx.clearRect(0, 0, cv.w, cv.h);
      // ① 범유전체·핵심
      var R = L[0], ymax = S.pan[N - 1][2] * 1.05, X = function (n) { return R.x + (n - 1) / Math.max(1, N - 1) * R.w; };
      var Y = function (v) { return R.y + R.h - v / ymax * R.h; };
      var stp = niceStep(ymax, 4), yv = []; for (var v = 0; v <= ymax; v += stp) yv.push(v);
      var xs = niceStep(N, 5), xv = [1]; for (v = xs; v <= N; v += xs) xv.push(v);
      ticksX(R, T, xv, X); ticksY(R, T, yv, Y, kfmt);
      ctx.globalAlpha = 0.35; band(S.pan, X, Y, 0, T.figBlue); band(S.core, X, Y, 0, T.figGreen); ctx.globalAlpha = 1;
      curve(S.pan, X, Y, T.figBlue, 2.4); curve(S.core, X, Y, T.figGreen, 2.4);
      frame(R, T, '① 범유전체와 핵심 유전자', '유전체 수 N', '유전자 수');
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.textAlign = 'right'; ctx.fillStyle = T.figBlue; ctx.fillText('범유전체 ' + kfmt(S.pan[N - 1][1]), R.x + R.w - 6, Math.min(Y(S.pan[N - 1][1]) + 18, R.y + R.h - 30));
      ctx.fillStyle = T.figGreen; ctx.textBaseline = 'bottom'; ctx.fillText('핵심 ' + kfmt(S.core[N - 1][1]) + (st.strict ? '' : ' (95% 기준)'), R.x + R.w - 6, Y(S.core[N - 1][2]) - 4);
      // ② 로그–로그
      R = L[1];
      var lx0 = 0, lx1 = Math.log10(Math.max(N, 10)), pos = [];
      S.nw.forEach(function (s, n) { if (n > 0 && s[1] > 0) pos.push(s[1]); });
      var ly1 = Math.ceil(Math.log10(1.6 * Math.max.apply(null, pos.concat([10])))), ly0 = Math.min(0, Math.floor(Math.log10(Math.min.apply(null, pos.concat([ly1 > 1 ? 10 : 1])))));
      if (ly1 - ly0 < 2) ly0 = ly1 - 2;
      var LX = function (n) { return R.x + (Math.log10(n) - lx0) / (lx1 - lx0) * R.w; };
      var LY = function (c) { return R.y + R.h - (Math.log10(c) - ly0) / (ly1 - ly0) * R.h; };
      var dec = []; for (var d = 0; d <= lx1 + 1e-9; d++) dec.push(Math.pow(10, d));
      if (N < 10) dec = [1, 2, 5, 10];
      ticksX(R, T, dec, LX);
      var dv = []; for (d = ly0; d <= ly1; d++) dv.push(Math.pow(10, d)); ticksY(R, T, dv, LY, kfmt);
      ctx.save(); ctx.beginPath(); ctx.rect(R.x, R.y, R.w, R.h); ctx.clip();
      S.nw.forEach(function (s, n) {
        if (n === 0 || s[1] <= 0) return;
        var x = LX(n + 1);
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, LY(Math.max(s[0], Math.pow(10, ly0)))); ctx.lineTo(x, LY(Math.max(s[2], Math.pow(10, ly0)))); ctx.stroke();
        ctx.fillStyle = T.figViolet; ctx.beginPath(); ctx.arc(x, LY(s[1]), 3.2, 0, 7); ctx.fill();
      });
      if (isFinite(res.alpha)) {
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.8; ctx.setLineDash([6, 4]); ctx.beginPath();
        ctx.moveTo(LX(2), LY(res.kap * Math.pow(2, -res.alpha))); ctx.lineTo(LX(N), LY(res.kap * Math.pow(N, -res.alpha))); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.restore();
      frame(R, T, '② 새 유전자 수 n(N), 로그–로그', '유전체 수 N', '새 유전자 수');
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
      if (isFinite(res.alpha)) {
        ctx.fillStyle = T.figRed; ctx.fillText('α = ' + res.alpha.toFixed(2) + (res.alpha <= 1 ? ' → 열림' : ' → 닫힘'), R.x + R.w - 6, R.y + 6);
      } else { ctx.fillStyle = T.figMuted; ctx.fillText('맞춤 불가(N 이 작거나 새 유전자 없음)', R.x + R.w - 6, R.y + 6); }
      // ③ 빈도 분포
      R = L[2];
      var nb = Math.min(N, 20), bins = new Array(nb).fill(0);
      for (var k = 1; k <= N; k++) { var b = Math.min(nb - 1, Math.floor((k - 1) / N * nb)); bins[b] += res.freq[k]; }
      var bmax = Math.max.apply(null, bins.concat([1])) * 1.08, BY = function (c) { return R.y + R.h - c / bmax * R.h; };
      var st2 = niceStep(bmax, 4), bv = []; for (v = 0; v <= bmax; v += st2) bv.push(v);
      ticksY(R, T, bv, BY, kfmt);
      var bw = R.w / nb;
      for (b = 0; b < nb; b++) { ctx.fillStyle = b === nb - 1 ? T.figGreen : b === 0 ? T.figAmber : T.figMuted; ctx.fillRect(R.x + b * bw + 1, BY(bins[b]), bw - 2, R.y + R.h - BY(bins[b])); }
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText('1', R.x + bw / 2, R.y + R.h + 3); ctx.fillText(String(N), R.x + R.w - bw / 2, R.y + R.h + 3);
      frame(R, T, '③ 유전자가 들어 있는 균주 수', '들어 있는 균주 수 (1 ~ ' + N + ')', '유전자 수');
      ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.font = '11px ' + T.fontBody;
      ctx.fillStyle = T.figAmber; ctx.fillText('드문', R.x + bw * 1.2, BY(bins[0]) - 2 < R.y + 12 ? R.y + 12 : BY(bins[0]) - 2);
      ctx.fillStyle = T.figGreen; ctx.fillText('모두', R.x + R.w - bw * 0.8, BY(bins[nb - 1]) - 2 < R.y + 12 ? R.y + 12 : BY(bins[nb - 1]) - 2);
      // ④ 기록
      R = L[3];
      var amax = 2.0, AX = function (f) { return R.x + f / 0.9 * R.w; }, AY = function (a) { return R.y + R.h - Math.max(0, Math.min(a, amax)) / amax * R.h; };
      ticksX(R, T, [0, 0.3, 0.6, 0.9], AX, function (v) { return Math.round(v * 100) + '%'; });
      ticksY(R, T, [0, 0.5, 1, 1.5, 2], AY);
      ctx.strokeStyle = T.figRed; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(R.x, AY(1)); ctx.lineTo(R.x + R.w, AY(1)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
      ctx.fillText('α = 1: 위는 닫힘, 아래는 열림', R.x + R.w - 4, AY(1) - 2);
      rec.forEach(function (q) { ctx.beginPath(); ctx.arc(AX(q.f), AY(q.a), 4.5, 0, 7); ctx.fillStyle = q.strict ? T.figViolet : T.figTeal; ctx.fill(); ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1; ctx.stroke(); });
      frame(R, T, '④ 기록: 편향 비율과 α', '거의 같은 균주의 비율', 'α');
      if (!rec.length) { ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('「기록」을 누르면 점이 쌓인다', R.x + R.w / 2, R.y + R.h * 0.72); }
    }
    function readouts() {
      var S = res.S, N = res.N;
      var h = Math.max(1, Math.floor(N / 2)); rP.set(Math.round(S.pan[N - 1][1]).toLocaleString('en-US') + ' (N = ' + N + '); N = ' + h + ' 에서 ' + Math.round(S.pan[h - 1][0]).toLocaleString('en-US') + '~' + Math.round(S.pan[h - 1][2]).toLocaleString('en-US'));
      rC.set(Math.round(S.core[N - 1][1]).toLocaleString('en-US') + (st.strict ? ' (모든 균주)' : ' (95% 이상)'));
      rA.set(isFinite(res.alpha) ? res.alpha.toFixed(2) + (res.alpha <= 1 ? ' (열림)' : ' (닫힘)') + ', κ = ' + Math.round(res.kap) : '—');
      rJ.set(st.M ? j0.toFixed(1) + ', 균주당 부속 유전자 평균 ' + Math.round(res.accMean) : '부속 유전자 풀 없음');
    }
    var pending = 0;
    function update() { simulate(); draw(); readouts(); }
    function later() { if (pending) clearTimeout(pending); pending = setTimeout(function () { pending = 0; update(); }, 40); }
    function flush() { if (pending) { clearTimeout(pending); pending = 0; update(); } }
    api.onResize(function () { if (res) draw(); });

    var g1 = api.group();
    var sC = api.slider({ parent: g1, id: 'mj-pangenome-sampling-bench-c', label: '핵심 유전자 C', min: 1000, max: 4000, step: 100, value: st.C, format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.C = v; later(); } });
    var sM = api.slider({ parent: g1, id: 'mj-pangenome-sampling-bench-m', label: '부속 유전자 풀 M', min: 0, max: 50000, step: 1000, value: st.M, format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.M = v; later(); } });
    var sA = api.slider({ parent: g1, id: 'mj-pangenome-sampling-bench-a', label: '빈도 분포의 지수 a', min: 0.4, max: 2.0, step: 0.05, value: st.a, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.a = v; later(); } });
    var sAcc = api.slider({ parent: g1, id: 'mj-pangenome-sampling-bench-acc', label: '균주당 부속 유전자 수', min: 200, max: 3000, step: 50, value: st.acc, format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.acc = v; later(); } });
    var g2 = api.group();
    var sN = api.slider({ parent: g2, id: 'mj-pangenome-sampling-bench-n', label: '유전체 수 N', min: 2, max: 200, step: 1, value: st.N, format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.N = v; later(); } });
    var sB = api.slider({ parent: g2, id: 'mj-pangenome-sampling-bench-bias', label: '거의 같은 균주의 비율', min: 0, max: 0.9, step: 0.05, value: st.bias, format: function (v) { return Math.round(v * 100) + '%'; }, onInput: function (v) { st.bias = v; later(); } });
    var g3 = api.group();
    api.button('기록', function () { flush(); if (res && isFinite(res.alpha)) { rec.push({ f: st.bias, a: res.alpha, strict: st.strict }); draw(); } }, { parent: g3, primary: true });
    api.button('기록 지우기', function () { rec = []; draw(); }, { parent: g3 });
    api.button('새 균주 뽑기', function () { seed = (seed + 1013904223) | 0; update(); }, { parent: g3 });
    api.button('핵심의 정의 바꾸기', function () { st.strict = !st.strict; update(); }, { parent: g3 });
    api.button('활동 A 설정', function () {
      st.C = 3000; st.M = 20000; st.a = 0.8; st.N = 30; st.bias = 0;
      j0 = 200; st.acc = Math.round(expAcc(200));
      sC.set(3000); sM.set(20000); sA.set(0.8); sAcc.set(st.acc); sN.set(30); sB.set(0);
    }, { parent: g3 });
    update();
  },
});
