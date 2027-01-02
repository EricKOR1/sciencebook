/* 생태학 8 ⑭ 개체군 생존력 분석 실험대 — 확률적 생장의 모의와 확산 근사 */
Sims.register('mj-pva-bench', {
  title: '개체군 생존력 분석 실험대 — 수를 늘릴까, 흔들림을 줄일까',
  caption: '해마다 개체군이 무작위 비율로 곱해지는 가장 단순한 모형이다. ' +
    'ln λ 의 평균 μ, 분산 σ², 초기 개체 수 N₀, 준멸종 문턱 N_x, 모의 횟수를 움직여 보자. ' +
    '왼쪽은 로그 눈금의 궤적 다발(문턱에 닿은 궤적은 색이 바뀌고 거기서 멈춘다), 가운데는 시간에 따른 누적 준멸종 비율, ' +
    '그 위에 겹친 가로 점선이 확산 근사 exp(−2μx_d/σ²) 의 값이다. 이 근사는 기간을 못 박지 않은 ‘언젠가’의 확률이므로 ' +
    '100년 안의 모의 비율은 대개 그보다 작다. ‘개체 수를 2배로’와 ‘변동을 절반으로’를 번갈아 눌러 어느 쪽이 준멸종 확률을 더 많이 낮추는지 견주고, ' +
    '‘지금 설정 기록하기’로 오른쪽 기록 칸에 쌓아 비교해 보자(기록 칸은 빈 채로 시작한다). ' +
    '가정: 밀도 의존이 없고, 해마다의 변동이 서로 독립이며, 모형 바깥의 재난이 없다. 기간은 100년으로 고정했다. ' +
    '난수 씨앗을 고정했으므로 같은 설정이면 언제나 같은 그림이 나온다.',
  init: function (api) {
    var ID = 'mj-pva-bench';
    var TEND = 100;
    var DEF = { mu: 0.01, s2: 0.06, N0: 80, Nx: 20, reps: 200 };
    var st = { mu: DEF.mu, s2: DEF.s2, N0: DEF.N0, Nx: DEF.Nx, reps: DEF.reps };
    var records = [];
    var T;

    /* ── 씨앗 고정 난수 ── */
    function rngMake(seed) {
      var a = seed >>> 0;
      return function () {
        a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function normMake(r) {
      var spare = null;
      return function () {
        if (spare !== null) { var v = spare; spare = null; return v; }
        var u = 0, w = 0, s = 0;
        do { u = 2 * r() - 1; w = 2 * r() - 1; s = u * u + w * w; } while (s <= 1e-12 || s >= 1);
        var f = Math.sqrt(-2 * Math.log(s) / s);
        spare = w * f;
        return u * f;
      };
    }

    function model() {
      var xd = Math.log(st.N0 / st.Nx);
      var ok = xd > 0;
      var P = (!ok) ? 1 : (st.mu <= 0 ? 1 : Math.exp(-2 * st.mu * xd / st.s2));
      var Tmean = (ok && st.mu < 0) ? xd / Math.abs(st.mu) : null;
      return { xd: xd, P: P, ok: ok, Tmean: Tmean };
    }

    function simulate() {
      var r = rngMake(20261226);
      var nrm = normMake(r);
      var sd = Math.sqrt(st.s2);
      var cum = new Array(TEND + 1);
      var i, k;
      for (i = 0; i <= TEND; i++) cum[i] = 0;
      var keep = Math.min(20, st.reps);
      var paths = [];
      var hits = 0;
      for (k = 0; k < st.reps; k++) {
        var N = st.N0;
        var pts = (k < keep) ? [st.N0] : null;
        var hitAt = -1;
        for (i = 1; i <= TEND; i++) {
          N = N * Math.exp(st.mu + sd * nrm());
          if (pts) pts.push(N);
          if (N <= st.Nx) { hitAt = i; break; }
        }
        if (hitAt >= 0) { hits++; for (i = hitAt; i <= TEND; i++) cum[i]++; }
        if (pts) paths.push({ pts: pts, hit: hitAt });
      }
      for (i = 0; i <= TEND; i++) cum[i] = cum[i] / st.reps;
      return { cum: cum, paths: paths, frac: hits / st.reps };
    }

    var cache = null;
    function result() { if (!cache) cache = simulate(); return cache; }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.88 : 0.52; },
      label: '왼쪽은 로그 눈금의 개체군 궤적 다발과 준멸종 문턱, 가운데는 시간에 따른 누적 준멸종 비율과 확산 근사의 값, 오른쪽은 기록한 설정끼리의 비교'
    });
    var ctx = cv.ctx;

    var rP = api.readout('확산 근사 \u2018언젠가\u2019의 준멸종 확률 ');
    var rF = api.readout('모의 100년 안 준멸종 비율 ');
    var rX = api.readout('문턱까지의 거리 x_d ');
    var rT = api.readout('지수 2\u03bcx_d/\u03c3\u00b2 ');

    var sMu = api.slider({
      id: ID + '-mu', label: '평균 추세 \u03bc (/yr)', min: -0.05, max: 0.05, step: 0.005, value: st.mu,
      format: function (v) { return v.toFixed(3); },
      onInput: function (v) { st.mu = v; refresh(); }
    });
    var sS2 = api.slider({
      id: ID + '-s2', label: '변동 \u03c3\u00b2 (/yr)', min: 0.01, max: 0.30, step: 0.005, value: st.s2,
      format: function (v) { return v.toFixed(3); },
      onInput: function (v) { st.s2 = v; refresh(); }
    });
    var sN0 = api.slider({
      id: ID + '-n0', label: '초기 개체 수 N\u2080', min: 10, max: 1000, step: 10, value: st.N0,
      format: function (v) { return v.toFixed(0) + ' 마리'; },
      onInput: function (v) { st.N0 = v; refresh(); }
    });
    var sNx = api.slider({
      id: ID + '-nx', label: '준멸종 문턱 N_x', min: 1, max: 100, step: 1, value: st.Nx,
      format: function (v) { return v.toFixed(0) + ' 마리'; },
      onInput: function (v) { st.Nx = v; refresh(); }
    });
    var sRp = api.slider({
      id: ID + '-rep', label: '모의 횟수', min: 50, max: 1000, step: 50, value: st.reps,
      format: function (v) { return v.toFixed(0) + ' 회'; },
      onInput: function (v) { st.reps = v; refresh(); }
    });

    var g1 = api.group();
    api.button('개체 수를 2배로', function () { sN0.set(Math.min(1000, st.N0 * 2)); }, { primary: true, parent: g1 });
    api.button('변동을 절반으로', function () { sS2.set(Math.max(0.01, Math.round(st.s2 * 100) / 200)); }, { primary: true, parent: g1 });
    var g2 = api.group();
    api.button('지금 설정 기록하기', function () {
      var m = model(), rs = result();
      records.push({ mu: st.mu, s2: st.s2, N0: st.N0, Nx: st.Nx, P: m.P, frac: rs.frac });
      if (records.length > 4) records.shift();
      draw();
    }, { parent: g2 });
    api.button('기록 지우기', function () { records = []; draw(); }, { parent: g2 });
    api.button('처음으로', function () {
      sMu.set(DEF.mu); sS2.set(DEF.s2); sN0.set(DEF.N0); sNx.set(DEF.Nx); sRp.set(DEF.reps);
    }, { parent: g2 });

    function refresh() { cache = null; draw(); }

    /* ── 그리기 도우미 ── */
    function txt(s, x, y, o) {
      o = o || {};
      ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody;
      ctx.fillStyle = o.c || T.figInk;
      ctx.textAlign = o.a || 'left';
      ctx.fillText(s, x, y);
    }
    function seg(x1, y1, x2, y2, c, w, d) {
      ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1;
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
    }

    function draw() {
      T = api.tokens();
      var w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var m = model(), rs = result();

      rP.set(m.ok ? (st.mu <= 0 ? '1.00 (\u03bc \u2264 0)' : m.P.toFixed(3)) : '\u2014');
      rF.set(m.ok ? rs.frac.toFixed(3) : '\u2014');
      rX.set(m.ok ? m.xd.toFixed(3) : '0 이하 \u2014 N\u2080 가 문턱보다 크지 않다');
      rT.set(m.ok ? (2 * st.mu * m.xd / st.s2).toFixed(2) : '\u2014');

      var A, B, C;
      if (narrow) {
        A = { L: 48, R: w - 12, T: 24, B: h * 0.32 };
        B = { L: 48, R: w - 12, T: h * 0.38 + 14, B: h * 0.65 };
        C = { L: 14, R: w - 12, T: h * 0.72 + 18, B: h - 26 };
      } else {
        A = { L: 46, R: w * 0.40, T: 26, B: h * 0.78 };
        B = { L: w * 0.47, R: w * 0.72, T: 26, B: h * 0.78 };
        C = { L: w * 0.78, R: w - 10, T: 26, B: h * 0.78 };
      }

      /* ── 왼쪽: 궤적 다발 ── */
      var ylo = Math.max(1, Math.min(st.Nx * 0.5, st.N0 / 10));
      var yhi = st.N0 * 10;
      var lo = Math.log(ylo), hi = Math.log(yhi);
      var ax = function (t) { return A.L + t / TEND * (A.R - A.L); };
      var ay = function (n) {
        var v = Math.log(Math.max(n, ylo * 0.7));
        return A.B - (v - lo) / (hi - lo) * (A.B - A.T);
      };
      ctx.save();
      ctx.beginPath(); ctx.rect(A.L, A.T - 4, A.R - A.L, A.B - A.T + 4); ctx.clip();
      for (var k = 0; k < rs.paths.length; k++) {
        var pp = rs.paths[k];
        ctx.beginPath();
        for (var i = 0; i < pp.pts.length; i++) {
          var X = ax(i), Y = ay(pp.pts[i]);
          if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
        }
        ctx.strokeStyle = pp.hit >= 0 ? T.figRed : T.figMuted;
        ctx.globalAlpha = pp.hit >= 0 ? 0.95 : 0.5;
        ctx.lineWidth = pp.hit >= 0 ? 1.6 : 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
      seg(A.L, A.B, A.R, A.B, T.figInk, 1.2);
      seg(A.L, A.B, A.L, A.T - 4, T.figInk, 1.2);
      var ticks = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000];
      for (var ti = 0; ti < ticks.length; ti++) {
        var tv = ticks[ti];
        if (tv < ylo * 0.95 || tv > yhi * 1.05) continue;
        var ty = ay(tv);
        seg(A.L - 4, ty, A.L, ty, T.figInk, 1);
        txt(String(tv), A.L - 6, ty + 4, { a: 'right', z: 11, c: T.figMuted });
      }
      for (var tt = 0; tt <= TEND; tt += 25) {
        seg(ax(tt), A.B, ax(tt), A.B + 4, T.figInk, 1);
        txt(String(tt), ax(tt), A.B + 17, { a: 'center', z: 11, c: T.figMuted });
      }
      seg(A.L, ay(st.Nx), A.R, ay(st.Nx), T.figRed, 1.6, [6, 4]);
      txt('준멸종 문턱 ' + st.Nx, A.L + 4, ay(st.Nx) - 6, { z: 11, c: T.figRed, b: true });
      txt('개체 수(로그)', A.L - 36, A.T - 10, { z: 11, c: T.figMuted });
      txt('시간 (년)', (A.L + A.R) / 2, A.B + 32, { a: 'center', z: 11, c: T.figMuted });
      txt('궤적 ' + rs.paths.length + '개만 그린다', A.R, A.T - 10, { a: 'right', z: 11, c: T.figMuted });

      /* ── 가운데: 누적 준멸종 비율 ── */
      var bx = function (t) { return B.L + t / TEND * (B.R - B.L); };
      var by = function (v) { return B.B - v * (B.B - B.T); };
      for (var gv = 0; gv <= 1.001; gv += 0.25) {
        seg(B.L, by(gv), B.R, by(gv), T.figLine, 1, [3, 4]);
        txt(gv.toFixed(2), B.L - 6, by(gv) + 4, { a: 'right', z: 11, c: T.figMuted });
      }
      seg(B.L, B.B, B.R, B.B, T.figInk, 1.2);
      seg(B.L, B.B, B.L, B.T - 4, T.figInk, 1.2);
      for (var tb = 0; tb <= TEND; tb += 25) {
        seg(bx(tb), B.B, bx(tb), B.B + 4, T.figInk, 1);
        txt(String(tb), bx(tb), B.B + 17, { a: 'center', z: 11, c: T.figMuted });
      }
      ctx.beginPath();
      for (var j = 0; j <= TEND; j++) {
        var X2 = bx(j), Y2 = by(rs.cum[j]);
        if (j === 0) ctx.moveTo(X2, Y2); else ctx.lineTo(X2, Y2);
      }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.stroke();
      var Pc = Math.min(1, m.P);
      seg(B.L, by(Pc), B.R, by(Pc), T.figViolet, 1.8, [7, 4]);
      txt('확산 근사 ' + (m.ok ? (st.mu <= 0 ? '1.00' : m.P.toFixed(2)) : '\u2014'),
        B.L + 4, Pc > 0.92 ? by(Pc) + 15 : by(Pc) - 7, { z: 11, c: T.figViolet, b: true });
      txt('누적 준멸종 비율', B.L - 36, B.T - 10, { z: 11, c: T.figMuted });
      txt('시간 (년)', (B.L + B.R) / 2, B.B + 32, { a: 'center', z: 11, c: T.figMuted });
      txt('100년: ' + rs.frac.toFixed(3), bx(TEND), by(rs.cum[TEND]) - 8, { a: 'right', z: 11, c: T.figBlue, b: true });

      /* ── 오른쪽: 기록 칸 ── */
      txt('기록한 설정', C.L, C.T + 2, { b: true, z: 12 });
      if (!records.length) {
        txt('아직 기록이 없다.', C.L, C.T + 24, { z: 11, c: T.figMuted });
        txt('\u2018지금 설정 기록하기\u2019를', C.L, C.T + 42, { z: 11, c: T.figMuted });
        txt('누르면 여기에 쌓인다.', C.L, C.T + 58, { z: 11, c: T.figMuted });
      } else {
        var avail = C.B - C.T - 30;
        var rowH = Math.min(46, avail / records.length);
        var tight = rowH < 42;
        for (var ri = 0; ri < records.length; ri++) {
          var rc = records[ri];
          var y0 = C.T + 16 + ri * rowH;
          var bw = (C.R - C.L) * rc.frac, byy;
          if (tight) {
            txt('\u03bc ' + rc.mu.toFixed(3) + ' \u00b7 \u03c3\u00b2 ' + rc.s2.toFixed(3) +
              ' \u00b7 N\u2080 ' + rc.N0 + ' \u00b7 문턱 ' + rc.Nx, C.L, y0 + 9, { z: 11 });
            byy = y0 + 13;
          } else {
            txt('\u03bc ' + rc.mu.toFixed(3) + ' \u00b7 \u03c3\u00b2 ' + rc.s2.toFixed(3), C.L, y0 + 10, { z: 11 });
            txt('N\u2080 ' + rc.N0 + ' \u00b7 문턱 ' + rc.Nx, C.L, y0 + 24, { z: 11, c: T.figMuted });
            byy = y0 + 28;
          }
          ctx.fillStyle = T.figSoftBlue;
          ctx.fillRect(C.L, byy, bw, 8);
          ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1;
          ctx.strokeRect(C.L, byy, Math.max(bw, 1), 8);
          txt(rc.frac.toFixed(3), C.R, y0 + (tight ? 9 : 24), { a: 'right', z: 11, c: T.figBlue, b: true });
        }
        txt('막대 = 100년 안 준멸종 비율', C.L, C.B - 1, { z: 11, c: T.figMuted });
      }

      /* ── 아래 설명 ── */
      var note = (st.mu <= 0)
        ? '\u03bc \u2264 0 이면 변동이 아무리 작아도 언젠가는 문턱에 닿는다.'
        : '안전은 \u03bc/\u03c3\u00b2 와 x_d 의 곱으로 정해진다 \u2014 수를 늘리는 것과 흔들림을 줄이는 것을 견주어 보자.';
      txt(note, narrow ? 14 : 46, h - 5, { z: 11, c: T.figMuted });
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  }
});
