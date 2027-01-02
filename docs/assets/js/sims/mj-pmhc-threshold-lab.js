/* immun-4 ⑬·⑭ 표면 pMHC 의 수와 T 세포의 반응 문턱 어림 실험실:
   발현량·처리 효율·머무는 시간·접촉 조건을 바꾸면 접촉 동안의 유효 신호 수가 어떻게 달라지는지 본다 */
Sims.register('mj-pmhc-threshold-lab', {
  title: '표면 pMHC 의 수와 반응 문턱 — 어림 실험실',
  caption: '항원 단백질의 발현량과 처리·수송 효율로 세포당 펩타이드–MHC 수를 정하고, 접촉 면적·접촉 시간·머무는 시간 τ 를 바꿔 보자. ' +
    '접촉면에 드는 복합체 수(면적비 × 총수)와 연속 결합 횟수(접촉 시간 ÷ τ), 그리고 한 번의 결합이 신호 단계를 통과할 확률 (mτ/(mτ+1))^N 을 곱해 유효 신호 수를 어림하고, 스스로 정한 반응 문턱과 견준다. ' +
    '‘기록’ 을 누르면 아래 곡선 위에 지금 조건의 점이 쌓인다. τ 를 줄이면 연속 결합은 늘지만 한 번의 결합이 단계를 넘지 못해, 중간에 가장 좋은 τ 가 생기는 맞바꿈을 볼 수 있다. ' +
    '모형의 가정: 세포는 지름 10 µm 의 구이고 복합체는 표면에 고르게 흩어져 있다고 본다(실제로는 접촉면으로 모이므로 하한이다). 신호 단계는 m = 1 s⁻¹, N = 3 으로 고정했고, 떨어진 복합체가 곧바로 다음 TCR 을 만난다고 본다. 세포당 전체 MHC Ⅰ급은 10⁵ 개로 둔 어림 계산이다.',
  init: function (api) {
    var ID = 'mj-pmhc-threshold-lab';
    var TOTAL_MHC = 1e5, R_UM = 5, M_RATE = 1, N_STEP = 3;
    var AREA = 4 * Math.PI * R_UM * R_UM;          // 314 µm²
    var st = { logExp: 5.48, eff: 0.05, tau: 4, tmin: 12, area: 25, thr: 1500 };
    var marks = [];

    function nCell() { return Math.pow(10, st.logExp) * st.eff / 100; }
    function nContact() { return nCell() * st.area / AREA; }
    function nSerial() { return (st.tmin * 60) / st.tau; }
    function pPass(tau) { var u = M_RATE * tau; return Math.pow(u / (u + 1), N_STEP); }
    function signal(tau) {
      var t = tau === undefined ? st.tau : tau;
      return nContact() * ((st.tmin * 60) / t) * pPass(t);
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.75; }, label: '세포당 복합체 수와 접촉면 안의 수, 유효 신호 수와 반응 문턱 막대, 머무는 시간에 따른 유효 신호 수 곡선' });
    var ctx = cv.ctx;
    var rN = api.readout('세포당 복합체 수 ');
    var rRatio = api.readout('전체 Ⅰ급 10⁵ 개 대비 비율 ');
    var rC = api.readout('접촉면 안의 복합체 · 연속 결합 ');
    var rS = api.readout('유효 신호 수 ');

    function sup(e) { var s = '⁰¹²³⁴⁵⁶⁷⁸⁹', o = ''; String(e).split('').forEach(function (c) { o += c === '-' ? '⁻' : s[+c]; }); return o; }
    function sci(v, nd) {
      if (!isFinite(v) || v <= 0) return '0';
      var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
      if (m >= 9.95) { m /= 10; e++; }
      if (e >= -1 && e <= 3) return v >= 100 ? v.toFixed(0) : v.toFixed(nd === undefined ? 1 : nd);
      return m.toFixed(nd === undefined ? 2 : nd) + '×10' + sup(e);
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'alphabetic';
      var pad = 12;
      // 위: 세포와 접촉면
      var top = 32, R = narrow ? 56 : 72, cx = pad + R + 6, cy = top + R;
      ctx.font = 'bold 13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('항원 제시 세포(지름 10 µm)와 접촉면', pad, 20);
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI);
      ctx.fillStyle = T.figPaper; ctx.fill(); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.stroke();
      // 복합체 점(최대 160개까지 그린다)
      var shown = Math.max(1, Math.min(160, Math.round(nCell())));
      var inc = Math.max(0, Math.round(shown * st.area / AREA));
      var seed = 20261224;
      function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
      var half = Math.acos(1 - 2 * st.area / AREA);     // 접촉 조각의 반각
      for (var i = 0; i < shown; i++) {
        var a = 2 * Math.PI * rnd(), rr = R * 0.94 * Math.sqrt(rnd());
        ctx.beginPath(); ctx.arc(cx + rr * Math.cos(a), cy + rr * Math.sin(a), 2.4, 0, 2 * Math.PI);
        ctx.fillStyle = T.figMuted; ctx.fill();
      }
      // 접촉면 호
      var hw = Math.max(0.12, half);
      ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI / 2 - hw, Math.PI / 2 + hw);
      ctx.strokeStyle = T.figTeal; ctx.lineWidth = 5; ctx.stroke();
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
      var tx = cx + R + 14;
      ctx.fillText('세포당 복합체 ' + sci(nCell(), 2) + '개', tx, cy - 26);
      ctx.fillText('접촉면 ' + st.area.toFixed(0) + ' µm² (전체의 ' + (100 * st.area / AREA).toFixed(1) + ' %)', tx, cy - 4);
      ctx.fillStyle = T.figTeal;
      ctx.fillText('접촉면 안에 평균 ' + sci(nContact(), 2) + '개', tx, cy + 18);
      ctx.fillStyle = T.figMuted;
      ctx.fillText('연속 결합 ' + nSerial().toFixed(0) + '회 · 통과 확률 ' + (100 * pPass(st.tau)).toFixed(1) + ' %', tx, cy + 40);
      // 가운데: 유효 신호 수와 문턱 막대
      var by = top + 2 * R + 26, bh = 26, bx = pad + 96, bw = w - bx - pad - 10;
      var S = signal(), mx = Math.max(st.thr, S) * 1.25;
      ctx.font = 'bold 13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('유효 신호 수와 반응 문턱', pad, by - 8);
      ctx.fillStyle = S >= st.thr ? T.figGreen : T.figRed;
      ctx.fillRect(bx, by, Math.max(2, bw * S / mx), bh);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(bx, by, bw, bh);
      var thx = bx + bw * st.thr / mx;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(thx, by - 8); ctx.lineTo(thx, by + bh + 8); ctx.stroke();
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('유효 신호', pad, by + 18);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText('문턱 ' + st.thr, thx, by + bh + 24);
      ctx.textAlign = 'left'; ctx.fillStyle = S >= st.thr ? T.figGreen : T.figRed;
      ctx.font = 'bold 13px ' + T.fontBody;
      if (narrow) {
        ctx.textAlign = 'left';
        ctx.fillText(sci(S, 2) + (S >= st.thr ? ' — 문턱을 넘는다' : ' — 문턱에 못 미친다'), pad, by + bh + 46);
      } else {
        ctx.textAlign = 'right';
        ctx.fillText(sci(S, 2) + (S >= st.thr ? ' — 문턱을 넘는다' : ' — 문턱에 못 미친다'), bx + bw, by - 8);
        ctx.textAlign = 'left';
      }
      // 아래: τ 에 따른 유효 신호 수 곡선과 기록
      var gy = by + bh + (narrow ? 68 : 44), gh = Math.max(96, h - gy - 36), gx = pad + 46, gw = w - gx - pad - 10;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(gx, gy, gw, gh);
      var TAU0 = 0.5, TAU1 = 20;
      function X(t) { return gx + (Math.log(t / TAU0) / Math.log(TAU1 / TAU0)) * gw; }
      var ymax = 0;
      for (var q = 0; q <= 100; q++) {
        var t = TAU0 * Math.pow(TAU1 / TAU0, q / 100);
        ymax = Math.max(ymax, signal(t));
      }
      marks.forEach(function (m) { ymax = Math.max(ymax, m.s); });
      ymax = Math.max(ymax, st.thr) * 1.15;
      function Y(v) { return gy + gh - gh * v / ymax; }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
      for (q = 0; q <= 100; q++) {
        var tt = TAU0 * Math.pow(TAU1 / TAU0, q / 100), yy = Y(signal(tt));
        if (q === 0) ctx.moveTo(X(tt), yy); else ctx.lineTo(X(tt), yy);
      }
      ctx.stroke();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(gx, Y(st.thr)); ctx.lineTo(gx + gw, Y(st.thr)); ctx.stroke();
      ctx.setLineDash([]);
      marks.forEach(function (m) {
        ctx.fillStyle = T.figViolet;
        ctx.beginPath(); ctx.arc(X(Math.min(TAU1, Math.max(TAU0, m.tau))), Y(Math.min(ymax, m.s)), 4, 0, 2 * Math.PI); ctx.fill();
      });
      ctx.fillStyle = T.figRed;
      ctx.beginPath(); ctx.arc(X(st.tau), Y(S), 5, 0, 2 * Math.PI); ctx.fill();
      ctx.font = 'bold 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('머무는 시간을 바꿀 때의 유효 신호 수' + (marks.length ? ' · 기록 ' + marks.length + '개' : ''), gx, gy - 6);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [0.5, 1, 2, 5, 10, 20].forEach(function (t) { ctx.fillText(String(t), X(t), gy + gh + 14); });
      ctx.fillText('머무는 시간 τ (s, 로그 눈금)', gx + gw / 2, gy + gh + 30);
      ctx.textAlign = 'right';
      ctx.fillText('0', gx - 4, gy + gh);
      ctx.fillText(sci(ymax, 1), gx - 4, gy + 10);
      if (!marks.length) {
        ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody;
        ctx.fillText('‘기록’ 을 누르면 지금 조건의 점이 쌓인다', gx + gw / 2, gy + gh - 12);
      }
    }

    function stats() {
      rN.set(sci(nCell(), 2) + '개');
      rRatio.set(sci(nCell() / TOTAL_MHC, 2));
      rC.set(sci(nContact(), 2) + '개 · ' + nSerial().toFixed(0) + '회');
      var S = signal();
      rS.set(sci(S, 2) + (S >= st.thr ? ' (문턱 넘음)' : ' (문턱 미만)'));
    }
    function refresh() { stats(); draw(); }

    api.slider({ id: ID + '-exp', label: '항원 단백질의 발현량', min: 3, max: 6, step: 0.01, value: st.logExp,
      format: function (v) { return sci(Math.pow(10, v), 1) + ' 분자/세포'; }, onInput: function (v) { st.logExp = v; refresh(); } });
    api.slider({ id: ID + '-eff', label: '처리·수송 효율', min: 0.01, max: 1, step: 0.01, value: st.eff,
      format: function (v) { return v.toFixed(2) + ' %'; }, onInput: function (v) { st.eff = v; refresh(); } });
    api.slider({ id: ID + '-tau', label: '복합체의 머무는 시간 τ', min: 0.5, max: 20, step: 0.5, value: st.tau,
      format: function (v) { return v.toFixed(1) + ' s'; }, onInput: function (v) { st.tau = v; refresh(); } });
    api.slider({ id: ID + '-t', label: 'T 세포–APC 접촉 시간', min: 1, max: 30, step: 1, value: st.tmin,
      format: function (v) { return v + '분'; }, onInput: function (v) { st.tmin = v; refresh(); } });
    api.slider({ id: ID + '-area', label: '접촉 면적', min: 5, max: 50, step: 1, value: st.area,
      format: function (v) { return v + ' µm²'; }, onInput: function (v) { st.area = v; refresh(); } });
    api.slider({ id: ID + '-thr', label: '반응 문턱(유효 신호 수)', min: 100, max: 5000, step: 100, value: st.thr,
      format: function (v) { return String(v); }, onInput: function (v) { st.thr = v; refresh(); } });
    var g = api.group();
    api.button('기록', function () { marks.push({ tau: st.tau, s: signal() }); refresh(); }, { primary: true, parent: g });
    api.button('기록 지우기', function () { marks = []; refresh(); }, { parent: g });

    api.onResize(draw);
    marks = [];
    refresh();
  },
});
