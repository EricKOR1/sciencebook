/* 진화생물학 2 ⑯ 합류 나무 만들기.
   표본 n 개의 계보를 과거로 거슬러 올린다. 계통이 k 개 남아 있는 동안 합류는 2Ne 세대를 1 로 하는 시간 눈금에서
   비율 k(k−1)/2 ÷ λ(t) 로 일어난다(λ(t) = 그때의 집단 크기 ÷ 지금 크기). λ = 1 이면 E[T_k] = 4Ne/[k(k−1)] 세대이다.
   가지에는 평균 (θ/2)×(가지 길이, 2Ne 세대 단위) 인 포아송 수의 돌연변이가 떨어지고, 그 가지 아래의 표본이 변이를 갖는다.
   구간 수를 올리면 서로 다른 나무를 그만큼 뽑는다(재조합이 아주 많은 극한의 모식이다). */
(function () {
  function mulberry(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function pois(m, rnd) {
    if (m <= 0) return 0;
    if (m < 30) { var L = Math.exp(-m), k = 0, p = 1; do { k++; p *= rnd(); } while (p > L); return k - 1; }
    var u1 = rnd() || 1e-12, u2 = rnd();
    var z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    return Math.max(0, Math.round(m + Math.sqrt(m) * z));
  }
  // λ(t): 지금(t = 0)을 1 로 본 과거 t(2Ne 세대 단위)에서의 집단 크기 비
  function lam(hist, t) {
    if (hist.mode === 'exp') return t < hist.t1 ? 1 : 1 / hist.f;      // 팽창: 옛날에 작았다
    if (hist.mode === 'bot') return (t >= hist.t1 && t < hist.t2) ? 1 / hist.f : 1;  // 병목
    return 1;
  }
  function drawTree(n, hist, theta, rnd) {
    var nodes = [];                      // {ch:[], t, kids}
    for (var i = 0; i < n; i++) nodes.push({ id: i, t: 0, ch: null, leaves: [i] });
    var act = nodes.slice(), t = 0, ev = [], k = n;
    while (k > 1) {
      var c = k * (k - 1) / 2;
      // 비균질 포아송: 작은 걸음으로 시간을 밀어 올린다
      var step;
      while (true) {
        var r = c / lam(hist, t);
        step = Math.min(0.004, 0.08 / r);
        if (rnd() < r * step) { t += step * rnd(); break; }
        t += step;
        if (t > 60) break;
      }
      var a = (rnd() * k) | 0, b = (rnd() * (k - 1)) | 0; if (b >= a) b++;
      var na = act[a], nb = act[b];
      var nn = { id: nodes.length, t: t, ch: [na, nb], leaves: na.leaves.concat(nb.leaves) };
      nodes.push(nn);
      act = act.filter(function (x) { return x !== na && x !== nb; }); act.push(nn);
      ev.push({ k: k, t: t });
      k--;
    }
    var root = act[0], tot = 0;
    nodes.forEach(function (nd) { if (nd !== root) tot += (nd.parentT || 0); });
    // 가지 길이와 돌연변이
    var muts = [];
    (function walk(nd) {
      if (!nd.ch) return;
      nd.ch.forEach(function (c2) {
        var len = nd.t - c2.t; tot += len;
        var m = pois(theta / 2 * len, rnd);
        for (var j = 0; j < m; j++) muts.push(c2.leaves.slice());
        walk(c2);
      });
    })(root);
    return { nodes: nodes, root: root, ev: ev, tmrca: root.t, total: tot, muts: muts, n: n };
  }
  var core = { drawTree: drawTree, lam: lam };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-coalescent-tree-lab', {
    title: '합류 나무 만들기',
    caption: '표본의 계보를 과거로 거슬러 올려 나무를 한 그루 뽑고, 그 가지에 돌연변이를 떨어뜨려 서열과 빈도 스펙트럼을 만든다. '
      + '"다시 뽑기"를 눌러 보자. 같은 매개변수에서도 나무 모양과 공통 조상까지의 시간이 크게 달라진다 — 융합은 평균이 아니라 분포다. '
      + '"100 번 더"로 TMRCA 분포를 쌓고, 집단 크기 역사를 팽창이나 병목으로 바꾸어 나무가 별 모양 또는 두 묶음으로 바뀌고 '
      + '스펙트럼이 함께 움직이는 것을 보자. 나무 오른쪽의 세로 막대는 구간마다 실제로 뽑힌 길이이고 점선은 평균 4Ne/[k(k−1)] 이다. '
      + '구간 수를 올리면 나무를 그만큼 따로 뽑는다 — 재조합이 아주 많아 구간끼리 독립인 극한의 모식이며, 실제로는 이웃 구간의 나무가 서로 닮는다. '
      + '씨앗을 고정했으므로 누르는 차례가 같으면 같은 나무가 나온다.',
    init: function (api) {
      var P = { n: 8, logNe: 4, theta: 10, seg: 1, f: 10, mode: 'flat' };
      var base = 20261238, draws = 0, trees = [], hist = [];
      function histPar() { return { mode: P.mode, f: P.f, t1: P.mode === 'exp' ? 0.1 : 0.15, t2: 0.3 }; }
      function pull(record) {
        var rnd = mulberry((base + draws * 7919) >>> 0);
        draws++;
        trees = [];
        for (var i = 0; i < P.seg; i++) trees.push(drawTree(P.n, histPar(), P.theta / P.seg, rnd));
        if (record) hist.push(trees[0].tmrca);
      }
      function sfs() {
        var a = new Array(P.n).fill(0), S = 0;
        trees.forEach(function (tr) { tr.muts.forEach(function (m) { if (m.length < P.n) { a[m.length]++; S++; } }); });
        return { a: a, S: S };
      }
      function Ne() { return Math.round(Math.pow(10, P.logNe)); }

      var rT = api.readout('TMRCA = ');
      var rL = api.readout('나무 전체 길이 = ');
      var rS = api.readout('분리 자리 수 S = ');
      var rN = api.readout('뽑은 나무 수 = ');
      var g1 = api.group();
      api.slider({ id: 'mj-coalescent-tree-lab-n', label: '표본 수 n', min: 2, max: 30, step: 1, value: P.n, parent: g1,
        format: function (v) { return String(v); }, onInput: function (v) { P.n = +v; hist = []; pull(true); show(); } });
      api.slider({ id: 'mj-coalescent-tree-lab-theta', label: 'θ = 4Ne·μ', min: 1, max: 40, step: 1, value: P.theta, parent: g1,
        format: function (v) { return String(v); }, onInput: function (v) { P.theta = +v; pull(false); show(); } });
      var g2 = api.group();
      api.slider({ id: 'mj-coalescent-tree-lab-ne', label: '유효 집단 크기 Ne', min: 3, max: 5, step: 0.01, value: P.logNe, parent: g2,
        format: function (v) { var x = Math.round(Math.pow(10, v)); return x >= 10000 ? (x / 1000) + '천' : String(x); },
        onInput: function (v) { P.logNe = +v; show(); } });
      api.slider({ id: 'mj-coalescent-tree-lab-seg', label: '구간 수 (재조합)', min: 1, max: 6, step: 1, value: P.seg, parent: g2,
        format: function (v) { return v === 1 ? '1 (재조합 없음)' : String(v); },
        onInput: function (v) { P.seg = +v; hist = []; pull(true); show(); } });
      api.slider({ id: 'mj-coalescent-tree-lab-f', label: '크기 변화 배수', min: 2, max: 50, step: 1, value: P.f, parent: g2,
        format: function (v) { return P.mode === 'flat' ? '– (일정)' : (v + ' 배'); },
        onInput: function (v) { P.f = +v; hist = []; pull(true); show(); } });
      var g3 = api.group(), bs = {};
      function setMode(m) {
        P.mode = m; hist = [];
        ['flat', 'exp', 'bot'].forEach(function (k) { bs[k].setAttribute('aria-pressed', k === m ? 'true' : 'false'); });
        pull(true); show();
      }
      bs.flat = api.button('일정한 크기', function () { setMode('flat'); }, { parent: g3, toggle: true, pressed: true });
      bs.exp = api.button('팽창', function () { setMode('exp'); }, { parent: g3, toggle: true, pressed: false });
      bs.bot = api.button('병목', function () { setMode('bot'); }, { parent: g3, toggle: true, pressed: false });
      var g4 = api.group();
      api.button('다시 뽑기', function () { pull(true); show(); }, { parent: g4, primary: true });
      api.button('100 번 더', function () { for (var i = 0; i < 100; i++) pull(true); show(); }, { parent: g4 });
      api.button('기록 지우기', function () { hist = []; show(); }, { parent: g4 });

      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.0 : 0.62; },
        label: '융합 나무, 빈도 스펙트럼, 서열 표, TMRCA 분포' });
      var ctx = cv.ctx;
      function txt(T, s, x, y, col, al, size, bold) {
        ctx.fillStyle = col; ctx.textAlign = al || 'left';
        ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T.fontBody; ctx.fillText(s, x, y);
      }
      function gen(u) { return Math.round(u * 2 * Ne()); }
      function nfm(v) {
        if (v >= 1e5) return (v / 1000).toFixed(0) + ' 천';
        if (v >= 1e4) return (v / 1000).toFixed(1) + ' 천';
        return String(v);
      }
      function show() {
        var tr = trees[0], q = sfs();
        rT.set(nfm(gen(tr.tmrca)) + ' 세대  (평균 4Ne = ' + nfm(4 * Ne()) + ')');
        rL.set(nfm(gen(tr.total)) + ' 세대');
        rS.set(q.S + (P.seg > 1 ? '  (구간 ' + P.seg + ' 개를 합쳐)' : ''));
        rN.set(String(draws) + (hist.length ? '  (기록 ' + hist.length + ')' : '  (기록 없음)'));
        draw();
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, wide = w >= 560;
        ctx.clearRect(0, 0, w, h);
        var A, B, C, D;
        if (wide) {
          A = { x: 10, y: 24, w: w * 0.44 - 20, h: h - 54 };
          B = { x: w * 0.44 + 44, y: 24, w: w * 0.56 - 64, h: (h - 60) * 0.42 };
          C = { x: w * 0.44 + 44, y: 24 + (h - 60) * 0.42 + 46, w: w * 0.56 - 64, h: (h - 60) * 0.24 };
          D = { x: w * 0.44 + 44, y: 24 + (h - 60) * 0.72 + 64, w: w * 0.56 - 64, h: (h - 60) * 0.28 - 20 };
        } else {
          A = { x: 10, y: 40, w: w - 20, h: h * 0.28 };
          B = { x: 44, y: 40 + h * 0.28 + 46, w: w - 64, h: h * 0.15 };
          C = { x: 44, y: 40 + h * 0.43 + 86, w: w - 64, h: h * 0.11 };
          D = { x: 44, y: 40 + h * 0.54 + 132, w: w - 64, h: h * 0.15 };
        }
        var tr = trees[0], n = P.n;
        // (가) 나무
        var tmax = tr.tmrca * 1.08 || 1, lx = A.x + 8, lw = A.w - 92;
        var X = function (i) { return lx + (n === 1 ? lw / 2 : i / (n - 1) * lw); };
        var Y = function (t) { return A.y + A.h - 18 - (A.h - 34) * (t / tmax); };
        // 잎 자리 정하기(나무 모양대로 펼친다)
        var order = [], idx = {};
        (function walk(nd) { if (!nd.ch) { idx[nd.id] = order.length; order.push(nd.id); return; } walk(nd.ch[0]); walk(nd.ch[1]); })(tr.root);
        var px = {};
        (function pos(nd) {
          if (!nd.ch) { px[nd.id] = X(idx[nd.id]); return px[nd.id]; }
          var a = pos(nd.ch[0]), b = pos(nd.ch[1]); px[nd.id] = (a + b) / 2; return px[nd.id];
        })(tr.root);
        ctx.lineWidth = 1.8; ctx.strokeStyle = T.figBlue;
        (function seg(nd) {
          if (!nd.ch) return;
          nd.ch.forEach(function (c2) {
            ctx.beginPath();
            ctx.moveTo(px[c2.id], Y(c2.t)); ctx.lineTo(px[c2.id], Y(nd.t)); ctx.lineTo(px[nd.id], Y(nd.t)); ctx.stroke();
            seg(c2);
          });
        })(tr.root);
        // 돌연변이 점
        ctx.fillStyle = T.figRed;
        var mi = 0;
        (function mk(nd) {
          if (!nd.ch) return;
          nd.ch.forEach(function (c2) {
            var cnt = 0;
            tr.muts.forEach(function (m) { if (m.length === c2.leaves.length && m[0] === c2.leaves[0]) cnt++; });
            for (var j = 0; j < cnt && j < 12; j++) {
              var yy = Y(c2.t) + (Y(nd.t) - Y(c2.t)) * (j + 1) / (cnt + 1);
              ctx.beginPath(); ctx.arc(px[c2.id], yy, 2.6, 0, 2 * Math.PI); ctx.fill();
            }
            mk(c2);
          });
        })(tr.root);
        for (var i = 0; i < n; i++) {
          ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(X(i), Y(0), Math.min(5, lw / n / 2.4), 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        }
        txt(T, '융합 나무 (위로 갈수록 과거)', A.x, A.y - 8, T.figInk, 'left', 12);
        txt(T, '· = 돌연변이, 점선 = 구간의 평균 길이', A.x + 40, A.y + A.h - 2, T.figMuted, 'left', 11);
        txt(T, '지금', A.x, Y(0) + 16, T.figMuted, 'left', 11);
        // 구간 길이 막대와 평균
        var bx = A.x + A.w - 72, scale = 0;
        tr.ev.forEach(function (e) { scale = Math.max(scale, e.k === n ? 0 : 0); });
        var prev = 0, maxLen = 0;
        var segs = tr.ev.map(function (e) { var L = e.t - prev; prev = e.t; maxLen = Math.max(maxLen, L); return { k: e.k, L: L, t0: e.t - L, t1: e.t }; });
        segs.forEach(function (s2) {
          var y0 = Y(s2.t0), y1 = Y(s2.t1);
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(bx, y0); ctx.lineTo(bx, y1); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(bx - 4, y0); ctx.lineTo(bx + 4, y0); ctx.moveTo(bx - 4, y1); ctx.lineTo(bx + 4, y1); ctx.stroke();
          var ex = 2 / (s2.k * (s2.k - 1));                     // E[T_k] = 4Ne/[k(k−1)] → 2Ne 단위로 2/[k(k−1)]
          if (s2.t0 + ex <= tmax) {
            var ye = Y(s2.t0 + ex);
            ctx.strokeStyle = T.figViolet; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(bx - 8, ye); ctx.lineTo(bx + 14, ye); ctx.stroke(); ctx.setLineDash([]);
          }
          if (Math.abs(y1 - y0) > 13) txt(T, 'T' + s2.k, bx + 18, (y0 + y1) / 2 + 4, T.figMuted, 'left', 11);
        });
        // (나) 빈도 스펙트럼
        var q = sfs(), top = 1;
        for (i = 1; i < n; i++) top = Math.max(top, q.a[i]);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x, B.y + B.h); ctx.lineTo(B.x + B.w, B.y + B.h); ctx.stroke();
        txt(T, '빈도 스펙트럼 (변이 서열 수 i)', B.x - 6, B.y - 8, T.figInk, 'left', 12);
        txt(T, String(top), B.x - 5, B.y + 4, T.figMuted, 'right', 11);
        var bwd = B.w / (n - 1);
        for (i = 1; i < n; i++) {
          var bh = q.a[i] / top * B.h;
          ctx.fillStyle = T.figBlue; ctx.fillRect(B.x + (i - 1) * bwd + 1.5, B.y + B.h - bh, Math.max(1.5, bwd - 3), bh);
        }
        txt(T, '1', B.x + bwd / 2, B.y + B.h + 15, T.figMuted, 'center', 11);
        txt(T, String(n - 1), B.x + B.w - bwd / 2, B.y + B.h + 15, T.figMuted, 'center', 11);
        // (다) 서열 표
        txt(T, '서열 표 (가로 = 자리, 세로 = 표본)', C.x - 6, C.y - 8, T.figInk, 'left', 12);
        var cols = [];
        trees.forEach(function (t2) { t2.muts.forEach(function (m) { if (m.length < n) cols.push(m); }); });
        cols.sort(function (a2, b2) { return b2.length - a2.length; });
        var nc = Math.min(cols.length, 46);
        if (!nc) txt(T, '변이가 없다', C.x + 4, C.y + C.h / 2, T.figMuted, 'left', 12);
        var cw = C.w / Math.max(nc, 1), rh = C.h / n;
        for (var c3 = 0; c3 < nc; c3++) {
          var set = {}; cols[c3].forEach(function (v) { set[v] = 1; });
          for (var r2 = 0; r2 < n; r2++) {
            ctx.fillStyle = set[order[r2]] ? T.figInk : T.figLine;
            ctx.fillRect(C.x + c3 * cw, C.y + r2 * rh, Math.max(1, cw - 0.8), Math.max(1, rh - 0.8));
          }
        }
        if (cols.length > nc) txt(T, '… 모두 ' + cols.length + ' 자리', C.x + C.w, C.y + C.h + 14, T.figMuted, 'right', 11);
        // (라) TMRCA 분포
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(D.x, D.y); ctx.lineTo(D.x, D.y + D.h); ctx.lineTo(D.x + D.w, D.y + D.h); ctx.stroke();
        txt(T, 'TMRCA 분포 (기록 ' + hist.length + ' 그루)', D.x - 6, D.y - 8, T.figInk, 'left', 12);
        if (hist.length < 8) {
          txt(T, '"100 번 더"를 눌러 쌓아 보자', D.x + D.w / 2, D.y + D.h / 2, T.figMuted, 'center', 12);
        } else {
          var hm = 0; hist.forEach(function (v) { hm = Math.max(hm, v); });
          hm = Math.max(hm, 1e-6);
          var nb = 24, bins = new Array(nb).fill(0);
          hist.forEach(function (v) { bins[Math.min(nb - 1, Math.floor(v / hm * nb))]++; });
          var bm = Math.max.apply(null, bins);
          ctx.fillStyle = T.figTeal;
          for (var k2 = 0; k2 < nb; k2++) if (bins[k2]) {
            var hh = bins[k2] / bm * D.h;
            ctx.fillRect(D.x + k2 / nb * D.w + 1, D.y + D.h - hh, D.w / nb - 2, hh);
          }
          var cx2 = D.x + tr.tmrca / hm * D.w;
          ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(cx2, D.y); ctx.lineTo(cx2, D.y + D.h); ctx.stroke();
          txt(T, '지금 나무', Math.min(cx2 + 4, D.x + D.w - 4), D.y + 12, T.figRed, cx2 + 60 > D.x + D.w ? 'right' : 'left', 11);
          txt(T, '0', D.x, D.y + D.h + 15, T.figMuted, 'center', 11);
          txt(T, nfm(gen(hm)) + ' 세대', D.x + D.w, D.y + D.h + 15, T.figMuted, 'right', 11);
        }
      }
      pull(true); api.onResize(show); show();
    },
  });
})();
