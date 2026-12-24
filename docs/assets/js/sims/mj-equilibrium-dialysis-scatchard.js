/* immun-3 ③ 평형 투석·스캐차드 실험대: 항체·합텐·친화도 집단·비특이 결합을 정해 평형을 풀고, 잰 점을 결합 곡선과 스캐차드 도시에 기록한다 */
Sims.register('mj-equilibrium-dialysis-scatchard', {
  title: '평형 투석·스캐차드 실험대 — 도시의 모양이 말해 주는 것',
  caption: '항체와 합텐의 양을 정하고 ‘이 조건 기록’ 또는 ‘묽힘 계열 한꺼번에 재기’를 누르면 잰 점이 두 도시에 쌓인다. 친화도 집단을 둘, 셋으로 늘리면 스캐차드 도시가 굽고, 비특이 결합을 빼지 않으면 오른쪽 끝이 들려 가로축에 닿지 않는다. 굽은 자료에 직선을 억지로 맞춰 결합가와 친화도가 얼마나 어긋나는지도 보자. ' +
    '모형의 가정: 두 칸의 부피는 같고, 같은 집단의 자리는 서로 독립이며, 비특이 결합은 자유 농도에 비례한다(항체당 k·c). 넣은 합텐의 양에서 자유 농도 c 를 풀어 평형값만 보인다. 그림의 분자 수는 항체 다섯 개를 기준으로 한 모식이고, 값은 모두 가상이다.',
  init: function (api) {
    var ID = 'mj-eqd';
    var DEF = function () { return { Ab: 2, n: 2, g: 1, lk: [6.5, 5.3, 4.3], w: [1, 1, 1], kns: 0, L0: 4, dec: 3, sub: true, noise: false, model: false }; };
    var st = DEF(), pts = [], fit = null, seed = 20261, syncing = false;

    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function gauss() { return Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd()); }
    function groups() {
      var s = 0, i, o = [];
      for (i = 0; i < st.g; i++) s += st.w[i];
      for (i = 0; i < st.g; i++) o.push({ f: s > 0 ? st.w[i] / s : 1 / st.g, K: Math.pow(10, st.lk[i] - 6) });   // K: μM⁻¹
      return o;
    }
    function rs(c) { return groups().reduce(function (a, q) { return a + q.f * st.n * q.K * c / (1 + q.K * c); }, 0); }
    // 두 칸 농도의 합 L0 = 2c + [Ab](r + k c) 를 만족하는 c
    function solve(L0) {
      var lo = 1e-9, hi = L0 / 2, i, m;
      for (i = 0; i < 120; i++) { m = Math.sqrt(lo * hi); if (2 * m + st.Ab * (rs(m) + st.kns * m) < L0) lo = m; else hi = m; }
      return Math.sqrt(lo * hi);
    }
    function measure(L0) {
      var c = solve(L0), tot = rs(c) + st.kns * c;
      if (st.noise) tot *= 1 + 0.03 * gauss();
      return { c: c, tot: tot, ns: st.kns * c };
    }
    function rOf(p) { return st.sub ? p.tot - p.ns : p.tot; }
    function trueK0() { var a = 1e-9, b = 1e9, i, m; for (i = 0; i < 200; i++) { m = Math.sqrt(a * b); if (rs(m) < st.n / 2) a = m; else b = m; } return 1e6 / Math.sqrt(a * b); }
    function readK0() {
      var q = pts.slice().sort(function (a, b) { return a.c - b.c; }), h = st.n / 2;
      for (var i = 1; i < q.length; i++) {
        var r1 = rOf(q[i - 1]), r2 = rOf(q[i]);
        if (r1 <= h && r2 >= h && r2 > r1) { var t = (h - r1) / (r2 - r1); return 1e6 / Math.exp(Math.log(q[i - 1].c) + t * (Math.log(q[i].c) - Math.log(q[i - 1].c))); }
      }
      return null;
    }
    function doFit() {
      if (pts.length < 3) { fit = null; return; }
      var sx = 0, sy = 0, sxx = 0, sxy = 0, m = pts.length;
      pts.forEach(function (p) { var x = rOf(p), y = x / p.c; sx += x; sy += y; sxx += x * x; sxy += x * y; });
      var b = (m * sxy - sx * sy) / (m * sxx - sx * sx), a = (sy - b * sx) / m;
      fit = { a: a, b: b };
    }

    var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    function sup(e) { return String(e).split('').map(function (c) { return c === '-' ? '⁻' : SUP[+c]; }).join(''); }
    function sci(v) { if (!(v > 0) || !isFinite(v)) return '–'; var e = Math.floor(Math.log10(v) + 1e-9), m = v / Math.pow(10, e); if (m >= 9.95) { m /= 10; e++; } return m.toFixed(1) + '×10' + sup(e); }
    function sig(v) { return v === 0 ? '0' : v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v >= 0.1 ? v.toFixed(2) : v >= 0.001 ? v.toFixed(4) : sci(v); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.55 : 0.5; }, label: '평형 투석의 두 칸, 결합 곡선, 스캐차드 도시' });
    var ctx = cv.ctx;
    var rA = api.readout('지금 조건의 평형 '), rK = api.readout('r = n/2 에서 읽은 K₀ '), rF = api.readout('직선 맞춤 ');

    function nice(max) { var p = Math.pow(10, Math.floor(Math.log10(max))), m = max / p; return (m <= 1 ? 0.2 : m <= 2 ? 0.5 : m <= 5 ? 1 : 2) * p; }
    function lin(x0, y0, w, h, xm, ym, T, xl, yl) {
      var X = function (v) { return x0 + w * v / xm; }, Y = function (v) { return y0 + h - h * v / ym; };
      var sx = nice(xm), sy = nice(ym), v;
      ctx.font = '11px ' + T.fontBody; ctx.lineWidth = 0.7; ctx.strokeStyle = T.figLine; ctx.fillStyle = T.figMuted;
      ctx.textAlign = 'center';
      for (v = 0; v <= xm * 1.0001; v += sx) { ctx.beginPath(); ctx.moveTo(X(v), y0); ctx.lineTo(X(v), y0 + h); ctx.stroke(); ctx.fillText(String(+v.toPrecision(3)), X(v), y0 + h + 15); }
      ctx.textAlign = 'right';
      for (v = 0; v <= ym * 1.0001; v += sy) { ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x0 + w, Y(v)); ctx.stroke(); ctx.fillText(ym < 0.01 ? v.toExponential(0) : String(+v.toPrecision(3)), x0 - 5, Y(v) + 4); }
      axes(x0, y0, w, h, T, xl, yl);
      return { X: X, Y: Y };
    }
    function axes(x0, y0, w, h, T, xl, yl) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x0, y0, w, h);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(xl, x0 + w / 2, y0 + h + 33);
      ctx.textAlign = 'left'; ctx.fillText(yl, x0 - 30, y0 - 9);
    }
    function dot(x, y, r, fill, stroke, T) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 1.4; ctx.stroke(); }

    function chamber(x, y, w, h, T, q) {
      ctx.fillStyle = T.figSoftTeal; ctx.globalAlpha = 0.55; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h);
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 4; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('A 칸(항체)', x + w / 4, y - 9); ctx.fillText('B 칸', x + w * 3 / 4, y - 9);
      var n = st.n, theta = rs(q.c) / n, sites = [], hw = w / 2, i, k;
      var P = [[0.27, 0.2], [0.72, 0.3], [0.5, 0.52], [0.26, 0.78], [0.74, 0.8]], R = Math.min(hw * 0.13, h * 0.09, 17);
      P.forEach(function (p, j) {
        var ax = x + hw * p[0], ay = y + h * p[1];
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 3; ctx.lineCap = 'round';
        if (n === 10) { for (k = 0; k < 10; k++) { var a = k * Math.PI / 5 + j; line(ax, ay, ax + R * 1.25 * Math.cos(a), ay + R * 1.25 * Math.sin(a)); sites.push([ax + (R * 1.25 + 4) * Math.cos(a), ay + (R * 1.25 + 4) * Math.sin(a)]); } }
        else if (n === 2) { line(ax, ay, ax, ay + R); line(ax, ay, ax - R * 0.8, ay - R * 0.8); line(ax, ay, ax + R * 0.8, ay - R * 0.8); sites.push([ax - R * 0.8 - 3, ay - R * 0.8 - 4], [ax + R * 0.8 + 3, ay - R * 0.8 - 4]); }
        else { line(ax, ay + R * 0.7, ax, ay - R * 0.7); sites.push([ax, ay - R * 0.7 - 5]); }
        ctx.lineCap = 'butt';
      });
      var nb = Math.round(theta * sites.length), order = sites.map(function (_, j) { return (j * 7 + 3) % sites.length; });
      if (sites.length % 7 === 0) order = sites.map(function (_, j) { return j; });
      for (i = 0; i < nb; i++) dot(sites[order[i]][0], sites[order[i]][1], 3.6, T.figRed, T.figRed, T);
      // 비특이 결합: 줄기 옆 회색 점
      var ns = Math.min(20, Math.round(5 * st.kns * q.c));
      for (i = 0; i < ns; i++) { var pp = P[i % 5], kk = Math.floor(i / 5); dot(x + hw * pp[0] + (kk % 2 ? -7 : 7), y + h * pp[1] + 5 + kk * 5, 3, T.figMuted, T.figMuted, T); }
      var raw = 5 * q.c / st.Ab, nf = Math.min(60, Math.round(raw)), s2 = 77;
      function r2() { s2 = (s2 * 16807) % 2147483647; return s2 / 2147483647; }
      for (k = 0; k < 2; k++) for (i = 0; i < nf; i++) dot(x + k * hw + 8 + (hw - 18) * r2(), y + 8 + (h - 16) * r2(), 3, T.figPanel, T.figRed, T);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('빈 점: 자유 합텐(칸마다 ' + (raw > 60 ? '60개까지만 그림' : raw < 0.5 ? '1개 미만' : nf + '개') + ')', x, y + h + 16);
      ctx.fillText('채운 점: 붙은 합텐 ' + nb + '/' + sites.length + (st.kns > 0 ? ' · 회색: 비특이' : ''), x, y + h + 32);
    }
    function line(a, b, c, d) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, nar = w < 560;
      ctx.clearRect(0, 0, w, h); ctx.setLineDash([]);
      var q = { c: solve(st.L0) };
      var bx, by, bw, bh, c1, c2;
      if (nar) { var s = (h - 40) / 3; bx = [8, 40, 46]; by = [26, s + 50, 2 * s + 58]; bw = [w - 16, w - 52, w - 58]; bh = [s - 62, s - 74, s - 72]; }
      else { bx = [8, w * 0.36, w * 0.71]; by = [30, 30, 30]; bw = [w * 0.29, w * 0.27, w * 0.275]; bh = [h - 78, h - 78, h - 78]; }
      chamber(bx[0], by[0], bw[0], bh[0], T, q);
      // 결합 곡선(로그 가로축)
      var lo = -5, hi = 3, x0 = bx[1], y0 = by[1], W = bw[1], H = bh[1], rmax = st.n * 1.15;
      pts.forEach(function (p) { rmax = Math.max(rmax, rOf(p) * 1.08); });
      var X = function (c) { return x0 + W * (Math.log10(c) - lo) / (hi - lo); }, Y = function (r) { return y0 + H - H * r / rmax; };
      ctx.font = '11px ' + T.fontBody; ctx.lineWidth = 0.7;
      for (var e = lo; e <= hi; e++) { ctx.strokeStyle = T.figLine; line(X(Math.pow(10, e)), y0, X(Math.pow(10, e)), y0 + H); if ((e - lo) % 2 === 0) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText('10' + sup(e), X(Math.pow(10, e)), y0 + H + 15); } }
      var sy = nice(rmax); ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
      for (var v = 0; v <= rmax; v += sy) { ctx.strokeStyle = T.figLine; line(x0, Y(v), x0 + W, Y(v)); ctx.fillText(String(+v.toPrecision(3)), x0 - 5, Y(v) + 4); }
      axes(x0, y0, W, H, T, '자유 합텐 c (μM, 로그)', '항체당 결합 수 r');
      ctx.strokeStyle = T.figViolet; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.3; line(x0, Y(st.n / 2), x0 + W, Y(st.n / 2)); ctx.setLineDash([]);
      ctx.fillStyle = T.figViolet; ctx.textAlign = 'left'; ctx.fillText('n/2', x0 + 5, Y(st.n / 2) - 4);
      var extra = st.sub ? 0 : st.kns;
      function clip(x, y, a, b) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, a, b); ctx.clip(); }
      if (st.model) {
        clip(x0, y0, W, H); ctx.strokeStyle = T.figTeal; ctx.lineWidth = 2; ctx.beginPath();
        for (var i = 0; i <= 200; i++) { c1 = Math.pow(10, lo + (hi - lo) * i / 200); var yy = Y(rs(c1) + extra * c1); if (i) ctx.lineTo(X(c1), yy); else ctx.moveTo(X(c1), yy); }
        ctx.stroke(); ctx.restore();
      }
      clip(x0, y0, W, H); pts.forEach(function (p) { dot(X(p.c), Y(rOf(p)), 4.5, T.figRed, T.figPanel, T); }); ctx.restore();
      if (!pts.length) { ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('아직 기록이 없다', x0 + W / 2, y0 + H * 0.3); }
      // 스캐차드
      var xm = st.n * 1.15, ym = 0;
      pts.forEach(function (p) { var r = rOf(p); xm = Math.max(xm, r * 1.08); ym = Math.max(ym, r / p.c * 1.12); });
      if (fit) { ym = Math.max(ym, fit.a * 1.08); if (fit.b < 0) xm = Math.max(xm, Math.min(-fit.a / fit.b * 1.05, st.n * 2)); }
      if (!pts.length) ym = 1.15 * st.n * groups().reduce(function (a, g) { return a + g.f * g.K; }, 0);
      var S = lin(bx[2], by[2], bw[2], bh[2], xm, ym, T, '항체당 결합 수 r', 'r/c (μM⁻¹)');
      clip(bx[2], by[2], bw[2], bh[2]);
      if (st.model) {
        ctx.strokeStyle = T.figTeal; ctx.lineWidth = 2; ctx.beginPath();
        for (i = 0; i <= 400; i++) { c1 = Math.pow(10, -7 + 12 * i / 400); c2 = rs(c1) + extra * c1; if (i) ctx.lineTo(S.X(c2), S.Y(c2 / c1)); else ctx.moveTo(S.X(c2), S.Y(c2 / c1)); }
        ctx.stroke();
      }
      ctx.strokeStyle = T.figViolet; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.3; line(S.X(st.n / 2), by[2], S.X(st.n / 2), by[2] + bh[2]); ctx.setLineDash([]);
      if (fit) { ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2.2; line(S.X(0), S.Y(fit.a), S.X(xm), S.Y(fit.a + fit.b * xm)); }
      pts.forEach(function (p) { var r = rOf(p); dot(S.X(r), S.Y(r / p.c), 4.5, T.figRed, T.figPanel, T); });
      ctx.restore();
      ctx.fillStyle = T.figViolet; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('r = n/2', S.X(st.n / 2) + 4, by[2] + 14);
      if (!pts.length) { ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('아직 기록이 없다', bx[2] + bw[2] / 2, by[2] + bh[2] * 0.3); }
      var LA = q.c + st.Ab * (rs(q.c) + st.kns * q.c);
      rA.set('[L] A 칸 ' + sig(LA) + ' μM · B 칸 ' + sig(q.c) + ' μM · 붙은 자리 ' + (100 * rs(q.c) / st.n).toFixed(0) + ' %');
      var k0 = readK0();
      rK.set(k0 ? sci(k0) + ' M⁻¹ (모형값 ' + sci(trueK0()) + ')' : '점이 r = n/2 의 양쪽에 있어야 읽는다');
      if (!fit) rF.set('–');
      else rF.set('가로 절편 ' + (fit.b < 0 ? sig(-fit.a / fit.b) : '없음') + ' (설정 n = ' + st.n + ') · 기울기의 크기 ' + (fit.b < 0 ? sci(-fit.b * 1e6) + ' M⁻¹' : '음의 기울기가 아님'));
    }
    function changed() { if (syncing) return; pts = []; fit = null; draw(); }
    function refit() { if (fit) doFit(); draw(); }

    var sl = {};
    var g0 = api.group();
    var nb = [1, 2, 10].map(function (n) { return api.button('결합가 ' + n, function () { st.n = n; marks(); changed(); }, { toggle: true, pressed: n === st.n, parent: g0 }); });
    var gb = [1, 2, 3].map(function (n) { return api.button('집단 ' + n + '개', function () { st.g = n; marks(); changed(); }, { toggle: true, pressed: n === st.g, parent: g0 }); });
    function add(k, label, min, max, step, val, fmt, on) { sl[k] = api.slider({ id: ID + '-' + k, label: label, min: min, max: max, step: step, value: val, format: fmt, onInput: on }); }
    add('ab', '항체 농도', -1, 1, 0.001, Math.log10(st.Ab), function (v) { return Math.pow(10, v).toFixed(2) + ' μM'; }, function (v) { if (!syncing) st.Ab = Math.pow(10, v); changed(); });
    add('l', '넣은 합텐(두 칸 농도의 합)', -2, 3, 0.001, Math.log10(st.L0), function (v) { return sig(Math.pow(10, v)) + ' μM'; }, function (v) { if (!syncing) { st.L0 = Math.pow(10, v); draw(); } });
    add('d', '묽힘 계열의 폭', 1, 5, 0.5, st.dec, function (v) { return sig(Math.pow(10, v)) + '배'; }, function (v) { st.dec = v; });
    [0, 1, 2].forEach(function (i) {
      add('k' + i, '집단 ' + (i + 1) + ' 의 Kₐ', 4, 9, 0.1, st.lk[i], function (v) { return sci(Math.pow(10, v)) + ' M⁻¹'; }, function (v) { if (!syncing) st.lk[i] = v; changed(); });
      add('w' + i, '집단 ' + (i + 1) + ' 의 몫', 0.1, 1, 0.1, st.w[i], function (v) { return v.toFixed(1); }, function (v) { if (!syncing) st.w[i] = v; changed(); });
    });
    add('ns', '비특이 결합 k', 0, 0.1, 0.005, 0, function (v) { return v.toFixed(3) + ' μM⁻¹'; }, function (v) { if (!syncing) st.kns = v; changed(); });
    var g1 = api.group();
    api.button('이 조건 기록', function () { pts.push(measure(st.L0)); refit(); }, { primary: true, parent: g1 });
    api.button('묽힘 계열 한꺼번에 재기', function () { for (var i = 0; i < 12; i++) pts.push(measure(st.L0 * Math.pow(10, -st.dec * i / 11))); refit(); }, { parent: g1 });
    api.button('직선 맞춤', function () { doFit(); draw(); if (!fit) rF.set('점이 셋 이상 있어야 한다'); }, { parent: g1 });
    api.button('기록 지우기', function () { pts = []; fit = null; draw(); }, { parent: g1 });
    var g2 = api.group();
    var bSub = api.button('비특이 결합 빼기', function () { st.sub = !st.sub; marks(); refit(); }, { toggle: true, pressed: true, parent: g2 });
    var bNoise = api.button('측정 오차 3 %', function () { st.noise = !st.noise; marks(); }, { toggle: true, parent: g2 });
    var bModel = api.button('모형 곡선 보기', function () { st.model = !st.model; marks(); draw(); }, { toggle: true, parent: g2 });
    function preset(o) {
      return function () {
        st = DEF(); for (var k in o) st[k] = o[k];
        seed = 20261; syncing = true;
        sl.ab.set(Math.log10(st.Ab)); sl.l.set(Math.log10(st.L0)); sl.d.set(st.dec); sl.ns.set(st.kns);
        [0, 1, 2].forEach(function (i) { sl['k' + i].set(st.lk[i]); sl['w' + i].set(st.w[i]); });
        syncing = false; marks(); changed();
      };
    }
    api.button('예제 4 조건', preset({ Ab: 1, L0: 9.6, lk: [6, 5.3, 4.3], g: 1 }), { parent: g2 });
    api.button('예제 5 조건', preset({ Ab: 1, L0: 61.75, lk: [7, 5, 4.3], g: 2, dec: 4 }), { parent: g2 });
    api.button('처음으로', preset({}), { parent: g2 });
    function marks() {
      [1, 2, 10].forEach(function (n, i) { nb[i].setAttribute('aria-pressed', String(st.n === n)); });
      [1, 2, 3].forEach(function (n, i) { gb[i].setAttribute('aria-pressed', String(st.g === n)); });
      bSub.setAttribute('aria-pressed', String(st.sub)); bNoise.setAttribute('aria-pressed', String(st.noise)); bModel.setAttribute('aria-pressed', String(st.model));
      [0, 1, 2].forEach(function (i) { ['k', 'w'].forEach(function (k) { sl[k + i].input.closest('label').style.display = i < st.g && !(k === 'w' && st.g === 1) ? '' : 'none'; }); });
    }
    marks();
    api.onResize(draw);
    draw();
  },
});
