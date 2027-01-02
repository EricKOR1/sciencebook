/* 분석화학 8 질량 분석법: 비행 시간(TOF) 분석기와 리플렉트론 + 사중극자 질량 필터(마티외 안정 영역) */
Sims.register('mj-tof-quadrupole', {
  title: '비행 시간 분석기와 사중극자 — m/z를 시간과 안정성으로 가르기',
  caption: '[비행 시간] 가속 전압·비행관 길이·처음 운동 에너지 퍼짐을 바꾸고 이온을 발사해 보자. t = L√(m/2zeV)이므로 V = 20 kV, L = 1.50 m에서 m/z 1000은 24.15 µs에 닿는다(예제 10). ' +
    '에너지 퍼짐이 크면 직선형에서는 도착 시간이 퍼져 m/z 1000과 1001이 겹치지만(분해능 상한 R = U/ΔU), 리플렉트론을 켜면 에너지가 큰 이온이 거울 깊숙이 들어갔다 나와 늦어지므로 봉우리가 좁아진다. ' +
    '[사중극자] U/V 비와 라디오파 진폭 V를 바꾸면 각 m/z의 점 (a, q)가 주사선 위에서 움직이고, 안정 영역 안에 든 m/z만 막대 사이를 통과한다(궤적은 마티외 방정식을 수치 적분). ' +
    '사중극자 궤적은 처음 위치 0.03 r₀, 처음 가로 속도 0에서 시작한다. 가정: TOF 이온은 한 점에서 출발하고 처음 에너지는 zeV와 zeV + ΔU 사이에 고르게 퍼진다. 이온 펄스·검출기의 시간 폭은 반치 전폭 1 ns로 고정했다. 리플렉트론은 균일한 감속 전기장 한 단(1차 에너지 집속 조건)이다. 사중극자는 r₀ = 4 mm, 1.2 MHz로 가정했다.',
  init: function (api) {
    var E = 1.602e-19, U = 1.6605e-27;
    var st = { tab: 'tof', V: 20, L: 1.5, dU: 10, refl: false, set: [1000, 1001], tau: 1e9, running: false,
      lam: 0.166, Vrf: 437, sel: 3 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.62; }, label: '비행 시간 분석기 또는 사중극자 그림' });
    var ctx = cv.ctx;
    var r1 = api.readout(''), r2 = api.readout(''), r3 = api.readout(''), r4 = api.readout('');
    // 탭
    var tg = api.group();
    var bT = api.button('비행 시간(TOF)', function () { setTab('tof'); }, { parent: tg, toggle: true, pressed: true });
    var bQ = api.button('사중극자', function () { setTab('quad'); }, { parent: tg, toggle: true, pressed: false });
    // TOF 조작
    var gT = api.group();
    gT.style.display = 'flex'; gT.style.flexWrap = 'wrap'; gT.style.gap = '0.6rem 1.2rem'; gT.style.alignItems = 'center';
    api.slider({ parent: gT, id: 'mj-tof-quadrupole-V', label: '가속 전압 V', min: 5, max: 30, step: 0.5, value: st.V,
      format: function (v) { return v.toFixed(1) + ' kV'; }, onInput: function (v) { st.V = v; recalc(); } });
    api.slider({ parent: gT, id: 'mj-tof-quadrupole-L', label: '비행관 길이 L', min: 0.5, max: 3, step: 0.05, value: st.L,
      format: function (v) { return v.toFixed(2) + ' m'; }, onInput: function (v) { st.L = v; recalc(); } });
    api.slider({ parent: gT, id: 'mj-tof-quadrupole-dU', label: '처음 에너지 퍼짐 ΔU', min: 0, max: 20, step: 0.5, value: st.dU,
      format: function (v) { return v.toFixed(1) + ' eV'; }, onInput: function (v) { st.dU = v; recalc(); } });
    var bR = api.button('리플렉트론 끔', function (b) { st.refl = !st.refl; b.textContent = st.refl ? '리플렉트론 켬' : '리플렉트론 끔'; b.setAttribute('aria-pressed', st.refl ? 'true' : 'false'); recalc(); }, { parent: gT, toggle: true, pressed: false });
    api.button('m/z 1000 · 1001', function () { setSet([1000, 1001]); }, { parent: gT });
    api.button('m/z 200 · 500 · 1000', function () { setSet([200, 500, 1000]); }, { parent: gT });
    var inp = api.el('input'); inp.type = 'text'; inp.value = '400, 401'; inp.id = 'mj-tof-quadrupole-list'; inp.setAttribute('aria-label', 'm/z 목록(쉼표로 구분)');
    inp.style.width = '8.5em'; inp.style.font = 'inherit'; inp.style.padding = '0.2rem 0.4rem';
    gT.appendChild(inp);
    api.button('목록 적용', function () {
      var a = inp.value.split(/[,\s]+/).map(Number).filter(function (x) { return x >= 1 && x <= 100000; }).slice(0, 6);
      if (a.length) setSet(a);
    }, { parent: gT });
    api.button('발사', function () { st.tau = 0; L.play(); }, { parent: gT, primary: true });
    // 사중극자 조작
    var gQ = api.group();
    gQ.style.display = 'none'; gQ.style.flexWrap = 'wrap'; gQ.style.gap = '0.6rem 1.2rem'; gQ.style.alignItems = 'center';
    api.slider({ parent: gQ, id: 'mj-tof-quadrupole-lam', label: 'U/V 비', min: 0, max: 0.168, step: 0.001, value: st.lam,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.lam = v; drawQ(); } });
    api.slider({ parent: gQ, id: 'mj-tof-quadrupole-Vrf', label: '라디오파 진폭 V', min: 50, max: 1000, step: 1, value: st.Vrf,
      format: function (v) { return v.toFixed(0) + ' V'; }, onInput: function (v) { st.Vrf = v; drawQ(); } });
    var MZ = [69, 131, 219, 264, 414, 502];
    var qb = MZ.map(function (m, i) {
      return api.button('궤적 m/z ' + m, function () { st.sel = i; qb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); drawQ(); }, { parent: gQ, toggle: true, pressed: i === st.sel });
    });

    function setTab(t) {
      st.tab = t; bT.setAttribute('aria-pressed', t === 'tof' ? 'true' : 'false'); bQ.setAttribute('aria-pressed', t === 'quad' ? 'true' : 'false');
      gT.style.display = t === 'tof' ? 'flex' : 'none'; gQ.style.display = t === 'quad' ? 'flex' : 'none';
      if (t === 'quad') { L.pause(); drawQ(); } else { recalc(); }
    }
    function setSet(a) { st.set = a.slice().sort(function (x, y) { return x - y; }); st.tau = 0; recalc(); L.play(); }

    /* ───── TOF 물리 ───── */
    var SIG = 1e-9 / 2.3548; // 시간 폭(반치 전폭 1 ns)
    function tArr(m, Uj) { // m: u, Uj: J (전체 운동 에너지)
      var mk = m * U, U0 = st.V * 1e3 * E;
      var t = st.L * Math.sqrt(mk / (2 * Uj));
      if (st.refl) t += st.L * Math.sqrt(2 * mk * Uj) / (2 * U0);
      return t;
    }
    var calc = [];
    function energies(n) { var a = [], U0 = st.V * 1e3 * E; for (var i = 0; i < n; i++) a.push(U0 + (n === 1 ? 0.5 : i / (n - 1)) * st.dU * E); return a; }
    function recalc() {
      var Es = energies(st.dU > 0 ? 241 : 1);
      calc = st.set.map(function (m) {
        var ts = Es.map(function (Uj) { return tArr(m, Uj); });
        var tmin = Math.min.apply(null, ts), tmax = Math.max.apply(null, ts);
        return { m: m, ts: ts, tmin: tmin, tmax: tmax, tc: tArr(m, st.V * 1e3 * E + st.dU * E / 2) };
      });
      // 반치 전폭(수치)
      calc.forEach(function (o) {
        var a = o.tmin - 5 * SIG, b = o.tmax + 5 * SIG, n = 600, best = 0, xs = [], ys = [];
        for (var i = 0; i <= n; i++) { var t = a + (b - a) * i / n, y = dens(o, t); xs.push(t); ys.push(y); if (y > best) best = y; }
        var lo = null, hi = null;
        for (var j = 0; j <= n; j++) if (ys[j] >= best / 2) { if (lo === null) lo = xs[j]; hi = xs[j]; }
        o.fw = hi - lo; o.peak = best;
      });
      draw();
    }
    function dens(o, t) {
      var s = 0, ts = o.ts;
      for (var i = 0; i < ts.length; i++) { var d = (t - ts[i]) / SIG; if (d > -6 && d < 6) s += Math.exp(-0.5 * d * d); }
      return s / ts.length;
    }
    function fmtT(t) { return t < 1e-6 ? (t * 1e9).toFixed(1) + ' ns' : (t * 1e6).toFixed(2) + ' µs'; }

    function drawTOF() {
      var T = api.tokens(), w = cv.w, H = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, H);
      ctx.font = '13px ' + T.fontBody;
      var cols = [T.figBlue, T.figRed, T.figGreen, T.figViolet, T.figAmber, T.figTeal];
      var last = calc[calc.length - 1], prev = calc.length > 1 ? calc[calc.length - 2] : null;
      var Rv = last.tc / (2 * last.fw);
      // 읽기값
      var ref = calc.filter(function (o) { return o.m === 1000; })[0] || last;
      rd[0].textContent = 'm/z ' + ref.m + ' 비행 시간(U = zeV) ';
      r1.set(fmtT(tArr(ref.m, st.V * 1e3 * E)));
      rd[1].textContent = '도착 시간 폭 Δt(반치 전폭) '; r2.set(fmtT(last.fw));
      rd[2].textContent = '분해능 R = t/2Δt '; r3.set(Rv >= 1e5 ? '10⁵ 이상' : Rv.toFixed(0) + (st.dU > 0 ? '  (U/ΔU = ' + (st.V * 1000 / st.dU).toFixed(0) + ')' : ''));
      var resolved = '—';
      if (prev) {
        var a = prev.tc, b = last.tc, mid = 0, minv = 1e9;
        for (var i = 0; i <= 200; i++) { var t = a + (b - a) * i / 200, v = dens(prev, t) / prev.peak + dens(last, t) / last.peak; if (v < minv) minv = v; }
        var pk = 1 + dens(prev, b) / prev.peak;
        resolved = (last.m - prev.m) + ' u 차이: ' + (minv / pk < 0.5 ? '갈림(골 ' + Math.round(minv / pk * 100) + ' %)' : '겹침');
      }
      rd[3].textContent = '두 봉우리 '; r4.set(resolved);
      // 위: 비행관
      var tx0 = 30, tx1 = w - 30, ty = 30, tubeH = narrow ? H * 0.32 : H * 0.36;
      var Ld = st.L;
      var maxDepth = st.refl ? Ld / 4 * (1 + st.dU / (st.V * 1000)) : 0;
      var span = st.refl ? Ld / 2 + maxDepth : Ld;
      var sxl = function (s) { return tx0 + 40 + (tx1 - tx0 - 80) * s / span; };
      var yTop = ty + tubeH * 0.30, yBot = ty + tubeH * 0.78;
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2;
      ctx.strokeRect(tx0 + 40, ty + 6, tx1 - tx0 - 80, tubeH - 6);
      ctx.fillStyle = T.figSoftViolet; ctx.fillRect(tx0, yTop - 14, 40, 28);
      ctx.strokeStyle = T.figViolet; ctx.strokeRect(tx0, yTop - 14, 40, 28);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('이온원·가속', tx0, ty + 2 + tubeH + 14);
      var detX, detY;
      if (st.refl) {
        var xm = sxl(Ld / 2);
        ctx.fillStyle = T.figSoftAmber; ctx.fillRect(xm, ty + 6, tx1 - 40 - xm, tubeH - 6);
        ctx.fillStyle = T.figAmber; ctx.textAlign = 'center';
        ctx.fillText('리플렉트론(감속 전기장)', (xm + tx1 - 40) / 2, ty + 22);
        detX = tx0 + 20; detY = yBot;
        ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figLine;
        ctx.beginPath(); ctx.moveTo(sxl(0), yTop); ctx.lineTo(xm, (yTop + yBot) / 2); ctx.lineTo(sxl(0), yBot); ctx.stroke(); ctx.setLineDash([]);
      } else {
        detX = tx1 - 20; detY = yTop;
      }
      ctx.fillStyle = T.figSoftGreen; ctx.fillRect(detX - 14, detY - 14, 28, 28);
      ctx.strokeStyle = T.figGreen; ctx.strokeRect(detX - 14, detY - 14, 28, 28);
      ctx.fillStyle = T.figGreen; ctx.textAlign = 'center'; ctx.fillText('검출기', detX, detY + 30);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('무전기장 비행관 L = ' + st.L.toFixed(2) + ' m' + (st.refl ? ' (가는 길 + 오는 길)' : ''), (tx0 + tx1) / 2, ty + tubeH + 14);
      // 이온 점
      var tauSec = st.tau;
      calc.forEach(function (o, k) {
        var mk = o.m * U, U0 = st.V * 1e3 * E;
        var nd = 9;
        for (var i = 0; i < nd; i++) {
          var Uj = U0 + (nd === 1 ? 0.5 : i / (nd - 1)) * st.dU * E, v = Math.sqrt(2 * Uj / mk);
          var x, y, done = false, t = tauSec;
          if (!st.refl) {
            var s = v * t; if (s >= Ld) { s = Ld; done = true; }
            x = sxl(s) * (Ld > 0 ? 1 : 1); y = yTop;
            if (done) x = detX;
          } else {
            var t1 = Ld / 2 / v, acc = 4 * U0 / Ld / mk, tm = 2 * v / acc;
            if (t < t1) { x = sxl(v * t); y = yTop + (yBot - yTop) / 2 * (v * t) / (Ld / 2) * 0.0; y = yTop + ((yBot - yTop) / 2) * (v * t / (Ld / 2)); }
            else if (t < t1 + tm) { var tt = t - t1, d = v * tt - 0.5 * acc * tt * tt; x = sxl(Ld / 2 + d); y = (yTop + yBot) / 2; }
            else { var s2 = v * (t - t1 - tm); if (s2 >= Ld / 2) { s2 = Ld / 2; done = true; } x = sxl(Ld / 2 - s2); y = (yTop + yBot) / 2 + ((yBot - yTop) / 2) * (s2 / (Ld / 2)); }
            if (done) { x = detX; y = detY; }
          }
          ctx.fillStyle = cols[k % cols.length]; ctx.globalAlpha = 0.8;
          ctx.beginPath(); ctx.arc(x, y + (k - (calc.length - 1) / 2) * 4, 3.2, 0, 6.3); ctx.fill();
        }
      });
      ctx.globalAlpha = 1;
      ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.font = '12px ' + T.fontBody;
      var tEndD = Math.max.apply(null, calc.map(function (o) { return o.tmax; }));
      ctx.fillText('경과 ' + (Math.min(tauSec, tEndD) * 1e6).toFixed(2) + ' µs', tx1, ty - 8);
      // 아래: 스펙트럼
      var by0 = ty + tubeH + 40, by1 = H - 34;
      var bw = narrow ? w - 60 : (w - 90) / 2;
      var ax0 = 46, ax1 = ax0 + bw, zx0 = narrow ? 46 : ax1 + 44, zx1 = narrow ? w - 14 : w - 14;
      var sy0 = by0, sy1 = narrow ? by0 + (by1 - by0) * 0.45 : by1;
      var zy0 = narrow ? sy1 + 40 : by0, zy1 = by1;
      var tAll = Math.max.apply(null, calc.map(function (o) { return o.tmax; })) * 1.12;
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(ax0, sy0); ctx.lineTo(ax0, sy1); ctx.lineTo(ax1, sy1); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontBody;
      var stepT = niceStep(tAll * 1e6 / 5);
      for (var tk = 0; tk <= tAll * 1e6 + 1e-9; tk += stepT) { var X = ax0 + (ax1 - ax0) * tk / (tAll * 1e6); ctx.fillText(+tk.toFixed(2) + '', X, sy1 + 14); }
      ctx.font = '12px ' + T.fontBody; ctx.fillText('도착 시간 (µs) — 전체', (ax0 + ax1) / 2, sy1 + 28);
      calc.forEach(function (o, k) {
        var arrived = st.tau >= o.tmin;
        var X = ax0 + (ax1 - ax0) * o.tc / tAll;
        ctx.strokeStyle = cols[k % cols.length]; ctx.lineWidth = 2.4; ctx.globalAlpha = arrived ? 1 : 0.2;
        ctx.beginPath(); ctx.moveTo(X, sy1); ctx.lineTo(X, sy0 + 18 + (calc.length > 1 && k % 2 ? 14 : 0)); ctx.stroke();
        ctx.fillStyle = cols[k % cols.length]; ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontBody;
        ctx.fillText(String(o.m), X, sy0 + 12 + (calc.length > 1 && k % 2 ? 14 : 0));
      });
      ctx.globalAlpha = 1;
      // 확대(마지막 두 봉우리)
      var c0 = prev ? (prev.tc + last.tc) / 2 : last.tc;
      var hw = Math.max(prev ? (last.tc - prev.tc) * 1.6 : 0, (last.tmax - last.tmin) * 1.5 + 4 * SIG, 6e-9);
      if (prev) hw = Math.max(hw, (last.tc - prev.tc) / 2 + (last.tmax - last.tmin) + 4 * SIG);
      var za = c0 - hw, zb = c0 + hw;
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(zx0, zy0); ctx.lineTo(zx0, zy1); ctx.lineTo(zx1, zy1); ctx.stroke();
      var arrivedAll = st.tau >= last.tmax;
      var shown = prev ? [prev, last] : [last];
      var sum = [];
      for (var i2 = 0; i2 <= 300; i2++) {
        var t2 = za + (zb - za) * i2 / 300, v2 = 0;
        shown.forEach(function (o) { v2 += st.tau >= o.tmin ? dens(o, t2) / o.peak : 0; });
        sum.push(v2);
      }
      var mx = Math.max(1.05, Math.max.apply(null, sum));
      ctx.strokeStyle = T.figAccent; ctx.lineWidth = 2; ctx.beginPath();
      sum.forEach(function (v3, i3) { var X = zx0 + (zx1 - zx0) * i3 / 300, Y = zy1 - (zy1 - zy0 - 22) * v3 / mx; if (i3) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      [za, c0, zb].forEach(function (t3, i4) { var X = zx0 + (zx1 - zx0) * i4 / 2; ctx.textAlign = ['left', 'center', 'right'][i4]; ctx.fillText((t3 * 1e6).toFixed(3), X, zy1 + 14); });
      ctx.textAlign = 'center';
      ctx.font = '12px ' + T.fontBody;
      ctx.fillText('확대: ' + shown.map(function (o) { return 'm/z ' + o.m; }).join(' · ') + ' (µs, 폭 ' + fmtT(zb - za) + ')', (zx0 + zx1) / 2, zy1 + 28);
      shown.forEach(function (o) {
        var X = zx0 + (zx1 - zx0) * (o.tc - za) / (zb - za);
        ctx.fillStyle = cols[calc.indexOf(o) % cols.length]; ctx.textAlign = 'center';
        ctx.fillText(String(o.m), X, zy0 + 12);
      });
      if (!arrivedAll) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText('이온이 도착하면 그려진다', (zx0 + zx1) / 2, (zy0 + zy1) / 2); }
    }
    function niceStep(x) { var p = Math.pow(10, Math.floor(Math.log10(x))), m = x / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
    var rd = [].slice.call(api.readouts.querySelectorAll('span')).map(function (s) { return s.firstChild; });

    /* ───── 사중극자 ───── */
    var KQ = 4 * E / (U * 0.004 * 0.004 * Math.pow(2 * Math.PI * 1.2e6, 2)); // q = KQ·V/m(u)
    function stableMath(a, q) { // 마티외 x'' + (a − 2q cos 2ξ)x = 0 의 단일 주기 전달 행렬 대각합
      var n = 120, hh = Math.PI / n;
      function run(x, v) {
        var xi = 0;
        for (var i = 0; i < n; i++) {
          var f1 = function (s, x0) { return -(a - 2 * q * Math.cos(2 * s)) * x0; };
          var k1x = v, k1v = f1(xi, x);
          var k2x = v + hh / 2 * k1v, k2v = f1(xi + hh / 2, x + hh / 2 * k1x);
          var k3x = v + hh / 2 * k2v, k3v = f1(xi + hh / 2, x + hh / 2 * k2x);
          var k4x = v + hh * k3v, k4v = f1(xi + hh, x + hh * k3x);
          x += hh / 6 * (k1x + 2 * k2x + 2 * k3x + k4x); v += hh / 6 * (k1v + 2 * k2v + 2 * k3v + k4v); xi += hh;
        }
        return [x, v];
      }
      var s1 = run(1, 0), s2 = run(0, 1);
      return Math.abs(s1[0] + s2[1]) < 2;
    }
    function bothStable(a, q) { return stableMath(a, q) && stableMath(-a, q); }
    var QS = [], AUP = [];
    for (var qq = 0.005; qq <= 0.92; qq += 0.005) {
      var lo = 0, hi = 0.4, ok = bothStable(1e-4, qq);
      if (!ok) { QS.push(qq); AUP.push(-1); continue; }
      for (var it = 0; it < 22; it++) { var md = (lo + hi) / 2; if (bothStable(md, qq)) lo = md; else hi = md; }
      QS.push(qq); AUP.push(lo);
    }
    function aUp(q) { if (q <= 0 || q > 0.92) return -1; var i = Math.min(QS.length - 2, Math.max(0, Math.floor(q / 0.005) - 1)); var t = (q - QS[i]) / 0.005; return AUP[i] + (AUP[i + 1] - AUP[i]) * t; }
    function inside(a, q) { var u = aUp(q); return u > 0 && a <= u; }
    function traj(a, q) {
      var out = [], x = 0.03, vx = 0.0, y = 0.03, vy = 0.0, xi = 0, hh = Math.PI / 40, n = 40 * 40, hit = false;
      for (var i = 0; i < n; i++) {
        var fx = function (s, p) { return -(a - 2 * q * Math.cos(2 * s)) * p; }, fy = function (s, p) { return (a - 2 * q * Math.cos(2 * s)) * p; };
        var k1 = [vx, fx(xi, x), vy, fy(xi, y)];
        var k2 = [vx + hh / 2 * k1[1], fx(xi + hh / 2, x + hh / 2 * k1[0]), vy + hh / 2 * k1[3], fy(xi + hh / 2, y + hh / 2 * k1[2])];
        var k3 = [vx + hh / 2 * k2[1], fx(xi + hh / 2, x + hh / 2 * k2[0]), vy + hh / 2 * k2[3], fy(xi + hh / 2, y + hh / 2 * k2[2])];
        var k4 = [vx + hh * k3[1], fx(xi + hh, x + hh * k3[0]), vy + hh * k3[3], fy(xi + hh, y + hh * k3[2])];
        x += hh / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); vx += hh / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
        y += hh / 6 * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]); vy += hh / 6 * (k1[3] + 2 * k2[3] + 2 * k3[3] + k4[3]);
        xi += hh; out.push([xi, x, y]);
        if (Math.abs(x) > 1 || Math.abs(y) > 1) { hit = true; break; }
      }
      return { pts: out, hit: hit, end: n * hh };
    }
    function window_(lam) {
      // 주사선 a = 2λq 이 안정 영역 안에 있는 q 구간
      var qlo = null, qhi = null;
      for (var q = 0.3; q <= 0.92; q += 0.0005) { if (inside(2 * lam * q, q)) { if (qlo === null) qlo = q; qhi = q; } }
      return qlo === null ? null : [qlo, qhi];
    }
    function drawQ() {
      var T = api.tokens(), w = cv.w, H = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, H);
      var px0 = 54, px1 = narrow ? w - 16 : w * 0.5 - 10, py0 = 20, py1 = narrow ? H * 0.48 : H - 46;
      var qmax = 1.0, amax = 0.3;
      var sx = function (q) { return px0 + (px1 - px0) * q / qmax; }, sy = function (a) { return py1 - (py1 - py0) * a / amax; };
      // 안정 영역
      ctx.fillStyle = T.figSoftGreen; ctx.beginPath(); ctx.moveTo(sx(0), sy(0));
      for (var i = 0; i < QS.length; i++) if (AUP[i] > 0) ctx.lineTo(sx(QS[i]), sy(AUP[i]));
      ctx.lineTo(sx(0.908), sy(0)); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.strokeRect(px0, py0, px1 - px0, py1 - py0);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      [0, 0.2, 0.4, 0.6, 0.8, 1.0].forEach(function (q) { ctx.fillText(q.toFixed(1), sx(q), py1 + 14); });
      ctx.textAlign = 'right'; [0, 0.1, 0.2, 0.3].forEach(function (a) { ctx.fillText(a.toFixed(1), px0 - 5, sy(a) + 4); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('q = 4zeV / (m r₀² Ω²)', (px0 + px1) / 2, py1 + 30);
      ctx.save(); ctx.translate(16, (py0 + py1) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('a = 8zeU / (m r₀² Ω²)', 0, 0); ctx.restore();
      ctx.fillStyle = T.figGreen; ctx.textAlign = 'left'; ctx.fillText('안정 영역(x·y 모두)', sx(0.42), sy(0.025));
      // 주사선
      var lam = st.lam;
      ctx.strokeStyle = T.figAccent; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(sx(0), sy(0)); var qe = Math.min(qmax, amax / (2 * lam + 1e-9)); ctx.lineTo(sx(qe), sy(2 * lam * qe)); ctx.stroke(); ctx.setLineDash([]);
      // 각 m/z 점
      var cols = [T.figBlue, T.figRed, T.figViolet, T.figAmber, T.figTeal, T.figInk];
      MZ.forEach(function (m, k) {
        var q = KQ * st.Vrf / m, a = 2 * lam * q;
        if (q > qmax || a > amax) return;
        var ins = inside(a, q);
        ctx.fillStyle = ins ? T.figGreen : T.figRed;
        ctx.beginPath(); ctx.arc(sx(q), sy(a), k === st.sel ? 6 : 4.5, 0, 6.3); ctx.fill();
        if (k === st.sel) { ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.stroke(); }
        ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText(String(m), sx(q), sy(a) - 9 - (k % 2) * 11);
      });
      // 통과 창
      var win = window_(lam), passTxt;
      if (win) { var mHi = KQ * st.Vrf / win[0], mLo = KQ * st.Vrf / win[1]; passTxt = 'm/z ' + mLo.toFixed(1) + ' ~ ' + mHi.toFixed(1) + ' (폭 ' + (mHi - mLo).toFixed(1) + ')'; }
      else passTxt = '없음(주사선이 꼭짓점 위)';
      rd[0].textContent = '통과하는 m/z 창 '; r1.set(passTxt);
      rd[1].textContent = '꼭짓점(q 0.706)에 놓인 m/z '; r2.set((KQ * st.Vrf / 0.706).toFixed(1));
      var mS = MZ[st.sel], qS = KQ * st.Vrf / mS, aS = 2 * lam * qS;
      rd[2].textContent = 'm/z ' + mS + '의 (a, q) '; r3.set('(' + aS.toFixed(3) + ', ' + qS.toFixed(3) + ')');
      // 궤적
      var tr = traj(aS, qS);
      rd[3].textContent = '궤적 '; r4.set(tr.hit ? '불안정: 막대에 부딪힘' : '안정: 끝까지 통과');
      var gx0 = narrow ? 54 : w * 0.5 + 40, gx1 = w - 14, gy0 = narrow ? H * 0.48 + 50 : 20, gy1 = H - 46;
      var gh = (gy1 - gy0 - 14) / 2;
      ['x 방향(+ 막대 쪽)', 'y 방향(− 막대 쪽)'].forEach(function (lab, j) {
        var top = gy0 + j * (gh + 14), mid = top + gh / 2;
        ctx.fillStyle = T.figSoftAmber; ctx.fillRect(gx0, top, gx1 - gx0, 5); ctx.fillRect(gx0, top + gh - 5, gx1 - gx0, 5);
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.strokeRect(gx0, top, gx1 - gx0, gh);
        ctx.setLineDash([3, 4]); ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(gx0, mid); ctx.lineTo(gx1, mid); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText('+r₀', gx0 - 4, top + 9); ctx.fillText('0', gx0 - 4, mid + 4); ctx.fillText('−r₀', gx0 - 4, top + gh);
        ctx.strokeStyle = tr.hit ? T.figRed : T.figGreen; ctx.lineWidth = 1.6; ctx.beginPath();
        tr.pts.forEach(function (p, i5) { var X = gx0 + (gx1 - gx0) * p[0] / tr.end, Y = mid - (gh / 2 - 3) * p[1 + j]; if (i5) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
        ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody; ctx.fillText(lab, gx0 + 6, top + 18);
      });
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('라디오파 40주기 동안의 궤적 (m/z ' + mS + ')', (gx0 + gx1) / 2, gy1 + 18);
    }

    function draw() { if (st.tab === 'tof') drawTOF(); else drawQ(); }
    var L = api.loop(function (dt) {
      if (st.tab !== 'tof') { L.pause(); return; }
      var tEnd = Math.max.apply(null, calc.map(function (o) { return o.tmax; })) * 1.02;
      st.tau += dt * tEnd / 3.0;
      if (st.tau >= tEnd) { st.tau = 1e9; draw(); L.pause(); return; }
      draw();
    });
    api.onResize(draw);
    recalc();
    if (!api.reduced) { st.tau = 0; } else { st.tau = 1e9; }
    draw();
  },
});
