/* 고전역학 3 변분 원리와 라그랑주 역학: 작용 탐험기 — 끝점을 고정한 시험 경로의 작용 S 와, 작용의 내리막으로 찾는 실제 경로 */
Sims.register('mj-action-explorer', {
  title: '작용 탐험기 — 경로를 바꾸면 작용 S 가 어떻게 변하나',
  caption: '처음 점 (0, q₁)과 나중 점 (T, q₂)을 고정하고, 주황 조절점을 위아래로 끌어 시험 경로(파랑, 조절점을 잇는 3차 스플라인)를 만들어 보자. 그래프 아래에 그 경로의 작용 S 와 실제 경로(빨강 점선)의 작용 S₀ 이 나온다. 「자동 내리막」은 이산화한 작용을 경사 하강(운동 에너지 항으로 크기를 맞춘 걸음)으로 줄여 가며, 오른쪽 그래프에 S 의 변화를 그린다. 자유 낙하에서는 어떤 경로에서 출발해도 실제 경로로 내려간다. 조화 진동자에서 T 를 반주기(0.50 s)보다 길게 하면 실제 경로는 안장점이 되어, 내리막이 실제 경로를 지나쳐 작용이 끝없이 줄어드는 쪽으로 달아난다. 계산: m = 1 kg, 자유 낙하 U = mgq (g = 9.80 m/s²), 조화 진동자 U = ½mω²q² (ω = 2π rad/s), 시간 구간을 60칸으로 나눈 이산 작용 Σ[½m(Δq/Δt)² − U(중점)]Δt(탐구 활동 A와 같은 식).',
  init: function (api) {
    var N = 60, K = 5, m = 1, g = 9.8, W = 2 * Math.PI;
    var SYS = {
      fall: { name: '자유 낙하', T: [0.5, 3, 0.05, 2], q: [-5, 5, 0.5], q1: 0, q2: 0, view: [-8, 16], unit: 'm', dU: function (q) { return m * g; }, U: function (q) { return m * g * q; }, tick: 4 },
      sho: { name: '조화 진동자', T: [0.1, 1, 0.05, 0.3], q: [-0.15, 0.15, 0.01], q1: 0, q2: 0.1, view: [-0.35, 0.35], unit: 'm', dU: function (q) { return m * W * W * q; }, U: function (q) { return 0.5 * m * W * W * q * q; }, tick: 0.1 },
    };
    var st = { sys: 'fall', T: 2, q1: 0, q2: 0, path: [], hist: [], running: false, diverged: false, steps: 0 };
    var hv = [0, 0, 0, 0, 0];   // 조절점 값
    function sys() { return SYS[st.sys]; }
    function dt() { return st.T / N; }

    // 실제 경로
    function truePath(t) {
      var T = st.T;
      if (st.sys === 'fall') return st.q1 + (st.q2 - st.q1) * t / T + 0.5 * g * t * (T - t);
      var s = Math.sin(W * T);
      if (Math.abs(s) < 0.04) return NaN;
      return (st.q1 * Math.sin(W * (T - t)) + st.q2 * Math.sin(W * t)) / s;
    }
    function action(q) {
      var S = 0, h = dt(), U = sys().U;
      for (var k = 0; k < N; k++) { var v = (q[k + 1] - q[k]) / h; S += (0.5 * m * v * v - U(0.5 * (q[k] + q[k + 1]))) * h; }
      return S;
    }
    function trueArr() { var a = []; for (var k = 0; k <= N; k++) a.push(truePath(k * dt())); return a; }
    // 이산 헤세 행렬의 음의 고윳값 개수(조화 진동자): (4m/Δt) sin²(nπ/2N) < mω²Δt cos²(nπ/2N)
    function negModes() {
      if (st.sys === 'fall') return 0;
      var h = dt(), c = 0;
      for (var n = 1; n < N; n++) { var a = n * Math.PI / (2 * N); if (4 * m / h * Math.pow(Math.sin(a), 2) < m * W * W * h * Math.pow(Math.cos(a), 2)) c++; }
      return c;
    }
    // 자연 3차 스플라인
    function spline(xs, ys) {
      var n = xs.length - 1, hh = [], al = [], l = [1], mu = [0], z = [0], c = new Array(n + 1).fill(0), b = [], d = [], i;
      for (i = 0; i < n; i++) hh.push(xs[i + 1] - xs[i]);
      for (i = 1; i < n; i++) al[i] = 3 / hh[i] * (ys[i + 1] - ys[i]) - 3 / hh[i - 1] * (ys[i] - ys[i - 1]);
      for (i = 1; i < n; i++) { l[i] = 2 * (xs[i + 1] - xs[i - 1]) - hh[i - 1] * mu[i - 1]; mu[i] = hh[i] / l[i]; z[i] = (al[i] - hh[i - 1] * z[i - 1]) / l[i]; }
      for (i = n - 1; i >= 0; i--) { c[i] = (i > 0 ? z[i] : 0) - mu[i] * c[i + 1]; if (i === 0) c[0] = 0; b[i] = (ys[i + 1] - ys[i]) / hh[i] - hh[i] * (c[i + 1] + 2 * c[i]) / 3; d[i] = (c[i + 1] - c[i]) / (3 * hh[i]); }
      return function (x) {
        var j = Math.min(n - 1, Math.max(0, Math.floor((x - xs[0]) / hh[0])));
        var dx = x - xs[j];
        return ys[j] + b[j] * dx + c[j] * dx * dx + d[j] * dx * dx * dx;
      };
    }
    function fromHandles() {
      var xs = [0], ys = [st.q1];
      for (var i = 0; i < K; i++) { xs.push(st.T * (i + 1) / (K + 1)); ys.push(hv[i]); }
      xs.push(st.T); ys.push(st.q2);
      var f = spline(xs, ys);
      st.path = [];
      for (var k = 0; k <= N; k++) st.path.push(f(k * dt()));
      st.path[0] = st.q1; st.path[N] = st.q2;
      resetHist();
    }
    function syncHandles() { for (var i = 0; i < K; i++) hv[i] = st.path[(i + 1) * N / (K + 1)]; }
    function setStraight() { for (var i = 0; i < K; i++) { var t = (i + 1) / (K + 1); hv[i] = st.q1 + (st.q2 - st.q1) * t; } fromHandles(); }
    function setSine() {
      var amp = st.sys === 'fall' ? 2 : 0.05, ta = trueArr();
      if (!isFinite(ta[1])) { setStraight(); return; }
      st.path = ta.map(function (q, k) { return q + amp * Math.sin(Math.PI * k / N); });
      syncHandles(); resetHist();
    }
    function resetHist() { st.hist = [action(st.path)]; st.diverged = false; st.steps = 0; }

    // 경사 하강(운동 에너지 행렬로 미리 조건화): K d = ∇S, q ← q − η d
    function descend(nsteps) {
      var h = dt(), dU = sys().dU, eta = 0.12, q = st.path;
      for (var s = 0; s < nsteps; s++) {
        var gk = [], n = N - 1, k;
        for (k = 1; k < N; k++) gk.push(m * (2 * q[k] - q[k - 1] - q[k + 1]) / h - 0.5 * h * (dU(0.5 * (q[k - 1] + q[k])) + dU(0.5 * (q[k] + q[k + 1]))));
        // 삼중 대각 (m/h)(−1, 2, −1) 풀기
        var a = m / h, cp = [], dp = [];
        cp[0] = -a / (2 * a); dp[0] = gk[0] / (2 * a);
        for (k = 1; k < n; k++) { var den = 2 * a + a * cp[k - 1]; cp[k] = -a / den; dp[k] = (gk[k] + a * dp[k - 1]) / den; }
        var x = new Array(n); x[n - 1] = dp[n - 1];
        for (k = n - 2; k >= 0; k--) x[k] = dp[k] - cp[k] * x[k + 1];
        for (k = 1; k < N; k++) q[k] -= eta * x[k - 1];
        st.steps++;
        st.hist.push(action(q));
        var V = sys().view, span = V[1] - V[0], big = false;
        for (k = 1; k < N; k++) if (q[k] > V[1] + 2 * span || q[k] < V[0] - 2 * span) big = true;
        if (big) { st.diverged = true; break; }
      }
      if (st.hist.length > 400) st.hist = st.hist.slice(st.hist.length - 400);
      syncHandles();
    }

    // ── 화면 ──
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.3 : 0.5; }, label: '시험 경로와 실제 경로의 그래프, 작용의 변화 그래프' });
    var ctx = cv.ctx;
    cv.canvas.style.touchAction = 'none';
    var rS = api.readout('시험 경로의 작용 S '), rS0 = api.readout('실제 경로의 작용 S₀ '), rD = api.readout('S − S₀ '), rK = api.readout('실제 경로는 ');
    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) { var ph = h * 0.6; return { P: { x: 52, y: 14, w: w - 66, h: ph - 50 }, H: { x: 52, y: ph + 24, w: w - 66, h: h - ph - 62 } }; }
      var pw = w * 0.6;
      return { P: { x: 56, y: 16, w: pw - 70, h: h - 62 }, H: { x: pw + 52, y: 16, w: w - pw - 66, h: h - 62 } };
    }
    function fmt(v) { var a = Math.abs(v); if (a === 0) return '0'; if (a >= 100) return v.toFixed(0); if (a >= 10) return v.toFixed(1); if (a >= 1) return v.toFixed(2); if (a >= 0.01) return v.toFixed(3); var ex = v.toExponential(2).split('e'), sup = { '-': '⁻', '+': '', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }; return ex[0] + '×10' + ex[1].split('').map(function (c) { return sup[c]; }).join(''); }
    function niceTicks(a, b, n) {
      var span = b - a, step = Math.pow(10, Math.floor(Math.log10(span / n))), r = span / n / step;
      step *= r > 5 ? 10 : r > 2 ? 5 : r > 1 ? 2 : 1;
      var out = []; for (var v = Math.ceil(a / step) * step; v <= b + 1e-9; v += step) out.push(Math.abs(v) < 1e-12 ? 0 : v);
      return out;
    }
    function axes(T, R, xr, yr, xl, yl, xt, yt) {
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      var X = function (v) { return R.x + (v - xr[0]) / (xr[1] - xr[0]) * R.w; }, Y = function (v) { return R.y + R.h - (v - yr[0]) / (yr[1] - yr[0]) * R.h; };
      ctx.setLineDash([2, 4]);
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), R.y); ctx.lineTo(X(v), R.y + R.h); ctx.stroke(); });
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(R.x, Y(v)); ctx.lineTo(R.x + R.w, Y(v)); ctx.stroke(); });
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figInk; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      xt.forEach(function (v) { ctx.fillText(+v.toFixed(3) + '', X(v), R.y + R.h + 4); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      yt.forEach(function (v) { ctx.fillText(+v.toFixed(3) + '', R.x - 5, Y(v)); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(xl, R.x + R.w / 2, R.y + R.h + 20);
      ctx.save(); ctx.translate(R.x - 40, R.y + R.h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
      return { X: X, Y: Y };
    }
    var geo = null;
    function draw() {
      var T = api.tokens(), L = layout(), V = sys().view;
      ctx.clearRect(0, 0, cv.w, cv.h);
      ctx.save();
      var A = axes(T, L.P, [0, st.T], V, '시간 t (s)', '위치 q (m)', niceTicks(0, st.T, 5), niceTicks(V[0], V[1], 6));
      geo = { A: A, P: L.P };
      ctx.beginPath(); ctx.rect(L.P.x, L.P.y, L.P.w, L.P.h); ctx.clip();
      // 실제 경로
      var ta = trueArr();
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.2; ctx.setLineDash([6, 5]); ctx.beginPath();
      var started = false;
      for (var k = 0; k <= N * 2; k++) {
        var t = st.T * k / (2 * N), q = truePath(t);
        if (!isFinite(q)) { started = false; continue; }
        if (!started) { ctx.moveTo(A.X(t), A.Y(q)); started = true; } else ctx.lineTo(A.X(t), A.Y(q));
      }
      ctx.stroke(); ctx.setLineDash([]);
      // 시험 경로
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.6; ctx.beginPath();
      st.path.forEach(function (q, k) { var x = A.X(k * dt()), y = A.Y(Math.max(V[0] - 10 * (V[1] - V[0]), Math.min(V[1] + 10 * (V[1] - V[0]), q))); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
      ctx.stroke();
      ctx.restore();
      // 끝점과 조절점
      [[0, st.q1], [st.T, st.q2]].forEach(function (p) { ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(A.X(p[0]), A.Y(p[1]), 6, 0, 7); ctx.fill(); });
      for (var i = 0; i < K; i++) {
        var hx = A.X(st.T * (i + 1) / (K + 1)), hy = A.Y(Math.max(V[0], Math.min(V[1], hv[i])));
        ctx.fillStyle = T.figAmber; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(hx, hy, 8, 0, 7); ctx.fill(); ctx.stroke();
      }
      // 범례
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      var lx = L.P.x + 8, ly = L.P.y + 12;
      ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.85; ctx.fillRect(lx - 4, ly - 9, 150, 38); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 22, ly); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.fillText('시험 경로', lx + 28, ly);
      ctx.strokeStyle = T.figRed; ctx.setLineDash([6, 5]); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(lx, ly + 18); ctx.lineTo(lx + 22, ly + 18); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillText(isFinite(ta[1]) ? '실제 경로' : '실제 경로 없음(T ≈ 반주기의 정수배)', lx + 28, ly + 18);
      // 작용 변화 그래프
      var S0 = isFinite(ta[1]) ? action(ta) : NaN, hs = st.hist;
      var lo = Math.min.apply(null, hs.concat(isFinite(S0) ? [S0] : [])), hi = Math.max.apply(null, hs.concat(isFinite(S0) ? [S0] : []));
      if (hi - lo < 1e-9) { hi += 1; lo -= 1; }
      var pad = (hi - lo) * 0.12; lo -= pad; hi += pad;
      var nmax = Math.max(40, hs.length - 1);
      var B = axes(T, L.H, [0, nmax], [lo, hi], '내리막 걸음 수', '작용 S (J·s)', niceTicks(0, nmax, 4), niceTicks(lo, hi, 4));
      if (isFinite(S0)) {
        ctx.strokeStyle = T.figRed; ctx.setLineDash([6, 5]); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(L.H.x, B.Y(S0)); ctx.lineTo(L.H.x + L.H.w, B.Y(S0)); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillText('S₀', L.H.x + L.H.w - 4, B.Y(S0) - 2);
      }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      hs.forEach(function (v, k) { var x = B.X(k), y = B.Y(v); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
      ctx.stroke();
      ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(B.X(hs.length - 1), B.Y(hs[hs.length - 1]), 4, 0, 7); ctx.fill();
      if (st.diverged) {
        ctx.fillStyle = T.figRed; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText('작용이 끝없이 줄어든다', L.H.x + 6, L.H.y + 6);
      }
      // 읽기 값
      var S = action(st.path);
      rS.set(fmt(S) + ' J·s');
      rS0.set(isFinite(S0) ? fmt(S0) + ' J·s' : '—');
      rD.set(isFinite(S0) ? fmt(S - S0) + ' J·s' : '—');
      var nm = negModes();
      rK.set(!isFinite(S0) ? '정해지지 않음(T 가 반주기의 정수배에 가깝다)' : nm === 0 ? '작용의 최소' : '안장점 — 작용을 줄이는 변형 방향 ' + nm + '개');
    }
    api.onResize(draw);

    // 끌기
    var drag = -1;
    function pos(e) { var r = cv.canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    cv.canvas.addEventListener('pointerdown', function (e) {
      if (!geo) return;
      var p = pos(e), best = -1, bd = 24, V = sys().view;
      for (var i = 0; i < K; i++) {
        var d = Math.hypot(p[0] - geo.A.X(st.T * (i + 1) / (K + 1)), p[1] - geo.A.Y(Math.max(V[0], Math.min(V[1], hv[i]))));
        if (d < bd) { bd = d; best = i; }
      }
      if (best >= 0) { drag = best; stop(); try { cv.canvas.setPointerCapture(e.pointerId); } catch (er) { /* 무시 */ } }
    });
    cv.canvas.addEventListener('pointermove', function (e) {
      if (drag < 0) return;
      var p = pos(e), V = sys().view, P = geo.P;
      var q = V[0] + (P.y + P.h - p[1]) / P.h * (V[1] - V[0]);
      hv[drag] = Math.max(V[0], Math.min(V[1], q));
      fromHandles(); draw();
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) { cv.canvas.addEventListener(ev, function () { drag = -1; }); });

    // 조작부
    var g1 = api.group();
    var bFall = api.button('자유 낙하', function () { setSys('fall'); }, { toggle: true, pressed: true, parent: g1 });
    var bSho = api.button('조화 진동자', function () { setSys('sho'); }, { toggle: true, parent: g1 });
    var sT = api.slider({ id: 'mj-action-explorer-T', label: '시간 간격 T = t₂ − t₁', min: 0.5, max: 3, step: 0.05, value: 2, format: function (v) { return v.toFixed(2) + ' s'; }, onInput: function (v) { st.T = v; stop(); fromHandles(); draw(); } });
    var sQ1 = api.slider({ id: 'mj-action-explorer-q1', label: '처음 위치 q₁', min: -5, max: 5, step: 0.5, value: 0, format: function (v) { return fq(v) + ' m'; }, onInput: function (v) { st.q1 = v; stop(); fromHandles(); draw(); } });
    var sQ2 = api.slider({ id: 'mj-action-explorer-q2', label: '나중 위치 q₂', min: -5, max: 5, step: 0.5, value: 0, format: function (v) { return fq(v) + ' m'; }, onInput: function (v) { st.q2 = v; stop(); fromHandles(); draw(); } });
    function fq(v) { return st.sys === 'fall' ? v.toFixed(1) : v.toFixed(2); }
    var g2 = api.group();
    var bRun = api.button('자동 내리막', function () { if (st.running) stop(); else start(); }, { toggle: true, primary: true, parent: g2 });
    api.button('직선 경로로', function () { stop(); setStraight(); draw(); }, { parent: g2 });
    api.button('실제 경로 + 사인꼴 변형', function () { stop(); setSine(); draw(); }, { parent: g2 });
    var g3 = api.group();
    api.button('예제 2 조건', function () { preset('fall', 2, 0, 0); }, { parent: g3 });
    api.button('활동 A 조건', function () { preset('sho', 0.3, 0, 0.1); }, { parent: g3 });

    function setRange(sl, r, v) { sl.input.min = r[0]; sl.input.max = r[1]; sl.input.step = r[2]; sl.set(v); }
    function setSys(k, T, q1, q2) {
      stop();
      st.sys = k; var S = SYS[k];
      bFall.setAttribute('aria-pressed', String(k === 'fall')); bSho.setAttribute('aria-pressed', String(k === 'sho'));
      st.T = T == null ? S.T[3] : T; st.q1 = q1 == null ? S.q1 : q1; st.q2 = q2 == null ? S.q2 : q2;
      sT.input.min = S.T[0]; sT.input.max = S.T[1]; sT.input.step = S.T[2]; sT.input.value = st.T;
      sQ1.input.min = S.q[0]; sQ1.input.max = S.q[1]; sQ1.input.step = S.q[2]; sQ1.input.value = st.q1;
      sQ2.input.min = S.q[0]; sQ2.input.max = S.q[1]; sQ2.input.step = S.q[2]; sQ2.input.value = st.q2;
      // 출력 글자 갱신(값은 그대로)
      sT.set(st.T); sQ1.set(st.q1); sQ2.set(st.q2);
      stop(); setStraight(); draw();
    }
    function preset(k, T, q1, q2) { setSys(k, T, q1, q2); }

    var loop = api.loop(function () {
      if (!st.running) return;
      descend(1); draw();
      if (st.diverged || (st.steps > 30 && Math.abs(st.hist[st.hist.length - 1] - st.hist[st.hist.length - 2]) < 1e-9 * (1 + Math.abs(st.hist[st.hist.length - 1])))) stop();
    });
    loop.pause();
    function start() {
      st.running = true; bRun.setAttribute('aria-pressed', 'true');
      if (api.reduced) { descend(200); stop(); draw(); return; }
      loop.play();
    }
    function stop() { st.running = false; bRun.setAttribute('aria-pressed', 'false'); loop.pause(); }

    setSys('fall', 2, 0, 0);
  },
});
