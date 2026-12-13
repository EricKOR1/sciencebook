/* 고체물리학 4 금속의 자유 전자 모형: 금속의 광학 응답 탐색기 — ħω_p, ω_pτ, ε_∞ 를 바꾸며
   드루데 유전 함수 ε_r(ω), 수직 입사 반사율 R(ω) 와 플라스마 반사 끝, 표피 깊이 δ(ω) 를 함께 본다 */
Sims.register('mj-metal-optics', {
  title: '금속의 광학 응답 — 유전 함수, 반사율의 플라스마 끝, 표피 깊이',
  caption: 'ħω_p 를 바꾸면 반사 끝이 옮겨 가고, ω_pτ 를 줄이면 끝이 무뎌지며 그 아래 반사율이 1 − R ≈ 2/(ω_pτ) 만큼 떨어진다. ε_∞ 를 키우면 Re ε_r = 0 이 되는 가려진 플라스마 진동수 ω_p/√ε_∞ 로 끝이 내려온다. ' +
    '아래 그래프의 표피 깊이는 낮은 진동수(ω ≪ 1/τ)에서 √(2/μ₀σ₀ω) 를 따르다가 1/τ ≪ ω < ω_p 에서 c/ω_p 근처로 평평해진다. 탐침 ħω 에서 ε_r, 복소 굴절률 ñ, R, δ 를 읽는다. ' +
    '모형은 ε_r = ε_∞ − ω_p²/(ω² + iω/τ) 하나뿐이고 띠 사이 흡수가 없으므로, 색 견본(흰빛을 비출 때 반사된 빛의 색)에서 금의 노란색은 나오지 않는다(금의 색은 약 2.4 eV 위의 띠 사이 흡수 때문이다). Ag·Au 단추는 d 전자의 편극을 상수 ε_∞ 하나로 뭉뚱그린 단순 드루데 + ε_∞ 모형의 어림값이다(Ag 는 실제 반사 끝 약 3.8 eV 에 맞추었다).',
  init: function (api) {
    var HC = 197.327;           // ħc (eV·nm)
    var st = { Ep: 12.0, wpt: 100, einf: 1.0, probe: 2.0, logx: true };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.78; }, label: '유전 함수, 반사율, 표피 깊이 그래프' });
    var ctx = cv.ctx;
    var rS = api.readout('가려진 플라스마 에너지 ħω_p/√ε_∞');
    var rG = api.readout('ħ/τ');
    var rE = api.readout('탐침에서 ε_r');
    var rN = api.readout('탐침에서 ñ = n + iκ');
    var rR = api.readout('탐침에서 R,  1 − R  /  2/(ω_pτ)');
    var rD = api.readout('탐침에서 표피 깊이 δ');
    var rV = api.readout('가시광선 평균 반사율');

    var gp = api.group();
    function preset(Ep, wpt, einf) { sEp.set(Ep); sT.set(Math.log10(wpt)); sI.set(einf); st.Ep = Ep; st.wpt = wpt; st.einf = einf; draw(); }   // 단추 값은 슬라이더 칸을 거치지 않고 그대로
    api.button('Na', function () { preset(6.05, 300, 1); }, { parent: gp });
    api.button('K', function () { preset(4.40, 280, 1); }, { parent: gp });
    api.button('Al', function () { preset(15.8, 190, 1); }, { parent: gp });
    api.button('Ag', function () { preset(9.0, 550, 5.6); }, { parent: gp });
    api.button('Au', function () { preset(9.0, 400, 9); }, { parent: gp });
    var bX = api.button('가로축: 로그', function () { st.logx = !st.logx; bX.textContent = st.logx ? '가로축: 로그' : '가로축: 선형'; draw(); }, { parent: gp });

    var sEp = api.slider({ id: 'mj-metal-optics-ep', label: 'ħω_p', min: 3, max: 20, step: 0.05, value: st.Ep, format: function (v) { return v.toFixed(2) + ' eV'; }, onInput: function (v) { st.Ep = v; draw(); } });
    var sT = api.slider({ id: 'mj-metal-optics-wpt', label: 'ω_pτ (로그)', min: 1, max: 3, step: 0.005, value: Math.log10(st.wpt), format: function (v) { return Math.pow(10, v).toFixed(0); }, onInput: function (v) { st.wpt = Math.pow(10, v); draw(); } });
    var sI = api.slider({ id: 'mj-metal-optics-einf', label: 'ε_∞', min: 1, max: 10, step: 0.1, value: st.einf, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.einf = v; draw(); } });
    api.slider({ id: 'mj-metal-optics-probe', label: '탐침 광자 에너지 ħω (로그)', min: -3, max: Math.log10(25), step: 0.005, value: Math.log10(st.probe), format: function (v) { var e = Math.pow(10, v); return (e < 0.01 ? e.toExponential(1) : e < 1 ? e.toFixed(3) : e.toFixed(2)) + ' eV'; }, onInput: function (v) { st.probe = Math.pow(10, v); draw(); } });

    // ── 복소수 계산 ──
    function eps(E) {          // ε_r = ε∞ − Ep²/(E² + i E g)
      var g = st.Ep / st.wpt, a = E * E, b = E * g, d = a * a + b * b, Ep2 = st.Ep * st.Ep;
      return [st.einf - Ep2 * a / d, Ep2 * b / d];
    }
    function csqrt(z) {        // 허수부가 양수인 가지
      var r = Math.hypot(z[0], z[1]), x = Math.sqrt(Math.max(0, (r + z[0]) / 2)), y = Math.sqrt(Math.max(0, (r - z[0]) / 2));
      if (z[1] < 0) y = -y;
      if (y < 0) { x = -x; y = -y; }
      return [x, y];
    }
    function optics(E) {
      var e = eps(E), n = csqrt(e);
      var num = (n[0] - 1) * (n[0] - 1) + n[1] * n[1], den = (n[0] + 1) * (n[0] + 1) + n[1] * n[1];
      return { e: e, n: n, R: num / den, d: HC / (E * n[1]) };      // δ (nm) = c/(ω κ)
    }
    function dClassic(E) { var g = st.Ep / st.wpt; return HC * Math.sqrt(2 * g / (st.Ep * st.Ep * E)); }   // √(2/μ₀σ₀ω), σ₀ = ε₀ω_p²τ

    // ── 색: CIE 1931 등색 함수 근사(Wyman·Sloan·Shirley), 고른 흰빛, sRGB ──
    function g3(x, m, s1, s2) { var t = (x - m) / (x < m ? s1 : s2); return Math.exp(-0.5 * t * t); }
    function cmf(l) { return [1.056 * g3(l, 599.8, 37.9, 31.0) + 0.362 * g3(l, 442.0, 16.0, 26.7) - 0.065 * g3(l, 501.1, 20.4, 26.2), 0.821 * g3(l, 568.8, 46.9, 40.5) + 0.286 * g3(l, 530.9, 16.3, 31.1), 1.217 * g3(l, 437.0, 11.8, 36.0) + 0.681 * g3(l, 459.0, 26.0, 13.8)]; }
    function lin(X) { return [3.2406 * X[0] - 1.5372 * X[1] - 0.4986 * X[2], -0.9689 * X[0] + 1.8758 * X[1] + 0.0415 * X[2], 0.0557 * X[0] - 0.2040 * X[1] + 1.0570 * X[2]]; }
    function swatch() {
      var X = [0, 0, 0], W = [0, 0, 0], sR = 0, nR = 0;
      for (var l = 380; l <= 780; l += 5) {
        var c = cmf(l), R = optics(1239.84 / l).R;
        for (var k = 0; k < 3; k++) { X[k] += c[k] * R; W[k] += c[k]; }
        if (l >= 400 && l <= 750) { sR += R; nR++; }
      }
      var a = lin(X), b = lin(W);
      var rgb = a.map(function (v, i) { var u = Math.max(0, v / b[i]); u = u <= 0.0031308 ? 12.92 * u : 1.055 * Math.pow(u, 1 / 2.4) - 0.055; return Math.round(255 * Math.min(1, u)); });
      return { rgb: 'rgb(' + rgb.join(',') + ')', mean: sR / nR };
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var left = narrow ? 46 : 60, right = 12, top = 10, gap = narrow ? 30 : 26, xlab = 36;
      var ph = (h - top - xlab - 2 * gap) / 3;
      var P1 = { x: left, y: top, w: w - left - right, h: ph }, P2 = { x: left, y: top + ph + gap, w: w - left - right, h: ph }, P3 = { x: left, y: top + 2 * (ph + gap), w: w - left - right, h: ph };
      var x0 = st.logx ? -3 : 0, x1 = st.logx ? Math.log10(25) : 25;
      function X(E) { var v = st.logx ? Math.log10(E) : E; return P1.x + (v - x0) / (x1 - x0) * P1.w; }
      var N = Math.round(P1.w * 1.5), Es = [];
      for (var i = 0; i <= N; i++) { var v = x0 + (x1 - x0) * i / N; Es.push(st.logx ? Math.pow(10, v) : Math.max(v, 0.005)); }
      var O = Es.map(optics);
      var Es2 = st.Ep / Math.sqrt(st.einf);
      // 가시광선 띠
      [P1, P2, P3].forEach(function (P) {
        var xa = X(1.65), xb = X(3.1), gr = ctx.createLinearGradient(xa, 0, xb, 0);
        ['#ff2a2a', '#ff9a1a', '#ffe31a', '#3ad13a', '#2a7bff', '#8a3bff'].forEach(function (c, k) { gr.addColorStop(k / 5, c); });
        ctx.globalAlpha = 0.22; ctx.fillStyle = gr; ctx.fillRect(xa, P.y, xb - xa, P.h); ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(P.x, P.y, P.w, P.h);
      });
      // 가로 눈금
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      var ticks = st.logx ? [0.001, 0.01, 0.1, 1, 10] : [0, 5, 10, 15, 20, 25];
      ticks.forEach(function (t) {
        var x = X(st.logx ? t : Math.max(t, 1e-9)); if (!st.logx) x = P1.x + t / 25 * P1.w;
        [P1, P2, P3].forEach(function (P) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.5; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(x, P.y); ctx.lineTo(x, P.y + P.h); ctx.stroke(); ctx.setLineDash([]); });
        ctx.fillStyle = T.figMuted; ctx.fillText(String(t), x, P3.y + P3.h + 14);
      });
      ctx.fillStyle = T.figInk; ctx.fillText('광자 에너지 ħω (eV)' + (st.logx ? ', 로그 눈금' : ''), P3.x + P3.w / 2, P3.y + P3.h + 30);
      // 가려진 플라스마 진동수 · 탐침 세로선
      function vline(E, col, dash) { if (E <= (st.logx ? 1e-3 : 0) || E > 25) return; var x = X(E); [P1, P2, P3].forEach(function (P) { ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x, P.y); ctx.lineTo(x, P.y + P.h); ctx.stroke(); ctx.setLineDash([]); }); }
      vline(Es2, T.figRed, [5, 4]);
      vline(st.probe, T.figGreen, []);

      // ① ε_r (−30 ~ 12 로 자름)
      var e0 = -30, e1 = 12;
      function Y1(v) { return P1.y + P1.h - (Math.max(e0, Math.min(e1, v)) - e0) / (e1 - e0) * P1.h; }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(P1.x, Y1(0)); ctx.lineTo(P1.x + P1.w, Y1(0)); ctx.stroke();
      curve(O.map(function (o) { return o.e[0]; }), Y1, T.figBlue, 2.2, []);
      curve(O.map(function (o) { return o.e[1]; }), Y1, T.figBlue, 1.6, [6, 4]);
      ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
      [-30, -20, -10, 0, 10].forEach(function (v) { ctx.fillText(String(v).replace('-', '−'), P1.x - 4, Y1(v) + 4); });
      ctx.textAlign = 'left'; ctx.fillStyle = T.figBlue; ctx.fillText('ε_r: 실선 실수부, 점선 허수부 (−30~12 로 자름)', P1.x + 6, Y1(-12));
      // ② R
      function Y2(v) { return P2.y + P2.h - v * P2.h; }
      curve(O.map(function (o) { return o.R; }), Y2, T.figBlue, 2.4, []);
      ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
      [0, 0.5, 1].forEach(function (v) { ctx.fillText(v.toFixed(1), P2.x - 4, Y2(v) + 4); });
      var sw = swatch();
      ctx.textAlign = 'left'; ctx.fillStyle = T.figBlue; ctx.fillText('반사율 R', P2.x + 6, P2.y + P2.h - 8);
      var xs = X(Es2);
      if (Es2 < 25) { ctx.fillStyle = T.figRed; ctx.textAlign = xs > P2.x + P2.w * 0.7 ? 'right' : 'left'; ctx.fillText('반사 끝 ħω_p/√ε_∞', xs + (ctx.textAlign === 'right' ? -5 : 5), P2.y + P2.h * 0.5); }
      var bx = P2.x + P2.w - 118, by = P2.y + 6;
      ctx.fillStyle = sw.rgb; ctx.fillRect(bx, by, 26, 22); ctx.strokeStyle = T.figInk; ctx.strokeRect(bx, by, 26, 22);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText('반사색', bx + 32, by + 15);
      // ③ δ (1 nm ~ 1 mm, 로그)
      var d0 = 0, d1 = 6;
      function Y3(v) { var l = Math.log10(Math.max(v, 1e-3)); return P3.y + P3.h - (Math.max(d0, Math.min(d1, l)) - d0) / (d1 - d0) * P3.h; }
      curve(Es.map(dClassic), Y3, T.figMuted, 1.4, [3, 4]);
      var dp = HC / st.Ep;
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.4; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(P3.x, Y3(dp)); ctx.lineTo(P3.x + P3.w, Y3(dp)); ctx.stroke(); ctx.setLineDash([]);
      curve(O.map(function (o) { return o.d; }), Y3, T.figBlue, 2.2, []);
      ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
      [[0, '1 nm'], [3, '1 μm'], [6, '1 mm']].forEach(function (a) { ctx.fillText(a[1], P3.x - 4, P3.y + P3.h - (a[0] - d0) / (d1 - d0) * P3.h + 4); });
      ctx.textAlign = 'left'; ctx.fillStyle = T.figBlue; ctx.fillText('표피 깊이 δ = c/(ω Im ñ)', P3.x + P3.w * 0.42, P3.y + 14);
      ctx.fillStyle = T.figMuted; ctx.fillText('점선: √(2/μ₀σ₀ω)', P3.x + P3.w * 0.42, P3.y + 30);
      ctx.fillStyle = T.figAmber; ctx.fillText('c/ω_p', P3.x + 6, Y3(dp) - 5);

      function curve(vals, Yf, col, lw, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash); ctx.beginPath();
        for (var k = 0; k < vals.length; k++) { var x = X(Es[k]), y = Yf(vals[k]); if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
        ctx.stroke(); ctx.setLineDash([]);
      }

      // 읽기 값
      var p = optics(st.probe);
      function f(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
      function g(v) { var a = Math.abs(v); if (a !== 0 && (a < 0.01 || a >= 1e4)) { var e = Math.floor(Math.log10(a)); return (v < 0 ? '−' : '') + (a / Math.pow(10, e)).toFixed(2) + '×10' + sup(e); } return f(v, a < 1 ? 3 : 2); }
      function sup(n) { var s = '⁰¹²³⁴⁵⁶⁷⁸⁹'; return (n < 0 ? '⁻' : '') + String(Math.abs(n)).split('').map(function (c) { return s[+c]; }).join(''); }
      function len(nm) { return nm < 1000 ? nm.toFixed(1) + ' nm' : nm < 1e6 ? (nm / 1000).toFixed(2) + ' μm' : (nm / 1e6).toFixed(2) + ' mm'; }
      rS.set(Es2.toFixed(2) + ' eV (λ = ' + (1239.84 / Es2).toFixed(0) + ' nm)');
      rG.set((st.Ep / st.wpt).toFixed(4) + ' eV');
      rE.set(g(p.e[0]) + ' + ' + g(p.e[1]) + 'i');
      rN.set(g(p.n[0]) + ' + ' + g(p.n[1]) + 'i');
      rR.set(p.R.toFixed(4) + ',  ' + g(1 - p.R) + '  /  ' + g(2 / st.wpt));
      rD.set(len(p.d));
      rV.set(sw.mean.toFixed(3));
    }

    api.onResize(draw);
    draw();
  },
});
