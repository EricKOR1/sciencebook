/* 유전학 2 ⑨: 미토콘드리아 병목과 문턱 — 자녀마다 N 개를 이항 추출한 이형 세포질 수준의 분포, 문턱 이상 확률, 세대를 거듭한 계열의 갈라짐 */
Sims.register('mj-mito-bottleneck', {
  title: '미토콘드리아 병목과 문턱 — 자녀 사이의 흩어짐',
  caption: '어머니의 돌연변이 mtDNA 비율 p, 병목 크기 N, 조직 문턱 T, 자녀 수를 바꾸어 보자. 자녀마다 사본 N 개를 무작위로 뽑아(이항 분포 B(N, p)) 그 비율 그대로 불어난다고 둔 모형이다. 막대는 모의 실험 결과, 점은 이론 분포, 빨간 부분은 문턱 이상(형질이 나타날 수 있는 자녀)이다. \'다음 세대\'를 누르면 각 자녀가 다시 어머니가 되어 같은 병목을 거치고, 계열들이 0 과 1 쪽으로 갈라져 고정된다(오른쪽 선은 계열 12 개의 경로). 선택·측정 오차·조직 차이는 무시했다.',
  init: function (api) {
    var st = { p: 0.30, N: 30, T: 0.60, M: 500, gen: 1, lv: [], paths: [], dist: null, auto: false };
    var GMAX = 12;
    var seed = 9137;
    function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    function binom(N, p) { var k = 0; for (var i = 0; i < N; i++) if (rnd() < p) k++; return k; }
    function lnC(n, k) { var s = 0; for (var i = 1; i <= k; i++) s += Math.log(n - k + i) - Math.log(i); return s; }
    function pmf(N, p) {
      var o = []; for (var k = 0; k <= N; k++) {
        if (p <= 0) o.push(k === 0 ? 1 : 0); else if (p >= 1) o.push(k === N ? 1 : 0);
        else o.push(Math.exp(lnC(N, k) + k * Math.log(p) + (N - k) * Math.log(1 - p)));
      } return o;
    }
    function step(dist) {   // 이론 분포(k/N 위의 확률)를 한 세대 진행
      var N = st.N, o = new Array(N + 1).fill(0);
      for (var j = 0; j <= N; j++) { if (dist[j] < 1e-15) continue; var q = pmf(N, j / N); for (var k = 0; k <= N; k++) o[k] += dist[j] * q[k]; }
      return o;
    }
    function kmin() { return Math.ceil(st.T * st.N - 1e-9); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.3 : 0.5; }, label: '자녀 수준의 히스토그램과 세대별 계열' });
    var ctx = cv.ctx;
    var rGen = api.readout('세대 '), rSim = api.readout('문턱 이상(모의) '), rTh = api.readout('문턱 이상(이론) '), rSd = api.readout('평균 ± 표준 편차(이론) '), rFix = api.readout('0 또는 1 에 고정 ');

    api.slider({ id: 'mj-mito-bottleneck-p', label: '어머니의 돌연변이 비율 p', min: 0, max: 1, step: 0.01, value: st.p, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.p = v; reset(); } });
    api.slider({ id: 'mj-mito-bottleneck-n', label: '병목 크기 N', min: 2, max: 200, step: 1, value: st.N, format: function (v) { return v + ' 개'; }, onInput: function (v) { st.N = v; reset(); } });
    api.slider({ id: 'mj-mito-bottleneck-t', label: '조직 문턱 T', min: 0.5, max: 0.95, step: 0.01, value: st.T, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.T = v; readouts(); draw(); } });
    api.slider({ id: 'mj-mito-bottleneck-m', label: '자녀 수', min: 1, max: 1000, step: 1, value: st.M, format: function (v) { return v + ' 명'; }, onInput: function (v) { st.M = v; reset(); } });
    var g = api.group();
    api.button('다시 뽑기', function () { reset(); }, { primary: true, parent: g });
    api.button('다음 세대', function () { next(); }, { parent: g });
    var bAuto = api.button('세대 자동 진행', function () {
      if (api.reduced) { while (st.gen < GMAX) next(true); readouts(); draw(); return; }
      st.auto = !st.auto; bAuto.setAttribute('aria-pressed', st.auto ? 'true' : 'false'); if (st.auto) { if (st.gen >= GMAX) reset(); loop.play(); } else loop.pause();
    }, { toggle: true, pressed: false, parent: g });

    function reset() {
      st.gen = 1; st.lv = []; st.paths = [];
      for (var i = 0; i < st.M; i++) st.lv.push(binom(st.N, st.p) / st.N);
      for (i = 0; i < 12; i++) st.paths.push([st.p, i < st.lv.length ? st.lv[i] : binom(st.N, st.p) / st.N]);
      st.dist = pmf(st.N, st.p);
      readouts(); draw();
    }
    function next(quiet) {
      if (st.gen >= GMAX) return;
      st.gen++;
      st.lv = st.lv.map(function (x) { return binom(st.N, x) / st.N; });
      st.paths.forEach(function (pp, i) { pp.push(i < st.lv.length ? st.lv[i] : binom(st.N, pp[pp.length - 1]) / st.N); });
      st.dist = step(st.dist);
      if (!quiet) { readouts(); draw(); }
    }
    var acc = 0;
    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      acc += dt; if (acc < 0.7) return; acc = 0;
      if (st.gen >= GMAX) { st.auto = false; bAuto.setAttribute('aria-pressed', 'false'); loop.pause(); return; }
      next();
    });
    loop.pause();

    function readouts() {
      var km = kmin(), sim = st.lv.filter(function (x) { return x >= st.T - 1e-9; }).length / st.lv.length;
      var th = 0, mu = 0, m2 = 0, N = st.N;
      st.dist.forEach(function (q, k) { if (k >= km) th += q; mu += q * k / N; m2 += q * (k / N) * (k / N); });
      var fix = st.dist[0] + st.dist[N];
      rGen.set(st.gen + (st.gen === 1 ? ' (자녀)' : st.gen === 2 ? ' (손녀)' : st.gen === 3 ? ' (증손녀)' : ''));
      rSim.set((sim * 100).toFixed(1) + ' %');
      rTh.set(th < 0.0001 && th > 0 ? th.toExponential(1) : th.toFixed(4));
      rSd.set(mu.toFixed(2) + ' ± ' + Math.sqrt(Math.max(0, m2 - mu * mu)).toFixed(3));
      rFix.set((fix * 100).toFixed(1) + ' %');
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var A = narrow ? { x: 0, y: 0, w: w, h: h * 0.6 } : { x: 0, y: 0, w: w * 0.62, h: h };
      var B = narrow ? { x: 0, y: h * 0.62, w: w, h: h * 0.38 } : { x: w * 0.65, y: 0, w: w * 0.35, h: h };
      hist(T, A); paths(T, B);
    }
    function text(T, s, x, y, o) { o = o || {}; ctx.fillStyle = o.color || T.figInk; ctx.textAlign = o.align || 'center'; ctx.font = (o.bold ? '600 ' : '') + (o.size || 12) + 'px ' + (o.mono ? T.fontMono : T.fontBody); ctx.fillText(s, x, y); }
    function hist(T, r) {
      var L = r.x + 48, R = r.x + r.w - 12, Tp = r.y + 28, Bt = r.y + r.h - 36, N = st.N;
      var nb = N <= 50 ? N + 1 : 51, bw = (R - L) / nb;
      var bins = new Array(nb).fill(0), thb = new Array(nb).fill(0);
      function bi(x) { return N <= 50 ? Math.round(x * N) : Math.min(50, Math.round(x * 50)); }
      st.lv.forEach(function (x) { bins[bi(x)]++; });
      st.dist.forEach(function (q, k) { thb[bi(k / N)] += q; });
      var fr = bins.map(function (c) { return c / st.lv.length; });
      var ymax = Math.max(0.05, Math.max.apply(null, fr.concat(thb))) * 1.1;
      var sy = function (v) { return Bt - (Bt - Tp) * v / ymax; };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1;
      for (var t = 0; t <= 4; t++) { var v = ymax * t / 4; ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); text(T, (v * 100).toFixed(0) + '%', L - 6, sy(v) + 4, { align: 'right', size: 11, color: T.figMuted, mono: true }); }
      var xT = L + (R - L) * st.T;
      fr.forEach(function (f, i) {
        var center = N <= 50 ? i / N : i / 50, over = center >= st.T - 1e-9;
        var x = L + (R - L) * (N <= 50 ? i / (N + 1) : i / 51);
        ctx.fillStyle = over ? T.figSoftRed : T.figSoftBlue; ctx.strokeStyle = over ? T.figRed : T.figBlue; ctx.lineWidth = 1;
        if (f > 0) { ctx.fillRect(x + 1, sy(f), bw - 2, Bt - sy(f)); ctx.strokeRect(x + 1, sy(f), bw - 2, Bt - sy(f)); }
        if (thb[i] > 0.0005) { ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(x + bw / 2, sy(thb[i]), 2.6, 0, 2 * Math.PI); ctx.fill(); }
      });
      // 문턱 선 (막대 칸의 경계로)
      var iT = N <= 50 ? Math.ceil(st.T * N - 1e-9) : Math.ceil(st.T * 50 - 1e-9);
      var xb = L + (R - L) * iT / nb;
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(xb, Tp - 8); ctx.lineTo(xb, Bt); ctx.stroke(); ctx.setLineDash([]);
      text(T, '문턱 T = ' + st.T.toFixed(2), Math.min(xb + 4, R - 70), Tp - 12, { align: 'left', color: T.figRed, bold: true });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(L, Bt); ctx.lineTo(R, Bt); ctx.stroke();
      [0, 0.25, 0.5, 0.75, 1].forEach(function (v) { text(T, v.toFixed(2), L + (R - L) * (v * (nb - 1) + 0.5) / nb, Bt + 15, { size: 11, color: T.figMuted, mono: true }); });
      text(T, '자녀의 돌연변이 mtDNA 비율 (' + st.gen + '세대)', (L + R) / 2, Bt + 31, {});
      text(T, '어머니 p = ' + st.p.toFixed(2), L + 4, Tp - 12, { align: 'left', color: T.figMuted });
    }
    function paths(T, r) {
      var L = r.x + 34, R = r.x + r.w - 10, Tp = r.y + 28, Bt = r.y + r.h - 36;
      var sx = function (g) { return L + (R - L) * g / GMAX; }, sy = function (v) { return Bt - (Bt - Tp) * v; };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1;
      [0, 0.5, 1].forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); text(T, v.toFixed(1), L - 5, sy(v) + 4, { align: 'right', size: 11, mono: true, color: T.figMuted }); });
      ctx.strokeStyle = T.figRed; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(L, sy(st.T)); ctx.lineTo(R, sy(st.T)); ctx.stroke(); ctx.setLineDash([]);
      var cols = [T.figBlue, T.figAmber, T.figGreen, T.figViolet, T.figTeal, T.figAccent];
      st.paths.forEach(function (pp, i) {
        ctx.strokeStyle = cols[i % cols.length]; ctx.lineWidth = 1.6; ctx.beginPath();
        pp.forEach(function (v, g) { if (g === 0) ctx.moveTo(sx(0), sy(v)); else ctx.lineTo(sx(g), sy(v)); }); ctx.stroke();
      });
      [0, 4, 8, 12].forEach(function (g) { text(T, String(g), sx(g), Bt + 15, { size: 11, color: T.figMuted, mono: true }); });
      text(T, '세대 (0 = 어머니)', (L + R) / 2, Bt + 31, {});
      text(T, '계열 12 개의 경로', (L + R) / 2, Tp - 12, { bold: true });
    }
    api.onResize(draw);
    reset();
  },
});
