/* 양자역학 5 각운동량: 회전 연산자 Û = exp(−iβ n̂·Ĵ/ħ) 가 |l, m⟩ 성분을 섞는 모습과 j = 1/2 의 2π 부호 (3D)
   기저 m = j, j−1, …, −j, 사다리 계수는 양수(콘던–쇼틀리). Y_l^m 은 콘던–쇼틀리 부호를 따른다.
   능동 회전: 돌린 상태의 성분 c′ = D(β) c, D_{m′m} = ⟨m′|Û|m⟩. y 축 회전에서 D 는 원고의 d¹(β) 와 같다.
   행렬 지수는 복소 행렬의 테일러 급수 + 제곱 반복(scaling and squaring)으로 계산한다. */
Sims.register('mj-rotation-operator', {
  title: '회전 연산자가 m 성분을 섞는다 — 오비탈 돌리기와 j = 1/2 의 2π 부호',
  caption: 'l 과 처음 상태, 회전축을 고르고 회전각 β 를 끌거나 ‘재생’을 눌러 보자. 왼쪽 입체는 돌린 상태의 각 부분 ψ(θ, φ) 로, 중심에서 표면까지의 거리가 |ψ|, 색이 위상 arg ψ 이다(색 고리 참고). 아래 막대는 돌린 상태를 |l, m′⟩ 로 전개한 확률 |D_{m′m}|² 이고 합은 늘 1 이며, 막대는 같은 l 안에만 있다(회전은 l 을 바꾸지 않는다). z 축 둘레 회전에서는 막대가 그대로이고 위상 색만 돌며, x·y 축 회전에서는 막대가 섞인다. y 축 회전의 l = 1 행렬은 원고의 d¹(β) 와 같다. 오른쪽 아래 원은 처음 상태와의 겹침 ⟨ψ₀|Û|ψ₀⟩ 을 복소 평면의 화살표로 보인 것이다. ‘j = 1/2 보기’에서는 입체 대신 상태의 방향 ⟨σ⟩ 를 화살표로 그렸다. β = 2π 에서 화살표 방향은 처음으로 돌아오지만 겹침은 −1 이고, 4π 에서야 +1 로 돌아온다. ħ = 1 로 두었다.',
  init: function (api) {
    // ── 복소수·행렬
    function C(re, im) { return [re, im || 0]; }
    function cmul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
    function cadd(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
    function zeros(n) { var M = []; for (var i = 0; i < n; i++) { M.push([]); for (var k = 0; k < n; k++) M[i].push(C(0, 0)); } return M; }
    function eye(n) { var M = zeros(n); for (var i = 0; i < n; i++) M[i][i] = C(1, 0); return M; }
    function mmul(A, B) {
      var n = A.length, M = zeros(n);
      for (var i = 0; i < n; i++) for (var k = 0; k < n; k++) { var s = C(0, 0); for (var l = 0; l < n; l++) s = cadd(s, cmul(A[i][l], B[l][k])); M[i][k] = s; }
      return M;
    }
    function mscale(A, z) { return A.map(function (r) { return r.map(function (x) { return cmul(x, z); }); }); }
    function madd(A, B) { return A.map(function (r, i) { return r.map(function (x, k) { return cadd(x, B[i][k]); }); }); }
    function mvec(A, v) { return A.map(function (r) { var s = C(0, 0); r.forEach(function (x, k) { s = cadd(s, cmul(x, v[k])); }); return s; }); }
    function expm(A) {
      var nrm = 0; A.forEach(function (r) { r.forEach(function (x) { nrm = Math.max(nrm, Math.hypot(x[0], x[1])); }); });
      var sq = Math.max(0, Math.ceil(Math.log2(nrm * A.length + 1e-12)) + 4), B = mscale(A, C(Math.pow(2, -sq), 0));
      var E = eye(A.length), T = eye(A.length);
      for (var k = 1; k <= 18; k++) { T = mscale(mmul(T, B), C(1 / k, 0)); E = madd(E, T); }
      for (var s = 0; s < sq; s++) E = mmul(E, E);
      return E;
    }
    // 각운동량 행렬(기저 m = j … −j)
    function Jmats(j) {
      var n = Math.round(2 * j + 1), Jp = zeros(n), Jz = zeros(n);
      for (var i = 0; i < n; i++) {
        var m = j - i; Jz[i][i] = C(m, 0);
        if (i > 0) Jp[i - 1][i] = C(Math.sqrt(j * (j + 1) - m * (m + 1)), 0);   // ⟨m+1|J₊|m⟩
      }
      var Jx = zeros(n), Jy = zeros(n);
      for (var a = 0; a < n; a++) for (var b = 0; b < n; b++) {
        var p = Jp[a][b][0], pt = Jp[b][a][0];   // J₋ = J₊ᵀ (실수)
        Jx[a][b] = C((p + pt) / 2, 0);
        Jy[a][b] = C(0, -(p - pt) / 2);           // (J₊ − J₋)/(2i)
      }
      return { x: Jx, y: Jy, z: Jz, n: n };
    }
    // 구면 조화 함수(콘던–쇼틀리)
    var SQ = Math.sqrt, PI = Math.PI;
    function Ylm(l, m, th, ph) {
      var c = Math.cos(th), s = Math.sin(th), N, f;
      if (l === 1) { if (m === 0) return C(SQ(3 / (4 * PI)) * c, 0); N = -m * SQ(3 / (8 * PI)) * s; }
      else {
        if (m === 0) return C(SQ(5 / (16 * PI)) * (3 * c * c - 1), 0);
        if (Math.abs(m) === 1) N = -m * SQ(15 / (8 * PI)) * s * c;
        else N = 0.25 * SQ(15 / (2 * PI)) * s * s;
      }
      f = m * ph; return C(N * Math.cos(f), N * Math.sin(f));
    }
    var r2 = 1 / Math.SQRT2;
    // 처음 상태: 이름과 성분(기저 m = l … −l)
    var STATES = {
      1: [['Y₁¹', [C(1), C(0), C(0)]], ['Y₁⁰ (p_z)', [C(0), C(1), C(0)]], ['Y₁⁻¹', [C(0), C(0), C(1)]],
        ['p_x', [C(-r2), C(0), C(r2)]], ['p_y', [C(0, r2), C(0), C(0, r2)]]],
      2: [['Y₂²', [C(1), C(0), C(0), C(0), C(0)]], ['Y₂¹', [C(0), C(1), C(0), C(0), C(0)]], ['Y₂⁰ (d_z²)', [C(0), C(0), C(1), C(0), C(0)]],
        ['Y₂⁻¹', [C(0), C(0), C(0), C(1), C(0)]], ['Y₂⁻²', [C(0), C(0), C(0), C(0), C(1)]],
        ['d_xz', [C(0), C(-r2), C(0), C(r2), C(0)]], ['d_yz', [C(0), C(0, r2), C(0), C(0, r2), C(0)]],
        ['d_xy', [C(0, -r2), C(0), C(0), C(0), C(0, r2)]], ['d_x²−y²', [C(r2), C(0), C(0), C(0), C(r2)]]],
      0.5: [['|↑⟩ = |½, ½⟩', [C(1), C(0)]], ['|↓⟩ = |½, −½⟩', [C(0), C(1)]]],
    };
    var st = { j: 1, si: 1, axis: 'y', nth: 45, nph: 0, beta: 0, playing: false };
    var Jm = null, c0 = null, c = null, U = null;
    function axisVec() {
      if (st.axis === 'x') return [1, 0, 0];
      if (st.axis === 'y') return [0, 1, 0];
      if (st.axis === 'z') return [0, 0, 1];
      var t = st.nth * PI / 180, p = st.nph * PI / 180;
      return [Math.sin(t) * Math.cos(p), Math.sin(t) * Math.sin(p), Math.cos(t)];
    }
    function update() {
      Jm = Jmats(st.j);
      var list = STATES[st.j]; if (st.si >= list.length) st.si = 0;
      c0 = list[st.si][1];
      var n = axisVec(), b = st.beta * PI / 180;
      var G = madd(madd(mscale(Jm.x, C(n[0], 0)), mscale(Jm.y, C(n[1], 0))), mscale(Jm.z, C(n[2], 0)));
      U = expm(mscale(G, C(0, -b)));
      c = mvec(U, c0);
      readouts();
      S.redraw(); draw2d();
    }
    function psi(th, ph) {
      var s = C(0, 0), l = st.j;
      for (var i = 0; i < c.length; i++) s = cadd(s, cmul(c[i], Ylm(l, l - i, th, ph)));
      return s;
    }
    function overlap() { var s = C(0, 0); for (var i = 0; i < c.length; i++) s = cadd(s, cmul([c0[i][0], -c0[i][1]], c[i])); return s; }
    function spinVec() {   // j = 1/2: ⟨σ⟩ = 2⟨J⟩
      var a = c[0], b = c[1], ab = cmul([a[0], -a[1]], b);
      return [2 * ab[0], 2 * ab[1], (a[0] * a[0] + a[1] * a[1]) - (b[0] * b[0] + b[1] * b[1])];
    }
    function fmtm(m) { var s = m < 0 ? '−' : (m > 0 ? '+' : ''), a = Math.abs(m); return s + (Math.abs(a - Math.round(a)) < 1e-9 ? Math.round(a) : '½'); }

    var rB = api.readout('β '), rLz = api.readout('⟨J_z⟩ '), rSum = api.readout('확률의 합 '), rOv = api.readout('⟨ψ₀|Û|ψ₀⟩ ');
    function readouts() {
      var lz = 0, sum = 0;
      c.forEach(function (x, i) { var p = x[0] * x[0] + x[1] * x[1]; sum += p; lz += p * (st.j - i); });
      var o = overlap();
      rB.set(st.beta.toFixed(0) + '° (' + (st.beta / 180).toFixed(2) + 'π)');
      rLz.set((Math.abs(lz) < 5e-4 ? '0.000' : lz.toFixed(3).replace('-', '−')) + ' ħ');
      rSum.set(sum.toFixed(4));
      rOv.set((Math.abs(o[0]) < 5e-4 ? '0.000' : o[0].toFixed(3).replace('-', '−')) + (o[1] >= 0 ? ' + ' : ' − ') + Math.abs(o[1]).toFixed(3) + 'i');
    }
    function hsl(h, s, l) {
      var a = s * Math.min(l, 1 - l), f = function (n) { var k = (n + h / 30) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
      return [255 * f(0), 255 * f(8), 255 * f(4)];
    }
    function phaseCol(ang, k, dark) {   // ang: 0~2π, 0 → 빨강, π → 파랑 쪽
      var d = ang * 180 / PI, h = d <= 180 ? d / 180 * 220 : 220 + (d - 180) / 180 * 140;
      var rgb = hsl(h % 360, 0.75, dark ? 0.55 : 0.5);
      return 'rgb(' + rgb.map(function (v) { return Math.round(Math.min(255, v * k)); }).join(',') + ')';
    }
    function P(x, y, z) { return [x, z, -y]; }
    var NT = 22, NP = 36;
    var S = api.scene3d({
      yaw: 0.6, pitch: 0.35, dist: 10, scale: 0.15,
      label: '돌린 상태의 각 부분 파동 함수(크기와 위상) 또는 j = 1/2 상태의 방향',
      aspect: function (w) { return w < 560 ? 0.95 : 0.55; },
      draw: function (g, T, S) {
        if (!c) return;   // 첫 그리기는 update() 전에 불린다
        var ax = 2.6;
        [[[ax, 0, 0], 'x'], [[0, ax, 0], 'y'], [[0, 0, ax], 'z']].forEach(function (a) {
          var e = P(a[0][0], a[0][1], a[0][2]);
          g.line([0, 0, 0], e, T.figMuted, { width: 1.1 });
          g.arrow([e[0] * 0.92, e[1] * 0.92, e[2] * 0.92], e, T.figMuted, { width: 1.1, head: 8 });
          g.text([e[0] * 1.08, e[1] * 1.08, e[2] * 1.08], a[1], { color: T.figMuted, size: 13 });
        });
        var n = axisVec(), ne = P(n[0] * 2.9, n[1] * 2.9, n[2] * 2.9);
        g.line(P(-n[0] * 2.9, -n[1] * 2.9, -n[2] * 2.9), ne, T.figGreen, { width: 2, dash: [6, 4] });
        g.arrow([ne[0] * 0.9, ne[1] * 0.9, ne[2] * 0.9], ne, T.figGreen, { width: 2, head: 10 });
        g.text([ne[0] * 1.08, ne[1] * 1.08 + 0.12, ne[2] * 1.08], '회전축 n̂', { color: T.figGreen, size: 13, bold: true });
        if (st.j === 0.5) {
          var v = spinVec(), tip = P(v[0] * 2.2, v[1] * 2.2, v[2] * 2.2);
          g.sphere([0, 0, 0], 2.2, T.figSoftBlue, { alpha: 0.12, flat: true });
          g.arrow([0, 0, 0], tip, T.figRed, { width: 3.2, head: 13 });
          g.text([tip[0] * 1.12, tip[1] * 1.12, tip[2] * 1.12], '⟨σ⟩', { color: T.figRed, size: 14, bold: true });
          return;
        }
        var grid = [], vmax = 0, i, k;
        for (i = 0; i <= NT; i++) {
          var row = [], th = PI * i / NT;
          for (k = 0; k <= NP; k++) { var ph = 2 * PI * k / NP, v2 = psi(th, ph), r = Math.hypot(v2[0], v2[1]); vmax = Math.max(vmax, r); row.push({ th: th, ph: ph, r: r }); }
          grid.push(row);
        }
        var R = 2.1 / (st.j === 1 ? 0.4886 : 0.6308);   // l 마다 |Y_l^0| 의 최댓값으로 고정(크기 비교용)
        function pt(q) { var r = q.r * R; return P(r * Math.sin(q.th) * Math.cos(q.ph), r * Math.sin(q.th) * Math.sin(q.ph), r * Math.cos(q.th)); }
        var cy = Math.cos(S.yaw), sy = Math.sin(S.yaw), cp = Math.cos(S.pitch), sp = Math.sin(S.pitch);
        for (i = 0; i < NT; i++) for (k = 0; k < NP; k++) {
          var a = grid[i][k], b = grid[i + 1][k], d = grid[i + 1][k + 1], e2 = grid[i][k + 1];
          if (Math.max(a.r, b.r, d.r, e2.r) < vmax * 0.02) continue;
          var q = [pt(a), pt(b), pt(d), pt(e2)];
          var u1 = [q[2][0] - q[0][0], q[2][1] - q[0][1], q[2][2] - q[0][2]], u2 = [q[3][0] - q[1][0], q[3][1] - q[1][1], q[3][2] - q[1][2]];
          var nn = [u1[1] * u2[2] - u1[2] * u2[1], u1[2] * u2[0] - u1[0] * u2[2], u1[0] * u2[1] - u1[1] * u2[0]], nl = Math.hypot(nn[0], nn[1], nn[2]);
          var lam = nl < 1e-12 ? 0.5 : Math.abs((nn[1] * sp + (-nn[0] * sy + nn[2] * cy) * cp) / nl);
          var vc = psi((a.th + d.th) / 2, (a.ph + d.ph) / 2), ang = Math.atan2(vc[1], vc[0]); if (ang < 0) ang += 2 * PI;
          g.poly(q, phaseCol(ang, 0.55 + 0.5 * lam, T.dark), { alpha: 1 });
        }
      },
    });

    // ── 2D: 막대그래프 + 겹침 원 + 위상 색 고리
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.72 : 0.3; }, label: '|l, m′⟩ 성분의 확률 막대와 처음 상태와의 겹침' });
    var ctx = cv.ctx;
    function draw2d() {
      var T = api.tokens(), W = cv.w, H = cv.h;
      ctx.clearRect(0, 0, W, H);
      var narrow = W < 560, bw = narrow ? W : W * 0.62;
      var L = 40, Rr = bw - 10, Tp = 30, B = narrow ? H * 0.52 : H - 30;
      ctx.font = '600 13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText('돌린 상태의 성분 확률 |⟨' + (st.j === 0.5 ? '½' : st.j) + ', m′|Û|ψ₀⟩|²', L - 30, 18);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      [0, 0.5, 1].forEach(function (v) { var y = B - v * (B - Tp); ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(Rr, y); ctx.stroke(); ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillText(v.toFixed(1), L - 6, y + 4); });
      var n = c.length, slot = (Rr - L) / n;
      c.forEach(function (x, i) {
        var p = x[0] * x[0] + x[1] * x[1], xc = L + slot * (i + 0.5), h = p * (B - Tp);
        ctx.fillStyle = T.figViolet; ctx.globalAlpha = 0.75; ctx.fillRect(xc - slot * 0.3, B - h, slot * 0.6, h); ctx.globalAlpha = 1;
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText(p.toFixed(3), xc, B - h - 5);
        ctx.font = '13px ' + T.fontBody; ctx.fillText("m′ = " + fmtm(st.j - i), xc, B + 16);
      });
      // 겹침 원
      var ox, oy, rad;
      if (narrow) { rad = Math.min(H * 0.16, 52); ox = W * 0.3; oy = H * 0.52 + 40 + rad; }
      else { rad = Math.min(H * 0.3, 60); ox = bw + (W - bw) * 0.38; oy = H * 0.5 + 8; }
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(ox, oy, rad, 0, 2 * PI); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox - rad - 6, oy); ctx.lineTo(ox + rad + 6, oy); ctx.moveTo(ox, oy - rad - 6); ctx.lineTo(ox, oy + rad + 6); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('+1', ox + rad + 4, oy - 4); ctx.textAlign = 'right'; ctx.fillText('−1', ox - rad - 4, oy - 4);
      var o = overlap(), tx = ox + o[0] * rad, ty = oy - o[1] * rad;
      ctx.strokeStyle = T.figRed; ctx.fillStyle = T.figRed; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.beginPath(); ctx.arc(tx, ty, 4.5, 0, 2 * PI); ctx.fill();
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('겹침 ⟨ψ₀|Û|ψ₀⟩', ox, oy - rad - 12);
      // 위상 색 고리
      if (st.j !== 0.5) {
        var gx = narrow ? W * 0.75 : W - 40, gy = oy, gr = narrow ? 30 : 26;
        for (var a = 0; a < 360; a += 6) {
          ctx.strokeStyle = phaseCol(a * PI / 180, 1, T.dark); ctx.lineWidth = 9;
          ctx.beginPath(); ctx.arc(gx, gy, gr, -(a + 7) * PI / 180, -a * PI / 180); ctx.stroke();
        }
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('위상', gx, gy + 4); ctx.textAlign = 'left'; ctx.fillText('0', gx + gr + 7, gy + 4);
        ctx.textAlign = 'right'; ctx.fillText('π', gx - gr - 7, gy + 4);
      }
    }
    api.onResize(draw2d);

    // ── 조작부
    var gJ = api.group();
    var lb = [[1, 'l = 1'], [2, 'l = 2'], [0.5, 'j = 1/2 보기']].map(function (v) {
      return api.button(v[1], function () {
        st.j = v[0]; st.si = v[0] === 1 ? 1 : 0;
        lb.forEach(function (b, i) { b.setAttribute('aria-pressed', [1, 2, 0.5][i] === v[0] ? 'true' : 'false'); });
        sSel.input.max = STATES[st.j].length - 1; sSel.set(st.si);
      }, { toggle: true, pressed: v[0] === 1, parent: gJ });
    });
    var sSel = api.slider({ id: 'mj-rop-state', label: '처음 상태', min: 0, max: STATES[1].length - 1, step: 1, value: st.si,
      format: function (v) { var L = STATES[st.j]; return L[Math.min(v, L.length - 1)][0]; }, onInput: function (v) { st.si = v; update(); } });
    var gA = api.group();
    var axb = [['x', 'x 축'], ['y', 'y 축'], ['z', 'z 축'], ['n', '기울인 축']].map(function (v) {
      return api.button('회전축: ' + v[1], function () {
        st.axis = v[0]; axb.forEach(function (b, i) { b.setAttribute('aria-pressed', ['x', 'y', 'z', 'n'][i] === v[0] ? 'true' : 'false'); }); update();
      }, { toggle: true, pressed: v[0] === st.axis, parent: gA });
    });
    api.slider({ id: 'mj-rop-nth', label: '기울인 축의 극각', min: 0, max: 180, step: 5, value: st.nth, format: function (v) { return v + '°'; },
      onInput: function (v) { st.nth = v; if (st.axis === 'n') update(); } });
    api.slider({ id: 'mj-rop-nph', label: '기울인 축의 방위각', min: 0, max: 355, step: 5, value: st.nph, format: function (v) { return v + '°'; },
      onInput: function (v) { st.nph = v; if (st.axis === 'n') update(); } });
    var bSl = api.slider({ id: 'mj-rop-beta', label: '회전각 β', min: 0, max: 720, step: 1, value: 0, format: function (v) { return v + '° (' + (v / 180).toFixed(2) + 'π)'; },
      onInput: function (v) { st.beta = v; update(); } });
    var gP = api.group();
    var playBtn = api.button('재생', function () {
      st.playing = !st.playing; playBtn.setAttribute('aria-pressed', st.playing ? 'true' : 'false');
      if (st.playing && st.beta >= 720) bSl.set(0);
    }, { toggle: true, parent: gP });
    [[0, '0'], [360, '2π'], [720, '4π']].forEach(function (v) { api.button('β = ' + v[1], function () { st.playing = false; playBtn.setAttribute('aria-pressed', 'false'); bSl.set(v[0]); }, { parent: gP }); });
    var acc = 0;
    S.onFrame(function (dt) {
      if (!st.playing) return;
      acc += dt * 60;   // 초당 60°
      if (acc >= 1) { var nb = Math.min(720, st.beta + Math.floor(acc)); acc -= Math.floor(acc); bSl.set(nb); if (nb >= 720) { st.playing = false; playBtn.setAttribute('aria-pressed', 'false'); } }
    });
    update();
  },
});
