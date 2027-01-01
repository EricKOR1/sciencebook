/* 천문·천체물리학 11: 우주를 조합해 보기 — 프리드만 방정식을 풀어 a(t), 나이, 감속 매개변수를 낸다 */
Sims.register('mj-universe-mixer', {
  title: '우주를 조합해 보기 — 내용물이 정하는 팽창과 나이',
  caption: '물질과 우주 상수의 몫을 바꾸면 지금(a = 1)을 지나는 곡선이 어떻게 굽는지 보자. 곡선이 왼쪽에서 a = 0 에 닿는 자리부터 지금까지가 그 우주의 나이이다. 가는 점선은 늘 그대로 있는 기준 모형(0.31, 0.69, H₀ = 70)이다. H₀ 만 바꾸면 모양은 그대로이고 시간 축만 늘거나 준다. 완전히 고른 우주의 프리드만 방정식을 수치로 풀었고, 암흑 에너지는 우주 상수로 두었다. 우주 상수의 몫이 음수이거나 아주 큰 조합은 관측과 맞지 않지만 식의 성질을 보려고 넣었다.',
  init: function (api) {
    var P = 'mj-universe-mixer-', OR = 8.5e-5, TMAX = 250, AMAX = 3;
    var s = { m: 0.60, l: 0.20, h: 62, rad: false };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.52; }, label: '시간에 따른 척도 인자 곡선' }), ctx = cv.ctx;
    var rK = api.readout('곡률의 몫 Ω_k'), rT = api.readout('우주의 나이'), rQ = api.readout('감속 매개변수 q₀'), rE = api.readout('물질 = 암흑 에너지'), rA = api.readout('가속이 시작된 때'), rF = api.readout('앞날');

    // ȧ² (단위 H0²)
    function f(a, u) { return u.r / (a * a) + u.m / a + u.k + u.l * a * a; }
    function acc(a, u) { return -u.r / (a * a * a) - u.m / (2 * a * a) + u.l * a; }
    function bis(g, a, b) { var ga = g(a); for (var i = 0; i < 80; i++) { var c = (a + b) / 2; if ((g(c) > 0) === (ga > 0)) a = c; else b = c; } return (a + b) / 2; }
    function solve(m, l, rad) {
      var r = rad ? OR : 0, k = 1 - m - l - r; if (Math.abs(k) < 1e-9) k = 0;
      var u = { m: m, l: l, r: r, k: k }, i, a;
      var g = function (x) { return f(x, u); };
      u.turnPast = 0; u.turnFuture = 0;
      // 과거·미래에 ȧ = 0 이 되는 척도 인자 찾기
      for (i = 1; i <= 4000; i++) { a = 1 - i / 4000.5; if (g(a) <= 0) { u.turnPast = bis(g, a, a + 1 / 4000.5); break; } }
      for (i = 1; i <= 6000; i++) { var a0 = Math.pow(1e4, (i - 1) / 6000); a = Math.pow(1e4, i / 6000); if (g(a) <= 0) { u.turnFuture = bis(g, a0, a); break; } }
      // 나이: a = s² 로 바꾸어 심프슨 공식
      if (u.turnPast || (m === 0 && r === 0 && k <= 0)) u.age = Infinity;
      else {
        var N = 4000, S = 0, h = 1 / N, q = function (x) { if (x === 0) return r ? 0 : (m ? 0 : 0); return 2 * x / Math.sqrt(f(x * x, u)); };
        for (i = 0; i <= N; i++) S += (i === 0 || i === N ? 1 : i % 2 ? 4 : 2) * q(i * h);
        u.age = S * h / 3;
      }
      u.q0 = m / 2 + r - l;
      // 물질 = 우주 상수, 가속의 시작
      u.aEq = l > 0 && m > 0 ? Math.pow(m / l, 1 / 3) : 0;
      u.aAcc = 0;
      if (l > 0 && (m > 0 || r > 0)) u.aAcc = bis(function (x) { return acc(x, u); }, 1e-6, 1e4);
      u.pts = curve(u);
      return u;
    }
    function curve(u) {   // 지금에서 앞뒤로 룽게–쿠타 적분, 시간 단위 1/H0
      function go(dir) {
        var a = 1, v = 1, t = 0, out = [], lim = TMAX / 100 * 1.02 * 1.0;
        for (var i = 0; i < 20000 && Math.abs(t) < lim * 1.3 && a < 40; i++) {
          var h = dir * 0.01 * Math.min(1, a, a / Math.max(Math.abs(v), 1e-3));
          var k1 = acc(a, u), a2 = a + h * v / 2, v2 = v + h * k1 / 2, k2 = acc(a2, u), a3 = a + h * v2 / 2, v3 = v + h * k2 / 2, k3 = acc(a3, u), a4 = a + h * v3, v4 = v + h * k3, k4 = acc(a4, u);
          a += h * (v + 2 * v2 + 2 * v3 + v4) / 6; v += h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; t += h;
          if (a < 0.004) { out.push([t, 0]); u[dir < 0 ? 'zeroPast' : 'zeroFuture'] = t; break; }
          out.push([t, a]);
        }
        return out;
      }
      return go(-1).reverse().concat([[0, 1]], go(1));
    }
    var REF = solve(0.31, 0.69, false), U;
    function TH(h) { return 9780 / h; }   // 허블 시간(억 년)

    function slider(id, label, min, max, step, val, fmt, key) {
      return api.slider({ id: P + id, label: label, min: min, max: max, step: step, value: val, format: fmt, onInput: function (v) { s[key] = v; update(); } });
    }
    function n2(v) { return (v < -0.0005 ? '−' : '') + Math.abs(v).toFixed(2); }
    slider('m', '물질 Ω_m', 0, 2, 0.01, s.m, n2, 'm');
    slider('l', '우주 상수 Ω_Λ', -0.5, 1.5, 0.01, s.l, n2, 'l');
    slider('h', 'H₀ (km/(s·Mpc))', 50, 90, 0.1, s.h, function (v) { return v.toFixed(1); }, 'h');
    api.button('복사 넣기 (Ω_r = 8.5×10⁻⁵)', function (b) { s.rad = !s.rad; b.setAttribute('aria-pressed', s.rad ? 'true' : 'false'); update(); }, { toggle: true, pressed: false });

    function when(a) {
      var z = 1 / a - 1;
      if (Math.abs(z) < 0.005) return '바로 지금';
      if (a < 1) return u0(U) && a < U.turnPast ? '그런 때가 없다' : 'z = ' + (z < 10 ? z.toFixed(2) : z.toFixed(0));
      return U.turnFuture && a > U.turnFuture ? '그런 때가 없다' : '앞으로 a = ' + a.toFixed(2) + ' 일 때';
    }
    function u0(u) { return u.turnPast > 0; }
    function update() {
      U = solve(Math.round(s.m * 100) / 100, Math.round(s.l * 100) / 100, s.rad);
      var flat = Math.abs(U.k) < 5e-4;
      rK.set((flat ? '0' : n2(U.k).replace(/^(−?)0\.00$/, '0')) + (flat ? ' (편평)' : U.k > 0 ? ' (k < 0, 음의 곡률)' : ' (k > 0, 양의 곡률)'));
      rT.set(isFinite(U.age) ? (U.age * TH(s.h)).toFixed(0) + '억 년' : 'a = 0 을 지나지 않는다');
      var q = U.q0; rQ.set((q < -0.0005 ? '−' : '') + Math.abs(q).toFixed(3).replace(/0$/, '') + (Math.abs(q) < 0.0005 ? ' (일정한 팽창)' : q < 0 ? ' (가속)' : ' (감속)'));
      rE.set(U.aEq ? when(U.aEq) : U.m > 0 ? '그런 때가 없다' : '물질이 없다');
      rA.set(U.aAcc ? when(U.aAcc) : U.l > 0 ? '늘 가속' : '가속하지 않는다');
      rF.set(U.turnFuture ? '되돌아온다 (a 의 최댓값 ' + U.turnFuture.toFixed(2) + ')' : '끝없이 늘어난다');
      draw();
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, L = 42, R = w - 12, t0 = 14, B = h - 42;
      var X = function (t) { return L + (t + TMAX) / (2 * TMAX) * (R - L); }, Y = function (a) { return B - a / AMAX * (B - t0); };
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]);
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, t0, R - L, B - t0);
      ctx.font = (small ? 11 : 12) + 'px ' + T.fontBody; ctx.lineWidth = 0.6; ctx.strokeStyle = T.figLine; ctx.fillStyle = T.figMuted;
      var t, a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      for (t = -TMAX; t <= TMAX; t += 50) {
        ctx.beginPath(); ctx.moveTo(X(t), t0); ctx.lineTo(X(t), B); ctx.stroke();
        if (!small || t % 100 === 0) ctx.fillText(t === 0 ? '지금' : String(t).replace('-', '−'), Math.min(X(t), w - 16), B + 16);
      }
      ctx.textAlign = 'right'; for (a = 0; a <= AMAX; a += 0.5) { ctx.beginPath(); ctx.moveTo(L, Y(a)); ctx.lineTo(R, Y(a)); ctx.stroke(); ctx.fillText(a % 1 ? a.toFixed(1) : a, L - 6, Y(a) + 4); }
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.fillText('지금부터 잰 시간 (억 년, 왼쪽이 과거)', (L + R) / 2, B + 34);
      ctx.save(); ctx.translate(12, (t0 + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('척도 인자 a', 0, 0); ctx.restore();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(0), t0); ctx.lineTo(X(0), B); ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.rect(L, t0 - 2, R - L, B - t0 + 4); ctx.clip();
      function path(u, H, col, lw, dash) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash); ctx.beginPath(); u.pts.forEach(function (p, i) { var x = X(p[0] * TH(H)), y = Y(Math.min(p[1], 30)); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke(); ctx.setLineDash([]); }
      path(REF, 70, T.figMuted, 1.8, [3, 4]); path(U, s.h, T.figBlue, 3, []);
      ctx.restore();
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(X(0), Y(1), 4.5, 0, 7); ctx.fill();
      // 범례
      var bx = L + 10, by = t0 + 10; ctx.fillStyle = T.figPaper; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillRect(bx, by, 152, 44); ctx.strokeRect(bx, by, 152, 44);
      ctx.textAlign = 'left'; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx + 8, by + 14); ctx.lineTo(bx + 36, by + 14); ctx.stroke();
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.8; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(bx + 8, by + 32); ctx.lineTo(bx + 36, by + 32); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figInk; ctx.fillText('조합한 우주', bx + 44, by + 18); ctx.fillText('기준 모형', bx + 44, by + 36);
      function tag(str, x, y) { ctx.font = '600 ' + (small ? 11 : 12) + 'px ' + T.fontBody; var tw = ctx.measureText(str).width + 12; x = Math.max(L + 4, Math.min(R - tw - 4, x - tw / 2)); ctx.fillStyle = T.figPaper; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.fillRect(x, y - 13, tw, 19); ctx.strokeRect(x, y - 13, tw, 19); ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText(str, x + 6, y + 1); }
      if (isFinite(U.age)) {
        var ax = U.age * TH(s.h);
        if (ax <= TMAX) { ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(-ax), Y(0), 5, 0, 7); ctx.fill(); ctx.stroke(); tag('나이 ' + ax.toFixed(0) + '억 년', X(-ax / 2), B - 8); }
        else tag('a = 0 은 왼쪽 밖 (나이 ' + ax.toFixed(0) + '억 년)', L + 90, B - 8);
      } else tag('a = 0 을 지나지 않는다', X(-TMAX / 2), B - 8);
    }
    api.onResize(draw); update();
  },
});
