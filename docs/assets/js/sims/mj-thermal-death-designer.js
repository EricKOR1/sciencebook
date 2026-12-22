/* 미생물학 3 ⑩ 열 사멸 설계대: 사다리꼴 가열 프로필(상승·유지·냉각)을 끌어 바꾸며 F = ∫10^((T − 121.1)/z)dt 를 적분해
   기대 생존 수 log₁₀N(t) = log₁₀N₀ − F/D 가 SAL 10⁻⁶ 을 지나는 시점, 같은 F 를 주는 저온 장시간·고온 단시간 처리의 품질 성분 잔존율을 비교한다 */
Sims.register('mj-thermal-death-designer', {
  title: '열 사멸 설계대 — F 값, SAL, 그리고 품질',
  caption: '위 그래프의 동그라미 손잡이를 끌거나 슬라이더로 가열 프로필(상승 시간, 유지 온도, 유지 시간, 냉각 시간)을 바꾸어 보자. 초록 선은 기준 온도 121.1 °C 로 환산한 누적 치사 시간 F = ∫10^((T − 121.1)/z)dt(z 는 기준 미생물의 값. 읽기 칸의 F₀ 는 늘 z = 10 °C 로 계산하므로, 미생물 z 를 기본값 10 °C 로 두면 F 와 F₀ 가 정의상 같은 수로 나오고 z 를 바꾸면 갈라진다), 가운데 그래프는 용기 하나의 기대 생존 수 log₁₀N = log₁₀N₀ − F/D₁₂₁(D₁₂₁: 기준 미생물의 121.1 °C 에서의 D 값) 이며, 빨간 점선(10⁻⁶, SAL)을 지나는 시각을 표시한다. 오른쪽 막대는 같은 F 를 주는 세 처리 — 지금 프로필, 110 °C 저온 장시간, 135 °C 고온 단시간(둘 다 순간 가열·냉각으로 가정) — 에서 품질 성분(1차 분해, 121.1 °C 에서의 D₁₂₁ 과 z 는 슬라이더)의 잔존율이다. 품질 성분의 z 가 미생물보다 크면 고온 단시간 쪽이 품질을 더 지킨다. 가정: 용기 중심 온도가 그래프대로 바뀌고(처음·끝 50 °C), 사멸과 품질 분해가 모두 1차 반응이며 z 가 온도에 따라 바뀌지 않는다. 「이 처리 기록」을 누르면 지금 프로필과 생존 곡선이 흐린 점선으로 남아(번호 표시) 여러 처리를 겹쳐 비교할 수 있다. 생존 수가 1보다 작으면 "용기 1/N 개 가운데 하나에 남을 확률"로 읽는다.',
  init: function (api) {
    var TREF = 121.1, TSTART = 50, SAL = -6;
    var st = { Dref: 0.5, z: 10, n0: 3, Th: 118, tUp: 10, tHold: 15, tDown: 10, qD: 150, qz: 30 };
    var drag = null, frozenTmax = null, recs = [], last = null;

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.62; }, label: '가열 온도 프로필과 누적 F, 기대 생존 수, 품질 잔존율 막대' });
    var ctx = cv.ctx;
    cv.canvas.style.touchAction = 'pan-y';
    var rF = api.readout('');
    var rN = api.readout('');
    var rS = api.readout('SAL 10⁻⁶ 도달 ');
    var rQ = api.readout('품질 잔존 ');

    function Tat(t) {
      if (t <= st.tUp) return TSTART + (st.Th - TSTART) * t / st.tUp;
      if (t <= st.tUp + st.tHold) return st.Th;
      var u = t - st.tUp - st.tHold;
      if (u <= st.tDown) return st.Th + (TSTART - st.Th) * u / st.tDown;
      return TSTART;
    }
    function total() { return st.tUp + st.tHold + st.tDown; }
    function compute() {
      var tt = total(), n = Math.max(200, Math.ceil(tt / 0.02)), h = tt / n;
      var out = { t: [], T: [], F: [], F0: [], Fq: [] };
      var F = 0, F0 = 0, Fq = 0;
      for (var i = 0; i <= n; i++) {
        var t = i * h, T = Tat(t);
        if (i > 0) {   // 사다리꼴 적분
          var Tp = Tat(t - h);
          F += h * (Math.pow(10, (T - TREF) / st.z) + Math.pow(10, (Tp - TREF) / st.z)) / 2;
          F0 += h * (Math.pow(10, (T - TREF) / 10) + Math.pow(10, (Tp - TREF) / 10)) / 2;
          Fq += h * (Math.pow(10, (T - TREF) / st.qz) + Math.pow(10, (Tp - TREF) / st.qz)) / 2;
        }
        out.t.push(t); out.T.push(T); out.F.push(F); out.F0.push(F0); out.Fq.push(Fq);
      }
      out.Ftot = F; out.F0tot = F0; out.Fqtot = Fq;
      out.logN = out.F.map(function (f) { return st.n0 - f / st.Dref; });
      out.tSAL = null;
      for (var j = 1; j < out.t.length; j++) if (out.logN[j] <= SAL) { var a = out.logN[j - 1], b = out.logN[j]; out.tSAL = out.t[j - 1] + (a - SAL) / (a - b) * (out.t[j] - out.t[j - 1]); break; }
      out.qNow = Math.pow(10, -Fq / st.qD);
      function iso(T) { var te = F * Math.pow(10, (TREF - T) / st.z); return { T: T, t: te, q: Math.pow(10, -te * Math.pow(10, (T - TREF) / st.qz) / st.qD) }; }
      out.lo = iso(110); out.hi = iso(135);
      return out;
    }

    function nice(v) { var p = Math.pow(10, Math.floor(Math.log10(v))), r = v / p; return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10) * p; }
    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        var a = h * 0.36, b = h * 0.30;
        return { p: { x: 46, y: 38, w: w - 98, h: a - 70 }, n: { x: 46, y: a + 14, w: w - 98, h: b - 50 }, b: { x: 46, y: a + b + 30, w: w - 70, h: h - a - b - 92 } };
      }
      var lw = w * 0.68;
      return { p: { x: 50, y: 38, w: lw - 104, h: (h - 60) * 0.52 - 18 }, n: { x: 50, y: 20 + (h - 60) * 0.52 + 30, w: lw - 104, h: (h - 60) * 0.48 - 30 }, b: { x: lw + 26, y: 30, w: w - lw - 36, h: h - 110 } };
    }
    function frame(T, R, xr, yr, xt, yt, fy, ylab, xlab, ycol) {
      var X = function (v) { return R.x + (v - xr[0]) / (xr[1] - xr[0]) * R.w; }, Y = function (v) { return R.y + R.h - (v - yr[0]) / (yr[1] - yr[0]) * R.h; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), R.y); ctx.lineTo(X(v), R.y + R.h); ctx.stroke(); });
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(R.x, Y(v)); ctx.lineTo(R.x + R.w, Y(v)); ctx.stroke(); });
      ctx.strokeStyle = T.figInk; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      xt.forEach(function (v) { ctx.fillText(String(v), X(v), R.y + R.h + 3); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = ycol || T.figMuted;
      yt.forEach(function (v) { ctx.fillText(fy(v), R.x - 4, Y(v)); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      if (xlab) { ctx.textBaseline = 'top'; ctx.fillText(xlab, R.x + R.w / 2, R.y + R.h + 16); }
      ctx.save(); ctx.translate(R.x - 34, R.y + R.h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillStyle = ycol || T.figInk; ctx.fillText(ylab, 0, 0); ctx.restore();
      return { X: X, Y: Y };
    }
    var geo = null;
    function draw() {
      var T = api.tokens(), L = layout(), o = compute(); last = o;
      ctx.clearRect(0, 0, cv.w, cv.h);
      var tmax = frozenTmax || Math.max(30, Math.ceil(total() * 1.12 / 10) * 10);
      var step = tmax <= 40 ? 5 : tmax <= 80 ? 10 : 20;
      var xt = []; for (var v = 0; v <= tmax + 1e-9; v += step) xt.push(v);
      // ── 온도 + F ──
      var P = frame(T, L.p, [0, tmax], [40, 135], xt, [40, 60, 80, 100, 120], String, '온도 (°C)', '', T.figRed);
      ctx.strokeStyle = T.figInk; ctx.setLineDash([5, 4]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L.p.x, P.Y(TREF)); ctx.lineTo(L.p.x + L.p.w, P.Y(TREF)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'top'; ctx.fillText('121.1 °C', L.p.x + L.p.w - 4, P.Y(TREF) + 2);
      var Ftop = nice(Math.max(o.Ftot * 1.15, 0.01));
      var FY = function (f) { return L.p.y + L.p.h - f / Ftop * L.p.h; };
      ctx.fillStyle = T.figGreen; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      [0, Ftop / 2, Ftop].forEach(function (f) { ctx.fillText(+f.toPrecision(3) + '', L.p.x + L.p.w + 4, FY(f)); });
      ctx.save(); ctx.translate(L.p.x + L.p.w + 40, L.p.y + L.p.h / 2); ctx.rotate(Math.PI / 2); ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontBody; ctx.fillText('누적 F (min)', 0, 0); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(L.p.x, L.p.y, L.p.w, L.p.h); ctx.clip();
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2.2; ctx.beginPath();
      o.t.forEach(function (t, i) { var x = P.X(t), y = FY(o.F[i]); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke();
      recs.forEach(function (r) {
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.beginPath();
        r.T.forEach(function (p, i) { if (i) ctx.lineTo(P.X(p[0]), P.Y(p[1])); else ctx.moveTo(P.X(p[0]), P.Y(p[1])); }); ctx.stroke(); ctx.setLineDash([]);
      });
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.6; ctx.beginPath();
      o.t.forEach(function (t, i) { var x = P.X(t), y = P.Y(o.T[i]); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke();
      ctx.restore();
      var hs = [[st.tUp, st.Th], [st.tUp + st.tHold, st.Th], [total(), TSTART]];
      geo = { P: P, hs: hs, tmax: tmax };
      hs.forEach(function (p, i) {
        ctx.beginPath(); ctx.arc(P.X(p[0]), P.Y(p[1]), 7, 0, 7); ctx.fillStyle = drag && drag.i === i ? T.figRed : T.figPanel; ctx.fill(); ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.stroke();
      });
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillStyle = T.figRed; ctx.fillText('— 온도', L.p.x, L.p.y - 4);
      ctx.fillStyle = T.figGreen; ctx.fillText('— 누적 F (z = ' + st.z.toFixed(1) + ' °C)', L.p.x + 50, L.p.y - 4);
      if (recs.length) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText((L.p.w > 400 ? '흐린 선: 기록 ' : '기록 ') + recs.length + '개', L.p.x + L.p.w, L.p.y - 4); }
      // ── 기대 생존 수 ──
      var endN = o.logN[o.logN.length - 1];
      var lo = Math.max(-16, Math.min(-8, Math.floor(endN) - 1)), hi = 9;
      var yt = []; for (var k = Math.ceil(lo / 2) * 2; k <= hi; k += 2) yt.push(k);
      var N = frame(T, L.n, [0, tmax], [lo, hi], xt, yt, function (v) { return String(v).replace('-', '−'); }, 'log₁₀ N (용기당)', '시간 (min)', T.figBlue);
      ctx.strokeStyle = T.figRed; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(L.n.x, N.Y(SAL)); ctx.lineTo(L.n.x + L.n.w, N.Y(SAL)); ctx.stroke();
      ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(L.n.x, N.Y(0)); ctx.lineTo(L.n.x + L.n.w, N.Y(0)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillText('SAL 10⁻⁶', L.n.x + L.n.w - 4, N.Y(SAL) - 1);
      ctx.fillStyle = T.figMuted; ctx.fillText('1개', L.n.x + L.n.w - 4, N.Y(0) - 1);
      ctx.save(); ctx.beginPath(); ctx.rect(L.n.x, L.n.y, L.n.w, L.n.h); ctx.clip();
      recs.forEach(function (r, k) {
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.beginPath();
        r.N.forEach(function (p, i) { var y = N.Y(Math.max(p[1], lo - 1)); if (i) ctx.lineTo(N.X(p[0]), y); else ctx.moveTo(N.X(p[0]), y); }); ctx.stroke(); ctx.setLineDash([]);
        var e = r.N[r.N.length - 1]; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        if (e[1] > lo) ctx.fillText(String(k + 1), Math.min(N.X(e[0]) + 3, L.n.x + L.n.w - 8), N.Y(e[1]));
      });
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.6; ctx.beginPath();
      o.t.forEach(function (t, i) { var x = N.X(t), y = N.Y(Math.max(o.logN[i], lo - 1)); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke();
      ctx.restore();
      if (o.tSAL != null) {
        ctx.beginPath(); ctx.arc(N.X(o.tSAL), N.Y(SAL), 5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill();
        ctx.strokeStyle = T.figRed; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(N.X(o.tSAL), N.Y(SAL)); ctx.lineTo(N.X(o.tSAL), L.n.y + L.n.h); ctx.stroke(); ctx.setLineDash([]);
      }
      // ── 품질 막대 ──
      var B = L.b, bars = [['지금 프로필', o.qNow, null], ['110 °C', o.lo.q, o.lo.t], ['135 °C', o.hi.q, o.hi.t]];
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(B.x, B.y, B.w, B.h);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText('같은 F 에서 품질 잔존율', B.x + B.w / 2, B.y - 6);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      [0, 50, 100].forEach(function (p) { var y = B.y + B.h - p / 100 * B.h; ctx.fillText(p + ' %', B.x - 3, y); ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(B.x, y); ctx.lineTo(B.x + B.w, y); ctx.stroke(); });
      var bw = B.w / 3;
      bars.forEach(function (b, i) {
        var x = B.x + i * bw + bw * 0.18, w = bw * 0.64, hgt = b[1] * B.h;
        ctx.fillStyle = [T.figSoftRed, T.figSoftBlue, T.figSoftAmber][i]; ctx.strokeStyle = [T.figRed, T.figBlue, T.figAmber][i]; ctx.lineWidth = 1.5;
        ctx.fillRect(x, B.y + B.h - hgt, w, hgt); ctx.strokeRect(x, B.y + B.h - hgt, w, hgt);
        ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.textBaseline = hgt > B.h * 0.88 ? 'top' : 'bottom';
        ctx.fillText((b[1] * 100).toFixed(b[1] > 0.995 ? 1 : 0) + ' %', x + w / 2, hgt > B.h * 0.88 ? B.y + B.h - hgt + 3 : B.y + B.h - hgt - 2);
        ctx.textBaseline = 'top'; ctx.fillStyle = T.figInk;
        ctx.fillText(b[0], x + w / 2, B.y + B.h + 4);
        if (b[2] != null) { ctx.fillStyle = T.figMuted; ctx.fillText(b[2] < 1 ? (b[2] * 60).toFixed(0) + ' s' : b[2] < 100 ? b[2].toFixed(1) + ' min' : b[2].toFixed(0) + ' min', x + w / 2, B.y + B.h + 19); }
      });
      // 읽기
      var red = o.Ftot / st.Dref;
      rF.set('F₀ (z = 10 °C) = ' + o.F0tot.toFixed(2) + ' min, 이 미생물의 F (z = ' + st.z.toFixed(1) + ' °C) = ' + o.Ftot.toFixed(2) + ' min');
      rN.set('로그 감소 F/D₁₂₁ = ' + red.toFixed(1) + ' → 생존 log₁₀N = ' + endN.toFixed(1).replace('-', '−'));
      rS.set(o.tSAL != null ? o.tSAL.toFixed(1) + ' min 에서 지남' : '도달 못 함 (' + (endN - SAL).toFixed(1) + ' 로그 더 필요)');
      rQ.set('지금 ' + (o.qNow * 100).toFixed(1) + ' %, 110 °C ' + (o.lo.q * 100).toFixed(1) + ' %, 135 °C ' + (o.hi.q * 100).toFixed(1) + ' %');
    }
    api.onResize(draw);

    // 끌기
    function pos(e) { var r = cv.canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    cv.canvas.addEventListener('pointerdown', function (e) {
      if (!geo) return;
      var p = pos(e), best = null, bd = 18;
      geo.hs.forEach(function (h, i) { var d = Math.hypot(geo.P.X(h[0]) - p[0], geo.P.Y(h[1]) - p[1]); if (d < bd) { bd = d; best = i; } });
      if (best == null) return;
      drag = { i: best }; frozenTmax = geo.tmax;
      cv.canvas.setPointerCapture(e.pointerId); e.preventDefault(); draw();
    });
    cv.canvas.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var p = pos(e), L = layout();
      var t = (p[0] - L.p.x) / L.p.w * frozenTmax, T = 135 - (p[1] - L.p.y) / L.p.h * 95;
      if (drag.i === 0) { sUp.set(Math.min(30, Math.max(1, Math.round(t)))); sT.set(Math.min(130, Math.max(100, Math.round(T * 2) / 2))); }
      else if (drag.i === 1) { sHold.set(Math.min(60, Math.max(0, Math.round(t - st.tUp)))); sT.set(Math.min(130, Math.max(100, Math.round(T * 2) / 2))); }
      else sDown.set(Math.min(30, Math.max(1, Math.round(t - st.tUp - st.tHold))));
    });
    function end() { if (drag) { drag = null; frozenTmax = null; draw(); } }
    cv.canvas.addEventListener('pointerup', end); cv.canvas.addEventListener('pointercancel', end);

    var g1 = api.group();
    var sDr = api.slider({ parent: g1, id: 'mj-thermal-death-designer-dref', label: '기준 미생물 D₁₂₁ (121.1 °C, min)', min: -1, max: 1, step: 0.01, value: Math.log10(st.Dref),
      format: function (v) { var d = Math.pow(10, v); return d < 1 ? d.toFixed(2) : d.toFixed(1); }, onInput: function (v) { st.Dref = Math.pow(10, v); draw(); } });
    var sZ = api.slider({ parent: g1, id: 'mj-thermal-death-designer-z', label: '미생물 z (°C)', min: 5, max: 15, step: 0.1, value: st.z,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.z = v; draw(); } });
    var sN0 = api.slider({ parent: g1, id: 'mj-thermal-death-designer-n0', label: '처음 균수 N₀ (용기당)', min: 0, max: 8, step: 1, value: st.n0,
      format: function (v) { return '10' + '⁰¹²³⁴⁵⁶⁷⁸'.charAt(v); }, onInput: function (v) { st.n0 = v; draw(); } });
    var g2 = api.group();
    var sUp = api.slider({ parent: g2, id: 'mj-thermal-death-designer-up', label: '상승 시간 (min)', min: 1, max: 30, step: 1, value: st.tUp,
      format: String, onInput: function (v) { st.tUp = v; draw(); } });
    var sT = api.slider({ parent: g2, id: 'mj-thermal-death-designer-th', label: '유지 온도 (°C)', min: 100, max: 130, step: 0.5, value: st.Th,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.Th = v; draw(); } });
    var sHold = api.slider({ parent: g2, id: 'mj-thermal-death-designer-hold', label: '유지 시간 (min)', min: 0, max: 60, step: 1, value: st.tHold,
      format: String, onInput: function (v) { st.tHold = v; draw(); } });
    var sDown = api.slider({ parent: g2, id: 'mj-thermal-death-designer-down', label: '냉각 시간 (min)', min: 1, max: 30, step: 1, value: st.tDown,
      format: String, onInput: function (v) { st.tDown = v; draw(); } });
    var g3 = api.group();
    var sQD = api.slider({ parent: g3, id: 'mj-thermal-death-designer-qd', label: '품질 성분 D₁₂₁ (121.1 °C, min)', min: 20, max: 500, step: 10, value: st.qD,
      format: String, onInput: function (v) { st.qD = v; draw(); } });
    var sQZ = api.slider({ parent: g3, id: 'mj-thermal-death-designer-qz', label: '품질 성분 z (°C)', min: 15, max: 50, step: 1, value: st.qz,
      format: String, onInput: function (v) { st.qz = v; draw(); } });
    var g4 = api.group();
    api.button('이 처리 기록', function () {
      if (!last) return;
      var th = function (a) { var r = []; for (var i = 0; i < a.length; i += 10) r.push(a[i]); r.push(a[a.length - 1]); return r; };
      recs.push({ T: th(last.t.map(function (t, i) { return [t, last.T[i]]; })), N: th(last.t.map(function (t, i) { return [t, last.logN[i]]; })) });
      if (recs.length > 8) recs.shift(); draw();
    }, { parent: g4, primary: true });
    api.button('기록 지우기', function () { recs = []; draw(); }, { parent: g4 });
    api.button('처음 값으로', function () {
      sDr.set(Math.log10(0.5)); st.Dref = 0.5; sZ.set(10); sN0.set(3); sUp.set(10); sT.set(118); sHold.set(15); sDown.set(10); sQD.set(150); sQZ.set(30); draw();
    }, { parent: g4 });
    draw();
  },
});
