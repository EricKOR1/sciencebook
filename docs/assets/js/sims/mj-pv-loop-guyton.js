/* 동물생리학 7 ⑤·⑥ 압력–부피 고리 실험대: SV = Ees(EDV − V0)/(Ees + Ea) 로 고리를 그리고(ESPVR·EDPVR·Ea 직선), 옆 칸의 가이턴 도표에서 정맥 환류 직선과 심장 기능 곡선의 교점을 함께 보여 준다 */
Sims.register('mj-pv-loop-guyton', {
  title: '압력–부피 고리 실험대와 가이턴 도표',
  caption: '왼쪽은 좌심실의 압력–부피 고리이다. 앞부하(확장기 말 부피), 뒷부하(동맥 탄성 Ea), 수축성(수축기 말 탄성 Ees), 심박수를 바꾸면 수축기 말 점이 언제나 기울기 Ees 의 ESPVR 직선 위에 놓이는 것, 고리의 넓이(박출 일)와 박출률이 어떻게 달라지는지 볼 수 있다. 오른쪽은 가이턴 도표로, 평균 순환 충만압 Pmsf 와 정맥 환류 저항 RVR 을 바꾸면 정맥 환류 직선과 심장 기능 곡선의 교점(심박출량과 우심방 압력)이 움직인다. 모형: SV = Ees(EDV − V0)/(Ees + Ea), V0 = 0, 확장기 말 압력–부피 관계는 P = 0.9(e의 0.019V 제곱 − 1), 박출 구간은 수축기 말 압력의 0.8 배에서 시작해 1.2 배까지 솟았다가 내려오는 꼴로 그렸다(모양만 모식이고, 넓이는 사다리꼴 적분으로 센다). 박출 중 압력이 정점까지 솟는 모양을 넣었으므로 고리의 넓이는 박출 압력을 하나의 평균으로 어림한 예제 5 의 값보다 조금 크게 나온다. 두 칸은 각각 따로 계산하며, 심장 기능 곡선은 CO = 기울기 ×(P + 2) 가 위에서 포화하는 꼴이고, 포화 수준도 수축성과 함께 오르게 두었다.',
  init: function (api) {
    var DEF = { edv: 120, ea: 1.43, ees: 2.0, hr: 72, pmsf: 7, rvr: 1.4, k: 2.5 };
    var st = {};
    Object.keys(DEF).forEach(function (q) { st[q] = DEF[q]; });
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.6 : 0.52; }, label: '압력–부피 고리와 가이턴 도표' });
    var ctx = cv.ctx;
    var rSV = api.readout('1회 박출량 · 박출률 ');
    var rP = api.readout('수축기 말 압력 ');
    var rW = api.readout('박출 일 · 외부 일률 ');
    var rG = api.readout('가이턴 교점 ');

    var g1 = api.group();
    var sEdv = api.slider({ parent: g1, id: 'mj-pv-loop-guyton-edv', label: '앞부하 EDV (mL)', min: 80, max: 180, step: 1, value: st.edv,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.edv = v; refresh(); } });
    var sEa = api.slider({ parent: g1, id: 'mj-pv-loop-guyton-ea', label: '뒷부하 Ea (mmHg/mL)', min: 0.5, max: 3, step: 0.01, value: st.ea,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.ea = v; refresh(); } });
    var g2 = api.group();
    var sEes = api.slider({ parent: g2, id: 'mj-pv-loop-guyton-ees', label: '수축성 Ees (mmHg/mL)', min: 1, max: 4, step: 0.05, value: st.ees,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.ees = v; refresh(); } });
    var sHr = api.slider({ parent: g2, id: 'mj-pv-loop-guyton-hr', label: '심박수 (회/분)', min: 50, max: 180, step: 1, value: st.hr,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.hr = v; refresh(); } });
    var g3 = api.group();
    var sPm = api.slider({ parent: g3, id: 'mj-pv-loop-guyton-pmsf', label: '평균 순환 충만압 (mmHg)', min: 3, max: 14, step: 0.1, value: st.pmsf,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.pmsf = v; refresh(); } });
    var sRv = api.slider({ parent: g3, id: 'mj-pv-loop-guyton-rvr', label: '정맥 환류 저항 (mmHg·min/L)', min: 0.6, max: 3, step: 0.05, value: st.rvr,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.rvr = v; refresh(); } });
    var g4 = api.group();
    api.button('처음 값으로', function () { setAll(DEF); }, { parent: g4, primary: true });
    api.button('운동(교감 자극)', function () { setAll({ edv: 140, ea: 1.0, ees: 3.4, hr: 150, pmsf: 12, rvr: 0.8, k: 4.5 }); }, { parent: g4 });

    function setAll(o) {
      st.k = o.k; sEdv.set(o.edv); sEa.set(o.ea); sEes.set(o.ees); sHr.set(o.hr); sPm.set(o.pmsf); sRv.set(o.rvr); refresh();
    }
    function fm(v, n) { if (Math.abs(v) < Math.pow(10, -n) / 2) v = 0; var s = v.toFixed(n); return v < 0 ? s.replace('-', '−') : s; }
    function edpvr(V) { return 0.9 * (Math.exp(0.019 * V) - 1); }
    function model() {
      var SV = st.ees * st.edv / (st.ees + st.ea), ESV = st.edv - SV, Pes = st.ea * SV;
      var pts = [], i, V, u;
      for (i = 0; i <= 60; i++) { V = ESV + SV * i / 60; pts.push([V, edpvr(V)]); }
      for (i = 0; i <= 60; i++) { u = i / 60; V = st.edv - SV * u; pts.push([V, Pes * (0.8 + 0.2 * u + 0.2931 * Math.sin(Math.PI * u))]); }
      var A = 0;
      for (i = 0; i < pts.length; i++) { var a = pts[i], b = pts[(i + 1) % pts.length]; A += a[0] * b[1] - b[0] * a[1]; }
      return { SV: SV, ESV: ESV, Pes: Pes, pts: pts, W: Math.abs(A) / 2 * 1.3332e-4 };
    }
    function sat(x) { var a = 3.2 * st.k, M = 4.4 * st.k; return x <= a ? Math.max(x, 0) : a + (M - a) * (1 - Math.exp(-(x - a) / (M - a))); }
    function co(P) { return sat(st.k * (P + 2)); }
    function vr(P) { return Math.max((st.pmsf - Math.max(P, -2)) / st.rvr, 0); }
    function guyton() {
      var lo = -6, hi = 20, mid, i;
      for (i = 0; i < 80; i++) { mid = (lo + hi) / 2; if (co(mid) < vr(mid)) lo = mid; else hi = mid; }
      return { P: mid, CO: co(mid) };
    }
    function refresh() {
      var m = model(), gy = guyton();
      rSV.set(m.SV.toFixed(1) + ' mL · ' + (100 * m.SV / st.edv).toFixed(0) + ' %');
      rP.set(m.Pes.toFixed(0) + ' mmHg (' + (m.Pes * 0.1333).toFixed(1) + ' kPa), 심박출량 ' + (m.SV * st.hr / 1000).toFixed(2) + ' L/min');
      rW.set(m.W.toFixed(2) + ' J · ' + (m.W * st.hr / 60).toFixed(2) + ' W');
      rG.set('우심방 압력 ' + fm(gy.P, 2) + ' mmHg, 심박출량 ' + gy.CO.toFixed(2) + ' L/min');
      draw();
    }
    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { a: { x: 0, y: 0, w: w, h: h * 0.54 }, b: { x: 0, y: h * 0.56, w: w, h: h * 0.44 } };
      return { a: { x: 0, y: 0, w: w * 0.54, h: h }, b: { x: w * 0.57, y: 0, w: w * 0.43, h: h } };
    }
    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var P = layout(); drawPV(T, P.a); drawGuyton(T, P.b);
    }
    function frame(T, L, R, Tp, B, xr, yr, xt, yt, xlab, ylab) {
      var sx = function (v) { return L + (v - xr[0]) / (xr[1] - xr[0]) * (R - L); };
      var sy = function (v) { return B - (v - yr[0]) / (yr[1] - yr[0]) * (B - Tp); };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      ctx.textAlign = 'center';
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(sx(v), Tp); ctx.lineTo(sx(v), B); ctx.stroke(); ctx.fillText(fm(v, 0), sx(v), B + 14); });
      ctx.textAlign = 'right';
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); ctx.fillText(fm(v, 0), L - 5, sy(v) + 4); });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText(xlab, (L + R) / 2, B + 30);
      ctx.save(); ctx.translate(L - 34, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(ylab, 0, 0); ctx.restore();
      return { sx: sx, sy: sy };
    }
    function drawPV(T, r) {
      var L = r.x + 48, R = r.x + r.w - 10, Tp = r.y + 26, B = r.y + r.h - 44;
      var m = model(), i, ym = Math.max(220, Math.ceil(1.25 * m.Pes / 50) * 50), yt = [];
      for (i = 0; i <= ym - 20; i += 50) yt.push(i);
      var S = frame(T, L, R, Tp, B, [0, 200], [0, ym], [0, 50, 100, 150, 200], yt, '좌심실 부피 (mL)', '좌심실 압력 (mmHg)');
      // EDPVR
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.4; ctx.setLineDash([6, 4]); ctx.beginPath();
      for (i = 0; i <= 100; i++) { var V = 2 * i, Y = S.sy(edpvr(V)); if (i) ctx.lineTo(S.sx(V), Y); else ctx.moveTo(S.sx(V), Y); }
      ctx.stroke(); ctx.setLineDash([]);
      // ESPVR
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.6; ctx.beginPath();
      var Vm = Math.min(200, ym / st.ees);
      ctx.moveTo(S.sx(0), S.sy(0)); ctx.lineTo(S.sx(Vm), S.sy(st.ees * Vm)); ctx.stroke();
      // Ea 직선
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.3; ctx.setLineDash([3, 3]); ctx.beginPath();
      ctx.moveTo(S.sx(st.edv), S.sy(0)); ctx.lineTo(S.sx(m.ESV), S.sy(m.Pes)); ctx.stroke(); ctx.setLineDash([]);
      // 고리
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.4; ctx.beginPath();
      m.pts.forEach(function (p, j) { var X = S.sx(p[0]), Y = S.sy(p[1]); if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.closePath(); ctx.stroke();
      ctx.fillStyle = T.figSoftRed; ctx.globalAlpha = 0.45; ctx.fill(); ctx.globalAlpha = 1;
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(S.sx(m.ESV), S.sy(m.Pes), 4.5, 0, 7); ctx.fill();
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figViolet;
      ctx.fillText('ESPVR', S.sx(Math.min(Vm, 200) * 0.62) + 4, S.sy(st.ees * Math.min(Vm, 200) * 0.62) - 6);
      ctx.fillStyle = T.figBlue; ctx.fillText('EDPVR', S.sx(168), S.sy(edpvr(168)) - 6);
      ctx.fillStyle = T.figGreen; ctx.textAlign = 'right'; ctx.fillText('기울기 −Ea', S.sx(st.edv) - 6, S.sy(8) - 4);
      ctx.fillStyle = T.figRed; ctx.textAlign = 'center';
      ctx.fillText('넓이 = 박출 일', S.sx((m.ESV + st.edv) / 2), S.sy(m.Pes * 0.45));
    }
    function drawGuyton(T, r) {
      var L = r.x + 48, R = r.x + r.w - 10, Tp = r.y + 26, B = r.y + r.h - 44;
      var gy = guyton(), ym = Math.max(14, Math.ceil((gy.CO + 1.5) / 4) * 4), yt = [];
      for (var q = 0; q < ym; q += 4) yt.push(q);
      var S = frame(T, L, R, Tp, B, [-4, 16], [0, ym], [-4, 0, 4, 8, 12, 16], yt, '우심방 압력 (mmHg)', '흐름 (L/min)');
      function curve(f, col, w) {
        ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
        var on = false;   // 칸 위로 넘는 부분은 그리지 않는다(위 테두리에 눌린 가짜 고원 방지)
        for (var i = 0; i <= 200; i++) { var P = -4 + 20 * i / 200, v = f(P), Y = S.sy(v); if (v > ym) { on = false; continue; } if (on) ctx.lineTo(S.sx(P), Y); else ctx.moveTo(S.sx(P), Y); on = true; }
        ctx.stroke();
      }
      curve(vr, T.figBlue, 2.2); curve(co, T.figRed, 2.2);
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(S.sx(gy.P), S.sy(gy.CO), 5, 0, 7); ctx.fill();
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
      ctx.fillText('(' + fm(gy.P, 2) + ', ' + gy.CO.toFixed(2) + ')', S.sx(gy.P) + 8, S.sy(gy.CO) + 16);
      ctx.fillStyle = T.figBlue; ctx.fillText('정맥 환류', S.sx(st.pmsf - 0.4 * st.rvr * 3) + 4, S.sy(1.6));
      ctx.fillStyle = T.figRed; ctx.textAlign = 'right'; ctx.fillText('심장 기능 곡선', R - 6, Tp + 16);
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    refresh();
  },
});
