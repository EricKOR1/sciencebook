/* 진화생물학 4 계통 추론(⑦ 거리법 Ⅱ): 이웃 결합 한 단계씩 돌리기 — r 열과 Q 행렬을 단계마다 다시 계산해 묶을 쌍과 가지 길이, 축약 행렬을 보고, '가장 가까운 쌍부터 묶기'와 갈리는 지점을 찾는다 */
Sims.register('mj-nj-step-bench', {
  title: '이웃 결합 한 단계씩 — Q 행렬과 축약, 그리고 두 방법의 갈림',
  caption: '「가법 행렬 만들기」를 누르면 나무를 먼저 뽑고 그 나무의 경로 합으로 거리 행렬을 만든다. 「한 단계 실행」을 누를 때마다 r 열과 Q 행렬을 다시 계산해 묶을 쌍을 고르고, 그 쌍의 가지 길이와 축약된 행렬을 보여 준다. ' +
    '어느 한 분류군의 말단 가지에 「속도 배수」를 걸면 그 계통만 빨리(또는 느리게) 변한 것이 되고, 「잡음」은 거리에 무작위 오차를 더해 가법성을 깬다. ' +
    '방법을 「가장 가까운 쌍부터」로 바꾸면 각 단계에서 거리가 가장 작은 쌍을 묶는다(새 거리는 두 거리의 평균). 속도가 크게 다를 때 두 방법이 어디에서 갈리는지, 잡음을 키우면 어느 가지가 먼저 무너지는지 확인해 보자 — 대개 짧은 내부 가지부터 무너진다. ' +
    '가정: 거리는 이미 치환 모형으로 보정된 값이고, 추정 오차는 「잡음」으로만 들어온다. 난수의 씨앗은 고정되어 있어 같은 단추를 같은 횟수 누르면 같은 행렬이 나온다.',
  init: function (api) {
    var st = {
      labels: [], D: {}, trueSplits: [], trueBL: null, nTaxa: 5,
      work: null, steps: [], method: 'nj', rate: 1.0, noise: 0, seed: 20260404, base: null
    };

    /* 첫 화면은 ⑦ 의 행렬이 아니다(예제 7 의 답이 그대로 보이지 않게 한다) */
    var DEFAULT = {
      labels: ['가', '나', '다', '라', '마'],
      pairs: { '가,나': 0.24, '가,다': 0.40, '가,라': 0.46, '가,마': 0.52,
               '나,다': 0.34, '나,라': 0.40, '나,마': 0.46,
               '다,라': 0.30, '다,마': 0.36, '라,마': 0.26 },
      splits: ['가,나', '라,마']
    };
    var EX7 = {
      labels: ['A', 'B', 'C', 'D', 'E'],
      pairs: { 'A,B': 0.45, 'A,C': 0.55, 'A,D': 0.90, 'A,E': 0.76,
               'B,C': 0.20, 'B,D': 0.55, 'B,E': 0.41,
               'C,D': 0.45, 'C,E': 0.39, 'D,E': 0.74 },
      splits: ['A,B', 'C,D']
    };

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.72 : 0.52; },
      label: '왼쪽: 지금 단계의 거리 행렬과 거리 합 r, 그 아래 Q 행렬(최솟값 칸 강조). 오른쪽: 지금까지 묶인 나무와 단계 기록'
    });
    var ctx = cv.ctx;
    var rStep = api.readout('단계 ');
    var rPair = api.readout('이번에 묶은 쌍 ');
    var rQ = api.readout('그때의 최솟값 ');
    var rClose = api.readout('가장 가까운 쌍 ');
    var rSame = api.readout('참 나무와 ');

    var g1 = api.group();
    api.slider({
      parent: g1, id: 'mj-nj-step-bench-rate', label: '마지막 분류군의 속도 배수', min: 0.2, max: 5, step: 0.1, value: 1,
      format: function (v) { return v.toFixed(1) + '배'; },
      onInput: function (v) { st.rate = v; rebuild(); }
    });
    api.slider({
      parent: g1, id: 'mj-nj-step-bench-noise', label: '거리에 더하는 잡음', min: 0, max: 10, step: 0.5, value: 0,
      format: function (v) { return v.toFixed(1) + ' %'; },
      onInput: function (v) { st.noise = v; rebuild(); }
    });
    var g2 = api.group();
    var bStep = api.button('한 단계 실행', function () { oneStep(); draw(); }, { primary: true, parent: g2 });
    api.button('끝까지', function () { for (var i = 0; i < 12; i++) oneStep(); draw(); }, { parent: g2 });
    api.button('처음으로', function () { rebuild(); }, { parent: g2 });
    var g3 = api.group();
    api.button('가법 행렬 만들기', function () { makeRandom(); }, { parent: g3 });
    api.button('⑦ 의 행렬', function () { loadBase(EX7); }, { parent: g3 });
    var bM = api.button('방법: 이웃 결합', function (b) {
      st.method = st.method === 'nj' ? 'closest' : 'nj';
      b.textContent = st.method === 'nj' ? '방법: 이웃 결합' : '방법: 가장 가까운 쌍부터';
      rebuild();
    }, { parent: g3, toggle: true });

    function rnd() { st.seed = (st.seed * 48271) % 2147483647; return st.seed / 2147483647; }
    function key(a, b) { return a < b ? a + ',' + b : b + ',' + a; }

    /* ── 바탕 행렬 ── */
    function loadBase(src) {
      st.base = { labels: src.labels.slice(), pairs: {}, splits: src.splits.slice() };
      for (var k in src.pairs) st.base.pairs[k] = src.pairs[k];
      rebuild();
    }
    function makeRandom() {
      /* 무작위 나무를 뽑아 경로 합으로 가법 거리를 만든다 */
      var n = st.nTaxa;
      var names = ['가', '나', '다', '라', '마', '바', '사', '아'].slice(0, n);
      var nodes = {}, edges = [];
      names.forEach(function (nm) { nodes[nm] = true; });
      /* 차례로 붙이기: 세 잎에서 시작해 가지 하나를 골라 쪼갠다 */
      var inner = 0;
      var c0 = 'i' + (++inner);
      edges.push([names[0], c0, 0.05 + rnd() * 0.30]);
      edges.push([names[1], c0, 0.05 + rnd() * 0.30]);
      edges.push([names[2], c0, 0.05 + rnd() * 0.30]);
      for (var t = 3; t < n; t++) {
        var e = edges[Math.floor(rnd() * edges.length) % edges.length];
        var ni = 'i' + (++inner);
        var f = 0.3 + rnd() * 0.4;
        edges.splice(edges.indexOf(e), 1);
        edges.push([e[0], ni, e[2] * f]);
        edges.push([ni, e[1], e[2] * (1 - f)]);
        edges.push([names[t], ni, 0.04 + rnd() * 0.30]);
      }
      st.base = { labels: names, pairs: {}, splits: splitsOf(names, edges) };
      names.forEach(function (a, i) {
        names.forEach(function (b, j) { if (j > i) st.base.pairs[key(a, b)] = pathLen(edges, a, b); });
      });
      rebuild();
    }
    function neigh(edges) {
      var g = {};
      edges.forEach(function (e) {
        (g[e[0]] = g[e[0]] || []).push([e[1], e[2]]);
        (g[e[1]] = g[e[1]] || []).push([e[0], e[2]]);
      });
      return g;
    }
    function pathLen(edges, a, b) {
      var g = neigh(edges), seen = {}, stack = [[a, 0]];
      while (stack.length) {
        var cur = stack.pop();
        if (cur[0] === b) return cur[1];
        if (seen[cur[0]]) continue;
        seen[cur[0]] = 1;
        (g[cur[0]] || []).forEach(function (q) { if (!seen[q[0]]) stack.push([q[0], cur[1] + q[1]]); });
      }
      return 0;
    }
    function splitsOf(names, edges) {
      var out = [], g = neigh(edges);
      edges.forEach(function (e) {
        if (names.indexOf(e[0]) >= 0 || names.indexOf(e[1]) >= 0) return;   // 말단 가지는 건너뛴다
        var seen = {}; seen[e[1]] = 1;
        var stack = [e[0]], side = [];
        while (stack.length) {
          var c = stack.pop();
          if (seen[c]) continue;
          seen[c] = 1;
          if (names.indexOf(c) >= 0) side.push(c);
          (g[c] || []).forEach(function (q) { if (!seen[q[0]]) stack.push(q[0]); });
        }
        if (side.length > 1 && side.length < names.length - 1) out.push(side.slice().sort().join(','));
      });
      return out;
    }

    /* ── 속도 배수·잡음을 입힌 작업 행렬 ── */
    function rebuild() {
      var b = st.base;
      st.labels = b.labels.slice();
      st.trueSplits = b.splits.slice();
      var last = b.labels[b.labels.length - 1];
      var s2 = 777;
      function nz() { s2 = (s2 * 48271) % 2147483647; return s2 / 2147483647 - 0.5; }
      st.D = {};
      for (var k in b.pairs) {
        var v = b.pairs[k];
        var parts = k.split(',');
        if (parts[0] === last || parts[1] === last) {
          /* 마지막 분류군의 말단 가지만 늘이거나 줄인다(대략 거리의 절반으로 본다) */
          v = v + (st.rate - 1) * 0.5 * Math.min.apply(null, [v].concat(
            b.labels.filter(function (x) { return x !== last; }).map(function (x) { return b.pairs[key(last, x)]; })));
        }
        v = v * (1 + st.noise / 100 * 2 * nz());
        st.D[k] = Math.max(0.001, v);
      }
      st.work = { labels: st.labels.slice(), D: Object.assign({}, st.D), tree: {}, bl: {} };
      st.labels.forEach(function (nm) { st.work.tree[nm] = { name: nm, kids: [] }; });
      st.steps = [];
      st.done = false;
      draw();
    }

    function rOf(w, a) {
      var s = 0;
      w.labels.forEach(function (b) { if (b !== a) s += w.D[key(a, b)]; });
      return s;
    }
    function qMat(w) {
      var n = w.labels.length, out = {};
      w.labels.forEach(function (a, i) {
        w.labels.forEach(function (b, j) {
          if (j > i) out[key(a, b)] = (n - 2) * w.D[key(a, b)] - rOf(w, a) - rOf(w, b);
        });
      });
      return out;
    }

    function oneStep() {
      var w = st.work;
      if (w.labels.length <= 3) { finish(); return; }
      var n = w.labels.length;
      var crit = st.method === 'nj' ? qMat(w) : null;
      var bestK = null, bestV = Infinity;
      w.labels.forEach(function (a, i) {
        w.labels.forEach(function (b, j) {
          if (j <= i) return;
          var v = st.method === 'nj' ? crit[key(a, b)] : w.D[key(a, b)];
          if (v < bestV - 1e-12) { bestV = v; bestK = key(a, b); }
        });
      });
      var pr = bestK.split(',');
      var a = pr[0], b = pr[1];
      var nm = 'U' + (st.steps.length + 1);
      var la, lb;
      if (st.method === 'nj') {
        la = w.D[bestK] / 2 + (rOf(w, a) - rOf(w, b)) / (2 * (n - 2));
        lb = w.D[bestK] - la;
      } else {
        la = lb = w.D[bestK] / 2;
      }
      var node = { name: nm, kids: [{ n: w.tree[a], l: la }, { n: w.tree[b], l: lb }] };
      var D2 = {};
      var rest = w.labels.filter(function (x) { return x !== a && x !== b; });
      rest.forEach(function (x, i) {
        rest.forEach(function (y, j) { if (j > i) D2[key(x, y)] = w.D[key(x, y)]; });
        D2[key(nm, x)] = st.method === 'nj'
          ? (w.D[key(a, x)] + w.D[key(b, x)] - w.D[bestK]) / 2
          : (w.D[key(a, x)] + w.D[key(b, x)]) / 2;
      });
      var closest = null, cv2 = Infinity;
      w.labels.forEach(function (x, i) {
        w.labels.forEach(function (y, j) {
          if (j > i && w.D[key(x, y)] < cv2) { cv2 = w.D[key(x, y)]; closest = key(x, y); }
        });
      });
      st.steps.push({ pair: bestK, val: bestV, la: la, lb: lb, nm: nm, closest: closest, cval: cv2, n: n });
      var tree = {};
      rest.forEach(function (x) { tree[x] = w.tree[x]; });
      tree[nm] = node;
      st.work = { labels: rest.concat([nm]), D: D2, tree: tree, bl: w.bl };
      if (st.work.labels.length <= 3) finish();
    }

    function finish() {
      var w = st.work;
      if (st.done || w.labels.length !== 3) { st.done = true; return; }
      var L = w.labels;
      var d = function (a, b) { return w.D[key(a, b)]; };
      var l0 = (d(L[0], L[1]) + d(L[0], L[2]) - d(L[1], L[2])) / 2;
      var l1 = d(L[0], L[1]) - l0;
      var l2 = d(L[0], L[2]) - l0;
      if (st.method === 'closest') {
        l0 = d(L[0], L[1]) / 2; l1 = d(L[0], L[1]) / 2; l2 = d(L[0], L[2]) / 2;
      }
      st.root = { name: 'W', kids: [{ n: w.tree[L[0]], l: l0 }, { n: w.tree[L[1]], l: l1 }, { n: w.tree[L[2]], l: l2 }] };
      st.done = true;
    }

    function leavesOf(n) {
      if (!n.kids.length) return [n.name];
      var out = [];
      n.kids.forEach(function (k) { out = out.concat(leavesOf(k.n)); });
      return out;
    }
    /* 한 쪼갬은 어느 쪽에서 적어도 같은 쪼갬이다 — 기준 잎을 뺀 쪽으로 적어 맞춘다 */
    function sameSplits(a, b) {
      var all = st.labels.slice().sort();
      function key(list) {
        return list.map(function (sp) {
          var one = sp.split(','), has = {};
          one.forEach(function (x) { has[x] = 1; });
          var other = all.filter(function (x) { return !has[x]; });
          return (has[all[0]] ? other : one).slice().sort().join(',');
        }).sort().join(' | ');
      }
      return key(a || []) === key(b || []);
    }
    function gotSplits() {
      if (!st.root) return null;
      var all = leavesOf(st.root).sort(), out = [];
      function walk(n) {
        n.kids.forEach(function (k) {
          var lv = leavesOf(k.n).sort();
          if (lv.length > 1 && lv.length < all.length - 1) out.push(lv.join(','));
          walk(k.n);
        });
      }
      walk(st.root);
      return out;
    }

    /* ── 그리기 ── */
    function drawTree(T, node, x, y, w, h) {
      var lv = leavesOf(node);
      var dy = Math.min(26, (h - 16) / Math.max(1, lv.length));
      var maxd = 0;
      (function depth(n, d) {
        if (!n.kids.length) { maxd = Math.max(maxd, d); return; }
        n.kids.forEach(function (k) { depth(k.n, d + k.l); });
      })(node, 0);
      var sc = maxd > 0 ? (w - 52) / maxd : 1;
      var row = 0;
      (function rec(n, x0, d) {
        if (!n.kids.length) {
          var yy = y + 10 + dy * row + dy / 2; row++;
          ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody; ctx.textAlign = 'left';
          ctx.fillText(n.name, x0 + 5, yy + 4);
          return yy;
        }
        var ys = n.kids.map(function (k) {
          var yk = rec(k.n, x0 + k.l * sc, d + k.l);
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.0; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(x0, yk); ctx.lineTo(x0 + k.l * sc, yk); ctx.stroke();
          return yk;
        });
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(x0, Math.min.apply(null, ys)); ctx.lineTo(x0, Math.max.apply(null, ys)); ctx.stroke();
        return (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;
      })(node, x + 6, 0);
    }

    function matrix(T, w, x, y, cw, rh, crit, hiKey, title, col) {
      ctx.fillStyle = T.figInk; ctx.font = 'bold 11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText(title, x, y - 5);
      var L = w.labels;
      ctx.font = '10px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      L.forEach(function (b, j) { ctx.fillText(b, x + 30 + cw * j + cw / 2, y + rh - 3); });
      L.forEach(function (a, i) {
        ctx.textAlign = 'right'; ctx.font = 'bold 10px ' + T.fontBody; ctx.fillStyle = T.figInk;
        ctx.fillText(a, x + 27, y + rh * (i + 1) + rh * 0.7);
        L.forEach(function (b, j) {
          var xx = x + 30 + cw * j, yy = y + rh * (i + 1);
          var k = key(a, b);
          var hi = (k === hiKey && j !== i);
          ctx.fillStyle = hi ? (col === 'q' ? T.figSoftGreen : T.figSoftRed) : T.figPanel;
          ctx.fillRect(xx, yy, cw, rh);
          ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.7; ctx.strokeRect(xx, yy, cw, rh);
          var txt = i === j ? '—' : (j > i ? (crit ? crit[k] : w.D[k]) : null);
          if (txt !== null && txt !== undefined) {
            ctx.fillStyle = hi ? (col === 'q' ? T.figGreen : T.figRed) : T.figInk;
            ctx.font = (hi ? 'bold ' : '') + '10px ' + T.fontBody; ctx.textAlign = 'center';
            ctx.fillText(typeof txt === 'number' ? txt.toFixed(2) : txt, xx + cw / 2, yy + rh * 0.72);
          }
        });
      });
      return y + rh * (L.length + 1);
    }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h;
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, W, H);
      var narrow = W < 560;
      var w = st.work;
      var lw = narrow ? W : W * 0.47;
      var cw = Math.min(34, (lw - 46) / Math.max(1, w.labels.length));
      var rh = 17;

      /* 거리 행렬 + r */
      var crit = w.labels.length > 3 && st.method === 'nj' ? qMat(w) : null;
      var minK = null, minV = Infinity;
      w.labels.forEach(function (a, i) {
        w.labels.forEach(function (b, j) {
          if (j <= i) return;
          var v = st.method === 'nj' && crit ? crit[key(a, b)] : w.D[key(a, b)];
          if (v < minV) { minV = v; minK = key(a, b); }
        });
      });
      var closeK = null, closeV = Infinity;
      w.labels.forEach(function (a, i) {
        w.labels.forEach(function (b, j) {
          if (j > i && w.D[key(a, b)] < closeV) { closeV = w.D[key(a, b)]; closeK = key(a, b); }
        });
      });
      var yEnd = matrix(T, w, 10, 28, cw, rh, null, closeK, '거리 행렬 (붉은 칸 = 거리가 가장 작은 쌍)', 'd');
      /* r 열 */
      ctx.font = '10px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figTeal;
      ctx.fillText('r', 10 + 30 + cw * w.labels.length + 17, 28 + rh - 3);
      w.labels.forEach(function (a, i) {
        var xx = 10 + 30 + cw * w.labels.length + 2, yy = 28 + rh * (i + 1);
        ctx.fillStyle = T.figSoftTeal; ctx.fillRect(xx, yy, 30, rh);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.7; ctx.strokeRect(xx, yy, 30, rh);
        ctx.fillStyle = T.figTeal; ctx.textAlign = 'center';
        ctx.fillText(rOf(w, a).toFixed(2), xx + 15, yy + rh * 0.72);
      });
      var yEnd2 = yEnd + 28;
      if (crit) {
        yEnd2 = matrix(T, w, 10, yEnd + 26, cw, rh, crit, minK,
               'Q 행렬  Q = (n − 2)d − r(i) − r(j)  (초록 칸 = 최솟값)', 'q');
      } else if (st.method === 'closest') {
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('가장 가까운 쌍부터 묶기 — Q 를 쓰지 않는다', 10, yEnd + 24);
      } else {
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('잎이 셋 남았다 — 세 점 식으로 마무리', 10, yEnd + 24);
      }

      /* 오른쪽: 나무와 기록 */
      var rx = narrow ? 10 : lw + 10;
      var ry = narrow ? Math.max(H * 0.52, yEnd2 + 24) : 28;
      var rw = narrow ? W - 20 : W - lw - 20;
      ctx.fillStyle = T.figInk; ctx.font = 'bold 11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText(st.root ? '복원된 나무 (가지 길이에 비례)' : '지금까지 묶인 부분', rx, ry - 5);
      var node = st.root || { name: '*', kids: w.labels.map(function (x) { return { n: w.tree[x], l: 0.12 }; }) };
      var treeH = narrow ? Math.min(H * 0.28, H - ry - 96) : H * 0.42;
      var ly = narrow ? ry + treeH + 24 : H * 0.50 + 28;
      drawTree(T, node, rx, ry, rw, treeH);
      ctx.fillStyle = T.figInk; ctx.font = 'bold 11px ' + T.fontBody;
      ctx.fillText('단계 기록', rx, ly);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      var shown = st.steps.slice(-5);
      shown.forEach(function (s, i) {
        var tag = st.method === 'nj' ? ('Q = ' + s.val.toFixed(2)) : ('d = ' + s.val.toFixed(2));
        ctx.fillText((st.steps.length - shown.length + i + 1) + '. ' + s.pair.replace(',', ' + ')
          + ' → ' + s.nm + '   ' + tag + '   가지 ' + s.la.toFixed(2) + ' / ' + s.lb.toFixed(2),
          rx, ly + 16 + i * 15);
      });
      if (!st.steps.length) ctx.fillText('「한 단계 실행」을 눌러 보자.', rx, ly + 16);

      rStep.set(st.steps.length + ' / ' + Math.max(0, st.labels.length - 3));
      var lastS = st.steps[st.steps.length - 1];
      rPair.set(lastS ? lastS.pair.replace(',', ' + ') : '아직 없음');
      rQ.set(lastS ? (st.method === 'nj' ? 'Q = ' + lastS.val.toFixed(3) : 'd = ' + lastS.val.toFixed(3)) : '—');
      rClose.set(closeK ? closeK.replace(',', ' + ') + ' (d = ' + closeV.toFixed(2) + ')' : '—');
      if (!st.root) {
        rSame.set('아직 모름');
      } else {
        var got = gotSplits();
        var want = st.trueSplits;
        rSame.set(sameSplits(got, want) ? '같다 (쪼갬 ' + (want.join(' | ') || '없음') + ')' : '다르다 (얻은 쪼갬 ' + (got.join(' | ') || '없음') + ')');
      }
      bStep.disabled = !!st.root;
    }

    loadBase(DEFAULT);
    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
