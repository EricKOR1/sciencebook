/* 무기화학 7 배위 화학 Ⅰ: 단계 형성 상수와 화학종 분포 — log K₁…K_N 을 바꾸면 α_n–log[L] 분포도와 평균 리간드 수 n̄ 이 즉시 바뀐다.
   '통계 인자만' 은 같은 전체 안정도(log β_N)를 주면서 K_n = k (N − n + 1)/n 만 따르는 가상의 계를 점선으로 겹쳐 그린다. */
Sims.register('mj-formation-distribution', {
  title: '단계 형성 상수와 화학종 분포 조작기',
  caption: '계를 고르거나 log K 슬라이더를 움직여 보자. 위 그래프는 자유 리간드 농도 log[L]에 따른 각 화학종 ML_n의 분율 α_n = β_n[L]^n / Σβ_i[L]^i, 아래는 평균 리간드 수 n̄ = Σ n·α_n이다. 이웃한 두 곡선은 log[L] = −log K_n에서 만나므로, 단계 상수가 서로 멀면 중간 화학종이 뚜렷한 봉우리를 갖고 가까우면 여러 화학종이 섞인다. ‘통계 인자만’을 켜면 결합 세기가 모든 자리에서 같다고 보고 K_n = k(N − n + 1)/n만 따르게 한 가상의 계(전체 안정도 log β_N은 같게)를 점선으로 겹친다. Ag⁺–NH₃처럼 K₂ > K₁이면 1:1 착물이 거의 쌓이지 않는다. 값은 본문의 약값이고, 활동도 = 농도, 25 ℃로 가정했다.',
  init: function (api) {
    var PRE = [
      { n: 'Cu²⁺–NH₃', m: 'Cu²⁺', l: 'NH₃', k: [4.1, 3.5, 2.9, 2.1] },
      { n: 'Ni²⁺–NH₃', m: 'Ni²⁺', l: 'NH₃', k: [2.72, 2.17, 1.66, 1.12, 0.67, -0.03] },
      { n: 'Ag⁺–NH₃', m: 'Ag⁺', l: 'NH₃', k: [3.31, 3.91] },
      { n: '직접 정하기', m: 'M', l: 'L', k: null },
    ];
    var st = { p: 0, N: 4, k: [4.1, 3.5, 2.9, 2.1, 1.5, 1.0], stat: false, L: -3 };
    var COL = ['figMuted', 'figBlue', 'figGreen', 'figAmber', 'figRed', 'figViolet', 'figTeal'];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.62; }, label: '화학종 분율과 평균 리간드 수 그래프' });
    var ctx = cv.ctx;
    // 미리 설정 고르기
    var lab = api.el('label'); lab.setAttribute('for', 'mj-formation-distribution-p');
    lab.appendChild(api.el('span', null, '계 '));
    var sel = api.el('select'); sel.id = 'mj-formation-distribution-p';
    PRE.forEach(function (p, i) { var o = api.el('option', null, p.n); o.value = i; sel.appendChild(o); });
    sel.addEventListener('change', function () { setPreset(+sel.value); });
    lab.appendChild(sel); api.controls.appendChild(lab);
    var sN = api.slider({ id: 'mj-formation-distribution-n', label: '단계 수 N', min: 1, max: 6, step: 1, value: st.N, format: function (v) { return v; },
      onInput: function (v) { st.N = v; if (!silent) custom(); showSliders(); draw(); } });
    var gk = api.group();
    var sK = [];
    for (var i = 0; i < 6; i++) (function (i) {
      sK.push(api.slider({ id: 'mj-formation-distribution-k' + (i + 1), label: 'log K' + '₁₂₃₄₅₆'[i], min: -2, max: 12, step: 0.01, value: st.k[i], parent: gk,
        format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.k[i] = v; if (!silent) custom(); draw(); } }));
    })(i);
    var sL = api.slider({ id: 'mj-formation-distribution-l', label: 'log[L] 커서', min: -8, max: 1, step: 0.05, value: st.L, format: function (v) { return v.toFixed(2); },
      onInput: function (v) { st.L = v; draw(); } });
    var bS = api.button('통계 인자만 (점선)', function () { st.stat = !st.stat; bS.setAttribute('aria-pressed', st.stat ? 'true' : 'false'); draw(); }, { toggle: true });
    var rB = api.readout('log β_N '), rA = api.readout('커서의 αₙ '), rNb = api.readout('n̄ ');
    var silent = false;
    function custom() { if (st.p !== 3) { st.p = 3; sel.value = 3; } }
    function showSliders() { sK.forEach(function (s, i) { s.input.parentNode.style.display = i < st.N ? '' : 'none'; }); }
    function setPreset(p) {
      st.p = p; var P = PRE[p];
      if (P.k) {
        silent = true;
        st.N = P.k.length; sN.input.value = st.N; sN.input.dispatchEvent(new Event('input'));
        P.k.forEach(function (v, i) { st.k[i] = v; sK[i].set(v); });
        silent = false; st.p = p; sel.value = p;
      }
      showSliders(); draw();
    }
    function logBetas(k, N) { var b = [0]; for (var i = 0; i < N; i++) b.push(b[i] + k[i]); return b; }
    function statK(k, N) {
      // 같은 log β_N 을 주는 미시 상수 k₀: Σ log((N−n+1)/n) + N log k₀ = log β_N
      var lb = logBetas(k, N)[N], s = 0;
      for (var n = 1; n <= N; n++) s += Math.log10((N - n + 1) / n);
      var lk0 = (lb - s) / N, out = [];
      for (n = 1; n <= N; n++) out.push(lk0 + Math.log10((N - n + 1) / n));
      return out;
    }
    function alphas(k, N, L) {
      var b = logBetas(k, N), mx = -1e9, t = [];
      for (var n = 0; n <= N; n++) { t.push(b[n] + n * L); if (t[n] > mx) mx = t[n]; }
      var s = 0; t = t.map(function (v) { var e = Math.pow(10, v - mx); s += e; return e; });
      return t.map(function (v) { return v / s; });
    }
    function sp(n) { var P = PRE[st.p]; var m = P.m, l = P.l; if (n === 0) return m; return '[' + m.replace(/[²⁺]+$/, '') + '(' + l + ')' + (n > 1 ? '₀₁₂₃₄₅₆'[n] : '') + ']' + (m.match(/[²⁺]+$/) || [''])[0]; }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, N = st.N, k = st.k.slice(0, N);
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560, padL = 46, padR = narrow ? 12 : 150, top = 14, gap = 40;
      var legH = narrow ? Math.ceil((N + 1) / 2) * 17 + 12 : 0;
      var hA = (h - top - gap - 34 - legH) * 0.66, hN = (h - top - gap - 34 - legH) * 0.34;
      var x0 = padL, x1 = w - padR, yA0 = top + hA, yA1 = top, yN0 = top + hA + gap + hN, yN1 = top + hA + gap;
      var Lmin = -8, Lmax = 1;
      var X = function (L) { return x0 + (L - Lmin) / (Lmax - Lmin) * (x1 - x0); };
      ctx.font = '12px ' + T.fontBody; ctx.lineWidth = 1;
      // 축
      function axes(y0, y1, ymax, ticks, ylab) {
        ctx.strokeStyle = T.figLine; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ticks.forEach(function (v) { var y = y0 - v / ymax * (y0 - y1); ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillText(String(v), x0 - 5, y); });
        ctx.strokeStyle = T.figInk; ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
        ctx.save(); ctx.translate(12, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.fillText(ylab, 0, 0); ctx.restore();
      }
      axes(yA0, yA1, 1, [0, 0.2, 0.4, 0.6, 0.8, 1], '분율 α');
      var nt = []; for (var q = 0; q <= N; q++) nt.push(q);
      axes(yN0, yN1, N, N > 4 ? [0, 2, 4, 6].filter(function (v) { return v <= N; }) : nt, 'n̄');
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (var L = Lmin; L <= Lmax; L++) { ctx.fillText(L === 0 ? '0' : (L < 0 ? '−' + (-L) : String(L)), X(L), yN0 + 4); ctx.fillText('', X(L), yA0 + 4); }
      ctx.fillStyle = T.figInk; ctx.fillText('log[L] (자유 리간드 농도, M)', (x0 + x1) / 2, yN0 + 20);
      // −log K_n 표시
      ctx.setLineDash([3, 4]); ctx.strokeStyle = T.figLine;
      k.forEach(function (v) { var x = X(-v); if (x > x0 && x < x1) { ctx.beginPath(); ctx.moveTo(x, yA1); ctx.lineTo(x, yA0); ctx.stroke(); } });
      ctx.setLineDash([]);
      var steps = 360, ks = statK(k, N);
      function curves(kk, dash, width) {
        ctx.setLineDash(dash); ctx.lineWidth = width;
        for (var n = 0; n <= N; n++) {
          ctx.strokeStyle = T[COL[n]]; ctx.beginPath();
          for (var i = 0; i <= steps; i++) { var L = Lmin + (Lmax - Lmin) * i / steps, a = alphas(kk, N, L)[n], x = X(L), y = yA0 - a * (yA0 - yA1); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
          ctx.stroke();
        }
        ctx.strokeStyle = T.figInk; ctx.beginPath();
        for (var i2 = 0; i2 <= steps; i2++) { var L2 = Lmin + (Lmax - Lmin) * i2 / steps, al = alphas(kk, N, L2), nb = 0; al.forEach(function (v, n) { nb += n * v; }); var y2 = yN0 - nb / N * (yN0 - yN1); if (i2) ctx.lineTo(X(L2), y2); else ctx.moveTo(X(L2), y2); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      if (st.stat) curves(ks, [5, 4], 1.6);
      curves(k, [], 2.4);
      // 커서
      var xc = X(st.L), al = alphas(k, N, st.L), nb = 0; al.forEach(function (v, n) { nb += n * v; });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(xc, yA1); ctx.lineTo(xc, yN0); ctx.stroke();
      al.forEach(function (a, n) { ctx.fillStyle = T[COL[n]]; ctx.beginPath(); ctx.arc(xc, yA0 - a * (yA0 - yA1), 4, 0, 7); ctx.fill(); });
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(xc, yN0 - nb / N * (yN0 - yN1), 4, 0, 7); ctx.fill();
      // 범례(넓은 화면: 오른쪽, 좁은 화면: 위 그래프 안 왼쪽)
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = '12px ' + T.fontBody;
      for (var n = 0; n <= N; n++) {
        var lx = narrow ? x0 - 30 + (n % 2) * Math.max(150, (w - 40) / 2) : x1 + 14, ly = narrow ? yN0 + 46 + Math.floor(n / 2) * 17 : yA1 + 10 + n * 20;
        ctx.fillStyle = T[COL[n]]; ctx.fillRect(lx, ly - 2, 14, 4);
        ctx.fillStyle = T.figInk; ctx.fillText(sp(n) + '  ' + al[n].toFixed(3), lx + 18, ly);
      }
      if (!narrow) {
        ctx.fillStyle = T.figMuted; ctx.fillText('(커서의 αₙ)', x1 + 14, yA1 + 14 + (N + 1) * 20);
        if (st.stat) { ctx.fillText('점선: 통계 인자만', x1 + 14, yA1 + 32 + (N + 1) * 20); }
        ctx.fillStyle = T.figInk; ctx.fillText('n̄ = ' + nb.toFixed(2), x1 + 14, (yN0 + yN1) / 2);
      }
      var lb = logBetas(k, N)[N];
      rB.set(lb.toFixed(2) + (st.stat ? ' (통계 계의 log K: ' + ks.map(function (v) { return v.toFixed(2); }).join(', ') + ')' : ''));
      rA.set(al.map(function (v, n) { return 'α' + '₀₁₂₃₄₅₆'[n] + ' ' + v.toFixed(3); }).join(' · '));
      rNb.set(nb.toFixed(2) + ' (log[L] = ' + st.L.toFixed(2) + ')');
    }
    api.onResize(draw);
    setPreset(0);
  },
});
