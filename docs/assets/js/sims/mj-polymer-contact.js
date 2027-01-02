/* 분자생물학 1 유전체와 염색질: 고분자 사슬 모형 네 가지에서 접촉 확률 P(s) 를 세어 로그–로그 기울기를 맞춘다 (3D 사슬 + 2D 그래프) */
(function () {
  // ── 사슬 만들기와 접촉 세기(브라우저와 node 시험에 함께 쓰는 순수 함수) ──
  var STEP = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  function rng(seed) {                       // mulberry32
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0; var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function gauss(R) { var u = R() || 1e-12, v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  // (가) 이상 사슬: 단순 입방 격자의 마구걷기(되돌아가기 허용)
  function ideal(N, R) {
    var x = new Float64Array(3 * N), p = [0, 0, 0];
    for (var i = 0; i < N; i++) {
      if (i) { var s = STEP[(R() * 6) | 0]; p[0] += s[0]; p[1] += s[1]; p[2] += s[2]; }
      x[3 * i] = p[0]; x[3 * i + 1] = p[1]; x[3 * i + 2] = p[2];
    }
    return x;
  }
  // (다) 반지름 Rc 인 공 안에 가둔 마구걷기: 공 밖으로 나가는 걸음은 다시 뽑는다(탐구 활동 A 와 같은 규칙)
  function confined(N, Rc, R) {
    var x = new Float64Array(3 * N), p = [0, 0, 0], R2 = Rc * Rc;
    for (var i = 0; i < N; i++) {
      if (i) {
        for (var k = 0; k < 100; k++) {
          var s = STEP[(R() * 6) | 0], a = p[0] + s[0], b = p[1] + s[1], c = p[2] + s[2];
          if (a * a + b * b + c * c <= R2) { p[0] = a; p[1] = b; p[2] = c; break; }
        }
      }
      x[3 * i] = p[0]; x[3 * i + 1] = p[1]; x[3 * i + 2] = p[2];
    }
    return x;
  }
  // (라) 구겨진 구상체: 길이 s 구간의 크기 R ∝ s^(1/3) 만 살린 계층적 무작위 접힘(3차원 중점 변위법, H = 1/3)
  function crumpled(N, R) {
    var K = 1; while ((1 << K) < N + 1) K++;
    var n = 1 << K, H = 1 / 3, y = new Float64Array(3 * (n + 1));
    var sd = Math.sqrt(Math.pow(n, 2 * H) / 3);
    for (var d = 0; d < 3; d++) y[3 * n + d] = sd * gauss(R);
    for (var L = n; L > 1; L >>= 1) {
      var h = L >> 1, sdh = Math.sqrt(Math.pow(h, 2 * H) * (1 - Math.pow(2, 2 * H - 2)) / 3);
      for (var m = h; m < n; m += L) for (d = 0; d < 3; d++) y[3 * m + d] = 0.5 * (y[3 * (m - h) + d] + y[3 * (m + h) + d]) + sdh * gauss(R);
    }
    var st = Math.floor(R() * (n + 1 - N));      // 긴 사슬의 아무 구간이나 잘라 쓴다
    return y.slice(3 * st, 3 * (st + N));
  }
  // (나) 자기 회피 걸음: 피벗 알고리즘(48가지 격자 대칭 중 하나로 한쪽 끝을 돌리고, 겹치면 버린다)
  var SYM = [];
  (function () {
    var perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    perms.forEach(function (p) { for (var sg = 0; sg < 8; sg++) { var s = [sg & 1 ? -1 : 1, sg & 2 ? -1 : 1, sg & 4 ? -1 : 1]; if (!(p[0] === 0 && p[1] === 1 && s[0] === 1 && s[1] === 1 && s[2] === 1)) SYM.push([p, s]); } });
  })();
  function key(a, b, c) { return ((a + 8192) * 16384 + (b + 8192)) * 16384 + (c + 8192); }   // |좌표| < 8192
  function SAW(N, R) {
    var x = new Int32Array(3 * N), occ = new Map(), i;
    for (i = 0; i < N; i++) { x[3 * i] = i; occ.set(key(i, 0, 0), i); }
    var nx = new Int32Array(3 * N);
    function attempt() {
      var k = 1 + Math.floor(R() * (N - 2)), g = SYM[Math.floor(R() * SYM.length)], p = g[0], s = g[1];
      var ox = x[3 * k], oy = x[3 * k + 1], oz = x[3 * k + 2], j;
      var front = k < N - 1 - k;                 // 짧은 쪽을 돌린다(앞 0…k−1 또는 뒤 k+1…N−1, 대칭이므로 결과는 같다)
      var a0 = front ? 0 : k + 1, a1 = front ? k - 1 : N - 1;
      for (var t = 0; t <= a1 - a0; t++) {
        j = front ? k - 1 - t : k + 1 + t;          // 피벗에서 가까운 쪽부터 검사
        var d = [x[3 * j] - ox, x[3 * j + 1] - oy, x[3 * j + 2] - oz];
        var qx = ox + s[0] * d[p[0]], qy = oy + s[1] * d[p[1]], qz = oz + s[2] * d[p[2]];
        var o = occ.get(key(qx, qy, qz));
        if (o !== undefined && (front ? o >= k : o <= k)) return false;
        nx[3 * j] = qx; nx[3 * j + 1] = qy; nx[3 * j + 2] = qz;
      }
      for (j = a0; j <= a1; j++) occ.delete(key(x[3 * j], x[3 * j + 1], x[3 * j + 2]));
      for (j = a0; j <= a1; j++) { x[3 * j] = nx[3 * j]; x[3 * j + 1] = nx[3 * j + 1]; x[3 * j + 2] = nx[3 * j + 2]; occ.set(key(x[3 * j], x[3 * j + 1], x[3 * j + 2]), j); }
      return true;
    }
    return { x: x, run: function (n) { var acc = 0; for (var q = 0; q < n; q++) if (attempt()) acc++; return acc; } };
  }
  // 접촉 세기: 두 단위 사이 거리 ≤ a 인 쌍을 |i − j| = s 별로 cnt[s] 에 더한다(격자 칸 해시)
  function countContacts(x, N, a, cnt) {
    var c = Math.max(a, 1), inv = 1 / c, a2 = a * a + 1e-9, cell = new Map(), i, j;
    var cx = new Int32Array(N), cy = new Int32Array(N), cz = new Int32Array(N);
    for (i = 0; i < N; i++) {
      cx[i] = Math.floor(x[3 * i] * inv); cy[i] = Math.floor(x[3 * i + 1] * inv); cz[i] = Math.floor(x[3 * i + 2] * inv);
      var k = key(cx[i], cy[i], cz[i]), l = cell.get(k);
      if (l) l.push(i); else cell.set(k, [i]);
    }
    for (i = 0; i < N; i++) {
      var X = x[3 * i], Y = x[3 * i + 1], Z = x[3 * i + 2];
      for (var dx = -1; dx <= 1; dx++) for (var dy = -1; dy <= 1; dy++) for (var dz = -1; dz <= 1; dz++) {
        var L = cell.get(key(cx[i] + dx, cy[i] + dy, cz[i] + dz));
        if (!L) continue;
        for (var q = 0; q < L.length; q++) {
          j = L[q]; if (j <= i) continue;
          var ex = x[3 * j] - X, ey = x[3 * j + 1] - Y, ez = x[3 * j + 2] - Z;
          if (ex * ex + ey * ey + ez * ez <= a2) cnt[j - i]++;
        }
      }
    }
  }
  // 로그 간격 묶음과 최소 제곱 기울기
  function binP(cnt, N, M) {
    var out = [], lo = 1;
    while (lo < N) {
      var hi = Math.max(lo, Math.floor(lo * 1.32)), c = 0, pairs = 0;
      for (var s = lo; s <= hi && s < N; s++) { c += cnt[s]; pairs += M * (N - s); }
      if (pairs > 0) out.push({ s: Math.sqrt(lo * Math.min(hi, N - 1)), P: c / pairs, c: c });
      lo = hi + 1;
    }
    return out;
  }
  function fitSlope(bins, s0, s1) {
    var n = 0, sx = 0, sy = 0, sxx = 0, sxy = 0;
    bins.forEach(function (b) { if (b.s >= s0 && b.s <= s1 && b.c >= 3) { var u = Math.log10(b.s), v = Math.log10(b.P); n++; sx += u; sy += v; sxx += u * u; sxy += u * v; } });
    if (n < 3) return null;
    var k = (n * sxy - sx * sy) / (n * sxx - sx * sx);
    return { k: k, b: (sy - k * sx) / n, n: n };
  }
  var core = { ideal: ideal, confined: confined, crumpled: crumpled, SAW: SAW, countContacts: countContacts, binP: binP, fitSlope: fitSlope, rng: rng };
  if (typeof module === 'object' && module.exports) module.exports = core;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-polymer-contact', {
    title: '고분자 사슬의 접촉 확률 P(s) — 네 가지 사슬 모형',
    caption: '모형 단추로 사슬의 종류를 고르고 사슬 길이·접촉 반지름·가둔 공간의 반지름을 바꿔 보자. 위는 마지막으로 만든 사슬(색은 사슬 위의 위치, 파랑 → 빨강)이고, 아래는 지금까지 만든 사슬 전부에서 센 접촉 확률 P(s) — 사슬을 따라 s 만큼 떨어진 두 단위가 접촉 반지름 안에 있는 비율 — 를 로그–로그로 그린 것이다. ' +
      '빨간 선은 s = 10~300 에서 맞춘 직선이고, 점선은 같은 점을 지나는 기울기 −1.5·−1 의 기준선이다. 이상 사슬은 약 −1.5, 자기 회피 걸음은 그보다 가파르며(약 −2.2~−2.4, 표본이 적어 흔들린다), 구겨진 구상체는 약 −1 이고, 가둔 사슬은 먼 거리에서 P(s) 가 평평해진다. ' +
      '단순화: 이상·가둔·자기 회피 사슬은 단순 입방 격자 위의 걸음이다(가둔 사슬은 공 밖으로 나가는 걸음을 다시 뽑고, 자기 회피 걸음은 피벗 알고리즘으로 만들어 이어지는 표본끼리 상관이 있다). 구겨진 구상체는 "길이 s 인 구간의 크기 ∝ s^(1/3)" 만 살린 계층적 무작위 접힘(중점 변위법)으로 만든 격자 밖 사슬이며 배제 부피는 넣지 않았다. 접촉 반지름이 구간의 크기에 견줄 만큼 크면 짧은 s 에서 기울기가 완만해진다.',
    init: function (api) {
      var NAME = 'mj-polymer-contact';
      var MODELS = [['ideal', '이상 사슬'], ['saw', '자기 회피 걸음'], ['conf', '공 안에 가둔 사슬'], ['crumple', '구겨진 구상체']];
      var st = { model: 'ideal', N: 2000, a: 1, Rc: 10 };
      var R = rng(20261219);
      var acc = null, last = null, saw = null;
      function target() { return Math.ceil((st.model === 'saw' ? 1.2e5 : 3e5) / st.N); }
      function reset() {
        acc = { cnt: new Float64Array(st.N), M: 0, model: st.model, N: st.N };
        saw = st.model === 'saw' ? SAW(st.N, R) : null;
        if (saw) saw.burn = 0;
        last = null; pumpStart();
      }
      function oneChain() {
        var x;
        if (st.model === 'ideal') x = ideal(st.N, R);
        else if (st.model === 'conf') x = confined(st.N, st.Rc, R);
        else if (st.model === 'crumple') x = crumpled(st.N, R);
        else {
          if (saw.burn < 32) { saw.run(st.N >> 3); saw.burn++; return false; }   // 곧은 막대에서 시작해 피벗 시도 4N 번으로 섞는다
          saw.run(Math.max(300, st.N >> 2));
          x = Float64Array.from(saw.x);
        }
        countContacts(x, st.N, st.a, acc.cnt); acc.M++; last = x;
        return true;
      }
      function work(ms) {
        var t0 = performance.now();
        while (acc.M < target() && performance.now() - t0 < ms) oneChain();
      }
      // ── 조작
      var gm = api.group(), mb = {};
      MODELS.forEach(function (m) {
        mb[m[0]] = api.button(m[1], function () { if (st.model !== m[0]) { st.model = m[0]; press(); reset(); } }, { parent: gm, toggle: true, pressed: m[0] === st.model });
      });
      function press() { MODELS.forEach(function (m) { mb[m[0]].setAttribute('aria-pressed', m[0] === st.model ? 'true' : 'false'); }); }
      api.slider({ id: NAME + '-n', label: '사슬 길이 N (단위)', min: 500, max: 5000, step: 500, value: st.N, onInput: function (v) { if (v !== st.N) { st.N = v; reset(); } } });
      api.slider({ id: NAME + '-a', label: '접촉 반지름 (격자 간격)', min: 1, max: 3, step: 0.5, value: st.a, format: function (v) { return v.toFixed(1); }, onInput: function (v) { if (v !== st.a) { st.a = v; reset(); } } });
      api.slider({ id: NAME + '-r', label: '가둔 공간의 반지름 (격자 간격, 가둔 사슬만)', min: 5, max: 30, step: 1, value: st.Rc, onInput: function (v) { if (v !== st.Rc) { st.Rc = v; if (st.model === 'conf') reset(); } } });
      api.button('다시 만들기', function () { reset(); });
      var rM = api.readout('모형 '), rC = api.readout('센 사슬 '), rK = api.readout('맞춘 기울기(s = 10~300) ');
      // ── 3D 사슬
      var S = api.scene3d({
        yaw: 0.5, pitch: 0.3, dist: 10, scale: 0.15, label: '마지막으로 만든 사슬의 3차원 모양',
        aspect: function (w) { return w < 560 ? 0.85 : 0.5; },
        draw: function (g, T) {
          if (!last) { g.text([0, 0, 0], '사슬을 만드는 중…', { size: 13, color: T.figMuted }); return; }
          var N = last.length / 3, cx = 0, cy = 0, cz = 0, i;
          for (i = 0; i < N; i++) { cx += last[3 * i]; cy += last[3 * i + 1]; cz += last[3 * i + 2]; }
          cx /= N; cy /= N; cz /= N;
          var rmax = 0;
          for (i = 0; i < N; i++) { var dx = last[3 * i] - cx, dy = last[3 * i + 1] - cy, dz = last[3 * i + 2] - cz; rmax = Math.max(rmax, dx * dx + dy * dy + dz * dz); }
          rmax = Math.sqrt(rmax);
          var ox = cx, oy = cy, oz = cz;
          if (acc.model === 'conf') { ox = oy = oz = 0; rmax = st.Rc; }
          var k = 2.8 / Math.max(rmax, 1), cols = [T.figBlue, T.figTeal, T.figGreen, T.figAmber, T.figRed];
          var stride = N > 2500 ? 2 : 1;
          for (var b = 0; b < 5; b++) {
            var pts = [];
            for (i = Math.floor(b * N / 5); i <= Math.min(N - 1, Math.floor((b + 1) * N / 5)); i += stride) pts.push([(last[3 * i] - ox) * k, (last[3 * i + 1] - oy) * k, (last[3 * i + 2] - oz) * k]);
            g.path(pts, cols[b], { width: N > 2500 ? 1 : 1.3 });
          }
          if (acc.model === 'conf') {
            var r = st.Rc * k;
            g.circle([0, 0, 0], r, [0, 1, 0], T.figMuted, { dash: [4, 4], width: 1.2 });
            g.circle([0, 0, 0], r, [1, 0, 0], T.figMuted, { dash: [4, 4], width: 1.2 });
            g.circle([0, 0, 0], r, [0, 0, 1], T.figMuted, { dash: [4, 4], width: 1.2 });
          }
          g.text([0, 3.25, 0], '처음(파랑) → 끝(빨강)', { size: 12, color: T.figMuted });
        },
      });
      // ── P(s) 그래프
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.9 : 0.46; }, label: '접촉 확률 P(s) 의 로그–로그 그래프와 맞춘 기울기' });
      var ctx = cv.ctx;
      function txt(t, x, y, al, col, bold, size) { ctx.fillStyle = col; ctx.textAlign = al || 'center'; ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + api.tokens().fontBody; ctx.fillText(t, x, y); }
      function sup(n) { return String(n).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; }); }
      function plot() {
        var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
        ctx.clearRect(0, 0, W, H);
        var x0 = narrow ? 52 : 64, x1 = W - (narrow ? 14 : 150), y0 = 16, y1 = H - 40;
        var bins = binP(acc.cnt, acc.N, Math.max(acc.M, 1)).filter(function (b) { return b.c > 0; });
        var sMax = acc.N, dMin = -5, dMax = 0;
        if (bins.length) {
          var pm = Math.min.apply(null, bins.map(function (b) { return b.P; }));
          dMin = Math.max(-7, Math.floor(Math.log10(pm)));
        }
        var lx1 = Math.log10(sMax);
        function X(s) { return x0 + Math.log10(s) / lx1 * (x1 - x0); }
        function Y(p) { return y1 - (Math.log10(p) - dMin) / (dMax - dMin) * (y1 - y0); }
        ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.8;
        for (var d = 0; d <= Math.floor(lx1); d++) { ctx.beginPath(); ctx.moveTo(X(Math.pow(10, d)), y0); ctx.lineTo(X(Math.pow(10, d)), y1); ctx.stroke(); txt(d === 0 ? '1' : '10' + sup(d), X(Math.pow(10, d)), y1 + 16, 'center', T.figMuted, false, 12); }
        for (d = dMin; d <= dMax; d++) { ctx.beginPath(); ctx.moveTo(x0, Y(Math.pow(10, d))); ctx.lineTo(x1, Y(Math.pow(10, d))); ctx.stroke(); txt(d === 0 ? '1' : '10' + sup(d), x0 - 6, Y(Math.pow(10, d)) + 4, 'right', T.figMuted, false, 12); }
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
        txt('사슬 위의 거리 s (단위 수)', (x0 + x1) / 2, H - 6, 'center', T.figInk, true, 12);
        ctx.save(); ctx.translate(14, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); txt('접촉 확률 P(s)', 0, 0, 'center', T.figInk, true, 12); ctx.restore();
        // 맞춤 구간 음영
        var s0 = 10, s1 = Math.min(300, acc.N / 2);
        ctx.fillStyle = T.figSoftAmber; ctx.globalAlpha = 0.6; ctx.fillRect(X(s0), y0, X(s1) - X(s0), y1 - y0); ctx.globalAlpha = 1;
        ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
        ctx.fillStyle = T.figBlue;
        bins.forEach(function (b) { ctx.beginPath(); ctx.arc(X(b.s), Y(b.P), 3.2, 0, 7); ctx.fill(); });
        var fit = fitSlope(bins, s0, s1), labs = [];
        if (fit) {
          var at = function (s, k, b) { return Math.pow(10, b + k * Math.log10(s)); };
          var p10 = at(s0, fit.k, fit.b), ends = [1.5, 1.0];
          ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
          [[-1.5, T.figMuted, '기울기 −1.5'], [-1, T.figViolet, '기울기 −1']].forEach(function (q) {
            var b = Math.log10(p10) - q[0] * Math.log10(s0), sa = 1, sb = sMax;
            ctx.strokeStyle = q[1]; ctx.beginPath(); ctx.moveTo(X(sa), Y(at(sa, q[0], b))); ctx.lineTo(X(sb), Y(at(sb, q[0], b))); ctx.stroke();
            var ly = Y(at(sb, q[0], b));
            labs.push([q[2], ly, q[1]]);
            if (narrow) {                      // 좁은 화면: 오른쪽 여백이 없으므로 선 끝 근처(그래프 안)에 기울기만 적는다
              var yT = Math.min(y1 - 6, Math.max(y0 + 12, ly)), sT = Math.pow(10, (dMin + (y1 - yT) / (y1 - y0) * (dMax - dMin) - b) / q[0]);
              txt(q[0] === -1 ? '−1' : '−1.5', Math.min(X(sT), x1 - 4) - 4, yT - 6, 'right', q[1], true, 12);
            }
          });
          ctx.setLineDash([]); ctx.strokeStyle = T.figRed; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(X(s0), Y(at(s0, fit.k, fit.b))); ctx.lineTo(X(s1), Y(at(s1, fit.k, fit.b))); ctx.stroke();
          ctx.restore();
          labs.push(['맞춘 기울기 ' + fit.k.toFixed(2), Y(at(s1, fit.k, fit.b)), T.figRed]);
          if (!narrow) {                       // 오른쪽 여백에 이름표(겹치지 않게 아래로 민다)
            labs.sort(function (p, q) { return p[1] - q[1]; });
            var yy = y0 + 4;
            labs.forEach(function (l) { yy = Math.max(yy, Math.min(Math.max(l[1], y0 + 4), y1)); txt(l[0], x1 + 8, yy + 4, 'left', l[2], true, 12); yy += 18; });
          }
          rK.set(fit.k.toFixed(2) + (acc.M < target() ? ' (세는 중)' : ''));
        } else { ctx.restore(); rK.set('세는 중…'); }
        txt('맞춤 구간', (X(s0) + X(s1)) / 2, y0 + 14, 'center', T.figAmber, true, 12);
        rM.set(MODELS.filter(function (m) { return m[0] === acc.model; })[0][1] + (acc.model === 'conf' ? '(반지름 ' + st.Rc + ')' : ''));
        rC.set(saw && saw.burn < 32 ? '0 / ' + target() + ' (사슬 섞는 중 ' + Math.round(100 * saw.burn / 32) + '%)' : acc.M + ' / ' + target());
      }
      api.onResize(plot);
      // ── 계산 돌리기: 화면에 보일 때 한 프레임에 약 12 ms 씩(움직임 줄이기 설정이면 setTimeout 으로 나눠 계산)
      var loop = api.loop(function () {
        if (acc.M >= target()) { loop.pause(); return; }
        work(12); S.redraw(); plot();
      });
      var timer = 0;
      function pumpStart() {
        if (api.reduced) {
          clearTimeout(timer);
          (function pump() { work(30); if (acc.M >= target()) { S.redraw(); plot(); } else timer = setTimeout(pump, 0); })();
        } else loop.play();
        S.redraw(); plot();
      }
      reset();
    },
  });
})();
