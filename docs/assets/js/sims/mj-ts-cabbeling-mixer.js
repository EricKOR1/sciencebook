/* 해양학 1 ⑨: 수온 염분도에서 두 물 섞기. 0 dbar 는 ③의 근사식, 2000·4000 dbar 는 ④의 표(α_T, β_S)를 온위로 직선 보간(표 밖은 끝의 기울기)해 적분한 밀도 차.
   적분 길: 염분 35 에서 온위 0 ℃ → θ 로 −α_T 를, 그 온위에서 염분 35 → S 로 β_S 를 더한다. */
Sims.register('mj-ts-cabbeling-mixer', {
  title: '수온 염분도에서 두 물 섞기 — 굽은 등밀도선과 곧은 혼합선',
  caption: '물 1 과 물 2 의 점을 끌어 옮기거나 슬라이더로 맞추고, 물 1 의 질량 몫을 바꾸어 보자. 섞인 물은 늘 곧은 혼합선 위에 있지만 등밀도선은 굽어 있어, 밀도가 같은 두 물을 섞으면 둘보다 무거운 물이 된다. 두 물의 평균과의 차가 캐벌링이다. 온위가 같은 두 물로 맞추면 차가 사라진다. 「예제 7 의 A 와 B」를 부른 뒤 기준 압력을 바꾸면 무거운 쪽이 뒤바뀐다. ' +
    '단순화: 해면 기준은 본문의 근사식이고 수는 밀도 이상(1000 을 뺀 값)이다. 2000·4000 dbar 기준은 본문 표의 두 계수를 온위로 직선 보간해 더한 것이라 TEOS-10 의 값과 조금 다르며, 표에 없는 0 ℃ 아래는 끝의 기울기로 이었다. 이때의 수는 염분 35, 온위 0 ℃ 인 기준 물과의 밀도 차이다. 온위를 보존량으로 보고 섞었고, 어는점보다 찬 물도 막지 않는다.',
  init: function (api) {
    var ID = 'mj-ts-cabbeling-mixer', TH = [0, 1, 2, 5, 10, 20];
    var AL = { 2000: [1.09, 1.20, 1.31, 1.61, 2.06, 2.85], 4000: [1.61, 1.70, 1.79, 2.04, 2.42, 3.10] }, BE = { 2000: [7.59, 7.26], 4000: [7.37, 7.10] }, RR = { 2000: 1037.4, 4000: 1046.4 };
    var st = { t1: 2, s1: 34.2, t2: 12, s2: 35.94, x: 0.5, p: 0 }, T0 = -2, T1 = 20, S0 = 33, S1 = 37, geo = null, drag = 0;
    function al(p, t) { var a = AL[p], i = 0; while (i < 4 && t > TH[i + 1]) i++; return a[i] + (a[i + 1] - a[i]) * (t - TH[i]) / (TH[i + 1] - TH[i]); }
    function be(p, t) { return BE[p][0] + (BE[p][1] - BE[p][0]) * (t - 1) / 19; }
    function ia(p, t) { var k = [0].concat(TH.filter(function (v) { return v > 0 && v < t; }), [t]), s = 0; for (var i = 1; i < k.length; i++) s += (al(p, k[i - 1]) + al(p, k[i])) / 2 * (k[i] - k[i - 1]); return s; } /* 0→t 의 ∫α dθ (×1e-4), t<0 이면 음수 */
    /* 염분 35 의 값 r35(θ) 와 염분 1 마다의 기울기 rS(θ): 밀도는 염분에 대해 직선 */
    function r35(t) { return st.p === 0 ? 28.107 - 0.0566 * t - 0.00618 * t * t + 3.27e-5 * t * t * t : -RR[st.p] * 1e-4 * ia(st.p, t); }
    function rS(t) { return st.p === 0 ? 0.803 - 0.00195 * t : RR[st.p] * 1e-4 * be(st.p, t); }
    function sg(s, t) { return r35(t) + rS(t) * (s - 35); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.66; }, label: '수온 염분도. 가로축 염분, 세로축 온위. 두 물의 점과 혼합선, 등밀도선을 그리고, 옆에 섞는 몫에 따른 밀도 곡선을 보인다.' }), ctx = cv.ctx;
    var r1 = api.readout('물 1 '), r2 = api.readout('물 2 '), rc = api.readout('견주면 '), rm = api.readout('섞인 물 '), ra = api.readout('두 물의 평균 '), rd = api.readout('캐벌링(섞인 물 − 평균) ');
    function mn(s) { return String(s).replace(/-/g, '−'); }
    function ft(v) { return mn(v.toFixed(2)) + ' ℃'; }
    function fs(v) { return v.toFixed(2); }
    var lock = false;
    function sl(k, id, lab, a, b, step, f) { return api.slider({ id: ID + '-' + id, label: lab, min: a, max: b, step: step, value: st[k], format: f, onInput: function (v) { st[k] = v; if (!lock) draw(); } }); }
    var U = { t1: sl('t1', 't1', '물 1 의 온위', T0, T1, 0.1, ft), s1: sl('s1', 's1', '물 1 의 염분', S0, S1, 0.02, fs), t2: sl('t2', 't2', '물 2 의 온위', T0, T1, 0.1, ft), s2: sl('s2', 's2', '물 2 의 염분', S0, S1, 0.02, fs), x: sl('x', 'x', '물 1 의 질량 몫 x', 0, 1, 0.01, fs) };
    function put(o) { lock = true; Object.keys(o).forEach(function (k) { if (U[k]) U[k].set(o[k]); }); lock = false; draw(); }
    var g1 = api.group(), g2 = api.group(), PB = [0, 2000, 4000].map(function (p) { return api.button('기준 ' + (p ? p + ' dbar' : '해면'), function () { st.p = p; PB.forEach(function (b, i) { b.setAttribute('aria-pressed', [0, 2000, 4000][i] === p ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: p === 0, parent: g1 }); });
    api.button('예제 11 의 X 와 Y', function () { put({ t1: 2, s1: 34.2, t2: 12, s2: 35.94, x: 0.5 }); }, { parent: g2 });
    api.button('예제 7 의 A 와 B', function () { put({ t1: 2.4, s1: 34.92, t2: -0.3, s2: 34.66, x: 0.5 }); }, { parent: g2 });

    function pos(e) { var b = cv.canvas.getBoundingClientRect(); return [(e.clientX - b.left) * cv.w / b.width, (e.clientY - b.top) * cv.h / b.height]; }
    function hit(q, r) { if (!geo) return 0; var a = Math.hypot(q[0] - geo.X(st.s1), q[1] - geo.Y(st.t1)), b = Math.hypot(q[0] - geo.X(st.s2), q[1] - geo.Y(st.t2)); return Math.min(a, b) > r ? 0 : a <= b ? 1 : 2; }
    cv.canvas.addEventListener('touchstart', function (e) { if (e.touches.length === 1 && hit(pos(e.touches[0]), 26)) e.preventDefault(); }, { passive: false });
    cv.canvas.addEventListener('pointerdown', function (e) { drag = hit(pos(e), e.pointerType === 'mouse' ? 16 : 26); if (drag) { cv.canvas.setPointerCapture(e.pointerId); cv.canvas.style.cursor = 'grabbing'; } });
    cv.canvas.addEventListener('pointermove', function (e) {
      var q = pos(e); if (!drag) { cv.canvas.style.cursor = hit(q, 16) ? 'grab' : ''; return; }
      var s = Math.round(Math.max(S0, Math.min(S1, geo.s(q[0]))) * 50) / 50, t = Math.round(Math.max(T0, Math.min(T1, geo.t(q[1]))) * 10) / 10, o = {}; o['s' + drag] = s; o['t' + drag] = t; put(o);
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { cv.canvas.addEventListener(n, function () { drag = 0; cv.canvas.style.cursor = ''; }); });

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, i, j;
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle'; ctx.fillStyle = t.figPanel; ctx.fillRect(0, 0, w, h);
      var L = 42, TP = 28, W = small ? w - L - 12 : Math.round(w * 0.55) - L, H = small ? Math.round(h * 0.52) - TP - 40 : h - TP - 46;
      function X(s) { return L + (s - S0) / (S1 - S0) * W; } function Y(a) { return TP + H - (a - T0) / (T1 - T0) * H; }
      geo = { X: X, Y: Y, s: function (x) { return S0 + (x - L) / W * (S1 - S0); }, t: function (y) { return T0 + (TP + H - y) / H * (T1 - T0); } };
      function tx(s, x, y, c, al_, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al_ || 'left'; ctx.strokeStyle = t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function ln(p, c, lw, d) { ctx.beginPath(); p.forEach(function (q, k) { if (k) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function dot(x, y, r, f) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.6; ctx.stroke(); }
      function rot(s, x, y) { ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2); tx(s, 0, 0, t.figInk, 'center'); ctx.restore(); }
      function iso(v) { var o = []; for (var k = 0; k <= 80; k++) { var a = T0 + (T1 - T0) * k / 80; o.push([X(35 + (v - r35(a)) / rS(a)), Y(a)]); } return o; }
      for (i = 33; i <= 37; i++) { ln([[X(i), TP], [X(i), TP + H]], t.figLine, 0.5); tx(String(i), X(i), TP + H + 12, t.figInk, 'center', false, 11); }
      for (i = 0; i <= 20; i += 5) { ln([[L, Y(i)], [L + W, Y(i)]], t.figLine, 0.5); tx(String(i), L - 6, Y(i), t.figInk, 'right', false, 11); }
      tx('염분', L + W / 2, TP + H + 29, t.figInk, 'center'); rot('온위 (℃)', 11, TP + H / 2);
      tx(small ? '수온 염분도 — 점을 끌어 옮긴다' : '수온 염분도 — 점을 끌어 옮길 수 있다', L, 13, t.figInk, 'left', true);
      ctx.save(); ctx.beginPath(); ctx.rect(L, TP, W, H); ctx.clip();
      var lo = sg(S0, T1), hi = sg(S1, T0), lab = []; for (i = Math.ceil(lo); i <= hi; i++) { var c = iso(i); ln(c, t.figMuted, 1); lab.push([i, c]); }
      lab.forEach(function (o) { var k; for (k = 80; k >= 0; k--) if (o[1][k][0] < L + W - 16 && o[1][k][1] > TP + 10) break; if (k > 0 && o[1][k][0] > L + 12) tx(mn(o[0]), o[1][k][0], o[1][k][1], t.figMuted, 'center', false, 11); });
      var d1 = sg(st.s1, st.t1), d2 = sg(st.s2, st.t2), x = st.x, sm = x * st.s1 + (1 - x) * st.s2, tm = x * st.t1 + (1 - x) * st.t2, dm = sg(sm, tm), av = x * d1 + (1 - x) * d2;
      ln(iso(d1), t.figBlue, 2, [8, 4]); ln(iso(d2), t.figTeal, 2, [2, 3]);
      ln([[X(st.s1), Y(st.t1)], [X(st.s2), Y(st.t2)]], t.figRed, 2.4);
      ctx.restore(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, TP, W, H);
      dot(X(st.s1), Y(st.t1), 8, t.figBlue); dot(X(st.s2), Y(st.t2), 8, t.figTeal); var mx = X(sm), my = Y(tm);
      ctx.beginPath(); ctx.rect(mx - 6, my - 6, 12, 12); ctx.fillStyle = t.figAmber; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.stroke();
      function nm(s, x0, y0, ox) { var left = x0 > L + W - 70 || (ox > x0 && x0 > L + 60); tx(s, x0 + (left ? -13 : 13), Math.max(TP + 9, Math.min(TP + H - 9, y0)), t.figInk, left ? 'right' : 'left', true, 13); }
      nm('물 1', X(st.s1), Y(st.t1), X(st.s2)); nm('물 2', X(st.s2), Y(st.t2), X(st.s1)); tx('섞인 물', Math.min(mx + 12, L + W - 50), Math.min(my + 14, TP + H - 9), t.figInk, 'left', true, 12);
      tx('오른쪽 아래가 무겁다', L + W - 8, TP + H - 11, t.figGreen, 'right', true, 12);
      /* 오른쪽(좁은 화면은 아래) 칸: 몫에 대한 밀도 */
      var L2 = small ? 56 : L + W + 74, T2 = small ? TP + H + 72 : TP, W2 = w - L2 - 14, H2 = small ? h - T2 - 44 : H, N = 60, c2 = [], mi = Math.min(d1, d2), ma = Math.max(d1, d2);
      for (i = 0; i <= N; i++) { var u = i / N, v = sg(u * st.s1 + (1 - u) * st.s2, u * st.t1 + (1 - u) * st.t2); c2.push(v); mi = Math.min(mi, v); ma = Math.max(ma, v); }
      var sp = Math.max(ma - mi, 0.05), a0 = mi - 0.12 * sp, a1 = ma + 0.15 * sp, stp = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2].filter(function (s) { return (a1 - a0) / s <= 7; })[0] || 2;
      function X2(u) { return L2 + u * W2; } function Y2(v) { return T2 + H2 - (v - a0) / (a1 - a0) * H2; }
      for (i = Math.ceil(a0 / stp - 1e-9); i * stp <= a1; i++) { ln([[L2, Y2(i * stp)], [L2 + W2, Y2(i * stp)]], t.figLine, 0.5); tx(mn((i * stp).toFixed(2)), L2 - 6, Y2(i * stp), t.figInk, 'right', false, 11); }
      [0, 0.5, 1].forEach(function (u) { tx(u === 0 ? '0 (물 2)' : u === 1 ? '1 (물 1)' : '0.5', X2(u), T2 + H2 + 12, t.figInk, u === 0 ? 'left' : u === 1 ? 'right' : 'center', false, 11); });
      tx('물 1 의 질량 몫 x', L2 + W2 / 2, T2 + H2 + 29, t.figInk, 'center'); tx(st.p === 0 ? '밀도 이상 (해면 기준, kg/m³)' : '기준 물과의 밀도 차 (kg/m³)', L2 - 44, T2 - 15, t.figInk, 'left', true);
      ctx.beginPath(); c2.forEach(function (v, k) { if (k) ctx.lineTo(X2(k / N), Y2(v)); else ctx.moveTo(X2(0), Y2(v)); }); ctx.closePath(); ctx.fillStyle = t.figSoftAmber; ctx.fill();
      ln([[X2(0), Y2(d2)], [X2(1), Y2(d1)]], t.figMuted, 2, [6, 4]); ln(c2.map(function (v, k) { return [X2(k / N), Y2(v)]; }), t.figRed, 2.6);
      ln([[X2(x), Y2(av)], [X2(x), Y2(dm)]], t.figInk, 2); dot(X2(1), Y2(d1), 5, t.figBlue); dot(X2(0), Y2(d2), 5, t.figTeal); dot(X2(x), Y2(av), 3.5, t.figPanel);
      ctx.beginPath(); ctx.rect(X2(x) - 5, Y2(dm) - 5, 10, 10); ctx.fillStyle = t.figAmber; ctx.fill(); ctx.stroke(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L2, T2, W2, H2);
      tx('실선: 섞인 물', L2 + 8, T2 + 12, t.figRed, 'left', true, 12); tx('파선: 평균', L2 + W2 - 8, T2 + H2 - 12, t.figInk, 'right', true, 12);
      var sgn = function (v) { return (st.p && v > 0 ? '+' : '') + mn(v.toFixed(2)); }, df = d1 - d2, cb = dm - av;
      var un = st.p ? '기준 물과 ' : '', U2 = ' kg/m³'; r1.set(un + sgn(d1) + U2); r2.set(un + sgn(d2) + U2); rc.set(Math.abs(df) < 0.005 ? '두 물의 밀도가 거의 같다' : '물 ' + (df > 0 ? '1 이 ' : '2 가 ') + Math.abs(df).toFixed(2) + ' kg/m³ 무겁다'); rm.set(ft(tm) + ', ' + '염분 ' + sm.toFixed(2) + ', ' + un + sgn(dm) + U2); ra.set(un + sgn(av) + U2); rd.set(mn((cb >= 0 ? '+' : '') + (Math.abs(cb) < 5e-4 ? '0.000' : cb.toFixed(3))) + ' kg/m³');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
