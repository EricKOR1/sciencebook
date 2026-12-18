/* 세포생물학 2 생체막과 막 수송: 단일 통로 기록 만들기 — 마르코프 통로의 몬테카를로 기록과 그 분석 */
Sims.register('mj-single-channel-record', {
  title: '단일 통로 기록 만들기 — 열림·닫힘 속도에서 기록과 히스토그램까지',
  caption: '통로 하나하나를 마르코프 모형(C ⇌ O, 또는 C₁ ⇌ C₂ ⇌ O)으로 몬테카를로 계산해 10 s 기록을 만들고(표본 간격 0.1 ms) 가우스 잡음을 더했다. 위는 그 기록의 100 ms 구간, 아래는 10 s 전체의 진폭 히스토그램과 열린·닫힌 시간 히스토그램이다. ' +
    '머무는 시간 히스토그램은 가로축이 로그 시간이라 지수 성분 하나가 봉우리 하나로 보이고(봉우리 ≈ 평균 시간), 빨간 선은 모형의 이론 분포이다. 세 상태 모형으로 바꾸면 닫힌 시간에 봉우리가 둘 생긴다. ' +
    '통로 수 N 을 늘리면 진폭 봉우리가 0, i, 2i … 로 늘고 열림·닫힘 시간은 통로별로 가를 수 없게 된다. 사건은 잡음 없는 기록에서 셌고, 역전 전위는 0 mV(양쪽 같은 KCl), i = γV 로 두었다. ' +
    '‘전압 의존’을 켜면 α, β 는 +40 mV 에서의 값이고 다른 전압에서는 볼츠만 꼴(게이팅 전하 2, 22 °C)로 바뀐다. 세 상태 모형의 C₁ ⇌ C₂ 속도는 40, 100 s⁻¹ 로 고정했다.',
  init: function (api) {
    var P = 'mj-single-channel-record';
    var st = { la: Math.log10(158), lb: Math.log10(500), N: 1, g: 50, V: 40, sd: 0.15, three: false, vdep: false, flow: true, off: 0, seed: 1 };
    var K12 = 40, K21 = 100, DT = 1e-4, TREC = 10, NS = Math.round(TREC / DT), WIN = 0.1, RTF22 = 25.4;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.62; }, label: '단일 통로 전류 기록과 진폭·열린 시간·닫힌 시간 히스토그램' });
    var ctx = cv.ctx;
    var rI = api.readout('i = γV'), rP = api.readout('Pₒ 측정 / 이론'), rO = api.readout('평균 열림 측정 / 이론'), rC = api.readout('평균 닫힘 측정 / 이론'), rR = api.readout('α, β (이 전압)');
    function fr(v) { var k = Math.pow(10, v); return (k < 100 ? k.toFixed(1) : k.toFixed(0)) + ' s⁻¹'; }
    var sA = api.slider({ id: P + '-a', label: '열림 속도 α', min: 1, max: 3.3, step: 0.001, value: st.la, format: fr, onInput: function (v) { st.la = v; regen(); } });
    var sB = api.slider({ id: P + '-b', label: '닫힘 속도 β', min: 1, max: 3.3, step: 0.001, value: st.lb, format: fr, onInput: function (v) { st.lb = v; regen(); } });
    var sN = api.slider({ id: P + '-n', label: '통로 수 N', min: 1, max: 5, step: 1, value: 1, format: function (v) { return v + '개'; }, onInput: function (v) { st.N = v; regen(); } });
    var sG = api.slider({ id: P + '-g', label: '단일 통로 전도도 γ', min: 5, max: 150, step: 1, value: st.g, format: function (v) { return v + ' pS'; }, onInput: function (v) { st.g = v; regen(); } });
    var sV = api.slider({ id: P + '-v', label: '유지 전위', min: -100, max: 100, step: 5, value: st.V, format: function (v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + ' mV'; }, onInput: function (v) { st.V = v; regen(); } });
    var sS = api.slider({ id: P + '-s', label: '잡음 크기(표준 편차)', min: 0, max: 1, step: 0.01, value: st.sd, format: function (v) { return v.toFixed(2) + ' pA'; }, onInput: function (v) { st.sd = v; regen(); } });
    var gb = api.group();
    var b3 = api.button('세 상태 C₁–C₂–O', function (b) { st.three = !st.three; b.setAttribute('aria-pressed', st.three ? 'true' : 'false'); regen(); }, { toggle: true, parent: gb });
    var bV = api.button('전압 의존(볼츠만)', function (b) { st.vdep = !st.vdep; b.setAttribute('aria-pressed', st.vdep ? 'true' : 'false'); regen(); }, { toggle: true, parent: gb });
    api.button('새 기록', function () { st.seed++; regen(); }, { parent: gb });
    api.button('예제 9 의 통로', function () {
      st.three = false; st.vdep = false; b3.setAttribute('aria-pressed', 'false'); bV.setAttribute('aria-pressed', 'false');
      sA.input.value = Math.log10(158); sB.input.value = Math.log10(500); sN.input.value = 1; sG.input.value = 50; sV.input.value = 40;
      st.la = Math.log10(158); st.lb = Math.log10(500); st.N = 1; st.g = 50; st.V = 40;
      [sA, sB, sN, sG, sV].forEach(function (s) { s.input.dispatchEvent(new Event('input')); });
      st.la = Math.log10(158); st.lb = Math.log10(500); regen();   // 단추는 정확한 값을 넣는다
    }, { parent: gb });
    var bF = api.button('기록 흘려 보기', function (b) { st.flow = !st.flow; b.setAttribute('aria-pressed', st.flow ? 'true' : 'false'); if (st.flow) loop.play(); else loop.pause(); }, { toggle: true, pressed: !api.reduced, parent: gb });
    if (api.reduced) st.flow = false;

    // 결정적 난수(같은 설정이면 같은 기록)
    var seedv = 1;
    function rnd() { seedv = (seedv * 1664525 + 1013904223) % 4294967296; return (seedv + 0.5) / 4294967296; }
    function expo(r) { return -Math.log(rnd()) / r; }
    function gauss() { var u = rnd(), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

    function rates() {
      var a = Math.pow(10, st.la), b = Math.pow(10, st.lb);
      if (st.vdep) { var x = (st.V - 40) / RTF22; a *= Math.exp(x); b *= Math.exp(-x); }   // 게이팅 전하 2 를 α, β 에 반씩
      return { a: a, b: b };
    }
    function theory(R) {
      if (!st.three) return { po: R.a / (R.a + R.b), mo: 1 / R.b, mc: 1 / R.a };
      var po = 1 / (1 + R.b / R.a + (R.b / R.a) * (K21 / K12));
      return { po: po, mo: 1 / R.b, mc: (K12 + K21) / (R.a * K12) };
    }
    // 닫힌 시간 분포(세 상태): f(t) = [0,1]·exp(Qt)·[0, α]ᵀ, Q = [[−k12, k12], [k21, −(k21+α)]]
    function closedPdf(R, t) {
      if (!st.three) return R.a * Math.exp(-R.a * t);
      var a11 = -K12, a12 = K12, a21 = K21, a22 = -(K21 + R.a);
      var tr = a11 + a22, det = a11 * a22 - a12 * a21, disc = Math.sqrt(tr * tr / 4 - det);
      var l1 = tr / 2 + disc, l2 = tr / 2 - disc;
      // exp(Qt) 의 (2,2) 성분 = [(a22 − l2)e^{l1 t} − (a22 − l1)e^{l2 t}]/(l1 − l2)
      var e22 = ((a22 - l2) * Math.exp(l1 * t) - (a22 - l1) * Math.exp(l2 * t)) / (l1 - l2);
      return R.a * e22;
    }

    var rec = null;
    function regen() {
      seedv = 12345 + st.seed * 7919 + st.N * 31;
      var R = rates(), i1 = st.g * st.V / 1000;   // pS × mV = fA → pA
      var cnt = new Float32Array(NS + 1), opens = [], closes = [], openTime = 0;
      for (var c = 0; c < st.N; c++) {
        var t = 0, s;
        // 정상 상태에서 출발
        var th = theory(R);
        if (rnd() < th.po) s = 2; else s = st.three ? (rnd() < K21 / (K12 + K21) ? 0 : 1) : 1;   // 0 = C1, 1 = C2(또는 C), 2 = O
        var cStart = -1;   // 닫힘이 시작된 시각(−1 = 기록 처음부터 닫혀 있어 길이를 모름)
        while (t < TREC) {
          var d, ns;
          if (s === 2) { d = expo(R.b); ns = 1; }
          else if (s === 1) {
            if (st.three) { var tot = R.a + K21; d = expo(tot); ns = rnd() < R.a / tot ? 2 : 0; }
            else { d = expo(R.a); ns = 2; }
          } else { d = expo(K12); ns = 1; }
          var t2 = Math.min(t + d, TREC);
          if (s === 2) {
            var k0 = Math.ceil(t / DT), k1 = Math.ceil(t2 / DT);
            if (k1 > k0) { cnt[k0] += 1; cnt[Math.min(k1, NS)] -= 1; }
            openTime += t2 - t;
            if (c === 0 && t > 0 && t2 < TREC) opens.push(t2 - t);
          }
          if (c === 0 && t2 < TREC) {
            if (s !== 2 && ns === 2 && cStart >= 0) closes.push(t2 - cStart);
            if (s === 2) cStart = t2;
          }
          t = t2; s = ns;
        }
      }
      var y = new Float32Array(NS), acc = 0;
      for (var k = 0; k < NS; k++) { acc += cnt[k]; y[k] = acc * i1 + st.sd * gauss(); }
      rec = { y: y, i1: i1, R: R, th: theory(R), po: openTime / (TREC * st.N), opens: opens, closes: closes };
      draw(); readouts();
    }
    function fms(s) { var m = s * 1000; return (m < 10 ? m.toFixed(2) : m.toFixed(1)) + ' ms'; }
    function readouts() {
      var r = rec;
      rI.set((r.i1 >= 0 ? '+' : '−') + Math.abs(r.i1).toFixed(2) + ' pA');
      rP.set(r.po.toFixed(3) + ' / ' + r.th.po.toFixed(3));
      if (st.N === 1 && r.opens.length) {
        rO.set(fms(avg(r.opens)) + ' / ' + fms(r.th.mo));
        rC.set(fms(avg(r.closes)) + ' / ' + fms(r.th.mc));
      } else { rO.set('N = 1 에서만'); rC.set('N = 1 에서만'); }
      rR.set(r.R.a.toFixed(0) + ', ' + r.R.b.toFixed(0) + ' s⁻¹');
    }
    function avg(a) { var s = 0; for (var k = 0; k < a.length; k++) s += a[k]; return s / a.length; }

    var T0;
    function frame(r, xr, yr, o) {
      var T = T0, L = r.x + 46, R = r.x + r.w - (o.rpad || 8), Tp = r.y + 22, B = r.y + r.h - 34;
      var sx = o.xlog ? function (x) { return L + (Math.log10(x) - Math.log10(xr[0])) / (Math.log10(xr[1]) - Math.log10(xr[0])) * (R - L); } : function (x) { return L + (x - xr[0]) / (xr[1] - xr[0]) * (R - L); };
      var sy = function (v) { return B - (v - yr[0]) / (yr[1] - yr[0]) * (B - Tp); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Tp, R - L, B - Tp);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      (o.xt || []).forEach(function (q) { ctx.textAlign = 'center'; ctx.fillText(q[1], sx(q[0]), B + 13); });
      (o.yt || []).forEach(function (q) { ctx.textAlign = 'right'; ctx.fillText(q[1], L - 4, sy(q[0]) + 4); ctx.save(); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(L, sy(q[0])); ctx.lineTo(R, sy(q[0])); ctx.stroke(); ctx.restore(); });
      ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(o.xlab, (L + R) / 2, B + 27);
      ctx.save(); ctx.translate(r.x + 10, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(o.ylab, 0, 0); ctx.restore();
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(o.title, L, r.y + 14);
      return { sx: sx, sy: sy, L: L, R: R, Tp: Tp, B: B };
    }
    function clip(f) { ctx.save(); ctx.beginPath(); ctx.rect(f.L, f.Tp, f.R - f.L, f.B - f.Tp); ctx.clip(); }
    function nice(span) { var raw = span / 4, m = Math.pow(10, Math.floor(Math.log10(raw))), q = raw / m; return (q < 1.5 ? 1 : q < 3 ? 2 : q < 7 ? 5 : 10) * m; }
    function ticks(lo, hi) { var s = nice(hi - lo), out = []; for (var v = Math.ceil(lo / s) * s; v <= hi + 1e-9; v += s) out.push([v, String(+v.toFixed(6))]); return out; }

    function dwellPanel(r, data, pdf, mean, title, col) {
      var T = T0;
      var lo = 1e-4, hi = 1;   // 0.1 ms ~ 1 s
      var nb = 32, lb = Math.log(hi / lo) / nb, H = new Array(nb).fill(0);
      data.forEach(function (d) { var k = Math.floor(Math.log(d / lo) / lb); if (k >= 0 && k < nb) H[k]++; });
      var n = data.length, th = [], ymax = 1;
      for (var j = 0; j <= 200; j++) { var t = lo * Math.exp(j / 200 * Math.log(hi / lo)); var e = n * pdf(t) * t * lb; th.push([t, e]); ymax = Math.max(ymax, e); }
      H.forEach(function (h) { ymax = Math.max(ymax, h); });
      ymax = Math.sqrt(ymax) * 1.1;   // 세로는 제곱근 눈금(작은 봉우리도 보이게)
      var yt = [[0, '0']]; var top = ymax * ymax, s = nice(top);
      for (var v = s; v <= top; v += s) yt.push([Math.sqrt(v), String(+v.toFixed(0))]);
      var f = frame(r, [lo, hi], [0, ymax], { xlog: true, title: title, xlab: '시간 (ms, 로그)', ylab: '사건 수 (√ 눈금)', xt: [[1e-4, '0.1'], [1e-3, '1'], [1e-2, '10'], [1e-1, '100'], [1, '1000']], yt: yt });
      clip(f);
      for (var k = 0; k < nb; k++) {
        var x0 = f.sx(lo * Math.exp(k * lb)), x1 = f.sx(lo * Math.exp((k + 1) * lb)), yy = f.sy(Math.sqrt(H[k]));
        ctx.fillStyle = col; ctx.globalAlpha = 0.35; ctx.fillRect(x0 + 0.5, yy, x1 - x0 - 1, f.B - yy); ctx.globalAlpha = 1;
      }
      ctx.beginPath(); th.forEach(function (q, j) { var X = f.sx(q[0]), Y = f.sy(Math.sqrt(q[1])); if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText(n + '개', f.R - 4, f.Tp + 13);
    }

    function draw() {
      if (!rec) return;
      var T = T0 = api.tokens(), w = cv.w, h = cv.h, stk = w < 560;
      ctx.clearRect(0, 0, w, h);
      var top = stk ? { x: 0, y: 0, w: w, h: h * 0.3 } : { x: 0, y: 0, w: w, h: h * 0.47 };
      var bs = [];
      if (stk) for (var q = 0; q < 3; q++) bs.push({ x: 0, y: h * 0.3 + q * h * 0.7 / 3, w: w, h: h * 0.7 / 3 });
      else for (var q2 = 0; q2 < 3; q2++) bs.push({ x: q2 * w / 3, y: h * 0.5, w: w / 3, h: h * 0.5 });
      var r = rec, i1 = r.i1, N = st.N;
      var ymin = Math.min(0, N * i1) - 3 * st.sd - 0.3, ymax = Math.max(0, N * i1) + 3 * st.sd + 0.3;
      // 1) 기록
      var nw = Math.round(WIN / DT), k0 = Math.floor(st.off / DT) % (NS - nw);
      var f = frame(top, [0, WIN * 1000], [ymin, ymax], { title: '전류 기록(' + (st.off).toFixed(1) + ' s 부터 100 ms)', xlab: '시간 (ms)', ylab: 'i (pA)', xt: ticks(0, 100), yt: ticks(ymin, ymax), rpad: 70 });
      clip(f);
      ctx.strokeStyle = T.figLine; ctx.setLineDash([4, 4]);
      for (var m = 0; m <= N; m++) { ctx.beginPath(); ctx.moveTo(f.L, f.sy(m * i1)); ctx.lineTo(f.R, f.sy(m * i1)); ctx.stroke(); }
      ctx.setLineDash([]);
      ctx.beginPath();
      for (var k = 0; k < nw; k++) { var X = f.sx(k * DT * 1000), Y = f.sy(r.y[k0 + k]); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      var lastY = 1e9;
      for (var m2 = 0; m2 <= N; m2++) { var yl = f.sy(m2 * i1) + 4; if (Math.abs(yl - lastY) < 12) continue; lastY = yl; ctx.fillText(m2 === 0 ? '모두 닫힘' : m2 + '개 열림', f.R + 5, yl); }
      // 2) 진폭 히스토그램
      var nb = 60, bw = (ymax - ymin) / nb, H = new Array(nb).fill(0);
      for (var j = 0; j < NS; j++) { var kk = Math.floor((r.y[j] - ymin) / bw); if (kk >= 0 && kk < nb) H[kk]++; }
      var sd = Math.max(st.sd, 0.02), po = r.th.po, curve = [], dmax = 0;
      function binom(n, k2) { var c = 1; for (var z = 0; z < k2; z++) c = c * (n - z) / (z + 1); return c; }
      for (var j2 = 0; j2 <= 300; j2++) {
        var v = ymin + (ymax - ymin) * j2 / 300, d = 0;
        for (var m3 = 0; m3 <= N; m3++) d += binom(N, m3) * Math.pow(po, m3) * Math.pow(1 - po, N - m3) * Math.exp(-Math.pow(v - m3 * i1, 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI));
        curve.push([v, d]); dmax = Math.max(dmax, d);
      }
      H.forEach(function (hh) { dmax = Math.max(dmax, hh / NS / bw); });
      var f2 = frame(bs[0], [ymin, ymax], [0, dmax * 1.08], { title: '진폭 히스토그램(10 s)', xlab: '전류 (pA)', ylab: '확률 밀도', xt: ticks(ymin, ymax), yt: [[0, '0']] });
      clip(f2);
      for (var k2 = 0; k2 < nb; k2++) {
        var x0 = f2.sx(ymin + k2 * bw), x1 = f2.sx(ymin + (k2 + 1) * bw), yy = f2.sy(H[k2] / NS / bw);
        ctx.fillStyle = T.figBlue; ctx.globalAlpha = 0.35; ctx.fillRect(x0, yy, x1 - x0 - 0.5, f2.B - yy); ctx.globalAlpha = 1;
      }
      ctx.beginPath(); curve.forEach(function (q3, j3) { var X3 = f2.sx(q3[0]), Y3 = f2.sy(q3[1]); if (j3) ctx.lineTo(X3, Y3); else ctx.moveTo(X3, Y3); });
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      // 3), 4) 머무는 시간
      if (N === 1 && r.opens.length > 5) {
        dwellPanel(bs[1], r.opens, function (t) { return r.R.b * Math.exp(-r.R.b * t); }, r.th.mo, '열린 시간', T.figGreen);
        dwellPanel(bs[2], r.closes, function (t) { return closedPdf(r.R, t); }, r.th.mc, '닫힌 시간', T.figAmber);
      } else {
        [bs[1], bs[2]].forEach(function (b, z) {
          ctx.fillStyle = T.figPanel; ctx.fillRect(b.x + 46, b.y + 22, b.w - 54, b.h - 56);
          ctx.strokeStyle = T.figLine; ctx.strokeRect(b.x + 46, b.y + 22, b.w - 54, b.h - 56);
          ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
          ctx.fillText(z ? '닫힌 시간' : '열린 시간', b.x + 46, b.y + 14);
          ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
          var cxp = b.x + 46 + (b.w - 54) / 2, cyp = b.y + 22 + (b.h - 56) / 2;
          if (N > 1) { ctx.fillText('통로가 여럿이면 어느 통로가', cxp, cyp - 8); ctx.fillText('여닫혔는지 가를 수 없다(N = 1)', cxp, cyp + 10); }
          else { ctx.fillText('사건이 너무 적다', cxp, cyp); }
        });
      }
    }
    var loop = api.loop(function (dt) {
      if (!st.flow) return;
      st.off = (st.off + dt * 0.02) % (TREC - WIN);   // 1 초에 20 ms 씩 흘러감
      draw();
    });
    if (!st.flow) loop.pause();
    api.onResize(draw);
    regen();
  },
});
