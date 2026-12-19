/* 분자생물학 7 번역과 번역 조절: 리보솜 교통(TASEP) 시뮬레이터 — 느린 코돈 병목이 있으면 개시를 늘려도 흐름은 그대로이고 리보솜 수(TE)만 는다 */
Sims.register('mj-ribosome-traffic', {
  title: '리보솜 교통 — 밀도(TE)는 오르는데 흐름(합성 속도)은 그대로일 수 있을까?',
  caption: '개시 속도 α 를 올려 보자. 병목(느린 코돈 구간)이 있으면 그 앞에 리보솜이 줄을 서서 리보솜 수(= TE)는 늘지만 흐름 J(단백질/s)는 병목이 정한 값에서 멈춘다. 느린 구간 속도를 보통 속도와 같게 하면 병목이 사라진다. ' +
    '모형은 탐구 활동 A 의 코드와 같다: 300 코돈 mRNA, 리보솜 위치 = A 자리 코돈, 뒤로 ℓ 코돈을 덮고 앞 리보솜과 ℓ 코돈 이상 떨어져야 한 칸 나아간다(길레스피 모의실험). 기본값은 ℓ = 10, 보통 코돈 5 /s, 150~159 번 코돈 0.5 /s, α = 0.1 /s. ' +
    '빨간 리보솜은 바로 앞 리보솜에 막혀 맞닿은 쌍이다. 가운데 그래프는 A 자리의 위치별 시간 평균 밀도(5 코돈 묶음)이다. 아래 두 그래프의 점은 α 를 바꾸어 따로 돌린 모의실험의 시간 평균이고, ' +
    '점선은 낮은 밀도의 이론 J = ρv(개시가 곧 흐름이므로 J = α, 리보솜 수 = αL/v)와 병목 없는 긴 mRNA 의 최대 흐름 v/(1 + √ℓ)² 이다. 값은 확률적이라 실행마다 조금씩 다르다.',
  init: function (api) {
    var L = 300;
    // CORE-BEGIN
    function makeRates(p) {
      var r = new Float64Array(L + 2);
      for (var i = 0; i <= L + 1; i++) r[i] = p.k;
      for (var j = p.s0; j < Math.min(L + 1, p.s0 + p.len); j++) if (j >= 1) r[j] = p.ks;
      return r;
    }
    function Sim(p) {
      this.p = p; this.rate = makeRates(p); this.pos = []; this.t = 0; this.done = 0; this.occ = 0; this.tStat = 0;
      this.dens = new Float64Array(L + 1);
    }
    Sim.prototype.event = function (stat) {
      var p = this.p, pos = this.pos, rate = this.rate, n = pos.length, ell = p.ell;
      // 가능한 사건의 속도 합
      var canInit = (n === 0 || pos[n - 1] > ell);
      var R = canInit ? p.alpha : 0, i;
      var mv = this._mv || (this._mv = []);
      mv.length = 0;
      for (i = 0; i < n; i++) {
        var q = pos[i];
        if (q === L) { R += rate[q]; mv.push(i); }
        else if (i === 0 || pos[i - 1] - q > ell) { R += rate[q]; mv.push(i); }
      }
      if (R <= 0) return false;
      var dt = -Math.log(1 - Math.random()) / R;
      if (stat) {
        this.occ += n * dt; this.tStat += dt;
        for (i = 0; i < n; i++) this.dens[pos[i]] += dt;
      }
      this.t += dt;
      var u = Math.random() * R, c = canInit ? p.alpha : 0;
      if (u < c) { pos.push(1); return true; }
      for (var k = 0; k < mv.length; k++) {
        var j = mv[k]; c += rate[pos[j]];
        if (u < c || k === mv.length - 1) {
          if (pos[j] === L) { pos.splice(j, 1); if (stat) this.done++; }
          else pos[j]++;
          return true;
        }
      }
      return true;
    };
    Sim.prototype.runFor = function (T, stat) { var t1 = this.t + T, g = 0; while (this.t < t1 && g < 200000) { if (!this.event(stat)) break; g++; } };
    // CORE-END
    var st = { la: -1, k: 5, s0: 150, len: 10, lks: Math.log10(0.5), ell: 10, run: !api.reduced, warp: 15 };
    function par() { return { alpha: Math.pow(10, st.la), k: st.k, s0: st.s0, len: st.len, ks: Math.pow(10, st.lks), ell: st.ell }; }
    var sim = new Sim(par());
    function resetLive() { sim = new Sim(par()); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.6 : 0.72; }, label: '300 코돈 mRNA 위를 움직이는 리보솜, 위치별 평균 밀도, 개시 속도에 따른 흐름과 리보솜 수' });
    var ctx = cv.ctx;
    function fmtA(v) { var a = Math.pow(10, v); return (a < 0.1 ? a.toFixed(3) : a < 1 ? a.toFixed(2) : a.toFixed(1)) + ' /s'; }
    var sAl = api.slider({ id: 'mj-ribosome-traffic-alpha', label: '개시 속도 α', min: -2, max: Math.log10(2), step: 0.01, value: st.la, format: fmtA, onInput: function (v) { st.la = v; sim.p.alpha = Math.pow(10, v); resetStats(); draw(); } });
    var sK = api.slider({ id: 'mj-ribosome-traffic-k', label: '보통 코돈 신장 속도 v', min: 2, max: 20, step: 0.5, value: st.k, format: function (v) { return v + ' 코돈/s'; }, onInput: function (v) { st.k = v; changed(); } });
    var sS = api.slider({ id: 'mj-ribosome-traffic-s0', label: '느린 구간 시작', min: 0, max: 290, step: 5, value: st.s0, format: function (v) { return v + ' 번 코돈'; }, onInput: function (v) { st.s0 = v; changed(); } });
    var sN = api.slider({ id: 'mj-ribosome-traffic-len', label: '느린 구간 길이', min: 0, max: 30, step: 1, value: st.len, format: function (v) { return v + ' 코돈'; }, onInput: function (v) { st.len = v; changed(); } });
    var sKs = api.slider({ id: 'mj-ribosome-traffic-ks', label: '느린 구간 속도', min: -1, max: Math.log10(5), step: 0.01, value: st.lks, format: function (v) { var x = Math.pow(10, v); return (x < 1 ? x.toFixed(2) : x.toFixed(1)) + ' /s'; }, onInput: function (v) { st.lks = v; changed(); } });
    var sE = api.slider({ id: 'mj-ribosome-traffic-ell', label: '리보솜이 덮는 길이 ℓ', min: 1, max: 12, step: 1, value: st.ell, format: function (v) { return v + ' 코돈'; }, onInput: function (v) { st.ell = v; changed(); } });
    var g = api.group();
    var playB = api.button(st.run ? '멈춤' : '재생', function () { st.run = !st.run; playB.textContent = st.run ? '멈춤' : '재생'; if (st.run) loop.play(); else loop.pause(); }, { parent: g });
    api.button('탐구 A 기본값', function () { setAll(-1, 5, 150, 10, Math.log10(0.5), 10); }, { parent: g });
    api.button('병목 없애기', function () { sKs.set(Math.log10(Math.min(5, st.k))); }, { parent: g });
    function setAll(la, k, s0, len, lks, ell) {
      st.la = la; st.k = k; st.s0 = s0; st.len = len; st.lks = lks; st.ell = ell;
      [[sAl, la], [sK, k], [sS, s0], [sN, len], [sKs, lks], [sE, ell]].forEach(function (x) { x[0].input.value = x[1]; x[0].input.dispatchEvent(new Event('input')); });
    }
    var rJ = api.readout('흐름 J  '), rN = api.readout('평균 리보솜 수  '), rR = api.readout('밀도 N/L  '), rM = api.readout('v/(1+√ℓ)²  ');
    function resetStats() { sim.done = 0; sim.occ = 0; sim.tStat = 0; sim.dens = new Float64Array(L + 1); }
    var chT = 0;
    function changed() { var keep = sim.pos.slice(); sim = new Sim(par()); sim.pos = keep.filter(function (q, i) { return i === 0 || keep[i - 1] - q >= st.ell; }); sweep.start(); draw(); }
    // ── α 에 대한 곡선(따로 돌리는 모의실험, 조금씩 나누어 계산)
    var AL = [], NA = 11;
    for (var i = 0; i < NA; i++) AL.push(Math.pow(10, -2 + (Math.log10(2) + 2) * i / (NA - 1)));
    var sweep = { res: [], job: 0, timer: 0,
      start: function () {
        var me = ++this.job, self = this; this.res = [];
        clearTimeout(this.timer);
        var idx = 0, s = null, phase = 0;
        function chunk() {
          if (me !== self.job) return;
          var t0 = performance.now();
          while (performance.now() - t0 < 12) {
            if (idx >= NA) { draw(); return; }
            if (!s) { var p = par(); p.alpha = AL[idx]; s = new Sim(p); phase = 0; }
            if (phase === 0) { s.runFor(300, false); phase = 1; continue; }
            s.runFor(200, true);
            if ((s.done >= 300 && s.tStat >= 1500) || s.tStat >= 20000) {
              self.res[idx] = { a: AL[idx], J: s.done / s.tStat, N: s.occ / s.tStat };
              idx++; s = null; draw();
            }
          }
          self.timer = setTimeout(chunk, 0);
        }
        this.timer = setTimeout(chunk, 30);
      } };
    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      var T = dt * st.warp;
      sim.runFor(T, true);
      draw();
    });
    if (!st.run) { loop.pause(); sim.runFor(600, false); sim.runFor(2000, true); }
    var T0;
    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T0.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y); }
    function logX(v, x0, x1) { return x0 + (x1 - x0) * (Math.log10(v) + 2) / (Math.log10(2) + 2); }
    function draw() {
      var T = T0 = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var p = par(), x0 = 40, x1 = w - 14;
      var X = function (c) { return x0 + (x1 - x0) * (c - 0.5) / L; };
      // ── mRNA 와 리보솜
      var yM = narrow ? 44 : 50;
      txt('5′', x0 - 22, yM + 4, T.figMuted, 'left', false, 12);
      txt('3′', x1 + 2, yM - 10, T.figMuted, 'left', false, 12);
      if (p.len > 0) { ctx.fillStyle = T.figSoftAmber; ctx.fillRect(X(p.s0 - 0.5), yM - 16, X(p.s0 + p.len - 0.5) - X(p.s0 - 0.5), 26); ctx.strokeStyle = T.figAmber; ctx.strokeRect(X(p.s0 - 0.5), yM - 16, X(p.s0 + p.len - 0.5) - X(p.s0 - 0.5), 26); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, yM + 8); ctx.lineTo(x1, yM + 8); ctx.stroke();
      [1, 100, 200, 300].forEach(function (c) { txt(String(c), X(c), yM + 24, T.figMuted, 'center', false, 11); });
      if (p.len > 0) txt('느린 구간', X(p.s0 + p.len / 2), yM - 20, T.figAmber, 'center', true, 11);
      var pos = sim.pos;
      for (var i = 0; i < pos.length; i++) {
        var q = pos[i];
        var jam = (i > 0 && pos[i - 1] - q === p.ell) || (i < pos.length - 1 && q - pos[i + 1] === p.ell);
        var xa = X(q - p.ell + 1 - 0.5), xb = X(q + 0.5);
        ctx.fillStyle = jam ? T.figRed : T.figBlue; ctx.globalAlpha = 0.85;
        ctx.fillRect(xa + 0.5, yM - 8, Math.max(2, xb - xa - 1), 13); ctx.globalAlpha = 1;
      }
      // ── 위치별 밀도
      var dy0 = yM + 46, dh = narrow ? h * 0.17 : h * 0.2;
      var dens = sim.dens, tS = sim.tStat || 1, bins = [], mx = 0.02;
      for (var b = 0; b < L / 5; b++) { var s = 0; for (var c = b * 5 + 1; c <= b * 5 + 5; c++) s += dens[c]; s /= (5 * tS); bins.push(s); if (s > mx) mx = s; }
      var ymax = mx > 0.1 ? Math.ceil(mx * 20) / 20 : 0.1;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, dy0, x1 - x0, dh);
      ctx.fillStyle = T.figTeal;
      bins.forEach(function (v, k) { var bh = dh * Math.min(1, v / ymax); ctx.fillRect(X(k * 5 + 0.5) + 0.5, dy0 + dh - bh, X(k * 5 + 5.5) - X(k * 5 + 0.5) - 1, bh); });
      txt('위치별 평균 밀도 (A 자리, 리보솜/코돈)', x0 + 4, dy0 + 13, T.figInk, 'left', true, 11);
      txt(ymax.toFixed(2), x0 - 4, dy0 + 10, T.figMuted, 'right', false, 10.5);
      txt('0', x0 - 4, dy0 + dh, T.figMuted, 'right', false, 10.5);
      // ── α 곡선 두 개
      var gy0 = dy0 + dh + 30, gh = narrow ? (h - gy0 - 60) / 2 : h - gy0 - 34, gw = narrow ? x1 - x0 : (x1 - x0 - 50) / 2;
      var boxes = narrow ? [[x0, gy0, gw, gh], [x0, gy0 + gh + 46, gw, gh]] : [[x0, gy0, gw, gh], [x0 + gw + 50, gy0, gw, gh]];
      var Jmax = p.k / Math.pow(1 + Math.sqrt(p.ell), 2);
      var res = sweep.res.filter(Boolean);
      var jTop = 0.3, nTop = 30;
      res.forEach(function (r) { jTop = Math.max(jTop, r.J * 1.15); nTop = Math.max(nTop, r.N * 1.15); });
      jTop = Math.max(jTop, Jmax * 1.15); jTop = Math.min(jTop, 2.2);
      var nice = function (v) { var e = Math.pow(10, Math.floor(Math.log10(v))), m = v / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * e; };
      jTop = nice(jTop); nTop = nice(nTop);
      [[0, 'J', '흐름 J (단백질/s)', jTop], [1, 'N', '평균 리보솜 수 (= TE)', nTop]].forEach(function (G) {
        var bx = boxes[G[0]][0], by = boxes[G[0]][1], bw = boxes[G[0]][2], bh = boxes[G[0]][3], top = G[3];
        var gx = function (a) { return logX(a, bx, bx + bw); }, gyf = function (v) { return by + bh - bh * Math.min(1.02, v / top); };
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(bx, by, bw, bh);
        txt(G[2], bx + 4, by - 6, T.figInk, 'left', true, 12);
        txt(String(top), bx - 4, by + 10, T.figMuted, 'right', false, 10.5);
        txt('0', bx - 4, by + bh, T.figMuted, 'right', false, 10.5);
        [0.01, 0.1, 1].forEach(function (a) { txt(String(a), gx(a), by + bh + 13, T.figMuted, 'center', false, 10.5); });
        txt('α (/s)', bx + bw - 2, by + bh + 26, T.figMuted, 'right', false, 11);
        ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
        ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5;
        ctx.strokeStyle = T.figMuted; ctx.beginPath();
        for (var k = 0; k <= 60; k++) { var a = Math.pow(10, -2 + (Math.log10(2) + 2) * k / 60), v = G[1] === 'J' ? a : a * L / p.k; var yy = gyf(v); if (k) ctx.lineTo(gx(a), yy); else ctx.moveTo(gx(a), yy); }
        ctx.stroke();
        if (G[1] === 'J') { ctx.strokeStyle = T.figViolet; ctx.beginPath(); ctx.moveTo(bx, gyf(Jmax)); ctx.lineTo(bx + bw, gyf(Jmax)); ctx.stroke(); }
        ctx.setLineDash([]);
        // 현재 α
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(gx(p.alpha), by); ctx.lineTo(gx(p.alpha), by + bh); ctx.stroke();
        ctx.fillStyle = T.figBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.6; ctx.beginPath();
        res.forEach(function (r, k) { var yy = gyf(G[1] === 'J' ? r.J : r.N); if (k) ctx.lineTo(gx(r.a), yy); else ctx.moveTo(gx(r.a), yy); });
        ctx.stroke();
        res.forEach(function (r) { ctx.beginPath(); ctx.arc(gx(r.a), gyf(G[1] === 'J' ? r.J : r.N), 3.2, 0, 7); ctx.fill(); });
        ctx.restore();
        if (G[1] === 'J') {
          txt('J = α (낮은 밀도)', bx + 6, by + 16, T.figMuted, 'left', false, 11);
          txt('v/(1+√ℓ)²', bx + bw - 4, gyf(Jmax) - 4, T.figViolet, 'right', false, 11);
        } else txt('αL/v (낮은 밀도)', bx + 6, by + 16, T.figMuted, 'left', false, 11);
        if (res.length < NA) txt('계산 중… ' + res.length + '/' + NA, bx + bw - 4, by + bh - 6, T.figMuted, 'right', false, 11);
      });
      // 읽기 값
      var tS2 = sim.tStat;
      rJ.set(tS2 > 0 ? (sim.done / tS2).toFixed(3) + ' /s' : '–');
      rN.set(tS2 > 0 ? (sim.occ / tS2).toFixed(1) + ' 개' : '–');
      rR.set(tS2 > 0 ? (sim.occ / tS2 / L).toFixed(3) : '–');
      rM.set(Jmax.toFixed(3) + ' /s');
    }
    api.onResize(draw);
    sweep.start();
    draw();
  },
});
