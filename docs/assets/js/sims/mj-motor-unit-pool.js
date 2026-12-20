/* 동물생리학 5 ⑥ 운동 단위 풀: 입력(목표 힘)에 따라 운동 단위를 크기 순서 또는 무작위 순서로 동원하고 발화 빈도를 올려(빈도 부호화), 단위마다 활성 상태 모형 τF dF/dt = F₀A(t) − F 로 가중된 힘의 합, 발화 래스터, 합성 근전도, 힘의 상대 증분을 보여 준다 */
Sims.register('mj-motor-unit-pool', {
  title: '운동 단위 풀 — 크기 원리와 빈도 부호화',
  caption: '입력(목표 힘)을 올려 보자. 동원 문턱은 0~70 % 입력에 고르게 놓이고, 동원된 단위는 8 Hz 에서 시작해 입력에 비례해 최대 빈도(빠른 단위는 슬라이더 값, 느린 단위는 그 절반)까지 발화한다. 단위 i 의 강축 힘은 rⁱ(가장 큰 것/가장 작은 것 = 힘 비)이고, 작은 절반은 느린 단위(τF = 100 ms, ta = 30 ms), 큰 절반은 빠른 단위(τF = 40 ms, ta = 10 ms)이다. 단위마다 τF dF/dt = F₀A(t) − F 를 0.5 ms 간격(정확한 지수 갱신)으로 풀고, 같은 단위들이 일제히 발화하지 않도록 발화 간격에 ±20 % 의 흔들림을 준다(활동 A 의 모형). 위는 발화 래스터(아래쪽이 작은 단위), 가운데는 총 힘(강축 힘 합에 대한 %)과 합성 근전도(단위가 클수록 큰 활동 전위, 모식), 오른쪽은 단위를 하나 더할 때의 힘 증분 / 그때까지의 힘이다 — 크기 순서는 증분이 r − 1 로 고르게 줄고, 무작위 순서는 큰 단위가 일찍 걸려 들쭉날쭉하다. 평균 힘과 잔물결은 최근 1초의 기록으로 계산하므로 발화 흔들림 때문에 볼 때마다 조금씩 달라지고, 무작위 순서도 활동 A 의 결과 예시 그림과는 다른 한 가지 섞기라서 수치가 그림과 똑같지 않다. 비교할 것은 낮은 입력에서 무작위 순서의 잔물결이 크기 순서보다 몇 배 크다는 경향이다. 단순화: 칼슘의 누적, 강축 후 증강, 피로, 힘–속도 효과는 넣지 않았다.',
  init: function (api) {
    var DT = 0.5, WIN = 1000;          // ms
    var st = { inp: 35, N: 80, R: 30, rmax: 80, order: 'size' };
    var U = null, sim = null, prec = null;

    function rng(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
    function build() {
      var N = st.N, r = Math.pow(st.R, 1 / (N - 1)), tot = 0, i;
      var rank = []; for (i = 0; i < N; i++) rank.push(i);
      if (st.order === 'random') { var g = rng(7 + N); for (i = N - 1; i > 0; i--) { var j = Math.floor(g() * (i + 1)), t = rank[i]; rank[i] = rank[j]; rank[j] = t; } }
      U = [];
      for (i = 0; i < N; i++) {
        var slow = i < N / 2;
        U.push({ F0: Math.pow(r, i), slow: slow, tau: slow ? 100 : 40, ta: slow ? 30 : 10, rmax: slow ? st.rmax / 2 : st.rmax,
          thr: 70 * rank[i] / (N - 1), F: 0, off: -1, next: 0, rate: 0 });
        tot += Math.pow(r, i);
      }
      U.tot = tot; U.r = r;
      var g2 = rng(3);
      U.forEach(function (u) { u.next = g2() * 120; u.e = Math.exp(-DT / u.tau); });
      sim = { t: 0, rnd: rng(11), force: [], emg: [], spikes: [] };
      prec = { size: precision('size'), random: precision('random') };
      setRates();
    }
    function precision(order) {
      // 동원 순서대로 단위를 더할 때 증분 / 그때까지의 강축 힘 합
      var N = st.N, r = Math.pow(st.R, 1 / (N - 1)), f = [], i;
      for (i = 0; i < N; i++) f.push(Math.pow(r, i));
      var ord = f.slice();
      if (order === 'random') {
        var rank = []; for (i = 0; i < N; i++) rank.push(i);
        var g = rng(7 + N); for (i = N - 1; i > 0; i--) { var j = Math.floor(g() * (i + 1)), t = rank[i]; rank[i] = rank[j]; rank[j] = t; }
        ord = []; var inv = []; for (i = 0; i < N; i++) inv[rank[i]] = i;
        for (i = 0; i < N; i++) ord.push(f[inv[i]]);
      }
      var S = ord[0], out = [];
      for (i = 1; i < N; i++) { out.push([i + 1, 100 * ord[i] / S]); S += ord[i]; }
      return out;
    }
    function setRates() {
      U.forEach(function (u) {
        var on = st.inp > u.thr;
        u.rate = on ? 8 + (u.rmax - 8) * (st.inp - u.thr) / (100 - u.thr) : 0;
      });
    }
    function step(ms) {
      var n = Math.round(ms / DT), N = U.length, rnd = sim.rnd;
      for (var s = 0; s < n; s++) {
        var t = sim.t, S = 0, emg = 0;
        for (var i = 0; i < N; i++) {
          var u = U[i];
          if (u.rate > 0 && t >= u.next) {
            u.off = t + u.ta;
            u.next = t + 1000 / u.rate * (1 + 0.4 * (rnd() - 0.5));
            sim.spikes.push([t, i]);
            u.last = t;
          } else if (u.rate === 0 && t >= u.next) u.next = t + 50 * rnd();
          var A = t < u.off ? u.F0 : 0;
          u.F = A + (u.F - A) * u.e;
          S += u.F;
          if (u.last !== undefined) {   // 합성 운동 단위 활동 전위(두 상의 파형, 길이 6 ms)
            var d = t - u.last;
            if (d >= 0 && d < 6) emg += Math.sqrt(u.F0) * Math.sin(2 * Math.PI * d / 6) * Math.exp(-d / 3);
          }
        }
        sim.t += DT;
        if (s % 2 === 0) sim.force.push([sim.t, 100 * S / U.tot]);
        sim.emg.push([sim.t, emg]);
      }
      var cut = sim.t - WIN;
      while (sim.force.length && sim.force[0][0] < cut) sim.force.shift();
      while (sim.emg.length && sim.emg[0][0] < cut) sim.emg.shift();
      while (sim.spikes.length && sim.spikes[0][0] < cut) sim.spikes.shift();
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.58; }, label: '운동 단위 발화 래스터, 총 힘과 합성 근전도, 힘의 상대 증분 그래프' });
    var ctx = cv.ctx;
    var rN = api.readout('동원 ');
    var rF = api.readout('평균 힘 ');
    var rC = api.readout('잔물결(표준 편차/평균) ');

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        return { ras: { x: 44, y: 18, w: w - 58, h: h * 0.24 }, frc: { x: 44, y: h * 0.24 + 40, w: w - 58, h: h * 0.15 },
          emg: { x: 44, y: h * 0.39 + 52, w: w - 58, h: h * 0.1 }, pre: { x: 58, y: h * 0.49 + 92, w: w - 72, h: h * 0.51 - 132 } };
      }
      var a = w * 0.58;
      return { ras: { x: 46, y: 18, w: a - 60, h: h * 0.38 }, frc: { x: 46, y: h * 0.38 + 34, w: a - 60, h: h * 0.24 },
        emg: { x: 46, y: h * 0.62 + 46, w: a - 60, h: h * 0.2 }, pre: { x: a + 60, y: 18, w: w - a - 74, h: h - 64 } };
    }
    function box(T, R, yl, off) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.save(); ctx.translate(R.x - (off || 32), R.y + R.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(yl, 0, 0); ctx.restore();
    }
    var stats = { mean: 0, cv: 0 };
    function draw() {
      var T = api.tokens(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      var t1 = sim.t, t0 = t1 - WIN, N = U.length;
      var X = function (R, t) { return R.x + (t - t0) / WIN * R.w; };
      // 래스터
      box(T, L.ras, '운동 단위');
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText('큰', L.ras.x - 4, L.ras.y + 6); ctx.fillText('작은', L.ras.x - 4, L.ras.y + L.ras.h - 6);
      var rowh = L.ras.h / N;
      sim.spikes.forEach(function (sp) {
        var u = U[sp[1]];
        ctx.fillStyle = u.slow ? T.figBlue : T.figRed;
        ctx.fillRect(X(L.ras, sp[0]) - 0.75, L.ras.y + L.ras.h - (sp[1] + 1) * rowh, 1.5, Math.max(1, rowh - 0.3));
      });
      // 문턱(입력)과 동원 경계
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillStyle = T.figBlue; ctx.fillText('■ 느린 단위', L.ras.x + 4, L.ras.y - 15);
      ctx.fillStyle = T.figRed; ctx.fillText('■ 빠른 단위', L.ras.x + 84, L.ras.y - 15);
      // 힘
      var vals = sim.force.map(function (p) { return p[1]; });
      var mx = 0, mean = 0, sd = 0;
      vals.forEach(function (v) { mx = Math.max(mx, v); mean += v; }); mean /= Math.max(1, vals.length);
      vals.forEach(function (v) { sd += (v - mean) * (v - mean); }); sd = Math.sqrt(sd / Math.max(1, vals.length));
      stats.mean = mean; stats.cv = mean > 0 ? sd / mean : 0;
      var top = Math.max(5, Math.ceil(mx * 1.15 / 5) * 5);
      box(T, L.frc, '힘 (%)');
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(String(top), L.frc.x - 4, L.frc.y + 4); ctx.fillText('0', L.frc.x - 4, L.frc.y + L.frc.h - 4);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.8; ctx.beginPath();
      sim.force.forEach(function (p, k) { var x = X(L.frc, p[0]), y = L.frc.y + L.frc.h - p[1] / top * L.frc.h; if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
      ctx.stroke();
      // 근전도
      var emx = 1e-9; sim.emg.forEach(function (p) { emx = Math.max(emx, Math.abs(p[1])); });
      emx = Math.max(emx, Math.sqrt(U[N - 1].F0) * 1.2);
      box(T, L.emg, '근전도');
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1; ctx.beginPath();
      var mid = L.emg.y + L.emg.h / 2;
      sim.emg.forEach(function (p, k) { var x = X(L.emg, p[0]), y = mid - p[1] / emx * L.emg.h * 0.48; if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
      ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText('최근 1초 (합성 근전도는 모식)', L.emg.x + L.emg.w / 2, L.emg.y + L.emg.h + 4);
      // 상대 증분(로그 세로축)
      var R = L.pre, ylo = 0.5, yhi = 2000;
      var PX = function (n) { return R.x + (n - 1) / (N - 1) * R.w; }, PY = function (v) { v = Math.min(Math.max(v, ylo), yhi); return R.y + R.h - (Math.log10(v) - Math.log10(ylo)) / (Math.log10(yhi) - Math.log10(ylo)) * R.h; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      [1, 10, 100, 1000].forEach(function (v) { ctx.beginPath(); ctx.moveTo(R.x, PY(v)); ctx.lineTo(R.x + R.w, PY(v)); ctx.stroke(); });
      box(T, R, '증분 / 그때까지의 힘 (%)', 42);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      [1, 10, 100, 1000].forEach(function (v) { ctx.fillText(String(v), R.x - 4, PY(v)); });
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      [1, Math.round(N / 2), N].forEach(function (n) { ctx.fillText(String(n), PX(n), R.y + R.h + 3); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('동원된 단위 수', R.x + R.w / 2, R.y + R.h + 18);
      [['random', T.figRed, [5, 4]], ['size', T.figBlue, []]].forEach(function (c) {
        ctx.strokeStyle = c[1]; ctx.lineWidth = c[0] === st.order ? 2.4 : 1.4; ctx.setLineDash(c[2]); ctx.beginPath();
        prec[c[0]].forEach(function (p, k) { var x = PX(p[0]), y = PY(p[1]); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        ctx.stroke(); ctx.setLineDash([]);
      });
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
      ctx.fillStyle = T.figBlue; ctx.fillText('— 크기 순서', R.x + R.w - 4, R.y + 4);
      ctx.fillStyle = T.figRed; ctx.fillText('- - 무작위 순서', R.x + R.w - 4, R.y + 19);
      ctx.fillStyle = T.figMuted; ctx.fillText('r − 1 = ' + (100 * (U.r - 1)).toFixed(1) + ' %', R.x + R.w - 4, R.y + 34);
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(R.x, PY(100 * (U.r - 1))); ctx.lineTo(R.x + R.w, PY(100 * (U.r - 1))); ctx.stroke(); ctx.setLineDash([]);
      var nrec = U.filter(function (u) { return u.rate > 0; }).length;
      if (nrec >= 2) {
        var p = prec[st.order][nrec - 2];
        ctx.beginPath(); ctx.arc(PX(p[0]), PY(p[1]), 6, 0, 7); ctx.fillStyle = T.figAmber; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.stroke();
      }
      rN.set(nrec + ' / ' + N + ' 단위');
      rF.set(stats.mean.toFixed(1) + ' %');
      rC.set(stats.mean > 0 ? (100 * stats.cv).toFixed(1) + ' %' : '—');
    }

    var loop = api.loop(function (dt) { step(Math.min(dt, 0.05) * 1000); draw(); });
    api.onResize(draw);
    function rebuild() { build(); step(WIN); draw(); }

    var g1 = api.group();
    api.slider({ parent: g1, id: 'mj-motor-unit-pool-input', label: '입력(목표 힘)', min: 0, max: 100, step: 1, value: st.inp,
      format: function (v) { return v + ' %'; }, onInput: function (v) { st.inp = v; setRates(); if (!loop.playing) { step(WIN); draw(); } } });
    var sN = api.slider({ parent: g1, id: 'mj-motor-unit-pool-n', label: '운동 단위 수', min: 20, max: 200, step: 10, value: st.N,
      format: function (v) { return String(v); }, onInput: function (v) { st.N = v; rebuild(); } });
    var sR = api.slider({ parent: g1, id: 'mj-motor-unit-pool-ratio', label: '가장 큰/작은 단위의 힘 비', min: 10, max: 200, step: 5, value: st.R,
      format: function (v) { return String(v); }, onInput: function (v) { st.R = v; rebuild(); } });
    var sM = api.slider({ parent: g1, id: 'mj-motor-unit-pool-rmax', label: '최대 발화 빈도(빠른 단위)', min: 30, max: 120, step: 5, value: st.rmax,
      format: function (v) { return v + ' Hz'; }, onInput: function (v) { st.rmax = v; rebuild(); } });
    var g2 = api.group();
    var bS = api.button('크기 순서', function () { st.order = 'size'; sync(); rebuild(); }, { parent: g2, toggle: true, pressed: true });
    var bR = api.button('무작위 순서', function () { st.order = 'random'; sync(); rebuild(); }, { parent: g2, toggle: true });
    function sync() { bS.setAttribute('aria-pressed', String(st.order === 'size')); bR.setAttribute('aria-pressed', String(st.order === 'random')); }
    var g3 = api.group();
    var bP = api.button(api.reduced ? '재생' : '멈춤', function () { if (loop.playing) { loop.pause(); bP.textContent = '재생'; } else { loop.play(); bP.textContent = '멈춤'; } }, { parent: g3 });
    api.button('1초 진행', function () { step(WIN); draw(); }, { parent: g3 });
    api.button('활동 A 설정(100개, 힘 비 50)', function () { sN.set(100); sR.set(50); sM.set(80); }, { parent: g3 });

    rebuild();
  },
});
