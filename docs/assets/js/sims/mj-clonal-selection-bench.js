/* immun-1 ⑩·⑪ 클론 선택과 1차·2차 반응: 출발 세포 수·분열 주기·사멸률·기억 비율에서 특이적 세포 수와 역가의 시간 경과, 잠복기를 계산하고, 한계 희석으로 빈도를 되찾는다 */
Sims.register('mj-clonal-selection-bench', {
  title: '클론 선택과 1차·2차 반응 실험대 — 출발 세포 수가 잠복기를 정한다',
  caption: '전구 세포 빈도나 풀 크기를 바꾼 뒤 ‘잠복기 기록’을 눌러 점을 모으고, 분열 주기를 바꾸어 다시 모아 두 무리의 기울기를 견주어 보자. ‘한계 희석 하기’는 정해 둔 빈도를 모르는 척하고 음성 우물의 비율에서 되찾는다. ' +
    '모형: 특이적 세포는 준비 시간(1차 2일, 2차 1일) 뒤 항원이 있는 동안 r = ln 2/τ − δ 로 늘고, 풀의 절반을 상한으로 멈추며, 그 뒤 날마다 1차 속도 0.4 d⁻¹ 로 줄어 정점의 정한 비율만 기억 세포로 남는다. ' +
    '항체는 세포 수에 비례해 생기고 반감기 7일로 사라지며, 역가는 그 농도에 비례한다고 두었다(세포 하나가 하루에 역가 10⁻⁴ 만큼). 친화도 성숙·클래스 전환은 넣지 않아 실제 2차 반응은 이보다 더 빠르고 크다. ' +
    '잠복기는 그 접종으로 새로 생긴 항체가 검출 한계 역가에 이르는 시각이다. 한계 희석은 다섯 조건에 96우물씩, 세포 수를 1/f 의 둘레에 놓은 모의 실험이다. 모두 가상의 값이다.',
  init: function (api) {
    var ID = 'mj-clonal-selection-bench', LN2 = Math.LN2;
    var KA = LN2 / 7, SEC = 1e-4, CON = 0.4, PREP = [2, 1], AFTER = 42;
    var st = { lf: -6, lN: 8.5, tau: 9, del: 0.3, D: 7, mem: 1, gap: 28, lim: Math.pow(10, 1.7) };
    var res = null, rec = [], ld = null;
    var seed = 20261224;
    function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }

    // ── 모형 ── 한 번의 반응: 출발 n0, 준비 tp, 끝 시각 T 까지
    function response(n0, tp, T, cap) {
      var dt = 0.01, g = LN2 / (st.tau / 24), r = g - st.del, n = Math.round(T / dt), E = n0, A = 0;
      var o = { t: [], E: [], A: [], n0: n0, peakE: n0, peakA: 0, tA: 0, lag: null, lost: 0, tEnd: tp + st.D, hit: false }, keep = 0;
      for (var i = 0; i <= n; i++) {
        var t = i * dt;
        if (i % 10 === 0) { o.t.push(t); o.E.push(E); o.A.push(A); }
        if (A > o.peakA) { o.peakA = A; o.tA = t; }
        if (o.lag === null && A >= st.lim) o.lag = t;
        var E1 = E;
        if (t >= tp - 1e-9 && t < tp + st.D - 1e-9) {
          E1 = E * Math.exp(r * dt);
          if (E1 >= cap) { E1 = cap; o.hit = true; }
          o.lost += st.del * (E + E1) / 2 * dt;
          if (E1 > o.peakE) o.peakE = E1;
          keep = E1 * st.mem / 100;
        } else if (t >= tp) E1 = keep + (E - keep) * Math.exp(-CON * dt);
        var on = t >= tp - 1e-9 ? SEC * (E + E1) / 2 : 0, ek = Math.exp(-KA * dt);
        A = A * ek + on * (1 - ek) / KA;
        E = E1;
      }
      o.last = E; o.X = o.peakE / n0; o.r = r;
      return o;
    }
    function solve() {
      var N = Math.pow(10, st.lN), n0 = Math.pow(10, st.lf) * N, cap = 0.5 * N;
      var p = response(n0, PREP[0], st.gap + AFTER, cap);
      // 두 번째 접종 때 남아 있는 특이적 세포(기억 + 아직 줄지 않은 효과기)
      var iG = Math.round(st.gap / 0.1), s0 = p.E[Math.min(iG, p.E.length - 1)];
      var s = response(s0, PREP[1], AFTER, cap);
      res = { N: N, n0: n0, cap: cap, p: p, s: s, iG: iG };
    }

    // ── 한계 희석 ──
    function dilution() {
      var f = Math.pow(10, st.lf), mult = [0.1, 0.25, 0.5, 1, 2], W = 96, pts = [], num = 0, den = 0;
      mult.forEach(function (m) {
        var c = m / f, neg = 0; for (var i = 0; i < W; i++) if (rnd() < Math.exp(-m)) neg++;
        pts.push({ m: m, neg: neg });
        if (neg > 0) { num += c * -Math.log(neg / W); den += c * c; }
      });
      ld = { f: f, pts: pts, W: W, est: num / den };
    }

    // ── 그리기 도우미 ──
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 3.3 : 1.12; }, label: '특이적 세포 수와 혈청 역가의 시간 경과, 세포 수 막대, 한계 희석, 잠복기 기록' });
    var ctx = cv.ctx, T;
    var S = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    function sup(e) { return String(e).split('').map(function (c) { return c === '-' ? '⁻' : S[+c]; }).join(''); }
    function sci(v) { if (!isFinite(v) || v <= 0) return '–'; if (v >= 1 && v < 1000) return v < 10 ? v.toFixed(1) : String(Math.round(v)); var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (m >= 9.95) { m /= 10; e++; } return m.toFixed(1) + '×10' + sup(e); }
    function txt(s, x, y, o) { o = o || {}; ctx.font = (o.b ? 'bold ' : '') + (o.z || 12) + 'px ' + T.fontBody; ctx.fillStyle = o.c || T.figInk; ctx.textAlign = o.a || 'left'; ctx.fillText(s, x, y); }
    function seg(x1, y1, x2, y2, c, w, d) { ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1; ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
    function dot(x, y, r, c, open) { ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = open ? T.figPanel : c; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.stroke(); }
    function frame(b, title) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(b.x, b.y, b.w, b.h); txt(title, b.tx === undefined ? b.x : b.tx, b.y - 8, { b: 1, z: 13 }); }
    function line(xs, ys, c, w, b, d) {
      ctx.save(); ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip(); ctx.beginPath(); ctx.setLineDash(d || []);
      for (var i = 0; i < xs.length; i++) { if (i) ctx.lineTo(xs[i], ys[i]); else ctx.moveTo(xs[i], ys[i]); }
      ctx.strokeStyle = c; ctx.lineWidth = w; ctx.stroke(); ctx.restore(); ctx.setLineDash([]);
    }

    function course(b, title, key, lo, hi, col, lastX) {
      frame(b, title);
      var tot = st.gap + AFTER, X = function (t) { return b.x + b.w * t / tot; }, Y = function (v) { return b.y + b.h - b.h * (Math.log10(Math.max(v, 1e-9)) - lo) / (hi - lo); };
      for (var e = lo; e <= hi; e++) { seg(b.x, Y(Math.pow(10, e)), b.x + b.w, Y(Math.pow(10, e)), T.figLine, 0.4); if ((e - lo) % 2 === 0) txt('10' + sup(e), b.x - 6, Y(Math.pow(10, e)) + 4, { a: 'right', z: 11, c: T.figMuted }); }
      var stp = tot > 110 ? 28 : tot > 60 ? 14 : 7;
      for (var q = 0; q <= tot; q += stp) { seg(X(q), b.y + b.h, X(q), b.y + b.h + 4, T.figLine); if (lastX) txt(String(q), X(q), b.y + b.h + 17, { a: 'center', z: 11, c: T.figMuted }); }
      if (lastX) txt('첫 접종부터의 날짜(일)', b.x + b.w / 2, b.y + b.h + 33, { a: 'center' });
      seg(X(st.gap), b.y, X(st.gap), b.y + b.h, T.figRed, 1.4, [5, 4]);
      var p = res.p, s = res.s, i, xs = [], ys = [];
      if (key === 'E') {
        seg(b.x, Y(res.cap), b.x + b.w, Y(res.cap), T.figMuted, 1.2, [3, 4]); txt('상한(풀의 절반)', b.x + 6, Y(res.cap) - 5, { z: 11, c: T.figMuted });
        for (i = 0; i <= res.iG && i < p.t.length; i++) { xs.push(X(p.t[i])); ys.push(Y(p.E[i])); }
        for (i = 0; i < s.t.length; i++) { xs.push(X(st.gap + s.t[i])); ys.push(Y(s.E[i])); }
        line(xs, ys, col, 2.6, b);
      } else {
        for (i = 0; i < p.t.length; i++) { var j = i - res.iG, v = j <= 0 ? p.A[i] : p.A[res.iG] * Math.exp(-KA * (p.t[i] - st.gap)) + (s.A[j] || 0); xs.push(X(p.t[i])); ys.push(Y(v)); }
        line(xs, ys, col, 2.6, b);
        seg(b.x, Y(st.lim), b.x + b.w, Y(st.lim), T.figAmber, 1.4, [5, 4]); txt('검출 한계', b.x + b.w - 5, Y(st.lim) + 14, { a: 'right', z: 11, c: T.figAmber });
        [[0, p], [st.gap, s]].forEach(function (k) {
          if (k[1].lag === null || (k[0] === 0 && k[1].lag > st.gap)) return;
          var yy = Y(st.lim), x1 = X(k[0]), x2 = X(k[0] + k[1].lag);
          seg(x1, yy, x2, yy, T.figInk, 3); dot(x2, yy, 3.6, T.figInk);
          txt('잠복기 ' + k[1].lag.toFixed(1) + '일', Math.max(x1 + 4, b.x + 6), k[0] ? yy + 17 : yy - 8, { z: 12, b: 1 });
        });
      }
    }
    function bars(b) {
      frame(b, '세포 수의 비교(로그 눈금)');
      var hi = 10, rows = [['출발', res.p.n0, res.s.n0], ['정점', res.p.peakE, res.s.peakE], ['사멸로 잃음', res.p.lost, res.s.lost]], rh = b.h / 3, W = b.w - 52;
      rows.forEach(function (r, i) {
        [1, 2].forEach(function (k) {
          var v = r[k], yy = b.y + i * rh + (k === 1 ? rh * 0.12 : rh * 0.52), len = Math.max(0, Math.log10(Math.max(v, 1)) / hi) * W;
          ctx.fillStyle = k === 1 ? T.figTeal : T.figBlue; ctx.globalAlpha = 0.75; ctx.fillRect(b.x, yy, len, rh * 0.34); ctx.globalAlpha = 1;
          txt(sci(v), b.x + len + 4, yy + rh * 0.26, { z: 11 });
        });
        txt(r[0], b.x - 6, b.y + (i + 0.55) * rh, { a: 'right', z: 12 });
      });
      txt('위 막대 1차, 아래 막대 2차', b.x + b.w / 2, b.y + b.h + 17, { a: 'center', z: 11, c: T.figMuted });
    }
    function limit(b) {
      frame(b, '한계 희석: 음성 우물 비율');
      var X = function (m) { return b.x + b.w * m / 2.3; }, Y = function (p) { return b.y + b.h * -Math.log(p) / 2.8; };
      [1, 0.5, 0.2, 0.1].forEach(function (p) { seg(b.x, Y(p), b.x + b.w, Y(p), T.figLine, 0.4); txt(String(p), b.x - 6, Y(p) + 4, { a: 'right', z: 11, c: T.figMuted }); });
      var f = Math.pow(10, st.lf);
      [0, 1, 2].forEach(function (m) { seg(X(m), b.y + b.h, X(m), b.y + b.h + 4, T.figLine); txt(m ? sci(m / f) : '0', X(m), b.y + b.h + 17, { a: 'center', z: 11, c: T.figMuted }); });
      txt('우물당 세포 수', b.x + b.w / 2, b.y + b.h + 33, { a: 'center' });
      if (!ld) { txt('‘한계 희석 하기’를 누르면', b.x + b.w / 2, b.y + b.h / 2 - 4, { a: 'center', c: T.figMuted }); txt('다섯 조건의 결과가 나온다', b.x + b.w / 2, b.y + b.h / 2 + 14, { a: 'center', c: T.figMuted }); return; }
      var k = ld.est / ld.f; line([X(0), X(2.3)], [Y(1), Y(Math.exp(-2.3 * k))], T.figBlue, 2, b);
      ld.pts.forEach(function (q) { if (q.neg > 0) dot(X(q.m), Math.min(Y(q.neg / ld.W), b.y + b.h), 4.5, T.figBlue); });
    }
    function record(b) {
      frame(b, '잠복기 기록');
      var X = function (n) { return b.x + b.w * (Math.log10(n)) / 8; }, Y = function (d) { return b.y + b.h - b.h * Math.min(d, 20) / 20; };
      [0, 5, 10, 15, 20].forEach(function (d) { seg(b.x, Y(d), b.x + b.w, Y(d), T.figLine, 0.4); txt(String(d), b.x - 6, Y(d) + 4, { a: 'right', z: 11, c: T.figMuted }); });
      [0, 2, 4, 6, 8].forEach(function (e) { seg(X(Math.pow(10, e)), b.y + b.h, X(Math.pow(10, e)), b.y + b.h + 4, T.figLine); txt(e ? '10' + sup(e) : '1', X(Math.pow(10, e)), b.y + b.h + 17, { a: 'center', z: 11, c: T.figMuted }); });
      txt('출발 세포 수(로그 눈금)', b.x + b.w / 2, b.y + b.h + 33, { a: 'center' });
      if (!rec.length) { txt('‘잠복기 기록’을 누르면', b.x + b.w / 2, b.y + b.h / 2 - 4, { a: 'center', c: T.figMuted }); txt('1차·2차의 점이 쌓인다(일)', b.x + b.w / 2, b.y + b.h / 2 + 14, { a: 'center', c: T.figMuted }); return; }
      var cols = [T.figBlue, T.figAmber, T.figGreen, T.figViolet, T.figRed], groups = [];
      rec.forEach(function (q) { var k = q.tau + '/' + q.del + '/' + q.lim; if (groups.indexOf(k) < 0) groups.push(k); q.k = groups.indexOf(k); });
      groups.forEach(function (g, i) {
        [0, 1].forEach(function (o) {
          var a = rec.filter(function (q) { return q.k === i && q.sec === o; }).sort(function (u, v) { return u.n - v.n; });
          line(a.map(function (q) { return X(q.n); }), a.map(function (q) { return Y(q.lag); }), cols[i % 5], 1.2, b, o ? [4, 4] : null);
          a.forEach(function (q) { dot(X(q.n), Y(q.lag), 4, cols[i % 5], o === 1); });
        });
        if (i < 5) { var g0 = g.split('/'); txt('τ ' + g0[0] + ' h, δ ' + g0[1], b.x + b.w - 5, b.y + 14 + i * 14, { a: 'right', z: 11, c: cols[i] }); }
      });
      txt('채운 점 1차, 빈 점 2차', b.x + 5, b.y + b.h - 6, { z: 11, c: T.figMuted });
    }
    function draw() {
      T = api.tokens(); var w = cv.w, h = cv.h, nar = w < 560;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'alphabetic';
      var L = 42, R = w - 8;
      if (nar) {
        var u = h / 100;
        course({ x: L, y: 24, w: R - L, h: u * 17, tx: 4 }, '특이적 세포 수', 'E', 0, 10, T.figGreen, false);
        course({ x: L, y: 24 + u * 17 + 34, w: R - L, h: u * 17, tx: 4 }, '혈청 역가', 'A', 0, 7, T.figBlue, true);
        var y3 = 24 + u * 34 + 34 + 64, ph = (h - y3 - 40 - 2 * 62) / 3;
        bars({ x: 80, y: y3, w: R - 80, h: ph, tx: 4 }); limit({ x: L, y: y3 + ph + 48, w: R - L, h: ph, tx: 4 }); record({ x: L, y: y3 + 2 * (ph + 62) - 6, w: R - L, h: ph, tx: 4 });
      } else {
        var hh = h * 0.27;
        course({ x: L + 4, y: 24, w: R - L - 4, h: hh }, '특이적 세포 수(점선 세로줄 = 두 번째 접종)', 'E', 0, 10, T.figGreen, false);
        course({ x: L + 4, y: 24 + hh + 30, w: R - L - 4, h: hh }, '혈청 역가', 'A', 0, 7, T.figBlue, true);
        var y = 24 + 2 * hh + 30 + 66, H = h - y - 42, cw = (w - 8) / 3;
        bars({ x: 78, y: y, w: cw - 84, h: H, tx: 4 }); limit({ x: cw + 40, y: y, w: cw - 52, h: H }); record({ x: 2 * cw + 34, y: y, w: cw - 34, h: H });
      }
    }

    // ── 읽기 값 ──
    var r1 = api.readout('1차 잠복기·정점 역가 '), r2 = api.readout('2차 잠복기·정점 역가 '), r3 = api.readout('순증가율 r '), r4 = api.readout('1차 확장 배수·최소 분열 '), r5 = api.readout('출발 세포 비(2차/1차) '), r6 = api.readout('한계 희석의 f(되찾은 값 / 참값) ');
    function show() {
      var p = res.p, s = res.s, k = s.n0 / p.n0;
      function one(o, lim) { return (o.lag === null || o.lag > lim ? '검출 안 됨' : o.lag.toFixed(1) + '일') + ' · ' + sci(o.peakA); }
      r1.set(one(p, st.gap)); r2.set(one(s, AFTER));
      r3.set(p.r.toFixed(2).replace('-', '−') + ' d⁻¹');
      r4.set(p.X > 1 ? sci(p.X) + '배 · ' + Math.ceil(Math.log2(p.X) - 1e-9) + '번' : '늘지 않음');
      r5.set(sci(k) + '배' + (p.r > 0 && k > 1 ? ' (ln 비 / r = ' + (Math.log(k) / p.r).toFixed(1) + '일)' : ''));
      r6.set(ld ? sci(ld.est) + ' / ' + sci(ld.f) : '아직 재지 않음');
    }
    function upd() { solve(); show(); draw(); }
    function sl(id, label, min, max, step, key, fmt, clr) { api.slider({ id: ID + '-' + id, label: label, min: min, max: max, step: step, value: st[key], format: fmt, onInput: function (v) { st[key] = v; if (clr) ld = null; upd(); } }); }
    sl('f', '전구 세포 빈도 f', -7, -4, 0.1, 'lf', function (v) { return sci(Math.pow(10, v)); }, true);
    sl('pool', '재순환 풀 크기', 7, 9, 0.1, 'lN', function (v) { return sci(Math.pow(10, v)) + ' 개'; });
    sl('tau', '분열 주기 τ', 6, 24, 1, 'tau', function (v) { return v + ' h'; });
    sl('del', '사멸률 δ', 0, 1, 0.01, 'del', function (v) { return v.toFixed(2) + ' d⁻¹'; });
    sl('dur', '항원이 남아 있는 기간', 1, 14, 1, 'D', function (v) { return v + '일'; });
    api.slider({ id: ID + '-mem', label: '기억 세포로 남는 비율', min: -1, max: 1, step: 0.1, value: 0, format: function (v) { return Math.pow(10, v).toFixed(v < 0 ? 2 : 1) + ' %'; }, onInput: function (v) { st.mem = Math.pow(10, v); upd(); } });
    sl('gap', '두 접종 사이의 간격', 7, 120, 1, 'gap', function (v) { return v + '일'; });
    api.slider({ id: ID + '-lim', label: '검출 한계 역가', min: 1, max: 3, step: 0.1, value: 1.7, format: function (v) { return String(Math.round(Math.pow(10, v))); }, onInput: function (v) { st.lim = Math.pow(10, v); upd(); } });
    var g = api.group();
    api.button('한계 희석 하기', function () { dilution(); show(); draw(); }, { primary: true, parent: g });
    api.button('잠복기 기록', function () {
      [[res.p, st.gap, 0], [res.s, AFTER, 1]].forEach(function (k) { if (k[0].lag !== null && k[0].lag <= k[1]) rec.push({ n: k[0].n0, lag: k[0].lag, tau: st.tau, del: st.del.toFixed(2), lim: Math.round(st.lim), sec: k[2] }); });
      draw();
    }, { parent: g });
    api.button('기록 지우기', function () { rec = []; ld = null; show(); draw(); }, { parent: g });
    api.onResize(draw);
    upd();
  },
});
