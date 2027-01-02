/* 열·통계물리학 6 보스 기체와 복사: 고체 열용량 모형 비교기 — 디바이·아인슈타인 C_V(T), 로그–로그, 열을 나르는 모드 */
Sims.register('mj-debye-einstein-heat-capacity', {
  title: '고체 열용량 모형 비교기: 디바이와 아인슈타인',
  caption: '물질 단추나 θ_D 슬라이더로 디바이 온도를 고르고 온도 T 를 바꿔 보자(위 그래프를 끌어도 된다). 왼쪽 위는 몰 열용량 C_V,m(T)(디바이 실선, 아인슈타인 점선, 3R 수평선), 왼쪽 아래는 같은 곡선의 로그–로그 그림으로 디바이 곡선은 저온에서 기울기 3 인 T³ 법칙 직선(가는 점선)에 붙지만 아인슈타인 곡선은 지수적으로 꺾여 내려간다. 오른쪽 위는 디바이 상태 밀도 g(ω) = 9Nω²/ω_D³ 위에 지금 온도에서 각 모드가 열용량에 내는 몫 g(ω)·x²eˣ/(eˣ − 1)² (x = ħω/k_BT)를 칠한 것으로, 저온에서는 낮은 진동수 모드만 열을 나른다. 오른쪽 아래 막대는 ħω < k_BT 인 모드의 비율(3N 에 대한)과 ω_D·ω_E 모드 하나의 평균 포논 수이다. θ_D 는 저온 열용량에서 얻은 대표값이고, 격자 진동만 다루며 금속의 전자 열용량은 넣지 않았다. 예제 8 의 점은 모의 자료이다.',
  init: function (api) {
    var R = 8.314462618, R3 = 3 * R;
    var MATS = [['납', 105], ['구리', 343], ['알루미늄', 428], ['규소', 645], ['다이아몬드', 2230], ['예제 8 결정', 196]];
    var DATA8 = [[10, 0.26], [20, 2.0], [40, 9.6], [80, 18.9], [150, 23.0], [200, 23.7]];
    var st = { thD: 343, thE: 0.775 * 343, lock: true, T: 100, mat: 1 };
    var cv = api.canvas({ aspect: function (w) { return w < 640 ? 1.9 : 0.62; }, label: '디바이와 아인슈타인 열용량 곡선, 로그–로그 그림, 상태 밀도와 열을 나르는 모드' });
    var ctx = cv.ctx;
    var rC = api.readout('C_V,m (디바이 · 아인슈타인 · T³ 법칙)');
    var rF = api.readout('C_V/3R (디바이)');
    var gM = api.group();
    var mb = MATS.map(function (m, i) {
      return api.button(m[0] + ' ' + m[1] + ' K', function () { pick(i); }, { toggle: true, pressed: i === st.mat, parent: gM });
    });
    var custom = api.button('사용자 정의', function () { pick(-1); }, { toggle: true, pressed: false, parent: gM });
    function lg(v) { return Math.log10(v); }
    var sD = api.slider({ id: 'mj-debye-einstein-heat-capacity-thd', label: '디바이 온도 θ_D', min: lg(50), max: lg(2500), step: 0.001, value: lg(st.thD),
      format: function (v) { var x = Math.pow(10, v); if (st.mat >= 0 && Math.abs(x / MATS[st.mat][1] - 1) < 0.002) x = MATS[st.mat][1]; return Math.round(x) + ' K'; },
      onInput: function (v) { var old = st.thD; st.thD = Math.pow(10, v); if (st.lock) { st.thE = 0.775 * st.thD; sE.input.value = lg(st.thE); sE.set(lg(st.thE)); } st.T = Math.min(st.T * st.thD / old, 1.5 * st.thD); sT.set(st.T / st.thD); } });
    var gL = api.group();
    var lockB = api.button('θ_E = 0.775 θ_D 로 맞추기', function () { st.lock = !st.lock; lockB.setAttribute('aria-pressed', st.lock ? 'true' : 'false'); if (st.lock) { st.thE = 0.775 * st.thD; sE.set(lg(st.thE)); } draw(); }, { toggle: true, pressed: true, parent: gL });
    var sE = api.slider({ id: 'mj-debye-einstein-heat-capacity-the', label: '아인슈타인 온도 θ_E', min: lg(30), max: lg(2500), step: 0.001, value: lg(st.thE),
      format: function (v) { var x = Math.pow(10, v); if (st.lock && Math.abs(x / (0.775 * st.thD) - 1) < 0.002) x = 0.775 * st.thD; return Math.round(x) + ' K'; },
      onInput: function (v) { var e = Math.pow(10, v); if (st.lock && Math.abs(e - 0.775 * st.thD) > 1) { st.lock = false; lockB.setAttribute('aria-pressed', 'false'); } st.thE = e; draw(); } });
    var sT = api.slider({ id: 'mj-debye-einstein-heat-capacity-t', label: '온도 T', min: 0.003, max: 1.5, step: 0.001, value: st.T / st.thD,
      format: function (v) { var t = v * st.thD; return (t < 10 ? t.toFixed(2) : t.toFixed(1)) + ' K'; },
      onInput: function (v) { st.T = v * st.thD; draw(); } });
    function pick(i) {
      st.mat = i;
      mb.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      custom.setAttribute('aria-pressed', i < 0 ? 'true' : 'false');
      if (i < 0) { draw(); return; }
      var th = MATS[i][1], t = st.T / st.thD;
      st.thD = th; sD.input.value = lg(th);
      sD.set(lg(th)); st.thD = th;
      if (i === 5) { st.lock = false; lockB.setAttribute('aria-pressed', 'false'); sE.set(lg(157)); st.thE = 157; st.T = 40; }
      else { st.lock = true; lockB.setAttribute('aria-pressed', 'true'); sE.set(lg(0.775 * th)); st.thE = 0.775 * th; st.T = Math.min(t, 1.5) * th; }
      sT.set(st.T / st.thD);
    }
    // C/3R
    function fC(x) { if (x < 1e-6) return x * x; var e = Math.exp(-x), d = 1 - e; return x * x * x * x * e / (d * d); }
    function debye(T, th) {
      if (T <= 0) return 0; var xd = Math.min(th / T, 60), n = 160, h = xd / n, s = fC(0) + fC(xd);
      for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * fC(i * h);
      return 3 * Math.pow(T / th, 3) * s * h / 3;
    }
    function einst(T, th) { if (T <= 0) return 0; var x = th / T; if (x > 700) return 0; var e = Math.exp(-x), d = 1 - e; return x * x * e / (d * d); }
    function nbar(x) { return x > 700 ? 0 : 1 / Math.expm1(x); }
    var drag = false, topBox = null;
    function setFromX(px) { if (!topBox) return; var f = (px - topBox.x) / topBox.w; f = Math.max(0.003, Math.min(1.5, f * 1.5)); sT.set(f); }
    cv.canvas.addEventListener('pointerdown', function (e) { var r = cv.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (topBox && x >= topBox.x - 6 && x <= topBox.x + topBox.w + 6 && y >= topBox.y && y <= topBox.y + topBox.h) { drag = true; cv.canvas.setPointerCapture(e.pointerId); setFromX(x); } });
    cv.canvas.addEventListener('pointermove', function (e) { if (!drag) return; var r = cv.canvas.getBoundingClientRect(); setFromX(e.clientX - r.left); });
    cv.canvas.addEventListener('pointerup', function () { drag = false; });

    function frame(Tk, P, title) {
      ctx.strokeStyle = Tk.figLine; ctx.lineWidth = 1; ctx.setLineDash([]); ctx.strokeRect(P.x, P.y, P.w, P.h);
      ctx.fillStyle = Tk.figInk; ctx.font = '600 12px ' + Tk.fontBody; ctx.textAlign = 'left'; ctx.fillText(title, P.x, P.y - 6);
    }
    function line(pts, col, w, dash) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.beginPath(); var on = false; pts.forEach(function (p) { if (p == null || !isFinite(p[1])) { on = false; return; } if (on) ctx.lineTo(p[0], p[1]); else { ctx.moveTo(p[0], p[1]); on = true; } }); ctx.stroke(); ctx.setLineDash([]); }
    function draw() {
      var Tk = api.tokens(), w = cv.w, h = cv.h, nar = w < 640;
      ctx.clearRect(0, 0, w, h);
      var P1, P2, P3, P4;
      if (nar) { var ph = (h - 150) / 4; P1 = { x: 46, y: 20, w: w - 58, h: ph }; P2 = { x: 46, y: P1.y + ph + 50, w: w - 58, h: ph }; P3 = { x: 46, y: P2.y + ph + 42, w: w - 58, h: ph * 0.95 }; P4 = { x: 46, y: P3.y + ph + 40, w: w - 58, h: ph * 0.85 }; }
      else { var lw = w * 0.6; P1 = { x: 50, y: 22, w: lw - 64, h: h * 0.44 }; P2 = { x: 50, y: h * 0.44 + 80, w: lw - 64, h: h * 0.56 - 110 }; P3 = { x: lw + 20, y: 22, w: w - lw - 32, h: h * 0.44 }; P4 = { x: lw + 20, y: h * 0.44 + 80, w: w - lw - 32, h: h * 0.56 - 110 }; }
      topBox = P1;
      var th = st.thD, tE = st.thE, T = st.T, Tmax = 1.5 * th;
      // 위: 선형
      frame(Tk, P1, 'C_V,m (J/(mol·K)) — 그래프를 끌어 온도 바꾸기');
      var X = function (t) { return P1.x + t / Tmax * P1.w; }, Y = function (c) { return P1.y + P1.h - c / 27 * P1.h; };
      ctx.font = '11px ' + Tk.fontMono; ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'right';
      [0, 10, 20].forEach(function (c) { ctx.fillText(String(c), P1.x - 4, Y(c) + 4); });
      ctx.textAlign = 'center';
      for (var k = 0; k <= 6; k++) { var tv = Tmax * k / 6; ctx.fillText(tv < 100 ? tv.toFixed(tv < 10 ? 1 : 0) : Math.round(tv), X(tv), P1.y + P1.h + 13); }
      ctx.fillStyle = Tk.figInk; ctx.font = '12px ' + Tk.fontBody; ctx.fillText('T (K)', P1.x + P1.w / 2, P1.y + P1.h + 28);
      line([[P1.x, Y(R3)], [P1.x + P1.w, Y(R3)]], Tk.figMuted, 1, [2, 4]);
      ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'left'; ctx.fillText('3R = 24.9', P1.x + 4, Y(R3) - 4);
      var dp = [], ep = [];
      for (var i = 0; i <= 200; i++) { var t = Tmax * i / 200; dp.push([X(t), Y(R3 * debye(t, th))]); ep.push([X(t), Y(R3 * einst(t, tE))]); }
      line(ep, Tk.figRed, 2.2, [6, 4]); line(dp, Tk.figBlue, 2.6);
      if (st.mat === 5) DATA8.forEach(function (d) { if (d[0] <= Tmax) { ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1.6; ctx.fillStyle = Tk.paper || Tk.figPaper; ctx.beginPath(); ctx.arc(X(d[0]), Y(d[1]), 4.5, 0, 7); ctx.fill(); ctx.stroke(); } });
      line([[X(T), P1.y], [X(T), P1.y + P1.h]], Tk.figInk, 1.5);
      ctx.fillStyle = Tk.figBlue; ctx.beginPath(); ctx.arc(X(T), Y(R3 * debye(T, th)), 4.5, 0, 7); ctx.fill();
      ctx.fillStyle = Tk.figRed; ctx.beginPath(); ctx.arc(X(T), Y(R3 * einst(T, tE)), 4, 0, 7); ctx.fill();
      ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'right';
      ctx.fillStyle = Tk.figBlue; ctx.fillText('디바이 (θ_D = ' + Math.round(th) + ' K)', P1.x + P1.w - 6, Y(10));
      ctx.fillStyle = Tk.figRed; ctx.fillText('아인슈타인 (θ_E = ' + Math.round(tE) + ' K) - - -', P1.x + P1.w - 6, Y(5));
      if (st.mat === 5) { ctx.fillStyle = Tk.figInk; ctx.fillText('○ 예제 8 모의 자료', P1.x + P1.w - 6, Y(15)); }
      // 아래: 로그–로그
      frame(Tk, P2, '로그–로그: C_V,m (J/(mol·K)) 대 T (K)');
      var l0 = Math.log10(0.02 * th), l1 = Math.log10(Tmax), c0 = -4, c1 = Math.log10(40);
      var LX = function (t) { return P2.x + (Math.log10(t) - l0) / (l1 - l0) * P2.w; }, LY = function (c) { return P2.y + P2.h - (Math.log10(c) - c0) / (c1 - c0) * P2.h; };
      ctx.font = '11px ' + Tk.fontMono; ctx.fillStyle = Tk.figMuted; ctx.textAlign = 'right'; ctx.strokeStyle = Tk.rule; ctx.lineWidth = 1;
      [1e-4, 1e-3, 1e-2, 0.1, 1, 10].forEach(function (c) { var yy = LY(c); ctx.beginPath(); ctx.moveTo(P2.x, yy); ctx.lineTo(P2.x + P2.w, yy); ctx.stroke(); ctx.fillText(c >= 1 ? String(c) : '1e' + Math.round(Math.log10(c)), P2.x - 4, yy + 4); });
      ctx.textAlign = 'center';
      [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000].forEach(function (t) { if (Math.log10(t) >= l0 && Math.log10(t) <= l1) { var xx = LX(t); ctx.beginPath(); ctx.moveTo(xx, P2.y); ctx.lineTo(xx, P2.y + P2.h); ctx.stroke(); ctx.fillText(String(t), xx, P2.y + P2.h + 13); } });
      var ld = [], le = [], l3 = [];
      for (i = 0; i <= 200; i++) { var lt = l0 + (l1 - l0) * i / 200, tt = Math.pow(10, lt), cd = R3 * debye(tt, th), ce = R3 * einst(tt, tE), c3 = 1944 * Math.pow(tt / th, 3);
        ld.push(cd > 1e-4 ? [LX(tt), LY(cd)] : null); le.push(ce > 1e-4 ? [LX(tt), LY(ce)] : null); l3.push(c3 > 1e-4 && c3 < 40 ? [LX(tt), LY(c3)] : null); }
      ctx.save(); ctx.beginPath(); ctx.rect(P2.x, P2.y, P2.w, P2.h); ctx.clip();
      line(l3, Tk.figMuted, 1.2, [2, 3]); line(le, Tk.figRed, 2.2, [6, 4]); line(ld, Tk.figBlue, 2.6);
      if (st.mat === 5) DATA8.forEach(function (d) { ctx.strokeStyle = Tk.figInk; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(LX(d[0]), LY(d[1]), 4, 0, 7); ctx.stroke(); });
      line([[LX(T), P2.y], [LX(T), P2.y + P2.h]], Tk.figInk, 1.5);
      ctx.restore();
      ctx.fillStyle = Tk.figMuted; ctx.font = '12px ' + Tk.fontBody; ctx.textAlign = 'right'; ctx.fillText('점선: T³ 법칙 1944(T/θ_D)³ (기울기 3)', P2.x + P2.w - 6, P2.y + P2.h - 8);
      // 오른쪽 위: 상태 밀도
      frame(Tk, P3, '디바이 g(ω)와 열을 나르는 모드(칠한 부분)');
      var GX = function (u) { return P3.x + u / 1.1 * P3.w; }, GY = function (g) { return P3.y + P3.h - g / 10 * P3.h; };
      var fill = [[GX(0), GY(0)]];
      for (i = 0; i <= 120; i++) { var u = i / 120, g = 9 * u * u, x = u * th / Math.max(T, 1e-9), wgt = x < 1e-6 ? 1 : x * x * Math.exp(-x) / Math.pow(1 - Math.exp(-x), 2); fill.push([GX(u), GY(g * wgt)]); }
      fill.push([GX(1), GY(0)]);
      ctx.fillStyle = Tk.figSoftAmber; ctx.beginPath(); fill.forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill();
      line(fill.slice(1, -1), Tk.figAmber, 1.6);
      var gp = []; for (i = 0; i <= 60; i++) { u = i / 60; gp.push([GX(u), GY(9 * u * u)]); } gp.push([GX(1), GY(0)]);
      line(gp, Tk.figBlue, 2.4);
      var uT = T / th; if (uT <= 1.1) { line([[GX(uT), P3.y], [GX(uT), P3.y + P3.h]], Tk.figInk, 1.2, [4, 3]); ctx.fillStyle = Tk.figInk; ctx.textAlign = uT > 0.6 ? 'right' : 'left'; ctx.fillText('ħω = k_BT', GX(uT) + (uT > 0.6 ? -4 : 4), P3.y + 14); }
      var uE = tE / th; if (uE <= 1.1) { line([[GX(uE), GY(0)], [GX(uE), GY(8)]], Tk.figRed, 2, [6, 4]); ctx.fillStyle = Tk.figRed; ctx.textAlign = 'right'; ctx.fillText('ω_E', GX(uE) - 4, GY(8) + 4); }
      ctx.fillStyle = Tk.figMuted; ctx.font = '11px ' + Tk.fontMono; ctx.textAlign = 'center';
      [0, 0.5, 1].forEach(function (u) { ctx.fillText(String(u), GX(u), P3.y + P3.h + 13); });
      ctx.font = '12px ' + Tk.fontBody; ctx.fillStyle = Tk.figInk; ctx.fillText('ω/ω_D', P3.x + P3.w / 2, P3.y + P3.h + 28);
      // 오른쪽 아래: 막대
      frame(Tk, P4, '지금 온도에서');
      var bars = [['ħω < k_BT 인 모드 비율', Math.min(1, Math.pow(T / th, 3)), Tk.figTeal], ['n̄ (ω_D 모드)', nbar(th / T), Tk.figBlue], ['n̄ (ω_E 모드)', nbar(tE / T), Tk.figRed]];
      var bh = Math.min(16, P4.h / 6), bw = P4.w - 12;
      bars.forEach(function (b, k) {
        var y = P4.y + 10 + k * (P4.h - 14) / 3;
        ctx.fillStyle = Tk.figInk; ctx.textAlign = 'left'; ctx.font = '12px ' + Tk.fontBody;
        var val = b[1]; ctx.fillText(b[0] + ' = ' + (val === 0 ? '0' : val < 1e-3 ? val.toExponential(1) : val.toFixed(3)), P4.x + 6, y + 12);
        ctx.strokeStyle = Tk.figLine; ctx.lineWidth = 1; ctx.strokeRect(P4.x + 6, y + 17, bw, bh);
        ctx.fillStyle = b[2]; ctx.fillRect(P4.x + 6, y + 17, Math.min(val / 1.2, 1) * bw, bh);
      });
      ctx.fillStyle = Tk.figMuted; ctx.font = '11px ' + Tk.fontBody; ctx.textAlign = 'right'; ctx.fillText('막대 끝 = 1.2', P4.x + P4.w, P4.y - 6);
      var cd0 = R3 * debye(T, th), ce0 = R3 * einst(T, tE), c30 = 1944 * Math.pow(T / th, 3);
      var fm = function (c) { return c === 0 ? '0' : c < 1e-3 ? c.toExponential(1) : c.toFixed(c < 1 ? 3 : 2); };
      rC.set(fm(cd0) + ' · ' + fm(ce0) + ' · ' + (c30 < 1000 ? (c30 < 1 ? fm(c30) : c30.toFixed(1)) : '>1000') + ' J/(mol·K)');
      rF.set((cd0 / R3).toFixed(3) + ' (T/θ_D = ' + (T / th).toFixed(3) + ')');
    }
    api.onResize(draw);
    draw();
  },
});
