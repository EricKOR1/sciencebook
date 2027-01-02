/* 유전학 7 ⑦ 라이트–피셔 모형의 고정 확률 세기.
   크기 N 인 이배체 집단(유전자 2N 개) R 개를 함께 돌린다. 세대마다 상가적 선택(1, 1+s, 1+2s)으로 기대 빈도
   p_s = p(1 + s + ps)/(1 + 2ps) 를 구하고, 유전자 2N 개를 이항 추출한다. 모든 집단이 고정(1) 또는 소실(0)될 때까지.
   고정 비율을 기무라 식 u = (1 − e^(−4Nsp₀))/(1 − e^(−4Ns)) 와 견준다. */
(function () {
  function binom(n, p, rnd) {
    if (p <= 0) return 0;
    if (p >= 1) return n;
    if (p > 0.5) return n - binom(n, 1 - p, rnd);
    var np = n * p;
    if (np < 25) {   // 기하 대기 시간으로 정확히
      var x = 0, sum = 0, lq = Math.log(1 - p);
      while (true) {
        sum += Math.floor(Math.log(1 - rnd()) / lq) + 1;
        if (sum > n) return x;
        x++;
      }
    }
    var u1 = rnd() || 1e-12, u2 = rnd();   // 평균이 큰 경우: 정규 근사(분산 np(1 − p))
    var z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    var k = Math.round(np + Math.sqrt(np * (1 - p)) * z);
    return k < 0 ? 0 : (k > n ? n : k);
  }
  function kimura(N, s, p0) {
    var x = 4 * N * s;
    if (Math.abs(x) < 1e-9) return p0;
    return -Math.expm1(-x * p0) / -Math.expm1(-x);
  }
  function makeRun(N, s, p0, R) {
    var n2 = 2 * N, k0 = Math.max(1, Math.min(n2 - 1, Math.round(p0 * n2)));
    var k = new Int32Array(R); for (var i = 0; i < R; i++) k[i] = k0;
    var act = []; for (i = 0; i < R; i++) act.push(i);
    return { N: N, s: s, R: R, k0: k0, k: k, act: act, gen: 0, fixed: 0, lost: 0, tfix: [], traj: [], absorbedAt: new Int32Array(R) };
  }
  function stepGen(run, rnd) {   // 한 세대
    var n2 = 2 * run.N, s = run.s, next = [];
    for (var j = 0; j < run.act.length; j++) {
      var i = run.act[j], p = run.k[i] / n2;
      var ps = p * (1 + s + p * s) / (1 + 2 * p * s);
      var kk = binom(n2, ps, rnd);
      run.k[i] = kk;
      if (kk === 0) { run.lost++; run.absorbedAt[i] = run.gen + 1; }
      else if (kk === n2) { run.fixed++; run.tfix.push(run.gen + 1); run.absorbedAt[i] = run.gen + 1; }
      else next.push(i);
    }
    run.act = next; run.gen++;
  }
  var core = { binom: binom, kimura: kimura, makeRun: makeRun, stepGen: stepGen };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-fixation-counter', {
    title: '라이트–피셔 모형의 고정 확률 세기',
    caption: '집단 크기 N, 상가적 선택 계수 s, 처음 빈도 p₀ 를 정하고 반복 집단을 모두 고정이나 소실에 이를 때까지 돌린다. 위 칸은 처음 20 개 집단의 빈도 궤적(초록 = 고정, 회색 = 소실), 왼쪽 아래는 4Ns 에 대한 기무라 이론 곡선(u/p₀, 처음 빈도 1/2N 이면 u·2N)과 지금까지 모의한 고정 비율 점(막대 = 표준 오차 ±1), 오른쪽 아래는 고정된 집단이 고정까지 걸린 세대 수의 분포이다. '
      + '|4Ns| 가 1 보다 작으면 점이 중립선(1) 근처에 머무르고, 4Ns 가 커지면 u·2N ≈ 4Ns 로 커지는지 보자. 점선 4N 은 새 중립 돌연변이의 평균 고정 시간이며, 유리한 돌연변이는 그보다 빨리 고정된다. '
      + '세대가 겹치지 않는 이배체 집단, 무작위 교배, 돌연변이·이주 없음을 가정했고, 평균이 큰 이항 추출은 정규 근사로 뽑는다.',
    init: function (api) {
      var P = { N: 100, s: 0.01, auto: true, p0: 0.1, R: 1000 }, run, pts = [], running = !api.reduced;
      var rnd = Math.random, quiet = false, keepPts = false;
      function p0() { return P.auto ? 1 / (2 * P.N) : P.p0; }
      function reset(keep) {
        if (!keep) pts = [];
        run = makeRun(P.N, P.s, p0(), P.R);
        run.traj = []; for (var i = 0; i < Math.min(20, P.R); i++) run.traj.push([run.k0 / (2 * P.N)]);
        cur = { x: 4 * P.N * P.s, pfix: null, se: 0, N: P.N, p0: run.k0 / (2 * P.N) };
        pts.push(cur);
        if (running) loop.play(); else advance(300);
      }
      var cur;
      function advance(ms) {
        var t0 = performance.now();
        while (run.act.length && performance.now() - t0 < ms) {
          for (var g = 0; g < 20 && run.act.length; g++) {
            stepGen(run, rnd);
            for (var i = 0; i < run.traj.length; i++) run.traj[i].push(run.k[i] / (2 * run.N));
          }
        }
        var done = run.fixed + run.lost, f = done ? run.fixed / done : 0;
        cur.pfix = done ? f : null; cur.se = done ? Math.sqrt(Math.max(f * (1 - f), 0) / done) : 0; cur.done = done;
      }
      // 조작
      var rX = api.readout('4Ns = '), rU = api.readout('이론 u = '), rF = api.readout('모의 고정 = '), rT = api.readout('평균 고정 세대(모의) = ');
      var gN = api.group(), gS = api.group();
      var sN = api.slider({ id: 'mj-fixation-counter-n', label: '집단 크기 N', min: 1, max: 3, step: 0.01, value: Math.log10(P.N), parent: gN,
        format: function (v) { return String(Math.round(Math.pow(10, v))); }, onInput: function (v) { P.N = Math.round(Math.pow(10, v)); reset(true); show(); } });
      var sS = api.slider({ id: 'mj-fixation-counter-s', label: '선택 계수 s', min: -0.02, max: 0.05, step: 0.0001, value: P.s, parent: gN,
        format: function (v) { return (v > 0 ? '+' : '') + (+v).toFixed(4).replace('-', '−'); }, onInput: function (v) { P.s = v; reset(true); show(); } });
      var sP = api.slider({ id: 'mj-fixation-counter-p0', label: '처음 빈도 p₀', min: 0.01, max: 0.99, step: 0.01, value: P.p0, parent: gS,
        format: function (v) { return P.auto ? '1/2N' : (+v).toFixed(2); }, onInput: function (v) { P.p0 = v; if (!quiet) { P.auto = false; bAuto.setAttribute('aria-pressed', 'false'); } reset(keepPts); show(); } });
      var sR = api.slider({ id: 'mj-fixation-counter-r', label: '반복 집단 수', min: 100, max: 2000, step: 100, value: P.R, parent: gS,
        format: function (v) { return String(v); }, onInput: function (v) { P.R = v; reset(true); show(); } });
      var gB = api.group();
      var bAuto = api.button('p₀ = 1/2N (새 돌연변이)', function (b) { P.auto = !P.auto; b.setAttribute('aria-pressed', P.auto ? 'true' : 'false'); quiet = true; sP.set(P.p0); quiet = false; }, { parent: gB, toggle: true, pressed: true });
      api.button('다시 돌리기', function () { reset(true); show(); }, { parent: gB, primary: true });
      api.button('점 지우기', function () { reset(false); show(); }, { parent: gB });
      var gE = api.group();
      function preset(N, s) {
        P.auto = true; bAuto.setAttribute('aria-pressed', 'true');
        sN.set(Math.log10(N)); sS.set(s);
        P.N = N; P.s = s;   // 슬라이더 반올림을 거치지 않은 정확한 값
        quiet = true; keepPts = true; sP.set(P.p0); quiet = false; keepPts = false;
      }
      api.button('예제 10 (1)', function () { preset(1000, 0.01); }, { parent: gE });
      api.button('예제 10 (2)', function () { preset(1000, 0.0001); }, { parent: gE });
      api.button('예제 10 (3)', function () { preset(1000, -0.001); }, { parent: gE });

      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.66; }, label: '빈도 궤적, 고정 확률 이론 곡선과 모의 점, 고정 시간 분포' });
      var ctx = cv.ctx;
      function txt(T, s, x, y, col, al, size, bold) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T.fontBody; ctx.fillText(s, x, y); }
      function sci(v) {
        if (v === 0) return '0';
        if (v >= 0.01) return v.toPrecision(3);
        var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
        return m.toFixed(2) + '×10' + String(e).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; });
      }
      function axes(T, R, xl, yl) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(R.x, R.y); ctx.lineTo(R.x, R.y + R.h); ctx.lineTo(R.x + R.w, R.y + R.h); ctx.stroke();
        if (xl) txt(T, xl, R.x + R.w / 2, R.y + R.h + 28, T.figInk, 'center', 12);
        if (yl) txt(T, yl, R.x, R.y - 8, T.figInk, 'left', 12);
      }
      function show() {
        var x = 4 * P.N * P.s, u = kimura(P.N, P.s, run.k0 / (2 * P.N));
        rX.set(x.toFixed(2).replace('-', '−'));
        rU.set(sci(u) + ' (중립의 ' + (u / (run.k0 / (2 * P.N))).toPrecision(3) + ' 배)');
        var done = run.fixed + run.lost;
        rF.set(run.fixed + ' / ' + done + (done ? ' = ' + sci(run.fixed / done) : '') + (run.act.length ? ' (진행 중 ' + run.act.length + ')' : ''));
        var mt = run.tfix.length ? run.tfix.reduce(function (a, b) { return a + b; }, 0) / run.tfix.length : 0;
        rT.set(run.tfix.length ? Math.round(mt) + ' (4N = ' + 4 * P.N + ')' : '– (4N = ' + 4 * P.N + ')');
        draw();
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, wide = w >= 560;
        ctx.clearRect(0, 0, w, h);
        var A, B, Cc;
        if (wide) {
          A = { x: 50, y: 22, w: w - 70, h: h * 0.34 };
          B = { x: 56, y: h * 0.34 + 74, w: w * 0.5 - 80, h: h * 0.66 - 120 };
          Cc = { x: w * 0.5 + 40, y: h * 0.34 + 74, w: w * 0.5 - 60, h: h * 0.66 - 120 };
        } else {
          A = { x: 44, y: 22, w: w - 60, h: h * 0.2 };
          B = { x: 50, y: h * 0.2 + 70, w: w - 70, h: h * 0.27 };
          Cc = { x: 50, y: h * 0.47 + 125, w: w - 70, h: h * 0.53 - 165 };
        }
        // (1) 궤적
        var gmax = 10; run.traj.forEach(function (tr) { gmax = Math.max(gmax, tr.length - 1); });
        axes(T, A, null, '빈도 (처음 20 개 집단)');
        txt(T, '1', A.x - 5, A.y + 4, T.figMuted, 'right', 11); txt(T, '0', A.x - 5, A.y + A.h + 4, T.figMuted, 'right', 11);
        txt(T, '0', A.x, A.y + A.h + 14, T.figMuted, 'center', 11); txt(T, gmax + ' 세대', A.x + A.w, A.y + A.h + 14, T.figMuted, 'right', 11);
        run.traj.forEach(function (tr, i) {
          var last = tr[tr.length - 1], col = last >= 1 ? T.figGreen : (last <= 0 ? T.figMuted : T.figBlue);
          ctx.strokeStyle = col; ctx.lineWidth = last >= 1 ? 2 : 1.2; ctx.beginPath();
          var stepk = Math.max(1, Math.floor(tr.length / 600));
          for (var g = 0; g < tr.length; g += stepk) { var xx = A.x + g / gmax * A.w, yy = A.y + A.h - tr[g] * A.h; if (g) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); }
          var gl = tr.length - 1; ctx.lineTo(A.x + gl / gmax * A.w, A.y + A.h - tr[gl] * A.h); ctx.stroke();
        });
        // (2) 기무라 곡선
        var X0 = -10, X1 = 40, L0 = -3, L1 = 2;
        var Xb = function (v) { return B.x + (v - X0) / (X1 - X0) * B.w; }, Yb = function (v) { return B.y + B.h - (Math.log10(v) - L0) / (L1 - L0) * B.h; };
        axes(T, B, '4Ns', 'u / p₀ (중립 대비, 로그)');
        for (var e = L0; e <= L1; e++) {
          ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(B.x, Yb(Math.pow(10, e))); ctx.lineTo(B.x + B.w, Yb(Math.pow(10, e))); ctx.stroke(); ctx.setLineDash([]);
          txt(T, e === 0 ? '1' : (e > 0 ? String(Math.pow(10, e)) : '10' + '⁻' + '⁰¹²³'[-e]), B.x - 5, Yb(Math.pow(10, e)) + 4, T.figMuted, 'right', 11);
        }
        [-10, 0, 10, 20, 30, 40].forEach(function (v) { txt(T, String(v).replace('-', '−'), Xb(v), B.y + B.h + 14, T.figMuted, 'center', 11); });
        var pp0 = run.k0 / (2 * P.N);
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.beginPath();
        for (var k = 0; k <= 200; k++) {
          var xv = X0 + (X1 - X0) * k / 200, uv = kimura(P.N, xv / (4 * P.N), pp0) / pp0;
          var yy = Math.max(B.y, Math.min(B.y + B.h, Yb(Math.max(uv, 1e-4))));
          if (k) ctx.lineTo(Xb(xv), yy); else ctx.moveTo(Xb(xv), yy);
        }
        ctx.stroke();
        txt(T, '기무라 이론', B.x + B.w - 4, B.y + B.h - 6, T.figViolet, 'right', 11.5);   // 오른쪽 위는 4Ns = 40 의 점과 겹쳐 아래로
        pts.forEach(function (q) {
          if (q.pfix == null || q.x < X0 || q.x > X1) return;
          var isCur = q === cur, col = isCur ? T.figRed : T.figInk, xx = Xb(q.x), r = q.pfix / q.p0;
          ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 1.4;
          if (q.pfix === 0) { ctx.beginPath(); ctx.moveTo(xx - 5, B.y + B.h - 10); ctx.lineTo(xx + 5, B.y + B.h - 10); ctx.lineTo(xx, B.y + B.h - 2); ctx.closePath(); ctx.fill(); return; }
          var lo = Math.max((q.pfix - q.se) / q.p0, 1e-3), hi = (q.pfix + q.se) / q.p0;
          ctx.beginPath(); ctx.moveTo(xx, Yb(lo)); ctx.lineTo(xx, Math.max(B.y, Yb(hi))); ctx.stroke();
          ctx.beginPath(); ctx.arc(xx, Math.max(B.y, Math.min(B.y + B.h, Yb(r))), isCur ? 5 : 3.5, 0, 2 * Math.PI); ctx.fill();
        });
        txt(T, '▼ = 고정 0 회', B.x + 6, B.y + 12, T.figMuted, 'left', 11);
        // (3) 고정 시간 분포
        axes(T, Cc, '고정까지 걸린 세대', '고정된 집단 수');
        var tmax = Math.max(8 * P.N, 10); run.tfix.forEach(function (t) { tmax = Math.max(tmax, t); });
        var nb = 30, bins = new Array(nb).fill(0);
        run.tfix.forEach(function (t) { bins[Math.min(nb - 1, Math.floor(t / tmax * nb))]++; });
        var bm = Math.max(1, Math.max.apply(null, bins));
        ctx.fillStyle = T.figGreen;
        for (k = 0; k < nb; k++) if (bins[k]) { var bh = bins[k] / bm * Cc.h; ctx.fillRect(Cc.x + k / nb * Cc.w + 1, Cc.y + Cc.h - bh, Cc.w / nb - 2, bh); }
        txt(T, String(bm), Cc.x - 5, Cc.y + 4, T.figMuted, 'right', 11);
        txt(T, '0', Cc.x, Cc.y + Cc.h + 14, T.figMuted, 'center', 11); txt(T, String(Math.round(tmax)), Cc.x + Cc.w, Cc.y + Cc.h + 14, T.figMuted, 'right', 11);
        var x4 = Cc.x + 4 * P.N / tmax * Cc.w;
        ctx.strokeStyle = T.figRed; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x4, Cc.y); ctx.lineTo(x4, Cc.y + Cc.h); ctx.stroke(); ctx.setLineDash([]);
        txt(T, '4N (중립)', x4 + 4, Cc.y + 12, T.figRed, 'left', 11.5);
        if (!run.tfix.length) txt(T, '아직 고정된 집단이 없다', Cc.x + Cc.w / 2, Cc.y + Cc.h / 2, T.figMuted, 'center', 12);
      }
      var loop = api.loop(function (dt) {
        if (!(dt > 0)) return;
        advance(10); show();
        if (!run.act.length) loop.pause();
      });
      reset(false);
      api.onResize(show);
      show();
    },
  });
})();
