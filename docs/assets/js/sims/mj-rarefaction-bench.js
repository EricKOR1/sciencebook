/* 미생물학 7 ①·②: 군집 표본 추출·희박화 실험대 — 참값을 아는 가상 군집에서 읽기를 뽑아 희박화 곡선·Chao1·포괄도·유효 종 수와 조성 자료의 착시를 본다 */
Sims.register('mj-rarefaction-bench', {
  title: '군집 표본 추출·희박화 실험대 — 몇 개를 읽어야 몇 종을 보는가',
  caption: '참 종 수와 순위–풍부도 분포(기하 계열 또는 로그 정규, 우점도)를 정한 가상 군집에서 시료마다 정한 읽기 수만큼 무작위로 읽기를 뽑는다. ‘표본 더 뽑기’를 누를 때마다 시료마다 새 표본이 하나씩 뽑혀, 왼쪽 위에는 희박화 곡선 E[Sn](같은 시료를 되풀이해 뽑은 곡선들의 범위는 옅은 띠, 평균은 실선, 군집의 기대 곡선은 회색 점선), 오른쪽 위에는 마지막 표본의 추정값을 참값으로 나눈 비(세로선 1 = 참값), 왼쪽 아래에는 뽑을 때마다 쌓이는 관찰 종 수(빈 점)와 Chao1(채운 점)이 찍힌다. 기하 계열 군집에서는 얕은 깊이의 Chao1 이 참 종 수보다 낮게 나오고(Chao1 은 하한 추정), 서열 오류율을 올리면 가짜 한 번 종이 F₁ 을 부풀려 Chao1 이 참값을 넘는다(오류가 섞인 점은 주황 테두리). 오른쪽 아래는 1 위 분류군만 k 배로 늘리는 처리 전후의 상대 풍부도이며, 총량(정량 PCR)을 켜야 나머지 분류군이 그대로라는 것이 보인다. 읽기는 복원 추출(다항 분포)로 뽑았고(세포 수가 읽기 수보다 훨씬 많은 경우와 같다), 희박화 곡선은 각 표본에서 비복원 추출의 초기하 식으로 계산했다. 서열 오류 읽기는 하나하나가 새 ASV 가 된다고 단순화했다.',
  init: function (api) {
    var COLS = ['figBlue', 'figRed', 'figGreen', 'figViolet'];
    var st = { S: 150, shape: 'geo', dom: 62, ns: 2, ld: [3, 4, 3.5, 2.5], err: 0, k: 5, treat: false, qpcr: false };
    var comm = null;              // {p, S, H, D2, expCurve}
    var samples = [];             // [{reps:[{curve, stats}], ...}]
    var recs = [];                // [{d, sobs, chao, err, si}]
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.75 : 0.92; }, label: '희박화 곡선, 추정값과 참값의 비, 추정값 기록, 처리 전후 상대·절대 풍부도' });
    var ctx = cv.ctx;

    var rTrue = api.readout('참값: ');
    var rLast = api.readout('마지막 표본(시료 1): ');
    var rRec = api.readout('기록한 표본 ');

    var g0 = api.group();
    api.button('표본 더 뽑기', function () { drawMore(); }, { parent: g0, primary: true });
    api.button('기록 지우기', function () { recs = []; samples.forEach(function (s) { s.reps = []; }); draw(); }, { parent: g0 });
    var shapeBtns = [['geo', '기하 계열'], ['ln', '로그 정규']].map(function (s) {
      return api.button(s[1], function () { st.shape = s[0]; syncShape(); rebuild(true); }, { parent: g0, toggle: true, pressed: s[0] === st.shape });
    });
    var g1 = api.group();
    api.slider({ parent: g1, id: 'mj-rarefaction-bench-s', label: '참 종 수 S', min: 10, max: 500, step: 10, value: st.S,
      format: function (v) { return String(v); }, onInput: function (v) { st.S = v; rebuild(true); } });
    var sDom = api.slider({ parent: g1, id: 'mj-rarefaction-bench-dom', label: '우점도', min: 0, max: 100, step: 1, value: st.dom,
      format: domFmt, onInput: function (v) { st.dom = v; rebuild(true); } });
    api.slider({ parent: g1, id: 'mj-rarefaction-bench-err', label: '서열 오류율', min: 0, max: 1, step: 0.05, value: st.err,
      format: function (v) { return v.toFixed(2) + ' %'; }, onInput: function (v) { st.err = v; samples.forEach(function (s) { s.reps = []; }); draw(); } });
    var g2 = api.group();
    api.slider({ parent: g2, id: 'mj-rarefaction-bench-n', label: '시료 수', min: 2, max: 4, step: 1, value: st.ns,
      format: function (v) { return String(v); }, onInput: function (v) { st.ns = v; syncDepth(); draw(); } });
    var dSl = [0, 1, 2, 3].map(function (i) {
      return api.slider({ parent: g2, id: 'mj-rarefaction-bench-d' + (i + 1), label: '시료 ' + (i + 1) + ' 읽기 수', min: 2, max: Math.log10(50000), step: 0.05, value: st.ld[i],
        format: function (v) { return fmtInt(depth(v)); }, onInput: function (v) { st.ld[i] = v; if (samples[i]) samples[i].reps = []; draw(); } });
    });
    var g3 = api.group();
    var tBtn = api.button('처리 적용(1 위 분류군 × k)', function (b) { st.treat = !st.treat; b.setAttribute('aria-pressed', st.treat ? 'true' : 'false'); draw(); }, { parent: g3, toggle: true, pressed: false });
    api.slider({ parent: g3, id: 'mj-rarefaction-bench-k', label: '처리 배수 k', min: -1, max: 1, step: 0.02, value: Math.log10(st.k),
      format: function (v) { var k = Math.pow(10, v); return (k < 1 ? k.toFixed(2) : k.toFixed(1)) + ' 배'; }, onInput: function (v) { st.k = Math.pow(10, v); draw(); } });
    var qBtn = api.button('총량(정량 PCR) 보기', function (b) { st.qpcr = !st.qpcr; b.setAttribute('aria-pressed', st.qpcr ? 'true' : 'false'); draw(); }, { parent: g3, toggle: true, pressed: false });

    function depth(lv) { var d = Math.pow(10, lv); return d < 1000 ? Math.round(d / 10) * 10 : Math.round(d / 100) * 100; }
    function fmtInt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
    function domFmt(v) { return st.shape === 'geo' ? v + ' (공비 ' + (1 - 0.005 * Math.pow(40, v / 100)).toFixed(3) + ')' : v + ' (σ ' + (0.5 + 2.5 * v / 100).toFixed(2) + ')'; }
    function syncShape() { shapeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', (i === 0 ? 'geo' : 'ln') === st.shape ? 'true' : 'false'); }); sDom.set(st.dom); }
    function syncDepth() { dSl.forEach(function (s, i) { s.input.disabled = i >= st.ns; }); }

    /* ── 수학 ── */
    var LC = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    function lgamma(x) {
      if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lgamma(1 - x);
      x -= 1; var a = LC[0], t = x + 7.5;
      for (var i = 1; i < 9; i++) a += LC[i] / (x + i);
      return 0.9189385332046727 + (x + 0.5) * Math.log(t) - t + Math.log(a);
    }
    function lnC(n, k) { return lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1); }
    function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    function binom(n, p) {
      if (n <= 0 || p <= 0) return 0;
      if (p >= 1) return n;
      if (p > 0.5) return n - binom(n, 1 - p);
      var np = n * p;
      if (np < 30) {
        var q = 1 - p, s = p / q, a = (n + 1) * s, r = Math.exp(n * Math.log(q)), u = Math.random(), x = 0;
        while (u > r && x < n) { u -= r; x++; r *= (a / x - s); }
        return x;
      }
      var y = Math.round(np + gauss() * Math.sqrt(np * (1 - p)));
      return Math.max(0, Math.min(n, y));
    }
    function multinom(n, p) {
      var c = new Array(p.length), rem = n, remp = 1;
      for (var i = 0; i < p.length; i++) {
        if (rem <= 0) { c[i] = 0; continue; }
        var pi = i === p.length - 1 ? 1 : Math.min(1, p[i] / Math.max(remp, 1e-300));
        var x = binom(rem, pi); c[i] = x; rem -= x; remp -= p[i];
      }
      return c;
    }
    /* 희박화 곡선(초기하): 같은 개수의 종을 묶어 계산 */
    function rarefy(counts, N, grid) {
      var byN = {};
      counts.forEach(function (x) { if (x > 0) byN[x] = (byN[x] || 0) + 1; });
      var keys = Object.keys(byN).map(Number);
      return grid.map(function (n) {
        if (n >= N) return keys.reduce(function (s, k) { return s + byN[k]; }, 0);
        var lt = lnC(N, n), s = 0;
        keys.forEach(function (Ni) { var miss = (N - Ni < n) ? 0 : Math.exp(lnC(N - Ni, n) - lt); s += byN[Ni] * (1 - miss); });
        return s;
      });
    }
    function gridFor(d) { var g = [], m = 28; for (var i = 0; i <= m; i++) g.push(Math.round(Math.pow(10, 1 + (Math.log10(d) - 1) * i / m))); g[0] = 10; g[m] = d; return g; }

    function rebuild(clearRec) {
      var S = st.S, w = [], i;
      if (st.shape === 'geo') { var r = 1 - 0.005 * Math.pow(40, st.dom / 100); for (i = 0; i < S; i++) w.push(Math.pow(r, i)); }
      else {
        var sg = 0.5 + 2.5 * st.dom / 100;
        for (i = 0; i < S; i++) w.push(Math.exp(sg * qnorm(1 - (i + 0.5) / S)));
      }
      var tot = w.reduce(function (a, b) { return a + b; }, 0);
      var p = w.map(function (v) { return v / tot; });
      var H = -p.reduce(function (s, v) { return s + (v > 0 ? v * Math.log(v) : 0); }, 0);
      var D2 = 1 / p.reduce(function (s, v) { return s + v * v; }, 0);
      comm = { p: p, S: S, eH: Math.exp(H), D2: D2 };
      samples = [0, 1, 2, 3].map(function () { return { reps: [] }; });
      if (clearRec) recs = [];
      draw();
    }
    function qnorm(u) { // 역정규 누적 분포(Acklam 근사)
      var a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239],
        b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572],
        c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783],
        d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416], q, r;
      if (u < 0.02425) { q = Math.sqrt(-2 * Math.log(u)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
      if (u > 1 - 0.02425) { q = Math.sqrt(-2 * Math.log(1 - u)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
      q = u - 0.5; r = q * q;
      return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
    }
    function oneSample(d) {
      var e = st.err / 100, m = e > 0 ? binom(d, e) : 0;
      var c = multinom(d - m, comm.p);
      var all = c.slice(); for (var j = 0; j < m; j++) all.push(1);
      var obs = all.filter(function (x) { return x > 0; });
      var F1 = obs.filter(function (x) { return x === 1; }).length, F2 = obs.filter(function (x) { return x === 2; }).length;
      var sobs = obs.length, chao = sobs + (F2 > 0 ? F1 * F1 / (2 * F2) : F1 * (F1 - 1) / 2);
      var H = 0, s2 = 0; obs.forEach(function (x) { var q = x / d; H -= q * Math.log(q); s2 += q * q; });
      var tc = 0; for (var i = 0; i < c.length; i++) if (c[i] > 0) tc += comm.p[i];
      tc *= (1 - e);
      var grid = gridFor(d);
      return { d: d, grid: grid, curve: rarefy(all, d, grid), sobs: sobs, chao: chao, cov: 1 - F1 / d, tcov: tc, eH: Math.exp(H), D2: 1 / s2, err: m > 0 };
    }
    function drawMore() {
      for (var i = 0; i < st.ns; i++) {
        var d = depth(st.ld[i]); var r = oneSample(d);
        samples[i].reps.push(r); if (samples[i].reps.length > 40) samples[i].reps.shift();
        recs.push({ d: d, sobs: r.sobs, chao: r.chao, err: r.err, si: i });
      }
      draw();
    }

    /* ── 그리기 ── */
    function panels() {
      var W = cv.w, H = cv.h, P = [];
      if (W >= 560) { var hw = W / 2, hh = H / 2; P = [[0, 0, hw, hh], [hw, 0, hw, hh], [0, hh, hw, hh], [hw, hh, hw, hh]]; }
      else { var q = H / 4; P = [[0, 0, W, q], [0, q, W, q], [0, 2 * q, W, q], [0, 3 * q, W, q]]; }
      return P;
    }
    function lx(v, a, b, x0, w) { return x0 + w * (Math.log10(v) - Math.log10(a)) / (Math.log10(b) - Math.log10(a)); }
    function axes(T, x0, y0, w, h, title) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, w, h);
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, x0, y0 - 8);
    }
    function logTicksX(T, x0, y0, w, h, a, b) {
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [10, 100, 1000, 10000, 50000].forEach(function (v) {
        if (v < a || v > b) return; var x = lx(v, a, b, x0, w);
        ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + h); ctx.stroke();
        ctx.fillText(v >= 10000 ? (v / 1000) + '천' : String(v), x, y0 + h + 13);
      });
    }
    function yTicks(T, x0, y0, w, h, ymax) {
      var step = niceStep(ymax / 4); ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      for (var v = 0; v <= ymax + 1e-9; v += step) {
        var y = y0 + h - h * v / ymax;
        ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + w, y); ctx.stroke();
        ctx.fillText(String(Math.round(v)), x0 - 4, y + 4);
      }
    }
    function niceStep(x) { var e = Math.pow(10, Math.floor(Math.log10(x))), f = x / e; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e; }

    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var P = panels();
      var maxY = comm.S * 1.15;
      samples.forEach(function (s) { s.reps.forEach(function (r) { maxY = Math.max(maxY, r.sobs * 1.08); }); });
      recs.forEach(function (r) { maxY = Math.max(maxY, r.chao * 1.08); });
      maxY = Math.min(maxY, comm.S * 4);
      drawRare(T, P[0], maxY); drawRatio(T, P[1]); drawRec(T, P[2], maxY); drawTreat(T, P[3]);
      rTrue.set('S ' + comm.S + ', exp(H′) ' + comm.eH.toFixed(1) + ', 1/Σp² ' + comm.D2.toFixed(1));
      var l = samples[0].reps[samples[0].reps.length - 1];
      rLast.set(l ? '관찰 ' + l.sobs + ', Chao1 ' + l.chao.toFixed(1) + ', 포괄도 ' + l.cov.toFixed(3) : '아직 없음');
      rRec.set(String(recs.length / 1 | 0) + ' 개');
    }
    function drawRare(T, p, maxY) {
      var x0 = p[0] + 44, y0 = p[1] + 26, w = p[2] - 58, h = p[3] - 58, a = 10, b = 50000;
      axes(T, x0, y0, w, h, '희박화 곡선(같은 시료를 되풀이한 범위·평균)');
      logTicksX(T, x0, y0, w, h, a, b); yTicks(T, x0, y0, w, h, maxY);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText('읽기 수 n (로그 눈금)', x0 + w / 2, y0 + h + 27);
      // 군집의 기대 곡선
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.beginPath();
      for (var i = 0; i <= 60; i++) {
        var n = Math.pow(10, 1 + (Math.log10(b) - 1) * i / 60), s = 0;
        comm.p.forEach(function (q) { s += 1 - Math.exp(n * Math.log(1 - q)); });
        var X = lx(n, a, b, x0, w), Y = y0 + h - h * s / maxY; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
      }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([2, 3]);
      var yS = y0 + h - h * comm.S / maxY; ctx.beginPath(); ctx.moveTo(x0, yS); ctx.lineTo(x0 + w, yS); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody; ctx.fillText('참 종 수 ' + comm.S, x0 + 4, yS - 4);
      var any = false;
      for (var si = 0; si < st.ns; si++) {
        var reps = samples[si].reps; if (!reps.length) continue; any = true;
        var col = T[COLS[si]], g = reps[0].grid, lo = [], hi = [], mean = [];
        g.forEach(function (n, j) {
          var v = reps.map(function (r) { return r.curve[j]; });
          lo.push(Math.min.apply(null, v)); hi.push(Math.max.apply(null, v)); mean.push(v.reduce(function (s, x) { return s + x; }, 0) / v.length);
        });
        ctx.globalAlpha = 0.22; ctx.fillStyle = col; ctx.beginPath();
        g.forEach(function (n, j) { var X = lx(n, a, b, x0, w), Y = y0 + h - h * hi[j] / maxY; if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
        for (var j = g.length - 1; j >= 0; j--) ctx.lineTo(lx(g[j], a, b, x0, w), y0 + h - h * lo[j] / maxY);
        ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
        ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath();
        g.forEach(function (n, j) { var X = lx(n, a, b, x0, w), Y = y0 + h - h * Math.min(mean[j], maxY) / maxY; if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
        ctx.stroke();
        var xe = lx(g[g.length - 1], a, b, x0, w), ye = y0 + h - h * Math.min(mean[g.length - 1], maxY) / maxY;
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(xe, ye, 3.5, 0, 7); ctx.fill();
        ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('시료 ' + (si + 1) + ' (' + reps.length + '회)', xe + 6, ye + (si % 2 ? 14 : -6));
      }
      if (!any) { ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('‘표본 더 뽑기’를 눌러 읽기를 뽑아 보자', x0 + w / 2, y0 + h * 0.62); }
    }
    function drawRatio(T, p) {
      var x0 = p[0] + 78, y0 = p[1] + 26, w = p[2] - 128, h = p[3] - 48;
      axes(T, x0, y0, w, h, '마지막 표본의 추정값 ÷ 참값');
      var rows = [['관찰 종 수', function (r) { return r.sobs; }, function () { return comm.S; }, 0],
        ['Chao1', function (r) { return r.chao; }, function () { return comm.S; }, 1],
        ['포괄도', function (r) { return r.cov; }, function (r) { return r.tcov; }, 3],
        ['exp(H′)', function (r) { return r.eH; }, function () { return comm.eH; }, 1],
        ['1/Σp²', function (r) { return r.D2; }, function () { return comm.D2; }, 1]];
      var X = function (v) { return x0 + w * Math.min(v, 2) / 2; };
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [0, 0.5, 1, 1.5, 2].forEach(function (v) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(X(v), y0); ctx.lineTo(X(v), y0 + h); ctx.stroke(); ctx.fillText(v.toFixed(1), X(v), y0 + h + 13); });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(X(1), y0); ctx.lineTo(X(1), y0 + h); ctx.stroke(); ctx.lineWidth = 1;
      var rh = h / rows.length, any = false;
      rows.forEach(function (row, k) {
        var yc = y0 + rh * k;
        ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.font = '12px ' + T.fontBody; ctx.fillText(row[0], x0 - 6, yc + rh / 2 + 4);
        var bh = Math.min(11, (rh - 8) / st.ns);
        for (var si = 0; si < st.ns; si++) {
          var reps = samples[si].reps; if (!reps.length) continue; any = true;
          var r = reps[reps.length - 1], v = row[1](r), tv = row[2](r), q = v / tv;
          var yb = yc + 4 + si * bh;
          ctx.fillStyle = T[COLS[si]]; ctx.fillRect(x0, yb, X(q) - x0, bh - 2);
          if (row[0] === 'Chao1' && r.err) { ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2; ctx.strokeRect(x0, yb, X(q) - x0, bh - 2); ctx.lineWidth = 1; }
          ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
          ctx.fillText(row[3] ? v.toFixed(row[3]) : String(v), Math.min(X(q), x0 + w) + 3, yb + bh - 3);
        }
      });
      if (!any) { ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('표본을 뽑으면 막대가 나타난다', x0 + w / 2, y0 + h / 2); }
    }
    function drawRec(T, p, maxY) {
      var x0 = p[0] + 44, y0 = p[1] + 26, w = p[2] - 58, h = p[3] - 58, a = 100, b = 50000;
      axes(T, x0, y0, w, h, '기록: 깊이에 따른 관찰 종 수(빈 점)·Chao1(채운 점)');
      logTicksX(T, x0, y0, w, h, a, b); yTicks(T, x0, y0, w, h, maxY);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontBody; ctx.fillText('읽기 수(로그 눈금)', x0 + w / 2, y0 + h + 27);
      var yS = y0 + h - h * comm.S / maxY;
      ctx.strokeStyle = T.figInk; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(x0, yS); ctx.lineTo(x0 + w, yS); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText('참 종 수', x0 + 4, yS - 4);
      recs.forEach(function (r) {
        var X = lx(r.d, a, b, x0, w) + (Math.random() - 0.5) * 0, col = T[COLS[r.si]];
        var Ys = y0 + h - h * Math.min(r.sobs, maxY) / maxY, Yc = y0 + h - h * Math.min(r.chao, maxY) / maxY;
        ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(X - 3, Ys, 3.5, 0, 7); ctx.stroke();
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X + 3, Yc, 3.8, 0, 7); ctx.fill();
        if (r.err) { ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X + 3, Yc, 5.5, 0, 7); ctx.stroke(); }
      });
      ctx.lineWidth = 1;
      if (!recs.length) { ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('아직 기록이 없다', x0 + w / 2, y0 + h * 0.75); }
    }
    function drawTreat(T, p) {
      var x0 = p[0] + 44, y0 = p[1] + 26, w = p[2] - 58, h = p[3] - 76;
      axes(T, x0, y0, w, h, st.qpcr ? '처리 전후: 상대 풍부도와 절대량' : '처리 전후: 상대 풍부도(앰플리콘 비율)');
      var k = st.treat ? st.k : 1, pp = comm.p;
      var top = [pp[0], pp[1], pp[2], pp[3]], rest = 1 - top.reduce(function (s, v) { return s + v; }, 0);
      var bef = top.concat([rest]), aft = [pp[0] * k, pp[1], pp[2], pp[3], rest], tot = aft.reduce(function (s, v) { return s + v; }, 0);
      var cols = [T.figBlue, T.figRed, T.figGreen, T.figViolet, T.figLine];
      var bars = [['전(비율)', bef, 1, 1], ['후(비율)', aft.map(function (v) { return v / tot; }), 1, 1]];
      var amax = Math.max(1, tot);
      if (st.qpcr) { bars.push(['전(절대)', bef, 1 / amax, 0]); bars.push(['후(절대)', aft, 1 / amax, 0]); }
      var bw = Math.min(46, w / (bars.length * 1.7));
      bars.forEach(function (bar, i) {
        var xc = x0 + w * (i + 0.5) / bars.length, yb = y0 + h;
        bar[1].forEach(function (v, j) {
          var hh = h * v * bar[2]; ctx.fillStyle = cols[j]; ctx.fillRect(xc - bw / 2, yb - hh, bw, hh);
          ctx.strokeStyle = T.paper; ctx.strokeRect(xc - bw / 2, yb - hh, bw, hh); yb -= hh;
        });
        ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(bar[0], xc, y0 + h + 13);
        if (!bar[3]) ctx.fillText('합 ' + (bar[0].charAt(0) === '전' ? '1.00' : tot.toFixed(2)), xc, yb - 4);
      });
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      var lab = ['1 위', '2 위', '3 위', '4 위', '나머지'], lx0 = x0, ly = y0 + h + 30;
      lab.forEach(function (s, j) { ctx.fillStyle = cols[j]; ctx.fillRect(lx0, ly - 9, 10, 10); ctx.fillStyle = T.figInk; ctx.fillText(s, lx0 + 13, ly); lx0 += 13 + ctx.measureText(s).width + 10; });
      ctx.fillStyle = T.figMuted;
      ctx.fillText(st.treat ? (st.qpcr ? '절대량: 처리 전 총량 = 1' : '총량을 켜면 절대량 막대가 나타난다') : '‘처리 적용’을 누르면 1 위 분류군만 k 배', x0, ly + 16);
    }
    syncDepth();
    rebuild(true);
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
  },
});
