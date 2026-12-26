/* 진화생물학 5 ⑦ · 탐구 활동 A 도브잔스키–멀러 불화합성 누적 실험대: 치환을 하나씩 두 계보에 배정하고
   서로 다른 계보에서 온 쌍만 '만난 적 없는 쌍'으로 세어, 쌍당 불화합 확률 p 로 불화합 쌍이 생기는 과정을 보인다.
   오른쪽에 치환 수 대 불화합성 개수를 쌓으며 이론 곡선 pK(K−1)/4 를 겹치고, 아래에 잡종 적응도를 함께 그린다.
   계보 배정 편향을 1.0 으로 올리면 한쪽 계보에만 치환이 쌓여 쌍이 전혀 생기지 않는다. 난수 씨앗은 고정이다. */
Sims.register('mj-dm-snowball', {
  title: '불화합성 누적 실험대 — 눈덩이를 직접 세어 보기',
  caption: '「한 걸음」이나 「이어서 쌓기」로 치환을 하나씩 늘려 보자. 왼쪽 두 줄이 두 계보에 쌓인 치환이고, 새 치환이 반대 계보의 치환과 짝을 이루어 불화합이 되면 둘을 선으로 잇는다(선이 많아지면 가장 최근 것부터 일부만 그린다). 오른쪽 칸은 지금까지 쌓인 불화합성의 개수를 치환 수에 따라 기록한 것이고, 점선이 기댓값 곡선이다. 아래 칸의 잡종 적응도는 불화합성 하나마다 0.7 배가 된다고 두었다 — 처음에는 거의 떨어지지 않다가 뒤늦게 급히 떨어지는 것을 보라. 「편향」을 1.0 으로 올리면 치환이 한쪽 계보에만 쌓여 만난 적 없는 쌍이 하나도 생기지 않는다. 가정: 치환이 서로 독립이고 쌍마다 불화합 확률이 같으며, 치환 수가 시간에 비례한다. 3차 상호작용을 켜면 두 계보에 걸친 세 자리 조합도 쌍의 1/5 확률로 세어 더한다. 난수 씨앗을 고정했으므로 같은 설정에서는 언제나 같은 결과가 나온다.',
  init: function (api) {
    var MAXK = 500;
    var S = { K: 30, p: 1e-4, bias: 0.5, third: false };
    var side = [], cum = [], pairs = [], links = [], expc = [];

    function lcg(seed) {                 // mulberry32 — 32비트 안에서만 셈해 정확하다
      var a = seed | 0;
      return function () {
        a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function build() {
      var r = lcg(20260126), q = lcg(1013), r3 = lcg(31337);
      side = []; cum = [0]; pairs = []; links = []; expc = [0];
      var nA = 0, nB = 0, inc = 0, ev = 0, idxA = [], idxB = [];
      for (var k = 0; k < MAXK; k++) {
        var toA = r() < S.bias;             // 편향 1.0 이면 늘 A 쪽
        var mine = toA ? idxB : idxA;       // 만난 적 없는 상대는 반대 계보
        var newInc = 0;
        ev += mine.length * S.p;            // 이번 걸음에 새로 생긴 쌍의 기댓값
        for (var j = 0; j < mine.length; j++) {
          if (q() < S.p) {
            newInc++;
            links.push([toA ? k : mine[j], toA ? mine[j] : k]);
          }
        }
        if (S.third) {                      // 3차 상호작용: 기댓값만큼 보태되 고정 씨앗으로 센다
          var tri = (toA ? nB * (nB - 1) / 2 + nA * nB : nA * (nA - 1) / 2 + nA * nB);
          var lam = tri * S.p / 5; ev += lam;
          var cnt;
          if (lam > 30) {                   // 평균이 크면 정규 근사로 뽑는다(잘라 내면 기댓값과 어긋난다)
            var u1 = Math.max(1e-12, r3()), u2 = r3();
            var z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
            cnt = Math.max(0, Math.round(lam + Math.sqrt(lam) * z));
          } else {
            cnt = 0;
            var lp = Math.exp(-lam), acc = lp, u = r3();
            while (u > acc && cnt < 400) { cnt++; lp *= lam / cnt; acc += lp; }
          }
          newInc += cnt;
        }
        inc += newInc;
        side.push(toA ? 0 : 1);
        if (toA) { idxA.push(k); nA++; } else { idxB.push(k); nB++; }
        pairs.push(nA * nB);
        cum.push(inc); expc.push(ev);
      }
    }
    build();

    var cv = api.canvas({
      aspect: function (w) { return w < 620 ? 1.58 : 0.66; },
      label: '두 계보에 쌓이는 치환과 불화합 쌍, 치환 수에 따른 불화합성 개수와 잡종 적응도',
    });
    var ctx = cv.ctx;

    function sl(id, label, min, max, step, value, fmt, set) {
      return api.slider({
        id: 'mj-dms-' + id, label: label, min: min, max: max, step: step, value: value,
        format: fmt, onInput: function (v) { set(v); draw(); readouts(); },
      });
    }
    var sK = sl('k', '치환 수 K (시간처럼 늘린다)', 0, MAXK, 1, 30,
      function (v) { return v + ' 개'; }, function (v) { S.K = v; });
    var sP = sl('p', '쌍당 불화합 확률 p', -5, -2, 0.05, -4,
      function (v) { return fmtP(Math.pow(10, v)); },
      function (v) { S.p = Math.pow(10, v); build(); });
    var sB = sl('b', '계보 배정 편향 (0.5 공평)', 0.5, 1.0, 0.01, 0.5,
      function (v) { return v.toFixed(2); }, function (v) { S.bias = v; build(); });

    var g = api.group();
    api.button('한 걸음', function () {
      var k = Math.min(MAXK, Math.round(S.K) + 10);
      sK.set(k); S.K = k; draw(); readouts();
    }, { parent: g });
    var playBtn = api.button('이어서 쌓기', function () {
      if (loop.playing) { loop.pause(); playBtn.textContent = '이어서 쌓기'; }
      else { if (S.K >= MAXK) { S.K = 0; sK.set(0); } loop.play(); playBtn.textContent = '멈추기'; }
    }, { parent: g, primary: true });
    var thirdBtn = api.button('3차 상호작용 넣기', function () {
      S.third = !S.third;
      thirdBtn.textContent = S.third ? '3차 상호작용 빼기' : '3차 상호작용 넣기';
      thirdBtn.setAttribute('aria-pressed', S.third ? 'true' : 'false');
      build(); draw(); readouts();
    }, { parent: g, toggle: true });
    api.button('처음으로', function () {
      loop.pause(); playBtn.textContent = '이어서 쌓기';
      S.K = 30; S.p = 1e-4; S.bias = 0.5; S.third = false;
      thirdBtn.textContent = '3차 상호작용 넣기';
      thirdBtn.setAttribute('aria-pressed', 'false');
      sK.set(30); sP.set(-4); sB.set(0.5); build(); draw(); readouts();
    }, { parent: g });

    var rPair = api.readout('쌍 ');
    var rInc = api.readout('불화합성 ');
    var rFit = api.readout('잡종 적응도 ');

    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      var next = Math.min(MAXK, S.K + dt * 60);
      sK.set(Math.round(next)); S.K = next;   // 슬라이더가 먼저, 소수 자리는 뒤에 되돌린다
      if (next >= MAXK) { loop.pause(); playBtn.textContent = '이어서 쌓기'; }
      draw(); readouts();
    });
    loop.pause();                 // 첫 화면은 멈춰 있다

    function fmtP(v) { return v.toExponential(1).replace('e-', ' × 10⁻').replace('+', ''); }
    function nA() { var c = 0; for (var i = 0; i < Math.round(S.K); i++) if (side[i] === 0) c++; return c; }
    function fit(I) { return Math.pow(0.7, I); }

    function readouts() {
      var K = Math.round(S.K), a = nA(), b = K - a;
      rPair.set('계보 1 에 ' + a + ' 개, 계보 2 에 ' + b + ' 개 — 만난 적 없는 쌍 ' + (a * b) + ' 개');
      rInc.set('쌓인 불화합성 ' + cum[K] + ' 개 (기댓값 ' + expc[K].toFixed(2) + ' 개)');
      rFit.set(fit(cum[K]).toFixed(3) + ' (불화합성 하나마다 0.7 배)');
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody;
      var pad = 14, narrow = w < 620;
      if (narrow) {
        lineages(T, pad, 32, w - pad, Math.round(h * 0.25));
        incPanel(T, pad, Math.round(h * 0.40), w - pad, Math.round(h * 0.68));
        fitPanel(T, pad, Math.round(h * 0.79), w - pad, h - 18);
      } else {
        var mid = Math.round(w * 0.46);
        lineages(T, pad, 32, mid - 10, Math.round(h * 0.38));
        fitPanel(T, pad, Math.round(h * 0.52), mid - 10, h - 18);
        incPanel(T, mid + 24, 32, w - pad, h - 18);
      }
    }

    function lineages(T, x0, y0, x1, y1) {
      var K = Math.round(S.K);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('두 계보에 쌓인 치환', x0, y0 - 8);
      var L = x0 + 44, R = x1 - 4;
      var yA = y0 + 12, yB = y1 - 26, bh = 16;
      var cw = (R - L) / MAXK;
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText('계보 1', L - 6, yA + 12); ctx.fillText('계보 2', L - 6, yB + 12);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.strokeRect(L, yA, R - L, bh); ctx.strokeRect(L, yB, R - L, bh);
      var inLink = {};
      var shown = links.filter(function (p) { return p[0] < K && p[1] < K; });
      shown.slice(-70).forEach(function (p) { inLink[p[0]] = 1; inLink[p[1]] = 1; });
      for (var k = 0; k < K; k++) {
        var y = side[k] === 0 ? yA : yB;
        ctx.fillStyle = inLink[k] ? T.figRed : (side[k] === 0 ? T.figBlue : T.figTeal);
        ctx.fillRect(L + k * cw, y + 1, Math.max(1.1, cw - 0.4), bh - 2);
      }
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1;
      ctx.globalAlpha = 0.75;
      shown.slice(-70).forEach(function (p) {
        var xa = L + (side[p[0]] === 0 ? p[0] : p[1]) * cw + cw / 2;
        var xb = L + (side[p[0]] === 0 ? p[1] : p[0]) * cw + cw / 2;
        ctx.beginPath(); ctx.moveTo(xa, yA + bh); ctx.lineTo(xb, yB); ctx.stroke();
      });
      ctx.globalAlpha = 1;
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('빨간 칸과 잇는 선 = 불화합 쌍 (' + shown.length + ' 쌍)', L, yB + bh + 16);
    }

    function incPanel(T, x0, y0, x1, y1) {
      var K = Math.round(S.K);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('치환 수에 따른 불화합성 개수', x0, y0 - 8);
      var L = x0 + 40, R = x1 - 6, B = y1 - 20, Tp = y0 + 6;
      var ymax = Math.max(1, expc[MAXK] * 1.15, cum[MAXK] * 1.05);
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Tp, R - L, B - Tp);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, Tp, R - L, B - Tp);
      var PX = function (k) { return L + k / MAXK * (R - L); };
      var PY = function (v) { return B - Math.min(1, v / ymax) * (B - Tp); };
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.6; ctx.setLineDash([6, 5]);
      ctx.beginPath();
      for (var k = 0; k <= MAXK; k += 5) {
        if (k) ctx.lineTo(PX(k), PY(expc[k])); else ctx.moveTo(PX(k), PY(expc[k]));
      }
      ctx.stroke(); ctx.setLineDash([]);
      if (K > 0) {
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.4; ctx.beginPath();
        ctx.moveTo(PX(0), PY(0));
        for (k = 1; k <= K; k++) { ctx.lineTo(PX(k), PY(cum[k - 1])); ctx.lineTo(PX(k), PY(cum[k])); }
        ctx.stroke();
        ctx.fillStyle = T.figRed;
        ctx.beginPath(); ctx.arc(PX(K), PY(cum[K]), 4.5, 0, 6.2832); ctx.fill();
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText(ymax.toFixed(1), L - 6, Tp + 10); ctx.fillText('0', L - 6, B + 4);
      ctx.textAlign = 'center';
      [0, 100, 200, 300, 400, 500].forEach(function (k) { ctx.fillText(k, PX(k), B + 15); });
      ctx.textAlign = 'left';
      ctx.fillText('점선 = 기댓값, 계단선 = 이 실행에서 쌓인 수', L + 6, Tp + 14);
    }

    function fitPanel(T, x0, y0, x1, y1) {
      var K = Math.round(S.K);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('잡종 적응도', x0, y0 - 8);
      var L = x0 + 40, R = x1 - 6, B = y1 - 18, Tp = y0 + 6;
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Tp, R - L, B - Tp);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, Tp, R - L, B - Tp);
      var PX = function (k) { return L + k / MAXK * (R - L); };
      var PY = function (v) { return B - v * (B - Tp); };
      if (K > 0) {
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.4; ctx.beginPath();
        for (var k = 0; k <= K; k++) {
          if (k) ctx.lineTo(PX(k), PY(fit(cum[k]))); else ctx.moveTo(PX(k), PY(fit(cum[k])));
        }
        ctx.stroke();
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText('1.0', L - 6, PY(1) + 10); ctx.fillText('0', L - 6, B + 4);
      ctx.textAlign = 'left';
      ctx.fillText('가로축 치환 수 K', L + 6, B - 6);
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw(); readouts();
  },
});
