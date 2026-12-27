/* 구조지질학 5 ⑨: 재결정 입도 → 차등 응력(고응력계 셋) → 변형 속도(본문 예제 13 의 흐름 법칙) */
Sims.register('mj-quartz-piezometer', {
  title: '석영 입도에서 응력과 변형 속도까지',
  caption: '재결정 입도와 온도를 정하고 고응력계를 바꿔 보자. 같은 입도라도 어느 식을 고르느냐에 따라 응력이 달라지고, 변형 속도는 응력의 네제곱으로 벌어진다. 온도 50 ℃ 의 차이도 속도를 몇 배로 바꾸므로 답은 자릿수로만 읽는다. ' +
    '단순화: 변형 속도는 본문의 식 10^−11.2 · f · σ⁴ · exp(−Q/RT), Q = 135 kJ/mol 하나로 셈했다. 계수의 불확실도와 다른 흐름 법칙은 넣지 않았다. 실험식은 입도 약 3~46 µm 에 맞춘 것이어서 그 밖은 늘려 쓴 값이다. 옛 이론식은 이 범위와 관계가 없다.',
  init: function (api) {
    var P = 'mj-quartz-piezometer-', st = { ld: Math.log10(20), T: 400, f: 150, m: 1 };
    var names = ['실험식', '실험식의 0.73배', '옛 이론식'];
    function sig(D, m) { return m === 2 ? 603 * Math.pow(D, -0.68) : Math.pow(Math.pow(10, 3.56) / D, 1 / 1.26) * (m === 1 ? 0.73 : 1); }
    function gsz(s, m) { return m === 2 ? Math.pow(603 / s, 1 / 0.68) : Math.pow(10, 3.56) * Math.pow(s / (m === 1 ? 0.73 : 1), -1.26); }
    function kT(T) { return Math.pow(10, -11.2) * st.f * Math.exp(-135000 / (8.314 * (T + 273))); }
    function rate(s, T) { return kT(T) * Math.pow(s, 4); }
    function sup(n) { return String(n).replace(/[-\d]/g, function (c) { return c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }); }
    function sci(v) { var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (m >= 9.95) { m = 1; e++; } return m.toFixed(1) + '×10' + sup(e); }
    function num(v) { return v >= 10 ? v.toFixed(0) : v.toFixed(1); }

    var cv = api.canvas({ aspect: function (w) { return w < 600 ? 1.75 : 0.56; }, label: '왼쪽은 차등 응력과 재결정 입도의 로그 그림, 오른쪽은 온도와 차등 응력 평면에 그린 변형 속도 등치선' });
    var ctx = cv.ctx;
    var rS = api.readout('차등 응력 '), rE = api.readout('변형 속도 '), rN = api.readout('알림 ');
    var gr = api.group(), btn = names.map(function (n, k) {
      return api.button(n, function () { st.m = k; btn.forEach(function (b, q) { b.setAttribute('aria-pressed', q === k ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: k === st.m, parent: gr });
    });
    api.slider({ id: P + 'd', label: '재결정 입도 D', min: Math.log10(5), max: 2, step: 0.001, value: st.ld, format: function (v) { return num(Math.pow(10, v)) + ' µm'; }, onInput: function (v) { st.ld = +v; draw(); } });
    api.slider({ id: P + 't', label: '변형 온도', min: 300, max: 600, step: 5, value: st.T, format: function (v) { return v + ' ℃'; }, onInput: function (v) { st.T = +v; draw(); } });
    api.slider({ id: P + 'f', label: '물의 퓨가시티 f', min: 50, max: 300, step: 5, value: st.f, format: function (v) { return v + ' MPa'; }, onInput: function (v) { st.f = +v; draw(); } });

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 600, k;
      var A = small ? { x: 48, y: 30, w: w - 64, h: h * 0.5 - 84 } : { x: 52, y: 34, w: w * 0.5 - 76, h: h - 88 };
      var B = small ? { x: 48, y: h * 0.5 + 30, w: w - 96, h: h * 0.5 - 84 } : { x: w * 0.5 + 48, y: 34, w: w * 0.5 - 94, h: h - 88 };
      var cols = [t.figBlue, t.figRed, t.figGreen], dash = [[], [10, 4], [3, 4]];
      var D = Math.pow(10, st.ld), s = sig(D, st.m), e = rate(s, st.T), lg = Math.log10;
      var l0 = lg(5), l1 = lg(500);
      var XS = function (v) { return A.x + (lg(v) - l0) / (l1 - l0) * A.w; }, YD = function (v) { return A.y + A.h - (lg(v) - lg(2)) / (lg(200) - lg(2)) * A.h; };
      var XT = function (v) { return B.x + (v - 300) / 300 * B.w; }, YS = function (v) { return B.y + B.h - (lg(v) - l0) / (l1 - l0) * B.h; };
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function txt(q, x, y, c, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = c; ctx.fillText(q, x, y); }
      function halo(q, x, y, c, al, b) { ctx.font = (b ? 'bold ' : '') + '12px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPanel; ctx.lineWidth = 4; ctx.strokeText(q, x, y); ctx.fillStyle = c; ctx.fillText(q, x, y); }
      function ln(x1, y1, x2, y2, c, wd, d) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = c; ctx.lineWidth = wd; ctx.setLineDash(d || []); ctx.stroke(); ctx.setLineDash([]); }
      function dot(x, y, c) { ctx.beginPath(); ctx.arc(x, y, 7.5, 0, 6.2832); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 2; ctx.stroke(); }
      [A, B].forEach(function (o) { ctx.fillStyle = t.figPanel; ctx.fillRect(o.x, o.y, o.w, o.h); });
      /* 왼쪽 */
      txt('고응력계', A.x, A.y - 15, t.figInk, 'left', true, 13);
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
      ctx.fillStyle = t.figSoftAmber; ctx.fillRect(A.x, YD(46), A.w, YD(3) - YD(46));
      [10, 100].forEach(function (v) { ln(XS(v), A.y, XS(v), A.y + A.h, t.figLine, 0.6); ln(A.x, YD(v), A.x + A.w, YD(v), t.figLine, 0.6); });
      for (k = 0; k < 3; k++) ln(XS(3), YD(gsz(3, k)), XS(900), YD(gsz(900, k)), cols[k], k === st.m ? 3.6 : 1.7, dash[k]);
      ln(A.x, YD(D), XS(s), YD(D), t.figInk, 1.2, [3, 3]); ln(XS(s), YD(D), XS(s), A.y + A.h, t.figInk, 1.2, [3, 3]);
      ctx.restore(); dot(XS(s), YD(D), cols[st.m]);
      halo('실험한 입도 3~46 µm', A.x + 6, YD(3) - 10, t.figInk);
      if (A.h > 200) names.forEach(function (n, q) { var y = A.y + 14 + q * 17; ln(A.x + A.w - 140, y, A.x + A.w - 112, y, cols[q], q === st.m ? 3.6 : 1.7, dash[q]); txt(n, A.x + A.w - 106, y, cols[q], 'left', q === st.m); });
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(A.x, A.y, A.w, A.h);
      [5, 10, 50, 100, 500].forEach(function (v) { ln(XS(v), A.y + A.h, XS(v), A.y + A.h + 5, t.figInk, 1.2); txt(String(v), XS(v), A.y + A.h + 14, t.figInk, 'center'); });
      [2, 5, 10, 20, 50, 100, 200].forEach(function (v) { ln(A.x - 5, YD(v), A.x, YD(v), t.figInk, 1.2); txt(String(v), A.x - 8, YD(v), t.figInk, 'right'); });
      txt('차등 응력 σ (MPa)', A.x + A.w / 2, A.y + A.h + 33, t.figInk, 'center');
      ctx.save(); ctx.translate(A.x - 40, A.y + A.h / 2); ctx.rotate(-Math.PI / 2); txt('입도 D (µm)', 0, 0, t.figInk, 'center'); ctx.restore();
      /* 오른쪽 */
      txt('변형 속도 등치선 (s⁻¹)', B.x, B.y - 15, t.figInk, 'left', true, 13);
      [350, 400, 450, 500, 550].forEach(function (v) { ln(XT(v), B.y, XT(v), B.y + B.h, t.figLine, 0.6); });
      [10, 100].forEach(function (v) { ln(B.x, YS(v), B.x + B.w, YS(v), t.figLine, 0.6); });
      ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y, B.w, B.h); ctx.clip();
      var labs = [];
      for (k = -16; k <= -10; k++) {
        ctx.beginPath(); for (var T = 300; T <= 600; T += 5) ctx[T === 300 ? 'moveTo' : 'lineTo'](XT(T), YS(Math.pow(Math.pow(10, k) / kT(T), 0.25)));
        ctx.strokeStyle = t.figViolet; ctx.lineWidth = 1.6; ctx.stroke();
        var se = Math.pow(Math.pow(10, k) / kT(600), 0.25), y = YS(se); if (se >= 5.4 && se <= 480) labs.push([k, B.x + B.w + 5, y, 'left']);
        else if (se < 5.4) { var TT = 300; while (TT < 600 && Math.pow(Math.pow(10, k) / kT(TT), 0.25) > 6.2) TT += 1; labs.push([k, XT(TT), YS(6.2), 'center']); }
      }
      ln(B.x, YS(s), XT(st.T), YS(s), t.figInk, 1.2, [3, 3]); ln(XT(st.T), YS(s), XT(st.T), B.y + B.h, t.figInk, 1.2, [3, 3]);
      ctx.restore(); labs.forEach(function (o) { if (o[3] === 'left') txt('10' + sup(o[0]), o[1], o[2], t.figViolet); else if (o[1] > B.x + 22) halo('10' + sup(o[0]), Math.min(o[1], B.x + B.w - 22), o[2], t.figViolet, 'center'); });
      dot(XT(st.T), YS(s), cols[st.m]);
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(B.x, B.y, B.w, B.h);
      [300, 400, 500, 600].forEach(function (v) { ln(XT(v), B.y + B.h, XT(v), B.y + B.h + 5, t.figInk, 1.2); txt(String(v), XT(v), B.y + B.h + 14, t.figInk, 'center'); });
      [5, 10, 50, 100, 500].forEach(function (v) { ln(B.x - 5, YS(v), B.x, YS(v), t.figInk, 1.2); txt(String(v), B.x - 8, YS(v), t.figInk, 'right'); });
      txt('변형 온도 (℃)', B.x + B.w / 2, B.y + B.h + 33, t.figInk, 'center');
      ctx.save(); ctx.translate(B.x - 38, B.y + B.h / 2); ctx.rotate(-Math.PI / 2); txt('차등 응력 σ (MPa)', 0, 0, t.figInk, 'center'); ctx.restore();

      rS.set(num(s) + ' MPa'); rE.set(sci(e) + ' s⁻¹');
      rN.set(st.m === 2 ? '이론식 — 실험 범위와 무관' : D > 46 || D < 3 ? '실험 범위 밖 — 늘려 쓴 값' : '실험한 입도 범위 안');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
