/* 전자기학 2 전위를 구하는 방법: 영상 전하 탐색기(2D 단면) — 접지된 평면, 접지·고립된 도체 구 */
Sims.register('mj-image-charge', {
  title: '영상 전하 탐색기 — 도체 앞의 점전하',
  caption: '도체를 고르고 점전하 q 를 위아래로 끌어(또는 거리 슬라이더로) 옮겨 보자. 실제 영역(도체 바깥)의 전기력선과 등전위선은 실제 전하와 영상 전하의 장을 더해 계산했고, 도체 표면에서는 전기력선이 늘 수직이다. "σ (nC/m²)" 그래프는 표면 유도 전하 밀도를, "F" 그래프는 q 가 받는 힘(+는 척력, −는 인력)을 거리에 따라 그린 것이며, 구에서 점선은 표면까지 거리 x = a − R 를 쓴 평면 공식 −kq²/4x² 이다. 구의 반지름은 R = 10 cm, 전하의 단위는 nC 로 잡았다. 고립·전하 Q 에서 q 와 Q 를 같은 부호로 두고 전하를 구에 가까이 가져가면 힘의 부호가 바뀌는 거리를 찾을 수 있다. 영상 전하는 도체 안(실재하지 않는 곳)에 둔 계산 도구이다.',
  init: function (api) {
    var K = 8.988e9, Rm = 0.10, NC = 1e-9;          // 쿨롱 상수, 구의 반지름(m), 전하 단위
    var st = { mode: 'gnd', q: 1.0, Q: 1.0, a: 2.0, img: true };
    var MODES = [['plane', '접지된 평면'], ['gnd', '구: 접지'], ['neu', '구: 고립·전하 0'], ['chg', '구: 고립·전하 Q']];

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.0 : 0.6; }, label: '도체 앞 점전하의 전기력선과 등전위선, 유도 전하 밀도와 힘의 그래프' });
    var ctx = cv.ctx, c = cv.canvas;
    c.style.touchAction = 'none';

    var rD = api.readout('거리 ');
    var rImg = api.readout('영상 전하 ');
    var rCen = api.readout('중심의 전하 ');
    var rF = api.readout('q 가 받는 힘 ');
    var rInd = api.readout('유도 전하의 합 ');

    var g1 = api.group();
    var mb = MODES.map(function (m) {
      return api.button(m[1], function () { st.mode = m[0]; if (st.mode !== 'plane' && st.a < 1.05) st.a = 1.05; syncSl(); sync(); draw(); }, { toggle: true, pressed: m[0] === st.mode, parent: g1 });
    });
    var g2 = api.group();
    var bImg = api.button('영상 전하 보이기', function () { st.img = !st.img; sync(); draw(); }, { toggle: true, pressed: true, parent: g2 });
    api.button('예제 4 조건', function () { st.mode = 'gnd'; st.q = 1.0; st.a = 2.0; slQ.set(1.0); syncSl(); sync(); draw(); }, { parent: g2 });
    var slq = api.slider({ id: 'mj-image-charge-q', label: '점전하 q (nC)', min: -2, max: 2, step: 0.1, value: st.q,
      format: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1).replace('-', '−'); }, onInput: function (v) { st.q = v; draw(); } });
    var slQ = api.slider({ id: 'mj-image-charge-Q', label: '구의 전하 Q (nC)', min: -3, max: 3, step: 0.1, value: st.Q,
      format: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1).replace('-', '−'); }, onInput: function (v) { st.Q = v; draw(); } });
    var sla = api.slider({ id: 'mj-image-charge-a', label: '거리 (cm)', min: 1, max: 36, step: 0.5, value: st.a * 10,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.a = Math.max(v / 10, st.mode === 'plane' ? 0.1 : 1.05); draw(); } });
    function syncSl() { sla.input.value = (st.a * 10).toFixed(1); sla.input.dispatchEvent(new Event('input')); }
    function sync() {
      mb.forEach(function (b, i) { b.setAttribute('aria-pressed', MODES[i][0] === st.mode ? 'true' : 'false'); });
      bImg.setAttribute('aria-pressed', st.img ? 'true' : 'false');
      slQ.input.parentNode.style.display = st.mode === 'chg' ? '' : 'none';
      sla.input.parentNode.firstChild.firstChild.nodeValue = (st.mode === 'plane' ? '평면까지 거리 d (cm) ' : '구 중심에서 거리 a (cm) ');
    }

    /* ── 물리: 길이는 R 단위, 전하는 nC ── */
    function charges() {
      var q = st.q, a = st.a, L = [{ q: q, x: 0, z: a, real: true }];
      if (st.mode === 'plane') { L.push({ q: -q, x: 0, z: -a }); return L; }
      var b = 1 / a, qp = -q / a; L.push({ q: qp, x: 0, z: b });
      var qc = st.mode === 'gnd' ? 0 : (st.mode === 'neu' ? q / a : st.Q + q / a);
      if (qc !== 0) L.push({ q: qc, x: 0, z: 0, center: true });
      return L;
    }
    function inside(x, z) { return st.mode === 'plane' ? z < 0 : x * x + z * z < 1; }
    function Ef(Q, x, z) {
      var ex = 0, ez = 0;
      for (var i = 0; i < Q.length; i++) { var dx = x - Q[i].x, dz = z - Q[i].z, r2 = dx * dx + dz * dz, r3 = r2 * Math.sqrt(r2); if (r3 < 1e-12) continue; ex += Q[i].q * dx / r3; ez += Q[i].q * dz / r3; }
      return [ex, ez];
    }
    function Vf(Q, x, z) { var v = 0; for (var i = 0; i < Q.length; i++) v += Q[i].q / Math.max(Math.hypot(x - Q[i].x, z - Q[i].z), 1e-6); return v; }
    function centerQ() { return st.mode === 'gnd' ? 0 : (st.mode === 'neu' ? st.q / st.a : st.Q + st.q / st.a); }
    function forceUnit(a) {   // F/(k q²/R²)? 아니라 F/(k·nC²/R²) — z 방향(+는 척력)
      var q = st.q;
      if (st.mode === 'plane') return -q * q / (4 * a * a);
      var b = 1 / a, qp = -q / a, qc = st.mode === 'gnd' ? 0 : (st.mode === 'neu' ? q / a : st.Q + q / a);
      return q * (qp / ((a - b) * (a - b)) + qc / (a * a));
    }
    function sigma(u) {      // 구: u = θ, 평면: u = ρ(R 단위) → nC/m²
      var q = st.q, a = st.a;
      if (st.mode === 'plane') return -q * a / (2 * Math.PI * Math.pow(u * u + a * a, 1.5)) / (Rm * Rm);
      var s = -q * (a * a - 1) / Math.pow(1 + a * a - 2 * a * Math.cos(u), 1.5) + centerQ();
      return s / (4 * Math.PI * Rm * Rm);
    }

    /* ── 화면 배치 ── */
    function layout() {
      var w = cv.w, h = cv.h, L = {};
      if (w < 560) {
        L.m = { x: 4, y: 4, s: w - 8 };
        var gy = w + 4, gh = (h - gy - 8) / 2;
        L.g1 = { x: 50, y: gy + 18, w: w - 64, h: gh - 50 };
        L.g2 = { x: 50, y: gy + gh + 22, w: w - 64, h: gh - 50 };
      } else {
        L.m = { x: 4, y: 4, s: h - 8 };
        var gx = h + 60, gw = w - gx - 14, gh2 = (h - 16) / 2;
        L.g1 = { x: gx, y: 26, w: gw, h: gh2 - 58 };
        L.g2 = { x: gx, y: gh2 + 34, w: gw, h: gh2 - 58 };
      }
      var m = L.m, half = 3.0;
      L.X = function (x) { return m.x + m.s / 2 + x * m.s / (2 * half); };
      L.Y = function (z) { return m.y + m.s / 2 - (z - 0.8) * m.s / (2 * half); };
      L.iz = function (py) { return 0.8 + (m.y + m.s / 2 - py) * (2 * half) / m.s; };
      L.sc = m.s / (2 * half);
      L.xr = [-half, half]; L.zr = [0.8 - half, 0.8 + half];
      return L;
    }

    /* ── 그리기 ── */
    function draw() {
      var T = api.tokens(), L = layout(), w = cv.w, h = cv.h, Q = charges(), m = L.m;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h);
      ctx.save(); ctx.beginPath(); ctx.rect(m.x, m.y, m.s, m.s); ctx.clip();
      ctx.fillStyle = T.figPaper; ctx.fillRect(m.x, m.y, m.s, m.s);
      // 영상 쪽(도체 안) 은 연하게
      if (st.mode === 'plane') { ctx.fillStyle = T.figLine; ctx.globalAlpha = 0.35; ctx.fillRect(m.x, L.Y(0), m.s, m.y + m.s - L.Y(0)); ctx.globalAlpha = 1; }
      // 등전위선(실제 영역만)
      var vs = st.mode === 'plane' || st.mode === 'gnd' ? 0 : centerQ();   // 도체 표면 전위(k·nC/R 단위)
      var n = 96, xs = [], zs = [], G = [];
      for (var i = 0; i <= n; i++) { xs.push(L.xr[0] + (L.xr[1] - L.xr[0]) * i / n); zs.push(L.zr[0] + (L.zr[1] - L.zr[0]) * i / n); }
      for (var j = 0; j <= n; j++) { G.push([]); for (i = 0; i <= n; i++) G[j].push(inside(xs[i], zs[j]) ? NaN : Vf(Q, xs[i], zs[j])); }
      var Vu = K * NC / Rm;   // 1 (k·nC/R) = 89.9 V
      var levels = [5, 10, 20, 35, 60, 100, 160, 250, 400];
      levels.forEach(function (lv) {
        [1, -1].forEach(function (sg) { contour(G, xs, zs, sg * lv / Vu, L, sg > 0 ? T.figRed : T.figBlue); });
      });
      // 전기력선
      var lines = fieldLines(Q);
      ctx.lineWidth = 1.5; ctx.strokeStyle = T.figViolet;
      lines.forEach(function (ln) {
        ctx.beginPath(); ln.p.forEach(function (p, k) { var X = L.X(p[0]), Y = L.Y(p[1]); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.stroke();
        var k0 = Math.floor(ln.p.length * 0.45);
        if (ln.p.length > 8) {
          var p1 = ln.p[k0], p2 = ln.p[k0 + 2], ang = Math.atan2(-(p2[1] - p1[1]), p2[0] - p1[0]);
          if (ln.rev) ang += Math.PI;
          head(L.X(p2[0]), L.Y(p2[1]), ang, T.figViolet, 8);
        }
      });
      // 도체
      ctx.fillStyle = T.figLine; ctx.strokeStyle = T.figMuted; ctx.lineWidth = 2;
      if (st.mode === 'plane') {
        ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.moveTo(m.x, L.Y(0)); ctx.lineTo(m.x + m.s, L.Y(0)); ctx.lineWidth = 4; ctx.stroke(); ctx.globalAlpha = 1;
      } else {
        ctx.beginPath(); ctx.arc(L.X(0), L.Y(0), L.sc, 0, 7); ctx.fillStyle = T.figPaper; ctx.fill(); ctx.fillStyle = T.figLine; ctx.globalAlpha = 0.55; ctx.fill(); ctx.globalAlpha = 1; ctx.stroke();
      }
      // 유도 전하 기호(단면 선밀도 ∝ σ)
      drawInduced(T, L);
      // 영상 전하
      if (st.img) {
        Q.forEach(function (c0) { if (!c0.real) ring(T, L.X(c0.x), L.Y(c0.z), c0.q, true); });
      }
      ring(T, L.X(0), L.Y(st.a), st.q, false);
      ctx.restore();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(m.x + 0.5, m.y + 0.5, m.s - 1, m.s - 1);
      // 글자
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      label(T, (st.q >= 0 ? '+' : '−') + 'q', L.X(0) + 14, L.Y(st.a) - 8);
      if (st.img) Q.forEach(function (c0) {
        if (c0.real) return;
        var t = c0.center ? '중심 ' + fmtQ(c0.q) : '영상 ' + fmtQ(c0.q);
        label(T, t, L.X(0) + 12, L.Y(c0.z) + (c0.center ? 18 : 4), T.figMuted);
      });
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody;
      var LG = ['전하를 위아래로 끌어 보자', '실선 보라: 전기력선   빨강/파랑: 등전위선(+/−)'];
      var lgw = Math.max.apply(null, LG.map(function (t) { return ctx.measureText(t).width; })) + 12;
      ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.88; ctx.fillRect(m.x + 2, m.y + 2, lgw, 38); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(m.x + 2.5, m.y + 2.5, lgw, 38);
      ctx.fillStyle = T.figMuted;
      LG.forEach(function (t, i) { ctx.fillText(t, m.x + 8, m.y + 17 + 15 * i); });
      if (st.mode === 'plane') ctx.fillText('도체 (V = 0)', m.x + 8, L.Y(0) + 16);
      else { ctx.textAlign = 'center'; ctx.fillText('V = ' + (vs * Vu).toFixed(0).replace('-', '−') + ' V', L.X(0), L.Y(-0.55)); }
      graphs(T, L);
      readouts();
    }
    function label(T, s, x, y, col) {
      ctx.font = '600 12px ' + T.fontBody; ctx.lineWidth = 3; ctx.strokeStyle = T.figPaper; ctx.strokeText(s, x, y);
      ctx.fillStyle = col || T.figInk; ctx.fillText(s, x, y);
    }
    function fmtQ(v) { return (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(2) + ' nC'; }
    function ring(T, X, Y, q, dashed) {
      var col = q >= 0 ? T.figRed : T.figBlue, r = dashed ? 6 + 4 * Math.min(1, Math.abs(q) / 2) : 10;
      ctx.beginPath(); ctx.arc(X, Y, r, 0, 7);
      if (dashed) { ctx.setLineDash([3, 2]); ctx.fillStyle = q >= 0 ? T.figSoftRed : T.figSoftBlue; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke(); ctx.setLineDash([]); }
      else { ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.strokeStyle = dashed ? col : T.figPaper; ctx.lineWidth = 2; var u = r * 0.5;
      ctx.beginPath(); ctx.moveTo(X - u, Y); ctx.lineTo(X + u, Y); if (q >= 0) { ctx.moveTo(X, Y - u); ctx.lineTo(X, Y + u); } ctx.stroke();
    }
    function head(x, y, a, col, hs) {
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y);
      ctx.lineTo(x - hs * Math.cos(a) + hs * 0.45 * Math.sin(a), y - hs * Math.sin(a) - hs * 0.45 * Math.cos(a));
      ctx.lineTo(x - hs * Math.cos(a) - hs * 0.45 * Math.sin(a), y - hs * Math.sin(a) + hs * 0.45 * Math.cos(a));
      ctx.closePath(); ctx.fill();
    }
    function contour(G, xs, zs, lv, L, col) {
      ctx.strokeStyle = col; ctx.lineWidth = 1.1; ctx.globalAlpha = 0.75; ctx.beginPath();
      for (var j = 0; j < zs.length - 1; j++) for (var i = 0; i < xs.length - 1; i++) {
        var a = G[j][i], b = G[j][i + 1], cc = G[j + 1][i + 1], d = G[j + 1][i];
        if (a !== a || b !== b || cc !== cc || d !== d) continue;
        var pts = [];
        function ed(v1, v2, x1, z1, x2, z2) { if ((v1 > lv) !== (v2 > lv)) { var t = (lv - v1) / (v2 - v1); pts.push([x1 + t * (x2 - x1), z1 + t * (z2 - z1)]); } }
        ed(a, b, xs[i], zs[j], xs[i + 1], zs[j]); ed(b, cc, xs[i + 1], zs[j], xs[i + 1], zs[j + 1]);
        ed(cc, d, xs[i + 1], zs[j + 1], xs[i], zs[j + 1]); ed(d, a, xs[i], zs[j + 1], xs[i], zs[j]);
        for (var k = 0; k + 1 < pts.length; k += 2) { ctx.moveTo(L.X(pts[k][0]), L.Y(pts[k][1])); ctx.lineTo(L.X(pts[k + 1][0]), L.Y(pts[k + 1][1])); }
      }
      ctx.stroke(); ctx.globalAlpha = 1;
    }
    function trace(Q, x, z, sg, stopNear) {
      var p = [[x, z]], ds = 0.02;
      for (var k = 0; k < 900; k++) {
        var e = Ef(Q, x, z), m = Math.hypot(e[0], e[1]); if (m < 1e-12) break;
        var mx = x + 0.5 * ds * sg * e[0] / m, mz = z + 0.5 * ds * sg * e[1] / m;
        var e2 = Ef(Q, mx, mz), m2 = Math.hypot(e2[0], e2[1]); if (m2 < 1e-12) break;
        var nx = x + ds * sg * e2[0] / m2, nz = z + ds * sg * e2[1] / m2;
        if (inside(nx, nz)) {   // 표면까지 이분법
          var lo = 0, hi = 1;
          for (var it = 0; it < 20; it++) { var t = (lo + hi) / 2; if (inside(x + t * (nx - x), z + t * (nz - z))) hi = t; else lo = t; }
          p.push([x + lo * (nx - x), z + lo * (nz - z)]); return { p: p, end: 'surf' };
        }
        x = nx; z = nz; p.push([x, z]);
        if (Math.abs(x) > 6 || z > 7 || z < -6) return { p: p, end: 'far' };
        if (stopNear && Math.hypot(x, z - st.a) < 0.04) return { p: p, end: 'q' };
      }
      return { p: p, end: 'far' };
    }
    function fieldLines(Q) {
      var out = [], q = st.q; if (Math.abs(q) < 1e-9 && st.mode !== 'chg') return out;
      var ends = [];
      if (Math.abs(q) > 1e-9) {
        var nl = 16, sg = q > 0 ? 1 : -1;
        for (var k = 0; k < nl; k++) {
          var al = (k + 0.5) * 2 * Math.PI / nl;
          var r = trace(Q, 0.03 * Math.sin(al), st.a + 0.03 * Math.cos(al), sg, false);
          r.rev = sg < 0; out.push(r);
          if (r.end === 'surf') ends.push(r.p[r.p.length - 1]);
        }
      }
      if (st.mode === 'neu' || st.mode === 'chg') {     // 구 표면에서 출발하거나 먼 곳에서 오는 선
        var ns = 28;
        for (k = 0; k < ns; k++) {
          var th = (k + 0.5) * 2 * Math.PI / ns, sx = Math.sin(th), sz = Math.cos(th);
          var e = Ef(Q, 1.0005 * sx, 1.0005 * sz), er = e[0] * sx + e[1] * sz;
          if (Math.abs(er) < 0.04) continue;
          var near = ends.some(function (p) { return Math.hypot(p[0] - sx, p[1] - sz) < 0.16; });
          if (near) continue;
          var s2 = er > 0 ? 1 : -1, r2 = trace(Q, 1.002 * sx, 1.002 * sz, s2, true);
          if (r2.end === 'q') continue;
          r2.rev = s2 < 0; out.push(r2);
        }
      }
      return out;
    }
    function drawInduced(T, L) {
      // 단면에서 σ 의 누적 비율이 같은 간격이 되는 곳에 부호를 찍는다
      var N = 18, i, us = [], cum = [0], M = 400, tot = 0, absTot = 0;
      if (st.mode === 'plane') { for (i = 0; i <= M; i++) us.push(-3 + 6 * i / M); }
      else { for (i = 0; i <= M; i++) us.push(-Math.PI + 2 * Math.PI * i / M); }
      var sg = us.map(function (u) { return sigma(st.mode === 'plane' ? Math.abs(u) : u); });
      for (i = 1; i <= M; i++) { absTot += Math.abs(sg[i]) * (us[i] - us[i - 1]); cum.push(absTot); }
      if (absTot <= 0) return;
      var maxAbs = Math.max.apply(null, sg.map(Math.abs));
      for (var k = 0; k < N; k++) {
        var t = (k + 0.5) / N * absTot, j = 1; while (j < M && cum[j] < t) j++;
        var u = us[j], s = sg[j]; if (Math.abs(s) < 0.03 * maxAbs) continue;
        var X, Y;
        if (st.mode === 'plane') { X = L.X(u); Y = L.Y(0) + 8; }
        else { X = L.X(0.84 * Math.sin(u)); Y = L.Y(0.84 * Math.cos(u)); }
        ctx.strokeStyle = s > 0 ? T.figRed : T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
        ctx.moveTo(X - 4, Y); ctx.lineTo(X + 4, Y); if (s > 0) { ctx.moveTo(X, Y - 4); ctx.lineTo(X, Y + 4); } ctx.stroke();
      }
    }
    function axes(T, g, xr, yr, xt, yt, xlab, ylab) {
      var X = function (v) { return g.x + (v - xr[0]) / (xr[1] - xr[0]) * g.w; }, Y = function (v) { return g.y + g.h - (v - yr[0]) / (yr[1] - yr[0]) * g.h; };
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(g.x, g.y); ctx.lineTo(g.x, g.y + g.h); ctx.lineTo(g.x + g.w, g.y + g.h); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.textAlign = 'center'; xt.forEach(function (v) { ctx.fillText(String(v), X(v), g.y + g.h + 13); });
      ctx.textAlign = 'right'; yt.forEach(function (v) { ctx.fillText(nice(v), g.x - 4, Y(v) + 4); });
      ctx.strokeStyle = T.figLine; ctx.globalAlpha = 0.7; ctx.beginPath();
      if (yr[0] < 0 && yr[1] > 0) { ctx.moveTo(g.x, Y(0)); ctx.lineTo(g.x + g.w, Y(0)); }
      ctx.stroke(); ctx.globalAlpha = 1;
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText(xlab, g.x + g.w / 2, g.y + g.h + 28);
      ctx.textAlign = 'left'; ctx.fillText(ylab, g.x - 40, g.y - 9);
      return { X: X, Y: Y };
    }
    function nice(v) { var a = Math.abs(v); var s = a === 0 ? '0' : (a >= 100 ? v.toFixed(0) : a >= 10 ? v.toFixed(0) : a >= 1 ? v.toFixed(1) : v.toFixed(2)); return s.replace('-', '−'); }
    function ticks(lo, hi, few) { var span = hi - lo, st0 = Math.pow(10, Math.floor(Math.log10(span / (few ? 2 : 4)))), m = span / st0; var step = m > 20 ? st0 * 5 : m > 8 ? st0 * 2 : st0; var o = []; for (var v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) o.push(+v.toFixed(10)); return o; }
    function graphs(T, L) {
      // ① σ
      var g = L.g1, plane = st.mode === 'plane', xr = plane ? [0, 30] : [0, 180], i, M = 180, xs = [], ys = [];
      for (i = 0; i <= M; i++) { var x = xr[0] + (xr[1] - xr[0]) * i / M; xs.push(x); ys.push(sigma(plane ? x / 10 : x * Math.PI / 180)); }
      var lo = Math.min(0, Math.min.apply(null, ys)), hi = Math.max(0, Math.max.apply(null, ys)); if (hi - lo < 1e-9) { hi = 1; lo = -1; }
      var pad = 0.08 * (hi - lo); lo -= pad; hi += pad;
      var A = axes(T, g, xr, [lo, hi], plane ? [0, 10, 20, 30] : [0, 45, 90, 135, 180], ticks(lo, hi, g.h < 130), plane ? 'ρ (cm, 평면 위 거리)' : 'θ (°, q 쪽이 0°)', 'σ (nC/m²)');
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath();
      xs.forEach(function (x, k) { var X = A.X(x), Y = A.Y(ys[k]); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.stroke();
      // ② F(a)
      g = L.g2; var xr2 = plane ? [0, 3.6] : [1, 3.6], yr = [-2, 1];
      A = axes(T, g, xr2, yr, plane ? [0, 1, 2, 3] : [1, 2, 3], [-2, -1, 0, 1], plane ? 'd/R' : 'a/R', 'F / (k·nC²/R²)');
      ctx.save(); ctx.beginPath(); ctx.rect(g.x, g.y, g.w, g.h); ctx.clip();
      if (!plane) {
        ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.5; ctx.beginPath();
        for (i = 0; i <= 300; i++) { var a = 1.005 + (xr2[1] - 1.005) * i / 300, f = -st.q * st.q / (4 * (a - 1) * (a - 1)); var Y = A.Y(Math.max(f, -5)); if (i) ctx.lineTo(A.X(a), Y); else ctx.moveTo(A.X(a), Y); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      var a0 = plane ? 0.05 : 1.005;
      for (i = 0; i <= 400; i++) { a = a0 + (xr2[1] - a0) * i / 400; f = forceUnit(a); Y = A.Y(Math.max(Math.min(f, 5), -5)); if (i) ctx.lineTo(A.X(a), Y); else ctx.moveTo(A.X(a), Y); }
      ctx.stroke();
      var fc = forceUnit(st.a);
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(A.X(st.a), A.Y(Math.max(Math.min(fc, 1.05), -2.05)), 4.5, 0, 7); ctx.fill();
      ctx.restore();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('척력 ↑', g.x + g.w - 2, A.Y(0) - 5); ctx.fillText('인력 ↓', g.x + g.w - 2, A.Y(0) + 13);
      if (!plane) { ctx.textAlign = 'right'; ctx.fillText('점선: 평면 공식 −kq²/4x²', g.x + g.w - 2, g.y + g.h - 6); }
    }
    function sci(v) {
      if (v === 0) return '0';
      var e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e);
      if (Math.abs(m) >= 9.995) { m /= 10; e += 1; }
      var sup = String(e).replace('-', '⁻').replace(/[0-9]/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; });
      return (Math.abs(m).toFixed(2)) + '×10' + sup;
    }
    function readouts() {
      var a = st.a, q = st.q, plane = st.mode === 'plane';
      rD.set(plane ? 'd = ' + (a * 10).toFixed(1) + ' cm' : 'a = ' + (a * 10).toFixed(1) + ' cm (a/R = ' + a.toFixed(2) + ')');
      if (plane) rImg.set('−q = ' + fmtQ(-q) + ', z = −d');
      else rImg.set("q′ = " + fmtQ(-q / a) + ', b = R²/a = ' + (10 / a).toFixed(2) + ' cm');
      var qc = plane ? 0 : centerQ();
      rCen.set(plane || st.mode === 'gnd' ? '없음' : fmtQ(qc));
      var F = forceUnit(a) * K * NC * NC / (Rm * Rm);
      rF.set(Math.abs(q) < 1e-9 ? '0' : sci(Math.abs(F)) + ' N, ' + (Math.abs(F) < 1e-15 ? '' : F > 0 ? '척력(멀어지는 쪽)' : '인력(도체 쪽)'));
      rInd.set(plane ? fmtQ(-q) : st.mode === 'gnd' ? fmtQ(-q / a) : st.mode === 'neu' ? '0 nC' : fmtQ(st.Q));
    }

    /* ── 끌기 ── */
    var dragging = false;
    function setFromPointer(e) {
      var r = c.getBoundingClientRect(), L = layout(), py = e.clientY - r.top, px = e.clientX - r.left;
      var z = L.iz(py), lo = st.mode === 'plane' ? 0.1 : 1.05;
      st.a = Math.max(lo, Math.min(3.6, z)); syncSl();
    }
    c.addEventListener('pointerdown', function (e) {
      var r = c.getBoundingClientRect(), L = layout(), px = e.clientX - r.left, py = e.clientY - r.top, m = L.m;
      if (px < m.x || px > m.x + m.s || py < m.y || py > m.y + m.s) return;
      dragging = true; try { c.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ }
      setFromPointer(e);
    });
    c.addEventListener('pointermove', function (e) { if (dragging) setFromPointer(e); });
    ['pointerup', 'pointercancel'].forEach(function (ev) { c.addEventListener(ev, function () { dragging = false; }); });

    sync();
    api.onResize(draw);
    draw();
  },
});
