/* 대기과학 1 ⑤ 두 공기 기둥과 기압면: z = (R_d T/g) ln(p0/p), p = p0 exp(−gz/(R_d T)), R_d = 287, g = 9.81 */
Sims.register('mj-hypsometric-columns', {
  title: '두 공기 기둥과 기압면',
  caption: '두 기둥의 평균 기온을 바꾸며 네 기압면이 어떻게 기우는지 보자. 두 기온을 같게 하면 면이 수평이 되고, 다르게 하면 위쪽 면일수록 더 기운다. 그다음 「견줄 높이」를 올리며 같은 높이에서 어느 기둥의 기압이 높은지, 그 차가 높이에 따라 어떻게 커지는지 읽어 보자. 「바닥 기압도 바꾸기」를 누르면 두 바닥의 기압을 따로 정할 수 있다. 가정: 기둥마다 기온이 높이에 상관없이 한 값이고, 마른 공기이며, 정역학 평형이다. 두 기둥 사이의 선은 면을 곧게 이은 것이고, 바람은 그리지 않았다.',
  init: function (api) {
    var ID = 'mj-hypsometric-columns', R = 287, G = 9.81, P = [850, 700, 500, 300];
    var st = { T: [250, 270], p0: [1000, 1000], z: 5, adv: false };
    function H(i) { return R * st.T[i] / G / 1000; }
    function zOf(i, p) { return H(i) * Math.log(st.p0[i] / p); }
    function pOf(i, z) { return st.p0[i] * Math.exp(-z / H(i)); }
    function mi(s) { return s.replace('-', '−'); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.15 : 0.6; }, label: '평균 기온이 다른 두 공기 기둥에 850, 700, 500, 300 hPa 면을 그리고 이은 연직 단면. 고른 높이의 가로 점선에서 두 기둥의 기압을 견준다.' });
    var ctx = cv.ctx;
    var rH = api.readout('규모 높이 (왼쪽 / 오른쪽) '), rS = P.map(function (p) { return api.readout(p + ' hPa 면 '); }), rP = api.readout('견줄 높이의 기압 '), rD = api.readout('기압의 차 ');
    function sl(id, label, min, max, step, v, fmt, f, par) { return api.slider({ id: ID + '-' + id, label: label, min: min, max: max, step: step, value: v, format: fmt, onInput: function (q) { f(q); draw(); }, parent: par }); }
    function K(v) { return v + ' K'; }
    var s0 = sl('tl', '왼쪽 기둥의 평균 기온', 220, 300, 1, 250, K, function (v) { st.T[0] = v; });
    var s1 = sl('tr', '오른쪽 기둥의 평균 기온', 220, 300, 1, 270, K, function (v) { st.T[1] = v; });
    sl('z', '견줄 높이', 0, 10, 0.1, 5, function (v) { return v.toFixed(1) + ' km'; }, function (v) { st.z = v; });
    api.button('두 기온을 같게', function () { s1.set(s0.value); });
    var b = api.button('바닥 기압도 바꾸기', function () {
      st.adv = !st.adv; b.setAttribute('aria-pressed', st.adv ? 'true' : 'false'); g.style.display = st.adv ? '' : 'none';
      if (!st.adv) { q0.set(1000); q1.set(1000); }
    }, { toggle: true });
    var g = api.group(); g.style.display = 'none';
    var hp = function (v) { return v + ' hPa'; };
    var q0 = sl('pl', '왼쪽 바닥 기압', 990, 1020, 1, 1000, hp, function (v) { st.p0[0] = v; }, g), q1 = sl('pr', '오른쪽 바닥 기압', 990, 1020, 1, 1000, hp, function (v) { st.p0[1] = v; }, g);

    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, L = 40, Rr = w - (sm ? 62 : 90), T = sm ? 40 : 22, B = h - 30;
      var Y = function (z) { return B - (B - T) * z / 12; }, cw = (Rr - L) * (sm ? 0.33 : 0.3), C = [L + (sm ? 8 : 30), Rr - cw - (sm ? 8 : 30)];
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function tx(s, x, y, col, al, bd, sz) { ctx.font = (bd ? '600 ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = col || t.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, col, lw, d) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      ctx.fillStyle = t.figPanel; ctx.fillRect(L, T, Rr - L, B - T);
      var i, z; for (z = 0; z <= 12; z += 2) { ln(L, Y(z), Rr, Y(z), t.figLine, 0.5); tx(String(z), L - 6, Y(z), t.figInk, 'right', false, 11); }
      tx('높이 (km)', 4, 9, t.figInk, 'left', true, 12);
      for (i = 0; i < 2; i++) {
        var same = st.T[0] === st.T[1], warm = st.T[i] > st.T[1 - i];
        ctx.fillStyle = same ? t.figSoftGreen : warm ? t.figSoftRed : t.figSoftBlue; ctx.fillRect(C[i], T, cw, B - T);
        ctx.strokeStyle = same ? t.figGreen : warm ? t.figRed : t.figBlue; ctx.lineWidth = 1.5; ctx.strokeRect(C[i], T, cw, B - T);
        tx((same ? '' : warm ? '따뜻한 기둥 ' : '찬 기둥 ') + st.T[i] + ' K', C[i] + cw / 2, T - 11, t.figInk, 'center', true, 12);
        tx('바닥 ' + st.p0[i] + ' hPa', C[i] + cw / 2, B + 15, t.figInk, 'center', false, 12);
      }
      P.forEach(function (p) {
        var y0 = Y(zOf(0, p)), y1 = Y(zOf(1, p));
        ln(C[0], y0, C[0] + cw, y0, t.figInk, 2.6); ln(C[1], y1, C[1] + cw, y1, t.figInk, 2.6); ln(C[0] + cw, y0, C[1], y1, t.figInk, 1.5);
        ln(C[1] + cw, y1, Rr + 2, y1, t.figMuted, 1, [2, 3]); tx(p + ' hPa', Rr + 5, y1, t.figInk, 'left', true, 12);
      });
      ln(L, B, Rr, B, t.figInk, 3);
      var yz = Y(st.z); ln(L, yz, Rr, yz, t.figViolet, 2, [6, 4]);
      for (i = 0; i < 2; i++) {
        var s = pOf(i, st.z).toFixed(0) + ' hPa'; ctx.font = '600 13px ' + t.fontBody; var tw = ctx.measureText(s).width + 12, x = C[i] + cw / 2;
        ctx.fillStyle = t.figPanel; ctx.fillRect(x - tw / 2, yz - 10, tw, 20); ctx.strokeStyle = t.figViolet; ctx.lineWidth = 1.3; ctx.strokeRect(x - tw / 2, yz - 10, tw, 20); tx(s, x, yz, t.figInk, 'center', true, 13);
      }
      rH.set(H(0).toFixed(2) + ' / ' + H(1).toFixed(2) + ' km');
      P.forEach(function (p, k) { rS[k].set(zOf(0, p).toFixed(2) + ' / ' + zOf(1, p).toFixed(2) + ' km'); });
      var a = pOf(0, st.z), c = pOf(1, st.z), d = Math.abs(a - c);
      rP.set(a.toFixed(0) + ' / ' + c.toFixed(0) + ' hPa');
      rD.set(d < 0.05 ? '없다' : mi(d.toFixed(1)) + ' hPa, ' + (a > c ? '왼쪽' : '오른쪽') + '이 높다');
    }
    api.onResize(draw); draw();
  }
});
