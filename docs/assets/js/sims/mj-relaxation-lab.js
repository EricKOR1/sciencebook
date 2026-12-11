/* 전자기학 2 전위를 구하는 방법: 이완법 실험실 — 야코비·가우스–자이델·SOR 로 라플라스 방정식 풀기 */
Sims.register('mj-relaxation-lab', {
  title: '이완법 실험실 — 이웃의 평균을 되풀이하기',
  caption: '준비된 예를 고르거나, 도구(선분·사각형·원)를 고른 뒤 격자 위를 끌어 전극을 그리고 전위를 정하자(바깥 테두리는 0 V). 방법을 고르고 "한 번 반복" 또는 "계속 반복"을 누르면 각 격자점을 이웃 네 점의 평균으로 고쳐 쓴다(SOR 은 그 변화량에 ω 를 곱한다). "최대 변화" 그래프는 한 번 훑을 때의 최대 변화(잔차, 로그 눈금)를, "관찰 점의 값" 그래프는 관찰 점(빨간 십자, "관찰 점" 도구로 옮긴다)의 값이 반복에 따라 변하는 모습을 보여 준다. "세 격자 비교"는 같은 배치를 N = 16, 32, 64 칸 격자에서 끝까지 풀어 관찰 점의 값을 나란히 보여 주므로, 격자 간격 h 를 절반으로 할 때 차이가 약 4분의 1 로 줄어드는(오차 ∝ h²) 것을 확인할 수 있다. 정사각형 상자의 한 변을 a 로 잡았고, 전극은 격자점에 맞춰 그려진다.',
  init: function (api) {
    var st = { N: 64, method: 'sor', omega: 1.9, tool: 'probe', Vset: 100, arrows: false, running: false, preset: 'box',
      it: 0, res: [], hist: [], probe: [0.5, 0.75], shapes: [], cmp: null };
    var V, fixed, fval;

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.0 : 0.6; }, label: '격자 위 전위의 색 지도와 등전위선, 잔차와 관찰 점의 값 그래프' });
    var ctx = cv.ctx, c = cv.canvas;
    c.style.touchAction = 'none';
    var rIt = api.readout('반복 횟수 ');
    var rRes = api.readout('최대 변화 ');
    var rP = api.readout('관찰 점 ');
    var rCmp = api.readout('세 격자 비교 ');

    var PRESETS = [['box', '한 벽만 100 V 인 상자'], ['cyl', '균일한 장 속 도체 원통'], ['tip', '뾰족한 전극']];
    var g0 = api.group();
    var pb = PRESETS.map(function (p) { return api.button(p[1], function () { loadPreset(p[0]); }, { toggle: true, pressed: p[0] === st.preset, parent: g0 }); });
    var g1 = api.group();
    var METHODS = [['jacobi', '야코비'], ['gs', '가우스–자이델'], ['sor', 'SOR']];
    var mbs = METHODS.map(function (m) { return api.button(m[1], function () { st.method = m[0]; sync(); }, { toggle: true, pressed: m[0] === st.method, parent: g1 }); });
    var NS = [16, 32, 64];
    var nbs = NS.map(function (n) { return api.button('N = ' + n, function () { st.N = n; rebuild(); }, { toggle: true, pressed: n === st.N, parent: g1 }); });
    var g2 = api.group();
    api.button('한 번 반복', function () { stop(); sweep(); draw(); }, { parent: g2 });
    var bRun = api.button('계속 반복', function () { if (st.running) stop(); else { st.running = true; loop.play(); sync(); } }, { primary: true, parent: g2 });
    api.button('처음 값(0)으로', function () { stop(); reset(); draw(); }, { parent: g2 });
    var bArr = api.button('전기장 화살표', function () { st.arrows = !st.arrows; sync(); draw(); }, { toggle: true, pressed: false, parent: g2 });
    api.button('세 격자 비교', function () { stop(); compare(); draw(); }, { parent: g2 });
    var g3 = api.group();
    var TOOLS = [['probe', '관찰 점'], ['line', '선분 전극'], ['rect', '사각형 전극'], ['circle', '원 전극'], ['clear', '전극 모두 지우기']];
    var tbs = TOOLS.map(function (t) {
      return api.button(t[1], function () {
        if (t[0] === 'clear') { st.shapes = []; st.preset = 'none'; stop(); rebuild(); return; }
        st.tool = t[0]; sync();
      }, { toggle: t[0] !== 'clear', pressed: t[0] === st.tool, parent: g3 });
    });
    var slOm = api.slider({ id: 'mj-relaxation-lab-omega', label: 'SOR 의 ω', min: 1.0, max: 1.99, step: 0.01, value: st.omega,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.omega = v; } });
    var slV = api.slider({ id: 'mj-relaxation-lab-v', label: '새 전극의 전위 (V)', min: -100, max: 100, step: 10, value: st.Vset,
      format: function (v) { return String(v).replace('-', '−'); }, onInput: function (v) { st.Vset = v; } });

    function sync() {
      pb.forEach(function (b, i) { b.setAttribute('aria-pressed', PRESETS[i][0] === st.preset ? 'true' : 'false'); });
      mbs.forEach(function (b, i) { b.setAttribute('aria-pressed', METHODS[i][0] === st.method ? 'true' : 'false'); });
      nbs.forEach(function (b, i) { b.setAttribute('aria-pressed', NS[i] === st.N ? 'true' : 'false'); });
      tbs.forEach(function (b, i) { if (TOOLS[i][0] !== 'clear') b.setAttribute('aria-pressed', TOOLS[i][0] === st.tool ? 'true' : 'false'); });
      bArr.setAttribute('aria-pressed', st.arrows ? 'true' : 'false');
      bRun.textContent = st.running ? '멈춤' : '계속 반복';
      slOm.input.disabled = st.method !== 'sor';
    }
    function stop() { st.running = false; loop.pause(); sync(); }

    /* ── 격자 만들기: 도형 목록(상자 좌표 0~1)을 격자에 칠한다 ── */
    function presetShapes(p) {
      if (p === 'box') return [{ t: 'wall', side: 'top', v: 100 }];
      if (p === 'cyl') return [{ t: 'line', x1: 0.12, y1: 0.08, x2: 0.12, y2: 0.92, v: 100 }, { t: 'line', x1: 0.88, y1: 0.08, x2: 0.88, y2: 0.92, v: -100 },
        { t: 'circle', x: 0.5, y: 0.5, r: 0.12, v: 0 }];
      if (p === 'tip') return [{ t: 'line', x1: 0.5, y1: 0, x2: 0.5, y2: 0.45, v: 100 }, { t: 'wall', side: 'top', v: 0 }];
      return [];
    }
    function paint(N, Varr, fx, fv, shapes) {
      var n1 = N + 1, i, j;
      for (i = 0; i < n1 * n1; i++) { Varr[i] = 0; fx[i] = 0; fv[i] = 0; }
      for (i = 0; i <= N; i++) { [[i, 0], [i, N], [0, i], [N, i]].forEach(function (p) { fx[p[1] * n1 + p[0]] = 1; }); }
      shapes.forEach(function (s) {
        if (s.t === 'wall') { for (i = 1; i < N; i++) { var k = s.side === 'top' ? N * n1 + i : 0; fv[k] = s.v; Varr[k] = s.v; } return; }
        for (j = 0; j <= N; j++) for (i = 0; i <= N; i++) {
          var x = i / N, y = j / N, on = false, h = 0.5 / N;
          if (s.t === 'rect') on = x >= Math.min(s.x1, s.x2) - 1e-9 && x <= Math.max(s.x1, s.x2) + 1e-9 && y >= Math.min(s.y1, s.y2) - 1e-9 && y <= Math.max(s.y1, s.y2) + 1e-9;
          else if (s.t === 'circle') on = Math.hypot(x - s.x, y - s.y) <= s.r + 1e-9;
          else if (s.t === 'line') {
            var dx = s.x2 - s.x1, dy = s.y2 - s.y1, L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, ((x - s.x1) * dx + (y - s.y1) * dy) / L2)) : 0;
            on = Math.hypot(x - s.x1 - t * dx, y - s.y1 - t * dy) <= h * 1.01;
          }
          if (on) { var k2 = j * n1 + i; fx[k2] = 1; fv[k2] = s.v; Varr[k2] = s.v; }
        }
      });
    }
    function rebuild() {
      var n1 = st.N + 1;
      V = new Float64Array(n1 * n1); fixed = new Uint8Array(n1 * n1); fval = new Float64Array(n1 * n1);
      paint(st.N, V, fixed, fval, st.shapes);
      st.cmp = null; reset(); sync(); draw();
    }
    function reset() {
      for (var k = 0; k < V.length; k++) V[k] = fixed[k] ? fval[k] : 0;
      st.it = 0; st.res = []; st.hist = [probeVal()];
    }
    function loadPreset(p) { stop(); st.preset = p; st.shapes = presetShapes(p); st.probe = p === 'box' ? [0.5, 0.75] : p === 'cyl' ? [0.5, 0.64] : [0.5, 0.55]; rebuild(); }

    /* ── 반복 ── */
    function sweepArr(N, A, fx, method, om) {
      var n1 = N + 1, maxd = 0, i, j, k, g, d;
      if (method === 'jacobi') {
        var B = A.slice();
        for (j = 1; j < N; j++) for (i = 1; i < N; i++) { k = j * n1 + i; if (fx[k]) continue; g = 0.25 * (B[k + 1] + B[k - 1] + B[k + n1] + B[k - n1]); d = g - B[k]; A[k] = g; if (Math.abs(d) > maxd) maxd = Math.abs(d); }
      } else {
        var w = method === 'sor' ? om : 1;
        for (j = 1; j < N; j++) for (i = 1; i < N; i++) { k = j * n1 + i; if (fx[k]) continue; g = 0.25 * (A[k + 1] + A[k - 1] + A[k + n1] + A[k - n1]); d = w * (g - A[k]); A[k] += d; if (Math.abs(d) > maxd) maxd = Math.abs(d); }
      }
      return maxd;
    }
    function sweep() {
      var d = sweepArr(st.N, V, fixed, st.method, st.omega);
      st.it++; st.res.push(d); st.hist.push(probeVal());
      if (st.res.length > 20000) { st.res.shift(); st.hist.shift(); }
      return d;
    }
    function interp(N, A, x, y) {
      var n1 = N + 1, fx = x * N, fy = y * N, i = Math.min(N - 1, Math.floor(fx)), j = Math.min(N - 1, Math.floor(fy)), u = fx - i, v = fy - j;
      return (1 - u) * (1 - v) * A[j * n1 + i] + u * (1 - v) * A[j * n1 + i + 1] + (1 - u) * v * A[(j + 1) * n1 + i] + u * v * A[(j + 1) * n1 + i + 1];
    }
    function probeVal() { return interp(st.N, V, st.probe[0], st.probe[1]); }
    function compare() {
      var out = [];
      NS.forEach(function (N) {
        var n1 = N + 1, A = new Float64Array(n1 * n1), fx = new Uint8Array(n1 * n1), fv = new Float64Array(n1 * n1);
        paint(N, A, fx, fv, st.shapes);
        var om = 2 / (1 + Math.sin(Math.PI / N));
        for (var k = 0; k < 20000; k++) { if (sweepArr(N, A, fx, 'sor', om) < 1e-10) break; }
        out.push(interp(N, A, st.probe[0], st.probe[1]));
      });
      st.cmp = out;
    }
    var loop = api.loop(function () {
      if (!st.running) return;
      var n = st.N <= 16 ? 2 : st.N <= 32 ? 4 : 8, d = 0;
      for (var k = 0; k < n; k++) d = sweep();
      if (d < 1e-9 || st.it > 60000) stop();
      draw();
    });
    loop.pause();

    /* ── 그리기 ── */
    function layout() {
      var w = cv.w, h = cv.h, L = {};
      if (w < 560) {
        L.m = { x: 8, y: 6, s: w - 16 };
        var gy = w + 2, gh = (h - gy) / 2;
        L.g1 = { x: 52, y: gy + 22, w: w - 66, h: gh - 54 };
        L.g2 = { x: 52, y: gy + gh + 22, w: w - 66, h: gh - 54 };
      } else {
        L.m = { x: 8, y: 6, s: h - 12 };
        var gx = h + 58, gw = w - gx - 14, gh2 = h / 2;
        L.g1 = { x: gx, y: 24, w: gw, h: gh2 - 58 };
        L.g2 = { x: gx, y: gh2 + 24, w: gw, h: gh2 - 58 };
      }
      L.X = function (x) { return L.m.x + x * L.m.s; }; L.Y = function (y) { return L.m.y + (1 - y) * L.m.s; };
      return L;
    }
    function rgb(c0) {
      var m = /^#([0-9a-f]{6})/i.exec(c0); if (m) return [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16)];
      m = /rgba?\(([^)]+)\)/.exec(c0); if (m) { var p = m[1].split(/[ ,]+/).map(parseFloat); return [p[0], p[1], p[2]]; }
      return [128, 128, 128];
    }
    var off = document.createElement('canvas');
    function draw() {
      var T = api.tokens(), L = layout(), w = cv.w, h = cv.h, N = st.N, n1 = N + 1, m = L.m, i, j, k;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h);
      // 색 지도
      var cR = rgb(T.figRed), cB = rgb(T.figBlue), cP = rgb(T.figPaper);
      off.width = n1; off.height = n1;
      var oc = off.getContext('2d'), img = oc.createImageData(n1, n1);
      for (j = 0; j <= N; j++) for (i = 0; i <= N; i++) {
        var v = Math.max(-100, Math.min(100, V[j * n1 + i])) / 100, t = Math.abs(v) * 0.85, col = v >= 0 ? cR : cB, p = ((N - j) * n1 + i) * 4;
        img.data[p] = cP[0] + (col[0] - cP[0]) * t; img.data[p + 1] = cP[1] + (col[1] - cP[1]) * t; img.data[p + 2] = cP[2] + (col[2] - cP[2]) * t; img.data[p + 3] = 255;
      }
      oc.putImageData(img, 0, 0);
      ctx.imageSmoothingEnabled = true;
      var cell = m.s / N;
      ctx.drawImage(off, m.x - cell / 2, m.y - cell / 2, m.s + cell, m.s + cell);
      ctx.save(); ctx.beginPath(); ctx.rect(m.x, m.y, m.s, m.s); ctx.clip();
      // 등전위선(10 V 간격)
      ctx.lineWidth = 1; ctx.strokeStyle = T.figInk; ctx.globalAlpha = 0.55; ctx.beginPath();
      for (var lv = -95; lv <= 95; lv += 10) {
        for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
          var a = V[j * n1 + i], b = V[j * n1 + i + 1], cc = V[(j + 1) * n1 + i + 1], d = V[(j + 1) * n1 + i], pts = [];
          var ed = function (v1, v2, x1, y1, x2, y2) { if ((v1 > lv) !== (v2 > lv)) { var s = (lv - v1) / (v2 - v1); pts.push([x1 + s * (x2 - x1), y1 + s * (y2 - y1)]); } };
          ed(a, b, i, j, i + 1, j); ed(b, cc, i + 1, j, i + 1, j + 1); ed(cc, d, i + 1, j + 1, i, j + 1); ed(d, a, i, j + 1, i, j);
          for (k = 0; k + 1 < pts.length; k += 2) { ctx.moveTo(L.X(pts[k][0] / N), L.Y(pts[k][1] / N)); ctx.lineTo(L.X(pts[k + 1][0] / N), L.Y(pts[k + 1][1] / N)); }
        }
      }
      ctx.stroke(); ctx.globalAlpha = 1;
      // 전극(고정점)
      ctx.fillStyle = T.figInk;
      for (j = 1; j < N; j++) for (i = 1; i < N; i++) if (fixed[j * n1 + i]) { ctx.globalAlpha = 0.8; ctx.fillRect(L.X(i / N) - 1.5, L.Y(j / N) - 1.5, 3, 3); }
      ctx.globalAlpha = 1;
      // 전기장 화살표
      if (st.arrows) {
        var stp = Math.max(1, Math.round(N / 16)), arr = [], mx = 0;
        for (j = stp; j < N; j += stp) for (i = stp; i < N; i += stp) {
          k = j * n1 + i; if (fixed[k]) continue;
          var ex = -(V[k + 1] - V[k - 1]) / 2, ey = -(V[k + n1] - V[k - n1]) / 2, mg = Math.hypot(ex, ey);
          arr.push([i, j, ex, ey, mg]); if (mg > mx) mx = mg;
        }
        arr.forEach(function (q) {
          if (q[4] < 1e-6 * (mx || 1)) return;
          var Lp = cell * stp * 0.45 * Math.min(1, 0.3 + q[4] / (mx * 0.5)), ux = q[2] / q[4], uy = q[3] / q[4];
          var x0 = L.X(q[0] / N), y0 = L.Y(q[1] / N), x1 = x0 + ux * Lp, y1 = y0 - uy * Lp, an = Math.atan2(y1 - y0, x1 - x0);
          ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
          ctx.fillStyle = T.figViolet; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - 5 * Math.cos(an - 0.45), y1 - 5 * Math.sin(an - 0.45)); ctx.lineTo(x1 - 5 * Math.cos(an + 0.45), y1 - 5 * Math.sin(an + 0.45)); ctx.closePath(); ctx.fill();
        });
      }
      // 그리는 중인 도형
      if (drag && drag.shape) {
        ctx.strokeStyle = T.figAccent; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.beginPath();
        var s = drag.shape;
        if (s.t === 'line') { ctx.moveTo(L.X(s.x1), L.Y(s.y1)); ctx.lineTo(L.X(s.x2), L.Y(s.y2)); }
        else if (s.t === 'rect') ctx.rect(L.X(Math.min(s.x1, s.x2)), L.Y(Math.max(s.y1, s.y2)), Math.abs(s.x2 - s.x1) * m.s, Math.abs(s.y2 - s.y1) * m.s);
        else ctx.arc(L.X(s.x), L.Y(s.y), s.r * m.s, 0, 7);
        ctx.stroke(); ctx.setLineDash([]);
      }
      // 관찰 점
      var px = L.X(st.probe[0]), py = L.Y(st.probe[1]);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(px - 7, py); ctx.lineTo(px + 7, py); ctx.moveTo(px, py - 7); ctx.lineTo(px, py + 7); ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.strokeRect(m.x, m.y, m.s, m.s);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      var lab = '선: 10 V 간격 등전위선   빨강 +, 파랑 −';
      ctx.lineWidth = 3; ctx.strokeStyle = T.figPaper; ctx.strokeText(lab, m.x + 6, m.y + m.s - 7); ctx.fillText(lab, m.x + 6, m.y + m.s - 7);
      graphs(T, L);
      // 읽기 값
      rIt.set(String(st.it));
      var last = st.res.length ? st.res[st.res.length - 1] : NaN;
      rRes.set(isFinite(last) ? expo(last) + ' V' : '–');
      rP.set('(' + st.probe[0].toFixed(3) + 'a, ' + st.probe[1].toFixed(3) + 'a) → ' + (Math.abs(probeVal()) < 5e-4 ? 0 : probeVal()).toFixed(3).replace('-', '−') + ' V');
      if (st.cmp) {
        var c16 = st.cmp[0], c32 = st.cmp[1], c64 = st.cmp[2], r = (c32 - c16) / ((c64 - c32) || 1e-12);
        rCmp.set('16: ' + c16.toFixed(3) + ', 32: ' + c32.toFixed(3) + ', 64: ' + c64.toFixed(3) + ' V (차이의 비 ' + r.toFixed(1) + ')');
      } else rCmp.set('–');
    }
    function expo(v) { if (v === 0) return '0'; var e = Math.floor(Math.log10(v)), mm = v / Math.pow(10, e); return mm.toFixed(2) + '×10' + String(e).replace('-', '⁻').replace(/[0-9]/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; }); }
    function frame(T, g, xmax, yr, yt, ylab, xlab, yfmt) {
      var X = function (v) { return g.x + v / xmax * g.w; }, Y = function (v) { return g.y + g.h - (v - yr[0]) / (yr[1] - yr[0]) * g.h; };
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(g.x, g.y); ctx.lineTo(g.x, g.y + g.h); ctx.lineTo(g.x + g.w, g.y + g.h); ctx.stroke();
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      yt.forEach(function (v) { ctx.fillText(yfmt(v), g.x - 4, Y(v) + 4); });
      ctx.textAlign = 'center'; ctx.fillText('0', g.x, g.y + g.h + 13); ctx.fillText(String(xmax), g.x + g.w, g.y + g.h + 13);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText(xlab, g.x + g.w / 2, g.y + g.h + 27);
      ctx.textAlign = 'left'; ctx.fillText(ylab, g.x - 44, g.y - 9);
      return { X: X, Y: Y };
    }
    function niceMax(n) { var c0 = [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000]; for (var i = 0; i < c0.length; i++) if (n <= c0[i]) return c0[i]; return n; }
    function graphs(T, L) {
      var xmax = niceMax(Math.max(st.it, 1));
      var A = frame(T, L.g1, xmax, [-10, 2], L.g1.h < 150 ? [-10, -6, -2, 2] : [-10, -8, -6, -4, -2, 0, 2], '최대 변화 (V, 로그)', '반복 횟수', function (v) { return '10' + String(v).replace('-', '⁻').replace(/[0-9]/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; }); });
      ctx.save(); ctx.beginPath(); ctx.rect(L.g1.x, L.g1.y, L.g1.w, L.g1.h); ctx.clip();
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      var off0 = st.it - st.res.length, stepk = Math.max(1, Math.floor(st.res.length / 800));
      for (var k = 0; k < st.res.length; k += stepk) { var y = Math.log10(Math.max(st.res[k], 1e-12)), X = A.X(off0 + k + 1), Y = A.Y(y); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.stroke(); ctx.restore();
      var hs = st.hist, lo = Math.min.apply(null, hs), hi = Math.max.apply(null, hs);
      if (st.cmp) { lo = Math.min(lo, Math.min.apply(null, st.cmp)); hi = Math.max(hi, Math.max.apply(null, st.cmp)); }
      if (hi - lo < 1) { hi += 0.5; lo -= 0.5; }
      var pad = (hi - lo) * 0.08; lo -= pad; hi += pad;
      var ticks = [lo + (hi - lo) * 0.1, (lo + hi) / 2, hi - (hi - lo) * 0.1];
      var B = frame(T, L.g2, xmax, [lo, hi], ticks, '관찰 점의 값 (V)', '반복 횟수', function (v) { return v.toFixed(1).replace('-', '−'); });
      ctx.save(); ctx.beginPath(); ctx.rect(L.g2.x, L.g2.y, L.g2.w, L.g2.h); ctx.clip();
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath();
      var off1 = st.it - (hs.length - 1); stepk = Math.max(1, Math.floor(hs.length / 800));
      for (k = 0; k < hs.length; k += stepk) { X = B.X(off1 + k); Y = B.Y(hs[k]); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.lineTo(B.X(st.it), B.Y(hs[hs.length - 1])); ctx.stroke();
      if (st.cmp) {
        var cols = [T.figAmber, T.figGreen, T.figViolet];
        st.cmp.forEach(function (v, i) {
          ctx.strokeStyle = cols[i]; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(L.g2.x, B.Y(v)); ctx.lineTo(L.g2.x + L.g2.w, B.Y(v)); ctx.stroke(); ctx.setLineDash([]);
        });
      }
      ctx.restore();
      if (st.cmp) {
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
        ['N=16', 'N=32', 'N=64'].forEach(function (s, i) { ctx.fillStyle = [T.figAmber, T.figGreen, T.figViolet][i]; ctx.fillText('점선 ' + s, L.g2.x + L.g2.w - 2, L.g2.y + 12 + 13 * i); });
      }
    }

    /* ── 끌어서 전극 그리기·관찰 점 옮기기 ── */
    var drag = null;
    function pos(e) { var r = c.getBoundingClientRect(), L = layout(); return [(e.clientX - r.left - L.m.x) / L.m.s, 1 - (e.clientY - r.top - L.m.y) / L.m.s]; }
    function inMap(p) { return p[0] >= 0 && p[0] <= 1 && p[1] >= 0 && p[1] <= 1; }
    c.addEventListener('pointerdown', function (e) {
      var p = pos(e); if (!inMap(p)) return;
      try { c.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ }
      if (st.tool === 'probe') { drag = { probe: true }; st.probe = p; st.hist = [probeVal()].concat([]); st.hist = new Array(1).fill(probeVal()); st.cmp = null; draw(); return; }
      var sh = st.tool === 'circle' ? { t: 'circle', x: p[0], y: p[1], r: 0, v: st.Vset } : { t: st.tool, x1: p[0], y1: p[1], x2: p[0], y2: p[1], v: st.Vset };
      drag = { shape: sh }; draw();
    });
    c.addEventListener('pointermove', function (e) {
      if (!drag) return; var p = pos(e); p = [Math.max(0, Math.min(1, p[0])), Math.max(0, Math.min(1, p[1]))];
      if (drag.probe) { st.probe = p; st.hist = [probeVal()]; draw(); return; }
      var s = drag.shape; if (s.t === 'circle') s.r = Math.hypot(p[0] - s.x, p[1] - s.y); else { s.x2 = p[0]; s.y2 = p[1]; }
      draw();
    });
    function up() {
      if (!drag) return;
      if (drag.shape) {
        var s = drag.shape;
        if (s.t !== 'circle' || s.r > 0.01) {
          st.shapes.push(s); st.preset = 'none';
          var keep = V; rebuild();
          for (var k = 0; k < V.length; k++) if (!fixed[k] && keep.length === V.length) V[k] = keep[k];
          st.hist = [probeVal()];
        }
      }
      drag = null; draw();
    }
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);

    api.onResize(draw);
    st.shapes = presetShapes('box');
    rebuild();
  },
});
