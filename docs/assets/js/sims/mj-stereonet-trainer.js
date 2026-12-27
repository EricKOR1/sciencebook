/* 구조지질학 3 디딤돌 2: 평사 투영 연습기 — 공 속의 면·선·수직선과 망 위의 대원·점·극점
   좌표: 세계 (동, 북, 위). 3D 장면은 x = 동, y = 위, z = −북(남쪽에서 바라봄).
   아래 반구: 등면적 r = √2 R sin(ζ/2), 등각 r = R tan(ζ/2). ζ 는 투영 중심(연직 아래 또는 위)에서 잰 각. */
Sims.register('mj-stereonet-trainer', {
  title: '평사 투영 연습기 — 공 속의 면과 선을 망 위로',
  caption: '경사 방향·경사·레이크를 바꾸며 위쪽 공(끌어서 돌려 볼 수 있다)과 아래쪽 망을 견주어 보자. 면은 대원, 면에 수직인 선은 극점(네모), 면 위의 조선은 동그란 점이 된다. 조선의 점은 언제나 대원 위에 놓이고, 대원이 불룩한 쪽의 맞은편에 극점이 있다. 반구를 아래에서 위로 바꾸면 그림이 통째로 반 바퀴 돌고, 망을 바꾸면 방위는 그대로인 채 중심에서의 거리만 달라진다. 구조지질학은 아래 반구·등면적 망을, 결정학은 위 반구·등각 망을 주로 쓴다. 레이크는 주향선의 끝 가운데 「경사 방향 − 90°」 쪽 끝에서 0~180°로 잰다.',
  init: function (api) {
    var D = Math.PI / 180, id = 'mj-stereonet-trainer-';
    var st = { d: 120, dip: 40, r: 50, area: true, low: true };
    function lin(T, p) { return [Math.sin(T * D) * Math.cos(p * D), Math.cos(T * D) * Math.cos(p * D), -Math.sin(p * D)]; }
    function comb(a, u, b, v) { return [0, 1, 2].map(function (i) { return a * u[i] + b * v[i]; }); }
    function neg(v) { return [-v[0], -v[1], -v[2]]; }
    function hemi(v) { return (st.low ? v[2] > 1e-9 : v[2] < -1e-9) ? neg(v) : v; }      // 고른 반구 쪽 끝
    function rr(v) { var z = Math.acos(Math.max(-1, Math.min(1, Math.abs(v[2])))); return st.area ? Math.SQRT2 * Math.sin(z / 2) : Math.tan(z / 2); }
    function proj(v) { v = hemi(v); var h = Math.hypot(v[0], v[1]), r = rr(v); return h < 1e-9 ? [0, 0] : [r * v[0] / h, r * v[1] / h]; }
    function calc() {
      var s = lin(st.d - 90, 0), q = lin(st.d, st.dip), L = comb(Math.cos(st.r * D), s, Math.sin(st.r * D), q), gc = [];
      for (var i = 0; i <= 90; i++) gc.push(comb(Math.cos(i * 2 * D), s, Math.sin(i * 2 * D), q));
      return { s: s, q: q, L: L, gc: gc, pole: lin(st.d + 180, 90 - st.dip) };
    }
    function az(v) { return (Math.atan2(v[0], v[1]) / D + 360) % 360; }
    function f1(v) { return (Math.round(v * 10) / 10).toFixed(1); }
    function a3(v) { v = Math.round(v * 10) / 10; if (v >= 360) v -= 360; var t = v.toFixed(1); while (t.length < 5) t = '0' + t; return t + '°'; }
    function planeName() {
      if (st.dip === 0) return '수평면 (주향 없음)';
      var s = ((st.d - 90) % 180 + 180) % 180, t = s <= 90 ? 'N' + s + '°E' : 'N' + (180 - s) + '°W', d = st.d % 360;
      if (st.dip === 90) return t + ', 90° (연직)';
      var q = s === 0 ? (d === 90 ? 'E' : 'W') : s === 90 ? (d === 0 ? 'N' : 'S') : d < 90 ? 'NE' : d < 180 ? 'SE' : d < 270 ? 'SW' : 'NW';
      return t + ', ' + st.dip + '°' + q;
    }
    var W = function (v, k) { k = k || 1; return [v[0] * k, v[2] * k + (st.low ? 0.75 : -0.5), -v[1] * k]; };   // 고른 반구가 화면에 다 들어오게 위아래로 옮긴다
    var S = api.scene3d({
      aspect: function (w) { return w < 560 ? 0.95 : 0.6; }, yaw: 0, pitch: 0.42, dist: 9, scale: 0.2, label: '공의 중심을 지나는 면과 조선, 수직선',
      draw: function (g, T) {
        var c = calc(), R = 2, sg = st.low ? 1 : -1, y0 = st.low ? 0.75 : -0.5, O = [0, y0, 0], gc = c.gc.map(function (v) { return W(sg > 0 ? v : neg(v), R); });
        g.circle(O, R, [0, 1, 0], T.figInk, { width: 1.6 });
        [0, 45, 90, 135].forEach(function (a) {
          var p = []; for (var i = 0; i <= 30; i++) { var z = i * 6 * D; p.push([R * Math.cos(z) * Math.sin(a * D), y0 - sg * R * Math.sin(z), -R * Math.cos(z) * Math.cos(a * D)]); }
          g.path(p, T.figLine, { width: 1, alpha: 0.6 });
        });
        [30, 60].forEach(function (p) { g.circle([0, y0 - sg * R * Math.sin(p * D), 0], R * Math.cos(p * D), [0, 1, 0], T.figLine, { width: 1, alpha: 0.6 }); });
        for (var i = 0; i < 90; i += 6) g.poly([O, gc[i], gc[i + 3], gc[i + 6]], T.figSoftAmber, { alpha: 0.75 });
        g.path(gc, T.figAmber, { width: 3.4 });
        g.line(W(c.s, R), W(neg(c.s), R), T.figAmber, { width: 1.6, dash: [5, 4] });
        var L = W(hemi(c.L), R), P = W(hemi(c.pole), R);
        g.line(O, L, T.figBlue, { width: 2.6 }); g.sphere(L, 0.1, T.figBlue);
        g.line(O, P, T.figRed, { width: 2.6 }); g.sphere(P, 0.1, T.figRed);
        [['북', 0], ['동', 90], ['남', 180], ['서', 270]].forEach(function (k) { g.text(W(lin(k[1], 0), R * 1.13), k[0], { size: 13, color: T.figMuted }); });
        g.text(W(hemi(c.L), R * 1.16), '조선', { size: 13, color: T.figBlue, bold: true });
        g.text(W(hemi(c.pole), R * 1.16), '수직선', { size: 13, color: T.figRed, bold: true });
        g.text(W(c.s, R * 1.3), '레이크 0°인 끝', { size: 12, color: T.figAmber });
      }
    });
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.36 : 0.54; }, label: '망 위의 대원, 극점, 조선' }), ctx = cv.ctx, T;
    var rP = api.readout('면 '), rL = api.readout('조선(선주향, 침강각) '), rO = api.readout('극점 '), rR = api.readout('중심에서의 거리 ');
    function text(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = T.figPaper; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); }
    function draw() {
      T = api.tokens(); S.redraw();
      var w = cv.w, h = cv.h, nar = w < 560, R = nar ? Math.min(w * 0.4, 170) : h / 2 - 34, cx = nar ? w / 2 : R + 22, cy = R + 30;
      ctx.clearRect(0, 0, w, h);
      function X(p) { return [cx + R * p[0], cy - R * p[1]]; }
      function curve(vs, col, lw) { ctx.beginPath(); vs.forEach(function (v, i) { var q = X(proj(v)); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); }
      var i, a, b, vs, eps = 1e-6, dn = st.low ? -1 : 1;
      for (a = 10; a < 180; a += 10) {   // 남북 축을 지나는 대원과 남북 축 둘레의 작은 원
        vs = []; for (b = 0; b <= 60; b++) { var t = Math.max(eps, Math.min(Math.PI - eps, b * 3 * D)); vs.push([Math.sin(t) * Math.cos(a * D), Math.cos(t), dn * Math.sin(t) * Math.sin(a * D)]); } curve(vs, T.figLine, a % 30 ? 0.5 : 0.9);
        vs = []; for (b = 0; b <= 60; b++) { t = Math.max(eps, Math.min(Math.PI - eps, b * 3 * D)); vs.push([Math.sin(a * D) * Math.cos(t), Math.cos(a * D), dn * Math.sin(a * D) * Math.sin(t)]); } curve(vs, T.figLine, a % 30 ? 0.5 : 0.9);
      }
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.stroke();
      text('N', cx, cy - R - 8, T.figInk, 'center', true, 15);
      var c = calc();
      curve(c.gc.map(function (v, k) { if (k === 0 || k === 90) return st.low ? [v[0], v[1], -eps] : [-v[0], -v[1], eps]; return v; }), T.figAmber, 3.4);
      var e = X([c.s[0], c.s[1]]); ctx.beginPath(); ctx.arc(e[0], e[1], 5, 0, 7); ctx.fillStyle = T.figPaper; ctx.fill(); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2.2; ctx.stroke();
      var pl = X(proj(c.L)), po = X(proj(c.pole));
      ctx.setLineDash([4, 3]); ctx.lineWidth = 1.4;
      [[pl, T.figBlue], [po, T.figRed]].forEach(function (k) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(k[0][0], k[0][1]); ctx.strokeStyle = k[1]; ctx.stroke(); }); ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(pl[0], pl[1], 6.5, 0, 7); ctx.fillStyle = T.figBlue; ctx.fill();
      ctx.fillStyle = T.figRed; ctx.fillRect(po[0] - 6, po[1] - 6, 12, 12);
      text('조선', pl[0], pl[1] - 11, T.figBlue, 'center', true); text('극점', po[0], po[1] - 11, T.figRed, 'center', true);
      var tx = nar ? 10 : cx + R + 28, ty = nar ? cy + R + 24 : 48, dy = nar ? 20 : 25, H = hemi(c.L), k = 0, up = st.low ? '아래' : '위';
      function row(s, col, bold) { text(s, tx, ty + dy * k++, col || T.figInk, 'left', bold); }
      row(up + ' 반구·' + (st.area ? '등면적 망' : '등각 망'), T.figInk, true);
      row('r = ' + (st.area ? '√2 R sin(ζ/2)' : 'R tan(ζ/2)'), T.figMuted); row('ζ 는 연직 ' + up + '에서 잰 각', T.figMuted);
      row('굵은 활: 대원 — ' + (st.dip === 0 ? '바탕 원과 겹친다' : st.dip === 90 ? '중심을 지나는 지름' : a3((st.d + (st.low ? 0 : 180)) % 360) + ' 쪽으로 불룩'), T.figAmber, true);
      row('속 빈 점: 레이크 0° 인 주향 끝 ' + a3((st.d + 270) % 360), T.figAmber);
      row('둥근 점: 조선, r = ' + rr(H).toFixed(3) + 'R', T.figBlue, true);
      row('네모 점: 극점, r = ' + rr(c.pole).toFixed(3) + 'R', T.figRed, true);
      if (!st.low) row('위 반구에는 위로 향한 쪽 끝이 찍힌다', T.figMuted);
      var Ld = c.L[2] > 1e-9 ? neg(c.L) : c.L, pg = Math.asin(Math.min(1, -Ld[2])) / D;
      rP.set(planeName() + ' · 경사 방향 ' + a3(st.d % 360));
      rL.set(pg > 89.95 ? '연직(90°)' : a3(az(Ld)) + ', ' + f1(Math.abs(pg)) + '°' + (pg < 0.05 ? ' (수평 — 양 끝이 모두 바탕 원 위)' : ''));
      rO.set(st.dip === 0 ? '연직(90°)' : a3((st.d + 180) % 360) + ', ' + f1(90 - st.dip) + '°');
      rR.set('조선 ' + rr(H).toFixed(3) + 'R, 극점 ' + rr(c.pole).toFixed(3) + 'R, 활 가운데 ' + rr(c.q).toFixed(3) + 'R');
    }
    var deg = function (v) { return v + '°'; };
    var s1 = api.slider({ id: id + 'd', label: '경사 방향', min: 0, max: 360, step: 1, value: st.d, format: deg, onInput: function (v) { st.d = v; draw(); } });
    var s2 = api.slider({ id: id + 'dip', label: '경사', min: 0, max: 90, step: 1, value: st.dip, format: deg, onInput: function (v) { st.dip = v; draw(); } });
    var s3 = api.slider({ id: id + 'r', label: '조선의 레이크', min: 0, max: 180, step: 1, value: st.r, format: deg, onInput: function (v) { st.r = v; draw(); } });
    function pair(la, lb, key) {
      var g = api.group(), A = api.button(la, function () { set(true); }, { toggle: true, pressed: true, parent: g }), B = api.button(lb, function () { set(false); }, { toggle: true, parent: g });
      function set(v) { st[key] = v; A.setAttribute('aria-pressed', v); B.setAttribute('aria-pressed', !v); draw(); } return set;
    }
    var p1 = pair('아래 반구', '위 반구', 'low'), p2 = pair('등면적 망', '등각 망', 'area');
    api.button('처음 값', function () { p1(true); p2(true); s1.set(120); s2.set(40); s3.set(50); });
    api.onResize(draw); draw();
  }
});
