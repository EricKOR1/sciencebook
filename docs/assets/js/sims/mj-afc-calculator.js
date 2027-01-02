/* 지구화학 3 ⑥: 동화–분별 결정(AFC) 계산기 — 드파올로의 식과 레일리 식 */
(function () {
  'use strict';
  /* C_l/C_0. 1−F^(−z) 를 z 로 나눈 값은 expm1 로 셈해 D = 1−r (z = 0) 근처에서도 깨지지 않는다. z → 0 이면 ln F */
  function afc(F, r, D, ca) {
    var L = Math.log(F), z = (r + D - 1) / (r - 1), g = Math.abs(z) < 1e-12 ? L : -Math.expm1(-z * L) / z;
    return Math.exp(-z * L) + r / (r - 1) * ca * g;
  }
  function floorOf(r, D, ca) { return r > 0 && r + D - 1 > 1e-9 ? r * ca / (r + D - 1) : null; }
  function mass(F, r) { return { a: r * (1 - F) / (1 - r), c: (1 - F) / (1 - r) }; }
  function nice(a, b) {
    var m = [1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 2, 2.2, 2.5, 2.8, 3, 3.5, 4, 4.5, 5, 5.5, 6, 7, 8, 9], o = [], e, i, v;
    for (e = -4; e < 3; e++) for (i = 0; i < m.length; i++) { v = +(m[i] * Math.pow(10, e)).toPrecision(3); if (v >= a && v <= b) o.push(v); }
    return o;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { afc: afc, floorOf: floorOf, mass: mass, nice: nice }; return; }

  Sims.register('mj-afc-calculator', {
    title: '동화–분별 결정 계산기 — 모암을 먹으며 졸아드는 마그마',
    caption: '굵은 실선은 모암을 동화하며 결정화할 때(AFC), 점선은 분별 결정만 일어날 때의 액체 농도다. 먼저 동화 속도/결정화 속도의 비 r 을 0 으로 내려 두 선이 겹치는 것을 보고, 다시 올려 어느 쪽으로 벌어지는지 본다. 적합 원소는 0 으로 떨어지지 않고 일정한 값(본문의 「바닥」)에 다가가며, 모암이 아주 짙으면 그 값이 처음 농도보다 높을 수도 있다. 아래 막대는 질량 수지로, 같은 F 까지 졸아도 동화한 만큼 결정이 더 나온다. D̄ 와 r 이 끝까지 일정하고, 액체는 늘 고르게 섞이며, 나온 결정은 다시 반응하지 않는다고 본 모형이다. 실제로 r 을 얼마까지 올릴 수 있는지는 열 수지가 정하며, r = 1 은 F 가 줄지 않는 경우라 여기서는 다루지 않는다.',
    init: function (api) {
      var ID = 'mj-afc-calculator-', DL = nice(0.001, 10), CL = nice(0.01, 50), st = { r: 0.2, D: 2, ca: 0.5, F: 0.5 }, exact = null;
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.3 : 0.66; }, label: '위 칸은 남은 액체의 몫 F 에 대한 액체의 농도비(로그), 아래 칸은 들어온 질량과 나간 질량의 막대' }), ctx = cv.ctx;
      var o1 = api.readout('AFC 의 농도비 Cl/C0 '), o2 = api.readout('분별 결정만 '), o3 = api.readout('동화량 Ma/M0 '), o4 = api.readout('결정화량 Mc/M0 '), o5 = api.readout('F 가 0 에 가까울 때 ');
      function sig(v) { if (v >= 1000) return v.toFixed(0); if (v >= 0.001) return v.toPrecision(3).replace(/e.*/, ''); var e = Math.floor(Math.log10(v)), m = (v / Math.pow(10, e)).toFixed(1); if (m === '10.0') { m = '1.0'; e++; } return '약 ' + m + '×10' + String(e).split('').map(function (c) { return c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }).join(''); }
      function Dof(i) { return exact && exact.i === i ? exact.D : DL[i]; }
      function sl(o) { var s = api.slider(o), f = o.format; function a() { s.input.setAttribute('aria-valuetext', f(s.value)); } s.input.addEventListener('input', a); a(); return s; }
      var sr = sl({ id: ID + 'r', label: '동화 속도/결정화 속도 r', min: 0, max: 0.9, step: 0.01, value: st.r, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.r = v; draw(); } });
      var sD = sl({ id: ID + 'd', label: '전체 분배 계수 D̄', min: 0, max: DL.length - 1, step: 1, value: DL.indexOf(2), format: function (i) { return String(+Dof(i).toPrecision(3)); }, onInput: function (i) { st.D = Dof(i); draw(); } });
      var sC = sl({ id: ID + 'ca', label: '모암/처음 액체 농도비 Ca/C0', min: 0, max: CL.length - 1, step: 1, value: CL.indexOf(0.5), format: function (i) { return String(CL[i]); }, onInput: function (i) { st.ca = CL[i]; draw(); } });
      var sF = sl({ id: ID + 'f', label: '남은 액체 F (오른쪽으로 갈수록 졸아든다)', min: 0, max: 0.9, step: 0.01, value: 0.5, format: function (v) { return (1 - v).toFixed(2); }, onInput: function (v) { st.F = +(1 - v).toFixed(2); draw(); } });
      sD.input.addEventListener('pointerdown', function () { exact = null; }); sD.input.addEventListener('keydown', function () { exact = null; });
      var g = api.group();
      api.button('처음 상태', function () { exact = null; sr.set(0.2); sD.set(DL.indexOf(2)); sC.set(CL.indexOf(0.5)); sF.set(0.5); }, { parent: g });
      api.button('D̄ 를 1 − r 에 맞추기', function () { var d = +(1 - st.r).toFixed(2), b = 0; DL.forEach(function (v, i) { if (Math.abs(v - d) < Math.abs(DL[b] - d)) b = i; }); exact = { i: b, D: d }; sD.set(b); }, { parent: g });

      function draw() {
        var c = afc(st.F, st.r, st.D, st.ca), c0 = Math.pow(st.F, st.D - 1), m = mass(st.F, st.r), fl = floorOf(st.r, st.D, st.ca);
        o1.set(sig(c)); o2.set(sig(c0)); o3.set(m.a.toFixed(3)); o4.set(m.c.toFixed(3));
        o5.set(fl != null ? sig(fl) + ' 에 다가간다' : st.D > 1 ? '0 으로 간다 (동화 없음)' : st.r === 0 && st.D === 1 ? '변하지 않는다' : '끝없이 짙어진다');
        var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560; ctx.clearRect(0, 0, w, h); ctx.lineJoin = 'round';
        var L = small ? 44 : 62, R = w - (small ? 10 : 18), top = 26, bh = small ? 118 : 112, bot = h - bh - 44;
        var hi = 10, lo = 0.001, F, k, n = 240, A = [], B = [];
        for (k = 0; k <= n; k++) { F = 1 - 0.9 * k / n; A.push([F, afc(F, st.r, st.D, st.ca)]); B.push([F, Math.pow(F, st.D - 1)]); }
        A.concat(B).forEach(function (p) { while (p[1] > hi) hi *= 10; });
        var X = function (f) { return L + (1 - f) / 0.9 * (R - L); }, Y = function (v) { return bot - Math.log(v / lo) / Math.log(hi / lo) * (bot - top); };
        ctx.fillStyle = T.figPanel; ctx.fillRect(L, top, R - L, bot - top); ctx.font = '12px ' + T.fontBody; ctx.lineWidth = 1;
        for (var d = lo; d <= hi * 1.01; d *= 10) { ctx.strokeStyle = T.rule; seg(L, Y(d), R, Y(d)); ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText(String(+d.toPrecision(1)), L - 5, Y(d) + 4); ctx.strokeStyle = T.figLine; for (k = 2; k < 10 && d < hi * 0.99; k++) seg(L, Y(d * k), L + 4, Y(d * k)); }
        ctx.textAlign = 'center'; for (k = 0; k < 10; k++) { F = 1 - k / 10; ctx.strokeStyle = T.rule; seg(X(F), top, X(F), bot); ctx.fillStyle = T.figMuted; ctx.fillText(F.toFixed(1), X(F), bot + 15); }
        ctx.fillStyle = T.figInk; ctx.fillText('남은 액체의 몫 F (오른쪽으로 갈수록 결정화가 진행)', (L + R) / 2, bot + 32); ctx.textAlign = 'left'; ctx.fillText('액체의 농도 Cl/C0 (로그)', small ? 4 : L, 15);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1.2; seg(L, Y(1), R, Y(1));
        ctx.save(); ctx.beginPath(); ctx.rect(L, top, R - L, bot - top); ctx.clip();
        if (fl != null && fl >= lo && fl <= hi) { ctx.setLineDash([9, 5]); ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.8; seg(L, Y(fl), R, Y(fl)); ctx.setLineDash([]); }
        ctx.setLineDash([2, 4]); line(B, X, Y, T.figInk, 2); ctx.setLineDash([]); line(A, X, Y, T.figRed, 3);
        ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1.2; seg(X(st.F), top, X(st.F), bot); ctx.setLineDash([]); ctx.restore();
        dot(c0, T.figInk, 4.5); dot(c, T.figRed, 6);
        if (fl != null && fl >= lo && fl <= hi) { var up = Y(fl) - top > 24 && !(fl < 1 && Y(fl) - Y(1) < 18); tag('다가가는 값 ' + sig(fl), L + 8, Y(fl) + (up ? -7 : 15), 'left'); }
        // 선 이름표는 도표 위 오른쪽에 둔다(선끼리 가까울 때 글자가 선을 가리지 않게)
        ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figInk; ctx.fillText('분별 결정만', R, 15); var e1 = R - ctx.measureText('분별 결정만').width - 4;
        ctx.setLineDash([2, 4]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; seg(e1 - 24, 11, e1, 11); ctx.setLineDash([]);
        ctx.fillText('AFC', e1 - 34, 15); var e2 = e1 - 34 - ctx.measureText('AFC').width - 4; ctx.strokeStyle = T.figRed; ctx.lineWidth = 3; seg(e2 - 24, 11, e2, 11);
        if (st.r === 0) tag('두 선이 겹친다 (r = 0)', R - 8, st.D < 1 ? bot - 10 : top + 18, 'right');
        // 질량 막대
        var y1 = bot + 62, bw = small ? 20 : 20, x0 = L, tot = 1 + m.a, S = (R - L) / Math.max(1.5, tot); ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('질량 수지 (처음 액체 = 1)', small ? 4 : L, y1 - 8);
        bar(x0, y1, S, bw, T.figSoftBlue, T.figBlue); bar(x0 + S, y1, m.a * S, bw, T.figSoftAmber, T.figAmber);
        bar(x0, y1 + 42, st.F * S, bw, T.figSoftBlue, T.figBlue); bar(x0 + st.F * S, y1 + 42, m.c * S, bw, T.figSoftGreen, T.figGreen);
        ctx.fillStyle = T.figInk; ctx.fillText('들어온 것: 처음 액체 1 + 동화한 모암 ' + m.a.toFixed(3), x0, y1 + bw + 14); ctx.fillText('갈라진 것: 남은 액체 ' + st.F.toFixed(2) + ' + 결정 ' + m.c.toFixed(3), x0, y1 + 42 + bw + 14);

        function dot(v, col, r) { var o = v < lo; ctx.beginPath(); if (o) { ctx.moveTo(X(st.F) - r, bot - 11); ctx.lineTo(X(st.F) + r, bot - 11); ctx.lineTo(X(st.F), bot - 2); ctx.closePath(); } else ctx.arc(X(st.F), Y(v), r, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1.5; ctx.stroke(); }
        function tag(s, x, y, al) { ctx.font = '12px ' + T.fontBody; ctx.textAlign = al; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = T.figInk; ctx.fillText(s, x, y); }
        function bar(x, y, ww, hh, f, s) { if (ww < 0.5) return; ctx.fillStyle = f; ctx.fillRect(x, y, ww, hh); ctx.strokeStyle = s; ctx.lineWidth = 1.6; ctx.strokeRect(x, y, ww, hh); }
      }
      function seg(a, b, c, d) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
      function line(p, X, Y, c, lw) { ctx.beginPath(); p.forEach(function (q, i) { var y = Y(Math.max(q[1], 1e-6)); if (i) ctx.lineTo(X(q[0]), y); else ctx.moveTo(X(q[0]), y); }); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); }
      api.onResize(draw); draw();
    },
  });
})();
