/* 광학 1 ⑦: 광선 전달 행렬(ABCD) 렌즈 계 설계대 — 얇은 렌즈 1~4 개, 계 행렬·기본점·결상, 근축 광선과 스넬 법칙 광선, 주기 계의 안정 조건 */
Sims.register('mj-abcd-lens-bench', {
  title: '광선 전달 행렬 렌즈 계 설계대',
  caption: '렌즈를 끌거나 아래 막대로 고른 렌즈의 위치·초점 거리·모양 인자 q 를 바꿔 보자. 아래 수치는 얇은 렌즈 행렬을 곱한 계 행렬(첫 렌즈 바로 앞 → 마지막 렌즈 바로 뒤)과, 거기서 읽은 유효 초점 거리 f = −1/C, 뒤초점 거리 −A/C, 주요면 H·H′, 결상 조건 B = 0 으로 구한 상이다. ' +
    '‘실제 광선’을 켜면 같은 계를 BK7(n = 1.5168) 렌즈의 두 구면으로 바꿔 스넬 법칙 그대로 추적한 광선(색)을 근축 광선(회색 점선) 위에 겹쳐 그린다. 렌즈 두께는 0 으로 두었다(예제 10 의 ‘두께 0 추적’과 같은 방식). 가장자리로 갈수록 실제 광선이 렌즈 가까이에서 축과 만나는 것이 구면 수차이다. ' +
    '‘주기 계’에서는 지금의 렌즈 열 뒤에 간격 g 를 두고 같은 칸을 20 번 되풀이해 근축 광선의 높이를 칸마다 그린다. |A + D| ≤ 2 이면 광선이 갇히고, 넘으면 칸마다 지수적으로 커진다. 세로는 가로보다 크게 늘려 그렸다.',
  init: function (api) {
    var NG = 1.5168, COLS = ['figBlue', 'figTeal', 'figAmber', 'figRed'];
    var st = {
      lenses: [{ z: 0, f: 100, q: 0 }, { z: 60, f: 80, q: 0 }, { z: 120, f: -60, q: 0 }, { z: 180, f: 80, q: 0 }],
      n: 2, sel: 0, h: 12, ot: 1, real: true, mode: 'bench', g: 300,
    };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.2 : 0.6; }, label: '광학대 위의 렌즈 계와 광선, 기본점 표식' });
    var ctx = cv.ctx;
    var rM = api.readout('계 행렬 (A, B; C, D)');
    var rF = api.readout('det · 유효 초점 거리 f');
    var rB = api.readout('뒤초점 거리 · 주요면 H, H′ (첫 렌즈 기준)');
    var rI = api.readout('상(B = 0) / 주기 계 판정');
    var rL = api.readout('실제 광선: 가장자리 광선');
    var gM = api.group();
    var bBench = api.button('광학대', function () { st.mode = 'bench'; syncBtn(); draw(); }, { toggle: true, pressed: true, parent: gM });
    var bPer = api.button('주기 계 (20 칸)', function () { st.mode = 'periodic'; syncBtn(); draw(); }, { toggle: true, pressed: false, parent: gM });
    var bReal = api.button('실제 광선', function () { st.real = !st.real; syncBtn(); draw(); }, { toggle: true, pressed: true, parent: gM });
    var gN = api.group();
    var nb = [1, 2, 3, 4].map(function (k) { return api.button('렌즈 ' + k + ' 개', function () { st.n = k; if (st.sel >= k) st.sel = k - 1; syncAll(); draw(); }, { toggle: true, pressed: k === st.n, parent: gN }); });
    var gS = api.group();
    var sb = [0, 1, 2, 3].map(function (k) { return api.button('고른 렌즈: ' + (k + 1), function () { if (k < st.n) { st.sel = k; syncAll(); draw(); } }, { toggle: true, pressed: k === st.sel, parent: gS }); });
    var sZ = api.slider({ id: 'mj-abcd-lens-bench-z', label: '고른 렌즈의 위치 z', min: -50, max: 800, step: 1, value: 0, format: function (v) { return v.toFixed(0) + ' mm'; }, onInput: function (v) { setZ(st.sel, v); draw(); } });
    var sFo = api.slider({ id: 'mj-abcd-lens-bench-f', label: '고른 렌즈의 초점 거리 f', min: -300, max: 600, step: 1, value: 100, format: function (v) { return fix(v).toFixed(0) + ' mm'; }, onInput: function (v) { st.lenses[st.sel].f = fix(v); draw(); } });
    var sQ = api.slider({ id: 'mj-abcd-lens-bench-q', label: '고른 렌즈의 모양 인자 q', min: -1, max: 1, step: 0.01, value: 0, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.lenses[st.sel].q = v; draw(); } });
    var sH = api.slider({ id: 'mj-abcd-lens-bench-h', label: '구경 반지름(가장자리 광선 높이)', min: 1, max: 30, step: 0.5, value: st.h, format: function (v) { return v.toFixed(1) + ' mm'; }, onInput: function (v) { st.h = v; draw(); } });
    var sO = api.slider({ id: 'mj-abcd-lens-bench-o', label: '물체 거리(첫 렌즈 앞)', min: 0, max: 1, step: 0.002, value: 1, format: function (v) { var s = objS(v); return isFinite(s) ? s.toFixed(0) + ' mm' : '∞ (평행광)'; }, onInput: function (v) { st.ot = v; draw(); } });
    var sG = api.slider({ id: 'mj-abcd-lens-bench-g', label: '주기 계: 마지막 렌즈 → 다음 칸 첫 렌즈 간격 g', min: 0, max: 3000, step: 5, value: st.g, format: function (v) { return v.toFixed(0) + ' mm'; }, onInput: function (v) { st.g = v; draw(); } });
    var gP = api.group();
    api.button('예제 7 조건', function () {
      st.lenses[0] = { z: 0, f: 100, q: 0 }; st.lenses[1] = { z: 60, f: -50, q: 0 }; st.n = 2; st.sel = 0; st.mode = 'bench'; st.ot = 1; st.h = 10;
      sO.set(1); sH.set(10); syncAll(); draw();
    }, { parent: gP });
    api.button('예제 8 조건', function () {
      st.lenses[0] = { z: 0, f: 500, q: 0 }; st.n = 1; st.sel = 0; st.mode = 'periodic'; st.g = 1500;
      sG.set(1500); syncAll(); draw();
    }, { parent: gP });
    api.button('예제 10 조건', function () {
      st.lenses[0] = { z: 0, f: 100, q: -1 }; st.n = 1; st.sel = 0; st.mode = 'bench'; st.ot = 1; st.h = 10; st.real = true;
      sO.set(1); sH.set(10); syncAll(); draw();
    }, { parent: gP });

    function fix(v) { return Math.abs(v) < 10 ? (v < 0 ? -10 : 10) : v; }
    function objS(t) { return t >= 0.97 ? Infinity : 20 * Math.pow(10, 2.2 * t / 0.97); }
    function setZ(i, v) {
      var lo = i > 0 ? st.lenses[i - 1].z + 1 : -50, hi = i < st.n - 1 ? st.lenses[i + 1].z - 1 : 800;
      st.lenses[i].z = Math.max(lo, Math.min(hi, Math.round(v)));
    }
    function syncBtn() {
      bBench.setAttribute('aria-pressed', st.mode === 'bench'); bPer.setAttribute('aria-pressed', st.mode === 'periodic'); bReal.setAttribute('aria-pressed', st.real);
    }
    function syncAll() {
      // 렌즈 수를 줄였다 늘릴 때 위치가 뒤엉키지 않게 정렬
      for (var i = 1; i < 4; i++) if (st.lenses[i].z <= st.lenses[i - 1].z) st.lenses[i].z = st.lenses[i - 1].z + 30;
      nb.forEach(function (b, k) { b.setAttribute('aria-pressed', k + 1 === st.n); });
      sb.forEach(function (b, k) { b.setAttribute('aria-pressed', k === st.sel); b.disabled = k >= st.n; });
      var L = st.lenses[st.sel];
      sZ.set(L.z); sFo.set(L.f); sQ.set(L.q); syncBtn();
    }
    // ── 행렬
    function mul(a, b) { return [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3]]; }
    function Tm(d) { return [1, d, 0, 1]; }
    function Lm(f) { return [1, 0, -1 / f, 1]; }
    function train() {   // 첫 렌즈 바로 앞 → 마지막 렌즈 바로 뒤
      var M = Lm(st.lenses[0].f);
      for (var i = 1; i < st.n; i++) M = mul(Lm(st.lenses[i].f), mul(Tm(st.lenses[i].z - st.lenses[i - 1].z), M));
      return M;
    }
    // ── 근축 광선 (z0, y0, u0) → 점 목록
    function paraxRay(z0, y0, u0, zend) {
      var y = y0, u = u0, z = z0, pts = [[z, y]];
      for (var i = 0; i < st.n; i++) {
        var L = st.lenses[i];
        y += u * (L.z - z); z = L.z; pts.push([z, y]);
        if (Math.abs(y) > st.h + 1e-9) return { pts: pts, blocked: true };
        u -= y / L.f;
      }
      pts.push([zend, y + u * (zend - z)]);
      return { pts: pts, y: y, u: u, z: z };
    }
    // ── 정확한 광선 (두께 0 의 BK7 렌즈 두 구면)
    function radii(L) {
      var R1 = L.q === -1 ? Infinity : 2 * (NG - 1) * L.f / (L.q + 1);
      var R2 = L.q === 1 ? Infinity : 2 * (NG - 1) * L.f / (L.q - 1);
      return [R1, R2];
    }
    function hit(p, d, zv, R) {
      if (!isFinite(R)) { var t = (zv - p[0]) / d[0]; return { q: [p[0] + t * d[0], p[1] + t * d[1]], N: [-1, 0] }; }
      var c = zv + R, ox = p[0] - c, oy = p[1], b = ox * d[0] + oy * d[1], disc = b * b - (ox * ox + oy * oy - R * R);
      if (disc < 0) return null;
      var sq = Math.sqrt(disc), t1 = -b - sq, t2 = -b + sq;
      var q1 = [p[0] + t1 * d[0], p[1] + t1 * d[1]], q2 = [p[0] + t2 * d[0], p[1] + t2 * d[1]];
      var q = Math.abs(q1[0] - zv) < Math.abs(q2[0] - zv) ? q1 : q2;
      var N = [(q[0] - c) / Math.abs(R), q[1] / Math.abs(R)];
      if (N[0] * d[0] + N[1] * d[1] > 0) N = [-N[0], -N[1]];
      return { q: q, N: N };
    }
    function refr(d, N, mu) {
      var ci = -(N[0] * d[0] + N[1] * d[1]), k = 1 - mu * mu * (1 - ci * ci);
      if (k < 0) return null;
      var a = mu * ci - Math.sqrt(k);
      return [mu * d[0] + a * N[0], mu * d[1] + a * N[1]];
    }
    function exactRay(z0, y0, u0, zend) {
      var p = [z0, y0], d = [Math.cos(u0), Math.sin(u0)], pts = [p.slice()];
      for (var i = 0; i < st.n; i++) {
        var L = st.lenses[i], R = radii(L);
        for (var s = 0; s < 2; s++) {
          var hh = hit(p, d, L.z, R[s]);
          if (!hh || Math.abs(hh.q[1]) > st.h * 1.08 + 1e-9) return { pts: pts, blocked: true };
          var nd = refr(d, hh.N, s === 0 ? 1 / NG : NG);
          if (!nd) return { pts: pts, blocked: true };
          p = hh.q; d = nd;
        }
        pts.push(p.slice());
      }
      var t = (zend - p[0]) / d[0];
      pts.push([zend, p[1] + t * d[1]]);
      return { pts: pts, p: p, d: d };
    }
    function fmt(v, k) { if (!isFinite(v)) return '∞'; var s = Math.abs(v) >= 1000 ? v.toFixed(0) : v.toFixed(k); return s.replace('-', '−'); }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';
      var M = train(), A = M[0], B = M[1], C = M[2], D = M[3];
      var z1 = st.lenses[0].z, zN = st.lenses[st.n - 1].z;
      var afocal = Math.abs(C) < 1e-9;
      var f = -1 / C, bfd = -A / C, ffd = -D / C, zHp = zN + (1 - A) / C, zH = z1 + (D - 1) / C;
      rM.set(fmt(A, 4) + ', ' + fmt(B, 2) + ' mm; ' + fmt(C, 6) + ' mm⁻¹, ' + fmt(D, 4));
      if (st.mode === 'periodic') { drawPeriodic(T, w, h, M); return; }
      rF.set(fmt(A * D - B * C, 4) + ' · ' + (afocal ? '∞ (무초점, C = 0)' : fmt(f, 2) + ' mm'));
      rB.set(afocal ? '— (무초점)' : fmt(bfd, 2) + ' mm · H ' + fmt(zH - z1, 2) + ', H′ ' + fmt(zHp - z1, 2) + ' mm');
      var s = objS(st.ot), zObj = z1 - s, img = null;
      if (isFinite(s)) {
        var Mo = mul(M, Tm(s)), sp = -Mo[1] / Mo[3];
        if (Math.abs(Mo[3]) < 1e-12) { rI.set('상이 무한히 멀다 (d = 0)'); }
        else { img = { z: zN + sp, m: Mo[0] + sp * Mo[2] }; rI.set('마지막 렌즈 뒤 ' + fmt(sp, 1) + ' mm' + (sp < 0 ? ' (허상)' : '') + ', 배율 ' + fmt(img.m, 3)); }
      } else rI.set(afocal ? '평행광 → 평행광' : '평행광 → 뒤초점 (마지막 렌즈 뒤 ' + fmt(bfd, 1) + ' mm)');
      // 보기 범위
      var zFocus = isFinite(s) ? (img ? img.z : zN + 200) : (afocal ? zN + 150 : zN + bfd);
      var zmin = z1 - 40, zmax;
      if (isFinite(s)) zmin = Math.min(zmin, Math.max(zObj, z1 - 700) - 10);
      var tgt = (zFocus > zN + 5 && zFocus < zN + 1500) ? zFocus : zN + 200;
      zmax = Math.max(zN + 60, tgt + 0.18 * (tgt - zmin));
      var top = 30, bot = h - 34, mid = (top + bot) / 2;
      var X = function (z) { return 16 + (z - zmin) / (zmax - zmin) * (w - 32); };
      var ys = (bot - top) / 2 / (st.h * 1.35);
      var Y = function (y) { return mid - y * ys; };
      // 축
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(X(zmin), Y(0)); ctx.lineTo(X(zmax), Y(0)); ctx.stroke(); ctx.setLineDash([]);
      // 광선
      var ks = [1, 2, 3, 4];
      var marg = null, zPar = isFinite(s) ? (img ? img.z : NaN) : zN + bfd;
      [-1, 1].forEach(function (sg) {
        ks.forEach(function (k, ki) {
          var yk = sg * st.h * k / 4, z0 = isFinite(s) ? Math.max(zObj, zmin) : zmin;
          var u0 = isFinite(s) ? Math.atan(yk / s) : 0;
          var y0 = isFinite(s) ? yk - Math.tan(u0) * (z1 - z0) : yk;
          var pr = paraxRay(z0, y0, isFinite(s) ? yk / s : 0, zmax);
          var col = T[COLS[ki]];
          poly(pr.pts, st.real ? T.figMuted : col, st.real ? 1.1 : 1.6, st.real ? [4, 3] : []);
          if (st.real) {
            var ex = exactRay(z0, y0, u0, zmax);
            poly(ex.pts, col, 1.6, []);
            if (k === 4 && sg === 1 && !ex.blocked) marg = ex;
          }
        });
      });
      function poly(pts, col, wd, dash) {
        ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash); ctx.beginPath();
        pts.forEach(function (p, i) { var x = X(p[0]), y = Y(Math.max(-st.h * 1.6, Math.min(st.h * 1.6, p[1]))); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        ctx.stroke(); ctx.setLineDash([]);
      }
      // 렌즈
      for (var i = 0; i < st.n; i++) {
        var L = st.lenses[i], x = X(L.z), yt = Y(st.h), yb = Y(-st.h), hw = 6;
        ctx.strokeStyle = i === st.sel ? T.figAccent : T.figBlue; ctx.lineWidth = i === st.sel ? 3 : 2.2;
        ctx.beginPath(); ctx.moveTo(x, yt); ctx.lineTo(x, yb);
        if (L.f > 0) { ctx.moveTo(x - hw, yt + hw); ctx.lineTo(x, yt); ctx.lineTo(x + hw, yt + hw); ctx.moveTo(x - hw, yb - hw); ctx.lineTo(x, yb); ctx.lineTo(x + hw, yb - hw); }
        else { ctx.moveTo(x - hw, yt - hw); ctx.lineTo(x, yt); ctx.lineTo(x + hw, yt - hw); ctx.moveTo(x - hw, yb + hw); ctx.lineTo(x, yb); ctx.lineTo(x + hw, yb + hw); }
        ctx.stroke();
        ctx.fillStyle = i === st.sel ? T.figAccent : T.figBlue; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText((i + 1) + ': ' + fmt(L.f, 0), x, yt - 12);
      }
      // 기본점 표식
      function mark(z, lab, col, up) {
        if (!(z > zmin && z < zmax)) return;
        var x = X(z);
        ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(x, Y(0) - 14); ctx.lineTo(x, Y(0) + 14); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = col; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText(lab, x, up ? Y(0) - 18 : Y(0) + 27);
      }
      if (!afocal) {
        mark(z1 - ffd, 'F', T.figInk, false); mark(zN + bfd, 'F′', T.figInk, false);
        mark(zH, 'H', T.figViolet, true); mark(zHp, 'H′', T.figViolet, true);
      }
      // 물체·상
      if (isFinite(s)) {
        ctx.fillStyle = T.figGreen; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
        if (zObj >= zmin) { ctx.beginPath(); ctx.arc(X(zObj), Y(0), 4, 0, 7); ctx.fill(); ctx.fillText('물체', X(zObj) + 4, Y(0) + 16); }
        else ctx.fillText('← 물체 (' + s.toFixed(0) + ' mm 앞)', X(zmin) + 2, Y(0) + 16);
        if (img && img.z > zmin && img.z < zmax) {
          ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(img.z), Y(0), 6, 0, 7); ctx.stroke();
          ctx.textAlign = 'center'; ctx.fillText(img.z < zN ? '허상' : '상', X(img.z), Y(0) - 12);
        }
      }
      // 실제 광선 LSA
      if (st.real && marg && !afocal && isFinite(zPar)) {
        var zc = marg.p[0] - marg.p[1] * marg.d[0] / marg.d[1];
        rL.set('축과 만나는 곳 ' + fmt(zc - zN, 2) + ' mm (근축 ' + fmt(zPar - zN, 2) + ' mm), 세로 구면 수차 ' + fmt(zPar - zc, 3) + ' mm');
      } else rL.set(st.real ? '—' : '꺼짐 (‘실제 광선’ 단추)');
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted;
      var narrow = w < 560;
      ctx.fillText(st.real ? (narrow ? '색: 스넬 법칙 · 회색 점선: 근축' : '색: 스넬 법칙 광선(높이별)  회색 점선: 근축(행렬) 광선') : '근축(행렬) 광선', 16, 16);
      if (!narrow) { ctx.textAlign = 'right'; ctx.fillText('렌즈를 끌어 옮길 수 있다', w - 16, 16); }
      ctx.textAlign = 'left'; ctx.fillText('z: ' + zmin.toFixed(0) + ' … ' + zmax.toFixed(0) + ' mm  (세로 확대)', 16, h - 10);
      view = { X: X, zmin: zmin, zmax: zmax, w: w };
    }

    function drawPeriodic(T, w, h, Mt) {
      var span = st.lenses[st.n - 1].z - st.lenses[0].z, Lc = span + st.g;
      var Mc = mul(Tm(st.g), Mt), tr = Mc[0] + Mc[3], half = tr / 2;
      var stable = Math.abs(half) <= 1 + 1e-12;
      rF.set('칸 길이 ' + Lc.toFixed(0) + ' mm (렌즈 열 ' + span.toFixed(0) + ' + g ' + st.g.toFixed(0) + ')');
      rM.set(fmt(Mc[0], 4) + ', ' + fmt(Mc[1], 1) + ' mm; ' + fmt(Mc[2], 6) + ' mm⁻¹, ' + fmt(Mc[3], 4) + ' (단위 칸)');
      rB.set('A + D = ' + fmt(tr, 4));
      rI.set(stable ? '안정 |A + D| ≤ 2, 칸당 위상 φ = ' + (Math.acos(Math.max(-1, Math.min(1, half))) * 180 / Math.PI).toFixed(1) + '°' : '불안정 |A + D| > 2');
      rL.set('주기 계에서는 근축 광선만 그린다');
      var NC = 20, y0 = st.h / 2, ys = [y0];
      // 궤적(칸 안의 렌즈마다)
      var pts = [[0, y0]], y = y0, u = 0, z = 0;
      for (var c = 0; c < NC; c++) {
        var base = c * Lc;
        for (var i = 0; i < st.n; i++) {
          var zi = base + (st.lenses[i].z - st.lenses[0].z);
          y += u * (zi - z); z = zi; pts.push([z, y]); u -= y / st.lenses[i].f;
        }
        var zn = (c + 1) * Lc; y += u * (zn - z); z = zn; pts.push([z, y]); ys.push(y);
      }
      var top = 26, h1 = h * 0.42, g0 = top + h1 + 40, h2 = h - g0 - 34;
      var Ymax = Math.max(st.h, Math.max.apply(null, ys.map(Math.abs)));
      var X = function (zz) { return 40 + zz / (NC * Lc || 1) * (w - 56); };
      var Y = function (yy) { return top + h1 / 2 - yy / Ymax * (h1 / 2 - 4); };
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('20 칸을 지나는 근축 광선 (처음 높이 ' + y0.toFixed(1) + ' mm, 각 0)', 16, 16);
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([6, 4]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(NC * Lc), Y(0)); ctx.stroke(); ctx.setLineDash([]);
      for (var c2 = 0; c2 < NC; c2++) for (var i2 = 0; i2 < st.n; i2++) {
        var xx = X(c2 * Lc + st.lenses[i2].z - st.lenses[0].z);
        ctx.strokeStyle = st.lenses[i2].f > 0 ? T.figBlue : T.figViolet; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(xx, Y(st.h * Ymax / Ymax) < top ? top : top + 4); ctx.lineTo(xx, top + h1 - 4); ctx.stroke();
      }
      ctx.strokeStyle = stable ? T.figGreen : T.figRed; ctx.lineWidth = 1.8; ctx.beginPath();
      pts.forEach(function (p, k) { if (k) ctx.lineTo(X(p[0]), Y(p[1])); else ctx.moveTo(X(p[0]), Y(p[1])); }); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
      ctx.fillText('±' + fmt(Ymax, Ymax < 100 ? 1 : 0) + ' mm', w - 16, top + 10);
      // 칸별 높이 그래프
      var Xg = function (k) { return 40 + k / NC * (w - 56); }, Yg = function (yy) { return g0 + h2 / 2 - yy / Ymax * (h2 / 2 - 4); };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(40, g0, w - 56, h2);
      ctx.beginPath(); ctx.moveTo(40, Yg(0)); ctx.lineTo(w - 16, Yg(0)); ctx.stroke();
      ys.forEach(function (yy, k) {
        ctx.strokeStyle = stable ? T.figGreen : T.figRed; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(Xg(k), Yg(0)); ctx.lineTo(Xg(k), Yg(yy)); ctx.stroke();
        ctx.fillStyle = stable ? T.figGreen : T.figRed; ctx.beginPath(); ctx.arc(Xg(k), Yg(yy), 3.2, 0, 7); ctx.fill();
      });
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('칸 n 의 끝에서 광선 높이 y_n', 40, g0 - 8);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [0, 5, 10, 15, 20].forEach(function (k) { ctx.fillText(String(k), Xg(k), g0 + h2 + 14); });
      ctx.textAlign = 'right'; ctx.fillStyle = stable ? T.figGreen : T.figRed; ctx.font = '600 13px ' + T.fontBody;
      ctx.fillText('(A + D)/2 = ' + fmt(half, 3) + (stable ? '  → 갇힘(안정)' : '  → 벗어남(불안정)'), w - 16, g0 - 8);
      view = null;
    }

    // 끌어서 렌즈 옮기기
    var view = null, drag = -1;
    cv.canvas.addEventListener('pointerdown', function (e) {
      if (!view || st.mode !== 'bench') return;
      var best = -1, bd = 14;
      for (var i = 0; i < st.n; i++) { var d = Math.abs(view.X(st.lenses[i].z) - e.offsetX); if (d < bd) { bd = d; best = i; } }
      if (best < 0) return;
      drag = best; st.sel = best; syncAll(); draw();
      try { cv.canvas.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ }
      e.preventDefault();
    });
    cv.canvas.addEventListener('pointermove', function (e) {
      if (drag < 0 || !view) return;
      var z = view.zmin + (e.offsetX - 16) / (view.w - 32) * (view.zmax - view.zmin);
      setZ(drag, z); sZ.input.value = st.lenses[drag].z; sZ.input.dispatchEvent(new Event('input'));
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) { cv.canvas.addEventListener(ev, function () { drag = -1; }); });
    cv.canvas.style.touchAction = 'pan-y';
    api.onResize(draw);
    syncAll();
    draw();
  },
});
