/* 수학 도구 9 변분법: 최속 강하선 경주(직선·원호·포물선·사이클로이드·직접 그린 꺾은선)와 사이클로이드의 등시성 */
Sims.register('mj-brachistochrone-race', {
  title: '최속 강하선 경주 — 어느 철사가 가장 빠를까',
  caption: '출발점(0, 0)에서 도착점(L, 아래로 H)까지 다섯 가지 철사를 따라 구슬이 정지 상태에서 마찰 없이 미끄러진다(g = 9.80 m/s², 0.4배속). 직선, 출발점에서 수직으로 떨어지는 원호, 도착점에서 수평이 되는 포물선, 두 점을 지나는 사이클로이드, 그리고 주황 점 네 개를 끌어 직접 만든 꺾은선을 견주어 보자. 꺾은선의 모서리에서는 구슬이 속력을 잃지 않고 방향만 바꾼다고 본다. 그래서 어디서나 속력이 √(2gy)이고, 마디마다 등가속도 운동으로 정확히 계산한다(마디 시간 = 2ℓ/(v₁ + v₂)). L/H가 π/2보다 크면 사이클로이드는 도착점보다 더 내려갔다가 올라온다. ‘등시성’에서는 같은 사이클로이드 그릇의 서로 다른 높이에서 놓은 구슬이 모두 같은 시간 π√(a/g)에 바닥에 닿는다.',
  init: function (api) {
    var G = 9.80, SLOW = 0.4;
    var st = { L: 2.0, H: 1.0, mode: 'race', t: 0, done: false,
      user: [[0.12, 0.55], [0.32, 0.85], [0.58, 1.0], [0.8, 1.02]] };   // L, H에 대한 비율
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.72 : 0.56; }, label: '최속 강하선 경주: 다섯 철사와 구슬, 도착 시간 표' });
    var ctx = cv.ctx, c = cv.canvas;
    var rFast = api.readout('가장 빠른 철사 ');
    var rCyc = api.readout('사이클로이드 ');
    var rUser = api.readout('내 꺾은선 ');
    function f3(v) { return v.toFixed(3); }
    var slL = api.slider({ id: 'mj-brachistochrone-race-L', label: '가로 거리 L', min: 0.5, max: 3.2, step: 0.001, value: st.L,
      format: function (v) { return v.toFixed(3) + ' m'; }, onInput: function (v) { st.L = v; rebuild(); restart(false); } });
    var slH = api.slider({ id: 'mj-brachistochrone-race-H', label: '높이 차 H', min: 0.3, max: 1.6, step: 0.01, value: st.H,
      format: function (v) { return v.toFixed(2) + ' m'; }, onInput: function (v) { st.H = v; rebuild(); restart(false); } });
    var g1 = api.group();
    api.button('출발', function () { setMode('race'); restart(true); }, { primary: true, parent: g1 });
    var isoBtn = api.button('등시성 보기', function () { setMode(st.mode === 'iso' ? 'race' : 'iso'); restart(true); }, { toggle: true, pressed: false, parent: g1 });
    api.button('예제 2 (a = 0.50 m)', function () { setMode('race'); slL.set(Math.PI * 0.5); slH.set(1.0); restart(true); }, { parent: g1 });
    api.button('꺾은선 되돌리기', function () { st.user = [[0.12, 0.55], [0.32, 0.85], [0.58, 1.0], [0.8, 1.02]]; rebuild(); restart(false); }, { parent: g1 });
    function setMode(m) { st.mode = m; isoBtn.setAttribute('aria-pressed', m === 'iso' ? 'true' : 'false'); }

    /* ── 경로와 시간 ── */
    function cycloidTheta(r) {   // (θ − sinθ)/(1 − cosθ) = r 인 θ ∈ (0, 2π)
      var lo = 1e-6, hi = 2 * Math.PI - 1e-6;
      for (var i = 0; i < 80; i++) { var m = (lo + hi) / 2; if ((m - Math.sin(m)) / (1 - Math.cos(m)) < r) lo = m; else hi = m; }
      return (lo + hi) / 2;
    }
    function sample(fn, n) { var P = []; for (var i = 0; i <= n; i++) { var u = i / n; P.push(fn(u * u)); } return P; }   // 출발점 근처를 촘촘히
    function timeline(P) {   // 꼭짓점별 누적 시간; 위로 올라가 출발 높이에 닿으면 실패
      var T = [0], v0 = 0;
      for (var i = 1; i < P.length; i++) {
        var y = P[i][1];
        if (y <= 0) return null;   // 출발 높이에 닿으면 멈춘다(사이클로이드 첫 표본점은 y ~ 1e-11 이므로 0 과만 비교)
        var v1 = Math.sqrt(2 * G * y), l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
        if (v0 + v1 < 1e-12) return null;
        T.push(T[i - 1] + 2 * l / (v0 + v1)); v0 = v1;
      }
      return T;
    }
    var curves = [];
    function rebuild() {
      var L = st.L, H = st.H;
      var R = (L * L + H * H) / (2 * L), ph1 = Math.atan2(H, R - L);
      var th1 = cycloidTheta(L / H), a = H / (1 - Math.cos(th1));
      var userP = [[0, 0]].concat(st.user.map(function (q) { return [q[0] * L, q[1] * H]; }), [[L, H]]);
      curves = [
        { key: 'line', name: '직선', col: 'figMuted', P: [[0, 0], [L, H]] },
        { key: 'arc', name: '원호', col: 'figViolet', P: sample(function (u) { var p = u * ph1; return [R - R * Math.cos(p), R * Math.sin(p)]; }, 600) },
        { key: 'par', name: '포물선', col: 'figGreen', P: sample(function (u) { var x = u * L; return [x, H * (1 - (1 - x / L) * (1 - x / L))]; }, 600) },
        { key: 'cyc', name: '사이클로이드', col: 'figBlue', P: sample(function (u) { var t = u * th1; return [a * (t - Math.sin(t)), a * (1 - Math.cos(t))]; }, 800),
          exact: th1 * Math.sqrt(a / G), a: a, th1: th1 },
        { key: 'user', name: '내 꺾은선', col: 'figAmber', P: userP, user: true },
      ];
      curves.forEach(function (cu) { cu.T = timeline(cu.P); cu.time = cu.exact != null ? cu.exact : (cu.T ? cu.T[cu.T.length - 1] : Infinity); });
      st.cyc = { a: a, th1: th1 };
    }
    function posAt(cu, t) {   // 마디 안에서는 등가속도 운동
      var P = cu.P, T = cu.T, n = P.length - 1;
      if (!T) return P[0];
      if (t >= T[n]) return P[n];
      var lo = 0, hi = n;
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (T[m] <= t) lo = m; else hi = m; }
      var A = P[lo], B = P[lo + 1], l = Math.hypot(B[0] - A[0], B[1] - A[1]);
      var v0 = Math.sqrt(2 * G * Math.max(A[1], 0)), v1 = Math.sqrt(2 * G * Math.max(B[1], 0));
      var acc = (v1 * v1 - v0 * v0) / (2 * l), tau = t - T[lo], s = v0 * tau + 0.5 * acc * tau * tau;
      var f = l > 0 ? Math.min(Math.max(s / l, 0), 1) : 1;
      return [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f];
    }

    /* ── 화면 배치 ── */
    var V = {};
    function layout() {
      var w = cv.w, h = cv.h, narrow = w < 560;
      V.narrow = narrow;
      V.plot = narrow ? { x: 12, y: 30, w: w - 24, h: h * 0.5 } : { x: 14, y: 30, w: w * 0.63, h: h - 50 };
      V.tab = narrow ? { x: 12, y: 30 + h * 0.5 + 26, w: w - 24 } : { x: w * 0.63 + 34, y: 34, w: w * 0.37 - 46 };
      var xmax, ymax;
      if (st.mode === 'iso') { var a = st.H / 2; xmax = 2 * Math.PI * a; ymax = 2 * a; }
      else {
        xmax = st.L; ymax = st.H;
        curves.forEach(function (cu) { cu.P.forEach(function (p) { if (p[0] > xmax) xmax = p[0]; if (p[1] > ymax) ymax = p[1]; }); });
        xmax = Math.max(xmax, st.L); ymax = Math.max(ymax, st.H);
      }
      var pad = 22, s = Math.min((V.plot.w - 2 * pad) / xmax, (V.plot.h - 2 * pad) / ymax);
      V.s = s; V.ox = V.plot.x + pad + ((V.plot.w - 2 * pad) - s * xmax) / 2; V.oy = V.plot.y + pad;
    }
    function X(p) { return [V.ox + p[0] * V.s, V.oy + p[1] * V.s]; }
    function poly(P, col, lw, dash) {
      ctx.beginPath(); P.forEach(function (p, i) { var q = X(p); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); });
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]);
    }
    function bead(p, col, T, r) { var q = X(p); ctx.beginPath(); ctx.arc(q[0], q[1], r || 7, 0, 2 * Math.PI); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = T.figPaper; ctx.stroke(); }

    function draw() {
      var T = api.tokens(); layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      ctx.fillStyle = T.figPaper; ctx.fillRect(V.plot.x, V.plot.y, V.plot.w, V.plot.h);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(V.plot.x, V.plot.y, V.plot.w, V.plot.h);
      ctx.font = '13px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText(st.mode === 'iso' ? '사이클로이드 그릇 (a = H/2 = ' + (st.H / 2).toFixed(2) + ' m) · 0.4배속' : 'y는 아래쪽이 + · 0.4배속', V.plot.x, V.plot.y - 10);
      if (st.mode === 'iso') return drawIso(T);
      var O = X([0, 0]), E = X([st.L, st.H]);
      ctx.beginPath(); ctx.moveTo(V.plot.x + 4, O[1]); ctx.lineTo(V.plot.x + V.plot.w - 4, O[1]); ctx.strokeStyle = T.figLine; ctx.setLineDash([3, 4]); ctx.stroke(); ctx.setLineDash([]);
      curves.forEach(function (cu) { poly(cu.P, T[cu.col], cu.key === 'cyc' ? 3 : 2.2, cu.key === 'line' ? [7, 5] : null); });
      var U = curves[4];
      U.P.slice(1, -1).forEach(function (p) { var q = X(p); ctx.beginPath(); ctx.arc(q[0], q[1], 8, 0, 2 * Math.PI); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2; ctx.fillStyle = T.figSoftAmber; ctx.fill(); ctx.stroke(); });
      curves.forEach(function (cu) { if (cu.T || cu.exact != null) bead(posAt(cu, st.t), T[cu.col], T); });
      ctx.fillStyle = T.figInk; [O, E].forEach(function (q) { ctx.beginPath(); ctx.arc(q[0], q[1], 4, 0, 2 * Math.PI); ctx.fill(); });
      ctx.font = '13px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('출발', O[0] + 10, O[1] - 6);
      ctx.textAlign = 'right'; ctx.fillText('도착 (L, H)', E[0] - 8, E[1] + (E[1] > V.plot.y + V.plot.h - 30 ? -10 : 18));
      // 표
      var sorted = curves.slice().sort(function (p, q) { return p.time - q.time; });
      var tx = V.tab.x, ty = V.tab.y;
      ctx.textAlign = 'left'; ctx.font = '600 14px ' + T.fontBody; ctx.fillStyle = T.figInk;
      ctx.fillText('도착 시간 (빠른 순)', tx, ty);
      ctx.font = '13px ' + T.fontBody;
      sorted.forEach(function (cu, n) {
        var y = ty + 26 + n * 24, arrived = isFinite(cu.time) && st.t >= cu.time - 1e-9;
        ctx.fillStyle = T[cu.col]; ctx.fillRect(tx, y - 10, 16, 10);
        ctx.fillStyle = T.figInk; ctx.font = (n === 0 ? '600 ' : '') + '13px ' + T.fontBody;
        ctx.fillText((n + 1) + '. ' + cu.name, tx + 24, y);
        ctx.textAlign = 'right';
        ctx.fillText(!isFinite(cu.time) ? '못 감' : (arrived || st.done ? f3(cu.time) + ' s' : '…'), tx + V.tab.w, y);
        ctx.textAlign = 'left';
      });
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      var notes = ['경과 시간 ' + f3(Math.min(st.t, maxTime())) + ' s', 'L/H = ' + (st.L / st.H).toFixed(3) + (st.L / st.H > Math.PI / 2 + 1e-3 ? ' > π/2: 사이클로이드가' : ''), st.L / st.H > Math.PI / 2 + 1e-3 ? '도착점보다 더 내려갔다 올라온다' : ''];
      notes.forEach(function (s, n) { if (s) ctx.fillText(s, tx, ty + 26 + 5 * 24 + 6 + n * 18); });
      if (!st.done) { rFast.set('경주 중…'); rCyc.set('…'); rUser.set('…'); return; }
      rFast.set(sorted[0].name + ' ' + f3(sorted[0].time) + ' s');
      rCyc.set(f3(curves[3].time) + ' s (a = ' + st.cyc.a.toFixed(3) + ' m)');
      rUser.set(isFinite(U.time) ? f3(U.time) + ' s' : '출발 높이에 닿아 멈춘다');
    }
    var isoStarts = [0.02, Math.PI / 4, Math.PI / 2, 3 * Math.PI / 4];
    function drawIso(T) {
      var a = st.H / 2, w0 = Math.sqrt(G / (4 * a)), Tb = Math.PI * Math.sqrt(a / G);
      var P = []; for (var i = 0; i <= 300; i++) { var th = i / 300 * 2 * Math.PI; P.push([a * (th - Math.sin(th)), a * (1 - Math.cos(th))]); }
      poly(P, T.figBlue, 3);
      var cols = [T.figRed, T.figAmber, T.figGreen, T.figViolet];
      var tt = Math.min(st.t, Tb);
      isoStarts.forEach(function (th0, n) {
        var s0 = 4 * a * Math.cos(th0 / 2), s = s0 * Math.cos(w0 * tt), th = 2 * Math.acos(Math.max(-1, Math.min(1, s / (4 * a))));
        var start = [a * (th0 - Math.sin(th0)), a * (1 - Math.cos(th0))];
        var q0 = X(start); ctx.beginPath(); ctx.arc(q0[0], q0[1], 4, 0, 2 * Math.PI); ctx.strokeStyle = cols[n]; ctx.lineWidth = 1.5; ctx.stroke();
        bead([a * (th - Math.sin(th)), a * (1 - Math.cos(th))], cols[n], T);
      });
      var B = X([Math.PI * a, 2 * a]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(B[0], B[1] - 24); ctx.lineTo(B[0], B[1] + 4); ctx.stroke(); ctx.setLineDash([]);
      ctx.font = '13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.fillText('바닥', B[0], B[1] - 30);
      var tx = V.tab.x, ty = V.tab.y;
      ctx.textAlign = 'left'; ctx.font = '600 14px ' + T.fontBody; ctx.fillText('네 구슬의 출발 높이는 다르지만', tx, ty);
      ctx.fillText('바닥에 닿는 시간은 같다', tx, ty + 20);
      ctx.font = '13px ' + T.fontBody;
      ctx.fillText('T = π√(a/g) = ' + f3(Tb) + ' s', tx, ty + 50);
      ctx.fillText('경과 시간 ' + f3(tt) + ' s', tx, ty + 72);
      ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('호의 길이 s = 4a cos(θ/2)가', tx, ty + 100);
      ctx.fillText('s̈ = −(g/4a)s 를 따르는 단진동', tx, ty + 118);
      rFast.set('등시성: ' + f3(Tb) + ' s'); rCyc.set('a = ' + a.toFixed(3) + ' m'); rUser.set('–');
    }
    function maxTime() {
      if (st.mode === 'iso') return Math.PI * Math.sqrt(st.H / 2 / G);
      var m = 0; curves.forEach(function (cu) { if (isFinite(cu.time) && cu.time > m) m = cu.time; }); return m;
    }
    var loop = api.loop(function (dt) {
      if (st.done) { loop.pause(); return; }
      st.t += dt * SLOW;
      if (st.t >= maxTime()) { st.t = maxTime(); st.done = true; }
      draw();
    });
    function restart(go) {
      if (go || !api.reduced) { st.t = 0; st.done = false; }
      else { st.t = maxTime(); st.done = true; }
      if (!go && st.mode === 'race') { st.t = maxTime(); st.done = true; }   // 값만 바꿨을 때: 결과를 바로 보여 준다
      draw();
      if (go) loop.play();
    }

    // 꺾은선 점 끌기
    var drag = -1;
    c.style.touchAction = 'pan-y';
    function local(e) { var r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    c.addEventListener('pointerdown', function (e) {
      if (st.mode !== 'race') return;
      var m = local(e), U = curves[4];
      for (var i = 1; i < U.P.length - 1; i++) { var q = X(U.P[i]); if (Math.hypot(m[0] - q[0], m[1] - q[1]) < 22) { drag = i - 1; break; } }
      if (drag >= 0) { c.setPointerCapture(e.pointerId); c.style.touchAction = 'none'; e.preventDefault(); }
    });
    c.addEventListener('pointermove', function (e) {
      if (drag < 0) return;
      var m = local(e), x = (m[0] - V.ox) / V.s / st.L, y = (m[1] - V.oy) / V.s / st.H;
      var lo = drag === 0 ? 0.01 : st.user[drag - 1][0] + 0.01, hi = drag === st.user.length - 1 ? 0.99 : st.user[drag + 1][0] - 0.01;
      st.user[drag] = [Math.min(Math.max(x, lo), hi), Math.min(Math.max(y, -0.2), 1.8)];
      rebuild(); st.t = maxTime(); st.done = true; draw();
    });
    function end() { drag = -1; c.style.touchAction = 'pan-y'; }
    c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);

    rebuild();
    api.onResize(draw);
    if (api.reduced) { st.t = maxTime(); st.done = true; draw(); }
    else { draw(); loop.play(); }
  },
});
