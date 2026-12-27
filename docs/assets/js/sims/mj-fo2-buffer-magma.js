/* 지구화학 2 ⑦·⑧: 산소 완충제 위의 마그마 — 온도와 ΔQFM 을 바꾸며 log f(O2) 와 용융체의 Fe3+/Fe2+ 를 본문 식 그대로 셈한다 */
Sims.register('mj-fo2-buffer-magma', {
  title: '산소 완충제 위의 마그마',
  caption: 'ΔQFM 을 그대로 두고 온도만 움직이면 점이 QFM 곡선과 나란한 점선을 따라 오르내린다. log f(O₂) 는 크게 변해도 철의 비는 그대로이다. 이번에는 [지금을 기준으로]를 누르고 ΔQFM 만 1 올려 철의 비가 기준의 몇 배가 되는지 본다. ' +
    '완충제는 본문 표의 계수로 1 bar 에서 셈했고, 1200 ℃ 위의 파선은 식을 맞춘 범위 밖으로 늘인 것이다. ' +
    '철의 비는 1200 ℃ 의 대표값 Fe³⁺/Fe²⁺ = 0.18 × 10^(0.20 ΔQFM) 하나를 모든 온도에 썼다. 실제로는 온도와 조성에 따라 조금 다르고, 본문 표의 범위(−2~+2) 밖은 늘여 셈한 값이다. 환경의 이름은 산화 상태가 닮았다는 뜻이지 그곳에서 왔다는 증명이 아니다.',
  init: function (api) {
    var BUF = [['HM', -25700, 14.56, 'figRed'], ['NNO', -24930, 9.36, 'figViolet'], ['QFM', -25100, 8.74, 'figInk'], ['IW', -27490, 6.70, 'figBlue']];
    var ENV = [[-4.5, -3.5, '달의 현무암', '달'], [-1, 0.5, '중앙 해령 현무암', '해령'], [0.5, 2, '섭입대 위의 화산암', '섭입대']];
    var TR = [800, 1400], YR = [-22, 0], st = { T: 1100, d: -0.5, ref: null };
    function buf(i, T) { return BUF[i][1] / (T + 273) + BUF[i][2]; }
    function logf(T, d) { return buf(2, T) + d; }
    function ratio(d) { return 0.18 * Math.pow(10, 0.2 * d); }
    function frac(d) { var r = ratio(d); return r / (1 + r); }
    function env(d) { var a = ENV.filter(function (e) { return d >= e[0] - 1e-9 && d <= e[1] + 1e-9; }).map(function (e) { return e[2]; }); return a.length ? a.join(' · ') : '본문 표의 범위 사이'; }
    function mns(v, n) { return v.toFixed(n).replace('-', '−'); }
    function sgn(v, n) { var r = v.toFixed(n); if (+r === 0) r = (0).toFixed(n); return (+r > 0 ? '+' : '') + r.replace('-', '−'); }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.5 : 0.56; },
      label: '온도 800~1400 ℃ 에 대한 log f(O₂) 도표에 완충제 HM, NNO, QFM, IW 의 곡선과 지금 마그마의 점이 있고, 옆에 ΔQFM 자와 전체 철 가운데 Fe³⁺ 의 몫을 나타낸 막대가 있다'
    });
    var ctx = cv.ctx;
    var rF = api.readout('log f(O₂) '), rR = api.readout('Fe³⁺/Fe²⁺ '), rA = api.readout('Fe³⁺/전체 철 '), rE = api.readout('산화 상태가 닮은 곳 '), rX = api.readout('기준에 견주면 ');
    api.slider({ id: 'mj-fo2-buffer-magma-t', label: '온도', min: 800, max: 1400, step: 10, value: st.T, format: function (v) { return v + ' ℃'; }, onInput: function (v) { st.T = v; draw(); } });
    api.slider({ id: 'mj-fo2-buffer-magma-d', label: 'ΔQFM', min: -5, max: 5, step: 0.1, value: st.d, format: function (v) { return sgn(+v, 1); }, onInput: function (v) { st.d = v; draw(); } });
    api.button('지금을 기준으로', function () { st.ref = { T: st.T, d: st.d }; draw(); }, { primary: true });
    api.button('기준 지우기', function () { st.ref = null; draw(); });

    function halo(s, x, y, font, col, bg) { ctx.font = font; ctx.lineJoin = 'round'; ctx.strokeStyle = bg; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, nar = w < 560, fb = t.fontBody, i, T;
      ctx.clearRect(0, 0, w, h);
      var x0 = nar ? 40 : 52, x1 = nar ? w - 40 : Math.round(w * 0.6) - 40, y0 = 12, y1 = (nar ? Math.round(h * 0.6) : h) - 42;
      var X = function (v) { return x0 + (v - TR[0]) / (TR[1] - TR[0]) * (x1 - x0); }, Y = function (v) { return y1 - (v - YR[0]) / (YR[1] - YR[0]) * (y1 - y0); };
      ctx.fillStyle = t.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      function curve(fn, a, b, col, lw, dash) { ctx.beginPath(); for (var j = 0; j <= 60; j++) { var q = a + (b - a) * j / 60; ctx[j ? 'lineTo' : 'moveTo'](X(q), Y(fn(q))); } ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); }
      ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      for (i = 0; i < 4; i++) {
        (function (i) { curve(function (q) { return buf(i, q); }, 800, 1200, t[BUF[i][3]], 2.2); curve(function (q) { return buf(i, q); }, 1200, 1400, t[BUF[i][3]], 1.7, [5, 4]); })(i);
        halo(BUF[i][0], x1 + 5, Y(buf(i, 1400)) + (i === 1 ? -4 : i === 2 ? 6 : 0), 'bold 12px ' + fb, t[BUF[i][3]], t.figPaper);
      }
      curve(function (q) { return logf(q, st.d); }, 800, 1400, t.figAmber, 2, [2, 4]);
      halo('산화된 짝이 안정한 쪽 ↑', X(815), y0 + 14, '11px ' + fb, t.figMuted, t.figPanel);
      ctx.textAlign = 'right'; halo('환원된 짝이 안정한 쪽 ↓', X(1385), y1 - 13, '11px ' + fb, t.figMuted, t.figPanel);
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      ctx.font = '12px ' + fb; ctx.fillStyle = t.figInk; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (T = 800; T <= 1400; T += 200) { ctx.beginPath(); ctx.moveTo(X(T), y1); ctx.lineTo(X(T), y1 + 4); ctx.stroke(); ctx.fillText(String(T), X(T), y1 + 7); }
      ctx.fillText('온도 (℃)', (x0 + x1) / 2, y1 + 23);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (i = -20; i <= 0; i += 5) { ctx.beginPath(); ctx.moveTo(x0 - 4, Y(i)); ctx.lineTo(x0, Y(i)); ctx.stroke(); ctx.fillText(mns(i, 0), x0 - 6, Y(i)); }
      ctx.save(); ctx.translate(9, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('log f(O₂) — 위가 산화', 0, 0); ctx.restore();
      /* QFM 에서 점까지 */
      var px = X(st.T), py = Y(logf(st.T, st.d)), pq = Y(buf(2, st.T));
      if (st.ref) { ctx.beginPath(); ctx.arc(X(st.ref.T), Y(logf(st.ref.T, st.ref.d)), 6, 0, 6.2832); ctx.fillStyle = t.figPanel; ctx.fill(); ctx.strokeStyle = t.figGreen; ctx.lineWidth = 2.2; ctx.stroke(); }
      ctx.strokeStyle = t.figAmber; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, pq); ctx.lineTo(px, py); ctx.stroke();
      ctx.beginPath(); ctx.arc(px, py, 6.5, 0, 6.2832); ctx.fillStyle = t.figAmber; ctx.fill(); ctx.strokeStyle = t.figPanel; ctx.lineWidth = 1.5; ctx.stroke();
      var right = st.T <= 1150; ctx.textAlign = right ? 'left' : 'right';
      halo('ΔQFM ' + sgn(st.d, 1), px + (right ? 12 : -12), py + (st.d >= 0 ? -12 : 13), 'bold 12px ' + fb, t.figInk, t.figPanel);

      /* 옆 칸: ΔQFM 자와 철의 막대 */
      var bx = nar ? 16 : Math.round(w * 0.6) + 26, bw = (nar ? w - 16 : w - 14) - bx, by = nar ? Math.round(h * 0.6) + 8 : 18;
      var S = function (d) { return bx + (d + 5) / 10 * bw; };
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = t.figInk; ctx.font = 'bold 12px ' + fb;
      ctx.fillText('ΔQFM 자 위의 자리', bx, by); var ry = by + 54;
      ENV.forEach(function (e, j) {
        ctx.fillStyle = t[['figSoftAmber', 'figSoftBlue', 'figSoftViolet'][j]]; ctx.fillRect(S(e[0]), ry - 13, S(e[1]) - S(e[0]), 26);
        ctx.strokeStyle = t[['figAmber', 'figBlue', 'figViolet'][j]]; ctx.lineWidth = 1.2; ctx.strokeRect(S(e[0]), ry - 13, S(e[1]) - S(e[0]), 26);
        ctx.fillStyle = t.figInk; ctx.font = '12px ' + fb; ctx.textAlign = 'center'; ctx.fillText(e[3], (S(e[0]) + S(e[1])) / 2, ry);
      });
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(S(-5), ry + 18); ctx.lineTo(S(5), ry + 18); ctx.stroke();
      ctx.font = '11px ' + fb;
      for (i = -5; i <= 5; i++) { ctx.beginPath(); ctx.moveTo(S(i), ry + 18); ctx.lineTo(S(i), ry + 22); ctx.stroke(); if (i % 2 === 0 || nar === false && bw > 260) ctx.fillText(sgn(i, 0), S(i), ry + 31); }
      ctx.fillStyle = t.figAmber; ctx.beginPath(); ctx.moveTo(S(st.d), ry - 15); ctx.lineTo(S(st.d) - 7, ry - 27); ctx.lineTo(S(st.d) + 7, ry - 27); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = t.figAmber; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(S(st.d), ry - 15); ctx.lineTo(S(st.d), ry + 18); ctx.stroke();
      if (st.ref) { ctx.strokeStyle = t.figGreen; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(S(st.ref.d), ry - 15); ctx.lineTo(S(st.ref.d), ry + 18); ctx.stroke(); ctx.setLineDash([]); }

      function bar(y, d, name, col) {
        var f = frac(d); ctx.fillStyle = t.figPanel; ctx.fillRect(bx, y, bw, 22); ctx.fillStyle = col; ctx.fillRect(bx, y, bw * f, 22);
        ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(bx, y, bw, 22); ctx.beginPath(); ctx.moveTo(bx + bw * f, y); ctx.lineTo(bx + bw * f, y + 22); ctx.stroke();
        ctx.textBaseline = 'middle'; ctx.font = '12px ' + fb; ctx.textAlign = 'left'; ctx.fillStyle = t.figInk; ctx.fillText(name, bx, y - 11);
        ctx.textAlign = 'center'; ctx.fillText('Fe²⁺', bx + bw * (1 + f) / 2, y + 11.5); if (bw * f > 34) halo('Fe³⁺', bx + bw * f / 2, y + 11.5, '12px ' + fb, t.figInk, t.figPanel);
      }
      var yb = ry + (nar ? 68 : 80); bar(yb, st.d, '용융체 속의 철 — 지금' + (Math.abs(st.d) > 2.0001 ? ' (표의 범위 밖, 늘여 셈함)' : ''), t.figRed);
      if (st.ref) bar(yb + (nar ? 48 : 56), st.ref.d, '기준: ' + st.ref.T + ' ℃, ΔQFM ' + sgn(st.ref.d, 1), t.figGreen);
      if (!nar) {
        var yn = yb + 118; ctx.textAlign = 'left'; ctx.font = '12px ' + fb; ctx.fillStyle = t.figMuted;
        ctx.fillText(logf(st.T, st.d) < buf(3, st.T) ? 'IW 선 아래 — 금속 철이 나오는 산화 상태' : logf(st.T, st.d) > buf(0, st.T) ? 'HM 선 위 — 적철석이 안정한 산화 상태' : 'IW 선과 HM 선 사이', bx, yn);
      }
      rF.set(mns(logf(st.T, st.d), 2)); rR.set(ratio(st.d).toFixed(3)); rA.set(frac(st.d).toFixed(2)); rE.set(env(st.d));
      if (!st.ref) rX.set('기준 없음');
      else rX.set('log f(O₂) ' + sgn(logf(st.T, st.d) - logf(st.ref.T, st.ref.d), 1) + ', Fe³⁺/Fe²⁺ ' + (ratio(st.d) / ratio(st.ref.d)).toFixed(2) + '배');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
