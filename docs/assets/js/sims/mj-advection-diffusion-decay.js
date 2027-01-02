/* 해양학 4 ⑧ 이류–확산–붕괴 기둥(정상 상태).
   온위: w dθ/dz = Kz d²θ/dz²,  방사성 탄소: w dF/dz = Kz d²F/dz² − λF,  F = 1 + Δ/1000, λ = 1/8267 년
   해: F = A e^{r1 (z−위)} + B e^{r2 (z−바닥)},  r = (w ± √(w² + 4 Kz λ)) / (2 Kz).  z 는 위가 양(m). */
Sims.register('mj-advection-diffusion-decay', {
  title: '이류–확산–붕괴 기둥 — 온위는 비만, 방사성 탄소는 빠르기까지',
  caption: '먼저 왼쪽 곡선이 예제 11의 네 값(빈 동그라미)을 지나도록 용승 속도와 확산 계수를 맞춰 보자. 맞는 짝은 하나가 아니다. 맞춘 뒤 「둘 다 2배」를 누르면 온위 곡선은 제자리인데 방사성 탄소 곡선만 옮겨 간다. 빨리 도는 기둥일수록 덜 늙는다. ' +
    '단순화: 용승 속도와 확산 계수가 깊이에 따라 변하지 않고 수평 흐름이 없는 정상 상태이며, 1000 m 와 4000 m 의 값은 붙들어 둔다. 바닥으로 들어오는 물의 길과 알갱이가 실어 오는 탄소는 넣지 않았다.',
  init: function (api) {
    var ID = 'mj-advection-diffusion-decay', YR = 3.156e7, LAM = 1 / (8267 * YR), TOP = -1000, BOT = -4000, EX = [[4.00, 1000], [2.05, 2000], [1.41, 3000], [1.20, 4000]];
    var st = { w: 2.0, lk: -4, tb: 1.2, tt: 4.0, cb: -160, ct: -160 }, ghost = null;
    function column(p, lam, vb, vt) {
      var w = p.w / YR, K = Math.pow(10, p.lk), s = Math.sqrt(w * w + 4 * K * lam), r1 = (w + s) / (2 * K), r2 = (w - s) / (2 * K), H = TOP - BOT;
      var e1 = Math.exp(-r1 * H), e2 = Math.exp(r2 * H), d = 1 - e1 * e2, A = (vt - vb * e2) / d, B = (vb - vt * e1) / d;
      return function (dep) { var z = -dep; return A * Math.exp(r1 * (z - TOP)) + B * Math.exp(r2 * (z - BOT)); };
    }
    function model(p) {
      var th = column(p, 0, p.tb, p.tt), F = column(p, LAM, 1 + p.cb / 1000, 1 + p.ct / 1000), c = function (d) { return (F(d) - 1) * 1000; };
      var m = Infinity, md = 1000, d, v; for (d = 1000; d <= 4000; d += 5) { v = c(d); if (v < m) { m = v; md = d; } }
      return { th: th, c: c, min: m, md: md, D: Math.pow(10, p.lk) / (p.w / YR) };
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.95 : 0.6; }, label: '왼쪽은 깊이에 따른 온위, 오른쪽은 깊이에 따른 방사성 탄소의 그래프. 깊이는 아래로 갈수록 깊다' }), ctx = cv.ctx;
    var rD = api.readout('D* = Kz / w '), rT = api.readout('온위 2000 · 3000 m '), rC = api.readout('Δ¹⁴C 2000 · 3000 m '), rM = api.readout('가장 늙은 자리 '), rN = api.readout('알림 ');
    function mn(v, n) { return v.toFixed(n).replace('-', '−'); }
    function sci(v) { var e = Math.floor(Math.log(v) / Math.LN10 + 1e-9), q = (v / Math.pow(10, e)).toFixed(1); if (q === '10.0') { q = '1.0'; e++; } return q + '×10' + String(e).replace('-', '⁻').replace(/\d/g, function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }); }
    function sl(k, key, label, a, b, s, f) { return api.slider({ id: ID + '-' + k, label: label, min: a, max: b, step: s, value: st[key], format: f, onInput: function (v) { st[key] = +v; note = ''; draw(); } }); }
    var note = '';
    var sw = sl('w', 'w', '용승 속도 w', 0.5, 6.5, 0.01, function (v) { return (+v).toFixed(2) + ' m/년'; });
    var sk = sl('k', 'lk', '확산 계수 Kz (로그 눈금)', -5, Math.log(5e-4) / Math.LN10, 0.001, function (v) { return sci(Math.pow(10, +v)) + ' m²/s'; });
    var stt = sl('tt', 'tt', '1000 m 의 온위', 3, 8, 0.1, function (v) { return (+v).toFixed(1) + ' ℃'; });
    var stb = sl('tb', 'tb', '바닥의 온위', 0, 3, 0.1, function (v) { return (+v).toFixed(1) + ' ℃'; });
    var sct = sl('ct', 'ct', '1000 m 의 Δ¹⁴C', -240, -60, 5, function (v) { return mn(+v, 0) + ' ‰'; });
    var scb = sl('cb', 'cb', '바닥의 Δ¹⁴C', -240, -60, 5, function (v) { return mn(+v, 0) + ' ‰'; });
    var G = api.group();
    function put(p) { var g = ghost, n = note; sw.set(p.w); sk.set(p.lk); stt.set(p.tt); stb.set(p.tb); sct.set(p.ct); scb.set(p.cb); for (var k in p) st[k] = p[k]; ghost = g; note = n; draw(); }
    function copy() { var o = {}; for (var k in st) o[k] = st[k]; return o; }
    api.button('예제 11의 바다', function () { ghost = null; note = ''; put({ w: 3.156, lk: Math.log(9e-5) / Math.LN10, tt: 4, tb: 1.2, ct: -160, cb: -160 }); }, { parent: G });
    function scale(f) {
      var p = copy(), w = p.w * f, lk = p.lk + Math.log(f) / Math.LN10;
      if (w > 6.5 || w < 0.5 || lk > Math.log(5e-4) / Math.LN10 + 1e-9 || lk < -5) { note = '손잡이의 범위를 벗어나 바꾸지 않았다'; draw(); return; }
      ghost = p; p = copy(); p.w = w; p.lk = lk; note = '점선은 바꾸기 전의 곡선'; put(p);
    }
    api.button('둘 다 2배', function () { scale(2); }, { parent: G, primary: true });
    api.button('둘 다 절반', function () { scale(0.5); }, { parent: G });
    api.button('지금 곡선을 점선으로 남기기', function () { ghost = copy(); note = '점선은 남겨 둔 곡선'; draw(); }, { parent: G });
    api.button('점선 지우기', function () { ghost = null; note = ''; draw(); }, { parent: G });
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, s = w < 560, m = model(st), g = ghost && model(ghost), i;
      function tx(str, x, y, col, a, b, sz, bg) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = a || 'left'; ctx.textBaseline = 'middle'; ctx.strokeStyle = bg || t.figPanel; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeText(str, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(str, x, y); }
      function ln(a, col, lw, d) { ctx.beginPath(); a.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function arr(x, y0, y1, col) { var k = y1 > y0 ? 1 : -1; ln([[x, y0], [x, y1 - 7 * k]], col, 3); ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x - 5, y1 - 10 * k); ctx.lineTo(x + 5, y1 - 10 * k); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      ctx.clearRect(0, 0, w, h);
      var pw = s ? w - 68 : Math.round(w * 0.5) - 72, ph = s ? Math.round(h / 2) - 84 : h - 84, B = [{ x: 50, y: 34 }, s ? { x: 50, y: Math.round(h / 2) + 32 } : { x: Math.round(w * 0.5) + 54, y: 34 }];
      function frame(b, a0, a1, q, title, xl) {
        b.X = function (v) { return b.x + pw * (v - a0) / (a1 - a0); }; b.Y = function (d) { return b.y + ph * (d - 1000) / 3000; };
        ctx.fillStyle = t.figPanel; ctx.fillRect(b.x, b.y, pw, ph); tx(title, b.x + pw / 2, b.y - 17, t.figInk, 'center', true, 13, t.figPaper);
        var v; for (v = Math.ceil(a0 / q - 1e-9) * q; v <= a1 + 1e-9; v += q) { ln([[b.X(v), b.y], [b.X(v), b.y + ph]], t.figLine, 0.5); tx(String(Math.round(v * 10) / 10).replace('-', '−'), b.X(v), b.y + ph + 13, t.figInk, 'center', false, 11, t.figPaper); }
        for (v = 1000; v <= 4000; v += 500) { ln([[b.x, b.Y(v)], [b.x + pw, b.Y(v)]], t.figLine, 0.5); tx(String(v), b.x - 6, b.Y(v), t.figInk, 'right', false, 11, t.figPaper); }
        tx(xl, b.x + pw / 2, b.y + ph + 32, t.figInk, 'center', false, 12, t.figPaper); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(b.x, b.y, pw, ph);
        tx('깊이 (m)', b.x - 44, b.y - 17, t.figInk, 'left', false, 11, t.figPaper);
      }
      function crv(b, f) { var o = [], d; for (d = 1000; d <= 4000; d += 20) o.push([b.X(f(d)), b.Y(d)]); return o; }
      var A = B[0], C = B[1], hi = Math.max(st.tt, 4.5), lo = Math.min(1, Math.floor(st.tb));
      frame(A, lo, hi + 0.1, 1, '온위 θ', '온위 (℃)');
      var cmin = Math.min(m.min, g ? g.min : 0, -200), cmax = Math.max(st.ct, st.cb, g ? Math.max(ghost.ct, ghost.cb) : -999, -150) + 10, q = cmax - cmin > 250 ? 100 : cmax - cmin > 110 ? 50 : 20;
      frame(C, Math.floor((cmin - 4) / q) * q, cmax, q, '방사성 탄소 Δ¹⁴C', 'Δ¹⁴C (‰, 왼쪽일수록 늙은 물)');
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, A.y - 6, pw + 6, ph + 12); ctx.clip();
      ln(crv(A, m.th), t.figRed, 3); if (g) ln(crv(A, g.th), t.figInk, 1.6, [4, 4]);
      if (Math.abs(st.tt - 4) < 1e-9 && Math.abs(st.tb - 1.2) < 1e-9) { EX.forEach(function (p) { ctx.beginPath(); ctx.arc(A.X(p[0]), A.Y(p[1]), 5, 0, 7); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.8; ctx.stroke(); }); tx('빈 동그라미: 예제 11의 값', A.x + pw - 8, A.y + ph - 14, t.figInk, 'right', false, 11); }
      ctx.restore();
      var ax = A.x + pw * 0.62, ay = A.y + ph * 0.5; arr(ax, ay + ph * 0.26, ay, t.figBlue); tx('w: 찬물이', ax + 9, ay + ph * 0.12, t.figBlue, 'left', false, 11); tx('올라옴', ax + 9, ay + ph * 0.12 + 15, t.figBlue, 'left', false, 11);
      arr(ax + Math.min(84, pw * 0.22), ay - ph * 0.19, ay + ph * 0.05, t.figViolet); tx('섞임: 열이 내려감', A.x + pw - 8, ay - ph * 0.24, t.figViolet, 'right', false, 11);
      ctx.save(); ctx.beginPath(); ctx.rect(C.x, C.y - 6, pw, ph + 12); ctx.clip(); ln(crv(C, m.c), t.figGreen, 3); if (g) ln(crv(C, g.c), t.figInk, 1.6, [4, 4]); ctx.restore();
      if (m.md > 1000 && m.md < 4000) { ctx.beginPath(); ctx.arc(C.X(m.min), C.Y(m.md), 5, 0, 7); ctx.fillStyle = t.figGreen; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.stroke(); tx('최저', C.X(m.min) + 10, C.Y(m.md), t.figInk, 'left', true, 12); }
      if (g) { var lf = C.X(Math.min(st.cb, ghost.cb)) > C.x + pw * 0.5; tx('점선: 견줄 곡선', lf ? C.x + 8 : C.x + pw - 8, C.y + ph - 14, t.figInk, lf ? 'left' : 'right', false, 11); }
      rD.set(m.D >= 9950 ? (m.D / 1000).toFixed(0) + ' km' : Math.round(m.D / 10) * 10 + ' m'); rT.set(m.th(2000).toFixed(2) + ' · ' + m.th(3000).toFixed(2) + ' ℃');
      rC.set(mn(m.c(2000), 0) + ' · ' + mn(m.c(3000), 0) + ' ‰'); rM.set(m.md > 1000 && m.md < 4000 ? Math.round(m.md / 50) * 50 + ' m 부근, ' + mn(m.min, 0) + ' ‰' : '기둥의 끝');
      rN.set(note || (m.D < 300 ? '확산이 약해 변화가 1000 m 가까이에 몰린다' : m.D > 3000 ? '확산이 세어 곡선이 곧은 선에 가깝다' : '곡선의 휜 정도는 D* 하나가 정한다'));
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
