/* 대기과학 11 수치 예보: 로렌즈 방정식의 나비와 앙상블 */
(function () {
  var H = 0.002;
  var M = {
    H: H,
    rhs: function (s, r) { return [10 * (s[1] - s[0]), r * s[0] - s[1] - s[0] * s[2], s[0] * s[1] - 8 / 3 * s[2]]; },
    rk4: function (s, r, h) {
      function ad(k, q) { return [s[0] + q * k[0], s[1] + q * k[1], s[2] + q * k[2]]; }
      var a = M.rhs(s, r), b = M.rhs(ad(a, h / 2), r), c = M.rhs(ad(b, h / 2), r), d = M.rhs(ad(c, h), r);
      return [0, 1, 2].map(function (i) { return s[i] + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i]); });
    },
    dist: function (a, b) { return Math.sqrt(Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2) + Math.pow(a[2] - b[2], 2)); },
    // 난수의 씨를 고정한 정규 난수
    rnd: function (seed) { var x = seed; function u() { x = (x * 16807) % 2147483647; return x / 2147483647; } return function () { return Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u()); }; },
    members: function (s, sig, n) {
      if (n === 2) return [s.slice(), [s[0] + sig, s[1], s[2]]];
      var g = M.rnd(20011), o = []; for (var i = 0; i < n; i++) o.push(i ? [s[0] + sig * g(), s[1] + sig * g(), s[2] + sig * g()] : s.slice()); return o;
    },
    stats: function (E) {
      var n = E.length, m = [0, 0, 0], v = 0, p = 0; E.forEach(function (s) { for (var i = 0; i < 3; i++) m[i] += s[i] / n; if (s[0] > 0) p++; });
      E.forEach(function (s) { v += Math.pow(M.dist(s, m), 2) / n; }); return { mean: m, spread: Math.sqrt(v), frac: p / n, d: n === 2 ? M.dist(E[0], E[1]) : null };
    },
    longMean: function (s, r, T) { var h = 0.005, n = Math.round(T / h), a = 0; for (var i = 0; i < n; i++) { s = M.rk4(s, r, h); a += s[2]; } return a / n; },
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = M; return; }

  Sims.register('mj-lorenz-ensemble', {
    title: '로렌즈 나비와 앙상블',
    caption: '출발점을 바꾸어 가며 같은 크기로 흩어 놓은 구성원이 언제 두 날개로 갈라지는지 견주어 보자. 나비 그림의 한 곳을 누르면 그 곳에서 가장 가까운 나비 위의 상태가 출발점이 된다. 식에는 우연이 없는데도 작은 차이가 자라고, 흩어짐이 날개의 크기에 이르면 더 자라지 않는다. X₁ > 0 인 구성원의 비율을 확률로 읽는다. 구성원이 2명이면 X₁ 만 정한 크기만큼 다르게 하고, 그 밖에는 세 변수에 저마다 그 크기의 정규 분포 흔들림을 넣는다. 화면의 흩어짐은 세 변수의 분산을 더한 값의 제곱근이라 처음에는 정한 크기의 약 1.7배이다. 4차 룽게–쿠타, 시간 간격 0.002 로 셈하며, 긴 시간 뒤의 자세한 값은 셈하는 방법에 따라 달라진다. r 이 약 24 보다 작으면 나비가 사라지고 고정점으로 빨려 들 수 있다. 변수와 시간은 단위 없는 수이다. 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
    init: function (api) {
      var P = 'mj-lorenz-ensemble-', ST = [[5, 5, 20], [6.6, -6.8, 37.2], [3, 5.4, 11.8]], st = { k: 0, s: ST[0].slice(), sig: 0.1, n: 30, r: 28 }, TM = 20, E, t, hist, bg = [], box = null, lm = null, tmr = 0;
      var cv = api.canvas({ aspect: function (w) { return w < 620 ? 2.5 : 0.78; }, label: '로렌즈 나비와 그 위를 가는 구성원, X1 의 시간 그래프, 흩어짐의 시간 그래프' }), c = cv.ctx;
      cv.canvas.style.touchAction = 'manipulation';
      var rT = api.readout('시간 '), rD = api.readout('흩어짐 '), rP = api.readout('X₁ > 0 인 비율 '), rL = api.readout('오래 평균한 X₃ ');
      var s1 = api.slider({ id: P + 'sig', label: '처음 흩어짐', min: -5, max: 0, step: 0.5, value: -1, format: function (v) { var e = Math.pow(10, v); return e >= 0.0995 ? e.toFixed(2) : sg(e); }, onInput: function (v) { st.sig = Math.pow(10, v); reset(); } });
      var s2 = api.slider({ id: P + 'n', label: '구성원 수', min: 1, max: 100, step: 1, value: 30, format: function (v) { return v + '명'; }, onInput: function (v) { st.n = v; reset(); } });
      var s3 = api.slider({ id: P + 'r', label: '데우는 세기 r', min: 20, max: 40, step: 0.5, value: 28, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.r = v; wing(); reset(); } });
      var g1 = api.group(), sb = ['출발점 가', '출발점 나', '출발점 다'].map(function (l, i) { return api.button(l, function () { st.k = i; st.s = ST[i].slice(); reset(); }, { toggle: true, parent: g1 }); }), g2 = api.group();
      var bp = api.button('재생', function () { if (L.wanted) stop(); else { if (t >= TM - 1e-9) reset(); L.play(); lab(); } }, { primary: true, parent: g2 });
      api.button('시간 2 만큼', function () { stop(); var e = Math.min(TM, t + 2); while (t < e - 1e-9) adv(); draw(); }, { parent: g2 });
      api.button('처음으로', function () { reset(); }, { parent: g2 });
      api.button('본문 표의 두 궤적(차이 10⁻³)', function () { st.k = 0; st.s = ST[0].slice(); s3.set(28); s2.set(2); s1.set(-3); }, { parent: g2 });
      function sup(d) { return String(d).replace('-', '⁻').replace(/\d/g, function (q) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+q]; }); }
      function sg(v) { if (v === 0) return '0'; if (v >= 0.0095) return v >= 10 ? v.toFixed(0) : v.toPrecision(2); var e = Math.floor(Math.log10(v) + 1e-9), m = v / Math.pow(10, e); return m.toFixed(1) + '×10' + sup(e); }
      function lab() { bp.textContent = L.wanted ? '멈춤' : '재생'; }
      function stop() { L.pause(); lab(); }
      function rec() { var q = M.stats(E); hist.push({ t: t, x: E.map(function (s) { return s[0]; }), q: q }); }
      function adv() { for (var k = 0; k < 20; k++) E = E.map(function (s) { return M.rk4(s, st.r, H); }); t = Math.round((t + 0.04) * 100) / 100; rec(); }
      function reset() { stop(); E = M.members(st.s, st.sig, st.n); t = 0; hist = []; rec(); draw(); }
      function wing() {
        var s = [5, 5, 20], i; bg = []; for (i = 0; i < 1000; i++) s = M.rk4(s, st.r, 0.005); for (i = 0; i < 9000; i++) { s = M.rk4(s, st.r, 0.005); if (i % 3 === 0) bg.push(s); }
        lm = null; clearTimeout(tmr); tmr = setTimeout(function () { lm = M.longMean([5, 5, 20], st.r, 1000); show(); }, 60);
      }
      var L = api.loop(function (dt) { if (!(dt > 0)) return; var n = Math.max(1, Math.round(dt * 1.5 / 0.04)); while (n-- && t < TM - 1e-9) adv(); if (t >= TM - 1e-9) stop(); draw(); });
      cv.canvas.addEventListener('click', function (ev) {
        if (!box) return; var R = cv.canvas.getBoundingClientRect(), x = ev.clientX - R.left, y = ev.clientY - R.top; if (x < box.x0 || x > box.x1 || y < box.y0 || y > box.y1) return;
        var X = box.ix(x), Z = box.iy(y), b = null, d = 1e9; bg.forEach(function (s) { var q = Math.pow(s[0] - X, 2) + Math.pow(s[2] - Z, 2); if (q < d) { d = q; b = s; } }); st.k = -1; st.s = b.slice(); reset();
      });
      function show() {
        var q = hist[hist.length - 1].q; rT.set(t.toFixed(1) + ' / ' + TM); rD.set(st.n === 1 ? '– (1명)' : st.n === 2 ? '두 궤적의 거리 ' + sg(q.d) : sg(q.spread)); rP.set(Math.round(q.frac * 100) + ' % (' + Math.round(q.frac * st.n) + '/' + st.n + '명)'); rL.set(lm === null ? '셈하는 중' : lm.toFixed(1) + ' (r = ' + st.r.toFixed(1) + ', 시간 1000)');
      }
      function draw() {
        sb.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === st.k)); }); show();
        var T = api.tokens(), w = cv.w, h = cv.h, nar = w < 620, q = hist[hist.length - 1].q;
        c.clearRect(0, 0, w, h); c.textBaseline = 'alphabetic';
        function tx(s, x, y, o) { o = o || {}; c.font = (o.b ? '600 ' : '') + (o.s || 12) + 'px ' + T.fontBody; c.textAlign = o.a || 'left'; if (o.h) { c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = T.figPaper; c.strokeText(s, x, y); } c.fillStyle = o.c || T.figInk; c.fillText(s, x, y); }
        function ln(x1, y1, x2, y2, col, lw, ds) { c.strokeStyle = col; c.lineWidth = lw || 1; c.setLineDash(ds || []); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]); }
        // ── 나비
        var x0 = 44, x1 = nar ? w - 12 : w * 0.45, y0 = 30, y1 = nar ? h * 0.37 - 40 : h - 96, ZM = 70;
        var X = function (v) { return x0 + (v + 25) / 50 * (x1 - x0); }, Y = function (v) { return y1 - v / ZM * (y1 - y0); };
        box = { x0: x0, x1: x1, y0: y0, y1: y1, ix: function (x) { return (x - x0) / (x1 - x0) * 50 - 25; }, iy: function (y) { return (y1 - y) / (y1 - y0) * ZM; } };
        tx('X₁–X₃ 평면 — 누르면 출발점을 고른다', x0, 18, { b: 1, s: 13 });
        c.strokeStyle = T.figLine; c.lineWidth = 1; c.strokeRect(x0, y0, x1 - x0, y1 - y0);
        [-20, -10, 0, 10, 20].forEach(function (v) { tx(String(v).replace('-', '−'), X(v), y1 + 15, { a: 'center', s: 11, c: T.figMuted }); }); [0, 20, 40, 60].forEach(function (v) { tx(String(v), x0 - 5, Y(v) + 4, { a: 'right', s: 11, c: T.figMuted }); });
        tx('X₁', (x0 + x1) / 2, y1 + 31, { a: 'center' }); c.save(); c.translate(12, (y0 + y1) / 2); c.rotate(-Math.PI / 2); tx('X₃', 0, 0, { a: 'center' }); c.restore();
        ln(X(0), y0, X(0), y1, T.figLine, 1, [4, 4]);
        c.save(); c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip();
        c.globalAlpha = 0.6; c.strokeStyle = T.figLine; c.lineWidth = 0.7; c.beginPath(); bg.forEach(function (s, i) { if (i) c.lineTo(X(s[0]), Y(s[2])); else c.moveTo(X(s[0]), Y(s[2])); }); c.stroke(); c.globalAlpha = 1;
        var sx = X(st.s[0]), sy = Y(st.s[2]); ln(sx - 6, sy - 6, sx + 6, sy + 6, T.figInk, 2.2); ln(sx - 6, sy + 6, sx + 6, sy - 6, T.figInk, 2.2);
        E.forEach(function (s) { c.beginPath(); c.arc(X(s[0]), Y(s[2]), 3.6, 0, 7); c.fillStyle = T.figRed; c.fill(); c.strokeStyle = T.figPaper; c.lineWidth = 0.8; c.stroke(); }); c.restore();
        tx('가위표: 출발점, 점: 구성원', x0 + 6, y0 + 15, { s: 11, h: 1 });
        // ── 확률 막대
        var pb = nar ? y1 + 42 : h - 46; tx('X₁ < 0', x0, pb + 12, { s: 11 }); tx('X₁ > 0', x1, pb + 12, { a: 'right', s: 11 });
        var u0 = x0 + 46, u1 = x1 - 46, um = u0 + (u1 - u0) * (1 - q.frac); c.fillStyle = T.figSoftBlue; c.fillRect(u0, pb, um - u0, 16); c.fillStyle = T.figAmber; c.fillRect(um, pb, u1 - um, 16); c.strokeStyle = T.figInk; c.lineWidth = 1.2; c.strokeRect(u0, pb, u1 - u0, 16); ln(um, pb - 3, um, pb + 19, T.figInk, 2);
        tx('X₁ > 0 일 확률 ' + Math.round(q.frac * 100) + ' %', (u0 + u1) / 2, pb + 33, { a: 'center', b: 1 });
        // ── 시간 그래프 둘
        var a0 = nar ? 44 : w * 0.45 + 54, a1 = w - 12, XT = function (v) { return a0 + v / TM * (a1 - a0); };
        function fr(b0, b1, ttl) { tx(ttl, a0, b0 - 12, { b: 1, s: 13 }); c.strokeStyle = T.figLine; c.lineWidth = 1; c.strokeRect(a0, b0, a1 - a0, b1 - b0); for (var v = 0; v <= TM; v += 4) tx(String(v), XT(v), b1 + 15, { a: 'center', s: 11, c: T.figMuted }); ln(XT(t), b0, XT(t), b1, T.figMuted, 1, [3, 3]); }
        var b0 = nar ? h * 0.37 + 70 : 30, b1 = nar ? h * 0.69 - 24 : h * 0.5 - 30, YX = function (v) { return b1 - (v + 25) / 50 * (b1 - b0); };
        fr(b0, b1, nar ? 'X₁ — 가는 선: 구성원, 굵은 선: 평균' : 'X₁ 의 시간 변화 — 가는 선은 구성원, 굵은 선은 평균'); [-20, 0, 20].forEach(function (v) { tx(String(v).replace('-', '−'), a0 - 5, YX(v) + 4, { a: 'right', s: 11, c: T.figMuted }); }); ln(a0, YX(0), a1, YX(0), T.figLine, 1);
        c.globalAlpha = st.n > 40 ? 0.35 : 0.55; c.strokeStyle = T.figBlue; c.lineWidth = 0.9; c.beginPath(); for (var m = 0; m < st.n; m++) hist.forEach(function (e, i) { if (i) c.lineTo(XT(e.t), YX(e.x[m])); else c.moveTo(XT(e.t), YX(e.x[m])); }); c.stroke(); c.globalAlpha = 1;
        if (st.n > 1) { c.strokeStyle = T.figInk; c.lineWidth = 2.6; c.beginPath(); hist.forEach(function (e, i) { if (i) c.lineTo(XT(e.t), YX(e.q.mean[0])); else c.moveTo(XT(e.t), YX(e.q.mean[0])); }); c.stroke(); }
        var d0 = nar ? h * 0.69 + 34 : h * 0.5 + 24, d1 = h - 42, YL = function (v) { return d1 - (Math.log10(Math.max(v, 1e-5)) + 5) / 7 * (d1 - d0); };
        fr(d0, d1, st.n === 2 ? '두 궤적의 거리(로그 눈금)' : '흩어짐(표준 편차, 로그 눈금)'); [-4, -2, 0, 2].forEach(function (e) { var y = YL(Math.pow(10, e)); ln(a0, y, a1, y, T.figLine, 0.5, [2, 3]); tx(e ? '10' + sup(e) : '1', a0 - 5, y + 4, { a: 'right', s: 11, c: T.figMuted }); }); tx('시간', (a0 + a1) / 2, d1 + 31, { a: 'center' });
        if (st.n === 1) tx('구성원이 1명이면 흩어짐이 없다.', (a0 + a1) / 2, (d0 + d1) / 2, { a: 'center', c: T.figMuted });
        else { c.save(); c.beginPath(); c.rect(a0, d0, a1 - a0, d1 - d0); c.clip(); c.strokeStyle = T.figRed; c.lineWidth = 2.4; c.beginPath(); hist.forEach(function (e, i) { var v = YL(st.n === 2 ? e.q.d : e.q.spread); if (i) c.lineTo(XT(e.t), v); else c.moveTo(XT(e.t), v); }); c.stroke(); c.restore(); }
      }
      api.onResize(draw); wing(); reset(); while (t < 4) adv(); draw();
    },
  });
})();
