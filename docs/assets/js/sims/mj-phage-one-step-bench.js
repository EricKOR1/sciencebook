/* micro-5 ⑧ 파지 한 단계 증식 실험대: 흡착·희석·암흑기·잠복기·방출량·방출 산포를 정해 세 곡선을 그리고, 곡선에서 읽은 값을 설정값과 대조한다 */
Sims.register('mj-phage-one-step-bench', {
  title: '파지 한 단계 증식 실험대 — 잠복기와 방출량은 어떻게 읽히나',
  caption: '조건을 정하고 세 곡선(감염 중심 · 세포 내 입자 · 자유 파지)을 보자. 곡선에서 잠복기와 방출량을 눈으로 읽어 아래 두 슬라이더에 넣고 ‘읽은 값 판정’을 누르면 설정값과 대조해 준다. ' +
    '희석 배율을 1~10 배로 낮추면 자유 파지가 남은 숙주를 곧바로 다시 감염해 평탄기가 계단으로 바뀌고, 여러 주기가 겹치면 매끈해져 잠복기도 방출량도 읽을 수 없게 된다. 100 배로 희석해도 두 번째 주기쯤에는 다시 오르므로, 평탄기는 첫 주기 동안만 평탄하다. 방출 산포를 키우면 상승기가 완만해져 잠복기 추정이 흔들린다. ' +
    '모형의 단순화: 흡착 속도 상수는 k = 2.0×10⁻⁹ mL/분으로 고정했고, 세포 하나가 품는 감염성 입자는 암흑기 뒤 잠복기까지 일정한 속도로 선형으로 늘어난다고 보았다. 용해 시각은 평균이 잠복기인 정규 분포(음수는 자름)로 흩었고, 숙주의 생장·사멸과 용해 억제는 넣지 않았다. 감염 중심은 ‘아직 터지지 않은 감염 세포 + 자유 파지’로 센다.',
  init: function (api) {
    var ID = 'mj-phage-one-step-bench';
    var KADS = 2.0e-9;           // mL/분 (⑤의 측정값 수준)
    var TMAX = 120, DT = 0.25;   // 분
    var N = Math.round(TMAX / DT) + 1;
    var st = { moi: 0.05, ta: 5, dil: 100, E: 10, L: 30, B: 60, logB0: 8.3, sd: 0, readL: 20, readB: 100 };
    var sim = null, verdict = '';

    function erf(x) {                                   // Abramowitz–Stegun 7.1.26
      var s = x < 0 ? -1 : 1; x = Math.abs(x);
      var t = 1 / (1 + 0.3275911 * x);
      var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
      return s * y;
    }
    function cdf(x, mu, sd) {
      if (sd <= 0) return x >= mu ? 1 : 0;
      return 0.5 * (1 + erf((x - mu) / (sd * Math.SQRT2)));
    }

    // ── 모의: 시간 간격마다 감염 코호트를 쌓아 올린다 ──
    function run() {
      var B0 = Math.pow(10, st.logB0);
      var fads = 1 - Math.exp(-KADS * B0 * st.ta);          // 흡착 시간 동안 붙은 비율
      var meff = st.moi * fads;                              // 실제로 붙은 평균 입자 수
      var d = st.dil;
      var I0 = B0 * (1 - Math.exp(-meff)) / d;               // 감염 세포(감염 중심)
      var U = B0 * Math.exp(-meff) / d;                      // 남은 미감염 세포
      var P = st.moi * B0 * Math.exp(-KADS * B0 * st.ta) / d; // 붙지 않은 자유 파지
      var L = st.L, E = Math.min(st.E, st.L - 1), sd = st.sd;
      var beta = st.B / (L - E);
      var coh = new Float64Array(N), lys = new Float64Array(N);
      coh[0] = I0;
      var t = new Float64Array(N), cen = new Float64Array(N), intra = new Float64Array(N), free = new Float64Array(N);
      var uninf = new Float64Array(N);
      for (var j = 0; j < N; j++) {
        var tj = j * DT; t[j] = tj;
        // 이번 간격에 터진 양
        var rel = 0, unlysed = 0, inside = 0;
        for (var i = 0; i <= j; i++) {
          if (coh[i] === 0) continue;
          var age = (j - i) * DT;
          var c1 = cdf(age, L, sd), c0 = cdf(age - DT, L, sd);
          rel += coh[i] * (c1 - c0) * st.B;
          var left = coh[i] * (1 - c1);
          unlysed += left;
          inside += left * (age <= E ? 0 : Math.min(st.B, beta * (age - E)));
        }
        P += rel;
        // 2차 감염(희석이 모자라면 일어난다)
        var dI = KADS * U * P * DT;
        if (dI > U) dI = U;
        if (dI > P) dI = P;
        U -= dI; P -= dI;
        if (j + 1 < N) coh[j + 1] += dI;
        cen[j] = unlysed + P; intra[j] = inside + P; free[j] = P; uninf[j] = U;
        lys[j] = rel;
      }
      // 관측되는 방출량(평탄기 ÷ 처음 감염 중심)
      var plateau = cen[Math.min(N - 1, Math.round((L * 1.6 + 10) / DT))];
      var c0 = cen[0];                                       // 곡선이 t = 0 에서 보이는 값(감염 세포 + 붙지 않은 자유 파지)
      return { t: t, cen: cen, intra: intra, free: free, I0: c0, plateau: plateau, obsB: plateau / c0, meff: meff, fads: fads };
    }

    // ── 화면 ──
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.62; }, label: '감염 중심·세포 내 입자·자유 파지의 반로그 곡선과 다중 감염 비율 막대' });
    var ctx = cv.ctx;
    var rSet = api.readout('설정 ');
    var rObs = api.readout('곡선에서 보이는 방출량 ');
    var rJudge = api.readout('판정 ');

    function sup(e) { var s = '⁰¹²³⁴⁵⁶⁷⁸⁹', o = ''; String(e).split('').forEach(function (c) { o += c === '-' ? '⁻' : s[+c]; }); return o; }
    function sci(v) {
      if (!isFinite(v) || v <= 0) return '–';
      var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
      if (m >= 9.95) { m /= 10; e++; }
      return m.toFixed(1) + '×10' + sup(e);
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      ctx.textBaseline = 'alphabetic';
      var barH = 54, mL = narrow ? 58 : 66, mR = narrow ? 14 : 150, mT = 26, mB = barH + 56;
      var x0 = mL, y0 = mT, pw = w - mL - mR, ph = h - mT - mB;
      var lo = 3, hi = 11;                                  // 로그 눈금 범위
      function X(tt) { return x0 + pw * tt / TMAX; }
      function Y(v) { var l = Math.log10(Math.max(v, 1e-9)); l = Math.max(lo, Math.min(hi, l)); return y0 + ph - ph * (l - lo) / (hi - lo); }
      // 눈금
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.8; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.textAlign = 'right';
      for (var e = lo; e <= hi; e++) {
        var yy = Y(Math.pow(10, e));
        ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x0 + pw, yy); ctx.stroke();
        ctx.fillText('10' + sup(e), x0 - 6, yy + 4);
      }
      ctx.textAlign = 'center';
      for (var tt = 0; tt <= TMAX; tt += 20) {
        ctx.beginPath(); ctx.moveTo(X(tt), y0); ctx.lineTo(X(tt), y0 + ph); ctx.stroke();
        ctx.fillText(String(tt), X(tt), y0 + ph + 16);
      }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('감염 후 시간 (분)', x0 + pw / 2, y0 + ph + 34);
      ctx.save(); ctx.translate(narrow ? 14 : 18, y0 + ph / 2); ctx.rotate(-Math.PI / 2);
      ctx.fillText('PFU/mL (로그)', 0, 0); ctx.restore();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x0, y0, pw, ph);

      // 곡선
      function curve(arr, col, dash, wd) {
        ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, pw, ph); ctx.clip();
        ctx.strokeStyle = col; ctx.lineWidth = wd || 2.2; ctx.setLineDash(dash || []);
        ctx.beginPath();
        for (var j = 0; j < N; j++) { var xx = X(sim.t[j]), yy = Y(arr[j]); if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
        ctx.stroke(); ctx.setLineDash([]); ctx.restore();
      }
      curve(sim.intra, T.figViolet, [7, 4]);
      curve(sim.free, T.figGreen, [2, 4], 2.6);
      curve(sim.cen, T.figBlue, null, 2.6);
      // 설정한 잠복기·암흑기 표시
      ctx.setLineDash([4, 4]); ctx.lineWidth = 1;
      [[st.E, T.figViolet, '암흑기 E'], [st.L, T.figBlue, '잠복기 L']].forEach(function (q, i) {
        ctx.strokeStyle = q[1]; ctx.beginPath(); ctx.moveTo(X(q[0]), y0); ctx.lineTo(X(q[0]), y0 + ph); ctx.stroke();
        ctx.fillStyle = q[1]; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(q[2], X(q[0]) + 3, y0 + 14 + i * 14);
      });
      ctx.setLineDash([]);
      // 범례
      var lx = narrow ? x0 + pw * 0.44 : x0 + pw + 12, ly = narrow ? y0 + 18 : y0 + 10;   // 좁은 화면에서는 곡선이 없는 위쪽에 둔다
      if (narrow) { ctx.fillStyle = T.figPaper; ctx.globalAlpha = 0.88; ctx.fillRect(lx - 6, ly - 14, pw * 0.56 - 2, 60); ctx.globalAlpha = 1; }
      [['감염 중심', T.figBlue, []], ['세포 내 입자', T.figViolet, [7, 4]], ['자유 파지', T.figGreen, [2, 4]]].forEach(function (q, i) {
        ctx.strokeStyle = q[1]; ctx.lineWidth = 2.6; ctx.setLineDash(q[2]);
        ctx.beginPath(); ctx.moveTo(lx, ly + i * 20); ctx.lineTo(lx + 24, ly + i * 20); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(q[0], lx + 30, ly + i * 20 + 4);
      });
      if (!narrow) {
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
        ctx.fillText('처음 감염 중심', lx, ly + 86);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
        ctx.fillText(sci(sim.I0) + ' /mL', lx, ly + 102);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
        ctx.fillText('평탄기(또는 첫 계단)', lx, ly + 124);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
        ctx.fillText(sci(sim.plateau) + ' /mL', lx, ly + 140);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
        ctx.fillText('흡착 ' + Math.round(sim.fads * 100) + ' %', lx, ly + 162);
      }
      // 다중 감염 비율 막대
      var m = sim.meff, p0 = Math.exp(-m), p1 = m * Math.exp(-m);
      var inf = 1 - p0, single = inf > 0 ? p1 / inf : 0, multi = 1 - single;
      var by = h - barH + 6, bx = mL, bw = w - mL - 16;
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('감염된 세포의 구성 (푸아송, 붙은 평균 ' + m.toFixed(3) + ')', bx, by - 6);
      var segs = [[single, T.figBlue, '단일 감염 ' + (single * 100).toFixed(1) + ' %'], [multi, T.figRed, '다중 감염 ' + (multi * 100).toFixed(1) + ' %']];
      var cx2 = bx;
      segs.forEach(function (s) {
        var ww = bw * s[0];
        ctx.fillStyle = s[1]; ctx.globalAlpha = 0.75; ctx.fillRect(cx2, by, ww, 20); ctx.globalAlpha = 1;
        if (ww > 96) { ctx.fillStyle = T.figPaper; ctx.font = '11px ' + T.fontBody; ctx.fillText(s[2], cx2 + 6, by + 14); }
        cx2 += ww;
      });
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(bx, by, bw, 20);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.fillText('미감염 세포 ' + (p0 * 100).toFixed(1) + ' % (막대 밖)', bx, by + 36);
    }

    function refresh() {
      sim = run();
      rSet.set('잠복기 ' + st.L + '분 · 암흑기 ' + Math.min(st.E, st.L - 1) + '분 · 방출량 ' + st.B + ' · 희석 ' + st.dil + '배');
      rObs.set(sci(sim.plateau) + ' ÷ ' + sci(sim.I0) + ' = ' + (isFinite(sim.obsB) ? sim.obsB.toFixed(0) : '–'));
      draw();
    }
    function judge() {
      var dL = st.readL - st.L, dB = st.readB - sim.obsB;
      var okL = Math.abs(dL) <= Math.max(2, st.L * 0.1), okB = Math.abs(dB) / Math.max(1, sim.obsB) <= 0.2;
      verdict = '잠복기 ' + st.readL + '분 → 설정 ' + st.L + '분 (' + (okL ? '맞음' : (dL > 0 ? '길게 읽음' : '짧게 읽음')) + '), ' +
        '방출량 ' + st.readB + ' → 곡선값 ' + (isFinite(sim.obsB) ? sim.obsB.toFixed(0) : '–') + ' (' + (okB ? '맞음' : '벗어남') + ')';
      if (st.dil <= 10) verdict += ' · 희석이 모자라 2차 감염이 섞였다';
      rJudge.set(verdict);
    }

    api.slider({ id: ID + '-moi', label: 'MOI', min: -2, max: 0.7, step: 0.05, value: Math.log10(st.moi),
      format: function (v) { var m = Math.pow(10, v); return m < 1 ? m.toFixed(2) : m.toFixed(1); },
      onInput: function (v) { st.moi = Math.pow(10, v); refresh(); } });
    api.slider({ id: ID + '-ta', label: '흡착 시간', min: 1, max: 10, step: 1, value: st.ta,
      format: function (v) { return v + '분'; }, onInput: function (v) { st.ta = v; refresh(); } });
    api.slider({ id: ID + '-dil', label: '희석 배율', min: 0, max: 3, step: 1, value: 2,
      format: function (v) { return [1, 10, 100, 1000][v] + '배'; }, onInput: function (v) { st.dil = [1, 10, 100, 1000][v]; refresh(); } });
    api.slider({ id: ID + '-cell', label: '세포 농도', min: 6, max: 9, step: 0.1, value: st.logB0,
      format: function (v) { return sci(Math.pow(10, v)) + ' /mL'; }, onInput: function (v) { st.logB0 = v; refresh(); } });
    api.slider({ id: ID + '-e', label: '암흑기 E', min: 5, max: 40, step: 1, value: st.E,
      format: function (v) { return v + '분'; }, onInput: function (v) { st.E = v; refresh(); } });
    api.slider({ id: ID + '-l', label: '잠복기 L', min: 5, max: 40, step: 1, value: st.L,
      format: function (v) { return v + '분'; }, onInput: function (v) { st.L = v; refresh(); } });
    api.slider({ id: ID + '-b', label: '방출량 B', min: 10, max: 500, step: 10, value: st.B,
      format: function (v) { return v + '개'; }, onInput: function (v) { st.B = v; refresh(); } });
    api.slider({ id: ID + '-sd', label: '방출 시각 산포', min: 0, max: 10, step: 0.5, value: st.sd,
      format: function (v) { return v.toFixed(1) + '분'; }, onInput: function (v) { st.sd = v; refresh(); } });
    api.slider({ id: ID + '-rl', label: '곡선에서 읽은 잠복기', min: 5, max: 45, step: 1, value: st.readL,
      format: function (v) { return v + '분'; }, onInput: function (v) { st.readL = v; } });
    api.slider({ id: ID + '-rb', label: '곡선에서 읽은 방출량', min: 10, max: 600, step: 10, value: st.readB,
      format: function (v) { return v + '개'; }, onInput: function (v) { st.readB = v; } });
    var g = api.group();
    api.button('읽은 값 판정', judge, { primary: true, parent: g });
    api.button('조건 되돌리기', function () {
      st.moi = 0.05; st.ta = 5; st.dil = 100; st.E = 10; st.L = 30; st.B = 60; st.logB0 = 8.3; st.sd = 0;
      [['-moi', Math.log10(0.05)], ['-ta', 5], ['-dil', 2], ['-cell', 8.3], ['-e', 10], ['-l', 30], ['-b', 60], ['-sd', 0]].forEach(function (q) {
        var el = document.getElementById(ID + q[0]); if (el) { el.value = q[1]; el.dispatchEvent(new Event('input', { bubbles: true })); }
      });
      rJudge.set('–'); refresh();
    }, { parent: g });

    rJudge.set('–');
    api.onResize(draw);
    refresh();
  },
});
