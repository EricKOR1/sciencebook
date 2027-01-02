/* 대기과학 10 ⑧·⑨ 30 km(227 K, [M] = 3.8e17, [O₂] = 8.0e16)의 오존. y = [O₃], [O] = ρ y, ρ = J₃/(k₂[O₂][M]).
   dy/dt = 2J₂[O₂] − 2ρ y (k₄ y + S), S = 1.3e-11[NO₂] + 4.1e-11[ClO]. 계수가 일정하므로 이차식의 두 근으로 정확히 푼다. */
Sims.register('mj-stratospheric-ozone-catalysts', {
  title: '산소만의 하늘과 촉매가 있는 하늘 (높이 30 km)',
  caption: '촉매를 모두 0 으로 두면 채프먼 기구만의 하늘이다. 거기에 이산화 질소와 일산화 염소를 조금씩 넣어 보자. ppb 단위의 촉매가 ppm 단위의 오존을 얼마나 끌어내리는지, 손실의 몫을 누가 쥐는지, 새 균형에 이르는 데 며칠이 걸리는지 보자. 광분해 속도 상수를 바꾸면 균형의 자리와 다가가는 빠르기가 함께 변한다. ' +
    '단순화: 한 높이의 기온과 공기의 양을 고정하고, 밤낮은 평균한 값으로 보며, 바람이 나르는 몫은 뺐다. 활성 촉매의 양은 손으로 정한다(촉매가 저장 화합물로 묶이는 일과 수산화 라디칼·브로민의 순환은 넣지 않았다). 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-stratospheric-ozone-catalysts', M = 3.8e17, O2 = 8e16, K2 = 1.17e-33, K4 = 9.2e-16, KN = 1.3e-11, KC = 4.1e-11, OBS = 3.1e12, DAY = 86400;
    var st = { n: 3, c: 0.1, j2: 2, j3: 1, from: 'chap' };
    /* calc-begin */
    function calc(s) {
      var J2 = s.j2 * 1e-11, J3 = s.j3 * 1e-3, rho = J3 / (K2 * O2 * M), SN = KN * s.n * 1e-9 * M, SC = KC * s.c * 1e-9 * M, S = SN + SC, g = J2 * O2 / rho;
      var D = Math.sqrt(S * S + 4 * K4 * g), y1 = 2 * g / (S + D), y2 = -(S + D) / (2 * K4), chap = Math.sqrt(g / K4), y0 = s.from === 'zero' ? 0 : chap, lam = 2 * rho * D; /* 1/s */
      var tot = K4 * y1 + S;
      return { y: y1, chap: chap, y0: y0, lam: lam, f4: K4 * y1 / tot, fn: SN / tot, fc: SC / tot, S: S, rho: rho,
        at: function (d) { var q = (y0 - y1) / (y0 - y2) * Math.exp(-lam * d * DAY); return (y1 - y2 * q) / (1 - q); } };
    }
    /* calc-end */
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.32 : 0.62; }, label: '위는 오존 수 밀도가 처음 값에서 새 정상 상태로 다가가는 시간 곡선과 관측값의 가로 점선, 아래는 정상 상태에서 오존을 없애는 길의 몫.' }), ctx = cv.ctx;
    var rY = api.readout('정상 상태의 오존 '), rO = api.readout('관측값과의 비 '), rC = api.readout('산소만의 화학이 주는 값 '), rT = api.readout('처음과의 차이가 절반이 되는 때 ');
    function sl(id, label, k, a, b, step, f) { return api.slider({ id: ID + '-' + id, label: label, min: a, max: b, step: step, value: st[k], format: f, onInput: function (v) { st[k] = v; draw(); } }); }
    var sn = sl('n', '활성 촉매 NO₂', 'n', 0, 10, 0.1, function (v) { return v.toFixed(1) + ' ppb'; }), sc = sl('c', '활성 촉매 ClO', 'c', 0, 2, 0.05, function (v) { return v.toFixed(2) + ' ppb'; });
    sl('a', '산소의 광분해 J₂', 'j2', 0.5, 4, 0.1, function (v) { return v.toFixed(1) + '×10⁻¹¹ s⁻¹'; }); sl('b', '오존의 광분해 J₃', 'j3', 0.5, 2, 0.05, function (v) { return v.toFixed(2) + '×10⁻³ s⁻¹'; });
    var g = api.group(), bs = [['chap', '산소만의 균형에서 시작'], ['zero', '오존 0 에서 시작']].map(function (o) { return [o[0], api.button(o[1], function () { st.from = o[0]; bs.forEach(function (b) { b[1].setAttribute('aria-pressed', String(b[0] === st.from)); }); draw(); }, { parent: g, toggle: true, pressed: o[0] === st.from })]; });
    api.button('촉매를 모두 0 으로', function () { sn.set(0); sc.set(0); }, { parent: g });
    function e12(v) { return (v / 1e12).toFixed(1) + '×10¹²'; }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, q = calc(st), i;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(s, x, y, al, bd, c, sz, bg) { ctx.font = (bd ? '600 ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = bg || t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function pl(a, c, lw, d) { ctx.beginPath(); a.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      var L = 42, T = 40, W = w - 56, H = h - T - 186, hi = Math.max(q.chap, q.y, OBS) / 1e12 * 1.12, yt = hi <= 6 ? 1 : hi <= 12 ? 2 : 4, ym = Math.ceil(hi / yt) * yt;
      var X = function (d) { return L + W * d / 200; }, Y = function (v) { return T + H * (1 - v / 1e12 / ym); };
      tx('오존의 수 밀도 (10¹² 분자/cm³)', 4, 16, 'left', true, null, 13, t.figPaper);
      ctx.fillStyle = t.figPanel; ctx.fillRect(L, T, W, H);
      for (i = 0; i <= ym; i += yt) { pl([[L, Y(i * 1e12)], [L + W, Y(i * 1e12)]], t.figLine, 0.6); tx(String(i), L - 6, Y(i * 1e12), 'right', false, null, 11, t.figPaper); }
      for (i = 0; i <= 200; i += 50) { pl([[X(i), T], [X(i), T + H]], t.figLine, 0.6); tx(String(i), X(i), T + H + 11, 'center', false, null, 11, t.figPaper); }
      pl([[L, Y(OBS)], [L + W, Y(OBS)]], t.figAmber, 2.2, [3, 4]);
      var a = []; for (i = 0; i <= 200; i++) a.push([X(i), Y(q.at(i))]); pl(a, t.figBlue, 3);
      ctx.beginPath(); ctx.arc(X(0), Y(q.y0), 5, 0, 7); ctx.fillStyle = t.figBlue; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(L, T, W, H);
      var yE = Y(q.at(200)), yO = Y(OBS), up = yE <= yO; /* 이름표는 서로 반대쪽에 */
      tx('관측값 3.1 (점선)', L + W - 8, yO + (up ? 13 : -13), 'right', true, t.figAmber, 12); tx('오존 (실선)', L + W - 8, yE + (up || yE > T + H - 22 ? -13 : 13), 'right', true, t.figBlue, 12);
      tx('시간 (일)', L + W / 2, T + H + 28, 'center', false, null, 12, t.figPaper);
      /* ── 손실의 몫 ── */
      var by = h - 100, bw = w - 24, x = 12, bh = 28, P = [[q.f4, '산소만 (O + O₃)', t.figSoftBlue, t.figBlue, 0], [q.fn, 'NO₂ 순환', t.figSoftRed, t.figRed, 1], [q.fc, 'ClO 순환', t.figSoftGreen, t.figGreen, 2]];
      tx('정상 상태에서 오존을 없애는 길의 몫', 4, by - 16, 'left', true, null, 13, t.figPaper);
      P.forEach(function (p) {
        var W1 = bw * p[0]; ctx.fillStyle = p[2]; ctx.fillRect(x, by, W1, bh); ctx.save(); ctx.beginPath(); ctx.rect(x, by, W1, bh); ctx.clip();
        if (p[4] === 1) for (i = -bh; i < W1; i += 9) pl([[x + i, by + bh], [x + i + bh, by]], p[3], 1); if (p[4] === 2) for (i = 5; i < W1; i += 7) pl([[x + i, by], [x + i, by + bh]], p[3], 1.4);
        ctx.restore(); if (W1 > 0.5) { ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; ctx.strokeRect(x, by, W1, bh); } x += W1;
      });
      /* 범례: 무늬와 값 */
      var lx = 12, ly = by + bh + 20, LW = sm ? (w - 20) / 3 : 200;
      P.forEach(function (p, k) {
        var x1 = lx + k * LW; ctx.fillStyle = p[2]; ctx.fillRect(x1, ly - 7, 18, 14); ctx.save(); ctx.beginPath(); ctx.rect(x1, ly - 7, 18, 14); ctx.clip();
        if (p[4] === 1) for (i = -14; i < 18; i += 7) pl([[x1 + i, ly + 7], [x1 + i + 14, ly - 7]], p[3], 1); if (p[4] === 2) for (i = 4; i < 18; i += 6) pl([[x1 + i, ly - 7], [x1 + i, ly + 7]], p[3], 1.4); ctx.restore();
        ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x1, ly - 7, 18, 14);
        var pc = (p[0] * 100).toFixed(0) + ' %'; if (sm) { tx(k ? p[1] : 'O + O₃', x1 + 23, ly, 'left', false, null, 11, t.figPaper); tx(pc, x1 + 23, ly + 15, 'left', true, null, 12, t.figPaper); } else tx(p[1] + '  ' + pc, x1 + 24, ly, 'left', true, null, 12, t.figPaper);
      });
      tx('원리를 보는 모형이며 예보·판단에 쓰지 않는다', w / 2, h - 10, 'center', false, t.figMuted, 11, t.figPaper);
      rY.set(e12(q.y) + ' 분자/cm³ (' + (q.y / M * 1e6).toFixed(1) + ' ppm)'); rO.set((q.y / OBS).toFixed(2) + '배'); rC.set(e12(q.chap));
      if (Math.abs(q.y0 / q.y - 1) < 1e-6) rT.set('처음부터 균형'); else { var m = (q.y0 + q.y) / 2, A = 0, B = 2000, s = q.y0 > q.y; for (i = 0; i < 50; i++) { var c = (A + B) / 2; if ((q.at(c) > m) === s) A = c; else B = c; } rT.set(A.toFixed(0) + '일'); }
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
