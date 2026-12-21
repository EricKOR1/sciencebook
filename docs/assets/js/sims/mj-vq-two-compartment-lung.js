/* 동물생리학 8 ⑩ 두 구획 폐의 환기–관류 실험대: 두 폐 단위 + 단락의 기체 조성과, 혈액이 '함량'으로 섞이는 동맥혈 */
Sims.register('mj-vq-two-compartment-lung', {
  title: '두 구획 폐의 환기–관류 실험대 — 불균형과 단락, 그리고 100 % 산소',
  caption: '폐포 환기량과 혈류(심박출량 5 L/min 고정)를 두 폐 단위에 나누고, 일부 혈류는 환기되지 않는 단락으로 보낸다. 각 단위의 폐포 기체는 그 단위의 V̇A/Q̇ 로 정해지며(⑨·⑩의 O₂·CO₂ 수지를 함께 푼 값), ' +
    '동맥혈은 두 단위와 단락의 혈액을 분압이 아니라 함량으로 섞어 얻는다. 왼쪽 O₂–CO₂ 도표의 곡선은 지금 조건의 환기–관류 선, 오른쪽은 산소 해리 곡선 위의 위치이다. ' +
    '‘100 % 산소’를 눌러 불균형에서는 동맥혈 Pa O₂ 가 크게 오르지만 단락에서는 거의 오르지 않는 것을 비교해 보자. 모형: 힐 식(P₅₀ 26.8 mmHg, n 2.7, 보어 효과 없음), O₂ 함량 1.34[Hb]S + 0.003P, ' +
    'CO₂ 함량은 예제 13 의 직선에 홀데인 효과를 더한 48.0 + 0.30(P − 40) + 7.2(1 − S) mL/dL, 혼합 정맥혈은 P O₂ 40·P CO₂ 46 mmHg 로 고정(실제로는 동맥혈과 대사에 따라 바뀐다. 이 가정이 크게 어긋나지 않도록 대기압은 해발 약 4500 m 인 430 mmHg 까지만 낮춘다), 확산 평형을 가정했다. ' +
    '정맥혈 혼합(단락 식)은 이상적 폐포 기체 방정식으로 구한 C c′ 로 계산한 겉보기 단락 비율이다.',
  init: function (api) {
    var QT = 5.0;
    var DEF = { v1: 30, q1: 50, sh: 0, fi: 0.21, pb: 760, hb: 15, va: 4.2 };
    var st = {}; for (var k in DEF) st[k] = DEF[k];
    var savedFi = 0.21;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.52; }, label: 'O₂–CO₂ 도표와 산소 해리 곡선 위의 두 폐 단위와 동맥혈' });
    var ctx = cv.ctx;
    var r1 = api.readout('단위 1 ');
    var r2 = api.readout('단위 2 ');
    var rA = api.readout('동맥혈 ');
    var rAa = api.readout('폐포–동맥 산소 분압 차 ');
    var rVA = api.readout('정맥혈 혼합(단락 식) ');

    var g1 = api.group();
    var sV = api.slider({ parent: g1, id: 'mj-vq-two-compartment-lung-v1', label: '단위 1 의 환기 몫 (%)', min: 0, max: 100, step: 1, value: st.v1,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.v1 = v; update(); } });
    var sQ = api.slider({ parent: g1, id: 'mj-vq-two-compartment-lung-q1', label: '단위 1 의 혈류 몫 (%)', min: 0, max: 100, step: 1, value: st.q1,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.q1 = v; update(); } });
    var sS = api.slider({ parent: g1, id: 'mj-vq-two-compartment-lung-shunt', label: '단락 (% 심박출량)', min: 0, max: 40, step: 1, value: st.sh,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.sh = v; update(); } });
    var g2 = api.group();
    var sF = api.slider({ parent: g2, id: 'mj-vq-two-compartment-lung-fio2', label: '흡입 산소 분율 FIO₂', min: 0.21, max: 1, step: 0.01, value: st.fi,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.fi = v; syncO2(); update(); } });
    var sB = api.slider({ parent: g2, id: 'mj-vq-two-compartment-lung-pb', label: '대기압 (mmHg)', min: 430, max: 760, step: 1, value: st.pb,
      format: function (v) { return v.toFixed(0) + ' (' + (v * 0.1333).toFixed(1) + ' kPa)'; }, onInput: function (v) { st.pb = v; update(); } });
    var g3 = api.group();
    var sH = api.slider({ parent: g3, id: 'mj-vq-two-compartment-lung-hb', label: '헤모글로빈 (g/dL)', min: 8, max: 20, step: 0.5, value: st.hb,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.hb = v; update(); } });
    var sA = api.slider({ parent: g3, id: 'mj-vq-two-compartment-lung-va', label: '총 폐포 환기량 (L/min)', min: 1, max: 12, step: 0.1, value: st.va,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.va = v; update(); } });
    var g4 = api.group();
    var bO2 = api.button('100 % 산소', function () {
      if (st.fi < 0.999) { savedFi = st.fi; sF.set(1); } else { sF.set(savedFi < 0.999 ? savedFi : 0.21); }
    }, { parent: g4, toggle: true, pressed: false });
    api.button('균형(두 단위 같게)', function () { sV.set(50); sQ.set(50); sS.set(0); }, { parent: g4 });
    api.button('처음 값으로', function () {
      sV.set(DEF.v1); sQ.set(DEF.q1); sS.set(DEF.sh); sF.set(DEF.fi); sB.set(DEF.pb); sH.set(DEF.hb); sA.set(DEF.va);
    }, { parent: g4, primary: true });
    function syncO2() { bO2.setAttribute('aria-pressed', st.fi >= 0.999 ? 'true' : 'false'); }

    /* ── 모형 ── */
    var P50 = 26.8, NH = 2.7, PVO = 40, PVC = 46;
    function S(p) { if (p <= 0) return 0; var a = Math.pow(p, NH); return a / (a + Math.pow(P50, NH)); }
    function cO2(p) { return 1.34 * st.hb * S(p) + 0.003 * p; }
    function cCO2(p, s) { return 48.0 + 0.30 * (p - 40) + 7.2 * (1 - s); }
    function pFromCO2(c) { var lo = 0, hi = 800; for (var i = 0; i < 80; i++) { var m = (lo + hi) / 2; if (cO2(m) < c) lo = m; else hi = m; } return (lo + hi) / 2; }
    function unit(r) {        // V̇A/Q̇ = r → { o, c, s }
      var F = st.fi, PIO = F * (st.pb - 47), CvO = cO2(PVO), CvC = cCO2(PVC, S(PVO));
      if (r <= 1e-9) return { o: PVO, c: PVC, s: S(PVO) };
      if (!isFinite(r)) return { o: PIO, c: 0, s: S(PIO) };
      var y = function (x) { return (CvC - 36.0 - 7.2 * (1 - S(x))) / (r / 8.63 + 0.30); };
      var g = function (x) { return x - PIO + F * y(x) + 8.63 * (1 - F) * (cO2(x) - CvO) / r; };
      var lo = 0, hi = PIO;
      for (var i = 0; i < 70; i++) { var m = (lo + hi) / 2; if (g(m) > 0) hi = m; else lo = m; }
      var x = (lo + hi) / 2;
      return { o: x, c: Math.max(0, y(x)), s: S(x) };
    }
    var res = null;
    function solve() {
      var sh = st.sh / 100, Qp = QT * (1 - sh);
      var q = [Qp * st.q1 / 100, Qp * (1 - st.q1 / 100)], v = [st.va * st.v1 / 100, st.va * (1 - st.v1 / 100)];
      var U = [0, 1].map(function (i) {
        var r = q[i] > 1e-9 ? v[i] / q[i] : (v[i] > 0 ? Infinity : 0);
        var u = unit(r); u.r = r; u.q = q[i]; u.v = v[i]; return u;
      });
      var CvO = cO2(PVO), CvC = cCO2(PVC, S(PVO));
      var CaO = (U[0].q * cO2(U[0].o) + U[1].q * cO2(U[1].o) + QT * sh * CvO) / QT;
      var CaCsum = U[0].q * cCO2(U[0].c, U[0].s) + U[1].q * cCO2(U[1].c, U[1].s) + QT * sh * CvC;
      var CaC = CaCsum / QT;
      var Pao = pFromCO2(CaO), Sa = S(Pao);
      var Pac = 40 + (CaC - 48.0 - 7.2 * (1 - Sa)) / 0.30;
      var VO2 = 10 * QT * (CaO - CvO);   // 폐가 받는 산소 = 몸이 쓰는 양(정상 상태)
      var VCO2 = 10 * QT * (CvC - CaC);
      var F = st.fi, Rq = VO2 > 1e-6 ? VCO2 / VO2 : 0.8;
      var PIO = F * (st.pb - 47);
      var PAid = PIO - Pac * (F + (1 - F) / Rq);
      var Cc = cO2(PAid);
      var adm = (Cc - CaO) / (Cc - CvO);
      res = { U: U, Pao: Pao, Pac: Pac, Sa: Sa, CaO: CaO, PAid: PAid, adm: adm, R: Rq, VO2: VO2, VCO2: VCO2, PIO: PIO };
    }
    function vqTxt(r) { return r === 0 ? '0' : (!isFinite(r) ? '∞' : (r < 10 ? r.toFixed(2) : r.toFixed(1))); }
    function update() {
      solve();
      [r1, r2].forEach(function (ro, i) {
        var u = res.U[i];
        ro.set('V̇A/Q̇ ' + vqTxt(u.r) + ', P O₂ ' + u.o.toFixed(0) + ', P CO₂ ' + u.c.toFixed(0) + ' mmHg, S ' + (u.q > 0 ? u.s.toFixed(3) : '— (혈류 없음)'));
      });
      rA.set('P O₂ ' + res.Pao.toFixed(0) + ', P CO₂ ' + res.Pac.toFixed(1) + ' mmHg, S ' + res.Sa.toFixed(3) + ', 함량 ' + res.CaO.toFixed(1) + ' mL/dL');
      rAa.set(Math.max(0, res.PAid - res.Pao).toFixed(0) + ' mmHg (이상적 P A O₂ ' + res.PAid.toFixed(0) + ')');
      rVA.set(!(res.PAid > PVO + 15) ? '— (이상적 폐포 P O₂ 가 너무 낮아 계산하지 않음)' : (100 * res.adm).toFixed(0) + ' %' + (st.fi >= 0.999 ? ' — 100 % 산소에서는 단락 비율과 거의 같다' : ''));
      draw();
    }

    /* ── 그리기 ── */
    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { a: { x: 0, y: 0, w: w, h: h * 0.54 }, b: { x: 0, y: h * 0.56, w: w, h: h * 0.44 } };
      return { a: { x: 0, y: 0, w: w * 0.56, h: h }, b: { x: w * 0.58, y: 0, w: w * 0.42, h: h } };
    }
    function marker(x, y, col, T, lab, shape, dx, dy) {
      ctx.fillStyle = col; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (shape === 'sq') ctx.rect(x - 5.5, y - 5.5, 11, 11); else if (shape === 'di') { ctx.moveTo(x, y - 7); ctx.lineTo(x + 7, y); ctx.lineTo(x, y + 7); ctx.lineTo(x - 7, y); ctx.closePath(); } else ctx.arc(x, y, 6, 0, 6.2832);
      ctx.fill(); ctx.stroke();
      if (lab) { ctx.fillStyle = col; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = dx < 0 ? 'right' : 'left'; ctx.fillText(lab, x + (dx || 9), y + (dy || -7)); }
    }
    function axes(T, R, xmax, ymax, xt, yt, xl, yl) {
      var L = R.x + 48, Rr = R.x + R.w - 14, Tp = R.y + 30, B = R.y + R.h - 40;
      var sx = function (v) { return L + v / xmax * (Rr - L); }, sy = function (v) { return B - v / ymax * (B - Tp); };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      ctx.textAlign = 'center'; xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(sx(v), Tp); ctx.lineTo(sx(v), B); ctx.stroke(); ctx.fillText(v, sx(v), B + 14); });
      ctx.textAlign = 'right'; yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(Rr, sy(v)); ctx.stroke(); ctx.fillText(v, L - 5, sy(v) + 4); });
      ctx.strokeStyle = T.figInk; ctx.strokeRect(L, Tp, Rr - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(xl, (L + Rr) / 2, B + 30);
      ctx.save(); ctx.translate(R.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(yl, 0, 0); ctx.restore();
      return { sx: sx, sy: sy, L: L, Rr: Rr, Tp: Tp, B: B };
    }
    function drawVQ(T, R) {
      var xmax = Math.max(160, Math.ceil((res.PIO + 10) / 40) * 40);
      var xt = []; for (var v = 0; v <= xmax; v += (xmax > 400 ? 200 : 40)) xt.push(v);
      var A = axes(T, R, xmax, 50, xt, [0, 10, 20, 30, 40, 50], 'P O₂ (mmHg)', 'P CO₂ (mmHg)');
      ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('O₂–CO₂ 도표', R.x + 6, R.y + 16);
      // 환기–관류 선
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      var first = true;
      for (var i = -30; i <= 40; i++) {
        var r = i === -30 ? 0 : Math.pow(10, i / 10), u = unit(r);
        var X = A.sx(u.o), Y = A.sy(Math.min(50, u.c));
        if (first) { ctx.moveTo(X, Y); first = false; } else ctx.lineTo(X, Y);
      }
      var uI = unit(Infinity); ctx.lineTo(A.sx(uI.o), A.sy(0)); ctx.stroke();
      marker(A.sx(PVO), A.sy(PVC), T.figViolet, T, 'v̄', 'ci', 8, -8);
      marker(A.sx(uI.o), A.sy(0), T.figGreen, T, 'I', 'ci', -10, -8);
      var cols = [T.figAmber, T.figTeal];
      res.U.forEach(function (u, k) { if (u.q > 0 || u.v > 0) marker(A.sx(u.o), A.sy(Math.min(50, u.c)), cols[k], T, String(k + 1), 'sq', 9, k ? 16 : -8); });
      marker(A.sx(res.Pao), A.sy(Math.min(50, res.Pac)), T.figRed, T, 'a', 'di', -10, 16);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('파란 선: 환기–관류 선 (V̇A/Q̇ 0 → ∞)', A.Rr - 4, A.Tp + 14);
    }
    function drawODC(T, R) {
      var A = axes(T, R, 160, 1, [0, 40, 80, 120, 160], [0, 0.25, 0.5, 0.75, 1], 'P O₂ (mmHg)', '포화도 S');
      ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('산소 해리 곡선 — 함량으로 섞기', R.x + 6, R.y + 16);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      for (var p = 0; p <= 160; p += 1) { var X = A.sx(p), Y = A.sy(S(p)); if (p) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.stroke();
      var cols = [T.figAmber, T.figTeal];
      var pts = res.U.map(function (u) { return u.q > 0 ? u : null; });
      // 혈류 가중 평균 분압(비교용)
      var qs = res.U[0].q + res.U[1].q + QT * st.sh / 100;
      var pw = (res.U[0].q * res.U[0].o + res.U[1].q * res.U[1].o + QT * st.sh / 100 * PVO) / qs;
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(A.L, A.sy(res.Sa)); ctx.lineTo(A.sx(Math.min(160, res.Pao)), A.sy(res.Sa)); ctx.lineTo(A.sx(Math.min(160, res.Pao)), A.B); ctx.stroke(); ctx.setLineDash([]);
      pts.forEach(function (u, k) { if (u) marker(A.sx(Math.min(160, u.o)), A.sy(u.s), cols[k], T, String(k + 1), 'sq', k ? 9 : -9, k ? 16 : -8); });
      if (st.sh > 0) marker(A.sx(PVO), A.sy(S(PVO)), T.figViolet, T, '단락', 'ci', 9, 16);
      marker(A.sx(Math.min(160, res.Pao)), A.sy(res.Sa), T.figRed, T, 'a', 'di', 9, 16);
      if (pw <= 160) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(A.sx(pw), A.B); ctx.lineTo(A.sx(pw), A.B - 10); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('분압 평균 ' + pw.toFixed(0), A.sx(pw), A.B - 14);
      }
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('a: 함량으로 섞은 동맥혈' + (res.Pao > 160 ? ' (' + res.Pao.toFixed(0) + ' mmHg, 축 밖)' : ''), A.Rr - 4, A.B - 32);
    }
    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var P = layout(); drawVQ(T, P.a); drawODC(T, P.b);
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    update();
  },
});
