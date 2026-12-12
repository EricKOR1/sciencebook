/* 열·통계물리학 1: 르장드르 변환 탐색기 — U(S)의 접선 절편이 F(T)이고, F(T) = min_S [U(S) − TS] */
Sims.register('mj-legendre-transform', {
  title: '르장드르 변환 탐색기 — U(S)의 접선에서 F(T)로',
  caption: '온도 T 를 움직이면 왼쪽 U(S) 곡선에 기울기가 T 인 접선(빨강)이 닿고, 그 세로축(S = 0) 절편이 F = U − TS 이다. 보라 점선은 직선을 뺀 함수 U(S) − TS 이며, 그 가장 낮은 점의 높이가 절편과 같고 위치가 접점과 같다(F = min[U − TS]). 오른쪽(좁은 화면에서는 아래)에는 지나온 T 마다 점 (T, F)가 찍혀 위로 볼록한 F(T) 곡선이 되고, 그 기울기가 −S 이다. 「T 를 끝까지 훑기」는 T 를 0.2 에서 3 까지 저절로 움직이며, 훑는 동안 다시 누르면 멈추고 한 번 더 누르면 이어서 훑는다. 「가운데가 오목한 U(S)」를 고르면 한 직선이 두 점에 함께 닿는 온도에서 접점이 건너뛰고 F(T)의 기울기가 꺾인다(1차 상전이의 예고). 단위: 예제 5의 단원자 이상 기체에서 Nk_B = 1, c = 1, V/N = 1 로 둔 U = exp(2S/3). 오목한 곡선은 여기에 봉우리 0.3·exp[−(S − 0.5)²/(2·0.4²)] 를 더한 설명용 모형이다.',
  init: function (api) {
    var BUMP = { A: 0.3, s0: 0.5, w: 0.4 };
    var st = { T: 1.0, bumpy: false, trace: {}, sweeping: false };
    var SMIN = -3, SMAX = 3, NG = 3001;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.5; }, label: 'U(S) 곡선과 접선, F(T) 곡선' });
    var ctx = cv.ctx;
    var rT = api.readout('접선 기울기 T ');
    var rS = api.readout('접점 S ');
    var rF = api.readout('절편 F = U − TS ');
    var rd = api.readout('F(T)의 기울기 = −S ');
    var sT = api.slider({ id: 'mj-legendre-transform-t', label: '온도 T', min: 0.2, max: 3, step: 0.01, value: st.T,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.T = v; mark(); draw(); } });
    var g = api.group();
    var bA = api.button('아래로 볼록한 U(S)', function () { setMode(false); }, { toggle: true, pressed: true, parent: g });
    var bB = api.button('가운데가 오목한 U(S)', function () { setMode(true); }, { toggle: true, pressed: false, parent: g });
    var bSweep = api.button('T 를 끝까지 훑기', function () { sweep(); }, { primary: true });
    sT.input.addEventListener('input', function () { if (st.sweeping) stopSweep('이어서 훑기'); });
    api.button('찍은 점 지우기', function () { st.trace = {}; mark(); draw(); });

    function U(S) { var u = Math.exp(2 * S / 3); if (st.bumpy) { var d = S - BUMP.s0; u += BUMP.A * Math.exp(-d * d / (2 * BUMP.w * BUMP.w)); } return u; }
    function dU(S) { var u = 2 / 3 * Math.exp(2 * S / 3); if (st.bumpy) { var d = S - BUMP.s0, w2 = BUMP.w * BUMP.w; u += -BUMP.A * d / w2 * Math.exp(-d * d / (2 * w2)); } return u; }
    function d2U(S) { var u = 4 / 9 * Math.exp(2 * S / 3); if (st.bumpy) { var d = S - BUMP.s0, w2 = BUMP.w * BUMP.w; u += BUMP.A * (d * d / w2 - 1) / w2 * Math.exp(-d * d / (2 * w2)); } return u; }
    /* U − TS 의 국소 최솟점들(격자 + 뉴턴 다듬기). 첫째가 전역 최솟점 */
    function minima(T) {
      var h = (SMAX - SMIN) / (NG - 1), vals = [], out = [];
      for (var i = 0; i < NG; i++) { var S = SMIN + i * h; vals.push(U(S) - T * S); }
      for (i = 1; i < NG - 1; i++) {
        if (vals[i] <= vals[i - 1] && vals[i] < vals[i + 1]) {
          var S = SMIN + i * h;
          for (var k = 0; k < 6; k++) { var c = d2U(S); if (c <= 0) break; S -= (dU(S) - T) / c; }
          out.push({ S: S, F: U(S) - T * S });
        }
      }
      out.sort(function (a, b) { return a.F - b.F; });
      return out;
    }
    function Fof(T) { var m = minima(T); return m.length ? m[0] : null; }
    /* 오목한 모형의 전이 온도(두 최솟값이 같아지는 T)와 공통 접선 */
    var trans = null;
    function findTransition() {
      trans = null; if (!st.bumpy) return;
      var lo = 0.5, hi = 1.5;
      function diff(T) { var m = minima(T); if (m.length < 2) return null; var a = m[0].S < m[1].S ? m[0] : m[1], b = m[0].S < m[1].S ? m[1] : m[0]; return { d: a.F - b.F, a: a, b: b }; }
      for (var k = 0; k < 50; k++) { var mid = (lo + hi) / 2, r = diff(mid); if (!r) break; if (r.d < 0) lo = mid; else hi = mid; }
      var r2 = diff((lo + hi) / 2); if (r2) trans = { T: (lo + hi) / 2, Sa: r2.a.S, Sb: r2.b.S, F: r2.a.F };
    }
    function setMode(b) {
      st.bumpy = b; bA.setAttribute('aria-pressed', b ? 'false' : 'true'); bB.setAttribute('aria-pressed', b ? 'true' : 'false');
      st.trace = {}; if (!st.sweeping) bSweep.textContent = 'T 를 끝까지 훑기'; findTransition(); mark(); draw();
    }
    function mark() { st.trace[st.T.toFixed(2)] = true; }
    var loop = api.loop(function (dt) {
      if (!st.sweeping) return;
      var v = Math.min(3, st.T + dt * 0.6);
      sT.set(v); if (v >= 3) stopSweep('T 를 끝까지 훑기');
    });
    loop.pause();
    function stopSweep(lbl) { st.sweeping = false; loop.pause(); bSweep.textContent = lbl; }
    /* 누를 때마다: 처음부터 훑기 → 멈춤 → 멈춘 자리에서 이어 훑기 */
    function sweep() {
      if (st.sweeping) { stopSweep('이어서 훑기'); return; }
      if (api.reduced) { st.trace = {}; for (var v = 0.2; v <= 3.0001; v += 0.01) st.trace[v.toFixed(2)] = true; sT.set(3); return; }
      if (bSweep.textContent !== '이어서 훑기' || st.T >= 3) { st.trace = {}; sT.set(0.2); }
      st.sweeping = true; bSweep.textContent = '멈춤'; loop.play();
    }

    function panels() {
      var w = cv.w, h = cv.h;
      if (w < 560) return [{ x: 46, y: 14, w: w - 60, h: h * 0.5 - 46 }, { x: 46, y: h * 0.5 + 14, w: w - 60, h: h * 0.5 - 50 }];
      return [{ x: 50, y: 16, w: w * 0.5 - 76, h: h - 56 }, { x: w * 0.5 + 44, y: 16, w: w * 0.5 - 60, h: h - 56 }];
    }
    function mapper(r, xr, yr) {
      return { X: function (x) { return r.x + (x - xr[0]) / (xr[1] - xr[0]) * r.w; }, Y: function (y) { return r.y + r.h - (y - yr[0]) / (yr[1] - yr[0]) * r.h; }, xr: xr, yr: yr, r: r };
    }
    function axes(T, m, xt, yt, xl, yl) {
      var r = m.r;
      ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody;
      ctx.textAlign = 'center';
      xt.forEach(function (x) { ctx.beginPath(); ctx.moveTo(m.X(x), r.y); ctx.lineTo(m.X(x), r.y + r.h); ctx.stroke(); ctx.fillText(String(x).replace('-', '−'), m.X(x), r.y + r.h + 14); });
      ctx.textAlign = 'right';
      yt.forEach(function (y) { ctx.beginPath(); ctx.moveTo(r.x, m.Y(y)); ctx.lineTo(r.x + r.w, m.Y(y)); ctx.stroke(); ctx.fillText(String(y).replace('-', '−'), r.x - 5, m.Y(y) + 4); });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = T.figInk; ctx.font = 'italic 13px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText(xl, r.x + r.w / 2, r.y + r.h + 30);
      ctx.save(); ctx.translate(r.x - 32, r.y + r.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(yl, 0, 0); ctx.restore();
    }
    function clipTo(r) { ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); }
    function curve(m, f, a, b, n, col, lw, dash) {
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.beginPath();
      for (var i = 0; i <= n; i++) { var x = a + (b - a) * i / n, y = f(x); if (i === 0) ctx.moveTo(m.X(x), m.Y(y)); else ctx.lineTo(m.X(x), m.Y(y)); }
      ctx.stroke(); ctx.setLineDash([]);
    }
    function dot(x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); }
    function label(s, x, y, col, align, italic) {
      ctx.font = (italic ? 'italic ' : '') + '13px ' + api.tokens().fontBody; ctx.textAlign = align || 'left';
      ctx.lineWidth = 3; ctx.strokeStyle = api.tokens().figPaper; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y);
    }

    function draw() {
      var T = api.tokens(), P = panels(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, h);
      var Tm = st.T, m0 = minima(Tm), best = m0[0];
      /* 왼쪽: U(S) */
      var L = mapper(P[0], [-3, 3], [-3, 9]);
      axes(T, L, [-3, -2, -1, 0, 1, 2, 3], [-3, 0, 3, 6, 9], 'S', 'U');
      clipTo(P[0]);
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L.X(0), P[0].y); ctx.lineTo(L.X(0), P[0].y + P[0].h); ctx.stroke();
      if (trans) {   // 공통 접선(볼록 껍질)
        curve(L, function (S) { return trans.F + trans.T * S; }, -3, 3, 2, T.figGreen, 1.4, [3, 3]);
      }
      curve(L, function (S) { return U(S) - Tm * S; }, -3, 3, 240, T.figViolet, 1.8, [6, 4]);
      curve(L, U, -3, 3, 240, T.figBlue, 2.6);
      curve(L, function (S) { return best.F + Tm * S; }, -3, 3, 2, T.figRed, 2);
      ctx.setLineDash([2, 3]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(L.X(0), L.Y(best.F)); ctx.lineTo(L.X(best.S), L.Y(best.F)); ctx.lineTo(L.X(best.S), L.Y(U(best.S))); ctx.stroke(); ctx.setLineDash([]);
      m0.slice(1).forEach(function (q) { dot(L.X(q.S), L.Y(q.F), 3.5, T.figViolet); });
      dot(L.X(best.S), L.Y(U(best.S)), 5, T.figRed);
      dot(L.X(best.S), L.Y(best.F), 5, T.figViolet);
      dot(L.X(0), L.Y(best.F), 5.5, T.figRed);
      ctx.restore();
      label('U(S)', L.X(2.2), L.Y(U(2.2)) - 8, T.figBlue, 'right', true);
      label('U − TS', L.X(-2.9), L.Y(U(-2.9) + 2.9 * Tm) + (Tm > 2 ? 16 : -8), T.figViolet, 'left', true);
      label('절편 F', L.X(0) + 7, L.Y(best.F) + (best.F > 4 ? 16 : -8), T.figRed, 'left', false);
      if (trans) label('공통 접선', L.X(-2.9), L.Y(trans.F - 2.9 * trans.T) - 6, T.figGreen, 'left', false);
      /* 오른쪽: F(T) */
      var R = mapper(P[1], [0, 3], [-2.5, 1.5]);
      axes(T, R, [0, 0.5, 1, 1.5, 2, 2.5, 3], [-2, -1, 0, 1], 'T', 'F');
      clipTo(P[1]);
      curve(R, function (t) { return Fof(t).F; }, 0.2, 3, 140, T.figLine, 1.2, [4, 4]);
      Object.keys(st.trace).forEach(function (k) { var t = +k, q = Fof(t); dot(R.X(t), R.Y(q.F), 2.6, T.figViolet); });
      var slope = -best.S, dT = 0.45;
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(R.X(Tm - dT), R.Y(best.F - slope * dT)); ctx.lineTo(R.X(Tm + dT), R.Y(best.F + slope * dT)); ctx.stroke();
      dot(R.X(Tm), R.Y(best.F), 5.5, T.figRed);
      if (trans) {
        ctx.setLineDash([2, 3]); ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(R.X(trans.T), P[1].y); ctx.lineTo(R.X(trans.T), P[1].y + P[1].h); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.restore();
      label('F(T)', R.X(2.2) + 8, R.Y(Fof(2.2).F) - 8, T.figViolet, 'left', true);
      var ySl = R.Y(best.F + slope * Math.min(dT, 2.95 - Tm)) + (slope < 0 ? 17 : -8);
      if (ySl < P[1].y + 16) ySl += 26;   // 위 테두리 밖으로 나가지 않게
      ySl = Math.min(ySl, P[1].y + P[1].h - 6);
      label('기울기 −S', R.X(Math.min(Tm + dT, 2.95)), ySl, T.figAmber, 'right', false);
      if (trans) label('꺾임 T ≈ ' + trans.T.toFixed(2), R.X(trans.T) + 5, P[1].y + P[1].h - 8, T.figGreen, 'left', false);
      function m(v, k) { return v.toFixed(k).replace('-', '−'); }
      rT.set(m(Tm, 2)); rS.set(m(best.S, 3)); rF.set(m(best.F, 3)); rd.set(m(-best.S, 3));
    }
    api.onResize(draw);
    mark(); draw();
  },
});
