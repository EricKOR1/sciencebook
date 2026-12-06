/* 고전역학 8 ⑥·⑦: N 개의 구슬이 달린 줄 — 기준 모드, 분산 관계, 모드별 에너지
   양 끝 고정, ω₀² = τ/ma. 해는 기준 모드의 합으로 정확히 계산한다(수치 적분 없음):
   y_j(t) = Σ_n c_n sin(jnπ/(N+1)) cos(ω_n t),  ω_n = 2ω₀ sin(nπ/2(N+1)),
   c_n = 2/(N+1) Σ_j y_j(0) sin(jnπ/(N+1)),  E_n ∝ ω_n² c_n² (질량이 모두 같으므로). */
Sims.register('mj-beaded-string', {
  title: '구슬이 달린 줄 — 기준 모드와 분산 관계',
  caption: '구슬 수 N 과 모드 번호 n 을 바꾸고, 처음 상태를 골라 재생해 보자. 위 창은 구슬의 가로 변위(크게 키움)와 같은 n 의 연속 줄 모드 sin(nπx/L)(연한 점선), 아래 창은 분산 곡선 ω = 2ω₀ sin(ka/2) 위의 N 개 모드 k_n = nπ/(N+1)a 와 연속 줄의 직선 ω = aω₀k 이다. N 을 늘리면 낮은 모드는 직선에 붙고 높은 모드는 차단 진동수 2ω₀ 아래에 몰린다. "한 구슬만 당기기"·"삼각형으로 뜯기"에서는 처음 상태를 모드로 분해한 에너지 몫이 막대로 나타나고, 각 모드는 자기 진동수로만 흔들린다. 양 끝 고정, 작은 진동, 감쇠 없음을 가정했고 시간은 1/ω₀ 단위이다.',
  init: function (api) {
    var st = { N: 5, n: 1, mode: 'mode', t: 0, c: [], E: [] };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.62; }, label: '구슬 줄의 진동과 분산 관계 그래프' });
    var ctx = cv.ctx;
    var rW = api.readout('고른 모드 ωₙ/ω₀');
    var rR = api.readout('연속 줄과의 비 ωₙ/ωₙ(연속 줄)');
    var rT = api.readout('시간 ω₀t');

    var sN = api.slider({ id: 'mj-beaded-string-N', label: '구슬 수 N', min: 1, max: 30, step: 1, value: 5,
      format: function (v) { return v + '개'; },
      onInput: function (v) { st.N = v; sn.input.max = v; if (st.n > v) { st.n = v; sn.input.value = v; } setup(); } });
    var sn = api.slider({ id: 'mj-beaded-string-n', label: '모드 번호 n', min: 1, max: 5, step: 1, value: 1,
      format: function (v) { return 'n = ' + v; },
      onInput: function (v) { st.n = Math.min(v, st.N); setup(); } });
    var g = api.group();
    var modes = [['mode', '한 모드만'], ['pull', '한 구슬만 당기기'], ['pluck', '삼각형으로 뜯기']];
    var mbtn = modes.map(function (m, i) {
      return api.button(m[1], function () { st.mode = m[0]; sync(); setup(); }, { toggle: true, pressed: i === 0, parent: g });
    });
    var g2 = api.group();
    api.button('N = 3 (예제 6)', function () { st.mode = 'mode'; sync(); sN.set(3); sn.set(1); }, { parent: g2 });
    api.button('N = 10 (예제 9)', function () { st.mode = 'mode'; sync(); sN.set(10); sn.set(1); }, { parent: g2 });
    var playBtn = api.button('멈춤', function () {
      if (loop.playing) { loop.pause(); playBtn.textContent = '재생'; } else { loop.play(); playBtn.textContent = '멈춤'; }
    }, { primary: true });
    function sync() { mbtn.forEach(function (b, i) { b.setAttribute('aria-pressed', modes[i][0] === st.mode ? 'true' : 'false'); }); }

    function w(n) { return 2 * Math.sin(n * Math.PI / (2 * (st.N + 1))); }
    function shape(j, n) { return Math.sin(j * n * Math.PI / (st.N + 1)); }
    function init0(j) {   // 처음 변위(최댓값 1)
      var N = st.N, L = N + 1;
      if (st.mode === 'mode') return shape(j, st.n) / maxAbsShape(st.n);
      if (st.mode === 'pull') { var jp = Math.max(1, Math.round(L / 4)); return j === jp ? 1 : 0; }
      var d = L / 5, x = j;   // x = L/5 에서 뜯은 삼각형을 구슬 자리에서 본 것
      return x <= d ? x / d : (L - x) / (L - d);
    }
    function maxAbsShape(n) { var m = 0; for (var j = 1; j <= st.N; j++) m = Math.max(m, Math.abs(shape(j, n))); return m || 1; }
    function setup() {
      var N = st.N; st.c = []; st.E = []; var Et = 0;
      for (var n = 1; n <= N; n++) {
        var s = 0; for (var j = 1; j <= N; j++) s += init0(j) * shape(j, n);
        var c = 2 * s / (N + 1); st.c[n] = c; st.E[n] = w(n) * w(n) * c * c; Et += st.E[n];
      }
      for (var k = 1; k <= N; k++) st.E[k] = Et > 0 ? st.E[k] / Et : 0;
      st.t = 0; readouts(); draw();
    }
    function readouts() {
      var x = st.n * Math.PI / (2 * (st.N + 1));
      rW.set(w(st.n).toFixed(3));
      rR.set((Math.sin(x) / x).toFixed(4));
      rT.set(st.t.toFixed(1));
    }
    function y(j) { var s = 0; for (var n = 1; n <= st.N; n++) s += st.c[n] * shape(j, n) * Math.cos(w(n) * st.t); return s; }

    var loop = api.loop(function (dt) {
      if (dt > 0) { st.t += dt * 2.2; readouts(); draw(); }
    });
    if (api.reduced) { loop.pause(); playBtn.textContent = '재생'; }

    function layout() {
      var W = cv.w, H = cv.h;
      if (W < 560) return { top: { x: 0, y: 0, w: W, h: H * 0.36 }, disp: { x: 0, y: H * 0.38, w: W, h: H * 0.36 }, bar: { x: 0, y: H * 0.76, w: W, h: H * 0.24 } };
      return { top: { x: 0, y: 0, w: W, h: H * 0.46 }, disp: { x: 0, y: H * 0.5, w: W * 0.56, h: H * 0.5 }, bar: { x: W * 0.6, y: H * 0.5, w: W * 0.4, h: H * 0.5 } };
    }
    function draw() {
      var T = api.tokens(), P = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      drawString(T, P.top); drawDisp(T, P.disp); drawBars(T, P.bar);
    }
    function drawString(T, r) {
      var N = st.N, L = N + 1, x0 = r.x + 28, x1 = r.x + r.w - 28, yc = r.y + r.h * 0.58, A = r.h * 0.3;
      var X = function (j) { return x0 + (x1 - x0) * j / L; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(x0, yc); ctx.lineTo(x1, yc); ctx.stroke();
      // 연속 줄 모드(연한 점선): 한 모드만일 때 같은 진폭·위상
      var amp = st.mode === 'mode' ? Math.cos(w(st.n) * st.t) / maxAbsShape(st.n) : 1;
      ctx.strokeStyle = T.figMuted; ctx.globalAlpha = 0.7; ctx.beginPath();
      for (var i = 0; i <= 200; i++) { var xx = i / 200; var yy = Math.sin(st.n * Math.PI * xx) * amp; ctx[i ? 'lineTo' : 'moveTo'](x0 + (x1 - x0) * xx, yc - A * yy); }
      ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      // 벽
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2;
      [x0, x1].forEach(function (x) { ctx.beginPath(); ctx.moveTo(x, yc - A - 10); ctx.lineTo(x, yc + A + 10); ctx.stroke(); });
      // 줄과 구슬
      var pts = [[x0, yc]];
      for (var j = 1; j <= N; j++) pts.push([X(j), yc - A * y(j)]);
      pts.push([x1, yc]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.beginPath();
      pts.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); ctx.stroke();
      var rad = Math.max(3, Math.min(8, (x1 - x0) / L * 0.3));
      for (var k = 1; k <= N; k++) {
        ctx.beginPath(); ctx.arc(pts[k][0], pts[k][1], rad, 0, 2 * Math.PI);
        ctx.fillStyle = T.figSoftBlue; ctx.fill(); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.4; ctx.stroke();
      }
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left';
      var lab = st.mode === 'mode' ? 'n = ' + st.n + ' 모드만' : st.mode === 'pull' ? '구슬 ' + Math.max(1, Math.round((N + 1) / 4)) + '만 당겼다 놓음' : 'x = L/5 에서 뜯음';
      ctx.fillText('N = ' + N + ', ' + lab, r.x + 8, r.y + 16);
      var nar = r.w < 560; ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = nar ? 'left' : 'right';
      ctx.fillText('점선: 연속 줄 모드 sin(nπx/L), n = ' + st.n, nar ? r.x + 8 : r.x + r.w - 8, r.y + (nar ? 32 : 16));
    }
    function drawDisp(T, r) {
      var L = r.x + 46, R = r.x + r.w - 14, Tp = r.y + 20, B = r.y + r.h - 34;
      var sx = function (ka) { return L + ka / Math.PI * (R - L); }, sy = function (v) { return B - v / 2.3 * (B - Tp); };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
      [0, 0.5, 1, 1.5, 2].forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); ctx.fillText(v, L - 5, sy(v) + 4); });
      ctx.textAlign = 'center';
      [[0, '0'], [0.5, 'π/2a'], [1, 'π/a']].forEach(function (p) { ctx.fillText(p[1], sx(p[0] * Math.PI), B + 14); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('파수 k', (L + R) / 2, B + 29);
      ctx.save(); ctx.translate(r.x + 11, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('ω/ω₀', 0, 0); ctx.restore();
      // 차단
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figRed; ctx.beginPath(); ctx.moveTo(L, sy(2)); ctx.lineTo(R, sy(2)); ctx.stroke();
      // 연속 줄
      ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(sx(0), sy(0)); ctx.lineTo(sx(2.3), sy(2.3)); ctx.stroke(); ctx.setLineDash([]);
      // 분산 곡선
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      for (var i = 0; i <= 120; i++) { var ka = Math.PI * i / 120; ctx[i ? 'lineTo' : 'moveTo'](sx(ka), sy(2 * Math.sin(ka / 2))); }
      ctx.stroke();
      for (var n = 1; n <= st.N; n++) {
        var kn = n * Math.PI / (st.N + 1), sel = n === st.n;
        ctx.beginPath(); ctx.arc(sx(kn), sy(w(n)), sel ? 6 : 3.5, 0, 2 * Math.PI);
        ctx.fillStyle = sel ? T.figRed : T.figInk; ctx.fill();
        if (sel) { ctx.setLineDash([2, 3]); ctx.strokeStyle = T.figRed; ctx.beginPath(); ctx.moveTo(sx(kn), sy(w(n))); ctx.lineTo(sx(kn), B); ctx.stroke(); ctx.setLineDash([]); }
      }
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figRed;
      ctx.fillText('차단 2ω₀', L + 4, sy(2) - 5);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('연속 줄 ω = aω₀k', sx(1.1) - 4, sy(1.3));
      ctx.fillStyle = T.figBlue; ctx.textAlign = 'right'; ctx.fillText('ω = 2ω₀ sin(ka/2)', R - 2, sy(1.55));
    }
    function drawBars(T, r) {
      var L = r.x + 40, R = r.x + r.w - 10, Tp = r.y + 22, B = r.y + r.h - 34, N = st.N;
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('모드별 에너지 몫 Eₙ/E', L - 30, r.y + 12);
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
      [0, 0.5, 1].forEach(function (v) { var yy = B - v * (B - Tp); ctx.beginPath(); ctx.moveTo(L, yy); ctx.lineTo(R, yy); ctx.stroke(); ctx.fillText(v, L - 5, yy + 4); });
      var bw = (R - L) / N;
      for (var n = 1; n <= N; n++) {
        var h = st.E[n] * (B - Tp);
        ctx.fillStyle = n === st.n ? T.figRed : T.figBlue;
        ctx.fillRect(L + (n - 1) * bw + bw * 0.15, B - h, bw * 0.7, h);
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontMono;
      var step = N > 15 ? 5 : N > 8 ? 2 : 1;
      for (var k = 1; k <= N; k++) if (k === 1 || k % step === 0) ctx.fillText(k, L + (k - 0.5) * bw, B + 13);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('모드 번호 n', (L + R) / 2, B + 29);
    }
    api.onResize(draw);
    setup();
  },
});
