/* 고전역학 3 변분 원리와 라그랑주 역학: 회전하는 고리 위의 구슬 — 유효 퍼텐셜, 위상 공간, 갈래질 기록 */
Sims.register('mj-hoop-bead-bifurcation', {
  title: '회전하는 고리 위의 구슬 — ω 가 ω_c 를 넘으면 평형점이 둘로 갈라진다',
  caption: '위는 연직축 둘레로 각속도 ω 로 도는 고리와 구슬(파랑)이다. 아래 왼쪽은 유효 퍼텐셜 U_eff(θ) = −½mR²ω² sin²θ − mgR cos θ 와 현재 θ(점), 에너지 함수 h(점선)이고, 오른쪽은 θ–θ̇ 위상 공간의 궤적이다. ω 를 ω_c = √(g/R) 아래와 위로 바꾸어 U_eff 의 바닥이 하나에서 둘로 갈라지는 것을 보자. 「감쇠」를 켜면 구슬이 안정한 평형점(초록 점)으로 가라앉는다. 「갈래질 기록」은 감쇠를 켠 채 ω 를 0 에서 3ω_c 까지 천천히 올리며 구슬이 자리 잡는 각을 찍는다(아주 작은 무작위 흔들림을 더해 두며, 어느 쪽으로 갈라질지는 이 흔들림이 정한다. 가는 선은 이론값 cos θ₀ = (ω_c/ω)²). 감쇠가 없으면 h 는 일정하지만 관성계의 역학적 에너지 T + U 는 일정하지 않다(모터가 일을 한다). 모형: 마찰 없는 고리, 구슬 질량 m = 10.0 g, g = 9.80 m/s², 감쇠는 θ̇ 에 비례(γ = 0.25ω_c). 움직임은 실제의 1/4 빠르기로 보여 주고(기록할 때는 2배 빠르기), 4차 룽게–쿠타법으로 적분한다. 고리의 그림 크기는 R 과 무관하다.',
  init: function (api) {
    var g = 9.8, m = 0.010;
    var st = { R: 0.10, Om: 0.8, th: 0.6, w: 0, damp: false, Phi: 0, trail: [], rec: false, recPts: [], view: 'phase', playing: !api.reduced, th0: 0.6, w0: 0 };
    function wc() { return Math.sqrt(g / st.R); }
    function om() { return st.Om * wc(); }
    function gam() { return st.damp ? 0.25 * wc() : 0; }
    function acc(th, w) { var o = om(); return (o * o * Math.cos(th) - g / st.R) * Math.sin(th) - gam() * w; }
    function rk4(h) {
      var th = st.th, w = st.w;
      var k1t = w, k1w = acc(th, w);
      var k2t = w + 0.5 * h * k1w, k2w = acc(th + 0.5 * h * k1t, w + 0.5 * h * k1w);
      var k3t = w + 0.5 * h * k2w, k3w = acc(th + 0.5 * h * k2t, w + 0.5 * h * k2w);
      var k4t = w + h * k3w, k4w = acc(th + h * k3t, w + h * k3w);
      st.th = th + h / 6 * (k1t + 2 * k2t + 2 * k3t + k4t);
      st.w = w + h / 6 * (k1w + 2 * k2w + 2 * k3w + k4w);
    }
    function wrap(a) { a = (a + Math.PI) % (2 * Math.PI); if (a < 0) a += 2 * Math.PI; return a - Math.PI; }
    function Ueff(th) { var o = om(); return -0.5 * m * st.R * st.R * o * o * Math.sin(th) * Math.sin(th) - m * g * st.R * Math.cos(th); }
    function hval() { return 0.5 * m * st.R * st.R * st.w * st.w + Ueff(st.th); }
    function Emech() { var o = om(), s = Math.sin(st.th); return 0.5 * m * st.R * st.R * (st.w * st.w + o * o * s * s) - m * g * st.R * Math.cos(st.th); }
    function eqAngle() { return st.Om > 1 ? Math.acos(1 / (st.Om * st.Om)) : 0; }

    // ── 3D 장면 ──
    var HR = 2;
    var S = api.scene3d({
      yaw: 0.55, pitch: 0.28, dist: 11, scale: 0.105,
      aspect: function (w) { return w < 560 ? 0.95 : 0.5; },
      label: '연직축 둘레로 도는 고리와 그 위의 구슬',
      draw: function (G, T) {
        var e = [Math.cos(st.Phi), 0, -Math.sin(st.Phi)];
        G.line([0, -2.9, 0], [0, 2.9, 0], T.figMuted, { width: 1.4, dash: [6, 5] });
        G.poly([[-0.7, -2.9, -0.7], [0.7, -2.9, -0.7], [0.7, -2.9, 0.7], [-0.7, -2.9, 0.7]], T.figSoftAmber, { alpha: 0.7, stroke: T.figAmber });
        var hp = [];
        for (var i = 0; i < 72; i++) { var a = i / 72 * 2 * Math.PI; hp.push([HR * Math.cos(a) * e[0], HR * Math.sin(a), HR * Math.cos(a) * e[2]]); }
        G.path(hp, T.figAmber, { width: 3.2, closed: true });
        // 회전 방향(위에서 볼 때 반시계)
        var rp = [];
        for (var j = 0; j <= 24; j++) { var b = -0.6 + j / 24 * 4.4; rp.push([0.45 * Math.cos(b), 2.55, -0.45 * Math.sin(b)]); }
        G.path(rp, T.figRed, { width: 2 });
        G.arrow(rp[22], rp[24], T.figRed, { width: 2, head: 9 });
        G.text([0.75, 2.75, 0], 'ω', { color: T.figRed, size: 14, bold: true });
        // 평형점 표시
        var t0 = eqAngle();
        [t0, -t0].forEach(function (t) { G.sphere([HR * Math.sin(t) * e[0], -HR * Math.cos(t), HR * Math.sin(t) * e[2]], 0.1, T.figGreen, { flat: true }); });
        // 구슬이 그리는 수평 원
        var sn = Math.sin(st.th), y = -HR * Math.cos(st.th);
        if (Math.abs(sn) > 0.02) G.circle([0, y, 0], HR * Math.abs(sn), [0, 1, 0], T.figMuted, { width: 1, dash: [3, 4] });
        var p = [HR * sn * e[0], y, HR * sn * e[2]];
        G.line([0, y, 0], p, T.figMuted, { width: 1 });
        G.sphere(p, 0.2, T.figBlue, { outline: true });
      },
    });

    // ── 그래프 캔버스 ──
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.15 : 0.4; }, label: '유효 퍼텐셜 그래프와 위상 공간 궤적 또는 갈래질 기록' });
    var ctx = cv.ctx;
    var rT = api.readout('θ '), rW = api.readout('θ̇ '), rH = api.readout('h '), rE = api.readout('T + U '), rQ = api.readout('안정한 평형 ');
    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) { var hh = (h - 20) / 2; return { A: { x: 50, y: 12, w: w - 62, h: hh - 46 }, B: { x: 50, y: hh + 22, w: w - 62, h: hh - 46 } }; }
      var pw = (w - 40) / 2;
      return { A: { x: 54, y: 12, w: pw - 60, h: h - 58 }, B: { x: pw + 76, y: 12, w: pw - 60, h: h - 58 } };
    }
    function frame(T, R, xr, yr, xt, yt, xl, yl, fx, fy) {
      var X = function (v) { return R.x + (v - xr[0]) / (xr[1] - xr[0]) * R.w; }, Y = function (v) { return R.y + R.h - (v - yr[0]) / (yr[1] - yr[0]) * R.h; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([2, 4]);
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), R.y); ctx.lineTo(X(v), R.y + R.h); ctx.stroke(); });
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(R.x, Y(v)); ctx.lineTo(R.x + R.w, Y(v)); ctx.stroke(); });
      ctx.setLineDash([]); ctx.strokeStyle = T.figInk; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      xt.forEach(function (v) { ctx.fillText(fx(v), X(v), R.y + R.h + 4); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      yt.forEach(function (v) { ctx.fillText(fy(v), R.x - 5, Y(v)); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(xl, R.x + R.w / 2, R.y + R.h + 19);
      ctx.save(); ctx.translate(R.x - 40, R.y + R.h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
      return { X: X, Y: Y };
    }
    function deg(v) { return Math.round(v) + '°'; }
    function drawGraphs() {
      var T = api.tokens(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      // 유효 퍼텐셜(mJ)
      var us = [], lo = 1e9, hi = -1e9, k;
      for (k = 0; k <= 240; k++) { var th = -Math.PI + 2 * Math.PI * k / 240, u = Ueff(th) * 1000; us.push(u); lo = Math.min(lo, u); hi = Math.max(hi, u); }
      var pad = (hi - lo) * 0.12 || 1; lo -= pad; hi += pad;
      var step = (hi - lo) > 40 ? 20 : (hi - lo) > 16 ? 5 : (hi - lo) > 6 ? 2 : 1, yt = [];
      for (var v = Math.ceil(lo / step) * step; v <= hi; v += step) yt.push(v);
      var A = frame(T, L.A, [-180, 180], [lo, hi], [-180, -90, 0, 90, 180], yt, 'θ (°)', 'U_eff (mJ)', deg, function (v) { return String(+v.toFixed(1)); });
      ctx.save(); ctx.beginPath(); ctx.rect(L.A.x, L.A.y, L.A.w, L.A.h); ctx.clip();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.2; ctx.beginPath();
      us.forEach(function (u, k) { var x = A.X(-180 + 360 * k / 240), y = A.Y(u); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
      ctx.stroke();
      var hm = hval() * 1000;
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(L.A.x, A.Y(hm)); ctx.lineTo(L.A.x + L.A.w, A.Y(hm)); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      ctx.fillStyle = T.figViolet; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
      if (hm < hi && hm > lo) ctx.fillText('h', L.A.x + L.A.w - 4, A.Y(hm) - 2);
      var t0 = eqAngle() * 180 / Math.PI;
      [t0, -t0].forEach(function (t) { ctx.fillStyle = T.figGreen; ctx.beginPath(); ctx.arc(A.X(t), A.Y(Ueff(t * Math.PI / 180) * 1000), 4.5, 0, 7); ctx.fill(); });
      var tw = wrap(st.th);
      ctx.fillStyle = T.figBlue; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(A.X(tw * 180 / Math.PI), A.Y(Ueff(tw) * 1000), 7, 0, 7); ctx.fill(); ctx.stroke();
      // 오른쪽
      if (st.view === 'phase') {
        var wm = 3 * wc(), wt = [];
        var ws = (wm > 30 || L.B.h < 220) ? 10 : 5;
        for (var q = -Math.floor(wm / ws) * ws; q <= wm; q += ws) wt.push(q);
        var B = frame(T, L.B, [-180, 180], [-wm, wm], [-180, -90, 0, 90, 180], wt, 'θ (°)', 'θ̇ (rad/s)', deg, function (v) { return String(v); });
        ctx.save(); ctx.beginPath(); ctx.rect(L.B.x, L.B.y, L.B.w, L.B.h); ctx.clip();
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.6; ctx.beginPath();
        var prev = null;
        st.trail.forEach(function (p) {
          var x = B.X(p[0] * 180 / Math.PI), y = B.Y(p[1]);
          if (prev && Math.abs(p[0] - prev[0]) < Math.PI) ctx.lineTo(x, y); else ctx.moveTo(x, y);
          prev = p;
        });
        ctx.stroke(); ctx.restore();
        [t0, -t0].forEach(function (t) { ctx.fillStyle = T.figGreen; ctx.beginPath(); ctx.arc(B.X(t), B.Y(0), 4.5, 0, 7); ctx.fill(); });
        ctx.fillStyle = T.figBlue; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(B.X(tw * 180 / Math.PI), B.Y(Math.max(-wm, Math.min(wm, st.w))), 6, 0, 7); ctx.fill(); ctx.stroke();
      } else {
        var C = frame(T, L.B, [0, 3], [-90, 90], [0, 1, 2, 3], [-90, -60, -30, 0, 30, 60, 90], 'ω/ω_c', '평형각 θ₀ (°)', function (v) { return String(v); }, function (v) { return String(v); });
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(C.X(0), C.Y(0)); ctx.lineTo(C.X(1), C.Y(0)); ctx.stroke();
        ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(C.X(1), C.Y(0)); ctx.lineTo(C.X(3), C.Y(0)); ctx.stroke(); ctx.setLineDash([]);
        [1, -1].forEach(function (sg) {
          ctx.beginPath();
          for (var k = 0; k <= 100; k++) { var o = 1 + 2 * k / 100, t = sg * Math.acos(1 / (o * o)) * 180 / Math.PI; if (k) ctx.lineTo(C.X(o), C.Y(t)); else ctx.moveTo(C.X(o), C.Y(t)); }
          ctx.stroke();
        });
        ctx.fillStyle = T.figRed;
        st.recPts.forEach(function (p) { ctx.beginPath(); ctx.arc(C.X(p[0]), C.Y(p[1]), 3.2, 0, 7); ctx.fill(); });
        if (st.rec) { ctx.strokeStyle = T.figRed; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(C.X(st.Om), L.B.y); ctx.lineTo(C.X(st.Om), L.B.y + L.B.h); ctx.stroke(); }
      }
      rT.set((tw * 180 / Math.PI).toFixed(1) + '°');
      rW.set(st.w.toFixed(2) + ' rad/s');
      rH.set((hval() * 1000).toFixed(2) + ' mJ');
      rE.set((Emech() * 1000).toFixed(2) + ' mJ');
      rQ.set(st.Om > 1 ? '±' + t0.toFixed(1) + '° (맨 아래는 불안정)' : '맨 아래 θ = 0');
    }
    api.onResize(drawGraphs);

    function step(dtReal) {
      var speed = st.rec ? 2 : 0.25, tsim = dtReal * speed, n = Math.max(1, Math.ceil(tsim / 0.0015)), h = tsim / n;
      for (var i = 0; i < n; i++) {
        if (st.rec) {
          st.Om = Math.min(3, st.Om + h * 0.08);
          st.w += (Math.random() - 0.5) * 4e-3 * wc();
        }
        rk4(h);
        st.Phi += om() * h;
      }
      st.Phi %= 2 * Math.PI;
      st.trail.push([wrap(st.th), st.w]);
      if (st.trail.length > 900) st.trail.shift();
      if (st.rec) {
        var last = st.recPts.length ? st.recPts[st.recPts.length - 1][0] : -1;
        if (st.Om - last >= 0.03) st.recPts.push([st.Om, wrap(st.th) * 180 / Math.PI]);
        sOm.input.value = st.Om; sOmOut();
        if (st.Om >= 3) { st.rec = false; bRec.setAttribute('aria-pressed', 'false'); }
      }
    }
    S.onFrame(function (dt) { if (st.playing) { step(dt); drawGraphs(); } });
    if (!st.playing) S.loop.pause();

    // ── 조작부 ──
    var gA = api.group();
    var bPlay = api.button(st.playing ? '멈춤' : '시작', function () { setPlaying(!st.playing); }, { primary: true, parent: gA });
    api.button('처음 조건으로', function () { reset(); }, { parent: gA });
    var bDamp = api.button('감쇠', function () { st.damp = !st.damp; bDamp.setAttribute('aria-pressed', String(st.damp)); refresh(); }, { toggle: true, parent: gA });
    var sOm = api.slider({ id: 'mj-hoop-bead-bifurcation-om', label: '고리의 각속도 ω', min: 0, max: 3, step: 0.01, value: st.Om, format: fOm, onInput: function (v) { st.Om = v; if (st.rec) stopRec(); refresh(); } });
    function fOm(v) { return v.toFixed(2) + ' ω_c (' + (v * wc()).toFixed(1) + ' rad/s)'; }
    function sOmOut() { var o = api.root.querySelector('output[for="mj-hoop-bead-bifurcation-om"]'); if (o) o.textContent = fOm(st.Om); }
    var sR = api.slider({ id: 'mj-hoop-bead-bifurcation-R', label: '고리 반지름 R', min: 0.05, max: 0.3, step: 0.01, value: st.R, format: function (v) { return v.toFixed(2) + ' m (ω_c = ' + Math.sqrt(g / v).toFixed(2) + ' rad/s)'; }, onInput: function (v) { st.R = v; sOmOut(); refresh(); } });
    var sTh = api.slider({ id: 'mj-hoop-bead-bifurcation-th', label: '처음 θ', min: -180, max: 180, step: 1, value: 34, format: function (v) { return v + '°'; }, onInput: function (v) { st.th0 = v * Math.PI / 180; reset(); } });
    var sW = api.slider({ id: 'mj-hoop-bead-bifurcation-w', label: '처음 θ̇', min: -2, max: 2, step: 0.05, value: 0, format: function (v) { return v.toFixed(2) + ' ω_c'; }, onInput: function (v) { st.w0 = v; reset(); } });
    var gB = api.group();
    var bRec = api.button('갈래질 기록', function () { if (st.rec) stopRec(); else startRec(); }, { toggle: true, parent: gB });
    var bView = api.button('오른쪽 그래프: 갈래질 기록 보기', function () { st.view = st.view === 'phase' ? 'bif' : 'phase'; bView.textContent = st.view === 'phase' ? '오른쪽 그래프: 갈래질 기록 보기' : '오른쪽 그래프: 위상 공간 보기'; drawGraphs(); }, { parent: gB });
    api.button('예제 7 조건', function () {
      stopRec(); sR.set(0.10); st.Om = 15 / Math.sqrt(g / 0.10); sOm.input.value = st.Om; sOmOut();
      sTh.input.value = 20; sTh.input.dispatchEvent(new Event('input'));
    }, { parent: gB });

    st.th0 = 34 * Math.PI / 180;
    function reset() { st.th = st.th0; st.w = st.w0 * wc(); st.trail = []; refresh(); }
    function refresh() { st.trail = st.trail.slice(-1); S.redraw(); drawGraphs(); }
    function setPlaying(p) { st.playing = p; bPlay.textContent = p ? '멈춤' : '시작'; if (p) S.loop.play(); else S.loop.pause(); }
    function startRec() {
      st.rec = true; bRec.setAttribute('aria-pressed', 'true');
      st.damp = true; bDamp.setAttribute('aria-pressed', 'true');
      st.recPts = []; st.Om = 0; sOm.input.value = 0; sOmOut();
      st.th = (Math.random() < 0.5 ? -1 : 1) * 0.05; st.w = 0; st.trail = [];
      st.view = 'bif'; bView.textContent = '오른쪽 그래프: 위상 공간 보기';
      if (api.reduced) { while (st.rec) step(0.05); drawGraphs(); S.redraw(); return; }
      setPlaying(true);
    }
    function stopRec() { st.rec = false; bRec.setAttribute('aria-pressed', 'false'); }
    reset();
  },
});
