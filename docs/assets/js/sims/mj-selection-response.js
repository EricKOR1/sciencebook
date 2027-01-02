/* 유전학 6 양적 유전학: 인위 선발 모의실험 — 여러 자리의 멘델 유전자 + 환경, 절단 선발, R = h²S 예측과 실제 반응, 실현 유전율, 상가 분산의 소진 */
(function () {
  function mulberry(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function normal(R) { var u = R() || 1e-12, v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  // 한 계통(집단): 개체 N, 자리 L, 자리마다 증가 대립유전자 개수(0·1·2). 유전자형 값 −a, d·a, +a (a = 1)
  function Line(o, R, dir) {
    var L = o.L, N = o.N, g = new Uint8Array(N * L), i;
    for (i = 0; i < N * L; i++) g[i] = (R() < 0.5 ? 1 : 0) + (R() < 0.5 ? 1 : 0);      // 처음 빈도 p = 0.5, 하디–바인베르크
    return { o: o, R: R, dir: dir, g: g, P: new Float64Array(N), hist: [] };
  }
  function vgParts(line) {                                   // 대립유전자 빈도로 본 V_A, V_D(하디–바인베르크 가정), 고정 자리 수, 평균 빈도
    var o = line.o, L = o.L, N = o.N, d = o.d, VA = 0, VD = 0, fixed = 0, pbar = 0;
    for (var l = 0; l < L; l++) {
      var s = 0; for (var i = 0; i < N; i++) s += line.g[i * L + l];
      var p = s / (2 * N), q = 1 - p, al = 1 + d * (q - p);
      VA += 2 * p * q * al * al; VD += Math.pow(2 * p * q * d, 2);
      if (p === 0 || p === 1) fixed++;
      pbar += p;
    }
    return { VA: VA, VD: VD, fixed: fixed, pbar: pbar / L };
  }
  function phenotype(line) {
    var o = line.o, L = o.L, N = o.N, sE = Math.sqrt(o.VE), m = 0, v = 0, i;
    for (i = 0; i < N; i++) {
      var G = 0;
      for (var l = 0; l < L; l++) { var c = line.g[i * L + l]; G += c === 2 ? 1 : (c === 1 ? o.d : -1); }
      line.P[i] = G + sE * normal(line.R);
      m += line.P[i];
    }
    m /= N;
    for (i = 0; i < N; i++) v += (line.P[i] - m) * (line.P[i] - m);
    return { mean: m, VP: v / (N - 1) };
  }
  // 한 세대: 표현형을 만들고, 위(또는 아래) frac 를 골라 무작위 짝짓기로 N 개체를 낳는다
  function generation(line) {
    var o = line.o, L = o.L, N = o.N, R = line.R;
    var ph = phenotype(line), vp = vgParts(line);
    var idx = []; for (var i = 0; i < N; i++) idx.push(i);
    idx.sort(function (a, b) { return line.dir * (line.P[b] - line.P[a]); });
    var k = Math.max(2, Math.round(o.frac * N)), sel = idx.slice(0, k), ms = 0;
    for (i = 0; i < k; i++) ms += line.P[sel[i]];
    ms /= k;
    var thr = (line.P[sel[k - 1]] + line.P[idx[Math.min(k, N - 1)]]) / 2;
    var rec = { mean: ph.mean, VP: ph.VP, VA: vp.VA, VD: vp.VD, fixed: vp.fixed, pbar: vp.pbar, S: ms - ph.mean, h2: ph.VP > 0 ? vp.VA / ph.VP : 0, thr: thr, P: Array.prototype.slice.call(line.P) };
    rec.pred = rec.h2 * rec.S;
    line.hist.push(rec);
    var ng = new Uint8Array(N * L);
    for (i = 0; i < N; i++) {
      var a = sel[Math.floor(R() * k)], b; do { b = sel[Math.floor(R() * k)]; } while (b === a);
      for (var l = 0; l < L; l++) {
        var ca = line.g[a * L + l], cb = line.g[b * L + l];
        ng[i * L + l] = (ca === 1 ? (R() < 0.5 ? 1 : 0) : ca >> 1) + (cb === 1 ? (R() < 0.5 ? 1 : 0) : cb >> 1);
      }
    }
    line.g = ng;
    return rec;
  }
  function setup(st) {
    var d = st.d, VG0 = st.L * (0.5 + 0.25 * d * d);         // p = 0.5 에서 V_A = L·2pq·a², V_D = L·(2pqd)²
    var VE = VG0 * (1 - st.H2) / st.H2;
    var o = { L: st.L, N: st.N, d: d, VE: VE, frac: st.frac };
    var R = mulberry(st.seed * 9973 + 7);
    var lines = [Line(o, R, 1)];
    if (st.both) lines.push(Line(o, R, -1));
    return { o: o, lines: lines, VG0: VG0 };
  }
  var core = { setup: setup, generation: generation, vgParts: vgParts, mulberry: mulberry };
  if (typeof module !== 'undefined' && module.exports) { module.exports = core; return; }

  var NAME = 'mj-selection-response', GMAX = 100;
  Sims.register(NAME, {
    title: '인위 선발 모의실험 — R = h²S 는 언제 맞고, 반응은 언제 멈추는가',
    caption: '증가 대립유전자 하나의 효과가 같은(a = 1) 자리 L 개와 정규 분포 환경 편차로 표현형을 만들고, 매 세대 위(또는 아래) 몇 %를 골라 무작위로 짝지어 다음 세대를 낳는다. ' +
      '▶ 를 눌러 세대를 진행하며 (나)의 실제 평균(실선)과 매 세대 h²S 로 쌓은 예측(점선), (다)의 실현 유전율 기울기, (라)의 상가 분산 감소를 견주어 보자. 자리 수를 1~2 개로 줄이면 대립유전자가 곧 고정되어 반응이 평탄해지고, 집단을 20 마리로 줄이면 부동 때문에 반응이 들쭉날쭉해진다. ' +
      '단순화: 처음 대립유전자 빈도는 모든 자리에서 0.5, 자리 사이 연관·상위·돌연변이·자연 선발은 없고, 암수 구별 없이 선발된 개체끼리 무작위로 짝짓는다. h² 는 대립유전자 빈도로 계산한 상가 분산(하디–바인베르크 가정)을 그 세대의 표현형 분산으로 나눈 값이다.',
    init: function (api) {
      var st = { L: 20, H2: 0.5, d: 0, frac: 0.10, N: 1000, both: false, seed: 1 };
      var sim = null, playing = false, acc = 0;
      var lock = false;
      function ch(k) { return function (v) { if (lock) return; st[k] = v; reset(); }; }
      var sL = api.slider({ id: NAME + '-L', label: '자리 수 L', min: 1, max: 100, step: 1, value: st.L, onInput: ch('L') });
      var sH = api.slider({ id: NAME + '-h', label: '처음 유전율(유전 분산 ÷ 표현형 분산)', min: 0.05, max: 1, step: 0.05, value: st.H2, format: function (v) { return v.toFixed(2); }, onInput: ch('H2') });
      var sD = api.slider({ id: NAME + '-d', label: '우성 정도 d/a', min: 0, max: 1.5, step: 0.1, value: st.d, format: function (v) { return v.toFixed(1); }, onInput: ch('d') });
      var sF = api.slider({ id: NAME + '-f', label: '선발 비율', min: 0.01, max: 0.5, step: 0.01, value: st.frac, format: function (v) { return '위 ' + Math.round(v * 100) + ' %'; }, onInput: ch('frac') });
      var sN = api.slider({ id: NAME + '-n', label: '집단 크기 N', min: 20, max: 1000, step: 10, value: st.N, onInput: ch('N') });
      var g = api.group();
      var bPlay = api.button('▶ 선발 진행', function () { if (playing) stop(); else start(); }, { parent: g, primary: true });
      api.button('한 세대', function () { stop(); step(); draw(); }, { parent: g });
      api.button('처음부터', function () { stop(); st.seed++; reset(); }, { parent: g });
      var bBoth = api.button('아래 방향 계통도', function () { st.both = !st.both; bBoth.setAttribute('aria-pressed', st.both ? 'true' : 'false'); reset(); }, { parent: g, toggle: true });
      api.button('활동 A 조건', function () {
        lock = true; st.L = 20; st.H2 = 0.5; st.d = 0; st.frac = 0.2; st.N = 1000;
        sL.set(20); sH.set(0.5); sD.set(0); sF.set(0.2); sN.set(1000); lock = false; stop(); reset();
      }, { parent: g });
      var rGen = api.readout('세대 '), rH = api.readout('이번 세대 h² '), rS = api.readout('선발 차 S '), rPred = api.readout('예측 R = h²S '),
        rAct = api.readout('실제 R '), rReal = api.readout('실현 유전율 '), rFix = api.readout('고정된 자리 ');
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.62; }, label: '표현형 분포, 세대별 평균, 누적 선발 차 대 누적 반응, 상가 분산과 대립유전자 빈도' });
      var ctx = cv.ctx, xr = null;
      var loop = api.loop(function (dt) {
        if (!playing) return;
        acc += dt;
        if (acc > 0.32) { acc = 0; step(); draw(); }
      });
      function start() { if (sim.lines[0].hist.length > GMAX) reset(); playing = true; bPlay.textContent = '❚❚ 멈춤'; loop.play(); }
      function stop() { playing = false; bPlay.textContent = '▶ 선발 진행'; }
      function step() {
        if (sim.lines[0].hist.length > GMAX) { stop(); return; }
        sim.lines.forEach(function (ln) { generation(ln); });
      }
      function reset() {
        sim = setup(st); xr = null;
        step();                                            // 0 세대의 표현형과 선발을 기록
        draw();
      }
      function txt(t, x, y, al, col, bold, size) { ctx.fillStyle = col; ctx.textAlign = al || 'center'; ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + api.tokens().fontBody; ctx.fillText(t, x, y); }
      function frame(T, x0, y0, x1, y1, title) {
        ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
        txt(title, x0, y0 - 7, 'left', T.figInk, true, 12);
      }
      function nice(v) { var e = Math.pow(10, Math.floor(Math.log10(v))), m = v / e; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e; }
      function yAxis(T, x0, y0, y1, lo, hi, PY) {
        var stp = nice((hi - lo) / 4), v0 = Math.ceil(lo / stp) * stp;
        for (var v = v0; v <= hi + 1e-9; v += stp) { txt(fmtN(v), x0 - 4, PY(v) + 4, 'right', T.figMuted, false, 11); ctx.strokeStyle = T.figLine; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(x0, PY(v)); ctx.lineTo(x0 + 4, PY(v)); ctx.stroke(); ctx.globalAlpha = 1; }
      }
      function fmtN(v) { var s = Math.abs(v) >= 10 || v === Math.round(v) ? String(Math.round(v * 10) / 10) : v.toFixed(1); return s.replace('-', '−'); }
      function panelHist(T, x0, y0, x1, y1) {
        var lines = sim.lines, recs = lines.map(function (l) { return l.hist[l.hist.length - 1]; });
        var lo = Infinity, hi = -Infinity;
        recs.forEach(function (r) { r.P.forEach(function (v) { if (v < lo) lo = v; if (v > hi) hi = v; }); });
        if (!xr) xr = [lo, hi]; else { xr[0] = Math.min(xr[0], lo); xr[1] = Math.max(xr[1], hi); }
        var a = xr[0], b = xr[1], pad = (b - a) * 0.05; a -= pad; b += pad;
        var nb = 40, w = (b - a) / nb;
        frame(T, x0, y0, x1, y1, '(가) ' + (recs[0] ? (lines[0].hist.length - 1) : 0) + ' 세대의 표현형 분포 — 칠한 부분이 선발된 개체');
        var counts = recs.map(function (r) { var c = new Array(nb).fill(0); r.P.forEach(function (v) { c[Math.min(nb - 1, Math.floor((v - a) / w))]++; }); return c; });
        var top = 1; counts.forEach(function (c) { c.forEach(function (v) { if (v > top) top = v; }); });
        function PX(v) { return x0 + (v - a) / (b - a) * (x1 - x0); }
        recs.forEach(function (r, j) {
          var col = j === 0 ? T.figRed : T.figBlue, dir = lines[j].dir;
          for (var i = 0; i < nb; i++) {
            var h = counts[j][i] / top * (y1 - y0 - 20), xa = a + i * w, inSel = dir > 0 ? xa + w / 2 >= r.thr : xa + w / 2 <= r.thr;
            ctx.fillStyle = inSel ? col : T.figLine; ctx.globalAlpha = inSel ? 0.75 : 0.45;
            ctx.fillRect(PX(xa) + 0.5, y1 - h, Math.max(1, PX(xa + w) - PX(xa) - 1), h);
          }
          ctx.globalAlpha = 1;
          ctx.strokeStyle = col; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(PX(r.thr), y0 + 4); ctx.lineTo(PX(r.thr), y1); ctx.stroke(); ctx.setLineDash([]);
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(PX(r.mean), y1); ctx.lineTo(PX(r.mean), y1 - 14); ctx.stroke();
        });
        var stp = nice((b - a) / 5);
        for (var v = Math.ceil(a / stp) * stp; v <= b; v += stp) txt(fmtN(v), PX(v), y1 + 14, 'center', T.figMuted, false, 11);
        txt('표현형 값 (검은 눈금: 평균, 점선: 선발 문턱)', (x0 + x1) / 2, y1 + 28, 'center', T.figInk, false, 11);
      }
      function panelMean(T, x0, y0, x1, y1) {
        var lines = sim.lines, lo = Infinity, hi = -Infinity;
        lines.forEach(function (l) { var p = l.hist[0].mean; l.hist.forEach(function (r) { lo = Math.min(lo, r.mean, p); hi = Math.max(hi, r.mean, p); p += r.pred; }); });
        var pad = Math.max(1, (hi - lo) * 0.1); lo -= pad; hi += pad;
        frame(T, x0, y0, x1, y1, '(나) 세대별 평균 — 실선: 실제, 점선: h²S 를 쌓은 예측');
        function PX(gn) { return x0 + gn / GMAX * (x1 - x0); }
        function PY(v) { return y1 - (v - lo) / (hi - lo) * (y1 - y0); }
        lines.forEach(function (l, j) {
          var col = j === 0 ? T.figRed : T.figBlue;
          ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath();
          l.hist.forEach(function (r, gn) { if (gn) ctx.lineTo(PX(gn), PY(r.mean)); else ctx.moveTo(PX(gn), PY(r.mean)); });
          ctx.stroke();
          ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6; ctx.beginPath();
          var p = l.hist[0].mean; ctx.moveTo(PX(0), PY(p));
          for (var gn = 0; gn < l.hist.length - 1; gn++) { p += l.hist[gn].pred; ctx.lineTo(PX(gn + 1), PY(p)); }
          ctx.stroke(); ctx.setLineDash([]);
        });
        yAxis(T, x0, y0, y1, lo, hi, PY);
        [0, 25, 50, 75, 100].forEach(function (gn) { txt(String(gn), PX(gn), y1 + 14, 'center', T.figMuted, false, 11); });
        txt('세대', (x0 + x1) / 2, y1 + 28, 'center', T.figInk, false, 11);
      }
      function realized(l) {
        var sx = 0, sxy = 0, sxx = 0, cs = 0, cr = 0, pts = [], m0 = l.hist[0].mean;
        for (var gn = 0; gn < l.hist.length - 1; gn++) {
          cs += l.hist[gn].S * l.dir; cr = (l.hist[gn + 1].mean - m0) * l.dir;
          pts.push([cs, cr]); sxy += cs * cr; sxx += cs * cs;
        }
        return { pts: pts, b: sxx > 0 ? sxy / sxx : NaN };
      }
      function panelReal(T, x0, y0, x1, y1) {
        var lines = sim.lines, xm = 1, ym = 1, rs = lines.map(realized);
        rs.forEach(function (r) { r.pts.forEach(function (p) { xm = Math.max(xm, p[0]); ym = Math.max(ym, p[1]); }); });
        var h0 = lines[0].hist[0].h2;
        ym = Math.max(ym, Math.min(xm * h0, ym * 1.6)); xm *= 1.05; ym *= 1.08;
        frame(T, x0, y0, x1, y1, '(다) 누적 반응 대 누적 선발 차');
        function PX(v) { return x0 + Math.max(0, v) / xm * (x1 - x0); }
        function PY(v) { return y1 - Math.max(-0.05 * ym, Math.min(v, ym)) / ym * (y1 - y0); }
        ctx.strokeStyle = T.figMuted; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(PX(0), PY(0));
        var xe = Math.min(xm, ym / h0); ctx.lineTo(PX(xe), PY(xe * h0)); ctx.stroke(); ctx.setLineDash([]);
        txt('점선 기울기 = 처음 h²', x1 - 6, y1 - 8, 'right', T.figMuted, false, 11);
        rs.forEach(function (r, j) {
          var col = j === 0 ? T.figRed : T.figBlue;
          ctx.fillStyle = col; r.pts.forEach(function (p) { ctx.beginPath(); ctx.arc(PX(p[0]), PY(p[1]), 2.6, 0, 7); ctx.fill(); });
        });
        yAxis(T, x0, y0, y1, 0, ym, PY);
        var stp = nice(xm / 4);
        for (var v = 0; v <= xm; v += stp) txt(fmtN(v), PX(v), y1 + 14, 'center', T.figMuted, false, 11);
        txt('누적 선발 차 ΣS (같은 방향을 양으로)', (x0 + x1) / 2, y1 + 28, 'center', T.figInk, false, 11);
      }
      function panelVA(T, x0, y0, x1, y1) {
        var lines = sim.lines;
        frame(T, x0, y0, x1, y1, x1 - x0 > 380 ? '(라) 상가 분산(실선, 처음 = 1)과 증가 대립유전자 빈도(점선)' : '(라) 상가 분산 ÷ 처음 값(실선), 빈도(점선)');
        function PX(gn) { return x0 + gn / GMAX * (x1 - x0); }
        function PY(v) { return y1 - Math.min(v, 1.25) / 1.25 * (y1 - y0); }
        lines.forEach(function (l, j) {
          var col = j === 0 ? T.figRed : T.figBlue, va0 = l.hist[0].VA || 1;
          ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath();
          l.hist.forEach(function (r, gn) { var y = PY(r.VA / va0); if (gn) ctx.lineTo(PX(gn), y); else ctx.moveTo(PX(gn), y); });
          ctx.stroke();
          ctx.setLineDash([3, 3]); ctx.lineWidth = 1.6; ctx.beginPath();
          l.hist.forEach(function (r, gn) { var y = PY(r.pbar); if (gn) ctx.lineTo(PX(gn), y); else ctx.moveTo(PX(gn), y); });
          ctx.stroke(); ctx.setLineDash([]);
        });
        [0, 0.5, 1].forEach(function (v) { txt(String(v), x0 - 4, PY(v) + 4, 'right', T.figMuted, false, 11); });
        [0, 25, 50, 75, 100].forEach(function (gn) { txt(String(gn), PX(gn), y1 + 14, 'center', T.figMuted, false, 11); });
        txt('세대', (x0 + x1) / 2, y1 + 28, 'center', T.figInk, false, 11);
      }
      function draw() {
        var T = api.tokens(), W = cv.w, H = cv.h;
        ctx.clearRect(0, 0, W, H);
        if (!sim) return;
        if (W < 560) {
          var ph = H / 4;
          panelHist(T, 40, 22, W - 10, ph - 36);
          panelMean(T, 40, ph + 22, W - 10, 2 * ph - 36);
          panelReal(T, 40, 2 * ph + 22, W - 10, 3 * ph - 36);
          panelVA(T, 40, 3 * ph + 22, W - 10, H - 36);
        } else {
          var mid = Math.round(W / 2), hh = Math.round(H / 2);
          panelHist(T, 44, 22, mid - 16, hh - 38);
          panelMean(T, mid + 34, 22, W - 10, hh - 38);
          panelReal(T, 44, hh + 22, mid - 16, H - 36);
          panelVA(T, mid + 34, hh + 22, W - 10, H - 36);
        }
        if (st.both) txt('빨강: 위로 선발, 파랑: 아래로 선발', W < 560 ? W - 14 : W - 14, (W < 560 ? H / 4 : 0) + 38, 'right', T.figMuted, false, 11);
        var l = sim.lines[0], n = l.hist.length, r = l.hist[n - 1], prev = n > 1 ? l.hist[n - 2] : null, rz = realized(l);
        rGen.set(String(n - 1) + (n - 1 >= GMAX ? ' (끝)' : ''));
        rH.set(r.h2.toFixed(2) + ' (처음 ' + l.hist[0].h2.toFixed(2) + ')');
        rS.set(r.S.toFixed(2));
        rPred.set(prev ? prev.pred.toFixed(2) + ' (지난 세대)' : r.pred.toFixed(2) + ' (다음 세대 예측)');
        rAct.set(prev ? (r.mean - prev.mean).toFixed(2) : '—');
        rReal.set(isFinite(rz.b) ? rz.b.toFixed(2) : '—');
        rFix.set(r.fixed + ' / ' + st.L);
      }
      api.onResize(function () { draw(); });
      reset();
      if (api.reduced) { for (var k = 0; k < 20; k++) step(); draw(); }
      else start();
    },
  });
})();
