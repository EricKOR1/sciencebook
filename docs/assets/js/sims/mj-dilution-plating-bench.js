/* micro-1 ⑧ 생균 수 측정 Ⅰ: 연속 희석 → 펴 바르기 → 집락 계수를 모의로 되풀이해, 추정값의 분포와 오차 예산(푸아송·희석·바른 부피·뭉침)과 겹침의 체계 오차를 본다 */
Sims.register('mj-dilution-plating-bench', {
  title: '연속 희석·평판 계수 실험대 — 추정값은 얼마나 흔들리고, 어디로 치우치나',
  caption: '참 농도와 희석 방식, 피펫 오차, 바른 부피, 덩어리 크기, 집락 반지름을 정한 뒤 ‘한 번 실험’ 또는 ‘1000번 되풀이’를 눌러 보자. 위는 희석관마다의 평판(초록 테 = 셀 수 있는 범위 30~300), 왼쪽 아래는 추정 농도의 분포(로그 축)와 참값, 오른쪽 아래는 디딤돌 3 의 식으로 계산한 오차 예산이다. ' +
    '추정값은 셀 수 있는 범위 안 평판의 집락 수 합 ÷ 실제로 바른 원액 부피의 합(최대 가능도)이며, 범위 안 평판이 없으면 30 미만 평판으로 계산한다. 피펫 오차는 희석 한 단계의 배수에, 바른 부피 오차는 3 % 로 고정해 평판마다 따로 넣었다. ' +
    '세포는 평균 크기 m 인 덩어리(기하 분포)로 들어가 덩어리 하나가 집락 하나가 되며, 평판(안지름 85 mm)에 무작위로 놓인 집락 가운데 중심 거리가 r 보다 가까워 크게 겹친 것은 하나로 센다(맞닿기만 한 것은 따로 센다고 보았다). 집락이 3000 개를 넘는 평판은 셀 수 없음으로 둔다.',
  init: function (api) {
    var ID = 'mj-dilution-plating-bench';
    var PLATE_R = 42.5, VOL_ERR = 0.03, TNTC = 3000;
    var st = { logN: 8.6, scheme: 'ten', pip: 0.02, vol: 0.1, plates: 2, clump: 1, rcol: 1.0, over: false };
    var hist = [], cur = null, busy = false;

    // ── 난수(처음 화면이 늘 같도록 씨앗을 둔다) ──
    var seed = 20261222;
    function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    function gauss() { var u = 1 - rnd(), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    function poisson(lam) {
      if (lam <= 0) return 0;
      if (lam < 40) { var L = Math.exp(-lam), k = 0, p = 1; do { k++; p *= rnd(); } while (p > L); return k - 1; }
      return Math.max(0, Math.round(lam + Math.sqrt(lam) * gauss()));
    }

    // ── 희석 설계 ──
    function design() {
      // steps: 단계 배수, tubes: 평판을 만드는 희석관의 지수와 그 관까지의 단계 수
      if (st.scheme === 'ten') return { steps: [10, 10, 10, 10, 10, 10, 10, 10], tubes: [[4, 4], [5, 5], [6, 6], [7, 7], [8, 8]] };
      return { steps: [100, 100, 100, 10, 10], tubes: [[4, 2], [6, 3], [7, 4], [8, 5]] };
    }

    // ── 겹친 집락 합치기(격자 + 합집합 찾기) ──
    function merged(pos, r) {
      var n = pos.length / 2; if (n === 0) return 0;
      var par = new Int32Array(n); for (var i = 0; i < n; i++) par[i] = i;
      function fd(a) { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; }
      var cs = r, d2 = cs * cs, grid = new Map();
      for (i = 0; i < n; i++) {
        var gx = Math.floor((pos[2 * i] + PLATE_R) / cs), gy = Math.floor((pos[2 * i + 1] + PLATE_R) / cs);
        for (var ax = -1; ax <= 1; ax++) for (var ay = -1; ay <= 1; ay++) {
          var lst = grid.get((gx + ax) * 4096 + gy + ay); if (!lst) continue;
          for (var k = 0; k < lst.length; k++) {
            var j = lst[k], dx = pos[2 * i] - pos[2 * j], dy = pos[2 * i + 1] - pos[2 * j + 1];
            if (dx * dx + dy * dy < d2) { var a = fd(i), b = fd(j); if (a !== b) par[a] = b; }
          }
        }
        var key = gx * 4096 + gy, L = grid.get(key); if (!L) grid.set(key, L = []); L.push(i);
      }
      var c = 0; for (i = 0; i < n; i++) if (fd(i) === i) c++;
      return c;
    }
    function place(n, r) {
      var pos = new Float64Array(2 * n), R = PLATE_R - r;
      for (var i = 0; i < n; i++) { var rr = R * Math.sqrt(rnd()), a = 2 * Math.PI * rnd(); pos[2 * i] = rr * Math.cos(a); pos[2 * i + 1] = rr * Math.sin(a); }
      return pos;
    }

    // ── 실험 한 번 ──
    function experiment(keepPos) {
      var D = design(), N = Math.pow(10, st.logN), units = N / st.clump;
      var err = D.steps.map(function () { return 1 + st.pip * gauss(); });
      var out = [];
      D.tubes.forEach(function (tb) {
        var fac = 1;
        for (var j = 0; j < tb[1]; j++) fac *= err[j] / D.steps[j];
        for (var p = 0; p < st.plates; p++) {
          var lam = units * fac * st.vol * (1 + VOL_ERR * gauss());
          var n = poisson(lam), pl = { e: tb[0], n: n, tntc: n > TNTC };
          if (!pl.tntc) { var pos = place(n, st.rcol); pl.count = merged(pos, st.rcol); if (keepPos) pl.pos = pos; }
          out.push(pl);
        }
      });
      return { plates: out, est: estimate(out) };
    }
    function estimate(pl) {
      function sel(f) { return pl.filter(function (q) { return !q.tntc && f(q.count); }); }
      var use = sel(function (c) { return c >= 30 && c <= 300; }), tag = '범위 안';
      if (st.over) use = use.concat(sel(function (c) { return c > 300; }));
      if (!use.length) { use = sel(function (c) { return c > 0 && c < 30; }); tag = '30 미만으로 계산'; }
      if (!use.length) return null;
      var sc = 0, sv = 0;
      use.forEach(function (q) { sc += q.count; sv += st.vol * Math.pow(10, -q.e); q.used = true; });
      return { v: sc / sv, sum: sc, tag: tag, n: use.length };
    }

    // ── 오차 예산(디딤돌 3 의 식) ──
    function budget() {
      var D = design(), units = Math.pow(10, st.logN) / st.clump;
      var mu = D.tubes.map(function (tb) { return units * Math.pow(10, -tb[0]) * st.vol; });
      var use = mu.map(function (m) { return m >= 30 && (st.over ? m <= TNTC : m <= 300); });
      if (!use.some(Boolean)) use = mu.map(function (m) { return m >= 0.5 && m < 30; });
      var tot = 0; mu.forEach(function (m, i) { if (use[i]) tot += m; });
      if (tot <= 0) return null;
      var W = mu.map(function (m, i) { return use[i] ? m / tot : 0; });
      var vp = 1 / (st.plates * tot), vv = 0, vd = 0;
      W.forEach(function (w) { vv += VOL_ERR * VOL_ERR * w * w / st.plates; });
      for (var j = 0; j < D.steps.length; j++) {
        var c = 0; D.tubes.forEach(function (tb, i) { if (tb[1] > j) c += W[i]; });
        vd += st.pip * st.pip * c * c;
      }
      return { pois: Math.sqrt(vp), dil: Math.sqrt(vd), vol: Math.sqrt(vv), tot: Math.sqrt(vp + vv + vd), clump: 1 - 1 / st.clump };
    }

    // ── 화면 ──
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.8 : 0.9; }, label: '희석관별 평판, 추정 농도의 분포, 오차 예산' });
    var ctx = cv.ctx;
    var rEst = api.readout('이번 추정값 ');
    var rRep = api.readout('되풀이 ');
    var rCV = api.readout('추정값의 CV(모의 / 식) ');
    var rBias = api.readout('중앙값 ÷ 참 세포 농도 ');

    function sci(v) {
      if (!isFinite(v) || v <= 0) return '–';
      var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
      if (m >= 9.95) { m /= 10; e++; }
      return m.toFixed(2) + '×10' + sup(e);
    }
    function sup(e) { var s = '⁰¹²³⁴⁵⁶⁷⁸⁹', o = ''; String(e).split('').forEach(function (c) { o += c === '-' ? '⁻' : s[+c]; }); return o; }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody; ctx.textBaseline = 'alphabetic';
      var D = design(), ncol = D.tubes.length, P = st.plates;
      // 평판 영역
      var top = 8, maxH = narrow ? h * 0.36 : h * 0.43;
      var colW = w / ncol, cell = Math.min(colW * 0.86, (maxH - 36 - 20 * P) / P);
      var rad = cell / 2, pH = 36 + P * (cell + 20);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      D.tubes.forEach(function (tb, ci) {
        var cx = colW * (ci + 0.5);
        ctx.font = 'bold 13px ' + T.fontBody; ctx.fillStyle = T.figInk;
        ctx.fillText('10' + sup(-tb[0]), cx, top + 12);
        ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
        ctx.fillText(tb[1] + '단계', cx, top + 26);
        for (var p = 0; p < P; p++) {
          var cy = top + 34 + rad + p * (cell + 20);
          var pl = cur ? cur.plates[ci * P + p] : null;
          ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 2 * Math.PI); ctx.fillStyle = T.figPaper; ctx.fill();
          var inr = pl && !pl.tntc && pl.count >= 30 && pl.count <= 300;
          ctx.lineWidth = inr ? 3 : 1.2; ctx.strokeStyle = inr ? T.figGreen : T.figLine; ctx.stroke();
          if (!pl) continue;
          var k = rad / PLATE_R;
          if (pl.tntc) {
            ctx.beginPath(); ctx.arc(cx, cy, rad - 2, 0, 2 * Math.PI); ctx.fillStyle = T.figAmber; ctx.globalAlpha = 0.55; ctx.fill(); ctx.globalAlpha = 1;
          } else if (pl.pos) {
            ctx.fillStyle = T.figAmber; ctx.globalAlpha = 0.85;
            var rr = Math.max(0.7, st.rcol * k);
            for (var i = 0; i < pl.n; i++) { ctx.beginPath(); ctx.arc(cx + pl.pos[2 * i] * k, cy + pl.pos[2 * i + 1] * k, rr, 0, 2 * Math.PI); ctx.fill(); }
            ctx.globalAlpha = 1;
          }
          ctx.font = '12px ' + T.fontBody; ctx.fillStyle = pl.used ? T.figGreen : T.figMuted;
          ctx.fillText(pl.tntc ? '셀 수 없음' : String(pl.count), cx, cy + rad + 14);
        }
      });
      // 아래 영역
      var y0 = pH + 20;
      var hx, hy, hw, hh, bx, by, bw, bh;
      if (narrow) { hx = 16; hy = y0 + 18; hw = w - 32; hh = (h - y0) * 0.42; bx = 96; by = hy + hh + 64; bw = w - 110; bh = h - by - 12; }
      else { hx = 50; hy = y0 + 18; hw = w * 0.56 - 60; hh = h - hy - 46; bx = w * 0.56 + 92; by = hy; bw = w - bx - 14; bh = hh; }
      drawHist(T, hx, hy, hw, hh);
      drawBudget(T, bx, by, bw, bh);
    }

    function drawHist(T, x, y, W, H) {
      var lt = st.logN, lo = lt - 0.9, hi = lt + 0.5, nb = 70;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x, y, W, H);
      ctx.fillStyle = T.figInk; ctx.font = 'bold 13px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('추정 농도의 분포 (되풀이 ' + hist.length + '회)', x, y - 6);
      var cnt = new Array(nb).fill(0), mx = 1;
      hist.forEach(function (v) { var b = Math.floor((Math.log10(v) - lo) / (hi - lo) * nb); b = Math.max(0, Math.min(nb - 1, b)); cnt[b]++; });
      cnt.forEach(function (c) { if (c > mx) mx = c; });
      ctx.fillStyle = T.figBlue; ctx.globalAlpha = 0.7;
      cnt.forEach(function (c, i) { if (!c) return; var bh = c / mx * (H - 8); ctx.fillRect(x + i * W / nb + 0.5, y + H - bh, W / nb - 1, bh); });
      ctx.globalAlpha = 1;
      function X(l) { return x + (l - lo) / (hi - lo) * W; }
      // 눈금: 참값 기준 배수
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted;
      [0.25, 0.5, 1, 2].forEach(function (r) {
        var xx = X(lt + Math.log10(r)); ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(xx, y + H); ctx.lineTo(xx, y + H + 4); ctx.stroke();
        ctx.fillText('×' + r, xx, y + H + 16);
      });
      ctx.fillText('참 세포 농도에 대한 배수 (로그 축)', x + W / 2, y + H + 32);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(lt), y); ctx.lineTo(X(lt), y + H); ctx.stroke();
      ctx.fillStyle = T.figRed; ctx.textAlign = 'left'; ctx.fillText('참 세포 농도', X(lt) + 4, y + 13);
      if (st.clump > 1) {
        var xc = X(lt - Math.log10(st.clump));
        ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figAmber; ctx.beginPath(); ctx.moveTo(xc, y); ctx.lineTo(xc, y + H); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figAmber; ctx.textAlign = 'right'; ctx.fillText('참 CFU', xc - 4, y + 13);
      }
      if (!hist.length) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText('‘한 번 실험’ 또는 ‘1000번 되풀이’를 누르면 쌓인다', x + W / 2, y + H / 2); }
    }

    function drawBudget(T, x, y, W, H) {
      var b = budget();
      ctx.fillStyle = T.figInk; ctx.font = 'bold 13px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('오차 예산 (식)', x - 82, y - 6);
      if (!b) { ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.fillText('셀 평판이 없다', x - 82, y + 20); return; }
      var rows = [['푸아송', b.pois, T.figBlue], ['희석', b.dil, T.figTeal], ['바른 부피', b.vol, T.figViolet], ['합계', b.tot, T.figInk], ['뭉침 치우침', b.clump, T.figRed]];
      var mx = Math.max(0.12, b.tot * 1.15, b.clump * 1.05), rh = Math.min(30, H / rows.length);
      rows.forEach(function (r, i) {
        var yy = y + 6 + i * rh, bw = r[1] / mx * (W - 46);
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'right';
        ctx.fillText(r[0], x - 6, yy + rh * 0.55);
        ctx.fillStyle = r[2]; ctx.globalAlpha = i === 4 ? 0.45 : 0.8; ctx.fillRect(x, yy + rh * 0.15, bw, rh * 0.55); ctx.globalAlpha = 1;
        ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
        ctx.fillText((r[1] * 100).toFixed(1) + ' %' + (i === 4 ? ' 낮게' : ''), x + bw + 4, yy + rh * 0.55);
      });
    }

    function stats() {
      var N = Math.pow(10, st.logN), b = budget();
      rRep.set(hist.length + '회');
      if (hist.length < 2) { rCV.set('– / ' + (b ? (b.tot * 100).toFixed(1) + ' %' : '–')); rBias.set('–'); return; }
      var s = hist.slice().sort(function (a, c) { return a - c; }), m = 0, v = 0;
      s.forEach(function (x) { m += x; }); m /= s.length;
      s.forEach(function (x) { v += (x - m) * (x - m); }); v /= (s.length - 1);
      rCV.set((Math.sqrt(v) / m * 100).toFixed(1) + ' % / ' + (b ? (b.tot * 100).toFixed(1) + ' %' : '–'));
      rBias.set((s[Math.floor(s.length / 2)] / N).toFixed(3));
    }
    function showCur() {
      if (!cur.est) rEst.set('셀 평판 없음');
      else rEst.set(sci(cur.est.v) + ' CFU/mL (' + cur.est.tag + ', 평판 ' + cur.est.n + '장, 집락 ' + cur.est.sum + ')');
    }
    function fresh() { hist = []; cur = experiment(true); showCur(); stats(); draw(); }
    function once() { cur = experiment(true); if (cur.est) hist.push(cur.est.v); showCur(); stats(); draw(); }
    function many() {
      if (busy) return; busy = true;
      var left = 1000;
      function chunk() {
        var k = api.reduced ? left : Math.min(50, left);
        for (var i = 0; i < k; i++) { var r = experiment(false); if (r.est) hist.push(r.est.v); }
        left -= k; stats(); draw();
        if (left > 0) requestAnimationFrame(chunk); else { cur = experiment(true); showCur(); busy = false; draw(); }
      }
      chunk();
    }

    // ── 조작 ──
    api.slider({ id: ID + '-n', label: '참 농도 (CFU/mL)', min: 7, max: 10, step: 0.05, value: st.logN,
      format: function (v) { return sci(Math.pow(10, v)); }, onInput: function (v) { st.logN = v; fresh(); } });
    api.slider({ id: ID + '-pip', label: '단계당 피펫 오차', min: 0, max: 5, step: 0.5, value: st.pip * 100,
      format: function (v) { return v.toFixed(1) + ' %'; }, onInput: function (v) { st.pip = v / 100; fresh(); } });
    api.slider({ id: ID + '-vol', label: '바른 부피', min: 0, max: 4, step: 1, value: 1,
      format: function (v) { return [0.05, 0.1, 0.2, 0.5, 1.0][v] + ' mL'; }, onInput: function (v) { st.vol = [0.05, 0.1, 0.2, 0.5, 1.0][v]; fresh(); } });
    api.slider({ id: ID + '-pl', label: '희석마다 평판 수', min: 1, max: 3, step: 1, value: st.plates,
      format: function (v) { return v + '장'; }, onInput: function (v) { st.plates = v; fresh(); } });
    api.slider({ id: ID + '-cl', label: '덩어리 평균 크기 m', min: 1, max: 4, step: 0.5, value: st.clump,
      format: function (v) { return v.toFixed(1) + ' 세포'; }, onInput: function (v) { st.clump = v; fresh(); } });
    api.slider({ id: ID + '-r', label: '집락 반지름 r', min: 0.5, max: 2, step: 0.1, value: st.rcol,
      format: function (v) { return v.toFixed(1) + ' mm'; }, onInput: function (v) { st.rcol = v; fresh(); } });
    var g = api.group();
    api.button('희석: 10배씩', function (b) { st.scheme = 'ten'; b.setAttribute('aria-pressed', 'true'); b2.setAttribute('aria-pressed', 'false'); fresh(); }, { toggle: true, pressed: true, parent: g });
    var b2 = api.button('희석: 100배 먼저', function (b) { st.scheme = 'hund'; b.setAttribute('aria-pressed', 'true'); g.firstChild.setAttribute('aria-pressed', 'false'); fresh(); }, { toggle: true, pressed: false, parent: g });
    api.button('300 넘는 평판도 합치기', function (b) { st.over = !st.over; b.setAttribute('aria-pressed', String(st.over)); fresh(); }, { toggle: true, pressed: false, parent: g });
    var g2 = api.group();
    api.button('한 번 실험', once, { primary: true, parent: g2 });
    api.button('1000번 되풀이', many, { parent: g2 });
    api.button('기록 지우기', function () { hist = []; stats(); draw(); }, { parent: g2 });

    api.onResize(draw);
    fresh();
  },
});
