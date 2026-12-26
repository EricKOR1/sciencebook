/* 진화생물학 2 ⑨ 부동과 선택의 줄다리기 — 4Ne·s 한 수로 결정되는가.
   크기 Ne 인 이배체 집단(유전자 2Ne 개) R 개를 라이트–피셔로 함께 돌린다. 세대마다 상가적 선택으로
   p' = p(1 + s + ps)/(1 + 2ps) 를 구하고 유전자 2Ne 개를 이항 추출한다. 처음 빈도는 새 돌연변이 1/(2Ne).
   확산 눈금에서 결과는 4Ne·s 와 4Ne·p0 에만 달리므로, Ne 가 커도 4Ne·s 가 같은 작은 집단으로 바꿔 계산한다. */
(function () {
  function mulberry(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function binom(n, p, rnd) {
    if (p <= 0) return 0;
    if (p >= 1) return n;
    if (p > 0.5) return n - binom(n, 1 - p, rnd);
    var np = n * p;
    if (np < 25) {
      var x = 0, sum = 0, lq = Math.log(1 - p);
      while (true) {
        sum += Math.floor(Math.log(1 - rnd()) / lq) + 1;
        if (sum > n) return x;
        x++;
      }
    }
    var u1 = rnd() || 1e-12, u2 = rnd();
    var z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    var k = Math.round(np + Math.sqrt(np * (1 - p)) * z);
    return k < 0 ? 0 : (k > n ? n : k);
  }
  function kimura(X, p0) {            // X = 4Ne·s, 처음 빈도 p0
    if (Math.abs(X) < 1e-9) return p0;
    if (X < -700) return 0;
    return -Math.expm1(-X * p0) / -Math.expm1(-X);
  }
  var core = { binom: binom, kimura: kimura };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-nes-drift-race', {
    title: '부동과 선택의 줄다리기 — 4Ne·s',
    caption: '새 돌연변이 하나(처음 빈도 1/2Ne)로 시작하는 집단 여럿을 라이트–피셔로 끝까지 돌려 고정된 비율을 센다. '
      + '집단 크기 Ne 와 선택 계수 s 를 따로 움직이면서, 고정 확률이 둘 각각이 아니라 곱 4Ne·s 로 정해지는지 확인해 보자. '
      + '"Ne 를 10 배, s 를 1/10 로" 단추는 4Ne·s 를 그대로 둔 채 두 수만 바꾼다 — 막대가 제자리에 머무르면 눈금은 하나뿐인 셈이다. '
      + '가로 막대는 중립값 1/(2Ne) 를 1 로 본 상대 고정 확률이고, 점선은 기무라 식의 값이다. '
      + 'Ne 가 큰 쪽은 세대 수가 너무 많아지므로 4Ne·s 와 4Ne·p0 가 같은 작은 집단으로 바꿔 계산한다(확산 눈금에서 같은 문제다). '
      + '씨앗을 고정했으므로 같은 설정이면 같은 결과가 나온다.',
    init: function (api) {
      var P = { logNe: 3, s: 0.001, R: 400 }, seed = 20261226;
      var run = null, auto = false;

      function dims() {                      // 실제 계산에 쓰는 작은 집단
        var Ne = Math.round(Math.pow(10, P.logNe));
        var X = 4 * Ne * P.s;                 // 지키려는 값
        var Nc = Math.min(Ne, 1500);          // 계산용 크기
        var p0 = 1 / (2 * Ne);
        var kc = Math.max(1, Math.round(p0 * 2 * Nc));
        var sc = X / (4 * Nc);
        return { Ne: Ne, X: X, Nc: Nc, sc: sc, k0: kc, p0c: kc / (2 * Nc), p0: p0 };
      }
      function reset() {
        var d = dims(), rnd = mulberry(seed);
        var k = new Int32Array(P.R);
        for (var i = 0; i < P.R; i++) k[i] = d.k0;
        var act = []; for (i = 0; i < P.R; i++) act.push(i);
        run = { d: d, rnd: rnd, k: k, act: act, gen: 0, fixed: 0, lost: 0, traj: [], done: false };
        for (i = 0; i < 24 && i < P.R; i++) run.traj.push([d.p0c]);
      }
      function stepGen() {
        var d = run.d, n2 = 2 * d.Nc, next = [];
        for (var j = 0; j < run.act.length; j++) {
          var i = run.act[j], p = run.k[i] / n2;
          var ps = p * (1 + d.sc + p * d.sc) / (1 + 2 * p * d.sc);
          var kk = binom(n2, ps, run.rnd);
          run.k[i] = kk;
          if (kk === 0) run.lost++;
          else if (kk === n2) run.fixed++;
          else next.push(i);
        }
        run.act = next; run.gen++;
        for (i = 0; i < run.traj.length; i++) {
          if (run.traj[i].length < 4000) run.traj[i].push(run.k[i] / n2);
        }
        if (!run.act.length) run.done = true;
      }
      function advance(ms) {
        var t0 = performance.now();
        while (run.act.length && performance.now() - t0 < ms) {
          for (var g = 0; g < 25 && run.act.length; g++) stepGen();
        }
      }

      var rX = api.readout('4Ne·s = ');
      var rNs = api.readout('Ne 와 s = ');
      var rF = api.readout('고정 / 끝난 집단 = ');
      var rR = api.readout('중립 대비 (모의) = ');
      var g1 = api.group();
      var sNe = api.slider({ id: 'mj-nes-drift-race-ne', label: '집단 크기 Ne', min: 1, max: 5, step: 0.01, value: P.logNe, parent: g1,
        format: function (v) { var x = Math.round(Math.pow(10, v)); return x >= 10000 ? (x / 1000) + '천' : String(x); },
        onInput: function (v) { P.logNe = +v; reset(); show(); } });
      var sS = api.slider({ id: 'mj-nes-drift-race-s', label: '선택 계수 s', min: -4, max: -1, step: 0.01, value: Math.log10(P.s), parent: g1,
        format: function (v) { return (+Math.pow(10, v)).toExponential(1).replace('-', '−').replace('e', ' × 10^').replace('^+', '^'); },
        onInput: function (v) { P.s = Math.pow(10, +v); reset(); show(); } });
      var g2 = api.group();
      api.button('다시 돌리기', function () { reset(); show(); loop.play(); }, { parent: g2, primary: true });
      api.button('끝까지', function () { while (run.act.length) advance(60); show(); }, { parent: g2 });
      api.button('Ne 를 10 배, s 를 1/10 로', function () {
        var ne = Math.min(5, P.logNe + 1), ss = Math.max(-4, Math.log10(P.s) - 1);
        P.logNe = ne; P.s = Math.pow(10, ss);
        sNe.set(ne); sS.set(ss); reset(); show(); loop.play();
      }, { parent: g2 });
      api.button('씨앗 바꾸기', function () { seed = (seed * 1664525 + 1013904223) >>> 0; reset(); show(); loop.play(); }, { parent: g2 });

      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.56; },
        label: '빈도 궤적과 중립 대비 고정 확률 막대' });
      var ctx = cv.ctx;
      function txt(T, s, x, y, col, al, size, bold) {
        ctx.fillStyle = col; ctx.textAlign = al || 'left';
        ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T.fontBody; ctx.fillText(s, x, y);
      }
      function num(v) {
        if (v === 0) return '0';
        if (Math.abs(v) >= 0.01 && Math.abs(v) < 1e4) return (+v).toPrecision(3).replace('-', '−');
        var e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e);
        return (m.toFixed(2) + ' × 10' + String(e).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; })).replace('-', '−');
      }
      function show() {
        var d = run.d, done = run.fixed + run.lost;
        rX.set(num(d.X) + (Math.abs(d.X) < 1 ? '  (|4Ne·s| < 1 — 부동이 이긴다)' : '  (|4Ne·s| > 1 — 선택이 이긴다)'));
        rNs.set(d.Ne + ' 와 ' + num(P.s) + (d.Nc < d.Ne ? '  (계산은 Ne = ' + d.Nc + ' 로 바꾸어)' : ''));
        rF.set(run.fixed + ' / ' + done + (run.act.length ? '  (진행 중 ' + run.act.length + ', ' + run.gen + ' 세대)' : ''));
        rR.set(done >= 20 ? num((run.fixed / done) / d.p0c) + ' 배' : '아직 모자라다');
        draw();
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, wide = w >= 560;
        ctx.clearRect(0, 0, w, h);
        var A, B;
        if (wide) { A = { x: 46, y: 24, w: w * 0.5 - 60, h: h - 70 }; B = { x: w * 0.5 + 40, y: 24, w: w * 0.5 - 70, h: h - 70 }; }
        else { A = { x: 42, y: 20, w: w - 56, h: h * 0.42 }; B = { x: 42, y: h * 0.42 + 56, w: w - 56, h: h * 0.58 - 86 }; }
        var d = run.d;
        // (1) 궤적
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(A.x, A.y + A.h); ctx.lineTo(A.x + A.w, A.y + A.h); ctx.stroke();
        txt(T, '빈도 (집단 ' + run.traj.length + ' 개)', A.x - 6, A.y - 8, T.figInk, 'left', 12);
        txt(T, '1', A.x - 5, A.y + 4, T.figMuted, 'right', 11);
        txt(T, '0', A.x - 5, A.y + A.h + 4, T.figMuted, 'right', 11);
        var gmax = 10; run.traj.forEach(function (tr) { gmax = Math.max(gmax, tr.length - 1); });
        txt(T, run.gen + ' 세대', A.x + A.w, A.y + A.h + 16, T.figMuted, 'right', 11);
        run.traj.forEach(function (tr) {
          var last = tr[tr.length - 1];
          ctx.strokeStyle = last >= 1 ? T.figGreen : (last <= 0 ? T.figLine : T.figBlue);
          ctx.lineWidth = last >= 1 ? 2 : 1.1;
          ctx.beginPath();
          var st = Math.max(1, Math.floor(tr.length / 500));
          for (var k = 0; k < tr.length; k += st) {
            var xx = A.x + k / gmax * A.w, yy = A.y + A.h - tr[k] * A.h;
            if (k) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy);
          }
          ctx.stroke();
        });
        txt(T, '굵은 선 = 고정된 집단', A.x + 6, A.y + 14, T.figMuted, 'left', 11);
        // (2) 중립 대비 막대
        var done = run.fixed + run.lost;
        var obs = done ? (run.fixed / done) / d.p0c : null;
        var th = kimura(d.X, d.p0c) / d.p0c;
        var top = Math.max(2.4, Math.ceil(Math.max(th, obs || 0) * 1.25));
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x, B.y + B.h); ctx.lineTo(B.x + B.w, B.y + B.h); ctx.stroke();
        txt(T, '고정 확률 ÷ 중립값 1/(2Ne)', B.x - 6, B.y - 8, T.figInk, 'left', 12);
        var Yb = function (v) { return B.y + B.h - Math.max(0, Math.min(v, top)) / top * B.h; };
        [0, 1, 2].concat(top > 4 ? [Math.round(top)] : []).forEach(function (v) {
          if (v > top) return;
          txt(T, String(v), B.x - 5, Yb(v) + 4, T.figMuted, 'right', 11);
          ctx.strokeStyle = v === 1 ? T.figMuted : T.figLine; ctx.setLineDash(v === 1 ? [4, 3] : [2, 4]);
          ctx.beginPath(); ctx.moveTo(B.x, Yb(v)); ctx.lineTo(B.x + B.w, Yb(v)); ctx.stroke(); ctx.setLineDash([]);
        });
        txt(T, '1 = 중립과 같다', B.x + B.w - 4, Yb(1) - 6, T.figMuted, 'right', 11);
        var bw = B.w * 0.26;
        if (done >= 20 && obs != null) {
          ctx.fillStyle = T.figBlue;
          ctx.fillRect(B.x + B.w * 0.18, Yb(obs), bw, B.y + B.h - Yb(obs));
          txt(T, num(obs) + ' 배', B.x + B.w * 0.18 + bw / 2, Yb(obs) - 8, T.figBlue, 'center', 12, true);
        } else {
          txt(T, '집단이 끝나기를 기다리는 중', B.x + B.w * 0.18 + bw / 2, B.y + B.h / 2, T.figMuted, 'center', 12);
        }
        ctx.fillStyle = T.figViolet;
        ctx.fillRect(B.x + B.w * 0.56, Yb(th), bw, B.y + B.h - Yb(th));
        txt(T, num(th) + ' 배', B.x + B.w * 0.56 + bw / 2, Yb(th) - 8, T.figViolet, 'center', 12, true);
        txt(T, '모의', B.x + B.w * 0.18 + bw / 2, B.y + B.h + 16, T.figMuted, 'center', 11);
        txt(T, '기무라 식', B.x + B.w * 0.56 + bw / 2, B.y + B.h + 16, T.figMuted, 'center', 11);
        txt(T, '4Ne·s = ' + num(d.X), B.x + 6, B.y + 14, T.figInk, 'left', 12.5, true);
      }
      var loop = api.loop(function (dt) {
        if (!(dt > 0)) return;
        advance(12); show();
        if (!run.act.length) loop.pause();
      });
      reset(); api.onResize(show); show();
    },
  });
})();
