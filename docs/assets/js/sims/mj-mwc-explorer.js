/* 생화학 3 MWC(협주) 모형 탐색기: L, c, K_R, n 이 포화 곡선·R 상태 분율·힐 도시·리간드 수별 T/R 비를 어떻게 정하는가 */
Sims.register('mj-mwc-explorer', {
  title: 'MWC 모형 탐색기 — 세 매개변수가 S자를 만드는 과정',
  caption: 'log L, c, K_R, 소단위 수 n을 바꾸며 세 그래프를 함께 보자. ① 포화 곡선 θ(실선)와 R 상태 분율 R̄(파란 선), 점선은 미오글로빈(P₅₀ 2.8 mmHg). ② 힐 도시: 양 끝은 기울기 1인 두 점근선(T 자리·R 자리)에 붙고, 반 포화의 기울기가 n_H이다. 점근선은 정확한 식(아래 K_R(1+L)/(1+Lc), 위 K_R(1+Lcⁿ⁻¹)/(1+Lcⁿ))으로 그리므로, Lcⁿ⁻¹이 1보다 아주 작지 않으면 K_T·K_R에서 벗어난다(원고 값에서 위쪽은 K_R = 1.4가 아니라 1.54 mmHg). ③ 리간드가 i개 붙은 분자의 T/R 비 Lcⁱ(로그 막대): 막대가 1(가로선) 아래로 내려가는 곳에서 4차 구조가 R로 넘어간다. 원고 값(L = 1.0×10⁵, c = 0.010, K_R = 1.4 mmHg, n = 4)에서 P₅₀ 26.2 mmHg·n_H 2.85, L = 10⁶(문제 19)에서 P₅₀ 49.1 mmHg·n_H 2.36이 나온다. 협동성은 Lc^(n/2) ≈ 1일 때 가장 크다. 계산은 θ = [α(1+α)ⁿ⁻¹ + Lcα(1+cα)ⁿ⁻¹]/[(1+α)ⁿ + L(1+cα)ⁿ], α = p/K_R이다. BPG·pH 단추는 이종 조절자를 L의 변화로 흉내 낸 것이다(BPG ×10; pH 7.2는 ×2.2로, 원고 값에서 P₅₀이 예제 6의 32.4 mmHg에 가까운 32.5 mmHg가 되게 맞췄다). CO 단추는 모든 사량체에 CO가 하나씩 붙어 있다고 보고(CO의 K_R/K_T도 산소와 같은 c라고 가정), 그 분자의 T/R 비가 Lc가 되므로 나머지 n − 1 자리를 L 대신 Lc로 계산한 MWC 모형이다(θ는 남은 자리 가운데 산소가 찬 비율).',
  init: function (api) {
    var st = { logL: 5, logc: -2, KR: 1.4, n: 4, co: false };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.62; }, label: 'MWC 모형의 포화 곡선, 힐 도시, 리간드 수별 T/R 비' });
    var ctx = cv.ctx;
    var rP = api.readout('P₅₀ ');
    var rN = api.readout('n_H(반 포화) ');
    var rR = api.readout('반 포화에서 R̄ ');
    var rJ = api.readout('넘어가는 리간드 수 ');

    var sL = api.slider({ id: 'mj-mwc-explorer-logl', label: '알로스테릭 상수 log L', min: 0, max: 7, step: 0.01, value: st.logL,
      format: function (v) { return v.toFixed(2) + ' (L = ' + fmtE(Math.pow(10, v)) + ')'; }, onInput: function (v) { st.logL = v; draw(); } });
    var sC = api.slider({ id: 'mj-mwc-explorer-c', label: 'c = K_R/K_T', min: -3, max: 0, step: 0.02, value: st.logc,
      format: function (v) { return fmtE(Math.pow(10, v)); }, onInput: function (v) { st.logc = v; draw(); } });
    var sK = api.slider({ id: 'mj-mwc-explorer-kr', label: 'K_R', min: 0.5, max: 5, step: 0.05, value: st.KR,
      format: function (v) { return v.toFixed(2) + ' mmHg'; }, onInput: function (v) { st.KR = v; draw(); } });
    var sN = api.slider({ id: 'mj-mwc-explorer-n', label: '소단위 수 n', min: 1, max: 4, step: 1, value: st.n,
      format: function (v) { return String(v); }, onInput: function (v) { st.n = v; draw(); } });
    var g1 = api.group();
    api.button('헤모글로빈(원고 값)', function () { st.co = false; coBtn.setAttribute('aria-pressed', 'false'); sL.set(5); sC.set(-2); sK.set(1.4); sN.set(4); }, { parent: g1, primary: true });
    api.button('L = 10⁶(문제 19)', function () { st.co = false; coBtn.setAttribute('aria-pressed', 'false'); sL.set(6); sC.set(-2); sK.set(1.4); sN.set(4); }, { parent: g1 });
    var g2 = api.group();
    api.button('BPG 추가(L ×10)', function () { sL.set(Math.min(7, st.logL + 1)); }, { parent: g2 });
    api.button('pH 7.2(L ×2.2)', function () { sL.set(Math.min(7, st.logL + Math.log10(2.2))); }, { parent: g2 });
    var coBtn = api.button('CO가 한 자리를 차지', function (b) { st.co = !st.co; b.setAttribute('aria-pressed', st.co ? 'true' : 'false'); draw(); }, { parent: g2, toggle: true });

    function fmtE(x) {
      if (x >= 0.01 && x < 1000) return x >= 10 ? x.toFixed(0) : x >= 1 ? x.toFixed(2) : x.toPrecision(2);
      var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e);
      if (m >= 9.995) { m = 1; e += 1; }
      return m.toFixed(1) + '×10' + sup(e);
    }
    function sup(e) {
      var map = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
      return String(e).split('').map(function (ch) { return map[ch]; }).join('');
    }
    function par() {
      var L = Math.pow(10, st.logL), c = Math.pow(10, st.logc), n = st.n;
      if (st.co && n > 1) { L = L * c; n = n - 1; }
      return { L: L, c: c, n: n, KR: st.KR };
    }
    function mwc(p, P) {
      var a = p / P.KR, ca = P.c * a, n = P.n;
      var A = Math.pow(1 + a, n - 1), B = Math.pow(1 + ca, n - 1);
      var den = A * (1 + a) + P.L * B * (1 + ca);
      return { th: (a * A + P.L * P.c * a * B) / den, R: A * (1 + a) / den };
    }
    function hillY(p, P) { var t = mwc(p, P).th; return Math.log10(t / (1 - t)); }
    function p50(P) {
      var lo = -4, hi = 7;
      for (var k = 0; k < 80; k++) { var m = (lo + hi) / 2; if (mwc(Math.pow(10, m), P).th < 0.5) lo = m; else hi = m; }
      return Math.pow(10, (lo + hi) / 2);
    }

    function axes(T, x0, y0, w, h, xt, yt, sx, sy, xl, yl, small) {
      ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, w, h);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, w, h);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      xt.forEach(function (v) { var X = sx(v); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(X, y0); ctx.lineTo(X, y0 + h); ctx.stroke(); ctx.setLineDash([]); ctx.fillText(String(v).replace('-', '−'), X, y0 + h + 3); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      yt.forEach(function (v) { var Y = sy(v); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(x0, Y); ctx.lineTo(x0 + w, Y); ctx.stroke(); ctx.setLineDash([]); ctx.fillText(typeof v === 'string' ? v : String(v).replace('-', '−'), x0 - 4, Y); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(xl, x0 + w / 2, y0 + h + 17);
      ctx.save(); ctx.translate(x0 - 32, y0 + h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
    }
    function curve(f, a, b, sx, sy, col, wdt, dash, clip) {
      ctx.save(); ctx.beginPath(); ctx.rect(clip[0], clip[1], clip[2], clip[3]); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.setLineDash(dash || []); ctx.beginPath();
      for (var k = 0; k <= 300; k++) { var x = a + (b - a) * k / 300, y = f(x); var X = sx(x), Y = sy(y); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.stroke(); ctx.restore();
    }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      ctx.clearRect(0, 0, W, H);
      var P = par(), P50 = p50(P), lp = Math.log10(P50), h = 1e-4;
      var nh = (hillY(Math.pow(10, lp + h), P) - hillY(Math.pow(10, lp - h), P)) / (2 * h);
      var Rhalf = mwc(P50, P).R;
      var j = P.c < 1 && P.L > 0 ? Math.log10(P.L) / -Math.log10(P.c) : NaN;
      rP.set(P50.toFixed(1) + ' mmHg'); rN.set(nh.toFixed(2)); rR.set(Rhalf.toFixed(2));
      rJ.set(isFinite(j) ? (j < 0 ? '0개 전(처음부터 R)' : j > P.n ? P.n + '개를 넘음(끝까지 T 우세)' : '약 ' + j.toFixed(1) + '개') : '−');
      // 판 배치
      var b1, b2, b3;
      if (narrow) {
        var ph = (H - 40) / 3;
        b1 = [44, 22, W - 60, ph - 50]; b2 = [44, 22 + ph, W - 60, ph - 50]; b3 = [44, 22 + 2 * ph, W - 60, ph - 50];
      } else {
        var pw = (W - 60) / 3;
        b1 = [44, 22, pw - 54, H - 74]; b2 = [44 + pw + 16, 22, pw - 54, H - 74]; b3 = [44 + 2 * pw + 32, 22, pw - 54, H - 74];
      }
      // ① 포화 곡선
      (function () {
        var x0 = b1[0], y0 = b1[1], w = b1[2], hh = b1[3];
        var sx = function (p) { return x0 + p / 120 * w; }, sy = function (t) { return y0 + hh - t * hh; };
        axes(T, x0, y0, w, hh, [0, 40, 80, 120], [0, 0.5, 1], sx, sy, 'p_O₂ (mmHg)', 'θ, R̄');
        var clip = [x0, y0 - 2, w, hh + 4];
        curve(function (p) { return p / (2.8 + p); }, 0, 120, sx, sy, T.figTeal, 1.4, [5, 4], clip);
        curve(function (p) { return mwc(p, P).R; }, 0, 120, sx, sy, T.figBlue, 1.8, null, clip);
        curve(function (p) { return mwc(p, P).th; }, 0, 120, sx, sy, T.figRed, 3, null, clip);
        if (P50 <= 120) { ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(sx(P50), sy(0.5), 4, 0, 7); ctx.fill(); }
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        var lx = x0 + w * 0.5, ly = y0 + hh * 0.62;
        [[T.figRed, 'θ (MWC)'], [T.figBlue, 'R̄ (R 분율)'], [T.figTeal, '미오글로빈']].forEach(function (it, k) {
          ctx.fillStyle = it[0]; ctx.fillRect(lx, ly + k * 15 - 4, 14, 3); ctx.fillStyle = T.figInk; ctx.fillText(it[1], lx + 18, ly + k * 15);
        });
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.fillText('① 포화 곡선', x0, y0 - 6);
      })();
      // ② 힐 도시
      (function () {
        var x0 = b2[0], y0 = b2[1], w = b2[2], hh = b2[3];
        var sx = function (x) { return x0 + (x + 1) / 4 * w; }, sy = function (y) { return y0 + hh - (y + 4) / 8 * hh; };
        axes(T, x0, y0, w, hh, [-1, 0, 1, 2, 3], [-4, -2, 0, 2, 4], sx, sy, 'log p_O₂', 'log[θ/(1−θ)]');
        var clip = [x0, y0, w, hh];
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, sy(0)); ctx.lineTo(x0 + w, sy(0)); ctx.stroke();
        // 정확한 점근선: 아래 K_R(1+L)/(1+Lc), 위 K_R(1+Lc^(n−1))/(1+Lc^n)
        var kLo = P.KR * (1 + P.L) / (1 + P.L * P.c), kHi = P.KR * (1 + P.L * Math.pow(P.c, P.n - 1)) / (1 + P.L * Math.pow(P.c, P.n));
        curve(function (x) { return x - Math.log10(kLo); }, -1, 3, sx, sy, T.figBlue, 1.4, [6, 4], clip);
        curve(function (x) { return x - Math.log10(kHi); }, -1, 3, sx, sy, T.figViolet, 1.4, [6, 4], clip);
        curve(function (x) { return nh * (x - lp); }, lp - 0.5, lp + 0.5, sx, sy, T.figRed, 1.6, [4, 3], clip);
        curve(function (x) { return hillY(Math.pow(10, x), P); }, -1, 3, sx, sy, T.figInk, 2.6, null, clip);
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = T.figBlue; ctx.fillText('T 점근선 (' + kLo.toFixed(kLo < 10 ? 2 : 0) + ' mmHg)', x0 + 4, y0 + hh - 6);
        ctx.fillStyle = T.figViolet; ctx.fillText('R 점근선 (' + kHi.toFixed(2) + ' mmHg)', x0 + 4, y0 + 14);
        ctx.fillStyle = T.figRed; ctx.fillText('n_H = ' + nh.toFixed(2), x0 + 4, y0 + 29);
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.fillText('② 힐 도시', x0, y0 - 6);
      })();
      // ③ T/R 비 막대
      (function () {
        var x0 = b3[0], y0 = b3[1], w = b3[2], hh = b3[3];
        var lo = -8, hi = 8;
        var sy = function (v) { return y0 + hh - (v - lo) / (hi - lo) * hh; };
        var sx = function (i) { return x0 + (i + 0.5) / (P.n + 1) * w; };
        axes(T, x0, y0, w, hh, [], [-8, -4, 0, 4, 8], sx, sy, '붙은 리간드 수 i', 'log(T/R) = log Lcⁱ');
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x0, sy(0)); ctx.lineTo(x0 + w, sy(0)); ctx.stroke();
        var bw = Math.min(30, w / (P.n + 1) * 0.6);
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        for (var i = 0; i <= P.n; i++) {
          var v = Math.log10(P.L) + i * Math.log10(P.c), vc = Math.max(lo, Math.min(hi, v));
          var X = sx(i), Y0 = sy(0), Y1 = sy(vc);
          ctx.fillStyle = v >= 0 ? T.figSoftBlue : T.figSoftRed; ctx.strokeStyle = v >= 0 ? T.figBlue : T.figRed; ctx.lineWidth = 1.4;
          ctx.fillRect(X - bw / 2, Math.min(Y0, Y1), bw, Math.abs(Y1 - Y0)); ctx.strokeRect(X - bw / 2, Math.min(Y0, Y1), bw, Math.abs(Y1 - Y0));
          ctx.fillStyle = T.figMuted; ctx.textBaseline = 'top'; ctx.fillText(String(i), X, y0 + hh + 3);
          ctx.fillStyle = T.figInk; ctx.textBaseline = v >= 0 ? 'bottom' : 'top';
          ctx.fillText(fmtE(Math.pow(10, v)), X, v >= 0 ? Y1 - 2 : Y1 + 2);
        }
        ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.font = '11px ' + T.fontBody;
        ctx.fillStyle = T.figBlue; ctx.fillText('T 우세', x0 + w - 44, y0 + 14);
        ctx.fillStyle = T.figRed; ctx.fillText('R 우세', x0 + w - 44, y0 + hh - 6);
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.fillText('③ 리간드 수별 T/R 비' + (st.co && st.n > 1 ? '(CO 뒤 남은 자리)' : ''), x0, y0 - 6);
      })();
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    draw();
  }
});
