/* mbio-3 DNA 손상·수선·재조합: 루리아–델브뤼크 요동 검정 모의실험 — 배양별 저항성 수의 분포, P0 법과 평균법의 추정 */
(function () {
  function mulberry(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function poisson(lam, rnd) {
    if (lam <= 0) return 0;
    if (lam > 40) {                                   // 큰 평균은 정규 근사
      var u1 = rnd() || 1e-12, u2 = rnd();
      return Math.max(0, Math.round(lam + Math.sqrt(lam) * Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)));
    }
    var L = Math.exp(-lam), k = 0, p = 1;
    do { k++; p *= rnd(); } while (p > L);
    return k - 1;
  }
  // 돌연변이 가설: 세포 1 개에서 G 번 두 배. 세대 g 에 분열하는 정상 세포 (2^g − 돌연변이 세포) 마다 확률 μ 로 딸 하나가 돌연변이
  function culture(mu, G, rnd) {
    var mut = 0;
    for (var g = 0; g < G; g++) {
      var normal = Math.pow(2, g) - mut;
      var nw = poisson(mu * normal, rnd);
      mut = 2 * mut + nw;
    }
    return mut;
  }
  function run(p) {
    var rnd = mulberry(p.seed * 7919 + 3), out = [], Nt = Math.pow(2, p.G);
    var lamInd = p.mu * Nt * p.G / 2;                 // 유도 가설: 두 가설의 평균 집락 수가 같도록
    for (var i = 0; i < p.C; i++) out.push(p.induced ? poisson(lamInd, rnd) : culture(p.mu, p.G, rnd));
    var n = out.length, s = 0, z = 0;
    out.forEach(function (v) { s += v; if (v === 0) z++; });
    var mean = s / n, ss = 0;
    out.forEach(function (v) { ss += (v - mean) * (v - mean); });
    var vr = n > 1 ? ss / (n - 1) : 0;
    return { counts: out, mean: mean, vr: vr, P0: z / n, zero: z, Nt: Nt, lamInd: lamInd };
  }
  if (typeof module !== 'undefined') module.exports = { run: run, culture: culture };
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-fluctuation-test', {
    title: '요동 검정 모의실험 — 배양 사이의 요동으로 돌연변이율 재기',
    caption: '작은 배양 여러 개를 따로 키워 배양마다 저항성 세포 수를 센다. 돌연변이 가설에서는 세포 1 개에서 시작해 세대마다 수를 두 배로 늘리며, 분열하는 정상 세포마다 확률 μ 로 딸 하나가 돌연변이가 되고 그 자손은 끝까지 함께 불어난다. 유도 가설에서는 배양 중에는 아무 일도 없고 평판 위에서 세포마다 같은 작은 확률로 저항성이 되며, 그 확률은 두 가설의 평균 집락 수가 같도록 μ·log₂N_t/2 로 두었다. 막대는 집락 수별 배양 수이다. 돌연변이 가설에서 분산/평균이 1 보다 훨씬 커지는 것, 그리고 P₀ 법(m = −ln P₀, μ̂ = m/N_t)은 참값에 가깝지만 평균/N_t 는 대박 배양에 끌려 크게 빗나가는 것을 보자. 가정: 동기화된 분열, 역돌연변이·성장 속도 차이 없음, 평판 효율 100 %, 큰 평균의 푸아송 난수는 정규 근사.',
    init: function (api) {
      var P = 'mj-fluctuation-test';
      var st = { mu: 5e-9, G: 27, C: 50, induced: false, logx: true, seed: 1 };
      var res = null;
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.52; }, label: '배양별 저항성 집락 수의 분포 막대그래프' });
      var ctx = cv.ctx;
      var rM = api.readout('평균 ');
      var rV = api.readout('분산/평균 ');
      var rP = api.readout('P₀ ');
      var rm = api.readout('m = −ln P₀ ');
      var rMu = api.readout('추정 μ = m/N_t ');
      var rMean = api.readout('평균/N_t ');
      var g1 = api.group(), g2 = api.group();
      var bMut = api.button('돌연변이 가설', function () { st.induced = false; sync(); start(); }, { toggle: true, parent: g1 });
      var bInd = api.button('유도 가설', function () { st.induced = true; sync(); start(); }, { toggle: true, parent: g1 });
      api.button('새 실험(다시 키우기)', function () { st.seed++; start(); }, { primary: true, parent: g2 });
      var bLog = api.button('가로축: 로그 구간', function () { st.logx = !st.logx; sync(); draw(); }, { toggle: true, parent: g2 });
      api.button('탐구 A 조건', function () { st.mu = 5e-9; st.G = 27; st.C = 50; st.induced = false; setSliders(); sync(); start(); }, { parent: g2 });
      function muFmt() { return fmtE(st.mu); }
      var muS = api.slider({ id: P + '-mu', label: '돌연변이율 μ (분열당)', min: -10, max: -7, step: 0.01, value: Math.log10(st.mu),
        format: function () { return muFmt(); }, onInput: function (v) { st.mu = Math.pow(10, v); start(); } });
      var gS = api.slider({ id: P + '-nt', label: '최종 세포 수 N_t', min: 20, max: 33, step: 1, value: st.G,
        format: function (v) { return '2^' + v + ' ≈ ' + fmtE(Math.pow(2, v)); }, onInput: function (v) { st.G = v; start(); } });
      var cS = api.slider({ id: P + '-c', label: '배양 수', min: 10, max: 100, step: 1, value: st.C,
        format: function (v) { return v + ' 개'; }, onInput: function (v) { st.C = v; start(); } });
      function setSliders() {
        muS.input.value = Math.log10(st.mu); gS.input.value = st.G; cS.input.value = st.C;
        [[muS, muFmt()], [gS, '2^' + st.G + ' ≈ ' + fmtE(Math.pow(2, st.G))], [cS, st.C + ' 개']].forEach(function (a) {
          var o = a[0].input.parentNode.querySelector('output'); if (o) o.textContent = a[1];
        });
      }
      function sync() {
        bMut.setAttribute('aria-pressed', st.induced ? 'false' : 'true');
        bInd.setAttribute('aria-pressed', st.induced ? 'true' : 'false');
        bLog.textContent = '가로축: ' + (st.logx ? '로그 구간' : '선형');
        bLog.setAttribute('aria-pressed', st.logx ? 'true' : 'false');
      }
      function fmtE(x) {
        if (x === 0) return '0';
        var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
        if (m >= 9.995) { m /= 10; e++; }
        if (e >= -2 && e <= 3) return (Math.abs(x) >= 100 ? x.toFixed(0) : x.toPrecision(3));
        return m.toFixed(2) + '×10' + sup(e);
      }
      function sup(e) { var m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(e).split('').map(function (c) { return m[c]; }).join(''); }
      function start() { res = run({ mu: st.mu, G: st.G, C: st.C, induced: st.induced, seed: st.seed }); draw(); }
      function txt(T, s, x, y, al, col, sz, bold) { ctx.fillStyle = col || T.figInk; ctx.font = (bold ? '600 ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
      function bins() {
        var c = res.counts, mx = 0; c.forEach(function (v) { if (v > mx) mx = v; });
        var B = [];
        if (st.logx) {
          B.push({ lo: 0, hi: 0, lab: '0' });
          for (var k = 0; ; k++) {
            var lo = Math.pow(2, k), hi = Math.pow(2, k + 1) - 1;
            B.push({ lo: lo, hi: hi, lab: lo === hi ? String(lo) : (k < 10 ? lo + '–' + hi : '2' + sup(k) + '~') });
            if (hi >= mx || B.length > 26) break;
          }
        } else {
          var w = Math.max(1, Math.ceil((mx + 1) / 20));
          for (var a = 0; a <= mx; a += w) B.push({ lo: a, hi: a + w - 1, lab: w === 1 ? String(a) : String(a) });
          if (!B.length) B.push({ lo: 0, hi: 0, lab: '0' });
        }
        B.forEach(function (b) { b.n = 0; });
        c.forEach(function (v) { for (var i = 0; i < B.length; i++) if (v >= B[i].lo && v <= B[i].hi) { B[i].n++; break; } });
        return B;
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h;
        ctx.clearRect(0, 0, w, h);
        if (!res) return;
        var narrow = w < 560;
        var x0 = 52, x1 = w - 14, y0 = 46, y1 = h - (narrow ? 70 : 58);
        var B = bins(), nmax = 1;
        B.forEach(function (b) { if (b.n > nmax) nmax = b.n; });
        var ystep = nmax <= 10 ? 2 : nmax <= 25 ? 5 : nmax <= 50 ? 10 : 20;
        var ytop = Math.ceil(nmax * 1.12 / ystep) * ystep;
        var Y = function (v) { return y1 - v / ytop * (y1 - y0); };
        txt(T, (st.induced ? '유도 가설' : '돌연변이 가설') + ' — 배양 ' + st.C + ' 개' + (narrow ? '' : ', N_t = 2^' + st.G + ', μ = ' + fmtE(st.mu)), narrow ? 8 : x0, 16, 'left', T.figInk, 13, true);
        txt(T, '배양 수', x0 - 6, y0 - 16, 'left', T.figMuted, 12);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
        for (var v = 0; v <= ytop; v += ystep) {
          txt(T, String(v), x0 - 6, Y(v), 'right', T.figMuted, 11);
          ctx.strokeStyle = T.figLine; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke(); ctx.globalAlpha = 1;
        }
        var bw = (x1 - x0) / B.length;
        var col = st.induced ? T.figBlue : T.figRed, soft = st.induced ? T.figSoftBlue : T.figSoftRed;
        var every = Math.max(1, Math.ceil(B.length / (narrow ? 7 : 13)));
        B.forEach(function (b, i) {
          var bx = x0 + i * bw + 2, bh = y1 - Y(b.n);
          ctx.fillStyle = soft; ctx.strokeStyle = col; ctx.lineWidth = 1.2;
          if (b.n > 0) { ctx.fillRect(bx, Y(b.n), bw - 4, bh); ctx.strokeRect(bx, Y(b.n), bw - 4, bh); }
          if (b.n > 0) txt(T, String(b.n), bx + (bw - 4) / 2, Y(b.n) - 9, 'center', col, 11, true);
          if (i % every === 0) {
            ctx.save(); ctx.translate(bx + (bw - 4) / 2, y1 + 8);
            if (narrow || B.length > 12) { ctx.rotate(-Math.PI / 4); txt(T, b.lab, 0, 0, 'right', T.figMuted, 11); }
            else txt(T, b.lab, 0, 6, 'center', T.figMuted, 11);
            ctx.restore();
          }
        });
        txt(T, '배양당 저항성 집락 수' + (st.logx ? ' (로그 구간: 0, 1, 2–3, 4–7, …)' : ''), (x0 + x1) / 2, h - 12, 'center', T.figInk, 12);
        // 읽기 값
        var Nt = res.Nt;
        rM.set(res.mean.toFixed(res.mean < 100 ? 2 : 0));
        rV.set(res.mean > 0 ? (res.vr / res.mean).toFixed(1) : '–');
        rP.set(res.zero + '/' + st.C + ' = ' + res.P0.toFixed(2));
        if (res.P0 > 0 && res.P0 < 1) {
          var m = -Math.log(res.P0);
          rm.set(m.toFixed(2));
          rMu.set(fmtE(m / Nt) + ' (참값 ' + fmtE(st.mu) + ')');
        } else {
          rm.set(res.P0 === 0 ? 'P₀ = 0 — N_t 를 줄이세요' : 'P₀ = 1 — N_t 를 늘리세요');
          rMu.set('–');
        }
        rMean.set(fmtE(res.mean / Nt) + (res.mean > 0 ? ' (참값의 ' + (res.mean / Nt / st.mu).toFixed(1) + ' 배)' : ''));
      }
      api.onResize(draw);
      if (api.onTheme) api.onTheme(draw);
      sync();
      start();
    }
  });
})();
