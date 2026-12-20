/* 유전학 3 연관·재조합과 유전자 지도: 감수 분열 교차 모의 — 교차 수(푸아송·계수 모형), 가닥 선택, 재조합 빈도와 지도 함수, 사분체 부류 */
(function () {
  // ── 모형(화면과 떨어진 계산 부분: 검산용으로도 내보낸다) ──
  function mulberry(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // 한 번의 감수 분열: d = 구간 길이(M), m = 계수 모형 매개변수(0 이면 푸아송), ci = 염색 분체 간섭(보완 쪽)
  // 2가 염색체 위 교차(키아즈마) 평균은 2d. 계수 모형: 비율 2(m+1)d 의 푸아송 사건 가운데 (m+1) 번째마다 교차.
  function meiosis(d, m, ci, R) {
    var rate = 2 * (m + 1), pos = [], x = 0, idx = 0, phase = Math.floor(R() * (m + 1));
    if (d > 0) {
      for (;;) {
        x += -Math.log(1 - R()) / rate;
        if (x >= d) break;
        if ((idx + phase) % (m + 1) === m) pos.push(x / d);
        idx++;
      }
    }
    var right = [0, 1, 2, 3], pairs = [], prev = null;
    for (var k = 0; k < pos.length; k++) {
      var i, j;
      if (ci && prev) { i = 1 - prev[0]; j = 5 - prev[1]; }
      else { i = Math.floor(R() * 2); j = 2 + Math.floor(R() * 2); }
      var t = right[i]; right[i] = right[j]; right[j] = t;
      pairs.push([i, j]); prev = [i, j];
    }
    var rec = 0;
    for (var s = 0; s < 4; s++) if ((s < 2) !== (right[s] < 2)) rec++;
    return { pos: pos, pairs: pairs, right: right, rec: rec, cls: rec === 0 ? 'PD' : (rec === 4 ? 'NPD' : 'T') };
  }
  function haldane(d) { return 0.5 * (1 - Math.exp(-2 * d)); }
  function kosambi(d) { return 0.5 * Math.tanh(2 * d); }
  if (typeof module !== 'undefined') module.exports = { meiosis: meiosis, mulberry: mulberry, haldane: haldane, kosambi: kosambi };
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-crossover-map-function', {
    title: '감수 분열 교차 모의 — 교차를 세어 지도 함수 만들기',
    caption: '구간 길이 d 와 간섭 모형을 정하고 "감수 분열 돌리기"를 누르면, 2가 염색체의 네 가닥 위에 교차가 찍히고(위 왼쪽) 사분체 부류(PD·T·NPD)와 재조합 빈도 r 이 쌓인다. 끝나면 r 이 아래 그래프에 점(±95 % 구간)으로 남으니, d 를 바꿔 가며 점을 모아 홀데인·코삼비 곡선과 견주어 보자. 간섭이 없으면 점이 홀데인 곡선에, 간섭이 강할수록 더 위(코삼비 쪽과 그 위)에 놓이고, 교차 수의 분산/평균이 1 보다 작아진다. 교차 수는 평균 2d 의 푸아송(간섭 없음) 또는 계수 모형(교차 사이 간격이 모양 매개변수 ν 인 감마 분포)으로 뽑고, 교차마다 비자매 두 가닥을 무작위로 고른다. "염색 분체 간섭"을 켜면 각 교차가 앞 교차에 참여하지 않은 두 가닥을 고르는 극단적 가정이 되어 r 이 ½ 을 넘을 수 있다(매더의 식 r ≤ ½ 은 염색 분체 간섭이 없다는 가정에서만 성립한다. 실제 생물에서는 이 간섭이 거의 없다). 교차 보장은 넣지 않았다.',
    init: function (api) {
      var MODELS = [{ m: 0, name: '없음(ν = 1)', col: 'figBlue' }, { m: 1, name: '중간(ν = 2)', col: 'figAmber' }, { m: 4, name: '강함(ν = 5)', col: 'figRed' }];
      var s = { d: 75, mi: 0, ci: false, N: 2000, seed: 7 };
      var R = mulberry(12345);
      var tally, last = null, run = null, points = [];
      function resetTally() { tally = { n: 0, rec: 0, PD: 0, T: 0, NPD: 0, hist: [], sk: 0, sk2: 0 }; }
      resetTally();

      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.68; }, label: '2가 염색체의 교차, 교차 수 분포, 지도 거리에 따른 재조합 빈도 그래프' });
      var ctx = cv.ctx;
      var rN = api.readout('감수 분열 수 ');
      var rR = api.readout('재조합 빈도 r ');
      var rP = api.readout('홀데인·코삼비 예측 ');
      var rC = api.readout('PD : T : NPD ');
      var rK = api.readout('퍼킨스 d ');
      var rV = api.readout('교차 수 평균 · 분산/평균 ');

      api.slider({ id: 'mj-crossover-map-function-d', label: '구간 길이 d', min: 0, max: 200, step: 5, value: s.d,
        format: function (v) { return v + ' cM'; }, onInput: function (v) { s.d = v; start(); } });
      api.slider({ id: 'mj-crossover-map-function-n', label: '감수 분열 수', min: 2, max: 4, step: 0.1, value: Math.log10(s.N),
        format: function (v) { return String(nOf(v)); }, onInput: function (v) { s.N = nOf(v); } });
      var g = api.group();
      var mb = MODELS.map(function (M, i) {
        return api.button('간섭 ' + M.name, function () { s.mi = i; sync(); start(); }, { toggle: true, pressed: i === 0, parent: g });
      });
      var cib = api.button('염색 분체 간섭', function () { s.ci = !s.ci; sync(); start(); }, { toggle: true, pressed: false, parent: g });
      var g2 = api.group();
      api.button('감수 분열 돌리기', function () { start(); }, { primary: true, parent: g2 });
      api.button('하나씩 보기', function () { stop(); one(); draw(); report(); }, { parent: g2 });
      api.button('점 지우기', function () { points = []; draw(); }, { parent: g2 });

      function nOf(v) { var n = Math.pow(10, v); return n >= 1000 ? Math.round(n / 100) * 100 : Math.round(n / 10) * 10; }
      function sync() {
        mb.forEach(function (b, i) { b.setAttribute('aria-pressed', i === s.mi ? 'true' : 'false'); });
        cib.setAttribute('aria-pressed', s.ci ? 'true' : 'false');
      }
      function one() {
        var o = meiosis(s.d / 100, MODELS[s.mi].m, s.ci, R);
        var k = o.pos.length;
        tally.n++; tally.rec += o.rec; tally[o.cls]++;
        tally.hist[k] = (tally.hist[k] || 0) + 1; tally.sk += k; tally.sk2 += k * k;
        last = o;
      }
      function stop() { if (run) { run = null; loop.pause(); } }
      function finish() {
        if (tally.n < 50) return;
        var r = tally.rec / (4 * tally.n);
        points.push({ d: s.d, r: r, se: Math.sqrt(Math.max(r * (1 - r), 1e-9) / (4 * tally.n)), mi: s.mi, ci: s.ci });
        if (points.length > 40) points.shift();
      }
      function start() {
        stop(); resetTally(); last = null;
        if (api.reduced) { for (var i = 0; i < s.N; i++) one(); finish(); draw(); report(); return; }
        run = { target: s.N, per: Math.max(1, Math.ceil(s.N / 150)) };
        loop.play();
      }
      var loop = api.loop(function () {
        if (!run) { loop.pause(); return; }
        var k = Math.min(run.per, run.target - tally.n);
        for (var i = 0; i < k; i++) one();
        if (tally.n >= run.target) { run = null; finish(); loop.pause(); }
        draw(); report();
      });
      loop.pause();

      function f3(v) { return v.toFixed(3); }
      function report() {
        var n = tally.n, dM = s.d / 100;
        rN.set(n + (run ? ' / ' + run.target : ''));
        if (!n) { rR.set('–'); rC.set('–'); rK.set('–'); rV.set('–'); }
        else {
          var r = tally.rec / (4 * n), se = Math.sqrt(r * (1 - r) / (4 * n));
          rR.set(f3(r) + ' ± ' + f3(1.96 * se));
          rC.set(tally.PD + ' : ' + tally.T + ' : ' + tally.NPD);
          rK.set(((tally.T / 2 + 3 * tally.NPD) / n * 100).toFixed(1) + ' cM (실제 ' + s.d + ' cM)');
          var mk = tally.sk / n, vk = tally.sk2 / n - mk * mk;
          rV.set(mk.toFixed(2) + ' · ' + (mk > 0 ? (vk / mk).toFixed(2) : '–'));
        }
        rP.set(f3(haldane(dM)) + ' · ' + f3(kosambi(dM)));
      }

      function layout() {
        var w = cv.w, h = cv.h;
        if (w < 560) return { biv: [8, 6, w - 16, h * 0.25], hist: [8, h * 0.27, w - 16, h * 0.22], gr: [8, h * 0.5, w - 16, h * 0.5 - 4] };
        return { biv: [8, 6, w * 0.58, h * 0.4], hist: [w * 0.62, 6, w * 0.38 - 8, h * 0.4], gr: [8, h * 0.43, w - 16, h * 0.57 - 4] };
      }
      function txt(t, x, y, col, align, size, bold) {
        var T = api.tokens();
        ctx.fillStyle = col; ctx.textAlign = align || 'left';
        ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T.fontBody;
        ctx.fillText(t, x, y);
      }
      function drawBiv(T, b) {
        var x0 = b[0] + 34, x1 = b[0] + b[2] - 40, top = b[1] + 34, hh = b[3] - 60;
        var ys = [top, top + hh * 0.22, top + hh * 0.66, top + hh * 0.88];
        txt('2가 염색체(A 와 B 사이 구간)', b[0] + 4, b[1] + 14, T.figInk, 'left', 13, true);
        var cols = [T.figBlue, T.figRed];
        var o = [0, 0, 1, 1], xs = [x0];
        var segs = [];
        if (last) last.pos.forEach(function (p) { xs.push(x0 + p * (x1 - x0)); });
        xs.push(x1);
        for (var k = 0; k < xs.length - 1; k++) {
          segs.push(o.slice());
          if (last && k < last.pairs.length) { var pr = last.pairs[k], t = o[pr[0]]; o[pr[0]] = o[pr[1]]; o[pr[1]] = t; }
        }
        for (var sI = 0; sI < 4; sI++) {
          for (k = 0; k < segs.length; k++) {
            ctx.strokeStyle = cols[segs[k][sI]]; ctx.lineWidth = 5; ctx.lineCap = 'butt';
            ctx.beginPath(); ctx.moveTo(xs[k], ys[sI]); ctx.lineTo(xs[k + 1], ys[sI]); ctx.stroke();
          }
          txt(sI < 2 ? 'A' : 'a', x0 - 8, ys[sI] + 4, cols[sI < 2 ? 0 : 1], 'right', 13, true);
          var end = segs[segs.length - 1][sI];
          txt(end === 0 ? 'B' : 'b', x1 + 8, ys[sI] + 4, cols[end], 'left', 13, true);
          if ((sI < 2) !== (end === 0)) txt('재조합', x1 + 20, ys[sI] + 4, T.figMuted, 'left', 11);
        }
        if (last) last.pairs.forEach(function (pr, k) {
          var x = xs[k + 1];
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(x - 5, ys[pr[0]]); ctx.lineTo(x + 5, ys[pr[1]]); ctx.moveTo(x - 5, ys[pr[1]]); ctx.lineTo(x + 5, ys[pr[0]]); ctx.stroke();
        });
        var msg = last ? ('교차 ' + last.pos.length + '개 → ' + last.cls) : '감수 분열 돌리기를 누르세요';
        txt(msg, b[0] + 4, b[1] + b[3] - 4, T.figInk, 'left', 13, true);
      }
      function drawHist(T, b) {
        txt('구간의 교차 수(2가 염색체당)', b[0], b[1] + 14, T.figInk, 'left', 13, true);
        var lam = 2 * s.d / 100, kmax = Math.max(4, Math.ceil(lam + 3 * Math.sqrt(lam + 0.2)));
        var x0 = b[0] + 30, x1 = b[0] + b[2] - 6, y0 = b[1] + 24, y1 = b[1] + b[3] - 20;
        var pois = [], pm = 0, p = Math.exp(-lam);
        for (var k = 0; k <= kmax; k++) { pois.push(p); pm = Math.max(pm, p); p *= lam / (k + 1); }
        var obs = [], om = 0;
        for (k = 0; k <= kmax; k++) { var v = tally.n ? (tally.hist[k] || 0) / tally.n : 0; obs.push(v); om = Math.max(om, v); }
        var ym = Math.max(pm, om, 0.1) * 1.1, bw = (x1 - x0) / (kmax + 1);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x1, y1); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.stroke();
        for (k = 0; k <= kmax; k++) {
          var bx = x0 + k * bw + bw * 0.15, hgt = obs[k] / ym * (y1 - y0);
          ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue;
          ctx.fillRect(bx, y1 - hgt, bw * 0.7, hgt); ctx.strokeRect(bx, y1 - hgt, bw * 0.7, hgt);
          ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(bx + bw * 0.35, y1 - pois[k] / ym * (y1 - y0), 3.5, 0, 7); ctx.fill();
          if (bw > 14 || k % 2 === 0) txt(String(k), bx + bw * 0.35, y1 + 14, T.figMuted, 'center', 11);
        }
        txt('● 푸아송(평균 2d)', x1, y0 + 2, T.figRed, 'right', 11);
        txt('막대: 모의', x1, y0 + 16, T.figBlue, 'right', 11);
      }
      function drawGraph(T, b) {
        var x0 = b[0] + 44, x1 = b[0] + b[2] - 8, y0 = b[1] + 14, y1 = b[1] + b[3] - 34;
        // 세로축 상한: 기본 0.6, 염색 분체 간섭 점이 ½ 을 크게 넘으면 0.1 단위로 늘린다(점이 그래프 밖으로 나가지 않게)
        var ymax = 0.6;
        points.forEach(function (p) { ymax = Math.max(ymax, Math.ceil((p.r + 1.96 * p.se) * 10 - 1e-9) / 10); });
        if (tally.n && run) ymax = Math.max(ymax, Math.ceil(tally.rec / (4 * tally.n) * 10 - 1e-9) / 10);
        ymax = Math.min(ymax, 1);
        var X = function (d) { return x0 + d / 200 * (x1 - x0); }, Y = function (r) { return y1 - r / ymax * (y1 - y0); };
        ctx.lineWidth = 1;
        for (var v = 0; v <= ymax + 1e-4; v += 0.1) {
          ctx.strokeStyle = T.figLine; ctx.globalAlpha = 0.4; ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke(); ctx.globalAlpha = 1;
          txt(v.toFixed(1), x0 - 6, Y(v) + 4, T.figMuted, 'right', 11);
        }
        for (var d = 0; d <= 200; d += 25) txt(String(d), X(d), y1 + 15, T.figMuted, 'center', 11);
        txt('지도 거리 d (cM)', (x0 + x1) / 2, y1 + 30, T.figInk, 'center', 12);
        ctx.save(); ctx.translate(b[0] + 10, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); txt('재조합 빈도 r', 0, 0, T.figInk, 'center', 12); ctx.restore();
        ctx.strokeStyle = T.figMuted; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(x0, Y(0.5)); ctx.lineTo(x1, Y(0.5)); ctx.stroke(); ctx.setLineDash([]);
        [[haldane, T.figBlue, '홀데인'], [kosambi, T.figRed, '코삼비']].forEach(function (c) {
          ctx.strokeStyle = c[1]; ctx.lineWidth = 2; ctx.beginPath();
          for (var i = 0; i <= 200; i++) { var dd = i; if (i) ctx.lineTo(X(dd), Y(c[0](dd / 100))); else ctx.moveTo(X(0), Y(0)); }
          ctx.stroke();
        });
        ctx.lineWidth = 1;
        points.forEach(function (p) {
          var col = T[MODELS[p.mi].col], x = X(p.d);
          ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(x, Y(p.r - 1.96 * p.se)); ctx.lineTo(x, Y(p.r + 1.96 * p.se)); ctx.stroke();
          ctx.beginPath(); ctx.arc(x, Y(p.r), 4.5, 0, 7);
          if (p.ci) { ctx.fillStyle = T.figPaper; ctx.fill(); ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1; } else { ctx.fillStyle = col; ctx.fill(); }
        });
        if (tally.n && run) { ctx.fillStyle = T.figMuted; ctx.beginPath(); ctx.arc(X(s.d), Y(tally.rec / (4 * tally.n)), 3, 0, 7); ctx.fill(); }
        var lx = x1 - 6, ly = Y(0.13);
        txt('── 홀데인(간섭 없음)', lx, ly, T.figBlue, 'right', 12);
        txt('── 코삼비', lx, ly + 16, T.figRed, 'right', 12);
        var lg = [['● 간섭 없음', T.figBlue], ['● 중간', T.figAmber], ['● 강함', T.figRed], ['○ 염색 분체 간섭', T.figMuted]], lxx = lx;
        for (var q = lg.length - 1; q >= 0; q--) { txt(lg[q][0], lxx, ly + 32, lg[q][1], 'right', 11); ctx.font = '11px ' + T.fontBody; lxx -= ctx.measureText(lg[q][0]).width + 8; }
        txt('r = 0.5', x0 + 4, Y(0.5) - 4, T.figMuted, 'left', 11);
      }
      function draw() {
        var T = api.tokens(), L = layout();
        ctx.clearRect(0, 0, cv.w, cv.h);
        drawBiv(T, L.biv); drawHist(T, L.hist); drawGraph(T, L.gr);
      }
      api.onResize(draw);
      // 첫 화면: 기본 d 에서 한 번 계산해 둔다(움직임 없이)
      var show = null;
      for (var i = 0; i < s.N; i++) { one(); if (last.pos.length >= 2 && !show) show = last; }
      finish(); if (show) last = show; draw(); report();
    },
  });
})();
