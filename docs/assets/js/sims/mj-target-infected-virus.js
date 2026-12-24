/* 면역학 8 면역과 질병: 표적 세포–감염 세포–자유 입자 세 변수 동역학 — 정상 상태와 차단 뒤 감소 기울기를 읽는다 */
Sims.register('mj-target-infected-virus', {
  title: '세 칸 동역학 — 정상 상태와 감소 기울기',
  caption: '숙주 쪽의 수지만 세 칸으로 센다: 표적 세포 dT/dt = λ − dT − βVT, 감염 세포 dI/dt = βVT − δI, 자유 입자 dV/dt = pI − cV. ' +
    '화면 위의 R₀ = βpλ/(cδd), T* = cδ/(pβ), I* = (λ − dT*)/δ, V* = pI*/c 는 슬라이더 값에서 바로 계산한 것이다. λ 를 바꾸어도 T* 가 꼼짝하지 않는 것을 확인해 보자. ' +
    '‘새 감염 차단’ 을 누르면 그 시점부터 β = 0 이 되고, 그 뒤 V 곡선에 접선을 그어 기울기에서 읽은 δ 와 슬라이더에 넣은 δ 를 나란히 보여 준다(느린 쪽 기울기가 감염 세포의 수명을 말한다). ' +
    'R₀ 를 1 보다 작게 맞추면 감염이 자리를 잡지 못하고 사라진다. ' +
    '모수는 **설명용**으로 고른 값이고 어떤 특정 바이러스의 값이 아니다. 특히 이 모수에서 I*/T* 는 몇 %로, 실제로 보고되는 값보다 큰 편이다. 숫자는 모두 가상이며 진단·치료와 무관한 수학 모형이다.',
  init: function (api) {
    var D = { llam: 4.5, ld: -1.7, lbeta: -7.4, p: 600, delta: 0.80, c: 25 };
    var P = { llam: D.llam, ld: D.ld, lbeta: D.lbeta, p: D.p, delta: D.delta, c: D.c };
    var S, loop, T0, TMAX0 = 60;
    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.15 : 0.56; },
      label: '표적 세포·감염 세포·자유 입자의 수를 시간에 대해 반로그로 그린 그래프',
    });
    var ctx = cv.ctx;
    var rT = api.readout('시간  '), rR0 = api.readout('R₀  '), rTs = api.readout('T*  '),
        rIs = api.readout('I*, V*  '), rNow = api.readout('지금  '), rSl = api.readout('차단 뒤 기울기  ');

    function sup(e) { var m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(e).split('').map(function (c) { return m[c]; }).join(''); }
    function sci(v) {
      if (!(v > 0)) return '0';
      var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
      if (m >= 9.95) { m /= 10; e++; }
      return (e >= -1 && e <= 3) ? (v >= 100 ? String(Math.round(v)) : v.toFixed(2)) : m.toFixed(2) + '×10' + sup(e);
    }
    function fexp(v) { var e = Math.floor(v + 1e-9), m = Math.pow(10, v - e); return (Math.abs(m - 1) < 1e-6 ? '' : m.toFixed(1) + '×') + '10' + sup(e); }
    function pars() { return { lam: Math.pow(10, P.llam), d: Math.pow(10, P.ld), beta: Math.pow(10, P.lbeta), p: P.p, delta: P.delta, c: P.c }; }
    function eq() {
      var q = pars();
      var T0e = q.lam / q.d, Ts = q.c * q.delta / (q.p * q.beta);
      var R0 = T0e / Ts, Is = (q.lam - q.d * Ts) / q.delta, Vs = q.p * Is / q.c;
      return { T0: T0e, Ts: Ts, R0: R0, Is: Is, Vs: Vs };
    }
    function newRun() {
      var q = pars();
      return { t: 0, T: q.lam / q.d, I: 0, V: 1, hist: [], last: -1, block: null, tmax: TMAX0, done: false };
    }
    function deriv(y, blocked) {
      var q = pars(), b = blocked ? 0 : q.beta;
      return [q.lam - q.d * y[0] - b * y[2] * y[0], b * y[2] * y[0] - q.delta * y[1], q.p * y[1] - q.c * y[2]];
    }
    function step(dt) {
      var y = [S.T, S.I, S.V], bl = S.block != null;
      function add(a, k, h) { return [a[0] + k[0] * h, a[1] + k[1] * h, a[2] + k[2] * h]; }
      var k1 = deriv(y, bl), k2 = deriv(add(y, k1, dt / 2), bl), k3 = deriv(add(y, k2, dt / 2), bl), k4 = deriv(add(y, k3, dt), bl);
      for (var i = 0; i < 3; i++) y[i] += dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
      S.T = Math.max(0, y[0]); S.I = Math.max(0, y[1]); S.V = Math.max(0, y[2]);
      S.t += dt;
      if (S.t >= S.tmax) { if (S.tmax < 240) S.tmax += 60; else S.done = true; }
    }
    function record(force) {
      if (!force && S.t - S.last < 0.05) return;
      S.last = S.t;
      S.hist.push([S.t, S.T, S.I, S.V]);
    }
    function slope() {
      if (S.block == null) return null;
      var a = S.block + 0.6, b = S.t;
      if (b - a < 0.8) return null;
      var pts = S.hist.filter(function (r) { return r[0] >= a && r[0] <= b && r[3] > 1e-8; });
      if (pts.length < 5) return null;
      var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
      pts.forEach(function (r) { var x = r[0], y = Math.log10(r[3]); sx += x; sy += y; sxx += x * x; sxy += x * y; });
      var m = (n * sxy - sx * sy) / (n * sxx - sx * sx);
      return { m: m, delta: -m * Math.LN10, a: a, b: b, c: sy / n - m * (sx / n) };
    }

    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T0.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y); }
    function draw() {
      var T = T0 = api.tokens(), w = cv.w, h = cv.h, E = eq();
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var padL = narrow ? 42 : 54, padR = narrow ? 10 : 150, padT = 22, padB = 34;
      var x0 = padL, y0 = padT, pw = w - padL - padR, ph = h - padT - padB;
      var LO = 0, HI = 8;
      var X = function (t) { return x0 + t / S.tmax * pw; };
      var Y = function (v) { var l = v > 0 ? Math.log10(v) : LO; return y0 + ph - (Math.min(HI, Math.max(LO, l)) - LO) / (HI - LO) * ph; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      for (var e = LO; e <= HI; e++) {
        ctx.beginPath(); ctx.moveTo(x0, Y(Math.pow(10, e))); ctx.lineTo(x0 + pw, Y(Math.pow(10, e))); ctx.stroke();
        if (e % 2 === 0) txt('10' + sup(e), x0 - 5, Y(Math.pow(10, e)) + 4, T.figMuted, 'right', false, 11);
      }
      var tstep = S.tmax > 120 ? 60 : S.tmax > 60 ? 20 : 10;
      for (var tt = 0; tt <= S.tmax + 0.001; tt += tstep) {
        ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(X(tt), y0); ctx.lineTo(X(tt), y0 + ph); ctx.stroke();
        txt(String(Math.round(tt)), X(tt), y0 + ph + 15, T.figMuted, 'center', false, 11);
      }
      txt('시간 (일)', x0 + pw / 2, y0 + ph + 29, T.figMuted, 'center', false, 11);
      txt('단위 부피당 수 (로그)', x0 - (narrow ? 38 : 50), y0 - 8, T.figMuted, 'left', false, 11);
      // 정상 상태 점선
      if (E.R0 > 1 && E.Is > 0) {
        [[E.Ts, T.figGreen, 'T*'], [E.Is, T.figAmber, 'I*'], [E.Vs, T.figRed, 'V*']].forEach(function (q) {
          ctx.strokeStyle = q[1]; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(x0, Y(q[0])); ctx.lineTo(x0 + pw, Y(q[0])); ctx.stroke(); ctx.setLineDash([]);
          txt(q[2], x0 + pw + 3, Y(q[0]) + 4, q[1], 'left', true, 11);
        });
      }
      // 차단 표시
      if (S.block != null) {
        ctx.strokeStyle = T.figInk; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(X(S.block), y0); ctx.lineTo(X(S.block), y0 + ph); ctx.stroke(); ctx.setLineDash([]);
        var bl = X(S.block) < x0 + 100;
        txt('차단 (β = 0)', X(S.block) + (bl ? 5 : -5), y0 + 12, T.figInk, bl ? 'left' : 'right', true, 11);
      }
      // 곡선
      [[1, T.figGreen, 'T'], [2, T.figAmber, 'I'], [3, T.figRed, 'V']].forEach(function (q) {
        ctx.strokeStyle = q[1]; ctx.lineWidth = 2.2; ctx.beginPath();
        var on = false;
        S.hist.forEach(function (r) {
          if (r[q[0]] > 1) { var xx = X(r[0]), yy = Y(r[q[0]]); if (on) ctx.lineTo(xx, yy); else { ctx.moveTo(xx, yy); on = true; } } else on = false;
        });
        ctx.stroke();
        var lastp = null;
        for (var i = S.hist.length - 1; i >= 0; i--) { if (S.hist[i][q[0]] > 1) { lastp = S.hist[i]; break; } }
        if (lastp) txt(q[2], X(lastp[0]) + 4, Y(lastp[q[0]]) - 4, q[1], 'left', true, 12);
      });
      // 접선
      var sl = slope();
      if (sl) {
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.6; ctx.setLineDash([2, 3]);
        var xa = sl.a - 0.4, xb = Math.min(S.tmax, sl.b + 0.8);
        ctx.beginPath();
        ctx.moveTo(X(xa), Y(Math.pow(10, sl.c + sl.m * xa)));
        ctx.lineTo(X(xb), Y(Math.pow(10, sl.c + sl.m * xb)));
        ctx.stroke(); ctx.setLineDash([]);
      }
      // 오른쪽 값판
      if (!narrow) {
        var bx = x0 + pw + 22, by = y0 + 6;
        txt('T* = cδ / pβ', bx, by, T.figInk, 'left', true, 12);
        txt('(λ 와 무관)', bx, by + 17, T.figMuted, 'left', false, 11);
        txt('T* = ' + sci(E.Ts), bx, by + 36, T.figGreen, 'left', true, 12);
        txt('I* = ' + (E.R0 > 1 ? sci(E.Is) : '–'), bx, by + 54, T.figAmber, 'left', true, 12);
        txt('V* = ' + (E.R0 > 1 ? sci(E.Vs) : '–'), bx, by + 72, T.figRed, 'left', true, 12);
        txt('I*/T* = ' + (E.R0 > 1 ? (E.Is / E.Ts * 100).toFixed(1) + ' %' : '–'), bx, by + 92, T.figMuted, 'left', false, 11);
        txt('R₀ = ' + E.R0.toFixed(2), bx, by + 116, E.R0 > 1 ? T.figInk : T.figMuted, 'left', true, 13);
        txt(E.R0 > 1 ? '자리를 잡는다' : '사라진다', bx, by + 133, T.figMuted, 'left', false, 11);
      }
      rT.set(S.t.toFixed(1) + ' 일' + (S.done ? ' (끝)' : ''));
      rR0.set(E.R0.toFixed(2) + (E.R0 > 1 ? '' : ' — 감염이 사라진다'));
      rTs.set(sci(E.Ts) + '  (λ 를 바꾸어도 그대로)');
      rIs.set(E.R0 > 1 ? sci(E.Is) + ',  ' + sci(E.Vs) + '   I*/T* = ' + (E.Is / E.Ts * 100).toFixed(1) + ' %' : '–');
      rNow.set('T ' + sci(S.T) + ',  I ' + sci(S.I) + ',  V ' + sci(S.V));
      rSl.set(sl ? 'log₁₀V 기울기 ' + sl.m.toFixed(3) + ' /일  →  읽은 δ = ' + sl.delta.toFixed(2) + '  (넣은 δ = ' + P.delta.toFixed(2) + ')'
        : S.block == null ? '아직 차단하지 않았다' : '조금 더 기다린다');
    }

    function run(sec) {
      var dt = 0.002, n = Math.min(24000, Math.round(sec * 6 / dt));
      for (var i = 0; i < n && !S.done; i++) { step(dt); record(); }
      record(true);
    }
    function restart() { S = newRun(); record(true); draw(); if (!api.reduced) loop.play(); }

    var SD = {};
    SD.llam = api.slider({ id: 'mj-target-infected-virus-lam', label: '공급 λ (/mL/일)', min: 3, max: 5, step: 0.05, value: P.llam, format: fexp, onInput: function (v) { P.llam = v; draw(); } });
    SD.ld = api.slider({ id: 'mj-target-infected-virus-d', label: '표적 세포의 자연 소실 d (/일)', min: -3, max: -1, step: 0.05, value: P.ld, format: fexp, onInput: function (v) { P.ld = v; draw(); } });
    SD.lbeta = api.slider({ id: 'mj-target-infected-virus-beta', label: '감염률 β (mL/일)', min: -9, max: -6, step: 0.05, value: P.lbeta, format: fexp, onInput: function (v) { P.lbeta = v; draw(); } });
    SD.p = api.slider({ id: 'mj-target-infected-virus-p', label: '생산 p (/일)', min: 50, max: 2000, step: 10, value: P.p, format: function (v) { return String(v); }, onInput: function (v) { P.p = v; draw(); } });
    SD.delta = api.slider({ id: 'mj-target-infected-virus-delta', label: '감염 세포의 제거 δ (/일)', min: 0.1, max: 2, step: 0.01, value: P.delta, format: function (v) { return v.toFixed(2); }, onInput: function (v) { P.delta = v; draw(); } });
    SD.c = api.slider({ id: 'mj-target-infected-virus-c', label: '입자의 제거 c (/일)', min: 5, max: 50, step: 1, value: P.c, format: function (v) { return String(v); }, onInput: function (v) { P.c = v; draw(); } });

    var g = api.group();
    api.button('새 감염으로 다시 시작', function () { restart(); }, { primary: true, parent: g });
    api.button('재생 / 멈춤', function () { if (loop.playing) loop.pause(); else if (!S.done) loop.play(); }, { parent: g });
    api.button('새 감염 차단 (β = 0)', function () { if (S.block == null) { S.block = S.t; draw(); } }, { parent: g });
    api.button('30일 빨리 감기', function () { run(5); draw(); }, { parent: g });
    api.button('처음 모수로', function () { Object.keys(D).forEach(function (k) { SD[k].set(D[k]); }); restart(); }, { parent: g });

    loop = api.loop(function (dt) { var n = Math.min(0.05, dt) * 6 / 0.002; for (var i = 0; i < n && !S.done; i++) { step(0.002); record(); } record(true); draw(); if (S.done) loop.pause(); });
    api.onResize(draw); api.onTheme(draw);
    S = newRun(); record(true);
    if (api.reduced) { run(12); }
    draw();
  },
});
