/* 무기화학 6: 프로스트 도표 탐색기 — pH에 따라 nE° 점이 움직이고, 현 규칙으로 불균등화를 판정한다 */
Sims.register('mj-frost-explorer', {
  title: '프로스트 도표 탐색기: pH를 바꾸면 산화 상태의 안정성이 바뀐다',
  caption: '원소를 고르고 pH 슬라이더를 움직여 보자. 각 이웃 짝의 전위를 E = E° − 0.0592(m/n)pH로 다시 계산해 원소(산화수 0)에서부터 NE°를 누적하므로, H⁺가 많이 관여하는 옥소 음이온 쪽 점이 pH가 오를수록 내려간다. 이웃 두 점을 잇는 현보다 위에 있는 점(빨간 고리)은 불균등화한다. 점 하나를 누르면 그 이웃의 현과 볼록·오목의 크기를, 두 점을 누르면 두 점을 잇는 선의 기울기(그 짝의 전위)와 같은 pH에서 H₂로 환원하는 반응의 log K를 보여 준다. 자료는 이 단원 ②·④·⑫의 산성 라티머 값이며, 약산(HOCl, HClO₂, HNO₂, H₂O₂ 등)의 해리와 수산화물 침전은 무시하고 화학종을 산성의 형태 그대로 두었다. 그래서 pH 14에서 MnO₄⁻/MnO₄²⁻(+0.56 V)·MnO₄²⁻/MnO₂(+0.60 V)처럼 양성자화 상태가 그대로인 짝은 ②의 염기성 값과 맞지만, 염소의 옥소산(염기성에서는 ClO⁻, ClO₂⁻)과 Mn³⁺·Mn²⁺(염기성에서는 수산화물)의 점은 염기성 라티머 도표와 다르다(문제 13).',
  init: function (api) {
    var K = 0.05916;
    // sp: 산화수가 큰 것부터, E/m/n: 이웃 짝(원소 원자 1개 기준 H⁺ 계수 m, 전자 수 n)
    var D = {
      Mn: { sp: ['MnO₄⁻', 'MnO₄²⁻', 'MnO₂', 'Mn³⁺', 'Mn²⁺', 'Mn'], ox: [7, 6, 4, 3, 2, 0],
        E: [0.56, 2.26, 0.95, 1.51, -1.18], m: [0, 4, 4, 0, 0], n: [1, 2, 1, 1, 2], el: 5 },
      Cl: { sp: ['ClO₄⁻', 'ClO₃⁻', 'HClO₂', 'HOCl', 'Cl₂', 'Cl⁻'], ox: [7, 5, 3, 1, 0, -1],
        E: [1.201, 1.181, 1.674, 1.630, 1.358], m: [2, 3, 2, 1, 0], n: [2, 2, 2, 1, 1], el: 4 },
      N: { sp: ['NO₃⁻', 'N₂O₄', 'HNO₂', 'NO', 'N₂O', 'N₂', 'NH₃OH⁺', 'N₂H₅⁺', 'NH₄⁺'], ox: [5, 4, 3, 2, 1, 0, -1, -2, -3],
        E: [0.80, 1.07, 1.00, 1.59, 1.77, -1.87, 1.41, 1.28], m: [2, 1, 1, 1, 1, 2, 0.5, 1.5], n: [1, 1, 1, 1, 1, 1, 1, 1], el: 5 },
      O: { sp: ['O₂', 'H₂O₂', 'H₂O'], ox: [0, -1, -2], E: [0.695, 1.763], m: [1, 1], n: [1, 1], el: 0 },
    };
    var st = { el: 'Mn', pH: 0, sel: [] };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.05 : 0.56; }, label: '프로스트 도표: 산화수에 대한 NE°' });
    var ctx = cv.ctx;
    var g = api.group();
    var eb = ['Mn', 'Cl', 'N', 'O'].map(function (e) {
      return api.button(e, function () { st.el = e; st.sel = []; eb.forEach(function (b) { b.setAttribute('aria-pressed', String(b.textContent === e)); }); draw(); },
        { toggle: true, pressed: e === 'Mn', parent: g });
    });
    api.slider({ id: 'mj-frost-explorer-ph', label: 'pH', min: 0, max: 14, step: 0.1, value: 0,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.pH = v; draw(); } });
    api.button('선택 지우기', function () { st.sel = []; draw(); });
    var rLow = api.readout('가장 안정한 화학종 '), rDis = api.readout('불균등화(현보다 위) '), rSel = api.readout('선택 ');

    function mfmt(v, d) { return (v < 0 ? '−' : (v > 0 ? '+' : '')) + Math.abs(v).toFixed(d); }
    function pots(d, pH) { return d.E.map(function (e, i) { return e - K * d.m[i] / d.n[i] * pH; }); }
    function frost(d, pH) {
      var E = pots(d, pH), y = new Array(d.ox.length), i;
      y[d.el] = 0;
      for (i = d.el - 1; i >= 0; i--) y[i] = y[i + 1] + (d.ox[i] - d.ox[i + 1]) * E[i];
      for (i = d.el + 1; i < d.ox.length; i++) y[i] = y[i - 1] + (d.ox[i] - d.ox[i - 1]) * E[i - 1];
      return y;
    }
    function chord(d, y, i) {   // 이웃 두 점의 현 높이
      var a = i - 1, c = i + 1;
      return y[a] + (y[c] - y[a]) * (d.ox[i] - d.ox[a]) / (d.ox[c] - d.ox[a]);
    }
    var geo = null;
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, d = D[st.el];
      var y = frost(d, st.pH), y0 = frost(d, 0), y14 = frost(d, 14);
      var lo = Math.min.apply(null, y0.concat(y14)), hi = Math.max.apply(null, y0.concat(y14));
      lo = Math.floor(lo - 0.6); hi = Math.ceil(hi + 0.6);
      var oxmin = Math.min.apply(null, d.ox), oxmax = Math.max.apply(null, d.ox);
      var L = 56, R = w - 16, Tp = 18, B = h - 46;
      var X = function (v) { return L + (v - (oxmin - 0.6)) / (oxmax - oxmin + 1.2) * (R - L); };
      var Y = function (v) { return B - (v - lo) / (hi - lo) * (B - Tp); };
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Tp, R - L, B - Tp);
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      var step = (hi - lo) > 9 ? 2 : 1, v;
      for (v = Math.ceil(lo / step) * step; v <= hi; v += step) {
        ctx.beginPath(); ctx.moveTo(L, Y(v)); ctx.lineTo(R, Y(v)); ctx.stroke();
        ctx.textAlign = 'right'; ctx.fillText(mfmt(v, 0).replace('+', ''), L - 6, Y(v) + 4);
      }
      for (v = oxmin; v <= oxmax; v++) {
        ctx.beginPath(); ctx.moveTo(X(v), Tp); ctx.lineTo(X(v), B); ctx.stroke();
        ctx.textAlign = 'center'; ctx.fillText(v > 0 ? '+' + v : (v < 0 ? '−' + (-v) : '0'), X(v), B + 15);
      }
      ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(L, Y(0)); ctx.lineTo(R, Y(0)); ctx.stroke();
      ctx.strokeStyle = T.figLine; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('산화수 N', (L + R) / 2, B + 34);
      ctx.save(); ctx.translate(14, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('NE° (V)', 0, 0); ctx.restore();
      // pH 0 의 자리(희미하게)
      if (st.pH > 0.05) {
        ctx.strokeStyle = T.figMuted; ctx.globalAlpha = 0.45; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5; ctx.beginPath();
        d.ox.forEach(function (o, i) { if (i) ctx.lineTo(X(o), Y(y0[i])); else ctx.moveTo(X(o), Y(y0[i])); });
        ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      }
      // 판정
      var dis = [], low = 0, i;
      for (i = 0; i < y.length; i++) if (y[i] < y[low]) low = i;
      for (i = 1; i < y.length - 1; i++) if (y[i] > chord(d, y, i) + 1e-9) dis.push(i);
      // 꺾은선과 점
      ctx.strokeStyle = T.figAccent; ctx.lineWidth = 3; ctx.beginPath();
      d.ox.forEach(function (o, i) { if (i) ctx.lineTo(X(o), Y(y[i])); else ctx.moveTo(X(o), Y(y[i])); });
      ctx.stroke();
      // 선택 표시
      var s = st.sel, info = '점을 눌러 보자';
      if (s.length === 1 && s[0] > 0 && s[0] < y.length - 1) {
        var k = s[0], a = k - 1, c = k + 1, yc = chord(d, y, k), dl = y[k] - yc;
        ctx.strokeStyle = dl > 0 ? T.figRed : T.figGreen; ctx.setLineDash([6, 4]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(X(d.ox[a]), Y(y[a])); ctx.lineTo(X(d.ox[c]), Y(y[c])); ctx.stroke(); ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(X(d.ox[k]), Y(yc)); ctx.lineTo(X(d.ox[k]), Y(y[k])); ctx.stroke();
        info = d.sp[k] + ': 현보다 ' + Math.abs(dl).toFixed(2) + ' V ' + (dl > 0 ? '위(볼록) → 불균등화' : '아래(오목) → 이웃 둘이 균등화해 생김') +
          ', 원자 1 mol당 ΔG°(갈라짐) = ' + mfmt(-dl * 96.485, 0) + ' kJ';
      } else if (s.length === 1) {
        info = d.sp[s[0]] + ': 양 끝 점에는 이웃 현이 없다';
      } else if (s.length === 2) {
        var p = s[0], q = s[1]; if (d.ox[p] < d.ox[q]) { var t = p; p = q; q = t; }
        var nn = d.ox[p] - d.ox[q], E = (y[p] - y[q]) / nn, EH = -K * st.pH, lk = nn * (E - EH) / K;
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(X(d.ox[p]), Y(y[p])); ctx.lineTo(X(d.ox[q]), Y(y[q])); ctx.stroke();
        info = d.sp[p] + '/' + d.sp[q] + ': 기울기 E = ' + mfmt(E, 2) + ' V (n = ' + nn + '), 같은 pH에서 H₂로 환원하는 반응 log K = ' + mfmt(lk, 1);
      }
      geo = [];
      d.ox.forEach(function (o, i) {
        var px = X(o), py = Y(y[i]); geo.push([px, py]);
        if (dis.indexOf(i) >= 0) { ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(px, py, 11, 0, 7); ctx.stroke(); }
        if (st.sel.indexOf(i) >= 0) { ctx.fillStyle = T.figSoftViolet; ctx.beginPath(); ctx.arc(px, py, 15, 0, 7); ctx.fill(); }
        ctx.fillStyle = i === low ? T.figGreen : T.figAccent; ctx.beginPath(); ctx.arc(px, py, 6, 0, 7); ctx.fill();
        ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1.5; ctx.stroke();
      });
      ctx.font = '600 12px ' + T.fontBody;
      d.ox.forEach(function (o, i) {
        var px = geo[i][0], py = geo[i][1];
        var up = !(i > 0 && i < y.length - 1 && y[i] < chord(d, y, i));
        var ty = up ? py - 16 : py + 24;
        ctx.textAlign = 'center';
        var tw = ctx.measureText(d.sp[i]).width;
        ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.85; ctx.fillRect(px - tw / 2 - 3, ty - 12, tw + 6, 16); ctx.globalAlpha = 1;
        ctx.fillStyle = dis.indexOf(i) >= 0 ? T.figRed : (i === low ? T.figGreen : T.figInk);
        ctx.fillText(d.sp[i], px, ty);
      });
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('pH ' + st.pH.toFixed(1) + (st.pH > 0.05 ? ' (점선: pH 0)' : '') + ' · 약산 해리·침전 무시', L + 6, Tp + 14);
      rLow.set(d.sp[low] + ' (' + mfmt(y[low], 2) + ' V)');
      rDis.set(dis.length ? dis.map(function (i) { return d.sp[i]; }).join(', ') : '없음');
      rSel.set(info);
    }
    cv.canvas.addEventListener('click', function (ev) {
      if (!geo) return;
      var r = cv.canvas.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, best = -1, bd = 18;
      geo.forEach(function (p, i) { var dd = Math.hypot(p[0] - x, p[1] - y); if (dd < bd) { bd = dd; best = i; } });
      if (best < 0) return;
      var k = st.sel.indexOf(best);
      if (k >= 0) st.sel.splice(k, 1); else { st.sel.push(best); if (st.sel.length > 2) st.sel.shift(); }
      draw();
    });
    api.onResize(draw);
    draw();
  },
});
