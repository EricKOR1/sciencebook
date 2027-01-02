/* 고전역학 9 해밀턴 역학과 비선형 동역학: 구동 감쇠 진자 실험실 — 주기 배가, 혼돈, 푸앵카레 단면, 처음 조건 민감성 */
Sims.register('mj-driven-pendulum-chaos', {
  title: '구동 감쇠 진자 실험실 — 푸앵카레 단면과 혼돈',
  caption: 'θ̈ + γθ̇ + sin θ = F cos Ωt(시간은 1/ω₀ 단위)를 4차 룽게–쿠타법(구동 주기 하나를 200걸음)으로 푼다. 진자는 θ₀에서 정지 상태로 출발한다. 「과도 운동 건너뛰기」는 구동 주기 1000번을 바로 계산해 버리고 단면을 새로 모은다. 그 뒤 푸앵카레 단면(구동 주기마다 찍은 (θ, θ̇), θ는 −π ~ π로 접음)에 점이 몇 개 쌓이는지로 주기 1·2·4와 혼돈을 가려 보자. 「쌍둥이」를 켜면 θ₀만 10⁻⁶ rad 다른 진자를 처음부터 함께 돌려 차이 |Δθ|를 로그 눈금으로 그린다. 같은 F에서도 처음 조건에 따라 다른 끌개에 이를 수 있다.',
  init: function (api) {
    var st = { F: 1.12, gam: 0.40, Om: 0.75, th0: 0, twin: false, speed: 1, playing: !api.reduced };
    var NS = 200;                     // 한 구동 주기의 걸음 수
    var sim;
    function T() { return 2 * Math.PI / st.Om; }
    function fold(a) { var b = (a + Math.PI) % (2 * Math.PI); if (b < 0) b += 2 * Math.PI; return b - Math.PI; }
    function f(t, th, om) { return [om, -st.gam * om - Math.sin(th) + st.F * Math.cos(st.Om * t)]; }
    function rk4(t, y, h) {
      var k1 = f(t, y[0], y[1]), k2 = f(t + h / 2, y[0] + h / 2 * k1[0], y[1] + h / 2 * k1[1]);
      var k3 = f(t + h / 2, y[0] + h / 2 * k2[0], y[1] + h / 2 * k2[1]), k4 = f(t + h, y[0] + h * k3[0], y[1] + h * k3[1]);
      y[0] += h * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]) / 6; y[1] += h * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]) / 6;
    }
    function reset() {
      sim = { y: [st.th0, 0], y2: [st.th0 + 1e-6, 0], n: 0, P: [], trail: [], hist: [], dhist: [], skipped: 0 };
    }
    function oneStep(record) {
      var h = T() / NS, t = sim.n * h;
      rk4(t, sim.y, h);
      if (st.twin) rk4(t, sim.y2, h);
      sim.n++;
      var tt = sim.n * h;
      if (record) {
        if (sim.n % 2 === 0) { sim.hist.push([tt, sim.y[0]]); sim.trail.push([fold(sim.y[0]), sim.y[1]]); }
        if (sim.hist.length > 1600) sim.hist.splice(0, sim.hist.length - 1600);
        if (sim.trail.length > 300) sim.trail.splice(0, sim.trail.length - 300);
      }
      if (st.twin && sim.n % 10 === 0) {
        sim.dhist.push([tt, Math.abs(sim.y[0] - sim.y2[0])]);
        if (sim.dhist.length > 40000) sim.dhist.splice(0, 20000);
      }
      if (sim.n % NS === 0) {
        sim.P.push([fold(sim.y[0]), sim.y[1]]);
        if (sim.P.length > 4000) sim.P.shift();
      }
    }
    function skip() {
      sim.P = []; sim.trail = []; sim.hist = [];
      for (var k = 0; k < 1000 * NS; k++) oneStep(false);
      sim.P = [];
      for (var m = 0; m < 40 * NS; m++) oneStep(false);
      sim.skipped += 1000;
      for (var j = 0; j < 3 * NS; j++) oneStep(true);
      draw();
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.62; }, label: '진자, 위상 공간 궤적, 푸앵카레 단면, θ(t) 그래프와 두 진자의 차이' });
    var ctx = cv.ctx;
    var rT = api.readout('t ');
    var rN = api.readout('구동 주기 ');
    var rP = api.readout('최근 단면 점 (θ, θ̇) ');
    var rK = api.readout('최근 32점 중 서로 다른 점 ');
    var rD = api.readout('|Δθ| ');

    var g1 = api.group();
    var sF = api.slider({ id: 'mj-driven-pendulum-chaos-F', label: '구동 세기 F', min: 0.8, max: 1.6, step: 0.001, value: st.F, parent: g1,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.F = v; sim.P = []; } });
    var sG = api.slider({ id: 'mj-driven-pendulum-chaos-gam', label: '감쇠 γ', min: 0.1, max: 1.0, step: 0.01, value: st.gam, parent: g1,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.gam = v; sim.P = []; } });
    var sO = api.slider({ id: 'mj-driven-pendulum-chaos-Om', label: '구동 각진동수 Ω', min: 0.5, max: 1.0, step: 0.01, value: st.Om, parent: g1,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.Om = v; reset(); draw(); } });
    var sT = api.slider({ id: 'mj-driven-pendulum-chaos-th0', label: '처음 각 θ₀ (rad)', min: -3.1, max: 3.1, step: 0.01, value: st.th0, parent: g1,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.th0 = v; reset(); draw(); } });
    var g2 = api.group();
    function preset(F) {
      st.gam = 0.40; st.Om = 0.75; st.th0 = 0;
      sG.set(0.40); sO.set(0.75); sT.set(0); sF.set(F); st.F = F;
      reset(); skip();
    }
    api.button('F = 1.12', function () { preset(1.12); }, { parent: g2 });
    api.button('F = 1.14', function () { preset(1.14); }, { parent: g2 });
    api.button('과도 운동 건너뛰기(1000주기)', function () { skip(); }, { parent: g2, primary: true });
    var bTw = api.button('쌍둥이', function () {
      st.twin = !st.twin; bTw.setAttribute('aria-pressed', st.twin ? 'true' : 'false'); reset(); draw();
    }, { toggle: true, parent: g2 });
    var bPlay = api.button(st.playing ? '멈춤' : '재생', function () {
      st.playing = !st.playing; bPlay.textContent = st.playing ? '멈춤' : '재생';
      if (st.playing) loop.play(); else loop.pause();
    }, { parent: g2 });
    var bSp = api.button('빠르기 ×1', function () {
      st.speed = st.speed === 1 ? 5 : st.speed === 5 ? 20 : 1; bSp.textContent = '빠르기 ×' + st.speed;
    }, { parent: g2 });
    api.button('처음부터', function () { reset(); draw(); }, { parent: g2 });

    // ── 그리기 ──
    function panel(T_, x, y, w, h, title) {
      ctx.fillStyle = T_.figPanel; ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = T_.figLine; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
      ctx.fillStyle = T_.figInk; ctx.font = '600 12px ' + T_.fontBody; ctx.textAlign = 'left';
      ctx.fillText(title, x + 6, y + 15);
      ctx.font = '11px ' + T_.fontBody;
    }
    function draw() {
      var T_ = api.tokens(), W = cv.w, H = cv.h;
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = T_.figPaper; ctx.fillRect(0, 0, W, H);
      var mob = W < 560, L;
      if (!mob) {
        var c3 = (W - 16) / 3, r1 = H * 0.52;
        L = { pen: [4, 4, c3, r1 - 4], ph: [8 + c3, 4, c3, r1 - 4], po: [12 + 2 * c3, 4, c3, r1 - 4],
          th: [4, r1 + 4, 2 * c3 + 4, H - r1 - 8], dd: [12 + 2 * c3, r1 + 4, c3, H - r1 - 8] };
      } else {
        var hw = (W - 12) / 2, a = W * 0.5;
        L = { pen: [4, 4, hw, a], ph: [8 + hw, 4, hw, a], po: [4, a + 8, W - 8, a * 0.85],
          th: [4, a * 1.85 + 12, W - 8, a * 0.6], dd: [4, a * 2.45 + 16, W - 8, H - a * 2.45 - 20] };
      }
      drawPen(T_, L.pen); drawPhase(T_, L.ph); drawPoinc(T_, L.po); drawTh(T_, L.th); drawD(T_, L.dd);
      readouts();
    }
    function drawPen(T_, b) {
      panel(T_, b[0], b[1], b[2], b[3], '진자');
      var cx = b[0] + b[2] / 2, cy = b[1] + b[3] * 0.48, R = Math.min(b[2], b[3]) * 0.34, th = sim.y[0];
      ctx.strokeStyle = T_.figLine; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
      var bx = cx + R * Math.sin(th), by = cy + R * Math.cos(th);
      ctx.strokeStyle = T_.figInk; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(bx, by); ctx.stroke();
      ctx.fillStyle = T_.figBlue; ctx.beginPath(); ctx.arc(bx, by, 8, 0, 2 * Math.PI); ctx.fill();
      if (st.twin) { var b2x = cx + R * Math.sin(sim.y2[0]), b2y = cy + R * Math.cos(sim.y2[0]);
        ctx.strokeStyle = T_.figRed; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(b2x, b2y, 10, 0, 2 * Math.PI); ctx.stroke(); }
      ctx.fillStyle = T_.figInk; ctx.beginPath(); ctx.arc(cx, cy, 3.5, 0, 2 * Math.PI); ctx.fill();
      // 구동 토크 화살표: 크기 ∝ F cos Ωt
      var t = sim.n * T() / NS, tq = st.F * Math.cos(st.Om * t), ang = 0.9 * tq;
      ctx.strokeStyle = T_.figAmber; ctx.lineWidth = 2.5; ctx.beginPath();
      var r2 = R * 0.35, a0 = -Math.PI / 2;
      ctx.arc(cx, cy, r2, Math.min(a0, a0 - ang), Math.max(a0, a0 - ang)); ctx.stroke();
      ctx.fillStyle = T_.figMuted; ctx.textAlign = 'center';
      ctx.fillText('주황 호: 구동 토크 F cos Ωt', cx, b[1] + b[3] - 6);
    }
    function axesBox(T_, b, xr, yr, pad) {
      var x0 = b[0] + pad[0], y0 = b[1] + pad[1], w = b[2] - pad[0] - pad[2], h = b[3] - pad[1] - pad[3];
      return { x0: x0, y0: y0, w: w, h: h, X: function (x) { return x0 + (x - xr[0]) / (xr[1] - xr[0]) * w; },
        Y: function (y) { return y0 + h - (y - yr[0]) / (yr[1] - yr[0]) * h; } };
    }
    function frame(T_, A, xl, yl, xt, yt) {
      ctx.strokeStyle = T_.figInk; ctx.lineWidth = 1; ctx.strokeRect(A.x0, A.y0, A.w, A.h);
      ctx.fillStyle = T_.figMuted; ctx.font = '11px ' + T_.fontBody;
      ctx.textAlign = 'center'; xt.forEach(function (v) { ctx.fillText(v[1], A.X(v[0]), A.y0 + A.h + 12); });
      ctx.textAlign = 'right'; yt.forEach(function (v) { ctx.fillText(v[1], A.x0 - 3, A.Y(v[0]) + 4); });
      ctx.textAlign = 'right'; ctx.fillText(xl, A.x0 + A.w, A.y0 + A.h + 24);
      ctx.textAlign = 'left'; ctx.fillText(yl, A.x0 + 3, A.y0 + 11);
    }
    var PI_T = [[-Math.PI, '−π'], [0, '0'], [Math.PI, 'π']];
    function drawPhase(T_, b) {
      panel(T_, b[0], b[1], b[2], b[3], '위상 공간 궤적(최근)');
      var A = axesBox(T_, b, [-Math.PI, Math.PI], [-3, 3], [30, 22, 8, 28]);
      ctx.strokeStyle = T_.figLine; ctx.beginPath(); ctx.moveTo(A.x0, A.Y(0)); ctx.lineTo(A.x0 + A.w, A.Y(0)); ctx.stroke();
      ctx.strokeStyle = T_.figTeal; ctx.lineWidth = 1.2; ctx.beginPath();
      var tr = sim.trail;
      for (var i = 0; i < tr.length; i++) {
        var x = A.X(tr[i][0]), y = A.Y(tr[i][1]);
        if (i && Math.abs(tr[i][0] - tr[i - 1][0]) > Math.PI) ctx.moveTo(x, y); else if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = T_.figBlue; ctx.beginPath(); ctx.arc(A.X(fold(sim.y[0])), A.Y(Math.max(-3, Math.min(3, sim.y[1]))), 4, 0, 2 * Math.PI); ctx.fill();
      frame(T_, A, 'θ', 'θ̇', PI_T, [[-2, '−2'], [0, '0'], [2, '2']]);
    }
    function drawPoinc(T_, b) {
      panel(T_, b[0], b[1], b[2], b[3], '푸앵카레 단면 (점 ' + sim.P.length + '개)');
      var A = axesBox(T_, b, [-Math.PI, Math.PI], [-0.6, 2.4], [30, 22, 8, 28]);
      ctx.fillStyle = T_.figInk;
      sim.P.forEach(function (p, k) {
        var x = A.X(p[0]), y = A.Y(p[1]);
        if (y < A.y0 || y > A.y0 + A.h) return;
        if (k === sim.P.length - 1) { ctx.fillStyle = T_.figRed; ctx.fillRect(x - 2.5, y - 2.5, 5, 5); }
        else ctx.fillRect(x - 1, y - 1, 2, 2);
      });
      frame(T_, A, 'θ', 'θ̇', PI_T, [[0, '0'], [1, '1'], [2, '2']]);
    }
    function drawTh(T_, b) {
      var tNow = sim.n * T() / NS, span = 6 * T(), t0 = Math.max(0, tNow - span);
      panel(T_, b[0], b[1], b[2], b[3], 'θ(t) (2π로 접지 않음), 점선 간격 = 구동 주기 T');
      var h = sim.hist, lo = -3.5, hi = 3.5;
      h.forEach(function (p) { if (p[0] >= t0) { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); } });
      var A = axesBox(T_, b, [t0, t0 + span], [lo, hi], [36, 22, 8, 28]);
      ctx.strokeStyle = T_.figLine; ctx.setLineDash([2, 3]); ctx.lineWidth = 1;
      for (var k = Math.ceil(t0 / T()); k * T() <= t0 + span; k++) { ctx.beginPath(); ctx.moveTo(A.X(k * T()), A.y0); ctx.lineTo(A.X(k * T()), A.y0 + A.h); ctx.stroke(); }
      ctx.setLineDash([]);
      ctx.strokeStyle = T_.figBlue; ctx.lineWidth = 1.6; ctx.beginPath(); var first = true;
      h.forEach(function (p) { if (p[0] < t0) return; var x = A.X(p[0]), y = A.Y(p[1]); if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y); });
      ctx.stroke();
      frame(T_, A, 't', 'θ', [[t0, t0.toFixed(0)], [t0 + span, (t0 + span).toFixed(0)]], [[lo, lo.toFixed(1).replace('-', '−')], [0, '0'], [hi, hi.toFixed(1).replace('-', '−')]]);
    }
    function drawD(T_, b) {
      panel(T_, b[0], b[1], b[2], b[3], '쌍둥이: |Δθ| (로그 눈금, t ≤ 1000)');
      var tNow = sim.n * T() / NS, tmax = Math.min(1000, Math.max(500, tNow));
      var A = axesBox(T_, b, [0, tmax], [-8, 1], [40, 22, 8, 28]);
      if (!st.twin) {
        ctx.fillStyle = T_.figMuted; ctx.textAlign = 'center';
        ctx.fillText('「쌍둥이」를 누르면 θ₀ + 10⁻⁶ rad 진자를', b[0] + b[2] / 2, b[1] + b[3] / 2);
        ctx.fillText('처음부터 함께 돌린다', b[0] + b[2] / 2, b[1] + b[3] / 2 + 15);
        return;
      }
      ctx.strokeStyle = T_.figLine; ctx.setLineDash([2, 3]);
      for (var e = -7; e <= 0; e++) { ctx.beginPath(); ctx.moveTo(A.x0, A.Y(e)); ctx.lineTo(A.x0 + A.w, A.Y(e)); ctx.stroke(); }
      ctx.setLineDash([]);
      ctx.strokeStyle = T_.figRed; ctx.lineWidth = 1.2; ctx.beginPath(); var first = true;
      ctx.save(); ctx.beginPath(); ctx.rect(A.x0, A.y0, A.w, A.h); ctx.clip();
      ctx.beginPath();
      sim.dhist.forEach(function (p) { if (p[0] > tmax) return; var v = Math.log10(Math.max(p[1], 1e-12)); var x = A.X(p[0]), y = A.Y(v); if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y); });
      ctx.stroke(); ctx.restore();
      frame(T_, A, 't', '', [[0, '0'], [tmax, tmax.toFixed(0)]], [[-8, '10⁻⁸'], [-6, '10⁻⁶'], [-4, '10⁻⁴'], [-2, '10⁻²'], [0, '1']]);
    }
    function readouts() {
      var t = sim.n * T() / NS;
      rT.set(t.toFixed(1));
      rN.set(Math.floor(sim.n / NS) + '번');
      var P = sim.P;
      if (P.length) { var p = P[P.length - 1]; rP.set('(' + p[0].toFixed(3).replace('-', '−') + ', ' + p[1].toFixed(3).replace('-', '−') + ')'); } else rP.set('–');
      if (P.length >= 32) {
        var seen = [];
        P.slice(-32).forEach(function (q) { if (!seen.some(function (s) { return Math.abs(s[0] - q[0]) < 1e-3 && Math.abs(s[1] - q[1]) < 1e-3; })) seen.push(q); });
        rK.set(seen.length >= 32 ? '32개(되풀이 없음)' : seen.length + '개');
      } else rK.set('점이 32개 모이면 표시');
      rD.set(st.twin && sim.dhist.length ? sim.dhist[sim.dhist.length - 1][1].toExponential(1).replace('-', '−') + ' rad' : '–');
    }

    var loop = api.loop(function (dt) {
      if (!st.playing) return;
      var steps = Math.round(NS * 0.6 * st.speed * dt);   // ×1 에서 1초에 구동 주기 약 0.6번
      for (var i = 0; i < steps; i++) oneStep(true);
      draw();
    });
    reset();
    if (api.reduced) skip();
    else { for (var j = 0; j < 2 * NS; j++) oneStep(true); }
    api.onResize(draw);
    draw();
    if (!st.playing) loop.pause();
  },
});
