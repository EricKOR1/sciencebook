/* 천문·천체물리학 5: 성단의 나이 맞추기 — 등연령선, 거리 지수, 색초과 */
Sims.register('mj-cluster-age-fit', {
  title: '성단의 나이 맞추기 — 등연령선과 전향점',
  caption: '나이 막대를 밀면 전향점이 아래로, 오른쪽으로 내려온다. 거리 지수는 선을 세로로만, 색초과는 오른쪽과 아래로 함께 옮긴다. 「숨은 성단」을 누르면 나이·거리·색초과를 모르는 가상의 성단이 나온다. 먼저 아래쪽 주계열과 거성의 자리를 맞추고 전향점을 맞추어 보자. 전향점의 질량·색·등급은 본문의 표(태양 조성)를 나이의 로그로 이은 값이고 1억 년 아래와 100억 년 위는 수명표로 늘여 이은 어림이다. 전향점 위쪽의 모양과 거성의 자리는 모식이며, 쌍성과 백색 왜성은 그리지 않았다.',
  init: function (api) {
    // 나이(억 년), 전향점 질량, 마디 [전향점, 수소 고갈, 준거성, 가지 바닥, 가지 중간, 꼭대기, 붉은 덩이] 의 [(B-V)0, MV]
    var TAB = [
      [0.3, 8.4, [[-0.21, -2.6], [-0.18, -3.5], [0.1, -3.8], [1.1, -3.7], [1.35, -4.2], [1.6, -4.6], [1.2, -4.0]]],
      [1, 4.9, [[-0.15, -1.0], [-0.12, -1.8], [0.15, -2.05], [0.92, -1.7], [1.15, -2.4], [1.45, -3.0], [1.0, -2.1]]],
      [3, 3.2, [[-0.04, 0.6], [-0.01, -0.2], [0.25, -0.45], [0.88, 0.0], [1.08, -0.8], [1.42, -1.8], [0.93, -0.2]]],
      [6, 2.5, [[0.10, 1.6], [0.13, 0.95], [0.4, 0.75], [0.88, 1.15], [1.09, 0.1], [1.44, -1.3], [0.94, 0.5]]],
      [10, 2.1, [[0.25, 2.3], [0.28, 1.75], [0.55, 1.6], [0.88, 1.95], [1.10, 0.7], [1.45, -1.0], [0.95, 0.7]]],
      [20, 1.7, [[0.40, 3.0], [0.43, 2.72], [0.65, 2.6], [0.89, 2.68], [1.14, 1.2], [1.50, -0.8], [0.96, 0.89]]],
      [40, 1.3, [[0.55, 3.6], [0.57, 3.25], [0.75, 3.0], [0.94, 3.05], [1.16, 1.4], [1.55, -0.7], [1.02, 0.95]]],
      [70, 1.1, [[0.65, 4.1], [0.67, 3.75], [0.81, 3.5], [0.97, 3.35], [1.18, 1.5], [1.58, -0.65], [1.07, 1.0]]],
      [100, 1.0, [[0.70, 4.4], [0.72, 4.05], [0.85, 3.78], [0.99, 3.55], [1.19, 1.6], [1.60, -0.6], [1.10, 1.05]]],
      [130, 0.94, [[0.735, 4.6], [0.755, 4.28], [0.88, 4.0], [1.01, 3.72], [1.20, 1.65], [1.62, -0.55], [1.12, 1.1]]],
    ];
    // 영년 주계열: (B-V)0, MV, 질량
    var ZC = [[-0.30, -3.3, 14], [-0.25, -2.1, 8.5], [-0.20, -1.1, 6.0], [-0.15, -0.2, 4.4], [-0.10, 0.6, 3.4], [-0.05, 1.1, 2.9], [0, 1.5, 2.55], [0.1, 1.9, 2.25], [0.2, 2.4, 1.95], [0.3, 2.8, 1.7], [0.4, 3.4, 1.47], [0.5, 4.05, 1.27], [0.6, 4.7, 1.12], [0.7, 5.2, 1.0], [0.8, 5.8, 0.89], [0.9, 6.3, 0.81], [1.0, 6.7, 0.745], [1.2, 7.7, 0.62], [1.4, 8.8, 0.50], [1.5, 9.9, 0.42], [1.6, 11.3, 0.33]];
    function interp(x, i, j) { for (var k = 1; k < ZC.length - 1; k++) if (i === 2 ? x >= ZC[k][i] : x <= ZC[k][i]) break; var a = ZC[k - 1], b = ZC[k]; return a[j] + (b[j] - a[j]) * (x - a[i]) / (b[i] - a[i]); }
    function knots(age) {
      var k = 1; while (k < TAB.length - 1 && age > TAB[k][0]) k++;
      var a = TAB[k - 1], b = TAB[k], f = Math.log(age / a[0]) / Math.log(b[0] / a[0]);
      return { m: Math.exp(Math.log(a[1]) + f * Math.log(b[1] / a[1])), p: a[2].map(function (q, i) { return [q[0] + f * (b[2][i][0] - q[0]), q[1] + f * (b[2][i][1] - q[1])]; }) };
    }
    function crom(P, n) {
      var Q = P.concat([[2 * P[P.length - 1][0] - P[P.length - 2][0], 2 * P[P.length - 1][1] - P[P.length - 2][1]]]), o = [];
      for (var i = 1; i < Q.length - 2; i++) {
        var p = Q.slice(i - 1, i + 3), d = function (a, b) { return Math.max(1e-6, Math.sqrt(Math.hypot(a[0] - b[0], a[1] - b[1]))); }, t0 = 0, t1 = d(p[0], p[1]), t2 = t1 + d(p[1], p[2]), t3 = t2 + d(p[2], p[3]);
        for (var k = 0; k < n + (i === Q.length - 3 ? 1 : 0); k++) {
          var t = t1 + (t2 - t1) * k / n, L = function (a, b, u, v) { return [((v - t) * a[0] + (t - u) * b[0]) / (v - u), ((v - t) * a[1] + (t - u) * b[1]) / (v - u)]; };
          var A = L(p[0], p[1], t0, t1), B = L(p[1], p[2], t1, t2), C = L(p[2], p[3], t2, t3); o.push(L(L(A, B, t0, t2), L(B, C, t1, t3), t1, t2));
        }
      }
      return o;
    }
    var cache = {}, cn = 0;
    // 등연령선: 아래(영년 주계열) + 꺾임(arc) + 위(up)
    function iso(age) {
      var key = age.toFixed(4); if (cache[key]) return cache[key];
      var K = knots(age), c = K.p[0][0], m = K.p[0][1], ms = m + 1.6, cs = interp(ms, 1, 0), sl = (cs - interp(ms - 0.1, 1, 0)) / 0.1, low = [], arc = [], i;
      for (i = 0; i <= 50; i++) { var v = 11 + (ms - 11) * i / 50; low.push([interp(v, 1, 0), v]); }
      var b = [[cs, ms], [cs - sl * 0.6, ms - 0.6], [c, m + 0.55], [c, m]];
      for (i = 0; i <= 24; i++) { var t = i / 24, s = 1 - t, w = [s * s * s, 3 * s * s * t, 3 * s * t * t, t * t * t]; arc.push([Math.max(c, b.reduce(function (q, e, j) { return q + w[j] * e[0]; }, 0)), b.reduce(function (q, e, j) { return q + w[j] * e[1]; }, 0)]); }
      arc.forEach(function (q) { q[1] = Math.min(q[1], interp(q[0], 0, 1)); });   // 영년 주계열보다 어두워지지 않게
      var up = crom([[c, m + 0.35]].concat(K.p.slice(0, 6)), 16).map(function (q) { return [Math.max(c, q[0]), q[1]]; });
      // 질량을 매긴다: 영년 주계열의 제자리에서 붉고 밝은 쪽으로 옮겨 온 만큼을 되돌려 읽는다
      var near = arc.concat(up.slice(1, 17)), sh = K.p[1][0] - interp(K.m, 2, 0), nm = [], big = 0;
      near.forEach(function (q, j) { var f = j / (near.length - 1); big = Math.max(big, interp(q[0] - f * f * sh, 0, 2)); nm.push(big); });
      var r = { near: near, nm: nm, K: K, low: low, arc: arc, up: up, Ms: interp(ms, 1, 2), c: c, mv: m };
      if (++cn > 4000) { cache = {}; cn = 0; }
      return (cache[key] = r);
    }
    function pick(P, f) { f = Math.max(0, Math.min(1, f)) * (P.length - 1); var i = Math.min(P.length - 2, Math.floor(f)), g = f - i; return [P[i][0] + g * (P[i + 1][0] - P[i][0]), P[i][1] + g * (P[i + 1][1] - P[i][1])]; }
    var EV = 0.06;   // 전향점 질량의 6 % 안쪽이 거성 단계에 있다고 둔다
    // 질량 M 인 별의 자리. 떠난 별은 null
    function star(M, age, clump) {
      var I = iso(age), mt = I.K.m;
      if (M <= I.Ms) return [interp(M, 2, 0), interp(M, 2, 1)];
      if (M <= mt) { for (var j = 1; j < I.nm.length - 1; j++) if (I.nm[j] >= M) break; var g0 = I.nm[j - 1], g1 = I.nm[j]; var ps = pick(I.near, (j - 1 + (g1 > g0 ? Math.max(0, Math.min(1, (M - g0) / (g1 - g0))) : 1)) / (I.near.length - 1)); return [ps[0], Math.min(ps[1], interp(M, 2, 1))]; }   // 주계열 동안 제 영년 주계열의 밝기보다 어두워지지 않게
      var f = (M / mt - 1) / EV; if (f > 1) return null;
      var gi = I.up.slice(16);
      if (clump !== undefined && f > 0.72) return [I.K.p[6][0] + 0.03 * clump, I.K.p[6][1] + 0.12 * clump];
      var young = age < 6 ? Math.max(0, 1 - age / 6) : 0;                       // 젊으면 간극을 빨리 지난다
      var s = clump !== undefined ? f / 0.72 : f, gf = 1 - Math.pow(1 - s, 1.0 - 0.45 * young);
      return pick(gi, young && clump !== undefined ? 0.66 * young + (1 - 0.66 * young) * gf : Math.pow(s, 1.15));
    }
    function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
    function makeStars(seed) {
      var R = rng(seed), o = [];
      for (var i = 0; i < 1000; i++) { var u = R(), lo = Math.pow(0.45, -1.35), hi = Math.pow(12, -1.35); o.push({ M: Math.pow(lo - u * (lo - hi), -1 / 1.35), g: (R() + R() + R() - 1.5) * 0.02, e: (R() + R() + R() - 1.5) * 0.05, c: 2 * R() - 1 }); }
      return o;
    }
    var st = { age: 3, dm: 9, E: 0, n: 400, hid: null, show: false, track: false, tm: 1.5, seed: 11 };
    var stars = makeStars(st.seed);
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.66; }, label: '가상 성단의 색–등급도와 등연령선' }), ctx = cv.ctx;
    var rA = api.readout('맞춘 나이'), rM = api.readout('전향점 질량'), rC = api.readout('전향점 (B − V)₀'), rV = api.readout('전향점 M_V'), rO = api.readout('관측되는 전향점'), rD = api.readout('거리'), rH = api.readout('상태');
    function fa(a) { return a < 10 ? (+a.toPrecision(2)) + '억 년' : Math.round(a) + '억 년'; }
    function num(v, d) { return v.toFixed(d).replace('-', '−'); }
    var sA = api.slider({ id: 'mj-cluster-age-fit-a', label: '나이', min: Math.log10(0.3), max: Math.log10(130), step: 0.001, value: Math.log10(3), format: function (v) { return fa(Math.pow(10, v)); }, onInput: function (v) { st.age = Math.pow(10, v); draw(); } });
    var sD = api.slider({ id: 'mj-cluster-age-fit-d', label: '거리 지수 (m − M)₀', min: 7, max: 12, step: 0.05, value: 9, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.dm = v; draw(); } });
    var sE = api.slider({ id: 'mj-cluster-age-fit-e', label: '색초과 E(B − V)', min: 0, max: 0.6, step: 0.01, value: 0, format: function (v) { return v.toFixed(2) + ' (A_V ' + (3.1 * v).toFixed(2) + ')'; }, onInput: function (v) { st.E = v; draw(); } });
    api.slider({ id: 'mj-cluster-age-fit-n', label: '별의 수', min: 100, max: 1000, step: 50, value: 400, format: function (v) { return v + '개'; }, onInput: function (v) { st.n = v; draw(); } });
    var g = api.group();
    var bH = api.button('숨은 성단', function () {
      var r = rng((Math.random() * 1e9) | 0); st.hid = { age: Math.pow(10, 0.05 + r() * 1.95), dm: Math.round((7.6 + r() * 3.6) * 20) / 20, E: Math.round(r() * 40) / 100 }; st.show = false; stars = makeStars((r() * 1e9) | 0); bS.disabled = false; bF.disabled = false; draw();
    }, { primary: true, parent: g });
    var bS = api.button('답 보기', function () { st.show = true; draw(); }, { parent: g });
    var bF = api.button('내가 만드는 성단', function () { st.hid = null; st.show = false; bS.disabled = true; bF.disabled = true; draw(); }, { parent: g });
    bS.disabled = true; bF.disabled = true;
    var bT = api.button('자취 보기(질량 하나)', function () { st.track = !st.track; bT.textContent = st.track ? '등연령선 보기' : '자취 보기(질량 하나)'; sM.input.parentNode.style.display = st.track ? '' : 'none'; draw(); });
    var sM = api.slider({ id: 'mj-cluster-age-fit-m', label: '자취로 볼 별의 질량', min: 0.9, max: 6, step: 0.05, value: 1.5, format: function (v) { return v.toFixed(2) + ' M⊙'; }, onInput: function (v) { st.tm = v; draw(); } });
    sM.input.parentNode.style.display = 'none';

    function txt(T, s, x, y, o) { o = o || {}; ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody; ctx.textAlign = o.a || 'left'; if (o.h) { ctx.strokeStyle = T.figPanel; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); } ctx.fillStyle = o.c || T.figInk; ctx.fillText(s, x, y); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, x0 = 46, x1 = w - 10, y0 = 12, y1 = h - 42, BA = -0.4, BB = 2.2, MA = 3, MB = 20;
      var X = function (b) { return x0 + (b - BA) / (BB - BA) * (x1 - x0); }, Y = function (m) { return y0 + (m - MA) / (MB - MA) * (y1 - y0); };
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      [0, 0.5, 1, 1.5, 2].forEach(function (b) { ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(X(b), y0); ctx.lineTo(X(b), y1); ctx.strokeStyle = T.figLine; ctx.stroke(); ctx.globalAlpha = 1; txt(T, b.toFixed(1), X(b), y1 + 15, { a: 'center', z: 11, c: T.figMuted }); });
      [4, 8, 12, 16, 20].forEach(function (m) { ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(x0, Y(m)); ctx.lineTo(x1, Y(m)); ctx.strokeStyle = T.figLine; ctx.stroke(); ctx.globalAlpha = 1; txt(T, String(m), x0 - 6, Y(m) + 4, { a: 'right', z: 11, c: T.figMuted }); });
      txt(T, '관측한 B − V — 왼쪽이 푸르다', (x0 + x1) / 2, y1 + 33, { a: 'center' });
      ctx.save(); ctx.translate(12, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); txt(T, '겉보기 등급 m_V — 위가 밝다', 0, 0, { a: 'center' }); ctx.restore();
      var C = st.hid || st, dx = C.E, dy = C.dm + 3.1 * C.E, ex = st.E, ey = st.dm + 3.1 * st.E, gone = 0, i, p;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
      for (i = 0; i < st.n; i++) {
        var s = stars[i]; p = star(s.M, C.age, s.c); if (!p) { gone++; continue; }
        ctx.beginPath(); ctx.arc(X(p[0] + dx + s.g), Y(p[1] + dy + s.e), 2.3, 0, 7); ctx.fillStyle = T.figAmber; ctx.fill(); ctx.lineWidth = 0.7; ctx.strokeStyle = T.figInk; ctx.stroke();
      }
      function line(P, c, lw, d) { ctx.beginPath(); P.forEach(function (q, j) { ctx[j ? 'lineTo' : 'moveTo'](X(q[0] + ex), Y(q[1] + ey)); }); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash(d || []); ctx.stroke(); ctx.setLineDash([]); }
      line(ZC, T.figMuted, 1.3, [5, 4]);
      var I = iso(st.age), tx = X(I.c + ex), ty = Y(I.mv + ey);
      if (st.track) {
        var P = [], now = star(st.tm, st.age); for (i = 0; i <= 3000; i++) { p = star(st.tm, 0.3 * Math.pow(130 / 0.3, i / 3000)); if (!p) break; P.push(p); }
        line(P, T.figRed, 2.4); txt(T, '질량 ' + st.tm.toFixed(2) + ' M⊙ 별 하나가 지나는 자취', x1 - 8, y0 + 18, { a: 'right', b: 1, h: 1 });
        if (now) { ctx.beginPath(); ctx.rect(X(now[0] + ex) - 6, Y(now[1] + ey) - 6, 12, 12); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.5; ctx.stroke(); }
        txt(T, now ? '네모 — 나이 ' + fa(st.age) + '일 때의 자리' : '나이 ' + fa(st.age) + ' — 이 별은 이미 떠났다', x1 - 8, y0 + 35, { a: 'right', h: 1 });
      } else {
        line(I.low.concat(I.arc, I.up), T.figAccent, 2.4); ctx.beginPath(); ctx.arc(tx, ty, 6, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figAccent; ctx.lineWidth = 2.5; ctx.stroke();
        txt(T, '전향점', tx - 11, ty + 15, { a: 'right', b: 1, h: 1 }); txt(T, '실선 — 나이 ' + fa(st.age) + '의 등연령선', x1 - 8, y0 + 18, { a: 'right', b: 1, h: 1 }); txt(T, '점 — 가상 성단의 별', x1 - 8, y0 + 35, { a: 'right', h: 1 });
      }
      txt(T, '파선 — 영년 주계열', x0 + 8, y1 - 10, { z: 11, c: T.figMuted, h: 1 });
      ctx.restore();
      rA.set(fa(st.age)); rM.set(I.K.m.toFixed(1) + ' M⊙'); rC.set(num(I.c, 2)); rV.set(num(I.mv, 1)); rO.set('B − V ' + num(I.c + ex, 2) + ', m_V ' + num(I.mv + ey, 2)); rD.set((+Math.pow(10, st.dm / 5 + 1).toPrecision(2)) + ' pc');
      rH.set(!st.hid ? '만드는 성단 — 떠난 별 ' + gone + '개(그리지 않음)' : st.show ? '숨은 답: ' + fa(C.age) + ', 거리 지수 ' + C.dm.toFixed(2) + ', E(B − V) ' + C.E.toFixed(2) : '숨은 성단 — 선을 점에 맞추어 보자');
    }
    api.onResize(draw); draw();
  },
});
