/* 고체물리학 1 결정 구조와 역격자: 구조 인자와 분말 회절 무늬 */
(function () {
  var TAU = 2 * Math.PI;
  var F4 = [[0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0]];
  function shift(list, d) { return list.map(function (p) { return [p[0] + d[0], p[1] + d[1], p[2] + d[2]]; }); }
  // 관용 입방 세포의 기저(분율 좌표). A 의 형상 인자 1, B 는 r = f_B/f_A
  var STR = {
    sc: { name: '단순 입방', A: [[0, 0, 0]], B: [] },
    bcc: { name: '체심 입방', A: [[0, 0, 0], [0.5, 0.5, 0.5]], B: [] },
    fcc: { name: '면심 입방', A: F4, B: [] },
    diamond: { name: '다이아몬드', A: F4.concat(shift(F4, [0.25, 0.25, 0.25])), B: [] },
    zb: { name: '섬아연석', A: F4, B: shift(F4, [0.25, 0.25, 0.25]) },
    nacl: { name: '염화 나트륨', A: F4, B: shift(F4, [0.5, 0, 0]) },
    cscl: { name: '염화 세슘', A: [[0, 0, 0]], B: [[0.5, 0.5, 0.5]] },
  };
  function S2(key, r, h, k, l) {        // |S|², S = Σ f_j e^{−2πi(hx + ky + lz)}
    var s = STR[key], re = 0, im = 0;
    function add(list, f) { list.forEach(function (p) { var ph = -TAU * (h * p[0] + k * p[1] + l * p[2]); re += f * Math.cos(ph); im += f * Math.sin(ph); }); }
    add(s.A, 1); add(s.B, r);
    return re * re + im * im;
  }
  function peaks(key, a, lam, r, lp, tmax) {
    tmax = tmax || 150;
    var Nmax = Math.floor(Math.pow(2 * a / lam * Math.sin(tmax / 2 * Math.PI / 180), 2) + 1e-9), n = Math.ceil(Math.sqrt(Nmax)) + 1;
    var groups = {};
    for (var h = -n; h <= n; h++) for (var k = -n; k <= n; k++) for (var l = -n; l <= n; l++) {
      var N = h * h + k * k + l * l;
      if (!N || N > Nmax) continue;
      var s2 = S2(key, r, h, k, l);
      if (s2 < 1e-8) continue;
      var g = groups[N] || (groups[N] = { N: N, sum: 0, fam: {} });
      g.sum += s2;
      var t = [Math.abs(h), Math.abs(k), Math.abs(l)].sort(function (x, y) { return y - x; }).join('');
      g.fam[t] = (g.fam[t] || 0) + 1;
    }
    var out = [];
    Object.keys(groups).forEach(function (N) {
      var g = groups[N], th = Math.asin(lam * Math.sqrt(g.N) / (2 * a));
      if (th * 360 / Math.PI < 10) return;      // 그래프 범위(2θ ≥ 10°) 밖
      var LP = lp ? (1 + Math.pow(Math.cos(2 * th), 2)) / (Math.pow(Math.sin(th), 2) * Math.cos(th)) : 1;
      out.push({ N: g.N, tt: 2 * th * 180 / Math.PI, I: g.sum * LP, s2: g.sum, fam: Object.keys(g.fam).sort(function (x, y) { return y.localeCompare(x); }), mult: g.fam });
    });
    out.sort(function (p, q) { return p.N - q.N; });
    var mx = out.reduce(function (m, p) { return Math.max(m, p.I); }, 0);
    out.forEach(function (p) { p.rel = 100 * p.I / mx; });
    return out;
  }
  var calc = { S2: S2, peaks: peaks, STR: STR };
  if (typeof module !== 'undefined' && module.exports) module.exports = calc;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-structure-factor-powder', {
    title: '구조 인자와 분말 회절 무늬',
    caption: '구조 단추로 관용 입방 세포(위의 작은 입체 그림, 끌어서 돌린다)를 고르고 격자 상수 a, 파장, 두 원자의 형상 인자 비 f_B/f_A(초록 A 자리 1, 보라 B 자리)를 바꾸어 보자. 아래 그래프는 2θ = 10°~150° 에 나타나는 반사를 막대로 그린 것으로, 높이는 같은 h² + k² + l² 에 속하는 모든 (hkl) 의 |S|² 를 더한 값(다중도 포함)에 로런츠–편광 인자 (1 + cos²2θ)/(sin²θ cosθ) 를 곱해(켜고 끌 수 있다) 가장 센 것을 100 으로 맞춘 것이다. f_B/f_A 를 1 로 옮기면 염화 나트륨은 격자 상수 a/2 인 단순 입방처럼(KCl), 염화 세슘은 체심 입방처럼 보이고, 섬아연석은 다이아몬드가 되어 h + k + l = 4m + 2 인 반사가 사라진다. 형상 인자의 각 의존, 열진동(디바이–발러 인자), 흡수는 무시했다. 맨 아래 표는 sin²θ 를 첫 봉우리 값으로 나눈 비와 h² + k² + l² 이다.',
    init: function (api) {
      var st = { key: 'fcc', a: 3.615, lam: 1.5406, r: 1, lp: true };
      var S3 = api.scene3d({ aspect: function (w) { return w < 560 ? 0.62 : 0.3; }, yaw: 0.55, pitch: 0.32, dist: 9, scale: 0.27, label: '관용 입방 세포의 원자 배치',
        draw: function (g, T) {
          var s = STR[st.key], pts = [];
          function img(list, typ) {
            list.forEach(function (p) {
              for (var dx = 0; dx <= 1; dx++) for (var dy = 0; dy <= 1; dy++) for (var dz = 0; dz <= 1; dz++) {
                var q = [p[0] + dx, p[1] + dy, p[2] + dz];
                if (q.every(function (c) { return c >= -1e-9 && c <= 1 + 1e-9; }) && !pts.some(function (o) { return Math.abs(o.q[0] - q[0]) + Math.abs(o.q[1] - q[1]) + Math.abs(o.q[2] - q[2]) < 1e-6; })) pts.push({ q: q, t: typ });
              }
            });
          }
          img(s.A.map(function (p) { return p.map(function (c) { return ((c % 1) + 1) % 1; }); }), 'A');
          img(s.B.map(function (p) { return p.map(function (c) { return ((c % 1) + 1) % 1; }); }), 'B');
          function W(q) { return [(q[1] - 0.5) * 2.4, (q[2] - 0.5) * 2.4, (q[0] - 0.5) * 2.4]; }   // 결정 z 위, x 앞
          for (var i = 0; i < 8; i++) for (var j = i + 1; j < 8; j++) {
            var u = [i & 1, (i >> 1) & 1, (i >> 2) & 1], v = [j & 1, (j >> 1) & 1, (j >> 2) & 1];
            if (Math.abs(u[0] - v[0]) + Math.abs(u[1] - v[1]) + Math.abs(u[2] - v[2]) === 1) g.line(W(u), W(v), T.figMuted, { width: 1 });
          }
          if (st.key === 'diamond' || st.key === 'zb') {
            pts.forEach(function (p) { pts.forEach(function (q) {
              var d = Math.hypot(p.q[0] - q.q[0], p.q[1] - q.q[1], p.q[2] - q.q[2]);
              if (p !== q && Math.abs(d - Math.sqrt(3) / 4) < 1e-6 && (st.key === 'diamond' ? p.q[0] + p.q[1] + p.q[2] < q.q[0] + q.q[1] + q.q[2] : p.t === 'A' && q.t === 'B')) g.line(W(p.q), W(q.q), T.figLine, { width: 3 });
            }); });
          }
          pts.forEach(function (p) {
            var rb = st.key === 'nacl' ? 0.16 : (st.key === 'cscl' ? 0.24 : 0.17);
            g.sphere(W(p.q), p.t === 'A' ? (st.key === 'nacl' ? 0.24 : 0.2) : rb, p.t === 'A' ? T.figGreen : T.figViolet, {});
          });
          g.text([-1.55, -1.45, 1.4], 'a', { size: 13, color: T.figMuted });
        } });
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.05 : 0.5; }, label: '분말 회절 막대 무늬와 sin²θ 비 표' });
      var ctx = cv.ctx;
      var rdS = api.readout('구조 '), rdN = api.readout('반사 수(2θ ≤ 150°) '), rdR = api.readout('f_B/f_A ');
      var gS = api.group(), btns = {};
      Object.keys(STR).forEach(function (key) {
        btns[key] = api.button(STR[key].name, function () { st.key = key; upd(); }, { toggle: true, parent: gS });
      });
      var gW = api.group();
      api.button('Cu Kα (1.5406 Å)', function () { st.lam = 1.5406; sL.input.value = st.lam; sL.input.dispatchEvent(new Event('input')); }, { parent: gW });
      api.button('Mo Kα (0.7107 Å)', function () { st.lam = 0.7107; sL.input.value = st.lam; sL.input.dispatchEvent(new Event('input')); }, { parent: gW });
      var bLP = api.button('로런츠–편광 인자', function (b) { st.lp = !st.lp; b.setAttribute('aria-pressed', st.lp); draw(); }, { toggle: true, parent: gW });
      bLP.setAttribute('aria-pressed', 'true');
      var sA = api.slider({ id: 'mj-structure-factor-powder-a', label: '격자 상수 a', min: 2.5, max: 6.5, step: 0.001, value: st.a, format: function (v) { return v.toFixed(3) + ' Å'; }, onInput: function (v) { st.a = v; draw(); } });
      var sR = api.slider({ id: 'mj-structure-factor-powder-r', label: '형상 인자 비 f_B/f_A', min: 0, max: 2, step: 0.01, value: st.r, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.r = v; draw(); } });
      var sL = api.slider({ id: 'mj-structure-factor-powder-lam', label: '파장 λ', min: 0.5, max: 2.5, step: 0.0001, value: st.lam, format: function (v) { return v.toFixed(4) + ' Å'; }, onInput: function (v) { st.lam = v; draw(); } });

      function upd() {
        Object.keys(btns).forEach(function (k) { btns[k].setAttribute('aria-pressed', k === st.key); });
        S3.redraw(); draw();
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
        ctx.clearRect(0, 0, w, h);
        var P = peaks(st.key, st.a, st.lam, st.r, st.lp, 150);
        var hasB = STR[st.key].B.length > 0;
        rdS.set(STR[st.key].name + (hasB ? ' (A 초록 + B 보라)' : ' (원자 한 종류)'));
        rdN.set(P.length + '개');
        rdR.set(hasB ? st.r.toFixed(2) : '이 구조에는 B 가 없다');
        var x0 = 44, x1 = w - 14, y0 = narrow ? 70 : 54, tblH = narrow ? 50 : 66, y1 = h - tblH - 36;
        function X(t) { return x0 + (t - 10) / 140 * (x1 - x0); }
        function Y(v) { return y1 - v / 100 * (y1 - y0); }
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.setLineDash([2, 4]);
        for (var t = 20; t <= 150; t += 10) { ctx.beginPath(); ctx.moveTo(X(t), y0); ctx.lineTo(X(t), y1); ctx.stroke(); }
        [25, 50, 75, 100].forEach(function (v) { ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke(); });
        ctx.setLineDash([]);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(x0, y0 - 6); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
        for (t = 10; t <= 150; t += narrow ? 20 : 10) ctx.fillText(String(t), X(t), y1 + 14);
        ctx.textAlign = 'right'; [0, 50, 100].forEach(function (v) { ctx.fillText(String(v), x0 - 5, Y(v) + 4); });
        ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('2θ (°)', (x0 + x1) / 2, y1 + 29);
        ctx.textAlign = 'left'; ctx.fillText('상대 세기', x0 + 4, y0 - 12 - (narrow ? 14 : 0));
        var lastX = -99, row = 0;
        P.forEach(function (p) {
          var x = X(p.tt), y = Y(p.rel);
          ctx.fillStyle = T.figBlue; ctx.fillRect(x - 1.8, y, 3.6, y1 - y);
          var lab = p.fam.join('/');
          row = (x - lastX < 13) ? row + 1 : 0; lastX = x;
          ctx.save(); ctx.translate(x + 4, Math.min(y, y1 - 4) - 4 - row * 0); ctx.rotate(-Math.PI / 2);
          ctx.fillStyle = p.rel < 0.5 ? T.figMuted : T.figInk; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'left';
          if (row < 2) ctx.fillText(lab, 0, row * 11);
          ctx.restore();
        });
        // 표
        var ty = h - tblH + 2, n = Math.min(P.length, narrow ? 6 : 10), cw = (x1 - x0 - 70) / Math.max(n, 1);
        ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
        ctx.fillText('h²+k²+l²', 4, ty + 14); ctx.fillText('sin²θ 비', 4, ty + 34);
        if (!narrow) ctx.fillText('2θ (°)', 4, ty + 54);
        ctx.font = '12px ' + T.fontMono; ctx.textAlign = 'center';
        var s1 = P.length ? Math.pow(Math.sin(P[0].tt / 2 * Math.PI / 180), 2) : 1;
        for (var i = 0; i < n; i++) {
          var cx = x0 + 70 + cw * (i + 0.5), sn = Math.pow(Math.sin(P[i].tt / 2 * Math.PI / 180), 2);
          ctx.fillText(String(P[i].N), cx, ty + 14); ctx.fillText((sn / s1).toFixed(2), cx, ty + 34);
          if (!narrow) ctx.fillText(P[i].tt.toFixed(2), cx, ty + 54);
        }
      }
      api.onResize(draw);
      if (api.onTheme) api.onTheme(draw);
      upd();
    },
  });
})();
