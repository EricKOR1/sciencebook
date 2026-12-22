/* 식물생리학 8 ⑧: 침수 뿌리의 산소·에너지 실험대 — 통기 조직 공극률·조직 호흡·방사 산소 손실 장벽·뿌리 길이로 뿌리 속 산소 분포와 무산소 구간의 ATP·당 수지를 본다 */
(function () {
  var C0 = 8.7, D = 2.0e-5, LAM0 = 0.01;   // mol/m³, m²/s, 장벽이 없을 때 옆으로 새는 비율(s⁻¹, 뿌리 부피당)
  var SUGAR = 10 / 180.16 * 1000;          // 뿌리 당 10 mg/g = 55.5 µmol/g
  // 정상 상태 εD C'' = q + λC (C > 0), C(0) = C0, C'(L) = 0. 산소가 0 이 되면 그 너머는 무산소(소비 0).
  // q = qt(1 − ε): 뿌리 부피당 소비, λ = LAM0(1 − b)
  function solve(eps, qt, b, Lroot) {
    var q = qt * (1 - eps), lam = LAM0 * (1 - b), eD = eps * D;
    var s, prof;
    if (lam < 1e-12) {
      s = Math.sqrt(2 * eD * C0 / q);
      prof = function (x) {
        if (Lroot <= s) return C0 - q / eD * (Lroot * x - x * x / 2);
        return x < s ? C0 * Math.pow(1 - x / s, 2) : 0;
      };
    } else {
      var k = Math.sqrt(lam / eD);
      s = acosh(1 + lam * C0 / q) / k;
      prof = function (x) {
        if (Lroot <= s) return -q / lam + (C0 + q / lam) * Math.cosh(k * (Lroot - x)) / Math.cosh(k * Lroot);
        return x < s ? (q / lam) * (Math.cosh(k * (s - x)) - 1) : 0;
      };
    }
    var reach = Math.min(Lroot, s);
    return { s: s, reach: reach, anox: Math.max(0, Lroot - s), tip: Math.max(0, prof(Lroot)), C: prof, sNoLeak: Math.sqrt(2 * eD * C0 / q) };
  }
  function acosh(x) { return Math.log(x + Math.sqrt(x * x - 1)); }
  // ATP·당 수지(조직 1 g 기준, 밀도 1 g/cm³): 호기 ATP = 30/6 × O₂ 소비, 무산소 구간은 호기 ATP 의 share 를 발효(2 ATP/포도당)로
  function energy(qt, share) {
    var o2 = qt * 3600;              // µmol O₂ g⁻¹ h⁻¹
    var glcA = o2 / 6, atpA = 30 * glcA;
    var glcF = share * atpA / 2;
    return { o2: o2, glcA: glcA, atpA: atpA, glcF: glcF, fold: glcF / glcA, hours: SUGAR / glcF, hoursA: SUGAR / glcA };
  }
  var MODEL = { solve: solve, energy: energy };

  Sims.register('mj-flooded-root-oxygen', {
    title: '침수 뿌리의 산소·에너지 실험대 — 통기 조직과 장벽, 그리고 발효의 장부',
    caption: '공극률 ε, 조직 호흡 q, 방사 산소 손실 장벽, 뿌리 길이를 바꾸어 보자. 뿌리 밑동의 기체 공간 산소 농도는 공기와 같고(C0 = 8.7 mol/m³, D = 2.0 × 10⁻⁵ m²/s), 정상 상태 εD C″ = q(1 − ε) + λC 를 풀었다. ' +
      'λC 는 장벽이 약할수록 커지는 옆면 산소 손실(λ = 0.01 s⁻¹ × (1 − 장벽))이고, 장벽이 완전하면 산소가 닿는 길이는 Lmax = √(2εDC0/[q(1 − ε)]) 이다(회색 점선). 산소가 0 이 된 너머(빨강)는 무산소 구간이다. ' +
      '호흡은 산소가 있는 한 일정하다고 두었고(호흡의 산소 의존성은 넣지 않음), 무산소 구간은 호기 ATP 의 일부를 발효(포도당당 2 ATP, 호흡은 30)로 유지한다고 두어 당 소비 배수와 뿌리 당 10 mg/g 이 바닥나는 시간을 셈했다(줄기에서 오는 당 없음, 조직 밀도 1 g/cm³).',
    model: MODEL,
    init: function (api) {
      var DEF = { eps: 0.15, qt: 0.015, b: 0.7, L: 10, sh: 0.4 };
      var st = { eps: DEF.eps, qt: DEF.qt, b: DEF.b, L: DEF.L, sh: DEF.sh };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.6; }, label: '뿌리 그림, 산소 농도 분포, 단면과 ATP 막대' });
      var ctx = cv.ctx;
      var rR = api.readout('산소가 닿는 길이 ');
      var rT = api.readout('뿌리 끝 O₂ ');
      var rA = api.readout('뿌리 전체 ATP (모두 호기일 때 대비) ');
      var rG = api.readout('무산소 구간: 당 소비 · 바닥까지 ');
      var g1 = api.group();
      var sE = api.slider({ parent: g1, id: 'mj-flooded-root-oxygen-eps', label: '공극률 ε', min: 0.01, max: 0.5, step: 0.01, value: st.eps,
        format: function (v) { return (100 * v).toFixed(0) + ' %'; }, onInput: function (v) { st.eps = v; update(); } });
      var sQ = api.slider({ parent: g1, id: 'mj-flooded-root-oxygen-q', label: '조직 호흡 q (mol m⁻³ s⁻¹)', min: 0.002, max: 0.03, step: 0.001, value: st.qt,
        format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.qt = v; update(); } });
      var g2 = api.group();
      var sB = api.slider({ parent: g2, id: 'mj-flooded-root-oxygen-b', label: '방사 산소 손실 장벽 (0 없음 ~ 1 완전)', min: 0, max: 1, step: 0.05, value: st.b,
        format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.b = v; update(); } });
      var sL = api.slider({ parent: g2, id: 'mj-flooded-root-oxygen-L', label: '뿌리 길이 (cm)', min: 2, max: 20, step: 0.5, value: st.L,
        format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.L = v; update(); } });
      var g3 = api.group();
      var sS = api.slider({ parent: g3, id: 'mj-flooded-root-oxygen-sh', label: '무산소 구간이 지키는 ATP 몫 (%)', min: 10, max: 100, step: 5, value: 100 * st.sh,
        format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.sh = v / 100; update(); } });
      api.button('예제 10 조건', function () { sE.set(0.30); sQ.set(0.010); sB.set(1); sL.set(14); }, { parent: g3 });
      api.button('처음 값', function () { sE.set(DEF.eps); sQ.set(DEF.qt); sB.set(DEF.b); sL.set(DEF.L); sS.set(100 * DEF.sh); }, { parent: g3 });
      var m = null, e = null;
      function update() {
        m = solve(st.eps, st.qt, st.b, st.L / 100);
        e = energy(st.qt, st.sh);
        rR.set((100 * m.reach).toFixed(1) + ' cm' + (m.anox > 0 ? ' (무산소 ' + (100 * m.anox).toFixed(1) + ' cm)' : ' (끝까지)') + ' · 장벽 완전 시 Lmax ' + (100 * m.sNoLeak).toFixed(1) + ' cm');
        rT.set(m.tip.toFixed(2) + ' mol/m³');
        var frac = (m.reach + st.sh * m.anox) / (st.L / 100);
        rA.set((100 * frac).toFixed(0) + ' %');
        rG.set(m.anox > 0 ? '호기의 ' + e.fold.toFixed(2) + ' 배 · ' + e.hours.toFixed(1) + ' 시간' : '무산소 구간 없음');
        draw();
      }
      function draw() {
        var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
        var w = cv.w, h = cv.h;
        if (w < 560) {
          rootPic(T, { x: 0, y: 0, w: w, h: h * 0.2 });
          profile(T, { x: 0, y: h * 0.2, w: w, h: h * 0.46 });
          section(T, { x: 0, y: h * 0.67, w: w * 0.45, h: h * 0.33 });
          atp(T, { x: w * 0.45, y: h * 0.67, w: w * 0.55, h: h * 0.33 });
        } else {
          rootPic(T, { x: 0, y: 0, w: w * 0.66, h: h * 0.27 });
          profile(T, { x: 0, y: h * 0.27, w: w * 0.66, h: h * 0.73 });
          section(T, { x: w * 0.67, y: 0, w: w * 0.33, h: h * 0.4 });
          atp(T, { x: w * 0.67, y: h * 0.42, w: w * 0.33, h: h * 0.58 });
        }
      }
      var XMAX = 20;
      function frame(r) { return { L: r.x + 50, R: r.x + r.w - 14 }; }
      function rootPic(T, r) {
        var f = frame(r), sx = function (x) { return f.L + x / XMAX * (f.R - f.L); };
        var y = r.y + r.h * 0.58, th = Math.min(16, r.h * 0.26);
        var Lr = st.L;
        // 밑동(줄기 쪽)
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText('밑동', f.L - 6, y + 4);
        var N = 120;
        for (var i = 0; i < N; i++) {
          var x0 = Lr * i / N, x1 = Lr * (i + 1) / N, c = m.C((x0 + x1) / 200);
          var a = c / C0;
          ctx.fillStyle = c <= 1e-6 ? T.figRed : T.figBlue;
          ctx.globalAlpha = c <= 1e-6 ? 0.85 : 0.18 + 0.8 * a;
          ctx.fillRect(sx(x0), y - th / 2, sx(x1) - sx(x0) + 0.6, th);
        }
        ctx.globalAlpha = 1;
        // 뿌리 끝(둥글게)
        ctx.fillStyle = m.tip <= 1e-6 ? T.figRed : T.figBlue; ctx.globalAlpha = m.tip <= 1e-6 ? 0.85 : 0.18 + 0.8 * m.tip / C0;
        ctx.beginPath(); ctx.arc(sx(Lr), y, th / 2, -Math.PI / 2, Math.PI / 2); ctx.fill(); ctx.globalAlpha = 1;
        // 장벽(테두리 굵기)
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 0.6 + 3.4 * st.b;
        ctx.beginPath(); ctx.moveTo(sx(0), y - th / 2); ctx.lineTo(sx(Lr), y - th / 2); ctx.arc(sx(Lr), y, th / 2, -Math.PI / 2, Math.PI / 2); ctx.lineTo(sx(0), y + th / 2); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(cv.w < 560 ? '뿌리: 파랑 = O₂, 빨강 = 무산소, 주황 = 장벽' : '뿌리(파랑 진하기 = O₂, 빨강 = 무산소, 주황 테두리 = 장벽)', cv.w < 560 ? r.x + 8 : f.L, r.y + 16);
      }
      function profile(T, r) {
        var f = frame(r), L = f.L, Rr = f.R, Tp = r.y + 26, B = r.y + r.h - 34;
        var sx = function (x) { return L + x / XMAX * (Rr - L); };
        var sy = function (c) { return B - c / 9 * (B - Tp); };
        ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
        [0, 4, 8, 12, 16, 20].forEach(function (x) { ctx.beginPath(); ctx.moveTo(sx(x), Tp); ctx.lineTo(sx(x), B); ctx.stroke(); ctx.fillText(String(x), sx(x), B + 14); });
        ctx.textAlign = 'right';
        [0, 2, 4, 6, 8].forEach(function (c) { ctx.beginPath(); ctx.moveTo(L, sy(c)); ctx.lineTo(Rr, sy(c)); ctx.stroke(); ctx.fillText(String(c), L - 5, sy(c) + 4); });
        ctx.strokeStyle = T.figInk; ctx.strokeRect(L, Tp, Rr - L, B - Tp);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('기체 공간 O₂ 농도 C (mol/m³)', L, r.y + 14);
        ctx.textAlign = 'right'; ctx.fillText('밑동에서의 거리 x (cm)', Rr, B + 30);
        ctx.save(); ctx.beginPath(); ctx.rect(L, Tp, Rr - L, B - Tp); ctx.clip();
        // 무산소 구간
        if (m.anox > 0) {
          ctx.fillStyle = T.figSoftRed; ctx.fillRect(sx(100 * m.s), Tp, sx(st.L) - sx(100 * m.s), B - Tp);
        }
        // 장벽 완전·뿌리 무한히 긴 경우의 L_max (참고)
        ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4;
        var Ln = 100 * m.sNoLeak;
        ctx.beginPath(); ctx.moveTo(sx(Ln), Tp); ctx.lineTo(sx(Ln), B); ctx.stroke(); ctx.setLineDash([]);
        // 프로필
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.8; ctx.beginPath();
        for (var i = 0; i <= 300; i++) { var x = st.L * i / 300, c = m.C(x / 100); if (i) ctx.lineTo(sx(x), sy(c)); else ctx.moveTo(sx(x), sy(c)); }
        ctx.stroke();
        // 뿌리 끝
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(sx(st.L), Tp); ctx.lineTo(sx(st.L), B); ctx.stroke();
        ctx.restore();
        var lft = Ln > 14 || (Ln > 6 && st.L > Ln && st.L - Ln < 6);   // 뿌리 끝 선과 겹치지 않게
        ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = lft ? 'right' : 'left';
        ctx.fillText('Lmax(장벽 완전)', sx(Math.min(Ln, XMAX)) + (lft ? -4 : 4), Tp + 14);
        ctx.fillStyle = T.figInk; ctx.textAlign = st.L > 15 ? 'right' : 'left';
        ctx.fillText('뿌리 끝', sx(st.L) + (st.L > 15 ? -4 : 4), Tp + 30);
        if (m.anox > 0) { ctx.fillStyle = T.figRed; ctx.textAlign = 'center'; ctx.fillText('무산소', (sx(100 * m.s) + sx(st.L)) / 2, B - 8); }
      }
      function section(T, r) {
        var cx = r.x + r.w / 2, cy = r.y + r.h / 2 - 2, R = Math.min(r.w, r.h - 40) * 0.36;
        ctx.fillStyle = T.figSoftGreen; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fill();
        // 통기 조직(빈 구멍): 넓이 합 = ε × 단면
        var n = 10, area = st.eps * Math.PI * R * R, rr = Math.sqrt(area / n / Math.PI);
        rr = Math.min(rr, R * 0.2);
        ctx.fillStyle = T.paper; ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1;
        for (var k = 0; k < n; k++) { var a = 2 * Math.PI * k / n; ctx.beginPath(); ctx.arc(cx + R * 0.62 * Math.cos(a), cy + R * 0.62 * Math.sin(a), rr, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); }
        ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.beginPath(); ctx.arc(cx, cy, R * 0.26, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 0.6 + 4.4 * st.b; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('단면 (공극률 ' + (100 * st.eps).toFixed(0) + ' %)', cx, r.y + 14);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
        ctx.fillText('흰 구멍 = 통기 조직', cx, r.y + r.h - 18);
        ctx.fillText('주황 테두리 = 장벽', cx, r.y + r.h - 4);
      }
      function atp(T, r) {
        var L = r.x + 40, Rr = r.x + r.w - 10, Tp = r.y + 30, B = r.y + r.h - 34;
        var top = Math.max(e.glcA, e.glcF) * 1.2, stp = [2, 5, 10, 20, 25, 50, 100].find(function (v) { return top / v <= 4; }) || 100, vmax = Math.ceil(top / stp) * stp;
        var ticks = []; for (var tv = 0; tv <= vmax + 1e-9; tv += stp) ticks.push(tv);
        var sy = function (v) { return B - v / vmax * (B - Tp); };
        ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.strokeStyle = T.rule; ctx.lineWidth = 1;
        ticks.forEach(function (v) { ctx.beginPath(); ctx.moveTo(L, sy(v)); ctx.lineTo(Rr, sy(v)); ctx.stroke(); ctx.fillText(String(v), L - 5, sy(v) + 4); });
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('조직 1 g 의 포도당 소비 (µmol/h)', r.x + 6, r.y + 14);
        var it = [{ lab: '호기', v: e.glcA, col: T.figBlue, sub: 'ATP ' + e.atpA.toFixed(0) }, { lab: '무산소', v: e.glcF, col: T.figRed, sub: 'ATP ' + (st.sh * e.atpA).toFixed(0) }];
        var bw = Math.min(46, (Rr - L) / 4);
        it.forEach(function (o, i) {
          var x = L + (Rr - L) * (i + 0.5) / 2 - bw / 2, v = Math.min(o.v, vmax);
          ctx.fillStyle = o.col; ctx.globalAlpha = m.anox > 0 || i === 0 ? 1 : 0.3; ctx.fillRect(x, sy(v), bw, B - sy(v)); ctx.globalAlpha = 1;
          ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
          ctx.fillText(o.v.toFixed(0), x + bw / 2, sy(v) - 5);
          ctx.fillText(o.lab, x + bw / 2, B + 14);
          ctx.fillStyle = T.figMuted; ctx.fillText(o.sub, x + bw / 2, B + 27);
        });
        ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(L, B); ctx.lineTo(Rr, B); ctx.stroke();
      }
      api.onResize(draw);
      if (api.onTheme) api.onTheme(draw);
      update();
    },
  });
})();
