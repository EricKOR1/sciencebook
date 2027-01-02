/* 대기과학 5 온도풍과 층후(⑤, 북반구): u_T = −(R_d/f) ∂T̄/∂y ln(p₀/p₁), v_T = +(R_d/f) ∂T̄/∂x ln(p₀/p₁), p₀ = 1000 hPa.
   이류 −V₀·∇T̄ = f/(R_d ln(p₀/p₁)) (v₀u₁ − u₀v₁). 층후 Z_T = R_d T̄ ln(p₀/p₁)/g. */
Sims.register('mj-thermal-wind-hodograph', {
  title: '온도풍과 층후 — 기온의 비탈이 바람을 쌓아 올린다 (북반구)',
  caption: '기온의 남북·동서 기울기를 바꾸면서 단면의 비탈, 평면도의 등층후선, 호도그래프가 함께 어떻게 변하는지 보자. 온도풍은 늘 등층후선에 나란하고 찬 공기를 왼쪽에 둔다. 아래 바람의 방향만 돌려 보면, 같은 기온 분포에서도 순전과 반전, 온난 이류와 한랭 이류가 바뀐다. ' +
    '단순화: 지균풍만 다루고, 기온 기울기는 1000 hPa 위의 모든 높이에서 같으며 가운데의 층 평균 기온은 260 K 로 두었다. 마찰과 습기는 뺐다. 단면의 비탈은 8배 과장했다.',
  init: function (api) {
    var ID = 'mj-thermal-wind-hodograph', RD = 287, G = 9.81, OM = 7.292e-5, PS = [1000, 850, 700, 500, 300], TC = 260;
    var st = { lat: 40, u0: 3, v0: 7, tx: 3, ty: -7, p1: 500 };
    /* calc-begin */
    function calc(s, p1) {
      var f = 2 * OM * Math.sin(s.lat * Math.PI / 180), ln = Math.log(1000 / p1), tx = s.tx / 1e6, ty = s.ty / 1e6;
      var uT = -RD / f * ty * ln || 0, vT = RD / f * tx * ln || 0, u1 = s.u0 + uT, v1 = s.v0 + vT;
      return { f: f, ln: ln, uT: uT, vT: vT, u1: u1, v1: v1, adv: ln > 0 ? f / (RD * ln) * (s.v0 * u1 - s.u0 * v1) * 86400 : 0, cross: s.u0 * v1 - s.v0 * u1, dot: s.u0 * u1 + s.v0 * v1, side: -(uT * ty - vT * tx) };
    }
    /* calc-end */
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? (280 + 2 * (w - 20) + 88) / w : (292 + (w - 30) / 2 + 36) / w; }, label: '위는 남북 연직 단면의 기압면, 아래는 등층후선과 바람을 그린 평면도와 호도그래프.' }), ctx = cv.ctx;
    var rT = api.readout('온도풍 '), r0 = api.readout('1000 hPa 지균풍 '), r1 = api.readout('위 기압면 지균풍 '), rV = api.readout('높이에 따른 회전 '), rA = api.readout('기온 이류 '), rC = api.readout('찬 공기 ');
    function sg(v, d) { var s = Math.abs(v).toFixed(d); return (+s === 0 ? '' : v < 0 ? '−' : '+') + s; }
    function sl(id, label, k, a, b, unit) { return api.slider({ id: ID + '-' + id, label: label, min: a, max: b, step: 1, value: st[k], format: function (v) { return (k === 'lat' ? v : sg(v, 0)) + unit; }, onInput: function (v) { st[k] = v; draw(); } }); }
    sl('lat', '위도', 'lat', 20, 70, '°N');
    sl('u', '1000 hPa 지균풍 u (동쪽이 +)', 'u0', -20, 20, ' m/s'); sl('v', '1000 hPa 지균풍 v (북쪽이 +)', 'v0', -20, 20, ' m/s');
    var sy = sl('ty', '기온의 남북 기울기 (북쪽으로)', 'ty', -20, 20, ' K/1000 km'), sx = sl('tx', '기온의 동서 기울기 (동쪽으로)', 'tx', -20, 20, ' K/1000 km');
    var g = api.group(), bs = PS.slice(1).map(function (p) { return api.button('위 기압면 ' + p + ' hPa', function () { st.p1 = p; bs.forEach(function (b, i) { b.setAttribute('aria-pressed', String(PS[i + 1] === p)); }); draw(); }, { parent: g, toggle: true, pressed: p === st.p1 }); });
    var g2 = api.group(); api.button('남북 기울기의 부호 뒤집기', function () { sy.set(-st.ty); }, { parent: g2 }); api.button('기온을 고르게 (기울기 0)', function () { sx.set(0); sy.set(0); }, { parent: g2 });
    function wind(u, v) { var V = Math.hypot(u, v); if (V < 0.05) return '0 m/s'; var d = Math.round((Math.atan2(-u, -v) * 180 / Math.PI + 360) % 360); return V.toFixed(1) + ' m/s, 풍향 ' + (d === 0 ? 360 : d) + '°'; }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, q = calc(st, st.p1), i;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(s, x, y, a, b, c, sz, bg) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = a || 'left'; ctx.strokeStyle = bg || t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, c, lw, d) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function arrow(x, y, dx, dy, c, lw, d) { /* dx 동, dy 북 */ var L = Math.hypot(dx, dy); if (L < 2) return; var ux = dx / L, uy = -dy / L, hd = Math.min(11, L * 0.7), X = x + dx, Y = y - dy; ln(x, y, X - ux * hd * 0.8, Y - uy * hd * 0.8, c, lw, d); ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X - hd * ux - hd * 0.45 * uy, Y - hd * uy + hd * 0.45 * ux); ctx.lineTo(X - hd * ux + hd * 0.45 * uy, Y - hd * uy - hd * 0.45 * ux); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
      /* ── (가) 남북 단면: 남쪽 −500 km, 북쪽 +500 km ── */
      var L = small ? 30 : 44, Rr = w - (small ? 62 : 74), T = 30, B = 232, EX = 8, zy = function (z) { return B - (B - T) * (z + 1400) / 14400; };
      tx('(가) 남북 연직 단면 — 서쪽을 바라봄', 4, 12, 'left', true, null, 13, t.figPaper);
      ctx.fillStyle = t.figPanel; ctx.fillRect(L, T, Rr - L, B - T); ctx.strokeStyle = t.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, T, Rr - L, B - T);
      function dev(p) { var c = calc(st, p); return -c.f * (p === 1000 ? st.u0 : c.u1) / G * 5e5; } /* 북쪽 끝의 고도 차 */
      function mid(p) { return RD * TC / G * Math.log(1000 / p); }
      PS.forEach(function (p) {
        if (p < st.p1) return; var z = mid(p), d = dev(p) * EX, on = p === st.p1 || p === 1000;
        ln(L, zy(z - d), Rr, zy(z + d), on ? t.figInk : t.figMuted, on ? 2.4 : 1.4); tx(p + ' hPa', Rr + 5, zy(z + d), 'left', on, null, 11, t.figPaper);
        var uu = p === 1000 ? st.u0 : calc(st, p).u1, r = Math.min(15, 2.6 * Math.sqrt(Math.abs(uu))), X = (L + Rr) / 2, Y = zy(z);
        if (Math.abs(uu) > 0.05) { r = Math.max(4, r); ctx.beginPath(); ctx.arc(X, Y, r, 0, 7); ctx.fillStyle = t.figPanel; ctx.fill(); ctx.strokeStyle = t.figBlue; ctx.lineWidth = 2; ctx.stroke(); if (uu > 0) { ctx.beginPath(); ctx.arc(X, Y, Math.max(1.6, r * 0.22), 0, 7); ctx.fillStyle = t.figBlue; ctx.fill(); } else { var k = r * 0.7; ln(X - k, Y - k, X + k, Y + k, t.figBlue, 2); ln(X - k, Y + k, X + k, Y - k, t.figBlue, 2); } }
        tx('u ' + sg(uu, 1), X + 18, Y - 9, 'left', false, t.figBlue, 11);
      });
      var zn = RD * q.ln / G, yN = L + (Rr - L) * 0.94, yS = L + (Rr - L) * 0.06;
      [[yS, -1, '남'], [yN, 1, '북']].forEach(function (e) { var d0 = e[1] * 0.88 * dev(1000) * EX, d1 = e[1] * 0.88 * dev(st.p1) * EX, a = zy(d0) - 3, b = zy(mid(st.p1) + d1) + 3; ln(e[0], a, e[0], b, t.figAmber, 2); ln(e[0] - 4, a, e[0] + 4, a, t.figAmber, 2); ln(e[0] - 4, b, e[0] + 4, b, t.figAmber, 2); tx(Math.round(zn * (TC + e[1] * st.ty / 2)) + ' m', e[0] + (e[1] < 0 ? -6 : 6), b - 13, e[1] < 0 ? 'left' : 'right', true, null, 11); });
      tx('남', L, B + 12, 'center', true, null, 12, t.figPaper); tx('북', Rr, B + 12, 'center', true, null, 12, t.figPaper); tx('1000 km', (L + Rr) / 2, B + 12, 'center', false, t.figMuted, 11, t.figPaper);
      ctx.save(); ctx.translate(small ? 14 : 22, (T + B) / 2); ctx.rotate(-Math.PI / 2); tx('높이 (비탈 8배 과장)', 0, 0, 'center', false, t.figMuted, 11, t.figPaper); ctx.restore();
      tx(small ? '⊙ 서풍, ⊗ 동풍. 양 끝의 수는 층후' : '⊙ = 지면에서 나옴(서풍), ⊗ = 지면으로 들어감(동풍). 양 끝의 수는 1000~' + st.p1 + ' hPa 층후', L, B + 28, 'left', false, t.figMuted, 11, t.figPaper);
      /* ── (나)·(다) ── */
      var P = small ? w - 20 : (w - 30) / 2, y0 = 282 + 18, x0 = small ? 10 : 4, hx = small ? 10 : w - 4 - P, hy = small ? y0 + P + 44 : y0;
      var mx = Math.max(Math.hypot(st.u0, st.v0), Math.hypot(q.u1, q.v1), Math.hypot(q.uT, q.vT)), rg = [10, 20, 30, 40, 60, 80, 120, 160, 200, 300].filter(function (r) { return r >= mx * 1.15; })[0] || 300, sc = P / 2 / rg, cx = x0 + P / 2, cy = y0 + P / 2;
      tx('(나) 평면도 — 등층후선과 바람', x0, y0 - 13, 'left', true, null, 13, t.figPaper);
      ctx.fillStyle = t.figPanel; ctx.fillRect(x0, y0, P, P); ctx.strokeStyle = t.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, P, P);
      var gm = Math.hypot(st.tx, st.ty), KM = 1500 / P, gz = zn * gm / 1000; /* m/km */
      if (gm > 0) {
        var iv = [10, 20, 30, 60, 120, 240].filter(function (v) { return 1500 * gz / v <= 9; })[0] || 240, ex = st.tx / gm, ey = st.ty / gm, zc = zn * TC, n0 = Math.ceil((zc - 1100 * gz) / iv), n1 = Math.floor((zc + 1100 * gz) / iv);
        ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, P, P); ctx.clip();
        for (i = n0; i <= n1; i++) { var s = (i * iv - zc) / gz / KM, ax = cx + ex * s, ay = cy - ey * s; ln(ax - ey * 2 * P, ay - ex * 2 * P, ax + ey * 2 * P, ay + ex * 2 * P, t.figAmber, 1.3, [7, 4]); }
        ctx.restore();
        tx('찬 공기', cx - ex * P * 0.36, cy + ey * P * 0.4, 'center', true); tx('따뜻한 공기', cx + ex * P * 0.33, cy - ey * P * 0.4, 'center', true);
        tx('등층후선 ' + iv + ' m 간격', x0 + 6, y0 + P - 11, 'left', false, t.figMuted, 11);
      } else tx('층후가 고르다 — 등층후선이 없다', cx, y0 + 18, 'center');
      function lab(s, x, y, u, v, c) { var V = Math.hypot(u, v); if (V * sc < 8) return; tx(s, x + u * sc + 15 * u / V, y - v * sc - 11 * v / V, 'center', true, c); }
      arrow(cx, cy, st.u0 * sc, st.v0 * sc, t.figBlue, 3.2); arrow(cx, cy, q.u1 * sc, q.v1 * sc, t.figTeal, 3.2); arrow(cx, cy, q.uT * sc, q.vT * sc, t.figRed, 2.6, [7, 4]);
      lab('아래', cx, cy, st.u0, st.v0, t.figBlue); lab('위', cx, cy, q.u1, q.v1, t.figTeal); var LT = Math.hypot(q.uT, q.vT); if (LT * sc > 24) { var sd = st.u0 * q.vT - st.v0 * q.uT > 0 ? -1 : 1; /* 바람 화살표의 반대쪽에 이름을 둔다 */ tx('온도풍', cx + 0.6 * q.uT * sc + sd * 21 * q.vT / LT, cy - 0.6 * q.vT * sc + sd * 15 * q.uT / LT, 'center', true, t.figRed); }
      tx('북 ↑', x0 + P - 6, y0 + 12, 'right', false, t.figMuted, 11);
      var HX = hx + P / 2, HY = hy + P / 2; tx('(다) 호도그래프', hx, hy - 13, 'left', true, null, 13, t.figPaper);
      ctx.fillStyle = t.figPanel; ctx.fillRect(hx, hy, P, P); ctx.strokeStyle = t.figLine; ctx.lineWidth = 1; ctx.strokeRect(hx, hy, P, P);
      var stp = rg / 2; for (i = -1; i <= 1; i++) { ln(HX + i * stp * sc, hy, HX + i * stp * sc, hy + P, t.figLine, i ? 0.6 : 1.3); ln(hx, HY + i * stp * sc, hx + P, HY + i * stp * sc, t.figLine, i ? 0.6 : 1.3); if (i) { tx(sg(i * stp, 0).replace('+', ''), HX + i * stp * sc, hy + P - 10, 'center', false, t.figMuted, 11); tx(sg(-i * stp, 0).replace('+', ''), hx + 6, HY + i * stp * sc, 'left', false, t.figMuted, 11); } }
      tx('u → (m/s)', hx + P - 6, HY + 12, 'right', false, t.figMuted, 11); tx('v ↑', HX + 6, hy + 11, 'left', false, t.figMuted, 11);
      arrow(HX, HY, st.u0 * sc, st.v0 * sc, t.figBlue, 3.2); arrow(HX, HY, q.u1 * sc, q.v1 * sc, t.figTeal, 3.2); arrow(HX + st.u0 * sc, HY - st.v0 * sc, q.uT * sc, q.vT * sc, t.figRed, 2.6, [7, 4]);
      if (gm > 0) { lab('아래', HX, HY, st.u0, st.v0, t.figBlue); lab('위', HX, HY, q.u1, q.v1, t.figTeal); } else { ctx.beginPath(); ctx.arc(HX + st.u0 * sc, HY - st.v0 * sc, 5, 0, 7); ctx.fillStyle = t.figInk; ctx.fill(); tx('위와 아래가 한 점', HX + st.u0 * sc, HY - st.v0 * sc - 16, 'center', true); }
      tx((small ? '굵은 실선: 지균풍, 파선: 온도풍' : '실선 화살표 = 지균풍(아래 1000 hPa, 위 ' + st.p1 + ' hPa), 파선 화살표 = 온도풍. 두 칸의 화살표는 같은 눈금이다.'), small ? 10 : 4, hy + P + 16, 'left', false, t.figMuted, 11, t.figPaper);
      /* ── 읽을 거리 ── */
      rT.set('u ' + sg(q.uT, 1) + ', v ' + sg(q.vT, 1) + ' m/s'); r0.set(wind(st.u0, st.v0)); r1.set(st.p1 + ' hPa: ' + wind(q.u1, q.v1));
      var turn = Math.min(Math.hypot(st.u0, st.v0), Math.hypot(q.u1, q.v1)) < 0.05 ? '정할 수 없음 (한쪽 바람이 0)' : Math.abs(q.cross) < 1e-6 ? (gm === 0 ? '없음 (온도풍 0)' : q.dot < 0 ? '없음 (정반대로 뒤집힘)' : '없음 (방향이 같음)') : q.cross < 0 ? '순전 (시계 방향)' : '반전 (반시계 방향)';
      rV.set(turn); rA.set(Math.abs(q.adv) < 0.05 ? '거의 0 K/일' : sg(q.adv, 1) + ' K/일 (' + (q.adv > 0 ? '온난 이류' : '한랭 이류') + ')');
      rC.set(gm === 0 ? '따로 없음 (기온이 고름)' : '온도풍의 ' + (q.side > 0 ? '왼쪽' : '오른쪽') + '에 있음');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
