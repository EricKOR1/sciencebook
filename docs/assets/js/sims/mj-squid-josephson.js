/* 고체물리학 8 초전도와 응집 물질의 새 주제: SQUID 와 조지프슨 간섭 — 접합 하나의 프라운호퍼 무늬(위상자 합),
   직류 SQUID 의 I_max(Φ)·V(Φ)(비대칭, 자체 유도 β_L), 기울어진 빨래판 위의 위상 진자(RCSJ, β_c)와 전류–전압 곡선 */
(function () {
  var TAU = 2 * Math.PI;
  // ── 물리(화면과 분리: node 로 검산한다) ──
  var PHYS = {
    // 접합 하나: 위상 φ(x) = φ0 + 2πΦx/(wΦ0). I_max/I_c = |sin(πf)/(πf)|, f = Φ/Φ0
    sinc: function (f) { if (Math.abs(f) < 1e-9) return 1; var a = Math.PI * f; return Math.abs(Math.sin(a) / a); },
    // 직류 SQUID: 접합 임계 전류 I_c(1 ± α), 자체 유도 β_L = 2LI_c/Φ0.
    // (φ1, φ2) 격자에서 Φ_e = [φ1 − φ2 + (πβ_L/2)(i1 − i2)]/2π (i_k = I_k/I_c), I = i1 + i2 를 구하고
    // 같은 Φ_e(한 주기 mod 1)의 칸마다 최댓값을 모은다. β_L = 0, α = 0 이면 2|cos(πΦ/Φ0)|.
    squidTable: function (alpha, betaL, nb) {
      nb = nb || 200; var tab = new Float64Array(nb), seen = new Uint8Array(nb), N = 240;
      for (var a = 0; a < N; a++) {
        var p1 = TAU * a / N, s1 = Math.sin(p1);
        for (var b = 0; b < N; b++) {
          var p2 = TAU * b / N, s2 = Math.sin(p2);
          var i1 = (1 + alpha) * s1, i2 = (1 - alpha) * s2;
          var fe = (p1 - p2 + 0.5 * Math.PI * betaL * (i1 - i2)) / TAU;
          fe -= Math.floor(fe);
          var k = Math.floor(fe * nb) % nb, I = i1 + i2;
          if (!seen[k] || I > tab[k]) { tab[k] = I; seen[k] = 1; }
        }
      }
      for (var q = 0; q < nb; q++) if (!seen[q]) { var l = q, r = q; while (!seen[l]) l = (l + nb - 1) % nb; while (!seen[r]) r = (r + 1) % nb; tab[q] = 0.5 * (tab[l] + tab[r]); }
      return tab;
    },
    squidImax: function (tab, f) { var nb = tab.length, x = (f - Math.floor(f)) * nb, k = Math.floor(x), t = x - k; return tab[k % nb] * (1 - t) + tab[(k + 1) % nb] * t; },
    exactSym: function (alpha, f) { return Math.sqrt((1 + alpha) * (1 + alpha) + (1 - alpha) * (1 - alpha) + 2 * (1 - alpha * alpha) * Math.cos(TAU * f)); },
    // 과감쇠 근사의 SQUID 전압: 두 저항 R 이 나란히(R/2), V/(I_cR) = ½√(i² − i_max²)
    squidV: function (i, imax) { return i > imax ? 0.5 * Math.sqrt(i * i - imax * imax) : 0; },
    // RCSJ(시간 τ = 2eI_cR t/ħ): β_c φ'' + φ' + sin φ = i. y = [φ, φ'].
    rcsjStep: function (y, i, bc, h) {
      function f(p, v) { return bc > 1e-6 ? (i - v - Math.sin(p)) / bc : 0; }
      if (bc < 0.02) { // 사실상 과감쇠: φ' = i − sin φ (RK4)
        var g = function (p) { return i - Math.sin(p); };
        var k1 = g(y[0]), k2 = g(y[0] + 0.5 * h * k1), k3 = g(y[0] + 0.5 * h * k2), k4 = g(y[0] + h * k3);
        var dp = h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; y[0] += dp; y[1] = dp / h; return;
      }
      var p = y[0], v = y[1];
      var a1 = v, b1 = f(p, v);
      var a2 = v + 0.5 * h * b1, b2 = f(p + 0.5 * h * a1, v + 0.5 * h * b1);
      var a3 = v + 0.5 * h * b2, b3 = f(p + 0.5 * h * a2, v + 0.5 * h * b2);
      var a4 = v + h * b3, b4 = f(p + h * a3, v + h * b3);
      y[0] = p + h * (a1 + 2 * a2 + 2 * a3 + a4) / 6; y[1] = v + h * (b1 + 2 * b2 + 2 * b3 + b4) / 6;
    },
    // 시간 평균 전압 ⟨v⟩ = ⟨φ'⟩ (처음 상태 y 에서 이어서, 과도 구간 ttr 버리고 tav 동안 평균)
    vavg: function (y, i, bc, ttr, tav, h) {
      h = h || 0.01; var n1 = Math.round(ttr / h), n2 = Math.round(tav / h);
      for (var k = 0; k < n1; k++) PHYS.rcsjStep(y, i, bc, h);
      var p0 = y[0];
      for (k = 0; k < n2; k++) PHYS.rcsjStep(y, i, bc, h);
      return (y[0] - p0) / (n2 * h);
    },
    KJ: 483.5978484, // GHz/mV
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = PHYS; return; }

  Sims.register('mj-squid-josephson', {
    title: 'SQUID 와 조지프슨 간섭 — 위상자 합, 선속 무늬, 기울어진 빨래판',
    caption: '모드를 골라 본다. ① 접합 하나: 접합 면에 나란한 장이 접합을 지나는 선속 Φ 만큼 위상차를 접합을 따라 고르게 돌린다. 화살표(위상자 e^{iφ(x)})를 머리–꼬리로 이은 합의 길이가 최대 초전류이고, ' +
      'Φ 가 Φ₀ 의 정수배이면 화살표가 원을 꼭 맞게 돌아 합이 0 이 된다(I_max/I_c = |sin(πΦ/Φ₀)/(πΦ/Φ₀)|, 단일 슬릿 무늬). ' +
      '② 직류 SQUID: 두 접합의 위상차가 고리 선속만큼 어긋나 I_max = 2I_c|cos(πΦ/Φ₀)| 로 주기 Φ₀ 의 간섭 무늬가 생긴다. 접합 비대칭 α 는 골을 2αI_c 로 메우고, 자체 유도 β_L = 2LI_c/Φ₀ 은 도는 전류가 선속을 가려 골을 얕게 한다(위상 격자에서 최댓값을 찾는 정적 계산). ' +
      '바이어스 전류를 고정하면 전압이 선속에 따라 진동한다(과감쇠 근사 V = (R/2)√(I² − I_max²)). ' +
      '③ 위상 진자: 접합을 저항 R·전기 용량 C 와 나란히 둔 모형(RCSJ) β_c φ̈ + φ̇ + sin φ = I/I_c (시간 단위 ħ/2eI_cR, β_c = 2eI_cR²C/ħ)을 RK4 로 적분한다. 전류를 올렸다 내리면 ⟨V⟩ 가 찍히며, β_c 가 크면 되돌아오는 전류가 I_c 보다 작아 이력이 생긴다. ' +
      '교류 조지프슨 진동수 f = (2e/h)⟨V⟩ 는 I_cR = 1 mV 로 둔 값이다. 온도에 의한 요동은 넣지 않았다.',
    init: function (api) {
      var st = { mode: 1, f1: 0.35, f2: 0.3, alpha: 0, betaL: 0, ib: 2.2, i: 0.5, bc: 0.1, y: [Math.asin(0.5), 0], vEMA: 0,
        trace: [], sweep: null, tab: null };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.5; }, label: '조지프슨 접합과 SQUID 의 개략도와 그래프' });
      var ctx = cv.ctx;
      var r1 = api.readout('모드'), r2 = api.readout('읽기 1'), r3 = api.readout('읽기 2');
      var gm = api.group();
      var bM = [];
      ['① 접합 하나', '② 직류 SQUID', '③ 위상 진자'].forEach(function (s, k) {
        bM.push(api.button(s, function () { setMode(k); }, { parent: gm, toggle: true, pressed: k === st.mode }));
      });
      var gA = api.group(), gB = api.group(), gC = api.group();
      api.slider({ parent: gA, id: 'mj-squid-josephson-f1', label: '접합을 지나는 선속 Φ/Φ₀', min: -3, max: 3, step: 0.01, value: st.f1, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.f1 = v; draw(); } });
      api.slider({ parent: gB, id: 'mj-squid-josephson-f2', label: '고리 선속 Φ/Φ₀', min: -3, max: 3, step: 0.01, value: st.f2, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.f2 = v; draw(); } });
      api.slider({ parent: gB, id: 'mj-squid-josephson-al', label: '접합 비대칭 α (I_c(1 ± α))', min: 0, max: 0.5, step: 0.01, value: 0, format: function (v) { return Math.round(v * 100) + ' %'; }, onInput: function (v) { st.alpha = v; st.tab = null; draw(); } });
      api.slider({ parent: gB, id: 'mj-squid-josephson-bl', label: '자체 유도 β_L = 2LI_c/Φ₀', min: 0, max: 2, step: 0.05, value: 0, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.betaL = v; st.tab = null; draw(); } });
      api.slider({ parent: gB, id: 'mj-squid-josephson-ib', label: '바이어스 전류 I/I_c', min: 0, max: 3, step: 0.05, value: st.ib, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.ib = v; draw(); } });
      var sI = api.slider({ parent: gC, id: 'mj-squid-josephson-i', label: '바이어스 전류 I/I_c', min: 0, max: 2, step: 0.01, value: st.i, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.i = v; } });
      api.slider({ parent: gC, id: 'mj-squid-josephson-bc', label: '감쇠 매개변수 β_c (로그)', min: -1, max: 1, step: 0.01, value: -1, format: function (v) { return Math.pow(10, v).toFixed(2); }, onInput: function (v) { st.bc = Math.pow(10, v); st.trace = []; } });
      var gC2 = api.group(gC);
      var bSw = api.button('전류 0 → 2 → 0 훑기', function () { startSweep(); }, { parent: gC2, primary: true });
      api.button('곡선 지우기', function () { st.trace = []; draw(); }, { parent: gC2 });

      function setMode(k) {
        st.mode = k; bM.forEach(function (b, j) { b.setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
        gA.style.display = k === 0 ? '' : 'none'; gB.style.display = k === 1 ? '' : 'none'; gC.style.display = k === 2 ? '' : 'none';
        if (k === 2 && !api.reduced) L.play(); else L.pause();
        draw();
      }
      function startSweep() {
        var seq = [], k;
        for (k = 0; k <= 40; k++) seq.push(k * 0.05);
        for (k = 39; k >= 0; k--) seq.push(k * 0.05);
        st.trace = []; st.sweep = { seq: seq, k: 0, t: 0, acc: 0, n: 0, p0: null };
        st.i = seq[0]; sI.input.value = st.i; sI.set(st.i);
        if (api.reduced) { // 움직임 줄이기: 한꺼번에 계산
          var y = [0, 0];
          seq.forEach(function (i) { var v = PHYS.vavg(y, i, st.bc, 15, 25, 0.01); st.trace.push([v, i]); });
          st.sweep = null; draw();
        } else L.play();
      }

      var TPS = 60; // 화면 1 초당 τ
      var L = api.loop(function (dt) {
        if (!(dt > 0) || st.mode !== 2) return;
        var T = Math.min(dt, 0.05) * TPS, h = 0.01, n = Math.ceil(T / h);
        for (var k = 0; k < n; k++) {
          var p0 = st.y[0];
          PHYS.rcsjStep(st.y, st.i, st.bc, h);
          var v = (st.y[0] - p0) / h;
          st.vEMA += (v - st.vEMA) * h / 20;
          if (st.sweep) {
            var S = st.sweep; S.t += h;
            if (S.t > 15) { if (S.p0 === null) S.p0 = st.y[0]; }
            if (S.t >= 40) {
              var vv = (st.y[0] - S.p0) / 25; st.trace.push([vv, st.i]); st.vEMA = vv;
              S.k++; S.t = 0; S.p0 = null;
              if (S.k >= S.seq.length) { st.sweep = null; } else { st.i = S.seq[S.k]; sI.input.value = st.i; sI.input.dispatchEvent(new Event('input')); }
            }
          }
        }
        st.y[0] = st.y[0] % (TAU * 1000);
        draw();
      });

      function arrow(x1, y1, x2, y2, col, lw, hd) {
        var dx = x2 - x1, dy = y2 - y1, Ln = Math.hypot(dx, dy); if (Ln < 1) return;
        var ux = dx / Ln, uy = dy / Ln; hd = Math.min(hd || 8, Ln * 0.6);
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw || 2;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * hd * 0.8, y2 - uy * hd * 0.8); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * hd - uy * hd * 0.45, y2 - uy * hd + ux * hd * 0.45); ctx.lineTo(x2 - ux * hd + uy * hd * 0.45, y2 - uy * hd - ux * hd * 0.45); ctx.closePath(); ctx.fill();
      }
      function txt(s, x, y, col, al, sz, bold) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (bold ? 'bold ' : '') + (sz || 12) + 'px ' + api.tokens().fontBody; ctx.fillText(s, x, y); }
      function axes(T, R, xr, yr, xl, yl, xt, yt) {
        var X = function (x) { return R.x + (x - xr[0]) / (xr[1] - xr[0]) * R.w; }, Y = function (y) { return R.y + R.h - (y - yr[0]) / (yr[1] - yr[0]) * R.h; };
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([2, 4]);
        (xt || []).forEach(function (t) { ctx.beginPath(); ctx.moveTo(X(t), R.y); ctx.lineTo(X(t), R.y + R.h); ctx.stroke(); });
        (yt || []).forEach(function (t) { ctx.beginPath(); ctx.moveTo(R.x, Y(t)); ctx.lineTo(R.x + R.w, Y(t)); ctx.stroke(); });
        ctx.setLineDash([]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(R.x, R.y, R.w, R.h);
        (xt || []).forEach(function (t) { txt(fmt(t), X(t), R.y + R.h + 14, T.figInk, 'center', 11); });
        (yt || []).forEach(function (t) { txt(fmt(t), R.x - 4, Y(t) + 4, T.figInk, 'right', 11); });
        txt(xl, R.x + R.w, R.y + R.h + 28, T.figInk, 'right', 12); txt(yl, R.x + 2, R.y - 6, T.figInk, 'left', 12);
        return { X: X, Y: Y };
      }
      function fmt(t) { return (t < 0 ? '−' : '') + (Math.abs(t - Math.round(t)) < 1e-9 ? Math.abs(Math.round(t)) : Math.abs(t).toFixed(1)); }
      function curve(A, xs, f, col, lw, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = lw || 2; ctx.setLineDash(dash || []); ctx.beginPath();
        xs.forEach(function (x, k) { var y = f(x); if (k) ctx.lineTo(A.X(x), A.Y(y)); else ctx.moveTo(A.X(x), A.Y(y)); }); ctx.stroke(); ctx.setLineDash([]);
      }
      function range(a, b, n) { var r = []; for (var k = 0; k <= n; k++) r.push(a + (b - a) * k / n); return r; }
      function dot(x, y, col, r) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r || 5, 0, TAU); ctx.fill(); }

      function layout(w, h) {
        var narrow = w < 560;
        if (narrow) return { L: { x: 10, y: 10, w: w - 20, h: h * 0.42 }, G: { x: 44, y: h * 0.42 + 40, w: w - 60, h: h * 0.58 - 84 } };
        return { L: { x: 10, y: 10, w: w * 0.44, h: h - 20 }, G: { x: w * 0.44 + 60, y: 26, w: w * 0.56 - 80, h: h - 70 } };
      }

      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h; ctx.clearRect(0, 0, w, h);
        var Ly = layout(w, h);
        if (st.mode === 0) drawA(T, Ly); else if (st.mode === 1) drawB(T, Ly); else drawC(T, Ly);
      }

      // ① 접합 하나
      function drawA(T, Ly) {
        var f = st.f1, N = 24, R = Ly.L;
        // 최대 전류가 되는 φ0: 위상자 합 S = Σ e^{iφ(x)} 의 허수부(= Σ sin φ)가 최대가 되게 → arg S = π/2
        var sx = 0, sy = 0, k;
        for (k = 0; k < N; k++) { var u = (k + 0.5) / N; sx += Math.cos(TAU * f * u); sy += Math.sin(TAU * f * u); }
        var phi0 = Math.PI / 2 - Math.atan2(sy, sx);
        // 접합 띠
        var jx = R.x + 10, jw = R.w - 20, jy = R.y + 26;
        ctx.fillStyle = T.figPanel; ctx.fillRect(jx, jy - 18, jw, 14); ctx.fillRect(jx, jy + 22, jw, 14);
        ctx.fillStyle = T.figSoftAmber; ctx.fillRect(jx, jy - 4, jw, 26);
        txt('초전도체 1', jx + 4, jy - 7, T.figMuted, 'left', 11); txt('초전도체 2', jx + 4, jy + 33, T.figMuted, 'left', 11);
        txt('장 B(접합 면에 나란히, 종이에 수직)', jx + jw, jy - 22 + 0, T.figBlue, 'right', 11);
        var a = Math.min(jw / N * 0.42, 11);
        for (k = 0; k < N; k++) {
          var u2 = (k + 0.5) / N, ph = phi0 + TAU * f * u2, cx = jx + jw * u2, cy = jy + 9;
          arrow(cx - a * Math.cos(ph), cy + a * Math.sin(ph), cx + a * Math.cos(ph), cy - a * Math.sin(ph), Math.sin(ph) >= 0 ? T.figRed : T.figBlue, 1.6, 5);
        }
        txt('x = 0', jx, jy + 50, T.figInk, 'left', 11); txt('x = w', jx + jw, jy + 50, T.figInk, 'right', 11);
        txt('위상차 φ(x) (빨강: 전류 +, 파랑: 전류 −)', jx + jw / 2, jy + 50, T.figInk, 'center', 11);
        // 머리–꼬리 합
        var top = jy + 64, bh = R.y + R.h - top - 6, L0 = Math.min(bh, R.w) * 0.9;
        var step = L0 / N * 0.98, px = R.x + R.w / 2, py = top + bh / 2;
        // 경로의 중심을 맞추기 위해 먼저 끝점 계산
        var ex = 0, ey = 0;
        for (k = 0; k < N; k++) { var p2 = phi0 + TAU * f * (k + 0.5) / N; ex += step * Math.cos(p2); ey -= step * Math.sin(p2); }
        var cx0 = px - ex / 2, cy0 = py - ey / 2, x = cx0, y = cy0;
        // 범위 안으로
        for (k = 0; k < N; k++) { var p3 = phi0 + TAU * f * (k + 0.5) / N; var nx = x + step * Math.cos(p3), ny = y - step * Math.sin(p3); arrow(x, y, nx, ny, Math.sin(p3) >= 0 ? T.figRed : T.figBlue, 1.4, 4); x = nx; y = ny; }
        var Imax = PHYS.sinc(f);
        if (Imax > 0.02) arrow(cx0, cy0, x, y, T.figViolet, 3, 10);
        txt('위상자 합(보라) = 최대 초전류', R.x + R.w / 2, R.y + R.h - 2, T.figViolet, 'center', 11);
        var A = axes(T, Ly.G, [-3, 3], [0, 1.1], 'Φ/Φ₀', 'I_max/I_c', [-3, -2, -1, 0, 1, 2, 3], [0, 0.5, 1]);
        curve(A, range(-3, 3, 600), PHYS.sinc, T.figRed, 2.2);
        dot(A.X(f), A.Y(Imax), T.figViolet, 6);
        r1.set('① 접합 하나(프라운호퍼 무늬)'); r2.set('Φ/Φ₀ = ' + num(f, 2)); r3.set('I_max/I_c = ' + Imax.toFixed(3));
      }
      // ② SQUID
      function drawB(T, Ly) {
        if (!st.tab) st.tab = PHYS.squidTable(st.alpha, st.betaL, 240);
        var R = Ly.L, f = st.f2, tab = st.tab;
        var im = PHYS.squidImax(tab, f);
        // 고리 그림
        var s = Math.min(R.w * 0.62, R.h * 0.62), cx = R.x + R.w / 2, cy = R.y + R.h * 0.48, th = 10;
        ctx.fillStyle = T.figSoftTeal; ctx.fillRect(cx - s / 2, cy - s / 2, s, s);
        ctx.fillStyle = T.figPaper; ctx.fillRect(cx - s / 2 + th, cy - s / 2 + th, s - 2 * th, s - 2 * th);
        ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.2; ctx.strokeRect(cx - s / 2, cy - s / 2, s, s); ctx.strokeRect(cx - s / 2 + th, cy - s / 2 + th, s - 2 * th, s - 2 * th);
        ctx.fillStyle = T.figSoftTeal; ctx.fillRect(cx - 5, cy + s / 2, 10, 28); ctx.fillRect(cx - 5, cy - s / 2 - 28, 10, 28);
        [cx - s / 2 + th / 2, cx + s / 2 - th / 2].forEach(function (xj, j) {
          ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(xj - 8, cy - 8); ctx.lineTo(xj + 8, cy + 8); ctx.moveTo(xj - 8, cy + 8); ctx.lineTo(xj + 8, cy - 8); ctx.stroke();
          txt(j ? 'I_c(1 − α)' : 'I_c(1 + α)', j ? xj + 12 : xj - 12, cy + 4, T.figRed, j ? 'left' : 'right', 11);
        });
        arrow(cx + 16, cy + s / 2 + 26, cx + 16, cy + s / 2 + 4, T.figInk, 1.6); arrow(cx + 16, cy - s / 2 - 4, cx + 16, cy - s / 2 - 26, T.figInk, 1.6);
        txt('I', cx + 22, cy + s / 2 + 20, T.figInk, 'left', 12);
        // 선속: ⊙ 개수는 |Φ| 에 비례(최대 6)
        var nd = Math.min(6, Math.round(Math.abs(f) * 2));
        for (var k = 0; k < nd; k++) {
          var ang = TAU * k / Math.max(nd, 1), rx = cx + (nd > 1 ? s * 0.18 * Math.cos(ang) : 0), ry = cy + (nd > 1 ? s * 0.18 * Math.sin(ang) : 0);
          ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(rx, ry, 6, 0, TAU); ctx.stroke();
          if (f >= 0) dot(rx, ry, T.figBlue, 2); else { ctx.beginPath(); ctx.moveTo(rx - 4, ry - 4); ctx.lineTo(rx + 4, ry + 4); ctx.moveTo(rx - 4, ry + 4); ctx.lineTo(rx + 4, ry - 4); ctx.stroke(); }
        }
        txt('Φ = ' + num(f, 2) + ' Φ₀', cx, cy + s / 2 - th - 6, T.figBlue, 'center', 12);
        // 그래프 두 개(위: I_max, 아래: V)
        var G = Ly.G, g1 = { x: G.x, y: G.y, w: G.w, h: G.h * 0.52 }, g2 = { x: G.x, y: G.y + G.h * 0.52 + 34, w: G.w, h: G.h * 0.48 - 34 };
        var A = axes(T, g1, [-3, 3], [0, 2.2], '', 'I_max/I_c', [-3, -2, -1, 0, 1, 2, 3], [0, 1, 2]);
        curve(A, range(-3, 3, 600), function (x) { return 2 * Math.abs(Math.cos(Math.PI * x)); }, T.figMuted, 1.2, [5, 4]);
        curve(A, range(-3, 3, 600), function (x) { return PHYS.squidImax(tab, x); }, T.figRed, 2.2);
        if (st.ib <= 2.2) { ctx.strokeStyle = T.figAmber; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(A.X(-3), A.Y(st.ib)); ctx.lineTo(A.X(3), A.Y(st.ib)); ctx.stroke(); ctx.setLineDash([]); }
        if (st.ib <= 2.2) txt('바이어스', A.X(3) - 2, A.Y(st.ib) - 4, T.figAmber, 'right', 11);
        dot(A.X(f), A.Y(im), T.figViolet, 5);
        var vf = function (x) { return PHYS.squidV(st.ib, PHYS.squidImax(tab, x)); };
        var vmax = Math.max(0.6, 0.5 * st.ib * 1.05);
        var B = axes(T, g2, [-3, 3], [0, vmax], 'Φ/Φ₀', 'V/(I_cR)', [-3, -2, -1, 0, 1, 2, 3], [0, Math.round(vmax * 10) / 20]);
        curve(B, range(-3, 3, 600), vf, T.figAmber, 2.2);
        dot(B.X(f), B.Y(vf(f)), T.figViolet, 5);
        var mn = 1e9, mx = 0; for (var q = 0; q < tab.length; q++) { mn = Math.min(mn, tab[q]); mx = Math.max(mx, tab[q]); }
        r1.set('② 직류 SQUID'); r2.set('I_max/I_c = ' + im.toFixed(3) + '  (변조 깊이 ' + (st.betaL === 0 ? (1 - st.alpha) * 100 : (mx - mn) / mx * 100).toFixed(0) + ' %)'); r3.set('V/(I_cR) = ' + vf(f).toFixed(3));
      }
      // ③ 위상 진자
      function drawC(T, Ly) {
        var R = Ly.L, i = st.i, phi = st.y[0];
        // 빨래판: 공을 가운데에 두고 ±2.2π 범위
        var span = 2.2 * Math.PI, xs = range(phi - span, phi + span, 240);
        var U = function (p) { return -Math.cos(p) - i * p; };
        var u0 = U(phi), us = xs.map(U), lo = Math.min.apply(null, us), hi = Math.max.apply(null, us);
        var X = function (p) { return R.x + 10 + (p - phi + span) / (2 * span) * (R.w - 20); };
        var sc = (R.h - 70) / Math.max(hi - lo, 2.5), Y = function (u) { return R.y + 40 + (hi - u) * sc; };
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.beginPath(); xs.forEach(function (p, k) { if (k) ctx.lineTo(X(p), Y(U(p))); else ctx.moveTo(X(p), Y(U(p))); }); ctx.stroke();
        dot(X(phi), Y(u0) - 9, T.figRed, 9);
        txt('U(φ)/E_J = −cos φ − (I/I_c)φ', R.x + R.w / 2, R.y + 18, T.figInk, 'center', 12);
        txt('공 = 위상차 φ, 구르는 빠르기 φ̇ ∝ 전압', R.x + R.w / 2, R.y + R.h - 6, T.figMuted, 'center', 11);
        var A = axes(T, Ly.G, [0, 2.2], [0, 2.1], '⟨V⟩/(I_cR)', 'I/I_c', [0, 0.5, 1, 1.5, 2], [0, 0.5, 1, 1.5, 2]);
        curve(A, range(0, 2.05, 200), function (v) { return Math.sqrt(1 + v * v); }, T.figMuted, 1.2, [5, 4]);
        ctx.strokeStyle = T.figMuted; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(A.X(0), A.Y(0)); ctx.lineTo(A.X(0), A.Y(1)); ctx.stroke(); ctx.setLineDash([]);
        txt('점선: 과감쇠(β_c → 0) 곡선', A.X(2.2) - 4, A.Y(0.12), T.figMuted, 'right', 11);
        var up = true;
        st.trace.forEach(function (p, k) { if (k > 0 && p[1] < st.trace[k - 1][1]) up = false; dot(A.X(Math.max(p[0], 0)), A.Y(p[1]), up ? T.figRed : T.figBlue, 3.2); });
        dot(A.X(Math.max(st.vEMA, 0)), A.Y(i), T.figViolet, 6);
        if (st.trace.length) { txt('빨강: 올릴 때  파랑: 내릴 때', A.X(0) + 6, A.Y(2.1) + 14, T.figInk, 'left', 11); }
        var v = Math.max(st.vEMA, 0);
        r1.set('③ 위상 진자(β_c = ' + st.bc.toFixed(2) + ')'); r2.set('⟨V⟩/(I_cR) = ' + v.toFixed(3));
        r3.set('f = (2e/h)⟨V⟩ = ' + (v * PHYS.KJ).toFixed(1) + ' GHz (I_cR = 1 mV)');
      }
      function num(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
      api.onResize(draw);
      setMode(st.mode);
    },
  });
})();
