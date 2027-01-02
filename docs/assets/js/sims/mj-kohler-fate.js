/* 대기과학 4 ② 쾰러 곡선과 물방울의 운명: S−1 = a_K/a − b/a³ (b = κ a_d³, a_K = 1.14 nm), da/dt = (G/a)[(S−1) − a_K/a + b/a³], G = 1.0×10⁻¹⁰ m²/s. 길이 µm, 과포화도 % */
Sims.register('mj-kohler-fate', {
  title: '쾰러 곡선과 물방울의 운명',
  caption: '주위의 과포화도(가로 파선)를 천천히 올리며 물방울이 어디에서 멈추는지, 언제부터 멈추지 않는지 찾아보자. 가로선이 물방울 자리의 쾰러 곡선보다 높으면 자라고, 낮으면 증발한다. 응결핵의 크기와 흡습성을 바꾸면 넘어야 할 봉우리가 달라진다. ' +
    '가정: 10 ℃ 부근, 켈빈 길이 1.14 nm, 확산 성장 계수 1.0×10⁻¹⁰ m²/s 로 고정하고, 물방울 하나가 자라도 주위의 과포화도는 그대로라고 본다(실제 구름에서는 물방울들이 수증기를 써 버려 낮아진다). 재생은 크기의 변화가 고르게 보이도록 시간의 빠르기를 바꾸어 가며 보여 주고, 지난 시간은 식으로 셈한 값이다.',
  init: function (api) {
    var ID = 'mj-kohler-fate', AK = 1.14e-3, G = 100, X0 = 0.02, X1 = 20, Y0 = -0.6, Y1 = 1.2;
    var st = { ad: 0.05, k: 0.6, s: 0.10, a0: 0.6, a: 0.6, t: 0, done: '', trail: false };
    function b() { return st.k * Math.pow(st.ad, 3); }
    function eq(a) { return 100 * (AK / a - b() / (a * a * a)); }
    function floorA() { return Math.max(st.ad, X0); }
    function f(x) { var a = Math.exp(x); return G / (a * a) * (st.s - eq(a)) / 100; }   /* d(ln a)/dt, 1/s */
    function crit() { if (st.k === 0) return null; var ac = Math.sqrt(3 * b() / AK); return { a: ac, s: 200 * AK / (3 * ac) }; }
    function bis(lo, hi) { var u = f(Math.log(lo)) > 0, i, m; for (i = 0; i < 80; i++) { m = Math.sqrt(lo * hi); if ((f(Math.log(m)) > 0) === u) lo = m; else hi = m; } return m; }
    /* 안정한 평형은 봉우리의 왼쪽에만 있다. 오른쪽과 κ = 0 의 평형은 불안정하다 */
    function stable() { var c = crit(); return !!c && st.a <= c.a && st.s <= c.s; }
    function fate() {
      var c = crit(), e = eq(st.a), d = st.s - e, near = Math.abs(d) < 1e-3;
      if (near && st.done !== 'max' && !stable() && !(c && st.s > c.s)) return { s: '불안정한 평형 부근 — ' + (d === 0 ? '조금만 어긋나도 떠난다' : d > 0 ? '조금씩 자라며 떠난다' : '조금씩 줄어들며 떠난다'), d: d === 0 ? 0 : d > 0 ? 1 : -1 };
      if (!c) return d > 0 ? { s: '자란다 — 켈빈 효과를 이겼다', d: 1 } : { s: '증발한다 — 알갱이만 남는다', d: -1 };
      if (st.s > c.s) return { s: '활성화됨 — 막힘없이 자란다', d: 1 };
      if (st.a > c.a && d > 0) return { s: '활성화됨 — 이미 봉우리의 오른쪽에서 자란다', d: 1 };
      return { s: '연무 방울 — ' + (near || st.done === 'eq' ? '안정한 평형에 머문다' : d > 0 ? '조금 자라다 멈춘다' : '줄어들다 멈춘다'), d: near || st.done === 'eq' ? 0 : d > 0 ? 1 : -1 };
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.15 : 0.58; }, label: '가로축이 로그 눈금의 물방울 반지름, 세로축이 과포화도인 쾰러 곡선. 주위의 과포화도를 나타내는 가로 파선과 물방울의 자리, 움직이는 쪽의 화살표가 있다.' });
    var ctx = cv.ctx, rF = api.readout('물방울 '), rA = api.readout('지금 반지름 '), rC = api.readout('임계 반지름 '), rS = api.readout('임계 과포화도 '), rT = api.readout('지난 시간 ');
    function um(a) { return a < 0.1 ? a.toFixed(3) + ' µm' : a < 10 ? (a < 1 ? a.toFixed(2) : a.toFixed(1)) + ' µm' : a.toFixed(0) + ' µm'; }
    function pc(v) { var s = (Math.abs(v) < 0.1 ? Math.abs(v).toFixed(3) : Math.abs(v).toFixed(2)); return (v < 0 && +s !== 0 ? '−' : '') + s + ' %'; }
    function tm(t) { return t <= 0 ? '0 s' : t < 0.1 ? (t * 1000).toFixed(1) + ' ms' : t < 60 ? t.toFixed(t < 10 ? 1 : 0) + ' s' : (t / 60).toFixed(1) + '분'; }
    function reset() { st.a = Math.max(st.a0, floorA()); st.t = 0; st.done = ''; stop(); draw(); }
    api.slider({ id: ID + '-ad', label: '마른 반지름', min: -2, max: Math.log10(0.2), step: 0.0005, value: Math.log10(st.ad), format: function (v) { return Math.pow(10, v).toFixed(3) + ' µm'; }, onInput: function (v) { st.ad = +Math.pow(10, v).toFixed(3); reset(); } });
    api.slider({ id: ID + '-s', label: '주위의 과포화도', min: -0.5, max: 1, step: 0.01, value: st.s, format: function (v) { return (v < -0.001 ? '−' : '') + Math.abs(v).toFixed(2) + ' %'; }, onInput: function (v) { st.s = v; st.t = 0; st.done = ''; draw(); } });
    api.slider({ id: ID + '-a', label: '물방울의 처음 반지름', min: Math.log10(0.02), max: 1, step: 0.001, value: Math.log10(st.a0), format: function (v) { return um(Math.pow(10, v)); }, onInput: function (v) { st.a0 = Math.pow(10, v); reset(); } });
    var g = api.group(), ks = [[0, '녹지 않음 κ = 0'], [0.1, '유기물 0.1'], [0.6, '황산 암모늄 0.6'], [1.3, '염화 나트륨 1.3']];
    var kb = ks.map(function (q) { return api.button(q[1], function () { st.k = q[0]; kb.forEach(function (B, i) { B.setAttribute('aria-pressed', ks[i][0] === st.k ? 'true' : 'false'); }); reset(); }, { toggle: true, pressed: q[0] === st.k, parent: g }); });
    var g2 = api.group(), run = false;
    var bP = api.button('시간 흐르게', function () {
      if (run) { stop(); return; }
      if (st.done) { st.a = Math.max(st.a0, floorA()); st.t = 0; st.done = ''; }
      if (api.reduced) { var n = 0; while (!st.done && n++ < 20000) step(0.01); draw(); return; }
      run = true; bP.textContent = '멈춤'; loop.play();
    }, { primary: true, parent: g2 });
    api.button('처음 크기로', reset, { parent: g2 });
    function stop() { run = false; loop.pause(); bP.textContent = '시간 흐르게'; }
    /* ln a 를 h 만큼 옮기고 걸린 시간을 더한다. 평형을 지나치면 평형의 자리에 놓는다 */
    function step(h) {
      var x = Math.log(st.a), v = f(x); if (v === 0 || (stable() && Math.abs(st.s - eq(st.a)) < 2e-4)) { st.done = 'eq'; return; }
      var s = v > 0 ? 1 : -1, x2, q = h;
      while (q > 1e-4 && f(x + s * q) * s <= 0) q /= 2;
      if (q <= 1e-4) { st.a = s > 0 ? bis(st.a, st.a * Math.exp(h)) : bis(st.a * Math.exp(-h), st.a); st.done = 'eq'; return; }
      q = f(x + 2 * s * q) * s <= 0 ? q / 2 : q; x2 = x + s * q;
      st.t += s * q * (1 / v + 4 / f(x + s * q / 2) + 1 / f(x2)) / 6; st.a = Math.exp(x2);
      if (st.a >= X1) { st.a = X1; st.done = 'max'; } else if (st.a <= floorA()) { st.a = floorA(); st.done = 'min'; }
    }
    var loop = api.loop(function (dt) { if (!run) return; var n = Math.max(1, Math.round(dt * 120)); while (n-- && !st.done) step(0.006); if (st.done) stop(); draw(); });
    loop.pause();
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, L = 52, R = w - 14, Tp = 16, B = h - 46, sm = w < 560, i;
      var X = function (a) { return L + (R - L) * Math.log(a / X0) / Math.log(X1 / X0); }, Y = function (v) { return B - (B - Tp) * (v - Y0) / (Y1 - Y0); };
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.textBaseline = 'middle';
      function tx(q, x, y, c, al, bd) { ctx.font = (bd ? '600 ' : '') + '12px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeText(q, x, y); ctx.fillStyle = c || T.figInk; ctx.fillText(q, x, y); }
      function ln(x1, y1, x2, y2, c, lw, d) { ctx.setLineDash(d || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Tp, R - L, B - Tp);
      [-0.4, 0, 0.4, 0.8, 1.2].forEach(function (v) { ln(L, Y(v), R, Y(v), v === 0 ? T.figInk : T.figLine, v === 0 ? 1.3 : 0.5); ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figInk; ctx.fillText((v < 0 ? '−' : '') + Math.abs(v).toFixed(1), L - 6, Y(v)); });
      [0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20].forEach(function (v) { ln(X(v), Tp, X(v), B, T.figLine, 0.5); if (sm && (v === 0.02 || v === 0.2 || v === 2)) return; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.fillText(String(v), X(v), B + 13); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('물방울의 반지름 a (µm, 로그 눈금)', (L + R) / 2, B + 33);
      ctx.save(); ctx.translate(11, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('과포화도 S − 1 (%)', 0, 0); ctx.restore();
      function curve(fn, c, lw, d) { ctx.save(); ctx.beginPath(); ctx.rect(L, Tp, R - L, B - Tp); ctx.clip(); ctx.beginPath(); for (i = 0; i <= 500; i++) { var a = X0 * Math.pow(X1 / X0, i / 500), y = Math.max(-5000, Math.min(5000, Y(fn(a)))); if (i) ctx.lineTo(X(a), y); else ctx.moveTo(X(a), y); } ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
      if (st.k > 0) curve(function (a) { return 100 * AK / a; }, T.figMuted, 1.6, [2, 4]);
      curve(eq, T.figBlue, 2.8);
      var c = crit(), F = fate();
      tx(st.k > 0 ? '점선: 순수한 물' : '순수한 물과 같다(봉우리 없음)', R - 8, Tp + 14, T.figInk, 'right');
      ln(L, Y(st.s), R, Y(st.s), T.figAmber, 2.2, [8, 5]);
      tx('주위 ' + pc(st.s), R - 8, Y(st.s) + (st.s > 0.9 ? 14 : -11), T.figInk, 'right', true);
      if (c && c.s < Y1) { ctx.beginPath(); ctx.arc(X(c.a), Y(c.s), 5, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.stroke(); tx('봉우리', X(c.a), Y(c.s) - (Math.abs(c.s - st.s) < 0.12 && st.s > c.s ? -15 : 15), T.figInk, 'center'); }
      var ya = Y(st.s), x = X(st.a), ye = Math.max(Tp, Math.min(B, Y(eq(st.a))));
      ln(x, ya, x, ye, T.figMuted, 1.2, [2, 3]);
      if (F.d && !(st.done === 'max' || st.done === 'min')) { var x2 = x + F.d * 40; ln(x + F.d * 10, ya, x2, ya, T.figRed, 3); ctx.beginPath(); ctx.moveTo(x2 + F.d * 9, ya); ctx.lineTo(x2, ya - 6); ctx.lineTo(x2, ya + 6); ctx.closePath(); ctx.fillStyle = T.figRed; ctx.fill(); tx(F.d > 0 ? '자란다' : '증발한다', Math.max(L + 30, Math.min(R - 90, x + F.d * 28)), ya + 17, T.figInk, 'center', true); }
      ctx.beginPath(); ctx.arc(x, ya, 7.5, 0, 7); ctx.fillStyle = T.figBlue; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, Tp, R - L, B - Tp);
      rF.set(F.s); rA.set(um(st.a)); rC.set(c ? um(c.a) : '없음'); rS.set(c ? pc(c.s) : '없음'); rT.set(tm(st.t) + (st.done === 'max' ? ' (그래프의 끝)' : st.done === 'eq' ? ' (거의 평형)' : ''));
    }
    api.onResize(draw); draw();
  },
});
