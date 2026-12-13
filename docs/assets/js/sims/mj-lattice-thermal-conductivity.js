/* 고체물리학 3 ⑫: 격자 열전도도 κ(T) 실험실 — 캘러웨이 꼴(이완 시간 근사, 디바이 포논 기체)
   κ(T) = (1/3) ∫ C_ω v² τ(ω) dω,  C_ω = 9 n k_B ω²/ω_D³ · x²eˣ/(eˣ − 1)²  (x = ħω/k_BT, ω_D = k_BΘ_D/ħ)
   1/τ = v/D (경계) + A ω⁴ (동위 원소) + B ω² T e^(−Θ_D/3T) (움클라프)  — 마티센 규칙.
   저온에서 C 는 1944(T/Θ_D)³ J/(mol·K) 과 같고, 경계 산란만 남으면 κ = C v D/3 이 된다.
   물질값 B 는 D = 3 mm 시료의 300 K κ(Si 150, 다이아몬드 2000, KBr 4.8 W/(m·K))에 맞춘 것(그림 고체물리학 3-11 과 같은 값). */
(function () {
  var kB = 1.380649e-23, hbar = 1.054571817e-34, NA = 6.02214076e23, BEXP = 3;
  var MATS = [
    { name: 'KBr', th: 174, v: 2000, n: 2 * 2750 / 0.119 * NA, A: 5.0e-44, B: 7.373e-18 },
    { name: '실리콘', th: 645, v: 6350, n: NA / 12.06e-6, A: 1.3e-45, B: 4.52e-19 },
    { name: '다이아몬드', th: 2230, v: 13100, n: 3515 / 12.011e-3 * NA, A: 3.0e-46, B: 6.879e-20 },
  ];
  // p: { th, v, n, D, A, B }
  function rates(w, T, p) { return [p.v / p.D, p.A * w * w * w * w, p.B * w * w * T * Math.exp(-p.th / (BEXP * T))]; }
  function kappa(T, p, N) {
    N = N || 400;
    var xd = Math.min(p.th / T, 60), h = xd / N, s = 0, wD = kB * p.th / hbar, kt = kB * T / hbar;
    for (var i = 0; i <= N; i++) {
      var x = i === 0 ? 1e-9 : i * h, w = x * kt, e = Math.exp(-x), f = x * x * e / ((1 - e) * (1 - e));
      var r = rates(w, T, p), tau = 1 / (r[0] + r[1] + r[2]);
      var g = 9 * p.n * kB * w * w / (wD * wD * wD) * f * p.v * p.v * tau * kt;
      s += (i === 0 || i === N ? 1 : (i % 2 ? 4 : 2)) * g;
    }
    return s * h / 3 / 3;
  }
  function Cvol(T, p, N) {
    N = N || 400;
    var xd = Math.min(p.th / T, 60), h = xd / N, s = 0;
    for (var i = 0; i <= N; i++) { var x = i === 0 ? 1e-9 : i * h, e = Math.exp(-x), f = x * x * x * x * e / ((1 - e) * (1 - e)); s += (i === 0 || i === N ? 1 : (i % 2 ? 4 : 2)) * f; }
    return 9 * p.n * kB * Math.pow(T / p.th, 3) * s * h / 3;
  }
  var CALC = { kappa: kappa, Cvol: Cvol, rates: rates, MATS: MATS, BEXP: BEXP };

  Sims.register('mj-lattice-thermal-conductivity', {
    _calc: CALC,
    title: '격자 열전도도 κ(T) 실험실',
    caption: '물질 단추로 디바이 온도·소리 속력·원자 밀도를 고르고, 결정 굵기 D, 동위 원소 산란의 세기(천연 시료에 대한 배수), 움클라프 산란의 세기를 바꿔 보자. '
      + '왼쪽은 κ(T) 의 로그–로그 그림으로, 저온에서는 경계 산란 때문에 기울기 3(κ ∝ T³, 굵을수록 높음), 고온에서는 움클라프 산란 때문에 1/T 에 가깝게 내려가고, 그 사이에 봉우리가 생긴다. '
      + '오른쪽 위는 온도 슬라이더로 고른 온도에서 진동수별 평균 자유 거리 ℓ(ω) = vτ(ω) 와 그 진동수에서 이기는 산란 기구(아래 색 띠), 오른쪽 아래는 평균 자유 거리 ⟨ℓ⟩ = 3κ/(Cv) 의 온도 의존이다. '
      + '모형은 디바이 포논 기체에 세 이완률 v/D, Aω⁴, Bω²T e^(−Θ_D/3T) 를 더한 이완 시간 근사이고(정상 과정은 넣지 않음), 물질값은 상온 값을 맞춘 개략값이다. '
      + '그래서 실리콘의 봉우리는 실측(약 20~30 K, 수천 W/(m·K))보다 조금 높은 온도에서 2배쯤 높게 나온다. 예제 14 처럼 경계 산란만의 값을 보려면 ‘동위 원소 없음’을 누른다(천연 1배로 두면 4 K 에서도 동위 원소 산란 때문에 약 10 % 작다).',
    init: function (api) {
      var st = { m: 1, th: 645, v: 6350, n: MATS[1].n, A0: MATS[1].A, B0: MATS[1].B, D: 3e-3, iso: 1, um: 1, T: 30, guide: true };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.62; }, label: '격자 열전도도의 온도 의존, 진동수별 평균 자유 거리, 평균 자유 거리의 온도 의존' });
      var ctx = cv.ctx;
      function lg(x) { return Math.log10(x); }
      var gM = api.group();
      var mb = MATS.map(function (m, i) { return api.button(m.name + ' (Θ_D ' + m.th + ' K)', function () { pick(i); }, { toggle: true, pressed: i === st.m, parent: gM }); });
      var lock = { th: null, D: null };
      var sTh = api.slider({ id: 'mj-lattice-thermal-conductivity-th', label: '디바이 온도 Θ_D', min: lg(100), max: lg(2500), step: 0.001, value: lg(st.th),
        format: function (v) { var x = lock.th != null ? lock.th : Math.pow(10, v); if (st.m >= 0 && Math.abs(x / MATS[st.m].th - 1) < 0.003) x = MATS[st.m].th; return Math.round(x) + ' K'; },
        onInput: function (v) { if (lock.th == null) { var x = Math.pow(10, v); if (!(st.m >= 0 && Math.abs(x / MATS[st.m].th - 1) < 0.003)) { st.th = x; st.m = -1; syncM(); } } recompute(); } });
      var sD = api.slider({ id: 'mj-lattice-thermal-conductivity-d', label: '결정 굵기 D', min: -6, max: -2, step: 0.01, value: lg(st.D),
        format: function (v) { var d = lock.D != null ? lock.D : Math.pow(10, v); return d >= 1e-3 ? (d * 1e3).toPrecision(3) + ' mm' : (d * 1e6).toPrecision(3) + ' μm'; },
        onInput: function (v) { if (lock.D == null) st.D = Math.pow(10, v); recompute(); } });
      var sI = api.slider({ id: 'mj-lattice-thermal-conductivity-iso', label: '동위 원소 산란 A (천연 = 1)', min: 0, max: 10, step: 0.05, value: st.iso,
        format: function (v) { return '× ' + (+v).toFixed(2); }, onInput: function (v) { st.iso = v; recompute(); } });
      var sU = api.slider({ id: 'mj-lattice-thermal-conductivity-um', label: '움클라프 세기 B', min: -1, max: 1, step: 0.01, value: 0,
        format: function (v) { return '× ' + Math.pow(10, v).toPrecision(2); }, onInput: function (v) { st.um = Math.pow(10, v); recompute(); } });
      var sT = api.slider({ id: 'mj-lattice-thermal-conductivity-t', label: '살펴볼 온도 T', min: 0, max: 3, step: 0.005, value: lg(st.T),
        format: function (v) { var t = Math.pow(10, v); return (t < 10 ? t.toFixed(2) : t.toFixed(t < 100 ? 1 : 0)) + ' K'; }, onInput: function (v) { st.T = Math.pow(10, v); draw(); } });
      var gB = api.group();
      api.button('정제 시료 0.1배', function () { sI.set(0.1); }, { parent: gB });
      api.button('천연 1배', function () { sI.set(1); }, { parent: gB });
      api.button('동위 원소 없음', function () { sI.set(0); }, { parent: gB });
      var bG = api.button('기울기 3, −1 안내선', function () { st.guide = !st.guide; bG.setAttribute('aria-pressed', st.guide ? 'true' : 'false'); draw(); }, { toggle: true, pressed: true, parent: gB });
      var rK = api.readout('κ (살펴볼 온도)'), rL = api.readout('평균 자유 거리 ⟨ℓ⟩'), rP = api.readout('봉우리'), rDom = api.readout('ħω ≈ 3k_BT 포논을 흩뜨리는 것');

      function syncM() { mb.forEach(function (b, k) { b.setAttribute('aria-pressed', k === st.m ? 'true' : 'false'); }); }
      function pick(i) {
        var m = MATS[i]; st.m = i; st.v = m.v; st.n = m.n; st.A0 = m.A; st.B0 = m.B; st.th = m.th;
        lock.th = m.th; sTh.set(lg(m.th)); lock.th = null; st.th = m.th;     // 로그 슬라이더를 거치지 않고 정확한 값
        syncM(); recompute();
      }
      function par() { return { th: st.th, v: st.v, n: st.n, D: st.D, A: st.A0 * st.iso, B: st.B0 * st.um }; }
      var curve = [], lcurve = [], peak = null;
      function recompute() {
        var p = par(); curve = []; lcurve = []; peak = null;
        for (var i = 0; i <= 150; i++) {
          var t = Math.pow(10, 3 * i / 150), k = kappa(t, p, 240);
          curve.push([t, k]); lcurve.push([t, 3 * k / (Cvol(t, p, 240) * p.v)]);
          if (!peak || k > peak[1]) peak = [t, k];
        }
        draw();
      }
      function fmtL(l) { return l >= 1e-3 ? (l * 1e3).toPrecision(3) + ' mm' : l >= 1e-6 ? (l * 1e6).toPrecision(3) + ' μm' : (l * 1e9).toPrecision(3) + ' nm'; }
      function fmtK(k) { return k >= 100 ? Math.round(k).toString() : k.toPrecision(3); }
      // ── 그리기 ──
      function frame(T, P, title) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([]); ctx.strokeRect(P.x, P.y, P.w, P.h); ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, P.x, P.y - 7); }
      function path(pts, col, w, dash) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.beginPath(); var on = false; pts.forEach(function (q) { if (!q || !isFinite(q[1])) { on = false; return; } if (on) ctx.lineTo(q[0], q[1]); else { ctx.moveTo(q[0], q[1]); on = true; } }); ctx.stroke(); ctx.setLineDash([]); }
      function logAxes(T, P, x0, x1, y0, y1, xl, yl, xt, yt) {
        var X = function (v) { return P.x + (lg(v) - x0) / (x1 - x0) * P.w; }, Y = function (v) { return P.y + P.h - (lg(v) - y0) / (y1 - y0) * P.h; };
        ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
        ctx.textAlign = 'center';
        xt.forEach(function (v) { var x = X(v); ctx.beginPath(); ctx.moveTo(x, P.y); ctx.lineTo(x, P.y + P.h); ctx.stroke(); ctx.fillText(v >= 1 ? String(v) : v.toExponential(0).replace('e', 'e'), x, P.y + P.h + 13); });
        ctx.textAlign = 'right';
        yt.forEach(function (v) { var y = Y(v); ctx.beginPath(); ctx.moveTo(P.x, y); ctx.lineTo(P.x + P.w, y); ctx.stroke(); var e = Math.round(lg(v)); ctx.fillText(e >= 0 && e <= 3 ? String(v) : '1e' + e, P.x - 4, y + 4); });
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(xl, P.x + P.w / 2, P.y + P.h + 28);
        ctx.save(); ctx.translate(P.x - 40, P.y + P.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(yl, 0, 0); ctx.restore();
        return { X: X, Y: Y };
      }
      function draw() {
        var T = api.tokens(), W = cv.w, H = cv.h, nar = W < 560, P1, P2, P3;
        ctx.clearRect(0, 0, W, H);
        if (nar) { var ph = (H - 170) / 3; P1 = { x: 52, y: 22, w: W - 64, h: ph * 1.2 }; P2 = { x: 52, y: P1.y + P1.h + 58, w: W - 64, h: ph * 0.85 }; P3 = { x: 52, y: P2.y + P2.h + 58, w: W - 64, h: ph * 0.85 }; }
        else { var lw = W * 0.56; P1 = { x: 58, y: 24, w: lw - 74, h: H - 70 }; P2 = { x: lw + 46, y: 24, w: W - lw - 58, h: (H - 120) / 2 }; P3 = { x: lw + 46, y: P2.y + P2.h + 62, w: W - lw - 58, h: (H - 120) / 2 }; }
        var p = par();
        // κ(T)
        frame(T, P1, 'κ(T) (W/(m·K)), 로그–로그');
        var A = logAxes(T, P1, 0, 3, -1, 6, '온도 T (K)', 'κ (W/(m·K))', [1, 10, 100, 1000], [0.1, 1, 10, 100, 1000, 1e4, 1e5, 1e6]);
        ctx.save(); ctx.beginPath(); ctx.rect(P1.x, P1.y, P1.w, P1.h); ctx.clip();
        if (st.guide && curve.length) {
          var k0 = curve[0][1], tH = Math.min(1000, Math.max(peak[0] * 4, 200)), kH = kappa(tH, p, 240);
          path([[A.X(1), A.Y(k0)], [A.X(1000), A.Y(k0 * 1e9)]], T.figMuted, 1.1, [3, 4]);
          path([[A.X(tH / 30), A.Y(kH * 30)], [A.X(1000), A.Y(kH * tH / 1000)]], T.figMuted, 1.1, [3, 4]);
          ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
          ctx.fillText('기울기 3', A.X(2.2), A.Y(k0 * 2.2 * 2.2 * 2.2) + 16);   // 곡선과 겹치지 않게 안내선 아래쪽
          ctx.textAlign = 'center'; ctx.fillText('기울기 −1', A.X(tH / 5), A.Y(kH * 5) + 16);
        }
        path(curve.map(function (c) { return [A.X(c[0]), A.Y(c[1])]; }), T.figBlue, 2.6);
        var kT = kappa(st.T, p, 400);
        path([[A.X(st.T), P1.y], [A.X(st.T), P1.y + P1.h]], T.figInk, 1.2, [4, 3]);
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(A.X(st.T), A.Y(kT), 5, 0, 7); ctx.fill();
        ctx.restore();
        // ℓ(ω) 와 지배 기구
        frame(T, P2, '진동수별 평균 자유 거리 ℓ(ω) (T = ' + (st.T < 10 ? st.T.toFixed(2) : st.T.toFixed(0)) + ' K)');
        var wD = kB * p.th / hbar, N = 160, ls = [], doms = [], lmin = 1e9, lmax = 0;
        for (var i = 1; i <= N; i++) { var w = wD * i / N, r = rates(w, st.T, p), l = p.v / (r[0] + r[1] + r[2]); ls.push(l); var d = r[0] >= r[1] && r[0] >= r[2] ? 0 : r[1] >= r[2] ? 1 : 2; doms.push(d); lmin = Math.min(lmin, l); lmax = Math.max(lmax, l); }
        var e1 = Math.ceil(lg(lmax) + 0.05), e0 = Math.min(Math.floor(lg(lmin)), e1 - 2); if (e1 - e0 > 9) e0 = e1 - 9;
        var LX = function (u) { return P2.x + u * P2.w; }, LY = function (l) { return P2.y + P2.h - 12 - (lg(l) - e0) / (e1 - e0) * (P2.h - 12); };
        ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.strokeStyle = T.rule;
        for (var e = e0; e <= e1; e += Math.max(1, Math.round((e1 - e0) / 4))) { var yy = LY(Math.pow(10, e)); ctx.beginPath(); ctx.moveTo(P2.x, yy); ctx.lineTo(P2.x + P2.w, yy); ctx.stroke(); ctx.fillText(fmtL(Math.pow(10, e)), P2.x - 3, yy + 4); }
        var cols = [T.figTeal, T.figGreen, T.figRed];
        for (i = 0; i < N; i++) { ctx.fillStyle = cols[doms[i]]; ctx.fillRect(LX(i / N), P2.y + P2.h - 10, P2.w / N + 0.6, 10); }
        path(ls.map(function (l, k) { return [LX((k + 1) / N), LY(l)]; }), T.figBlue, 2.2);
        var u3 = 3 * kB * st.T / hbar / wD;
        if (u3 < 1) { path([[LX(u3), P2.y], [LX(u3), P2.y + P2.h - 10]], T.figInk, 1.2, [4, 3]); ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = u3 > 0.6 ? 'right' : 'left'; ctx.fillText('ħω = 3k_BT', LX(u3) + (u3 > 0.6 ? -4 : 4), P2.y + 12); }
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('ω/ω_D (0 ~ 1)', P2.x + P2.w / 2, P2.y + P2.h + 16);
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        [['경계', 0], ['동위 원소', 1], ['움클라프', 2]].forEach(function (z, k) { var x = P2.x + k * Math.min(78, P2.w / 3); ctx.fillStyle = cols[z[1]]; ctx.fillRect(x, P2.y + P2.h + 22, 10, 10); ctx.fillStyle = T.figInk; ctx.fillText(z[0], x + 13, P2.y + P2.h + 31); });
        // ⟨ℓ⟩(T)
        frame(T, P3, '평균 자유 거리 ⟨ℓ⟩ = 3κ/(Cv)');
        var lmx = 0, lmn = 1e9; lcurve.forEach(function (c) { if (isFinite(c[1])) { lmx = Math.max(lmx, c[1]); lmn = Math.min(lmn, c[1]); } });
        var f1 = Math.ceil(lg(lmx) + 0.05), f0 = Math.floor(lg(lmn)); if (f1 - f0 < 2) f0 = f1 - 2;
        var MX = function (t) { return P3.x + lg(t) / 3 * P3.w; }, MY = function (l) { return P3.y + P3.h - (lg(l) - f0) / (f1 - f0) * P3.h; };
        ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.strokeStyle = T.rule; ctx.textAlign = 'right';
        for (e = f0; e <= f1; e += Math.max(1, Math.round((f1 - f0) / 4))) { yy = MY(Math.pow(10, e)); ctx.beginPath(); ctx.moveTo(P3.x, yy); ctx.lineTo(P3.x + P3.w, yy); ctx.stroke(); ctx.fillText(fmtL(Math.pow(10, e)), P3.x - 3, yy + 4); }
        ctx.textAlign = 'center'; [1, 10, 100, 1000].forEach(function (t) { ctx.fillText(String(t), MX(t), P3.y + P3.h + 13); });
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('온도 T (K)', P3.x + P3.w / 2, P3.y + P3.h + 28);
        path([[P3.x, MY(p.D)], [P3.x + P3.w, MY(p.D)]], T.figTeal, 1.2, [5, 4]);
        ctx.fillStyle = T.figTeal; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; if (MY(p.D) > P3.y + 10) ctx.fillText('ℓ = D', P3.x + P3.w - 4, MY(p.D) - 4);
        path(lcurve.map(function (c) { return [MX(c[0]), MY(c[1])]; }), T.figViolet, 2.2);
        var lT = 3 * kT / (Cvol(st.T, p, 400) * p.v);
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(MX(st.T), MY(lT), 4.5, 0, 7); ctx.fill();
        // 읽기
        rK.set(fmtK(kT) + ' W/(m·K)');
        rL.set(fmtL(lT));
        rP.set(peak ? (peak[0] < 10 ? peak[0].toFixed(1) : Math.round(peak[0])) + ' K 에서 ' + fmtK(peak[1]) + ' W/(m·K)' : '–');
        var r3 = rates(Math.min(3 * kB * st.T / hbar, wD), st.T, p), nm = ['경계 산란', '동위 원소 산란', '움클라프 산란'], di = r3[0] >= r3[1] && r3[0] >= r3[2] ? 0 : r3[1] >= r3[2] ? 1 : 2;
        rDom.set(nm[di]);
      }
      api.onResize(draw);
      lock.D = 3e-3; sD.set(lg(3e-3)); lock.D = null; st.D = 3e-3;
      recompute();
    },
  });
})();
