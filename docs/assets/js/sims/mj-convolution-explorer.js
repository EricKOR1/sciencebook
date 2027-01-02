/* 수학 도구 10 복소 함수와 적분 변환: 합성곱 y = h * x 를 뒤집어 옮긴 충격 응답과 겹친 넓이로 보기 */
Sims.register('mj-convolution-explorer', {
  title: '합성곱과 충격 응답 탐색기 — y(t) = ∫ h(t − τ) x(τ) dτ',
  caption: '위 그래프에서 입력 x(τ)(파랑)와 뒤집어 t만큼 옮긴 충격 응답 h(t − τ)(빨강)를 함께 보고, 시각 t를 움직이거나 재생해 보자. 두 함수의 곱 x(τ)h(t − τ)(주황으로 칠한 부분)의 넓이가 그 순간의 출력 y(t)이며, 아래 그래프에 한 점씩 쌓인다. ' +
    '1차 계는 h = e^(−t/τ)/τ, 2차 계는 H(s) = ω₀²/(s² + 2γs + ω₀²)의 충격 응답이다(두 계 모두 계단 입력의 최종 출력이 1이 되게 맞췄다). 충격 응답을 이루는 H(s)의 극(1차 계는 −1/τ 하나, 2차 계는 둘)은 s 평면 창에 ×로 나타난다. ' +
    '"직접 그리기"를 고르면 위 그래프를 끌어 입력을 그릴 수 있다. 입력의 높이는 1이며, 시간 단위는 임의이다(예제 9 조건은 ms로 읽고 출력에 V₀ = 5.0 V를 곱한다). 적분은 간격 0.005의 사다리꼴 합으로 계산했다.',
  init: function (api) {
    var TMAX = 10, N = 2000, DT = TMAX / N;
    var st = { sys: 1, tau: 1, w0: 4, gam: 0.5, inp: 'pulse', T: 2, Om: 2, t: 4 };
    var xs = new Float64Array(N + 1), hs = new Float64Array(N + 1), ys = new Float64Array(N + 1);
    var drawn = new Float64Array(N + 1);
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.62; }, label: '입력과 뒤집어 옮긴 충격 응답, 그 곱의 넓이, 출력 y(t)와 s 평면의 극' });
    var ctx = cv.ctx;

    var gS = api.group();
    var bS1 = api.button('1차 계 (τ)', function () { setSys(1); }, { parent: gS, toggle: true, pressed: true });
    var bS2 = api.button('2차 계 (ω₀, γ)', function () { setSys(2); }, { parent: gS, toggle: true });
    var sTau = api.slider({ id: 'mj-convolution-explorer-tau', label: '시간 상수 τ', min: 0.1, max: 5, step: 0.05, value: st.tau,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.tau = v; recompute(); } });
    var sW0 = api.slider({ id: 'mj-convolution-explorer-w0', label: '고유 각진동수 ω₀', min: 1, max: 10, step: 0.1, value: st.w0,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.w0 = v; recompute(); } });
    var sGam = api.slider({ id: 'mj-convolution-explorer-gam', label: '감쇠 γ', min: 0, max: 10, step: 0.05, value: st.gam,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.gam = v; recompute(); } });

    var gI = api.group();
    var inBtns = {};
    [['pulse', '사각 펄스'], ['step', '계단'], ['ramp', '경사'], ['sine', '사인파'], ['draw', '직접 그리기']].forEach(function (p) {
      inBtns[p[0]] = api.button(p[1], function () { setInp(p[0]); }, { parent: gI, toggle: true, pressed: p[0] === st.inp });
    });
    var sT = api.slider({ id: 'mj-convolution-explorer-T', label: '펄스 폭 T', min: 0.1, max: 6, step: 0.05, value: st.T,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.T = v; recompute(); } });
    var sOm = api.slider({ id: 'mj-convolution-explorer-om', label: '사인파 각진동수 Ω', min: 0.5, max: 10, step: 0.1, value: st.Om,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.Om = v; recompute(); } });
    var sTt = api.slider({ id: 'mj-convolution-explorer-t', label: '시각 t', min: 0, max: TMAX, step: 0.01, value: st.t,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.t = v; draw(); } });

    var gP = api.group();
    var bPlay = api.button('▶ 재생', function () { if (loop.wanted) { stop(); } else { start(); } }, { parent: gP, primary: true });
    api.button('예제 9 조건 (τ₀ = 1, T = 2)', function () { setSys(1); sTau.set(1); setInp('pulse'); sT.set(2); sTt.set(3); }, { parent: gP });
    api.button('2차 계: 계단 응답의 넘침', function () { setSys(2); sW0.set(4); sGam.set(1); setInp('step'); sTt.set(4); }, { parent: gP });
    api.button('2차 계: 공명 구동', function () { setSys(2); sW0.set(3); sGam.set(0.2); setInp('sine'); sOm.set(3); sTt.set(8); }, { parent: gP });

    var rY = api.readout('출력 y(t)');
    var rPole = api.readout('H(s)의 극');
    var rKind = api.readout('계');

    function show(sl, on) { sl.input.parentNode.style.display = on ? '' : 'none'; }
    function setSys(k) {
      st.sys = k;
      bS1.setAttribute('aria-pressed', k === 1 ? 'true' : 'false');
      bS2.setAttribute('aria-pressed', k === 2 ? 'true' : 'false');
      show(sTau, k === 1); show(sW0, k === 2); show(sGam, k === 2);
      recompute();
    }
    function setInp(k) {
      st.inp = k;
      Object.keys(inBtns).forEach(function (q) { inBtns[q].setAttribute('aria-pressed', q === k ? 'true' : 'false'); });
      show(sT, k === 'pulse'); show(sOm, k === 'sine');
      if (k === 'draw') { for (var i = 0; i <= N; i++) drawn[i] = 0; }
      recompute();
    }

    function hfun(t) {
      if (t < 0) return 0;
      if (st.sys === 1) return Math.exp(-t / st.tau) / st.tau;
      var w0 = st.w0, g = st.gam, w02 = w0 * w0;
      if (Math.abs(g - w0) < 1e-6) return w02 * t * Math.exp(-w0 * t);
      if (g < w0) { var wd = Math.sqrt(w02 - g * g); return w02 * Math.exp(-g * t) * Math.sin(wd * t) / wd; }
      var q = Math.sqrt(g * g - w02);
      return w02 * (Math.exp((-g + q) * t) - Math.exp((-g - q) * t)) / (2 * q);
    }
    function xfun(t, i) {
      if (t < 0) return 0;
      switch (st.inp) {
        case 'pulse': return t < st.T ? 1 : (Math.abs(t - st.T) < 1e-12 ? 0.5 : 0);
        case 'step': return 1;
        case 'ramp': return t / TMAX;
        case 'sine': return Math.sin(st.Om * t);
        default: return drawn[i];
      }
    }
    function recompute() {
      for (var i = 0; i <= N; i++) { var t = i * DT; hs[i] = hfun(t); xs[i] = xfun(t, i); }
      // 사다리꼴: y_n = Δ Σ_{j=0..n} w_j h_{n−j} x_j
      for (var n = 0; n <= N; n++) {
        var s = 0;
        for (var j = 0; j <= n; j++) {
          var w = (j === 0 || j === n) ? 0.5 : 1, xj = (j === n && xs[j] === 0.5 && st.inp === 'pulse') ? 1 : xs[j];
          s += w * hs[n - j] * xj;
        }
        ys[n] = s * DT;
      }
      draw();
    }

    function fmt(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    function poles() {
      if (st.sys === 1) return [[-1 / st.tau, 0]];
      var w0 = st.w0, g = st.gam;
      if (g < w0) { var wd = Math.sqrt(w0 * w0 - g * g); return [[-g, wd], [-g, -wd]]; }
      var q = Math.sqrt(g * g - w0 * w0); return [[-g + q, 0], [-g - q, 0]];
    }

    var geo = {};
    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      ctx.clearRect(0, 0, W, H);
      var it = Math.round(st.t / DT), tnow = it * DT;
      // 배치
      var P1, P2, PS;
      if (narrow) {
        P1 = { x: 0, y: 0, w: W, h: H * 0.38 };
        P2 = { x: 0, y: H * 0.38, w: W, h: H * 0.36 };
        PS = { x: 0, y: H * 0.74, w: W, h: H * 0.26 };
      } else {
        P1 = { x: 0, y: 0, w: W * 0.76, h: H * 0.52 };
        P2 = { x: 0, y: H * 0.52, w: W * 0.76, h: H * 0.48 };
        PS = { x: W * 0.77, y: 0, w: W * 0.23, h: H * 0.62 };
      }
      // ── 위: x(τ)와 h(t − τ), 곱
      var l = P1.x + 40, r = P1.x + P1.w - 10, tp = P1.y + 34, bt = P1.y + P1.h - 24;
      var xmax = 1;
      for (var i = 0; i <= N; i++) xmax = Math.max(xmax, Math.abs(xs[i]));
      var hmax = 1e-9; for (i = 0; i <= N; i++) hmax = Math.max(hmax, Math.abs(hs[i]));
      var hasNeg = false; for (i = 0; i <= N; i++) if (xs[i] < -1e-9 || hs[i] < -1e-9) { hasNeg = true; break; }
      var y0 = hasNeg ? (tp + bt) / 2 : bt, amp = hasNeg ? (bt - tp) / 2 : (bt - tp);
      var X = function (t) { return l + t / TMAX * (r - l); };
      geo.top = { l: l, r: r, tp: tp, bt: bt, y0: y0, amp: amp, xmax: xmax, X: X };
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(l, tp - 6); ctx.lineTo(l, bt); ctx.lineTo(r, bt); ctx.stroke();
      if (hasNeg) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(l, y0); ctx.lineTo(r, y0); ctx.stroke(); }
      // 곱 칠하기
      var prod = function (j) { return xs[j] * (it - j >= 0 ? hs[it - j] : 0); };
      var pmax = 1e-9; for (var j = 0; j <= it; j++) pmax = Math.max(pmax, Math.abs(prod(j)));
      ctx.fillStyle = T.figAmber; ctx.globalAlpha = 0.45;
      ctx.beginPath(); ctx.moveTo(X(0), y0);
      for (j = 0; j <= it; j += 2) ctx.lineTo(X(j * DT), y0 - prod(j) / pmax * amp * 0.9);
      ctx.lineTo(X(tnow), y0 - prod(it) / pmax * amp * 0.9); ctx.lineTo(X(tnow), y0); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      // x(τ)
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      for (i = 0; i <= N; i += 2) { var px = X(i * DT), py = y0 - xs[i] / xmax * amp * 0.9; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.stroke();
      // h(t − τ), τ ≤ t
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.2; ctx.beginPath();
      var first = true;
      for (j = 0; j <= N; j += 2) {
        var k = it - j, v = k >= 0 ? hs[k] : 0;
        var qx = X(j * DT), qy = y0 - v / hmax * amp * 0.9;
        if (first) { ctx.moveTo(qx, qy); first = false; } else ctx.lineTo(qx, qy);
      }
      ctx.stroke();
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(X(tnow), tp - 4); ctx.lineTo(X(tnow), bt); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('τ = t', X(tnow), tp - 8 < P1.y + 26 ? P1.y + 26 : tp - 8);
      ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody;
      var lx = P1.x + 8, ly = P1.y + 14;
      [['x(τ) 입력', T.figBlue], ['h(t − τ) 뒤집어 옮긴 충격 응답', T.figRed], ['곱(넓이 = y(t))', T.figAmber]].forEach(function (it2, q) {
        var cx2 = narrow ? lx + (q % 2) * (P1.w / 2) : lx + q * 190, cy2 = narrow ? ly + Math.floor(q / 2) * 14 : ly;
        if (narrow && q === 2) { cx2 = lx; cy2 = ly + 14; }
        if (narrow && q === 1) { cx2 = lx + P1.w * 0.36; }
        ctx.fillStyle = it2[1]; ctx.fillRect(cx2, cy2 - 8, 14, 4);
        ctx.fillStyle = T.figInk; ctx.fillText(it2[0], cx2 + 18, cy2 - 2);
      });
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
      for (var s2 = 0; s2 <= TMAX; s2 += 2) ctx.fillText(String(s2), X(s2), bt + 13);
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText('τ', r, bt - 4);
      ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted;
      if (st.inp === 'draw') ctx.fillText('여기를 끌어 입력을 그려 보세요', l + 8, tp + 10);
      if (!narrow) { ctx.textAlign = 'right'; } ctx.fillText(narrow ? '' : '세로 크기는 곡선마다 맞춤', r, tp - 8 < P1.y + 40 ? P1.y + 40 : tp - 8); ctx.textAlign = 'left';

      // ── 아래: y(t)
      l = P2.x + 40; r = P2.x + P2.w - 10; tp = P2.y + 26; bt = P2.y + P2.h - 26;
      var ymin = 0, ymax = 0;
      for (i = 0; i <= N; i++) { ymin = Math.min(ymin, ys[i], xs[i]); ymax = Math.max(ymax, ys[i], xs[i]); }
      if (ymax - ymin < 1e-6) ymax = 1;
      var pad = (ymax - ymin) * 0.08; ymin -= pad; ymax += pad;
      var X2 = function (t) { return l + t / TMAX * (r - l); }, Y2 = function (v) { return bt - (v - ymin) / (ymax - ymin) * (bt - tp); };
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(l, tp); ctx.lineTo(l, bt); ctx.lineTo(r, bt); ctx.stroke();
      ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(l, Y2(0)); ctx.lineTo(r, Y2(0)); ctx.stroke();
      ctx.strokeStyle = T.figBlue; ctx.globalAlpha = 0.45; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.beginPath();
      for (i = 0; i <= N; i += 2) { if (i === 0) ctx.moveTo(X2(0), Y2(xs[0])); else ctx.lineTo(X2(i * DT), Y2(xs[i])); }
      ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.6; ctx.beginPath();
      for (i = 0; i <= it; i++) { if (i === 0) ctx.moveTo(X2(0), Y2(ys[0])); else ctx.lineTo(X2(i * DT), Y2(ys[i])); }
      ctx.stroke();
      ctx.beginPath(); ctx.arc(X2(tnow), Y2(ys[it]), 5, 0, Math.PI * 2); ctx.fillStyle = T.figViolet; ctx.fill();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
      for (s2 = 0; s2 <= TMAX; s2 += 2) ctx.fillText(String(s2), X2(s2), bt + 13);
      ctx.textAlign = 'right';
      [ymin + pad, ymax - pad].forEach(function (v) { if (Math.abs(v) > 1e-9) ctx.fillText(fmt(v, 2), l - 3, Y2(v) + 4); });
      ctx.fillText('0', l - 3, Y2(0) + 4);
      ctx.font = '11px ' + T.fontBody; ctx.fillText('t', r, bt - 4);
      ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody;
      ctx.fillStyle = T.figViolet; ctx.fillRect(P2.x + 8, P2.y + 6, 14, 4);
      ctx.fillStyle = T.figInk; ctx.fillText('출력 y(t) = (h * x)(t)', P2.x + 26, P2.y + 12);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('점선: 입력 x(t) (같은 눈금)', r, P2.y + 12); ctx.textAlign = 'left';

      // ── s 평면
      var ps = poles();
      var cx = PS.x + PS.w * (narrow ? 0.7 : 0.62), cy = PS.y + PS.h / 2, rad = Math.min(PS.w * (narrow ? 0.25 : 0.55), PS.h * 0.36);
      var ext = 1; ps.forEach(function (p) { ext = Math.max(ext, Math.abs(p[0]), Math.abs(p[1])); });
      ext *= 1.15;
      var sx = function (v) { return cx + v / ext * rad; }, sy = function (v) { return cy - v / ext * rad; };
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('s 평면의 극', PS.x + 6, PS.y + (narrow ? 20 : 14));
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(PS.x + 6, cy); ctx.lineTo(PS.x + PS.w - 4, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - rad - 6); ctx.lineTo(cx, cy + rad + 6); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('Re s', PS.x + PS.w - 4, cy + 13); ctx.textAlign = 'left'; ctx.fillText('Im s', cx + 4, cy - rad - 4);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.6;
      ps.forEach(function (p) {
        var a = sx(p[0]), b = sy(p[1]);
        ctx.beginPath(); ctx.moveTo(a - 6, b - 6); ctx.lineTo(a + 6, b + 6); ctx.moveTo(a - 6, b + 6); ctx.lineTo(a + 6, b - 6); ctx.stroke();
      });
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('가로·세로 같은 눈금', PS.x + 6, narrow ? PS.y + 36 : cy + rad + 22);

      // 읽기 값
      rY.set('y(' + tnow.toFixed(2) + ') = ' + fmt(ys[it], 3));
      rPole.set(ps.map(function (p) { return p[1] === 0 ? fmt(p[0], 2) : fmt(p[0], 2) + (p[1] > 0 ? ' + ' : ' − ') + Math.abs(p[1]).toFixed(2) + 'i'; }).join(', '));
      rKind.set(st.sys === 1 ? '1차 계, h = e^(−t/τ)/τ' : (st.gam < st.w0 - 1e-6 ? '2차 계, 과소 감쇠' : Math.abs(st.gam - st.w0) < 1e-6 ? '2차 계, 임계 감쇠' : '2차 계, 과다 감쇠'));
    }

    // 직접 그리기
    var last = null;
    function pointer(e) {
      if (st.inp !== 'draw' || !geo.top) return;
      var rc = cv.canvas.getBoundingClientRect(), g = geo.top;
      var px = e.clientX - rc.left, py = e.clientY - rc.top;
      if (px < g.l || px > g.r || py < g.tp - 10 || py > g.bt + 10) { last = null; return; }
      var t = (px - g.l) / (g.r - g.l) * TMAX;
      var v = Math.max(-1, Math.min(1, (g.y0 - py) / (g.amp * 0.9)));
      if (g.y0 >= g.bt - 1) v = Math.max(0, v);
      var i = Math.round(t / DT);
      if (last) {
        var a = Math.min(last[0], i), b = Math.max(last[0], i);
        for (var k = a; k <= b; k++) { drawn[k] = b === a ? v : last[1] + (v - last[1]) * (k - last[0]) / (i - last[0]); }
      } else drawn[i] = v;
      last = [i, v];
      e.preventDefault();
      recompute();
    }
    var down = false;
    cv.canvas.addEventListener('pointerdown', function (e) { if (st.inp !== 'draw') return; down = true; last = null; try { cv.canvas.setPointerCapture(e.pointerId); } catch (er) {} pointer(e); });
    cv.canvas.addEventListener('pointermove', function (e) { if (down) pointer(e); });
    cv.canvas.addEventListener('pointerup', function () { down = false; last = null; });
    cv.canvas.addEventListener('pointercancel', function () { down = false; last = null; });
    cv.canvas.style.touchAction = 'pan-y';

    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      var nt = st.t + dt * 1.6;
      if (nt >= TMAX) { nt = TMAX; stop(); }
      sTt.set(nt);
    });
    function start() { if (st.t >= TMAX - 1e-6) sTt.set(0); loop.play(); bPlay.textContent = '❚❚ 멈춤'; }
    function stop() { loop.pause(); bPlay.textContent = '▶ 재생'; }
    loop.pause();

    setSys(1); setInp('pulse');
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    recompute();
  },
});
