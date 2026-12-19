/* 세포생물학 4 수용체 매개 내포 작용: 수용체 내포–재순환–분해 모형
   dR_s/dt = s − k_e R_s + k_r R_i,  dR_i/dt = k_e R_s − (k_r + k_d) R_i,  분해 흐름 = k_d R_i.
   정류 상태 R_s = s(k_r + k_d)/(k_e k_d), 분해로 가는 분율 f_deg = k_d/(k_r + k_d). */
Sims.register('mj-receptor-recycling', {
  title: '수용체의 내포–재순환–분해 — 표면 수용체 수는 어떻게 정해지나',
  caption: '내재화 k_e, 재순환 k_r, 엔도솜에서 리소좀으로 가는 분율 f_deg(= k_d/(k_r + k_d)), 합성 속도 s 를 바꾸며 표면·엔도솜 수용체 수가 24 시간 동안 어떻게 새 정류 상태로 옮겨 가는지 보자. ' +
    '곡선은 늘 처음 값(s 60 개/min, k_e 0.17, k_r 0.10, k_d 0.002 min⁻¹)의 정류 상태에서 출발한다. f_deg 가 조금만 커져도(PCSK9) 수용체가 여러 번 재사용되는 동안 샘이 쌓여 표면 수용체가 크게 준다. ' +
    'LDL 흡수 속도는 k_e × R_s × 점유율로 셈하며 점유율은 0.5 로 두었다. 표면에서 바로 분해되는 길은 없다고 가정했으므로, 분해나 내재화가 0 이면 정류 상태가 없고 수용체가 계속 쌓인다.',
  init: function (api) {
    var BASE = { s: 60, ke: 0.17, kr: 0.10, kd: 0.002 };
    var st = { s: 60, ke: 0.17, kr: 0.10, f: 0.002 / 0.102 };
    var TH = 1440, THETA = 0.5;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.2 : 0.5; }, label: '표면·엔도솜 수용체 수의 시간 곡선과 세 구획 사이의 흐름' });
    var ctx = cv.ctx;
    function kd() { return st.f >= 0.999 ? 1e3 : st.kr * st.f / (1 - st.f); }
    var sKe = api.slider({ id: 'mj-receptor-recycling-ke', label: '내재화 k_e', min: 0, max: 0.5, step: 0.005, value: st.ke,
      format: function (v) { return v.toFixed(3) + ' min⁻¹'; }, onInput: function (v) { st.ke = v; run(); } });
    var sKr = api.slider({ id: 'mj-receptor-recycling-kr', label: '재순환 k_r', min: 0.01, max: 0.3, step: 0.005, value: st.kr,
      format: function (v) { return v.toFixed(3) + ' min⁻¹'; }, onInput: function (v) { st.kr = v; run(); } });
    var sF = api.slider({ id: 'mj-receptor-recycling-fdeg', label: '분해로 가는 분율 f_deg', min: 0, max: 0.9, step: 0.001, value: st.f,
      format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.f = v; run(); } });
    var sS = api.slider({ id: 'mj-receptor-recycling-s', label: '합성 속도 s', min: 0, max: 300, step: 5, value: st.s,
      format: function (v) { return v + ' 개/min'; }, onInput: function (v) { st.s = v; run(); } });
    var g = api.group();
    function setAll(o) {
      st.s = o.s; st.ke = o.ke; st.kr = o.kr; st.f = o.f;
      sS.input.value = o.s; sKe.input.value = o.ke; sKr.input.value = o.kr; sF.input.value = o.f;
      [sS, sKe, sKr, sF].forEach(function (x) { x.input.dispatchEvent(new Event('input')); });
      st.s = o.s; st.ke = o.ke; st.kr = o.kr; st.f = o.f;   // 슬라이더 눈금 반올림을 거치지 않은 정확한 값
      run();
    }
    api.button('처음 값', function () { setAll({ s: 60, ke: 0.17, kr: 0.10, f: 0.002 / 0.102 }); }, { parent: g });
    api.button('PCSK9 많음 (k_d 0.02)', function () { setAll({ s: st.s, ke: st.ke, kr: st.kr, f: st.kr > 0 ? 0.02 / (st.kr + 0.02) : 0 }); }, { parent: g });
    api.button('J.D. 돌연변이 (k_e → 0)', function () { setAll({ s: st.s, ke: 0, kr: st.kr, f: st.f }); }, { parent: g });
    api.button('PCSK9 차단 (f_deg → 0)', function () { setAll({ s: st.s, ke: st.ke, kr: st.kr, f: 0 }); }, { parent: g });

    var rFrac = api.readout('재순환만 있을 때 표면 분율 k_r/(k_e+k_r)');
    var rF = api.readout('f_deg');
    var rSS = api.readout('정류 상태 R_s');
    var rUp = api.readout('LDL 흡수 속도 (24 h)');
    var traj = null;

    function run() {
      var ke = st.ke, kr = st.kr, KD = kd(), s = st.s;
      var Rs = BASE.s * (BASE.kr + BASE.kd) / (BASE.ke * BASE.kd), Ri = BASE.ke * Rs / (BASE.kr + BASE.kd);
      var dt = 1, out = [[Rs, Ri]];
      function f(a, b) { return [s - ke * a + kr * b, ke * a - (kr + KD) * b]; }
      for (var t = 0; t < TH; t += dt) {
        var k1 = f(Rs, Ri), k2 = f(Rs + dt / 2 * k1[0], Ri + dt / 2 * k1[1]), k3 = f(Rs + dt / 2 * k2[0], Ri + dt / 2 * k2[1]), k4 = f(Rs + dt * k3[0], Ri + dt * k3[1]);
        Rs += dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); Ri += dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
        out.push([Rs, Ri]);
      }
      traj = out;
      rFrac.set(ke + kr > 0 ? (kr / (ke + kr)).toFixed(2) : '–');
      rF.set((KD / (kr + KD)).toFixed(3) + '  (k_d = ' + (KD < 1e2 ? KD.toPrecision(2) : '∞') + ' min⁻¹)');
      var ss = (ke > 0 && KD > 0) ? s * (kr + KD) / (ke * KD) : null;
      rSS.set(ss === null ? '없음 — 수용체가 계속 쌓인다' : fmt(ss) + ' 개');
      rUp.set(fmt(ke * traj[TH][0] * THETA) + ' 개/min');
      draw();
    }
    function fmt(x) { return x >= 1e4 ? Math.round(x).toLocaleString('ko-KR') : x >= 100 ? Math.round(x).toString() : x.toFixed(1); }
    function nice(m) { var p = Math.pow(10, Math.floor(Math.log10(m))), r = m / p; return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * p; }
    function layout() {
      var w = cv.w, h = cv.h;
      return w < 560 ? { d: { x: 0, y: 0, w: w, h: h * 0.36 }, g: { x: 0, y: h * 0.38, w: w, h: h * 0.62 } }
        : { d: { x: 0, y: 0, w: w * 0.36, h: h }, g: { x: w * 0.38, y: 0, w: w * 0.62, h: h } };
    }
    function draw() {
      if (!traj) return;
      var T = api.tokens(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      diagram(T, L.d); graph(T, L.g);
    }
    function graph(T, r) {
      var l = r.x + 58, R = r.x + r.w - 12, tp = r.y + 22, B = r.y + r.h - 40;
      var ymax = 0; traj.forEach(function (p) { ymax = Math.max(ymax, p[0], p[1]); });
      ymax = nice(ymax * 1.05);
      var sx = function (t) { return l + t / TH * (R - l); }, sy = function (v) { return B - v / ymax * (B - tp); };
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.textAlign = 'right';
      for (var i = 0; i <= 4; i++) { var v = ymax * i / 4; ctx.beginPath(); ctx.moveTo(l, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); ctx.fillText(fmt(v), l - 5, sy(v) + 4); }
      ctx.textAlign = 'center';
      [0, 6, 12, 18, 24].forEach(function (hh) { ctx.fillText(hh, sx(hh * 60), B + 14); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('시간 (h)', (l + R) / 2, B + 30);
      ctx.save(); ctx.translate(r.x + 11, (tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('수용체 수 (개)', 0, 0); ctx.restore();
      var KD = kd();
      if (st.ke > 0 && KD > 0) {
        var ss = st.s * (st.kr + KD) / (st.ke * KD);
        if (ss <= ymax) { ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(l, sy(ss)); ctx.lineTo(R, sy(ss)); ctx.stroke(); ctx.setLineDash([]); }
      }
      [[0, T.figBlue, '표면 R_s'], [1, T.figTeal, '엔도솜 R_i']].forEach(function (c, k) {
        ctx.beginPath();
        traj.forEach(function (p, j) { if (j % 4 && j !== TH) return; var x = sx(j), y = sy(p[c[0]]); if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        ctx.strokeStyle = c[1]; ctx.lineWidth = 2.4; ctx.stroke();
        ctx.fillStyle = c[1]; ctx.fillRect(R - 150 + k * 78, tp - 14, 12, 3);
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody; ctx.fillText(c[2], R - 134 + k * 78, tp - 9);
      });
    }
    function diagram(T, r) {
      var cx = r.x + r.w / 2, KD = kd(), end = traj[TH];
      var bw = Math.min(r.w * 0.42, 130), bh = Math.min(r.h * 0.2, 44);
      var P = [{ x: cx - r.w * 0.24, y: r.y + r.h * 0.2, n: '표면', v: end[0], c: T.figBlue, f: T.figSoftBlue },
               { x: cx + r.w * 0.22, y: r.y + r.h * 0.58, n: '엔도솜', v: end[1], c: T.figTeal, f: T.figSoftTeal },
               { x: cx - r.w * 0.24, y: r.y + r.h * 0.86, n: '리소좀(분해)', v: null, c: T.figRed, f: T.figSoftRed }];
      if (r.w > 500) { P[0].x = r.x + r.w * 0.2; P[1].x = r.x + r.w * 0.55; P[1].y = r.y + r.h * 0.5; P[2].x = r.x + r.w * 0.85; P[2].y = r.y + r.h * 0.5; }
      var fl = [st.ke * end[0], st.kr * end[1], (KD > 100 ? 0 : KD) * end[1]], mx = Math.max(1, fl[0], fl[1], fl[2], st.s);
      function arrow(a, b, val, lab, off) {
        var w = 1.5 + 7 * val / mx, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy * off, py = ux * off;
        var x1 = a.x + ux * bw * 0.55 + px, y1 = a.y + uy * bh * 0.9 + py, x2 = b.x - ux * bw * 0.55 + px, y2 = b.y - uy * bh * 0.9 + py;
        ctx.strokeStyle = T.figInk; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * 8, y2 - uy * 8); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * 12 - uy * 6, y2 - uy * 12 + ux * 6); ctx.lineTo(x2 - ux * 12 + uy * 6, y2 - uy * 12 - ux * 6); ctx.fill();
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        var lo = off ? 3.4 : 0, qx = off ? px : -uy * 12, qy = off ? py : ux * 12; if (!off) lo = 3.4;
        ctx.fillText(lab + ' ' + fmt(val), (x1 + x2) / 2 + qx * lo, (y1 + y2) / 2 + qy * lo + 4);
      }
      arrow(P[0], P[1], fl[0], 'k_eR_s', -12);
      arrow(P[1], P[0], fl[1], 'k_rR_i', -12);
      arrow(P[1], P[2], fl[2], 'k_dR_i', 0);
      P.forEach(function (p) {
        ctx.fillStyle = p.f; ctx.strokeStyle = p.c; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.rect(p.x - bw / 2, p.y - bh / 2, bw, bh); ctx.fill(); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.font = '600 12px ' + T.fontBody;
        ctx.fillText(p.n, p.x, p.y - (p.v === null ? -4 : 3));
        if (p.v !== null) { ctx.font = '11px ' + T.fontMono; ctx.fillText(fmt(p.v), p.x, p.y + 13); }
      });
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('흐름(개/min, 24 h 시점) · 합성 s = ' + st.s, r.x + 6, r.y + 12);
    }
    api.onResize(draw);
    run();
  },
});
