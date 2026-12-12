/* 열·통계물리학 3 바른틀 앙상블: 2준위계 탐색기 — Z₁ 의 두 항, 점유 확률, U, 쇼트키 열용량, 에너지 요동 */
Sims.register('mj-two-level-schottky', {
  title: '2준위계 탐색기: 분배 함수, 쇼트키 열용량, 에너지 요동',
  caption: '간격 Δ/k_B, 축퇴도 g₀·g₁ 과 열원의 온도 T 를 바꿔 보자. 왼쪽 위는 분배 함수 Z₁ = g₀ + g₁e^(−Δ/k_BT) 의 두 항, 왼쪽 아래는 볼츠만 확률에 따라 매번 새로 뽑은 입자 100 개의 배치이다. 오른쪽은 들뜬 준위 점유 P₁, U/NΔ, C_V/Nk_B, S/Nk_B 를 로그 온도 축에 그린 곡선이고 세로선이 지금 온도이다. 쇼트키 봉우리는 g₁/g₀ 가 클수록 낮은 온도에서 높게 서고, 그 근처에서 N 개 계의 에너지 출렁임(뽑은 표본의 표준 편차)이 √(k_BT²C_V) 와 같아지며 가장 크다. 입자는 서로 독립이고 구별되며(결정 자리), 열원은 양의 온도이다(음의 온도는 다루지 않는다).',
  init: function (api) {
    var st = { lD: Math.log10(100), g0: 1, g1: 3, lT: Math.log10(35), N: 100 };
    var cv = api.canvas({ aspect: function (w) { return w < 640 ? 1.45 : 0.52; }, label: '2준위계의 분배 함수 항, 입자 배치, 열역학량 곡선' });
    var ctx = cv.ctx;
    var rZ = api.readout('Z₁ = g₀ + g₁e^(−Δ/k_BT)');
    var rP = api.readout('P₁ · U/NΔ · C_V/Nk_B · S/Nk_B');
    var rF = api.readout('N 개 계의 에너지 표준 편차 (단위 Δ): 표본 / √(k_BT²C_V)');
    var rK = api.readout('봉우리');
    api.slider({ id: 'mj-two-level-schottky-d', label: '간격 Δ/k_B', min: Math.log10(0.5), max: Math.log10(500), step: 0.001, value: st.lD,
      format: function (v) { var d = Math.pow(10, v); return (d < 10 ? d.toFixed(2) : d.toFixed(0)) + ' K'; }, onInput: function (v) { st.lD = v; reset(); } });
    var sg0 = api.slider({ id: 'mj-two-level-schottky-g0', label: '바닥 축퇴도 g₀', min: 1, max: 5, step: 1, value: st.g0, onInput: function (v) { st.g0 = v; reset(); } });
    var sg1 = api.slider({ id: 'mj-two-level-schottky-g1', label: '들뜬 축퇴도 g₁', min: 1, max: 5, step: 1, value: st.g1, onInput: function (v) { st.g1 = v; reset(); } });
    var sT = api.slider({ id: 'mj-two-level-schottky-t', label: '온도 T', min: Math.log10(0.05), max: Math.log10(5000), step: 0.001, value: st.lT,
      format: function (v) { var t = Math.pow(10, v); return (t < 1 ? t.toFixed(3) : t < 10 ? t.toFixed(2) : t < 100 ? t.toFixed(1) : t.toFixed(0)) + ' K'; }, onInput: function (v) { st.lT = v; reset(); } });
    var gN = api.group();
    var nb = [10, 100, 1000].map(function (n) { return api.button('N = ' + n, function () { st.N = n; nb.forEach(function (b, i) { b.setAttribute('aria-pressed', [10, 100, 1000][i] === n ? 'true' : 'false'); }); reset(); }, { toggle: true, pressed: n === st.N, parent: gN }); });
    var gP = api.group();
    api.button('봉우리 온도로', function () { sT.set(st.lD + Math.log10(peak().t)); }, { parent: gP });
    var play = api.button('멈춤', function () { if (L.playing || L.wanted) { L.pause(); play.textContent = '다시 뽑기 계속'; } else { L.play(); play.textContent = '멈춤'; } }, { parent: gP });

    function th(t) { // t = k_BT/Δ
      var x = 1 / t, r = st.g1 / st.g0 * Math.exp(-x);
      return { x: x, r: r, P1: r / (1 + r), U: r / (1 + r), C: x * x * r / ((1 + r) * (1 + r)), S: Math.log(st.g0 * (1 + r)) + x * r / (1 + r) };
    }
    function peak() { var best = 0, bt = 1; for (var t = 0.05; t < 3; t *= 1.0015) { var c = th(t).C; if (c > best) { best = c; bt = t; } } return { t: bt, c: best }; }
    var samples = [], dots = [], acc = 0;
    function binom(n, p) { if (n <= 1000) { var k = 0; for (var i = 0; i < n; i++) if (Math.random() < p) k++; return k; } return 0; }
    function draw1() {
      var p = th(Math.pow(10, st.lT - st.lD)).P1;
      dots = []; for (var i = 0; i < 100; i++) dots.push({ up: Math.random() < p, u: Math.random() });
      samples.push(binom(st.N, p)); if (samples.length > 400) samples.shift();
    }
    function reset() { samples = []; for (var i = 0; i < 60; i++) draw1(); draw(); }
    var L = api.loop(function (dt) { acc += dt; if (acc > 0.18) { acc = 0; draw1(); draw(); } });

    function draw() {
      var Tk = api.tokens(), w = cv.w, h = cv.h, narrow = w < 640;
      ctx.clearRect(0, 0, w, h);
      var D = Math.pow(10, st.lD), T = Math.pow(10, st.lT), t = T / D, q = th(t);
      var P1, P2, P3;
      if (narrow) { P1 = { x: 14, y: 22, w: w - 28, h: h * 0.17 }; P2 = { x: 14, y: h * 0.17 + 52, w: w - 28, h: h * 0.2 }; P3 = { x: 44, y: h * 0.43 + 40, w: w - 60, h: h * 0.57 - 86 }; }
      else { var lw = w * 0.4; P1 = { x: 14, y: 22, w: lw - 24, h: h * 0.3 }; P2 = { x: 14, y: h * 0.3 + 62, w: lw - 24, h: h * 0.7 - 84 }; P3 = { x: lw + 44, y: 22, w: w - lw - 58, h: h - 64 }; }
      // Z₁ 항 막대
      var a = st.g0, b = st.g1 * Math.exp(-q.x), Z = a + b;
      ctx.font = '600 12px ' + Tk.fontBody; ctx.fillStyle = Tk.figInk; ctx.textAlign = 'left';
      ctx.fillText('Z₁ 의 두 항 (합 ' + Z.toFixed(3) + ')', P1.x, P1.y - 6);
      var sc = P1.w / Math.max(st.g0 + st.g1, 1), bh = Math.min(22, P1.h / 2.6);
      [[a, 'g₀ = ' + st.g0, Tk.figBlue, Tk.figSoftBlue], [b, 'g₁e^(−Δ/k_BT) = ' + b.toFixed(3), Tk.figRed, Tk.figSoftRed]].forEach(function (it, i) {
        var y = P1.y + 6 + i * (bh + 18);
        ctx.fillStyle = it[3]; ctx.fillRect(P1.x, y, it[0] * sc, bh); ctx.strokeStyle = it[2]; ctx.lineWidth = 1.4; ctx.strokeRect(P1.x, y, Math.max(it[0] * sc, 1), bh);
        ctx.fillStyle = Tk.figInk; ctx.font = '12px ' + Tk.fontBody; ctx.fillText(it[1], P1.x + 4, y + bh + 13);
      });
      ctx.strokeStyle = Tk.figMuted; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(P1.x + st.g0 * sc, P1.y); ctx.lineTo(P1.x + st.g0 * sc, P1.y + P1.h); ctx.stroke(); ctx.setLineDash([]);
      // 입자 배치
      var yU = P2.y + 26, yL = P2.y + P2.h - 10;
      ctx.font = '600 12px ' + Tk.fontBody; ctx.fillStyle = Tk.figInk; ctx.fillText('입자 100 개 (볼츠만 확률로 매번 새로 뽑음)', P2.x, P2.y - 6);
      ctx.lineWidth = 3; ctx.strokeStyle = Tk.figRed; ctx.beginPath(); ctx.moveTo(P2.x, yU); ctx.lineTo(P2.x + P2.w - 70, yU); ctx.stroke();
      ctx.strokeStyle = Tk.figBlue; ctx.beginPath(); ctx.moveTo(P2.x, yL); ctx.lineTo(P2.x + P2.w - 70, yL); ctx.stroke();
      ctx.font = '12px ' + Tk.fontBody; ctx.fillStyle = Tk.figRed; ctx.fillText('Δ (g₁ = ' + st.g1 + ')', P2.x + P2.w - 64, yU + 4);
      ctx.fillStyle = Tk.figBlue; ctx.fillText('0 (g₀ = ' + st.g0 + ')', P2.x + P2.w - 64, yL + 4);
      var nU = 0, iu = 0, il = 0; dots.forEach(function (d) { if (d.up) nU++; });
      var bw = P2.w - 80;
      dots.forEach(function (d) {
        var k = d.up ? iu++ : il++, row = Math.floor(k / 25), col = k % 25;
        var x = P2.x + 6 + col * (bw / 25), y = d.up ? yU - 7 - row * 9 : yL - 7 - row * 9;
        ctx.fillStyle = d.up ? Tk.figRed : Tk.figBlue; ctx.beginPath(); ctx.arc(x, y, 3.4, 0, 7); ctx.fill();
      });
      ctx.fillStyle = Tk.figMuted; ctx.font = '12px ' + Tk.fontBody; ctx.fillText('위 ' + nU + ' 개 / 아래 ' + (100 - nU) + ' 개 (기댓값 위 ' + (100 * q.P1).toFixed(1) + ')', P2.x, P2.y + 12);
      // 곡선
      var lo = -2, hi = Math.log10(30);
      var X = function (lt) { return P3.x + (lt - lo) / (hi - lo) * P3.w; };
      var ymax = Math.max(Math.log(st.g0 + st.g1), peak().c, 1) * 1.08;
      var Y = function (v) { return P3.y + P3.h - v / ymax * P3.h; };
      ctx.strokeStyle = Tk.rule; ctx.lineWidth = 1; ctx.font = '11px ' + Tk.fontMono; ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'center';
      [0.01, 0.1, 1, 10].forEach(function (v) { var xx = X(Math.log10(v)); ctx.beginPath(); ctx.moveTo(xx, P3.y); ctx.lineTo(xx, P3.y + P3.h); ctx.stroke(); ctx.fillText(String(v), xx, P3.y + P3.h + 14); });
      ctx.textAlign = 'right';
      for (var v = 0; v <= ymax; v += 0.5) { ctx.beginPath(); ctx.moveTo(P3.x, Y(v)); ctx.lineTo(P3.x + P3.w, Y(v)); ctx.stroke(); ctx.fillText(v.toFixed(1), P3.x - 4, Y(v) + 4); }
      ctx.strokeStyle = Tk.figLine; ctx.strokeRect(P3.x, P3.y, P3.w, P3.h);
      ctx.fillStyle = Tk.figInk; ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'center';
      ctx.fillText('k_BT/Δ (로그 눈금)', P3.x + P3.w / 2, P3.y + P3.h + 30);
      var ser = [['P₁', 'P1', Tk.figViolet, [6, 4]], ['U/NΔ', 'U', Tk.figGreen, [2, 3]], ['C_V/Nk_B', 'C', Tk.figRed, []], ['S/Nk_B', 'S', Tk.figBlue, []]];
      ctx.save(); ctx.beginPath(); ctx.rect(P3.x, P3.y, P3.w, P3.h); ctx.clip();
      ser.forEach(function (s) {
        ctx.strokeStyle = s[2]; ctx.lineWidth = s[1] === 'C' ? 2.6 : 2; ctx.setLineDash(s[3]); ctx.beginPath();
        for (var i = 0; i <= 300; i++) { var lt = lo + (hi - lo) * i / 300, val = th(Math.pow(10, lt))[s[1]]; if (i) ctx.lineTo(X(lt), Y(val)); else ctx.moveTo(X(lt), Y(val)); }
        ctx.stroke();
      });
      ctx.setLineDash([]);
      var S1 = Math.log(st.g0 + st.g1);
      ctx.strokeStyle = Tk.figBlue; ctx.setLineDash([1, 4]); ctx.beginPath(); ctx.moveTo(P3.x, Y(S1)); ctx.lineTo(P3.x + P3.w, Y(S1)); ctx.stroke(); ctx.setLineDash([]);
      var lt0 = Math.log10(t);
      ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(lt0), P3.y); ctx.lineTo(X(lt0), P3.y + P3.h); ctx.stroke();
      ser.forEach(function (s) { ctx.fillStyle = s[2]; ctx.beginPath(); ctx.arc(X(lt0), Y(q[s[1]]), 4.5, 0, 7); ctx.fill(); });
      ctx.restore();
      // 범례
      ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'left';
      ser.forEach(function (s, i) { var lx = P3.x + 8, ly = P3.y + 16 + i * 17; ctx.strokeStyle = s[2]; ctx.lineWidth = 2.2; ctx.setLineDash(s[3]); ctx.beginPath(); ctx.moveTo(lx, ly - 4); ctx.lineTo(lx + 22, ly - 4); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = s[2]; ctx.fillText(s[0], lx + 28, ly); });
      ctx.fillStyle = Tk.figBlue; ctx.textAlign = 'right'; ctx.fillText('ln(g₀ + g₁)', P3.x + P3.w - 4, Y(S1) - 5);
      if (lt0 < lo || lt0 > hi) { ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'left'; ctx.fillText(lt0 < lo ? '← 지금 온도는 그래프 왼쪽 밖' : '지금 온도는 그래프 오른쪽 밖 →', P3.x + 90, P3.y + P3.h - 8); }
      // 읽은 값
      rZ.set(st.g0 + ' + ' + st.g1 + '·e^(−' + (q.x < 100 ? q.x.toFixed(3) : '…') + ') = ' + Z.toFixed(4));
      rP.set(q.P1.toFixed(3) + ' · ' + q.U.toFixed(3) + ' · ' + q.C.toFixed(3) + ' · ' + q.S.toFixed(3));
      var m = 0, m2 = 0; samples.forEach(function (k) { m += k; m2 += k * k; }); var n = samples.length; m /= n; var sd = Math.sqrt(Math.max(m2 / n - m * m, 0));
      var th_ = Math.sqrt(st.N * q.C) * t;
      rF.set('N = ' + st.N + ': ' + sd.toFixed(2) + ' / ' + th_.toFixed(2) + ' (표본 ' + n + ' 개)');
      var pk = peak(); rK.set('k_BT/Δ = ' + pk.t.toFixed(3) + ' (T = ' + (pk.t * D < 10 ? (pk.t * D).toFixed(3) : (pk.t * D).toFixed(1)) + ' K), C_V/Nk_B = ' + pk.c.toFixed(3));
    }
    api.onResize(draw);
    reset();
    if (api.reduced) { play.textContent = '다시 뽑기 계속'; }
  },
});
