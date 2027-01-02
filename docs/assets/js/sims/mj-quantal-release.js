/* 동물생리학 3 시냅스와 신경계의 통합: 양자 방출 모의실험 — 시냅스 기록, 진폭 히스토그램과 푸아송·이항 예측, 세 가지 m 추정의 비교 */
Sims.register('mj-quantal-release', {
  title: '양자 방출 모의실험 — 세 가지 방법으로 m 재기',
  caption: '방출 자리 n 개가 시행마다 서로 독립으로 확률 p 로 소포를 내놓는다(이항 모형). 양자 하나의 크기는 평균 q, 변동 계수 CV(q) 로 흩어지고, 기록 잡음(표준 편차 0.05 mV)이 더해진다. 최근 시행 몇 개의 EPSP 기록과 함께, 분포 그래프에는 쌓인 진폭 히스토그램과 같은 n·p·q 의 이항 예측(보라 실선), 같은 평균 m = np 의 푸아송 예측(빨강 점선)이 나온다. 아래 막대는 직접법(평균/q), 실패 횟수법(ln(N/n₀), 진폭이 q/2 미만이면 실패), 변동 계수법((1 + CV(q)²)/CV², 잡음 분산을 뺌)으로 구한 m 과 참값 np 의 비교이다. n 을 줄이고 p 를 키워 보면(같은 m 이어도) 실패가 푸아송보다 적고 분산이 작아져, 푸아송을 가정한 두 방법이 m 을 부풀린다. 난수는 고정된 씨앗에서 시작하므로 같은 조작은 같은 자료를 만든다.',
  init: function (api) {
    var NOISE = 0.05;
    var st = { n: 50, p: 0.04, q: 0.40, cvq: 0.2, amps: [], ks: [], sweeps: [], seed: 12, auto: false };
    var rng;
    function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function gauss() { var u = 1 - rng(), v = rng(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    function trial() {
      var k = 0, a = 0;
      for (var i = 0; i < st.n; i++) if (rng() < st.p) k++;
      for (var j = 0; j < k; j++) a += st.q * (1 + st.cvq * gauss());
      a += NOISE * gauss();
      st.amps.push(a); st.ks.push(k);
      st.sweeps.push({ a: a, nz: [gauss(), gauss(), gauss(), gauss(), gauss(), gauss()] });
      if (st.sweeps.length > 6) st.sweeps.shift();
    }
    function reset() { rng = mulberry(st.seed); st.amps = []; st.ks = []; st.sweeps = []; }
    function record(N) { for (var i = 0; i < N; i++) trial(); }

    function lnfact(k) { var s = 0; for (var i = 2; i <= k; i++) s += Math.log(i); return s; }
    function binomP(k) { if (st.p >= 1) return k === st.n ? 1 : 0; return Math.exp(lnfact(st.n) - lnfact(k) - lnfact(st.n - k) + k * Math.log(st.p) + (st.n - k) * Math.log(1 - st.p)); }
    function poisP(k, m) { return Math.exp(-m + k * Math.log(m) - lnfact(k)); }
    function estimates() {
      var N = st.amps.length; if (!N) return null;
      var s = 0, s2 = 0, f = 0;
      st.amps.forEach(function (a) { s += a; s2 += a * a; if (a < st.q / 2) f++; });
      var mean = s / N, v = Math.max(0, s2 / N - mean * mean), vc = v - NOISE * NOISE;
      return { N: N, mean: mean, fail: f, dir: mean / st.q, fl: f > 0 ? Math.log(N / f) : Infinity, cv: vc > 0 ? (1 + st.cvq * st.cvq) * mean * mean / vc : Infinity };
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.62; }, label: 'EPSP 기록, 진폭 히스토그램과 예측 곡선, 세 가지 양자 함량 추정의 비교' });
    var ctx = cv.ctx;
    var rM = api.readout('참값 m = np '), rF = api.readout('실패 비율 '), rE = api.readout('추정 m (직접 · 실패 · 변동 계수) ');

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { S: { x: 12, y: 22, w: w - 24, h: h * 0.24 }, H: { x: 50, y: h * 0.24 + 52, w: w - 58, h: h * 0.38 }, B: { x: 70, y: h * 0.62 + 112, w: w - 90, h: h * 0.38 - 128 } };
      var w1 = w * 0.42;
      return { S: { x: 12, y: 22, w: w1 - 24, h: h * 0.5 - 30 }, B: { x: 72, y: h * 0.5 + 26, w: w1 - 92, h: h * 0.5 - 44 }, H: { x: w1 + 50, y: 22, w: w - w1 - 54, h: h - 66 } };
    }

    function draw() {
      var T = api.tokens(), L = layout(), m = st.n * st.p, E = estimates();
      ctx.clearRect(0, 0, cv.w, cv.h);
      ctx.font = '12px ' + T.fontBody; ctx.textBaseline = 'alphabetic';
      // ── EPSP 기록 ──
      var S = L.S, top = st.q * Math.max(3, m + 3 * Math.sqrt(m) + 1);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText('최근 시행의 EPSP 기록', S.x, S.y - 6);
      var rows = st.sweeps.length, rh = S.h / 6;
      st.sweeps.forEach(function (sw, i) {
        var y0 = S.y + rh * (i + 1) - 4;
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(S.x, y0); ctx.lineTo(S.x + S.w, y0); ctx.stroke();
        ctx.strokeStyle = sw.a < st.q / 2 ? T.figMuted : T.figBlue; ctx.lineWidth = 1.6; ctx.beginPath();
        for (var j = 0; j <= 120; j++) {
          var t = j / 120 * 30, x = S.x + S.w * j / 120;
          var u = t - 3, v = u > 0 ? sw.a * (u / 2) * Math.exp(1 - u / 2) : 0;
          v += NOISE * 0.6 * sw.nz[j % 6] * Math.sin(j * 1.7 + i);
          var y = y0 - v / top * rh * 2.2;
          if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
        ctx.stroke();
        ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(S.x + S.w * 0.1, y0 - 5); ctx.lineTo(S.x + S.w * 0.1, y0 + 2); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText(sw.a < st.q / 2 ? '실패' : sw.a.toFixed(2) + ' mV', S.x + S.w, y0 - 3);
      });
      if (!rows) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.fillText('기록 없음', S.x, S.y + 20); }
      // ── 히스토그램 ──
      var H = L.H, xmax = Math.max(4 * st.q, st.q * (m + 4 * Math.sqrt(m * (1 - st.p)) + 2)), bw = Math.max(0.01, Math.round(st.q / 8 * 100) / 100);
      var nb = Math.ceil((xmax + 0.1) / bw), cnt = new Array(nb).fill(0), x0 = -0.1;
      st.amps.forEach(function (a) { var b = Math.floor((a - x0) / bw); if (b >= 0 && b < nb) cnt[b]++; });
      var N = st.amps.length;
      function dens(x, P) {
        var s = 0, kmax = Math.min(st.n, Math.ceil(m + 8 * Math.sqrt(m) + 8));
        for (var k = 0; k <= kmax; k++) { var pk = P(k); if (pk < 1e-7) continue; var sd = Math.sqrt(k * Math.pow(st.q * st.cvq, 2) + NOISE * NOISE); s += pk * Math.exp(-0.5 * Math.pow((x - k * st.q) / sd, 2)) / (sd * 2.5066); }
        return s * N * bw;
      }
      var xs = [], yb = [], yp = [], ymax = 1;
      for (var i = 0; i <= 300; i++) { var x = x0 + (xmax - x0) * i / 300; xs.push(x); yb.push(dens(x, binomP)); yp.push(dens(x, function (k) { return poisP(k, m); })); }
      cnt.forEach(function (c) { ymax = Math.max(ymax, c); }); yb.forEach(function (v) { ymax = Math.max(ymax, v); }); yp.forEach(function (v) { ymax = Math.max(ymax, v); });
      ymax *= 1.12;
      var X = function (v) { return H.x + (v - x0) / (xmax - x0) * H.w; }, Y = function (v) { return H.y + H.h - v / ymax * H.h; };
      ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 0.8;
      cnt.forEach(function (c, b) { if (!c) return; var xa = X(x0 + b * bw), xb = X(x0 + (b + 1) * bw); ctx.fillRect(xa, Y(c), xb - xa, Y(0) - Y(c)); ctx.strokeRect(xa, Y(c), xb - xa, Y(0) - Y(c)); });
      [[yb, T.figViolet, []], [yp, T.figRed, [6, 4]]].forEach(function (c) {
        ctx.strokeStyle = c[1]; ctx.lineWidth = 2; ctx.setLineDash(c[2]); ctx.beginPath();
        c[0].forEach(function (v, i) { var y = Math.max(H.y, Y(v)); if (i) ctx.lineTo(X(xs[i]), y); else ctx.moveTo(X(xs[i]), y); }); ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(H.x, H.y, H.w, H.h);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      var step = st.q * Math.max(1, Math.round((xmax / st.q) / 6));
      for (var tx = 0; tx <= xmax + 1e-9; tx += step) { ctx.fillText(tx.toFixed(st.q < 0.2 ? 2 : 1), X(tx), H.y + H.h + 4); ctx.beginPath(); ctx.moveTo(X(tx), H.y + H.h); ctx.lineTo(X(tx), H.y + H.h + 3); ctx.stroke(); }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText(cv.w < 560 ? '진폭 (mV, 눈금 = q 의 배수)' : '진폭 (mV) — 눈금 간격은 q 의 정수배', H.x + H.w / 2, H.y + H.h + 20);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      var ys = Math.pow(10, Math.floor(Math.log10(ymax / 4))); if (ymax / ys > 20) ys *= 5; else if (ymax / ys > 8) ys *= 2;
      for (var ty = 0; ty < ymax; ty += ys) { ctx.fillText(String(ty), H.x - 3, Y(ty)); }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.save(); ctx.translate(H.x - 32, H.y + H.h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText('시행 수 (구간 ' + bw.toFixed(2) + ' mV)', 0, 0); ctx.restore();
      ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'right'; ctx.font = '12px ' + T.fontBody;
      ctx.fillStyle = T.figInk; ctx.fillText('N = ' + N + ' 회', H.x + H.w - 8, H.y + 16);
      ctx.fillStyle = T.figViolet; ctx.fillText('— 이항 예측', H.x + H.w - 8, H.y + 34);
      ctx.fillStyle = T.figRed; ctx.fillText('- - 푸아송 예측', H.x + H.w - 8, H.y + 52);
      // ── m 추정 막대 ──
      var B = L.B, vals = E ? [['직접법', E.dir], ['실패 횟수법', E.fl], ['변동 계수법', E.cv]] : [];
      var vmax = Math.max(m * 2, 1); vals.forEach(function (v) { if (isFinite(v[1])) vmax = Math.max(vmax, v[1] * 1.1); });
      var room = 72;   // 막대 오른쪽에 값 글자 자리를 늘 남긴다(좁은 화면에서도 겹치지 않게)
      var bx = function (v) { return B.x + Math.min(v, vmax) / vmax * (B.w - room); };
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText('추정한 m 과 참값', B.x - 60, B.y - 8);
      vals.forEach(function (v, i) {
        var y = B.y + 6 + i * (B.h / 3);
        ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.font = '11px ' + T.fontBody; ctx.fillText(v[0], B.x - 6, y + 12);
        ctx.fillStyle = [T.figTeal, T.figAmber, T.figBlue][i];
        var w = isFinite(v[1]) ? bx(v[1]) - B.x : B.w - room;
        ctx.fillRect(B.x, y, w, Math.min(18, B.h / 3 - 8));
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
        var lab = isFinite(v[1]) ? v[1].toFixed(2) : '구할 수 없음';
        var lx = B.x + w + 4;
        ctx.fillText(lab, lx, y + 13);
      });
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(bx(m), B.y); ctx.lineTo(bx(m), B.y + B.h); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontBody; ctx.fillText('참값 ' + m.toFixed(2), bx(m), B.y + B.h + 13);
      // 읽기 값
      rM.set(m.toFixed(2) + ' (n = ' + st.n + ', p = ' + st.p.toFixed(st.p < 0.1 ? 3 : 2) + ')');
      if (E) {
        rF.set((E.fail / E.N).toFixed(3) + ' · 푸아송 e⁻ᵐ = ' + Math.exp(-m).toFixed(3) + ' · 이항 (1−p)ⁿ = ' + Math.pow(1 - st.p, st.n).toFixed(3));
        rE.set([E.dir, E.fl, E.cv].map(function (v) { return isFinite(v) ? v.toFixed(2) : '—'; }).join(' · '));
      } else { rF.set('—'); rE.set('—'); }
    }
    api.onResize(draw);

    function changed() { stop(); reset(); record(400); draw(); }
    var sN = api.slider({ id: 'mj-quantal-release-n', label: '방출 자리 수 n', min: 1, max: 200, step: 1, value: st.n, format: function (v) { return String(v); }, onInput: function (v) { st.n = Math.round(v); changed(); } });
    var sP = api.slider({ id: 'mj-quantal-release-p', label: '방출 확률 p', min: 0.005, max: 0.9, step: 0.001, value: st.p, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.p = v; changed(); } });
    var sQ = api.slider({ id: 'mj-quantal-release-q', label: '양자 크기 q', min: 0.1, max: 1, step: 0.05, value: st.q, format: function (v) { return v.toFixed(2) + ' mV'; }, onInput: function (v) { st.q = v; changed(); } });
    var sC = api.slider({ id: 'mj-quantal-release-cv', label: '양자 크기의 변동 계수 CV(q)', min: 0, max: 0.4, step: 0.05, value: st.cvq, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.cvq = v; changed(); } });
    var g1 = api.group();
    var bAuto = api.button('한 번씩 기록', function () { if (st.auto) stop(); else start(); }, { toggle: true, primary: true, parent: g1 });
    api.button('400 회 더', function () { stop(); record(400); draw(); }, { parent: g1 });
    api.button('지우기', function () { stop(); reset(); draw(); }, { parent: g1 });
    var g2 = api.group();
    function preset(n, p) { stop(); st.n = n; st.p = p; st.q = 0.40; st.cvq = 0.2; sN.set(n); sP.set(p); sQ.set(0.4); sC.set(0.2); reset(); record(400); draw(); }
    api.button('활동 A ① n 100, p 0.012', function () { preset(100, 0.012); }, { parent: g2 });
    api.button('② n 10, p 0.12', function () { preset(10, 0.12); }, { parent: g2 });
    api.button('③ n 4, p 0.6', function () { preset(4, 0.6); }, { parent: g2 });

    var acc = 0;
    var loop = api.loop(function (dt) {
      if (!st.auto || !(dt > 0)) return;
      acc += dt; var add = 0;
      while (acc > 0.12) { acc -= 0.12; add++; }
      if (add) { record(add); draw(); }
      if (st.amps.length >= 3000) stop();
    });
    loop.pause();
    function start() {
      if (api.reduced) { record(100); draw(); return; }
      st.auto = true; bAuto.setAttribute('aria-pressed', 'true'); loop.play();
    }
    function stop() { st.auto = false; bAuto.setAttribute('aria-pressed', 'false'); loop.pause(); }

    reset(); record(400); draw();
  },
});
