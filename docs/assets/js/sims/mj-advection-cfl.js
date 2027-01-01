/* 대기과학 11 수치 예보: 1차원 이류 방정식의 차분 — 쿠랑 수와 수치 불안정 */
(function () {
  var N = 20, DX = 10000, U = 20, PI = Math.PI;
  var M = {
    N: N, dt: function (Cr) { return Cr * DX / U; },
    init: function (shape, m) {
      var s = []; for (var i = 1; i <= N; i++) s.push(M.exact(shape, m, 0, i)); return s;
    },
    // 참해: 처음 모양이 d 칸만큼 동쪽으로 옮겨 간 것(고리)
    exact: function (shape, m, d, x) {
      if (shape === 'sine') return Math.cos(2 * PI * m * (x - d) / N);
      var q = (((x - d - 4.5) % N) + N) % N; return q < 5 ? 1 : 0;
    },
    euler: function (s, Cr, kind) {
      return s.map(function (v, i) { var w = s[(i + N - 1) % N], e = s[(i + 1) % N]; return kind === 'up' ? v - Cr * (v - w) : v - Cr / 2 * (e - w); });
    },
    leap: function (old, s, Cr) { return s.map(function (v, i) { return old[i] - Cr * (s[(i + 1) % N] - s[(i + N - 1) % N]); }); },
    G: function (kind, Cr, xi) {
      if (kind === 'up') return Math.sqrt(Math.max(0, 1 - 2 * Cr * (1 - Cr) * (1 - Math.cos(xi))));
      var b = Math.abs(Cr * Math.sin(xi)); if (kind === 'ft') return Math.sqrt(1 + b * b);
      return b <= 1 ? 1 : b + Math.sqrt(b * b - 1);
    },
    run: function (kind, Cr, shape, m, n) {
      var s = M.init(shape, m), old = null, hist = [s];
      for (var k = 0; k < n; k++) { var t = kind === 'lf' && old ? M.leap(old, s, Cr) : M.euler(s, Cr, kind === 'ft' ? 'ft' : 'up'); old = s; s = t; hist.push(s); }
      return hist;
    },
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = M; return; }

  Sims.register('mj-advection-cfl', {
    title: '이류 방정식을 풀어 보기 — 쿠랑 수와 수치 불안정',
    caption: '쿠랑 수를 1 의 아래와 위로 바꾸어 가며 이어서 진행해 보자. 점과 실선은 차분식이 낸 격자 값, 파선은 참해(처음 모양이 그대로 동쪽으로 옮겨 간 것)이다. 방식을 바꾸면 같은 쿠랑 수에서도 결과가 달라진다. 합계는 답이 터져도 거의 변하지 않으므로, 합계가 맞는다고 답이 맞는 것은 아니다. 간격 10 km 의 칸 20개가 고리로 이어져 있고 서풍은 20 m/s 로 고르다. 사인파는 고리에 꼭 들어맞는 파장만 고를 수 있다. 등넘기는 앞선 두 시각의 값이 필요하므로 첫 단계만 풍상 차분으로 셈한다. 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
    init: function (api) {
      var P = 'mj-advection-cfl-', st = { Cr: 0.5, kind: 'up', shape: 'box', m: 5 }, H = [], LIM = 1e9, NMAX = 400, acc = 0;
      var cv = api.canvas({ aspect: function (w) { return w < 620 ? 2.35 : 0.72; }, label: '격자 값과 참해, 최댓값·최솟값·합계의 시간 변화, 파장에 따른 증폭 인자의 크기' }), c = cv.ctx;
      var rT = api.readout('단계 · 시간 '), rM = api.readout('최댓값 · 최솟값 '), rS = api.readout('합계 '), rG = api.readout('고른 파장의 |G| ');
      var s1 = api.slider({ id: P + 'cr', label: '쿠랑 수 Cr', min: 0.1, max: 1.5, step: 0.05, value: 0.5, format: function (v) { return v.toFixed(2) + ' (Δt = ' + Math.round(M.dt(v)) + ' s)'; }, onInput: function (v) { st.Cr = Math.round(v * 100) / 100; reset(); } });
      var s2 = api.slider({ id: P + 'm', label: '사인파의 파장', min: 1, max: 10, step: 1, value: 5, format: function (v) { return lam(v) + ' 칸'; }, onInput: function (v) { st.m = v; if (st.shape === 'sine') reset(); else pick('sine'); } });
      function lam(m) { var l = N / m; return Math.abs(l - Math.round(l)) < 1e-9 ? String(Math.round(l)) : l.toFixed(1); }
      var gk = api.group(), kb = {}, gs = api.group(), sb = {}, gr = api.group();
      [['up', '풍상 차분'], ['ft', '전진 시간 + 중앙 차분'], ['lf', '등넘기']].forEach(function (a) { kb[a[0]] = api.button(a[1], function () { st.kind = a[0]; reset(); }, { toggle: true, parent: gk }); });
      [['box', '사각 덩어리(5칸)'], ['sine', '사인파']].forEach(function (a) { sb[a[0]] = api.button(a[1], function () { pick(a[0]); }, { toggle: true, parent: gs }); });
      function pick(s) { st.shape = s; reset(); }
      var bp = api.button('이어서 진행', function () { if (L.wanted) stop(); else { if (ended()) reset(); L.play(); lab(); } }, { primary: true, parent: gr });
      api.button('한 단계', function () { stop(); step(); draw(); }, { parent: gr });
      api.button('한 바퀴(10 000 s)까지', function () { stop(); var n = Math.round(N / st.Cr); H = [M.init(st.shape, st.m)]; while (H.length - 1 < n && !ended()) step(); draw(); }, { parent: gr });
      api.button('처음으로', function () { reset(); }, { parent: gr });
      function lab() { bp.textContent = L.wanted ? '멈춤' : '이어서 진행'; }
      function stop() { L.pause(); lab(); }
      function big(s) { return Math.max.apply(null, s.map(Math.abs)); }
      function ended() { return H.length > NMAX || big(H[H.length - 1]) > LIM; }
      function step() {
        if (ended()) return; var n = H.length, s = H[n - 1];
        H.push(st.kind === 'lf' && n > 1 ? M.leap(H[n - 2], s, st.Cr) : M.euler(s, st.Cr, st.kind === 'ft' ? 'ft' : 'up'));
      }
      function reset() { stop(); H = [M.init(st.shape, st.m)]; draw(); }
      var L = api.loop(function (dt) { if (!(dt > 0)) return; acc += dt; if (acc < 0.16) return; acc = 0; step(); if (ended()) stop(); draw(); });
      function fm(v) { var a = Math.abs(v), t = a >= 1e5 ? a.toExponential(1).replace(/e\+?(\d+)/, function (_, d) { return '×10' + d.replace(/\d/g, function (q) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+q]; }); }) : a >= 1000 ? a.toFixed(0) : a >= 10 ? a.toFixed(1) : a.toFixed(3); return (v < 0 && +a.toFixed(3) > 0 ? '−' : '') + t; }
      function nice(a) { var p = Math.pow(10, Math.floor(Math.log10(a))), r = a / p; return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * p; }
      function ns(v) { return v >= 1e5 ? '10' + String(Math.floor(Math.log10(v) + 1e-9)).replace(/\d/g, function (q) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+q]; }) + (Math.round(v / Math.pow(10, Math.floor(Math.log10(v) + 1e-9))) > 1 ? ' × ' + Math.round(v / Math.pow(10, Math.floor(Math.log10(v) + 1e-9))) : '') : String(+v.toPrecision(3)); }
      function draw() {
        var k; for (k in kb) kb[k].setAttribute('aria-pressed', String(k === st.kind)); for (k in sb) sb[k].setAttribute('aria-pressed', String(k === st.shape));
        var T = api.tokens(), w = cv.w, h = cv.h, nar = w < 620, n = H.length - 1, s = H[n], d = st.Cr * n;
        var mx = H.map(function (a) { return Math.max.apply(null, a); }), mn = H.map(function (a) { return Math.min.apply(null, a); }), su = H.map(function (a) { return a.reduce(function (p, q) { return p + q; }, 0); });
        rT.set(n + ' · ' + Math.round(n * M.dt(st.Cr)) + ' s'); rM.set(fm(mx[n]) + ' · ' + fm(mn[n])); rS.set(mx[n] > 1e7 ? '(값이 너무 커 셈의 자릿수를 넘음)' : fm(Math.abs(su[n]) < 5e-4 ? 0 : su[n]));
        rG.set(st.shape === 'sine' ? M.G(st.kind, st.Cr, 2 * PI * st.m / N).toFixed(2) + ' (파장 ' + lam(st.m) + '칸)' : '(덩어리는 여러 파장의 합)');
        c.clearRect(0, 0, w, h); c.textBaseline = 'alphabetic';
        function tx(t, x, y, o) { o = o || {}; c.font = (o.b ? '600 ' : '') + (o.s || 12) + 'px ' + T.fontBody; c.textAlign = o.a || 'left'; if (o.h) { c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = T.figPaper; c.strokeText(t, x, y); } c.fillStyle = o.c || T.figInk; c.fillText(t, x, y); }
        function ln(x1, y1, x2, y2, col, lw, ds) { c.strokeStyle = col; c.lineWidth = lw || 1; c.setLineDash(ds || []); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]); }
        function path(p, col, lw, ds) { c.strokeStyle = col; c.lineWidth = lw; c.setLineDash(ds || []); c.beginPath(); p.forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.stroke(); c.setLineDash([]); }
        // ── 위: 격자 값과 참해
        var x0 = 52, x1 = w - 12, y0 = 48, y1 = (nar ? h * 0.36 : h * 0.5) - 40, a = Math.max(big(s), 1), A = a <= 1.0001 ? 1.2 : nice(a * 1.05), lo = (st.shape === 'box' && Math.min.apply(null, s) > -0.02) ? -0.1 * A : -A;
        var X = function (i) { return x0 + (i - 0.5) / N * (x1 - x0); }, Y = function (v) { return y1 - (v - lo) / (A - lo) * (y1 - y0); };
        tx('격자 값과 참해', x0, 16, { b: 1, s: 13 }); tx('동쪽 →', x1, 16, { a: 'right', c: T.figMuted });
        ln(x0, 32, x0 + 22, 32, T.figAccent, 2.4); c.fillStyle = T.figAccent; c.beginPath(); c.arc(x0 + 11, 32, 3.5, 0, 7); c.fill(); tx('차분식의 답', x0 + 28, 36); ln(x0 + 108, 32, x0 + 132, 32, T.figRed, 1.8, [6, 4]); tx('참해', x0 + 138, 36);
        tx('세로축 배율: 꼭대기 = ' + ns(A), x1, 36, { a: 'right', s: 11, c: T.figMuted });
        c.strokeStyle = T.figLine; c.lineWidth = 1; c.strokeRect(x0, y0, x1 - x0, y1 - y0);
        ln(x0, Y(0), x1, Y(0), T.figLine, 1);
        [0].concat(A === 1.2 ? (lo < -0.5 ? [1, -1] : [1, 0.5]) : (lo < 0 && lo > -0.5 * A ? [A / 2, A] : [A, A / 2, -A / 2, -A])).forEach(function (v) { tx((v < 0 ? '−' : '') + ns(Math.abs(v)).replace('0×', '0'), x0 - 5, Y(v) + 4, { a: 'right', s: 11, c: T.figMuted }); });
        for (var i = 1; i <= N; i++) if (!nar || i % 5 === 0 || i === 1) tx(String(i), X(i), y1 + 15, { a: 'center', s: 11, c: T.figMuted });
        tx('칸 번호(20번의 동쪽이 1번)', (x0 + x1) / 2, y1 + 31, { a: 'center', s: 12 });
        var p = []; for (i = 0; i <= 800; i++) { var xx = 0.5 + i / 800 * N; p.push([X(xx), Y(M.exact(st.shape, st.m, d, xx))]); } path(p, T.figRed, 1.8, [6, 4]);
        path(s.map(function (v, j) { return [X(j + 1), Y(v)]; }), T.figAccent, 2.2);
        s.forEach(function (v, j) { c.beginPath(); c.arc(X(j + 1), Y(v), 3.6, 0, 7); c.fillStyle = T.figAccent; c.fill(); });
        // ── 아래 왼쪽: 시간 그래프
        var a0 = 52, a1 = nar ? w - 12 : w * 0.5 - 14, b0 = (nar ? h * 0.36 : h * 0.5) + 48, b1 = nar ? h * 0.68 - 40 : h - 42, nn = Math.max(n, 20), B = 0; H.forEach(function (q, j) { B = Math.max(B, Math.abs(mx[j]), Math.abs(mn[j]), Math.min(Math.abs(su[j]), 5.01)); }); B = B <= 1.0001 ? 1.2 : B <= 5.5 ? 6 : nice(B * 1.05);
        var bl = Math.min.apply(null, mn) < -0.02 ? -B : 0, XA = function (q) { return a0 + q / nn * (a1 - a0); }, YA = function (v) { return b1 - (Math.max(bl, Math.min(B, v)) - bl) / (B - bl) * (b1 - b0); };
        tx('최댓값·최솟값·합계', a0, b0 - 32, { b: 1, s: 13 }); tx('꼭대기 = ' + ns(B), a1, b0 - 32, { a: 'right', s: 11, c: T.figMuted });
        ln(a0, b0 - 16, a0 + 20, b0 - 16, T.figBlue, 2.2); tx('최댓값', a0 + 25, b0 - 12, { s: 11 }); ln(a0 + 68, b0 - 16, a0 + 88, b0 - 16, T.figViolet, 2.2, [6, 3]); tx('최솟값', a0 + 93, b0 - 12, { s: 11 }); ln(a0 + 136, b0 - 16, a0 + 156, b0 - 16, T.figGreen, 2.4, [2, 3]); tx('합계', a0 + 161, b0 - 12, { s: 11 });
        c.strokeStyle = T.figLine; c.lineWidth = 1; c.strokeRect(a0, b0, a1 - a0, b1 - b0); if (bl < 0) ln(a0, YA(0), a1, YA(0), T.figLine, 1);
        (bl < 0 ? [B, 0, -B] : [B, B / 2, 0]).forEach(function (v) { tx((v < 0 ? '−' : '') + ns(Math.abs(v)), a0 - 5, YA(v) + 4, { a: 'right', s: 11, c: T.figMuted }); });
        var ds = nice(nn / 5); for (i = 0; i <= nn; i += ds) tx(String(i), XA(i), b1 + 15, { a: 'center', s: 11, c: T.figMuted }); tx('단계', (a0 + a1) / 2, b1 + 31, { a: 'center' });
        var pt = function (q) { return q.map(function (v, j) { return [XA(j), YA(v)]; }); };
        path(pt(su), T.figGreen, 2.4, [2, 3]); path(pt(mx), T.figBlue, 2.2); path(pt(mn), T.figViolet, 2.2, [6, 3]);
        if (!n) tx('진행하면 여기에 그려진다.', (a0 + a1) / 2, (b0 + b1) / 2, { a: 'center', c: T.figMuted, h: 1 });
        // ── 아래 오른쪽: |G|
        var g0 = nar ? 52 : w * 0.5 + 46, g1 = w - 12, h0 = nar ? h * 0.68 + 30 : b0, h1 = h - 42, gm = 1.2; for (i = 0; i <= 200; i++) gm = Math.max(gm, M.G(st.kind, st.Cr, PI * i / 200)); gm = Math.ceil(gm * 5 + 0.01) / 5;
        var XG = function (l) { return g0 + (l - 2) / 18 * (g1 - g0); }, YG = function (v) { return h1 - v / gm * (h1 - h0); };
        tx('파장마다 한 단계의 증폭 인자 |G|', g0, h0 - (nar ? 14 : 32), { b: 1, s: 13 });
        c.fillStyle = T.figSoftRed; c.fillRect(g0, h0, g1 - g0, YG(1) - h0); c.strokeStyle = T.figLine; c.lineWidth = 1; c.strokeRect(g0, h0, g1 - g0, h1 - h0);
        ln(g0, YG(1), g1, YG(1), T.figInk, 1.3); tx('1 보다 크면 터진다', g1 - 6, YG(1) - 7, { a: 'right', s: 11 });
        for (var v = 0; v <= gm + 1e-9; v += gm > 2 ? 1 : 0.5) tx(v.toFixed(1), g0 - 5, YG(v) + 4, { a: 'right', s: 11, c: T.figMuted });
        [2, 4, 6, 8, 10, 15, 20].forEach(function (l) { tx(String(l), XG(l), h1 + 15, { a: 'center', s: 11, c: T.figMuted }); }); tx('파장 / Δx', (g0 + g1) / 2, h1 + 31, { a: 'center' });
        p = []; for (i = 0; i <= 360; i++) { var l = 2 + 18 * Math.pow(i / 360, 2); p.push([XG(l), YG(M.G(st.kind, st.Cr, 2 * PI / l))]); } path(p, T.figAccent, 2.6);
        if (st.shape === 'sine') { var gx = XG(N / st.m), gy = YG(M.G(st.kind, st.Cr, 2 * PI * st.m / N)); c.beginPath(); c.arc(gx, gy, 6, 0, 7); c.fillStyle = T.figPaper; c.fill(); c.strokeStyle = T.figRed; c.lineWidth = 2.6; c.stroke(); }
      }
      api.onResize(draw); reset(); for (var q = 0; q < 8; q++) step(); draw();
    },
  });
})();
