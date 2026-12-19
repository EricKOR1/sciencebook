/* 세포생물학 5 액틴: 마이오신 무리의 듀티 비와 필라멘트 미끄럼, 두 머리 분자의 진행성 걸음 */
Sims.register('mj-myosin-ensemble', {
  title: '듀티 비와 머리 수 — 무리 지어 미는 모터, 혼자 걷는 모터',
  caption: '"머리 무리"에서는 유리판의 머리 N 개가 저마다 무작위로 붙었다(평균 τ_on = f/k_ATP) 떨어진다(평균 (1 − f)/k_ATP). 붙은 머리가 하나라도 있으면 필라멘트는 d/τ_on 으로 미끄러지고, 아무도 붙어 있지 않으면 떠올라 흘러가 버린다. 측정한 "붙은 머리 없음" 시간 비율을 (1 − f)ᴺ 과 비교해 보고, f 가 작을 때 N 을 줄여 보자. "두 머리 분자"에서는 한 분자가 걸음마다 ATP 하나를 쓰며(k_ATP 는 분자의 걸음 빈도) 뒤 머리가 떨어져 앞으로 넘어간다. 그동안 앞 머리마저 떨어지면 레일을 놓치므로 f 가 0.5 보다 커야 여러 걸음을 이어 간다. 단순화: 머리는 서로 독립, 하중이 있으면 무리에서는 붙은 머리 하나가 2 pN 까지 버티고(속도가 직선으로 줄어듦), 아무도 안 붙으면 하중에 밀려 뒤로 미끄러진다. 분자 모형의 정지 힘은 열역학 상한 91 pN·nm / d 로 두었다. 실제 마이오신 Ⅴ 는 두 머리가 서로 조율해 이 모형보다 훨씬 오래 걷는다.',
  init: function (api) {
    var P = { N: 50, f: 0.05, d: 6, k: 20, F: 0, mode: 'ens' };
    var FH = 2.0, DG = 91;      // 머리 하나가 버티는 힘(pN), ATP 자유 에너지(pN·nm)
    var S;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.6; }, label: '유리판 위 마이오신 머리와 필라멘트, 위치와 붙은 머리 수의 시간 그래프' });
    var ctx = cv.ctx;
    var r1 = api.readout('무부하 속도 d/τ_on ');
    var r2 = api.readout('붙은 머리 ');
    var r3 = api.readout('붙은 머리 없음(측정 / (1−f)ᴺ) ');
    var r4 = api.readout('평균 속도(측정) ');

    var g1 = api.group();
    var sN = api.slider({ id: 'mj-myosin-ensemble-n', label: '머리 수 N', min: 0, max: Math.log10(300), step: 0.005, value: Math.log10(P.N), parent: g1,
      format: function (v) { return Math.round(Math.pow(10, v)) + ' 개'; }, onInput: function (v) { P.N = Math.round(Math.pow(10, v)); reset(); } });
    var sF = api.slider({ id: 'mj-myosin-ensemble-f', label: '듀티 비 f', min: Math.log10(0.01), max: Math.log10(0.9), step: 0.005, value: Math.log10(P.f), parent: g1,
      format: function (v) { var x = Math.pow(10, v); return x < 0.1 ? x.toFixed(3) : x.toFixed(2); }, onInput: function (v) { P.f = Math.pow(10, v); reset(); } });
    var sD = api.slider({ id: 'mj-myosin-ensemble-d', label: '걸음 크기 d', min: 5, max: 36, step: 1, value: P.d, parent: g1,
      format: function (v) { return v + ' nm'; }, onInput: function (v) { P.d = v; reset(); } });
    var g2 = api.group();
    var sK = api.slider({ id: 'mj-myosin-ensemble-k', label: 'ATP 가수 분해 속도 k_ATP', min: 1, max: 50, step: 1, value: P.k, parent: g2,
      format: function (v) { return v + ' s⁻¹'; }, onInput: function (v) { P.k = v; reset(); } });
    var sL = api.slider({ id: 'mj-myosin-ensemble-load', label: '하중', min: 0, max: 5, step: 0.1, value: P.F, parent: g2,
      format: function (v) { return v.toFixed(1) + ' pN'; }, onInput: function (v) { P.F = v; S.F = v; } });
    var g3 = api.group();
    var bMode = api.button('두 머리 분자(진행성)', function () {
      P.mode = P.mode === 'ens' ? 'proc' : 'ens';
      bMode.setAttribute('aria-pressed', P.mode === 'proc' ? 'true' : 'false');
      sN.input.disabled = P.mode === 'proc';
      reset();
    }, { toggle: true, pressed: false, parent: g3 });
    var bFast = api.button('빠르게 통계 모으기', function () { fastStats(); }, { parent: g3 });
    var bPlay = api.button('멈춤', function () { if (loop.wanted) { loop.pause(); bPlay.textContent = '실행'; } else { loop.play(); bPlay.textContent = '멈춤'; } }, { primary: true, parent: g3 });
    api.button('처음부터', function () { reset(); }, { parent: g3 });

    function expo(m) { return -m * Math.log(1 - Math.random()); }
    function tauOn() { return P.f / P.k; }
    function tauOff() { return (1 - P.f) / P.k; }
    function v0() { return P.d / tauOn(); }     // nm/s

    // ── 최소 힙(머리별 다음 바뀔 시각)
    function Heap() { this.a = []; }
    Heap.prototype.push = function (t, i) { var a = this.a; a.push([t, i]); var j = a.length - 1; while (j > 0) { var p = (j - 1) >> 1; if (a[p][0] <= a[j][0]) break; var x = a[p]; a[p] = a[j]; a[j] = x; j = p; } };
    Heap.prototype.pop = function () { var a = this.a, top = a[0], last = a.pop(); if (a.length) { a[0] = last; var j = 0; for (;;) { var l = 2 * j + 1, r = l + 1, m = j; if (l < a.length && a[l][0] < a[m][0]) m = l; if (r < a.length && a[r][0] < a[m][0]) m = r; if (m === j) break; var x = a[m]; a[m] = a[j]; a[j] = x; j = m; } } return top; };
    Heap.prototype.peek = function () { return this.a[0]; };

    function newEns() {
      var E = { on: new Uint8Array(P.N), heap: new Heap(), n: 0 };
      for (var i = 0; i < P.N; i++) {
        var on = Math.random() < P.f; E.on[i] = on ? 1 : 0; if (on) E.n++;
        E.heap.push(expo(on ? tauOn() : tauOff()), i);
      }
      return E;
    }
    function ensVel(n) {
      if (n >= 1) return v0() * Math.max(0, 1 - S.F / (n * FH));
      return S.F > 0 ? -0.5 * v0() * Math.min(S.F / FH, 2) : 0;
    }
    // 시간 tEnd 까지 사건 처리, 위치 적분, 통계 누적
    function runEns(E, tEnd, rec) {
      while (true) {
        var top = E.heap.peek();
        var tn = Math.min(top[0], tEnd);
        var dt = tn - S.t;
        if (dt > 0) {
          S.x += ensVel(E.n) * dt;
          if (E.n === 0) S.t0 += dt;
          S.tt += dt; S.t = tn;
        }
        if (top[0] > tEnd) break;
        E.heap.pop();
        var i = top[1];
        if (E.on[i]) { E.on[i] = 0; E.n--; E.heap.push(S.t + expo(tauOff()), i); }
        else { E.on[i] = 1; E.n++; E.heap.push(S.t + expo(tauOn()), i); }
        if (rec) rec();
      }
    }
    // ── 두 머리 분자
    function procRates() {
      var keff = P.k * Math.max(0, 1 - S.F / (DG / P.d));
      return { keff: keff, tw: Math.max(1e-4, (2 * P.f - 1) / P.k), to: 2 * (1 - P.f) / P.k, rfront: P.k / (2 * P.f) };
    }
    function newProc() { return { st: 'both', next: 0, front: 0, steps: 0, runStart: 0, fallT: -1, runs: 0, runSum: 0 }; }
    function schedProc(M) {
      var R = procRates();
      if (M.st === 'both') { M.next = R.keff > 0 ? S.t + expo(R.tw * P.k / Math.max(R.keff, 1e-9)) : Infinity; }
    }
    function runProc(M, tEnd) {
      var guard = 0;
      while (S.t < tEnd && guard++ < 10000) {
        if (M.st === 'off') { if (S.fast) break;   // 빠른 통계: 놓친 뒤 남은 시간을 헛되이 흘리지 않고 곧 다시 붙인다
          if (tEnd - S.t > 0) { S.t0 += tEnd - S.t; S.tt += tEnd - S.t; S.t = tEnd; } break; }
        if (M.next > tEnd) { S.tt += tEnd - S.t; S.t = tEnd; break; }
        S.tt += M.next - S.t; S.t = M.next;
        if (M.st === 'both') {
          // 뒤 머리가 떨어짐 → 다시 붙기 전에 앞 머리도 떨어지면 놓침
          var R = procRates();
          var tOff = expo(R.to * P.k / Math.max(R.keff, 1e-9)), tFall = expo(1 / R.rfront);
          if (tFall < tOff) { M.st = 'off'; M.fallT = S.t + tFall; M.runs++; M.runSum += S.x - M.runStart; S.t0 += 0; M.next = Infinity; S.tt += 0; }
          else { M.st = 'one'; M.next = S.t + tOff; }
        } else if (M.st === 'one') {
          M.st = 'both'; M.steps++; S.x += P.d; M.front++; schedProc(M);
        }
      }
    }

    function reset() {
      S = { t: 0, x: 0, t0: 0, tt: 0, F: P.F, hist: [], float: 0, real: 0, offWait: 0 };
      if (P.mode === 'ens') { S.E = newEns(); }
      else { S.M = newProc(); schedProc(S.M); }
      S.slow = 0.6 / P.k;     // 실제 1초에 흐르는 모형 시간(s)
      S.win = 24 / P.k;       // 그래프 창(모형 시간)
      S.hist.push([0, 0, P.mode === 'ens' ? S.E.n : 2]);
      draw();
    }
    function fastStats() {
      var tEnd = S.t + 2000 / P.k;
      if (P.mode === 'ens') runEns(S.E, tEnd, null);
      else { S.fast = true; while (S.t < tEnd) { runProc(S.M, tEnd); if (S.M.st === 'off') { var rn = S.M.runs, rs = S.M.runSum; S.M = newProc(); S.M.runs = rn; S.M.runSum = rs; S.M.runStart = S.x; schedProc(S.M); } } S.fast = false; }
      S.hist = [[S.t, S.x, P.mode === 'ens' ? S.E.n : 2]];
      draw();
    }

    var loop = api.loop(function (dt) {
      var tEnd = S.t + dt * S.slow;
      if (P.mode === 'ens') {
        runEns(S.E, tEnd, null);
        S.float = S.E.n === 0 ? Math.min(1, S.float + dt * 2.5) : 0;
      } else {
        runProc(S.M, tEnd);
        if (S.M.st === 'off') { S.offWait += dt; S.float = Math.min(1, S.offWait * 2); if (S.offWait > 1.2) { var runs = S.M.runs, sum = S.M.runSum; S.M = newProc(); S.M.runs = runs; S.M.runSum = sum; S.M.runStart = S.x; schedProc(S.M); S.offWait = 0; S.float = 0; } }
      }
      S.hist.push([S.t, S.x, P.mode === 'ens' ? S.E.n : (S.M.st === 'both' ? 2 : S.M.st === 'one' ? 1 : 0)]);
      while (S.hist.length > 2 && S.hist[0][0] < S.t - S.win) S.hist.shift();
      draw();
    });

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var top = { x: 10, y: 10, w: w - 20, h: narrow ? h * 0.42 : h * 0.5 };
      var gA = narrow ? { x: 50, y: top.y + top.h + 34, w: w - 64, h: h * 0.2 } : { x: 56, y: top.y + top.h + 34, w: w / 2 - 80, h: h - top.h - 84 };
      var gB = narrow ? { x: 50, y: gA.y + gA.h + 56, w: w - 64, h: h * 0.14 } : { x: w / 2 + 50, y: gA.y, w: w / 2 - 70, h: gA.h };
      ctx.font = '12px ' + T.fontBody;
      // ── 장면
      var gy = top.y + top.h - 18;          // 유리판 윗면
      ctx.fillStyle = T.figSoftTeal; ctx.fillRect(top.x, gy, top.w, 14);
      ctx.fillStyle = T.figTeal; ctx.textAlign = 'right'; ctx.fillText('유리판', top.x + top.w - 4, gy + 11);
      var fy = gy - 46 - S.float * 40;       // 필라멘트 높이
      var nmpx = Math.max(1.2, Math.min(4, (top.w - 40) / 400));   // px per nm(장면 축척)
      if (P.mode === 'ens') {
        // 필라멘트(왼쪽이 가시 끝 — 머리는 + 쪽으로 걸으므로 필라멘트는 − 쪽(오른쪽)으로 밀린다)
        ctx.fillStyle = T.figSoftAmber; ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1;
        ctx.fillRect(top.x, fy - 6, top.w, 12); ctx.strokeRect(top.x, fy - 6, top.w, 12);
        var sp = 40 * nmpx, off = ((S.x * nmpx) % sp + sp) % sp;
        ctx.fillStyle = T.figAmber;
        for (var X = top.x - sp + off; X < top.x + top.w; X += sp) if (X > top.x) ctx.fillRect(X, fy - 6, 2, 12);
        ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('가시 끝(+) 쪽', top.x + 4, top.y + 14); ctx.textAlign = 'right'; ctx.fillText(narrow ? '미끄럼 → (−끝이 앞)' : '필라멘트가 미끄러지는 방향 → (뾰족 끝(−)이 앞)', top.x + top.w - 4, top.y + 14);
        // 머리
        var n = P.N, step = (top.w - 20) / n;
        for (var i = 0; i < n; i++) {
          var hx = top.x + 10 + (i + 0.5) * step;
          if (S.E.on[i]) { ctx.strokeStyle = T.figRed; ctx.lineWidth = Math.min(3, Math.max(1.2, step * 0.6)); ctx.beginPath(); ctx.moveTo(hx, gy); ctx.lineTo(hx + 4, fy + 6); ctx.stroke(); }
          else { ctx.strokeStyle = T.figMuted; ctx.lineWidth = Math.min(2, Math.max(1, step * 0.5)); ctx.beginPath(); ctx.moveTo(hx, gy); ctx.lineTo(hx - 3, gy - 14); ctx.stroke(); }
        }
        if (S.E.n === 0) { ctx.fillStyle = T.figRed; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('붙잡은 머리 없음 — 필라멘트가 떠오른다', top.x + top.w / 2, fy - 16); }
      } else {
        // 액틴 레일(고정), 분자가 오른쪽(+ 끝)으로 걷는다. 화면은 분자를 따라간다
        var M = S.M, cxm = top.x + top.w / 2;
        var railY = gy - 8;
        ctx.fillStyle = T.figSoftAmber; ctx.strokeStyle = T.figAmber; ctx.fillRect(top.x, railY - 6, top.w, 12); ctx.strokeRect(top.x, railY - 6, top.w, 12);
        var dpx = Math.min(60, top.w / 8);   // 한 걸음 = dpx
        var phase = ((S.x / P.d) % 1) * 0;   // 분자 위치는 걸음 단위
        for (var k = -6; k <= 6; k++) { var sx = cxm + k * dpx; ctx.fillStyle = T.figAmber; ctx.fillRect(sx - 1, railY - 9, 2, 18); }
        ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText('가시 끝(+) 쪽으로 걷는다 →', top.x + top.w - 4, top.y + 14);
        ctx.textAlign = 'left'; ctx.fillText('눈금 간격 = 걸음 d', top.x + 4, top.y + 14);
        var lift = S.float * 50;
        var front = cxm + dpx / 2, rear = cxm - dpx / 2;
        var stA = M.st;
        var hy = railY - 14 - lift;
        var hip = { x: cxm, y: railY - 70 - lift };
        function headAt(x, y, on, label) {
          ctx.strokeStyle = on ? T.figRed : T.figMuted; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(hip.x, hip.y); ctx.stroke();
          ctx.fillStyle = on ? T.figSoftRed : T.figPanel; ctx.strokeStyle = on ? T.figRed : T.figMuted; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.ellipse(x, y, 11, 7, 0, 0, 7); ctx.fill(); ctx.stroke();
        }
        if (stA === 'one') headAt(cxm, hy - 34, false); else headAt(rear, hy, stA === 'both');
        headAt(front, hy, stA !== 'off');
        ctx.fillStyle = T.figSoftViolet; ctx.strokeStyle = T.figViolet; ctx.beginPath(); ctx.arc(hip.x, hip.y - 12, 10, 0, 7); ctx.fill(); ctx.stroke();
        if (stA === 'off') { ctx.fillStyle = T.figRed; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('두 머리가 모두 떨어져 레일을 놓쳤다 — 곧 다시 붙인다', cxm, top.y + 34); }
        if (P.f <= 0.5) { ctx.fillStyle = T.figAmber; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('f ≤ 0.5: 한 머리가 떨어진 동안 다른 머리가 붙어 있기 어렵다', cxm, top.y + 52); }
      }
      // ── 그래프 A: 위치–시간
      function frame(G, title, ymin, ymax, ylab) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(G.x, G.y); ctx.lineTo(G.x, G.y + G.h); ctx.lineTo(G.x + G.w, G.y + G.h); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, G.x - 40, G.y - 10);
        ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
        ctx.fillText(ylab(ymax), G.x - 4, G.y + 8); ctx.fillText(ylab(ymin), G.x - 4, G.y + G.h);
        ctx.textAlign = 'center'; ctx.fillText('최근 ' + (S.win * 1000 < 2000 ? (S.win * 1000).toFixed(0) + ' ms' : S.win.toFixed(1) + ' s') + ' (모형 시간)', G.x + G.w / 2, G.y + G.h + 15);
      }
      var H = S.hist, t0 = S.t - S.win;
      var xs0 = H.length ? H[0][1] : 0, xmax = Math.max(1, S.x - xs0, Math.abs(v0()) * S.win * 0.3);
      var xmin = Math.min(0, H.reduce(function (m, p) { return Math.min(m, p[1] - xs0); }, 0));
      frame(gA, '필라멘트(분자) 위치 (nm)', xmin, xmax, function (v) { return v.toFixed(0); });
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      H.forEach(function (p, i) { var X = gA.x + (p[0] - t0) / S.win * gA.w, Y = gA.y + gA.h - (p[1] - xs0 - xmin) / (xmax - xmin) * gA.h; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.stroke();
      // ── 그래프 B: 붙은 머리 수
      var nmax = P.mode === 'ens' ? Math.max(2, Math.ceil(Math.max(P.N * P.f * 2.5, 3))) : 2;
      frame(gB, '붙은 머리 수', 0, nmax, function (v) { return v.toFixed(0); });
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.beginPath();
      H.forEach(function (p, i) { var X = gB.x + (p[0] - t0) / S.win * gB.w, Y = gB.y + gB.h - Math.min(p[2], nmax) / nmax * gB.h; if (i) { ctx.lineTo(X, ctx._ly); ctx.lineTo(X, Y); } else ctx.moveTo(X, Y); ctx._ly = Y; });
      ctx.stroke();
      // ── 읽기
      if (P.mode === 'ens') {
        r1.set((v0() / 1000).toFixed(2) + ' μm/s (τ_on ' + (tauOn() * 1000).toFixed(tauOn() < 0.01 ? 2 : 1) + ' ms)');
        r2.set(S.E.n + ' / ' + P.N + ' (평균 Nf = ' + (P.N * P.f).toFixed(1) + ')');
        var th = Math.pow(1 - P.f, P.N);
        r3.set((S.tt > 0 ? (100 * S.t0 / S.tt).toFixed(S.t0 / S.tt < 0.1 ? 2 : 1) : '–') + ' % / ' + (100 * th).toFixed(th < 0.1 ? 2 : 1) + ' %');
      } else {
        var R = procRates();
        r1.set('분자 v = d·k_ATP = ' + (P.d * R.keff / 1000).toFixed(2) + ' μm/s');
        r2.set(S.M.st === 'both' ? '2 (두 머리)' : S.M.st === 'one' ? '1 (뒤 머리가 넘어가는 중)' : '0 (놓침)');
        r3.set('한 걸음마다 놓칠 확률(모형) ' + (100 * (1 - P.f)).toFixed(0) + ' %, 걸음 ' + S.M.steps);
      }
      r4.set(S.tt > 0 ? (S.x / S.tt / 1000).toFixed(2) + ' μm/s' : '–');
    }

    api.onResize(draw);
    reset();
    if (api.reduced) { loop.pause(); bPlay.textContent = '실행'; fastStats(); }
  },
});
