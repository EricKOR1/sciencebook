/* 생화학 1: 열린 계 대 닫힌 계 탄산수소 완충 비교기.
   pH = 6.1 + log([HCO3-]/[CO2(aq)]), [CO2(aq)] = 0.03·p_CO2 (u-blood-buffer 와 같은 상수).
   강산 x mM(강염기는 x < 0): HCO3- = h0 − x.  열린 계: CO2 = 0.03·p 고정.  닫힌 계: CO2 = 0.03·p + x (총탄산 보존).
   비교용 닫힌 인산계: pKa 6.86, 처음 pH 는 탄산수소계의 처음 pH 와 같게 맞춘다.
   완충 용량: 닫힌 계 β = 2.303·C·α₀α₁, 열린 계 β = 2.303·[HCO3-]. */
Sims.register('mj-bicarbonate-open-closed', {
  title: '열린 계 대 닫힌 계 — 탄산수소 완충 비교기',
  caption: '넣는 강산(+)·강염기(−)의 양을 바꾸며 두 곡선을 비교해 보자. 닫힌 계(마개 닫힌 플라스크)에서는 산이 HCO₃⁻ 를 CO₂ 로 바꾼 만큼 분모의 녹은 CO₂ 가 쌓이지만, 열린 계(폐가 p_CO₂ 를 고정)에서는 생긴 CO₂ 가 날숨으로 빠져나가 분모가 그대로이다. 그래서 정상 혈장(24 mM, 40 mmHg)에서 열린 계의 완충 용량 2.303[HCO₃⁻] 은 닫힌 계 2.303Cα₀α₁ 의 약 21배이다. 오른쪽 도표(가로 pH, 세로 [HCO₃⁻], 회색 곡선은 같은 p_CO₂ 선)에서 열린 계는 p_CO₂ 선을 따라, 닫힌 계는 p_CO₂ 선을 가로질러 움직인다. ‘예제 9’ 단추는 젖산 10 mM 을 넣은 상태(닫힌 6.20, 열린 7.17), ‘호흡 보상’ 단추는 p_CO₂ 를 30 mmHg 로 낮춘 열린 계(7.29)이다. 37 ℃ 혈장의 헨더슨–하셀바흐 근사(pKa 6.1, CO₂ 용해도 0.03 mM/mmHg)이며 물의 해리, CO₃²⁻, 헤모글로빈 등 다른 완충제와 부피 변화는 무시했다. 넣은 산·염기가 한 성분(HCO₃⁻, 녹은 CO₂ 또는 인산의 한 형태)을 다 써 버리면 이 근사로는 pH 를 정할 수 없어 ‘계산 범위 밖’으로 표시하고 곡선을 끊는다. 인산계는 pKa 6.86 의 한 쌍(H₂PO₄⁻/HPO₄²⁻)만 본 닫힌 계이다.',
  init: function (api) {
    var PKA = 6.1, SOL = 0.03, PKP = 6.86, LN10 = 2.302585;
    var s = { x: 0, h0: 24, p: 40, mode: 'open', phos: false, cp: 10 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.56; }, label: '넣은 강산·강염기에 따른 pH 곡선(열린 계·닫힌 계·인산계)과 pH–[HCO₃⁻] 도표' });
    var ctx = cv.ctx;
    var rOpen = api.readout('열린 계 pH '), rClosed = api.readout('닫힌 계 pH '), rPhos = api.readout('인산계 pH ');
    var rComp = api.readout('현재 조성 '), rBeta = api.readout('완충 용량 β ');

    var slX = api.slider({ id: 'mj-bicarbonate-open-closed-x', label: '넣은 강산(+)·강염기(−)', min: -20, max: 20, step: 0.5, value: s.x,
      format: function (v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1) + ' mM'; }, onInput: function (v) { s.x = v; update(); } });
    var slH = api.slider({ id: 'mj-bicarbonate-open-closed-h0', label: '처음 [HCO₃⁻]', min: 10, max: 35, step: 1, value: s.h0,
      format: function (v) { return v + ' mM'; }, onInput: function (v) { s.h0 = v; update(); } });
    var slP = api.slider({ id: 'mj-bicarbonate-open-closed-p', label: 'p_CO₂', min: 20, max: 70, step: 1, value: s.p,
      format: function (v) { return v + ' mmHg'; }, onInput: function (v) { s.p = v; update(); } });
    var slC = api.slider({ id: 'mj-bicarbonate-open-closed-cp', label: '인산 총농도', min: 1, max: 20, step: 1, value: s.cp,
      format: function (v) { return v + ' mM'; }, onInput: function (v) { s.cp = v; update(); } });
    var g1 = api.group();
    var bOpen = api.button('열린 계', function () { s.mode = 'open'; update(); }, { toggle: true, pressed: true, parent: g1 });
    var bClosed = api.button('닫힌 계', function () { s.mode = 'closed'; update(); }, { toggle: true, pressed: false, parent: g1 });
    var bPhos = api.button('인산계 겹쳐 보기', function () { s.phos = !s.phos; update(); }, { toggle: true, pressed: false, parent: g1 });
    var g2 = api.group();
    api.button('기본 (24 mM, 40 mmHg)', function () { preset(0, 24, 40); }, { parent: g2 });
    api.button('예제 9: 젖산 10 mM', function () { preset(10, 24, 40); }, { parent: g2 });
    api.button('호흡 보상 (p_CO₂ 30)', function () { s.mode = 'open'; preset(10, 24, 30); }, { parent: g2 });
    function preset(x, h, p) { slH.set(h); slP.set(p); slX.set(x); }

    // ── 화학 ──
    function co2(p) { return SOL * p; }
    function openState(x) { var h = s.h0 - x, c = co2(s.p); return h > 0 ? { h: h, c: c, pH: PKA + Math.log10(h / c) } : null; }
    function closedState(x) { var h = s.h0 - x, c = co2(s.p) + x; return (h > 0 && c > 0) ? { h: h, c: c, pH: PKA + Math.log10(h / c) } : null; }
    function pH0() { return PKA + Math.log10(s.h0 / co2(s.p)); }
    function phosState(x) {
      var a1 = 1 / (1 + Math.pow(10, PKP - pH0()));
      var B = s.cp * a1 - x, A = s.cp * (1 - a1) + x;
      return (B > 0 && A > 0) ? { B: B, A: A, pH: PKP + Math.log10(B / A) } : null;
    }
    function betaClosed(h, c) { var C = h + c; return LN10 * C * (h / C) * (c / C); }
    function betaOpen(h) { return LN10 * h; }

    function fmt(v, d) { return v.toFixed(d).replace('-', '−'); }
    function update() {
      bOpen.setAttribute('aria-pressed', String(s.mode === 'open'));
      bClosed.setAttribute('aria-pressed', String(s.mode === 'closed'));
      bPhos.setAttribute('aria-pressed', String(s.phos));
      slC.input.disabled = !s.phos; slC.input.parentNode.style.opacity = s.phos ? 1 : 0.45;
      var o = openState(s.x), c = closedState(s.x), ph = phosState(s.x);
      // 한 성분이 0 이하가 되면 헨더슨–하셀바흐 식을 쓸 수 없다: 무엇이 바닥났는지 알려 준다.
      var hx = s.h0 - s.x, a1 = 1 / (1 + Math.pow(10, PKP - pH0()));
      rOpen.set(o ? o.pH.toFixed(2) : '계산 범위 밖 (HCO₃⁻ 가 모두 소모됨)');
      rClosed.set(c ? c.pH.toFixed(2) : '계산 범위 밖 (' + (hx <= 0 ? 'HCO₃⁻' : 'CO₂(aq)') + ' 가 모두 소모됨)');
      rPhos.set(s.phos ? (ph ? ph.pH.toFixed(2) : '계산 범위 밖 (' + (s.cp * a1 - s.x <= 0 ? 'HPO₄²⁻' : 'H₂PO₄⁻') + ' 가 모두 소모됨)') : '꺼짐');
      var cur = s.mode === 'open' ? o : c;
      rComp.set(cur ? (s.mode === 'open' ? '열린' : '닫힌') + ': HCO₃⁻ ' + cur.h.toFixed(1) + ' mM, CO₂(aq) ' + cur.c.toFixed(2) + ' mM' : '—');
      if (o && c) {
        var bo = betaOpen(o.h), bc = betaClosed(c.h, c.c);
        rBeta.set('열린 ' + bo.toFixed(1) + ' mM, 닫힌 ' + bc.toFixed(1) + ' mM (×' + (bo / bc).toFixed(0) + ')');
      } else if (o) rBeta.set('열린 ' + betaOpen(o.h).toFixed(1) + ' mM, 닫힌 —');
      else if (c) rBeta.set('열린 —, 닫힌 ' + betaClosed(c.h, c.c).toFixed(1) + ' mM');
      else rBeta.set('—');
      draw();
    }

    // ── 그리기 ──
    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { a: { x: 0, y: 0, w: w, h: h * 0.42 }, d: { x: 0, y: h * 0.45, w: w, h: h * 0.36 }, b: { x: 0, y: h * 0.83, w: w, h: h * 0.17 } };
      return { a: { x: 0, y: 0, w: w * 0.56, h: h * 0.74 }, d: { x: w * 0.58, y: 0, w: w * 0.42, h: h }, b: { x: 0, y: h * 0.76, w: w * 0.56, h: h * 0.24 } };
    }
    function draw() {
      var T = api.tokens(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      curves(T, L.a); davenport(T, L.d); bars(T, L.b);
    }
    function axes(T, r, x0, x1, y0, y1, xt, yt, xl, yl, fx, fy) {
      var Lx = r.x + 46, R = r.x + r.w - 12, Tp = r.y + 14, B = r.y + r.h - 36;
      var sx = function (v) { return Lx + (v - x0) / (x1 - x0) * (R - Lx); };
      var sy = function (v) { return B - (v - y0) / (y1 - y0) * (B - Tp); };
      ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      ctx.textAlign = 'right';
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(Lx, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); ctx.fillText(fy(v), Lx - 5, sy(v) + 4); });
      ctx.textAlign = 'center';
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(sx(v), Tp); ctx.lineTo(sx(v), B); ctx.stroke(); ctx.fillText(fx(v), sx(v), B + 14); });
      ctx.strokeStyle = T.figLine; ctx.strokeRect(Lx, Tp, R - Lx, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText(xl, (Lx + R) / 2, B + 30);
      ctx.save(); ctx.translate(r.x + 11, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(yl, 0, 0); ctx.restore();
      return { sx: sx, sy: sy, Lx: Lx, R: R, Tp: Tp, B: B };
    }
    function plot(A, f, x0, x1, col, lw, dash) {
      ctx.save(); ctx.beginPath(); ctx.rect(A.Lx, A.Tp, A.R - A.Lx, A.B - A.Tp); ctx.clip();
      ctx.beginPath(); var on = false;
      for (var i = 0; i <= 400; i++) {
        var x = x0 + (x1 - x0) * i / 400, y = f(x);
        if (y === null || !isFinite(y)) { on = false; continue; }
        var px = A.sx(x), py = Math.max(A.Tp - 40, Math.min(A.B + 40, A.sy(y)));
        if (on) ctx.lineTo(px, py); else { ctx.moveTo(px, py); on = true; }
      }
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    }
    function dot(x, y, col, r) { ctx.beginPath(); ctx.arc(x, y, r || 6, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = api.tokens().figPanel; ctx.lineWidth = 2; ctx.stroke(); }
    function curves(T, r) {
      var Y0 = 5.8, Y1 = 8.2;
      var A = axes(T, r, -20, 20, Y0, Y1, [-20, -10, 0, 10, 20], [6.0, 6.5, 7.0, 7.5, 8.0], '넣은 강산 (mM)   ← 강염기 · 강산 →', 'pH',
        function (v) { return (v > 0 ? '+' : '') + String(v).replace('-', '−'); }, function (v) { return v.toFixed(1); });
      // 정상 범위
      ctx.fillStyle = T.figSoftGreen; ctx.globalAlpha = 0.6; ctx.fillRect(A.Lx, A.sy(7.45), A.R - A.Lx, A.sy(7.35) - A.sy(7.45)); ctx.globalAlpha = 1;
      if (s.phos) plot(A, function (x) { var q = phosState(x); return q ? q.pH : null; }, -20, 20, T.figAmber, 2, [6, 4]);
      plot(A, function (x) { var q = closedState(x); return q ? q.pH : null; }, -20, 20, T.figRed, s.mode === 'closed' ? 3 : 2);
      plot(A, function (x) { var q = openState(x); return q ? q.pH : null; }, -20, 20, T.figBlue, s.mode === 'open' ? 3 : 2);
      ctx.setLineDash([3, 3]); ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(A.sx(s.x), A.Tp); ctx.lineTo(A.sx(s.x), A.B); ctx.stroke(); ctx.setLineDash([]);
      var o = openState(s.x), c = closedState(s.x), ph = s.phos ? phosState(s.x) : null;
      function mark(q, col, sel) { if (q && q.pH > Y0 && q.pH < Y1) dot(A.sx(s.x), A.sy(q.pH), col, sel ? 7 : 4.5); }
      if (ph) mark(ph, T.figAmber, false);
      mark(c, T.figRed, s.mode === 'closed'); mark(o, T.figBlue, s.mode === 'open');
      // 범례
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      var lx = A.Lx + 8, ly = A.Tp + 16, nL = s.phos ? 3 : 2;
      // 범례 뒤에 반투명 바탕을 깔아 곡선과 겹쳐도 글자가 읽히게 한다
      ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.85; ctx.fillRect(lx - 4, ly - 13, 158, nL * 17 + 4); ctx.globalAlpha = 1;
      [[T.figBlue, '열린 계 (p_CO₂ 고정)'], [T.figRed, '닫힌 계 (총탄산 보존)']].concat(s.phos ? [[T.figAmber, '닫힌 인산계']] : []).forEach(function (e, i) {
        ctx.fillStyle = e[0]; ctx.fillRect(lx, ly + i * 17 - 5, 16, 3); ctx.fillText(e[1], lx + 22, ly + i * 17);
      });
      ctx.fillStyle = T.figGreen; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText('정상 7.35~7.45', A.R - 4, A.sy(7.45) - 4);
    }
    function davenport(T, r) {
      var X0 = 6.0, X1 = 7.9, H0 = 0, H1 = 50;
      var A = axes(T, r, X0, X1, H0, H1, [6.0, 6.5, 7.0, 7.5], [0, 10, 20, 30, 40, 50], 'pH', '[HCO₃⁻] (mM)',
        function (v) { return v.toFixed(1); }, function (v) { return String(v); });
      // 등 p_CO2 선: [HCO3-] = 0.03 p 10^(pH − 6.1)
      function isobar(p, col, lw, lab) {
        plot(A, function (x) { return SOL * p * Math.pow(10, x - PKA); }, X0, X1, col, lw);
        if (!lab) return;
        var yl = SOL * p * Math.pow(10, X1 - PKA), top = yl > H1;
        var xe = top ? PKA + Math.log10(H1 / (SOL * p)) : X1;
        ctx.fillStyle = col; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText(lab, A.sx(xe) - 4, top ? A.Tp + 12 : A.sy(yl) - 4);
      }
      // 회색 선 이름표(20, 70)는 현재 p_CO₂ 이름표와 가까우면(위 끝 출구 pH 차 0.45 미만) 생략해 겹치지 않게 한다
      function exitPH(p) { return Math.min(X1, PKA + Math.log10(H1 / (SOL * p))); }
      [20, 30, 40, 50, 70].forEach(function (p) { isobar(p, T.figLine, 1.2, (p === 20 || p === 70) && Math.abs(exitPH(p) - exitPH(s.p)) > 0.45 ? String(p) : null); });
      isobar(s.p, T.figTeal, 2, 'p_CO₂ ' + s.p);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.fillText('회색: 같은 p_CO₂ (mmHg)', A.Lx + 6, A.Tp + 14);
      // 경로
      function path(fn, col, sel) {
        ctx.beginPath(); var n = 60, on = false;
        for (var i = 0; i <= n; i++) {
          var q = fn(s.x * i / n); if (!q) continue;
          var px = A.sx(Math.max(X0, Math.min(X1, q.pH))), py = A.sy(q.h);
          if (on) ctx.lineTo(px, py); else { ctx.moveTo(px, py); on = true; }
        }
        ctx.strokeStyle = col; ctx.lineWidth = sel ? 3 : 2; ctx.stroke();
      }
      ctx.save(); ctx.beginPath(); ctx.rect(A.Lx, A.Tp, A.R - A.Lx, A.B - A.Tp); ctx.clip();
      path(closedState, T.figRed, s.mode === 'closed'); path(openState, T.figBlue, s.mode === 'open');
      ctx.restore();
      var st = openState(0);
      ctx.beginPath(); ctx.arc(A.sx(st.pH), A.sy(st.h), 5, 0, Math.PI * 2); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.stroke();
      var o = openState(s.x), c = closedState(s.x);
      if (c && c.pH > X0 && c.pH < X1 && c.h < H1) dot(A.sx(c.pH), A.sy(c.h), T.figRed, s.mode === 'closed' ? 7 : 4.5);
      if (o && o.pH > X0 && o.pH < X1 && o.h < H1) dot(A.sx(o.pH), A.sy(o.h), T.figBlue, s.mode === 'open' ? 7 : 4.5);
      ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('○ 처음 상태', A.Lx + 6, A.Tp + 30);
    }
    function bars(T, r) {
      var o = openState(s.x), c = closedState(s.x), ph = s.phos ? phosState(s.x) : null;
      var items = [];
      if (o) items.push(['열린 계 2.303[HCO₃⁻]', betaOpen(o.h), T.figBlue, T.figSoftBlue]);
      if (c) items.push(['닫힌 계 2.303Cα₀α₁', betaClosed(c.h, c.c), T.figRed, T.figSoftRed]);
      if (ph) items.push(['인산계 2.303Cα₀α₁', betaClosed(ph.B, ph.A), T.figAmber, T.figSoftAmber]);
      var narrow = cv.w < 560, lab = narrow ? 128 : 150, Lx = r.x + lab, R = r.x + r.w - 54, rowH = Math.min(20, (r.h - 18) / 3);
      var max = 90;
      ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('현재 점의 완충 용량 β (mM / pH)', r.x + 8, r.y + 12);
      items.forEach(function (it, i) {
        var y = r.y + 20 + i * rowH, w = Math.max(2, (R - Lx) * Math.min(1, it[1] / max));
        ctx.fillStyle = it[3]; ctx.fillRect(Lx, y, w, rowH - 5); ctx.strokeStyle = it[2]; ctx.lineWidth = 1.4; ctx.strokeRect(Lx, y, w, rowH - 5);
        ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.fillText(it[0], Lx - 6, y + rowH - 9);
        ctx.textAlign = 'left'; ctx.fillText(it[1].toFixed(1), Lx + w + 5, y + rowH - 9);
      });
    }

    api.onResize(draw);
    update();
  },
});
