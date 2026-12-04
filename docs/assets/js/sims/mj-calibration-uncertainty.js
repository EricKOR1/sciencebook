/* achem-1 분석 과정과 측정 자료의 통계 처리: 검정 곡선의 최소 제곱 직선과 95 % 신뢰띠, 미지 시료 농도 x0와 s_x의 세 항 */
Sims.register('mj-calibration-uncertainty', {
  title: '검정 곡선 탐색기 — 미지 시료 농도의 불확도 s_x는 어디서 오나',
  caption: '처음 화면은 예제 14의 철 자료(고정)이다: m = 0.20112, b = 0.00188, s_y = 0.00387, x0 = 2.270 ± 0.039 mg/L(95 %). 슬라이더를 움직이면 참직선 y = 0.200x + 0.002에 정규 잡음(표준 편차 s_y)을 더한 모의 자료로 바뀌고, ‘새 잡음 뽑기’를 누를 때마다 같은 조건의 다른 자료가 뽑혀 x0가 흔들린다(축 아래 회색 눈금이 지난 x0들, 초록 삼각형이 참농도). 미지 시료 반복 수 k를 늘리면 1/k 막대가, 표준 수 n을 늘리면 1/n 막대가 줄고, 미지 농도를 표준 범위의 가운데에서 멀리(특히 범위 밖으로) 옮기면 셋째 항이 커진다. 표준은 0부터 최댓값까지 같은 간격으로 놓고, 신뢰띠는 직선 위치의 95 % 신뢰띠 ± t·s_y·√(1/n + (x − x̄)²/S_xx), x0의 구간은 ± t·s_x(자유도 n − 2)이다.',
  init: function (api) {
    var TT = [0, 12.706, 4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306];   // 양쪽 95 % t (자유도 1~8)
    var M_TRUE = 0.200, B_TRUE = 0.002;
    var PRESET = { xs: [0, 0.5, 1, 2, 3, 4], ys: [0.003, 0.101, 0.204, 0.400, 0.611, 0.804], y0s: [0.455, 0.462, 0.458] };
    var st = { preset: true, n: 6, xmax: 4, k: 3, sy: 0.0039, xt: 2.27, xs: [], ys: [], y0s: [], hist: [] };
    var mute = false;

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.7 : 0.56; }, label: '검정 곡선, 95 % 신뢰띠, 미지 시료 농도와 s_x 세 항의 막대그래프' });
    var ctx = cv.ctx;
    var rFit = api.readout('직선 ');
    var rSy = api.readout('s_y = ');
    var rX = api.readout('x0 ± t·s_x (95 %) = ');
    var rSx = api.readout('s_x = ');

    function onChange(key, v) { if (mute) return; st[key] = v; st.preset = false; st.hist = []; regen(); }
    var sN = api.slider({ id: 'mj-calibration-uncertainty-n', label: '표준 수 n', min: 3, max: 10, step: 1, value: 6,
      format: function (v) { return String(v); }, onInput: function (v) { onChange('n', v); } });
    var sR = api.slider({ id: 'mj-calibration-uncertainty-range', label: '표준 최대 농도', min: 1, max: 8, step: 0.5, value: 4,
      format: function (v) { return v.toFixed(1) + ' mg/L'; }, onInput: function (v) { onChange('xmax', v); } });
    var sK = api.slider({ id: 'mj-calibration-uncertainty-k', label: '미지 시료 반복 수 k', min: 1, max: 10, step: 1, value: 3,
      format: function (v) { return String(v); }, onInput: function (v) { onChange('k', v); } });
    var sS = api.slider({ id: 'mj-calibration-uncertainty-sy', label: '측정 잡음 s_y', min: 0.001, max: 0.04, step: 0.0001, value: 0.0039,
      format: function (v) { return v.toFixed(4); }, onInput: function (v) { onChange('sy', v); } });
    var sX = api.slider({ id: 'mj-calibration-uncertainty-x', label: '미지 시료의 참농도', min: 0.1, max: 8, step: 0.01, value: 2.27,
      format: function (v) { return v.toFixed(2) + ' mg/L'; }, onInput: function (v) { onChange('xt', v); } });
    var g = api.group();
    api.button('새 잡음 뽑기', function () {
      if (st.preset) { st.preset = false; st.hist = []; }
      regen();
    }, { primary: true, parent: g });
    api.button('예제 14 자료로', function () { loadPreset(); }, { parent: g });

    function gauss() {
      var u = 0, v = 0;
      while (u === 0) u = Math.random();
      while (v === 0) v = Math.random();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    }
    function loadPreset() {
      mute = true;
      sN.set(6); sR.set(4); sK.set(3); sS.set(0.0039); sX.set(2.27);
      mute = false;
      st.preset = true; st.n = 6; st.xmax = 4; st.k = 3; st.sy = 0.0039; st.xt = 2.27; st.hist = [];
      st.xs = PRESET.xs.slice(); st.ys = PRESET.ys.slice(); st.y0s = PRESET.y0s.slice();
      compute(); draw();
    }
    function regen() {
      st.xs = []; st.ys = []; st.y0s = [];
      for (var i = 0; i < st.n; i++) {
        var x = st.xmax * i / (st.n - 1);
        st.xs.push(x); st.ys.push(M_TRUE * x + B_TRUE + st.sy * gauss());
      }
      for (var j = 0; j < st.k; j++) st.y0s.push(M_TRUE * st.xt + B_TRUE + st.sy * gauss());
      compute();
      st.hist.push(R.x0); if (st.hist.length > 40) st.hist.shift();
      draw();
    }

    var R = {};
    function compute() {
      var n = st.xs.length, k = st.y0s.length, i;
      var xb = 0, yb = 0, y0 = 0;
      for (i = 0; i < n; i++) { xb += st.xs[i]; yb += st.ys[i]; }
      xb /= n; yb /= n;
      for (i = 0; i < k; i++) y0 += st.y0s[i];
      y0 /= k;
      var Sxx = 0, Sxy = 0;
      for (i = 0; i < n; i++) { Sxx += (st.xs[i] - xb) * (st.xs[i] - xb); Sxy += (st.xs[i] - xb) * (st.ys[i] - yb); }
      var m = Sxy / Sxx, b = yb - m * xb, ss = 0;
      for (i = 0; i < n; i++) { var r = st.ys[i] - m * st.xs[i] - b; ss += r * r; }
      var sy = Math.sqrt(ss / (n - 2));
      var t1 = 1 / k, t2 = 1 / n, t3 = (y0 - yb) * (y0 - yb) / (m * m * Sxx);
      var sx = sy / Math.abs(m) * Math.sqrt(t1 + t2 + t3);
      var t = TT[n - 2];
      R = { n: n, k: k, xb: xb, yb: yb, y0: y0, Sxx: Sxx, m: m, b: b, sy: sy, x0: (y0 - b) / m, t1: t1, t2: t2, t3: t3, sx: sx, t: t };
    }

    function niceStep(x) {
      var e = Math.pow(10, Math.floor(Math.log10(x))), f = x / e;
      return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e;
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      // 영역 나누기
      var P, Q;    // P: 검정 곡선, Q: 막대
      if (narrow) { P = { x: 52, y: 14, w: w - 66, h: h * 0.52 - 50 }; Q = { x: 12, y: h * 0.52 + 6, w: w - 24, h: h * 0.48 - 12 }; }
      else { P = { x: 58, y: 14, w: w * 0.6 - 76, h: h - 62 }; Q = { x: w * 0.6 + 8, y: 14, w: w * 0.4 - 20, h: h - 28 }; }
      var xmaxAx = Math.max(st.xmax, st.xt, R.x0 + R.t * R.sx) * 1.08;
      var ymaxAx = 0, i;
      for (i = 0; i < st.ys.length; i++) ymaxAx = Math.max(ymaxAx, st.ys[i]);
      ymaxAx = Math.max(ymaxAx, R.y0, R.m * xmaxAx + R.b) * 1.1;
      var X = function (x) { return P.x + x / xmaxAx * P.w; };
      var Y = function (y) { return P.y + P.h - y / ymaxAx * P.h; };
      // 눈금
      ctx.font = '11px ' + T.fontBody; ctx.lineWidth = 1;
      var xs = niceStep(xmaxAx / 6), ys = niceStep(ymaxAx / 5);
      ctx.strokeStyle = T.figLine; ctx.fillStyle = T.figMuted;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (var xv = 0; xv <= xmaxAx + 1e-9; xv += xs) {
        ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(X(xv), P.y); ctx.lineTo(X(xv), P.y + P.h); ctx.stroke(); ctx.globalAlpha = 1;
        ctx.fillText(String(Math.round(xv * 100) / 100), X(xv), P.y + P.h + 16);
      }
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (var yv = 0; yv <= ymaxAx + 1e-9; yv += ys) {
        ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(P.x, Y(yv)); ctx.lineTo(P.x + P.w, Y(yv)); ctx.stroke(); ctx.globalAlpha = 1;
        ctx.fillText(yv.toFixed(ys < 0.1 ? 2 : 1), P.x - 5, Y(yv));
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(P.x, P.y + P.h); ctx.lineTo(P.x + P.w, P.y + P.h); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText('농도 (mg/L)', P.x + P.w / 2, P.y + P.h + 31);
      ctx.save(); ctx.translate(13, P.y + P.h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText('신호 (흡광도)', 0, 0); ctx.restore();
      // 신뢰띠
      var NS = 120, half = function (x) { return R.t * R.sy * Math.sqrt(1 / R.n + (x - R.xb) * (x - R.xb) / R.Sxx); };
      ctx.beginPath();
      for (i = 0; i <= NS; i++) { var xx = xmaxAx * i / NS; var yy = R.m * xx + R.b + half(xx); if (i) ctx.lineTo(X(xx), Y(yy)); else ctx.moveTo(X(xx), Y(yy)); }
      for (i = NS; i >= 0; i--) { xx = xmaxAx * i / NS; yy = R.m * xx + R.b - half(xx); ctx.lineTo(X(xx), Y(yy)); }
      ctx.closePath(); ctx.fillStyle = T.figBlue; ctx.globalAlpha = 0.22; ctx.fill(); ctx.globalAlpha = 1;
      // 직선
      ctx.save(); ctx.beginPath(); ctx.rect(P.x, P.y, P.w, P.h); ctx.clip();
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(X(0), Y(R.b)); ctx.lineTo(X(xmaxAx), Y(R.m * xmaxAx + R.b)); ctx.stroke();
      // 미지 시료 읽기
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(P.x, Y(R.y0)); ctx.lineTo(X(R.x0), Y(R.y0)); ctx.lineTo(X(R.x0), P.y + P.h); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      // 미지 시료의 개별 측정값(가로 위치는 x0)
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.3;
      for (i = 0; i < st.y0s.length; i++) { ctx.beginPath(); ctx.arc(P.x + 6, Y(st.y0s[i]), 3, 0, 7); ctx.stroke(); }
      // 표준점
      ctx.fillStyle = T.figBlue; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1.2;
      for (i = 0; i < st.xs.length; i++) { ctx.beginPath(); ctx.arc(X(st.xs[i]), Y(st.ys[i]), 4.5, 0, 7); ctx.fill(); ctx.stroke(); }
      // 무게중심
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.6;
      var cx = X(R.xb), cy = Y(R.yb);
      ctx.beginPath(); ctx.moveTo(cx - 6, cy); ctx.lineTo(cx + 6, cy); ctx.moveTo(cx, cy - 6); ctx.lineTo(cx, cy + 6); ctx.stroke();
      ctx.fillStyle = T.figViolet; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText('(x̄, ȳ)', cx + 6, cy - 6);
      // 미지점
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(R.x0), Y(R.y0), 4.5, 0, 7); ctx.fill();
      // x0 구간 막대
      var lo = R.x0 - R.t * R.sx, hi = R.x0 + R.t * R.sx, yb2 = P.y + P.h - 4;
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(Math.max(P.x, X(lo)), yb2); ctx.lineTo(Math.min(P.x + P.w, X(hi)), yb2); ctx.stroke();
      // 지난 x0들
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2;
      for (i = 0; i < st.hist.length - 1; i++) { var hx = X(st.hist[i]); if (hx < P.x || hx > P.x + P.w) continue; ctx.beginPath(); ctx.moveTo(hx, P.y + P.h + 3); ctx.lineTo(hx, P.y + P.h + 11); ctx.stroke(); }
      // 참농도(모의 자료일 때)
      if (!st.preset) {
        ctx.fillStyle = T.figGreen; var gx = X(st.xt), gy = P.y + P.h + 3;
        ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx - 5, gy + 9); ctx.lineTo(gx + 5, gy + 9); ctx.closePath(); ctx.fill();
      }
      // 표시 글
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillStyle = T.figInk;
      ctx.fillText(st.preset ? '예제 14 자료(고정)' : '모의 자료 (참직선 y = 0.200x + 0.002)', P.x + 8, P.y + 4);
      ctx.fillStyle = T.figRed;
      ctx.fillText('ȳ0 = ' + R.y0.toFixed(4) + ' (k = ' + R.k + ')', P.x + 8, P.y + 20);

      // ── 막대: s_x 근호 안의 세 항 ──
      var terms = [['1/k', R.t1, T.figRed, '미지 시료 반복'], ['1/n', R.t2, T.figBlue, '표준 점 수'], ['(ȳ0 − ȳ)²/(m²S_xx)', R.t3, T.figViolet, '무게중심에서의 거리']];
      var sum = R.t1 + R.t2 + R.t3;
      var vmax = Math.max(1, sum);
      ctx.fillStyle = T.figInk; ctx.font = '13px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText('s_x 근호 안의 세 항', Q.x, Q.y);
      var lw = Math.min(150, Q.w * 0.42), bx0 = Q.x + lw, bw = Q.w - lw - 8;
      var rowH = Math.min(46, (Q.h - 90) / 3.2);
      for (i = 0; i < 3; i++) {
        var y = Q.y + 28 + i * rowH;
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
        ctx.fillText(terms[i][0], Q.x, y + rowH * 0.28);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
        ctx.fillText(terms[i][3], Q.x, y + rowH * 0.28 + 14);
        var L = Math.max(1, terms[i][1] / vmax * bw);
        ctx.fillStyle = terms[i][2]; ctx.globalAlpha = 0.8; ctx.fillRect(bx0, y + 2, Math.min(L, bw), rowH * 0.5); ctx.globalAlpha = 1;
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
        var lab = terms[i][1].toFixed(terms[i][1] < 0.1 ? 4 : 3) + ' (' + Math.round(100 * terms[i][1] / sum) + ' %)';
        var tx = bx0 + Math.min(L, bw) + 5;
        if (tx + ctx.measureText(lab).width > Q.x + Q.w) { tx = bx0 + 4; ctx.fillStyle = T.figPanel; }
        ctx.fillText(lab, tx, y + 2 + rowH * 0.25);
      }
      // 눈금선 1
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
      var y1 = Q.y + 24, y2 = Q.y + 28 + 3 * rowH;
      ctx.beginPath(); ctx.moveTo(bx0, y1); ctx.lineTo(bx0, y2); ctx.moveTo(bx0 + bw * (1 / vmax), y1); ctx.lineTo(bx0 + bw * (1 / vmax), y2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText('0', bx0, y2 + 2); ctx.fillText('1', bx0 + bw * (1 / vmax), y2 + 2);
      // 계산식
      var yy0 = y2 + 22;
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('합 = ' + sum.toFixed(4) + ',  s_y/|m| = ' + (R.sy / Math.abs(R.m)).toFixed(4), Q.x, yy0);
      ctx.fillText('s_x = (s_y/|m|)·√합 = ' + R.sx.toFixed(4) + ' mg/L', Q.x, yy0 + 18);
      ctx.fillStyle = T.figRed;
      ctx.fillText('t(ν = ' + (R.n - 2) + ') = ' + R.t.toFixed(2) + ' → 95 % 반폭 ' + (R.t * R.sx).toFixed(3), Q.x, yy0 + 36);

      rFit.set('y = ' + R.m.toFixed(5) + 'x ' + (R.b < 0 ? '− ' : '+ ') + Math.abs(R.b).toFixed(5));
      rSy.set(R.sy.toFixed(5));
      rX.set(R.x0.toFixed(3) + ' ± ' + (R.t * R.sx).toFixed(3) + ' mg/L');
      rSx.set(R.sx.toFixed(4) + ' mg/L');
    }
    api.onResize(draw);
    loadPreset();
  },
});
