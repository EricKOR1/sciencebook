/* 해양학 6 ③④⑥: 분조의 합 η = Σ a cos(ωt − κ), t 는 삭의 순간부터 잰 시간.
   ω(°/h): M2 28.9841, S2 30.0000, K1 15.0411, O1 13.9430. 형태 수 F = (K1 + O1)/(M2 + S2).
   위상자 그림은 한 분조(M2, K1)와 함께 도는 눈으로 본 것: 방향각 κ − (ω − ω기준)t. */
Sims.register('mj-tidal-constituents', {
  title: '네 분조를 더해 한 달의 조위 만들기',
  caption: '「보는 때」를 옮기며 반일주조의 두 화살표가 나란해지는 날과 맞서는 날을 찾고, 그날의 조위 곡선을 보자. S₂ 의 위상 지연을 바꾸면 사리가 삭·망에서 얼마나 늦는지(조석의 나이)가 달라진다. K₁ 과 O₁ 을 키우면 하루 두 번의 만조 높이가 달라지다가 하루 한 번으로 바뀐다. 하늘이 정하는 것은 네 각속도뿐이고, 진폭과 위상 지연은 바다가 정한다. ' +
    '단순화: 달과 태양의 거리와 적위의 변화가 만드는 다른 분조(N₂, P₁, K₂ 등)와 날씨의 몫은 넣지 않았다. 파선은 두 무리의 진폭을 더한 한계로, 일주조가 없으면 사리와 조금의 포락선이 된다. 사리와 조금의 조차는 반일주조만의 값이다. 가상의 항구이며 실제 예보에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-tidal-constituents', D = Math.PI / 180, W = { M: 28.9841, S: 30, K: 15.0411, O: 13.9430 }, NM = { M: 'M₂', S: 'S₂', K: 'K₁', O: 'O₁' };
    var st = { M: 1.2, S: 0.45, K: 0, O: 0, pM: 110, pS: 150, pK: 200, pO: 170, span: 30, day: 1.6 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.78; }, label: '네 분조를 더한 조위 곡선과 포락선, 반일주조와 일주조의 위상자 그림.' }), ctx = cv.ctx;
    var rF = api.readout('형태 수 F '), rT = api.readout('유형 '), rS = api.readout('반일주조의 사리 조차 '), rN = api.readout('반일주조의 조금 조차 '), rA = api.readout('조석의 나이 '), rI = api.readout('조차가 커지는 간격 '), rE = api.readout('보는 때의 해면 '), sl = {};
    ['M', 'S', 'K', 'O'].forEach(function (k) {
      sl[k] = api.slider({ id: ID + '-' + k, label: NM[k] + ' 진폭', min: 0, max: 1.5, step: 0.05, value: st[k], format: function (v) { return v.toFixed(2) + ' m'; }, onInput: function (v) { st[k] = v; draw(); } });
      sl['p' + k] = api.slider({ id: ID + '-p' + k, label: NM[k] + ' 위상 지연', min: 0, max: 360, step: 5, value: st['p' + k], format: function (v) { return v + '°'; }, onInput: function (v) { st['p' + k] = v; draw(); } });
    });
    sl.day = api.slider({ id: ID + '-day', label: '보는 때(삭에서)', min: 0, max: 30, step: 0.1, value: st.day, format: function (v) { return v.toFixed(1) + '일'; }, onInput: function (v) { st.day = v; draw(); } });
    var g = api.group(), b30 = api.button('30일', function () { span(30); }, { toggle: true, pressed: true, parent: g }), b3 = api.button('3일', function () { span(3); }, { toggle: true, parent: g });
    function span(n) { st.span = n; b30.setAttribute('aria-pressed', n === 30 ? 'true' : 'false'); b3.setAttribute('aria-pressed', n === 3 ? 'true' : 'false'); draw(); }
    function preset(o) { Object.keys(o).forEach(function (k) { st[k] = o[k]; }); Object.keys(o).forEach(function (k) { sl[k].set(o[k]); }); }
    api.button('예제 4 의 항구', function () { preset({ M: 1.2, pM: 110, S: 0.45, pS: 150, K: 0, O: 0, day: 1.6 }); }, { parent: g });
    api.button('일주조가 큰 바다', function () { preset({ M: 0.1, pM: 110, S: 0.05, pS: 150, K: 0.4, pK: 200, O: 0.35, pO: 170 }); }, { parent: g });
    function eta(t) { var s = 0; ['M', 'S', 'K', 'O'].forEach(function (k) { s += st[k] * Math.cos((W[k] * t - st['p' + k]) * D); }); return s; }
    function pair(a, b, t) { var d = ((W[a] - W[b]) * t - st['p' + a] + st['p' + b]) * D; return Math.sqrt(Math.max(0, st[a] * st[a] + st[b] * st[b] + 2 * st[a] * st[b] * Math.cos(d))); }
    function env(t) { return pair('M', 'S', t) + pair('K', 'O', t); }
    function wrap(x) { return ((x + 180) % 360 + 360) % 360 - 180; }
    function mi(v, d) { var s = v.toFixed(d); return +s === 0 ? (0).toFixed(d) : s.replace('-', '−'); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, i, d;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function tx(s, x, y, col, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(s, x, y); }
      function ln(p, col, lw, ds) { ctx.beginPath(); p.forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(ds || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function arrow(x, y, dx, dy, col, lw, ds) { var n = Math.hypot(dx, dy); if (n < 1.5) return; var a = Math.atan2(dy, dx), hs = Math.min(10, n * 0.7); ln([[x, y], [x + dx - hs * 0.8 * Math.cos(a), y + dy - hs * 0.8 * Math.sin(a)]], col, lw, ds); ctx.beginPath(); ctx.moveTo(x + dx, y + dy); ctx.lineTo(x + dx - hs * Math.cos(a - 0.42), y + dy - hs * Math.sin(a - 0.42)); ctx.lineTo(x + dx - hs * Math.cos(a + 0.42), y + dy - hs * Math.sin(a + 0.42)); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      var x0 = 44, x1 = w - 12, y0 = 48, y1 = Math.round(h * (small ? 0.5 : 0.56)), sum = st.M + st.S + st.K + st.O;
      var ym = Math.max(0.5, Math.ceil(sum * 1.08 * 2) / 2), d0 = st.span === 30 ? 0 : Math.min(27, Math.max(0, st.day - 1.5)), d1 = d0 + st.span;
      var X = function (v) { return x0 + (x1 - x0) * (v - d0) / (d1 - d0); }, Y = function (v) { return (y0 + y1) / 2 - v * (y1 - y0) / 2 / ym; };
      tx('해면 높이 (m, 평균 해면이 0)', 8, 12, T.figInk, 'left', true);
      var sy = ym > 2.5 ? 1 : ym > 1 ? 0.5 : 0.25;
      for (i = -Math.floor(ym / sy + 1e-6); i * sy <= ym + 1e-6; i++) { ln([[x0, Y(i * sy)], [x1, Y(i * sy)]], i ? T.figLine : T.figInk, i ? 0.5 : 1); tx(mi(i * sy, sy === 0.25 ? 2 : sy === 0.5 ? 1 : 0), x0 - 5, Y(i * sy), T.figInk, 'right', false, 11); }
      var sx = st.span === 30 ? 5 : 0.5;
      for (i = Math.ceil(d0 / sx - 1e-6); i * sx <= d1 + 1e-6; i++) { ln([[X(i * sx), y1], [X(i * sx), y1 + 4]], T.figInk, 1); tx(String(+(i * sx).toFixed(1)), X(i * sx), y1 + 13, T.figInk, 'center', false, 11); }
      tx('삭으로부터의 날짜 (일)', (x0 + x1) / 2, y1 + 28, T.figInk, 'center', false, 11);
      [[0, '삭'], [7.38, '상현'], [14.77, '망'], [22.15, '하현'], [29.53, '삭']].forEach(function (p) { if (p[0] < d0 - 1e-6 || p[0] > d1 + 1e-6) return; ln([[X(p[0]), y0], [X(p[0]), y1]], T.figAmber, 1, [2, 3]); tx(p[1], X(p[0]), y0 - 11, T.figInk, 'center', true); });
      var n = Math.round((d1 - d0) * 24 / (st.span === 30 ? 0.4 : 0.1)), cu = [], e1 = [], e2 = [];
      for (i = 0; i <= n; i++) { d = d0 + (d1 - d0) * i / n; cu.push([X(d), Y(eta(d * 24))]); if (i % 8 === 0 || i === n) { var v = env(d * 24); e1.push([X(d), Y(v)]); e2.push([X(d), Y(-v)]); } }
      ln(cu, T.figBlue, st.span === 30 ? 1 : 2); ln(e1, T.figRed, 1.8, [6, 4]); ln(e2, T.figRed, 1.8, [6, 4]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      var tn = st.day * 24, en = eta(tn); ln([[X(st.day), y0], [X(st.day), y1]], T.figInk, 1.6); ctx.beginPath(); ctx.arc(X(st.day), Y(en), 5, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.stroke();
      if (!small) tx('실선: 조위, 파선: 포락선, 굵은 세로선: 보는 때', x1, 12, T.figInk, 'right', false, 11);
      /* 위상자 */
      var py = y1 + 46, R = Math.min((w - 40) / 4 - 16, (h - py - 44) / 2), cy = py + 20 + R, mx = Math.max(st.M + st.S, st.K + st.O, 0.1);
      [['M', 'S', '반일주조의 위상자', 0.25], ['K', 'O', '일주조의 위상자', 0.75]].forEach(function (q) {
        var a = q[0], b = q[1], cx = w * q[3], sc = R * 0.94 / mx, fa = st['p' + a], fb = st['p' + b] - (W[b] - W[a]) * tn;
        tx(q[2], cx, py + 4, T.figInk, 'center', true); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.stroke();
        ln([[cx, cy], [cx + R, cy]], T.figLine, 1); tx('0°', cx + R + 4, cy, T.figInk, 'left', false, 11); ln([[cx, cy], [cx, cy - R]], T.figLine, 1);
        var ax = st[a] * sc * Math.cos(fa * D), ay = -st[a] * sc * Math.sin(fa * D), bx = st[b] * sc * Math.cos(fb * D), by = -st[b] * sc * Math.sin(fb * D);
        arrow(cx, cy, ax + bx, ay + by, T.figInk, 1.6, [5, 3]); arrow(cx, cy, ax, ay, T.figBlue, 3); arrow(cx + ax, cy + ay, bx, by, T.figGreen, 3);
        if (st[a] * sc > 12) tx(NM[a], cx + ax * 0.5 - ay / Math.hypot(ax, ay) * 13, cy + ay * 0.5 + ax / Math.hypot(ax, ay) * 13, T.figBlue, 'center', true);
        if (st[b] * sc > 12) tx(NM[b], cx + ax + bx * 0.5 - by / Math.hypot(bx, by) * 13, cy + ay + by * 0.5 + bx / Math.hypot(bx, by) * 13, T.figGreen, 'center', true);
        if (st[a] + st[b] === 0) tx('없음', cx, cy, T.figInk, 'center');
      });
      tx(small ? '파선 화살표: 두 화살표의 합' : '보는 때의 모습. 방향각은 위상 지연이고 M₂ 와 K₁ 을 멈춰 두고 본다. 파선 화살표는 합이다.', w / 2, h - 9, T.figInk, 'center', false, 11);
      /* 읽을 거리 */
      var den = st.M + st.S, num = st.K + st.O, F = den > 0 ? Math.round(num / den * 1e6) / 1e6 : Infinity;
      if (sum === 0) { rF.set('–'); rT.set('–'); } else { rF.set(den > 0 ? F.toFixed(2) : '한없이 큼'); rT.set(F < 0.25 ? '반일주조형' : F < 1.5 ? '혼합형(주로 반일주조)' : F <= 3 ? '혼합형(주로 일주조)' : '일주조형'); }
      rS.set((2 * den).toFixed(2) + ' m'); rN.set((2 * Math.abs(st.M - st.S)).toFixed(2) + ' m');
      var age = wrap(st.pS - st.pM) / (W.S - W.M); rA.set(st.M > 0 && st.S > 0 ? mi(age, 0) + '시간' : '정할 수 없음');
      var m2 = Math.min(st.M, st.S), m1 = Math.min(st.K, st.O); rI.set(m1 + m2 === 0 ? '늘 같다' : m2 >= m1 ? '14.8일(달의 모양)' : '13.7일(달의 적위)');
      rE.set(mi(en, 2) + ' m');
    }
    api.onResize(draw); draw();
  }
});
