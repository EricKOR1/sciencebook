/* 양자역학 7 스핀과 각운동량의 덧셈: 블로흐 구 위의 라모어 세차와 라비 진동 (3D) — 실험실 틀/회전 틀, 펄스, P↓(t) 와 라비 공식, 공명선 */
Sims.register('mj-bloch-sphere-rabi', {
  title: '블로흐 구 위의 스핀 — 라모어 세차와 라비 진동',
  caption: '양성자처럼 γ > 0 인 스핀 1/2 이 z 방향 장 B₀ (라모어 진동수 ω₀ = γB₀) 와, xy 평면에서 위에서 보아 시계 방향으로 각진동수 ω 로 도는 장 B₁ (라비 진동수 Ω = γB₁) 속에 있다. ⟨S⟩ 의 방향은 블로흐 방정식 d⟨S⟩/dt = γ⟨S⟩ × B(t) 를 실험실 틀에서 4차 룽게–쿠타법(시간 간격 0.0005 μs, 펄스 끝에서 걸음을 정확히 끊음)으로 적분해 그렸고, 파란 선은 화살표 끝의 자취이다. \'회전 틀\'로 바꾸면 같은 운동을 장과 함께 도는 틀(x′, y′, z)에서 본다: 빠른 세차가 사라지고 스핀이 유효 장 B_eff ∝ (Ω, 0, −Δ) (주황 화살표) 둘레의 원뿔을 돈다. 아래 왼쪽 그래프는 뒤집힐 확률 P↓(t) (실선: 수치 적분, 점선: 라비 공식 (Ω²/W²) sin²(Wt/2), W = √(Ω² + Δ²)), 오른쪽은 최댓값 Ω²/W² 의 로런츠 곡선과 지금의 어긋남 Δ = ω − ω₀ 이다. 공명(Δ = 0)에서 π 펄스는 북극에서 +y′ 를 지나 남극으로 보내고, Δ = Ω 에서는 연속으로 쪼여도 P↓ 가 0.5 까지만 오른다. 진동수는 ω/2π 를 MHz 로 적었고, 화면의 시간은 실제보다 수백만 배 느리게 흐른다. 이완(T₁, T₂)은 없다고 두었다.',
  init: function (api) {
    var TAU = 2 * Math.PI, D2R = Math.PI / 180, H = 5e-4;          // 시간 단위 μs, 각진동수 rad/μs
    var GP = 42.577;                                                  // 양성자 γ/2π (MHz/T)
    var P = { f0: 6, fR: 1, fD: 0, mode: 'cont', ang: 180, frame: 'lab' };
    var st = { S: [0, 0, 1], t: 0, playing: !api.reduced, speed: 0.25, trailL: [], trailR: [], hist: [] };
    function w0() { return TAU * P.f0; }
    function Om() { return TAU * P.fR; }
    function De() { return TAU * P.fD; }
    function wd() { return w0() + De(); }
    function tp() { return P.mode === 'pulse' ? P.ang * D2R / Om() : Infinity; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function hvec(t) {   // γB(t) (rad/μs), 장 B₁(cos ωt, −sin ωt, 0) 은 펄스 동안만
      var on = t < tp() - 1e-12, o = on ? Om() : 0, w = wd();
      return [o * Math.cos(w * t), -o * Math.sin(w * t), w0()];
    }
    function f(S, t) { return cross(S, hvec(t)); }   // dS/dt = S × γB
    function rk4(h) {
      var S = st.S, t = st.t, k1 = f(S, t);
      var s2 = S.map(function (x, i) { return x + h / 2 * k1[i]; }), k2 = f(s2, t + h / 2);
      var s3 = S.map(function (x, i) { return x + h / 2 * k2[i]; }), k3 = f(s3, t + h / 2);
      var s4 = S.map(function (x, i) { return x + h * k3[i]; }), k4 = f(s4, t + h);
      st.S = S.map(function (x, i) { return x + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
      st.t = t + h;
    }
    function advance(T) {   // 펄스 끝(불연속)에서 걸음을 정확히 끊는다
      while (st.t < T - 1e-12) {
        var h = Math.min(H, T - st.t), e = tp();
        if (st.t < e - 1e-12 && st.t + h > e) h = e - st.t;
        rk4(h);
      }
      var n = Math.hypot(st.S[0], st.S[1], st.S[2]); st.S = st.S.map(function (x) { return x / n; });
    }
    function rotFrame(S, t) { var c = Math.cos(wd() * t), s = Math.sin(wd() * t); return [S[0] * c - S[1] * s, S[0] * s + S[1] * c, S[2]]; }
    function rabiP(t) {
      var o = Om(), d = De(), W = Math.hypot(o, d), te = Math.min(t, tp());
      return o * o / (W * W) * Math.pow(Math.sin(W * te / 2), 2);
    }
    function window_() { var tw = 2.5 / P.fR; if (P.mode === 'pulse') tw = Math.max(tw, 1.6 * tp()); return tw; }
    function reset() {
      st.playing = !api.reduced; if (pb) pb.setAttribute('aria-pressed', 'false');
      st.S = [0, 0, 1]; st.t = 0; st.trailL = [[0, 0, 1]]; st.trailR = [[0, 0, 1]]; st.hist = [[0, 0]];
      show(); S3.redraw(); draw2d();
    }
    function sample() {
      st.trailL.push(st.S.slice()); st.trailR.push(rotFrame(st.S, st.t));
      if (st.trailL.length > 4000) { st.trailL.shift(); st.trailR.shift(); }
      st.hist.push([st.t, (1 - st.S[2]) / 2]);
    }
    function fmt(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    var rT = api.readout('시간 '), rP = api.readout('P↓ (수치) '), rPt = api.readout('P↓ (라비 공식) '), rD = api.readout('Δ/2π '), rW = api.readout('W/2π '), rTh = api.readout('θ_eff '), rB = api.readout('양성자라면 ');
    function show() {
      var o = Om(), d = De(), W = Math.hypot(o, d);
      rT.set(st.t.toFixed(3) + ' μs' + (P.mode === 'pulse' ? (st.t >= tp() - 1e-9 ? ' (펄스 끝남)' : ' (펄스 중)') : ''));
      rP.set(((1 - st.S[2]) / 2).toFixed(3));
      rPt.set(rabiP(st.t).toFixed(3));
      rD.set(fmt(P.fD, 2) + ' MHz');
      rW.set((W / TAU).toFixed(2) + ' MHz');
      rTh.set((Math.acos(-d / W) / D2R).toFixed(1) + '°');
      rB.set('B₀ = ' + (P.f0 / GP).toFixed(3) + ' T, B₁ = ' + (P.fR / GP * 1e3).toFixed(1) + ' mT');
    }

    // ── 3D 장면: 물리 (x, y, z) → 장면 (y, z, x)
    function sc(p) { return [p[1], p[2], p[0]]; }
    var S3 = api.scene3d({
      yaw: -0.5, pitch: 0.3, dist: 14, scale: 0.2,
      aspect: function (w) { return w < 560 ? 0.95 : 0.55; },
      label: '블로흐 구 위에서 스핀 기댓값 화살표가 그리는 자취와 장 화살표',
      draw: function (g, T) {
        var rot = P.frame === 'rot', t = st.t;
        g.circle(sc([0, 0, 0]), 1, sc([0, 0, 1]), T.figLine, { width: 1.2 });
        g.circle(sc([0, 0, 0]), 1, sc([0, 1, 0]), T.figLine, { width: 0.8, dash: [3, 4] });
        g.circle(sc([0, 0, 0]), 1, sc([1, 0, 0]), T.figLine, { width: 0.8, dash: [3, 4] });
        var nm = rot ? ['x′', 'y′', 'z'] : ['x', 'y', 'z'];
        [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(function (e, i) {
          g.line(sc(e.map(function (v) { return -v; })), sc(e), T.figMuted, { width: 0.9, dash: [4, 3] });
          g.arrow(sc(e), sc(e.map(function (v) { return v * 1.35; })), T.figMuted, { width: 1.3, head: 7 });
          g.text(sc(e.map(function (v) { return v * 1.5; })), nm[i], { color: T.figMuted, size: 13 });
        });
        g.text(sc([0, 0, 1.12]), '|↑⟩', { color: T.figBlue, size: 13, dx: -18 });
        g.text(sc([0, 0, -1.12]), '|↓⟩', { color: T.figBlue, size: 13, dx: -18 });
        var on = t < tp() - 1e-12;
        if (!rot) {
          g.arrow(sc([0, 0, 1.05]), sc([0, 0, 1.6]), T.figTeal, { width: 3, head: 10 });
          g.text(sc([0, 0, 1.72]), 'B₀', { color: T.figTeal, size: 13, bold: true, dx: 14 });
          if (on) {
            var b = [0.6 * Math.cos(wd() * t), -0.6 * Math.sin(wd() * t), 0];
            g.arrow(sc([0, 0, 0]), sc(b), T.figViolet, { width: 2.6, head: 9 });
            g.text(sc(b.map(function (v) { return v * 1.25; })), 'B₁', { color: T.figViolet, size: 13, bold: true });
          }
        } else {
          var o = on ? Om() : 0, d = De(), W = Math.hypot(o, d);
          if (W > 1e-9) {
            var e = [o / W, 0, -d / W];
            g.arrow(sc([0, 0, 0]), sc(e.map(function (v) { return v * 1.3; })), T.figAmber, { width: 3, head: 10 });
            g.text(sc(e.map(function (v) { return v * 1.48; })), 'B_eff', { color: T.figAmber, size: 13, bold: true });
          }
        }
        var tr = rot ? st.trailR : st.trailL;
        if (tr.length > 1) g.path(tr.map(sc), T.figBlue, { width: 1.5 });
        var Sv = rot ? rotFrame(st.S, t) : st.S;
        g.arrow(sc([0, 0, 0]), sc(Sv), T.figRed, { width: 3.2, head: 11 });
        g.sphere(sc(Sv), 0.045, T.figRed, { flat: true });
        g.text(sc(Sv.map(function (v) { return v * 1.18; })), '⟨S⟩', { color: T.figRed, size: 13, bold: true });
      },
    });

    // ── 2D 그래프
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.32; }, label: '뒤집힐 확률의 시간 그래프와 공명선' });
    var ctx = cv.ctx;
    function frame(T, x0, y0, w, h, xl, xr, xt, yt) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + h); ctx.lineTo(x0 + w, y0 + h); ctx.stroke();
      ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(x0, y0 + h / 2); ctx.lineTo(x0 + w, y0 + h / 2); ctx.moveTo(x0, y0); ctx.lineTo(x0 + w, y0); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText('1', x0 - 4, y0); ctx.fillText('0.5', x0 - 4, y0 + h / 2); ctx.fillText('0', x0 - 4, y0 + h);
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(xl, x0, y0 + h + 3); ctx.fillText(xr, x0 + w, y0 + h + 3);
      ctx.fillStyle = T.figInk; ctx.fillText(xt, x0 + w / 2, y0 + h + 3);
      ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(yt, x0 + 4, y0 - 6);
    }
    function drawP(T, x0, y0, w, h) {
      var tw = window_();
      frame(T, x0, y0, w, h, '0', tw.toFixed(2) + ' μs', '시간 t', 'P↓(t)');
      function X(t) { return x0 + t / tw * w; }
      function Y(p) { return y0 + h - p * h; }
      if (P.mode === 'pulse' && tp() < tw) {
        ctx.fillStyle = T.figSoftAmber; ctx.fillRect(x0 + 1, y0, X(tp()) - x0, h);
        ctx.fillStyle = T.figAmber; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('펄스', (x0 + X(tp())) / 2, y0 + 14);
      }
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0 - 2, w, h + 4); ctx.clip();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.beginPath();
      for (var i = 0; i <= 300; i++) { var t = tw * i / 300; if (i) ctx.lineTo(X(t), Y(rabiP(t))); else ctx.moveTo(X(t), Y(rabiP(t))); }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.2; ctx.beginPath();
      st.hist.forEach(function (r, k) { if (r[0] > tw) return; if (k) ctx.lineTo(X(r[0]), Y(r[1])); else ctx.moveTo(X(r[0]), Y(r[1])); });
      ctx.stroke(); ctx.restore();
    }
    function drawL(T, x0, y0, w, h) {
      frame(T, x0, y0, w, h, '−5', '5', 'Δ/Ω', 'P_max = Ω²/W²');
      function X(d) { return x0 + (d + 5) / 10 * w; }
      function Y(p) { return y0 + h - p * h; }
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.beginPath();
      for (var i = 0; i <= 200; i++) { var d = -5 + 10 * i / 200; if (i) ctx.lineTo(X(d), Y(1 / (1 + d * d))); else ctx.moveTo(X(d), Y(1 / (1 + d * d))); }
      ctx.stroke();
      var r = P.fD / P.fR, rc = Math.max(-5, Math.min(5, r));
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(rc), Y(1 / (1 + r * r)), 5.5, 0, TAU); ctx.fill();
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('지금', X(rc), Y(1 / (1 + r * r)) - 10);
    }
    function draw2d() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      if (w < 560) { drawP(T, 40, 26, w - 60, h / 2 - 62); drawL(T, 40, h / 2 + 26, w - 60, h / 2 - 62); }
      else { drawP(T, 44, 26, w * 0.58 - 60, h - 64); drawL(T, w * 0.58 + 40, 26, w * 0.42 - 60, h - 64); }
    }
    api.onResize(draw2d);

    var acc = 0;
    S3.onFrame(function (dt) {
      if (st.playing) {
        var target = Math.min(st.t + dt * st.speed, window_());
        var n = Math.max(1, Math.ceil((target - st.t) / 0.004));
        for (var i = 0; i < n; i++) { advance(st.t + (target - st.t) / (n - i)); sample(); }
        show();
        if (st.t >= window_() - 1e-9) { st.playing = false; pb.setAttribute('aria-pressed', 'true'); }   // 그래프 한 창이 차면 멈춘다
      }
      draw2d();
    });

    // ── 조작부
    var s0 = api.slider({ id: 'mj-bsr-f0', label: 'B₀ (라모어 진동수 ω₀/2π)', min: 2, max: 20, step: 0.5, value: P.f0, format: function (v) { return v.toFixed(1) + ' MHz'; }, onInput: function (v) { P.f0 = v; reset(); } });
    var sR = api.slider({ id: 'mj-bsr-fr', label: 'B₁ (라비 진동수 Ω/2π)', min: 0.2, max: 2, step: 0.05, value: P.fR, format: function (v) { return v.toFixed(2) + ' MHz'; }, onInput: function (v) { P.fR = v; reset(); } });
    var sD = api.slider({ id: 'mj-bsr-fd', label: '회전 장의 진동수 ω/2π = ω₀/2π + Δ/2π, 어긋남 Δ/2π', min: -3, max: 3, step: 0.05, value: P.fD, format: function (v) { return fmt(v, 2) + ' MHz (ω/2π = ' + (P.f0 + v).toFixed(2) + ' MHz)'; }, onInput: function (v) { P.fD = v; reset(); } });
    var sA = api.slider({ id: 'mj-bsr-ang', label: '펄스 길이 (펄스 각 Ωt_p)', min: 10, max: 720, step: 5, value: P.ang, format: function (v) { return v + '° (' + (v * D2R / (TAU * P.fR)).toFixed(3) + ' μs)'; }, onInput: function (v) { P.ang = v; P.mode = 'pulse'; setMode(); reset(); } });
    var gM = api.group();
    var bH = api.button('π/2 펄스', function () { sA.set(90); }, { toggle: true, parent: gM });
    var bP = api.button('π 펄스', function () { sA.set(180); }, { toggle: true, parent: gM });
    var bC = api.button('연속 조사', function () { P.mode = 'cont'; setMode(); reset(); }, { toggle: true, parent: gM, pressed: true });
    function setMode() {
      bH.setAttribute('aria-pressed', P.mode === 'pulse' && P.ang === 90 ? 'true' : 'false');
      bP.setAttribute('aria-pressed', P.mode === 'pulse' && P.ang === 180 ? 'true' : 'false');
      bC.setAttribute('aria-pressed', P.mode === 'cont' ? 'true' : 'false');
    }
    var gF = api.group();
    var bL = api.button('실험실 틀', function () { P.frame = 'lab'; bL.setAttribute('aria-pressed', 'true'); bR.setAttribute('aria-pressed', 'false'); S3.redraw(); }, { toggle: true, pressed: true, parent: gF });
    var bR = api.button('회전 틀', function () { P.frame = 'rot'; bR.setAttribute('aria-pressed', 'true'); bL.setAttribute('aria-pressed', 'false'); S3.redraw(); }, { toggle: true, parent: gF });
    api.button('공명으로 (Δ = 0)', function () { sD.set(0); }, { parent: gF });
    api.button('Δ = Ω 로', function () { sD.set(Math.min(3, P.fR)); }, { parent: gF });
    var gP = api.group();
    api.button('처음부터 (|↑⟩)', function () { reset(); st.playing = true; pb.setAttribute('aria-pressed', 'false'); }, { primary: true, parent: gP });
    var pb = api.button('멈춤', function () { st.playing = !st.playing; pb.setAttribute('aria-pressed', st.playing ? 'false' : 'true'); }, { toggle: true, parent: gP });
    var spb = [[0.1, '느리게'], [0.25, '보통'], [0.8, '빠르게']].map(function (m, i) {
      return api.button(m[1], function () { st.speed = m[0]; spb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); }, { toggle: true, pressed: i === 1, parent: gP });
    });
    reset();
    // 움직임 줄이기: 한 창 길이를 미리 계산해 정지 화면으로
    if (api.reduced) { for (var k2 = 1; k2 <= 400; k2++) { advance(k2 * window_() / 400); sample(); } show(); S3.redraw(); draw2d(); pb.setAttribute('aria-pressed', 'true'); }
  },
});
