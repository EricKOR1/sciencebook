/* 대기과학 9 ⑫ 지연 진동자. dT'/dt = aT' − bT'(t−td) − c₃T'³, 오일러법 0.05년 걸음, 처음과 그 이전은 처음 편차로 고정.
   위쪽 그림의 비탈(서쪽 약 217 m, 동쪽 약 83 m)은 본문 예제 14 의 평소 값, T' 1 ℃ 에 양 끝 ∓10 m 는 모식 */
Sims.register('mj-delayed-oscillator-enso', {
  title: '지연 진동자 — 바다가 기억했다가 되돌려 준다',
  caption: '「재생」을 누르고 동태평양 수온 편차 T′ 가 오르내릴 때 수온 약층의 비탈이 어떻게 기우는지 보자. 떠난 신호는 로스비파로 서쪽에 갔다가 켈빈파로 되돌아온다. 지연 시간을 줄이거나, 지연된 되먹임 b 를 그 자리의 되먹임 a 보다 작게 해 보자. 진동은 언제 사라지는가? ' +
    '단순화: 변수 하나의 방정식을 0.05년 간격으로 풀었고, 계절과 실제 파동의 모양은 없다. 수온 약층이 T′ 1 ℃ 에 양 끝에서 10 m 씩 움직인다고 그린 것과 파동의 자리는 모식이다. 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-delayed-oscillator-enso', DT = 0.05, NN = 1200, st = { a: 2, b: 3, td: 0.5, c: 0.4, T0: 0.5, noise: false, t: 40.3, seed: 1 }, S = [], res = {};
    function rnd(seed) { var s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var z = s; z = Math.imul(z ^ (z >>> 15), z | 1); z ^= z + Math.imul(z ^ (z >>> 7), z | 61); return ((z ^ (z >>> 14)) >>> 0) / 4294967296; }; }
    function run() {
      var m = Math.round(st.td / DT), r = rnd(st.seed * 7919 + 13), n, T = [st.T0], w = 0;
      for (n = 0; n < NN; n++) {
        var x = T[n], d = n - m < 0 ? st.T0 : T[n - m];
        if (st.noise) w = 0.8 * w + 0.6 * (r() + r() + r() - 1.5);   /* 몇 주 이어지는 바람의 흔들림 */
        T.push(x + DT * (st.a * x - st.b * d - st.c * x * x * x + (st.noise ? 1.6 * w : 0)));
      }
      S = T;
      /* 뒤쪽 30년에서 진폭과 주기(0 을 아래에서 위로 지나는 간격의 평균) */
      var hi = -1e9, lo = 1e9, z = [], k;
      for (k = 600; k <= NN; k++) { hi = Math.max(hi, T[k]); lo = Math.min(lo, T[k]); if (k > 600 && T[k - 1] < 0 && T[k] >= 0) z.push((k - 1 + T[k - 1] / (T[k - 1] - T[k])) * DT); }
      res = { amp: (hi - lo) / 2, mean: (hi + lo) / 2, per: z.length > 1 ? (z[z.length - 1] - z[0]) / (z.length - 1) : 0, hi: hi, lo: lo };
      /* 앞 15년과 뒤 15년의 크기를 견주어 줄어드는 중인지 가린다 */
      var h1 = 0, h2 = 0; for (k = 600; k <= 900; k++) h1 = Math.max(h1, Math.abs(T[k])); for (k = 900; k <= NN; k++) h2 = Math.max(h2, Math.abs(T[k]));
      res.h1 = h1; res.h2 = h2;
    }
    function verdict() {
      if (st.T0 === 0 && !st.noise) return ['흔들림 없음', '처음 편차가 0 이면 움직이지 않는다'];
      if (st.noise) return [res.per ? '평균 간격 ' + res.per.toFixed(1) + '년(고르지 않다)' : '오가지 않음', '잡음이 흔드는 상태'];
      if (Math.max(Math.abs(res.hi), Math.abs(res.lo)) < 0.05 || (res.h2 < 0.8 * res.h1 && res.h2 < 0.5)) return ['없음', '흔들림이 줄어 0 으로 간다'];
      if (res.amp < 0.05) return ['없음', '진동 없이 ' + (res.mean > 0 ? '+' : '−') + Math.abs(res.mean).toFixed(1) + ' ℃ 에 머문다'];
      if (!res.per) return ['없음', '한쪽에 머물며 흔들린다'];
      return ['약 ' + res.per.toFixed(1) + '년', '진폭 약 ' + res.amp.toFixed(1) + ' ℃ 의 진동'];
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.72 : 0.82; }, label: '위는 적도 태평양 단면의 수온 약층과 되돌아오는 파동 신호, 아래는 60년 동안의 수온 편차 그래프' }), ctx = cv.ctx;
    var rT = api.readout('지금의 편차 T′ '), rS = api.readout('남방 진동 지수의 부호 '), rP = api.readout('측정된 주기 '), rV = api.readout('뒤쪽 30년 ');
    function num(v, d) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    function sl(k, label, min, max, step, f) { return api.slider({ id: ID + '-' + k, label: label, min: min, max: max, step: step, value: st[k], format: f, onInput: function (v) { st[k] = +v; if (k !== 't') run(); draw(); } }); }
    sl('a', '그 자리의 되먹임 a', 0.5, 3, 0.1, function (v) { return (+v).toFixed(1) + ' /년'; });
    sl('b', '지연된 되먹임 b', 0, 4, 0.1, function (v) { return (+v).toFixed(1) + ' /년'; });
    sl('td', '지연 시간', 0.1, 1, 0.05, function (v) { return (+v).toFixed(2) + '년'; });
    sl('c', '제동 c₃', 0.1, 1, 0.05, function (v) { return (+v).toFixed(2) + ' /(년·℃²)'; });
    sl('T0', '처음 편차', -1, 1, 0.1, function (v) { return num(+v, 1) + ' ℃'; });
    var sT = sl('t', '보는 시각', 0, 60, 'any', function (v) { return (+v).toFixed(1) + '년'; });
    var loop = api.loop(function (dt) { st.t += dt * 0.8; if (st.t > 60) st.t = 0; sT.input.value = st.t; sT.input.dispatchEvent(new Event('input', { bubbles: true })); });
    loop.pause();
    var bp = api.button('재생', function () { var on = bp.getAttribute('aria-pressed') !== 'true'; bp.setAttribute('aria-pressed', String(on)); bp.textContent = on ? '멈춤' : '재생'; if (on) loop.play(); else loop.pause(); }, { toggle: true, pressed: false, primary: true });
    var bn = api.button('바람 잡음 꺼짐', function () { st.noise = !st.noise; if (st.noise) st.seed++; bn.setAttribute('aria-pressed', String(st.noise)); bn.textContent = st.noise ? '바람 잡음 켜짐' : '바람 잡음 꺼짐'; run(); draw(); }, { toggle: true, pressed: false });
    function at(t) { if (t <= 0) return st.T0; var q = Math.min(t / DT, NN), i = Math.min(Math.floor(q), NN - 1); return S[i] + (S[i + 1] - S[i]) * (q - i); }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, s = w < 560, T = at(st.t), i;
      function tx(str, x, y, col, a, b, sz, bg) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = a || 'left'; ctx.textBaseline = 'middle'; ctx.strokeStyle = bg || t.figPanel; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeText(str, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(str, x, y); }
      function ln(a, col, lw, d) { ctx.beginPath(); a.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function ar(x0, y0, x1, y1, col, lw) { var an = Math.atan2(y1 - y0, x1 - x0), q = 6 + lw; ln([[x0, y0], [x1 - q * 0.7 * Math.cos(an), y1 - q * 0.7 * Math.sin(an)]], col, lw); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - q * Math.cos(an - 0.45), y1 - q * Math.sin(an - 0.45)); ctx.lineTo(x1 - q * Math.cos(an + 0.45), y1 - q * Math.sin(an + 0.45)); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      ctx.clearRect(0, 0, w, h);
      var L = 48, W = w - L - 14, y0 = 46, H1 = Math.round(h * (s ? 0.27 : 0.33)), lane = y0 + H1 + 36, LH = s ? 46 : 42, g0 = lane + 2 * LH + 48, H2 = h - g0 - 42;
      /* 1) 수온 약층의 비탈 */
      tx('적도 태평양의 단면 (모식)', 6, 13, t.figInk, 'left', true, 13, t.figPaper); tx('깊이 (m)', 6, 32, t.figInk, 'left', false, 11, t.figPaper);
      var Dm = 300, Yd = function (d) { return y0 + H1 * d / Dm; }, k = Math.max(-70, Math.min(70, 10 * T)), dW = 216.5 - k, dE = 83.5 + k;
      ctx.fillStyle = t.figSoftBlue; ctx.fillRect(L, y0, W, H1); ctx.beginPath(); ctx.moveTo(L, y0); ctx.lineTo(L + W, y0); ctx.lineTo(L + W, Yd(dE)); ctx.lineTo(L, Yd(dW)); ctx.closePath(); ctx.fillStyle = t.figSoftRed; ctx.fill();
      for (i = 0; i <= 300; i += 100) { tx(String(i), L - 5, Yd(i), t.figInk, 'right', false, 11, t.figPaper); ln([[L - 3, Yd(i)], [L, Yd(i)]], t.figInk, 1); }
      ln([[L, Yd(216.5)], [L + W, Yd(83.5)]], t.figInk, 1.5, [6, 4]); ln([[L, Yd(dW)], [L + W, Yd(dE)]], t.figInk, 3.2); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(L, y0, W, H1);
      tx('서', L + 8, y0 + 14, t.figInk, 'left', true, 13, t.figSoftRed); tx('동', L + W - 8, y0 + 14, t.figInk, 'right', true, 13, t.figSoftRed);
      tx('따뜻한 위층', L + W * 0.3, y0 + H1 * 0.24, t.figInk, 'center', false, 12, t.figSoftRed); tx('찬 아래층', L + W * 0.72, y0 + H1 * 0.74, t.figInk, 'center', false, 12, t.figSoftBlue);
      tx('굵은 실선: 지금의 수온 약층 · 파선: 평소', L + 8, y0 + H1 - 11, t.figInk, 'left', false, 11, t.figSoftBlue);
      if (Math.abs(T) > 0.15) { var xe = L + W - 16; ar(xe, Yd(83.5) + (k > 0 ? -18 : 18), xe, Yd(83.5) + (k > 0 ? 14 : -14), t.figInk, 2.2); tx(k > 0 ? '동쪽이 깊어짐' : '동쪽이 얕아짐', xe - 14, Yd(83.5) + (k > 0 ? -16 : 22), t.figInk, 'right', true, 12, k > 0 ? t.figSoftRed : t.figSoftBlue); }
      /* 2) 되돌아오는 신호: 지연의 60 % 를 로스비파(중태평양 → 서쪽 경계), 40 % 를 켈빈파(서쪽 → 동쪽)로 */
      tx('되돌아오는 신호 (막대 위쪽 = 약층을 깊게, 아래쪽 = 얕게)', 6, lane - 13, t.figInk, 'left', true, s ? 11 : 12, t.figPaper);
      var FR = 0.6, xm = L + W * 0.34, mx = Math.max(0.5, Math.abs(res.hi), Math.abs(res.lo)), nb;
      [[xm, L, 0, FR, '로스비파: 서쪽으로'], [L, L + W, FR, 1, '되비친 켈빈파: 동쪽으로']].forEach(function (q, j) {
        var ya = lane + LH * (j + 0.5) + 2, n = j ? 26 : 12; ln([[q[0], ya], [q[1], ya]], t.figMuted, 1);
        for (nb = 0; nb <= n; nb++) { var f = nb / n, lag = (q[2] + (q[3] - q[2]) * f) * st.td, v = -at(st.t - lag), x = q[0] + (q[1] - q[0]) * f, hh = Math.max(-1, Math.min(1, v / mx)) * (LH / 2 - 5); ctx.fillStyle = v > 0 ? t.figRed : t.figBlue; ctx.fillRect(x - 2, Math.min(ya, ya - hh), 4, Math.abs(hh)); }
        if (!j) { ar(xm + 50, ya, xm + 14, ya, t.figInk, 2); tx(q[4], xm + 58, ya, t.figInk, 'left', false, 12, t.figPaper); }
        else { ar(L + W * 0.5 - 20, ya + LH / 2 + 4, L + W * 0.5 + 20, ya + LH / 2 + 4, t.figInk, 2); tx(q[4], L + W * 0.5 - 28, ya + LH / 2 + 4, t.figInk, 'right', false, 12, t.figPaper); }
      });
      /* 3) 60년 그래프 */
      var A = Math.max(1, Math.ceil(Math.max.apply(null, S.map(Math.abs)) * 1.1)), X = function (q) { return L + W * q / 60; }, Y = function (v) { return g0 + H2 * (A - v) / (2 * A); };
      tx('수온 편차 T′ (℃)', 6, g0 - 14, t.figInk, 'left', true, 12, t.figPaper); tx('남방 진동 지수: 0 위쪽이 음, 아래쪽이 양', L + W, g0 - 14, t.figInk, 'right', false, 11, t.figPaper); ctx.fillStyle = t.figPanel; ctx.fillRect(L, g0, W, H2);
      var q = A > 4 ? 2 : 1; for (i = -Math.floor(A / q) * q; i <= A; i += q) { ln([[L, Y(i)], [L + W, Y(i)]], i ? t.figLine : t.figInk, i ? 0.5 : 1.2); tx(i < 0 ? '−' + (-i) : String(i), L - 5, Y(i), t.figInk, 'right', false, 11, t.figPaper); }
      for (i = 0; i <= 60; i += 10) { ln([[X(i), g0], [X(i), g0 + H2]], t.figLine, 0.5); tx(String(i), X(i), g0 + H2 + 12, t.figInk, 'center', false, 11, t.figPaper); }
      tx('시간 (년)', L + W / 2, g0 + H2 + 30, t.figInk, 'center', false, 12, t.figPaper);
      ln(S.map(function (v, n) { return [X(n * DT), Y(v)]; }), t.figBlue, 2); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(L, g0, W, H2);
      ln([[X(st.t), g0], [X(st.t), g0 + H2]], t.figInk, 1.5, [5, 3]); ctx.beginPath(); ctx.arc(X(st.t), Y(T), 5.5, 0, 7); ctx.fillStyle = t.figRed; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.stroke();
      var v = verdict(); rT.set(Math.abs(T) < 0.05 ? '0.0 ℃' : num(T, 1) + ' ℃'); rS.set(Math.abs(T) < 0.05 ? '0 부근' : T > 0 ? '음' : '양'); rP.set(v[0]); rV.set(v[1]);
    }
    run(); api.onResize(draw); api.onTheme(draw); draw();
  }
});
