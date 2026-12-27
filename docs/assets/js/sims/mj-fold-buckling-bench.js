/* 구조지질학 4: 점성층의 좌굴. α/D = 12mκ/(mκ³+12), κ = 2πh/L, 진폭 배율 exp[(α/D+1)ε], ε = −ln(1−단축률) */
Sims.register('mj-fold-buckling-bench', {
  title: '좌굴 실험대 — 점성비가 고르는 파장',
  caption: '무른 모체 속의 굳은 층을 옆에서 밀어 보자. 처음에는 온갖 파장이 섞인 작은 요동(높이는 층 두께의 1 %)뿐이지만, 단축이 쌓이면 우세 파장만 눈에 띈다. 두께를 두 배로 하면 파장도 두 배가 되고, 단축 속도를 10배로 하면 걸리는 시간만 줄고 파장은 그대로다. 점성비가 작으면 층이 두꺼워질 뿐 습곡이 거의 보이지 않는다. 얇은 층·작은 진폭·선형 점성의 식이며 성장률은 처음 두께와 파장으로 셈했다. 파장이 두께의 5배보다 짧은 요동은 이 식이 서지 않아 뺐다. 층의 최대 경사가 20°에 이르면 식이 맞지 않으므로 거기서 계산을 멈춘다. 층의 그림은 가로와 세로의 축척이 같다.',
  init: function (api) {
    var ID = 'mj-fold-buckling-bench', W0 = 80, NJ = 32, st = { m: 100, h: 1, s: 15, fast: false, seed: 5 }, ph = [];
    var cv = api.canvas({ aspect: function (w) { return w < 620 ? 1.35 : 0.72; }, label: '옆으로 짧아지며 휘는 층과 성장률 곡선' }), ctx = cv.ctx, T;
    var rL = api.readout('우세 파장 L_d '), rA = api.readout('우세 파장의 진폭 배율 '), rS = api.readout('층의 최대 경사 '), rT = api.readout('걸린 시간 ');
    function fm(v, d) { return v.toFixed(d); }
    function prec(v) { return +v.toPrecision(2); }
    function shuffle() { var x = st.seed, i; ph = []; for (i = 0; i < 2 * NJ; i++) { x = (x * 16807) % 2147483647; ph.push(x / 2147483647); } }
    shuffle();
    api.slider({ id: ID + '-m', label: '점성비 m (층/모체)', min: 0.7, max: 2.7, step: 0.01, value: 2, format: function (v) { return String(prec(Math.pow(10, v))); }, onInput: function (v) { st.m = prec(Math.pow(10, v)); draw(); } });
    api.slider({ id: ID + '-h', label: '층 두께 h', min: 0.5, max: 2, step: 0.1, value: 1, format: function (v) { return fm(v, 1) + ' m'; }, onInput: function (v) { st.h = v; draw(); } });
    api.slider({ id: ID + '-s', label: '단축률', min: 0, max: 30, step: 0.5, value: st.s, format: function (v) { return fm(v, 1) + ' %'; }, onInput: function (v) { st.s = v; draw(); } });
    var g = api.group();
    api.button('단축 속도 10배', function (b) { st.fast = !st.fast; b.setAttribute('aria-pressed', st.fast ? 'true' : 'false'); draw(); }, { toggle: true, pressed: false, parent: g });
    api.button('처음 요동 바꾸기', function () { st.seed = (st.seed * 48271 + 11) % 2147483647; shuffle(); draw(); }, { parent: g });

    function rate(r) { var k = 2 * Math.PI / r; return 12 * st.m * k / (st.m * k * k * k + 12); }
    function nj() { return Math.floor(W0 / (5 * st.h) + 1e-9); }   // 파장이 두께의 5배보다 짧은 성분은 얇은 층의 식이 서지 않아 뺀다
    function base() {   // 처음 요동의 높이를 0.01h 로 맞추는 배율
      var mx = 0, i, j, v, J = nj(); for (i = 0; i < 400; i++) { v = 0; for (j = 1; j <= J; j++) v += (0.5 + ph[j - 1]) * Math.cos(2 * Math.PI * (j * i / 400 + ph[NJ + j - 1])); mx = Math.max(mx, Math.abs(v)); } return 0.01 * st.h / mx;
    }
    function shape(sh, b, n) {   // 단축률 sh(0~1) 에서의 중심선. x 는 짧아진 뒤의 좌표
      var e = -Math.log(1 - sh), c = [], j, i, X, u, sl = 0, P = [], J = nj();
      for (j = 1; j <= J; j++) c.push(b * (0.5 + ph[j - 1]) * Math.exp((rate(W0 / j / st.h) + 1) * e));
      for (i = 0; i <= n; i++) { X = i / n; var w = 0, d = 0; for (j = 1; j <= J; j++) { u = 2 * Math.PI * (j * X + ph[NJ + j - 1]); w += c[j - 1] * Math.cos(u); d -= c[j - 1] * 2 * Math.PI * j / W0 * Math.sin(u); } d /= 1 - sh; sl = Math.max(sl, Math.abs(d)); P.push([X * W0 * (1 - sh), w, d]); }
      return { P: P, dip: Math.atan(sl) * 180 / Math.PI };
    }
    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.fillText(s, x, y); }
    function ln(P, col, w, dash) { ctx.setLineDash(dash || []); ctx.beginPath(); P.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.stroke(); ctx.setLineDash([]); }
    function head(x, y, d, col) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - d * 10, y - 5); ctx.lineTo(x - d * 10, y + 5); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }

    function draw() {
      if (!cv.w) return; T = api.tokens();
      var w = cv.w, h = cv.h, nar = w < 620, b = base(), sh = st.s / 100, n = 480, R = shape(sh, b, n), stop = false, i;
      if (R.dip > 20) { var lo = 0, hi = sh; for (i = 0; i < 14; i++) { var q = (lo + hi) / 2; if (shape(q, b, n).dip > 20) hi = q; else lo = q; } sh = lo; R = shape(sh, b, n); stop = true; }
      var e = -Math.log(1 - sh), rd = 2 * Math.PI * Math.pow(st.m / 6, 1 / 3), Ld = rd * st.h, kd = 2 * Math.PI / rd, amp = Math.exp((rate(rd) + 1) * e), hn = st.h / (1 - sh);
      ctx.clearRect(0, 0, w, h);
      var top = nar ? h * 0.47 : h * 0.44; ctx.fillStyle = T.figPaper; ctx.fillRect(4, 4, w - 8, top - 8); ctx.fillRect(4, top + 4, w - 8, h - top - 8);
      // ── 층
      var pad = nar ? 26 : 44, k = (w - 2 * pad) / W0, cx = w / 2, cy = top * 0.53, half = W0 * (1 - sh) / 2, up = [], dn = [];
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(cx - half * k, 62, 2 * half * k, top - 62 - 40);
      R.P.forEach(function (p) { var c = Math.sqrt(1 + p[2] * p[2]), nx = -p[2] / c, ny = 1 / c, X = cx + (p[0] - half) * k, Y = cy - p[1] * k, t = hn / 2 * k; up.push([X + nx * t, Y - ny * t]); dn.push([X - nx * t, Y + ny * t]); });
      ctx.beginPath(); up.concat(dn.slice().reverse()).forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = T.figBlue; ctx.fill(); ln(up, T.figInk, 1.2); ln(dn, T.figInk, 1.2);
      txt('단축률 ' + fm(sh * 100, 1) + ' % — 두께 ' + fm(st.h, 1) + ' → ' + fm(hn, 2) + ' m', 14, 24, T.figInk, 'left', true, 14);
      var hi_ = R.P.reduce(function (a, p) { return Math.max(a, Math.abs(p[1])); }, 0) / hn, mode = stop ? '최대 경사 20°: 작은 진폭의 가정이 깨져 여기서 멈춤' : hi_ < 0.12 ? '눈에 띄는 습곡이 없다 — 고르게 짧아지고 두꺼워질 뿐' : hi_ < 0.3 ? '습곡이 보이기 시작한다' : '우세 파장이 눈에 띈다';
      txt(mode, 14, 44, stop ? T.figRed : T.figMuted, 'left', false, 12.5);
      [[cx - half * k - 6, 1], [cx + half * k + 6, -1]].forEach(function (a) { var x0 = a[0] - a[1] * (pad > 30 ? 30 : 16); ln([[x0, cy], [a[0] - a[1] * 8, cy]], T.figInk, 2.4); head(a[0], cy, a[1], T.figInk); });
      var bw = Ld * (1 - sh) * k, by = top - 26; ln([[cx - bw / 2, by], [cx + bw / 2, by]], T.figRed, 3); ln([[cx - bw / 2, by - 5], [cx - bw / 2, by + 5]], T.figRed, 2); ln([[cx + bw / 2, by - 5], [cx + bw / 2, by + 5]], T.figRed, 2);
      txt('우세 파장 (처음 ' + fm(Ld, 1) + ' m, 함께 짧아져 지금 ' + fm(Ld * (1 - sh), 1) + ' m)', cx, by + 18, T.figRed, 'center', false, 12);
      // ── 성장률 곡선
      var ym = 1.21 * Math.pow(st.m, 2 / 3) * 1.18, step = [1, 2, 5, 10, 20, 50].filter(function (z) { return ym / z <= 6; })[0] || 50, gx = 54, gw = w - 74, gy = h - 48, gh = gy - top - (nar ? 64 : 42);
      function G(x, y) { return [gx + x / 40 * gw, gy - y / ym * gh]; }
      txt('성장률 α/D', 14, top + 24, T.figInk, 'left', true, 13.5);
      for (var y = 0; y <= ym; y += step) { ln([G(0, y), G(40, y)], T.figLine, 0.6); txt(String(y), gx - 6, G(0, y)[1] + 4, T.figMuted, 'right', false, 11.5); }
      for (var x = 0; x <= 40; x += 10) txt(String(x), G(x, 0)[0], gy + 16, T.figMuted, 'center', false, 11.5);
      ln([G(0, ym), G(0, 0), G(40, 0)], T.figInk, 1.3); var C = []; for (x = 0.1; x <= 40; x += 0.1) C.push(G(x, rate(x))); ln(C, T.figBlue, 2.6);
      txt('파장–두께 비 L/h', gx + gw / 2, gy + 34, T.figMuted, 'center', false, 12.5);
      var m = G(rd, rate(rd)); ln([m, G(rd, 0)], T.figRed, 1.4, [5, 4]); ctx.beginPath(); ctx.arc(m[0], m[1], 5.5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill();
      var right = rd < 27; txt('최대 (' + fm(rd, 1) + ', ' + fm(rate(rd), 1) + ')', m[0] + (right ? 9 : -9), m[1] - 7, T.figRed, right ? 'left' : 'right', true, 12.5);
      if (kd > 0.7) txt('κ_d = ' + fm(kd, 2) + ' > 0.7: 얇은 층 근사가 무너진다', w - 18, top + (nar ? 44 : 24), T.figRed, 'right', false, 12.5);
      rL.set(fm(Ld, 1) + ' m (L_d/h = ' + fm(rd, 1) + ')'); rA.set(amp >= 100 ? '약 ' + String(+amp.toPrecision(2)) + '배' : fm(amp, 1) + '배');
      rS.set(fm(R.dip, 1) + '°' + (stop ? ' (여기서 멈춤)' : '')); var D = st.fast ? 1e-14 : 1e-15, my = e / D / 3.156e7 / 1e4; rT.set('약 ' + fm(my, my < 100 ? 1 : 0) + '만 년 (D = 10⁻' + (st.fast ? '¹⁴' : '¹⁵') + ' s⁻¹)');
    }
    api.onResize(draw); draw();
  },
});
