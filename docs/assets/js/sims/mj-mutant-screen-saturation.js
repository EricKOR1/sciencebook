/* genet-6 돌연변이와 유전자 기능의 유전적 분석 ⑤: 선별 설계 실험실 — 푸아송 포화도, 영절단 분포로 놓친 유전자 수 추정, 계통당 개체 수 (3/4)^k */
(function () {
  function mulberry(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function poisson(lam, rnd) {
    if (lam <= 0) return 0;
    var L = Math.exp(-lam), k = 0, p = 1;
    do { k++; p *= rnd(); } while (p > L);
    return k - 1;
  }
  // ā = λ/(1 − e^−λ) 를 λ 에 대해 푼다(ā > 1)
  function lamFromMean(a) {
    if (!(a > 1)) return null;
    var lo = 1e-9, hi = 60;
    for (var i = 0; i < 100; i++) { var m = (lo + hi) / 2; if (m / (1 - Math.exp(-m)) < a) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  // r₁ = λe^−λ/(1 − e^−λ) 를 λ 에 대해 푼다(0 < r₁ < 1, λ 가 커질수록 r₁ 이 줄어든다)
  function lamFromSingles(r) {
    if (!(r > 0 && r < 1)) return null;
    var lo = 1e-9, hi = 60;
    for (var i = 0; i < 100; i++) { var m = (lo + hi) / 2, v = m * Math.exp(-m) / (1 - Math.exp(-m)); if (v > r) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  function screen(p, seed) {
    var rnd = mulberry(seed * 7919 + 11);
    var pdet = 1 - Math.pow(0.75, p.k);
    var nBig = p.uneven ? Math.round(p.G / 6) : 0;
    var hits = [], big = [];
    for (var i = 0; i < p.G; i++) {
      var isBig = i < nBig;
      big.push(isBig);
      hits.push(poisson(p.n * p.f * (isBig ? 5 : 1) * pdet, rnd));
    }
    var Nobs = 0, A = 0, s1 = 0;
    hits.forEach(function (h) { if (h > 0) { Nobs++; A += h; if (h === 1) s1++; } });
    var abar = Nobs ? A / Nobs : 0;
    var lh = lamFromMean(abar);
    var Nhat = lh ? Nobs / (1 - Math.exp(-lh)) : null;
    var r1e = lh ? lh * Math.exp(-lh) / (1 - Math.exp(-lh)) : null;
    var l1 = Nobs ? lamFromSingles(s1 / Nobs) : null;
    return { hits: hits, big: big, Nobs: Nobs, A: A, s1: s1, abar: abar, lh: lh, Nhat: Nhat, s1exp: r1e != null ? Nobs * r1e : null, l1: l1, pdet: pdet };
  }
  if (typeof module !== 'undefined') module.exports = { screen: screen, lamFromMean: lamFromMean, lamFromSingles: lamFromSingles };
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-mutant-screen-saturation', {
    title: '선별 설계 실험실 — 몇 계통, 몇 개체를 보아야 거의 다 찾는가',
    caption: '관여 유전자 G 개에 돌연변이 유발을 거친 계통 n 개를 조사한다고 하고, 유전자마다 기능 상실 대립유전자를 받는 횟수를 평균 λ = n·f 의 푸아송 난수로 뽑는다. 계통마다 자손 k 개체를 보므로 대립유전자 하나가 동형 접합으로 드러날 확률은 1 − (3/4)^k 이고, 드러난 것만 상보군으로 센다. 왼쪽 위 격자는 유전자마다 찾은 대립유전자 수(빈 칸 = 놓침), 오른쪽 위는 상보군당 대립유전자 수와 ā 에서 되찾은 추정 λ 의 영절단 푸아송 기댓값, 왼쪽 아래는 놓침 확률 (3/4)^k, 오른쪽 아래는 추정 전체 유전자 수 N̂ 과 참값 G 의 비교다. "10회 반복"으로 추정값이 얼마나 흩어지는지 보고, 표적 크기를 고르지 않게 하면 두 가지 λ 추정이 어긋나는 것을 확인하자. 가정: 돌연변이는 서로 독립, 유전자마다 같은 f(고르지 않게 하면 1/6 의 유전자만 5f), 선별 지표의 민감도는 유전자에 무관.',
    init: function (api) {
      var P = 'mj-mutant-screen-saturation';
      var st = { fd: 2000, n: 5000, k: 12, G: 45, uneven: false, seed: 9, reps: [] };
      var res = null;
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.66; }, label: '선별 모의 결과: 유전자 격자, 대립유전자 수 분포, 놓침 확률 곡선, 추정 유전자 수' });
      var ctx = cv.ctx;
      var rL = api.readout('λ = n·f ');
      var rP = api.readout('P(0) = e^−λ ');
      var rE = api.readout('탐지 포함 λ ');
      var rO = api.readout('관측 상보군 / 대립유전자 ');
      var rA = api.readout('ā → 추정 λ ');
      var rN = api.readout('추정 전체 N̂ (참 G) ');
      var rS = api.readout('단일 대립유전자 관측 / 기대 ');
      var g1 = api.group(), g2 = api.group();
      api.button('새 선별', function () { st.seed++; st.reps = []; run(); }, { primary: true, parent: g1 });
      api.button('10회 반복', function () { rep10(); }, { parent: g1 });
      var bU = api.button('표적 크기 고르지 않게', function () { st.uneven = !st.uneven; st.reps = []; sync(); run(); }, { toggle: true, parent: g2 });
      api.slider({ id: P + '-f', label: '유전자당 빈도 f (배우자당)', min: 500, max: 5000, step: 100, value: st.fd,
        format: function (v) { return '1/' + v; }, onInput: function (v) { st.fd = v; st.reps = []; run(); } });
      api.slider({ id: P + '-n', label: '조사 계통 수 n', min: 500, max: 20000, step: 100, value: st.n,
        format: function (v) { return v + ' 계통'; }, onInput: function (v) { st.n = v; st.reps = []; run(); } });
      api.slider({ id: P + '-k', label: '계통당 자손 수 k', min: 4, max: 32, step: 1, value: st.k,
        format: function (v) { return v + ' 개체'; }, onInput: function (v) { st.k = v; st.reps = []; run(); } });
      api.slider({ id: P + '-g', label: '관여 유전자 수 G (참값)', min: 10, max: 100, step: 1, value: st.G,
        format: function (v) { return v + ' 개'; }, onInput: function (v) { st.G = v; st.reps = []; run(); } });
      function par() { return { f: 1 / st.fd, n: st.n, k: st.k, G: st.G, uneven: st.uneven }; }
      function sync() { bU.setAttribute('aria-pressed', st.uneven ? 'true' : 'false'); }
      function run() { res = screen(par(), st.seed); draw(); }
      function rep10() {
        for (var i = 0; i < 10; i++) { st.seed++; var r = screen(par(), st.seed); st.reps.push({ Nobs: r.Nobs, Nhat: r.Nhat }); }
        res = screen(par(), st.seed); draw();
      }
      function txt(T, s, x, y, al, col, sz, bold) { ctx.fillStyle = col || T.figInk; ctx.font = (bold ? '600 ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
      function line(x1, y1, x2, y2, col, w, dash) { ctx.strokeStyle = col; ctx.lineWidth = w || 1; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
      function f3(x) { return x == null ? '–' : x.toFixed(x < 10 ? 2 : 1); }
      function panelTitle(T, s, x, y) { txt(T, s, x, y, 'left', T.figInk, 12, true); }

      function drawGrid(T, x0, y0, w, h) {
        panelTitle(T, '① 유전자 ' + st.G + '개 — 찾은 대립유전자 수', x0, y0 + 8);
        var G = st.G, cols = Math.ceil(Math.sqrt(G * w / (h - 40))), rows = Math.ceil(G / cols);
        var cell = Math.min((w - 10) / cols, (h - 52) / rows), r = cell * 0.38;
        var mx = 1; res.hits.forEach(function (v) { if (v > mx) mx = v; });
        for (var i = 0; i < G; i++) {
          var cx = x0 + 5 + (i % cols + 0.5) * cell, cy = y0 + 26 + (Math.floor(i / cols) + 0.5) * cell, v = res.hits[i];
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI);
          if (v > 0) { ctx.globalAlpha = 0.25 + 0.75 * Math.min(1, v / Math.max(4, mx)); ctx.fillStyle = T.figBlue; ctx.fill(); ctx.globalAlpha = 1; }
          else { ctx.fillStyle = T.figPanel; ctx.fill(); }
          ctx.strokeStyle = res.big[i] ? T.figAmber : (v > 0 ? T.figBlue : T.figMuted); ctx.lineWidth = res.big[i] ? 2.4 : 1; ctx.setLineDash(v > 0 ? [] : [2, 2]); ctx.stroke(); ctx.setLineDash([]);
          if (v > 0 && r >= 7) txt(T, String(v), cx, cy + 0.5, 'center', v / Math.max(4, mx) > 0.55 ? T.figPaper : T.figInk, Math.min(12, r * 1.3), true);
        }
        var ly = y0 + h - 10;
        txt(T, '빈 칸 = 놓친 유전자 ' + (G - res.Nobs) + '개' + (st.uneven ? ', 주황 테두리 = 표적 5배' : ''), x0, ly, 'left', T.figMuted, 11);
      }

      function drawHist(T, x0, y0, w, h) {
        panelTitle(T, '② 상보군당 대립유전자 수', x0, y0 + 8);
        var K = 8, cnt = []; for (var j = 0; j <= K; j++) cnt.push(0);
        res.hits.forEach(function (v) { if (v > 0) cnt[Math.min(v, K)]++; });
        var lh = res.lh, Nh = res.Nhat, ex = [];
        for (j = 1; j <= K; j++) {
          if (!lh) { ex.push(null); continue; }
          var pk = Math.exp(-lh) * Math.pow(lh, j) / fact(j);
          if (j === K) { var s = 0; for (var q = 0; q < K; q++) s += Math.exp(-lh) * Math.pow(lh, q) / fact(q); pk = 1 - s; }
          ex.push(Nh * pk);
        }
        var miss = Nh != null ? Nh - res.Nobs : null;
        var ymax = 1; cnt.forEach(function (v) { if (v > ymax) ymax = v; }); ex.forEach(function (v) { if (v != null && v > ymax) ymax = v; }); if (miss != null && miss > ymax) ymax = miss;
        var step = ymax <= 8 ? 2 : ymax <= 20 ? 5 : 10, ytop = Math.ceil(ymax * 1.1 / step) * step;
        var ax0 = x0 + 28, ax1 = x0 + w - 6, ay0 = y0 + 26, ay1 = y0 + h - 38;
        var Y = function (v) { return ay1 - v / ytop * (ay1 - ay0); };
        for (var v = 0; v <= ytop; v += step) { line(ax0, Y(v), ax1, Y(v), T.figLine, 0.5); txt(T, String(v), ax0 - 4, Y(v), 'right', T.figMuted, 11); }
        line(ax0, ay1, ax1, ay1, T.figInk, 1.2); line(ax0, ay0, ax0, ay1, T.figInk, 1.2);
        var slot = (ax1 - ax0) / (K + 1), bw = slot * 0.6;
        // 0 자리: 추정 놓침(점선)
        if (miss != null && miss > 0) { ctx.setLineDash([4, 3]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.strokeRect(ax0 + slot * 0.2, Y(miss), bw, ay1 - Y(miss)); ctx.setLineDash([]); }
        for (j = 1; j <= K; j++) {
          var bx = ax0 + slot * j + slot * 0.2;
          ctx.fillStyle = T.figLine; ctx.globalAlpha = 0.7; ctx.fillRect(bx, Y(cnt[j]), bw, ay1 - Y(cnt[j])); ctx.globalAlpha = 1;
        }
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath();
        var started = false;
        for (j = 1; j <= K; j++) { if (ex[j - 1] == null) continue; var px = ax0 + slot * (j + 0.5), py = Y(ex[j - 1]); if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py); }
        ctx.stroke();
        for (j = 1; j <= K; j++) { if (ex[j - 1] == null) continue; ctx.beginPath(); ctx.arc(ax0 + slot * (j + 0.5), Y(ex[j - 1]), 3.5, 0, 2 * Math.PI); ctx.fillStyle = T.figRed; ctx.fill(); }
        for (j = 0; j <= K; j++) txt(T, j === K ? K + '+' : String(j), ax0 + slot * (j + 0.5), ay1 + 11, 'center', T.figMuted, 11);
        txt(T, '막대 = 관측, 빨강 = 추정 λ 의 기댓값, 0 의 점선 = 추정 놓침', ax0, y0 + h - 8, 'left', T.figMuted, 11);
      }
      function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }

      function drawMiss(T, x0, y0, w, h) {
        panelTitle(T, '③ 계통당 자손 k 와 놓침 확률 (3/4)^k', x0, y0 + 8);
        var ax0 = x0 + 34, ax1 = x0 + w - 8, ay0 = y0 + 26, ay1 = y0 + h - 38;
        var X = function (k) { return ax0 + k / 32 * (ax1 - ax0); }, Y = function (p) { return ay1 - p * (ay1 - ay0); };
        [0, 0.25, 0.5, 0.75, 1].forEach(function (p) { line(ax0, Y(p), ax1, Y(p), T.figLine, 0.5); txt(T, p.toFixed(2), ax0 - 4, Y(p), 'right', T.figMuted, 11); });
        line(ax0, ay1, ax1, ay1, T.figInk, 1.2); line(ax0, ay0, ax0, ay1, T.figInk, 1.2);
        [0, 8, 16, 24, 32].forEach(function (k) { txt(T, String(k), X(k), ay1 + 11, 'center', T.figMuted, 11); });
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.beginPath();
        for (var k = 0; k <= 32; k += 0.25) { var px = X(k), py = Y(Math.pow(0.75, k)); if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
        ctx.stroke();
        var pm = Math.pow(0.75, st.k);
        line(X(st.k), ay0, X(st.k), ay1, T.figAmber, 1.2, [4, 3]);
        ctx.beginPath(); ctx.arc(X(st.k), Y(pm), 5, 0, 2 * Math.PI); ctx.fillStyle = T.figAmber; ctx.fill();
        txt(T, 'k = ' + st.k + ' → ' + (pm * 100).toFixed(pm < 0.01 ? 2 : 1) + ' %', Math.min(X(st.k) + 8, ax1 - 110), Y(0.75), 'left', T.figAmber, 12, true);
        txt(T, '계통당 자손 수 k', (ax0 + ax1) / 2, y0 + h - 8, 'center', T.figMuted, 11);
      }

      function drawEst(T, x0, y0, w, h) {
        panelTitle(T, '④ 추정 전체 유전자 수와 참값', x0, y0 + 8);
        var vals = [st.G, res.Nobs]; if (res.Nhat) vals.push(res.Nhat); st.reps.forEach(function (r) { vals.push(r.Nobs); if (r.Nhat) vals.push(r.Nhat); });
        var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
        var span = Math.max(10, hi - lo); lo = Math.max(0, Math.floor((lo - span * 0.15) / 5) * 5); hi = Math.ceil((hi + span * 0.15) / 5) * 5;
        var ax0 = x0 + 14, ax1 = x0 + w - 14, X = function (v) { return ax0 + (v - lo) / (hi - lo) * (ax1 - ax0); };
        var yA = y0 + h * 0.36, yB = y0 + h * 0.58;
        var tick = (hi - lo) <= 30 ? 5 : (hi - lo) <= 80 ? 10 : 20;
        line(ax0, yB + 16, ax1, yB + 16, T.figInk, 1.2);
        for (var v = Math.ceil(lo / tick) * tick; v <= hi; v += tick) { line(X(v), yB + 16, X(v), yB + 20, T.figInk, 1); txt(T, String(v), X(v), yB + 30, 'center', T.figMuted, 11); }
        line(X(st.G), y0 + 26, X(st.G), yB + 16, T.figGreen, 2);
        txt(T, '참 G = ' + st.G, X(st.G) + (X(st.G) > (ax0 + ax1) / 2 ? -6 : 6), y0 + 30, X(st.G) > (ax0 + ax1) / 2 ? 'right' : 'left', T.figGreen, 12, true);
        txt(T, 'N̂', ax0, yA - 16, 'left', T.figRed, 12, true);
        txt(T, '관측 상보군', ax0, yB - 16, 'left', T.figMuted, 12, true);
        st.reps.forEach(function (r, i) {
          var j = ((i * 7) % 10 - 4.5) * 1.6;
          if (r.Nhat) { ctx.beginPath(); ctx.arc(X(r.Nhat), yA + j, 3.5, 0, 2 * Math.PI); ctx.fillStyle = T.figSoftRed; ctx.fill(); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1; ctx.stroke(); }
          ctx.beginPath(); ctx.arc(X(r.Nobs), yB + j, 3.5, 0, 2 * Math.PI); ctx.fillStyle = T.figLine; ctx.fill();
        });
        if (res.Nhat) { ctx.beginPath(); ctx.arc(X(res.Nhat), yA, 6, 0, 2 * Math.PI); ctx.fillStyle = T.figRed; ctx.fill(); }
        ctx.beginPath(); ctx.arc(X(res.Nobs), yB, 6, 0, 2 * Math.PI); ctx.fillStyle = T.figMuted; ctx.fill();
        var note = st.reps.length ? '작은 점 = 반복 ' + st.reps.length + '회, 큰 점 = 이번 선별' : '"10회 반복"을 누르면 흩어짐이 보인다';
        txt(T, note, ax0, y0 + h - 8, 'left', T.figMuted, 11);
      }

      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h;
        ctx.clearRect(0, 0, w, h);
        if (!res) return;
        var narrow = w < 560, lam = st.n / st.fd;
        txt(T, 'λ = n·f = ' + st.n + ' × 1/' + st.fd + ' = ' + lam.toFixed(2) + ',  P(0) = e^−λ = ' + Math.exp(-lam).toFixed(3), 8, 12, 'left', T.figInk, 13, true);
        txt(T, '탐지 1 − (3/4)^k = ' + res.pdet.toFixed(3) + (narrow ? '' : ',  한 번도 안 보일 확률 e^−λ·탐지 = ' + Math.exp(-lam * res.pdet).toFixed(3)), 8, 31, 'left', T.figMuted, 12);
        var head = 46;
        var pw, ph;
        if (narrow) {
          ph = (h - head) / 4; pw = w - 12;
          drawGrid(T, 6, head, pw, ph); drawHist(T, 6, head + ph, pw, ph); drawMiss(T, 6, head + 2 * ph, pw, ph); drawEst(T, 6, head + 3 * ph, pw, ph);
        } else {
          pw = (w - 24) / 2; ph = (h - head) / 2;
          drawGrid(T, 8, head, pw, ph); drawHist(T, 16 + pw, head, pw, ph); drawMiss(T, 8, head + ph, pw, ph); drawEst(T, 16 + pw, head + ph, pw, ph);
          line(w / 2, head, w / 2, h - 4, T.figLine, 0.6, [3, 3]); line(8, head + ph, w - 8, head + ph, T.figLine, 0.6, [3, 3]);
        }
        rL.set(lam.toFixed(2) + (st.uneven ? ' (큰 유전자는 ×5)' : ''));
        rP.set(Math.exp(-lam).toFixed(3));
        rE.set((lam * res.pdet).toFixed(2));
        rO.set(res.Nobs + ' / ' + res.A);
        rA.set(res.Nobs ? res.abar.toFixed(2) + ' → ' + (res.lh ? res.lh.toFixed(2) : '계산 불가(ā = 1)') : '–');
        rN.set(res.Nhat ? res.Nhat.toFixed(1) + ' (' + st.G + ')' : '–');
        rS.set(res.s1 + ' / ' + (res.s1exp != null ? res.s1exp.toFixed(1) : '–') + (res.l1 != null && res.lh ? ' (단일 비율로 추정 λ = ' + res.l1.toFixed(2) + ')' : ''));
      }
      api.onResize(draw);
      if (api.onTheme) api.onTheme(draw);
      sync();
      run();
    }
  });
})();
