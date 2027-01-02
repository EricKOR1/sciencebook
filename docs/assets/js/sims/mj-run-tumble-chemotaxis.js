/* 미생물학 2 ⑩ 달리기–구르기 주화성: 3차원 연속 방향 마구걷기(구르기 뒤 새 방향의 평균 코사인 α)와 구르기 비율 편향 λ = λ0(1 − β cosθ)으로 만드는 표류.
   기울기 없는 무리로 ⟨r²⟩ 를 재어 D = v²τ/[3(1 − α)] 와, 기울기 있는 무리로 ⟨x⟩ 를 재어 표류 속도(근사 vβ/3)와 비교한다. 「적응 있음」은 최근 τm 초 동안의 ln C 변화에만 반응한다. */
Sims.register('mj-run-tumble-chemotaxis', {
  title: '달리기–구르기 주화성 — 확산과 표류',
  caption: '세균 하나하나가 3차원에서 속력 v 로 달리다가 비율 λ 로 구르고, 구르기 뒤에는 이전 방향과 이루는 각의 코사인이 α 인 새 방향(방위각은 무작위)으로 다시 달린다. 왼쪽은 오른쪽으로 진해지는 유인 물질(배경 음영) 위의 궤적을 위에서 본 것(x–y 투영, 100 마리)이다. 오른쪽 위 그래프는 기울기 없는 별도의 3000 마리로 잰 평균 제곱 변위와 이론선 6Dt(D = v²τ/[3(1 − α)]), 가운데 그래프는 기울기 속 3000 마리의 평균 x 와 이론 기울기이다. 확산 계수는 ⟨r²⟩ 의 뒤쪽 절반 기울기 ÷ 6, 표류 속도는 원점을 지나는 직선 맞춤으로 잰다(방향만 보는 두 방식은 출발 방향을 처음부터 정상 분포에서 뽑는다). 「대칭」은 λ = λ0(1 − β cosθ)(θ 는 기울기와 진행 방향 사이 각), 「올라갈 때만」은 cosθ > 0 일 때만 줄이고, 두 방식은 방향만 보고 반응하므로 기울기 모양과 배경 농도에 상관없다. 이 두 방식의 이론값은 정상 분포 p(θ) ∝ 1/λ(θ) 로 계산한 정확한 값이고, 대칭 방식에서 근사 vβ/3 와 거의 같다. 「적응 있음」은 기억 m 이 ln C 를 시간 상수 τm 으로 따라가고 λ = λ0[1 − G(ln C − m)] 로 반응한다(G 는 배경 1 배·지수 기울기에서 정상 상태 감도가 β 가 되도록 맞춤). 달리기 하나가 τm 보다 짧으면 기억이 정상 상태에 이르기 전에 방향이 바뀌므로 표류는 참고선 vβ/3 보다 작다. 지수 기울기에서는 배경 농도와 상관없이 같은 상대 기울기를 느끼지만, 선형 기울기에서는 배경이 높을수록 상대 기울기가 줄어 표류가 느려진다. 「기록」을 누르면 지금의 α 와 잰 D·표류 속도가 아래 그래프에 점으로 남는다 — α 를 바꾸어 가며 기록해 보자. 단순화: 구르기에 걸리는 시간은 0 으로 두었고, 길이 척도 ℓ = 500 µm, 계산 시간 간격 0.02 s, 화면은 실제의 5 배 빠르기이다.',
  init: function (api) {
    var NG = 3000, NF = 3000, NSHOW = 100, DT = 0.02, TMAX = 60, SPEED = 5, ELL = 500, TRAIL = 120;
    var st = { v: 25, tau: 1.0, alpha: 0.6, beta: 0.2, mode: 'sym', shape: 'exp', bg: 1, taum: 2 };
    var G, F, t, rec = [], hist, trails, rng;

    // 결정적 난수(같은 설정이면 같은 결과)
    function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var r = Math.imul(a ^ a >>> 15, 1 | a); r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r; return ((r ^ r >>> 14) >>> 0) / 4294967296; }; }
    function randDir(o, i) { var c = 2 * rng() - 1, s = Math.sqrt(1 - c * c), p = 2 * Math.PI * rng(); o[3 * i] = s * Math.cos(p); o[3 * i + 1] = s * Math.sin(p); o[3 * i + 2] = c; }
    function tumble(u, i, a) {
      var ux = u[3 * i], uy = u[3 * i + 1], uz = u[3 * i + 2];
      // ux 방향에 수직인 단위 벡터 두 개
      var ex, ey, ez;
      if (Math.abs(ux) < 0.9) { ex = 0; ey = uz; ez = -uy; } else { ex = -uz; ey = 0; ez = ux; }
      var n = Math.sqrt(ex * ex + ey * ey + ez * ez); ex /= n; ey /= n; ez /= n;
      var fx = uy * ez - uz * ey, fy = uz * ex - ux * ez, fz = ux * ey - uy * ex;
      var s = Math.sqrt(1 - a * a), p = 2 * Math.PI * rng(), cp = Math.cos(p) * s, sp = Math.sin(p) * s;
      u[3 * i] = a * ux + cp * ex + sp * fx; u[3 * i + 1] = a * uy + cp * ey + sp * fy; u[3 * i + 2] = a * uz + cp * ez + sp * fz;
    }
    function lnC(x) {   // 출발점(x = 0)의 배경 농도 = bg × C0, 길이 척도 ELL
      if (st.shape === 'exp') return Math.log(st.bg) + x / ELL;
      return Math.log(Math.max(0.01, st.bg + x / ELL));
    }
    function dirLam(c) { return st.mode === 'sym' ? 1 - st.beta * c : 1 - st.beta * Math.max(0, c); }
    function make(n, withMem) {
      var o = { n: n, x: new Float64Array(3 * n), u: new Float64Array(3 * n), m: withMem ? new Float64Array(n) : null };
      for (var i = 0; i < n; i++) {
        randDir(o.u, i);
        // 방향만 보는 방식은 처음부터 정상 분포 p(θ) ∝ 1/λ(θ) 에서 뽑아 출발 직후의 치우침을 없앤다(거절 표집)
        if (withMem && st.mode !== 'adapt') { while (rng() * (1 / (1 - st.beta)) > 1 / dirLam(o.u[3 * i])) randDir(o.u, i); }
        if (withMem) o.m[i] = lnC(0);
      }
      return o;
    }
    function reset() {
      rng = mulberry(12345);
      G = make(NG, true); F = make(NF, false); t = 0;
      hist = { t: [0], msd: [0], mx: [0] };
      trails = []; for (var i = 0; i < NSHOW; i++) trails.push([[0, 0]]);
    }
    function rateG(i) {
      var l0 = 1 / st.tau, c = G.u[3 * i], b = st.beta, lam;
      if (st.mode === 'sym') lam = l0 * (1 - b * c);
      else if (st.mode === 'up') lam = l0 * (1 - b * Math.max(0, c));
      else {
        var gain = b * ELL / (st.v * st.taum);
        lam = l0 * (1 - gain * (lnC(G.x[3 * i]) - G.m[i]));
      }
      return Math.max(0, lam);
    }
    function step() {
      var v = st.v, a = st.alpha, l0 = 1 / st.tau, i, p0 = 1 - Math.exp(-l0 * DT);
      for (i = 0; i < NF; i++) {
        F.x[3 * i] += v * F.u[3 * i] * DT; F.x[3 * i + 1] += v * F.u[3 * i + 1] * DT; F.x[3 * i + 2] += v * F.u[3 * i + 2] * DT;
        if (rng() < p0) tumble(F.u, i, a);
      }
      var adapt = st.mode === 'adapt', k = DT / st.taum;
      for (i = 0; i < NG; i++) {
        G.x[3 * i] += v * G.u[3 * i] * DT; G.x[3 * i + 1] += v * G.u[3 * i + 1] * DT; G.x[3 * i + 2] += v * G.u[3 * i + 2] * DT;
        if (adapt) G.m[i] += (lnC(G.x[3 * i]) - G.m[i]) * k;
        if (rng() < 1 - Math.exp(-rateG(i) * DT)) tumble(G.u, i, a);
      }
      t += DT;
    }
    function record() {
      var s = 0, i, mx = 0;
      for (i = 0; i < NF; i++) { var x = F.x[3 * i], y = F.x[3 * i + 1], z = F.x[3 * i + 2]; s += x * x + y * y + z * z; }
      for (i = 0; i < NG; i++) mx += G.x[3 * i];
      hist.t.push(t); hist.msd.push(s / NF); hist.mx.push(mx / NG);
      for (i = 0; i < NSHOW; i++) { var tr = trails[i]; tr.push([G.x[3 * i], G.x[3 * i + 1]]); if (tr.length > TRAIL) tr.shift(); }
    }
    function advance(simSec) {
      var n = Math.round(simSec / DT);
      for (var j = 0; j < n && t < TMAX - 1e-9; j++) { step(); if (Math.round(t / DT) % 10 === 0) record(); }
    }
    // 뒤쪽 절반의 기울기(최소 제곱)
    function slope(xs, ys) {
      var n = xs.length; if (n < 6) return NaN;
      var i0 = Math.floor(n / 2), sx = 0, sy = 0, sxx = 0, sxy = 0, m = 0;
      for (var i = i0; i < n; i++) { sx += xs[i]; sy += ys[i]; sxx += xs[i] * xs[i]; sxy += xs[i] * ys[i]; m++; }
      return (m * sxy - sx * sy) / (m * sxx - sx * sx);
    }
    function Dth() { return st.v * st.v * st.tau / (3 * (1 - st.alpha)); }
    // 방향만 보는 두 방식의 정확한 표류: v⟨cosθ⟩, p ∝ 1/λ
    function vdExact() {
      if (st.mode === 'adapt') return NaN;
      var n = 400, num = 0, den = 0;
      for (var j = 0; j < n; j++) {
        var c = -1 + (j + 0.5) * 2 / n, lam = dirLam(c);
        num += c / lam; den += 1 / lam;
      }
      return st.v * num / den;
    }
    function slope0(xs, ys) { var a = 0, b = 0; for (var i = 0; i < xs.length; i++) { a += xs[i] * ys[i]; b += xs[i] * xs[i]; } return xs.length > 5 ? a / b : NaN; }
    function meas() { return { D: slope(hist.t, hist.msd) / 6, vd: slope0(hist.t, hist.mx) }; }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.05 : 0.66; }, label: '유인 물질 기울기 위의 세균 궤적, 평균 제곱 변위, 평균 위치, 기록 그래프' });
    var ctx = cv.ctx;
    var rD = api.readout('확산 계수 D ');
    var rV = api.readout('표류 속도 ');
    var rT = api.readout('시간 ');

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        var h1 = Math.round(h * 0.34), gh = (h - h1 - 150) / 3;
        return { tr: { x: 6, y: 6, w: w - 12, h: h1 - 12 },
          g1: { x: 52, y: h1 + 14, w: w - 70, h: gh }, g2: { x: 52, y: h1 + gh + 64, w: w - 70, h: gh }, g3: { x: 52, y: h1 + 2 * gh + 114, w: w - 104, h: gh } };
      }
      var a = Math.round(w * 0.44), gh = (h - 130) / 3;
      return { tr: { x: 6, y: 6, w: a - 12, h: h - 12 },
        g1: { x: a + 56, y: 12, w: w - a - 110, h: gh }, g2: { x: a + 56, y: gh + 56, w: w - a - 110, h: gh }, g3: { x: a + 56, y: 2 * gh + 100, w: w - a - 110, h: gh } };
    }
    function nice(v) { var p = Math.pow(10, Math.floor(Math.log10(v))), r = v / p; return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * p; }
    function fmt(v) { return Math.abs(v) >= 1e4 ? (v / 1e3).toFixed(0) + 'k' : String(+v.toFixed(2)); }
    function frame(T, R, xr, yr, xt, yt, xl, yl) {
      var X = function (v) { return R.x + (v - xr[0]) / (xr[1] - xr[0]) * R.w; }, Y = function (v) { return R.y + R.h - (v - yr[0]) / (yr[1] - yr[0]) * R.h; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), R.y); ctx.lineTo(X(v), R.y + R.h); ctx.stroke(); });
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(R.x, Y(v)); ctx.lineTo(R.x + R.w, Y(v)); ctx.stroke(); });
      ctx.strokeStyle = T.figInk; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      xt.forEach(function (v) { ctx.fillText(fmt(v), X(v), R.y + R.h + 3); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      yt.forEach(function (v) { ctx.fillText(fmt(v), R.x - 4, Y(v)); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      if (xl) ctx.fillText(xl, R.x + R.w / 2, R.y + R.h + 16);
      ctx.save(); ctx.translate(R.x - 40, R.y + R.h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
      return { X: X, Y: Y };
    }
    function ticks(max) { var s = nice(max / 4), o = []; for (var v = 0; v <= max + 1e-9; v += s) o.push(+v.toFixed(6)); return o; }
    function line(A, xs, ys, col, w, dash) {
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.beginPath();
      for (var i = 0; i < xs.length; i++) { var X = A.X(xs[i]), Y = A.Y(ys[i]); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.stroke(); ctx.setLineDash([]);
    }
    function legend(R, items) {
      ctx.font = '11px ' + api.tokens().fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      items.forEach(function (it, k) {   // 곡선 위에 놓여도 읽히게 옅은 바탕을 깐다
        ctx.fillStyle = api.tokens().figPanel; ctx.globalAlpha = 0.8; ctx.fillRect(R.x + 4, R.y + 3 + 14 * k, ctx.measureText(it[0]).width + 5, 14); ctx.globalAlpha = 1;
        ctx.fillStyle = it[1]; ctx.fillText(it[0], R.x + 6, R.y + 10 + 14 * k); });
    }

    function draw() {
      var T = api.tokens(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      // ── 궤적 화면: 배경 음영(오른쪽으로 진해짐) ──
      var R = L.tr, half = 600, sc = Math.min(R.w, R.h) / (2 * half), cx = R.x + R.w / 2, cy = R.y + R.h / 2;
      var halfX = R.w / 2 / sc;
      var nb = 40;
      for (var b = 0; b < nb; b++) {
        var x0 = -halfX + 2 * halfX * b / nb, xm = x0 + halfX / nb;
        var lc = lnC(xm), lo = lnC(-halfX), hi = lnC(halfX), f = (lc - lo) / Math.max(1e-9, hi - lo);
        ctx.fillStyle = T.figGreen; ctx.globalAlpha = 0.04 + 0.28 * Math.max(0, Math.min(1, f));
        var pa = Math.round(cx + x0 * sc), pb = Math.round(cx + (x0 + 2 * halfX / nb) * sc);   // 칸이 겹쳐 줄무늬가 생기지 않게 화소에 맞춘다
        ctx.fillRect(pa, R.y, pb - pa, R.h);
      }
      ctx.globalAlpha = 1; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.save(); ctx.beginPath(); ctx.rect(R.x, R.y, R.w, R.h); ctx.clip();
      ctx.lineWidth = 1; ctx.strokeStyle = T.figBlue; ctx.globalAlpha = 0.55;
      trails.forEach(function (tr) {
        ctx.beginPath();
        for (var i = 0; i < tr.length; i++) { var X = cx + tr[i][0] * sc, Y = cy - tr[i][1] * sc; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
        ctx.stroke();
      });
      ctx.globalAlpha = 1; ctx.fillStyle = T.figInk;
      trails.forEach(function (tr) { var p = tr[tr.length - 1]; ctx.beginPath(); ctx.arc(cx + p[0] * sc, cy - p[1] * sc, 2, 0, 7); ctx.fill(); });
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - 6, cy); ctx.lineTo(cx + 6, cy); ctx.moveTo(cx, cy - 6); ctx.lineTo(cx, cy + 6); ctx.stroke();
      // 평균 x 표시
      var mx = hist.mx[hist.mx.length - 1];
      ctx.strokeStyle = T.figRed; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(cx + mx * sc, R.y); ctx.lineTo(cx + mx * sc, R.y + R.h); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText('유인 물질 → 진해짐 (' + (st.mode === 'adapt' ? (st.shape === 'exp' ? '지수' : '선형') + ' 기울기' : '방향만 보고 반응') + ')', R.x + 6, R.y + 6);
      ctx.fillStyle = T.figRed; ctx.fillText('┆ 평균 x, ✚ 출발점', R.x + 6, R.y + 22);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
      var bar = 200 * sc; ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(R.x + R.w - 10 - bar, R.y + R.h - 10); ctx.lineTo(R.x + R.w - 10, R.y + R.h - 10); ctx.stroke();
      ctx.fillText('200 µm', R.x + R.w - 10, R.y + R.h - 14);

      // ── ① ⟨r²⟩ ──
      var Dt = Dth(), m1 = Math.max(6 * Dt * TMAX, Math.max.apply(null, hist.msd)) * 1.05;
      var A = frame(T, L.g1, [0, TMAX], [0, m1], [0, 20, 40, 60], ticks(m1), '', '⟨r²⟩ (µm²)');
      line(A, [0, TMAX], [0, 6 * Dt * TMAX], T.figMuted, 1.6, [6, 4]);
      line(A, hist.t, hist.msd, T.figBlue, 2.2);
      legend(L.g1, [['— 기울기 없음(3000 마리)', T.figBlue], ['- - 6Dt, D = v²τ/[3(1 − α)] = ' + Dt.toFixed(0) + ' µm²/s', T.figMuted]]);
      // ── ② ⟨x⟩ ──
      var vth = st.mode === 'adapt' ? st.v * st.beta / 3 : vdExact();
      var yM = Math.max(vth * TMAX * 1.6, 20), yMin = -yM * 0.25;
      var yt = ticks(yM).filter(function (v) { return v <= yM; });
      var B = frame(T, L.g2, [0, TMAX], [yMin, yM], [0, 20, 40, 60], yt, '시간 t (s)', '평균 x (µm)');
      line(B, [0, TMAX], [0, 0], T.figLine, 1);
      line(B, [0, TMAX], [0, vth * TMAX], T.figMuted, 1.6, [6, 4]);
      var my = hist.mx.map(function (v) { return Math.max(yMin, Math.min(yM, v)); });
      line(B, hist.t, my, T.figRed, 2.2);
      legend(L.g2, [['— 기울기 속(3000 마리)', T.figRed], ['- - ' + (st.mode === 'adapt' ? '참고 vβ/3 = ' : '이론 v⟨cosθ⟩ = ') + vth.toFixed(2) + ' µm/s' + (st.mode === 'sym' ? ' (근사 vβ/3 = ' + (st.v * st.beta / 3).toFixed(2) + ')' : ''), T.figMuted]]);
      // ── ③ 기록 ──
      var dmax = 0; rec.forEach(function (p) { dmax = Math.max(dmax, p.D); });
      dmax = Math.max(dmax, st.v * st.v * st.tau / (3 * 0.2)) * 1.08;
      var R3 = L.g3, C = frame(T, R3, [0, 0.8], [0, dmax], [0, 0.2, 0.4, 0.6, 0.8], ticks(dmax), 'α (구르기 뒤 평균 코사인)', 'D (µm²/s)');
      var xs = [], ys = []; for (var a = 0; a <= 0.8001; a += 0.02) { xs.push(a); ys.push(st.v * st.v * st.tau / (3 * (1 - a))); }
      line(C, xs, ys, T.figBlue, 1.4, [5, 4]);
      // 오른쪽 축: 표류 속도
      var vmax = Math.max(4, vth * 2.2); rec.forEach(function (p) { vmax = Math.max(vmax, p.vd * 1.2); });
      var VY = function (v) { return R3.y + R3.h - v / vmax * R3.h; };
      ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ticks(vmax).forEach(function (v) { if (v <= vmax) ctx.fillText(fmt(v), R3.x + R3.w + 4, VY(v)); });
      ctx.save(); ctx.translate(R3.x + R3.w + 30, R3.y + R3.h / 2); ctx.rotate(Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('표류 속도 (µm/s)', 0, 0); ctx.restore();
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(R3.x, VY(vth)); ctx.lineTo(R3.x + R3.w, VY(vth)); ctx.stroke(); ctx.setLineDash([]);
      rec.forEach(function (p) {
        ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(C.X(p.a), C.Y(Math.min(p.D, dmax)), 4.5, 0, 7); ctx.fill();
        ctx.fillStyle = T.figRed; ctx.fillRect(C.X(p.a) - 4, VY(Math.max(0, Math.min(vmax, p.vd))) - 4, 8, 8);
      });
      legend(R3, [['● 잰 D, - - 이론 D(α)', T.figBlue], ['■ 잰 표류 속도, - - ' + (st.mode === 'adapt' ? '참고 vβ/3' : '이론'), T.figRed]]);
      if (!rec.length) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('「기록」을 누르면 점이 찍힌다', R3.x + R3.w / 2, R3.y + R3.h / 2 + 14); }
    }
    function readouts() {
      var m = meas();
      rD.set(isFinite(m.D) ? m.D.toFixed(0) + ' µm²/s (이론 ' + Dth().toFixed(0) + ')' : '—');
      rV.set(isFinite(m.vd) ? m.vd.toFixed(2) + ' µm/s' + (st.mode !== 'adapt' ? ' (이론 ' + vdExact().toFixed(2) + ')' : '') : '—');
      rT.set(t.toFixed(1) + ' / ' + TMAX + ' s');
    }
    var acc = 0;
    var loop = api.loop(function (dt) {
      if (t >= TMAX - 1e-9) { loop.pause(); readouts(); draw(); return; }
      acc += dt * SPEED;
      var n = Math.floor(acc / DT + 1e-9); acc -= n * DT;
      advance(n * DT); readouts(); draw();
    });
    function restart(clearRec) {
      if (clearRec) rec = [];
      reset();
      if (api.reduced) { advance(TMAX); } else loop.play();
      readouts(); draw();
    }
    api.onResize(draw);

    var g1 = api.group();
    api.slider({ parent: g1, id: 'mj-rtc-v', label: '달리기 속력 v', min: 10, max: 40, step: 1, value: st.v, format: function (v) { return v + ' µm/s'; }, onInput: function (v) { st.v = v; restart(true); } });
    api.slider({ parent: g1, id: 'mj-rtc-tau', label: '평균 달리기 시간 τ', min: 0.2, max: 3, step: 0.1, value: st.tau, format: function (v) { return v.toFixed(1) + ' s'; }, onInput: function (v) { st.tau = v; restart(true); } });
    api.slider({ parent: g1, id: 'mj-rtc-alpha', label: '구르기 뒤 평균 코사인 α', min: 0, max: 0.8, step: 0.01, value: st.alpha, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.alpha = v; restart(false); } });
    api.slider({ parent: g1, id: 'mj-rtc-beta', label: '기울기 감도 β', min: 0, max: 0.5, step: 0.01, value: st.beta, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.beta = v; restart(true); } });
    var g2 = api.group();
    var modeBtns = {};
    [['sym', '대칭'], ['up', '올라갈 때만 줄임'], ['adapt', '적응 있음']].forEach(function (m) {
      modeBtns[m[0]] = api.button(m[1], function () { st.mode = m[0]; syncBtns(); restart(true); }, { parent: g2, toggle: true });
    });
    var g3 = api.group();
    var shapeBtns = {};
    [['exp', '지수 기울기'], ['lin', '선형 기울기']].forEach(function (m) {
      shapeBtns[m[0]] = api.button(m[1], function () { st.shape = m[0]; syncBtns(); restart(true); }, { parent: g3, toggle: true });
    });
    api.slider({ parent: g3, id: 'mj-rtc-bg', label: '출발점 배경 농도(C₀ 의 배수)', min: 0, max: 2, step: 0.5, value: 0, format: function (v) { return '×' + Math.round(Math.pow(10, v)); }, onInput: function (v) { st.bg = Math.pow(10, v); restart(true); } });
    api.slider({ parent: g3, id: 'mj-rtc-taum', label: '적응 기억 시간 τm', min: 1, max: 5, step: 0.5, value: st.taum, format: function (v) { return v.toFixed(1) + ' s'; }, onInput: function (v) { st.taum = v; restart(true); } });
    var g4 = api.group();
    api.button('기록', function () {
      var m = meas(); if (!isFinite(m.D) || t < 10) return;
      rec.push({ a: st.alpha, D: m.D, vd: m.vd }); if (rec.length > 30) rec.shift(); draw();
    }, { parent: g4, primary: true });
    api.button('다시 시작', function () { restart(false); }, { parent: g4 });
    api.button('기록 지우기', function () { rec = []; draw(); }, { parent: g4 });
    function syncBtns() {
      Object.keys(modeBtns).forEach(function (k) { modeBtns[k].setAttribute('aria-pressed', String(k === st.mode)); });
      Object.keys(shapeBtns).forEach(function (k) { shapeBtns[k].setAttribute('aria-pressed', String(k === st.shape)); });
    }
    syncBtns();
    restart(true);
  },
});
