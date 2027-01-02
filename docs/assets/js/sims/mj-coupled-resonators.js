/* 전자기학 6 결합 회로: 상호 인덕턴스로 결합된 두 RLC 회로 — 에너지 맥놀이와 공명 봉우리의 갈라짐 */
Sims.register('mj-coupled-resonators', {
  title: '상호 인덕턴스로 묶인 두 LC 회로 — 에너지가 오가고 봉우리가 갈라진다',
  caption: '결합 계수 k, 두 회로의 공명 진동수 비 f₂/f₁, 품질 인자 Q, 2차 회로의 부하 저항을 바꾸고 재생해 보자. 위 그래프는 1차 회로의 축전기만 처음에 충전했을 때 두 회로의 전류와 에너지이다. 에너지는 두 정상 모드 진동수의 차 Δω 로 정해지는 주기 2π/Δω 로 두 회로 사이를 오가고, 두 회로의 공명 진동수가 같으면 이 주기는 약 2π/(kω₀) 이다(k 가 작을수록 느리다). 아래 그래프는 1차 회로를 일정한 진폭의 교류 전압으로 구동할 때 2차 부하의 평균 전력으로, k 가 커지면 ω₀ 의 봉우리 하나가 ω₀/√(1 ± k) 근처의 두 봉우리로 갈라진다(점선은 두 회로가 같을 때의 이 값). 왼쪽 그림의 공유 선속 선의 수는 k 에 비례한다. 두 회로는 L₁ = L₂ = L 로 같고, 각 회로의 저항은 R = ω L/Q 이며 부하 저항은 2차 회로에 직렬로 더했다. 시간은 1차 회로의 공명 주기 T₀ = 2π/ω₀ 단위이고, 에너지는 처음 에너지로 나눈 값이다. 상호 인덕턴스에 저장된 에너지 M I₁I₂ 는 두 회로에 반씩 나누어 넣었으므로 두 곡선의 합(회색 점선)이 회로 전체의 에너지이다. 이 몫은 음수일 수 있어서, 결합이 강하면 한 회로의 곡선이 잠깐 0 아래로 조금 내려간다.',
  init: function (api) {
    var st = { k: 0.2, r: 1.0, Q: 100, RL: 0.02, cursor: 1 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.64; }, label: '두 코일과 공유 선속, 시간에 따른 전류와 에너지, 진동수에 따른 부하 전력' });
    var ctx = cv.ctx;
    var rBeat = api.readout('에너지 교환 주기 2π/Δω ');
    var rMax = api.readout('2차 회로 에너지 최대 ');
    var rPk = api.readout('부하 전력 봉우리 ');
    function f2(v) { return v.toFixed(2); }
    api.slider({ id: 'mj-coupled-resonators-k', label: '결합 계수 k', min: 0, max: 0.6, step: 0.01, value: st.k,
      format: f2, onInput: function (v) { st.k = v; recompute(); } });
    api.slider({ id: 'mj-coupled-resonators-r', label: '공명 진동수 비 f₂/f₁', min: 0.8, max: 1.2, step: 0.01, value: st.r,
      format: f2, onInput: function (v) { st.r = v; recompute(); } });
    api.slider({ id: 'mj-coupled-resonators-q', label: '품질 인자 Q', min: Math.log(5), max: Math.log(200), step: 0.01, value: Math.log(st.Q),
      format: function (v) { return Math.round(Math.exp(v)); }, onInput: function (v) { st.Q = Math.exp(v); recompute(); } });
    api.slider({ id: 'mj-coupled-resonators-rl', label: '부하 저항 R부하/(ω₀L)', min: 0, max: 0.1, step: 0.005, value: st.RL,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.RL = v; recompute(); } });
    var g = api.group();
    var playBtn = api.button('재생', function () { if (loop.wanted) stop(); else play(); }, { primary: true, parent: g });
    api.button('처음으로', function () { stop(); st.cursor = 0; draw(); }, { parent: g });

    // ── 계산: L = 1, ω₁ = 1(C₁ = 1), ω₂ = r(C₂ = 1/r²), M = k ──
    var D = null, F = null;
    function params() {
      var R1 = 1 / st.Q, R2 = st.r / st.Q + st.RL;
      return { R1: R1, R2: R2, C1: 1, C2: 1 / (st.r * st.r), k: st.k };
    }
    function deriv(p, y) {
      var q1 = y[0], q2 = y[1], i1 = y[2], i2 = y[3];
      var v1 = -p.R1 * i1 - q1 / p.C1, v2 = -p.R2 * i2 - q2 / p.C2, det = 1 - p.k * p.k;
      return [i1, i2, (v1 - p.k * v2) / det, (v2 - p.k * v1) / det];
    }
    function timeRun() {
      var p = params(), Tw = st.k > 0.005 ? Math.min(Math.max(2.6 * 2 * Math.PI / st.k, 60), 500) : 500;
      var dt = 0.02, N = Math.ceil(Tw / dt), y = [1, 0, 0, 0], E0 = 0.5;
      var t = new Float64Array(N + 1), I1 = new Float32Array(N + 1), I2 = new Float32Array(N + 1), E1 = new Float32Array(N + 1), E2 = new Float32Array(N + 1), Et = new Float32Array(N + 1);
      // 상호 에너지 M I₁I₂(L = 1 이므로 M = k)는 두 회로에 반씩 나눈다 → E1 + E2 = 전체 에너지
      function rec(n) { var hm = 0.5 * p.k * y[2] * y[3]; t[n] = n * dt; I1[n] = y[2]; I2[n] = y[3]; E1[n] = (0.5 * y[2] * y[2] + 0.5 * y[0] * y[0] / p.C1 + hm) / E0; E2[n] = (0.5 * y[3] * y[3] + 0.5 * y[1] * y[1] / p.C2 + hm) / E0; Et[n] = E1[n] + E2[n]; }
      rec(0);
      for (var n = 1; n <= N; n++) {
        var k1 = deriv(p, y), y2 = y.map(function (v, i) { return v + dt / 2 * k1[i]; });
        var k2 = deriv(p, y2), y3 = y.map(function (v, i) { return v + dt / 2 * k2[i]; });
        var k3 = deriv(p, y3), y4 = y.map(function (v, i) { return v + dt * k3[i]; });
        var k4 = deriv(p, y4);
        y = y.map(function (v, i) { return v + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
        rec(n);
      }
      var mx = 0; for (n = 0; n <= N; n++) if (E2[n] > mx) mx = E2[n];
      return { Tw: Tw, N: N, t: t, I1: I1, I2: I2, E1: E1, E2: E2, Et: Et, E2max: mx };
    }
    function freqRun() {
      var p = params(), M = 240, w = [], P = [], mx = 0;
      for (var i = 0; i <= M; i++) {
        var om = 0.6 + i / M, Z1r = p.R1, Z1i = om - 1 / (om * p.C1), Z2r = p.R2, Z2i = om - 1 / (om * p.C2);
        // Z_in = Z1 + (ωM)²/Z2,  I1 = 1/Z_in,  I2 = −iωM I1/Z2
        var wm2 = om * om * p.k * p.k, d2 = Z2r * Z2r + Z2i * Z2i;
        var Zr = Z1r + wm2 * Z2r / d2, Zi = Z1i - wm2 * Z2i / d2, dz = Zr * Zr + Zi * Zi;
        var I1m2 = 1 / dz, I2m2 = om * om * p.k * p.k * I1m2 / d2;
        var Pw = 0.5 * I2m2 * st.RL;
        w.push(om); P.push(Pw); if (Pw > mx) mx = Pw;
      }
      var pk = [];
      for (i = 1; i < M; i++) if (P[i] > P[i - 1] && P[i] >= P[i + 1] && P[i] > 0.05 * mx) pk.push(w[i]);
      return { w: w, P: P, mx: mx, pk: pk };
    }
    // 손실이 없을 때 두 정상 모드: (1 − k²)x² − (ω₁² + ω₂²)x + ω₁²ω₂² = 0, x = ω² (ω₁ = 1, ω₂ = r)
    function beatT() {
      var a = 1 - st.k * st.k, b = 1 + st.r * st.r, c = st.r * st.r, dq = Math.sqrt(b * b - 4 * a * c);
      return 1 / (Math.sqrt((b + dq) / (2 * a)) - Math.sqrt((b - dq) / (2 * a)));   // T₀ 단위: 2π/Δω ÷ 2π
    }
    function recompute() {
      D = timeRun(); F = freqRun();
      if (!loop.wanted) st.cursor = 1;
      rBeat.set(st.k > 0.005 ? beatT().toFixed(1) + ' T₀' : '— (k = 0)');
      rMax.set(Math.round(D.E2max * 100) + ' %');
      rPk.set(st.RL > 0 && F.pk.length ? F.pk.map(function (v) { return v.toFixed(2) + 'ω₀'; }).join(', ') : '—');
      draw();
    }

    // ── 그리기 ──
    function layout() {
      var w = cv.w, h = cv.h, wide = w >= 560;
      if (wide) {
        var lw = Math.round(w * 0.27);
        return { coil: [0, 0, lw, h], time: [lw + 52, 10, w - lw - 62, h * 0.52 - 30], freq: [lw + 52, h * 0.52 + 18, w - lw - 62, h * 0.48 - 56] };
      }
      return { coil: [0, 0, w, h * 0.2], time: [46, h * 0.2 + 10, w - 56, h * 0.42 - 34], freq: [46, h * 0.62 + 22, w - 56, h * 0.38 - 62] };
    }
    function drawCoils(T, b) {
      var x = b[0], y = b[1], w = b[2], h = b[3], cx = x + w / 2, cy = y + h / 2, vertical = w < h;
      var cw = Math.min(w * 0.3, 70), ch = Math.min(h * 0.17, 70);
      if (!vertical) { cw = Math.min(w * 0.16, 54); ch = Math.min(h * 0.55, 60); }
      var c1, c2;
      if (vertical) { c1 = [cx, cy - h * 0.15]; c2 = [cx, cy + h * 0.15]; }
      else { c1 = [cx - w * 0.17, cy]; c2 = [cx + w * 0.17, cy]; }
      var Ntot = 6, Nsh = Math.round(Ntot * st.k);
      // 두 코일을 잇는 축 방향 단위 벡터(e)와 그 수직(f)으로 타원을 그린다
      var ex = vertical ? 0 : 1, ey = vertical ? 1 : 0, half = vertical ? ch * 0.375 : cw * 0.375, side = vertical ? cw / 2 : ch / 2;
      var gap = Math.hypot(c2[0] - c1[0], c2[1] - c1[1]) / 2;
      function ell(cxp, cyp, along, across, col, lw) {
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
        ctx.ellipse(cxp, cyp, ex ? along : across, ex ? across : along, 0, 0, 2 * Math.PI); ctx.stroke();
      }
      // 새는 선속: 자기 코일만 감싸고 돌아온다
      for (var i = 0; i < Ntot - Nsh; i++) {
        var across = side * (0.35 + 0.28 * i), along = half + 8 + 3 * i;
        ell(c1[0], c1[1], along, across, T.figBlue, 1.2);
        ell(c2[0], c2[1], along, across, T.figRed, 1.2);
      }
      // 공유 선속: 두 코일을 함께 지난다
      for (i = 0; i < Nsh; i++) {
        ell(cx, cy, gap + half + 10 + 4 * i, side * (0.3 + 0.3 * i), T.figViolet, 2.2);
      }
      // 코일
      [[c1, T.figBlue, '1차'], [c2, T.figRed, '2차']].forEach(function (o) {
        var c = o[0], col = o[1];
        ctx.fillStyle = T.figPanel; ctx.strokeStyle = col; ctx.lineWidth = 2;
        var bw = vertical ? cw : cw * 0.75, bh = vertical ? ch * 0.75 : ch;
        ctx.fillRect(c[0] - bw / 2, c[1] - bh / 2, bw, bh); ctx.strokeRect(c[0] - bw / 2, c[1] - bh / 2, bw, bh);
        ctx.lineWidth = 1.6;
        for (var j = 0; j < 5; j++) {
          ctx.beginPath();
          if (vertical) { var yy = c[1] - bh / 2 + (j + 0.5) * bh / 5; ctx.moveTo(c[0] - bw / 2 - 4, yy - 2); ctx.lineTo(c[0] + bw / 2 + 4, yy + 2); }
          else { var xx = c[0] - bw / 2 + (j + 0.5) * bw / 5; ctx.moveTo(xx - 2, c[1] - bh / 2 - 4); ctx.lineTo(xx + 2, c[1] + bh / 2 + 4); }
          ctx.stroke();
        }
        ctx.fillStyle = col; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(o[2], c[0], c[1]);
      });
      ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      var ty = vertical ? y + 16 : y + h - 30;
      ctx.fillStyle = T.figViolet; ctx.fillText('공유 선속 ' + Nsh + '개', x + 8, ty);
      ctx.fillStyle = T.figMuted; ctx.fillText('새는 선속 각 ' + (Ntot - Nsh) + '개', x + 8, ty + 16);
    }
    function axes(T, b, xr, yr, xt, yt, xl, yl, fx) {
      var x0 = b[0], y0 = b[1], w = b[2], h = b[3];
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.setLineDash([2, 4]);
      yt.forEach(function (v) { var Y = y0 + h - (v - yr[0]) / (yr[1] - yr[0]) * h; ctx.beginPath(); ctx.moveTo(x0, Y); ctx.lineTo(x0 + w, Y); ctx.stroke(); });
      ctx.setLineDash([]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + h); ctx.lineTo(x0 + w, y0 + h); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      yt.forEach(function (v) { var Y = y0 + h - (v - yr[0]) / (yr[1] - yr[0]) * h; ctx.fillText(fx ? fx(v) : String(v), x0 - 5, Y + 4); });
      ctx.textAlign = 'center';
      xt.forEach(function (v) { var X = x0 + (v - xr[0]) / (xr[1] - xr[0]) * w; ctx.fillText(String(v).replace('-', '−'), X, y0 + h + 14); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText(xl, x0 + w, y0 + h + 28);
      function lab() {
        ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        var tw = ctx.measureText(yl).width;
        ctx.fillStyle = T.figPaper; ctx.globalAlpha = 0.85; ctx.fillRect(x0 + 3, y0 + 1, tw + 6, 15); ctx.globalAlpha = 1;
        ctx.fillStyle = T.figInk; ctx.fillText(yl, x0 + 6, y0 + 12);
      }
      return { lab: lab, X: function (v) { return x0 + (v - xr[0]) / (xr[1] - xr[0]) * w; }, Y: function (v) { return y0 + h - (v - yr[0]) / (yr[1] - yr[0]) * h; } };
    }
    function niceTicks(max) {
      var step = max > 300 ? 100 : max > 150 ? 50 : max > 60 ? 20 : max > 25 ? 10 : max > 10 ? 5 : 2, a = [];
      for (var v = 0; v <= max + 1e-9; v += step) a.push(v);
      return a;
    }
    function draw() {
      if (!D) return;
      var T = api.tokens(), Lx = layout();
      ctx.clearRect(0, 0, cv.w, cv.h); ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, cv.w, cv.h);
      drawCoils(T, Lx.coil);
      // 시간 그래프: 위쪽 전류 띠(−1.2~1.2), 아래쪽 에너지(0~1)
      var tb = Lx.time, Tw = D.Tw / (2 * Math.PI), half = tb[3] * 0.42;
      var bI = [tb[0], tb[1], tb[2], half], bE = [tb[0], tb[1] + half + 8, tb[2], tb[3] - half - 8];
      var xt = niceTicks(Tw);
      var aI = axes(T, bI, [0, Tw], [-1.1, 1.1], [], [-1, 0, 1], '', '전류 I₁, I₂', function (v) { return String(v).replace('-', '−'); });
      var aE = axes(T, bE, [0, Tw], [-0.1, 1.05], xt, [0, 0.5, 1], 't / T₀', '에너지 / 처음 에너지');
      var nShow = Math.floor(D.N * st.cursor), W = Math.max(1, Math.round(tb[2]));
      function band(arr, col) {
        ctx.fillStyle = col; ctx.globalAlpha = 0.75;
        var per = D.N / W;
        for (var px = 0; px < W; px++) {
          var i0 = Math.floor(px * per), i1 = Math.min(nShow, Math.floor((px + 1) * per));
          if (i0 > nShow) break;
          var lo = 1e9, hi = -1e9;
          for (var i = i0; i <= i1; i++) { if (arr[i] < lo) lo = arr[i]; if (arr[i] > hi) hi = arr[i]; }
          var Y1 = aI.Y(Math.max(-1.1, Math.min(1.1, hi))), Y2 = aI.Y(Math.max(-1.1, Math.min(1.1, lo)));
          ctx.fillRect(tb[0] + px, Y1, 1, Math.max(1, Y2 - Y1));
        }
        ctx.globalAlpha = 1;
      }
      // 전류는 √(L/C₁)·처음 전하 = 1 로 나눈 값
      band(D.I1, T.figBlue); band(D.I2, T.figRed);
      function line(arr, col, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = dash ? 1.4 : 2; ctx.setLineDash(dash || []); ctx.beginPath();
        var per = D.N / W, started = false;
        for (var px = 0; px < W; px++) {
          var i = Math.floor(px * per); if (i > nShow) break;
          var X = tb[0] + px, Yv = aE.Y(Math.max(-0.1, Math.min(1.05, arr[i])));
          if (!started) { ctx.moveTo(X, Yv); started = true; } else ctx.lineTo(X, Yv);
        }
        ctx.stroke(); ctx.setLineDash([]);
      }
      line(D.Et, T.figMuted, [4, 4]); line(D.E1, T.figBlue); line(D.E2, T.figRed);
      aI.lab(); aE.lab();
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillStyle = T.figBlue; ctx.fillText('1차', tb[0] + tb[2] - 40, tb[1] + 12);
      ctx.fillStyle = T.figRed; ctx.fillText('2차', tb[0] + tb[2], tb[1] + 12);
      // 진동수 그래프
      var fb = Lx.freq;
      var aF = axes(T, fb, [0.6, 1.6], [0, 1.08], [0.6, 0.8, 1.0, 1.2, 1.4, 1.6], [0, 0.5, 1], 'ω / ω₀', '2차 부하 전력 (최댓값 = 1)');
      if (st.k > 0) {
        [1 / Math.sqrt(1 + st.k), 1 / Math.sqrt(1 - st.k)].forEach(function (v) {
          ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(aF.X(v), fb[1]); ctx.lineTo(aF.X(v), fb[1] + fb[3]); ctx.stroke(); ctx.setLineDash([]);
        });
      }
      if (F.mx > 0) {
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2.4; ctx.beginPath();
        F.w.forEach(function (om, i) { var X = aF.X(om), Yv = aF.Y(F.P[i] / F.mx); if (i) ctx.lineTo(X, Yv); else ctx.moveTo(X, Yv); });
        ctx.stroke();
      } else {
        ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('부하 저항이 0 이면 부하 전력도 0', fb[0] + fb[2] / 2, fb[1] + fb[3] / 2);
      }
      aF.lab();
      ctx.textAlign = 'left';
    }

    var loop = api.loop(function (dt) {
      st.cursor += dt / 8;
      if (st.cursor >= 1) { st.cursor = 1; stop(); }
      draw();
    });
    loop.pause();
    function play() { if (st.cursor >= 1) st.cursor = 0; loop.play(); playBtn.textContent = '멈춤'; }
    function stop() { loop.pause(); playBtn.textContent = '재생'; }
    api.onResize(draw);
    recompute();
  },
});
