/* 해양학 7 ⑦⑭: 한 줄 모형. D_a ∂s/∂t = −∂Q/∂y, Q = Q_m sin2(α − ∂s/∂y) (각은 라디안, ±45° 에서 자른다).
   s 는 바다 쪽이 양, +y 는 그림의 위쪽. 돌제는 y = 0 에서 Q = 0 인 벽. 칸 50 m, 양 끝(±12 km)은 처음 모양 그대로. */
Sims.register('mj-one-line-shoreline', {
  title: '한 줄 모형의 해안선 — 모래는 어디에 쌓이고 어디로 퍼지는가',
  caption: '재생을 누르고 돌제의 어느 쪽 해안선이 나아가는지 보자. 쇄파각의 부호를 바꾸면 어떻게 되는가? 처음 모양을 모래 더미로 바꾸고 길이를 두 배로 하면, 원래 구간에 남은 모래가 절반이 되기까지 몇 배의 시간이 걸리는지도 재어 보자. 어느 때나 모래 부피의 합은 처음과 같다. 표사량 화살표의 길이는 화면에서 가장 큰 값에 맞춘 비율이다. ' +
    '단순화: 본문의 보존식과 Q = Q_m sin2(α − ∂s/∂y) 를 그대로 수치로 푼 것이다. 돌제는 모래가 끝내 넘지 못하는 벽이고, 파의 회절·폭풍·단면의 변화는 넣지 않았다. 더미의 모서리에서는 파와 해안선의 각을 ±45° 로 잘랐다. 가상의 해안에서 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-one-line-shoreline', DY = 50, N = 480, TM = 20, NS = 400, YV = 4000;           // 칸 N 개, 경계 N+1 개
    var st = { a: 10, q: 4, D: 9, L: 2, t: 3, pad: false }, run = false, self = false, acc = 0, hist = [];
    var yc = function (i) { return (i + 0.5 - N / 2) * DY; };
    function flux(s, j) {                                                                        // 경계 j(칸 j−1 과 j 사이)의 표사량, m³/년
      var qm = st.q * 1e5, al = st.a * Math.PI / 180;
      if (!st.pad && j === N / 2) return 0;
      var g = j === 0 || j === N ? 0 : (s[j] - s[j - 1]) / DY, c = Math.max(-Math.PI / 4, Math.min(Math.PI / 4, al - g));
      return qm * Math.sin(2 * c);
    }
    function solve() {
      var s = new Float64Array(N), Q = new Float64Array(N + 1), i, k, n, cov, half = st.L * 500;
      if (st.pad) for (i = 0; i < N; i++) { cov = Math.max(0, Math.min(yc(i) + DY / 2, half) - Math.max(yc(i) - DY / 2, -half)) / DY; s[i] = 50 * cov; }
      var G = 2 * st.q * 1e5 / st.D, h = TM / NS, sub = Math.ceil(h / (0.4 * DY * DY / G)), dt = h / sub, r = dt / (DY * st.D);
      hist = [Float32Array.from(s)];
      for (k = 0; k < NS; k++) {
        for (n = 0; n < sub; n++) { for (i = 0; i <= N; i++) Q[i] = flux(s, i); for (i = 0; i < N; i++) s[i] -= r * (Q[i + 1] - Q[i]); }
        hist.push(Float32Array.from(s));
      }
    }
    function now() { var x = st.t / TM * NS, k = Math.min(NS - 1, Math.floor(x)), f = x - k, a = hist[k], b = hist[k + 1], o = new Float64Array(N); for (var i = 0; i < N; i++) o[i] = a[i] + f * (b[i] - a[i]); return o; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.74; }, label: '위에서 내려다본 가상의 해안. 왼쪽이 바다, 오른쪽이 육지, 위쪽이 +y 방향.' }), ctx = cv.ctx;
    var oU = api.readout('벽의 위쪽(+y) 바로 옆 '), oD = api.readout('벽의 아래쪽(−y) 바로 옆 '), oP = api.readout('나아간 곳에 쌓인 모래 '), oM = api.readout('물러난 곳에서 깎인 모래 '), oS = api.readout('모래 부피의 합(처음과의 차) '), oR = api.readout('원래 구간에 남은 모래 '), oQ = api.readout('곧은 해안의 표사량 Q ');
    function sl(k, lab, a, b, s, f) { return api.slider({ id: ID + '-' + k, label: lab, min: a, max: b, step: s, value: st[k], format: f, onInput: function (v) { st[k] = v; if (k === 't') { if (!self && run) toggle(); } else solve(); draw(); } }); }
    var sg = function (v, n) { var s = Math.abs(v).toFixed(n); return (+s === 0 ? '' : v < 0 ? '−' : '+') + s; };
    sl('a', '쇄파각 α', -30, 30, 0.1, function (v) { return sg(v, 1) + '°'; });
    sl('q', 'Q_m', 1, 10, 0.5, function (v) { return v.toFixed(1) + '×10⁵ m³/년'; });
    sl('D', '활동 높이 D_a', 4, 12, 0.5, function (v) { return v.toFixed(1) + ' m'; });
    var sL = sl('L', '모래 더미의 길이 L', 0.5, 4, 0.1, function (v) { return v.toFixed(1) + ' km'; });
    var sT = sl('t', '시간', 0, TM, 0.1, function (v) { return v.toFixed(1) + '년'; });
    var g = api.group(), bP = api.button('재생', function () { if (!run && st.t >= TM) { self = true; sT.set(0); self = false; } toggle(); }, { primary: true, parent: g });
    api.button('처음으로', function () { if (run) toggle(); sT.set(0); }, { parent: g });
    var bK = api.button('처음 모양: 돌제', function () { st.pad = !st.pad; kind(); solve(); draw(); }, { parent: g });
    function kind() { bK.textContent = '처음 모양: ' + (st.pad ? '모래 더미' : '돌제'); sL.input.disabled = !st.pad; }
    function toggle() { run = !run; bP.textContent = run ? '멈춤' : '재생'; if (run) { acc = st.t; loop.play(); } else loop.pause(); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, s = now(), s0 = hist[0], i, al = st.a * Math.PI / 180, C = N / 2;
      var mx = 0, inn = 0, in0 = 0, pos = 0, neg = 0, sum = 0;
      for (i = 0; i < N; i++) { var d = s[i] - s0[i], f = Math.max(0, Math.min(yc(i) + DY / 2, st.L * 500) - Math.max(yc(i) - DY / 2, -st.L * 500)) / DY; mx = Math.max(mx, Math.abs(s[i])); inn += s[i] * f; in0 += s0[i] * f; sum += d; if (d > 0) pos += d; else neg += d; }
      /* 벽에 닿은 값: 벽에서 ∂s/∂y = α 이므로 칸 가운데에서 반 칸 늘린다 */
      var up = s[C] - al * DY / 2, dn = s[C - 1] + al * DY / 2; if (st.t < 0.05) { up = s[C]; dn = s[C - 1]; }
      if (!st.pad) mx = Math.max(mx, Math.abs(up));
      var R = [60, 120, 200, 400, 800, 1500, 3000].filter(function (v) { return v >= mx * 1.12; })[0] || 3000;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(t, x, y, al, b, sz, col) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(t, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(t, x, y); }
      function ln(p, col, lw, d) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function arr(x, y, X, Y, col, lw, k) { var a = Math.atan2(Y - y, X - x); ln([[x, y], [X - k * 0.7 * Math.cos(a), Y - k * 0.7 * Math.sin(a)]], col, lw); ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X - k * Math.cos(a - 0.45), Y - k * Math.sin(a - 0.45)); ctx.lineTo(X - k * Math.cos(a + 0.45), Y - k * Math.sin(a + 0.45)); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      var x0 = small ? 36 : 54, x1 = w - 12, y0 = 48, y1 = h - 44, xm = x0 + (x1 - x0) * (small ? 0.62 : 0.6), pw = Math.min(x1 - xm, xm - x0) - 6;
      var X = function (v) { return xm - v / R * pw; }, Y = function (y) { return (y0 + y1) / 2 - y / YV * (y1 - y0) / 2; };            // 바다 쪽(s > 0)이 왼쪽, +y 가 위
      tx('← 바다', x0, 14, 'left', true, 13); tx('육지 →', x1, 14, 'right', true, 13); tx(st.t.toFixed(1) + '년 뒤', (x0 + x1) / 2, 14, 'center', true, 13);
      tx('해안선이 바다 쪽으로 나온 거리 s', (x0 + x1) / 2, 34, 'center', false, 11);
      ctx.fillStyle = T.figSoftBlue; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      var P = [], P0 = [];
      for (i = 0; i < N; i++) { if (Math.abs(yc(i)) > YV + DY) continue; if (!st.pad && i === C) { P.push([X(dn), Y(0)]); P.push([X(up), Y(0)]); } P.push([X(s[i]), Y(yc(i))]); }
      if (st.pad) { var hf = st.L * 500; P0 = [[X(0), Y(-YV)], [X(0), Y(-hf)], [X(50), Y(-hf)], [X(50), Y(hf)], [X(0), Y(hf)], [X(0), Y(YV)]]; if (st.t === 0) P = P0; } else P0 = [[X(0), y1], [X(0), y0]];
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
      ctx.beginPath(); ctx.moveTo(x1, y1); P.forEach(function (q) { ctx.lineTo(q[0], q[1]); }); ctx.lineTo(x1, y0); ctx.closePath(); ctx.fillStyle = T.figSoftAmber; ctx.fill();
      for (i = -2; i <= 2; i++) if (i) ln([[X(i * R / 2), y0], [X(i * R / 2), y1]], T.figLine, 0.5, [2, 3]);
      ln(P0, T.figInk, 1.6, [6, 4]); ln(P, T.figBlue, 3); ctx.restore();
      if (!st.pad) { ctx.fillStyle = T.figInk; ctx.fillRect(X(R * 0.99), Y(0) - 3, X(-R * 0.99) - X(R * 0.99), 6); tx('돌제', X(-R * 0.97), Y(0) - 13, 'right', true, 12); }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      for (i = -4; i <= 4; i += small ? 2 : 1) { ln([[x0 - 4, Y(i * 1e3)], [x0, Y(i * 1e3)]], T.figInk, 1); tx(i ? sg(i, 0) : '0', x0 - 6, Y(i * 1e3), 'right', false, 11); }
      for (i = -2; i <= 2; i += small ? 2 : 1) tx(i ? sg(i * R / 2, 0) + ' m' : '0', i === -2 ? Math.min(x1 + 8, X(-R) + 20) : X(i * R / 2), y1 + 12, i === -2 ? 'right' : 'center', false, 11);
      tx('세로: 해안을 따른 거리 y (km) · 가로 방향은 크게 과장', (x0 + x1) / 2, y1 + 30, 'center', false, 11);
      /* 표사량 화살표: 길이는 이 화면에서 가장 큰 |Q| 에 대한 비, 위쪽이 +y */
      var qx = small ? x0 + 66 : x0 + 120, qm = 1, U = (y1 - y0) / 8 * 0.92 * 0.85, JJ = function (i) { return Math.round(i * 460 / DY) + C; };
      for (i = -7; i <= 7; i += 2) qm = Math.max(qm, Math.abs(flux(s, JJ(i))));
      for (i = -7; i <= 7; i += 2) {
        var q = flux(s, JJ(i)), Lq = U * q / qm, yy = Y(i * 460);
        if (Math.abs(Lq) < 3) { ctx.beginPath(); ctx.arc(qx, yy, 3, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); } else arr(qx, yy + Lq / 2, qx, yy - Lq / 2, T.figRed, 3, Math.min(10, Math.abs(Lq) * 0.7));
      }
      tx('표사량 Q', qx, y0 + 9, 'center', true, 11, T.figRed);
      /* 파: 오른쪽(육지)으로, α > 0 이면 위쪽 성분. 각은 실제 크기 */
      var wx = x0 + 8, wl = small ? 44 : 78, wy = Y(0) - 30 + (st.a > 0 ? 1 : -1) * wl * Math.abs(Math.sin(al)) / 2, ca = Math.cos(al), sa = -Math.sin(al);
      arr(wx, wy, wx + wl * ca, wy + wl * sa, T.figInk, 2.2, 10);
      [0.3, 0.5, 0.7].forEach(function (k) { var px = wx + wl * k * ca, py = wy + wl * k * sa; ln([[px + 10 * sa, py - 10 * ca], [px - 10 * sa, py + 10 * ca]], T.figMuted, 1.4); });
      tx('파', wx + 2, Y(0) + 16, 'left', true, 12);
      var V = function (v) { return sg(v * DY * st.D / 1e4, 1) + '만 m³'; }, M = function (v) { return Math.abs(v) < 0.5 ? '0 m' : sg(v, 0) + ' m (' + (v > 0 ? '나아감' : '물러남') + ')'; };
      oU.set(st.pad ? '— (돌제 없음)' : M(up)); oD.set(st.pad ? '— (돌제 없음)' : M(dn)); oP.set(V(pos)); oM.set(V(neg)); oS.set(V(sum)); oQ.set(sg(st.q * 10 * Math.sin(2 * al), 1) + '만 m³/년' + (Math.abs(al) < 1e-6 ? '' : al > 0 ? ' (위쪽)' : ' (아래쪽)')); oR.set(st.pad ? (inn / in0 * 100).toFixed(0) + ' %' : '— (더미 없음)');
    }
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; acc = Math.min(TM, acc + Math.min(dt, 0.1) * 2); self = true; sT.set(acc); self = false; if (acc >= TM) toggle(); });
    loop.pause(); kind(); solve(); api.onResize(draw); draw();
  }
});
