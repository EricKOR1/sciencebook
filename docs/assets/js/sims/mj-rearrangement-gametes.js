/* genet-4 염색체 변이와 세포유전학: 상호 전좌·역위 이형 접합체의 배우자 세기 */
(function () {
  function mulberry(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function poisson(lam, rnd) { var L = Math.exp(-lam), k = 0, p = 1; do { k++; p *= rnd(); } while (p > L); return k - 1; }

  /* ── 상호 전좌 ── 분리 방식: 0 교대, 1 인접-1, 2 인접-2. 표지 A 는 T1(전좌), a 는 N1(정상) 에서 시작.
     표지–절단점 구간에서 교차가 일어나면(확률 2r) N1 의 염색 분체 하나와 T1 의 염색 분체 하나가 표지를 맞바꾼다. */
  function transMeiosis(a, b, r, rnd) {
    var u = rnd(), type = u < a ? 0 : (u < a + b ? 2 : 1);
    var xo = rnd() < 2 * r;
    var N1 = ['a', xo ? 'A' : 'a'], T1 = ['A', xo ? 'a' : 'A'];
    var poles;
    if (type === 0) poles = [[['N1', N1], ['N2']], [['T1', T1], ['T2']]];
    else if (type === 1) poles = [[['N1', N1], ['T2']], [['T1', T1], ['N2']]];
    else poles = [[['N1', N1], ['T1', T1]], [['N2'], ['T2']]];
    var gam = [];
    poles.forEach(function (pole) {
      for (var c = 0; c < 2; c++) {
        var names = pole.map(function (p) { return p[0]; });
        var marks = pole.filter(function (p) { return p[1]; }).map(function (p) { return p[1][c]; });
        var key = names.slice().sort().join('+');
        var kind = key === 'N1+N2' ? 'normal' : key === 'T1+T2' ? 'trans' : 'unbal';
        var rec = kind === 'normal' ? marks[0] === 'A' : kind === 'trans' ? marks[0] === 'a' : false;
        gam.push({ kind: kind, rec: rec, names: names });
      }
    });
    return { type: type, xo: xo, gametes: gam };
  }
  function transPop(a, b, r, seed, M) {
    var rnd = mulberry(seed * 7919 + 11), out = { normal: 0, trans: 0, unbal: 0, rec: 0, meioses: [] };
    for (var i = 0; i < M; i++) {
      var m = transMeiosis(a, b, r, rnd); out.meioses.push(m);
      m.gametes.forEach(function (g) { out[g.kind]++; if (g.rec) out.rec++; });
    }
    var surv = out.normal + out.trans;
    out.total = 4 * M; out.surv = surv; out.rf = surv ? out.rec / surv : 0;
    return out;
  }

  /* ── 역위 ── 염색 분체 = [이름, 상동 좌표, 출처]. 교차는 상동 좌표 x 에서 두 염색 분체의 '낮은 쪽'과 '높은 쪽'을 잇는다. */
  var CHROM = {
    para: { N: [['●', 0], ['A', 1], ['B', 2], ['C', 3], ['D', 4], ['E', 5]], I: [['●', 0], ['A', 1], ['D', 4], ['C', 3], ['B', 2], ['E', 5]], lo: 2, hi: 4 },
    peri: { N: [['A', 1], ['B', 2], ['●', 3], ['C', 4], ['D', 5], ['E', 6]], I: [['A', 1], ['D', 5], ['C', 4], ['●', 3], ['B', 2], ['E', 6]], lo: 2, hi: 5 },
  };
  function mk(kind, src) { return CHROM[kind][src].map(function (e) { return [e[0], e[1], src]; }); }
  function split(ch, x) {
    for (var i = 0; i < ch.length - 1; i++) {
      var a = ch[i][1], b = ch[i + 1][1];
      if (Math.abs(a - b) === 1 && Math.min(a, b) < x && x < Math.max(a, b)) return [ch.slice(0, i + 1), ch.slice(i + 1)];
    }
    throw new Error('split');
  }
  function lowHigh(ch, x) { var s = split(ch, x); return s[0][s[0].length - 1][1] < x ? [s[0], s[1]] : [s[1].slice().reverse(), s[0].slice().reverse()]; }
  function cross(P, Q, x) { var p = lowHigh(P, x), q = lowHigh(Q, x); return [p[0].concat(q[1]), q[0].concat(p[1])]; }
  function orient(ch) { return ch[0][1] > ch[ch.length - 1][1] ? ch.slice().reverse() : ch; }
  function classify(ch, kind) {
    var names = ch.map(function (e) { return e[0]; }), nc = 0, cnt = {};
    names.forEach(function (n) { if (n === '●') nc++; else cnt[n] = (cnt[n] || 0) + 1; });
    var bal = nc === 1 && 'ABCDE'.split('').every(function (g) { return cnt[g] === 1; });
    var src = {}; ch.forEach(function (e) { src[e[0]] = e[2]; });
    var rec = bal && src.B !== src.C, label;
    if (nc === 2) label = '이동원체 — 불균형';
    else if (nc === 0) label = '무동원체 — 불균형';
    else if (!bal) {
      var dup = 'ABCDE'.split('').filter(function (g) { return (cnt[g] || 0) > 1; }), del = 'ABCDE'.split('').filter(function (g) { return !cnt[g]; });
      label = dup.join('') + ' 중복·' + del.join('') + ' 결실 — 불균형';
    } else {
      var o = orient(ch).map(function (e) { return e[0]; }).join('');
      var isN = o === CHROM[kind].N.map(function (e) { return e[0]; }).join('');
      var mixed = ch.some(function (e) { return e[2] !== ch[0][2]; });
      label = (isN ? '정상 순서' : '역위 순서') + (mixed ? ' · 재조합 — 균형' : ' — 균형');
    }
    return { bal: bal, rec: rec, label: label };
  }
  // xos: [[x, n, i]] n∈{0,1}(정상 염색 분체), i∈{2,3}(역위 염색 분체)
  function invMeiosis(kind, xos) {
    var cs = [mk(kind, 'N'), mk(kind, 'N'), mk(kind, 'I'), mk(kind, 'I')];
    xos.slice().sort(function (u, v) { return u[0] - v[0]; }).forEach(function (c) {
      var r = cross(cs[c[1]], cs[c[2]], c[0]); cs[c[1]] = r[0]; cs[c[2]] = r[1];
    });
    return cs.map(function (ch) { var k = classify(ch, kind); return { ch: orient(ch), bal: k.bal, rec: k.rec, label: k.label }; });
  }
  // 같은 교차를 역위 없는 두 상동 염색체(N, M)에 주면 B–C 재조합 빈도(기준값)
  function homMeiosis(kind, xos) {
    var base = CHROM[kind].N;
    function m(src) { return base.map(function (e) { return [e[0], e[1], src]; }); }
    var cs = [m('N'), m('N'), m('M'), m('M')];
    xos.slice().sort(function (u, v) { return u[0] - v[0]; }).forEach(function (c) { var r = cross(cs[c[1]], cs[c[2]], c[0]); cs[c[1]] = r[0]; cs[c[2]] = r[1]; });
    return cs.map(function (ch) { var s = {}; ch.forEach(function (e) { s[e[0]] = e[2]; }); return s.B !== s.C; });
  }
  function invPop(kind, Lcm, model, seed, M) {
    var rnd = mulberry(seed * 104729 + 7), C = CHROM[kind], out = { bal: 0, rec: 0, unbal: 0, homRec: 0, total: 4 * M };
    var mean = 2 * Lcm / 100;
    for (var i = 0; i < M; i++) {
      var k = model === 'one' ? (rnd() < Math.min(1, mean) ? 1 : 0) : poisson(mean, rnd), xos = [];
      for (var j = 0; j < k; j++) xos.push([C.lo + 0.001 + (C.hi - C.lo - 0.002) * rnd(), rnd() < 0.5 ? 0 : 1, rnd() < 0.5 ? 2 : 3]);
      invMeiosis(kind, xos).forEach(function (p) { if (!p.bal) out.unbal++; else { out.bal++; if (p.rec) out.rec++; } });
      homMeiosis(kind, xos).forEach(function (r) { if (r) out.homRec++; });
    }
    out.rf = out.bal ? out.rec / out.bal : 0;
    out.homRf = out.homRec / out.total;
    return out;
  }
  if (typeof module !== 'undefined') module.exports = { homMeiosis: homMeiosis, transPop: transPop, invMeiosis: invMeiosis, invPop: invPop, cross: cross, mk: mk };
  if (typeof Sims === 'undefined') return;

  var DEMO = { para: { n0: [], n1: [[2.5, 1, 2]], d2: [[2.5, 1, 2], [3.5, 1, 2]], d3: [[2.5, 1, 2], [3.5, 0, 2]], d4: [[2.5, 1, 2], [3.5, 0, 3]] },
    peri: { n0: [], n1: [[4.5, 1, 2]], d2: [[2.5, 1, 2], [4.5, 1, 2]], d3: [[2.5, 1, 2], [4.5, 0, 2]], d4: [[2.5, 1, 2], [4.5, 0, 3]] } };
  var TYPE_NAME = ['교대 분리', '인접-1 분리', '인접-2 분리'];

  Sims.register('mj-rearrangement-gametes', {
    title: '구조 변이 이형 접합체의 배우자 세기 — 상호 전좌와 역위',
    caption: '상호 전좌 모드에서는 4가 염색체의 분리 방식 비율과 표지–절단점 재조합 빈도 r 을 바꾸며 감수 분열 250번(배우자 1000개)을 뽑는다. 교대 비율을 바꾸면 살아남는 배우자의 비율만 바뀌고, 살아남은 배우자에서 잰 반불임–표지 재조합 빈도는 r 근처에 머무는 것을 확인해 보자. '
      + '역위 모드에서는 완내·완간 역위를 고르고, 한 번의 감수 분열에서 고리 안 교차 수(0·1·2)와 이중 교차의 가닥 조합에 따라 네 산물이 어떻게 되는지 보며, 고리 구간의 지도 길이로 배우자 1000개를 모은다. '
      + '가정: 교차는 고리(역위 구간 B–D) 안에서만 따지고 위치는 고르게, 가닥 선택은 무작위(염색 분체 간섭 없음), 불균형 배우자는 모두 살아남지 못한다고 본다. 막대의 수는 무작위 표본이라 기대값에서 조금씩 흔들린다.',
    init: function (api) {
      var P = 'mj-rearrangement-gametes';
      var st = { mode: 'trans', a: 0.5, b: 0.0, r: 0.10, seed: 1, kind: 'para', L: 30, model: 'one', demo: 'n1', show: 0, t: 1 };
      var res = null, demo = null;
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.56; }, label: '감수 분열 그림과 배우자 1000개의 막대그래프' });
      var ctx = cv.ctx;
      var r1 = api.readout('살아남는 배우자 '), r2 = api.readout('살아남은 배우자의 표지 재조합 빈도 '), r3 = api.readout('');
      var gMode = api.group(), gT = api.group(), gI = api.group(), gI2 = api.group();
      var bT = api.button('상호 전좌', function () { st.mode = 'trans'; sync(); compute(); }, { toggle: true, parent: gMode });
      var bI = api.button('역위', function () { st.mode = 'inv'; sync(); compute(); }, { toggle: true, parent: gMode });
      api.button('다시 뽑기', function () { st.seed++; compute(); }, { primary: true, parent: gMode });
      var sA = api.slider({ id: P + '-alt', label: '교대 분리 비율', min: 0, max: 1, step: 0.01, value: st.a, parent: gT, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.a = v; if (st.a + st.b > 1) { st.b = +(1 - st.a).toFixed(2); sB.input.value = st.b; } compute(); } });
      var sB = api.slider({ id: P + '-adj2', label: '인접-2 분리 비율', min: 0, max: 0.3, step: 0.01, value: st.b, parent: gT, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.b = Math.min(v, 1 - st.a); compute(); } });
      api.slider({ id: P + '-rf', label: '표지–절단점 재조합 빈도 r', min: 0, max: 0.25, step: 0.005, value: st.r, parent: gT, format: function (v) { return (v * 100).toFixed(1) + ' %'; }, onInput: function (v) { st.r = v; compute(); } });
      var bPa = api.button('완내 역위', function () { st.kind = 'para'; sync(); compute(); }, { toggle: true, parent: gI });
      var bPe = api.button('완간 역위', function () { st.kind = 'peri'; sync(); compute(); }, { toggle: true, parent: gI });
      var demoBtns = {};
      [['n0', '교차 0'], ['n1', '교차 1'], ['d2', '이중: 두 가닥'], ['d3', '이중: 세 가닥'], ['d4', '이중: 네 가닥']].forEach(function (d) {
        demoBtns[d[0]] = api.button(d[1], function () { st.demo = d[0]; sync(); compute(); }, { toggle: true, parent: gI });
      });
      api.slider({ id: P + '-map', label: '고리 구간(B–D)의 지도 길이', min: 0, max: 50, step: 1, value: st.L, parent: gI2, format: function (v) { return v + ' cM'; }, onInput: function (v) { st.L = v; compute(); } });
      var bOne = api.button('고리 안 교차 ≤ 1 번', function () { st.model = 'one'; sync(); compute(); }, { toggle: true, parent: gI2 });
      var bPo = api.button('푸아송(이중 교차 포함)', function () { st.model = 'poisson'; sync(); compute(); }, { toggle: true, parent: gI2 });
      function sync() {
        bT.setAttribute('aria-pressed', st.mode === 'trans'); bI.setAttribute('aria-pressed', st.mode === 'inv');
        gT.style.display = st.mode === 'trans' ? '' : 'none'; gI.style.display = gI2.style.display = st.mode === 'inv' ? '' : 'none';
        bPa.setAttribute('aria-pressed', st.kind === 'para'); bPe.setAttribute('aria-pressed', st.kind === 'peri');
        bOne.setAttribute('aria-pressed', st.model === 'one'); bPo.setAttribute('aria-pressed', st.model === 'poisson');
        Object.keys(demoBtns).forEach(function (k) { demoBtns[k].setAttribute('aria-pressed', st.demo === k); });
      }
      function compute() {
        if (st.mode === 'trans') {
          res = transPop(st.a, st.b, st.r, st.seed, 250);
          r1.set((res.surv / res.total * 100).toFixed(1) + ' % (기대 ' + (st.a * 100).toFixed(1) + ' %)');
          r2.set((res.rf * 100).toFixed(1) + ' % (r = ' + (st.r * 100).toFixed(1) + ' %)');
          r3.set('');
          st.show = 0;
        } else {
          res = invPop(st.kind, st.L, st.model, st.seed, 250);
          demo = invMeiosis(st.kind, DEMO[st.kind][st.demo]);
          r1.set(((res.bal) / res.total * 100).toFixed(1) + ' % (불균형 ' + (res.unbal / res.total * 100).toFixed(1) + ' %' + (st.model === 'one' ? ', 기대 ' + Math.min(st.L, 50) + ' %' : '') + ')');
          r2.set((res.rf * 100).toFixed(1) + ' % (B–C, 역위 없을 때 ' + (res.homRf * 100).toFixed(1) + ' %)');
          r3.set('');
        }
        st.t = api.reduced ? 1 : 0;
        if (!api.reduced) L.play();
        draw();
      }
      var L = api.loop(function (dt) {
        st.t += dt / 1.6;
        if (st.t >= 1.6) { st.t = 0; if (st.mode === 'trans') st.show = (st.show + 1) % 6; }
        if (st.mode === 'inv' && st.t >= 1) { st.t = 1; draw(); L.pause(); return; }
        draw();
      });
      function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
      function txt(s, x, y, col, size, align, bold) { ctx.fillStyle = col; ctx.font = (bold ? '700 ' : '') + (size || 12) + 'px ' + T.fontBody; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); }
      var T;
      function bars(x0, y0, w, h, items, total) {
        txt('배우자 ' + total + '개', x0, y0 + 2, T.figInk, 13, 'left', true);
        var bw = Math.min(70, (w - 20) / items.length - 14), max = total;
        var base = y0 + h - 34, top = y0 + 22;
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, base + 0.5); ctx.lineTo(x0 + w, base + 0.5); ctx.stroke();
        items.forEach(function (it, i) {
          var x = x0 + 10 + i * (w - 20) / items.length, hh = (base - top) * it.v / max;
          ctx.fillStyle = it.c; ctx.globalAlpha = 0.85; ctx.fillRect(x, base - hh, bw, hh); ctx.globalAlpha = 1;
          txt(String(it.v), x + bw / 2, base - hh - 4, T.figInk, 12, 'center');
          txt(it.l1, x + bw / 2, base + 15, T.figInk, 11, 'center');
          if (it.l2) txt(it.l2, x + bw / 2, base + 29, T.figMuted, 11, 'center');
        });
      }
      function drawTrans(x0, y0, w, h) {
        var m = res.meioses[st.show], type = m.type;
        txt('한 번의 감수 분열: ' + TYPE_NAME[type] + (m.xo ? ' · 표지 구간 교차' : ''), x0, y0 + 2, T.figInk, 13, 'left', true);
        // 두 극으로 갈린 뒤에도 팔이 제목(위)과 결과 글(아래 40 px) 사이에 머물게 한다
        var top = y0 + 16, bot = y0 + h - 40, cx = x0 + w / 2, cy = (top + bot) / 2, A = Math.min(w * 0.3, (bot - top) * 0.28), o = 5;
        var e = Math.min(1, Math.max(0, (st.t - 0.25) / 0.9)), D = e * Math.max(0, (bot - top) / 2 - A - o);
        var up = { 0: ['N1', 'N2'], 1: ['N1', 'T2'], 2: ['N1', 'T1'] }[type];
        function dy(n) { return up.indexOf(n) >= 0 ? -D : D; }
        var B = T.figBlue, Am = T.figAmber;
        var shapes = { N1: [[[-A, -o], [-o, -o], B], [[-o, -o], [-o, -A], B]], T1: [[[-A, o], [-o, o], B], [[-o, o], [-o, A], Am]],
          N2: [[[A, o], [o, o], Am], [[o, o], [o, A], Am]], T2: [[[A, -o], [o, -o], Am], [[o, -o], [o, -A], B]] };
        ctx.lineCap = 'round'; ctx.lineWidth = 6;
        Object.keys(shapes).forEach(function (n) {
          var d = dy(n);
          shapes[n].forEach(function (sg) { ctx.strokeStyle = sg[2]; ctx.beginPath(); ctx.moveTo(cx + sg[0][0], cy + sg[0][1] + d); ctx.lineTo(cx + sg[1][0], cy + sg[1][1] + d); ctx.stroke(); });
          var c = shapes[n][0][0];
          ctx.fillStyle = n === 'N1' || n === 'T1' ? B : Am; ctx.beginPath(); ctx.arc(cx + c[0] + (c[0] < 0 ? 10 : -10), cy + c[1] + d, 5, 0, 7); ctx.fill();
          txt(n, cx + c[0] + (c[0] < 0 ? -6 : 6), cy + c[1] + d + 4, T.figInk, 12, c[0] < 0 ? 'right' : 'left', true);
        });
        if (e >= 1) {
          var ok = type === 0;
          txt('극 1: ' + up.join(' + ') + ' · 극 2: ' + ['N1', 'N2', 'T1', 'T2'].filter(function (n) { return up.indexOf(n) < 0; }).join(' + '), cx, y0 + h - 22, T.figInk, 12, 'center');
          txt(ok ? '배우자 네 개 모두 균형' : '배우자 네 개 모두 불균형', cx, y0 + h - 4, ok ? T.figGreen : T.figRed, 13, 'center', true);
        }
      }
      function drawChromatid(ch, x, y, bw, alpha) {
        ctx.globalAlpha = alpha;
        var xx = x;
        ch.forEach(function (e) {
          var col = e[2] === 'N' ? T.figBlue : T.figRed, soft = e[2] === 'N' ? T.figSoftBlue : T.figSoftRed;
          if (e[0] === '●') { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(xx + 6, y, 5, 0, 7); ctx.fill(); xx += 12; }
          else { ctx.fillStyle = soft; rr(xx, y - 9, bw - 2, 18, 3); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.stroke(); txt(e[0], xx + (bw - 2) / 2, y + 4, T.figInk, 12, 'center'); xx += bw; }
        });
        ctx.globalAlpha = 1;
        return xx;
      }
      function drawInv(x0, y0, w, h) {
        txt((st.kind === 'para' ? '완내' : '완간') + ' 역위 · 한 번의 감수 분열의 네 산물', x0, y0 + 2, T.figInk, 13, 'left', true);
        var e = Math.min(1, st.t), bw = Math.min(24, (w - 20) / 8);
        var par = [mk(st.kind, 'N'), mk(st.kind, 'N'), mk(st.kind, 'I'), mk(st.kind, 'I')];
        var rowH = Math.min(44, (h - 30) / 4);
        for (var i = 0; i < 4; i++) {
          var y = y0 + 26 + i * rowH;
          var show = e < 0.5 ? par[i] : demo[i].ch;
          drawChromatid(show, x0 + 4, y, bw, e < 0.5 ? 1 - e : (e - 0.5) * 2);
          if (e >= 1) txt(demo[i].label, x0 + 4 + bw * 8 + 4, y + 4, demo[i].bal ? T.figGreen : T.figRed, 12, 'left', true);
          else txt(i < 2 ? '정상 염색 분체' : '역위 염색 분체', x0 + 4 + bw * 8 + 4, y + 4, T.figMuted, 12, 'left');
        }
      }
      function draw() {
        T = api.tokens();
        var W = cv.w, H = cv.h; ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, W, H);
        var wide = W >= 560, dW = wide ? W * 0.56 : W, dH = wide ? H : H * 0.55;
        var bx = wide ? dW + 8 : 8, by = wide ? 14 : dH + 10, bW = wide ? W - dW - 16 : W - 16, bH = wide ? H - 20 : H - dH - 16;
        if (st.mode === 'trans') {
          drawTrans(12, 14, dW - 20, dH - 20);
          bars(bx, by, bW, bH, [{ v: res.normal, c: T.figGreen, l1: '정상', l2: 'N1+N2' }, { v: res.trans, c: T.figTeal, l1: '균형 전좌', l2: 'T1+T2' }, { v: res.unbal, c: T.figRed, l1: '불균형', l2: '인접 분리' }], res.total);
        } else {
          drawInv(12, 14, dW - 20, dH - 20);
          bars(bx, by, bW, bH, [{ v: res.bal - res.rec, c: T.figGreen, l1: '균형', l2: '비재조합' }, { v: res.rec, c: T.figTeal, l1: '균형', l2: '재조합(B–C)' }, { v: res.unbal, c: T.figRed, l1: '불균형', l2: '' }], res.total);
        }
      }
      api.onResize(draw);
      sync(); compute();
    },
  });
})();
