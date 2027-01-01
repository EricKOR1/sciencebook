/* 해양학 3 ⑧⑨: 바람이 모는 환류 — 스톰멜·뭉크 모형을 sin(πy/Ly) 로 변수 분리한 정확한 해.
   스톰멜: α(X″ − l²X) + βX′ = −F,  뭉크: A_h(X⁗ − 2l²X″ + l⁴X) − βX′ = F,  F = πτ0/(ρ0 Ly), l = π/Ly, ψ = ±X(x) sin(πy/Ly) (북반구 +).
   경계층 근사해(점선): 스톰멜 ψ0(1 − x/Lx − e^(−x/δS)), 뭉크는 경계층의 몫만 (2/√3)(ψ0/δM) e^(−ξ/2) sin(√3ξ/2) (x/Lx 무시). */
Sims.register('mj-wind-driven-gyre', {
  title: '바람이 모는 환류 만들기 — 경계류는 왜 서쪽에 붙는가',
  caption: '「반구」를 바꾸어 도는 방향과 경계류의 자리를 견주고, 「베타 효과」를 꺼 보자. 그다음 마찰을 바꾸며 경계류의 폭과 속력, 흐름 함수의 최댓값 가운데 무엇이 많이 달라지고 무엇이 덜 달라지는지 적어 보자. 반구를 바꾸면 도는 방향은 뒤집히지만 경계류는 그대로 서쪽이고, 베타 효과를 끄면 동서로 대칭이 된다. ' +
    '모형의 가정: 바닥이 평평하고 정상 상태이며, 관성과 해안의 모양은 무시한다. 분지는 동서 6000 km, 남북 3000 km, 가운데 위도는 30°이고 f 는 남북으로 곧게 변한다. 속력은 수송을 깊이 1000 m 로 고르게 나눈 값이다. 뭉크 모형은 동·서 벽에서 물이 미끄러지지 않고 남·북 경계에서는 미끄러진다고 두었다. 실선은 남북 방향의 마찰까지 넣은 정확한 해, 점선은 본문의 경계층 근사해(뭉크는 경계층의 몫만)이다. 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-wind-driven-gyre', LX = 6e6, LY = 3e6, D = 1000, RHO = 1025, B30 = 2 * 7.292e-5 * Math.cos(Math.PI / 6) / 6.371e6, l = Math.PI / LY, DAY = 86400;
    var st = { tau: 0.10, al: 2, ah: 2000, munk: false, beta: true, north: true }, S, run = false, P = [];

    function solve(M) {            // 작은 연립방정식(부분 피벗)
      var n = M.length, i, j, k, p, t;
      for (i = 0; i < n; i++) {
        for (p = i, j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j;
        t = M[i]; M[i] = M[p]; M[p] = t;
        for (j = 0; j < n; j++) if (j !== i) { t = M[j][i] / M[i][i]; for (k = i; k <= n; k++) M[j][k] -= t * M[i][k]; }
      }
      return M.map(function (r, q) { return r[n] / r[q]; });
    }
    function bis(f, a, b) { var fa = f(a) > 0; for (var i = 0; i < 200; i++) { var m = (a + b) / 2; if ((f(m) > 0) === fa) a = m; else b = m; } return (a + b) / 2; }
    function model() {
      var F = Math.PI * st.tau / (RHO * LY), b = st.beta ? B30 : 0, r = {}, c, Pp;
      r.psi0 = st.beta ? F * LX / b : NaN;
      if (!st.munk) {
        var a = st.al * 1e-6, q = Math.sqrt(b * b + 4 * a * a * l * l), m1 = 2 * a * l * l / (b + q), m2 = -(b + q) / (2 * a); Pp = F / (a * l * l);
        c = solve([[Math.exp(-m1 * LX), 1, -Pp], [1, Math.exp(m2 * LX), -Pp]]);
        r.X = function (x) { return Pp + c[0] * Math.exp(m1 * (x - LX)) + c[1] * Math.exp(m2 * x); };
        r.V = function (x) { return c[0] * m1 * Math.exp(m1 * (x - LX)) + c[1] * m2 * Math.exp(m2 * x); };
        r.d = st.beta ? a / b : NaN;
        if (st.beta) { r.aV = function (x) { return r.psi0 * (Math.exp(-x / r.d) / r.d - 1 / LX); }; r.aMax = r.aV(0); r.aXm = 0; r.aTurn = r.d * Math.log(LX / r.d); r.aPsi = r.psi0 * (1 - r.d / LX * (1 + Math.log(LX / r.d))); }
      } else {
        var A = st.ah; Pp = F / (A * Math.pow(l, 4));
        if (!st.beta) {
          var h = LX / 2, ch = Math.cosh(l * h), sh = Math.sinh(l * h); c = solve([[ch, h * sh, 1], [l * sh, sh + h * l * ch, 0]]);
          r.X = function (x) { var s = x - h; return Pp * (1 - c[0] * Math.cosh(l * s) - c[1] * s * Math.sinh(l * s)); };
          r.V = function (x) { var s = x - h; return -Pp * (c[0] * l * Math.sinh(l * s) + c[1] * (Math.sinh(l * s) + s * l * Math.cosh(l * s))); };
          r.d = NaN;
        } else {
          var g = b / A, f = function (m) { var z = m * m - l * l; return z * z - g * m; }, r1 = bis(f, 0, l), r2 = bis(f, l, 10 * l + 2 * Math.cbrt(g));
          var p = -(r1 + r2) / 2, w = Math.sqrt(Math.pow(l, 4) / (r1 * r2) - p * p), e1 = Math.exp(-r1 * LX), e2 = Math.exp(-r2 * LX), eL = Math.exp(p * LX), cs = Math.cos(w * LX), sn = Math.sin(w * LX);
          c = solve([[e1, e2, 1, 0, -Pp], [r1 * e1, r2 * e2, p, w, 0], [1, 1, eL * cs, eL * sn, -Pp], [r1, r2, eL * (p * cs - w * sn), eL * (p * sn + w * cs), 0]]);
          r.X = function (x) { return Pp + c[0] * Math.exp(r1 * (x - LX)) + c[1] * Math.exp(r2 * (x - LX)) + Math.exp(p * x) * (c[2] * Math.cos(w * x) + c[3] * Math.sin(w * x)); };
          r.V = function (x) { var C = Math.cos(w * x), N = Math.sin(w * x); return c[0] * r1 * Math.exp(r1 * (x - LX)) + c[1] * r2 * Math.exp(r2 * (x - LX)) + Math.exp(p * x) * (c[2] * (p * C - w * N) + c[3] * (p * N + w * C)); };
          r.d = Math.cbrt(A / b); var q3 = Math.sqrt(3);
          r.aV = function (x) { var z = x / r.d; return 2 / q3 * r.psi0 / r.d * Math.exp(-z / 2) * Math.sin(q3 * z / 2); };
          r.aXm = 2 * Math.PI / (3 * q3) * r.d; r.aMax = r.aV(r.aXm); r.aTurn = 2 * Math.PI / q3 * r.d; r.aPsi = r.psi0 * (1 + Math.exp(-Math.PI / q3));
        }
      }
      var i, x, v; r.vm = 0; r.xm = 0; r.turn = NaN;
      for (i = 0; i <= 12000; i++) { x = LX * i / 12000; v = r.V(x); if (v > r.vm) { r.vm = v; r.xm = x; } if (isNaN(r.turn) && i && v < 0 && r.vm > 0) r.turn = x - LX / 12000 * v / (v - r.V(x - LX / 12000)); }
      r.psi = r.X(r.turn); return r;
    }
    var sg = function () { return st.north ? 1 : -1; };
    function vel(x, y) { var s = sg() / D; return [-s * S.X(x) * l * Math.cos(l * y), s * S.V(x) * Math.sin(l * y)]; }   // u = −∂ψ/∂y, v = ∂ψ/∂x

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.42 : 0.80; }, label: '위에서 본 직사각형 분지의 흐름 함수 등치선과 떠다니는 입자, 그리고 가운데 위도의 남북 유속 단면.' }), ctx = cv.ctx;
    var o0 = api.readout('스베르드럽 수송 ψ₀ '), oD = api.readout('경계층의 폭 규모 '), oP = api.readout('정확한 해: 흐름 함수의 최대 크기 '), oV = api.readout('정확한 해: 가장 빠른 북향·남향 경계류 '), oT = api.readout('정확한 해: 흐름이 바뀌는 자리 '), oA = api.readout('근사해(점선) ');
    function sl(k, lab, a, b, s, f) { return api.slider({ id: ID + '-' + k, label: lab, min: a, max: b, step: s, value: st[k], format: f, onInput: function (v) { st[k] = v; upd(); } }); }
    sl('tau', '바람 응력의 진폭 τ₀', 0.02, 0.20, 0.01, function (v) { return v.toFixed(2) + ' N/m²'; });
    var sA = sl('al', '스톰멜의 마찰 계수 α', 0.5, 8, 0.1, function (v) { return v.toFixed(1) + ' × 10⁻⁶ s⁻¹'; }), sH = sl('ah', '뭉크의 수평 에디 점성 계수', 1000, 20000, 500, function (v) { return v + ' m²/s'; });
    var g = api.group();
    var bS = api.button('스톰멜 모형', function () { st.munk = false; upd(); }, { toggle: true, parent: g }), bM = api.button('뭉크 모형', function () { st.munk = true; upd(); }, { toggle: true, parent: g });
    var g2 = api.group(), bB = api.button('베타 효과', function () { st.beta = !st.beta; upd(); }, { toggle: true, parent: g2 }), bH = api.button('반구: 북반구', function () { st.north = !st.north; upd(); }, { parent: g2 });
    var bP = api.button('입자 움직이기', function () { run = !run; bP.textContent = run ? '입자 멈추기' : '입자 움직이기'; if (run) loop.play(); else loop.pause(); }, { primary: true, parent: g2 });

    var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var i0 = 0; i0 < 130; i0++) P.push([rnd() * LX, rnd() * LY, []]);
    function rate() { return Math.min(80, 1.6e6 / (S.vm / D) / DAY); }        // 화면 1초에 지나는 날수
    function move(dt) {
      var h = dt * rate() * DAY / 4;
      P.forEach(function (q) {
        for (var k = 0; k < 4; k++) { var a = vel(q[0], q[1]), b = vel(q[0] + a[0] * h / 2, q[1] + a[1] * h / 2); q[0] = Math.max(2e3, Math.min(LX - 2e3, q[0] + b[0] * h)); q[1] = Math.max(2e3, Math.min(LY - 2e3, q[1] + b[1] * h)); }
        q[2].push([q[0], q[1]]); if (q[2].length > 14) q[2].shift();
      });
    }
    function f2(v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(2); }
    function nice(v) { var e = Math.pow(10, Math.floor(Math.log10(v))), m = v / e; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e; }
    var big = function (v) { return v >= 100 ? v.toPrecision(2) * 1 + '' : v.toFixed(1); };
    function upd() {
      S = model(); P.forEach(function (q) { q[2] = []; });
      bS.setAttribute('aria-pressed', String(!st.munk)); bM.setAttribute('aria-pressed', String(st.munk)); bB.setAttribute('aria-pressed', String(st.beta)); bH.textContent = '반구: ' + (st.north ? '북반구' : '남반구');
      sA.input.parentNode.style.display = st.munk ? 'none' : ''; sH.input.parentNode.style.display = st.munk ? '' : 'none';
      var dir = st.north ? '북쪽' : '남쪽';
      o0.set(st.beta ? big(S.psi0 / 1e6) + ' Sv' : '정해지지 않음 (β = 0)'); oD.set(st.beta ? (S.d / 1e3).toFixed(0) + ' km' : '없음 (동서 대칭)');
      oP.set(big(S.psi / 1e6) + ' Sv' + (st.beta ? '' : ' (실제와 견줄 수 없는 값)')); oV.set((S.vm / D < 10 ? f2(S.vm / D) : big(S.vm / D)) + ' m/s ' + dir + (S.xm ? ', 서쪽 벽에서 ' + (S.xm / 1e3).toFixed(0) + ' km' : ', 서쪽 벽')); oT.set('서쪽 벽에서 ' + (S.turn / 1e3).toFixed(0) + ' km');
      oA.set(st.beta ? f2(S.aMax / D) + ' m/s' + (S.aXm ? ' (' + (S.aXm / 1e3).toFixed(0) + ' km)' : ' (벽)') + ' · ' + big(S.aPsi / 1e6) + ' Sv · ' + (S.aTurn / 1e3).toFixed(0) + ' km' : '쓸 수 없음'); draw();
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, s = sg();
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(t, x, y, col, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(t, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(t, x, y); }
      function ln(p, col, lw, d) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function arrow(ax, ay, dx, dy, col, lw) { var n = Math.hypot(dx, dy); if (n < 2) return; var a = Math.atan2(dy, dx), hs = Math.min(lw * 3 + 2, n); ln([[ax, ay], [ax + dx - Math.cos(a) * hs * 0.8, ay + dy - Math.sin(a) * hs * 0.8]], col, lw); ctx.beginPath(); ctx.moveTo(ax + dx, ay + dy); ctx.lineTo(ax + dx - hs * Math.cos(a - 0.45), ay + dy - hs * Math.sin(a - 0.45)); ctx.lineTo(ax + dx - hs * Math.cos(a + 0.45), ay + dy - hs * Math.sin(a + 0.45)); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      var x0 = small ? 58 : 96, x1 = w - 14, y0 = 46, mw = x1 - x0, mh = small ? mw * 0.62 : mw * 0.5, y1 = y0 + mh;
      var X = function (x) { return x0 + mw * x / LX; }, Y = function (y) { return y1 - mh * y / LY; };
      tx((st.north ? '북반구' : '남반구') + ' (위가 북쪽), ' + (st.munk ? '뭉크 모형' : '스톰멜 모형') + (st.beta ? '' : ', β = 0'), x0, 13, T.figInk, 'left', true, 13);
      tx('서해안', x0, 33, T.figInk, 'left', false, 12); tx('동해안', x1, 33, T.figInk, 'right', false, 12);
      /* 바람: 북반구 τx = −τ0 cos(πy/Ly), 남반구는 거울상 */
      var wx = x0 - (small ? 30 : 46), wl = small ? 22 : 32; tx('바람', wx, 33, T.figAmber, 'center', true, 12); ln([[wx, y0], [wx, y1]], T.figLine, 1);
      for (var i = 0; i <= 8; i++) { var yy = LY * i / 8, tv = -s * st.tau * Math.cos(l * yy); arrow(wx, Y(yy), tv / 0.2 * wl, 0, T.figAmber, 2.2); }
      tx(st.north ? '서풍' : '동풍', wx, y0 + 12 + mh / 8 * 0.3, T.figAmber, 'center', false, 11); tx(st.north ? '동풍' : '서풍', wx, y1 - 12 - mh / 8 * 0.3, T.figAmber, 'center', false, 11);
      /* 등치선: 낱칸에서 잇는다(서쪽 벽에 촘촘한 격자) */
      var NX = 170, NY = 44, gx = [], XV = [], a, b, k; for (i = 0; i <= NX; i++) { a = i / NX; gx.push(LX * (st.beta ? 0.25 * a + 0.75 * a * a * a : a)); XV.push(S.X(gx[i])); }
      var step = nice(S.psi / 1e6 / 7) * 1e6, nl = 0;
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.4; ctx.beginPath();
      for (var L = step; L < S.psi; L += step) { nl++;
        for (i = 0; i < NX; i++) for (var j = 0; j < NY; j++) {
          var s0 = Math.sin(Math.PI * j / NY), s1 = Math.sin(Math.PI * (j + 1) / NY), q = [[gx[i], j, XV[i] * s0], [gx[i + 1], j, XV[i + 1] * s0], [gx[i + 1], j + 1, XV[i + 1] * s1], [gx[i], j + 1, XV[i] * s1]], hit = [];
          for (k = 0; k < 4; k++) { a = q[k]; b = q[(k + 1) % 4]; if ((a[2] - L) * (b[2] - L) < 0) { var u = (L - a[2]) / (b[2] - a[2]); hit.push([X(a[0] + u * (b[0] - a[0])), Y(LY * (a[1] + u * (b[1] - a[1])) / NY)]); } }
          for (k = 0; k + 1 < hit.length; k += 2) { ctx.moveTo(hit[k][0], hit[k][1]); ctx.lineTo(hit[k + 1][0], hit[k + 1][1]); }
        } }
      ctx.stroke();
      P.forEach(function (q) { if (q[2].length > 1) ln(q[2].map(function (p) { return [X(p[0]), Y(p[1])]; }), T.figTeal, 1.2); ctx.beginPath(); ctx.arc(X(q[0]), Y(q[1]), small ? 1.8 : 2.4, 0, 7); ctx.fillStyle = T.figTeal; ctx.fill(); });
      /* 흐름의 방향: 위치마다 성분으로 셈한다 */
      var xc = Math.max(S.turn, 0.3 * LX); [[xc, 0.84 * LY], [0.72 * LX, 0.5 * LY], [xc, 0.16 * LY]].forEach(function (p) { var v = vel(p[0], p[1]), n = Math.hypot(v[0], v[1]), Lg = small ? 30 : 46; var dx = v[0] / n * Lg, dy = -v[1] / n * Lg; arrow(X(p[0]) - dx / 2, Y(p[1]) - dy / 2, dx, dy, T.figRed, 3.2); });
      ln([[x0, Y(LY / 2)], [x1, Y(LY / 2)]], T.figMuted, 1, [3, 4]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.strokeRect(x0, y0, mw, mh);
      var rt = rate(), sv = step / 1e6; tx('등치선 간격 ' + (sv >= 1 ? sv.toFixed(0) : sv.toFixed(1)) + ' Sv, ' + (small ? '' : '굵은 화살표: 흐름의 방향, ') + '입자: 1초에 ' + (rt >= 1 ? rt.toFixed(0) + '일' : (rt * 24).toPrecision(2) * 1 + '시간'), x0, y1 + 14, T.figInk, 'left', false, 11);
      /* 가운데 위도의 단면 */
      var sx0 = small ? 46 : 70, sy0 = y1 + 56, sy1 = h - 42, XR = st.beta ? 1.5e6 : LX, vmax = Math.max(S.vm, st.beta ? S.aMax : 0) / D, st2 = nice(vmax / 3.2), top = vmax * 1.12, lo = st.beta ? -0.28 * vmax : -top;
      if (s < 0) { var t0 = -lo; lo = -top; top = t0; }
      var QX = function (x) { return sx0 + (x1 - sx0) * x / XR; }, QY = function (v) { return sy1 - (sy1 - sy0) * (v - lo) / (top - lo); };
      tx('가운데 위도(파선)의 남북 유속 (m/s, 북쪽이 양)' + (small || !st.beta ? '' : ' — 서쪽 1500 km 만'), small ? 10 : sx0, sy0 - 14, T.figInk, 'left', true, small ? 11 : 12);
      for (i = Math.ceil(lo / st2); i * st2 <= top; i++) { ln([[sx0, QY(i * st2)], [x1, QY(i * st2)]], i ? T.figLine : T.figInk, i ? 0.6 : 1.3); tx((i * st2 < 0 ? '−' : '') + (+Math.abs(i * st2).toPrecision(2)), sx0 - 5, QY(i * st2), T.figInk, 'right', false, 11); }
      var xs = st.beta ? (small ? 500 : 250) : 1000; for (i = 0; i * xs * 1e3 <= XR; i++) { ln([[QX(i * xs * 1e3), sy1], [QX(i * xs * 1e3), sy1 + 4]], T.figInk, 1); tx(String(i * xs), Math.min(x1 - 12, QX(i * xs * 1e3)), sy1 + 13, T.figInk, 'center', false, 11); }
      tx('서쪽 벽에서 잰 거리 (km)', (sx0 + x1) / 2, sy1 + 29, T.figInk, 'center', false, 11);
      var e = [], ap = []; for (i = 0; i <= 600; i++) { var xx = XR * i / 600; e.push([QX(xx), QY(s * S.V(xx) / D)]); if (st.beta) ap.push([QX(xx), QY(s * S.aV(xx) / D)]); }
      if (st.beta) ln(ap, T.figRed, 2, [6, 5]); ln(e, T.figBlue, 2.6); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(sx0, sy0, x1 - sx0, sy1 - sy0);
      var ly = s > 0 ? sy0 + 16 : sy1 - (st.beta ? 34 : 16); ln([[x1 - 190, ly], [x1 - 160, ly]], T.figBlue, 2.6); tx('정확한 해', x1 - 152, ly, T.figInk, 'left', false, 12);
      if (st.beta) { ln([[x1 - 190, ly + 18], [x1 - 160, ly + 18]], T.figRed, 2, [6, 5]); tx(st.munk ? '근사해(경계층의 몫만)' : '경계층 근사해', x1 - 152, ly + 18, T.figInk, 'left', false, 12); }
    }
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; move(dt); draw(); });
    loop.pause(); api.onResize(draw); upd();
  }
});
