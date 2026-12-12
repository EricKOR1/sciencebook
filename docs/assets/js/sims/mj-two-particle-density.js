/* 양자역학 8 ③: 두 동일 입자의 확률 밀도 지도 |ψ(x₁, x₂)|² — 구별 가능 · 보손(ψ₊) · 페르미온(ψ₋).
   한 입자 상태: 무한 우물 ψ_n = √(2/a) sin(nπx/a) (n = 1…5, x 단위 a) 또는 조화 진동자 ψ_n (n = 0…4, x 단위 x₀ = √(ħ/mω)).
   ⟨(x₁−x₂)²⟩_구별 = ⟨x²⟩_a + ⟨x²⟩_b − 2⟨x⟩_a⟨x⟩_b, 교환 항 2|⟨x⟩_ab|², ⟨(x₁−x₂)²⟩_± = 구별 ∓ 교환 항 (원고 ③).
   우물: ⟨x²⟩_n = a²(1/3 − 1/(2n²π²)), ⟨x⟩_n = a/2, ⟨x⟩_mn = −8mn a/(π²(m²−n²)²) (m+n 홀수), 0 (짝수).
   진동자: ⟨x²⟩_n = (n+½)x₀², ⟨x⟩_n = 0, ⟨n−1|x|n⟩ = √(n/2) x₀. */
