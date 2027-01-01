/* 천문·천체물리학 4 ⑤·⑧: n = 3 폴리트로프에 ε ∝ ρT^ν 를 얹는다.
   θ(ξ) 는 레인–엠든 방정식의 수치해(4차 룽게–쿠타). m ∝ ∫ξ²θ³dξ, L_r ∝ ∫ξ²θ^(6+ν)dξ, ε/ε_c = θ^(3+ν),
   ∇_rad(m) = ∇_평균 · (L_r/L)/(m/M), 중심에서는 (L_r/L)/(m/M) → ε_c/(L/M). κ 와 P/P_rad 는 별 안에서 일정하다고 둔다. */
Sims.register('mj-stellar-fire-focus', {
  title: '온도 지수를 돌리면 별의 불이 모인다',
  caption: '온도 지수 ν 를 pp 사슬의 값에서 삼중 알파의 값까지 올리며, 광도의 반이 나오는 자리와 중심의 생성률이 어떻게 달라지는지 보자. 그다음 ν 를 그대로 두고 전체 평균의 복사 기울기 ∇_평균 을 바꿔 보자. 평균이 0.4 보다 한참 작아도 중심핵이 끓을 수 있는 것은 왜인가? ' +
    '단순화: 온도와 밀도의 분포를 지수 n = 3 인 폴리트로프로 고정하고 생성률을 ε ∝ ρT^ν 로, 불투명도와 P/P_rad 를 별 안에서 일정하게 두었다. 실제로는 중심핵이 끓으면 그 안의 분포가 바뀌고, 겉의 불투명도는 속보다 훨씬 크다. 그래서 이 모형은 겉의 대류층을 보여 주지 못한다.',
  init: function (api) {
    var ID = 'mj-stellar-fire-focus', N = 3, H = 0.005, AD = 0.4, st = { nu: 9, g: 0.06 };
    var X = [0], TH = [1], Mm = [0];
    (function () {
      function f(x, t, u) { return [u / (x * x), -x * x * Math.pow(Math.max(t, 0), N)]; }
      var x = H, t = 1 - H * H / 6, u = -H * H * H / 3;
      while (t > 0) { X.push(x); TH.push(t); Mm.push(-u);
        var a = f(x, t, u), b = f(x + H / 2, t + H / 2 * a[0], u + H / 2 * a[1]), c = f(x + H / 2, t + H / 2 * b[0], u + H / 2 * b[1]), d = f(x + H, t + H * c[0], u + H * c[1]);
        var t0 = t; t += H / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); u += H / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]); x += H;
        if (t <= 0) { X.push(x - H + H * t0 / (t0 - t)); TH.push(0); Mm.push(-u); } }
    })();
    var n = X.length, R = X[n - 1], W = Mm[n - 1], Lr = [], res = {};
    var mf = Mm.map(function (v) { return v / W; }), rf = X.map(function (v) { return v / R; });
    function interp(xs, ys, v) { var i = 1; while (i < n - 1 && xs[i] < v) i++; return ys[i - 1] + (ys[i] - ys[i - 1]) * (v - xs[i - 1]) / (xs[i] - xs[i - 1]); }
    function calc() {
      var i, p = 6 + st.nu, g0 = 0, g1, s = 0; Lr = [0];
      for (i = 1; i < n; i++) { g1 = X[i] * X[i] * Math.pow(TH[i], p); s += (g0 + g1) / 2 * (X[i] - X[i - 1]); g0 = g1; Lr.push(s); }
      for (i = 0; i < n; i++) Lr[i] /= s;
      var boost = W / s, grad = [st.g * boost], core = 0, k = -1;
      for (i = 1; i < n; i++) grad.push(st.g * Lr[i] / mf[i]);
      if (grad[0] > AD) { k = 0; while (k < n - 1 && grad[k + 1] > AD) k++; }
      if (k >= n - 1) core = 1; else if (k >= 0) core = k === 0 ? 0 : mf[k] + (mf[k + 1] - mf[k]) * (grad[k] - AD) / (grad[k] - grad[k + 1]);
      res = { boost: boost, grad: grad, core: core, conv: k >= 0, rh: interp(Lr, rf, 0.5), mh: interp(Lr, mf, 0.5), rc: core >= 1 ? 1 : interp(mf, rf, core) };
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.45 : 0.72; }, label: '별 단면의 에너지 생성률, 누적 광도, 복사 기울기의 그래프.' }), ctx = cv.ctx;
    var oB = api.readout('중심 ε ÷ 별 전체 평균 '), oR = api.readout('광도의 반이 나오는 반지름 '), oM = api.readout('그 안의 질량 '), oG = api.readout('중심의 ∇_rad '), oC = api.readout('대류 중심핵의 질량 몫 ');
    api.slider({ id: ID + '-nu', label: '온도 지수 ν', min: 2, max: 41, step: 1, value: st.nu, format: function (v) { return v + (v <= 5 ? ' (pp 쪽)' : v >= 16 && v <= 20 ? ' (CNO 쪽)' : v >= 38 ? ' (삼중 알파 쪽)' : ''); }, onInput: function (v) { st.nu = v; draw(); } });
    api.slider({ id: ID + '-g', label: '별 전체 평균의 복사 기울기 ∇_평균', min: 0.01, max: 0.5, step: 0.001, value: st.g, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.g = v; draw(); } });
    function sg(v) { return v >= 9.95 ? v.toFixed(0) : v >= 0.995 ? v.toFixed(1) : v.toFixed(2); }
    function draw() {
      calc();
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, i, k;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(t, x, y, al, b, sz, col) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(t, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(t, x, y); }
      function ln(p, col, lw, d) { ctx.beginPath(); p.forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function ring(r, col, lw, d) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      /* 배치 */
      var S = small ? { x: 0, y: 0, w: w, h: w * 1.0 } : { x: 0, y: 0, w: w * 0.44, h: h }, cx = S.x + S.w / 2, rad = small ? Math.min(w * 0.36, 150) : Math.min(S.w * 0.42, h * 0.33), cy = S.y + 34 + rad;
      tx('별 단면의 에너지 생성률 ε/ε_c', cx, 15, 'center', true, 13);
      for (i = 60; i >= 1; i--) { var r1 = i / 60, e = Math.pow(interp(rf, TH, r1 - 0.5 / 60), 3 + st.nu); if (e < 0.003) continue; ctx.beginPath(); ctx.arc(cx, cy, r1 * rad, 0, 2 * Math.PI); ctx.moveTo(cx + (i - 1) / 60 * rad, cy); ctx.arc(cx, cy, (i - 1) / 60 * rad, 0, 2 * Math.PI, true); ctx.globalAlpha = e; ctx.fillStyle = T.figAmber; ctx.fill(); ctx.globalAlpha = 1; }
      ring(rad, T.figInk, 2); tx('표면', cx, cy + rad + 12, 'center', false, 12);
      if (res.conv && res.rc > 0.004) ring(res.rc * rad, T.figBlue, 2.6);
      ring(res.rh * rad, T.figRed, 2.4, [5, 3]);
      var ly = cy + rad + 34, lx = Math.max(14, cx - 128);
      for (i = 0; i < 24; i++) { ctx.globalAlpha = (i + 0.5) / 24; ctx.fillStyle = T.figAmber; ctx.fillRect(lx + 50 + i * 5, ly - 6, 5, 12); } ctx.globalAlpha = 1; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(lx + 50, ly - 6, 120, 12);
      tx('ε/ε_c', lx, ly, 'left', false, 12); tx('0', lx + 44, ly, 'right', false, 11); tx('1', lx + 176, ly, 'left', false, 11);
      ln([[lx, ly + 24], [lx + 30, ly + 24]], T.figRed, 2.4, [5, 3]); tx('이 안에서 광도의 반이 나온다', lx + 38, ly + 24);
      ln([[lx, ly + 46], [lx + 30, ly + 46]], T.figBlue, 2.6); tx(!res.conv ? '대류 중심핵 — 없음' : res.core >= 1 ? '별 전체에서 ∇_rad > 0.4' : '대류 중심핵의 경계', lx + 38, ly + 46);
      /* 그래프 두 개 */
      var gl = small ? 44 : w * 0.44 + 50, gr = w - 14, gy = small ? ly + 92 : 30, gh = small ? (h - gy - 120) / 2 : (h - 136) / 2, A = { t: gy, b: gy + gh }, B = { t: gy + gh + 66, b: gy + gh * 2 + 66 };
      var PX = function (m) { return gl + m * (gr - gl); }, YA = function (v) { return A.b - v * (A.b - A.t); }, YB = function (v) { return B.b - (Math.log10(v) + 2) / 4 * (B.b - B.t); };
      if (res.conv) { ctx.fillStyle = T.figSoftBlue; ctx.fillRect(gl, B.t, PX(res.core) - gl, B.b - B.t); }
      tx('누적 광도 L_r/L', gl, A.t - 13, 'left', true, 12.5); tx('복사 기울기 ∇_rad (로그 눈금)', gl, B.t - 13, 'left', true, 12.5);
      for (i = 0; i <= 5; i++) [A, B].forEach(function (q) { var x = PX(i / 5); ln([[x, q.t], [x, q.b]], T.figLine, 0.5); tx((i / 5).toFixed(1), x, q.b + 12, i === 5 ? 'right' : 'center', false, 11); });
      for (i = 0; i <= 4; i++) { ln([[gl, YA(i / 4)], [gr, YA(i / 4)]], T.figLine, 0.5); tx((i / 4).toFixed(2), gl - 6, YA(i / 4), 'right', false, 11); ln([[gl, YB(Math.pow(10, i - 2))], [gr, YB(Math.pow(10, i - 2))]], T.figLine, 0.5); tx(['0.01', '0.1', '1', '10', '100'][i], gl - 6, YB(Math.pow(10, i - 2)), 'right', false, 11); }
      tx('안쪽 질량의 몫 m/M', gr, A.b + 28, 'right', false, 12); tx('안쪽 질량의 몫 m/M', gr, B.b + 28, 'right', false, 12);
      var pa = [], pb = []; for (i = 0; i < n; i += (i < 200 ? 2 : 8)) { pa.push([PX(mf[i]), YA(Lr[i])]); pb.push([PX(mf[i]), YB(res.grad[i])]); } pa.push([PX(1), YA(1)]); pb.push([PX(1), YB(st.g)]);
      ln([[gl, YA(0.5)], [gr, YA(0.5)]], T.figMuted, 1.5, [3, 4]); ln(pa, T.figRed, 2.8);
      ctx.beginPath(); ctx.arc(PX(res.mh), YA(0.5), 5, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.2; ctx.stroke(); tx('광도의 반', PX(res.mh) + 12, YA(0.5) + 15, 'left', false, 12);
      ln([[gl, YB(AD)], [gr, YB(AD)]], T.figInk, 1.6, [7, 4]); tx('단열 기울기 0.4', gr - 6, YB(AD) + (st.g > 0.17 ? 12 : -11), 'right', false, 12); ln(pb, T.figBlue, 2.8);
      if (res.conv) { ln([[PX(res.core), B.t], [PX(res.core), B.b]], T.figBlue, 1.5); var cw = PX(res.core) - gl; if (res.core >= 1) tx('별 전체에서 0.4 를 넘는다', gl + cw / 2, B.b - 13, 'center', true, 12); else if (cw > 96) tx('대류 중심핵', gl + cw / 2, B.b - 13, 'center', true, 12); else tx('← 대류 중심핵', PX(res.core) + 6, B.b - 13, 'left', true, 12); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(gl, A.t, gr - gl, gh); ctx.strokeRect(gl, B.t, gr - gl, gh);
      oB.set(sg(res.boost) + '배'); oR.set(res.rh.toFixed(3) + ' R'); oM.set(res.mh.toFixed(3) + ' M'); oG.set(sg(res.grad[0])); oC.set(!res.conv ? '없음(중심도 0.4 이하)' : res.core >= 1 ? '별 전체' : res.core.toFixed(2));
    }
    api.onResize(draw); draw();
  },
});
