/* 전자기학 3 물질 속의 전기장: 균일한 장 속의 유전체 구 / 유전체 속의 구 모양 빈 구멍 (해석해) */
Sims.register('mj-dielectric-sphere', {
  title: '균일한 장 속의 유전체 구와 빈 구멍 — E 선, D 선, 등전위선',
  caption: '비유전율 εr 를 바꾸고, 유전체 구와 유전체 속의 빈 구멍을 바꿔 보자. 장선·등전위선은 해석해(구 안 E = 3E₀/(εr+2), 빈 구멍 안 E = 3εrE₀/(2εr+1), 바깥은 균일한 장 + 쌍극자 장)로 그렸다. '
    + 'E 선은 표면의 속박 전하(σb)에서 끝나거나 새로 시작하지만 D 선은 끊기지 않는다. εr 를 키우면 구 안의 장은 0 에, 극 바로 바깥의 장은 3E₀ 에 다가가 도체 구의 결과가 된다. '
    + '3차원 축대칭 장의 단면이므로 선 간격의 비는 세기 비의 제곱근이다. E₀ 는 멀리 있는 균일한 장(빈 구멍이면 유전체 속의 장)이다.',
  init: function (api) {
    var st = { lg: Math.log10(4), mode: 'sphere', show: 'E', sig: true };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.05 : 0.62; }, label: '균일한 장 속 유전체 구 단면의 장선' });
    var ctx = cv.ctx;
    var rIn = api.readout('안쪽 장 / E₀ ');
    var rPole = api.readout('극 바로 바깥의 장 / E₀ ');
    var rEq = api.readout('적도 바로 바깥의 장 / E₀ ');

    api.slider({ id: 'mj-dielectric-sphere-er', label: '비유전율 εr (로그 눈금)', min: 0, max: 2, step: 0.005, value: st.lg,
      format: function (v) { var e = Math.pow(10, v); return e < 10 ? e.toFixed(2) : e.toFixed(1); }, onInput: function (v) { st.lg = v; draw(); } });
    var g1 = api.group();
    var bS = api.button('유전체 구', function () { st.mode = 'sphere'; sync(); draw(); }, { parent: g1, toggle: true, pressed: true });
    var bC = api.button('유전체 속의 빈 구멍', function () { st.mode = 'cavity'; sync(); draw(); }, { parent: g1, toggle: true });
    var g2 = api.group();
    var bE = api.button('E 선', function () { st.show = 'E'; sync(); draw(); }, { parent: g2, toggle: true, pressed: true });
    var bD = api.button('D 선', function () { st.show = 'D'; sync(); draw(); }, { parent: g2, toggle: true });
    var bV = api.button('등전위선', function () { st.show = 'V'; sync(); draw(); }, { parent: g2, toggle: true });
    var bG = api.button('표면 속박 전하 σb', function () { st.sig = !st.sig; sync(); draw(); }, { parent: g2, toggle: true, pressed: true });
    function sync() {
      bS.setAttribute('aria-pressed', st.mode === 'sphere'); bC.setAttribute('aria-pressed', st.mode === 'cavity');
      bE.setAttribute('aria-pressed', st.show === 'E'); bD.setAttribute('aria-pressed', st.show === 'D'); bV.setAttribute('aria-pressed', st.show === 'V');
      bG.setAttribute('aria-pressed', st.sig);
    }

    function params() {
      var er = Math.pow(10, st.lg);
      var ei = st.mode === 'sphere' ? er : 1, eo = st.mode === 'sphere' ? 1 : er;
      var Ein = 3 * eo / (ei + 2 * eo), B = (ei - eo) / (ei + 2 * eo);   // E0 = 1, R = 1
      return { er: er, ei: ei, eo: eo, Ein: Ein, B: B };
    }
    function psi(P, rho, z) {   // D 의 스토크스 흐름 함수 (ε0 = 1)
      var r2 = rho * rho + z * z;
      if (r2 < 1) return P.ei * P.Ein * rho * rho / 2;
      var r = Math.sqrt(r2);
      return P.eo * (r2 / 2 + P.B / r) * rho * rho / r2;
    }
    function pot(P, x, z) {
      var r2 = x * x + z * z;
      if (r2 < 1) return -P.Ein * z;
      var r = Math.sqrt(r2);
      return -z + P.B * z / (r2 * r);
    }
    function contour(P, rho0, zr) {
      var c = P.eo * rho0 * rho0 / 2, pts = [];
      for (var k = 0; k <= 220; k++) {
        var z = -zr + 2 * zr * k / 220, lo = 0, hi = 8;
        if (psi(P, hi, z) < c) continue;
        for (var it = 0; it < 40; it++) { var m = 0.5 * (lo + hi); if (psi(P, m, z) < c) lo = m; else hi = m; }
        pts.push([0.5 * (lo + hi), z]);
      }
      return pts;
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, P = params();
      ctx.clearRect(0, 0, w, h);
      ctx.font = '13px ' + T.fontBody;
      var S = Math.min(w / 6.0, h / 5.4), cx = w / 2, cy = h / 2;
      var xr = (w / 2 - 6) / S, zr = (h / 2 - 6) / S;
      function X(x) { return cx + x * S; }
      function Y(z) { return cy - z * S; }
      // 매질 칠하기
      if (st.mode === 'cavity') { ctx.fillStyle = T.figSoftGreen; ctx.fillRect(0, 0, w, h); ctx.fillStyle = T.figPaper; }
      else ctx.fillStyle = T.figSoftViolet;
      ctx.beginPath(); ctx.arc(cx, cy, S, 0, 7); ctx.fill();
      ctx.strokeStyle = st.mode === 'cavity' ? T.figGreen : T.figViolet; ctx.lineWidth = 1.6; ctx.stroke();

      function path(pts, col, arrowAt) {
        if (pts.length < 2) return;
        ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath();
        for (var i = 0; i < pts.length; i++) { var p = pts[i]; if (i) ctx.lineTo(X(p[0]), Y(p[1])); else ctx.moveTo(X(p[0]), Y(p[1])); }
        ctx.stroke();
        if (arrowAt != null) {
          var j = Math.max(1, Math.min(pts.length - 1, Math.round(arrowAt * (pts.length - 1))));
          var a = pts[j - 1], b = pts[j], ang = Math.atan2(Y(b[1]) - Y(a[1]), X(b[0]) - X(a[0]));
          var hx = X(b[0]), hy = Y(b[1]);
          ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(hx, hy);
          ctx.lineTo(hx - 8 * Math.cos(ang - 0.4), hy - 8 * Math.sin(ang - 0.4));
          ctx.lineTo(hx - 8 * Math.cos(ang + 0.4), hy - 8 * Math.sin(ang + 0.4)); ctx.closePath(); ctx.fill();
        }
      }
      var s = 0.4;
      if (st.show === 'E' || st.show === 'D') {
        var col = st.show === 'E' ? T.figTeal : T.figBlue;
        var lim = Math.sqrt(psi(P, 0.999, 0) * 2 / P.eo);   // 구에 들어가는 선의 한계 ρ0
        var seeds = [0];
        for (var k = 1; k * s < xr + 2.5; k++) seeds.push(k * s);
        seeds.forEach(function (r0) {
          var pts = r0 === 0 ? [[0, -zr], [0, zr]] : contour(P, r0, zr);
          [1, -1].forEach(function (sd) {
            if (r0 === 0 && sd < 0) return;
            var q = pts.map(function (p) { return [sd * p[0], p[1]]; }).filter(function (p) { return Math.abs(p[0]) <= xr; });
            if (st.show === 'D' || r0 >= lim) {
              if (r0 === 0 && st.show === 'E') {
                path([[0, -zr], [0, -1]], col, 0.5); path([[0, 1], [0, zr]], col, 0.5);
              } else path(q, col, 0.5);
            } else {
              var lo = q.filter(function (p) { return p[1] < 0 && p[0] * p[0] + p[1] * p[1] >= 1; });
              var hi = q.filter(function (p) { return p[1] > 0 && p[0] * p[0] + p[1] * p[1] >= 1; });
              path(lo, col, 0.5); path(hi, col, 0.6);
            }
          });
        });
        if (st.show === 'E') {   // 안쪽: 세로선, 단면 간격 = s·√(E0/E안)
          var sE = s * Math.sqrt(1 / P.Ein);
          for (var j = 0; j * sE < 0.985; j++) {
            [1, -1].forEach(function (sd) {
              if (j === 0 && sd < 0) return;
              var xx = sd * j * sE, hz = Math.sqrt(1 - xx * xx);
              path([[xx, -hz], [xx, hz]], col, 0.6);
            });
          }
        }
      } else {
        // 등전위선: 마칭 스퀘어
        var nx = 150, nz = Math.round(150 * zr / xr), dx = 2 * xr / nx, dz = 2 * zr / nz, Vg = [];
        for (var i = 0; i <= nx; i++) { Vg.push([]); for (var k2 = 0; k2 <= nz; k2++) Vg[i].push(pot(P, -xr + i * dx, -zr + k2 * dz)); }
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4; ctx.beginPath();
        var dV = 0.4;
        for (var L = -Math.floor(zr / dV) * dV; L <= zr + 1e-9; L += dV) {
          for (i = 0; i < nx; i++) for (k2 = 0; k2 < nz; k2++) {
            var v = [Vg[i][k2] - L, Vg[i + 1][k2] - L, Vg[i + 1][k2 + 1] - L, Vg[i][k2 + 1] - L];
            var cs = [[0, 0], [1, 0], [1, 1], [0, 1]], e = [];
            for (var q2 = 0; q2 < 4; q2++) {
              var a = v[q2], b = v[(q2 + 1) % 4];
              if ((a < 0) !== (b < 0)) {
                var t = a / (a - b), c0 = cs[q2], c1 = cs[(q2 + 1) % 4];
                e.push([-xr + (i + c0[0] + t * (c1[0] - c0[0])) * dx, -zr + (k2 + c0[1] + t * (c1[1] - c0[1])) * dz]);
              }
            }
            if (e.length >= 2) { ctx.moveTo(X(e[0][0]), Y(e[0][1])); ctx.lineTo(X(e[1][0]), Y(e[1][1])); }
            if (e.length === 4) { ctx.moveTo(X(e[2][0]), Y(e[2][1])); ctx.lineTo(X(e[3][0]), Y(e[3][1])); }
          }
        }
        ctx.stroke();
        ctx.fillStyle = T.figRed; ctx.textAlign = 'left'; ctx.fillText('등전위선 간격 ΔV = 0.4 E₀R', 8, h - 10);
      }
      // 속박 전하
      var smax = st.mode === 'sphere' ? (P.er - 1) * P.Ein : -(P.er - 1) * P.Ein / P.er;   // σb = smax cosθ (ε0E0 단위)
      if (st.sig && Math.abs(smax) > 1e-6) {
        for (var a2 = 0; a2 < 180; a2++) {
          var th = (a2 + 0.5) * Math.PI / 90, sv = smax * Math.cos(th);
          ctx.strokeStyle = sv > 0 ? T.figRed : T.figBlue;
          ctx.globalAlpha = Math.min(1, Math.abs(sv) / 3) * 0.85 + 0.05;
          ctx.lineWidth = 7; ctx.beginPath();
          ctx.arc(cx, cy, S, -Math.PI / 2 + th - Math.PI / 90 - 0.002, -Math.PI / 2 + th + 0.002); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.font = 'bold 14px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillStyle = smax > 0 ? T.figRed : T.figBlue; ctx.fillText(smax > 0 ? '+' : '−', cx, cy - S - 10);
        ctx.fillStyle = smax > 0 ? T.figBlue : T.figRed; ctx.fillText(smax > 0 ? '−' : '+', cx, cy + S + 20);
        ctx.font = '13px ' + T.fontBody;
      }
      // 설명
      ctx.fillStyle = T.figPaper; ctx.globalAlpha = 0.85; ctx.fillRect(4, 4, Math.min(250, w - 70), 38); ctx.fillRect(w - 48, 4, 44, 20); ctx.globalAlpha = 1;
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText(st.mode === 'sphere' ? '진공 속 유전체 구 (εr = ' + (P.er < 10 ? P.er.toFixed(2) : P.er.toFixed(1)) + ')' : '유전체(εr = ' + (P.er < 10 ? P.er.toFixed(2) : P.er.toFixed(1)) + ') 속 빈 구멍', 8, 18);
      ctx.fillStyle = T.figMuted;
      ctx.fillText(st.show === 'E' ? 'E 선' : st.show === 'D' ? 'D 선' : '', 8, 36);
      ctx.textAlign = 'right'; ctx.fillStyle = T.figInk; ctx.fillText('E₀ ↑', w - 8, 18);
      var pole = P.Ein * P.ei / P.eo, eq = P.Ein;   // 적도 바로 바깥: 접선 성분 연속
      rIn.set(P.Ein.toFixed(3));
      rPole.set(pole.toFixed(3));
      rEq.set(eq.toFixed(3));
    }
    api.onResize(draw);
    draw();
  },
});
