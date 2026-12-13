/* 고체물리학 1 결정 구조와 역격자: 2차원 격자 ↔ 역격자 ↔ 브릴루앙 영역 ↔ 에발트 원 */
(function () {
  // ── 계산(브라우저와 node 점검에서 함께 쓴다) ──
  var TAU = 2 * Math.PI;
  function vecs(L1, L2, gamDeg, rotDeg) {
    var r = rotDeg * Math.PI / 180, g = gamDeg * Math.PI / 180;
    return { a1: [L1 * Math.cos(r), L1 * Math.sin(r)], a2: [L2 * Math.cos(r + g), L2 * Math.sin(r + g)] };
  }
  function recip(a1, a2) {            // b_i·a_j = 2π δ_ij  (B = 2π (A⁻¹)ᵀ)
    var det = a1[0] * a2[1] - a1[1] * a2[0];
    return { b1: [TAU * a2[1] / det, -TAU * a2[0] / det], b2: [-TAU * a1[1] / det, TAU * a1[0] / det], area: Math.abs(det) };
  }
  function clip(poly, n, d) {          // n·p ≤ d 쪽만 남긴다
    var out = [];
    for (var i = 0; i < poly.length; i++) {
      var P = poly[i], Q = poly[(i + 1) % poly.length];
      var s1 = n[0] * P[0] + n[1] * P[1] - d, s2 = n[0] * Q[0] + n[1] * Q[1] - d;
      if (s1 <= 0) out.push(P);
      if (s1 * s2 < 0) { var t = s1 / (s1 - s2); out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]); }
    }
    return out;
  }
  function points(b1, b2, R) {         // |G| ≤ R 인 격자점(원점 제외), 짧은 것부터
    var out = [], m = Math.ceil(R / Math.min(Math.hypot(b1[0], b1[1]), Math.hypot(b2[0], b2[1]))) + 3;
    var det = Math.abs(b1[0] * b2[1] - b1[1] * b2[0]), lmax = Math.max(Math.hypot(b1[0], b1[1]), Math.hypot(b2[0], b2[1]));
    m = Math.max(m, Math.ceil(R * lmax / det) + 2);
    for (var h = -m; h <= m; h++) for (var k = -m; k <= m; k++) {
      if (!h && !k) continue;
      var G = [h * b1[0] + k * b2[0], h * b1[1] + k * b2[1]], g = Math.hypot(G[0], G[1]);
      if (g <= R + 1e-9) out.push({ h: h, k: k, G: G, g: g });
    }
    out.sort(function (p, q) { return p.g - q.g; });
    return out;
  }
  function wsCell(b1, b2) {            // 첫째 브릴루앙 영역(= 위그너–자이츠 세포) 다각형
    var R = 3 * Math.max(Math.hypot(b1[0], b1[1]), Math.hypot(b2[0], b2[1]));
    var poly = [[-R, -R], [R, -R], [R, R], [-R, R]];
    points(b1, b2, R).forEach(function (p) { poly = clip(poly, p.G, p.g * p.g / 2); });
    var out = [];
    poly.forEach(function (v) { if (!out.some(function (w) { return Math.hypot(v[0] - w[0], v[1] - w[1]) < 1e-9; })) out.push(v); });
    return out;
  }
  function zoneOf(kx, ky, Gs) {        // 1 + (원점보다 가까운 역격자점의 수)
    var k2 = kx * kx + ky * ky, c = 1;
    for (var i = 0; i < Gs.length; i++) {
      var dx = kx - Gs[i].G[0], dy = ky - Gs[i].G[1];
      if (dx * dx + dy * dy < k2) { c++; if (c > 3) return 4; }
    }
    return c;
  }
  function basisS2(h, k, u, v) {       // 같은 원자 2개: |S|²/4,  S = 1 + e^{−i G·r₂}
    var ph = TAU * (h * u + k * v);
    return ((1 + Math.cos(ph)) * (1 + Math.cos(ph)) + Math.sin(ph) * Math.sin(ph)) / 4;
  }
  function ewald(b1, b2, lam, tol) {   // 입사 방향 +x, k 의 끝이 원점. 원 위(±tol·k)의 점
    var k = TAU / lam, C = [-k, 0];
    return points(b1, b2, 2 * k).filter(function (p) {
      return Math.abs(Math.hypot(p.G[0] - C[0], p.G[1] - C[1]) - k) <= tol * k;
    }).map(function (p) {
      return { h: p.h, k: p.k, G: p.G, d: TAU / p.g, theta: Math.asin(Math.min(1, p.g / (2 * k))) * 180 / Math.PI };
    });
  }
  var calc = { vecs: vecs, recip: recip, wsCell: wsCell, zoneOf: zoneOf, points: points, basisS2: basisS2, ewald: ewald };
  if (typeof module !== 'undefined' && module.exports) module.exports = calc;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-reciprocal-ewald', {
    title: '2차원 격자 ↔ 역격자 ↔ 브릴루앙 영역 ↔ 에발트 원',
    caption: '왼쪽은 실공간 격자(검은 점), 오른쪽은 역격자(파랑 점)이다. 왼쪽에서 빨간 화살표 a₁, a₂ 의 끝을 끌거나 미끄럼 막대로 길이(1~3 Å)와 사잇각(45°~135°)을 바꾸면, a_i·b_j = 2πδ_ij 로 계산한 b₁, b₂ 와 첫째(노랑)·둘째(주황)·셋째(연두) 브릴루앙 영역이 바로 따라 바뀐다. 실공간에서 늘린 방향으로 역격자는 줄어든다. ‘작도 보기’는 원점에서 가까운 역격자점부터 수직 이등분선을 하나씩 긋는다. 초록 육각형·다각형은 실공간의 위그너–자이츠 세포이다. ‘회절’을 켜면 입사 파수 k(오른쪽 방향, 반지름 2π/λ 의 에발트 원)를 그리고, 파장과 결정 회전각을 바꾸어 원 위 ±2 % 안에 든 역격자점을 밝히고 그 점의 (hk), d, 브래그 각 θ, Δk = G 를 보여 준다. ‘기저 2개’를 켜면 같은 원자 둘의 구조 인자 |S|² 로 역격자점의 밝기를 칠한다(보라 원자를 끌어 옮길 수 있다). 2차원 격자, 탄성 산란, 한 번 산란(운동학적 근사)을 가정했다.',
    init: function (api) {
      var st = { L1: 2.0, L2: 2.0, gam: 90, rot: 0, basis2: false, u: 0.5, v: 0.5, diff: false, lam: 1.5, anim: -1 };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.95 : 0.52; }, label: '실공간 격자와 역격자, 브릴루앙 영역, 에발트 원' });
      var ctx = cv.ctx, view = null;

      var rdA = api.readout('|b₁|, |b₂| '), rdB = api.readout('b₁·b₂ 사잇각 '), rdC = api.readout('첫째 영역 넓이 '), rdD = api.readout('원 위의 점 ');
      var gp = api.group();
      function preset(lab, L1, L2, g) {
        api.button(lab, function () { st.L1 = L1; st.L2 = L2; st.gam = g; st.anim = -1; if (st.basis2) defaultBasis(); sync(); }, { parent: gp });
      }
      preset('정사각', 2.0, 2.0, 90); preset('직사각', 2.0, 2.8, 90); preset('중심 직사각', 2.0, 2.0, 70); preset('육각', 2.0, 2.0, 120); preset('사각', 2.0, 2.6, 75);
      var g2 = api.group();
      var bBasis = api.button('기저 2개', function (b) { st.basis2 = !st.basis2; b.setAttribute('aria-pressed', st.basis2); if (st.basis2) defaultBasis(); draw(); }, { toggle: true, parent: g2 });
      var bBuild = api.button('작도 보기', function () { startBuild(); }, { parent: g2 });
      var bDiff = api.button('회절', function (b) { st.diff = !st.diff; b.setAttribute('aria-pressed', st.diff); draw(); }, { toggle: true, parent: g2 });
      var sL1 = api.slider({ id: 'mj-reciprocal-ewald-l1', label: '|a₁|', min: 1, max: 3, step: 0.01, value: st.L1, format: function (v) { return v.toFixed(2) + ' Å'; }, onInput: function (v) { st.L1 = v; st.anim = -1; draw(); } });
      var sL2 = api.slider({ id: 'mj-reciprocal-ewald-l2', label: '|a₂|', min: 1, max: 3, step: 0.01, value: st.L2, format: function (v) { return v.toFixed(2) + ' Å'; }, onInput: function (v) { st.L2 = v; st.anim = -1; draw(); } });
      var sG = api.slider({ id: 'mj-reciprocal-ewald-gam', label: '사잇각', min: 45, max: 135, step: 0.5, value: st.gam, format: function (v) { return v.toFixed(1) + '°'; }, onInput: function (v) { st.gam = v; st.anim = -1; draw(); } });
      var sLam = api.slider({ id: 'mj-reciprocal-ewald-lam', label: '파장 λ (회절)', min: 0.5, max: 3, step: 0.01, value: st.lam, format: function (v) { return v.toFixed(2) + ' Å'; }, onInput: function (v) { st.lam = v; draw(); } });
      var sRot = api.slider({ id: 'mj-reciprocal-ewald-rot', label: '결정 회전각 (회절)', min: 0, max: 360, step: 0.5, value: st.rot, format: function (v) { return v.toFixed(1) + '°'; }, onInput: function (v) { st.rot = v; draw(); } });

      function defaultBasis() { if (Math.abs(st.gam - 120) < 1e-6 && Math.abs(st.L1 - st.L2) < 1e-6) { st.u = 2 / 3; st.v = 1 / 3; } else { st.u = 0.5; st.v = 0.5; } }
      function sync() { sL1.input.value = st.L1; sL2.input.value = st.L2; sG.input.value = st.gam;
        [sL1, sL2, sG].forEach(function (s) { s.input.dispatchEvent(new Event('input')); }); draw(); }

      var loop = api.loop(function (dt) {
        if (st.anim < 0) { loop.pause(); return; }
        st.animT = (st.animT || 0) + dt;
        if (st.animT > 0.45) { st.animT = 0; st.anim++; draw(); }
        if (st.anim > st.animMax) { st.anim = -1; loop.pause(); draw(); }
      });
      function startBuild() {
        if (api.reduced) {                      // 움직임 줄이기: 누를 때마다 한 줄씩
          if (st.anim < 0) st.anim = 1; else st.anim++;
          if (st.anim > st.animMax) st.anim = -1;
          draw(); return;
        }
        st.anim = 1; st.animT = 0; draw(); loop.play();
      }

      function arrow(x1, y1, x2, y2, col, wd) {
        var a = Math.atan2(y2 - y1, x2 - x1), hl = 9 + wd;
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = wd;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - hl * 0.8 * Math.cos(a), y2 - hl * 0.8 * Math.sin(a)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hl * Math.cos(a - 0.38), y2 - hl * Math.sin(a - 0.38));
        ctx.lineTo(x2 - hl * Math.cos(a + 0.38), y2 - hl * Math.sin(a + 0.38)); ctx.closePath(); ctx.fill();
      }
      function label(t, x, y, col, font, al) { ctx.fillStyle = col; ctx.font = font; ctx.textAlign = al || 'left'; ctx.fillText(t, x, y); }

      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
        ctx.clearRect(0, 0, w, h);
        var V = calc.vecs(st.L1, st.L2, st.gam, st.rot), a1 = V.a1, a2 = V.a2, R = calc.recip(a1, a2), b1 = R.b1, b2 = R.b2;
        var side = narrow ? Math.min(w, h / 2) : Math.min(w / 2, h);
        var pR = narrow ? { x: 0, y: 0, s: side } : { x: 0, y: 0, s: side }, pK = narrow ? { x: 0, y: side, s: side } : { x: w / 2, y: 0, s: side };
        if (!narrow) { pR.x = (w / 2 - side) / 2; pK.x = w / 2 + (w / 2 - side) / 2; } else { pR.x = pK.x = (w - side) / 2; }
        // ── 실공간 판
        var sR = (side / 2 - 14) / 4.6, cRx = pR.x + side / 2, cRy = pR.y + side / 2 + 6;
        function XR(p) { return [cRx + sR * p[0], cRy - sR * p[1]]; }
        ctx.save(); ctx.beginPath(); ctx.rect(pR.x + 2, pR.y + 22, side - 4, side - 26); ctx.clip();
        ctx.fillStyle = T.figPanel; ctx.fillRect(pR.x + 2, pR.y + 22, side - 4, side - 26);
        // 위그너–자이츠 세포(실공간): 같은 수직 이등분 작도를 실공간 격자에 한다
        var ws = calc.wsCell(a1, a2);
        ctx.beginPath(); ws.forEach(function (p, i) { var q = XR(p); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath();
        ctx.fillStyle = T.figSoftGreen; ctx.fill(); ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.6; ctx.stroke();
        // 기본 세포
        var c4 = [[0, 0], a1, [a1[0] + a2[0], a1[1] + a2[1]], a2].map(XR);
        ctx.beginPath(); c4.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath();
        ctx.fillStyle = T.figSoftRed; ctx.globalAlpha = 0.7; ctx.fill(); ctx.globalAlpha = 1;
        var lat = calc.points(a1, a2, 9.5);
        lat.push({ G: [0, 0] });
        lat.forEach(function (p) {
          var q = XR(p.G); ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(q[0], q[1], 3.6, 0, TAU); ctx.fill();
          if (st.basis2) {
            var r2 = [p.G[0] + st.u * a1[0] + st.v * a2[0], p.G[1] + st.u * a1[1] + st.v * a2[1]], q2 = XR(r2);
            ctx.fillStyle = T.figViolet; ctx.beginPath(); ctx.arc(q2[0], q2[1], 3.6, 0, TAU); ctx.fill();
          }
        });
        ctx.restore();
        var o = XR([0, 0]), t1 = XR(a1), t2 = XR(a2);
        arrow(o[0], o[1], t1[0], t1[1], T.figRed, 2.4); arrow(o[0], o[1], t2[0], t2[1], T.figRed, 2.4);
        [t1, t2].forEach(function (t) { ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(t[0], t[1], 8, 0, TAU); ctx.stroke(); });
        label('a₁', t1[0] + 10, t1[1] + 16, T.figRed, '700 13px ' + T.fontBody);
        label('a₂', t2[0] + 10, t2[1] - 4, T.figRed, '700 13px ' + T.fontBody);
        var hb = null;
        if (st.basis2) {
          hb = XR([st.u * a1[0] + st.v * a2[0], st.u * a1[1] + st.v * a2[1]]);
          ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hb[0], hb[1], 8, 0, TAU); ctx.stroke();
        }
        label('실공간 (Å)', pR.x + 6, pR.y + 16, T.figInk, '600 13px ' + T.fontBody);
        label('초록: 위그너–자이츠 세포', pR.x + side - 6, pR.y + 16, T.figGreen, '12px ' + T.fontBody, 'right');
        // 1 Å 눈금
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(pR.x + 12, pR.y + side - 10); ctx.lineTo(pR.x + 12 + sR, pR.y + side - 10); ctx.stroke();
        label('1 Å', pR.x + 16 + sR, pR.y + side - 6, T.figMuted, '11px ' + T.fontBody);

        // ── 역격자 판
        var bmax = Math.max(Math.hypot(b1[0], b1[1]), Math.hypot(b2[0], b2[1]));
        var kmag = TAU / st.lam, cxk = 0, half = 2.35 * bmax;
        if (st.diff) { cxk = -0.72 * kmag; half = Math.max(1.32 * kmag, 1.6 * bmax); }
        var sK = (side / 2 - 14) / half, cKx = pK.x + side / 2 - sK * cxk, cKy = pK.y + side / 2 + 6;
        function XK(p) { return [cKx + sK * p[0], cKy - sK * p[1]]; }
        ctx.save(); ctx.beginPath(); ctx.rect(pK.x + 2, pK.y + 22, side - 4, side - 26); ctx.clip();
        ctx.fillStyle = T.figPanel; ctx.fillRect(pK.x + 2, pK.y + 22, side - 4, side - 26);
        var showZones = st.anim < 0;
        var Gz = calc.points(b1, b2, 4.2 * bmax);
        if (showZones) {
          var cols = [null, T.figAmber, T.figSoftRed, T.figSoftGreen], step = 2, lim2 = Math.pow(2.2 * bmax, 2);
          for (var py = pK.y + 22; py < pK.y + side - 4; py += step) {
            var run = 0, runZ = 0, runX = 0;
            for (var px = pK.x + 2; px <= pK.x + side - 2; px += step) {
              var kx = (px + step / 2 - cKx) / sK, ky = (cKy - py - step / 2) / sK;
              var z = (kx * kx + ky * ky > lim2) ? 4 : calc.zoneOf(kx, ky, Gz);
              if (z !== runZ) { if (runZ && runZ < 4) { ctx.globalAlpha = runZ === 1 ? 0.55 : 1; ctx.fillStyle = cols[runZ]; ctx.fillRect(runX, py, px - runX, step); } runZ = z; runX = px; }
            }
            if (runZ && runZ < 4) { ctx.globalAlpha = runZ === 1 ? 0.55 : 1; ctx.fillStyle = cols[runZ]; ctx.fillRect(runX, py, pK.x + side - 2 - runX, step); }
          }
          ctx.globalAlpha = 1;
        }
        // 작도(수직 이등분선)
        var near = calc.points(b1, b2, 2.05 * bmax);
        st.animMax = near.length;
        var nLines = st.anim < 0 ? near.length : Math.min(st.anim, near.length);
        for (var i = 0; i < nLines; i++) {
          var G = near[i].G, gl = near[i].g, tdir = [-G[1] / gl, G[0] / gl], m = [G[0] / 2, G[1] / 2];
          var pa = XK([m[0] - 4 * bmax * tdir[0], m[1] - 4 * bmax * tdir[1]]), pb = XK([m[0] + 4 * bmax * tdir[0], m[1] + 4 * bmax * tdir[1]]);
          ctx.strokeStyle = T.figMuted; ctx.lineWidth = (st.anim >= 0 && i === nLines - 1) ? 2 : 0.8; ctx.setLineDash([]);
          ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
          if (st.anim >= 0 && i === nLines - 1) { var q0 = XK([0, 0]), q1 = XK(G); ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figRed; ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); ctx.stroke(); ctx.setLineDash([]); }
        }
        var bz = calc.wsCell(b1, b2);
        ctx.beginPath(); bz.forEach(function (p, i) { var q = XK(p); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; if (showZones || st.anim > st.animMax - 1) ctx.stroke();
        // 역격자점
        var lit = st.diff ? calc.ewald(b1, b2, st.lam, 0.02) : [];
        var litKey = {}; lit.forEach(function (p) { litKey[p.h + ',' + p.k] = p; });
        var all = calc.points(b1, b2, Math.hypot(half + Math.abs(cxk), half) + bmax);
        all.push({ h: 0, k: 0, G: [0, 0], g: 0 });
        var spacing = Math.min(Math.hypot(b1[0], b1[1]), Math.hypot(b2[0], b2[1])) * sK;
        all.forEach(function (p) {
          var q = XK(p.G), S2 = st.basis2 ? calc.basisS2(p.h, p.k, st.u, st.v) : 1;
          ctx.globalAlpha = 0.18 + 0.82 * S2;
          ctx.fillStyle = (p.h || p.k) ? T.figBlue : T.figInk;
          ctx.beginPath(); ctx.arc(q[0], q[1], 2.2 + 2.4 * S2, 0, TAU); ctx.fill();
          ctx.globalAlpha = 1;
          if (litKey[p.h + ',' + p.k]) { ctx.strokeStyle = T.figAmber; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(q[0], q[1], 9, 0, TAU); ctx.stroke(); }
          if (!st.diff && spacing > 34 && Math.abs(p.h) <= 2 && Math.abs(p.k) <= 2 && (p.h || p.k) && !(Math.abs(p.h) + Math.abs(p.k) === 1 && p.h >= 0 && p.k >= 0)) label(p.h + ',' + p.k, q[0] + 5, q[1] - 5, T.figMuted, "11px " + T.fontMono);
        });
        var O = XK([0, 0]), e1 = XK(b1), e2 = XK(b2);
        if (!st.diff) { arrow(O[0], O[1], e1[0], e1[1], T.figBlue, 2.2); arrow(O[0], O[1], e2[0], e2[1], T.figBlue, 2.2);
          label('b₁', e1[0] + 8, e1[1] + 14, T.figBlue, '700 13px ' + T.fontBody); label('b₂', e2[0] + 8, e2[1] - 4, T.figBlue, '700 13px ' + T.fontBody); }
        label('Γ', O[0] - 12, O[1] + 16, T.figInk, '700 13px ' + T.fontBody);
        if (st.diff) {
          var C = XK([-kmag, 0]);
          ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(C[0], C[1], kmag * sK, 0, TAU); ctx.stroke();
          ctx.strokeStyle = T.figMuted; ctx.setLineDash([6, 5]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(O[0], O[1], 2 * kmag * sK, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
          arrow(C[0], C[1], O[0], O[1], T.figRed, 2.4); label('k', (C[0] + O[0]) / 2, C[1] + 18, T.figRed, '700 13px ' + T.fontBody, 'center');
          lit.forEach(function (p, j) {
            var q = XK(p.G);
            arrow(C[0], C[1], q[0], q[1], T.figGreen, 1.8);
            arrow(O[0], O[1], q[0], q[1], T.figInk, 2.4);
            label('(' + p.h + ',' + p.k + ')', q[0] + 9, q[1] - 8, T.figInk, '600 12px ' + T.fontMono);
          });
          label('C', C[0] - 4, C[1] + 18, T.figBlue, '700 13px ' + T.fontBody, 'right');
        }
        ctx.restore();
        label('역격자 (Å⁻¹)', pK.x + 6, pK.y + 16, T.figInk, '600 13px ' + T.fontBody);
        label(st.diff ? '파랑 원: 에발트 원, 파선: 한계 원' : (st.anim >= 0 ? '수직 이등분선 작도 ' + Math.min(st.anim, near.length) + '/' + near.length : '영역: 첫째·둘째·셋째'), pK.x + side - 6, pK.y + 16, T.figMuted, '12px ' + T.fontBody, 'right');
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(pK.x + 12, pK.y + side - 10); ctx.lineTo(pK.x + 12 + sK, pK.y + side - 10); ctx.stroke();
        label('1 Å⁻¹', pK.x + 16 + sK, pK.y + side - 6, T.figMuted, '11px ' + T.fontBody);
        // 읽기
        var lb1 = Math.hypot(b1[0], b1[1]), lb2 = Math.hypot(b2[0], b2[1]);
        var ang = Math.acos((b1[0] * b2[0] + b1[1] * b2[1]) / (lb1 * lb2)) * 180 / Math.PI;
        rdA.set(lb1.toFixed(3) + ', ' + lb2.toFixed(3) + ' Å⁻¹');
        rdB.set(ang.toFixed(1) + '°');
        rdC.set((TAU * TAU / R.area).toFixed(3) + ' Å⁻²');
        if (!st.diff) rdD.set('회절을 켜면 보인다');
        else if (!lit.length) rdD.set('없음 — 파장이나 회전각을 바꿔 보자');
        else rdD.set(lit.slice(0, 3).map(function (p) { return '(' + p.h + ',' + p.k + ') d = ' + p.d.toFixed(3) + ' Å, θ = ' + p.theta.toFixed(1) + '°'; }).join(' · '));
        view = { XR: XR, a1: a1, a2: a2, o: o, t1: t1, t2: t2, hb: hb, sR: sR };
      }

      // 끌기: a₁ 끝(길이), a₂ 끝(길이와 사잇각), 둘째 원자
      var drag = null;
      function pos(e) { var r = cv.canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
      cv.canvas.addEventListener('pointerdown', function (e) {
        if (!view) return;
        var p = pos(e), best = null, bd = 16;
        [['a1', view.t1], ['a2', view.t2], ['b', view.hb]].forEach(function (c) {
          if (!c[1]) return; var d = Math.hypot(p[0] - c[1][0], p[1] - c[1][1]); if (d < bd) { bd = d; best = c[0]; }
        });
        if (!best) return;
        drag = best; try { cv.canvas.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ }
        e.preventDefault();
      });
      cv.canvas.addEventListener('pointermove', function (e) {
        if (!drag || !view) return;
        var p = pos(e), x = (p[0] - view.o[0]) / view.sR, y = (view.o[1] - p[1]) / view.sR, r = st.rot * Math.PI / 180;
        if (drag === 'a1') { st.L1 = Math.min(3, Math.max(1, x * Math.cos(r) + y * Math.sin(r))); }
        else if (drag === 'a2') {
          st.L2 = Math.min(3, Math.max(1, Math.hypot(x, y)));
          var g = (Math.atan2(y, x) - r) * 180 / Math.PI; g = ((g % 360) + 360) % 360; if (g > 180) g -= 360;
          st.gam = Math.min(135, Math.max(45, g));
        } else {
          var a1 = view.a1, a2 = view.a2, det = a1[0] * a2[1] - a1[1] * a2[0];
          st.u = Math.min(1, Math.max(0, (x * a2[1] - y * a2[0]) / det)); st.v = Math.min(1, Math.max(0, (a1[0] * y - a1[1] * x) / det));
        }
        st.anim = -1;
        sL1.input.value = st.L1; sL2.input.value = st.L2; sG.input.value = st.gam;
        [sL1, sL2, sG].forEach(function (s) { s.input.dispatchEvent(new Event('input')); });
        draw();
      });
      ['pointerup', 'pointercancel'].forEach(function (ev) { cv.canvas.addEventListener(ev, function () { drag = null; }); });
      cv.canvas.style.touchAction = 'pan-y';
      api.onResize(draw);
      if (api.onTheme) api.onTheme(draw);
      draw();
    },
  });
})();
