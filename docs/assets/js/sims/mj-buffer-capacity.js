/* 분석화학 3: 완충 용량 탐색기 — β = 2.303(h + Kw/h + C·Σ(i − n̄)²αᵢ)와 적정 곡선 Cb(pH), 산·염기를 넣었을 때의 접선 어림과 정확한 ΔpH */
Sims.register('mj-buffer-capacity', {
  title: '완충 용량 탐색기',
  caption: 'pKa의 개수와 값, 총농도 C를 바꾸고 현재 pH 점을 옮겨 보자. 위 그래프는 완충 용량 β(로그 눈금)와 세 성분(점선: 강산 항 2.303h, 강염기 항 2.303Kw/h, 짝산–짝염기 항), 아래 그래프는 그 pH로 맞추는 데 필요한 강염기의 양 Cb = C·n̄ + Kw/h − h이다. 아래 곡선의 기울기 dCb/dpH가 곧 β이므로, 곡선이 가파른 곳(β가 큰 곳)일수록 같은 양의 산·염기에 pH가 적게 움직인다. 일양성자 계의 최댓값은 pH = pKa에서 0.576C이고, C를 낮추면 짝산–짝염기 항이 가라앉아 양 끝의 물 항이 지배한다. 넣는 산·염기는 진한 용액이라 부피 변화를 무시했고(그래서 예제 8의 −0.176 대신 −0.174가 나온다), 활동도 계수는 1, Kw = 1.0×10⁻¹⁴(25 ℃)로 두었다.',
  init: function (api) {
    var KW = 1e-14, LN10 = 2.302585;
    var st = { n: 1, pK: [4.76, 7.2, 12.35], logC: -1, pH: 4.76, dC: -9.9 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.4 : 0.72; }, label: '완충 용량 β와 적정 곡선' });
    var ctx = cv.ctx;
    var rB = api.readout('현재 pH의 β  '), rMax = api.readout('짝산–짝염기 항의 최댓값  '), rD = api.readout('ΔpH  ');
    var g = api.group();
    var lab = document.createElement('span'); lab.textContent = 'pKa 개수: '; lab.style.fontSize = '0.9em'; g.appendChild(lab);
    var nb = [1, 2, 3].map(function (k) {
      return api.button(String(k), function () { st.n = k; sync(); draw(); }, { toggle: true, pressed: k === 1, parent: g });
    });
    var sl = [0, 1, 2].map(function (i) {
      return api.slider({ id: 'mj-buffer-capacity-pk' + (i + 1), label: 'pKa' + (i + 1), min: 1, max: 13, step: 0.01, value: st.pK[i],
        format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.pK[i] = v; draw(); } });
    });
    api.slider({ id: 'mj-buffer-capacity-c', label: '총농도 C', min: -4, max: 0, step: 0.05, value: st.logC,
      format: function (v) { return fmtC(Math.pow(10, v)) + ' M'; }, onInput: function (v) { st.logC = v; draw(); } });
    api.slider({ id: 'mj-buffer-capacity-ph', label: '현재 pH', min: 0.5, max: 13.5, step: 0.01, value: st.pH,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.pH = v; draw(); } });
    api.slider({ id: 'mj-buffer-capacity-dc', label: '넣는 양(+ 강염기, − 강산)', min: -30, max: 30, step: 0.1, value: st.dC,
      format: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1) + ' mmol/L'; }, onInput: function (v) { st.dC = v; draw(); } });
    function sync() {
      nb.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k + 1 === st.n)); });
      sl.forEach(function (s, i) { s.input.disabled = i >= st.n; s.input.parentNode.style.opacity = i >= st.n ? 0.45 : 1; });
    }
    sync();
    function fmtC(c) { if (c >= 0.01) return c.toPrecision(2); var e = Math.floor(Math.log10(c) + 1e-9), m = c / Math.pow(10, e); return m.toFixed(1) + '×10' + sup(e); }
    function sup(e) { var m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(e).split('').map(function (c) { return m[c]; }).join(''); }
    function Ks() { var a = st.pK.slice(0, st.n).slice().sort(function (x, y) { return x - y; }); return a.map(function (p) { return Math.pow(10, -p); }); }
    function alphas(h, K) {
      var n = K.length, t = [], prod = 1, D = 0, i;
      for (i = 0; i <= n; i++) { t.push(prod * Math.pow(h, n - i)); D += t[i]; if (i < n) prod *= K[i]; }
      return t.map(function (x) { return x / D; });
    }
    function parts(pH, K, C) {
      var h = Math.pow(10, -pH), a = alphas(h, K), nb = 0, v = 0, i;
      for (i = 0; i < a.length; i++) nb += i * a[i];
      for (i = 0; i < a.length; i++) v += (i - nb) * (i - nb) * a[i];
      return { h: h, nb: nb, t1: LN10 * h, t2: LN10 * KW / h, t3: LN10 * C * v, Cb: C * nb + KW / h - h };
    }
    function beta(pH, K, C) { var p = parts(pH, K, C); return p.t1 + p.t2 + p.t3; }
    function solvePH(target, K, C) {   // Cb(pH) = target, Cb 는 pH 에 대해 증가
      var lo = -2, hi = 16;
      for (var it = 0; it < 200; it++) { var mid = (lo + hi) / 2; if (parts(mid, K, C).Cb < target) lo = mid; else hi = mid; }
      return (lo + hi) / 2;
    }
    function draw() {
      var T = api.tokens(), w = cv.w, hgt = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, hgt);
      var K = Ks(), C = Math.pow(10, st.logC);
      var L = narrow ? 52 : 64, R = w - (narrow ? 12 : 150), T1 = 18, B1 = Math.round(hgt * (narrow ? 0.5 : 0.56)), T2 = B1 + 34, B2 = hgt - (narrow ? 82 : 34);
      var X = function (p) { return L + p / 14 * (R - L); };
      var yMin = -6, yMax = 0.5;
      var Y1 = function (b) { var l = Math.log10(Math.max(b, 1e-12)); return B1 - (l - yMin) / (yMax - yMin) * (B1 - T1); };
      var nmax = st.n + 0.3, nminv = -0.3;
      // pKa ± 1 띠
      K.forEach(function (k) {
        var p = -Math.log10(k);
        ctx.fillStyle = T.figSoftGreen; ctx.globalAlpha = 0.6;
        ctx.fillRect(X(Math.max(0, p - 1)), T1, X(Math.min(14, p + 1)) - X(Math.max(0, p - 1)), B1 - T1);
        ctx.fillRect(X(Math.max(0, p - 1)), T2, X(Math.min(14, p + 1)) - X(Math.max(0, p - 1)), B2 - T2);
        ctx.globalAlpha = 1;
      });
      // 격자
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      for (var p = 0; p <= 14; p += 2) {
        [[T1, B1], [T2, B2]].forEach(function (r) { ctx.beginPath(); ctx.moveTo(X(p), r[0]); ctx.lineTo(X(p), r[1]); ctx.stroke(); });
        ctx.textAlign = 'center'; ctx.fillText(String(p), X(p), B2 + 14);
      }
      for (var e = -6; e <= 0; e++) {
        ctx.beginPath(); ctx.moveTo(L, Y1(Math.pow(10, e))); ctx.lineTo(R, Y1(Math.pow(10, e))); ctx.stroke();
        ctx.textAlign = 'right'; ctx.fillText(e === 0 ? '1' : '10' + sup(e), L - 4, Y1(Math.pow(10, e)) + 4);
      }
      var Y2 = function (v) { return B2 - (v - nminv) / (nmax - nminv) * (B2 - T2); };
      for (var j = 0; j <= st.n; j++) {
        ctx.beginPath(); ctx.moveTo(L, Y2(j)); ctx.lineTo(R, Y2(j)); ctx.stroke();
        ctx.textAlign = 'right'; ctx.fillText(String(j), L - 4, Y2(j) + 4);
      }
      ctx.strokeStyle = T.figLine; ctx.strokeRect(L, T1, R - L, B1 - T1); ctx.strokeRect(L, T2, R - L, B2 - T2);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('pH', (L + R) / 2, B2 + 29);
      ctx.save(); ctx.translate(13, (T1 + B1) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('완충 용량 β (M)', 0, 0); ctx.restore();
      ctx.save(); ctx.translate(13, (T2 + B2) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('Cb / C', 0, 0); ctx.restore();
      // 곡선
      ctx.save(); ctx.beginPath(); ctx.rect(L, T1, R - L, B1 - T1); ctx.clip();
      function line(fn, color, width, dash) {
        ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash || []); ctx.beginPath();
        for (var i = 0; i <= 560; i++) { var pp = 14 * i / 560, yy = Y1(fn(pp)); if (i) ctx.lineTo(X(pp), yy); else ctx.moveTo(X(pp), yy); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      line(function (q) { return parts(q, K, C).t1; }, T.figBlue, 1.5, [6, 4]);
      line(function (q) { return parts(q, K, C).t2; }, T.figRed, 1.5, [6, 4]);
      line(function (q) { return parts(q, K, C).t3; }, T.figGreen, 1.8, [2, 3]);
      line(function (q) { return beta(q, K, C); }, T.figInk, 3);
      // 0.576C 기준선
      ctx.strokeStyle = T.figAccent; ctx.lineWidth = 1; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(L, Y1(0.576 * C)); ctx.lineTo(R, Y1(0.576 * C)); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      ctx.fillStyle = T.figAccent; ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('0.576C', L + 4, Y1(0.576 * C) - 4);
      // 아래: Cb/C
      ctx.save(); ctx.beginPath(); ctx.rect(L, T2, R - L, B2 - T2); ctx.clip();
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 3; ctx.beginPath();
      for (var i = 0; i <= 560; i++) { var pp = 14 * i / 560, yy = Y2(parts(pp, K, C).Cb / C); if (i) ctx.lineTo(X(pp), yy); else ctx.moveTo(X(pp), yy); }
      ctx.stroke();
      // 현재 점과 첨가 뒤 점
      var P0 = parts(st.pH, K, C), b0 = P0.t1 + P0.t2 + P0.t3, dC = st.dC / 1000;
      var pNew = solvePH(P0.Cb + dC, K, C), dExact = pNew - st.pH, dTan = dC / b0;
      // 접선
      ctx.strokeStyle = T.figAccent; ctx.lineWidth = 1.4; ctx.setLineDash([5, 3]); ctx.beginPath();
      ctx.moveTo(X(st.pH - 1.5), Y2((P0.Cb - 1.5 * b0) / C)); ctx.lineTo(X(st.pH + 1.5), Y2((P0.Cb + 1.5 * b0) / C)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figAccent; ctx.beginPath(); ctx.arc(X(st.pH), Y2(P0.Cb / C), 5.5, 0, 7); ctx.fill();
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(pNew), Y2((P0.Cb + dC) / C), 5, 0, 7); ctx.fill();
      ctx.restore();
      // 위 그래프의 현재 pH
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(X(st.pH), T1); ctx.lineTo(X(st.pH), B2); ctx.stroke(); ctx.setLineDash([]);
      if (Math.abs(dExact) > 0.005) {
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1; ctx.setLineDash([2, 3]);
        ctx.beginPath(); ctx.moveTo(X(pNew), T2); ctx.lineTo(X(pNew), B2); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.fillStyle = T.figAccent; ctx.beginPath(); ctx.arc(X(st.pH), Y1(b0), 5.5, 0, 7); ctx.fill();
      // 범례
      var items = [['전체 β', T.figInk, []], ['강산 항', T.figBlue, [6, 4]], ['강염기 항', T.figRed, [6, 4]], ['짝산–짝염기 항', T.figGreen, [2, 3]], ['Cb/C (적정 곡선)', T.figViolet, []], ['접선(기울기 β)', T.figAccent, [5, 3]]];
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      items.forEach(function (it, k) {
        var xx, yy;
        if (narrow) { xx = L + (k % 2) * ((R - L) / 2); yy = B2 + 44 + Math.floor(k / 2) * 14; if (yy > hgt - 2) return; }
        else { xx = R + 12; yy = T1 + 12 + k * 18; }
        ctx.strokeStyle = it[1]; ctx.lineWidth = 2.5; ctx.setLineDash(it[2]);
        ctx.beginPath(); ctx.moveTo(xx, yy - 4); ctx.lineTo(xx + 18, yy - 4); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figInk; ctx.fillText(it[0], xx + 22, yy);
      });
      if (!narrow) {
        ctx.fillStyle = T.figMuted;
        ctx.fillText('초록 띠: pKa ± 1', R + 12, T1 + 12 + 6 * 18 + 6);
        ctx.fillText('빨간 점: 넣은 뒤', R + 12, T1 + 12 + 7 * 18 + 6);
      }
      function sg(v) { return (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(3); }
      rB.set(b0.toPrecision(3) + ' M');
      var bm = 0; for (var q = 0; q <= 1400; q++) { var t3 = parts(q / 100, K, C).t3; if (t3 > bm) bm = t3; }
      rMax.set(bm.toPrecision(3) + ' M (= ' + (bm / C).toFixed(3) + 'C)');
      rD.set('접선 어림 ΔC/β = ' + sg(dTan) + ',  정확(전하 균형) = ' + sg(dExact) + '  → pH ' + pNew.toFixed(3));
    }
    api.onResize(draw);
    draw();
  },
});
