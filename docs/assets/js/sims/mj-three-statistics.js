/* 열·통계물리학 5 양자 통계: 세 통계 비교기 — FD·BE·볼츠만의 평균 채움수와 g(ε)n̄(ε), 입자 수 고정 시 μ(T) */
Sims.register('mj-three-statistics', {
  title: '세 통계 비교기: 페르미–디랙, 보스–아인슈타인, 볼츠만',
  caption: '온도 k_BT/ε₀ 와 화학 퍼텐셜 μ/ε₀ 를 바꾸며 세 분포의 평균 채움수(위)를 겹쳐 보고, 아래 칸에서 고른 분포의 에너지 분포 g(ε)n̄(ε) 와 그 넓이 N 을 보자. ' +
    '\'입자 수 고정\'을 켜면 그때의 N 을 붙잡아 두고, 온도를 바꿀 때마다 μ 를 다시 풀어 넓이를 일정하게 지킨다. 오른쪽 아래 작은 그래프는 그 N 에서의 μ(T) 곡선이다. ' +
    '낮은 온도에서 FD 는 계단이 되고, 높은 온도(μ 가 크게 음수)에서는 세 곡선이 겹친다. 2차원 FD 에서는 μ 가 0.3T_F 근처까지 거의 평평하다(3차원보다 오래 버틴다). ' +
    '상태 밀도는 g(ε) ∝ ε^(d/2 − 1)(비상대론적 자유 입자, 임의 단위), 가장 낮은 준위는 ε = 0 이다. 보손은 μ < 0 에서만 다루며, μ 가 0 에 붙는 보스 응축은 열·통계물리학 6 의 몫이다.',
  init: function (api) {
    var st = { lt: Math.log10(0.3), mu: 1.0, d: 3, sel: 'FD', fix: false, N0: 0 };
    var MUMAX_BE = -0.005;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.62; }, label: '세 분포의 평균 채움수와 에너지 분포' });
    var ctx = cv.ctx;
    var rN = api.readout('N (넓이, 임의 단위)');
    var rU = api.readout('U/N (ε₀)');
    var rM = api.readout('μ (ε₀)');
    var rF = api.readout('T/T_F (FD, 같은 N)');
    var sT = api.slider({ id: 'mj-three-statistics-t', label: '온도 k_BT/ε₀', min: -2, max: Math.log10(3), step: 0.001, value: st.lt,
      format: function (v) { var t = Math.pow(10, v); return t < 0.1 ? t.toFixed(3) : t.toFixed(2); },
      onInput: function (v) { st.lt = v; if (st.fix) solveMu(); draw(); } });
    var sM = api.slider({ id: 'mj-three-statistics-mu', label: '화학 퍼텐셜 μ/ε₀', min: -3, max: 2, step: 0.005, value: st.mu,
      format: function (v) { return v.toFixed(2); },
      onInput: function (v) {
        if (st.fix) { sM.input.value = st.mu; return; }
        st.mu = (st.sel === 'BE') ? Math.min(v, MUMAX_BE) : v; if (st.mu !== v) sM.input.value = st.mu; draw();
      } });
    var gD = api.group();
    var dB = [1, 2, 3].map(function (d) {
      return api.button(d + '차원', function () { st.d = d; dB.forEach(function (b, i) { b.setAttribute('aria-pressed', i + 1 === d ? 'true' : 'false'); }); if (st.fix) st.N0 = Nof(st.mu); draw(); }, { toggle: true, pressed: d === st.d, parent: gD });
    });
    var gS = api.group();
    var names = ['FD', 'BE', '볼츠만'], keys = ['FD', 'BE', 'MB'];
    var sB = keys.map(function (k, i) {
      return api.button('아래 칸: ' + names[i], function () {
        st.sel = k; sB.forEach(function (b, j) { b.setAttribute('aria-pressed', keys[j] === k ? 'true' : 'false'); });
        if (k === 'BE' && st.mu > MUMAX_BE) { st.mu = MUMAX_BE; sM.input.value = st.mu; sM.set(st.mu); }
        if (st.fix) { st.N0 = Nof(st.mu); solveMu(); }
        draw();
      }, { toggle: true, pressed: k === st.sel, parent: gS });
    });
    var fixB = api.button('입자 수 고정: 꺼짐', function () {
      st.fix = !st.fix; fixB.setAttribute('aria-pressed', st.fix ? 'true' : 'false');
      fixB.textContent = '입자 수 고정: ' + (st.fix ? '켜짐' : '꺼짐');
      if (st.fix) st.N0 = Nof(st.mu);
      draw();
    }, { toggle: true, pressed: false, parent: gS });

    function T() { return Math.pow(10, st.lt); }
    function nbar(k, e, mu, t) {
      var x = (e - mu) / t;
      if (k === 'FD') return x > 0 ? Math.exp(-x) / (1 + Math.exp(-x)) : 1 / (Math.exp(x) + 1);
      if (k === 'BE') return x > 0 ? 1 / Math.expm1(x) : NaN;
      return Math.exp(-x);
    }
    function gd(e) { return Math.pow(e, st.d / 2 - 1); }
    // ε = s² 로 치환: ∫ g n̄ dε = ∫ 2 s^(d−1) n̄(s²) ds (1차원의 ε^(−1/2) 특이점 제거)
    function integ(mu, t, k, pw) {
      k = k || st.sel; t = t || T();
      var top = Math.sqrt(Math.max(mu, 0) + 45 * t), n = 600, h = top / n, S = 0;
      for (var i = 0; i <= n; i++) {
        var s = i * h, e = s * s, w = (i === 0 || i === n) ? 1 : (i % 2 ? 4 : 2);
        var v = nbar(k, e, mu, t); if (!isFinite(v)) v = 0;
        S += w * 2 * Math.pow(s, st.d - 1) * v * Math.pow(e, pw || 0);
      }
      return S * h / 3;
    }
    function Nof(mu, t, k) { return integ(mu, t, k, 0); }
    function solveMu() {
      var t = T(), k = st.sel, lo = -60, hi = k === 'BE' ? MUMAX_BE : 40;
      if (k === 'BE' && Nof(hi, t, k) < st.N0) { st.mu = hi; st.stuck = true; sM.input.value = st.mu; sM.set && null; updMuOut(); return; }
      st.stuck = false;
      for (var i = 0; i < 70; i++) { var m = (lo + hi) / 2; if (Nof(m, t, k) < st.N0) lo = m; else hi = m; }
      st.mu = (lo + hi) / 2; sM.input.value = Math.max(-3, Math.min(2, st.mu)); updMuOut();
    }
    function updMuOut() { var o = api.controls.querySelector('output[for=mj-three-statistics-mu]'); if (o) o.textContent = st.mu.toFixed(2) + (st.mu < -3 || st.mu > 2 ? ' (막대 밖)' : ''); }
    function epsF(N) { return Math.pow(N * st.d / 2, 2 / st.d); } // ∫0^εF ε^(d/2−1) = εF^(d/2)/(d/2)

    function draw() {
      var Tk = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var t = T(), mu = st.mu, k = st.sel;
      var col = { FD: Tk.figBlue, BE: Tk.figRed, MB: Tk.figGreen }, soft = { FD: Tk.figSoftBlue, BE: Tk.figSoftRed, MB: Tk.figSoftGreen };
      var P1 = { x: 44, y: 24, w: w - 60, h: narrow ? h * 0.22 : h * 0.36 };
      var P2 = { x: 44, y: P1.y + P1.h + 46, w: narrow ? w - 60 : (w - 60) * 0.66, h: narrow ? h * 0.22 : h - P1.h - 116 };
      var P3 = narrow ? { x: 44, y: P2.y + P2.h + 46, w: w - 60, h: h - (P2.y + P2.h + 46) - 36 } : { x: P2.x + P2.w + 56, y: P2.y, w: w - (P2.x + P2.w + 56) - 16, h: P2.h };
      var X1 = function (e) { return P1.x + e / 5 * P1.w; }, Y1 = function (v) { return P1.y + P1.h - v / 2 * P1.h; };
      function frame(P, xt, yt, X, Y, xl, yl) {
        ctx.strokeStyle = Tk.rule; ctx.lineWidth = 1; ctx.font = '11px ' + Tk.fontMono; ctx.fillStyle = Tk.figMuted;
        ctx.textAlign = 'center'; xt.forEach(function (v) { var xx = X(v); ctx.beginPath(); ctx.moveTo(xx, P.y); ctx.lineTo(xx, P.y + P.h); ctx.stroke(); ctx.fillText(String(v), xx, P.y + P.h + 14); });
        ctx.textAlign = 'right'; yt.forEach(function (v) { var yy = Y(v); ctx.beginPath(); ctx.moveTo(P.x, yy); ctx.lineTo(P.x + P.w, yy); ctx.stroke(); ctx.fillText(String(v), P.x - 4, yy + 4); });
        ctx.strokeStyle = Tk.figLine; ctx.strokeRect(P.x, P.y, P.w, P.h);
        ctx.fillStyle = Tk.figInk; ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'center'; ctx.fillText(xl, P.x + P.w / 2, P.y + P.h + 30);
        ctx.textAlign = 'left'; ctx.font = '600 12px ' + Tk.fontBody; ctx.fillText(yl, P.x, P.y - 8);
      }
      function curve(P, X, Y, f, x0, x1, c, dash, wd) {
        ctx.save(); ctx.beginPath(); ctx.rect(P.x, P.y, P.w, P.h); ctx.clip();
        ctx.strokeStyle = c; ctx.lineWidth = wd || 2.4; ctx.setLineDash(dash || []); ctx.beginPath(); var on = false;
        for (var i = 0; i <= 400; i++) { var e = x0 + (x1 - x0) * i / 400, v = f(e); if (!isFinite(v)) { on = false; continue; } var yy = Math.max(Y(v), P.y - 5); if (on) ctx.lineTo(X(e), yy); else { ctx.moveTo(X(e), yy); on = true; } }
        ctx.stroke(); ctx.setLineDash([]); ctx.restore();
      }
      // 위 칸
      frame(P1, [0, 1, 2, 3, 4, 5], [0, 0.5, 1, 1.5, 2], X1, Y1, 'ε/ε₀', '평균 채움수 n̄(ε)');
      if (mu >= 0 && mu <= 5) { ctx.strokeStyle = Tk.figInk; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(X1(mu), P1.y); ctx.lineTo(X1(mu), P1.y + P1.h); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = Tk.figInk; ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'left'; ctx.fillText('ε = μ', X1(mu) + 4, P1.y + 14); }
      curve(P1, X1, Y1, function (e) { return nbar('MB', e, mu, t); }, 0, 5, col.MB, [2, 4]);
      if (mu < 0) curve(P1, X1, Y1, function (e) { return nbar('BE', e, mu, t); }, 0, 5, col.BE, [9, 5]);
      curve(P1, X1, Y1, function (e) { return nbar('FD', e, mu, t); }, 0, 5, col.FD, [], 2.8);
      ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'left';
      [['FD', [], 'FD 1/(e^x + 1)'], ['BE', [9, 5], mu < 0 ? 'BE 1/(e^x − 1)' : 'BE: μ ≥ 0 이면 쓸 수 없음'], ['MB', [2, 4], '볼츠만 e^(−x)']].forEach(function (s, i) {
        var lx = P1.x + P1.w - (narrow ? 168 : 190), ly = P1.y + 16 + i * 17;
        ctx.fillStyle = Tk.paper; ctx.globalAlpha = 0.8; ctx.fillRect(lx - 4, ly - 12, narrow ? 170 : 190, 17); ctx.globalAlpha = 1;
        ctx.strokeStyle = col[s[0]]; ctx.lineWidth = 2.4; ctx.setLineDash(s[1]); ctx.beginPath(); ctx.moveTo(lx, ly - 4); ctx.lineTo(lx + 22, ly - 4); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = col[s[0]]; ctx.fillText(s[2], lx + 28, ly);
      });
      // 아래 칸: g n̄
      var vals = [], ymax = 0.05;
      for (var i = 0; i <= 300; i++) { var e = 5 * i / 300, v = gd(Math.max(e, 1e-4)) * nbar(k, e, mu, t); if (!isFinite(v)) v = NaN; vals.push(v); if (e > 0.05 && v > ymax) ymax = v; }
      var gmax = Math.max(ymax, 0.05);
      ymax = Math.min(ymax * 1.15, 6);
      var X2 = function (e) { return P2.x + e / 5 * P2.w; }, Y2 = function (v) { return P2.y + P2.h - v / ymax * P2.h; };
      var yt = []; var stp = ymax > 3 ? 1 : ymax > 1.2 ? 0.5 : ymax > 0.5 ? 0.2 : ymax > 0.2 ? 0.1 : 0.05;
      for (var q = 0; q <= ymax + 1e-9; q += stp) yt.push(+q.toFixed(2));
      var lbl = { FD: 'FD', BE: 'BE', MB: '볼츠만' }[k];
      frame(P2, [0, 1, 2, 3, 4, 5], yt, X2, Y2, 'ε/ε₀', 'g(ε)n̄(ε) — ' + lbl + ', ' + st.d + '차원');
      if (k === 'BE' && mu > MUMAX_BE) { /* 없음 */ }
      ctx.save(); ctx.beginPath(); ctx.rect(P2.x, P2.y, P2.w, P2.h); ctx.clip();
      ctx.fillStyle = soft[k]; ctx.beginPath(); ctx.moveTo(X2(0), Y2(0));
      vals.forEach(function (v, i) { ctx.lineTo(X2(5 * i / 300), Y2(isFinite(v) ? Math.min(v, ymax * 1.2) : ymax * 1.2)); });
      ctx.lineTo(X2(5), Y2(0)); ctx.closePath(); ctx.fill(); ctx.restore();
      curve(P2, X2, Y2, function (e) { return gd(Math.max(e, 1e-4)) * nbar(k, e, mu, t); }, 0, 5, col[k], [], 2.6);
      curve(P2, X2, Y2, function (e) { return gd(Math.max(e, 1e-4)); }, 0.01, 5, Tk.figMuted, [4, 4], 1.4);
      ctx.fillStyle = Tk.figMuted; ctx.font = '11px ' + Tk.fontBody; ctx.textAlign = 'right'; ctx.fillText('점선: g(ε) ∝ ε^(' + (st.d === 1 ? '−1/2' : st.d === 2 ? '0' : '1/2') + ')', P2.x + P2.w - 4, P2.y + 14);
      // 읽은 값
      var N = Nof(mu), U = integ(mu, t, k, 1);
      rN.set(N.toFixed(4) + (st.fix ? ' (고정 ' + st.N0.toFixed(4) + ')' : ''));
      rU.set((U / N).toFixed(3));
      rM.set(mu.toFixed(3) + (st.stuck ? (st.d === 3 ? ' — 0 에 붙음(응축 영역, 다음 단원)' : ' — 0 에 아주 가까움(계산 한계 −0.005)') : ''));
      var eF = epsF(N); rF.set(k === 'FD' ? (t / eF).toFixed(3) + ' (ε_F = ' + eF.toFixed(3) + 'ε₀)' : '–');
      // μ(T) 작은 그래프 (같은 N)
      var Nfix = st.fix ? st.N0 : N, lt0 = -2, lt1 = Math.log10(3);
      var X3 = function (lt) { return P3.x + (lt - lt0) / (lt1 - lt0) * P3.w; };
      var mus = [], mlo = 1e9, mhi = -1e9;
      for (var j = 0; j <= 40; j++) {
        var lt = lt0 + (lt1 - lt0) * j / 40, tt = Math.pow(10, lt), lo = -80, hi = k === 'BE' ? MUMAX_BE : 40, m;
        if (k === 'MB') m = tt * Math.log(Nfix / (gammaHalf(st.d) * Math.pow(tt, st.d / 2)));
        else if (k === 'BE' && Nof(hi, tt, k) < Nfix) m = NaN;
        else { for (var it = 0; it < 45; it++) { m = (lo + hi) / 2; if (Nof(m, tt, k) < Nfix) lo = m; else hi = m; } }
        mus.push(m); if (isFinite(m)) { mlo = Math.min(mlo, m); mhi = Math.max(mhi, m); }
      }
      mlo = Math.max(mlo, -6); if (mhi - mlo < 0.5) { mhi += 0.25; mlo -= 0.25; }
      var Y3 = function (v) { return P3.y + P3.h - (v - mlo) / (mhi - mlo) * P3.h; };
      ctx.strokeStyle = Tk.rule; ctx.lineWidth = 1; ctx.font = '11px ' + Tk.fontMono; ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'center';
      [0.01, 0.1, 1].forEach(function (v) { var xx = X3(Math.log10(v)); ctx.beginPath(); ctx.moveTo(xx, P3.y); ctx.lineTo(xx, P3.y + P3.h); ctx.stroke(); ctx.fillText(String(v), xx, P3.y + P3.h + 14); });
      ctx.textAlign = 'right'; ctx.fillText(mhi.toFixed(1), P3.x - 4, P3.y + 10); ctx.fillText(mlo.toFixed(1), P3.x - 4, P3.y + P3.h);
      if (mlo < 0 && mhi > 0) { ctx.strokeStyle = Tk.figInk; ctx.beginPath(); ctx.moveTo(P3.x, Y3(0)); ctx.lineTo(P3.x + P3.w, Y3(0)); ctx.stroke(); ctx.fillStyle = Tk.figInk; ctx.fillText('0', P3.x - 4, Y3(0) + 4); }
      ctx.strokeStyle = Tk.figLine; ctx.strokeRect(P3.x, P3.y, P3.w, P3.h);
      ctx.save(); ctx.beginPath(); ctx.rect(P3.x, P3.y, P3.w, P3.h); ctx.clip();
      ctx.strokeStyle = col[k]; ctx.lineWidth = 2.2; ctx.beginPath(); var on = false;
      mus.forEach(function (m, j) { var xx = X3(lt0 + (lt1 - lt0) * j / 40); if (!isFinite(m)) { on = false; return; } if (on) ctx.lineTo(xx, Y3(m)); else { ctx.moveTo(xx, Y3(m)); on = true; } });
      ctx.stroke();
      if (k === 'FD') { var tf = epsF(Nfix); var xf = X3(Math.log10(tf)); ctx.strokeStyle = Tk.figMuted; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(xf, P3.y); ctx.lineTo(xf, P3.y + P3.h); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = Tk.figMuted; ctx.font = '11px ' + Tk.fontBody; ctx.textAlign = 'right'; ctx.fillText('T = T_F', xf - 3, P3.y + P3.h - 6); }
      ctx.fillStyle = Tk.figInk; ctx.beginPath(); ctx.arc(X3(st.lt), Y3(mu), 4.5, 0, 7); ctx.fill();
      ctx.restore();
      ctx.fillStyle = Tk.figInk; ctx.font = '600 12px ' + Tk.fontBody; ctx.textAlign = 'left'; ctx.fillText('같은 N 에서 μ(T)/ε₀', P3.x, P3.y - 8);
      ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'center'; ctx.fillText('k_BT/ε₀ (로그 눈금)', P3.x + P3.w / 2, P3.y + P3.h + 30);
    }
    function gammaHalf(d) { return d === 1 ? Math.sqrt(Math.PI) : d === 2 ? 1 : Math.sqrt(Math.PI) / 2; } // Γ(d/2)
    api.onResize(draw);
    draw();
  },
});
