/* 생태학 2 ⑧ 시간 지연·이산 개체군의 진동: 연속 로지스틱 / 시간 지연 로지스틱 / 리커 모형을 직접 풀어
   rτ 와 r 가 문턱(1/e, π/2, 2, 2.53, 2.69)을 지나는 순간 거동이 바뀌는 것을 본다. */
Sims.register('mj-delay-oscillation', {
  title: '시간 지연과 이산 모형 — 문턱을 지나면 S자가 진동으로 바뀐다',
  caption: '모형을 고르고 r, K, 지연 시간 τ, 처음 개체 수를 바꾸어 보자. 아래 눈금자 위의 표가 문턱(지연 모형은 1/e 와 π/2, 리커는 2, 2.53, 2.69)을 지나는 순간 ' +
    '왼쪽 시계열의 모습이 단조 수렴 → 감쇠 진동 → 지속 진동(또는 2-주기 → 4-주기 → 혼돈)으로 바뀐다. 오른쪽은 위상 그림으로, 이산 모형에서는 거미집, ' +
    '지연 모형에서는 지금의 N 과 τ 년 전의 N 이 그리는 고리다. 지속 진동의 주기는 수치로 재어 보여 주며, 어림 4τ 는 문턱 부근에서만 맞다. ' +
    '연속 모형은 오일러법(dt = 0.005)으로 풀었고 밀도 의존 말고는 아무 요인도 넣지 않았다.',
  init: function (api) {
    var MODELS = ['연속 로지스틱', '시간 지연 로지스틱', '리커'];
    var DEF = { m: 1, r: 0.30, K: 1200, tau: 3, N0: 50 };
    var par = { m: DEF.m, r: DEF.r, K: DEF.K, tau: DEF.tau, N0: DEF.N0, log: false };
    var TC = 120, NG = 60, DT = 0.005;
    var ser = [], disc = [], diag = null, tShow = 0;

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.45 : 0.60; },
      label: '왼쪽: 개체 수의 시간 변화와 환경 수용력 수평선. 오른쪽: 위상 그림(이산 모형은 거미집). 아래: 문턱 눈금자',
    });
    var ctx = cv.ctx;
    var rKey = api.readout('무차원 수 ');
    var rBeh = api.readout('거동 ');
    var rPer = api.readout('주기 ');
    var rRange = api.readout('N 범위 ');

    function f2(v) { return v.toFixed(2); }

    var gM = api.group();
    var bM = MODELS.map(function (nm, k) {
      return api.button(nm, function () { par.m = k; syncUI(); rebuild(); },
        { toggle: true, pressed: k === DEF.m, parent: gM });
    });
    var sR = api.slider({ id: 'mj-delay-oscillation-r', label: '증가율 r', min: 0, max: 3, step: 0.01,
      value: DEF.r, format: function (v) { return f2(v) + ' /기간'; },
      onInput: function (v) { par.r = v; rebuild(); } });
    var sK = api.slider({ id: 'mj-delay-oscillation-k', label: '환경 수용력 K', min: 200, max: 3000, step: 50,
      value: DEF.K, format: function (v) { return v + ' 마리'; },
      onInput: function (v) { par.K = v; rebuild(); } });
    var sTau = api.slider({ id: 'mj-delay-oscillation-tau', label: '지연 시간 τ', min: 0, max: 10, step: 0.1,
      value: DEF.tau, format: function (v) { return f2(v) + ' 년'; },
      onInput: function (v) { par.tau = v; rebuild(); } });
    var sN0 = api.slider({ id: 'mj-delay-oscillation-n0', label: '처음 개체 수', min: 1, max: 2000, step: 1,
      value: DEF.N0, format: function (v) { return v + ' 마리'; },
      onInput: function (v) { par.N0 = v; rebuild(); } });

    var gB = api.group();
    var bLog = api.button('세로축 로그', function () {
      par.log = !par.log; bLog.setAttribute('aria-pressed', String(par.log)); draw();
    }, { toggle: true, pressed: false, parent: gB });
    var bPlay = api.button('재생', function () {
      if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; }
      else { if (tShow >= 1) tShow = 0; loop.play(); bPlay.textContent = '멈춤'; }
    }, { primary: true, parent: gB });
    api.button('전체 보기', function () { loop.pause(); bPlay.textContent = '재생'; tShow = 1; draw(); }, { parent: gB });
    api.button('기본값', function () {
      par.m = DEF.m; par.r = DEF.r; par.K = DEF.K; par.tau = DEF.tau; par.N0 = DEF.N0;
      par.log = false; bLog.setAttribute('aria-pressed', 'false');
      sR.set(DEF.r); sK.set(DEF.K); sTau.set(DEF.tau); sN0.set(DEF.N0);
      syncUI(); rebuild();
    }, { parent: gB });

    function syncUI() {
      bM.forEach(function (b, k) { b.setAttribute('aria-pressed', String(par.m === k)); });
      sTau.input.parentNode.style.display = par.m === 1 ? '' : 'none';
    }

    /* ── 수치 풀이 ───────────────────────────── */
    var CAP = 1e7;
    function solveCont(tau) {
      var nd = Math.round(tau / DT), hist = [], i;
      for (i = 0; i <= nd; i++) hist.push(par.N0);
      var n = par.N0, out = [[0, n]], steps = Math.round(TC / DT);
      for (i = 0; i < steps; i++) {
        var nDel = nd > 0 ? hist[0] : n;
        n = n + par.r * n * (1 - nDel / par.K) * DT;
        if (n < 1e-6) n = 1e-6;
        if (n > CAP) n = CAP;
        if (nd > 0) { hist.push(n); hist.shift(); }
        if (i % 20 === 19) out.push([(i + 1) * DT, n]);
      }
      return out;
    }
    function solveRicker() {
      var n = par.N0, out = [[0, n]];
      for (var t = 0; t < NG; t++) {
        n = n * Math.exp(par.r * (1 - n / par.K));
        if (n < 1e-6) n = 1e-6;
        if (n > CAP) n = CAP;
        out.push([t + 1, n]);
      }
      return out;
    }
    function attractor() {   /* 리커의 끌개: 과도기를 버리고 서로 다른 값의 개수 */
      var n = par.N0, i;
      for (i = 0; i < 2000; i++) {
        n = n * Math.exp(par.r * (1 - n / par.K));
        if (!isFinite(n) || n < 1e-9) return { k: 0, vals: [] };
      }
      var vals = [];
      for (i = 0; i < 256; i++) {
        n = n * Math.exp(par.r * (1 - n / par.K));
        vals.push(n);
      }
      var uniq = [];
      vals.forEach(function (v) {
        for (var j = 0; j < uniq.length; j++) if (Math.abs(uniq[j] - v) < par.K * 1e-4) return;
        uniq.push(v);
      });
      return { k: uniq.length, vals: uniq };
    }
    function periodOf(series) {   /* 뒤쪽 봉우리 사이의 평균 간격 */
      var half = series[series.length - 1][0] * 0.5, pk = [], i;
      for (i = 1; i < series.length - 1; i++) {
        if (series[i][0] > half && series[i][1] > series[i - 1][1] && series[i][1] >= series[i + 1][1]) pk.push(series[i][0]);
      }
      if (pk.length < 2) return null;
      return (pk[pk.length - 1] - pk[0]) / (pk.length - 1);
    }
    function rebuild() {
      if (par.m === 2) { disc = solveRicker(); ser = disc; }
      else { ser = solveCont(par.m === 1 ? par.tau : 0); disc = null; }
      var vs = ser.map(function (p) { return p[1]; });
      var mx = Math.max.apply(null, vs);
      if (mx > 4 * par.K && !par.log) { par.log = true; bLog.setAttribute('aria-pressed', 'true'); }
      classify();
      draw();
    }
    function classify() {
      var tail = ser.filter(function (p) { return p[0] > ser[ser.length - 1][0] * 0.6; })
        .map(function (p) { return p[1]; });
      var lo = Math.min.apply(null, tail), hi = Math.max.apply(null, tail);
      rRange.set(lo.toFixed(0) + ' – ' + hi.toFixed(0) + ' 마리');
      var per = periodOf(ser);
      if (par.m === 0) {
        rKey.set('r = ' + f2(par.r) + ' (연속 모형에는 문턱이 없다)');
        rBeh.set(par.N0 > par.K ? 'K 로 단조 감소' : 'K 로 단조 수렴');
        rPer.set('진동 없음');
      } else if (par.m === 1) {
        var rt = par.r * par.tau;
        rKey.set('rτ = ' + rt.toFixed(3) + '   (1/e = 0.368, π/2 = 1.571)');
        if (rt < 1 / Math.E) { rBeh.set('단조 수렴'); rPer.set('진동 없음'); }
        else if (rt < Math.PI / 2) {
          rBeh.set('감쇠 진동 — K 를 넘었다 내렸다 하며 수렴');
          rPer.set(per ? per.toFixed(1) + ' 년  (4τ = ' + (4 * par.tau).toFixed(1) + ' 년)' : '측정 중');
        } else {
          rBeh.set('지속 진동 — 평형이 불안정(한계 순환)');
          rPer.set(per ? per.toFixed(1) + ' 년  (어림 4τ = ' + (4 * par.tau).toFixed(1) + ' 년)' : '측정 중');
        }
      } else {
        var a = attractor();
        rKey.set('r = ' + f2(par.r) + '   (문턱 2, 2.53, 2.69)');
        if (a.k === 0) rBeh.set('수치가 터져 멸종 — r 가 너무 크다');
        else if (par.r < 1) { rBeh.set('K 로 단조 수렴'); }
        else if (par.r < 2) { rBeh.set('감쇠 진동으로 수렴 — 번갈아 넘나듦'); }
        else if (a.k > 32) rBeh.set('혼돈 — 되풀이되지 않는다');
        else rBeh.set(a.k + '-주기 — 값 ' + a.k + '개를 되풀이');
        rPer.set(a.k > 0 && a.k <= 32 ? a.k + ' 세대마다 같은 값' : (a.k > 32 ? '주기 없음' : '—'));
      }
    }

    /* ── 그리기 ──────────────────────────────── */
    function panel(T, x, y, w, h, title) {
      ctx.fillStyle = T.figPanel; ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText(title, x + 8, y + 15);
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, h);
      var narrow = w < 560, rulerH = 54;
      if (narrow) {
        drawTS(T, 6, 6, w - 12, (h - rulerH) * 0.56 - 8);
        drawPhase(T, 6, (h - rulerH) * 0.56 + 2, w - 12, (h - rulerH) * 0.44 - 8);
      } else {
        drawTS(T, 6, 6, w * 0.58 - 10, h - rulerH - 12);
        drawPhase(T, w * 0.59, 6, w * 0.41 - 12, h - rulerH - 12);
      }
      drawRuler(T, 6, h - rulerH + 2, w - 12, rulerH - 8);
    }
    function yScale(pt, pb, vs) {
      var mx = Math.max.apply(null, vs), mn = Math.min.apply(null, vs);
      var hi = Math.max(mx * 1.1, par.K * 1.25);
      if (par.log) {
        var lo = Math.max(1, Math.min(mn, par.K) / 2);
        return { f: function (v) {
          var a = Math.log(Math.max(v, lo)) , b0 = Math.log(lo), b1 = Math.log(hi);
          return pb - (pb - pt) * (a - b0) / (b1 - b0);
        }, lo: lo, hi: hi, log: true };
      }
      return { f: function (v) { return pb - (pb - pt) * v / hi; }, lo: 0, hi: hi, log: false };
    }
    function drawTS(T, X, Y, W, H) {
      panel(T, X, Y, W, H, '개체 수의 시간 변화  —  ' + MODELS[par.m]);
      var pl = X + 52, pr = X + W - 10, pt = Y + 24, pb = Y + H - 34;
      function fmt(v, top, per) {
        if (!isFinite(v)) return '—';
        if (v === 0) return '0';
        var ref = per ? v : top;                 /* 로그 눈금은 눈금마다 단위를 따로 고른다 */
        if (ref >= 1e9) return v.toExponential(1);
        var u = ref >= 1e6 ? 1e6 : ref >= 1e4 ? 1e3 : 1, sfx = u === 1e6 ? 'M' : u === 1e3 ? 'k' : '';
        var q = v / u;
        return (u > 1 && q < 100 && q !== Math.round(q) ? q.toFixed(1) : String(Math.round(q))) + sfx;
      }
      var vs = ser.map(function (p) { return p[1]; });
      var S = yScale(pt, pb, vs);
      var tmax = ser[ser.length - 1][0];
      function px(t) { return pl + (pr - pl) * t / tmax; }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pl, pt); ctx.lineTo(pl, pb); ctx.lineTo(pr, pb); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      var ticks = [0, S.hi / 4, S.hi / 2, 3 * S.hi / 4, S.hi], d;
      if (S.log) {                               /* 자릿수 범위에 맞춰 10의 거듭제곱 눈금을 만든다 */
        ticks = [];
        var d0 = Math.ceil(Math.log10(S.lo)), d1 = Math.floor(Math.log10(S.hi));
        var st = Math.max(1, Math.ceil((d1 - d0 + 1) / 7));
        for (d = d0; d <= d1; d += st) ticks.push(Math.pow(10, d));
      }
      ticks.forEach(function (v) {
        if (S.log && (v < S.lo || v > S.hi)) return;
        var yy = S.f(v);
        if (yy < pt - 1 || yy > pb + 1) return;
        ctx.fillText(fmt(v, S.hi, S.log), pl - 5, yy + 4);
      });
      ctx.textAlign = 'center';
      var nt = 5;
      for (var i = 0; i <= nt; i++) {
        var tv = tmax * i / nt;
        ctx.fillText(tv.toFixed(0), px(tv), pb + 15);
      }
      ctx.fillText(par.m === 2 ? '세대' : '시간 (년)', (pl + pr) / 2, Y + H - 4);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.5; ctx.setLineDash([7, 5]);
      ctx.beginPath(); ctx.moveTo(pl, S.f(par.K)); ctx.lineTo(pr, S.f(par.K)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('K', pl + 4, S.f(par.K) - 4);
      var cut = Math.max(1, Math.round(ser.length * tShow));
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.1; ctx.beginPath();
      for (i = 0; i < cut; i++) {
        var p = ser[i];
        if (i === 0) ctx.moveTo(px(p[0]), S.f(p[1])); else ctx.lineTo(px(p[0]), S.f(p[1]));
      }
      ctx.stroke();
      if (par.m === 2 && cut < 200) {
        for (i = 0; i < cut; i++) {
          ctx.fillStyle = T.figBlue;
          ctx.beginPath(); ctx.arc(px(ser[i][0]), S.f(ser[i][1]), 2.1, 0, 6.2832); ctx.fill();
        }
      }
    }
    function drawPhase(T, X, Y, W, H) {
      var title = par.m === 2 ? '거미집 그림 (N 다음 해 대 N 올해)'
        : (par.m === 1 && par.tau > 0 ? '위상 고리 (N 지금 대 N 과거)' : '증가 속도 대 개체 수');
      panel(T, X, Y, W, H, title);
      var pl = X + 40, pr = X + W - 12, pt = Y + 24, pb = Y + H - 24;
      var i;
      if (par.m === 2) {
        var hi = Math.max(par.K * 2.2, par.N0 * 1.1);
        var fx = function (v) { return pl + (pr - pl) * Math.min(v, hi) / hi; };
        var fy = function (v) { return pb - (pb - pt) * Math.min(v, hi) / hi; };
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pl, pt); ctx.lineTo(pl, pb); ctx.lineTo(pr, pb); ctx.stroke();
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(fx(0), fy(0)); ctx.lineTo(fx(hi), fy(hi)); ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2.1; ctx.beginPath();
        for (i = 0; i <= 200; i++) {
          var x = hi * i / 200, y = x * Math.exp(par.r * (1 - x / par.K));
          if (i === 0) ctx.moveTo(fx(x), fy(y)); else ctx.lineTo(fx(x), fy(Math.min(y, hi * 1.2)));
        }
        ctx.stroke();
        var cut = Math.max(2, Math.round(disc.length * tShow));
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.beginPath();
        var nx = disc[0][1];
        ctx.moveTo(fx(nx), fy(0));
        for (i = 1; i < Math.min(cut, 42); i++) {
          var ny = disc[i][1];
          ctx.lineTo(fx(nx), fy(ny)); ctx.lineTo(fx(ny), fy(ny));
          nx = ny;
        }
        ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('올해 N', (pl + pr) / 2, Y + H - 6);
        ctx.textAlign = 'right'; ctx.fillText('0', pl - 4, pb + 4);
        ctx.fillText(Math.round(hi) + '', pl - 4, pt + 6);
      } else if (par.m === 1 && par.tau > 0) {
        var nd = Math.round(par.tau / (TC / (ser.length - 1)));
        var pts = [];
        for (i = nd; i < ser.length; i++) pts.push([ser[i - nd][1], ser[i][1]]);
        var mx = 1;
        pts.forEach(function (p) { mx = Math.max(mx, p[0], p[1]); });
        mx *= 1.08;
        var gx = function (v) { return pl + (pr - pl) * v / mx; };
        var gy = function (v) { return pb - (pb - pt) * v / mx; };
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pl, pt); ctx.lineTo(pl, pb); ctx.lineTo(pr, pb); ctx.stroke();
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.0; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(gx(0), gy(0)); ctx.lineTo(gx(mx), gy(mx)); ctx.stroke();
        ctx.setLineDash([]);
        var cut2 = Math.max(2, Math.round(pts.length * tShow));
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.8; ctx.beginPath();
        for (i = 0; i < cut2; i++) {
          if (i === 0) ctx.moveTo(gx(pts[i][0]), gy(pts[i][1]));
          else ctx.lineTo(gx(pts[i][0]), gy(pts[i][1]));
        }
        ctx.stroke();
        ctx.fillStyle = T.figRed;
        ctx.beginPath(); ctx.arc(gx(par.K), gy(par.K), 4, 0, 6.2832); ctx.fill();
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('τ 년 전의 N', (pl + pr) / 2, Y + H - 6);
      } else {
        var hiN = par.K * 1.3;
        var hx = function (v) { return pl + (pr - pl) * v / hiN; };
        var top = par.r * par.K / 4 * 1.25 + 1e-9;
        var hy = function (v) { return pb - (pb - pt) * v / top; };
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pl, pt); ctx.lineTo(pl, pb); ctx.lineTo(pr, pb); ctx.stroke();
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2.1; ctx.beginPath();
        for (i = 0; i <= 200; i++) {
          var xx = hiN * i / 200, yy = par.r * xx * (1 - xx / par.K);
          if (i === 0) ctx.moveTo(hx(xx), hy(Math.max(yy, 0))); else ctx.lineTo(hx(xx), hy(Math.max(yy, 0)));
        }
        ctx.stroke();
        ctx.fillStyle = T.figRed;
        ctx.beginPath(); ctx.arc(hx(par.K), hy(0), 4, 0, 6.2832); ctx.fill();
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('개체 수 N', (pl + pr) / 2, Y + H - 6);
        ctx.textAlign = 'left';
        ctx.fillText('dN/dt', pl + 4, pt + 10);
      }
    }
    function drawRuler(T, X, Y, W, H) {
      ctx.fillStyle = T.figPanel; ctx.fillRect(X, Y, W, H);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(X + 0.5, Y + 0.5, W - 1, H - 1);
      var pl = X + 54, pr = X + W - 16, cy = Y + H - 16;
      var marks, maxv, cur, label;
      if (par.m === 1) {
        maxv = 6; cur = Math.min(par.r * par.tau, maxv);
        marks = [[1 / Math.E, '1/e'], [Math.PI / 2, 'π/2']];
        label = 'rτ';
      } else {
        maxv = 3; cur = Math.min(par.r, maxv);
        marks = par.m === 2 ? [[1, '1'], [2, '2'], [2.526, '2.53'], [2.692, '2.69']] : [];
        label = 'r';
      }
      function fx(v) { return pl + (pr - pl) * v / maxv; }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(pl, cy); ctx.lineTo(pr, cy); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText(label, pl - 8, cy + 4);
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillStyle = T.figMuted;
      ctx.fillText('0', pl, cy + 15);
      ctx.fillText(String(maxv), pr, cy + 15);
      marks.forEach(function (m) {
        ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(fx(m[0]), cy - 9); ctx.lineTo(fx(m[0]), cy + 7); ctx.stroke();
        ctx.fillStyle = T.figAmber; ctx.font = '600 11px ' + T.fontBody;
        ctx.fillText(m[1], fx(m[0]), cy - 13);
      });
      if (par.m === 0) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody;
        ctx.fillText('연속 모형에는 문턱이 없다 — 어떤 r 에서도 K 로 단조 수렴한다.', pl + 6, cy - 14);
      }
      ctx.fillStyle = T.figBlue;
      ctx.beginPath();
      ctx.moveTo(fx(cur), cy - 6); ctx.lineTo(fx(cur) - 6, cy - 18); ctx.lineTo(fx(cur) + 6, cy - 18);
      ctx.closePath(); ctx.fill();
    }

    var acc = 0;
    var loop = api.loop(function (dt) {
      acc += dt;
      tShow = Math.min(1, tShow + dt * 0.42);
      if (acc > 0.05) { acc = 0; draw(); }
      if (tShow >= 1) { loop.pause(); bPlay.textContent = '재생'; draw(); }
    });
    loop.pause();

    api.onResize(draw);
    api.onTheme(draw);
    tShow = 1;
    syncUI();
    rebuild();
  },
});
