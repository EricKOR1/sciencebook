/* 광학 2 빛의 파동성과 편광: 파장판·포켈스 셀의 위상 지연 — 판 속 깊이별 편광 자취(3D·정면), 검광자 뒤 투과율 곡선, 세 파장 간섭색 */
Sims.register('mj-waveplate-retarder', {
  title: '복굴절 판 속에서 쌓이는 위상 지연',
  caption: '두께 모드에서는 광축이 판 면과 나란한 석영판(Δn = 0.0091, 파장 의존 무시)의 두께 d 와 파장을, 전압 모드에서는 세로형 KDP 포켈스 셀(546 nm 에서 반파장 전압 V_π = 7.5 kV)의 전압 V 를 바꾼다. '
    + '위 3D 창은 +z 로 가는 빛이 판을 지나는 동안 여러 깊이에서 한 점의 전기장 끝이 그리는 자취이고, 가운데 줄은 같은 자취를 광원을 바라보는 시점(x 오른쪽, y 위)에서 본 것이다(E(t) 를 계산해 화살표로 회전 방향을 표시, 시계 = 오른쪽). '
    + '판 속 깊이 f·d 에서의 상태는 빠른 축 θ, 위상 지연 fΓ 인 판을 지난 존스 벡터이다. 아래 그래프는 검광자(입력 편광과 직교 또는 평행) 뒤 투과율: 직교일 때 T = sin²(Γ/2)·sin²2(θ − α). '
    + '백색광을 고르면 450·550·650 nm 세 파장의 투과율로 만든 근사 간섭색(견본 띠는 두께 0~70 μm)을 보여 준다. 반사·흡수는 무시했다.',
  init: function (api) {
    var D2R = Math.PI / 180, DN = 0.0091, VPI = 7.5;
    var st = { mode: 'd', d: 20, lam: 550, white: false, V: 3, alpha: 0, th: 45, cross: true };
    function gamma(lam) { return st.mode === 'd' ? 2 * Math.PI * DN * st.d * 1e-6 / (lam * 1e-9) : Math.PI * st.V / VPI; }
    function lam0() { return st.mode === 'd' ? st.lam : 546; }
    // 존스: 방위 θ, 위상 지연 G 인 판 = R(−θ) diag(1, e^{iG}) R(θ) 를 (cos α, sin α) 에 작용
    function jones(G) {
      var a = st.alpha * D2R, t = st.th * D2R, c = Math.cos(t), s = Math.sin(t);
      var u = Math.cos(a) * c + Math.sin(a) * s, v = -Math.cos(a) * s + Math.sin(a) * c;   // 판 축 성분
      var vr = v * Math.cos(G), vi = v * Math.sin(G);
      return [[u * c - vr * s, -vi * s], [u * s + vr * c, vi * c]];   // [[Ex re, im], [Ey re, im]]
    }
    function stokes(J) { var x = J[0], y = J[1]; return [x[0] * x[0] + x[1] * x[1] + y[0] * y[0] + y[1] * y[1], x[0] * x[0] + x[1] * x[1] - y[0] * y[0] - y[1] * y[1], 2 * (x[0] * y[0] + x[1] * y[1]), -2 * (x[0] * y[1] - x[1] * y[0])]; }
    function trans(G) { var J = jones(G), a = st.alpha * D2R, ax = st.cross ? [-Math.sin(a), Math.cos(a)] : [Math.cos(a), Math.sin(a)]; var re = ax[0] * J[0][0] + ax[1] * J[1][0], im = ax[0] * J[0][1] + ax[1] * J[1][1]; return re * re + im * im; }
    (function () {   // 자체 점검: 직교 투과율 공식, 빠른 축 0 사분파장판에 +45° → 왼쪽(S₃ = −1)
      var o = { a: st.alpha, t: st.th }; st.alpha = 0; st.th = 30;
      var G = 1.234, T1 = trans(G), T2 = Math.pow(Math.sin(G / 2), 2) * Math.pow(Math.sin(2 * 30 * D2R), 2);
      st.alpha = 45; st.th = 0; var S = stokes(jones(Math.PI / 2));
      st.alpha = o.a; st.th = o.t;
      if (Math.abs(T1 - T2) > 1e-12 || Math.abs(S[3] + 1) > 1e-12) throw new Error('mj-waveplate-retarder: 계산 점검 실패');
    })();
    function fs(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    function stateName(S) {
      var psi = 0.5 * Math.atan2(S[2], S[1]) / D2R, c = 0.5 * Math.asin(Math.max(-1, Math.min(1, S[3] / S[0]))) / D2R;
      if (Math.abs(c) < 0.3) return '선편광 ψ = ' + fs(psi, 1) + '°';
      if (Math.abs(c) > 44.7) return c > 0 ? '오른쪽 원편광' : '왼쪽 원편광';
      return (c > 0 ? '오른쪽' : '왼쪽') + ' 타원 (ψ = ' + fs(psi, 1) + '°, χ = ' + fs(c, 1) + '°)';
    }
    function loop(J, n) { var p = []; for (var k = 0; k <= n; k++) { var t = 2 * Math.PI * k / n, c = Math.cos(t), s = Math.sin(t); p.push([J[0][0] * c + J[0][1] * s, J[1][0] * c + J[1][1] * s]); } return p; }   // Re[J e^{−iωt}]
    function isLin(J) { return Math.abs(stokes(J)[3]) < 0.01; }
    var FR = [0, 0.25, 0.5, 0.75, 1];

    // ── 3D: 물리 (x, y, z) → 장면 (−z?): z → 장면 x, y → 장면 y, x → 장면 −z (오른손 좌표 유지)
    function P3(x, y, z) { return [z, y, -x]; }
    var S3 = api.scene3d({
      yaw: -0.75, pitch: 0.28, dist: 12, scale: 0.15,
      aspect: function (w) { return w < 560 ? 0.8 : 0.42; },
      label: '복굴절 판 속 여러 깊이에서 전기장 끝의 자취',
      draw: function (g, T) {
        var G = gamma(lam0()), zs = [-1.6, -1.6, -0.8, 0, 0.8, 1.6], L = 0.85;
        g.line(P3(0, 0, -3.6), P3(0, 0, 3.8), T.figMuted, { width: 1, dash: [4, 3] });
        g.arrow(P3(0, 0, 3.4), P3(0, 0, 3.9), T.figMuted, { width: 1.2, head: 7 });
        g.text(P3(0, 0, 4.1), 'z', { color: T.figMuted, size: 13 });
        var b = 1.15;
        g.poly([P3(-b, -b, -1.6), P3(b, -b, -1.6), P3(b, b, -1.6), P3(-b, b, -1.6)], T.figSoftTeal, { alpha: 0.35, stroke: T.figTeal });
        g.poly([P3(-b, -b, 1.6), P3(b, -b, 1.6), P3(b, b, 1.6), P3(-b, b, 1.6)], T.figSoftTeal, { alpha: 0.35, stroke: T.figTeal });
        [[-b, -b], [b, -b], [b, b], [-b, b]].forEach(function (c) { g.line(P3(c[0], c[1], -1.6), P3(c[0], c[1], 1.6), T.figTeal, { width: 1, alpha: 0.6 }); });
        var t = st.th * D2R;
        g.arrow(P3(-b * Math.cos(t), -b * Math.sin(t), -1.6), P3(b * Math.cos(t), b * Math.sin(t), -1.6), T.figTeal, { width: 2, head: 8 });
        g.text(P3(1.25 * b * Math.cos(t), 1.25 * b * Math.sin(t), -1.6), '빠른 축', { color: T.figTeal, size: 12 });
        g.text(P3(0, b + 0.3, 1.6), st.mode === 'd' ? '석영판' : 'KDP (포켈스 셀)', { color: T.figTeal, size: 12 });
        var items = [[-3.0, 0]].concat(FR.map(function (f, i) { return [-1.6 + 3.2 * f, f]; }));
        items.push([3.1, 1]);
        items.forEach(function (it, i) {
          var J = jones(G * it[1]), p = loop(J, 48);
          var col = i === 0 ? T.figInk : i === items.length - 1 ? T.figViolet : T.figBlue;
          g.circle(P3(0, 0, it[0]), L, P3(0, 0, 1), T.figLine, { width: 0.6, dash: [2, 3] });
          g.path(p.map(function (q) { return P3(L * q[0], L * q[1], it[0]); }), col, { width: 2.2 });
          if (!isLin(J)) g.arrow(P3(L * p[6][0], L * p[6][1], it[0]), P3(L * p[10][0], L * p[10][1], it[0]), col, { width: 2.2, head: 8 });
        });
        g.text(P3(0, -1.25, -3.0), '입사', { color: T.figInk, size: 12 });
        g.text(P3(0, -1.25, 3.1), '판 뒤', { color: T.figViolet, size: 12 });
      },
    });

    // ── 2D: 정면 자취 줄, 투과율 곡선, 간섭색 띠
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.5; }, label: '정면에서 본 편광 자취와 투과율 곡선' });
    var ctx = cv.ctx;
    function rgbOf() {
      var a = st.alpha, out = [650, 550, 450].map(function (l) { return Math.pow(Math.max(0, Math.min(1, trans(gamma(l)))), 1 / 2.2) * 255; });
      return 'rgb(' + out.map(Math.round).join(',') + ')';
    }
    function draw2d() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var G = gamma(lam0());
      // 정면 줄
      var labs = ['입사', '1/4 깊이', '1/2 깊이', '3/4 깊이', '판 뒤'], n = labs.length, cw = w / n, r = Math.min(cw * 0.32, narrow ? 30 : 34), cy = r + 22;
      ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText('광원을 바라보는 시점 (x 오른쪽, y 위) · 시계 방향 = 오른쪽', 4, 13);
      labs.forEach(function (lb, i) {
        var f = [0, 0.25, 0.5, 0.75, 1][i], J = jones(G * f), p = loop(J, 72), cx = cw * (i + 0.5);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - r - 4, cy); ctx.lineTo(cx + r + 4, cy); ctx.moveTo(cx, cy - r - 4); ctx.lineTo(cx, cy + r + 4); ctx.stroke();
        var col = i === n - 1 ? T.figViolet : T.figBlue;
        ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
        p.forEach(function (q, j) { var X = cx + r * q[0], Y = cy - r * q[1]; if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.stroke();
        if (!isLin(J)) [6, 42].forEach(function (k) { head(cx + r * p[k + 3][0], cy - r * p[k + 3][1], Math.atan2(-(p[k + 3][1] - p[k][1]), p[k + 3][0] - p[k][0]), col); });
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText(lb, cx, cy + r + 15);
      });
      function head(x, y, a, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + 7 * Math.cos(a), y + 7 * Math.sin(a)); ctx.lineTo(x - 5 * Math.cos(a) - 4.5 * Math.sin(a), y - 5 * Math.sin(a) + 4.5 * Math.cos(a)); ctx.lineTo(x - 5 * Math.cos(a) + 4.5 * Math.sin(a), y - 5 * Math.sin(a) - 4.5 * Math.cos(a)); ctx.fill(); }
      // 투과율 곡선
      var top = cy + r + 34, gx, gy, gw, gh;
      if (narrow) { gx = 40; gy = top + 14; gw = w - 56; gh = (h - top) * 0.5 - 40; } else { gx = 44; gy = top + 14; gw = w * 0.58 - 60; gh = h - top - 50; }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText('1', gx - 4, gy); ctx.fillText('0', gx - 4, gy + gh);
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ['0', 'π', '2π', '3π', '4π'].forEach(function (s, i) { var X = gx + gw * i / 4; ctx.fillText(s, X, gy + gh + 3); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(X, gy); ctx.lineTo(X, gy + gh); ctx.stroke(); ctx.setLineDash([]); });
      ctx.fillStyle = T.figInk; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.font = '600 12px ' + T.fontBody;
      ctx.fillText((st.cross ? '직교' : '평행') + ' 검광자 뒤 투과율 T (가로축 Γ)', gx, gy - 4);
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath();
      for (var k = 0; k <= 240; k++) { var Gk = 4 * Math.PI * k / 240, X = gx + gw * k / 240, Y = gy + gh * (1 - trans(Gk)); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.stroke();
      var pts = st.mode === 'd' && st.white ? [[450, '#3a6df0'], [550, '#2a9d4b'], [650, '#d8453b']] : [[lam0(), T.figInk]];
      pts.forEach(function (pp) {
        var Gp = gamma(pp[0]), Gc = Gp % (4 * Math.PI), X = gx + gw * Gc / (4 * Math.PI), Y = gy + gh * (1 - trans(Gp));
        ctx.fillStyle = pp[1]; ctx.beginPath(); ctx.arc(X, Y, 5, 0, 2 * Math.PI); ctx.fill();
      });
      if (gamma(lam0()) > 4 * Math.PI) { ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.fillText('(Γ > 4π: 4π 를 뺀 자리에 표시)', gx + 4, gy + 12); }
      // 간섭색
      var bx, by, bw, bh;
      if (narrow) { bx = 40; by = gy + gh + 46; bw = w - 56; } else { bx = w * 0.58 + 20; by = gy + 6; bw = w * 0.42 - 36; }
      bh = 26;
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      if (st.mode === 'd') {
        ctx.fillText('간섭색 견본 (석영, 두께 0~70 μm, 근사)', bx, by - 6);
        var save = st.d;
        for (var i = 0; i < 140; i++) { st.d = 70 * (i + 0.5) / 140; ctx.fillStyle = rgbOf(); ctx.fillRect(bx + bw * i / 140, by, bw / 140 + 0.6, bh); }
        st.d = save;
        ctx.strokeStyle = T.figInk; ctx.strokeRect(bx, by, bw, bh);
        var mx = bx + bw * st.d / 70; ctx.beginPath(); ctx.moveTo(mx, by - 3); ctx.lineTo(mx, by + bh + 3); ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1;
        ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.fillText('0', bx, by + bh + 13); ctx.textAlign = 'right'; ctx.fillText('70 μm', bx + bw, by + bh + 13);
        ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody;
        ctx.fillText('지금의 백색광 색', bx, by + bh + 36);
        ctx.fillStyle = rgbOf(); ctx.fillRect(bx, by + bh + 44, 60, 30); ctx.strokeStyle = T.figInk; ctx.strokeRect(bx, by + bh + 44, 60, 30);
      } else {
        ctx.fillText('포켈스 셀: Γ = πV/V_π', bx, by + 8);
        ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
        ctx.fillText('V_π = λ₀/(2n_o³r₆₃) = 7.5 kV (546 nm)', bx, by + 26);
        ctx.fillText('직교·θ − α = 45° 이면 T = sin²(πV/2V_π)', bx, by + 42);
      }
    }
    api.onResize(draw2d);

    var rG = api.readout('위상 지연 Γ: '), rS = api.readout('판 뒤 상태: '), rT = api.readout('투과율: '), rX = api.readout('');
    function update() {
      var G = gamma(lam0()), S = stokes(jones(G));
      rG.set((G / D2R).toFixed(1) + '° (' + (G / (2 * Math.PI)).toFixed(3) + ' 파장)');
      rS.set(stateName(S));
      rT.set((st.cross ? '직교 ' : '평행 ') + trans(G).toFixed(3));
      rX.set(st.mode === 'd' ? '석영 반파장 두께 λ₀/2Δn = ' + (lam0() / (2 * DN) / 1000).toFixed(1) + ' μm' : '반파장 전압 V_π = 7.5 kV');
      S3.redraw(); draw2d();
    }
    var gM = api.group();
    var bD = api.button('두께 모드 (석영)', function () { st.mode = 'd'; setM(); }, { toggle: true, pressed: true, parent: gM });
    var bV = api.button('전압 모드 (포켈스 셀)', function () { st.mode = 'V'; setM(); }, { toggle: true, parent: gM });
    function setM() { bD.setAttribute('aria-pressed', st.mode === 'd' ? 'true' : 'false'); bV.setAttribute('aria-pressed', st.mode === 'V' ? 'true' : 'false'); update(); }
    api.slider({ id: 'mj-waveplate-retarder-d', label: '두께 d (두께 모드)', min: 0, max: 70, step: 0.1, value: st.d, format: function (v) { return v.toFixed(1) + ' μm'; }, onInput: function (v) { st.d = v; if (st.mode !== 'd') { st.mode = 'd'; setM(); } else update(); } });
    api.slider({ id: 'mj-waveplate-retarder-v', label: '전압 V (전압 모드, 0~2V_π)', min: 0, max: 15, step: 0.05, value: st.V, format: function (v) { return v.toFixed(2) + ' kV'; }, onInput: function (v) { st.V = v; if (st.mode !== 'V') { st.mode = 'V'; setM(); } else update(); } });
    var gL = api.group();
    var lb = [[450, '450 nm'], [550, '550 nm'], [650, '650 nm'], [0, '백색광']].map(function (m) {
      return api.button(m[1], function () { if (m[0]) { st.lam = m[0]; st.white = false; } else { st.lam = 550; st.white = true; } lb.forEach(function (b, j) { b.setAttribute('aria-pressed', (m[0] ? st.lam === [450, 550, 650][j] && !st.white : j === 3) ? 'true' : 'false'); }); update(); }, { toggle: true, pressed: m[0] === 550, parent: gL });
    });
    api.slider({ id: 'mj-waveplate-retarder-a', label: '입사 편광 방위 α', min: -90, max: 90, step: 0.5, value: st.alpha, format: function (v) { return fs(v, 1) + '°'; }, onInput: function (v) { st.alpha = v; update(); } });
    api.slider({ id: 'mj-waveplate-retarder-th', label: '빠른 축 θ', min: -90, max: 90, step: 0.5, value: st.th, format: function (v) { return fs(v, 1) + '°'; }, onInput: function (v) { st.th = v; update(); } });
    var gA = api.group();
    var bC = api.button('검광자 직교', function () { st.cross = true; bC.setAttribute('aria-pressed', 'true'); bP.setAttribute('aria-pressed', 'false'); update(); }, { toggle: true, pressed: true, parent: gA });
    var bP = api.button('검광자 평행', function () { st.cross = false; bP.setAttribute('aria-pressed', 'true'); bC.setAttribute('aria-pressed', 'false'); update(); }, { toggle: true, parent: gA });
    update();
  },
});
