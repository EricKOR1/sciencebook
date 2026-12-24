/* 면역학 5 ⑨: 레퍼토리 표본 추출 — 클론 크기의 치우침이 겹침 기반(링컨–피터슨) 다양성 추정을 어떻게 과소 추정으로 끌어내리는지 본다 */
Sims.register('mj-repertoire-sampling', {
  title: '레퍼토리 표본 추출 — 두 번 뽑아 세는 클론형의 수',
  caption: '참 클론형 수 D 와 몸 전체 림프구 수 T 를 정하고, 클론 크기를 순위의 거듭제곱(치우침 지수 α, 0 이면 모든 클론이 같은 크기)으로 준 가상 레퍼토리에서 크기 s 인 표본을 두 번 독립으로 뽑는다. 크기 c 인 클론이 한 표본에 들어 있을 확률은 1 − e^(−cs/T) 로 두었다(푸아송 근사, 디딤돌 4). 왼쪽 위는 순위–크기 곡선, 오른쪽 위는 표본을 늘리며 새 클론형이 쌓이는 희박화 곡선, 왼쪽 아래는 두 표본의 겹침 m 으로 계산한 링컨–피터슨 추정값 n₁n₂/m 을 참값 D 와 견준 막대, 오른쪽 아래는 치우침을 바꾸며 ‘기록’ 을 누를 때마다 쌓이는 추정값÷참값이다(처음에는 빈 그래프). 치우침이 0 이면 추정값이 참값에 거의 들어맞지만, 치우침을 키우면 큰 클론이 두 표본에 모두 잡혀 겹침을 부풀리므로 추정값이 참값보다 작아진다 — 같은 수의 겹침이 ‘다양성이 낮다’ 와 ‘클론 크기가 치우쳤다’ 를 구별해 주지 못한다는 뜻이다. 군집 생태의 희박화 실험대와 달리 여기서는 표지–재포획 추정의 치우침이 중심이다. 클론 크기 분포는 순위의 거듭제곱이라는 단순한 모형이고, 순위를 200 개의 로그 구간으로 묶어 계산했으며, 난수는 씨앗을 고정해 같은 조작이면 같은 결과가 나온다.',
  init: function (api) {
    var st = { lT: 11.48, lD: 7.48, al: 0.8, ls: 6 };
    var drawn = null;          // {n1, n2, m, est}
    var recs = [];
    var seedN = 0;

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 2.45 : 0.64; },
      label: '순위-크기 곡선, 희박화 곡선, 참값과 링컨-피터슨 추정값의 비교 막대, 치우침에 따른 추정값의 기록',
    });
    var ctx = cv.ctx;

    var rMean = api.readout('평균 클론 크기 T/D: ');
    var rProb = api.readout('평균 크기 클론이 한 표본에 들어 있을 확률: ');
    var rEst = api.readout('두 표본: ');

    var g0 = api.group();
    api.button('표본 두 개 뽑기', function () { seedN++; sample(); draw(); }, { parent: g0, primary: true });
    api.button('기록', function () { if (drawn) { recs.push({ al: st.al, ratio: drawn.est / D() }); if (recs.length > 40) recs.shift(); draw(); } }, { parent: g0 });
    api.button('기록 지우기', function () { recs = []; draw(); }, { parent: g0 });

    var g1 = api.group();
    api.slider({ parent: g1, id: 'mj-repertoire-sampling-t', label: '몸 전체 림프구 수 T', min: 9, max: 12, step: 0.01, value: st.lT,
      format: function (v) { return sci(Math.pow(10, v)) + ' 개'; }, onInput: function (v) { st.lT = v; drawn = null; draw(); } });
    api.slider({ parent: g1, id: 'mj-repertoire-sampling-d', label: '참 클론형 수 D', min: 5, max: 9, step: 0.01, value: st.lD,
      format: function (v) { return sci(Math.pow(10, v)) + ' 가지'; }, onInput: function (v) { st.lD = v; drawn = null; draw(); } });
    var g2 = api.group();
    api.slider({ parent: g2, id: 'mj-repertoire-sampling-al', label: '클론 크기의 치우침 \u03b1', min: 0, max: 2.5, step: 0.05, value: st.al,
      format: function (v) { return v === 0 ? '0 (균일)' : v.toFixed(2); }, onInput: function (v) { st.al = v; drawn = null; draw(); } });
    api.slider({ parent: g2, id: 'mj-repertoire-sampling-s', label: '표본 크기 s', min: 4, max: 8, step: 0.05, value: st.ls,
      format: function (v) { return sci(Math.pow(10, v)) + ' 개'; }, onInput: function (v) { st.ls = v; drawn = null; draw(); } });

    /* ── 숫자 꼴 ── */
    function sup(e) {
      var map = { '-': '\u207b', 0: '\u2070', 1: '\u00b9', 2: '\u00b2', 3: '\u00b3', 4: '\u2074', 5: '\u2075', 6: '\u2076', 7: '\u2077', 8: '\u2078', 9: '\u2079' };
      return String(e).split('').map(function (c) { return map[c]; }).join('');
    }
    function sci(v, nd) {
      if (!(v > 0)) return '0';
      var e = Math.floor(Math.log10(v) + 1e-9);
      var m = v / Math.pow(10, e);
      var ms = m.toFixed(nd == null ? 1 : nd).replace(/\.0$/, '');
      return (ms === '1' ? '10' : ms + '\u00d710') + sup(e);
    }
    function p10(e) { return '10' + sup(e); }

    /* ── 모형 ── */
    function T() { return Math.pow(10, st.lT); }
    function D() { return Math.round(Math.pow(10, st.lD)); }
    function S() { return Math.pow(10, st.ls); }

    var cacheKey = '', cacheBins = null;
    function bins() {
      var key = st.lD + '|' + st.al + '|' + st.lT;
      if (key === cacheKey) return cacheBins;
      var d = D(), M = 200, out = [];
      var prev = 0;
      for (var j = 1; j <= M; j++) {
        var e = Math.min(d, Math.round(Math.exp(Math.log(d) * j / M)));
        if (e <= prev) continue;
        var lo = prev + 1, hi = e;
        out.push({ w: hi - lo + 1, r: Math.sqrt(lo * hi) });
        prev = e;
      }
      var sum = 0;
      out.forEach(function (b) { sum += b.w * Math.pow(b.r, -st.al); });
      var A = T() / sum;
      out.forEach(function (b) { b.c = A * Math.pow(b.r, -st.al); });
      cacheKey = key; cacheBins = out;
      return out;
    }

    function detect(c, s) { return 1 - Math.exp(-c * s / T()); }

    function expObs(s) {
      var tot = 0;
      bins().forEach(function (b) { tot += b.w * detect(b.c, s); });
      return tot;
    }

    /* ── 난수(씨앗 고정) ── */
    function rng(seed) {
      var a = seed >>> 0;
      return function () {
        a += 0x6D2B79F5;
        var t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function gauss(R) {
      var u = 1 - R(), v = R();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    }
    function binom(R, n, p) {
      if (n <= 0 || p <= 0) return 0;
      if (p >= 1) return n;
      var mean = n * p;
      if (mean < 25) {                      // 푸아송 근사
        var L = Math.exp(-mean), k = 0, q = 1;
        do { k++; q *= R(); } while (q > L && k < 400);
        return Math.min(n, k - 1);
      }
      var v = Math.round(mean + Math.sqrt(mean * (1 - p)) * gauss(R));
      return Math.max(0, Math.min(n, v));
    }

    function sample() {
      var R = rng(1234567 + seedN * 7919);
      var s = S(), n1 = 0, n2 = 0, m = 0;
      bins().forEach(function (b) {
        var p = detect(b.c, s);
        var both = binom(R, b.w, p * p);
        var rest = b.w - both;
        var pd = (1 - p * p);
        var only1 = pd > 0 ? binom(R, rest, p * (1 - p) / pd) : 0;
        var only2 = pd > 0 ? binom(R, rest - only1, Math.min(1, p * (1 - p) / Math.max(1e-12, pd - p * (1 - p)))) : 0;
        m += both; n1 += both + only1; n2 += both + only2;
      });
      var est = m > 0 ? n1 * n2 / m : NaN;
      drawn = { n1: n1, n2: n2, m: m, est: est };
    }

    /* ── 그리기 ── */
    function layout(w, h) {
      var pad = 6;
      if (w < 560) {
        var hh = (h - pad * 2) / 4;
        return [[pad, pad, w - 2 * pad, hh], [pad, pad + hh, w - 2 * pad, hh],
          [pad, pad + 2 * hh, w - 2 * pad, hh], [pad, pad + 3 * hh, w - 2 * pad, hh]];
      }
      var cw = (w - pad * 2) / 2, ch = (h - pad * 2) / 2;
      return [[pad, pad, cw, ch], [pad + cw, pad, cw, ch], [pad, pad + ch, cw, ch], [pad + cw, pad + ch, cw, ch]];
    }

    function title(T2, r, s) {
      ctx.fillStyle = T2.figInk; ctx.textAlign = 'left'; ctx.font = 'bold 12px ' + T2.fontBody;
      ctx.fillText(s, r[0] + 8, r[1] + 16);
      ctx.font = '12px ' + T2.fontBody;
    }

    function draw() {
      var TK = api.tokens();
      var w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + TK.fontBody; ctx.textBaseline = 'alphabetic';
      var P = layout(w, h);
      panelRank(TK, P[0]);
      panelRare(TK, P[1]);
      panelEst(TK, P[2]);
      panelRec(TK, P[3]);
      var mean = T() / D();
      rMean.set(sci(mean) + ' 개');
      rProb.set((100 * detect(mean, S())).toFixed(2) + ' %');
      rEst.set(drawn ? ('관찰 ' + sci(drawn.n1) + ' / ' + sci(drawn.n2) + ' 가지, 겹침 ' + drawn.m
        + ', 추정 ' + sci(drawn.est) + ' 가지 (참값의 ' + (100 * drawn.est / D()).toFixed(100 * drawn.est / D() < 10 ? 1 : 0) + ' %)')
        : '아직 뽑지 않았다');
    }

    function frame(TK, r, xt, yt, xlab, ylab, X, Y, xf, yf) {
      var x0 = r[0] + 44, y0 = r[1] + 26, pw = r[2] - 60, ph = r[3] - 72;
      ctx.strokeStyle = TK.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, pw, ph);
      ctx.fillStyle = TK.figMuted; ctx.textAlign = 'center';
      xt.forEach(function (t, i) {
        ctx.beginPath(); ctx.moveTo(X(t), y0 + ph); ctx.lineTo(X(t), y0 + ph + 4); ctx.stroke();
        ctx.textAlign = i === 0 ? 'left' : (i === xt.length - 1 ? 'right' : 'center');
        ctx.fillText(xf(t), X(t) + (i === 0 ? 4 : (i === xt.length - 1 ? 4 : 0)), y0 + ph + 18);
      });
      ctx.textAlign = 'center';
      ctx.textAlign = 'right';
      yt.forEach(function (t) {
        ctx.beginPath(); ctx.moveTo(x0 - 4, Y(t)); ctx.lineTo(x0, Y(t)); ctx.stroke();
        ctx.fillText(yf(t), x0 - 6, Y(t) + 4);
      });
      ctx.textAlign = 'center';
      ctx.fillText(xlab, x0 + pw / 2, r[1] + r[3] - 8);
      ctx.save(); ctx.translate(r[0] + 16, y0 + ph / 2); ctx.rotate(-Math.PI / 2);
      ctx.fillText(ylab, 0, 0); ctx.restore();
      return [x0, y0, pw, ph];
    }

    function panelRank(TK, r) {
      title(TK, r, '\u2460 클론 크기의 순위\u2013크기 곡선');
      var d = D(), B = bins();
      var cmax = B[0].c, cmin = B[B.length - 1].c;
      var ylo = Math.pow(10, Math.floor(Math.log10(Math.max(1e-2, cmin))));
      var yhi = Math.pow(10, Math.max(Math.log10(ylo) + 1, Math.ceil(Math.log10(cmax))));
      var x0 = r[0] + 44, y0 = r[1] + 26, pw = r[2] - 60, ph = r[3] - 72;
      var X = function (v) { return x0 + pw * Math.log10(Math.max(1, v)) / Math.log10(d); };
      var Y = function (v) { return y0 + ph - ph * (Math.log10(Math.max(ylo, v)) - Math.log10(ylo)) / (Math.log10(yhi) - Math.log10(ylo)); };
      var xt = [], yt = [];
      for (var e = 0; e <= Math.log10(d) + 1e-9; e += 2) xt.push(Math.pow(10, e));
      for (var e2 = Math.log10(ylo); e2 <= Math.log10(yhi) + 1e-9; e2 += Math.max(1, Math.round((Math.log10(yhi) - Math.log10(ylo)) / 4))) yt.push(Math.pow(10, e2));
      frame(TK, r, xt, yt, '클론의 순위', '클론 크기(개)', X, Y,
        function (t) { return p10(Math.round(Math.log10(t))); },
        function (t) { return p10(Math.round(Math.log10(t))); });
      ctx.strokeStyle = TK.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      B.forEach(function (b, i) { if (i === 0) ctx.moveTo(X(b.r), Y(b.c)); else ctx.lineTo(X(b.r), Y(b.c)); });
      ctx.stroke();
      var mean = T() / d;
      ctx.strokeStyle = TK.figMuted; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x0, Y(mean)); ctx.lineTo(x0 + pw, Y(mean)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = TK.figMuted; ctx.textAlign = 'left';
      ctx.fillText('평균 T/D', x0 + 6, Y(mean) - 5);
      ctx.fillStyle = TK.figInk; ctx.textAlign = 'right';
      ctx.fillText(st.al === 0 ? '모든 클론이 같은 크기' : '큰 클론 소수 + 작은 클론 다수', x0 + pw - 4, y0 + 14);
    }

    function panelRare(TK, r) {
      title(TK, r, '\u2461 희박화 곡선 \u2014 표본을 늘릴 때의 관찰 클론형 수');
      var smax = S(), d = D();
      var x0 = r[0] + 44, y0 = r[1] + 26, pw = r[2] - 60, ph = r[3] - 72;
      var yhi = Math.pow(10, Math.ceil(Math.log10(Math.max(10, expObs(smax)))));
      var X = function (v) { return x0 + pw * (Math.log10(Math.max(1, v))) / Math.log10(smax); };
      var Y = function (v) { return y0 + ph - ph * Math.log10(Math.max(1, v)) / Math.log10(yhi); };
      var xt = [], yt = [];
      for (var e = 0; e <= Math.log10(smax) + 1e-9; e += 2) xt.push(Math.pow(10, e));
      for (var e2 = 0; e2 <= Math.log10(yhi) + 1e-9; e2 += Math.max(1, Math.round(Math.log10(yhi) / 4))) yt.push(Math.pow(10, e2));
      frame(TK, r, xt, yt, '뽑은 세포 수', '관찰 클론형 수', X, Y,
        function (t) { return p10(Math.round(Math.log10(t))); },
        function (t) { return p10(Math.round(Math.log10(t))); });
      ctx.strokeStyle = TK.figGreen; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var k = 0; k <= 60; k++) {
        var s = Math.pow(10, Math.log10(smax) * k / 60);
        var y = expObs(s);
        if (k === 0) ctx.moveTo(X(s), Y(y)); else ctx.lineTo(X(s), Y(y));
      }
      ctx.stroke();
      if (d <= yhi) {
        ctx.strokeStyle = TK.figRed; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(x0, Y(d)); ctx.lineTo(x0 + pw, Y(d)); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = TK.figRed; ctx.textAlign = 'left';
        ctx.fillText('참값 D', x0 + 6, Y(d) - 5);
      }
      if (drawn) {
        ctx.fillStyle = TK.figGreen;
        ctx.beginPath(); ctx.arc(X(smax), Y(drawn.n1), 4.5, 0, 2 * Math.PI); ctx.fill();
      }
      ctx.fillStyle = TK.figMuted; ctx.textAlign = 'right';
      ctx.fillText('곡선은 기대값', x0 + pw - 6, y0 + ph - 8);
    }

    function panelEst(TK, r) {
      title(TK, r, '\u2462 겹침으로 추정한 레퍼토리 크기');
      var x0 = r[0] + 44, y0 = r[1] + 30, pw = r[2] - 60, ph = r[3] - 64;
      ctx.strokeStyle = TK.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, pw, ph);
      if (!drawn) {
        ctx.fillStyle = TK.figMuted; ctx.textAlign = 'center';
        ctx.fillText('\u2018표본 두 개 뽑기\u2019 를 누르면', x0 + pw / 2, y0 + ph / 2 - 8);
        ctx.fillText('참값과 추정값을 견준다', x0 + pw / 2, y0 + ph / 2 + 10);
        ctx.fillText('막대는 로그 눈금', x0 + pw / 2, r[1] + r[3] - 6);
        return;
      }
      var d = D();
      var vals = [[d, '참값 D', TK.figRed, TK.figSoftRed], [drawn.n1, '표본 1 관찰', TK.figGreen, TK.figSoftGreen],
        [drawn.est, '링컨\u2013피터슨', TK.figBlue, TK.figSoftBlue]];
      var hi = Math.pow(10, Math.ceil(Math.log10(Math.max(d, drawn.est, drawn.n1))));
      var bw = pw / 3.6;
      vals.forEach(function (v, i) {
        var frac = Math.max(0.02, Math.log10(Math.max(1, v[0])) / Math.log10(hi));
        var bh = (ph - 34) * frac;
        var bx = x0 + pw * (i + 0.5) / 3 - bw / 2;
        ctx.fillStyle = v[3]; ctx.strokeStyle = v[2]; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.rect(bx, y0 + ph - 20 - bh, bw, bh); ctx.fill(); ctx.stroke();
        ctx.fillStyle = TK.figInk; ctx.textAlign = 'center';
        ctx.fillText(sci(v[0]), bx + bw / 2, y0 + ph - 26 - bh);
        ctx.fillStyle = TK.figMuted;
        ctx.fillText(v[1], bx + bw / 2, y0 + ph - 5);
      });
      ctx.fillStyle = TK.figInk; ctx.textAlign = 'center';
      ctx.fillText('겹침 m = ' + drawn.m + ' \u21d2 추정 = n\u2081n\u2082/m (막대는 로그 눈금)',
        x0 + pw / 2, r[1] + r[3] - 6);
    }

    function panelRec(TK, r) {
      title(TK, r, '\u2463 치우침에 따른 추정값 \u00f7 참값(기록)');
      var x0 = r[0] + 44, y0 = r[1] + 26, pw = r[2] - 60, ph = r[3] - 72;
      var X = function (a) { return x0 + pw * a / 2.5; };
      var Y = function (v) { return y0 + ph - ph * (Math.log10(Math.max(1e-4, Math.min(2, v))) + 4) / Math.log10(2e4); };
      frame(TK, r, [0, 0.5, 1, 1.5, 2, 2.5], [1e-4, 1e-3, 1e-2, 0.1, 1], '클론 크기의 치우침 \u03b1', '추정값 \u00f7 참값', X, Y,
        function (t) { return t.toFixed(1); },
        function (t) { return t >= 1 ? '1' : p10(Math.round(Math.log10(t))); });
      ctx.strokeStyle = TK.figMuted; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x0, Y(1)); ctx.lineTo(x0 + pw, Y(1)); ctx.stroke(); ctx.setLineDash([]);
      if (!recs.length) {
        ctx.fillStyle = TK.figMuted; ctx.textAlign = 'center';
        ctx.fillText('\u2018기록\u2019 을 누르면 점이 찍힌다', x0 + pw / 2, y0 + ph / 2);
        return;
      }
      recs.forEach(function (p) {
        ctx.fillStyle = TK.figBlue;
        ctx.beginPath(); ctx.arc(X(p.al), Y(p.ratio), 4, 0, 2 * Math.PI); ctx.fill();
      });
    }

    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
