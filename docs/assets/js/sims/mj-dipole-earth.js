/* 지구물리학 2 ②·③: 지심 쌍극자에서 위도·쌍극자 기울기·극성이 정하는 자기장의 세 성분과 편각·복각 */
Sims.register('mj-dipole-earth', {
  title: '쌍극자 지구 — 어디에 서면 바늘이 얼마나 숙이고 얼마나 돌아가나',
  caption: '관측점의 위도를 옮기며 복각이 위도보다 앞서 변하는 것을 본다. 남반구로 내려가면 복각의 부호가 바뀌지만 바늘은 여전히 북쪽을 가리킨다. 쌍극자를 기울이고 지자기극의 경도를 돌리면 편각이 생기며, 극이 동쪽에 있으면 편각은 양이다. 극성을 뒤집으면 세 성분의 부호가 모두 바뀐다. ' +
    '식은 H = 30 000 cos λ, Z = 60 000 sin λ (nT), tan I = 2 tan λ 이고 λ 는 쌍극자 축에 대한 위도이다. 쌍극자 하나만 있다고 보았으므로 실제 지구의 비쌍극자 성분(지표에서 10~20 %)은 빠져 있다. 단면은 관측점과 자전축을 지나는 면이고, 지자기극은 이 면에 투영해 그렸다.',
  init: function (api) {
    var ID = 'mj-dipole-earth', R = Math.PI / 180, B0 = 30000;
    var st = { phi: 37.5, tilt: 0, dl: 90, on: false, pol: 1 };
    function calc(s) {
      var t = (s.on ? s.tilt : 0) * R, p = s.phi * R, pp = Math.PI / 2 - t, d = s.dl * R;
      var sL = Math.max(-1, Math.min(1, Math.sin(p) * Math.sin(pp) + Math.cos(p) * Math.cos(pp) * Math.cos(d))), L = Math.asin(sL);
      var az = Math.atan2(Math.sin(d) * Math.cos(pp), Math.cos(p) * Math.sin(pp) - Math.sin(p) * Math.cos(pp) * Math.cos(d));
      var H = B0 * Math.cos(L), Z = 2 * B0 * sL * s.pol, X = H * Math.cos(az) * s.pol, Y = H * Math.sin(az) * s.pol;
      return { L: L / R, H: H, X: X, Y: Y, Z: Z, F: Math.sqrt(H * H + Z * Z), I: Math.atan2(Z, H) / R, D: H < 1 ? null : Math.atan2(Y, X) / R, ax: Math.atan2(Math.sin(t) * Math.cos(d), Math.cos(t)) };
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.05 : 0.86; }, label: '왼쪽은 지구 단면과 장선·관측점의 장 벡터, 오른쪽은 북·동·아래 성분의 막대, 아래는 위도에 따른 복각 곡선이다.' }), ctx = cv.ctx;
    var rI = api.readout('복각 I '), rD = api.readout('편각 D '), rF = api.readout('전 자기력 F '), rH = api.readout('수평 H '), rZ = api.readout('연직 Z (아래로 양) '), rL = api.readout('축에 대한 위도 λ ');
    api.slider({ id: ID + '-lat', label: '관측점의 지리 위도', min: -90, max: 90, step: 0.5, value: st.phi, format: function (v) { return v === 0 ? '적도' : Math.abs(v).toFixed(1) + '°' + (v > 0 ? ' N' : ' S'); }, onInput: function (v) { st.phi = v; draw(); } });
    var bT = api.button('쌍극자 기울이기', function () { setTilt(!st.on); }, { toggle: true, pressed: false });
    var sT = api.slider({ id: ID + '-tilt', label: '쌍극자의 기울기', min: 0, max: 20, step: 0.5, value: 10, format: function (v) { return v.toFixed(1) + '°'; }, onInput: function (v) { st.tilt = v; draw(); } });
    var sL = api.slider({ id: ID + '-dlon', label: '북쪽 지자기극의 경도 (관측점 기준)', min: -180, max: 180, step: 5, value: 90, format: function (v) { return v === 0 ? '같은 경도' : Math.abs(v) === 180 ? '맞은편' : Math.abs(v) + '° ' + (v > 0 ? '동쪽' : '서쪽'); }, onInput: function (v) { st.dl = v; draw(); } });
    st.tilt = 10;
    var g = api.group(), bN = api.button('정자극기', function () { setPol(1); }, { toggle: true, pressed: true, parent: g }), bR = api.button('역자극기', function () { setPol(-1); }, { toggle: true, pressed: false, parent: g });
    function setPol(p) { st.pol = p; bN.setAttribute('aria-pressed', p > 0 ? 'true' : 'false'); bR.setAttribute('aria-pressed', p < 0 ? 'true' : 'false'); draw(); }
    function setTilt(o) { st.on = o; bT.setAttribute('aria-pressed', o ? 'true' : 'false'); sT.input.disabled = !o; sL.input.disabled = !o; draw(); }
    function sg(v, n) { var s = Math.abs(v).toFixed(n); return +s === 0 ? s : (v > 0 ? '+' : '−') + s; }
    function nt(v, signed) { var a = Math.round(Math.abs(v) / 100) * 100, s = String(a).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return (signed && a ? (v > 0 ? '+' : '−') : '') + s + ' nT'; }
    function draw() {
      var o = calc(st), t = api.tokens(), w = cv.w, h = cv.h, sm = w < 560;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function lab(s, x, y, al, col, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(s, x, y); }
      function ln(a, b, c, d, col, lw, ds) { ctx.setLineDash(ds || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); ctx.setLineDash([]); }
      function head(x, y, a, col, s) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - s * Math.cos(a - 0.42), y - s * Math.sin(a - 0.42)); ctx.lineTo(x - s * Math.cos(a + 0.42), y - s * Math.sin(a + 0.42)); ctx.fill(); }
      function arr(a, b, c, d, col, lw, s) { var q = Math.atan2(d - b, c - a), l = Math.hypot(c - a, d - b); if (l < 1) return; s = Math.min(s, l); ln(a, b, c - s * 0.7 * Math.cos(q), d - s * 0.7 * Math.sin(q), col, lw); head(c, d, q, col, s); }
      /* 단면 */
      var P = sm ? { x: 0, y: 0, w: w, h: w * 0.86 } : { x: 0, y: 0, w: w * 0.6, h: h * 0.62 }, cx = P.x + P.w * 0.47, cy = P.y + P.h * 0.52, Rr = Math.min(P.w, P.h) * 0.27;
      ctx.save(); ctx.beginPath(); ctx.rect(P.x, P.y, P.w, P.h); ctx.clip();
      /* 축 방향(투영): 위에서 관측점(오른쪽) 쪽으로 o.ax 만큼 */
      var ca = Math.cos(o.ax), sa = Math.sin(o.ax);
      [1.3, 1.7, 2.3, 4.5, 14].forEach(function (Lq) {
        var l0 = Math.acos(Math.sqrt(1 / Lq));
        [1, -1].forEach(function (s) {
          function q(l) { var r = Rr * Lq * Math.cos(l) * Math.cos(l), u = s * r * Math.cos(l), v = r * Math.sin(l); return [cx + u * ca + v * sa, cy - (v * ca - u * sa)]; }
          ctx.beginPath(); for (var i = 0; i <= 90; i++) { var p = q(-l0 + 2 * l0 * i / 90); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
          ctx.strokeStyle = t.figBlue; ctx.lineWidth = 1.3; ctx.stroke();
          var hs = Lq < 3 ? [0] : [Math.acos(Math.sqrt(1.45 / Lq)), -Math.acos(Math.sqrt(1.45 / Lq))];
          hs.forEach(function (l) { var a = q(l - 0.01 * st.pol), b = q(l + 0.01 * st.pol); head(b[0], b[1], Math.atan2(b[1] - a[1], b[0] - a[0]), t.figBlue, 9); });
        });
      });
      ctx.restore();
      ctx.beginPath(); ctx.arc(cx, cy, Rr, 0, 6.2832); ctx.fillStyle = t.figSoftGreen; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.5; ctx.stroke();
      ln(cx, cy - Rr * 1.42, cx, cy + Rr * 1.42, t.figMuted, 1.2, [6, 5]); lab('북', cx, cy - Rr * 1.52, 'center', t.figInk, true); lab('남', cx, cy + Rr * 1.52, 'center', t.figInk, true);
      if (st.on && st.tilt > 0) { ln(cx - sa * Rr * 1.25, cy + ca * Rr * 1.25, cx + sa * Rr * 1.25, cy - ca * Rr * 1.25, t.figViolet, 1.6); ctx.beginPath(); ctx.arc(cx + sa * Rr, cy - ca * Rr, 4.5, 0, 6.29); ctx.fillStyle = t.figViolet; ctx.fill(); }
      var m = Rr * 0.36 * st.pol; arr(cx + sa * m, cy - ca * m, cx - sa * m, cy + ca * m, t.figRed, 4.5, 14); lab('m', cx - 14, cy + 4, 'right', t.figRed, true, 15);
      var p = st.phi * R, ox = cx + Rr * Math.cos(p), oy = cy - Rr * Math.sin(p), nx = -Math.sin(p), ny = -Math.cos(p), dx = -Math.cos(p), dy = Math.sin(p);   /* 북(접선)·아래(중심) */
      ln(ox - nx * 46, oy - ny * 46, ox + nx * 46, oy + ny * 46, t.figInk, 1.4, [4, 3]);
      var k = Rr * 0.72 / 60000; arr(ox, oy, ox + (o.X * nx + o.Z * dx) * k, oy + (o.X * ny + o.Z * dy) * k, t.figRed, 3.6, 12);
      ctx.beginPath(); ctx.arc(ox, oy, 4.5, 0, 6.29); ctx.fillStyle = t.figInk; ctx.fill();
      if (o.Z < -3000) lab('관측점', ox - 12, oy + (st.phi < 0 ? -9 : 9), 'right', t.figInk, true); else lab('관측점', Math.min(ox + 12 * Math.cos(p) + 6, P.x + P.w - 46), oy - 12 * Math.sin(p) + (Math.abs(st.phi) < 8 ? 16 : 0), 'left', t.figInk, true);
      lab(o.Z > 1 ? '장이 땅속으로 들어간다' : o.Z < -1 ? '장이 땅 위로 솟아 나온다' : '장이 수평이다', 6, 12, 'left', t.figRed, true, 13);
      lab(st.pol > 0 ? '정자극기: m 은 남쪽' : '역자극기: m 은 북쪽', 6, 30, 'left');
      lab(st.on && st.tilt > 0 ? '실선 축: 쌍극자 축(이 면에 투영)' : '점선: 지표 수평면 · 자전축', 6, 48, 'left', t.figMuted);
      /* 성분 막대 */
      var Q = sm ? { x: 10, y: P.h + 18, w: w - 20, h: h * 0.2 } : { x: P.w + 16, y: 14, w: w - P.w - 26, h: h * 0.56 };
      lab('세 성분 (nT)', Q.x, Q.y, 'left', t.figInk, true, 13);
      var bx = Q.x + 44, bw = Q.w - 48, zx = bx + bw / 2, bs = bw / 2 / 64000, rh = (Q.h - 40) / 3;
      [-60000, -30000, 0, 30000, 60000].forEach(function (v) { ln(zx + v * bs, Q.y + 20, zx + v * bs, Q.y + 20 + rh * 3, v ? t.figLine : t.figInk, v ? 0.8 : 1.4); if (v % 60000 === 0) lab(v ? (v > 0 ? '+60 000' : '−60 000') : '0', zx + v * bs, Q.y + 30 + rh * 3, v < 0 ? 'left' : v > 0 ? 'right' : 'center', t.figMuted, false, 11); });
      [['북', o.X, t.figBlue], ['동', o.Y, t.figGreen], ['아래', o.Z, t.figRed]].forEach(function (r, i) {
        var y = Q.y + 20 + rh * (i + 0.5), bh = Math.min(22, rh * 0.5); lab(r[0], Q.x, y, 'left', r[2], true, 13);
        ctx.fillStyle = r[2]; ctx.fillRect(Math.min(zx, zx + r[1] * bs), y - bh / 2, Math.abs(r[1] * bs), bh);
        var s = nt(r[1], true).replace(' nT', ''); lab(s, r[1] < 0 ? zx + 6 : zx - 6, y, r[1] < 0 ? 'left' : 'right', t.figInk, true);
      });
      /* I–λ 곡선 */
      var G = sm ? { x: 46, y: P.h + h * 0.2 + 62, w: w - 62, h: h - (P.h + h * 0.2 + 62) - 46 } : { x: 56, y: h * 0.62 + 32, w: w - 80, h: h * 0.38 - 32 - 44 };
      function X(v) { return G.x + (v + 90) / 180 * G.w; } function Y(v) { return G.y + (90 - v) / 180 * G.h; }
      lab('복각 I (°, 아래로 양을 위쪽에)', 6, G.y - 16, 'left', t.figInk, true);
      [-90, -45, 0, 45, 90].forEach(function (v) { ln(G.x, Y(v), G.x + G.w, Y(v), v ? t.figLine : t.figMuted, v ? 0.8 : 1.2); lab(v ? sg(v, 0) : '0', G.x - 6, Y(v), 'right'); });
      [-90, -60, -30, 0, 30, 60, 90].forEach(function (v) { ln(X(v), G.y, X(v), G.y + G.h, v ? t.figLine : t.figMuted, 0.8); lab(v ? sg(v, 0) : '0', X(v), G.y + G.h + 12, 'center'); });
      lab('쌍극자 축에 대한 위도 λ (°, 북이 양)', G.x + G.w / 2, G.y + G.h + 31, 'center');
      ctx.setLineDash([3, 4]); ctx.strokeStyle = t.figMuted; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(X(-90), Y(-90 * st.pol)); ctx.lineTo(X(90), Y(90 * st.pol)); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = t.figBlue; ctx.lineWidth = 2.6; ctx.beginPath(); for (var i = -90; i <= 90; i++) { var iv = Math.atan2(2 * Math.sin(i * R), Math.cos(i * R)) / R * st.pol; if (i > -90) ctx.lineTo(X(i), Y(iv)); else ctx.moveTo(X(i), Y(iv)); } ctx.stroke();
      ln(X(o.L), Y(0), X(o.L), Y(o.I), t.figRed, 1.4, [4, 3]); ctx.beginPath(); ctx.arc(X(o.L), Y(o.I), 6, 0, 6.29); ctx.fillStyle = t.figRed; ctx.fill(); ctx.strokeStyle = t.figPaper; ctx.lineWidth = 2; ctx.stroke();
      lab(sm ? '점선: I = λ 라면' : '점선: 복각이 위도와 같다면', st.pol > 0 ? G.x + G.w - 6 : G.x + 6, G.y + G.h - 10, st.pol > 0 ? 'right' : 'left', t.figMuted);
      rI.set(sg(o.I, 1) + '°'); rD.set(o.D === null ? '정해지지 않음(수평 성분 0)' : (Math.abs(o.D) > 179.95 ? '180.0' : sg(o.D, 1)) + '°' + (Math.abs(o.D) < 0.05 ? '' : Math.abs(o.D) > 179.95 ? ' (남쪽)' : o.D > 0 ? ' (동쪽)' : ' (서쪽)')); rF.set(nt(o.F)); rH.set(nt(o.H)); rZ.set(nt(o.Z, true)); rL.set(sg(o.L, 1) + '°');
    }
    api.onResize(draw); api.onTheme(draw); setTilt(false);
  }
});
