/* 퇴적·층서학 1 저탁류가 지나간 자리(⑬): U = √(R c_v g h S/C_f) 로 느려지는 흐름과 한 지점에 자라는 바우마 연속층 */
Sims.register('mj-turbidite-record', {
  title: '저탁류가 지나간 자리 — 한 지점에 쌓이는 바우마 연속층',
  caption: '관측 지점과 처음 농도를 정하고 흐름을 보내 보자. 앞머리가 닿는 순간부터 그 자리의 유속이 줄어들며 주상도가 아래에서 위로 자란다. 지점을 멀리 옮기면 도착할 때 이미 느려져 있어 아래 구간(T_a, T_b)이 빠지고 T_c나 T_d부터 시작한다. ' +
    '단순화: 앞머리가 닿을 때의 속력은 본문의 식에 C_f = 0.005를 넣어 셈했고, 농도·두께·경사는 예제 11의 (가)를 0 km, (나)를 60 km로 놓고 그 사이를 이었다. 그 뒤 유속이 줄어드는 꼴, 구간을 가르는 유속, 층의 두께와 구름의 크기는 모식이다. 다음 흐름이 위를 깎는 일은 넣지 않았다.',
  init: function (api) {
    var ID = 'mj-turbidite-record', st = { c: 0.02, x: 20, p: 0.72 };
    var XM = 86, ARR = 0.30;         // 화면의 끝(km), 진행 p 에서 앞머리가 지점에 닿는 때
    /* 구간 경계(모식, m/s). 위 = 아래 구간 */
    var Z = [{ n: 'T_a', lo: 1.7, hi: 5.7, th: 0.36, d: '덩어리 모래, 점이 층리' }, { n: 'T_b', lo: 1.1, hi: 1.7, th: 0.20, d: '모래의 평행 엽층' }, { n: 'T_c', lo: 0.4, hi: 1.1, th: 0.18, d: '연흔 사층리' }, { n: 'T_d', lo: 0.15, hi: 0.4, th: 0.12, d: '실트의 평행 엽층' }, { n: 'T_e', lo: 0, hi: 0.15, th: 0.14, d: '이암' }];
    function cx(x) { return st.c * Math.pow(4, -x / 60); }
    function hx(x) { return 50 * Math.pow(2.5, -x / 60); }
    function Sx(x) { var u = Math.max(0, Math.min(1, (x - 10) / 50)); return 0.003 + 0.007 * (1 - u * u * (3 - 2 * u)); }
    function Up(x) { return Math.sqrt(1.65 * cx(x) * 9.8 * hx(x) * Sx(x) / 0.005); }
    function Uat(s) { return s < 0 ? 0 : Up(st.x) * Math.pow(1 - Math.min(1, s), 1.5); }        // s: 닿은 뒤의 진행 0~1
    function sOf(U) { return 1 - Math.pow(Math.max(0, Math.min(1, U / Up(st.x))), 2 / 3); }
    /* 지금까지 쌓인 구간들 */
    function record(s) {
      var out = [], u0 = Up(st.x), k = Math.min(1.25, Math.max(0.55, Math.sqrt(cx(st.x) * hx(st.x) / (cx(20) * hx(20) / st.c * 0.02))));
      Z.forEach(function (z, i) {
        var a = i ? Math.min(u0, z.hi) : u0; if (u0 <= z.lo) return;
        var s0 = sOf(a), s1 = z.lo ? sOf(z.lo) : 1, f = Math.max(0, Math.min(1, (s - s0) / (s1 - s0))); if (f <= 0) return;
        var full = z.th * (z.lo ? Math.min(1, Math.log(a / z.lo) / Math.log(z.hi / z.lo)) : 1);
        out.push({ i: i, z: z, f: f, h: full * f * k, U0: a, U1: a + (z.lo - a) * f });
      });
      return out;
    }
    function cur(U) { for (var i = 0; i < 5; i++) if (U >= Z[i].lo) return i; return 4; }
    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.75 : 0.74; },
      label: '위는 비탈과 평지를 왼쪽에서 오른쪽으로 흐르는 저탁류의 단면, 아래 왼쪽은 관측 지점에 자라는 주상도, 아래 오른쪽은 그 지점의 유속이 시간에 따라 줄어드는 곡선.'
    });
    var ctx = cv.ctx;
    var r1 = api.readout('앞머리가 닿을 때 유속 '), r2 = api.readout('지금 유속 '), r3 = api.readout('지금 쌓이는 구간 '), r4 = api.readout('이 지점의 층 ');
    var sC = api.slider({ id: ID + '-c', label: '처음 농도 c_v', min: 0.002, max: 0.05, step: 0.001, value: 0.02, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.c = v; draw(); } });
    var sX = api.slider({ id: ID + '-x', label: '관측 지점까지의 거리', min: 2, max: 80, step: 1, value: 20, format: function (v) { return v + ' km' + (v < 25 ? ' (가까움)' : v > 50 ? ' (멂)' : ''); }, onInput: function (v) { st.x = v; draw(); } });
    var sP = api.slider({ id: ID + '-p', label: '흐름의 진행', min: 0, max: 1, step: 0.005, value: st.p, format: function (v) { return Math.round(v * 100) + ' %'; }, onInput: function (v) { st.p = v; draw(); } });
    var run = false;
    var bP = api.button('재생', function () { if (run) stop(); else { if (st.p >= 1) sP.set(0); run = true; loop.play(); lab(); } }, { primary: true });
    api.button('처음부터', function () { sP.set(0); });
    function lab() { bP.textContent = run ? '멈춤' : '재생'; }
    function stop() { run = false; loop.pause(); lab(); }

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, s = (st.p - ARR) / (1 - ARR), U = Uat(s), u0 = Up(st.x);
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      function tx(q, x, y, c, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(q, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(q, x, y); }
      function ln(a, c, lw, dash) { ctx.beginPath(); a.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(dash || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function shape(a, c, sc) { ctx.beginPath(); a.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); if (c) { ctx.fillStyle = c; ctx.fill(); } if (sc) { ctx.strokeStyle = sc; ctx.lineWidth = 1.4; ctx.stroke(); } }
      /* ── 위: 비탈 단면 ── */
      var L = 12, W = w - 24, T = 28, HH = small ? h * 0.25 : h * 0.34, X = function (x) { return L + W * x / XM; };
      var dep = [0], j, n = 160; for (j = 1; j <= n; j++) dep.push(dep[j - 1] + Sx((j - 0.5) * XM / n) * XM / n);
      var tot = dep[n], bedY = function (x) { var u = Math.max(0, Math.min(n, x / XM * n)), a = Math.min(n - 1, Math.floor(u)); return T + HH * 0.32 + HH * 0.58 * (dep[a] + (dep[a + 1] - dep[a]) * (u - a)) / tot; };
      ctx.fillStyle = t.figSoftBlue; ctx.fillRect(L, T, W, HH);
      /* 구름: 앞머리 xf, 몸통과 꼬리가 뒤를 따른다 */
      var xf = st.p < ARR ? st.x * st.p / ARR : st.x + 46 * s, len = 46, pts = [], e, hd;
      for (j = 0; j <= 80; j++) {
        e = j / 80; var x = xf - len * (1 - e); if (x < 0) continue;
        hd = (e > 0.82 ? Math.sqrt(Math.max(0, 1 - Math.pow((e - 0.90) / 0.10, 2))) * 0.42 + 0.58 * (e < 0.90 ? 1 : Math.sqrt(Math.max(0, 1 - Math.pow((e - 0.90) / 0.10, 2)))) : 0.10 + 0.55 * Math.pow(e / 0.82, 0.9));
        if (x <= XM) pts.push([x, hd * HH * 0.27 * Math.sqrt(hx(Math.min(x, XM)) / 50) * (0.75 + 0.25 * Math.min(1, st.c / 0.02))]);
      }
      var ground = []; for (j = 0; j <= n; j++) ground.push([X(j * XM / n), bedY(j * XM / n)]);
      if (pts.length > 1) {
        shape(pts.map(function (p) { return [X(p[0]), bedY(p[0]) - p[1]]; }).concat(pts.slice().reverse().map(function (p) { return [X(p[0]), bedY(p[0])]; })), t.figSoftAmber, t.figAmber);
        pts.forEach(function (p, i) { if (i % 3 === 0 && p[1] > 5) for (var q = 0; q < 3; q++) { var f = ((i * 0.37 + q * 0.31 + st.p * 3) % 1); ctx.beginPath(); ctx.arc(X(p[0]), bedY(p[0]) - 2 - f * (p[1] - 5), f < 0.3 ? 2 : 1.2, 0, 7); ctx.fillStyle = t.figInk; ctx.fill(); } });
      }
      shape(ground.concat([[L + W, T + HH], [L, T + HH]]), t.figPanel, null); ln(ground, t.figInk, 2); ctx.strokeStyle = t.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, T, W, HH);
      tx('흐름이 가는 쪽 →', L + W - 8, T + 14, t.figRed, 'right', true); tx('비탈', X(9), T + HH - 12, t.figInk, 'center'); tx('평지로 누그러진다', X(60), T + HH - 10, t.figInk, 'center');
      var sx = X(st.x), sy = bedY(st.x); ln([[sx, T + 22], [sx, sy]], t.figViolet, 2, [5, 4]); ctx.beginPath(); ctx.arc(sx, sy, 5, 0, 7); ctx.fillStyle = t.figViolet; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.stroke();
      tx('관측 지점', Math.max(L + 32, Math.min(L + W - 32, sx)), 13, t.figViolet, 'center', true);
      /* ── 아래 왼쪽: 주상도 ── */
      var y1 = T + HH + 30, by = (small ? y1 + h * 0.31 : h - 30), ch = by - y1 - 6, x0 = small ? 46 : 60, full = small ? 96 : 120;
      tx('관측 지점의 주상도', L, y1 - 8, t.figInk, 'left', true, 13);
      var rec = record(s), y = by, wid = function (u) { return full * Math.max(0.2, Math.min(1, 0.36 + 0.40 * Math.log(Math.max(u, 0.02) / 0.4) / Math.log(5.7 / 0.4) * 1.6)); };
      ln([[x0 - 6, by], [x0 + full + 8, by]], t.figInk, 1.4); tx('진흙', x0 + full * 0.2, by + 13, t.figInk, 'center', false, 11); tx('굵은 모래', x0 + full * 0.95, by + 13, t.figInk, 'center', false, 11);
      rec.forEach(function (r) {
        var H = r.h * ch / 1.25, yt = y - H, wa = wid(r.U0), wb = wid(r.U1), i = r.i, a = [[x0, y], [x0 + wa, y], [x0 + wb, yt], [x0, yt]], q, m;
        shape(a, i === 4 ? t.figSoftViolet : i === 3 ? t.figSoftTeal : t.figSoftAmber, null);
        ctx.save(); ctx.beginPath(); a.forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.clip();
        ctx.fillStyle = t.figInk; ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.1;
        if (i === 0) for (q = 5; q < H; q += 9) { var rr = Math.max(1.1, 4 * (1 - q / (Z[0].th * ch / 1.25 * 1.35))); for (m = 5 + (q % 2) * 3; m < wa; m += 10) { ctx.beginPath(); ctx.arc(x0 + m, y - q, rr, 0, 7); ctx.fill(); } }
        if (i === 1) for (q = 7; q < H; q += 7) ln([[x0, y - q], [x0 + wa, y - q]], t.figInk, 1.2);
        if (i === 2) { var hs = 15; for (q = 0; q < H; q += hs) { ln([[x0, y - q], [x0 + wa, y - q]], t.figInk, 1.1); for (m = -hs; m < wa + hs; m += 11) { ctx.beginPath(); ctx.moveTo(x0 + m, y - q - hs); ctx.bezierCurveTo(x0 + m + 5, y - q - 6, x0 + m + 10, y - q - 1, x0 + m + 20, y - q); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1; ctx.stroke(); } } }
        if (i === 3) for (q = 6; q < H; q += 6) ln([[x0, y - q], [x0 + wa, y - q]], t.figMuted, 1, [7, 4]);
        if (i === 4) for (q = 6; q < H; q += 7) ln([[x0 + (q % 2 ? 0 : 5), y - q], [x0 + wa, y - q]], t.figInk, 1, [6, 6]);
        ctx.restore(); shape(a, null, t.figInk);
        if (H > 9) { tx(r.z.n, x0 - 6, y - H / 2, t.figInk, 'right', true, 13); if (H > 11) tx(r.z.d, x0 + wa + 8, y - H / 2, t.figInk, 'left', false, 12); }
        y = yt;
      });
      if (!rec.length) tx('앞머리가 아직 닿지 않았다', x0 + 4, by - 16, t.figMuted);
      else if (s < 1) tx('▲ 자라는 중', x0 + 4, y - 11, t.figViolet, 'left', true, 11);
      /* ── 아래 오른쪽: 유속–시간 ── */
      var gx = small ? 52 : w * 0.56, gw = w - gx - 14, gt = small ? by + 56 : y1 + 8, gb = h - 30, gh = gb - gt, UM = Math.max(6, 0), lg = function (v) { return Math.log(v) / Math.LN10; }, ylo = lg(0.05), yhi = lg(10);
      var Y = function (u) { return gt + gh * (yhi - Math.max(ylo, Math.min(yhi, lg(Math.max(u, 1e-6))))) / (yhi - ylo); };
      tx('그 자리의 유속 (m/s, 로그 눈금)', gx - 30, gt - 16, t.figInk, 'left', true, 13);
      ctx.fillStyle = t.figPanel; ctx.fillRect(gx, gt, gw, gh);
      [t.figSoftAmber, t.figPanel, t.figSoftAmber, t.figSoftTeal, t.figSoftViolet].forEach(function (c, i) { var a = i ? Y(Z[i - 1].lo) : gt, b = Z[i].lo ? Y(Z[i].lo) : gb; ctx.fillStyle = c; ctx.fillRect(gx, a, gw, b - a); if (Z[i].lo) ln([[gx, b], [gx + gw, b]], t.figLine, 1); tx(Z[i].n, gx + gw - 6, (a + b) / 2, t.figInk, 'right', true, 12); });
      [0.1, 1, 10].forEach(function (v) { tx(String(v), gx - 6, Y(v), t.figInk, 'right', false, 12); ln([[gx - 4, Y(v)], [gx, Y(v)]], t.figInk, 1); });
      var C = [], D = []; for (j = 0; j <= 200; j++) { e = j / 200; var P = [gx + gw * 0.9 * (ARR + (1 - ARR) * e), Y(Uat(e))]; D.push(P); if (e <= s) C.push(P); }
      var xa = D[0][0]; ln([[xa, gb]].concat(D), t.figMuted, 1.2, [4, 4]); if (s >= 0) { ln([[xa, gb]].concat(C), t.figRed, 3); var pn = C[C.length - 1]; ctx.beginPath(); ctx.arc(pn[0], pn[1], 5, 0, 7); ctx.fillStyle = t.figRed; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; ctx.stroke(); }
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; ctx.strokeRect(gx, gt, gw, gh);
      tx('앞머리가 닿은 때', xa - 5, gb - 10, t.figInk, 'right', false, 11); tx('시간 → (구간의 경계는 모식)', gx + gw / 2, gb + 15, t.figInk, 'center', false, 12);
      /* 글 */
      r1.set(u0.toFixed(2) + ' m/s'); r2.set(s < 0 ? '아직 닿지 않음' : U.toFixed(2) + ' m/s'); r3.set(s < 0 ? '–' : s >= 1 ? '끝남 (T_e까지)' : Z[cur(U)].n);
      var f = cur(u0); r4.set(Z[f].n + '부터 T_e까지' + (f ? ' (빠진 구간 ' + Z.slice(0, f).map(function (z) { return z.n; }).join(', ') + ')' : ' (다섯 구간 모두)'));
    }
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; var p = Math.min(1, st.p + dt / 9); sP.set(p); if (p >= 1) stop(); });
    loop.pause(); lab(); api.onResize(draw); api.onTheme(draw); draw();
  }
});
