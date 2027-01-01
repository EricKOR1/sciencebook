/* 대기과학 5 세 힘의 균형(④·⑥·⑦): P = g·60 m/간격, V_g = P/|f|.
   곡선: 저기압 V = (−|f|R + √(f²R² + 4|f|RV_g))/2, 고기압 V = (|f|R − √(f²R² − 4|f|RV_g))/2 (V_g ≤ |f|R/4).
   직선과 마찰: tanγ = α/|f|, V = V_g cosγ. 방향은 모두 성분으로: 코리올리 (fv, −fu), 마찰 −αV. */
Sims.register('mj-three-force-wind', {
  title: '세 힘의 균형 — 지균풍·경도풍·마찰',
  caption: '등고선의 간격과 굽은 모양, 위도를 바꾸면서 실제 바람이 지균풍(점선)과 어떻게 갈라지는지 보자. 남반구로 넘기면 코리올리 힘이 바람의 왼쪽으로 바뀌고, 바람은 저기압을 오른쪽에 둔다. 곧은 등고선에서 마찰을 키우면 바람은 어느 반구에서나 저기압 쪽으로 돈다. 작은 고기압에서 간격을 좁히면 균형이 사라지는 곳을 만난다. ' +
    '단순화: 500 hPa 의 등고선은 60 m 간격이고 낮은 쪽이 늘 극 쪽이다. 속력은 일정하고, 공기가 지나간 길의 곡률 반지름은 등고선과 같다고 둔다. 마찰력은 바람의 정반대이고 속력에 비례한다고 두었으며, 마찰은 곧은 등고선에서만 넣는다.',
  init: function (api) {
    var ID = 'mj-three-force-wind', st = { lat: 45, d: 500, R: 1500, k: 0, a: 0.3 };
    /* calc-begin */
    function calc(s) {
      var f = 2 * 7.292e-5 * Math.sin(s.lat * Math.PI / 180), F = Math.abs(f), S = s.lat >= 0 ? 1 : -1, P = 9.81 * 60 / (s.d * 1e3), R = s.R * 1e3, o = { f: f, S: S, P: P, near: Math.abs(s.lat) < 10 };
      o.pgf = [0, S * P]; /* 낮은 쪽은 극 쪽 */
      if (o.near) return o;
      o.Vg = P / F; o.cap = F * R / 4; var V, u, v, al = 0;
      if (s.k === 0) { al = s.a * F; var g = Math.atan(s.a); V = o.Vg * Math.cos(g); u = V * Math.cos(g); v = S * V * Math.sin(g); o.gam = g * 180 / Math.PI; o.Ro = 0; }
      else { var q = F * F * R * R + s.k * 4 * F * R * o.Vg; if (q < 0) { o.none = true; return o; } V = s.k > 0 ? (-F * R + Math.sqrt(q)) / 2 : (F * R - Math.sqrt(q)) / 2; u = V; v = 0; o.gam = 0; o.Ro = V / (F * R); }
      o.V = V; o.u = u; o.v = v; o.cor = [f * v || 0, -f * u]; o.fri = [-al * u || 0, -al * v || 0];
      o.cen = [0, s.k === 0 ? 0 : s.k * S * V * V / R]; /* 저기압은 중심이 극 쪽, 고기압은 적도 쪽 */
      o.lowSide = u * o.pgf[1] - v * o.pgf[0]; /* 양이면 낮은 쪽이 바람의 왼쪽 */
      return o;
    }
    /* calc-end */
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.28 : 0.68; }, label: '위가 북쪽인 평면도. 등고선 위의 공기 덩어리에 걸리는 기압 경도력, 코리올리 힘, 마찰력, 구심 가속도와 바람.' }), ctx = cv.ctx;
    var rG = api.readout('지균풍 '), rV = api.readout('실제 바람 '), rD = api.readout('풍향 '), rA = api.readout('등고선과의 각 '), rR = api.readout('로스비 수 Ro '), rF = api.readout('힘 (10⁻³ m/s²) '), rL = api.readout('저기압은 ');
    api.slider({ id: ID + '-lat', label: '위도', min: -70, max: 70, step: 1, value: st.lat, format: function (v) { return v === 0 ? '적도' : Math.abs(v) + (v > 0 ? '°N (북반구)' : '°S (남반구)'); }, onInput: function (v) { st.lat = v; draw(); } });
    api.slider({ id: ID + '-d', label: '등고선 60 m 의 간격', min: 200, max: 1000, step: 10, value: st.d, format: function (v) { return v + ' km'; }, onInput: function (v) { st.d = v; draw(); } });
    var g = api.group(), KS = [[0, '곧은 등고선'], [1, '저기압 둘레'], [-1, '고기압 둘레']], kb = KS.map(function (k) { return api.button(k[1], function () { st.k = k[0]; kb.forEach(function (b, i) { b.setAttribute('aria-pressed', String(KS[i][0] === st.k)); }); sync(); draw(); }, { parent: g, toggle: true, pressed: k[0] === st.k }); });
    var sR = api.slider({ id: ID + '-r', label: '곡률 반지름', min: 300, max: 3000, step: 50, value: st.R, format: function (v) { return v + ' km'; }, onInput: function (v) { st.R = v; draw(); } });
    var sA = api.slider({ id: ID + '-a', label: '마찰 계수 α/|f|', min: 0, max: 1, step: 0.05, value: st.a, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.a = v; draw(); } });
    function sync() { sR.input.disabled = st.k === 0; sA.input.disabled = st.k !== 0; }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, q = calc(st), S = q.S, X0 = 4, Y0 = 30, W = w - 8, H = h - 30 - (small ? 58 : 42), cx = w / 2, cy = Y0 + H / 2, KM = 2000 / (small ? W * 1.15 : W), i;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(s, x, y, a, b, c, sz, bg) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = a || 'left'; ctx.strokeStyle = bg || t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, c, lw, d) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function arrow(x, y, dx, dy, c, lw, d) { var L = Math.hypot(dx, dy); if (L < 2) return; var ux = dx / L, uy = -dy / L, hd = Math.min(12, L * 0.75), X = x + dx, Y = y - dy; ln(x, y, X - ux * hd * 0.8, Y - uy * hd * 0.8, c, lw, d); ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X - hd * ux - hd * 0.45 * uy, Y - hd * uy + hd * 0.45 * ux); ctx.lineTo(X - hd * ux + hd * 0.45 * uy, Y - hd * uy - hd * 0.45 * ux); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
      tx((st.lat === 0 ? '적도' : S > 0 ? '북반구 ' + st.lat + '°N' : '남반구 ' + -st.lat + '°S') + ' — 위에서 본 평면 (위가 북쪽)', 4, 14, 'left', true, null, 13, t.figPaper);
      ctx.fillStyle = t.figPanel; ctx.fillRect(X0, Y0, W, H); ctx.save(); ctx.beginPath(); ctx.rect(X0, Y0, W, H); ctx.clip();
      /* 등고선: 덩어리가 놓인 선을 0 으로, 낮은 쪽(극 쪽)으로 60 m 씩 */
      var sp = st.d / KM, rp = st.R / KM, side = st.k * S, yc = cy - side * rp; /* 저기압 중심은 극 쪽, 고기압 중심은 적도 쪽 */
      for (i = -14; i <= 14; i++) {
        if (st.k === 0) ln(X0, cy - S * i * sp, X0 + W, cy - S * i * sp, t.figMuted, i ? 1.2 : 1.8);
        else { var r = rp - st.k * i * sp; if (r <= 2) continue; ctx.beginPath(); ctx.arc(cx, yc, r, 0, 2 * Math.PI); ctx.strokeStyle = t.figMuted; ctx.lineWidth = i ? 1.2 : 1.8; ctx.stroke(); }
      }
      ctx.restore(); ctx.strokeStyle = t.figLine; ctx.lineWidth = 1; ctx.strokeRect(X0, Y0, W, H);
      var yl = S > 0 ? Y0 + 15 : Y0 + H - 15, yh = S > 0 ? Y0 + H - 15 : Y0 + 15;
      tx('낮은 쪽 (저기압)', X0 + 8, yl, 'left', true); tx('높은 쪽 (고기압)', X0 + 8, yh, 'left', true);
      if (st.k && yc > Y0 + 12 && yc < Y0 + H - 12) { tx(st.k > 0 ? '저 L' : '고 H', cx + st.k * 14, yc, st.k > 0 ? 'left' : 'right', true, null, 14); ln(cx - 4, yc, cx + 4, yc, t.figInk, 2); ln(cx, yc - 4, cx, yc + 4, t.figInk, 2); }
      tx('북 ↑', X0 + W - 8, Y0 + 15, 'right', false, t.figMuted, 11);
      /* 화살표: 기압 경도력과 지균풍의 길이를 고정하고 나머지는 비례 */
      var fs = H * 0.24 / q.P, ws = W * (small ? 0.19 : 0.17) / (q.Vg || 1);
      function force(v, c, name, al, off, dy) { if (Math.hypot(v[0], v[1]) * fs < 2) return; var dx = v[0] * fs, Dy = v[1] * fs; arrow(cx + (off || 0), cy, dx, Dy, c, 2.6, [7, 4]); tx(name, cx + (off || 0) + dx * 0.9 + (al === 'left' ? 10 : -10), cy - Dy * 0.72 + (dy || 0), al, false); }
      force(q.pgf, t.figRed, '기압 경도력', 'right');
      if (!q.near && !q.none) {
        force(q.cor, t.figViolet, '코리올리 힘', 'left'); force(q.fri, t.figAmber, '마찰력', 'right', 0, -S * 4);
        if (st.k) { var ce = q.cen[1] * fs; arrow(cx - 26, cy, 0, ce, t.figGreen, 2.6, [2, 3]); tx('구심 가속도', cx - 36, cy - ce * 0.5 + (ce > 0 ? -2 : 2), 'right'); }
        arrow(cx, cy, q.Vg * ws, 0, t.figInk, 2, [2, 4]); arrow(cx, cy, q.u * ws, q.v * ws, t.figBlue, 3.8);
        var tipV = q.u * ws, yv = cy - q.v * ws;
        if (st.k === 0 && st.a < 0.12) tx(st.a === 0 ? '바람 = 지균풍' : '바람과 지균풍(점선)', cx + q.Vg * ws * 0.6, cy - S * 18, 'left', true);
        else if (st.k === 0) { tx('바람', cx + tipV + 6, yv - S * 9, 'left', true); tx('지균풍 (점선)', cx + q.Vg * ws + 7, cy + S * 4, 'left'); }
        else { tx('바람', cx + tipV - 2, cy - S * 17, 'center', true); tx('지균풍 (점선)', cx + q.Vg * ws + (st.k < 0 ? -6 : 7), cy + S * (st.k < 0 ? 17 : 4), st.k < 0 ? 'center' : 'left'); }
      } else {
        var m = q.near ? ['위도 10° 안쪽 — 지균 균형을 쓰지 않음', 'f 가 0 에 가까워 식이 발산한다'] : ['균형 없음', '지균풍 ' + q.Vg.toFixed(1) + ' > 상한 |f|R/4 = ' + q.cap.toFixed(1) + ' m/s'];
        tx(m[0], cx, cy + S * 30, 'center', true, t.figRed, 15); tx(m[1], cx, cy + S * 52, 'center');
      }
      ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 7); ctx.fillStyle = t.figInk; ctx.fill();
      var yb = Y0 + H + 14; tx('실선: 바람   파선: 힘   촘촘한 점선: 지균풍' + (st.k ? '·구심 가속도' : ''), 4, yb, 'left', false, null, 11, t.figPaper);
      if (small) { tx('기압 경도력과 지균풍을 늘 같은 길이로 두고', 4, yb + 16, 'left', false, t.figMuted, 11, t.figPaper); tx('나머지를 그 비로 그렸다.', 4, yb + 31, 'left', false, t.figMuted, 11, t.figPaper); } else tx('기압 경도력과 지균풍을 늘 같은 길이로 두고 나머지를 그 비로 그렸다. 실제 크기는 아래의 수로 읽는다.', 4, yb + 16, 'left', false, t.figMuted, 11, t.figPaper);
      function e3(v) { return (Math.hypot(v[0], v[1]) * 1e3).toFixed(2); }
      if (q.near || q.none) { rG.set(q.near ? '쓰지 않음' : q.Vg.toFixed(1) + ' m/s'); [rV, rA, rR].forEach(function (r) { r.set(q.near ? '쓰지 않음' : '균형 없음'); }); rD.set('–'); rF.set('기압 경도력 ' + e3(q.pgf)); rL.set(S > 0 ? '북쪽' : '남쪽'); return; }
      rG.set(q.Vg.toFixed(1) + ' m/s'); rV.set(q.V.toFixed(1) + ' m/s (지균풍의 ' + (q.V / q.Vg).toFixed(3) + '배)');
      rD.set(Math.round((Math.atan2(-q.u, -q.v) * 180 / Math.PI + 360) % 360) + '°'); rA.set(q.gam < 0.05 ? '0° (나란함)' : q.gam.toFixed(1) + '° (저기압 쪽으로)'); rR.set(st.k ? q.Ro.toFixed(2) : '0 (곧고 고른 흐름 — 가속도 없음)');
      rF.set('기압 경도력 ' + e3(q.pgf) + ', 코리올리 힘 ' + e3(q.cor) + (st.k ? ', 구심 가속도 ' + e3(q.cen) : ', 마찰력 ' + e3(q.fri)));
      rL.set(q.lowSide > 0 ? '바람의 왼쪽' : '바람의 오른쪽');
    }
    sync(); api.onResize(draw); api.onTheme(draw); draw();
  }
});
