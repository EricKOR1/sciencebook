/* 양자역학 12 ⑦: CHSH 실험 도구.
   짝마다 네 조합 (a,b), (a,b′), (a′,b), (a′,b′) 중 하나를 고르게 무작위로 고르고 결과 A, B = ±1 을 뽑는다.
   양자 모형: E = 𝒱·E₀ (단일항 E₀ = −cos(α−β), 광자 Φ⁺ E₀ = cos 2(α−β)), A 는 반반, 결과가 같을 확률 (1 + E)/2.
   숨은 변수 모형(본문 그림의 sign 모형): 단일항은 λ 를 원 위에서 고르게 뽑아 A = sign cos(α−λ), B = −sign cos(β−λ),
   광자는 λ ∈ [0, π) 에서 A = sign cos 2(α−λ), B = sign cos 2(β−λ). 가시도 𝒱 는 확률 𝒱 로 모형의 결과를, 1 − 𝒱 로 서로 무관한 반반 결과를 내어 E 에 𝒱 를 곱한다.
   S = E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′), 통계 오차 σ_S = √Σ(1 − E_i²)/N_i (예제 8 과 같은 식). */
Sims.register('mj-chsh-experiment', {
  title: 'CHSH 실험 — 네 상관을 모아 S 를 재기',
  caption: '네 측정 방향 a, a′(앨리스)와 b, b′(밥)을 정하고 \'짝 1000쌍 쏘기\'를 여러 번 눌러 보자. 짝마다 네 조합 중 하나가 무작위로 골라지고, 표에 결과별 횟수와 상관 E 가, 그래프에 누적 S 와 통계 오차(±1σ 막대)가 쌓인다. 숨은 변수 모형(sign 모형 — 국소 숨은 변수 이론의 한 가지 본보기일 뿐이고, 어떤 국소 모형이든 |S| ≤ 2 이다)으로 바꾸면 어떤 각을 골라도 |S| 가 2 를 넘는지, 양자 모형에서 각을 바꿔 가며 |S| 를 얼마나 키울 수 있는지, 가시도 𝒱 를 낮추면 어떻게 되는지 확인해 보자. 설정을 바꾸면 모은 자료는 지워진다. 검출 효율 100 %, 배경 잡음은 가시도 𝒱 하나로 나타낸 이상화한 실험이다.',
  init: function (api) {
    var st = { ang: { a: 0, ap: 60, b: 30, bp: 150 }, state: 'singlet', model: 'qm', V: 1.0 };
    var COMB = [['a', 'b'], ['a', 'bp'], ['ap', 'b'], ['ap', 'bp']];
    var CLAB = ['(a, b)', '(a, b′)', '(a′, b)', '(a′, b′)'];
    var SIGN = [1, -1, 1, 1];
    var N, hist;
    function reset() { N = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]; hist = []; }
    reset();
    var D2R = Math.PI / 180;
    function sgn(x) { return x >= 0 ? 1 : -1; }
    function E0(al, be) { return st.state === 'singlet' ? -Math.cos((al - be) * D2R) : Math.cos(2 * (al - be) * D2R); }
    function onePair() {
      var c = Math.floor(Math.random() * 4), al = st.ang[COMB[c][0]], be = st.ang[COMB[c][1]], A, B;
      if (st.model === 'qm') {
        var E = st.V * E0(al, be);
        A = Math.random() < 0.5 ? 1 : -1;
        B = Math.random() < (1 + E) / 2 ? A : -A;
      } else if (Math.random() < st.V) {
        if (st.state === 'singlet') { var lam = Math.random() * 360; A = sgn(Math.cos((al - lam) * D2R)); B = -sgn(Math.cos((be - lam) * D2R)); }
        else { var lp = Math.random() * 180; A = sgn(Math.cos(2 * (al - lp) * D2R)); B = sgn(Math.cos(2 * (be - lp) * D2R)); }
      } else { A = Math.random() < 0.5 ? 1 : -1; B = Math.random() < 0.5 ? 1 : -1; }
      N[c][(A > 0 ? 0 : 2) + (B > 0 ? 0 : 1)]++;
    }
    function stats() {
      var Es = [], S = 0, v = 0, tot = 0, ok = true;
      for (var c = 0; c < 4; c++) {
        var n = N[c][0] + N[c][1] + N[c][2] + N[c][3]; tot += n;
        if (!n) { ok = false; Es.push(null); continue; }
        var E = (N[c][0] + N[c][3] - N[c][1] - N[c][2]) / n;
        Es.push(E); S += SIGN[c] * E; v += (1 - E * E) / n;
      }
      return { Es: Es, S: ok ? S : null, sig: ok ? Math.sqrt(v) : null, tot: tot };
    }
    function shoot(n) {
      for (var i = 0; i < n; i++) onePair();
      var s = stats(); if (s.S !== null) hist.push({ n: s.tot, S: s.S, sig: s.sig });
      draw();
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.95 : 0.6; }, label: '측정 방향 눈금판, 결과 횟수 표, 누적 S 그래프' });
    var ctx = cv.ctx;
    var rS = api.readout('S = '), rN = api.readout('짝의 수 '), rZ = api.readout('(|S| − 2)/σ_S = ');
    var rE = api.readout('E(a,b), E(a,b′), E(a′,b), E(a′,b′) = ');

    var gA = api.group();
    var bShoot = api.button('짝 1000쌍 쏘기', function () { shoot(1000); }, { primary: true, parent: gA });
    api.button('처음부터', function () { reset(); draw(); }, { parent: gA });
    var gS = api.group();
    var stBtn = {}, mdBtn = {};
    [['singlet', '스핀 단일항 (E = −cos θ)'], ['photon', '광자 Φ⁺ (E = cos 2θ)']].forEach(function (p) {
      stBtn[p[0]] = api.button(p[1], function () { st.state = p[0]; sync(); reset(); draw(); }, { toggle: true, parent: gS, pressed: st.state === p[0] });
    });
    var gM = api.group();
    [['qm', '양자역학'], ['lhv', '국소 숨은 변수 (sign 모형)']].forEach(function (p) {
      mdBtn[p[0]] = api.button(p[1], function () { st.model = p[0]; sync(); reset(); draw(); }, { toggle: true, parent: gM, pressed: st.model === p[0] });
    });
    function sync() {
      Object.keys(stBtn).forEach(function (k) { stBtn[k].setAttribute('aria-pressed', k === st.state ? 'true' : 'false'); });
      Object.keys(mdBtn).forEach(function (k) { mdBtn[k].setAttribute('aria-pressed', k === st.model ? 'true' : 'false'); });
    }
    [['a', '앨리스 a'], ['ap', '앨리스 a′'], ['b', '밥 b'], ['bp', '밥 b′']].forEach(function (p) {
      api.slider({ id: 'mj-chsh-experiment-' + p[0], label: p[1], min: 0, max: 180, step: 1, value: st.ang[p[0]], format: function (v) { return v + '°'; }, onInput: function (v) { st.ang[p[0]] = v; reset(); draw(); } });
    });
    api.slider({ id: 'mj-chsh-experiment-v', label: '가시도 𝒱', min: 0.5, max: 1, step: 0.01, value: 1, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.V = v; reset(); draw(); } });

    function line(x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
    function txt(s, x, y, col, al, sz, bold) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (bold ? '600 ' : '') + (sz || 12) + 'px ' + api.tokens().fontBody; ctx.fillText(s, x, y); }

    function dialDraw(T, cx, cy, r, ang, lab, col) {
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1.2; ctx.fillStyle = T.figPanel;
      ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, 2 * Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (var t = 0; t <= 180; t += 30) {
        var q = t * D2R; line(cx + (r - 5) * Math.cos(q), cy - (r - 5) * Math.sin(q), cx + r * Math.cos(q), cy - r * Math.sin(q));
      }
      txt('0°', cx + r, cy + 15, T.figMuted, 'center', 11); txt('180°', cx - r, cy + 15, T.figMuted, 'center', 11);   // 눈금판 끝 아래에 두어 이웃 눈금판의 글자와 겹치지 않게
      var a = ang * D2R, ex = cx + (r - 4) * Math.cos(a), ey = cy - (r - 4) * Math.sin(a);
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.6; line(cx, cy, ex, ey);
      var hx = Math.cos(a), hy = -Math.sin(a);
      ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 9 * hx - 4 * hy, ey - 9 * hy + 4 * hx); ctx.lineTo(ex - 9 * hx + 4 * hy, ey - 9 * hy - 4 * hx); ctx.closePath(); ctx.fill();
      txt(lab + ' = ' + ang + '°', cx, cy + 17, T.figInk, 'center', 12, true);
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, s = stats();
      ctx.clearRect(0, 0, w, h);
      var GD, GT, GG;
      if (narrow) { GD = { x: 8, y: 8, w: w - 16, h: h * 0.26 }; GT = { x: 8, y: GD.y + GD.h + 8, w: w - 16, h: h * 0.27 }; GG = { x: 46, y: GT.y + GT.h + 26, w: w - 58, h: h - (GT.y + GT.h + 26) - 34 }; }
      else { GD = { x: 8, y: 8, w: w * 0.46, h: h * 0.42 }; GT = { x: 8, y: GD.y + GD.h + 10, w: w * 0.46, h: h - GD.h - 26 }; GG = { x: w * 0.46 + 58, y: 22, w: w * 0.54 - 72, h: h - 62 }; }
      // 눈금판 2×2
      var cols = { a: T.figRed, ap: T.figAmber, b: T.figBlue, bp: T.figViolet };
      var r = Math.min(GD.w / 4 - 30, GD.h / 2 - 26);
      var cxs = [GD.x + GD.w * 0.25, GD.x + GD.w * 0.75], cys = [GD.y + 16 + r + 8, GD.y + GD.h / 2 + 16 + r + 4];
      txt('앨리스', GD.x + 2, cys[0] - r - 6, T.figMuted, 'left', 12, true);
      txt('밥', GD.x + 2, cys[1] - r - 6, T.figMuted, 'left', 12, true);
      dialDraw(T, cxs[0], cys[0], r, st.ang.a, 'a', cols.a); dialDraw(T, cxs[1], cys[0], r, st.ang.ap, 'a′', cols.ap);
      dialDraw(T, cxs[0], cys[1], r, st.ang.b, 'b', cols.b); dialDraw(T, cxs[1], cys[1], r, st.ang.bp, 'b′', cols.bp);
      // 표
      var cw = GT.w / 6.2, x0 = GT.x + 4, rh = Math.min(22, (GT.h - 30) / 6), y0 = GT.y + rh;
      var heads = ['조합', 'N₊₊', 'N₊₋', 'N₋₊', 'N₋₋', 'E'];
      heads.forEach(function (hd, i) { txt(hd, x0 + (i === 0 ? 0 : cw * (i + 0.9)), y0, T.figMuted, i === 0 ? 'left' : 'right', 12, true); });
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; line(GT.x, y0 + 6, GT.x + GT.w, y0 + 6);
      for (var c = 0; c < 4; c++) {
        var yy = y0 + rh * (c + 1) + 2;
        txt((SIGN[c] < 0 ? '− ' : '+ ') + CLAB[c], x0, yy, T.figInk, 'left', 12);
        for (var k = 0; k < 4; k++) txt(String(N[c][k]), x0 + cw * (k + 1.9), yy, T.figInk, 'right', 12);
        txt(s.Es[c] === null ? '–' : (s.Es[c] >= 0 ? '+' : '−') + Math.abs(s.Es[c]).toFixed(3), x0 + cw * 5.9, yy, T.figInk, 'right', 12, true);
      }
      var yS = y0 + rh * 5 + 8;
      line(GT.x, yS - rh + 6, GT.x + GT.w, yS - rh + 6);
      txt('S = E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′)', x0, yS, T.figMuted, 'left', 12);
      txt(s.S === null ? 'S: 자료를 모아 보자' : 'S = ' + fmtS(s.S) + ' ± ' + s.sig.toFixed(3), x0, yS + rh, T.figInk, 'left', 13, true);
      // 그래프
      var nMax = Math.max(4000, hist.length ? hist[hist.length - 1].n * 1.08 : 0), YL = -3.2, YH = 3.2;
      var X = function (n) { return GG.x + n / nMax * GG.w; }, Y = function (v) { return GG.y + GG.h - (v - YL) / (YH - YL) * GG.h; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(GG.x, GG.y, GG.w, GG.h);
      [-3, -2, -1, 0, 1, 2, 3].forEach(function (v) { txt(String(v).replace('-', '−'), GG.x - 5, Y(v) + 4, T.figMuted, 'right', 11); });
      ctx.lineWidth = 0.8; line(GG.x, Y(0), GG.x + GG.w, Y(0));
      ctx.fillStyle = T.figSoftGreen; ctx.globalAlpha = 0.5; ctx.fillRect(GG.x, Y(2), GG.w, Y(-2) - Y(2)); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.6; ctx.setLineDash([7, 4]); line(GG.x, Y(2), GG.x + GG.w, Y(2)); line(GG.x, Y(-2), GG.x + GG.w, Y(-2));
      var t2 = 2 * Math.SQRT2; ctx.strokeStyle = T.figRed; ctx.setLineDash([2, 3]); line(GG.x, Y(t2), GG.x + GG.w, Y(t2)); line(GG.x, Y(-t2), GG.x + GG.w, Y(-t2)); ctx.setLineDash([]);
      txt('고전 한계 ±2', GG.x + GG.w - 4, Y(2) + 14, T.figGreen, 'right', 11, true);
      txt('치렐손 한계 ±2√2', GG.x + GG.w - 4, Y(t2) - 5, T.figRed, 'right', 11, true);
      txt('누적 S (±1σ)', GG.x, GG.y - 8, T.figInk, 'left', 12);
      var tk = nMax > 40000 ? 20000 : (nMax > 16000 ? 5000 : 2000);
      for (var n = 0; n <= nMax; n += tk) { txt(n >= 1000 ? (n / 1000) + '천' : String(n), X(n), GG.y + GG.h + 14, T.figMuted, 'center', 11); }
      txt('짝의 수', GG.x + GG.w, GG.y + GG.h + 28, T.figInk, 'right', 12);
      ctx.strokeStyle = T.figBlue; ctx.fillStyle = T.figBlue; ctx.lineWidth = 1.4;
      hist.forEach(function (p) {
        var x = X(p.n); line(x, Y(Math.max(YL, p.S - p.sig)), x, Y(Math.min(YH, p.S + p.sig)));
        ctx.beginPath(); ctx.arc(x, Y(Math.max(YL, Math.min(YH, p.S))), 3, 0, 7); ctx.fill();
      });
      // 읽기 값
      rS.set(s.S === null ? '–' : fmtS(s.S) + ' ± ' + s.sig.toFixed(3));
      rN.set(String(s.tot));
      rZ.set(s.S === null ? '–' : ((Math.abs(s.S) - 2) / s.sig).toFixed(1));
      rE.set(s.Es.map(function (e) { return e === null ? '–' : e.toFixed(3).replace('-', '−'); }).join(', '));
    }
    function fmtS(v) { return (v < 0 ? '−' : '+') + Math.abs(v).toFixed(3); }

    draw();
    api.onResize(draw);
    api.onTheme(draw);
  },
});
