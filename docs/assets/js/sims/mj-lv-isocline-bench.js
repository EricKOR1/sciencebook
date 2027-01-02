/* 생태학 4 ⑤⑥ 로트카–볼테라 경쟁 등사선 탐색기 — 네 결말과 안정성 판정 */
Sims.register('mj-lv-isocline-bench', {
  title: '등사선 탐색기 — 두 직선이 놓인 모양이 결말을 정한다',
  caption: '수용력 K₁·K₂ 와 경쟁 계수 α₁₂·α₂₁, 내적 증가율 r₁·r₂ 를 움직이면 왼쪽 상평면의 두 등사선과 ' +
    '벡터장이 바로 바뀐다. 상평면을 누르면 그 자리에서 출발한 궤적을 풀어 오른쪽에 시간 변화로 그린다 ' +
    '(처음에는 비어 있다). 위쪽 읽을거리에 두 침입 성장률, 공존 평형의 좌표, 야코비 행렬의 대각합·행렬식· ' +
    '고윳값이 함께 나온다. α₁₂α₂₁ 을 1 보다 작은 값에서 큰 값으로 넘겨 보면 교점이 모든 궤적을 끌어모으다가 ' +
    '한 방향으로 밀어내는 자리로 바뀐다. 단순화: 밀도 의존이 선형이고 α 가 상수이며 시간 지연·연령 구조· ' +
    '공간 불균일이 없는 가장 단순한 꼴이다. 난수를 쓰지 않으므로 같은 설정이면 언제나 같은 그림이 나온다.',
  init: function (api) {
    var ID = 'mj-lvi';
    var st = { K1: 1200, K2: 900, a12: 0.7, a21: 0.6, r1: 0.30, r2: 0.25 };
    var runs = [];          /* 사용자가 눌러서 만든 궤적들 */

    function f1(n1, n2) { return st.r1 * n1 * (1 - (n1 + st.a12 * n2) / st.K1); }
    function f2(n1, n2) { return st.r2 * n2 * (1 - (n2 + st.a21 * n1) / st.K2); }

    function model() {
      var ri1 = st.r1 * (1 - st.a12 * st.K2 / st.K1);
      var ri2 = st.r2 * (1 - st.a21 * st.K1 / st.K2);
      var den = 1 - st.a12 * st.a21;
      var n1 = (st.K1 - st.a12 * st.K2) / den, n2 = (st.K2 - st.a21 * st.K1) / den;
      var inside = den !== 0 && n1 > 0 && n2 > 0;
      var out;
      if (ri1 > 0 && ri2 > 0) out = '둘 다 침입 가능 — 공존';
      else if (ri1 <= 0 && ri2 <= 0) out = '둘 다 침입 불가 — 먼저 온 쪽이 이긴다';
      else if (ri1 > 0) out = '종 1 만 침입 가능 — 종 1 이 남는다';
      else out = '종 2 만 침입 가능 — 종 2 가 남는다';
      var u = st.r1 * n1 / st.K1, v = st.r2 * n2 / st.K2;
      var tau = -(u + v), det = u * v * (1 - st.a12 * st.a21);
      var disc = tau * tau - 4 * det, sq = Math.sqrt(Math.max(0, disc));
      return { ri1: ri1, ri2: ri2, n1: n1, n2: n2, inside: inside, out: out,
        tau: tau, det: det, disc: disc, l1: (tau + sq) / 2, l2: (tau - sq) / 2 };
    }

    function integrate(n10, n20) {
      var dt = 0.25, T = 0, pts = [[n10, n20]], ser = [[0, n10, n20]];
      var N = [n10, n20], cap = Math.max(st.K1, st.K2) * 2.6;
      var tmax = 60 / Math.min(st.r1, st.r2);
      for (var i = 0; i < 40000 && T < tmax; i++) {
        var k1 = [f1(N[0], N[1]), f2(N[0], N[1])];
        var m1 = [N[0] + dt / 2 * k1[0], N[1] + dt / 2 * k1[1]];
        var k2 = [f1(m1[0], m1[1]), f2(m1[0], m1[1])];
        var m2 = [N[0] + dt / 2 * k2[0], N[1] + dt / 2 * k2[1]];
        var k3 = [f1(m2[0], m2[1]), f2(m2[0], m2[1])];
        var m3 = [N[0] + dt * k3[0], N[1] + dt * k3[1]];
        var k4 = [f1(m3[0], m3[1]), f2(m3[0], m3[1])];
        N = [N[0] + dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
          N[1] + dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])];
        if (N[0] < 0) N[0] = 0;
        if (N[1] < 0) N[1] = 0;
        if (!isFinite(N[0]) || !isFinite(N[1]) || N[0] > cap || N[1] > cap) break;
        T += dt;
        if (i % 4 === 0) { pts.push([N[0], N[1]]); ser.push([T, N[0], N[1]]); }
      }
      ser.push([T, N[0], N[1]]);
      return { pts: pts, ser: ser, tmax: T, end: N };
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? (416 + (w - 72) * 0.78) / w : 0.56; },
      label: '왼쪽은 두 종의 밀도를 축으로 한 상평면과 두 등사선·벡터장, 오른쪽은 누른 자리에서 출발한 궤적의 시간 변화'
    });
    var ctx = cv.ctx, T;

    var rOut = api.readout('결말 ');
    var rInv = api.readout('침입 성장률 ');
    var rEq = api.readout('공존 평형 ');
    var rJ = api.readout('대각합·행렬식 ');
    var rL = api.readout('고윳값 ');

    api.slider({ id: ID + '-k1', label: '종 1 의 수용력 K₁', min: 100, max: 2000, step: 10, value: st.K1,
      format: function (v) { return v.toFixed(0) + ' 개체'; },
      onInput: function (v) { st.K1 = v; refresh(); } });
    api.slider({ id: ID + '-k2', label: '종 2 의 수용력 K₂', min: 100, max: 2000, step: 10, value: st.K2,
      format: function (v) { return v.toFixed(0) + ' 개체'; },
      onInput: function (v) { st.K2 = v; refresh(); } });
    api.slider({ id: ID + '-a12', label: '경쟁 계수 α₁₂ (종 2 → 종 1)', min: 0, max: 3, step: 0.05, value: st.a12,
      format: function (v) { return v.toFixed(2); },
      onInput: function (v) { st.a12 = v; refresh(); } });
    api.slider({ id: ID + '-a21', label: '경쟁 계수 α₂₁ (종 1 → 종 2)', min: 0, max: 3, step: 0.05, value: st.a21,
      format: function (v) { return v.toFixed(2); },
      onInput: function (v) { st.a21 = v; refresh(); } });
    api.slider({ id: ID + '-r1', label: '내적 증가율 r₁', min: 0.05, max: 1, step: 0.05, value: st.r1,
      format: function (v) { return v.toFixed(2) + ' /주'; },
      onInput: function (v) { st.r1 = v; refresh(); } });
    api.slider({ id: ID + '-r2', label: '내적 증가율 r₂', min: 0.05, max: 1, step: 0.05, value: st.r2,
      format: function (v) { return v.toFixed(2) + ' /주'; },
      onInput: function (v) { st.r2 = v; refresh(); } });

    var g = api.group();
    api.button('보기 좋은 초기점 세 곳에서 풀기', function () {
      var mx = axmax();
      runs = [[mx.x * 0.06, mx.y * 0.06], [mx.x * 0.86, mx.y * 0.10], [mx.x * 0.10, mx.y * 0.86]]
        .map(function (p) { return integrate(p[0], p[1]); });
      draw();
    }, { primary: true, parent: g });
    api.button('궤적 지우기', function () { runs = []; draw(); }, { parent: g });

    /* ── 좌표계 ── */
    var PA = null, PB = null, PC = null;
    function axmax() {
      return { x: Math.max(st.K1, st.K2 / Math.max(st.a21, 0.001)) * 1.08,
        y: Math.max(st.K2, st.K1 / Math.max(st.a12, 0.001)) * 1.08 };
    }

    function txt(s, x, y, o) {
      o = o || {};
      ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody;
      ctx.fillStyle = o.c || T.figInk; ctx.textAlign = o.a || 'left'; ctx.fillText(s, x, y);
    }
    function seg(x1, y1, x2, y2, c, w, d) {
      ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1;
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
    }
    function dot(x, y, r, fill, strokeC, lw) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832);
      ctx.fillStyle = fill; ctx.fill();
      if (strokeC) { ctx.strokeStyle = strokeC; ctx.lineWidth = lw || 1.6; ctx.stroke(); }
    }
    function head(x, y, dx, dy, c) {
      var d = Math.hypot(dx, dy); if (d < 1e-9) return;
      var ux = dx / d, uy = dy / d, s = 5;
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.lineTo(x - ux * s - uy * s * 0.6, y - uy * s + ux * s * 0.6);
      ctx.lineTo(x - ux * s + uy * s * 0.6, y - uy * s - ux * s * 0.6);
      ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    }
    function nicestep(m) {
      var raw = m / 4, p = Math.pow(10, Math.floor(Math.log10(raw))), q = raw / p;
      return (q >= 5 ? 5 : q >= 2 ? 2 : 1) * p;
    }

    function draw() {
      T = api.tokens();
      var w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var m = model(), mx = axmax();
      if (narrow) {
        var pah = Math.round((w - 72) * 0.78);
        PA = { L: 56, R: w - 16, T: 22, B: 22 + pah };
        PB = { L: 56, R: w - 16, T: 22 + pah + 62, B: 22 + pah + 180 };
        PC = { L: 56, R: w - 16, T: 22 + pah + 242, B: 22 + pah + 360 };
      } else {
        PA = { L: 56, R: w * 0.49, T: 22, B: h - 30 };
        PB = { L: w * 0.60, R: w - 16, T: 22, B: h * 0.47 };
        PC = { L: w * 0.60, R: w - 16, T: h * 0.60, B: h - 30 };
      }
      var ax = function (v) { return PA.L + v / mx.x * (PA.R - PA.L); };
      var ay = function (v) { return PA.B - v / mx.y * (PA.B - PA.T); };

      /* 벡터장 */
      var NX = 9, NY = 8;
      for (var i = 1; i <= NX; i++) {
        for (var j = 1; j <= NY; j++) {
          var n1 = mx.x * i / (NX + 1), n2 = mx.y * j / (NY + 1);
          var d1 = f1(n1, n2), d2 = f2(n1, n2);
          var sc = Math.hypot(d1 / (st.r1 * st.K1), d2 / (st.r2 * st.K2));
          if (sc < 1e-9) continue;
          var ux = (d1 / (st.r1 * st.K1)) / sc, uy = (d2 / (st.r2 * st.K2)) / sc;
          var x0 = ax(n1), y0 = ay(n2), len = 13;
          seg(x0, y0, x0 + ux * len, y0 - uy * len, T.figMuted, 1.1);
          head(x0 + ux * len, y0 - uy * len, ux, -uy, T.figMuted);
        }
      }
      /* 축 */
      seg(PA.L, PA.B, PA.R, PA.B, T.figInk, 1.4); seg(PA.L, PA.B, PA.L, PA.T, T.figInk, 1.4);
      var sx = nicestep(mx.x), sy = nicestep(mx.y);
      for (var v = 0; v <= mx.x; v += sx) {
        seg(ax(v), PA.B, ax(v), PA.B + 4, T.figInk, 1.1);
        txt(String(Math.round(v)), ax(v), PA.B + 16, { a: 'center', c: T.figMuted, z: 11 });
      }
      for (var v2 = sy; v2 <= mx.y; v2 += sy) {
        seg(PA.L - 4, ay(v2), PA.L, ay(v2), T.figInk, 1.1);
        txt(String(Math.round(v2)), PA.L - 6, ay(v2) + 4, { a: 'right', c: T.figMuted, z: 11 });
      }
      txt('종 1 의 밀도 N₁', (PA.L + PA.R) / 2, PA.B + 28, { a: 'center', z: 12 });
      txt('N₂', PA.L - 46, PA.T + 10, { z: 12 });

      /* 등사선 */
      seg(ax(st.K1), ay(0), ax(0), ay(st.K1 / Math.max(st.a12, 1e-6)), T.figBlue, 2.6);
      seg(ax(st.K2 / Math.max(st.a21, 1e-6)), ay(0), ax(0), ay(st.K2), T.figAmber, 2.6, [8, 5]);
      txt('종 1 의 등사선', PA.L + 8, PA.T + 14, { c: T.figBlue, z: 11, b: true });
      txt('종 2 의 등사선', PA.L + 8, PA.T + 30, { c: T.figAmber, z: 11, b: true });

      /* 궤적 */
      runs.forEach(function (r) {
        ctx.beginPath(); ctx.strokeStyle = T.figAccent; ctx.lineWidth = 2;
        r.pts.forEach(function (p, k) {
          var X = ax(p[0]), Y = ay(p[1]);
          if (k === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
        });
        ctx.stroke();
        dot(ax(r.pts[0][0]), ay(r.pts[0][1]), 4, T.figPaper, T.figAccent, 1.8);
        dot(ax(r.end[0]), ay(r.end[1]), 4.6, T.figAccent);
      });

      /* 평형점 */
      dot(ax(st.K1), ay(0), 5, m.ri2 > 0 ? T.figPaper : T.figInk, T.figInk, 2);
      dot(ax(0), ay(st.K2), 5, m.ri1 > 0 ? T.figPaper : T.figInk, T.figInk, 2);
      if (m.inside) {
        dot(ax(m.n1), ay(m.n2), 6, m.det > 0 ? T.figInk : T.figPaper, T.figInk, 2.2);
        txt('(' + m.n1.toFixed(0) + ', ' + m.n2.toFixed(0) + ')', ax(m.n1) + 9, ay(m.n2) - 8,
          { z: 11, b: true });
      }

      /* 오른쪽: 시간 변화 */
      function tsPanel(P, pick, c1, c2, title, unit) {
        seg(P.L, P.B, P.R, P.B, T.figInk, 1.4); seg(P.L, P.B, P.L, P.T, T.figInk, 1.4);
        txt(title, P.L, P.T - 6, { z: 12, b: true });
        if (!runs.length) {
          txt('상평면을 눌러 초기점을 고르면', P.L + 10, (P.T + P.B) / 2 - 8,
            { c: T.figMuted, z: 12 });
          txt('여기에 시간 변화가 그려진다', P.L + 10, (P.T + P.B) / 2 + 10,
            { c: T.figMuted, z: 12 });
          return;
        }
        var tm = 0, vm = 0;
        runs.forEach(function (r) {
          tm = Math.max(tm, r.tmax);
          r.ser.forEach(function (s) { vm = Math.max(vm, pick(s)[0], pick(s)[1]); });
        });
        vm = Math.max(vm, 1) * 1.1; tm = Math.max(tm, 1);
        var bx = function (t) { return P.L + t / tm * (P.R - P.L); };
        var by = function (v) { return P.B - v / vm * (P.B - P.T); };
        var sv = nicestep(vm);
        for (var v = sv; v <= vm; v += sv) {
          seg(P.L, by(v), P.R, by(v), T.rule, 1, [3, 4]);
          txt(String(Math.round(v)), P.L - 6, by(v) + 4, { a: 'right', c: T.figMuted, z: 11 });
        }
        var st2 = nicestep(tm);
        for (var t2 = 0; t2 <= tm; t2 += st2) {
          seg(bx(t2), P.B, bx(t2), P.B + 4, T.figInk, 1.1);
          txt(String(Math.round(t2)), bx(t2), P.B + 15, { a: 'center', c: T.figMuted, z: 11 });
        }
        [0, 1].forEach(function (which) {
          runs.forEach(function (r) {
            ctx.beginPath(); ctx.strokeStyle = which ? c2 : c1; ctx.lineWidth = 2;
            if (which) ctx.setLineDash([8, 5]);
            r.ser.forEach(function (s, k) {
              var X = bx(s[0]), Y = by(pick(s)[which]);
              if (k === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
            });
            ctx.stroke(); ctx.setLineDash([]);
          });
        });
        txt('시간 (주)', (P.L + P.R) / 2, P.B + 28, { a: 'center', z: 11, c: T.figMuted });
        txt(unit, P.R, P.T - 6, { a: 'right', z: 11, c: T.figMuted });
      }
      tsPanel(PB, function (s) { return [s[1], s[2]]; }, T.figBlue, T.figAmber,
        '밀도의 시간 변화', '실선 종 1 · 파선 종 2');
      /* 아래: 두 밀도의 합과 비 대신 각 종의 1인당 증가율 */
      (function () {
        var P = PC;
        seg(P.L, P.B, P.R, P.B, T.figInk, 1.4); seg(P.L, P.B, P.L, P.T, T.figInk, 1.4);
        txt('1인당 증가율의 시간 변화', P.L, P.T - 6, { z: 12, b: true });
        if (!runs.length) {
          txt('아직 궤적이 없다', P.L + 10, (P.T + P.B) / 2 + 4, { c: T.figMuted, z: 12 });
          return;
        }
        var tm = 0, lim = 0;
        runs.forEach(function (r) {
          tm = Math.max(tm, r.tmax);
          r.ser.forEach(function (s) {
            lim = Math.max(lim, Math.abs(s[1] > 1e-6 ? f1(s[1], s[2]) / s[1] : 0),
              Math.abs(s[2] > 1e-6 ? f2(s[1], s[2]) / s[2] : 0));
          });
        });
        lim = Math.max(lim, 0.01) * 1.15; tm = Math.max(tm, 1);
        var bx = function (t) { return P.L + t / tm * (P.R - P.L); };
        var by = function (v) { return (P.T + P.B) / 2 - v / lim * (P.B - P.T) / 2; };
        seg(P.L, by(0), P.R, by(0), T.rule, 1.2, [4, 4]);
        txt('0', P.L - 6, by(0) + 4, { a: 'right', c: T.figMuted, z: 11 });
        txt(lim.toFixed(2), P.L - 6, by(lim) + 10, { a: 'right', c: T.figMuted, z: 11 });
        txt('−' + lim.toFixed(2), P.L - 6, by(-lim) - 2, { a: 'right', c: T.figMuted, z: 11 });
        [0, 1].forEach(function (which) {
          runs.forEach(function (r) {
            ctx.beginPath(); ctx.strokeStyle = which ? T.figAmber : T.figBlue; ctx.lineWidth = 2;
            if (which) ctx.setLineDash([8, 5]);
            var pen = false;
            r.ser.forEach(function (s) {
              var n = which ? s[2] : s[1];
              if (n <= 1e-6) { pen = false; return; }   /* 사라진 종은 1인당 값이 뜻을 잃는다 */
              var X = bx(s[0]), Y = by((which ? f2(s[1], s[2]) : f1(s[1], s[2])) / n);
              if (!pen) { ctx.moveTo(X, Y); pen = true; } else ctx.lineTo(X, Y);
            });
            ctx.stroke(); ctx.setLineDash([]);
          });
        });
        txt('시간 (주)', (P.L + P.R) / 2, P.B + 28, { a: 'center', z: 11, c: T.figMuted });
        txt('(/주)', P.R, P.T - 6, { a: 'right', z: 11, c: T.figMuted });
      })();
    }

    /* 상평면 누르기 */
    cv.canvas.addEventListener('pointerdown', function (e) {
      if (!PA) return;
      var rct = cv.canvas.getBoundingClientRect();
      var x = e.clientX - rct.left, y = e.clientY - rct.top;
      if (x < PA.L - 6 || x > PA.R + 6 || y < PA.T - 6 || y > PA.B + 6) return;
      var mx = axmax();
      var n1 = Math.max(0.5, (x - PA.L) / (PA.R - PA.L) * mx.x);
      var n2 = Math.max(0.5, (PA.B - y) / (PA.B - PA.T) * mx.y);
      if (runs.length >= 3) runs.shift();
      runs.push(integrate(n1, n2));
      draw();
    });

    function refresh() {
      runs = [];
      var m = model();
      rOut.set(m.out);
      rInv.set('종 1 ' + m.ri1.toFixed(3) + ' · 종 2 ' + m.ri2.toFixed(3) + ' /주');
      rEq.set(m.inside ? '(' + m.n1.toFixed(0) + ', ' + m.n2.toFixed(0) + ')'
        : '1사분면 밖(교점 없음)');
      if (m.inside) {
        rJ.set('τ = ' + m.tau.toFixed(4) + ' · Δ = ' + m.det.toFixed(5)
          + ' (α₁₂α₂₁ = ' + (st.a12 * st.a21).toFixed(2) + ')');
        rL.set(m.l1.toFixed(4) + ' , ' + m.l2.toFixed(4) + ' /주  (판별식 '
          + m.disc.toFixed(5) + ' ≥ 0 → 늘 실수)');
      } else {
        rJ.set('공존 평형이 없어 판정 대상이 아니다');
        rL.set('–');
      }
      draw();
    }
    api.onResize(draw); api.onTheme(draw);
    refresh();
  }
});
