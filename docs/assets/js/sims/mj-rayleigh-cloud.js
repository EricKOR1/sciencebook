/* 지구화학 5 구름의 여행과 레일리 분별(⑥·⑦): R = R₀F^(α−1), 닫힌계 R = R₀/(F+α(1−F)). 산소와 수소를 함께 셈한다.
   산소의 실험식은 상수항 2.0667 을 2.1230 로 0.06 ‰ 옮겨 17 ℃ 에서 본문의 α = 1.0100 이 되게 했다. */
Sims.register('mj-rayleigh-cloud', {
  title: '구름의 여행과 레일리 분별',
  caption: '비로 잃은 몫을 늘려 구름을 바다에서 내륙으로 보내 보자. 비는 언제나 그 순간의 수증기보다 무거운데도, 잃을수록 남은 수증기도 비도 모인 비도 모두 도표의 왼쪽 아래(가벼운 쪽)로 간다. 「비가 구름에 남는다」로 바꾸면 수증기의 변화가 분별의 크기에서 멈춘다. 거의 다 잃으면 도표의 기울기가 8 에서 벗어나 d 도 10 에서 멀어진다(극지의 눈에서 d 를 곧바로 읽지 못하는 까닭). ' +
    '단순화: 여행하는 동안 응결 온도, 곧 분별 계수가 일정하다고 보고 본문의 식으로 셈했다(실제로는 식으면서 α 가 커진다). 산소의 α 는 실험식을 17 ℃ 에서 본문의 표·예제와 같은 1.0100 이 되게 맞춘 것이다. 응결은 평형이고 비가 떨어지며 다시 증발하는 일, 새 수증기가 섞이는 일은 넣지 않았다. 단면의 모양과 구름의 자리는 모식이다.',
  init: function (api) {
    var ID = 'mj-rayleigh-cloud', st = { loss: 0.4, t: 17, open: true };
    var O0 = -11.0, D0 = -78;
    function al(t) { var T = t + 273.15, i = 1e6 / (T * T); return { o: Math.exp((1.137 * i - 415.6 / T - 2.1230) / 1000), d: Math.exp((24.844 * i - 76248 / T + 52.612) / 1000) }; }
    /* 남은 수증기 v, 그때의 비 r, 모인 비 a 의 δ */
    function one(d0, a, F, open) {
      var R0 = 1000 + d0, v = open ? R0 * Math.pow(F, a - 1) : R0 / (F + a * (1 - F)), r = a * v;
      return { v: v - 1000, r: r - 1000, a: (open ? (F < 1 ? R0 * (1 - Math.pow(F, a)) / (1 - F) : R0 * a) : r) - 1000 };
    }
    function calc(F, open) { var a = al(st.t), o = one(O0, a.o, F, open), d = one(D0, a.d, F, open); return { v: [o.v, d.v], r: [o.r, d.r], a: [o.a, d.a], al: a }; }
    function n1(x) { var s = Math.abs(x).toFixed(1); return (s === '0.0' ? '' : x < 0 ? '−' : '+') + s; }
    function ex(p) { return p[1] - 8 * p[0]; }
    function fmt(p) { return 'δ¹⁸O ' + n1(p[0]) + ', δD ' + n1(p[1]) + ' ‰ (d ' + n1(ex(p)) + ')'; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.35 : 0.88; }, label: '위는 바다, 해안, 산맥, 내륙으로 가며 비를 뿌리는 구름의 단면. 아래 왼쪽은 δD 와 δ¹⁸O 도표에 천수선과 남은 수증기·그때의 비·모인 비의 점, 아래 오른쪽은 남은 수증기의 몫 F 에 따른 δ¹⁸O 곡선.' });
    var ctx = cv.ctx;
    var rv = api.readout('남은 수증기 '), rr = api.readout('그때의 비 '), ra = api.readout('모인 비 '), rx = api.readout('분별 계수 ');
    var sL = api.slider({ id: ID + '-loss', label: '비로 잃은 몫', min: 0, max: 95, step: 1, value: 40, format: function (v) { return v + ' % (F = ' + (1 - v / 100).toFixed(2) + ')'; }, onInput: function (v) { if (run && Math.abs(v - acc) > 1) stop(); st.loss = v / 100; draw(); } });
    api.slider({ id: ID + '-t', label: '응결 온도', min: 0, max: 25, step: 1, value: 17, format: function (v) { return v + ' ℃'; }, onInput: function (v) { st.t = v; draw(); } });
    var g = api.group(), b1 = api.button('비가 떠난다(레일리)', function () { mode(true); }, { parent: g, toggle: true, pressed: true }), b2 = api.button('비가 구름에 남는다(닫힌계)', function () { mode(false); }, { parent: g, toggle: true });
    var run = false, acc = 0, bP = api.button('구름 보내기', function () { if (run) { stop(); return; } acc = st.loss >= 0.95 ? 0 : st.loss * 100; sL.set(Math.round(acc)); run = true; bP.textContent = '멈춤'; loop.play(); }, { primary: true });
    function stop() { run = false; loop.pause(); bP.textContent = '구름 보내기'; }
    function mode(o) { st.open = o; b1.setAttribute('aria-pressed', o ? 'true' : 'false'); b2.setAttribute('aria-pressed', o ? 'false' : 'true'); draw(); }

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, F = 1 - st.loss, c = calc(F, st.open), i;
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      function tx(q, x, y, col, a, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = a || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(q, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(q, x, y); }
      function ln(a, col, lw, dash) { if (a.length < 2) return; ctx.beginPath(); a.forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(dash || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function shape(a, f, s) { ctx.beginPath(); a.forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); if (s) { ctx.strokeStyle = s; ctx.lineWidth = 1.4; ctx.stroke(); } }
      /* 표식: 수증기 = 동그라미, 그때의 비 = 세모, 모인 비 = 네모 */
      function mark(k, x, y) { if (k === 'v') { ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fillStyle = t.figBlue; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; ctx.stroke(); } else if (k === 'r') shape([[x, y - 7], [x + 7, y + 6], [x - 7, y + 6]], t.figGreen, t.figInk); else shape([[x - 5.5, y - 5.5], [x + 5.5, y - 5.5], [x + 5.5, y + 5.5], [x - 5.5, y + 5.5]], t.figAmber, t.figInk); }
      /* ── 위: 단면 ── */
      var L = 12, W = w - 24, T = 10, H = small ? 190 : h * 0.34, X = function (u) { return L + W * u; }, sea = T + H - 26;
      ctx.save(); ctx.beginPath(); ctx.rect(L, T, W, H); ctx.clip();
      ctx.fillStyle = t.figSoftBlue; ctx.fillRect(L, T, W, H);
      function gy(u) { var m = Math.exp(-Math.pow((u - 0.58) / 0.085, 2)) * H * 0.42, pl = u > 0.58 ? H * 0.13 : 0, cst = u > 0.26 ? Math.min(1, (u - 0.26) / 0.08) * H * 0.04 : 0; return sea - cst - Math.max(m, pl); }
      var land = [[X(0.26), T + H]]; for (i = 0; i <= 90; i++) { var u = 0.26 + 0.74 * i / 90; land.push([X(u), gy(u)]); } land.push([X(1), T + H]);
      ctx.fillStyle = t.figBlue; ctx.globalAlpha = 0.45; ctx.fillRect(L, sea, W * 0.27, H); ctx.globalAlpha = 1; ln([[X(0), sea], [X(0.262), sea]], t.figBlue, 2);
      shape(land, t.figSoftGreen, t.figGreen);
      var p = st.loss / 0.95, cu = 0.12 + 0.76 * p, r = (small ? 25 : 34) * Math.sqrt(0.3 + 0.7 * F), cyy = T + (small ? 54 : H * 0.23 + 14), cxx = X(cu);
      if (st.open && st.loss > 0) { for (i = 0; i < 16; i++) { var rx0 = cxx + (i / 15 - 0.5) * r * 2.6, top = cyy + r * 0.6, bot = gy(Math.max(0, Math.min(1, (rx0 - L) / W))), fr = ((i * 0.618) % 1) * 0.9, y0 = top + (bot - top) * fr; ln([[rx0, y0], [rx0 - 2, Math.min(bot, y0 + 9)]], t.figGreen, 2); } }
      [[-1.05, 0.12, 0.62], [-0.45, -0.28, 0.75], [0.3, -0.33, 0.85], [0.98, 0.06, 0.66], [0, 0.25, 0.8]].forEach(function (q) { ctx.beginPath(); ctx.arc(cxx + q[0] * r, cyy + q[1] * r, q[2] * r + 1.5, 0, 7); ctx.fillStyle = t.figInk; ctx.fill(); });
      [[-1.05, 0.12, 0.62], [-0.45, -0.28, 0.75], [0.3, -0.33, 0.85], [0.98, 0.06, 0.66], [0, 0.25, 0.8]].forEach(function (q) { ctx.beginPath(); ctx.arc(cxx + q[0] * r, cyy + q[1] * r, q[2] * r, 0, 7); ctx.fillStyle = t.figPanel; ctx.fill(); });
      if (!st.open) { var nd = Math.round(st.loss * 26); for (i = 0; i < nd; i++) { var an = i * 2.4, rr0 = Math.sqrt((i + 0.5) / 26) * r; ctx.beginPath(); ctx.arc(cxx + Math.cos(an) * rr0 * 1.35, cyy + Math.sin(an) * rr0 * 0.72, 2.4, 0, 7); ctx.fillStyle = t.figGreen; ctx.fill(); } }
      [['바다', 0.12], ['해안', 0.33], ['산맥', 0.58], ['내륙', 0.86]].forEach(function (q) { tx(q[0], X(q[1]), T + H - 12, t.figInk, 'center', true, 13); });
      ctx.restore(); ctx.strokeStyle = t.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, T, W, H);
      tx('남은 수증기 ' + Math.round(F * 100) + ' %', Math.max(L + 62, Math.min(L + W - 62, cxx)), T + (small ? 12 : 13), t.figBlue, 'center', true, 12);
      /* 범례 */
      var ly = T + H + 18, lx = L + 8, step = small ? W / 3 : 130; [['v', '남은 수증기'], ['r', '그때의 비'], ['a', '모인 비']].forEach(function (q, k) { mark(q[0], lx + k * step, ly); tx(q[1], lx + 13 + k * step, ly, t.figInk, 'left', false, 12); });
      if (!st.open && !small) tx('닫힌계에서는 그때의 비와 모인 비가 같다', lx + 3 * step, ly, t.figMuted, 'left', false, 12);
      if (!st.open && small) tx('닫힌계에서는 그때의 비와 모인 비가 같다', lx, ly + 18, t.figMuted, 'left', false, 12);
      /* ── 아래 그래프 둘 ── */
      var gt = ly + (small ? 58 : 42), gH = small ? (h - gt - 124) / 2 : h - gt - 42, gW = small ? w - 64 - 10 : w / 2 - 78, B = { L: 58, T: gt }, C = { L: small ? 58 : w / 2 + 52, T: small ? gt + gH + 76 : gt };
      function frame(b, xs, xf, ys, yf, xl, yl) { ctx.fillStyle = t.figPanel; ctx.fillRect(b.L, b.T, gW, gH); xs.forEach(function (v) { ln([[xf(v), b.T], [xf(v), b.T + gH]], t.figLine, 0.6); tx(typeof v === 'number' ? String(v).replace('-', '−') : v, xf(v), b.T + gH + 11, t.figInk, 'center', false, 11); }); ys.forEach(function (v) { ln([[b.L, yf(v)], [b.L + gW, yf(v)]], t.figLine, 0.6); tx(String(v).replace('-', '−'), b.L - 5, yf(v), t.figInk, 'right', false, 11); }); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(b.L, b.T, gW, gH); tx(xl, b.L + gW / 2, b.T + gH + 28, t.figInk, 'center', false, 12); tx(yl, b.L - 40, b.T - 13, t.figInk, 'left', true, 12); }
      var bx = function (v) { return B.L + gW * (v + 50) / 55; }, by = function (v) { return B.T + gH * (40 - v) / 420; };
      frame(B, [-50, -40, -30, -20, -10, 0], bx, [-300, -200, -100, 0], by, 'δ¹⁸O (‰)', 'δD (‰)');
      ln([[bx(-48.75), by(-380)], [bx(3.75), by(40)]], t.figInk, 1.6, [7, 4]); tx('천수선(파선)', bx(-28), by(-290), t.figInk, 'left', true, 12); tx('δD = 8δ¹⁸O + 10', bx(-28), by(-290) + 17, t.figInk, 'left', false, 12);
      var path = { v: [], r: [], a: [] }, all = { v: [], r: [], a: [] }, ref = [], N = 190, cx = function (f) { return C.L + gW * (1 - f); }, cy = function (v) { return C.T + gH * (-v + 2) / 52; };
      for (i = 0; i <= N; i++) { var f = 1 - 0.95 * i / N, q = calc(f, st.open); ['v', 'r', 'a'].forEach(function (k) { all[k].push([cx(f), cy(q[k][0])]); if (f >= F - 1e-9) path[k].push([bx(q[k][0]), by(q[k][1])]); }); if (!st.open) ref.push([cx(f), cy(calc(f, true).v[0])]); }
      var col = { v: t.figBlue, r: t.figGreen, a: t.figAmber }, ks = st.open ? ['a', 'r', 'v'] : ['r', 'v'];
      ks.forEach(function (k) { ln(path[k], col[k], 2.2); }); ks.forEach(function (k) { mark(k, bx(c[k][0]), by(c[k][1])); });
      frame(C, [1, 0.8, 0.6, 0.4, 0.2, 0], cx, [0, -10, -20, -30, -40, -50], cy, '남은 몫 F   비를 잃을수록 →', 'δ¹⁸O (‰)');
      if (ref.length) { ln(ref, t.figMuted, 1.6, [3, 4]); tx('비가 떠날 때의 수증기', cx(0.36), cy(-33), t.figMuted, 'center', false, 11); }
      ks.forEach(function (k) { ln(all[k], col[k], 2.4); }); ln([[cx(F), C.T], [cx(F), C.T + gH]], t.figInk, 1.2, [5, 4]); ks.forEach(function (k) { mark(k, cx(F), cy(c[k][0])); });
      rv.set(fmt(c.v)); rr.set(fmt(c.r)); ra.set(st.loss > 0 ? fmt(c.a) : '아직 없음'); rx.set('산소 ' + c.al.o.toFixed(4) + ', 수소 ' + c.al.d.toFixed(3));
    }
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; acc = Math.min(95, acc + dt * 12); sL.set(Math.round(acc)); if (acc >= 95) stop(); });
    loop.pause(); api.onResize(draw); api.onTheme(draw); draw();
  }
});
