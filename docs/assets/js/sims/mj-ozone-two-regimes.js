/* 대기과학 10 ⑦ 오존 생성의 두 영역. P_H = k_T[OH][NO₂] + 2k_R[HO₂]², [OH] = k₁[HO₂][NO]/R_V, P(O₃) = k₁[HO₂][NO].
   NO = NOx/4, NO₂ = 3NOx/4, 1 ppb = 2.46e10 분자/cm³ (298 K, 지표). */
Sims.register('mj-ozone-two-regimes', {
  title: '오존 생성의 두 영역 — 같은 줄이기, 다른 결과',
  caption: '지도 위의 점을 끌거나 조절 막대를 움직여 보자. 그런 다음 ‘NOx 10 % 줄이기’와 ‘VOC 10 % 줄이기’를 번갈아 눌러, 점이 능선의 어느 쪽에 있느냐에 따라 오존의 생성 속도가 늘기도 하고 줄기도 하는 것을 확인하자. 맨 아래의 막대는 라디칼이 무엇이 되어 끝나는지를 보여 준다. ' +
    '단순화: 과산화 라디칼을 HO₂ 하나로 대표하고, NO 를 NOx 의 4분의 1 로 묶었으며, 한 점의 그 순간만 셈한다. 바람·침적·하루의 변화와 이미 있던 오존은 넣지 않았다. 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-ozone-two-regimes', PB = 2.46e10, K1 = 8.2e-12, KT = 1.1e-11, KR = 2.9e-12;
    var N0 = 0.3, N1 = 30, R0 = 1, R1 = 10, st = { n: 8, R: 4, ph: 1 }, last = '아직 누르지 않음', geo = null, cache = { ph: 0 };
    /* calc-begin */
    function calc(R, n, ph) {
      var NO = 0.25 * n * PB, NO2 = 0.75 * n * PB, P = ph * 1e7, a = 2 * KR, b = KT * K1 * NO * NO2 / R;
      var y = 2 * P / (b + Math.sqrt(b * b + 4 * a * P));
      return { P: K1 * y * NO * 3600 / PB, hno3: b * y / P, h2o2: a * y * y / P, ho2: y };
    }
    function ridge(R, ph) { var P = ph * 1e7, y = Math.sqrt(P / (6 * KR)); return Math.sqrt(2 * P * R / (3 * y * KT * K1 * 0.1875)) / PB; }
    /* calc-end */
    function solve(R, ph, L, up) { /* 능선의 위(up)·아래에서 P = L 인 NOx */
      var m = Math.log(ridge(R, ph)), a = up ? m : m - 6, b = up ? m + 6 : m, i, c;
      for (i = 0; i < 34; i++) { c = (a + b) / 2; if ((calc(R, Math.exp(c), ph).P > L) === up) a = c; else b = c; }
      return Math.exp((a + b) / 2);
    }
    function pk(R, ph) { return calc(R, ridge(R, ph), ph).P; }
    function contours(ph) {
      if (cache.ph === ph) return cache;
      var mx = pk(R1, ph), step = mx < 8 ? 1 : mx < 18 ? 2 : 4, out = [], L, i, j, N = 50;
      for (L = step; L < mx; L += step) {
        var a = R0, b = R1, c;
        if (pk(R0, ph) < L) { for (i = 0; i < 40; i++) { c = (a + b) / 2; if (pk(c, ph) < L) a = c; else b = c; } a = b; }
        var hi = [], lo = [];
        for (j = 0; j <= N; j++) { c = a + (R1 - a) * (j / N) * (j / N); hi.push([c, solve(c, ph, L, true)]); lo.push([c, solve(c, ph, L, false)]); }
        out.push({ L: L, hi: hi, lo: lo, joined: a > R0 });
      }
      cache = { ph: ph, list: out }; return cache;
    }
    function fn(v) { return v < 1 ? v.toFixed(2) : v < 10 ? v.toFixed(1) : v.toFixed(0); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? (w * 0.92 + w * 0.68 + 122) / w : 0.66; }, label: '왼쪽은 VOC 반응성과 NOx 의 평면에 그린 오존 생성 속도의 등치선 지도와 지금의 점, 오른쪽은 지금의 VOC 반응성에서 NOx 에 따른 오존 생성 속도, 아래는 라디칼 종결의 두 몫.' }), ctx = cv.ctx;
    var rP = api.readout('오존 생성 속도 '), rZ = api.readout('지금의 자리 '), rL = api.readout('방금 한 일 ');
    var sn = api.slider({ id: ID + '-n', label: 'NOx (로그 눈금)', min: Math.log10(N0), max: Math.log10(N1), step: 'any', value: Math.log10(st.n), format: function (v) { return fn(Math.pow(10, v)) + ' ppb'; }, onInput: function (v) { st.n = Math.pow(10, v); last = '점을 옮김'; draw(); } });
    var sr = api.slider({ id: ID + '-r', label: 'VOC 반응성', min: R0, max: R1, step: 'any', value: st.R, format: function (v) { return v.toFixed(1) + ' s⁻¹'; }, onInput: function (v) { st.R = v; last = '점을 옮김'; draw(); } });
    api.slider({ id: ID + '-p', label: '라디칼 생성', min: 0.2, max: 2, step: 0.1, value: st.ph, format: function (v) { return v.toFixed(1) + '×10⁷ 개/(cm³ s)'; }, onInput: function (v) { st.ph = v; last = '라디칼 생성을 바꿈'; draw(); } });
    var g = api.group();
    function cut(k, nm, s, lo) {
      if (st[k] * 0.9 < lo - 1e-9) { last = nm + ' 는 눈금의 끝이라 더 줄일 수 없음'; draw(); return; }
      var a = calc(st.R, st.n, st.ph).P, v = st[k] * 0.9; s.set(k === 'n' ? Math.log10(v) : v); st[k] = v;
      var b = calc(st.R, st.n, st.ph).P, c = (b / a - 1) * 100;
      last = nm + ' 10 % 줄임: 생성 속도 ' + a.toFixed(2) + ' → ' + b.toFixed(2) + ' ppb/h, ' + (Math.abs(c) < 0.5 ? '거의 그대로' : c > 0 ? '늘었다 (+' + c.toFixed(0) + ' %)' : '줄었다 (−' + (-c).toFixed(0) + ' %)'); draw();
    }
    api.button('NOx 10 % 줄이기', function () { cut('n', 'NOx', sn, N0); }, { parent: g, primary: true });
    api.button('VOC 10 % 줄이기', function () { cut('R', 'VOC', sr, R0); }, { parent: g, primary: true });
    api.button('처음 자리로', function () { sn.set(Math.log10(8)); sr.set(4); st.n = 8; st.R = 4; last = '처음 자리로'; draw(); }, { parent: g });

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, q = calc(st.R, st.n, st.ph), i;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(s, x, y, al, bd, c, sz, bg) { ctx.font = (bd ? '600 ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = bg || t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function pl(a, c, lw, d) { ctx.beginPath(); a.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function dot(x, y) { ctx.beginPath(); ctx.arc(x, y, 8, 0, 7); ctx.fillStyle = t.figAmber; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 2; ctx.stroke(); }
      var NT = [0.3, 1, 3, 10, 30], lr = Math.log(N1 / N0);
      /* ── (가) 지도 ── */
      var L = 44, T = 34, W = sm ? w - 54 : w * 0.5 - 52, H = sm ? w * 0.92 - 80 : h - 190;
      var X = function (R) { return L + W * (R - R0) / (R1 - R0); }, Y = function (n) { return T + H * Math.log(N1 / n) / lr; };
      geo = { L: L, T: T, W: W, H: H };
      tx('(가) 오존 생성 속도의 지도 (ppb/h)', 4, 14, 'left', true, null, 13, t.figPaper);
      ctx.fillStyle = t.figPanel; ctx.fillRect(L, T, W, H);
      NT.forEach(function (n) { pl([[L, Y(n)], [L + W, Y(n)]], t.figLine, 0.6); tx(String(n), L - 6, Y(n), 'right', false, null, 11, t.figPaper); });
      for (i = 2; i <= 10; i += 2) { pl([[X(i), T], [X(i), T + H]], t.figLine, 0.6); tx(String(i), X(i), T + H + 11, 'center', false, null, 11, t.figPaper); }
      ctx.save(); ctx.beginPath(); ctx.rect(L, T, W, H); ctx.clip();
      var C = contours(st.ph).list, labs = [], M = function (p) { return [X(p[0]), Y(p[1])]; };
      C.forEach(function (c) {
        if (c.joined) pl(c.lo.slice().reverse().concat(c.hi).map(M), t.figBlue, 1.5); else { pl(c.lo.map(M), t.figBlue, 1.5); pl(c.hi.map(M), t.figBlue, 1.5); }
        var a = Math.max(c.hi[0][0], 1), R = a + (R1 - a) * 0.62; if (a < 9) labs.push([X(R), Y(solve(R, st.ph, c.L, true)), c.L]);
      });
      var rd = []; for (i = 0; i <= 60; i++) { var R = R0 + (R1 - R0) * i / 60; rd.push([X(R), Y(ridge(R, st.ph))]); } pl(rd, t.figRed, 3, [9, 5]);
      ctx.restore();
      labs.forEach(function (l) { if (l[1] > T + 8 && l[1] < T + H - 8) tx(String(l[2]), l[0], l[1], 'center', true, t.figBlue, 11); });
      tx('VOC 제한', X(2.3), Y(18), 'center', true, null, 13); tx('NOx 제한', X(7.8), Y(0.5), 'center', true, null, 13); tx('능선', X(1.15), Y(ridge(1.15, st.ph)) + 13, 'left', true, t.figRed, 11);
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, T, W, H);
      pl([[L, Y(st.n)], [X(st.R), Y(st.n)], [X(st.R), T + H]], t.figInk, 1, [3, 3]); dot(X(st.R), Y(st.n));
      tx('VOC 반응성 (s⁻¹)', L + W / 2, T + H + 28, 'center', false, null, 12, t.figPaper);
      ctx.save(); ctx.translate(11, T + H / 2); ctx.rotate(-Math.PI / 2); tx('NOx (ppb, 로그)', 0, 0, 'center', false, null, 12, t.figPaper); ctx.restore();
      /* ── (나) 곡선 ── */
      var L2 = sm ? 44 : w * 0.5 + 44, T2 = sm ? T + H + 78 : T, W2 = sm ? w - 54 : w * 0.5 - 54, H2 = sm ? w * 0.68 - 70 : H, top = pk(st.R, st.ph), yt = [1, 2, 5, 10, 20].filter(function (s) { return top * 1.18 / s <= 5; })[0] || 20, ym = Math.ceil(top * 1.18 / yt) * yt;
      var X2 = function (n) { return L2 + W2 * Math.log(n / N0) / lr; }, Y2 = function (v) { return T2 + H2 * (1 - v / ym); };
      tx('(나) VOC 반응성 ' + st.R.toFixed(1) + ' s⁻¹ 에서 본 단면', L2 - 40, T2 - 20, 'left', true, null, 13, t.figPaper);
      ctx.fillStyle = t.figPanel; ctx.fillRect(L2, T2, W2, H2);
      for (i = 0; i <= ym + 1e-9; i += yt) { pl([[L2, Y2(i)], [L2 + W2, Y2(i)]], t.figLine, 0.6); tx(String(i), L2 - 6, Y2(i), 'right', false, null, 11, t.figPaper); }
      NT.forEach(function (n) { pl([[X2(n), T2], [X2(n), T2 + H2]], t.figLine, 0.6); tx(String(n), X2(n), T2 + H2 + 11, 'center', false, null, 11, t.figPaper); });
      var cu = []; for (i = 0; i <= 160; i++) { var n = N0 * Math.exp(lr * i / 160); cu.push([X2(n), Y2(calc(st.R, n, st.ph).P)]); } pl(cu, t.figBlue, 2.6);
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L2, T2, W2, H2);
      pl([[X2(st.n), Y2(q.P)], [X2(st.n), T2 + H2]], t.figInk, 1, [3, 3]); dot(X2(st.n), Y2(q.P));
      tx('NOx (ppb, 로그)', L2 + W2 / 2, T2 + H2 + 28, 'center', false, null, 12, t.figPaper);
      tx('P(O₃) (ppb/h)', L2 + 6, T2 + 11, 'left', false, null, 11);
      /* ── (다) 종결의 몫 ── */
      var bx = 12, bw = w - 24, by = h - 76, bh = 26, s = bw * q.hno3;
      tx('(다) 라디칼은 무엇이 되어 끝나는가', 4, by - 16, 'left', true, null, 13, t.figPaper);
      ctx.fillStyle = t.figSoftRed; ctx.fillRect(bx, by, s, bh); ctx.fillStyle = t.figSoftBlue; ctx.fillRect(bx + s, by, bw - s, bh);
      ctx.save(); ctx.beginPath(); ctx.rect(bx, by, s, bh); ctx.clip(); for (i = -bh; i < s; i += 9) pl([[bx + i, by + bh], [bx + i + bh, by]], t.figRed, 1); ctx.restore();
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; ctx.strokeRect(bx, by, bw, bh); pl([[bx + s, by], [bx + s, by + bh]], t.figInk, 2.2);
      if (s > 90) tx('질산 (빗금)', bx + 8, by + bh / 2, 'left', true, null, 12, t.figSoftRed); if (bw - s > 90) tx('과산화 수소', bx + bw - 8, by + bh / 2, 'right', true, null, 12, t.figSoftBlue);
      [0, 25, 50, 75, 100].forEach(function (v) { var x = bx + bw * v / 100; pl([[x, by + bh], [x, by + bh + 5]], t.figInk, 1); tx(v + (v === 100 ? ' %' : ''), x, by + bh + 14, v === 0 ? 'left' : v === 100 ? 'right' : 'center', false, null, 11, t.figPaper); });
      tx('원리를 보는 모형이며 예보·판단에 쓰지 않는다', w / 2, h - 10, 'center', false, t.figMuted, 11, t.figPaper);
      rP.set(q.P.toFixed(1) + ' ppb/h'); var k = st.n / ridge(st.R, st.ph); rZ.set(Math.abs(Math.log(k)) < 0.05 ? '능선에 걸침 — 두 영역의 경계' : k > 1 ? '능선의 위쪽 — VOC 제한' : '능선의 아래쪽 — NOx 제한'); rL.set(last);
    }
    /* ── 끌기 ── */
    var c = cv.canvas, drag = false;
    function at(e) { var b = c.getBoundingClientRect(); return [(e.clientX - b.left) * cv.w / b.width, (e.clientY - b.top) * cv.h / b.height]; }
    function near(p, r) { var x = geo.L + geo.W * (st.R - R0) / (R1 - R0), y = geo.T + geo.H * Math.log(N1 / st.n) / Math.log(N1 / N0); return Math.hypot(p[0] - x, p[1] - y) < r; }
    function inside(p) { return p[0] >= geo.L && p[0] <= geo.L + geo.W && p[1] >= geo.T && p[1] <= geo.T + geo.H; }
    function move(p) {
      var R = Math.min(R1, Math.max(R0, R0 + (R1 - R0) * (p[0] - geo.L) / geo.W)), n = Math.min(N1, Math.max(N0, N1 * Math.exp(-(p[1] - geo.T) / geo.H * Math.log(N1 / N0))));
      sr.set(R); sn.set(Math.log10(n)); st.R = R; st.n = n; draw();
    }
    c.style.touchAction = 'pan-y';
    c.addEventListener('touchstart', function (e) { if (e.touches.length === 1 && near(at(e.touches[0]), 32)) e.preventDefault(); }, { passive: false });
    c.addEventListener('pointerdown', function (e) { var p = at(e); if (near(p, e.pointerType === 'mouse' ? 14 : 32) || (e.pointerType === 'mouse' && inside(p))) { drag = true; try { c.setPointerCapture(e.pointerId); } catch (x) { /* 가짜 포인터 */ } move(p); } });
    c.addEventListener('pointermove', function (e) { var p = at(e); if (drag) move(p); else c.style.cursor = near(p, 14) ? 'grab' : inside(p) ? 'crosshair' : ''; });
    ['pointerup', 'pointercancel'].forEach(function (k) { c.addEventListener(k, function () { drag = false; }); });
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
