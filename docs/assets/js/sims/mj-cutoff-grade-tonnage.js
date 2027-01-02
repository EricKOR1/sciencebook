/* 광물·암석학 10 ① 차단 품위 실험대: 품위 구간별 광량 분포에서 차단 품위를 움직이며
   광량·평균 품위(광량 가중)·금속 함유량이 어떻게 함께 움직이는지 보여 준다. 경제 변수(가격·비용)는 넣지 않는다. */
Sims.register('mj-cutoff-grade-tonnage', {
  title: '차단 품위를 움직여 보기 — 광량·품위·금속량은 세 쌍둥이',
  caption: '왼쪽은 품위 구간별 광량 막대다. 차단 품위 슬라이더를 움직이면 세로 점선(차단 품위)의 오른쪽에 온전히 놓인 막대만 색이 꽉 찬 상태가 되고(광석으로 치는 구간) 나머지는 색이 묽은 상태가 된다 — 예제 3 처럼 구간 전체가 차단 품위 이상일 때만 더하므로, 세 곡선은 구간 경계에서 계단처럼 바뀐다. 오른쪽 위에 그때의 광량·평균 품위·금속 함유량이 나오고, 아래 세 칸은 차단 품위를 가로축으로 한 같은 세 양의 곡선이다. 차단 품위를 올리면 평균 품위는 올라가지만 광량과 금속 함유량은 줄어든다 — 세 양은 함께 보아야 한다. 품위 분포를 「대수 정규」·「균일」·「두 봉우리」로 바꾸면 차단 품위에 대한 민감도가 달라지는 것도 볼 수 있다(광량이 낮은 품위 쪽에 몰리고 높은 품위 쪽으로 꼬리가 긴 대수 정규에서는 차단을 조금만 내려도 광량이 크게 분다). 「예제 3 의 자료」 단추는 본문 예제 3 의 여섯 구간을 그대로 불러온다. 평균 품위는 광량 가중 평균이고, 금속 함유량은 광량 x 평균 품위다. 가격·비용 같은 경제 변수는 다루지 않는다.',
  init: function (api) {
    var st = { cut: 0.25, dist: 'logn' };
    var TOTAL = 1150;
    var DN = { logn: '대수 정규', unif: '균일', bi: '두 봉우리', ex3: '예제 3 의 자료' };

    function lnpdf(x, med, s) { return x <= 0 ? 0 : Math.exp(-Math.pow(Math.log(x / med) / s, 2) / 2) / x; }
    function bins() {
      if (st.dist === 'ex3') {
        return [{ lo: 0.1, g: 0.15, t: 400 }, { lo: 0.2, g: 0.25, t: 300 }, { lo: 0.3, g: 0.35, t: 200 },
                { lo: 0.4, g: 0.50, t: 150 }, { lo: 0.6, g: 0.70, t: 70 }, { lo: 0.8, g: 1.00, t: 30 }];
      }
      var out = [], i, w = 0.05, sum = 0;
      for (i = 0; i < 24; i++) {
        var g = (i + 0.5) * w, v;
        if (st.dist === 'unif') v = 1;
        else if (st.dist === 'bi') v = 0.62 * lnpdf(g, 0.18, 0.33) + 0.38 * lnpdf(g, 0.78, 0.22);
        else v = lnpdf(g, 0.22, 0.80);
        out.push({ lo: i * w, g: g, t: v }); sum += v;
      }
      out.forEach(function (b) { b.t = b.t / sum * TOTAL; });
      return out;
    }
    function isOre(b, c) { return b.lo >= c - 1e-9; }   // 구간의 아래 끝이 차단 품위 이상 — 예제 3 의 「차단 품위 이상인 구간만 더한다」
    function calc(c, bs) {
      var T = 0, S = 0;
      bs.forEach(function (b) { if (isOre(b, c)) { T += b.t; S += b.g * b.t; } });
      return { T: T, g: T > 0 ? S / T : 0, M: S / 100 };
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.6 : 0.62; }, label: '품위 구간별 광량 막대와 차단 품위에 따른 세 곡선' });
    var ctx = cv.ctx;
    var rT = api.readout('광량 ');
    var rG = api.readout('평균 품위 ');
    var rM = api.readout('금속 함유량 ');

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        var hb = Math.round(h * 0.34);
        return { b: { x: 54, y: 26, w: w - 76, h: hb - 60 }, n: { x: 54, y: hb + 6, w: w - 76, h: 30 },
                 c: [0, 1, 2].map(function (i) { return { x: 54, y: hb + 54 + i * ((h - hb - 72) / 3), w: w - 86, h: (h - hb - 72) / 3 - 30 }; }) };
      }
      var lw = Math.round(w * 0.46);
      return { b: { x: 54, y: 26, w: lw - 80, h: h - 86 }, n: { x: lw + 14, y: 22, w: w - lw - 30, h: 34 },
               c: [0, 1, 2].map(function (i) { return { x: lw + 54, y: 74 + i * ((h - 96) / 3), w: w - lw - 92, h: (h - 96) / 3 - 34 }; }) };
    }
    function axbox(R, T) { ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(R.x, R.y, R.w, R.h); }

    function draw() {
      var T = api.tokens(), L = layout(), bs = bins(), now = calc(st.cut, bs);
      ctx.clearRect(0, 0, cv.w, cv.h);
      var GMAX = 1.25;
      // ── 왼쪽: 구간별 광량 막대 ──
      var B = L.b, tmax = 0;
      bs.forEach(function (b) { if (b.t > tmax) tmax = b.t; });
      tmax = tmax * 1.12;
      var bx = function (g) { return B.x + g / GMAX * B.w; };
      var byv = function (t) { return B.y + B.h - t / tmax * B.h; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      [0.25, 0.5, 0.75, 1.0].forEach(function (g) { ctx.beginPath(); ctx.moveTo(bx(g), B.y); ctx.lineTo(bx(g), B.y + B.h); ctx.stroke(); });
      bs.forEach(function (b, i) {
        var w0 = st.dist === 'ex3' ? [0.1, 0.1, 0.1, 0.2, 0.2, 0.4][i] : 0.05;
        var x0 = bx(b.g - w0 / 2) + 1, w1 = (w0 / GMAX * B.w) - 2;
        var on = isOre(b, st.cut);
        ctx.globalAlpha = on ? 1 : 0.22;
        ctx.fillStyle = T.figBlue; ctx.fillRect(x0, byv(b.t), w1, B.y + B.h - byv(b.t));
        ctx.globalAlpha = 1;
        ctx.strokeStyle = on ? T.figBlue : T.figMuted; ctx.lineWidth = 1.2;
        ctx.strokeRect(x0, byv(b.t), w1, B.y + B.h - byv(b.t));
      });
      axbox(B, T);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(bx(st.cut), B.y - 6); ctx.lineTo(bx(st.cut), B.y + B.h); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText('차단 ' + st.cut.toFixed(2) + ' %', bx(st.cut), B.y - 8);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textBaseline = 'top'; ctx.textAlign = 'center';
      [0, 0.25, 0.5, 0.75, 1.0].forEach(function (g) { ctx.fillText(g.toFixed(2), bx(g), B.y + B.h + 4); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('품위 구간 (% Cu)', B.x + B.w / 2, B.y + B.h + 20);
      ctx.save(); ctx.translate(B.x - 46, B.y + B.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center';
      ctx.fillText('구간 광량 (Mt)', 0, 0); ctx.restore();
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      [0, tmax / 2, tmax].forEach(function (t) { ctx.fillText(String(Math.round(t)), B.x - 5, byv(t)); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'top'; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.fillText('분포: ' + DN[st.dist] + ' (합 ' + Math.round(bs.reduce(function (a, b) { return a + b.t; }, 0)) + ' Mt)', B.x + B.w - 6, B.y + 5);

      // ── 오른쪽 위: 세 숫자 ──
      var Nn = L.n;
      ctx.font = 'bold 15px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillStyle = T.figBlue; ctx.fillText(Math.round(now.T) + ' Mt', Nn.x, Nn.y);
      ctx.fillStyle = T.figAmber; ctx.fillText(now.T > 0 ? now.g.toFixed(3) + ' %' : '\u2014', Nn.x + Nn.w * 0.36, Nn.y);
      ctx.fillStyle = T.figGreen; ctx.fillText(now.M.toFixed(2) + ' Mt', Nn.x + Nn.w * 0.70, Nn.y);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.fillText('광량', Nn.x, Nn.y + 19);
      ctx.fillText('평균 품위', Nn.x + Nn.w * 0.36, Nn.y + 19);
      ctx.fillText('금속 함유량', Nn.x + Nn.w * 0.70, Nn.y + 19);

      // ── 오른쪽 아래: 세 곡선 ──
      var cuts = [], i;
      for (i = 0; i <= 230; i++) cuts.push(0.05 + 1.15 * i / 230);
      var rows = [
        { nm: '광량 (Mt)', col: T.figBlue, f: function (r) { return r.T; }, max: TOTAL * 1.08 },
        { nm: '평균 품위 (%)', col: T.figAmber, f: function (r) { return r.g; }, max: 1.3, up: true },
        { nm: '금속 함유량 (Mt)', col: T.figGreen, f: function (r) { return r.M; }, max: 0 },
      ];
      var vals = cuts.map(function (c) { return calc(c, bs); });
      rows[2].max = Math.max.apply(null, vals.map(function (r) { return r.M; })) * 1.12;
      rows.forEach(function (row, k) {
        var R = L.c[k];
        var X = function (c) { return R.x + (c - 0.05) / 1.15 * R.w; };
        var Y = function (v) { return R.y + R.h - Math.min(v / row.max, 1) * R.h; };
        ctx.fillStyle = T.figPaper; ctx.fillRect(R.x, R.y, R.w, R.h);
        axbox(R, T);
        ctx.strokeStyle = row.col; ctx.lineWidth = 2.4; ctx.beginPath();
        var first = true;
        vals.forEach(function (r, j) {
          if (r.T <= 0) return;
          if (first) { ctx.moveTo(X(cuts[j]), Y(row.f(r))); first = false; } else ctx.lineTo(X(cuts[j]), Y(row.f(r)));
        });
        ctx.stroke();
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.setLineDash([5, 3]);
        ctx.beginPath(); ctx.moveTo(X(st.cut), R.y); ctx.lineTo(X(st.cut), R.y + R.h); ctx.stroke(); ctx.setLineDash([]);
        var cy = Y(row.f(now));
        ctx.beginPath(); ctx.arc(X(st.cut), cy, 4.5, 0, 7); ctx.fillStyle = row.col; ctx.fill();
        ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = row.col; ctx.font = '11px ' + T.fontBody; ctx.textBaseline = 'top';
        ctx.textAlign = row.up ? 'left' : 'right';
        ctx.fillText(row.nm, row.up ? R.x + 6 : R.x + R.w - 6, R.y + 4);
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
        ctx.fillText(k === 1 ? row.max.toFixed(1) : String(Math.round(row.max * 10) / 10), R.x - 4, R.y - 2);
        if (k === 2) {
          ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
          ctx.fillText('차단 품위 (% Cu)', R.x + R.w / 2, R.y + R.h + 14);
          ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
          [0.05, 0.4, 0.8, 1.2].forEach(function (c) { ctx.fillText(c.toFixed(2), X(c), R.y + R.h + 2); });
        }
      });
    }

    function readouts() {
      var bs = bins(), now = calc(st.cut, bs);
      rT.set(Math.round(now.T) + ' Mt');
      rG.set(now.T > 0 ? now.g.toFixed(3) + ' % Cu' : '\u2014 (광석 없음)');
      rM.set(now.M.toFixed(2) + ' Mt');
    }
    function update() { draw(); readouts(); }
    api.onResize(draw);

    var g1 = api.group();
    var sc = api.slider({ parent: g1, id: 'mj-cutoff-grade-tonnage-c', label: '차단 품위 (% Cu)', min: 0.05, max: 1.20, step: 0.01, value: st.cut,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.cut = v; update(); } });
    var g2 = api.group(), db = {};
    ['logn', 'unif', 'bi', 'ex3'].forEach(function (k) {
      db[k] = api.button(DN[k], function () {
        st.dist = k; Object.keys(db).forEach(function (j) { db[j].setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
        update();
      }, { parent: g2, toggle: true });
      db[k].setAttribute('aria-pressed', k === st.dist ? 'true' : 'false');
    });

    update();
  },
});
