/* 해양학 5 ⑨·⑩·⑪: 나란한 등심선의 해안으로 다가오는 파 — 천수 효과, 굴절, 쇄파 */
Sims.register('mj-wave-shoaling-refraction', {
  title: '해안으로 다가오는 파 — 짧아지고, 돌아서고, 부서진다',
  caption: '위 칸은 나란한 등심선의 가상 해안을 위에서 본 모습이다(왼쪽이 바다, 오른쪽이 해안). 아래 칸은 수심에 따른 파고·파장·입사각이다. 아래 칸을 끌거나 「읽는 수심」을 움직여 값을 읽어 보자. 주기가 그대로인 채 파장이 짧아지며 파봉이 해안선에 나란해진다. 분산 관계와 스넬 법칙, 에너지 흐름의 보존(H = Ks·Kr·H₀)으로 셈했고, H = 0.78h 에 닿으면 부서지는 것으로 보아 그 안쪽은 셈하지 않는다. 바닥 마찰·반사·흐름은 없고 바닥은 고른 경사이다. 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var g = 9.81, GAM = 0.78, RAD = Math.PI / 180;
    var st = { H0: 1.5, T: 9, a0: 30, n: 30, h: 10, t: 0 };
    var W = null, moving = !api.reduced;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.95 : 0.98; }, label: '위 칸은 파봉과 파선의 평면도, 아래 칸은 수심에 따른 파고와 파장과 입사각' });
    var ctx = cv.ctx;
    var rL = api.readout('읽는 수심의 파장'), rA = api.readout('입사각'), rK = api.readout('Ks · Kr'), rH = api.readout('파고'), rB = api.readout('쇄파 수심 · 파고'), rBs = api.readout('천해 어림으로는'), rX = api.readout('이리바렌 수 ξ₀');

    function at(h) {                    // 본문의 식 그대로
      var w = 2 * Math.PI / st.T, y0 = w * w * h / g, y = y0 / Math.sqrt(Math.tanh(y0)), i, c0 = g * st.T / (2 * Math.PI);
      for (i = 0; i < 8; i++) { var ch = Math.cosh(Math.min(y, 300)); y -= (y * Math.tanh(y) - y0) / (Math.tanh(y) + y / (ch * ch)); }
      var k = y / h, c = w / k, n = y > 150 ? 0.5 : 0.5 * (1 + 2 * y / Math.sinh(2 * y)), sa = Math.sin(st.a0 * RAD) * c / c0, ca = Math.sqrt(1 - sa * sa);
      var Ks = Math.sqrt(c0 / (2 * n * c)), Kr = Math.sqrt(Math.cos(st.a0 * RAD) / ca);
      return { h: h, k: k, lam: 2 * Math.PI / k, c: c, a: Math.asin(sa) / RAD, ca: ca, sa: sa, Ks: Ks, Kr: Kr, H: Ks * Kr * st.H0 };
    }
    function solve() {
      var l0 = g * st.T * st.T / (2 * Math.PI), lo = 0.05, hi = l0;
      for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (at(m).H > GAM * m) lo = m; else hi = m; }   // H − 0.78h 는 깊은 쪽에서 음
      var hb = (lo + hi) / 2, c0 = g * st.T / (2 * Math.PI), xi = 1 / st.n / Math.sqrt(st.H0 / l0);
      W = { l0: l0, hb: hb, Hb: GAM * hb, hs: Math.pow(st.H0 * st.H0 * c0 / (2 * GAM * GAM * Math.sqrt(g)), 0.4), xi: xi, type: xi < 0.5 ? '붕괴형' : xi < 3 ? '권파형' : '쇄기형', X: Math.max(6 * l0, 2 * hb * st.n) };   // 왼쪽 끝은 언제나 쇄파 수심의 두 배보다 깊게
      // 평면도: 해안에서 X 만큼 떨어진 왼쪽 끝부터 위상과 파선을 쌓는다
      var M = 700, dx = W.X / M, ph = [0], ys = [0], xs = [0], p = at(W.X / st.n); W.ky = p.k * p.sa;
      for (i = 1; i <= M; i++) {
        var x = i * dx, h = Math.max((W.X - x) / st.n, 0.15), q = at(Math.max((W.X - x + dx / 2) / st.n, 0.15));
        ph.push(ph[i - 1] + q.k * q.ca * dx); ys.push(ys[i - 1] + q.sa / q.ca * dx); xs.push(x);
        if (h <= 0.15) break;
      }
      W.ph = ph; W.ys = ys; W.xs = xs; W.xb = W.X - hb * st.n;
    }
    function read() {
      var p = at(st.h), inS = st.h < W.hb;
      rL.set(p.lam.toFixed(1) + ' m'); rA.set(p.a.toFixed(1) + '°');
      rK.set(inS ? '쇄파대 안' : p.Ks.toFixed(2) + ' × ' + p.Kr.toFixed(2)); rH.set(inS ? '쇄파대 — 셈하지 않음' : p.H.toFixed(2) + ' m');
      rB.set(W.hb.toFixed(1) + ' m · ' + W.Hb.toFixed(1) + ' m');
      rBs.set(st.a0 === 0 ? W.hs.toFixed(1) + ' m · ' + (GAM * W.hs).toFixed(1) + ' m' : '곧게 들 때(0°)만');
      rX.set(W.xi.toFixed(2) + ' → ' + W.type);
    }
    function interp(A, B, v) { var lo = 0, hi = A.length - 1; if (v < A[0] || v > A[hi]) return null; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (A[m] <= v) lo = m; else hi = m; } return B[lo] + (B[hi] - B[lo]) * (v - A[lo]) / (A[hi] - A[lo] || 1); }
    function geo() {
      var w = cv.w, h = cv.h, nar = w < 560, L = 46, R = w - 12, p = { L: L, R: R, pl: 10, pt: 24, pb: nar ? h * 0.27 : h * 0.36 };
      var t0 = p.pb + 62, av = h - 38 - t0, gap = 30;
      p.A = [t0, t0 + (av - 2 * gap) * 0.46]; p.B = [p.A[1] + gap, p.A[1] + gap + (av - 2 * gap) * 0.27]; p.C = [p.B[1] + gap, h - 38];
      p.h1 = Math.max(W.l0 * 0.7, 65);   /* 읽는 수심의 끝값 60 m 가 칸 안에 들도록 */ p.h0 = 0.5; return p;
    }
    function X(G, h) { return G.L + (G.R - G.L) * Math.log(G.h1 / h) / Math.log(G.h1 / G.h0); }
    function draw() {
      if (!W) return;
      var T = api.tokens(), G = geo(), i, n, y, x, f11 = '11px ' + T.fontBody, b12 = '600 12px ' + T.fontBody;
      ctx.clearRect(0, 0, cv.w, cv.h);
      // ── 평면도(가로세로 같은 축척)
      var L = G.pl, R = G.R, land = 26, sc = (R - L - land) / W.X, Hp = G.pb - G.pt, Ym = Hp / sc;
      ctx.fillStyle = T.figInk; ctx.font = b12; ctx.textAlign = 'left'; ctx.fillText('위에서 본 모습 (실선 파봉, 화살표 파선)', L, 15);
      ctx.save(); ctx.beginPath(); ctx.rect(L, G.pt, R - L, Hp); ctx.clip();
      ctx.fillStyle = T.figSoftBlue; ctx.fillRect(L, G.pt, R - L, Hp); ctx.fillStyle = T.figSoftAmber; ctx.fillRect(R - land, G.pt, land, Hp);
      var xb = L + W.xb * sc;
      ctx.fillStyle = T.figPanel; ctx.fillRect(xb, G.pt, R - land - xb, Hp);
      ctx.setLineDash([2, 4]); ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.3;          // 등심선
      var hL = W.X / st.n; [0.8, 0.6, 0.4, 0.2].forEach(function (q) { var xx = R - land - q * (R - L - land); if (xx < xb) { ctx.beginPath(); ctx.moveTo(xx, G.pt); ctx.lineTo(xx, G.pb); ctx.stroke(); } });
      ctx.setLineDash([]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(R - land, G.pt); ctx.lineTo(R - land, G.pb); ctx.stroke();
      var om = 2 * Math.PI / st.T * st.t, pMax = W.ph[W.ph.length - 1] + W.ky * Ym;
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.8;                                   // 파봉: φ(x) + ky·y − ωt = 2πn
      for (n = Math.floor(-om / 2 / Math.PI) - 1; 2 * Math.PI * n + om <= pMax; n++) {
        ctx.beginPath(); var on = false;
        for (i = 0; i <= 50; i++) { y = Ym * i / 50; x = interp(W.ph, W.xs, 2 * Math.PI * n + om - W.ky * y); if (x == null || x > W.xb) { on = false; continue; } if (on) ctx.lineTo(L + x * sc, G.pt + y * sc); else { ctx.moveTo(L + x * sc, G.pt + y * sc); on = true; } }
        ctx.stroke();
      }
      ctx.strokeStyle = T.figRed; ctx.fillStyle = T.figRed; ctx.lineWidth = 1.5;           // 파선
      var yEnd = interp(W.xs, W.ys, Math.max(W.xb, 0)) || 0, gp = Ym / 4;
      for (var s0 = gp * 0.5 - Math.ceil(yEnd / gp) * gp; s0 < Ym; s0 += gp) {
        ctx.beginPath(); var px = 0, py = 0, qx = 0, qy = 0, go = false;
        for (i = 0; i < W.xs.length && W.xs[i] <= W.xb; i += 4) { qx = px; qy = py; px = L + W.xs[i] * sc; py = G.pt + (s0 + W.ys[i]) * sc; if (go) ctx.lineTo(px, py); else { ctx.moveTo(px, py); go = true; } }
        ctx.stroke();
        if (go) { var an = Math.atan2(py - qy, px - qx); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 9 * Math.cos(an - 0.4), py - 9 * Math.sin(an - 0.4)); ctx.lineTo(px - 9 * Math.cos(an + 0.4), py - 9 * Math.sin(an + 0.4)); ctx.closePath(); ctx.fill(); }
      }
      if (R - land - xb > 42) { ctx.fillStyle = T.figInk; ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('쇄파대', (xb + R - land) / 2, G.pt + Hp / 2); }
      var xr = R - land - st.h * st.n * sc;
      if (xr >= L) { ctx.strokeStyle = T.figInk; ctx.setLineDash([7, 4]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(xr, G.pt); ctx.lineTo(xr, G.pb); ctx.stroke(); ctx.setLineDash([]); }
      ctx.restore();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, G.pt, R - L, Hp);
      ctx.font = f11; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.fillText('왼쪽 끝 수심 ' + hL.toFixed(hL < 10 ? 1 : 0) + ' m', L, G.pb + 15);
      ctx.textAlign = 'right'; ctx.fillText('해안선', R, G.pb + 15); ctx.textAlign = 'center'; ctx.fillText('가로 ' + (W.X < 1000 ? W.X.toFixed(0) + ' m' : (W.X / 1000).toFixed(1) + ' km'), (L + R) / 2, G.pb + 15);
      // ── 아래 세 칸(가로축 수심)
      var top = Math.max(W.Hb, st.H0) * 1.35, P = [], hs = [];
      for (i = 0; i <= 240; i++) hs.push(G.h1 * Math.pow(G.h0 / G.h1, i / 240)); P = hs.map(at);
      panel(G.A, '파고 H (m)', top, pickStep(top, 3), function (p) { return p.H; }, T.figRed, true, 0);
      panel(G.B, '파장 λ (m)', W.l0 * 1.15, pickStep(W.l0 * 1.15, 2), function (p) { return p.lam; }, T.figGreen, false, 0);
      panel(G.C, '입사각 α (°)', Math.max(st.a0 * 1.2, 10), pickStep(Math.max(st.a0 * 1.2, 10), 2), function (p) { return p.a; }, T.figViolet, false, 0);
      ctx.fillStyle = T.figMuted; ctx.font = f11; ctx.textAlign = 'center';
      [200, 100, 50, 20, 10, 5, 2, 1, 0.5].forEach(function (q) { if (q <= G.h1) ctx.fillText(String(q), X(G, q), G.C[1] + 14); });
      ctx.fillStyle = T.figInk; ctx.fillText('수심 h (m, 로그 눈금, 오른쪽이 얕은 곳)', (G.L + G.R) / 2, G.C[1] + 30);
      function pickStep(v, k) { var q = v / k, e = Math.pow(10, Math.floor(Math.log10(q))), r = q / e; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * e; }
      function panel(b, name, mx, step, fn, col, br) {
        var Yv = function (v) { return b[1] - v / mx * (b[1] - b[0]); }, xB = X(G, W.hb), v;
        ctx.fillStyle = T.figPanel; ctx.fillRect(G.L, b[0], G.R - G.L, b[1] - b[0]);
        ctx.fillStyle = T.figSoftAmber; ctx.fillRect(xB, b[0], G.R - xB, b[1] - b[0]);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(G.L, b[0], G.R - G.L, b[1] - b[0]);
        ctx.font = b12; ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText(name, G.L, b[0] - 7); ctx.font = f11;
        for (v = 0; v <= mx * 1.0001; v += step) { ctx.globalAlpha = 0.4; ctx.beginPath(); ctx.moveTo(G.L, Yv(v)); ctx.lineTo(G.R, Yv(v)); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText(String(+v.toFixed(2)), G.L - 5, Yv(v) + 4); }
        ctx.save(); ctx.beginPath(); ctx.rect(G.L, b[0], G.R - G.L, b[1] - b[0]); ctx.clip();
        if (br) { ctx.beginPath(); hs.forEach(function (q, j) { var a = X(G, q), c = Yv(GAM * q); if (j) ctx.lineTo(a, c); else ctx.moveTo(a, c); }); ctx.setLineDash([6, 4]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.stroke(); ctx.setLineDash([]); }
        ctx.beginPath(); var on = false; P.forEach(function (q) { if (br && q.h < W.hb) return; if (on) ctx.lineTo(X(G, q.h), Yv(fn(q))); else { ctx.moveTo(X(G, q.h), Yv(fn(q))); on = true; } });
        if (br) ctx.lineTo(xB, Yv(W.Hb));
        ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
        if (br) {
          ctx.fillStyle = T.figInk; ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'left'; if (G.R - xB > 44) ctx.fillText('쇄파대', xB + 7, b[1] - 9);
          ctx.beginPath(); ctx.arc(xB, Yv(W.Hb), 4.5, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.font = f11; ctx.fillText('파선: 0.78h', G.R - 6, b[0] + 14);
        }
        var xr2 = X(G, st.h); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.setLineDash([7, 4]); ctx.beginPath(); ctx.moveTo(xr2, b[0]); ctx.lineTo(xr2, b[1]); ctx.stroke(); ctx.setLineDash([]);
        if (!(br && st.h < W.hb)) { ctx.beginPath(); ctx.arc(xr2, Yv(fn(at(st.h))), 4, 0, 7); ctx.fillStyle = T.figInk; ctx.fill(); }
      }
    }
    var ready = false;
    function update() { if (!ready) return; solve(); read(); draw(); }
    var id = 'mj-wave-shoaling-refraction-';
    api.slider({ id: id + 'h0', label: '심해 파고 H₀', min: 0.5, max: 4, step: 0.1, value: st.H0, format: function (v) { return v.toFixed(1) + ' m'; }, onInput: function (v) { st.H0 = v; update(); } });
    api.slider({ id: id + 't', label: '주기 T', min: 5, max: 18, step: 0.5, value: st.T, format: function (v) { return v.toFixed(1) + ' s'; }, onInput: function (v) { st.T = v; update(); } });
    api.slider({ id: id + 'a0', label: '심해 입사각 α₀', min: 0, max: 70, step: 1, value: st.a0, format: function (v) { return v + '°'; }, onInput: function (v) { st.a0 = v; update(); } });
    api.slider({ id: id + 'n', label: '해저 경사', min: -100, max: -10, step: 1, value: -st.n, format: function (v) { return '1/' + (-v); }, onInput: function (v) { st.n = -v; update(); } });
    var sh = api.slider({ id: id + 'h', label: '읽는 수심 h', min: 1, max: 60, step: 0.1, value: st.h, format: function (v) { return v.toFixed(1) + ' m'; }, onInput: function (v) { st.h = v; update(); } });
    var loop = api.loop(function (dt) { st.t += dt * 2.5; if (st.t > 1e4) st.t -= Math.floor(st.t / st.T) * st.T; draw(); });
    var bt = api.button(moving ? '멈추기' : '움직이기', function (b) { moving = !moving; b.textContent = moving ? '멈추기' : '움직이기'; if (moving) loop.play(); else loop.pause(); });
    if (!moving) loop.pause();
    var c = cv.canvas, drag = false; c.style.touchAction = 'pan-y';
    function pick(e) { var r = c.getBoundingClientRect(), G = geo(), x = e.clientX - r.left, v = G.h1 * Math.pow(G.h0 / G.h1, (x - G.L) / (G.R - G.L)); sh.set(Math.max(1, Math.min(60, v)).toFixed(1)); }
    c.addEventListener('pointerdown', function (e) { if (e.clientY - c.getBoundingClientRect().top < geo().pb + 30) return; drag = true; try { c.setPointerCapture(e.pointerId); } catch (er) { /* 무시 */ } pick(e); });
    c.addEventListener('pointermove', function (e) { if (drag) pick(e); });
    ['pointerup', 'pointercancel'].forEach(function (v) { c.addEventListener(v, function () { drag = false; }); });
    api.onResize(draw); ready = true; update();
  },
});
