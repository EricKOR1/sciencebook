/* 세포생물학 4 소포 수송: 분비 경로 펄스–추적 구획 모형
   소포체 → 골지체 → 응축 액포 → 분비 알갱이 → 세포 밖, 각 단계 1차 속도 상수 k1~k4.
   dA_i/dt = k_{i-1}A_{i-1} − k_iA_i (RK4). 펄스 길이 0 이면 A1(0) = 1 (예제 1 의 모형). */
Sims.register('mj-pulse-chase-compartments', {
  title: '펄스–추적 구획 모형 — 표지가 분비 경로를 지나가는 모습',
  caption: '속도 상수 k₁~k₄ 를 바꾸며 다섯 구획(소포체 → 골지체 → 응축 액포 → 분비 알갱이 → 세포 밖)의 표지 분율이 어떻게 이어달리는지 보고, 관찰 시각을 옮겨 세포 단면의 은 알갱이 분포를 확인해 보자. ' +
    '처음 값(k₁ 0.12, k₂ 0.08, k₃ 0.03 min⁻¹, k₄ 0, 순간 펄스)은 예제 1 의 모식 자료(점)를 재현한다(k₄ = 0: 자극이 없으면 알갱이는 쌓여 기다린다). ' +
    '펄스를 길게 하면 여러 구획이 동시에 표지되어 순서가 흐려지고, 비방사성 아미노산을 과량 넣지 않으면 추적 중에도 세포 안에 남은 표지 아미노산이 계속 들어가(시간 상수 20 min 으로 가정) 곡선이 늘어진다. ' +
    'sec 단추는 그 단계의 k 를 0 으로 둔다(제한 온도). 각 구획은 잘 섞여 있고 되돌아가는 흐름이 없다고 가정했다.',
  init: function (api) {
    var NAMES = ['소포체', '골지체', '응축 액포', '분비 알갱이', '세포 밖'];
    var COLS = ['figBlue', 'figGreen', 'figAmber', 'figRed', 'figViolet'];
    var DATA_T = [3, 7, 17, 37, 117];
    var DATA = [[70, 27, 3, 0], [43, 42, 14, 1], [13, 38, 40, 9], [1, 12, 49, 38], [0, 0, 6, 94]];
    var TMAX = 150, DT = 0.05, TAU = 20;
    var st = { k: [0.12, 0.08, 0.03, 0], block: [false, false, false, false], P: 0, excess: true, tObs: 17, data: true };
    var res = null;

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.52; }, label: '구획별 표지 분율의 시간 곡선과 세포 단면의 은 알갱이 분포' });
    var ctx = cv.ctx;

    var sl = [];
    var labs = ['k₁ 소포체 출구', 'k₂ 골지체 출구', 'k₃ 응축 → 알갱이', 'k₄ 분비(세포 밖)'];
    labs.forEach(function (lab, i) {
      sl.push(api.slider({ id: 'mj-pulse-chase-compartments-k' + (i + 1), label: lab, min: i === 3 ? 0 : 0.01, max: 0.5, step: 0.005, value: st.k[i],
        format: function (v) { return v.toFixed(3) + ' min⁻¹'; }, onInput: function (v) { st.k[i] = v; recompute(); } }));
    });
    api.slider({ id: 'mj-pulse-chase-compartments-pulse', label: '펄스 길이', min: 0, max: 30, step: 1, value: 0,
      format: function (v) { return v === 0 ? '순간(모형)' : v + ' min'; }, onInput: function (v) { st.P = v; recompute(); } });
    var tSl = api.slider({ id: 'mj-pulse-chase-compartments-t', label: '관찰 시각(펄스 시작부터)', min: 0, max: TMAX, step: 1, value: st.tObs,
      format: function (v) { return v + ' min'; }, onInput: function (v) { st.tObs = v; draw(); readouts(); } });
    var g = api.group();
    var bEx = api.button('비방사성 아미노산 과량', function (b) { st.excess = !st.excess; b.setAttribute('aria-pressed', st.excess ? 'true' : 'false'); recompute(); }, { toggle: true, pressed: true, parent: g });
    var bD = api.button('예제 1 자료 점', function (b) { st.data = !st.data; b.setAttribute('aria-pressed', st.data ? 'true' : 'false'); draw(); }, { toggle: true, pressed: true, parent: g });
    var g2 = api.group();
    var secLab = ['sec: 출아 막기(k₁)', 'sec: 골지 출구 막기(k₂)', 'sec: 응축 막기(k₃)', 'sec: 분비 막기(k₄)'];
    secLab.forEach(function (lab, i) {
      api.button(lab, function (b) { st.block[i] = !st.block[i]; b.setAttribute('aria-pressed', st.block[i] ? 'true' : 'false'); recompute(); }, { toggle: true, pressed: false, parent: g2 });
    });
    var play = api.button('시간 흐르게', function () {
      if (api.reduced) { st.tObs = TMAX; tSl.set(TMAX); return; }
      if (st.tObs >= TMAX) st.tObs = 0;
      loop.play();
    }, { primary: true });

    var rT = api.readout('소포체 반감기 ln2/k₁');
    var rM = api.readout('골지체 최대 시각');
    var rNow = api.readout('관찰 시각의 분율');

    function kEff(i) { return st.block[i] ? 0 : st.k[i]; }
    function input(t) {
      var P = st.P, v = 0;
      if (P > 0 && t < P) v = 1 / P;
      if (!st.excess && t >= P) v += Math.exp(-(t - P) / TAU) / TAU;
      return v;
    }
    function recompute() {
      var n = Math.round(TMAX / DT), A = [st.P === 0 ? 1 : 0, 0, 0, 0, 0];
      var k = [kEff(0), kEff(1), kEff(2), kEff(3)];
      var out = [A.slice()];
      function f(t, a) {
        return [input(t) - k[0] * a[0], k[0] * a[0] - k[1] * a[1], k[1] * a[1] - k[2] * a[2], k[2] * a[2] - k[3] * a[3], k[3] * a[3]];
      }
      for (var s = 0; s < n; s++) {
        var t = s * DT;
        var k1 = f(t, A), a2 = A.map(function (x, j) { return x + DT / 2 * k1[j]; });
        var k2 = f(t + DT / 2, a2), a3 = A.map(function (x, j) { return x + DT / 2 * k2[j]; });
        var k3 = f(t + DT / 2, a3), a4 = A.map(function (x, j) { return x + DT * k3[j]; });
        var k4 = f(t + DT, a4);
        A = A.map(function (x, j) { return x + DT / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]); });
        if ((s + 1) % 10 === 0) out.push(A.slice());   // 0.5 min 간격 저장
      }
      var total = 1 + (st.excess ? 0 : 1);   // 끝까지 들어갈 표지의 총량(꼬리 포함)
      res = out.map(function (a) { return a.map(function (x) { return x / total; }); });
      draw(); readouts();
    }
    function at(t) { var i = Math.max(0, Math.min(res.length - 1, Math.round(t / 0.5))); return res[i]; }
    function readouts() {
      rT.set(kEff(0) > 0 ? (Math.LN2 / kEff(0)).toFixed(1) + ' min' : '∞ (막힘)');
      var best = 0, bi = 0;
      res.forEach(function (a, i) { if (a[1] > best) { best = a[1]; bi = i; } });
      var tChase = bi * 0.5 - st.P;
      rM.set(best > 1e-4 ? (bi * 0.5).toFixed(1) + ' min (추적 ' + Math.max(0, tChase).toFixed(1) + ' min)' : '–');
      var a = at(st.tObs);
      rNow.set(a.map(function (x, i) { return NAMES[i] + ' ' + Math.round(x * 100); }).join(' · '));
    }
    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      st.tObs = Math.min(TMAX, st.tObs + dt * 12);
      tSl.input.value = Math.round(st.tObs);
      tSl.input.dispatchEvent(new Event('input'));
      if (st.tObs >= TMAX) loop.pause();
    });
    loop.pause();

    function layout() {
      var w = cv.w, h = cv.h;
      return w < 560 ? { g: { x: 0, y: 0, w: w, h: h * 0.56 }, c: { x: 0, y: h * 0.58, w: w, h: h * 0.42 } }
        : { g: { x: 0, y: 0, w: w * 0.6, h: h }, c: { x: w * 0.62, y: 0, w: w * 0.38, h: h } };
    }
    function draw() {
      if (!res) return;
      var T = api.tokens(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      graph(T, L.g); cell(T, L.c);
    }
    function graph(T, r) {
      var l = r.x + 46, R = r.x + r.w - 10, tp = r.y + 26, B = r.y + r.h - 40;
      var sx = function (t) { return l + t / TMAX * (R - l); }, sy = function (v) { return B - v * (B - tp); };
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.strokeStyle = T.rule; ctx.lineWidth = 1;
      ctx.textAlign = 'right';
      [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(function (v) { ctx.beginPath(); ctx.moveTo(l, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); ctx.fillText(v.toFixed(1), l - 5, sy(v) + 4); });
      ctx.textAlign = 'center';
      [0, 30, 60, 90, 120, 150].forEach(function (t) { ctx.fillText(t, sx(t), B + 14); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('펄스 시작부터의 시간 (min)', (l + R) / 2, B + 30);
      ctx.save(); ctx.translate(r.x + 11, (tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('표지 분율', 0, 0); ctx.restore();
      // 펄스 구간
      if (st.P > 0) { ctx.fillStyle = T.figSoftAmber; ctx.fillRect(sx(0), tp, sx(st.P) - sx(0), B - tp); }
      ctx.fillStyle = T.figAmber; ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody;
      ctx.fillText(st.P > 0 ? '펄스 ' + st.P + ' min → 추적' : '순간 펄스 → 추적', l + 4, tp - 8);
      for (var i = 0; i < 5; i++) {
        ctx.beginPath();
        res.forEach(function (a, j) { var x = sx(j * 0.5), y = sy(a[i]); if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        ctx.strokeStyle = T[COLS[i]]; ctx.lineWidth = 2.4; ctx.stroke();
      }
      if (st.data) {
        DATA_T.forEach(function (t, j) {
          DATA[j].forEach(function (v, i) {
            ctx.beginPath(); ctx.arc(sx(t + st.P), sy(v / 100), 3.6, 0, 7);
            ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T[COLS[i]]; ctx.lineWidth = 1.8; ctx.stroke();
          });
        });
      }
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(sx(st.tObs), tp); ctx.lineTo(sx(st.tObs), B); ctx.stroke(); ctx.setLineDash([]);
      // 범례
      var lx = l + 8, ly = tp + 12; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      var colsN = r.w < 380 ? 2 : 3;
      NAMES.forEach(function (n, i) {
        var x = lx + (i % colsN) * (r.w < 380 ? 92 : 86), y = ly + Math.floor(i / colsN) * 15 + 6;
        x = R - (colsN - i % colsN) * (r.w < 380 ? 92 : 86);
        ctx.fillStyle = T[COLS[i]]; ctx.fillRect(x, y - 4, 12, 3); ctx.fillStyle = T.figInk; ctx.fillText(n, x + 16, y);
      });
    }
    var spots = null;
    function makeSpots(r) {
      var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
      var S = [[], [], [], [], []];
      for (var n = 0; n < 60; n++) {
        S[0].push([0.12 + 0.76 * rnd(), 0.80 + 0.13 * rnd()]);
        S[1].push([0.25 + 0.5 * rnd(), 0.58 + 0.08 * rnd()]);
        var c = n % 2; S[2].push([(c ? 0.68 : 0.32) + 0.08 * (rnd() - 0.5), 0.46 + 0.06 * (rnd() - 0.5)]);
        var gI = n % 6; S[3].push([0.2 + 0.12 * gI + 0.05 * (rnd() - 0.5), (gI % 2 ? 0.27 : 0.33) + 0.05 * (rnd() - 0.5)]);
        S[4].push([0.12 + 0.76 * rnd(), 0.07 + 0.07 * rnd()]);
      }
      return S;
    }
    function cell(T, r) {
      var pad = 12, x0 = r.x + pad, y0 = r.y + 20, w = Math.min(r.w - 2 * pad, 300), h = r.h - 34;
      x0 = r.x + (r.w - w) / 2;
      var X = function (u) { return x0 + u * w; }, Y = function (v) { return y0 + v * h; };
      ctx.fillStyle = T.figSoftTeal; ctx.fillRect(X(0.04), Y(0.02), w * 0.92, h * 0.15);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 2; ctx.fillStyle = T.figPanel;
      ctx.beginPath(); ctx.rect(X(0.06), Y(0.17), w * 0.88, h * 0.8); ctx.fill(); ctx.stroke();
      // 구조
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2;
      for (var k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(X(0.1), Y(0.8 + k * 0.04)); ctx.lineTo(X(0.9), Y(0.8 + k * 0.04)); ctx.stroke(); }
      ctx.strokeStyle = T.figGreen;
      for (k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(X(0.25), Y(0.6 + k * 0.03)); ctx.quadraticCurveTo(X(0.5), Y(0.55 + k * 0.03), X(0.75), Y(0.6 + k * 0.03)); ctx.stroke(); }
      ctx.strokeStyle = T.figAmber; ctx.fillStyle = T.figSoftAmber;
      [0.32, 0.68].forEach(function (u) { ctx.beginPath(); ctx.arc(X(u), Y(0.46), Math.min(w, h) * 0.06, 0, 7); ctx.fill(); ctx.stroke(); });
      ctx.strokeStyle = T.figRed; ctx.fillStyle = T.figSoftRed;
      for (k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(X(0.2 + 0.12 * k), Y(k % 2 ? 0.27 : 0.33), Math.min(w, h) * 0.045, 0, 7); ctx.fill(); ctx.stroke(); }
      if (!spots) spots = makeSpots(r);
      var a = at(st.tObs), N = 60;
      ctx.fillStyle = T.figInk;
      for (var i = 0; i < 5; i++) {
        var n = Math.round(a[i] * N);
        for (var j = 0; j < n; j++) { ctx.beginPath(); ctx.arc(X(spots[i][j][0]), Y(spots[i][j][1]), 2.4, 0, 7); ctx.fill(); }
      }
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('내강(세포 밖)', X(0.06), Y(0.12));
      ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody;
      ctx.fillText('관찰 시각 ' + Math.round(st.tObs) + ' min 의 은 알갱이(모식)', r.x + r.w / 2, r.y + 12);
    }
    api.onResize(draw);
    recompute();
  },
});
