/* 분석화학 6 ⑦: 전위 계단 뒤의 충전 전류와 패러데이 전류 — 언제 재야 신호 대 바탕의 비가 커지는가 */
Sims.register('mj-charging-faradaic', {
  title: '전위 계단 뒤의 충전 전류와 패러데이 전류',
  caption: '전위를 50 mV 바꾼 뒤 흐르는 충전 전류 i_충전 = (ΔE/R_u)e^(−t/R_uC)(빨강)와 확산 지배 패러데이 전류(파랑)를 로그–로그 축에 함께 그렸다. 전류를 재는 시점 t_s를 늦추면 충전 전류는 지수적으로 사라지고 패러데이 전류는 t^(−1/2)로 천천히 줄어, 신호/바탕의 비가 커진다. 농도를 낮추면 두 곡선이 만나는 시점이 늦어지고, 반지름을 줄이면(미소 전극) R_uC가 짧아진다. 분석물은 n = 2, D = 7.0×10⁻⁶ cm²/s인 원판 전극의 확산 지배 환원으로 보았다(쇼프–사보 식: 짧은 시간에는 코트렐 식과 같고, 미소 전극에서는 정상 상태 전류 4nFDcr로 다가간다). 기본값은 예제 10의 조건이다.',
  init: function (api) {
    var F = 96485, n = 2, D = 7.0e-6, dE = 0.050, KAPPA = 0.0129;
    var st = { lr: 2, cdl: 20, lrad: Math.log10(0.15), lc: -6, lts: 0, auto: false };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.55; }, label: '충전 전류와 패러데이 전류의 시간 변화(로그–로그)' });
    var ctx = cv.ctx;
    var rTau = api.readout('R_uC'), rIc = api.readout('i_충전(t_s)'), rIf = api.readout('i_패러데이(t_s)'), rRatio = api.readout('신호/바탕'), rX = api.readout('두 전류가 같아지는 시각');
    function fmtR(v) { return v >= 1000 ? (v / 1000).toFixed(v >= 1e4 ? 0 : 1) + ' kΩ' : v.toFixed(0) + ' Ω'; }
    function fmtLen(cm) { return cm >= 0.1 ? (cm * 10).toFixed(2) + ' mm' : (cm * 1e4).toFixed(cm * 1e4 < 10 ? 1 : 0) + ' µm'; }
    var sR = api.slider({ id: 'mj-charging-faradaic-ru', label: '보상되지 않은 저항 R_u', min: 1, max: 3, step: 0.01, value: st.lr, format: function (v) { return fmtR(Math.pow(10, v)); }, onInput: function (v) { st.lr = v; draw(); } });
    api.slider({ id: 'mj-charging-faradaic-cdl', label: '이중층 용량', min: 10, max: 50, step: 1, value: st.cdl, format: function (v) { return v.toFixed(0) + ' µF/cm²'; }, onInput: function (v) { st.cdl = v; draw(); } });
    api.slider({ id: 'mj-charging-faradaic-r', label: '전극 반지름', min: Math.log10(5e-4), max: Math.log10(0.15), step: 0.001, value: st.lrad, format: function (v) { return fmtLen(Math.pow(10, v)); }, onInput: function (v) { st.lrad = v; draw(); } });
    api.slider({ id: 'mj-charging-faradaic-c', label: '분석물 농도', min: -8, max: -3, step: 0.05, value: st.lc, format: function (v) { var e = Math.floor(v + 1e-9), m = Math.pow(10, v - e); return m.toFixed(1) + '×10' + String(e).split('').map(function (ch) { return { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }[ch]; }).join('') + ' M'; }, onInput: function (v) { st.lc = v; draw(); } });
    api.slider({ id: 'mj-charging-faradaic-ts', label: '전류를 재는 시점 t_s', min: -1, max: 2, step: 0.01, value: st.lts, format: function (v) { var t = Math.pow(10, v); return (t < 1 ? t.toFixed(2) : t < 10 ? t.toFixed(1) : t.toFixed(0)) + ' ms'; }, onInput: function (v) { st.lts = v; draw(); } });
    var bAuto = api.button('R_u를 반지름에서 계산(0.1 M KCl, 1/(4κr))', function () { st.auto = !st.auto; bAuto.setAttribute('aria-pressed', st.auto ? 'true' : 'false'); sR.input.disabled = st.auto; draw(); }, { toggle: true });

    function params() {
      var r = Math.pow(10, st.lrad), A = Math.PI * r * r;
      var Ru = st.auto ? 1 / (4 * KAPPA * r) : Math.pow(10, st.lr);
      var C = st.cdl * 1e-6 * A;
      return { r: r, A: A, Ru: Ru, C: C, tau: Ru * C, c: Math.pow(10, st.lc) * 1e-3 };   // c: mol/cm³
    }
    function ic(p, t) { return dE / p.Ru * Math.exp(-t / p.tau); }
    function ifa(p, t) {   // 쇼프–사보 식(원판)
      var tt = 4 * D * t / (p.r * p.r), s = 1 / Math.sqrt(tt);
      return 4 * n * F * D * p.c * p.r * (0.7854 + 0.8862 * s + 0.2146 * Math.exp(-0.7823 * s));
    }
    function fmtI(a) {
      if (a <= 0 || !isFinite(a) || a < 1e-15) return '≈ 0';
      var u = [['A', 1], ['mA', 1e-3], ['µA', 1e-6], ['nA', 1e-9], ['pA', 1e-12]];
      for (var k = 0; k < u.length; k++) if (a >= u[k][1] * 0.9995 || k === u.length - 1) {
        var v = a / u[k][1]; if (v < 1e-2) return '≈ 0';
        return (v >= 99.5 ? v.toFixed(0) : v >= 9.95 ? v.toFixed(1) : v.toFixed(2)) + ' ' + u[k][0];
      }
    }
    function fmtT(t) { return t < 1e-3 ? (t * 1e6).toFixed(t * 1e6 < 10 ? 1 : 0) + ' µs' : t < 1 ? (t * 1e3).toFixed(t * 1e3 < 10 ? 2 : 1) + ' ms' : t.toFixed(2) + ' s'; }
    function crossing(p) {   // i_c = i_f 가 되는 마지막 시각(그 뒤로는 패러데이 전류가 큼)
      var lo = -7, hi = 1;
      if (ic(p, Math.pow(10, lo)) < ifa(p, Math.pow(10, lo))) return 0;
      for (var k = 0; k < 80; k++) { var m = (lo + hi) / 2, t = Math.pow(10, m); if (ic(p, t) > ifa(p, t)) lo = m; else hi = m; }
      return Math.pow(10, hi);
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, p = params();
      ctx.clearRect(0, 0, w, h);
      var L = 84, R = w - 16, Tp = 16, B = h - 44;
      var tx0 = -5, tx1 = -1;   // 10 µs ~ 100 ms
      var ts = Math.pow(10, st.lts) * 1e-3;
      // 세로 범위: 패러데이 전류 기준 위아래
      var ifs = ifa(p, ts), y1 = Math.ceil(Math.log10(Math.max(ic(p, 1e-5), ifa(p, 1e-5))) + 0.3), y0 = Math.floor(Math.log10(ifa(p, 0.1))) - 3;
      if (y1 - y0 < 4) y0 = y1 - 4;
      var X = function (lt) { return L + (lt - tx0) / (tx1 - tx0) * (R - L); }, Y = function (li) { return B - (li - y0) / (y1 - y0) * (B - Tp); };
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.strokeStyle = T.rule; ctx.lineWidth = 1;
      var tl = { '-5': '0.01', '-4': '0.1', '-3': '1', '-2': '10', '-1': '100' };
      ctx.textAlign = 'center';
      for (var k = tx0; k <= tx1; k++) { ctx.beginPath(); ctx.moveTo(X(k), Tp); ctx.lineTo(X(k), B); ctx.stroke(); ctx.fillText(tl[k], X(k), B + 15); }
      ctx.textAlign = 'right';
      var stp = Math.max(1, Math.ceil((y1 - y0) / 7));
      for (var j = y0; j <= y1; j += stp) { ctx.beginPath(); ctx.moveTo(L, Y(j)); ctx.lineTo(R, Y(j)); ctx.stroke(); ctx.fillText(fmtI(Math.pow(10, j)), L - 5, Y(j) + 4); }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('펄스를 건 뒤의 시간 t (ms, 로그 눈금)', (L + R) / 2, B + 34);
      ctx.save(); ctx.translate(14, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('전류의 크기 |i| (로그 눈금)', 0, 0); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(L, Tp, R - L, B - Tp); ctx.clip();
      function curve(fn, col, lw) {
        ctx.beginPath(); var first = true;
        for (var q = 0; q <= 300; q++) { var lt = tx0 + (tx1 - tx0) * q / 300, v = fn(p, Math.pow(10, lt)); var li = v > 0 ? Math.log10(v) : y0 - 5; if (li < y0 - 2) li = y0 - 2; var x = X(lt), y = Y(li); if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y); }
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke();
      }
      curve(ic, T.figRed, 2.4); curve(ifa, T.figBlue, 2.4);
      ctx.restore();
      // 시점 표시
      var xs = X(Math.log10(ts));
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(xs, Tp); ctx.lineTo(xs, B); ctx.stroke(); ctx.setLineDash([]);
      var icv = ic(p, ts);
      [[ifs, T.figBlue], [icv, T.figRed]].forEach(function (a) { var li = a[0] > 0 ? Math.log10(a[0]) : -99; if (li >= y0 && li <= y1) { ctx.beginPath(); ctx.arc(xs, Y(li), 5, 0, 7); ctx.fillStyle = a[1]; ctx.fill(); } });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = xs > (L + R) / 2 ? 'right' : 'left';
      ctx.fillText('t_s', xs + (xs > (L + R) / 2 ? -6 : 6), Tp + 14);
      // 범례
      ctx.textAlign = 'right'; ctx.font = '600 12px ' + T.fontBody;
      ctx.fillStyle = T.figRed; ctx.fillText('충전 전류 (ΔE/R_u)e^(−t/R_uC)', R - 6, Tp + 16);
      ctx.fillStyle = T.figBlue; ctx.fillText('패러데이 전류 (확산 지배)', R - 6, Tp + 34);
      rTau.set(fmtT(p.tau) + (st.auto ? ' (R_u = ' + fmtR(p.Ru) + ')' : ''));
      rIc.set(fmtI(icv)); rIf.set(fmtI(ifs));
      var ratio = ifs / icv;
      rRatio.set(!isFinite(ratio) || ratio > 1e6 ? '> 10⁶ (충전 전류 사실상 0)' : ratio >= 100 ? ratio.toFixed(0) : ratio.toPrecision(2));
      var tx = crossing(p); rX.set(tx === 0 ? '0.1 µs 이전' : fmtT(tx));
    }
    api.onResize(draw);
    draw();
  },
});
