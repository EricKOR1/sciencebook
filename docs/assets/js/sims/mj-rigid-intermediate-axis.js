/* 고전역학 7 강체의 운동: 자유 회전하는 직육면체와 중간 축 불안정 (3D) — 오일러 방정식 RK4, 몸체 기준틀의 L 궤적과 ω 성분 그래프 */
Sims.register('mj-rigid-intermediate-axis', {
  title: '자유 회전하는 책과 중간 축 불안정 — 몸체에서 본 각운동량의 길',
  caption: '책 모양의 균일한 직육면체(질량 0.60 kg)를 고른 축 둘레로 초당 2바퀴(Ω = 4π rad/s) 돌려 놓고 작은 흔들림을 준 뒤, 외부 토크 없이 오일러 방정식과 자세(쿼터니언)를 4차 룽게–쿠타법(시간 간격 1 ms)으로 적분했다. 빨간 화살표 L 은 공간에 고정되어 위를 향하고, 초록 화살표는 각속도 ω 이다. 아래 왼쪽은 몸체에서 본 L 방향의 궤적으로, 축 번호 1·2·3 은 주 관성 모멘트가 작은 순서이고 빨간 곡선이 분리선이다. 오른쪽은 몸체 성분 ω₁, ω₂, ω₃ 를 Ω 로 나눈 값의 시간 그래프이다. 처음 회전축을 바꿔 가며 어느 축의 회전이 크게 뒤집히는지 보자. T/T₀ 와 L²/L₀² 가 1에서 벗어나지 않는 것이 수치 적분의 점검이다. 공기 저항과 중력은 없다고 두었다.',
  init: function (api) {
    var M = 0.60, OM = 4 * Math.PI, H = 1e-3, UNIT = 9;   // 질량(kg), 처음 각속도(rad/s), 적분 간격(s), 장면 1칸 = 9 cm
    var st = { dims: [24, 17, 3], axis: 'mid', eps: 0.1, speed: 0.25, playing: true, t: 0 };
    var I = [0, 0, 0], ord = [0, 1, 2], w = [0, 0, 0], q = [1, 0, 0, 0], T0 = 1, L20 = 1, hist = [], trail = [], acc = 0, sampleAcc = 0;
    var rT = api.readout('시간 '), rE = api.readout('T/T₀ '), rL = api.readout('L²/L₀² ');

    function qmul(a, b) {
      return [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
        a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
        a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
        a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
    }
    function qrot(qq, v) {   // 몸체 성분 v → 공간 성분
      var r = qmul(qmul(qq, [0, v[0], v[1], v[2]]), [qq[0], -qq[1], -qq[2], -qq[3]]);
      return [r[1], r[2], r[3]];
    }
    function deriv(s) {   // s = [w0,w1,w2, q0..q3]
      var w0 = s[0], w1 = s[1], w2 = s[2];
      var dq = qmul([s[3], s[4], s[5], s[6]], [0, w0, w1, w2]);
      return [(I[1] - I[2]) * w1 * w2 / I[0], (I[2] - I[0]) * w2 * w0 / I[1], (I[0] - I[1]) * w0 * w1 / I[2],
        0.5 * dq[0], 0.5 * dq[1], 0.5 * dq[2], 0.5 * dq[3]];
    }
    function rk4() {
      var s = w.concat(q), k1 = deriv(s), i;
      var s2 = s.map(function (x, j) { return x + H / 2 * k1[j]; }), k2 = deriv(s2);
      var s3 = s.map(function (x, j) { return x + H / 2 * k2[j]; }), k3 = deriv(s3);
      var s4 = s.map(function (x, j) { return x + H * k3[j]; }), k4 = deriv(s4);
      for (i = 0; i < 7; i++) s[i] += H / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
      var n = Math.hypot(s[3], s[4], s[5], s[6]);
      w = s.slice(0, 3); q = [s[3] / n, s[4] / n, s[5] / n, s[6] / n];
      st.t += H;
    }
    function energy() { return 0.5 * (I[0] * w[0] * w[0] + I[1] * w[1] * w[1] + I[2] * w[2] * w[2]); }
    function l2() { return Math.pow(I[0] * w[0], 2) + Math.pow(I[1] * w[1], 2) + Math.pow(I[2] * w[2], 2); }
    function reset() {
      var a = st.dims[0] / 100, b = st.dims[1] / 100, c = st.dims[2] / 100;
      I = [M * (b * b + c * c) / 12, M * (a * a + c * c) / 12, M * (a * a + b * b) / 12];
      ord = [0, 1, 2].sort(function (i, j) { return I[i] - I[j]; });   // 작은 I → 큰 I
      var k = st.axis === 'small' ? ord[0] : st.axis === 'mid' ? ord[1] : ord[2], e = st.eps / 100;
      w = [e * OM, e * OM, e * OM]; w[k] = OM;
      // 처음 자세: 공간의 L 이 장면 위(+y)를 향하도록
      var Lb = [I[0] * w[0], I[1] * w[1], I[2] * w[2]], n = Math.hypot(Lb[0], Lb[1], Lb[2]);
      var u = [Lb[0] / n, Lb[1] / n, Lb[2] / n], up = [0, 1, 0];
      var ax = [u[1] * up[2] - u[2] * up[1], u[2] * up[0] - u[0] * up[2], u[0] * up[1] - u[1] * up[0]];
      var sn = Math.hypot(ax[0], ax[1], ax[2]), cs = u[1];
      if (sn < 1e-12) q = cs > 0 ? [1, 0, 0, 0] : [0, 0, 0, 1];
      else { var ang = Math.atan2(sn, cs), h = Math.sin(ang / 2) / sn; q = [Math.cos(ang / 2), ax[0] * h, ax[1] * h, ax[2] * h]; }
      st.t = 0; T0 = energy(); L20 = l2(); hist = []; trail = []; acc = 0; sampleAcc = 0;
      sample();
      show();
    }
    function sample() {
      var Lb = [I[0] * w[0], I[1] * w[1], I[2] * w[2]], n = Math.hypot(Lb[0], Lb[1], Lb[2]);
      trail.push([Lb[ord[0]] / n, Lb[ord[1]] / n, Lb[ord[2]] / n]);
      if (trail.length > 1500) trail.shift();
      hist.push([st.t, w[ord[0]] / OM, w[ord[1]] / OM, w[ord[2]] / OM]);
      while (hist.length && hist[0][0] < st.t - 4) hist.shift();
    }
    function show() {
      rT.set(st.t.toFixed(2) + ' s');
      rE.set((energy() / T0).toFixed(7));
      rL.set((l2() / L20).toFixed(7));
    }

    // ── 3D 장면: 책과 L, ω
    var FACE = [   // [축, 부호, 색 이름]
      [2, 1, 'figSoftBlue'], [2, -1, 'figSoftBlue'], [0, 1, 'figSoftTeal'], [0, -1, 'figSoftTeal'], [1, 1, 'figSoftAmber'], [1, -1, 'figSoftAmber']];
    var S = api.scene3d({
      yaw: 0.55, pitch: 0.32, dist: 12, scale: 0.13,
      label: '자유 회전하는 직육면체 책, 공간에 고정된 각운동량 L 과 각속도 ω',
      aspect: function (wd) { return wd < 560 ? 0.95 : 0.55; },
      draw: function (g, T) {
        var hx = st.dims[0] / 2 / UNIT, hy = st.dims[1] / 2 / UNIT, hz = st.dims[2] / 2 / UNIT, hh = [hx, hy, hz];
        FACE.forEach(function (fc) {
          var a = fc[0], s = fc[1], b = (a + 1) % 3, c = (a + 2) % 3, pts = [];
          [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (uv) {
            var v = [0, 0, 0]; v[a] = s * hh[a]; v[b] = uv[0] * hh[b]; v[c] = uv[1] * hh[c];
            pts.push(qrot(q, v));
          });
          g.poly(pts, T[fc[2]], { alpha: 0.92, stroke: T.figInk, strokeWidth: 1.2 });
        });
        // 앞표지(+z 면)의 띠: 앞뒤를 구별
        var band = [[-0.8, 0.45], [0.8, 0.45], [0.8, 0.7], [-0.8, 0.7]].map(function (p) { return qrot(q, [p[0] * hx, p[1] * hy, hz * 1.02]); });
        g.poly(band, T.figRed, { alpha: 0.85 });
        g.arrow([0, 0, 0], [0, 3.1, 0], T.figRed, { width: 3, head: 12 });
        g.text([0.25, 3.25, 0], 'L (공간에 고정)', { color: T.figRed, size: 13, bold: true, align: 'left' });
        var ws = qrot(q, w), wn = Math.hypot(ws[0], ws[1], ws[2]) || 1;
        var tip = [ws[0] / wn * 2.6, ws[1] / wn * 2.6, ws[2] / wn * 2.6];
        g.arrow([0, 0, 0], tip, T.figGreen, { width: 2.4, head: 10 });
        g.text([tip[0] * 1.08, tip[1] * 1.08 + 0.1, tip[2] * 1.08], 'ω', { color: T.figGreen, size: 14, bold: true });
      },
    });

    // ── 2D 창: 몸체에서 본 L 궤적(구) + ω 성분 그래프
    var cv = api.canvas({ aspect: function (wd) { return wd < 560 ? 1.55 : 0.42; }, label: '몸체 기준틀에서 본 각운동량 방향의 궤적과 각속도 성분의 시간 그래프' });
    var ctx = cv.ctx;
    var V = [0.55, 1, 0.5], vn = Math.hypot(V[0], V[1], V[2]); V = V.map(function (x) { return x / vn; });
    var RV = [-V[1], V[0], 0], rn = Math.hypot(RV[0], RV[1]); RV = [RV[0] / rn, RV[1] / rn, 0];   // up(0,0,1) × V
    var UV = [V[1] * RV[2] - V[2] * RV[1], V[2] * RV[0] - V[0] * RV[2], V[0] * RV[1] - V[1] * RV[0]];
    function pj(p, cx, cy, R) { return [cx + R * (p[0] * RV[0] + p[1] * RV[1] + p[2] * RV[2]), cy - R * (p[0] * UV[0] + p[1] * UV[1] + p[2] * UV[2]), p[0] * V[0] + p[1] * V[1] + p[2] * V[2]]; }
    function drawSphere(T, x0, y0, sz) {
      var cx = x0 + sz / 2, cy = y0 + sz / 2 + 16, R = sz * 0.33;
      ctx.fillStyle = T.figSoftBlue; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke();
      function curve(fn, col, lw, dash) {
        var prev = null;
        for (var i = 0; i <= 160; i++) {
          var p = pj(fn(i / 160 * 2 * Math.PI), cx, cy, R);
          if (prev) {
            ctx.strokeStyle = col; ctx.lineWidth = p[2] >= 0 ? lw : lw * 0.6; ctx.globalAlpha = p[2] >= 0 ? 1 : 0.35;
            ctx.setLineDash(p[2] >= 0 ? (dash || []) : [3, 3]);
            ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
          }
          prev = p;
        }
        ctx.setLineDash([]); ctx.globalAlpha = 1;
      }
      // 분리선: L1²(1/I1 − 1/I2) = L3²(1/I2 − 1/I3) 인 두 평면과 구의 교선
      var Ia = I[ord[0]], Ib = I[ord[1]], Ic = I[ord[2]];
      if (Ic - Ib > 1e-12 && Ib - Ia > 1e-12) {
        var k = Math.sqrt((1 / Ia - 1 / Ib) / (1 / Ib - 1 / Ic)), c0 = 1 / Math.sqrt(1 + k * k);
        [1, -1].forEach(function (sg) {
          curve(function (u) { return [c0 * Math.cos(u), Math.sin(u), sg * k * c0 * Math.cos(u)]; }, T.figRed, 2.2);
        });
      }
      // 축
      var names = ['1', '2', '3'];
      for (var a = 0; a < 3; a++) {
        var e = [0, 0, 0]; e[a] = 1;
        var p1 = pj(e, cx, cy, R), p2 = pj(e.map(function (x) { return x * 1.25; }), cx, cy, R), m1 = pj(e.map(function (x) { return -x; }), cx, cy, R);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([2, 3]);
        ctx.beginPath(); ctx.moveTo(m1[0], m1[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        var p3 = pj(e.map(function (x) { return x * 1.4; }), cx, cy, R);
        ctx.fillText(names[a], p3[0], p3[1]);
      }
      // 궤적
      for (var i = 1; i < trail.length; i++) {
        var A = pj(trail[i - 1], cx, cy, R), B = pj(trail[i], cx, cy, R);
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = A[2] >= 0 ? 2 : 1.2; ctx.globalAlpha = A[2] >= 0 ? 1 : 0.4;
        ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (trail.length) {
        var P = pj(trail[trail.length - 1], cx, cy, R);
        ctx.fillStyle = T.figBlue; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(P[0], P[1], 5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText('몸체에서 본 L 방향', x0 + 8, y0 + 16);
      ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('축 번호: 주 관성 모멘트가 작은 순', x0 + 8, y0 + 32);
      ctx.fillStyle = T.figRed; ctx.fillText('빨강: 분리선', x0 + 8, y0 + sz - 6);
    }
    function drawGraph(T, x0, y0, gw, gh) {
      var L = x0 + 40, R = x0 + gw - 10, Tp = y0 + 30, B = y0 + gh - 28;
      var ymax = 1.1;
      hist.forEach(function (h) { for (var k = 1; k < 4; k++) ymax = Math.max(ymax, Math.abs(h[k]) * 1.05); });
      var t1 = Math.max(st.t, 4), t0 = t1 - 4;
      function X(t) { return L + (t - t0) / 4 * (R - L); }
      function Y(v) { return (Tp + B) / 2 - v / ymax * (B - Tp) / 2; }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      [-1, 0, 1].forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, Y(v)); ctx.lineTo(R, Y(v)); ctx.stroke(); });
      ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(L, Tp); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      [-1, 0, 1].forEach(function (v) { ctx.fillText(v === 0 ? '0' : (v < 0 ? '−1' : '1'), L - 6, Y(v)); });
      ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      for (var tt = Math.ceil(t0); tt <= t1 + 1e-9; tt++) { ctx.fillText(tt + ' s', X(tt), B + 16); }
      var cols = [T.figBlue, T.figRed, T.figTeal];
      for (var k = 1; k < 4; k++) {
        ctx.strokeStyle = cols[k - 1]; ctx.lineWidth = 2; ctx.beginPath();
        hist.forEach(function (h, i) { var x = X(h[0]), y = Y(h[k]); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        ctx.stroke();
      }
      ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figInk; ctx.fillText('ω/Ω (몸체 성분)', L, y0 + 16);
      ['ω₁', 'ω₂', 'ω₃'].forEach(function (s, i) { ctx.fillStyle = cols[i]; ctx.fillText(s, R - 120 + i * 42, y0 + 16); });
    }
    function draw2d() {
      var T = api.tokens(), wd = cv.w, ht = cv.h;
      ctx.clearRect(0, 0, wd, ht);
      if (wd < 560) { drawSphere(T, 0, 0, wd); drawGraph(T, 0, wd, wd, ht - wd); }
      else { var s = Math.min(ht, wd * 0.42); drawSphere(T, 0, (ht - s) / 2, s); drawGraph(T, s, 0, wd - s, ht); }
    }
    api.onResize(draw2d);

    S.onFrame(function (dt) {
      if (st.playing) {
        acc += dt * st.speed;
        var n = Math.floor(acc / H); acc -= n * H;
        for (var i = 0; i < n; i++) {
          rk4(); sampleAcc += H;
          if (sampleAcc >= 0.004 - 1e-12) { sampleAcc = 0; sample(); }
        }
        show();
      }
      draw2d();
    });

    // ── 조작부
    var gAx = api.group();
    var axb = [['big', '가장 큰 축'], ['mid', '중간 축'], ['small', '가장 작은 축']].map(function (m) {
      return api.button('처음 회전축: ' + m[1], function () {
        st.axis = m[0]; axb.forEach(function (b, j) { b.setAttribute('aria-pressed', ['big', 'mid', 'small'][j] === m[0] ? 'true' : 'false'); });
        reset(); st.playing = true; playBtn.setAttribute('aria-pressed', 'false');
      }, { toggle: true, pressed: m[0] === 'mid', parent: gAx });
    });
    api.slider({ id: 'mj-ria-eps', label: '처음 흔들림(다른 두 성분)', min: 0.1, max: 5, step: 0.1, value: st.eps,
      format: function (v) { return v.toFixed(1) + ' %'; }, onInput: function (v) { st.eps = v; reset(); } });
    ['긴 변', '중간 변', '두께'].forEach(function (lab, i) {
      api.slider({ id: 'mj-ria-d' + i, label: '책의 ' + lab, min: 2, max: 30, step: 1, value: st.dims[i],
        format: function (v) { return v + ' cm'; }, onInput: function (v) { st.dims[i] = v; reset(); } });
    });
    var gP = api.group();
    api.button('다시 던지기', function () { reset(); st.playing = true; playBtn.setAttribute('aria-pressed', 'false'); }, { primary: true, parent: gP });
    var playBtn = api.button('멈춤', function () { st.playing = !st.playing; playBtn.setAttribute('aria-pressed', st.playing ? 'false' : 'true'); }, { toggle: true, parent: gP });
    var spb = [[0.25, '느리게 (×0.25)'], [1, '실제 빠르기 (×1)']].map(function (m) {
      return api.button(m[1], function () { st.speed = m[0]; spb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === (m[0] === 1 ? 1 : 0) ? 'true' : 'false'); }); }, { toggle: true, pressed: m[0] === 0.25, parent: gP });
    });
    if (api.reduced) st.playing = false;
    reset();
    draw2d();
  },
});
