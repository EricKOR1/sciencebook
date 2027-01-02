/* 전자기학 5 물질 속의 자기장: 균일한 장 속의 선형 자성 구 (해석해, 축대칭 단면) */
Sims.register('mj-magnetic-sphere', {
  title: '균일한 장 속의 자성 구 — B 선, H 선, 자기화 M',
  caption: '비투자율 μr 를 0(완전 반자성, 초전도체 모형)에서 1000(연철)까지 바꿔 보자. 구 안의 장은 해석해 B안 = 3μr B₀/(μr+2), H안 = 3H₀/(μr+2) 로 균일하고, '
    + '바깥은 균일한 장에 쌍극자 장(세기 계수 (μr−1)/(μr+2))을 더한 것이다. B 선은 끊기지 않지만 H 선은 표면의 자기 전하 σM = M·n̂ 에서 시작하거나 끝난다. '
    + '‘유전체 구로 보기’는 전자기학 3 의 유전체 구와 같은 수학(μr↔εr, B↔D, H↔E, M↔P/ε₀)임을 보이려고 이름표만 바꾼 것이다(E 선과 H 선의 모양이 같다). 3차원 축대칭 장의 단면이므로 균일한 곳의 선 간격은 세기의 제곱근에 반비례한다. '
    + '‘B₀ = 0.10 T 로 읽기’를 누르면 계산 결과를 실제 단위로 보여 준다.',
  init: function (api) {
    var st = { v: Math.log10(1000), show: 'B', sig: true, diel: false, tesla: false };
    function mu() { return st.v <= -1 ? 0 : Math.pow(10, st.v); }
    function fmtMu(m) { return m === 0 ? '0' : m < 10 ? m.toFixed(2) : m.toFixed(m < 100 ? 1 : 0); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.05 : 0.62; }, label: '균일한 장 속 자성 구 단면의 장선' });
    var ctx = cv.ctx;
    var rB = api.readout('B안 ');
    var rH = api.readout('H안 ');
    var rM = api.readout('M ');
    var rP = api.readout('극 바로 바깥 B ');
    var rE = api.readout('적도 바로 바깥 B ');

    var sl = api.slider({ id: 'mj-magnetic-sphere-mu', label: '비투자율 μr (로그 눈금, 맨 왼쪽 = 0)', min: -1.2, max: 3, step: 0.005, value: st.v,
      format: function (v) { var m = v <= -1 ? 0 : Math.pow(10, v); return fmtMu(m) + (m === 0 ? ' (완전 반자성)' : ''); },
      onInput: function (v) { st.v = v; if (st.diel && v < 0) { sl.set(0); return; } draw(); } });
    var gp = api.group();
    [0, 0.5, 1, 2, 10, 100, 1000].forEach(function (m) {
      api.button('μr = ' + m, function () { sl.set(m === 0 ? -1.2 : Math.log10(m)); }, { parent: gp });
    });
    var g2 = api.group();
    var bB = api.button('B 선', function () { st.show = 'B'; sync(); draw(); }, { parent: g2, toggle: true, pressed: true });
    var bH = api.button('H 선', function () { st.show = 'H'; sync(); draw(); }, { parent: g2, toggle: true });
    var bM = api.button('M 화살표', function () { st.show = 'M'; sync(); draw(); }, { parent: g2, toggle: true });
    var bS = api.button('표면 자기 전하 σM', function () { st.sig = !st.sig; sync(); draw(); }, { parent: g2, toggle: true, pressed: true });
    var g3 = api.group();
    var bD = api.button('유전체 구로 보기', function () { st.diel = !st.diel; if (st.diel && st.v < 0) sl.set(0); sync(); draw(); }, { parent: g3, toggle: true });
    var bT = api.button('B₀ = 0.10 T 로 읽기', function () { st.tesla = !st.tesla; sync(); draw(); }, { parent: g3, toggle: true });
    function sync() {
      var d = st.diel;
      bB.textContent = d ? 'D 선' : 'B 선'; bH.textContent = d ? 'E 선' : 'H 선'; bM.textContent = d ? 'P 화살표' : 'M 화살표';
      bS.textContent = d ? '표면 속박 전하 σb' : '표면 자기 전하 σM';
      bB.setAttribute('aria-pressed', st.show === 'B'); bH.setAttribute('aria-pressed', st.show === 'H'); bM.setAttribute('aria-pressed', st.show === 'M');
      bS.setAttribute('aria-pressed', st.sig); bD.setAttribute('aria-pressed', d); bT.setAttribute('aria-pressed', st.tesla);
      bT.disabled = d;
      sl.input.parentNode.firstChild.firstChild.nodeValue = d ? '비유전율 εr (로그 눈금, 1 이상) ' : '비투자율 μr (로그 눈금, 맨 왼쪽 = 0) ';
      Array.prototype.forEach.call(gp.children, function (b, i) { b.textContent = (d ? 'εr = ' : 'μr = ') + [0, 0.5, 1, 2, 10, 100, 1000][i]; b.disabled = d && i < 2; });
    }

    function sci(x) {
      if (x === 0) return '0';
      var e = Math.floor(Math.log10(Math.abs(x))), mnt = x / Math.pow(10, e), sup = '⁰¹²³⁴⁵⁶⁷⁸⁹';
      var es = String(Math.abs(e)).split('').map(function (c) { return sup[+c]; }).join('');
      return (mnt < 0 ? '−' : '') + Math.abs(mnt).toFixed(2) + '×10' + (e < 0 ? '⁻' : '') + es;
    }
    function params() {
      var m = mu();
      return { m: m, Hin: 3 / (m + 2), Bin: 3 * m / (m + 2), C: (m - 1) / (m + 2), M: 3 * (m - 1) / (m + 2) };
    }
    function psi(P, rho, z) {   // B 의 스토크스 흐름 함수 (B₀ = 1, R = 1)
      var r2 = rho * rho + z * z;
      if (r2 < 1) return P.Bin * rho * rho / 2;
      var r = Math.sqrt(r2);
      return (0.5 + P.C / (r2 * r)) * rho * rho;
    }
    function contour(P, rho0, zr) {
      var c = rho0 * rho0 / 2, pts = [];
      for (var k = 0; k <= 220; k++) {
        var z = -zr + 2 * zr * k / 220, lo = 0, hi = 8;
        if (psi(P, hi, z) < c) continue;
        for (var it = 0; it < 40; it++) { var md = 0.5 * (lo + hi); if (psi(P, md, z) < c) lo = md; else hi = md; }
        pts.push([0.5 * (lo + hi), z]);
      }
      return pts;
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, P = params(), d = st.diel;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '13px ' + T.fontBody;
      var S = Math.min(w / 6.0, h / 5.4), cx = w / 2, cy = h / 2;
      var xr = (w / 2 - 6) / S, zr = (h / 2 - 6) / S;
      function X(x) { return cx + x * S; }
      function Y(z) { return cy - z * S; }
      ctx.fillStyle = P.m === 0 ? T.figSoftBlue : P.m < 1 ? T.figSoftGreen : T.figSoftViolet;
      ctx.beginPath(); ctx.arc(cx, cy, S, 0, 7); ctx.fill();
      ctx.strokeStyle = P.m === 0 ? T.figBlue : P.m < 1 ? T.figGreen : T.figViolet; ctx.lineWidth = 1.6; ctx.stroke();

      function head(hx, hy, ang, col, sz) {
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(hx, hy);
        ctx.lineTo(hx - sz * Math.cos(ang - 0.4), hy - sz * Math.sin(ang - 0.4));
        ctx.lineTo(hx - sz * Math.cos(ang + 0.4), hy - sz * Math.sin(ang + 0.4)); ctx.closePath(); ctx.fill();
      }
      function path(pts, col, arrowAt) {
        if (pts.length < 2) return;
        ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath();
        for (var i = 0; i < pts.length; i++) { var p = pts[i]; if (i) ctx.lineTo(X(p[0]), Y(p[1])); else ctx.moveTo(X(p[0]), Y(p[1])); }
        ctx.stroke();
        if (arrowAt != null) {
          var j = Math.max(1, Math.min(pts.length - 1, Math.round(arrowAt * (pts.length - 1))));
          var a = pts[j - 1], b = pts[j];
          head(X(b[0]), Y(b[1]), Math.atan2(Y(b[1]) - Y(a[1]), X(b[0]) - X(a[0])), col, 8);
        }
      }
      var s = 0.4;
      var showLines = st.show === 'B' || st.show === 'H';
      var col = st.show === 'H' ? T.figTeal : T.figBlue;
      if (showLines || st.show === 'M') {
        var lineCol = st.show === 'M' ? T.figLine : col;
        var mode = st.show === 'M' ? 'B' : st.show;
        var lim = Math.sqrt(2 * psi(P, 0.999, 0));   // 구에 들어가는 B 선의 한계 ρ0
        var seeds = [0];
        for (var k = 1; k * s < xr + 2.5; k++) seeds.push(k * s);
        seeds.forEach(function (r0) {
          if (r0 === 0 && P.m === 0) {   // 축 위의 선은 극에서 멈춘다(B = 0 안쪽)
            path([[0, -zr], [0, -1]], lineCol, 0.5); path([[0, 1], [0, zr]], lineCol, 0.5); return;
          }
          var pts = r0 === 0 ? [[0, -zr], [0, zr]] : contour(P, r0, zr);
          [1, -1].forEach(function (sd) {
            if (r0 === 0 && sd < 0) return;
            var q = pts.map(function (p) { return [sd * p[0], p[1]]; }).filter(function (p) { return Math.abs(p[0]) <= xr; });
            if (mode === 'B' || r0 >= lim) {
              if (r0 === 0 && mode === 'H') { path([[0, -zr], [0, -1]], lineCol, 0.5); path([[0, 1], [0, zr]], lineCol, 0.5); }
              else path(q, lineCol, 0.5);
            } else {
              path(q.filter(function (p) { return p[1] < 0 && p[0] * p[0] + p[1] * p[1] >= 1; }), lineCol, 0.5);
              path(q.filter(function (p) { return p[1] > 0 && p[0] * p[0] + p[1] * p[1] >= 1; }), lineCol, 0.6);
            }
          });
        });
        if (mode === 'H') {   // 안쪽 H 선: 단면 간격 = s·√(H₀/H안)
          var sH = s * Math.sqrt(1 / P.Hin);
          for (var j = 0; j * sH < 0.985; j++) {
            [1, -1].forEach(function (sd) {
              if (j === 0 && sd < 0) return;
              var xx = sd * j * sH, hz = Math.sqrt(1 - xx * xx);
              path([[xx, -hz], [xx, hz]], col, 0.6);
            });
          }
        }
      }
      if (st.show === 'M') {   // 자기화 화살표(구 안에서 균일)
        var Lm = Math.min(Math.abs(P.M), 3) * 0.13, up = P.M >= 0;
        if (Math.abs(P.M) < 0.004) {
          ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText(d ? 'P = 0' : 'M = 0', cx, cy + 5);
        } else {
          for (var gx = -0.6; gx <= 0.61; gx += 0.3) for (var gz = -0.6; gz <= 0.61; gz += 0.4) {
            if (gx * gx + gz * gz > 0.72) continue;
            var L = Math.max(Lm, 0.05), y0 = up ? gz - L / 2 : gz + L / 2, y1 = up ? gz + L / 2 : gz - L / 2;
            ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(X(gx), Y(y0)); ctx.lineTo(X(gx), Y(y1)); ctx.stroke();
            head(X(gx), Y(y1), up ? -Math.PI / 2 : Math.PI / 2, T.figRed, 7);
          }
        }
      }
      // 표면 자기 전하 σM = M·n̂ = M cosθ (H₀ 단위)
      var smax = P.M;
      if (st.sig && st.show !== 'B' && Math.abs(smax) > 1e-3) {
        for (var a2 = 0; a2 < 180; a2++) {
          var th = (a2 + 0.5) * Math.PI / 90, sv = smax * Math.cos(th);
          ctx.strokeStyle = sv > 0 ? T.figRed : T.figBlue;
          ctx.globalAlpha = Math.min(1, Math.abs(sv) / 2.5) * 0.85 + 0.05;
          ctx.lineWidth = 7; ctx.beginPath();
          ctx.arc(cx, cy, S, -Math.PI / 2 + th - Math.PI / 90 - 0.002, -Math.PI / 2 + th + 0.002); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.font = 'bold 14px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillStyle = smax > 0 ? T.figRed : T.figBlue; ctx.fillText(smax > 0 ? '+' : '−', cx + 16, cy - S - 8);
        ctx.fillStyle = smax > 0 ? T.figBlue : T.figRed; ctx.fillText(smax > 0 ? '−' : '+', cx + 16, cy + S + 20);
        ctx.font = '13px ' + T.fontBody;
      }
      // 설명
      var name = d ? '유전체 구 (εr = ' + fmtMu(P.m) + ')'
        : P.m === 0 ? '완전 반자성 구 (μr = 0)' : (P.m < 1 ? '반자성' : P.m === 1 ? '' : P.m < 5 ? '상자성' : '강자성(선형 근사)') + ' 구 (μr = ' + fmtMu(P.m) + ')';
      var sub = st.show === 'B' ? (d ? 'D 선' : 'B 선') : st.show === 'H' ? (d ? 'E 선' : 'H 선') : (d ? 'P (흐린 선: D 선)' : 'M (흐린 선: B 선)');
      ctx.fillStyle = T.figPaper; ctx.globalAlpha = 0.85; ctx.fillRect(4, 4, Math.min(260, w - 70), 38); ctx.fillRect(w - 48, 4, 44, 20); ctx.globalAlpha = 1;
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText(name.trim(), 8, 18);
      ctx.fillStyle = T.figMuted; ctx.fillText(sub, 8, 36);
      ctx.textAlign = 'right'; ctx.fillStyle = T.figInk; ctx.fillText((d ? 'E₀' : 'B₀') + ' ↑', w - 8, 18);

      var eq = P.Hin;   // 적도 바로 바깥: H 의 접선 성분 연속 → B = μ₀H안
      var labs = d ? ['D안 ', 'E안 ', 'P ', '극 바로 바깥 D ', '적도 바로 바깥 D ']
        : ['B안 ', 'H안 ', 'M ', '극 바로 바깥 B ', '적도 바로 바깥 B '];
      for (var li = 0; li < 5; li++) api.readouts.children[li].firstChild.nodeValue = labs[li];
      var u1 = d ? ' D₀' : ' B₀', u2 = d ? ' E₀' : ' H₀', u3 = d ? ' ε₀E₀' : ' H₀';
      if (st.tesla && !d) {
        var B0 = 0.10, H0 = B0 / (4e-7 * Math.PI);
        rB.set((P.Bin * B0).toFixed(3) + ' T');
        rH.set(sci(P.Hin * H0) + ' A/m');
        rM.set(sci(P.M * H0) + ' A/m');
        rP.set((P.Bin * B0).toFixed(3) + ' T');
        rE.set((eq * B0).toFixed(3) + ' T');
      } else {
        rB.set(P.Bin.toFixed(3) + u1); rH.set(P.Hin.toFixed(3) + u2); rM.set(P.M.toFixed(3).replace('-', '−') + u3);
        rP.set(P.Bin.toFixed(3) + u1); rE.set(eq.toFixed(3) + u1);
      }
    }
    sync();
    api.onResize(draw);
    draw();
  },
});
