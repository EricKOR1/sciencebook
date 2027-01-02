/* 진화생물학 3 ⑧ dN/dS 실험대: 코돈 Lc 개의 유전자를 열 구간으로 나누고, 한 구간 언저리에 양성 선택을 받는 자리를 모아 둔 뒤
   서열 쌍을 되풀이해 만들어 ① 유전자 전체 ω 의 분포 ② 구간별 ω 의 분포 ③ 두 가지 판정 방식의 검출력을 비교한다.
   동의 자리 0.75개·비동의 자리 2.25개/코돈, 차이는 각 자리에서 독립으로 뽑고 주크스–캔터로 보정한다. */
Sims.register('mj-dnds-sitewise-bench', {
  title: 'dN/dS 실험대 — 평균의 희석과 구간별 판정',
  caption: '코돈마다 동의 자리 0.75개·비동의 자리 2.25개로 두고, 참 ω 와 분기 거리 dS 로 자리마다 차이가 생길 확률을 주크스–캔터 식으로 계산해 서열 쌍을 200번 만든다. 양성 선택을 받는 자리는 항원 결합 영역처럼 유전자 가운데 한 구간에 모여 있다고 둔다. ①은 유전자 전체로 평균한 ω 의 분포(붉은 점선이 1, 파란 선이 참 평균), ②는 같은 자료를 열 구간으로 나누어 구간마다 따로 추정한 ω 의 분포, ③은 「전체 평균이 1을 넘으면 양성 선택」과 「어느 구간의 ω 가 임계값을 넘으면 양성 선택」의 검출력이다. 임계값은 양성 자리 비율을 0으로 둔 같은 조건에서 구간 최대 ω 의 95 번째 백분위수다. 양성 자리 비율을 올려도 전체 평균은 1을 좀처럼 넘지 못하고, 구간별 판정은 훨씬 먼저 반응한다. dS 를 키우면 동의 자리가 포화해 「추정 불가」가 늘고, 빠른 자리의 차이가 먼저 포화하는 탓에 전체 ω 가 참 평균보다 더 낮게 나온다. 유전자를 짧게 하면 두 분포가 모두 크게 흔들린다. 단순화: 자리는 서로 독립이고 자리마다 속도가 같으며, 다형은 섞이지 않았다고 본다. 난수는 씨앗을 고정해 「다시 뽑기」를 눌러야 바뀐다.',
  init: function (api) {
    var st = { Lc: 200, f: 0.05, wpos: 4, wbg: 0.12, ds: 0.4 };
    var REP = 200, NW = 10, SATP = 0.72;
    var seed = 90210;
    function rnd() {
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function gauss() {
      var u = Math.max(1e-9, rnd()), v = rnd();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    }
    function binom(n, p) {
      if (n <= 0 || p <= 0) return 0;
      if (n > 30) {
        var m = n * p, s = Math.sqrt(n * p * (1 - p));
        return Math.min(n, Math.max(0, Math.round(m + s * gauss())));
      }
      var c = 0;
      for (var i = 0; i < n; i++) if (rnd() < p) c++;
      return c;
    }
    function pdiff(w) { return 0.75 * (1 - Math.exp(-4 * w * st.ds / 3)); }
    function jc(p) { var z = 1 - 4 * p / 3; return z <= 0 ? Infinity : -0.75 * Math.log(z); }

    // 한 번의 모의 실험: { gene: ω 또는 null, win: [ω 또는 null, ...] }
    function oneGene(fpos) {
      var nS = Math.max(1, Math.round(0.75 * st.Lc / NW));
      var nN = Math.max(1, Math.round(2.25 * st.Lc / NW));
      var nPosTot = Math.round(fpos * nN * NW);
      // 양성 자리를 가운데 구간부터 채운다
      var order = [4, 5, 3, 6, 2, 7, 1, 8, 0, 9];
      var posIn = new Array(NW).fill(0), left = nPosTot;
      for (var k = 0; k < NW && left > 0; k++) {
        var take = Math.min(nN, left);
        posIn[order[k]] = take; left -= take;
      }
      var pS = pdiff(1), pB = pdiff(st.wbg), pP = pdiff(st.wpos);
      var Sd = 0, Nd = 0, win = [];
      for (var w = 0; w < NW; w++) {
        var sd = binom(nS, pS);
        var nd = binom(nN - posIn[w], pB) + binom(posIn[w], pP);
        Sd += sd; Nd += nd;
        var ps = sd / nS, pn = nd / nN;
        if (ps >= SATP || sd === 0) win.push(null);
        else {
          var o = jc(pn) / jc(ps);
          win.push(isFinite(o) ? o : null);
        }
      }
      var psg = Sd / (nS * NW), png = Nd / (nN * NW);
      var gene = null;
      if (psg < SATP && Sd > 0) {
        var og = jc(png) / jc(psg);
        if (isFinite(og)) gene = og;
      }
      return { gene: gene, win: win };
    }

    var res = null;
    function simulate() {
      var keep = seed;
      // ① 귀무(양성 자리 없음)에서 구간 최대 ω 의 95 백분위수
      var maxes = [];
      for (var i = 0; i < REP; i++) {
        var g0 = oneGene(0);
        var mx = -1;
        g0.win.forEach(function (v) { if (v !== null && v > mx) mx = v; });
        if (mx > 0) maxes.push(mx);
      }
      maxes.sort(function (a, b) { return a - b; });
      var crit = maxes.length ? maxes[Math.min(maxes.length - 1, Math.floor(0.95 * maxes.length))] : 1;
      crit = Math.max(crit, 1.0);
      // ② 실제 설정
      seed = (keep + 777) | 0;
      var genes = [], wins = [], nAgene = 0, nBgene = 0, undefG = 0, undefW = 0;
      for (i = 0; i < REP; i++) {
        var g = oneGene(st.f);
        if (g.gene === null) undefG++; else genes.push(g.gene);
        var hit = false, mx2 = -1;
        g.win.forEach(function (v) {
          if (v === null) { undefW++; return; }
          wins.push(v);
          if (v > mx2) mx2 = v;
        });
        if (g.gene !== null && g.gene > 1) nAgene++;
        if (mx2 > crit) hit = true;
        if (hit) nBgene++;
      }
      seed = keep;
      res = {
        genes: genes, wins: wins, crit: crit,
        powA: nAgene / REP, powB: nBgene / REP,
        undefG: undefG, undefW: undefW,
        trueAvg: st.f * st.wpos + (1 - st.f) * st.wbg,
      };
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 2.2 : 0.5; },
      label: '유전자 전체 ω 의 분포, 구간별 ω 의 분포, 두 판정 방식의 검출력 막대',
    });
    var ctx = cv.ctx;
    var rT = api.readout('참 평균 ω ');
    var rG = api.readout('전체 ω 의 중앙값 ');
    var rC = api.readout('구간 판정 임계값 ');
    var rPw = api.readout('검출력 ');

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        var ph = h / 3;
        return [0, 1, 2].map(function (i) {
          // ③ 은 세로 눈금이 '100%' 까지라 왼쪽을 더 비워 둔다
          return { x: i === 2 ? 72 : 54, y: i * ph + 28, w: w - (i === 2 ? 90 : 72), h: ph - 78 };
        });
      }
      var cw = w / 3;
      return [0, 1, 2].map(function (i) {
        return { x: i * cw + 58, y: 32, w: cw - 84, h: h - 96 };
      });
    }
    function frame(R, T, title, xl, yl, ydx) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody;
      ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText(title, R.x - 32, R.y - 8);
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(xl, R.x + R.w / 2, R.y + R.h + 19);
      ctx.save(); ctx.translate(R.x - (ydx || 40), R.y + R.h / 2); ctx.rotate(-Math.PI / 2);
      ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
    }
    function hist(R, T, vals, xmax, col, edge, marks, title, xl) {
      var NB = 24, bins = new Array(NB).fill(0);
      vals.forEach(function (v) {
        var b = Math.floor(Math.min(v, xmax * 0.999) / xmax * NB);
        if (b >= 0 && b < NB) bins[b]++;
      });
      var bmax = Math.max.apply(null, bins.concat([1])) * 1.15;
      var X = function (v) { return R.x + Math.min(v, xmax) / xmax * R.w; };
      var Y = function (c) { return R.y + R.h - c / bmax * R.h; };
      var bw = R.w / NB;
      for (var b = 0; b < NB; b++) {
        if (!bins[b]) continue;
        ctx.fillStyle = col;
        ctx.fillRect(R.x + b * bw + 0.8, Y(bins[b]), bw - 1.6, R.y + R.h - Y(bins[b]));
        // 연한 채움만으로는 어두운 화면에서 막대가 묻힌다 — 테두리를 둘러 둔다
        ctx.strokeStyle = edge; ctx.lineWidth = 1;
        ctx.strokeRect(R.x + b * bw + 0.8, Y(bins[b]), bw - 1.6, R.y + R.h - Y(bins[b]));
      }
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      [0, xmax / 2, xmax].forEach(function (v) {
        ctx.fillText(v.toFixed(1), X(v), R.y + R.h + 4);
      });
      marks.forEach(function (m) {
        if (m.v > xmax) return;
        ctx.strokeStyle = m.col; ctx.lineWidth = 2;
        if (m.dash) ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(X(m.v), R.y); ctx.lineTo(X(m.v), R.y + R.h); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = m.col; ctx.font = '11px ' + T.fontBody;
        ctx.textAlign = X(m.v) > R.x + R.w * 0.55 ? 'right' : 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(m.t, X(m.v) + (ctx.textAlign === 'right' ? -4 : 4), R.y + m.dy);
      });
      frame(R, T, title, xl, '횟수');
    }

    function draw() {
      var T = api.tokens(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      // 가로 범위는 자료에 맞춘다 — 두 패널이 같은 자를 써야 퍼짐을 견줄 수 있다
      var sw = res.wins.slice().sort(function (a, b) { return a - b; });
      var q = sw.length ? sw[Math.min(sw.length - 1, Math.floor(sw.length * 0.94))] : 1;
      var xmax = Math.max(1.35, Math.min(4, Math.max(q * 1.25, res.crit * 1.3)));
      hist(L[0], T, res.genes, xmax, T.figSoftBlue, T.figBlue,
        [{ v: 1, col: T.figRed, t: 'ω = 1', dash: true, dy: 4 },
         { v: res.trueAvg, col: T.figBlue, t: '참 평균', dash: false, dy: 22 }],
        '① 유전자 전체의 ω', '유전자 전체 ω');
      hist(L[1], T, res.wins, xmax, T.figSoftViolet, T.figViolet,
        [{ v: 1, col: T.figRed, t: 'ω = 1', dash: true, dy: 4 },
         { v: res.crit, col: T.figViolet, t: '임계값', dash: false, dy: 22 }],
        '② 열 구간으로 나누어 추정한 ω', '구간별 ω');

      // ③ 검출력
      var R = L[2];
      var Y = function (v) { return R.y + R.h - v * R.h; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6;
      [0, 0.25, 0.5, 0.75, 1].forEach(function (v) {
        ctx.beginPath(); ctx.moveTo(R.x, Y(v)); ctx.lineTo(R.x + R.w, Y(v)); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
        ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ctx.fillText(Math.round(v * 100) + '%', R.x - 5, Y(v));
      });
      var bars = [['전체 평균', res.powA, T.figBlue], ['구간별', res.powB, T.figViolet]];
      var bw2 = R.w / 4;
      bars.forEach(function (b, i) {
        var cx = R.x + R.w * (i === 0 ? 0.3 : 0.7);
        ctx.fillStyle = b[2];
        ctx.fillRect(cx - bw2 / 2, Y(b[1]), bw2, R.y + R.h - Y(b[1]));
        ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody;
        ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.fillText(Math.round(b[1] * 100) + '%', cx, Y(b[1]) - 4);
        ctx.font = '11px ' + T.fontBody; ctx.textBaseline = 'top';
        ctx.fillStyle = T.figMuted;
        ctx.fillText(b[0], cx, R.y + R.h + 4);
      });
      frame(R, T, '③ 판정 방식별 검출력', '판정 방식', '양성 선택을 찾아낸 비율', 56);
      if (res.undefG + res.undefW > 0) {
        ctx.fillStyle = T.figAmber; ctx.font = '11px ' + T.fontBody;
        ctx.textAlign = 'right'; ctx.textBaseline = 'top';
        ctx.fillText('추정 불가인 경우가 있다', R.x + R.w - 4, R.y + 4);
      }
    }

    function readouts() {
      var g = res.genes.slice().sort(function (a, b) { return a - b; });
      var med = g.length ? g[Math.floor(g.length / 2)] : NaN;
      rT.set(res.trueAvg.toFixed(3) + ' (양성 자리 ' + Math.round(st.f * 100) + ' %, 그 자리 ω = '
        + st.wpos.toFixed(1) + ', 나머지 ω = ' + st.wbg.toFixed(2) + ')');
      rG.set(g.length ? med.toFixed(3) + ' — 1을 넘은 유전자 ' + Math.round(res.powA * REP) + '/' + REP
        + (res.undefG ? ' (추정 불가 ' + res.undefG + ')' : '') : '모두 추정 불가(포화)');
      rC.set(res.crit.toFixed(2) + ' (양성 자리 없음일 때 구간 최대 ω 의 95 백분위수)');
      rPw.set('전체 평균 ' + Math.round(res.powA * 100) + ' % / 구간별 ' + Math.round(res.powB * 100) + ' %');
    }

    var pending = 0;
    function update() { simulate(); draw(); readouts(); }
    function later() {
      if (pending) clearTimeout(pending);
      pending = setTimeout(function () { pending = 0; update(); }, 50);
    }
    api.onResize(function () { if (res) draw(); });

    var g1 = api.group();
    api.slider({
      parent: g1, id: 'mj-dnds-sitewise-bench-lc', label: '유전자 길이(코돈)', min: 50, max: 500, step: 10,
      value: st.Lc, format: function (v) { return String(v); },
      onInput: function (v) { st.Lc = v; later(); },
    });
    api.slider({
      parent: g1, id: 'mj-dnds-sitewise-bench-f', label: '양성 선택 자리의 비율', min: 0, max: 0.2, step: 0.01,
      value: st.f, format: function (v) { return Math.round(v * 100) + '%'; },
      onInput: function (v) { st.f = v; later(); },
    });
    var g2 = api.group();
    api.slider({
      parent: g2, id: 'mj-dnds-sitewise-bench-wp', label: '그 자리의 ω', min: 1, max: 8, step: 0.5,
      value: st.wpos, format: function (v) { return v.toFixed(1); },
      onInput: function (v) { st.wpos = v; later(); },
    });
    api.slider({
      parent: g2, id: 'mj-dnds-sitewise-bench-wb', label: '나머지 자리의 ω', min: 0.02, max: 0.5, step: 0.01,
      value: st.wbg, format: function (v) { return v.toFixed(2); },
      onInput: function (v) { st.wbg = v; later(); },
    });
    var g3 = api.group();
    api.slider({
      parent: g3, id: 'mj-dnds-sitewise-bench-ds', label: '분기 거리 dS', min: 0.05, max: 2, step: 0.05,
      value: st.ds, format: function (v) { return v.toFixed(2); },
      onInput: function (v) { st.ds = v; later(); },
    });
    api.button('다시 뽑기', function () { seed = (seed + 1013904223) | 0; update(); },
      { parent: g3, primary: true });
    update();
  },
});
