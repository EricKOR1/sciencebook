/* 천문·천체물리학 13 ③: 기준 원반(Σg = 배수 × 17000 r^−1.5)에서 St = (π/2) ρs s/Σg, v = 2St/(1+St²) × ηvK(54 m/s).
   압력 봉우리는 Σg 에 1 + B exp(−(r−c)²/2w²) 를 곱한 것(온도는 그대로). ηvK 는 −dlnP/dlnr 에 비례하고, c 는 P 의 꼭대기가 꼭 30 AU 에 오게 정한다. */
Sims.register('mj-dust-drift-trap', {
  title: '티끌의 미끄러짐과 압력 봉우리 — 누가 살아남는가',
  caption: '알갱이의 반지름을 바꾸며 어느 크기가 가장 빨리 안쪽으로 떨어지는지 본다. 기체를 줄이거나 늘리면 그래프의 봉우리는 어느 쪽으로 옮겨 가는가? 압력 봉우리를 켜면 알갱이가 어디에 모이는가? 깨달을 점은 가운데 크기가 가장 위험하고, 압력이 높은 고리가 알갱이를 붙잡는다는 것이다. ' +
    '단순화: 알갱이는 자라거나 부서지지 않고 크기가 모두 같으며 난류로 흩어지지 않는다. 저항은 알갱이가 기체 분자의 평균 자유 거리보다 작을 때의 식이라 안쪽의 큰 덩어리에서는 어긋난다. 도는 모습은 방향만 맞고 실제보다 훨씬 느리게 그렸다. 별까지 2 AU 안쪽으로 들면 떨어진 것으로 센다. 봉우리의 폭과 높이는 정해 둔 가상의 값이다.',
  init: function (api) {
    var ID = 'mj-dust-drift-trap', RS = 1500, VW = 54, AU = 1.496e11, YR = 3.156e7, RMAX = 50, RMIN = 2, B = 1.5, WD = 3, N = 150;
    var st = { ls: Math.log10(3e-3), lm: 0, r0: 20, lv: 3.3, bump: false }, C = 30;
    function bf(r, c) { return B * Math.exp(-(r - c) * (r - c) / (2 * WD * WD)); }
    function slope(r, c) { var b = bf(r, c); return 3.25 + b * (r - c) / (WD * WD) / (1 + b) * r; } /* −dlnP/dlnr */
    (function () { var lo = 30, hi = 32.2, i, m; for (i = 0; i < 60; i++) { m = (lo + hi) / 2; if (slope(30, m) > 0) lo = m; else hi = m; } C = lo; })();
    function size() { return Math.pow(10, st.ls); }
    function mult() { return Math.pow(10, st.lm); }
    function sigma(r) { return mult() * 17000 * Math.pow(r, -1.5) * (st.bump ? 1 + bf(r, C) : 1); }
    function stokes(r, s) { return Math.PI / 2 * RS * s / sigma(r); }
    function wind(r) { return st.bump ? VW * slope(r, C) / 3.25 : VW; }
    function vin(r, s) { var S = stokes(r, s); return 2 * S / (1 + S * S) * wind(r); } /* 안쪽이 양 */
    var tab = [], DR = 0.05, vmax = 0;
    function build() { tab = []; vmax = 0; var s = size(); for (var i = 0; i <= (RMAX + 2) / DR; i++) { var v = i ? vin(i * DR, s) * YR / AU : 0; tab.push(v); if (i * DR >= RMIN && Math.abs(v) > vmax) vmax = Math.abs(v); } }
    function vt(r) { var x = r / DR, i = Math.floor(x); return tab[i] + (tab[i + 1] - tab[i]) * (x - i); }
    var P = [], time = 0, fallen = 0;
    function sow() { var a = 5; function rnd() { a = (a * 16807) % 2147483647; return a / 2147483647; } P = []; for (var i = 0; i < N; i++) P.push({ r: Math.sqrt(16 + rnd() * (48 * 48 - 16)), a: rnd() * 2 * Math.PI, d: false }); time = 0; fallen = 0; }
    function spin(r) { return 1.1 * Math.pow(r / 20, -1.5); }
    function advance(sec) {
      var yr = sec * Math.pow(10, st.lv), n = Math.max(1, Math.ceil(vmax * yr / DR)), h = yr / n, j;
      P.forEach(function (p) { if (p.d) return; for (j = 0; j < n; j++) { p.r -= vt(p.r) * h; if (p.r < RMIN) { p.d = true; fallen++; return; } } p.a += Math.min(spin(p.r), 6) * sec; });
      time += yr;
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.95 : 0.54; }, label: '위에서 본 원반의 알갱이와 크기에 따른 미끄러지는 빠르기 그래프' }), ctx = cv.ctx;
    var oS = api.readout('고른 자리의 St '), oV = api.readout('미끄러지는 빠르기 '), oT = api.readout('그 빠르기로 별까지 '), oP = api.readout('흐른 시간 '), oF = api.readout('별로 떨어진 알갱이 ');
    function fs(v) { var s = Math.pow(10, v); return s < 0.01 ? (s * 1000).toPrecision(2) + ' mm' : s < 1 ? (s * 100).toPrecision(2) + ' cm' : s.toFixed(1) + ' m'; }
    function num(n) { var x = +n.toPrecision(2); return x >= 1e8 ? (x / 1e8) + '억 ' : x >= 1e4 ? (x / 1e4) + '만 ' : String(x); }
    api.slider({ id: ID + '-s', label: '알갱이의 반지름', min: -4, max: 0, step: 0.01, value: st.ls, format: fs, onInput: function (v) { st.ls = v; build(); draw(); } });
    api.slider({ id: ID + '-m', label: '원반 기체의 배수', min: -0.52, max: 1, step: 0.01, value: 0, format: function (v) { return Math.pow(10, v).toPrecision(2) + '배'; }, onInput: function (v) { st.lm = v; build(); draw(); } });
    api.slider({ id: ID + '-r', label: '값을 읽는 자리', min: 5, max: 45, step: 0.2, value: st.r0, format: function (v) { return v.toFixed(1) + ' AU'; }, onInput: function (v) { st.r0 = v; draw(); } });
    api.slider({ id: ID + '-v', label: '시간의 빠르기', min: 2, max: 4.5, step: 0.05, value: st.lv, format: function (v) { return '1초에 ' + num(Math.pow(10, v)) + '년'; }, onInput: function (v) { st.lv = v; } });
    var g = api.group(), playing = !api.reduced;
    api.button('압력 봉우리 켜기', function (b) { st.bump = !st.bump; b.setAttribute('aria-pressed', st.bump ? 'true' : 'false'); b.textContent = st.bump ? '압력 봉우리 끄기' : '압력 봉우리 켜기'; build(); draw(); }, { primary: true, toggle: true, parent: g });
    var pb = api.button(playing ? '멈춤' : '재생', function () { playing = !playing; pb.textContent = playing ? '멈춤' : '재생'; if (playing) loop.play(); else loop.pause(); }, { parent: g });
    api.button('5초 건너뛰기', function () { for (var i = 0; i < 50; i++) advance(0.1); draw(); }, { parent: g });
    api.button('다시 뿌리기', function () { sow(); draw(); }, { parent: g });
    var loop = api.loop(function (dt) { if (!playing) return; advance(dt); draw(); });
    if (!playing) loop.pause();
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, i;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(t, x, y, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(t, x, y); ctx.fillStyle = T.figInk; ctx.fillText(t, x, y); }
      function ln(p, col, lw, d) { ctx.beginPath(); p.forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function circle(x, y, r, fill, col, lw, d) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (col) { ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw || 1; ctx.stroke(); ctx.setLineDash([]); } }
      /* 위에서 본 원반 */
      var bw = small ? w : w * 0.48, bh = small ? w : h, R = Math.min(bw, bh - 34) / 2 - 12, cx = bw / 2, cy = (small ? 14 : 0) + bh / 2 + 6, k = R / RMAX;
      tx('위에서 본 원반 (공전은 반시계)', cx, 13, 'center', true, 13);
      circle(cx, cy, R, T.figSoftBlue, T.figBlue, 1);
      if (st.bump) { ctx.beginPath(); ctx.arc(cx, cy, 30 * k, 0, 7); ctx.strokeStyle = T.figViolet; ctx.globalAlpha = 0.28; ctx.lineWidth = 6 * k; ctx.stroke(); ctx.globalAlpha = 1; }
      [10, 20, 30, 40, 50].forEach(function (r) { if (r < 50) circle(cx, cy, r * k, null, T.figLine, 0.7); });
      circle(cx, cy, st.r0 * k, null, T.figInk, 1.3, [4, 4]);
      P.forEach(function (p) { if (p.d) return; /* 지나온 길: 그려 보인 공전과 실제 미끄러짐으로 잇는다 */
        var q = [], rr = p.r, a = p.a, tau = 0.05, yr = tau * Math.pow(10, st.lv), dr; for (i = 0; i < 7; i++) { q.push([cx + rr * k * Math.cos(a), cy - rr * k * Math.sin(a)]); dr = vt(Math.min(rr, RMAX)) * yr; dr = Math.max(-1, Math.min(1, dr)); rr = Math.min(RMAX, rr + dr); a -= Math.min(spin(rr), 6) * tau; }
        ln(q, T.figAmber, 1); circle(q[0][0], q[0][1], 2.4, T.figAmber, T.figInk, 0.7); });
      circle(cx, cy, 6, T.figAmber, T.figInk, 1.4); tx('별', cx, cy - 15, 'center', false, 11);
      [10, 30, 50].forEach(function (r) { tx(r + ' AU', cx + r * k * 0.707 - (r === 50 ? 4 : 0), cy + r * k * 0.707, 'center', false, 11); });
      if (st.bump) tx('압력 봉우리', cx, cy - 30 * k, 'center', true, 12);
      ctx.beginPath(); ctx.arc(cx, cy, R + 6, -0.25, -0.6, true); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.stroke(); var ax = cx + (R + 6) * Math.cos(0.6), ay = cy - (R + 6) * Math.sin(0.6), an = -0.6 - Math.PI / 2;
      ctx.beginPath(); ctx.moveTo(ax + 8 * Math.cos(an), ay + 8 * Math.sin(an)); ctx.lineTo(ax + 5 * Math.cos(an + 1.9), ay + 5 * Math.sin(an + 1.9)); ctx.lineTo(ax + 5 * Math.cos(an - 1.9), ay + 5 * Math.sin(an - 1.9)); ctx.closePath(); ctx.fillStyle = T.figInk; ctx.fill();
      /* 빠르기 그래프 */
      var L = small ? 44 : w * 0.5 + 44, Rr = w - 16, t0 = small ? w + 74 : 62, b0 = h - 44;
      var X = function (ls) { return L + (ls + 4) / 4 * (Rr - L); }, Y = function (v) { return b0 - (Math.log10(Math.max(v, 0.01)) + 2) / 4 * (b0 - t0); };
      tx('크기와 미끄러지는 빠르기', (L + Rr) / 2, t0 - 46, 'center', true, 13);
      var W = wind(st.r0), out = W < 0, dir = Math.abs(W) < 0.5 ? '압력의 꼭대기: 거의 멈춤' : out ? st.r0.toFixed(1) + ' AU 에서, 바깥쪽으로 →' : st.r0.toFixed(1) + ' AU 에서, ← 안쪽(별 쪽)으로';
      tx('m/s', L - 30, t0 - 14, 'left', false, 11); tx(dir, (L + Rr) / 2, t0 - 24, 'center', false, 12);
      [-2, -1, 0, 1, 2].forEach(function (e) { ln([[L, Y(Math.pow(10, e))], [Rr, Y(Math.pow(10, e))]], T.figLine, 0.5); tx(String(Math.pow(10, e)), L - 6, Y(Math.pow(10, e)), 'right', false, 11); });
      [['0.1 mm', -4], ['1 mm', -3], ['1 cm', -2], ['10 cm', -1], ['1 m', 0]].forEach(function (q) { ln([[X(q[1]), t0], [X(q[1]), b0]], T.figLine, 0.5); tx(q[0], X(q[1]), b0 + 13, q[1] === 0 ? 'right' : 'center', false, 11); }); tx('알갱이의 반지름 (로그 눈금)', Rr, b0 + 30, 'right', false, 12);
      var p = []; for (i = 0; i <= 160; i++) { var l = -4 + i / 40; p.push([X(l), Y(Math.abs(vin(st.r0, Math.pow(10, l))))]); } ln(p, T.figBlue, 2.8, out ? [7, 4] : []);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, t0, Rr - L, b0 - t0);
      var v = vin(st.r0, size()); circle(X(st.ls), Y(Math.abs(v)), 6, T.figPanel, T.figInk, 2.4); 
      var S = stokes(st.r0, size()), still = Math.abs(W) < 0.5;
      oS.set(S >= 100 ? String(+S.toPrecision(2)) : S.toPrecision(2)); oV.set((still ? '0' : Math.abs(v) < 0.1 ? String(+Math.abs(v).toPrecision(2)) : Math.abs(v).toPrecision(2)) + ' m/s' + (still ? '' : out ? ' (바깥쪽)' : ' (안쪽)'));
      oT.set(still || out ? '가지 않는다' : '약 ' + num(st.r0 * AU / v / YR) + '년'); oP.set(num(time) + '년'); oF.set(fallen + ' / ' + N);
    }
    api.onResize(draw); build(); sow(); for (var z = 0; z < 10; z++) advance(0.1); draw();
  },
});
