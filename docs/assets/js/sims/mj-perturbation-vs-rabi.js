/* 양자역학 11 ④: 1차 시간 의존 섭동 결과 Ω²sin²(Δt/2)/Δ² 와 라비 엄밀해 (Ω²/W²)sin²(Wt/2) 를 겹쳐, 섭동 근사가 깨지는 지점(공명에서 Ωt ≈ 1, P ≈ 0.25)을 찾는다 */
Sims.register('mj-perturbation-vs-rabi', {
  title: '언제 섭동 이론이 깨지는가 — 1차 섭동 결과와 라비 엄밀해 비교',
  caption: '라비 진동수 Ω, 어긋남 Δ, 시간 창 t_max 를 바꾸어 보자. 왼쪽(좁은 화면에서는 위)은 위 준위 확률 P(t): 실선은 회전파 근사의 엄밀해(라비 공식), 점선은 1차 섭동 결과이다. 두 결과가 지금까지 오른 최댓값의 비(읽기 값 ‘최댓값 비’)가 1.1 을 넘는 첫 시각에 빨간 세로선("섭동 이론 깨짐")을 긋는다. 공명 근처에서는 Ω 와 t 를 어떻게 바꾸어도 그 선이 늘 같은 Ωt, 같은 P 에 서고, |Δ| 가 Ω 의 3 배쯤을 넘으면 선이 사라진다(어긋난 약한 빛에서는 최대 확률이 끝까지 맞는다. 다만 진동의 박자가 Ω²/2|Δ| 만큼 달라 t_max 를 늘리면 두 곡선의 위상이 점점 어긋난다). 오른쪽(아래)은 시각 t_max 에서 P 를 Δ 에 대해 그린 것으로, Ω 를 키우면 엄밀해의 봉우리는 넓어지기만 하고(세기 넓어짐) 1 을 넘지 않지만 섭동 봉우리 Ω²t²/4 는 끝없이 높아진다. 단위는 임의의 진동수 단위(시간은 그 역수)이고, 아래 준위의 비워짐 말고 다른 감쇠는 넣지 않았다.',
  init: function (api) {
    var st = { Om: 1.0, De: 4.0, tm: 10 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.5; }, label: '섭동 결과와 라비 엄밀해의 시간 그래프와 어긋남 그래프' });
    var ctx = cv.ctx;
    var rOt = api.readout('Ω·t_max ');
    var rOD = api.readout('Ω/|Δ| ');
    var rRa = api.readout('최댓값 비 (섭동/엄밀) ');
    var rBr = api.readout('깨지는 곳 ');
    api.slider({ id: 'mj-perturbation-vs-rabi-om', label: '라비 진동수 Ω', min: 0.01, max: 3, step: 0.01, value: st.Om,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.Om = v; draw(); } });
    var sD = api.slider({ id: 'mj-perturbation-vs-rabi-de', label: '어긋남 Δ', min: -10, max: 10, step: 0.05, value: st.De,
      format: function (v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(2); }, onInput: function (v) { st.De = Math.abs(v) < 1e-9 ? 0 : v; draw(); } });
    api.slider({ id: 'mj-perturbation-vs-rabi-tm', label: '시간 창 t_max', min: 1, max: 50, step: 0.5, value: st.tm,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.tm = v; draw(); } });
    api.button('Δ = 0 으로', function () { sD.set(0); });

    function Pe(t, Om, De) { var W2 = Om * Om + De * De, W = Math.sqrt(W2), s = Math.sin(W * t / 2); return Om * Om / W2 * s * s; }
    function Pp(t, Om, De) { if (Math.abs(De) < 1e-9) return Om * Om * t * t / 4; var s = Math.sin(De * t / 2); return Om * Om * s * s / (De * De); }
    function fmt(v, d) { var s = v.toFixed(d); return s.charAt(0) === '-' ? '−' + s.slice(1) : s; }
    // 깨짐 판정: 두 결과의 '지금까지의 최댓값' 비가 1.1 을 넘는 첫 시각(공명에서는 x²/4 = 1.1 sin²(x/2), Ωt = 1.06)
    function breakdown() {
      var n = 20000, ma = 0, mb = 0;
      for (var i = 1; i <= n; i++) {
        var t = st.tm * i / n, a = Pe(t, st.Om, st.De), b = Pp(t, st.Om, st.De);
        if (a > ma) ma = a; if (b > mb) mb = b;
        if (mb > 1.1 * ma && ma > 0) return { t: t, P: a };
      }
      return null;
    }
    function tag(T, text, x, y, align, col) {          // 배경을 깐 이름표(곡선과 겹쳐도 읽히게)
      ctx.textAlign = align; var m = ctx.measureText(text).width, x0 = align === 'right' ? x - m : align === 'center' ? x - m / 2 : x;
      ctx.fillStyle = T.figPaper; ctx.globalAlpha = 0.88; ctx.fillRect(x0 - 3, y - 12, m + 6, 16); ctx.globalAlpha = 1;
      ctx.fillStyle = col; ctx.fillText(text, x, y);
    }
    function frame(T, r, xs, ys, xl, yl) {
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.setLineDash([2, 4]);
      xs.forEach(function (v) { var x = r.X(v); ctx.beginPath(); ctx.moveTo(x, r.y); ctx.lineTo(x, r.y + r.h); ctx.stroke(); });
      ys.forEach(function (v) { var y = r.Y(v); ctx.beginPath(); ctx.moveTo(r.x, y); ctx.lineTo(r.x + r.w, y); ctx.stroke(); });
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x, r.y + r.h); ctx.lineTo(r.x + r.w, r.y + r.h); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      ctx.textAlign = 'center';
      xs.forEach(function (v) { ctx.fillText(fmt(v, Math.abs(v - Math.round(v)) < 1e-9 ? 0 : 1), r.X(v), r.y + r.h + 14); });
      ctx.textAlign = 'right';
      ys.forEach(function (v) { ctx.fillText(fmt(v, 1), r.x - 5, r.Y(v) + 4); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.textAlign = 'right'; ctx.fillText(xl, r.x + r.w, r.y + r.h + 30);
      ctx.textAlign = 'left'; ctx.fillText(yl, r.x - 4, r.y - 8);
    }
    function niceTicks(a, b, n) {
      var span = b - a, raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
      var step = (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p, out = [];
      for (var v = Math.ceil(a / step) * step; v <= b + 1e-9; v += step) out.push(Math.abs(v) < 1e-12 ? 0 : v);
      return out;
    }
    function curve(r, f, x0, x1, col, dash, width) {
      var n = Math.max(200, Math.round(r.w * 2)), started = false;
      ctx.strokeStyle = col; ctx.lineWidth = width; ctx.setLineDash(dash || []);
      ctx.beginPath();
      for (var i = 0; i <= n; i++) {
        var x = x0 + (x1 - x0) * i / n, y = f(x);
        if (y > 1.2) { if (started) { ctx.lineTo(r.X(x), r.Y(1.2)); ctx.stroke(); ctx.beginPath(); } started = false; continue; }
        if (!started) { ctx.moveTo(r.X(x), r.Y(y)); started = true; } else ctx.lineTo(r.X(x), r.Y(y));
      }
      ctx.stroke(); ctx.setLineDash([]);
    }
    function panel(x, y, w, h, x0, x1) {
      return { x: x, y: y, w: w, h: h,
        X: function (v) { return x + (v - x0) / (x1 - x0) * w; },
        Y: function (v) { return y + h - v / 1.2 * h; } };
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var A, B;
      if (narrow) {
        A = panel(40, 28, w - 56, h * 0.5 - 70, 0, st.tm);
        B = panel(40, h * 0.5 + 30, w - 56, h * 0.5 - 72, -10, 10);
      } else {
        A = panel(44, 30, w * 0.5 - 70, h - 78, 0, st.tm);
        B = panel(w * 0.5 + 40, 30, w * 0.5 - 56, h - 78, -10, 10);
      }
      var ys = [0, 0.2, 0.4, 0.6, 0.8, 1.0, 1.2];
      // 왼쪽: P(t)
      frame(T, A, niceTicks(0, st.tm, narrow ? 5 : 6), ys, '시간 t', 'P(a→b)');
      var br = breakdown();
      if (br) {
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1; ctx.setLineDash([2, 3]);
        ctx.beginPath(); ctx.moveTo(A.x, A.Y(br.P)); ctx.lineTo(A.x + A.w, A.Y(br.P)); ctx.stroke();
        ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(A.X(br.t), A.y); ctx.lineTo(A.X(br.t), A.y + A.h); ctx.stroke(); ctx.setLineDash([]);
      }
      curve(A, function (t) { return Pe(t, st.Om, st.De); }, 0, st.tm, T.figBlue, null, 2.2);
      curve(A, function (t) { return Pp(t, st.Om, st.De); }, 0, st.tm, T.figAmber, [7, 4], 2.2);
      if (br) {
        ctx.font = '600 12px ' + T.fontBody;
        var bx = A.X(br.t), left = bx > A.x + A.w * 0.6;
        tag(T, '섭동 이론 깨짐', bx + (left ? -5 : 5), A.y + 14, left ? 'right' : 'left', T.figRed);
      }
      var over = false;
      for (var k = 1; k <= 400; k++) { if (Pp(st.tm * k / 400, st.Om, st.De) > 1.2) { over = true; break; } }
      if (over) {
        ctx.font = '12px ' + T.fontBody;
        tag(T, '↑ 섭동 결과는 1 을 넘어 오른다', A.x + A.w - 4, A.y + 34, 'right', T.figAmber);
      }
      // 범례
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      var ly = narrow ? A.y + A.h + 44 : h - 10, lx = A.x;
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(lx, ly - 4); ctx.lineTo(lx + 24, ly - 4); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.fillText('엄밀해(라비)', lx + 30, ly);
      lx += 120;
      ctx.strokeStyle = T.figAmber; ctx.setLineDash([7, 4]); ctx.beginPath(); ctx.moveTo(lx, ly - 4); ctx.lineTo(lx + 24, ly - 4); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillText('1차 섭동', lx + 30, ly);
      // 오른쪽: P(Δ) at t_max
      frame(T, B, [-10, -5, 0, 5, 10], ys, '어긋남 Δ', 'P(t = t_max)');
      curve(B, function (d) { return Pe(st.tm, st.Om, d); }, -10, 10, T.figBlue, null, 2.2);
      curve(B, function (d) { return Pp(st.tm, st.Om, d); }, -10, 10, T.figAmber, [7, 4], 2.2);
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(B.X(st.De), B.y); ctx.lineTo(B.X(st.De), B.y + B.h); ctx.stroke(); ctx.setLineDash([]);
      var pk = st.Om * st.Om * st.tm * st.tm / 4;
      ctx.font = '12px ' + T.fontBody;
      if (pk > 1.2) tag(T, '↑ 섭동 봉우리 Ω²t²/4 = ' + (pk < 100 ? pk.toFixed(1) : pk.toExponential(1)), B.x + 6, B.y + 12, 'left', T.figAmber);
      var rightSide = B.X(st.De) < B.x + B.w - 60;
      tag(T, '지금 Δ', B.X(st.De) + (rightSide ? 4 : -4), B.y + 34, rightSide ? 'left' : 'right', T.figViolet);
      // 읽기 값
      var ma = 0, mb = 0;
      for (var q = 1; q <= 4000; q++) { var tq = st.tm * q / 4000; ma = Math.max(ma, Pe(tq, st.Om, st.De)); mb = Math.max(mb, Pp(tq, st.Om, st.De)); }
      rOt.set((st.Om * st.tm).toFixed(2));
      rOD.set(Math.abs(st.De) < 1e-9 ? '∞ (공명)' : (st.Om / Math.abs(st.De)).toFixed(3));
      rRa.set(ma < 1e-12 ? '–' : (mb / ma < 1000 ? (mb / ma).toFixed(3) : (mb / ma).toExponential(1)));
      rBr.set(br ? 'Ωt = ' + (st.Om * br.t).toFixed(2) + ', P = ' + br.P.toFixed(2) : '창 안에서 안 깨짐');
    }
    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
