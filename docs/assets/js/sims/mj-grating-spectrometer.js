/* 광학 4 회절: 격자 분광기의 분해 실험실 — 비춘 너비(줄 수 N)·줄 밀도·차수·블레이즈 각을 바꾸며 두 가까운 선의 분해(𝓡 = mN), 블레이즈 포락선, 차수 겹침을 본다 */
(function () {
  var D2R = Math.PI / 180;
  // 반사 격자, 리트로 입사(θ_i = θ_B): d(sinθ_i + sinθ_m) = mλ.  스칼라 블레이즈 포락선: 톱니 면(너비 d cosθ_B)의 거울 반사 방향이 중심
  function model(p) {   // p: {g 줄/mm, W mm, tb 도}
    var d = 1e6 / p.g, N = Math.max(1, Math.round(p.W * p.g)), ti = p.tb * D2R, tb = p.tb * D2R;
    function sinTh(m, lam) { return m * lam / d - Math.sin(ti); }
    function env(st, lam) {      // st = sinθ
      var th = Math.asin(Math.max(-1, Math.min(1, st)));
      var x = Math.PI * d * Math.cos(tb) / lam * (Math.sin(ti - tb) + Math.sin(th - tb));
      return Math.abs(x) < 1e-12 ? 1 : Math.pow(Math.sin(x) / x, 2);
    }
    function inter(st, lam) {    // 간섭 인자
      var gm = Math.PI * d * (Math.sin(ti) + st) / lam, s = Math.sin(gm);
      if (Math.abs(s) < 1e-12) return 1;
      var v = Math.sin(N * gm) / (N * s); return v * v;
    }
    function orders(lam) {
      var out = [];
      for (var m = -60; m <= 60; m++) { var s = sinTh(m, lam); if (Math.abs(s) < 1) out.push({ m: m, s: s, e: env(s, lam) }); }
      return out;
    }
    return { d: d, N: N, ti: ti, sinTh: sinTh, env: env, inter: inter, orders: orders, I: function (st, lam) { return env(st, lam) * inter(st, lam); } };
  }
  var GS = { model: model };
  if (typeof module !== 'undefined') module.exports = GS;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-grating-spectrometer', {
    title: '격자 분광기의 분해 실험실 — mN, 블레이즈, 차수 겹침',
    caption: '비춘 너비 W(곧 줄 수 N = W × 줄 밀도)를 늘려 두 선 사이에 골이 생기는 순간을 찾아보자. 위 그래프는 고른 차수 m 근처에서 두 선(점선)과 그 합(실선)의 세기를 회절각에 대해 그린 것으로, 𝓡 = mN 이 λ/Δλ 를 넘을 즈음 두 봉우리가 갈라진다(레일리 기준). 아래 막대는 같은 파장에서 모든 차수가 받는 일률의 몫이다. 블레이즈 각 θ_B 를 바꾸면 톱니 면의 거울 반사 방향(포락선의 중심)이 옮겨 가며 일률이 원하는 차수로 몰린다. 반사 격자를 리트로 배치(입사각 = θ_B)로 쓰고, 톱니 면 하나의 회절을 포락선으로 둔 스칼라 근사이다(편광·그림자 효과 무시). 막대 아래의 자유 스펙트럼 영역 λ/m 과 같은 각에 겹치는 다른 차수의 파장도 확인하자.',
    init: function (api) {
      var st = { g: 600, W: 1.0, m: 1, tb: 10, l1: 589.0, l2: 589.6, name: '나트륨 D' };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.62; }, label: '두 선의 세기 그래프와 차수별 효율 막대' });
      var ctx = cv.ctx;
      var rR = api.readout('𝓡 = mN 과 λ/Δλ');
      var rA = api.readout('m 차 회절각, 두 선의 각 간격');
      var rF = api.readout('자유 스펙트럼 영역 λ/m');
      var rB = api.readout('블레이즈 파장 (이 차수)');
      var gp = api.group(), bP = [];
      [['나트륨 D (589.0 / 589.6 nm)', 589.0, 589.6, '나트륨 D'], ['H_α / D_α (656.28 / 656.10 nm)', 656.10, 656.28, 'H_α·D_α']].forEach(function (q, i) {
        bP.push(api.button(q[0], function () { st.l1 = q[1]; st.l2 = q[2]; st.name = q[3]; bP.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: i === 0, parent: gp }));
      });
      api.slider({ id: 'mj-grating-spectrometer-g', label: '줄 밀도', min: 300, max: 2400, step: 50, value: st.g, format: function (v) { return v + ' 줄/mm'; }, onInput: function (v) { st.g = v; draw(); } });
      api.slider({ id: 'mj-grating-spectrometer-w', label: '비춘 너비 W (로그 눈금)', min: -1, max: Math.log10(50), value: 0, format: function (v) { var W = Math.pow(10, v); return (W < 1 ? W.toFixed(2) : W < 10 ? W.toFixed(1) : W.toFixed(0)) + ' mm'; }, onInput: function (v) { st.W = Math.pow(10, v); draw(); } });
      api.slider({ id: 'mj-grating-spectrometer-m', label: '차수 m', min: 1, max: 6, step: 1, value: 1, format: function (v) { return v + '차'; }, onInput: function (v) { st.m = v; draw(); } });
      api.slider({ id: 'mj-grating-spectrometer-b', label: '블레이즈 각 θ_B (= 입사각)', min: 0, max: 45, step: 0.5, value: st.tb, format: function (v) { return v.toFixed(1) + '°'; }, onInput: function (v) { st.tb = v; draw(); } });

      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
        ctx.clearRect(0, 0, w, h);
        var M = model({ g: st.g, W: st.W, tb: st.tb }), lam = (st.l1 + st.l2) / 2, dl = Math.abs(st.l2 - st.l1);
        var R0 = st.m * M.N, need = lam / dl;
        rR.set('mN = ' + st.m + ' × ' + M.N.toLocaleString('ko-KR') + ' = ' + R0.toLocaleString('ko-KR') + (R0 >= need ? '  ≥  ' : '  <  ') + 'λ/Δλ = ' + need.toFixed(0));
        rF.set((lam / st.m).toFixed(0) + ' nm');
        var lb = 2 * M.d * Math.sin(st.tb * D2R) / st.m;
        rB.set(st.tb > 0 ? lb.toFixed(0) + ' nm  (2d sinθ_B = mλ_B)' : '— (θ_B = 0: 블레이즈 없음)');
        var s1 = M.sinTh(st.m, st.l1), s2 = M.sinTh(st.m, st.l2);
        var L = 52, R = w - 12, gT = 34, gB = narrow ? h * 0.47 : h * 0.52;
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
        ctx.fillText(st.name + ' — ' + st.m + '차 근처의 세기', 6, 16);
        if (Math.abs(s1) >= 1 || Math.abs(s2) >= 1) {
          rA.set('이 차수는 생기지 않는다 (|sinθ| > 1)');
          ctx.fillStyle = T.figRed; ctx.fillText('이 줄 밀도·입사각에서는 ' + st.m + '차가 생기지 않는다 (mλ/d − sinθ_i 의 크기가 1 을 넘음).', 6, gT + 30);
        } else {
          var t1 = Math.asin(s1), t2 = Math.asin(s2), tc = (t1 + t2) / 2;
          var half = Math.asin(Math.min(1, Math.abs(s1) + lam / (M.N * M.d))) - Math.asin(Math.abs(s1));
          var span = Math.max(Math.abs(t2 - t1) * 2.2, Math.abs(half) * 6);
          rA.set((t1 / D2R).toFixed(2) + '°, Δθ = ' + (Math.abs(t2 - t1) * 1e3).toFixed(3) + ' mrad');
          var n = 900, xs = [], I1 = [], I2 = [], mx = 0;
          for (var i = 0; i <= n; i++) {
            var th = tc - span + 2 * span * i / n, sv = Math.sin(th);
            var a = M.I(sv, st.l1), b = M.I(sv, st.l2);
            xs.push(th); I1.push(a); I2.push(b); mx = Math.max(mx, a + b);
          }
          var envc = M.env(Math.sin(tc), lam);
          var ymax = Math.max(mx * 1.1, 1e-6);
          function SX(t) { return L + (t - tc + span) / (2 * span) * (R - L); }
          function SY(v) { return gB - v / ymax * (gB - gT); }
          ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, gB); ctx.lineTo(R, gB); ctx.moveTo(L, gT); ctx.lineTo(L, gB); ctx.stroke();
          var cols = [T.figBlue, T.figRed];
          [I1, I2].forEach(function (arr, k) {
            ctx.strokeStyle = cols[k]; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4; ctx.beginPath();
            for (var j = 0; j <= n; j++) { if (j === 0) ctx.moveTo(SX(xs[j]), SY(arr[j])); else ctx.lineTo(SX(xs[j]), SY(arr[j])); }
            ctx.stroke();
          });
          ctx.setLineDash([]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath();
          for (var j2 = 0; j2 <= n; j2++) { if (j2 === 0) ctx.moveTo(SX(xs[j2]), SY(I1[j2] + I2[j2])); else ctx.lineTo(SX(xs[j2]), SY(I1[j2] + I2[j2])); }
          ctx.stroke();
          // 가운데 골
          var ia = Math.round((t1 - tc + span) / (2 * span) * n), ib = Math.round((t2 - tc + span) / (2 * span) * n);
          var lo = Math.min(ia, ib), hi = Math.max(ia, ib), pk = 0, vl = Infinity;
          for (var q = lo; q <= hi; q++) { var sv2 = I1[q] + I2[q]; vl = Math.min(vl, sv2); }
          pk = Math.min(I1[ia] + I2[ia], I1[ib] + I2[ib]);
          var dip = vl / pk;
          ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = dip < 0.98 ? T.figGreen : T.figMuted;
          ctx.fillText(dip < 0.98 ? '골: 봉우리의 ' + (dip * 100).toFixed(0) + ' % — 분해됨' : '골 없음 — 한 봉우리로 보임', R, gT - 6);
          ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
          (narrow ? [-0.6, 0, 0.6] : [-1, -0.5, 0, 0.5, 1]).forEach(function (f) { var t = tc + f * span; ctx.textAlign = f === 1 ? 'right' : 'center'; ctx.fillText((t / D2R).toFixed(span / D2R < 0.01 ? 4 : span / D2R < 0.1 ? 3 : 2) + '°', SX(t), gB + 14); });
          ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figBlue;
          ctx.fillText(st.l1 + ' nm', L + 6, gT + 12); ctx.fillStyle = T.figRed; ctx.fillText(st.l2 + ' nm', L + 6, gT + 26);
          ctx.fillStyle = T.figMuted; ctx.fillText('세로: 상대 세기(포락선 ' + (envc * 100).toFixed(0) + ' % 포함)', L + 6, gT + 40);
          ctx.textAlign = 'right'; ctx.fillStyle = T.figInk; ctx.fillText('회절각 θ_m', R, gB + 28);
        }
        // 차수별 효율 막대
        var bT = gB + 58, bB = h - 40;
        var ords = M.orders(lam), tot = 0; ords.forEach(function (o) { tot += o.e; });
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('같은 파장(' + lam.toFixed(1) + ' nm)에서 차수마다 가는 일률의 몫(합 100 %)', 6, bT - 14);
        var nb = ords.length, bw = Math.min(46, (R - L) / Math.max(nb, 1));
        var x0 = (L + R) / 2 - bw * nb / 2;
        ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(L, bB); ctx.lineTo(R, bB); ctx.stroke();
        ords.forEach(function (o, k) {
          var f = tot > 0 ? o.e / tot : 0, x = x0 + k * bw, hh = f * (bB - bT - 14);
          ctx.fillStyle = o.m === st.m ? T.figAccent : (o.m === 0 ? T.figMuted : T.figSoftBlue);
          ctx.fillRect(x + 3, bB - hh, bw - 6, hh);
          ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
          ctx.fillText((o.m > 0 ? '+' : '') + o.m, x + bw / 2, bB + 13);
          if (f >= 0.005) ctx.fillText((f * 100).toFixed(0) + '%', x + bw / 2, bB - hh - 3);
        });
        // 차수 겹침
        var ov = [];
        for (var mm = 1; mm <= 12; mm++) { if (mm === st.m) continue; var l2 = st.m * lam / mm; if (l2 >= 200 && l2 <= 1100) ov.push(mm + '차 ' + l2.toFixed(0)); }
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted;
        ctx.fillText('같은 각에 겹치는 다른 차수(200~1100 nm): ' + (ov.length ? ov.slice(0, narrow ? 3 : 5).join(', ') + ' nm' : '없음'), 6, h - 10);
        ctx.textAlign = 'right'; ctx.fillText('차수 m', x0 - 4, bB + 13);
      }
      api.onResize(draw);
      draw();
    },
  });
})();
