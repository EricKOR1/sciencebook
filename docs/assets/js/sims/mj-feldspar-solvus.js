/* minpet-2 광물의 화학과 결정 화학: 고용체의 혼합 자유 에너지와 솔버스
   — ΔG(혼합) 곡선의 수평 공통 접선(솔버스 조성)과 변곡점(스피노달 조성), 그리고 T–x 평면의 두 곡선 */
Sims.register('mj-feldspar-solvus', {
  title: '고용체의 솔버스와 스피노달 — 자리 수가 섞임의 폭을 바꾼다',
  caption: '상호작용 변수 W, 온도 T, 화학식 1 mol당 섞이는 자리 수 n을 바꿔 보자. 왼쪽은 ΔG(혼합) = Wx(1−x) + nRT[x ln x + (1−x) ln(1−x)]이다. 대칭 모형이므로 공통 접선은 수평이고, 그 접점(●)이 솔버스 조성, 곡률이 0이 되는 점(네모)이 스피노달 조성이다. 오른쪽 T–x 평면에서 실선이 솔버스, 점선이 스피노달이며 가로 점선이 지금의 T다. 두 곡선은 꼭대기 (x = 0.5, T_c = W/2nR)에서 만난다. W를 0으로 내리면 간극이 사라지고(이상 고용체), n을 2로 올리면 같은 W에서도 임계 온도가 반으로 줄어 훨씬 넓게 섞인다. 솔버스와 스피노달 사이는 핵생성–성장, 스피노달 안쪽은 스피노달 분해로 갈라진다. 실제 알칼리 장석의 솔버스는 대칭이 아니고 압력·Al/Si 질서도에 따라 달라지므로, 이 대칭 모형은 "왜 갈라서는가"와 크기의 어림을 주는 틀이다.',
  init: function (api) {
    var R = 8.314;
    var st = { W: 15.35, T: 773, n: 1 };
    function cel(k) { var c = k - 273; return (c < 0 ? '\u2212' : '') + Math.abs(c).toFixed(0) + ' ℃'; }

    function k() { return st.W * 1000 / (st.n * R * st.T); }           // W/(nRT)
    function Tc() { return st.W * 1000 / (2 * st.n * R); }
    function dG(x) {
      if (x <= 0 || x >= 1) return 0;
      return st.W * 1000 * x * (1 - x) + st.n * R * st.T * (x * Math.log(x) + (1 - x) * Math.log(1 - x));
    }
    /* 솔버스: ln((1−x)/x) = κ(1−2x) 의 0.5 가 아닌 작은 근 */
    function solvusX(kap) {
      if (kap <= 2 + 1e-9) return null;
      var f = function (x) { return Math.log((1 - x) / x) - kap * (1 - 2 * x); };
      var lo = 1e-14, hi = 0.5 - 1e-9;                 // f(lo) > 0, f(0.5−) < 0
      for (var i = 0; i < 300; i++) { var m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
      return (lo + hi) / 2;
    }
    /* 스피노달: x(1−x) = 1/(2κ) */
    function spinX(kap) {
      if (kap <= 2 + 1e-9) return null;
      return (1 - Math.sqrt(1 - 2 / kap)) / 2;
    }
    /* 주어진 조성에서 솔버스·스피노달 온도 */
    function Tsolvus(x) { return st.W * 1000 * (1 - 2 * x) / (st.n * R * Math.log((1 - x) / x)); }
    function Tspin(x) { return 2 * st.W * 1000 * x * (1 - x) / (st.n * R); }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.65 : 0.58; },
      label: '왼쪽 혼합 자유 에너지 곡선과 공통 접선, 오른쪽 온도–조성 평면의 솔버스와 스피노달'
    });
    var ctx = cv.ctx;
    var rTc = api.readout('임계 온도 T_c ');
    var rSol = api.readout('솔버스 조성 ');
    var rSpin = api.readout('스피노달 조성 ');
    var rState = api.readout('상태 ');

    var sW = api.slider({
      id: 'mj-feldspar-solvus-w', label: '상호작용 변수 W', min: 0, max: 40, step: 0.05, value: st.W,
      format: function (v) { return v.toFixed(2) + ' kJ/mol'; },
      onInput: function (v) { st.W = v; draw(); }
    });
    var sT = api.slider({
      id: 'mj-feldspar-solvus-t', label: '온도 T', min: 300, max: 1200, step: 1, value: st.T,
      format: function (v) { return v.toFixed(0) + ' K (' + cel(v) + ')'; },
      onInput: function (v) { st.T = v; draw(); }
    });
    var gb = api.group();
    var bN1 = api.button('자리 1개 — 장석의 A 자리', function () { st.n = 1; mark(); draw(); }, { parent: gb, toggle: true });
    var bN2 = api.button('자리 2개 — 감람석의 M 자리', function () { st.n = 2; mark(); draw(); }, { parent: gb, toggle: true });
    var gb2 = api.group();
    api.button('W = 0 (이상 고용체)', function () { sW.set(0); draw(); }, { parent: gb2 });
    api.button('처음 값으로', function () { sW.set(15.35); sT.set(773); st.n = 1; mark(); draw(); }, { parent: gb2 });

    function mark() {
      bN1.setAttribute('aria-pressed', st.n === 1 ? 'true' : 'false');
      bN2.setAttribute('aria-pressed', st.n === 2 ? 'true' : 'false');
    }

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        var ph = (h - 2 * 76) / 2;
        return [{ x: 62, y: 24, w: w - 78, h: ph }, { x: 62, y: 24 + ph + 76, w: w - 78, h: ph }];
      }
      var pw = (w - 62 - 16 - 78) / 2;
      return [{ x: 62, y: 24, w: pw, h: h - 76 }, { x: 62 + pw + 78, y: 24, w: pw, h: h - 76 }];
    }

    function axes(T, r, xr, yr, xt, yt, xl, yl, title, fy) {
      ctx.fillStyle = T.figPanel; ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(r.x, r.y, r.w, r.h);
      var X = function (v) { return r.x + (v - xr[0]) / (xr[1] - xr[0]) * r.w; };
      var Y = function (v) { return r.y + r.h - (v - yr[0]) / (yr[1] - yr[0]) * r.h; };
      ctx.setLineDash([2, 4]); ctx.strokeStyle = T.figLine;
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), r.y); ctx.lineTo(X(v), r.y + r.h); ctx.stroke(); });
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(r.x, Y(v)); ctx.lineTo(r.x + r.w, Y(v)); ctx.stroke(); });
      ctx.setLineDash([]);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      xt.forEach(function (v) { ctx.fillText(v.toFixed(1), X(v), r.y + r.h + 3); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      yt.forEach(function (v) { ctx.fillText(fy(v), r.x - 5, Y(v)); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(xl, r.x + r.w / 2, r.y + r.h + 19);
      ctx.save(); ctx.translate(r.x - 46, r.y + r.h / 2); ctx.rotate(-Math.PI / 2);
      ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText(title, r.x, r.y - 5);
      return { X: X, Y: Y };
    }
    function clipIn(r) { ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); }
    function label(T, s, x, y, col, align) {
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle';
      var w = ctx.measureText(s).width;
      var x0 = align === 'right' ? x - w : (align === 'center' ? x - w / 2 : x);
      ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.85; ctx.fillRect(x0 - 2, y - 7, w + 4, 14);
      ctx.globalAlpha = 1; ctx.fillStyle = col; ctx.fillText(s, x, y);
    }
    function dot(A, x, y, col, square) {
      var px = A.X(x), py = A.Y(y);
      ctx.lineWidth = 2; ctx.strokeStyle = col;
      if (square) {
        ctx.fillStyle = api.tokens().figPanel;
        ctx.fillRect(px - 4.5, py - 4.5, 9, 9); ctx.strokeRect(px - 4.5, py - 4.5, 9, 9);
      } else {
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(px, py, 4.8, 0, 7); ctx.fill();
      }
    }

    function draw() {
      var T = api.tokens(), L = layout(), kap = k(), tc = Tc();
      /* 읽을거리는 T_c 를 정수 K 로 보여 준다. 간극이 있는지도 그 값으로 가린다
         (기본 W = 15.35 kJ/mol 이면 T_c = 923.1 K — 본문 표의 923 K '간극 없음'과 맞춘다) */
      var gap = st.W > 0 && st.T < Math.round(tc);
      var xs = gap ? solvusX(kap) : null, xp = gap ? spinX(kap) : null;
      ctx.clearRect(0, 0, cv.w, cv.h);
      var xt = [0, 0.2, 0.4, 0.6, 0.8, 1];

      /* ① ΔG(혼합) 곡선 */
      var lo = 0, hi = 0;
      for (var i = 1; i < 200; i++) { var v = dG(i / 200); if (v < lo) lo = v; if (v > hi) hi = v; }
      var span = Math.max(hi - lo, 100);
      var step = 500;
      [10, 20, 50, 100, 200, 500, 1000, 2000, 5000].forEach(function (c) { if (span / c > 3.2) step = c; });
      var gmin = Math.floor((lo - span * 0.12) / step) * step;
      var gmax = Math.ceil((hi + span * 0.12) / step) * step;
      var gyt = [];
      for (var g0 = gmin; g0 <= gmax + 1e-6; g0 += step) gyt.push(g0);
      var A = axes(T, L[0], [0, 1], [gmin, gmax], xt, gyt,
        'K가 많은 성분의 몰 분율 x', 'ΔG(혼합)  (J/mol)', '① 혼합 자유 에너지 곡선',
        function (v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(0); });
      clipIn(L[0]);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(L[0].x, A.Y(0)); ctx.lineTo(L[0].x + L[0].w, A.Y(0)); ctx.stroke();
      if (xs !== null) {                       /* 수평 공통 접선 */
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.setLineDash([7, 5]);
        ctx.beginPath(); ctx.moveTo(A.X(xs), A.Y(dG(xs))); ctx.lineTo(A.X(1 - xs), A.Y(dG(xs))); ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.4; ctx.beginPath();
      for (var j = 1; j <= 399; j++) {
        var x = j / 400, py = A.Y(dG(x));
        if (j === 1) ctx.moveTo(A.X(x), py); else ctx.lineTo(A.X(x), py);
      }
      ctx.stroke();
      if (xs !== null) {
        dot(A, xs, dG(xs), T.figRed); dot(A, 1 - xs, dG(xs), T.figRed);
        dot(A, xp, dG(xp), T.figBlue, true); dot(A, 1 - xp, dG(xp), T.figBlue, true);
        label(T, '● 솔버스 조성', A.X(0.5), A.Y(dG(xs)) + 16, T.figRed, 'center');
        label(T, '네모 = 스피노달', A.X(0.5), A.Y(dG(0.5)) - 14, T.figBlue, 'center');
      } else {
        label(T, '간극 없음 — 어느 조성에서나 하나의 상', A.X(0.5), A.Y((gmin + gmax) / 2), T.figMuted, 'center');
      }
      ctx.restore();

      /* ② T–x 평면 */
      var tmax = Math.max(200, Math.ceil(Math.max(tc * 1.25, st.T * 1.1) / 100) * 100);
      var tyt = []; var tstep = tmax > 1600 ? 400 : (tmax > 800 ? 200 : 100);
      for (var t0 = 0; t0 <= tmax + 1e-6; t0 += tstep) tyt.push(t0);
      var B = axes(T, L[1], [0, 1], [0, tmax], xt, tyt,
        'K가 많은 성분의 몰 분율 x', '온도 (K)', '② 솔버스(실선)와 스피노달(점선)',
        function (v) { return v.toFixed(0); });
      clipIn(L[1]);
      if (st.W > 0) {
        /* 솔버스 */
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.4; ctx.beginPath();
        var first = true, xx, tt;
        for (var m = 1; m <= 499; m++) {
          xx = m / 1000;                                   // 0.001 … 0.499
          tt = Tsolvus(xx);
          if (first) { ctx.moveTo(B.X(xx), B.Y(tt)); first = false; } else ctx.lineTo(B.X(xx), B.Y(tt));
        }
        ctx.lineTo(B.X(0.5), B.Y(tc));
        for (var m2 = 499; m2 >= 1; m2--) { xx = m2 / 1000; ctx.lineTo(B.X(1 - xx), B.Y(Tsolvus(xx))); }
        ctx.stroke();
        /* 스피노달 */
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.setLineDash([7, 5]); ctx.beginPath();
        for (var p = 0; p <= 200; p++) {
          var xv = p / 200;
          if (p === 0) ctx.moveTo(B.X(xv), B.Y(Tspin(xv))); else ctx.lineTo(B.X(xv), B.Y(Tspin(xv)));
        }
        ctx.stroke(); ctx.setLineDash([]);
        /* 임계점 */
        dot(B, 0.5, tc, T.figRed);
        label(T, 'T_c = W/2nR = ' + tc.toFixed(0) + ' K', B.X(0.5), B.Y(tc) - 14, T.figRed, 'center');
      } else {
        label(T, 'W = 0 — 혼화 간극이 없다', B.X(0.5), B.Y(tmax * 0.5), T.figMuted, 'center');
      }
      /* 지금의 온도 */
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.8; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(L[1].x, B.Y(st.T)); ctx.lineTo(L[1].x + L[1].w, B.Y(st.T)); ctx.stroke();
      ctx.setLineDash([]);
      label(T, 'T = ' + st.T.toFixed(0) + ' K', L[1].x + L[1].w - 4, B.Y(st.T) - 12, T.figAmber, 'right');
      if (xs !== null) {
        dot(B, xs, st.T, T.figInk); dot(B, 1 - xs, st.T, T.figInk);
        dot(B, xp, st.T, T.figBlue, true); dot(B, 1 - xp, st.T, T.figBlue, true);
      }
      ctx.restore();

      rTc.set(tc.toFixed(0) + ' K (' + cel(tc) + '), 자리 수 n = ' + st.n);
      if (xs === null) {
        rSol.set('없음 (T ≥ T_c)');
        rSpin.set('없음');
        rState.set('어느 조성에서나 하나의 상으로 섞인다');
      } else {
        rSol.set(xs.toFixed(3) + ' / ' + (1 - xs).toFixed(3));
        rSpin.set(xp.toFixed(3) + ' ~ ' + (1 - xp).toFixed(3));
        rState.set('두 조성으로 갈라선다 — 사이는 핵생성–성장, 안쪽은 스피노달 분해');
      }
    }

    mark();
    api.onResize(draw);
    api.onTheme(draw);
    draw();
  }
});
