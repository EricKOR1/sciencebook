/* 해양학 4 ⑭ 스톰멜 두 상자 모형.
   q = k(αΔT − βΔS),  k = 21 Sv / 1.8e-3,  d(ΔS)/dt = (2/V)(S0 Fw − |q| ΔS),  V = 1e17 m³(상자마다), S0 = 35, β = 7.6e-4 */
Sims.register('mj-stommel-two-box', {
  title: '스톰멜 두 상자 모형 — 지나온 길이 정하는 순환',
  caption: '담수 수송을 「천천히 늘리기」로 접히는 점 너머까지 올린 뒤 「천천히 줄이기」로 되돌려 보자. 같은 담수 수송인데 돌아온 곳이 다르다(상태가 옮겨 가는 데 시간이 걸려, 접히는 점을 조금 지난 뒤에 떨어진다). 처음 염분 차만 바꾸어 다시 시작해도 다른 평형에 이른다. ' +
    '단순화: 두 상자의 수온 차는 대기가 붙들어 일정하고, 상자마다 부피 10¹⁷ m³ 이며 안은 고르게 섞인다. 바람·섞임·지형이 없다. 수온은 열팽창 계수 1.5×10⁻⁴ /K, 고위도 4 ℃ 로 놓고 나타낸 값이다. 원리를 보는 모형이며 여기 나오는 문턱은 실제 바다의 문턱이 아니고, 예보에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-stommel-two-box', YR = 3.156e7, V = 1e17, S0 = 35, BS = 7.6e-4, K = 21e6 / 1.8e-3, SPAN = 3000;
    var st = { Fw: 0.23, a: 1.8e-3, s0: 0.5 }, dS = st.s0, tm = 0, hist = [], ramp = 0, trail = [];
    function q(d) { return K * (st.a - BS * d) / 1e6; }                      // Sv
    function step(dt) { dS += (2 / V) * (S0 * st.Fw * 1e6 - Math.abs(q(dS)) * 1e6 * dS) * dt * YR; if (dS < 0) dS = 0; tm += dt; }
    function rate() { return (2 / V) * (S0 * st.Fw - Math.abs(q(dS)) * dS) * 1e6 * YR; }   // 1년에 변하는 염분 차
    function log() { hist.push([tm, q(dS)]); while (hist.length && hist[0][0] < tm - SPAN) hist.shift(); var z = trail[trail.length - 1], Q = q(dS); if (!z || Math.abs(z[0] - st.Fw) > 0.0008 || Math.abs(z[1] - Q) > 0.08) trail.push([st.Fw, Q]); if (trail.length > 3000) trail.shift(); }
    function advance(y) { for (var i = 0; i < y; i++) { if (ramp) { var f = Math.round((st.Fw + ramp * 1e-5) * 1e6) / 1e6; if (f >= 0.6 || f <= 0) { f = Math.min(0.6, Math.max(0, f)); ramp = 0; } st.Fw = f; } step(1); if (i % 10 === 9) log(); } if (ramp || y) sF.input.value = st.Fw; }
    function restart() { dS = st.s0; tm = 0; hist = []; trail = []; ramp = 0; log(); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.35 : 0.72; }, label: '두 상자와 순환의 방향, 시간에 따른 순환의 세기, 담수 수송에 따른 평형의 갈래 도표' }), ctx = cv.ctx;
    var rQ = api.readout('순환 q '), rS = api.readout('염분 차 '), rF = api.readout('담수 수송 '), rC = api.readout('접히는 점 '), rN = api.readout('상태 ');
    function mn(v, n) { var s = v.toFixed(n); if (+s === 0) s = (0).toFixed(n); return s.replace('-', '−'); }
    var loop = api.loop(function (dt) {
      advance(Math.max(10, Math.round(dt * (ramp ? 6000 : 500) / 10) * 10)); sync(); draw();
      if (!ramp && Math.abs(rate()) < 1e-6 && tm >= SPAN) loop.pause();
    });
    loop.pause();
    function go() { if (api.reduced) { if (ramp) { var g = 0; while (ramp && g++ < 1000) advance(100); } advance(SPAN); sync(); draw(); } else { loop.play(); draw(); } }
    function sync() { var o = sF.input.parentNode.querySelector('output'); if (o) o.textContent = st.Fw.toFixed(2) + ' Sv'; }
    var sF = api.slider({ id: ID + '-f', label: '담수 수송 Fw', min: 0, max: 0.6, step: 0.01, value: st.Fw, format: function (v) { return (+v).toFixed(2) + ' Sv'; }, onInput: function (v) { st.Fw = +v; ramp = 0; go(); } });
    sF.input.step = 'any';
    api.slider({ id: ID + '-a', label: '수온이 만드는 밀도 차 α·ΔT', min: 0.5, max: 3, step: 0.1, value: 1.8, format: function (v) { return (+v).toFixed(1) + '×10⁻³'; }, onInput: function (v) { st.a = +v * 1e-3; trail = []; go(); } });
    api.slider({ id: ID + '-s', label: '처음 염분 차 ΔS', min: 0, max: 5, step: 0.1, value: st.s0, format: function (v) { return (+v).toFixed(1); }, onInput: function (v) { st.s0 = +v; restart(); go(); } });
    var G = api.group();
    api.button('천천히 늘리기', function () { ramp = 1; go(); }, { parent: G, primary: true });
    api.button('천천히 줄이기', function () { ramp = -1; go(); }, { parent: G });
    api.button('멈추기·이어 가기', function () { if (loop.playing) loop.pause(); else go(); draw(); }, { parent: G });
    api.button('처음 염분 차에서 다시 시작', function () { restart(); go(); }, { parent: G });
    api.button('예제 17로', function () { set(1.8, 0.23, 0.5); }, { parent: G });
    function set(a, f, s) { st.a = a * 1e-3; st.Fw = f; st.s0 = s; [['-a', a], ['-f', f], ['-s', s]].forEach(function (p) { var e = api.root.querySelector('#' + ID + p[0]); e.value = p[1]; }); api.root.querySelector('label[for=' + ID + '-a] output').textContent = a.toFixed(1) + '×10⁻³'; api.root.querySelector('label[for=' + ID + '-s] output').textContent = s.toFixed(1); sync(); restart(); go(); }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, s = w < 560, Q = q(dS), q0 = K * st.a / 1e6, k = BS * S0 / (st.a * q0), Fc = 0.25 / k, i;
      function tx(str, x, y, col, a, b, sz, bg) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = a || 'left'; ctx.textBaseline = 'middle'; ctx.strokeStyle = bg || t.figPanel; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeText(str, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(str, x, y); }
      function ln(a, col, lw, d) { if (a.length < 2) return; ctx.beginPath(); a.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); ctx.setLineDash([]); }
      function arr(x0, y0, x1, y1, col, lw) { var an = Math.atan2(y1 - y0, x1 - x0), r = 7 + lw * 1.2, c = Math.cos(an), n = Math.sin(an); ln([[x0, y0], [x1 - r * 0.8 * c, y1 - r * 0.8 * n]], col, lw); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - r * c + r * 0.55 * n, y1 - r * n - r * 0.55 * c); ctx.lineTo(x1 - r * c - r * 0.55 * n, y1 - r * n + r * 0.55 * c); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      function dot(x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.6; ctx.stroke(); }
      ctx.clearRect(0, 0, w, h);
      /* 두 상자 */
      var cw = s ? w : Math.round(w * 0.48), bh = s ? h * 0.27 : h * 0.44, bw = Math.min(140, (cw - 76) / 2), x1 = 6, x2 = cw - bw - 6, y0 = 44, hh = bh - 54;
      [[x1, '저위도', t.figSoftRed, 4 + st.a / 1.5e-4, S0 + dS / 2], [x2, '고위도', t.figSoftBlue, 4, S0 - dS / 2]].forEach(function (b) {
        ctx.fillStyle = b[2]; ctx.fillRect(b[0], y0, bw, hh); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.6; ctx.strokeRect(b[0], y0, bw, hh);
        tx(b[1], b[0] + bw / 2, y0 + hh * 0.2, t.figInk, 'center', true, 14, b[2]); tx('수온 ' + b[3].toFixed(1) + ' ℃', b[0] + bw / 2, y0 + hh * 0.48, t.figInk, 'center', false, 12, b[2]); tx('염분 ' + b[4].toFixed(2), b[0] + bw / 2, y0 + hh * 0.68, t.figInk, 'center', false, 12, b[2]);
      });
      var g0 = x1 + bw + 3, g1 = x2 - 3, lw = Math.min(14, 1.5 + Math.abs(Q) * 0.45), yt = y0 + hh * 0.2, yb = y0 + hh * 0.82, col = Q >= 0 ? t.figRed : t.figBlue;
      if (Math.abs(Q) > 0.02) { if (Q > 0) { arr(g0, yt, g1, yt, col, lw); arr(g1, yb, g0, yb, col, lw); } else { arr(g1, yt, g0, yt, col, lw); arr(g0, yb, g1, yb, col, lw); } }
      tx(mn(Q, 1) + ' Sv', (g0 + g1) / 2, (yt + yb) / 2, t.figInk, 'center', true, 13, t.figPaper);
      if (st.Fw > 0.004) arr(x1 + bw * 0.6, 28, x2 + bw * 0.4, 28, t.figTeal, 1.5 + st.Fw * 8); tx('대기의 담수 수송 ' + st.Fw.toFixed(2) + ' Sv', cw / 2, 11, t.figTeal, 'center', false, 12, t.figPaper);
      tx(Q > 0.02 ? '고위도에서 가라앉는다' : Q < -0.02 ? '저위도에서 가라앉는다(거꾸로 도는 순환)' : '거의 멎음', cw / 2, y0 + hh + 16, t.figInk, 'center', true, 12, t.figPaper);
      var LO = -15, HI = 40, TK = [-10, 0, 10, 20, 30, 40];
      function frame(b, title, xl) { b.Y = function (v) { return b.y + b.h * (HI - v) / (HI - LO); }; ctx.fillStyle = t.figPanel; ctx.fillRect(b.x, b.y, b.w, b.h); tx(title, b.x - 30, b.y - 14, t.figInk, 'left', true, 12, t.figPaper); TK.forEach(function (v) { ln([[b.x, b.Y(v)], [b.x + b.w, b.Y(v)]], v ? t.figLine : t.figInk, v ? 0.5 : 1.2); tx(mn(v, 0), b.x - 6, b.Y(v), t.figInk, 'right', false, 11, t.figPaper); }); tx(xl, b.x + b.w / 2, b.y + b.h + 30, t.figInk, 'center', false, 12, t.figPaper); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(b.x, b.y, b.w, b.h); }
      /* 시간 */
      var T = s ? { x: 34, y: h * 0.27 + 34, w: w - 46, h: h * 0.3 - 74 } : { x: 34, y: h * 0.44 + 46, w: cw - 46, h: h * 0.56 - 90 }, t0 = Math.max(0, tm - SPAN); frame(T, '순환 q (Sv)', '시간 (년)');
      T.X = function (v) { return T.x + T.w * (v - t0) / SPAN; };
      for (i = Math.ceil(t0 / 1000) * 1000; i <= t0 + SPAN + 1; i += 1000) { ln([[T.X(i), T.y], [T.X(i), T.y + T.h]], t.figLine, 0.5); tx(String(i), Math.min(T.X(i), T.x + T.w - 8), T.y + T.h + 12, t.figInk, 'center', false, 11, t.figPaper); }
      ln(hist.map(function (p) { return [T.X(p[0]), T.Y(p[1])]; }), t.figGreen, 2.6); dot(T.X(tm), T.Y(Q), 5, t.figGreen);
      /* 갈래 도표 */
      var D = s ? { x: 34, y: h * 0.57 + 30, w: w - 46, h: h * 0.43 - 74 } : { x: cw + 40, y: 44, w: w - cw - 50, h: h - 88 }; frame(D, '평형의 갈래 q (Sv)', '담수 수송 Fw (Sv)');
      D.X = function (v) { return D.x + D.w * v / 0.6; };
      for (i = 0; i <= 6; i++) { ln([[D.X(i / 10), D.y], [D.X(i / 10), D.y + D.h]], t.figLine, 0.5); tx((i / 10).toFixed(1), D.X(i / 10), D.y + D.h + 12, t.figInk, 'center', false, 11, t.figPaper); }
      var up = [], md = [], lo = [], j, F; for (j = 0; j <= 100; j++) { F = Fc * (1 - Math.pow(1 - j / 100, 2)); var r = Math.sqrt(Math.max(0, 1 - 4 * k * F)); up.push([D.X(F), D.Y(q0 * (1 + r) / 2)]); md.push([D.X(F), D.Y(q0 * (1 - r) / 2)]); F = 0.6 * j / 100; lo.push([D.X(F), D.Y(q0 * (1 - Math.sqrt(1 + 4 * k * F)) / 2)]); }
      ctx.save(); ctx.beginPath(); ctx.rect(D.x, D.y, D.w, D.h); ctx.clip(); ln(up, t.figRed, 3); ln(md, t.figMuted, 2.2, [3, 4]); ln(lo, t.figBlue, 3); ln(trail.map(function (p) { return [D.X(p[0]), D.Y(p[1])]; }), t.figGreen, 1.8); ctx.restore();
      dot(D.X(st.Fw), D.Y(Q), 6, t.figGreen);
      tx('실선: 안정 · 점선: 불안정', D.x + D.w - 8, D.y + 14, t.figInk, 'right', false, 11); tx('점: 지금 상태, 가는 선: 지나온 길', D.x + D.w - 8, D.y + 30, t.figInk, 'right', false, 11);
      tx('위: 고위도 침강', D.x + D.w - 8, D.Y(0) - 11, t.figMuted, 'right', false, 11); tx('아래: 저위도 침강', D.x + D.w - 8, D.Y(-13), t.figMuted, 'right', false, 11);
      rQ.set(mn(Q, 1) + ' Sv'); rS.set(dS.toFixed(2)); rF.set(st.Fw.toFixed(2) + ' Sv'); rC.set(Fc > 0.6 ? '0.60 Sv 너머' : Fc.toFixed(2) + ' Sv');
      rN.set(ramp ? (ramp > 0 ? '담수를 천천히 늘리는 중' : '담수를 천천히 줄이는 중') : Math.abs(rate()) < 2e-5 ? '평형에 이름' : '평형으로 가는 중');
    }
    restart(); advance(SPAN); sync(); api.onResize(draw); api.onTheme(draw); draw();
  }
});
