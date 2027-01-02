/* micro-5 ⑥ 플라크 검정 실험대: 감염 단위를 세는 검정에서 흡착 시간·입자 대 PFU 비·플라크 겹침이 역가 추정에 어떻게 들어오는지 본다 */
Sims.register('mj-plaque-assay-bench', {
  title: '플라크 검정 실험대 — 감염 단위를 세는 일의 정밀도와 치우침',
  caption: '원액 역가와 희석 설계, 접종 부피, 접시 수, 흡착 시간, 입자 대 PFU 비, 피펫 오차를 정하고 ‘한 번 실험’을 눌러 보자. 접시에는 플라크가 푸아송으로 흩어지고, 중심 거리가 플라크 지름보다 가까운 것은 하나로 세어진다(겹침 손실). ' +
    '‘100번 되풀이’를 누르면 추정 역가의 분포가 쌓인다. 분포의 폭을 읽기 값에 적힌 1/√n 과 견주어 보자(겹침 손실과 흡착 효율 때문에 분포의 중심은 참 역가보다 조금 왼쪽에 선다). 적게 센 접시를 고르거나 희석 단계를 늘릴수록 분포가 넓어진다. ' +
    '세포가 아니라 감염 단위를 센다는 점이 평판 계수와 다르다. 모형의 단순화: 흡착 효율은 ε = 1 − e^(−t/τ), τ = 2.0 분이라는 간단한 모형으로 두었고(흡착이 짧으면 역가가 낮게 추정된다), 입자 대 PFU 비는 ‘보이는 입자 수’를 함께 보여 줄 뿐 플라크 수에는 영향을 주지 않는다. 접시 안지름은 85 mm, 플라크 반지름은 0.75 mm 로 두었다.',
  init: function (api) {
    var ID = 'mj-plaque-assay-bench';
    var PLATE_R = 42.5, PLQ_R = 0.75, TAU = 2.0, TNTC = 2000;
    var st = { logT: 8.0, fold: 10, steps: 5, vol: 0.10, plates: 2, ratio: 20, ta: 5, pip: 0.02 };
    var hist = [], cur = null, busy = false;

    var seed = 20261222;
    function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    function gauss() { var u = 1 - rnd(), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    function poisson(lam) {
      if (lam <= 0) return 0;
      if (lam < 40) { var L = Math.exp(-lam), k = 0, p = 1; do { k++; p *= rnd(); } while (p > L); return k - 1; }
      return Math.max(0, Math.round(lam + Math.sqrt(lam) * gauss()));
    }
    function dilution() { return Math.pow(st.fold, -st.steps); }
    function eff() { return 1 - Math.exp(-st.ta / TAU); }

    // 겹친 플라크 합치기
    function merged(pos) {
      var n = pos.length / 2; if (n === 0) return 0;
      var par = new Int32Array(n); for (var i = 0; i < n; i++) par[i] = i;
      function fd(a) { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; }
      var cs = 2 * PLQ_R, d2 = cs * cs, grid = new Map();
      for (i = 0; i < n; i++) {
        var gx = Math.floor((pos[2 * i] + PLATE_R) / cs), gy = Math.floor((pos[2 * i + 1] + PLATE_R) / cs);
        for (var ax = -1; ax <= 1; ax++) for (var ay = -1; ay <= 1; ay++) {
          var lst = grid.get((gx + ax) * 4096 + gy + ay); if (!lst) continue;
          for (var q = 0; q < lst.length; q++) {
            var j = lst[q], dx = pos[2 * i] - pos[2 * j], dy = pos[2 * i + 1] - pos[2 * j + 1];
            if (dx * dx + dy * dy < d2) { var a = fd(i), b = fd(j); if (a !== b) par[a] = b; }
          }
        }
        var key = gx * 4096 + gy, Lst = grid.get(key); if (!Lst) grid.set(key, Lst = []); Lst.push(i);
      }
      var c = 0; for (i = 0; i < n; i++) if (fd(i) === i) c++;
      return c;
    }
    function place(n) {
      var pos = new Float64Array(2 * n), R = PLATE_R - PLQ_R;
      for (var i = 0; i < n; i++) { var r = R * Math.sqrt(rnd()), a = 2 * Math.PI * rnd(); pos[2 * i] = r * Math.cos(a); pos[2 * i + 1] = r * Math.sin(a); }
      return pos;
    }
    function experiment(keep) {
      var titer = Math.pow(10, st.logT), fac = 1;
      for (var s = 0; s < st.steps; s++) fac *= (1 + st.pip * gauss()) / st.fold;
      var plates = [], sumCount = 0, sumTrue = 0;
      for (var p = 0; p < st.plates; p++) {
        var lam = titer * fac * st.vol * eff();
        var n = poisson(lam), tntc = n > TNTC, cnt = 0, pos = null;
        if (!tntc) { pos = place(n); cnt = merged(pos); }
        plates.push({ n: n, count: cnt, tntc: tntc, pos: keep ? pos : null });
        if (!tntc) { sumCount += cnt; sumTrue += n; }
      }
      var est = null;
      if (sumCount > 0) est = sumCount / (st.plates * st.vol * dilution());
      return { plates: plates, est: est, sumCount: sumCount, lost: sumTrue - sumCount, titer: titer };
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.72; }, label: '접시 위의 플라크, 추정 역가와 95 % 구간, 되풀이한 추정값의 분포' });
    var ctx = cv.ctx;
    var rEst = api.readout('이번 추정 역가 ');
    var rLost = api.readout('겹침 손실 ');
    var rPart = api.readout('입자 농도 (보이는 입자) ');
    var rRep = api.readout('되풀이 ');

    function sup(e) { var s = '⁰¹²³⁴⁵⁶⁷⁸⁹', o = ''; String(e).split('').forEach(function (c) { o += c === '-' ? '⁻' : s[+c]; }); return o; }
    function sci(v, nd) {
      if (!isFinite(v) || v <= 0) return '–';
      var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
      if (m >= 9.95) { m /= 10; e++; }
      return m.toFixed(nd === undefined ? 2 : nd) + '×10' + sup(e);
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'alphabetic';
      // 접시
      var top = 20, np = st.plates;
      var colW = Math.min(w / np, narrow ? w / 2 : 180);
      var rad = Math.min(colW * 0.42, (narrow ? h * 0.22 : h * 0.3));
      var offx = (w - colW * np) / 2;
      ctx.textAlign = 'center'; ctx.font = 'bold 13px ' + T.fontBody; ctx.fillStyle = T.figInk;
      ctx.fillText('희석 ' + st.fold + '배 × ' + st.steps + '단계 = 10' + sup(Math.round(Math.log10(dilution()))) + ' · 접종 ' + st.vol.toFixed(2) + ' mL', w / 2, top - 4);
      for (var p = 0; p < np; p++) {
        var cx = offx + colW * (p + 0.5), cy = top + 14 + rad;
        var pl = cur ? cur.plates[p] : null;
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 2 * Math.PI); ctx.fillStyle = T.figSoftAmber || T.figPaper; ctx.fill();
        ctx.lineWidth = 1.4; ctx.strokeStyle = T.figLine; ctx.stroke();
        if (pl) {
          var k = rad / PLATE_R;
          if (pl.tntc) {
            ctx.beginPath(); ctx.arc(cx, cy, rad - 2, 0, 2 * Math.PI); ctx.fillStyle = T.figPanel; ctx.fill();
          } else if (pl.pos) {
            ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figMuted; ctx.lineWidth = 0.6;
            var rr = Math.max(1.1, PLQ_R * k);
            for (var i = 0; i < pl.n; i++) {
              ctx.beginPath(); ctx.arc(cx + pl.pos[2 * i] * k, cy + pl.pos[2 * i + 1] * k, rr, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
            }
          }
          ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
          ctx.fillText(pl.tntc ? '셀 수 없음' : (pl.count + '개'), cx, cy + rad + 16);
          if (!pl.tntc && pl.n > pl.count) {
            ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody;
            ctx.fillText('겹침 손실 ' + (pl.n - pl.count), cx, cy + rad + 32);
          }
        }
      }
      var y0 = top + 14 + 2 * rad + 62;
      // 막대: 추정 역가와 95 % 구간
      var bx = narrow ? 20 : 60, bw = w - bx - 20, bh = 54;
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = 'bold 13px ' + T.fontBody;
      ctx.fillText('추정 역가와 95 % 구간 (참값과 비교)', bx, y0 - 6);
      var lo = st.logT - 1.0, hi = st.logT + 0.6;
      function X(l) { return bx + (Math.max(lo, Math.min(hi, l)) - lo) / (hi - lo) * bw; }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(bx, y0, bw, bh);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(X(st.logT), y0); ctx.lineTo(X(st.logT), y0 + bh); ctx.stroke();
      ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('참 역가', X(st.logT) + 4, y0 + 12);
      if (cur && cur.est) {
        var n = cur.sumCount, half = 1.96 * Math.sqrt(n) / n;
        var l0 = Math.log10(cur.est * Math.max(0.05, 1 - half)), l1 = Math.log10(cur.est * (1 + half));
        ctx.fillStyle = T.figBlue; ctx.globalAlpha = 0.5;
        ctx.fillRect(X(l0), y0 + 22, Math.max(2, X(l1) - X(l0)), 18); ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(X(Math.log10(cur.est)), y0 + 18); ctx.lineTo(X(Math.log10(cur.est)), y0 + 44); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText(sci(cur.est) + ' PFU/mL', X(Math.log10(cur.est)), y0 + bh + 15);
      }
      // 분포
      var hy = y0 + bh + 44, hh = h - hy - 34;
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = 'bold 13px ' + T.fontBody;
      ctx.fillText('추정 역가의 분포 (되풀이 ' + hist.length + '회)', bx, hy - 6);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(bx, hy, bw, hh);
      var nb = 60, cnt = new Array(nb).fill(0), mx = 1;
      hist.forEach(function (v) { var b = Math.floor((Math.log10(v) - lo) / (hi - lo) * nb); b = Math.max(0, Math.min(nb - 1, b)); cnt[b]++; });
      cnt.forEach(function (c) { if (c > mx) mx = c; });
      ctx.fillStyle = T.figBlue; ctx.globalAlpha = 0.7;
      cnt.forEach(function (c, i) { if (!c) return; var bb = c / mx * (hh - 6); ctx.fillRect(bx + i * bw / nb + 0.5, hy + hh - bb, bw / nb - 1, bb); });
      ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(X(st.logT), hy); ctx.lineTo(X(st.logT), hy + hh); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      [0.25, 0.5, 1, 2].forEach(function (r) {
        var xx = X(st.logT + Math.log10(r));
        ctx.fillText('×' + r, xx, hy + hh + 14);
      });
      ctx.fillText('참 역가에 대한 배수 (로그 축)', bx + bw / 2, hy + hh + 30);
      if (!hist.length) {
        ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody;
        ctx.fillText('‘한 번 실험’ 또는 ‘100번 되풀이’를 누르면 쌓인다', bx + bw / 2, hy + hh / 2);
      }
    }

    function stats() {
      rRep.set(hist.length + '회');
      var n = cur && cur.sumCount ? cur.sumCount : 0;
      rPart.set(sci(Math.pow(10, st.logT) * st.ratio) + ' 입자/mL (비 ' + st.ratio + ')');
      if (cur) {
        rLost.set(cur.lost + '개' + (n ? ' (센 수 ' + n + ', 1/√n = ' + (100 / Math.sqrt(n)).toFixed(1) + ' %)' : ''));
        rEst.set(cur.est ? sci(cur.est) + ' PFU/mL' : '셀 접시 없음');
      }
    }
    function once() { cur = experiment(true); if (cur.est) hist.push(cur.est); stats(); draw(); }
    function many() {
      if (busy) return; busy = true;
      var left = 100;
      function chunk() {
        var k = api.reduced ? left : Math.min(10, left);
        for (var i = 0; i < k; i++) { var r = experiment(false); if (r.est) hist.push(r.est); }
        left -= k; stats(); draw();
        if (left > 0) requestAnimationFrame(chunk); else { busy = false; stats(); draw(); }
      }
      chunk();
    }
    function fresh() { hist = []; cur = experiment(true); stats(); draw(); }

    api.slider({ id: ID + '-t', label: '원액 역가', min: 6, max: 10, step: 0.1, value: st.logT,
      format: function (v) { return sci(Math.pow(10, v), 1) + ' PFU/mL'; }, onInput: function (v) { st.logT = v; fresh(); } });
    api.slider({ id: ID + '-fold', label: '한 단계 희석 배율', min: 0, max: 3, step: 1, value: 2,
      format: function (v) { return [2, 5, 10, 100][v] + '배'; }, onInput: function (v) { st.fold = [2, 5, 10, 100][v]; fresh(); } });
    api.slider({ id: ID + '-steps', label: '희석 단계 수', min: 1, max: 8, step: 1, value: st.steps,
      format: function (v) { return v + '단계'; }, onInput: function (v) { st.steps = v; fresh(); } });
    api.slider({ id: ID + '-vol', label: '접종 부피', min: 0, max: 4, step: 1, value: 1,
      format: function (v) { return [0.01, 0.10, 0.20, 0.30, 0.50][v].toFixed(2) + ' mL'; },
      onInput: function (v) { st.vol = [0.01, 0.10, 0.20, 0.30, 0.50][v]; fresh(); } });
    api.slider({ id: ID + '-pl', label: '접시 수', min: 1, max: 4, step: 1, value: st.plates,
      format: function (v) { return v + '장'; }, onInput: function (v) { st.plates = v; fresh(); } });
    api.slider({ id: ID + '-ta', label: '흡착 시간', min: 0, max: 10, step: 0.5, value: st.ta,
      format: function (v) { return v.toFixed(1) + '분 (효율 ' + Math.round((1 - Math.exp(-v / TAU)) * 100) + ' %)'; },
      onInput: function (v) { st.ta = v; fresh(); } });
    api.slider({ id: ID + '-ratio', label: '입자 대 PFU 비', min: 1, max: 100, step: 1, value: st.ratio,
      format: function (v) { return v + ' : 1'; }, onInput: function (v) { st.ratio = v; stats(); } });
    api.slider({ id: ID + '-pip', label: '단계당 피펫 오차', min: 0, max: 10, step: 0.5, value: st.pip * 100,
      format: function (v) { return v.toFixed(1) + ' %'; }, onInput: function (v) { st.pip = v / 100; fresh(); } });
    var g = api.group();
    api.button('한 번 실험', once, { primary: true, parent: g });
    api.button('100번 되풀이', many, { parent: g });
    api.button('기록 지우기', function () { hist = []; stats(); draw(); }, { parent: g });

    api.onResize(draw);
    fresh();
    hist = [];
    draw();
  },
});
