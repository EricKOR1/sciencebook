/* 광학 5 가우스 빔과 광 공진기: 두 거울 공진기의 방식 빔 크기 w(z)·허리·구이 위상과 안정 도표, 그리고 렌즈로 빔 모으기(q 의 ABCD 법칙) */
Sims.register('mj-gaussian-beam-resonator', {
  title: '가우스 빔과 광 공진기 — 방식의 빔 크기, 안정 도표, 렌즈로 모으기',
  caption: '공진기 모드에서는 두 거울의 곡률 반지름 ρ₁, ρ₂ 와 길이 L 을 바꾸며 공진기 방식의 빔 테두리 ±w(z)(세로는 크게 늘림)와 오른쪽 g₁–g₂ 안정 도표 위의 점을 보자. 거울 위 파면의 곡률이 거울과 맞고, 대칭 공진기에서는 허리가 가운데에 있으며, 공초점(ρ = L)에서 거울 위 빔이 가장 작다. 안정 영역을 벗어나면 빔 크기가 정해지지 않으므로 대신 광선 하나를 왕복시켜(왕복마다 색이 바뀐다) 축에서 점점 멀어지는 모습을 보인다. 렌즈 모드에서는 허리 w₀ 인 빔이 거리 d 뒤의 렌즈를 지나 새 허리를 만드는 모습과 렌즈 앞뒤의 q = z − iz_R 을 본다. 계산은 이 단원의 식 그대로이며(q 의 ABCD 법칙, g = 1 − L/ρ, 오목 거울의 ρ 를 양으로), 거울과 렌즈는 얇고 수차가 없으며 거울 구경 안에서 빔이 잘리지 않는다고 가정했다.',
  init: function (api) {
    var st = { mode: 'res', r1: 2.0, r2: 2.0, p1: false, p2: false, L: 1.0, lam: 632.8e-9, w0: 1.0e-3, d: 0.5, f: 0.100 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.5; }, label: '공진기 안의 빔 테두리와 안정 도표, 또는 렌즈로 빔을 모으는 모습' });
    var ctx = cv.ctx;
    var R1 = api.readout(''), R2 = api.readout(''), R3 = api.readout(''), R4 = api.readout('');

    var gm = api.group();
    var bRes = api.button('공진기', function () { setMode('res'); }, { toggle: true, pressed: true, parent: gm });
    var bLens = api.button('렌즈로 모으기', function () { setMode('lens'); }, { toggle: true, pressed: false, parent: gm });
    var gl = api.group();
    var bL1 = api.button('632.8 nm (He–Ne)', function () { setLam(632.8e-9); }, { toggle: true, pressed: true, parent: gl });
    var bL2 = api.button('1064 nm (Nd:YAG)', function () { setLam(1064e-9); }, { toggle: true, pressed: false, parent: gl });

    // 공진기 조작
    var gR = api.group();
    var bP1 = api.button('거울 1 평면', function () { st.p1 = !st.p1; bP1.setAttribute('aria-pressed', st.p1); draw(); }, { toggle: true, parent: gR });
    var bP2 = api.button('거울 2 평면', function () { st.p2 = !st.p2; bP2.setAttribute('aria-pressed', st.p2); draw(); }, { toggle: true, parent: gR });
    var gP = api.group();
    api.button('공초점(ρ = L = 1 m)', function () { preset(1, 1, false, false, 1); }, { parent: gP });
    api.button('동심에 가까움(ρ = 0.52 m, L = 1 m)', function () { preset(0.52, 0.52, false, false, 1); }, { parent: gP });
    api.button('반구형에 가까움(평면 + ρ = 1.05 m, L = 1 m)', function () { preset(1.05, 1.05, true, false, 1); }, { parent: gP });
    api.button('불안정(ρ = 0.3 m, L = 1 m)', function () { preset(0.3, 0.3, false, false, 1); }, { parent: gP });
    var s1 = api.slider({ id: 'mj-gaussian-beam-resonator-r1', label: '거울 1 곡률 반지름 ρ₁', min: 0.1, max: 10, step: 0.01, value: st.r1, format: function (v) { return v.toFixed(2) + ' m'; }, onInput: function (v) { st.r1 = v; draw(); } });
    var s2 = api.slider({ id: 'mj-gaussian-beam-resonator-r2', label: '거울 2 곡률 반지름 ρ₂', min: 0.1, max: 10, step: 0.01, value: st.r2, format: function (v) { return v.toFixed(2) + ' m'; }, onInput: function (v) { st.r2 = v; draw(); } });
    var sL = api.slider({ id: 'mj-gaussian-beam-resonator-L', label: '공진기 길이 L', min: 0.05, max: 2, step: 0.01, value: st.L, format: function (v) { return v.toFixed(2) + ' m'; }, onInput: function (v) { st.L = v; draw(); } });
    // 렌즈 조작
    var gQ = api.group();
    api.button('예제 12 조건(w₀ = 1.0 mm, d = 0, f = 50 mm)', function () { st.w0 = 1.0e-3; st.d = 0; st.f = 0.050; sW.input.value = 1.0; sD.input.value = 0; sF.input.value = 50; sync(); setLam(632.8e-9); }, { parent: gQ });
    var sW = api.slider({ id: 'mj-gaussian-beam-resonator-w0', label: '들어오는 빔의 허리 w₀', min: 0.1, max: 2, step: 0.01, value: 1.0, format: function (v) { return v.toFixed(2) + ' mm'; }, onInput: function (v) { st.w0 = v * 1e-3; draw(); } });
    var sD = api.slider({ id: 'mj-gaussian-beam-resonator-d', label: '허리에서 렌즈까지 d', min: 0, max: 3, step: 0.01, value: 0.5, format: function (v) { return v.toFixed(2) + ' m'; }, onInput: function (v) { st.d = v; draw(); } });
    var sF = api.slider({ id: 'mj-gaussian-beam-resonator-f', label: '렌즈 초점 거리 f', min: 10, max: 500, step: 1, value: 100, format: function (v) { return v.toFixed(0) + ' mm'; }, onInput: function (v) { st.f = v * 1e-3; draw(); } });
    var resEls = [gR, gP, s1.input.parentNode, s2.input.parentNode, sL.input.parentNode], lensEls = [gQ, sW.input.parentNode, sD.input.parentNode, sF.input.parentNode];

    function sync() { [s1, s2, sL, sW, sD, sF].forEach(function (s) { var o = s.input.parentNode.querySelector('output'); if (o) o.textContent = ''; }); refreshOut(); }
    function refreshOut() {
      var f = [[s1, st.r1.toFixed(2) + ' m'], [s2, st.r2.toFixed(2) + ' m'], [sL, st.L.toFixed(2) + ' m'], [sW, (st.w0 * 1e3).toFixed(2) + ' mm'], [sD, st.d.toFixed(2) + ' m'], [sF, (st.f * 1e3).toFixed(0) + ' mm']];
      f.forEach(function (q) { var o = q[0].input.parentNode.querySelector('output'); if (o) o.textContent = q[1]; });
    }
    function preset(r1, r2, p1, p2, L) {     // 정확한 값을 바로 넣는다(슬라이더 반올림을 거치지 않음)
      st.r1 = r1; st.r2 = r2; st.p1 = p1; st.p2 = p2; st.L = L;
      s1.input.value = r1; s2.input.value = r2; sL.input.value = L;
      bP1.setAttribute('aria-pressed', p1); bP2.setAttribute('aria-pressed', p2);
      refreshOut(); draw();
    }
    function setLam(l) { st.lam = l; bL1.setAttribute('aria-pressed', l < 1e-6); bL2.setAttribute('aria-pressed', l > 1e-6); draw(); }
    function setMode(m) {
      st.mode = m; bRes.setAttribute('aria-pressed', m === 'res'); bLens.setAttribute('aria-pressed', m === 'lens');
      resEls.forEach(function (e) { e.style.display = m === 'res' ? '' : 'none'; });
      lensEls.forEach(function (e) { e.style.display = m === 'lens' ? '' : 'none'; });
      draw();
    }

    function fmtLen(m) { var a = Math.abs(m), t = a >= 1 ? m.toFixed(3) + ' m' : a >= 1e-3 ? (m * 1e3).toFixed(a >= 0.1 ? 1 : 3) + ' mm' : (m * 1e6).toFixed(1) + ' μm'; return t.replace('-', '−'); }
    function resonator() {
      var L = st.L, g1 = st.p1 ? 1 : 1 - L / st.r1, g2 = st.p2 ? 1 : 1 - L / st.r2, G = g1 * g2;
      var conf = Math.abs(g1) < 1e-9 && Math.abs(g2) < 1e-9;      // 공초점: 두 경계가 만나는 점이지만 방식이 있다
      var o = { g1: g1, g2: g2, G: G, stable: conf || (G > 1e-9 && G < 1 - 1e-9) };
      if (conf) {
        o.zR = L / 2; o.z1 = L / 2; o.w0 = Math.sqrt(st.lam * o.zR / Math.PI);
        o.w1 = o.w2 = Math.sqrt(st.lam * L / Math.PI); o.gouy = Math.PI / 2; o.dnu = 2.998e8 / (2 * L) / 2;
      } else if (o.stable) {
        var den = g1 + g2 - 2 * G;
        o.zR = Math.sqrt(L * L * G * (1 - G) / (den * den));
        o.z1 = L * g2 * (1 - g1) / den;           // 거울 1 에서 허리까지
        o.w0 = Math.sqrt(st.lam * o.zR / Math.PI);
        o.w1 = Math.sqrt(st.lam * L / Math.PI * Math.sqrt(g2 / (g1 * (1 - G))));
        o.w2 = Math.sqrt(st.lam * L / Math.PI * Math.sqrt(g1 / (g2 * (1 - G))));
        o.gouy = Math.acos((g1 > 0 ? 1 : -1) * Math.sqrt(G));
        o.dnu = 2.998e8 / (2 * L) * o.gouy / Math.PI;
      }
      return o;
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody;
      if (st.mode === 'res') drawRes(T, w, h, narrow); else drawLens(T, w, h, narrow);
    }

    function mirrorPath(x, yc, H, rhoPx, sgn, plane) {
      ctx.beginPath();
      var Hm = plane ? H : Math.min(H, rhoPx * 0.97);     // 곡률이 아주 크면 반지름 안쪽까지만 그린다
      for (var i = 0; i <= 30; i++) {
        var y = -Hm + 2 * Hm * i / 30, sag = plane ? 0 : rhoPx - Math.sqrt(rhoPx * rhoPx - y * y);
        var xx = x - sgn * sag;
        if (i === 0) ctx.moveTo(xx, yc + y); else ctx.lineTo(xx, yc + y);
      }
      ctx.stroke();
    }
    function drawRes(T, w, h, narrow) {
      var o = resonator();
      var A = narrow ? { x: 34, y: 20, w: w - 52, h: h * 0.48 } : { x: 34, y: 24, w: w * 0.62 - 40, h: h - 60 };
      var B = narrow ? { x: 46, y: h * 0.48 + 70, s: Math.min(w - 80, h * 0.52 - 110) } : { x: w * 0.62 + 40, y: 30, s: Math.min(w * 0.38 - 60, h - 80) };
      var yc = A.y + A.h / 2, x1 = A.x + 10, x2 = A.x + A.w - 10, sx = (x2 - x1) / st.L, H = A.h / 2 - 14;
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([6, 4]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(A.x, yc); ctx.lineTo(A.x + A.w, yc); ctx.stroke(); ctx.setLineDash([]);
      if (o.stable) {
        var wmax = Math.max(o.w1, o.w2, o.w0), sy = (H - 8) / wmax;
        ctx.fillStyle = T.figSoftRed; ctx.strokeStyle = T.figRed; ctx.lineWidth = 2;
        var pts = [];
        for (var i = 0; i <= 120; i++) { var z = st.L * i / 120, ww = o.w0 * Math.sqrt(1 + Math.pow((z - o.z1) / o.zR, 2)); pts.push([x1 + z * sx, ww * sy]); }
        ctx.beginPath(); pts.forEach(function (p, k) { if (k === 0) ctx.moveTo(p[0], yc - p[1]); else ctx.lineTo(p[0], yc - p[1]); });
        for (var k = pts.length - 1; k >= 0; k--) ctx.lineTo(pts[k][0], yc + pts[k][1]);
        ctx.closePath(); ctx.fill();
        ctx.beginPath(); pts.forEach(function (p, k) { if (k === 0) ctx.moveTo(p[0], yc - p[1]); else ctx.lineTo(p[0], yc - p[1]); }); ctx.stroke();
        ctx.beginPath(); pts.forEach(function (p, k) { if (k === 0) ctx.moveTo(p[0], yc + p[1]); else ctx.lineTo(p[0], yc + p[1]); }); ctx.stroke();
        // 허리
        var xw = x1 + o.z1 * sx;
        if (o.z1 >= -1e-9 && o.z1 <= st.L + 1e-9) {
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(xw, yc - o.w0 * sy - 6); ctx.lineTo(xw, yc + o.w0 * sy + 6); ctx.stroke();
          ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.fillText('허리 w₀', Math.min(Math.max(xw, A.x + 30), A.x + A.w - 30), yc + o.w0 * sy + 20);
        }
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
        ctx.fillText('세로: 가장 큰 빔 반지름 ' + fmtLen(wmax) + ' 를 칸 높이로', A.x, A.y + A.h + 26);
      } else {
        // 광선 왕복: 거울 1 반사 직전 기준, 행렬 T(L) L(ρ2/2) T(L) L(ρ1/2)
        var y = 0.02 * H, th = 0, cols = [T.figRed, T.figBlue, T.figGreen, T.figAmber, T.figViolet, T.figTeal];
        var f1 = st.p1 ? Infinity : st.r1 / 2, f2 = st.p2 ? Infinity : st.r2 / 2, Lp = st.L * sx;
        ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y, A.w, A.h); ctx.clip();
        ctx.lineWidth = 1.6;
        for (var n = 0; n < 12; n++) {
          ctx.strokeStyle = cols[n % cols.length];
          th = th - y / (f1 * sx);                 // 거울 1 (렌즈로 펼침)
          var yb = y + th * Lp;
          ctx.beginPath(); ctx.moveTo(x1, yc - y); ctx.lineTo(x2, yc - yb); ctx.stroke();
          th = th - yb / (f2 * sx);
          var ya = yb + th * Lp;
          ctx.beginPath(); ctx.moveTo(x2, yc - yb); ctx.lineTo(x1, yc - ya); ctx.stroke();
          y = ya;
          if (Math.abs(y) > H || Math.abs(yb) > H) break;
        }
        ctx.restore();
        ctx.fillStyle = T.figRed; ctx.textAlign = 'center';
        ctx.fillText(o.G >= 1 - 1e-9 && o.G <= 1 + 1e-9 || Math.abs(o.G) < 1e-9 ? '안정 영역의 경계: 빔 크기가 정해지지 않는다' : '불안정: 광선이 왕복할 때마다 축에서 멀어져 거울 밖으로 나간다', A.x + A.w / 2, A.y + A.h + 26);
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 3;
      mirrorPath(x1, yc, H, st.r1 * sx, 1, st.p1);
      mirrorPath(x2, yc, H, st.r2 * sx, -1, st.p2);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText('거울 1', x1, A.y + 8); ctx.fillText('거울 2', x2, A.y + 8);
      ctx.fillText('L = ' + st.L.toFixed(2) + ' m', (x1 + x2) / 2, A.y + 8);
      // 안정 도표
      var s = B.s, gx = function (g) { return B.x + (g + 2.5) / 5 * s; }, gy = function (g) { return B.y + (2.5 - g) / 5 * s; };
      ctx.fillStyle = T.figSoftBlue;
      [1, -1].forEach(function (sg) {
        ctx.beginPath(); ctx.moveTo(gx(0), gy(0)); ctx.lineTo(gx(0), gy(2.5 * sg)); ctx.lineTo(gx(0.4 * sg), gy(2.5 * sg));
        for (var i = 0; i <= 60; i++) { var g = 0.4 + 2.1 * i / 60; ctx.lineTo(gx(g * sg), gy(sg / g)); }
        ctx.lineTo(gx(2.5 * sg), gy(0)); ctx.closePath(); ctx.fill();
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(B.x, B.y, s, s);
      ctx.beginPath(); ctx.moveTo(gx(-2.5), gy(0)); ctx.lineTo(gx(2.5), gy(0)); ctx.moveTo(gx(0), gy(-2.5)); ctx.lineTo(gx(0), gy(2.5)); ctx.stroke();
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.5;
      [1, -1].forEach(function (sg) { ctx.beginPath(); for (var i = 0; i <= 60; i++) { var g = 0.4 + 2.1 * i / 60; if (i === 0) ctx.moveTo(gx(g * sg), gy(sg / g)); else ctx.lineTo(gx(g * sg), gy(sg / g)); } ctx.stroke(); });
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText('g₁', B.x + s - 8, gy(0) - 6); ctx.fillText('g₂', gx(0) + 12, B.y + 12);
      ctx.fillText('안정 도표', B.x + s / 2, B.y + s + 18);
      [[-2, '−2'], [0, '0'], [2, '2']].forEach(function (q) { ctx.fillStyle = T.figMuted; ctx.fillText(q[1], gx(q[0]), B.y + s + 34); });
      var px = Math.max(-2.5, Math.min(2.5, o.g1)), py = Math.max(-2.5, Math.min(2.5, o.g2));
      ctx.fillStyle = o.stable ? T.figRed : T.figMuted; ctx.beginPath(); ctx.arc(gx(px), gy(py), 6, 0, 2 * Math.PI); ctx.fill();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.stroke();
      // 수치
      R1.set('g₁ = ' + o.g1.toFixed(3) + ', g₂ = ' + o.g2.toFixed(3) + ', g₁g₂ = ' + o.G.toFixed(3) + (o.stable ? ' (안정)' : ' (안정 아님)'));
      if (o.stable) {
        R2.set('허리 w₀ = ' + fmtLen(o.w0) + ', 거울 1 에서 ' + fmtLen(o.z1));
        R3.set('거울 위 w₁ = ' + fmtLen(o.w1) + ', w₂ = ' + fmtLen(o.w2));
        R4.set('두 거울 사이 구이 위상 ' + o.gouy.toFixed(3) + ' rad, 가로 방식 간격 ' + (o.dnu / 1e6).toFixed(1) + ' MHz');
      } else { R2.set('허리 w₀: 정해지지 않음'); R3.set('거울 위 w: 정해지지 않음'); R4.set('가로 방식 간격: –'); }
    }

    function drawLens(T, w, h, narrow) {
      var lam = st.lam, zR1 = Math.PI * st.w0 * st.w0 / lam;
      // q 약속: q = z − i z_R (허리에서 z). 렌즈 앞 q = d − i zR1, 렌즈 뒤 1/q' = 1/q − 1/f
      var qr = st.d, qi = -zR1;
      var den = qr * qr + qi * qi, ir = qr / den, ii = -qi / den;      // 1/q
      ir -= 1 / st.f;
      var d2 = ir * ir + ii * ii, pr = ir / d2, pi = -ii / d2;         // q'
      var zR2 = -pi, dWaist = -pr, w02 = Math.sqrt(lam * zR2 / Math.PI);
      var wl = st.w0 * Math.sqrt(1 + Math.pow(st.d / zR1, 2));
      var A = { x: 20, y: 30, w: w - 40, h: h - (narrow ? 90 : 70) };
      var yc = A.y + A.h / 2;
      var zEnd = Math.max(dWaist + 2 * zR2, st.f * 1.6, dWaist * 1.3);
      var zStart = -Math.max(st.d, 0.1 * zEnd);
      var tot = zEnd - zStart, sx = A.w / tot, X = function (z) { return A.x + (z - zStart) * sx; };
      var wmax = 0, i, z, ww;
      var N = 300, pts = [];
      for (i = 0; i <= N; i++) {
        z = zStart + tot * i / N;
        ww = z < 0 ? st.w0 * Math.sqrt(1 + Math.pow((z + st.d) / zR1, 2)) : w02 * Math.sqrt(1 + Math.pow((z - dWaist) / zR2, 2));
        pts.push([X(z), ww]); wmax = Math.max(wmax, ww);
      }
      var sy = (A.h / 2 - 12) / wmax;
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([6, 4]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(A.x, yc); ctx.lineTo(A.x + A.w, yc); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figSoftRed; ctx.beginPath();
      pts.forEach(function (p, k) { if (k === 0) ctx.moveTo(p[0], yc - p[1] * sy); else ctx.lineTo(p[0], yc - p[1] * sy); });
      for (i = pts.length - 1; i >= 0; i--) ctx.lineTo(pts[i][0], yc + pts[i][1] * sy);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2;
      [-1, 1].forEach(function (sg) { ctx.beginPath(); pts.forEach(function (p, k) { if (k === 0) ctx.moveTo(p[0], yc - sg * p[1] * sy); else ctx.lineTo(p[0], yc - sg * p[1] * sy); }); ctx.stroke(); });
      // 렌즈
      var xl = X(0);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(xl, A.y + 4); ctx.lineTo(xl, A.y + A.h - 4); ctx.stroke();
      ctx.fillStyle = T.figBlue; ctx.textAlign = 'center'; ctx.fillText('렌즈 f = ' + (st.f * 1e3).toFixed(0) + ' mm', xl, A.y - 6);
      // 기하학적 초점과 새 허리
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(st.f), A.y + 10); ctx.lineTo(X(st.f), A.y + A.h - 10); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.fillText('초점', X(st.f), A.y + A.h + 14);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(X(dWaist), yc - w02 * sy - 8); ctx.lineTo(X(dWaist), yc + w02 * sy + 8); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.fillText('새 허리', X(dWaist), yc + w02 * sy + 22);
      if (st.d > 0 && X(-st.d) > A.x - 1) { ctx.beginPath(); ctx.moveTo(X(-st.d), yc - st.w0 * sy - 8); ctx.lineTo(X(-st.d), yc + st.w0 * sy + 8); ctx.stroke(); ctx.fillText('허리 w₀', Math.max(X(-st.d), A.x + 24), yc + st.w0 * sy + 22); }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('가로 ' + fmtLen(tot) + ' 범위, 세로는 크게 늘림(최대 ' + fmtLen(wmax) + ')', A.x, A.y + A.h + (narrow ? 34 : 30));
      R1.set('렌즈 앞 q = ' + fmtLen(qr) + ' − i ' + fmtLen(zR1) + ', 렌즈에서 w = ' + fmtLen(wl));
      R2.set('렌즈 뒤 q′ = ' + fmtLen(pr) + ' − i ' + fmtLen(zR2));
      R3.set('새 허리: 렌즈 뒤 ' + fmtLen(dWaist) + ', w₀′ = ' + fmtLen(w02));
      R4.set('어림 λf/πw = ' + fmtLen(lam * st.f / (Math.PI * wl)) + ', 새 초점 심도 2z_R′ = ' + fmtLen(2 * zR2));
    }
    api.onResize(draw);
    setMode('res');
  },
});
