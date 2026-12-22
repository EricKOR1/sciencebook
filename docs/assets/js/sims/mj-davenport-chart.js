/* 동물생리학 9 ⑬ 데이븐포트 도표 실험대: 헨더슨–하셀바흐 등압선과 완충선 위에서 P(CO₂)·고정 산·보상을 바꾸며 점이 지나간 길을 쌓아 보여 준다 */
Sims.register('mj-davenport-chart', {
  title: '데이븐포트 도표 실험대 — 완충선, 등압선, 보상의 길',
  caption: '가상의 모형이다. 점은 완충선 [HCO₃⁻] = 24 − (넣은 고정 산) + (콩팥이 더한 HCO₃⁻) − β(NB)(pH − 7.40) 과 P(CO₂) 등압선 [HCO₃⁻] = 0.03·P(CO₂)·10의 (pH − 6.1) 제곱 의 교점이다(고정 산은 탄산수소와 다른 완충제가 함께 받은 H⁺ 의 총량, mmol/L). 보상은 비례 제어로 넣었다: 호흡 보상은 P(CO₂) 를 (보상 이득 × 85) mmHg/pH × (pH − 7.40) 만큼, 콩팥 보상은 HCO₃⁻ 를 (보상 이득 × 99) mmol/L/pH × (7.40 − pH) 만큼 더한다(이득 1 의 콩팥 보상은 예제 13 (2) 의 크기이고, 이득 1 의 호흡 보상은 예제 13 (3) 의 크기이다 — 고정 산 15 mmol/L 에서 P(CO₂) 가 26 mmHg 로 내려가며 HCO₃⁻ 도 완충선을 따라 조금 내려간다). 조작할 때마다 점이 지나간 길이 쌓이니, P(CO₂) 만 바꾸면 완충선을, 산을 넣거나 콩팥 보상을 켜면 등압선을 따라 움직이는 것을 확인해 보자. 보상 이득을 키워도 pH 는 7.40 에 닿지 않는다. 시간 경과(분·일)와 실제 판단 기준은 다루지 않는다.',
  init: function (api) {
    var DEF = { p: 40, acid: 0, beta: 10, gain: 1, resp: false, renal: false };
    var st = { p: 40, acid: 0, beta: 10, gain: 1, resp: false, renal: false };
    var trail = [], cur = null;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.6; }, label: '데이븐포트 도표: 가로 pH, 세로 탄산수소 농도' });
    var ctx = cv.ctx;
    var rPH = api.readout('pH ');
    var rHC = api.readout('[HCO₃⁻] ');
    var rP = api.readout('P(CO₂) ');
    var rH = api.readout('[H⁺] ');
    var rE = api.readout('pH 의 남은 오차 ');
    var g1 = api.group();
    var sP = api.slider({ parent: g1, id: 'mj-davenport-chart-pco2', label: '환기로 정해지는 P(CO₂) (mmHg)', min: 15, max: 80, step: 1, value: 40, format: function (v) { return v.toFixed(0) + ' (' + (v * 0.1333).toFixed(1) + ' kPa)'; }, onInput: function (v) { st.p = v; update(); } });
    var sA = api.slider({ parent: g1, id: 'mj-davenport-chart-acid', label: '넣은 고정 산(+)·염기(−) (mmol/L)', min: -15, max: 20, step: 0.5, value: 0, format: function (v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(1); }, onInput: function (v) { st.acid = v; update(); } });
    var g2 = api.group();
    var sB = api.slider({ parent: g2, id: 'mj-davenport-chart-beta', label: '탄산수소 아닌 완충 용량 β(NB) (mM/pH)', min: 5, max: 30, step: 1, value: 10, format: function (v) { return v.toFixed(0) + (v === 25 ? ' (시험관 전혈)' : v === 10 ? ' (세포 외액)' : ''); }, onInput: function (v) { st.beta = v; update(); } });
    var sG = api.slider({ parent: g2, id: 'mj-davenport-chart-gain', label: '보상 이득', min: 0, max: 5, step: 0.1, value: 1, format: function (v) { return '×' + v.toFixed(1); }, onInput: function (v) { st.gain = v; update(); } });
    var g3 = api.group();
    var bR = api.button('호흡 보상 켜기', function () { st.resp = !st.resp; sync(); update(); }, { parent: g3, toggle: true, pressed: false });
    var bK = api.button('콩팥 보상 켜기', function () { st.renal = !st.renal; sync(); update(); }, { parent: g3, toggle: true, pressed: false });
    api.button('지나간 길 지우기', function () { trail = [cur]; draw(); }, { parent: g3 });
    api.button('처음 값으로', function () {
      st.resp = false; st.renal = false; sync();
      sP.set(DEF.p); sA.set(DEF.acid); sB.set(DEF.beta); sG.set(DEF.gain); trail = []; update();
    }, { parent: g3, primary: true });
    function sync() { bR.setAttribute('aria-pressed', st.resp ? 'true' : 'false'); bK.setAttribute('aria-pressed', st.renal ? 'true' : 'false'); }

    function iso(p, pH) { return 0.03 * p * Math.pow(10, pH - 6.1); }
    // 주어진 조건의 평형점: pH 에 대해 단조 감소하는 함수의 근을 이분법으로
    function solve(s) {
      var cr = s.resp ? 85 * s.gain : 0, ck = s.renal ? 99 * s.gain : 0;
      function P(pH) { return Math.max(5, s.p + cr * (pH - 7.40)); }
      function HC(pH) { return 24 - s.acid + ck * (7.40 - pH) - s.beta * (pH - 7.40); }
      function f(pH) { var h = HC(pH); return h <= 0 ? -1 : 6.1 + Math.log10(h / (0.03 * P(pH))) - pH; }
      var lo = 6.6, hi = 8.0;
      for (var i = 0; i < 80; i++) { var m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
      var pH = (lo + hi) / 2;
      return { pH: pH, hc: HC(pH), p: P(pH), base: 24 - s.acid + ck * (7.40 - pH) };
    }
    var prevS = null;
    function update() {
      var S = { p: st.p, acid: st.acid, beta: st.beta, gain: st.gain, resp: st.resp, renal: st.renal };
      var nxt = solve(S);
      if (prevS && trail.length) {
        // 이전 조건에서 새 조건까지 매개변수를 고르게 바꾸며 지나간 길을 쌓는다(보상 켜기는 이득 0 → 이득)
        for (var k = 1; k <= 24; k++) {
          var t = k / 24, M = {
            p: prevS.p + (S.p - prevS.p) * t, acid: prevS.acid + (S.acid - prevS.acid) * t,
            beta: prevS.beta + (S.beta - prevS.beta) * t, gain: 1, resp: true, renal: true
          };
          var gR0 = prevS.resp ? prevS.gain : 0, gR1 = S.resp ? S.gain : 0, gK0 = prevS.renal ? prevS.gain : 0, gK1 = S.renal ? S.gain : 0;
          var a = solveG(M, gR0 + (gR1 - gR0) * t, gK0 + (gK1 - gK0) * t);
          trail.push(a);
        }
        if (trail.length > 1500) trail = trail.slice(trail.length - 1500);
      } else trail = [nxt];
      prevS = S; cur = nxt;
      rPH.set(cur.pH.toFixed(2));
      rHC.set(cur.hc.toFixed(1) + ' mM');
      rP.set(cur.p.toFixed(1) + ' mmHg (' + (cur.p * 0.1333).toFixed(1) + ' kPa)');
      rH.set((1e9 * Math.pow(10, -cur.pH)).toFixed(0) + ' nM');
      var e = cur.pH - 7.40;
      rE.set((e < 0 ? '−' : e > 0 ? '+' : '') + Math.abs(e).toFixed(2));
      draw();
    }
    function solveG(M, gr, gk) {
      var cr = 85 * gr, ck = 99 * gk;
      function P(pH) { return Math.max(5, M.p + cr * (pH - 7.40)); }
      function HC(pH) { return 24 - M.acid + ck * (7.40 - pH) - M.beta * (pH - 7.40); }
      var lo = 6.6, hi = 8.0;
      for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2, h = HC(m), v = h <= 0 ? -1 : 6.1 + Math.log10(h / (0.03 * P(m))) - m; if (v > 0) lo = m; else hi = m; }
      var pH = (lo + hi) / 2;
      return { pH: pH, hc: HC(pH), p: P(pH), base: 24 - M.acid + ck * (7.40 - pH) };
    }
    function draw() {
      if (!cur) return;
      var T = api.tokens(), W = cv.w, H = cv.h;
      ctx.clearRect(0, 0, W, H);
      var r = { x: 52, y: 18, w: W - 70, h: H - 62 };
      var xr = [7.0, 7.7], yr = [0, 40];
      function X(v) { return r.x + (v - xr[0]) / (xr[1] - xr[0]) * r.w; }
      function Y(v) { return r.y + r.h - (v - yr[0]) / (yr[1] - yr[0]) * r.h; }
      ctx.fillStyle = T.figSoftGreen; ctx.globalAlpha = 0.5; ctx.fillRect(X(7.35), r.y, X(7.45) - X(7.35), r.h); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.textAlign = 'center';
      for (var t = 7.0; t <= 7.7001; t += 0.1) { ctx.beginPath(); ctx.moveTo(X(t), r.y); ctx.lineTo(X(t), r.y + r.h); ctx.stroke(); ctx.fillText(t.toFixed(1), X(t), r.y + r.h + 14); }
      ctx.textAlign = 'right';
      for (var u = 0; u <= 40; u += 10) { ctx.beginPath(); ctx.moveTo(r.x, Y(u)); ctx.lineTo(r.x + r.w, Y(u)); ctx.stroke(); ctx.fillText(String(u), r.x - 5, Y(u) + 4); }
      ctx.strokeStyle = T.figInk; ctx.strokeRect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('pH', r.x + r.w / 2, r.y + r.h + 32);
      ctx.textAlign = 'left'; ctx.fillText('[HCO₃⁻] (mM)', r.x + 6, r.y + 14);
      ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
      // 등압선
      var isos = [20, 40, 60, 80];
      if (isos.indexOf(Math.round(cur.p)) < 0) isos.push(cur.p);
      isos.forEach(function (p) {
        var isCur = Math.abs(p - cur.p) < 0.01;
        ctx.strokeStyle = isCur ? T.figBlue : T.figMuted; ctx.lineWidth = isCur ? 2 : 1.2; ctx.setLineDash(isCur ? [] : [5, 4]);
        ctx.beginPath();
        for (var pH = 7.0; pH <= 7.7001; pH += 0.005) { var y = iso(p, pH); if (pH === 7.0) ctx.moveTo(X(pH), Y(y)); else ctx.lineTo(X(pH), Y(y)); }
        ctx.stroke(); ctx.setLineDash([]);
        var pe = 6.1 + Math.log10(38 / (0.03 * p)), lx, ly;
        if (pe < 7.68) { lx = X(pe) + 3; ly = Y(38); } else { lx = X(7.6); ly = Y(iso(p, 7.6)) - 6; }
        ctx.fillStyle = isCur ? T.figBlue : T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(p.toFixed(0) + ' mmHg', lx, ly);
      });
      // 정상점을 지나는 완충선과 지금의 완충선
      function bline(b, col, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.setLineDash(dash); ctx.beginPath();
        ctx.moveTo(X(7.0), Y(b - st.beta * (7.0 - 7.40))); ctx.lineTo(X(7.7), Y(b - st.beta * (7.7 - 7.40))); ctx.stroke(); ctx.setLineDash([]);
      }
      bline(24, T.figRed, [7, 5]);
      if (Math.abs(cur.base - 24) > 0.05) bline(cur.base, T.figRed, [2, 4]);
      // 지나간 길
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.2; ctx.beginPath();
      trail.forEach(function (q, i) { if (i) ctx.lineTo(X(q.pH), Y(q.hc)); else ctx.moveTo(X(q.pH), Y(q.hc)); });
      ctx.stroke();
      // 정상점과 현재 점
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(X(7.40), Y(24), 4, 0, 7); ctx.fill();
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('N', X(7.40) + 6, Y(24) + 16);
      ctx.fillStyle = T.figViolet; ctx.beginPath(); ctx.arc(X(cur.pH), Y(cur.hc), 6, 0, 7); ctx.fill();
      ctx.restore();
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figRed;
      ctx.fillText('완충선(긴 점선: 정상점을 지남)', r.x + r.w - 6, r.y + r.h - 8);
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    update();
  }
});
