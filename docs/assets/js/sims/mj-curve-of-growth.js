/* 천문·천체물리학 3: 성장 곡선 걷기 — 보이트 윤곽의 흡수선과 등가 폭 */
Sims.register('mj-curve-of-growth', {
  title: '성장 곡선 걷기 — 원자가 늘 때 등가 폭은 얼마나 느는가',
  caption: '흡수하는 원자를 늘리며(log τ₀) 한 칸에서는 골의 모양을, 다른 칸에서는 성장 곡선 위의 자리를 견주어 보자. 얇을 때는 골이 깊어지며 등가 폭이 원자 수에 비례하고, 가운데가 막히면 거의 늘지 않다가, 날개가 막히면 다시 는다. ' +
    '「원자 2배」를 누르면 파선의 골이 겹쳐지고 등가 폭이 몇 배 되는지 나온다. ' +
    '밝은 배경 앞에 흡수만 하는 고른 기체 층이 있다고 본 모형(남는 빛 = e^(−τ), 파장 500 nm)이다. 실제 대기에서는 골의 바닥이 0 이 아니다. 보이트 매개변수와 도플러 너비는 서로 따로 바꾸게 했지만, 실제로는 감쇠 상수가 같으면 b 가 커질 때 보이트 매개변수가 작아진다.',
  init: function (api) {
    var st = { lt: 0.4, la: -1.5, b: 3, dbl: false };
    var SP = Math.sqrt(Math.PI), LAM = 5e5 /* pm */, C = 2.998e5 /* km/s */;
    // 파데예바 함수의 실수부: 훔리체크(1982) 네 구역 유리식
    function cm(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
    function cd(a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }
    function poly(c, z) { var r = [c[0], 0]; for (var i = 1; i < c.length; i++) { r = cm(r, z); r[0] += c[i]; } return r; }
    function voigt(y, x) {
      x = Math.abs(x);
      var t = [y, -x], s = x + y, u;
      if (s >= 15) return cd([t[0] * 0.5641896, t[1] * 0.5641896], [0.5 + t[0] * t[0] - t[1] * t[1], 2 * t[0] * t[1]])[0];
      u = cm(t, t);
      if (s >= 5.5) return cd(cm(t, [1.410474 + u[0] * 0.5641896, u[1] * 0.5641896]), poly([1, 3, 0.75], u))[0];
      if (y >= 0.195 * x - 0.176) return cd(poly([0.5642236, 3.778987, 11.96482, 20.20933, 16.4955], t), poly([1, 6.699398, 21.69274, 39.27121, 38.82363, 16.4955], t))[0];
      var n = cm(t, hornerAlt([36183.31, 3321.9905, 1540.787, 219.0313, 35.76683, 1.320522, 0.56419], u));
      var d = hornerAlt([32066.6, 24322.84, 9022.228, 2186.181, 364.2191, 61.57037, 1.841439, 1], u);
      var q = cd(n, d);
      return Math.exp(u[0]) * Math.cos(u[1]) - q[0];
    }
    function hornerAlt(c, u) { var r = [c[c.length - 1], 0]; for (var i = c.length - 2; i >= 0; i--) { r = cm(r, u); r = [c[i] - r[0], -r[1]]; } return r; }
    // 적분 격자: 0~10 은 고르게, 그 밖은 로그 간격
    var G = [], i; for (i = 0; i <= 1000; i++) G.push(i * 0.01); for (i = 1; i <= 1000; i++) G.push(10 * Math.pow(1000, i / 1000));
    var phi = [], phiA = null;
    function prep(a) { if (phiA === a) return; phiA = a; phi = G.map(function (u) { return voigt(a, u); }); }
    function W(t0) {   // W_λ/Δλ_D (지금의 a_V 로)
      var s = 0, p = 1 - Math.exp(-t0 * phi[0]), q;
      for (var k = 1; k < G.length; k++) { q = 1 - Math.exp(-t0 * phi[k]); s += (p + q) / 2 * (G[k] - G[k - 1]); p = q; }
      return 2 * (s + t0 * phiA / SP / G[G.length - 1]);
    }
    var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    function sup(e) { return String(e).replace('-', '⁻').replace(/[0-9]/g, function (d) { return SUP[+d]; }); }
    function sci(v) { var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (m >= 9.95) { m /= 10; e++; } return m.toFixed(1) + '×10' + sup(e); }
    function sig(v) { return v >= 99.95 ? v.toFixed(0) : v >= 9.995 ? v.toFixed(1) : v >= 0.9995 ? v.toFixed(2) : v.toFixed(3); }
    function neg(s) { return String(s).replace('-', '−'); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.52; }, label: '흡수선의 골과 성장 곡선' });
    var ctx = cv.ctx;
    var rT = api.readout('가운데의 광학 두께 τ₀ '), rW = api.readout('등가 폭 ÷ 도플러 너비 '), rP = api.readout('등가 폭 '), rS = api.readout('이 자리의 기울기 '), rN = api.readout('원자 수 × 진동자 세기, Nf '), rD = api.readout('원자를 2배로 하면 등가 폭은 ');
    api.slider({ id: 'mj-curve-of-growth-t', label: '원자 수: log τ₀', min: -1.5, max: 5.5, step: 0.01, value: st.lt, format: function (v) { return neg(v.toFixed(2)); }, onInput: function (v) { st.lt = v; draw(); } });
    api.slider({ id: 'mj-curve-of-growth-a', label: '보이트 매개변수', min: -3, max: -1, step: 0.01, value: st.la, format: function (v) { return Math.pow(10, v).toFixed(4); }, onInput: function (v) { st.la = v; draw(); } });
    api.slider({ id: 'mj-curve-of-growth-b', label: '도플러 너비 b', min: 1, max: 10, step: 0.1, value: st.b, format: function (v) { return v.toFixed(1) + ' km/s'; }, onInput: function (v) { st.b = v; draw(); } });
    api.button('원자 2배', function (b) { st.dbl = !st.dbl; b.setAttribute('aria-pressed', st.dbl ? 'true' : 'false'); draw(); }, { toggle: true });

    function draw() {
      var T = api.tokens(), w = cv.w, H = cv.h, nr = w < 560, a = Math.pow(10, st.la), t0 = Math.pow(10, st.lt), i;
      prep(a);
      var dD = LAM * st.b / C, w0 = W(t0), sl = (Math.log10(W(t0 * 1.02)) - Math.log10(W(t0 / 1.02))) / (2 * Math.log10(1.02)), w2 = W(2 * t0);
      rT.set(sig(t0)); rW.set(sig(w0)); rP.set(sig(w0 * dD) + ' pm'); rS.set(sl.toFixed(2)); rN.set(sci(t0 * st.b * 1e3 / (1.5e-6 * 5e-7)) + ' m⁻²'); rD.set(st.dbl ? (w2 / w0).toFixed(2) + '배' : '(단추를 눌러 보자)');
      ctx.clearRect(0, 0, w, H);
      var fs = nr ? 12 : 13; ctx.font = fs + 'px ' + T.fontBody; ctx.textBaseline = 'alphabetic'; ctx.setLineDash([]);
      var A = nr ? { x0: 40, x1: w - 10, y0: 28, y1: H * 0.42 } : { x0: 44, x1: w * 0.47, y0: 30, y1: H - 46 };
      var B = nr ? { x0: 40, x1: w - 10, y0: H * 0.42 + 72, y1: H - 42 } : { x0: w * 0.47 + 62, x1: w - 12, y0: 30, y1: H - 46 };
      function frame(P, title, xl) {
        ctx.fillStyle = T.figPanel; ctx.fillRect(P.x0, P.y0, P.x1 - P.x0, P.y1 - P.y0);
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText(title, P.x0 - 34, P.y0 - 11); ctx.textAlign = 'center'; ctx.fillText(xl, (P.x0 + P.x1) / 2, P.y1 + 34);
      }
      function axes(P) { ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(P.x0, P.y0); ctx.lineTo(P.x0, P.y1); ctx.lineTo(P.x1, P.y1); ctx.stroke(); }
      // 골: 가로축은 파장(pm) ±50 으로 고정
      var XM = 50;
      function XA(v) { return A.x0 + (v + XM) / (2 * XM) * (A.x1 - A.x0); }
      function YA(v) { return A.y1 - v / 1.1 * (A.y1 - A.y0); }
      frame(A, '남는 빛의 몫(연속 = 1)', '선 중심에서의 거리(pm)');
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      [0, 0.5, 1].forEach(function (v) { ctx.beginPath(); ctx.moveTo(A.x0, YA(v)); ctx.lineTo(A.x1, YA(v)); ctx.stroke(); ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.fillText(String(v), A.x0 - 6, YA(v) + 4); });
      [-50, -25, 0, 25, 50].forEach(function (v) { ctx.textAlign = 'center'; ctx.fillText(neg(v), XA(v) + (v === 50 ? -6 : 0), A.y1 + 16); });
      var n = Math.max(240, Math.round(A.x1 - A.x0)), P1 = [], P2 = [];
      for (i = 0; i <= n; i++) { var l = -XM + 2 * XM * i / n, ph = voigt(a, l / dD); P1.push([XA(l), YA(Math.exp(-t0 * ph))]); P2.push([XA(l), YA(Math.exp(-2 * t0 * ph))]); }
      function path(P) { ctx.beginPath(); P.forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); }
      ctx.save(); path([[A.x0, YA(1)]].concat(P1, [[A.x1, YA(1)]])); ctx.closePath(); ctx.fillStyle = T.figSoftBlue; ctx.fill(); ctx.clip();
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1; for (i = A.x0 - (A.y1 - A.y0); i < A.x1; i += 8) { ctx.beginPath(); ctx.moveTo(i, A.y1); ctx.lineTo(i + A.y1 - A.y0, A.y0); ctx.stroke(); }
      ctx.restore();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.4; path(P1); ctx.stroke();
      if (st.dbl) { ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); path(P2); ctx.stroke(); ctx.setLineDash([]); }
      axes(A);
      // 성장 곡선
      function XB(v) { return B.x0 + (v + 1.5) / 7.5 * (B.x1 - B.x0); }   // 2배한 자리까지 보이게 6.0 까지
      function YB(v) { return B.y1 - (v + 1.6) / 4.6 * (B.y1 - B.y0); }
      frame(B, 'log(등가 폭 ÷ 도플러 너비)', 'log τ₀ (τ₀ 은 원자 수 N 에 비례)');
      ctx.lineWidth = 1;
      for (i = -1; i <= 6; i++) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(XB(i), B.y0); ctx.lineTo(XB(i), B.y1); ctx.stroke(); ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.fillText(neg(i), XB(i) - (i === 6 ? 4 : 0), B.y1 + 16); }
      for (i = -1; i <= 3; i++) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(B.x0, YB(i)); ctx.lineTo(B.x1, YB(i)); ctx.stroke(); ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.fillText(neg(i), B.x0 - 6, YB(i) + 4); }
      var Q = []; for (i = 0; i <= 75; i++) { var lx = -1.5 + i * 0.1; Q.push([XB(lx), YB(Math.log10(W(Math.pow(10, lx))))]); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.4; path(Q); ctx.stroke();
      axes(B);
      var x = XB(st.lt), y = YB(Math.log10(w0));
      // 접선
      var k = -sl * (B.y1 - B.y0) / 4.6 / ((B.x1 - B.x0) / 7.5), dx = 42 / Math.sqrt(1 + k * k);
      ctx.save(); ctx.beginPath(); ctx.rect(B.x0, B.y0, B.x1 - B.x0, B.y1 - B.y0); ctx.clip();
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - dx, y - k * dx); ctx.lineTo(x + dx, y + k * dx); ctx.stroke(); ctx.restore();
      ctx.fillStyle = T.figBlue; ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.arc(x, y, 6, 0, 6.3); ctx.fill(); ctx.stroke();
      if (st.dbl) { ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(XB(st.lt + Math.log10(2)), YB(Math.log10(w2)), 5, 0, 6.3); ctx.fill(); ctx.stroke(); }
      var right = x > (B.x0 + B.x1) / 2;
      ctx.textAlign = right ? 'right' : 'left'; ctx.lineWidth = 4; ctx.strokeStyle = T.figPanel; var tx = '기울기 ' + sl.toFixed(2), xx = right ? x + 4 : x + 14, yy = right ? y + 36 : y + 30;
      ctx.strokeText(tx, xx, yy); ctx.fillStyle = T.figInk; ctx.fillText(tx, xx, yy);
    }
    api.onResize(draw); draw();
  },
});
