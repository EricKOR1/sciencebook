/* 대기과학 3 ⑭: 하루의 혼합층. h = √(2(1+2β)∫Q_H dt/(ρ c_p γ)), θ_m = θ0 + γh(1+β)/(1+2β), 상승 응결 고도 125(T − T_d) */
Sims.register('mj-mixed-layer-day', {
  title: '하루의 혼합층',
  caption: '「시간 보내기」를 눌러 혼합층이 처음에는 빨리, 나중에는 천천히 두꺼워지는 것을 보자. 그다음 아침의 온위 기울기를 키워 얕고 뜨거운 혼합층을, 줄여 깊고 덜 뜨거운 혼합층을 만들어 보자. 이슬점을 바꾸면 혼합층의 꼭대기와 상승 응결 고도가 만나는 때, 곧 적운이 생기기 시작하는 때가 달라진다. ' +
    '단순화: 아침의 온위는 높이에 비례하고(지표 1000 hPa, 290 K), 현열 플럭스는 하루 내내 일정하며, 지표의 이슬점은 변하지 않는다고 둔다. 공기의 밀도는 1.2 kg/m³ 이다. 구름이 생긴 뒤의 변화는 셈하지 않는다. 꼭대기에서 끌어들이는 열은 지표 플럭스의 일정한 비이다. 가상의 곳이며, 원리를 보는 모형이므로 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-mixed-layer-day', RC = 1.2 * 1004, GD = 9.77, TH0 = 290, K0 = 273.15;
    var st = { g: 5, Q: 150, b: 0, Td: 14, t: 3 };
    function H(t) { return Math.sqrt(2 * (1 + 2 * st.b) * st.Q * 3600 * t / (RC * st.g / 1000)); }
    function thm(t) { return TH0 + st.g / 1000 * H(t) * (1 + st.b) / (1 + 2 * st.b); }
    function lcl(t) { return Math.max(0, 125 * (thm(t) - K0 - st.Td)); }
    function meet() { if (lcl(0) <= 0) return 0; for (var i = 1; i <= 1000; i++) if (H(i / 100) >= lcl(i / 100)) return i / 100; return null; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.5 : 0.52; }, label: '온위–높이, 기온–높이, 혼합층 높이와 상승 응결 고도의 시간 변화를 보이는 세 그래프.' }), ctx = cv.ctx;
    var rH = api.readout('혼합층의 높이 '), rT = api.readout('혼합층의 온위 '), rG = api.readout('지표 기온 '), rL = api.readout('상승 응결 고도 '), rJ = api.readout('꼭대기 온위의 뜀 '), rC = api.readout('적운 ');
    api.slider({ id: ID + '-g', label: '아침의 온위 기울기', min: 2, max: 10, step: 0.5, value: st.g, format: function (v) { return v.toFixed(1) + ' K/km'; }, onInput: function (v) { st.g = v; draw(); } });
    api.slider({ id: ID + '-q', label: '지표의 현열 플럭스', min: 50, max: 300, step: 10, value: st.Q, format: function (v) { return v + ' W/m²'; }, onInput: function (v) { st.Q = v; draw(); } });
    api.slider({ id: ID + '-b', label: '꼭대기에서 끌어들이는 열의 비 β', min: 0, max: 0.3, step: 0.05, value: st.b, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.b = v; draw(); } });
    api.slider({ id: ID + '-td', label: '지표의 이슬점', min: 5, max: 20, step: 0.5, value: st.Td, format: function (v) { return v.toFixed(1) + ' ℃'; }, onInput: function (v) { st.Td = v; draw(); } });
    var sT = api.slider({ id: ID + '-t', label: '해 뜬 뒤 시간', min: 0, max: 10, step: 0.1, value: st.t, format: function (v) { return v.toFixed(1) + '시간'; }, onInput: function (v) { st.t = v; draw(); } });
    var run = false, acc = 0, bP = api.button('시간 보내기', function () { if (run) { stop(); return; } acc = st.t >= 9.95 ? 0 : st.t; run = true; bP.textContent = '멈춤'; loop.play(); }, { primary: true });
    function stop() { run = false; loop.pause(); bP.textContent = '시간 보내기'; }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, hn = H(st.t), th = thm(st.t), L = lcl(st.t), hx = H(10), zm = [1500, 2000, 2500, 3000, 4000].filter(function (z) { return z >= hx * 1.04; })[0] || 4000, dz = zm <= 2000 ? 500 : 1000, fog = lcl(0) <= 0, cu = !fog && st.t > 0 && hn >= L;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = t.figPanel; ctx.fillRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      function tx(s, x, y, c, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function ln(p, c, lw, d) { ctx.beginPath(); p.forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      var gap = small ? 0 : 20, pw = small ? w - 58 : (w - 52 - 2 * gap - 10) / 3, ph = small ? (h - 3 * 76) / 3 : h - 84;
      function panel(k, title, xl, a, b, ticks) {
        var x0 = small ? 46 : 52 + k * (pw + gap), y0 = small ? 30 + k * (ph + 76) : 34, X = function (v) { return x0 + (v - a) / (b - a) * pw; }, Y = function (z) { return y0 + ph * (1 - z / zm); };
        for (var z = 0; z <= zm; z += dz) { ln([[x0, Y(z)], [x0 + pw, Y(z)]], t.figLine, 0.6); if (small || k === 0) tx(String(z), x0 - 5, Y(z), t.figInk, 'right', false, 11); }
        ticks.forEach(function (v) { ln([[X(v), y0 + ph], [X(v), y0 + ph + 4]], t.figInk, 1); tx(String(v).replace('-', '−'), X(v), y0 + ph + 12, t.figInk, 'center', false, 11); });
        ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x0, y0, pw, ph); tx(xl, x0 + pw / 2, y0 + ph + 28, t.figInk, 'center', false, 12); tx(title, x0, y0 - 14, t.figInk, 'left', true, small ? 12 : 13);
        return { X: X, Y: Y, x0: x0, y0: y0 };
      }
      function clip(p) { ctx.save(); ctx.beginPath(); ctx.rect(p.x0, p.y0, pw, ph); ctx.clip(); }
      function seq(a, b, s) { var r = []; for (var v = Math.ceil(a / s) * s; v <= b + 1e-9; v += s) r.push(v); return r; }
      /* 1 온위 */
      var tt = Math.max(TH0 + st.g * zm / 1000, thm(10) + 1), sp = tt - TH0, s1 = sp > 24 ? 10 : sp > 11 ? 5 : 2, p1 = panel(0, '온위와 높이(m)', '온위 (K)', 288, Math.ceil(tt + 0.5), seq(288, Math.ceil(tt + 0.5), s1));
      clip(p1); ctx.beginPath(); ctx.moveTo(p1.X(TH0), p1.Y(0)); ctx.lineTo(p1.X(th), p1.Y(0)); ctx.lineTo(p1.X(th), p1.Y((th - TH0) * 1000 / st.g)); ctx.closePath(); ctx.fillStyle = t.figSoftAmber; ctx.fill();
      ln([[p1.X(TH0), p1.Y(0)], [p1.X(TH0 + st.g * zm / 1000), p1.Y(zm)]], t.figBlue, 2, [7, 4]);
      ln([[p1.X(th), p1.Y(0)], [p1.X(th), p1.Y(hn)], [p1.X(TH0 + st.g * hn / 1000), p1.Y(hn)], [p1.X(TH0 + st.g * zm / 1000), p1.Y(zm)]], t.figRed, 2.8); ctx.restore();
      tx('아침(파선)', p1.X(288) + 6, p1.Y(0.93 * zm), t.figBlue, 'left', true, 11); tx('지금(실선)', p1.X(288) + 6, p1.Y(0.93 * zm) + 16, t.figRed, 'left', true, 11);
      /* 2 기온 */
      var G = GD - st.g, t0 = TH0 - K0, tn = th - K0, lo = Math.floor(Math.min(t0 - G * zm / 1000, tn - GD * hn / 1000) - 1), hi = Math.ceil(thm(10) - K0 + 1), s2 = hi - lo > 30 ? 10 : hi - lo > 13 ? 5 : 2, p2 = panel(1, '기온과 높이(m)', '기온 (℃)', lo, hi, seq(lo, hi, s2));
      clip(p2); ln([[p2.X(t0), p2.Y(0)], [p2.X(t0 - G * zm / 1000), p2.Y(zm)]], t.figBlue, 2, [7, 4]);
      ln([[p2.X(tn), p2.Y(0)], [p2.X(tn - GD * hn / 1000), p2.Y(hn)], [p2.X(t0 - G * hn / 1000), p2.Y(hn)], [p2.X(t0 - G * zm / 1000), p2.Y(zm)]], t.figRed, 2.8); ctx.restore();
      tx('혼합층 안: 9.8 K/km', p2.x0 + pw - 6, p2.Y(0.93 * zm), t.figRed, 'right', true, 11);
      /* 3 시간 */
      var p3 = panel(2, '시간에 따른 높이(m)', '해 뜬 뒤 시간', 0, 10, [0, 2, 4, 6, 8, 10]), a = [], b = [], i, m = meet();
      for (i = 0; i <= 100; i++) { a.push([p3.X(i / 10), p3.Y(H(i / 10))]); b.push([p3.X(i / 10), p3.Y(lcl(i / 10))]); }
      clip(p3); ln(a, t.figRed, 2.8); ln(b, t.figGreen, 2.4, [3, 4]); ln([[p3.X(st.t), p3.y0], [p3.X(st.t), p3.y0 + ph]], t.figInk, 1.2, [5, 4]); ctx.restore();
      [[hn, t.figRed], [L, t.figGreen]].forEach(function (o) { if (o[0] <= zm) { ctx.beginPath(); ctx.arc(p3.X(st.t), p3.Y(o[0]), 4.5, 0, 7); ctx.fillStyle = o[1]; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.stroke(); } });
      tx('실선: 혼합층 꼭대기', p3.x0 + 6, p3.Y(0.93 * zm), t.figRed, 'left', true, 11); tx('점선: 상승 응결 고도', p3.x0 + 6, p3.Y(0.93 * zm) + 16, t.figGreen, 'left', true, 11);
      /* 구름의 밑면은 상승 응결 고도. 꺾인 자리와 점을 가리지 않게 앞의 두 칸에서 선과 떨어진 자리에 그린다 */
      if (cu) [p1, p2].forEach(function (p, k) { var fr = (p2.X(tn - GD * L / 1000) - p2.x0) / pw, cx = p.x0 + pw * (k ? (fr < 0.5 ? fr + 0.25 : 0.1) : 0.89), y = p.Y(L), r = small ? 8 : 9; ctx.beginPath(); ctx.moveTo(cx - 2.1 * r, y); ctx.arc(cx - 1.2 * r, y - 0.4 * r, 0.9 * r, Math.PI * 0.85, Math.PI * 1.6); ctx.arc(cx, y - r, 1.1 * r, Math.PI * 1.1, Math.PI * 1.9); ctx.arc(cx + 1.2 * r, y - 0.4 * r, 0.9 * r, Math.PI * 1.4, Math.PI * 0.15); ctx.closePath(); ctx.fillStyle = t.figPaper; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.6; ctx.stroke(); });
      rH.set(hn.toFixed(0) + ' m'); rT.set(th.toFixed(1) + ' K (아침의 바닥보다 ' + (th - TH0).toFixed(1) + ' K 높다)'); rG.set(tn.toFixed(1) + ' ℃'); rL.set(L > 0 ? L.toFixed(0) + ' m' : '0 m (지표가 포화)');
      var jump = st.g * hn / 1000 - (th - TH0); rJ.set(Math.max(0, jump).toFixed(1) + ' K');
      rC.set(fog ? '아침 지표가 이미 포화 — 이 모형의 범위 밖' : cu ? '생긴다(구름 표시)' : m === null ? '10시간 안에는 생기지 않는다' : '아직 생기지 않는다');
    }
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; acc = Math.min(10, acc + dt * 1.25); sT.set(acc.toFixed(1)); if (acc >= 10) stop(); });
    loop.pause(); api.onResize(draw); api.onTheme(draw); draw();
  }
});
