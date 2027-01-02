/* 식물생리학 3: 파쿼 모형의 공급–수요 탐색기 — 수요(Ac·Aj·Ap 의 최솟값)와 기공 공급선의 교점, 기공 제한, 빛 반응 */
Sims.register('mj-farquhar-supply-demand', {
  title: '파쿼 모형 공급–수요 탐색기 — 작동점과 제한 요인',
  caption: '잎의 생화학 능력(Vcmax, Jmax, TPU, Rd), 빛, 잎 온도, O₂, 대기 CO₂(Ca), 기공 전도도(gs)를 바꿔 보자. 굵은 곡선이 수요 A = min(Ac, Aj, Ap)(색은 그 구간의 제한 요인), 빨간 직선이 공급 A = (gs/1.6)(Ca − Cᵢ)이고, 둘이 만나는 점이 잎의 작동점이다. '
    + '검은 점 A₀ 는 기공 저항이 없을 때(Cᵢ = Ca)의 값으로, 기공 제한 l = (A₀ − A)/A₀ 를 정한다. 기공을 닫으면 곡선은 그대로이고 작동점만 왼쪽으로 미끄러진다. 아래 작은 그래프는 지금의 gs·Ca·온도에서 PPFD 를 바꾸며 작동점을 다시 구한 빛 반응 곡선이다. '
    + '모형: Ac = Vcmax(Cᵢ − Γ*)/(Cᵢ + Kc(1 + O/Ko)) − Rd, Aj = J(Cᵢ − Γ*)/(4Cᵢ + 8Γ*) − Rd, Ap = 3TPU − Rd, J 는 θJ² − (I₂ + Jmax)J + I₂Jmax = 0 의 작은 근(I₂ = 0.85·PPFD/2, θ = 0.7). '
    + '25 ℃·O₂ 21 % 에서 Γ* 43, Kc 405 μmol mol⁻¹, Ko 278 mmol mol⁻¹ 이고, 온도는 아레니우스 식(활성화 에너지 Vcmax 65.3, Jmax 43.5, TPU 53.1, Rd 46.4, Γ* 37.8, Kc 79.4, Ko 36.4 kJ mol⁻¹)으로 보정했다. '
    + '고온 불활성화, 엽육 전도도(Cc = Cᵢ 로 둠), 경계층은 무시했다. 예제 단추는 J 를 135 로 바로 넣는다.',
  init: function (api) {
    var st = { V: 70, Jm: 180, Tp: 9.5, Rd: 1.2, I: 1200, T: 25, O: 21, Ca: 420, gs: 0.15, Jfix: null };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.3 : 0.62; }, label: 'A–Cᵢ 수요 곡선과 기공 공급선, 작동점, 그리고 빛 반응 곡선' });
    var ctx = cv.ctx;
    var rA = api.readout('작동점 A'), rC = api.readout('Cᵢ · Cᵢ/Ca'), rL = api.readout('기공 제한 l'), rLim = api.readout('제한 요인'),
      rP = api.readout('J · Γ* · K′');
    function clr() { st.Jfix = null; }
    var g1 = api.group(), g2 = api.group(), g3 = api.group();
    var sV = api.slider({ id: 'mj-farquhar-supply-demand-v', label: 'Vcmax', min: 20, max: 150, step: 1, value: st.V, parent: g1,
      format: function (v) { return v + ' μmol m⁻² s⁻¹'; }, onInput: function (v) { st.V = v; draw(); } });
    var sJ = api.slider({ id: 'mj-farquhar-supply-demand-jmax', label: 'Jmax', min: 40, max: 300, step: 1, value: st.Jm, parent: g1,
      format: function (v) { return v + ' μmol m⁻² s⁻¹'; }, onInput: function (v) { st.Jm = v; clr(); draw(); } });
    var sT = api.slider({ id: 'mj-farquhar-supply-demand-tpu', label: 'TPU', min: 4, max: 15, step: 0.1, value: st.Tp, parent: g1,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.Tp = v; draw(); } });
    var sR = api.slider({ id: 'mj-farquhar-supply-demand-rd', label: 'Rd', min: 0, max: 3, step: 0.1, value: st.Rd, parent: g1,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.Rd = v; draw(); } });
    var sI = api.slider({ id: 'mj-farquhar-supply-demand-ppfd', label: 'PPFD', min: 0, max: 2000, step: 10, value: st.I, parent: g2,
      format: function (v) { return v + ' μmol m⁻² s⁻¹'; }, onInput: function (v) { st.I = v; clr(); draw(); } });
    var sK = api.slider({ id: 'mj-farquhar-supply-demand-temp', label: '잎 온도', min: 10, max: 40, step: 0.5, value: st.T, parent: g2,
      format: function (v) { return v + ' ℃'; }, onInput: function (v) { st.T = v; draw(); } });
    var sO = api.slider({ id: 'mj-farquhar-supply-demand-o2', label: 'O₂', min: 2, max: 21, step: 0.5, value: st.O, parent: g2,
      format: function (v) { return v + ' %'; }, onInput: function (v) { st.O = v; draw(); } });
    var sC = api.slider({ id: 'mj-farquhar-supply-demand-ca', label: 'Ca', min: 100, max: 1000, step: 5, value: st.Ca, parent: g3,
      format: function (v) { return v + ' μmol mol⁻¹'; }, onInput: function (v) { st.Ca = v; draw(); } });
    var sG = api.slider({ id: 'mj-farquhar-supply-demand-gs', label: 'gs', min: 0.02, max: 0.6, step: 0.01, value: st.gs, parent: g3,
      format: function (v) { return v.toFixed(2) + ' mol m⁻² s⁻¹'; }, onInput: function (v) { st.gs = v; draw(); } });
    var g4 = api.group();
    api.button('예제 12 의 잎 (J = 135)', function () {
      sV.set(70); sT.set(9.5); sR.set(1.2); sK.set(25); sO.set(21); sC.set(420); sG.set(0.25); st.Jfix = 135; draw();
    }, { parent: g4 });
    api.button('처음 값으로', function () {
      sV.set(70); sJ.set(180); sT.set(9.5); sR.set(1.2); sI.set(1200); sK.set(25); sO.set(21); sC.set(420); sG.set(0.15); st.Jfix = null; draw();
    }, { parent: g4 });

    var R = 8.314e-3;
    function arr(k25, Ea, T) { var K = T + 273.15; return k25 * Math.exp(Ea * (K - 298.15) / (298.15 * R * K)); }
    function nrh(x, m, th) { var b = x + m; return (b - Math.sqrt(Math.max(b * b - 4 * th * x * m, 0))) / (2 * th); }
    function params(I) {
      var T = st.T, O = st.O * 10;   // mmol mol⁻¹
      var p = {
        V: arr(st.V, 65.3, T), Tp: arr(st.Tp, 53.1, T), Rd: arr(st.Rd, 46.4, T),
        G: arr(43, 37.8, T) * O / 210, Kc: arr(405, 79.4, T), Ko: arr(278, 36.4, T)
      };
      p.K = p.Kc * (1 + O / p.Ko);
      if (st.Jfix != null && I === st.I) p.J = st.Jfix;
      else p.J = nrh(0.85 * I / 2, arr(st.Jm, 43.5, T), 0.7);
      return p;
    }
    function Ac(c, p) { return p.V * (c - p.G) / (c + p.K) - p.Rd; }
    function Aj(c, p) { return p.J * (c - p.G) / (4 * c + 8 * p.G) - p.Rd; }
    function Ap(p) { return 3 * p.Tp - p.Rd; }
    function Am(c, p) {
      var a = Ac(c, p), b = Aj(c, p), d = Ap(p);
      // Cᵢ < Γ* 에서는 (1 − Γ*/Cᵢ) 가 음수라 작은 카복실화 속도가 큰 A 를 준다 — TPU 는 쓰지 않는다
      if (c < p.G) return Math.max(a, b);
      return Math.min(a, b, d);
    }
    function lim(c, p) {
      var a = Ac(c, p), b = Aj(c, p), d = Ap(p);
      if (c < p.G) return a >= b ? 0 : 1;
      return a <= b && a <= d ? 0 : (b <= d ? 1 : 2);
    }
    function operate(p, gs, Ca) {
      var k = gs / 1.6, lo = 0, hi = Ca + 2000;
      var f = function (c) { return k * (Ca - c) - Am(c, p); };
      for (var i = 0; i < 80; i++) { var m = 0.5 * (lo + hi); if (f(m) > 0) lo = m; else hi = m; }
      var ci = 0.5 * (lo + hi);
      return { ci: ci, A: k * (Ca - ci) };
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560;
      ctx.clearRect(0, 0, w, h);
      var p = params(st.I);
      var op = operate(p, st.gs, st.Ca), A0 = Am(st.Ca, p);
      var M, Q;
      if (small) { M = { L: 46, R: w - 12, T: 18, B: h * 0.6 }; Q = { L: 46, R: w - 12, T: h * 0.6 + 46, B: h - 30 }; }
      else { M = { L: 56, R: w * 0.64, T: 18, B: h - 40 }; Q = { L: w * 0.64 + 58, R: w - 12, T: 34, B: h * 0.62 }; }
      var xmax = 1000, ymin = -5, ymax = 40;
      var X = function (c) { return M.L + c / xmax * (M.R - M.L); };
      var Y = function (a) { return M.B - (a - ymin) / (ymax - ymin) * (M.B - M.T); };
      ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      ctx.textAlign = 'right';
      for (var a = 0; a <= ymax; a += 10) { ctx.beginPath(); ctx.moveTo(M.L, Y(a)); ctx.lineTo(M.R, Y(a)); ctx.stroke(); ctx.fillText(a + '', M.L - 4, Y(a) + 4); }
      ctx.textAlign = 'center';
      for (var c = 0; c <= xmax; c += 200) { ctx.beginPath(); ctx.moveTo(X(c), M.T); ctx.lineTo(X(c), M.B); ctx.stroke(); ctx.fillText(c + '', X(c), M.B + 14); }
      ctx.strokeStyle = T.figLine; ctx.strokeRect(M.L, M.T, M.R - M.L, M.B - M.T);
      ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(M.L, Y(0)); ctx.lineTo(M.R, Y(0)); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('Cᵢ (μmol mol⁻¹)', (M.L + M.R) / 2, M.B + 29);
      ctx.save(); ctx.translate(13, (M.T + M.B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('A (μmol m⁻² s⁻¹)', 0, 0); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(M.L, M.T, M.R - M.L, M.B - M.T); ctx.clip();
      var cols = [T.figGreen, T.figBlue, T.figAmber];
      // 세 곡선(옅게)
      function thin(fn, col) {
        ctx.strokeStyle = col; ctx.globalAlpha = 0.45; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]); ctx.beginPath();
        for (var k = 0; k <= 300; k++) { var cc = 1 + (xmax - 1) * k / 300, y = Y(fn(cc)); if (k) ctx.lineTo(X(cc), y); else ctx.moveTo(X(cc), y); }
        ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      }
      thin(function (cc) { return Ac(cc, p); }, cols[0]);
      thin(function (cc) { return Aj(cc, p); }, cols[1]);
      thin(function () { return Ap(p); }, cols[2]);
      // 최솟값(굵게, 구간별 색)
      ctx.lineWidth = 3.2;
      var prev = null;
      for (var k = 0; k <= 500; k++) {
        var cc = 1 + (xmax - 1) * k / 500, L = lim(cc, p), y = Y(Am(cc, p));
        if (prev) { ctx.strokeStyle = cols[L]; ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(X(cc), y); ctx.stroke(); }
        prev = [X(cc), y];
      }
      // 공급선
      var kk = st.gs / 1.6;
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.4; ctx.beginPath();
      var c0 = Math.max(0, st.Ca - (ymax + 5) / kk);
      ctx.moveTo(X(c0), Y(kk * (st.Ca - c0))); ctx.lineTo(X(Math.min(xmax, st.Ca + 300)), Y(kk * (st.Ca - Math.min(xmax, st.Ca + 300)))); ctx.stroke();
      // Ca 수직선과 A0
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(X(st.Ca), Y(0)); ctx.lineTo(X(st.Ca), Y(A0)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(X(st.Ca), Y(A0), 5, 0, 7); ctx.fill();
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('A₀', X(st.Ca) + 7, Y(A0) - 6);
      // 작동점
      ctx.fillStyle = T.figRed; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(X(op.ci), Y(op.A), 7, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.fillText('작동점', X(op.ci) - 10, Y(op.A) - 8);
      ctx.restore();
      // 범례
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      var lx = M.R - (small ? 128 : 140), ly = Y(13);
      [['루비스코 제한 Ac', cols[0]], ['RuBP 재생 제한 Aj', cols[1]], ['TPU 제한 Ap', cols[2]], ['공급선', T.figRed]].forEach(function (it, i) {
        ctx.strokeStyle = it[1]; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx, ly + i * 16 - 4); ctx.lineTo(lx + 18, ly + i * 16 - 4); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.fillText(it[0], lx + 24, ly + i * 16);
      });
      // ── 빛 반응 곡선(보조 창)
      var qmax = 40;
      var QX = function (I) { return Q.L + I / 2000 * (Q.R - Q.L); };
      var QY = function (a) { return Q.B - (a + 5) / (qmax + 5) * (Q.B - Q.T); };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
      for (a = 0; a <= qmax; a += 20) { ctx.beginPath(); ctx.moveTo(Q.L, QY(a)); ctx.lineTo(Q.R, QY(a)); ctx.stroke(); ctx.fillText(a + '', Q.L - 4, QY(a) + 4); }
      ctx.textAlign = 'center';
      for (var I = 0; I <= 2000; I += 1000) ctx.fillText(I + '', QX(I), Q.B + 14);
      ctx.strokeStyle = T.figLine; ctx.strokeRect(Q.L, Q.T, Q.R - Q.L, Q.B - Q.T);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('PPFD', (Q.L + Q.R) / 2, Q.B + 28);
      ctx.fillText('빛 반응 (지금의 gs·Ca)', (Q.L + Q.R) / 2, Q.T - 8);
      ctx.save(); ctx.translate(Q.L - 30, (Q.T + Q.B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('A', 0, 0); ctx.restore();
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2.2; ctx.beginPath();
      for (k = 0; k <= 80; k++) {
        I = 2000 * k / 80; var pp = params(I); if (st.Jfix != null) pp.J = nrh(0.85 * I / 2, arr(st.Jm, 43.5, st.T), 0.7);
        var o2 = operate(pp, st.gs, st.Ca);
        if (k) ctx.lineTo(QX(I), QY(o2.A)); else ctx.moveTo(QX(I), QY(o2.A));
      }
      ctx.stroke();
      if (st.Jfix == null) {
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(QX(st.I), QY(op.A), 5, 0, 7); ctx.fill();
      }
      // 읽기 값
      var names = ['루비스코 제한 (Ac)', 'RuBP 재생 제한 (Aj)', 'TPU 제한 (Ap)'];
      rA.set(op.A.toFixed(1) + ' μmol m⁻² s⁻¹');
      rC.set(op.ci.toFixed(0) + ' · ' + (op.ci / st.Ca).toFixed(2));
      rL.set(A0 > 0 ? ((A0 - op.A) / A0).toFixed(2) + '  (A₀ = ' + A0.toFixed(1) + ')' : '—');
      rLim.set(names[lim(op.ci, p)]);
      rP.set(p.J.toFixed(0) + (st.Jfix != null ? ' (예제 값)' : '') + ' · ' + p.G.toFixed(1) + ' · ' + p.K.toFixed(0));
    }
    api.onResize(draw);
    draw();
  },
});
