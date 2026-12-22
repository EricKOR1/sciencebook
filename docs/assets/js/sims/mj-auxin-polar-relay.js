/* 식물생리학 5 ③·④, 탐구 활동 A: 화학 삼투 극성 수송 실험대 (세포 10개 줄)
   구획: 세포벽 W₀ … W₁₀ (W₀ = 공급 한천 쪽, W₁₀ = 수용부 0), 세포 C₁ … C₁₀. 각 구획의 값은 총 옥신(IAAH + IAA⁻), 상대 단위.
   IAAH 비율  f = 1/(1 + 10^(pH − pKa)),  pKa = 4.75
   막 하나로 세포에 들어오는 흐름  J = P_H(f_벽·W − f_세포·C) + [AUX1]·P_A·g·(1 − f_벽)·W − [PIN]·P_PIN·g·(1 − f_세포)·C
   막 전위의 효과 g = exp(−(V_m + 120 mV)/(2RT/F)), 2RT/F = 51.4 mV — 운반체 흐름을 V_m = −120 mV 기준의 배수로 바꾸는 반 장벽 근사
   P_H = 1, P_A = P_PIN = 0.05 (초⁻¹, 탐구 활동 A 의 값). 오일러 적분 Δt = 0.05 초. */
Sims.register('mj-auxin-polar-relay', {
  title: '화학 삼투 극성 수송 실험대 — pH 차와 PIN 의 자리',
  caption: '세로로 놓인 세포 10개(사이사이 세포벽)의 맨 위에 표지 옥신을 공급하고, 색으로 각 구획의 옥신을 본다. ' +
    '세포 면을 누르면 그 면의 운반체가 없음 → PIN(주황) → AUX1(파랑) → 둘 다 순서로 바뀐다. PIN 을 위쪽으로 옮기거나 없애(NPA) 보고, 세포벽 pH 를 올려 보자 — ' +
    '세포 속 축적과 아래로 나가는 흐름이 따로 움직이는 것이 화학 삼투 모형의 핵심이다. 앞머리 위치–시간 그래프의 기울기가 수송 속도이다(세포 길이 120 µm 로 환산). ' +
    '탐구 활동 A 의 모형(IAAH 투과 1, AUX1·PIN 0.05 s⁻¹, AUX1 은 처음에 양쪽 면, 구획 부피는 모두 같음)에 막 전위를 운반체 흐름의 배수로만 더한 단순 모형이며, 시간·농도·속도는 모형의 값이다(예제 5 의 실측 속도에 맞춘 것이 아니다).',
  init: function (api) {
    var N = 10, PKA = 4.75, PH = 1, PA = 0.05, PP = 0.05, DT = 0.05, CELL_MM = 0.12, TMAX = 600;
    var st = { pHw: 5.3, pHc: 7.0, V: -100, pulse: false };
    var top, bot, C, W, t, front, maxC, srcOn;
    function setPin(mode) {
      top = []; bot = [];
      for (var i = 0; i < N; i++) {
        top.push({ pin: mode === 'top' || mode === 'both', aux: true });
        bot.push({ pin: mode === 'bottom' || mode === 'both', aux: true });   // 탐구 활동 A: AUX1 은 양쪽 면
      }
    }
    function reset() {
      C = new Float64Array(N); W = new Float64Array(N + 1); W[0] = 1; t = 0; front = [[0, 0]]; maxC = 0; srcOn = true;
    }
    function fr(pH) { return 1 / (1 + Math.pow(10, pH - PKA)); }
    function step() {
      var fw = fr(st.pHw), fc = fr(st.pHc), g = Math.exp(-(st.V + 120) / 51.4);
      W[0] = srcOn ? 1 : 0;
      var dW = new Float64Array(N + 1), jt, jb, i;
      for (i = 0; i < N; i++) {
        jt = J(W[i], C[i], top[i], fw, fc, g);
        jb = J(W[i + 1], C[i], bot[i], fw, fc, g);
        C[i] += DT * (jt + jb);
        dW[i] -= jt; dW[i + 1] -= jb;
      }
      lastOut = -jb;
      for (i = 1; i < N; i++) W[i] += DT * dW[i];
      W[N] = 0;
      t += DT;
      if (st.pulse && t >= 60) srcOn = false;
    }
    var lastOut = 0;
    function J(Wv, Cv, face, fw, fc, g) {
      return PH * (fw * Wv - fc * Cv) + (face.aux ? PA * g * (1 - fw) * Wv : 0) - (face.pin ? PP * g * (1 - fc) * Cv : 0);
    }
    function track() {
      var m = 0, i;
      for (i = 0; i < N; i++) if (C[i] > m) m = C[i];
      if (m > maxC) maxC = m;
      var deep = 0;
      for (i = 0; i < N; i++) if (C[i] >= 0.1 * maxC && maxC > 1e-6) deep = i + 1;
      if (Math.floor(t) !== Math.floor(t - DT)) front.push([t, deep]);
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.6 : 0.62; },
      label: '세포 10개 줄의 옥신 분포(색), 세포 면의 PIN·AUX1 표시, 세포별 축적 막대와 앞머리 위치–시간 그래프' });
    var ctx = cv.ctx;
    var hit = [];

    api.slider({ id: 'mj-auxin-polar-relay-phw', label: '세포벽 pH', min: 4.5, max: 7.0, step: 0.1, value: st.pHw,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.pHw = v; draw(); } });
    api.slider({ id: 'mj-auxin-polar-relay-phc', label: '사이토졸 pH', min: 6.8, max: 7.6, step: 0.1, value: st.pHc,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.pHc = v; draw(); } });
    api.slider({ id: 'mj-auxin-polar-relay-vm', label: '막 전위', min: -150, max: -50, step: 5, value: st.V,
      format: function (v) { return '−' + Math.abs(v) + ' mV'; }, onInput: function (v) { st.V = v; draw(); } });
    var g1 = api.group();
    [['PIN 아래쪽', 'bottom'], ['PIN 위쪽', 'top'], ['PIN 양쪽', 'both'], ['PIN 없음(NPA)', 'none']].forEach(function (b) {
      api.button(b[0], function () { setPin(b[1]); draw(); }, { parent: g1 });
    });
    var g2 = api.group();
    var bPlay = api.button('멈춤', function () { if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; } else { loop.play(); bPlay.textContent = '멈춤'; } }, { parent: g2, primary: true });
    api.button('계속 공급으로 다시', function () { st.pulse = false; reset(); restart(); }, { parent: g2 });
    api.button('60초 펄스로 다시', function () { st.pulse = true; reset(); restart(); }, { parent: g2 });
    function restart() { if (api.reduced) { while (t < TMAX) { step(); track(); } } else { loop.play(); bPlay.textContent = '멈춤'; } draw(); }

    var rR = api.readout('식의 분배비 C안/C밖');
    var rM = api.readout('모형: 세포 5 / 이웃 세포벽');
    var rO = api.readout('맨 아래로 나가는 흐름');
    var rV = api.readout('앞머리 속도');

    cv.canvas.addEventListener('click', function (e) {
      var b = cv.canvas.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
      for (var k = 0; k < hit.length; k++) {
        var hh = hit[k];
        if (x >= hh.x0 && x <= hh.x1 && Math.abs(y - hh.y) <= hh.tol) {
          var f = hh.face, s = (f.pin ? 1 : 0) + (f.aux ? 2 : 0);
          s = (s + 1) % 4; f.pin = !!(s & 1); f.aux = !!(s & 2);
          draw(); return;
        }
      }
    });

    function speed() {
      // 앞머리가 2번째 세포에서 9번째 세포까지 가는 동안의 직선 회귀
      var pts = front.filter(function (p) { return p[1] >= 2 && p[1] <= 9; });
      if (pts.length < 4 || pts[pts.length - 1][1] - pts[0][1] < 3) return null;
      var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
      pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
      var sl = (n * sxy - sx * sy) / (n * sxx - sx * sx);
      return sl > 0 ? sl : null;   // 세포/초
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      hit = [];
      // 세포 줄
      var colX = narrow ? 30 : 30, colW = narrow ? w * 0.36 : w * 0.2;
      var top0 = 30, totH = (narrow ? h * 0.56 : h - 50);
      var wallH = totH / (N * 3.2 + 1), cellH = wallH * 2.2;
      var cmax = 1;
      for (var i = 0; i < N; i++) cmax = Math.max(cmax, C[i]);
      function col(v, vmax) { return Math.min(1, Math.sqrt(Math.max(0, v) / vmax)); }
      ctx.font = '11.5px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('줄기 끝 쪽(공급)', colX, 16);
      var y = top0;
      for (i = 0; i <= N; i++) {
        // 세포벽
        ctx.fillStyle = T.figSoftAmber; ctx.fillRect(colX, y, colW, wallH);
        ctx.globalAlpha = 0.85 * col(W[i], 1); ctx.fillStyle = T.figRed; ctx.fillRect(colX, y, colW, wallH); ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1; ctx.strokeRect(colX, y, colW, wallH);
        y += wallH;
        if (i === N) break;
        // 세포
        ctx.fillStyle = T.figPaper; ctx.fillRect(colX, y, colW, cellH);
        ctx.globalAlpha = 0.85 * col(C[i], cmax); ctx.fillStyle = T.figRed; ctx.fillRect(colX, y, colW, cellH); ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(colX, y, colW, cellH);
        [[top[i], y + 3], [bot[i], y + cellH - 3]].forEach(function (fy) {
          var f = fy[0], yy = fy[1];
          if (f.pin) { ctx.fillStyle = T.figAmber; ctx.fillRect(colX + colW * 0.12, yy - 2.5, colW * 0.32, 5); }
          if (f.aux) { ctx.fillStyle = T.figBlue; ctx.fillRect(colX + colW * 0.56, yy - 2.5, colW * 0.32, 5); }
          hit.push({ x0: colX, x1: colX + colW, y: yy, tol: Math.max(4, cellH * 0.22), face: f });
        });
        ctx.fillStyle = T.figMuted; ctx.font = '10.5px ' + T.fontMono; ctx.textAlign = 'right';
        ctx.fillText(String(i + 1), colX - 4, y + cellH / 2 + 4);
        y += cellH;
      }
      ctx.fillStyle = T.figInk; ctx.font = '11.5px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('밑동 쪽(수용부)', colX, y + 16);

      // 축적 막대 (세포 줄 오른쪽)
      var bx = colX + colW + 18, bw = narrow ? w - bx - 12 : w * 0.18;
      ctx.font = '11.5px ' + T.fontBody; ctx.fillStyle = T.figInk;
      ctx.fillText('세포 속 옥신', bx, 16);
      y = top0 + wallH;
      for (i = 0; i < N; i++) {
        var bl = C[i] / cmax * (bw - 30);
        ctx.fillStyle = T.figRed; ctx.fillRect(bx, y + cellH * 0.25, Math.max(0, bl), cellH * 0.5);
        ctx.fillStyle = T.figMuted; ctx.font = '10.5px ' + T.fontMono;
        ctx.fillText(C[i].toFixed(1), bx + Math.max(0, bl) + 3, y + cellH / 2 + 4);
        y += cellH + wallH;
      }

      // 앞머리 위치–시간 그래프
      var gx, gy, gw, gh;
      if (narrow) { gx = 44; gy = top0 + totH + 40; gw = w - 60; gh = h - gy - 34; }
      else { gx = bx + bw + 56; gy = 30; gw = w - gx - 14; gh = h - 80; }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '10.5px ' + T.fontMono; ctx.textAlign = 'right';
      for (var k = 0; k <= 10; k += 5) { var yy = gy + gh - k / 10 * gh; ctx.fillText(String(k), gx - 4, yy + 4); }
      ctx.textAlign = 'center';
      for (k = 0; k <= TMAX; k += 150) ctx.fillText(String(k), gx + k / TMAX * gw, gy + gh + 14);
      ctx.font = '11.5px ' + T.fontBody; ctx.fillStyle = T.figInk;
      ctx.fillText('시간 (초)', gx + gw / 2, gy + gh + 28);
      ctx.save(); ctx.translate(gx - 26, gy + gh / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('앞머리 위치 (세포 번호)', 0, 0); ctx.restore();
      ctx.strokeStyle = T.figAccent; ctx.lineWidth = 2; ctx.beginPath();
      front.forEach(function (p, j) { var x = gx + Math.min(p[0], TMAX) / TMAX * gw, yq = gy + gh - p[1] / 10 * gh; if (j) ctx.lineTo(x, yq); else ctx.moveTo(x, yq); });
      ctx.stroke();
      if (st.pulse) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.fillText('60초 펄스', gx + 6, gy + 14); }

      var fw = fr(st.pHw), fc = fr(st.pHc);
      var ratio = (1 + Math.pow(10, st.pHc - PKA)) / (1 + Math.pow(10, st.pHw - PKA));
      rR.set(ratio.toFixed(1) + ' (수동 가둠의 상한)');
      var wn = (W[4] + W[5]) / 2;
      rM.set(wn > 1e-4 ? (C[4] / wn).toFixed(1) : '–');
      rO.set(lastOut.toFixed(3) + ' (공급 1 기준)');
      var sp = speed();
      rV.set(sp ? (sp * CELL_MM * 3600).toFixed(1) + ' mm/h  (세포당 ' + (1 / sp).toFixed(0) + ' 초)' : '–');
      void fw; void fc;
    }

    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      for (var k = 0; k < 40; k++) { step(); track(); }
      draw();
      if (t >= TMAX) { loop.pause(); bPlay.textContent = '재생'; }
    });
    api.onResize(draw);
    api.onTheme(draw);
    setPin('bottom');
    reset();
    if (api.reduced) { while (t < TMAX) { step(); track(); } bPlay.textContent = '재생'; }
    draw();
  },
});
