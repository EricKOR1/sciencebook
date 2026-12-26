/* 진화생물학 8 ⑨ 선택 계수와 빈도 궤적 실험대 — 표본 다섯 개에 로짓 직선을 맞춰 추정 s 를 참값과 견준다 */
Sims.register('mj-selection-logit-fit', {
  title: '선택 계수는 얼마나 잘 추정되는가 — 표본 다섯 개에 로짓 직선 맞추기',
  caption: '위 왼쪽은 대립유전자 빈도의 궤적, 위 오른쪽은 같은 궤적의 로짓이다. ' +
    '왼쪽 그래프를 누르거나 ‘표본 다섯 개 뽑기’를 누르면 그 시점에서 염색체 100개를 읽은 ‘고대 시료’가 찍히고, ' +
    '찍힌 점들에만 최소 제곱 로짓 직선을 맞춰 추정 선택 계수를 참값과 나란히 보여 준다(표본이 없으면 비어 있다). ' +
    '유효 집단 크기를 줄이면 궤적이 부동으로 흔들려 추정값이 참값에서 벗어나고, 우성 정도를 0(열성)으로 하면 ' +
    '초기 구간이 로짓 직선에서 크게 휘어 어느 구간을 표본으로 잡느냐에 따라 추정값이 달라진다. ' +
    '가정: 단일 자리, 일정한 선택 계수, 무작위 교배, 겹치지 않는 세대. 적응도는 곱셈적으로 주어 h = 0.5 일 때 로짓 기울기가 정확히 ln(1+s) 가 되고, s 가 작으면 이것이 곧 참값 s 다(그래서 s 가 0.1 에 가까우면 추정값이 참값보다 5 % 가량 작게 나온다). 표본마다 염색체 100개를 이항 추출하고, ' +
    '빈도가 0 이나 1 로 나오면 로짓을 구할 수 없으므로 (수+0.5)/(표본+1) 로 보정한다. 난수 씨앗을 고정했으므로 같은 설정이면 같은 그림이 나온다.',
  init: function (api) {
    var ID = 'mj-selection-logit-fit';
    var GEN = 400, NSAMP = 100, MAXS = 5;
    var DEF = { s: 0.035, h: 0.5, p0: 0.005, ne: 3, gt: 29 };
    var NES = [100, 500, 2000, 10000, 100000, Infinity];
    var st = { s: DEF.s, h: DEF.h, p0: DEF.p0, ne: DEF.ne, gt: DEF.gt, seed: 0 };
    var samples = [];
    var T;

    function rngMake(seed) {
      var a = seed >>> 0;
      return function () {
        a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function binom(n, p, r) {
      var k = 0, i;
      for (i = 0; i < n; i++) { if (r() < p) k++; }
      return k;
    }

    /* ── 궤적 계산 ── */
    var cache = null;
    function path() {
      if (cache) return cache;
      var r = rngMake(20261226 + st.seed * 7919);
      var Ne = NES[st.ne];
      var p = st.p0, out = [p], i;
      for (i = 0; i < GEN; i++) {
        var q = 1 - p;
        /* 곱셈적(상가적) 틀: A 하나가 1+s 배. h=0.5 면 로짓 기울기가 곧 s 다.
           h=0(열성)·h=1(우성)이면 로짓이 휘어 직선 맞춤이 어긋난다. */
        var g1 = 1 + st.s, g2 = g1 * g1;
        var wAA = g2, wAa = (st.h === 0.5 ? g1 : (st.h === 1 ? g2 : 1)), waa = 1;
        var wbar = p * p * wAA + 2 * p * q * wAa + q * q * waa;
        var pn = (p * p * wAA + p * q * wAa) / wbar;
        if (isFinite(Ne)) {
          var twoN = Math.round(2 * Ne);
          if (twoN <= 4000) {
            pn = binom(twoN, Math.min(1, Math.max(0, pn)), r) / twoN;
          } else {               /* 큰 Ne 는 정규 근사로 표본 오차만 더한다 */
            var sd = Math.sqrt(Math.max(pn * (1 - pn), 0) / twoN);
            var u = 0, w = 0, ss = 0;
            do { u = 2 * r() - 1; w = 2 * r() - 1; ss = u * u + w * w; } while (ss <= 1e-12 || ss >= 1);
            pn = pn + sd * u * Math.sqrt(-2 * Math.log(ss) / ss);
            pn = Math.min(1, Math.max(0, pn));
          }
        }
        p = pn;
        out.push(p);
      }
      cache = out;
      return out;
    }
    function logit(p) { return Math.log(p / (1 - p)); }

    /* ── 표본에 맞춘 로짓 직선 ── */
    function fit() {
      if (samples.length < 2) return null;
      var n = samples.length, i, tb = 0, yb = 0;
      for (i = 0; i < n; i++) { tb += samples[i].g; yb += samples[i].y; }
      tb /= n; yb /= n;
      var num = 0, den = 0;
      for (i = 0; i < n; i++) {
        num += (samples[i].g - tb) * (samples[i].y - yb);
        den += (samples[i].g - tb) * (samples[i].g - tb);
      }
      if (den <= 0) return null;
      var b = num / den;
      return { b: b, a: yb - b * tb };
    }

    function addSample(g) {
      if (samples.length >= MAXS) samples.shift();
      g = Math.max(0, Math.min(GEN, Math.round(g)));
      var pt = path()[g];
      var r = rngMake(31 + g * 7 + st.seed * 101 + Math.round(st.s * 10000));
      var k = binom(NSAMP, pt, r);
      var phat = (k + 0.5) / (NSAMP + 1);
      samples.push({ g: g, k: k, p: phat, y: logit(phat), raw: pt });
      samples.sort(function (u, v) { return u.g - v.g; });
      draw();
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.55 : 0.56; },
      label: '위 왼쪽은 세대에 따른 대립유전자 빈도 궤적과 찍은 표본, 위 오른쪽은 같은 자료의 로짓과 표본에 맞춘 직선, 아래는 추정 선택 계수와 참값의 비교 막대'
    });
    var ctx = cv.ctx;

    var rTrue = api.readout('참값 s ');
    var rEst = api.readout('표본에서 추정한 s ');
    var rErr = api.readout('추정값 / 참값 ');
    var rSpan = api.readout('표본 구간 ');

    var sS = api.slider({
      id: ID + '-s', label: '참값 선택 계수 s', min: 0.001, max: 0.10, step: 0.001, value: st.s,
      format: function (v) { return v.toFixed(3); },
      onInput: function (v) { st.s = v; refresh(); }
    });
    var sH = api.slider({
      id: ID + '-h', label: '우성 정도 h', min: 0, max: 1, step: 0.5, value: st.h,
      format: function (v) { return v === 0 ? '0 (열성)' : (v === 1 ? '1 (우성)' : '0.5 (상가적)'); },
      onInput: function (v) { st.h = v; refresh(); }
    });
    var sP = api.slider({
      id: ID + '-p0', label: '초기 빈도 p₀', min: 0.001, max: 0.5, step: 0.001, value: st.p0,
      format: function (v) { return v.toFixed(3); },
      onInput: function (v) { st.p0 = v; refresh(); }
    });
    var sN = api.slider({
      id: ID + '-ne', label: '유효 집단 크기 Ne', min: 0, max: NES.length - 1, step: 1, value: st.ne,
      format: function (v) { return isFinite(NES[v]) ? String(NES[v]) : '무한(부동 없음)'; },
      onInput: function (v) { st.ne = v; refresh(); }
    });
    var sT = api.slider({
      id: ID + '-gt', label: '세대 시간 (년)', min: 25, max: 30, step: 1, value: st.gt,
      format: function (v) { return v.toFixed(0) + ' 년'; },
      onInput: function (v) { st.gt = v; draw(); }
    });

    var g1 = api.group();
    api.button('표본 다섯 개 뽑기', function () {
      samples = [];
      var pp = path(), i, lo = 0, hi = GEN;
      for (i = 0; i <= GEN; i++) { if (pp[i] >= 0.02) { lo = i; break; } }
      for (i = lo; i <= GEN; i++) { if (pp[i] >= 0.90) { hi = i; break; } }
      if (hi <= lo + 8) { lo = 0; hi = GEN; }
      for (i = 0; i < MAXS; i++) addSample(lo + (hi - lo) * i / (MAXS - 1));
    }, { primary: true, parent: g1 });
    api.button('표본 지우기', function () { samples = []; draw(); }, { parent: g1 });
    var g2 = api.group();
    api.button('다른 우연으로 다시', function () { st.seed = (st.seed + 1) % 97; samples = []; refresh(); }, { parent: g2 });
    api.button('처음으로', function () {
      samples = []; st.seed = 0;
      sS.set(DEF.s); sH.set(DEF.h); sP.set(DEF.p0); sN.set(DEF.ne); sT.set(DEF.gt);
    }, { parent: g2 });

    cv.canvas.addEventListener('click', function (e) {
      var rect = cv.canvas.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width * cv.w;
      var y = (e.clientY - rect.top) / rect.height * cv.h;
      var A = layout().A;
      if (x >= A.L - 6 && x <= A.R + 6 && y >= A.T - 10 && y <= A.B + 10) {
        addSample((x - A.L) / (A.R - A.L) * GEN);
      }
    });

    function refresh() { cache = null; samples = []; draw(); }

    function layout() {
      var w = cv.w, h = cv.h, narrow = w < 560;
      if (narrow) {
        return {
          narrow: true,
          A: { L: 46, R: w - 14, T: 26, B: h * 0.31 },
          B: { L: 46, R: w - 14, T: h * 0.42 + 16, B: h * 0.70 },
          C: { L: 14, R: w - 14, T: h * 0.80 + 6, B: h - 10 }
        };
      }
      return {
        narrow: false,
        A: { L: 48, R: w * 0.46, T: 28, B: h * 0.63 },
        B: { L: w * 0.56, R: w - 14, T: 28, B: h * 0.63 },
        C: { L: 14, R: w - 14, T: h * 0.80, B: h - 10 }
      };
    }

    function txt(s, x, y, o) {
      o = o || {};
      ctx.font = (o.b ? '600 ' : '') + (o.z || 12) + 'px ' + T.fontBody;
      ctx.fillStyle = o.c || T.figInk;
      ctx.textAlign = o.a || 'left';
      ctx.fillText(s, x, y);
    }
    function seg(x1, y1, x2, y2, c, w, d) {
      ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1;
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
    }

    function draw() {
      T = api.tokens();
      var w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var LO = layout(), A = LO.A, B = LO.B, C = LO.C;
      var pp = path(), ft = fit(), i;

      rTrue.set(st.s.toFixed(3));
      rEst.set(ft ? ft.b.toFixed(3) : '표본을 찍으면 나온다');
      rErr.set(ft ? (ft.b / st.s).toFixed(2) + ' 배' : '—');
      rSpan.set(samples.length >= 2
        ? (samples[samples.length - 1].g - samples[0].g) + ' 세대 (약 ' +
          Math.round((samples[samples.length - 1].g - samples[0].g) * st.gt / 100) * 100 + ' 년)'
        : '—');

      /* ── 왼쪽 위: 빈도 궤적 ── */
      var ax = function (g) { return A.L + g / GEN * (A.R - A.L); };
      var ay = function (p) { return A.B - p * (A.B - A.T); };
      for (i = 0; i <= 4; i++) {
        var pv = i / 4;
        seg(A.L, ay(pv), A.R, ay(pv), T.figLine, 1, [3, 5]);
        txt(pv.toFixed(2), A.L - 6, ay(pv) + 4, { a: 'right', z: 11, c: T.figMuted });
      }
      seg(A.L, A.B, A.R, A.B, T.figInk, 1.2);
      seg(A.L, A.T, A.L, A.B, T.figInk, 1.2);
      for (i = 0; i <= GEN; i += 100) {
        seg(ax(i), A.B, ax(i), A.B + 4, T.figInk, 1);
        txt(String(i), ax(i), A.B + 16, { a: 'center', z: 11, c: T.figMuted });
        txt(String(Math.round(i * st.gt / 100) / 10) + '천년', ax(i), A.B + 30, { a: 'center', z: 11, c: T.figMuted });
      }
      ctx.beginPath();
      for (i = 0; i <= GEN; i++) {
        var X = ax(i), Y = ay(pp[i]);
        if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
      }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.stroke();
      txt('빈도 p', A.L - 30, A.T - 8, { z: 11, c: T.figMuted });
      txt('세대 (아래는 연수)', (A.L + A.R) / 2, A.B + 44, { a: 'center', z: 11, c: T.figMuted });
      txt(samples.length ? '표본 ' + samples.length + '개' : '그래프를 눌러 표본을 찍어 보자',
        A.R, A.T - 8, { a: 'right', z: 11, c: T.figMuted });
      for (i = 0; i < samples.length; i++) {
        var sx = ax(samples[i].g);
        seg(sx, ay(samples[i].p), sx, A.B, T.figRed, 1, [4, 4]);
        ctx.beginPath(); ctx.arc(sx, ay(samples[i].p), 4.2, 0, 6.2832);
        ctx.fillStyle = T.figRed; ctx.fill();
      }

      /* ── 오른쪽 위: 로짓과 맞춤 직선 ── */
      var YLO = -7, YHI = 7;
      var bx = function (g) { return B.L + g / GEN * (B.R - B.L); };
      var by = function (v) { return B.B - (Math.max(YLO, Math.min(YHI, v)) - YLO) / (YHI - YLO) * (B.B - B.T); };
      for (i = -6; i <= 6; i += 3) {
        seg(B.L, by(i), B.R, by(i), T.figLine, 1, [3, 5]);
        txt(String(i), B.L - 6, by(i) + 4, { a: 'right', z: 11, c: T.figMuted });
      }
      seg(B.L, B.B, B.R, B.B, T.figInk, 1.2);
      seg(B.L, B.T, B.L, B.B, T.figInk, 1.2);
      for (i = 0; i <= GEN; i += 100) {
        seg(bx(i), B.B, bx(i), B.B + 4, T.figInk, 1);
        txt(String(i), bx(i), B.B + 16, { a: 'center', z: 11, c: T.figMuted });
      }
      ctx.beginPath();
      var started = false;
      for (i = 0; i <= GEN; i++) {
        if (pp[i] <= 0 || pp[i] >= 1) { started = false; continue; }
        var lv = logit(pp[i]);
        if (lv < YLO || lv > YHI) { started = false; continue; }
        var X2 = bx(i), Y2 = by(lv);
        if (!started) { ctx.moveTo(X2, Y2); started = true; } else ctx.lineTo(X2, Y2);
      }
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.8; ctx.stroke();
      txt('로짓 ln[p/(1-p)]', B.L - 30, B.T - 8, { z: 11, c: T.figMuted });
      txt('가는 선 = 참 궤적의 로짓', B.R, B.T - 8, { a: 'right', z: 11, c: T.figMuted });
      txt('세대', (B.L + B.R) / 2, B.B + 30, { a: 'center', z: 11, c: T.figMuted });
      if (ft) {
        var g0 = samples[0].g, g1x = samples[samples.length - 1].g;
        seg(bx(g0), by(ft.a + ft.b * g0), bx(g1x), by(ft.a + ft.b * g1x), T.figRed, 2.4);
        var ex0 = Math.max(0, g0 - 60), ex1 = Math.min(GEN, g1x + 60);
        seg(bx(ex0), by(ft.a + ft.b * ex0), bx(g0), by(ft.a + ft.b * g0), T.figRed, 1.4, [5, 4]);
        seg(bx(g1x), by(ft.a + ft.b * g1x), bx(ex1), by(ft.a + ft.b * ex1), T.figRed, 1.4, [5, 4]);
      }
      for (i = 0; i < samples.length; i++) {
        ctx.beginPath(); ctx.arc(bx(samples[i].g), by(samples[i].y), 4.2, 0, 6.2832);
        ctx.fillStyle = T.figRed; ctx.fill();
      }
      if (!samples.length) {
        txt('표본이 없어 맞출 직선이 없다.', (B.L + B.R) / 2, (B.T + B.B) / 2, { a: 'center', z: 12, c: T.figMuted });
      }

      /* ── 아래: 추정 s 와 참값 s 견주기 ── */
      txt('추정한 s 와 참값 s', C.L, C.T + 2, { b: true, z: 13 });
      var barL = C.L + 96, barR = C.R - 60;
      var smax = Math.max(0.10, st.s * 1.2, ft ? Math.abs(ft.b) * 1.2 : 0);
      var bw = function (v) { return Math.max(0, Math.min(1, v / smax)) * (barR - barL); };
      txt('참값', C.L, C.T + 26, { z: 12 });
      ctx.fillStyle = T.figBlue; ctx.fillRect(barL, C.T + 16, bw(st.s), 13);
      txt(st.s.toFixed(3), barL + bw(st.s) + 6, C.T + 27, { z: 12, c: T.figBlue, b: true });
      txt('추정', C.L, C.T + 48, { z: 12 });
      if (ft) {
        if (ft.b >= 0) {
          ctx.fillStyle = T.figRed; ctx.fillRect(barL, C.T + 38, bw(ft.b), 13);
          txt(ft.b.toFixed(3), barL + bw(ft.b) + 6, C.T + 49, { z: 12, c: T.figRed, b: true });
        } else {
          txt(ft.b.toFixed(3) + ' (음수 — 빈도가 내려간 표본)', barL, C.T + 49, { z: 12, c: T.figRed, b: true });
        }
      } else {
        txt('표본을 찍으면 여기에 나온다', barL, C.T + 49, { z: 12, c: T.figMuted });
      }
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  }
});
