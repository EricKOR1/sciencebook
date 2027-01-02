/* 해양학 9 ⑧: 가라앉는 해저가 보상 심도를 지나며 만드는 코어 */
Sims.register('mj-sinking-seafloor-core', {
  title: '가라앉는 해저와 코어 — 바닥이 보상 심도를 지날 때',
  caption: '해저의 나이와 옛 보상 심도를 바꾸면, 왼쪽 그래프에서 해저의 경로가 보상 심도를 지나는 때마다 오른쪽 코어의 퇴적물이 바뀐다. 그래프를 좌우로 끌거나 「쌓기」를 눌러 코어가 아래에서 위로 쌓이는 차례를 보자. 바닥이 보상 심도보다 얕으면 연니(벽돌 무늬), 깊으면 점토(가로줄 무늬)가 쌓인다. ' +
    '깊이는 2500 + 350√나이 (m, 나이는 백만 년)이고, 무게를 켜면 바닥이 퇴적물 두께의 0.70 배만큼 얕아져 보상 심도를 늦게 지나거나 끝내 지나지 않는다. 보상 심도는 3400만 년 전에 한 번만 바뀐다고 두었고, 퇴적물의 다져짐, 이미 쌓인 탄산염의 용해, 8000만 년에 가까운 해저가 식보다 얕아지는 것은 넣지 않았다. 가상의 바다이다.',
  init: function (api) {
    var ID = 'mj-sinking-seafloor-core', DT = 0.01, T0 = 34;
    var st = { A: 50, c1: 3.8, c2: 4.7, so: 20, sc: 1, load: false, view: 0 }, R = null, playing = false, ready = false;
    function calc() {
      var n = Math.round(st.A / DT), i, h = 0, L = [], P = [], ch = [], cur = null;
      for (i = 0; i <= n; i++) {                     // i·DT = 나이, T = 몇 백만 년 전
        var age = i * DT, T = st.A - age, d = 2500 + 350 * Math.sqrt(age) - (st.load ? 0.7 * h : 0), c = (T > T0 + 1e-9 ? st.c1 : st.c2) * 1000;
        var k = d < c ? 'o' : 'c';
        if (k !== cur) { if (cur) ch.push({ T: T, age: age, d: d, to: k }); L.push({ k: k, T1: T, T2: T, b: h, t: h }); cur = k; }
        P.push([T, d, h, k]);
        if (i < n) h += (k === 'o' ? st.so : st.sc) * DT;
        var q = L[L.length - 1]; q.t = h; q.T2 = Math.max(0, T - DT);
      }
      R = { P: P, L: L, ch: ch };
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.0 : 0.66; }, label: '왼쪽은 시간에 따른 해저의 깊이와 보상 심도(오른쪽 끝이 지금, 아래로 깊다), 오른쪽은 그 바닥에 쌓이는 코어의 주상도' }), ctx = cv.ctx;
    var rT = api.readout('보는 때 '), rD = api.readout('그때의 나이와 깊이 '), rK = api.readout('쌓이는 것 '), rH = api.readout('코어의 두께 '), rC = api.readout('퇴적물이 바뀐 때 ');
    var km = function (v) { return v.toFixed(1) + ' km'; }, mm = function (v) { return v + ' m/백만 년'; };
    function up() { if (!ready) return; if (st.view > st.A) st.view = st.A; calc(); draw(); }
    api.slider({ id: ID + '-age', label: '지금 해저의 나이', min: 10, max: 80, step: 1, value: st.A, format: function (v) { return v + ' 백만 년'; }, onInput: function (v) { st.A = v; up(); } });
    api.slider({ id: ID + '-c1', label: '처음의 보상 심도', min: 3, max: 4.5, step: 0.1, value: st.c1, format: km, onInput: function (v) { st.c1 = v; up(); } });
    api.slider({ id: ID + '-c2', label: '3400만 년 전 이후', min: 4, max: 5, step: 0.1, value: st.c2, format: km, onInput: function (v) { st.c2 = v; up(); } });
    api.slider({ id: ID + '-so', label: '연니의 퇴적 속도', min: 5, max: 30, step: 1, value: st.so, format: mm, onInput: function (v) { st.so = v; up(); } });
    api.slider({ id: ID + '-sc', label: '점토의 퇴적 속도', min: 0.5, max: 3, step: 0.5, value: st.sc, format: mm, onInput: function (v) { st.sc = v; up(); } });
    var g = api.group();
    var pb = api.button('쌓기', function () { if (playing) { stop(); return; } if (st.view <= 0) st.view = st.A; playing = true; pb.textContent = '멈춤'; loop.play(); }, { primary: true, parent: g });
    api.button('지금으로', function () { stop(); st.view = 0; draw(); }, { parent: g });
    api.button('퇴적물의 무게', function (e) { st.load = !st.load; e.setAttribute('aria-pressed', st.load ? 'true' : 'false'); up(); }, { toggle: true, parent: g });
    function stop() { playing = false; pb.textContent = '쌓기'; loop.pause(); }
    var loop = api.loop(function (dt) { if (!playing || !(dt > 0)) return; st.view = Math.max(0, st.view - dt * st.A / 7); if (st.view <= 0) stop(); draw(); });
    loop.pause();
    var G = null;
    function brick(x, y, w, h, T) {
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = T.figSoftAmber; ctx.fillRect(x, y, w, h); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1; ctx.beginPath();
      for (var r = 0, yy = y + h; yy > y - 8; yy -= 8, r++) { ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); for (var q = x + (r % 2 ? 5 : 12); q < x + w; q += 14) { ctx.moveTo(q, yy); ctx.lineTo(q, yy - 8); } }
      ctx.stroke(); ctx.restore();
    }
    function lines(x, y, w, h, T) {
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = T.figSoftRed; ctx.fillRect(x, y, w, h); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.2; ctx.beginPath();
      for (var yy = y + h - 2; yy > y; yy -= 4) { ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); } ctx.stroke(); ctx.restore();
    }
    function draw() {
      if (!R) return;
      var T = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, i;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function tx(s, x, y, al, b, col) { ctx.font = (b ? '600 12px ' : '11px ') + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, c, lw, d) { ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
      G = sm ? { x: 42, y: 30, w: w - 54, h: h * 0.44 - 30 } : { x: 50, y: 30, w: w * 0.6 - 50, h: h - 84 };
      var C = sm ? { x: 42, y: h * 0.44 + 92, w: 84, h: h - h * 0.44 - 122 } : { x: w * 0.6 + 40, y: 52, w: 86, h: h - 92 };
      var X = function (t) { return G.x + (1 - t / st.A) * G.w; }, Y = function (d) { return G.y + (d - 2000) / 4000 * G.h; }; G.inv = function (x) { return (1 - (x - G.x) / G.w) * st.A; };
      // 시간–깊이 그래프
      ctx.fillStyle = T.figPanel; ctx.fillRect(G.x, G.y, G.w, G.h);
      tx('해저의 경로와 보상 심도 — 깊이 (km, 아래로 깊다)', G.x - 30, 14, 'left', true);
      for (i = 2; i <= 6; i++) { ln(G.x, Y(i * 1000), G.x + G.w, Y(i * 1000), T.figLine, 0.5); tx(String(i), G.x - 7, Y(i * 1000), 'right', false, T.figMuted); }
      var step = st.A > 45 ? 20 : st.A > 20 ? 10 : 5; for (i = 0; i <= st.A; i += step) { ln(X(i), G.y + G.h, X(i), G.y + G.h + 4, T.figLine, 1); tx(String(i), X(i), G.y + G.h + 13, 'center', false, T.figMuted); }
      tx('시간 (백만 년 전) — 오른쪽 끝이 지금', G.x + G.w / 2, G.y + G.h + 31, 'center');
      // 쌓이는 퇴적물 띠
      var iv = Math.round((st.A - st.view) / DT), N = Math.min(iv, R.P.length - 1);
      R.L.forEach(function (q) {
        var a = Math.round((st.A - q.T1) / DT), b = Math.min(N, Math.round((st.A - q.T2) / DT)); if (b <= a) return;
        var s = Math.max(1, Math.floor((b - a) / 120)), pts = []; for (var j = a; j < b; j += s) pts.push(R.P[j]); pts.push(R.P[b]);
        ctx.save(); ctx.beginPath(); pts.forEach(function (p, j) { var x = X(p[0]), y = Y(p[1]); if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); for (j = pts.length - 1; j >= 0; j--) ctx.lineTo(X(pts[j][0]), Y(pts[j][1]) + 12); ctx.closePath(); ctx.clip();
        var x0 = X(pts[0][0]), x1 = X(pts[pts.length - 1][0]), y0 = Y(pts[0][1]) - 4, y1 = Y(pts[pts.length - 1][1]) + 16; (q.k === 'o' ? brick : lines)(x0, Math.min(y0, y1), x1 - x0, Math.abs(y1 - y0) + 4, T); ctx.restore();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, Y(pts[0][1])); pts.forEach(function (p) { ctx.lineTo(X(p[0]), Y(p[1]) + 12); }); ctx.lineTo(x1, Y(pts[pts.length - 1][1])); ctx.stroke();
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); for (i = 0; i < R.P.length; i += 5) { var p = R.P[i]; if (i) ctx.lineTo(X(p[0]), Y(p[1])); else ctx.moveTo(X(p[0]), Y(p[1])); } ctx.stroke();
      if (st.A > T0) { ln(G.x, Y(st.c1 * 1000), X(T0), Y(st.c1 * 1000), T.figBlue, 3.5); ln(X(T0), Y(st.c1 * 1000), X(T0), Y(st.c2 * 1000), T.figBlue, 3.5); }
      ln(X(Math.min(T0, st.A)), Y(st.c2 * 1000), G.x + G.w, Y(st.c2 * 1000), T.figBlue, 3.5);
      tx('굵은 선: 보상 심도', G.x + 8, G.y + G.h - 14, 'left', true); tx('해저의 경로', X(st.A * 0.93) + 10, Y(2500 + 350 * Math.sqrt(st.A * 0.07)) - 10, 'left', true);
      function dot(x, y) { ctx.beginPath(); ctx.arc(x, y, 5, 0, 6.2832); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.stroke(); }
      R.ch.forEach(function (c) { if (c.T >= st.view - 1e-6) dot(X(c.T), Y(c.d)); });
      ln(X(st.view), G.y, X(st.view), G.y + G.h, T.figInk, 1.5, [4, 3]);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(G.x, G.y, G.w, G.h);
      // 주상도: 얇은 층은 최소 두께로
      var Ls = R.L.map(function (q) { var b = Math.min(N, Math.round((st.A - q.T2) / DT)), a = Math.round((st.A - q.T1) / DT); return b > a ? { k: q.k, T1: q.T1, T2: Math.max(q.T2, st.view), m: R.P[b][2] - R.P[a][2], full: q.t - q.b } : null; });
      var tot = R.L.reduce(function (s, q) { return s + q.t - q.b; }, 0), mn = 20, av = C.h - mn * R.L.length, yb = C.y + C.h;
      tx('그 자리의 코어', C.x, C.y - 30, 'left', true); tx('(위가 젊다. 얇은 층은 늘려 그린다)', C.x, C.y - 14, 'left', false, T.figMuted);
      ln(C.x - 8, yb, C.x + C.w + 8, yb, T.figInk, 3);
      Ls.forEach(function (q) {
        if (!q) return; var hh = mn * Math.min(1, q.m / q.full) + av * q.m / tot; yb -= hh; (q.k === 'o' ? brick : lines)(C.x, yb, C.w, hh, T); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(C.x, yb, C.w, hh);
        if (hh > 12) tx((q.k === 'o' ? '연니 ' : '점토 ') + q.m.toFixed(q.m < 99.5 ? 1 : 0) + ' m', C.x + C.w + 10, yb + hh / 2, 'left', true);
        if (q.T2 > st.view + 1e-6) { ln(C.x + C.w, yb, C.x + C.w + 96, yb, T.figMuted, 0.8, [3, 3]); tx(q.T2.toFixed(1), C.x + C.w + 100, yb, 'left', false); }
      });
      tx(sm ? '경계의 수: 백만 년 전' : '경계의 수: 바뀐 때(백만 년 전)', C.x, C.y + C.h + 15, 'left', false, T.figMuted);
      var v = R.P[N];
      rT.set(st.view < 0.005 ? '지금' : st.view.toFixed(1) + ' 백만 년 전'); rD.set((st.A - v[0]).toFixed(1) + ' 백만 년 · ' + Math.round(v[1]) + ' m'); rK.set(v[3] === 'o' ? '연니' : '점토'); rH.set(v[2].toFixed(0) + ' m');
      var s = R.ch.filter(function (c) { return c.T >= st.view - 1e-6; }).map(function (c) { return c.T.toFixed(1) + (c.to === 'c' ? ' 연니 → 점토' : ' 점토 → 연니'); }).join(', '); rC.set(s ? s + ' (백만 년 전)' : '없음');
    }
    var c = cv.canvas, drag = false; c.style.touchAction = 'pan-y'; c.style.cursor = 'ew-resize';
    function mv(e) { if (!drag) return; var r = c.getBoundingClientRect(); st.view = Math.max(0, Math.min(st.A, Math.round(G.inv((e.clientX - r.left) * cv.w / r.width) * 10) / 10)); draw(); }
    c.addEventListener('pointerdown', function (e) { var r = c.getBoundingClientRect(), x = (e.clientX - r.left) * cv.w / r.width, y = (e.clientY - r.top) * cv.h / r.height; if (x < G.x - 10 || x > G.x + G.w + 10 || y > G.y + G.h + 10) return; if (playing) stop(); drag = true; try { c.setPointerCapture(e.pointerId); } catch (q) { /* 무시 */ } mv(e); });
    c.addEventListener('pointermove', mv); ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { drag = false; }); });
    ready = true; calc(); api.onResize(draw); draw();
  },
});
