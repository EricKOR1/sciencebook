/* 전자기학 1 정전기학: 1차원 푸아송 방정식 탐색기 — p-n 접합 공핍층의 ρ(x), E(x), V(x) */
Sims.register('mj-pn-junction', {
  title: 'p-n 접합의 푸아송 방정식 — 도핑과 역방향 전압이 공핍층을 바꾼다',
  caption: '받개 농도 N_A, 주개 농도 N_D(로그 슬라이더), 역방향 전압 V_R, 반도체를 바꾸어 보자. 위에서부터 전하 밀도 ρ(x), 전기장 E(x), 전위 V(x)이며, E는 ρ를 x = −x_p부터 적분한 것(dE/dx = ρ/ε), V는 E를 한 번 더 적분한 것(dV/dx = −E)이다. 한쪽 도핑을 훨씬 진하게 하면 공핍층이 연한 쪽으로 쏠리고(두 직사각형의 넓이는 늘 같다), V_R을 키우면 폭 W가 √(V_bi + V_R)에 비례해 넓어진다. 가로 눈금은 공핍층이 넘칠 때만 한 단계씩 바뀐다. 공핍 근사(공핍층 안은 이온화된 불순물만, 밖은 E = 0)를 쓰고, 내장 전위 V_bi는 도핑과 관계없이 0.70 V로 고정했다. 상온의 완전 이온화를 가정한다.',
  init: function (api) {
    var QE = 1.602e-19, E0 = 8.854e-12, VBI = 0.70;
    var MATS = [{ name: '규소 11.7', er: 11.7 }, { name: '저마늄 16.0', er: 16.0 }, { name: '갈륨 비소 12.9', er: 12.9 }];
    var st = { lna: 22, lnd: 22, vr: 0, mat: 0 };
    var LADDER = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50];   // 반폭(μm)

    function calc() {
      var NA = Math.pow(10, st.lna), ND = Math.pow(10, st.lnd), eps = MATS[st.mat].er * E0, Vt = VBI + st.vr;
      var W = Math.sqrt(2 * eps * Vt / QE * (NA + ND) / (NA * ND));
      var xn = NA / (NA + ND) * W, xp = ND / (NA + ND) * W;
      var Em = QE * NA * xp / eps;
      return { NA: NA, ND: ND, eps: eps, Vt: Vt, W: W, xn: xn, xp: xp, Em: Em };
    }
    function E(c, x) {
      if (x > -c.xp && x <= 0) return -QE * c.NA / c.eps * (x + c.xp);
      if (x > 0 && x < c.xn) return -QE * c.ND / c.eps * (c.xn - x);
      return 0;
    }
    function V(c, x) {
      if (x <= -c.xp) return 0;
      if (x <= 0) return QE * c.NA / (2 * c.eps) * (x + c.xp) * (x + c.xp);
      if (x < c.xn) return c.Vt - QE * c.ND / (2 * c.eps) * (c.xn - x) * (c.xn - x);
      return c.Vt;
    }
    var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
    function sci(v, d) {
      if (v === 0) return '0';
      var neg = v < 0; v = Math.abs(v);
      var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
      if (+m.toFixed(d) >= 10) { m /= 10; e += 1; }
      var s = m.toFixed(d) + '×10' + String(e).split('').map(function (ch) { return SUP[ch]; }).join('');
      return (neg ? '−' : '') + s;
    }
    function len(m) {   // 길이를 μm 또는 nm로
      var u = m * 1e6;
      return u >= 1 ? u.toFixed(u >= 10 ? 1 : 2) + ' μm' : (u * 1000).toFixed(u * 1000 >= 100 ? 0 : 1) + ' nm';
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.66; }, label: '위에서부터 전하 밀도, 전기장, 전위 그래프. 가로축은 위치 x' });
    var ctx = cv.ctx;
    var rW = api.readout('공핍층 폭 W '), rXP = api.readout('x_p '), rXN = api.readout('x_n '), rEm = api.readout('최대 전기장 |E|max ');
    var half = 0.5;   // 현재 가로 반폭(μm)

    function htext(T, s, x, y) { ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = T.figPaper; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); ctx.restore(); ctx.fillText(s, x, y); }
    function draw() {
      var T = api.tokens(), c = calc(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var need = 1.15 * Math.max(c.xp, c.xn) * 1e6;
      for (var i = 0; i < LADDER.length; i++) { if (LADDER[i] >= need) { half = LADDER[i]; break; } }
      var L = w < 560 ? 50 : 64, R = 12, top = 18, bot = 40, gap = 16;
      var ph = (h - top - bot - 2 * gap) / 3;
      var X = function (xm) { return L + (xm * 1e6 + half) / (2 * half) * (w - L - R); };
      var panels = [{ y: top }, { y: top + ph + gap }, { y: top + 2 * (ph + gap) }];
      ctx.font = '11px ' + T.fontBody;
      // 공통 바탕: 공핍층 음영, 접합면
      panels.forEach(function (p) {
        ctx.fillStyle = T.figPanel; ctx.fillRect(L, p.y, w - L - R, ph);
        ctx.fillStyle = T.figSoftAmber; ctx.globalAlpha = 0.6; ctx.fillRect(X(-c.xp), p.y, X(c.xn) - X(-c.xp), ph); ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(X(0), p.y); ctx.lineTo(X(0), p.y + ph); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = T.figLine; ctx.strokeRect(L, p.y, w - L - R, ph);
      });
      function ylab(p, s) { ctx.save(); ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.translate(14, p.y + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText(s, 0, 0); ctx.restore(); }
      // ── ρ(x)
      var p = panels[0], rA = QE * c.NA, rD = QE * c.ND, rm = Math.max(rA, rD);
      var y0 = p.y + ph / 2, sc = (ph / 2 - 22) / rm;   // 위아래 이름표가 직사각형 테두리와 겹치지 않게 여백
      ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(L, y0); ctx.lineTo(w - R, y0); ctx.stroke();
      ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2;
      ctx.fillRect(X(-c.xp), y0, X(0) - X(-c.xp), rA * sc); ctx.strokeRect(X(-c.xp), y0, X(0) - X(-c.xp), rA * sc);
      ctx.fillStyle = T.figSoftRed; ctx.strokeStyle = T.figRed;
      ctx.fillRect(X(0), y0 - rD * sc, X(c.xn) - X(0), rD * sc); ctx.strokeRect(X(0), y0 - rD * sc, X(c.xn) - X(0), rD * sc);
      ctx.font = '600 12px ' + T.fontBody;
      ctx.fillStyle = T.figBlue; ctx.textAlign = 'right'; htext(T, '−eN_A = ' + sci(-rA, 2) + ' C/m³', X(0) - 6, p.y + ph - 6);
      ctx.fillStyle = T.figRed; ctx.textAlign = 'left'; htext(T, '+eN_D = ' + sci(rD, 2) + ' C/m³', X(0) + 6, p.y + 14);
      ctx.fillStyle = T.figInk; ctx.font = '600 14px ' + T.fontBody;
      ctx.textAlign = 'left'; ctx.fillText('p형', L + 6, p.y + 18); ctx.textAlign = 'right'; ctx.fillText('n형', w - R - 6, p.y + ph - 8);
      ylab(p, 'ρ(x)');
      // ── E(x)
      p = panels[1]; var ytop = p.y + 10, ybot = p.y + ph - 8;
      var EY = function (e) { return ytop + (-e) / c.Em * (ybot - ytop); };
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, EY(0)); ctx.lineTo(w - R, EY(0)); ctx.stroke();
      var N = 400, xm0 = -half * 1e-6, dx = 2 * half * 1e-6 / N;
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.6; ctx.beginPath();
      var pts = [];
      for (i = 0; i <= N; i++) pts.push(xm0 + i * dx);
      pts.push(-c.xp, 0, c.xn); pts.sort(function (a, b) { return a - b; });
      pts.forEach(function (xx, k) { var yy = xx === 0 ? EY(-c.Em) : EY(E(c, xx)); if (k) ctx.lineTo(X(xx), yy); else ctx.moveTo(X(xx), yy); });
      ctx.stroke();
      ctx.fillStyle = T.figViolet; ctx.beginPath(); ctx.arc(X(0), EY(-c.Em), 4, 0, 7); ctx.fill();
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = X(0) > w * 0.6 ? 'right' : 'left';
      htext(T, 'E(0) = ' + sci(-c.Em, 2) + ' V/m', X(0) + (X(0) > w * 0.6 ? -8 : 8), EY(-c.Em) - 4);
      ylab(p, 'E(x)');
      // ── V(x)
      p = panels[2]; ytop = p.y + 14; ybot = p.y + ph - 8;
      var VY = function (v) { return ybot - v / c.Vt * (ybot - ytop); };
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2.6; ctx.beginPath();
      pts.forEach(function (xx, k) { if (k) ctx.lineTo(X(xx), VY(V(c, xx))); else ctx.moveTo(X(xx), VY(V(c, xx))); });
      ctx.stroke();
      ctx.fillStyle = T.figGreen; ctx.font = '600 12px ' + T.fontBody;
      ctx.textAlign = 'left'; ctx.fillText('0 V', L + 6, VY(0) - 6);
      ctx.textAlign = 'right'; ctx.fillText((c.Vt).toFixed(2) + ' V = V_bi + V_R', w - R - 6, VY(c.Vt) + 16);
      ylab(p, 'V(x)');
      // 가로축 눈금
      var yb = p.y + ph;
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
      [-1, -0.5, 0, 0.5, 1].forEach(function (k) {
        var v = k * half, Xp = X(v * 1e-6);
        ctx.beginPath(); ctx.moveTo(Xp, yb); ctx.lineTo(Xp, yb + 4); ctx.stroke();
        var s = Math.abs(v) < 1e-12 ? '0' : (v < 0 ? '−' : '') + String(+Math.abs(v).toPrecision(3));
        ctx.fillText(s, Xp, yb + 16);
      });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('x (μm)', L + (w - L - R) / 2, yb + 33);
      rW.set(len(c.W)); rXP.set(len(c.xp)); rXN.set(len(c.xn)); rEm.set(sci(c.Em, 2) + ' V/m');
    }

    var fmtN = function (v) { return sci(Math.pow(10, v), 1) + ' m⁻³'; };
    var sA = api.slider({ id: 'mj-pn-junction-na', label: '받개 농도 N_A', min: 20, max: 24, step: 0.05, value: st.lna, format: fmtN, onInput: function (v) { st.lna = v; draw(); } });
    var sD = api.slider({ id: 'mj-pn-junction-nd', label: '주개 농도 N_D', min: 20, max: 24, step: 0.05, value: st.lnd, format: fmtN, onInput: function (v) { st.lnd = v; draw(); } });
    var sV = api.slider({ id: 'mj-pn-junction-vr', label: '역방향 전압 V_R', min: 0, max: 10, step: 0.05, value: 0, format: function (v) { return v.toFixed(2) + ' V'; }, onInput: function (v) { st.vr = v; draw(); } });
    var g = api.group();
    var mb = MATS.map(function (m, i) {
      return api.button(m.name, function () { st.mat = i; mb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: i === 0, parent: g });
    });
    api.button('예제 11 조건', function () { st.mat = 0; mb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === 0 ? 'true' : 'false'); }); sA.set(22); sD.set(22); sV.set(0); }, { parent: g });
    api.onResize(draw);
    draw();
    window.__mjPN = { st: st, calc: calc, sA: sA, sD: sD, sV: sV };
  },
});
