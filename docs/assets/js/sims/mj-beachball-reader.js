/* 지구물리학 4 ⑦: 비치 볼 읽기 — 단층의 세 각 → 비치 볼(아래 반구·등면적), 입체 블록, 보조면, P축·T축
   좌표: 북·동·아래. n̂ 은 하반에서 상반 쪽 법선, d̂ 은 상반의 미끄럼(디딤돌 2의 식). R_P = 2(γ·n)(γ·d) > 0 이 밀기. */
Sims.register('mj-beachball-reader', {
  title: '비치 볼 읽기 — 세 각에서 공과 블록으로',
  caption: '미닫이로 주향각·경사·미끄럼각을 바꾸며 공의 채운 칸(밀기)과 블록의 움직임을 견주어 보자. 가운데가 채워지면 상반이 올라가는 성분, 비면 내려가는 성분이 있다. 「단층면과 보조면 맞바꾸기」를 누르면 블록은 다른 단층이 되지만 공은 그대로다 — 초동만으로는 둘을 가릴 수 없다. 점으로 본 이중 짝힘 지진원의 모형이며, 블록의 어긋남은 크게 부풀려 그렸다.',
  init: function (api) {
    var D = Math.PI / 180, id = 'mj-beachball-reader-', st = { s: 0, d: 60, r: -90, v: 125 }, lock = false, T;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.86 : 0.58; }, label: '비치 볼과 같은 단층의 입체 블록' }), ctx = cv.ctx;
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function add(a, b, k) { return [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]]; }
    function neg(a) { return [-a[0], -a[1], -a[2]]; }
    function strikeVec(s) { return [Math.cos(s * D), Math.sin(s * D), 0]; }
    function upVec(s, d) { return [Math.cos(d * D) * Math.sin(s * D), -Math.cos(d * D) * Math.cos(s * D), -Math.sin(d * D)]; }
    function vecs(s, d, r) {
      return {
        n: [-Math.sin(d * D) * Math.sin(s * D), Math.sin(d * D) * Math.cos(s * D), -Math.cos(d * D)],
        d: add([Math.cos(r * D) * Math.cos(s * D), Math.cos(r * D) * Math.sin(s * D), 0], upVec(s, d), Math.sin(r * D))
      };
    }
    // 법선 n, 미끄럼 d → 세 각. 법선이 아래를 향하면 둘을 함께 뒤집는다. 연직면은 주향각 0~180° 쪽을 고른다
    function angles(n, d) {
      if (n[2] > 1e-9) { n = neg(n); d = neg(d); }
      var dip = Math.acos(Math.max(-1, Math.min(1, -n[2]))) / D, s = Math.abs(dip) < 1e-6 ? 0 : Math.atan2(-n[0], n[1]) / D;
      s = (s + 360) % 360; if (s > 359.9999) s = 0;
      if (Math.abs(n[2]) <= 1e-9 && s >= 180 - 1e-9) { s -= 180; if (s < 0) s = 0; d = neg(d); }
      var r = Math.atan2(dot(d, upVec(s, dip)), dot(d, strikeVec(s))) / D; if (r < -179.9999) r = 180;
      return { s: s, d: dip, r: r };
    }
    function axis(v) { if (v[2] < 0) v = neg(v); return { az: (Math.atan2(v[1], v[0]) / D + 360) % 360, pl: Math.asin(Math.min(1, v[2])) / D }; }
    function proj(g) { if (g[2] < 0) g = neg(g); var i = Math.acos(Math.min(1, g[2])), h = Math.hypot(g[0], g[1]), r = Math.SQRT2 * Math.sin(i / 2); return h < 1e-9 ? [0, 0] : [r * g[1] / h, r * g[0] / h]; }
    function i0(v) { v = Math.round(v); return (v < 0 ? '−' : '') + Math.abs(v); }
    function a3(v) { v = ('00' + (Math.round(v) % 360)).slice(-3); return v + '°'; }
    function plane(s, dip) {
      dip = Math.round(dip); s = Math.round(s) % 360;
      if (dip === 0) return '수평면';
      var k = s % 180, t = k <= 90 ? 'N' + k + '°E' : 'N' + (180 - k) + '°W', a = (s + 90) % 360;
      if (dip === 90) return t + ', 90°(연직)';
      var q = a === 0 ? 'N' : a === 90 ? 'E' : a === 180 ? 'S' : a === 270 ? 'W' : a < 90 ? 'NE' : a < 180 ? 'SE' : a < 270 ? 'SW' : 'NW';
      return t + ', ' + dip + '°' + q;
    }
    function kind(dip, r) {
      var ss = Math.cos(r * D), ds = Math.sin(r * D), sN = ss > 0 ? '왼쪽 어긋남' : '오른쪽 어긋남';
      if (dip < 0.5) return '수평면을 따라 미끄러짐';
      var vert = dip > 89.5, dN = vert ? (ds > 0 ? '오른쪽 땅이 올라감' : '오른쪽 땅이 내려감') : ds > 0 ? '역단층' : '정단층';
      if (Math.abs(ds) < 0.01) return sN + ' 주향 이동';
      if (Math.abs(ss) < 0.01) return vert ? '연직 단층 — ' + dN : dN;
      return Math.abs(ss) > Math.abs(ds) ? sN + ' + ' + (vert ? '상하 성분(' + dN + ')' : dN + ' 성분') : dN + ' + ' + sN + ' 성분';
    }
    function axText(a) { return a.pl > 89.5 ? '연직' : Math.round(a.pl) === 0 ? a3(a.az) + '·' + a3(a.az + 180) + ', 수평' : a3(a.az) + ' 쪽 ' + Math.round(a.pl) + '°'; }
    var rK = api.readout('단층의 종류 '), rP = api.readout('단층면 '), rA = api.readout('보조면(주향각, 경사, 미끄럼각) '), rAx = api.readout('P축 '), rT = api.readout('T축 ');
    function text(s, x, y, o) {
      o = o || {}; ctx.font = (o.b ? '600 ' : '') + (o.z || 13) + 'px ' + T.fontBody; ctx.textAlign = o.a || 'center';
      if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = o.halo; ctx.strokeText(s, x, y); }
      ctx.fillStyle = o.c || T.figInk; ctx.fillText(s, x, y);
    }
    function arrow(a, b, c, w) {
      var t = Math.atan2(b[1] - a[1], b[0] - a[0]), h = 10, L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (L < 7) { ctx.beginPath(); ctx.arc(b[0], b[1], 4, 0, 7); ctx.fillStyle = c; ctx.fill(); return; }
      ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0] - 6 * Math.cos(t), b[1] - 6 * Math.sin(t)); ctx.stroke();
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] - h * Math.cos(t - 0.42), b[1] - h * Math.sin(t - 0.42)); ctx.lineTo(b[0] - h * Math.cos(t + 0.42), b[1] - h * Math.sin(t + 0.42)); ctx.fill();
    }
    function fillBall(cx, cy, R, v) {   // 한 줄씩 훑으며 R_P > 0 인 구간을 칠한다
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.clip();
      var N = Math.round(R * 2), off = document.createElement('canvas'); off.width = off.height = 2 * N;
      var o = off.getContext('2d'); o.fillStyle = T.figBlue;
      for (var j = 0; j < 2 * N; j++) {
        var y = 1 - (j + 0.5) / N, run = -1;
        for (var i = 0; i <= 2 * N; i++) {
          var x = (i + 0.5) / N - 1, q = x * x + y * y, on = false;
          if (i < 2 * N && q < 1.03) {
            q = Math.min(q, 1); var c = 1 - q, k = Math.sqrt(Math.max(0, 2 - q)), g = [y * k, x * k, c];   // cos i = 1 − r², sin i = r√(2 − r²)
            on = dot(g, v.n) * dot(g, v.d) > 1e-12;
          }
          if (on && run < 0) run = i; else if (!on && run >= 0) { o.fillRect(run, j, i - run, 1); run = -1; }
        }
      }
      ctx.globalAlpha = 0.55; ctx.drawImage(off, cx - R, cy - R, 2 * R, 2 * R); ctx.restore();
    }
    function nodal(s, dip, cx, cy, R, lw, dash) {
      ctx.beginPath(); for (var k = 0; k <= 90; k++) {
        var t = k * 2 * D, g = add([0, 0, 0], strikeVec(s), Math.cos(t)); g = add(g, neg(upVec(s, dip)), Math.sin(t));
        var p = k % 90 ? proj(g) : [g[1], g[0]]; if (k) ctx.lineTo(cx + R * p[0], cy - R * p[1]); else ctx.moveTo(cx + R * p[0], cy - R * p[1]);
      }
      ctx.setLineDash(dash || []); ctx.strokeStyle = T.figInk; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]);
    }
    function clip(polys, n) {   // 볼록 다면체를 n·x ≥ 0 쪽만 남긴다. 잘린 면은 cap
      var out = [], cap = [];
      polys.forEach(function (P) {
        var q = [];
        P.forEach(function (a, i) {
          var b = P[(i + 1) % P.length], u = dot(a, n), w = dot(b, n);
          if (u >= 0) q.push(a);
          if ((u >= 0) !== (w >= 0)) { var m = add(a, add(b, a, -1), u / (u - w)); q.push(m); cap.push(m); }
        });
        if (q.length > 2) out.push({ p: q });
      });
      if (cap.length > 2) {
        var c = [0, 0, 0]; cap.forEach(function (a) { c = add(c, a, 1 / cap.length); });
        var e1 = add(cap[0], c, -1), l = Math.hypot(e1[0], e1[1], e1[2]); e1 = e1.map(function (z) { return z / l; });
        var e2 = [n[1] * e1[2] - n[2] * e1[1], n[2] * e1[0] - n[0] * e1[2], n[0] * e1[1] - n[1] * e1[0]];
        cap.sort(function (a, b) { var x = add(a, c, -1), y = add(b, c, -1); return Math.atan2(dot(x, e2), dot(x, e1)) - Math.atan2(dot(y, e2), dot(y, e1)); });
        out.push({ p: cap, cap: true });
      }
      return out;
    }
    function block(cx, cy, sc, v) {
      var az = st.v * D, el = 28 * D, rt = [Math.sin(az), -Math.cos(az), 0], up = [-Math.cos(az) * Math.sin(el), -Math.sin(az) * Math.sin(el), -Math.cos(el)], to = [Math.cos(az) * Math.cos(el), Math.sin(az) * Math.cos(el), -Math.sin(el)];
      function X(p) { return [cx + sc * dot(p, rt), cy - sc * dot(p, up)]; }
      var a = 1, h = 0.62, c = [[-a, -a], [a, -a], [a, a], [-a, a]], box = [c.map(function (q) { return [q[0], q[1], -h]; }), c.map(function (q) { return [q[0], q[1], h]; })];
      c.forEach(function (q, i) { var r = c[(i + 1) % 4]; box.push([[q[0], q[1], -h], [r[0], r[1], -h], [r[0], r[1], h], [q[0], q[1], h]]); });
      var parts = [{ n: v.n, k: 0.22, f: T.figSoftBlue, name: '상반' }, { n: neg(v.n), k: -0.22, f: T.figSoftGreen, name: '하반' }];
      if (st.d > 89.5) { parts[0].name = '오른쪽 땅'; parts[1].name = '왼쪽 땅'; }
      parts.forEach(function (P) { P.front = dot(P.n, to); });
      parts.sort(function (x, y) { return x.front - y.front; });   // 카메라에서 먼 쪽부터
      parts.forEach(function (P) {
        var S = clip(box, P.n), m = [0, 0, 0], cnt = 0;
        S.forEach(function (F) { F.p.forEach(function (q) { m = add(m, q, 1); cnt++; }); }); m = m.map(function (z) { return z / cnt; });
        var best = -1;
        S.forEach(function (F) {
          var o = [0, 0, 0], q = F.p; q.forEach(function (z) { o = add(o, z, 1 / q.length); });
          var e = add(q[1], q[0], -1), g = add(q[2], q[1], -1), nn = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]];
          if (F.cap) nn = neg(P.n); else if (dot(nn, add(o, m, -1)) < 0) nn = neg(nn);
          if (dot(nn, to) <= 1e-9) return;
          if (!F.cap) {   // 화살표와 이름은 윗면에, 윗면이 좁거나 없으면 보이는 가장 넓은 면에 붙인다
            var ar = 0, f0 = X(q[0]); q.forEach(function (z, i) { var s = X(z), u = X(q[(i + 1) % q.length]); ar += (s[0] - f0[0]) * (u[1] - f0[1]) - (u[0] - f0[0]) * (s[1] - f0[1]); });
            ar = Math.abs(ar) / 2 / sc / sc; if (q.every(function (z) { return z[2] < -h + 1e-6; }) && ar > 0.35) ar += 10;
            if (ar > best) { best = ar; P.m = add(o, v.d, P.k); }
          }
          ctx.beginPath(); q.forEach(function (z, i) { var s = X(add(z, v.d, P.k)); if (i) ctx.lineTo(s[0], s[1]); else ctx.moveTo(s[0], s[1]); }); ctx.closePath();
          ctx.fillStyle = F.cap ? T.figSoftAmber : P.f; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.lineJoin = 'round'; ctx.stroke();
        });
        if (best < 0) P.m = add(m, v.d, P.k);
      });
      parts.forEach(function (P) { var s = P.k > 0 ? 1 : -1; arrow(X(add(P.m, v.d, -0.3 * s)), X(add(P.m, v.d, 0.34 * s)), T.figRed, 3); });
      parts.forEach(function (P) { var q = X(P.m); text(P.name, q[0] + (Math.abs(dot(v.d, up)) > 0.35 ? 13 : 0), q[1] + (Math.abs(dot(v.d, up)) > 0.35 ? 4 : 20), { b: true, a: Math.abs(dot(v.d, up)) > 0.35 ? 'left' : 'center', halo: T.figPaper }); });
      if (Math.hypot(dot(v.d, rt), dot(v.d, up)) < 0.3) text('움직임이 눈 쪽이나 그 반대쪽 — 보는 쪽을 돌려 보자', cx + 16, cy + sc * 1.62, { z: 12, c: T.figRed });
      var o = [cx - sc * 1.3, cy + sc * 1.42]; [[[1, 0, 0], '북'], [[0, 1, 0], '동']].forEach(function (k) { var e = [o[0] + 30 * dot(k[0], rt), o[1] - 30 * dot(k[0], up)]; arrow(o, e, T.figMuted, 1.8); text(k[1], o[0] + 42 * dot(k[0], rt), o[1] - 42 * dot(k[0], up) + 4, { c: T.figMuted, z: 12 }); });
    }
    function draw() {
      T = api.tokens(); var w = cv.w, h = cv.h, nar = w < 560, R = nar ? Math.min(w * 0.33, 150) : Math.min(h / 2 - 52, w * 0.2), cx = nar ? w / 2 : w * 0.25, cy = R + 44;
      ctx.clearRect(0, 0, w, h);
      var v = vecs(st.s, st.d, st.r), x = angles(v.d, v.n), t = v.n.map(function (z, i) { return (z + v.d[i]) / Math.SQRT2; }), p = v.n.map(function (z, i) { return (z - v.d[i]) / Math.SQRT2; });
      fillBall(cx, cy, R, v);
      if (x.d > 0.01) nodal(x.s, x.d, cx, cy, R, 1.6, [6, 4]); if (st.d > 0.01) nodal(st.s, st.d, cx, cy, R, 3.2);
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.stroke();
      text('북', cx, cy - R - 8, { b: true });
      [['P', p], ['T', t]].forEach(function (k) {
        var q = proj(k[1]), L = [q], flat = Math.abs(k[1][2]) < 0.0087; if (flat) L.push([-q[0], -q[1]]);
        L.forEach(function (z) {
          var X = cx + R * z[0], Y = cy - R * z[1]; ctx.beginPath(); ctx.arc(X, Y, 5, 0, 7); ctx.fillStyle = k[0] === 'T' ? T.figInk : T.figPanel; ctx.fill(); ctx.strokeStyle = k[0] === 'T' ? T.figPanel : T.figInk; ctx.lineWidth = k[0] === 'T' ? 1.2 : 2; ctx.stroke();
          var e = Math.hypot(z[0], z[1]); if (e > 0.93) text(k[0], X + 16 * z[0] / e, Y - 16 * z[1] / e + 5, { b: true, z: 15 }); else text(k[0], X, Y - 10, { b: true, z: 15, halo: T.figPanel });
        });
      });
      text('굵은 실선: 단층면, 점선: 보조면', cx, cy + R + 32, { z: 12, c: T.figMuted }); text('채운 칸 = 밀기 · 아래 반구, 등면적', cx, cy + R + 49, { z: 12, c: T.figMuted });
      var bx = nar ? w / 2 : w * 0.74, sc = nar ? Math.min(w * 0.23, 105) : Math.min(h * 0.27, w * 0.155), by = nar ? cy + R + 88 + sc * 1.5 : h * 0.47;
      block(bx, by, sc, v); text('같은 단층의 블록 (화살표: 서로에 대한 움직임)', bx, nar ? cy + R + 82 : 24, { z: nar ? 12 : 13, c: T.figMuted });
      rK.set(kind(st.d, st.r)); rP.set('(' + i0(st.s % 360) + '°, ' + i0(st.d) + '°, ' + i0(st.r) + '°) = ' + plane(st.s, st.d));
      rA.set(x.d < 0.5 ? '수평면(주향이 정해지지 않는다)' : '(' + i0(x.s) % 360 + '°, ' + i0(x.d) + '°, ' + i0(x.r) + '°) = ' + plane(x.s, x.d) + ', ' + kind(x.d, x.r));
      rAx.set(axText(axis(p))); rT.set(axText(axis(t)));
      api.root.dataset.state = JSON.stringify({ s: st.s, d: st.d, r: st.r, aux: x, P: axis(p), T: axis(t) });
    }
    var deg = function (v) { return i0(v) + '°'; };
    function sl(k, label, lo, hi) { return api.slider({ id: id + k, label: label, min: lo, max: hi, step: 1, value: st[k], format: deg, onInput: function (z) { if (lock) return; st[k] = z; draw(); } }); }
    var S = { s: sl('s', '주향각', 0, 360), d: sl('d', '경사', 0, 90), r: sl('r', '미끄럼각', -180, 180), v: sl('v', '블록을 바라보는 쪽(카메라의 방위)', 0, 360) };
    function put(s, d, r) { lock = true; S.s.set(s); S.d.set(d); S.r.set(r); lock = false; st.s = s; st.d = d; st.r = r; draw(); }
    api.button('단층면과 보조면 맞바꾸기', function () { var v = vecs(st.s, st.d, st.r), x = angles(v.d, v.n); put(x.s, x.d, x.r); }, { primary: true });
    var g = api.group();
    [['정단층', 0, 60, -90], ['역단층', 0, 30, 90], ['주향 이동', 0, 90, 180]].forEach(function (k) { api.button(k[0], function () { put(k[1], k[2], k[3]); }, { parent: g }); });
    api.onResize(draw); draw();
  }
});
