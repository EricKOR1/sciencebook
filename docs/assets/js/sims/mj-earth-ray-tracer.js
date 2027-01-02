/* 지구물리학 5 ②: 공 대칭 지구에서 p = r sin i / V 로 파선을 적분하고 주시 곡선을 함께 그린다. 핵의 크기·속도·상태를 바꾼다 */
Sims.register('mj-earth-ray-tracer', {
  title: '지구 속 파선 추적과 주시 곡선 — 떠나는 각 하나가 점 하나',
  caption: '파의 종류를 고르고 「떠나는 각」을 끌어 보자. 세로 선 p 와 r/V 곡선이 만나는 깊이에서 파선이 되돌고, 주시 곡선 위의 점에서 그은 접선의 기울기가 그 p 와 같다. 「파선 다발」을 켜고 핵의 반지름과 외핵의 속도를 바꾸면 그림자대의 두 끝이 어떻게 움직이는지, 외핵을 고체로 바꾸면 핵에 닿은 S파가 어떻게 되는지 견주어 볼 수 있다. '
    + '속도는 모형 PREM 의 다항식에서 느린 지각을 뺀 것이고 깊이로만 변한다. 그래서 본문의 주시표보다 P 는 약 2초, S 는 약 4초 이르다. 핵의 크기를 바꾸면 맨틀과 외핵의 식을 그대로 늘여 쓰며, 고체 외핵의 S파 속도는 P파의 절반으로 둔 가정이다. 파선만 셈하므로 회절파와 진폭은 나오지 않고(그래서 그림자대의 두 끝도 기록에서 읽은 값과 몇 도 다르다), 저마다의 파가 실제로 뚜렷한지는 말하지 않는다.',
  init: function (api) {
    var ID = 'mj-earth-ray-tracer', R = 6371, RI = 1221.5, D = 180 / Math.PI;
    // PREM 다항식(x = r/R). [바깥 반지름, V_P, V_S]
    var MAN = [
      [5600, [24.952, -40.4673, 51.4832, -26.6419], [11.1671, -13.7818, 17.4575, -9.2777]],
      [5701, [29.2766, -23.6027, 5.5242, -2.5514], [22.3459, -17.2473, -2.0834, 0.9783]],
      [5771, [19.0957, -9.8672], [9.9839, -4.9324]], [5971, [39.7027, -32.6166], [22.3512, -18.5856]],
      [6151, [20.3926, -12.2569], [8.9496, -4.4597]], [6371, [4.1875, 3.9382], [2.1519, 2.3481]]];
    var DPP = [3630, [15.3891, -5.3181, 5.5242, -2.5514], [6.9254, 1.4672, -2.0834, 0.9783]];
    var st = { ph: 'P', rc: 3480, k: 1, solid: false, fan: false, i0: 26 }, M = null, lock = false;
    var PH = { P: ['m'], S: ['m'], PcP: ['c'], PKP: ['k'], PKIKP: ['i'], SKS: ['k'] };
    function ev(c, x) { var s = 0; for (var i = c.length - 1; i >= 0; i--) s = s * x + c[i]; return s; }
    function shells(kind) {   // 바깥에서 안으로 [위, 아래, V(r)]. kind: mP mS kP kS iP
      var rc = st.rc, o = [], k = st.k;
      if (kind[0] === 'm') {
        var q = kind === 'mP' ? 1 : 2, a = [], lo = rc, i;
        if (rc < 3630) a.push(DPP);
        a = a.concat(MAN);
        for (i = 0; i < a.length; i++) { (function (c, b, t) { o.unshift([t, b, function (r) { return ev(c, r / R); }]); })(a[i][q], lo, a[i][0]); lo = a[i][0]; }
        return o;
      }
      if (kind === 'iP' || kind === 'iS') return [[RI, 0, function (r) { return kind === 'iP' ? 11.2622 - 6.364 * r * r / R / R : 3.6678 - 4.4475 * r * r / R / R; }]];
      var f = kind === 'kS' ? 0.5 * k : k;
      return [[rc, RI, function (r) { return f * ev([11.0487, -4.0362, 4.8023, -13.5732], r / R); }]];
    }
    var GX = [-0.9324695142, -0.6612093865, -0.2386191861, 0.2386191861, 0.6612093865, 0.9324695142], GW = [0.1713244924, 0.3607615730, 0.4679139346, 0.4679139346, 0.3607615730, 0.1713244924];
    function down(p, kind, fine) {   // 한 번 내려가기: { pts:[r,θ,t], th, t, turn, r }
      var sh = M.sh[kind], th = 0, t = 0, pts = [[sh[0][0], 0, 0]], n, i, j;
      for (n = 0; n < sh.length; n++) {
        var top = sh[n][0], bot = sh[n][1], V = sh[n][2], z = function (r) { return r / V(r); }, a = bot, turn = false;
        if (z(top) <= p) return { pts: pts, th: th, t: t, turn: true, r: top };
        if (bot === 0 || z(bot) < p) { var lo = bot, hi = top; for (i = 0; i < 46; i++) { var m = (lo + hi) / 2; if (m / V(m) > p) hi = m; else lo = m; } a = hi; turn = true; }
        var N = fine ? Math.max(3, Math.round(26 * Math.sqrt((top - a) / 2900))) : 3, L = top - a;
        for (i = N - 1; i >= 0; i--) {
          for (j = 0; j < 6; j++) { var u = (i + (GX[j] + 1) / 2) / N, r = a + L * u * u, e = z(r), q = Math.sqrt(Math.max(e * e - p * p, 1e-20)), w = GW[j] / 2 / N * 2 * L * u; th += p / (r * q) * w; t += e * e / (r * q) * w; }
          pts.push([a + L * i * i / N / N, th, t]);
        }
        if (turn) return { pts: pts, th: th, t: t, turn: true, r: a };
      }
      return { pts: pts, th: th, t: t, turn: false, r: sh[sh.length - 1][1] };
    }
    var LEG = { P: ['mP'], S: ['mS'], PcP: ['mP'], PKP: ['mP', 'kP'], PKIKP: ['mP', 'kP', 'iP'], SKS: ['mS', 'kP'], SKs: ['mS', 'kS'], SKIKs: ['mS', 'kS', 'iS'] };
    function trace(ph, p, fine) {   // 이름대로 간 파선이 있으면 { segs, d, t, r }
      var L = LEG[ph], out = [], i, a, th = 0, t = 0, want = ph !== 'PcP', r = 0;
      for (i = 0; i < L.length; i++) { a = down(p, L[i], fine); out.push([L[i], a]); th += a.th; t += a.t; r = a.r; if (a.turn !== (i === L.length - 1 && want)) return null; }
      return { legs: out, d: 2 * th * D, t: 2 * t, r: r };
    }
    function fold(d) { d = ((d % 360) + 360) % 360; return d > 180 ? 360 - d : d; }
    function range(ph) {   // p 의 범위(s)
      var kb = LEG[ph], vb = M.z, rgn;
      if (ph === 'P') return [vb.mPb, vb.mPt * 0.985]; if (ph === 'S') return [vb.mSb, vb.mSt * 0.985]; if (ph === 'PcP') return [1, vb.mPb];
      if (ph === 'PKP') return [vb.kPb, Math.min(vb.mPb, vb.kPt)]; if (ph === 'PKIKP') return [1, Math.min(vb.kPb, vb.iPt, vb.mPb)];
      if (ph === 'SKS') return [vb.kPb, Math.min(vb.mSb, vb.kPt)]; if (ph === 'SKs') return [vb.kSb, Math.min(vb.mSb, vb.kSt)];
      return [1, Math.min(vb.kSb, vb.iSt, vb.mSb)];
    }
    function build() {   // 모형이 바뀔 때: 껍질, 경계의 r/V, 주시 곡선
      M = { sh: {}, z: {}, c: {} };
      ['mP', 'mS', 'kP', 'kS', 'iP', 'iS'].forEach(function (k) { var s = M.sh[k] = shells(k), a = s[0], b = s[s.length - 1]; M.z[k + 't'] = a[0] / a[2](a[0]); M.z[k + 'b'] = b[1] / b[2](b[1]); });
      Object.keys(LEG).forEach(function (ph) {
        if ((ph === 'SKs' || ph === 'SKIKs') && !st.solid) return;
        var q = range(ph), o = [], n = 110, i, e = 1e-5 * (q[1] - q[0]);
        if (q[1] <= q[0]) { M.c[ph] = o; return; }
        for (i = 0; i <= n; i++) { var f = (1 - Math.cos(Math.PI * i / n)) / 2, p = q[0] + e + (q[1] - q[0] - 2 * e) * f, g = trace(ph, p); if (g) o.push([p, g.d, g.t]); }
        M.c[ph] = o;
      });
      function near(ph) { var c = M.c[ph] || [], m = 999; c.forEach(function (x) { m = Math.min(m, fold(x[1])); }); return m; }
      M.pEnd = trace('P', M.z.mPb * 1.00001).d; M.sEnd = trace('S', M.z.mSb * 1.00001).d; M.kMin = near('PKP'); M.sMin = st.solid ? near('SKs') : 999;
    }
    /* ── 조작 ── */
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 3.05 : 0.8; }, label: '왼쪽은 지구 단면의 파선, 오른쪽 위는 속도와 r/V 의 깊이 곡선, 오른쪽 아래는 각거리에 대한 주시 곡선이다.' }), ctx = cv.ctx;
    var oI = api.readout('떠나는 각 '), oP = api.readout('p '), oR = api.readout('되도는 깊이 '), oD = api.readout('닿는 각거리 Δ '), oT = api.readout('주시 T '), oS = api.readout('접선의 기울기 '), oE = api.readout('핵을 스치는 P·S 의 각거리 '), oK = api.readout('PKP 가 닿는 가장 가까운 각거리 '), oZ = api.readout('P파 그림자대(파선만 셈한 것) ');
    var g1 = api.group(), pb = {};
    Object.keys(PH).forEach(function (k) { pb[k] = api.button(k, function () { st.ph = k; fitAngle(true); draw(); }, { toggle: true, pressed: k === 'P', parent: g1 }); });
    var sI = api.slider({ id: ID + '-i', label: '떠나는 각(아래로 곧장이 0°)', min: 0, max: 1000, step: 1, value: 400, format: function () { return st.i0.toFixed(1) + '°'; }, onInput: function (v) { if (lock) return; var a = lim(); st.i0 = a[0] + (a[1] - a[0]) * v / 1000; sI.input.parentNode.querySelector('output').textContent = st.i0.toFixed(1) + '°'; draw(); } });
    var sC = api.slider({ id: ID + '-rc', label: '핵의 반지름', min: 2800, max: 4000, step: 20, value: 3480, format: function (v) { return v + ' km'; }, onInput: function (v) { if (lock) return; st.rc = v; change(); } });
    var sK = api.slider({ id: ID + '-k', label: '외핵 속도의 배율', min: 0.8, max: 1.7, step: 0.01, value: 1, format: function (v) { return v.toFixed(2) + '배'; }, onInput: function (v) { if (lock) return; st.k = v; change(); } });
    var g2 = api.group();
    var bF = api.button('파선 다발', function () { st.fan = !st.fan; draw(); }, { toggle: true, pressed: false, parent: g2 });
    var bS = api.button('외핵을 고체로', function () { st.solid = !st.solid; change(); }, { toggle: true, pressed: false, parent: g2 });
    api.button('처음으로', function () { st.rc = 3480; st.k = 1; st.solid = false; st.fan = false; st.ph = 'P'; lock = true; sC.set(3480); sK.set(1); lock = false; build(); fitAngle(true); draw(); }, { primary: true, parent: g2 });
    function v0(ph) { return ph[0] === 'S' ? M.sh.mS[0][2](R) : M.sh.mP[0][2](R); }
    function lim() { var q = range(st.ph), v = v0(st.ph), w = (q[1] - q[0]) * 2e-5; if (q[1] <= q[0]) return [0, 0]; return [Math.asin(Math.min(1, (q[0] + w) * v / R)) * D, Math.asin(Math.min(1, (q[1] - w) * v / R)) * D]; }
    function fitAngle(mid) { var a = lim(); if (mid) st.i0 = a[0] + (a[1] - a[0]) * (st.ph === 'P' || st.ph === 'S' ? 0.18 : 0.5); st.i0 = Math.max(a[0], Math.min(a[1], st.i0)); lock = true; sI.set(a[1] > a[0] ? (st.i0 - a[0]) / (a[1] - a[0]) * 1000 : 0); lock = false; }
    function change() { build(); fitAngle(false); draw(); }
    /* ── 그리기 ── */
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, ph = st.ph, v = v0(ph), p = R * Math.sin(st.i0 / D) / v, ry = trace(ph, p, true);
      Object.keys(pb).forEach(function (k) { pb[k].setAttribute('aria-pressed', k === ph ? 'true' : 'false'); }); bF.setAttribute('aria-pressed', st.fan ? 'true' : 'false'); bS.setAttribute('aria-pressed', st.solid ? 'true' : 'false');
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function lab(s, x, y, al, c, b, z) { ctx.font = (b ? 'bold ' : '') + (z || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || T.figInk; ctx.fillText(s, x, y); }
      function poly(q, c, lw, d) { ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); q.forEach(function (a, i) { if (i) ctx.lineTo(a[0], a[1]); else ctx.moveTo(a[0], a[1]); }); ctx.stroke(); ctx.setLineDash([]); }
      var cP = T.figBlue, cS = T.figGreen, cs = sm ? w - 60 : Math.min(w * 0.5 - 44, h - 130), Rg = cs / 2, cx = sm ? w / 2 : 30 + Rg, cy = (sm ? 50 : 60) + Rg, k = Rg / R;
      /* 단면 */
      lab('지구 단면 (진원은 꼭대기)', 4, 11, 'left', null, true, 13);
      [[R, T.figSoftAmber], [st.rc, T.figSoftBlue], [RI, T.figSoftViolet]].forEach(function (a) { ctx.beginPath(); ctx.arc(cx, cy, a[0] * k, 0, 6.2832); ctx.fillStyle = a[1]; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.stroke(); });
      for (var a = 0; a <= 180; a += 30) [1, -1].forEach(function (s) { if (s < 0 && a % 180 === 0) return; var sx = Math.sin(a / D) * s, sy = -Math.cos(a / D); poly([[cx + Rg * sx, cy + Rg * sy], [cx + (Rg + 5) * sx, cy + (Rg + 5) * sy]], T.figInk, 1.2); if (s > 0 || !sm) lab(a + '°', cx + (Rg + 17) * sx, cy + (Rg + (a ? 14 : 19)) * sy, 'center', T.figMuted); });
      function drawRay(name, pp, sgn, lw, dim) {
        var g = trace(name, pp, true); if (!g) return null; var th = 0, L = g.legs, seq = [], i;
        for (i = 0; i < L.length; i++) seq.push([L[i][0], L[i][1].pts, false]);
        for (i = L.length - 1; i >= 0; i--) seq.push([L[i][0], L[i][1].pts, true]);
        seq.forEach(function (s) {
          var q = s[1], n = q.length, end = q[n - 1][1], o = []; for (var j = 0; j < n; j++) { var e = s[2] ? q[n - 1 - j] : q[j], an = th + (s[2] ? end - e[1] : e[1]); o.push([cx + k * e[0] * Math.sin(an) * sgn, cy - k * e[0] * Math.cos(an)]); }
          th += end; poly(o, s[0][1] === 'P' ? cP : cS, lw, dim ? [2, 3] : s[0][1] === 'S' ? [6, 4] : null);
        });
        return g;
      }
      function stopRay(pp, kind, sgn) { var g = down(pp, kind, true), q = g.pts.map(function (e) { return [cx + k * e[0] * Math.sin(e[1]) * sgn, cy - k * e[0] * Math.cos(e[1])]; }), e = q[q.length - 1]; poly(q, cS, 1.2, [6, 4]); poly([[e[0] - 4, e[1] - 4], [e[0] + 4, e[1] + 4]], T.figRed, 2); poly([[e[0] - 4, e[1] + 4], [e[0] + 4, e[1] - 4]], T.figRed, 2); }
      function across(name, n) { var q = range(name), i; if (q[1] <= q[0]) return; for (i = 0; i < n; i++) { var u = (i + 0.02) / (n - 1 + 0.04), pp = q[0] + (q[1] - q[0]) * u; [1, -1].forEach(function (s) { drawRay(name, pp, s, 1.1, false); }); } }
      if (st.fan) {
        if (ph === 'P') { across('P', 9); across('PKP', 7); }
        else if (ph === 'S') { across('S', 9); if (st.solid) across('SKs', 7); else [0.2, 0.45, 0.7, 0.92].forEach(function (f) { [1, -1].forEach(function (s) { stopRay(M.z.mSb * f, 'mS', s); }); }); }
        else across(ph, 8);
      }
      if (ry) {
        drawRay(ph, p, 1, 3.2, false); var fd = ry.d / D, ex = cx + Rg * Math.sin(fd), ey = cy - Rg * Math.cos(fd);
        ctx.beginPath(); ctx.arc(ex, ey, 5, 0, 6.2832); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke();
      }
      ctx.beginPath(); for (var j = 0; j < 10; j++) { var rr = j % 2 ? 4 : 9; ctx[j ? 'lineTo' : 'moveTo'](cx + rr * Math.sin(j * Math.PI / 5), cy - Rg - rr * Math.cos(j * Math.PI / 5)); } ctx.closePath(); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke();
      lab('맨틀', cx - (R + st.rc) / 2 * k * 0.86, cy + (R + st.rc) / 2 * k * 0.5, 'center'); lab(st.solid ? '외핵(고체로 바꿈)' : '외핵', cx, cy + (st.rc + RI) / 2 * k, 'center'); lab('내핵', cx, cy, 'center');
      var ly = cy + Rg + 32; poly([[8, ly], [38, ly]], cP, 2.4); lab('P파로 간 구간', 44, ly); poly([[138, ly], [168, ly]], cS, 2.4, [6, 4]); lab('S파로 간 구간', 174, ly);
      if (st.fan && ph === 'P') lab('다발: 떠나는 각을 바꾼 P 와 PKP(내핵을 지난 파는 뺐다)', 8, ly + 18, 'left', T.figMuted); else if (st.fan && ph === 'S') lab(st.solid ? '다발: 맨틀만 지난 S 와, 외핵까지 S로 지난 파' : '다발: ✕ 는 S파로는 더 갈 수 없는 자리', 8, ly + 18, 'left', T.figMuted);
      /* 속도, r/V */
      var X0 = sm ? 44 : w * 0.5 + 40, W = w - X0 - 12, y0 = sm ? ly + 78 : 48, H = sm ? h * 0.26 : h * 0.36, Wv = (W - 26) * 0.5, X1 = X0 + Wv + 26, zy = function (r) { return y0 + (R - r) / R * H; };
      function box(x, y, ww, hh) { ctx.fillStyle = T.figPanel; ctx.fillRect(x, y, ww, hh); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x, y, ww, hh); }
      box(X0, y0, Wv, H); box(X1, y0, Wv, H);
      var zmax = ph[0] === 'S' ? 1500 : 900, vx = function (q) { return X0 + q / 18 * Wv; }, zx = function (q) { return X1 + Math.min(q / zmax, 1) * Wv; };
      lab('속도 V (km/s)', X0 + Wv / 2, y0 - 26, 'center', null, true); lab('r/V (s)', X1 + Wv / 2, y0 - 26, 'center', null, true);
      [0, 6, 12, 18].forEach(function (q) { lab(String(q), vx(q), y0 - 10, 'center', T.figMuted, false, 11); }); for (a = 0; a <= zmax; a += zmax / 3) lab(String(Math.round(a)), Math.min(X1 + a / zmax * Wv, w - 16), y0 - 10, 'center', T.figMuted, false, 11);
      [0, 2000, 4000, 6000].forEach(function (z) { poly([[X0 - 4, y0 + z / R * H], [X0, y0 + z / R * H]], T.figInk, 1); lab(String(z), X0 - 6, y0 + z / R * H, 'right', T.figMuted, false, 11); });
      lab('깊이 (km)', X0 - 38, y0 + H + 13, 'left', T.figMuted, false, 11);
      [st.rc, RI].forEach(function (r) { poly([[X0, zy(r)], [X0 + Wv, zy(r)]], T.figMuted, 1, [3, 3]); poly([[X1, zy(r)], [X1 + Wv, zy(r)]], T.figMuted, 1, [3, 3]); });
      function prof(kind, f, c, lw, d) { var o = []; M.sh[kind].forEach(function (s) { for (var i = 0; i <= 14; i++) { var r = s[0] + (s[1] - s[0]) * i / 14; o.push([f(s[2](r), r), zy(r)]); } }); poly(o, c, lw, d); }
      var fv = function (V) { return vx(V); };
      ['mP', 'kP', 'iP'].forEach(function (q) { prof(q, fv, cP, 2.2); }); ['mS', st.solid ? 'kS' : null, 'iS'].forEach(function (q) { if (q) prof(q, fv, cS, 2.2, [6, 4]); }); if (!st.solid) poly([[vx(0), zy(st.rc)], [vx(0), zy(RI)]], cS, 3.4);
      lab('V_P'.replace('_P', 'ₚ'), vx(M.sh.mP[1][2](5000)) + 28, zy(5150), 'left', cP, true); lab('Vₛ', vx(4.6), zy(4400), 'right', cS, true);
      var kinds = LEG[ph], fz = function (V, r) { return zx(r / V); }; kinds.forEach(function (q) { prof(q, fz, q[1] === 'P' ? cP : cS, 2.4, q[1] === 'S' ? [6, 4] : null); });
      (ph[0] === 'S' ? (st.solid ? ['kS', 'iS'] : ['kP', 'iP']) : ['kP', 'iP']).forEach(function (q) { if (kinds.indexOf(q) < 0) prof(q, fz, T.figMuted, 1.3); });
      poly([[zx(p), y0], [zx(p), y0 + H]], T.figRed, 1.6, [5, 3]); lab('p', zx(p) + 5, y0 + H - 9, 'left', T.figRed, true, 13);
      if (ry) { ctx.beginPath(); ctx.arc(zx(p), zy(ry.r), 5, 0, 6.2832); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke(); }
      /* 주시 곡선 */
      var y1 = y0 + H + (sm ? 74 : 72), H1 = h - y1 - 44, tx = function (d) { return X0 + d / 180 * W; }, tm = 1800, ty = function (t) { return y1 + H1 - t / tm * H1; };
      Object.keys(M.c).forEach(function (n) { M.c[n].forEach(function (x) { if (x[2] > tm) tm = x[2]; }); }); tm = Math.ceil(tm / 600) * 600;
      lab('주시 곡선 — 시간 T (분)', X0 - 38, y1 - 18, 'left', null, true); box(X0, y1, W, H1);
      for (a = 0; a <= 180; a += 30) { poly([[tx(a), y1], [tx(a), y1 + H1]], T.figLine, 0.5); lab(a + '°', tx(a), y1 + H1 + 12, 'center', T.figMuted, false, 11); } for (a = 0; a <= tm / 60; a += 10) { poly([[X0, ty(a * 60)], [X0 + W, ty(a * 60)]], T.figLine, 0.5); lab(String(a), X0 - 7, ty(a * 60), 'right', T.figMuted, false, 11); }
      lab('각거리 Δ', X0 + W / 2, y1 + H1 + 30, 'center');
      ctx.save(); ctx.beginPath(); ctx.rect(X0, y1, W, H1); ctx.clip();
      function curve(name, lw, c) { var cu = M.c[name] || [], run = [], prev = null; function flush() { if (run.length > 1) poly(run, c, lw, name[0] === 'S' ? [6, 4] : null); run = []; } cu.forEach(function (x) { var d = fold(x[1]); if (prev && Math.abs(d - prev) > 25) flush(); run.push([tx(d), ty(x[2])]); prev = d; }); flush(); }
      Object.keys(PH).concat(st.solid ? ['SKs', 'SKIKs'] : []).forEach(function (n) { if (n !== ph) curve(n, 1.1, T.figMuted); });
      curve(ph, 3.2, ph[0] === 'S' ? cS : cP);
      var slope = null;
      if (ry) {
        var q = range(ph), e = (q[1] - q[0]) * 1e-4, A = trace(ph, Math.max(q[0] + e * 0.01, p - e), true), B = trace(ph, Math.min(q[1] - e * 0.01, p + e), true), dd = fold(ry.d), sg = ry.d > 180 ? -1 : 1; if (A && B && Math.abs(A.d - B.d) > 1e-7) slope = (A.t - B.t) / (A.d - B.d);
        if (slope !== null) poly([[tx(dd - 28), ty(ry.t - 28 * slope * sg)], [tx(dd + 28), ty(ry.t + 28 * slope * sg)]], T.figRed, 2);
        ctx.beginPath(); ctx.arc(tx(dd), ty(ry.t), 5, 0, 6.2832); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke();
      }
      ctx.restore();
      function tag(name, d, dy) { var cu = M.c[name] || [], b = null; cu.forEach(function (x) { if (!b || Math.abs(fold(x[1]) - d) < Math.abs(fold(b[1]) - d)) b = x; }); if (b && ty(b[2]) > y1 + 8) lab(name === 'SKs' ? '외핵도 S로' : name, tx(Math.min(170, fold(b[1]))), ty(b[2]) + dy, 'center', name === ph ? T.figRed : T.figMuted, name === ph); }
      tag('P', 68, 13); tag('S', 62, -13); tag('PcP', 18, -11); tag('PKP', 158, -15); tag('PKIKP', 132, 13); tag('SKS', 124, 13); if (st.solid) tag('SKs', 150, 15);
      /* 읽을거리 */
      if (ry) { oI.set(st.i0.toFixed(1) + '°'); oP.set(p.toFixed(0) + ' s = ' + (p / D).toFixed(2) + ' s/°'); oR.set(ph === 'PcP' ? Math.round(R - st.rc) + ' km(핵의 겉에서 반사)' : Math.round(R - ry.r) + ' km'); oD.set(fold(ry.d).toFixed(1) + '°'); oT.set(Math.floor(ry.t / 60) + '분 ' + Math.floor(ry.t % 60) + '초'); oS.set(slope === null ? '–' : slope.toFixed(2) + ' s/°'); }
      else { [oI, oP, oR, oD, oT, oS].forEach(function (o) { o.set('이 모형에는 이 파가 없다'); }); }
      if (!st.fan) { [oE, oK, oZ].forEach(function (o) { o.set('(다발을 켜면)'); }); return; }
      oE.set(M.pEnd.toFixed(1) + '°, ' + M.sEnd.toFixed(1) + '°'); oK.set(M.kMin < 900 ? M.kMin.toFixed(1) + '°' : '–');
      oZ.set(M.kMin > M.pEnd + 0.5 ? M.pEnd.toFixed(1) + '° ~ ' + M.kMin.toFixed(1) + '°' : '없음');
    }
    build(); fitAngle(true); draw(); api.onResize(draw); api.onTheme(draw);
  }
});
