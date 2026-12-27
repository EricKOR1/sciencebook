/* 지구물리학 7 ⑫·⑬: 오일러 극과 각속도에서 한 점의 속도와 방위, 두 판의 상대 운동 */
Sims.register('mj-euler-pole-velocity', {
  title: '오일러 극과 판 속도 — 어디서나 소원을 따라 돈다',
  caption: '극과 관측점을 옮기며(지도를 눌러도 된다) 화살표가 언제나 극을 중심으로 한 소원에 접하는지, 속력이 각거리에 따라 어떻게 달라지는지 본다. 경도만 그대로 두고 위도를 바꾸면 북쪽 성분이 변하지 않고, 각속도의 부호를 바꾸면 방위각이 180° 돈다. 「두 판 보기」는 둘째 판(극 20°S 60°E, 0.30°/백만 년)을 더해 첫째 판에서 둘째 판을 뺀 상대 운동을 보인다. ' +
    '지구는 반지름 6371 km 인 공이고 판은 단단하다고 보았다. 판은 가상이므로 대륙은 그리지 않았다. 지도는 각이 보존되는 메르카토르 투영이라 화살표의 방향이 참 방위이고, 위도 75° 까지만 보인다.',
  init: function (api) {
    var ID = 'mj-euler-pole-velocity', R = Math.PI / 180, RE = 6371, PMAX = 75;
    var st = { plat: 50, plon: -100, w: 0.6, lat: 30, lon: 140, two: false }, P2 = { lat: -20, lon: 60, w: 0.3 };
    var K = R * RE;   /* 1°/백만 년 × R_E = 111.2 km/백만 년 = mm/년 */
    function vec(lat, lon, w) { return [w * Math.cos(lat * R) * Math.cos(lon * R), w * Math.cos(lat * R) * Math.sin(lon * R), w * Math.sin(lat * R)]; }
    function pole(o) { var w = Math.hypot(o[0], o[1], o[2]); return w < 1e-9 ? { lat: 90, lon: 0, w: 0 } : { lat: Math.asin(Math.max(-1, Math.min(1, o[2] / w))) / R, lon: Math.atan2(o[1], o[0]) / R, w: w }; }
    function vel(p, lat, lon) { var a = p.lat * R, b = lat * R, l = (lon - p.lon) * R; return [p.w * K * (Math.sin(a) * Math.cos(b) - Math.cos(a) * Math.sin(b) * Math.cos(l)), p.w * K * Math.cos(a) * Math.sin(l)]; }
    function dist(p, lat, lon) { return Math.acos(Math.max(-1, Math.min(1, Math.sin(p.lat * R) * Math.sin(lat * R) + Math.cos(p.lat * R) * Math.cos(lat * R) * Math.cos((lon - p.lon) * R)))) / R; }
    function cur() { var a = { lat: st.plat, lon: st.plon, w: st.w }; if (!st.two) return a; var u = vec(a.lat, a.lon, a.w), v = vec(P2.lat, P2.lon, P2.w); return pole([u[0] - v[0], u[1] - v[1], u[2] - v[2]]); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.42 : 0.98; }, label: '위는 위경도 격자 위의 속도 화살표와 오일러 극, 관측점을 지나는 소원, 아래는 각거리에 따른 속력의 그래프이다.' }), ctx = cv.ctx;
    var rE = api.readout('동쪽 v_E '), rN = api.readout('북쪽 v_N '), rV = api.readout('속력 '), rA = api.readout('방위각 '), rD = api.readout('극까지의 각거리 Δ '), rP = api.readout('화살표의 극 '), rT = api.readout('두 판 따로 (동, 북) ');
    function la(v) { return v === 0 ? '적도' : Math.abs(v) + '°' + (v > 0 ? 'N' : 'S'); } function lo(v) { return v === 0 || Math.abs(v) === 180 ? Math.abs(v) + '°' : Math.abs(v) + '°' + (v > 0 ? 'E' : 'W'); }
    api.slider({ id: ID + '-plat', label: '오일러 극의 위도', min: -90, max: 90, step: 1, value: st.plat, format: la, onInput: function (v) { st.plat = v; draw(); } });
    api.slider({ id: ID + '-plon', label: '오일러 극의 경도', min: -180, max: 180, step: 1, value: st.plon, format: lo, onInput: function (v) { st.plon = v; draw(); } });
    api.slider({ id: ID + '-w', label: '각속도 ω (반시계가 양)', min: -1, max: 1, step: 0.01, value: st.w, format: function (v) { return sg(v, 2) + '°/백만 년'; }, onInput: function (v) { st.w = Math.abs(v) < 0.005 ? 0 : v; draw(); } });
    var sA = api.slider({ id: ID + '-lat', label: '관측점의 위도', min: -PMAX, max: PMAX, step: 1, value: st.lat, format: la, onInput: function (v) { st.lat = v; draw(); } });
    var sO = api.slider({ id: ID + '-lon', label: '관측점의 경도', min: -180, max: 180, step: 1, value: st.lon, format: lo, onInput: function (v) { st.lon = v; draw(); } });
    var b2 = api.button('두 판 보기', function () { st.two = !st.two; b2.setAttribute('aria-pressed', st.two ? 'true' : 'false'); draw(); }, { toggle: true, pressed: false });
    function sg(v, n) { var s = Math.abs(v).toFixed(n); return +s === 0 ? s : (v > 0 ? '+' : '−') + s; }
    function pt(p) { function f(v, a, b) { var s = Math.abs(v).toFixed(1); return s + '°' + (+s === 0 ? '' : v > 0 ? a : b); } return f(p.lat, 'N', 'S') + ' ' + f(p.lon, 'E', 'W'); }
    var G = null, ym = Math.log(Math.tan((45 + PMAX / 2) * R)); function mer(p) { return Math.log(Math.tan((45 + p / 2) * R)); }
    function X(l) { return G.x + (l + 180) / 360 * G.w; } function Y(p) { return G.y + (1 - mer(Math.max(-PMAX, Math.min(PMAX, p))) / ym) / 2 * G.h; }
    cv.canvas.addEventListener('pointerdown', function (e) {
      if (!G) return; var r = cv.canvas.getBoundingClientRect(), x = (e.clientX - r.left) * cv.w / r.width, y = (e.clientY - r.top) * cv.h / r.height;
      if (x < G.x || x > G.x + G.w || y < G.y || y > G.y + G.h) return;
      var lon = Math.round((x - G.x) / G.w * 360 - 180), lat = Math.round((2 * Math.atan(Math.exp((1 - 2 * (y - G.y) / G.h) * ym)) - Math.PI / 2) / R);
      sA.input.value = lat; sO.input.value = lon; sA.input.dispatchEvent(new Event('input')); sO.input.dispatchEvent(new Event('input'));
    });
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, p = cur(), i;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function lab(x, a, b, al, col, bo, sz) { ctx.font = (bo ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(x, a, b); ctx.fillStyle = col || t.figInk; ctx.fillText(x, a, b); }
      function ln(a, b, c, d, col, lw, ds) { ctx.setLineDash(ds || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); ctx.setLineDash([]); }
      function arr(a, b, v, k, col, lw) { var sp = Math.hypot(v[0], v[1]); if (sp * k < 1) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(a, b, 1.6, 0, 6.29); ctx.fill(); return; } var c = a + v[0] * k, d = b - v[1] * k, q = Math.atan2(d - b, c - a), z = Math.min(4 + lw * 2, sp * k); ln(a, b, c - z * 0.7 * Math.cos(q), d - z * 0.7 * Math.sin(q), col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(c, d); ctx.lineTo(c - z * Math.cos(q - 0.42), d - z * Math.sin(q - 0.42)); ctx.lineTo(c - z * Math.cos(q + 0.42), d - z * Math.sin(q + 0.42)); ctx.fill(); }
      var mw = w - 46; G = { x: 36, y: 28, w: mw, h: mw * ym / Math.PI };
      lab(st.two ? '둘째 판에 대한 첫째 판의 속도' : '판의 속도 (북이 위)', G.x, 12, 'left', t.figInk, true, 13);
      ctx.fillStyle = t.figPanel; ctx.fillRect(G.x, G.y, G.w, G.h);
      for (i = -180; i <= 180; i += 30) { ln(X(i), G.y, X(i), G.y + G.h, i ? t.figLine : t.figMuted, i ? 0.6 : 1); if (i % (sm ? 90 : 60) === 0) lab(lo(i), X(i), G.y + G.h + 12, i === 180 ? 'right' : i === -180 ? 'left' : 'center', t.figInk, false, 11); }
      for (i = -60; i <= 60; i += 30) { ln(G.x, Y(i), G.x + G.w, Y(i), i ? t.figLine : t.figMuted, i ? 0.6 : 1); lab(i ? la(i) : '0°', G.x - 4, Y(i), 'right', t.figInk, false, 11); }
      ctx.save(); ctx.beginPath(); ctx.rect(G.x, G.y, G.w, G.h); ctx.clip();
      /* 관측점을 지나는 소원 */
      var D = dist(p, st.lat, st.lon), dr = D * R, prev = null, ov = vec(st.lat, st.lon, 1), pv = vec(p.lat, p.lon, 1);   /* 관측점을 극 둘레로 돌린다 */ ctx.strokeStyle = t.figAmber; ctx.lineWidth = 2; ctx.setLineDash([7, 4]); ctx.beginPath();
      for (i = p.w ? 0 : 721; i <= 720; i++) { var z = i / 2 * R, cz = Math.cos(z), sz = Math.sin(z), g = [0, 1, 2].map(function (k) { return ov[k] * cz + (pv[(k + 1) % 3] * ov[(k + 2) % 3] - pv[(k + 2) % 3] * ov[(k + 1) % 3]) * sz + pv[k] * Math.cos(dr) * (1 - cz); }), y = Math.asin(Math.max(-1, Math.min(1, g[2]))), l = Math.atan2(g[1], g[0]) / R; if (Math.abs(y / R) > PMAX) { prev = null; continue; } if (prev === null || Math.abs(l - prev) > 90) ctx.moveTo(X(l), Y(y / R)); else ctx.lineTo(X(l), Y(y / R)); prev = l; }
      ctx.stroke(); ctx.setLineDash([]);
      var sc = G.w / 12 * 0.95 / 111.2; for (i = -60; i <= 60; i += 30) for (var j = -180; j < 180; j += 30) arr(X(j), Y(i), vel(p, i, j), sc, t.figBlue, sm ? 1.3 : 1.8);
      var ob = [X(st.lon), Y(st.lat)], v = vel(p, st.lat, st.lon), v1 = vel({ lat: st.plat, lon: st.plon, w: st.w }, st.lat, st.lon), v2 = vel(P2, st.lat, st.lon), big = sc * 1.7;
      /* 날짜 변경선 가까이에서는 지도의 맞은편에도 그려 잘린 끝이 이어지게 한다. 겹쳐도 보이도록 굵은 것을 먼저 */
      [0, -G.w, G.w].forEach(function (o) { arr(ob[0] + o, ob[1], v, big, t.figRed, st.two ? 4.4 : 3.4); if (st.two) { arr(ob[0] + o, ob[1], v1, big, t.figGreen, 2); arr(ob[0] + o, ob[1], v2, big, t.figViolet, 2); } });
      ctx.beginPath(); ctx.arc(ob[0], ob[1], 5.5, 0, 6.29); ctx.fillStyle = t.figInk; ctx.fill(); ctx.strokeStyle = t.figPaper; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
      /* 이름표: 표식·화살표·먼저 놓은 이름표와 가장 덜 겹치고 지도 안에 드는 자리를 고른다 */
      var busy = [[ob[0] - 7, ob[1] - 7, 14, 14, 3]], marks = [];
      (st.two ? [v, v1, v2] : [v]).forEach(function (u) { for (var k = 1; k <= 8; k++) busy.push([ob[0] + u[0] * big * k / 8 - 3, ob[1] - u[1] * big * k / 8 - 3, 6, 6, 1]); });
      function put(name, x, y, r, col, sz) {
        ctx.font = 'bold ' + sz + 'px ' + t.fontBody; var tw = ctx.measureText(name).width, th = sz + 2, best = null, bs = 1e9;
        [r, r + 11, r + 24].forEach(function (d, n) { [[1, 0], [-1, 0], [1, -1], [-1, -1], [1, 1], [-1, 1], [0, -1], [0, 1]].forEach(function (c, m) {
          var bx = c[0] > 0 ? x + d : c[0] < 0 ? x - d - tw : x - tw / 2, by = y + c[1] * (d + (c[0] ? 0 : 4)) - th / 2, sc = n * 25 + m;
          sc += 60 * (Math.max(0, G.x + 2 - bx) + Math.max(0, bx + tw - G.x - G.w + 2) + Math.max(0, G.y + 2 - by) + Math.max(0, by + th - G.y - G.h + 2));
          busy.forEach(function (q) { sc += q[4] * Math.max(0, Math.min(bx + tw + 2, q[0] + q[2]) - Math.max(bx - 2, q[0])) * Math.max(0, Math.min(by + th, q[1] + q[3]) - Math.max(by, q[1])); });
          if (sc < bs) { bs = sc; best = [bx, by]; }
        }); });
        busy.push([best[0], best[1], tw, th, 4]); lab(name, best[0], best[1] + th / 2, 'left', col, true, sz);
      }
      function mark(q, name, fill, col) { var x = X(((q.lon + 540) % 360) - 180), y = Y(q.lat), out = Math.abs(q.lat) > PMAX, r = 6.5; if (!fill) marks.forEach(function (m) { if (Math.hypot(m[1] - x, m[2] - y) < 5) r += 3.5; }); ctx.beginPath(); if (out) { var u = q.lat > 0 ? 1 : -1; r += 1; ctx.moveTo(x, y - 2 * u); ctx.lineTo(x - r, y + (r + 3) * u); ctx.lineTo(x + r, y + (r + 3) * u); ctx.closePath(); y += 6 * u; } else ctx.arc(x, y, r, 0, 6.29); if (r < 8) { ctx.fillStyle = fill ? col : t.figPaper; ctx.fill(); } ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.stroke(); marks.push([name + (out ? ' (지도 밖)' : ''), x, y, r + 4.5, col]); busy.push([x - r, y - r, 2 * r, 2 * r, 3]); }
      if (p.w) { mark(p, st.two ? '상대 극' : '극', true, t.figRed); mark({ lat: -p.lat, lon: p.lon + 180 }, '반대쪽 극', false, t.figRed); }
      if (st.two) { if (st.w) mark({ lat: st.plat, lon: st.plon }, sm ? '첫째 극' : '첫째 판의 극', false, t.figGreen); mark(P2, sm ? '둘째 극' : '둘째 판의 극', false, t.figViolet); }
      put('관측점', ob[0], ob[1], 9, t.figInk, 12);
      if (st.two) [['첫째', v1, t.figGreen], ['둘째', v2, t.figViolet]].forEach(function (q) { if (Math.hypot(q[1][0], q[1][1]) * big < 1) return; var x = ob[0] + q[1][0] * big; if (x > G.x + G.w) x -= G.w; else if (x < G.x) x += G.w; put(q[0], x, Math.max(G.y, Math.min(G.y + G.h, ob[1] - q[1][1] * big)), 5, q[2], 11); });
      marks.forEach(function (m) { put(m[0], m[1], m[2], m[3], m[4], 12); });
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(G.x, G.y, G.w, G.h);
      var ky = G.y + G.h + 34; arr(G.x, ky, [50, 0], sc, t.figBlue, 1.8); lab('50 mm/년 (격자)', G.x + 50 * sc + 6, ky); var kx = G.x + (sm ? 150 : 190); arr(kx, ky, [50, 0], big, t.figRed, 3.4); lab('50 mm/년 (관측점)', kx + 50 * big + 6, ky); if (!sm) lab('파선: 관측점을 지나는 소원', G.x + G.w, ky, 'right', t.figMuted);
      /* v(Δ) */
      var q = { x: 48, y: ky + 40, w: w - 64, h: h - ky - 40 - 40 }, aw = Math.abs(p.w) * K, top = [40, 80, 120, 160].filter(function (z) { return z >= aw * 1.02; })[0] || 160;
      function QX(d) { return q.x + d / 180 * q.w; } function QY(s) { return q.y + (1 - s / top) * q.h; }
      lab('속력 v = ωR sin Δ (mm/년)', q.x, q.y - 14, 'left', t.figInk, true);
      ctx.fillStyle = t.figPanel; ctx.fillRect(q.x, q.y, q.w, q.h);
      for (i = 0; i <= 4; i++) { ln(q.x, QY(top * i / 4), q.x + q.w, QY(top * i / 4), i ? t.figLine : t.figInk, i ? 0.6 : 1.2); lab(String(top * i / 4), q.x - 5, QY(top * i / 4), 'right', t.figInk, false, 11); }
      for (i = 0; i <= 180; i += 30) { ln(QX(i), q.y, QX(i), q.y + q.h, t.figLine, 0.6); lab(String(i), QX(i), q.y + q.h + 11, 'center', t.figInk, false, 11); }
      lab('극에서 잰 각거리 Δ (°)', q.x + q.w / 2, q.y + q.h + 28, 'center');
      ctx.strokeStyle = t.figBlue; ctx.lineWidth = 2.6; ctx.beginPath(); for (i = 0; i <= 180; i++) { var yy = QY(aw * Math.sin(i * R)); if (i) ctx.lineTo(QX(i), yy); else ctx.moveTo(QX(i), yy); } ctx.stroke();
      var sp = Math.hypot(v[0], v[1]); if (p.w) { ln(QX(D), QY(0), QX(D), QY(sp), t.figRed, 1.4, [4, 3]); ctx.beginPath(); ctx.arc(QX(D), QY(sp), 6, 0, 6.29); ctx.fillStyle = t.figRed; ctx.fill(); ctx.strokeStyle = t.figPanel; ctx.lineWidth = 2; ctx.stroke(); }
      var az = Math.atan2(v[0], v[1]) / R; if (az < 0) az += 360; if (az >= 359.5) az = 0;
      rE.set(sg(v[0], 1) + ' mm/년'); rN.set(sg(v[1], 1) + ' mm/년'); rV.set(sp.toFixed(1) + ' mm/년'); rA.set(sp < 0.05 ? '정해지지 않음' : Math.round(az) + '°'); rD.set(p.w ? D.toFixed(1) + '°' : '정해지지 않음');
      rP.set(p.w ? pt(p) + ', ' + (st.two ? p.w.toFixed(3) : sg(p.w, 2)) + '°/백만 년' : '없음(상대 운동이 없다)'); if (!p.w && !st.two) rP.set('ω = 0');
      rT.set(st.two ? '첫째 (' + sg(v1[0], 1) + ', ' + sg(v1[1], 1) + '), 둘째 (' + sg(v2[0], 1) + ', ' + sg(v2[1], 1) + ')' : '「두 판 보기」를 누르면 나온다');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
