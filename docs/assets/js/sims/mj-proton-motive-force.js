/* 생화학 8 양성자 구동력 계산기: Δp = Δψ − (2.303RT/F)ΔpH, H⁺ 1 mol의 ΔG = FΔp, ATP 1개당 H⁺ c/3(+1)개의 에너지와 ΔG_ATP 비교 */
Sims.register('mj-proton-motive-force', {
  title: '양성자 구동력 계산기 — 이 Δp로 ATP를 만들 수 있을까?',
  caption: 'Δψ = ψ(기질) − ψ(막 사이 공간), ΔpH = pH(기질) − pH(막 사이 공간)로 두고 Δp = Δψ − (2.303RT/F)ΔpH를 계산한다(37 ℃에서 0.0615 V, 25 ℃에서 0.0592 V). ' +
    'H⁺ 1 mol이 기질로 돌아올 때 ΔG = FΔp이고, ATP 1개에 H⁺ c/3개(수송을 켜면 c/3 + 1개)가 지나므로 그 에너지 (c/3)·F·|Δp|가 ΔG_ATP = 30.5 + RT ln([ATP]/[ADP][Pᵢ]) (kJ/mol)보다 크면 합성 방향, 작으면 가수 분해 방향이다. ' +
    '예제 9 단추를 누른 뒤 c를 8, 10, 14로 바꾸어 원고의 50.5·63.1·88.3 kJ과 최소 |Δp| 0.194·0.155·0.111 V를 확인해 보자. ‘문제 18 조건’은 37 ℃, |Δp| 0.160 V, ΔG 55 kJ/mol, 수송 포함을, ‘문제 8 조건’은 엽록체(25 ℃, Δψ ≈ 0, ΔpH 3.0, c = 14)를 넣기만 한다. 엽록체에서는 기질 대신 스트로마, 막 사이 공간 대신 루멘의 pH이며, 이를 위해 막 사이 공간(루멘) 쪽 pH를 4.5까지 내릴 수 있게 했다. ' +
    '효율 손실·누출은 무시한 평형 열역학 계산이다.',
  init: function (api) {
    var Fc = 96.485, R = 8.314e-3;
    var st = { psi: -0.150, pin: 7.80, pout: 7.05, T: 37, c: 8, lr: 0, tr: false };
    function RT() { return R * (st.T + 273.15); }
    function k() { return 2.303 * RT() / Fc; }
    function lrFor(dg) { return (dg - 30.5) / (RT() * Math.LN10); }
    st.lr = lrFor(50);
    var lock = false;
    var cv = api.canvas({ aspect: function (w) { return w < 600 ? 1.25 : 0.5; }, label: '양성자 구동력의 두 항을 쌓은 막대와 ATP 합성 에너지 비교 게이지' });
    var ctx = cv.ctx;
    var rP = api.readout('Δp  '), rG = api.readout('H⁺ 1 mol의 ΔG  '), rN = api.readout('ATP당 H⁺  '), rA = api.readout('ΔG_ATP  '), rC = api.readout('합성 가능한 최소 c  ');
    var gP = api.group(), pb = [];
    var PRE = [
      ['예제 9 (c = 8)', { psi: -0.150, pin: 7.80, pout: 7.05, T: 37, c: 8, dg: 50, tr: false }],
      ['문제 18 조건', { psi: -0.130, pin: 7.80, pout: 7.31, T: 37, c: 8, dg: 55, tr: true }],
      ['문제 8 조건 (엽록체)', { psi: 0, pin: 8.00, pout: 5.00, T: 25, c: 14, dg: 50, tr: false }]];
    var sl = {};
    function syncButtons() {
      bT25.setAttribute('aria-pressed', String(st.T === 25)); bT37.setAttribute('aria-pressed', String(st.T === 37));
      bTr.setAttribute('aria-pressed', String(st.tr));
    }
    function un() { if (!lock) pb.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); }
    PRE.forEach(function (p, j) {
      pb.push(api.button(p[0], function () {
        var o = p[1]; lock = true;
        st.psi = o.psi; st.pin = o.pin; st.pout = o.pout; st.T = o.T; st.c = o.c; st.tr = o.tr; st.lr = lrFor(o.dg);
        sl.psi.set(st.psi); sl.pin.set(st.pin); sl.pout.set(st.pout); sl.c.set(st.c); sl.lr.set(st.lr);
        st.lr = lrFor(o.dg);      // 슬라이더 눈금에 맞춰 반올림되지 않도록 정확한 값으로 되돌린다
        lock = false; syncButtons();
        pb.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === j)); });
        draw();
      }, { toggle: true, pressed: j === 0, parent: gP }));
    });
    var gT = api.group();
    var bT25 = api.button('25 ℃', function () { st.T = 25; un(); syncButtons(); draw(); }, { toggle: true, parent: gT });
    var bT37 = api.button('37 ℃', function () { st.T = 37; un(); syncButtons(); draw(); }, { toggle: true, pressed: true, parent: gT });
    var bTr = api.button('수송 H⁺ 1개 더하기(세포질 ATP)', function () { st.tr = !st.tr; un(); syncButtons(); draw(); }, { toggle: true, parent: gT });
    function v3(x) { return (x < 0 ? '−' : '') + Math.abs(x).toFixed(3) + ' V'; }
    sl.psi = api.slider({ id: 'mj-proton-motive-force-psi', label: 'Δψ (기질 − 막 사이 공간)', min: -0.25, max: 0, step: 0.005, value: st.psi, format: v3, onInput: function (x) { if (!lock) { st.psi = x; un(); draw(); } } });
    sl.pin = api.slider({ id: 'mj-proton-motive-force-pin', label: '기질(엽록체에서는 스트로마) pH', min: 6.5, max: 8.5, step: 0.01, value: st.pin, format: function (x) { return x.toFixed(2); }, onInput: function (x) { if (!lock) { st.pin = x; un(); draw(); } } });
    sl.pout = api.slider({ id: 'mj-proton-motive-force-pout', label: '막 사이 공간(엽록체에서는 루멘) pH', min: 4.5, max: 8.5, step: 0.01, value: st.pout, format: function (x) { return x.toFixed(2); }, onInput: function (x) { if (!lock) { st.pout = x; un(); draw(); } } });
    sl.c = api.slider({ id: 'mj-proton-motive-force-c', label: 'c 고리 소단위 수', min: 8, max: 15, step: 1, value: st.c, format: function (x) { return String(x); }, onInput: function (x) { if (!lock) { st.c = x; un(); draw(); } } });
    sl.lr = api.slider({ id: 'mj-proton-motive-force-ratio', label: '[ATP]/([ADP][Pᵢ]) (M⁻¹)', min: -1, max: 8, step: 0.01, value: st.lr, format: function (x) { return '10^' + x.toFixed(2); }, onInput: function (x) { if (!lock) { st.lr = x; un(); draw(); } } });

    function calc() {
      var dpH = st.pin - st.pout, kk = k();
      var dp = st.psi - kk * dpH;
      var gH = Fc * dp;                          // kJ/mol (음수면 귀환이 자발적)
      var n = st.c / 3 + (st.tr ? 1 : 0);
      var dgA = 30.5 + RT() * st.lr * Math.LN10;
      var E = n * (-gH);                          // H⁺ n개가 내놓는 에너지(양수면 공급)
      var minDp = dgA / (n * Fc);
      var cmin = Math.max(1, Math.ceil(3 * (dgA / Math.max(1e-9, -gH) - (st.tr ? 1 : 0)) - 1e-9));
      return { dpH: dpH, kk: kk, dp: dp, gH: gH, n: n, dgA: dgA, E: E, minDp: minDp, cmin: -gH > 0 ? cmin : null, pH: -kk * dpH };
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 600, r = calc();
      ctx.clearRect(0, 0, w, h);
      var A = narrow ? { x: 0, y: 0, w: w, h: h * 0.52 } : { x: 0, y: 0, w: w * 0.46, h: h };
      var B = narrow ? { x: 0, y: h * 0.55, w: w, h: h * 0.45 } : { x: w * 0.5, y: 0, w: w * 0.5, h: h };
      // ── 왼쪽: Δp 막대(위가 0, 아래로 음수) ──
      var top = A.y + 40, bot = A.y + A.h - 26, x0 = A.x + 62;
      var vmin = -0.30, vmax = 0.08;
      var Y = function (v) { return top + (vmax - v) / (vmax - vmin) * (bot - top); };
      ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('Δp = Δψ − (2.303RT/F)ΔpH', A.x + 8, A.y + 16);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      for (var v = 0.05; v >= vmin - 1e-9; v -= 0.05) {
        var yy = Y(v);
        ctx.fillText((v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(2), x0 - 6, yy + 4);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.setLineDash(Math.abs(v) < 1e-9 ? [] : [2, 4]);
        ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(A.x + A.w - 8, yy); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.save(); ctx.translate(A.x + 12, (top + bot) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('전위 (V)', 0, 0); ctx.restore();
      var bx = x0 + 26, bw = Math.min(70, (A.w - 120) * 0.4);
      function seg(a, b, col, lab) {
        var ya = Y(a), yb = Y(b);
        ctx.fillStyle = col; ctx.fillRect(bx, Math.min(ya, yb), bw, Math.abs(yb - ya));
        if (Math.abs(yb - ya) > 14) { ctx.fillStyle = T.figPaper; ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(lab, bx + bw / 2, (ya + yb) / 2 + 4); }
      }
      ctx.save(); ctx.beginPath(); ctx.rect(A.x, top, A.w, bot - top); ctx.clip();   // 눈금 밖으로 나간 막대는 잘라 낸다
      seg(0, st.psi, T.figBlue, 'Δψ');
      seg(st.psi, st.psi + r.pH, T.figTeal, 'pH 항');
      ctx.restore();
      // Δp 표시
      var out = r.dp < vmin || r.dp > vmax;
      var yp = Y(Math.max(vmin, Math.min(vmax, r.dp)));
      var md = -r.minDp, ym = Y(md), near = md >= vmin && Math.abs(ym - yp) < 16;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx - 8, yp); ctx.lineTo(bx + bw + 8, yp); ctx.stroke();
      ctx.font = '600 12px ' + T.fontMono; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      var lx = bx + bw + 14;
      ctx.fillText('Δp ' + v3(r.dp) + (out ? ' (눈금 밖)' : ''), lx, near ? yp - 6 : yp + 4);
      // 최소 Δp 선
      if (md >= vmin) {
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(x0, ym); ctx.lineTo(A.x + A.w - 8, ym); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText('합성에 필요한 최소 Δp ' + v3(md), A.x + A.w - 8, ym + (near ? 16 : -5));
      } else {
        ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText('최소 Δp ' + v3(md) + ' (눈금 밖)', A.x + A.w - 8, bot + 18);
      }
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figBlue; ctx.fillText('■ Δψ ' + v3(st.psi), x0, A.y + 32);
      ctx.fillStyle = T.figTeal; ctx.fillText('■ −' + r.kk.toFixed(4) + '×ΔpH = ' + v3(r.pH), x0 + 100, A.y + 32);
      // ── 오른쪽: 에너지 비교 게이지 ──
      var gx = B.x + 16, gw = B.w - 32, gy = B.y + (narrow ? 20 : 54), emax = 120;
      var X = function (e) { return gx + Math.max(0, Math.min(emax, e)) / emax * gw; };
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('ATP 1개당 에너지 비교 (kJ/mol)', gx, gy - 14);
      function bar(y, e, col, lab) {
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(lab, gx, y - 6);
        ctx.fillStyle = T.figPanel; ctx.fillRect(gx, y, gw, 22); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(gx, y, gw, 22);
        ctx.fillStyle = col; ctx.fillRect(gx, y, X(e) - gx, 22);
        ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontMono; ctx.textAlign = 'right';
        ctx.fillText((e < 0 ? '−' : '') + Math.abs(e).toFixed(1), gx + gw - 4, y + 16);
      }
      var ok = r.E > r.dgA;
      bar(gy + 14, r.E, ok ? T.figGreen : T.figMuted, 'H⁺ ' + r.n.toFixed(2) + '개가 내놓는 에너지 = ' + r.n.toFixed(2) + ' × F|Δp|');
      bar(gy + 64, r.dgA, T.figAmber, 'ΔG_ATP = 30.5 + RT ln(비)');
      // 눈금
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [0, 30, 60, 90, 120].forEach(function (e) { ctx.fillText(String(e), X(e), gy + 102); });
      // 판정
      ctx.font = '700 16px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = ok ? T.figGreen : T.figRed;
      ctx.fillText(ok ? '합성 방향: ADP + Pᵢ → ATP' : '가수 분해 방향: ATP → ADP + Pᵢ', gx, gy + 132);
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk;
      var mg = r.E - r.dgA;
      ctx.fillText((ok ? '여유 ' : '모자람 ') + Math.abs(mg).toFixed(1) + ' kJ/mol', gx, gy + 152);
      if (!narrow) {
        ctx.fillStyle = T.figMuted;
        ctx.fillText('H⁺/ATP = c/3' + (st.tr ? ' + 1' : '') + ' = ' + st.c + '/3' + (st.tr ? ' + 1' : '') + ' = ' + r.n.toFixed(2), gx, gy + 178);
        ctx.fillText('최소 |Δp| = ΔG_ATP ÷ (H⁺ 수 × F) = ' + r.minDp.toFixed(3) + ' V', gx, gy + 196);
      }
      rP.set(v3(r.dp) + ' (ΔpH ' + (r.dpH < -0.005 ? '−' : '') + Math.abs(r.dpH).toFixed(2) + ')');
      rG.set((r.gH < 0 ? '−' : '') + Math.abs(r.gH).toFixed(1) + ' kJ/mol');
      rN.set(r.n.toFixed(2) + '개');
      rA.set(r.dgA.toFixed(1) + ' kJ/mol');
      rC.set(r.cmin == null ? '없음(Δp ≥ 0)' : String(r.cmin));
    }
    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
