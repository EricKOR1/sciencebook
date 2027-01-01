/* 대기과학 9 ④ 헬드–허우 순환.
   θeq = θeq(0) − Δθ (y/R)², θ = θ(0) − Ω²θ0 y⁴/(2 g Ht R²), Y = √(5 g Ht Δθ /(3Ω²θ0)), D = Δθ (Y/R)²/6.
   상층 바람: uM = ΩR sin²φ/cosφ, 줄인 식 Ω y²/R */
Sims.register('mj-held-hou-hadley', {
  title: '헬드–허우 순환 — 폭은 무엇이 정하는가',
  caption: '자전 속도, 계면의 높이, 가열의 남북 차를 하나씩 움직이며 순환의 가장자리 Y 가 어느 쪽으로 옮기는지 보자. 어느 값에서나 데워지는 넓이와 식는 넓이가 같고, 가장자리에서 두 온위가 이어진다. 오른쪽 그림에서는 적도를 떠난 공기가 각운동량을 지킬 때 얻는 서풍을 본다. ' +
    '단순화: 에디가 없고 적도에 대칭인 축 대칭 대기이며, 가장자리는 sin φ ≈ y/R, cos φ ≈ 1 로 줄인 식으로 구한다. 중력과 반지름은 지구의 값, θ₀ = 300 K 이다. 맞아떨어진 숫자보다 어느 것에 어떻게 기대는지를 읽는다.',
  init: function (api) {
    var ID = 'mj-held-hou-hadley', R = 6.371e6, g = 9.81, TH = 300, OM = 7.292e-5, st = { om: 1, H: 15, d: 60 };
    function calc() {
      var Om = OM * st.om, H = st.H * 1e3, Y = Math.sqrt(5 * g * H * st.d / (3 * Om * Om * TH));
      return { Om: Om, Y: Y, D: st.d * Math.pow(Y / R, 2) / 6, a2: st.d / (R * R), a4: Om * Om * TH / (2 * g * H * R * R), lat: Y / R * 180 / Math.PI };
    }
    function uM(Om, y) { var p = y / R; return Om * R * Math.pow(Math.sin(p), 2) / Math.cos(p); }
    function uA(Om, y) { return Om * y * y / R; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.58; }, label: '왼쪽은 적도에서의 거리에 따른 두 온위 곡선과 순환의 가장자리, 오른쪽은 각운동량을 지킨 상층 바람의 그래프' }), ctx = cv.ctx;
    var rY = api.readout('순환의 폭 Y '), rL = api.readout('가장자리의 위도 '), rD = api.readout('적도의 온위 차 D '), rU = api.readout('가장자리의 상층 바람 '), rM = api.readout('알림 ');
    api.slider({ id: ID + '-om', label: '자전 속도(지구의 배)', min: 0.4, max: 3, step: 0.1, value: st.om, format: function (v) { return (+v).toFixed(1) + '배'; }, onInput: function (v) { st.om = +v; draw(); } });
    api.slider({ id: ID + '-h', label: '계면 높이 Hₜ', min: 8, max: 20, step: 0.5, value: st.H, format: function (v) { return (+v).toFixed(1) + ' km'; }, onInput: function (v) { st.H = +v; draw(); } });
    api.slider({ id: ID + '-d', label: '가열의 남북 차 Δθ', min: 20, max: 100, step: 5, value: st.d, format: function (v) { return v + ' K'; }, onInput: function (v) { st.d = +v; draw(); } });
    function nice(m) { var p = Math.pow(10, Math.floor(Math.log(m) / Math.LN10)), q = m / p; return (q < 1.5 ? 0.2 : q < 3 ? 0.5 : q < 7 ? 1 : 2) * p; }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, s = w < 560, c = calc(), POLE = Math.PI / 2 * R, over = c.Y >= POLE;
      var xm = Math.min(10000, Math.max(4000, Math.ceil(c.Y * 1.2 / 1e6) * 1000)), i;
      function tx(str, x, y, col, a, b, sz, bg) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = a || 'left'; ctx.textBaseline = 'middle'; ctx.strokeStyle = bg || t.figPanel; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeText(str, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(str, x, y); }
      function ln(a, col, lw, d) { ctx.beginPath(); a.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      ctx.clearRect(0, 0, w, h);
      var pw = s ? w - 68 : Math.round(w * 0.5) - 70, ph = s ? Math.round(h / 2) - 104 : h - 108, B = [{ x: 46, y: 58 }, s ? { x: 46, y: Math.round(h / 2) + 54 } : { x: Math.round(w * 0.5) + 48, y: 58 }];
      function frame(b, y0, y1, title, yl) { /* 아래값 y0, 위값 y1 */
        b.X = function (v) { return b.x + pw * v / xm; }; b.Y = function (v) { return b.y + ph * (y1 - v) / (y1 - y0); };
        ctx.fillStyle = t.figPanel; ctx.fillRect(b.x, b.y, pw, ph);
        tx(title, b.x - 38, b.y - 46, t.figInk, 'left', true, 13, t.figPaper); tx(yl, b.x - 38, b.y - 27, t.figInk, 'left', false, 11, t.figPaper);
        var q = nice(y1 - y0), v; for (v = Math.ceil(y0 / q) * q; v <= y1 + 1e-9; v += q) { ln([[b.x, b.Y(v)], [b.x + pw, b.Y(v)]], t.figLine, 0.5); tx(String(Math.round(v * 10) / 10).replace('-', '−'), b.x - 5, b.Y(v), t.figInk, 'right', false, 11, t.figPaper); }
        var sx = xm > 6000 ? 2000 : 1000; for (v = 0; v <= xm; v += sx) { ln([[b.X(v), b.y], [b.X(v), b.y + ph]], t.figLine, 0.5); tx(String(v), b.X(v), b.y + ph + 12, t.figInk, 'center', false, 11, t.figPaper); }
        var sl = xm > 6000 ? 20 : 10; for (v = 0; v / 180 * Math.PI * R / 1e3 <= xm; v += sl) { var X = b.X(v / 180 * Math.PI * R / 1e3); ln([[X, b.y - 4], [X, b.y]], t.figInk, 1); tx(v + '°', X, b.y - 11, t.figMuted, 'center', false, 11, t.figPaper); }
        tx('적도에서의 거리 y (km), 위쪽 눈금은 위도', b.x + pw / 2, b.y + ph + 30, t.figInk, 'center', false, 11, t.figPaper);
        ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(b.x, b.y, pw, ph);
      }
      var A = B[0], C = B[1], Yk = c.Y / 1e3, te = function (y) { return -c.a2 * y * y * 1e6; }, th = function (y) { return y <= Yk ? -c.D - c.a4 * Math.pow(y * 1e3, 4) : te(y); };
      frame(A, te(xm) * 1.03, -te(xm) * 0.05, '온위', '순환이 없을 때의 적도 온위와의 차 (K)');
      function seg(f, a, b) { var o = [], k; for (k = 0; k <= 120; k++) { var y = a + (b - a) * k / 120; o.push([A.X(y), A.Y(f(y))]); } return o; }
      function fill(a, b, col, edge, dir) {
        ctx.save(); ctx.beginPath(); seg(te, a, b).concat(seg(th, b, a)).forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.clip();
        for (var k = -ph; k < pw + ph; k += 7) ln(dir > 0 ? [[A.x + k, A.y + ph], [A.x + k + ph, A.y]] : [[A.x + k, A.y], [A.x + k + ph, A.y + ph]], edge, 1.1); ctx.restore();
      }
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, pw, ph); ctx.clip();
      var yc = Yk / Math.sqrt(5); fill(0, yc, t.figSoftRed, t.figRed, 1); fill(yc, Yk, t.figSoftBlue, t.figBlue, -1);
      ln(seg(th, 0, xm), t.figBlue, 3); ln(seg(te, 0, xm), t.figRed, 2, [3, 4]); ctx.restore();
      var edgeIn = Yk <= xm, lx = A.x + 8;
      if (edgeIn) { ln([[A.X(Yk), A.y], [A.X(Yk), A.y + ph]], t.figInk, 1.4, [7, 4]); tx('Y', A.X(Yk) + (Yk > xm * 0.93 ? -9 : 9), A.y + 13, t.figInk, 'center', true, 14); }
      tx('실선 θ: 순환이 만든 온위', lx, A.y + ph - 62, t.figBlue, 'left', false, 11); tx('점선 θeq: 순환이 없을 때', lx, A.y + ph - 46, t.figRed, 'left', false, 11);
      tx('적도 쪽 빗금: 데워짐 · 가장자리 쪽 빗금: 식음', lx, A.y + ph - 29, t.figInk, 'left', false, 11); tx('두 넓이는 같다', lx, A.y + ph - 13, t.figInk, 'left', true, 12);
      var lim = Math.min(c.Y, 88 / 180 * Math.PI * R), ue = uM(c.Om, lim), top = Math.min(600, Math.max(60, Math.ceil(ue * 1.25 / 20) * 20));
      frame(C, 0, top, '각운동량을 지킨 상층 바람', '동서 바람 (m/s, 서풍이 양)');
      function us(f, b) { var o = [], k; for (k = 0; k <= 160; k++) { var y = b * k / 160; o.push([C.X(y / 1e3), C.Y(f(c.Om, y))]); } return o; }
      ctx.save(); ctx.beginPath(); ctx.rect(C.x, C.y, pw, ph); ctx.clip(); ln(us(uM, lim), t.figBlue, 3); ln(us(uA, Math.min(c.Y, xm * 1e3)), t.figViolet, 2, [3, 4]); ctx.restore();
      if (edgeIn) { ln([[C.X(Yk), C.y], [C.X(Yk), C.y + ph]], t.figInk, 1.4, [7, 4]); tx('Y', C.X(Yk) + (Yk > xm * 0.93 ? -9 : 9), C.y + 13, t.figInk, 'center', true, 14); }
      if (!over && ue <= top && edgeIn) { ctx.beginPath(); ctx.arc(C.X(Yk), C.Y(ue), 5, 0, 7); ctx.fillStyle = t.figBlue; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.stroke(); }
      tx('실선: ΩR sin²φ / cos φ', C.x + 8, C.y + 14, t.figBlue, 'left', false, 12); tx('점선: 줄인 식 Ωy²/R', C.x + 8, C.y + 31, t.figViolet, 'left', false, 12);
      rY.set(Math.round(Yk / 10) * 10 + ' km'); rL.set(over ? '극을 넘음' : c.lat.toFixed(1) + '°'); rD.set(c.D.toFixed(1) + ' K');
      rU.set(over ? '구할 수 없음' : '서풍 ' + ue.toFixed(0) + ' m/s (줄인 식 ' + uA(c.Om, c.Y).toFixed(0) + ')');
      rM.set(over ? '폭이 극까지의 거리를 넘었다 — 이 모형을 쓸 수 없다' : c.lat > 40 ? '적도 가까이로 줄인 식의 한계를 넘었다' : '줄인 식을 쓸 만한 범위');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
