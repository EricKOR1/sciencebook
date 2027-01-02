/* 동물생리학 9 ⑤ 사구체 여과 평형 실험대: dQ/dz = −Kf(ΔP − π₀Q₀/Q) 를 모세 혈관 길이를 따라 적분해 두 세동맥 저항·Kf·π₀·보먼주머니 압력이 GFR·여과 분율을 어떻게 바꾸는지 보여 준다 */
Sims.register('mj-glomerular-equilibrium', {
  title: '사구체 여과 평형 실험대 — 두 세동맥, 여과 계수, 교질 삼투압',
  caption: '모형: 평균 동맥압 100 mmHg, 세뇨관 주위 쪽 끝 압력 18 mmHg 사이에 수입·수출 세동맥 저항을 직렬로 두어 사구체 압력 P(GC) 와 콩팥 혈장 흐름 Q₀ 를 정하고(저항 배율 1 에서 P(GC) 55 mmHg, Q₀ 625 mL/min, 걸러진 만큼 수출 쪽 흐름이 준다), 모세 혈관을 따라 dQ/dz = −Kf(ΔP − π₀Q₀/Q) 를 룽게–쿠타법(400 걸음)으로 적분했다. 왼쪽은 정수압 차 ΔP 와 교질 삼투압 π(z), 그 사이 색칠한 넓이가 알짜 여과압이다. 오른쪽은 고른 세동맥의 저항 배율을 바꿀 때 GFR(빨강)·Q₀(파랑)이 처음 값의 몇 % 가 되는지이고, 점이 지금 상태이다. 수입 세동맥을 조이면 둘 다 줄고, 수출 세동맥을 조이면 Q₀ 는 줄어도 GFR 은 처음에 늘다가 많이 조이면 줄어드는 것을 확인해 보자. 혈장 흐름·혈압만으로 정한 선형 교질 삼투압 모형이며 자동 조절(근육성 반응·세관–사구체 되먹임)과 혈액 점성은 넣지 않았다.',
  init: function (api) {
    var PA = 100, PV = 18, RA0 = 0.072, RE0 = 0.074;
    var DEF = { ra: 1, re: 1, kf: 10.6, pi0: 25, pbs: 15 };
    var st = { ra: 1, re: 1, kf: 10.6, pi0: 25, pbs: 15, sweep: 'e' };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.48; }, label: '사구체 모세 혈관을 따라 본 압력과 세동맥 저항에 따른 GFR' });
    var ctx = cv.ctx;
    var rG = api.readout('GFR ');
    var rQ = api.readout('콩팥 혈장 흐름 Q₀ ');
    var rF = api.readout('여과 분율 FF ');
    var rP = api.readout('P(GC) ');
    var rE = api.readout('여과 평형 ');
    var g1 = api.group();
    function fmt2(v) { return '×' + v.toFixed(2); }
    var sRa = api.slider({ parent: g1, id: 'mj-glomerular-equilibrium-ra', label: '수입 세동맥 저항', min: 0.4, max: 3, step: 0.05, value: 1, format: fmt2, onInput: function (v) { st.ra = v; update(); } });
    var sRe = api.slider({ parent: g1, id: 'mj-glomerular-equilibrium-re', label: '수출 세동맥 저항', min: 0.4, max: 8, step: 0.05, value: 1, format: fmt2, onInput: function (v) { st.re = v; update(); } });
    var g2 = api.group();
    var sKf = api.slider({ parent: g2, id: 'mj-glomerular-equilibrium-kf', label: '여과 계수 Kf (mL/min/mmHg)', min: 2, max: 100, step: 0.1, value: 10.6, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.kf = v; update(); } });
    var sPi = api.slider({ parent: g2, id: 'mj-glomerular-equilibrium-pi', label: '들어올 때 교질 삼투압 π₀ (mmHg)', min: 15, max: 35, step: 0.5, value: 25, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.pi0 = v; update(); } });
    var sPb = api.slider({ parent: g2, id: 'mj-glomerular-equilibrium-pbs', label: '보먼주머니 압력 (mmHg)', min: 5, max: 45, step: 0.5, value: 15, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.pbs = v; update(); } });
    var g3 = api.group();
    var bE = api.button('오른쪽 그래프: 수출 세동맥', function () { st.sweep = 'e'; sync(); draw(); }, { parent: g3, toggle: true, pressed: true });
    var bA = api.button('오른쪽 그래프: 수입 세동맥', function () { st.sweep = 'a'; sync(); draw(); }, { parent: g3, toggle: true, pressed: false });
    api.button('처음 값으로', function () { sRa.set(DEF.ra); sRe.set(DEF.re); sKf.set(DEF.kf); sPi.set(DEF.pi0); sPb.set(DEF.pbs); }, { parent: g3, primary: true });
    function sync() { bE.setAttribute('aria-pressed', st.sweep === 'e' ? 'true' : 'false'); bA.setAttribute('aria-pressed', st.sweep === 'a' ? 'true' : 'false'); }

    // 모세 혈관 적분: 반환 { z[], pi[], gfr, zeq }
    function capillary(Kf, dP, pi0, Q0, keep) {
      var n = 400, h = 1 / n, Q = Q0, zs = [0], ps = [pi0], zeq = null;
      function f(q) { var d = dP - pi0 * Q0 / q; return d > 0 ? -Kf * d : 0; }
      if (dP <= pi0) return { z: [0, 1], pi: [pi0, pi0], gfr: 0, zeq: 0 };
      for (var i = 0; i < n; i++) {
        var k1 = f(Q), k2 = f(Q + h * k1 / 2), k3 = f(Q + h * k2 / 2), k4 = f(Q + h * k3);
        Q = Q + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6;
        if (Q < pi0 * Q0 / dP) Q = pi0 * Q0 / dP;
        var p = pi0 * Q0 / Q;
        if (zeq === null && dP - p < 0.005 * dP) zeq = (i + 1) * h;
        if (keep) { zs.push((i + 1) * h); ps.push(p); }
      }
      return { z: zs, pi: ps, gfr: Q0 - Q, zeq: zeq };
    }
    // 세동맥 저항 → P(GC), Q₀ (걸러진 만큼 수출 흐름이 준다): 고정점 반복
    function solve(ra, re, Kf, pi0, pbs, keep) {
      var Ra = RA0 * ra, Re = RE0 * re, Q0 = (PA - PV) / (Ra + Re), r = null;
      for (var it = 0; it < 60; it++) {
        var Pgc = PA - Q0 * Ra;
        r = capillary(Kf, Pgc - pbs, pi0, Q0, false);
        var Qn = (PA - PV + Re * r.gfr) / (Ra + Re);
        if (Math.abs(Qn - Q0) < 1e-6) { Q0 = Qn; break; }
        Q0 = 0.5 * Q0 + 0.5 * Qn;
      }
      var P = PA - Q0 * Ra;
      r = capillary(Kf, P - pbs, pi0, Q0, keep);
      r.Q0 = Q0; r.Pgc = P; r.dP = P - pbs;
      return r;
    }
    var base = solve(1, 1, 10.6, 25, 15, false);
    var cur = null, sw = null;
    function update() {
      cur = solve(st.ra, st.re, st.kf, st.pi0, st.pbs, true);
      rG.set(cur.gfr.toFixed(0) + ' mL/min');
      rQ.set(cur.Q0.toFixed(0) + ' mL/min');
      rF.set(cur.Q0 > 0 ? (cur.gfr / cur.Q0).toFixed(3) : '—');
      rP.set(cur.Pgc.toFixed(1) + ' mmHg');
      rE.set(cur.zeq !== null ? '길이 ' + cur.zeq.toFixed(2) + ' 지점에서 닿음' : '닿지 않음');
      draw();
    }
    function sweepData() {
      var xs = [], g = [], q = [];
      for (var v = 0.4; v <= 8.0001; v += 0.1) {
        var r = st.sweep === 'e' ? solve(st.ra, v, st.kf, st.pi0, st.pbs, false) : solve(v, st.re, st.kf, st.pi0, st.pbs, false);
        xs.push(v); g.push(100 * r.gfr / base.gfr); q.push(100 * r.Q0 / base.Q0);
      }
      return { x: xs, g: g, q: q };
    }
    function axes(T, r, xr, yr, xl, yl, xt, yt) {
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      function X(v) { return r.x + (v - xr[0]) / (xr[1] - xr[0]) * r.w; }
      function Y(v) { return r.y + r.h - (v - yr[0]) / (yr[1] - yr[0]) * r.h; }
      ctx.textAlign = 'center';
      xt.forEach(function (t) { ctx.beginPath(); ctx.moveTo(X(t), r.y); ctx.lineTo(X(t), r.y + r.h); ctx.stroke(); ctx.fillText(String(t), X(t), r.y + r.h + 14); });
      ctx.textAlign = 'right';
      yt.forEach(function (t) { ctx.beginPath(); ctx.moveTo(r.x, Y(t)); ctx.lineTo(r.x + r.w, Y(t)); ctx.stroke(); ctx.fillText(String(t), r.x - 5, Y(t) + 4); });
      ctx.strokeStyle = T.figInk; ctx.strokeRect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText(xl, r.x + r.w / 2, r.y + r.h + 30);
      ctx.textAlign = 'left'; ctx.fillText(yl, r.x, r.y - 8);
      return { X: X, Y: Y };
    }
    function line(xs, ys, A, col, w, yr) {
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
      for (var i = 0; i < xs.length; i++) { var y = Math.max(yr[0], Math.min(yr[1], ys[i])); if (i) ctx.lineTo(A.X(xs[i]), A.Y(y)); else ctx.moveTo(A.X(xs[i]), A.Y(y)); }
      ctx.stroke();
    }
    function draw() {
      if (!cur) return;
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      ctx.clearRect(0, 0, W, H);
      var r1, r2;
      if (narrow) { r1 = { x: 44, y: 24, w: W - 60, h: H * 0.5 - 64 }; r2 = { x: 44, y: H * 0.5 + 24, w: W - 60, h: H * 0.5 - 64 }; }
      else { r1 = { x: 48, y: 24, w: W * 0.5 - 70, h: H - 66 }; r2 = { x: W * 0.5 + 44, y: 24, w: W * 0.5 - 60, h: H - 66 }; }
      // 왼쪽: 압력
      var yr = [0, 90];
      var A = axes(T, r1, [0, 1], yr, '모세 혈관의 상대 길이', '압력 (mmHg)', [0, 0.25, 0.5, 0.75, 1], [0, 15, 30, 45, 60, 75, 90]);
      if (cur.dP > 0) {
        ctx.fillStyle = T.figSoftRed; ctx.globalAlpha = 0.7; ctx.beginPath();
        ctx.moveTo(A.X(0), A.Y(Math.min(90, cur.dP)));
        for (var i = 0; i < cur.z.length; i++) ctx.lineTo(A.X(cur.z[i]), A.Y(Math.min(cur.dP, Math.min(90, cur.pi[i]))));
        ctx.lineTo(A.X(1), A.Y(Math.min(90, cur.dP))); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      }
      line([0, 1], [cur.dP, cur.dP], A, T.figInk, 2.2, yr);
      line(cur.z, cur.pi, A, T.figRed, 2.4, yr);
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figInk; ctx.fillText('ΔP = P(GC) − P(BS) = ' + cur.dP.toFixed(1), A.X(0.03), A.Y(Math.min(86, cur.dP)) - 6);
      ctx.fillStyle = T.figRed; ctx.fillText('교질 삼투압 π(z)', A.X(0.03), A.Y(cur.pi[0]) + 16);
      if (cur.zeq !== null) {
        ctx.fillStyle = T.figViolet; ctx.beginPath(); ctx.arc(A.X(cur.zeq), A.Y(Math.min(90, cur.dP)), 5, 0, 7); ctx.fill();
        ctx.fillText('여과 평형', Math.min(A.X(cur.zeq) + 8, r1.x + r1.w - 60), A.Y(Math.min(90, cur.dP)) + 18);
      }
      // 오른쪽: 저항 배율에 따른 GFR·Q₀
      var d = sweepData(), y2 = [0, 250];
      var B = axes(T, r2, [0.4, 8], y2, (st.sweep === 'e' ? '수출' : '수입') + ' 세동맥 저항 배율', '처음 값에 대한 % ', [1, 2, 3, 4, 5, 6, 7, 8], [0, 50, 100, 150, 200, 250]);
      line([0.4, 8], [100, 100], B, T.figMuted, 1, y2);
      line(d.x, d.q, B, T.figBlue, 2.2, y2);
      line(d.x, d.g, B, T.figRed, 2.4, y2);
      var xv = st.sweep === 'e' ? st.re : st.ra;
      [[100 * cur.gfr / base.gfr, T.figRed], [100 * cur.Q0 / base.Q0, T.figBlue]].forEach(function (p) {
        ctx.fillStyle = p[1]; ctx.beginPath(); ctx.arc(B.X(xv), B.Y(Math.min(250, p[0])), 5, 0, 7); ctx.fill();
      });
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillStyle = T.figRed; ctx.fillText('GFR', r2.x + r2.w - 6, r2.y + 16);
      ctx.fillStyle = T.figBlue; ctx.fillText('Q₀ (혈장 흐름)', r2.x + r2.w - 6, r2.y + 32);
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    update();
  }
});
