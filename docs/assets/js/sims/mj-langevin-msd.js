/* tstat-8 ⑥ 랑주뱅 방정식: 관성이 있는 브라운 입자 2000개를 오일러–마루야마로 함께 적분하여
   평균 제곱 변위의 탄도(∝ t²) → 확산(∝ t) 넘어감, 속도 자체 상관 함수 e^(−t/τ_p), 아인슈타인 관계 D = k_BT/γ 를 본다. */
Sims.register('mj-langevin-msd', {
  title: '랑주뱅 입자 — 탄도 운동에서 확산으로',
  caption: '평면 위 입자 2000개가 마찰 −γv 와 무작위 힘(세기 2γk_BT)을 받으며 움직인다. 모두 원점에서 평형 속도 분포로 출발하고, 오일러–마루야마 갱신 v ← v − (γ/m)v dt + √(2γk_BT dt)/m · (정규 난수), x ← x + v dt 로 적분한다(탐구 활동 A 와 같다). '
    + '왼쪽은 그중 16개의 자취(화면이 저절로 넓어진다), 오른쪽 위는 모든 입자로 평균한 한 방향 평균 제곱 변위 ⟨x²⟩(x·y 두 성분의 평균, 점)와 이론 곡선 (2k_BT/γ)[t − τ_p(1 − e^(−t/τ_p))](실선), 두 점근선(파선), 아래는 속도 자체 상관 함수 C(t) = ⟨v(0)v(t)⟩(시간 원점을 6τ_p 마다 새로 잡아 평균, 점)와 (k_BT/m)e^(−t/τ_p)이다. '
    + '온도를 올리면 두 점근선이 모두 위로, γ 를 키우면 넘어가는 시각 τ_p = m/γ 가 왼쪽으로 옮겨 간다. 시간 간격 dt 를 τ_p 에 견줄 만큼 키우면 잰 ⟨v²⟩ 이 k_BT/m 보다 커진다. 이것은 물리가 아니라 수치 방법(유한한 dt 의 오일러–마루야마 갱신)의 오차이며, 이 갱신에서도 긴 시간의 기울기로 잰 D 는 k_BT/γ 에 머문다. 단위는 m₀ = γ₀ = k_BT₀ = 1 로 잡은 환산 단위이고(τ₀ = m₀/γ₀, ℓ₀ = √(k_BT₀/m₀)·τ₀), 유체의 기억 효과는 무시했다. 입자 수가 유한하므로 잰 값은 몇 % 출렁인다.',
  init: function (api) {
    var NP = 2000, NS = 16;
    var X = new Float64Array(NP), Y = new Float64Array(NP), VX = new Float64Array(NP), VY = new Float64Array(NP);
    var V0X = new Float64Array(NP), V0Y = new Float64Array(NP);
    var st = { m: 1, g: 1, kT: 1, h: 0.01 };
    var run = null;

    var spare = null;
    function gauss() {
      if (spare !== null) { var s = spare; spare = null; return s; }
      var u = 0, v = 0; while (u === 0) u = Math.random(); v = Math.random();
      var r = Math.sqrt(-2 * Math.log(u)), a = 2 * Math.PI * v;
      spare = r * Math.sin(a); return r * Math.cos(a);
    }
    function tp() { return st.m / st.g; }
    function Dth() { return st.kT / st.g; }
    function msdTh(t) { var T = tp(); return 2 * Dth() * (t - T * (1 - Math.exp(-t / T))); }

    function restart() {
      var sv = Math.sqrt(st.kT / st.m);
      for (var i = 0; i < NP; i++) { X[i] = 0; Y[i] = 0; VX[i] = sv * gauss(); VY[i] = sv * gauss(); V0X[i] = VX[i]; V0Y[i] = VY[i]; }
      var T = tp();
      var dt0 = st.h * T, Ls = Math.ceil(6 * T / dt0 - 1e-9), ss = Math.max(1, Math.round(0.05 * T / dt0)), nb = Math.floor(Ls / ss);
      run = { t: 0, n: 0, dt: dt0, tend: 200 * T, msd: [], L: Ls, s: ss, Csum: new Float64Array(nb), Ccnt: new Float64Array(nb), nextLog: dt0,
        v2sum: 0, v2n: 0, trails: [], lastT: [], done: false };
      for (var k = 0; k < NS; k++) { run.trails.push([[0, 0]]); run.lastT.push(0); }
      sampleC(0);
    }
    function sampleC(n) {   // 시간 원점을 6τ_p 마다 새로 잡아 여러 원점으로 평균한다
      var j = n % run.L;
      if (j === 0) { for (var i = 0; i < NP; i++) { V0X[i] = VX[i]; V0Y[i] = VY[i]; } }
      if (j % run.s === 0 && j / run.s < run.Csum.length) { run.Csum[j / run.s] += vdot(); run.Ccnt[j / run.s]++; }
    }
    function Cpts() { var o = []; for (var b = 0; b < run.Csum.length; b++) if (run.Ccnt[b]) o.push({ t: b * run.s * run.dt, c: run.Csum[b] / run.Ccnt[b] }); return o; }
    function vdot() { var s = 0; for (var i = 0; i < NP; i++) s += VX[i] * V0X[i] + VY[i] * V0Y[i]; return s / (2 * NP); }
    function step() {
      var dt = run.dt, a = st.g / st.m * dt, b = Math.sqrt(2 * st.g * st.kT * dt) / st.m, v2 = 0;
      for (var i = 0; i < NP; i++) {
        VX[i] += -a * VX[i] + b * gauss(); VY[i] += -a * VY[i] + b * gauss();
        X[i] += VX[i] * dt; Y[i] += VY[i] * dt;
        v2 += VX[i] * VX[i] + VY[i] * VY[i];
      }
      run.n++; run.t = run.n * dt;
      run.v2sum += v2 / (2 * NP); run.v2n++;
      var t = run.t;
      if (t >= run.nextLog * 0.9999) {
        var s = 0; for (i = 0; i < NP; i++) s += X[i] * X[i] + Y[i] * Y[i];
        run.msd.push({ t: t, m: s / (2 * NP) });
        while (run.nextLog <= t) run.nextLog *= Math.pow(10, 1 / 12);
      }
      sampleC(run.n);
      for (var k = 0; k < NS; k++) {
        if (run.n < 40 || t - run.lastT[k] >= t / 150) { run.trails[k].push([X[k], Y[k]]); run.lastT[k] = t; }
      }
      if (t >= run.tend) run.done = true;
    }
    function advanceTo(tt) { var guard = 0; while (!run.done && run.t + run.dt <= tt + 1e-12 && guard < 200000) { step(); guard++; } if (!run.done && guard === 0) step(); }

    // ── 측정값
    function measured() {
      var out = {}, T = tp();
      // ∫C dt (사다리꼴, 0 ~ 6τ_p 또는 지금까지)
      var I = 0, C = Cpts(); for (var k = 1; k < C.length; k++) I += 0.5 * (C[k].c + C[k - 1].c) * (C[k].t - C[k - 1].t);
      out.I = C.length > 1 ? I : null; out.Icomplete = run.n >= run.L;
      // 긴 시간 기울기: t ≥ 50τ_p 의 첫 점과 마지막 점
      var a = null, b = run.msd[run.msd.length - 1];
      for (k = 0; k < run.msd.length; k++) if (run.msd[k].t >= 50 * T) { a = run.msd[k]; break; }
      out.D = (a && b && b.t > a.t * 1.5) ? (b.m - a.m) / (2 * (b.t - a.t)) : null;
      out.v2 = run.v2n ? run.v2sum / run.v2n : null;
      return out;
    }

    // ── 조작부
    var rTp = api.readout('τ_p = m/γ = '), rD = api.readout('D: k_BT/γ = '), rDm = api.readout('기울기로 잰 D = '),
      rI = api.readout('∫C dt = '), rV = api.readout('⟨v²⟩ ÷ (k_BT/m) = ');
    function f2(v) { return v.toFixed(2); }
    api.slider({ id: 'mj-langevin-msd-g', label: '마찰 계수 γ', min: 0.5, max: 2, step: 0.05, value: st.g, format: function (v) { return f2(v) + ' γ₀'; }, onInput: function (v) { st.g = v; restart(); go(); } });
    api.slider({ id: 'mj-langevin-msd-m', label: '입자 질량 m', min: 0.5, max: 2, step: 0.05, value: st.m, format: function (v) { return f2(v) + ' m₀'; }, onInput: function (v) { st.m = v; restart(); go(); } });
    api.slider({ id: 'mj-langevin-msd-T', label: '온도 k_BT', min: 0.5, max: 2, step: 0.05, value: st.kT, format: function (v) { return f2(v) + ' k_BT₀'; }, onInput: function (v) { st.kT = v; restart(); go(); } });
    api.slider({ id: 'mj-langevin-msd-h', label: '시간 간격 dt', min: 0.01, max: 0.5, step: 0.01, value: st.h, format: function (v) { return f2(v) + ' τ_p'; }, onInput: function (v) { st.h = v; restart(); go(); } });
    var grp = api.group();
    api.button('다시 시작', function () { restart(); go(); }, { primary: true, parent: grp });
    var bRun = api.button('멈춤', function (b) { if (loop.playing) { loop.pause(); b.textContent = '재생'; } else { loop.play(); b.textContent = '멈춤'; } }, { parent: grp });
    function go() {
      if (api.reduced) { while (!run.done) step(); show(); return; }
      loop.play(); bRun.textContent = '멈춤'; show();
    }

    // ── 그리기
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.62; }, label: '입자 자취, 평균 제곱 변위의 로그–로그 그래프, 속도 자체 상관 함수' });
    var ctx = cv.ctx;
    function txt(T, s, x, y, col, al, size) { ctx.fillStyle = col || T.figInk; ctx.textAlign = al || 'left'; ctx.font = (size || 12) + 'px ' + T.fontBody; ctx.fillText(s, x, y); }
    function sup(n) { var d = '⁰¹²³⁴⁵⁶⁷⁸⁹', o = n < 0 ? '⁻' : ''; String(Math.abs(n)).split('').forEach(function (c) { o += d[+c]; }); return o; }
    function show() {
      var M = measured(), T = tp();
      rTp.set(f2(T) + ' τ₀');
      rD.set(f2(Dth()));
      rDm.set(M.D === null ? '(t > 75τ_p 부터)' : f2(M.D));
      rI.set(M.I === null ? '–' : f2(M.I) + (M.Icomplete ? '' : ' (쌓는 중)'));
      rV.set(M.v2 === null ? '–' : (M.v2 / (st.kT / st.m)).toFixed(3));
      draw();
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, wide = w >= 560;
      ctx.clearRect(0, 0, w, h);
      var A, B, C;
      if (wide) { var s = Math.min(w * 0.38, h - 34); A = { x: 8, y: 22, w: s, h: s }; B = { x: s + 70, y: 22, w: w - s - 84, h: h * 0.56 - 44 }; C = { x: s + 70, y: h * 0.56 + 40, w: w - s - 84, h: h * 0.44 - 74 }; }
      else { var s2 = w - 16; A = { x: 8, y: 22, w: s2, h: Math.min(s2, h * 0.38) }; B = { x: 54, y: A.y + A.h + 34, w: w - 66, h: h * 0.32 - 40 }; C = { x: 54, y: B.y + B.h + 54, w: w - 66, h: h - (B.y + B.h + 54) - 40 }; }
      drawTracks(T, A); drawMSD(T, B); drawC(T, C);
    }
    function nice(v) { var e = Math.floor(Math.log10(v)), f = v / Math.pow(10, e); var n = f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10; return n * Math.pow(10, e); }
    function fmtNum(v) { if (v >= 1000 || v < 0.01) { var e = Math.floor(Math.log10(v)); var m = v / Math.pow(10, e); return (Math.abs(m - 1) < 1e-9 ? '' : m.toFixed(0) + '×') + '10' + sup(e); } return String(+v.toPrecision(2)); }
    function drawTracks(T, A) {
      ctx.fillStyle = T.figPanel; ctx.fillRect(A.x, A.y, A.w, A.h); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(A.x, A.y, A.w, A.h);
      var E = 1e-9, k, p;
      for (k = 0; k < NS; k++) { var tr = run.trails[k]; for (p = 0; p < tr.length; p++) { E = Math.max(E, Math.abs(tr[p][0]), Math.abs(tr[p][1])); } }
      E *= 1.08; var cx = A.x + A.w / 2, cy = A.y + A.h / 2, sc = (A.w / 2 - 6) / E;
      var cols = [T.figBlue, T.figRed, T.figGreen, T.figAmber, T.figViolet, T.figTeal];
      ctx.lineWidth = 1.2; ctx.lineJoin = 'round';
      for (k = 0; k < NS; k++) {
        var tr2 = run.trails[k]; ctx.strokeStyle = cols[k % cols.length]; ctx.beginPath();
        for (p = 0; p < tr2.length; p++) { var px = cx + tr2[p][0] * sc, py = cy - tr2[p][1] * sc; if (p) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
        ctx.lineTo(cx + X[k] * sc, cy - Y[k] * sc); ctx.stroke();
        ctx.fillStyle = cols[k % cols.length]; ctx.beginPath(); ctx.arc(cx + X[k] * sc, cy - Y[k] * sc, 3, 0, 7); ctx.fill();
      }
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(cx, cy, 2.5, 0, 7); ctx.fill();
      // 축척 막대(길이 단위 ℓ₀ = √(k_BT₀/m₀)·τ₀)
      var L = nice(E * 0.5), Lp = L * sc;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(A.x + 10, A.y + A.h - 12); ctx.lineTo(A.x + 10 + Lp, A.y + A.h - 12); ctx.stroke();
      txt(T, fmtNum(L) + ' ℓ₀', A.x + 14 + Lp, A.y + A.h - 8, T.figInk, 'left', 12);
      txt(T, '입자 16개의 자취   t = ' + (run.t / tp()).toPrecision(3) + ' τ_p', A.x, A.y - 7, T.figInk, 'left', 12);
    }
    function drawMSD(T, B) {
      var x0 = -3, x1 = 3, y0 = -6, y1 = 4;
      function PX(t) { return B.x + (Math.log10(t) - x0) / (x1 - x0) * B.w; }
      function PY(v) { return B.y + B.h - (Math.log10(v) - y0) / (y1 - y0) * B.h; }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.setLineDash([2, 4]);
      for (var e = x0; e <= x1; e++) { ctx.beginPath(); ctx.moveTo(PX(Math.pow(10, e)), B.y); ctx.lineTo(PX(Math.pow(10, e)), B.y + B.h); ctx.stroke(); }
      for (e = y0; e <= y1; e += 2) { ctx.beginPath(); ctx.moveTo(B.x, PY(Math.pow(10, e))); ctx.lineTo(B.x + B.w, PY(Math.pow(10, e))); ctx.stroke(); }
      ctx.setLineDash([]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x, B.y + B.h); ctx.lineTo(B.x + B.w, B.y + B.h); ctx.stroke();
      for (e = x0; e <= x1; e++) txt(T, '10' + sup(e), PX(Math.pow(10, e)), B.y + B.h + 15, T.figInk, 'center', 11);
      for (e = y0; e <= y1; e += 2) txt(T, '10' + sup(e), B.x - 4, PY(Math.pow(10, e)) + 4, T.figInk, 'right', 11);
      txt(T, '시간 t (τ₀)', B.x + B.w / 2, B.y + B.h + 30, T.figInk, 'center', 12);
      txt(T, '한 방향 ⟨x²⟩ (ℓ₀²)', B.x, B.y - 7, T.figInk, 'left', 12);
      ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y, B.w, B.h); ctx.clip();
      var Tp = tp(), D = Dth(), kTm = st.kT / st.m;
      function curve(f, col, dash, lw) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.beginPath(); for (var i = 0; i <= 240; i++) { var t = Math.pow(10, x0 + (x1 - x0) * i / 240), v = f(t); if (i) ctx.lineTo(PX(t), PY(v)); else ctx.moveTo(PX(t), PY(v)); } ctx.stroke(); ctx.setLineDash([]); }
      curve(function (t) { return kTm * t * t; }, T.figRed, [6, 4], 1.4);
      curve(function (t) { return 2 * D * t; }, T.figGreen, [6, 4], 1.4);
      curve(function (t) { var u = t / Tp; return u < 1e-3 ? kTm * t * t * (1 - u / 3) : msdTh(t); }, T.figBlue, null, 2);
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(PX(Tp), B.y); ctx.lineTo(PX(Tp), B.y + B.h); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figInk;
      for (var k = 0; k < run.msd.length; k++) { ctx.beginPath(); ctx.arc(PX(run.msd[k].t), PY(run.msd[k].m), 2.6, 0, 7); ctx.fill(); }
      ctx.restore();
      txt(T, 'τ_p', PX(Tp) + 3, B.y + 12, T.figMuted, 'left', 12);
      txt(T, '∝ t² (탄도)', B.x + B.w - 4, B.y + B.h - 24, T.figRed, 'right', 12);
      txt(T, '∝ t (확산)', B.x + B.w - 4, B.y + B.h - 8, T.figGreen, 'right', 12);
    }
    function drawC(T, C) {
      var Tp = tp(), kTm = st.kT / st.m, ymax = 1.3 * kTm, xmax = 5;
      function PX(u) { return C.x + u / xmax * C.w; }
      function PY(v) { return C.y + C.h - (v + 0.15 * kTm) / (ymax + 0.15 * kTm) * C.h; }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(C.x, C.y); ctx.lineTo(C.x, C.y + C.h); ctx.moveTo(C.x, PY(0)); ctx.lineTo(C.x + C.w, PY(0)); ctx.stroke();
      for (var u = 0; u <= xmax; u++) txt(T, String(u), PX(u), C.y + C.h + 14, T.figInk, 'center', 11);
      txt(T, '0', C.x - 4, PY(0) + 4, T.figInk, 'right', 11); txt(T, (kTm).toFixed(2), C.x - 4, PY(kTm) + 4, T.figInk, 'right', 11);
      ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(C.x, PY(kTm)); ctx.lineTo(C.x + C.w, PY(kTm)); ctx.stroke(); ctx.setLineDash([]);
      txt(T, '시간 t (τ_p)', C.x + C.w / 2, C.y + C.h + 28, T.figInk, 'center', 12);
      txt(T, '속도 상관 C(t) = ⟨v(0)v(t)⟩', C.x, C.y - 7, T.figInk, 'left', 12);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      for (var i = 0; i <= 120; i++) { var uu = xmax * i / 120, v = kTm * Math.exp(-uu); if (i) ctx.lineTo(PX(uu), PY(v)); else ctx.moveTo(PX(uu), PY(v)); } ctx.stroke();
      ctx.fillStyle = T.figInk;
      var CP = Cpts(); for (var k = 0; k < CP.length; k++) { var q = CP[k]; if (q.t / Tp <= xmax) { ctx.beginPath(); ctx.arc(PX(q.t / Tp), PY(q.c), 2.2, 0, 7); ctx.fill(); } }
      txt(T, '(k_BT/m)e^(−t/τ_p)', PX(1.4), PY(0.55 * kTm), T.figBlue, 'left', 12);
    }

    var loop = api.loop(function (dt) {
      if (!(dt > 0) || !run) return;
      if (!run.done) { advanceTo(Math.max(run.t + run.dt, run.t * Math.pow(10, 0.012))); show(); }
      else { loop.pause(); bRun.textContent = '재생'; show(); }
    });
    restart();
    if (api.reduced) { while (!run.done) step(); }
    api.onResize(show);
    show();
  },
});
