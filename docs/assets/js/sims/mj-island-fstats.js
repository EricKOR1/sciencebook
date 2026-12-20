/* 유전학 8 ⑩ 섬 모형과 F 통계량.
   섬 k 개, 섬마다 이배체 N 개체(유전자형 = A 의 개수 0·1·2). 다음 세대의 개체마다
   확률 m 으로 이주자(빈도 0.5 로 고정된 이주자 풀에서 하디–바인베르크 유전자형), 아니면
   확률 S 로 자가 수분(부모 하나의 두 생식세포), 아니면 섬 안의 무작위 두 부모에게서 생식세포 하나씩.
   H_I(관찰 이형접합도 평균), H_S(섬별 2p_iq_i 평균), H_T(2p̄q̄)로 F_IS, F_ST, F_IT 를 센다. */
(function () {
  function gam(g, rnd) { return g === 2 ? 1 : (g === 0 ? 0 : (rnd() < 0.5 ? 1 : 0)); }
  function makeIslands(k, N, rnd, from) {
    var I = [];
    for (var i = 0; i < k; i++) {
      var a = new Uint8Array(N);
      for (var j = 0; j < N; j++) {
        if (from && from[i % from.length]) { var src = from[i % from.length]; a[j] = src[(rnd() * src.length) | 0]; }
        else a[j] = (rnd() < 0.5 ? 1 : 0) + (rnd() < 0.5 ? 1 : 0);
      }
      I.push(a);
    }
    return I;
  }
  function stepGen(I, m, S, pm, rnd) {
    return I.map(function (a) {
      var N = a.length, b = new Uint8Array(N);
      for (var j = 0; j < N; j++) {
        var r = rnd();
        if (r < m) b[j] = (rnd() < pm ? 1 : 0) + (rnd() < pm ? 1 : 0);
        else if (rnd() < S) { var g = a[(rnd() * N) | 0]; b[j] = gam(g, rnd) + gam(g, rnd); }
        else b[j] = gam(a[(rnd() * N) | 0], rnd) + gam(a[(rnd() * N) | 0], rnd);
      }
      return b;
    });
  }
  function fstats(I) {
    var HI = 0, HS = 0, ps = [], pb = 0, nAA = 0, nAa = 0, naa = 0, tot = 0;
    I.forEach(function (a) {
      var c = 0, het = 0;
      for (var j = 0; j < a.length; j++) { c += a[j]; if (a[j] === 1) het++; if (a[j] === 2) nAA++; else if (a[j] === 1) nAa++; else naa++; }
      var p = c / (2 * a.length); ps.push(p); pb += p; HI += het / a.length; HS += 2 * p * (1 - p); tot += a.length;
    });
    var k = I.length; HI /= k; HS /= k; pb /= k;
    var HT = 2 * pb * (1 - pb);
    return { ps: ps, pb: pb, HI: HI, HS: HS, HT: HT,
      FIS: HS > 0 ? 1 - HI / HS : NaN, FST: HT > 0 ? 1 - HS / HT : NaN, FIT: HT > 0 ? 1 - HI / HT : NaN,
      geno: [nAA / tot, nAa / tot, naa / tot] };
  }
  var core = { makeIslands: makeIslands, stepGen: stepGen, fstats: fstats };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-island-fstats', {
    title: '섬 모형과 F 통계량',
    caption: '섬 여러 개가 빈도 0.5 로 고정된 이주자 풀에서 세대마다 비율 m 의 이주자를 받는다. 왼쪽 위는 섬마다의 빈도 궤적, 왼쪽 아래는 F_IS·F_ST·F_IT 의 시간 변화와 평형 이론값(점선: F_ST ≈ 1/(1 + 4Nm), F_IS = S/(2 − S)), 오른쪽은 모든 섬을 합친 표본의 유전자형 빈도와 합친 빈도의 평형 기대값(점선 윤곽, 모자란 이형접합체는 빗금)이다. '
      + '"이주 끊기"를 누르면 F_ST 가 1 − e^(−t/2N) 꼴로 천천히 오르는 것을, "Nm = 1 유지"를 누르면 N 과 m 이 바뀌어도 F_ST 가 같은 높이에 머무는 것을 확인해 보자. '
      + '이론값은 섬이 아주 많고 m·1/N 이 작다는 근사이다. 섬 수가 적으면 F 값이 크게 출렁이므로 읽기 값은 최근 50 세대의 평균이다. 모의 값이 이론선에서 벗어나는 까닭은 셋이다. '
      + '(1) p̄ 를 몇 안 되는 섬에서 구하므로 F_ST 가 약 (k − 1)/k 배로 낮게 나온다(섬 10 개, S = 0 이면 0.20 대신 약 0.18). (2) 자가 수분은 유효 크기를 1/(1 + F_IS) 배로 줄여 F_ST 를 높인다(기본값 S = 0.2 에서는 (1)과 거의 상쇄되어 약 0.20, S = 0.8 이면 약 0.29). '
      + '(3) 이주자는 근교되지 않은 채 들어오므로 F_IS 는 (1 − m)S/(2 − (1 − m)S) 쪽으로 낮아진다(m = 0.1, S = 0.8 이면 0.67 대신 약 0.56).',
    init: function (api) {
      var P = { k: 10, N: 100, m: 0.01, S: 0.2 }, PM = 0.5, W = 300;
      var I, hist, t, cut, running = !api.reduced, acc = 0, nmIdx = 1;
      var rnd = Math.random;
      function reset() { I = makeIslands(P.k, P.N, rnd); t = 0; hist = []; cut = null; rec(); }
      function rec() { var f = fstats(I); f.t = t; hist.push(f); if (hist.length > 3000) hist.shift(); }
      function gen(n) { for (var i = 0; i < n; i++) { I = stepGen(I, P.m, P.S, PM, rnd); t++; rec(); } }
      function avg(key, n) {
        var s = 0, c = 0;
        for (var i = Math.max(0, hist.length - n); i < hist.length; i++) if (isFinite(hist[i][key])) { s += hist[i][key]; c++; }
        return c ? s / c : NaN;
      }
      var rT = api.readout('세대 = '), rIS = api.readout('F_IS (이론) = '), rST = api.readout('F_ST (이론) = '), rIT = api.readout('F_IT = ');
      function fx(v) { return isFinite(v) ? v.toFixed(3).replace('-', '−') : '–'; }
      var g1 = api.group(), g2 = api.group();
      var sk = api.slider({ id: 'mj-island-fstats-k', label: '섬의 수', min: 2, max: 20, step: 1, value: P.k, parent: g1,
        format: String, onInput: function (v) { P.k = v; I = makeIslands(P.k, P.N, rnd, I); show(); } });
      var sN = api.slider({ id: 'mj-island-fstats-n', label: '섬 크기 N', min: 10, max: 500, step: 5, value: P.N, parent: g1,
        format: String, onInput: function (v) { P.N = v; I = makeIslands(P.k, P.N, rnd, I); show(); } });
      var sm = api.slider({ id: 'mj-island-fstats-m', label: '이주율 m', min: 0, max: 0.2, step: 0.0025, value: P.m, parent: g2,
        format: function (v) { return (+v).toFixed(4); }, onInput: function (v) { P.m = v; cut = v === 0 ? { t: t, F: avg('FST', 5) } : null; show(); } });
      var sS = api.slider({ id: 'mj-island-fstats-s', label: '자가 수분 비율 S', min: 0, max: 1, step: 0.05, value: P.S, parent: g2,
        format: function (v) { return (+v).toFixed(2); }, onInput: function (v) { P.S = v; show(); } });
      var gb = api.group();
      api.button('처음부터', function () { reset(); show(); }, { parent: gb });
      var bRun = api.button(running ? '멈춤' : '재개', function (b) { running = !running; b.textContent = running ? '멈춤' : '재개'; if (running) loop.play(); else loop.pause(); }, { parent: gb });
      api.button('100 세대 진행', function () { gen(100); show(); }, { parent: gb });
      var gc = api.group();
      api.button('이주 끊기 (m = 0)', function () { sm.set(0); }, { parent: gc, primary: true });
      var NMS = [[25, 0.04], [100, 0.01], [400, 0.0025]];
      api.button('Nm = 1 유지하며 N·m 바꾸기', function () {
        nmIdx = (nmIdx + 1) % NMS.length;
        sN.set(NMS[nmIdx][0]); sm.set(NMS[nmIdx][1]);
        P.N = NMS[nmIdx][0]; P.m = NMS[nmIdx][1]; show();
      }, { parent: gc });

      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.62; }, label: '섬별 빈도 궤적, F 통계량의 시간 변화, 합친 표본의 유전자형 막대' });
      var ctx = cv.ctx;
      function txt(T, s, x, y, col, al, size) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (size || 12) + 'px ' + T.fontBody; ctx.fillText(s, x, y); }
      function frame(T, R, ylab) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(R.x, R.y); ctx.lineTo(R.x, R.y + R.h); ctx.lineTo(R.x + R.w, R.y + R.h); ctx.stroke();
        txt(T, ylab, R.x, R.y - 7, T.figInk, 'left', 12);
      }
      function show() {
        var fst = 1 / (1 + 4 * P.N * P.m), fis = P.S / (2 - P.S);
        rT.set(String(t) + ' (Nm = ' + (P.N * P.m).toPrecision(3) + ')');
        rIS.set(fx(avg('FIS', 50)) + ' (' + fx(fis) + ')');
        rST.set(fx(avg('FST', 50)) + ' (' + (P.m > 0 ? fx(fst) : '이주 없음 → 1') + ')');
        rIT.set(fx(avg('FIT', 50)));
        draw();
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, wide = w >= 560;
        ctx.clearRect(0, 0, w, h);
        var A, B, Cc;
        if (wide) { A = { x: 46, y: 22, w: w * 0.62 - 60, h: h * 0.4 }; B = { x: 46, y: h * 0.4 + 62, w: w * 0.62 - 60, h: h * 0.6 - 104 }; Cc = { x: w * 0.62 + 30, y: 40, w: w * 0.38 - 46, h: h - 130 }; }
        else { A = { x: 40, y: 22, w: w - 56, h: h * 0.22 }; B = { x: 40, y: h * 0.22 + 60, w: w - 56, h: h * 0.27 }; Cc = { x: 40, y: h * 0.49 + 150, w: w - 56, h: h * 0.51 - 200 }; }
        var t0 = Math.max(0, t - W), t1 = Math.max(W, t);
        var X = function (R, tt) { return R.x + (tt - t0) / (t1 - t0) * R.w; };
        var H0 = hist.length - (t - t0) - 1;
        // 궤적
        frame(T, A, '섬마다의 A 빈도');
        txt(T, '1', A.x - 5, A.y + 4, T.figMuted, 'right', 11); txt(T, '0', A.x - 5, A.y + A.h + 4, T.figMuted, 'right', 11);
        var pal = [T.figBlue, T.figRed, T.figGreen, T.figAmber, T.figViolet, T.figTeal, T.figAccent, T.figMuted];
        var k = hist[hist.length - 1].ps.length;
        for (var i = 0; i < k; i++) {
          ctx.strokeStyle = pal[i % pal.length]; ctx.lineWidth = 1.3; ctx.beginPath(); var st = false;
          for (var j = Math.max(0, H0); j < hist.length; j++) {
            var q = hist[j].ps[i]; if (q == null) { st = false; continue; }
            var xx = X(A, hist[j].t), yy = A.y + A.h - q * A.h;
            if (st) ctx.lineTo(xx, yy); else { ctx.moveTo(xx, yy); st = true; }
          }
          ctx.stroke();
        }
        ctx.strokeStyle = T.figInk; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(A.x, A.y + A.h / 2); ctx.lineTo(A.x + A.w, A.y + A.h / 2); ctx.stroke(); ctx.setLineDash([]);
        txt(T, '이주자 풀 0.5', A.x + A.w - 2, A.y + A.h / 2 - 4, T.figMuted, 'right', 11);
        // F 통계량
        var ymax = 1; frame(T, B, 'F 통계량');
        var Y = function (v) { return B.y + B.h - Math.max(0, Math.min(1, v / ymax)) * B.h; };
        [0, 0.25, 0.5, 0.75, 1].forEach(function (v) {
          ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(B.x, Y(v)); ctx.lineTo(B.x + B.w, Y(v)); ctx.stroke(); ctx.setLineDash([]);
          txt(T, String(v), B.x - 5, Y(v) + 4, T.figMuted, 'right', 11);
        });
        txt(T, String(t0), B.x, B.y + B.h + 14, T.figMuted, 'center', 11); txt(T, t1 + ' 세대', B.x + B.w, B.y + B.h + 14, T.figMuted, 'right', 11);
        var ser = [['FIS', T.figRed, 'F_IS'], ['FST', T.figAmber, 'F_ST'], ['FIT', T.figBlue, 'F_IT']];
        ser.forEach(function (sr) {
          ctx.strokeStyle = sr[1]; ctx.lineWidth = 1.6; ctx.beginPath(); var st = false;
          for (var j = Math.max(0, H0); j < hist.length; j++) {
            var v = hist[j][sr[0]]; if (!isFinite(v)) { st = false; continue; }
            var xx = X(B, hist[j].t), yy = Y(v);
            if (st) ctx.lineTo(xx, yy); else { ctx.moveTo(xx, yy); st = true; }
          }
          ctx.stroke();
        });
        function hline(v, col) { ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(B.x, Y(v)); ctx.lineTo(B.x + B.w, Y(v)); ctx.stroke(); ctx.setLineDash([]); }
        var fis = P.S / (2 - P.S);
        hline(fis, T.figRed);
        if (P.m > 0) hline(1 / (1 + 4 * P.N * P.m), T.figAmber);
        else if (cut) {   // 이주를 끊은 뒤: 1 − (1 − F₀)e^(−Δt/2N)
          ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.4; ctx.setLineDash([6, 4]); ctx.beginPath();
          for (var tt = Math.max(cut.t, t0), s0 = true; tt <= t1; tt += 2) {
            var v = 1 - (1 - (isFinite(cut.F) ? cut.F : 0)) * Math.exp(-(tt - cut.t) / (2 * P.N));
            if (s0) { ctx.moveTo(X(B, tt), Y(v)); s0 = false; } else ctx.lineTo(X(B, tt), Y(v));
          }
          ctx.stroke(); ctx.setLineDash([]);
        }
        var lx = B.x; ser.forEach(function (sr) { ctx.fillStyle = sr[1]; ctx.fillRect(lx, B.y + B.h + 26, 14, 4); txt(T, sr[2], lx + 18, B.y + B.h + 32, T.figInk, 'left', 11.5); lx += 70; });
        if (wide) txt(T, '점선 = 평형 이론값', lx, B.y + B.h + 32, T.figMuted, 'left', 11.5); else txt(T, '점선 = 평형 이론값', B.x, B.y + B.h + 50, T.figMuted, 'left', 11.5);
        // 유전자형 막대
        var f = hist[hist.length - 1], pb = f.pb, ex = [pb * pb, 2 * pb * (1 - pb), (1 - pb) * (1 - pb)];
        frame(T, Cc, '합친 표본의 유전자형');
        var bw = Cc.w / 3 * 0.6, Yc = function (v) { return Cc.y + Cc.h - v * Cc.h; };
        ['AA', 'Aa', 'aa'].forEach(function (lab, i) {
          var cx = Cc.x + Cc.w * (i + 0.5) / 3, v = f.geno[i];
          ctx.fillStyle = T.figSoftAmber; ctx.fillRect(cx - bw / 2, Yc(v), bw, Cc.h * v);
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(cx - bw / 2, Yc(v), bw, Cc.h * v);
          if (i === 1 && ex[1] > v) {   // 결핍 빗금
            ctx.save(); ctx.beginPath(); ctx.rect(cx - bw / 2, Yc(ex[1]), bw, Yc(v) - Yc(ex[1])); ctx.clip();
            ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.5;
            for (var d = -Cc.h; d < bw + Cc.h; d += 7) { ctx.beginPath(); ctx.moveTo(cx - bw / 2 + d, Yc(v)); ctx.lineTo(cx - bw / 2 + d + Cc.h, Yc(v) - Cc.h); ctx.stroke(); }
            ctx.restore();
          }
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.setLineDash([5, 3]); ctx.strokeRect(cx - bw / 2, Yc(ex[i]), bw, Cc.h * ex[i]); ctx.setLineDash([]);
          txt(T, lab, cx, Cc.y + Cc.h + 16, T.figInk, 'center', 12.5);
          txt(T, v.toFixed(2), cx, Yc(Math.max(v, ex[i])) - 5, T.figInk, 'center', 11.5);
        });
        txt(T, '점선 = 평형 기대, 빗금 = 결핍', Cc.x, Cc.y + Cc.h + 36, T.figMuted, 'left', 11.5);
      }
      var loop = api.loop(function (dt) {
        if (!(dt > 0)) return;
        acc += dt * 30; var n = Math.floor(acc); acc -= n;
        if (n > 0) { gen(Math.min(n, 3)); show(); }
      });
      reset();
      if (!running) { gen(150); loop.pause(); }
      api.onResize(show);
      show();
    },
  });
})();
