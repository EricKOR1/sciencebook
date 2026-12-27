/* 지구화학 1 ⑤·⑪: 식어 가는 성운에서 원소가 고체로 옮겨 가는 몫(모식)과 규산염 지구의 휘발성 결손 경향 */
Sims.register('mj-nebula-condensation', {
  title: '식어 가는 성운 — 응축 차례와 휘발성 결핍',
  caption: '온도를 낮추며 원소들이 어떤 차례로 고체에 들어가는지 보고, 도표의 세로선 왼쪽(먼저 굳은 쪽)과 오른쪽(아직 기체인 쪽)을 견주어 보자. 한 온도에서 응축이 뚝 끊겼다면 점들도 그 온도에서 뚝 떨어져야 하는데, 지구의 친석 원소는 비스듬히 내려간다. 난용 원소는 평평하고, 친철 원소는 핵이 가져가서 띠보다 아래에 있다. '
    + '고체의 몫은 50 % 응축 온도에서 0.5 라는 것만 본문의 표를 따랐고, 곡선의 꼴(모든 원소가 같은 폭으로 매끈하게 옮겨 간다)은 모식이다. 총압력 10⁻⁴ 기압의 태양 조성 기체에서 셈한 온도를 쓰며, 굳은 고체가 기체와 다시 반응하는 일은 그리지 않았다.',
  init: function (api) {
    var ID = 'mj-nebula-condensation', T0 = 1400, Tn = T0, sid = true, W = 25;
    var G = [
      ['난용', [['Os', 1810], ['W', 1790], ['Al', 1650], ['U', 1610], ['Ir', 1600], ['La', 1580], ['Ti', 1580], ['Ca', 1520], ['Sr', 1460]]],
      ['주성분', [['Ni', 1350], ['Mg', 1340], ['Fe', 1330], ['Si', 1310], ['Cr', 1300]]],
      ['중간 휘발성', [['Mn', 1160], ['Li', 1140], ['K', 1010], ['Na', 960], ['Rb', 800], ['Zn', 730], ['Pb', 730], ['S', 660]]],
      ['고휘발성', [['In', 540], ['Tl', 530], ['물', 180]]]];
    var LI = [['Al', 1650, 1.16], ['U', 1610, 1.16], ['La', 1580, 1.16], ['Ti', 1580, 1.16], ['Ca', 1520, 1.16], ['Mg', 1340, 1], ['Li', 1140, 0.45], ['K', 1010, 0.18], ['Na', 960, 0.22], ['Rb', 800, 0.11], ['Cs', 800, 0.05]];
    var SI = [['Ni', 1350, 0.079], ['Co', 1350, 0.089], ['Ir', 1600, 0.0030], ['Os', 1810, 0.0030]];
    var BAND = [[1870, 1.16, 1.22], [1500, 1.16, 1.22], [1340, 0.98, 1.28], [1140, 0.42, 1.45], [980, 0.21, 1.6], [800, 0.078, 1.9], [775, 0.068, 1.95]];
    var OFF = { Al: [0, -13], U: [-3, 14], La: [14, 14], Ti: null, Ca: [0, -13], Mg: [12, -10], Li: [13, -8], K: [-12, 9], Na: [14, -7], Rb: [15, -4], Cs: [15, 5], Ni: [14, 8], Co: [-15, -3], Ir: [0, 16], Os: [0, 16] };
    function frac(t50, T) { return 1 / (1 + Math.exp((T - t50) / W)); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.05 : 0.6; }, label: '왼쪽은 원소마다 고체로 들어간 몫, 오른쪽은 규산염 지구의 존재도와 50 % 응축 온도의 도표에 지금 온도의 세로선' }), ctx = cv.ctx;
    var oT = api.readout('응축이 멈춘 온도 '), oS = api.readout('절반 넘게 고체인 원소 '), oG = api.readout('무리마다 고체의 몫(평균) '), oN = api.readout('세로선에 가장 가까운 점 ');
    var g = api.group(), lock = false;
    var bP = api.button('식히기', function () {
      if (api.reduced) { put(Tn <= 400 ? 1800 : Math.max(400, Tn - 100)); return; }
      if (run) { stop(); return; } if (Tn <= 400) put(1800); run = true; bP.textContent = '멈추기'; lp.play();
    }, { primary: true, parent: g }), run = false;
    var bS = api.button('친철 원소 보이기', function () { sid = !sid; bS.setAttribute('aria-pressed', sid ? 'true' : 'false'); draw(); }, { toggle: true, parent: g });
    bS.setAttribute('aria-pressed', 'true');
    api.button('처음 온도로', function () { stop(); put(T0); }, { parent: g });
    var sl = api.slider({ id: ID + '-t', label: '응축이 멈춘 온도(오른쪽으로 갈수록 식는다)', min: -1800, max: -400, step: 10, value: -Tn, format: function (z) { return Math.round(-z) + ' K'; }, onInput: function (z) { Tn = -z; if (!lock) { stop(); draw(); } } });
    var lp = api.loop(function (dt) { if (!(dt > 0) || !run) return; var t = Math.max(400, Tn - 140 * dt); put(t); if (t <= 400) stop(); });
    function stop() { run = false; bP.textContent = '식히기'; if (lp) lp.pause(); }
    function put(t) { lock = true; sl.set(-t); lock = false; Tn = t; draw(); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, sm = w < 560;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle';
      function lab(s, a, b, al, c, bold, z, halo) { ctx.font = (bold ? 'bold ' : '') + (z || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; if (halo) { ctx.strokeStyle = halo; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeText(s, a, b); } ctx.fillStyle = c || T.figInk; ctx.fillText(s, a, b); }
      function ln(a, b, c, d, col, lw, da) { ctx.strokeStyle = col; ctx.lineWidth = lw || 1; ctx.setLineDash(da || []); ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); ctx.setLineDash([]); }
      /* 원소 칸 */
      var pw = sm ? w : w * 0.42, ph = sm ? h * 0.47 : h, n = 5, m = 7, cw = Math.min(56, (pw - 8 - 4 * m) / n), y = 48, all = [], avg = [];
      var rows = G.reduce(function (a, q) { return a + Math.ceil(q[1].length / n); }, 0), ch = Math.min(44, (ph - y - 4 * 20 - rows * m - 4) / rows);
      lab('고체로 들어간 몫(모식)', 4, 12, 'left', null, true, 13); lab('칸이 차오른 높이가 몫이다. 빈 칸은 기체.', 4, 31, 'left', T.figMuted, false, 11.5);
      G.forEach(function (q) {
        var s = 0; lab(q[0] + ' 원소', 4, y + 8, 'left', T.figInk, true, 12); y += 20;
        q[1].forEach(function (e, i) {
          var f = frac(e[1], Tn), x = 4 + (i % n) * (cw + m), yy = y + Math.floor(i / n) * (ch + m); s += f; if (f > 0.5) all.push(e[0]);
          ctx.fillStyle = T.figPanel; ctx.fillRect(x, yy, cw, ch); ctx.fillStyle = T.figSoftAmber; ctx.fillRect(x, yy + ch * (1 - f), cw, ch * f);
          if (f > 0.01 && f < 0.99) ln(x, yy + ch * (1 - f), x + cw, yy + ch * (1 - f), T.figAmber, 2);
          ctx.strokeStyle = f > 0.5 ? T.figInk : T.figLine; ctx.lineWidth = f > 0.5 ? 1.6 : 1; ctx.strokeRect(x, yy, cw, ch);
          var hc = f > 0.5 ? T.figSoftAmber : T.figPanel;
          lab(e[0], x + cw / 2, yy + ch / 2 - (ch > 30 ? 7 : 0), 'center', null, true, 13, hc); if (ch > 30) lab(e[1] + ' K', x + cw / 2, yy + ch / 2 + 9, 'center', T.figInk, false, 11, hc);
        });
        y += Math.ceil(q[1].length / n) * (ch + m); avg.push(q[0] + ' ' + (s / q[1].length).toFixed(2));
      });
      /* 결손 도표 */
      var x0 = sm ? 44 : pw + 48, x1 = w - 10, y0 = sm ? ph + 52 : 48, y1 = h - 42;
      function X(t) { return x0 + (1900 - t) / 1500 * (x1 - x0); } function Y(r) { return y1 - Math.log(r / 0.001) / Math.log(3000) * (y1 - y0); }
      lab('규산염 지구의 존재도(CI 와 Mg 로 두 번 규격화)', sm ? 4 : x0 - 40, y0 - 36, 'left', null, true, sm ? 12 : 13);
      lab('속 찬 원: 친석' + (sid ? ',  속 빈 마름모: 친철' : '') + ',  띠: 친석 원소의 경향(모식)', sm ? 4 : x0 - 40, y0 - 17, 'left', T.figMuted, false, 11);
      ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      [0.001, 0.01, 0.1, 1].forEach(function (r) { ln(x0, Y(r), x1, Y(r), T.figLine, 0.7); lab(String(r), x0 - 5, Y(r), 'right', T.figMuted, false, 11); });
      for (var t = 1800; t >= 400; t -= sm ? 400 : 200) { ln(X(t), y0, X(t), y1, T.figLine, 0.5); lab(String(t), Math.min(X(t), w - 14), y1 + 12, 'center', T.figMuted, false, 11); }
      lab('50 % 응축 온도 (K) — 오른쪽일수록 휘발성이 크다', (x0 + x1) / 2, y1 + 30, 'center', null, false, sm ? 11 : 12);
      ctx.beginPath(); BAND.forEach(function (b, i) { ctx[i ? 'lineTo' : 'moveTo'](X(b[0]), Y(b[1] * b[2])); }); BAND.slice().reverse().forEach(function (b) { ctx.lineTo(X(b[0]), Y(b[1] / b[2])); }); ctx.closePath();
      ctx.fillStyle = T.figSoftGreen; ctx.fill(); ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1; ctx.stroke();
      var xt = X(Tn); ln(xt, y0, xt, y1, T.figRed, 2.2, [6, 4]);
      var yl = Y(0.022), right = xt < x0 + 74, left = xt > x1 - 74;
      if (!right) lab('고체 쪽 ←', xt - 6, yl, 'right', T.figRed, true, 12); if (!left) lab('→ 기체 쪽', xt + 6, yl + 18, 'left', T.figRed, true, 12);
      var pts = LI.concat(sid ? SI : []), best = null;
      pts.forEach(function (p, i) {
        var a = X(p[1]), b = Y(p[2]), o = OFF[p[0]]; ctx.lineWidth = 1.8;
        if (i < LI.length) { ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(a, b, 4.6, 0, 7); ctx.fill(); }
        else { ctx.beginPath(); ctx.moveTo(a, b - 6); ctx.lineTo(a + 6, b); ctx.lineTo(a, b + 6); ctx.lineTo(a - 6, b); ctx.closePath(); ctx.fillStyle = T.figPaper; ctx.fill(); ctx.strokeStyle = T.figRed; ctx.stroke(); }
        if (o) lab(p[0] === 'La' ? 'La·Ti' : p[0], a + o[0], b + o[1], 'center', null, true, 12, Math.abs(a + o[0] - xt) < 22 ? T.figPanel : null);
        if (!best || Math.abs(p[1] - Tn) < Math.abs(best[0][1] - Tn)) best = [p]; else if (p[1] === best[0][1]) best.push(p);
      });
      oT.set(Math.round(Tn) + ' K'); oS.set(all.length ? all.join(', ') : '없음'); oG.set(avg.join(' · '));
      oN.set(Math.abs(best[0][1] - Tn) > 100 ? '100 K 안에는 없다' : best.map(function (p) { return p[0]; }).join('·') + ' (' + best[0][1] + ' K, r = ' + best.map(function (p) { return sg3(p[2]); }).filter(function (z, i, a) { return a.indexOf(z) === i; }).join('·') + ')');
    }
    function sg3(z) { return z < 0.01 ? z.toFixed(4) : String(z); }
    lp.pause(); draw(); api.onResize(draw);
  }
});
