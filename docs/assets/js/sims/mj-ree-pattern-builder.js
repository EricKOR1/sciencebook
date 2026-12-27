/* 지구화학 3 ⑦: 희토류 유형 만들기 — 모드 용융(배치·분별)과 사장석의 분별 결정 */
(function () {
  'use strict';
  var EL = ['La', 'Ce', 'Nd', 'Sm', 'Eu', 'Gd', 'Dy', 'Er', 'Yb'], Z = [57, 58, 60, 62, 63, 64, 66, 68, 70];
  var CI = [0.237, 0.613, 0.457, 0.148, 0.0563, 0.199, 0.246, 0.160, 0.161], PM = [0.648, 1.675, 1.25, 0.406, 0.154, 0.544, 0.674, 0.438, 0.441];
  var D = { ol: [0.0003, 0.0005, 0.001, 0.001, 0.001, 0.002, 0.005, 0.01, 0.03], opx: [0.002, 0.003, 0.007, 0.01, 0.015, 0.02, 0.04, 0.06, 0.09],
    cpx: [0.05, 0.09, 0.2, 0.3, 0.35, 0.4, 0.45, 0.45, 0.45], pl: [0.2, 0.12, 0.1, 0.07, 0.4, 0.06, 0.05, 0.04, 0.03], gt: [0.005, 0.01, 0.06, 0.25, 0.5, 0.9, 2.5, 4.5, 6] };
  function bulk(g) { return EL.map(function (_, i) { return (0.68 - g) * D.ol[i] + 0.20 * D.opx[i] + 0.12 * D.cpx[i] + g * D.gt[i]; }); }
  function pattern(g, F, frac, Fx) {
    return bulk(g).map(function (d, i) { var c = frac ? (1 - Math.pow(1 - F, 1 / d)) / F : 1 / (d + F * (1 - d)); return PM[i] / CI[i] * c * Math.pow(Fx, D.pl[i] - 1); });
  }
  function ratios(p) { return { lay: p[0] / p[8], gdy: p[5] / p[8], eu: p[4] / Math.sqrt(p[3] * p[5]) }; }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { bulk: bulk, pattern: pattern, ratios: ratios }; return; }

  Sims.register('mj-ree-pattern-builder', {
    title: '희토류 유형 만들기 — 석류석, 용융 분율, 사장석이 남기는 무늬',
    caption: '원시 맨틀 조성의 근원을 녹여 얻은 액체의 콘드라이트 규격화 희토류 유형이다. 석류석의 몫을 늘리면 무거운 쪽 끝이 내려가고, 용융 분율을 줄이면 가벼운 쪽이 솟는다. 그 액체에서 사장석을 빼면 유로퓸만 골이 된다. 「지금 유형 남겨 두기」로 한 유형을 점선으로 붙잡아 두고 하나씩 바꾸며 견준다. 광물이 제 비율대로 녹고(모드 용융) 분배 계수가 일정하며 사장석만 정출한다고 본 단순한 모형이다. 분배 계수·근원·규격화 값은 본문의 표를 그대로 쓴다. 사방 휘석 0.20, 단사 휘석 0.12 는 고정이고 나머지는 감람석이다. 석류석을 0 으로 두어도 본문 표의 첨정석 쪽과는 휘석의 비율이 달라 값이 조금 다르다.',
    init: function (api) {
      var ID = 'mj-ree-pattern-builder-', FL = [0.01, 0.012, 0.015, 0.02, 0.025, 0.03, 0.035, 0.04, 0.05, 0.06, 0.07, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3], st = { g: 0.04, F: 0.1, frac: false, Fx: 1 }, keep = null;
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.05 : 0.56; }, label: '가로축은 La 에서 Yb 까지의 희토류, 세로축은 콘드라이트에 대한 농도비(로그)인 희토류 유형' }), ctx = cv.ctx;
      var o1 = api.readout('(La/Yb)N '), o2 = api.readout('(Gd/Yb)N '), o3 = api.readout('Eu/Eu* '), o4 = api.readout('D̄(La) / D̄(Yb) '), o5 = api.readout('감람석의 몫 ');
      function sl(o) { var s = api.slider(o), f = o.format; function a() { s.input.setAttribute('aria-valuetext', f(s.value)); } s.input.addEventListener('input', a); a(); return s; }
      var sg = sl({ id: ID + 'g', label: '근원의 석류석 몫', min: 0, max: 0.12, step: 0.005, value: st.g, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.g = v; draw(); } });
      var sF = sl({ id: ID + 'f', label: '용융 분율 F', min: 0, max: FL.length - 1, step: 1, value: FL.indexOf(0.1), format: function (i) { return FL[i].toFixed(3).replace(/0$/, ''); }, onInput: function (i) { st.F = FL[i]; draw(); } });
      var sx = sl({ id: ID + 'fx', label: '사장석이 빠진 뒤 남은 액체 Fx (오른쪽으로 갈수록 졸아든다)', min: 0, max: 0.7, step: 0.05, value: 0, format: function (v) { return (1 - v).toFixed(2); }, onInput: function (v) { st.Fx = +(1 - v).toFixed(2); draw(); } });
      var g1 = api.group(), b1 = api.button('배치 용융의 액체', function () { mode(false); }, { toggle: true, pressed: true, parent: g1 }), b2 = api.button('분별 용융의 모인 액체', function () { mode(true); }, { toggle: true, pressed: false, parent: g1 });
      var g2 = api.group(), kb = api.button('지금 유형 남겨 두기', function () { keep = keep ? null : cur(); kb.setAttribute('aria-pressed', keep ? 'true' : 'false'); draw(); }, { toggle: true, pressed: false, parent: g2 });
      api.button('처음 상태', function () { keep = null; kb.setAttribute('aria-pressed', 'false'); sg.set(0.04); sF.set(FL.indexOf(0.1)); sx.set(0); mode(false); }, { parent: g2 });
      function mode(f) { st.frac = f; b1.setAttribute('aria-pressed', f ? 'false' : 'true'); b2.setAttribute('aria-pressed', f ? 'true' : 'false'); draw(); }
      function cur() { return pattern(st.g, st.F, st.frac, st.Fx); }

      function draw() {
        var p = cur(), q = ratios(p), d = bulk(st.g); o1.set(q.lay.toFixed(1)); o2.set(q.gdy.toFixed(1)); o3.set(q.eu.toFixed(2)); o4.set(d[0].toFixed(4) + ' / ' + d[8].toFixed(3)); o5.set((0.68 - st.g).toFixed(3));
        var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560; ctx.clearRect(0, 0, w, h); ctx.lineJoin = 'round';
        var L = small ? 40 : 58, R = w - 12, top = 28, bot = h - 44, hi = Math.max.apply(null, p.concat(keep || [])) > 300 ? 1000 : 300;
        var X = function (z) { return L + (z - 56.3) / 14.6 * (R - L); }, Y = function (v) { return bot - Math.log(v) / Math.log(hi) * (bot - top); }, k, i;
        ctx.fillStyle = T.figPanel; ctx.fillRect(L, top, R - L, bot - top); ctx.font = '12px ' + T.fontBody; ctx.lineWidth = 1;
        [1, 10, 100, 1000].forEach(function (e) { if (e > hi) return; ctx.strokeStyle = T.rule; seg(L, Y(e), R, Y(e)); lab(e); ctx.strokeStyle = T.figLine; for (k = 2; k < 10; k++) if (e * k <= hi) seg(L, Y(e * k), L + 4, Y(e * k)); }); if (hi === 300) lab(300);
        function lab(e) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText(String(e), L - 5, Y(e) + 4); }
        ctx.textAlign = 'center'; EL.forEach(function (n, j) { ctx.strokeStyle = T.rule; seg(X(Z[j]), top, X(Z[j]), bot); ctx.fillStyle = T.figInk; ctx.fillText(n, X(Z[j]), bot + 16); });
        ctx.fillText('희토류 원소 (원자 번호 간격대로)', (L + R) / 2, bot + 34); ctx.textAlign = 'left'; ctx.fillText('시료/콘드라이트 (로그)', small ? 4 : L, 16);
        var src = PM.map(function (v, j) { return v / CI[j]; }); ctx.setLineDash([9, 5]); line(src, T.figMuted, 1.6); ctx.setLineDash([]); tag('근원 (원시 맨틀, 약 2.7)', L + 8, Y(2.73) + 17, 'left');
        if (keep) { ctx.setLineDash([2, 4]); line(keep, T.figInk, 2); ctx.setLineDash([]); keep.forEach(function (v, j) { pt(X(Z[j]), Y(v), 3.5, T.figPanel, T.figInk); }); tag('남겨 둔 유형 (점선)', R - 8, top + 34, 'right'); }
        line(p, T.figBlue, 3); p.forEach(function (v, j) { pt(X(Z[j]), Y(v), 5, T.figBlue, T.figPanel); });
        tag('지금 액체 (굵은 실선)', R - 8, top + 16, 'right');
        if (st.Fx < 1) { var es = Math.sqrt(p[3] * p[5]), x = X(63); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(62), Y(p[3])); ctx.lineTo(X(64), Y(p[5])); ctx.stroke(); ctx.setLineDash([]); pt(x, Y(es), 4.5, T.figPanel, T.figRed); tag('Eu*', x, Y(es) - 10, 'center'); }
        function line(a, c, lw) { ctx.beginPath(); a.forEach(function (v, j) { if (j) ctx.lineTo(X(Z[j]), Y(v)); else ctx.moveTo(X(Z[j]), Y(v)); }); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke(); }
        function pt(x, y, r, f, s) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = s; ctx.lineWidth = 1.8; ctx.stroke(); }
        function tag(s, x, y, al) { ctx.textAlign = al; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = T.figInk; ctx.fillText(s, x, y); }
      }
      function seg(a, b, c, d) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
      api.onResize(draw); draw();
    },
  });
})();
