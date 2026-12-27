/* 구조지질학 7 ⑥~⑨: 평사 투영 작업대(아래 반구 고정)
   좌표 (동, 북, 위). 면은 위쪽 법선, 선은 아래쪽 단위 벡터로 간직한다. 모든 답은 벡터로 셈하고 망은 그리는 데에만 쓴다. */
Sims.register('mj-stereonet-workbench', {
  title: '평사 투영 작업대 — 교선, 끼인각, 고유값, 회전',
  caption: '처음 자료는 예제 12 의 층리 여덟 개이다. 아래 자료 단추를 눌러 고르거나 빼 보자. 면 둘을 고르면 교선과 끼인각을, 셋 이상을 고르면 방위 텐서의 고유값과 π 원·습곡축을 셈한다. 망을 등각으로 바꾸면 점의 자리는 옮겨 가지만 숫자는 하나도 바뀌지 않는다. 회전축은 아래로 향한 쪽을 엄지로 잡은 오른손 방향이 양이다. 예제 10 을 불러 회전각을 0°에서 30°까지 밀면 위층의 극점이 망의 중심으로 간다. 고유값이 띠 모양인지(S₁ ≈ S₂ ≫ S₃) 먼저 보고 나서 e₃ 를 습곡축으로 읽어야 한다.',
  init: function (api) {
    var D = Math.PI / 180, id = 'mj-stereonet-workbench-', data = [], st = { area: true, gc: true, aT: 200, ap: 0, w: 0, nT: 120, np: 40 };
    function lin(T, p) { return [Math.sin(T * D) * Math.cos(p * D), Math.cos(T * D) * Math.cos(p * D), -Math.sin(p * D)]; }
    function nrm(d, q) { return [Math.sin(q * D) * Math.sin(d * D), Math.sin(q * D) * Math.cos(d * D), Math.cos(q * D)]; }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
    function unit(a) { return mul(a, 1 / Math.hypot(a[0], a[1], a[2])); }
    function down(v) { return v[2] > 1e-9 ? mul(v, -1) : v; }
    function upw(v) { return v[2] < 0 ? mul(v, -1) : v; }
    function rot(v, k, w) { var c = Math.cos(w * D), s = Math.sin(w * D), x = cross(k, v), q = dot(k, v) * (1 - c); return [0, 1, 2].map(function (i) { return v[i] * c + x[i] * s + k[i] * q; }); }
    function now(o) { return st.w ? rot(o.v, lin(st.aT, st.ap), st.w) : o.v; }
    function f1(v) { v = Math.round(v * 10) / 10; return v === Math.round(v) ? String(Math.abs(v)) : v.toFixed(1); }
    function a3(v) { v = Math.round(v * 10) / 10; if (v >= 360) v -= 360; if (v < 0) v += 360; var t = v === Math.round(v) ? String(v) : v.toFixed(1), n = t.split('.')[0].length; while (n++ < 3) t = '0' + t; return t; }
    function az(v) { return (Math.atan2(v[0], v[1]) / D + 360) % 360; }
    function lname(v) { v = down(unit(v)); var p = Math.asin(Math.min(1, -v[2])) / D; return p > 89.95 ? '연직(90°)' : a3(az(v)) + '°, ' + f1(Math.max(0, p)) + '°'; }
    function pname(n) {
      n = upw(unit(n)); var q = Math.acos(Math.min(1, n[2])) / D; if (q < 0.05) return '수평면';
      var d = Math.round(az(n) * 10) / 10 % 360, s = Math.round(((d + 90) % 180) * 10) / 10, t = s === 0 || s === 180 ? 'N–S' : s === 90 ? 'E–W' : s < 90 ? 'N' + f1(s) + '°E' : 'N' + f1(180 - s) + '°W';
      if (q > 89.95) return t + ', 90°';
      return t + ', ' + f1(q) + '°' + (t === 'N–S' ? (d === 90 ? 'E' : 'W') : t === 'E–W' ? (d === 0 ? 'N' : 'S') : d < 90 ? 'NE' : d < 180 ? 'SE' : d < 270 ? 'SW' : 'NW');
    }
    function name(o) { var v = now(o); return o.p ? pname(v) + (v[2] < -1e-9 ? ' (뒤집힘)' : '') : lname(v); }
    function eig(V) {   // 야코비 회전으로 대칭 3×3 의 고유값·고유벡터
      var A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], E = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], i, j, k, n;
      V.forEach(function (v) { for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) A[i][j] += v[i] * v[j] / V.length; });
      for (n = 0; n < 40; n++) [[0, 1], [0, 2], [1, 2]].forEach(function (z) {
        var p = z[0], q = z[1]; if (Math.abs(A[p][q]) < 1e-15) return;
        var t = 0.5 * Math.atan2(2 * A[p][q], A[q][q] - A[p][p]), c = Math.cos(t), s = Math.sin(t), a, b;
        for (k = 0; k < 3; k++) { a = A[k][p]; b = A[k][q]; A[k][p] = c * a - s * b; A[k][q] = s * a + c * b; }
        for (k = 0; k < 3; k++) { a = A[p][k]; b = A[q][k]; A[p][k] = c * a - s * b; A[q][k] = s * a + c * b; }
        for (k = 0; k < 3; k++) { a = E[k][p]; b = E[k][q]; E[k][p] = c * a - s * b; E[k][q] = s * a + c * b; }
      });
      return [0, 1, 2].map(function (h) { return { S: Math.max(0, A[h][h]), e: [E[0][h], E[1][h], E[2][h]] }; }).sort(function (a, b) { return b.S - a.S; });
    }
    function proj(v) { v = down(v); var z = Math.acos(Math.max(-1, Math.min(1, -v[2]))), h = Math.hypot(v[0], v[1]), r = st.area ? Math.SQRT2 * Math.sin(z / 2) : Math.tan(z / 2); return h < 1e-9 ? [0, 0] : [r * v[0] / h, r * v[1] / h]; }
    function circ(n) {   // 면(위쪽 법선 n)의 아래 반구 대원
      n = upw(unit(n)); var h = Math.hypot(n[0], n[1]), s = h < 1e-9 ? [1, 0, 0] : [n[1] / h, -n[0] / h, 0], q = cross(n, s); if (q[2] > 0) q = mul(q, -1);
      var o = [], i; for (i = 0; i <= 90; i++) { var a = Math.max(1e-6, Math.min(Math.PI - 1e-6, i * 2 * D)); o.push([0, 1, 2].map(function (k) { return Math.cos(a) * s[k] + Math.sin(a) * (h < 1e-9 ? [0, 1, 0][k] : q[k]); })); }
      return o;
    }
    function add(p, a, b, sel) { data.push({ p: p, v: p ? nrm(a, b) : lin(a, b), sel: sel }); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.62 : 0.62; }, label: '평사 투영 망' }), ctx = cv.ctx, T, pts = [];
    var r1 = api.readout('고른 자료 '), r2 = api.readout('결과 '), r3 = api.readout('회전 ');
    function text(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = T.figPaper; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); }
    function star(x, y, r, col) { ctx.beginPath(); for (var i = 0; i < 10; i++) { var q = i % 2 ? r * 0.42 : r; ctx.lineTo(x + q * Math.sin(i * 36 * D), y - q * Math.cos(i * 36 * D)); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.2; ctx.stroke(); }
    function solve() {
      var s = data.filter(function (o) { return o.sel; }), P = s.filter(function (o) { return o.p; }), L = s.filter(function (o) { return !o.p; }), R = { n: s.length, P: P.length, L: L.length, rows: [], stars: [], arcs: [] }, x, c, m, e;
      if (s.length === 2) {
        var a = now(s[0]), b = now(s[1]); x = cross(a, b); m = Math.hypot(x[0], x[1], x[2]); c = Math.min(1, Math.abs(dot(a, b)));
        if (P.length === 2) {
          if (m < 1e-6) R.rows.push('두 면이 나란하다 — 교선 없음');
          else { R.stars.push([x, '교선']); R.rows.push('교선 ' + lname(x), '끼인각 ' + (Math.acos(c) / D).toFixed(1) + '°'); R.arcs.push([x, '두 극점을 지나는 대원']); }
        } else if (L.length === 2) { if (m > 1e-6) { R.rows.push('두 선을 품은 면 ' + pname(x), '두 선 사이의 각 ' + (Math.acos(c) / D).toFixed(1) + '°'); R.arcs.push([x, '두 선을 품은 면']); } else R.rows.push('두 선이 나란하다'); }
        else R.rows.push('면과 선 사이의 각 ' + (Math.asin(c) / D).toFixed(1) + '°' + (c < 0.0009 ? ' (선이 면 위에 있다)' : ''));
      } else if (s.length > 2 && (!P.length || !L.length)) {
        e = eig(s.map(now)); R.e = e; R.rows.push('S₁ ' + e[0].S.toFixed(3) + '  S₂ ' + e[1].S.toFixed(3) + '  S₃ ' + e[2].S.toFixed(4), 'e₁ ' + lname(e[0].e), 'e₃ ' + lname(e[2].e) + (P.length ? ' = π 원의 극' : ''), (P.length ? 'π 원 ' : '선들에 가장 가까운 면 ') + pname(e[2].e));
        R.stars.push([e[2].e, 'e₃']); R.arcs.push([e[2].e, 'π 원']);
      } else if (s.length > 2) R.rows.push('면끼리, 또는 선끼리만 골라 주세요');
      else R.rows.push('둘 이상 고르면 셈합니다');
      return R;
    }
    function draw() {
      T = api.tokens(); var w = cv.w, h = cv.h, nar = w < 560, R = nar ? Math.min(w * 0.43, 180) : h / 2 - 30, cx = nar ? w / 2 : R + 26, cy = R + 28, i, a, b, vs, eps = 1e-6;
      ctx.clearRect(0, 0, w, h);
      function X(p) { return [cx + R * p[0], cy - R * p[1]]; }
      function curve(V, col, lw, dash, al) { ctx.beginPath(); V.forEach(function (v, k) { var q = X(proj(v)); if (k) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.globalAlpha = al || 1; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
      for (a = 10; a < 180; a += 10) {
        vs = []; for (b = 0; b <= 60; b++) { var t = Math.max(eps, Math.min(Math.PI - eps, b * 3 * D)); vs.push([Math.sin(t) * Math.cos(a * D), Math.cos(t), -Math.sin(t) * Math.sin(a * D)]); } curve(vs, T.figLine, a % 30 ? 0.4 : 0.8);
        vs = []; for (b = 0; b <= 60; b++) { t = Math.max(eps, Math.min(Math.PI - eps, b * 3 * D)); vs.push([Math.sin(a * D) * Math.cos(t), Math.cos(a * D), -Math.sin(a * D) * Math.sin(t)]); } curve(vs, T.figLine, a % 30 ? 0.4 : 0.8);
      }
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.stroke(); text('북', cx, cy - R - 8, T.figInk, 'center', true, 14);
      var q = solve();
      data.forEach(function (o) { if (o.p && st.gc) curve(circ(now(o)), T.figBlue, o.sel ? 1.6 : 1, o.sel ? null : [3, 4], 0.75); });
      if (st.w) data.forEach(function (o) {   // 회전 경로: 끊긴 자리(바탕 원을 넘는 곳)에서 나눈다
        var k = lin(st.aT, st.ap), run = [], n = 24, last = null; for (i = 0; i <= n; i++) { var v = down(rot(o.v, k, st.w * i / n)), p = proj(v); if (last && Math.hypot(p[0] - last[0], p[1] - last[1]) > 0.7) { curve(run, T.figMuted, 1.6, [2, 3]); run = []; } run.push(v); last = p; } if (run.length > 1) curve(run, T.figMuted, 1.6, [2, 3]);
      });
      q.arcs.forEach(function (g) { curve(circ(g[0]), T.figViolet, 2.4, [7, 5]); });
      if (st.w) { var k = lin(st.aT, st.ap), kp = X(proj(k)); ctx.beginPath(); ctx.arc(kp[0], kp[1], 6, 0, 7); ctx.moveTo(kp[0] - 9, kp[1]); ctx.lineTo(kp[0] + 9, kp[1]); ctx.moveTo(kp[0], kp[1] - 9); ctx.lineTo(kp[0], kp[1] + 9); ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2; ctx.stroke(); text('회전축', kp[0], kp[1] - 13, T.figGreen, 'center', true, 12.5); }
      pts = data.map(function (o) { return X(proj(now(o))); });
      data.forEach(function (o, j) {
        var p = pts[j]; ctx.beginPath(); if (o.p) ctx.rect(p[0] - 5, p[1] - 5, 10, 10); else ctx.arc(p[0], p[1], 5.5, 0, 7);
        ctx.fillStyle = o.sel ? (o.p ? T.figRed : T.figAmber) : T.figPaper; ctx.fill(); ctx.strokeStyle = o.sel ? T.figPaper : (o.p ? T.figRed : T.figAmber); ctx.lineWidth = o.sel ? 1.2 : 2; ctx.stroke();
        text(String(j + 1), p[0] + 8, p[1] - 7, o.p ? T.figRed : T.figAmber, 'left', true, 13);
      });
      q.stars.forEach(function (g) { var p = X(proj(g[0])); star(p[0], p[1], 10, T.figViolet); text(g[1], p[0] + 11, p[1] + 16, T.figViolet, 'left', true, 13.5); });
      var tx = nar ? 10 : cx + R + 30, ty = nar ? cy + R + 26 : 44, dy = nar ? 21 : 26, n = 0;
      function row(s, col, bd) { text(s, tx, ty + dy * n++, col || T.figInk, 'left', bd, nar ? 12.5 : 14); }
      row('아래 반구·' + (st.area ? '등면적 망  r = √2 R sin(ζ/2)' : '등각 망  r = R tan(ζ/2)'), T.figInk, true);
      row('네모: 면의 극점' + (st.gc ? ', 가는 활: 그 면의 대원' : ''), T.figRed); row('동그라미: 선   별표: 셈한 방향', T.figMuted);
      row('속 찬 것이 고른 자료 — 면 ' + q.P + '개, 선 ' + q.L + '개', T.figMuted);
      q.rows.forEach(function (s) { row(s, T.figViolet, true); });
      if (q.arcs.length) row('긴 점선: ' + q.arcs[0][1], T.figViolet);
      if (st.w) row('잔 점선: 회전하며 지나온 길', T.figMuted);
      r1.set('면 ' + q.P + '개, 선 ' + q.L + '개'); r2.set(q.rows.join(' · '));
      r3.set(st.w ? '축 ' + a3(st.aT) + '°, ' + st.ap + '° 둘레로 오른손 방향 ' + (st.w < 0 ? '−' : '') + Math.abs(st.w) + '°' : '없음(0°)');
      [].forEach.call(box.children, function (bt, j) { bt.textContent = (j + 1) + ' ' + (data[j].p ? '면 ' : '선 ') + name(data[j]); bt.setAttribute('aria-pressed', data[j].sel ? 'true' : 'false'); });
    }
    var box = api.group();
    function build() { box.innerHTML = ''; data.forEach(function (o) { api.button('', function () { o.sel = !o.sel; draw(); }, { toggle: true, pressed: o.sel, parent: box }); }); draw(); }
    cv.canvas.addEventListener('click', function (e) { var b = cv.canvas.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, j = -1, m = 16; pts.forEach(function (p, i) { var d = Math.hypot(p[0] - x, p[1] - y); if (d < m) { m = d; j = i; } }); if (j >= 0) { data[j].sel = !data[j].sel; draw(); } });
    var g1 = api.group();
    function load(rows, T0, p0) { data = []; box.innerHTML = ''; rows.forEach(function (r) { add(r[2] !== 'l', r[0], r[1], true); }); sT.set(T0); sp.set(p0); sw.set(0); build(); }
    api.button('예제 12 층리 여덟', function () { load(E12, 200, 0); }, { parent: g1 });
    api.button('예제 8 층리와 단층', function () { load([[120, 40], [200, 65]], 200, 0); }, { parent: g1 });
    api.button('예제 9 두 겉보기 경사', function () { load([[180, 30, 'l'], [270, 22, 'l']], 200, 0); }, { parent: g1 });
    api.button('예제 10 부정합 위·아래', function () { load([[110, 30], [60, 55]], 200, 0); }, { parent: g1 });
    var E12 = [[125, 61], [134, 46], [146, 34], [177, 22], [244, 26], [269, 39], [278, 53], [287, 63]];
    var g2 = api.group();
    function pair(la, lb, key) { var A = api.button(la, function () { set(true); }, { toggle: true, pressed: true, parent: g2 }), B = api.button(lb, function () { set(false); }, { toggle: true, parent: g2 }); function set(v) { st[key] = v; A.setAttribute('aria-pressed', v); B.setAttribute('aria-pressed', !v); draw(); } }
    pair('등면적 망', '등각 망', 'area');
    api.button('대원 보이기', function (b) { st.gc = !st.gc; b.setAttribute('aria-pressed', st.gc); draw(); }, { toggle: true, pressed: true, parent: g2 });
    var deg = function (v) { return v + '°'; };
    var sw = api.slider({ id: id + 'w', label: '회전각(모든 자료)', min: -180, max: 180, step: 1, value: 0, format: function (v) { return (v < 0 ? '−' : '') + Math.abs(v) + '°'; }, onInput: function (v) { st.w = v; draw(); } });
    var sT = api.slider({ id: id + 'aT', label: '회전축의 선주향', min: 0, max: 359, step: 1, value: 200, format: deg, onInput: function (v) { st.aT = v; draw(); } });
    var sp = api.slider({ id: id + 'ap', label: '회전축의 침강각', min: 0, max: 90, step: 1, value: 0, format: deg, onInput: function (v) { st.ap = v; draw(); } });
    api.slider({ id: id + 'nT', label: '더할 자료의 방위각(면은 경사 방향, 선은 선주향)', min: 0, max: 359, step: 1, value: st.nT, format: deg, onInput: function (v) { st.nT = v; } });
    api.slider({ id: id + 'np', label: '더할 자료의 경사 또는 침강각', min: 0, max: 90, step: 1, value: st.np, format: deg, onInput: function (v) { st.np = v; } });
    var g3 = api.group();
    api.button('면으로 더하기', function () { if (data.length < 24) { add(true, st.nT, st.np, true); if (st.w) data[data.length - 1].v = rot(data[data.length - 1].v, lin(st.aT, st.ap), -st.w); build(); } }, { parent: g3 });
    api.button('선으로 더하기', function () { if (data.length < 24) { add(false, st.nT, st.np, true); if (st.w) data[data.length - 1].v = rot(data[data.length - 1].v, lin(st.aT, st.ap), -st.w); build(); } }, { parent: g3 });
    api.button('고른 것 지우기', function () { data = data.filter(function (o) { return !o.sel; }); build(); }, { parent: g3 });
    api.button('모두 빼기', function () { data.forEach(function (o) { o.sel = false; }); draw(); }, { parent: g3 });
    api.onResize(draw); load(E12, 200, 0);
  }
});
