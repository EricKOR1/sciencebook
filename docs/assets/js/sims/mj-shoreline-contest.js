/* 퇴적·층서학 6 해안선 겨루기(⑥): 수용 공간이 생기는 속도 A 와 공급 S 를 견주어 해안선·쌓임·면의 때를 셈한다 */
Sims.register('mj-shoreline-contest', {
  title: '해안선 겨루기 — 자리가 생기는 속도 A 와 채우는 속도 S',
  caption: '위 그래프에서 A 곡선이 S 선을 내려가며 지나는 때가 최대 범람면이다. 시간을 옮기거나 재생해 그때 해안선이 어느 쪽으로 가는지 아래 단면에서 확인해 보자. 처음 값은 예제 6 이다. 침강 B 만 크게 올릴 때와 공급 S 만 크게 올릴 때 띠에서 각각 무엇이 사라지는지 보자. ' +
    '단순화: E = a sin(2πt/T), A = dE/dt + B, 해안선의 속도 (S − A)/tanα 만 셈했다. 경사는 어디서나 같고 바다 밑에는 고르게 S 로 쌓이며, 드러난 땅의 깎임·압밀·심해로 비켜 간 퇴적물은 넣지 않았다.',
  init: function (api) {
    var ID = 'mj-shoreline-contest', PI2 = Math.PI * 2;
    var st = { a: 20, T: 2, B: 40, S: 70, m: 0.001, t: 2 };
    function M() { return PI2 * st.a / st.T; }
    function E(t) { return st.a * Math.sin(PI2 * t / st.T); }
    function R(t) { return E(t) + st.B * t; }
    function A(t) { return M() * Math.cos(PI2 * t / st.T) + st.B; }
    function X(t) { return (st.S * t - R(t)) / st.m / 1000; }          // km, 바다 쪽이 양
    /* A = v 를 내려가며 지나는 때와 올라가며 지나는 때. 없으면 -1(A 가 늘 v 이하) 또는 1(늘 v 이상) */
    function cross(v) {
      var mm = M(), hi = st.B + mm, lo = st.B - mm;
      if (hi <= v + 1e-9) return -1;
      if (lo >= v - 1e-9) return 1;
      var q = Math.acos((v - st.B) / mm) * st.T / PI2; return [q, st.T - q];
    }
    function kind(t) {
      var x = A(t), e = 0.05;
      if (Math.abs(x - st.S) < e) return 'eq';
      if (x > st.S) return 'T';
      if (Math.abs(x) < e) return 'zero';
      return x < 0 ? 'F' : 'N';
    }
    function num(v, d) { var s = v.toFixed(d); if (+s === 0) s = s.replace('-', ''); return s.replace('-', '−'); }
    function tf(t) { return num(t, st.T >= 1.95 ? 2 : 3); }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.5 : 0.86; },
      label: '위는 시간에 따른 A 와 S 의 그래프와 체계열 띠, 아래는 육지가 왼쪽·바다가 오른쪽인 해안 단면과 해안선이 지나간 길'
    });
    var ctx = cv.ctx;
    var rN = api.readout('지금 '), rV = api.readout('해안선의 속도 '), rM = api.readout('최대 범람면 '), rF = api.readout('순차 경계 시작 '), rL = api.readout('상대 해수면 최저 '), rT = api.readout('해침면 '), rD = api.readout('상대 해수면 하강 '), rG = api.readout('최대 범람면은 전 지구 해수면 최고보다 ');
    var f0 = function (u) { return function (v) { return num(v, 0) + u; }; };
    function sl(k, label, min, max, step, val, fmt, set) {
      return api.slider({ id: ID + '-' + k, label: label, min: min, max: max, step: step, value: val, format: fmt, onInput: function (v) { set(v); draw(); } });
    }
    var frac = 1;
    var sA = sl('a', '해수면 진폭 a', 0, 60, 1, 20, f0(' m'), function (v) { st.a = v; });
    var sT = sl('period', '주기 T', 10, 500, 10, 200, function (v) { return v + '만 년'; }, function (v) { st.T = v / 100; st.t = frac * st.T; });
    var sB = sl('b', '침강 B', -50, 150, 1, 40, f0(' m/백만 년'), function (v) { st.B = v; });
    var sS = sl('s', '공급 S', 0, 200, 1, 70, f0(' m/백만 년'), function (v) { st.S = v; });
    var sM = sl('slope', '경사 tanα', 0.0005, 0.005, 0.0005, 0.001, function (v) { return v.toFixed(4); }, function (v) { st.m = v; });
    var sP = sl('time', '시간(한 바퀴 가운데)', 0, 1, 0.005, 1, function (v) { return Math.round(v * 100) + ' %'; }, function (v) { frac = v; st.t = v * st.T; });
    var g = api.group();
    var bP = api.button('재생', function () { if (loop.playing) stop(); else { if (frac >= 1) sP.set(0); bP.textContent = '멈춤'; loop.play(); } }, { primary: true, parent: g });
    api.button('예제 6 의 값으로', function () { stop(); sA.set(20); sT.set(200); sB.set(40); sS.set(70); sM.set(0.001); sP.set(1); }, { parent: g });
    var loop = api.loop(function (dt) { if (!(dt > 0)) return; var v = Math.min(1, frac + dt / 9); sP.set(v); if (v >= 1) stop(); });
    function stop() { loop.pause(); bP.textContent = '재생'; }
    loop.pause();

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, i, j;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function lab(s, x, y, col, al, bold, size) {
        ctx.font = (bold ? 'bold ' : '') + (size || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left';
        ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(s, x, y);
      }
      function ln(p, col, lw, dash) { ctx.beginPath(); p.forEach(function (q, k) { if (k) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(dash || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      var COL = { T: t.figSoftGreen, N: t.figSoftBlue, L: t.figSoftAmber, F: t.figSoftRed };
      var cs = cross(st.S), c0 = cross(0), both = Array.isArray(cs) && Array.isArray(c0), T = st.T;
      var L = 52, Rr = w - 14, y1 = 30, y2 = Math.round(h * (small ? 0.34 : 0.37)), gx = function (q) { return L + q / T * (Rr - L); };
      /* 구간 */
      var ed = [0].concat(Array.isArray(cs) ? cs : [], Array.isArray(c0) ? c0 : [], [T / 2, T]).sort(function (p, q) { return p - q; }), sg = [];
      for (i = 0; i < ed.length - 1; i++) {
        if (ed[i + 1] - ed[i] < T * 1e-6) continue;
        var mid = (ed[i] + ed[i + 1]) / 2, x = A(mid), k = Math.abs(x - st.S) < 1e-9 ? 'E' : x > st.S ? 'T' : x < -1e-9 ? 'F' : (mid > T / 2 && both ? 'L' : 'N');
        if (sg.length && sg[sg.length - 1].k === k) sg[sg.length - 1].b = ed[i + 1]; else sg.push({ a: ed[i], b: ed[i + 1], k: k });
      }
      COL.E = t.figSoftViolet;
      var NM = both ? { T: '해침', N: '고위', L: '저위 늦은 때', F: '저위 이른 때', E: '누적' } : { T: '해침', N: '정상 해퇴', L: '정상 해퇴', F: '강제 해퇴', E: '누적' };
      /* 1단: A 와 S */
      var hi = Math.max(st.B + M(), st.S, 10), lo = Math.min(st.B - M(), 0), pad = (hi - lo) * 0.1; hi += pad; lo -= pad;
      var gy = function (v) { return y2 - (v - lo) / (hi - lo) * (y2 - y1); };
      sg.forEach(function (s) { ctx.fillStyle = COL[s.k]; ctx.fillRect(gx(s.a), y1, gx(s.b) - gx(s.a), y2 - y1); });
      ln([[L, y1], [Rr, y1], [Rr, y2], [L, y2], [L, y1]], t.figLine, 1);
      ln([[L, gy(0)], [Rr, gy(0)]], t.figMuted, 1.2); ln([[L, gy(st.S)], [Rr, gy(st.S)]], t.figAmber, 2.4);
      var p = []; for (i = 0; i <= 200; i++) p.push([gx(T * i / 200), gy(A(T * i / 200))]);
      ln(p, t.figGreen, 2.8);
      var raw = (hi - lo) / 5, mag = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), stp = [1, 2, 5, 10].map(function (q) { return q * mag; }).filter(function (q) { return q >= raw; })[0];
      for (var v = Math.ceil(lo / stp) * stp; v <= hi; v += stp) { ln([[L - 4, gy(v)], [L, gy(v)]], t.figInk, 1); lab(num(v, 0), L - 7, gy(v), t.figInk, 'right', false, 11); }
      lab('속도 (m/백만 년)', L - 40, 14, t.figInk); lab('A = dE/dt + B', Rr - 104, 14, t.figGreen, 'right', true); lab('S = ' + num(st.S, 0), Rr - 4, 14, t.figAmber, 'right', true);
      /* 띠 */
      var yb = y2 + 8, bh = 20;
      sg.forEach(function (s) {
        ctx.fillStyle = COL[s.k]; ctx.fillRect(gx(s.a), yb, gx(s.b) - gx(s.a), bh); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1; ctx.strokeRect(gx(s.a), yb, gx(s.b) - gx(s.a), bh);
        ctx.font = (small ? 11 : 12) + 'px ' + t.fontBody; if (ctx.measureText(NM[s.k]).width < gx(s.b) - gx(s.a) - 4) { ctx.fillStyle = t.figInk; ctx.textAlign = 'center'; ctx.fillText(NM[s.k], (gx(s.a) + gx(s.b)) / 2, yb + bh / 2 + 1); }
      });
      if (!small) lab(both ? '체계열' : '움직임', L - 6, yb + 11, t.figInk, 'right', false, 11);
      /* 면의 때 */
      var ev = []; if (Array.isArray(cs)) ev.push([cs[0], '최대 범람면'], [cs[1], '해침면']); if (Array.isArray(c0)) ev.push([c0[0], '순차 경계 시작']);
      ev.sort(function (p1, q1) { return p1[0] - q1[0]; }); var row = 0, last = [-1e9, -1e9, -1e9];
      ev.forEach(function (e) {
        ln([[gx(e[0]), y1], [gx(e[0]), yb + bh + 5]], t.figRed, 1.3, [4, 4]);
        var s = e[1] + ' ' + tf(e[0]); ctx.font = 'bold ' + (small ? 11 : 12) + 'px ' + t.fontBody; var hw = ctx.measureText(s).width / 2, cx = Math.max(4 + hw, Math.min(w - 6 - hw, gx(e[0])));
        for (row = 0; row < 2 && last[row] > cx - hw - 6; row++); last[row] = cx + hw; lab(s, cx, yb + bh + 14 + row * 15, t.figRed, 'center', true, small ? 11 : 12);
      });
      if (st.a > 0) { var xe = gx(T / 4); ln([[xe, y1], [xe, y2]], t.figBlue, 1.2, [1, 4]); lab('E 최고', xe, y2 - 9, t.figBlue, 'center', false, 11); }
      ln([[gx(st.t), y1 - 4], [gx(st.t), yb + bh]], t.figInk, 2);
      ctx.beginPath(); ctx.arc(gx(st.t), gy(A(st.t)), 4.5, 0, 7); ctx.fillStyle = t.figPaper; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 2; ctx.stroke();
      /* 알림 */
      var msg = [], ym = yb + bh + 62;
      if (st.a === 0) msg.push('해수면이 붙박여 A 가 늘 B 와 같다');
      if (cs === -1) msg.push(Math.abs(st.B - st.S) < 1e-9 && st.a === 0 ? '해안선이 제자리에서 쌓인다(누적)' : 'A 가 S 를 넘지 못해 해침이 없다');
      else if (cs === 1) msg.push('A 가 늘 S 보다 커서 내내 해침이다');
      if (c0 === 1) msg.push('A 의 가장 작은 값 ' + (st.B - M() > 0 ? '+' : '') + num(st.B - M(), 1) + ' — 순차 경계가 없다'); else if (c0 === -1) msg.push('A 가 늘 0 이하라 상대 해수면이 오르지 않는다');
      if (both) msg.push('해침과 강제 해퇴가 모두 있다'); else if (Array.isArray(c0)) msg.push('강제 해퇴는 있다'); else if (Array.isArray(cs)) msg.push('해침은 있다');
      if (small) msg.forEach(function (s, q) { lab(s, 12, ym - 6 + q * 16, t.figInk, 'left', true, 12); }); else lab(msg.join(' · '), L, ym, t.figInk, 'left', true, 13);
      /* 2단: 단면 */
      var s1 = ym + (small ? 44 : 26), s2 = h - 30, xs = [], n = 0;
      for (i = 0; i <= 200; i++) xs.push(X(T * i / 200));
      var xl = Math.min.apply(null, xs), xr = Math.max.apply(null, xs), Rm = -1e9; for (i = 0; i <= 200; i++) Rm = Math.max(Rm, R(T * i / 200));
      var sp = Math.max(xr - xl, 1.5 * (Rm - Math.min(0, R(T))) / st.m / 1000 * 0.4, 2 / 1000 / st.m); xl -= sp * 0.3; xr += sp * 0.3;
      var K = st.m * 1000, z0 = -K * xr, z1 = Math.max(Rm, -K * xl, st.S * T - K * xr) * 1.0; z1 += (z1 - z0) * 0.14; z0 -= (z1 - z0) * 0.04;
      var px = function (q) { return 12 + (q - xl) / (xr - xl) * (w - 24); }, py = function (z) { return s2 - (z - z0) / (z1 - z0) * (s2 - s1); };
      ctx.save(); ctx.beginPath(); ctx.rect(12, s1, w - 24, s2 - s1); ctx.clip(); ctx.fillStyle = t.figPanel; ctx.fillRect(12, s1, w - 24, s2 - s1);
      var NX = 240, gxk = [], sf = []; for (j = 0; j <= NX; j++) { gxk.push(xl + (xr - xl) * j / NX); sf.push(-K * gxk[j]); }
      var base = sf.slice(), NT = 60, lay = [];
      for (i = 1; i <= NT; i++) {
        var q0 = T * i / NT; if (q0 > st.t + 1e-9) { if (st.t - T * (i - 1) / NT < 1e-9) break; q0 = st.t; n = 1; }
        var r = R(q0), xx = X(q0), nw = sf.map(function (z, q) { return gxk[q] > xx ? Math.max(z, st.S * q0 - K * gxk[q]) : Math.max(z, r); });
        lay.push({ lo: sf, hi: nw, t: q0 - T / NT / 2 }); sf = nw; if (n) break;
      }
      /* 바닷물 */
      var rn = R(st.t), xn = X(st.t);
      ctx.fillStyle = t.figSoftTeal; ctx.fillRect(px(xn), py(rn), w, py(z0) - py(rn));
      function area(a1, b1, col) { ctx.beginPath(); b1.forEach(function (z, q) { if (q) ctx.lineTo(px(gxk[q]), py(z)); else ctx.moveTo(px(gxk[q]), py(z)); }); for (var q = NX; q >= 0; q--) ctx.lineTo(px(gxk[q]), py(a1[q])); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      var sk = function (u) { u = Math.max(0, u); for (var q = 0; q < sg.length; q++) if (u <= sg[q].b) return sg[q].k; return sg[sg.length - 1].k; };
      area(base.map(function () { return z0; }), base, t.figSoftViolet);
      lay.forEach(function (l, q) { area(l.lo, l.hi, COL[sk(l.t)]); });
      lay.forEach(function (l, q) { if (q % 5 === 4) ln(l.hi.map(function (z, u) { return [px(gxk[u]), py(z)]; }), t.figMuted, 0.8); });
      ln(base.map(function (z, q) { return [px(gxk[q]), py(z)]; }), t.figInk, 2); ln(sf.map(function (z, q) { return [px(gxk[q]), py(z)]; }), t.figInk, 2);
      ln([[px(xn), py(rn)], [w, py(rn)]], t.figBlue, 2.2);
      var tr = []; for (i = 0; i <= 200; i++) { var u = st.t * i / 200; tr.push([px(X(u)), py(R(u))]); }
      ln(tr, t.figRed, 2.8);
      ctx.beginPath(); ctx.arc(px(X(0)), py(0), 4, 0, 7); ctx.fillStyle = t.figPaper; ctx.fill(); ctx.strokeStyle = t.figRed; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.arc(px(xn), py(rn), 5.5, 0, 7); ctx.fillStyle = t.figRed; ctx.fill();
      var sgn = Math.abs(st.S - A(st.t)) < 0.05 ? 0 : (st.S > A(st.t) ? 1 : -1);
      if (sgn) { var ax = px(xn) + sgn * 12, bx = px(xn) + sgn * 44, ay = py(rn) - 14; ln([[ax, ay], [bx - sgn * 7, ay]], t.figInk, 2.6); ctx.beginPath(); ctx.moveTo(bx, ay); ctx.lineTo(bx - sgn * 10, ay - 5); ctx.lineTo(bx - sgn * 10, ay + 5); ctx.closePath(); ctx.fillStyle = t.figInk; ctx.fill(); }
      ctx.restore(); ln([[12, s1], [w - 12, s1], [w - 12, s2], [12, s2], [12, s1]], t.figLine, 1);
      lab('육지', 18, s2 - 12, t.figInk); lab('바다', w - 18, Math.min(py(rn) + 11, s2 - 36), t.figInk, 'right'); lab('굵은 선: 지나간 해안선(빈 동그라미에서 시작)', 18, h - 12, t.figInk, 'left', false, small ? 11 : 12);
      var ex = ((s2 - s1) / (z1 - z0)) / ((w - 24) / (xr - xl) / 1000), kmr = (xr - xl) / 4, mg = Math.pow(10, Math.floor(Math.log(kmr) / Math.LN10)), km = kmr >= 5 * mg ? 5 * mg : kmr >= 2 * mg ? 2 * mg : mg;
      var bx1 = w - 18 - km / (xr - xl) * (w - 24); ln([[bx1, s2 - 12], [w - 18, s2 - 12]], t.figInk, 2); lab(+km.toPrecision(1) + ' km', (bx1 + w - 18) / 2, s2 - 22, t.figInk, 'center', false, 11);
      lab('세로 과장 약 ' + (+ex.toPrecision(2)) + '배', w - 14, h - 12, t.figMuted, 'right', false, small ? 11 : 12);

      /* 읽을 값 */
      var kd = kind(st.t), un = '백만 년', sv = (st.S - A(st.t)) / st.m / 1000;
      rN.set(tf(st.t) + un + ', A = ' + num(A(st.t), 1) + ' — ' + { T: 'A > S, 해침', N: '0 < A < S, 정상 해퇴', F: 'A < 0, 강제 해퇴', eq: 'A = S, 누적', zero: 'A = 0, 상대 해수면이 멈춤' }[kd]);
      rV.set(kd === 'eq' ? '0' : num(Math.abs(sv), Math.abs(sv) < 10 ? 1 : 0) + ' km/백만 년, ' + (sv > 0 ? '바다 쪽' : '육지 쪽'));
      rM.set(Array.isArray(cs) ? tf(cs[0]) + un : '없음'); rT.set(Array.isArray(cs) ? tf(cs[1]) + un : '없음');
      rF.set(Array.isArray(c0) ? tf(c0[0]) + un : '없음'); rL.set(Array.isArray(c0) ? tf(c0[1]) + un : '없음');
      rD.set(Array.isArray(c0) ? num(R(c0[0]) - R(c0[1]), R(c0[0]) - R(c0[1]) < 1 ? 2 : 1) + ' m' : c0 === 1 ? '없음' : '내내 내림');
      if (Array.isArray(cs)) { var d = (T / 4 - cs[0]) * 1e6, ab = Math.abs(d); rG.set(ab < 1 ? '앞서지도 늦지도 않는다(같은 때)' : (ab >= 1e4 ? num(ab / 1e4, 1) + '만 년 ' : Math.round(ab / 10) * 10 + '년 ') + (d > 0 ? '앞선다' : '늦다')); } else rG.set('–');
    }
    api.onResize(draw); if (api.onTheme) api.onTheme(draw); draw();
  }
});
