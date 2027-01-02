/* immun-7 ⑥ 배중심 친화도 성숙 실험대 — 돌연변이 → 선택 → 재돌연변이의 주기와 정원 경쟁 */
Sims.register('mj-germinal-center-bench', {
  title: '배중심 친화도 성숙 실험대 — 돌연변이는 재료, 올리는 것은 선택',
  caption: '슬라이더로 주기당 돌연변이 수 λ, 향상·손상 비율, 향상 한 번의 배수 g, 명 구역의 정원을 바꾸고 ‘한 주기’나 ‘20주기까지’를 눌러 보자. ' +
    '분포가 오른쪽으로 옮겨 가는 모습, 평균과 최고가 갈라지는 모습, 정원을 좁힐수록 자멸사가 늘면서도 상승이 빨라지는 것이 한눈에 보인다. ' +
    '‘λ 훑기’는 λ 만 바꾸어 20주기를 되풀이해 최적이 어디인지 그린다. ' +
    '가정: 세포 1000개가 모두 x = log₁₀Kₐ = 6.0 에서 출발하고, 한 주기에 각 세포가 푸아송(λ)개의 돌연변이를 얻는다. ' +
    '돌연변이 하나는 확률 r = 0.75 로 교체 돌연변이가 되고, 교체 돌연변이는 확률 pb 로 x 를 +log₁₀g, 확률 pd 로 −2.0(결합 상실) 만큼 바꾼다. ' +
    '선택은 x 가 큰 순서로 정원만큼만 남기고 남은 세포가 분열해 수를 채우는 것으로 본다(‘항원이 줄어듦’을 켜면 통과에 필요한 x 가 주기마다 0.3 씩 오른다). ' +
    '마지막 칸의 점선은 평균 모형이 주는 최적 λ* = 1/(2·r·pd) 로, 본문 ⑥의 pd = 0.50 에서는 4/3 ≈ 1.33 이다 — 선택이 들어간 모의 결과의 꼭대기는 그보다 왼쪽이다. ' +
    '친화도의 상한, 세포 주기의 길이, 공간 구조, 항체 되먹임은 넣지 않은 설명용 모형이며 난수 씨앗은 고정되어 있다.',
  init: function (api) {
    var ID = 'mj-gc-bench', N = 1000, R = 0.75, DAMAGE = 2.0, X0 = 6.0, STEP = 0.3;
    var st = { lam: 1.0, pb: 0.06, pd: 0.45, g: 6, cap: 500, drop: false };
    var cells = [], hist = [], dead = [], cyc = 0, need = -Infinity, scan = null, busy = false;
    var seed = 70124;
    function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    function pois(lam) { var L = Math.exp(-lam), k = 0, p = 1; for (;;) { p *= rnd(); if (p <= L) return k; k++; if (k > 60) return k; } }

    function Pb() { return st.lam * R * st.pb; }
    function Pd() { return st.lam * R * st.pd; }
    function S() { return Pb() * Math.log10(st.g); }

    function reset(keepScan) {
      seed = 70124; cells = []; for (var i = 0; i < N; i++) cells.push(X0);
      hist = [{ n: 0, mean: X0, max: X0, min: X0 }]; dead = []; cyc = 0; need = -Infinity;
      if (!keepScan) scan = null;
    }
    // 한 주기: 암 구역(돌연변이) → 명 구역(정원 경쟁) → 분열로 수 채우기
    function cycle(arr, state) {
      var i, j, out = [];
      for (i = 0; i < arr.length; i++) {
        var v = arr[i], k = pois(st.lam);
        for (j = 0; j < k; j++) {
          if (rnd() < R) { var u = rnd(); if (u < st.pb) v += Math.log10(st.g); else if (u < st.pb + st.pd) v -= DAMAGE; }
        }
        out.push(v);
      }
      out.sort(function (a, b) { return b - a; });
      var cap = Math.min(st.cap, out.length);
      if (st.drop) { state.need = (state.need === -Infinity ? X0 : state.need) + STEP; while (cap > 1 && out[cap - 1] < state.need) cap--; if (out[0] < state.need) cap = 1; }
      var sel = out.slice(0, cap), next = [];
      for (i = 0; i < N; i++) next.push(sel[i % sel.length]);
      state.died = 1 - cap / out.length;
      return next;
    }
    function one() {
      var state = { need: need };
      cells = cycle(cells, state); need = state.need; cyc++;
      var s = 0, mx = -Infinity, mn = Infinity;
      for (var i = 0; i < cells.length; i++) { s += cells[i]; if (cells[i] > mx) mx = cells[i]; if (cells[i] < mn) mn = cells[i]; }
      hist.push({ n: cyc, mean: s / N, max: mx, min: mn }); dead.push(state.died);
    }
    function many(n) { for (var i = 0; i < n && cyc < 20; i++) one(); }
    function runScan() {
      busy = true; var pts = [], save = seed, L;
      for (L = 0.1; L <= 3.001; L += 0.1) {
        var old = st.lam; st.lam = L; seed = 70124;
        var arr = [], st2 = { need: -Infinity }, i;
        for (i = 0; i < N; i++) arr.push(X0);
        for (i = 0; i < 20; i++) arr = cycle(arr, st2);
        var s = 0; for (i = 0; i < arr.length; i++) s += arr[i];
        pts.push({ L: L, m: s / arr.length }); st.lam = old;
      }
      seed = save; scan = pts; busy = false;
    }

    // ── 그리기 ──
    var can = api.canvas({ aspect: function (w) { return w < 560 ? 3.3 : 1.0; }, label: 'log Ka 분포, 평균·최고 친화도의 주기별 변화, 주기별 자멸사 비율, λ 를 훑어 본 20주기 뒤 평균' });
    var ctx = can.ctx, T;
    function txt(s, x, y, o) { o = o || {}; ctx.font = (o.b ? 'bold ' : '') + (o.z || 12) + 'px ' + T.fontBody; ctx.fillStyle = o.c || T.figInk; ctx.textAlign = o.a || 'left'; ctx.fillText(s, x, y); }
    function seg(x1, y1, x2, y2, c, w, d) { ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1; ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
    function frame(b, s) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(b.x, b.y, b.w, b.h); txt(s, b.x - 26, b.y - 9, { b: 1, z: 13 }); }
    function poly(pts, c, w, d) { if (pts.length < 2) return; ctx.beginPath(); ctx.setLineDash(d || []); for (var i = 0; i < pts.length; i++) { if (i) ctx.lineTo(pts[i][0], pts[i][1]); else ctx.moveTo(pts[0][0], pts[0][1]); } ctx.strokeStyle = c; ctx.lineWidth = w || 2.2; ctx.stroke(); ctx.setLineDash([]); }

    var XL = -2;
    function pHist(b) {
      frame(b, '집단의 log Ka 분포 (주기 ' + cyc + ')');
      var XH = 14, zz;
      for (zz = 0; zz < hist.length; zz++) if (hist[zz].max + 2 > XH) XH = Math.ceil(hist[zz].max + 2);
      var nb = 32, bins = new Array(nb), i;
      for (i = 0; i < nb; i++) bins[i] = 0;
      for (i = 0; i < cells.length; i++) { var q = Math.floor((cells[i] - XL) / (XH - XL) * nb); bins[Math.max(0, Math.min(nb - 1, q))]++; }
      var mx = 1; for (i = 0; i < nb; i++) if (bins[i] > mx) mx = bins[i];
      var X = function (v) { return b.x + b.w * (v - XL) / (XH - XL); };
      var gstep = XH > 20 ? 8 : 4;
      for (var g = 0; g <= XH - 1; g += gstep) { seg(X(g), b.y, X(g), b.y + b.h, T.figLine, 0.4); txt(String(g), X(g), b.y + b.h + 16, { a: 'center', z: 11, c: T.figMuted }); }
      txt('x = log₁₀ Kₐ', b.x + b.w / 2, b.y + b.h + 32, { a: 'center' });
      ctx.fillStyle = T.figBlue; ctx.globalAlpha = 0.65;
      for (i = 0; i < nb; i++) { var hh = bins[i] / mx * (b.h - 16); if (hh > 0) ctx.fillRect(b.x + b.w * i / nb + 0.6, b.y + b.h - hh, b.w / nb - 1.2, hh); }
      ctx.globalAlpha = 1;
      seg(X(X0), b.y, X(X0), b.y + b.h, T.figMuted, 1.2, [4, 4]); txt('출발 6.0', X(X0) - 5, b.y + 30, { a: 'right', z: 11, c: T.figMuted });
      var h = hist[hist.length - 1];
      seg(X(h.mean), b.y, X(h.mean), b.y + b.h, T.figRed, 1.8); txt('평균', X(h.mean) + 5, b.y + 14, { z: 11, b: 1, c: T.figRed });
      if (st.drop && need > -Infinity) { seg(X(need), b.y, X(need), b.y + b.h, T.figAmber, 1.6, [5, 4]); txt('통과 문턱', X(need) + 5, b.y + 30, { z: 11, b: 1, c: T.figAmber }); }
    }
    function pCurve(b) {
      frame(b, '평균·최고 친화도의 주기별 변화');
      var YL = 0, YH = 16, q;
      for (q = 0; q < hist.length; q++) if (hist[q].max + 2 > YH) YH = 4 * Math.ceil((hist[q].max + 2) / 4);
      var X = function (n) { return b.x + b.w * n / 20; }, Y = function (v) { return b.y + b.h - b.h * (v - YL) / (YH - YL); };
      for (var n = 0; n <= 20; n += 5) { seg(X(n), b.y, X(n), b.y + b.h, T.figLine, 0.4); txt(String(n), X(n), b.y + b.h + 16, { a: 'center', z: 11, c: T.figMuted }); }
      var vstep = YH > 24 ? 8 : 4;
      for (var v = 0; v <= YH; v += vstep) { seg(b.x, Y(v), b.x + b.w, Y(v), T.figLine, 0.4); txt(String(v), b.x - 6, Y(v) + 4, { a: 'right', z: 11, c: T.figMuted }); }
      txt('배중심 주기 수', b.x + b.w / 2, b.y + b.h + 32, { a: 'center' });
      seg(b.x, Y(10), b.x + b.w, Y(10), T.figMuted, 1, [3, 4]); txt('실제 항체의 대략적 상한', b.x + 5, Y(10) - 5, { z: 11, c: T.figMuted });
      poly([[X(0), Y(X0)], [X(20), Y(X0 + 20 * S())]], T.figViolet, 1.8, [6, 4]);
      txt('평균 모형 S = ' + S().toFixed(4), X(20) - 5, Y(X0 + 20 * S()) - 7, { a: 'right', z: 11, b: 1, c: T.figViolet });
      poly(hist.map(function (h) { return [X(h.n), Y(Math.min(h.max, YH))]; }), T.figBlue, 2.2, [5, 3]);
      poly(hist.map(function (h) { return [X(h.n), Y(Math.max(YL, Math.min(h.mean, YH)))]; }), T.figRed, 2.6);
      if (cyc === 0) txt('‘한 주기’를 누르면 기록이 쌓인다', b.x + b.w / 2, b.y + b.h * 0.8, { a: 'center', c: T.figMuted });
      else { var la = cyc > 15 ? 'right' : 'left', ld = cyc > 15 ? -6 : 5; txt('최고', X(cyc) + ld, Y(Math.min(hist[cyc].max, YH)) - 5, { a: la, z: 11, b: 1, c: T.figBlue }); txt('평균', X(cyc) + ld, Y(Math.min(hist[cyc].mean, YH)) + 15, { a: la, z: 11, b: 1, c: T.figRed }); }
    }
    function pDead(b) {
      frame(b, '주기마다 자멸사한 세포의 비율');
      var X = function (n) { return b.x + b.w * (n - 0.5) / 20; }, Y = function (v) { return b.y + b.h - b.h * v; };
      for (var v = 0; v <= 1.001; v += 0.25) { seg(b.x, Y(v), b.x + b.w, Y(v), T.figLine, 0.4); txt((v * 100).toFixed(0) + '%', b.x - 6, Y(v) + 4, { a: 'right', z: 11, c: T.figMuted }); }
      for (var n = 0; n <= 20; n += 5) txt(String(n), b.x + b.w * n / 20, b.y + b.h + 16, { a: 'center', z: 11, c: T.figMuted });
      txt('배중심 주기 수', b.x + b.w / 2, b.y + b.h + 32, { a: 'center' });
      ctx.fillStyle = T.figAmber; ctx.globalAlpha = 0.75;
      for (var i = 0; i < dead.length; i++) { var hh = dead[i] * b.h; ctx.fillRect(X(i + 1) - b.w / 48, b.y + b.h - hh, b.w / 24, hh); }
      ctx.globalAlpha = 1;
      if (!dead.length) txt('아직 주기를 돌리지 않았다', b.x + b.w / 2, b.y + b.h / 2, { a: 'center', c: T.figMuted });
    }
    function pScan(b) {
      frame(b, 'λ 를 훑어 본 20주기 뒤 평균');
      var SH = 18, k2;
      if (scan) for (k2 = 0; k2 < scan.length; k2++) if (scan[k2].m + 1 > SH) SH = 2 * Math.ceil((scan[k2].m + 1) / 2);
      var X = function (L) { return b.x + b.w * L / 3; }, Y = function (v) { return b.y + b.h - b.h * (v - 4) / (SH - 4); };
      for (var L = 0; L <= 3.001; L += 0.5) { seg(X(L), b.y, X(L), b.y + b.h, T.figLine, 0.4); txt(L.toFixed(1), X(L), b.y + b.h + 16, { a: 'center', z: 11, c: T.figMuted }); }
      var s2 = SH > 26 ? 8 : 4;
      for (var v = 4; v <= SH; v += s2) if (Y(v) >= b.y) { seg(b.x, Y(v), b.x + b.w, Y(v), T.figLine, 0.4); txt(String(v), b.x - 6, Y(v) + 4, { a: 'right', z: 11, c: T.figMuted }); }
      txt('주기당 돌연변이 수 λ', b.x + b.w / 2, b.y + b.h + 32, { a: 'center' });
      var lstar = 1 / (2 * R * st.pd);
      if (lstar <= 3) { seg(X(lstar), b.y, X(lstar), b.y + b.h, T.figMuted, 1.2, [5, 4]); txt('평균 모형의 최적 λ* = ' + lstar.toFixed(2), X(lstar) + (lstar > 1.9 ? -5 : 5), b.y + 14, { a: lstar > 1.9 ? 'right' : 'left', z: 11, c: T.figMuted }); }
      if (!scan) { txt('‘λ 훑기’를 누르면 그려진다', b.x + b.w / 2, b.y + b.h / 2, { a: 'center', c: T.figMuted }); return; }
      poly(scan.map(function (p) { return [X(p.L), Y(Math.max(4, Math.min(SH, p.m)))]; }), T.figGreen, 2.4);
      var best = scan[0]; scan.forEach(function (p) { if (p.m > best.m) best = p; });
      ctx.beginPath(); ctx.arc(X(best.L), Y(Math.min(SH, best.m)), 5, 0, 2 * Math.PI); ctx.fillStyle = T.figRed; ctx.fill();
      txt('최적 λ ≈ ' + best.L.toFixed(1), X(best.L) + 8, Y(Math.min(SH, best.m)) + 4, { z: 12, b: 1, c: T.figRed });
    }
    function draw() {
      T = api.tokens(); var w = can.w, h = can.h, nar = w < 560; ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'alphabetic';
      var P = [pHist, pCurve, pDead, pScan];
      if (nar) { var ph = (h - 4 * 72) / 4; P.forEach(function (f, i) { f({ x: 44, y: 26 + i * (ph + 72), w: w - 62, h: ph }); }); }
      else { var pw = (w - 122) / 2, H = (h - 2 * 70) / 2; P.forEach(function (f, i) { f({ x: 44 + (i % 2) * (pw + 58), y: 26 + (i >> 1) * (H + 74), w: pw, h: H }); }); }
    }

    var r1 = api.readout('주기 '), r2 = api.readout('평균 log Kₐ '), r3 = api.readout('평균 Kₐ 가 처음의 '), r4 = api.readout('최고 log Kₐ '),
        r5 = api.readout('이번 주기 자멸사 '), r6 = api.readout('Pb / Pd ');
    function show() {
      var h = hist[hist.length - 1];
      r1.set(cyc + ' / 20'); r2.set(h.mean.toFixed(2)); r4.set(h.max.toFixed(2));
      var f = h.mean - X0;
      r3.set(f >= 0 ? (f > 6 ? '10' + String(Math.round(f)).replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }) + '배쯤' : Math.pow(10, f).toPrecision(3) + '배') : Math.pow(10, f).toPrecision(2) + '배(내려감)');
      r5.set(dead.length ? (dead[dead.length - 1] * 100).toFixed(1) + '%' : '–');
      r6.set(Pb().toFixed(4) + ' / ' + Pd().toFixed(4) + ' (비 ' + (Pd() / Pb()).toFixed(1) + ')');
    }
    function all() { show(); draw(); }

    function sl(id, label, min, max, step, v, fmt, f) { api.slider({ id: ID + '-' + id, label: label, min: min, max: max, step: step, value: v, format: fmt, onInput: f }); }
    sl('lam', '주기당 돌연변이 수 λ', 0, 3, 0.05, st.lam, function (v) { return v.toFixed(2); }, function (v) { st.lam = v; reset(true); all(); });
    sl('pb', '교체 돌연변이 중 향상 비율 pb', 0, 0.2, 0.005, st.pb, function (v) { return v.toFixed(3); }, function (v) { st.pb = v; reset(true); all(); });
    sl('pd', '교체 돌연변이 중 손상 비율 pd', 0, 0.8, 0.01, st.pd, function (v) { return v.toFixed(2); }, function (v) { st.pd = v; reset(true); all(); });
    sl('g', '향상 한 번의 친화도 배수 g', 2, 20, 0.5, st.g, function (v) { return v.toFixed(1) + '배'; }, function (v) { st.g = v; reset(true); all(); });
    sl('cap', '명 구역 정원(도움을 받는 세포 수)', 10, 900, 10, st.cap, function (v) { return v + ' / ' + N; }, function (v) { st.cap = v; reset(true); all(); });

    var g2 = api.group();
    api.button('한 주기', function () { if (busy) return; if (cyc < 20) one(); all(); }, { primary: true, parent: g2 });
    api.button('20주기까지', function () { if (busy) return; many(20); all(); }, { parent: g2 });
    api.button('λ 훑기', function () { if (busy) return; runScan(); all(); }, { parent: g2 });
    var dropBtn = api.button('항원이 줄어듦: 꺼짐', function (b) {
      st.drop = !st.drop; b.textContent = '항원이 줄어듦: ' + (st.drop ? '켜짐' : '꺼짐');
      b.setAttribute('aria-pressed', st.drop ? 'true' : 'false'); reset(true); all();
    }, { toggle: true, parent: g2 });
    api.button('예제 6 의 값', function () { st.lam = 0.7; st.pb = 0.05; st.pd = 0.50; st.g = 5; st.cap = 200; syncSliders(); reset(true); all(); }, { parent: g2 });
    api.button('처음으로', function () { if (busy) return; st.lam = 1.0; st.pb = 0.06; st.pd = 0.45; st.g = 6; st.cap = 500; syncSliders(); reset(false); all(); }, { parent: g2 });

    function syncSliders() {
      var ids = [['lam', st.lam], ['pb', st.pb], ['pd', st.pd], ['g', st.g], ['cap', st.cap]];
      ids.forEach(function (p) { var e = document.getElementById(ID + '-' + p[0]); if (e) { e.value = p[1]; e.dispatchEvent(new Event('input', { bubbles: true })); } });
    }
    api.onResize(draw); api.onTheme(draw);
    reset(false); all();
  },
});
