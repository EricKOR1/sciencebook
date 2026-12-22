/* 미생물학 6 ② ANI·16S 종 경계 탐색기: 갈라진 뒤의 시간에 따라 유전체 평균(ANI)과 16S rRNA 동일도가 주크스–캔터 식으로 떨어지는 두 곡선,
   두 문턱(ANI 95~96%, 16S 98.7%)이 엇갈리는 시간 구간, 서열 오류와 1500 자리 표본 흔들림에 따른 16S 측정 범위,
   그리고 재조합이 무리를 묶는 거리의 문턱에 따라 가상 균주 쌍의 ANI 분포에 간극이 생기거나 사라지는 장난감 모형을 보여 준다 */
Sims.register('mj-ani-16s-species-boundary', {
  title: 'ANI·16S 종 경계 탐색기 — 두 분자 시계와 ANI 간극',
  caption: '왼쪽: 두 계통이 갈라진 뒤의 시간 T 에 따라 공유 유전체의 거리 d = 2rT 와 16S 의 거리 k·d 가 쌓이고, 주크스–캔터 식 p = ¾(1 − e^(−4d/3)) 로 동일도가 떨어진다. 파란 띠는 ANI 문턱(95~96%), 주황 점선은 16S 문턱(98.7%), 붉은 띠는 두 문턱이 서로 다른 판정을 내리는 시간 구간이다. 주황 굵은 점선과 옅은 띠는 서열 오류율을 넣어 1500 자리에서 잰 16S 동일도의 평균과 ±2 표준 편차 범위이다 — 종 경계 근처에서 그 흔들림이 두 판정의 차이만큼 큰지 확인해 보자. 16S 속도 비 k 를 바꾸면 엇갈리는 구간이 어떻게 줄고 늘어나는지도 보자. 오른쪽: 가상 계통수에서 뽑은 균주 40개(쌍 780개)의 ANI 히스토그램이다. 서열 차이가 「재조합이 끊기는 거리」보다 작은 균주들은 재조합으로 한 무리에 묶여 무리 안의 차이가 작게 유지된다고 가정한 장난감 모형으로, 그 거리를 0 에서 키워 가며 간극이 생기는 모습을 보자. 가정: 분자 시계(속도 일정), 자리마다 같은 속도, 정렬 비율은 판정에만 쓰고 ANI 값에는 영향을 주지 않는다, 오류는 두 서열에 같은 비율로 무작위로 생긴다.',
  init: function (api) {
    var st = { T: 10, r: 1.0, k: 0.30, e: 0.10, af: 0.85, th: 0 };
    var L16 = 1500;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.56; }, label: '시간에 따른 ANI 와 16S 동일도 곡선, 그리고 가상 균주 쌍의 ANI 히스토그램' });
    var ctx = cv.ctx;
    var rT = api.readout('시간 T ');
    var rA = api.readout('ANI ');
    var r16 = api.readout('16S ');
    var rJ = api.readout('판정 ');
    var rX = api.readout('엇갈리는 구간 ');
    var rH = api.readout('히스토그램 ');

    function jcp(d) { return 0.75 * (1 - Math.exp(-4 * d / 3)); }
    function jcd(p) { return -0.75 * Math.log(1 - 4 * p / 3); }
    function dg(T) { return 2 * st.r * 1e-9 * T * 1e6; }       // T: 백만 년
    function ani(T) { return 100 * (1 - jcp(dg(T))); }
    function s16true(T) { return 100 * (1 - jcp(st.k * dg(T))); }
    function p16obs(T) { var p = jcp(st.k * dg(T)), e = st.e / 100; return p + 2 * e * (1 - p); }
    function s16obs(T) { return 100 * (1 - p16obs(T)); }
    function s16sd(T) { var p = p16obs(T); return 100 * Math.sqrt(p * (1 - p) / L16); }
    // 문턱을 넘는 시간(이분법, 단조 감소)
    function cross(f, lvl) {
      var lo = Math.log(1e-3), hi = Math.log(5e4);
      if (f(Math.exp(lo)) < lvl) return 0;
      if (f(Math.exp(hi)) > lvl) return Infinity;
      for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (f(Math.exp(m)) > lvl) lo = m; else hi = m; }
      return Math.exp((lo + hi) / 2);
    }

    // ── 장난감 모형: 가상 계통수 → 균주 쌍의 ANI ──
    var seed = 7;
    function rnd() { seed = (seed + 0x6D2B79F5) | 0; var t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    var NS = 40, DROOT = 0.27, LAM = 4.0;
    var tree = null;
    function makeTree() {
      var ages = [];
      for (var i = 0; i < NS - 2; i++) { var u = rnd(); ages.push(-Math.log(1 - u * (1 - Math.exp(-LAM))) / LAM); }
      ages.push(1.0); ages.sort(function (a, b) { return a - b; });
      var groups = []; for (i = 0; i < NS; i++) groups.push([i]);
      var D = []; for (i = 0; i < NS; i++) { D.push(new Float64Array(NS)); }
      ages.forEach(function (age) {
        var a = Math.floor(rnd() * groups.length), b = Math.floor(rnd() * (groups.length - 1)); if (b >= a) b++;
        var g1 = groups[a], g2 = groups[b];
        g1.forEach(function (x) { g2.forEach(function (y) { D[x][y] = D[y][x] = age * DROOT; }); });
        groups = groups.filter(function (g, k) { return k !== a && k !== b; }); groups.push(g1.concat(g2));
      });
      var within = []; for (i = 0; i < NS * NS; i++) { within.push(0.012 * (-Math.log(1 - rnd()) - Math.log(1 - rnd())) / 2); }
      tree = { D: D, within: within };
    }
    var hist = null, gapFrac = 0, nPairs = 0;
    function makeHist() {
      var th = st.th / 100, D = tree.D, lab = [], i, j;
      for (i = 0; i < NS; i++) lab.push(i);
      function find(x) { while (lab[x] !== x) { lab[x] = lab[lab[x]]; x = lab[x]; } return x; }
      for (i = 0; i < NS; i++) for (j = i + 1; j < NS; j++) if (D[i][j] < th) { var a = find(i), b = find(j); if (a !== b) lab[a] = b; }
      hist = new Array(25).fill(0); var gap = 0; nPairs = 0;
      for (i = 0; i < NS; i++) for (j = i + 1; j < NS; j++) {
        var d = find(i) === find(j) ? tree.within[i * NS + j] : D[i][j];
        var A = 100 * (1 - jcp(d)); nPairs++;
        if (A >= 83 && A < 95) gap++;
        var bi = Math.floor(A - 75); if (bi < 0) bi = 0; if (bi > 24) bi = 24;
        hist[bi]++;
      }
      gapFrac = gap / nPairs;
    }

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) return { a: { x: 48, y: 22, w: w - 66, h: h * 0.52 - 60 }, b: { x: 48, y: h * 0.52 + 34, w: w - 66, h: h * 0.48 - 80 } };
      return { a: { x: 56, y: 24, w: w * 0.6 - 80, h: h - 74 }, b: { x: w * 0.6 + 42, y: 24, w: w * 0.4 - 60, h: h - 74 } };
    }
    function line(pts, col, wd, dash) {
      ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash || []); ctx.beginPath();
      pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
      ctx.stroke(); ctx.setLineDash([]);
    }
    function fmtT(v) { return v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v >= 1 ? v.toFixed(2) : v.toFixed(3); }

    function draw() {
      var T = api.tokens(), Lo = layout(), R = Lo.a, F = T.fontBody;
      ctx.clearRect(0, 0, cv.w, cv.h);
      var t0 = Math.log10(0.1), t1 = Math.log10(500), ylo = 70, yhi = 100;
      var X = function (t) { return R.x + (Math.log10(t) - t0) / (t1 - t0) * R.w; };
      var Y = function (v) { return R.y + R.h - (Math.max(Math.min(v, yhi), ylo) - ylo) / (yhi - ylo) * R.h; };
      // 엇갈리는 구간
      var tA = cross(ani, 95), t16 = cross(s16obs, 98.7);
      var xa = Math.min(tA, t16), xb = Math.max(tA, t16);
      if (isFinite(xb) && xb > 0.1 && xa < 500) {
        var x1 = X(Math.max(xa, 0.1)), x2 = X(Math.min(xb, 500));
        ctx.fillStyle = T.figSoftRed; ctx.fillRect(x1, R.y, x2 - x1, R.h);
      }
      // ANI 문턱 띠
      ctx.fillStyle = T.figSoftBlue; ctx.fillRect(R.x, Y(96), R.w, Y(95) - Y(96));
      // 격자·축
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.7;
      [0.1, 1, 10, 100].forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), R.y); ctx.lineTo(X(v), R.y + R.h); ctx.stroke(); });
      [70, 75, 80, 85, 90, 95, 100].forEach(function (v) { ctx.beginPath(); ctx.moveTo(R.x, Y(v)); ctx.lineTo(R.x + R.w, Y(v)); ctx.stroke(); });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + F; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      [0.1, 1, 10, 100, 500].forEach(function (v) { ctx.fillText(String(v), X(v), R.y + R.h + 3); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + F; ctx.fillText('갈라진 뒤의 시간 T (백만 년, 로그 눈금)', R.x + R.w / 2, R.y + R.h + 17);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + F;
      [70, 75, 80, 85, 90, 95, 100].forEach(function (v) { ctx.fillText(v + '', R.x - 4, Y(v)); });
      ctx.save(); ctx.translate(R.x - 36, R.y + R.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + F; ctx.fillText('동일도 (%)', 0, 0); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(R.x, R.y, R.w, R.h); ctx.clip();
      // 16S 문턱
      ctx.strokeStyle = T.figAmber; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(R.x, Y(98.7)); ctx.lineTo(R.x + R.w, Y(98.7)); ctx.stroke(); ctx.setLineDash([]);
      // 곡선
      var ptsA = [], pts16 = [], ptsO = [], up = [], dn = [];
      for (var i = 0; i <= 240; i++) {
        var t = Math.pow(10, t0 + (t1 - t0) * i / 240);
        ptsA.push([X(t), Y(ani(t))]); pts16.push([X(t), Y(s16true(t))]);
        var m = s16obs(t), sd = s16sd(t);
        ptsO.push([X(t), Y(m)]); up.push([X(t), Y(m + 2 * sd)]); dn.push([X(t), Y(m - 2 * sd)]);
      }
      ctx.fillStyle = T.figSoftAmber; ctx.globalAlpha = 0.85; ctx.beginPath();
      up.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
      for (var j = dn.length - 1; j >= 0; j--) ctx.lineTo(dn[j][0], dn[j][1]);
      ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      line(pts16, T.figAmber, 1.4, [2, 3]);
      line(ptsO, T.figAmber, 2.6, [8, 4]);
      line(ptsA, T.figBlue, 2.6);
      // 지금 T
      var xT = X(st.T);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(xT, R.y); ctx.lineTo(xT, R.y + R.h); ctx.stroke(); ctx.setLineDash([]);
      var mo = s16obs(st.T), so = s16sd(st.T);
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(xT + 6, Y(mo + 2 * so)); ctx.lineTo(xT + 6, Y(mo - 2 * so)); ctx.stroke();
      [mo + 2 * so, mo - 2 * so].forEach(function (v) { ctx.beginPath(); ctx.moveTo(xT + 2, Y(v)); ctx.lineTo(xT + 10, Y(v)); ctx.stroke(); });
      function dot(x, y, c) { ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 7); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1; ctx.stroke(); }
      dot(xT, Y(ani(st.T)), T.figBlue); dot(xT + 6, Y(mo), T.figAmber);
      ctx.restore();
      // 범례
      ctx.font = '11px ' + F; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      var lx = R.x + 8, ly = R.y + R.h - 64;
      ctx.fillStyle = T.figBlue; ctx.fillText('━ ANI(공유 유전체)', lx, ly);
      ctx.fillStyle = T.figAmber; ctx.fillText('- - 16S 측정 평균 ±2SD(띠)', lx, ly + 15);
      ctx.fillText('··· 16S 참값', lx, ly + 30);
      ctx.fillStyle = T.figRed; ctx.fillText('붉은 띠: 두 문턱의 판정이 엇갈림', lx, ly + 45);
      ctx.fillStyle = T.figBlue; ctx.textAlign = 'right'; ctx.fillText('ANI 95~96%', R.x + R.w - 4, Y(95) + 2);
      ctx.fillStyle = T.figAmber; ctx.textBaseline = 'bottom'; ctx.fillText('16S 98.7%', R.x + R.w - 4, Y(98.7) - 1);

      // ── 히스토그램 ──
      var B = Lo.b;
      var hx = function (v) { return B.x + (v - 75) / 25 * B.w; };
      var hy = function (c) { return B.y + B.h - (c <= 0 ? 0 : (Math.log10(c) + 0.3) / 3.3 * B.h); };
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(hx(83), B.y, hx(95) - hx(83), B.h);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.7;
      [1, 10, 100, 1000].forEach(function (c) { ctx.beginPath(); ctx.moveTo(B.x, hy(c)); ctx.lineTo(B.x + B.w, hy(c)); ctx.stroke(); });
      for (i = 0; i < 25; i++) {
        var c = hist[i]; if (!c) continue;
        var v0 = 75 + i;
        ctx.fillStyle = v0 >= 95 ? T.figBlue : v0 < 83 ? T.figViolet : T.figMuted;
        ctx.fillRect(hx(v0) + 1, hy(c), hx(v0 + 1) - hx(v0) - 2, B.y + B.h - hy(c));
      }
      ctx.strokeStyle = T.figRed; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2;
      [95, 96].forEach(function (v) { ctx.beginPath(); ctx.moveTo(hx(v), B.y); ctx.lineTo(hx(v), B.y + B.h); ctx.stroke(); });
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(B.x, B.y, B.w, B.h);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + F; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      [75, 80, 85, 90, 95, 100].forEach(function (v) { ctx.fillText(v + '', hx(v), B.y + B.h + 3); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + F; ctx.fillText('가상 균주 쌍의 ANI (%)', B.x + B.w / 2, B.y + B.h + 17);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + F;
      [1, 10, 100, 1000].forEach(function (c) { ctx.fillText(c + '', B.x - 4, hy(c)); });
      ctx.save(); ctx.translate(B.x - 34, B.y + B.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + F; ctx.fillText('쌍의 수(로그)', 0, 0); ctx.restore();
      ctx.fillStyle = T.figAmber; ctx.font = '11px ' + F; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText('83~95%', hx(89), B.y + 4);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('재조합이 끊기는 거리 ' + st.th.toFixed(0) + '%', B.x + 4, B.y + 20);
    }

    function readouts() {
      var a = ani(st.T), m = s16obs(st.T), sd = s16sd(st.T);
      rT.set(fmtT(st.T) + ' 백만 년, 유전체 거리 d = ' + dg(st.T).toFixed(4));
      rA.set(a.toFixed(2) + '%, AF ' + st.af.toFixed(2));
      r16.set('참값 ' + s16true(st.T).toFixed(2) + '%, 측정 ' + m.toFixed(2) + ' ± ' + (2 * sd).toFixed(2) + '%');
      var ja = st.af < 0.5 ? '공유 부분이 작아 판정 보류' : a >= 96 ? '같은 종' : a >= 95 ? '경계(95~96%)' : '다른 종';
      var j16 = m - 2 * sd >= 98.7 ? '98.7% 이상' : m + 2 * sd < 98.7 ? '98.7% 미만' : '측정 범위가 98.7% 에 걸침';
      rJ.set('ANI → ' + ja + ' / 16S → ' + j16);
      var tA = cross(ani, 95), t16 = cross(s16obs, 98.7);
      rX.set('ANI 95% 는 ' + fmtT(tA) + ', 16S 98.7%(측정) 는 ' + fmtT(t16) + ' 백만 년에서 넘는다');
      rH.set('쌍 ' + nPairs + '개 가운데 83~95% 구간 ' + (100 * gapFrac).toFixed(1) + '%');
    }
    function update() { draw(); readouts(); }
    api.onResize(draw);

    var g1 = api.group();
    api.slider({ parent: g1, id: 'mj-ani-16s-species-boundary-t', label: '갈라진 뒤의 시간 T (백만 년)', min: -1, max: Math.log10(500), step: 0.01, value: Math.log10(st.T),
      format: function (v) { return fmtT(Math.pow(10, v)); }, onInput: function (v) { st.T = Math.pow(10, v); update(); } });
    api.slider({ parent: g1, id: 'mj-ani-16s-species-boundary-r', label: '유전체 치환 속도 r (×10⁻⁹ /자리·년)', min: Math.log10(0.2), max: Math.log10(5), step: 0.01, value: 0,
      format: function (v) { return Math.pow(10, v).toFixed(2); }, onInput: function (v) { st.r = Math.pow(10, v); update(); } });
    api.slider({ parent: g1, id: 'mj-ani-16s-species-boundary-k', label: '16S 속도 비 k', min: 0.1, max: 0.5, step: 0.01, value: st.k,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.k = v; update(); } });
    var g2 = api.group();
    api.slider({ parent: g2, id: 'mj-ani-16s-species-boundary-e', label: '서열 오류율 (%)', min: 0, max: 1, step: 0.01, value: st.e,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.e = v; update(); } });
    api.slider({ parent: g2, id: 'mj-ani-16s-species-boundary-af', label: '공유 부분의 비율(AF)', min: 0.2, max: 1, step: 0.01, value: st.af,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.af = v; update(); } });
    api.slider({ parent: g2, id: 'mj-ani-16s-species-boundary-th', label: '재조합이 끊기는 거리 (서열 차이 %)', min: 0, max: 20, step: 1, value: st.th,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.th = v; makeHist(); update(); } });
    var g3 = api.group();
    api.button('가상 균주 다시 뽑기', function () { makeTree(); makeHist(); update(); }, { parent: g3 });

    makeTree(); makeHist(); update();
  },
});
