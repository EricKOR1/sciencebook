/* 분석화학 3: 적정 오차·당량점 도약 탐색기 — φ 식으로 계산한 정확한 적정 곡선, ±0.1 %·±1 % 도약, KaC, 지시약 종말점의 적정 오차 */
Sims.register('mj-titration-error', {
  title: '적정 오차·당량점 도약 탐색기',
  caption: '산의 종류와 pKa, 농도 C(시료와 NaOH 적정액을 같은 농도로 둔다)를 바꾸고 지시약을 골라 보자. 곡선은 적정 일반식 φ = (n̄ − Δ/Ca)/(1 + Δ/Cb), Δ = h − Kw/h를 pH마다 계산한 정확한 곡선이고, 색 띠는 지시약의 변색 범위, 점은 종말점이다. 약산의 도약은 Ka와 C 각각이 아니라 곱 KaC로 거의 정해진다: ±1 % 정밀도의 지시약 적정에는 KaC ≳ 10⁻⁸, ±0.1 %에는 KaC ≳ 10⁻⁶이 필요하다(pKa 4·C 0.1 M이면 ±0.1 % 도약 2.70, ±1 % 4.70 — 본문 ⑨의 표와 같다). 적정 오차는 φ(종말점) − 1(이양성자 산은 가까운 당량점과의 차)이고 부피 오차는 시료 50.00 mL 기준이다. 이양성자 산 모드는 두 단계(K₁, K₂)만 계산하는 H₂A 전용이다. 인산처럼 셋째 해리가 있는 산을 넣으면 K₃가 빠져 둘째 당량점이 실제보다 높게 나온다(0.1 M 인산: 9.86, 본문 ⑩의 정확한 값 9.66). 활동도 계수는 1, Kw = 1.0×10⁻¹⁴, 지시약 자체의 산·염기는 무시했다.',
  init: function (api) {
    var KW = 1e-14;
    var IND = [
      { n: '티몰 블루', lo: 1.2, hi: 2.8 }, { n: '메틸 오렌지', lo: 3.1, hi: 4.4 }, { n: '브로모크레솔 그린', lo: 3.8, hi: 5.4 },
      { n: '메틸 레드', lo: 4.4, hi: 6.2 }, { n: '브로모티몰 블루', lo: 6.0, hi: 7.6 }, { n: '페놀 레드', lo: 6.4, hi: 8.0 },
      { n: '페놀프탈레인', lo: 8.2, hi: 10.0 }, { n: '티몰프탈레인', lo: 9.4, hi: 10.6 }
    ];
    var st = { type: 1, pK1: 4.76, pK2: 7.0, logC: -1, ind: 6, ep: 9.0 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.55; }, label: '적정 곡선과 지시약 변색 범위' });
    var ctx = cv.ctx;
    var rEq = api.readout('당량점 pH  '), rJ = api.readout('도약 ΔpH  '), rK = api.readout('KaC  '), rE = api.readout('적정 오차  ');
    var g1 = api.group();
    var tb = ['강산', '일양성자 약산', '이양성자 산'].map(function (nm, k) {
      return api.button(nm, function () { st.type = k; sync(); draw(); }, { toggle: true, pressed: k === st.type, parent: g1 });
    });
    var s1 = api.slider({ id: 'mj-titration-error-pk1', label: 'pKa₁', min: 1, max: 11, step: 0.01, value: st.pK1,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.pK1 = v; draw(); } });
    var s2 = api.slider({ id: 'mj-titration-error-pk2', label: 'pKa₂', min: 2, max: 12, step: 0.01, value: st.pK2,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.pK2 = v; draw(); } });
    api.slider({ id: 'mj-titration-error-c', label: '농도 C (= Ca = Cb)', min: -4, max: 0, step: 0.05, value: st.logC,
      format: function (v) { return fmt(Math.pow(10, v)) + ' M'; }, onInput: function (v) { st.logC = v; draw(); } });
    var g2 = api.group();
    var ib = IND.map(function (d, k) {
      return api.button(d.n, function () { st.ind = k; epS.set(+((d.lo + d.hi) / 2).toFixed(1)); sync(); }, { toggle: true, pressed: k === st.ind, parent: g2 });
    });
    var epS = api.slider({ id: 'mj-titration-error-ep', label: '종말점 pH', min: 1, max: 12, step: 0.05, value: st.ep,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.ep = v; draw(); } });
    function sync() {
      tb.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === st.type)); });
      ib.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === st.ind)); });
      s1.input.disabled = st.type === 0; s1.input.parentNode.style.opacity = st.type === 0 ? 0.45 : 1;
      s2.input.disabled = st.type !== 2; s2.input.parentNode.style.opacity = st.type !== 2 ? 0.45 : 1;
    }
    sync();
    function sup(e) { var m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(e).split('').map(function (c) { return m[c]; }).join(''); }
    function fmt(c) { if (c >= 0.01) return c.toPrecision(2); var e = Math.floor(Math.log10(c) + 1e-9), m = c / Math.pow(10, e); return m.toFixed(1) + '×10' + sup(e); }
    function nbar(h) {
      if (st.type === 0) return 1;
      var K1 = Math.pow(10, -st.pK1);
      if (st.type === 1) return K1 / (K1 + h);
      var K2 = Math.pow(10, -Math.max(st.pK2, st.pK1 + 0.01));
      var D = h * h + K1 * h + K1 * K2; return (K1 * h + 2 * K1 * K2) / D;
    }
    function phi(pH, C) { var h = Math.pow(10, -pH), d = h - KW / h; return (nbar(h) - d / C) / (1 + d / C); }
    function pHat(f, C) {   // φ 는 pH 에 대해 증가, pH 상한은 [OH⁻] < Cb
      var lo = -1.5, hi = 14 + Math.log10(C) - 1e-7;
      for (var it = 0; it < 120; it++) { var mid = (lo + hi) / 2; if (phi(mid, C) < f) lo = mid; else hi = mid; }
      return (lo + hi) / 2;
    }
    function draw() {
      var T = api.tokens(), w = cv.w, hgt = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, hgt);
      var C = Math.pow(10, st.logC), nEq = st.type === 2 ? 2 : 1, fMax = nEq + 0.5;
      var L = narrow ? 40 : 52, R = w - 14, Tp = 16, B = hgt - 40;
      var X = function (f) { return L + f / fMax * (R - L); }, Y = function (p) { return B - p / 14 * (B - Tp); };
      var d = IND[st.ind];
      ctx.fillStyle = T.figSoftViolet; ctx.globalAlpha = 0.8; ctx.fillRect(L, Y(d.hi), R - L, Y(d.lo) - Y(d.hi)); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      for (var p = 0; p <= 14; p += 2) { ctx.beginPath(); ctx.moveTo(L, Y(p)); ctx.lineTo(R, Y(p)); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(String(p), L - 4, Y(p) + 4); }
      for (var f = 0; f <= fMax + 1e-9; f += 0.5) { ctx.beginPath(); ctx.moveTo(X(f), Tp); ctx.lineTo(X(f), B); ctx.stroke(); ctx.textAlign = 'center'; ctx.fillText(f.toFixed(1), X(f), B + 14); }
      ctx.strokeStyle = T.figLine; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('적정 분율 φ (= 넣은 NaOH 몰수 / 처음 산 몰수)', (L + R) / 2, B + 30);
      ctx.save(); ctx.translate(12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('pH', 0, 0); ctx.restore();
      // 당량점 ±1 % 띠와 세로선
      for (var k = 1; k <= nEq; k++) {
        ctx.fillStyle = T.figSoftAmber; ctx.fillRect(X(k - 0.01), Tp, X(k + 0.01) - X(k - 0.01), B - Tp);
        ctx.strokeStyle = T.figMuted; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(X(k), Tp); ctx.lineTo(X(k), B); ctx.stroke(); ctx.setLineDash([]);
      }
      // 곡선: pH 격자로 φ 계산
      ctx.save(); ctx.beginPath(); ctx.rect(L, Tp, R - L, B - Tp); ctx.clip();
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 3; ctx.beginPath();
      var started = false, top = 14 + Math.log10(C) - 1e-6;
      for (var i = 0; i <= 3000; i++) {
        var pp = -1 + (Math.min(top, 14.5) + 1) * i / 3000, ff = phi(pp, C);
        if (ff < -0.05 || ff > fMax + 0.05 || !isFinite(ff)) { continue; }
        if (started) ctx.lineTo(X(ff), Y(pp)); else { ctx.moveTo(X(ff), Y(pp)); started = true; }
      }
      ctx.stroke(); ctx.restore();
      // 당량점, 종말점
      var eqs = [], j1 = [], j2 = [];
      for (k = 1; k <= nEq; k++) {
        var e = pHat(k, C); eqs.push(e);
        j1.push(pHat(k + 0.001, C) - pHat(k - 0.001, C)); j2.push(pHat(k + 0.01, C) - pHat(k - 0.01, C));
        ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(X(k), Y(e), 4.5, 0, 7); ctx.fill();
      }
      var fe = phi(st.ep, C), kk = Math.max(1, Math.min(nEq, Math.round(fe))), err = fe - kk;
      if (fe >= -0.05 && fe <= fMax + 0.05) {
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(fe), Y(st.ep), 6, 0, 7); ctx.fill();
        ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1.5; ctx.stroke();
      }
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1; ctx.setLineDash([2, 3]);
      ctx.beginPath(); ctx.moveTo(L, Y(st.ep)); ctx.lineTo(R, Y(st.ep)); ctx.stroke(); ctx.setLineDash([]);
      ctx.font = '600 11px ' + T.fontBody; ctx.fillStyle = T.figViolet; ctx.textAlign = 'left';
      ctx.fillText(d.n + ' ' + d.lo + '~' + d.hi, L + 6, Y(d.hi) - 4);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('옅은 세로 띠: 당량점 ±1 %', R - 6, B - 6);
      if (st.type === 2) ctx.fillText('이양성자 산(H₂A) 전용 — 셋째 해리는 계산하지 않음', R - 6, Tp + 14);
      // 읽은 값
      rEq.set(eqs.map(function (v) { return v.toFixed(2); }).join(', '));
      rJ.set(j1.map(function (v, q) { return '±0.1 %: ' + v.toFixed(2) + ' / ±1 %: ' + j2[q].toFixed(2); }).join('  ·  '));
      if (st.type === 0) rK.set('강산 — 해당 없음');
      else {
        var Kl = st.type === 2 ? [st.pK1, Math.max(st.pK2, st.pK1 + 0.01)] : [st.pK1];
        rK.set(Kl.map(function (pk, q) {
          var v = Math.pow(10, -pk) * C, lv = Math.log10(v);
          var s = 'K' + (Kl.length > 1 ? (q + 1) : 'a') + 'C = ' + fmt(v);
          return s + (lv >= -6 ? ' (≥ 10⁻⁶: ±0.1 % 가능)' : lv >= -8 ? ' (10⁻⁸~10⁻⁶: ±1 % 정도)' : ' (< 10⁻⁸: 지시약 적정 어려움)');
        }).join('  ·  ') + (st.type === 2 ? '  ·  K₁/K₂ = 10^' + (Math.max(st.pK2, st.pK1 + 0.01) - st.pK1).toFixed(2) : ''));
      }
      var pct = err * 100, vol = err * 50.0;
      var ps = Math.abs(pct) >= 1 ? pct.toFixed(2) : Math.abs(pct) >= 0.1 ? pct.toFixed(3) : pct.toFixed(4);
      rE.set(((pct >= 0 ? '+' : '') + ps + ' % (부피 ' + (vol >= 0 ? '+' : '') + vol.toFixed(3) + ' mL, ' + (nEq > 1 ? kk + '번째 당량점 기준, ' : '') + '종말점 pH ' + st.ep.toFixed(2) + ')').replace(/-/g, '−'));
    }
    api.onResize(draw);
    draw();
  },
});
