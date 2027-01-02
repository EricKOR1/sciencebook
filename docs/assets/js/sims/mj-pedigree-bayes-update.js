/* genet-1 멘델 유전과 확률: 가계도 베이즈 갱신기 — 부부를 한 단위의 가설로 두고 자녀·검사 정보로 보인자 확률을 갱신한다 */
Sims.register('mj-pedigree-bayes-update', {
  title: '가계도 베이즈 갱신기 — 형질 없는 자녀가 늘면 보인자 확률은?',
  caption: '상염색체 열성 형질에서 본인(사전 보인자 확률 p)과 배우자(보인자 확정, 또는 집단 보인자 빈도 c)를 한 단위로 보고 가설 B(부부 모두 보인자)와 B̄ 를 세운다. 형질 없는 자녀 한 명의 가능도는 B 에서 3/4, B̄ 에서 1 이고, 형질을 나타내는 자녀가 있으면 B 가 확정된다. 배우자 검사는 거짓 양성이 없고 민감도만큼 보인자를 찾아낸다고 가정했다. "따로 갱신" 단추는 두 사람에게 각각 (3/4)ⁿ 를 적용하는 잘못된 계산을 함께 보여 준다.',
  init: function (api) {
    var st = { prior: 2 / 3, priorKind: '2/3', spouse: 'pop', cInv: 50, sens: 0.9, n: 1, aff: false, wrong: false };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.3 : 0.56; }, label: '베이즈 장부 막대와 자녀 수에 따른 사후 확률 곡선' });
    var ctx = cv.ctx;
    var rP = api.readout('본인 보인자 확률 '), rB = api.readout('P(B | 자료) '), rR = api.readout('다음 자녀 위험 '), rW = api.readout('따로 갱신한 위험 ');

    var g1 = api.group();
    var pb = {};
    [['1/2', 0.5], ['2/3', 2 / 3], ['집단 c', null]].forEach(function (o) {
      pb[o[0]] = api.button('본인 사전 ' + o[0], function () { st.priorKind = o[0]; mark(pb, o[0]); draw(); }, { toggle: true, pressed: o[0] === '2/3', parent: g1 });
    });
    var g2 = api.group();
    var sb = {};
    [['conf', '배우자 보인자 확정'], ['pop', '배우자 집단 빈도 c'], ['neg', '배우자 검사 음성']].forEach(function (o) {
      sb[o[0]] = api.button(o[1], function () { st.spouse = o[0]; mark(sb, o[0]); draw(); }, { toggle: true, pressed: o[0] === 'pop', parent: g2 });
    });
    function mark(set, key) { for (var k in set) set[k].setAttribute('aria-pressed', k === key ? 'true' : 'false'); }
    var sn = api.slider({ id: 'mj-pedigree-bayes-update-n', label: '형질 없는 자녀 수 n', min: 0, max: 8, step: 1, value: 1, onInput: function (v) { st.n = v; draw(); } });
    var sc = api.slider({ id: 'mj-pedigree-bayes-update-c', label: '집단 보인자 빈도 c = 1/', min: 10, max: 200, step: 1, value: 50, onInput: function (v) { st.cInv = v; draw(); } });
    var ss = api.slider({ id: 'mj-pedigree-bayes-update-sens', label: '검사 민감도', min: 0.5, max: 0.99, step: 0.01, value: 0.9, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.sens = v; draw(); } });
    var g3 = api.group();
    var bAff = api.button('형질을 나타내는 자녀 있음', function (b) { st.aff = !st.aff; b.setAttribute('aria-pressed', st.aff); draw(); }, { toggle: true, pressed: false, parent: g3 });
    var bW = api.button('잘못된 계산: 부부를 따로 갱신', function (b) { st.wrong = !st.wrong; b.setAttribute('aria-pressed', st.wrong); draw(); }, { toggle: true, pressed: false, parent: g3 });
    var g4 = api.group();
    function preset(spouse, cInv) {
      st.priorKind = '2/3'; mark(pb, '2/3'); st.spouse = spouse; mark(sb, spouse);
      st.aff = false; bAff.setAttribute('aria-pressed', 'false');
      if (cInv) sc.set(cInv); ss.set(0.9); sn.set(0); draw();
    }
    api.button('예제 12 조건', function () { preset('conf'); }, { parent: g4 });
    api.button('예제 13 조건', function () { preset('pop', 30); }, { parent: g4 });

    function model(n) {
      var c = 1 / st.cInv;
      var p = st.priorKind === '1/2' ? 0.5 : st.priorKind === '2/3' ? 2 / 3 : c;
      var s = st.spouse === 'conf' ? 1 : st.spouse === 'pop' ? c : c * (1 - st.sens) / (c * (1 - st.sens) + (1 - c));
      var L = Math.pow(0.75, n);
      var pB = p * s, jB = pB * L, jN = 1 - pB, post, carrier;
      if (st.aff) { post = 1; carrier = 1; }
      else { post = jB / (jB + jN); carrier = (jB + p * (1 - s)) / (jB + jN); }
      var pw = p * L / (p * L + 1 - p), sw = s * L / (s * L + 1 - s);
      if (st.aff) { pw = 1; sw = 1; }
      return { p: p, s: s, prior: pB, L: L, jB: jB, jN: jN, post: post, carrier: carrier, risk: post / 4, wrongRisk: pw * sw / 4 };
    }
    function fmt(x) { return x === 0 ? '0' : x === 1 ? '1' : x >= 0.1 ? x.toFixed(3) : x >= 0.001 ? x.toFixed(4) : x.toExponential(2); }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, m = model(st.n);
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var A = narrow ? { x: 10, y: 8, w: w - 20, h: h * 0.46 } : { x: 10, y: 8, w: w * 0.5 - 16, h: h - 16 };
      var Bp = narrow ? { x: 10, y: h * 0.5 + 8, w: w - 20, h: h * 0.5 - 16 } : { x: w * 0.5 + 6, y: 8, w: w * 0.5 - 16, h: h - 16 };
      ctx.font = '12px ' + T.fontBody;
      // ① 장부 막대: 사전, 가능도, 결합, 사후
      var cols = [['사전', [m.prior, 1 - m.prior], true], ['가능도', [st.aff ? 1 : m.L, st.aff ? 0 : 1], false], ['결합', [st.aff ? m.prior : m.jB, st.aff ? 0 : m.jN], true], ['사후', [m.post, 1 - m.post], true]];
      var bx0 = A.x + 30, bw = (A.w - 40) / 4, top = A.y + 22, bh = A.h - 74;
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.font = '13px ' + T.fontBody;
      ctx.fillText('① 장부: 가설 B(부부 모두 보인자) / B̄', A.x, A.y + 10);
      ctx.font = '12px ' + T.fontBody;
      ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(bx0 - 4, top + bh); ctx.lineTo(bx0 + 4 * bw, top + bh); ctx.stroke();
      cols.forEach(function (c, i) {
        var x = bx0 + i * bw + bw * 0.18, ww = bw * 0.64;
        if (c[2]) {   // 확률 막대(쌓기, 높이 = 합)
          var vB = c[1][0], vN = c[1][1], hb = Math.max(vB * bh, vB > 0 ? 2 : 0), hn = vN * bh;
          ctx.fillStyle = T.figSoftBlue; ctx.fillRect(x, top + bh - hn - hb, ww, hn);
          ctx.fillStyle = T.figRed; ctx.fillRect(x, top + bh - hb, ww, hb);
        } else {      // 가능도 두 개를 나란히
          var l1 = c[1][0], l2 = c[1][1];
          ctx.fillStyle = T.figRed; ctx.fillRect(x, top + bh - l1 * bh, ww * 0.46, l1 * bh);
          ctx.fillStyle = T.figSoftBlue; ctx.fillRect(x + ww * 0.54, top + bh - l2 * bh, ww * 0.46, l2 * bh);
        }
        ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
        ctx.fillText(c[0], x + ww / 2, top + bh + 16);
        ctx.fillStyle = T.figRed; ctx.fillText('B ' + fmt(c[1][0]), x + ww / 2, top + bh + 32);
        ctx.fillStyle = T.figBlue; ctx.fillText('B̄ ' + fmt(c[1][1]), x + ww / 2, top + bh + 47);
        if (i < 3) { ctx.fillStyle = T.figMuted; ctx.fillText(['×', '=', '→'][i], bx0 + (i + 1) * bw, top + bh / 2); }
      });
      ctx.save(); ctx.translate(A.x + 8, top + bh / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted; ctx.fillText('확률', 0, 0); ctx.restore();
      // ② 곡선
      var nser = st.wrong ? 3 : 2;
      var L = Bp.x + 42, R = Bp.x + Bp.w - 6, TOP = Bp.y + 30 + 16 * nser, BOT = Bp.y + Bp.h - 34;
      var X = function (n) { return L + n / 8 * (R - L); }, Y = function (p) { return BOT - p * (BOT - TOP); };
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '13px ' + T.fontBody;
      ctx.fillText('② n 에 따른 사후 확률', Bp.x, Bp.y + 10);
      ctx.font = '12px ' + T.fontBody; ctx.strokeStyle = T.figLine; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      [0, 0.25, 0.5, 0.75, 1].forEach(function (p) { ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(L, Y(p)); ctx.lineTo(R, Y(p)); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillText(p.toFixed(2), L - 5, Y(p)); });
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (var n = 0; n <= 8; n++) ctx.fillText(String(n), X(n), BOT + 4);
      ctx.fillStyle = T.figInk; ctx.fillText('형질 없는 자녀 수 n', (L + R) / 2, BOT + 18);
      var series = [['carrier', T.figViolet, '본인 보인자 확률'], ['risk', T.figRed, '다음 자녀 위험']];
      if (st.wrong) series.push(['wrongRisk', T.figAmber, '따로 갱신한 위험(잘못)']);
      series.forEach(function (sr, si) {
        ctx.strokeStyle = sr[1]; ctx.fillStyle = sr[1]; ctx.lineWidth = 2; ctx.setLineDash(sr[0] === 'wrongRisk' ? [5, 4] : []);
        ctx.beginPath();
        for (var k = 0; k <= 8; k++) { var v = model(k)[sr[0]]; if (k) ctx.lineTo(X(k), Y(v)); else ctx.moveTo(X(k), Y(v)); }
        ctx.stroke(); ctx.setLineDash([]);
        for (k = 0; k <= 8; k++) { ctx.beginPath(); ctx.arc(X(k), Y(model(k)[sr[0]]), k === st.n ? 5 : 2.5, 0, 7); ctx.fill(); }
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillRect(L, Bp.y + 24 + si * 16, 12, 3); ctx.fillStyle = T.figInk; ctx.fillText(sr[2], L + 18, Bp.y + 26 + si * 16);
      });
      rP.set(fmt(m.carrier)); rB.set(fmt(m.post)); rR.set(fmt(m.risk) + (m.risk > 0 && m.risk < 0.1 ? ' (1/' + Math.round(1 / m.risk) + ')' : ''));
      rW.set(st.wrong ? fmt(m.wrongRisk) + (m.wrongRisk > 0 && m.wrongRisk < 0.1 ? ' (1/' + Math.round(1 / m.wrongRisk) + ')' : '') : '단추로 켜기');
    }
    api.onResize(draw);
    draw();
  },
});
