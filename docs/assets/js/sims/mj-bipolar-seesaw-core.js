/* 해양학 9 ⑭: 남북 시소 — 북쪽의 계단, 남쪽의 느린 대답, 뒤섞인 코어 */
Sims.register('mj-bipolar-seesaw-core', {
  title: '남북 시소와 느린 바다 — 계단이 세모가 되고, 벌레가 그것을 문지른다',
  caption: '추운 기간과 따뜻한 기간, 남쪽의 대답 시간을 바꾸며 남쪽의 봉우리가 언제 오는지 보자. 대답이 아무리 느려도 봉우리의 때는 그대로이고 높이만 달라진다. 맨 아래 칸은 바닥의 8 cm 가 고르게 섞일 때 그 층의 값이 시간에 따라 바뀌는 모습이다. 퇴적이 느릴수록 봉우리가 낮아지고 늦게 온다. 가로축은 시간이지 코어의 깊이가 아니다. 굳은 코어에서는 섞임이 신호를 실제보다 아래(늙은 쪽)에도 집어넣는다. ' +
    '남쪽은 dT/dt = (평형 − T)/대답 시간, 섞이는 층은 대답 시간이 8 cm ÷ 퇴적 속도인 같은 꼴의 식이며, 0 ℃ 에서 시작한다. 단순한 식이라 남북이 같은 순간에 꺾인다(실제 남극 코어의 꺾임은 평균 약 200년 늦다). 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-bipolar-seesaw-core', LEAD = 500, MIX = 8;
    var st = { c: 1500, w: 1500, tau: 1000, e: 3, s: 5, cur: null }, E = [], tot = 0, ready = false, G = null;
    function build() { E = [[0, 0]]; var t = LEAD; for (var i = 0; i < 2; i++) { E.push([t, st.e]); t += st.c; E.push([t, 0]); t += st.w; } tot = t; }
    /* 구간마다 정확한 해: S' = (e − S)/τ, C' = (S − C)/m */
    function at(t) {
      var S = 0, C = 0, m = MIX / st.s * 1000, T = st.tau;
      for (var i = 0; i < E.length; i++) {
        var a = E[i][0], b = i + 1 < E.length ? E[i + 1][0] : Infinity; if (t <= a && i) break;
        var u = Math.min(t, b) - a, e = E[i][1], A = S - e, x = Math.exp(-u / T), y = Math.exp(-u / m);
        C = Math.abs(T - m) < 1e-6 * T ? e + (C - e + A * u / T) * x : e + A * T / (T - m) * (x - y) + (C - e) * y;
        S = e + A * x;
      }
      return [S, C];
    }
    function north(t) { for (var i = E.length - 1; i >= 0; i--) if (t >= E[i][0]) return E[i]; return E[0]; }
    function corePeak() { var a = LEAD, b = LEAD + st.c + st.w, i, k = a, v = -1, q; for (i = 0; i <= 3000; i++) { q = at(a + (b - a) * i / 3000)[1]; if (q > v) { v = q; k = a + (b - a) * i / 3000; } } return [k, v]; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.78; }, label: '위에서부터 북쪽의 기온(계단), 남쪽 바다의 기온, 섞이는 층 속의 남쪽 신호. 오른쪽이 젊은 쪽이다.' }), ctx = cv.ctx;
    var rP = api.readout('남쪽의 첫 봉우리 '), rW = api.readout('봉우리의 때 '), rE = api.readout('따뜻한 기간이 끝날 때 남쪽 '), rC = api.readout('섞이는 층의 첫 봉우리 '), rX = api.readout('막대 자리 ');
    var yr = function (v) { return v + '년'; };
    function up() { if (!ready) return; build(); if (st.cur !== null && st.cur > tot) st.cur = null; draw(); }
    api.slider({ id: ID + '-cold', label: '추운 기간의 길이', min: 200, max: 3000, step: 100, value: st.c, format: yr, onInput: function (v) { st.c = v; up(); } });
    api.slider({ id: ID + '-warm', label: '따뜻한 기간의 길이', min: 200, max: 3000, step: 100, value: st.w, format: yr, onInput: function (v) { st.w = v; up(); } });
    api.slider({ id: ID + '-tau', label: '남쪽의 대답 시간', min: 200, max: 3000, step: 100, value: st.tau, format: yr, onInput: function (v) { st.tau = v; up(); } });
    api.slider({ id: ID + '-eq', label: '북쪽이 추울 때 남쪽의 평형', min: 0, max: 5, step: 0.5, value: st.e, format: function (v) { return (v ? '+' : '') + v.toFixed(1) + ' ℃'; }, onInput: function (v) { st.e = v; up(); } });
    api.slider({ id: ID + '-sed', label: '퇴적 속도', min: 2, max: 20, step: 1, value: st.s, format: function (v) { return v + ' cm/천 년'; }, onInput: function (v) { st.s = v; up(); } });
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, L = 46, R = w - 14, i, t;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function tx(s, x, y, al, b, col) { ctx.font = (b ? '600 12px ' : '11px ') + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, c, lw, d) { ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
      var H = h - 44 - 3 * 24, B1 = [24, 24 + H * 0.2], B2 = [B1[1] + 28, B1[1] + 28 + H * 0.4], B3 = [B2[1] + 28, h - 42], X = function (q) { return L + q / tot * (R - L); }; G = { L: L, R: R };
      [B1, B2, B3].forEach(function (b) {
        ctx.fillStyle = T.figPanel; ctx.fillRect(L, b[0], R - L, b[1] - b[0]); ctx.fillStyle = T.figSoftBlue;
        for (i = 0; i < 2; i++) { var s0 = LEAD + i * (st.c + st.w); ctx.fillRect(X(s0), b[0], X(s0 + st.c) - X(s0), b[1] - b[0]); }
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, b[0], R - L, b[1] - b[0]);
      });
      // 북쪽
      var yw = B1[0] + 9, yc = B1[1] - 9; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(L, yw);
      for (i = 0; i < 2; i++) { var a = X(LEAD + i * (st.c + st.w)), b = X(LEAD + i * (st.c + st.w) + st.c); ctx.lineTo(a, yw); ctx.lineTo(a, yc); ctx.lineTo(b, yc); ctx.lineTo(b, yw); } ctx.lineTo(R, yw); ctx.stroke();
      tx('북쪽의 기온', L, B1[0] - 12, 'left', true); tx('따뜻함', L - 4, yw, 'right'); tx('추움', L - 4, yc, 'right');
      // 남쪽과 코어
      var top = Math.max(1, st.e) * 1.12;
      function panel(B, j, name, c, d) {
        var Y = function (v) { return B[1] - v / top * (B[1] - B[0]); }; tx(name, L, B[0] - 12, 'left', true);
        for (i = 0; i <= top; i++) { ln(L, Y(i), R, Y(i), T.figLine, 0.5); tx(String(i), L - 6, Y(i), 'right', false, T.figMuted); }
        ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.beginPath(); for (i = 0; i <= 600; i++) { t = tot * i / 600; var y = Y(at(t)[j]); if (i) ctx.lineTo(X(t), y); else ctx.moveTo(X(t), y); } ctx.stroke(); ctx.setLineDash([]); return Y;
      }
      var Y2 = panel(B2, 0, '남쪽 바다의 기온 (℃, 처음과의 차)', T.figRed);
      for (i = 0; i <= 200; i += 1) { if (i % 2) continue; var t1 = tot * i / 200, t2 = tot * (i + 1) / 200; ln(X(t1), Y2(north(t1)[1]), X(t2), Y2(north(t1)[1]), T.figMuted, 1.2); }
      tx('점선: 그때의 평형', R - 4, B2[0] + 10, 'right', false, T.figMuted);
      var Y3 = panel(B3, 1, '섞이는 층 8 cm 속의 남쪽 신호 (℃)', T.figTeal);
      function dot(x, y) { ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 6.2832); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.8; ctx.stroke(); }
      for (i = 0; i < 2; i++) { t = LEAD + st.c + i * (st.c + st.w); ln(X(t), B1[0], X(t), B3[1], T.figInk, 1.3, [4, 4]); dot(X(t), Y2(at(t)[0])); }
      var cp = corePeak(), none = cp[0] >= LEAD + st.c + st.w - 1; if (st.e && !none) dot(X(cp[0]), Y3(cp[1]));
      if (st.cur !== null) ln(X(st.cur), B1[0], X(st.cur), B3[1], T.figViolet, 2);
      var step = tot > 8000 ? 2000 : tot > 3000 ? 1000 : 500; for (t = 0; t <= tot; t += step) { ln(X(t), B3[1], X(t), B3[1] + 4, T.figLine, 1); tx(String(t / 1000), X(t), B3[1] + 13, 'center', false, T.figMuted); }
      tx(w < 560 ? '시간 (천 년) — 오른쪽이 젊은 쪽' : '시간 (천 년) — 오른쪽이 젊은 쪽, 세로 점선은 북쪽이 갑자기 따뜻해지는 때', (L + R) / 2, B3[1] + 31, 'center');
      var p = at(LEAD + st.c)[0], q = at(LEAD + st.c + st.w)[0];
      rP.set(p.toFixed(2) + ' ℃'); rW.set(st.e ? '추위가 시작된 지 ' + st.c + '년, 북쪽이 따뜻해지는 순간' : '봉우리 없음'); rE.set(q.toFixed(2) + ' ℃');
      if (none) rC.set('첫 주기 안에 꺾이지 않는다 (' + cp[1].toFixed(2) + ' ℃ 까지)'); else rC.set(cp[1].toFixed(2) + ' ℃' + (p > 0 ? ' (원래의 ' + Math.round(cp[1] / p * 100) + ' %, ' + (cp[0] - LEAD - st.c < 20 ? '거의 같은 때)' : Math.round((cp[0] - LEAD - st.c) / 10) * 10 + '년 늦게)') : ''));
      if (st.cur === null) rX.set('그래프를 눌러 끈다'); else { var z = at(st.cur); rX.set(Math.round(st.cur) + '년: 남쪽 ' + z[0].toFixed(2) + ' ℃, 섞이는 층 ' + z[1].toFixed(2) + ' ℃'); }
    }
    var c = cv.canvas, drag = false; c.style.touchAction = 'pan-y'; c.style.cursor = 'ew-resize';
    function mv(e) { if (!drag) return; var r = c.getBoundingClientRect(), x = (e.clientX - r.left) * cv.w / r.width; st.cur = Math.max(0, Math.min(tot, Math.round((x - G.L) / (G.R - G.L) * tot / 20) * 20)); draw(); }
    c.addEventListener('pointerdown', function (e) { drag = true; try { c.setPointerCapture(e.pointerId); } catch (x) { /* 무시 */ } mv(e); });
    c.addEventListener('pointermove', mv); ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { drag = false; }); });
    ready = true; build(); api.onResize(draw); draw();
  },
});
