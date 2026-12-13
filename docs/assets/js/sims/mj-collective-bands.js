/* 핵·입자물리학 2 ⑨·⑩: 회전 띠와 진동 띠, E(4⁺)/E(2⁺).
   회전 극한: E_J = (ħ²/2𝓘) J(J+1), 𝓘 = f × (2/5) M R₀², M = A u, R₀ = 1.2 A^(1/3) fm (f: 짝지음으로 줄어든 비, 강체 = 1).
   진동 극한: 사중극 포논 ħω₂ — 2⁺ 하나, 2ħω₂ 에 0⁺·2⁺·4⁺ 삼중항(바닥 띠의 J 는 E_J = (J/2)ħω₂).
   두 극한을 β 로 섞는 모식 모형: w = smoothstep((β − 0.05)/0.20), E(2⁺) = (ħω₂)^(1−w) (6ħ²/2𝓘)^w,
   E_J/E(2⁺) = (1 − w)(J/2) + w J(J+1)/6. 삼중항의 0⁺·2⁺ 는 w 가 커지면 β·γ 띠 머리 쪽으로 올라간다(높이는 모식).
   실측 점은 원고의 값만 쓴다. */
Sims.register('mj-collective-bands', {
  title: '회전 띠와 진동 띠 — E(4⁺)/E(2⁺) 는 2 와 3.33 사이 어디인가',
  caption: '변형 β 를 키우면 공 모양 핵의 진동 꼴(2⁺ 하나, 그 두 배 근처의 0⁺·2⁺·4⁺ 삼중항, E₄/E₂ = 2)이 회전 꼴(E_J ∝ J(J + 1), E₄/E₂ = 3.33)로 바뀐다. 왼쪽은 첫 2⁺ 를 1 로 둔 상대 눈금의 준위 도식, 오른쪽은 바닥 띠의 J → J − 2 감마선 스펙트럼이다(진동 꼴이면 봉우리가 한곳에 겹치고, 회전 꼴이면 8ħ²/2𝓘 간격의 빗이 된다). 질량수 A 와 짝지음 비 𝓘/𝓘_강체 는 회전 꼴의 ħ²/2𝓘 = (ħc)²/[2 × 0.4 Mc²R₀² × (비)] 를, 진동 양자 ħω₂ 는 진동 꼴의 에너지 눈금을 정한다. 실제 핵 단추는 원고에 실린 실측 준위(약)를 점으로 겹치고 A 를 그 핵에 맞춘다. ' +
    '두 극한을 β 로 매끈하게 섞은 모식 모형이며(미시 계산이 아니다), 회전 꼴에서 삼중항의 0⁺·2⁺ 가 올라가 닿는 β·γ 띠 머리의 높이는 모식이다.',
  init: function (api) {
    var st = { beta: 0.15, A: 170, f: 0.5, hw: 0.6, nuc: null };
    var NUC = {
      '¹⁶⁶Er': { A: 166, g: [[2, 80.6], [4, 265.0], [6, 545.4], [8, 911.2]], x: [] },
      '²³⁸U': { A: 238, g: [[2, 44.9], [4, 148.4], [6, 307]], x: [] },
      '¹⁵²Sm': { A: 152, g: [[2, 121.8], [4, 366.5]], x: [] },
      '¹¹⁴Cd': { A: 114, g: [[2, 558], [4, 1284]], x: [['0⁺', 1135], ['2⁺', 1210]] },
      '²⁰⁸Pb': { A: 208, g: [[2, 4090]], x: [] }
    };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.56; }, label: '상대 눈금 준위 도식과 바닥 띠 감마선 스펙트럼' });
    var ctx = cv.ctx;
    var rR = api.readout('E₄/E₂ (모형) '), rN = api.readout('모양 '), rE = api.readout('E(2⁺) 모형 '), rX = api.readout('실측 ');
    var sb = api.slider({ id: 'mj-collective-bands-b', label: '변형 β', min: 0, max: 0.4, step: 0.01, value: st.beta, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.beta = v; draw(); } });
    var sa = api.slider({ id: 'mj-collective-bands-a', label: '질량수 A', min: 100, max: 250, step: 1, value: st.A, format: String, onInput: function (v) { st.A = v; draw(); } });
    api.slider({ id: 'mj-collective-bands-f', label: '짝지음: 𝓘/𝓘_강체', min: 0.2, max: 1, step: 0.01, value: st.f, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.f = v; draw(); } });
    api.slider({ id: 'mj-collective-bands-w', label: '진동 양자 ħω₂', min: 0.3, max: 1.5, step: 0.01, value: st.hw, format: function (v) { return v.toFixed(2) + ' MeV'; }, onInput: function (v) { st.hw = v; draw(); } });
    var grp = api.group(), btns = {};
    Object.keys(NUC).forEach(function (k) {
      btns[k] = api.button(k, function () {
        st.nuc = st.nuc === k ? null : k;
        Object.keys(btns).forEach(function (q) { btns[q].setAttribute('aria-pressed', st.nuc === q ? 'true' : 'false'); });
        if (st.nuc) sa.set(NUC[k].A); else draw();
      }, { toggle: true, parent: grp });
    });

    function model() {
      var t = Math.max(0, Math.min(1, (st.beta - 0.05) / 0.2)), w = t * t * (3 - 2 * t);
      var hc = 197.327, R0 = 1.2 * Math.pow(st.A, 1 / 3), Mc2 = st.A * 931.494;
      var eps = hc * hc / (2 * st.f * 0.4 * Mc2 * R0 * R0) * 1000;   // keV
      var E2 = Math.pow(st.hw * 1000, 1 - w) * Math.pow(6 * eps, w);
      var R = function (J) { return (1 - w) * J / 2 + w * J * (J + 1) / 6; };
      return { w: w, eps: eps, E2: E2, R: R, r0: 2 + w * (15 - 2), r2: 2 + w * (10 - 2) };
    }
    function kind(r) { return r < 1.9 ? '껍질 꼴(닫힌 껍질 근처)' : r < 2.4 ? '진동 꼴' : r < 3.0 ? '전이 영역(감마 무름 근처)' : '회전 꼴'; }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, m = model();
      ctx.clearRect(0, 0, w, h);
      var G1, G2;
      if (narrow) { G1 = { x: 44, y: 22, w: w - 56, h: h * 0.56 - 30 }; G2 = { x: 44, y: h * 0.56 + 24, w: w - 56, h: h * 0.44 - 58 }; }
      else { G1 = { x: 50, y: 22, w: w * 0.44 - 50, h: h - 52 }; G2 = { x: w * 0.52, y: 22, w: w * 0.48 - 14, h: h - 66 }; }
      // ── 준위 도식(E/E2)
      var RM = 13, Y = function (r) { return G1.y + G1.h - r / RM * G1.h; };
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
      for (var r = 0; r <= 12; r += 2) { ctx.fillText(r + '', G1.x - 6, Y(r) + 4); hl(T.rule, G1.x, Y(r), G1.x + G1.w, Y(r), 0.6); }
      [[2, '진동 2.0'], [10 / 3, '회전 3.33']].forEach(function (q) { ctx.setLineDash([4, 4]); hl(T.figMuted, G1.x, Y(q[0]), G1.x + G1.w, Y(q[0]), 1); ctx.setLineDash([]); ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted; ctx.fillText(q[1], G1.x + G1.w - 2, Y(q[0]) - 4); });
      ctx.save(); ctx.translate(12, G1.y + G1.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('E / E(2⁺)', 0, 0); ctx.restore();
      var b0 = G1.x + G1.w * 0.12, b1 = G1.x + G1.w * 0.48, s0 = G1.x + G1.w * 0.62, s1 = G1.x + G1.w * 0.86;
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figInk;
      ctx.fillText('바닥 띠', (b0 + b1) / 2, G1.y - 6); ctx.fillText('0⁺₂ · 2⁺₂', (s0 + s1) / 2, G1.y - 6);
      [0, 2, 4, 6, 8].forEach(function (J) {
        var rr = m.R(J); if (rr > RM) { arrowUp(T, (b0 + b1) / 2, G1.y + 8, J + '⁺'); return; }
        hl(T.figBlue, b0, Y(rr), b1, Y(rr), 2.6);
        ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.font = '12px ' + T.fontBody; ctx.fillText(J + '⁺', b0 - 4, Y(rr) + 4);
      });
      [[m.r0, '0⁺'], [m.r2, '2⁺']].forEach(function (q, k) {
        if (q[0] > RM) { arrowUp(T, s0 + (s1 - s0) * (0.3 + 0.4 * k), G1.y + 8, q[1]); return; }
        hl(T.figViolet, s0, Y(q[0]), s1, Y(q[0]), 2.2);
        ctx.fillStyle = T.figViolet; ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody; ctx.fillText(q[1], s1 + 3, Y(q[0]) + (k ? -2 : 10));
      });
      // 감마 화살표(바닥 띠)
      for (var J = 8; J >= 2; J -= 2) {
        var ra = m.R(J), rb = m.R(J - 2); if (ra > RM) continue;
        var xa = b0 + (b1 - b0) * (0.2 + 0.15 * (J / 2 - 1));
        arr(T.figBlue, xa, Y(ra) + 2, xa, Y(rb) - 2);
      }
      // 실측 점
      var N = st.nuc ? NUC[st.nuc] : null;
      if (N) {
        var e2 = N.g[0][1];
        N.g.forEach(function (p) { var rr = p[1] / e2; if (rr <= RM) dot(T, b1 + 10, Y(rr), T.figRed); });
        dot(T, b1 + 10, Y(0), T.figRed);
        N.x.forEach(function (p) { dot(T, s0 - 10, Y(p[1] / e2), T.figRed); });
        ctx.fillStyle = T.figRed; ctx.textAlign = 'left'; ctx.font = '600 12px ' + T.fontBody; ctx.fillText('● ' + st.nuc + ' 실측(약)', G1.x + 4, G1.y + 14);
      }
      // ── 스펙트럼
      var lines = [];
      for (J = 2; J <= 8; J += 2) lines.push([m.E2 * (m.R(J) - m.R(J - 2)), 1.15 - 0.15 * J / 2, T.figBlue]);
      if (m.w < 0.98) { lines.push([m.E2 * (m.r0 - 1), 0.45 * (1 - m.w), T.figViolet]); lines.push([m.E2 * (m.r2 - 1), 0.45 * (1 - m.w), T.figViolet]); }
      var emax = 0; lines.forEach(function (q) { emax = Math.max(emax, q[0]); });
      var steps = [250, 500, 1000, 1500, 2500, 4000, 6000], XM = steps.filter(function (s) { return s > emax * 1.08; })[0] || 6000;
      var X = function (e) { return G2.x + e / XM * G2.w; }, YS = function (v) { return G2.y + G2.h - v / 1.6 * G2.h; };
      hl(T.figInk, G2.x, G2.y + G2.h, G2.x + G2.w, G2.y + G2.h, 1.2); hl(T.figInk, G2.x, G2.y, G2.x, G2.y + G2.h, 1.2);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.beginPath();
      var sig = XM / 260;
      for (var i = 0; i <= 600; i++) {
        var e = i / 600 * XM, v = 0.04;
        lines.forEach(function (q) { v += q[1] * Math.exp(-0.5 * Math.pow((e - q[0]) / sig, 2)); });
        if (i) ctx.lineTo(X(e), YS(v)); else ctx.moveTo(X(e), YS(v));
      }
      ctx.stroke();
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (i = 0; i <= 5; i++) { ctx.fillText(Math.round(XM * i / 5) + '', X(XM * i / 5), G2.y + G2.h + 14); hl(T.figInk, X(XM * i / 5), G2.y + G2.h, X(XM * i / 5), G2.y + G2.h + 4, 1); }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('감마선 에너지 (keV)', G2.x + G2.w / 2, G2.y + G2.h + 30);
      ctx.textAlign = 'left'; ctx.fillText('바닥 띠 J → J − 2 (파랑), 삼중항 → 2⁺ (보라)', G2.x + 6, G2.y + 12);
      if (N) N.g.forEach(function (p, k) {
        var eg = p[1] - (k ? N.g[k - 1][1] : 0); if (eg < XM) { ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.moveTo(X(eg), G2.y + G2.h - 2); ctx.lineTo(X(eg) - 5, G2.y + G2.h + 6); ctx.lineTo(X(eg) + 5, G2.y + G2.h + 6); ctx.fill(); }
      });
      var r4 = m.R(4);
      rR.set(r4.toFixed(2)); rN.set(kind(r4)); rE.set(m.E2 < 1000 ? m.E2.toFixed(0) + ' keV' : (m.E2 / 1000).toFixed(2) + ' MeV');
      if (N) rX.set(st.nuc + ' E(2⁺) ' + (N.g[0][1] < 1000 ? N.g[0][1] + ' keV' : (N.g[0][1] / 1000).toFixed(2) + ' MeV') + (N.g.length > 1 ? ', E₄/E₂ ' + (N.g[1][1] / N.g[0][1]).toFixed(2) : ', 4⁺ 자료는 원고에 없음'));
      else rX.set('핵 단추를 눌러 겹쳐 보기');
    }
    function arrowUp(T, x, y, t) { ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('↑ ' + t + ' (위로)', x, y); }
    function arr(c, x1, y1, x2, y2) { if (y2 - y1 < 8) return; hl(c, x1, y1, x2, y2 - 6, 1.3); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 3.5, y2 - 7); ctx.lineTo(x2 + 3.5, y2 - 7); ctx.fill(); }
    function dot(T, x, y, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 4, 0, 2 * Math.PI); ctx.fill(); }
    function hl(c, x1, y1, x2, y2, wd) { ctx.strokeStyle = c; ctx.lineWidth = wd || 1; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
    api.onResize(draw);
    draw();
  },
});
