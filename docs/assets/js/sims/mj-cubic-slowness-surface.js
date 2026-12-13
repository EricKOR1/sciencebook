/* 입방 결정의 탄성파 느림 면 — 크리스토펠 행렬 Γ_ik = C_ijkl n_j n_l 의 고유값(ρv²)과 고유 벡터(편광)를
   (001) 면과 (1−10) 면 안의 모든 방향에서 계산해 1/v 를 극좌표로 그린다. 고체물리학 2 「결정 결합과 탄성」 ⑩ */
Sims.register('mj-cubic-slowness-surface', {
  title: '입방 결정의 탄성파 느림 면',
  caption: '탄성 상수 C₁₁, C₁₂, C₄₄ 와 밀도 ρ 를 바꾸거나 물질 단추를 눌러, 결정면 안의 모든 방향에서 세 탄성파의 느림 1/v 를 극좌표로 보자(빨강: 준세로파, 파랑: 편광이 면 안에 있는 준가로파, 초록: 편광이 면에 수직인 순수 가로파). 그래프 위를 누르거나 끌면(또는 방향 막대로) 그 방향의 세 속도와 편광(작은 막대, ⊙ 는 면에 수직)이 옆(좁은 화면에서는 아래)에 나온다. \'등방으로 맞추기\'로 C₄₄ = (C₁₁ − C₁₂)/2, 곧 제너 비 A_Z = 1 로 옮기면 세 곡선이 모두 원이 되고, A_Z 가 1 에서 멀수록 가로파 곡선이 찌그러진다. 속도는 크리스토펠 방정식 ρv²U = ΓU 의 고유값으로 계산하며, 파장이 원자 간격보다 훨씬 긴 연속체 극한이다(분산 없음). 처음 값은 실제 물질이 아닌 가상 결정이다.',
  init: function (api) {
    var MAT = [
      ['Cu', 168.4, 121.4, 75.4, 8.96], ['Al', 106.8, 60.7, 28.2, 2.70], ['W', 523.3, 204.5, 160.7, 19.25],
      ['Si', 165.7, 63.9, 79.6, 2.33], ['다이아몬드', 1076, 125, 577, 3.515], ['NaCl', 48.7, 12.4, 12.6, 2.165], ['KCl', 40.5, 6.6, 6.3, 1.984]
    ];
    var st = { C11: 250, C12: 150, C44: 125, rho: 8.0, plane: '001', th: 30, name: '가상 결정' };
    var R2 = Math.SQRT1_2;
    // 면의 기저: e1(가로축), e2(세로축), m(면의 법선)
    function basis() {
      return st.plane === '001' ? { e1: [1, 0, 0], e2: [0, 1, 0], m: [0, 0, 1], l1: '[100]', l2: '[010]', ld: '[110]', ad: 45, nl: '[001]' }
        : { e1: [R2, R2, 0], e2: [0, 0, 1], m: [R2, -R2, 0], l1: '[110]', l2: '[001]', ld: '[111]', ad: Math.atan(R2) * 180 / Math.PI, nl: '[1−10]' };
    }
    function dotv(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function gamma(n) {
      var G = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], i, k;
      for (i = 0; i < 3; i++) for (k = 0; k < 3; k++)
        G[i][k] = i === k ? st.C11 * n[i] * n[i] + st.C44 * (1 - n[i] * n[i]) : (st.C12 + st.C44) * n[i] * n[k];
      return G;
    }
    function mul(G, v) { return [dotv(G[0], v), dotv(G[1], v), dotv(G[2], v)]; }
    // 방향 φ(도, e1 에서 e2 쪽으로)의 세 모드: 면이 거울면이므로 법선 m 은 늘 고유 벡터이고, 나머지는 면 안 2×2 문제
    function modes(phi) {
      var B = basis(), c = Math.cos(phi * Math.PI / 180), s = Math.sin(phi * Math.PI / 180);
      var n = [c * B.e1[0] + s * B.e2[0], c * B.e1[1] + s * B.e2[1], c * B.e1[2] + s * B.e2[2]];
      var G = gamma(n);
      var lo = dotv(B.m, mul(G, B.m));
      var a = dotv(B.e1, mul(G, B.e1)), b = dotv(B.e1, mul(G, B.e2)), d = dotv(B.e2, mul(G, B.e2));
      var mid = (a + d) / 2, rad = Math.sqrt((a - d) * (a - d) / 4 + b * b);
      var psi = 0.5 * Math.atan2(2 * b, a - d);
      var uL = [Math.cos(psi), Math.sin(psi)], uT = [-Math.sin(psi), Math.cos(psi)];   // 면 안 성분(e1, e2)
      function to3(u) { return [u[0] * B.e1[0] + u[1] * B.e2[0], u[0] * B.e1[1] + u[1] * B.e2[1], u[0] * B.e1[2] + u[1] * B.e2[2]]; }
      return { n: n, nn: [c, s], L: { lam: mid + rad, u2: uL, u: to3(uL) }, T: { lam: mid - rad, u2: uT, u: to3(uT) }, O: { lam: lo, u: B.m } };
    }
    function vel(lam) { return lam > 0 ? Math.sqrt(lam / st.rho) : NaN; }   // GPa, g/cm³ → km/s
    function stable() { return st.C11 - st.C12 > 0 && st.C11 + 2 * st.C12 > 0 && st.C44 > 0; }

    var cv = api.canvas({ aspect: function (wd) { return wd < 560 ? 1.82 : 0.52; }, label: '결정면 안의 느림 곡선 세 개와 고른 방향의 속도·편광' });
    var ctx = cv.ctx, geo = {};
    function nice(x) { var p = Math.pow(10, Math.floor(Math.log10(x))), f = x / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, B = basis();
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560, size = narrow ? w - 16 : Math.min(h - 10, w * 0.52);
      var cx = narrow ? w / 2 : size / 2 + 8, cy = narrow ? size / 2 + 6 : h / 2, R = size / 2 - 34;
      geo = { cx: cx, cy: cy, R: R };
      var N = 360, i, curves = { L: [], T: [], O: [] }, smax = 0, list = [];
      for (i = 0; i <= N; i++) {
        var M = modes(i * 360 / N); list.push(M);
        ['L', 'T', 'O'].forEach(function (k) { var v = vel(M[k].lam); var sl = 1 / v; curves[k].push(sl); if (isFinite(sl)) smax = Math.max(smax, sl); });
      }
      if (!(smax > 0)) smax = 1;
      var step = nice(smax / 4), rmax = Math.ceil(smax * 1.05 / step) * step, sc = R / rmax;
      geo.sc = sc;
      // 눈금 원
      ctx.lineWidth = 0.8;
      for (var r = step; r <= rmax + 1e-12; r += step) {
        ctx.strokeStyle = T.figLine; ctx.setLineDash(Math.abs(r - rmax) < 1e-9 ? [] : [2, 4]);
        ctx.beginPath(); ctx.arc(cx, cy, r * sc, 0, 2 * Math.PI); ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(cx - R - 6, cy); ctx.lineTo(cx + R + 6, cy); ctx.moveTo(cx, cy - R - 6); ctx.lineTo(cx, cy + R + 6); ctx.stroke();
      var ad = B.ad * Math.PI / 180;
      ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + (R + 4) * Math.cos(ad), cy - (R + 4) * Math.sin(ad)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      for (r = step; r <= rmax + 1e-12; r += step) ctx.fillText(+r.toFixed(4) + '', cx + 3, cy + r * sc + 2);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textBaseline = 'middle';
      ctx.textAlign = 'right'; ctx.fillText(B.l1, cx + R + 6, cy - 10);
      ctx.textAlign = 'center'; ctx.fillText(B.l2, cx, cy - R - 16);
      ctx.textAlign = 'left'; ctx.fillText(B.ld, cx + (R + 8) * Math.cos(ad), cy - (R + 8) * Math.sin(ad) - 6);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText((st.plane === '001' ? '(001) 면' : '(1−10) 면') + ' · 반지름 1/v (s/km)', cx - R - 6 < 4 ? 4 : cx - R - 6, cy + R + 30);
      // 곡선
      [['O', T.figGreen], ['T', T.figBlue], ['L', T.figRed]].forEach(function (q) {
        ctx.strokeStyle = q[1]; ctx.lineWidth = 2.4; ctx.beginPath(); var pen = false;
        curves[q[0]].forEach(function (sl, k) {
          if (!isFinite(sl)) { pen = false; return; }
          var a = k * 2 * Math.PI / N, x = cx + sl * sc * Math.cos(a), y = cy - sl * sc * Math.sin(a);
          if (pen) ctx.lineTo(x, y); else ctx.moveTo(x, y); pen = true;
        });
        ctx.stroke();
      });
      // 고른 방향
      var Mm = modes(st.th), a0 = st.th * Math.PI / 180;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + R * Math.cos(a0), cy - R * Math.sin(a0)); ctx.stroke(); ctx.setLineDash([]);
      var info = [];
      [['L', T.figRed, '준세로파'], ['T', T.figBlue, '준가로파(면 안 편광)'], ['O', T.figGreen, '가로파(편광 ' + B.nl + ')']].forEach(function (q) {
        var md = Mm[q[0]], v = vel(md.lam);
        info.push({ k: q[0], col: q[1], name: q[2], v: v, u: md.u, cosang: Math.abs(dotv(md.u, Mm.n)) });
        if (!isFinite(v)) return;
        var sl = 1 / v, x = cx + sl * sc * Math.cos(a0), y = cy - sl * sc * Math.sin(a0);
        ctx.fillStyle = q[1]; ctx.strokeStyle = q[1]; ctx.lineWidth = 3;
        if (q[0] === 'O') {
          ctx.lineWidth = 1.6; ctx.fillStyle = T.figPaper; ctx.beginPath(); ctx.arc(x, y, 7, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
          ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 2 * Math.PI); ctx.fill();
        } else {
          var ux = md.u2[0], uy = md.u2[1], Lb = 13;
          ctx.beginPath(); ctx.moveTo(x - ux * Lb, y + uy * Lb); ctx.lineTo(x + ux * Lb, y - uy * Lb); ctx.stroke();
          ctx.beginPath(); ctx.arc(x, y, 3, 0, 2 * Math.PI); ctx.fill();
        }
      });
      // 정보 판
      var px = narrow ? 12 : cx + R + 48, py = narrow ? size + 34 : 22, lh = 17;
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody;
      ctx.fillText(st.name + ' · 방향 θ = ' + (Math.abs(st.th - Math.round(st.th)) < 1e-9 ? st.th.toFixed(0) : st.th.toFixed(2)) + '° (' + B.l1 + ' 에서)', px, py);
      ctx.font = '12px ' + T.fontBody;
      ctx.fillText('n = (' + Mm.n.map(f3).join(', ') + ')', px, py + lh);
      var y0 = py + 2.3 * lh;
      info.forEach(function (it, j) {
        var yy = y0 + j * 3.2 * lh;
        ctx.fillStyle = it.col; ctx.font = '600 12px ' + T.fontBody;
        ctx.fillText(it.name, px, yy);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
        if (!isFinite(it.v)) { ctx.fillText('ρv² ≤ 0 — 이 방향으로 전파하는 파가 없다', px, yy + lh); return; }
        ctx.fillText('v = ' + it.v.toFixed(3) + ' km/s,  1/v = ' + (1 / it.v).toFixed(4) + ' s/km', px, yy + lh);
        var ang = Math.acos(Math.min(1, it.cosang)) * 180 / Math.PI, pure;
        if (it.k === 'L') pure = ang < 0.01 ? '순수 세로(편광 ∥ n)' : '편광이 n 에서 ' + ang.toFixed(1) + '° 벗어남';
        else pure = ang > 89.99 ? '순수 가로(편광 ⊥ n)' : '편광이 n 과 ' + ang.toFixed(1) + '°';
        ctx.fillText('편광 (' + it.u.map(f3).join(', ') + ') · ' + pure, px, yy + 2 * lh);
      });
      var AZ = 2 * st.C44 / (st.C11 - st.C12), Bk = (st.C11 + 2 * st.C12) / 3;
      var yz = y0 + 3 * 3.2 * lh;
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('제너 비 A_Z = 2C₄₄/(C₁₁ − C₁₂) = ' + (isFinite(AZ) ? AZ.toFixed(3) : '—') + ',  B = ' + Bk.toFixed(1) + ' GPa', px, yz);
      if (!stable()) { ctx.fillStyle = T.figRed; ctx.font = '600 12px ' + T.fontBody; ctx.fillText('보른 안정 조건 위반: C₁₁ > C₁₂, C₁₁ + 2C₁₂ > 0, C₄₄ > 0', px, yz + lh); }
      rA.set(isFinite(AZ) ? AZ.toFixed(3) + (Math.abs(AZ - 1) < 5e-4 ? ' (등방: 세 곡선이 원)' : '') : '—');
      rB.set(Bk.toFixed(1) + ' GPa');
      rS.set(stable() ? '안정' : '불안정(보른 조건 위반)');
    }
    function f3(v) { var s = (Math.abs(v) < 5e-4 ? 0 : v).toFixed(3); return s.replace('-', '−'); }
    function pick(e) {
      var r = cv.canvas.getBoundingClientRect(), x = (e.clientX - r.left) * cv.w / r.width - geo.cx, y = geo.cy - (e.clientY - r.top) * cv.h / r.height;
      if (Math.hypot(x, y) > geo.R + 20 || Math.hypot(x, y) < 4) return;
      var a = Math.atan2(y, x) * 180 / Math.PI; if (a < 0) a += 360;
      sTh.set(Math.round(a));
    }
    var dragging = false;
    cv.canvas.addEventListener('pointerdown', function (e) { dragging = true; pick(e); });
    cv.canvas.addEventListener('pointermove', function (e) { if (dragging || e.pointerType === 'mouse') pick(e); });
    cv.canvas.addEventListener('pointerup', function () { dragging = false; });
    cv.canvas.addEventListener('pointerleave', function () { dragging = false; });

    var rA = api.readout('제너 비 A_Z '), rB = api.readout('부피 탄성률 B '), rS = api.readout('안정성 ');
    function gp(v) { return v.toFixed(1) + ' GPa'; }
    var s11 = api.slider({ id: 'mj-css-c11', label: 'C₁₁', min: 20, max: 1100, step: 0.05, value: st.C11, format: gp, onInput: function (v) { st.C11 = v; st.name = '사용자 값'; draw(); } });
    var s12 = api.slider({ id: 'mj-css-c12', label: 'C₁₂', min: 0, max: 300, step: 0.05, value: st.C12, format: gp, onInput: function (v) { st.C12 = v; st.name = '사용자 값'; draw(); } });
    var s44 = api.slider({ id: 'mj-css-c44', label: 'C₄₄', min: 5, max: 600, step: 0.05, value: st.C44, format: gp, onInput: function (v) { st.C44 = v; st.name = '사용자 값'; draw(); } });
    var sR = api.slider({ id: 'mj-css-rho', label: '밀도 ρ', min: 1, max: 20, step: 0.001, value: st.rho, format: function (v) { return v.toFixed(3) + ' g/cm³'; }, onInput: function (v) { st.rho = v; st.name = '사용자 값'; draw(); } });
    var sTh = api.slider({ id: 'mj-css-th', label: '방향 θ', min: 0, max: 359, step: 1, value: st.th, format: function (v) { return v + '°'; }, onInput: function (v) { st.th = v; draw(); } });
    function setAll(c11, c12, c44, rho, name) {
      s11.set(c11); s12.set(c12); s44.set(c44); sR.set(rho);
      st.C11 = c11; st.C12 = c12; st.C44 = c44; st.rho = rho; st.name = name; draw();
    }
    var gM = api.group();
    MAT.forEach(function (m) { api.button(m[0], function () { setAll(m[1], m[2], m[3], m[4], m[0]); }, { parent: gM }); });
    var gP = api.group();
    api.button('등방으로 맞추기', function () {
      var c44 = (st.C11 - st.C12) / 2; var nm = st.name;
      if (c44 <= 0) return;
      s44.set(c44); st.C44 = c44; st.name = nm + ' (C₄₄ 를 등방 값으로)'; draw();
    }, { primary: true, parent: gP });
    var bP = [['001', '(001) 면'], ['1-10', '(1−10) 면']].map(function (p, i) {
      return api.button(p[1], function () { st.plane = p[0]; bP.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: i === 0, parent: gP });
    });
    var gD = api.group();
    [['[100]', '001', 0], ['[110]', '001', 45], ['[111]', '1-10', Math.atan(R2) * 180 / Math.PI]].forEach(function (d) {
      api.button(d[0] + ' 방향', function () {
        st.plane = d[1]; bP.forEach(function (b, j) { b.setAttribute('aria-pressed', (j === 0) === (d[1] === '001') ? 'true' : 'false'); });
        sTh.set(Math.round(d[2])); st.th = d[2]; draw();
      }, { parent: gD });
    });
    api.onResize(draw);
    draw();
  }
});
