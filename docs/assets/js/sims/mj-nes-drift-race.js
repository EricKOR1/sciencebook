/* 진화생물학 2 ⑨ 부동과 선택의 경주 — 4Ne·s 한 수가 운명을 정한다.
   크기 Ne 인 이배체 집단(유전자 2Ne 개) R 개를 라이트–피셔로 함께 돌린다. 세대마다 상가적 선택으로
   p' = p(1 + s + ps)/(1 + 2ps) 를 구하고 유전자 2Ne 개를 이항 추출해 모두 고정 또는 소실될 때까지 간다.
   고정된 계통의 비율을 기무라 식 u = (1 − e^(−4Ne·s·p0))/(1 − e^(−4Ne·s)) 와 견준다.
   확산 눈금에서 결과는 4Ne·s 와 처음 빈도에만 달리므로, Ne 가 큰 쪽은 4Ne·s 가 같은 작은 집단으로 바꿔 계산한다. */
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
  function kimura(X, p0) {            // X = 4Ne·s
    if (Math.abs(X) < 1e-9) return p0;
    if (X < -700) return 0;
    return -Math.expm1(-X * p0) / -Math.expm1(-X);
  }
  var core = { binom: binom, kimura: kimura };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-nes-drift-race', {
    title: '부동과 선택의 경주 — 4Ne·s',
    caption: '같은 선택 계수 s 를 가진 대립유전자를 집단 크기만 바꾸어 여러 계통에서 끝까지 돌리고, 고정된 계통의 비율을 센다. '
      + 's 를 −0.001 에 두고 Ne 를 100 에서 10000 으로 올려 보자. 같은 s 가 "거의 중립"에서 "제거됨"으로 바뀌고, '
      + '화면 위의 표시도 부동 지배에서 선택 지배로 넘어간다. 막대가 모의로 센 비율, 점선이 기무라 식의 예측값, 가는 점선이 중립값 p₀ 이다. '
      + 'Ne 가 큰 쪽은 세대 수가 너무 많아지므로 4Ne·s 와 처음 빈도가 같은 작은 집단으로 바꾸어 계산한다(확산 눈금에서 같은 문제다). '
      + '씨앗을 고정했으므로 같은 설정이면 같은 결과가 나오며, 씨앗을 바꾸면 같은 설정에서 얼마나 흔들리는지 볼 수 있다.',
    init: function (api) {
      var P = { logNe: 2, t: -1.3, p0: 0.05, R: 400, auto: false }, seed = 20261226;
      var run = null, quiet = false;

      function sOf(t) {
        if (t === 0) return 0;
        var m = 0.05 * Math.pow(10, Math.abs(t) - 3);
        var e = Math.pow(10, Math.floor(Math.log10(m)) - 1);
        return (t < 0 ? -1 : 1) * Math.round(m / e) * e;      // 두 자리로 다듬어 읽기 좋게
      }
      function sTxt(s) {
        if (s === 0) return '0';
        var a = Math.abs(s), body;
        if (a >= 1e-4) body = String(+a.toFixed(6));
        else { var e = Math.floor(Math.log10(a)); body = +(a / Math.pow(10, e)).toFixed(1) + ' × 10' + String(e).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; }); }
        return (s < 0 ? '−' : '') + body;
      }
      function dims() {
        var Ne = Math.round(Math.pow(10, P.logNe)), s = sOf(P.t);
        var X = 4 * Ne * s;
        var p0 = P.auto ? 1 / (2 * Ne) : P.p0;
        var Nc = Math.min(Ne, P.auto ? 400 : 600);          // 계산용 크기(확산 눈금에서 같은 문제)
        var k0 = Math.max(1, Math.min(2 * Nc - 1, Math.round(p0 * 2 * Nc)));
        return { Ne: Ne, s: s, X: X, p0: p0, Nc: Nc, sc: X / (4 * Nc), p0c: k0 / (2 * Nc), k0: k0 };
      }
      function reset() {
        var d = dims(), rnd = mulberry(seed);
        var k = new Int32Array(P.R);
        for (var i = 0; i < P.R; i++) k[i] = d.k0;
        var act = []; for (i = 0; i < P.R; i++) act.push(i);
        run = { d: d, rnd: rnd, k: k, act: act, gen: 0, fixed: 0, lost: 0, traj: [] };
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
        for (i = 0; i < run.traj.length; i++) if (run.traj[i].length < 6000) run.traj[i].push(run.k[i] / n2);
      }
      function advance(ms) {
        var t0 = performance.now();
        while (run.act.length && performance.now() - t0 < ms) {
          for (var g = 0; g < 25 && run.act.length; g++) stepGen();
        }
      }
      function num(v) {
        if (v === 0) return '0';
        if (Math.abs(v) >= 0.001 && Math.abs(v) < 1e4) return String(+(+v).toPrecision(3)).replace('-', '−');
        var e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e);
        return (m.toFixed(1) + ' × 10' + String(e).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; })).replace('-', '−');
      }

      var rX = api.readout('4Ne·s = ');
      var rF = api.readout('고정 / 끝난 계통 = ');
      var rR = api.readout('고정 비율 ÷ 중립값 = ');
      var g1 = api.group();
      var sNe = api.slider({ id: 'mj-nes-drift-race-ne', label: '유효 집단 크기 Ne', min: 1, max: 5, step: 0.01, value: P.logNe, parent: g1,
        format: function (v) { return num(Math.round(Math.pow(10, v))); },
        onInput: function (v) { P.logNe = +v; if (!quiet) { reset(); show(); loop.play(); } } });
      var sS = api.slider({ id: 'mj-nes-drift-race-s', label: '선택 계수 s', min: -3, max: 3, step: 0.05, value: P.t, parent: g1,
        format: function (v) { var s = sOf(+v); return s > 0 ? '+' + sTxt(s) : sTxt(s); },
        onInput: function (v) { P.t = +v; if (!quiet) { reset(); show(); loop.play(); } } });
      var g2 = api.group();
      var sP = api.slider({ id: 'mj-nes-drift-race-p0', label: '처음 빈도 p₀', min: 0.01, max: 0.5, step: 0.01, value: P.p0, parent: g2,
        format: function (v) { return P.auto ? '1/(2Ne)' : (+v).toFixed(2); },
        onInput: function (v) { P.p0 = +v; if (!quiet) { var was = P.auto; P.auto = false; bA.setAttribute('aria-pressed', 'false'); if (was) { quiet = true; sP.set(P.p0); quiet = false; } reset(); show(); loop.play(); } } });
      var sR = api.slider({ id: 'mj-nes-drift-race-r', label: '반복 계통 수', min: 50, max: 2000, step: 50, value: P.R, parent: g2,
        format: function (v) { return String(v); },
        onInput: function (v) { P.R = +v; if (!quiet) { reset(); show(); loop.play(); } } });
      var g3 = api.group();
      var bA = api.button('p₀ = 1/(2Ne) (새 돌연변이)', function (b) {
        P.auto = !P.auto; b.setAttribute('aria-pressed', P.auto ? 'true' : 'false');
        quiet = true; sP.set(P.p0); quiet = false; reset(); show(); loop.play();
      }, { parent: g3, toggle: true, pressed: false });
      api.button('다시 돌리기', function () { reset(); show(); loop.play(); }, { parent: g3, primary: true });
      api.button('끝까지', function () { while (run.act.length) advance(50); show(); }, { parent: g3 });
      api.button('씨앗 바꾸기', function () { seed = (seed * 1664525 + 1013904223) >>> 0; reset(); show(); loop.play(); }, { parent: g3 });

      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.4 : 0.58; },
        label: '여러 계통의 빈도 궤적과 고정된 계통의 비율 막대' });
      var ctx = cv.ctx;
      function txt(T, s, x, y, col, al, size, bold) {
        ctx.fillStyle = col; ctx.textAlign = al || 'left';
        ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T.fontBody; ctx.fillText(s, x, y);
      }
      function show() {
        var d = run.d, done = run.fixed + run.lost;
        rX.set(num(d.X) + (Math.abs(d.X) < 1 ? '  (부동 지배)' : '  (선택 지배)'));
        rF.set(run.fixed + ' / ' + done + (run.act.length ? '  (진행 중 ' + run.act.length + ', ' + run.gen + ' 세대)' : ''));
        rR.set(done >= 30 ? num((run.fixed / done) / d.p0c) + ' 배' : '아직 모자라다');
        draw();
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, wide = w >= 560, d = run.d;
        ctx.clearRect(0, 0, w, h);
        var hd = 30;
        var big = '4Ne·s = ' + num(d.X), dom = Math.abs(d.X) < 1 ? '부동 지배' : '선택 지배';
        txt(T, big, 4, 22, T.figInk, 'left', wide ? 19 : 16, true);
        var bx = 4 + ctx.measureText(big).width + 12;
        ctx.fillStyle = Math.abs(d.X) < 1 ? T.figSoftBlue : T.figSoftRed;
        ctx.strokeStyle = Math.abs(d.X) < 1 ? T.figBlue : T.figRed; ctx.lineWidth = 1.4;
        var bwid = (wide ? 80 : 70), bhei = (wide ? 24 : 21);
        ctx.beginPath(); ctx.rect(bx, 22 - bhei + 4, bwid, bhei); ctx.fill(); ctx.stroke();
        txt(T, dom, bx + bwid / 2, 22, Math.abs(d.X) < 1 ? T.figBlue : T.figRed, 'center', wide ? 13 : 12, true);
        if (wide) txt(T, 'Ne = ' + num(d.Ne) + ', s = ' + (d.s > 0 ? '+' : '') + sTxt(d.s)
          + (d.Nc < d.Ne ? '  (계산은 Ne = ' + d.Nc + ' 로 바꾸어)' : ''), w - 4, 22, T.figMuted, 'right', 12);
        var A, B;
        if (wide) { A = { x: 46, y: hd + 26, w: w * 0.52 - 64, h: h - hd - 60 }; B = { x: w * 0.52 + 44, y: hd + 26, w: w * 0.48 - 60, h: h - hd - 60 }; }
        else { A = { x: 42, y: hd + 20, w: w - 56, h: (h - hd) * 0.4 }; B = { x: 42, y: hd + (h - hd) * 0.4 + 60, w: w - 56, h: (h - hd) * 0.6 - 86 }; }
        // (가) 궤적
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(A.x, A.y + A.h); ctx.lineTo(A.x + A.w, A.y + A.h); ctx.stroke();
        txt(T, '빈도 (앞의 ' + run.traj.length + ' 계통)', A.x - 6, A.y - 8, T.figInk, 'left', 12);
        txt(T, '1', A.x - 5, A.y + 4, T.figMuted, 'right', 11);
        txt(T, '0', A.x - 5, A.y + A.h + 4, T.figMuted, 'right', 11);
        var gmax = 10; run.traj.forEach(function (tr) { gmax = Math.max(gmax, tr.length - 1); });
        txt(T, run.gen + ' 세대', A.x + A.w, A.y + A.h + 16, T.figMuted, 'right', 11);
        run.traj.forEach(function (tr) {
          var last = tr[tr.length - 1];
          ctx.strokeStyle = last >= 1 ? T.figGreen : (last <= 0 ? T.figLine : T.figBlue);
          ctx.lineWidth = last >= 1 ? 2.2 : 1.1;
          ctx.beginPath();
          var st = Math.max(1, Math.floor(tr.length / 500));
          for (var k = 0; k < tr.length; k += st) {
            var xx = A.x + k / gmax * A.w, yy = A.y + A.h - tr[k] * A.h;
            if (k) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy);
          }
          ctx.stroke();
        });
        txt(T, '굵은 선 = 고정, 흐린 선 = 소실', A.x, A.y + A.h + 16, T.figMuted, 'left', 11);
        // (나) 고정된 계통의 비율
        var done = run.fixed + run.lost, obs = done ? run.fixed / done : null;
        var th = kimura(d.X, d.p0c), top = Math.max(d.p0c, th, obs || 0) * 1.35 || 1e-3;
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x, B.y + B.h); ctx.lineTo(B.x + B.w, B.y + B.h); ctx.stroke();
        txt(T, '고정된 계통의 비율', B.x - 6, B.y - 8, T.figInk, 'left', 12);
        var Yb = function (v) { return B.y + B.h - Math.max(0, Math.min(v, top)) / top * B.h; };
        txt(T, num(top), B.x - 5, B.y + 4, T.figMuted, 'right', 11);
        txt(T, '0', B.x - 5, B.y + B.h + 4, T.figMuted, 'right', 11);
        ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(B.x, Yb(d.p0c)); ctx.lineTo(B.x + B.w, Yb(d.p0c)); ctx.stroke(); ctx.setLineDash([]);
        txt(T, '중립값 p₀ = ' + num(d.p0c), B.x + B.w - 4, Yb(d.p0c) - 6, T.figMuted, 'right', 11);
        var bw2 = B.w * 0.36, bx2 = B.x + B.w * 0.3;
        if (done >= 30 && obs != null) {
          ctx.fillStyle = T.figBlue; ctx.fillRect(bx2, Yb(obs), bw2, B.y + B.h - Yb(obs));
          var near = Math.abs(Yb(obs) - Yb(th)) < 18, ly = near ? Yb(obs) + 18 : Math.max(B.y + 12, Yb(obs) - 8);
          if (near && ly > B.y + B.h - 6) ly = Math.max(B.y + 12, Yb(obs) - 8);
          txt(T, num(obs), bx2 + bw2 / 2, ly, near && ly > Yb(obs) ? T.figPaper : T.figBlue, 'center', 12.5, true);
        } else {
          txt(T, '계통이 끝나기를 기다리는 중', B.x + B.w / 2, B.y + B.h / 2, T.figMuted, 'center', 12);
        }
        ctx.strokeStyle = T.figViolet; ctx.setLineDash([6, 4]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(B.x + 2, Yb(th)); ctx.lineTo(B.x + B.w, Yb(th)); ctx.stroke(); ctx.setLineDash([]);
        txt(T, '기무라 식 ' + num(th), B.x + 6, Math.max(B.y + 12, Yb(th) - 7), T.figViolet, 'left', 12);
        txt(T, '모의', bx2 + bw2 / 2, B.y + B.h + 16, T.figMuted, 'center', 11);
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
