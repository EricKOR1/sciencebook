/* 세포생물학 8 세포 주기: 사이클린–Cdk1 이완 진동자 — 탐구 B 의 3변수 모형(C, A, P)을 오일러법(dt = 0.01 min)으로 풀어 C–A 평면의 고리와 시간 변화를 함께 본다 */
Sims.register('mj-cdk1-relaxation-oscillator', {
  title: '사이클린–Cdk1 이완 진동자 — 스위치에 지연된 음성 되먹임을 달면 시계가 된다',
  caption: '탐구 B 의 모형: dC/dt = k_s − (k_낮음 + k_높음P)C, dA/dt = (k′ₐ + kₐA⁴/(K⁴ + A⁴))(C − A) − kᵢA − (k_낮음 + k_높음P)A, dP/dt = (A⁴/(K_p⁴ + A⁴) − P)/τ_P. ' +
    '고정값 k′ₐ = 0.02, kᵢ = 0.2, k_낮음 = 0.01 min⁻¹, K = 15 nM, K_p = 20 nM(예제 6·7 의 값)이고, 오일러법(dt = 0.01 min)으로 푼다. ' +
    '왼쪽 C–A 평면의 회색 S자 곡선은 ④의 정상 상태 곡선 C = A + kᵢA/(k′ₐ + kₐA⁴/(K⁴ + A⁴))(분해 항을 뺀 것)이고, 점선은 두 문턱 C_on·C_off 이다. ' +
    '양성 되먹임 kₐ 를 0 으로 내리거나, 지연 τ_P 를 줄이거나, k_높음 을 낮추어 진동 조건 k_s/(k_낮음 + k_높음) < C_off 를 깨 보자. ‘비분해성 사이클린’은 k_높음 = 0 과 같다.',
  init: function (api) {
    var KA0 = 0.02, K = 15, KI = 0.2, KL = 0.01, KP = 20, DT = 0.01;
    var DEF = { ks: 2, kh: 0.30, tau: 1 / 0.3, ka: 1.0 };
    var par = { ks: DEF.ks, kh: DEF.kh, tau: DEF.tau, ka: DEF.ka, nd: false };
    var st, hist, tWin = 240;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.5; }, label: '왼쪽: 총 사이클린 C 와 활성 Cdk1 A 의 평면에 정상 상태 곡선과 궤적. 오른쪽: C, A, APC/C 활성의 시간 변화' });
    var ctx = cv.ctx;
    var rPer = api.readout('주기 ');
    var rRange = api.readout('C 범위 ');
    var rState = api.readout('상태 ');
    var rCond = api.readout('진동 조건 ');
    var rThr = api.readout('문턱 ');

    function fmt(v, d) { return v.toFixed(d); }
    var sKs = api.slider({ id: 'mj-cdk1-relaxation-oscillator-ks', label: '합성 속도 k_s', min: 0.5, max: 5, step: 0.05, value: par.ks, format: function (v) { return fmt(v, 2) + ' nM/min'; }, onInput: function (v) { par.ks = v; info(); } });
    var sKh = api.slider({ id: 'mj-cdk1-relaxation-oscillator-kh', label: 'APC/C 분해 k_높음', min: 0.05, max: 1, step: 0.01, value: par.kh, format: function (v) { return fmt(v, 2) + ' min⁻¹'; }, onInput: function (v) { par.kh = v; info(); } });
    var sTau = api.slider({ id: 'mj-cdk1-relaxation-oscillator-tau', label: 'APC/C 지연 τ_P = 1/k_p', min: 1, max: 20, step: 0.1, value: par.tau, format: function (v) { return fmt(v, 1) + ' min (k_p = ' + fmt(1 / v, 2) + ')'; }, onInput: function (v) { par.tau = v; info(); } });
    var sKa = api.slider({ id: 'mj-cdk1-relaxation-oscillator-ka', label: '양성 되먹임 kₐ', min: 0, max: 2, step: 0.01, value: par.ka, format: function (v) { return fmt(v, 2) + ' min⁻¹'; }, onInput: function (v) { par.ka = v; info(); } });
    var g = api.group();
    var bNd = api.button('비분해성 사이클린 첨가', function () { par.nd = !par.nd; bNd.setAttribute('aria-pressed', String(par.nd)); info(); }, { toggle: true, pressed: false, parent: g });
    var bPlay = api.button('멈춤', function () { if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; } else { loop.play(); bPlay.textContent = '멈춤'; } }, { parent: g });
    api.button('400분 한꺼번에', function () { advance(400); draw(); }, { parent: g });
    api.button('처음부터', function () { reset(); }, { parent: g });
    api.button('기본값', function () { par.nd = false; bNd.setAttribute('aria-pressed', 'false'); sKs.set(DEF.ks); sKh.set(DEF.kh); sTau.set(DEF.tau); sKa.set(DEF.ka); reset(); }, { parent: g });
    if (api.reduced) bPlay.textContent = '재생';

    function hill(a, k) { var a4 = a * a * a * a, k4 = k * k * k * k; return a4 / (k4 + a4); }
    function step() {
      var C = st.C, A = st.A, P = st.P;
      var kd = KL + (par.nd ? 0 : par.kh) * P;
      var act = (KA0 + par.ka * hill(A, K)) * (C - A) - KI * A;
      st.C = C + DT * (par.ks - kd * C);
      st.A = A + DT * (act - kd * A);
      st.P = P + DT * (hill(A, KP) - P) / par.tau;
      // A 가 위로 20 nM 을 지나는 시각
      if (A <= 20 && st.A > 20) { st.ups.push(st.t + DT); if (st.ups.length > 8) st.ups.shift(); }
      st.t += DT;
    }
    function advance(minutes) {
      var n = Math.round(minutes / DT);
      for (var i = 0; i < n; i++) {
        step();
        if (i % 10 === 9) { hist.push([st.t, st.C, st.A, st.P]); }
      }
      var cut = st.t - 400;
      while (hist.length && hist[0][0] < cut) hist.shift();
    }
    function reset() { st = { t: 0, C: 5, A: 0.1, P: 0, ups: [] }; hist = [[0, 5, 0.1, 0]]; if (api.reduced) advance(400); info(); draw(); }

    // 정상 상태 곡선과 문턱(④의 식, kₐ 에 따라)
    function cOf(a) { return a + KI * a / (KA0 + par.ka * hill(a, K)); }
    function thresholds() {
      var prev = cOf(0.01), dPrev = 0, ext = [];
      for (var a = 0.02; a <= 60; a += 0.01) {
        var c = cOf(a), d = c - prev;
        if (dPrev > 0 && d < 0) ext.push({ a: a, c: prev, kind: 'on' });
        if (dPrev < 0 && d > 0) ext.push({ a: a, c: prev, kind: 'off' });
        prev = c; dPrev = d;
      }
      var on = null, off = null;
      ext.forEach(function (e) { if (e.kind === 'on' && !on) on = e; if (e.kind === 'off' && !off) off = e; });
      return on && off ? { on: on, off: off } : null;
    }
    function info() {
      var th = thresholds();
      var khEff = par.nd ? 0 : par.kh;
      if (th) {
        rThr.set('C_on ≈ ' + th.on.c.toFixed(1) + ', C_off ≈ ' + th.off.c.toFixed(1) + ' nM');
        var up = par.ks / KL, dn = khEff > 0 ? par.ks / (KL + khEff) : Infinity;
        rCond.set('k_s/k_낮음 = ' + up.toFixed(0) + (up > th.on.c ? ' > ' : ' ≤ ') + 'C_on, k_s/(k_낮음+k_높음) = ' + (isFinite(dn) ? dn.toFixed(1) : '∞') + (dn < th.off.c ? ' < ' : ' ≥ ') + 'C_off');
      } else {
        rThr.set('없음 — S자로 접히지 않음(쌍안정 아님)');
        rCond.set('양성 되먹임이 약해 문턱 둘이 없다');
      }
      if (!loop.playing) draw();
    }
    function status() {
      var recent = st.ups.filter(function (u) { return u > st.t - 150; });
      if (st.t < 150) return { s: '계산 중…', per: null };
      if (recent.length >= 2) {
        var per = recent[recent.length - 1] - recent[recent.length - 2];
        return { s: '진동', per: per };
      }
      var A = st.A;
      if (A > 20) return { s: 'M 기에 머묾(Cdk1 높음)', per: null };
      if (A < 5) return { s: '간기에 머묾(Cdk1 낮음)', per: null };
      return { s: '중간값에 머묾(진동 사라짐)', per: null };
    }

    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      advance(dt * 25);
      draw();
    });
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h);
      var narrow = w < 560;
      var fs = 12, font = fs + 'px ' + T.fontBody;
      ctx.font = font;
      var L, R;
      if (narrow) {
        L = { x: 46, y: 22, w: w - 62, h: h * 0.42 };
        R = { x: 46, y: h * 0.42 + 70, w: w - 62, h: h * 0.42 };
      } else {
        L = { x: 50, y: 24, w: w * 0.38, h: h - 70 };
        R = { x: w * 0.38 + 120, y: 24, w: w - (w * 0.38 + 120) - 16, h: h - 70 };
      }
      // 왼쪽: C–A 평면
      var cMax = 120, aMax = 50;
      var X = function (c) { return L.x + c / cMax * L.w; }, Y = function (a) { return L.y + L.h - a / aMax * L.h; };
      axes(L, [0, 30, 60, 90, 120], [0, 10, 20, 30, 40, 50], X, Y, '총 사이클린–Cdk1  C (nM)', '활성 Cdk1  A (nM)', T);
      // 정상 상태 곡선
      ctx.save(); ctx.beginPath(); ctx.rect(L.x, L.y, L.w, L.h); ctx.clip();
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var a = 0; a <= aMax; a += 0.1) { var c = cOf(a); if (a === 0) ctx.moveTo(X(c), Y(a)); else ctx.lineTo(X(c), Y(a)); }
      ctx.stroke();
      var th = thresholds();
      if (th) {
        ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2;
        ctx.strokeStyle = T.figRed; ctx.beginPath(); ctx.moveTo(X(th.on.c), L.y); ctx.lineTo(X(th.on.c), L.y + L.h); ctx.stroke();
        ctx.strokeStyle = T.figGreen; ctx.beginPath(); ctx.moveTo(X(th.off.c), L.y); ctx.lineTo(X(th.off.c), L.y + L.h); ctx.stroke();
        ctx.setLineDash([]);
      }
      // 궤적(최근 200 min)
      var t0 = st.t - 200;
      ctx.lineWidth = 2; ctx.strokeStyle = T.figBlue; ctx.beginPath();
      var first = true;
      hist.forEach(function (p) { if (p[0] < t0) return; if (first) { ctx.moveTo(X(p[1]), Y(p[2])); first = false; } else ctx.lineTo(X(p[1]), Y(p[2])); });
      ctx.stroke();
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(Math.min(st.C, cMax)), Y(Math.min(st.A, aMax)), 5, 0, 7); ctx.fill();
      ctx.restore();
      ctx.font = font;
      if (th) {
        ctx.fillStyle = T.figRed; ctx.textAlign = 'left'; ctx.fillText('C_on', X(th.on.c) + 4, L.y + 14);
        ctx.fillStyle = T.figGreen; ctx.textAlign = 'right'; ctx.fillText('C_off', X(th.off.c) - 4, L.y + 14);
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('회색: 정상 상태 곡선 · 파랑: 궤적', L.x + L.w, L.y + L.h - 8);
      // 오른쪽: 시간 변화
      var tEnd = Math.max(st.t, tWin), tStart = tEnd - tWin;
      var X2 = function (t) { return R.x + (t - tStart) / tWin * R.w; }, Y2 = function (v) { return R.y + R.h - v / 120 * R.h; };
      var tt = []; for (var k = Math.ceil(tStart / 40) * 40; k <= tEnd; k += 40) tt.push(k);
      axes(R, tt, [0, 30, 60, 90, 120], X2, Y2, '시간 (min)', '농도 (nM)', T);
      ctx.save(); ctx.beginPath(); ctx.rect(R.x, R.y, R.w, R.h); ctx.clip();
      function series(idx, col, scale, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.setLineDash(dash || []); ctx.beginPath();
        var f2 = true;
        hist.forEach(function (p) { if (p[0] < tStart) return; var v = p[idx] * scale; if (f2) { ctx.moveTo(X2(p[0]), Y2(v)); f2 = false; } else ctx.lineTo(X2(p[0]), Y2(v)); });
        ctx.stroke(); ctx.setLineDash([]);
      }
      series(1, T.figBlue, 1); series(2, T.figRed, 1); series(3, T.figGreen, 100, [5, 3]);
      ctx.restore();
      ctx.font = font; ctx.textAlign = 'left';
      var lx = R.x + 8, ly = R.y + 14;
      [[T.figBlue, 'C 총 사이클린'], [T.figRed, 'A 활성 Cdk1'], [T.figGreen, 'P APC/C 활성 ×100']].forEach(function (q, i) {
        ctx.fillStyle = q[0]; ctx.fillRect(lx + i * (narrow ? (R.w / 3) : 118), ly - 9, 14, 4);
        ctx.fillText(q[1], lx + i * (narrow ? (R.w / 3) : 118) + 18, ly - 3);
      });
      // 읽기
      var s = status();
      rState.set(s.s + ' (t = ' + st.t.toFixed(0) + ' min)');
      rPer.set(s.per ? s.per.toFixed(1) + ' min' : '–');
      var mn = Infinity, mx = -Infinity;
      hist.forEach(function (p) { if (p[0] > st.t - 150) { if (p[1] < mn) mn = p[1]; if (p[1] > mx) mx = p[1]; } });
      rRange.set(isFinite(mn) ? mn.toFixed(1) + ' ~ ' + mx.toFixed(1) + ' nM (최근 150 min)' : '–');
    }
    function axes(B, xt, yt, X, Y, xl, yl, T) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody;
      ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x, B.y + B.h); ctx.lineTo(B.x + B.w, B.y + B.h); ctx.stroke();
      ctx.textAlign = 'center';
      xt.forEach(function (v) { var x = X(v); ctx.beginPath(); ctx.moveTo(x, B.y + B.h); ctx.lineTo(x, B.y + B.h + 4); ctx.stroke(); ctx.fillText(String(Math.round(v)), x, B.y + B.h + 16); });
      ctx.textAlign = 'right';
      yt.forEach(function (v) { var y = Y(v); ctx.beginPath(); ctx.moveTo(B.x - 4, y); ctx.lineTo(B.x, y); ctx.stroke(); ctx.fillText(String(v), B.x - 6, y + 4); });
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText(xl, B.x + B.w / 2, B.y + B.h + 32);
      ctx.save(); ctx.translate(B.x - 34, B.y + B.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(yl, 0, 0); ctx.restore();
    }
    api.onResize(draw);
    reset();
  },
});
