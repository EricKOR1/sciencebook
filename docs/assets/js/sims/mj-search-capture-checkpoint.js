/* 세포생물학 8 세포 주기: 탐색–포획과 방추체 조립 검문 지점의 '기다려라' 타이머 — 키네토코어마다 지수 대기 시간으로 포획, 붙지 않은 키네토코어가 MCC 를 만들고 문턱 아래로 내려가면 후기 */
Sims.register('mj-search-capture-checkpoint', {
  title: '탐색–포획과 검문 지점 — 마지막 키네토코어를 기다리는 시간',
  caption: '키네토코어 N 개(염색체 N/2 개)가 서로 독립으로 평균 τ 의 지수 대기 시간 뒤 포획된다. 포획이 잘못된 극으로 될 확률을 주면, Aurora B 교정이 켜졌을 때 잘못된 부착은 평균 1 min 뒤 풀려 다시 붙지 않은 키네토코어(빨간 별)가 된다(교정이 꺼지면 그대로 남는다). ' +
    '붙지 않은 키네토코어 하나가 MCC 를 1 단위/min 로 만들고 MCC 는 속도 상수 k 로 해체된다(예제 13). MCC 는 핵막 붕괴 순간 키네토코어 N 개가 모두 붙지 않았을 때의 정상 상태 값에서 시작하고, 문턱 아래로 내려가면 후기가 시작된다. 검문 지점을 끄면 핵막 붕괴 6 min 뒤 시계대로 후기가 시작된다고 가정했다. ' +
    '잘못된 부착(같은 극)은 붙은 것으로 보아 MCC 를 만들지 않는다고 단순화했다. 예제 13 은 붙지 않은 키네토코어 1개의 정상 상태(5 단위)에서 출발하지만, 여기서는 마지막 키네토코어가 붙는 순간에도 앞서 여러 키네토코어가 만든 MCC 가 수십~백 단위 남아 있어 마지막 포획 뒤 후기까지 평균 약 20 min 이 걸린다(MCC 는 5 단위 아래로 먼저 내려갈 수 없으므로 예제 13 의 4.6 min 이 하한이다). 아래 오른쪽 막대그래프는 여러 세포에서 ‘마지막 키네토코어가 붙은 시각’의 분포이고, 점선은 잘못된 부착이 없을 때의 이론 평균 τH_N 이다.',
  init: function (api) {
    var G = 1, TCORR = 1, TCLOCK = 6, SPEED = 2;
    var par = { N: 92, tau: 2, pw: 0, k: 0.2, th: 2, aur: true, sac: true };
    var trial, tNow = 0, lastT = [], misHist = [];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.72; }, label: '두 극과 염색체가 있는 세포, 붙지 않은 키네토코어 수와 MCC 양의 시간 그래프, 마지막 포획 시각의 분포' });
    var ctx = cv.ctx;
    var rT = api.readout('시간 '), rU = api.readout('붙지 않은 키네토코어 '), rM = api.readout('MCC '), rA = api.readout('후기 시작 '), rBad = api.readout('잘못 나뉜 염색체 '), rH = api.readout('마지막 포획 ');
    function newAll() { lastT = []; misHist = []; newTrial(); }
    api.slider({ id: 'mj-search-capture-checkpoint-n', label: '키네토코어 수 N', min: 2, max: 92, step: 2, value: par.N, format: function (v) { return v + '개 (염색체 ' + v / 2 + ')'; }, onInput: function (v) { par.N = v; newAll(); } });
    api.slider({ id: 'mj-search-capture-checkpoint-tau', label: '평균 포획 시간 τ', min: 0.5, max: 5, step: 0.1, value: par.tau, format: function (v) { return v.toFixed(1) + ' min'; }, onInput: function (v) { par.tau = v; newAll(); } });
    api.slider({ id: 'mj-search-capture-checkpoint-pw', label: '잘못된 부착 확률', min: 0, max: 0.8, step: 0.05, value: par.pw, format: function (v) { return v.toFixed(2); }, onInput: function (v) { par.pw = v; newAll(); } });
    api.slider({ id: 'mj-search-capture-checkpoint-k', label: 'MCC 해체 k', min: 0.05, max: 1, step: 0.01, value: par.k, format: function (v) { return v.toFixed(2) + ' min⁻¹'; }, onInput: function (v) { par.k = v; newAll(); } });
    api.slider({ id: 'mj-search-capture-checkpoint-th', label: 'APC/C 억제 문턱', min: 0.5, max: 10, step: 0.5, value: par.th, format: function (v) { return v.toFixed(1) + ' 단위'; }, onInput: function (v) { par.th = v; newAll(); } });
    var g = api.group();
    var bAur = api.button('Aurora B 교정 켜짐', function () { par.aur = !par.aur; bAur.setAttribute('aria-pressed', String(par.aur)); bAur.textContent = par.aur ? 'Aurora B 교정 켜짐' : 'Aurora B 교정 꺼짐'; newAll(); }, { toggle: true, pressed: true, parent: g });
    var bSac = api.button('검문 지점 켜짐', function () { par.sac = !par.sac; bSac.setAttribute('aria-pressed', String(par.sac)); bSac.textContent = par.sac ? '검문 지점 켜짐' : '검문 지점 꺼짐'; newAll(); }, { toggle: true, pressed: true, parent: g });
    var g2 = api.group();
    var bPlay = api.button('멈춤', function () { if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; } else { loop.play(); bPlay.textContent = '멈춤'; } }, { parent: g2 });
    api.button('새 세포', function () { newTrial(); }, { parent: g2 });
    api.button('세포 200개 더', function () { for (var i = 0; i < 200; i++) record(makeTrial()); draw(); }, { primary: true, parent: g2 });
    if (api.reduced) bPlay.textContent = '재생';

    function expo(m) { return -m * Math.log(1 - Math.random()); }
    function makeTrial() {
      var N = par.N, kts = [], ev = [];
      for (var i = 0; i < N; i++) {
        var t = 0, list = [[0, 0]], fin = 0;
        for (var guard = 0; guard < 200; guard++) {
          t += expo(par.tau);
          if (Math.random() < par.pw) {
            list.push([t, 2]); ev.push([t, -1]);
            if (par.aur) { t += expo(TCORR); list.push([t, 0]); ev.push([t, 1]); continue; }
            fin = t; break;
          }
          list.push([t, 1]); ev.push([t, -1]); fin = t; break;
        }
        kts.push({ ev: list, fin: fin });
      }
      ev.sort(function (a, b) { return a[0] - b[0]; });
      var tLast = 0; kts.forEach(function (k) { if (k.fin > tLast) tLast = k.fin; });
      // MCC: 구간마다 해석해
      var M = G * N / par.k, U = N, tp = 0, tA = null, samples = [[0, U, M]];
      function adv(t1) {
        // tp → t1 동안 U 일정
        var Ms = G * U / par.k;
        if (par.sac && tA === null && M >= par.th && Ms < par.th) {
          var dt = Math.log((M - Ms) / (par.th - Ms)) / par.k;
          if (tp + dt <= t1) tA = tp + dt;
        }
        // 그래프용 표본
        for (var s = Math.ceil(tp / 0.05) * 0.05; s < t1; s += 0.05) samples.push([s, U, Ms + (M - Ms) * Math.exp(-par.k * (s - tp))]);
        M = Ms + (M - Ms) * Math.exp(-par.k * (t1 - tp)); tp = t1;
      }
      if (par.sac && M < par.th) tA = 0;
      for (var j = 0; j < ev.length; j++) { adv(ev[j][0]); U += ev[j][1]; samples.push([tp, U, M]); }
      var horizon = Math.max(tLast, tA || 0, TCLOCK) + 40;
      adv(horizon);
      if (!par.sac) tA = TCLOCK;
      if (tA === null) tA = horizon;
      // 후기 순간의 상태
      function stateAt(k, t) { var s = 0; for (var i = 0; i < k.ev.length && k.ev[i][0] <= t; i++) s = k.ev[i][1]; return s; }
      var bad = 0;
      for (var c = 0; c < N / 2; c++) { if (stateAt(kts[2 * c], tA) !== 1 || stateAt(kts[2 * c + 1], tA) !== 1) bad++; }
      return { kts: kts, samples: samples, tA: tA, tLast: tLast, bad: bad, stateAt: stateAt, N: N };
    }
    function record(tr) { lastT.push(tr.tLast); misHist.push(tr.bad); }
    var layout = [];
    function makeLayout(n) {
      layout = [];
      for (var i = 0; i < n; i++) { var r = Math.sqrt((i + 0.5) / n), a = i * 2.39996; layout.push([r * Math.cos(a), r * Math.sin(a)]); }
    }
    function newTrial() { trial = makeTrial(); record(trial); makeLayout(par.N / 2); tNow = api.reduced ? trial.tA + 4 : 0; draw(); }
    var loop = api.loop(function (dt) {
      if (dt <= 0 || !trial) return;
      var end = trial.tA + 4;
      if (tNow < end) { tNow = Math.min(end, tNow + dt * SPEED); draw(); }
    });

    function H(n) { var s = 0; for (var i = 1; i <= n; i++) s += 1 / i; return s; }
    function draw() {
      if (!trial) return;
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h);
      var cellH = narrow ? h * 0.38 : h * 0.5;
      var C = { x: 8, y: 8, w: w - 16, h: cellH - 16 };
      drawCell(T, C);
      var G1, G2, HB;
      if (narrow) {
        G1 = { x: 46, y: cellH + 14, w: w - 62, h: h * 0.13 };
        G2 = { x: 46, y: G1.y + G1.h + 16, w: w - 62, h: h * 0.13 };
        HB = { x: 46, y: G2.y + G2.h + 46, w: w - 62, h: h - (G2.y + G2.h + 46) - 40 };
      } else {
        G1 = { x: 52, y: cellH + 14, w: w * 0.55, h: (h - cellH) * 0.33 };
        G2 = { x: 52, y: G1.y + G1.h + 16, w: w * 0.55, h: (h - cellH) * 0.33 };
        HB = { x: w * 0.55 + 110, y: cellH + 14, w: w - (w * 0.55 + 110) - 16, h: h - cellH - 60 };
      }
      drawGraphs(T, G1, G2);
      drawHist(T, HB);
      // 읽기
      var smp = sampleAt(tNow);
      rT.set(tNow.toFixed(1) + ' min');
      rU.set(String(smp[1]));
      rM.set(smp[2].toFixed(2) + ' 단위 (문턱 ' + par.th.toFixed(1) + ')');
      rA.set(tNow >= trial.tA ? trial.tA.toFixed(1) + ' min' : '기다리는 중');
      rBad.set(tNow >= trial.tA ? String(trial.bad) + '개' : '–');
      var mean = lastT.reduce(function (a, b) { return a + b; }, 0) / Math.max(1, lastT.length);
      rH.set('평균 ' + mean.toFixed(1) + ' min (세포 ' + lastT.length + '개) · 이론 τH_N = ' + (par.tau * H(par.N)).toFixed(1) + ' min');
    }
    function sampleAt(t) {
      var s = trial.samples, lo = 0, hi = s.length - 1;
      while (lo < hi) { var m = (lo + hi + 1) >> 1; if (s[m][0] <= t) lo = m; else hi = m - 1; }
      return s[lo];
    }
    function drawCell(T, C) {
      var cx = C.x + C.w / 2, cy = C.y + C.h / 2, rx = C.w * 0.46, ry = C.h * 0.46;
      ctx.fillStyle = T.figSoftAmber; ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 7); ctx.fill(); ctx.stroke();
      var PL = [cx - rx * 0.82, cy], PR = [cx + rx * 0.82, cy];
      var ana = tNow >= trial.tA, prog = ana ? Math.min(1, (tNow - trial.tA) / 3) : 0;
      // 탐색하는 미세 소관(장식): 자라고 줄어든다
      if (!ana) {
        ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 7); ctx.clip();   // 탐색 미세 소관이 세포 밖(아래 그래프)으로 나가지 않게
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1; ctx.globalAlpha = 0.45;
        [[PL, 1], [PR, -1]].forEach(function (q, j) {
          for (var i = 0; i < 9; i++) {
            var ang = (-60 + i * 15) * Math.PI / 180, L = rx * 0.75 * Math.abs(Math.sin(tNow * 1.7 + i * 1.3 + j * 0.7));
            ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); ctx.lineTo(q[0][0] + q[1] * L * Math.cos(ang), q[0][1] + L * Math.sin(ang)); ctx.stroke();
          }
        });
        ctx.globalAlpha = 1; ctx.restore();
      }
      var n = trial.N / 2, sc = Math.max(0.5, Math.min(1.4, 5 / Math.sqrt(n))) * (C.w < 540 ? 0.75 : 1);
      var bx = rx * 0.36, by = ry * 0.8;
      for (var c = 0; c < n; c++) {
        var px = cx + layout[c][0] * bx, py = cy + layout[c][1] * by;
        for (var s = 0; s < 2; s++) {
          var k = trial.kts[2 * c + s], stt = trial.stateAt(k, tNow), own = s === 0 ? PL : PR, wrong = s === 0 ? PR : PL;
          var kx = px + (s === 0 ? -3 : 3) * sc, ky = py;
          var target = stt === 1 ? own : (stt === 2 ? wrong : null);
          if (ana && target) { kx += (target[0] - kx) * prog * 0.8; ky += (target[1] - ky) * prog * 0.8; }
          if (target) {
            ctx.strokeStyle = stt === 1 ? T.figTeal : T.figAmber; ctx.lineWidth = stt === 1 ? 0.8 : 1.4; ctx.globalAlpha = stt === 1 ? 0.55 : 0.85;
            ctx.beginPath(); ctx.moveTo(target[0], target[1]); ctx.lineTo(kx, ky); ctx.stroke(); ctx.globalAlpha = 1;
          }
          ctx.fillStyle = (ana && stt !== 1) ? T.figRed : T.figBlue;
          ctx.fillRect(kx - 2.2 * sc, ky - 7 * sc, 4.4 * sc, 14 * sc);
          if (stt === 0) star(kx + (s === 0 ? -6 : 6) * sc, ky, 4.5 * sc + 1.5, T.figRed);
        }
      }
      [PL, PR].forEach(function (p) { ctx.fillStyle = T.figViolet; ctx.beginPath(); ctx.arc(p[0], p[1], 6, 0, 7); ctx.fill(); });
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText(ana ? '후기 — 빨강: 잘못 나뉘는 염색 분체' : '전중기 — ★ 붙지 않은 키네토코어', C.x + 6, C.y + 14);
      ctx.fillStyle = T.figMuted;
      if (C.w < 540) { ctx.textAlign = 'left'; ctx.fillText('청록: 바른 부착 · 주황: 잘못된 부착', C.x + 6, C.y + C.h - 4); }
      else { ctx.textAlign = 'right'; ctx.fillText('청록: 바른 부착 · 주황: 잘못된 부착', C.x + C.w - 6, C.y + 14); }
    }
    function star(x, y, r, col) {
      ctx.fillStyle = col; ctx.beginPath();
      for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; ctx[i ? 'lineTo' : 'moveTo'](x + rr * Math.cos(a), y + rr * Math.sin(a)); }
      ctx.closePath(); ctx.fill();
    }
    function drawGraphs(T, G1, G2) {
      var tMax = Math.max(20, Math.ceil((trial.tA + 4) / 5) * 5);
      var X = function (t) { return G1.x + t / tMax * G1.w; };
      var N = trial.N, M0 = G * N / par.k;
      var lmin = Math.log10(Math.min(par.th / 4, 0.1)), lmax = Math.log10(Math.max(M0, par.th * 2) * 1.2);
      var Y1 = function (u) { return G1.y + G1.h - u / N * G1.h; };
      var Y2 = function (m) { var l = Math.log10(Math.max(m, Math.pow(10, lmin))); return G2.y + G2.h - (l - lmin) / (lmax - lmin) * G2.h; };
      frame(G1, T); frame(G2, T);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      for (var t = 0; t <= tMax; t += 5) { ctx.fillText(String(t), X(t), G2.y + G2.h + 14); }
      ctx.fillText('핵막 붕괴 뒤 시간 (min)', G2.x + G2.w / 2, G2.y + G2.h + 28);
      ctx.textAlign = 'right';
      ctx.fillText(String(N), G1.x - 4, G1.y + 8); ctx.fillText('0', G1.x - 4, G1.y + G1.h);
      [0.1, 1, 10, 100, 1000].forEach(function (v) { var l = Math.log10(v); if (l >= lmin && l <= lmax) ctx.fillText(String(v), G2.x - 4, Y2(v) + 4); });
      ctx.save(); ctx.translate(G1.x - 30, G1.y + G1.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figRed; ctx.fillText('붙지 않음', 0, 0); ctx.restore();
      ctx.save(); ctx.translate(G2.x - 36, G2.y + G2.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figViolet; ctx.fillText('MCC (로그)', 0, 0); ctx.restore();
      // 문턱
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(G2.x, Y2(par.th)); ctx.lineTo(G2.x + G2.w, Y2(par.th)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('문턱', G2.x + G2.w - 4, Y2(par.th) - 4);
      ctx.save(); ctx.beginPath(); ctx.rect(G1.x, G1.y - 2, G1.w, G2.y + G2.h - G1.y + 4); ctx.clip();
      ctx.lineWidth = 1.8; ctx.strokeStyle = T.figRed; ctx.beginPath();
      var s = trial.samples, first = true;
      for (var i = 0; i < s.length && s[i][0] <= tNow; i++) { if (first) { ctx.moveTo(X(s[i][0]), Y1(s[i][1])); first = false; } else ctx.lineTo(X(s[i][0]), Y1(s[i][1])); }
      ctx.stroke();
      ctx.strokeStyle = T.figViolet; ctx.beginPath(); first = true;
      for (i = 0; i < s.length && s[i][0] <= tNow; i++) { if (first) { ctx.moveTo(X(s[i][0]), Y2(s[i][2])); first = false; } else ctx.lineTo(X(s[i][0]), Y2(s[i][2])); }
      ctx.stroke();
      if (tNow >= trial.tA) {
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(X(trial.tA), G1.y); ctx.lineTo(X(trial.tA), G2.y + G2.h); ctx.stroke();
        ctx.fillStyle = T.figGreen; ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody; ctx.fillText('후기', X(trial.tA) + 4, G1.y + 12);
      }
      if (tNow >= trial.tLast) {
        ctx.strokeStyle = T.figRed; ctx.setLineDash([2, 3]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(X(trial.tLast), G1.y); ctx.lineTo(X(trial.tLast), G1.y + G1.h); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.restore();
    }
    function frame(B, T) { ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x, B.y + B.h); ctx.lineTo(B.x + B.w, B.y + B.h); ctx.stroke(); }
    function drawHist(T, B) {
      var th = par.tau * H(par.N);
      var xMax = Math.max(10, Math.ceil(Math.max(th * 2.2, maxOf(lastT) + 1) / 5) * 5), bw = xMax / 30;
      var bins = new Array(30).fill(0);
      lastT.forEach(function (v) { var b = Math.min(29, Math.floor(v / bw)); bins[b]++; });
      var mx = Math.max(1, maxOf(bins));
      frame(B, T);
      var X = function (t) { return B.x + t / xMax * B.w; };
      ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1;
      bins.forEach(function (c, i) { if (!c) return; var hh = c / mx * (B.h - 18); ctx.fillRect(X(i * bw) + 0.5, B.y + B.h - hh, B.w / 30 - 1, hh); ctx.strokeRect(X(i * bw) + 0.5, B.y + B.h - hh, B.w / 30 - 1, hh); });
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      for (var t = 0; t <= xMax; t += (xMax > 30 ? 10 : 5)) ctx.fillText(String(t), X(t), B.y + B.h + 14);
      ctx.fillText('마지막 포획 시각 (min)', B.x + B.w / 2, B.y + B.h + 28);
      ctx.textAlign = 'left'; ctx.fillText('세포 ' + lastT.length + '개', B.x + 4, B.y + 10);
      ctx.strokeStyle = T.figRed; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(X(th), B.y + 14); ctx.lineTo(X(th), B.y + B.h); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.fillText('τH_N', X(th) + 4, B.y + 26);
      if (lastT.length) {
        var mean = lastT.reduce(function (a, b) { return a + b; }, 0) / lastT.length;
        ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.moveTo(X(mean), B.y + B.h + 2); ctx.lineTo(X(mean) - 5, B.y + B.h + 9); ctx.lineTo(X(mean) + 5, B.y + B.h + 9); ctx.fill();
      }
    }
    function maxOf(a) { var m = 0; for (var i = 0; i < a.length; i++) if (a[i] > m) m = a[i]; return m; }
    api.onResize(draw);
    newTrial();
    if (api.reduced) { for (var i = 0; i < 199; i++) record(makeTrial()); draw(); }
  },
});
