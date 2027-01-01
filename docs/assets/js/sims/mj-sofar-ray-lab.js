/* 해양학 1 ⑫: 음속 최소층의 음선. 음속을 깊이로 직선 보간한 얇은 층마다 dχ/dℓ = −(cosχ/c) dc/dz 의 정확한 해(원호)를 잇는다. cosχ/c 는 음선을 따라 일정. */
Sims.register('mj-sofar-ray-lab', {
  title: '음속 최소층의 음선 — 소리는 느린 층으로 휜다',
  caption: '떠나는 각을 바꾸며 음선이 어디에서 돌아서는지 보자. 표층 수온을 낮추거나 수온 약층을 두껍게 하면 축의 깊이가 달라진다. 표층을 심해만큼 차게 하면 음속이 가장 느린 곳이 해면으로 올라온다. 실선은 갇힌 음선, 파선은 해면이나 바닥에 닿은 음선이며 닿은 자리(×)에서 그리기를 멈춘다. ' +
    '단순화: 수온은 심해의 값으로 지수로 다가가고 염분은 34.7 로 고르며 음속은 본문의 어림식이다. 깊은 곳에서는 어림식이 몇 m/s 낮게 나온다. 음속은 수평으로 변하지 않는다고 보았고, 퍼짐·흡수·반사는 셈하지 않는다. 세로를 크게 부풀려 그렸으므로 실제 음선은 거의 곧다.',
  init: function (api) {
    var ID = 'mj-sofar-ray-lab', RM = 200000, D2R = Math.PI / 180;
    var KD = [0, 50, 99, 199, 496, 991, 1977, 2959, 3936, 4909], KC = [1533.0, 1533.6, 1523.0, 1514.3, 1493.3, 1482.6, 1490.0, 1503.8, 1518.9, 1534.8];
    var st = { ts: 20, d: 500, td: 2, zs: 1200, a: 6, fan: true, K: false }, M = null, lock = false;
    function cs(T, S, z) { return 1449.2 + 4.6 * T - 0.055 * T * T + 2.9e-4 * T * T * T + (1.34 - 0.010 * T) * (S - 35) - 0.016 * z; }
    function c0(d) { /* d: 깊이(m, 양) */
      if (!st.K) return cs(st.td + (st.ts - st.td) * Math.exp(-d / st.d), 34.7, -d);
      var i = 0; while (i < KD.length - 2 && d > KD[i + 1]) i++; return KC[i] + (KC[i + 1] - KC[i]) * (d - KD[i]) / (KD[i + 1] - KD[i]);
    }
    function build() {
      var B = st.K ? 4909 : 5000, g = [], i; for (i = 0; i < B; i += 10) g.push(i); g.push(B, st.zs); if (st.K) g = g.concat(KD);
      g.sort(function (a, b) { return a - b; }); g = g.filter(function (v, k) { return k === 0 || v > g[k - 1]; });
      M = { B: B, g: g, c: g.map(c0) }; M.is = g.indexOf(st.zs); M.ia = 0; for (i = 1; i < g.length; i++) if (M.c[i] < M.c[M.ia]) M.ia = i;
      var up = 0, dn = 0; for (i = 0; i < M.is; i++) up = Math.max(up, M.c[i]); for (i = M.is + 1; i < g.length; i++) dn = Math.max(dn, M.c[i]);
      M.up = up > M.c[M.is] ? Math.acos(M.c[M.is] / up) / D2R : 0; M.dn = dn > M.c[M.is] ? Math.acos(M.c[M.is] / dn) / D2R : 0;
    }
    function ray(deg) { /* deg: 위가 양 */
      var g = M.g, c = M.c, i = M.is, s = Math.sin(deg * D2R), a = Math.cos(deg * D2R) / c[i], r = 0, p = [[0, g[i]]], up = s > 0, n = 0, lo = g[i], hi = g[i], turn = false;
      if (Math.abs(s) < 1e-9) { /* 수평으로 떠나면 느린 쪽으로 휜다. 축이면 그대로 간다 */
        var cu = i > 0 ? c[i - 1] : Infinity, cd = i < g.length - 1 ? c[i + 1] : Infinity;
        if (cu >= c[i] && cd >= c[i]) return { p: [[0, g[i]], [RM, g[i]]], hit: '', lo: g[i], hi: g[i], ct: c[i] }; up = cu < cd; s = 0;
      }
      while (r < RM && n++ < 60000) {
        var j = up ? i - 1 : i + 1; if (j < 0) return { p: p, hit: '해면', lo: lo, hi: hi, ct: 1 / a }; if (j >= g.length) return { p: p, hit: '바닥', lo: lo, hi: hi, ct: 1 / a };
        var gz = (c[j] - c[i]) / (g[i] - g[j]), q = 1 - a * a * c[j] * c[j];
        if (q <= 1e-15) { var zt = g[i] - (1 / a - c[i]) / gz, dr = s / (a * gz); r += dr; p.push([r, zt]); lo = Math.min(lo, zt); hi = Math.max(hi, zt); r += dr; p.push([r, g[i]]); s = -s; up = !up; turn = true; if (dr === 0) break; continue; }
        var s2 = Math.sqrt(q) * (up ? 1 : -1); r += Math.abs(gz) > 1e-7 ? (s - s2) / (a * gz) : Math.abs((g[i] - g[j]) * 2 / (s + s2)) * a * c[i]; s = s2; i = j; p.push([r, g[i]]); lo = Math.min(lo, g[i]); hi = Math.max(hi, g[i]);
      }
      return { p: p, hit: '', lo: lo, hi: hi, ct: 1 / a };
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.6; }, label: '왼쪽은 깊이에 따른 음속, 오른쪽은 깊이와 수평 거리의 단면에 그린 음선. 깊이는 아래로 갈수록 깊다.' }), ctx = cv.ctx;
    var rP = api.readout('음속의 분포 '), rA = api.readout('음속 최소층의 축 '), rS = api.readout('음원의 음속 '), rU = api.readout('해면에 닿지 않는 가장 큰 각 '), rB = api.readout('바닥에 닿지 않는 가장 큰 각 '), rT = api.readout('고른 음선이 수평이 되는 음속 '), rH = api.readout('고른 음선 ');
    function mn(s) { return String(s).replace(/-/g, '−'); }
    function model(k) { return function (v) { st[k] = v; if (!lock) { st.K = false; draw(); } }; }
    function keep(k) { return function (v) { st[k] = v; if (!lock) draw(); }; }
    api.slider({ id: ID + '-ts', label: '표층 수온', min: 0, max: 28, step: 0.5, value: st.ts, format: function (v) { return v.toFixed(1) + ' ℃'; }, onInput: model('ts') });
    api.slider({ id: ID + '-d', label: '수온 약층의 두께', min: 200, max: 1200, step: 50, value: st.d, format: function (v) { return v + ' m'; }, onInput: model('d') });
    api.slider({ id: ID + '-td', label: '심해의 수온', min: 1, max: 4, step: 0.1, value: st.td, format: function (v) { return v.toFixed(1) + ' ℃'; }, onInput: model('td') });
    var uZ = api.slider({ id: ID + '-zs', label: '음원의 깊이', min: 0, max: 4000, step: 1, value: st.zs, format: function (v) { return v + ' m'; }, onInput: keep('zs') });
    var uA = api.slider({ id: ID + '-a', label: '떠나는 각(위가 양)', min: -20, max: 20, step: 0.1, value: st.a, format: function (v) { return (v > 0 ? '+' : '') + mn(v.toFixed(1)) + '°'; }, onInput: keep('a') });
    var g = api.group();
    api.button('정점 K', function () { lock = true; st.K = true; uZ.set(991); uA.set(7); lock = false; draw(); }, { parent: g });
    api.button('음원을 축에 놓기', function () { uZ.set(Math.min(4000, Math.round(M.g[M.ia]))); }, { parent: g });
    api.button('여러 음선 함께', function (b) { st.fan = !st.fan; b.setAttribute('aria-pressed', st.fan ? 'true' : 'false'); draw(); }, { toggle: true, pressed: st.fan, parent: g });
    function draw() {
      build(); var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, i;
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle'; ctx.fillStyle = t.figPanel; ctx.fillRect(0, 0, w, h);
      function tx(s, x, y, c, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function ln(p, c, lw, d) { ctx.beginPath(); p.forEach(function (q, k) { if (k) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      var L = 46, T1 = 28, W1 = small ? w - L - 12 : Math.round(w * 0.22), H1 = small ? Math.round(h * 0.34) - 28 : h - T1 - 44, L2 = small ? L : L + W1 + 24, T2 = small ? T1 + H1 + 70 : T1, W2 = w - L2 - 14, H2 = small ? h - T2 - 42 : H1;
      var c0_ = Math.floor((Math.min.apply(null, M.c) - 4) / 10) * 10, c1 = Math.ceil((Math.max.apply(null, M.c) + 3) / 10) * 10;
      function X(c) { return L + (c - c0_) / (c1 - c0_) * W1; } function Y(d) { return T1 + d / 5000 * H1; } function X2(r) { return L2 + r / RM * W2; } function Y2(d) { return T2 + d / 5000 * H2; }
      for (i = 0; i <= 5000; i += 1000) { ln([[L, Y(i)], [L + W1, Y(i)]], t.figLine, 0.5); ln([[L2, Y2(i)], [L2 + W2, Y2(i)]], t.figLine, 0.5); tx(String(i), L - 6, Y(i), t.figInk, 'right', false, 11); if (small) tx(String(i), L2 - 6, Y2(i), t.figInk, 'right', false, 11); }
      var stp = (c1 - c0_) / (W1 / 44) > 20 ? 40 : 20; for (i = Math.ceil(c0_ / stp) * stp; i <= c1; i += stp) { ln([[X(i), T1], [X(i), T1 + H1]], t.figLine, 0.5); if (X(i) > L + 8 && X(i) < L + W1 - 4) tx(String(i), X(i), T1 + H1 + 12, t.figInk, 'center', false, 11); }
      for (i = 0; i <= 200; i += 50) { ln([[X2(i * 1000), T2], [X2(i * 1000), T2 + H2]], t.figLine, 0.5); tx(String(i), X2(i * 1000), T2 + H2 + 12, t.figInk, i === 200 ? 'right' : 'center', false, 11); }
      tx('음속 (m/s)', L + W1 / 2, T1 + H1 + 29, t.figInk, 'center'); tx('수평 거리 (km)', L2 + W2 / 2, T2 + H2 + 29, t.figInk, 'center'); tx('깊이 (m)', 4, 12, t.figInk, 'left', true);
      tx('세로를 약 ' + Math.round((H2 / 5) / (W2 / 200)) + '배 부풀림', L2 + W2, T2 - 14, t.figInk, 'right', false, 11.5); if (!small) tx('음선', L2, 12, t.figInk, 'left', true); else tx('음선', 4, T2 - 14, t.figInk, 'left', true);
      var za = M.g[M.ia]; [[L, W1, Y], [L2, W2, Y2]].forEach(function (o) { ln([[o[0], o[2](za)], [o[0] + o[1], o[2](za)]], t.figAmber, 1.8, [8, 4]); ctx.save(); ctx.beginPath(); ctx.rect(o[0], o[2](M.B), o[1], Math.max(3, o[2](5000) - o[2](M.B))); ctx.fillStyle = t.figMuted; ctx.fill(); ctx.restore(); });
      ln(M.g.map(function (d, k) { return [X(M.c[k]), Y(d)]; }), t.figBlue, 2.4); ctx.beginPath(); ctx.arc(X(M.c[M.is]), Y(st.zs), 5, 0, 7); ctx.fillStyle = t.figInk; ctx.fill();
      var ty = Y(za) + (za < 4500 ? 15 : -12); tx('축 ' + Math.round(za) + ' m', L + W1 - 5, ty, t.figInk, 'right', true);
      ctx.save(); ctx.beginPath(); ctx.rect(L2, T2, W2, H2); ctx.clip();
      function put(R, c, lw) { ln(R.p.map(function (q) { return [X2(q[0]), Y2(q[1])]; }), c, lw, R.hit ? [5, 4] : []); }
      var cnt = [0, 0];
      if (st.fan) for (i = -20; i <= 20; i += 4) { var R = ray(i); cnt[R.hit ? 1 : 0]++; put(R, R.hit ? t.figMuted : t.figTeal, 1.1); }
      var Q = ray(st.a); put(Q, t.figRed, 2.8); ctx.restore();
      if (Q.hit) { var e = Q.p[Q.p.length - 1], ex = X2(e[0]), ey = Y2(e[1]); if (ex <= L2 + W2) { ln([[ex - 6, ey - 6], [ex + 6, ey + 6]], t.figRed, 2.6); ln([[ex - 6, ey + 6], [ex + 6, ey - 6]], t.figRed, 2.6); } }
      ctx.beginPath(); ctx.arc(X2(0), Y2(st.zs), 6, 0, 7); ctx.fillStyle = t.figInk; ctx.fill();
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, T1, W1, H1); ctx.strokeRect(L2, T2, W2, H2);
      rP.set(st.K ? '정점 K 의 표 (수온 슬라이더를 움직이면 모형으로)' : '모형의 수온 분포'); rA.set(Math.round(za) + ' m, ' + M.c[M.ia].toFixed(1) + ' m/s'); rS.set(M.c[M.is].toFixed(1) + ' m/s');
      rU.set(st.zs === 0 ? '— (음원이 해면)' : M.up ? M.up.toFixed(1) + '°' : '없음 — 위로 떠나면 모두 해면에 닿는다'); rB.set(M.dn ? M.dn.toFixed(1) + '°' : '없음 — 아래로 떠나면 모두 바닥에 닿는다');
      rT.set(Q.ct.toFixed(1) + ' m/s'); rH.set(Q.hit ? Q.hit + '에 닿는다 (거리 ' + (Q.p[Q.p.length - 1][0] / 1000).toFixed(0) + ' km)' : Q.hi - Q.lo < 0.5 ? '그대로 수평으로 간다' : '갇힌다 (깊이 ' + Math.round(Q.lo) + '~' + Math.round(Q.hi) + ' m)');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
