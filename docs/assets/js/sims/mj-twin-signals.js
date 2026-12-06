/* 고전역학 10 특수 상대성 이론: 쌍둥이 여행의 세계선, 생일 빛 신호, 여행자의 동시선 */
Sims.register('mj-twin-signals', {
  title: '쌍둥이 여행 — 세계선과 생일 신호, 동시선의 건너뜀',
  caption: '지구 기준틀의 시공간 도표(가로 x, 세로 ct; 단위 광년·년, c = 1)에 지구(검정)와 여행자(빨강)의 세계선을 그린다. 두 사람은 자기 시계로 1년마다 빛 신호를 보낸다(파랑: 지구→여행자, 초록: 여행자→지구). 재생하면 지구 시각이 흐르면서 여행자의 동시선(보라)이 지구 세계선을 훑고, 순간 방향 전환에서는 반환점에서 ‘지구의 지금’이 건너뛴다. 일정 고유 가속 모드에서는 고유 가속도 g로 가속·감속(β는 슬라이더 값까지)하며, 고유 시간을 dτ = dt/γ로 수치 적분한다. 가속은 기준틀을 바꾸는 과정일 뿐, 두 사람이 받은 신호 수는 언제나 상대의 나이와 같다. 신호가 30개를 넘으면 화면이 뭉개지지 않게 신호선·동시선·생일 눈금은 몇 년(2, 5, 10, 20, 50년)마다 하나만 그리며(도표 안에 밝힘), 받은 신호 수는 모두 센다.',
  init: function (api) {
    var st = { beta: 0.6, D: 3, mode: 'inst', g: 1.03, tn: 0, end: true };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.78 : 0.62; }, label: '쌍둥이 여행의 시공간 도표: 지구와 여행자의 세계선, 1년마다 보낸 빛 신호, 여행자의 동시선' });
    var ctx = cv.ctx, T, W;
    var rE = api.readout('지구 시계 ');
    var rT = api.readout('여행자 시계 ');
    var rN = api.readout('여행자 동시선의 지구 시각 ');
    function fmt(v, d) { if (d == null) d = 2; return (Math.abs(v) < 0.5 * Math.pow(10, -d) ? 0 : v).toFixed(d).replace('-', '−'); }

    var slB = api.slider({ id: 'mj-twin-signals-beta', label: '여행 속력 β (가속 모드에서는 최대)', min: 0.1, max: 0.95, step: 0.01, value: st.beta,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.beta = v; recompute(); } });
    var slD = api.slider({ id: 'mj-twin-signals-dist', label: '별까지 거리', min: 1, max: 10, step: 0.1, value: st.D,
      format: function (v) { return v.toFixed(1) + ' 광년'; }, onInput: function (v) { st.D = v; recompute(); } });
    var slG = api.slider({ id: 'mj-twin-signals-g', label: '고유 가속도 g', min: 0.3, max: 5, step: 0.01, value: st.g,
      format: function (v) { return v.toFixed(2) + ' 광년/년² (' + (v * 9.50).toFixed(1) + ' m/s²)'; }, onInput: function (v) { st.g = v; recompute(); } });
    var gm = api.group();
    var bI = api.button('순간 방향 전환', function () { setMode('inst'); }, { toggle: true, pressed: true, parent: gm });
    var bA = api.button('일정 고유 가속', function () { setMode('acc'); }, { toggle: true, pressed: false, parent: gm });
    function setMode(m) {
      st.mode = m; bI.setAttribute('aria-pressed', m === 'inst' ? 'true' : 'false'); bA.setAttribute('aria-pressed', m === 'acc' ? 'true' : 'false');
      slG.input.disabled = m !== 'acc'; recompute();
    }
    slG.input.disabled = true;
    var gp = api.group();
    var bP = api.button('재생', function () {
      if (loop.wanted) { loop.pause(); bP.textContent = '재생'; return; }
      if (st.tn >= W.T - 1e-9) st.tn = 0;
      st.end = false;
      if (api.reduced) { st.tn = Math.min(W.T, st.tn + W.T / 8); draw(); return; }
      loop.play(); bP.textContent = '멈춤'; draw();
    }, { primary: true, parent: gp });
    api.button('처음으로', function () { loop.pause(); bP.textContent = '재생'; st.tn = 0; st.end = false; draw(); }, { parent: gp });
    api.button('끝으로', function () { loop.pause(); bP.textContent = '재생'; st.tn = W.T; draw(); }, { parent: gp });
    var g2 = api.group();
    function preset(m, b, D, g) { loop.pause(); bP.textContent = '재생'; st.g = g; slG.set(g); st.D = D; slD.set(D); st.beta = b; slB.set(b); setMode(m); }
    api.button('본문 예 (β = 0.60, 3광년)', function () { preset('inst', 0.6, 3, 1.03); }, { parent: g2 });
    api.button('바로 확인 2 조건', function () { preset('inst', 0.8, 3, 1.03); }, { parent: g2 });
    api.button('활동 A ② 조건 (g = 1.03, 2.5광년)', function () { preset('acc', 0.95, 2.5, 1.03); }, { parent: g2 });

    var loop = api.loop(function (dt) {
      st.tn += dt * W.T / 10;
      if (st.tn >= W.T) { st.tn = W.T; loop.pause(); bP.textContent = '재생'; }
      draw();
    });
    loop.pause();

    // 세계선 계산 (c = 1, 단위: 년·광년). p = γβ 는 가속 구간에서 지구 시간에 선형
    function compute() {
      var b = st.beta, D = st.D, g = st.g, N = 8000, w = { t: [], x: [], b: [], tau: [] };
      var pOf, T, T1;
      if (st.mode === 'inst') {
        T1 = D / b; T = 2 * T1;
        var pc = b / Math.sqrt(1 - b * b);
        pOf = function (t) { return t < T1 ? pc : -pc; };
      } else {
        var phc = Math.atanh(b), da = (Math.cosh(phc) - 1) / g, phm, coast;
        if (2 * da <= D) { phm = phc; coast = (D - 2 * da) / Math.tanh(phm); } else { phm = Math.acosh(1 + g * D / 2); coast = 0; }
        var ta = Math.sinh(phm) / g, pm = Math.sinh(phm);
        T1 = 2 * ta + coast; T = 2 * T1;
        pOf = function (t) {
          var s = 1; if (t > T1) { t -= T1; s = -1; }
          var p = t < ta ? g * t : (t < ta + coast ? pm : pm - g * (t - ta - coast));
          return s * Math.max(0, p);
        };
        w.phm = phm; w.coast = coast; w.ta = ta;
      }
      var dt = T / N, x = 0, tau = 0;
      w.t.push(0); w.x.push(0); w.b.push(pOf(1e-12) / Math.sqrt(1 + pOf(1e-12) * pOf(1e-12))); w.tau.push(0);
      for (var i = 1; i <= N; i++) {
        var tm = (i - 0.5) * dt, p = pOf(tm), bb = p / Math.sqrt(1 + p * p);
        x += bb * dt; tau += dt / Math.sqrt(1 + p * p);
        var pe = pOf(Math.min(i * dt, T) - 1e-12);
        w.t.push(i * dt); w.x.push(Math.max(0, x)); w.b.push(pe / Math.sqrt(1 + pe * pe)); w.tau.push(tau);
      }
      w.x[N] = 0;
      w.T = T; w.T1 = T1; w.N = N; w.dt = dt; w.tauTot = tau; w.tauTurn = at(w, 'tau', T1);
      // 신호
      w.es = [];   // 지구 → 여행자
      for (var k = 1; k <= Math.floor(T + 1e-6); k++) {
        var j = Math.max(0, Math.floor(k / dt));
        while (j < N && w.x[j + 1] - (w.t[j + 1] - k) > 0) j++;
        var g0 = w.x[j] - (w.t[j] - k), g1 = w.x[Math.min(j + 1, N)] - (w.t[Math.min(j + 1, N)] - k);
        var fr = g0 - g1 !== 0 ? g0 / (g0 - g1) : 0; fr = Math.min(Math.max(fr, 0), 1);
        var ta_ = w.t[j] + fr * dt, xa = w.x[j] + fr * (w.x[Math.min(j + 1, N)] - w.x[j]);
        if (k >= T - 1e-6) { ta_ = T; xa = 0; }
        var taua = at(w, 'tau', ta_);
        w.es.push({ te: k, ta: ta_, xa: xa, taua: taua, out: ta_ <= T1 + 1e-6 });
      }
      w.ts = [];   // 여행자 → 지구
      for (k = 1; k <= Math.floor(tau + 1e-6); k++) {
        var tk = invTau(w, k), xk = at(w, 'x', tk);
        w.ts.push({ k: k, tk: tk, xk: xk, ta: tk + xk, out: k <= w.tauTurn + 1e-6 });
      }
      return w;
    }
    function at(w, key, t) {
      var u = Math.min(Math.max(t / w.dt, 0), w.N), i = Math.min(Math.floor(u), w.N - 1), fr = u - i;
      return w[key][i] + fr * (w[key][i + 1] - w[key][i]);
    }
    function invTau(w, tau) {
      var lo = 0, hi = w.N;
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (w.tau[m] < tau) lo = m; else hi = m; }
      var fr = (tau - w.tau[lo]) / ((w.tau[hi] - w.tau[lo]) || 1);
      return w.t[lo] + Math.min(Math.max(fr, 0), 1) * w.dt;
    }
    function bAt(t) {
      var i = Math.min(Math.max(Math.round(t / W.dt), 0), W.N);
      if (st.mode === 'inst') return t < W.T1 - 1e-9 ? st.beta : (t > W.T1 + 1e-9 ? -st.beta : st.beta);
      return W.b[i];
    }
    function recompute() { W = compute(); if (st.end || st.tn > W.T) st.tn = W.T; draw(); }

    var L = {};
    function layout() {
      var w = cv.w, h = cv.h, narrow = w < 560;
      L.narrow = narrow;
      if (narrow) { L.px = 46; L.py = 12; L.pw = w - 62; L.ph = Math.round(w * 1.02); L.panelX = 10; L.panelY = L.py + L.ph + 40; }
      else { L.px = 50; L.py = 12; L.pw = Math.round(w * 0.5); L.ph = h - 52; L.panelX = L.px + L.pw + 34; L.panelY = 22; }
      var xmax = Math.max(st.D * 1.12, 0.5), s = Math.min(L.pw / xmax, L.ph / W.T);
      L.sy = s; L.sx = s; L.stretch = 1;
      if (s * xmax < 0.5 * L.pw) { L.sx = 0.5 * L.pw / xmax; L.stretch = L.sx / L.sy; }
      L.x0 = L.px; L.y0 = L.py + L.ph;
    }
    function X(x) { return L.x0 + x * L.sx; }
    function Y(t) { return L.y0 - t * L.sy; }
    function seg(x1, t1, x2, t2, col, lw, dash, alpha) {
      ctx.globalAlpha = alpha == null ? 1 : alpha;
      ctx.beginPath(); ctx.moveTo(X(x1), Y(t1)); ctx.lineTo(X(x2), Y(t2));
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
    }
    function text(s, x, y, col, size, align, bold) {
      ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.fillStyle = col; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y);
    }
    function niceStep(range, n) { var r = range / n, p = Math.pow(10, Math.floor(Math.log10(r))), m = r / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }

    function draw() {
      T = api.tokens(); layout();
      var w = cv.w, h = cv.h, tn = st.tn;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, h);
      // 신호가 많으면 n년마다 하나만 그린다(세기는 모두)
      var ks = [1, 2, 5, 10, 20, 50], K = ks[ks.length - 1];
      for (var ki = 0; ki < ks.length; ki++) if (W.T / ks[ki] <= 30) { K = ks[ki]; break; }
      var shown = function (n) { return n % K === 0 || (K > 1 && Math.abs(n - W.T) < 1e-6); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(L.px, L.py, L.pw, L.ph);
      // 눈금
      var ts = Math.max(1, niceStep(W.T, L.narrow ? 8 : 10)), xs = niceStep(st.D * 1.12, 4);
      ctx.font = '12px ' + T.fontBody;
      for (var t = 0; t <= W.T + 1e-9; t += ts) {
        seg(0, t, (L.pw) / L.sx, t, T.figLine, 0.5, null, 0.6);
        text(String(Math.round(t * 100) / 100), L.px - 6, Y(t) + 4, T.figMuted, 12, 'right');
      }
      for (var x = 0; x * L.sx <= L.pw + 1e-6; x += xs) {
        seg(x, 0, x, W.T, T.figLine, 0.5, null, 0.6);
        text(String(Math.round(x * 100) / 100), X(x), L.y0 + 16, T.figMuted, 12, 'center');
      }
      text('x (광년)', L.px + L.pw / 2, L.y0 + 32, T.figInk, 13, 'center');
      ctx.save(); ctx.translate(14, L.py + L.ph / 2); ctx.rotate(-Math.PI / 2); text('ct (년)', 0, 0, T.figInk, 13, 'center'); ctx.restore();
      if (K > 1) text('신호선·동시선은 ' + K + '년마다 하나만 그림', L.px + L.pw - 6, L.y0 - 26, T.figMuted, 12, 'right');
      if (L.stretch > 1.01) text('가로 눈금 ×' + L.stretch.toFixed(1) + ' 확대 (빛 신호가 45°보다 눕는다)', L.px + L.pw - 6, L.y0 - 8, T.figMuted, 12, 'right');
      seg(st.D, 0, st.D, W.T, T.figAmber, 1.2, [4, 4]);
      text('별', X(st.D) + 4, L.py + 32, T.figAmber, 12);
      // 여행자의 생일마다 동시선 (지나간 것만, 옅게)
      W.ts.concat([{ k: 0, tk: 0, xk: 0 }]).forEach(function (s) {
        if (s.tk > tn + 1e-9 || !shown(s.k)) return;
        var b = bAt(s.tk + (s.tk >= W.T1 - 1e-9 && st.mode === 'inst' && Math.abs(s.tk - W.T1) < 1e-6 ? -1e-9 : 0));
        seg(0, s.tk - b * s.xk, s.xk, s.tk, T.figViolet, 1, [3, 4], 0.45);
      });
      // 반환점에서의 건너뜀 (순간 전환)
      var eOut = W.T1 - st.beta * st.D, eIn = W.T1 + st.beta * st.D;
      if (st.mode === 'inst' && tn >= W.T1 - 1e-9) {
        seg(st.D, W.T1, 0, eOut, T.figViolet, 1.6, [6, 4]);
        seg(st.D, W.T1, 0, eIn, T.figViolet, 1.6, [6, 4]);
        ctx.globalAlpha = 0.35; ctx.fillStyle = T.figAmber; ctx.fillRect(X(0) - 6, Y(eIn), 12, Y(eOut) - Y(eIn)); ctx.globalAlpha = 1;
        text('건너뜀 ' + fmt(eIn - eOut, 2) + '년', X(0) + 10, Y((eIn + eOut) / 2) + 4, T.figAmber, 12, 'left', true);
      }
      // 신호 (지금까지 진행한 부분)
      W.es.forEach(function (s) {
        if (s.te > tn || !shown(s.te)) return;
        var tt = Math.min(tn, s.ta), xx = s.te >= W.T - 1e-6 ? 0 : (tt - s.te);
        seg(0, s.te, xx, tt, T.figBlue, 1.3);
        if (tn >= s.ta) { ctx.beginPath(); ctx.arc(X(s.xa), Y(s.ta), 3.5, 0, 2 * Math.PI); ctx.fillStyle = T.figBlue; ctx.fill(); }
      });
      W.ts.forEach(function (s) {
        if (s.tk > tn || !shown(s.k)) return;
        var tt = Math.min(tn, s.ta), xx = s.xk - (tt - s.tk);
        seg(s.xk, s.tk, xx, tt, T.figGreen, 1.3);
        if (tn >= s.ta) { ctx.beginPath(); ctx.arc(X(0), Y(s.ta), 3.5, 0, 2 * Math.PI); ctx.fillStyle = T.figGreen; ctx.fill(); }
      });
      // 세계선
      seg(0, 0, 0, W.T, T.figInk, 1, null, 0.3);
      seg(0, 0, 0, tn, T.figInk, 3);
      ctx.beginPath(); var step = Math.max(1, Math.floor(W.N / 1600));
      for (var i = 0; i <= W.N; i += step) { var px = X(W.x[i]), py = Y(W.t[i]); if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.2; ctx.globalAlpha = 0.35; ctx.stroke(); ctx.globalAlpha = 1;
      ctx.beginPath();
      for (i = 0; i <= W.N && W.t[i] <= tn + 1e-9; i += step) { px = X(W.x[i]); py = Y(W.t[i]); if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
      var xn = at(W, 'x', tn); ctx.lineTo(X(xn), Y(tn));
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 3; ctx.stroke();
      // 생일 눈금
      for (t = K; t <= tn + 1e-9; t += K) seg(-6 / L.sx, t, 6 / L.sx, t, T.figInk, 1.6);
      W.ts.forEach(function (s) { if (s.tk <= tn + 1e-9 && shown(s.k)) { ctx.beginPath(); ctx.arc(X(s.xk), Y(s.tk), 3.2, 0, 2 * Math.PI); ctx.fillStyle = T.figRed; ctx.fill(); } });
      // 지금의 동시선
      var bn = bAt(tn), eNow = tn - bn * xn;
      if (tn > 0 && tn < W.T - 1e-9) {
        seg(0, eNow, xn + (L.pw / L.sx - xn) * 0.25, tn + bn * (L.pw / L.sx - xn) * 0.25, T.figViolet, 2.2);
        ctx.beginPath(); ctx.arc(X(0), Y(eNow), 5, 0, 2 * Math.PI); ctx.fillStyle = T.figViolet; ctx.fill();
        ctx.beginPath(); ctx.arc(X(xn), Y(tn), 6, 0, 2 * Math.PI); ctx.fillStyle = T.figRed; ctx.fill();
      }
      text('지구', X(0) + 6, L.py + 16, T.figInk, 13, 'left', true);
      panel(tn, xn, eNow);
    }
    function panel(tn, xn, eNow) {
      var x0 = L.panelX, y = L.panelY, sz = 13, lh = L.narrow ? 19 : 20, cw = L.narrow ? (cv.w - 20) : (cv.w - x0 - 8);
      var tau = at(W, 'tau', tn), done = tn >= W.T - 1e-9;
      text(done ? '다시 만났을 때' : '지구 시각 ct = ' + fmt(tn, 2) + '년', x0, y, T.figInk, 14, 'left', true); y += lh + 4;
      var c1 = x0, c2 = x0 + cw * 0.5;
      text('지구 쌍둥이', c1, y, T.figMuted, sz); text('여행자', c2, y, T.figMuted, sz); y += lh;
      text(fmt(tn, 2) + '년', c1, y, T.figInk, 15, 'left', true); text(fmt(tau, 2) + '년', c2, y, T.figRed, 15, 'left', true); y += lh + 8;
      var eo = 0, ei = 0, to = 0, ti = 0;
      W.es.forEach(function (s) { if (s.ta <= tn + 1e-9) { if (s.out) eo++; else ei++; } });
      W.ts.forEach(function (s) { if (s.ta <= tn + 1e-9) { if (s.out) to++; else ti++; } });
      text('받은 생일 신호 (멀어질 때 + 다가올 때)', x0, y, T.figInk, sz, 'left', true); y += lh;
      text('여행자가 받은 지구 신호: ' + eo + ' + ' + ei + ' = ' + (eo + ei), x0, y, T.figBlue, sz); y += lh;
      text('지구가 받은 여행자 신호: ' + to + ' + ' + ti + ' = ' + (to + ti), x0, y, T.figGreen, sz); y += lh;
      text('(지구 쪽은 여행자가 보낸 구간으로 나눔)', x0, y, T.figMuted, 12); y += lh + 6;
      text('반환점: 지구 ' + fmt(W.T1, 2) + '년, 여행자 ' + fmt(W.tauTurn, 2) + '년', x0, y, T.figInk, sz); y += lh;
      text('전체: 지구 ' + fmt(W.T, 2) + '년, 여행자 ' + fmt(W.tauTot, 2) + '년', x0, y, T.figInk, sz); y += lh;
      if (st.mode === 'acc') {
        text('최대 β = ' + fmt(Math.tanh(W.phm), 3) + (W.coast > 0 ? ', 등속 구간 있음' : ', 등속 구간 없음'), x0, y, T.figMuted, sz); y += lh;
      } else {
        text('γ = ' + fmt(1 / Math.sqrt(1 - st.beta * st.beta), 3) + ', 도플러 인자 ' + fmt(Math.sqrt((1 - st.beta) / (1 + st.beta)), 3) + ' / ' + fmt(Math.sqrt((1 + st.beta) / (1 - st.beta)), 3), x0, y, T.figMuted, sz); y += lh;
      }
      if (!L.narrow) {
        y += 6;
        [[T.figInk, '지구 세계선'], [T.figRed, '여행자 세계선 (점: 여행자 생일)'], [T.figBlue, '지구가 보낸 빛 신호'], [T.figGreen, '여행자가 보낸 빛 신호'], [T.figViolet, '여행자의 동시선']].forEach(function (it) {
          ctx.fillStyle = it[0]; ctx.fillRect(x0, y - 9, 14, 4); text(it[1], x0 + 20, y, T.figMuted, 12); y += 18;
        });
      }
      rE.set(fmt(tn, 2) + '년'); rT.set(fmt(tau, 2) + '년'); rN.set(tn > 0 && tn < W.T ? fmt(eNow, 2) + '년' : '–');
    }
    W = compute(); st.tn = W.T;
    api.onResize(draw);
    draw();
  },
});
