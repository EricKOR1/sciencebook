/* cbio-9 ⑫ 움 줄기세포의 중립 부동(고리 위의 모란 과정).
   움마다 줄기세포 N 개가 고리로 놓인다. 한 사건에서 무작위로 한 세포가 밀려나고, 양옆 이웃 가운데 하나가 분열해 그 자리를 채운다.
   이웃이 표지 세포이면 고를 가중치를 1 + s 로 둔다(s = 0 이면 중립). 줄기세포 하나당 교체 속도 λ(하루당) → 움 하나의 사건 속도 λN. */
(function () {
  function makeCrypts(M, N, p0, rnd) {
    var cells = new Uint8Array(M * N), cnt = new Int32Array(M);
    // 정확히 round(p0·M) 개의 움을 골라 한 세포씩 표지한다(처음 표지 세포 총비율이 정확히 p0/N 이 되게)
    var idx = []; for (var c = 0; c < M; c++) idx.push(c);
    var K = Math.round(p0 * M);
    for (var k = 0; k < K; k++) {
      var j = k + ((rnd() * (M - k)) | 0), tmp = idx[k]; idx[k] = idx[j]; idx[j] = tmp;
      c = idx[k]; cells[c * N + ((rnd() * N) | 0)] = 1; cnt[c] = 1;
    }
    return { M: M, N: N, cells: cells, cnt: cnt, t: 0 };
  }
  function event(m, c, s, rnd) {   // 움 c 에서 사건 하나
    var N = m.N, k = m.cnt[c];
    if (k === 0 || k === N) return;  // 고정되면 더 바뀌지 않는다
    var b = c * N, i = (rnd() * N) | 0, l = (i + N - 1) % N, r = (i + 1) % N;
    var wl = m.cells[b + l] ? 1 + s : 1, wr = m.cells[b + r] ? 1 + s : 1;
    var v = rnd() * (wl + wr) < wl ? m.cells[b + l] : m.cells[b + r];
    if (v !== m.cells[b + i]) { m.cnt[c] += v ? 1 : -1; m.cells[b + i] = v; }
  }
  function advance(m, nEv, s, rnd) {   // 모든 움에 평균 nEv 개의 사건(정수 부분 + 확률)
    for (var c = 0; c < m.M; c++) {
      if (m.cnt[c] === 0 || m.cnt[c] === m.N) continue;   // 고정된 움은 더 바뀌지 않는다
      var n = Math.floor(nEv) + (rnd() < nEv % 1 ? 1 : 0);
      for (var e = 0; e < n; e++) event(m, c, s, rnd);
    }
  }
  function stats(m) {
    var lab = 0, full = 0, tot = 0;
    for (var c = 0; c < m.M; c++) { var k = m.cnt[c]; if (k > 0) lab++; if (k === m.N) full++; tot += k; }
    return { lab: lab / m.M, full: full / m.M, tot: tot / (m.M * m.N) };
  }
  var core = { makeCrypts: makeCrypts, advance: advance, stats: stats };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-crypt-neutral-drift', {
    title: '움 줄기세포의 중립 부동',
    caption: '움 1만 개를 함께 모의한다(움 수가 적으면 우연한 요동이 커서 수렴값이 흐려진다). 움마다 줄기세포 N 개가 고리로 놓이고, 무작위로 한 세포가 밀려나면 양옆 이웃 하나가 분열해 자리를 채운다. 왼쪽은 그 가운데 20 개 움의 고리(파랑 = 표지 세포, 굵은 테 = 완전 표지)이다. '
      + 's = 0 에서 표지 세포의 총비율(초록)이 평평하게 유지되는 동안 표지된 움(파랑)은 줄고 완전 표지 움(빨강)은 늘어 점선 p₀/N 에 다가가는지 보고, s 를 키워 완전 표지 움이 p₀/N 보다 크게 수렴하는 것과 비교해 보자. '
      + '고리에서는 클론이 양 끝에서만 자라므로 고정까지 걸리는 시간이 대략 N² 에 비례해 길어진다. 교체 속도 λ 는 시간 눈금만 바꾸며, 움의 분열·융합과 니치 안 위치 차이는 넣지 않았다.',
    init: function (api) {
      var M = 10000, p = { N: 5, p0: 0.2, lam: 0.1, s: 0 }, st = { run: !api.reduced };
      var m, hist, axisD, sampleD, nextS;
      function rnd() { return Math.random(); }
      function reset() {
        m = makeCrypts(M, p.N, p.p0, rnd); hist = [];
        axisD = Math.max(14, p.N * p.N / p.lam);   // 일
        sampleD = axisD / 300; nextS = 0; record();
      }
      function record() { var q = stats(m); hist.push([m.t, q.lab, q.full, q.tot]); nextS = m.t + sampleD; }
      function stepDays(days) {   // days 만큼 진행
        var remain = days;
        while (remain > 1e-12) {
          var dd = Math.min(remain, nextS - m.t > 1e-12 ? nextS - m.t : sampleD);
          advance(m, p.lam * p.N * dd, p.s, rnd);
          m.t += dd; remain -= dd;
          if (m.t >= nextS - 1e-9) record();
        }
      }
      var rL = api.readout('표지된 움, 완전 표지 움 = ');
      var rT = api.readout('표지 세포 총비율 (p₀/N) = ');
      var rTime = api.readout('시간 = ');
      function sl(key, label, min, max, step, fmt) {
        return api.slider({ id: 'mj-crypt-neutral-drift-' + key, label: label, min: min, max: max, step: step, value: p[key],
          format: fmt, onInput: function (v) { p[key] = +v; reset(); show(); } });
      }
      sl('N', '줄기세포 수 N', 3, 20, 1, function (v) { return String(v); });
      sl('p0', '처음 표지 비율 p₀', 0.05, 0.5, 0.01, function (v) { return Math.round(v * 100) + ' %'; });
      sl('lam', '교체 속도 λ (/일)', 0.02, 1, 0.01, function (v) { return (+v).toFixed(2); });
      sl('s', '경쟁 우위 s', 0, 1, 0.05, function (v) { return (+v).toFixed(2); });
      var g = api.group();
      api.button('다시 표지', function () { reset(); show(); }, { parent: g });
      api.button(st.run ? '멈춤' : '재개', function (b) { st.run = !st.run; b.textContent = st.run ? '멈춤' : '재개'; if (st.run) loop.play(); else loop.pause(); }, { parent: g });
      api.button('끝까지', function () { stepDays(Math.max(0, axisD - m.t)); show(); }, { parent: g });

      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.52; }, label: '움 고리 20 개와 표지 움 비율의 시간 변화' });
      var ctx = cv.ctx;
      function txt(T, s, x, y, col, al, size) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (size || 12) + 'px ' + T.fontBody; ctx.fillText(s, x, y); }
      function pc(v) { return (v * 100).toFixed(1) + ' %'; }
      function show() {
        var q = stats(m);
        rL.set(pc(q.lab) + ', ' + pc(q.full));
        rT.set(pc(q.tot) + ' (' + pc(p.p0 / p.N) + ')');
        rTime.set((m.t / 7).toFixed(1) + ' 주');
        draw();
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, wide = w >= 560;
        ctx.clearRect(0, 0, w, h);
        var R, Gr;
        if (wide) { R = { x: 6, y: 6, w: w * 0.42, h: h - 12 }; Gr = { x: w * 0.42 + 56, y: 28, w: w * 0.58 - 74, h: h - 70 }; }
        else { R = { x: 6, y: 6, w: w - 12, h: h * 0.42 }; Gr = { x: 48, y: h * 0.42 + 34, w: w - 64, h: h * 0.58 - 76 }; }
        // 고리 20 개(5 × 4)
        var cw = R.w / 5, ch = R.h / 4, mm = Math.min(cw, ch), dot = Math.max(2.5, Math.min(mm * 0.09, mm * 0.42 * Math.sin(Math.PI / p.N))), rr = mm / 2 - dot - 6;
        for (var c = 0; c < 20; c++) {
          var cx = R.x + (c % 5 + 0.5) * cw, cy = R.y + (Math.floor(c / 5) + 0.5) * ch, full = m.cnt[c] === p.N;
          ctx.strokeStyle = full ? T.figBlue : T.figLine; ctx.lineWidth = full ? 3 : 1;
          ctx.beginPath(); ctx.arc(cx, cy, rr + dot + 3, 0, 2 * Math.PI); ctx.stroke();
          for (var k = 0; k < p.N; k++) {
            var a = -Math.PI / 2 + 2 * Math.PI * k / p.N, on = m.cells[c * p.N + k];
            ctx.fillStyle = on ? T.figBlue : T.figPanel; ctx.strokeStyle = on ? T.figBlue : T.figMuted; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.arc(cx + rr * Math.cos(a), cy + rr * Math.sin(a), dot, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
          }
        }
        // 그래프
        var top = Math.max(0.05, Math.ceil(p.p0 * 10 + 0.5) / 10);
        var X = function (t) { return Gr.x + t / axisD * Gr.w; }, Y = function (v) { return Gr.y + Gr.h - Math.min(v, top) / top * Gr.h; };
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(Gr.x, Gr.y); ctx.lineTo(Gr.x, Gr.y + Gr.h); ctx.lineTo(Gr.x + Gr.w, Gr.y + Gr.h); ctx.stroke();
        [0, top / 2, top].forEach(function (v) {
          ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(Gr.x, Y(v)); ctx.lineTo(Gr.x + Gr.w, Y(v)); ctx.stroke(); ctx.setLineDash([]);
          txt(T, Math.round(v * 100) + '%', Gr.x - 5, Y(v) + 4, T.figMuted, 'right', 11);
        });
        ctx.strokeStyle = T.figRed; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(Gr.x, Y(p.p0 / p.N)); ctx.lineTo(Gr.x + Gr.w, Y(p.p0 / p.N)); ctx.stroke(); ctx.setLineDash([]);
        txt(T, 'p₀/N', Gr.x + Gr.w - 2, Y(p.p0 / p.N) - 5, T.figRed, 'right', 11);
        [[1, T.figBlue], [2, T.figRed], [3, T.figGreen]].forEach(function (sr) {
          ctx.strokeStyle = sr[1]; ctx.lineWidth = 2; ctx.beginPath();
          hist.forEach(function (q, k) { var x = X(q[0]), y = Y(q[sr[0]]); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
          ctx.stroke();
        });
        txt(T, '0', Gr.x, Gr.y + Gr.h + 15, T.figMuted, 'center', 11);
        txt(T, (axisD / 7).toFixed(axisD < 70 ? 1 : 0) + ' 주', Gr.x + Gr.w, Gr.y + Gr.h + 15, T.figMuted, 'right', 11);
        txt(T, '표지 뒤 시간', Gr.x + Gr.w / 2, Gr.y + Gr.h + 15, T.figMuted, 'center', 11);
        var ly = Gr.y + Gr.h + 34, items = [['표지된 움', T.figBlue], ['완전 표지 움', T.figRed], ['표지 세포 총비율', T.figGreen]], lx = Gr.x;
        items.forEach(function (it) {
          ctx.fillStyle = it[1]; ctx.fillRect(lx, ly - 8, 14, 4);
          txt(T, it[0], lx + 18, ly, T.figInk, 'left', 11.5); lx += ctx.measureText(it[0]).width + 34;
        });
      }
      var loop = api.loop(function (dt) {
        if (!(dt > 0)) return;
        if (m.t < axisD - 1e-9) stepDays(Math.min(Math.min(dt, 0.1) * axisD / 15, axisD - m.t));
        show();
      });
      reset();
      if (!st.run) loop.pause();
      api.onResize(show);
      show();
    },
  });
})();
