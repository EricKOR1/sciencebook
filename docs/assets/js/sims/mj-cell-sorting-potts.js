/* cbio-9 ② 세포 분류의 셀룰러 포츠 모형(그라너–글레이저 꼴).
   격자 칸마다 세포 번호 σ 가 있고, 이웃 칸의 번호를 베껴 오는 시도를 메트로폴리스 규칙(min(1, e^(−ΔH/T)))으로 받아들인다.
   H = Σ_이웃 쌍(σ≠σ') J(τ,τ') + λ Σ_세포 (a − A₀)².  접촉 에너지는 J = C − w (세포–세포), J = C/2 (세포–배지)로 두어
   γ_A = w_AA/2, γ_B = w_BB/2, γ_AB = (w_AA + w_BB)/2 − w_AB 가 되게 했다(본문 ②의 차등 부착 가설과 같은 계면 장력). C 는 겉질 장력(둘레 비용). */
(function () {
  // ── 계산 핵심(검산 스크립트가 node 에서 그대로 불러 쓴다)
  var NB8 = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];
  function makeModel(G, nCells, A0, rnd) {
    var sig = new Int32Array(G * G), type = new Int8Array(nCells + 1), area = new Int32Array(nCells + 1);
    // 둥근 덩어리 안에 무작위 씨앗을 뿌리고 보로노이로 나눈다
    var R = Math.sqrt(nCells * A0 / Math.PI), c = (G - 1) / 2, seeds = [];
    while (seeds.length < nCells) {
      var x = c + (rnd() * 2 - 1) * R, y = c + (rnd() * 2 - 1) * R;
      if ((x - c) * (x - c) + (y - c) * (y - c) <= R * R) seeds.push([x, y]);
    }
    for (var k = 1; k <= nCells; k++) type[k] = k <= nCells / 2 ? 1 : 2;
    for (var i = 0; i < G; i++) for (var j = 0; j < G; j++) {
      var dx = i - c, dy = j - c;
      if (dx * dx + dy * dy > R * R) continue;
      var best = 0, bd = 1e9;
      for (k = 0; k < nCells; k++) { var d = (seeds[k][0] - i) * (seeds[k][0] - i) + (seeds[k][1] - j) * (seeds[k][1] - j); if (d < bd) { bd = d; best = k + 1; } }
      sig[j * G + i] = best; area[best]++;
    }
    return { G: G, n: nCells, sig: sig, type: type, area: area, A0: A0, t: 0 };
  }
  function Jtable(p) {   // p: {wAA, wBB, wAB, C}; 행·열 0 배지, 1 A, 2 B
    var C = p.C;
    return [[0, C / 2, C / 2], [C / 2, C - p.wAA, C - p.wAB], [C / 2, C - p.wAB, C - p.wBB]];
  }
  function sweep(m, J, T, lam, rnd) {   // 칸 수만큼 베끼기 시도 = 1 MCS
    var G = m.G, N = G * G, sig = m.sig, type = m.type, area = m.area, A0 = m.A0;
    for (var n = 0; n < N; n++) {
      var i = 1 + ((rnd() * (G - 2)) | 0), j = 1 + ((rnd() * (G - 2)) | 0), s = j * G + i;
      var nb = NB8[(rnd() * 8) | 0], t = (j + nb[1]) * G + i + nb[0];
      var a = sig[s], b = sig[t];
      if (a === b) continue;
      if (a > 0 && area[a] <= 1) continue;           // 세포가 사라지지 않게
      var ta = type[a], tb = type[b], dH = 0;
      for (var k = 0; k < 8; k++) {
        var q = sig[s + NB8[k][1] * G + NB8[k][0]], tq = type[q];
        if (q !== a) dH -= J[ta][tq];
        if (q !== b) dH += J[tb][tq];
      }
      if (a > 0) dH += lam * (1 - 2 * (area[a] - A0));
      if (b > 0) dH += lam * (1 + 2 * (area[b] - A0));
      if (dH <= 0 || (T > 0 && rnd() < Math.exp(-dH / T))) {
        sig[s] = b;
        if (a > 0) area[a]--;
        if (b > 0) area[b]++;
      }
    }
    m.t++;
  }
  function measure(m) {   // 4-이웃 경계 길이: A–B, A–배지, B–배지
    var G = m.G, sig = m.sig, type = m.type, ab = 0, am = 0, bm = 0;
    for (var j = 0; j < G - 1; j++) for (var i = 0; i < G - 1; i++) {
      var s = j * G + i, ts = type[sig[s]];
      [s + 1, s + G].forEach(function (u) {
        if (sig[u] === sig[s]) return;
        var tu = type[sig[u]], lo = Math.min(ts, tu), hi = Math.max(ts, tu);
        if (lo === 1 && hi === 2) ab++; else if (lo === 0 && hi === 1) am++; else if (lo === 0 && hi === 2) bm++;
      });
    }
    return { ab: ab, am: am, bm: bm };
  }
  function classify(p) {   // 본문 ②의 표
    var strong = p.wAA >= p.wBB ? 'A' : 'B', weakT = strong === 'A' ? 'B' : 'A';
    var avg = (p.wAA + p.wBB) / 2, weak = Math.min(p.wAA, p.wBB);
    if (p.wAB >= avg) return { key: 'mix', text: '섞인 채로 남음 (w_AB ≥ 평균)' };
    if (p.wAB >= weak) return { key: 'engulf', text: strong + ' 가 안, ' + weakT + ' 가 바깥 — 완전히 감싸기' };
    if (p.wAB > 0) return { key: 'partial', text: '부분 감싸기 (0 < w_AB < 약한 쪽 w)' };
    return { key: 'separate', text: '완전히 갈라섬 (w_AB ≤ 0)' };
  }
  var core = { makeModel: makeModel, Jtable: Jtable, sweep: sweep, measure: measure, classify: classify };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-cell-sorting-potts', {
    title: '세포 분류의 셀룰러 포츠 모형',
    caption: '격자 칸을 차지한 세포(진한 파랑 A, 연한 주황 B)가 이웃 칸을 하나씩 빼앗고 내주며 움직인다. 바꾸기는 에너지 변화 ΔH 에 대해 확률 min(1, e^(−ΔH/T))로 받아들이고, '
      + '접촉 에너지는 J = C − w(세포–세포), C/2(세포–배지)로 두어 본문 ②의 계면 장력 γ_A = w_AA/2, γ_AB = (w_AA + w_BB)/2 − w_AB 와 같게 했다. '
      + '네 단추로 섞임·완전 감싸기·부분 감싸기·분리를 차례로 보고, 부착 일 슬라이더를 움직여 위의 판정(본문의 표)이 바뀌는 경계를 찾아보자. 운동성 T 를 0 가까이 내리면 세포가 이웃을 바꾸지 못해 분류가 멈춘다(갇힘). '
      + '겉질 장력 C 는 판정에는 들어가지 않고 세포 모양과 분류 속도를 바꾼다. 세포 넓이는 λ(a − A₀)² 로 묶었고, 2차원 격자 모형이라 경계에 요동이 남는다. w_AB = 0 은 갈라섬과 부분 감싸기의 경계(γ_AB = γ_A + γ_B)라 두 덩어리가 붙은 채 남기 쉬우므로, 분리를 또렷하게 보이려고 w_AB 만 0 아래(−0.4)까지 내릴 수 있게 했다. '
      + '배치가 자리 잡기까지 1만~3만 MCS(보통 속도로 10~20초)가 걸리니 읽기 값의 MCS 수를 보며 기다리거나 \'2000 MCS\' 단추로 빨리 감자. 섞임에서는 A–B 경계가 오히려 처음보다 늘어나고, 분리에서는 두 덩어리가 점처럼 맞닿은 채 남기도 한다.',
    init: function (api) {
      var G = 64, NC = 60, A0 = 30, LAM = 1;
      var p = { wAA: 1.6, wBB: 0.6, wAB: 0.8, C: 4, T: 2 };
      var st = { run: !api.reduced, rate: 2000 };
      var m, J, hist = [], ab0 = 1;
      function rnd() { return Math.random(); }
      function reset() { m = makeModel(G, NC, A0, rnd); J = Jtable(p); hist = []; var q = measure(m); ab0 = Math.max(1, q.ab); hist.push([0, q.ab]); }
      function setJ() { J = Jtable(p); show(); }

      var rCond = api.readout('표의 판정: ');
      var rGam = api.readout('γ_A, γ_B, γ_AB = ');
      var rB = api.readout('A–B 경계 / 처음, MCS = ');
      function sl(key, label, min, max, step) {
        return api.slider({ id: 'mj-cell-sorting-potts-' + key, label: label, min: min, max: max, step: step, value: p[key],
          format: function (v) { return (+v).toFixed(2).replace('-', '−'); }, onInput: function (v) { p[key] = +v; setJ(); } });
      }
      var sAA = sl('wAA', '부착 일 w_AA', 0, 2, 0.05);
      var sBB = sl('wBB', '부착 일 w_BB', 0, 2, 0.05);
      var sAB = sl('wAB', '부착 일 w_AB', -0.4, 2, 0.05);
      var sT = sl('T', '운동성(요동) T', 0, 4, 0.05);
      var sC = sl('C', '겉질 장력 C', 2.5, 6, 0.1);
      var g1 = api.group();
      api.button('다시 섞기', function () { reset(); show(); }, { parent: g1 });
      api.button(st.run ? '멈춤' : '재개', function (b) { st.run = !st.run; b.textContent = st.run ? '멈춤' : '재개'; if (st.run) loop.play(); else loop.pause(); }, { parent: g1 });
      api.button('2000 MCS', function () { for (var k = 0; k < 2000; k++) step(); show(); }, { parent: g1 });
      var g2 = api.group();
      function preset(a, b, c) { p.wAA = a; p.wBB = b; p.wAB = c; p.T = 2; sAA.set(a); sBB.set(b); sAB.set(c); sT.set(2); reset(); setJ(); }
      api.button('섞임', function () { preset(1.2, 0.6, 1.2); }, { parent: g2 });
      api.button('완전 감싸기', function () { preset(1.6, 0.6, 0.8); }, { parent: g2 });
      api.button('부분 감싸기', function () { preset(1.6, 0.8, 0.3); }, { parent: g2 });
      api.button('분리', function () { preset(2.0, 1.2, -0.4); }, { parent: g2 });

      function step() {
        sweep(m, J, p.T, LAM, rnd);
        if (m.t % 10 === 0) { hist.push([m.t, measure(m).ab]); if (hist.length > 600) hist = hist.filter(function (_, k) { return k % 2 === 0; }); }
      }
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.55; }, label: '세포 응집체의 배치와 A–B 경계 길이의 시간 변화' });
      var ctx = cv.ctx, off = document.createElement('canvas'), octx = off.getContext('2d'), img = null, cache = {};
      function rgb(col) {
        if (cache[col]) return cache[col];
        var c = document.createElement('canvas'); c.width = c.height = 1; var x = c.getContext('2d');
        x.fillStyle = col; x.fillRect(0, 0, 1, 1); var d = x.getImageData(0, 0, 1, 1).data;
        return (cache[col] = [d[0], d[1], d[2]]);
      }
      function txt(T, s, x, y, col, al, size) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (size || 12) + 'px ' + T.fontBody; ctx.fillText(s, x, y); }
      function f2(v) { return v.toFixed(2).replace('-', '−'); }
      function show() {
        var c = classify(p), q = hist.length ? hist[hist.length - 1][1] : 0;
        rCond.set(c.text + (p.T < 0.15 ? ' — 운동성이 거의 없어 멈춤' : ''));
        rGam.set(f2(p.wAA / 2) + ', ' + f2(p.wBB / 2) + ', ' + f2((p.wAA + p.wBB) / 2 - p.wAB));
        rB.set((q / ab0).toFixed(2) + ', ' + m.t);
        draw();
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, wide = w >= 560;
        ctx.clearRect(0, 0, w, h);
        var side, x0, y0, Gr;
        if (wide) { side = Math.min(h - 10, w * 0.5); x0 = 6; y0 = (h - side) / 2; Gr = { x: side + 64, y: 30, w: w - side - 80, h: h - 76 }; }
        else { side = Math.min(w - 12, h * 0.62); x0 = (w - side) / 2; y0 = 6; Gr = { x: 52, y: side + 34, w: w - 68, h: h - side - 80 }; }
        // 격자: 세포 안은 종류 색, 세포 경계는 어둡게
        if (off.width !== G) { off.width = off.height = G; img = null; }
        if (!img) img = octx.createImageData(G, G);
        var cA = rgb(T.figBlue), cB = rgb(T.figSoftAmber), cM = rgb(T.figPaper), cE = rgb(T.figInk), cBe = rgb(T.figAmber), d = img.data, sig = m.sig;
        for (var j = 0; j < G; j++) for (var i = 0; i < G; i++) {
          var s = j * G + i, a = sig[s], ty = m.type[a], col = ty === 1 ? cA : ty === 2 ? cB : cM;
          if (a > 0 && i < G - 1 && j < G - 1 && (sig[s + 1] !== a || sig[s + G] !== a)) col = ty === 1 ? cE : cBe;
          d[4 * s] = col[0]; d[4 * s + 1] = col[1]; d[4 * s + 2] = col[2]; d[4 * s + 3] = 255;
        }
        octx.putImageData(img, 0, 0);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(off, x0, y0, side, side);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, side - 1, side - 1);
        // A–B 경계 길이 그래프
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(Gr.x, Gr.y); ctx.lineTo(Gr.x, Gr.y + Gr.h); ctx.lineTo(Gr.x + Gr.w, Gr.y + Gr.h); ctx.stroke();
        var tmax = Math.max(20000, hist.length ? hist[hist.length - 1][0] : 0);
        var ymx = 1.2; hist.forEach(function (q) { ymx = Math.max(ymx, q[1] / ab0 * 1.05); });
        var Y = function (v) { return Gr.y + Gr.h - (v / ab0) / ymx * Gr.h; };
        [0, 0.5, 1, 1.5, 2, 2.5].filter(function (v) { return v <= ymx; }).forEach(function (v) {
          ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(Gr.x, Y(v * ab0)); ctx.lineTo(Gr.x + Gr.w, Y(v * ab0)); ctx.stroke(); ctx.setLineDash([]);
          txt(T, String(v), Gr.x - 6, Y(v * ab0) + 4, T.figMuted, 'right', 11);
        });
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath();
        hist.forEach(function (q, k) { var x = Gr.x + q[0] / tmax * Gr.w, y = Y(q[1]); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        ctx.stroke();
        txt(T, 'A–B 경계 길이 (처음 = 1)', Gr.x, Gr.y - 12, T.figRed, 'left', 12);
        txt(T, '0', Gr.x, Gr.y + Gr.h + 15, T.figMuted, 'center', 11);
        txt(T, String(tmax), Gr.x + Gr.w, Gr.y + Gr.h + 15, T.figMuted, 'right', 11);
        txt(T, 'MCS(세포 운동 단계)', Gr.x + Gr.w / 2, Gr.y + Gr.h + 15, T.figMuted, 'center', 11);
        // 범례
        var ly = Gr.y + Gr.h + 36;
        ctx.fillStyle = T.figBlue; ctx.fillRect(Gr.x, ly - 10, 12, 12);
        txt(T, 'A', Gr.x + 17, ly, T.figInk, 'left', 12);
        ctx.fillStyle = T.figSoftAmber; ctx.fillRect(Gr.x + 40, ly - 10, 12, 12); ctx.strokeStyle = T.figAmber; ctx.strokeRect(Gr.x + 40.5, ly - 9.5, 11, 11);
        txt(T, 'B', Gr.x + 57, ly, T.figInk, 'left', 12);
      }
      var debt = 0;
      var loop = api.loop(function (dt) {
        if (!(dt > 0)) return;
        debt = Math.min(debt + dt * st.rate, 120);
        var t0 = performance.now();
        while (debt >= 1 && performance.now() - t0 < 25) { step(); debt -= 1; }
        show();
      });
      reset();
      if (!st.run) { loop.pause(); }
      api.onResize(show);
      show();
    },
  });
})();
