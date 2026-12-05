/* 생화학 9: Z 도식 에너지 사다리 — 파장, 순환 전자 흐름, c 고리 크기에 따른 O₂·NADPH·ATP·효율 */
Sims.register('mj-z-scheme', {
  title: 'Z 도식 에너지 사다리 — 빛 두 번으로 물에서 NADP⁺ 까지',
  caption: '광계 Ⅱ·Ⅰ 에 비추는 빛의 파장, 순환 전자 흐름의 비율, c 고리 소단위 수를 바꿔 보자. 빨간 세로 화살표는 광자 에너지(eV)만큼의 상승이고, 짧은 파장에서 S₁ 준위(P680* · P700*)를 넘는 몫(점선)은 열로 사라져 효율만 떨어진다. 광계 Ⅱ 를 690 nm 보다 긴 빛으로만 비추면 들뜨지 못해 O₂ 가 0 이 된다(적색 저하). '
    + '계산은 O₂ 1분자(선형 전자 4개) 기준이다: 저장 에너지 = NADPH 2분자(ΔG′° = 4F × 1.14 V ≈ 440 kJ) + ATP × 30.5 kJ, 선형 흐름은 전자당 H⁺ 3개, 순환 흐름은 2개를 루멘으로 옮기고 ATP 1개에 H⁺ c/3 개가 든다고 놓았다. '
    + '광계 Ⅱ 는 690 nm 까지, 광계 Ⅰ 은 720 nm 까지 흡수한다고 단순화했고, 운반체 전위는 본문 표의 대표값이다.',
  init: function (api) {
    var F = 96.485, HC = 1239.8;
    var st = { l2: 680, l1: 700, cyc: 0, c: 14 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.2 : 0.62; }, label: '광합성 명반응의 Z 도식. 운반체를 표준 환원 전위 순으로 늘어놓고, 두 번의 빛 흡수로 전자가 올라가는 모습' });
    var ctx = cv.ctx;
    var rE = api.readout('광자 에너지 Ⅱ / Ⅰ'), rU = api.readout('S₁ 로 쓰이는 몫'), rN = api.readout('O₂ 1분자당'),
      rS = api.readout('저장 에너지 / 흡수한 빛'), rEff = api.readout('효율');
    var s2 = api.slider({ id: 'mj-z-scheme-l2', label: '광계 Ⅱ 에 비추는 빛', min: 400, max: 720, step: 1, value: st.l2,
      format: function (v) { return v + ' nm'; }, onInput: function (v) { st.l2 = v; upd(); } });
    var s1 = api.slider({ id: 'mj-z-scheme-l1', label: '광계 Ⅰ 에 비추는 빛', min: 400, max: 720, step: 1, value: st.l1,
      format: function (v) { return v + ' nm'; }, onInput: function (v) { st.l1 = v; upd(); } });
    var sc = api.slider({ id: 'mj-z-scheme-cyc', label: '순환 전자 흐름(광계 Ⅰ 전자 중)', min: 0, max: 50, step: 1, value: st.cyc,
      format: function (v) { return v + ' %'; }, onInput: function (v) { st.cyc = v; upd(); } });
    var sC = api.slider({ id: 'mj-z-scheme-c', label: 'c 고리 소단위 수 (ATP 1개당 H⁺ = c/3)', min: 10, max: 15, step: 1, value: st.c,
      format: function (v) { return v + ' → ' + (v / 3).toFixed(2); }, onInput: function (v) { st.c = v; upd(); } });
    var g = api.group();
    api.button('예제 2 (680 · 700 nm, 순환 0 %, c = 14)', function () { s2.set(680); s1.set(700); sc.set(0); sC.set(14); }, { parent: g });
    api.button('ATP : NADPH = 1.5 (순환 20 %)', function () { s2.set(680); s1.set(700); sc.set(20); sC.set(14); }, { parent: g });
    api.button('적색 저하 (광계 Ⅱ 에 720 nm)', function () { s2.set(720); s1.set(700); }, { parent: g });

    // 운반체: [이름, x 비율, E′°(V)]
    var C = {
      h2o: ['H₂O', 0.03, 0.82], p680: ['P680', 0.11, 1.2], p680s: ['P680*', 0.11, -0.62], pheo: ['Pheo', 0.18, -0.5],
      qa: ['Q_A', 0.24, -0.1], pq: ['PQ', 0.30, 0.0], b6f: ['b₆f', 0.38, 0.3], pc: ['PC', 0.46, 0.37], p700: ['P700', 0.54, 0.45],
      p700s: ['P700*', 0.54, -1.32], a0: ['A₀', 0.61, -1.0], a1: ['A₁', 0.67, -0.8], fes: ['F_X·F_A·F_B', 0.735, -0.55],
      fd: ['Fd', 0.80, -0.43], nadp: ['NADP⁺', 0.92, -0.32],
    };
    var LIN = ['h2o', 'p680', 'p680s', 'pheo', 'qa', 'pq', 'b6f', 'pc', 'p700', 'p700s', 'a0', 'a1', 'fes', 'fd', 'nadp'];
    var CYC = ['p700s', 'a0', 'a1', 'fes', 'fd', 'pq', 'b6f', 'pc', 'p700', 'p700s'];
    var dots = { lin: 0, cyc: 0 };
    var box = null;

    function E(nm) { return HC / nm; }               // eV
    function calc() {
      var e2 = E(st.l2), e1 = E(st.l1), ps2 = st.l2 <= 690;
      var f = st.cyc / 100, lin = ps2 ? 4 : 0, cyc = f >= 1 ? 0 : 4 * f / (1 - f);
      var hplus = 3 * lin + 2 * cyc, atp = hplus / (st.c / 3), nadph = lin / 2;
      var stored = nadph * 2 * F * 1.14 / 2 * 1, eAtp = atp * 30.5;      // NADPH 2분자 = 4F × 1.14
      var absorbed = lin * e2 * F + (lin + cyc) * e1 * F;
      return { e2: e2, e1: e1, ps2: ps2, lin: lin, cyc: cyc, hplus: hplus, atp: atp, nadph: nadph, stored: stored, eAtp: eAtp, absorbed: absorbed, photons: lin * 2 + cyc };
    }
    function fmt(v, d) { return v.toFixed(d); }

    function layout() {
      var w = cv.w, h = cv.h, small = w < 560;
      var L = small ? 44 : 58, R = w - (small ? 10 : 16), T = small ? 30 : 26, B = h - (small ? 26 : 22);
      var lo = -1.6, hi = 1.4;
      return { L: L, R: R, T: T, B: B, small: small,
        X: function (fx) { return L + 8 + fx * (R - L - 16); },
        Y: function (v) { return T + (v - lo) / (hi - lo) * (B - T); }, lo: lo, hi: hi };
    }
    function P(k, ly) { var c = C[k]; return { x: ly.X(c[1]), y: ly.Y(c[2]) }; }
    function pathPts(keys, ly) { return keys.map(function (k) { return P(k, ly); }); }
    function along(pts, s) {
      var segs = [], tot = 0, i;
      for (i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); segs.push(d); tot += d; }
      var u = (s % 1) * tot;
      for (i = 0; i < segs.length; i++) { if (u <= segs[i]) { var t = segs[i] ? u / segs[i] : 0; return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * t, y: pts[i].y + (pts[i + 1].y - pts[i].y) * t }; } u -= segs[i]; }
      return pts[pts.length - 1];
    }

    function draw() {
      var T = api.tokens(), ly = layout(), w = cv.w, h = cv.h, r = calc();
      box = ly;
      ctx.clearRect(0, 0, w, h);
      // 축
      ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted; ctx.strokeStyle = T.rule; ctx.lineWidth = 1;
      for (var v = -1.5; v <= 1.41; v += 0.5) {
        var yy = ly.Y(v); ctx.beginPath(); ctx.moveTo(ly.L, yy); ctx.lineTo(ly.R, yy); ctx.stroke();
        ctx.fillText((v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1), ly.L - 4, yy + 4);
      }
      ctx.save(); ctx.translate(12, (ly.T + ly.B) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('E′° (V)  ↑ 환원력 큼', 0, 0); ctx.restore();
      // 순환 경로(점선)
      var fd = P('fd', ly), pq = P('pq', ly);
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = st.cyc > 0 ? 2 : 1.2; ctx.setLineDash([5, 4]); ctx.globalAlpha = st.cyc > 0 ? 1 : 0.45;
      ctx.beginPath(); ctx.moveTo(fd.x, fd.y + 8); ctx.quadraticCurveTo((fd.x + pq.x) / 2, ly.Y(0.85), pq.x + 4, pq.y + 8); ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 1;
      ctx.fillStyle = T.figViolet; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('순환 ' + st.cyc + ' %', (fd.x + pq.x) / 2, ly.Y(0.62) + (ly.small ? 0 : 0));
      // 선형 경로
      var lp = pathPts(LIN, ly);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 2; ctx.globalAlpha = r.ps2 ? 1 : 0.4;
      ctx.beginPath();
      for (var i = 0; i < lp.length; i++) {
        var k = LIN[i];
        if (k === 'p680s' || k === 'p700s') { ctx.moveTo(lp[i].x, lp[i].y); continue; }
        if (i) ctx.lineTo(lp[i].x, lp[i].y); else ctx.moveTo(lp[i].x, lp[i].y);
      }
      ctx.stroke(); ctx.globalAlpha = 1;
      // 광자 화살표
      function photon(k0, k1, eph, ok, nm) {
        var a = P(k0, ly), b = P(k1, ly), top = C[k0][2] - eph, s1 = C[k1][2];
        var x = a.x, yTop = ly.Y(Math.max(top, ly.lo)), yS1 = b.y;
        ctx.lineWidth = 3; ctx.strokeStyle = T.figRed; ctx.fillStyle = T.figRed;
        if (!ok) {
          ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(x, a.y - 8); ctx.lineTo(x, yTop); ctx.stroke(); ctx.setLineDash([]);
          ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left';
          var cx = x, cyy = (a.y + yTop) / 2; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(cx - 7, cyy - 7); ctx.lineTo(cx + 7, cyy + 7); ctx.moveTo(cx + 7, cyy - 7); ctx.lineTo(cx - 7, cyy + 7); ctx.stroke();
          ctx.fillText('들뜨지 못함', x + 12, cyy - 8); ctx.font = '11px ' + T.fontBody; ctx.fillText('(적색 저하)', x + 12, cyy + 8);
          return;
        }
        // 쓰이는 부분(S₁ 까지)
        var yUse = Math.max(yTop, yS1);
        ctx.beginPath(); ctx.moveTo(x, a.y - 8); ctx.lineTo(x, yUse + 8); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x, yUse); ctx.lineTo(x - 6, yUse + 11); ctx.lineTo(x + 6, yUse + 11); ctx.closePath(); ctx.fill();
        if (top < s1 - 0.005) {   // S₁ 을 넘는 몫: 점선(열)
          ctx.lineWidth = 2; ctx.setLineDash([3, 3]); ctx.globalAlpha = 0.7;
          ctx.beginPath(); ctx.moveTo(x, yS1); ctx.lineTo(x, yTop); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
          ctx.beginPath(); ctx.moveTo(x - 6, yTop); ctx.lineTo(x + 6, yTop); ctx.stroke();
          if (top < ly.lo) { ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('↑ ' + (C[k0][2] - eph).toFixed(2) + ' V', x + 5, ly.T + 4); }
        }
        ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'right';
        var lx = x - 8, lyy = (a.y + yUse) / 2;
        ctx.fillText(nm + ' nm', lx, lyy);
        ctx.font = '11px ' + T.fontMono; ctx.fillText(eph.toFixed(2) + ' eV', lx, lyy + 14);
      }
      photon('p680', 'p680s', r.e2, r.ps2, st.l2);
      photon('p700', 'p700s', r.e1, true, st.l1);
      // 운반체
      Object.keys(C).forEach(function (k) {
        var p = P(k, ly), c = C[k], key = (k === 'p680' || k === 'p680s' || k === 'p700' || k === 'p700s');
        ctx.fillStyle = key ? T.figAccent : T.figBlue; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 2;
        if (k === 'h2o' || k === 'nadp') ctx.fillStyle = T.figGreen;
        ctx.beginPath(); ctx.arc(p.x, p.y, ly.small ? 5 : 6, 0, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.font = (key ? '600 ' : '') + (ly.small ? '11px ' : '12px ') + T.fontBody;
        var name = c[0].replace('Q_A', 'Qᴀ').replace('F_X·F_A·F_B', ly.small ? 'Fe–S' : 'Fₓ·Fᴀ·Fв');
        var below = (k === 'p680' || k === 'p700' || k === 'h2o' || k === 'pc' || k === 'b6f' || k === 'pq' || k === 'nadp');
        ctx.textAlign = (k === 'nadp') ? 'right' : 'center';
        var tx = k === 'nadp' ? p.x + 8 : p.x;
        if (k === 'p680s' || k === 'p700s') { ctx.textAlign = 'right'; tx = p.x - 8; }
        ctx.fillText(name, tx, below ? p.y + 19 : p.y - 10);
      });
      // 이름표: H⁺, O₂
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      var b6 = P('b6f', ly), h2 = P('h2o', ly);
      ctx.fillStyle = T.figAmber; ctx.fillText('H⁺ 퍼냄', b6.x, b6.y + 34);
      ctx.fillStyle = r.ps2 ? T.figGreen : T.figRed; ctx.textAlign = 'left';
      ctx.fillText(r.ps2 ? 'O₂ + 4H⁺' : 'O₂ 없음', h2.x - 6, h2.y - 12);
      // 전자 점
      ctx.fillStyle = T.figAmber;
      var nl = r.ps2 ? 7 : 0;
      for (i = 0; i < nl; i++) { var q = along(lp, dots.lin + i / nl); ctx.beginPath(); ctx.arc(q.x, q.y, 4, 0, 7); ctx.fill(); }
      var cp = pathPts(CYC, ly), nc = Math.round(7 * r.cyc / 4);
      if (st.cyc > 0 && nc < 1) nc = 1;
      ctx.fillStyle = T.figViolet;
      for (i = 0; i < nc; i++) {
        var q2 = along(cp, dots.cyc + i / nc);
        ctx.beginPath(); ctx.arc(q2.x, q2.y, 3.5, 0, 7); ctx.fill();
      }
      // 읽기 값
      rE.set(r.e2.toFixed(2) + ' eV (' + (r.e2 * F).toFixed(1) + ') / ' + r.e1.toFixed(2) + ' eV (' + (r.e1 * F).toFixed(1) + ' kJ/mol)');
      var u2 = r.ps2 ? Math.min(1, (HC / 680) / r.e2) : 0, u1 = Math.min(1, (HC / 700) / r.e1);
      rU.set((r.ps2 ? Math.round(u2 * 100) + ' %' : '—') + ' / ' + Math.round(u1 * 100) + ' %');
      if (!r.ps2) {
        rN.set('O₂ 0 — 광계 Ⅱ 가 들뜨지 못함(순환 흐름만 가능)');
        rS.set('—'); rEff.set('O₂ 를 내지 못함');
      } else {
        rN.set('광자 ' + r.photons.toFixed(r.cyc % 1 ? 1 : 0) + ' · NADPH 2 · ATP ' + r.atp.toFixed(2) + ' (ATP/NADPH ' + (r.atp / 2).toFixed(2) + ')');
        rS.set(Math.round(r.stored) + ' + ' + Math.round(r.eAtp) + ' = ' + Math.round(r.stored + r.eAtp) + ' kJ / ' + Math.round(r.absorbed) + ' kJ');
        rEff.set('NADPH 만 ' + (r.stored / r.absorbed).toFixed(2) + ' · ATP 포함 ' + ((r.stored + r.eAtp) / r.absorbed).toFixed(2));
      }
    }
    function upd() { draw(); }
    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      var r = calc();
      dots.lin = (dots.lin + dt * 0.06) % 1;
      dots.cyc = (dots.cyc + dt * 0.09) % 1;
      draw();
    });
    if (api.reduced) { dots.lin = 0.02; dots.cyc = 0.05; }
    api.onResize(draw);
    draw();
  },
});
