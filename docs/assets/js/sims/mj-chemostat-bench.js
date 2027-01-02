/* 미생물학 3 ④ 키모스탯 실험대: 희석률 D·유입 기질 SR·모노 매개변수를 바꾸며 dX/dt = (μ(S) − D)X, dS/dt = D(SR − S) − μ(S)X/Y 를 수치 적분해
   새 정상 상태로 옮겨 가거나 D > Dc 에서 세척되는 모습, 정상 상태 곡선 X*(D)·S*(D)·DX*(D) 위의 운전점, 회분 배양(D = 0)과의 비교를 보여 준다 */
Sims.register('mj-chemostat-bench', {
  title: '키모스탯 실험대 — 희석률이 생장 속도를 정한다',
  caption: '희석률 D 를 움직이면 배양조의 세포 농도 X 와 기질 농도 S 가 새 정상 상태로 옮겨 간다(왼쪽, 시간 축). 오른쪽은 해석적 정상 상태 S* = Ks·D/(μmax − D), X* = Y(SR − S*), 생산성 DX* 와 지금의 운전점(세로 점선)이다. 정상 상태에 이른 뒤 「정상 상태 기록」을 누르면 측정점이 오른쪽에 쌓인다 — 여러 D 에서 기록해 점이 곡선 위에 놓이는지 확인해 보자. D 를 세척 희석률 Dc = μmax·SR/(Ks + SR) 보다 크게 하면 세포가 씻겨 나가고, 「회분 배양으로 바꾸기」는 지금 곡선을 흐리게 남긴 채 같은 매개변수로 D = 0 인 생장 곡선을 새로 그린다. SR 을 바꾸면 X* 만 달라지고 S* 는 그대로인 것도 확인해 보자. 가정: 완전 혼합, 부피 일정, 모노 식과 일정한 수율(유지 에너지·사멸 무시), 세포는 기질 하나로만 제한된다. 적분은 S 에 대해 음적 오일러, X 에 대해 지수 갱신(시간 간격 0.005 h)으로 했다.',
  init: function (api) {
    var st = { D: 0.35, SR: 1000, mm: 1.0, Ks: 10, Y: 0.50, X0: 10 };
    var sim = { t: 0, X: st.X0, S: st.SR, hist: [], ghost: null, running: true };
    var recs = [];
    var SPEED = 2.0, H = 0.005, WIN = 48;

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.58; }, label: '키모스탯 시간 경과 그래프와 정상 상태 곡선' });
    var ctx = cv.ctx;
    var rT = api.readout('시간 ');
    var rNow = api.readout('지금 ');
    var rSS = api.readout('정상 상태 예측 ');
    var rC = api.readout('');

    function mu(S) { return st.mm * S / (st.Ks + S); }
    function Dc() { return st.mm * st.SR / (st.Ks + st.SR); }
    function Dopt() { return st.mm * (1 - Math.sqrt(st.Ks / (st.Ks + st.SR))); }
    function ss(D) {
      if (D >= Dc()) return { S: st.SR, X: 0 };
      var S = st.Ks * D / (st.mm - D);
      return { S: S, X: st.Y * (st.SR - S) };
    }
    function step(h) {
      // S: 음적 오일러(그 순간 X 고정), X: 지수 갱신
      var a = h * st.D, b = h * st.mm * sim.X / st.Y, c = 1 + a, d = sim.S + a * st.SR;
      var B = c * st.Ks - d + b;
      var disc = Math.sqrt(B * B + 4 * c * d * st.Ks);
      var Sn = B > 0 ? 2 * d * st.Ks / (B + disc) : (-B + disc) / (2 * c);
      sim.S = Math.max(Sn, 0);
      sim.X = sim.X * Math.exp((mu(sim.S) - st.D) * h);
      sim.t += h;
    }
    function advance(dtH) {
      var n = Math.max(1, Math.round(dtH / H));
      for (var i = 0; i < n; i++) {
        step(dtH / n);
        if (i % 4 === 3 || i === n - 1) sim.hist.push([sim.t, sim.X, sim.S]);
      }
      if (sim.hist.length > 6000) sim.hist.splice(0, sim.hist.length - 6000);
    }
    function reset(keepGhost) {
      if (keepGhost && sim.hist.length > 2) sim.ghost = { pts: sim.hist.slice(), label: sim.label };
      sim.t = 0; sim.X = st.X0; sim.S = st.SR; sim.hist = [[0, sim.X, sim.S]];
      sim.label = st.D === 0 ? '회분' : 'D = ' + st.D.toFixed(2);
    }

    var loop = api.loop(function (dt) {
      if (!sim.running) return;
      advance(dt * SPEED);
      draw(); readouts();
    });

    function nice(v) { var p = Math.pow(10, Math.floor(Math.log10(v))), r = v / p; return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10) * p; }
    function fmt(v, d) { return (Math.abs(v) < 1e-12 ? '0' : v.toFixed(d)); }
    function sfmt(v) { if (v >= 100) return v.toFixed(0); if (v >= 10) return v.toFixed(1); if (v >= 1) return v.toFixed(2); if (v >= 0.01) return v.toFixed(3); if (v >= 1e-3) return v.toFixed(4); return '< 0.001'; }
    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        var h1 = Math.round(h * 0.42);
        return { t: { x: 46, y: 26, w: w - 100, h: h1 - 66 }, a: { x: 46, y: h1 + 30, w: w - 100, h: (h - h1) * 0.52 - 30 }, b: { x: 46, y: h1 + (h - h1) * 0.52 + 26, w: w - 100, h: (h - h1) * 0.48 - 64 } };
      }
      var lw = w * 0.5;
      return { t: { x: 52, y: 26, w: lw - 110, h: h - 72 }, a: { x: lw + 46, y: 26, w: w - lw - 104, h: (h - 72) * 0.58 }, b: { x: lw + 46, y: 26 + (h - 72) * 0.58 + 34, w: w - lw - 104, h: (h - 72) * 0.42 - 34 } };
    }
    function axes(T, R, xr, xt, xl, fx) {
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      xt.forEach(function (v) { var x = R.x + (v - xr[0]) / (xr[1] - xr[0]) * R.w; ctx.beginPath(); ctx.moveTo(x, R.y); ctx.lineTo(x, R.y + R.h); ctx.stroke(); });
      ctx.strokeStyle = T.figInk; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      xt.forEach(function (v) { ctx.fillText(fx(v), R.x + (v - xr[0]) / (xr[1] - xr[0]) * R.w, R.y + R.h + 3); });
      if (xl) { ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText(xl, R.x + R.w / 2, R.y + R.h + 17); }
    }
    function yaxis(T, R, ticks, Y, fy, side, label, col) {
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = col; ctx.textBaseline = 'middle';
      ctx.textAlign = side === 'l' ? 'right' : 'left';
      ticks.forEach(function (v) { var y = Y(v); if (y < R.y - 1 || y > R.y + R.h + 1) return; ctx.fillText(fy(v), side === 'l' ? R.x - 4 : R.x + R.w + 4, y); });
      ctx.save(); ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.translate(side === 'l' ? R.x - 36 : R.x + R.w + 40, R.y + R.h / 2); ctx.rotate(side === 'l' ? -Math.PI / 2 : Math.PI / 2); ctx.fillText(label, 0, 0); ctx.restore();
    }
    function logTicks(lo, hi) { var a = []; for (var e = Math.ceil(Math.log10(lo) - 1e-9); e <= Math.log10(hi) + 1e-9; e++) a.push(Math.pow(10, e)); return a; }
    function lfmt(v) { return v >= 1 ? String(Math.round(v)) : String(+v.toPrecision(1)); }
    function line(pts, col, w, dash) {
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.beginPath();
      var on = false;
      pts.forEach(function (p) { if (p == null || !isFinite(p[1])) { on = false; return; } if (on) ctx.lineTo(p[0], p[1]); else { ctx.moveTo(p[0], p[1]); on = true; } });
      ctx.stroke(); ctx.setLineDash([]);
    }

    function draw() {
      var T = api.tokens(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      var Xmax = st.Y * st.SR / 1000;
      var hmax = 0; sim.hist.forEach(function (p) { if (p[1] > hmax) hmax = p[1]; });
      if (sim.ghost) sim.ghost.pts.forEach(function (p) { if (p[1] > hmax) hmax = p[1]; });
      var Xtop = nice(Math.max(Xmax * 1.1, hmax / 1000 * 1.05, 0.05));
      var Slo = 0.01, Shi = Math.pow(10, Math.ceil(Math.log10(st.SR * 1.01)));
      // ── 시간 축 패널 ──
      var R = L.t, t1 = Math.max(WIN, sim.t), t0 = t1 - WIN;
      var tX = function (t) { return R.x + (t - t0) / WIN * R.w; };
      var xY = function (x) { return R.y + R.h - Math.min(x / 1000 / Xtop, 1.02) * R.h; };
      var sY = function (s) { var v = Math.max(s, Slo * 0.5); return R.y + R.h - (Math.log10(v) - Math.log10(Slo)) / (Math.log10(Shi) - Math.log10(Slo)) * R.h; };
      var xt = []; for (var k = Math.ceil(t0 / 12) * 12; k <= t1 + 1e-9; k += 12) xt.push(k);
      axes(T, R, [t0, t1], xt, '시간 (h)', function (v) { return String(Math.round(v)); });
      var yt = []; for (var q = 0; q <= 5; q++) yt.push(Xtop * q / 5);
      yaxis(T, R, yt, function (v) { return xY(v * 1000); }, function (v) { return +v.toFixed(3) + ''; }, 'l', '세포 X (g/L)', T.figBlue);
      yaxis(T, R, logTicks(Slo, Shi), sY, lfmt, 'r', '기질 S (mg/L, 로그 눈금)', T.figAmber);
      ctx.save(); ctx.beginPath(); ctx.rect(R.x, R.y - 2, R.w, R.h + 4); ctx.clip();
      if (sim.ghost) {
        var gOff = sim.ghost.pts[sim.ghost.pts.length - 1][0];
        line(sim.ghost.pts.filter(function (p) { return p[0] >= t0; }).map(function (p) { return [tX(p[0]), xY(p[1])]; }), T.figMuted, 1.6, [2, 3]);
        line(sim.ghost.pts.filter(function (p) { return p[0] >= t0; }).map(function (p) { return [tX(p[0]), sY(p[2])]; }), T.figMuted, 1.2, [6, 4]);
      }
      var s0 = ss(st.D);
      if (st.D > 0) {
        ctx.strokeStyle = T.figBlue; ctx.globalAlpha = 0.5; ctx.setLineDash([3, 4]); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(R.x, xY(s0.X)); ctx.lineTo(R.x + R.w, xY(s0.X)); ctx.stroke();
        ctx.strokeStyle = T.figAmber; ctx.beginPath(); ctx.moveTo(R.x, sY(s0.S)); ctx.lineTo(R.x + R.w, sY(s0.S)); ctx.stroke();
        ctx.setLineDash([]); ctx.globalAlpha = 1;
      }
      var vis = sim.hist.filter(function (p) { return p[0] >= t0; });
      line(vis.map(function (p) { return [tX(p[0]), sY(p[2])]; }), T.figAmber, 2.2, [7, 4]);
      line(vis.map(function (p) { return [tX(p[0]), xY(p[1])]; }), T.figBlue, 2.6);
      ctx.restore();
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillStyle = T.figBlue; ctx.fillText('— X', R.x + 6, R.y + 4);
      ctx.fillStyle = T.figAmber; ctx.fillText('- - S', R.x + 40, R.y + 4);
      if (st.D > 0 && R.w > 300) { ctx.fillStyle = T.figMuted; ctx.fillText('가는 점선: 정상 상태 예측', R.x + 82, R.y + 4); }
      if (sim.ghost) { ctx.fillStyle = T.figMuted; ctx.textBaseline = 'bottom'; ctx.fillText('흐린 선: 앞 실행(' + sim.ghost.label + ')', R.x + R.w - 4 - ctx.measureText('흐린 선: 앞 실행(' + sim.ghost.label + ')').width, R.y + R.h - 4); ctx.textBaseline = 'top'; }
      // ── 정상 상태 패널 ──
      var A = L.a, Bp = L.b, Dmax = 1.2;
      var dX = function (D) { return A.x + D / Dmax * A.w; };
      var dtk = [0, 0.2, 0.4, 0.6, 0.8, 1.0, 1.2];
      axes(T, A, [0, Dmax], dtk, '', function () { return ''; });
      axes(T, Bp, [0, Dmax], dtk, '희석률 D (h⁻¹)', function (v) { return v.toFixed(1); });
      var Xs = nice(Xmax * 1.1);
      var aY = function (x) { return A.y + A.h - x / 1000 / Xs * A.h; };
      var Pmax = Dopt() * ss(Dopt()).X / 1000, Ps = nice(Math.max(Pmax * 1.15, 1e-3));
      var pY = function (p) { return A.y + A.h - p / Ps * A.h; };
      yaxis(T, A, [0, Xs / 2, Xs], function (v) { return aY(v * 1000); }, function (v) { return +v.toFixed(3) + ''; }, 'l', 'X* (g/L)', T.figBlue);
      yaxis(T, A, [0, Ps / 2, Ps], pY, function (v) { return +v.toFixed(3) + ''; }, 'r', 'DX* (g L⁻¹ h⁻¹)', T.figGreen);
      var bY = function (s) { var v = Math.max(s, Slo); return Bp.y + Bp.h - (Math.log10(v) - Math.log10(Slo)) / (Math.log10(Shi) - Math.log10(Slo)) * Bp.h; };
      var lt = logTicks(Slo, Shi).filter(function (v, i, a) { return a.length <= 4 || i % 2 === 0 || i === a.length - 1; });
      yaxis(T, Bp, lt, bY, lfmt, 'l', 'S* (mg/L)', T.figAmber);
      var dc = Dc(), dop = Dopt();
      ctx.fillStyle = T.figSoftRed; ctx.fillRect(dX(dc), A.y, A.x + A.w - dX(dc), A.h); ctx.fillRect(dX(dc), Bp.y, Bp.x + Bp.w - dX(dc), Bp.h);
      var cx = [], cp = [], cs = [];
      for (var i = 0; i <= 600; i++) {
        var D = Math.min(Dmax, dc * i / 600);
        var s = ss(D); cx.push([dX(D), aY(s.X)]); cp.push([dX(D), pY(D * s.X / 1000)]); cs.push([dX(D), bY(s.S)]);
      }
      cx.push([dX(dc), aY(0)], [dX(Dmax), aY(0)]); cp.push([dX(dc), pY(0)], [dX(Dmax), pY(0)]); cs.push([dX(dc), bY(st.SR)], [dX(Dmax), bY(st.SR)]);
      line(cx, T.figBlue, 2.2); line(cp, T.figGreen, 3); line(cs, T.figAmber, 2.2, [7, 4]);
      [[dop, T.figGreen, 'Dopt'], [dc, T.figRed, 'Dc']].forEach(function (z, j) {
        ctx.strokeStyle = z[1]; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
        [A, Bp].forEach(function (P) { ctx.beginPath(); ctx.moveTo(dX(z[0]), P.y); ctx.lineTo(dX(z[0]), P.y + P.h); ctx.stroke(); });
        ctx.setLineDash([]);
        ctx.fillStyle = z[1]; ctx.font = '11px ' + T.fontBody; ctx.textBaseline = 'bottom';
        ctx.textAlign = j ? 'left' : 'right'; ctx.fillText(z[2] + ' ' + z[0].toFixed(3), dX(z[0]) + (j ? 3 : -3), A.y - 1);
      });
      // 운전점
      var dd = Math.min(st.D, Dmax);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.setLineDash([5, 3]);
      [A, Bp].forEach(function (P) { ctx.beginPath(); ctx.moveTo(dX(dd), P.y); ctx.lineTo(dX(dd), P.y + P.h); ctx.stroke(); });
      ctx.setLineDash([]);
      function dot(x, y, col, r, hollow) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); if (hollow) { ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); } else { ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1; ctx.stroke(); } }
      recs.forEach(function (r) { dot(dX(r.D), aY(r.X), T.figBlue, 4.5); dot(dX(r.D), pY(r.D * r.X / 1000), T.figGreen, 4.5); dot(dX(r.D), bY(r.S), T.figAmber, 4.5); });
      if (st.D > 0) { dot(dX(dd), aY(Math.min(sim.X, Xs * 1000)), T.figBlue, 5, true); dot(dX(dd), pY(Math.min(st.D * sim.X / 1000, Ps)), T.figGreen, 5, true); dot(dX(dd), bY(sim.S), T.figAmber, 5, true); }
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillStyle = T.figBlue; ctx.fillText('— X*', A.x + 6, A.y + 4);
      ctx.fillStyle = T.figGreen; ctx.fillText('━ DX*', A.x + 44, A.y + 4);
      ctx.fillStyle = T.figMuted; ctx.fillText('○ 지금  ● 기록(' + recs.length + ')', A.x + 6, A.y + 18);
      ctx.fillStyle = T.figAmber; ctx.fillText('- - S*', Bp.x + 6, Bp.y + 4);
      ctx.fillStyle = T.figRed; ctx.textAlign = 'right'; ctx.fillText('세척', A.x + A.w - 4, A.y + A.h - 16);
    }

    function readouts() {
      rT.set(sim.t.toFixed(1) + ' h' + (st.D === 0 ? ' (회분 배양)' : ''));
      rNow.set('X = ' + fmt(sim.X / 1000, 3) + ' g/L, S = ' + sfmt(sim.S) + ' mg/L, μ(S) = ' + mu(sim.S).toFixed(3) + ' h⁻¹');
      if (st.D === 0) rSS.set('회분 배양: 최종 X = X₀ + Y·SR = ' + ((st.X0 + st.Y * st.SR) / 1000).toFixed(3) + ' g/L');
      else if (st.D >= Dc()) rSS.set('D ≥ Dc → 세척 (X → 0)');
      else { var s = ss(st.D); rSS.set('X* = ' + (s.X / 1000).toFixed(3) + ' g/L, S* = ' + sfmt(s.S) + ' mg/L, DX* = ' + (st.D * s.X / 1000).toFixed(3) + ' g L⁻¹ h⁻¹'); }
      rC.set('Dc = ' + Dc().toFixed(3) + ', Dopt = ' + Dopt().toFixed(3) + ' h⁻¹');
    }
    function update() { draw(); readouts(); }
    api.onResize(draw);

    var g1 = api.group();
    var sD = api.slider({ parent: g1, id: 'mj-chemostat-bench-d', label: '희석률 D (h⁻¹)', min: 0, max: 1.2, step: 0.01, value: st.D,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.D = v; update(); } });
    var sSR = api.slider({ parent: g1, id: 'mj-chemostat-bench-sr', label: '유입 기질 SR (mg/L)', min: 100, max: 5000, step: 50, value: st.SR,
      format: function (v) { return String(Math.round(v)); }, onInput: function (v) { st.SR = v; update(); } });
    var sX0 = api.slider({ parent: g1, id: 'mj-chemostat-bench-x0', label: '처음 접종량 X₀ (mg/L)', min: -1, max: 2, step: 0.01, value: Math.log10(st.X0),
      format: function (v) { return sfmt(Math.pow(10, v)); }, onInput: function (v) { st.X0 = Math.pow(10, v); } });
    var g2 = api.group();
    var sM = api.slider({ parent: g2, id: 'mj-chemostat-bench-mumax', label: 'μmax (h⁻¹)', min: 0.2, max: 1.5, step: 0.01, value: st.mm,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.mm = v; update(); } });
    var sK = api.slider({ parent: g2, id: 'mj-chemostat-bench-ks', label: 'Ks (mg/L, 로그 눈금)', min: -1, max: Math.log10(50), step: 0.001, value: Math.log10(st.Ks),
      format: function (v) { return sfmt(Math.pow(10, v)); }, onInput: function (v) { st.Ks = Math.pow(10, v); update(); } });
    var sY = api.slider({ parent: g2, id: 'mj-chemostat-bench-y', label: '수율 Y (g/g)', min: 0.1, max: 0.6, step: 0.01, value: st.Y,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.Y = v; update(); } });
    var g3 = api.group();
    var bRun = api.button('멈춤', function () {
      sim.running = !sim.running; bRun.textContent = sim.running ? '멈춤' : '계속';
      if (sim.running) loop.play(); else loop.pause();
    }, { parent: g3, primary: true });
    api.button('+10 h 건너뛰기', function () { advance(10); update(); }, { parent: g3 });
    api.button('정상 상태 기록', function () {
      if (st.D <= 0) return;
      recs.push({ D: st.D, X: sim.X, S: sim.S }); if (recs.length > 40) recs.shift(); update();
    }, { parent: g3 });
    api.button('기록 지우기', function () { recs = []; update(); }, { parent: g3 });
    var g4 = api.group();
    api.button('처음부터(접종)', function () { reset(false); sim.ghost = null; update(); }, { parent: g4 });
    api.button('회분 배양으로 바꾸기 (D = 0)', function () { reset(true); sD.set(0); reset(false); sim.label = '회분'; update(); }, { parent: g4 });
    api.button('예제 4 조건', function () {
      sM.set(0.90); sK.set(Math.log10(4)); sY.set(0.45); sSR.set(2000); sD.set(0.30);
      st.mm = 0.90; st.Ks = 4.0; st.Y = 0.45; st.SR = 2000; st.D = 0.30;
      recs = []; sim.ghost = null; reset(false); update();
    }, { parent: g4 });

    reset(false);
    if (api.reduced) { sim.running = false; bRun.textContent = '계속'; advance(24); }
    update();
  },
});
