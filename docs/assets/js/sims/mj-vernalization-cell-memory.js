/* 식물생리학 7 ⑤ 춘화의 세포 기억: 뿌리 끝 세포 격자에서 FLC 대립유전자가 추위 동안 확률적으로 꺼지고(디지털),
   따뜻해진 뒤 세포 분열로 그 상태가 물려져 줄무늬가 생기는 것을 보여 준다. 아날로그 모형과 견줄 수 있다 */
Sims.register('mj-vernalization-cell-memory', {
  title: '춘화의 세포 기억 — 디지털 침묵과 세포 계통',
  caption: '모형: 세포 20 줄 × 18 층의 뿌리 끝을 본다(아래 4 층이 분열 조직). 추위 동안 켜진 FLC 대립유전자 하나하나가 하루에 확률 1 − e^(−k)(k 가 작으면 거의 k)로 꺼진다(세포마다, 대립유전자마다 따로). 그래서 켜진 대립유전자 비율의 기댓값이 정확히 e^(−kt) 이다. 추위 동안에는 분열하지 않는다고 단순화했다. 따뜻해지면 4 주 동안 분열 조직 세포가 하루에 0.15 의 확률로 분열하고, 딸세포가 위의 세포들을 한 칸씩 밀어 올린다. 딸세포는 어미의 상태를 물려받지만, 꺼진 대립유전자는 분열 때 확률 0.5 × (1 − 되먹임 세기)로 다시 켜진다(되먹임 1 이면 기억이 완전히 유지된다). 세포의 FLC 는 켜진 대립유전자의 비율(0, ½, 1)이다. "아날로그로 비교"를 켜면 모든 세포의 FLC 가 하루에 비율 k 로 조금씩 줄어든다. 가운데 그래프의 점은 보이는 세포 전체의 평균 FLC, 실선은 e^(−kt), 점선은 직선 1 − kt 이다. 오른쪽은 세포별 FLC 의 분포이다. 되먹임이 1 이어도 따뜻한 동안 보이는 세포의 평균이 조금 오르내리는 것은, 분열 조직 몇 층의 상태가 위로 복제되어 표본이 바뀌기 때문이다(세포 계통의 표류).',
  init: function (api) {
    var C = 20, R = 18, MER = 4, PDIV = 0.15, WARM = 28;
    var st = { k: 0.025, cold: 8, s: 1, al: 1, analog: false };
    var seed = 12345;
    function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    var cols, day, trace, running = false, acc = 0, nDiv = 0;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.5; }, label: '뿌리 끝 세포 격자의 FLC 켜짐·꺼짐, 평균 FLC 의 시간 변화, 세포별 FLC 분포' });
    var ctx = cv.ctx;
    var rT = api.readout('경과 ');
    var rM = api.readout('평균 FLC ');
    var rF = api.readout('완전히 꺼진 세포 ');
    var rE = api.readout('e^(−kt) ');
    var g1 = api.group();
    api.slider({ parent: g1, id: 'mj-vernalization-cell-memory-k', label: '전환 속도 k (d⁻¹)', min: 0.005, max: 0.06, step: 0.0005, value: st.k, format: function (v) { return v.toFixed(4); }, onInput: function (v) { st.k = v; restart(); } });
    api.slider({ parent: g1, id: 'mj-vernalization-cell-memory-cold', label: '추위 기간 (주)', min: 1, max: 20, step: 1, value: st.cold, format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.cold = v; restart(); } });
    api.slider({ parent: g1, id: 'mj-vernalization-cell-memory-s', label: '분열 때 되먹임 세기(기억 유지)', min: 0, max: 1, step: 0.05, value: st.s, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.s = v; restart(); } });
    var g2 = api.group();
    var bA1 = api.button('대립유전자 1 개', function () { st.al = 1; bA1.setAttribute('aria-pressed', 'true'); bA2.setAttribute('aria-pressed', 'false'); restart(); }, { parent: g2, toggle: true, pressed: true });
    var bA2 = api.button('대립유전자 2 개', function () { st.al = 2; bA1.setAttribute('aria-pressed', 'false'); bA2.setAttribute('aria-pressed', 'true'); restart(); }, { parent: g2, toggle: true, pressed: false });
    api.button('아날로그로 비교', function (b) { st.analog = !st.analog; b.setAttribute('aria-pressed', st.analog ? 'true' : 'false'); restart(); }, { parent: g2, toggle: true, pressed: false });
    var g3 = api.group();
    var bRun = api.button('실행(추위 → 따뜻 4 주)', function () { start(); }, { parent: g3, primary: true });
    api.button('처음으로', function () { restart(); }, { parent: g3 });

    function newCell() { var a = []; for (var i = 0; i < st.al; i++) a.push(1); return { a: a, v: 1 }; }
    function level(c) { if (st.analog) return c.v; var s = 0; for (var i = 0; i < c.a.length; i++) s += c.a[i]; return s / c.a.length; }
    function restart() {
      seed = 12345; running = false; L.pause(); acc = 0; nDiv = 0;
      cols = []; for (var j = 0; j < C; j++) { var col = []; for (var i = 0; i < R; i++) col.push(newCell()); cols.push(col); }
      day = 0; trace = [];
      bRun.textContent = '실행(추위 → 따뜻 4 주)';
      update(); draw();
    }
    function mean() { var s = 0; cols.forEach(function (c) { c.forEach(function (x) { s += level(x); }); }); return s / (C * R); }
    function stepDay() {
      var cold = day < st.cold * 7, q = 0.5 * (1 - st.s), pOff = 1 - Math.exp(-st.k);
      if (cold) {
        cols.forEach(function (col) { col.forEach(function (c) {
          if (st.analog) c.v *= Math.exp(-st.k);
          else for (var i = 0; i < c.a.length; i++) if (c.a[i] && rnd() < pOff) c.a[i] = 0;
        }); });
      } else {
        cols.forEach(function (col) {
          for (var i = MER - 1; i >= 0; i--) {
            if (rnd() < PDIV) {
              var m = col[i], d = { a: m.a.slice(), v: m.v };
              [m, d].forEach(function (c) {
                if (st.analog) c.v += q * (1 - c.v);
                else for (var k = 0; k < c.a.length; k++) if (!c.a[k] && rnd() < q) c.a[k] = 1;
              });
              col.splice(i + 1, 0, d); col.length = R; nDiv++;
            }
          }
        });
      }
      day++;
      trace.push({ d: day, m: mean() });
    }
    function total() { return st.cold * 7 + WARM; }
    function start() {
      if (day >= total()) restart();
      if (trace.length === 0) trace.push({ d: 0, m: mean() });
      if (api.reduced) { while (day < total()) stepDay(); update(); draw(); return; }
      running = true; bRun.textContent = '실행 중…'; L.play();
    }
    var L = api.loop(function (dt) {
      if (!running) { L.pause(); return; }
      acc += dt * 10;  // 1 초에 10 일
      while (acc >= 1 && day < total()) { stepDay(); acc -= 1; }
      if (day >= total()) { running = false; bRun.textContent = '다시 실행'; L.pause(); }
      update(); draw();
    });
    function update() {
      var cold = st.cold * 7;
      rT.set(day === 0 ? '0 일(추위 전)' : (day <= cold ? '추위 ' + (day / 7).toFixed(1) + ' 주' : '추위 ' + st.cold + ' 주 + 따뜻 ' + ((day - cold) / 7).toFixed(1) + ' 주'));
      var m = mean(), off = 0;
      cols.forEach(function (c) { c.forEach(function (x) { if (level(x) < 0.01) off++; }); });
      rM.set(m.toFixed(2));
      rF.set((100 * off / (C * R)).toFixed(0) + ' %');
      rE.set(Math.exp(-st.k * Math.min(day, cold)).toFixed(2));
    }

    function txt(s, x, y, col, al, sz, T, bold) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (bold ? '600 ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.fillText(String(s).replace(/-/g, '−'), x, y); }
    function hexMix(a, b, t) {
      function p(c) { var m = /^#?([0-9a-f]{6})$/i.exec(c.trim()); if (m) return [0, 2, 4].map(function (i) { return parseInt(m[1].substr(i, 2), 16); }); m = /rgba?\(([^)]+)\)/.exec(c); return m ? m[1].split(/[ ,\/]+/).map(parseFloat).slice(0, 3) : [128, 128, 128]; }
      var A = p(a), B = p(b);
      return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(A[i] + (B[i] - A[i]) * t); }).join(',') + ')';
    }
    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      ctx.clearRect(0, 0, W, H);
      var rG, rP, rH;
      if (narrow) {
        var gh = H * 0.5;
        rG = { x: 20, y: 24, w: W * 0.55, h: gh - 60 };
        rH = { x: W * 0.55 + 70, y: 40, w: W - (W * 0.55 + 70) - 12, h: gh - 110 };
        rP = { x: 44, y: gh + 30, w: W - 60, h: H - gh - 76 };
      } else {
        rG = { x: 20, y: 24, w: W * 0.3, h: H - 70 };
        rP = { x: W * 0.3 + 80, y: 24, w: W * 0.4 - 70, h: H - 70 };
        rH = { x: W * 0.7 + 60, y: 24, w: W * 0.3 - 74, h: H - 70 };
      }
      drawGrid(rG, T); drawPlot(rP, T); drawHist(rH, T, narrow);
    }
    function drawGrid(r, T) {
      var cw = r.w / C, ch = (r.h - 16) / R;
      for (var j = 0; j < C; j++) for (var i = 0; i < R; i++) {
        var lv = level(cols[j][i]);
        ctx.fillStyle = hexMix(T.figLine, T.figGreen, lv);
        ctx.fillRect(r.x + j * cw + 0.5, r.y + (R - 1 - i) * ch + 0.5, cw - 1, ch - 1);
      }
      // 분열 조직 표시와 뿌리골무
      var yM = r.y + (R - MER) * ch;
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2; ctx.setLineDash([5, 3]);
      ctx.strokeRect(r.x, yM, r.w, MER * ch); ctx.setLineDash([]);
      ctx.fillStyle = T.figSoftAmber; ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(r.x, r.y + R * ch + 1); ctx.quadraticCurveTo(r.x + r.w / 2, r.y + R * ch + 30, r.x + r.w, r.y + R * ch + 1); ctx.closePath(); ctx.fill(); ctx.stroke();
      txt('주황 점선 안: 분열 조직, 그 아래 뿌리 끝', r.x + r.w / 2, r.y + R * ch + 44, T.figAmber, 'center', 11, T);
      txt('세포 격자(초록 = FLC 켜짐)', r.x, r.y - 8, T.figInk, 'left', 12, T, true);
    }
    function drawPlot(r, T) {
      var tw = total() / 7, cold = st.cold;
      function X(w) { return r.x + w / tw * r.w; }
      function Y(v) { return r.y + r.h - v * r.h; }
      ctx.fillStyle = T.figSoftBlue; ctx.fillRect(X(0), r.y, X(cold) - X(0), r.h);
      ctx.lineWidth = 1;
      for (var v = 0; v <= 1.001; v += 0.25) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(r.x, Y(v)); ctx.lineTo(r.x + r.w, Y(v)); ctx.stroke(); txt(v.toFixed(2), r.x - 5, Y(v) + 4, T.figMuted, 'right', 11, T); }
      var stp = tw > 16 ? 4 : 2;
      for (var w = 0; w <= tw + 1e-9; w += stp) { ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(X(w), r.y + r.h); ctx.lineTo(X(w), r.y + r.h + 4); ctx.stroke(); txt(String(w), X(w), r.y + r.h + 16, T.figMuted, 'center', 11, T); }
      ctx.strokeStyle = T.figInk; ctx.strokeRect(r.x, r.y, r.w, r.h);
      txt('평균 FLC (춘화 전 = 1)', r.x, r.y - 8, T.figInk, 'left', 12, T, true);
      txt('시간 (주) — 파란 바탕: 추위', r.x + r.w, r.y + r.h + 32, T.figMuted, 'right', 11, T);
      if (!trace.length) { txt('"실행"을 누르면 점이 찍힌다', r.x + r.w / 2, Y(0.5), T.figMuted, 'center', 12, T); return; }
      // 이론선: 지금까지 진행한 구간만
      var dmax = Math.min(day, cold * 7);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath();
      for (var d = 0; d <= dmax; d++) { var px = X(d / 7), py = Y(Math.exp(-st.k * d)); if (d) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
      ctx.stroke();
      ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5; ctx.beginPath();
      var dl = Math.min(dmax, 1 / st.k);
      ctx.moveTo(X(0), Y(1)); ctx.lineTo(X(dl / 7), Y(1 - st.k * dl)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = st.analog ? T.figViolet : T.figGreen;
      trace.forEach(function (p) { ctx.beginPath(); ctx.arc(X(p.d / 7), Y(p.m), 2.2, 0, 2 * Math.PI); ctx.fill(); });
      txt(st.analog ? '점: 아날로그 모형' : '점: 디지털 모형', r.x + r.w - 6, r.y + 16, st.analog ? T.figViolet : T.figGreen, 'right', 11, T, true);
      txt('실선 e^(−kt), 점선 1 − kt', r.x + r.w - 6, r.y + 32, T.figInk, 'right', 11, T);
    }
    function drawHist(r, T, narrow) {
      var NB = 11, cnt = []; for (var b = 0; b < NB; b++) cnt.push(0);
      cols.forEach(function (c) { c.forEach(function (x) { cnt[Math.round(level(x) * (NB - 1))]++; }); });
      var N = C * R;
      function X(v) { return r.x + v * r.w; }
      function Y(f) { return r.y + r.h - f * r.h; }
      ctx.lineWidth = 1;
      for (var f = 0; f <= 1.001; f += 0.25) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(r.x, Y(f)); ctx.lineTo(r.x + r.w, Y(f)); ctx.stroke(); txt((100 * f).toFixed(0), r.x - 5, Y(f) + 4, T.figMuted, 'right', 11, T); }
      var bw = r.w / NB;
      for (b = 0; b < NB; b++) {
        var fr = cnt[b] / N;
        ctx.fillStyle = hexMix(T.figLine, T.figGreen, b / (NB - 1));
        ctx.fillRect(r.x + b * bw + 1, Y(fr), bw - 2, fr * r.h);
      }
      ctx.strokeStyle = T.figInk; ctx.strokeRect(r.x, r.y, r.w, r.h);
      [0, 0.5, 1].forEach(function (v) { txt(String(v), X((Math.round(v * (NB - 1)) + 0.5) / NB), r.y + r.h + 16, T.figMuted, 'center', 11, T); });
      txt('세포의 FLC', r.x + r.w, r.y + r.h + 32, T.figMuted, 'right', 11, T);
      txt(narrow ? '세포 분포 (%)' : '세포별 FLC 분포 (%)', r.x - (narrow ? 30 : 0), r.y - 8, T.figInk, 'left', 12, T, true);
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    restart();
  }
});
