/* 진화생물학 3 ⑤ 주크스–캔터 보정 실험대: 참 거리 d 와 서열 길이 L, 전이/전환 속도비 κ, 자리 사이 이질성(감마 모양 a)을
   주면 K2P + 감마 모형의 참 차이 비율 p 를 식으로 구하고, 길이 L 의 서열에서 관찰될 p 를 되풀이해 뽑아 분포를 그린다.
   오른쪽에는 참 d 에 대한 '보정하지 않은 p'와 '주크스–캔터 보정값', 그리고 보정값의 95 % 구간 띠를 겹쳐 그린다. */
Sims.register('mj-jukes-cantor-bench', {
  title: '주크스–캔터 보정 실험대 — 보정은 무엇을 고치고 무엇을 못 고치나',
  caption: '네 염기 모형에서 참 거리 d(자리당 치환 수, 두 가지의 합)를 주고 길이 L 의 서열을 되풀이해 읽는다. 전이·전환 속도비 κ 와 자리 사이 이질성(감마 모양 a, ∞ 는 모든 자리가 같은 속도)을 함께 바꿀 수 있다. 왼쪽은 모의 실험 200번에서 얻은 차이 비율 p 의 분포이고, 파란 세로선은 이 설정의 참 p, 붉은 점선은 주크스–캔터 모형이 같은 d 에서 기대하는 p 다(포화 상한 0.75). 오른쪽은 가로축 참 d, 세로축 추정 d 로, 보정하지 않은 p(아래로 휘는 곡선)와 주크스–캔터 보정값(회색 대각선 근처), 보정값의 95 % 구간 띠를 그린다. κ 를 올리거나 a 를 낮추면 보정값이 대각선 아래로 내려간다 — 길이를 아무리 늘려도 남는 치우침이다. L 을 줄이면 띠가 넓어진다(분산). 참 d 가 1.5 를 넘으면 포화 경고가 뜬다. 단순화: 자리는 서로 독립이고 네 염기 빈도는 같으며, 95 % 구간은 이항 분포의 분위수를 보정식에 넣어 구했다. 난수는 씨앗을 고정해 「다시 뽑기」를 눌러야 바뀐다.',
  init: function (api) {
    var st = { d: 0.5, L: 1000, kap: 2, a: 0 };   // a: 0 = 무한대(균일), 그 밖에는 감마 모양
    var REP = 200;
    var seed = 24601;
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
      if (n <= 0) return 0;
      if (n > 40) {
        var m = n * p, s = Math.sqrt(n * p * (1 - p));
        return Math.min(n, Math.max(0, Math.round(m + s * gauss())));
      }
      var c = 0;
      for (var i = 0; i < n; i++) if (rnd() < p) c++;
      return c;
    }
    // K2P + 감마: 차이 비율
    function decay(c) {   // E[e^(−c·r)], r 은 평균 1 인 감마(모양 a). a = 0 이면 균일
      if (st.a <= 0) return Math.exp(-c);
      return Math.pow(1 + c / st.a, -st.a);
    }
    function pTrue(d) {
      var k = st.kap;
      var e1 = decay(4 * d / (k + 2));
      var e2 = decay(2 * (k + 1) * d / (k + 2));
      return 0.75 - 0.25 * e1 - 0.5 * e2;
    }
    function pJC(d) { return 0.75 * (1 - Math.exp(-4 * d / 3)); }
    function dJC(p) {
      var z = 1 - 4 * p / 3;
      return z <= 0 ? Infinity : -0.75 * Math.log(z);
    }

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.5 : 0.52; },
      label: '왼쪽은 모의 실험에서 얻은 차이 비율의 분포, 오른쪽은 참 거리에 대한 보정 전후의 추정 거리와 95 % 구간',
    });
    var ctx = cv.ctx;
    var rP = api.readout('참 p ');
    var rD = api.readout('추정 d ');
    var rB = api.readout('95 % 구간 ');
    var rW = api.readout('상태 ');

    var samples = [];
    function resample() {
      var p = pTrue(st.d);
      samples = [];
      for (var i = 0; i < REP; i++) samples.push(binom(st.L, p) / st.L);
    }

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        return [{ x: 58, y: 26, w: w - 76, h: h / 2 - 72 },
                { x: 58, y: h / 2 + 26, w: w - 76, h: h / 2 - 76 }];
      }
      return [{ x: 58, y: 30, w: w / 2 - 90, h: h - 92 },
              { x: w / 2 + 62, y: 30, w: w / 2 - 110, h: h - 92 }];
    }
    function frame(R, T, title, xl, yl) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody;
      ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText(title, R.x - 34, R.y - 7);
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(xl, R.x + R.w / 2, R.y + R.h + 19);
      ctx.save(); ctx.translate(R.x - 42, R.y + R.h / 2); ctx.rotate(-Math.PI / 2);
      ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
    }
    function tickX(R, T, vals, X, fmt) {
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      vals.forEach(function (v) {
        var x = X(v); if (x < R.x - 1 || x > R.x + R.w + 1) return;
        ctx.fillText(fmt ? fmt(v) : String(v), x, R.y + R.h + 4);
      });
    }
    function tickY(R, T, vals, Y, fmt) {
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      vals.forEach(function (v) {
        var y = Y(v); if (y < R.y - 1 || y > R.y + R.h + 1) return;
        ctx.fillText(fmt ? fmt(v) : String(v), R.x - 5, y);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6;
        ctx.beginPath(); ctx.moveTo(R.x, y); ctx.lineTo(R.x + R.w, y); ctx.stroke();
      });
    }

    function draw() {
      var T = api.tokens(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      var p0 = pTrue(st.d), pj = pJC(st.d);

      // ① p 의 분포
      var R = L[0];
      var sd = Math.sqrt(Math.max(p0 * (1 - p0), 1e-9) / st.L);
      var lo = Math.max(0, Math.min(p0, pj) - 5 * sd - 0.004);
      var hi = Math.min(0.79, Math.max(p0, pj) + 5 * sd + 0.004);
      var NB = 26, bins = new Array(NB).fill(0);
      samples.forEach(function (v) {
        var b = Math.floor((v - lo) / (hi - lo) * NB);
        if (b >= 0 && b < NB) bins[b]++;
      });
      var bmax = Math.max.apply(null, bins.concat([1])) * 1.15;
      var X = function (v) { return R.x + (v - lo) / (hi - lo) * R.w; };
      var Y = function (c) { return R.y + R.h - c / bmax * R.h; };
      tickY(R, T, [0, Math.round(bmax / 2), Math.round(bmax)], Y);
      var bw = R.w / NB;
      for (var b = 0; b < NB; b++) {
        if (!bins[b]) continue;
        ctx.fillStyle = T.figSoftBlue;
        ctx.fillRect(R.x + b * bw + 0.8, Y(bins[b]), bw - 1.6, R.y + R.h - Y(bins[b]));
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1;
        ctx.strokeRect(R.x + b * bw + 0.8, Y(bins[b]), bw - 1.6, R.y + R.h - Y(bins[b]));
      }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(X(p0), R.y); ctx.lineTo(X(p0), R.y + R.h); ctx.stroke();
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(X(pj), R.y); ctx.lineTo(X(pj), R.y + R.h); ctx.stroke();
      ctx.setLineDash([]);
      // 두 세로선은 거의 겹치므로 이름표는 오른쪽 위에 따로 모아 둔다
      ctx.font = '11px ' + T.fontBody; ctx.textBaseline = 'middle'; ctx.textAlign = 'right';
      var lgx = R.x + R.w - 6, lgy = R.y + 10;
      // 두 세로선이 이름표 자리까지 올 수 있으므로 바탕을 깔아 글자를 가리지 않게 한다
      var lgw = Math.max(ctx.measureText('이 설정의 참 p').width,
                         ctx.measureText('주크스–캔터 기대 p').width) + 32;
      ctx.fillStyle = T.figPaper;
      ctx.fillRect(lgx - lgw - 4, R.y + 1, lgw + 10, 33);
      ctx.fillStyle = T.figBlue; ctx.fillText('이 설정의 참 p', lgx - 26, lgy);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(lgx - 22, lgy); ctx.lineTo(lgx, lgy); ctx.stroke();
      ctx.fillStyle = T.figRed; ctx.fillText('주크스–캔터 기대 p', lgx - 26, lgy + 17);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(lgx - 22, lgy + 17); ctx.lineTo(lgx, lgy + 17); ctx.stroke();
      ctx.setLineDash([]); ctx.textBaseline = 'top';
      tickX(R, T, [lo, (lo + hi) / 2, hi], X, function (v) { return v.toFixed(3); });
      frame(R, T, '① 모의 실험 ' + REP + '번의 차이 비율 p', '차이 비율 p (관찰)', '횟수');

      // ② 참 d 와 추정 d
      R = L[1];
      var DX = function (v) { return R.x + v / 2 * R.w; };
      var DY = function (v) { return R.y + R.h - v / 2 * R.h; };
      tickY(R, T, [0, 0.5, 1, 1.5, 2], DY, function (v) { return v.toFixed(1); });
      tickX(R, T, [0, 0.5, 1, 1.5, 2], DX, function (v) { return v.toFixed(1); });
      // 95 % 구간 띠
      var up = [], dn = [];
      for (var i = 0; i <= 60; i++) {
        var d = i / 30;
        var pp = pTrue(d), s = Math.sqrt(Math.max(pp * (1 - pp), 1e-12) / st.L);
        var dl = dJC(Math.max(0, pp - 1.96 * s)), dh = dJC(Math.min(0.7499, pp + 1.96 * s));
        up.push([DX(d), DY(Math.min(2, isFinite(dh) ? dh : 2))]);
        dn.push([DX(d), DY(Math.max(0, isFinite(dl) ? dl : 0))]);
      }
      ctx.fillStyle = T.figSoftBlue; ctx.globalAlpha = 0.5; ctx.beginPath();
      up.forEach(function (q, k) { if (k) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); });
      for (i = dn.length - 1; i >= 0; i--) ctx.lineTo(dn[i][0], dn[i][1]);
      ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      // 대각선
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(DX(0), DY(0)); ctx.lineTo(DX(2), DY(2)); ctx.stroke();
      ctx.setLineDash([]);
      // 보정하지 않은 p
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2.4; ctx.beginPath();
      for (i = 0; i <= 60; i++) {
        var dd = i / 30, q = pTrue(dd);
        if (i) ctx.lineTo(DX(dd), DY(q)); else ctx.moveTo(DX(dd), DY(q));
      }
      ctx.stroke();
      // 보정값
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.8; ctx.beginPath();
      for (i = 0; i <= 60; i++) {
        var d2 = i / 30, e = dJC(pTrue(d2));
        e = isFinite(e) ? Math.min(e, 2) : 2;
        if (i) ctx.lineTo(DX(d2), DY(e)); else ctx.moveTo(DX(d2), DY(e));
      }
      ctx.stroke();
      // 지금의 d
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(DX(st.d), R.y); ctx.lineTo(DX(st.d), R.y + R.h); ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.textAlign = 'right';
      ctx.fillStyle = T.figBlue; ctx.fillText('주크스–캔터 보정값', R.x + R.w - 8, DY(0.40));
      ctx.fillStyle = T.figAmber; ctx.fillText('보정하지 않은 p', R.x + R.w - 8, DY(0.26));
      ctx.fillStyle = T.figMuted; ctx.fillText('참값(대각선)', R.x + R.w - 8, DY(0.12));
      ctx.textAlign = 'left';
      frame(R, T, '② 참 거리와 추정 거리', '참 거리 d', '추정 d');
      if (st.d > 1.5) {
        ctx.fillStyle = T.figRed; ctx.font = 'bold 12px ' + T.fontBody;
        ctx.textAlign = 'right'; ctx.textBaseline = 'top';
        ctx.fillText('포화 경고: 참 d 가 1.5 를 넘었다', R.x + R.w - 6, R.y + 6);
      }
    }

    function readouts() {
      var p0 = pTrue(st.d), pj = pJC(st.d);
      var m = 0, n = 0;
      samples.forEach(function (v) { var e = dJC(v); if (isFinite(e)) { m += e; n++; } });
      var mean = n ? m / n : NaN;
      var sorted = samples.map(function (v) { var e = dJC(v); return isFinite(e) ? e : 99; })
        .sort(function (x, y) { return x - y; });
      var q1 = sorted[Math.floor(0.025 * sorted.length)], q2 = sorted[Math.min(sorted.length - 1, Math.floor(0.975 * sorted.length))];
      rP.set(p0.toFixed(4) + ' (주크스–캔터가 같은 d 에서 기대하는 값 ' + pj.toFixed(4) + ')');
      rD.set(n ? mean.toFixed(4) + ' — 참 d 의 ' + (mean / st.d * 100).toFixed(1) + ' %' +
        (n < REP ? ' (포화로 계산 불가 ' + (REP - n) + '번 제외)' : '') : '모두 포화해 계산 불가');
      rB.set(q2 > 90 ? '위쪽 끝이 포화로 열려 있다' : '[' + q1.toFixed(3) + ', ' + q2.toFixed(3) + ']');
      var msg = [];
      if (st.kap > 1.01) msg.push('전이 편향이 있다');
      if (st.a > 0) msg.push('자리 사이 이질성이 있다(감마 모양 ' + st.a + ')');
      rW.set(msg.length ? msg.join(', ') + ' — 보정값이 참값보다 작아진다'
        : '모형의 가정이 모두 맞는 상태 — 보정값이 참값과 맞는다');
    }

    function update() { resample(); draw(); readouts(); }
    api.onResize(function () { draw(); });

    var g1 = api.group();
    api.slider({
      parent: g1, id: 'mj-jukes-cantor-bench-d', label: '참 거리 d', min: 0.02, max: 2, step: 0.02,
      value: st.d, format: function (v) { return v.toFixed(2); },
      onInput: function (v) { st.d = v; update(); },
    });
    api.slider({
      parent: g1, id: 'mj-jukes-cantor-bench-l', label: '서열 길이 L', min: 50, max: 5000, step: 50,
      value: st.L, format: function (v) { return String(v); },
      onInput: function (v) { st.L = v; update(); },
    });
    var g2 = api.group();
    api.slider({
      parent: g2, id: 'mj-jukes-cantor-bench-k', label: '전이/전환 속도비 κ', min: 1, max: 10, step: 0.5,
      value: st.kap, format: function (v) { return v.toFixed(1); },
      onInput: function (v) { st.kap = v; update(); },
    });
    var aIdx = 0, aList = [0, 1, 0.5];
    var g3 = api.group();
    var bA = api.button('자리 사이 이질성: 없음', function () {
      aIdx = (aIdx + 1) % aList.length;
      st.a = aList[aIdx];
      bA.textContent = '자리 사이 이질성: ' + (st.a <= 0 ? '없음' : '감마 모양 ' + st.a);
      update();
    }, { parent: g3 });
    api.button('다시 뽑기', function () { seed = (seed + 1013904223) | 0; update(); }, { parent: g3, primary: true });
    update();
  },
});
