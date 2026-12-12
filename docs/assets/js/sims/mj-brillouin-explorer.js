/* 열·통계물리학 3 상자성: 브릴루앙 곡선 탐색기 — 2J+1 개 준위의 점유, M/M_sat 대 B/T, 엔트로피와 쇼트키 열용량, 단열 소자 */
Sims.register('mj-brillouin-explorer', {
  title: '브릴루앙 곡선 탐색기: 2J+1 개 준위와 자기화',
  caption: 'J, g_J, 자기장 B, 온도 T 를 바꿔 보자. 왼쪽 위는 E = g_Jμ_B m_J B 로 갈라진 2J+1 개 준위와 각 준위의 점유 확률, 오른쪽 위는 M/M_sat = B_J(x) 를 B/T 에 대해 그린 곡선(실선)과 지금의 점, 퀴리 법칙 직선 (J+1)x/3J (점선), 비교용 랑주뱅 함수(J → ∞, 같은 g_Jμ_B J, 파선)이다. ‘헨리 비교’를 켜면 g = 2 의 J = 3/2·5/2·7/2 곡선을 함께 그린다(1952 년 크로뮴·철·가돌리늄 소금의 측정과 잘 맞은 곡선). 아래는 이온 1 mol 의 S/R 과 C/R 을 T 에 대해 그린 것이다(지금 B). S 는 B/T 만의 함수라서, ‘단열 소자: B 와 T 를 함께 ½ 로’를 누르면 S 가 그대로이다 — 단열 상태에서 B 를 줄이면 T 가 같은 비율로 내려간다. 이온 사이의 상호작용과 결정장은 무시했다.',
  init: function (api) {
    var MUB_K = 0.67171;   // μ_B/k_B (K/T)
    var Js = [0.5, 1, 1.5, 2, 2.5, 3, 3.5];
    var st = { J: 3.5, g: 2, B: 2, lT: Math.log10(3), henry: false };
    var cv = api.canvas({ aspect: function (w) { return w < 640 ? 1.75 : 0.62; }, label: '준위 사다리와 점유, 브릴루앙 곡선, 엔트로피·열용량 곡선' });
    var ctx = cv.ctx;
    var rX = api.readout('x = g_Jμ_B JB/k_BT');
    var rM = api.readout('M/M_sat (브릴루앙) / 퀴리 법칙');
    var rE = api.readout('μ_eff = g_J√(J(J+1)) μ_B');
    var rS = api.readout('S/R · C/R (이온 1 mol)');
    var gJ = api.group();
    var jb = Js.map(function (J) { return api.button('J = ' + fr(J), function () { st.J = J; sync(); draw(); }, { toggle: true, pressed: J === st.J, parent: gJ }); });
    var sg = api.slider({ id: 'mj-brillouin-explorer-g', label: '랑데 인자 g_J', min: 1, max: 2.5, step: 0.01, value: st.g, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.g = v; draw(); } });
    var sB = api.slider({ id: 'mj-brillouin-explorer-b', label: '자기장 B', min: 0, max: 10, step: 0.01, value: st.B, format: function (v) { return v.toFixed(2) + ' T'; }, onInput: function (v) { st.B = v; draw(); } });
    var sT = api.slider({ id: 'mj-brillouin-explorer-t', label: '온도 T', min: Math.log10(0.5), max: Math.log10(300), step: 0.001, value: st.lT,
      format: function (v) { var t = Math.pow(10, v); return (t < 10 ? t.toFixed(3) : t.toFixed(1)) + ' K'; }, onInput: function (v) { st.lT = v; draw(); } });
    var gA = api.group();
    var hb = api.button('헨리 비교 (g = 2, J = 3/2·5/2·7/2)', function () { st.henry = !st.henry; hb.setAttribute('aria-pressed', st.henry ? 'true' : 'false'); draw(); }, { toggle: true, pressed: false, parent: gA });
    api.button('단열 소자: B 와 T 를 함께 ½ 로', function () {
      var T = Math.pow(10, st.lT);
      if (T / 2 < 0.5) return;
      var B2 = st.B / 2, lT2 = Math.log10(T / 2);
      sB.set(B2); sT.set(lT2);
      st.B = B2; st.lT = lT2; draw();   // 슬라이더 눈금에 맞춰 반올림되지 않게 B/T 를 정확히 유지
    }, { parent: gA });
    function fr(J) { return J % 1 ? (2 * J) + '/2' : String(J); }
    function sync() { jb.forEach(function (b, i) { b.setAttribute('aria-pressed', Js[i] === st.J ? 'true' : 'false'); }); }
    // y = g μ_B B / k_B T ; 준위 m 의 볼츠만 가중치 e^{-y m}
    function stat(J, y) {
      var ms = [], Z = 0, a = 0, b = 0, ws = [];
      for (var m = -J; m <= J + 1e-9; m += 1) ms.push(m);
      var e0 = -y * J; // 가장 낮은 준위(m = −J, y>0) 기준
      ms.forEach(function (m) { var w = Math.exp(-(y * m - e0)); ws.push(w); Z += w; });
      var p = ws.map(function (w) { return w / Z; });
      var mm = 0, m2 = 0, S = 0;
      ms.forEach(function (m, i) { mm += p[i] * m; m2 += p[i] * m * m; if (p[i] > 0) S -= p[i] * Math.log(p[i]); });
      return { ms: ms, p: p, Mz: -mm / J, S: S, C: y * y * (m2 - mm * mm) };   // Mz = ⟨m_z⟩/(gμ_B J) = −⟨m_J⟩/J
    }
    function BJ(J, x) { if (x < 1e-6) return (J + 1) / (3 * J) * x; var a = (2 * J + 1) / (2 * J), b = 1 / (2 * J); return a / Math.tanh(a * x) - b / Math.tanh(b * x); }
    function LG(x) { return x < 1e-4 ? x / 3 : 1 / Math.tanh(x) - 1 / x; }
    function draw() {
      var Tk = api.tokens(), w = cv.w, h = cv.h, narrow = w < 640;
      ctx.clearRect(0, 0, w, h);
      var T = Math.pow(10, st.lT), J = st.J, y = st.g * MUB_K * st.B / T, x = J * y, s = stat(J, y);
      var P1, P2, P3;
      if (narrow) { P1 = { x: 40, y: 22, w: w - 56, h: h * 0.24 }; P2 = { x: 44, y: h * 0.24 + 56, w: w - 60, h: h * 0.33 }; P3 = { x: 44, y: h * 0.57 + 104, w: w - 60, h: h * 0.43 - 146 }; }
      else { P1 = { x: 40, y: 22, w: w * 0.38 - 50, h: h * 0.52 }; P2 = { x: w * 0.38 + 44, y: 22, w: w * 0.62 - 58, h: h * 0.52 }; P3 = { x: 44, y: h * 0.52 + 70, w: w - 58, h: h * 0.48 - 110 }; }
      // 준위 사다리 + 점유 막대
      ctx.font = '600 12px ' + Tk.fontBody; ctx.fillStyle = Tk.figInk; ctx.textAlign = 'left';
      ctx.fillText('2J+1 = ' + (2 * J + 1) + ' 개 준위와 점유 확률', P1.x - 30, P1.y - 6);
      var n = s.ms.length, Emax = Math.max(st.g * MUB_K * st.B * J, 1e-9);
      var ladW = P1.w * 0.45;
      s.ms.forEach(function (m, i) {
        var E = st.g * MUB_K * m * st.B; // K 단위
        var yy = st.B > 0.02 ? P1.y + P1.h / 2 - (E / Emax) * (P1.h / 2 - 8) : P1.y + 8 + (n - 1 - i) * (P1.h - 16) / Math.max(n - 1, 1);
        ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P1.x, yy); ctx.lineTo(P1.x + ladW, yy); ctx.stroke();
        var bl = s.p[i] * (P1.w - ladW - 50);
        ctx.fillStyle = Tk.figSoftBlue; ctx.fillRect(P1.x + ladW + 8, yy - 5, bl, 10); ctx.strokeStyle = Tk.figBlue; ctx.lineWidth = 1; ctx.strokeRect(P1.x + ladW + 8, yy - 5, Math.max(bl, 0.5), 10);
        ctx.fillStyle = Tk.figMuted; ctx.font = '11px ' + Tk.fontMono; ctx.textAlign = 'right';
        if (n <= 4 || i % 1 === 0) ctx.fillText(fr(Math.abs(m)) === '0' ? '0' : (m < 0 ? '−' : '+') + fr(Math.abs(m)), P1.x - 4, yy + 4);
        ctx.textAlign = 'left'; ctx.fillStyle = Tk.figInk; ctx.fillText(s.p[i].toFixed(2), P1.x + ladW + 12 + bl, yy + 4);
      });
      ctx.fillStyle = Tk.figMuted; ctx.font = '11px ' + Tk.fontBody; ctx.textAlign = 'left';
      ctx.fillText(st.B > 0.02 ? 'm_J (위로 갈수록 에너지 높음)' : 'B = 0: 모든 준위가 겹침', P1.x, P1.y + P1.h + 16);
      // 브릴루앙 곡선 (가로축 B/T)
      var bmax = 4;
      var X = function (r) { return P2.x + r / bmax * P2.w; }, Y = function (v) { return P2.y + P2.h - v / 1.05 * P2.h; };
      ctx.strokeStyle = Tk.rule; ctx.lineWidth = 1; ctx.font = '11px ' + Tk.fontMono; ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'center';
      for (var r = 0; r <= bmax; r += 1) { ctx.beginPath(); ctx.moveTo(X(r), P2.y); ctx.lineTo(X(r), P2.y + P2.h); ctx.stroke(); ctx.fillText(String(r), X(r), P2.y + P2.h + 14); }
      ctx.textAlign = 'right';
      [0, 0.25, 0.5, 0.75, 1].forEach(function (v) { ctx.beginPath(); ctx.moveTo(P2.x, Y(v)); ctx.lineTo(P2.x + P2.w, Y(v)); ctx.stroke(); ctx.fillText(v.toFixed(2), P2.x - 4, Y(v) + 4); });
      ctx.strokeStyle = Tk.figLine; ctx.strokeRect(P2.x, P2.y, P2.w, P2.h);
      ctx.fillStyle = Tk.figInk; ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'center'; ctx.fillText('B/T (T/K)', P2.x + P2.w / 2, P2.y + P2.h + 30);
      ctx.textAlign = 'left'; ctx.fillText('M/M_sat', P2.x + 4, P2.y - 6);
      ctx.save(); ctx.beginPath(); ctx.rect(P2.x, P2.y, P2.w, P2.h); ctx.clip();
      function curve(f, col, wd, dash) { ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash); ctx.beginPath(); for (var i = 0; i <= 240; i++) { var rr = bmax * i / 240, v = f(rr); if (i) ctx.lineTo(X(rr), Y(v)); else ctx.moveTo(X(rr), Y(v)); } ctx.stroke(); ctx.setLineDash([]); }
      if (st.henry) [[1.5, Tk.figTeal], [2.5, Tk.figAmber], [3.5, Tk.figViolet]].forEach(function (a) { curve(function (rr) { return BJ(a[0], 2 * MUB_K * a[0] * rr); }, a[1], 1.4, []); });
      var k = st.g * MUB_K * J;
      curve(function (rr) { return LG(k * rr); }, Tk.figMuted, 1.6, [7, 5]);
      curve(function (rr) { return (J + 1) / (3 * J) * k * rr; }, Tk.figRed, 1.4, [2, 4]);
      curve(function (rr) { return BJ(J, k * rr); }, Tk.figBlue, 2.6, []);
      var rr0 = st.B / T;
      if (rr0 <= bmax) { ctx.fillStyle = Tk.figRed; ctx.beginPath(); ctx.arc(X(rr0), Y(BJ(J, x)), 6, 0, 7); ctx.fill(); ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.restore();
      ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'right';
      var lx = P2.x + P2.w - 8, ly = P2.y + P2.h - 64;
      [['J = ' + fr(J) + ' (브릴루앙)', Tk.figBlue], ['퀴리 법칙 (J+1)x/3J', Tk.figRed], ['랑주뱅 (J → ∞)', Tk.figMuted]].forEach(function (a, i) { ctx.fillStyle = a[1]; ctx.fillText(a[0], lx, ly + i * 16); });
      if (st.henry) { ctx.fillStyle = Tk.figTeal; ctx.fillText('헨리 비교: 3/2', lx, ly + 48); ctx.fillStyle = Tk.figAmber; ctx.fillText('5/2', lx - 92, ly + 48); ctx.fillStyle = Tk.figViolet; ctx.fillText('7/2', lx - 120, ly + 48); }
      if (rr0 > bmax) { ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'right'; ctx.fillText('지금 점은 B/T > 4 (오른쪽 밖) →', P2.x + P2.w - 6, P2.y + 14); }
      // S/R, C/R 대 T
      var lo = Math.log10(0.5), hi = Math.log10(300);
      var X3 = function (lt) { return P3.x + (lt - lo) / (hi - lo) * P3.w; };
      var ymax = Math.max(Math.log(2 * J + 1), 1) * 1.08, Y3 = function (v) { return P3.y + P3.h - v / ymax * P3.h; };
      ctx.strokeStyle = Tk.rule; ctx.lineWidth = 1; ctx.font = '11px ' + Tk.fontMono; ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'center';
      [0.5, 1, 3, 10, 30, 100, 300].forEach(function (t) { var xx = X3(Math.log10(t)); ctx.beginPath(); ctx.moveTo(xx, P3.y); ctx.lineTo(xx, P3.y + P3.h); ctx.stroke(); ctx.fillText(String(t), xx, P3.y + P3.h + 14); });
      ctx.textAlign = 'right';
      for (var v = 0; v <= ymax; v += 0.5) { ctx.beginPath(); ctx.moveTo(P3.x, Y3(v)); ctx.lineTo(P3.x + P3.w, Y3(v)); ctx.stroke(); ctx.fillText(v.toFixed(1), P3.x - 4, Y3(v) + 4); }
      ctx.strokeStyle = Tk.figLine; ctx.strokeRect(P3.x, P3.y, P3.w, P3.h);
      ctx.fillStyle = Tk.figInk; ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'center'; ctx.fillText('온도 T (K, 로그 눈금), 지금 B = ' + st.B.toFixed(2) + ' T', P3.x + P3.w / 2, P3.y + P3.h + 30);
      ctx.save(); ctx.beginPath(); ctx.rect(P3.x, P3.y, P3.w, P3.h); ctx.clip();
      var Sm = Math.log(2 * J + 1);
      ctx.strokeStyle = Tk.figGreen; ctx.setLineDash([1, 4]); ctx.beginPath(); ctx.moveTo(P3.x, Y3(Sm)); ctx.lineTo(P3.x + P3.w, Y3(Sm)); ctx.stroke(); ctx.setLineDash([]);
      [['S', Tk.figGreen], ['C', Tk.figRed]].forEach(function (a) {
        ctx.strokeStyle = a[1]; ctx.lineWidth = 2.4; ctx.beginPath();
        for (var i = 0; i <= 200; i++) { var lt = lo + (hi - lo) * i / 200, q = stat(J, st.g * MUB_K * st.B / Math.pow(10, lt)); if (i) ctx.lineTo(X3(lt), Y3(q[a[0]])); else ctx.moveTo(X3(lt), Y3(q[a[0]])); }
        ctx.stroke();
      });
      ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(X3(st.lT), P3.y); ctx.lineTo(X3(st.lT), P3.y + P3.h); ctx.stroke();
      ctx.restore();
      ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = Tk.figGreen; ctx.fillText('S/R  (위 점선: ln(2J+1) = ' + Sm.toFixed(3) + ')', P3.x + 6, P3.y - 6);
      ctx.fillStyle = Tk.figRed; ctx.textAlign = 'right'; ctx.fillText('C/R (쇼트키)', P3.x + P3.w, P3.y - 6);
      // 읽은 값
      rX.set(x.toFixed(3) + '  (B/T = ' + rr0.toFixed(3) + ' T/K)');
      rM.set(s.Mz.toFixed(3) + ' / ' + ((J + 1) / (3 * J) * x).toFixed(3));
      rE.set((st.g * Math.sqrt(J * (J + 1))).toFixed(2) + ' μ_B');
      rS.set(s.S.toFixed(4) + ' · ' + s.C.toFixed(4));
    }
    api.onResize(draw);
    draw();
  },
});
