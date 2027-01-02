/* micro-1 ⑨ 최확수법: 양성·음성 시험관 자료의 이항 가능도 곡선, 최댓값과 ΔlnL = 1.92 구간, 조합의 그럴듯함, 모의 실험 분포, 한 단계 설계의 최적점 */
Sims.register('mj-mpn-likelihood', {
  title: '최확수 가능도 탐색기 — 시험관 몇 개가 자랐는지로 농도를 추정하기',
  caption: '희석 단계 수, 단계마다의 시험관 수, 가장 진한 단계의 부피와 단계 사이 배수를 정하고, 단계마다 양성 시험관 수를 바꾸어 보자. 가능도 곡선 ln L(c) − ln Lmax 의 꼭대기가 최확수이고, 곡선이 −1.92 선과 만나는 두 점 사이가 근사 95 % 구간이다. ' +
    '‘모의 실험’은 참 농도에서 시험관마다 음성 확률 exp(−cv) 로 양성·음성을 뽑는다(되풀이할수록 아래 분포에 추정값이 쌓인다). 오른쪽 아래 곡선은 한 단계 설계에서 u = cv 에 따른 상대 분산 (eᵘ − 1)/u² 를 최솟값(u ≈ 1.59, 음성 약 20 %)으로 나눈 것이고, 점은 지금 설계의 각 단계다. ' +
    '가정: 세포는 무작위로 흩어져 있고(푸아송), 한 세포라도 들어가면 반드시 양성이며, 시험관끼리 독립이다. 음성 시험관의 비율에서 농도를 구하는 이 식은 디지털 PCR 이 음성 방울 비율에서 주형 수를 구하는 식과 같다.',
  init: function (api) {
    var ID = 'mj-mpn-likelihood';
    var VOLS = [10, 5, 2, 1, 0.5, 0.2, 0.1, 0.05, 0.02, 0.01, 0.005];
    var st = { k: 3, n: 5, v1: 1, fac: 10, logc: Math.log10(3), x: [5, 1, 0] };
    var sims = [], simInfo = { allPos: 0, allNeg: 0, cover: 0, tot: 0 }, busy = false;

    var LF = [0]; for (var i = 1; i <= 50; i++) LF[i] = LF[i - 1] + Math.log(i);
    function vols() { var v = []; for (var i = 0; i < st.k; i++) v.push(st.v1 / Math.pow(st.fac, i)); return v; }
    function ll(c, x) {
      var v = vols(), s = 0;
      for (var i = 0; i < st.k; i++) { var cv = c * v[i]; s += x[i] * Math.log(-Math.expm1(-cv)) - (st.n - x[i]) * cv; }
      return s;
    }
    function score(c, x) {
      var v = vols(), a = 0, b = 0;
      for (var i = 0; i < st.k; i++) { var q = Math.exp(-c * v[i]); a += x[i] * v[i] * q / (-Math.expm1(-c * v[i])); b += (st.n - x[i]) * v[i]; }
      return a - b;
    }
    function solve(x) {
      var sx = 0; x.forEach(function (t) { sx += t; });
      var res = { c: NaN, lo: NaN, hi: NaN, max: 0, kind: 'mid' };
      var V = vols(), sv = 0; V.forEach(function (v) { sv += st.n * v; });
      if (sx === 0) { res.kind = 'neg'; res.c = 0; res.lo = 0; res.hi = 1.92 / sv; res.max = 0; return res; }
      if (sx === st.n * st.k) {
        res.kind = 'pos'; res.c = Infinity; res.max = 0; res.hi = Infinity;
        res.lo = bis(function (c) { return ll(c, x) + 1.92; }, -8, 8); return res;
      }
      var a = -8, b = 8;   // log10 c
      for (var it = 0; it < 100; it++) { var m = (a + b) / 2; if (score(Math.pow(10, m), x) > 0) a = m; else b = m; }
      res.c = Math.pow(10, (a + b) / 2); res.max = ll(res.c, x);
      var lc = Math.log10(res.c);
      res.lo = bis(function (c) { return ll(c, x) - res.max + 1.92; }, -8, lc);
      res.hi = bis(function (c) { return ll(c, x) - res.max + 1.92; }, lc, 8);
      return res;
    }
    function bis(fn, a, b) {   // log10 구간에서 부호가 바뀌는 점
      var fa = fn(Math.pow(10, a));
      for (var it = 0; it < 100; it++) { var m = (a + b) / 2, fm = fn(Math.pow(10, m)); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; }
      return Math.pow(10, (a + b) / 2);
    }
    function lbin(n, x, p) { if (p <= 0) return x === 0 ? 0 : -Infinity; if (p >= 1) return x === n ? 0 : -Infinity; return LF[n] - LF[x] - LF[n - x] + x * Math.log(p) + (n - x) * Math.log(1 - p); }
    function probAt(c, x) {
      var v = vols(), s = 0;
      for (var i = 0; i < st.k; i++) s += lbin(st.n, x[i], -Math.expm1(-c * v[i]));
      return Math.exp(s);
    }
    function tailP(c, x) {   // 관찰한 조합보다 그럴듯하지 않은(확률이 같거나 작은) 조합의 확률 합
      var v = vols(), p0 = probAt(c, x), tot = 0, lp = [];
      for (var i = 0; i < st.k; i++) { lp.push([]); var p = -Math.expm1(-c * v[i]); for (var t = 0; t <= st.n; t++) lp[i].push(lbin(st.n, t, p)); }
      var idx = new Array(st.k).fill(0);
      while (true) {
        var s = 0; for (i = 0; i < st.k; i++) s += lp[i][idx[i]];
        var pr = Math.exp(s); if (pr <= p0 * (1 + 1e-9)) tot += pr;
        var d = 0; while (d < st.k && idx[d] === st.n) { idx[d] = 0; d++; }
        if (d === st.k) break; idx[d]++;
      }
      return { p: p0, tail: tot };
    }

    // 난수
    var seed = 1222;
    function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    function draw1() { var c = Math.pow(10, st.logc), v = vols(), x = []; for (var i = 0; i < st.k; i++) { var q = Math.exp(-c * v[i]), s = 0; for (var j = 0; j < st.n; j++) if (rnd() > q) s++; x.push(s); } return x; }

    // ── 화면 ──
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.3 : 0.8; }, label: '시험관 줄, 로그 가능도 곡선, 모의 추정값 분포, 한 단계 설계의 상대 분산' });
    var ctx = cv.ctx;
    var rC = api.readout('최확수 ');
    var rI = api.readout('95 % 가능도 구간 ');
    var rP = api.readout('이 조합이 최확수에서 나올 확률 ');
    var rS = api.readout('모의 실험 ');

    function fmt(c) {
      if (!isFinite(c)) return '∞';
      if (c === 0) return '0';
      var a = Math.abs(c);
      return a >= 100 ? c.toFixed(0) : a >= 10 ? c.toFixed(1) : a >= 1 ? c.toFixed(2) : a >= 0.01 ? c.toFixed(3) : c.toExponential(1);
    }
    function sciP(p) { if (p >= 0.01) return p.toFixed(3); var e = Math.floor(Math.log10(p)), m = p / Math.pow(10, e); return m.toFixed(1) + '×10' + sup(e); }
    function sup(e) { var s = '⁰¹²³⁴⁵⁶⁷⁸⁹', o = ''; String(e).split('').forEach(function (c) { o += c === '-' ? '⁻' : s[+c]; }); return o; }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var R = solve(st.x);
      var A, B, C, Dd;
      if (narrow) {
        A = { x: 8, y: 8, w: w - 16, h: h * 0.16 };
        B = { x: 44, y: A.y + A.h + 44, w: w - 60, h: h * 0.24 };
        C = { x: 44, y: B.y + B.h + 62, w: w - 60, h: h * 0.17 };
        Dd = { x: 44, y: C.y + C.h + 62, w: w - 60, h: h - (C.y + C.h + 62) - 40 };
      } else {
        A = { x: 8, y: 8, w: w * 0.4 - 16, h: h * 0.5 };
        B = { x: w * 0.4 + 46, y: 26, w: w * 0.6 - 62, h: h * 0.5 - 40 };
        C = { x: 46, y: h * 0.5 + 52, w: w * 0.52 - 60, h: h * 0.5 - 100 };
        Dd = { x: w * 0.52 + 46, y: h * 0.5 + 52, w: w * 0.48 - 62, h: h * 0.5 - 100 };
      }
      tubes(T, A);
      curve(T, B, R);
      simHist(T, C);
      relvar(T, Dd);
    }

    function tubes(T, A) {
      var v = vols(), rowH = Math.min(46, A.h / st.k), tw = Math.min(16, (A.w - 70) / st.n - 4), th = rowH * 0.72;
      ctx.font = '12px ' + T.fontBody;
      for (var i = 0; i < st.k; i++) {
        var y = A.y + i * rowH + (rowH - th) / 2;
        ctx.fillStyle = T.figInk; ctx.textAlign = 'right';
        ctx.fillText(String(+v[i].toPrecision(3)) + ' mL', A.x + 62, y + th * 0.6);
        for (var j = 0; j < st.n; j++) {
          var x = A.x + 70 + j * (tw + 4), pos = j < st.x[i];
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + th - tw / 2); ctx.arc(x + tw / 2, y + th - tw / 2, tw / 2, Math.PI, 0, true); ctx.lineTo(x + tw, y);
          ctx.fillStyle = pos ? T.figAmber : T.figPaper; ctx.globalAlpha = pos ? 0.75 : 1; ctx.fill(); ctx.globalAlpha = 1;
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1; ctx.stroke();
        }
        ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted;
        ctx.fillText(st.x[i] + '/' + st.n, A.x + 74 + st.n * (tw + 4), y + th * 0.6);
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('채운 관 = 양성(흐림), 빈 관 = 음성', A.x + 4, A.y + st.k * rowH + 14);
    }

    function curve(T, B, R) {
      var c0 = isFinite(R.c) && R.c > 0 ? R.c : (R.kind === 'pos' ? R.lo * 3 : R.hi / 3);
      var lo = Math.log10(c0) - 2, hi = Math.log10(c0) + 2, ymin = -6;
      function X(c) { return B.x + (Math.log10(c) - lo) / (hi - lo) * B.w; }
      function Y(v) { return B.y + (v / ymin) * B.h; }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(B.x, B.y, B.w, B.h);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      for (var t = 0; t >= ymin; t -= 2) { ctx.fillText(t === 0 ? '0' : '−' + (-t), B.x - 4, Y(t) + 4); }
      ctx.textAlign = 'center';
      for (var e = Math.ceil(lo); e <= Math.floor(hi); e++) {
        var xx = X(Math.pow(10, e)); ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(xx, B.y + B.h); ctx.lineTo(xx, B.y + B.h + 4); ctx.stroke();
        ctx.fillText(e >= -2 && e <= 4 ? String(Math.pow(10, e)).replace(/^0\./, '0.') : '10' + sup(e), xx, B.y + B.h + 16);
      }
      ctx.fillText('농도 c (mL 당, 로그 축)', B.x + B.w / 2, B.y + B.h + 32);
      ctx.save(); ctx.translate(B.x - 30, B.y + B.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('ln L − ln Lmax', 0, 0); ctx.restore();
      // −1.92 선
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figRed; ctx.beginPath(); ctx.moveTo(B.x, Y(-1.92)); ctx.lineTo(B.x + B.w, Y(-1.92)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.textAlign = 'right'; ctx.fillText('−1.92', B.x + B.w - 4, Y(-1.92) - 4);
      // 곡선
      ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y, B.w, B.h); ctx.clip();
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.beginPath();
      for (var k = 0; k <= 300; k++) {
        var c = Math.pow(10, lo + (hi - lo) * k / 300), yv = ll(c, st.x) - R.max;
        if (k === 0) ctx.moveTo(X(c), Y(Math.max(yv, -8))); else ctx.lineTo(X(c), Y(Math.max(yv, -8)));
      }
      ctx.stroke();
      // 구간
      ctx.fillStyle = T.figRed; ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.3;
      [R.lo, R.hi].forEach(function (c) { if (isFinite(c) && c > 0) { ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(c), Y(-1.92)); ctx.lineTo(X(c), B.y + B.h); ctx.stroke(); ctx.setLineDash([]); } });
      if (R.kind === 'mid') { ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(X(R.c), Y(0), 5, 0, 2 * Math.PI); ctx.fill(); }
      // 참 농도
      var ct = Math.pow(10, st.logc);
      ctx.setLineDash([2, 3]); ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(X(ct), B.y); ctx.lineTo(X(ct), B.y + B.h); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.fillText('모의용 참 농도', X(ct) + 3, B.y + B.h - 6);
      ctx.restore();
      ctx.fillStyle = T.figInk; ctx.font = 'bold 13px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('로그 가능도 곡선', B.x, B.y - 8);
    }

    function simHist(T, C) {
      var lc = st.logc, lo = lc - 1.5, hi = lc + 1.5, nb = 48;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(C.x, C.y, C.w, C.h);
      ctx.fillStyle = T.figInk; ctx.font = 'bold 13px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('모의 실험의 최확수 분포 (' + sims.length + '회)', C.x, C.y - 8);
      var cnt = new Array(nb).fill(0), mx = 1;
      sims.forEach(function (c) { var b = Math.floor((Math.log10(c) - lo) / (hi - lo) * nb); b = Math.max(0, Math.min(nb - 1, b)); cnt[b]++; });
      cnt.forEach(function (c) { if (c > mx) mx = c; });
      ctx.fillStyle = T.figTeal; ctx.globalAlpha = 0.75;
      cnt.forEach(function (c, i) { if (!c) return; var bh = c / mx * (C.h - 6); ctx.fillRect(C.x + i * C.w / nb + 0.5, C.y + C.h - bh, C.w / nb - 1, bh); });
      ctx.globalAlpha = 1;
      function X(l) { return C.x + (l - lo) / (hi - lo) * C.w; }
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      [0.1, 0.3, 1, 3, 10].forEach(function (r) { var xx = X(lc + Math.log10(r)); ctx.fillText('×' + r, xx, C.y + C.h + 14); });
      ctx.fillText('참 농도에 대한 배수 (로그 축)', C.x + C.w / 2, C.y + C.h + 30);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(lc), C.y); ctx.lineTo(X(lc), C.y + C.h); ctx.stroke();
      if (sims.length > 1) {
        var s = sims.slice().sort(function (a, b) { return a - b; }), med = s[Math.floor(s.length / 2)], mean = 0;
        s.forEach(function (v) { mean += v; }); mean /= s.length;
        [[med, T.figInk, '중앙값'], [mean, T.figAmber, '평균']].forEach(function (q, i) {
          var xx = X(Math.log10(q[0])); ctx.setLineDash([4, 3]); ctx.strokeStyle = q[1]; ctx.beginPath(); ctx.moveTo(xx, C.y); ctx.lineTo(xx, C.y + C.h); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = q[1]; ctx.textAlign = i ? 'left' : 'right'; ctx.fillText(q[2], xx + (i ? 3 : -3), C.y + 12 + 13 * i);
        });
      } else { ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText('‘모의 실험’을 누르면 쌓인다', C.x + C.w / 2, C.y + C.h / 2); }
    }

    function relvar(T, D) {
      var lo = -2, hi = 1.5, ymax = 100;
      var g = function (u) { return Math.expm1(u) / (u * u); }, gmin = g(1.5936);
      function X(u) { return D.x + (Math.log10(u) - lo) / (hi - lo) * D.w; }
      function Y(r) { return D.y + D.h - Math.log10(r) / Math.log10(ymax) * D.h; }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(D.x, D.y, D.w, D.h);
      ctx.fillStyle = T.figInk; ctx.font = 'bold 13px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('한 단계 설계의 상대 분산 ÷ 최솟값 (로그 축)', D.x, D.y - 8);
      ctx.save(); ctx.beginPath(); ctx.rect(D.x, D.y, D.w, D.h); ctx.clip();
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.beginPath();
      for (var k = 0; k <= 200; k++) { var u = Math.pow(10, lo + (hi - lo) * k / 200), yy = Y(g(u) / gmin); if (k) ctx.lineTo(X(u), yy); else ctx.moveTo(X(u), yy); }
      ctx.stroke();
      ctx.setLineDash([3, 3]); ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(X(1.594), D.y); ctx.lineTo(X(1.594), D.y + D.h); ctx.stroke(); ctx.setLineDash([]);
      var ct = Math.pow(10, st.logc);
      vols().forEach(function (v, i) {
        var u = ct * v; if (u <= 0) return;
        var ul = Math.min(Math.max(Math.log10(u), lo), hi), r = g(Math.pow(10, ul)) / gmin;
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(Math.pow(10, ul)), Y(Math.min(r, ymax)), 4.5, 0, 2 * Math.PI); ctx.fill();
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(String(i + 1), X(Math.pow(10, ul)), Y(Math.min(r, ymax)) - 8);
      });
      ctx.restore();
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [0.01, 0.1, 1, 10].forEach(function (u) { ctx.fillText(String(u), X(u), D.y + D.h + 14); });
      ctx.fillText('u = cv (참 농도 × 부피, 로그 축) · 점선 1.59', D.x + D.w / 2, D.y + D.h + 30);
      ctx.textAlign = 'right'; [1, 3, 10, 30, 100].forEach(function (r) { ctx.fillText(String(r), D.x - 4, Y(r) + 4); });
    }

    function report() {
      var R = solve(st.x);
      if (R.kind === 'pos') { rC.set('∞ (모두 양성)'); rI.set(fmt(R.lo) + ' /mL 이상(하한만)'); rP.set('–'); }
      else if (R.kind === 'neg') { rC.set('0 (모두 음성)'); rI.set(fmt(R.hi) + ' /mL 이하(상한만)'); rP.set('–'); }
      else {
        rC.set(fmt(R.c) + ' /mL');
        rI.set(fmt(R.lo) + ' ~ ' + fmt(R.hi) + ' /mL');
        var tp = tailP(R.c, st.x);
        rP.set(sciP(tp.p) + (tp.tail < 0.01 ? ' ⚠ 있을 법하지 않은 조합(더 드문 조합의 확률 합 ' + sciP(tp.tail) + ')' : ''));
      }
      if (!simInfo.tot) rS.set('–');
      else rS.set(simInfo.tot + '회 · ' + medmean() + '구간이 참값을 포함 ' + (100 * simInfo.cover / simInfo.tot).toFixed(1) + ' % · 모두 양성 ' + simInfo.allPos + '회 · 모두 음성 ' + simInfo.allNeg + '회');
    }
    function medmean() {
      if (sims.length < 2) return '';
      var s = sims.slice().sort(function (a, b) { return a - b; }), m = 0; s.forEach(function (v) { m += v; }); m /= s.length;
      return '중앙값 ' + fmt(s[Math.floor(s.length / 2)]) + ', 평균 ' + fmt(m) + ' /mL · ';
    }
    function record(x) {
      var R = solve(x), ct = Math.pow(10, st.logc);
      simInfo.tot++;
      if (R.kind === 'pos') simInfo.allPos++; else if (R.kind === 'neg') simInfo.allNeg++; else sims.push(R.c);
      if (R.lo <= ct && ct <= R.hi) simInfo.cover++;
    }
    function clearSims() { sims = []; simInfo = { allPos: 0, allNeg: 0, cover: 0, tot: 0 }; }
    function update() { report(); draw(); }

    // ── 조작 ──
    var sK, sN, sV, sF, sC;
    sK = api.slider({ id: ID + '-k', label: '희석 단계 수', min: 1, max: 4, step: 1, value: st.k, format: function (v) { return v + '단계'; },
      onInput: function (v) { st.k = v; fixX(); clearSims(); buildX(); update(); } });
    sN = api.slider({ id: ID + '-n', label: '단계마다 시험관', min: 3, max: 10, step: 1, value: st.n, format: function (v) { return v + '개'; },
      onInput: function (v) { st.n = v; fixX(); clearSims(); buildX(); update(); } });
    sV = api.slider({ id: ID + '-v', label: '가장 진한 단계 부피', min: 0, max: VOLS.length - 1, step: 1, value: VOLS.indexOf(st.v1), format: function (i) { return VOLS[i] + ' mL'; },
      onInput: function (i) { st.v1 = VOLS[i]; clearSims(); update(); } });
    sF = api.slider({ id: ID + '-f', label: '단계 사이 배수', min: 2, max: 10, step: 1, value: st.fac, format: function (v) { return v + '배'; },
      onInput: function (v) { st.fac = v; clearSims(); update(); } });
    sC = api.slider({ id: ID + '-c', label: '모의용 참 농도', min: -1, max: 3, step: 0.05, value: st.logc, format: function (v) { return fmt(Math.pow(10, v)) + ' /mL'; },
      onInput: function (v) { st.logc = v; clearSims(); update(); } });
    var gx = api.group();
    var xs = [];
    function fixX() { var x = []; for (var i = 0; i < st.k; i++) x.push(Math.min(st.n, st.x[i] == null ? 0 : st.x[i])); st.x = x; }
    function buildX() {
      gx.innerHTML = ''; xs = [];
      for (var i = 0; i < st.k; i++) (function (i) {
        xs.push(api.slider({ id: ID + '-x' + (i + 1), label: (i + 1) + '단계 양성', min: 0, max: st.n, step: 1, value: st.x[i], parent: gx,
          format: function (v) { return v + '/' + st.n; }, onInput: function (v) { st.x[i] = v; update(); } }));
      })(i);
    }
    function setX(x) { st.x = x.slice(); xs.forEach(function (s, i) { s.input.value = st.x[i]; s.input.dispatchEvent(new Event('input')); }); }
    var gb = api.group();
    api.button('모의 실험 한 번', function () { var x = draw1(); record(x); setX(x); update(); }, { primary: true, parent: gb });
    api.button('1000번 모의 실험', function () {
      if (busy) return; busy = true; var left = 1000, last = null;
      function chunk() {
        var k = api.reduced ? left : Math.min(100, left);
        for (var i = 0; i < k; i++) { last = draw1(); record(last); }
        left -= k; update();
        if (left > 0) requestAnimationFrame(chunk); else { busy = false; setX(last); update(); }
      }
      chunk();
    }, { parent: gb });
    api.button('기록 지우기', function () { clearSims(); update(); }, { parent: gb });
    var gp = api.group();
    function preset(k, n, v1, fac, x) {
      st.k = k; st.n = n; st.v1 = v1; st.fac = fac; st.x = x.slice(); clearSims();
      sK.input.value = k; sN.input.value = n; sV.input.value = VOLS.indexOf(v1); sF.input.value = fac;
      [sK, sN, sV, sF].forEach(function (s) { s.input.dispatchEvent(new Event('input')); });
      st.x = x.slice(); buildX(); update();
    }
    api.button('예제 14 의 설계와 결과', function () { preset(3, 6, 0.5, 10, [6, 3, 1]); }, { parent: gp });
    api.button('같은 설계, 조합 1-0-3', function () { preset(3, 6, 0.5, 10, [1, 0, 3]); }, { parent: gp });

    buildX();
    api.onResize(draw);
    update();
  },
});
