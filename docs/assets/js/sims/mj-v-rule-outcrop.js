/* 구조지질학 7 ②: V 자 법칙 — 골짜기 z = g·y + s·|x| 와 층면의 교선
   좌표 x = 동, y = 북(상류), z = 위 (m). 층면은 원점을 지나고 위쪽 법선 n = (sin δ sin d, sin δ cos d, cos δ).
   교선: n·(x, y, g y + s|x|) = 0 → (nx ± nz s) x + (ny + nz g) y = 0 (±: 동쪽 비탈 +, 서쪽 비탈 −). 수직층도 그대로 풀린다. */
Sims.register('mj-v-rule-outcrop', {
  title: 'V 자 법칙 — 골짜기와 층면이 만나는 선',
  caption: '북쪽이 상류, 남쪽이 하류인 골짜기에 원점을 지나는 층면 하나를 놓았다. 층의 경사 방향을 180°(하류)로 두고 경사를 0°에서 천천히 키워 보자. 골짜기 방향으로 잰 기울기 m 이 바닥의 기울기 g 보다 작은 동안에는 V 가 상류를 가리키며 점점 뾰족해지고, g 를 넘는 순간 하류로 뒤집힌다. 상류로 기울이면 언제나 상류를, 수직으로 세우면 지형과 상관없이 곧은 선이 된다. 층을 동쪽이나 서쪽으로 비탈보다 가파르게 기울이면 두 팔이 상류와 하류로 갈려 V 가 되지 않는다. 위 입체 그림에서 층면 가운데 땅 위로 솟아 땅이 비쳐 보이는 부분은 깎여 없어진 자리이다. 골짜기 바닥과 양옆 비탈을 평면으로, 층면도 휘지 않은 평면으로 놓은 모형이다.',
  init: function (api) {
    var D = Math.PI / 180, id = 'mj-v-rule-outcrop-', X = 300, Y = 400, ZL = -170, ZH = 260, MY = 600;
    var st = { g: 0.1, s: 0.4, d: 180, dip: 26.57 };
    function nrm() { return [Math.sin(st.dip * D) * Math.sin(st.d * D), Math.sin(st.dip * D) * Math.cos(st.d * D), Math.cos(st.dip * D)]; }
    function land(x, y) { return st.g * y + st.s * Math.abs(x); }
    // 직선 A x + B y = C 를 직사각형 [xa, xb] × [ya, yb] 로 자른다
    function cut(A, B, C, xa, xb, ya, yb) {
      var p = [];
      function add(x, y) { if (x >= xa - 1e-6 && x <= xb + 1e-6 && y >= ya - 1e-6 && y <= yb + 1e-6 && !p.some(function (q) { return Math.hypot(q[0] - x, q[1] - y) < 1e-3; })) p.push([x, y]); }
      if (Math.abs(B) > 1e-9) { add(xa, (C - A * xa) / B); add(xb, (C - A * xb) / B); }
      if (Math.abs(A) > 1e-9) { add((C - B * ya) / A, ya); add((C - B * yb) / A, yb); }
      return p.length > 1 ? [p[0], p[1]] : null;
    }
    function trace(yl) {   // 두 비탈에서의 교선 조각
      var n = nrm(), B = n[1] + n[2] * st.g, o = [];
      [1, -1].forEach(function (k) { var A = n[0] + k * n[2] * st.s; if (Math.abs(A) < 1e-9 && Math.abs(B) < 1e-9) return; var q = cut(A, B, 0, k > 0 ? 0 : -X, k > 0 ? X : 0, -yl, yl); if (q) o.push(q); });
      return o;
    }
    function contours(yl, step) {
      var o = [], c;
      for (c = -600; c <= 600; c += step) [1, -1].forEach(function (k) { var q = cut(k * st.s, st.g, c, k > 0 ? 0 : -X, k > 0 ? X : 0, -yl, yl); if (q) o.push(q); });
      return o;
    }
    function info() {
      var n = nrm(), vert = st.dip > 89.95, sym = st.d % 180 === 0, m = vert ? null : -n[1] / n[2], B = n[1] + n[2] * st.g, r = { m: m, vert: vert, E: null, W: null };
      if (Math.abs(B) > 1e-6) { r.E = -(n[0] + n[2] * st.s) * 200 / B; r.W = (n[0] - n[2] * st.s) * 200 / B; }
      if (vert) r.v = '없음 — 지형과 상관없이 곧은 선';
      else if (st.dip < 0.05) r.v = st.g < 1e-9 ? '없음 — 바닥이 수평이라 골짜기를 건너지 않는다' : '상류 (등고선과 나란)';
      else if (Math.abs(m - st.g) < 0.0015) r.v = '없음 — 바닥과 기울기가 같아 골짜기를 건너지 않는다';
      else if (r.E * r.W < 0) r.v = '없음 — 한 팔은 상류로, 다른 팔은 하류로 뻗어 골짜기를 비스듬히 건너는 꺾인 선';
      else if (m > st.g) r.v = '하류 (m > g)';
      else r.v = '상류 (m < g' + (!sym || Math.abs(m) < 1e-6 ? ')' : m < 0 ? ', 등고선의 V 보다 벌어짐)' : ', 등고선의 V 보다 뾰족함)');
      return r;
    }
    function clipBox(P) {
      [[0, -X, 1], [0, X, -1], [1, -Y, 1], [1, Y, -1], [2, ZL, 1], [2, ZH, -1]].forEach(function (h) {
        var o = [], i, a, b, da, db, t;
        for (i = 0; i < P.length; i++) {
          a = P[i]; b = P[(i + 1) % P.length]; da = (a[h[0]] - h[1]) * h[2]; db = (b[h[0]] - h[1]) * h[2];
          if (da >= 0) o.push(a);
          if (da * db < 0) { t = da / (da - db); o.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), a[2] + t * (b[2] - a[2])]); }
        } P = o;
      }); return P;
    }
    function W(p, up) { return [p[0] / 200, (p[2] + (up || 0)) / 200 - 0.2, -p[1] / 200]; }
    var S = api.scene3d({
      aspect: function (w) { return w < 560 ? 0.9 : 0.56; }, yaw: 0.5, pitch: 0.62, dist: 10, scale: 0.19, label: '골짜기 지형과 층면, 두 면의 교선',
      // 땅속 층면 → 땅 → 땅 위 층면 → 선 순서로 직접 그린다(위에서 내려다볼 때). 층면은 땅의 높이에서 정확히 나눈다
      overlay: function (ctx, T, S) {
        var sv = [Math.cos(st.d * D), -Math.sin(st.d * D), 0], q = [Math.cos(st.dip * D) * Math.sin(st.d * D), Math.cos(st.dip * D) * Math.cos(st.d * D), -Math.sin(st.dip * D)], F = 900;
        var big = clipBox([[-F, -F], [F, -F], [F, F], [-F, F]].map(function (u) { return [0, 1, 2].map(function (h) { return u[0] * sv[h] + u[1] * q[h]; }); }));
        function half(P, f) { var o = [], i, a, b, da, db, t; for (i = 0; i < P.length; i++) { a = P[i]; b = P[(i + 1) % P.length]; da = f(a); db = f(b); if (da >= 0) o.push(a); if (da * db < 0) { t = da / (da - db); o.push([0, 1, 2].map(function (h) { return a[h] + t * (b[h] - a[h]); })); } } return o; }
        function fill(P, col, al, line) { if (P.length < 3) return; ctx.beginPath(); P.forEach(function (p, n) { var z = S.project(W(p)); if (n) ctx.lineTo(z.x, z.y); else ctx.moveTo(z.x, z.y); }); ctx.closePath(); ctx.globalAlpha = al; ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1; if (line) { ctx.strokeStyle = line; ctx.lineWidth = 1.2; ctx.stroke(); } }
        function ln(a, b, col, w, dash, al) { a = S.project(W([a[0], a[1], land(a[0], a[1])], 1)); b = S.project(W([b[0], b[1], land(b[0], b[1])], 1)); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.globalAlpha = al || 1; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
        function layer(up) { [1, -1].forEach(function (k) { var P = half(big, function (p) { return k * p[0]; }); fill(half(P, function (p) { return (up ? 1 : -1) * (p[2] - st.g * p[1] - k * st.s * p[0]); }), T.figTeal, up ? 0.22 : 0.6, up ? null : T.figTeal); }); }
        function ground() { var e = S.project(W([X, 0, land(X, 0)])).depth, w = S.project(W([-X, 0, land(X, 0)])).depth; (e < w ? [1, -1] : [-1, 1]).forEach(function (k) { fill([[0, -Y], [k * X, -Y], [k * X, Y], [0, Y]].map(function (p) { return [p[0], p[1], land(p[0], p[1])]; }), T.figSoftAmber, 0.96, T.figAmber); }); contours(Y, 20).forEach(function (c) { ln(c[0], c[1], T.figMuted, 1, null, 0.8); }); }
        if (S.pitch >= 0) { layer(false); ground(); layer(true); } else { layer(true); ground(); layer(false); }
        ln([0, Y], [0, -Y], T.figBlue, 2.2, [7, 5]);
        trace(Y).forEach(function (t) { ln(t[0], t[1], T.figRed, 4.5); });
        [['상류(북)', [0, Y], 16], ['하류(남)', [0, -Y], -18]].forEach(function (u) { var z = S.project(W([u[1][0], u[1][1], land(0, u[1][1])])); ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = T.figPaper; ctx.strokeText(u[0], z.x, z.y - u[2]); ctx.fillStyle = T.figBlue; ctx.fillText(u[0], z.x, z.y - u[2]); });
      }
    });
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.62 : 0.62; }, label: '지도: 등고선과 지질 경계' }), ctx = cv.ctx, T;
    var rB = api.readout('층 '), rM = api.readout('골짜기 방향으로 잰 층의 기울기 m '), rG = api.readout('바닥의 기울기 g '), rV = api.readout('V 가 가리키는 쪽 '), rY = api.readout('개울에서 200 m 옆의 경계선 ');
    function text(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = T.figPaper; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); }
    function sgn(v, n) { if (Math.abs(v) < 0.5 * Math.pow(10, -n)) v = 0; return (v < 0 ? '−' : v > 0 ? '+' : '') + Math.abs(v).toFixed(n); }
    function plane() {
      if (st.dip < 0.05) return '수평층';
      var s = ((st.d - 90) % 180 + 180) % 180, d = st.d % 360, t = s === 0 ? 'N–S' : s === 90 ? 'E–W' : s < 90 ? 'N' + s + '°E' : 'N' + (180 - s) + '°W';
      if (st.dip > 89.95) return t + ', 수직';
      return t + ', ' + st.dip.toFixed(1) + '°' + (s === 0 ? (d === 90 ? 'E' : 'W') : s === 90 ? (d === 0 ? 'N' : 'S') : d < 90 ? 'NE' : d < 180 ? 'SE' : d < 270 ? 'SW' : 'NW');
    }
    function ud(v) { if (v == null || Math.abs(v) > 99999) return '만나지 않음'; v = Math.round(v); return v === 0 ? '0 m' : (v > 0 ? '상류 ' : '하류 ') + Math.abs(v) + ' m'; }
    function draw() {
      T = api.tokens(); S.redraw();
      var w = cv.w, h = cv.h, nar = w < 560, H = nar ? Math.min(h - 190, (w - 40) * 1.6) : h - 40, k = H / (2 * MY), cx = nar ? w / 2 : 36 + X * k, cy = 20 + H / 2, r = info();
      function P(p) { return [cx + p[0] * k, cy - p[1] * k]; }
      function seg(a, b, col, lw, dash) { a = P(a); b = P(b); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); }
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(cx - X * k, cy - MY * k, 2 * X * k, 2 * MY * k);
      contours(MY, 20).forEach(function (q) { seg(q[0], q[1], T.figMuted, 0.9); });
      seg([0, MY], [0, -MY], T.figBlue, 2, [7, 5]);
      trace(MY).forEach(function (q) { seg(q[0], q[1], T.figRed, 4.5); });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.strokeRect(cx - X * k, cy - MY * k, 2 * X * k, 2 * MY * k);
      ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, 7); ctx.fillStyle = T.figInk; ctx.fill();
      text('상류', cx + 8, cy - MY * k + 17, T.figBlue, 'left', true); text('하류', cx + 8, cy + MY * k - 9, T.figBlue, 'left', true);
      text('북', cx - X * k - 12, cy - MY * k + 12, T.figInk, 'center', true); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.8; ctx.beginPath(); var nx = cx - X * k - 12, ny = cy - MY * k + 18; ctx.moveTo(nx, ny + 24); ctx.lineTo(nx, ny); ctx.moveTo(nx - 4, ny + 7); ctx.lineTo(nx, ny); ctx.lineTo(nx + 4, ny + 7); ctx.stroke();
      // 층리 기호: 짧은 눈금이 경사가 내려가는 쪽
      if (st.dip >= 0.05) { var q = P([X * 0.72, MY * 0.8]), sx = Math.cos(st.d * D), sy = Math.sin(st.d * D), dx = sy, dy = -sx; ctx.beginPath(); ctx.moveTo(q[0] - 11 * sx, q[1] - 11 * sy); ctx.lineTo(q[0] + 11 * sx, q[1] + 11 * sy); ctx.moveTo(q[0] - (r.vert ? 6 * dx : 0), q[1] - (r.vert ? 6 * dy : 0)); ctx.lineTo(q[0] + 7 * dx, q[1] + 7 * dy); ctx.strokeStyle = T.figPaper; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.4; ctx.stroke(); }
      var tx = nar ? 12 : cx + X * k + 28, ty = nar ? cy + MY * k + 26 : 46, dy2 = nar ? 21 : 26, i = 0;
      function row(s, col, b) { text(s, tx, ty + dy2 * i++, col || T.figInk, 'left', b, nar ? 12.5 : 14); }
      row('지도 600 m × 1200 m, 등고선 간격 20 m', T.figMuted);
      row('굵은 실선: 땅의 높이 = 층의 높이인 점', T.figRed, true);
      row('점선: 개울(남쪽으로 흐름)', T.figBlue);
      row('m = ' + (r.m == null ? '— (수직)' : sgn(r.m, 3)) + '   g = +' + st.g.toFixed(2), T.figInk, true);
      row(r.v.indexOf('없음') === 0 ? 'V 없음' : 'V 는 ' + r.v.slice(0, 2) + '를 가리킨다', T.figRed, true);
      row('m 은 남쪽(하류)으로 내려가면 +, 북쪽이면 −', T.figMuted);
      row('막대 200 m', T.figMuted); ctx.fillStyle = T.figInk; var bx = tx + (nar ? 82 : 90); ctx.fillRect(bx, ty + dy2 * (i - 1) - 7, 200 * k, 5);
      rB.set(plane()); rM.set(r.m == null ? '정해지지 않음(수직)' : sgn(r.m, 3)); rG.set('+' + st.g.toFixed(2)); rV.set(r.v);
      rY.set('서쪽 ' + ud(r.W) + ', 동쪽 ' + ud(r.E));
    }
    var deg = function (v) { return v + '°'; };
    var a1 = api.slider({ id: id + 'd', label: '층의 경사 방향(0° 상류, 180° 하류)', min: 0, max: 360, step: 5, value: st.d, format: deg, onInput: function (v) { st.d = v; draw(); } });
    var a2 = api.slider({ id: id + 'dip', label: '층의 경사', min: 0, max: 90, step: 0.001, value: st.dip, format: function (v) { return v.toFixed(1) + '°'; }, onInput: function (v) { st.dip = v; draw(); } });
    var a3 = api.slider({ id: id + 'g', label: '바닥의 기울기 g', min: 0, max: 0.3, step: 0.01, value: st.g, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.g = v; draw(); } });
    var a4 = api.slider({ id: id + 's', label: '비탈의 기울기 s', min: 0.2, max: 0.8, step: 0.05, value: st.s, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.s = v; draw(); } });
    var gr = api.group();
    [['수평층', 180, 0], ['상류로 16.7°', 0, 16.7], ['하류로 2.9°', 180, 2.862], ['하류로 26.6°', 180, 26.57], ['수직층', 180, 90]].forEach(function (p) { api.button(p[0], function () { a3.set(0.1); a4.set(0.4); a1.set(p[1]); a2.set(p[2]); }, { parent: gr }); });
    api.onResize(draw); draw();
  }
});
