/* 발생생물학 4 줄무늬 형성 실험대: 활성자 하나와 억제자 둘의 빈틈에서 줄무늬가 생기는 과정 */
Sims.register('mj-stripe-enhancer-bench', {
  title: '줄무늬 형성 실험대 — 두 억제자의 빈틈',
  caption: '활성자 B(x) = exp(−x/λ), 앞 억제자 G(x) = 1/(1+exp((x−g)/2)), 뒤 억제자 K(x) = 1/(1+exp((k−x)/2)) 를 ' +
    '점유율로 바꾼다 — θA 는 B 를 문턱 0.16, 힐 계수 nA 로, θG·θK 는 G·K 를 문턱 0.35, 힐 계수 nR 로 넘긴 값이다. ' +
    '출력 = θA × (1 − θG) × (1 − θK) 를 그린다(x 는 %EL). ' +
    '억제자 둘을 끄는 단추를 누르면 줄무늬가 그 방향으로 번지는 것이 바로 보인다. ' +
    '봉우리 위치와 반값 폭은 핵 사이 간격 6.7 µm, 배아 길이 500 µm 로 환산해 핵 줄 수로도 보여 준다. ' +
    '처음 값은 탐구 활동 A 의 설정과 일부러 다르게 잡았다 — ‘활동 A 의 값으로’ 를 누르면 그 설정으로 맞춰진다. ' +
    '전사 폭발, 뉴클레오솜 경쟁, 핵 사이 확산은 넣지 않은 평균장 모형이다.',
  init: function (api) {
    var D0 = { lam: 25, nA: 4, gE: 30, kE: 42, nR: 3 };
    var ACT = { lam: 20, nA: 3, gE: 33, kE: 38, nR: 4 };
    var P = {}; Object.keys(D0).forEach(function (k) { P[k] = D0[k]; });
    var offG = false, offK = false;
    var KA = 0.16, KR = 0.35, SP = 6.7, L = 500;

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.15 : 0.56; },
      label: '위는 배아 띠에 칠해진 줄무늬, 아래는 네 인자의 분포와 출력 곡선',
    });
    var ctx = cv.ctx, T0;
    var rPk = api.readout('봉우리  '), rW = api.readout('반값 폭  '),
        rOc = api.readout('봉우리에서의 점유율  '), rSt = api.readout('조건  ');

    function f(x) {
      var B = Math.exp(-x / P.lam);
      var G = offG ? 0 : 1 / (1 + Math.exp((x - P.gE) / 2));
      var K = offK ? 0 : 1 / (1 + Math.exp((P.kE - x) / 2));
      var tA = Math.pow(B, P.nA) / (Math.pow(B, P.nA) + Math.pow(KA, P.nA));
      var tG = G > 0 ? Math.pow(G, P.nR) / (Math.pow(G, P.nR) + Math.pow(KR, P.nR)) : 0;
      var tK = K > 0 ? Math.pow(K, P.nR) / (Math.pow(K, P.nR) + Math.pow(KR, P.nR)) : 0;
      return { B: B, G: G, K: K, tA: tA, tG: tG, tK: tK, out: tA * (1 - tG) * (1 - tK) };
    }
    function profile() {
      var xs = [], ys = [], i;
      for (i = 0; i <= 500; i++) { var x = i * 0.2; xs.push(x); ys.push(f(x).out); }
      var pk = 0;
      for (i = 0; i < ys.length; i++) if (ys[i] > ys[pk]) pk = i;
      var half = ys[pk] / 2, lo = xs[0], hi = xs[xs.length - 1];
      for (i = pk; i >= 0; i--) if (ys[i] < half) { lo = xs[i]; break; }
      for (i = pk; i < ys.length; i++) if (ys[i] < half) { hi = xs[i]; break; }
      return { xs: xs, ys: ys, peak: xs[pk], top: ys[pk], width: hi - lo, lo: lo, hi: hi };
    }

    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T0.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y); }

    function draw() {
      var T = T0 = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var padL = narrow ? 38 : 50, padR = narrow ? 12 : 16;
      var x0 = padL, pw = w - padL - padR;
      var X = function (el) { return x0 + el / 100 * pw; };
      var pr = profile();

      // ── 배아 띠
      var byy = 16, bh = 30;
      ctx.save();
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x0, byy, pw, bh, bh / 2); else ctx.rect(x0, byy, pw, bh);
      ctx.clip();
      ctx.fillStyle = T.figPanel; ctx.fillRect(x0, byy, pw, bh);
      var i;
      for (i = 0; i < 200; i++) {
        var el = i * 0.5 + 0.25, v = f(el).out / Math.max(1e-6, pr.top);
        ctx.globalAlpha = Math.max(0, Math.min(1, v));
        ctx.fillStyle = T.figViolet;
        ctx.fillRect(X(el - 0.25), byy, pw / 200 + 0.8, bh);
      }
      ctx.globalAlpha = 1;
      ctx.restore();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x0, byy, pw, bh, bh / 2); else ctx.rect(x0, byy, pw, bh);
      ctx.stroke();
      txt('앞', x0 - 6, byy + bh / 2 + 4, T.figMuted, 'right', false, 11);
      txt('뒤', x0 + pw + 6, byy + bh / 2 + 4, T.figMuted, 'left', false, 11);

      // ── 그래프
      var y0 = byy + bh + 26, ph = h - y0 - 34;
      var Y = function (v) { return y0 + ph - v * ph; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(function (v) {
        ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x0 + pw, Y(v)); ctx.stroke();
        txt(v.toFixed(1), x0 - 4, Y(v) + 4, T.figMuted, 'right', false, 11);
      });
      for (var t = 0; t <= 100.5; t += 10) {
        ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(X(t), y0); ctx.lineTo(X(t), y0 + ph); ctx.stroke();
        txt(String(t), X(t), y0 + ph + 16, T.figMuted, 'center', false, 11);
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(x0, y0, pw, ph);
      txt('앞 극에서의 위치 (%EL)', x0 + pw / 2, h - 4, T.figMuted, 'center', false, 11);

      function curve(fn, col, wd, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash || []);
        ctx.beginPath();
        for (var i = 0; i <= 200; i++) { var el = i * 0.5, v = fn(el); if (i) ctx.lineTo(X(el), Y(v)); else ctx.moveTo(X(el), Y(v)); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      curve(function (el) { return f(el).tA; }, T.figBlue, 1.6, [5, 4]);
      if (!offG) curve(function (el) { return f(el).tG; }, T.figRed, 1.6, [3, 3]);
      if (!offK) curve(function (el) { return f(el).tK; }, T.figAmber, 1.6, [3, 3]);
      curve(function (el) { return f(el).out; }, T.figViolet, 3, null);

      // 봉우리와 반값 폭
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.1; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(X(pr.peak), Y(0)); ctx.lineTo(X(pr.peak), Y(pr.top)); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(X(pr.lo), Y(pr.top / 2)); ctx.lineTo(X(pr.hi), Y(pr.top / 2)); ctx.stroke();
      txt('반값 폭', X(Math.min(96, pr.hi + 2)), Y(pr.top / 2) + 4, T.figViolet, 'left', false, 11);
      if (!narrow) {
        txt('활성 점유율 θA', X(2), Y(0.88), T.figBlue, 'left', false, 11);
        if (!offG) txt('자이언트', X(Math.max(2, P.gE - 14)), Y(0.62), T.figRed, 'left', false, 11);
        if (!offK) txt('크루펠', X(Math.min(92, P.kE + 6)), Y(0.78), T.figAmber, 'left', false, 11);
        txt('출력', X(Math.min(94, pr.peak + 7)), Y(Math.min(0.9, pr.top * 0.6)), T.figViolet, 'left', true, 12);
      }

      var pf = f(pr.peak);
      rPk.set(pr.peak.toFixed(1) + ' %EL   (최댓값 ' + pr.top.toFixed(3) + ')');
      rW.set(pr.width.toFixed(1) + ' %EL = ' + (pr.width * L / 100).toFixed(0) + ' µm = 핵 ' + (pr.width * L / 100 / SP).toFixed(1) + '줄');
      rOc.set('θA = ' + pf.tA.toFixed(2) + ',  θG(자이언트) = ' + pf.tG.toFixed(2) + ',  θK(크루펠) = ' + pf.tK.toFixed(2));
      rSt.set((offG ? '자이언트 결손' : '') + (offG && offK ? ' + ' : '') + (offK ? '크루펠 결손' : '') || '야생형 (억제자 둘 다 있음)');
    }

    var S = {};
    S.lam = api.slider({ id: 'mj-stripe-enhancer-bench-lam', label: '활성자 길이 상수 λ (%EL)', min: 10, max: 40, step: 1, value: P.lam, format: function (v) { return v + ' %EL'; }, onInput: function (v) { P.lam = v; draw(); } });
    S.nA = api.slider({ id: 'mj-stripe-enhancer-bench-na', label: '활성 힐 계수 nA', min: 1, max: 6, step: 1, value: P.nA, format: function (v) { return String(v); }, onInput: function (v) { P.nA = v; draw(); } });
    S.gE = api.slider({ id: 'mj-stripe-enhancer-bench-g', label: '앞 억제자 경계 g (%EL)', min: 25, max: 40, step: 1, value: P.gE, format: function (v) { return v + ' %EL'; }, onInput: function (v) { P.gE = v; draw(); } });
    S.kE = api.slider({ id: 'mj-stripe-enhancer-bench-k', label: '뒤 억제자 경계 k (%EL)', min: 30, max: 50, step: 1, value: P.kE, format: function (v) { return v + ' %EL'; }, onInput: function (v) { P.kE = v; draw(); } });
    S.nR = api.slider({ id: 'mj-stripe-enhancer-bench-nr', label: '억제 힐 계수 nR', min: 1, max: 6, step: 1, value: P.nR, format: function (v) { return String(v); }, onInput: function (v) { P.nR = v; draw(); } });

    var g = api.group();
    api.button('자이언트 결손 (앞 억제자 끄기)', function () { offG = !offG; draw(); }, { toggle: true, parent: g });
    api.button('크루펠 결손 (뒤 억제자 끄기)', function () { offK = !offK; draw(); }, { toggle: true, parent: g });
    api.button('활동 A 의 값으로', function () { Object.keys(ACT).forEach(function (k) { P[k] = ACT[k]; S[k].set(ACT[k]); }); offG = offK = false; draw(); }, { parent: g });
    api.button('처음 값으로', function () { Object.keys(D0).forEach(function (k) { P[k] = D0[k]; S[k].set(D0[k]); }); offG = offK = false; draw(); }, { primary: true, parent: g });

    api.onResize(draw); api.onTheme(draw);
    draw();
  },
});
