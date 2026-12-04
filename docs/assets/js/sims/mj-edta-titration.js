/* 분석화학 4 착화 적정: EDTA 적정 곡선 탐색기 — 금속·pH·농도·보조 착화제(NH₃)를 바꾸면
   α_Y⁴⁻, α_M, 조건 형성 상수 K_f′(K_f″)와 pM–부피 곡선(질량 균형의 정확해), 지시약 변색 범위와 적정 오차가 바뀐다. */
Sims.register('mj-edta-titration', {
  title: 'EDTA 적정 곡선 탐색기',
  caption: '금속과 pH를 바꾸어 보자. 당량점 전 구간은 거의 그대로이고, 조건 형성 상수 log K_f′ = log K_f + log α_Y⁴⁻ (+ log α_M)만큼 당량점과 그 뒤 구간이 오르내린다. log K_f′가 8보다 작으면 도약이 작아 종말점이 흐려진다. Zn²⁺·Cu²⁺·Ni²⁺는 자유 NH₃를 넣어 보조 착화제의 효과(α_M, K_f″)를 볼 수 있고, Mg²⁺·Ca²⁺는 EBT의 변색 범위(log K′_MIn ± 1, 보라 띠)와 그 중간점에서 읽은 적정 오차를 보여 준다. 금속 용액 50.0 mL를 적정하고, 곡선은 질량 균형의 이차 방정식을 정확히 풀어 그렸다. EDTA의 pK와 log K_f, Zn²⁺–NH₃의 β는 본문의 값(25 ℃, I = 0.1 M), Ca²⁺–EBT의 log K 5.4와 Cu²⁺·Ni²⁺–NH₃의 β는 참고용 약값이며, 활동도 = 농도로 두고 하이드록소 착물·수산화물 침전은 넣지 않았다.',
  init: function (api) {
    var PK = [0.0, 1.5, 2.00, 2.69, 6.13, 10.37];
    var MET = [
      { n: 'Mg²⁺', s: 'Mg', lk: 8.79, In: 7.0 },
      { n: 'Ca²⁺', s: 'Ca', lk: 10.65, In: 5.4 },
      { n: 'Mn²⁺', s: 'Mn', lk: 13.89 },
      { n: 'Fe²⁺', s: 'Fe', lk: 14.30 },
      { n: 'Co²⁺', s: 'Co', lk: 16.45 },
      { n: 'Zn²⁺', s: 'Zn', lk: 16.5, nh3: [2.18, 4.43, 6.74, 8.70] },
      { n: 'Pb²⁺', s: 'Pb', lk: 18.0 },
      { n: 'Ni²⁺', s: 'Ni', lk: 18.4, nh3: [2.72, 4.89, 6.55, 7.67, 8.34, 8.31] },
      { n: 'Cu²⁺', s: 'Cu', lk: 18.78, nh3: [4.1, 7.6, 10.5, 12.6] },
      { n: 'Hg²⁺', s: 'Hg', lk: 21.5 },
      { n: 'Fe³⁺', s: 'Fe', lk: 25.1 },
      { n: 'Bi³⁺', s: 'Bi', lk: 27.8 },
    ];
    var st = { m: 1, pH: 10, lc: Math.log10(0.0200), L: 0, ratio: 2, ind: true };
    var V0 = 50.0;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.05 : 0.56; }, label: 'EDTA 적정 곡선(pM–부피)' });
    var ctx = cv.ctx;
    function sel(id, label, opts, val, on) {
      var lab = api.el('label'); lab.setAttribute('for', id);
      lab.appendChild(api.el('span', null, label + ' '));
      var s = api.el('select'); s.id = id;
      opts.forEach(function (o, i) { var e = api.el('option', null, o); e.value = i; s.appendChild(e); });
      s.value = val; s.addEventListener('change', function () { on(+s.value); });
      lab.appendChild(s); api.controls.appendChild(lab); return s;
    }
    sel('mj-edta-titration-m', '금속', MET.map(function (m) { return m.n + ' (log K_f ' + m.lk + ')'; }), st.m, function (v) { st.m = v; sync(); draw(); });
    sel('mj-edta-titration-r', 'EDTA 농도', ['금속과 같게', '금속의 2배'], 1, function (v) { st.ratio = v ? 2 : 1; draw(); });
    api.slider({ id: 'mj-edta-titration-ph', label: '완충 pH', min: 2, max: 12, step: 0.1, value: st.pH, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.pH = v; draw(); } });
    api.slider({ id: 'mj-edta-titration-c', label: '금속 농도 (M)', min: -4, max: Math.log10(0.05), step: 0.01, value: st.lc,
      format: function (v) { return fmtE(Math.pow(10, v)); }, onInput: function (v) { st.lc = v; draw(); } });
    var sL = api.slider({ id: 'mj-edta-titration-l', label: '자유 NH₃ (M)', min: 0, max: 1, step: 0.01, value: 0, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.L = v; draw(); } });
    var bI = api.button('EBT 변색 범위', function () { st.ind = !st.ind; bI.setAttribute('aria-pressed', st.ind ? 'true' : 'false'); draw(); }, { toggle: true });
    bI.setAttribute('aria-pressed', 'true');
    var rA = api.readout('분율 '), rK = api.readout('조건 형성 상수 '), rE = api.readout('당량점 '), rI = api.readout('지시약 ');
    function sync() { var m = MET[st.m]; sL.input.disabled = !m.nh3; sL.input.parentNode.style.opacity = m.nh3 ? '' : '0.45'; if (!m.nh3) { st.L = 0; sL.set(0); } }
    function fmtE(x) {
      if (x >= 0.01) return x.toFixed(4).replace(/0+$/, '').replace(/\.$/, '');
      var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e);
      return m.toFixed(2) + '×10' + sup(e);
    }
    function sup(e) { var S = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(e).split('').map(function (c) { return S[c]; }).join(''); }
    function aY(pH) {
      var h = Math.pow(10, -pH), t = [Math.pow(h, 6)], p = 1;
      for (var i = 0; i < 6; i++) { p *= Math.pow(10, -PK[i]); t.push(p * Math.pow(h, 5 - i)); }
      var D = 0; t.forEach(function (v) { D += v; }); return t[6] / D;
    }
    function aM(m, L) {
      if (!m.nh3 || L <= 0) return 1;
      var s = 1; m.nh3.forEach(function (b, i) { s += Math.pow(10, b) * Math.pow(L, i + 1); }); return 1 / s;
    }
    function aIn(pH) { var h = Math.pow(10, -pH); return 1 / (1 + h / Math.pow(10, -11.6) + h * h / (Math.pow(10, -6.3) * Math.pow(10, -11.6))); }
    // 질량 균형의 정확해: EDTA와 결합하지 않은 금속 총농도
    function freeM(c0, cY, V, K) {
      if (V <= 0) return c0;
      var Vt = V0 + V, M = c0 * V0 / Vt, Y = cY * V / Vt, d = Y - M;
      var b = K * d + 1, disc = b * b + 4 * K * M;
      return b > 0 ? 2 * M / (b + Math.sqrt(disc)) : (-b + Math.sqrt(disc)) / (2 * K);
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, m = MET[st.m];
      var c0 = Math.pow(10, st.lc), cY = c0 * st.ratio, Ve = c0 * V0 / cY;
      var ay = aY(st.pH), am = aM(m, st.L), K = am * ay * Math.pow(10, m.lk), lK = Math.log10(K);
      var pM = function (V) { return -Math.log10(am * freeM(c0, cY, V, K)); };
      var Vmax = 2 * Ve, N = 500, pts = [], ymax = 0, ymin = 99;
      for (var i = 0; i <= N; i++) { var V = Vmax * i / N; var y = pM(V); pts.push([V, y]); if (y > ymax) ymax = y; if (y < ymin) ymin = y; }
      var yHi = Math.ceil(ymax + 1), yLo = Math.max(0, Math.floor(ymin - 1));
      var narrow = w < 560, padL = 48, padR = 16, top = 16, padB = 44;
      var x0 = padL, x1 = w - padR, y0 = h - padB, y1 = top;
      var X = function (V) { return x0 + V / Vmax * (x1 - x0); }, Y = function (p) { return y0 - (p - yLo) / (yHi - yLo) * (y0 - y1); };
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody; ctx.lineWidth = 1;
      // 지시약 띠
      var hasInd = !!m.In && !m.nh3, lIn = null, Vend = null;
      if (hasInd) {
        lIn = m.In + Math.log10(aIn(st.pH));
        if (st.ind) {
          ctx.fillStyle = T.figSoftViolet; ctx.globalAlpha = 0.75;
          var ya = Y(Math.min(lIn + 1, yHi)), yb = Y(Math.max(lIn - 1, yLo));
          if (yb > ya) ctx.fillRect(x0, ya, x1 - x0, yb - ya);
          ctx.globalAlpha = 1;
          if (lIn > yLo && lIn < yHi) { ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figViolet; ctx.beginPath(); ctx.moveTo(x0, Y(lIn)); ctx.lineTo(x1, Y(lIn)); ctx.stroke(); ctx.setLineDash([]); }
        }
        // 중간점 부피(이분법)
        var lo = 1e-9, hi = Vmax;
        if (pM(lo) < lIn && pM(hi) > lIn) { for (var k = 0; k < 80; k++) { var mid = (lo + hi) / 2; if (pM(mid) < lIn) lo = mid; else hi = mid; } Vend = (lo + hi) / 2; }
      }
      // 격자·축
      ctx.strokeStyle = T.figLine; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      var stepY = (yHi - yLo) > 12 ? 2 : 1;
      for (var p = yLo; p <= yHi; p += stepY) { var yy = Y(p); ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillText(String(p), x0 - 6, yy); }
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (var f = 0; f <= 4; f++) { var VV = Vmax * f / 4, xx = X(VV); ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(xx, y0); ctx.lineTo(xx, y1); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillText(VV.toFixed(1), xx, y0 + 5); }
      ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.fillText('EDTA 부피 (mL)', (x0 + x1) / 2, y0 + 22);
      ctx.save(); ctx.translate(13, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText('p' + m.s + (m.nh3 && st.L > 0 ? ' (자유 이온)' : ''), 0, 0); ctx.restore();
      // 당량점 선
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(X(Ve), y1); ctx.lineTo(X(Ve), y0); ctx.stroke(); ctx.setLineDash([]);
      // 곡선
      ctx.strokeStyle = lK < 8 ? T.figRed : T.figBlue; ctx.lineWidth = 2.6; ctx.beginPath();
      pts.forEach(function (q, i) { var xx = X(q[0]), yy = Y(q[1]); if (i) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); }); ctx.stroke(); ctx.lineWidth = 1;
      var pe = pM(Ve);
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(X(Ve), Y(pe), 4.5, 0, 7); ctx.fill();
      ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('당량점 ' + Ve.toFixed(2) + ' mL, p' + m.s + ' ' + pe.toFixed(2), X(Ve) + 8, Y(pe) - 2);
      if (Vend !== null && st.ind) {
        ctx.fillStyle = T.figViolet; ctx.beginPath(); ctx.arc(X(Vend), Y(lIn), 4.5, 0, 7); ctx.fill();
      }
      // 경고
      ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.font = 'bold 13px ' + T.fontBody;
      if (lK < 8) { ctx.fillStyle = T.figRed; ctx.fillText('도약 부족: log K_f′ = ' + lK.toFixed(2) + ' < 8', x0 + 8, y1 + 4); }
      else { ctx.fillStyle = T.figGreen; ctx.fillText('log K_f′ = ' + lK.toFixed(2) + ' ≥ 8', x0 + 8, y1 + 4); }
      // 숫자
      var jump = pM(Ve * 1.01) - pM(Ve * 0.99);
      rA.set('α_Y⁴⁻ = ' + fmtE(ay) + (m.nh3 ? ' · α_M = ' + (am === 1 ? '1' : fmtE(am)) : ''));
      rK.set((m.nh3 && st.L > 0 ? 'log K_f″ = ' : 'log K_f′ = ') + lK.toFixed(2) + '  (log K_f ' + m.lk + ' − ' + (-Math.log10(ay)).toFixed(2) + ' (α_Y⁴⁻)' + (am < 1 ? ' − ' + (-Math.log10(am)).toFixed(2) + ' (α_M)' : '') + ')');
      rE.set('V_e = ' + Ve.toFixed(2) + ' mL, p' + m.s + ' = ' + pe.toFixed(2) + ', ±1 % 사이 도약 ' + jump.toFixed(2));
      if (!hasInd) rI.set('EBT 자료는 Mg²⁺·Ca²⁺만 넣었다(보조 착화제 없이)');
      else rI.set('EBT: log K′_MIn = ' + lIn.toFixed(2) + ' (변색 p' + m.s + ' ' + (lIn - 1).toFixed(2) + '~' + (lIn + 1).toFixed(2) + ')' +
        (Vend !== null ? ', 중간점 ' + Vend.toFixed(2) + ' mL, 적정 오차 ' + ((Vend - Ve) / Ve * 100 >= 0 ? '+' : '−') + Math.abs((Vend - Ve) / Ve * 100).toFixed(2) + ' %' : ', 곡선과 만나지 않음') +
        (st.pH < 7 || st.pH > 11 ? ' — 이 pH에서는 자유 EBT 색이 파란색이 아니어서 변색이 흐리다' : ''));
    }
    api.onResize(draw);
    sync(); draw();
  },
});
