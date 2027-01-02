/* 대기과학 6 경계층과 난류: 대기의 에크만 나선(마찰이 바람을 돌린다). 바다의 나선은 u-ekman */
(function () {
  var OM = 7.292e-5, D2R = Math.PI / 180;
  // 지균풍은 서풍 (G, 0). lam = λd_E (null 이면 지표층 없음, 바람이 z = 0 에서 0)
  function make(Km, lat, G, lam) {
    var f = 2 * OM * Math.sin(lat * D2R), s = f >= 0 ? 1 : -1, d = Math.sqrt(2 * Km / Math.abs(f));
    // 북반구 꼴로 셈하고 남반구면 v 의 부호만 뒤집는다. U0 = (1+i)G/(1+λd+i)
    var a = -G, b = 0;
    if (lam != null) { var p = 1 + lam, q = p * p + 1; a = G * (p + 1) / q - G; b = G * (p - 1) / q; }
    function W(z) { var x = z / d, e = Math.exp(-x), cs = Math.cos(x), sn = Math.sin(x); return [e * (a * cs + b * sn), e * (b * cs - a * sn)]; }
    var R = {
      f: f, s: s, d: d, h: Math.PI * d, G: G,
      wind: function (z) { var w = W(z); return [G + w[0], s * w[1]]; },
      // 단위 질량의 힘: 기압 경도력 (0, fG), 코리올리 (fv, −fu), 난류 마찰력 K d²W/dz² = i f W
      forces: function (z) { var u = R.wind(z); return { P: [0, f * G], C: [f * u[1], -f * u[0]], F: [-f * u[1], f * (u[0] - G)] }; },
      // 지균풍에서 저기압 쪽으로 돌아간 각(도). z = 0 이고 지표층이 없으면 극한값 45
      ang: function (z) { var u = R.wind(z); if (Math.hypot(u[0], u[1]) < 1e-9 * G) return 45; return Math.atan2(s * u[1], u[0]) / D2R; },
      M: G * d / 2,
    };
    return R;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = make; return; }

  Sims.register('mj-atmosphere-ekman-spiral', {
    title: '대기의 에크만 나선 — 마찰이 바람을 돌린다',
    caption: '높이를 천천히 올리며 굵은 바람 화살표가 지균풍 쪽으로 돌아가는 것을 보고, 위도를 남반구로 바꾸어 도는 방향과 저기압의 자리를 견주어 보자. 에디 확산 계수를 바꾸면 나선의 모양은 그대로이고 높이만 늘고 준다. 아래 힘 그림에서는 세 힘이 늘 균형을 이루지만 난류 마찰력이 바람의 정반대가 아니라는 것을 볼 수 있다. 지표층을 켜면 바람과 나란한 응력을 받는 얇은 층을 끼운 해(문제 18의 모형)를 쓴다. 에디 확산 계수와 지균풍이 높이에 상관없이 일정하고, 정상 상태이며, 땅은 평평하다고 놓은 이상적인 해라 실제 바람은 이렇게 매끈하지 않다. 적도에서 10° 안쪽은 지균 균형을 쓰지 않는다. 원리를 보는 모형이며 예보에 쓰지 않는다.',
    init: function (api) {
      var P = 'mj-atmosphere-ekman-spiral-', st = { K: 5, lat: 43.3, G: 10, z: 100, on: false, lam: 5 };
      var cv = api.canvas({ aspect: function (w) { return w < 620 ? 2.0 : 0.86; }, label: '위에서 본 높이별 바람 화살표와 호도그래프, 바람 성분의 연직 분포, 고른 높이의 세 힘' }), c = cv.ctx;
      var rD = api.readout('d_E · h_E '), rA = api.readout('맨 아래에서 등압선과의 각 '), rW = api.readout('고른 높이의 바람 (u, v) '), rV = api.readout('풍속 · 방향 '), rF = api.readout('마찰력과 「바람의 정반대」의 사이각 '), rM = api.readout('등압선을 가로지르는 수송 ');
      function latS(v) { return v === 0 ? '적도' : Math.abs(v).toFixed(1) + (v > 0 ? '°N' : '°S'); }
      api.slider({ id: P + 'K', label: '에디 확산 계수 K_m', min: 1, max: 50, step: 0.5, value: st.K, format: function (v) { return v + ' m²/s'; }, onInput: function (v) { st.K = v; upd(); } });
      api.slider({ id: P + 'lat', label: '위도', min: -70, max: 70, step: 0.1, value: st.lat, format: latS, onInput: function (v) { st.lat = Math.abs(v) < 1e-6 ? 0 : v; upd(); } });
      api.slider({ id: P + 'G', label: '지균풍(서풍)의 풍속 G', min: 5, max: 20, step: 0.5, value: st.G, format: function (v) { return v + ' m/s'; }, onInput: function (v) { st.G = v; upd(); } });
      api.slider({ id: P + 'z', label: '살펴볼 높이 z', min: 0, max: 3000, step: 10, value: st.z, format: function (v) { return v + ' m'; }, onInput: function (v) { st.z = v; upd(); } });
      var bt = api.button('지표층 넣기', function () { st.on = !st.on; bt.setAttribute('aria-pressed', st.on ? 'true' : 'false'); upd(); }, { toggle: true });
      api.slider({ id: P + 'lam', label: '지표층의 λd_E (넣었을 때)', min: 0.5, max: 10, step: 0.1, value: st.lam, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.lam = v; upd(); } });

      function n1(v) { var s = Math.abs(v).toFixed(1); return (v < 0 && s !== '0.0' ? '−' : '') + s; }
      function sci(v) { var e = Math.floor(Math.log10(v)); return (v / Math.pow(10, e)).toFixed(2) + '×10' + ['⁰', '¹', '²', '³', '⁴', '⁵'][e]; }
      var R = null;
      function upd() {
        R = Math.abs(st.lat) < 10 ? null : make(st.K, st.lat, st.G, st.on ? st.lam : null);
        if (!R) { [rD, rA, rW, rV, rF, rM].forEach(function (r) { r.set('–'); }); draw(); return; }
        var u = R.wind(st.z), V = Math.hypot(u[0], u[1]), a = R.ang(st.z), side = R.s > 0 ? '왼쪽' : '오른쪽', other = R.s > 0 ? '오른쪽' : '왼쪽';
        rD.set(Math.round(R.d) + ' · ' + Math.round(R.h) + ' m'); rA.set(R.ang(0).toFixed(1) + '°' + (st.on ? ' (풍속 ' + (Math.hypot.apply(null, R.wind(0)) / st.G).toFixed(2) + 'G)' : ' (풍속 0)'));
        rW.set('(' + n1(u[0]) + ', ' + n1(u[1]) + ') m/s');
        rV.set(V < 1e-6 ? '0 m/s' : V.toFixed(1) + ' m/s · ' + (Math.abs(a) < 0.5 ? '지균풍과 나란함' : '지균풍의 ' + (a > 0 ? side : other) + ' ' + Math.abs(a).toFixed(0) + '°'));
        var F = R.forces(st.z).F, Fm = Math.hypot(F[0], F[1]);
        if (V < 1e-6 || Fm < 0.01 * Math.abs(R.f) * st.G) rF.set(V < 1e-6 ? '– (바람이 0)' : '– (마찰력이 거의 0)');
        else rF.set((Math.acos(Math.max(-1, Math.min(1, -(F[0] * u[0] + F[1] * u[1]) / (Fm * V)))) / D2R).toFixed(0) + '°');
        rM.set(st.on ? '– (지표층을 끈 때만)' : sci(R.M) + ' m²/s, 저기압 쪽'); draw();
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, nar = w < 620; c.clearRect(0, 0, w, h); c.textBaseline = 'alphabetic';
        function tx(s, x, y, o) { o = o || {}; c.font = (o.b ? '600 ' : '') + (o.s || 12) + 'px ' + T.fontBody; c.textAlign = o.a || 'left'; if (o.h) { c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = T.figPaper || T.paper; c.strokeText(s, x, y); } c.fillStyle = o.c || T.figInk; c.fillText(s, x, y); }
        function ln(x1, y1, x2, y2, col, lw, d) { c.strokeStyle = col; c.lineWidth = lw || 1; c.setLineDash(d || []); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]); }
        function ar(x1, y1, x2, y2, col, lw, d) { var L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return; var a = Math.atan2(y2 - y1, x2 - x1), q = Math.min(5 + 2 * lw, L * 0.6); ln(x1, y1, x2 - q * 0.7 * Math.cos(a), y2 - q * 0.7 * Math.sin(a), col, lw, d); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - q * Math.cos(a - 0.42), y2 - q * Math.sin(a - 0.42)); c.lineTo(x2 - q * Math.cos(a + 0.42), y2 - q * Math.sin(a + 0.42)); c.fill(); }
        if (!R) { tx('위도 10° 안쪽: 균형을 쓰지 않음', w / 2, 60, { a: 'center', b: 1, s: 14 }); tx('코리올리 매개변수가 작아 지균 균형과 이 해가 통하지 않는다.', w / 2, 84, { a: 'center', s: nar ? 11 : 12, c: T.figMuted }); return; }
        var G = st.G, s = R.s;
        // ── 호도그래프(두 축의 눈금 길이가 같다)
        var hx0 = 40, hx1 = nar ? w - 8 : w * 0.60, sc = (hx1 - hx0) / 1.25, hy0 = 50, hH = sc * (nar ? 0.66 : 0.72), up = s > 0 ? 0.52 : (nar ? 0.14 : 0.20), oy = hy0 + up * sc, hy1 = hy0 + hH;
        var X = function (u) { return hx0 + (u / G + 0.05) * sc; }, Y = function (v) { return oy - v / G * sc; };
        tx('위에서 본 바람 — ' + (s > 0 ? '북반구' : '남반구') + ' ' + latS(st.lat), hx0, 16, { b: 1, s: 13 });
        c.strokeStyle = T.figLine; c.lineWidth = 1; c.strokeRect(hx0, hy0, hx1 - hx0, hH);
        var stp = G <= 8 ? 2 : G <= 14 ? 4 : 5;
        for (var u = 0; u <= 1.2 * G; u += stp) { ln(X(u), hy0, X(u), hy1, T.figLine, 0.5, [2, 3]); tx(String(u), X(u), hy1 + 15, { a: 'center', s: 11, c: T.figMuted }); }
        for (var v = -10; v <= 10; v += stp / 2) { var yv = Y(v); if (yv < hy0 + 4 || yv > hy1 - 4) continue; if (Math.abs(v % stp) > 1e-9 && !(stp === 5)) continue; ln(hx0, yv, hx1, yv, T.figLine, 0.5, [2, 3]); if (Math.abs(v % stp) < 1e-9) tx(String(v).replace('-', '−'), hx0 - 5, yv + 4, { a: 'right', s: 11, c: T.figMuted }); }
        tx('u (m/s, 오른쪽이 동쪽)', hx0 + 4, hy1 + 32);
        c.save(); c.translate(11, hy0 + hH / 2); c.rotate(-Math.PI / 2); tx('v (m/s, 위가 북쪽)', 0, 0, { a: 'center' }); c.restore();
        var lx = hx0 + (hx1 - hx0) * 0.62;
        if (s > 0) { ar(lx, hy0 - 4, lx, hy0 - 24, T.figTeal, 3); tx('저기압 쪽(북쪽)', lx + 12, hy0 - 9, { b: 1, c: T.figTeal }); }
        else { ar(lx, hy1 + 22, lx, hy1 + 42, T.figTeal, 3); tx('저기압 쪽(남쪽)', lx + 12, hy1 + 42, { b: 1, c: T.figTeal }); }
        ln(X(0), Y(0), X(0.5 * G), Y(s * 0.5 * G), T.figMuted, 1.1, [5, 4]);
        for (var j = 0; j <= 10; j++) { var q = R.wind(j * 0.1 * R.h); ar(X(0), Y(0), X(q[0]), Y(q[1]), T.figBlue, 1); }
        ar(X(0), Y(0), X(G), Y(0), T.figInk, 3); tx('지균풍 G', X(0.45 * G), Y(0) + (s > 0 ? 18 : -9), { b: 1, h: 1 });
        c.strokeStyle = T.figBlue; c.lineWidth = 2.2; c.beginPath(); for (j = 0; j <= 300; j++) { q = R.wind(j / 300 * 8 * R.d); if (j) c.lineTo(X(q[0]), Y(q[1])); else c.moveTo(X(q[0]), Y(q[1])); } c.stroke();
        var cu = R.wind(st.z); ar(X(0), Y(0), X(cu[0]), Y(cu[1]), T.figAccent, 4); c.beginPath(); c.arc(X(cu[0]), Y(cu[1]), 4.5, 0, 7); c.fillStyle = T.figAccent; c.fill();
        tx('굵은 화살표: z = ' + st.z + ' m', hx1 - 6, s > 0 ? hy0 + 16 : hy1 - 8, { b: 1, h: 1, a: 'right', c: T.figAccent });
        tx('가는 화살표: 0 ~ h_E 를 열로 나눈 높이의 바람. 파선: 45°', hx0, hy1 + (nar ? 60 : 60), { s: 11, c: T.figMuted });
        // ── 연직 분포
        var px0 = nar ? 46 : w * 0.60 + 56, px1 = nar ? w * 0.47 : w - 12, py0 = nar ? hy1 + 124 : 50, py1 = h - 42;
        var a0 = -0.45, b0 = 1.2, PX = function (r) { return px0 + (r - a0) / (b0 - a0) * (px1 - px0); }, PY = function (z) { return py1 - z / 3000 * (py1 - py0); };
        tx('연직 분포', px0, py0 - 32, { b: 1, s: 13 }); ln(px0, py0 - 15, px0 + 18, py0 - 15, T.figBlue, 2.4); tx('u', px0 + 23, py0 - 11); ln(px0 + 42, py0 - 15, px0 + 60, py0 - 15, T.figRed, 2.4, [3, 3]); tx('v', px0 + 65, py0 - 11);
        c.strokeStyle = T.figLine; c.lineWidth = 1; c.strokeRect(px0, py0, px1 - px0, py1 - py0);
        [0, 1000, 2000, 3000].forEach(function (z) { if (z % 3000) ln(px0, PY(z), px1, PY(z), T.figLine, 0.5, [2, 3]); tx(String(z), px0 - 4, PY(z) + 4, { a: 'right', s: 11, c: T.figMuted }); });
        [0, 0.5, 1].forEach(function (r) { ln(PX(r), py0, PX(r), py1, r === 0.5 ? T.figLine : T.figMuted, r === 0.5 ? 0.5 : 1, r === 1 ? [5, 4] : r === 0 ? [] : [2, 3]); tx(n1(r * G), PX(r), py1 + 14, { a: 'center', s: 11, c: T.figMuted }); });
        tx('성분 (m/s)', (px0 + px1) / 2, py1 + 30, { a: 'center' });
        c.save(); c.translate(px0 - 36, (py0 + py1) / 2); c.rotate(-Math.PI / 2); tx('높이 (m)', 0, 0, { a: 'center' }); c.restore();
        [[0, T.figBlue, []], [1, T.figRed, [3, 3]]].forEach(function (k) { c.strokeStyle = k[1]; c.lineWidth = 2.4; c.setLineDash(k[2]); c.beginPath(); for (var i = 0; i <= 150; i++) { var z = i * 20, r = R.wind(z)[k[0]] / G; if (i) c.lineTo(PX(r), PY(z)); else c.moveTo(PX(r), PY(z)); } c.stroke(); c.setLineDash([]); });
        ln(px0, PY(st.z), px1, PY(st.z), T.figAccent, 1.8);
        if (R.h <= 3000) { ln(px0, PY(R.h), px1, PY(R.h), T.figInk, 1.1, [6, 3]); tx('h_E', px0 + 4, PY(R.h) - 4, { h: 1, b: 1, s: 11 }); } else tx('h_E 는 3000 m 위', px0 + 4, py0 + 14, { h: 1, s: 11 });
        // ── 세 힘
        var fx0 = nar ? w * 0.53 : hx0, fx1 = nar ? w - 6 : hx0 + (hx1 - hx0) * 0.58, fy0 = nar ? hy1 + 124 : hy1 + 96, fy1 = nar ? Math.min(h - 74, fy0 + (w * 0.47 - 6) * 1.3) : h - 10, cx = (fx0 + fx1) / 2, cyy = (fy0 + fy1) / 2;
        var fs = Math.min((fy1 - fy0) / 2 - 10, (fx1 - fx0) / 2 - 12) / 1.1, Fo = R.forces(st.z), fn = Math.abs(R.f) * G;
        tx('z = ' + st.z + ' m 의 세 힘과 바람', fx0, fy0 - (nar ? 32 : 10), { b: 1, s: nar ? 11.5 : 13 });
        c.strokeStyle = T.figLine; c.lineWidth = 1; c.strokeRect(fx0, fy0, fx1 - fx0, fy1 - fy0);
        ln(cx, cyy, cx - cu[0] / G * fs, cyy + cu[1] / G * fs, T.figMuted, 1, [2, 3]);
        [['P', Fo.P, T.figRed, [], fn], ['C', Fo.C, T.figViolet, [7, 4], fn], ['F', Fo.F, T.figAmber, [3, 3], fn], ['V', cu, T.figAccent, null, G]].forEach(function (k) {
          var ex = k[1][0] / k[4] * fs, ey = -k[1][1] / k[4] * fs, L = Math.hypot(ex, ey); if (L < 3) return;
          if (k[3] === null) { ar(cx, cyy, cx + ex, cyy + ey, k[2], 1.6); } else ar(cx, cyy, cx + ex, cyy + ey, k[2], 3, k[3]);
          tx(k[0], cx + ex + ex / L * 10, cyy + ey + ey / L * 10 + 4, { a: 'center', b: 1, h: 1, c: k[2] });
        });
        c.beginPath(); c.arc(cx, cyy, 3, 0, 7); c.fillStyle = T.figInk; c.fill();
        var kl = ['P 기압 경도력', 'C 코리올리 힘', 'F 난류 마찰력', 'V 바람'];
        if (nar) { kl.forEach(function (t, i) { tx(t, fx0 + (i % 2) * (fx1 - fx0) * 0.52, fy1 + 15 + Math.floor(i / 2) * 15, { s: 11 }); }); tx('점선: 바람의 정반대', fx0, fy1 + 46, { s: 11, c: T.figMuted }); }
        else { kl.forEach(function (t, i) { tx(t, fx1 + 14, fy0 + 18 + i * 22, { s: 12.5 }); }); ['가는 점선: 바람의 정반대.', '세 힘의 길이는 크기에', '비례한다(셋의 합은 0).'].forEach(function (t, i) { tx(t, fx1 + 14, fy0 + 118 + i * 17, { s: 11, c: T.figMuted }); }); }
      }
      api.onResize(draw); upd();
    },
  });
})();
