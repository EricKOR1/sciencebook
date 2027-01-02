/* 퇴적·층서학 7 ⑨⑩: 노출과 침식의 두 얼굴
   겉면 농도 N(t) = P/k·(1 − e^(−k t)), k = λ + ρE/Λ. 깊이 z 의 농도는 (처음 핵종이 없고 E 가 일정하면) 정확히 N(t)·e^(−ρz/Λ).
   깊이 묻히면 생성이 0 이고 e^(−λ t_b) 로 줄기만 한다. 길이는 cm, 시간은 년으로 셈한다. */
Sims.register('mj-exposure-erosion', {
  title: '노출과 침식의 두 얼굴 — 농도 하나로는 가를 수 없다',
  caption: '처음 값은 예제 10 의 표석 나이다(0.003 mm/년으로 깎이며 14.6만 년 드러남). 오른쪽 아래 곡선의 어느 점을 골라도 지금의 농도 N 이 똑같이 나온다. 침식률을 키우면 농도가 곧 포화해 노출 시간을 늘려도 거의 변하지 않고, 침식을 0 으로 놓고 읽은 연대는 언제나 참 노출 시간보다 젊거나 같다. 「깊이 묻기」를 켜면 농도가 줄어 겉보기 연대가 더 젊어지고, 대신 두 핵종의 비가 묻힌 시간을 알려 준다. 처음에 핵종이 없었고 침식률이 일정하며 묻힌 동안에는 생성이 완전히 멈춘다고 놓은 모형이다. 뮤온이 만드는 몫, 눈과 흙의 덮임, 물려받은 핵종은 넣지 않았다.',
  init: function (api) {
    var id = 'mj-exposure-erosion-', RL = 2.7 / 160, LB = 4.99e-7, LA = Math.LN2 / 7.05e5, R0 = 6.8, EL = -4.1;
    var st = { P: 5, E: 0.003, t: 146000, nuc: 'Be', bury: false, tb: 1000000 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.75 : 0.72; }, label: '바위 단면의 깊이별 농도, 농도가 쌓이는 곡선, 같은 농도를 주는 노출 시간과 침식률' }), ctx = cv.ctx, T;
    function lam(n) { return n === 'Al' ? LA : LB; }
    function prod(n) { return n === 'Al' ? R0 * st.P : st.P; }
    function kk(n, E) { return lam(n) + RL * E / 10; }                       // E: mm/년
    function conc(n, E, t) { var k = kk(n, E); return prod(n) / k * (1 - Math.exp(-k * t)); }
    function age(n, E, N) { var x = N * kk(n, E) / prod(n); return x >= 1 ? Infinity : -Math.log(1 - x) / kk(n, E); }
    function emax(n, N) { return N > 0 ? 10 * (prod(n) / N - lam(n)) / RL : Infinity; }
    function man(v) { return !isFinite(v) ? '끝없음' : v < 9950 ? Math.round(v / 10) * 10 + '년' : v < 999500 ? (v / 1e4).toFixed(1) + '만 년' : Math.round(v / 1e4) + '만 년'; }
    function sci(v) { if (v <= 0) return '0'; var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (m >= 9.995) { m /= 10; e++; } return m.toFixed(2) + '×10' + String(e).split('').map(function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }).join(''); }
    function er(v) { return !isFinite(v) ? '제한 없음' : v === 0 ? '0' : v < 0.001 ? v.toFixed(5) : v < 0.01 ? v.toFixed(4) : v < 1 ? v.toFixed(3) : v.toFixed(1); }
    function nice(v) { var p = Math.pow(10, Math.floor(Math.log10(v))), q = v / p; return (q <= 1 ? 1 : q <= 2 ? 2 : q <= 2.5 ? 2.5 : q <= 5 ? 5 : 10) * p; }
    function text(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = T.figPaper; ctx.strokeText(s, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(s, x, y); }
    function line(p, col, w, dash) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); }
    function dot(x, y, col) { ctx.beginPath(); ctx.arc(x, y, 5.5, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.stroke(); }
    function plot(x, y, w, h, xm, ym, xf, yf, xl, yl) {
      var i, a; ctx.fillStyle = T.figPanel; ctx.fillRect(x, y, w, h);
      for (i = 0; i <= 4; i++) { a = x + w * i / 4; line([[a, y], [a, y + h]], T.figLine, 0.5); text(xf(xm * i / 4), a, y + h + 16, T.figInk, 'center', false, 12); a = y + h - h * i / 4; line([[x, a], [x + w, a]], T.figLine, 0.5); text(yf(ym * i / 4), x - 6, a + 4, T.figInk, 'right', false, 12); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(x, y, w, h); text(xl, x + w / 2, y + h + 33, T.figInk, 'center'); text(yl, x - 44, y - 9, T.figInk, 'left', true);
      return { X: function (v) { return x + w * v / xm; }, Y: function (v) { return y + h - h * v / ym; }, clip: function (f) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); f(); ctx.restore(); } };
    }
    var rN = api.readout('지금의 농도 N '), rT = api.readout('침식이 없다고 보고 읽은 연대 '), rE = api.readout('이 N 이 허락하는 가장 빠른 침식률 '), rS = api.readout('포화값에 견준 농도 '), rD = api.readout('그동안 깎인 두께 '), rR = api.readout('²⁶Al/¹⁰Be ');
    function rock(x, y, w, h, N, N1) {
      // 깊이 0~4 m, 가로는 농도. 위쪽 띠는 깎여 나간 두께(1 m 까지만 비례로 그리고 더 크면 물결로 끊는다)
      var top = h * 0.2, d0 = y + top, H = h - top, m = H / 4, cut = st.E * st.t / 1000, cm = nice(Math.max(N1, prod(st.nuc) * 1000)), i, z, p = [];
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(x, d0, w, H);
      var up = Math.min(cut, 1) * Math.min(m, top - 6);
      if (up > 0.5) { ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]); ctx.strokeRect(x, d0 - up, w, up); ctx.setLineDash([]); if (cut > 1) { for (i = 0; i <= 40; i++) p.push([x + w * i / 40, d0 - up / 2 + 3 * Math.sin(i * 1.3)]); line(p, T.figMuted, 1.4); } }
      text('깎여 나간 두께 ' + (cut < 1 ? (cut * 100).toFixed(cut < 0.1 ? 1 : 0) + ' cm' : cut.toFixed(1) + ' m'), x + w - 4, d0 - 7, T.figInk, 'right');
      p = [[x, d0]]; for (i = 0; i <= 80; i++) { z = 4 * i / 80; p.push([x + w * N * Math.exp(-RL * z * 100) / cm, d0 + z * m]); } p.push([x, d0 + H]);
      ctx.beginPath(); p.forEach(function (q, j) { if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = T.figSoftBlue; ctx.fill(); line(p.slice(1, -1), T.figBlue, 2.6);
      if (st.bury) { p = []; for (i = 0; i <= 80; i++) { z = 4 * i / 80; p.push([x + w * N1 * Math.exp(-RL * z * 100) / cm, d0 + z * m]); } line(p, T.figMuted, 1.6, [6, 4]); }
      var e59 = d0 + 0.5926 * m; line([[x, e59], [x + w, e59]], T.figMuted, 1, [3, 4]); text('59 cm: 겉의 37 %', x + w - 5, e59 + 15, T.figMuted, 'right', false, 12);
      line([[x, d0], [x + w, d0]], T.figInk, 2.6); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(x, d0, w, H);
      for (i = 0; i <= 4; i++) { text(i + '', x - 7, d0 + i * m + 4, T.figInk, 'right', false, 12); line([[x - 4, d0 + i * m], [x, d0 + i * m]], T.figInk, 1.2); }
      text('0', x, d0 + H + 16, T.figInk, 'center', false, 12); text(sci(cm), x + w, d0 + H + 16, T.figInk, 'right', false, 12); text('농도 (개/g)', x + w / 2, d0 + H + 33, T.figInk, 'center');
      text('깊이 (m)', x - 26, d0 - 10, T.figInk, 'left', true);
      if (st.bury) { text('지금은 깊이 묻혀', x + w - 6, d0 + H - 60, T.figRed, 'right', true); text('우주선이 닿지 않는다', x + w - 6, d0 + H - 43, T.figRed, 'right', true); text('점선: 묻히기 직전', x + w - 6, d0 + H - 24, T.figMuted, 'right', false, 12); }
      else for (i = 0; i < 4; i++) { var ax = x + 12 + i * 15; line([[ax - 4, y], [ax, y + 20]], T.figViolet, 1.6); ctx.beginPath(); ctx.moveTo(ax + 1, y + 25); ctx.lineTo(ax - 4, y + 18); ctx.lineTo(ax + 4, y + 17); ctx.closePath(); ctx.fillStyle = T.figViolet; ctx.fill(); }
      if (!st.bury) text('우주선', x + 70, y + 12, T.figViolet, 'left');
    }
    function draw() {
      T = api.tokens(); var w = cv.w, h = cv.h, nar = w < 560, n = st.nuc, nm = n === 'Al' ? '²⁶Al' : '¹⁰Be';
      var N1 = conc(n, st.E, st.t), N = st.bury ? N1 * Math.exp(-lam(n) * st.tb) : N1, sat = prod(n) / kk(n, st.E), t0 = age(n, 0, N), Em = emax(n, N);
      ctx.clearRect(0, 0, w, h);
      var A, B, C, g = nar ? h / 3 : 0;
      if (nar) { A = [34, 14, w - 50, g - 62]; B = [64, g + 26, w - 84, g - 92]; C = [64, 2 * g + 26, w - 84, g - 92]; }
      else { A = [36, 20, w * 0.33, h - 66]; var x = w * 0.33 + 116, ww = w - x - 24; B = [x, 34, ww, h / 2 - 84]; C = [x, h / 2 + 34, ww, h / 2 - 84]; }
      rock(A[0], A[1], A[2], A[3], N, N1);
      // N(t)
      var xm = st.bury ? Math.max(1e6, nice(st.t + st.tb)) : 1e6, ym = nice(Math.max(N1, Math.min(sat, conc(n, 0, st.t)), prod(n) * 1000) * 1.12), i, p, q;
      function fm(v) { return v === 0 ? '0' : (v / 1e4) + '만'; }
      var F = plot(B[0], B[1], B[2], B[3], xm, ym, fm, function (v) { return v === 0 ? '0' : sci(v).replace(/\.00×/, '×').replace(/(\.\d)0×/, '$1×'); }, '시간 (년)', nm + ' 농도 N (개/g)');
      F.clip(function () {
        p = []; q = []; for (i = 0; i <= 200; i++) { var tt = xm * i / 200; p.push([F.X(tt), F.Y(conc(n, st.E, tt))]); q.push([F.X(tt), F.Y(conc(n, 0, tt))]); }
        line(q, T.figMuted, 1.8, [7, 5]); line(p, T.figBlue, st.bury ? 1.4 : 2.8, st.bury ? [2, 4] : null);
        if (st.bury) { p = []; for (i = 0; i <= 100; i++) p.push([F.X(st.t * i / 100), F.Y(conc(n, st.E, st.t * i / 100))]); for (i = 0; i <= 100; i++) p.push([F.X(st.t + st.tb * i / 100), F.Y(N1 * Math.exp(-lam(n) * st.tb * i / 100))]); line(p, T.figBlue, 2.8); }
        line([[F.X(0), F.Y(sat)], [F.X(xm), F.Y(sat)]], T.figRed, 1.6, [3, 4]);
      });
      if (sat <= ym) text('포화값 ' + sci(sat), F.X(xm) - 6, F.Y(sat) - 6 < B[1] + 14 ? F.Y(sat) + 16 : F.Y(sat) - 6, T.figRed, 'right', false, 12);
      else text('포화값 ' + sci(sat) + ' (그림 밖)', F.X(xm) - 6, B[1] + 16, T.figRed, 'right', false, 12);
      text('긴 점선: 침식이 없을 때', F.X(xm) - 6, st.bury && F.Y(sat) > B[1] + 44 ? B[1] + 16 : B[1] + B[3] - 8, T.figMuted, 'right', false, 12);
      dot(F.X(st.t + (st.bury ? st.tb : 0)), F.Y(N), T.figAmber);
      // (t, E)
      var em = isFinite(Em) ? nice(Math.max(Em, st.bury ? st.E : 0) * 1.05) : 0.05;
      var G = plot(C[0], C[1], C[2], C[3], 1e6, em, fm, function (v) { return v === 0 ? '0' : String(+v.toPrecision(3)); }, '노출 시간 t (년)', '침식률 E (mm/년) — 지금의 N 을 주는 짝');
      if (N > 0) {
        G.clip(function () {
          p = []; for (i = 0; i <= 400; i++) { var u = Em * (1 - Math.pow(1 - i / 400, 3)) * 0.999999, ta = age(n, u, N); if (ta > 2e6) { p.push([G.X(2e6), G.Y(u)]); break; } p.push([G.X(ta), G.Y(u)]); }
          if (isFinite(Em)) p.push([G.X(2e6), G.Y(Em)]);
          line(p, T.figViolet, 2.8); line([[G.X(0), G.Y(Em)], [G.X(1e6), G.Y(Em)]], T.figRed, 1.5, [3, 4]);
        });
        if (t0 <= 1.0001e6) { dot(G.X(t0), G.Y(0), T.figPaper); text('E = 0 이면 ' + man(t0), Math.min(G.X(t0) + 10, G.X(1e6) - 150), G.Y(0) - 9, T.figInk, 'left', true); }
        dot(G.X(st.t), G.Y(st.E), T.figAmber); text(st.bury ? '참 (t, E) — 곡선에서 벗어난다' : '참 (t, E)', G.X(st.t) + (st.t > 6e5 ? -10 : 10), G.Y(st.E) + (G.Y(st.E) > C[1] + C[3] - 34 ? -26 : 19), T.figInk, st.t > 6e5 ? 'right' : 'left', true);
        text('가장 빠른 E', G.X(1e6) - 6, G.Y(Em) - (G.Y(Em) < C[1] + 20 ? -16 : 6), T.figRed, 'right', false, 12);
      } else text('노출 시간이 0 이면 농도도 0 이다', G.X(5e5), G.Y(em / 2), T.figInk, 'center');
      rN.set(nm + ' ' + sci(N) + ' 개/g'); rT.set(N > 0 ? man(t0) + ' (참 노출 시간 ' + man(st.t) + (Math.abs(t0 / st.t - 1) < 0.0005 ? '과 같음)' : '보다 ' + Math.round((1 - t0 / st.t) * 1000) / 10 + ' % 젊음)') : '—');
      rE.set(N > 0 ? er(Em) + ' mm/년' : '—'); rS.set((N / sat * 100).toFixed(1) + ' %'); var cut = st.E * st.t / 1000; rD.set(cut < 1 ? (cut * 100).toFixed(1) + ' cm' : cut.toFixed(1) + ' m');
      if (st.t > 0) { var f = st.bury ? Math.exp(-(LA - LB) * st.tb) : 1, R = conc('Al', st.E, st.t) / conc('Be', st.E, st.t) * f, tb = Math.log(R0 / R) / (LA - LB); rR.set(R.toFixed(2) + (st.bury ? ' → 처음 비를 6.8 로 보면 묻힌 지 ' + man(tb) + ' (참 ' + man(st.tb) + ')' : '')); } else rR.set('—');
    }
    function eOf(v) { return v <= EL + 0.0001 ? 0 : Math.pow(10, v); }
    var a1 = api.slider({ id: id + 'P', label: '지표 생성률 P₀(¹⁰Be, 개/g/년)', min: 3, max: 30, step: 0.5, value: st.P, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.P = v; draw(); } });
    var a2 = api.slider({ id: id + 'E', label: '침식률 E', min: EL, max: Math.log10(0.05), step: 0.0001, value: Math.log10(st.E), format: function (v) { return er(eOf(v)) + ' mm/년'; }, onInput: function (v) { st.E = eOf(v); draw(); } });
    var a3 = api.slider({ id: id + 't', label: '노출 시간 t', min: 0, max: 1000000, step: 100, value: st.t, format: man, onInput: function (v) { st.t = v; draw(); } });
    var a4 = api.slider({ id: id + 'tb', label: '묻힌 시간(「깊이 묻기」를 켰을 때)', min: 0, max: 4000000, step: 10000, value: st.tb, format: man, onInput: function (v) { st.tb = v; draw(); } });
    var g1 = api.group();
    var bB = api.button('¹⁰Be', function () { nuc('Be'); }, { toggle: true, pressed: true, parent: g1 }), bA = api.button('²⁶Al', function () { nuc('Al'); }, { toggle: true, parent: g1 });
    var bb = api.button('깊이 묻기', function () { bury(!st.bury); }, { toggle: true, parent: g1 });
    function nuc(v) { st.nuc = v; bB.setAttribute('aria-pressed', v === 'Be'); bA.setAttribute('aria-pressed', v === 'Al'); draw(); }
    function bury(v) { st.bury = v; bb.setAttribute('aria-pressed', v); draw(); }
    var g2 = api.group();
    [['예제 10 의 가', 5, 0.003, 21200], ['예제 10 의 나', 5, 0.003, 146000], ['침식이 없는 바위', 5, 0, 102600], ['빨리 깎이는 산지', 8, 0.05, 1000000]].forEach(function (p) { api.button(p[0], function () { nuc('Be'); bury(false); a1.set(p[1]); a2.set(p[2] ? Math.log10(p[2]) : EL); a3.set(p[3]); }, { parent: g2 }); });
    api.onResize(draw); draw();
  }
});
