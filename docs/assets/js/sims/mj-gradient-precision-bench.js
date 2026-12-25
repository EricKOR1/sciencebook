/* 발생생물학 4 기울기 읽기 실험대: 농도 잡음이 위치 오차로 바뀌는 과정을 배아 여러 개로 재어 본다 */
Sims.register('mj-gradient-precision-bench', {
  title: '기울기 읽기 실험대 — 잡음과 위치 정밀도',
  caption: '기울기 c(x) = c0 exp(−x/λ) 를 핵이 읽어 문턱 cθ 와 견준다. 핵 안 분자 수가 유한하므로 읽은 농도는 ' +
    '상대 흔들림 1/√(N·m) 로 흔들리고(m 은 평균 낸 이웃 핵 수), 그 흔들림이 λ 를 곱해 위치 오차가 된다. ' +
    '‘배아 20개 재기’ 를 누르면 배아마다 켜진 핵의 수로 경계 위치를 재어 아래 칸에 쌓는다(처음에는 비어 있다). ' +
    '점선은 분자 수만으로 정해지는 바닥 σ(위치) = λ/√(N·m) 이고, 힐 계수 n 은 경계 폭 4.394λ/n 를 정한다. ' +
    '핵 사이 간격은 6.7 µm 로 고정했고, 난수 씨앗을 고정해 같은 설정이면 늘 같은 결과가 나온다. ' +
    '비례 맞춤을 켜면 λ 가 배아 길이에 비례해 커져 %EL 경계가 보존되고, 끄면 L 을 키울 때 %EL 경계가 앞으로 밀린다. ' +
    '측정 잡음·전사 폭발·시간 평균은 넣지 않은 단순 모형이다.',
  init: function (api) {
    var D0 = { lam: 100, Dc: 5, N: 660, cth: 0.09, n: 5, m: 1, L: 500, scale: 0 };
    var P = {}; Object.keys(D0).forEach(function (k) { P[k] = D0[k]; });
    var SP = 6.7;                       // 핵 사이 간격 (µm)
    var rec = [];                       // 잰 배아들의 경계 위치 (µm)
    var seed = 20251225;

    function rng() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    function gauss() { var u = 1 - rng(), v = rng(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.30 : 0.60; },
      label: '위 칸은 배아 여러 개에서 읽은 농도 기울기, 아래 칸은 켜짐 확률 곡선과 경계 위치의 흩어짐 히스토그램',
    });
    var ctx = cv.ctx, T0;
    var rK = api.readout('분해 상수와 정류 시간  '), rNz = api.readout('농도 흔들림  '),
        rPr = api.readout('농도 잡음만의 위치 오차 (바닥)  '), rW = api.readout('힐 경계 폭  '),
        rM = api.readout('잰 배아  '), rB = api.readout('경계 평균  ');

    function lamEff() { return P.scale ? P.lam * P.L / 500 : P.lam; }
    function nnuc() { return Math.floor(P.L / SP) + 1; }
    function conc(x) { return Math.exp(-x / lamEff()); }
    function sigRel(c) {                               // 그 농도에서의 상대 흔들림
      var N = P.N * c / P.cth;
      if (!(N > 0)) N = 1e-6;
      return 1 / Math.sqrt(N * P.m);
    }
    function measure() {                               // 배아 하나: 켜진 핵 수 → 경계 위치
      var on = 0, nn = nnuc();
      for (var i = 0; i < nn; i++) {
        var x = i * SP, c = conc(x);
        var cm = Math.max(1e-9, c * (1 + sigRel(c) * gauss()));
        var th = Math.pow(cm, P.n) / (Math.pow(cm, P.n) + Math.pow(P.cth, P.n));
        if (rng() < th) on++;
      }
      return on * SP;
    }
    function stats() {
      if (rec.length < 2) return null;
      var s = 0, i; for (i = 0; i < rec.length; i++) s += rec[i];
      var mu = s / rec.length, v = 0;
      for (i = 0; i < rec.length; i++) v += (rec[i] - mu) * (rec[i] - mu);
      return { mu: mu, sd: Math.sqrt(v / (rec.length - 1)) };
    }

    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T0.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y); }

    function draw() {
      var T = T0 = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var padL = narrow ? 40 : 52, padR = narrow ? 12 : 16, padT = 20, padB = 40;
      var gapY = 34;
      var ph1 = (h - padT - padB - gapY) * 0.56, ph2 = (h - padT - padB - gapY) * 0.44;
      var x0 = padL, pw = w - padL - padR, y1 = padT, y2 = padT + ph1 + gapY;
      var LO = Math.min(0.01, P.cth / 3), HI = 1.2;
      var X = function (x) { return x0 + x / P.L * pw; };
      var Y1 = function (c) { var l = Math.log(Math.max(LO, Math.min(HI, c))); return y1 + ph1 - (l - Math.log(LO)) / (Math.log(HI) - Math.log(LO)) * ph1; };
      var Y2 = function (v) { return y2 + ph2 - v * ph2; };

      // ── 위 칸 틀
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      [0.01, 0.03, 0.1, 0.3, 1].forEach(function (c) {
        if (c < LO) return;
        ctx.beginPath(); ctx.moveTo(x0, Y1(c)); ctx.lineTo(x0 + pw, Y1(c)); ctx.stroke();
        txt(String(c), x0 - 4, Y1(c) + 4, T.figMuted, 'right', false, 11);
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1;
      ctx.strokeRect(x0, y1, pw, ph1);
      txt('상대 농도 (로그)', x0 + 4, y1 - 6, T.figMuted, 'left', false, 11);

      // 평균 기울기
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var i = 0; i <= 120; i++) { var xx = P.L * i / 120; var p = Y1(conc(xx)); if (i) ctx.lineTo(X(xx), p); else ctx.moveTo(X(xx), p); }
      ctx.stroke();
      // 잡음 띠 (±1σ)
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
      [1, -1].forEach(function (s) {
        ctx.beginPath();
        for (var i = 0; i <= 120; i++) { var xx = P.L * i / 120, c = conc(xx); var p = Y1(c * (1 + s * sigRel(c))); if (i) ctx.lineTo(X(xx), p); else ctx.moveTo(X(xx), p); }
        ctx.stroke();
      });
      ctx.setLineDash([]);
      // 문턱
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(x0, Y1(P.cth)); ctx.lineTo(x0 + pw, Y1(P.cth)); ctx.stroke(); ctx.setLineDash([]);
      txt('문턱 cθ = ' + P.cth.toFixed(2), x0 + pw - 4, Y1(P.cth) - 6, T.figRed, 'right', true, 11);
      // 문턱이 정하는 경계
      var xth = lamEff() * Math.log(1 / P.cth);
      if (xth <= P.L) {
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.1; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(X(xth), Y1(P.cth)); ctx.lineTo(X(xth), y1 + ph1); ctx.stroke(); ctx.setLineDash([]);
      }
      // 핵 한 줄
      var yn = y1 + ph1 + 11;
      for (var k = 0; k * SP <= P.L; k++) {
        ctx.beginPath(); ctx.arc(X(k * SP), yn, 2.2, 0, 6.2832);
        ctx.fillStyle = T.figSoftBlue || T.figPanel; ctx.fill();
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 0.7; ctx.stroke();
      }
      txt('핵 ' + nnuc() + '줄 (간격 6.7 µm)', x0 + pw, yn + 14, T.figMuted, 'right', false, 11);

      // ── 아래 칸: 켜짐 확률과 히스토그램
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(x0, y2, pw, ph2);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      [0.5, 1].forEach(function (v) { ctx.beginPath(); ctx.moveTo(x0, Y2(v)); ctx.lineTo(x0 + pw, Y2(v)); ctx.stroke(); });
      txt('켜짐 확률', x0 + 4, y2 - 6, T.figMuted, 'left', false, 11);
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var j = 0; j <= 160; j++) {
        var xv = P.L * j / 160, cc = conc(xv);
        var th = Math.pow(cc, P.n) / (Math.pow(cc, P.n) + Math.pow(P.cth, P.n));
        if (j) ctx.lineTo(X(xv), Y2(th)); else ctx.moveTo(X(xv), Y2(th));
      }
      ctx.stroke();
      // 히스토그램
      var st = stats();
      if (rec.length) {
        var bins = {}, mx = 0;
        rec.forEach(function (v) { var b = Math.round(v / SP); bins[b] = (bins[b] || 0) + 1; if (bins[b] > mx) mx = bins[b]; });
        Object.keys(bins).forEach(function (b) {
          var cnt = bins[b], bw = Math.max(3, pw / (P.L / SP) - 1.5);
          var hgt = cnt / Math.max(3, mx) * ph2 * 0.72;
          ctx.fillStyle = T.figGreen;
          ctx.globalAlpha = 0.55;
          ctx.fillRect(X(b * SP) - bw / 2, y2 + ph2 - hgt, bw, hgt);
          ctx.globalAlpha = 1;
        });
      } else {
        txt('아직 잰 배아가 없다 — 단추를 눌러 재어 보자', x0 + pw / 2, y2 + ph2 / 2 + 4, T.figMuted, 'center', false, 12);
      }
      // 바닥 σ 표시
      var floor = lamEff() / Math.sqrt(P.N * P.m);
      if (xth <= P.L) {
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.6; ctx.setLineDash([2, 3]);
        ctx.beginPath(); ctx.moveTo(X(Math.max(0, xth - floor)), y2 + ph2 - 5); ctx.lineTo(X(Math.min(P.L, xth + floor)), y2 + ph2 - 5); ctx.stroke(); ctx.setLineDash([]);
        txt('바닥 ±λ/√(N·m)', X(xth), y2 + ph2 - 10, T.figAmber, 'center', false, 11);
      }
      // 가로축
      var step = P.L > 520 ? 100 : 100;
      for (var t = 0; t <= P.L + 0.5; t += step) {
        ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(X(t), y2 + ph2); ctx.lineTo(X(t), y2 + ph2 + 4); ctx.stroke();
        txt(String(Math.round(t)), X(t), y2 + ph2 + 17, T.figMuted, 'center', false, 11);
      }
      txt('앞 극에서의 거리 (µm)', x0 + pw / 2, y2 + ph2 + 34, T.figMuted, 'center', false, 11);

      // 값판
      var k = P.Dc / (lamEff() * lamEff());
      rK.set('k = D/λ² = ' + k.toExponential(2) + ' /s   →   1/k ≈ ' + (1 / k / 60).toFixed(1) + '분');
      var sg = sigRel(P.cth);
      rNz.set('문턱 자리에서 σ(c)/c = ' + (sg * 100).toFixed(1) + ' %   (분자 ' + Math.round(P.N) + '개, 평균 ' + P.m + '핵)');
      rPr.set('λ·σ(c)/c = ' + floor.toFixed(1) + ' µm = ' + (floor / P.L * 100).toFixed(2) + ' %EL = 핵 ' + (floor / SP).toFixed(2) + '줄');
      var bw2 = 4.394 * lamEff() / P.n;
      rW.set('4.394λ/n = ' + bw2.toFixed(0) + ' µm = ' + (bw2 / P.L * 100).toFixed(1) + ' %EL = 핵 ' + (bw2 / SP).toFixed(1) + '줄');
      rM.set(rec.length ? rec.length + '개   잰 σ(위치) = ' + (st ? st.sd.toFixed(1) + ' µm = 핵 ' + (st.sd / SP).toFixed(2) + '줄' : '–') : '0개 (기록이 비어 있다)');
      rB.set(st ? st.mu.toFixed(1) + ' µm = ' + (st.mu / P.L * 100).toFixed(1) + ' %EL   (문턱이 정하는 자리 ' + (xth / P.L * 100).toFixed(1) + ' %EL)'
        : '문턱이 정하는 자리 ' + (xth / P.L * 100).toFixed(1) + ' %EL');
    }

    function reset(keep) { rec = []; seed = 20251225; draw(); }
    function add(n) { for (var i = 0; i < n; i++) rec.push(measure()); if (rec.length > 400) rec = rec.slice(-400); draw(); }

    var S = {};
    S.lam = api.slider({ id: 'mj-gradient-precision-bench-lam', label: '길이 상수 λ (µm)', min: 20, max: 200, step: 5, value: P.lam, format: function (v) { return v + ' µm'; }, onInput: function (v) { P.lam = v; reset(); } });
    S.Dc = api.slider({ id: 'mj-gradient-precision-bench-d', label: '확산 계수 D (µm²/s)', min: 0.1, max: 20, step: 0.1, value: P.Dc, format: function (v) { return v.toFixed(1); }, onInput: function (v) { P.Dc = v; draw(); } });
    S.N = api.slider({ id: 'mj-gradient-precision-bench-n', label: '문턱 자리의 핵 안 분자 수 N', min: 50, max: 5000, step: 10, value: P.N, format: function (v) { return String(v); }, onInput: function (v) { P.N = v; reset(); } });
    S.cth = api.slider({ id: 'mj-gradient-precision-bench-cth', label: '문턱 농도 cθ/c0', min: 0.02, max: 0.5, step: 0.01, value: P.cth, format: function (v) { return v.toFixed(2); }, onInput: function (v) { P.cth = v; reset(); } });
    S.n = api.slider({ id: 'mj-gradient-precision-bench-hill', label: '힐 계수 n', min: 1, max: 20, step: 1, value: P.n, format: function (v) { return String(v); }, onInput: function (v) { P.n = v; reset(); } });
    S.m = api.slider({ id: 'mj-gradient-precision-bench-m', label: '평균 낼 이웃 핵 수 m', min: 1, max: 25, step: 1, value: P.m, format: function (v) { return String(v); }, onInput: function (v) { P.m = v; reset(); } });
    S.L = api.slider({ id: 'mj-gradient-precision-bench-l', label: '배아 길이 L (µm)', min: 400, max: 600, step: 10, value: P.L, format: function (v) { return v + ' µm'; }, onInput: function (v) { P.L = v; reset(); } });

    var g = api.group();
    api.button('배아 20개 재기', function () { add(20); }, { primary: true, parent: g });
    api.button('한 배아 더', function () { add(1); }, { parent: g });
    api.button('기록 지우기', function () { reset(); }, { parent: g });
    api.button('비례 맞춤 켜기 / 끄기', function () { P.scale = P.scale ? 0 : 1; reset(); }, { toggle: true, parent: g });
    api.button('처음 값으로', function () { Object.keys(D0).forEach(function (k) { P[k] = D0[k]; if (S[k]) S[k].set(D0[k]); }); reset(); }, { parent: g });

    api.onResize(draw); api.onTheme(draw);
    draw();
  },
});
