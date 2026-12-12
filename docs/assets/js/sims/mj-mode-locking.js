/* 광학 6 레이저와 현대 광학: 방식 잠금 탐색기 — N 개 세로 방식의 위상(같음·무작위·처프)과 진폭 포락선에 따른 세기 I(t) */
(function () {
  // 진폭 a_q, 위상 φ_q 인 N 개 방식의 세기 I(t) = |Σ a_q e^{-i(qΔω t) + iφ_q}|², Σ a_q² = N 으로 맞춘다.
  function amps(N, env) {
    var a = [], s = 0, q;
    for (q = 0; q < N; q++) {
      var v = 1;
      if (env === 'gauss' && N > 1) { var c = (q - (N - 1) / 2) / ((N - 1) / 2); v = Math.exp(-2 * Math.log(2) * c * c); }   // 가장자리 방식 = 세기 1/4
      a.push(v); s += v * v;
    }
    var k = Math.sqrt(N / s);
    return a.map(function (v) { return v * k; });
  }
  function phases(N, kind, seed, chirp) {
    var p = [], q, rnd = mulberry(seed);
    for (q = 0; q < N; q++) {
      var c = q - (N - 1) / 2;
      p.push(kind === 'random' ? 2 * Math.PI * rnd() : chirp * c * c);
    }
    return p;
  }
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  // t 는 왕복 시간 T_R 단위, 0 ~ 2
  function intensity(a, p, M) {
    var N = a.length, I = new Float64Array(M + 1), k, q;
    for (k = 0; k <= M; k++) {
      var t = 2 * k / M, re = 0, im = 0;
      for (q = 0; q < N; q++) { var ph = -2 * Math.PI * q * t + p[q]; re += a[q] * Math.cos(ph); im += a[q] * Math.sin(ph); }
      I[k] = re * re + im * im;
    }
    return I;
  }
  function stats(I, N) {
    var M = I.length - 1, mx = 0, im = 0, s = 0, k;
    for (k = 0; k < M; k++) { s += I[k]; if (I[k] > mx) { mx = I[k]; im = k; } }
    var mean = s / M, half = mx / 2, l = im, r = im;
    while (I[(l - 1 + M) % M] >= half && im - l < M) l--;
    while (I[(r + 1) % M] >= half && r - im < M) r++;
    var fl = (half - I[(l - 1 + M) % M]) / (I[(l + M) % M] - I[(l - 1 + M) % M]);
    var fr = (I[r % M] - half) / (I[r % M] - I[(r + 1) % M]);
    var width = (r - l + 1 - fl + fr) * 2 / M;   // T_R 단위: 왼쪽 교차 (l−1)+fl, 오른쪽 교차 r+fr
    return { peak: mx, mean: mean, fwhm: width, tpk: 2 * im / M };
  }
  var core = { amps: amps, phases: phases, intensity: intensity, stats: stats };

  Sims.register('mj-mode-locking', {
    _core: core,
    title: '방식 잠금 탐색기 — 세로 방식들의 위상을 맞추면',
    caption: '위 그래프는 간격 Δν_FSR 로 늘어선 세로 방식들의 진폭(막대 높이)과 위상(막대 색), 아래 그래프는 두 왕복 시간 동안의 세기 I(t) 이다. 위상을 ‘무작위’에서 ‘모두 같음’으로 바꾸어 보고, 방식 수 N 과 처프(위상이 방식 번호의 제곱으로 늘어남)를 바꾸며 아래 세 숫자를 읽어 보자. ' +
      '위상이 같으면 T_R 마다 펄스가 서고, 첨두는 N² 에, 너비는 1/N 에 비례하며, 시간 평균은 위상과 상관없이 늘 N 이다(디딤돌 3). ' +
      '모형: 방식의 진폭은 평평하거나 가우스 꼴(가장자리 세기 1/4)이고, 어느 경우든 Σ a_q² = N 으로 맞추었다. 세기의 단위는 방식 하나의 세기 E₀² 이다.',
    init: function (api) {
      var st = { N: 12, kind: 'random', chirp: 0, env: 'flat', seed: 7 };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.2 : 0.62; }, label: '세로 방식 스펙트럼과 시간 영역 세기' });
      var ctx = cv.ctx;
      var g1 = api.group();
      var kinds = [['same', '위상 모두 같음'], ['random', '위상 무작위'], ['chirp', '처프(2차 위상)']];
      var kb = kinds.map(function (k) { return api.button(k[1], function () { st.kind = k[0]; if (k[0] === 'chirp' && st.chirp === 0) { st.chirp = 0.05; sC.set(0.05); } sync(); draw(); }, { toggle: true, pressed: st.kind === k[0], parent: g1 }); });
      api.button('무작위 위상 새로 뽑기', function () { st.seed = (st.seed * 1103515245 + 12345) % 2147483647; st.kind = 'random'; sync(); draw(); }, { parent: g1 });
      var g2 = api.group();
      var eb = [['flat', '진폭 평평'], ['gauss', '진폭 가우스']].map(function (k) { return api.button(k[1], function () { st.env = k[0]; sync(); draw(); }, { toggle: true, pressed: st.env === k[0], parent: g2 }); });
      api.slider({ id: 'mj-mode-locking-n', label: '세로 방식 수 N', min: 1, max: 60, step: 1, value: st.N, format: function (v) { return String(v); }, onInput: function (v) { st.N = Math.round(v); draw(); } });
      var sC = api.slider({ id: 'mj-mode-locking-chirp', label: '처프 크기 b (φ_q = b·q², rad)', min: 0, max: 0.3, step: 0.005, value: st.chirp, format: function (v) { return (+v).toFixed(3); }, onInput: function (v) { st.chirp = +v; if (st.kind !== 'chirp') { st.kind = 'chirp'; sync(); } draw(); } });
      var rP = api.readout('첨두 세기 ÷ N²'), rW = api.readout('가장 높은 봉우리의 반치 전폭 × N/T_R'), rM = api.readout('시간 평균 ÷ N');
      function sync() {
        kb.forEach(function (b, i) { b.setAttribute('aria-pressed', kinds[i][0] === st.kind ? 'true' : 'false'); });
        eb.forEach(function (b, i) { b.setAttribute('aria-pressed', (i ? 'gauss' : 'flat') === st.env ? 'true' : 'false'); });
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, N = st.N;
        ctx.clearRect(0, 0, w, h);
        var a = amps(N, st.env), p = phases(N, st.kind === 'same' ? 'chirp' : st.kind, st.seed, st.kind === 'chirp' ? st.chirp : 0);
        var M = Math.max(2400, N * 80), I = intensity(a, p, M), S = stats(I, N);
        var top = { x: 46, y: 26, w: w - 60, h: h * 0.27 };
        var bot = { x: 46, y: top.y + top.h + 66, w: w - 60, h: h - top.h - 66 - 26 - 36 };
        // 스펙트럼
        var amax = 0; a.forEach(function (v) { if (v > amax) amax = v; });
        amax = Math.max(amax, 1.6);
        var slot = top.w / 61, bw = Math.max(2, Math.min(12, slot * 0.7));
        var cx0 = top.x + top.w / 2;
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(top.x, top.y + top.h); ctx.lineTo(top.x + top.w, top.y + top.h); ctx.stroke();
        for (var q = 0; q < N; q++) {
          var xq = cx0 + (q - (N - 1) / 2) * slot, hq = a[q] / amax * top.h;
          var ph = ((p[q] % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
          ctx.fillStyle = 'hsl(' + Math.round(ph / (2 * Math.PI) * 360) + ',' + (T.dark ? '70%,62%' : '70%,45%') + ')';
          ctx.fillRect(xq - bw / 2, top.y + top.h - hq, bw, hq);
        }
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
        ctx.fillText('스펙트럼: 진폭 a_q (막대), 위상 φ_q (색)', top.x, top.y - 10);
        ctx.textAlign = 'right'; ctx.fillText('진동수 →  (막대 간격 Δν_FSR)', top.x + top.w, top.y + top.h + 16);
        // 위상 색 범례
        var lgx = top.x, lgy = top.y + top.h + 8, lgw = Math.min(130, top.w * 0.3);
        for (var i = 0; i < lgw; i++) { ctx.fillStyle = 'hsl(' + Math.round(i / lgw * 360) + ',' + (T.dark ? '70%,62%' : '70%,45%') + ')'; ctx.fillRect(lgx + i, lgy, 1.2, 8); }
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('0', lgx, lgy + 20); ctx.textAlign = 'right'; ctx.fillText('2π', lgx + lgw, lgy + 20);
        // 시간 영역
        var ymax = Math.max(S.peak * 1.08, 2.5 * N, 4);
        var X = function (t) { return bot.x + t / 2 * bot.w; }, Y = function (v) { return bot.y + bot.h - v / ymax * bot.h; };
        ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(bot.x, bot.y); ctx.lineTo(bot.x, bot.y + bot.h); ctx.lineTo(bot.x + bot.w, bot.y + bot.h); ctx.stroke();
        ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        [[0, '0'], [0.5, '0.5'], [1, 'T_R'], [1.5, '1.5'], [2, '2T_R']].forEach(function (k) { ctx.fillText(k[1], X(k[0]), bot.y + bot.h + 14); });
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText('시간 t', bot.x + bot.w, bot.y + bot.h + 30);
        ctx.textAlign = 'left'; ctx.fillText('세기 I(t) (단위 E₀²)', bot.x, bot.y - 10);
        // 기준선: 평균 N, N²
        ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figGreen; ctx.beginPath(); ctx.moveTo(bot.x, Y(N)); ctx.lineTo(bot.x + bot.w, Y(N)); ctx.stroke();
        if (N * N <= ymax) { ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(bot.x, Y(N * N)); ctx.lineTo(bot.x + bot.w, Y(N * N)); ctx.stroke(); }
        ctx.setLineDash([]);
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillStyle = T.figGreen; ctx.fillText('N = ' + N, bot.x - 4, Y(N) + 4);
        if (N * N <= ymax && N > 2) { ctx.fillStyle = T.figMuted; ctx.fillText('N² = ' + N * N, bot.x - 4, Y(N * N) + 4); }
        ctx.strokeStyle = T.figAccent; ctx.lineWidth = 1.8; ctx.beginPath();
        for (var k = 0; k <= M; k++) { var xx = X(2 * k / M), yy = Y(I[k]); if (k) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); }
        ctx.stroke(); ctx.lineWidth = 1;
        rP.set((S.peak / (N * N)).toFixed(3) + '  (첨두 ' + S.peak.toFixed(1) + ')');
        rW.set(N > 1 && S.fwhm < 1.5 ? (S.fwhm * N).toFixed(3) : '— (봉우리 없음)');
        rM.set((S.mean / N).toFixed(3));
      }
      api.onResize(draw);
      sync(); draw();
    },
  });
})();
