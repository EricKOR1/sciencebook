/* 퇴적·층서학 4 ⑦: 전진하는 삼각주. U = f M / [ρ_s (1 − n) W h], ρ_s = 2650, n = 0.50.
   앞면은 꼴이 그대로인 곧은 비탈(높이 h, 기울기 a). 물가는 X(t) = U t, 비탈의 발치는 X + h/tan a.
   시추공 x_b 에 쌓인 두께 = clamp((X + h/tan a − x_b) tan a, 0, h), 비탈이 지나는 동안 쌓이는 속도 = U tan a. */
Sims.register('mj-delta-progradation', {
  title: '전진하는 삼각주 — 공급, 수심, 그리고 시추공의 기록',
  caption: '재생을 누르면 앞면이 오른쪽(바다 쪽)으로 나아가고, 시추공 자리에는 바닥층, 앞면층, 꼭대기층이 아래에서 위로 쌓인다. 공급을 2배로 하면 속도도 2배, 수심을 2배로 하면 속도는 절반이다. 앞면의 기울기를 바꾸어도 전진 속도는 그대로이고, 한 자리에 연속이 다 쌓이는 시간만 달라진다. 공극률은 0.50, 알갱이의 밀도는 2650 kg/m³ 로 고정했으므로 공극률이 다른 문제의 값은 식에 직접 넣어 구한다. 해수면은 고정했고 침강과 압밀은 없으며, 꼴이 같은 곧은 비탈이 그대로 나아간다고 보았다. 그래서 바닥층은 비탈의 맨 아래 10분의 1, 꼭대기층은 맨 위 10분의 1 로 단순하게 나누었다(실제 바닥층은 훨씬 완만하고 멀리 뻗는다). 세로는 크게 과장했다.',
  init: function (api) {
    var id = 'mj-delta-progradation-', st = { M: 11, f: 0.6, W: 50, h: 40, a: 0.5, b: 0.5 }, prog = api.reduced ? 0.62 : 0, D = Math.PI / 180;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.72 : 0.56; }, label: '삼각주 단면과 시추공의 주상도' }), ctx = cv.ctx, T;
    var r1 = api.readout('전진 속도 U '), r2 = api.readout('지난 시간 '), r3 = api.readout('이 자리의 쌓이는 속도 '), r4 = api.readout('이 자리의 두께 '), r5 = api.readout('한 자리에 다 쌓이는 시간 ');
    function sup(n) { return String(n).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; }); }
    function sci(v) { var e = Math.floor(Math.log10(v) + 1e-9), m = v / Math.pow(10, e); if (+m.toFixed(1) >= 10) { m /= 10; e++; } return m.toFixed(1) + '×10' + sup(e); }
    function num(v) { if (v === 0) return '0'; if (v >= 1000) return String(+v.toPrecision(3)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); return v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(0) : v >= 1 ? v.toFixed(1) : v.toPrecision(2); }
    function yrs(v) { return v < 1 ? num(v * 365) + '일' : num(v) + '년'; }
    function rate(v) { return v === 0 ? '0' : v >= 1 ? num(v) + ' m/년' : v >= 0.01 ? num(v * 100) + ' cm/년' : num(v * 1000) + ' mm/년'; }
    function len(v) { return v >= 1000 ? (v / 1000 >= 10 ? (v / 1000).toFixed(0) : (v / 1000).toFixed(1)) + ' km' : Math.round(v) + ' m'; }
    function calc() {
      var M = Math.pow(10, st.M), U = st.f * M / (2650 * 0.5 * st.W * 1000 * st.h), ta = Math.tan(st.a * D), Lf = st.h / ta, win = 3.6 * Lf, tEnd = 2.6 * Lf / U, t = prog * tEnd, X = U * t, xb = st.b * win;
      var z = Math.max(0, Math.min(st.h, (X + Lf - xb) * ta)), on = z > 0 && z < st.h;
      return { M: M, U: U, ta: ta, Lf: Lf, win: win, tEnd: tEnd, t: t, X: X, xb: xb, z: z, r: on ? U * ta : 0, dur: Lf / U, where: z <= 0 ? '아직 앞바다' : z >= st.h ? '다 메워져 물 밖' : z < 0.1 * st.h ? '바닥층이 쌓인다' : z < 0.9 * st.h ? '앞면층이 쌓인다' : '꼭대기층이 쌓인다' };
    }
    function text(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = T.figPaper; ctx.strokeText(s, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(s, x, y); }
    function path(P, close) { ctx.beginPath(); P.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); if (close) ctx.closePath(); }
    function tex(P, kind) {   // 무늬: 진흙 짧은 줄, 모래 점
      path(P, true); ctx.fillStyle = kind === 'mud' ? T.figSoftTeal : kind === 'top' ? T.figSoftGreen : T.figSoftAmber; ctx.fill(); ctx.save(); ctx.clip();
      var xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; }), a = Math.floor(Math.min.apply(0, xs) / 14) * 14, b = Math.max.apply(0, xs), c = Math.floor(Math.min.apply(0, ys) / 7) * 7, d = Math.max.apply(0, ys), x, y;
      for (y = c; y < d; y += 7) for (x = a + (Math.round(y / 7) % 2 ? 7 : 0); x < b; x += 14) { if (kind === 'sand') { ctx.fillStyle = T.figAmber; ctx.fillRect(x, y, 2, 2); } else { ctx.fillStyle = kind === 'mud' ? T.figTeal : T.figGreen; ctx.fillRect(x, y + 3, kind === 'mud' ? 6 : 2, kind === 'mud' ? 1.2 : 5); } }
      ctx.restore();
    }
    function grain(u) { return u < 0.1 ? 0.2 : u < 0.9 ? 0.34 + (u - 0.1) / 0.8 * 0.5 : 0.5; }   // 상향 조립: 아래 진흙 → 위 모래
    function draw() {
      T = api.tokens(); var w = cv.w, h = cv.h, nar = w < 560, c = calc(); ctx.clearRect(0, 0, w, h);
      var x0 = 50, x1 = nar ? w - 12 : w * 0.66, SL = 74, BT = nar ? h * 0.42 : h - 66, k = (x1 - x0) / c.win, ky = (BT - SL) / st.h;
      var X = function (x) { return x0 + x * k; }, Yd = function (d) { return SL + d * ky; };
      function band(d0, d1, kind) {   // 깊이 d0~d1 의 몸: 왼쪽 끝부터 비탈까지
        var P = [[x0, Yd(d0)], [Math.min(x1, X(c.X + d0 / c.ta)), Yd(d0)]], xr = c.X + d1 / c.ta;
        if (X(xr) > x1) { P.push([x1, Yd((c.win - c.X) * c.ta)]); if ((c.win - c.X) * c.ta < d1) P.push([x1, Yd(d1)]); } else P.push([X(xr), Yd(d1)]);
        P.push([x0, Yd(d1)]); tex(P, kind);
      }
      ctx.fillStyle = T.figSoftBlue; path([[X(c.X), SL], [x1, SL], [x1, BT], [Math.min(x1, X(c.X + c.Lf)), BT]], true); ctx.fill();
      band(0.9 * st.h, st.h, 'mud'); band(0.1 * st.h, 0.9 * st.h, 'sand'); band(0, 0.1 * st.h, 'top');
      ctx.fillStyle = T.figSoftTeal; ctx.fillRect(x0, BT, x1 - x0, 12);
      // 시간선: 같은 시간 간격
      ctx.save(); ctx.beginPath(); ctx.rect(x0, SL - 2, x1 - x0, BT - SL + 4); ctx.clip(); ctx.strokeStyle = T.figInk;
      for (var i = 0; i * 0.1 <= prog + 1e-9; i++) { ctx.lineWidth = 1.1; path([[X(c.U * c.tEnd * i * 0.1), SL], [X(c.U * c.tEnd * i * 0.1 + c.Lf), BT]]); ctx.stroke(); }
      ctx.lineWidth = 3; path([[x0, SL], [X(c.X), SL], [X(c.X + c.Lf), BT]]); ctx.stroke(); ctx.restore();
      ctx.lineWidth = 1.8; ctx.strokeStyle = T.figBlue; if (X(c.X) < x1) { path([[X(c.X), SL], [x1, SL]]); ctx.stroke(); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; path([[x0, BT], [x1, BT]]); ctx.stroke(); path([[x0, SL], [x0, BT]]); ctx.stroke();
      [0, st.h / 2, st.h].forEach(function (d) { path([[x0 - 5, Yd(d)], [x0, Yd(d)]]); ctx.stroke(); text(d % 1 ? d.toFixed(1) : String(d), x0 - 8, Yd(d) + 4, T.figInk, 'right', false, 12); });
      text('수심(m)', 4, SL - 12, T.figMuted, 'left', false, 12);
      text('육지(강)', x0 + 34, 20, T.figInk, 'center', true); text('바다', x1 - 6, SL - 9, T.figBlue, 'right', true);
      var ax = Math.min(X(c.X), x1 - 70); ctx.strokeStyle = T.figRed; ctx.fillStyle = T.figRed; ctx.lineWidth = 2.6; path([[ax, SL - 24], [ax + 40, SL - 24]]); ctx.stroke(); path([[ax + 50, SL - 24], [ax + 38, SL - 30], [ax + 38, SL - 18]], true); ctx.fill(); text('U = ' + num(c.U) + ' m/년', Math.min(ax, x1 - 100), SL - 36, T.figRed, 'left', true);
      var bx = X(c.xb); ctx.setLineDash([7, 4]); ctx.strokeStyle = T.figAccent; ctx.lineWidth = 2.2; path([[bx, SL - 8], [bx, BT + 12]]); ctx.stroke(); ctx.setLineDash([]); text('시추공', bx, BT + 30, T.figAccent, 'center', true);
      text('단면의 폭 ' + len(c.win), x1, BT + 30, T.figMuted, 'right', false, 12.5); if (!nar) text('시간선은 ' + yrs(c.tEnd * 0.1) + ' 간격', x0, BT + 50, T.figMuted, 'left', false, 12.5);
      // 주상도
      var lx = nar ? 50 : w * 0.66 + 58, lw = nar ? w * 0.4 : Math.min(130, w - lx - 78), lt = nar ? BT + 74 : SL, lb = nar ? h - 44 : BT, lk = (lb - lt) / st.h;
      text('시추공의 주상도', lx - (nar ? 38 : 20), lt - (nar ? 16 : 26), T.figInk, 'left', true, 14);
      function lith(a, b, kind) { b = Math.min(b, c.z / st.h); if (b <= a) return; var P = [[lx, lb - a * st.h * lk]], n = 16, i, u; for (i = 0; i <= n; i++) { u = a + (b - a) * i / n; P.push([lx + lw * grain(Math.min(u, kind === 'mud' ? 0.0999 : kind === 'sand' ? 0.8999 : 1)), lb - u * st.h * lk]); } P.push([lx, lb - b * st.h * lk]); tex(P, kind); path(P, true); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.stroke(); }
      lith(0, 0.1, 'mud'); lith(0.1, 0.9, 'sand'); lith(0.9, 1, 'top');
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; path([[lx, lt - 4], [lx, lb], [lx + lw, lb]]); ctx.stroke();
      [['진흙', 0.2], ['모래', 0.84]].forEach(function (g) { path([[lx + lw * g[1], lb], [lx + lw * g[1], lb + 5]]); ctx.stroke(); text(g[0], lx + lw * g[1], lb + 19, T.figInk, 'center', false, 12.5); });
      text('굵다 →', lx + lw / 2, lb + 37, T.figMuted, 'center', false, 12.5);
      [['바닥층', 0.05], ['앞면층', 0.5], ['꼭대기층', 0.95]].forEach(function (g, i) { if (c.z / st.h > [0, 0.1, 0.9][i]) text(g[0], lx + lw + 6, lb - g[1] * st.h * lk + 4, T.figInk, 'left', false, 12.5); });
      if (c.z <= 0) { text('아직 삼각주가', lx + 10, (lt + lb) / 2, T.figMuted); text('닿지 않았다', lx + 10, (lt + lb) / 2 + 18, T.figMuted); }
      if (nar) { var tx = lx + lw + 62; text('시간선', tx, lt + 30, T.figMuted, 'left', false, 12.5); text(yrs(c.tEnd * 0.1) + ' 간격', tx, lt + 48, T.figMuted, 'left', false, 12.5); }
      r1.set(num(c.U) + ' m/년'); r2.set(yrs(c.t)); r3.set(rate(c.r) + ' (' + c.where + ')'); r4.set(num(c.z) + ' m / ' + st.h + ' m'); r5.set(yrs(c.dur));
    }
    var L = api.loop(function (dt) { if (dt > 0) { prog = Math.min(1, prog + dt / 14); a0.set(prog); if (prog >= 1) { L.pause(); lab(); } } });
    var btn = api.button('재생', function () { if (L.wanted) L.pause(); else { if (prog >= 1) prog = 0; L.play(); } lab(); }, { primary: true });
    api.button('처음부터', function () { prog = 0; a0.set(0); });
    function lab() { btn.textContent = L.wanted ? '멈춤' : '재생'; }
    var self = false;
    var a0 = api.slider({ id: id + 't', label: '시간', min: 0, max: 1, step: 0.001, value: prog, format: function (v) { var c = calc(); return yrs(v * c.tEnd); }, onInput: function (v) { prog = v; draw(); } });
    function sl(key, label, min, max, step, fmt) { return api.slider({ id: id + key, label: label, min: min, max: max, step: step, value: st[key], format: fmt, onInput: function (v) { st[key] = v; a0.set(prog); } }); }
    var aM = sl('M', '해마다의 공급 질량 M', 10, Math.log10(5e11), 0.001, function (v) { return sci(Math.pow(10, v)) + ' kg/년'; });
    var af = sl('f', '붙잡히는 몫 f', 0.2, 1, 0.01, function (v) { return v.toFixed(2); });
    var aW = sl('W', '앞면의 너비 W', 10, 200, 1, function (v) { return v + ' km'; });
    var ah = sl('h', '수심(앞면의 높이) h', 10, 200, 1, function (v) { return v + ' m'; });
    var aa = sl('a', '앞면의 기울기', 0.3, 30, 0.1, function (v) { return v.toFixed(1) + '°'; });
    var ab = sl('b', '시추공의 자리(단면 폭의 몫)', 0.3, 0.9, 0.01, function (v) { return v.toFixed(2); });
    api.button('예제 8 의 값', function () { [[aM, 11], [af, 0.6], [aW, 50], [ah, 40], [aa, 0.5]].forEach(function (p) { p[0].set(p[1]); }); });
    lab(); api.onResize(draw); draw();
  }
});
