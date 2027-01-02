/* 지구물리학 3 ⑩: 속도–깊이 구조를 바꾸며 파선과 주시 곡선을 스넬 법칙으로 추적한다 */
(function () {
  'use strict';
  var RAD = Math.PI / 180, ZM = 100;
  /* 구조: 마디 다섯 [깊이, 속도](같은 깊이 둘이면 계단), 마지막 마디 아래는 기울기 g 로 100 km 까지 */
  var PRE = {
    even: { name: '고르게 커짐', n: [[0, 5], [20, 6], [40, 7], [60, 8], [80, 9]], g: 0.05 },
    low: { name: '저속도층', n: [[0, 5], [20, 6], [20, 5.2], [30, 5.2], [30, 5.9]], g: 0.05 },
    steep: { name: '가파르게 커짐', n: [[0, 5], [25, 5.6], [35, 7.8], [60, 8.4], [80, 8.9]], g: 0.025 },
    slow: { name: '깊을수록 느려짐', n: [[0, 8], [20, 7.4], [40, 6.8], [60, 6.2], [80, 5.6]], g: -0.03 },
  };
  function full(nd, g) { var l = nd[nd.length - 1]; return l[0] >= ZM ? nd.slice() : nd.concat([[ZM, Math.max(1, l[1] + g * (ZM - l[0]))]]); }
  /* p = sin i0 / V0. 돌아오면 { x, T, z, pts }(왕복), 100 km 아래로 내려가면 { lost, pts } */
  function trace(m, p) {
    var x = 0, T = 0, pts = [[0, 0]], N = 16;
    function done(z) { return { x: 2 * x, T: 2 * T, z: z, pts: pts.concat(pts.slice(0, -1).reverse().map(function (q) { return [2 * x - q[0], q[1]]; })) }; }
    for (var k = 0; k + 1 < m.length; k++) {
      var z1 = m[k][0], v1 = m[k][1], z2 = m[k + 1][0], v2 = m[k + 1][1], dz = z2 - z1;
      if (p * v1 >= 1 - 1e-13) return done(z1);
      if (dz < 1e-9) { if (p * v2 >= 1) return done(z1); continue; }
      var a = (v2 - v1) / dz, i1 = Math.asin(p * v1);
      if (Math.abs(a) < 1e-7) { x += dz * Math.tan(i1); T += dz / (v1 * Math.cos(i1)); pts.push([x, z2]); continue; }
      var turn = p * v2 >= 1, i2 = turn ? Math.PI / 2 : Math.asin(p * v2);
      for (var j = 1; j <= N; j++) { var i = i1 + (i2 - i1) * j / N; pts.push([x + (Math.cos(i1) - Math.cos(i)) / (p * a), z1 + (Math.sin(i) / p - v1) / a]); }
      x += (Math.cos(i1) - Math.cos(i2)) / (p * a);
      T += Math.log(Math.tan(i2 / 2) / Math.tan(i1 / 2)) / a;
      if (turn) return done(pts[pts.length - 1][1]);
    }
    return { lost: true, pts: pts };
  }
  /* 모든 각을 훑어 지표에 닿는 거리의 빈 구간을 찾는다. 속도의 극대(그보다 깊은 곳이 느려지는 마디)에서 가지를 나눈다 */
  function shadows(m) {
    var v0 = m[0][1], mx = v0, br = [v0], k;
    for (k = 0; k < m.length; k++) {
      if (m[k][1] > mx) mx = m[k][1];
      if (k + 1 < m.length && m[k][1] >= mx && m[k + 1][1] <= m[k][1]) br.push(mx);         // 고른 층의 꼭대기에서도 닿는 거리가 끊긴다
    }
    if (mx <= v0) return { none: true, gaps: [] };
    br.push(mx);
    var iv = [];
    for (k = 0; k + 1 < br.length; k++) {
      var a = br[k], b = br[k + 1]; if (b - a < 1e-6) continue;
      var lo = Infinity, hi = -Infinity, n = 1200;
      for (var j = 0; j <= n; j++) {
        var s = j / n; s = s * s * (3 - 2 * s);                       // 두 끝을 촘촘히
        var u = a + (b - a) * (1e-7 + (1 - 2e-7) * s), r = trace(m, 1 / u);
        if (!r.lost) { lo = Math.min(lo, r.x); hi = Math.max(hi, r.x); }
      }
      if (hi >= lo) iv.push([lo, hi]);
    }
    iv.sort(function (p, q) { return p[0] - q[0]; });
    var gaps = [], end = m[1][1] === v0 && iv.length ? iv[0][0] : 0;     // 맨 위가 고른 층이면 가까운 곳에는 지표를 따라온 파가 있다
    iv.forEach(function (q) { if (q[0] > end + 2) gaps.push([end, q[0]]); end = Math.max(end, q[1]); });
    return { gaps: gaps, xmax: end };
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { PRE: PRE, full: full, trace: trace, shadows: shadows }; return; }

  Sims.register('mj-snell-ray-tracing', {
    title: '스넬 파선 추적 — 속도 구조가 주시 곡선에 남기는 자국',
    caption: '왼쪽 속도–깊이 곡선의 마디 다섯을 끌어 옮기거나(위아래로도 움직인다) 아래 조절 막대로 속도를 바꾸면, sin i = pV 로 파선을 다시 추적해 지표에 닿는 거리와 시간을 점으로 찍는다. 구조 단추를 차례로 눌러 한 줄로 이어진 점, 가운데가 빈 점, 겹친 점을 견주어 본다. 속도는 깊이로만 변하고 지표는 평평하다고 보았으며, 깊이 100 km 아래로 내려간 파선은 쫓지 않는다. 파선 칸은 깊이를 거리보다 늘여 그렸다. 속도가 계단으로 뛰는 곳에서는 전반사된 파선만 그린다. 저속도층의 값은 활동 B 의 모형과 일부러 다르게 두었다.',
    init: function (api) {
      var st = { key: 'even', n: null, g: 0, sel: 1, a0: 32, a1: 86, hi: 45 }, m, sh, VMIN = 3, VMAX = 10, XM = 360, TM = 60, geo = {}, sync = false;
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.66; }, label: '속도와 깊이의 곡선, 파선 다발, 주시 곡선' }), ctx = cv.ctx;
      var rP = api.readout('고른 파선의 p '), rZ = api.readout('가장 깊은 점 '), rV = api.readout('그곳의 속도 1/p '), rX = api.readout('지표에 닿은 곳 '), rS = api.readout('파선이 닿지 않는 구간 ');
      var g = api.group(), btn = {};
      Object.keys(PRE).forEach(function (k) { btn[k] = api.button(PRE[k].name, function () { load(k); }, { toggle: true, pressed: k === 'even', parent: g }); });
      var g2 = api.group(), nb = [0, 1, 2, 3, 4].map(function (i) { return api.button('마디 ' + (i + 1), function () { pick(i); }, { toggle: true, pressed: i === 1, parent: g2 }); });
      var sV = api.slider({ id: 'mj-snell-ray-tracing-v', label: '고른 마디의 속도', min: VMIN, max: VMAX, step: 0.05, value: 6, format: function (v) { return v.toFixed(2) + ' km/s'; }, onInput: function (v) { if (sync) return; st.n[st.sel][1] = v; touched(); } });
      var deg = function (v) { return v.toFixed(0) + '°'; };
      var sA = api.slider({ id: 'mj-snell-ray-tracing-a0', label: '떠나는 각: 가장 작은 값', min: 10, max: 80, step: 1, value: st.a0, format: deg, onInput: function (v) { st.a0 = v; if (st.a1 < v + 4) { st.a1 = v + 4; sB.set(st.a1); } draw(); } });
      var sB = api.slider({ id: 'mj-snell-ray-tracing-a1', label: '떠나는 각: 가장 큰 값', min: 20, max: 88, step: 1, value: st.a1, format: deg, onInput: function (v) { st.a1 = v; if (st.a0 > v - 4) { st.a0 = v - 4; sA.set(st.a0); } draw(); } });
      api.slider({ id: 'mj-snell-ray-tracing-hi', label: '강조할 파선의 떠나는 각', min: 10, max: 88, step: 0.5, value: st.hi, format: function (v) { return v.toFixed(1) + '°'; }, onInput: function (v) { st.hi = v; draw(); } });

      function press(k) { Object.keys(btn).forEach(function (q) { btn[q].setAttribute('aria-pressed', q === k ? 'true' : 'false'); }); }
      function load(k) { st.key = k; st.n = PRE[k].n.map(function (q) { return q.slice(); }); st.g = PRE[k].g; press(k); pick(st.sel); }
      function touched() { st.key = ''; press(''); calc(); draw(); }
      function pick(i) { st.sel = i; nb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); sync = true; sV.set(st.n[i][1]); sync = false; calc(); draw(); }
      function calc() { m = full(st.n, st.g); sh = shadows(m); }

      function pos(e) { var r = cv.canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
      function near(p) { var b = -1, d = 24 * 24; st.n.forEach(function (q, i) { var dx = geo.vx(q[1]) - p[0], dy = geo.vz(q[0]) - p[1], s = dx * dx + dy * dy; if (s < d) { d = s; b = i; } }); return b; }
      var drag = -1; cv.canvas.style.touchAction = 'pan-y';
      cv.canvas.addEventListener('pointerdown', function (e) { var i = near(pos(e)); if (i < 0) return; drag = i; pick(i); try { cv.canvas.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ } e.preventDefault(); });
      cv.canvas.addEventListener('touchstart', function (e) { var t = e.touches[0]; if (t && near(pos(t)) >= 0) e.preventDefault(); }, { passive: false });
      cv.canvas.addEventListener('pointermove', function (e) {
        var p = pos(e); if (drag < 0) { cv.canvas.style.cursor = near(p) >= 0 ? 'grab' : ''; return; }
        var i = drag, v = Math.round(Math.max(VMIN, Math.min(VMAX, geo.iv(p[0]))) * 20) / 20;
        if (i > 0) { var lo = st.n[i - 1][0], hi = i < 4 ? st.n[i + 1][0] : 95; st.n[i][0] = Math.max(lo, Math.min(hi, Math.round(geo.iz(p[1])))); }
        st.n[i][1] = v; sync = true; sV.set(v); sync = false; touched();
      });
      ['pointerup', 'pointercancel'].forEach(function (n) { cv.canvas.addEventListener(n, function () { drag = -1; }); });

      function readouts(r, p) {
        rP.set(p.toFixed(4) + ' s/km');
        if (r.lost) { rZ.set('100 km 보다 깊음'); rV.set('100 km 안에 없음'); rX.set('돌아오지 않음'); }
        else { rZ.set(r.z.toFixed(1) + ' km'); rV.set((1 / p).toFixed(2) + ' km/s'); rX.set(r.x.toFixed(0) + ' km, ' + r.T.toFixed(1) + ' s'); }
        rS.set(sh.none ? '돌아오는 파선이 없음' : sh.gaps.length ? sh.gaps.map(function (q) { return '약 ' + q[0].toFixed(0) + ' ~ ' + q[1].toFixed(0) + ' km'; }).join(', ') : '없음');
      }
      function draw() {
        if (!m) return;
        var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560;
        var A, B, C;
        if (small) { A = box(46, 30, w - 58, h * 0.24); B = box(46, h * 0.24 + 82, w - 58, h * 0.25); C = box(46, h * 0.49 + 128, w - 58, h - (h * 0.49 + 128) - 38); }
        else { A = box(46, 30, w * 0.26, h - 48); var bx = 46 + w * 0.26 + 52, bw = w - bx - 14; B = box(bx, 30, bw, (h - 48) * 0.42); C = box(bx, 30 + (h - 48) * 0.42 + 44, bw, h - (30 + (h - 48) * 0.42 + 44) - 38); }
        ctx.clearRect(0, 0, w, h); ctx.lineJoin = 'round';
        geo.vx = function (v) { return A.x + (v - VMIN) / (VMAX - VMIN) * A.w; }; geo.vz = function (z) { return A.y + z / ZM * A.h; };
        geo.iv = function (x) { return VMIN + (x - A.x) / A.w * (VMAX - VMIN); }; geo.iz = function (y) { return (y - A.y) / A.h * ZM; };
        var bxx = function (x) { return B.x + x / XM * B.w; }, bz = function (z) { return B.y + z / ZM * B.h; }, ct = function (t) { return C.y + C.h - t / TM * C.h; };
        // 틀과 눈금
        [A, B, C].forEach(function (b, i) { ctx.fillStyle = i === 1 ? T.figSoftTeal : T.figPanel; ctx.fillRect(b.x, b.y, b.w, b.h); });
        ctx.font = '11px ' + T.fontBody; ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted;
        ctx.textAlign = 'center'; for (var v = 3; v <= 10; v++) { seg(geo.vx(v), A.y, geo.vx(v), A.y + A.h); ctx.fillText(String(v), geo.vx(v), A.y - 5); }
        for (var x = 0; x <= XM; x += small ? 100 : 50) { seg(bxx(x), C.y, bxx(x), C.y + C.h); ctx.fillText(String(x), bxx(x), C.y + C.h + 14); }
        ctx.textAlign = 'right'; for (var z = 0; z <= 100; z += (small ? 50 : 20)) { seg(A.x, geo.vz(z), A.x + A.w, geo.vz(z)); ctx.fillText(String(z), A.x - 5, geo.vz(z) + 4); }
        for (z = 0; z <= 100; z += 50) { ctx.fillText(String(z), B.x - 8, bz(z) + 4); }
        for (var t = 0; t <= TM; t += 20) { seg(C.x, ct(t), C.x + C.w, ct(t)); ctx.fillText(String(t), C.x - 5, ct(t) + 4); }
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('속도 (km/s)', A.x, A.y - 18); ctx.fillText('파선 다발 (30개)', B.x, B.y - 8);
        ctx.fillText('주시 곡선', C.x + 6, C.y + 15); ctx.textAlign = 'center'; ctx.fillText('거리 (km)', C.x + C.w / 2, C.y + C.h + 30);
        vlab('깊이 (km)', A.x - 32, A.y + A.h / 2); vlab('깊이 (km)', B.x - 32, B.y + B.h / 2); vlab('시간 (s)', C.x - 32, C.y + C.h / 2);
        // 속도 곡선
        poly(st.n.map(function (q) { return [geo.vx(q[1]), geo.vz(q[0])]; }), T.figBlue, 2.6);
        ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip(); var l = st.n[4], e = m[m.length - 1]; poly([[geo.vx(l[1]), geo.vz(l[0])], [geo.vx(e[1]), geo.vz(e[0])]], T.figBlue, 2.2, [6, 4]); ctx.restore();
        // 파선 다발
        var N = 30, dots = [];
        ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y - 1, B.w, B.h + 1); ctx.clip();
        for (var k = 0; k < N; k++) {
          var i0 = st.a0 + (st.a1 - st.a0) * k / (N - 1), r = trace(m, Math.sin(i0 * RAD) / m[0][1]);
          poly(r.pts.map(function (q) { return [bxx(q[0]), bz(q[1])]; }), r.lost ? T.figMuted : T.figTeal, 1, r.lost ? [3, 3] : []);
          if (!r.lost) dots.push([r.x, r.T]);
        }
        var ph = Math.sin(st.hi * RAD) / m[0][1], H = trace(m, ph);
        poly(H.pts.map(function (q) { return [bxx(q[0]), bz(q[1])]; }), T.figRed, 3);
        if (!H.lost && H.x / 2 <= XM) dot(bxx(H.x / 2), bz(H.z), 4.5, T.figRed, T.figPanel);
        ctx.restore();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; seg(B.x, B.y, B.x + B.w, B.y); dot(B.x, B.y, 5, T.figInk, T.figAmber);
        if (!H.lost) { ctx.setLineDash([3, 3]); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4; seg(A.x, geo.vz(H.z), geo.vx(1 / ph), geo.vz(H.z)); ctx.setLineDash([]); if (1 / ph <= VMAX) dot(geo.vx(1 / ph), geo.vz(H.z), 4, T.figRed, T.figPanel); }
        // 주시 곡선의 점
        ctx.save(); ctx.beginPath(); ctx.rect(C.x - 1, C.y, C.w + 2, C.h); ctx.clip();
        dots.forEach(function (q) { dot(bxx(q[0]), ct(q[1]), 3, T.figTeal, T.figTeal); });
        if (!H.lost) dot(bxx(H.x), ct(H.T), 5.5, T.figRed, T.figPanel);
        ctx.restore();
        if (!dots.length) { ctx.fillStyle = T.figInk; ctx.font = '13px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('지표로 돌아온 파선이 없다', C.x + C.w / 2, C.y + C.h / 2); }
        // 마디
        st.n.forEach(function (q, i) { var X = geo.vx(q[1]), Y = geo.vz(q[0]); dot(X, Y, i === st.sel ? 8 : 6.5, T.figBlue, T.figPanel); ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = X > A.x + A.w - 22 ? 'right' : 'left'; ctx.fillText(String(i + 1), X + (X > A.x + A.w - 22 ? -11 : 11), Y + (i === 1 && Math.abs(st.n[2][0] - q[0]) < 4 ? -5 : 13)); });
        readouts(H, ph);
      }
      function box(x, y, w, h) { return { x: x, y: y, w: w, h: h }; }
      function vlab(s, x, y) { ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText(s, 0, 0); ctx.restore(); }
      function seg(a, b, c, d) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
      function poly(p, c, lw, dash) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); }
      function dot(x, y, r, c, f) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.stroke(); }
      api.onResize(draw); load('even');
    },
  });
})();
