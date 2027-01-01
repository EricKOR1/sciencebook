/* 천문·천체물리학 9 우리은하와 외부 은하: 21 cm 선의 시선속도와 접선점 방법 */
(function () {
  var R0 = 8.2, V0 = 230, D2R = Math.PI / 180;
  function vc(kind, R) { return kind === 1 ? V0 * Math.sqrt(R0 / R) : kind === 2 ? V0 * R / R0 : V0; }
  function gal(l, d) { return Math.sqrt(Math.max(0, R0 * R0 + d * d - 2 * R0 * d * Math.cos(l * D2R))); }
  function vr(kind, l, d) { var R = Math.max(1e-6, gal(l, d)); return (vc(kind, R) / R - V0 / R0) * R0 * Math.sin(l * D2R); }
  // 접선점: |l| < 90° 일 때만 있다. vt 는 거기서의 시선속도(양 또는 음의 끝값), v 는 회전 속도로 바꾼 값
  function tangent(kind, l) {
    var c = Math.cos(l * D2R), s = Math.sin(l * D2R); if (c <= 1e-9) return null;
    var d = R0 * c, R = R0 * Math.abs(s), v = vr(kind, l, d); return { d: d, R: R, vr: v, v: Math.abs(s) * V0 + (s < 0 ? -v : v) };
  }
  // 같은 시선 위에서 은하 중심까지의 거리가 같은 다른 자리
  function twin(l, d) { var q = 2 * R0 * Math.cos(l * D2R) - d; return q > 0.02 && d > 0.02 && Math.abs(q - d) > 0.05 ? q : null; }
  if (typeof module !== 'undefined' && module.exports) module.exports = { vr: vr, tangent: tangent, twin: twin, gal: gal, vc: vc };
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-hi-tangent-rotation', {
    title: '21 cm 선으로 은하 회전 읽기',
    caption: '은경을 돌리고 구름의 거리를 옮기며 시선속도가 어떻게 바뀌는지 보자. 중심 쪽을 보는 방향에서는 시선이 은하 중심에 가장 가까운 접선점에서 시선속도가 끝값이 된다. 「이 은경의 점 찍기」를 은경마다 누르면 거리를 재지 않고도 회전 곡선이 한 점씩 나온다. 회전의 꼴을 바꾸고 다시 찍어 보자. 태양은 중심에서 8.2 kpc, 빠르기 230 km/s 이고, 기체는 모두 원반 면 위에서 원 궤도로 돈다고 본다. 막대가 기체를 흔드는 중심 쪽 약 4 kpc 안에서는 실제로 이 방법이 맞지 않으며, 기체의 난류로 선의 끝이 번지는 것도 넣지 않았다.',
    init: function (api) {
      var st = { l: 35, k: 0, d: 4 }, pts = [], KN = ['평탄한 곡선', '케플러 회전', '굳은 바퀴'];
      var cv = api.canvas({ aspect: function (w) { return w < 620 ? 2.3 : 0.66; }, label: '위에서 본 은하와 시선, 거리에 따른 시선속도, 접선점에서 얻은 회전 곡선' }), ctx = cv.ctx;
      var rR = api.readout('구름의 은하 중심 거리'), rV = api.readout('구름의 시선속도'), rT = api.readout('접선점'), rD = api.readout('시선속도가 같은 다른 거리');
      api.slider({ id: 'mj-hi-tangent-rotation-l', label: '은경 l', min: 10, max: 350, step: 1, value: st.l, format: function (v) { return v + '°'; }, onInput: function (v) { st.l = v; draw(); } });
      api.slider({ id: 'mj-hi-tangent-rotation-d', label: '구름의 거리 d', min: 0, max: 20, step: 0.1, value: st.d, format: function (v) { return v.toFixed(1) + ' kpc'; }, onInput: function (v) { st.d = v; draw(); } });
      var g = api.group(), bs = KN.map(function (n, i) { return api.button(n, function () { st.k = i; pts = []; sync(); draw(); }, { parent: g, toggle: true, pressed: i === 0 }); });
      var g2 = api.group();
      var bP = api.button('이 은경의 점 찍기', function () { var t = tangent(st.k, st.l); if (!t) return; if (!pts.some(function (p) { return p.l === st.l; })) pts.push({ l: st.l, R: t.R, v: t.v }); draw(); }, { parent: g2, primary: true });
      api.button('점 지우기', function () { pts = []; draw(); }, { parent: g2 });
      function sync() { bs.forEach(function (b, i) { b.setAttribute('aria-pressed', i === st.k ? 'true' : 'false'); }); }
      function num(v, n) { return v.toFixed(n).replace(/^-(0(\.0+)?)$/, '$1').replace('-', '−'); }
      function draw() {
        var T = api.tokens(), fb = T.fontBody, w = cv.w, h = cv.h, nar = w < 620, k = st.k, l = st.l, sl = Math.sin(l * D2R), cl = Math.cos(l * D2R);
        var M = nar ? { x: 0, y: 22, s: w } : { x: 0, y: 22, s: Math.min(h - 24, w * 0.52) };
        var gx = nar ? 48 : M.s + 62, gw = w - gx - 8, gh = nar ? (h - w - 22 - 126) / 2 : (h - 28 - 96) / 2;
        var A = { x: gx, y: nar ? w + 52 : 28, w: gw, h: gh }, B = { x: gx, y: A.y + gh + 60, w: gw, h: gh };
        ctx.clearRect(0, 0, w, h); ctx.lineJoin = 'round';
        function text(s, x, y, o) { o = o || {}; ctx.font = (o.b ? '600 ' : '') + (o.s || 12) + 'px ' + fb; ctx.textAlign = o.a || 'left'; if (o.halo) { ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); } ctx.fillStyle = o.c || T.figInk; ctx.fillText(s, x, y); }
        function line(x1, y1, x2, y2, c, lw, dash) { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
        function arrow(x1, y1, x2, y2, c, lw) { var a = Math.atan2(y2 - y1, x2 - x1), q = Math.hypot(x2 - x1, y2 - y1), H = Math.min(9, q * 0.7); if (q < 2) return; line(x1, y1, x2 - H * 0.7 * Math.cos(a), y2 - H * 0.7 * Math.sin(a), c, lw); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - H * Math.cos(a - 0.45), y2 - H * Math.sin(a - 0.45)); ctx.lineTo(x2 - H * Math.cos(a + 0.45), y2 - H * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); }
        function dot(x, y, r, f, s, lw) { ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = s; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
        // ── 위에서 본 은하 (태양은 중심의 아래, 은경 90° 는 왼쪽)
        var cx0 = -st.d * sl, cy0 = -R0 + st.d * cl, pad = 2.6;
        var x0 = Math.min(-10.4, cx0 - pad), x1 = Math.max(10.4, cx0 + pad), y0 = Math.min(-11, cy0 - pad), y1 = Math.max(10, cy0 + pad), sc = M.s / Math.max(x1 - x0, y1 - y0), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
        function X(x) { return M.x + M.s / 2 + (x - mx) * sc; } function Y(y) { return M.y + M.s / 2 - (y - my) * sc; }
        text('북쪽에서 내려다본 은하', M.x + 2, 14, { b: 1, s: 12.5 });
        ctx.fillStyle = T.figPanel; ctx.fillRect(M.x, M.y, M.s, M.s); ctx.save(); ctx.beginPath(); ctx.rect(M.x, M.y, M.s, M.s); ctx.clip();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(X(0), Y(0), R0 * sc, 0, 2 * Math.PI); ctx.stroke();
        var R = gal(l, st.d); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1.2; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.arc(X(0), Y(0), R * sc, 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
        line(X(0), Y(0), X(0), Y(-R0), T.figMuted, 1, [4, 4]); line(X(0), Y(-R0), X(-60 * sl), Y(-R0 + 60 * cl), T.figMuted, 1.4);
        // 회전 방향(시계 방향) 표시
        var ra = R0 * sc * 0.86; ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(X(0), Y(0), ra, -0.95, -0.35); ctx.stroke(); arrow(X(0) + ra * Math.cos(-0.4), Y(0) + ra * Math.sin(-0.4), X(0) + ra * Math.cos(-0.29), Y(0) + ra * Math.sin(-0.29), T.figMuted, 1.6); text('회전', X(0) + ra * Math.cos(-0.65) - 4, Y(0) + ra * Math.sin(-0.65) + 14, { c: T.figMuted, a: 'right', s: 11.5 });
        var tp = tangent(k, l), tx, ty;
        if (tp) { tx = -tp.d * sl; ty = -R0 + tp.d * cl; line(X(0), Y(0), X(tx), Y(ty), T.figRed, 1.4, [5, 3]); dot(X(tx), Y(ty), 4.5, T.figPanel, T.figRed, 2); }
        dot(X(0), Y(0), 3.5, T.figInk, T.figInk); text('중심', X(0) + 8, Y(0) - 6, { halo: 1, s: 11.5 });
        // 속도 벡터: 230 km/s 를 2.6 kpc 길이로. 시계 방향이므로 (x, y) 에서 방향은 (y, −x)/R
        function vel(x, y, c) { var r = Math.hypot(x, y); if (r < 0.05) return; var v = Math.min(vc(k, r), 700) / V0 * 2.6; arrow(X(x), Y(y), X(x + v * y / r), Y(y - v * x / r), c, 2.2); }
        vel(0, -R0, T.figGreen); vel(cx0, cy0, T.figBlue);
        dot(X(0), Y(-R0), 5.5, T.figPaper, T.figInk, 1.6); dot(X(0), Y(-R0), 1.4, T.figInk, T.figInk, 1); text('태양', X(0) + 9, Y(-R0) + 15, { halo: 1 });
        dot(X(cx0), Y(cy0), 5.5, T.figBlue, T.figInk, 1.3); text('구름', X(cx0) + (sl >= 0 ? 10 : -10), Y(cy0) + 16, { halo: 1, a: sl >= 0 ? 'left' : 'right' });
        if (tp) text('접선점', X(tx) + (sl >= 0 ? -9 : 9), Y(ty) + 4, { halo: 1, c: T.figRed, a: sl >= 0 ? 'right' : 'left' });
        text(tp ? '화살표: 회전 속도(관성 기준틀)' : '이 방향에는 접선점이 없다', M.x + 8, tp ? M.y + M.s - 9 : M.y + 20, { halo: 1, c: tp ? T.figMuted : T.figRed, b: !tp, s: tp ? 11.5 : 13 });
        var bx = M.x + M.s - 10; line(bx - 5 * sc, M.y + M.s - 12, bx, M.y + M.s - 12, T.figInk, 2); text('5 kpc', bx - 2.5 * sc, M.y + M.s - 18, { a: 'center', s: 11, halo: 1 });
        ctx.restore(); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(M.x, M.y, M.s, M.s);
        // ── v_r(d)
        function frame(F, title, xn) { text(title, F.x - 44, F.y - 13, { b: 1, s: 12.5 }); ctx.fillStyle = T.figPanel; ctx.fillRect(F.x, F.y, F.w, F.h); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(F.x, F.y, F.w, F.h); text(xn, F.x + F.w / 2, F.y + F.h + 30, { a: 'center', c: T.figMuted, s: 11.5 }); }
        frame(A, '시선을 따라 본 시선속도 (km/s)', '태양에서의 거리 d (kpc)');
        var i, big = 20; for (i = 0; i <= 400; i++) big = Math.max(big, Math.abs(vr(k, l, i * 0.05))); if (tp) big = Math.max(big, Math.abs(tp.vr));
        var top = [50, 100, 200, 400, 600].filter(function (q) { return q >= big; })[0] || 600;
        function ax(d) { return A.x + d / 20 * A.w; } function ay(v) { return A.y + A.h / 2 - v / top * A.h / 2; }
        [0, 5, 10, 15, 20].forEach(function (d) { line(ax(d), A.y, ax(d), A.y + A.h, T.figLine, 0.5); text(String(d), ax(d), A.y + A.h + 15, { a: 'center', s: 11, c: T.figMuted }); });
        [-top, -top / 2, 0, top / 2, top].forEach(function (v) { line(A.x, ay(v), A.x + A.w, ay(v), v ? T.figLine : T.figInk, v ? 0.5 : 1); text((v > 0 ? '+' : '') + num(v, 0), A.x - 5, ay(v) + 4, { a: 'right', s: 11, c: T.figMuted }); });
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath(); for (i = 0; i <= 400; i++) { var yy = ay(vr(k, l, i * 0.05)); if (i) ctx.lineTo(ax(i * 0.05), yy); else ctx.moveTo(ax(0), yy); } ctx.stroke();
        var vv = vr(k, l, st.d), tw = k === 2 ? null : twin(l, st.d);
        if (tp && k !== 2) { line(ax(tp.d), ay(0), ax(tp.d), ay(tp.vr), T.figRed, 1.3, [4, 3]); dot(ax(tp.d), ay(tp.vr), 4, T.figPanel, T.figRed, 2); }
        if (tw != null) { line(ax(st.d), ay(vv), ax(tw), ay(vv), T.figMuted, 1.1, [3, 3]); dot(ax(tw), ay(vv), 4.5, T.figPanel, T.figBlue, 2); }
        dot(ax(st.d), ay(vv), 5, T.figBlue, T.figInk, 1.3);
        text('멀어진다', A.x + A.w - 5, A.y + 14, { a: 'right', s: 11, c: T.figMuted, halo: 1 }); text('다가온다', A.x + A.w - 5, A.y + A.h - 6, { a: 'right', s: 11, c: T.figMuted, halo: 1 });
        // ── 회전 곡선
        frame(B, '접선점에서 얻은 회전 곡선 (km/s)', '은하 중심에서의 거리 R (kpc)');
        var vt = k === 1 ? 600 : 300; function bX(r) { return B.x + r / 10 * B.w; } function bY(v) { return B.y + B.h - v / vt * B.h; }
        [0, 2, 4, 6, 8, 10].forEach(function (r) { line(bX(r), B.y, bX(r), B.y + B.h, T.figLine, 0.5); text(String(r), bX(r), B.y + B.h + 15, { a: 'center', s: 11, c: T.figMuted }); });
        [0, vt / 3, 2 * vt / 3, vt].forEach(function (v) { line(B.x, bY(v), B.x + B.w, bY(v), T.figLine, 0.5); text(num(v, 0), B.x - 5, bY(v) + 4, { a: 'right', s: 11, c: T.figMuted }); });
        ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y, B.w, B.h); ctx.clip(); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]); ctx.beginPath(); for (i = 1; i <= 200; i++) { var r = i * 0.05; if (i > 1) ctx.lineTo(bX(r), bY(vc(k, r))); else ctx.moveTo(bX(r), bY(vc(k, r))); } ctx.stroke(); ctx.setLineDash([]); ctx.restore();
        pts.forEach(function (p) { dot(bX(p.R), bY(p.v), 4.5, T.figRed, T.figInk, 1.2); });
        if (tp) dot(bX(tp.R), bY(tp.v), 5.5, 'transparent', T.figRed, 2);
        text('파선: 정해 둔 회전', B.x + B.w - 5, B.y + (k === 2 ? B.h - 20 : k === 1 ? 14 : 14), { a: 'right', s: 11, c: T.figMuted, halo: 1 });
        text(pts.length ? '찍은 점 ' + pts.length + '개' : '아직 찍은 점이 없다', B.x + B.w - 5, B.y + (k === 2 ? B.h - 6 : 28), { a: 'right', s: 11, c: T.figMuted, halo: 1 });
        rR.set(R.toFixed(1) + ' kpc'); rV.set((vv > 0.5 ? '+' : '') + num(vv, 0) + ' km/s' + (vv > 0.5 ? ' (멀어진다)' : vv < -0.5 ? ' (다가온다)' : ''));
        rT.set(tp ? 'R = ' + tp.R.toFixed(1) + ' kpc, 시선속도 ' + (tp.vr > 0.5 ? '+' : '') + num(tp.vr, 0) + ' km/s' : '접선점이 없다');
        rD.set(k === 2 ? '어디서나 0 이라 정할 수 없다' : tw != null ? tw.toFixed(1) + ' kpc' : '없다'); bP.disabled = !tp;
      }
      api.onResize(draw); draw();
    },
  });
})();
