/* 분자생물학 7 번역과 번역 조절: 지연 재개시(uORF) 시뮬레이터 — 삼중 복합체(TC) 농도에 따라 40S 가 TC 를 다시 얻는 거리가 바뀌어 주 ORF 번역이 늘었다가 주는 것을 본다 */
Sims.register('mj-uorf-reinitiation', {
  title: '지연 재개시 — 삼중 복합체가 모자랄 때 왜 주 ORF 번역이 늘어날까?',
  caption: '[TC] 슬라이더를 1 에서 낮추어 보자(스트레스로 eIF2α 가 인산화된 상황). 점 하나는 uORF1 을 번역하고 다시 훑는 40S 하나이다: 회색 = TC 없음, 초록 = TC 를 다시 얻음, 빨강 = uORF4 에서 개시(그 뒤 떨어짐), 파랑 = 주 ORF 에서 개시. ' +
    '모형(예제 12): TC 를 다시 얻는 사건은 거리에 대해 일정한 확률로 일어나 평균 거리 λ = λ₀/[TC] (λ₀ = 20 nt)를 가지고, TC 를 가진 40S 는 처음 만나는 AUG 에서 반드시 개시한다. ' +
    '주 ORF 분율 G = e^(−a/λ)(1 − e^(−b/λ)) + (1 − e^(−a/λ))·r₄·(1 − e^(−b/λ)) 이고, r₄ 는 uORF4 를 번역한 리보솜이 다시 훑는 확률이다(r₄ = 0 이면 예제 12 의 식). ' +
    '오른쪽 막대는 평상시([TC] = 1)를 1 로 둔 로그 눈금이다. 전체 번역은 [TC] 에 비례한다고 단순화했고, 주 ORF 번역은 uORF1 에 이르는 리보솜 수가 같다고 둔 G 의 비이다. 거리 a, b 를 바꾸면 어느 정도의 스트레스에 반응하는지가 달라진다.',
  init: function (api) {
    var L0 = 20;
    var st = { ltc: 0, a: 100, b: 200, r4: 0, run: !api.reduced };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.65 : 0.62; }, label: 'mRNA 위를 훑는 40S 의 애니메이션, 평균 재획득 거리 λ 에 따른 주 ORF 분율 G 곡선, 평상시 대비 전체 번역과 주 ORF 번역 막대' });
    var ctx = cv.ctx;
    function lam(ltc) { return L0 / Math.pow(10, ltc === undefined ? st.ltc : ltc); }
    function G(l, a, b, r4) {
      a = a === undefined ? st.a : a; b = b === undefined ? st.b : b; r4 = r4 === undefined ? st.r4 : r4;
      var pa = Math.exp(-a / l), pb = 1 - Math.exp(-b / l);
      return pa * pb + (1 - pa) * r4 * pb;
    }
    function f2(v) { return v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v >= 0.1 ? v.toFixed(2) : v.toFixed(3); }
    api.slider({ id: 'mj-uorf-reinitiation-tc', label: '삼중 복합체 [TC] (상대값)', min: Math.log10(0.02), max: 0, value: st.ltc,
      format: function (v) { var c = Math.pow(10, v); return c.toFixed(c < 0.1 ? 3 : 2) + '  (λ = ' + lam(v).toFixed(0) + ' nt)'; },
      onInput: function (v) { st.ltc = v; reset(); draw(); } });
    var sA = api.slider({ id: 'mj-uorf-reinitiation-a', label: 'uORF1 끝–uORF4 거리 a', min: 20, max: 400, step: 10, value: st.a, format: function (v) { return v + ' nt'; }, onInput: function (v) { st.a = v; reset(); draw(); } });
    var sB = api.slider({ id: 'mj-uorf-reinitiation-b', label: 'uORF4–주 ORF 거리 b', min: 20, max: 600, step: 10, value: st.b, format: function (v) { return v + ' nt'; }, onInput: function (v) { st.b = v; reset(); draw(); } });
    var sR = api.slider({ id: 'mj-uorf-reinitiation-r4', label: 'uORF4 뒤 재개시 확률 r₄', min: 0, max: 0.3, step: 0.01, value: st.r4, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.r4 = v; reset(); draw(); } });
    var sT;
    var g = api.group();
    var playB = api.button(st.run ? '멈춤' : '재생', function () { st.run = !st.run; playB.textContent = st.run ? '멈춤' : '재생'; if (st.run) loop.play(); else loop.pause(); }, { parent: g });
    api.button('예제 12 기본값', function () { sA.set(100); sB.set(200); sR.set(0); setTC(0); }, { parent: g });
    api.button('[TC] = 0.1 (λ = 200 nt)', function () { setTC(-1); }, { parent: g });
    function setTC(v) { var inp = document.getElementById('mj-uorf-reinitiation-tc'); inp.value = v; inp.dispatchEvent(new Event('input')); }
    var rL = api.readout('λ  '), rG = api.readout('주 ORF 분율 G  '), rU = api.readout('uORF4 개시 분율  '), rI = api.readout('평상시 대비 주 ORF  '), rM = api.readout('점으로 센 주 ORF 분율  ');
    // ── 40S 점
    var dots = [], cnt = { n: 0, main: 0 }, acc = 0;
    function expd(l) { return -l * Math.log(1 - Math.random()); }
    function spawn() {
      var l = lam();
      dots.push({ x: 0, d: expd(l), st: 'scan', out: 0, at: 0 });
    }
    function reset() { dots = []; cnt = { n: 0, main: 0 }; }
    var V = 0; // nt/s (화면 크기에 맞춰 정함)
    function step(dt) {
      var a = st.a, b = st.b, end = a + b, l = lam();
      V = (end + 60) / 3.2;
      acc += dt * 3.2;
      while (acc >= 1) { spawn(); acc -= 1; }
      dots.forEach(function (o) {
        if (o.st === 'scan') {
          o.x += V * dt;
          if (o.x >= a && o.x - V * dt < a && o.d <= a) {           // uORF4 AUG 에 TC 를 가진 채 도착
            o.st = 'u4'; o.x = a; o.at = 0;
          } else if (o.x >= end && o.d <= end) {                        // 주 ORF AUG 에서 개시
            o.st = 'main'; o.x = end; o.at = 0; cnt.n++; cnt.main++;
          } else if (o.x >= end + 40) { o.st = 'lost'; o.at = 0; cnt.n++; }
        } else if (o.st === 'u4') {
          o.at += dt;
          if (o.at > 0.35) {
            if (Math.random() < st.r4) { o.st = 'scan'; o.d = a + expd(l); o.x = a + 0.01; }
            else { o.st = 'off'; o.at = 0; cnt.n++; }
          }
        } else { o.at += dt; }
      });
      dots = dots.filter(function (o) { return !((o.st === 'off' || o.st === 'lost' || o.st === 'main') && o.at > 0.9); });
    }
    var loop = api.loop(function (dt) { if (dt > 0) { step(dt); draw(); } });
    if (!st.run) loop.pause();
    var T0;
    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T0.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y); }
    function draw() {
      var T = T0 = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var a = st.a, b = st.b, l = lam(), Gc = G(l), G0 = G(L0);
      // ── mRNA 트랙
      var th = narrow ? h * 0.3 : h * 0.4;
      var x0 = 54, x1 = w - 16, yM = th * 0.62;
      var len = a + b + 160;                       // uORF1 앞 40 nt, 주 ORF 120 nt
      var sc = (x1 - x0) / len;
      var xu1 = x0 + 20 * sc, xa = xu1 + 20 * sc, X = function (nt) { return xa + nt * sc; };
      txt('5′', x0 - 34, yM + 4, T.figMuted, 'left', false, 12);
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(x0 - 12, yM, 5, 0, 7); ctx.fill();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 - 8, yM); ctx.lineTo(x1, yM); ctx.stroke();
      ctx.fillStyle = T.figGreen; ctx.fillRect(xu1, yM - 8, xa - xu1, 16);
      ctx.fillStyle = T.figRed; ctx.fillRect(X(a), yM - 8, Math.max(6, 12 * sc), 16);
      ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.5;
      ctx.fillRect(X(a + b), yM - 10, x1 - X(a + b), 20); ctx.strokeRect(X(a + b), yM - 10, x1 - X(a + b), 20);
      txt('uORF1', (xu1 + xa) / 2, yM + 26, T.figGreen, 'center', true, 12);
      txt('uORF4', X(a) + 3, yM + 26, T.figRed, 'center', true, 12);
      txt('주 ORF', (X(a + b) + x1) / 2, yM + 5, T.figBlue, 'center', true, 12);
      // 거리 표시
      var yd = yM + 42;
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
      [[0, a, 'a = ' + a + ' nt'], [a, a + b, 'b = ' + b + ' nt']].forEach(function (s) {
        ctx.beginPath(); ctx.moveTo(X(s[0]) + 2, yd); ctx.lineTo(X(s[1]) - 2, yd); ctx.stroke();
        txt(s[2], (X(s[0]) + X(s[1])) / 2, yd + 15, T.figMuted, 'center', false, 12);
      });
      // 평균 재획득 거리 λ 표시
      var xl = Math.min(X(l), x1);
      ctx.setLineDash([3, 3]); ctx.strokeStyle = T.figGreen; ctx.beginPath(); ctx.moveTo(xl, yM - 40); ctx.lineTo(xl, yM - 10); ctx.stroke(); ctx.setLineDash([]);
      txt(l <= len - 60 ? 'λ' : 'λ →', xl - 3, yM - 44, T.figGreen, l <= len - 60 ? 'center' : 'right', true, 12);
      // 점
      dots.forEach(function (o) {
        var x = X(o.x), y = yM - 20, col = T.figMuted, al = 1;
        if (o.st === 'scan') col = o.x >= o.d ? T.figGreen : T.figMuted;
        else if (o.st === 'u4') { col = T.figRed; y = yM - 20; }
        else if (o.st === 'off') { col = T.figRed; y = yM - 20 - o.at * 40; al = Math.max(0, 1 - o.at); }
        else if (o.st === 'main') { col = T.figBlue; x = X(a + b) + o.at * 60; al = Math.max(0, 1 - o.at * 0.8); }
        else if (o.st === 'lost') { col = T.figMuted; al = Math.max(0, 1 - o.at); y = yM - 20 + o.at * 20; }
        ctx.globalAlpha = al; ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, 7, 5, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
      });
      if (!st.run && !dots.length) txt('‘재생’을 누르면 uORF1 을 끝낸 40S 가 훑기 시작한다', (x0 + x1) / 2, 18, T.figMuted, 'center', false, 12);
      // ── 아래: G(λ) 곡선과 막대
      var py0 = th + 18, ph = narrow ? h * 0.3 : h - th - 54;
      var gx0 = 56, gx1 = narrow ? w - 16 : w * 0.64, gy0 = py0, gy1 = py0 + ph;
      var lmin = 10, lmax = 2000;
      var LX = function (v) { return gx0 + (gx1 - gx0) * (Math.log10(v) - 1) / (Math.log10(lmax) - 1); };
      var GY = function (v) { return gy1 - (gy1 - gy0) * v; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(gx0, gy0, gx1 - gx0, gy1 - gy0);
      [10, 100, 1000].forEach(function (v) { txt(String(v), LX(v), gy1 + 15, T.figMuted, 'center', false, 11); });
      txt('λ (nt, 로그 눈금)', (gx0 + gx1) / 2, gy1 + 31, T.figInk, 'center', false, 12);
      [0, 0.5, 1].forEach(function (v) { txt(v.toString(), gx0 - 6, GY(v) + 4, T.figMuted, 'right', false, 11); });
      txt('G', gx0 - 30, (gy0 + gy1) / 2, T.figInk, 'center', true, 13);
      // [TC] 범위(0.02~1)
      ctx.fillStyle = T.figSoftGreen; ctx.globalAlpha = 0.6; ctx.fillRect(LX(L0), gy0, LX(L0 / 0.02) - LX(L0), gy1 - gy0); ctx.globalAlpha = 1;
      txt('[TC] 1 → 0.02 범위', LX(L0) + 4, gy0 + 14, T.figGreen, 'left', false, 11);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var i = 0; i <= 200; i++) { var lv = Math.pow(10, 1 + (Math.log10(lmax) - 1) * i / 200), yy = GY(G(lv)); if (i) ctx.lineTo(LX(lv), yy); else ctx.moveTo(LX(lv), yy); }
      ctx.stroke();
      // 현재 점, 평상시 점
      ctx.fillStyle = T.figMuted; ctx.beginPath(); ctx.arc(LX(L0), GY(G0), 4, 0, 7); ctx.fill();
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(LX(l), GY(Gc), 6, 0, 7); ctx.fill();
      if (Math.abs(LX(l) - LX(L0)) < 40 && Math.abs(GY(Gc) - GY(G0)) < 16) txt('현재 = 평상시', LX(l) + 9, GY(Gc) - 9, T.figRed, 'left', true, 12);
      else { txt('평상시', LX(L0) + 6, GY(G0) + 16, T.figMuted, 'left', false, 11); txt('현재', LX(l) + 8, GY(Gc) - 8, T.figRed, 'left', true, 12); }
      // 막대(평상시 = 1, 로그)
      var bx0, bx1, by0, by1;
      if (narrow) { bx0 = 70; bx1 = w - 20; by0 = gy1 + 64; by1 = h - 28; } else { bx0 = w * 0.72; bx1 = w - 16; by0 = gy0; by1 = gy1; }
      var lo = -2, hi = 2;
      var BY = function (v) { v = Math.max(Math.pow(10, lo), Math.min(Math.pow(10, hi), v)); return by1 - (by1 - by0) * (Math.log10(v) - lo) / (hi - lo); };
      ctx.strokeStyle = T.figLine; ctx.strokeRect(bx0, by0, bx1 - bx0, by1 - by0);
      [0.01, 0.1, 1, 10, 100].forEach(function (v) { txt(v >= 1 ? String(v) : v.toString(), bx0 - 5, BY(v) + 4, T.figMuted, 'right', false, 11); });
      ctx.setLineDash([4, 3]); ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(bx0, BY(1)); ctx.lineTo(bx1, BY(1)); ctx.stroke(); ctx.setLineDash([]);
      var tot = Math.pow(10, st.ltc), mn = Gc / G0;
      var bw = (bx1 - bx0) / 5;
      [[tot, T.figMuted, '전체 번역'], [mn, T.figBlue, '주 ORF']].forEach(function (s, k) {
        var x = bx0 + bw * (0.8 + k * 2.2), y = BY(s[0]);
        ctx.fillStyle = s[1]; ctx.fillRect(x, Math.min(y, BY(1)), bw * 1.4, Math.abs(BY(1) - y));
        txt(s[2], x + bw * 0.7, by1 + 15, T.figInk, 'center', true, 12);
        txt('×' + f2(s[0]), x + bw * 0.7, Math.min(y, BY(1)) - 5, s[1], 'center', true, 12);
      });
      txt('평상시 = 1 (점선), 로그 눈금', bx0, by0 - 7, T.figInk, 'left', false, 11);
      // 읽기 값
      var pu4 = 1 - Math.exp(-a / l);
      rL.set(l.toFixed(0) + ' nt');
      rG.set(Gc.toFixed(Gc < 0.01 ? 4 : 3));
      rU.set(pu4.toFixed(3));
      rI.set('×' + f2(mn));
      rM.set(cnt.n ? (cnt.main / cnt.n).toFixed(3) + ' (' + cnt.n + ' 개)' : '–');
    }
    api.onResize(draw);
    draw();
  },
});
