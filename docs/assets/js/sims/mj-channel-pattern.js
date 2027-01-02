/* 퇴적·층서학 4 ③: 하도의 꼴 가르기 — 경계 경사 S_c = 0.0125 Q^(−0.44) (Q: 만수 유량, m³/s)
   S/S_c (유효 숫자 둘)가 2.0 이상이면 망상 쪽, 0.50 이하이면 사행 쪽, 그 사이는 경계 띠. 그물은 식에 들어 있지 않아 '둑이 셈'이고 S/S_c < 0.25 인 때에만 정성적으로 보인다. */
Sims.register('mj-channel-pattern', {
  title: '하도의 꼴 가르기 — 경사와 유량, 둑의 세기',
  caption: '유량과 경사를 바꾸어 점을 경계선 위아래로 옮겨 보자. 같은 경사라도 유량이 커지면 점이 경계선 위로 올라가 망상 쪽이 된다. 점선 두 줄 사이(경계의 절반에서 두 배까지)는 어느 쪽도 가능한 띠이다. 그다음 둑의 세기를 바꾸면 하도의 폭과 깊이, 남을 모래체가 달라진다. S/S_c 는 유효 숫자 둘로 반올림해 2.0 이상이면 망상 쪽, 0.50 이하이면 사행 쪽으로 읽는다. 경계선은 여러 강을 재어 얻은 어림식이고 계수는 자료 묶음마다 다르다. 둑의 세기 효과와 그물 하천이 나타나는 자리(둑이 세고 경사가 경계의 4분의 1보다 작을 때로 놓음)는 식에 없는 정성적인 표현이며, 오른쪽 그림의 폭과 깊이는 실제 축척이 아니다.',
  init: function (api) {
    var id = 'mj-channel-pattern-', st = { q: 3, s: Math.log10(0.0012), b: 1 }, BN = ['약함', '보통', '셈'];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.15 : 0.62; }, label: '유량–경사 그래프와 하도의 모식도, 모래체의 단면' }), ctx = cv.ctx, T;
    var r1 = api.readout('경계 경사 S_c '), r2 = api.readout('S/S_c '), r3 = api.readout('식의 예측 '), r4 = api.readout('그린 하도 ');
    function Sc(q) { return 0.0125 * Math.pow(q, -0.44); }
    function sup(n) { return String(n).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; }); }
    function sci(v) { var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (+m.toFixed(1) >= 10) { m /= 10; e++; } return m.toFixed(1) + '×10' + sup(e); }
    function state() {
      var Q = Math.pow(10, st.q), S = Math.pow(10, st.s), sc = Sc(Q), R = +(S / sc).toPrecision(2), o = { Q: Q, S: S, sc: sc, R: R };
      o.zone = R >= 2 ? 'braid' : R <= 0.5 ? 'meander' : 'edge';
      o.pred = R >= 2 ? '망상 쪽' : R <= 0.5 ? '사행 쪽' : '경계 띠 — 어느 쪽도 가능';
      o.draw = o.zone === 'braid' ? 'braid' : o.zone === 'edge' ? (st.b === 0 ? 'braid' : 'meander') : (st.b === 2 && R < 0.25 ? 'anas' : 'meander');
      o.name = { braid: '망상', meander: '사행', anas: '그물' }[o.draw];
      o.note = o.zone === 'edge' ? '경계 띠: 둑이 약하면 망상, 세면 사행 쪽' : o.draw === 'anas' ? '둑이 세고 아주 완만하다: 그물' : st.b === 2 && o.zone === 'braid' ? '둑이 세면 가팔라도 한 갈래로 남기도 한다' : st.b === 0 ? '둑이 약해 넓고 얕다' : st.b === 2 ? '둑이 세어 좁고 깊다' : '둑의 세기 보통';
      return o;
    }
    function text(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = T.figPaper; ctx.strokeText(s, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(s, x, y); }
    function path(P, close) { ctx.beginPath(); P.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); if (close) ctx.closePath(); }
    function clip(x, y, w, h, fn) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); fn(); ctx.restore(); }
    function mudFill(x, y, w, h) { clip(x, y, w, h, function () { ctx.fillStyle = T.figSoftTeal; ctx.fillRect(x, y, w, h); ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1; for (var j = 6, r = 0; j < h; j += 9, r++) for (var i = (r % 2) * 8 + 3; i < w; i += 16) { ctx.beginPath(); ctx.moveTo(x + i, y + j); ctx.lineTo(x + i + 6, y + j); ctx.stroke(); } }); }
    function sand(P) { path(P, true); ctx.fillStyle = T.figSoftAmber; ctx.fill(); ctx.save(); ctx.clip(); var xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; }), a = Math.min.apply(0, xs), b = Math.max.apply(0, xs), c = Math.min.apply(0, ys), d = Math.max.apply(0, ys); ctx.fillStyle = T.figAmber; for (var y = Math.floor(c / 7) * 7, r = 0; y < d; y += 7, r++) for (var x = Math.floor(a / 14) * 14 + (r % 2) * 7; x < b; x += 14) ctx.fillRect(x, y, 2, 2); ctx.restore(); path(P, true); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.stroke(); }
    function thread(P, w) { path(P); ctx.lineCap = 'butt'; ctx.lineJoin = 'round'; ctx.strokeStyle = T.figBlue; ctx.lineWidth = w + 2.4; ctx.stroke(); }
    function thread2(P, w) { path(P); ctx.strokeStyle = T.figSoftBlue; ctx.lineWidth = w; ctx.stroke(); ctx.lineCap = 'butt'; }
    function threads(L, w) { L.forEach(function (P) { thread(P, w); }); L.forEach(function (P) { thread2(P, w); }); }
    function plan(o, x, y, w, h) {
      mudFill(x, y, w, h);
      var wf = [1.45, 1, 0.65][st.b], cy = y + h / 2, i, k, P, L = [];
      clip(x, y, w, h, function () {
        if (o.draw === 'braid') {
          var B = h * Math.min(0.94, 0.66 * wf + 0.06); sand([[x - 3, cy - B / 2], [x + w + 3, cy - B / 2], [x + w + 3, cy + B / 2], [x - 3, cy + B / 2]]);
          for (k = 0; k < 4; k++) { P = []; for (i = 0; i <= 60; i++) P.push([x + w * i / 60, cy + B * 0.40 * Math.sin(i / 60 * (9 + k * 1.7) + k * 1.9) * (0.75 + 0.25 * Math.cos(k + i / 14))]); L.push(P); }
          threads(L, Math.max(4, h * 0.055 * wf));
        } else if (o.draw === 'meander') {
          var om = o.zone === 'edge' && st.b === 1 ? 0.95 : 1.5, n = 240, X = 0, Y = 0; P = [];
          for (i = 0; i <= n; i++) { var th = om * Math.sin(i / n * 2 * Math.PI * 2.5 + 0.0); P.push([X, Y]); X += Math.cos(th); Y += Math.sin(th); }
          var mn = 1e9, mx = -1e9; P.forEach(function (p) { mn = Math.min(mn, p[1]); mx = Math.max(mx, p[1]); });
          var kx = (w + 20) / X, ky = Math.min(kx * 1.0, h * 0.7 / (mx - mn)), cw = Math.max(5, h * 0.085 * wf);
          P = P.map(function (p) { return [x - 10 + p[0] * kx, cy + (p[1] - (mn + mx) / 2) * ky]; });
          // 곡류 사주: 굽이의 안쪽
          var ex = []; for (i = 2; i < n - 2; i++) { var a = P[i][1]; if ((a > P[i - 1][1] && a >= P[i + 1][1]) || (a < P[i - 1][1] && a <= P[i + 1][1])) ex.push(P[i]); }
          ex.forEach(function (p) { var s = p[1] > cy ? -1 : 1, q = []; for (var t = 0; t <= 20; t++) { var u = -1 + t / 10; q.push([p[0] + u * h * 0.17, p[1] + s * (cw * 0.35 + (1 - u * u) * h * 0.2)]); } sand(q); });
          threads([P], cw);
        } else {
          [[0, -0.27, 0.10, 6.2, 0], [0, 0.27, 0.10, 5.4, 1], [0, 0, 0.30, 7.4, 2.2]].forEach(function (d) { P = []; for (i = 0; i <= 60; i++) P.push([x + w * i / 60, cy + h * (d[1] + d[2] * Math.sin(i / 60 * d[3] + d[4]))]); L.push(P); });
          threads(L, Math.max(4, h * 0.05));
        }
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(x, y, w, h);
    }
    function section(o, x, y, w, h) {
      mudFill(x, y, w, h); var wf = [1.35, 1, 0.75][st.b], df = [0.75, 1, 1.35][st.b], i, k;
      clip(x, y, w, h, function () {
        if (o.draw === 'braid') {
          var hh = h * 0.8; sand([[x - 4, y + h * 0.1], [x + w + 4, y + h * 0.1], [x + w + 4, y + h * 0.1 + hh], [x - 4, y + h * 0.1 + hh]]);
          ctx.save(); ctx.beginPath(); ctx.rect(x, y + h * 0.1, w, hh); ctx.clip(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1; var rows = 5, rh = hh / rows;
          for (k = 0; k < rows; k++) for (i = -1; i < 7; i++) { var cw = w * 0.3 * wf, cx = x + i * w * 0.2 + (k % 2) * w * 0.1; ctx.beginPath(); for (var t = 0; t <= 20; t++) { var u = -1 + t / 10, px = cx + u * cw / 2, py = y + h * 0.1 + (k + 1) * rh - rh * 0.95 * Math.pow(Math.abs(u), 2.6); if (t) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke(); }
          ctx.fillStyle = T.figSoftTeal; ctx.strokeStyle = T.figTeal; [[0.3, 0.36, 0.05], [0.7, 0.62, 0.06]].forEach(function (d) { ctx.beginPath(); ctx.ellipse(x + w * d[0], y + h * d[1], w * d[2], 3, 0, 0, 7); ctx.fill(); ctx.stroke(); }); ctx.restore();
        } else if (o.draw === 'meander') {
          var H = Math.min(h * 0.3, h * 0.21 * df);
          [[0.05, 0.12], [0.42, 0.42], [0.1, 0.70]].forEach(function (d) {
            var W = w * 0.42 * (0.7 + 0.3 * wf), a = x + w * d[0], b = a + W, t0 = y + h * d[1], P = [[a, t0], [b, t0], [b - 8, t0 + H], [a + 8, t0 + H]]; sand(P);
            ctx.save(); path(P, true); ctx.clip(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; for (var q = a - 20; q < b; q += 15) { ctx.beginPath(); ctx.moveTo(q, t0); ctx.quadraticCurveTo(q + 13, t0 + H * 0.35, q + 30, t0 + H); ctx.stroke(); } ctx.restore();   // 옆 덧붙임면: 하도가 있던 오른쪽 아래로
            path([[b - 26, t0], [b - 20, t0 + H * 0.85], [b - 10, t0 + H * 0.85], [b - 2, t0]], true); ctx.fillStyle = T.figSoftTeal; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.stroke();
          });
        } else [[0.14, 0.08], [0.47, 0.05], [0.82, 0.12], [0.3, 0.5], [0.64, 0.54], [0.93, 0.56]].forEach(function (d) { var cx = x + w * d[0], t0 = y + h * d[1], cw = Math.max(7, w * 0.025), H = h * 0.38; sand([[cx - cw, t0], [cx + cw, t0], [cx + cw * 0.8, t0 + H], [cx - cw * 0.8, t0 + H]]); });
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(x, y, w, h);
    }
    function draw() {
      T = api.tokens(); var w = cv.w, h = cv.h, nar = w < 560, o = state(); ctx.clearRect(0, 0, w, h);
      var gx = 58, gy = 30, gw = nar ? w - 74 : w * 0.46 - 58, gh = nar ? h * 0.36 : h - 92;
      var X = function (lq) { return gx + gw * (lq - 1) / (Math.log10(5000) - 1); }, Y = function (ls) { return gy + gh * (-2 - ls) / 2; };
      ctx.fillStyle = T.figPanel; ctx.fillRect(gx, gy, gw, gh);
      clip(gx, gy, gw, gh, function () {
        var a = 1, b = Math.log10(5000), L = function (f, q) { return Y(Math.log10(f * Sc(Math.pow(10, q)))); };
        path([[X(a), L(2, a)], [X(b), L(2, b)], [X(b), L(0.5, b)], [X(a), L(0.5, a)]], true); ctx.fillStyle = T.figSoftViolet; ctx.fill();
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.7; [2, 3].forEach(function (q) { path([[X(q), gy], [X(q), gy + gh]]); ctx.stroke(); }); path([[gx, Y(-3)], [gx + gw, Y(-3)]]); ctx.stroke();
        ctx.setLineDash([6, 4]); ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.4; [2, 0.5].forEach(function (f) { path([[X(a), L(f, a)], [X(b), L(f, b)]]); ctx.stroke(); }); ctx.setLineDash([]);
        ctx.lineWidth = 2.6; path([[X(a), L(1, a)], [X(b), L(1, b)]]); ctx.stroke();
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(gx, gy, gw, gh);
      [10, 100, 1000, 5000].forEach(function (q) { var x = X(Math.log10(q)); path([[x, gy + gh], [x, gy + gh + 5]]); ctx.stroke(); text(String(q), Math.min(x, w - 18), gy + gh + 20, T.figInk, 'center', false, 12.5); });
      [-2, -3, -4].forEach(function (s) { path([[gx - 5, Y(s)], [gx, Y(s)]]); ctx.stroke(); text('10' + sup(s), gx - 9, Y(s) + 4, T.figInk, 'right', false, 12.5); });
      text('만수 유량 Q (m³/s)', gx + gw / 2, gy + gh + 42, T.figInk, 'center'); text('경사 S', 8, 20, T.figInk, 'left');
      text('망상 쪽', gx + gw - 10, gy + 22, T.figInk, 'right', true, 14); text('사행 쪽', gx + 10, gy + gh - 12, T.figInk, 'left', true, 14);
      text('실선: 경계 경사', X(1.1), Y(Math.log10(0.5 * Sc(Math.pow(10, 1.1)))) + 34, T.figViolet, 'left', false, 12.5);
      ctx.beginPath(); ctx.arc(X(st.q), Y(st.s), 7, 0, 7); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figPaper; ctx.lineWidth = 2; ctx.stroke();
      var rx = nar ? 12 : w * 0.46 + 28, rw = w - rx - 12, y0 = nar ? gy + gh + 72 : 22, ph = nar ? h * 0.2 : h * 0.36;
      text('위에서 본 하도: ' + (o.zone === 'edge' ? o.name + ' 쪽으로 그림' : o.name), rx, y0, T.figInk, 'left', true, 14);
      plan(o, rx, y0 + 12, rw, ph); var y1 = y0 + ph + 40;
      text('남을 모래체의 단면: ' + { braid: '넓은 판', meander: '진흙 속의 넓은 띠', anas: '진흙 속의 좁은 띠' }[o.draw], rx, y1, T.figInk, 'left', true, 14);
      var sh = nar ? h * 0.15 : h * 0.29; section(o, rx, y1 + 12, rw, sh);
      text(o.note, rx, y1 + sh + 34, T.figRed, 'left', true, 13); text('점: 모래, 짧은 줄: 진흙. 둑의 효과는 정성적', rx, y1 + sh + 54, T.figMuted, 'left', false, 12.5);
      r1.set(sci(o.sc)); r2.set(o.R >= 10 ? String(o.R) : o.R.toPrecision(2)); r3.set(o.pred); r4.set(o.name + ' (둑 ' + BN[st.b] + ')');
    }
    var a1 = api.slider({ id: id + 'q', label: '만수 유량 Q', min: 1, max: Math.log10(5000), step: 0.001, value: st.q, format: function (v) { v = Math.pow(10, v); return (v < 100 ? v.toFixed(0) : Math.round(v / 10) * 10) + ' m³/s'; }, onInput: function (v) { st.q = v; draw(); } });
    var a2 = api.slider({ id: id + 's', label: '경사 S', min: -4, max: -2, step: 0.001, value: st.s, format: function (v) { return sci(Math.pow(10, v)); }, onInput: function (v) { st.s = v; draw(); } });
    var a3 = api.slider({ id: id + 'b', label: '둑의 세기', min: 0, max: 2, step: 1, value: st.b, format: function (v) { return BN[v]; }, onInput: function (v) { st.b = v; draw(); } });
    var g = api.group();
    [['예제 4 의 강 가', 1000, 0.0012, 1], ['예제 4 의 강 나', 1000, 0.0003, 1], ['Q 만 300 으로', 300, null, null], ['둑이 세고 아주 완만', 1000, 0.00012, 2]].forEach(function (p) { api.button(p[0], function () { if (p[3] != null) a3.set(p[3]); a1.set(Math.log10(p[1])); if (p[2]) a2.set(Math.log10(p[2])); }, { parent: g }); });
    api.onResize(draw); draw();
  }
});
