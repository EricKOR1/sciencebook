/* 세포생물학 10 세포 사멸과 암: MOMP 의 쌍안정 스위치 — Bcl-2 양에 따른 켜짐 문턱의 이동과, 세포마다 다른 Bcl-2 양이 만드는 분할 사멸 */
Sims.register('mj-momp-bcl2-switch', {
  title: 'MOMP 스위치 — Bcl-2 가 많으면 문턱이 어디로 갈까?',
  caption: '활성 Bax/Bak 의 양 x 가 dx/dt = s + k_f·xⁿ/(Kⁿ + xⁿ) − δx 를 따른다고 둔 모형이다(k_f = 1, K = 1). s 는 BH3-단독 단백질의 입력, 둘째 항은 Bax 가 Bax 를 끌어들이는 협동적 올리고머화, δ = δ₀(1 + B) 는 Bcl-2 상대량 B 가 클수록 커지는 비활성화(붙잡기)이다(δ₀ = 0.3). ' +
    '왼쪽은 x 의 정상 상태(실선 안정, 점선 불안정)와 평균 세포 하나가 지나온 자취이고, x 가 1 을 넘으면 외막이 열린(MOMP) 것으로 본다. ‘천천히 올렸다 내리기’로 s 를 0 → 0.1 → 0 으로 움직이면 문턱에서 전부 아니면 전무로 뛰고, 꺼짐 문턱이 0 아래이면 s 를 0 으로 내려도 돌아오지 않는다. ' +
    '오른쪽은 Bcl-2 양을 로그 정규 분포(변동 계수 0.3)로 흩뜨린 세포 200 개이다. 한 세포는 살거나 죽거나 둘 중 하나지만(죽은 세포는 되살아나지 않는다고 둠) 집단의 사멸 비율은 s 에 따라 완만하게 오른다(분할 사멸). B 를 바꾸거나 협동성 n 을 1 로 내려 보자 — n = 1 이면 쌍안정이 사라진다. 이때 x = 0 근처에서도 끌어들임(기울기 k_f/K = 1)이 비활성화(δ ≤ 0.6)보다 세서 꺼진 상태가 유지되지 못하므로, 이 범위의 B 에서는 신호(s = 0)가 없어도 모든 세포가 켜지는 상태 하나만 남는다 — 협동성이 ‘꺼진 상태를 지키는 문턱’을 만든다.',
  init: function (api) {
    var KF = 1, KK = 1, D0 = 0.3, NC = 200, XC = 1;
    var st = { s: 0, B: 1 / 3, n: 2, sweep: 0, sweepT: 0 };
    var cells = [], z = [], trail = [];
    (function () { for (var i = 0; i < NC; i++) { var a = Math.random() || 1e-9, b = Math.random(); z.push(Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b)); } })();
    var SIG = Math.sqrt(Math.log(1 + 0.09));
    function delta(B) { return D0 * (1 + B); }
    function g(x, n) { var xn = Math.pow(Math.max(x, 0), n); return KF * xn / (Math.pow(KK, n) + xn); }
    function sOf(x, d, n) { return d * x - g(x, n); }
    function sOn(d, n) { var m = -1e9; for (var i = 0; i <= 400; i++) { var x = i / 400 * XC; m = Math.max(m, sOf(x, d, n)); } return m; }
    function folds(d, n) {
      var prev = null, res = [];
      for (var i = 1; i <= 4000; i++) {
        var x = i / 1000, ds = sOf(x + 1e-4, d, n) - sOf(x - 1e-4, d, n);
        if (prev !== null && (ds > 0) !== (prev > 0)) res.push({ x: x, s: sOf(x, d, n), kind: prev > 0 ? 'max' : 'min' });
        prev = ds;
      }
      return res;
    }
    function lowEq(d, n) { var x = 0; for (var k = 0; k < 4000; k++) x += 0.05 * (0 + g(x, n) - d * x); return Math.max(x, 1e-3); }
    function resetCells() {
      var mB = st.B;
      cells = z.map(function (zz) {
        var Bi = mB > 0 ? mB * Math.exp(SIG * zz - SIG * SIG / 2) : 0, d = delta(Bi);
        return { d: d, x: lowEq(d, st.n), dead: false, son: sOn(d, st.n) };
      });
      rep.d = delta(st.B); rep.x = lowEq(rep.d, st.n); rep.dead = false; trail = [[st.s, rep.x]];
    }
    var rep = { d: delta(st.B), x: 0 };
    function integrate(simT) {
      var dt = 0.02, nstep = Math.ceil(simT / dt);
      for (var k = 0; k < nstep; k++) {
        if (st.sweep) {
          st.sweepT += dt;
          var ph = st.sweepT / 200;           // 0→0.1 에 200, 0.1→0 에 200 시간 단위
          st.s = ph < 1 ? 0.1 * ph : Math.max(0, 0.1 * (2 - ph));
          if (ph >= 2) { st.sweep = 0; st.s = 0; }
        }
        for (var i = 0; i < NC; i++) {
          var c = cells[i];
          c.x += dt * (st.s + g(c.x, st.n) - c.d * c.x);
          if (c.x > XC) c.dead = true;
        }
        rep.x += dt * (st.s + g(rep.x, st.n) - rep.d * rep.x);
        if (k % 10 === 0) { trail.push([st.s, rep.x]); if (trail.length > 3000) trail.shift(); }
      }
      if (sS && Math.abs(sS.value - st.s) > 1e-9) { sS.input.value = st.s; sS.input.dispatchEvent(new Event('input')); }
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.56; }, label: 'Bax/Bak 활성의 정상 상태 곡선과 세포 200 개의 생사' });
    var ctx = cv.ctx, T0;
    var rD = api.readout('δ = δ₀(1 + B)  '), rOn = api.readout('켜짐 문턱  '), rOff = api.readout('꺼짐 문턱  '), rDead = api.readout('죽은 세포  ');
    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T0.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y); }
    function draw() {
      var T = T0 = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var A = narrow ? { x: 44, y: 22, w: w - 56, h: h * 0.48 } : { x: 50, y: 22, w: w * 0.5 - 64, h: h - 64 };
      var Bx = narrow ? { x: 12, y: A.y + A.h + 46, w: w - 24, h: h - (A.y + A.h + 46) - 8 } : { x: w * 0.53, y: 22, w: w * 0.47 - 12, h: h - 30 };
      var smin = -0.15, smax = 0.15, xmax = 4;
      var X = function (s) { return A.x + (s - smin) / (smax - smin) * A.w; }, Y = function (x) { return A.y + A.h - x / xmax * A.h; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(A.x, A.y + A.h); ctx.lineTo(A.x + A.w, A.y + A.h); ctx.stroke();
      [-0.15, -0.1, -0.05, 0, 0.05, 0.1, 0.15].forEach(function (v) { txt(v.toFixed(2).replace('-', '−'), X(v), A.y + A.h + 15, T.figMuted, 'center', false, 11); });
      [0, 1, 2, 3, 4].forEach(function (v) { txt(String(v), A.x - 6, Y(v) + 4, T.figMuted, 'right', false, 11); });
      txt('BH3 입력 s', A.x + A.w, A.y + A.h + 30, T.figInk, 'right', false, 12);
      txt('활성 Bax/Bak  x', A.x + 4, A.y - 8, T.figInk, 'left', false, 12);
      // MOMP 선
      ctx.setLineDash([3, 4]); ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(A.x, Y(XC)); ctx.lineTo(A.x + A.w, Y(XC)); ctx.stroke(); ctx.setLineDash([]);
      txt('MOMP (x > 1)', A.x + A.w - 2, Y(XC) - 4, T.figMuted, 'right', false, 11);
      ctx.beginPath(); ctx.moveTo(X(0), A.y); ctx.lineTo(X(0), A.y + A.h); ctx.strokeStyle = T.figLine; ctx.stroke();
      // 정상 상태 곡선
      var d = delta(st.B), n = st.n;
      var prevStable = null, px = null, py = null;
      for (var i = 0; i <= 800; i++) {
        var x = i / 800 * xmax, s = sOf(x, d, n), ds = sOf(x + 1e-4, d, n) - sOf(x - 1e-4, d, n), stable = ds > 0;
        var qx = X(s), qy = Y(x), inside = s >= smin && s <= smax;
        if (px !== null && inside) {
          ctx.strokeStyle = stable ? T.figBlue : T.figMuted; ctx.lineWidth = stable ? 2.6 : 1.6; ctx.setLineDash(stable ? [] : [5, 4]);
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(qx, qy); ctx.stroke();
        }
        px = inside ? qx : null; py = qy;
      }
      ctx.setLineDash([]); ctx.lineWidth = 1;
      // x = 0 축 위의 꺼진 상태(s ≥ 0 에서 x 는 0 근처) — 곡선이 이미 포함
      var F = folds(d, n), on = null, off = null;
      F.forEach(function (q) { if (q.kind === 'max' && on === null) on = q; if (q.kind === 'min' && off === null) off = q; });
      [on, off].forEach(function (q, k) {
        if (!q || (k && !on) || q.s < smin || q.s > smax) return;
        ctx.fillStyle = k ? T.figGreen : T.figRed; ctx.beginPath(); ctx.arc(X(q.s), Y(q.x), 4.5, 0, 7); ctx.fill();
        txt(k ? '꺼짐 문턱' : '켜짐 문턱', X(q.s) + (k ? -6 : 6), Y(q.x) + (k ? -8 : -8), k ? T.figGreen : T.figRed, k ? 'right' : 'left', true, 11);
      });
      // 자취와 현재 점
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.6; ctx.beginPath();
      trail.forEach(function (p, j) { var a = X(p[0]), b = Y(Math.min(p[1], xmax)); if (j) ctx.lineTo(a, b); else ctx.moveTo(a, b); }); ctx.stroke(); ctx.lineWidth = 1;
      ctx.fillStyle = T.figAmber; ctx.strokeStyle = T.figPaper; ctx.beginPath(); ctx.arc(X(st.s), Y(Math.min(rep.x, xmax)), 6, 0, 7); ctx.fill(); ctx.stroke();
      txt('평균 세포의 자취', A.x + 6, A.y + 14, T.figAmber, 'left', true, 11);
      // 오른쪽: 세포 200 개
      var cols = narrow ? 20 : 20, rows = NC / cols, cs = Math.min(Bx.w / cols, (Bx.h * 0.55) / rows);
      var gx = Bx.x + (Bx.w - cs * cols) / 2, gy = Bx.y + 18;
      txt('세포 200 개 (Bcl-2 양이 서로 다름)', Bx.x + Bx.w / 2, Bx.y + 6, T.figInk, 'center', true, 12);
      var dead = 0;
      cells.forEach(function (c, i) {
        var r = i % cols, q = Math.floor(i / cols);
        ctx.beginPath(); ctx.arc(gx + (r + 0.5) * cs, gy + (q + 0.5) * cs, cs * 0.38, 0, 7);
        if (c.dead) { dead++; ctx.fillStyle = T.figRed; ctx.fill(); }
        else { ctx.fillStyle = T.figSoftGreen; ctx.fill(); ctx.strokeStyle = T.figGreen; ctx.stroke(); }
      });
      // 사멸 비율 곡선(천천히 올릴 때의 기대값)
      var Py = gy + rows * cs + 22, Ph = Bx.y + Bx.h - Py - 22, Px = Bx.x + 34, Pw = Bx.w - 44;
      if (Ph > 30) {
        var SX = function (s) { return Px + s / 0.15 * Pw; }, SY = function (f) { return Py + Ph - f * Ph; };
        ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(Px, Py); ctx.lineTo(Px, Py + Ph); ctx.lineTo(Px + Pw, Py + Ph); ctx.stroke();
        txt('1', Px - 5, SY(1) + 4, T.figMuted, 'right', false, 11); txt('0', Px - 5, SY(0) + 4, T.figMuted, 'right', false, 11);
        [0, 0.05, 0.1, 0.15].forEach(function (v) { txt(v.toFixed(2), SX(v), Py + Ph + 14, T.figMuted, 'center', false, 11); });
        txt('사멸 비율(s 를 천천히 올릴 때)', Px + 4, Py - 6, T.figInk, 'left', false, 11);
        var sons = cells.map(function (c) { return c.son; }).sort(function (a, b) { return a - b; });
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath();
        for (var k = 0; k <= 150; k++) {
          var sv = k / 1000, cnt = 0; while (cnt < NC && sons[cnt] <= sv) cnt++;
          if (k) ctx.lineTo(SX(sv), SY(cnt / NC)); else ctx.moveTo(SX(sv), SY(cnt / NC));
        }
        ctx.stroke(); ctx.lineWidth = 1;
        ctx.fillStyle = T.figAmber; ctx.beginPath(); ctx.arc(SX(Math.min(st.s, 0.15)), SY(dead / NC), 5, 0, 7); ctx.fill();
      }
      rD.set(d.toFixed(3));
      rOn.set(!on ? (sOn(d, n) <= 0 ? '없음 — 신호 없이도 켜짐' : '없음(점진적)') : 's ≈ ' + on.s.toFixed(3));
      rOff.set(!off || !on ? '–' : (off.s < 0 ? 's ≈ ' + off.s.toFixed(3).replace('-', '−') + ' (0 아래 → 되돌아가지 않음)' : 's ≈ ' + off.s.toFixed(3)));
      rDead.set(dead + ' / ' + NC);
    }
    var sS = api.slider({ id: 'mj-momp-bcl2-switch-s', label: 'BH3 입력 s', min: 0, max: 0.15, step: 0.001, value: 0, format: function (v) { return v.toFixed(3); }, onInput: function (v) { if (!st.sweep) st.s = v; kick(); } });
    api.slider({ id: 'mj-momp-bcl2-switch-b', label: 'Bcl-2 상대량 B (평균)', min: 0, max: 1, step: 'any', value: 1 / 3, format: function (v) { return v.toFixed(2) + ' → δ = ' + delta(v).toFixed(3); }, onInput: function (v) { st.B = v; resetCells(); kick(); } });
    api.slider({ id: 'mj-momp-bcl2-switch-n', label: '협동성 n', min: 1, max: 4, step: 0.1, value: 2, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.n = v; resetCells(); kick(); } });
    var g1 = api.group();
    api.button('천천히 올렸다 내리기 (0 → 0.1 → 0)', function () { resetCells(); st.sweep = 1; st.sweepT = 0; st.s = 0; trail = [[0, rep.x]]; if (api.reduced) { integrate(400.5); draw(); } else kick(); }, { primary: true, parent: g1 });
    api.button('세포 되살리기(처음 상태)', function () { st.sweep = 0; resetCells(); draw(); }, { parent: g1 });
    var loop = api.loop(function (dt) { integrate(dt * 20); draw(); if (!st.sweep && settled()) loop.pause(); });
    function settled() { var v = st.s + g(rep.x, st.n) - rep.d * rep.x; return Math.abs(v) < 1e-5 && cells.every(function (c) { return Math.abs(st.s + g(c.x, st.n) - c.d * c.x) < 1e-4; }); }
    function kick() { if (api.reduced) { integrate(200); draw(); } else { draw(); loop.play(); } }
    api.onResize(draw); api.onTheme(draw);
    resetCells(); draw();
  },
});
