/* 천문·천체물리학 1 ⑥: 티끌을 지나온 별빛
   F_ν = πB_ν(T)(R⊙/d)²·10^(−0.4A_λ), A_λ/A_V = a(x) + b(x)/R_V (카델리·클레이턴·매시스 1989), E(B−V) = A_V/R_V
   B−V 와 V 는 본문의 영점(B 4060 Jy, V 3640 Jy)으로 셈한다. */
Sims.register('mj-dusty-starlight', {
  title: '티끌을 지나온 별빛 — 어두워지고 붉어진다',
  caption: '소광 A_V 를 키워 보자. 스펙트럼의 짧은 파장이 더 많이 깎이고, 색–등급도의 점은 오른쪽 아래로 밀린다. 그러나 Hα 선의 자리(세로선)는 움직이지 않는다 — 적색화는 적색 편이가 아니다. R_V 를 바꾸면 같은 A_V 에서 붉어지는 정도가 달라진다. 거리를 바꾸면 점이 위아래로만 움직인다. 별은 태양과 크기가 같은 흑체로, 소광은 평균 소광 곡선으로, 띠는 중심 파장 하나로 어림했다. 실제 별의 색은 흑체와 조금 다르다.',
  init: function (api) {
    var id = 'mj-dusty-starlight-', HC = 14388, st = { t: 7500, a: 1.5, r: 3.1, d: 200, rel: true }, T;
    function B(l, t) { return 2 * 6.626e-34 * 2.998e8 / Math.pow(l * 1e-6, 3) / (Math.exp(HC / l / t) - 1); }        // B_ν, l 은 μm
    function jy(l) { var q = 6.96e8 / (st.d * 3.086e16); return Math.PI * B(l, st.t) * q * q * 1e26; }
    function ext(l) {   // A_λ / A_V
      var x = 1 / l, a, b, y, p;
      if (x < 1.1) { p = Math.pow(x, 1.61); a = 0.574 * p; b = -0.527 * p; }
      else if (x <= 3.3) {
        y = x - 1.82;
        a = 1 + y * (0.17699 + y * (-0.50447 + y * (-0.02427 + y * (0.72085 + y * (0.01979 + y * (-0.77530 + y * 0.32999))))));
        b = y * (1.41338 + y * (2.28305 + y * (1.07233 + y * (-5.38434 + y * (-0.62251 + y * (5.30260 - y * 2.09002))))));
      } else { a = 1.752 - 0.316 * x - 0.104 / (Math.pow(x - 4.67, 2) + 0.341); b = -3.090 + 1.825 * x + 1.206 / (Math.pow(x - 4.62, 2) + 0.263); }
      return a + b / st.r;
    }
    function bv0(t) { return -2.5 * Math.log10(B(0.44, t) / 4060) + 2.5 * Math.log10(B(0.55, t) / 3640); }
    function num(v, n) { var s = Math.abs(v).toFixed(n); return (v < 0 && +s !== 0 ? '−' : '') + s; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.56; }, label: '왼쪽은 티끌 전과 후의 스펙트럼, 오른쪽은 색–등급도에서 별이 옮겨지는 화살표' }), ctx = cv.ctx;
    var rC = api.readout('B−V '), rE = api.readout('색초과 E(B−V) '), rA = api.readout('A_V '), rK = api.readout('A_K '), rM = api.readout('V 등급 '), rD = api.readout('소광을 무시한 거리 / 참 거리 ');
    function text(s, x, y, o) {
      o = o || {}; ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody; ctx.textAlign = o.a || 'left';
      if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = T.figPanel; ctx.strokeText(s, x, y); }
      ctx.fillStyle = o.c || T.figInk; ctx.fillText(s, x, y);
    }
    function seg(x1, y1, x2, y2, c, w, d) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.setLineDash(d || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
    function box(x0, y0, x1, y1) { ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0); }
    function curve(f, c, w, d) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.setLineDash(d || []); ctx.beginPath(); for (var i = 0; i <= 220; i++) { var q = f(i / 220); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.setLineDash([]); }
    function sup(n) { return String(n).replace(/-/g, '⁻').replace(/\d/g, function (k) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+k]; }); }
    function spectrum(x0, y0, x1, y1) {
      var X = function (l) { return x0 + (l - 0.3) / 2.2 * (x1 - x0); }, L = function (f) { return 0.3 + 2.2 * f; };
      var after = function (l) { return jy(l) * Math.pow(10, -0.4 * st.a * ext(l)); }, m0 = 0, m1 = 0, i;
      for (i = 0; i <= 440; i++) { m0 = Math.max(m0, jy(L(i / 440))); m1 = Math.max(m1, after(L(i / 440))); }
      var ex = Math.floor(Math.log10(m0 * 1.02)), u = Math.pow(10, ex), room = 1 / (1 - 64 / (y1 - y0)), top = (st.rel ? 1 : m0 / u) * room, ymax = top / room * 1.02;
      var Y = function (v) { return y1 - v / top * (y1 - y0); };
      box(x0, y0, x1, y1);
      [0.5, 1, 1.5, 2, 2.5].forEach(function (l) { seg(X(l), y1, X(l), y1 + 4, T.figLine, 1); text(String(l), X(l), y1 + 17, { a: 'center', c: T.figMuted }); });
      var stp = st.rel ? 0.25 : ymax > 6 ? 2 : ymax > 3 ? 1 : ymax > 1.5 ? 0.5 : 0.25;
      for (i = 0; i * stp <= ymax; i++) { seg(x0 - 4, Y(i * stp), x0, Y(i * stp), T.figLine, 1); text(String(+(i * stp).toFixed(2)), x0 - 7, Y(i * stp) + 4, { a: 'right', c: T.figMuted }); }
      text('파장 (μm)', (x0 + x1) / 2, y1 + 34, { a: 'center' });
      text(st.rel ? '플럭스 밀도 (저마다 봉우리 = 1)' : '플럭스 밀도 (×10' + sup(ex) + ' Jy)', x0 - 30, y0 - 10, { b: true });
      [['B', 0.44], ['V', 0.55], ['K', 2.19]].forEach(function (b) { seg(X(b[1]), y0 + 18, X(b[1]), y1, T.figLine, 1, [2, 3]); text(b[0], X(b[1]), y0 + 14, { a: 'center', b: true, c: T.figMuted }); });
      seg(X(0.6563), y0 + 28, X(0.6563), y1, T.figGreen, 1.8); text(x1 - x0 < 300 ? 'Hα 선의 자리는 그대로' : 'Hα 656.3 nm — 자리는 그대로', X(0.6563) + 6, y0 + 38, { c: T.figGreen, halo: true });
      curve(function (f) { var l = L(f); return [X(l), Y(st.rel ? jy(l) / m0 : jy(l) / u)]; }, T.figBlue, 2, [6, 5]);
      curve(function (f) { var l = L(f); return [X(l), Y(st.rel ? after(l) / m1 : after(l) / u)]; }, T.figRed, 2.8);
      var xl = x1 - 76; seg(xl, y0 + 34, xl + 26, y0 + 34, T.figBlue, 2, [6, 5]); text('티끌 전', xl + 31, y0 + 38, { halo: true }); seg(xl, y0 + 51, xl + 26, y0 + 51, T.figRed, 2.8); text('티끌 후', xl + 31, y0 + 55, { halo: true });
    }
    function cmd(x0, y0, x1, y1) {
      var X = function (c) { return x0 + (c + 0.5) / 4.5 * (x1 - x0); }, Y = function (m) { return y0 + m / 28 * (y1 - y0); };
      box(x0, y0, x1, y1); var i;
      for (i = 0; i <= 4; i++) { seg(X(i), y1, X(i), y1 + 4, T.figLine, 1); text(String(i), X(i), y1 + 17, { a: 'center', c: T.figMuted }); }
      for (i = 0; i <= 28; i += 4) { seg(x0 - 4, Y(i), x0, Y(i), T.figLine, 1); text(String(i), x0 - 7, Y(i) + 4, { a: 'right', c: T.figMuted }); }
      text('B − V (오른쪽이 붉다)', (x0 + x1) / 2, y1 + 34, { a: 'center' }); text('V 등급 (위가 밝다)', x0 - 24, y0 - 10, { b: true });
      var mv = function (t) { var q = 6.96e8 / (st.d * 3.086e16); return -2.5 * Math.log10(Math.PI * B(0.55, t) * q * q * 1e26 / 3640); };
      curve(function (f) { var t = 3500 * Math.pow(30000 / 3500, f); return [X(bv0(t)), Y(mv(t))]; }, T.figLine, 1.6);
      var c0 = bv0(st.t), v0 = mv(st.t), E = st.a / st.r, p = [X(c0), Y(v0)], q = [X(c0 + E), Y(v0 + st.a)], an = Math.atan2(q[1] - p[1], q[0] - p[0]), len = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (len > 12) { var ex = q[0] - 6 * Math.cos(an), ey = q[1] - 6 * Math.sin(an); seg(p[0], p[1], ex, ey, T.figInk, 2); ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 9 * Math.cos(an - 0.42), ey - 9 * Math.sin(an - 0.42)); ctx.lineTo(ex - 9 * Math.cos(an + 0.42), ey - 9 * Math.sin(an + 0.42)); ctx.fill(); }
      ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p[0], p[1], 5.5, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figBlue; ctx.stroke();
      ctx.beginPath(); ctx.arc(q[0], q[1], 5.5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke();
      text('본래', p[0] + 10, p[1] + (p[1] < y0 + 20 ? 14 : -6), { halo: true });
      if (len > 12) { var rt = q[0] > x1 - 70; text('티끌 뒤', q[0] + (rt ? -10 : 10), q[1] + 13, { halo: true, a: rt ? 'right' : 'left' }); }
      text('가는 선: 같은 거리·크기의 흑체들', x1 - 8, y0 + 16, { a: 'right', c: T.figMuted, halo: true });
      return { c: c0 + E, v: v0 + st.a, E: E };
    }
    function draw() {
      T = api.tokens(); var w = cv.w, h = cv.h, nar = w < 560, s; ctx.clearRect(0, 0, w, h);
      if (nar) { spectrum(36, 26, w - 8, h * 0.5 - 46); s = cmd(36, h * 0.5 + 26, w - 8, h - 44); }
      else { spectrum(40, 28, w * 0.55, h - 44); s = cmd(w * 0.55 + 48, 28, w - 10, h - 44); }
      rC.set(num(s.c, 2)); rE.set(num(s.E, 2)); rA.set(num(st.a, 2) + ' 등급'); rK.set(num(st.a * ext(2.19), 2) + ' 등급'); rM.set(num(s.v, 2)); rD.set(num(Math.pow(10, st.a / 5), 2));
    }
    api.slider({ id: id + 't', label: '별의 온도', min: 3500, max: 30000, step: 1, value: st.t, format: function (v) { return Math.round(v) + ' K'; }, onInput: function (v) { st.t = v; draw(); } });
    api.slider({ id: id + 'a', label: '소광 A_V', min: 0, max: 6, step: 0.005, value: st.a, format: function (v) { return v.toFixed(2) + ' 등급'; }, onInput: function (v) { st.a = v; draw(); } });
    api.slider({ id: id + 'r', label: '티끌의 성질 R_V', min: 2.5, max: 5.5, step: 0.1, value: st.r, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.r = v; draw(); } });
    api.slider({ id: id + 'd', label: '거리', min: 1, max: 3.4771, step: 0.0001, value: Math.log10(st.d), format: function (v) { return Number(Math.pow(10, v).toPrecision(3)) + ' pc'; }, onInput: function (v) { st.d = Math.pow(10, v); draw(); } });
    var b = api.button('세로 눈금: 모양 견주기', function () { st.rel = !st.rel; b.textContent = st.rel ? '세로 눈금: 모양 견주기' : '세로 눈금: 받은 빛 그대로'; draw(); }, {});
    api.onResize(draw); draw();
  }
});
