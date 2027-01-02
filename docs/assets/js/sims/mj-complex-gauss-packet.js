/* 양자역학 1 ⑪: 복소 가우스 파동 묶음의 자유 시간 변화 — Re Ψ, Im Ψ, |Ψ|², 확률 흐름 j 와 속도장 v = j/ρ, σx(t)·σp·σxσp/ħ.
   처음 상태 Ψ(x,0) = (2πσ₀²)^{−1/4} exp(−x²/4σ₀² + iβx² + ik₀x) (β < 0 이면 모이는 묶음, 원고 ⑦의 처프 약속).
   해석해: x̃ = x/σ₀, t̃ = t/τ, τ = 2mσ₀²/ħ (그러면 ħ/m = 2σ₀²/τ), κ = k₀σ₀, b = βσ₀², a = 1/4 − ib, D = 1 + 4iat̃ 일 때
     Ψ̃ = (2π)^{−1/4} D^{−1/2} exp[−a(x̃ − 2κt̃)²/D + iκx̃ − iκ²t̃]
   (b = 0 이면 원고의 Ψ(x,t), 복소 폭 σ₀²(1 + it/τ) 와 같다). j̃ = 2 Im(Ψ̃*∂Ψ̃) (1/τ 단위), v = j/ρ (σ₀/τ 단위),
   σx² = σ₀²/(4 Re(a/D)), σpσ₀/ħ = √(1/4 + 4b²). 입자와 σ₀ 는 실제 시간 눈금 τ 만 바꾼다. */
