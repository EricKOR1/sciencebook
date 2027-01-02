/* 생화학 6: DNA 융해 곡선 탐색기 — 긴 DNA 어림식 Tm = 81.5 + 16.6 log[Na⁺] + 0.41(GC%) − 500/n 과 올리고 2상태 모형 Tm = ΔH°/(ΔS° + R ln(C_T/4)) */
Sims.register('mj-dna-melting', {
  title: 'DNA 융해 곡선 탐색기 — GC 함량·염 농도·길이·가닥 농도',
  caption: '‘긴 DNA’ 모드는 본문의 어림식 Tm(℃) ≈ 81.5 + 16.6 log₁₀[Na⁺] + 0.41(G+C %) − 500/n 으로 Tm을 정하고, 곡선 모양은 유효 판트호프 엔탈피 1200 kJ/mol의 2상태(단분자) 전이로 그렸다(실제 긴 DNA는 여러 영역이 차례로 녹아 곡선이 더 넓고 울퉁불퉁하다). ' +
    '‘올리고(2상태)’ 모드는 두 가닥 ⇌ 이중 가닥 평형 K = f/[(C_T/2)(1 − f)²]를 그대로 풀어(자기 상보가 아닌 두 가닥, 같은 농도) 이중 가닥 분율 f를 그리며, f = 1/2인 온도가 Tm = ΔH°/(ΔS° + R ln(C_T/4))이다. ΔH°·ΔS°는 온도에 무관하다고 두었고, GC 함량·염 농도의 효과는 이 두 값 안에 들어 있다고 본다. ' +
    '세로축은 상대 흡광도 A260 = 1 + 0.4 × (풀린 분율)로 놓았다(농색 효과 약 40 %). ‘곡선 고정’을 누르면 지금 곡선이 점선으로 남아 조건을 바꾼 뒤와 비교할 수 있다. 사전 설정 단추는 예제 3·예제 4·문제 7의 조건이다.',
  init: function (api) {
    var R = 8.314, HVH = 1.2e6;
    var st = { mode: 'long', gc: 50, logNa: -1, logN: 6, dH: -360, dS: -1.0, logC: Math.log10(2.0), pin: null };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.68 : 0.6; }, label: 'A260 대 온도의 융해 곡선과 요인별 Tm 이동 표' });
    var ctx = cv.ctx;
    var rTm = api.readout('Tm  '), rEq = api.readout('계산  ');
    // 모드 단추
    var gm = api.group();
    var bLong = api.button('긴 DNA (어림식)', function () { setMode('long'); }, { toggle: true, pressed: true, parent: gm });
    var bOli = api.button('올리고 (2상태)', function () { setMode('oligo'); }, { toggle: true, pressed: false, parent: gm });
    // 긴 DNA 슬라이더
    var gL = api.group(), gO = api.group();
    var sGC = api.slider({ id: 'mj-dna-melting-gc', label: 'GC 함량', min: 20, max: 80, step: 1, value: st.gc, parent: gL,
      format: function (v) { return v.toFixed(0) + ' %'; }, onInput: function (v) { st.gc = v; draw(); } });
    var sNa = api.slider({ id: 'mj-dna-melting-na', label: '[Na⁺]', min: -2.3, max: 0, step: 'any', value: st.logNa, parent: gL,
      format: function (v) { var c = Math.pow(10, v); return c >= 0.1 ? c.toFixed(2) + ' M' : (c * 1000).toPrecision(2) + ' mM'; }, onInput: function (v) { st.logNa = v; draw(); } });
    var sN = api.slider({ id: 'mj-dna-melting-n', label: '길이 n', min: 2, max: 6, step: 'any', value: st.logN, parent: gL,
      format: function (v) { var n = Math.pow(10, v); return v > 5.99 ? '매우 긺(10⁶ bp)' : (n >= 10000 ? (n / 1000).toFixed(0) + ' kb' : n.toFixed(0) + ' bp'); }, onInput: function (v) { st.logN = v; draw(); } });
    // 올리고 슬라이더
    var sH = api.slider({ id: 'mj-dna-melting-dh', label: 'ΔH°', min: -500, max: -150, step: 5, value: st.dH, parent: gO,
      format: function (v) { return v.toFixed(0) + ' kJ/mol'; }, onInput: function (v) { st.dH = v; draw(); } });
    var sS = api.slider({ id: 'mj-dna-melting-ds', label: 'ΔS°', min: -1.4, max: -0.4, step: 0.01, value: st.dS, parent: gO,
      format: function (v) { return v.toFixed(2) + ' kJ/(mol·K)'; }, onInput: function (v) { st.dS = v; draw(); } });
    var sC = api.slider({ id: 'mj-dna-melting-ct', label: '가닥 총농도 C_T', min: -1, max: 2, step: 'any', value: st.logC, parent: gO,
      format: function (v) { var c = Math.pow(10, v); return (c < 10 ? c.toFixed(c < 1 ? 2 : 1) : c.toFixed(0)) + ' μM'; }, onInput: function (v) { st.logC = v; draw(); } });
    // 사전 설정
    var gp = api.group();
    function preset(p) { return function () {
      setMode(p.mode, true);
      if (p.mode === 'long') { sGC.set(p.gc); sNa.set(Math.log10(p.na)); sN.set(6); }
      else { sH.set(p.dH); sS.set(p.dS); sC.set(Math.log10(p.c)); }
      draw();
    }; }
    api.button('예제 3: 0.10 M', preset({ mode: 'long', gc: 50, na: 0.10 }), { parent: gp });
    api.button('예제 3: 0.010 M', preset({ mode: 'long', gc: 50, na: 0.010 }), { parent: gp });
    api.button('예제 4: 2.0 μM', preset({ mode: 'oligo', dH: -360, dS: -1.0, c: 2.0 }), { parent: gp });
    api.button('예제 4: 20 μM', preset({ mode: 'oligo', dH: -360, dS: -1.0, c: 20 }), { parent: gp });
    api.button('문제 7: 4.0 μM', preset({ mode: 'oligo', dH: -340, dS: -0.96, c: 4.0 }), { parent: gp });
    var bPin = api.button('곡선 고정', function () {
      st.pin = st.pin ? null : { mode: st.mode, pts: curve(), tm: tmNow() };
      bPin.textContent = st.pin ? '고정 해제' : '곡선 고정';
      draw();
    }, { parent: gp });
    function setMode(m, quiet) {
      st.mode = m;
      bLong.setAttribute('aria-pressed', String(m === 'long')); bOli.setAttribute('aria-pressed', String(m === 'oligo'));
      gL.style.display = m === 'long' ? '' : 'none'; gO.style.display = m === 'oligo' ? '' : 'none';
      if (!quiet) draw();
    }
    // 모형
    function tmLong(gc, logNa, logN) { var n = Math.pow(10, logN); return 81.5 + 16.6 * logNa + 0.41 * gc - 500 / n; }
    function tmOli(dH, dS, C) { return dH * 1000 / (dS * 1000 + R * Math.log(C / 4)) - 273.15; }
    function tmNow() { return st.mode === 'long' ? tmLong(st.gc, st.logNa, st.logN) : tmOli(st.dH, st.dS, Math.pow(10, st.logC) * 1e-6); }
    function theta(tc) {   // 풀린 분율
      var T = tc + 273.15;
      if (st.mode === 'long') {
        var Tm = tmNow() + 273.15, x = -HVH / R * (1 / T - 1 / Tm);
        return 1 / (1 + Math.exp(-x));
      }
      var C = Math.pow(10, st.logC) * 1e-6, c = C / 2;
      var K = Math.exp(-(st.dH * 1000 - T * st.dS * 1000) / (R * T)), a = K * c;
      var f = a > 1e-12 ? ((2 * a + 1) - Math.sqrt(4 * a + 1)) / (2 * a) : a;
      return 1 - f;
    }
    var TMIN = 10, TMAX = 110;
    function curve() { var p = []; for (var t = TMIN; t <= TMAX + 1e-9; t += 0.25) p.push([t, 1 + 0.4 * theta(t)]); return p; }
    function f1(x) { return (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(1); }
    function rows() {
      var tm = tmNow();
      if (st.mode === 'long') {
        var n = Math.pow(10, st.logN);
        return [
          ['GC 함량 +10 %p', f1(4.1) + ' ℃', '쌓임·수소 결합 강화'],
          ['[Na⁺] ×10', f1(16.6) + ' ℃', '음전하 가림'],
          ['[Na⁺] ÷10', f1(-16.6) + ' ℃', ''],
          ['길이 n → 2n', f1(250 / n) + ' ℃', n > 2e4 ? '긴 DNA에서는 거의 0' : '끝 효과 감소'],
          ['가닥 농도 ×10', f1(0) + ' ℃', '긴 DNA: 농도 항 없음'],
        ];
      }
      var C = Math.pow(10, st.logC) * 1e-6;
      return [
        ['C_T ×10', f1(tmOli(st.dH, st.dS, C * 10) - tm) + ' ℃', '두 분자 전이'],
        ['C_T ÷10', f1(tmOli(st.dH, st.dS, C / 10) - tm) + ' ℃', ''],
        ['자기 상보(C_T/4 → C_T)', f1(st.dH * 1000 / (st.dS * 1000 + R * Math.log(C)) - 273.15 - tm) + ' ℃', ''],
        ['머리핀(단분자)', f1(st.dH / st.dS - 273.15 - tm) + ' ℃', 'Tm = ΔH°/ΔS°'],
      ];
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var L = 52, Rr = narrow ? w - 14 : w * 0.62, Tp = 16, B = narrow ? h * 0.56 : h - 44;
      var X = function (t) { return L + (t - TMIN) / (TMAX - TMIN) * (Rr - L); };
      var Y = function (a) { return B - (a - 0.95) / 0.5 * (B - Tp); };
      ctx.font = '12px ' + T.fontBody; ctx.textBaseline = 'middle';
      // 격자·축
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (var t = 10; t <= 110; t += 10) {
        ctx.beginPath(); ctx.moveTo(X(t), Tp); ctx.lineTo(X(t), B); ctx.stroke();
        if (!narrow || t % 20 === 10) ctx.fillText(String(t), X(t), B + 13);
      }
      ctx.textAlign = 'right';
      for (var a = 1.0; a <= 1.401; a += 0.1) { ctx.beginPath(); ctx.moveTo(L, Y(a)); ctx.lineTo(Rr, Y(a)); ctx.stroke(); ctx.fillText(a.toFixed(1), L - 6, Y(a)); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.strokeRect(L, Tp, Rr - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.fillText('온도 (℃)', (L + Rr) / 2, B + 30);
      ctx.save(); ctx.translate(14, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('상대 A260', 0, 0); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(L, Tp, Rr - L, B - Tp); ctx.clip();
      function line(pts, col, wdt, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.setLineDash(dash || []); ctx.beginPath();
        pts.forEach(function (p, i) { if (i) ctx.lineTo(X(p[0]), Y(p[1])); else ctx.moveTo(X(p[0]), Y(p[1])); });
        ctx.stroke(); ctx.setLineDash([]);
      }
      if (st.pin) {
        line(st.pin.pts, T.figMuted, 2, [6, 5]);
        if (st.pin.tm > TMIN && st.pin.tm < TMAX) { ctx.strokeStyle = T.figMuted; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(X(st.pin.tm), Y(1.2)); ctx.lineTo(X(st.pin.tm), B); ctx.stroke(); ctx.setLineDash([]); }
      }
      var col = st.mode === 'long' ? T.figBlue : T.figRed;
      line(curve(), col, 2.6);
      var tm = tmNow();
      if (tm > TMIN && tm < TMAX) {
        ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(L, Y(1.2)); ctx.lineTo(X(tm), Y(1.2)); ctx.lineTo(X(tm), B); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(tm), Y(1.2), 4.5, 0, 2 * Math.PI); ctx.fill();
      }
      ctx.restore();
      ctx.font = '600 13px ' + T.fontBody; ctx.fillStyle = col;
      if (tm > TMIN && tm < TMAX) { ctx.textAlign = tm > 80 ? 'right' : 'left'; ctx.fillText('Tm = ' + tm.toFixed(1) + ' ℃', X(tm) + (tm > 80 ? -8 : 8), Y(1.2) - 14); }
      else { ctx.textAlign = 'left'; ctx.fillText('Tm = ' + tm.toFixed(1) + ' ℃ (그래프 범위 밖)', L + 8, Tp + 14); }
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      // 곡선은 1.0 아래·1.4 위로 가지 않으므로 그 띠에 이름표를 둔다
      ctx.fillText('이중 가닥(쌓임)', L + 8, Y(1.0) + 9);
      ctx.textAlign = 'right'; ctx.fillText('단일 가닥(농색 효과)', Rr - 8, Y(1.4) - 9);
      // 요인 표
      var tx = narrow ? 14 : w * 0.66, ty = narrow ? B + 52 : Tp + 4, tw = narrow ? w - 28 : w * 0.34 - 10;
      ctx.textAlign = 'left'; ctx.font = '600 13px ' + T.fontBody; ctx.fillStyle = T.figInk;
      ctx.fillText(st.mode === 'long' ? '요인별 Tm 이동 (어림식)' : '요인별 Tm 이동 (2상태)', tx, ty + 6);
      var rs = rows(), rh = narrow ? 30 : 36;
      rs.forEach(function (r, i) {
        var y = ty + 26 + i * rh;
        ctx.fillStyle = i % 2 ? T.figPaper : T.figPanel; ctx.fillRect(tx, y - 4, tw, rh - 2);
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText(r[0], tx + 6, y + 8);
        ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillStyle = r[1].charAt(0) === '+' && r[1] !== '+0.0 ℃' ? T.figRed : (r[1] === '+0.0 ℃' ? T.figMuted : T.figBlue);
        ctx.fillText(r[1], tx + tw - 6, y + 8);
        if (r[2] && !narrow) { ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.fillText(r[2], tx + 6, y + 23); }
      });
      if (st.pin) {
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
        var d = tm - st.pin.tm;
        ctx.fillText('고정 곡선(점선) 대비 ΔTm = ' + f1(d) + ' ℃', tx, ty + 32 + rs.length * rh);
      }
      // 읽기
      rTm.set(tm.toFixed(1) + ' ℃');
      if (st.mode === 'long') {
        var n = Math.pow(10, st.logN);
        rEq.set('81.5 + 16.6 log(' + Math.pow(10, st.logNa).toPrecision(2) + ') + 0.41(' + st.gc.toFixed(0) + ') − 500/' + (n >= 1e5 ? '10' + ({5: '⁵', 6: '⁶'}[Math.round(Math.log10(n))] || '⁵') + '(매우 긺)' : n.toFixed(0)));
      } else {
        var C = Math.pow(10, st.logC);
        rEq.set(st.dH.toFixed(0) + '×10³ / (' + (st.dS * 1000).toFixed(0) + ' + R ln(' + C.toPrecision(2) + '×10⁻⁶/4))');
      }
    }
    setMode('long', true);
    api.onResize(draw); api.onTheme(draw);
    draw();
  },
});
