/* 무기화학 5: 주개–받개 2준위 상호작용 조작기 — 정확한 2×2 고윳값과 섭동 근사 −2β²/Δ, 전하 이동 */
Sims.register('mj-donor-acceptor-2level', {
  title: '주개 HOMO와 받개 LUMO의 2준위 섞임 — 정확한 값과 섭동 근사',
  caption: '주개 HOMO, 받개 LUMO의 에너지와 상호작용 β를 바꾸어 보자. 가운데 막대는 2×2 영년 방정식의 정확한 준위 E± = (α_B + α_A)/2 ± √((Δ/2)² + β²)이고, 색 비율은 각 MO에 섞인 주개(파랑)·받개(호박색) 성분(계수의 제곱)이다. 점선 눈금은 섭동 근사 α_B − β²/Δ, α_A + β²/Δ이다. 아래에서 안정화 에너지(전자 2개)의 정확한 값 2[Δ/2 − √(Δ²/4 + β²)]과 근사값 −2β²/Δ, 주개에서 받개로 옮겨 간 전하(2 × 받개 계수²)를 비교한다. Δ가 |β|에 가까워지면 근사가 안정화를 과대 평가한다. 겹침 적분 S와 정전기 항은 무시했다(본문 ⑧). "예제 12" 단추로 본문의 주개 X, Y를 불러올 수 있다.',
  init: function (api) {
    var st = { hB: -9.0, lA: -4.0, b: -1.2 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.58; }, label: '주개–받개 2준위 에너지 도표와 안정화 에너지, 전하 이동 막대' });
    var ctx = cv.ctx;
    var rD = api.readout('Δ = α_A − α_B '), rEx = api.readout('안정화(정확) '), rAp = api.readout('근사 −2β²/Δ '), rEr = api.readout('근사 오차 '), rQ = api.readout('옮겨 간 전하 ');
    var sH = api.slider({ id: 'mj-donor-acceptor-2level-h', label: '주개 HOMO α_B', min: -14, max: -6, step: 0.1, value: st.hB, format: function (v) { return v.toFixed(1).replace('-', '−') + ' eV'; }, onInput: function (v) { st.hB = v; draw(); } });
    var sL = api.slider({ id: 'mj-donor-acceptor-2level-l', label: '받개 LUMO α_A', min: -8, max: 0, step: 0.1, value: st.lA, format: function (v) { return v.toFixed(1).replace('-', '−') + ' eV'; }, onInput: function (v) { st.lA = v; draw(); } });
    var sB = api.slider({ id: 'mj-donor-acceptor-2level-b', label: '상호작용 β', min: -3, max: 0, step: 0.05, value: st.b, format: function (v) { return (v === 0 ? '0' : v.toFixed(2).replace('-', '−')) + ' eV'; }, onInput: function (v) { st.b = v; draw(); } });
    var g = api.group();
    api.button('예제 12 주개 X', function () { sH.set(-9.0); sL.set(-4.0); sB.set(-1.2); }, { parent: g });
    api.button('예제 12 주개 Y', function () { sH.set(-11.0); sL.set(-4.0); sB.set(-1.2); }, { parent: g });
    function solve() {
      var aB = st.hB, aA = st.lA, b = st.b, D = aA - aB, m = (aA + aB) / 2, r = Math.sqrt(D * D / 4 + b * b);
      var Em = m - r, Ep = m + r;
      // 아래 준위 고유벡터: (aB − E) cB + b cA = 0 → cA/cB = (E − aB)/b
      var cB = 1, cA = Math.abs(b) < 1e-9 ? (D > 0 ? 0 : 1e9) : (Em - aB) / b;
      if (Math.abs(b) < 1e-9 && D <= 0) { cB = 0; cA = 1; }
      var nrm = Math.sqrt(cA * cA + cB * cB); cA /= nrm; cB /= nrm;
      var ex = 2 * (D / 2 - r);   // 전자 2개가 주개 HOMO(aB)에서 Em 으로: 2(Em − aB)
      ex = 2 * (Em - aB);
      var ap = D > 0 ? -2 * b * b / D : NaN;
      return { aB: aB, aA: aA, b: b, D: D, Em: Em, Ep: Ep, fA: cA * cA, fB: cB * cB, ex: ex, ap: ap, q: 2 * cA * cA };
    }
    function fmt(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, s = solve();
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var dh = narrow ? h * 0.55 : h, dw = narrow ? w : w * 0.62;
      var top = 30, bot = dh - 26, eMax = 1, eMin = -16;
      var y = function (e) { return top + (eMax - e) / (eMax - eMin) * (bot - top); };
      var L = 46;
      // 축
      ctx.strokeStyle = T.figMuted; ctx.fillStyle = T.figMuted; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
      ctx.beginPath(); ctx.moveTo(L, y(eMax)); ctx.lineTo(L, y(eMin)); ctx.stroke();
      for (var e = 0; e >= -16; e -= 2) { ctx.beginPath(); ctx.moveTo(L - 4, y(e)); ctx.lineTo(L, y(e)); ctx.stroke(); ctx.fillText(e === 0 ? '0' : '−' + (-e), L - 6, y(e) + 4); }
      ctx.save(); ctx.translate(12, (top + bot) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontBody; ctx.fillText('에너지 (eV)', 0, 0); ctx.restore();
      var x1 = L + 20, cw = (dw - L - 40) / 3, lw = Math.min(70, cw * 0.75);
      var xB = x1 + cw * 0.5 - lw / 2, xM = x1 + cw * 1.5 - lw / 2, xA = x1 + cw * 2.5 - lw / 2;
      function lev(x, e, col, wd, dash) { ctx.strokeStyle = col; ctx.lineWidth = wd || 3; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x, y(e)); ctx.lineTo(x + lw, y(e)); ctx.stroke(); ctx.setLineDash([]); }
      function mix(x, e, fB) { var yy = y(e); ctx.lineWidth = 5; ctx.strokeStyle = T.figBlue; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + lw * fB, yy); ctx.stroke(); ctx.strokeStyle = T.figAmber; ctx.beginPath(); ctx.moveTo(x + lw * fB, yy); ctx.lineTo(x + lw, yy); ctx.stroke(); }
      function el(x, e) { ctx.fillStyle = T.figInk; ctx.font = '700 13px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('↑↓', x + lw / 2, y(e) - 5); }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
      [[xB + lw, s.aB, xM, s.Em], [xA, s.aA, xM + lw, s.Em], [xB + lw, s.aB, xM, s.Ep], [xA, s.aA, xM + lw, s.Ep]].forEach(function (q) { ctx.beginPath(); ctx.moveTo(q[0], y(q[1])); ctx.lineTo(q[2], y(q[3])); ctx.stroke(); });
      ctx.setLineDash([]);
      lev(xB, s.aB, T.figBlue); lev(xA, s.aA, T.figAmber);
      mix(xM, s.Em, s.fB); mix(xM, s.Ep, 1 - s.fB);
      if (s.D > 0) {   // 섭동 근사 눈금
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
        [s.aB - s.b * s.b / s.D, s.aA + s.b * s.b / s.D].forEach(function (e2) { ctx.beginPath(); ctx.moveTo(xM - 8, y(e2)); ctx.lineTo(xM + lw + 8, y(e2)); ctx.stroke(); });
        ctx.setLineDash([]);
      }
      el(xB, s.aB); el(xM, s.Em);
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillStyle = T.figBlue; ctx.fillText('주개 HOMO', xB + lw / 2, y(s.aB) + 18);
      ctx.fillStyle = T.figAmber; ctx.fillText('받개 LUMO', xA + lw / 2, y(s.aA) - 8);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('결합성 E−', xM + lw / 2, y(s.Em) + 18); ctx.fillText('반결합성 E+', xM + lw / 2, y(s.Ep) - 8);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      ctx.fillText(fmt(s.aB, 2), xB + lw / 2, y(s.aB) + 32); ctx.fillText(fmt(s.aA, 2), xA + lw / 2, y(s.aA) - 22);
      ctx.fillText(fmt(s.Em, 2), xM + lw / 2, y(s.Em) + 32); ctx.fillText(fmt(s.Ep, 2), xM + lw / 2, y(s.Ep) - 22);
      ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody;
      ctx.fillStyle = T.figViolet; ctx.fillText('보라 점선: 섭동 근사 준위', L + 6, dh - 6);
      // 오른쪽(또는 아래) 막대 패널
      var px = narrow ? 0 : dw, py = narrow ? dh : 0, pw = narrow ? w : w - dw, ph = narrow ? h - dh : h;
      var bx = px + 16, bw = pw - 32;
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('안정화 에너지 (전자 2개)', bx, py + 22);
      var maxE = 3;
      var bar = function (yy, v, col, lab) {
        var len = isNaN(v) ? 0 : Math.min(1, Math.abs(v) / maxE) * bw;
        ctx.fillStyle = T.figPanel; ctx.fillRect(bx, yy, bw, 16);
        ctx.fillStyle = col; ctx.fillRect(bx, yy, len, 16);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(bx, yy, bw, 16);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText(lab + (isNaN(v) ? '정의되지 않음' : fmt(v, 3) + ' eV'), bx, yy - 4);
        if (!isNaN(v) && Math.abs(v) > maxE) { ctx.fillStyle = T.figRed; ctx.fillText('▶ 눈금 밖', bx + bw - 60, yy + 12); }
      };
      var err = (s.D > 0 && s.ex !== 0) ? (s.ap - s.ex) / Math.abs(s.ex) : NaN;
      var bad = !(s.D > 0) || Math.abs(s.b) / s.D > 0.35 || (!isNaN(err) && Math.abs(err) > 0.1);
      bar(py + 46, s.ex, T.figViolet, '정확: ');
      bar(py + 86, s.ap, bad ? T.figRed : T.figGreen, '근사: ');
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.fillText('옮겨 간 전하 (주개 → 받개)', bx, py + 132);
      var qmax = 1;
      ctx.fillStyle = T.figPanel; ctx.fillRect(bx, py + 140, bw, 16);
      ctx.fillStyle = T.figAmber; ctx.fillRect(bx, py + 140, Math.min(1, s.q / qmax) * bw, 16);
      ctx.strokeStyle = T.figLine; ctx.strokeRect(bx, py + 140, bw, 16);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText(s.q.toFixed(3) + ' e  (막대 끝 = 전자 1개)', bx, py + 172);
      ctx.font = '12px ' + T.fontBody;
      var msg = !(s.D > 0) ? 'Δ ≤ 0: LUMO가 HOMO보다 낮다 — 전자 이동(산화·환원) 영역, 섭동식 쓸 수 없음'
        : (bad ? '경고: |β|/Δ = ' + (Math.abs(s.b) / s.D).toFixed(2) + ' — 근사가 안정화를 ' + Math.abs(err * 100).toFixed(0) + ' % 과대 평가' : '|β|/Δ = ' + (Math.abs(s.b) / s.D).toFixed(2) + ' — 근사가 잘 맞음 (안정화를 ' + (isNaN(err) ? '–' : Math.abs(err * 100).toFixed(1)) + ' % ' + (err < 0 ? '과대' : '과소') + ' 평가)');
      ctx.fillStyle = bad ? T.figRed : T.figGreen;
      wrap(msg, bx, py + 200, bw, 16);
      rD.set(fmt(s.D, 2) + ' eV'); rEx.set(fmt(s.ex, 3) + ' eV'); rAp.set(isNaN(s.ap) ? '–' : fmt(s.ap, 3) + ' eV');
      rEr.set(isNaN(err) ? '–' : Math.abs(err * 100).toFixed(1) + ' % ' + (err < 0 ? '과대' : '과소')); rQ.set(s.q.toFixed(3) + ' e');
    }
    function wrap(t, x, y0, mw, lh) {
      var words = t.split(' '), line = '', yy = y0;
      words.forEach(function (wd) { var test = line ? line + ' ' + wd : wd; if (ctx.measureText(test).width > mw && line) { ctx.fillText(line, x, yy); line = wd; yy += lh; } else line = test; });
      if (line) ctx.fillText(line, x, yy);
    }
    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
