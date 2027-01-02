/* 생태학 3 생활사와 행동 생태: 한계값 정리의 접선 작도 실험대 — 이동 시간과 이득 곡선을 바꾸며 접점·평균 섭취율을 읽고, 패치가 두 종류일 때 두 접선이 평행해지는 것을 본다 */
Sims.register('mj-marginal-value-tangent', {
  title: '한계값 정리 — 접선 작도 실험대',
  caption: '누적 이득을 g(t) = a t / (b + t) 로 두고 이동 시간 τ 와 a, b 를 바꿔 본다. 위 칸에서 점 (−τ, 0) 에서 곡선에 그은 접선의 접점이 최적 체류 시간 t*, 접선의 기울기가 서식지 전체의 평균 섭취율 R* 다. ' +
    '아래 왼쪽 칸의 R(t) = g(t)/(τ + t) 곡선이 같은 t* 에서 최대가 되는지 견주고, 읽은 값을 「이 값 기록」으로 오른쪽 칸에 쌓아 이론값 √(bτ) 선 위에 놓이는지 확인한다(기록은 빈 칸에서 시작한다). ' +
    '「패치가 두 종류」를 켜면 두 곡선에 기울기가 같은 접선 두 개가 그어진다 — 떠나는 기준이 하나뿐이어서 두 접선은 늘 평행하고, 좋은 패치에 더 오래 머무는 결과가 그 하나의 조건에서 따라 나온다. ' +
    '모형의 가정: 패치 안의 이득은 매끄럽게 포화하고, 이동 시간과 패치 질을 미리 알며, 통화는 단위 시간당 섭취량 하나뿐이다(포식 위험이나 영양 균형은 넣지 않았다).',
  init: function (api) {
    var st = { tau: 4, a: 45, b: 6, a2: 25, b2: 3, two: false };
    var rec = [];
    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 2.05 : 0.80; },
      label: '위: 누적 이득 곡선과 접선 작도. 아래 왼쪽: 평균 섭취율 곡선 또는 순간 섭취율 곡선. 아래 오른쪽: 기록한 이동 시간과 최적 체류 시간'
    });
    var ctx = cv.ctx;
    var rT = api.readout('최적 체류 시간 '), rR = api.readout('평균 섭취율 R* '),
        rTh = api.readout('이론값 √(bτ) '), rG = api.readout('떠날 때의 순간 섭취율 ');

    var g1 = api.group();
    var sTau = api.slider({ parent: g1, id: 'mj-marginal-value-tangent-tau', label: '이동 시간 τ', min: 0, max: 12, step: 0.1, value: st.tau,
      format: function (v) { return v.toFixed(1) + ' 분'; }, onInput: function (v) { st.tau = v; draw(); } });
    api.slider({ parent: g1, id: 'mj-marginal-value-tangent-a', label: '패치 1 의 최대 이득 a', min: 10, max: 60, step: 1, value: st.a,
      format: function (v) { return v.toFixed(0) + ' 개'; }, onInput: function (v) { st.a = v; draw(); } });
    api.slider({ parent: g1, id: 'mj-marginal-value-tangent-b', label: '패치 1 의 반포화 시간 b', min: 1, max: 10, step: 0.1, value: st.b,
      format: function (v) { return v.toFixed(1) + ' 분'; }, onInput: function (v) { st.b = v; draw(); } });
    var g2 = api.group();
    g2.style.display = 'none';
    api.slider({ parent: g2, id: 'mj-marginal-value-tangent-a2', label: '패치 2 의 최대 이득', min: 10, max: 60, step: 1, value: st.a2,
      format: function (v) { return v.toFixed(0) + ' 개'; }, onInput: function (v) { st.a2 = v; draw(); } });
    api.slider({ parent: g2, id: 'mj-marginal-value-tangent-b2', label: '패치 2 의 반포화 시간', min: 1, max: 10, step: 0.1, value: st.b2,
      format: function (v) { return v.toFixed(1) + ' 분'; }, onInput: function (v) { st.b2 = v; draw(); } });
    var g3 = api.group();
    var bTwo = api.button('패치가 두 종류', function (b) {
      st.two = !st.two; b.setAttribute('aria-pressed', String(st.two));
      g2.style.display = st.two ? '' : 'none'; draw();
    }, { toggle: true, pressed: false, parent: g3 });
    api.button('이 값 기록', function () {
      var s = solve();
      rec.push({ tau: st.tau, b: st.b, t1: s.t1, t2: st.two ? s.t2 : null });
      if (rec.length > 40) rec.shift();
      draw();
    }, { parent: g3 });
    api.button('기록 지우기', function () { rec.length = 0; draw(); }, { parent: g3 });

    /* ── 계산 ── */
    function gv(t, a, b) { return a * t / (b + t); }
    function gp(t, a, b) { return a * b / ((b + t) * (b + t)); }
    function solve() {
      var tau = st.tau;
      if (!st.two) {
        var t1 = Math.sqrt(st.b * tau);
        var R = tau + t1 > 0 ? gv(t1, st.a, st.b) / (tau + t1) : st.a / st.b;
        return { t1: t1, t2: null, R: R };
      }
      /* 되풀이 계산: t_i = √(a_i b_i / R) − b_i.
         R 은 0 보다 크고 두 패치의 처음 순간 섭취율 가운데 큰 값(mmax)을 넘지 않는다 —
         그 범위를 벗어나면 √(a b / R) 가 발산해 NaN 이 되므로 해마다 가둔다. */
      var mmax = Math.max(st.a / st.b, st.a2 / st.b2);
      var R2 = mmax * 0.5;
      var u1 = 0, u2 = 0;
      for (var i = 0; i < 400; i++) {
        u1 = Math.max(0, Math.sqrt(st.a * st.b / R2) - st.b);
        u2 = Math.max(0, Math.sqrt(st.a2 * st.b2 / R2) - st.b2);
        var den = 2 * tau + u1 + u2;
        var Rn = den > 0 ? (gv(u1, st.a, st.b) + gv(u2, st.a2, st.b2)) / den : mmax;
        R2 = Math.min(mmax, Math.max(1e-6, Rn));
      }
      return { t1: u1, t2: u2, R: R2 };
    }

    /* ── 그리기 ── */
    var XMAX = 12.5, XMIN = -12.5;
    function proj(x0, y0, x1, y1, xa, xb, ya, yb) {
      return {
        X: function (v) { return x0 + (v - xa) / (xb - xa) * (x1 - x0); },
        Y: function (v) { return y0 + (v - ya) / (yb - ya) * (y1 - y0); }
      };
    }
    function frame(T, p, xa, xb, ya, yb, xlab, ylab, title, xoff) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(p.X(xa), p.Y(ya)); ctx.lineTo(p.X(xb), p.Y(ya));
      ctx.moveTo(p.X(xa), p.Y(ya)); ctx.lineTo(p.X(xa), p.Y(yb)); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.textAlign = 'center'; ctx.fillText(xlab, (p.X(xa) + p.X(xb)) / 2, p.Y(ya) + (xoff || 30));
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody;
      ctx.fillText(title, p.X(xa), p.Y(yb) - 6);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.fillText(ylab, p.X(xa) - 4, p.Y(yb) - 25);
    }
    function ticks(T, p, xs, ys, fx, fy) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted;
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      xs.forEach(function (v) {
        ctx.beginPath(); ctx.moveTo(p.X(v), p.Y(ys[0])); ctx.lineTo(p.X(v), p.Y(ys[0]) + 4); ctx.stroke();
        ctx.fillText(fx(v), p.X(v), p.Y(ys[0]) + 16);
      });
      ctx.textAlign = 'right';
      ys.forEach(function (v) {
        ctx.beginPath(); ctx.moveTo(p.X(xs[0]) - 4, p.Y(v)); ctx.lineTo(p.X(xs[0]), p.Y(v)); ctx.stroke();
        ctx.fillText(fy(v), p.X(xs[0]) - 6, p.Y(v) + 4);
      });
    }
    function curve(p, fn, xa, xb, col, w, dash) {
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      for (var i = 0; i <= 200; i++) {
        var x = xa + (xb - xa) * i / 200, y = fn(x);
        if (i === 0) ctx.moveTo(p.X(x), p.Y(y)); else ctx.lineTo(p.X(x), p.Y(y));
      }
      ctx.stroke(); ctx.restore();
    }
    function dot(p, x, y, col, T, r) {
      ctx.beginPath(); ctx.arc(p.X(x), p.Y(y), r || 4.5, 0, 6.2832);
      ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.6; ctx.stroke();
    }
    function dash(T, x1, y1, x2, y2, col) {
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = col || T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
    }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, W, H);
      var narrow = W < 560;
      var s = solve();
      var corner = st.two && (s.t1 <= 1e-6 || s.t2 <= 1e-6);   // 한 패치가 처음부터 R* 아래라 들를 가치가 없는 경우
      var gmax = Math.max(gv(XMAX, st.a, st.b), st.two ? gv(XMAX, st.a2, st.b2) : 0);
      var ymax = Math.ceil(gmax / 5) * 5;

      /* 위 칸: 접선 작도 */
      var topH = narrow ? H * 0.42 : H * 0.54;
      var p1 = proj(56, topH - 52, W - 14, 48, XMIN, XMAX, 0, ymax);
      frame(T, p1, XMIN, XMAX, 0, ymax, '← 이동 시간 τ (분)      패치 체류 시간 t (분) →',
            '누적 이득 g (개)', '접선 작도', 46);
      ctx.save(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(p1.X(0), p1.Y(0)); ctx.lineTo(p1.X(0), p1.Y(ymax)); ctx.stroke(); ctx.restore();
      var xt = [-12, -8, -4, 0, 4, 8, 12];
      ticks(T, p1, xt, [0, ymax / 2, ymax], function (v) { return String(Math.abs(v)); },
            function (v) { return v.toFixed(0); });
      curve(p1, function (t) { return gv(t, st.a, st.b); }, 0, XMAX, T.figAccent, 2.4);
      if (st.two) curve(p1, function (t) { return gv(t, st.a2, st.b2); }, 0, XMAX, T.figViolet, 2.2, [7, 4]);

      function tangent(t0, a, b, col, lab, ali) {
        var g0 = gv(t0, a, b), sl = gp(t0, a, b);
        var xA, xB;
        if (st.two) { xA = Math.max(0, t0 - 2.2); xB = Math.min(XMAX, t0 + 2.8); }
        else { xA = -st.tau; xB = Math.min(XMAX, t0 + (ymax - g0) / Math.max(sl, 1e-6)); }
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(p1.X(xA), p1.Y(g0 + sl * (xA - t0)));
        ctx.lineTo(p1.X(xB), p1.Y(g0 + sl * (xB - t0))); ctx.stroke(); ctx.restore();
        dash(T, p1.X(t0), p1.Y(g0), p1.X(t0), p1.Y(0));
        dot(p1, t0, g0, col, T, 5);
        ctx.fillStyle = col; ctx.font = 'bold 11px ' + T.fontBody;
        ctx.textAlign = ali === 1 ? 'left' : (ali === -1 ? 'right' : 'center');
        ctx.fillText(lab, p1.X(t0) + (ali || 0) * 6, p1.Y(0) + 30);
      }
      if (st.two) {
        tangent(s.t1, st.a, st.b, T.figBlue, 't₁* = ' + s.t1.toFixed(2) + '분', 1);
        tangent(s.t2, st.a2, st.b2, T.figViolet, 't₂* = ' + s.t2.toFixed(2) + '분', -1);
        ctx.fillStyle = T.figInk; ctx.font = 'bold 11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(corner ? '한쪽은 들를 가치가 없다' : '두 접선이 평행하다', p1.X(XMIN) + 6, p1.Y(ymax) + 26);
        ctx.fillText('R* = ' + s.R.toFixed(2) + ' 개/분', p1.X(XMIN) + 6, p1.Y(ymax) + 42);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
        ctx.fillText(corner ? '처음부터 순간 섭취율이 R* 아래다' : '기준은 패치 유형과 무관', p1.X(XMIN) + 6, p1.Y(ymax) + 58);
      } else {
        tangent(s.t1, st.a, st.b, T.figBlue, 't* = ' + s.t1.toFixed(2) + '분');
        dot(p1, -st.tau, 0, T.figBlue, T, 4.5);
        ctx.fillStyle = T.figBlue; ctx.font = 'bold 11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('(−τ, 0)', p1.X(-st.tau), p1.Y(0) - 10);
        ctx.fillStyle = T.figInk; ctx.textAlign = 'right';
        ctx.textAlign = 'left';
        ctx.fillText('접선 기울기 = R*', p1.X(XMIN) + 6, p1.Y(ymax) + 26);
        ctx.fillText('= ' + s.R.toFixed(2) + ' 개/분', p1.X(XMIN) + 6, p1.Y(ymax) + 42);
      }

      /* 아래 두 칸 */
      var by0 = narrow ? H * 0.46 : H * 0.58;
      var bw = narrow ? W : (W - 30) / 2;
      var bh = narrow ? (H - by0) / 2 : H - by0;
      var L = { x0: 56, x1: narrow ? W - 14 : 56 + bw - 40, y0: by0 + bh - 42, y1: by0 + 28 };
      var Rx = narrow ? { x0: 56, x1: W - 14, y0: H - 42, y1: by0 + bh + 28 }
                      : { x0: 56 + bw + 30, x1: W - 14, y0: by0 + bh - 42, y1: by0 + 28 };

      if (!st.two) {
        var Rfn = function (t) { return (st.tau + t) > 0 ? gv(t, st.a, st.b) / (st.tau + t) : st.a / st.b; };
        var rmax = Math.max(0.2, Math.ceil(Rfn(s.t1) * 1.25 * 10) / 10);
        var p2 = proj(L.x0, L.y0, L.x1, L.y1, 0, XMAX, 0, rmax);
        frame(T, p2, 0, XMAX, 0, rmax, '패치 체류 시간 t (분)', '평균 섭취율 (개/분)', '평균 섭취율 R(t) = g(t)/(τ+t)');
        ticks(T, p2, [0, 4, 8, 12], [0, rmax / 2, rmax], function (v) { return String(v); },
              function (v) { return v.toFixed(1); });
        curve(p2, Rfn, 0.001, XMAX, T.figGreen, 2.2);
        dash(T, p2.X(s.t1), p2.Y(0), p2.X(s.t1), p2.Y(Rfn(s.t1)));
        dash(T, p2.X(0), p2.Y(s.R), p2.X(XMAX), p2.Y(s.R));
        dot(p2, s.t1, Rfn(s.t1), T.figGreen, T, 5);
        ctx.fillStyle = T.figInk; ctx.font = 'bold 11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('최댓값도 같은 t* 에서', p2.X(s.t1) + 8, p2.Y(Rfn(s.t1)) - 8);
      } else {
        var m1 = function (t) { return gp(t, st.a, st.b); }, m2 = function (t) { return gp(t, st.a2, st.b2); };
        var mmax = Math.max(m1(0), m2(0));
        var p2b = proj(L.x0, L.y0, L.x1, L.y1, 0, XMAX, 0, mmax);
        frame(T, p2b, 0, XMAX, 0, mmax, '패치 체류 시간 t (분)', '순간 섭취율 (개/분)', '순간 섭취율이 R* 로 떨어질 때 떠난다');
        ticks(T, p2b, [0, 4, 8, 12], [0, mmax / 2, mmax], function (v) { return String(v); },
              function (v) { return v.toFixed(1); });
        curve(p2b, m1, 0, XMAX, T.figBlue, 2.2);
        curve(p2b, m2, 0, XMAX, T.figViolet, 2.2, [7, 4]);
        dash(T, p2b.X(0), p2b.Y(s.R), p2b.X(XMAX), p2b.Y(s.R), T.figInk);
        dot(p2b, s.t1, m1(s.t1), T.figBlue, T, 5);
        dot(p2b, s.t2, m2(s.t2), T.figViolet, T, 5);
        ctx.fillStyle = T.figInk; ctx.font = 'bold 11px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText('R* = ' + s.R.toFixed(2), p2b.X(XMAX), p2b.Y(s.R) - 7);
      }

      /* 기록 칸 */
      var p3 = proj(Rx.x0, Rx.y0, Rx.x1, Rx.y1, 0, 12, 0, 12);
      frame(T, p3, 0, 12, 0, 12, '이동 시간 τ (분)', '최적 체류 시간 (분)', '기록');
      ticks(T, p3, [0, 4, 8, 12], [0, 4, 8, 12], function (v) { return String(v); },
            function (v) { return String(v); });
      curve(p3, function (x) { return Math.min(12, Math.sqrt(st.b * x)); }, 0, 12, T.figMuted, 1.6, [5, 4]);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('점선: 이론 √(bτ)', p3.X(0.4), p3.Y(11.2));
      if (!rec.length) {
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.textAlign = 'left';
        ctx.fillText('「이 값 기록」을 누르면', p3.X(0.4), p3.Y(9.5));
        ctx.fillText('점이 쌓인다', p3.X(0.4), p3.Y(8.3));
      }
      rec.forEach(function (r) {
        if (r.t1 <= 12) dot(p3, Math.min(12, r.tau), r.t1, T.figBlue, T, 4);
        if (r.t2 !== null && r.t2 <= 12) dot(p3, Math.min(12, r.tau), r.t2, T.figViolet, T, 4);
      });

      /* 읽기 값 */
      if (st.two) {
        rT.set('t₁* ' + s.t1.toFixed(2) + ' 분 / t₂* ' + s.t2.toFixed(2) + ' 분');
        rTh.set('두 패치 모드에서는 쓰지 않는다');
        rG.set(corner ? s.R.toFixed(3) + ' 개/분 — 체류 시간이 0 인 패치는 들르지 않는다'
                      : '두 패치 모두 ' + s.R.toFixed(3) + ' 개/분 (같다)');
      } else {
        rT.set(s.t1.toFixed(3) + ' 분');
        rTh.set(Math.sqrt(st.b * st.tau).toFixed(3) + ' 분');
        rG.set(gp(s.t1, st.a, st.b).toFixed(3) + ' 개/분');
      }
      rR.set(s.R.toFixed(3) + ' 개/분');
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  }
});
