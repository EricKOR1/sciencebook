/* 세포생물학 6 미세 소관: 동적 불안정성의 두 상태 모형 — 중심체에서 뻗는 미세 소관, 한 개의 길이–시간 기록, 정상 상태 길이 분포와 exp(−L/L̄) */
Sims.register('mj-mt-dynamic-instability', {
  title: '동적 불안정성의 두 상태 모형 — 미세 소관 무리와 길이 분포',
  caption: 'v_g, v_s, f_cat, f_res를 바꾸어 보자. 왼쪽은 중심체에서 뻗은 미세 소관들(초록: 성장, 빨강: 수축), 오른쪽 위는 그중 한 개(굵은 선)의 길이–시간 기록, 오른쪽 아래는 모든 미세 소관의 길이를 0.1분마다 모은 히스토그램과 이론 곡선 p(L) = e^(−L/L̄)/L̄이다. ' +
    '표류 속도 J = (v_g f_res − v_s f_cat)/(f_cat + f_res)가 0 이상이면 정상 상태 분포가 없어 이론 곡선을 숨기며, \'세포 벽\'을 켜면 미세 소관이 벽에 쌓인다. ' +
    '가정: 두 상태의 속도는 일정, 전환은 일정한 확률(0.005분 간격으로 계산), 자유 튜불린 소모 무시, 길이가 0이 되면 곧바로 새로 자람. 벽에 닿은 끝은 벽에 머문 채 성장 상태로 있다가 f_cat로 파국을 맞는다. 화면 1초가 모형의 1분이다.',
  init: function (api) {
    var P = { vg: 7, vs: 20, fc: 0.5, fr: 0.4, N: 50, R: 30, wall: false };
    var mts = [], t = 0, hist = [], nSamp = 0, sumL = 0, nextSamp = 0, trace = [], warm = 0;
    var DT = 0.005, LMAX = 60, NB = 30;
    function lbar() { var den = P.vs * P.fc - P.vg * P.fr; return den > 0 ? P.vg * P.vs / den : Infinity; }
    function J() { return (P.vg * P.fr - P.vs * P.fc) / (P.fc + P.fr); }
    function range() { return P.wall ? P.R * 1.08 : LMAX; }
    function seed(n) { var s = n * 9301 + 49297; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
    var rnd = Math.random;
    function makeMts() {
      var r = seed(7);
      mts = [];
      for (var i = 0; i < P.N; i++) mts.push({ th: 2 * Math.PI * (i + 0.5 * r()) / P.N, L: r() * Math.min(20, lbar() === Infinity ? 20 : lbar()), g: r() < 0.6 });
    }
    function resetHist() { hist = []; for (var i = 0; i < NB; i++) hist.push(0); nSamp = 0; sumL = 0; warm = 3; }
    function step(dt) {
      var pc = 1 - Math.exp(-P.fc * dt), pr = 1 - Math.exp(-P.fr * dt);
      for (var i = 0; i < mts.length; i++) {
        var m = mts[i];
        if (m.g) {
          m.L += P.vg * dt;
          if (P.wall && m.L > P.R) m.L = P.R;
          if (rnd() < pc) m.g = false;
        } else {
          m.L -= P.vs * dt;
          if (m.L <= 0) { m.L = 0; m.g = true; }
          else if (rnd() < pr) m.g = true;
        }
      }
      t += dt;
      if (t >= nextSamp) {
        nextSamp = t + 0.1;
        if (warm > 0) warm -= 0.1;
        else {
          var bw = range() / NB;
          for (var k = 0; k < mts.length; k++) {
            var b = Math.floor(mts[k].L / bw);
            if (b < NB) hist[b] += 1; nSamp++;  // 범위를 넘는 길이는 막대에 넣지 않되 정규화에는 센다
            sumL += mts[k].L;
          }
        }
        trace.push([t, mts.length ? mts[0].L : 0]);
        while (trace.length && trace[0][0] < t - 30) trace.shift();
      }
    }
    function advance(min) { var n = Math.round(min / DT); for (var i = 0; i < n; i++) step(DT); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.56; }, label: '중심체에서 뻗은 미세 소관, 한 미세 소관의 길이–시간 기록, 길이 히스토그램과 이론 곡선' });
    var ctx = cv.ctx;
    var rJ = api.readout('J'), rL = api.readout('L̄ (이론)'), rM = api.readout('모의 평균 길이'), rG = api.readout('성장 중인 비율');
    function f2(v) { return (+v).toFixed(2); }
    var s = {};
    s.vg = api.slider({ id: 'mj-mt-dynamic-instability-vg', label: 'v_g', min: 1, max: 20, step: 0.5, value: P.vg, format: function (v) { return v.toFixed(1) + ' µm/min'; }, onInput: function (v) { P.vg = v; changed(); } });
    s.vs = api.slider({ id: 'mj-mt-dynamic-instability-vs', label: 'v_s', min: 5, max: 40, step: 0.5, value: P.vs, format: function (v) { return v.toFixed(1) + ' µm/min'; }, onInput: function (v) { P.vs = v; changed(); } });
    s.fc = api.slider({ id: 'mj-mt-dynamic-instability-fc', label: 'f_cat', min: 0.05, max: 3, step: 0.05, value: P.fc, format: function (v) { return f2(v) + ' min⁻¹'; }, onInput: function (v) { P.fc = v; changed(); } });
    s.fr = api.slider({ id: 'mj-mt-dynamic-instability-fr', label: 'f_res', min: 0, max: 3, step: 0.05, value: P.fr, format: function (v) { return f2(v) + ' min⁻¹'; }, onInput: function (v) { P.fr = v; changed(); } });
    s.N = api.slider({ id: 'mj-mt-dynamic-instability-n', label: '미세 소관 수', min: 1, max: 200, step: 1, value: P.N, format: function (v) { return String(v); }, onInput: function (v) { P.N = v; makeMts(); resetHist(); draw(); } });
    s.R = api.slider({ id: 'mj-mt-dynamic-instability-r', label: '세포 반지름(벽)', min: 10, max: 60, step: 1, value: P.R, format: function (v) { return v + ' µm'; }, onInput: function (v) { P.R = v; if (P.wall) { mts.forEach(function (m) { if (m.L > P.R) m.L = P.R; }); resetHist(); } draw(); } });
    var g1 = api.group();
    var playBtn = api.button('재생', function () { if (loop.wanted) { loop.pause(); playBtn.textContent = '재생'; } else { loop.play(); playBtn.textContent = '멈춤'; } }, { primary: true, parent: g1 });
    var wallBtn = api.button('세포 벽', function (b) { P.wall = !P.wall; b.setAttribute('aria-pressed', P.wall ? 'true' : 'false'); if (P.wall) mts.forEach(function (m) { if (m.L > P.R) m.L = P.R; }); resetHist(); draw(); }, { toggle: true, parent: g1 });
    api.button('100분 건너뛰기', function () { advance(100); draw(); }, { parent: g1 });
    var g2 = api.group();
    function preset(vg, vs, fc, fr) { s.vg.set(vg); s.vs.set(vs); s.fc.set(fc); s.fr.set(fr); P.vg = vg; P.vs = vs; P.fc = fc; P.fr = fr; makeMts(); resetHist(); advance(20); draw(); }
    api.button('예제 3 간기', function () { preset(7, 20, 0.5, 0.4); }, { parent: g2 });
    api.button('예제 3 분열기', function () { preset(7, 20, 2.0, 0.4); }, { parent: g2 });
    api.button('예제 3 (3)', function () { preset(7, 20, 0.5, 1.2); }, { parent: g2 });
    function changed() { resetHist(); draw(); }

    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      advance(Math.min(dt, 0.1));
      draw();
    });

    function frame(T, x, y, w, h, title) {
      ctx.fillStyle = T.figPanel; ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h);
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, x, y - 6);
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var cell, tr, hs;
      if (narrow) {
        var cs = Math.min(w, h * 0.5);
        cell = { x: (w - cs) / 2, y: 0, s: cs };
        tr = { x: 44, y: cs + 26, w: w - 54, h: (h - cs) * 0.38 };
        hs = { x: 44, y: tr.y + tr.h + 52, w: w - 54, h: h - (tr.y + tr.h + 52) - 34 };
      } else {
        var cs2 = h;
        cell = { x: 0, y: 0, s: cs2 };
        tr = { x: cs2 + 50, y: 22, w: w - cs2 - 60, h: h * 0.34 };
        hs = { x: cs2 + 50, y: tr.y + tr.h + 52, w: w - cs2 - 60, h: h - (tr.y + tr.h + 52) - 34 };
      }
      // 1) 세포 그림
      var cx = cell.x + cell.s / 2, cy = cell.y + cell.s / 2, rad = cell.s / 2 - 14, rg = range(), k = rad / rg;
      ctx.fillStyle = T.figPaper; ctx.fillRect(cell.x, cell.y, cell.s, cell.s);
      if (P.wall) { ctx.beginPath(); ctx.arc(cx, cy, P.R * k, 0, 7); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 3; ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 7); ctx.strokeStyle = T.figLine; ctx.setLineDash([4, 5]); ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]); }
      ctx.lineCap = 'round';
      for (var i = mts.length - 1; i >= 0; i--) {
        var m = mts[i], Ld = Math.min(m.L, rg), ex = cx + Math.cos(m.th) * Ld * k, ey = cy + Math.sin(m.th) * Ld * k;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey);
        ctx.strokeStyle = m.g ? T.figGreen : T.figRed; ctx.lineWidth = i === 0 ? 4 : (mts.length > 100 ? 1.2 : 2); ctx.globalAlpha = i === 0 ? 1 : 0.75; ctx.stroke(); ctx.globalAlpha = 1;
        if (m.L > rg) { ctx.beginPath(); ctx.arc(ex, ey, 3, 0, 7); ctx.fillStyle = T.figAmber; ctx.fill(); }
      }
      ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 7); ctx.fillStyle = T.figViolet; ctx.fill();
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText(P.wall ? '벽 반지름 ' + P.R + ' µm' : '점선 원 = ' + LMAX + ' µm (밖은 주황 점)', cell.x + 6, cell.y + cell.s - 8);
      ctx.fillText('t = ' + t.toFixed(0) + ' min', cell.x + 6, cell.y + 14);
      // 2) 길이–시간 기록
      var tmax = Math.max(t, 30), tmin = tmax - 30, lmaxT = rg;
      frame(T, tr.x, tr.y, tr.w, tr.h, '굵은 미세 소관 하나의 길이–시간 기록 (최근 30분)');
      ctx.save(); ctx.beginPath(); ctx.rect(tr.x, tr.y, tr.w, tr.h); ctx.clip();
      ctx.beginPath();
      trace.forEach(function (p, j) { var X = tr.x + (p[0] - tmin) / 30 * tr.w, Y = tr.y + tr.h - Math.min(p[1], lmaxT) / lmaxT * tr.h; if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText(Math.round(lmaxT) + ' µm', tr.x - 4, tr.y + 10); ctx.fillText('0', tr.x - 4, tr.y + tr.h);
      ctx.textAlign = 'center'; ctx.fillText('시간 (min)', tr.x + tr.w / 2, tr.y + tr.h + 14);
      // 3) 히스토그램
      var bw = rg / NB, Lb = lbar(), Jv = J();
      frame(T, hs.x, hs.y, hs.w, hs.h, '길이 분포: 막대 = 모의실험, 선 = e^(−L/L̄)/L̄');
      var dens = hist.map(function (c) { return nSamp ? c / nSamp / bw : 0; });
      var ymax = 0.02; dens.forEach(function (d) { if (d > ymax) ymax = d; });
      if (Jv < 0 && isFinite(Lb)) ymax = Math.max(ymax, 1 / Lb);
      ymax *= 1.1;
      for (var b = 0; b < NB; b++) {
        var X0 = hs.x + b / NB * hs.w, Hh = dens[b] / ymax * hs.h;
        ctx.fillStyle = T.figSoftBlue; ctx.fillRect(X0 + 0.5, hs.y + hs.h - Hh, hs.w / NB - 1, Hh);
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 0.8; ctx.strokeRect(X0 + 0.5, hs.y + hs.h - Hh, hs.w / NB - 1, Hh);
      }
      if (Jv < 0 && isFinite(Lb)) {
        ctx.beginPath();
        for (var q = 0; q <= 200; q++) { var L = rg * q / 200, X = hs.x + q / 200 * hs.w, Y = hs.y + hs.h - Math.exp(-L / Lb) / Lb / ymax * hs.h; if (q) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.2; ctx.stroke();
        if (P.wall) { ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('선: 벽이 없을 때의 이론', hs.x + hs.w - 6, hs.y + 14); }
      } else {
        ctx.font = '600 13px ' + T.fontBody; ctx.fillStyle = T.figRed; ctx.textAlign = 'center';
        ctx.fillText(P.wall ? 'J ≥ 0: 무한 성장 영역 — 벽에 쌓임' : 'J ≥ 0: 무한 성장 — 정상 상태 분포 없음', hs.x + hs.w / 2, hs.y + 20);
      }
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (var xt = 0; xt <= rg + 1e-9; xt += (rg > 40 ? 10 : 5)) ctx.fillText(String(xt), hs.x + xt / rg * hs.w, hs.y + hs.h + 13);
      ctx.fillText('L (µm)', hs.x + hs.w / 2, hs.y + hs.h + 27);
      // 읽기 값
      rJ.set(Jv.toFixed(2) + ' µm/min' + (Jv < 0 ? ' (유한 길이)' : ' (무한 성장)'));
      rL.set(isFinite(Lb) && Jv < 0 ? Lb.toFixed(1) + ' µm' : '∞');
      rM.set(nSamp ? (sumL / nSamp).toFixed(1) + ' µm' : '–');
      var ng = 0; mts.forEach(function (m) { if (m.g) ng++; });
      rG.set(mts.length ? Math.round(ng / mts.length * 100) + ' %' : '–');
    }
    makeMts(); resetHist(); advance(60);
    api.onResize(draw); api.onTheme(draw);
    draw();
    if (!api.reduced) { loop.play(); playBtn.textContent = '멈춤'; }
  },
});
