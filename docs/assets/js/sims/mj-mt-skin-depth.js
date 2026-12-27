/* 지구물리학 8 ⑪~⑬: 두 층 땅의 자기 지전류 곡선과 깊이에 따른 전기장(시간 인자 e^{+iωt}) */
Sims.register('mj-mt-skin-depth', {
  title: '표피 깊이와 자기 지전류 곡선',
  caption: '주기를 짧은 쪽에서 긴 쪽으로 옮기며 전기장이 어느 깊이까지 드는지(왼쪽)와 두 곡선의 짚은 점(오른쪽)을 함께 보자. 「위아래 바꾸기」를 누르면 위상이 45° 의 반대쪽으로 넘어간다. 정적 편이는 겉보기 비저항 곡선만 통째로 옮기고 위상은 그대로 둔다. '
    + '땅은 수평한 두 층(아래층은 끝없이 깊다)이고 원천은 평면파, 전도 전류만 있다고 놓았다. 왼쪽 표시선 δ₁ 은 온 땅이 위층과 같을 때의 표피 깊이라, 두 층 땅에서는 진폭이 꼭 37 % 가 되는 자리가 아니다. 깊이는 로그 눈금이다.',
  init: function (api) {
    var ID = 'mj-mt-skin-depth', MU = 4e-7 * Math.PI, r1 = 100, r2 = 10, h = 1, Tp = 1, g = 1, lock = false, box = null;
    function mul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
    function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
    function div(a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }
    function sc(a, k) { return [a[0] * k, a[1] * k]; }
    function ex(a) { var e = Math.exp(a[0]); return [e * Math.cos(a[1]), e * Math.sin(a[1])]; }
    function gam(r, T) { var k = Math.sqrt(Math.PI / T * MU / r); return [k, k]; }           // γ = √(iωμ₀/ρ)
    function imp(r, T) { var k = Math.sqrt(Math.PI / T * MU * r); return [k, k]; }           // √(iωμ₀ρ)
    function tanh(z) { var e = ex(sc(z, -2)); return div([1 - e[0], -e[1]], [1 + e[0], e[1]]); }
    function mt(T) {   // 본문의 두 층 식 Z = Z1 (Z2 + Z1 tanh γ1h)/(Z1 + Z2 tanh γ1h)
      var a = imp(r1, T), b = imp(r2, T), t = tanh(sc(gam(r1, T), h * 1000)), Z = mul(a, div(add(b, mul(a, t)), add(a, mul(b, t))));
      return { r: (Z[0] * Z[0] + Z[1] * Z[1]) / (2 * Math.PI / T * MU), p: Math.atan2(Z[1], Z[0]) * 180 / Math.PI };
    }
    function field(z, T) {   // |E(z)/E(0)|, z 는 km. 위층: 내려가는 파 + 경계에서 되돌아온 파
      var a = imp(r1, T), b = imp(r2, T), R = div(add(b, sc(a, -1)), add(b, a)), k = gam(r1, T), H = h * 1000, d = add([1, 0], mul(R, ex(sc(k, -2 * H)))), z1 = Math.min(z * 1000, H);
      var E = div(add(ex(sc(k, -z1)), mul(R, ex(sc(k, z1 - 2 * H)))), d); if (z * 1000 > H) E = mul(E, ex(sc(gam(r2, T), -(z * 1000 - H)))); return Math.hypot(E[0], E[1]);
    }
    function sg(v, n) { n = n || 3; if (!v) return '0'; var e = Math.floor(Math.log10(Math.abs(v)) + 1e-9), d = Math.max(0, n - 1 - e); return (+v.toPrecision(n)).toFixed(d); }
    function rd(v) { return +v.toPrecision(3); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.35 : 0.66; }, label: '왼쪽은 두 층 땅과 깊이에 따른 전기장, 오른쪽은 겉보기 비저항과 위상의 곡선' }), ctx = cv.ctx;
    var oR = api.readout('겉보기 비저항 '), oP = api.readout('위상 ψ '), oD = api.readout('위층만의 표피 깊이 δ₁ '), oE = api.readout('경계에 닿은 전기장 '), oS = api.readout('읽기 ');
    function lg(id, label, lo, hi, get, put, unit) { return api.slider({ id: ID + '-' + id, label: label, min: Math.log10(lo), max: Math.log10(hi), step: 'any', value: Math.log10(get()), format: function (v) { return sg(Math.pow(10, v)) + unit; }, onInput: function (v) { if (lock) return; put(Math.min(hi, Math.max(lo, rd(Math.pow(10, v))))); draw(); } }); }
    var g0 = api.group();
    api.button('위아래 바꾸기', function () { var t = r1; r1 = r2; r2 = t; sync(); draw(); }, { primary: true, parent: g0 });
    api.button('처음 값으로', function () { r1 = 100; r2 = 10; h = 1; Tp = 1; g = 1; sync(); draw(); }, { parent: g0 });
    var sl = [lg('t', '주기 T', 1e-3, 1e4, function () { return Tp; }, function (v) { Tp = v; }, ' s'), lg('r1', '위층 ρ₁', 1, 1e4, function () { return r1; }, function (v) { r1 = v; }, ' Ω·m'), lg('r2', '아래층 ρ₂', 1, 1e4, function () { return r2; }, function (v) { r2 = v; }, ' Ω·m'),
      lg('h', '위층 두께 h', 0.1, 100, function () { return h; }, function (v) { h = v; }, ' km'), lg('g', '정적 편이 g', 0.3, 3, function () { return g; }, function (v) { g = v; }, '배')];
    function sync() { lock = true; [Tp, r1, r2, h, g].forEach(function (v, k) { sl[k].set(Math.log10(v)); }); lock = false; }
    function draw() {
      var T = api.tokens(), w = cv.w, H = cv.h, sm = w < 560, i, m = mt(Tp), d1 = 0.503 * Math.sqrt(r1 * Tp);
      ctx.clearRect(0, 0, w, H); ctx.textBaseline = 'middle';
      function lab(s, x, y, al, c, b, z) { ctx.font = (b ? 'bold ' : '') + (z || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = c || T.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, c, lw, d) { ctx.strokeStyle = c; ctx.lineWidth = lw || 1; ctx.setLineDash(d || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
      function path(p, c, lw, d, b) { ctx.save(); ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip(); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash(d || []); ctx.beginPath(); p.forEach(function (q, k) { ctx[k ? 'lineTo' : 'moveTo'](q[0], q[1]); }); ctx.stroke(); ctx.restore(); }
      function ten(k) { return k < -1 ? '10' + { '-2': '⁻²', '-3': '⁻³' }[k] : k === 4 ? '10⁴' : '' + (k < 0 ? 0.1 : Math.pow(10, k)); }
      var L = sm ? { x: 48, y: 46, w: w - 62, h: H * 0.34 - 46 } : { x: 48, y: 46, w: w * 0.4 - 48, h: H - 90 };
      var A = sm ? { x: 48, y: H * 0.34 + 66, w: w - 62, h: H * 0.29 - 50 } : { x: w * 0.4 + 60, y: 46, w: w * 0.6 - 74, h: H * 0.5 - 76 };
      var B = { x: A.x, w: A.w, y: sm ? H * 0.67 + 40 : H * 0.5 + 18, h: 0 }; B.h = H - 44 - B.y; box = [A, B];
      /* 단면과 전기장 */
      var zr = Math.log10(3000); function zy(z) { return L.y + (Math.log10(z) + 1) / zr * L.h; } function ax(v) { return L.x + v * L.w; }
      var yh = zy(h); ctx.fillStyle = T.figSoftAmber; ctx.fillRect(L.x, L.y, L.w, yh - L.y); ctx.fillStyle = T.figSoftBlue; ctx.fillRect(L.x, yh, L.w, L.y + L.h - yh);
      [0.1, 1, 10, 100, 300].forEach(function (z) { ln(L.x - 5, zy(z), L.x, zy(z), T.figLine); lab('' + z, L.x - 8, zy(z), 'right', T.figMuted, false, 11); });
      [0, 0.5, 1].forEach(function (v) { ln(ax(v), L.y, ax(v), L.y + L.h, T.figLine, 0.6); lab('' + v, ax(v), L.y + L.h + 12, 'center', T.figMuted, false, 11); });
      ln(L.x, yh, L.x + L.w, yh, T.figInk, 2); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L.x, L.y, L.w, L.h);
      lab('깊이 (km, 로그)', 4, 14, 'left', T.figMuted); lab('전기장의 진폭 |E(z)|/|E(0)|', L.x + L.w / 2, L.y + L.h + 30, 'center', T.figBlue, true);
      var p = [], E = 0; for (i = 0; i <= 140; i++) { var z = Math.pow(10, -1 + zr * i / 140); p.push([ax(field(z, Tp)), zy(z)]); } path(p, T.figBlue, 2.8, [], { x: L.x, y: L.y, w: L.w + 3, h: L.h });
      function chip(s, x, y, al, c) { ctx.font = 'bold 12px ' + T.fontBody; var q = ctx.measureText(s).width; ctx.globalAlpha = 0.85; ctx.fillStyle = T.figPaper; ctx.fillRect(al === 'right' ? x - q - 3 : x - 3, y - 8, q + 6, 16); ctx.globalAlpha = 1; lab(s, x, y, al, c, true); }
      var y1 = Math.max(L.y + 12, yh - 13), y2 = Math.min(L.y + L.h - 12, yh + 13); if (y2 - y1 < 18) { if (y1 <= L.y + 12) y2 = y1 + 19; else y1 = y2 - 19; }
      chip('위층 ' + sg(r1) + ' Ω·m', L.x + 8, y1, 'left', T.figInk); chip('아래층 ' + sg(r2) + ' Ω·m', L.x + 8, y2, 'left', T.figInk);
      if (d1 >= 0.1 && d1 <= 300) { var yd = zy(d1); ln(L.x, yd, L.x + L.w, yd, T.figRed, 1.8, [6, 4]); chip('δ₁ = ' + sg(d1) + ' km', L.x + L.w - 8, yd + (yd > L.y + L.h - 24 ? -11 : 11), 'right', T.figRed); } else chip(d1 < 0.1 ? 'δ₁ < 0.1 km ↑' : 'δ₁ > 300 km ↓', L.x + L.w - 8, d1 < 0.1 ? L.y + 12 : L.y + L.h - 12, 'right', T.figRed);
      /* 곡선 */
      function tx(b, t) { return b.x + (Math.log10(t) + 3) / 7 * b.w; } function ry(r) { return A.y + A.h - Math.log10(r) / 4 * A.h; } function phy(v) { return B.y + B.h - v / 90 * B.h; }
      [A, B].forEach(function (b) { ctx.fillStyle = T.figPanel; ctx.fillRect(b.x, b.y, b.w, b.h); for (i = -3; i <= 4; i++) { ln(tx(b, Math.pow(10, i)), b.y, tx(b, Math.pow(10, i)), b.y + b.h, T.figLine, 0.6); lab(ten(i), tx(b, Math.pow(10, i)), b.y + b.h + 12, 'center', T.figMuted, false, 11); } });
      for (i = 0; i <= 4; i++) { ln(A.x, ry(Math.pow(10, i)), A.x + A.w, ry(Math.pow(10, i)), T.figLine, 0.6); lab(ten(i), A.x - 6, ry(Math.pow(10, i)), 'right', T.figMuted, false, 11); }
      [0, 45, 90].forEach(function (v) { ln(B.x, phy(v), B.x + B.w, phy(v), v === 45 ? T.figInk : T.figLine, v === 45 ? 1.4 : 0.6, v === 45 ? [7, 4] : []); lab(v + '°', B.x - 6, phy(v), 'right', T.figMuted, false, 11); });
      [A, B].forEach(function (b) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(b.x, b.y, b.w, b.h); });
      lab('겉보기 비저항 ρₐ (Ω·m, 로그)', A.x, A.y - 14, 'left', null, true); lab('위상 ψ', B.x, B.y - 14, 'left', null, true); lab('주기 T (s, 로그)', B.x + B.w / 2, B.y + B.h + 30, 'center');
      var pr = [], p0 = [], pp = []; for (i = 0; i <= 140; i++) { var t = Math.pow(10, -3 + i / 20), q = mt(t); p0.push([tx(A, t), ry(q.r)]); pr.push([tx(A, t), ry(q.r * g * g)]); pp.push([tx(B, t), phy(q.p)]); }
      if (Math.abs(g - 1) > 1e-6) { path(p0, T.figMuted, 1.8, [5, 5], A); lab('점선: 편이가 없을 때', A.x + 8, A.y + 13, 'left', T.figMuted, false, 11.5); }
      path(pr, T.figBlue, 2.8, [], A); path(pp, T.figViolet, 2.8, [], B);
      [A, B].forEach(function (b) { ln(tx(b, Tp), b.y, tx(b, Tp), b.y + b.h, T.figRed, 1, [2, 3]); });
      function dot(x, y, b) { ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(x, Math.max(b.y, Math.min(b.y + b.h, y)), 5.5, 0, 7); ctx.fill(); } dot(tx(A, Tp), ry(m.r * g * g), A); dot(tx(B, Tp), phy(m.p), B);
      oR.set(sg(m.r * g * g) + ' Ω·m'); oP.set(m.p.toFixed(1) + '°'); oD.set(sg(d1) + ' km'); E = 100 * field(h, Tp); oE.set(E < 0.1 ? '0.1 % 미만' : sg(E, 2) + ' %');
      oS.set(m.p > 47 ? 'ψ > 45°: 깊은 쪽이 더 잘 통한다' : m.p < 43 ? 'ψ < 45°: 깊은 쪽이 저항이 크다' : 'ψ ≈ 45°: 이 주기에서는 고른 땅과 거의 같다');
    }
    cv.canvas.style.cursor = 'crosshair';
    cv.canvas.addEventListener('click', function (e) { var q = cv.canvas.getBoundingClientRect(), x = e.clientX - q.left, y = e.clientY - q.top; box.forEach(function (b) { if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { Tp = rd(Math.pow(10, -3 + 7 * (x - b.x) / b.w)); sync(); draw(); } }); });
    sync(); draw(); api.onResize(draw);
  }
});
