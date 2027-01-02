/* 대기과학 2 ⑧·⑨ 회색 대기의 복사–대류 평형 기둥.
   복사 평형: σT⁴ = F₀(1+τ)/2, 지표면 σTs⁴ = F₀(2+τs)/2, τ = τs e^(−z/Hv).
   복사–대류 평형: 계면 z_t 에서 온도가 이어지고 F↑(z_t) = F₀(2+τ_t)/2. 그 아래는 T = T(z_t) + Γ(z_t − z) */
Sims.register('mj-gray-column-rce', {
  title: '회색 대기의 복사–대류 평형 기둥',
  caption: '「대류」를 끄고 켜며 지표 온도와 지표의 장부가 어떻게 달라지는지 보자. 그다음 광학 두께를 두 배씩 늘리면서 방출 고도와 대류권 계면이 어디로 옮겨 가는지, 온실 기체의 규모 높이를 키우면 복사 평형의 곡선이 얼마나 완만해지는지 살펴보자. ' +
    '단순화: 장파의 흡수가 파장과 상관없는 회색 대기이고, 햇빛은 모두 지표가 흡수한다. 수증기·구름의 되먹임과 오존 가열이 없고, 대류권의 감률은 조절 막대의 값으로 고르다. 지금의 지구와 가까운 값이 나오는 것은 광학 두께를 골랐기 때문이므로, 크기보다 변하는 방향을 읽는다.',
  init: function (api) {
    var ID = 'mj-gray-column-rce', SIG = 5.67e-8, ZM = 20;
    var st = { ts: 8, F: 240, G: 6.5, H: 2, on: true };
    function tau(z) { return st.ts * Math.exp(-z / st.H); }
    function Tre(z) { return Math.pow(st.F / 2 * (1 + tau(z)) / SIG, 0.25); }
    function up(zt) { /* 지표에서 z_t 까지 F↑ 를 적분 */
      var T0 = Tre(zt) + st.G * zt, F = SIG * Math.pow(T0, 4), n = 300, dz = zt / n, i, S;
      for (i = 0; i < n; i++) { S = SIG * Math.pow(T0 - st.G * (i + 0.5) * dz, 4); F = S + (F - S) * Math.exp(tau((i + 1) * dz) - tau(i * dz)); }
      return F;
    }
    function down(zt) { /* 계면에서 지표까지 F↓ */
      var T0 = Tre(zt) + st.G * zt, F = st.F * tau(zt) / 2, n = 600, dz = zt / n, i, S;
      for (i = n - 1; i >= 0; i--) { S = SIG * Math.pow(T0 - st.G * (i + 0.5) * dz, 4); F = S + (F - S) * Math.exp(tau((i + 1) * dz) - tau(i * dz)); }
      return F;
    }
    function res(z) { return up(z) - st.F * (2 + tau(z)) / 2; }
    function solve() {
      var a = 0.01, b = 0.01, m, i;
      while (res(b) <= 0 && b < 60) { a = b; b += 0.25; }
      for (i = 0; i < 40; i++) { m = (a + b) / 2; if (res(m) > 0) b = m; else a = m; }
      return (a + b) / 2;
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.66; }, label: '회색 대기의 기온–높이 그림. 복사 평형과 복사–대류 평형의 두 곡선, 대류권 계면, 유효 방출 고도와 지표의 에너지 장부.' });
    var ctx = cv.ctx;
    var rT = api.readout('지표 온도 '), rZ = api.readout('대류권 계면 '), rE = api.readout('유효 방출 고도(σT⁴ = F₀) '), rQ = api.readout('지표에서 대류가 나르는 플럭스 ');
    api.slider({ id: ID + '-t', label: '지표까지의 광학 두께', min: 1, max: 16, step: 0.5, value: st.ts, format: function (v) { return (+v).toFixed(1); }, onInput: function (v) { st.ts = +v; draw(); } });
    api.slider({ id: ID + '-f', label: '흡수한 태양 복사 F₀', min: 200, max: 280, step: 2, value: st.F, format: function (v) { return v + ' W/m²'; }, onInput: function (v) { st.F = +v; draw(); } });
    api.slider({ id: ID + '-g', label: '대류권의 감률', min: 5, max: 9.8, step: 0.1, value: st.G, format: function (v) { return (+v).toFixed(1) + ' K/km'; }, onInput: function (v) { st.G = +v; draw(); } });
    api.slider({ id: ID + '-h', label: '온실 기체의 규모 높이', min: 1.5, max: 8, step: 0.1, value: st.H, format: function (v) { return (+v).toFixed(1) + ' km'; }, onInput: function (v) { st.H = +v; draw(); } });
    var bt = api.button('대류 켜짐', function () { st.on = !st.on; bt.setAttribute('aria-pressed', String(st.on)); bt.textContent = st.on ? '대류 켜짐' : '대류 꺼짐'; draw(); }, { toggle: true, pressed: true, primary: true });
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, zt = solve(), T0 = Tre(zt) + st.G * zt, Te = Math.pow(st.F / SIG, 0.25);
      var Tg = Math.pow(st.F / 2 * (2 + st.ts) / SIG, 0.25), ze = st.on ? (T0 - Te) / st.G : st.H * Math.log(st.ts), i;
      if (st.on && ze > zt) ze = st.H * Math.log(st.ts);
      ZM = Math.max(ze, st.on ? zt : 0) > 18.5 ? 30 : 20;
      var Ts = st.on ? T0 : Tg, back = st.on ? down(zt) : st.F * st.ts / 2, emit = SIG * Math.pow(Ts, 4), Q = st.F + back - emit;
      if (!st.on) Q = 0;
      function Tc(z) { return z < zt ? T0 - st.G * z : Tre(z); }
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      function tx(s, x, y, c, a, b, sz, bg) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = a || 'left'; ctx.strokeStyle = bg || t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function ln(a, c, lw, d) { ctx.beginPath(); a.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      var PL = 44, PT = 30, PW = small ? w - PL - 12 : Math.round(w * 0.63) - PL, PH = small ? Math.round(h * 0.60) - PT - 44 : h - PT - 48;
      var X = function (T) { return PL + PW * (T - 190) / 345; }, Y = function (z) { return PT + PH * (1 - z / ZM); };
      tx('기온의 연직 분포', 8, 13, t.figInk, 'left', true, 13, t.figPaper);
      ctx.fillStyle = t.figPanel; ctx.fillRect(PL, PT, PW, PH);
      for (i = 0; i <= ZM; i += 5) { ln([[PL, Y(i)], [PL + PW, Y(i)]], t.figLine, 0.6); tx(String(i), PL - 6, Y(i), t.figInk, 'right', false, 11, t.figPaper); }
      for (i = 200; i <= 500; i += 50) { ln([[X(i), PT], [X(i), PT + PH]], t.figLine, 0.6); tx(String(i), X(i), PT + PH + 12, t.figInk, 'center', false, 11, t.figPaper); }
      tx('기온 (K)', PL + PW / 2, PT + PH + 30, t.figInk, 'center', false, 12, t.figPaper); tx('높이 (km)', PL, PT + PH + 30, t.figInk, 'left', false, 12, t.figPaper);
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(PL, PT, PW, PH);
      ctx.save(); ctx.beginPath(); ctx.rect(PL, PT, PW, PH + 8); ctx.clip();
      var a = [], b = []; for (i = 0; i <= 400; i++) { var z = ZM * i / 400; a.push([X(Tre(z)), Y(z)]); }
      b.push([X(T0), Y(0)]); b.push([X(Tre(zt)), Y(zt)]); for (i = 0; i <= 400; i++) if (ZM * i / 400 > zt) b.push([X(Tre(ZM * i / 400)), Y(ZM * i / 400)]);
      if (st.on) { ln(b, t.figBlue, 5); ln(a, t.figRed, 1.8, [6, 4]); } else { ln(b, t.figBlue, 1.6, [6, 4]); ln(a, t.figRed, 4); }
      ctx.restore();
      if (st.on && zt < ZM) { ln([[PL, Y(zt)], [PL + PW, Y(zt)]], t.figInk, 1.3, [7, 4]); tx('대류권 계면 ' + zt.toFixed(1) + ' km', PL + PW - 6, Y(zt) - 10, t.figInk, 'right', true, 12); }
      ln([[X(Te), Y(0)], [X(Te), Y(ze)]], t.figGreen, 1.3, [3, 3]); ctx.beginPath(); ctx.arc(X(Te), Y(ze), 5.5, 0, 7); ctx.fillStyle = t.figGreen; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.stroke();
      var dy = ze < 3.5 ? 62 : Math.abs(ze - zt) < 1.8 && st.on ? -14 : 13;
      tx('유효 방출 고도 ' + ze.toFixed(1) + ' km', X(Te) + 62, Y(ze) - dy, t.figGreen, 'left', true, 12);
      ln([[X(Te) + 7, Y(ze) - (dy > 20 ? 7 : 2)], [X(Te) + 58, Y(ze) - dy + 1]], t.figGreen, 1);
      ctx.beginPath(); ctx.arc(X(Tg), Y(0), 5.5, 0, 7); ctx.fillStyle = t.figPanel; ctx.fill(); ctx.strokeStyle = t.figRed; ctx.lineWidth = 2.2; ctx.stroke();
      var lx = Math.min(X(Tg) + 9, PL + PW - 68); var ly = lx < X(Tg) + 9 ? 16 : 0; /* 오른쪽 끝에 붙으면 점과 겹치지 않게 올린다 */ tx('복사만일 때', lx, Y(0) - 25 - ly, t.figRed, 'left', false, 11); tx('지표면 ' + Tg.toFixed(0) + ' K', lx, Y(0) - 10 - ly, t.figRed, 'left', false, 11);
      tx(st.on ? '굵은 선: 복사–대류 평형' : '굵은 선: 복사 평형(대류 없음)', PL + PW - 6, PT + 14, st.on ? t.figBlue : t.figRed, 'right', true, 12);
      tx(st.on ? '파선: 복사 평형' : '파선: 복사–대류 평형', PL + PW - 6, PT + 31, st.on ? t.figRed : t.figBlue, 'right', false, 12);
      /* 지표의 장부 */
      var BL = small ? 44 : PL + PW + 52, BT = small ? PT + PH + 84 : 62, BW = w - BL - 12, BH = h - BT - 30, mx = 1500, it = [['햇빛', st.F, 1], ['역복사', back, 1], ['장파 방출', emit, 0], ['대류', Q, 0]];
      mx = Math.max(st.F + back, 800) * 1.06; tx('지표의 장부 (W/m²)', small ? 8 : BL - 30, BT - 32, t.figInk, 'left', true, 13, t.figPaper);
      var yb = BT + BH, k = BH / mx, bw = Math.min(64, BW * 0.3), xa = BL + BW * 0.25, xb = BL + BW * 0.75;
      ln([[BL, yb], [BL + BW, yb]], t.figInk, 1.5);
      function bar(x, items, head) { var y = yb; items.forEach(function (q) { if (q[1] < 0.5) return; var hh = q[1] * k; ctx.fillStyle = q[2]; ctx.fillRect(x - bw / 2, y - hh, bw, hh); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(x - bw / 2, y - hh, bw, hh); tx(hh > 32 ? q[0] : q[0] + ' ' + q[1].toFixed(0), x, y - hh / 2 - (hh > 32 ? 7 : 0), t.figInk, 'center', false, 11, q[2]); if (hh > 32) tx(q[1].toFixed(0), x, y - hh / 2 + 8, t.figInk, 'center', true, 12, q[2]); y -= hh; }); tx(head, x, yb + 14, t.figInk, 'center', true, 12, t.figPaper); }
      bar(xa, [['햇빛', st.F, t.figSoftAmber], ['역복사', back, t.figSoftRed]], '들어옴'); bar(xb, [['장파 방출', emit, t.figSoftRed], ['대류', Q, t.figSoftTeal]], '나감');
      rT.set(Ts.toFixed(1) + ' K'); rZ.set(st.on ? zt.toFixed(1) + ' km' : '없음(대류 꺼짐)'); rE.set(ze.toFixed(1) + ' km (' + Te.toFixed(0) + ' K)'); rQ.set(Q.toFixed(0) + ' W/m²');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
