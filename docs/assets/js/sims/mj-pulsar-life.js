/* 천문·천체물리학 6 ⑤: 펄서의 일생. P² = P0² + 2 (B/3.2e15)² t, Ṗ = (B/3.2e15)²/P, Ė = 4π² I Ṗ/P³ (I = 1e38), t_c = P/2Ṗ, 꺼짐 B/P² < 1.7e7.
   자기장이 줄면 B = B0 exp(−t/td) 이고 P² = P0² + (B0/3.2e15)² td (1 − exp(−2t/td)) */
Sims.register('mj-pulsar-life', {
  title: '펄서의 일생 — 주기–주기 변화율 도표 위의 길',
  caption: '「늙게 하기」를 누르고 점이 어느 선을 따라가는지 보자. 태어날 때의 주기를 길게 잡으면 특성 나이와 실제 나이가 얼마나 벌어지는가? 자기장이 줄어들게 하면 길의 모양은 어떻게 바뀌는가? ' +
    '자기 쌍극자 복사만으로 느려진다고 본 본문의 식이다(I = 1.0×10³⁸ kg m², R = 10 km). 자기장의 감소는 지수 함수로 둔 가정이고, 전파가 꺼지는 경계도 대강의 어림이다. 재생은 실제 시간이 아니라 나이의 자릿수가 고르게 늘도록 빠르기를 바꾼다.',
  init: function (api) {
    var ID = 'mj-pulsar-life', YR = 3.156e7, K0 = 3.2e15, st = { p: Math.log10(20), b: 8.3, s: 4, td: 0 }, LG = Math.log10;
    function at(P0, B0, ty, td) {           /* ty, td: 년. td = 0 이면 자기장이 그대로 */
      var k = B0 / K0, t = ty * YR, T = td * YR, B = td ? B0 * Math.exp(-t / T) : B0;
      var P = Math.sqrt(P0 * P0 + (td ? k * k * T * (1 - Math.exp(-2 * t / T)) : 2 * k * k * t));
      var pd = (B / K0) * (B / K0) / P;
      return { P: P, pd: pd, B: B, E: 4 * Math.PI * Math.PI * 1e38 * pd / (P * P * P), tc: P / 2 / pd / YR, dead: B / P / P < 1.7e7 };
    }
    function age(s) { return Math.pow(10, s) - 1; }
    api.model = { at: at, age: age };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.12 : 0.62; }, label: '가로축 주기, 세로축 주기 변화율의 로그 도표. 자기장이 같은 선, 특성 나이가 같은 선, 전파가 꺼지는 경계와 펄서의 자취.' }), ctx = cv.ctx;
    var rP = api.readout('주기 '), rD = api.readout('주기 변화율 '), rE = api.readout('회전 에너지 손실률 '), rB = api.readout('지금의 자기장 '), rC = api.readout('특성 나이 P/2Ṗ '), rA = api.readout('실제 나이 '), rS = api.readout('상태 ');
    var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    function up(e) { return String(e).split('').map(function (c) { return SUP[c]; }).join(''); }
    function sci(v) { var e = Math.floor(LG(v)), m = v / Math.pow(10, e); if (m >= 9.95) { m = 1; e++; } return m.toFixed(1) + '×10' + up(e); }
    function yr(y) {
      if (!isFinite(y) || y >= 1e12) return y < 1e99 ? sci(y) + ' 년' : '아주 길다';
      if (y >= 1e8) return (y / 1e8).toPrecision(2) * 1 + '억 년'; if (y >= 9950) return (y / 1e4).toPrecision(2) * 1 + '만 년';
      return y < 1 && y > 0 ? y.toFixed(2) + '년' : (y >= 100 ? y.toPrecision(2) * 1 : Math.round(y)) + '년';
    }
    function per(P) { return P < 1 ? (P * 1000).toPrecision(3) * 1 + ' ms' : P.toPrecision(3) * 1 + ' s'; }
    var slP = api.slider({ id: ID + '-p', label: '태어날 때의 주기 P₀', min: LG(5), max: LG(200), step: 0.005, value: st.p, format: function (v) { return per(Math.pow(10, v) / 1000); }, onInput: function (v) { st.p = v; draw(); } });
    var slB = api.slider({ id: ID + '-b', label: '표면 자기장 B', min: 4, max: 11, step: 0.01, value: st.b, format: function (v) { return sci(Math.pow(10, v)) + ' T'; }, onInput: function (v) { st.b = v; draw(); } });
    var own = false, slT = api.slider({ id: ID + '-t', label: '나이', min: 0, max: 9, step: 0.01, value: st.s, format: function (v) { return yr(age(v)); }, onInput: function (v) { if (!own) { st.s = v; stop(); draw(); } } });
    function sync() { own = true; slT.set(st.s); own = false; }
    var g = api.group(), bp = api.button('늙게 하기', function () { if (run) { stop(); return; } if (st.s >= 9) st.s = 0; run = true; bp.textContent = '멈춤'; lp.play(); }, { primary: true, parent: g });
    var TD = [0, 1e6, 3e6, 1e7], TL = ['자기장이 그대로', '감쇠 시간 100만 년', '감쇠 시간 300만 년', '감쇠 시간 1000만 년'], bt = [];
    var g2 = api.group(); TD.forEach(function (v, i) { bt.push(api.button(TL[i], function () { st.td = v; mark(); draw(); }, { toggle: true, pressed: !i, parent: g2 })); });
    function mark() { bt.forEach(function (b, i) { b.setAttribute('aria-pressed', TD[i] === st.td ? 'true' : 'false'); }); }
    var run = false, lp = api.loop(function (dt) { st.s = Math.min(9, st.s + dt * 0.9); if (st.s >= 9) stop(); sync(); draw(); }); lp.pause();
    function stop() { run = false; bp.textContent = '늙게 하기'; if (lp) lp.pause(); }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, x0 = 50, x1 = w - (sm ? 12 : 78), y0 = 16, y1 = h - 42;
      var LX = [-3, 2], LY = [-22, -7];
      function X(l) { return x0 + (x1 - x0) * (l - LX[0]) / (LX[1] - LX[0]); } function Y(l) { return y1 - (y1 - y0) * (l - LY[0]) / (LY[1] - LY[0]); }
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = t.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle';
      function tx(s, x, y, c, al, b, z) { ctx.font = (b ? 'bold ' : '') + (z || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.lineJoin = 'round'; ctx.strokeStyle = t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function ln(p, c, lw, ds) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(ds || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      var e;
      for (e = -3; e <= 2; e++) { ln([[X(e), y0], [X(e), y1]], t.figLine, 0.6); tx(['0.001', '0.01', '0.1', '1', '10', '100'][e + 3], X(e), y1 + 12, t.figInk, e === 2 && sm ? 'right' : 'center', false, 11); }
      for (e = -22; e <= -7; e += 3) { ln([[x0, Y(e)], [x1, Y(e)]], t.figLine, 0.6); tx('10' + up(e), x0 - 5, Y(e), t.figInk, 'right', false, 11); }
      tx('자전 주기 (s)', (x0 + x1) / 2, h - 12, t.figInk, 'center'); ctx.save(); ctx.translate(9, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); tx('주기 변화율', 0, 0, t.figInk, 'center'); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
      var d0 = 2 * LG(1.7e7 / K0);
      ctx.beginPath(); ctx.moveTo(X(-3), Y(d0 - 9)); ctx.lineTo(X(2), Y(d0 + 6)); ctx.lineTo(X(2), Y(-60)); ctx.lineTo(X(-3), Y(-60)); ctx.closePath(); ctx.fillStyle = t.figSoftAmber; ctx.globalAlpha = 0.55; ctx.fill(); ctx.globalAlpha = 1;
      [4, 6, 8, 10].forEach(function (b) { var k = 2 * (b - LG(K0)); ln([[X(-3), Y(k + 3)], [X(2), Y(k - 2)]], t.figBlue, 1.1); });
      [3, 6, 9].forEach(function (a) { var k = -LG(2 * YR) - a; ln([[X(-3), Y(k - 3)], [X(2), Y(k + 2)]], t.figRed, 1.1, [7, 5]); });
      ln([[X(-3), Y(d0 - 9)], [X(2), Y(d0 + 6)]], t.figInk, 2.6, [2, 4]);
      [4, 6, 8, 10].forEach(function (b) { tx('10' + up(b) + ' T', X(-2.95), Y(2 * (b - LG(K0)) + 2.95) - 9, t.figBlue, 'left', false, 11); });
      tx('전파가 꺼지는 곳', X(1.9), Y(-20.3), t.figInk, 'right', true);
      var P0 = Math.pow(10, st.p) / 1000, B0 = Math.pow(10, st.b), pts = [], i, n = 260, q, seg = [[], []];
      for (i = 0; i <= n; i++) { q = at(P0, B0, age(st.s * i / n), st.td); var xy = [X(LG(q.P)), q.pd > 0 ? Math.min(Y(LG(q.pd)), 1e5) : 1e5]; if (seg[1].length || q.dead) { if (!seg[1].length && seg[0].length) seg[1].push(seg[0][seg[0].length - 1]); seg[1].push(xy); } else seg[0].push(xy); pts.push(xy); }
      if (seg[0].length > 1) ln(seg[0], t.figGreen, 3.2); if (seg[1].length > 1) ln(seg[1], t.figGreen, 2.4, [3, 4]);
      ctx.beginPath(); ctx.arc(pts[0][0], pts[0][1], 4.5, 0, 7); ctx.fillStyle = t.figPanel; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.restore();
      q = at(P0, B0, age(st.s), st.td); var xx = X(LG(q.P)), yyy = pts[n][1], off = xx > x1 || yyy > y1;
      if (!off) { ctx.beginPath(); ctx.arc(xx, yyy, 6.5, 0, 7); ctx.fillStyle = t.figGreen; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.6; ctx.stroke(); tx('지금', xx + (xx > x1 - 50 ? -12 : 12), yyy - 12, t.figInk, xx > x1 - 50 ? 'right' : 'left', true); }
      if (st.s > 0.3 && Math.abs(pts[0][1] - yyy) + Math.abs(pts[0][0] - xx) > 40 && pts[0][1] > y0) tx('탄생', pts[0][0] - 8, pts[0][1] + 15, t.figInk, pts[0][0] < x0 + 50 ? 'left' : 'right', false, 11);
      if (off) tx('지금의 자리는 도표 밖이다', x1 - 8, y0 + 14, t.figInk, 'right', true);
      [3, 6, 9].forEach(function (a, j) { var y = Y(-LG(2 * YR) - a + 2), l = ['1천 년', '백만 년', '십억 년'][j]; if (sm) tx(l, x1 - 6, y + 13, t.figRed, 'right', false, 11); else tx(l, x1 + 6, y, t.figRed, 'left', false, 12); });
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      rP.set(per(q.P)); rD.set(q.pd > 1e-40 ? sci(q.pd) : '거의 0'); rE.set(q.E > 1e-9 ? sci(q.E) + ' W' : '거의 0'); rB.set(q.B > 1 ? sci(q.B) + ' T' : '거의 0'); rC.set(yr(q.tc)); rA.set(yr(age(st.s)));
      rS.set(q.dead ? '전파가 꺼졌다' : '전파 펄서');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
