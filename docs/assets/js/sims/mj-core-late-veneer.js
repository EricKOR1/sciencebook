/* 지구화학 1 ⑨: 금속–규산염 평형(탐구 활동 B 의 D 표를 로그 보간)과 후기 덧붙임으로 맨틀의 Ni·Co·Ir 를 셈한다 */
Sims.register('mj-core-late-veneer', {
  title: '핵이 가져간 것, 나중에 온 것',
  caption: '「압력만 올리기」를 누르면 니켈과 코발트가 실제 값에 다가가지만 이리듐은 멀다. 「덧붙임만 넣기」를 누르면 거꾸로 이리듐만 맞는다. 두 설명이 서로 다른 원소를 맡는 것을 슬라이더로도 확인해 보자. '
    + '셈은 C(맨틀) = C(지구)/[(1 − x) + xD] + (덧붙인 비) × C(CI) 이다. 핵 전체가 맨틀 전체와 한 압력에서 한 번에 평형에 이르고, 지구 전체의 농도는 핵의 크기와 관계없이 일정하며, 덧붙은 물질은 CI 와 같다고 놓았다. 분배 계수는 실험의 경향을 본떠 만든 교재용 값을 압력에 대해 로그로 이은 것이다.',
  init: function (api) {
    var ID = 'mj-core-late-veneer';
    var E = [   // 농도는 모두 ppm
      { n: 'Ni', e: 18300, a: 1960, c: 10500, L: [3.50, 2.85, 2.40, 2.05, 1.75, 1.50, 1.30] },
      { n: 'Co', e: 870, a: 105, c: 500, L: [2.50, 2.20, 1.95, 1.75, 1.55, 1.40, 1.25] },
      { n: 'Ir', e: 0.850, a: 0.0032, c: 0.455, L: [7.0, 6.5, 6.1, 5.7, 5.4, 5.1, 4.9] }];
    var P = 10, x = 0.32, v = 0;   // GPa, 핵의 질량 분율, 덧붙인 비(%)
    function logD(e, p) { var i = Math.min(5, Math.floor(p / 10)), t = p / 10 - i; return e.L[i] * (1 - t) + e.L[i + 1] * t; }
    function calc(e) { var D = Math.pow(10, logD(e, P)), q = e.e / ((1 - x) + x * D), w = v / 100 * e.c; return { D: D, q: q, w: w, t: q + w, r: (q + w) / e.a }; }
    function sg(z, n) { if (!z) return '0'; n = n || 2; var k = Math.floor(Math.log10(Math.abs(+z.toPrecision(n)))); return (+z.toPrecision(n)).toFixed(Math.max(0, n - 1 - k)); }
    function amt(e, z, n) { return e.n === 'Ir' ? (z * 1000 < 0.001 && z > 0 ? (z * 1e6).toPrecision(2) + ' ppt' : sg(z * 1000, n) + ' ppb') : sg(z, n || 3) + ' ppm'; }
    function word(r) { return r >= 0.8 && r <= 1.25 ? '실제와 비슷하다' : r < 1 ? '실제의 ' + (r < 0.1 ? '약 ' + sg(1 / r) + '분의 1' : sg(r) + '배') : '실제의 ' + sg(r) + '배'; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.15 : 0.55; }, label: '맨틀의 니켈, 코발트, 이리듐 농도를 나타낸 로그 막대와 실제 값의 가로 점선' }), ctx = cv.ctx;
    var R = E.map(function (e) { return api.readout(e.n + ' '); });
    var g = api.group(), lock = false;
    function set(p, xc, f) { lock = true; sP.set(p); sX.set(xc); sV.set(f); lock = false; P = p; x = xc; v = f; draw(); }
    api.button('압력만 올리기', function () { set(50, 0.32, 0); }, { parent: g });
    api.button('덧붙임만 넣기', function () { set(0, 0.32, 0.7); }, { parent: g });
    api.button('둘 다', function () { set(50, 0.32, 0.7); }, { parent: g });
    api.button('처음 값으로', function () { set(10, 0.32, 0); }, { parent: g });
    var sP = api.slider({ id: ID + '-p', label: '마지막 평형의 압력', min: 0, max: 60, step: 1, value: P, format: function (z) { return (+z).toFixed(0) + ' GPa'; }, onInput: function (z) { P = +z; if (!lock) draw(); } });
    var sX = api.slider({ id: ID + '-x', label: '핵의 질량 분율 x', min: 0.10, max: 0.40, step: 0.01, value: x, format: function (z) { return (+z).toFixed(2); }, onInput: function (z) { x = +z; if (!lock) draw(); } });
    var sV = api.slider({ id: ID + '-v', label: '후기 덧붙임(맨틀 질량에 견준 비)', min: 0, max: 2, step: 0.05, value: v, format: function (z) { return (+z).toFixed(2) + ' %'; }, onInput: function (z) { v = +z; if (!lock) draw(); } });
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, x0 = sm ? 46 : 70, x1 = w - 10, y0 = 52, y1 = h - (sm ? 74 : 58), lo = -7, hi = 5;
      function Y(c) { return y1 - (Math.max(lo, Math.log10(c)) - lo) / (hi - lo) * (y1 - y0); }
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle';
      function lab(s, a, b, al, c, bold, z, halo) { ctx.font = (bold ? 'bold ' : '') + (z || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; if (halo) { ctx.strokeStyle = halo; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeText(s, a, b); } ctx.fillStyle = c || T.figInk; ctx.fillText(s, a, b); }
      function ln(a, b, c, d, col, lw, da) { ctx.strokeStyle = col; ctx.lineWidth = lw || 1; ctx.setLineDash(da || []); ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); ctx.setLineDash([]); }
      ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      var NM = { '-6': '1 ppt', '-3': '1 ppb', '0': '1 ppm', '3': '1000', '5': '' };
      for (var k = lo; k <= hi; k++) { ln(x0, Y(Math.pow(10, k)), x1, Y(Math.pow(10, k)), T.figLine, k % 3 === 0 ? 1 : 0.5); if (NM[k]) lab(NM[k], x0 - 5, Y(Math.pow(10, k)), 'right', T.figMuted, false, 11); }
      lab('맨틀의 농도 (로그 눈금, 한 칸이 10배)', 4, 12, 'left', null, true);
      lab('가로 점선: 실제 맨틀' + (sm ? '' : '    아래 막대: 평형에서 남은 몫    위에 덧댄 빗금: 나중에 덧붙은 몫'), 4, 32, 'left', T.figMuted, false, 11.5);
      var cw = (x1 - x0) / 3, bw = Math.min(90, cw * (sm ? 0.8 : 0.42));
      E.forEach(function (e, i) {
        var c = calc(e), cx = x0 + cw * (i + 0.5), xl = cx - bw / 2, yt = Y(c.t), yq = Y(c.q), j;
        ctx.fillStyle = T.figSoftBlue; ctx.fillRect(xl, yq, bw, y1 - yq);
        if (c.w > 0 && yq - yt > 0.5) {
          ctx.save(); ctx.beginPath(); ctx.rect(xl, yt, bw, yq - yt); ctx.clip(); ctx.fillStyle = T.figSoftAmber; ctx.fillRect(xl, yt, bw, yq - yt);
          for (j = -h; j < bw + h; j += 9) ln(xl + j, yq, xl + j + (yq - yt), yt, T.figAmber, 1.6); ctx.restore(); ln(xl, yq, xl + bw, yq, T.figInk, 1);
        }
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.strokeRect(xl, yt, bw, y1 - yt);
        var ya = Y(e.a); ln(cx - cw * 0.47, ya, cx + cw * 0.47, ya, T.figRed, 2.2, [6, 4]);
        var up = yt < ya, yy = up ? yt - 10 : yt + 13; if (!up && yt - ya > 26) yy = yt - 10;
        lab(amt(e, c.t), cx, yy, 'center', null, true, sm ? 11 : 13, yy < yt ? T.figPanel : c.w > 0 && yy < yq ? T.figSoftAmber : T.figSoftBlue);
        lab('실제 ' + amt(e, e.a), cx, up ? (ya + 13 > y1 - 6 ? ya - 10 : ya + 13) : ya - 11, 'center', T.figRed, true, sm ? 11 : 12, up ? (ya < yq ? T.figSoftAmber : T.figSoftBlue) : null);
        lab(e.n, cx, y1 + 15, 'center', null, true, 15);
        lab(sm ? 'D = ' + D10(c.D) : 'D_ms = ' + D10(c.D), cx, y1 + 34, 'center', T.figMuted, false, 11.5);
        R[i].set(amt(e, c.t) + ' — ' + word(c.r));
      });
      if (sm) { lab('아래: 평형에서 남은 몫', 4, h - 24, 'left', T.figMuted, false, 11); lab('위의 빗금: 나중에 덧붙은 몫', 4, h - 9, 'left', T.figMuted, false, 11); }
    }
    function D10(D) { return D < 9950 ? sg(D) : sg(D / 10000) + '만'; }
    draw(); api.onResize(draw);
  }
});
