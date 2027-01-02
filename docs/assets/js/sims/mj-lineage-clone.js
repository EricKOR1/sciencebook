/* devbio-1 ⑤ 계보 추적과 클론 분석 — 드문 표지가 왜 전구 세포의 수를 알려 주나 */
Sims.register('mj-lineage-clone', {
  title: '계보 추적과 클론 분석 — 클론의 수와 크기로 전구 세포를 세기',
  caption: '전구 세포 하나를 표지하면 그 자손이 모두 같은 표를 달고 한 덩어리(클론)가 된다. 표지 효율 f 가 충분히 작으면 ' +
    '클론의 수 n 이 표지된 전구 세포의 수이므로 전구 세포 수는 약 n/f 로, 전체 세포 수를 평균 클론 크기로 나눠도 같은 값이 나온다. ' +
    'f 를 키우면 이웃한 표지 세포가 맞닿아 한 덩어리로 세어져 클론 수가 덜 늘고 추정값이 참값보다 작아진다. ' +
    '표지 시점을 전구 세포 단계보다 뒤로 미루면 이미 갈라진 자손을 표지하게 되어 두 추정값이 모두 전구 세포 수를 2의 거듭제곱만큼 부풀린다. ' +
    '모형: 표지 시점의 세포들을 정사각 격자에 놓고 저마다 확률 f 로 표지한 뒤, 맞닿은 표지 세포를 한 클론으로 센다. ' +
    '세포마다 남은 분열 횟수는 평균 둘레에서 흩어지고 한 번 분열에 수가 두 배가 된다. 세포가 죽거나 옮겨 가는 일, ' +
    '표가 희미해지는 일은 넣지 않았다.',
  init: function (api) {
    var ID = 'mj-lcl';
    var DEF = { N: 600, div: 6, sp: 0.9, f: 0.05, g: 0 };
    var st = { N: DEF.N, div: DEF.div, sp: DEF.sp, f: DEF.f, g: DEF.g };
    var SEED = 20261797, bump = 0, sweep = null, res = null;

    function rng(seed) {
      var a = (seed >>> 0) || 1;
      return function () { a ^= a << 13; a >>>= 0; a ^= a >>> 17; a ^= a << 5; a >>>= 0; return a / 4294967296; };
    }
    function gauss(r) { var u = Math.max(r(), 1e-9); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }

    /* 표지 시점(g 세대 뒤)의 세포 M 개 가운데 S 개만 격자에 올려 모의한다. */
    function sim(f) {
      var r = rng(SEED + bump * 7919);
      var M = st.N * Math.pow(2, st.g);
      var S = Math.min(M, 3600);
      var side = Math.max(2, Math.round(Math.sqrt(S)));
      S = side * side;
      var scale = M / S;
      var rem = new Float64Array(S), lab = new Uint8Array(S), tot = 0;
      for (var i = 0; i < S; i++) {
        var d = Math.max(0, Math.round(st.div - st.g + st.sp * gauss(r)));
        rem[i] = Math.pow(2, d); tot += rem[i];
        lab[i] = r() < f ? 1 : 0;
      }
      // 맞닿은 표지 세포를 한 덩어리로(4이웃)
      var comp = new Int32Array(S).fill(-1), sizes = [], cells = [], nc = 0, stack = [];
      for (var p = 0; p < S; p++) {
        if (!lab[p] || comp[p] >= 0) continue;
        stack.length = 0; stack.push(p); comp[p] = nc;
        var sz = 0, cc = 0;
        while (stack.length) {
          var q = stack.pop(), qx = q % side, qy = (q / side) | 0;
          sz += rem[q]; cc++;
          [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (dd) {
            var nx = qx + dd[0], ny = qy + dd[1];
            if (nx < 0 || ny < 0 || nx >= side || ny >= side) return;
            var t = ny * side + nx;
            if (lab[t] && comp[t] < 0) { comp[t] = nc; stack.push(t); }
          });
        }
        sizes.push(sz); cells.push(cc); nc++;
      }
      var labCells = 0, labTot = 0;
      for (var j = 0; j < S; j++) { if (lab[j]) { labCells++; labTot += rem[j]; } }
      return { side: side, lab: lab, comp: comp, rem: rem, scale: scale, M: M, S: S,
               n: nc, sizes: sizes, cells: cells, tot: tot, labCells: labCells, labTot: labTot };
    }
    function recompute() { res = sim(st.f); }

    var can = api.canvas({
      aspect: function (w) { return w < 560 ? 2.0 : 0.86; },
      label: '왼쪽 위는 표지 직후의 세포 격자, 오른쪽 위는 다 자란 기관 속 클론 덩어리, 왼쪽 아래는 클론 크기의 분포, 오른쪽 아래는 표지 효율을 훑은 기록',
    });
    var ctx = can.ctx, T, NARROW = false;
    function txt(s, x, y, o) {
      o = o || {}; ctx.font = (o.b ? 'bold ' : '') + (o.z || 12) + 'px ' + T.fontBody;
      ctx.fillStyle = o.c || T.figInk; ctx.textAlign = o.a || 'left'; ctx.fillText(s, x, y);
    }
    function frame(b, head) {
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(b.x, b.y, b.w, b.h);
      txt(head, b.x, b.y - 7, { z: 12, b: 1 });
    }
    function hue(i) {
      var c = [T.figBlue, T.figGreen, T.figAmber, T.figViolet, T.figRed, T.figTeal];
      return c[i % c.length];
    }

    function pGrid(b) {
      frame(b, '㉠ 표지 직후의 세포 격자 (색칠한 칸이 표지된 세포)');
      var side = res.side, cw = Math.min(b.w, b.h) / side, ox = b.x + (b.w - cw * side) / 2, oy = b.y + (b.h - cw * side) / 2;
      ctx.fillStyle = T.figPanel; ctx.fillRect(ox, oy, cw * side, cw * side);
      for (var i = 0; i < res.S; i++) {
        if (!res.lab[i]) continue;
        ctx.fillStyle = hue(res.comp[i]);
        ctx.fillRect(ox + (i % side) * cw, oy + ((i / side) | 0) * cw, Math.max(cw - 0.4, 1), Math.max(cw - 0.4, 1));
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(ox, oy, cw * side, cw * side);
      txt(res.S === res.M ? (res.S + '칸 = 이 시점의 세포 전부')
                          : (res.S + '칸으로 모의했다 (이 시점의 세포 ' + Math.round(res.M) + '개를 정사각 격자로 어림)'),
          b.x + 2, b.y + b.h + 14, { z: 11, c: T.figMuted });
    }

    function pOrgan(b) {
      frame(b, '㉡ 다 자란 기관 — 클론 하나가 한 덩어리');
      var R = Math.min(b.w, b.h) / 2 - 14, cx = b.x + b.w / 2, cy = b.y + b.h / 2;
      ctx.beginPath(); ctx.ellipse(cx, cy, R * 1.05, R * 0.86, 0, 0, 2 * Math.PI);
      ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.stroke();
      var side = res.side, big = 0;
      res.sizes.forEach(function (s) { if (s > big) big = s; });
      var shown = 0;
      for (var c = 0; c < res.n && shown < 220; c++) {
        // 덩어리의 첫 칸 자리를 그대로 쓴다(자리가 곧 그 클론의 자리다)
        var p = -1;
        for (var i = 0; i < res.S; i++) { if (res.lab[i] && res.comp[i] === c) { p = i; break; } }
        if (p < 0) continue;
        var u = ((p % side) + 0.5) / side * 2 - 1, v = (((p / side) | 0) + 0.5) / side * 2 - 1;
        var rr = 3 + 9 * Math.sqrt(res.sizes[c] / big);
        ctx.beginPath(); ctx.arc(cx + u * R * 0.92, cy + v * R * 0.76, rr, 0, 2 * Math.PI);
        ctx.fillStyle = hue(c); ctx.globalAlpha = 0.75; ctx.fill(); ctx.globalAlpha = 1;
        ctx.strokeStyle = hue(c); ctx.lineWidth = 1; ctx.stroke();
        shown++;
      }
      txt('덩어리의 크기는 클론의 세포 수에 따른다' + (res.n > shown ? ' (앞의 ' + shown + '개만)' : ''),
          b.x + 2, b.y + b.h + 14, { z: 11, c: T.figMuted });
    }

    function pHist(b) {
      frame(b, '㉢ 클론 크기의 분포');
      var bins = [], K = 10;
      for (var i = 0; i < K; i++) bins.push(0);
      res.sizes.forEach(function (s) {
        var k = Math.min(K - 1, Math.max(0, Math.round(Math.log(s) / Math.LN2)));
        bins[k]++;
      });
      var mx = 1; bins.forEach(function (v) { if (v > mx) mx = v; });
      var bw = (b.w - 40) / K, y0 = b.y + b.h - 26;
      for (var k = 0; k < K; k++) {
        var h = (y0 - b.y - 14) * bins[k] / mx;
        ctx.fillStyle = T.figBlue; ctx.globalAlpha = 0.65;
        ctx.fillRect(b.x + 28 + k * bw + 2, y0 - h, bw - 4, h); ctx.globalAlpha = 1;
        if (k % 2 === 0) txt(String(Math.pow(2, k)), b.x + 28 + k * bw + bw / 2, y0 + 14, { a: 'center', z: 10, c: T.figMuted });
      }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(b.x + 26, b.y + 10); ctx.lineTo(b.x + 26, y0); ctx.lineTo(b.x + b.w - 8, y0); ctx.stroke();
      txt('가로: 클론 크기(세포 수)', b.x + b.w - 8, b.y + 14, { a: 'right', z: 11, c: T.figMuted });
      txt('클론 수', b.x + 28, b.y + 14, { z: 11, c: T.figMuted });
    }

    function pSweep(b) {
      frame(b, '㉣ 표지 효율을 훑은 기록');
      var x0 = b.x + 40, x1 = b.x + b.w - 14, y0 = b.y + b.h - 28, y1 = b.y + 14;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
      var lo = Math.log10(0.002), hi = Math.log10(0.4);
      var X = function (f) { return x0 + (x1 - x0) * (Math.log10(f) - lo) / (hi - lo); };
      var Y = function (v) { return y0 - (y0 - y1) * Math.min(v, 1.6) / 1.6; };
      [0.2, 0.6, 1.0, 1.4].forEach(function (v) {
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.7;
        ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke();
        txt(v.toFixed(1), x0 - 5, Y(v) + 4, { a: 'right', z: 10, c: T.figMuted });
      });
      [0.002, 0.01, 0.05, 0.2].forEach(function (f) {
        txt((f * 100) + ' %', X(f), y0 + 15, { a: 'center', z: 10, c: T.figMuted });
      });
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(x0, Y(1)); ctx.lineTo(x1, Y(1)); ctx.stroke(); ctx.setLineDash([]);
      txt('참값과 같음', x1 - 2, Y(1) - 6, { a: 'right', z: 10, c: T.figGreen });
      if (!NARROW) txt('추정값 ÷ 참값', x0 - 34, y1 + 2, { z: 11, c: T.figMuted });
      txt('표지 효율 f', x1, b.y + b.h - 2, { a: 'right', z: 11, c: T.figMuted });
      if (!sweep) {
        txt('‘f 훑기 기록’ 을 누르면 여기에 그려진다', (x0 + x1) / 2, Y(0.45), { a: 'center', z: 12, c: T.figMuted });
        return;
      }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      sweep.forEach(function (p, i) { var xx = X(p.f), yy = Y(p.r); if (i) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); });
      ctx.stroke();
      sweep.forEach(function (p) {
        ctx.beginPath(); ctx.arc(X(p.f), Y(p.r), 2.6, 0, 2 * Math.PI); ctx.fillStyle = T.figBlue; ctx.fill();
      });
      ctx.beginPath(); ctx.arc(X(st.f), Y(sweepAt(st.f)), 5, 0, 2 * Math.PI);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.8; ctx.stroke();
      if (!NARROW) txt('24번씩 평균 낸 값 (빨간 동그라미가 지금의 f)', x0 + 6, y1 + 26, { z: 10, c: T.figMuted });
    }
    function sweepAt(f) {
      var best = sweep[0];
      sweep.forEach(function (p) { if (Math.abs(Math.log(p.f) - Math.log(f)) < Math.abs(Math.log(best.f) - Math.log(f))) best = p; });
      return best.r;
    }

    function draw() {
      T = api.tokens(); var w = can.w, h = can.h; ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'alphabetic';
      var narrow = w < 560, pad = 12;
      NARROW = narrow;
      if (narrow) {
        var ph = (h - 5 * 34) / 4;
        pGrid({ x: pad + 2, y: 24, w: w - 2 * pad - 4, h: ph });
        pOrgan({ x: pad + 2, y: 24 + (ph + 34), w: w - 2 * pad - 4, h: ph });
        pHist({ x: pad + 2, y: 24 + 2 * (ph + 34), w: w - 2 * pad - 4, h: ph });
        pSweep({ x: pad + 2, y: 24 + 3 * (ph + 34), w: w - 2 * pad - 4, h: ph });
      } else {
        var cw = (w - 3 * pad) / 2, ch = (h - 2 * 24 - 34) / 2;
        pGrid({ x: pad, y: 24, w: cw, h: ch });
        pOrgan({ x: pad * 2 + cw, y: 24, w: cw, h: ch });
        pHist({ x: pad, y: 24 + ch + 34, w: cw, h: ch });
        pSweep({ x: pad * 2 + cw, y: 24 + ch + 34, w: cw, h: ch });
      }
    }

    var r1 = api.readout('클론 수 n '), r2 = api.readout('평균 / 중앙값 클론 크기 '),
        r3 = api.readout('추정 ① n/f '), r4 = api.readout('추정 ② 전체 세포 ÷ 평균 클론 '),
        r5 = api.readout('참 전구 세포 수 '), r6 = api.readout('맞닿아 합쳐진 표지 세포 ');
    function show() {
      var sc = res.scale;
      var n = res.n * sc, tot = res.tot * sc, labTot = res.labTot * sc;
      var mean = res.n ? labTot / n : 0;
      var sorted = res.sizes.slice().sort(function (a, b) { return a - b; });
      var med = sorted.length ? sorted[(sorted.length / 2) | 0] : 0;
      var e1 = st.f > 0 ? n / st.f : 0;
      var e2 = mean > 0 ? tot / mean : 0;
      r1.set(Math.round(n) + '개');
      r2.set(res.n ? (Math.round(mean) + ' / ' + Math.round(med) + '개') : '—');
      r3.set(Math.round(e1) + '개 (참값의 ' + (e1 / st.N).toFixed(2) + '배)');
      r4.set(Math.round(e2) + '개 (참값의 ' + (e2 / st.N).toFixed(2) + '배)');
      r5.set(st.N + '개, 전체 세포 ' + (tot >= 1e6 ? (tot / 1e6).toFixed(2) + '백만' : Math.round(tot) + ''));
      r6.set(res.labCells ? (100 * (1 - res.n / res.labCells)).toFixed(1) + ' %' : '—');
    }
    function all() { recompute(); show(); draw(); }

    var H = {};
    function sl(id, label, min, max, step, v, fmt, fn) {
      H[id] = api.slider({ id: ID + '-' + id, label: label, min: min, max: max, step: step, value: v, format: fmt, onInput: fn });
    }
    sl('n', '전구 세포 수', Math.log10(100), Math.log10(5000), 0.01, Math.log10(st.N),
       function (v) { return Math.round(Math.pow(10, v) / 10) * 10 + '개'; },
       function (v) { st.N = Math.round(Math.pow(10, v) / 10) * 10; sweep = null; all(); });
    sl('d', '평균 분열 횟수', 3, 12, 1, st.div, function (v) { return v + '번 (세포 ' + Math.pow(2, v) + '배)'; },
       function (v) { st.div = v; sweep = null; all(); });
    sl('p', '분열 횟수의 세포 간 편차', 0, 3, 0.1, st.sp, function (v) { return '±' + v.toFixed(1) + '번'; },
       function (v) { st.sp = v; sweep = null; all(); });
    sl('f', '표지 효율 f', Math.log10(0.002), Math.log10(0.4), 0.01, Math.log10(st.f),
       function (v) { return (Math.pow(10, v) * 100).toFixed(1) + ' %'; },
       function (v) { st.f = Math.pow(10, v); all(); });
    sl('g', '표지 시점', 0, 3, 1, st.g,
       function (v) { return v === 0 ? '전구 세포 단계' : v + '세대 뒤'; },
       function (v) { st.g = v; sweep = null; all(); });

    var g2 = api.group();
    api.button('f 훑기 기록', function () {
      sweep = [];
      var lo = Math.log10(0.002), hi = Math.log10(0.4), keep = bump;
      for (var i = 0; i <= 12; i++) {
        var f = Math.pow(10, lo + (hi - lo) * i / 12), acc = 0, R = 24;
        for (var t = 0; t < R; t++) {
          bump = keep + 101 * (t + 1);
          var o = sim(f); acc += (o.n * o.scale / f) / st.N;
        }
        sweep.push({ f: f, r: acc / R });
      }
      bump = keep; draw();
    }, { primary: true, parent: g2 });
    api.button('다시 뽑기(다른 난수)', function () { bump++; sweep = null; all(); }, { parent: g2 });
    api.button('예제 보기(전구 1000개, f = 3.2 %)', function () {   // ⑤ 예제 4 를 그대로 되살린다
      bump = 0; sweep = null; st.g = 0;
      H.g.set(0); H.d.set(6); H.p.set(0.9); H.n.set(Math.log10(1000)); H.f.set(Math.log10(0.032));
    }, { parent: g2 });
    api.button('처음으로', function () {
      bump = 0; sweep = null;
      H.n.set(Math.log10(DEF.N)); H.d.set(DEF.div); H.p.set(DEF.sp); H.g.set(DEF.g); H.f.set(Math.log10(DEF.f));
    }, { parent: g2 });

    api.onResize(draw); api.onTheme(draw);
    all();
  },
});
