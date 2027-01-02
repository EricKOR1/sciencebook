/* 지구화학 8 땅속을 가는 세 물질(⑪·⑬·⑭): R_f ∂C/∂t = D_L C'' − v C' − μC, D_L = ℓv, μ = k(물속에서만) 또는 λR_f(물과 고체 모두).
   입구 C₀ 가 계속될 때의 해(입구에서 조금 떨어진 뒤): C/C₀ = ½ e^{(v−u)x/2D} erfc[(x − ut/R_f)/(2√(D t/R_f))], u = v√(1+4μD/v²) */
Sims.register('mj-retarded-plume-lanes', {
  title: '땅속을 가는 세 물질',
  caption: '「시간 보내기」로 세 물질을 함께 떠나보내고, 파과 곡선에서 고른 거리에 언제 얼마나 닿는지 보자. 그다음 K_d 를 키우면서 줄어드는 자리를 바꾸어 보자. 물속에서만 분해되면 도착만 늦어지고 마지막 농도는 그대로이지만, 붙은 채로도 붕괴하면 마지막 농도까지 낮아진다. 본문의 정상 상태 식은 분산을 뺀 것이다. 분산이 있으면 일찍 닿는 몫이 덜 줄어들어, 곡선의 마지막 높이가 그 값보다 크다(많이 줄어드는 물질일수록 차이가 벌어진다). ' +
    '단순화: 흐름과 분산은 1차원이고 지층은 균질하며, 흡착은 순식간에 평형에 이르는 직선 등온선(K_d 일정)이다. 「분해」는 물속에서만 일어난다고 둔다. ρ_b/θ = 6.0 kg/L 이고 입구의 농도는 계속 C₀ 이다. 본문의 어림 해를 쓰므로 입구 가까이와 이른 때에는 어긋난다. 가상의 모래층이며 시간은 로그로 흐른다.',
  init: function (api) {
    var ID = 'mj-retarded-plume-lanes', RB = 6, HL = [1, 2, 3, 5, 7, 10, 12.3, 15, 20, 28.8, 30, 40, 50, 70, 100, 0];
    var st = { v: 40, K: 0.8, l: 5, hl: 20, both: false, L: 140, t: 6 };
    function erfc(x) { var z = Math.abs(x), t = 1 / (1 + 0.5 * z); var r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? r : 2 - r; }
    function Rf() { return 1 + RB * st.K; }
    function lane(k) { var R = k === 0 ? 1 : Rf(), lam = k === 2 && st.hl ? Math.LN2 / st.hl : 0; return { R: R, mu: lam * (st.both ? R : 1) }; }
    function conc(q, x, t) { if (t <= 0) return 0; var D = st.l * st.v, u = st.v * Math.sqrt(1 + 4 * q.mu * D / (st.v * st.v)); return 0.5 * Math.exp((st.v - u) * x / (2 * D)) * erfc((x - u * t / q.R) / (2 * Math.sqrt(D * t / q.R))); }
    function steady(q, x) { var D = st.l * st.v, u = st.v * Math.sqrt(1 + 4 * q.mu * D / (st.v * st.v)); return { disp: Math.exp((st.v - u) * x / (2 * D)), plug: Math.exp(-q.mu * x / st.v) }; }
    var NM = ['가 물과 같이 가는 추적자', '나 붙기만 하는 물질', '다 붙고 줄어드는 물질'], NS = ['추적자', '붙기만', '붙고 줄어듦'], SY = ['가', '나', '다'];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.85 : 0.82; }, label: '위는 옆에서 본 길이 200 m 의 모래층 셋에 세 물질의 농도 띠가 나아가는 모습, 아래는 고른 거리에서의 파과 곡선.' });
    var ctx = cv.ctx;
    var rR = api.readout('지연 계수 R_f '), rF = api.readout('물속의 몫 1/R_f '), rT = api.readout('도달 시간 '), rS = api.readout('다의 정상 상태 C/C₀ '), rN = api.readout('지금 그 거리의 C/C₀ ');
    api.slider({ id: ID + '-v', label: '물의 속도 v', min: 5, max: 100, step: 5, value: st.v, format: function (v) { return v + ' m/년'; }, onInput: function (v) { st.v = +v; draw(); } });
    api.slider({ id: ID + '-k', label: '분배 계수 K_d', min: 0, max: 10, step: 0.1, value: st.K, format: function (v) { return (+v).toFixed(1) + ' L/kg'; }, onInput: function (v) { st.K = +v; draw(); } });
    api.slider({ id: ID + '-l', label: '분산도 ℓ', min: 1, max: 20, step: 1, value: st.l, format: function (v) { return v + ' m'; }, onInput: function (v) { st.l = +v; draw(); } });
    api.slider({ id: ID + '-h', label: '다의 반감기', min: 0, max: HL.length - 1, step: 1, value: HL.indexOf(st.hl), format: function (v) { return HL[v] ? HL[v] + '년' : '없음(줄지 않음)'; }, onInput: function (v) { st.hl = HL[v]; draw(); } });
    api.slider({ id: ID + '-x', label: '재는 거리', min: 20, max: 200, step: 10, value: st.L, format: function (v) { return v + ' m'; }, onInput: function (v) { st.L = +v; draw(); } });
    function tv(v) { return Math.pow(10, -1 + 4.5 * v / 300); }
    function vt(t) { return Math.round(300 * (Math.log10(t) + 1) / 4.5); }
    function ft(t) { return t < 1 ? t.toFixed(2) : t < 10 ? t.toFixed(1) : t < 1000 ? t.toFixed(0) : (Math.round(t / 10) * 10).toLocaleString('ko-KR'); }
    var sT = api.slider({ id: ID + '-t', label: '지난 시간', min: 0, max: 300, step: 1, value: vt(st.t), format: function (v) { return ft(tv(v)) + '년'; }, onInput: function (v) { st.t = tv(v); draw(); } });
    st.t = tv(vt(st.t));
    var g = api.group(), b1 = api.button('물속에서만 — 분해', function () { mode(false); }, { parent: g, toggle: true, pressed: true }), b2 = api.button('물과 고체 모두 — 방사성 붕괴', function () { mode(true); }, { parent: g, toggle: true });
    function mode(b) { st.both = b; b1.setAttribute('aria-pressed', String(!b)); b2.setAttribute('aria-pressed', String(b)); draw(); }
    var run = false, acc = 0, bP = api.button('시간 보내기', function () { if (run) { stop(); return; } acc = vt(st.t) >= 299 ? 0 : vt(st.t); run = true; bP.textContent = '멈춤'; loop.play(); }, { primary: true });
    function stop() { run = false; loop.pause(); bP.textContent = '시간 보내기'; }
    function f3(x) { return x < 1e-3 ? (x < 1e-12 ? '10⁻¹² 아래' : x.toExponential(1).replace(/e-(\d+)/, function (m, d) { return '×10⁻' + d.split('').map(function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }).join(''); })) : x < 0.1 ? x.toFixed(3) : x.toFixed(2); }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, q = [lane(0), lane(1), lane(2)], col = [t.figBlue, t.figGreen, t.figViolet], dsh = [[], [9, 4], [3, 3]], i, k;
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      function tx(s, x, y, c, a, b, sz, bg) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = a || 'left'; ctx.lineJoin = 'round'; ctx.strokeStyle = bg || t.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function ln(a, c, lw, d) { if (a.length < 2) return; ctx.beginPath(); a.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      /* ── 위: 모래층 셋 ── */
      var L = 14, W = w - 28, lh = small ? 44 : 50, gap = 26, T = 24, X = function (m) { return L + W * m / 200; };
      for (k = 0; k < 3; k++) {
        var y = T + k * (lh + gap); ctx.fillStyle = t.figPanel; ctx.fillRect(L, y, W, lh);
        var n = Math.round(W / 2); ctx.fillStyle = col[k];
        for (i = 0; i < n; i++) { var c = conc(q[k], 200 * (i + 0.5) / n, st.t); if (c > 0.004) { ctx.globalAlpha = 0.85 * Math.min(1, c); var xa = Math.round(L + W * i / n), xb = Math.round(L + W * (i + 1) / n); ctx.fillRect(xa, y, xb - xa, lh); } }
        ctx.globalAlpha = 1; ctx.fillStyle = t.figMuted; ctx.globalAlpha = 0.6;
        for (i = 0; i < W * lh / 260; i++) { ctx.beginPath(); ctx.arc(L + 3 + (i * 61.803) % (W - 6), y + 4 + (i * 17.33) % (lh - 8), 1.5, 0, 7); ctx.fill(); }
        ctx.globalAlpha = 1; ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, y, W, lh);
        /* 띠의 높이 = 농도(같은 정보를 선으로도) */
        var a = []; for (i = 1; i <= 100; i++) a.push([X(2 * i), y + lh - 2 - (lh - 6) * conc(q[k], 2 * i, st.t)]); ln(a, t.figInk, 1.6, dsh[k]);
        tx(NM[k], L, y - 11, t.figInk, 'left', true, 12);
        if (!small || k === 0) tx(k === 0 ? 'K_d = 0' : k === 1 ? 'K_d = ' + st.K.toFixed(1) + ' L/kg' : 'K_d = ' + st.K.toFixed(1) + ' L/kg, 반감기 ' + (st.hl ? st.hl + '년' : '없음'), L + W, y - 11, t.figMuted, 'right', false, 11);
      }
      var yb = T + 3 * lh + 2 * gap; ln([[X(st.L), T - 4], [X(st.L), yb + 5]], t.figRed, 2, [6, 4]);
      [0, 50, 100, 150, 200].forEach(function (m) { ln([[X(m), yb], [X(m), yb + 5]], t.figInk, 1); tx(m + (m === 200 ? ' m' : ''), X(m), yb + 14, t.figInk, m === 0 ? 'left' : m === 200 ? 'right' : 'center', false, 11); });
      tx('물이 흐르는 쪽 →   층 안의 선은 농도(바닥 0, 천장 C₀), 세로 파선은 재는 거리', L, yb + 32, t.figMuted, 'left', false, 11);
      if (small) { ctx.clearRect(0, yb + 23, w, 18); tx('흐름 →  층 안의 선은 농도, 세로 파선은 재는 거리', L, yb + 32, t.figMuted, 'left', false, 11); }
      /* ── 아래: 파과 곡선 ── */
      var PL = 46, PT = yb + 70, PW = w - PL - 16, PH = h - PT - 44, x = function (T) { return PL + PW * (Math.log10(T) + 1) / 4.5; }, yy = function (c) { return PT + PH * (1.06 - c) / 1.1; };
      ctx.fillStyle = t.figPanel; ctx.fillRect(PL, PT, PW, PH);
      [0.1, 1, 10, 100, 1000].forEach(function (d) { ln([[x(d), PT], [x(d), PT + PH]], t.figLine, 0.7); tx(d === 1000 ? '1,000' : String(d), x(d), PT + PH + 11, t.figInk, 'center', false, 11); for (i = 2; i < 10; i++) if (d * i < 3162) ln([[x(d * i), PT + PH], [x(d * i), PT + PH - 4]], t.figInk, 0.8); });
      [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(function (c) { ln([[PL, yy(c)], [PL + PW, yy(c)]], t.figLine, 0.7); tx(c.toFixed(1), PL - 6, yy(c), t.figInk, 'right', false, 11); });
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(PL, PT, PW, PH);
      tx('시간 (년, 로그 눈금)', PL + PW / 2, PT + PH + 30, t.figInk, 'center'); tx('C/C₀ — ' + st.L + ' m 에서의 파과 곡선', 8, PT - 14, t.figInk, 'left', true, 13);
      ln([[x(st.t), PT], [x(st.t), PT + PH]], t.figInk, 1.3, [5, 4]);
      for (k = 0; k < 3; k++) { var a2 = []; for (i = 0; i <= 300; i++) { var tt = tv(i); a2.push([x(tt), yy(conc(q[k], st.L, tt))]); } ln(a2, col[k], 2.6, dsh[k]); }
      for (k = 0; k < 3; k++) { var cn = conc(q[k], st.L, st.t); ctx.beginPath(); ctx.arc(x(st.t), yy(cn), 4.5, 0, 7); ctx.fillStyle = col[k]; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.3; ctx.stroke(); }
      /* 곡선 이름: 절반에 이르는 자리 옆, 가까우면 높이를 어긋나게 */
      for (k = 0; k < 3; k++) { var fin = steady(q[k], st.L).disp, half = null; for (i = 0; i <= 300; i++) if (conc(q[k], st.L, tv(i)) >= fin * [0.35, 0.55, 0.8][k]) { half = tv(i); break; } if (half) tx(SY[k], x(half) + (k === 1 ? -12 : 13), yy(fin * [0.35, 0.55, 0.8][k]) , col[k], 'center', true, 13, t.figPanel); }
      var R = Rf(), s2 = steady(q[2], st.L), now = [0, 1, 2].map(function (k) { var c = conc(q[k], st.L, st.t); return SY[k] + ' ' + (c < 0.001 ? '0.001 아래' : f3(c)); });
      rR.set(R.toFixed(1)); rF.set((100 / R).toFixed(R > 10 ? 1 : 0) + ' %'); rT.set('물 ' + ft(st.L / st.v) + '년, 붙는 물질 ' + ft(R * st.L / st.v) + '년');
      rS.set(!st.hl ? '1 (줄지 않음)' : f3(s2.plug) + ' (본문의 식)' + (f3(s2.disp) === f3(s2.plug) ? '' : ' — 그림의 곡선은 분산 때문에 ' + f3(s2.disp) + ' 로 간다')); rN.set(now.join(', '));
    }
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; acc = Math.min(300, acc + dt * 32); sT.set(Math.round(acc)); if (acc >= 300) stop(); });
    loop.pause(); api.onResize(draw); api.onTheme(draw); draw();
  }
});
