/* 동물생리학 6 ③: 박동성 GnRH 와 수용체 탈감작 — 같은 평균, 다른 반응
   H: 1구획 동역학.  dH/dt = s(t) − kH,  k = ln2/t½ (한 걸음 안에서는 s 가 일정하므로 지수 해를 그대로 쓴다)
   점유 occ = H/(H+K),  K = 1 (농도는 K 를 1 로 둔 상대 단위)
   탈감작을 모는 느린 감지기 A: dA/dt = (occ − A)/τ_A   (τ_A = 90 분)
   활성 수용체 분율 R: dR/dt = k_rec(1 − R) − k_des·f(A)·R,  f(A) = A⁴/(A⁴ + A₀⁴),  A₀ = 0.40
   LH 분비율 = R·occ.  평균 GnRH 농도는 주기·폭과 무관하게 1 로 고정(박동 양 = 평균 × 주기). */
Sims.register('mj-gnrh-pulse-desensitization', {
  title: '박동성 GnRH 와 수용체 탈감작 — 같은 평균, 다른 반응',
  caption: '하루 총량(평균 농도)을 1 로 고정한 채 박동 주기와 폭, 호르몬 반감기, 탈감작·회복 속도를 바꾸어 보자. ' +
    '주기를 너무 짧게 하거나 「연속 주입」으로 바꾸면 활성 수용체가 바닥나 하루 누적 LH 가 뚜렷이 줄고, 중간 주기에서 가장 커진다 — 같은 평균이라도 시간 무늬가 반응을 정한다. ' +
    '탈감작은 점유를 느리게 적분하는 감지기(시간 상수 90 분)가 몰고, 그 감지기가 문턱 0.40 을 넘을 때 가파르게 세진다고 두었다(STEP 5 맛보기 ①의 \'느린 경로 + 빠른 경로\'). ' +
    '농도는 반포화 농도를 1 로 둔 상대 단위이고, LH 분비율 = 활성 수용체 분율 × 점유로 단순화한 교육용 최소 모형이다 — 매개변수는 실측값이 아니라 골라 둔 설정값이다. ' +
    '탈감작 속도를 0 으로 내리면 최적 주기가 사라지고 연속 주입이 가장 커진다: 띠 통과를 만드는 것이 탈감작이라는 뜻이다.',
  init: function (api) {
    var K = 1, TAU_A = 90, A0 = 0.40, NH = 4, HBAR = 1;
    var DEF = { T: 60, w: 6, th: 5, kdes: 0.30, krec: 0.04 };
    var st = { T: DEF.T, w: DEF.w, th: DEF.th, kdes: DEF.kdes, krec: DEF.krec, cont: false };
    var busy = false;
    var VIEW = 480;                                   // 화면에 보이는 시간 창(분)

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 1.55 : 0.62; },
      label: 'GnRH 농도와 활성 수용체 분율, LH 분비율의 시간 곡선, 그리고 박동 주기에 따른 하루 누적 LH 곡선',
    });
    var ctx = cv.ctx;

    function fA(A) { var a = Math.pow(A, NH); return a / (a + Math.pow(A0, NH)); }

    /* 하루(마지막 날)의 상태를 적분한다. keep 이 참이면 시간 곡선도 돌려준다. */
    function integrate(T, cont, dt, days, keep) {
      var k = Math.LN2 / st.th, H = HBAR, R = 1, A = 0.3;
      var amp = cont ? HBAR * k : HBAR * k * T / st.w;
      var n = Math.round(days * 1440 / dt), start = (days - 1) * 1440;
      var tot = 0, pk = -1e9, tr = 1e9, rmin = 2, rmax = -1, lmax = 0;
      var tr8 = keep ? [] : null, dec = Math.exp(-k * dt);
      for (var i = 0; i < n; i++) {
        var t = i * dt;
        var s = cont ? amp : ((t % T) < st.w ? amp : 0);
        H = H * dec + (s / k) * (1 - dec);
        var occ = H / (H + K);
        A += (occ - A) / TAU_A * dt;
        R += (st.krec * (1 - R) - st.kdes * fA(A) * R) * dt;
        if (R < 0) R = 0;
        var lh = R * occ;
        if (t >= start) {
          tot += lh * dt;
          if (H > pk) pk = H;
          if (H < tr) tr = H;
          if (R < rmin) rmin = R;
          if (R > rmax) rmax = R;
          if (lh > lmax) lmax = lh;
          if (keep && t >= start + 1440 - VIEW) tr8.push([t - (start + 1440 - VIEW), H, R, lh]);
        }
      }
      return { tot: tot, pk: pk, tr: tr, rmin: rmin, rmax: rmax, lmax: lmax, trace: tr8 };
    }

    var periods = [15, 20, 25, 30, 40, 50, 60, 75, 90, 110, 130, 150, 180, 210, 240];
    var res = null, curve = null, contTot = 0;

    function run() {
      if (busy) return;
      res = integrate(st.T, st.cont, 0.25, 5, true);
      curve = periods.map(function (T) { return [T, integrate(T, false, 0.5, 4, false).tot]; });
      contTot = integrate(0, true, 0.5, 4, false).tot;
      rPk.set(st.cont ? '연속 주입 — 오르내림 없음' : (res.pk / Math.max(res.tr, 1e-9)).toFixed(1) + ' 배');
      rR.set(res.rmin.toFixed(2) + ' ~ ' + res.rmax.toFixed(2));
      var best = curve.reduce(function (a, b) { return b[1] > a[1] ? b : a; });
      rLH.set(res.tot.toFixed(0) + '  (가장 큰 주기 ' + best[0] + '분: ' + best[1].toFixed(0) + ', 연속: ' + contTot.toFixed(0) + ')');
      draw();
    }

    var sT = api.slider({ id: 'mj-gnrh-pulse-desensitization-period', label: '박동 주기', min: 15, max: 240, step: 5, value: st.T,
      format: function (v) { return v + ' 분'; }, onInput: function (v) {
        st.T = v;
        if (st.w > v * 0.8) { busy = true; sW.set(Math.max(1, Math.round(v * 0.8))); busy = false; }
        if (st.cont) { st.cont = false; contLabel(); }
        run();
      } });
    var sW = api.slider({ id: 'mj-gnrh-pulse-desensitization-width', label: '박동 폭', min: 1, max: 30, step: 1, value: st.w,
      format: function (v) { return v + ' 분'; }, onInput: function (v) { st.w = Math.min(v, Math.max(1, st.T * 0.8)); run(); } });
    var sH = api.slider({ id: 'mj-gnrh-pulse-desensitization-halflife', label: '호르몬 반감기', min: 1, max: 60, step: 1, value: st.th,
      format: function (v) { return v + ' 분'; }, onInput: function (v) { st.th = v; run(); } });
    var sD = api.slider({ id: 'mj-gnrh-pulse-desensitization-kdes', label: '탈감작 속도', min: 0, max: 0.8, step: 0.02, value: st.kdes,
      format: function (v) { return v.toFixed(2) + ' min⁻¹'; }, onInput: function (v) { st.kdes = v; run(); } });
    var sR = api.slider({ id: 'mj-gnrh-pulse-desensitization-krec', label: '회복 속도', min: 0.005, max: 0.15, step: 0.005, value: st.krec,
      format: function (v) { return v.toFixed(3) + ' min⁻¹'; }, onInput: function (v) { st.krec = v; run(); } });

    var g = api.group();
    var bCont = api.button('연속 주입으로 바꾸기', function () {
      st.cont = !st.cont;
      contLabel();
      run();
    }, { parent: g, toggle: true });
    function contLabel() {
      bCont.textContent = st.cont ? '박동으로 되돌리기' : '연속 주입으로 바꾸기';
      bCont.setAttribute('aria-pressed', st.cont ? 'true' : 'false');
    }
    api.button('원숭이 실험 (1시간 박동, 6분)', function () { set({ T: 60, w: 6, th: 5, kdes: 0.30, krec: 0.04, cont: false }); }, { parent: g });
    api.button('처음 값', function () { set({ T: DEF.T, w: DEF.w, th: DEF.th, kdes: DEF.kdes, krec: DEF.krec, cont: false }); }, { parent: g });

    function set(o) {
      busy = true;
      sT.set(o.T); sW.set(o.w); sH.set(o.th); sD.set(o.kdes); sR.set(o.krec);
      st.T = o.T; st.w = o.w; st.th = o.th; st.kdes = o.kdes; st.krec = o.krec;   // 슬라이더 눈금 반올림을 거치지 않은 값
      st.cont = o.cont;
      contLabel();
      busy = false;
      run();
    }

    var rPk = api.readout('혈중 GnRH 정점/골');
    var rR = api.readout('활성 수용체 분율 R (최소~최대)');
    var rLH = api.readout('하루 누적 LH (상대)');

    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        return { a: { x: 0, y: 0, w: w, h: h * 0.3 }, b: { x: 0, y: h * 0.33, w: w, h: h * 0.28 },
                 c: { x: 0, y: h * 0.66, w: w, h: h * 0.34 } };
      }
      return { a: { x: 0, y: 0, w: w * 0.56, h: h * 0.47 }, b: { x: 0, y: h * 0.52, w: w * 0.56, h: h * 0.48 },
               c: { x: w * 0.62, y: h * 0.06, w: w * 0.38, h: h * 0.82 } };
    }

    function frame(T, r, xlab, ylab, ymax, xmax, yticks) {
      var l = r.x + 46, R2 = r.x + r.w - 8, tp = r.y + 16, B = r.y + r.h - 26;
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono;
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      yticks.forEach(function (v) {
        var y = B - v / ymax * (B - tp);
        ctx.beginPath(); ctx.moveTo(l, y); ctx.lineTo(R2, y); ctx.stroke();
        ctx.fillText(String(v), l - 5, y + 4);
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(l, tp); ctx.lineTo(l, B); ctx.lineTo(R2, B); ctx.stroke();
      ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono;
      for (var i = 0; i <= 4; i++) ctx.fillText(String(Math.round(xmax * i / 4)), l + (R2 - l) * i / 4, B + 14);
      ctx.fillStyle = T.figInk; ctx.font = '11.5px ' + T.fontBody;
      ctx.fillText(xlab, (l + R2) / 2, B + 25);
      ctx.save(); ctx.translate(r.x + 10, (tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(ylab, 0, 0); ctx.restore();
      return { sx: function (v) { return l + v / xmax * (R2 - l); }, sy: function (v) { return B - Math.min(v, ymax) / ymax * (B - tp); }, l: l, r: R2, t: tp, b: B };
    }

    function poly(pts, color, width) {
      ctx.beginPath();
      pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.stroke();
    }

    function draw() {
      if (!res) return;
      var T = api.tokens(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      var tr = res.trace;

      /* (가) GnRH 농도와 활성 수용체 */
      var hmax = Math.max(2, Math.ceil(res.pk * 1.15));
      var A1 = frame(T, L.a, '마지막 하루의 시간 (분)', 'GnRH 농도 (상대)', hmax, VIEW,
        hmax <= 4 ? [0, 1, 2, 3, 4].slice(0, hmax + 1) : [0, Math.round(hmax / 2), hmax]);
      poly(tr.map(function (p) { return [A1.sx(p[0]), A1.sy(p[1])]; }), T.figBlue, 2);
      poly(tr.map(function (p) { return [A1.sx(p[0]), A1.b - p[2] * (A1.b - A1.t)]; }), T.figRed, 2);
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(A1.l, A1.sy(HBAR)); ctx.lineTo(A1.r, A1.sy(HBAR)); ctx.stroke(); ctx.setLineDash([]);
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figBlue; ctx.fillText('GnRH 농도 H(t)', A1.l + 6, A1.t + 12);
      ctx.fillStyle = T.figRed;
      ctx.fillText(cv.w >= 560 ? '활성 수용체 분율 R (0~1, 오른쪽 눈금)' : '활성 수용체 분율 R (0~1)', A1.l + 6, A1.t + 27);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText('평균 1 로 고정', A1.r - 4, A1.sy(HBAR) - 5);
      if (cv.w >= 560) {
        ctx.fillStyle = T.figRed; ctx.font = '10.5px ' + T.fontMono;
        [0, 0.5, 1].forEach(function (v) { ctx.fillText(v.toFixed(1), A1.r + 22, A1.b - v * (A1.b - A1.t) + 4); });
      }

      /* (나) LH 분비율과 누적 */
      var lmax = Math.max(0.06, Math.ceil(res.lmax * 120) / 100);
      var A2 = frame(T, L.b, '마지막 하루의 시간 (분)', 'LH 분비율 (상대)', lmax, VIEW, [0, lmax / 2, lmax].map(function (v) { return Math.round(v * 100) / 100; }));
      poly(tr.map(function (p) { return [A2.sx(p[0]), A2.sy(p[3])]; }), T.figGreen, 2);
      var cum = 0, cums = tr.map(function (p, i) { cum += p[3] * (i ? p[0] - tr[i - 1][0] : 0); return cum; });
      var cmax = Math.max(1e-6, cums[cums.length - 1]);
      poly(tr.map(function (p, i) { return [A2.sx(p[0]), A2.b - cums[i] / cmax * (A2.b - A2.t) * 0.92]; }), T.figViolet, 1.8);
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figGreen; ctx.fillText('LH 분비율', A2.l + 6, A2.t + 12);
      ctx.fillStyle = T.figViolet; ctx.fillText('누적 LH (같은 창에서 쌓은 양)', A2.l + 6, A2.t + 27);

      /* (다) 주기에 따른 하루 누적 LH */
      var ymax = Math.max(contTot, curve.reduce(function (a, b) { return Math.max(a, b[1]); }, 0)) * 1.15;
      var A3 = frame(T, L.c, '박동 주기 (분)', '하루 누적 LH (상대)', ymax, 240, [0, Math.round(ymax / 2), Math.round(ymax)]);
      poly(curve.map(function (p) { return [A3.sx(p[0]), A3.sy(p[1])]; }), T.figAccent, 2.2);
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(A3.l, A3.sy(contTot)); ctx.lineTo(A3.r, A3.sy(contTot)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('연속 주입', A3.l + 6, A3.sy(contTot) - 6);
      if (!st.cont) {
        var x = A3.sx(Math.min(240, st.T)), y = A3.sy(res.tot);
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
        ctx.textAlign = x > A3.r - 70 ? 'right' : 'left';
        ctx.fillText('지금 설정', x + (x > A3.r - 70 ? -8 : 8), y - 8);
      } else {
        ctx.fillStyle = T.figRed; ctx.textAlign = 'left';
        ctx.fillText('지금은 연속 주입', A3.l + 6, A3.sy(contTot) + 16);
      }
      ctx.fillStyle = T.figMuted; ctx.font = '10.5px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('같은 평균 농도에서 주기만 바꾼 값', A3.l + 6, A3.t + 12);
    }

    api.onResize(draw);
    run();
  },
});
