/* 분자생물학 5 ⑫ 전사 폭발: 전신 모형의 길레스피 모의실험 — 한 세포의 켜짐·꺼짐과 mRNA 기록, 여러 세포의 분포와 푸아송 비교, 평균·파노 인자의 모의값과 이론값 */
(function () {
  var core = {
    rng: function (seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return (s + 0.5) / 4294967296; }; },
    theory: function (p) {
      var g = Math.LN2 / p.half, ks = p.kon + p.koff;
      return { g: g, mean: p.ktx / g * p.kon / ks, F: 1 + p.ktx * p.koff / (ks * (ks + g)), b: p.ktx / p.koff };
    },
    // 세포 하나를 시각 tEnd 까지 진행. cell = { t, on, m }. 기록 함수 rec(t, on, m) 은 상태가 바뀔 때마다 부름
    advance: function (cell, tEnd, p, g, R, rec, budget) {
      var n = 0;
      while (true) {
        var a0 = cell.on ? p.koff : p.kon, a1 = cell.on ? p.ktx : 0, a2 = g * cell.m, A = a0 + a1 + a2;
        var dt = -Math.log(R()) / A;
        if (cell.t + dt > tEnd) { cell.t = tEnd; return n; }
        cell.t += dt; n++;
        var u = R() * A;
        if (u < a0) cell.on = !cell.on; else if (u < a0 + a1) cell.m++; else cell.m--;
        if (rec) rec(cell.t, cell.on, cell.m);
        if (budget && n > budget) return n;
      }
    },
    // 근사 정상 분포에서 초기값: 상태는 p_on, mRNA 는 같은 평균·파노 인자의 음이항(감마–푸아송)
    poisson: function (lam, R) {
      if (lam < 30) { var L = Math.exp(-lam), k = 0, q = 1; do { k++; q *= R(); } while (q > L); return k - 1; }
      var z = Math.sqrt(-2 * Math.log(R())) * Math.cos(2 * Math.PI * R()); return Math.max(0, Math.round(lam + Math.sqrt(lam) * z));
    },
    gamma: function (k, R) {   // 마서글리아–창
      if (k < 1) return core.gamma(k + 1, R) * Math.pow(R(), 1 / k);
      var d = k - 1 / 3, c = 1 / Math.sqrt(9 * d);
      while (true) { var z = Math.sqrt(-2 * Math.log(R())) * Math.cos(2 * Math.PI * R()), v = Math.pow(1 + c * z, 3); if (v > 0 && Math.log(R()) < 0.5 * z * z + d - d * v + d * Math.log(v)) return d * v; }
    },
    init: function (cell, p, th, R) {
      cell.t = 0; cell.on = R() < p.kon / (p.kon + p.koff);
      var mu = th.mean, F = th.F;
      if (F > 1.0001) { var r = mu / (F - 1); cell.m = core.poisson(core.gamma(r, R) * (F - 1), R); } else cell.m = core.poisson(mu, R);
    },
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = core; return; }

  Sims.register('mj-telegraph-bursts', {
    title: '전신 모형 — 평균이 같아도 폭발 크기와 빈도가 분산을 바꾼다',
    caption: '유전자가 꺼짐(OFF)과 켜짐(ON)을 속도 상수 k_on, k_off 로 오가고, 켜져 있을 때만 k_tx 로 mRNA 를 만들며, mRNA 는 γ = ln2/반감기 로 분해된다. 세포마다 길레스피 알고리즘으로 정확한 확률 시간 경로를 만든다. ' +
      '위: 세포 1 의 유전자 상태(초록 띠가 ON)와 mRNA 수. 아래: 모든 세포에서 30 분마다 센 mRNA 수의 분포(막대)와 같은 평균의 푸아송 분포(점). 읽기 값의 이론값은 본문 식 ⟨m⟩ = (k_tx/γ)·k_on/(k_on + k_off), F = 1 + k_tx k_off/[(k_on + k_off)(k_on + k_off + γ)] 이고, 전사 폭발 크기 b = k_tx/k_off(한 번 켜질 때 만드는 mRNA 수, 분자생물학 4 의 번역 폭발과 다름)와 폭발 빈도 k_on 도 보인다. ' +
      '[빈도 ½ · 크기 ×2] 단추는 평균이 그대로 되도록 k_tx 를 다시 맞춘다. 표본이 적을 때(세포 수가 작거나 시간이 짧을 때)는 모의값이 이론값에서 흔들린다. 세포 크기·세포 주기에 따른 차이는 넣지 않았다.',
    init: function (api) {
      var st = { kon: 0.02, koff: 0.5, ktx: 3, half: 60, cells: 200 };   // 첫 화면이 예제 15·문제 13 의 답(b, k_on)이 되지 않게 고른 값
      var R = core.rng(7), cells = [], tg = 0, burn = 0, trace = [], counts = [], nS = 0, sum = 0, sum2 = 0, nextS = 0, SAMP = 30, WIN = 600, SPEED = 30;
      function th() { return core.theory(st); }
      function reset() {
        var T = th(); cells = []; tg = 0; trace = []; counts = []; nS = 0; sum = 0; sum2 = 0;
        for (var i = 0; i < st.cells; i++) { var c = {}; core.init(c, st, T, R); cells.push(c); }
        burn = 1.5 / T.g + 3 / (st.kon + st.koff); nextS = burn;
        trace.push([0, cells[0].on, cells[0].m]);
        var cost = st.cells * burn * (st.kon + st.koff + st.ktx + 2 * T.g * T.mean);
        if (cost < 3e6) advanceTo(burn);
      }
      function stepTo(t1) {
        var g = th().g;
        for (var i = 0; i < cells.length; i++) {
          if (i === 0) core.advance(cells[0], t1, st, g, R, function (t, on, m) { trace.push([t, on, m]); });
          else core.advance(cells[i], t1, st, g, R);
        }
        tg = t1;
        while (trace.length > 2 && trace[1][0] < tg - WIN) trace.shift();
      }
      function advanceTo(t1) {
        while (nextS <= t1) {
          stepTo(nextS);
          for (var i = 0; i < cells.length; i++) { var m = cells[i].m; counts[m] = (counts[m] || 0) + 1; nS++; sum += m; sum2 += m * m; }
          nextS += SAMP;
        }
        stepTo(t1);
      }
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.62; }, label: '한 세포의 유전자 상태와 mRNA 수 시간 기록, 여러 세포의 mRNA 수 분포와 푸아송 분포' });
      var ctx = cv.ctx;
      var rMe = api.readout('평균 ⟨m⟩ 모의/이론  '), rVa = api.readout('분산 모의  '), rF = api.readout('파노 인자 F 모의/이론  '), rB = api.readout('전사 폭발 크기 b = k_tx/k_off  '), rK = api.readout('폭발 빈도 k_on  '), rN = api.readout('표본(세포 × 시각)  ');
      function lg(id, label, lo, hi, key, unit) {
        return api.slider({ id: 'mj-telegraph-bursts-' + id, label: label, min: Math.log10(lo), max: Math.log10(hi), value: Math.log10(st[key]),
          format: function (v) { var x = Math.pow(10, v); return (x < 0.1 ? x.toFixed(4) : x < 10 ? x.toFixed(3) : x.toFixed(1)) + unit; },
          onInput: function (v) { st[key] = Math.pow(10, v); reset(); draw(); } });
      }
      var g1 = api.group();
      var sOn = lg('kon', 'k_on', 0.01, 2, 'kon', ' min⁻¹'); g1.appendChild(sOn.input.parentNode);
      var sOff = lg('koff', 'k_off', 0.01, 2, 'koff', ' min⁻¹'); g1.appendChild(sOff.input.parentNode);
      var sTx = lg('ktx', 'k_tx', 0.1, 20, 'ktx', ' min⁻¹'); g1.appendChild(sTx.input.parentNode);
      var g2 = api.group();
      var sH = api.slider({ parent: g2, id: 'mj-telegraph-bursts-half', label: 'mRNA 반감기', min: 10, max: 240, step: 1, value: st.half, format: function (v) { return v + ' min'; }, onInput: function (v) { st.half = v; reset(); draw(); } });
      var sC = api.slider({ parent: g2, id: 'mj-telegraph-bursts-cells', label: '세포 수', min: 1, max: 500, step: 1, value: st.cells, format: function (v) { return v + '개'; }, onInput: function (v) { st.cells = v; reset(); draw(); } });
      var g3 = api.group();
      function setAll(kon, koff, ktx) {
        sOn.set(Math.log10(kon)); sOff.set(Math.log10(koff)); sTx.set(Math.log10(ktx));
        st.kon = kon; st.koff = koff; st.ktx = ktx; reset(); draw();
      }
      var note = api.readout(''); note.set('');
      function swap(fk) {
        var pOld = st.kon / (st.kon + st.koff), kon = st.kon * fk, pNew = kon / (kon + st.koff), ktx = st.ktx * pOld / pNew;
        if (kon < 0.01 || kon > 2 || ktx < 0.1 || ktx > 20) { note.set('범위를 벗어나 바꾸지 않았다'); return; }
        note.set(''); setAll(kon, st.koff, ktx);
      }
      api.button('빈도 ½ · 크기 ×2 (평균 유지)', function () { swap(0.5); }, { parent: g3 });
      api.button('빈도 ×2 · 크기 ½ (평균 유지)', function () { swap(2); }, { parent: g3 });
      api.button('활동 A 조합 1', function () { sH.set(60); st.half = 60; setAll(0.0347, 1, 4); }, { parent: g3 });
      api.button('조합 2', function () { sH.set(60); st.half = 60; setAll(0.0173, 1, 8); }, { parent: g3 });
      api.button('조합 3', function () { sH.set(60); st.half = 60; setAll(0.5, 0.5, 0.277); }, { parent: g3 });
      var bPlay = api.button('멈춤', function () { if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; } else { loop.play(); bPlay.textContent = '멈춤'; } }, { parent: g3, primary: true });
      api.button('2000 분 진행', function () { advanceTo(tg + 2000); draw(); }, { parent: g3 });

      function fmt(v, d) { return isFinite(v) ? v.toFixed(d) : '–'; }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, TH = th();
        ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, h);
        ctx.font = '12px ' + T.fontBody;
        // 위: 시간 기록
        var x0 = 46, x1 = w - 12, y0 = 22, y1 = narrow ? h * 0.42 : h * 0.44;
        ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('세포 1: 유전자 상태(초록 = ON)와 mRNA 수', 8, 15); ctx.font = '12px ' + T.fontBody;
        ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.strokeStyle = T.figLine; ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0, y1 - y0);
        var tA = Math.max(0, tg - WIN), tB = Math.max(WIN, tg);
        function X(t) { return x0 + (t - (tB - WIN)) / WIN * (x1 - x0); }
        var mmax = 4; for (var i = 0; i < trace.length; i++) mmax = Math.max(mmax, trace[i][2]);
        mmax = Math.ceil(mmax * 1.15);
        var band = 10, yb = y1 - band;
        function Y(m) { return yb - 4 - m / mmax * (yb - 4 - y0 - 6); }
        // ON 띠
        ctx.fillStyle = T.figGreen;
        for (var k = 0; k < trace.length; k++) {
          var ta = Math.max(trace[k][0], tB - WIN), tb = k + 1 < trace.length ? trace[k + 1][0] : tg;
          if (trace[k][1] && tb > ta) ctx.fillRect(X(ta), yb, Math.max(1, X(tb) - X(ta)), band);
        }
        ctx.beginPath(); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.6;
        for (var k2 = 0; k2 < trace.length; k2++) {
          var ta2 = Math.max(trace[k2][0], tB - WIN), tb2 = k2 + 1 < trace.length ? trace[k2 + 1][0] : tg, yy = Y(trace[k2][2]);
          if (k2 === 0) ctx.moveTo(X(ta2), yy); else ctx.lineTo(X(ta2), yy);
          ctx.lineTo(X(Math.max(tb2, ta2)), yy);
        }
        ctx.stroke(); ctx.lineWidth = 1;
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
        [0, Math.round(mmax / 2), mmax].forEach(function (v) { ctx.fillText(String(v), x0 - 4, Y(v) + 4); });
        ctx.textAlign = 'center';
        for (var tt = Math.ceil((tB - WIN) / 100) * 100; tt <= tB; tt += 100) ctx.fillText(String(tt), X(tt), y1 + 14);
        ctx.textAlign = 'right'; ctx.fillText('시간(min)', x1, y1 + 28);
        // 아래: 분포
        var hx0 = 46, hx1 = w - 12, hy0 = y1 + 56, hy1 = h - 34;
        ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('세포당 mRNA 수의 분포 (막대: 모의, 점: 같은 평균의 푸아송)', 8, hy0 - 8); ctx.font = '12px ' + T.fontBody;
        ctx.fillStyle = T.figPanel; ctx.fillRect(hx0, hy0, hx1 - hx0, hy1 - hy0); ctx.strokeStyle = T.figLine; ctx.strokeRect(hx0 + 0.5, hy0 + 0.5, hx1 - hx0, hy1 - hy0);
        var mean = nS ? sum / nS : NaN, vari = nS > 1 ? (sum2 - nS * mean * mean) / (nS - 1) : NaN;
        var ref = isFinite(mean) ? mean : TH.mean, sd = Math.sqrt(Math.max(isFinite(vari) ? vari : TH.mean * TH.F, 1));
        var xmax = Math.max(10, Math.ceil(ref + 4 * sd));
        var pmax = 0, nb = Math.min(xmax + 1, 80), bw = Math.ceil((xmax + 1) / nb);
        var bins = [];
        for (var b = 0; b * bw <= xmax; b++) { var c = 0; for (var q = b * bw; q < (b + 1) * bw; q++) c += counts[q] || 0; bins.push(nS ? c / nS / bw : 0); }
        var pois = [], lam = ref;
        for (var q2 = 0, lf = 0; q2 <= xmax; q2++) { if (q2 > 1) lf += Math.log(q2); pois.push(Math.exp(-lam + q2 * Math.log(Math.max(lam, 1e-9)) - lf)); }
        bins.forEach(function (v) { pmax = Math.max(pmax, v); }); pois.forEach(function (v) { pmax = Math.max(pmax, v); });
        pmax *= 1.1;
        function HX(m) { return hx0 + m / (xmax + 1) * (hx1 - hx0); } function HY(p) { return hy1 - p / pmax * (hy1 - hy0 - 4); }
        ctx.fillStyle = T.figSoftRed; ctx.strokeStyle = T.figRed;
        bins.forEach(function (v, b2) { if (v > 0) { ctx.fillRect(HX(b2 * bw) + 0.5, HY(v), HX(bw) - hx0 - 1, hy1 - HY(v)); ctx.strokeRect(HX(b2 * bw) + 0.5, HY(v) + 0.5, HX(bw) - hx0 - 1, hy1 - HY(v)); } });
        ctx.fillStyle = T.figBlue;
        var stepP = Math.max(1, Math.round(xmax / 60));
        for (var q3 = 0; q3 <= xmax; q3 += stepP) { ctx.beginPath(); ctx.arc(HX(q3 + 0.5), HY(pois[q3]), 2.6, 0, 2 * Math.PI); ctx.fill(); }
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
        var tick = xmax > 200 ? 100 : xmax > 80 ? 20 : xmax > 30 ? 10 : 5;
        for (var tk = 0; tk <= xmax; tk += tick) ctx.fillText(String(tk), HX(tk + 0.5), hy1 + 14);
        ctx.fillText('mRNA 수', (hx0 + hx1) / 2, hy1 + 28);
        if (!nS) { ctx.fillStyle = T.figMuted; ctx.fillText('정상 상태에 이르면 표본을 모읍니다(재생 또는 2000 분 진행)', (hx0 + hx1) / 2, (hy0 + hy1) / 2); }
        rMe.set(fmt(mean, 2) + ' / ' + TH.mean.toFixed(2));
        rVa.set(fmt(vari, 1));
        rF.set(fmt(vari / mean, 2) + ' / ' + TH.F.toFixed(2));
        rB.set(TH.b.toFixed(2) + '개');
        rK.set(st.kon.toFixed(4) + ' min⁻¹ (평균 간격 ' + (1 / st.kon).toFixed(1) + ' min)');
        rN.set(String(nS));
      }
      var loop = api.loop(function (dt) { if (dt <= 0) return; advanceTo(tg + dt * SPEED); draw(); });
      reset();
      if (api.reduced) { advanceTo(burn + 2000); bPlay.textContent = '재생'; }
      api.onResize(draw); api.onTheme(draw);
      draw();
    },
  });
})();
