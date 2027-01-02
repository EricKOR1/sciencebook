/* 천문·천체물리학 13 ⑪: 태양 같은 별 N 개에 행성 무리 넷을 발생률대로 놓고, cos i 를 0~1 에서 고르게 뽑아
   K = 28.4 (M sin i/M_Jup) a^−1/2 m/s, 통과(cos i < R⋆/a, 깊이 (Rp/R⋆)²), α⋆ = (Mp/M⋆)(a/d) 가 문턱을 넘는 것만 찾는다. */
Sims.register('mj-planet-survey-net', {
  title: '선택 효과 실험실 — 그물을 바꾸면 세상이 달라 보인다',
  caption: '같은 행성 무리를 세 방법으로 훑어 본다. 방법을 바꿀 때마다 목록의 비율(채운 막대)이 어떻게 달라지는가? 문턱을 낮추면 통과법의 치우침은 사라지는가? 한 무리의 발생률을 바꾸어 목록에 얼마나 비치는지도 보자. 깨달을 점은 발견 목록의 비율이 실제 비율이 아니며, 방법마다 걸리지 않는 무리가 다르다는 것이다. ' +
    '단순화: 별은 모두 태양과 같고 원 궤도이며, 무리의 자리와 질량은 정해 둔 값 둘레에 조금 흩어 놓은 가상의 것이다. 반지름은 본문의 질량–반지름 관계로 어림했고, 본문에 식이 없는 지구 질량의 20~50배 사이는 두 식을 매끈하게 이은 어림값이다. 문턱만 넘으면 모두 찾는다고 보아 관측 기간과 완전성, 별의 활동은 넣지 않았다. 세로축은 진짜 질량이라, 기울어진 궤도의 행성은 시선속도 문턱선 위에 있어도 놓칠 수 있다. 통과 문턱선은 깊이만 본 것이라, 별 앞을 지나지 않는 행성은 그 위에 있어도 놓친다.',
  init: function (api) {
    var ID = 'mj-planet-survey-net', MJ = 318, RSUN = 1 / 215, RE = 1 / 109.2, D = 50, lg = Math.log10;
    var G = [{ n: '뜨거운 목성', a: 0.05, m: 300, s: 0.22, f: 0.8 }, { n: '차가운 거대 행성', a: 5, m: 300, s: 0.3, f: 10 }, { n: '슈퍼지구', a: 0.1, m: 6, s: 0.15, f: 12 }, { n: '지구 크기', a: 1, m: 1, s: 0.12, f: 10 }];
    var M = [{ n: '시선속도', lo: 0.1, hi: 10, u: 0.7 }, { n: '통과', lo: 30, hi: 10000, u: 0.35 }, { n: '측성', lo: 10, hi: 300, u: 0.5 }];
    var st = { k: 1, ln: 4.3, g: 0 }, seed = 3, P = [];
    function rng(a) { return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
    function radius(m) { function rock(x) { return Math.pow(x, 0.27); } function gas(x) { var q = Math.pow(x / 954, 1 / 3); return 11.5 * 2 * q / (1 + q * q); } if (m <= 20) return rock(m); if (m >= 50) return gas(m); var t = Math.log(m / 20) / Math.log(2.5); return Math.exp(Math.log(rock(20)) * (1 - t) + Math.log(gas(50)) * t); }
    function thr(k, u) { var q = M[k]; return q.lo * Math.pow(q.hi / q.lo, u); }
    function K(ms, a) { return 28.4 * ms / MJ / Math.sqrt(a); }
    function depth(m) { var x = radius(m) * RE; return x * x * 1e6; }
    function alpha(m, a) { return m * 3.0e-6 * a / D * 1e6; }
    function found(p) { var t = thr(st.k, M[st.k].u); return st.k === 0 ? K(p.m * Math.sqrt(1 - p.c * p.c), p.a) > t : st.k === 1 ? p.c < RSUN / p.a && depth(p.m) > t : alpha(p.m, p.a) > t; }
    function mlim(a) { var t = thr(st.k, M[st.k].u), i, lo, hi, m; if (st.k === 0) return t / 28.4 * MJ * Math.sqrt(a); if (st.k === 2) return t * D / 3.0 / a; if (depth(954) < t) return Infinity; lo = 0.01; hi = 954; for (i = 0; i < 50; i++) { m = Math.sqrt(lo * hi); if (depth(m) > t) hi = m; else lo = m; } return hi; }
    function stars() { return +Math.pow(10, st.ln).toPrecision(2); }
    function make() {
      P = []; var n = stars(), g, i;
      G.forEach(function (q, gi) { var r = rng(seed * 1009 + gi * 77 + 5); function gs() { return Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()); } for (i = 0; i < n; i++) if (r() < q.f / 100) P.push({ g: gi, a: q.a * Math.pow(10, 0.1 * gs()), m: q.m * Math.pow(10, q.s * gs()), c: r() }); });
    }
    function com(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ','); }
    function f3(x) { return x >= 1000 ? com(+x.toPrecision(2)) : String(+x.toPrecision(2)); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.04 : 0.6; }, label: '긴반지름과 질량 평면의 행성과 문턱선, 실제와 목록의 비율 막대' }), ctx = cv.ctx;
    var oP = api.readout('실제 행성 '), oD = api.readout('찾은 행성 '), oL = api.readout('0.05 · 1 · 5 AU 에서 '), oN = api.readout('그림의 점 ');
    var mg = api.group(), mb = M.map(function (q, i) { return api.button(q.n, function () { st.k = i; sync(); }, { toggle: true, pressed: i === st.k, parent: mg }); });
    var ts = api.slider({ id: ID + '-t', label: '문턱', min: 0, max: 1, step: 0.001, value: M[st.k].u, format: function (u) { var t = thr(st.k, u); return st.k === 0 ? 'K > ' + t.toPrecision(2) + ' m/s' : st.k === 1 ? '깊이 > ' + f3(t) + ' ppm' : 'α⋆ > ' + t.toPrecision(2) + ' 마이크로초각'; }, onInput: function (u) { M[st.k].u = u; draw(); } });
    api.slider({ id: ID + '-n', label: '별의 수', min: 3, max: 5, step: 0.05, value: st.ln, format: function (v) { return com(+Math.pow(10, v).toPrecision(2)) + '개'; }, onInput: function (v) { st.ln = v; make(); draw(); } });
    var fs = api.slider({ id: ID + '-f', label: '고른 무리의 발생률', min: 0, max: 30, step: 0.1, value: G[0].f, format: function (v) { return G[st.g].n + ' ' + v.toFixed(1) + ' %'; }, onInput: function (v) { if (G[st.g].f === v) return; G[st.g].f = v; make(); draw(); } });
    var bg = api.group();
    api.button('발생률을 바꿀 무리 고르기', function () { st.g = (st.g + 1) % 4; fs.set(G[st.g].f); draw(); }, { parent: bg });
    api.button('다시 뽑기', function () { seed++; make(); draw(); }, { parent: bg });
    function sync() { mb.forEach(function (b, i) { b.setAttribute('aria-pressed', i === st.k ? 'true' : 'false'); }); ts.set(M[st.k].u); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, i;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(t, x, y, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(t, x, y); ctx.fillStyle = T.figInk; ctx.fillText(t, x, y); }
      function ln(p, col, lw, d) { ctx.beginPath(); p.forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      var L = 46, R = small ? w - 14 : w * 0.6, t0 = 62, b0 = small ? h * 0.52 : h - 44;
      var X = function (a) { return L + (lg(a) - lg(0.02)) / 3 * (R - L); }, Y = function (m) { return b0 - (lg(m) - lg(0.3)) / 4 * (b0 - t0); };
      tx('행성의 바다와 그물', (L + R) / 2, 13, 'center', true, 13);
      var all = [0, 0, 0, 0], det = [0, 0, 0, 0], D1 = [], D0 = []; P.forEach(function (p) { all[p.g]++; if (found(p)) { det[p.g]++; D1.push(p); } else D0.push(p); });
      var nA = P.length, nD = D1.length, s0 = Math.max(1, D0.length / 2500), s1 = Math.max(1, D1.length / 2500);
      [1, 10, 100, 1000].forEach(function (m) { ln([[L, Y(m)], [R, Y(m)]], T.figLine, 0.5); tx(String(m), L - 6, Y(m), 'right', false, 11); });
      [0.03, 0.1, 0.3, 1, 3, 10].forEach(function (a) { ln([[X(a), t0], [X(a), b0]], T.figLine, 0.5); tx(String(a), X(a), b0 + 13, 'center', false, 11); });
      tx('긴반지름 (AU, 로그 눈금)', R, b0 + 30, 'right'); tx('질량 (지구 질량, 로그 눈금)', 6, 47, 'left', false, 11);
      function ring(x, y, fill) { ctx.beginPath(); ctx.arc(x, y, fill ? 3.4 : 2.6, 0, 7); if (fill) { ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 0.8; } else { ctx.strokeStyle = T.figMuted; ctx.lineWidth = 0.8; } ctx.stroke(); }
      ctx.save(); ctx.beginPath(); ctx.rect(L, t0, R - L, b0 - t0); ctx.clip();
      for (i = 0; i < D0.length; i += s0) { var p = D0[Math.floor(i)]; ring(X(p.a), Y(p.m), false); }
      for (i = 0; i < D1.length; i += s1) { p = D1[Math.floor(i)]; ring(X(p.a), Y(p.m), true); }
      var q = []; for (i = 0; i <= 60; i++) { var a = 0.02 * Math.pow(1000, i / 60), m = mlim(a); if (isFinite(m)) q.push([X(a), Y(m)]); } ln(q, T.figViolet, 2.6, [8, 4]); ctx.restore();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, t0, R - L, b0 - t0);
      ring(L + 6, 31, false); tx('놓친 것', L + 14, 31, 'left', false, 11); ring(L + 70, 31, true); tx('찾은 것', L + 78, 31, 'left', false, 11); ln([[L + 134, 31], [L + 158, 31]], T.figViolet, 2.6, [8, 4]); tx('문턱', L + 163, 31, 'left', false, 11);
      G.forEach(function (g) { var x = X(g.a), e = g.a < 0.06 ? 4 : 0; tx(g.n, x + e, Y(g.m * (g.m > 100 ? 7.5 : g.m > 5 ? 3.6 : 2.6)), 'center', true, 12); });
      /* 비율 막대 */
      var L2 = small ? 14 : w * 0.6 + 26, R2 = w - 14, top = small ? h * 0.52 + 62 : 13, gh = (small ? h - top - 42 : h - 62) / 4, bw = R2 - L2 - 50;
      tx('무리마다의 비율 (네 무리의 합 100 %)', (L2 + R2) / 2, top, 'center', true, 13);
      G.forEach(function (g, j) { var y = top + 26 + j * gh, r = [nA ? all[j] / nA : 0, nD ? det[j] / nD : 0]; tx(g.n + (j === st.g ? ' ◂' : ''), L2, y, 'left', true, 12);
        [0, 1].forEach(function (z) { var yy = y + 12 + z * 17; ctx.fillStyle = z ? T.figRed : T.figPanel; ctx.fillRect(L2, yy, bw * r[z], 13); ctx.strokeStyle = z ? T.figInk : T.figMuted; ctx.lineWidth = 1.2; ctx.strokeRect(L2, yy, Math.max(bw * r[z], 0.6), 13); tx(z && !nD ? '–' : (r[z] * 100).toFixed(1) + ' %', L2 + bw * r[z] + 5, yy + 7, 'left', false, 11); });
        if (gh > 62) tx(com(all[j]) + '개 가운데 ' + com(det[j]) + '개를 찾음', L2, y + 54, 'left', false, 11); });
      tx('위 빈 막대: 실제 비율 · 아래 채운 막대: 목록의 비율', (L2 + R2) / 2, h - 10, 'center', false, 11);
      oP.set(com(nA) + '개'); oD.set(com(nD) + '개');
      if (st.k === 1) { oL.set('통과 확률 ' + [0.05, 1, 5].map(function (a) { return (100 * RSUN / a).toPrecision(a === 5 ? 1 : 2) + ' %'; }).join(' · ')); }
      else oL.set('잡히는 가장 가벼운 행성 ' + [0.05, 1, 5].map(function (a) { return f3(mlim(a)); }).join(' · ') + ' M⊕');
      oN.set(s0 > 1 || s1 > 1 ? '많아서 일부만 찍음' : '모두 찍음');
    }
    api.onResize(draw); make(); draw();
  },
});
