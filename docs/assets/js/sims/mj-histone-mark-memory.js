/* 분자생물학 5 ⑧ 히스톤 표지 기억: 뉴클레오솜 60개의 M·U·A 확률 모형(읽기–쓰기 되먹임, 복제 희석)과 평균장 쌍안정 식 */
(function () {
  // 계산 핵심(노드 검산용으로도 내보낸다)
  var core = {
    N: 60,
    rng: function (seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; },
    // 한 번의 시도: 상태 0 = A(활성 표지), 1 = U(표지 없음), 2 = M(억제 표지)
    attempt: function (S, off, N, alpha, pM, R) {
      var i = off + Math.floor(R() * N);
      if (R() < alpha) {               // 되먹임 전환: 다른 뉴클레오솜 j 가 자기 쪽으로 한 단계 당김
        var j = S[off + Math.floor(R() * N)];
        if (j === 2) { if (S[i] < 2) S[i]++; } else if (j === 0) { if (S[i] > 0) S[i]--; }
      } else {                         // 잡음 전환: 무작위로 한 단계
        if (R() < pM) { if (S[i] < 2) S[i]++; } else { if (S[i] > 0) S[i]--; }
      }
    },
    replicate: function (S, off, N, R) { for (var k = 0; k < N; k++) if (R() < 0.5) S[off + k] = 1; },
    g: function (x, p) { return p.s + p.kf * x * x / (p.K * p.K + x * x) - p.d * x; },
    fixed: function (p) {
      var out = [], n = 4000, a = 0, ga = core.g(0, p);
      for (var k = 1; k <= n; k++) {
        var b = 1.5 * k / n, gb = core.g(b, p);
        if (ga === 0 || ga * gb < 0) {
          var lo = a, hi = b;
          for (var it = 0; it < 60; it++) { var m = (lo + hi) / 2; if (core.g(lo, p) * core.g(m, p) <= 0) hi = m; else lo = m; }
          out.push((lo + hi) / 2);
        }
        a = b; ga = gb;
      }
      return out;
    },
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = core; return; }

  Sims.register('mj-histone-mark-memory', {
    title: '히스톤 표지의 기억 — 읽기–쓰기 되먹임은 언제 복제를 견디는가?',
    caption: '위: 한 구간의 뉴클레오솜 60개가 M(억제 표지, 빨강)·U(표지 없음, 회색)·A(활성 표지, 초록) 세 상태를 오가는 모형(Dodd 등의 모형)을 세포 40개에 대해 돌린다. 매 시도마다 무작위 뉴클레오솜 하나를 골라, 확률 F/(1+F) 로 ‘되먹임 전환’(무작위로 고른 다른 뉴클레오솜이 M 이면 M 쪽으로, A 이면 A 쪽으로 한 단계), 확률 1/(1+F) 로 ‘잡음 전환’(무작위로 한 단계, M 쪽 비율이 바탕 쓰기 치우침)을 한다. ' +
      '복제를 켜면 정해진 간격마다 뉴클레오솜의 절반이 무작위로 새 히스톤(U)으로 바뀐다. 되먹임 비 F 를 1 아래로 낮추면 M 분율 분포가 0.3 근처의 봉우리 하나가 되어 시작 상태를 잊고, 3 이상으로 올리면 분포가 양 끝(0 또는 1 근처)으로 갈라져(쌍안정) 복제 뒤에도 시작한 상태로 돌아온다. ' +
      '아래: 본문의 평균장 식 dx/dt = s + k_f x²/(K² + x²) − δx(s = 0.02, K = 0.4, δ = 1 h⁻¹)의 곡선이다. 채운 점은 안정, 빈 점은 불안정 고정점(문턱)이고, 화살표는 높은 상태가 복제로 절반이 되는 자리이다. 두 표시는 서로 다른 단순화 모형이며, 위의 시간 단위는 ‘뉴클레오솜당 시도 횟수’이다.',
    init: function (api) {
      var N = core.N, C = 40, W = 400;
      var st = { F: 4, pM: 0.5, rep: true, every: 50, start: 2, kf: 1.1 };
      var S = new Int8Array(C * N), R = core.rng(20261219);
      var hist = [], frac = new Float64Array(C), H = new Float64Array(16), sweeps = 0, nrep = 0, acc = 0;
      function reset() {
        for (var k = 0; k < C * N; k++) S[k] = st.start;
        hist = []; sweeps = 0; nrep = 0; acc = 0; H.fill(0); record();
      }
      function record() {
        for (var c = 0; c < C; c++) { var m = 0; for (var k = 0; k < N; k++) if (S[c * N + k] === 2) m++; frac[c] = m / N; }
        hist.push(Float64Array.from(frac)); if (hist.length > W) hist.shift();
        if (sweeps > 0) for (var c2 = 0; c2 < C; c2++) H[Math.min(15, Math.floor(frac[c2] * 16))]++;
      }
      function sweep() {
        var alpha = st.F / (1 + st.F);
        for (var c = 0; c < C; c++) for (var k = 0; k < N; k++) core.attempt(S, c * N, N, alpha, st.pM, R);
        sweeps++;
        if (st.rep && sweeps % st.every === 0) { for (var c2 = 0; c2 < C; c2++) core.replicate(S, c2 * N, N, R); nrep++; }
        record();
      }
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.78; }, label: '뉴클레오솜 표지 상태, 세포별 M 분율 궤적, M 분율 분포, 평균장 dx/dt 곡선' });
      var ctx = cv.ctx;
      var rM = api.readout('세포 1 의 M 분율  '), rA = api.readout('M 분율 > 0.5 인 세포  '), rT = api.readout('시간(시도/뉴클레오솜)  '), rR = api.readout('복제  '),
        rFP = api.readout('평균장 고정점  '), rJ = api.readout('x_높음/2 와 문턱  ');
      var g1 = api.group();
      var sF = api.slider({ parent: g1, id: 'mj-histone-mark-memory-f', label: '되먹임 비 F', min: 0, max: 5, step: 0.1, value: st.F, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.F = v; H.fill(0); } });
      var sP = api.slider({ parent: g1, id: 'mj-histone-mark-memory-pm', label: '바탕 쓰기 치우침(잡음 전환 중 M 쪽)', min: 0.3, max: 0.7, step: 0.01, value: st.pM, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.pM = v; H.fill(0); } });
      var sE = api.slider({ parent: g1, id: 'mj-histone-mark-memory-every', label: '복제 간격', min: 10, max: 200, step: 5, value: st.every, format: function (v) { return v + ' 시도/뉴클레오솜'; }, onInput: function (v) { st.every = v; H.fill(0); } });
      var g2 = api.group();
      var bRep = api.button('복제 때 표지 절반 지우기: 켬', function (b) { st.rep = !st.rep; b.setAttribute('aria-pressed', String(st.rep)); b.textContent = '복제 때 표지 절반 지우기: ' + (st.rep ? '켬' : '끔'); H.fill(0); }, { toggle: true, pressed: true, parent: g2 });
      [['모두 M 에서 시작', 2], ['모두 U 에서 시작', 1], ['모두 A 에서 시작', 0]].forEach(function (p) {
        api.button(p[0], function () { st.start = p[1]; reset(); draw(); }, { parent: g2 });
      });
      var bPlay = api.button('멈춤', function () { if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; } else { loop.play(); bPlay.textContent = '멈춤'; } }, { parent: g2, primary: true });
      api.button('100 단계 진행', function () { for (var i = 0; i < 100; i++) sweep(); draw(); }, { parent: g2 });
      var g3 = api.group();
      var sK = api.slider({ parent: g3, id: 'mj-histone-mark-memory-kf', label: '평균장 k_f', min: 0.5, max: 1.1, step: 0.01, value: st.kf, format: function (v) { return v.toFixed(2) + ' h⁻¹'; }, onInput: function (v) { st.kf = v; draw(); } });
      [1.0, 0.9, 0.8].forEach(function (v) { api.button('k_f = ' + v.toFixed(1), function () { sK.set(v); st.kf = v; draw(); }, { parent: g3 }); });

      function panel(x, y, w, h, T, title) {
        ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.fillRect(x, y, w, h); ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
        ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, x + 8, y + 17);
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
        ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, h);
        var col = [T.figGreen, T.figLine, T.figRed];
        var A, B, Cc;
        if (narrow) { A = [0, 0, w, h * 0.40]; B = [0, h * 0.42, w, h * 0.24]; Cc = [0, h * 0.68, w, h * 0.32]; }
        else { A = [0, 0, w * 0.6 - 6, h * 0.56]; B = [w * 0.6, 0, w * 0.4, h * 0.56]; Cc = [0, h * 0.59, w, h * 0.41]; }
        // A: 뉴클레오솜 띠 + 궤적
        panel(A[0], A[1], A[2], A[3], T, '세포 1 의 뉴클레오솜 60개와 세포 40개의 M 분율');
        var sx = A[0] + 10, sw = (A[2] - 20) / N, sy = A[1] + 26;
        for (var k = 0; k < N; k++) { ctx.fillStyle = col[S[k]]; ctx.fillRect(sx + k * sw + 0.5, sy, Math.max(1, sw - 1), 14); }
        var lg = [['M', T.figRed], ['U', T.figLine], ['A', T.figGreen]];
        ctx.font = '12px ' + T.fontBody;
        var px = A[0] + 10, py = A[1] + 26 + 16 + 34, pw = A[2] - 46, ph = A[3] - (py - A[1]) - 26;
        lg.forEach(function (l, i) { var lx = A[0] + 10 + i * 46; ctx.fillStyle = l[1]; ctx.fillRect(lx, sy + 20, 11, 11); ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText(l[0], lx + 15, sy + 30); });
        px += 26;
        ctx.strokeStyle = T.figLine; ctx.strokeRect(px + 0.5, py + 0.5, pw, ph);
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
        [0, 0.5, 1].forEach(function (v) { ctx.fillText(String(v), px - 4, py + ph - v * ph + 4); });
        ctx.textAlign = 'center'; ctx.fillText('시간 →  (최근 ' + W + ' 시도/뉴클레오솜)', px + pw / 2, py + ph + 16);
        var n = hist.length;
        if (st.rep) {
          ctx.strokeStyle = T.figAmber; ctx.setLineDash([2, 3]);
          for (var t = 0; t < n; t++) { var s0 = sweeps - (n - 1 - t); if (s0 > 0 && s0 % st.every === 0) { var xx = px + t / (W - 1) * pw; ctx.beginPath(); ctx.moveTo(xx, py); ctx.lineTo(xx, py + ph); ctx.stroke(); } }
          ctx.setLineDash([]);
        }
        for (var c = C - 1; c >= 0; c--) {
          ctx.beginPath(); ctx.strokeStyle = c === 0 ? T.figInk : T.figBlue; ctx.globalAlpha = c === 0 ? 1 : 0.28; ctx.lineWidth = c === 0 ? 2 : 1;
          for (var t2 = 0; t2 < n; t2++) { var x2 = px + t2 / (W - 1) * pw, y2 = py + ph - hist[t2][c] * ph; if (t2) ctx.lineTo(x2, y2); else ctx.moveTo(x2, y2); }
          ctx.stroke();
        }
        ctx.globalAlpha = 1; ctx.lineWidth = 1;
        // B: 분포
        panel(B[0], B[1], B[2], B[3], T, 'M 분율의 분포(누적)');
        var bx = B[0] + 34, by = B[1] + 28, bw = B[2] - 48, bh = B[3] - 58, tot = 0, mx = 0;
        for (var i = 0; i < 16; i++) { tot += H[i]; mx = Math.max(mx, H[i]); }
        ctx.strokeStyle = T.figLine; ctx.strokeRect(bx + 0.5, by + 0.5, bw, bh);
        if (tot > 0) for (var i2 = 0; i2 < 16; i2++) {
          var hh = H[i2] / mx * (bh - 6); ctx.fillStyle = T.figSoftViolet; ctx.strokeStyle = T.figViolet;
          ctx.fillRect(bx + i2 / 16 * bw + 1, by + bh - hh, bw / 16 - 2, hh); ctx.strokeRect(bx + i2 / 16 * bw + 1.5, by + bh - hh + 0.5, bw / 16 - 3, hh);
        }
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        [0, 0.5, 1].forEach(function (v) { ctx.fillText(String(v), bx + v * bw, by + bh + 14); });
        ctx.fillText('M 분율', bx + bw / 2, by + bh + 28);
        // C: 평균장
        panel(Cc[0], Cc[1], Cc[2], Cc[3], T, '평균장 식 dx/dt = s + k_f x²/(K²+x²) − δx');
        var p = { s: 0.02, kf: st.kf, K: 0.4, d: 1 }, fp = core.fixed(p);
        var cx = Cc[0] + 46, cy = Cc[1] + 26, cw = Cc[2] - 62, ch = Cc[3] - 62, gmin = -0.4, gmax = 0.3;
        function X(x) { return cx + x / 1.2 * cw; } function Y(v) { return cy + (gmax - v) / (gmax - gmin) * ch; }
        ctx.strokeStyle = T.figLine; ctx.strokeRect(cx + 0.5, cy + 0.5, cw, ch);
        ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(cx, Y(0)); ctx.lineTo(cx + cw, Y(0)); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        [0, 0.2, 0.4, 0.6, 0.8, 1.0, 1.2].forEach(function (v) { ctx.fillText(v.toFixed(1), X(v), cy + ch + 14); });
        ctx.fillText('표지 밀도 x', cx + cw / 2, cy + ch + 30);
        ctx.textAlign = 'right'; [-0.4, -0.2, 0, 0.2].forEach(function (v) { ctx.fillText(v.toFixed(1), cx - 4, Y(v) + 4); });
        ctx.beginPath(); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2;
        for (var q = 0; q <= 240; q++) { var xv = 1.2 * q / 240, yv = Math.max(gmin, Math.min(gmax, core.g(xv, p))); if (q) ctx.lineTo(X(xv), Y(yv)); else ctx.moveTo(X(xv), Y(yv)); }
        ctx.stroke(); ctx.lineWidth = 1;
        var stab = fp.map(function (x) { return (core.g(x + 1e-6, p) - core.g(x - 1e-6, p)) < 0; });
        fp.forEach(function (x, i) { ctx.beginPath(); ctx.arc(X(x), Y(0), 5.5, 0, 2 * Math.PI); ctx.fillStyle = stab[i] ? T.figInk : T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.stroke(); ctx.lineWidth = 1; });
        rFP.set(fp.map(function (x, i) { return x.toFixed(3) + (stab[i] ? '(안정)' : '(불안정)'); }).join(', '));
        if (fp.length === 3) {
          var hi = fp[2], th = fp[1], half = hi / 2;
          ctx.strokeStyle = T.figRed; ctx.fillStyle = T.figRed; ctx.lineWidth = 2;
          var ay = Y(0) + 24;
          ctx.beginPath(); ctx.moveTo(X(hi), ay); ctx.lineTo(X(half) + 6, ay); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(X(half), ay); ctx.lineTo(X(half) + 9, ay - 5); ctx.lineTo(X(half) + 9, ay + 5); ctx.closePath(); ctx.fill();
          ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(half), ay); ctx.lineTo(X(half), Y(0)); ctx.stroke(); ctx.setLineDash([]);
          ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontBody; ctx.fillText('복제: x_높음 → x_높음/2', (X(hi) + X(half)) / 2, ay + 18);
          ctx.fillStyle = T.figMuted; ctx.fillText('문턱', X(th), Y(0) - 12);
          ctx.lineWidth = 1;
          rJ.set(half.toFixed(3) + (half > th ? ' > ' : ' < ') + th.toFixed(3) + (half > th ? ' (문턱 위)' : ' (문턱 아래)'));
        } else rJ.set('안정 고정점이 하나뿐(쌍안정 아님)');
        rM.set(frac[0].toFixed(2));
        var hiN = 0; for (var c3 = 0; c3 < C; c3++) if (frac[c3] > 0.5) hiN++;
        rA.set(hiN + ' / ' + C);
        rT.set(String(sweeps)); rR.set(st.rep ? nrep + '번' : '꺼짐');
      }
      var loop = api.loop(function (dt) {
        if (dt <= 0) return;
        acc += dt * 40;
        var k = 0; while (acc >= 1 && k < 8) { sweep(); acc -= 1; k++; }
        if (acc > 8) acc = 0;
        draw();
      });
      reset();
      if (api.reduced) { for (var i = 0; i < W; i++) sweep(); bPlay.textContent = '재생'; }
      api.onResize(draw); api.onTheme(draw);
      draw();
    },
  });
})();
