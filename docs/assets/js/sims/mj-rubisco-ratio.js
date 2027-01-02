/* 생화학 9: 루비스코의 카복실화/산소화 비 — 온도·CO₂·O₂·기공에 따른 광호흡 손실과 C₃/C₄ 비용 */
Sims.register('mj-rubisco-ratio', {
  title: '루비스코의 카복실화 대 산소화 — 광호흡 손실과 알짜 CO₂ 의 값',
  caption: '잎 온도, 대기 CO₂·O₂, 기공(엽록체 CO₂ 를 대기 평형값의 몇 % 로 둘지)을 바꿔 보자. v_c/v_o = S·[CO₂]/[O₂] 가 정해지면 φ = v_o/v_c, 광호흡 손실 0.5φ, 알짜 CO₂ 1분자당 비용 ATP (3 + 3.5φ)/(1 − 0.5φ)·NADPH (2 + 2φ)/(1 − 0.5φ) 가 따라온다. O₂ 를 2 % 로 낮추면 광호흡이 거의 사라진다. '
    + '모형(활동 B): [CO₂] = ppm × 0.034 × e^{2400(1/T − 1/298)} × 기공 비율(μM), [O₂] = 260 × e^{1700(1/T − 1/298)} × (O₂ %/21)(μM), S_c/o 는 25 ℃ 에서 90 이고 1 ℃ 마다 3 % 씩 줄어든다. '
    + 'C₄ 는 관다발초 CO₂ 를 대기 평형값의 10배로 놓고 CO₂ 당 ATP 2개(PEP 재생)를 더했다. 예제 단추는 본문 예제의 가정값([CO₂]·[O₂]·S)을 그대로 넣으므로 예제의 답은 단추로 확인한다. 슬라이더의 모형 값은 활동 B 의 근사식이라 예제와 조금 다르다. 예컨대 35 ℃·기공 49 % 에서 모형은 [CO₂] 5.0 μM·[O₂] 216 μM·S 66(손실 약 33 %)을 주고, 예제 8 (2)의 가정값은 5 μM·220 μM·65(손실 34 %)이다. 미토콘드리아 호흡, 잎과 기온의 차이, 루비스코 활성화 상태는 무시했다.',
  init: function (api) {
    var st = { T: 25, ppm: 392, o2: 21, g: 60, c4: false, preset: null };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.5; }, label: '온도에 따른 광호흡 손실 곡선과 알짜 CO₂ 1분자당 ATP·NADPH 막대' });
    var ctx = cv.ctx;
    var rC = api.readout('[CO₂] · [O₂] · S'), rV = api.readout('v_c/v_o'), rL = api.readout('광호흡 손실 0.5φ'),
      rG = api.readout('Γ* (광호흡 보상점)'), rK = api.readout('알짜 CO₂ 당 ATP · NADPH');
    function clear() { st.preset = null; }
    var sT = api.slider({ id: 'mj-rubisco-ratio-t', label: '잎 온도', min: 10, max: 45, step: 0.5, value: st.T,
      format: function (v) { return v + ' ℃'; }, onInput: function (v) { st.T = v; clear(); draw(); } });
    var sP = api.slider({ id: 'mj-rubisco-ratio-co2', label: '대기 CO₂', min: 200, max: 1000, step: 1, value: st.ppm,
      format: function (v) { return v + ' ppm'; }, onInput: function (v) { st.ppm = v; clear(); draw(); } });
    var sO = api.slider({ id: 'mj-rubisco-ratio-o2', label: '대기 O₂', min: 2, max: 30, step: 0.5, value: st.o2,
      format: function (v) { return v + ' %'; }, onInput: function (v) { st.o2 = v; clear(); draw(); } });
    var sG = api.slider({ id: 'mj-rubisco-ratio-g', label: '기공(엽록체 CO₂ / 대기 평형값)', min: 30, max: 100, step: 1, value: st.g,
      format: function (v) { return v + ' %'; }, onInput: function (v) { st.g = v; clear(); draw(); } });
    var g1 = api.group();
    var bC4 = api.button('C₄ 식물로 보기', function () { st.c4 = !st.c4; bC4.setAttribute('aria-pressed', String(st.c4)); draw(); }, { toggle: true, pressed: false, parent: g1 });
    var g2 = api.group();
    function preset(p, T, o2, gg) { sT.set(T); sP.set(392); if (o2 != null) sO.set(o2); if (gg != null) sG.set(gg); st.preset = p; st.c4 = false; bC4.setAttribute('aria-pressed', 'false'); draw(); }
    api.button('예제 8 (1) 25 ℃', function () { preset({ name: '예제 8 (1)', C: 8, O: 260, S: 90 }, 25, 21, 60); }, { parent: g2 });
    api.button('예제 8 (2) 35 ℃ 기공 닫힘', function () { preset({ name: '예제 8 (2)', C: 5, O: 220, S: 65 }, 35, 21, 49); }, { parent: g2 });
    api.button('문제 7  O₂ 2 %', function () { preset({ name: '문제 7', C: 8, O: 24.8, S: 90 }, 25, 2, 60); }, { parent: g2 });

    function model(T, opt) {
      opt = opt || {};
      var K = T + 273, ppm = opt.ppm != null ? opt.ppm : st.ppm;
      var air = ppm * 0.034 * Math.exp(2400 * (1 / K - 1 / 298));
      var O = 260 * Math.exp(1700 * (1 / K - 1 / 298)) * (st.o2 / 21);
      var S = 90 * Math.pow(0.97, T - 25);
      var c4 = opt.c4 != null ? opt.c4 : st.c4;
      var Cc = c4 ? air * 10 : air * st.g / 100;
      if (st.preset && opt.usePreset) { Cc = st.preset.C; O = st.preset.O; S = st.preset.S; c4 = false; }
      var ratio = S * Cc / O, phi = 1 / ratio, net = 1 - 0.5 * phi;
      var atp = net > 0 ? ((c4 ? 5 : 3) + 3.5 * phi) / net : Infinity, nadph = net > 0 ? (2 + 2 * phi) / net : Infinity;
      return { C: Cc, O: O, S: S, ratio: ratio, phi: phi, loss: 0.5 * phi, atp: atp, nadph: nadph, gamma: 0.5 * O / S, henry: 0.034 * Math.exp(2400 * (1 / K - 1 / 298)), c4: c4 };
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560;
      ctx.clearRect(0, 0, w, h);
      var cur = model(st.T, { usePreset: true });
      // 영역: 왼쪽(또는 위) 손실 곡선, 오른쪽(또는 아래) 막대
      var A, Bx;
      if (small) { A = { L: 46, R: w - 12, T: 26, B: h * 0.56 }; Bx = { L: 46, R: w - 12, T: h * 0.56 + 44, B: h - 24 }; }
      else { A = { L: 56, R: w * 0.6, T: 28, B: h - 34 }; Bx = { L: w * 0.6 + 66, R: w - 14, T: 28, B: h - 34 }; }
      // ── 손실 곡선
      var ymax = 0.6;
      var sx = function (t) { return A.L + (t - 10) / 35 * (A.R - A.L); };
      var sy = function (v) { return A.B - Math.min(v, ymax) / ymax * (A.B - A.T); };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
      for (var v = 0; v <= ymax + 1e-9; v += 0.1) { ctx.beginPath(); ctx.moveTo(A.L, sy(v)); ctx.lineTo(A.R, sy(v)); ctx.stroke(); ctx.fillText(Math.round(v * 100) + '', A.L - 4, sy(v) + 4); }
      ctx.textAlign = 'center';
      for (var t = 10; t <= 45; t += 5) ctx.fillText(t + '', sx(t), A.B + 14);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('잎 온도 (℃)', (A.L + A.R) / 2, A.B + 29);
      ctx.save(); ctx.translate(13, (A.T + A.B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('광호흡 손실 0.5φ (%)', 0, 0); ctx.restore();
      ctx.strokeStyle = T.figLine; ctx.strokeRect(A.L, A.T, A.R - A.L, A.B - A.T);
      function curve(c4, color, dash) {
        ctx.strokeStyle = color; ctx.lineWidth = 2.6; ctx.setLineDash(dash || []); ctx.beginPath();
        for (var k = 0; k <= 140; k++) { var tt = 10 + 35 * k / 140, m = model(tt, { c4: c4 }); var y = sy(m.loss); if (k) ctx.lineTo(sx(tt), y); else ctx.moveTo(sx(tt), y); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T, A.R - A.L, A.B - A.T); ctx.clip();
      curve(false, T.figRed); curve(true, T.figGreen, [6, 4]);
      ctx.restore();
      // 현재 점
      var py = sy(cur.loss);
      ctx.fillStyle = cur.c4 ? T.figGreen : T.figRed; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(sx(st.T), Math.max(A.T, py), 7, 0, 7); ctx.fill(); ctx.stroke();
      // 범례
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      var lx = A.L + 8, lyy = A.T + 16;
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(lx, lyy - 4); ctx.lineTo(lx + 22, lyy - 4); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.fillText('C₃ (엽록체 CO₂)', lx + 28, lyy);
      ctx.strokeStyle = T.figGreen; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(lx, lyy + 14); ctx.lineTo(lx + 22, lyy + 14); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillText('C₄ (관다발초 CO₂ × 10)', lx + 28, lyy + 18);
      if (st.preset) { ctx.fillStyle = T.figAccent; ctx.font = '600 12px ' + T.fontBody; ctx.fillText('● ' + st.preset.name + ' 가정값', lx, lyy + 38); }
      // ── 막대: 알짜 CO₂ 1분자당 ATP·NADPH (C₃ vs C₄)
      var m3 = st.preset ? model(st.T, { usePreset: true }) : model(st.T, { c4: false }), m4 = model(st.T, { c4: true });
      var bmax = 12;
      var by = function (v) { return Bx.B - Math.min(v, bmax) / bmax * (Bx.B - Bx.T); };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
      for (v = 0; v <= bmax; v += 2) { ctx.beginPath(); ctx.moveTo(Bx.L, by(v)); ctx.lineTo(Bx.R, by(v)); ctx.stroke(); ctx.fillText(v + '', Bx.L - 4, by(v) + 4); }
      ctx.save(); ctx.translate(Bx.L - 30, (Bx.T + Bx.B) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('알짜 CO₂ 1분자당 개수', 0, 0); ctx.restore();
      var groups = [['C₃', m3, T.figRed], ['C₄', m4, T.figGreen]];
      var gw = (Bx.R - Bx.L) / 2, bw = Math.min(28, gw / 3.2);
      groups.forEach(function (gp, gi) {
        var cx = Bx.L + gw * (gi + 0.5), m = gp[1];
        [['ATP', m.atp, T.figAmber], ['NADPH', m.nadph, T.figBlue]].forEach(function (b, bi) {
          var x = cx + (bi ? 3 : -bw - 3), val = b[1], top = isFinite(val) ? by(val) : Bx.T;
          ctx.fillStyle = b[2]; ctx.globalAlpha = (st.c4 ? gi === 1 : gi === 0) ? 1 : 0.45;
          ctx.fillRect(x, top, bw, Bx.B - top); ctx.globalAlpha = 1;
          ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
          ctx.fillText(isFinite(val) ? (val > bmax ? '>' + bmax : val.toFixed(1)) : '∞', x + bw / 2, top - 4);
        });
        ctx.fillStyle = gp[2]; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText(gp[0], cx, Bx.B + 15);
      });
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figAmber; ctx.fillRect(Bx.L + 4, Bx.T - 18, 10, 10); ctx.fillStyle = T.figInk; ctx.fillText('ATP', Bx.L + 18, Bx.T - 9);
      ctx.fillStyle = T.figBlue; ctx.fillRect(Bx.L + 54, Bx.T - 18, 10, 10); ctx.fillStyle = T.figInk; ctx.fillText('NADPH', Bx.L + 68, Bx.T - 9);
      // 읽기 값
      rC.set(cur.C.toFixed(2) + ' μM · ' + cur.O.toFixed(1) + ' μM · ' + cur.S.toFixed(1));
      rV.set(cur.ratio.toFixed(2) + '  (φ = ' + cur.phi.toFixed(2) + ')');
      rL.set((cur.loss * 100).toFixed(1) + ' %' + (cur.loss >= 1 ? ' — 알짜 고정 없음' : ''));
      rG.set(cur.gamma.toFixed(2) + ' μM ≈ ' + Math.round(cur.gamma / cur.henry) + ' ppm');
      rK.set(isFinite(cur.atp) ? cur.atp.toFixed(1) + ' · ' + cur.nadph.toFixed(1) + (cur.c4 ? ' (C₄)' : ' (C₃)') : '알짜 고정 없음 (CO₂ < Γ*)');
    }
    api.onResize(draw);
    draw();
  },
});
