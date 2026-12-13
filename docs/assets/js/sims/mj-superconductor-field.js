/* 고체물리학 8 초전도와 응집 물질의 새 주제: 초전도체 속 자기장 — κ·온도·외부 장·판 두께를 바꾸며
   상도표의 위치, 판 속 장 B(x)(마이스너) 또는 소용돌이 격자(혼합 상태), 자기화 곡선 −M(H) 위의 점을 본다 */
(function () {
  var K0 = 1 / Math.SQRT2, TAU = 2 * Math.PI;
  // ── 물리(장의 단위: 열역학적 임계장 B_c(0)) ──
  var PHYS = {
    Bc: function (t) { return t < 1 ? 1 - t * t : 0; },
    lam: function (t) { return t < 1 ? 1 / Math.sqrt(1 - Math.pow(t, 4)) : Infinity; },   // λ_L(T)/λ_L(0), 2유체 모형
    // B_c1/B_c: 큰 κ 에서 (ln κ + 0.5)/(√2κ), κ = 1/√2 에서 1 이 되게 이은 단순 보간
    c1: function (k) { var g = (Math.log(k) + 0.5) / (Math.SQRT2 * k), g0 = (Math.log(K0) + 0.5) / 1; return Math.min(1, g + (1 - g0) * Math.exp(-3 * (k - K0))); },
    c2: function (k) { return Math.SQRT2 * k; },   // B_c2/B_c
    // 평형 −μ0M(H): 1종은 H < B_c 에서 H, 2종은 B_c1 까지 H, 그 뒤 B_c1(1 − u)^p (u = (H − B_c1)/(B_c2 − B_c1)).
    // p 는 곡선 아래 넓이가 B_c²/2(응축 에너지)가 되게 정한다.
    pexp: function (k) { var c1 = PHYS.c1(k), c2 = PHYS.c2(k); var den = 0.5 - 0.5 * c1 * c1; if (den <= 1e-9) return 1; return Math.max(0.05, c1 * (c2 - c1) / den - 1); },
    mEq: function (H, k, t) {
      var Bc = PHYS.Bc(t); if (Bc <= 0) return 0;
      if (k < K0) return H < Bc ? H : 0;
      var b1 = PHYS.c1(k) * Bc, b2 = PHYS.c2(k) * Bc;
      if (H <= b1) return H; if (H >= b2) return 0;
      return b1 * Math.pow(1 - (H - b1) / (b2 - b1), PHYS.pexp(k));
    },
    area: function (k) { var b2 = k < K0 ? 1 : PHYS.c2(k), n = 4000, s = 0; for (var q = 0; q < n; q++) { var H = (q + 0.5) / n * b2 * 1.01; s += PHYS.mEq(H, k, 0) * b2 * 1.01 / n; } return s; },
    // 판 속 장(마이스너): B(x)/B0 = cosh(x/λ)/cosh(d/2λ), 평균 (2λ/d) tanh(d/2λ)
    slab: function (x, d) { return Math.cosh(x) / Math.cosh(d / 2); },
    slabMean: function (d) { return 2 / d * Math.tanh(d / 2); },
    // 소용돌이 간격(λ(T) 단위): Φ0/λ² = 2√2π B_c(T)/κ  →  a_v/λ = √(2Φ0/(√3 B))/λ
    av: function (B, k, t) { return Math.sqrt(2 * 2 * Math.SQRT2 * Math.PI * PHYS.Bc(t) / (k * Math.sqrt(3) * B)); },
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = PHYS; return; }

  Sims.register('mj-superconductor-field', {
    title: '초전도체 속 자기장 — 1종과 2종, 판 속 장, 소용돌이 격자, 자기화 곡선',
    caption: 'κ = λ_L/ξ 를 1/√2 보다 작게 하면 1종, 크게 하면 2종이다. 외부 장을 올리면 1종은 B_c(T) 까지 장을 밀어내다(가운데: 판 속 장 cosh 분포) 한꺼번에 정상 상태가 되고, ' +
      '2종은 B_c1 에서 소용돌이가 들어오기 시작해(가운데: 위에서 본 삼각형 격자, 밀도 B/Φ₀, 간격 a_v = √(2Φ₀/√3B)) B_c2 에서 정상 상태가 된다. 온도를 올리면 λ_L 이 길어져 얇은 판에 장이 더 깊이 들어온다. ' +
      '‘선속 고정’을 켜고 장을 올렸다 내리면 소용돌이가 붙잡혀 들어오고 나가기가 늦어져 −M(H) 에 이력이 생기고, 장을 0 으로 내려도 선속이 남는다. ' +
      '단순화: B_c(T) = B_c(0)(1 − t²), λ_L(T) = λ_L(0)/√(1 − t⁴), κ 는 온도에 무관, B_c2 = √2κB_c, B_c1 은 (ln κ + 0.5)B_c/√2κ 를 κ = 1/√2 에서 B_c 와 잇는 보간, 혼합 상태의 −M 은 넓이가 응축 에너지 B_c²/2μ₀ 가 되게 고른 매끈한 곡선(실제의 B_c1 바로 위 급한 떨어짐과 B_c2 근처의 직선 꼴은 나타내지 않음), 소멸 자기장(반자기 계수) 효과와 중간 상태는 무시, 선속 고정은 평균 장이 평형값에서 ±(고정 세기)까지만 벗어날 수 있다는 빈 모형식 근사이다. 장의 단위는 열역학적 임계장 B_c(0).',
    init: function (api) {
      var st = { lk: Math.log10(5), t: 0.3, h: 0.25, d: 10, pin: false, Bin: null, trace: [], sweep: null };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.46; }, label: '상도표, 판 속 장 또는 소용돌이 격자, 자기화 곡선' });
      var ctx = cv.ctx;
      var rS = api.readout('상태'), rK = api.readout('κ, 종류'), rL = api.readout('λ_L(T)/λ_L(0)'), rB = api.readout('판 속 장'), rV = api.readout('소용돌이');
      function kap() { return Math.pow(10, st.lk); }
      function top() { var k = kap(); return k < K0 ? 1 : PHYS.c2(k); }    // 장 슬라이더의 기준(T = 0 의 상한)
      function H() { return st.h * top(); }
      var g1 = api.group();
      api.slider({ parent: g1, id: 'mj-superconductor-field-k', label: 'κ = λ_L/ξ (로그, 경계 1/√2 = 0.71)', min: -1, max: Math.log10(50), step: 0.01, value: st.lk, format: function (v) { var k = Math.pow(10, v); return k.toFixed(k < 1 ? 2 : 1) + (k < K0 ? ' (1종)' : ' (2종)'); }, onInput: function (v) { st.lk = v; reset(); } });
      api.slider({ parent: g1, id: 'mj-superconductor-field-t', label: '온도 T/T_c', min: 0, max: 1.2, step: 0.01, value: st.t, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.t = v; st.trace = []; update(); } });
      var sH = api.slider({ parent: g1, id: 'mj-superconductor-field-h', label: '외부 장 μ₀H (1종: ÷B_c(0), 2종: ÷B_c2(0))', min: 0, max: 1.2, step: 0.005, value: st.h, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.h = v; update(); } });
      api.slider({ parent: g1, id: 'mj-superconductor-field-d', label: '판 두께 d/λ_L(0)', min: 1, max: 50, step: 0.5, value: st.d, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.d = v; draw(); } });
      var g2 = api.group();
      var bSw = api.button('장 올렸다 내리기', function () { startSweep(); }, { parent: g2, primary: true });
      var bPin = api.button('선속 고정: 끔', function () { st.pin = !st.pin; bPin.textContent = '선속 고정: ' + (st.pin ? '켬' : '끔'); bPin.setAttribute('aria-pressed', st.pin ? 'true' : 'false'); reset(); }, { parent: g2, toggle: true });

      function reset() { st.Bin = null; st.trace = []; update(); }
      // 고정 세기: 평형 장에서 ±0.08(B_c2 − B_c1) 까지 벗어날 수 있다. 정상 상태(H ≥ B_c2)에서는 고정이 없다.
      function pin0() { var k = kap(); return 0.08 * (PHYS.c2(k) - PHYS.c1(k)); }
      function pinStrength() { var k = kap(), Bc = PHYS.Bc(st.t); return (st.pin && k >= K0 && H() < PHYS.c2(k) * Bc) ? pin0() * Bc : 0; }
      function update() {
        var k = kap(), Hh = H(), Beq = Hh - PHYS.mEq(Hh, k, st.t);
        if (st.t >= 1) Beq = Hh;
        var D = pinStrength();
        if (st.Bin === null || D === 0) st.Bin = Beq;
        else st.Bin = Math.min(Math.max(st.Bin, Beq - D), Beq + D);
        st.Bin = Math.max(st.Bin, 0);
        if (st.sweep || st.trace.length) st.trace.push([Hh, Hh - st.Bin]);
        draw();
      }
      function startSweep() {
        st.trace = []; st.Bin = null; st.h = 0; sH.set(0);
        st.sweep = { ph: 0 };
        if (api.reduced) { for (var q = 0; q <= 120; q++) { st.h = q / 100; sH.set(st.h); } for (q = 119; q >= 0; q--) { st.h = q / 100; sH.set(st.h); } st.sweep = null; draw(); }
        else L.play();
      }
      var L = api.loop(function (dt) {
        if (!(dt > 0) || !st.sweep) { L.pause(); return; }
        var S = st.sweep; S.ph += dt / 4;   // 올리기 4 초, 내리기 4 초
        var h = S.ph < 1 ? 1.2 * S.ph : 1.2 * Math.max(0, 2 - S.ph);
        st.h = h; sH.set(h);
        if (S.ph >= 2) { st.sweep = null; L.pause(); }
      });
      L.pause();

      function txt(s, x, y, col, al, sz, bold) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (bold ? 'bold ' : '') + (sz || 12) + 'px ' + api.tokens().fontBody; ctx.fillText(s, x, y); }
      function dot(x, y, col, r) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r || 5, 0, TAU); ctx.fill(); }
      function frame(T, R, xr, yr, xl, yl, xt, yt) {
        var X = function (x) { return R.x + (x - xr[0]) / (xr[1] - xr[0]) * R.w; }, Y = function (y) { return R.y + R.h - (y - yr[0]) / (yr[1] - yr[0]) * R.h; };
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(R.x, R.y, R.w, R.h);
        (xt || []).forEach(function (t) { txt(f2(t), X(t), R.y + R.h + 14, T.figInk, 'center', 11); });
        (yt || []).forEach(function (t) { txt(f2(t), R.x - 4, Y(t) + 4, T.figInk, 'right', 11); });
        txt(xl, R.x + R.w, R.y + R.h + 28, T.figInk, 'right', 12); txt(yl, R.x, R.y - 6, T.figInk, 'left', 12);
        return { X: X, Y: Y };
      }
      function f2(t) { return Math.abs(t - Math.round(t)) < 1e-9 ? String(Math.round(t)) : (t < 10 ? t.toFixed(2).replace(/0$/, '') : t.toFixed(0)); }
      function path(A, xs, f, col, lw, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = lw || 2; ctx.setLineDash(dash || []); ctx.beginPath();
        var on = false;
        xs.forEach(function (x) { var y = f(x); if (!isFinite(y)) { on = false; return; } if (on) ctx.lineTo(A.X(x), A.Y(y)); else { ctx.moveTo(A.X(x), A.Y(y)); on = true; } });
        ctx.stroke(); ctx.setLineDash([]);
      }
      function range(a, b, n) { var r = []; for (var q = 0; q <= n; q++) r.push(a + (b - a) * q / n); return r; }

      function layout(w, h) {
        if (w < 560) { var ph = (h - 30) / 3; return [{ x: 46, y: 22, w: w - 62, h: ph - 52 }, { x: 10, y: ph + 14, w: w - 20, h: ph - 10 }, { x: 46, y: 2 * ph + 34, w: w - 62, h: ph - 56 }]; }
        var cw = w / 3; return [{ x: 46, y: 24, w: cw - 62, h: h - 70 }, { x: cw + 8, y: 10, w: cw - 16, h: h - 20 }, { x: 2 * cw + 46, y: 24, w: cw - 60, h: h - 70 }];
      }

      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h; ctx.clearRect(0, 0, w, h);
        var Ls = layout(w, h), k = kap(), tI = k < K0, t = st.t, Hh = H(), tp = top();
        var Bc = PHYS.Bc(t), b1 = tI ? Bc : PHYS.c1(k) * Bc, b2 = tI ? Bc : PHYS.c2(k) * Bc;
        var state = t >= 1 || Hh >= b2 ? '정상' : (st.Bin > 1e-6 * tp ? (Hh <= b1 ? '마이스너 + 갇힌 소용돌이' : '혼합(소용돌이)') : '마이스너');
        if (!tI && Hh > b1 && Hh < b2) state = '혼합(소용돌이)';
        // ── 왼쪽: 상도표 ──
        var A = frame(T, Ls[0], [0, 1.2], [0, 1.25], 'T/T_c', 'μ₀H/' + (tI ? 'B_c(0)' : 'B_c2(0)'), [0, 0.5, 1], [0, 0.5, 1]);
        var ts = range(0, 1, 120);
        if (tI) {
          ctx.fillStyle = T.figSoftBlue; ctx.beginPath(); ctx.moveTo(A.X(0), A.Y(0)); ts.forEach(function (x) { ctx.lineTo(A.X(x), A.Y(PHYS.Bc(x))); }); ctx.closePath(); ctx.fill();
          path(A, ts, PHYS.Bc, T.figBlue, 2.2); txt('B_c(T)', A.X(0.5), A.Y(0.86) - 4, T.figBlue, 'left', 11);
          txt('마이스너', A.X(0.08), A.Y(0.25), T.figBlue, 'left', 11);
        } else {
          var r1 = PHYS.c1(k) / PHYS.c2(k), r0 = 1 / PHYS.c2(k);
          ctx.fillStyle = T.figSoftViolet; ctx.beginPath(); ctx.moveTo(A.X(0), A.Y(0)); ts.forEach(function (x) { ctx.lineTo(A.X(x), A.Y(PHYS.Bc(x))); }); ctx.closePath(); ctx.fill();
          ctx.fillStyle = T.figSoftBlue; ctx.beginPath(); ctx.moveTo(A.X(0), A.Y(0)); ts.forEach(function (x) { ctx.lineTo(A.X(x), A.Y(r1 * PHYS.Bc(x))); }); ctx.closePath(); ctx.fill();
          path(A, ts, PHYS.Bc, T.figViolet, 2.2); path(A, ts, function (x) { return r1 * PHYS.Bc(x); }, T.figBlue, 2.2);
          path(A, ts, function (x) { return r0 * PHYS.Bc(x); }, T.figMuted, 1.2, [4, 4]);
          txt('B_c2(T)', A.X(0.42), A.Y(0.84) - 4, T.figViolet, 'left', 11); txt('혼합', A.X(0.12), A.Y(0.45), T.figViolet, 'left', 11);
          txt('B_c1', A.X(0.02), A.Y(r1) - 4, T.figBlue, 'left', 11);
        }
        txt('정상', A.X(0.85), A.Y(1.1), T.figInk, 'left', 11);
        dot(A.X(Math.min(t, 1.2)), A.Y(Math.min(st.h, 1.25)), T.figRed, 6);
        // ── 가운데 ──
        var C = Ls[1], lt = PHYS.lam(t);
        if (state === '마이스너') drawSlab(T, C, st.d / lt);
        else if (state === '정상') { ctx.fillStyle = T.figSoftRed; ctx.fillRect(C.x, C.y + 20, C.w, C.h - 40); txt('정상 상태: 장이 고르게 들어온다(B = μ₀H)', C.x + C.w / 2, C.y + C.h / 2, T.figInk, 'center', 12); }
        else drawLattice(T, C, st.Bin, k, t);
        // ── 오른쪽: −M(H) ──
        var hmax = 1.2 * tp, mmax = Math.max(tI ? 1 : PHYS.c1(k), 0.02) * 1.15;
        if (st.pin && !tI) mmax = (PHYS.c1(k) + pin0()) * 1.1;
        var M = frame(T, Ls[2], [0, hmax], [st.pin && !tI ? -pin0() * 1.1 : 0, mmax], 'μ₀H/B_c(0)', '−μ₀M/B_c(0)', [0, tp], [0, +(tI ? 1 : PHYS.c1(k)).toFixed(2)]);
        if (st.pin && !tI) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(M.X(0), M.Y(0)); ctx.lineTo(M.X(hmax), M.Y(0)); ctx.stroke(); }
        path(M, range(0, hmax, 600), function (x) { return PHYS.mEq(x, k, t); }, T.figMuted, 1.6, [5, 4]);
        if (st.trace.length > 1) { ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2.2; ctx.beginPath(); st.trace.forEach(function (p, q) { var x = M.X(p[0]), y = M.Y(Math.max(Math.min(p[1], mmax), -mmax)); if (q) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke(); }
        dot(M.X(Hh), M.Y(Math.max(Math.min(Hh - st.Bin, mmax), -mmax)), T.figRed, 6);
        txt('점선: 평형(T = ' + t.toFixed(2) + ')', M.X(hmax) - 2, M.Y(mmax) + 14, T.figMuted, 'right', 11);
        if (st.trace.length > 1) txt('주황: 지나온 길', M.X(hmax) - 2, M.Y(mmax) + 28, T.figAmber, 'right', 11);
        // 읽기
        rS.set(state); rK.set(k.toFixed(k < 1 ? 2 : 1) + (tI ? ' → 1종' : ' → 2종'));
        rL.set(isFinite(lt) ? lt.toFixed(2) : '∞(T ≥ T_c)');
        if (state === '마이스너') rB.set('가운데 B/B₀ = ' + PHYS.slab(0, st.d / lt).toFixed(3) + ', 평균 ' + PHYS.slabMean(st.d / lt).toFixed(3));
        else rB.set(state === '정상' ? '평균 B/μ₀H = 1' : (Hh > 0 ? '평균 B/μ₀H = ' + (st.Bin / Hh).toFixed(3) : '남은 평균 B = ' + st.Bin.toFixed(3) + ' B_c(0)'));
        if (state.indexOf('소용돌이') >= 0 || state.indexOf('혼합') >= 0) { var a = PHYS.av(st.Bin, k, t); rV.set('a_v/λ_L(T) = ' + a.toFixed(2) + ', a_v/ξ(T) = ' + (a * k).toFixed(1)); } else rV.set('—');
      }
      function drawSlab(T, C, dl) {
        var R = { x: C.x + 34, y: C.y + 26, w: C.w - 44, h: C.h - 70 };
        var X = function (u) { return R.x + (u + 1) / 2 * R.w; }, Y = function (b) { return R.y + R.h - b * R.h; };
        ctx.fillStyle = T.figSoftTeal; ctx.fillRect(X(-0.8), R.y, X(0.8) - X(-0.8), R.h);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(R.x, R.y + R.h); ctx.lineTo(R.x + R.w, R.y + R.h); ctx.moveTo(R.x, R.y); ctx.lineTo(R.x, R.y + R.h); ctx.stroke();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(X(-1), Y(1)); ctx.lineTo(X(-0.8), Y(1)); ctx.moveTo(X(0.8), Y(1)); ctx.lineTo(X(1), Y(1)); ctx.stroke();
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.4; ctx.beginPath();
        for (var q = 0; q <= 300; q++) { var u = -0.8 + 1.6 * q / 300, x = u / 0.8 * dl / 2, b = PHYS.slab(x, dl); if (q) ctx.lineTo(X(u), Y(b)); else ctx.moveTo(X(u), Y(b)); }
        ctx.stroke();
        txt('B/B₀', R.x - 30, R.y + R.h / 2, T.figInk, 'left', 11); txt('1', R.x - 4, Y(1) + 4, T.figInk, 'right', 11); txt('0', R.x - 4, Y(0) + 4, T.figInk, 'right', 11);
        txt('−d/2', X(-0.8), R.y + R.h + 14, T.figInk, 'center', 11); txt('d/2', X(0.8), R.y + R.h + 14, T.figInk, 'center', 11); txt('0', X(0), R.y + R.h + 14, T.figInk, 'center', 11);
        txt('판 단면의 장 (d/λ_L(T) = ' + dl.toFixed(1) + ')', C.x + C.w / 2, C.y + 14, T.figInk, 'center', 12);
        txt('마이스너 상태: λ_L 안쪽만 장이 스며든다', C.x + C.w / 2, C.y + C.h - 6, T.figMuted, 'center', 11);
      }
      function drawLattice(T, C, B, k, t) {
        var top0 = C.y + 22, size = Math.min(C.w - 20, C.h - 50), x0 = C.x + (C.w - size) / 2, y0 = top0;
        var a = PHYS.av(Math.max(B, 1e-9), k, t), xi = 1 / k;  // λ(T) 단위
        var Wl = Math.max(5.2 * a, 3);     // 창의 한 변(λ 단위)
        if (Wl > 60) Wl = 60;
        var px = size / Wl, n = 72, cell = size / n;
        // 소용돌이 위치(삼각 격자)
        var vs = [], rows = Math.ceil(Wl / (a * Math.sqrt(3) / 2)) + 4, cols = Math.ceil(Wl / a) + 4;
        for (var j = -2; j < rows; j++) for (var i = -2; i < cols; i++) vs.push([(i + (j & 1) * 0.5) * a, j * a * Math.sqrt(3) / 2]);
        // 장: Σ K0(√(r² + ξ²)/1) 꼴(λ 단위), 여기서는 exp(−R)/√(R + 0.3) 로 어림
        var img = [], mx = 0, mn = 1e9;
        for (var yy = 0; yy < n; yy++) for (var xx = 0; xx < n; xx++) {
          var X = (xx + 0.5) / n * Wl, Y = (yy + 0.5) / n * Wl, s = 0;
          for (var q = 0; q < vs.length; q++) { var dx = X - vs[q][0], dy = Y - vs[q][1]; if (Math.abs(dx) > 6 || Math.abs(dy) > 6) continue; var R = Math.sqrt(dx * dx + dy * dy + xi * xi); s += Math.exp(-R) / Math.sqrt(R + 0.3); }
          img.push(s); if (s > mx) mx = s; if (s < mn) mn = s;
        }
        // 색의 진하기: 창 안의 가장 약한 곳 → 옅게, 심 → 진하게(장의 높낮이만 보인다)
        for (q = 0; q < img.length; q++) {
          var v = mx > mn ? (img[q] - mn) / (mx - mn) : 1;
          ctx.globalAlpha = 0.12 + 0.88 * Math.max(0, Math.min(1, v));
          ctx.fillStyle = T.figRed; ctx.fillRect(x0 + (q % n) * cell, y0 + Math.floor(q / n) * cell, cell + 0.6, cell + 0.6);
        }
        ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, size, size);
        var rc = Math.max(1.5, xi * px);
        vs.forEach(function (v) { var X = x0 + v[0] * px, Y = y0 + v[1] * px; if (X < x0 - rc || X > x0 + size + rc || Y < y0 - rc || Y > y0 + size + rc) return; if (X > x0 && X < x0 + size && Y > y0 && Y < y0 + size) dot(X, Y, T.figInk, rc); });
        // 눈금 막대: λ_L(T)
        var bar = px; var lab = 'λ_L(T)';
        if (bar > size * 0.6) { bar = px * 0.2; lab = '0.2λ_L(T)'; } else if (bar < 14) { var mlt = Math.ceil(14 / px); bar = px * mlt; lab = mlt + 'λ_L(T)'; }
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y0 + size + 12); ctx.lineTo(x0 + bar, y0 + size + 12); ctx.stroke();
        txt(lab, x0 + bar + 4, y0 + size + 16, T.figInk, 'left', 11);
        txt('위에서 본 소용돌이(점: 심, 진할수록 센 장)', C.x + C.w / 2, C.y + 14, T.figInk, 'center', 12);
      }
      api.onResize(draw);
      update();
    },
  });
})();
