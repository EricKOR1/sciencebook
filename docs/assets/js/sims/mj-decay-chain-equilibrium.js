/* 핵·입자물리학 3 ②③: 붕괴 사슬과 방사 평형 — 어미→딸→손녀 세 고리의 반감기·가지 비를 바꾸며 베이트먼 해(영년·일시 평형, 평형 없음)를 보고,
   발생기 '짜기'의 톱니 모양과 개별 붕괴를 흉내 낸 몬테카를로의 통계적 출렁임을 해석 해와 겹쳐 본다 */
(function () {
  var LN2 = Math.log(2);
  // 처음 값 n = [N1, N2, N3] 에서 시간 t 뒤의 [N1, N2, N3]. b: 1→2 가지 비, 2→3 은 1. l3 = 0 이면 손녀 안정.
  function prop(n, t, l, b) {
    var l1 = l[0], l2 = l[1], l3 = l[2];
    if (Math.abs(l2 - l1) < 1e-9 * l1) l2 = l1 * (1 + 1e-7);
    if (Math.abs(l3 - l2) < 1e-9 * l2) l3 = l2 * (1 - 1e-7);
    if (Math.abs(l3 - l1) < 1e-9 * l1) l3 = l1 * (1 - 2e-7);
    var e1 = Math.exp(-l1 * t), e2 = Math.exp(-l2 * t), e3 = Math.exp(-l3 * t);
    var N1 = n[0] * e1;
    var N2 = n[1] * e2 + b * l1 * n[0] * (e1 - e2) / (l2 - l1);
    var N3 = n[2] * e3 + l2 * n[1] * (e2 - e3) / (l3 - l2)
      + b * l1 * l2 * n[0] * (e1 / ((l2 - l1) * (l3 - l1)) + e2 / ((l1 - l2) * (l3 - l2)) + e3 / ((l1 - l3) * (l2 - l3)));
    return [N1, N2, N3];
  }
  function tmax(l1, l2) { return Math.log(l2 / l1) / (l2 - l1); }
  function kind(T1, T2) {
    if (T1 >= 100 * T2) return '영년 평형 (T₁ ≫ T₂)';
    if (T1 > T2) return '일시 평형 (T₁ > T₂)';
    return '평형 없음 (T₁ < T₂)';
  }
  // 몬테카를로: 핵마다 붕괴 시각을 지수 분포에서 뽑아 [시각 격자에서의 N1, N2, N3, 구간별 붕괴 수 d1, d2]
  function monteCarlo(N0, l, b, tEnd, nGrid, rnd) {
    rnd = rnd || Math.random;
    var dt = tEnd / nGrid, N = [new Float64Array(nGrid + 1), new Float64Array(nGrid + 1), new Float64Array(nGrid + 1)];
    var d1 = new Float64Array(nGrid), d2 = new Float64Array(nGrid);
    function ex(lam) { return lam > 0 ? -Math.log(1 - rnd()) / lam : Infinity; }
    function idx(t) { return Math.ceil(t / dt - 1e-12); }   // 시각 t 이후의 첫 격자점
    for (var k = 0; k < N0; k++) {
      var t1 = ex(l[0]), into2 = rnd() < b, t2 = into2 ? t1 + ex(l[1]) : Infinity, t3 = into2 ? t2 + ex(l[2]) : Infinity;
      var a = Math.min(nGrid + 1, idx(t1)), c = Math.min(nGrid + 1, idx(t2)), e = Math.min(nGrid + 1, idx(t3)), j;
      for (j = 0; j < a; j++) N[0][j] += 1;
      if (into2) { for (j = a; j < c; j++) N[1][j] += 1; for (j = c; j < e; j++) N[2][j] += 1; }
      if (t1 < tEnd) d1[Math.min(nGrid - 1, Math.floor(t1 / dt))] += 1;
      if (t2 < tEnd) d2[Math.min(nGrid - 1, Math.floor(t2 / dt))] += 1;
    }
    return { N: N, d1: d1, d2: d2, dt: dt };
  }
  var DC = { prop: prop, tmax: tmax, kind: kind, monteCarlo: monteCarlo };
  if (typeof module !== 'undefined') module.exports = DC;
  if (typeof Sims === 'undefined') return;

  var PRESETS = {
    sec: { T: [1000, 1, Infinity], b: 1, unit: '단위 시간', names: ['어미', '딸', '손녀'] },
    tra: { T: [10, 1, Infinity], b: 1, unit: '단위 시간', names: ['어미', '딸', '손녀'] },
    non: { T: [1, 10, Infinity], b: 1, unit: '단위 시간', names: ['어미', '딸', '손녀'] },
    mo: { T: [65.94, 6.01, Infinity], b: 0.876, unit: '시간', names: ['⁹⁹Mo', '⁹⁹ᵐTc', '⁹⁹Tc'] },
    ra: { T: [1600 * 365.25, 3.82, Infinity], b: 1, unit: '일', names: ['²²⁶Ra', '²²²Rn', '그 아래(그리지 않음)'], hide3: true },
    bi: { T: [5.0, 138, Infinity], b: 1, unit: '일', names: ['²¹⁰Bi', '²¹⁰Po', '²⁰⁶Pb'] },
  };

  Sims.register('mj-decay-chain-equilibrium', {
    title: '붕괴 사슬과 방사 평형 — 베이트먼 해, 발생기 짜기, 통계적 출렁임',
    caption: '반감기 슬라이더(로그 눈금)로 어미·딸·손녀의 반감기 비를 바꾸며 딸의 활동도가 어미를 따라가는지(영년·일시 평형) 먼저 사라지는 어미를 앞지르는지(평형 없음) 보자. 처음에는 어미만 있고(딸·손녀 0), 활동도는 처음 어미 활동도를 1로 잰다. '
      + '‘발생기 모드’에서 ‘짜기’를 누르면 그 순간 딸이 0이 되고 짜낸 딸의 활동도가 아래 막대로 쌓인다. ‘통계적 출렁임’을 켜면 처음 핵 N₀ 개의 붕괴 시각을 하나하나 뽑은 몬테카를로 결과(계단)가 매끈한 해석 해 둘레에서 흔들린다 — N₀ 를 줄일수록 상대 출렁임이 1/√N 꼴로 커진다. '
      + '손녀가 다시 붕괴하는 경우는 반감기 슬라이더 맨 끝(안정)에서 끌 수 있다. ²²⁶Ra 단추는 그 아래 사슬을 그리지 않는다.',
    init: function (api) {
      var st = { key: 'tra', T: [10, 1, Infinity], b: 1, unit: '단위 시간', names: ['어미', '딸', '손녀'], hide3: false,
        act: true, logY: true, mc: false, N0: 1000, gen: false, tNow: 0, seg: [], milks: [] };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.05 : 0.56; }, label: '어미·딸·손녀의 원자 수 또는 활동도 곡선' });
      var ctx = cv.ctx;
      var rK = api.readout('평형 '), rT = api.readout('t_최대 (딸 활동도 최대) '), rR = api.readout('끝 시각의 𝒜₂/𝒜₁ '), rM = api.readout('짜낸 양 ');
      var gp = api.group(), bP = [];
      [['sec', '영년'], ['tra', '일시'], ['non', '평형 없음'], ['mo', '⁹⁹Mo → ⁹⁹ᵐTc'], ['ra', '²²⁶Ra → ²²²Rn'], ['bi', '²¹⁰Bi → ²¹⁰Po']].forEach(function (q, i) {
        bP.push(api.button(q[1], function () { setPreset(q[0]); bP.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); }, { toggle: true, pressed: q[0] === 'tra', parent: gp }));
      });
      function fmtT(v) { return v >= 1e4 ? v.toExponential(2).replace('e+', '×10^') : v >= 1000 ? v.toFixed(0) : String(+v.toPrecision(4)); }
      var LMAX = 6;   // 슬라이더: 10^-1 ~ 10^6, 손녀는 끝이 '안정'
      var s1 = api.slider({ id: 'mj-decay-chain-equilibrium-t1', label: '어미 반감기 T₁', min: -1, max: LMAX, step: 0.01, value: 1, format: function () { return fmtT(st.T[0]) + ' ' + st.unit; }, onInput: function (v) { if (!lock) { st.T[0] = Math.pow(10, v); custom(); } } });
      var s2 = api.slider({ id: 'mj-decay-chain-equilibrium-t2', label: '딸 반감기 T₂', min: -1, max: LMAX, step: 0.01, value: 0, format: function () { return fmtT(st.T[1]) + ' ' + st.unit; }, onInput: function (v) { if (!lock) { st.T[1] = Math.pow(10, v); custom(); } } });
      var s3 = api.slider({ id: 'mj-decay-chain-equilibrium-t3', label: '손녀 반감기 T₃', min: -1, max: LMAX + 0.5, step: 0.01, value: LMAX + 0.5, format: function () { return isFinite(st.T[2]) ? fmtT(st.T[2]) + ' ' + st.unit : '안정'; }, onInput: function (v) { if (!lock) { st.T[2] = v > LMAX ? Infinity : Math.pow(10, v); st.hide3 = false; custom(); } } });
      var sb = api.slider({ id: 'mj-decay-chain-equilibrium-b', label: '가지 비 b (어미 → 딸)', min: 0.05, max: 1, step: 0.001, value: 1, format: function () { return st.b.toFixed(3); }, onInput: function (v) { if (!lock) { st.b = v; custom(); } } });
      var g2 = api.group();
      var bA = api.button('원자 수 N 보기', function (b) { st.act = !st.act; b.textContent = st.act ? '원자 수 N 보기' : '활동도 𝒜 보기'; draw(); }, { parent: g2 });
      var bL = api.button('선형 축', function (b) { st.logY = !st.logY; b.textContent = st.logY ? '선형 축' : '로그 축'; draw(); }, { parent: g2 });
      var bMC = api.button('통계적 출렁임 켜기', function (b) { st.mc = !st.mc; b.setAttribute('aria-pressed', st.mc ? 'true' : 'false'); b.textContent = st.mc ? '통계적 출렁임 끄기' : '통계적 출렁임 켜기'; runMC(); draw(); }, { toggle: true, parent: g2 });
      var sN = api.slider({ id: 'mj-decay-chain-equilibrium-n0', label: '처음 핵 수 N₀ (몬테카를로)', min: 1, max: 4, step: 0.01, value: 3, format: function (v) { return Math.round(Math.pow(10, v)).toLocaleString('ko-KR') + ' 개'; }, onInput: function (v) { st.N0 = Math.round(Math.pow(10, v)); if (st.mc) runMC(); draw(); } });
      var g3 = api.group();
      var bG = api.button('발생기 모드', function (b) { st.gen = !st.gen; b.setAttribute('aria-pressed', st.gen ? 'true' : 'false'); resetGen(); }, { toggle: true, parent: g3 });
      var bMilk = api.button('짜기', function () { milk(); }, { primary: true, parent: g3 });
      var bRun = api.button('시간 흐르기', function () { if (loop.playing) loop.pause(); else { if (st.tNow >= span()) resetGen(); loop.play(); } updBtns(); }, { parent: g3 });
      var bAuto = api.button('하루마다 자동 짜기', function (b) { st.auto = !st.auto; b.setAttribute('aria-pressed', st.auto ? 'true' : 'false'); }, { toggle: true, parent: g3 });

      var lock = false, mcRes = null;
      function lam() { return st.T.map(function (T) { return isFinite(T) ? LN2 / T : 0; }); }
      function span() {
        var T1 = st.T[0], T2 = st.T[1], m = Math.max(T2, Math.min(T1, 10 * T2));
        if (isFinite(st.T[2]) && !st.hide3) m = Math.max(m, Math.min(st.T[2], 10 * m));
        if (st.gen && st.key === 'mo') return 168;   // 일주일
        return 4 * m;
      }
      function setPreset(k) {
        var p = PRESETS[k]; st.key = k;
        st.T = p.T.slice(); st.b = p.b; st.unit = p.unit; st.names = p.names.slice(); st.hide3 = !!p.hide3;
        lock = true;
        s1.set(Math.log10(st.T[0])); s2.set(Math.log10(st.T[1])); s3.set(isFinite(st.T[2]) ? Math.log10(st.T[2]) : LMAX + 0.5); sb.set(st.b);
        lock = false;
        refreshLabels();
        resetGen(); runMC(); draw();
      }
      function refreshLabels() {   // 슬라이더 옆 값 표시 다시 쓰기(정확한 값)
        [s1, s2, s3, sb].forEach(function (s) { var o = s.input.parentNode.querySelector('output'); if (o) o.textContent = ''; });
        var outs = [s1, s2, s3, sb].map(function (s) { return s.input.parentNode.querySelector('output'); });
        outs[0].textContent = fmtT(st.T[0]) + ' ' + st.unit; outs[1].textContent = fmtT(st.T[1]) + ' ' + st.unit;
        outs[2].textContent = isFinite(st.T[2]) ? fmtT(st.T[2]) + ' ' + st.unit : '안정'; outs[3].textContent = st.b.toFixed(3);
      }
      function custom() {
        if (['sec', 'tra', 'non'].indexOf(st.key) < 0) { st.unit = '단위 시간'; st.names = ['어미', '딸', '손녀']; }
        st.key = 'custom'; bP.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        refreshLabels(); resetGen(); runMC(); draw();
      }
      function resetGen() {
        st.tNow = st.gen ? 0 : span(); st.seg = [{ t0: 0, n: [1 / lam()[0], 0, 0] }]; st.milks = []; st.nextAuto = 24;
        if (loop) loop.pause();
        updBtns(); draw();
      }
      function updBtns() {
        bMilk.disabled = !st.gen; bRun.disabled = !st.gen; bAuto.disabled = !st.gen || st.unit !== '시간';
        bRun.textContent = loop && loop.playing ? '멈춤' : '시간 흐르기';
        bMC.disabled = st.gen; sN.input.disabled = st.gen;
      }
      // 발생기: 구간별 처음 값(N1(0) 은 𝒜₁(0) = 1 이 되게 1/λ₁)
      function stateAt(t) {
        var s = st.seg[0];
        for (var i = 0; i < st.seg.length; i++) if (st.seg[i].t0 <= t + 1e-12) s = st.seg[i];
        return prop(s.n, t - s.t0, lam(), st.b);
      }
      function milk() {
        if (!st.gen) return;
        var n = stateAt(st.tNow), l = lam();
        st.milks.push({ t: st.tNow, a: l[1] * n[1] });
        st.seg.push({ t0: st.tNow, n: [n[0], 0, n[2]] });
        rM.set(st.milks.length + '번째: 𝒜₂ = ' + (l[1] * n[1]).toFixed(3) + ' (처음 어미 = 1), t = ' + st.tNow.toFixed(1) + ' ' + st.unit);
        draw();
      }
      var loop = api.loop(function (dt) {
        if (!st.gen) { loop.pause(); return; }
        var sp = span(), rate = sp / 12;   // 12 초에 전체 시간
        var tn = Math.min(sp, st.tNow + dt * rate);
        if (st.auto && st.unit === '시간') { while (st.nextAuto <= tn) { st.tNow = st.nextAuto; milk(); st.nextAuto += 24; } }
        st.tNow = tn;
        if (st.tNow >= sp) { loop.pause(); updBtns(); }
        draw();
      });
      loop.pause();
      function runMC() {
        mcRes = st.mc && !st.gen ? monteCarlo(st.N0, lam(), st.b, span(), 240) : null;
      }

      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
        ctx.clearRect(0, 0, w, h);
        var l = lam(), sp = span(), L = narrow ? 50 : 62, R = w - 14, Tp = 22;
        var barH = st.gen ? (narrow ? 70 : 64) : 0, B = h - 40 - barH - (st.gen ? 22 : 0);
        var show3 = !st.hide3;
        var cols = [T.figBlue, T.figRed, T.figGreen];
        // 곡선 값
        var n = 300, ts = [], ys = [[], [], []];
        var tEnd = st.gen ? st.tNow : sp;
        for (var i = 0; i <= n; i++) {
          var t = sp * i / n; if (t > tEnd + 1e-9) break;
          var N = st.gen ? stateAt(t) : prop([1 / l[0], 0, 0], t, l, st.b);
          ts.push(t);
          for (var k = 0; k < 3; k++) ys[k].push(st.act ? (k === 2 && l[2] === 0 ? NaN : l[k] * N[k]) : N[k] * l[0]);
        }
        // 세로 범위
        var ymax = 0; ys.forEach(function (a, k) { if (k < 2 || show3) a.forEach(function (v) { if (isFinite(v) && v > ymax) ymax = v; }); });
        if (!st.act) ymax = Math.max(ymax, 1);
        var ylo = st.logY ? Math.pow(10, Math.floor(Math.log10(ymax)) - 3) : 0, yhi = st.logY ? Math.pow(10, Math.ceil(Math.log10(ymax * 1.05) + 0.001)) : ymax * 1.12;
        function X(t) { return L + t / sp * (R - L); }
        function Y(v) {
          if (st.logY) { v = Math.max(v, ylo * 0.5); return B - (Math.log10(v) - Math.log10(ylo)) / (Math.log10(yhi) - Math.log10(ylo)) * (B - Tp); }
          return B - v / yhi * (B - Tp);
        }
        ctx.font = '12px ' + T.fontBody; ctx.lineWidth = 1;
        // 축
        ctx.strokeStyle = T.figLine; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
        if (st.logY) {
          for (var e = Math.log10(ylo); e <= Math.log10(yhi) + 1e-9; e++) { var y = Y(Math.pow(10, e)); ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(R, y); ctx.stroke(); ctx.fillText(e === 0 ? '1' : '10' + sup(e), L - 5, y + 4); }
        } else {
          var stp = niceStep(yhi / 5);
          for (var v = 0; v <= yhi + 1e-9; v += stp) { var y2 = Y(v); ctx.beginPath(); ctx.moveTo(L, y2); ctx.lineTo(R, y2); ctx.stroke(); ctx.fillText(fmtNum(v), L - 5, y2 + 4); }
        }
        ctx.textAlign = 'center';
        var tst = niceStep(sp / (narrow ? 4 : 8));
        for (var tt = 0; tt <= sp + 1e-9; tt += tst) { var x = X(tt); ctx.beginPath(); ctx.moveTo(x, B); ctx.lineTo(x, B + 4); ctx.strokeStyle = T.figInk; ctx.stroke(); ctx.fillStyle = T.figMuted; ctx.fillText(fmtNum(tt), x, B + 16); }
        ctx.fillStyle = T.figInk; ctx.fillText('시간 t (' + st.unit + ')', (L + R) / 2, B + 32);
        ctx.save(); ctx.translate(13, (Tp + B) / 2); ctx.rotate(-Math.PI / 2);
        ctx.fillText(st.act ? '활동도 𝒜 (처음 어미 = 1)' : '원자 수 N (처음 어미 = 1)', 0, 0); ctx.restore();
        ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(L, Tp); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();
        // 몬테카를로
        if (mcRes) {
          var mc = mcRes, sc = (1 / l[0]) / st.N0;   // 해석 해의 N1(0) = 1/λ1 에 맞춤
          for (var kk = 0; kk < (show3 ? 3 : 2); kk++) {
            ctx.beginPath(); ctx.strokeStyle = cols[kk]; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.2;
            var first = true;
            for (var j = 0; j < mc.N[0].length - 1; j++) {
              var val;
              if (st.act) { if (kk === 2) break; val = (kk === 0 ? mc.d1[j] : mc.d2[j]) / mc.dt * sc; }
              else val = mc.N[kk][j] * sc * l[0];
              if (st.logY && val <= 0) { first = true; continue; }
              var xa = X(j * mc.dt), xb = X((j + 1) * mc.dt), yv = Y(val);
              if (first) { ctx.moveTo(xa, yv); first = false; } else ctx.lineTo(xa, yv);
              ctx.lineTo(xb, yv);
            }
            ctx.stroke(); ctx.globalAlpha = 1;
          }
        }
        // 해석 곡선
        for (var k2 = 0; k2 < 3; k2++) {
          if (k2 === 2 && (!show3 || (st.act && l[2] === 0))) continue;
          ctx.beginPath(); ctx.strokeStyle = cols[k2]; ctx.lineWidth = 2.4; var pen = false;
          for (var m = 0; m < ts.length; m++) { var vv = ys[k2][m]; if (!isFinite(vv) || (st.logY && vv < ylo * 0.5)) { pen = false; continue; } if (!pen) { ctx.moveTo(X(ts[m]), Y(vv)); pen = true; } else ctx.lineTo(X(ts[m]), Y(vv)); }
          ctx.stroke();
        }
        ctx.lineWidth = 1;
        // 범례
        ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody;
        var lx = L + 8, ly = Tp + 12;
        for (var q = 0; q < 3; q++) {
          if (q === 2 && (!show3 || (st.act && l[2] === 0))) { if (q === 2 && st.act && l[2] === 0 && show3) { ctx.fillStyle = T.figMuted; ctx.fillText(st.names[2] + ': 안정(활동도 0)', lx, ly); } continue; }
          ctx.fillStyle = cols[q]; ctx.fillRect(lx, ly - 7, 16, 3); ctx.fillText(st.names[q], lx + 20, ly); lx += ctx.measureText(st.names[q]).width + 38;
        }
        if (mcRes) { ctx.fillStyle = T.figMuted; ctx.fillText('계단: 몬테카를로 (N₀ = ' + st.N0.toLocaleString('ko-KR') + ')', L + 8, ly + 16); }
        // 발생기 막대
        if (st.gen) {
          var bt = B + 44, bb = bt + barH, amax = 0;
          st.milks.forEach(function (mk) { if (mk.a > amax) amax = mk.a; });
          ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(L, bb); ctx.lineTo(R, bb); ctx.stroke();
          ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.fillText('짜낸 딸의 활동도', L, bt - 4);
          st.milks.forEach(function (mk) {
            var hh = amax > 0 ? mk.a / Math.max(amax, 1e-12) * (barH - 6) : 0;
            ctx.fillStyle = T.figRed; ctx.fillRect(X(mk.t) - 4, bb - hh, 8, hh);
          });
          ctx.strokeStyle = T.figMuted; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(st.tNow), Tp); ctx.lineTo(X(st.tNow), B); ctx.stroke(); ctx.setLineDash([]);
        }
        // 읽기 값
        rK.set(kind(st.T[0], st.T[1]));
        rT.set(Math.abs(l[1] - l[0]) < 1e-12 ? 'τ = ' + fmtT(1 / l[0]) + ' ' + st.unit : fmtT(tmax(l[0], l[1])) + ' ' + st.unit);
        var Ne = prop([1 / l[0], 0, 0], sp, l, st.b);
        var rr = l[1] * Ne[1] / (l[0] * Ne[0]); rR.set((rr < 1000 ? rr.toFixed(3) : '1000 넘음 (어미가 거의 사라짐)') + (st.T[0] > st.T[1] ? '  (극한 bλ₂/(λ₂−λ₁) = ' + (st.b * l[1] / (l[1] - l[0])).toFixed(3) + ')' : ''));
        if (!st.gen) rM.set('발생기 모드에서');
        else if (!st.milks.length) rM.set('아직 짜지 않음');
      }
      function niceStep(x) { var p = Math.pow(10, Math.floor(Math.log10(x))), f = x / p; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p; }
      function fmtNum(v) { if (v === 0) return '0'; var a = Math.abs(v); return a >= 1e4 ? v.toExponential(0) : a >= 10 ? (+v.toFixed(0)).toLocaleString('ko-KR') : a >= 1 ? String(+v.toFixed(2)) : String(+v.toPrecision(2)); }
      function sup(e) { return String(e).split('').map(function (d) { return d === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }).join(''); }
      api.onResize(draw);
      setPreset('tra');
      updBtns();
    },
  });
})();
