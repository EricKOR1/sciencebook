/* 무기화학 6: 엘링엄 도표 탐색기 — 온도와 CO/CO₂ 비에 따라 어느 환원제가 산화물을 환원하는가 */
Sims.register('mj-ellingham-explorer', {
  title: '엘링엄 도표 탐색기: 어느 환원제가 이 산화물을 환원할까',
  caption: '산화물을 고르고 온도 슬라이더를 움직여 보자. 같은 온도에서 환원제의 선(C, CO, H₂, Al)이 산화물의 선보다 아래에 있으면 그 환원제가 산화물을 환원한다(차이 ΔG°가 O₂ 1 mol을 옮기는 반응의 깁스 에너지). C는 CO와 CO₂ 가운데 낮은 쪽 선을 쓴다. CO/CO₂ 비 슬라이더는 2CO + O₂ → 2CO₂ 선을 −RT ln(p_CO/p_CO₂)²만큼 옮긴다: CO가 많을수록 선이 내려가 환원이 쉬워진다(옅은 점선은 비 1). 직선은 이 단원 ⑥ 표의 ΔH°·ΔS°(25 ℃ 값, 온도에 무관하다고 둠)로 그렸고, ZnO만 아연의 끓는점 1180 K에서 꺾었다(문제 17). 마그네슘의 끓음과 H₂/H₂O 비의 변화는 무시했다.',
  init: function (api) {
    var R = 8.314e-3;
    var OX = [
      ['Ag₂O', -62.1, -132.7], ['Cu₂O', -337.2, -151.5], ['FeO', -544.0, -138.2], ['ZnO', -700.9, -201.1],
      ['TiO₂', -944.0, -185.2], ['Al₂O₃', -1117.1, -209.0], ['MgO', -1203.2, -216.6]];
    var CCO = [-221.1, 178.7], CCO2 = [-393.5, 2.9], COCO2 = [-566.0, -173.0], H2 = [-483.6, -88.8];
    var st = { ox: 2, T: 1000, lr: 0 };
    function G(o, T) {
      var H = o[1], S = o[2];
      if (o[0] === 'ZnO' && T > 1180) { H = -931.5; S = -396.5; }
      return H - T * S / 1000;
    }
    function lin(c, T) { return c[0] - T * c[1] / 1000; }
    function gCO(T) { return lin(COCO2, T) - 2 * R * T * Math.log(Math.pow(10, st.lr)); }
    function gC(T) { return Math.min(lin(CCO, T), lin(CCO2, T)); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.1 : 0.58; }, label: '엘링엄 도표와 온도 커서' });
    var ctx = cv.ctx;
    var g = api.group();
    var ob = OX.map(function (o, i) {
      return api.button(o[0], function () { st.ox = i; ob.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); }); draw(); },
        { toggle: true, pressed: i === st.ox, parent: g });
    });
    api.slider({ id: 'mj-ellingham-explorer-t', label: '온도 T', min: 300, max: 2500, step: 10, value: st.T,
      format: function (v) { return v.toFixed(0) + ' K (' + (v - 273).toFixed(0) + ' ℃)'; }, onInput: function (v) { st.T = v; draw(); } });
    api.slider({ id: 'mj-ellingham-explorer-co', label: 'CO/CO₂ 비', min: -3, max: 3, step: 0.1, value: 0,
      format: function (v) { return pfmt(Math.pow(10, v)); }, onInput: function (v) { st.lr = v; draw(); } });
    var rG = api.readout('산화물 선 ΔG° '), rP = api.readout('평형 p(O₂) '), rC = api.readout('C '), rCO = api.readout('CO '), rH = api.readout('H₂ '), rAl = api.readout('Al ');

    function mfmt(v, d) { return (v < 0 ? '−' : '+') + Math.abs(v).toFixed(d); }
    function pfmt(x) {
      if (x >= 0.01 && x < 1000) return x >= 10 ? x.toFixed(0) : x.toPrecision(2);
      var e = Math.floor(Math.log10(x)), mm = x / Math.pow(10, e);
      return mm.toFixed(1) + '×10' + String(e).replace(/-/g, '⁻').replace(/\d/g, function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]; });
    }
    function verdict(dG, T) {
      var lk = -dG / (R * T) / Math.LN10;
      return (dG < 0 ? '환원 가능' : '환원 못 함') + ' · ΔG° ' + mfmt(dG, 0) + ' kJ · log K ' + mfmt(lk, 1);
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      var L = 58, Rr = w - (w < 560 ? 12 : 120), Tp = 14, B = h - 44;
      var X = function (t) { return L + t / 2500 * (Rr - L); };
      var Y = function (v) { return B - (v + 1200) / 1400 * (B - Tp); };
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Tp, Rr - L, B - Tp);
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      var v;
      for (v = -1200; v <= 200; v += 200) {
        ctx.beginPath(); ctx.moveTo(L, Y(v)); ctx.lineTo(Rr, Y(v)); ctx.stroke();
        ctx.textAlign = 'right'; ctx.fillText(v < 0 ? '−' + (-v) : String(v), L - 5, Y(v) + 4);
      }
      for (v = 0; v <= 2500; v += 500) {
        ctx.beginPath(); ctx.moveTo(X(v), Tp); ctx.lineTo(X(v), B); ctx.stroke();
        ctx.textAlign = 'center'; ctx.fillText(String(v), X(v), B + 15);
      }
      ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(L, Y(0)); ctx.lineTo(Rr, Y(0)); ctx.stroke();
      ctx.strokeStyle = T.figLine; ctx.strokeRect(L, Tp, Rr - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('T (K)', (L + Rr) / 2, B + 34);
      ctx.save(); ctx.translate(14, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('ΔG° (kJ/mol O₂)', 0, 0); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(L, Tp, Rr - L, B - Tp); ctx.clip();
      function curve(fn, color, width, dash, alpha) {
        ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash || []); ctx.globalAlpha = alpha || 1; ctx.beginPath();
        for (var k = 0; k <= 250; k++) { var t = k * 10, yy = Y(fn(t)); if (k) ctx.lineTo(X(t), yy); else ctx.moveTo(X(t), yy); }
        ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      }
      OX.forEach(function (o, i) { if (i !== st.ox) curve(function (t) { return G(o, t); }, T.figMuted, 1.4, null, 0.7); });
      curve(function (t) { return lin(CCO, t); }, T.figInk, 2.6);
      curve(function (t) { return lin(CCO2, t); }, T.figInk, 1.6);
      if (Math.abs(st.lr) > 0.01) curve(function (t) { return lin(COCO2, t); }, T.figRed, 1.2, [3, 4], 0.5);
      curve(gCO, T.figRed, 2.2, [8, 4]);
      curve(function (t) { return lin(H2, t); }, T.figTeal, 2.2, [3, 3]);
      var so = OX[st.ox];
      curve(function (t) { return G(so, t); }, T.figAccent, 3.4);
      // 온도 커서
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(X(st.T), Tp); ctx.lineTo(X(st.T), B); ctx.stroke(); ctx.setLineDash([]);
      [[G(so, st.T), T.figAccent], [gC(st.T), T.figInk], [gCO(st.T), T.figRed], [lin(H2, st.T), T.figTeal]].forEach(function (p) {
        ctx.fillStyle = p[1]; ctx.beginPath(); ctx.arc(X(st.T), Y(p[0]), 5, 0, 7); ctx.fill();
      });
      ctx.restore();
      // 이름표(오른쪽 끝)
      ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'left';
      var labs = [];
      OX.forEach(function (o, i) { labs.push([G(o, 2500), o[0], i === st.ox ? T.figAccent : T.figMuted]); });
      labs.push([lin(CCO, 2500), 'C→CO', T.figInk], [lin(CCO2, 2500), 'C→CO₂', T.figInk], [gCO(2500), 'CO→CO₂', T.figRed], [lin(H2, 2500), 'H₂→H₂O', T.figTeal]);
      if (w >= 560) {
        labs.sort(function (a, b) { return b[0] - a[0]; });
        var last = -1e9;
        labs.forEach(function (lb) {
          var yy = Math.max(Y(Math.min(lb[0], 190)), last + 13); last = yy;
          ctx.fillStyle = lb[2]; ctx.fillText(lb[1], Rr + 6, yy + 4);
        });
      } else {
        ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.88; ctx.fillRect(L + 2, Tp + 2, 132, 60); ctx.globalAlpha = 1;
        ctx.fillStyle = T.figAccent; ctx.fillText(so[0] + ' (굵은 파랑)', L + 6, Tp + 14);
        ctx.fillStyle = T.figInk; ctx.fillText('C→CO·C→CO₂ (검정)', L + 6, Tp + 28);
        ctx.fillStyle = T.figRed; ctx.fillText('CO→CO₂ (빨간 점선)', L + 6, Tp + 42);
        ctx.fillStyle = T.figTeal; ctx.fillText('H₂→H₂O (청록 점선)', L + 6, Tp + 56);
      }
      var go = G(so, st.T);
      rG.set(mfmt(go, 0) + ' kJ/mol O₂ (' + st.T.toFixed(0) + ' K)');
      rP.set(pfmt(Math.exp(go / (R * st.T))) + ' bar');
      var cProd = lin(CCO, st.T) < lin(CCO2, st.T) ? 'CO' : 'CO₂';
      rC.set('→ ' + cProd + ': ' + verdict(gC(st.T) - go, st.T));
      rCO.set('(CO/CO₂ = ' + pfmt(Math.pow(10, st.lr)) + '): ' + verdict(gCO(st.T) - go, st.T));
      rH.set('(H₂/H₂O = 1): ' + verdict(lin(H2, st.T) - go, st.T));
      rAl.set(so[0] === 'Al₂O₃' ? '같은 선(자기 자신)' : verdict(G(OX[5], st.T) - go, st.T));
    }
    api.onResize(draw);
    draw();
  },
});