Sims.register('mj-complex-gauss-packet', {
  title: '복소 가우스 파동 묶음 — 위상, 확률 흐름, 퍼짐',
  caption: '처음 폭 σ₀, 중심 파수 k₀σ₀, 처음 처프 βσ₀² 와 입자를 고르고 재생해 보자. 위 창은 파동 함수의 실수부(파랑 실선)·허수부(주황 점선)와 |Ψ|²(회색 칠)이며, "위상 색 표시"를 누르면 |Ψ| 막대를 위상 arg Ψ 의 색으로 칠한다. 가운데 창은 확률 흐름 j(초록 칠)와 속도장 v = j/ρ(보라 선, 오른쪽 눈금)로, 퍼지는 묶음에서는 앞쪽이 빠르고 뒤쪽이 느린 직선이 된다. 아래 창은 폭 σₓ(t), 일정한 σₚ, 불확정성 곱 σₓσₚ/ħ 이다. β < 0 이면 묶음이 먼저 좁아졌다가 퍼지고, 가장 좁은 순간 σₓσₚ = ħ/2 가 된다. 자유 입자의 해석해를 그대로 계산하며, x 는 σ₀, t 는 퍼짐 시간 τ = 2mσ₀²/ħ 단위이다. 입자와 σ₀ 는 모양을 바꾸지 않고 실제 시간 눈금(τ)만 바꾼다.',
  init: function (api) {
    var HBAR = 1.054571817e-34;
    var parts = [
      { key: 'e', name: '전자', m: 9.1093837e-31 },
      { key: 'rb', name: '루비듐-87 원자', m: 1.443e-25 },
      { key: 'c60', name: 'C₆₀ 분자', m: 1.197e-24 },
    ];
    var st = { p: 0, ls: Math.log10(2), kap: 3, b: 0, t: 0, speed: 1, phase: false };
    var XL = -8, XR = 28, NX = 481;

    // 복소수 도우미 [re, im]
    function cmul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
    function cdiv(a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }
    function cexp(z) { var e = Math.exp(z[0]); return [e * Math.cos(z[1]), e * Math.sin(z[1])]; }
    function csqrt(z) { var r = Math.hypot(z[0], z[1]), s = Math.sqrt((r + z[0]) / 2), t = Math.sqrt(Math.max((r - z[0]) / 2, 0)); return [s, z[1] < 0 ? -t : t]; }
    var N0 = Math.pow(2 * Math.PI, -0.25);
    function coefs(t) {
      var a = [0.25, -st.b];
      var D = [1 - 4 * a[1] * t, 4 * a[0] * t];       // 1 + 4iat
      var aD = cdiv(a, D);
      var pre = cdiv([N0, 0], csqrt(D));
      return { aD: aD, pre: pre, xc: 2 * st.kap * t };
    }
    function psi(x, t, K) {
      var y = x - K.xc;
      var ex = [-K.aD[0] * y * y, -K.aD[1] * y * y + st.kap * x - st.kap * st.kap * t];
      return cmul(K.pre, cexp(ex));
    }
    // ∂Ψ/Ψ = −2(a/D)y + iκ → v = 2 Im(∂Ψ/Ψ) = 2κ − 4 Im(a/D) y
    function vel(x, K) { return 2 * st.kap - 4 * K.aD[1] * (x - K.xc); }
    function sigx(t) { return Math.sqrt(1 / (4 * coefs(t).aD[0])); }
    function sigp() { return Math.sqrt(0.25 + 4 * st.b * st.b); }
    function tmax() {
      var tm = 4;
      for (var k = 1; k <= 400; k++) { var t = 4 * k / 400; if (2 * st.kap * t + 2.5 * sigx(t) > XR) { tm = t; break; } }
      return Math.max(tm, 0.5);
    }
    function tau() { var s0 = Math.pow(10, st.ls) * 1e-9; return 2 * parts[st.p].m * s0 * s0 / HBAR; }

    var scale = { j: 1, vlo: -1, vhi: 1, tm: 4 };
    function rescale() {
      scale.tm = tmax();
      var jm = 0, vlo = Infinity, vhi = -Infinity;
      for (var k = 0; k <= 24; k++) {
        var t = scale.tm * k / 24, K = coefs(t), s = sigx(t);
        for (var i = 0; i < 120; i++) {
          var x = K.xc - 3 * s + 6 * s * i / 119, p = psi(x, t, K), r = p[0] * p[0] + p[1] * p[1];
          jm = Math.max(jm, Math.abs(r * vel(x, K)));
          if (Math.abs(x - K.xc) <= 2 * s) { var v = vel(x, K); vlo = Math.min(vlo, v); vhi = Math.max(vhi, v); }
        }
      }
      var pad = Math.max(0.15 * (vhi - vlo), 0.5);
      scale.j = Math.max(jm * 1.1, 0.05); scale.vlo = vlo - pad; scale.vhi = vhi + pad;
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.78; }, label: '복소 가우스 파동 묶음의 실수부·허수부·확률 밀도, 확률 흐름과 속도장, 폭과 불확정성 곱의 시간 변화' });
    var ctx = cv.ctx;
    var gP = api.group();
    var pb = parts.map(function (p, i) {
      return api.button(p.name, function () { st.p = i; pb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: i === 0, parent: gP });
    });
    api.slider({ id: 'mj-complex-gauss-packet-s0', label: '처음 폭 σ₀', min: -1, max: 3, step: 0.05, value: st.ls,
      format: function (v) { var s = Math.pow(10, v); return (s < 1 ? s.toFixed(2) : s < 10 ? s.toFixed(1) : s.toFixed(0)) + ' nm'; }, onInput: function (v) { st.ls = v; draw(); } });
    api.slider({ id: 'mj-complex-gauss-packet-k0', label: '중심 파수 k₀σ₀', min: 0, max: 5, step: 0.1, value: st.kap,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.kap = v; restart(); } });
    api.slider({ id: 'mj-complex-gauss-packet-b', label: '처음 처프 βσ₀²', min: -0.6, max: 0.6, step: 0.05, value: st.b,
      format: function (v) { return (Math.abs(v) < 1e-9 ? '0' : v.toFixed(2).replace('-', '−')) + (v < -1e-9 ? ' (모임)' : v > 1e-9 ? ' (흩어짐)' : ''); }, onInput: function (v) { st.b = v; restart(); } });
    api.slider({ id: 'mj-complex-gauss-packet-speed', label: '재생 빠르기', min: 0.25, max: 2, step: 0.25, value: 1,
      format: function (v) { return '×' + v; }, onInput: function (v) { st.speed = v; } });
    var gB = api.group();
    var playBtn = api.button(api.reduced ? '재생' : '멈춤', function () {
      if (loop.wanted) { loop.pause(); playBtn.textContent = '재생'; }
      else { if (st.t >= scale.tm) st.t = 0; loop.play(); playBtn.textContent = '멈춤'; }
    }, { primary: true, parent: gB });
    api.button('한 걸음 (0.25τ)', function () { st.t = Math.min(st.t + 0.25, scale.tm); draw(); }, { parent: gB });
    api.button('처음부터', function () { st.t = 0; draw(); }, { parent: gB });
    var phBtn = api.button('위상 색 표시', function () { st.phase = !st.phase; phBtn.setAttribute('aria-pressed', st.phase ? 'true' : 'false'); draw(); }, { toggle: true, parent: gB });
    var rTau = api.readout('퍼짐 시간 τ'), rT = api.readout('시각 t'), rS = api.readout('σₓ/σ₀'), rU = api.readout('σₓσₚ/ħ'), rV = api.readout('군속도 v_g');

    function restart() { st.t = 0; rescale(); draw(); }
    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      st.t += dt * 0.5 * st.speed;
      if (st.t >= scale.tm) { st.t = 0; }
      draw();
    });
    if (api.reduced) loop.pause();

    function sci(v, unit) {
      if (!isFinite(v)) return '–';
      if (v === 0) return '0 ' + unit;
      var e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e);
      if (m >= 9.95) { m /= 10; e += 1; }
      if (e >= -2 && e <= 3) return (Math.abs(v) < 10 ? v.toPrecision(2) : v.toFixed(0)) + ' ' + unit;
      var sup = String(e).replace('-', '⁻').replace(/[0-9]/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; });
      return m.toFixed(1) + '×10' + sup + ' ' + unit;
    }
    function tick(T, txt, x, y, align) { ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = align || 'right'; ctx.fillText(txt, x, y); }
    function lab(T, txt, x, y, col, align, font) { ctx.font = font || ('12px ' + T.fontBody); ctx.fillStyle = col; ctx.textAlign = align || 'left'; ctx.fillText(txt, x, y); }
    function frame(T, x0, y0, w, h) { ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + h); ctx.lineTo(x0 + w, y0 + h); ctx.stroke(); }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      ctx.clearRect(0, 0, W, H);
      var L = 46, R = W - (narrow ? 40 : 52), pw = R - L;
      var g = 30, top = 22, avail = H - top - 2 * g - 36;
      var b1 = { y: top, h: avail * 0.40 }, b2 = { y: top + avail * 0.40 + g, h: avail * 0.28 }, b3 = { y: top + avail * 0.68 + 2 * g, h: avail * 0.32 };
      function X(x) { return L + (x - XL) / (XR - XL) * pw; }
      var t = st.t, K = coefs(t);
      var xs = [], P = [];
      for (var i = 0; i < NX; i++) { var x = XL + (XR - XL) * i / (NX - 1); xs.push(x); P.push(psi(x, t, K)); }

      // 1) 파동 함수
      var A = 1.12, Y1 = function (v) { return b1.y + b1.h / 2 - v / A * (b1.h / 2); };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, Y1(0)); ctx.lineTo(R, Y1(0)); ctx.stroke();
      if (st.phase) {
        var bw = Math.max(pw / NX, 1.2);
        for (i = 0; i < NX; i += 1) {
          var mag = Math.hypot(P[i][0], P[i][1]); if (mag < 0.004) continue;
          var hue = (Math.atan2(P[i][1], P[i][0]) * 180 / Math.PI + 360) % 360;
          ctx.fillStyle = 'hsl(' + hue.toFixed(0) + ',75%,' + (T.dark ? '62%' : '48%') + ')';
          ctx.fillRect(X(xs[i]) - bw / 2, Y1(mag), bw + 0.4, Y1(0) - Y1(mag));
        }
        // 색 띠 범례
        var lx = R - 120, ly = b1.y + 4;
        for (var hh = 0; hh < 100; hh++) { ctx.fillStyle = 'hsl(' + (hh * 3.6).toFixed(0) + ',75%,' + (T.dark ? '62%' : '48%') + ')'; ctx.fillRect(lx + hh, ly, 1.2, 8); }
        tick(T, '0', lx, ly + 20, 'center'); tick(T, 'π', lx + 50, ly + 20, 'center'); tick(T, '2π', lx + 100, ly + 20, 'center');
        lab(T, 'arg Ψ', lx - 6, ly + 8, T.figMuted, 'right');
        lab(T, '|Ψ| (막대 색 = 위상)', L + 6, b1.y + 12, T.figMuted);
      } else {
        ctx.fillStyle = T.figLine; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(X(XL), Y1(0));
        for (i = 0; i < NX; i++) ctx.lineTo(X(xs[i]), Y1(P[i][0] * P[i][0] + P[i][1] * P[i][1]));
        ctx.lineTo(X(XR), Y1(0)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.6; ctx.beginPath();
        for (i = 0; i < NX; i++) { var yy = Y1(P[i][0] * P[i][0] + P[i][1] * P[i][1]); if (i) ctx.lineTo(X(xs[i]), yy); else ctx.moveTo(X(xs[i]), yy); }
        ctx.stroke();
        ctx.setLineDash([6, 4]); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.5; ctx.beginPath();
        for (i = 0; i < NX; i++) { yy = Y1(P[i][1]); if (i) ctx.lineTo(X(xs[i]), yy); else ctx.moveTo(X(xs[i]), yy); }
        ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.6; ctx.beginPath();
        for (i = 0; i < NX; i++) { yy = Y1(P[i][0]); if (i) ctx.lineTo(X(xs[i]), yy); else ctx.moveTo(X(xs[i]), yy); }
        ctx.stroke();
        lab(T, '— Re Ψ', L + 6, b1.y + 12, T.figBlue);
        lab(T, '- - Im Ψ', L + 66, b1.y + 12, T.figAmber);
        lab(T, '■ |Ψ|²', L + 130, b1.y + 12, T.figMuted);
      }
      frame(T, L, b1.y, pw, b1.h);
      tick(T, '1', L - 5, Y1(1) + 4); tick(T, '0', L - 5, Y1(0) + 4); tick(T, '−1', L - 5, Y1(-1) + 4);
      ctx.setLineDash([2, 3]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(X(K.xc), b1.y); ctx.lineTo(X(K.xc), b3.y - g + 4); ctx.stroke(); ctx.setLineDash([]);

      // 2) 흐름과 속도장
      var Yj = function (v) { return b2.y + b2.h - v / scale.j * b2.h * 0.92; };
      var jmin = 0; for (i = 0; i < NX; i++) jmin = Math.min(jmin, (P[i][0] * P[i][0] + P[i][1] * P[i][1]) * vel(xs[i], K));
      if (st.kap === 0) Yj = function (v) { return b2.y + b2.h / 2 - v / scale.j * b2.h * 0.46; };
      ctx.fillStyle = T.figTeal; ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.moveTo(X(XL), Yj(0));
      for (i = 0; i < NX; i++) ctx.lineTo(X(xs[i]), Yj((P[i][0] * P[i][0] + P[i][1] * P[i][1]) * vel(xs[i], K)));
      ctx.lineTo(X(XR), Yj(0)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.8; ctx.beginPath();
      for (i = 0; i < NX; i++) { yy = Yj((P[i][0] * P[i][0] + P[i][1] * P[i][1]) * vel(xs[i], K)); if (i) ctx.lineTo(X(xs[i]), yy); else ctx.moveTo(X(xs[i]), yy); }
      ctx.stroke();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, Yj(0)); ctx.lineTo(R, Yj(0)); ctx.stroke();
      var Yv = function (v) { return b2.y + b2.h - (v - scale.vlo) / (scale.vhi - scale.vlo) * b2.h; };
      var s = sigx(t);
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.2; ctx.beginPath();
      var x1 = Math.max(K.xc - 2 * s, XL), x2 = Math.min(K.xc + 2 * s, XR);
      ctx.moveTo(X(x1), Yv(vel(x1, K))); ctx.lineTo(X(x2), Yv(vel(x2, K))); ctx.stroke();
      frame(T, L, b2.y, pw, b2.h);
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(R, b2.y); ctx.lineTo(R, b2.y + b2.h); ctx.stroke();
      [scale.vlo, (scale.vlo + scale.vhi) / 2, scale.vhi].forEach(function (v, k) {
        var yv = Yv(v); if (k === 0) yv -= 2; if (k === 2) yv += 8;
        ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figViolet; ctx.textAlign = 'left'; ctx.fillText((Math.abs(v) < 0.05 ? 0 : v).toFixed(1).replace('-', '−'), R + 4, yv + 3);
      });
      lab(T, 'j (1/τ)', L + 6, b2.y + 12, T.figTeal);
      lab(T, narrow ? '— v = j/ρ (σ₀/τ)' : '— v = j/ρ (σ₀/τ, |x − ⟨x⟩| ≤ 2σₓ)', L + 62, b2.y + 12, T.figViolet);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (var xt = -5; xt <= 25; xt += 5) ctx.fillText(String(xt).replace('-', '−'), X(xt), b2.y + b2.h + 13);
      lab(T, 'x/σ₀', R, b2.y + b2.h + 26, T.figInk, 'right', 'italic 12px ' + T.fontBody);

      // 3) σx(t), σp, σxσp/ħ
      var tm = scale.tm, ymax = 0;
      for (i = 0; i <= 100; i++) ymax = Math.max(ymax, sigx(tm * i / 100), sigp() * sigx(tm * i / 100));
      ymax = Math.max(Math.ceil(ymax * 1.15 * 2) / 2, 1.5);
      var Xt = function (tt) { return L + tt / tm * pw; }, Yt = function (v) { return b3.y + b3.h - v / ymax * b3.h; };
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(L, Yt(0.5)); ctx.lineTo(R, Yt(0.5)); ctx.stroke(); ctx.setLineDash([]);
      function curve(f, col, w, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath();
        for (var k = 0; k <= 160; k++) { var tt = tm * k / 160, yv = Yt(f(tt)); if (k) ctx.lineTo(Xt(tt), yv); else ctx.moveTo(Xt(tt), yv); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      curve(sigx, T.figBlue, 2.2);
      curve(function () { return sigp(); }, T.figRed, 1.8, [7, 4]);
      curve(function (tt) { return sigp() * sigx(tt); }, T.figInk, 1.8);
      [[sigx(t), T.figBlue], [sigp() * sigx(t), T.figInk]].forEach(function (q) { ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(Xt(t), Yt(q[0]), 4, 0, 2 * Math.PI); ctx.fill(); });
      frame(T, L, b3.y, pw, b3.h);
      tick(T, '0', L - 5, Yt(0) + 4); if (Yt(0) - Yt(0.5) >= 12) tick(T, '0.5', L - 5, Yt(0.5) + 4); tick(T, String(ymax), L - 5, Yt(ymax) + 8);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (var k = 0; k <= Math.floor(tm + 1e-9); k++) ctx.fillText(String(k), Xt(k), b3.y + b3.h + 13);
      lab(T, 't/τ', R, b3.y + b3.h + 26, T.figInk, 'right', 'italic 12px ' + T.fontBody);
      var lx3 = L + 6, ly3 = b3.y + 12;
      lab(T, '— σₓ/σ₀', lx3, ly3, T.figBlue);
      lab(T, '- - σₚσ₀/ħ', lx3 + 70, ly3, T.figRed);
      lab(T, '— σₓσₚ/ħ', lx3 + (narrow ? 0 : 156), ly3 + (narrow ? 16 : 0), T.figInk);
      lab(T, 'ħ/2', R - 4, Yt(0.5) - 4, T.figMuted, 'right', '11px ' + T.fontBody);

      // 읽기 값
      var ta = tau();
      rTau.set(sci(ta, 's'));
      rT.set(t.toFixed(2) + 'τ = ' + sci(t * ta, 's'));
      rS.set(sigx(t).toFixed(2));
      rU.set((sigp() * sigx(t)).toFixed(3));
      var s0 = Math.pow(10, st.ls) * 1e-9;
      rV.set(sci(HBAR * st.kap / s0 / parts[st.p].m, 'm/s'));
    }
    rescale();
    api.onResize(draw);
    draw();
  },
});
