/* 생화학 7 PFK-1 의 다중 조절: MWC(협동 2상태) 모형에서 ATP·AMP·시트르산·과당 2,6-이중인산이 알로스테릭 상수 L 을 함께 바꾼다 */
Sims.register('mj-pfk1-mwc', {
  title: 'PFK-1의 다중 조절 — 네 신호가 한 효소의 S자 곡선을 어떻게 옮길까?',
  caption: '사량체 PFK-1을 MWC 모형(n = 4)으로 그렸다. F6P는 R 상태에만 결합하고(K_R = 0.10 mM, c = 0), v₀/V_max = α(1+α)³ / [(1+α)⁴ + L], α = [F6P]/K_R, R 상태 분율 = (1+α)⁴ / [(1+α)⁴ + L]이다. ' +
    '조절 분자는 L = [T]/[R]만 바꾼다: L = L₀(1+[ATP]/K_ATP)⁴(1+[시트르산]/K_cit)⁴ / [(1+[AMP]/K_AMP)⁴(1+[F2,6BP]/K_F26)⁴], ' +
    'L₀ = 0.04, K_ATP = 0.05 mM(조절 자리), K_AMP = 0.01 mM, K_cit = 0.5 mM, K_F26 = 0.1 μM(가정한 값; 기질 자리의 ATP는 포화로 본다). ' +
    '파란 실선은 지금 조건, 회색 점선은 같은 [ATP]에서 다른 조절 분자가 없을 때, 세로 띠는 생리적 [F6P](약 0.01~0.1 mM)이다. 오른쪽 막대는 표시선 [F6P]에서의 활성과 R 상태 분율이다. ' +
    '이 모형에서 ATP 0.1 mM은 K₀.₅ ≈ 0.12 mM, ATP 1 mM은 K₀.₅ ≈ 0.9 mM의 S자, 여기에 F2,6BP 1 μM을 더하면 K₀.₅ ≈ 0.1 mM로 돌아온다(그림 7-13과 같은 경향). 매개변수는 경향을 보이려고 가정한 값이어서 수치는 문제 12의 모의 자료와 다르다: 이 모형에서 ATP 1 mM 곡선의 n_H는 약 3.4(문제 12는 3.8; MWC 사량체의 n_H는 4를 넘지 못한다)이고, [F6P] = 0.05 mM에서 F2,6BP 1 μM이 높이는 배수도 약 1.4×10³배로 문제 12의 약 2.3×10⁴배보다 작다. 문제의 수치는 표로 구하고, 이 시뮬레이션으로는 방향과 크기의 경향을 본다. ' +
    '앞 단원의 단일 조절자 힐 곡선과 달리, 여러 신호가 L 하나에 곱으로 합쳐진다.',
  init: function (api) {
    var KR = 0.10, L0 = 0.04, KA = 0.05, KAMP = 0.01, KC = 0.5, KF = 0.1;
    var st = { atp: 1.0, amp: 0, cit: 0, f26: 0, s: 0.1 };
    function Lof(o) { return L0 * Math.pow(1 + o.atp / KA, 4) * Math.pow(1 + o.cit / KC, 4) / (Math.pow(1 + o.amp / KAMP, 4) * Math.pow(1 + o.f26 / KF, 4)); }
    function v(s, L) { var a = s / KR, p = Math.pow(1 + a, 4); return a * Math.pow(1 + a, 3) / (p + L); }
    function Rfrac(s, L) { var p = Math.pow(1 + s / KR, 4); return p / (p + L); }
    function K05(L) { var lo = 1e-4, hi = 1e3; for (var k = 0; k < 80; k++) { var m = Math.sqrt(lo * hi); if (v(m, L) < 0.5) lo = m; else hi = m; } return Math.sqrt(lo * hi); }
    function nH(L) { var k = K05(L), e = 1.01, a = v(k / e, L), b = v(k * e, L); return (Math.log(b / (1 - b)) - Math.log(a / (1 - a))) / (2 * Math.log(e)); }
    var cv = api.canvas({ aspect: function (w) { return w < 640 ? 1.3 : 0.5; }, label: 'PFK-1 의 F6P 속도 곡선과 표시선 농도에서의 활성·R 상태 분율' });
    var ctx = cv.ctx;
    var rL = api.readout('L = [T]/[R]  '), rK = api.readout('K₀.₅, n_H  '), rV = api.readout('표시선에서 v₀/V_max  '), rR = api.readout('R 상태 분율  ');
    var gP = api.group(), pb = [];
    var PRE = [['휴식 근육(ATP 높음)', { atp: 5.0, amp: 0.005, cit: 0.3, f26: 0, s: 0.05 }],
      ['운동 근육(AMP 증가)', { atp: 4.0, amp: 0.2, cit: 0.1, f26: 0, s: 0.1 }],
      ['식후 간(F2,6BP 높음)', { atp: 3.0, amp: 0.02, cit: 0.2, f26: 3.0, s: 0.05 }],
      ['공복 간(F2,6BP 낮음)', { atp: 3.0, amp: 0.02, cit: 0.2, f26: 0.1, s: 0.05 }]];
    var lock = false;
    PRE.forEach(function (p, k) {
      pb.push(api.button(p[0], function () {
        lock = true; for (var q in p[1]) { st[q] = p[1][q]; sl[q].set(q === 's' ? Math.log10(st.s) : st[q]); } lock = false;
        pb.forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === k)); }); draw();
      }, { toggle: true, pressed: false, parent: gP }));
    });
    function un() { if (!lock) pb.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); }
    function mm(v) { return v < 0.1 ? v.toFixed(3) + ' mM' : v < 1 ? v.toFixed(2) + ' mM' : v.toFixed(1) + ' mM'; }
    var sl = {
      atp: api.slider({ id: 'mj-pfk1-mwc-atp', label: '[ATP]', min: 0.1, max: 5, step: 0.05, value: st.atp, format: mm, onInput: function (x) { st.atp = x; un(); draw(); } }),
      amp: api.slider({ id: 'mj-pfk1-mwc-amp', label: '[AMP]', min: 0, max: 0.5, step: 0.005, value: st.amp, format: mm, onInput: function (x) { st.amp = x; un(); draw(); } }),
      cit: api.slider({ id: 'mj-pfk1-mwc-cit', label: '[시트르산]', min: 0, max: 2, step: 0.02, value: st.cit, format: mm, onInput: function (x) { st.cit = x; un(); draw(); } }),
      f26: api.slider({ id: 'mj-pfk1-mwc-f26', label: '[과당 2,6-이중인산]', min: 0, max: 5, step: 0.05, value: st.f26, format: function (x) { return x.toFixed(2) + ' μM'; }, onInput: function (x) { st.f26 = x; un(); draw(); } }),
      s: api.slider({ id: 'mj-pfk1-mwc-s', label: '표시선 [F6P]', min: -2, max: Math.log10(2), step: 0.01, value: Math.log10(st.s), format: function (x) { return mm(Math.pow(10, x)); }, onInput: function (x) { st.s = Math.pow(10, x); un(); draw(); } }),
    };
    function fx(v) { return v >= 1e4 || v < 0.01 ? v.toExponential(1).replace('e+', '×10^').replace('e-', '×10^−') : v >= 100 ? v.toFixed(0) : v.toPrecision(2); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 640;
      ctx.clearRect(0, 0, w, h);
      var L = Lof(st), Lb = Lof({ atp: st.atp, amp: 0, cit: 0, f26: 0 });
      var ra = narrow ? { x: 0, y: 0, w: w, h: h * 0.64 } : { x: 0, y: 0, w: w * 0.7, h: h };
      var rb = narrow ? { x: 0, y: h * 0.66, w: w, h: h * 0.34 } : { x: w * 0.72, y: 0, w: w * 0.28, h: h };
      var Lx = ra.x + 50, Rx = ra.x + ra.w - 10, Tp = ra.y + 24, B = ra.y + ra.h - 38;
      var sx = function (s) { return Lx + s / 2 * (Rx - Lx); }, sy = function (y) { return B - y * (B - Tp); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(Lx, Tp, Rx - Lx, B - Tp);
      ctx.fillStyle = T.figSoftGreen; ctx.fillRect(sx(0.01), Tp, sx(0.1) - sx(0.01), B - Tp);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(Lx, Tp, Rx - Lx, B - Tp);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      [0, 0.5, 1, 1.5, 2].forEach(function (s) { ctx.textAlign = 'center'; ctx.fillText(String(s), sx(s), B + 14); });
      [0, 0.25, 0.5, 0.75, 1].forEach(function (y) {
        ctx.textAlign = 'right'; ctx.fillText(String(y), Lx - 5, sy(y) + 4);
        ctx.save(); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(Lx, sy(y)); ctx.lineTo(Rx, sy(y)); ctx.stroke(); ctx.restore();
      });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('[F6P] (mM)', (Lx + Rx) / 2, B + 31);
      ctx.save(); ctx.translate(ra.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('v₀/V_max', 0, 0); ctx.restore();
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('F6P 속도 곡선 (MWC, n = 4)', Lx, ra.y + 14);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figGreen; ctx.fillText('생리적 [F6P]', sx(0.1) + 4, Tp + 13);
      function curve(Lv, col, wd, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash || []); ctx.beginPath();
        for (var j = 0; j <= 300; j++) { var s = 2 * j / 300, X = sx(s), Y = sy(v(s, Lv)); if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      curve(Lb, T.figMuted, 1.8, [6, 4]);
      curve(L, T.figBlue, 3);
      var vs = v(st.s, L), Rf = Rfrac(st.s, L);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(sx(st.s), Tp); ctx.lineTo(sx(st.s), B); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(sx(st.s), sy(vs), 5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill();
      var k = K05(L);
      if (k <= 2) { ctx.fillStyle = T.figBlue; ctx.font = '600 11px ' + T.fontMono; ctx.textAlign = 'left'; ctx.fillText('K₀.₅ = ' + (k < 1 ? k.toFixed(2) : k.toFixed(1)) + ' mM', sx(k) + 6, sy(0.5) + 14); }
      // 막대
      var bx = rb.x + (narrow ? 50 : 18), bw = rb.w - (narrow ? 70 : 30);
      function bar(y, frac, col, lab) {
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(lab, bx, y - 6);
        ctx.fillStyle = T.figPanel; ctx.fillRect(bx, y, bw, 20); ctx.strokeStyle = T.figLine; ctx.strokeRect(bx, y, bw, 20);
        ctx.fillStyle = col; ctx.fillRect(bx, y, bw * Math.max(0, Math.min(1, frac)), 20);
        ctx.fillStyle = T.figInk; ctx.font = '600 11px ' + T.fontMono; ctx.textAlign = 'right'; ctx.fillText((100 * frac).toFixed(frac < 0.01 ? 2 : 1) + ' %', bx + bw, y + 36);
      }
      var y0 = rb.y + (narrow ? 22 : 60);
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('표시선 [F6P] = ' + mm(st.s), bx, y0 - 22);
      bar(y0 + 10, vs, T.figBlue, '활성 v₀/V_max');
      bar(y0 + (narrow ? 66 : 90), Rf, T.figGreen, 'R 상태 분율');
      rL.set(fx(L));
      rK.set((k < 10 ? (k < 1 ? k.toFixed(2) : k.toFixed(1)) : '>10') + ' mM, ' + nH(L).toFixed(2));
      rV.set((100 * vs).toFixed(vs < 0.01 ? 2 : 1) + ' %');
      rR.set((100 * Rf).toFixed(Rf < 0.01 ? 2 : 1) + ' %');
    }
    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
