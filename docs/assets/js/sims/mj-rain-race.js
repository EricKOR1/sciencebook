/* 대기과학 4 ⑪ 비가 되기까지의 경주: da/dt = G(S−1)/a + EWv/(4ρ_w), 시간 걸음 10초의 오일러법. 빙정은 a² = a₀² + 2G_i(S_i−1)t. 길이 m, 시간 s */
Sims.register('mj-rain-race', {
  title: '비가 되기까지의 경주 — 성장과 구름의 수명',
  caption: '구름의 수명이 다하기 전에 물방울이 반지름 1 mm 에 이를 수 있는지 조건을 바꾸어 가며 찾아보자. 충돌을 꺼 보고, 물의 양을 바꾸어 보고, 빙정으로도 바꾸어 보자. 「이 곡선 남기기」를 누르면 지금 곡선이 점선으로 남아 다음 조건과 견줄 수 있다. 아래 띠는 그때그때의 성장률에서 확산과 충돌이 차지하는 몫이다. ' +
    '가정: 방울 하나가 늘 평균대로 자란다고 본 연속 포집 모형이다. 과포화도와 수함량은 내내 일정하고, 포집 효율은 반지름 20 µm 미만 0, 50 µm 미만 0.5, 그 이상 0.9 로 간추렸다. 빙정은 −12 ℃ 에서 물에 포화된 공기 속의 구로 보고 확산만 넣었다(결착과 부착은 뺐고, 이때 수함량·과포화도·충돌의 조절은 쓰이지 않는다). 원리를 보는 모형이며 예보나 판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-rain-race', DT = 10, TM = 7200, A0 = 5, A1 = 1000;
    var st = { W: 1.5, a0: 15, s: 0.30, life: 60, col: true, ice: false, ghost: null };
    function v(a) { return Math.min(1.21e8 * a * a, 8000 * a, 220 * Math.sqrt(a)); }
    function E(a) { return a < 20e-6 ? 0 : a < 50e-6 ? 0.5 : 0.9; }
    function solve() {
      var a = st.a0 * 1e-6, o = [], t, d, c;
      for (t = 0; t <= TM; t += DT) {
        if (st.ice) { a = Math.sqrt(st.a0 * st.a0 * 1e-12 + 1e-11 * t); d = 5e-12 / a; c = 0; }
        else { d = 1e-10 * st.s / 100 / a; c = st.col ? E(a) * st.W * 1e-3 * v(a) / 4000 : 0; }
        o.push({ t: t, a: a * 1e6, f: d / (d + c) });
        if (a >= 1e-3) break;
        if (!st.ice) a += DT * (d + c);
      }
      return o;
    }
    function when(o, r) { if (st.a0 >= r) return -1; for (var i = 0; i < o.length; i++) if (o[i].a >= r - 1e-9) return o[i].t; return null; }
    function wt(t) { return t === -1 ? '처음부터 넘음' : t === null ? '120분 안에 못 이름' : Math.round(t / 60) + '분'; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.66; }, label: '시간에 따른 반지름의 곡선(로그 눈금)과, 확산과 충돌이 성장률에서 차지하는 몫의 띠. 구름의 수명을 세로선으로 나타낸다.' });
    var ctx = cv.ctx, r0 = api.readout('결과 '), r1 = api.readout('20 µm 에 '), r2 = api.readout('50 µm 에 '), r3 = api.readout('1 mm 에 '), r4 = api.readout('수명이 다할 때 ');
    function sl(id, lab, mn, mx, stp, key, fmt) { return api.slider({ id: ID + '-' + id, label: lab, min: mn, max: mx, step: stp, value: st[key], format: fmt, onInput: function (q) { st[key] = q; draw(); } }); }
    sl('w', '액체 수함량 W', 0.2, 3, 0.1, 'W', function (q) { return q.toFixed(1) + ' g/m³'; });
    sl('a', '처음 반지름', 5, 30, 1, 'a0', function (q) { return q.toFixed(0) + ' µm'; });
    sl('s', '과포화도', 0.05, 1, 0.05, 's', function (q) { return q.toFixed(2) + ' %'; });
    sl('l', '구름의 수명', 10, 120, 5, 'life', function (q) { return q.toFixed(0) + '분'; });
    var g = api.group();
    var bC = api.button('충돌 켜기', function () { st.col = !st.col; bC.setAttribute('aria-pressed', st.col ? 'true' : 'false'); draw(); }, { toggle: true, pressed: true, parent: g });
    var bI = api.button('빙정으로 바꾸기(−12 ℃)', function () { st.ice = !st.ice; bI.setAttribute('aria-pressed', st.ice ? 'true' : 'false'); draw(); }, { toggle: true, parent: g });
    var bG = api.button('이 곡선 남기기', function () { st.ghost = st.ghost ? null : solve(); bG.textContent = st.ghost ? '남긴 곡선 지우기' : '이 곡선 남기기'; draw(); }, { parent: g });
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, L = 54, R = w - 14, Tp = 16, B2 = h - 44, B1 = B2 - (w < 560 ? 84 : 78), o = solve(), life = st.life * 60, i;
      var X = function (t) { return L + (R - L) * t / TM; }, Y = function (a) { return B1 - (B1 - Tp) * Math.log(a / A0) / Math.log(1500 / A0); };
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function tx(q, x, y, c, al, bd) { ctx.font = (bd ? '600 ' : '') + '12px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(q, x, y); ctx.fillStyle = c || T.figInk; ctx.fillText(q, x, y); }
      function pl(p, c, lw, d) { ctx.setLineDash(d || []); ctx.beginPath(); p.forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Tp, R - L, B1 - Tp);
      [5, 10, 20, 50, 100, 200, 500, 1000].forEach(function (a) { var k = a === 20 || a === 50 || a === 1000; pl([[L, Y(a)], [R, Y(a)]], k ? T.figInk : T.figLine, k ? 1 : 0.5, k ? [2, 4] : null); ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figInk; ctx.fillText(String(a), L - 6, Y(a)); });
      var so = 20 / (R - L) * 120 > 9 ? 40 : 20;
      for (i = 0; i <= 120; i += so) { pl([[X(i * 60), Tp], [X(i * 60), B1]], T.figLine, 0.5); ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.fillText(String(i), X(i * 60), B2 + 12); }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('시간 (분)', (L + R) / 2, B2 + 31);
      ctx.save(); ctx.translate(11, (Tp + B1) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('반지름 a (µm, 로그 눈금)', 0, 0); ctx.restore();
      ctx.save(); ctx.globalAlpha = 0.75; ctx.fillStyle = T.figSoftAmber; ctx.fillRect(X(life), Tp, R - X(life), B1 - Tp); ctx.restore();
      if (st.ghost) pl(st.ghost.map(function (q) { return [X(q.t), Y(Math.min(q.a, 1000))]; }), T.figMuted, 2, [2, 4]);
      var P = o.map(function (q) { return [X(q.t), Y(Math.min(q.a, 1000))]; }), n = o.filter(function (q) { return q.t <= life; }).length;
      pl(P.slice(0, n), st.ice ? T.figViolet : T.figBlue, 3); if (n < P.length) pl(P.slice(n - 1), st.ice ? T.figViolet : T.figBlue, 1.6, [7, 5]);
      pl([[X(life), Tp], [X(life), B1]], T.figAmber, 2.4); var rt = st.life > 60; tx('구름의 수명', X(life) + (rt ? -7 : 7), B1 - 14, T.figInk, rt ? 'right' : 'left', true);
      tx('빗방울 1 mm', L + 8, Y(1000) - 11, T.figInk, 'left');
      var e = P[n - 1]; ctx.beginPath(); ctx.arc(e[0], e[1], 6, 0, 7); ctx.fillStyle = st.ice ? T.figViolet : T.figBlue; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, Tp, R - L, B1 - Tp);
      /* 몫의 띠: 아래가 확산, 위가 충돌 */
      var S1 = B2, S0 = B1 + 30, ys = function (f) { return S1 - (S1 - S0) * f; }, xe = X(o[o.length - 1].t);
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(L, S0, xe - L, S1 - S0);
      ctx.beginPath(); ctx.moveTo(L, S1); o.forEach(function (q, j) { if (j) ctx.lineTo(X(q.t), ys(o[j - 1].f)); ctx.lineTo(X(q.t), ys(q.f)); }); ctx.lineTo(xe, S1); ctx.closePath(); ctx.fillStyle = T.figSoftBlue; ctx.fill(); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, S0, R - L, S1 - S0);
      tx('성장률의 몫 — 경계선 아래: 확산, 위: 충돌', L, S0 - 12, T.figInk, 'left');
      [['100 %', S0 + 5], ['0', S1 - 4]].forEach(function (q) { ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figInk; ctx.fillText(q[0], L - 5, q[1]); });
      var t3 = when(o, 1000), last = o[n - 1].a;
      r0.set(t3 !== null && t3 <= life ? '수명 안에 1 mm 에 이른다' : '수명 안에 1 mm 에 이르지 못한다' + (st.ice ? '(확산만)' : ''));
      r1.set(wt(when(o, 20))); r2.set(wt(when(o, 50))); r3.set(wt(t3)); r4.set(last >= 1000 ? '1 mm 넘음' : 'a = ' + Math.round(last) + ' µm');
    }
    api.onResize(draw); draw();
  },
});