Sims.register('mj-two-particle-density', {
  title: '두 입자의 확률 밀도 지도 — 대칭화가 바꾸는 입자 사이 거리',
  caption: '두 입자의 준위와 퍼텐셜, 통계를 바꾸어 x₁–x₂ 평면의 확률 밀도 |ψ(x₁, x₂)|² 를 보자(세 통계를 같은 색 눈금으로 칠한다). 점선은 대각선 x₁ = x₂ 이다. 보손(ψ₊)은 대각선 근처에 몰리고 페르미온(ψ₋)은 대각선 위에서 0 이 된다. 오른쪽 위는 대각선을 따라 자른 밀도, 오른쪽 아래는 ⟨(x₁ − x₂)²⟩ 세 값과 교환 항 2|⟨x⟩_ab|² 이다. 우물에서 n_a + n_b 가 짝수이거나 진동자에서 두 준위가 이웃하지 않으면 교환 항이 0 이 되어 세 거리가 같아진다(지도의 모양은 그래도 다르다). 서로 힘을 주고받지 않는 1차원 두 입자의 공간 부분만 다룬다.',
  init: function (api) {
    var st = { a: 1, b: 2, pot: 'well', stat: 'fer' };
    var NG = 120;
    function nq(v) { return st.pot === 'well' ? v : v - 1; }     // 슬라이더 1…5 → 양자수
    function range() { return st.pot === 'well' ? [0, 1] : [-4.2, 4.2]; }
    function hoPsi(n, x) {
      var p0 = Math.pow(Math.PI, -0.25) * Math.exp(-x * x / 2);
      if (n === 0) return p0;
      var p1 = Math.SQRT2 * x * p0;
      for (var j = 1; j < n; j++) { var p2 = Math.sqrt(2 / (j + 1)) * x * p1 - Math.sqrt(j / (j + 1)) * p0; p0 = p1; p1 = p2; }
      return p1;
    }
    function psi(n, x) { return st.pot === 'well' ? Math.SQRT2 * Math.sin(n * Math.PI * x) : hoPsi(n, x); }
    function x2(n) { return st.pot === 'well' ? 1 / 3 - 1 / (2 * n * n * Math.PI * Math.PI) : n + 0.5; }
    function x1(n) { return st.pot === 'well' ? 0.5 : 0; }
    function xab(m, n) {
      if (m === n) return null;
      if (st.pot === 'well') return (m + n) % 2 ? -8 * m * n / (Math.PI * Math.PI * Math.pow(m * m - n * n, 2)) : 0;
      return Math.abs(m - n) === 1 ? Math.sqrt(Math.max(m, n) / 2) : 0;
    }
    function stats() {
      var A = nq(st.a), B = nq(st.b), same = A === B;
      var d = x2(A) + x2(B) - 2 * x1(A) * x1(B);
      var e = same ? 0 : 2 * Math.pow(xab(A, B), 2);
      return { A: A, B: B, same: same, dist: d, ex: e, bos: d - e, fer: same ? null : d + e };
    }
    // 밀도
    function dens(kind, A, B, u, v) {
      var pa = psi(A, u), pb = psi(B, v);
      if (kind === 'dist') return pa * pa * pb * pb;
      if (A === B) return kind === 'bos' ? pa * pa * pb * pb : 0;
      var qa = psi(B, u), qb = psi(A, v);
      var s = kind === 'bos' ? (pa * pb + qa * qb) : (pa * pb - qa * qb);
      return s * s / 2;
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.56; }, label: '두 입자 확률 밀도 색 지도와 대각선 단면, 거리 제곱 평균 막대그래프' });
    var ctx = cv.ctx;
    var off = document.createElement('canvas'); off.width = NG; off.height = NG;
    var octx = off.getContext('2d');
    var rD = api.readout('구별 가능 '), rB = api.readout('보손 '), rF = api.readout('페르미온 '), rE = api.readout('교환 항 2|⟨x⟩_ab|² ');

    var sA = api.slider({ id: 'mj-two-particle-density-na', label: '입자 a 의 준위', min: 1, max: 5, step: 1, value: st.a,
      format: function (v) { return 'n = ' + nq(v); }, onInput: function (v) { st.a = v; draw(); } });
    var sB = api.slider({ id: 'mj-two-particle-density-nb', label: '입자 b 의 준위', min: 1, max: 5, step: 1, value: st.b,
      format: function (v) { return 'n = ' + nq(v); }, onInput: function (v) { st.b = v; draw(); } });
    var gP = api.group(), gS = api.group();
    var potBtns = {}, statBtns = {};
    function setPot(p) {
      st.pot = p;
      Object.keys(potBtns).forEach(function (k) { potBtns[k].setAttribute('aria-pressed', k === p ? 'true' : 'false'); });
      sA.set(st.a); sB.set(st.b);
      draw();
    }
    function setStat(s) {
      st.stat = s;
      Object.keys(statBtns).forEach(function (k) { statBtns[k].setAttribute('aria-pressed', k === s ? 'true' : 'false'); });
      draw();
    }
    potBtns.well = api.button('무한 우물', function () { setPot('well'); }, { toggle: true, pressed: true, parent: gP });
    potBtns.ho = api.button('조화 진동자', function () { setPot('ho'); }, { toggle: true, parent: gP });
    statBtns.dist = api.button('구별 가능', function () { setStat('dist'); }, { toggle: true, parent: gS });
    statBtns.bos = api.button('보손 ψ₊', function () { setStat('bos'); }, { toggle: true, parent: gS });
    statBtns.fer = api.button('페르미온 ψ₋', function () { setStat('fer'); }, { toggle: true, pressed: true, parent: gS });

    function rgb(c) {
      var m;
      c = (c || '').trim();
      if ((m = /^#([0-9a-f]{6})/i.exec(c))) return [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16)];
      if ((m = /^#([0-9a-f]{3})$/i.exec(c))) return [parseInt(m[1][0] + m[1][0], 16), parseInt(m[1][1] + m[1][1], 16), parseInt(m[1][2] + m[1][2], 16)];
      if ((m = /^rgba?\(([^)]+)\)/i.exec(c))) { var p = m[1].split(/[\s,\/]+/).map(parseFloat); return [p[0], p[1], p[2]]; }
      return [128, 128, 128];
    }
    function f3(v) { return v == null ? '—' : v.toFixed(4); }
    function lab(T, t, x, y, col, align, size) {
      ctx.fillStyle = col || T.figInk; ctx.textAlign = align || 'left';
      ctx.font = (size || 12) + 'px ' + T.fontBody; ctx.fillText(t, x, y);
    }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      var S = stats(), A = S.A, B = S.B, R = range(), span = R[1] - R[0];
      var unit = st.pot === 'well' ? 'a' : 'x₀';
      ctx.clearRect(0, 0, W, H);
      // 배치
      var map, cut, bar;
      if (narrow) {
        var side = Math.min(W - 60, H * 0.46);
        map = { x: (W - side) / 2 + 14, y: 22, s: side };
        cut = { x: 48, y: map.y + side + 48, w: W - 62, h: H * 0.17 };
        bar = { x: 48, y: cut.y + cut.h + 42, w: W - 62, h: H - (cut.y + cut.h + 42) - 34 };
      } else {
        var s2 = H - 70;
        map = { x: 58, y: 22, s: s2 };
        var rx = map.x + s2 + 70;
        cut = { x: rx, y: 26, w: W - rx - 16, h: (H - 100) * 0.45 };
        bar = { x: rx, y: cut.y + cut.h + 52, w: W - rx - 16, h: H - (cut.y + cut.h + 52) - 36 };
      }
      // 공통 눈금: 세 통계 중 최댓값
      var grid = { dist: [], bos: [], fer: [] }, vmax = 0;
      ['dist', 'bos', 'fer'].forEach(function (k) {
        for (var j = 0; j < NG; j++) for (var i = 0; i < NG; i++) {
          var u = R[0] + (i + 0.5) / NG * span, v = R[1] - (j + 0.5) / NG * span;
          var d = dens(k, A, B, u, v); grid[k].push(d); if (d > vmax) vmax = d;
        }
      });
      var g = grid[st.stat];
      var c0 = rgb(T.figPaper), c1 = rgb(T.figBlue);
      var img = octx.createImageData(NG, NG);
      for (var p = 0; p < NG * NG; p++) {
        var t = vmax > 0 ? Math.pow(g[p] / vmax, 0.85) : 0;
        img.data[4 * p] = c0[0] + (c1[0] - c0[0]) * t;
        img.data[4 * p + 1] = c0[1] + (c1[1] - c0[1]) * t;
        img.data[4 * p + 2] = c0[2] + (c1[2] - c0[2]) * t;
        img.data[4 * p + 3] = 255;
      }
      octx.putImageData(img, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(off, map.x, map.y, map.s, map.s);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(map.x, map.y, map.s, map.s);
      ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(map.x, map.y + map.s); ctx.lineTo(map.x + map.s, map.y); ctx.stroke(); ctx.setLineDash([]);
      var ticks = st.pot === 'well' ? [0, 0.5, 1] : [-4, -2, 0, 2, 4];
      ticks.forEach(function (tk) {
        var px = map.x + (tk - R[0]) / span * map.s, py = map.y + map.s - (tk - R[0]) / span * map.s;
        lab(T, String(tk).replace('-', '−'), px, map.y + map.s + 15, T.figMuted, 'center', 11);
        lab(T, String(tk).replace('-', '−'), map.x - 5, py + 4, T.figMuted, 'right', 11);
      });
      lab(T, 'x₁ / ' + unit, map.x + map.s / 2, map.y + map.s + 31, T.figInk, 'center', 12);
      ctx.save(); ctx.translate(map.x - 34, map.y + map.s / 2); ctx.rotate(-Math.PI / 2); lab(T, 'x₂ / ' + unit, 0, 0, T.figInk, 'center', 12); ctx.restore();
      var nm = { dist: '구별 가능', bos: '보손 |ψ₊|²', fer: '페르미온 |ψ₋|²' }[st.stat];
      lab(T, nm + '  (n_a, n_b) = (' + A + ', ' + B + ')', map.x, map.y - 7, T.figInk, 'left', 12);
      if (st.stat === 'fer' && S.same) {
        ctx.fillStyle = T.figPaper; ctx.globalAlpha = 0.85; ctx.fillRect(map.x + 10, map.y + map.s / 2 - 22, map.s - 20, 40); ctx.globalAlpha = 1;
        lab(T, '같은 상태: ψ₋ = 0', map.x + map.s / 2, map.y + map.s / 2 - 4, T.figRed, 'center', 13);
        lab(T, '(파울리 배타 원리)', map.x + map.s / 2, map.y + map.s / 2 + 13, T.figRed, 'center', 12);
      }
      // 대각선 단면 ρ(x, x)
      var cols = { dist: T.figMuted, bos: T.figBlue, fer: T.figRed };
      var M = 200, cm = 0, cv3 = { dist: [], bos: [], fer: [] };
      ['dist', 'bos', 'fer'].forEach(function (k) { for (var i = 0; i <= M; i++) { var x = R[0] + i / M * span; var d = dens(k, A, B, x, x); cv3[k].push(d); if (d > cm) cm = d; } });
      cm = cm > 0 ? cm * 1.1 : 1;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cut.x, cut.y); ctx.lineTo(cut.x, cut.y + cut.h); ctx.lineTo(cut.x + cut.w, cut.y + cut.h); ctx.stroke();
      ['dist', 'bos', 'fer'].forEach(function (k) {
        ctx.strokeStyle = cols[k]; ctx.lineWidth = k === st.stat ? 2.6 : 1.2;
        if (k === 'dist') ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (var i = 0; i <= M; i++) { var X = cut.x + i / M * cut.w, Y = cut.y + cut.h - cv3[k][i] / cm * cut.h; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
        ctx.stroke(); ctx.setLineDash([]);
      });
      lab(T, '대각선 x₁ = x₂ = x 를 따라 자른 밀도', cut.x, cut.y - 8, T.figInk, 'left', 12);
      lab(T, 'x / ' + unit, cut.x + cut.w, cut.y + cut.h + 14, T.figMuted, 'right', 11);
      lab(T, '보손', cut.x + cut.w - 70, cut.y + 12, T.figBlue, 'left', 11);
      lab(T, '구별', cut.x + cut.w - 70, cut.y + 26, T.figMuted, 'left', 11);
      lab(T, '페르미온 (0)', cut.x + cut.w - 70, cut.y + 40, T.figRed, 'left', 11);
      // 막대그래프
      var vals = [['구별', S.dist, T.figMuted], ['보손', S.bos, T.figBlue], ['페르미온', S.fer, T.figRed], ['교환 항', S.ex, T.figAmber]];
      var vm = st.pot === 'well' ? 0.3 : Math.max(4, (S.fer || S.dist) * 1.15);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bar.x, bar.y); ctx.lineTo(bar.x, bar.y + bar.h); ctx.lineTo(bar.x + bar.w, bar.y + bar.h); ctx.stroke();
      var bw = bar.w / 4;
      vals.forEach(function (v, i) {
        var X = bar.x + i * bw + bw * 0.18, w = bw * 0.64;
        if (v[1] != null) {
          var hh = Math.min(v[1] / vm, 1) * bar.h;
          ctx.fillStyle = v[2]; ctx.globalAlpha = (i === 3 || ['dist', 'bos', 'fer'][i] === st.stat) ? 1 : 0.55;
          ctx.fillRect(X, bar.y + bar.h - hh, w, hh); ctx.globalAlpha = 1;
          lab(T, v[1].toFixed(3), X + w / 2, bar.y + bar.h - hh - 4, T.figInk, 'center', 11);
        } else lab(T, '없음', X + w / 2, bar.y + bar.h - 4, T.figRed, 'center', 11);
        lab(T, v[0], X + w / 2, bar.y + bar.h + 14, T.figInk, 'center', 11);
      });
      lab(T, '⟨(x₁ − x₂)²⟩ (단위 ' + unit + '²)', bar.x, bar.y - 8, T.figInk, 'left', 12);
      rD.set(f3(S.dist) + ' ' + unit + '²'); rB.set(f3(S.bos)); rF.set(S.fer == null ? '없음(ψ₋ = 0)' : f3(S.fer)); rE.set(f3(S.ex) + (S.ex === 0 && !S.same ? ' (홀짝성·선택 규칙으로 0)' : ''));
    }
    api.onResize(draw);
    draw();
  },
});
