/* 분석화학 7 ③ 비어 법칙의 기기적 벗어남 탐색기: 다색광(띠너비·측정 파장)과 떠돌이 빛이 검정 곡선을 아래로 휘게 한다 */
Sims.register('mj-beer-deviation-explorer', {
  title: '비어 법칙의 벗어남 탐색기 — 다색광과 떠돌이 빛',
  caption: '떠돌이 빛 비율, 분광기 띠너비, 흡수 띠의 반치폭, 측정 파장(봉우리 꼭대기에서 얼마나 떨어졌나)을 바꾸어 보자. 검출기는 띠 안 모든 파장의 빛을 합해 받으므로 ' +
    'A측정 = −log[(T평균 + s)/(1 + s)], T평균 = Σg(λ)10^(−ε(λ)bc)/Σg(λ)로 계산한다(g는 삼각형 띠, s는 떠돌이 빛 비율). 띠너비를 넓히거나 기슭에서 재면 곡선이 아래로 휘고, 떠돌이 빛이 있으면 흡광도에 천장 log[(1 + s)/s]가 생긴다. ' +
    '「두 파장(예제 3)」은 세기가 같은 두 파장(ε = 1000, 500 M⁻¹cm⁻¹)만 섞인 경우로, 떠돌이 빛 0 %에서 2.0 mM의 측정 흡광도가 1.260이 나온다. 흡수 띠는 가우스 모양(봉우리 ε = 1000 M⁻¹cm⁻¹), b = 1.00 cm로 가정했다.',
  init: function (api) {
    var EMAX = 1000, L0 = 550;
    var st = { mode: 'band', s: 0, bw: 2, fw: 30, off: 0, cmax: 2 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.72; }, label: '흡수 스펙트럼과 띠너비 창, 측정 흡광도–농도 검정 곡선' });
    var ctx = cv.ctx;
    var gm = api.group();
    var bBand = api.button('흡수 띠 + 띠너비', function () { setMode('band'); }, { toggle: true, pressed: true, parent: gm });
    var bTwo = api.button('두 파장(예제 3)', function () { setMode('two'); }, { toggle: true, pressed: false, parent: gm });
    api.slider({ id: 'mj-beer-deviation-explorer-s', label: '떠돌이 빛 비율 s', min: 0, max: 2, step: 0.05, value: 0, format: function (v) { return v.toFixed(2) + ' %'; }, onInput: function (v) { st.s = v / 100; draw(); } });
    var sBw = api.slider({ id: 'mj-beer-deviation-explorer-bw', label: '분광기 띠너비', min: 0.5, max: 20, step: 0.5, value: st.bw, format: function (v) { return v.toFixed(1) + ' nm'; }, onInput: function (v) { st.bw = v; draw(); } });
    var sFw = api.slider({ id: 'mj-beer-deviation-explorer-fw', label: '흡수 띠 반치폭', min: 10, max: 50, step: 1, value: st.fw, format: function (v) { return v + ' nm'; }, onInput: function (v) { st.fw = v; draw(); } });
    var sOff = api.slider({ id: 'mj-beer-deviation-explorer-off', label: '측정 파장(꼭대기에서)', min: 0, max: 40, step: 1, value: 0, format: function (v) { return (v === 0 ? '꼭대기 ' : '+') + v + ' nm'; }, onInput: function (v) { st.off = v; draw(); } });
    var gc = api.group();
    var cBtns = [1, 2, 4].map(function (cm) { return api.button('농도 0~' + cm + ' mM', function () { st.cmax = cm; cBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', [1, 2, 4][i] === cm ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: cm === 2, parent: gc }); });
    var rA = api.readout('최고 농도의 측정 흡광도 '), rE = api.readout('상대 오차 '), rC = api.readout('흡광도 천장 ');

    function setMode(m) {
      st.mode = m; bBand.setAttribute('aria-pressed', m === 'band' ? 'true' : 'false'); bTwo.setAttribute('aria-pressed', m === 'two' ? 'true' : 'false');
      [sBw, sFw, sOff].forEach(function (s) { s.input.disabled = (m === 'two'); s.input.parentNode.style.opacity = m === 'two' ? 0.45 : 1; });
      draw();
    }
    function eps(l) { var sg = st.fw / 2.3548; return EMAX * Math.exp(-(l - L0) * (l - L0) / (2 * sg * sg)); }
    function lset() { return L0 + st.off; }
    function Ameas(cM) {   // cM: mM
      var c = cM * 1e-3, Tm;
      if (st.mode === 'two') Tm = (Math.pow(10, -1000 * c) + Math.pow(10, -500 * c)) / 2;
      else {
        var n = 200, sw = 0, stt = 0;
        for (var i = 0; i <= n; i++) { var x = -st.bw + 2 * st.bw * i / n, g = 1 - Math.abs(x) / st.bw; sw += g; stt += g * Math.pow(10, -eps(lset() + x) * c); }
        Tm = stt / sw;
      }
      return -Math.log10((Tm + st.s) / (1 + st.s));
    }
    function Aideal(cM) { return (st.mode === 'two' ? 750 : eps(lset())) * cM * 1e-3; }
    function txt(s, x, y, col, al, sz, bold) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (bold ? '600 ' : '') + (sz || 12) + 'px ' + api.tokens().fontBody; ctx.fillText(s, x, y); }
    function line(x1, y1, x2, y2, col, lw, dash) { ctx.strokeStyle = col; ctx.lineWidth = lw || 1; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }

    function drawSpec(T, r) {
      var L = r.x + 52, R = r.x + r.w - 14, Tp = r.y + 24, B = r.y + r.h - 34;
      var sx = function (l) { return L + (l - 450) / 200 * (R - L); }, sy = function (e) { return B - e / 1100 * (B - Tp); };
      [0, 500, 1000].forEach(function (e) { line(L, sy(e), R, sy(e), T.figLine, 0.6); txt(String(e), L - 6, sy(e) + 4, T.figMuted, 'right', 11); });
      [450, 500, 550, 600, 650].forEach(function (l) { txt(String(l), sx(l), B + 15, T.figMuted, 'center', 11); });
      txt('파장 (nm)', (L + R) / 2, B + 30, T.figInk, 'center', 12);
      ctx.save(); ctx.translate(r.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); txt('ε (M⁻¹cm⁻¹)', 0, 0, T.figInk, 'center', 12); ctx.restore();
      if (st.mode === 'two') {
        [[525, 1000, 'λ′ ε = 1000'], [575, 500, 'λ″ ε = 500']].forEach(function (p) {
          line(sx(p[0]), sy(0), sx(p[0]), sy(p[1]), T.figAccent, 4); txt(p[2], sx(p[0]) + 8, sy(p[1]) + 4, T.figAccent, 'left', 12);
        });
        txt('세기가 같은 두 파장이 섞인 빛', L + 4, Tp - 8, T.figMuted, 'left', 11);
        return;
      }
      ctx.beginPath(); for (var i = 0; i <= 200; i++) { var l = 450 + i; ctx.lineTo(sx(l), sy(eps(l))); }
      ctx.strokeStyle = T.figAccent; ctx.lineWidth = 2.2; ctx.stroke();
      // 띠너비 창(삼각형)
      var lc = lset();
      ctx.beginPath(); ctx.moveTo(sx(lc - st.bw), sy(0)); ctx.lineTo(sx(lc), sy(1050)); ctx.lineTo(sx(lc + st.bw), sy(0)); ctx.closePath();
      ctx.fillStyle = T.figSoftAmber; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.4; ctx.stroke();
      line(sx(lc), sy(0), sx(lc), sy(1050), T.figAmber, 1, [3, 3]);
      txt('흡수 띠(반치폭 ' + st.fw + ' nm)', sx(L0) - 10, sy(eps(L0)) - 8, T.figAccent, 'right', 11);
      txt('띠너비 창 ' + st.bw.toFixed(1) + ' nm @ ' + lc + ' nm', R, Tp - 8, T.figAmber, 'right', 11);
    }
    function drawCal(T, r) {
      var L = r.x + 60, R = r.x + r.w - 14, Tp = r.y + 40, B = r.y + r.h - 34;
      var amax = Math.max(Aideal(st.cmax), 0.5) * 1.08;
      var sx = function (c) { return L + c / st.cmax * (R - L); }, sy = function (a) { return B - a / amax * (B - Tp); };
      var step = amax > 3 ? 1 : amax > 1.5 ? 0.5 : amax > 0.6 ? 0.2 : 0.1;
      for (var a = 0; a <= amax + 1e-9; a += step) { line(L, sy(a), R, sy(a), T.figLine, 0.6); txt(a.toFixed(step < 0.5 ? 1 : 1), L - 6, sy(a) + 4, T.figMuted, 'right', 11); }
      for (var k = 0; k <= 4; k++) { var cc = st.cmax * k / 4; txt(cc.toFixed(st.cmax < 2 ? 2 : 1), sx(cc), B + 15, T.figMuted, 'center', 11); }
      txt('농도 c (mM)', (L + R) / 2, B + 30, T.figInk, 'center', 12);
      ctx.save(); ctx.translate(r.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); txt('흡광도', 0, 0, T.figInk, 'center', 12); ctx.restore();
      line(sx(0), sy(0), sx(st.cmax), sy(Aideal(st.cmax)), T.figMuted, 1.6, [6, 5]);
      if (st.s > 0) { var ce = Math.log10((1 + st.s) / st.s); if (ce < amax) { line(L, sy(ce), R, sy(ce), T.figRed, 1.2, [2, 4]); txt('천장 ' + ce.toFixed(2), L + 6, sy(ce) - 5, T.figRed, 'left', 11); } }
      ctx.beginPath(); for (var i = 0; i <= 120; i++) { var c = st.cmax * i / 120; ctx.lineTo(sx(c), sy(Ameas(c))); }
      ctx.strokeStyle = T.figAccent; ctx.lineWidth = 2.6; ctx.stroke();
      // 상대 오차 막대
      [0.2, 0.4, 0.6, 0.8, 1.0].forEach(function (f) {
        var c = st.cmax * f, ai = Aideal(c), am = Ameas(c);
        line(sx(c), sy(ai), sx(c), sy(am), T.figRed, 3);
        ctx.fillStyle = T.figAccent; ctx.beginPath(); ctx.arc(sx(c), sy(am), 3.5, 0, 2 * Math.PI); ctx.fill();
        if (ai < 1e-3) return;   // 이상 흡광도가 0에 가까우면(먼 기슭) 상대 오차를 적지 않는다
        var e = (am - ai) / ai * 100;
        txt((e >= 0 ? '+' : '−') + Math.abs(e).toFixed(1) + '%', f === 1.0 ? sx(c) - 8 : sx(c) + 8, sy(am) + (f === 1.0 ? 18 : 14), T.figRed, f === 1.0 ? 'right' : 'left', 11);
      });
      txt('점선: 이상 직선 A = ε(측정 파장)·b·c', L + 4, Tp - 24, T.figMuted, 'left', 11);
      txt('실선: 측정 흡광도, 빨간 막대: 벗어남', L + 4, Tp - 10, T.figMuted, 'left', 11);
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var P = narrow ? { a: { x: 0, y: 0, w: w, h: h * 0.4 }, b: { x: 0, y: h * 0.42, w: w, h: h * 0.58 } }
                     : { a: { x: 0, y: 0, w: w * 0.44, h: h }, b: { x: w * 0.46, y: 0, w: w * 0.54, h: h } };
      drawSpec(T, P.a); drawCal(T, P.b);
      var am = Ameas(st.cmax), ai = Aideal(st.cmax);
      rA.set(am.toFixed(3) + ' (이상 ' + ai.toFixed(3) + ')');
      rE.set(ai < 1e-3 ? '— (이상 흡광도가 거의 0)' : ((am - ai) / ai * 100).toFixed(1) + ' %');
      rC.set(st.s > 0 ? Math.log10((1 + st.s) / st.s).toFixed(2) : '없음(s = 0)');
    }
    api.onResize(draw);
    draw();
  },
});
