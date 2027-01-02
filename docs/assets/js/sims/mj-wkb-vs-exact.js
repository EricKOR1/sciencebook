/* 양자역학 10 변분 원리와 WKB 근사: WKB 대 정확한 해 — 묶인 상태의 WKB 파동 함수(연결 공식)·균일(에어리) 근사와 수치 정확해, 양자화 조건(벽 보정 포함)으로 얻은 준위 비교 */
Sims.register('mj-wkb-vs-exact', {
  title: 'WKB 대 정확한 해 — 파동 함수와 준위',
  caption: '퍼텐셜을 고르고 준위 번호 n 을 바꿔 보자. 위 그림의 검은 실선은 유한 차분으로 푼 정확한 고유 함수, 빨간 파선은 연결 공식으로 이은 WKB 파동 함수이다. WKB 는 전환점(세로 점선)에서 1/√p 때문에 발산하므로 세로축 밖은 잘랐다. "균일 근사"를 켜면 전환점 근처를 에어리 함수로 바꾼 초록 선이 정확한 해에 붙는다. 가는 회색 선은 퍼텐셜로, 에너지 E_n 높이를 파동 함수의 0 선에 맞췄다(파동 함수 높이는 임의 단위). 아래 막대는 n = 0~15 의 정확한 준위(회색)와 양자화 조건 ∫p dx = (n + ½)πħ (바닥이 막힌 벽이 있으면 n + ¾)로 얻은 WKB 준위(빨강), 그 아래 숫자는 상대 오차(%)이다. 진동자와 모스 퍼텐셜에서는 WKB 준위가 정확하고, 사차·선형 퍼텐셜에서는 n 이 클수록 오차가 줄어든다. 이중 우물의 장벽 아래에서는 우물 하나씩 양자화하므로 WKB 준위는 갈라짐 없는 두 겹이지만, 정확한 준위는 터널링 때문에 둘로 갈라진다. 이 터널 갈라짐은 우물 하나씩 쓴 최저차 WKB 로는 잡히지 않는다(장벽 속에서 감쇠하는 꼬리까지 이어야 나온다). 단위는 ħ = m = 1.',
  init: function (api) {
    var PI = Math.PI, NMAX = 15;
    var POT = [
      { key: 'ho', n: '조화 진동자', V: function (x) { return 0.5 * x * x; }, dom: [-8.5, 8.5], wall: false, cond: '(n + ½)πħ' },
      { key: 'lin', n: '바닥이 막힌 선형', V: function (x) { return x; }, dom: [0, 21], wall: true, cond: '(n + ¾)πħ (벽 하나)' },
      { key: 'quart', n: '사차 x⁴', V: function (x) { var y = x * x; return y * y; }, dom: [-4.3, 4.3], wall: false, cond: '(n + ½)πħ' },
      { key: 'morse', n: '모스', V: function (x) { var t = 1 - Math.exp(-0.5 * x); return 40 * t * t; }, dom: [-3, 24], wall: false, cond: '(n + ½)πħ' },
      { key: 'dw', n: '이중 우물', V: function (x) { var t = 1 - x * x / 4; return 5 * t * t; }, dom: [-5.6, 5.6], wall: false, cond: '' },
    ];
    var DWB = 5;
    var st = { p: 0, n: 0, uni: false };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.72; }, label: '퍼텐셜 속 정확한 고유 함수와 WKB 파동 함수, 그리고 준위 비교 막대' });
    var ctx = cv.ctx;
    var rN = api.readout('준위 ');
    var rE = api.readout('정확 · WKB ');
    var rErr = api.readout('상대 오차 ');
    var rC = api.readout('양자화 조건 ');
    var g1 = api.group();
    var pb = POT.map(function (q, i) { return api.button(q.n, function () { setPot(i); }, { toggle: true, pressed: i === 0, parent: g1 }); });
    var sN = api.slider({ id: 'mj-wkb-vs-exact-n', label: '준위 번호 n', min: 0, max: NMAX, step: 1, value: 0, format: function (v) { return String(v); }, onInput: function (v) { st.n = Math.round(v); build(); draw(); } });
    var bU = api.button('균일 근사(에어리) 보이기', function () { st.uni = !st.uni; bU.setAttribute('aria-pressed', st.uni ? 'true' : 'false'); draw(); }, { toggle: true, pressed: false });

    // ── 에어리 함수 Ai ──
    function airy(z) {
      if (z > 6) { var zt = 2 / 3 * Math.pow(z, 1.5); return Math.exp(-zt) / (2 * Math.sqrt(PI) * Math.pow(z, 0.25)) * (1 - 5 / (72 * zt) + 385 / (10368 * zt * zt)); }
      if (z < -6) { var s = -z, zs = 2 / 3 * Math.pow(s, 1.5), ph = zs + PI / 4; return (Math.sin(ph) * (1 - 385 / (10368 * zs * zs)) - Math.cos(ph) * (5 / (72 * zs) - 85085 / (2239488 * zs * zs * zs))) / (Math.sqrt(PI) * Math.pow(s, 0.25)); }
      var z3 = z * z * z, f = 1, g = z, tf = 1, tg = z;
      for (var k = 1; k < 60; k++) { tf *= z3 / ((3 * k - 1) * (3 * k)); tg *= z3 / ((3 * k) * (3 * k + 1)); f += tf; g += tg; if (Math.abs(tf) + Math.abs(tg) < 1e-17 * (Math.abs(f) + Math.abs(g))) break; }
      return 0.355028053887817 * f - 0.258819403792807 * g;
    }

    // ── 정확한 해: 유한 차분 + 리처드슨 ──
    function eigTri(d, e, k) {
      var n = d.length, lo = Infinity, hi = -Infinity, out = [];
      for (var i = 0; i < n; i++) { lo = Math.min(lo, d[i] - 2 * Math.abs(e)); hi = Math.max(hi, d[i] + 2 * Math.abs(e)); }
      hi = Math.min(hi, 1e4);
      function count(x) { var c = 0, qv = d[0] - x; if (qv < 0) c++; for (var i = 1; i < n; i++) { qv = d[i] - x - e * e / (qv === 0 ? 1e-300 : qv); if (qv < 0) c++; } return c; }
      var a0 = lo;
      for (var j = 0; j < k; j++) { var a = a0, b = hi; for (var it = 0; it < 60; it++) { var m = 0.5 * (a + b); if (count(m) > j) b = m; else a = m; } out.push(0.5 * (a + b)); a0 = 0.5 * (a + b) - 1e-9; }
      return out;
    }
    function eigVec(d, e, lam) {
      var n = d.length, v = new Float64Array(n), cp = new Float64Array(n), dp = new Float64Array(n), y = new Float64Array(n), i;
      for (i = 0; i < n; i++) v[i] = 1 + 0.01 * Math.sin(i);
      for (var it = 0; it < 3; it++) {
        var b0 = d[0] - lam - 1e-10; cp[0] = e / b0; dp[0] = v[0] / b0;
        for (i = 1; i < n; i++) { var den = d[i] - lam - 1e-10 - e * cp[i - 1]; cp[i] = e / den; dp[i] = (v[i] - e * dp[i - 1]) / den; }
        y[n - 1] = dp[n - 1];
        for (i = n - 2; i >= 0; i--) y[i] = dp[i] - cp[i] * y[i + 1];
        var s = 0; for (i = 0; i < n; i++) s += y[i] * y[i]; s = Math.sqrt(s);
        for (i = 0; i < n; i++) v[i] = y[i] / s;
      }
      return v;
    }
    function fd(q, n) {
      var a = q.dom[0], b = q.dom[1], h = (b - a) / (n + 1), d = new Float64Array(n), xs = new Float64Array(n);
      for (var i = 0; i < n; i++) { xs[i] = a + (i + 1) * h; d[i] = 1 / (h * h) + q.V(xs[i]); }
      return { xs: xs, d: d, e: -0.5 / (h * h), h: h };
    }

    // ── WKB ──
    var X = null;   // 고운 격자(정확해와 같은 점)
    function turning(q, E) {      // 허용 구간 목록 [[x1, x2, 왼쪽이 벽?]]
      var out = [], n = 2000, a = q.dom[0], b = q.dom[1], h = (b - a) / n, inside = false, x1 = 0, wallL = false;
      function root(u, v) { for (var it = 0; it < 60; it++) { var m = 0.5 * (u + v); if ((q.V(m) - E) * (q.V(u) - E) <= 0) v = m; else u = m; } return 0.5 * (u + v); }
      if (q.V(a) < E) { inside = true; x1 = a; wallL = q.wall; }
      for (var i = 1; i <= n; i++) {
        var xa = a + (i - 1) * h, xb = a + i * h, ina = q.V(xa) < E, inb = q.V(xb) < E;
        if (!ina && inb) { inside = true; x1 = root(xa, xb); wallL = false; }
        if (ina && !inb && inside) { out.push([x1, root(xa, xb), wallL]); inside = false; }
      }
      if (inside) out.push([x1, b, wallL]);
      return out;
    }
    function actionInt(q, E, x1, x2) {     // ∫ p dx (ħ = m = 1), 끝점의 제곱근을 φ 치환으로 처리
      var M = 400, s = 0, L = (x2 - x1) / 2, c = (x1 + x2) / 2;
      for (var k = 0; k < M; k++) { var ph = (k + 0.5) * PI / M, x = c - L * Math.cos(ph), t = E - q.V(x); if (t > 0) s += Math.sqrt(2 * t) * L * Math.sin(ph); }
      return s * PI / M;
    }
    function invPInt(q, E, x1, x2) {       // ∫ dx/p
      var M = 600, s = 0, L = (x2 - x1) / 2, c = (x1 + x2) / 2;
      for (var k = 0; k < M; k++) { var ph = (k + 0.5) * PI / M, x = c - L * Math.cos(ph), t = E - q.V(x); if (t > 1e-14) s += L * Math.sin(ph) / Math.sqrt(2 * t); }
      return s * PI / M;
    }
    function solveE(f, target, lo, hi) { for (var it = 0; it < 70; it++) { var m = 0.5 * (lo + hi); if (f(m) < target) lo = m; else hi = m; } return 0.5 * (lo + hi); }
    function wkbLevels(q) {
      var out = [], i;
      if (q.key === 'dw') {
        var Iw = function (E) { var t = turning(q, E); return t.length ? actionInt(q, E, t[0][0], t[0][1]) : 0; };
        var Ib = Iw(DWB - 1e-9), K = 0; while ((K + 0.5) * PI < Ib) K++;
        for (var k = 0; k < K; k++) { var Ek = solveE(Iw, (k + 0.5) * PI, 0, DWB - 1e-9); out.push({ E: Ek, mode: 'well', k: k }); out.push({ E: Ek, mode: 'well', k: k }); }
        var If = function (E) { var t = turning(q, E); return actionInt(q, E, t[0][0], t[t.length - 1][1]); };
        var I0 = If(DWB + 1e-9), m = 0; while ((m + 0.5) * PI <= I0) m++;
        while (out.length <= NMAX) { out.push({ E: solveE(If, (m + 0.5) * PI, DWB + 1e-9, 400), mode: 'full', k: m }); m++; }
        return out.slice(0, NMAX + 1);
      }
      var off = q.wall ? 0.75 : 0.5;
      var F = function (E) { var t = turning(q, E); return t.length ? actionInt(q, E, t[0][0], t[0][1]) : 0; };
      for (i = 0; i <= NMAX; i++) out.push({ E: solveE(F, (i + off) * PI, 0, 400), mode: 'single', k: i });
      return out;
    }

    // 한 우물 [x1, x2] 의 WKB·균일 근사 파동 함수 (고운 격자 X 위). kk: 우물 안 마디 수(오른쪽 부호), lim: 이 함수를 둘 x 구간
    function wellFn(q, E, x1, x2, wallL, kk, lim) {
      var n = X.length, W = new Float64Array(n), U = new Float64Array(n), i;
      var A = Math.sqrt(2 / invPInt(q, E, x1, x2)), Th = actionInt(q, E, x1, x2), sR = (kk % 2) ? -1 : 1;
      var pr = function (x) { return Math.sqrt(2 * Math.abs(E - q.V(x))); };
      var th = new Float64Array(n);          // 안: θ(x) = ∫_{x1}^x p, 밖: ∫|p| (가까운 전환점에서)
      // 안쪽 누적
      var j0 = -1, prevX = x1, acc = 0, prevP = 0;
      for (i = 0; i < n; i++) {
        var x = X[i];
        if (x <= x1 || x >= x2) continue;
        var p = pr(x);
        if (j0 < 0) { acc = wallL ? 0.5 * (pr(x1) + p) * (x - x1) : (2 / 3) * p * (x - x1); j0 = i; }
        else acc += 0.5 * (prevP + p) * (x - prevX);
        th[i] = acc; prevX = x; prevP = p;
      }
      // 오른쪽 바깥
      acc = 0; prevX = x2; prevP = 0; var first = true;
      for (i = 0; i < n; i++) { x = X[i]; if (x < x2) continue; p = pr(x); if (first) { acc = (2 / 3) * p * (x - x2); first = false; } else acc += 0.5 * (prevP + p) * (x - prevX); th[i] = acc; prevX = x; prevP = p; }
      // 왼쪽 바깥
      acc = 0; prevX = x1; prevP = 0; first = true;
      for (i = n - 1; i >= 0; i--) { x = X[i]; if (x > x1) continue; p = pr(x); if (first) { acc = (2 / 3) * p * (x1 - x); first = false; } else acc += 0.5 * (prevP + p) * (prevX - x); th[i] = acc; prevX = x; prevP = p; }
      var FR = Math.abs((q.V(x2 + 1e-4) - q.V(x2 - 1e-4)) / 2e-4), FL = Math.abs((q.V(x1 + 1e-4) - q.V(x1 - 1e-4)) / 2e-4);
      for (i = 0; i < n; i++) {
        x = X[i];
        if (x < lim[0] || x > lim[1]) continue;
        p = pr(x);
        if (x > x1 && x < x2) W[i] = A / Math.sqrt(p) * (wallL ? Math.sin(th[i]) : Math.cos(th[i] - PI / 4));
        else if (x >= x2) W[i] = sR * 0.5 * A / Math.sqrt(p) * Math.exp(-th[i]);
        else W[i] = wallL ? 0 : 0.5 * A / Math.sqrt(p) * Math.exp(-th[i]);
        // 균일 근사: 오른쪽 전환점 쪽(또는 벽이 있으면 전체)은 오른쪽 에어리, 나머지는 왼쪽 에어리
        var useR = wallL || (x > x1 && x < x2 ? th[i] > Th / 2 : x >= x2);
        var zeta, ratio;
        if (useR) {
          if (x < x2) { var Sx = (x > x1) ? Th - th[i] : Th; zeta = -Math.pow(1.5 * Sx, 2 / 3); } else zeta = Math.pow(1.5 * th[i], 2 / 3);
          ratio = p > 1e-6 ? Math.sqrt(Math.abs(zeta)) / p : Math.pow(2 * FR, -1 / 3);
          U[i] = (wallL && x <= x1) ? 0 : sR * A * Math.sqrt(PI) * Math.sqrt(ratio) * airy(zeta);
        } else {
          zeta = (x > x1) ? -Math.pow(1.5 * th[i], 2 / 3) : Math.pow(1.5 * th[i], 2 / 3);
          ratio = p > 1e-6 ? Math.sqrt(Math.abs(zeta)) / p : Math.pow(2 * FL, -1 / 3);
          U[i] = A * Math.sqrt(PI) * Math.sqrt(ratio) * airy(zeta);
        }
      }
      return { W: W, U: U };
    }

    var D = null, cur = null;
    function prep() {
      var q = POT[st.p];
      var f1 = fd(q, 1800), f2 = fd(q, 3600);
      var e1 = eigTri(f1.d, f1.e, NMAX + 1), e2 = eigTri(f2.d, f2.e, NMAX + 1);
      var Eex = e2.map(function (v, i) { return (4 * v - e1[i]) / 3; });
      X = f2.xs;
      D = { q: q, Eex: Eex, Ew: wkbLevels(q), f2: f2, e2: e2, vecs: [] };
    }
    function build() {
      var q = D.q, n = st.n, lev = D.Ew[n], E = lev.E, Ex = D.Eex[n];
      if (!D.vecs[n]) { var v = eigVec(D.f2.d, D.f2.e, D.e2[n]), s = 0, h = D.f2.h; for (var i = 0; i < v.length; i++) v[i] /= Math.sqrt(h); D.vecs[n] = v; }
      var tp = turning(q, E), N = X.length, W = new Float64Array(N), U = new Float64Array(N), j;
      if (lev.mode === 'well') {
        var L = tp[0], sg = (n % 2) ? -1 : 1;
        var fL = wellFn(q, E, L[0], L[1], false, lev.k, [q.dom[0], -L[1]]);
        for (j = 0; j < N; j++) {
          var jm = N - 1 - j;        // 격자가 0 에 대해 대칭이므로 X[jm] = −X[j]
          W[j] = (fL.W[j] + sg * fL.W[jm]) / Math.SQRT2; U[j] = (fL.U[j] + sg * fL.U[jm]) / Math.SQRT2;
        }
      } else {
        var x1 = tp[0][0], x2 = tp[tp.length - 1][1];
        var f = wellFn(q, E, x1, x2, tp[0][2], lev.k, q.dom);
        W = f.W; U = f.U;
      }
      // 정확해의 부호를 WKB 에 맞춘다
      var ex = D.vecs[n], dot = 0;
      for (j = 0; j < N; j++) if (Math.abs(W[j]) < 3) dot += W[j] * ex[j];
      cur = { E: E, Ex: Ex, tp: tp, W: W, U: U, ex: ex, sg: dot < 0 ? -1 : 1 };
    }
    function setPot(i) { st.p = i; pb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); prep(); build(); draw(); }

    function draw() {
      if (!cur) return;
      var Tk = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, q = D.q;
      ctx.clearRect(0, 0, w, h);
      var P1 = { x: 12, y: 26, w: w - 24, h: h * 0.56 - 34 }, P2 = { x: 40, y: h * 0.56 + 26, w: w - 52, h: h * 0.44 - 78 };
      // 보일 x 범위
      var xa = cur.tp[0][0], xb = cur.tp[cur.tp.length - 1][1], mg = Math.max(1.0, 0.28 * (xb - xa));
      var x0 = q.wall ? -0.04 * (xb + mg) : Math.max(q.dom[0], xa - mg), x1 = Math.min(q.dom[1], xb + mg);
      var sx = function (x) { return P1.x + (x - x0) / (x1 - x0) * P1.w; };
      var base = P1.y + P1.h * 0.5, kE = 0.42 * P1.h / Math.max(cur.E, 1e-9);
      var N = X.length, maxA = 0, i;
      for (i = 0; i < N; i++) if (X[i] >= x0 && X[i] <= x1) maxA = Math.max(maxA, Math.abs(cur.ex[i]));
      var amp = 0.36 * P1.h / maxA, lim = 0.5 * P1.h - 2;
      ctx.strokeStyle = Tk.figLine; ctx.lineWidth = 1; ctx.strokeRect(P1.x, P1.y, P1.w, P1.h);
      ctx.save(); ctx.beginPath(); ctx.rect(P1.x, P1.y, P1.w, P1.h); ctx.clip();
      // 퍼텐셜
      ctx.strokeStyle = Tk.figMuted; ctx.lineWidth = 1.4; ctx.beginPath();
      var first = true;
      for (i = 0; i <= 500; i++) { var xx = x0 + (x1 - x0) * i / 500; if (q.wall && xx < 0) continue; var Y = base - (q.V(xx) - cur.E) * kE; Y = Math.max(P1.y - 5, Math.min(P1.y + P1.h + 5, Y)); if (first) { ctx.moveTo(sx(xx), Y); first = false; } else ctx.lineTo(sx(xx), Y); }
      ctx.stroke();
      if (q.wall) { ctx.fillStyle = Tk.figMuted; ctx.fillRect(sx(0) - 6, P1.y, 6, P1.h); }
      // 0 선 (= E_n)
      ctx.strokeStyle = Tk.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(P1.x, base); ctx.lineTo(P1.x + P1.w, base); ctx.stroke();
      // 전환점
      var tps = [];
      cur.tp.forEach(function (t) { if (!t[2]) tps.push(t[0]); if (t[1] < q.dom[1]) tps.push(t[1]); });
      ctx.strokeStyle = Tk.figAmber; ctx.lineWidth = 1.2; ctx.setLineDash([3, 4]);
      tps.forEach(function (t) { ctx.beginPath(); ctx.moveTo(sx(t), P1.y); ctx.lineTo(sx(t), P1.y + P1.h); ctx.stroke(); });
      ctx.setLineDash([]);
      var step = Math.max(1, Math.floor(N / 1400));
      function curve(arr, col, lw, dash, sgn) {
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.beginPath(); var pen = false;
        for (var j = 0; j < N; j += step) {
          if (X[j] < x0 || X[j] > x1) { pen = false; continue; }
          var v = sgn * arr[j] * amp;
          if (!isFinite(v) || Math.abs(v) > lim) { if (pen) { ctx.lineTo(sx(X[j]), base - Math.sign(v || 1) * lim); } pen = false; continue; }
          if (pen) ctx.lineTo(sx(X[j]), base - v); else { ctx.moveTo(sx(X[j]), base - v); pen = true; }
        }
        ctx.stroke(); ctx.setLineDash([]);
      }
      curve(cur.ex, Tk.figInk, 2.4, null, cur.sg);
      if (st.uni) curve(cur.U, Tk.figGreen, 2.2, null, 1);
      curve(cur.W, Tk.figRed, 2.0, [7, 5], 1);
      ctx.restore();
      ctx.font = '600 12px ' + Tk.fontBody; ctx.fillStyle = Tk.figAmber; ctx.textAlign = 'center';
      var sub = ['₁', '₂', '₃', '₄'];
      tps.forEach(function (t, k) { ctx.fillText('x' + (sub[k] || ''), sx(t) + 9, P1.y + P1.h - 6); });
      ctx.textAlign = 'left'; ctx.font = '600 12px ' + Tk.fontBody; ctx.fillStyle = Tk.figInk;
      var ttl = q.n + ', n = ' + st.n, ttlW = ctx.measureText(ttl).width;
      ctx.font = '11px ' + Tk.fontBody;
      var ly = P1.y - 9, gap = narrow ? 10 : 16;
      var items = [[Tk.figInk, '정확'], [Tk.figRed, 'WKB']]; if (st.uni) items.push([Tk.figGreen, narrow ? '균일' : '균일(에어리)']); items.push([Tk.figMuted, 'V(x)']);
      var tot = -gap; items.forEach(function (it) { tot += 18 + ctx.measureText(it[1]).width + gap; }); var lx = P1.x + P1.w - tot;
      ctx.save(); ctx.font = '600 12px ' + Tk.fontBody; ctx.fillStyle = Tk.figInk; ctx.fillText(lx < P1.x + ttlW + 8 ? 'n = ' + st.n : ttl, P1.x, P1.y - 9); ctx.restore();
      var xk = lx; items.forEach(function (it) { ctx.fillStyle = it[0]; ctx.fillRect(xk, ly - 4, 14, 3); ctx.fillStyle = Tk.figInk; ctx.fillText(it[1], xk + 18, ly); xk += 18 + ctx.measureText(it[1]).width + gap; });
      // ── 아래: 준위 막대
      var Em = 0; for (i = 0; i <= NMAX; i++) Em = Math.max(Em, D.Eex[i], D.Ew[i].E);
      Em *= 1.08;
      var gw = P2.w / (NMAX + 1), bw = Math.min(14, gw * 0.36);
      var syE = function (e) { return P2.y + P2.h - e / Em * P2.h; };
      ctx.strokeStyle = Tk.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(P2.x, P2.y + P2.h); ctx.lineTo(P2.x + P2.w, P2.y + P2.h); ctx.moveTo(P2.x, P2.y); ctx.lineTo(P2.x, P2.y + P2.h); ctx.stroke();
      var stE = niceStep(Em / 4); ctx.fillStyle = Tk.figMuted; ctx.font = '11px ' + Tk.fontMono; ctx.textAlign = 'right';
      for (var e = 0; e <= Em; e += stE) { ctx.fillText(String(+e.toFixed(2)), P2.x - 4, syE(e) + 4); ctx.globalAlpha = 0.4; ctx.beginPath(); ctx.moveTo(P2.x, syE(e)); ctx.lineTo(P2.x + P2.w, syE(e)); ctx.stroke(); ctx.globalAlpha = 1; }
      ctx.fillStyle = Tk.figSoftAmber; ctx.fillRect(P2.x + st.n * gw, P2.y, gw, P2.h);
      ctx.textAlign = 'center';
      for (i = 0; i <= NMAX; i++) {
        var cx = P2.x + (i + 0.5) * gw;
        ctx.fillStyle = Tk.figMuted; ctx.fillRect(cx - bw - 1, syE(D.Eex[i]), bw, P2.y + P2.h - syE(D.Eex[i]));
        ctx.fillStyle = Tk.figRed; ctx.fillRect(cx + 1, syE(D.Ew[i].E), bw, P2.y + P2.h - syE(D.Ew[i].E));
        ctx.fillStyle = Tk.figInk; ctx.font = '11px ' + Tk.fontMono; ctx.fillText(String(i), cx, P2.y + P2.h + 13);
        var er = (D.Ew[i].E - D.Eex[i]) / D.Eex[i] * 100;
        if (!narrow || i === st.n || i % 3 === 0) { ctx.fillStyle = i === st.n ? Tk.figRed : Tk.figMuted; ctx.font = (narrow ? '10px ' : '11px ') + Tk.fontMono; ctx.fillText(fmtErr(er, narrow), cx, P2.y + P2.h + 28); }
      }
      ctx.fillStyle = Tk.figInk; ctx.font = '600 12px ' + Tk.fontBody; ctx.textAlign = 'left';
      ctx.fillText('준위 E_n (회색: 정확, 빨강: WKB)', P2.x, P2.y - 8);
      ctx.font = '11px ' + Tk.fontBody; ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'left';
      ctx.fillText('n', P2.x - 30, P2.y + P2.h + 13); ctx.fillText('오차 %', P2.x - 38, P2.y + P2.h + 28);
      // 읽은 값
      var er0 = (cur.E - cur.Ex) / cur.Ex * 100;
      rN.set('n = ' + st.n + (D.Ew[st.n].mode === 'well' ? ' (장벽 아래: 우물 하나의 k = ' + D.Ew[st.n].k + ')' : ''));
      rE.set(cur.Ex.toFixed(5) + ' · ' + cur.E.toFixed(5));
      rErr.set((er0 >= 0 ? '+' : '−') + Math.abs(er0).toFixed(Math.abs(er0) < 0.01 ? 4 : 3) + ' %');
      rC.set(q.key === 'dw' ? (D.Ew[st.n].mode === 'well' ? '각 우물 ∫p dx = (k + ½)πħ — 갈라짐 없는 두 겹' : '장벽 위: ∫p dx = (m + ½)πħ, m = ' + D.Ew[st.n].k) : '∫p dx = ' + q.cond);
    }
    function fmtErr(v, narrow) { var a = Math.abs(v); var s = a < 0.005 ? '0' : a < 0.1 ? a.toFixed(narrow ? 2 : 3).slice(1) : a < 1 ? a.toFixed(2).slice(1) : a < 10 ? a.toFixed(1) : a.toFixed(0); return (v < 0 && s !== '0' ? '−' : '') + s; }
    function niceStep(s) { var p = Math.pow(10, Math.floor(Math.log10(s))), m = s / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }

    api.onResize(draw);
    prep(); build(); draw();
  },
});
