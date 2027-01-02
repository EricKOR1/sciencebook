/* 대기과학 2 ⑩ 이산화 탄소 띠의 날개와 로그.
   τ(ν) = τ₀ e^(−|ν−667|/l), l = 10.2 cm⁻¹, τ₀ = 7000·C/280. τ > 1 이면 성층권, 아니면 지표의 플랑크 곡선.
   ΔF = 2l[πB(Ts) − πB(T성)] ln(C/280), πB 는 667 cm⁻¹ 의 값 */
Sims.register('mj-co2-band-log', {
  title: '이산화 탄소 띠의 날개와 강제력',
  caption: '농도를 두 배씩 올리면서 τ = 1 인 가장자리가 몇 cm⁻¹ 씩 밀려나는지 재어 보자. 띠의 가운데는 처음부터 불투명한데도 나가는 장파는 계속 준다. 강제력 그래프를 로그 축으로 바꾸어 곡선의 꼴을 견주고, 성층권 온도를 지표 온도 가까이 올리면 강제력이 어떻게 되는지 확인하자. ' +
    '농도 막대는 두 배마다 여덟 칸으로 나뉜다. 단순화: 띠의 너비 l = 10.2 cm⁻¹ 과 가운데의 광학 두께 7000(280 ppm)은 모양을 어림한 도식용 값이다. 빛은 성층권이나 지표 두 곳에서만 떠난다고 보고, 수증기·구름과 겹치는 것과 성층권의 조정은 뺐다. 경험식은 실제 대기에 맞춘 것이라 두 온도를 바꾸어도 변하지 않는다.',
  init: function (api) {
    var ID = 'mj-co2-band-log', L = 10.2, N0 = 667, st = { i: 8, Ts: 288, Tq: 220, log: false };
    function B(n, T) { var h = 6.62607e-34, c = 2.99792458e8, k = 1.380649e-23, v = n * 100; return Math.PI * 2 * h * c * c * v * v * v / (Math.exp(h * c * v / (k * T)) - 1) * 100; }
    /* 막대의 눈금 i: 두 배마다 여덟 칸, 칸 사이는 고르다 — 280·315·350·385·420 … 560·630·700 … 으로 본문의 농도에 정확히 선다 */
    function conc(i) { var k = Math.floor(i / 8); return 280 * Math.pow(2, k) * (1 + (i - 8 * k) / 8); }
    function C() { return conc(st.i); }
    function edge(c) { return L * Math.log(7000 * c / 280); }
    function model(c) { return 2 * L * (B(N0, st.Ts) - B(N0, st.Tq)) * Math.log(c / 280); }
    function emp(c) { return 5.35 * Math.log(c / 280); }
    function sg(x, d) { var s = Math.abs(x).toFixed(d); return (+s === 0 ? '' : x < 0 ? '−' : '+') + s; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.25 : 0.72; }, label: '파수에 따른 광학 두께, 우주로 나가는 스펙트럼, 강제력과 농도의 그래프' });
    var ctx = cv.ctx;
    var rC = api.readout('농도 '), rE = api.readout('τ = 1 인 가장자리 '), rD = api.readout('280 ppm 때보다 밀려난 폭(한쪽) '), rM = api.readout('모형의 강제력 '), rP = api.readout('경험식 5.35 ln(C/C₀) ');
    var sC = api.slider({ id: ID + '-c', label: '이산화 탄소 농도', min: -16, max: 24, step: 1, value: st.i, format: function (v) { return conc(+v).toFixed(0) + ' ppm'; }, onInput: function (v) { st.i = +v; draw(); } });
    api.slider({ id: ID + '-s', label: '지표 온도', min: 260, max: 310, step: 1, value: st.Ts, format: function (v) { return v + ' K'; }, onInput: function (v) { st.Ts = +v; draw(); } });
    api.slider({ id: ID + '-q', label: '성층권 온도', min: 200, max: 288, step: 1, value: st.Tq, format: function (v) { return v + ' K'; }, onInput: function (v) { st.Tq = +v; draw(); } });
    var g = api.group();
    api.button('농도 절반', function () { st.i = Math.max(-16, st.i - 8); sC.set(st.i); draw(); }, { parent: g });
    api.button('농도 두 배', function () { st.i = Math.min(24, st.i + 8); sC.set(st.i); draw(); }, { parent: g, primary: true });
    var bl = api.button('농도 축을 로그로', function () { st.log = !st.log; bl.setAttribute('aria-pressed', String(st.log)); draw(); }, { toggle: true, pressed: false });
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, c = C(), i, E0 = edge(280), E1 = edge(c);
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      function tx(s, x, y, col, a, b, sz, bg) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = a || 'left'; ctx.strokeStyle = bg || t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(s, x, y); }
      function ln(a, col, lw, d) { ctx.beginPath(); a.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function box(r) { ctx.fillStyle = t.figPanel; ctx.fillRect(r.x, r.y, r.w, r.h); }
      function fr(r) { ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(r.x, r.y, r.w, r.h); }
      function hat(r, x1, x2, ya, yb) { /* ya(x), yb(x) 사이를 빗금 */ ctx.save(); ctx.beginPath(); var k; for (k = 0; k <= 12; k++) { var x = x1 + (x2 - x1) * k / 12; if (k) ctx.lineTo(x, ya(x)); else ctx.moveTo(x, ya(x)); } for (k = 12; k >= 0; k--) { x = x1 + (x2 - x1) * k / 12; ctx.lineTo(x, yb(x)); } ctx.closePath(); ctx.clip(); ctx.strokeStyle = t.figRed; ctx.lineWidth = 1.4; for (k = Math.min(x1, x2) - r.h; k < Math.max(x1, x2); k += 5) { ctx.beginPath(); ctx.moveTo(k, r.y + r.h); ctx.lineTo(k + r.h, r.y); ctx.stroke(); } ctx.restore(); }
      var hL = small ? (h - 3 * 74) / 3 : (h - 2 * 74) / 2, r1, r2, r3;
      if (small) { r1 = { x: 42, y: 30, w: w - 54, h: hL }; r2 = { x: 42, y: 30 + hL + 74, w: w - 54, h: hL }; r3 = { x: 42, y: 30 + 2 * (hL + 74), w: w - 54, h: hL }; }
      else { var W2 = Math.round(w * 0.54) - 46; r1 = { x: 46, y: 30, w: W2, h: hL }; r2 = { x: 46, y: 30 + hL + 74, w: W2, h: hL }; r3 = { x: 46 + W2 + 56, y: 30, w: w - W2 - 46 - 56 - 14, h: h - 74 }; }
      var X = function (n) { return r1.x + r1.w * (n - 540) / 260; }, nu = function (x) { return 540 + 260 * (x - r1.x) / r1.w; };
      /* ① τ */
      box(r1); var Y = function (q) { return r1.y + r1.h * (5 - Math.log10(q)) / 7; }, tau = function (n, k) { return 7000 * k / 280 * Math.exp(-Math.abs(n - N0) / L); };
      tx('광학 두께 τ (로그 눈금, 도식용 값)', r1.x - 34, r1.y - 15, t.figInk, 'left', true, 12, t.figPaper);
      [-2, 0, 2, 4].forEach(function (d) { ln([[r1.x, Y(Math.pow(10, d))], [r1.x + r1.w, Y(Math.pow(10, d))]], t.figLine, 0.6); tx({ '-2': '0.01', 0: '1', 2: '100', 4: '10⁴' }[d], r1.x - 6, Y(Math.pow(10, d)), t.figInk, 'right', false, 11, t.figPaper); });
      [-1, 1].forEach(function (s) { var a = X(N0 + s * E0), b = X(N0 + s * E1); if (Math.abs(a - b) > 0.5) hat(r1, Math.min(a, b), Math.max(a, b), function () { return r1.y; }, function () { return r1.y + r1.h; }); });
      function tri(k, col, lw, d) { ln([[X(540), Y(tau(540, k))], [X(N0), Y(tau(N0, k))], [X(800), Y(tau(800, k))]], col, lw, d); }
      ctx.save(); ctx.beginPath(); ctx.rect(r1.x, r1.y, r1.w, r1.h); ctx.clip(); tri(280, t.figMuted, 1.8, [6, 4]); tri(c, t.figBlue, 2.8); ctx.restore();
      ln([[r1.x, Y(1)], [r1.x + r1.w, Y(1)]], t.figInk, 1.4, [5, 4]); tx('τ = 1', X(N0), Y(1) - 10, t.figInk, 'center', true, 12);
      [-1, 1].forEach(function (s) { ctx.beginPath(); ctx.arc(X(N0 + s * E1), Y(1), 4.5, 0, 7); ctx.fillStyle = t.figBlue; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.1; ctx.stroke(); });
      tx('실선 ' + c.toFixed(0) + ' ppm', X(N0) - 5, Y(0.06), t.figBlue, 'right', true, 11); tx('파선 280 ppm', X(N0) + 5, Y(0.06), t.figMuted, 'left', false, 11); fr(r1);
      function nx(r) { for (i = 550; i <= 800; i += 50) { ln([[X(i), r.y + r.h], [X(i), r.y + r.h + 4]], t.figInk, 1); tx(String(i), X(i), r.y + r.h + 14, t.figInk, i === 800 ? 'right' : 'center', false, 11, t.figPaper); } tx('파수 (cm⁻¹)', r.x + r.w / 2, r.y + r.h + 31, t.figInk, 'center', false, 12, t.figPaper); }
      nx(r1);
      /* ② 나가는 스펙트럼 */
      box(r2); var Yb = function (v) { return r2.y + r2.h * (1 - v / 0.6); };
      tx('우주로 나가는 플럭스 (W/(m² cm⁻¹))', r2.x - 34, r2.y - 15, t.figInk, 'left', true, 12, t.figPaper);
      [0, 0.2, 0.4, 0.6].forEach(function (v) { ln([[r2.x, Yb(v)], [r2.x + r2.w, Yb(v)]], t.figLine, 0.6); tx(v ? v.toFixed(1) : '0', r2.x - 6, Yb(v), t.figInk, 'right', false, 11, t.figPaper); });
      [-1, 1].forEach(function (s) { var a = X(N0 + s * E0), b = X(N0 + s * E1); if (Math.abs(a - b) > 0.5) hat(r2, Math.min(a, b), Math.max(a, b), function (x) { return Yb(B(nu(x), st.Ts)); }, function (x) { return Yb(B(nu(x), st.Tq)); }); });
      function pl(T, col, lw, d) { var a = []; for (var k = 0; k <= 60; k++) a.push([X(540 + 260 * k / 60), Yb(B(540 + 260 * k / 60, T))]); ln(a, col, lw, d); }
      pl(st.Ts, t.figMuted, 1.2, [3, 3]); pl(st.Tq, t.figMuted, 1.2, [3, 3]);
      var p = []; for (i = 0; i <= 520; i++) { var n = 540 + i / 2, inb = Math.abs(n - N0) < E1; if (i && inb !== (Math.abs(n - 0.5 - N0) < E1)) { var ne = N0 + (n < N0 ? -E1 : E1); p.push([X(ne), Yb(B(ne, inb ? st.Ts : st.Tq))]); p.push([X(ne), Yb(B(ne, inb ? st.Tq : st.Ts))]); } p.push([X(n), Yb(B(n, inb ? st.Tq : st.Ts))]); } ln(p, t.figBlue, 2.6);
      var up = st.Ts >= st.Tq; tx('지표 ' + st.Ts + ' K', X(N0), Yb(B(N0, st.Ts)) + (up ? -11 : 13), t.figInk, 'center', false, 11); tx('성층권 ' + st.Tq + ' K', X(N0), Yb(B(N0, st.Tq)) + (up ? 13 : -11), t.figInk, 'center', false, 11); fr(r2); nx(r2);
      /* ③ 강제력 */
      box(r3); var ymin = -14, ymax = 20, Yf = function (v) { return r3.y + r3.h * (ymax - v) / (ymax - ymin); }, Xc = function (q) { return st.log ? r3.x + r3.w * Math.log(q / 70) / Math.log(32) : r3.x + r3.w * (q - 70) / 2170; };
      tx('강제력 ΔF (W/m², 280 ppm 기준)', r3.x - 34, r3.y - 15, t.figInk, 'left', true, 12, t.figPaper);
      for (i = -12; i <= 16; i += 4) { ln([[r3.x, Yf(i)], [r3.x + r3.w, Yf(i)]], i ? t.figLine : t.figInk, i ? 0.6 : 1.3); tx((i > 0 ? '+' : i < 0 ? '−' : '') + Math.abs(i), r3.x - 6, Yf(i), t.figInk, 'right', false, 11, t.figPaper); }
      (st.log ? [70, 140, 280, 560, 1120, 2240] : [280, 560, 1120, 1680, 2240]).forEach(function (q) { ln([[Xc(q), r3.y], [Xc(q), r3.y + r3.h]], t.figLine, 0.6); tx(String(q), Xc(q), r3.y + r3.h + 14, t.figInk, q === 2240 ? 'right' : 'center', false, 11, t.figPaper); });
      var a1 = [], a2 = []; for (i = 0; i <= 100; i++) { var q = 70 * Math.pow(32, i / 100); a1.push([Xc(q), Yf(model(q))]); a2.push([Xc(q), Yf(emp(q))]); }
      ctx.save(); ctx.beginPath(); ctx.rect(r3.x, r3.y, r3.w, r3.h); ctx.clip(); ln(a2, t.figMuted, 2, [6, 4]); ln(a1, t.figRed, 2.8); ctx.restore();
      ctx.beginPath(); ctx.arc(Xc(c), Yf(model(c)), 5.5, 0, 7); ctx.fillStyle = t.figRed; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.stroke();
      tx('실선: 이 모형', r3.x + r3.w - 8, r3.y + r3.h - 32, t.figRed, 'right', true, 12); tx('파선: 경험식', r3.x + r3.w - 8, r3.y + r3.h - 15, t.figMuted, 'right', false, 12);
      fr(r3); tx('농도 (ppm, ' + (st.log ? '로그' : '고른') + ' 눈금)', r3.x + r3.w / 2, r3.y + r3.h + 31, t.figInk, 'center', false, 12, t.figPaper);
      rC.set(c.toFixed(0) + ' ppm'); rE.set((N0 - E1).toFixed(1) + ', ' + (N0 + E1).toFixed(1) + ' cm⁻¹'); rD.set(sg(E1 - E0, 2) + ' cm⁻¹'); rM.set(sg(model(c), 2) + ' W/m²'); rP.set(sg(emp(c), 2) + ' W/m²');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
