/* 열·통계물리학 5 백색 왜성: 질량–반지름 관계 탐구기 — 축퇴 전자 상태 방정식 + 정역학 평형(RK4), E(R) 어림 */
Sims.register('mj-white-dwarf-mass-radius', {
  title: '백색 왜성의 질량–반지름 관계와 찬드라세카르 한계',
  caption: '중심의 페르미 운동량 x_c = p_F/m_ec 를 키워 가며 별을 하나씩 만든다. 고른 상태 방정식으로 정역학 평형 dp/dr = −Gmρ/r², dm/dr = 4πr²ρ 를 중심에서 표면(p = 0)까지 RK4 로 적분해, ' +
    '왼쪽에 별 속 밀도·압력 분포를, 오른쪽 위에 그 별의 (M, R) 점과 같은 상태 방정식의 질량–반지름 곡선을 그린다. 정확한 상대론 상태 방정식에서는 x_c 를 아무리 키워도 M 이 M_Ch 에서 멈추고 R 은 0 으로 줄어든다. ' +
    '비상대론 상태 방정식은 질량에 한계가 없고, 극상대론 상태 방정식은 x_c 와 상관없이 질량이 하나로 정해진다. ' +
    '오른쪽 아래는 질량 M 인 고른 밀도 공의 전자당 에너지 E(R)(정확한 상대론 운동 에너지 + 중력)이다. 고른 공 어림은 한계를 조금 크게 주므로 중력 계수를 M_Ch 에 맞췄다. M > M_Ch 이면 극소가 사라진다. ' +
    'T = 0, 전자–이온 쿨롱 상호작용과 일반 상대론은 무시했고, μ_e 는 전자 하나당 질량(원자 질량 단위)이다. 철(μ_e = 56/26)을 고르면 이 별의 질량은 그 조성의 M_Ch 에 대한 비로 읽는다.',
  init: function (api) {
    var hb = 1.054571817e-34, c = 2.99792458e8, G = 6.6743e-11, me = 9.1093837015e-31, mu_ = 1.6605390666e-27, Msun = 1.989e30;
    var lam = hb / (me * c), n0 = 1 / (3 * Math.PI * Math.PI * lam * lam * lam);
    var st = { lx: 0, eos: 'exact', mue: 2.0, m: 0.8 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.6 : 0.62; }, label: '백색 왜성의 내부 분포, 질량–반지름 곡선, E(R)' });
    var ctx = cv.ctx;
    var rS = api.readout('중심: x_c, ρ_c');
    var rMR = api.readout('이 별: M, R');
    var rE = api.readout('E(R) 의 극소');
    api.slider({ id: 'mj-white-dwarf-mass-radius-x', label: '중심 x_c = p_F/m_ec (로그)', min: -1, max: 2, step: 0.01, value: st.lx,
      format: function (v) { var x = Math.pow(10, v); return x < 1 ? x.toFixed(2) : x < 10 ? x.toFixed(1) : x.toFixed(0); }, onInput: function (v) { st.lx = v; draw(); } });
    api.slider({ id: 'mj-white-dwarf-mass-radius-m', label: 'E(R) 그래프의 질량 M/M_Ch', min: 0.3, max: 1.3, step: 0.01, value: st.m,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.m = v; draw(); } });
    var gE = api.group();
    var eosL = [['nonrel', '비상대론'], ['ultra', '극상대론'], ['exact', '정확한 상대론']];
    var eB = eosL.map(function (q) { return api.button(q[1], function () { st.eos = q[0]; eB.forEach(function (b, i) { b.setAttribute('aria-pressed', eosL[i][0] === q[0] ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: q[0] === st.eos, parent: gE }); });
    var gM = api.group();
    var mueL = [[2.0, 'μ_e = 2 (탄소·산소)'], [56 / 26, 'μ_e = 56/26 (철)']];
    var mB = mueL.map(function (q) { return api.button(q[1], function () { st.mue = q[0]; mB.forEach(function (b, i) { b.setAttribute('aria-pressed', mueL[i][0] === q[0] ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: q[0] === st.mue, parent: gM }); });

    function units(mue) { var a = Math.sqrt(me * c * c / (4 * Math.PI * G * n0 * mue * mue * mu_ * mu_)); return { a: a, b: 4 * Math.PI * a * a * a * mue * mu_ * n0 }; }
    // w: 정확 √(1+x²)−1, 비상대론 x²/2, 극상대론 x.  dw/dξ = −μ/ξ², dμ/dξ = ξ² x³
    var X3 = { exact: function (w) { return Math.pow(w * (w + 2), 1.5); }, nonrel: function (w) { return Math.pow(2 * w, 1.5); }, ultra: function (w) { return w * w * w; } };
    var Wof = { exact: function (x) { return Math.sqrt(1 + x * x) - 1; }, nonrel: function (x) { return x * x / 2; }, ultra: function (x) { return x; } };
    var Xof = { exact: function (w) { return Math.sqrt(w * (w + 2)); }, nonrel: function (w) { return Math.sqrt(2 * w); }, ultra: function (w) { return w; } };
    function Pof(eos, x) { // 압력(공통 계수 생략)
      if (eos === 'nonrel') return 8 * Math.pow(x, 5) / 5;
      if (eos === 'ultra') return 2 * Math.pow(x, 4);
      if (x < 0.02) return 8 * Math.pow(x, 5) / 5 - 4 * Math.pow(x, 7) / 7;
      return x * (2 * x * x - 3) * Math.sqrt(1 + x * x) + 3 * Math.asinh(x);
    }
    function star(xc, eos, mue, keep) {
      var f = X3[eos], wc = Wof[eos](xc), x3 = f(wc);
      var xi = 1e-3 * Math.sqrt(wc / x3), w = wc - x3 * xi * xi / 6, m = x3 * xi * xi * xi / 3, pts = keep ? [[0, wc, 0]] : null;
      function rw(xi, w, m) { return -m / (xi * xi); }
      function rm(xi, w) { return xi * xi * f(Math.max(w, 0)); }
      for (var it = 0; it < 200000; it++) {
        var dw = rw(xi, w, m), h = 0.01 * Math.min(xi, w / Math.abs(dw)); h = Math.max(h, 2e-4 * xi);
        var a1 = rw(xi, w, m), b1 = rm(xi, w);
        var a2 = rw(xi + h / 2, w + h / 2 * a1, m + h / 2 * b1), b2 = rm(xi + h / 2, w + h / 2 * a1);
        var a3 = rw(xi + h / 2, w + h / 2 * a2, m + h / 2 * b2), b3 = rm(xi + h / 2, w + h / 2 * a2);
        var a4 = rw(xi + h, w + h * a3, m + h * b3), b4 = rm(xi + h, w + h * a3);
        var wn = w + h / 6 * (a1 + 2 * a2 + 2 * a3 + a4), mn = m + h / 6 * (b1 + 2 * b2 + 2 * b3 + b4);
        if (wn <= 0) { var fr = w / (w - wn); xi += fr * h; m += fr * (mn - m); w = 0; if (keep) pts.push([xi, 0, m]); break; }
        xi += h; w = wn; m = mn; if (keep && it % 4 === 0) pts.push([xi, w, m]);
      }
      var u = units(mue);
      return { R: xi * u.a / 1e3, M: m * u.b / Msun, pts: pts, xi: xi };
    }
    var cache = {};
    function curve(eos, mue) {
      var key = eos + mue; if (cache[key]) return cache[key];
      var out = []; for (var i = 0; i <= 60; i++) { var s = star(Math.pow(10, -1.6 + 4.6 * i / 60), eos, mue); out.push([s.M, s.R]); }
      return (cache[key] = out);
    }
    function Mch(mue) { return star(1e4, 'ultra', mue).M; } // 극상대론(ν = 3) 질량 = 레인–엠든 한계
    // 고른 공의 전자당 평균 운동 에너지 (m_ec² 단위)
    function ekin(x) {
      if (x < 0.05) return 0.3 * x * x - 3 * Math.pow(x, 4) / 56;
      var s = Math.sqrt(1 + x * x);
      return 3 / (x * x * x) * ((x * (2 * x * x + 1) * s - Math.asinh(x)) / 8 - x * x * x / 3);
    }
    function dekin(x) { var h = 1e-4 * Math.max(x, 1e-3); return (ekin(x + h) - ekin(x - h)) / (2 * h); }

    function draw() {
      var Tk = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var xc = Math.pow(10, st.lx), S = star(xc, st.eos, st.mue, true), MC = Mch(st.mue);
      var P1, P2, P3;
      if (narrow) { P1 = { x: 46, y: 22, w: w - 62, h: h * 0.2 }; P2 = { x: 58, y: h * 0.2 + 70, w: w - 74, h: h * 0.27 }; P3 = { x: 58, y: h * 0.47 + 120, w: w - 74, h: h * 0.53 - 166 }; }
      else { var lw = w * 0.36; P1 = { x: 46, y: 22, w: lw - 56, h: h - 70 }; P2 = { x: lw + 56, y: 22, w: w - lw - 72, h: h * 0.42 }; P3 = { x: lw + 56, y: h * 0.42 + 76, w: w - lw - 72, h: h * 0.58 - 124 }; }
      function box(P, title, xl) {
        ctx.strokeStyle = Tk.figLine; ctx.lineWidth = 1; ctx.strokeRect(P.x, P.y, P.w, P.h);
        ctx.fillStyle = Tk.figInk; ctx.font = '600 12px ' + Tk.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, P.x, P.y - 7);
        ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'center'; ctx.fillText(xl, P.x + P.w / 2, P.y + P.h + 30);
      }
      function tick(x, y, s, al) { ctx.fillStyle = Tk.figMuted; ctx.font = '11px ' + Tk.fontMono; ctx.textAlign = al; ctx.fillText(s, x, y); }
      function grid(P, xs, ys, X, Y) {
        ctx.strokeStyle = Tk.rule; ctx.lineWidth = 1;
        xs.forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v[0]), P.y); ctx.lineTo(X(v[0]), P.y + P.h); ctx.stroke(); tick(X(v[0]), P.y + P.h + 14, v[1], 'center'); });
        ys.forEach(function (v) { ctx.beginPath(); ctx.moveTo(P.x, Y(v[0])); ctx.lineTo(P.x + P.w, Y(v[0])); ctx.stroke(); tick(P.x - 4, Y(v[0]) + 4, v[1], 'right'); });
      }
      // ① 내부 분포
      var X1 = function (r) { return P1.x + r * P1.w; }, Y1 = function (v) { return P1.y + P1.h - v * P1.h; };
      grid(P1, [[0, '0'], [0.5, '0.5'], [1, '1']], [[0, '0'], [0.5, '0.5'], [1, '1']], X1, Y1);
      box(P1, '별 속 분포', 'r/R');
      var xcEOS = Xof[st.eos](Wof[st.eos](xc)), Pc = Pof(st.eos, xcEOS);
      [['rho', Tk.figBlue, []], ['p', Tk.figRed, [7, 4]]].forEach(function (q) {
        ctx.strokeStyle = q[1]; ctx.lineWidth = 2.6; ctx.setLineDash(q[2]); ctx.beginPath();
        S.pts.forEach(function (p, i) {
          var x = Xof[st.eos](Math.max(p[1], 0)), v = q[0] === 'rho' ? Math.pow(x / xcEOS, 3) : Pof(st.eos, x) / Pc;
          if (i) ctx.lineTo(X1(p[0] / S.xi), Y1(v)); else ctx.moveTo(X1(0), Y1(1));
        });
        ctx.stroke(); ctx.setLineDash([]);
      });
      ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'right';
      ctx.fillStyle = Tk.figBlue; ctx.fillText('밀도 ρ/ρ_c', P1.x + P1.w - 6, P1.y + 16);
      ctx.fillStyle = Tk.figRed; ctx.fillText('압력 p/p_c', P1.x + P1.w - 6, P1.y + 33);
      ctx.fillStyle = Tk.figMuted; ctx.fillText('R = ' + Math.round(S.R) + ' km', P1.x + P1.w - 6, P1.y + 50);
      // ② 질량–반지름
      var Mmax = 1.6, Rmax = 20000;
      var X2 = function (M) { return P2.x + M / Mmax * P2.w; }, Y2 = function (R) { return P2.y + P2.h - R / Rmax * P2.h; };
      grid(P2, [[0, '0'], [0.4, '0.4'], [0.8, '0.8'], [1.2, '1.2'], [1.6, '1.6']], [[0, '0'], [10000, '10000'], [20000, '20000']], X2, Y2);
      box(P2, '질량–반지름 (R/km 대 M/M_⊙)', 'M/M_⊙');
      ctx.save(); ctx.beginPath(); ctx.rect(P2.x, P2.y, P2.w, P2.h); ctx.clip();
      if (st.eos !== 'exact') { ctx.strokeStyle = Tk.figMuted; ctx.lineWidth = 1.5; ctx.setLineDash([3, 4]); ctx.beginPath(); curve('exact', st.mue).forEach(function (p, i) { if (i) ctx.lineTo(X2(p[0]), Y2(p[1])); else ctx.moveTo(X2(p[0]), Y2(p[1])); }); ctx.stroke(); ctx.setLineDash([]); }
      ctx.strokeStyle = Tk.figBlue; ctx.lineWidth = 2.6; ctx.beginPath();
      if (st.eos === 'ultra') { ctx.moveTo(X2(MC), P2.y); ctx.lineTo(X2(MC), P2.y + P2.h); }
      else curve(st.eos, st.mue).forEach(function (p, i) { if (i) ctx.lineTo(X2(p[0]), Y2(p[1])); else ctx.moveTo(X2(p[0]), Y2(p[1])); });
      ctx.stroke();
      ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1.2; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(X2(MC), P2.y); ctx.lineTo(X2(MC), P2.y + P2.h); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = Tk.figInk; ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'right'; ctx.fillText('M_Ch', X2(MC) - 4, P2.y + 14);
      var off = S.M > Mmax || S.R > Rmax;
      ctx.fillStyle = Tk.figRed; ctx.beginPath(); ctx.arc(X2(Math.min(S.M, Mmax)), Y2(Math.min(S.R, Rmax)), 6, 0, 7); ctx.fill();
      ctx.restore();
      if (st.eos !== 'exact') { ctx.fillStyle = Tk.figMuted; ctx.font = '11px ' + Tk.fontBody; ctx.textAlign = 'left'; ctx.fillText('회색 점선: 정확한 상대론', P2.x + 6, P2.y + P2.h - 8); }
      if (off) { ctx.fillStyle = Tk.figRed; ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'left'; ctx.fillText('지금 별은 그래프 밖', P2.x + 6, P2.y + 16); }
      // ③ E(R)
      var mue = st.mue, Mw = st.m * MC * Msun, N = Mw / (mue * mu_), R1 = lam * Math.pow(9 * Math.PI * N / 4, 1 / 3) / 1e3; // x = 1 인 반지름(km)
      var g = 0.75 * Math.pow(st.m, 2 / 3);
      var lr0 = 2, lr1 = 5;
      var Eof = function (R) { var x = R1 / R; return ekin(x) - g * x; };
      var es = [], emin = 1e9, emax = -1e9;
      for (var i = 0; i <= 200; i++) { var lr = lr0 + (lr1 - lr0) * i / 200, R = Math.pow(10, lr), E = Eof(R); es.push([lr, E]); }
      // 극소
      var xm = null; if (st.m < 1) { var lo = 1e-4, hi = 1e6; for (var k = 0; k < 80; k++) { var md = Math.sqrt(lo * hi); if (dekin(md) < g) lo = md; else hi = md; } xm = Math.sqrt(lo * hi); }
      var Em = xm ? ekin(xm) - g * xm : null;
      var yTop, yBot = Em != null ? Math.min(Em * 1.6, -0.02) : -0.4; yBot = Math.max(yBot, -3); if (Em != null && Em < -3) yBot = Em * 1.2; yTop = -yBot * 0.9;
      var X3p = function (lr) { return P3.x + (lr - lr0) / (lr1 - lr0) * P3.w; }, Y3 = function (E) { return P3.y + (yTop - E) / (yTop - yBot) * P3.h; };
      grid(P3, [[2, '100'], [3, '1000'], [4, '10⁴'], [5, '10⁵']], [], X3p, Y3);
      box(P3, '고른 공의 전자당 E(R) (m_ec² 단위), M = ' + st.m.toFixed(2) + 'M_Ch', 'R (km, 로그 눈금)');
      ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(P3.x, Y3(0)); ctx.lineTo(P3.x + P3.w, Y3(0)); ctx.stroke(); tick(P3.x - 4, Y3(0) + 4, '0', 'right');
      ctx.save(); ctx.beginPath(); ctx.rect(P3.x, P3.y, P3.w, P3.h); ctx.clip();
      [[function (R) { return ekin(R1 / R); }, Tk.figAmber, [5, 4], 1.6], [function (R) { return -g * R1 / R; }, Tk.figViolet, [2, 3], 1.6], [Eof, st.m < 1 ? Tk.figBlue : Tk.figRed, [], 2.6]].forEach(function (q) {
        ctx.strokeStyle = q[1]; ctx.lineWidth = q[3]; ctx.setLineDash(q[2]); ctx.beginPath();
        for (var i = 0; i <= 200; i++) { var lr = lr0 + (lr1 - lr0) * i / 200, v = q[0](Math.pow(10, lr)), yy = Math.max(Math.min(Y3(v), P3.y + P3.h + 5), P3.y - 5); if (i) ctx.lineTo(X3p(lr), yy); else ctx.moveTo(X3p(lr), yy); }
        ctx.stroke(); ctx.setLineDash([]);
      });
      if (xm) { var Rm = R1 / xm; if (Rm > 100) { ctx.fillStyle = Tk.figBlue; ctx.beginPath(); ctx.arc(X3p(Math.log10(Rm)), Y3(Em), 5, 0, 7); ctx.fill(); } }
      ctx.restore();
      ctx.font = '11px ' + Tk.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = Tk.figAmber; ctx.fillText('전자 운동 에너지', P3.x + 6, P3.y + 14);
      ctx.fillStyle = Tk.figViolet; ctx.fillText('중력 ∝ −1/R', P3.x + 6, P3.y + 29);
      ctx.fillStyle = st.m < 1 ? Tk.figBlue : Tk.figRed; ctx.fillText(st.m < 1 ? '합: 극소 있음' : '합: 극소 없음 → 붕괴', P3.x + 6, P3.y + 44);
      // 읽은 값
      var rhoc = mue * mu_ * n0 * xc * xc * xc;
      rS.set('x_c = ' + (xc < 10 ? xc.toFixed(2) : xc.toFixed(0)) + ', ρ_c = ' + rhoc.toExponential(2).replace('e+', '×10^') + ' kg/m³');
      rMR.set((st.mue === 2 ? 'M = ' + S.M.toFixed(3) + ' M_⊙' : 'M = ' + (S.M / MC).toFixed(3) + ' M_Ch(이 조성)') + ', R = ' + Math.round(S.R) + ' km');
      rE.set(xm ? ('R ≈ ' + Math.round(R1 / xm) + ' km (고른 공 어림)') : '없음 (M ≥ M_Ch)');
    }
    api.onResize(draw);
    draw();
  },
});
