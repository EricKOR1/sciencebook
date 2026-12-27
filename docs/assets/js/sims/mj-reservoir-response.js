/* 지구화학 7 ⑦ 저장소–흐름 상자: dM/dt = J들 − J₀(M/M₀)^s 를 4차 룽게–쿠타로 푼다. 시간은 τ = M₀/J₀ 로 나눈 값 x, 양은 u = M/M₀ */
Sims.register('mj-reservoir-response', {
  title: '저장소–흐름 상자 — 체류 시간과 응답 시간',
  caption: '덩어리를 넣거나 들어오는 흐름을 바꾼 뒤, 되먹임의 세기 s 를 옮겨 보자. s = 1 이면 벗어남이 체류 시간 τ 만에 1/e 로 줄고, s 가 작을수록 응답 시간 τ/s 가 길어진다. s = 0 이면 덩어리가 끝까지 남고, 들어오는 흐름을 바꾸면 끝없이 늘거나 바닥난다. 처음 저장량을 바꾸면 햇수는 달라지지만 τ 로 나눈 곡선은 그대로이다. ' +
    '가정: 상자는 하나이고 잘 섞여 있으며, 나가는 흐름은 J₀(M/M₀)ˢ 만으로 정해진다(J₀ = 10 단위/년). 곡선은 이 식을 그대로 수치 적분한 것이고, 안내선 τ/s 는 처음 상태 가까이의 작은 벗어남에 맞는 어림이라 큰 교란에서는 1/e 가 되는 때와 조금 어긋난다.',
  init: function (api) {
    var ID = 'mj-reservoir-response', XM = 8, N = 1600, J0 = 10;
    var st = { M0: 1000, step: 1, s: 0.5, pulse: 50, x: 2 };
    function out(u, s, inn) { return u > 1e-9 ? Math.pow(u, s) : (s === 0 ? Math.min(1, inn) : 0); }
    function solve() {
      var h = XM / N, u = 1 + st.pulse / 100, a = [u], i, f = function (v) { v = Math.max(0, v); return st.step - out(v, st.s, st.step); };
      for (i = 0; i < N; i++) { var k1 = f(u), k2 = f(u + h * k1 / 2), k3 = f(u + h * k2 / 2), k4 = f(u + h * k3); u = Math.max(0, u + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6); if (u < 1e-6) u = 0; a.push(u); }
      return a;
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.35 : 0.74; }, label: '위는 들어오고 나가는 화살표가 달린 상자, 아래는 시간에 따른 저장량과 흐름의 곡선. 체류 시간과 응답 시간의 세로 안내선이 있다.' });
    var ctx = cv.ctx;
    var rT = api.readout('체류 시간 τ = M₀/J₀ '), rR = api.readout('응답 시간 τ/s '), rM = api.readout('읽는 때의 M/M₀ '), rJ = api.readout('나가는 흐름 '), rE = api.readout('새 정상값 ');
    function sl(id, label, min, max, step, v, fmt, key) { return api.slider({ id: ID + '-' + id, label: label, min: min, max: max, step: step, value: v, format: fmt, onInput: function (q) { st[key] = q; draw(); } }); }
    sl('m0', '처음 저장량 M₀', 100, 5000, 100, st.M0, function (v) { return v + ' 단위'; }, 'M0');
    sl('step', '들어오는 흐름', 0.5, 2, 0.1, st.step, function (v) { return v.toFixed(1) + '배'; }, 'step');
    sl('s', '되먹임의 세기 s', 0, 2, 0.1, st.s, function (v) { return v.toFixed(1); }, 's');
    sl('pulse', '한 번에 넣는 덩어리', 0, 100, 5, st.pulse, function (v) { return 'M₀ 의 ' + v + ' %'; }, 'pulse');
    var sX = sl('x', '읽는 때', 0, XM, 0.1, st.x, function (v) { return v.toFixed(1) + ' τ'; }, 'x');
    var run = false, acc = 0, bP = api.button('시간 흐르게', function () { if (run) { stop(); return; } acc = st.x >= XM ? 0 : st.x; run = true; bP.textContent = '멈춤'; loop.play(); }, { primary: true });
    function stop() { run = false; loop.pause(); bP.textContent = '시간 흐르게'; }
    function yr(v) { return v >= 1000 ? Math.round(v / 10) * 10 + '년' : (v >= 100 ? Math.round(v) : +v.toFixed(1)) + '년'; }

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560, U = solve(), i, k = Math.round(st.x / XM * N), u = U[k], jo = out(u, st.s, st.step), tau = st.M0 / J0;
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.textBaseline = 'middle';
      function tx(q, x, y, col, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPaper; ctx.lineWidth = 4; ctx.strokeText(q, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(q, x, y); }
      function ln(a, col, lw, d) { if (a.length < 2) return; ctx.beginPath(); a.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function arrow(x1, x2, y, wd, col) { var hd = Math.max(9, wd * 0.9), a = [[x1, y - wd / 2], [x2 - hd, y - wd / 2], [x2 - hd, y - wd / 2 - 5], [x2, y], [x2 - hd, y + wd / 2 + 5], [x2 - hd, y + wd / 2], [x1, y + wd / 2]]; ctx.beginPath(); a.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      /* 세로축 끝 */
      var um = Math.max.apply(null, U), ym = [2.5, 4, 6, 10, 12].filter(function (v) { return v >= um * 1.04; })[0] || 12;
      var fm = Math.max(st.step, out(um, st.s, st.step)), fy = [2.5, 4, 6].filter(function (v) { return v >= fm * 1.04; })[0] || Math.ceil(fm * 1.05);
      /* ── 상자 ── */
      var bh = small ? 118 : h * 0.27, bx = w / 2 - (small ? 48 : 70), bw = small ? 96 : 140, by = 12, lev = Math.min(1, u / ym);
      ctx.fillStyle = t.figPanel; ctx.fillRect(bx, by, bw, bh); ctx.fillStyle = t.figSoftBlue; ctx.fillRect(bx, by + bh * (1 - lev), bw, bh * lev); ln([[bx, by + bh * (1 - lev)], [bx + bw, by + bh * (1 - lev)]], t.figBlue, 2.4);
      ln([[bx, by + bh * (1 - 1 / ym)], [bx + bw, by + bh * (1 - 1 / ym)]], t.figMuted, 1.2, [4, 4]); ctx.strokeStyle = t.figInk; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh);
      tx('M/M₀ = ' + u.toFixed(2), w / 2, by + 16, t.figInk, 'center', true, 13); tx('처음 M₀', bx + 4, by + bh * (1 - 1 / ym) - (lev > 1 / ym - 0.02 && lev < 1 / ym + 0.16 ? -11 : 10), t.figInk, 'left', false, 11);
      var ay = by + bh * 0.55; arrow(small ? 8 : bx - 150, bx - 5, ay, 9 * st.step, t.figGreen); if (jo > 0.005) arrow(bx + bw + 5, small ? w - 8 : bx + bw + 150, ay, 9 * jo, t.figRed);
      tx('들어옴 ' + st.step.toFixed(1), small ? 8 : bx - 150, by + bh * 0.2, t.figGreen, 'left', true, small ? 12 : 13); tx('나감 ' + jo.toFixed(2), small ? w - 8 : bx + bw + 150, by + bh * 0.2, t.figRed, 'right', true, small ? 12 : 13);
      if (!small) { tx('(J₀ = 1 로 셈)', bx - 150, by + bh * 0.9, t.figMuted, 'left', false, 11); }
      /* ── 두 도표 ── */
      var gt = by + bh + 46, gW = small ? w - 48 : w / 2 - 62, gH = small ? (h - gt - 122) / 2 : h - gt - 46;
      var A = { L: 38, T: gt }, B = { L: small ? 38 : w / 2 + 44, T: small ? gt + gH + 76 : gt };
      var X = function (b, x) { return b.L + gW * x / XM; };
      function frame(b, top, title) {
        var Y = function (v) { return b.T + gH * (1 - v / top); }, d = top <= 2.5 ? 0.5 : top <= 6 ? 1 : 2, v;
        ctx.fillStyle = t.figPanel; ctx.fillRect(b.L, b.T, gW, gH);
        for (v = 0; v <= top + 1e-9; v += d) { ln([[b.L, Y(v)], [b.L + gW, Y(v)]], t.figLine, 0.6); tx(String(+v.toFixed(1)), b.L - 5, Y(v), t.figInk, 'right', false, 11); }
        for (v = 0; v <= XM; v += 1) { ln([[X(b, v), b.T + gH], [X(b, v), b.T + gH + 4]], t.figInk, 1); tx(String(v), X(b, v), b.T + gH + 13, t.figInk, 'center', false, 11); }
        tx('시간 (τ 로 나눈 값)', b.L + gW / 2, b.T + gH + 30, t.figInk, 'center', false, 12); tx(title, b.L - 30, b.T - 14, t.figInk, 'left', true, 12);
        return Y;
      }
      function guides(b) {
        var r = st.s > 0 ? 1 / st.s : Infinity, same = Math.abs(r - 1) < 1e-9, yb = b.T + gH - 10;
        ln([[X(b, 1), b.T], [X(b, 1), b.T + gH]], t.figViolet, 1.6, [6, 4]);
        if (same) tx('τ = τ/s', X(b, 1) + 5, yb, t.figViolet, 'left', true, 12);
        else {
          tx('τ', X(b, 1) + (r < 1 ? 5 : -5), yb, t.figViolet, r < 1 ? 'left' : 'right', true, 13);
          if (r <= XM) { ln([[X(b, r), b.T], [X(b, r), b.T + gH]], t.figInk, 1.6, [2, 3]); var tight = r < 1 && X(b, r) - b.L < 26, lf = tight || (r > 1 && r <= 6.8); tx('τ/s', X(b, r) + (lf ? 5 : -5), tight ? yb - 18 : yb, t.figInk, lf ? 'left' : 'right', true, 13); }
          else tx(st.s > 0 ? 'τ/s 는 화면 밖 →' : 'τ/s 는 끝없이 길다 →', b.L + gW - 5, yb, t.figInk, 'right', true, 12);
        }
      }
      function dot(x, y, col) { ctx.beginPath(); ctx.arc(x, y, 5.5, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; ctx.stroke(); }
      var Y1 = frame(A, ym, '저장량 M/M₀'), eq = st.s > 0 ? Math.pow(st.step, 1 / st.s) : null, a = [], b = [], x;
      guides(A); ln([[A.L, Y1(1)], [A.L + gW, Y1(1)]], t.figMuted, 1.2, [4, 4]);
      if (eq !== null && eq <= ym && Math.abs(eq - 1) > 1e-9) { ln([[A.L, Y1(eq)], [A.L + gW, Y1(eq)]], t.figGreen, 1.6, [8, 4]); tx('새 정상값', A.L + gW - 4, Y1(eq) - (eq > 0.93 * ym ? -10 : st.s < 1 / XM && eq < 0.2 * ym ? 28 : 10), t.figGreen, 'right', false, 11); }
      for (i = 0; i <= N; i += 4) { x = i / N * XM; a.push([X(A, x), Y1(U[i])]); }
      ln(a, t.figBlue, 2.8); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(A.L, A.T, gW, gH); dot(X(A, st.x), Y1(u), t.figBlue);
      var Y2 = frame(B, fy, '흐름 (J₀ 로 나눈 값)'); guides(B);
      for (i = 0; i <= N; i += 4) { x = i / N * XM; b.push([X(B, x), Y2(out(U[i], st.s, st.step))]); }
      ln([[B.L, Y2(st.step)], [B.L + gW, Y2(st.step)]], t.figGreen, 2.2, [8, 4]); ln(b, t.figRed, 2.8); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(B.L, B.T, gW, gH); dot(X(B, st.x), Y2(jo), t.figRed);
      var lx = B.L + gW - 6; ln([[lx - 112, B.T + 14], [lx - 84, B.T + 14]], t.figRed, 2.8); tx('나가는 흐름', lx - 78, B.T + 14, t.figInk, 'left', false, 12); ln([[lx - 112, B.T + 31], [lx - 84, B.T + 31]], t.figGreen, 2.2, [8, 4]); tx('들어오는 흐름', lx - 78, B.T + 31, t.figInk, 'left', false, 12);
      rT.set(yr(tau)); rR.set(st.s > 0 ? (1 / st.s).toFixed(2) + ' τ = ' + yr(tau / st.s) : '없음(되돌아오지 않는다)');
      rM.set(u.toFixed(2) + ' (' + yr(st.x * tau) + ' 뒤)'); rJ.set('J₀ 의 ' + jo.toFixed(2) + '배');
      rE.set(eq === null ? (st.step === 1 ? '없음(들어간 만큼 그대로 남는다)' : st.step > 1 ? '없음(끝없이 는다)' : u === 0 ? '바닥났다' : '없음(바닥날 때까지 준다)') : Math.abs(eq - 1) < 1e-9 ? '처음과 같다(1.00)' : 'M₀ 의 ' + (eq >= 100 ? Math.round(eq) : eq < 0.05 ? eq.toFixed(3) : eq.toFixed(2)) + '배');
    }
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; acc = Math.min(XM, acc + dt); sX.set(acc); if (acc >= XM) stop(); });
    loop.pause(); api.onResize(draw); api.onTheme(draw); draw();
  }
});
