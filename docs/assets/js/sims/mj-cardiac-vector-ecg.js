/* 동물생리학 7 ④ 심장 벡터와 심전도: 이마 면의 심장 쌍극자 벡터 M(t) 가 그리는 P·QRS·T 고리를 유도 축(Ⅰ 0°, Ⅱ 60°, Ⅲ 120°, aVF 90°, 아래가 + 각)에 사영해 네 유도의 파형을 그린다 */
Sims.register('mj-cardiac-vector-ecg', {
  title: '심장 벡터와 심전도 — 쌍극자의 사영',
  caption: '왼쪽은 이마 면(보는 사람의 오른쪽이 몸의 왼쪽, 아래쪽이 + 각)에서 심장 쌍극자 벡터의 끝이 한 박동 동안 그리는 P 고리(주황)·QRS 고리(빨강)·T 고리(청록)이고, 오른쪽은 그 벡터를 각 유도 축에 사영한 파형 V = M·L̂ 이다. 평균 QRS 축과 크기, 방실 지연, QT 간격을 바꾸며 어느 유도에서 QRS 가 크게 솟고 어느 유도에서 평평해지는지, 그리고 매 순간 Ⅰ + Ⅲ = Ⅱ 가 성립하는지 확인해 보자. 읽기 값의 유도별 크기는 평균 QRS 벡터의 사영 M cos(θ − 유도 각)이다. 단순화: QRS 고리는 평균 축을 중심으로 시계 방향으로 100° 쓸고 지나가는 대칭 고리, P 축은 +50°, T 축은 QRS 축과 같은 방향으로 두었고, aVF 는 사지 유도와 같은 척도로 맞추었다(본문 예제 4 의 가정). 심방 전도 0.04 s, 히스–푸르키네 전도 0.03 s, QRS 0.09 s 로 고정했다.',
  init: function (api) {
    var DEF = { th: 50, M: 1.2, av: 0.10, qt: 0.40 };
    var st = { th: DEF.th, M: DEF.M, av: DEF.av, qt: DEF.qt, t: 0.3 };
    var LEADS = [['Ⅰ', 0], ['Ⅱ', 60], ['Ⅲ', 120], ['aVF', 90]];
    var TW = 1.1, P0 = 0.10;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.52; }, label: '심장 벡터 고리와 네 유도의 심전도' });
    var ctx = cv.ctx;
    var rAx = api.readout('평균 QRS 축 ');
    var rL = api.readout('평균 QRS 벡터의 사영 (mV) ');
    var rE = api.readout('지금 순간 ');
    var rI = api.readout('간격 ');

    var g1 = api.group();
    var sTh = api.slider({ parent: g1, id: 'mj-cardiac-vector-ecg-axis', label: '평균 QRS 축 θ (°)', min: -90, max: 180, step: 0.5, value: st.th,
      format: function (v) { return fm(v, 1) + '°'; }, onInput: function (v) { st.th = v; refresh(); } });
    var sM = api.slider({ parent: g1, id: 'mj-cardiac-vector-ecg-mag', label: '벡터 크기 (mV)', min: 0.3, max: 2.0, step: 0.05, value: st.M,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.M = v; refresh(); } });
    var g2 = api.group();
    var sAv = api.slider({ parent: g2, id: 'mj-cardiac-vector-ecg-av', label: '방실 지연 (s)', min: 0.05, max: 0.30, step: 0.01, value: st.av,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.av = v; refresh(); } });
    var sQt = api.slider({ parent: g2, id: 'mj-cardiac-vector-ecg-qt', label: 'QT 간격 (s)', min: 0.30, max: 0.55, step: 0.01, value: st.qt,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.qt = v; refresh(); } });
    var g3 = api.group();
    var bPlay = api.button('재생', function () { if (anim.playing) { anim.pause(); bPlay.textContent = '재생'; } else { anim.play(); bPlay.textContent = '멈춤'; } }, { parent: g3, primary: true });
    api.button('QRS 정점으로', function () { st.t = tq() + 0.045; refresh(); }, { parent: g3 });
    api.button('처음 값으로', function () { sTh.set(DEF.th); sM.set(DEF.M); sAv.set(DEF.av); sQt.set(DEF.qt); st.t = 0.3; refresh(); }, { parent: g3 });

    function fm(v, n) { var s = v.toFixed(n); return v < 0 ? s.replace('-', '−') : s; }
    function rad(d) { return d * Math.PI / 180; }
    function tq() { return P0 + 0.04 + st.av + 0.03; }
    // 순간 벡터 (mV) — 화면 좌표와 같게 x 오른쪽(몸의 왼쪽), y 아래
    function vec(t) {
      var x = 0, y = 0, s, m, a;
      s = (t - P0) / 0.08;
      if (s > 0 && s < 1) { m = 0.15 * Math.sin(Math.PI * s); a = rad(50); x += m * Math.cos(a); y += m * Math.sin(a); }
      s = (t - tq()) / 0.09;
      if (s > 0 && s < 1) { m = st.M * Math.pow(Math.sin(Math.PI * s), 2); a = rad(st.th - 50 + 100 * s); x += m * Math.cos(a); y += m * Math.sin(a); }
      var t0 = tq() + st.qt - 0.18;
      s = (t - t0) / 0.18;
      if (s > 0 && s < 1) { m = 0.3 * st.M * Math.pow(Math.sin(Math.PI * Math.pow(s, 0.8)), 2); a = rad(st.th); x += m * Math.cos(a); y += m * Math.sin(a); }
      return [x, y];
    }
    function proj(v, deg) { return v[0] * Math.cos(rad(deg)) + v[1] * Math.sin(rad(deg)); }

    var anim = api.loop(function (dt) {
      if (!(dt > 0)) return;
      st.t += dt * 0.4; if (st.t > TW) st.t -= TW;
      draw(); readouts();
    });
    anim.pause();

    function readouts() {
      rAx.set(fm(st.th, 1) + '°, ' + st.M.toFixed(2) + ' mV');
      rL.set(LEADS.map(function (L) { return L[0] + ' ' + fm(st.M * Math.cos(rad(st.th - L[1])), 2); }).join(', '));
      var v = vec(st.t), a = proj(v, 0), b = proj(v, 60), c = proj(v, 120);
      rE.set('t = ' + st.t.toFixed(3) + ' s: Ⅰ + Ⅲ = ' + fm(a + c, 3) + ', Ⅱ = ' + fm(b, 3) + ' mV');
      rI.set('PR ' + (tq() - P0).toFixed(2) + ' s, QT ' + st.qt.toFixed(2) + ' s');
    }
    function refresh() { readouts(); draw(); }

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) { var s = Math.min(w, h * 0.46); return { sq: { x: (w - s) / 2, y: 0, s: s }, tr: { x: 0, y: s + 8, w: w, h: h - s - 8 } }; }
      var s2 = Math.min(h, w * 0.42); return { sq: { x: 0, y: (h - s2) / 2, s: s2 }, tr: { x: s2 + 16, y: 0, w: w - s2 - 16, h: h } };
    }
    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var Ly = layout(); drawPlane(T, Ly.sq); drawTraces(T, Ly.tr);
    }
    function drawPlane(T, r) {
      var cx = r.x + r.s / 2, cy = r.y + r.s / 2 + 6, R = r.s / 2 - 30, k = R / 2.1;
      ctx.lineWidth = 1; ctx.strokeStyle = T.figLine;
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [0, 30, 60, 90, 120, 150].forEach(function (d) {
        var c = Math.cos(rad(d)), s = Math.sin(rad(d));
        ctx.beginPath(); ctx.moveTo(cx - R * c, cy - R * s); ctx.lineTo(cx + R * c, cy + R * s); ctx.stroke();
      });
      LEADS.concat([['aVL', -30], ['aVR', -150]]).forEach(function (L) {
        var c = Math.cos(rad(L[1])), s = Math.sin(rad(L[1]));
        ctx.fillStyle = T.figTeal; ctx.font = '600 12px ' + T.fontBody;
        ctx.fillText(L[0] + ' ' + (L[1] > 0 ? '+' : L[1] < 0 ? '−' : '') + Math.abs(L[1]) + '°', cx + (R + 15) * c, cy + (R + 15) * s + 4);
      });
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('이마 면, 아래가 + 각', r.x + 4, r.y + 12);
      // 고리
      function loopPath(t0, t1, col, w) {
        ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
        for (var i = 0; i <= 200; i++) { var t = t0 + (t1 - t0) * i / 200, v = vec(t); var X = cx + k * v[0], Y = cy + k * v[1]; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
        ctx.stroke();
      }
      loopPath(P0, P0 + 0.08, T.figAmber, 2);
      loopPath(tq(), tq() + 0.09, T.figRed, 2);
      loopPath(tq() + st.qt - 0.18, tq() + st.qt, T.figTeal, 2);
      // 평균 축(점선)
      var ex = cx + k * st.M * Math.cos(rad(st.th)), ey = cy + k * st.M * Math.sin(rad(st.th));
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash([]);
      // 지금 벡터
      var v = vec(st.t); arrow(cx, cy, cx + k * v[0], cy + k * v[1], T.figViolet, 3);
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(cx, cy, 3, 0, 7); ctx.fill();
    }
    function arrow(x1, y1, x2, y2, col, w) {
      var L = Math.hypot(x2 - x1, y2 - y1); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w;
      if (L < 2) return;
      var a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.5);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - hd * Math.cos(a), y2 - hd * Math.sin(a)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hd * Math.cos(a) + hd * 0.5 * Math.sin(a), y2 - hd * Math.sin(a) - hd * 0.5 * Math.cos(a));
      ctx.lineTo(x2 - hd * Math.cos(a) - hd * 0.5 * Math.sin(a), y2 - hd * Math.sin(a) + hd * 0.5 * Math.cos(a)); ctx.closePath(); ctx.fill();
    }
    function drawTraces(T, r) {
      var L = r.x + 44, R = r.x + r.w - 8, top = r.y + 8, bot = r.y + r.h - 24, rowH = (bot - top) / 4;
      var sx = function (t) { return L + t / TW * (R - L); };
      var amp = rowH * 0.45 / 2.0;
      ctx.font = '11px ' + T.fontBody;
      LEADS.forEach(function (Ld, i) {
        var y0 = top + rowH * (i + 0.5);
        ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, y0); ctx.lineTo(R, y0); ctx.stroke();
        ctx.fillStyle = T.figTeal; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText(Ld[0], L - 8, y0 + 4);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.8; ctx.beginPath();
        for (var j = 0; j <= 600; j++) { var t = TW * j / 600, Y = y0 - amp * proj(vec(t), Ld[1]); if (j) ctx.lineTo(sx(t), Y); else ctx.moveTo(sx(t), Y); }
        ctx.stroke();
      });
      // 1 mV 눈금
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 2; var yb = top + rowH * 0.5;
      ctx.beginPath(); ctx.moveTo(R - 4, yb); ctx.lineTo(R - 4, yb - amp); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText('1 mV', R - 8, yb - amp + 10);
      // 시간 눈금과 커서
      ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      for (var t = 0; t <= 1.0001; t += 0.2) { ctx.fillText(t.toFixed(1), sx(t), bot + 14); }
      ctx.textAlign = 'right'; ctx.fillText('(s)', R, bot + 14);
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(sx(st.t), top); ctx.lineTo(sx(st.t), bot); ctx.stroke();
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    refresh();
  },
});
