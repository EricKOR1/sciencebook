/* 양자역학 3 2준위계: 반차이 δ와 결합 A를 바꾸며 회피 교차 위의 위치, 오가는 확률 P₂(t) = sin²2θ sin²(ΔE t/2ħ), 측정에 의한 무너짐과 다시 시작하는 진동을 본다 */
Sims.register('mj-two-level-oscillation', {
  title: '2준위계의 오감과 회피 교차 — 측정하면 다시 처음부터',
  caption: '반차이 δ와 결합 A를 움직이면 왼쪽 위 회피 교차 그래프의 점이 움직이고, 왼쪽 아래 P₂(t) 곡선의 진폭(sin²2θ = A²/(δ² + A²), 점선)과 빠르기(ΔE = 2√(δ² + A²))가 바뀐다. 오른쪽 원의 넓이가 각 쪽에서 발견될 확률이다. \'측정\'을 누르면 확률에 따라 한쪽으로 무너지고, 그 상태에서 진동이 다시 시작된다. 두 암모니아 사전 설정에서는 A = 1 을 4.94 × 10⁻⁵ eV(예제 16)로 놓아 시간 축을 ps 로, \'중성미자\' 사전 설정에서는 L/E(km/GeV, Δm²c⁴ = 2.5 × 10⁻³ eV² 일 때)로 바꿔 읽는다. 해밀토니안은 Ē를 뺀 행렬 [[−δ, −A], [−A, δ]](기저 |1⟩, |2⟩, 에너지 임의 단위, ħ = 1)이고 시간 전개는 정확한 2×2 유니터리 행렬로 계산한다. 도중에 δ나 A를 바꾸면 그 순간의 상태에서 새 해밀토니안으로 이어서 굴러간다.',
  init: function (api) {
    var st = { d: 0, A: 1, speed: 1, mode: 'nh3', c: [[1, 0], [0, 0]], t: 0, hist: [], playing: !api.reduced };
    var WIN = 12;
    function Om() { return Math.sqrt(st.d * st.d + st.A * st.A); }
    function step(dt) {
      var O = Om(); if (O < 1e-12) { st.t += dt; return; }
      var co = Math.cos(O * dt), si = Math.sin(O * dt) / O;
      // H = [[-d, -A], [-A, d]];  U = cos(Ot) 1 - i sin(Ot) H/O
      var h11 = -st.d, h12 = -st.A, h22 = st.d;
      var c1 = st.c[0], c2 = st.c[1];
      function mi(z, k) { return [z[1] * k, -z[0] * k]; } // -i k z
      var a = [co * c1[0], co * c1[1]], b = mi(c1, si * h11), e = mi(c2, si * h12);
      var n1 = [a[0] + b[0] + e[0], a[1] + b[1] + e[1]];
      a = [co * c2[0], co * c2[1]]; b = mi(c1, si * h12); e = mi(c2, si * h22);
      var n2 = [a[0] + b[0] + e[0], a[1] + b[1] + e[1]];
      var n = Math.sqrt(n1[0] * n1[0] + n1[1] * n1[1] + n2[0] * n2[0] + n2[1] * n2[1]);
      st.c = [[n1[0] / n, n1[1] / n], [n2[0] / n, n2[1] / n]]; st.t += dt;
    }
    function P2() { return st.c[1][0] * st.c[1][0] + st.c[1][1] * st.c[1][1]; }
    function push() { st.hist.push([st.t, P2()]); while (st.hist.length && (st.hist[0] === null || st.hist[0][0] < st.t - WIN)) st.hist.shift(); }
    function restart(k) { st.c = k === 1 ? [[0, 0], [1, 0]] : [[1, 0], [0, 0]]; st.hist.push(null); push(); }
    function prefill() { // 움직임 줄이기: 한 창 분량을 미리 계산
      st.hist = []; for (var i = 0; i <= 600; i++) { push(); step(WIN / 600); }
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.56; }, label: '회피 교차, 확률의 시간 변화, 두 상태의 확률' });
    var ctx = cv.ctx;
    var rE = api.readout('ΔE = 2√(δ² + A²)');
    var rS = api.readout('sin²2θ');
    var rP = api.readout('지금 P₂');
    var sD = api.slider({ id: 'mj-two-level-oscillation-d', label: '반차이 δ', min: -3, max: 3, step: 0.05, value: st.d,
      format: function (v) { return v.toFixed(2).replace('-', '−'); }, onInput: function (v) { st.d = v; if (api.reduced) prefill(); draw(); } });
    var sA = api.slider({ id: 'mj-two-level-oscillation-a', label: '결합 A', min: 0, max: 2, step: 0.05, value: st.A,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.A = v; if (api.reduced) prefill(); draw(); } });
    var sV = api.slider({ id: 'mj-two-level-oscillation-v', label: '시간 배속', min: 0.1, max: 2, step: 0.1, value: 1,
      format: function (v) { return '×' + v.toFixed(1); }, onInput: function (v) { st.speed = v; } });
    var g = api.group();
    api.button('측정', function () {
      var r = Math.random() < P2() ? 1 : 0; restart(r);
      if (api.reduced) { var keep = st.c; prefillFrom(keep); } draw();
    }, { primary: true, parent: g });
    var bPlay = api.button(st.playing ? '멈추기' : '재생', function () {
      st.playing = !st.playing; bPlay.textContent = st.playing ? '멈추기' : '재생';
      if (st.playing) loop.play(); else loop.pause();
    }, { parent: g });
    api.button('|1⟩ 에서 다시', function () { st.t = 0; st.hist = []; restart(0); if (api.reduced) prefill(); draw(); }, { parent: g });
    var g2 = api.group();
    var presets = [
      ['암모니아 (δ = 0)', 'nh3', 0, 1],
      ['전기장 속 암모니아 (예제 16 (3))', 'nh3e', 1, 1],
      ['중성미자', 'nu', 0, 1],
    ];
    var pb = presets.map(function (p) {
      return api.button(p[0], function () { st.mode = p[1]; sD.set(p[2]); sA.set(p[3]); st.t = 0; st.hist = []; restart(0); if (api.reduced) prefill(); syncP(); draw(); }, { toggle: true, pressed: p[1] === st.mode, parent: g2 });
    });
    function syncP() { pb.forEach(function (b, i) { b.setAttribute('aria-pressed', presets[i][1] === st.mode ? 'true' : 'false'); }); }
    function prefillFrom(c) { st.hist = []; st.c = c; prefill(); }

    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      var h = dt * st.speed * 1.2, n = Math.ceil(h / 0.01);
      for (var i = 0; i < n; i++) step(h / n);
      push(); draw();
    });
    if (!st.playing) loop.pause();

    function names() {
      if (st.mode === 'nu') return ['νμ (뮤온 중성미자)', 'ντ (타우 중성미자)'];
      if (st.mode === 'nh3' || st.mode === 'nh3e') return ['|1⟩ 질소 위', '|2⟩ 질소 아래'];
      return ['|1⟩', '|2⟩'];
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, O = Om();
      ctx.clearRect(0, 0, w, h);
      var Lw = narrow ? w : w * 0.62;
      var A1 = narrow ? { x: 44, y: 24, w: w - 56, h: h * 0.27 } : { x: 44, y: 24, w: Lw - 56, h: h * 0.38 };
      var A2 = narrow ? { x: 44, y: A1.y + A1.h + 50, w: w - 56, h: h * 0.22 } : { x: 44, y: A1.y + A1.h + 54, w: Lw - 56, h: h - A1.h - 24 - 54 - 40 };
      ctx.lineWidth = 1;
      // ── 회피 교차
      var X = function (d) { return A1.x + (d + 3) / 6 * A1.w; }, Emax = 3.8;
      var Y = function (E) { return A1.y + A1.h / 2 - E / Emax * A1.h / 2; };
      ctx.strokeStyle = T.figInk; ctx.strokeRect(A1.x, A1.y, A1.w, A1.h);
      ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(A1.x, Y(0)); ctx.lineTo(A1.x + A1.w, Y(0)); ctx.stroke();
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted;
      ctx.beginPath(); ctx.moveTo(X(-3), Y(3)); ctx.lineTo(X(3), Y(-3)); ctx.moveTo(X(-3), Y(-3)); ctx.lineTo(X(3), Y(3)); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2;
      [1, -1].forEach(function (s) { ctx.beginPath(); for (var i = 0; i <= 120; i++) { var d = -3 + 6 * i / 120, E = s * Math.sqrt(d * d + st.A * st.A); if (i) ctx.lineTo(X(d), Y(E)); else ctx.moveTo(X(d), Y(E)); } ctx.stroke(); });
      ctx.fillStyle = T.figRed;
      [O, -O].forEach(function (E) { ctx.beginPath(); ctx.arc(X(st.d), Y(E), 5, 0, 7); ctx.fill(); });
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(X(st.d), Y(O)); ctx.lineTo(X(st.d), Y(-O)); ctx.stroke();
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [-3, -2, -1, 0, 1, 2, 3].forEach(function (d) { ctx.fillText(String(d).replace('-', '−'), X(d), A1.y + A1.h + 13); });
      ctx.textAlign = 'right'; [-3, 0, 3].forEach(function (E) { ctx.fillText(String(E).replace('-', '−'), A1.x - 4, Y(E) + 4); });
      ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('고유값 E± − Ē = ±√(δ² + A²)  (점선: ∓δ)', A1.x, A1.y - 8);
      ctx.textAlign = 'right'; ctx.font = '11px ' + T.fontBody; ctx.fillText('δ', A1.x + A1.w, A1.y + A1.h + 26);
      // ── P2(t)
      var nu = st.mode === 'nu', LEk = 1 / (1.267 * 2.5e-3);
      var t1 = Math.max(st.t, WIN), t0 = t1 - WIN;
      var TX = function (t) { return A2.x + (t - t0) / WIN * A2.w; }, PY = function (p) { return A2.y + A2.h - p * A2.h; };
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(A2.x, A2.y, A2.w, A2.h);
      var s22 = O > 0 ? st.A * st.A / (O * O) : 0;
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(A2.x, PY(s22)); ctx.lineTo(A2.x + A2.w, PY(s22)); ctx.stroke(); ctx.setLineDash([]);
      [['P₂', T.figRed, 1], ['P₁', T.figTeal, 0]].forEach(function (q) {
        ctx.strokeStyle = q[1]; ctx.lineWidth = 2; ctx.beginPath(); var pen = false;
        st.hist.forEach(function (p) { if (!p) { pen = false; return; } if (p[0] < t0) return; var v = q[2] ? p[1] : 1 - p[1]; if (pen) ctx.lineTo(TX(p[0]), PY(v)); else { ctx.moveTo(TX(p[0]), PY(v)); pen = true; } });
        ctx.stroke();
      });
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ['0', '0.5', '1'].forEach(function (s, i) { ctx.fillText(s, A2.x - 4, PY(i / 2) + 4); });
      ctx.textAlign = 'center';
      var nh = st.mode === 'nh3' || st.mode === 'nh3e', PSk = 6.582e-16 / 4.935e-5 * 1e12; // ħ/A (ps), A = 1 ↔ 4.935 × 10⁻⁵ eV
      var K = nu ? LEk : nh ? PSk : 1, stp = nu ? 500 : nh ? 20 : 2, first = Math.ceil(t0 * K / stp) * stp;
      for (var v = first; v <= t1 * K + 1e-9; v += stp) { ctx.fillText(String(Math.round(v)), TX(v / K), A2.y + A2.h + 13); }
      ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('P₂(t) (빨강), P₁(t) (청록), 점선: sin²2θ', A2.x, A2.y - 8);
      ctx.textAlign = 'right'; ctx.font = '11px ' + T.fontBody;
      ctx.fillText(nu ? 'L/E (km/GeV)' : nh ? '시간 t (ps)' : '시간 t (ħ/에너지 단위)', A2.x + A2.w, A2.y + A2.h + 26);
      // ── 두 쪽 그림
      var R = narrow ? { x: 0, y: A2.y + A2.h + 40, w: w, h: h - (A2.y + A2.h + 40) } : { x: Lw, y: 10, w: w - Lw, h: h - 20 };
      var nm = names(), p2 = P2(), pr = [1 - p2, p2];
      var cy = R.y + R.h * (narrow ? 0.5 : 0.55), cxs = [R.x + R.w * 0.28, R.x + R.w * 0.72];
      var Rmax = Math.min(R.w * 0.2, R.h * 0.3);
      if (!nu) { // 이중 우물 윤곽
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.5; ctx.beginPath();
        for (var i = 0; i <= 80; i++) { var z = -1.35 + 2.7 * i / 80, V = Math.pow(1 - z * z, 2); var xx = R.x + R.w / 2 + z / 1.35 * R.w * 0.46, yy = cy + Rmax + 6 - V * Rmax * 1.6; if (i) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); }
        ctx.stroke();
      }
      for (var k = 0; k < 2; k++) {
        var rr = Math.max(1.5, Rmax * Math.sqrt(pr[k]));
        ctx.fillStyle = k ? T.figSoftRed : T.figSoftTeal; ctx.strokeStyle = k ? T.figRed : T.figTeal; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cxs[k], cy, rr, 0, 7); ctx.fill(); ctx.stroke();
        ctx.setLineDash([3, 3]); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cxs[k], cy, Rmax, 0, 7); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.font = '600 12px ' + T.fontBody;
        ctx.fillText(nm[k], cxs[k], cy + Rmax + 22);
        ctx.font = '12px ' + T.fontMono; ctx.fillText(pr[k].toFixed(2), cxs[k], cy - Rmax - 8);
      }
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('원의 넓이 = 발견될 확률', R.x + R.w / 2, R.y + (narrow ? 12 : 20));
      rE.set((2 * O).toFixed(2) + (nu ? '  (Δm²c⁴ = ' + (2.5 * O).toFixed(2) + ' × 10⁻³ eV²)' : nh ? '  (' + (9.87 * O).toFixed(2) + ' × 10⁻⁵ eV)' : ''));
      rS.set(s22.toFixed(3));
      rP.set(p2.toFixed(3));
    }
    api.onResize(draw);
    push();
    if (api.reduced) prefill();
    draw();
  },
});
