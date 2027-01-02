/* 천문·천체물리학 8 ⑪·⑫: 꺾인 멱법칙(0.08~0.5 는 1.3, 0.5~120 은 s)에서 총질량이 찰 때까지 별을 뽑고,
   활동 B 의 표(전리 광자 수·수명)를 로그–로그로 이어 L(Hα) = 0.45 × 3.03e−19 J × ΣQ 의 시간 변화를 셈한다. */
Sims.register('mj-cluster-census', {
  title: '성단의 인구와 빛 — 무거운 별은 몇 개나 걸리는가',
  caption: '「다시 뽑기」를 여러 번 눌러 가장 무거운 별과 Hα 광도가 얼마나 널뛰는지 본다. 성단의 질량을 100 M⊙ 로 줄일 때와 10⁶ M⊙ 로 키울 때를 견주자. 나이를 먹이면 어느 별부터 사라지고 Hα 는 어떻게 되는가? 위쪽 지수 s 를 바꾸면? ' +
    '단순화: 별은 모두 한꺼번에 태어난다. 15 M⊙ 보다 가벼운 별은 전리 광자를 내지 않고 이 나이 범위(2000만 년)에서는 모두 살아 있다고 둔다(실제로는 12 M⊙ 안팎의 별도 끝 무렵에 죽는다). 살아 있는 동안 광자 수는 일정하고, 광자는 모두 수소를 전리시키며 티끌의 소광은 없다. 마지막 별에서 총질량을 조금 넘길 수 있다.',
  init: function (api) {
    var ID = 'mj-cluster-census', MT = [15, 20, 25, 30, 40, 60, 85, 120], QT = [0.15, 1, 2.7, 5, 11, 26, 50, 90], LT = [1200, 840, 640, 550, 450, 360, 310, 270], AMAX = 2000, KL = 0.45 * 3.03e-19 * 1e48;
    var st = { lm: 3.5, s: 2.35, age: 0 }, seed = 8, pop = null, playing = false, ageRun = 0;
    function interp(m, A) { if (m < 15) return 0; var i = 0; while (i < 6 && m > MT[i + 1]) i++; var f = Math.log(m / MT[i]) / Math.log(MT[i + 1] / MT[i]); return Math.exp(Math.log(A[i]) + f * Math.log(A[i + 1] / A[i])); }
    function rng(a) { return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
    function pint(p, a, b) { return Math.abs(p + 1) < 1e-9 ? Math.log(b / a) : (Math.pow(b, p + 1) - Math.pow(a, p + 1)) / (p + 1); }
    /* 태어난 질량 1 M⊙ 마다의 계수: 0.5 에서 이어지게 */
    function norm(s) { var k = Math.pow(0.5, 1.3 - s), A = 1 / (k * pint(-0.3, 0.08, 0.5) + pint(1 - s, 0.5, 120)); return { lo: A * k, hi: A }; }
    function count(c, s, a, b) { var n = 0; if (a < 0.5) n += c.lo * pint(-1.3, a, Math.min(b, 0.5)); if (b > 0.5) n += c.hi * pint(-s, Math.max(a, 0.5), b); return n; }
    var NB = 32, e0 = Math.log10(0.08), e1 = Math.log10(120), DB = (e1 - e0) / NB, lg = Math.log10;
    function mass() { return +Math.pow(10, st.lm).toPrecision(2); }
    function sample() {
      var M = mass(), s = st.s, c = norm(s), r = rng(seed * 7919 + 13), nl = count(c, s, 0.08, 0.5), nh = count(c, s, 0.5, 120), pl = nl / (nl + nh), a1 = Math.pow(0.08, -0.3), b1 = Math.pow(0.5, -0.3), a2 = Math.pow(0.5, 1 - s), b2 = Math.pow(120, 1 - s);
      var tot = 0, n = 0, n8 = 0, max = 0, bins = new Float64Array(NB), big = [], m, k;
      while (tot < M) { m = r() < pl ? Math.pow(a1 + r() * (b1 - a1), -1 / 0.3) : Math.pow(a2 + r() * (b2 - a2), 1 / (1 - s)); tot += m; n++; if (m >= 8) n8++; if (m > max) max = m; k = Math.floor((lg(m) - e0) / DB); bins[k < 0 ? 0 : k >= NB ? NB - 1 : k]++; if (m >= 15) big.push(m); }
      var stars = big.map(function (m) { return { q: interp(m, QT), t: interp(m, LT), b: Math.min(NB - 1, Math.floor((lg(m) - e0) / DB)) }; }).sort(function (a, b) { return a.t - b.t; }), suf = new Float64Array(stars.length + 1), i;
      for (i = stars.length - 1; i >= 0; i--) suf[i] = suf[i + 1] + stars[i].q;
      var ex = [], N = 400, tb = []; for (i = 0; i < N; i++) { var a = 15 * Math.pow(8, i / N), b = 15 * Math.pow(8, (i + 1) / N), mm = Math.sqrt(a * b); tb.push([interp(mm, LT), M * count(c, s, a, b) * interp(mm, QT)]); }
      for (i = 0; i <= 200; i++) { var t = AMAX * i / 200, q = 0; tb.forEach(function (p) { if (p[0] > t) q += p[1]; }); ex.push(q * KL); }
      pop = { M: M, c: c, s: s, tot: tot, n: n, n8: n8, max: max, bins: bins, stars: stars, suf: suf, ex: ex };
    }
    function lum(t) { var a = pop.stars, lo = 0, hi = a.length; while (lo < hi) { var k = (lo + hi) >> 1; if (a[k].t > t) hi = k; else lo = k + 1; } return pop.suf[lo] * KL; }
    var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    function sup(e) { return String(e).split('').map(function (c) { return SUP[c]; }).join(''); }
    function sci(v) { var e = Math.floor(lg(v)), m = v / Math.pow(10, e); if (+m.toFixed(1) >= 10) { m /= 10; e++; } return m.toFixed(1) + '×10' + sup(e); }
    function com(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ','); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.06 : 0.56; }, label: '별의 질량 히스토그램과 H알파 광도의 시간 변화' }), ctx = cv.ctx;
    var oN = api.readout('별의 수 '), o8 = api.readout('8 M⊙ 이상 '), oX = api.readout('가장 무거운 별(태어날 때) '), oA = api.readout('평균 질량 '), oL = api.readout('지금의 Hα 광도 '), oR = api.readout('나이 0 에 견주어 ');
    api.slider({ id: ID + '-lm', label: '성단 질량', min: 2, max: 6, step: 0.05, value: st.lm, format: function (v) { var m = +Math.pow(10, v).toPrecision(2); return com(m) + ' M⊙'; }, onInput: function (v) { st.lm = v; sample(); draw(); } });
    api.slider({ id: ID + '-s', label: '위쪽 지수 s', min: 1.9, max: 2.9, step: 0.05, value: st.s, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.s = v; sample(); draw(); } });
    var as = api.slider({ id: ID + '-age', label: '나이', min: 0, max: AMAX, step: 10, value: 0, format: function (v) { return Math.round(v) + '만 년'; }, onInput: function (v) { st.age = v; draw(); } });
    var g = api.group();
    api.button('다시 뽑기', function () { seed++; sample(); draw(); }, { primary: true, parent: g });
    var pb = api.button('나이 재생', function () { if (playing) return stop(); playing = true; ageRun = st.age >= AMAX ? 0 : st.age; pb.textContent = '멈춤'; loop.play(); }, { parent: g });
    function stop() { playing = false; pb.textContent = '나이 재생'; loop.pause(); }
    var loop = api.loop(function (dt) { if (!playing) return; ageRun = Math.min(AMAX, ageRun + dt * 200); as.set(ageRun); if (ageRun >= AMAX) stop(); });
    loop.pause();
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, i, v;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(t, x, y, al, b, sz, col) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(t, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(t, x, y); }
      function ln(p, col, lw, d) { ctx.beginPath(); p.forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      /* 질량 분포 */
      var L = 44, R = small ? w - 14 : w * 0.49, t0 = 66, b0 = small ? h * 0.48 : h - 44, mx = Math.max(3, Math.ceil(lg(pop.M * count(pop.c, pop.s, 0.08, Math.pow(10, e0 + DB)) * 1.3))), y0 = -0.5;
      var X = function (m) { return L + (lg(m) - lg(0.06)) / (lg(160) - lg(0.06)) * (R - L); }, Y = function (n) { return b0 - (Math.max(lg(n), y0) - y0) / (mx - y0) * (b0 - t0); };
      tx('질량마다 몇 개인가', (L + R) / 2, 14, 'center', true, 13); tx('칸마다의 별의 수', 6, 52, 'left', false, 11);
      ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.2; ctx.fillRect(L + 4, 29, 12, 11); ctx.strokeRect(L + 4, 29, 12, 11); tx('살아 있는 별', L + 21, 35, 'left', false, 11); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.setLineDash([2, 2]); ctx.strokeRect(L + 96, 29, 12, 11); ctx.setLineDash([]); tx('죽은 별', L + 113, 35, 'left', false, 11); ln([[L + 164, 35], [L + 186, 35]], T.figRed, 2, [6, 3]); tx('기댓값', L + 191, 35, 'left', false, 11);
      for (i = 0; i <= mx; i++) { ln([[L, Y(Math.pow(10, i))], [R, Y(Math.pow(10, i))]], T.figLine, 0.5); tx(i < 1 ? '1' : '10' + sup(i), L - 6, Y(Math.pow(10, i)), 'right', false, 11); }
      [0.1, 1, 10, 100].forEach(function (m) { ln([[X(m), b0], [X(m), b0 + 4]], T.figInk, 1); tx(String(m), X(m), b0 + 13, 'center', false, 11); }); tx('질량 (M⊙)', R, b0 + 30, 'right');
      var dead = new Float64Array(NB); pop.stars.forEach(function (s) { if (s.t <= st.age) dead[s.b]++; });
      for (i = 0; i < NB; i++) { var n = pop.bins[i], al = n - dead[i], xa = X(Math.pow(10, e0 + i * DB)), xb = X(Math.pow(10, e0 + (i + 1) * DB)); if (!n) continue;
        if (dead[i]) { ctx.setLineDash([3, 2]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.3; ctx.strokeRect(xa, Y(n), xb - xa, b0 - Y(n)); ctx.setLineDash([]); }
        if (al) { ctx.fillStyle = T.figSoftBlue; ctx.fillRect(xa, Y(al), xb - xa, b0 - Y(al)); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.2; ctx.strokeRect(xa, Y(al), xb - xa, b0 - Y(al)); } }
      var p = []; for (i = 0; i < NB; i++) { v = pop.M * count(pop.c, pop.s, Math.pow(10, e0 + i * DB), Math.pow(10, e0 + (i + 1) * DB)); if (lg(v) > y0) p.push([X(Math.pow(10, e0 + (i + 0.5) * DB)), Y(v)]); } ln(p, T.figRed, 2, [6, 3]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, t0, R - L, b0 - t0);
      /* Hα */
      var L2 = small ? 48 : w * 0.49 + 62, R2 = w - 16, t1 = small ? h * 0.48 + 104 : 66, b1 = h - 44, yt = Math.ceil(lg(pop.ex[0]) + 0.4), yb = yt - 6;
      var PX = function (a) { return L2 + a / AMAX * (R2 - L2); }, PY = function (q) { return b1 - (Math.max(q > 0 ? lg(q) : yb, yb) - yb) / 6 * (b1 - t1); };
      tx('Hα 광도의 변화', (L2 + R2) / 2, t1 - 52, 'center', true, 13); tx('L(Hα) (W)', L2 - 42, t1 - 14, 'left', false, 11); ln([[L2 + 30, t1 - 31], [L2 + 52, t1 - 31]], T.figBlue, 2.8); tx('뽑은 성단', L2 + 57, t1 - 31, 'left', false, 11); ln([[L2 + 120, t1 - 31], [L2 + 142, t1 - 31]], T.figRed, 2, [6, 3]); tx('기댓값', L2 + 147, t1 - 31, 'left', false, 11);
      for (i = yb; i <= yt; i++) { ln([[L2, PY(Math.pow(10, i))], [R2, PY(Math.pow(10, i))]], T.figLine, 0.5); tx('10' + sup(i), L2 - 6, PY(Math.pow(10, i)), 'right', false, 11); }
      [0, 500, 1000, 1500, 2000].forEach(function (a) { ln([[PX(a), t1], [PX(a), b1]], T.figLine, 0.5); tx(String(a), PX(a), b1 + 13, a === 2000 ? 'right' : 'center', false, 11); }); tx('나이 (만 년)', R2, b1 + 30, 'right');
      ctx.save(); ctx.beginPath(); ctx.rect(L2, t1 - 3, R2 - L2, b1 - t1 + 6); ctx.clip();
      p = []; pop.ex.forEach(function (q, j) { if (q > 0) p.push([PX(AMAX * j / 200), PY(q)]); }); ln(p, T.figRed, 2, [6, 3]); p = []; for (i = 0; i <= 400; i++) { v = lum(AMAX * i / 400); p.push([PX(AMAX * i / 400), PY(v)]); } ln(p, T.figBlue, 2.8); ctx.restore();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L2, t1, R2 - L2, b1 - t1);
      var now = lum(st.age), z = lum(0); ln([[PX(st.age), t1], [PX(st.age), b1]], T.figInk, 1.2, [2, 3]); ctx.beginPath(); ctx.arc(PX(st.age), PY(now), 5.5, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.2; ctx.stroke();
      if (!(now > 0)) tx(z > 0 ? 'Hα 를 낼 별이 모두 죽었다 (0)' : '15 M⊙ 이상의 별이 없다 (0)', (L2 + R2) / 2, b1 - 18, 'center', true, 12);
      oN.set(com(pop.n) + '개'); o8.set(com(pop.n8) + '개'); oX.set(pop.max.toPrecision(3) + ' M⊙'); oA.set((pop.tot / pop.n).toFixed(2) + ' M⊙'); oL.set(now > 0 ? sci(now) + ' W' : '0'); oR.set(z > 0 ? (now / z >= 0.01 ? (now / z).toFixed(2) + '배' : now > 0 ? '1 % 아래' : '0') : '–');
    }
    api.onResize(draw); sample(); draw();
  },
});
