/* 식물생리학 2 ⑧ 뿌리 이온 흡수 실험대: 두 계(고친화·저친화) 미카엘리스–멘텐 합의 이중 등온선, 사용자가 잰 점으로 만드는 헤인스 도표,
   그리고 통로/n H⁺ 공동 수송의 열역학적 최대 농축비(전기 화학 퍼텐셜 균형)로 '이 농도에서 들어올 수 있는가'를 판정한다 */
Sims.register('mj-root-ion-uptake', {
  title: '뿌리 이온 흡수 실험대 — 이중 등온선과 구동력',
  caption: '모형: 흡수 속도 J = Jmax1·C/(Km1 + C) + Jmax2·C/(Km2 + C)(계 Ⅰ 고친화 + 계 Ⅱ 저친화, 처음 값 8·0.02 mM·20·10 mM, J 단위 µmol g⁻¹ h⁻¹). "굶김"은 계 Ⅰ 의 Jmax 를 2.5 배로 늘린다. 왼쪽 그래프는 로그 농도 축의 등온선과 두 성분이고, 가운데 헤인스 도표(C/J 대 C)는 비어 있다가 "이 농도에서 측정"을 누를 때마다 점이 쌓이며, 점이 둘 이상이면 직선 맞춤으로 Jmax(= 1/기울기)·Km(= 절편/기울기)를 읽는다. 오른쪽은 25 ℃ 에서 n 개의 H⁺ 와 함께(또는 통로로 n = 0) 들어오는 전하 z 이온의 전기 화학 퍼텐셜 균형으로 구한 최대 농축비 ln(안/밖) = n·ln10·(pH안 − pH밖) − (n + z)·F·Vm/RT 이며, 세포질 농도(K⁺ 100 mM, NO₃⁻ 5 mM)와 견주어 지금 바깥 농도에서 들어올 수 있는지(구동력의 부호)를 보여 준다. 처음 값을 바꿔 가며 어느 수송 방식이 몇 µM 까지 흡수할 수 있는지 비교해 보자. 활성 계수·표면 전위·운반체 조절은 넣지 않았다.',
  init: function (api) {
    var RTF = 25.7, LN10 = Math.LN10;
    var ION = { K: { z: 1, cin: 100, name: 'K⁺' }, N: { z: -1, cin: 5, name: 'NO₃⁻' } };
    var st = { lc: -1, vm: -120, pho: 6.0, phi: 7.3, ion: 'K', n: 0, j1: 8, k1: 0.02, j2: 20, k2: 10, starve: false };
    var pts = [];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.05 : 0.46; }, label: '이중 등온선, 측정점으로 만든 헤인스 도표, 수송 방식별 최대 농축비' });
    var ctx = cv.ctx;
    var rJ = api.readout('흡수 속도 J ');
    var rFit = api.readout('헤인스 맞춤 ');
    var rR = api.readout('최대 농축비(안/밖) ');
    var rV = api.readout('판정 ');
    function C() { return Math.pow(10, st.lc); }
    function fmtC(c) { return c >= 1 ? c.toPrecision(3) + ' mM' : (c * 1000 >= 1 ? (c * 1000).toPrecision(3) + ' µM' : (c * 1e6).toPrecision(3) + ' nM'); }
    var g1 = api.group();
    api.slider({ parent: g1, id: 'mj-root-ion-uptake-c', label: '바깥 이온 농도', min: -3, max: 2, step: 0.02, value: st.lc, format: function (v) { return fmtC(Math.pow(10, v)); }, onInput: function (v) { st.lc = v; draw(); } });
    api.slider({ parent: g1, id: 'mj-root-ion-uptake-vm', label: '막 전위 Vm (mV)', min: -200, max: -80, step: 1, value: st.vm, format: function (v) { return v.toFixed(0).replace('-', '−'); }, onInput: function (v) { st.vm = v; draw(); } });
    api.slider({ parent: g1, id: 'mj-root-ion-uptake-pho', label: '바깥 pH', min: 4.5, max: 7.5, step: 0.1, value: st.pho, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.pho = v; draw(); } });
    api.slider({ parent: g1, id: 'mj-root-ion-uptake-phi', label: '세포질 pH', min: 6.8, max: 7.8, step: 0.1, value: st.phi, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.phi = v; draw(); } });
    var g2 = api.group();
    var bI = {};
    ['K', 'N'].forEach(function (k) {
      bI[k] = api.button('이온 ' + ION[k].name, function () { st.ion = k; sync(); draw(); }, { parent: g2, toggle: true, pressed: k === st.ion });
    });
    var bN = [];
    ['통로(n = 0)', '1 H⁺', '2 H⁺', '3 H⁺'].forEach(function (lab, i) {
      bN.push(api.button(lab, function () { st.n = i; sync(); draw(); }, { parent: g2, toggle: true, pressed: i === st.n }));
    });
    function sync() {
      ['K', 'N'].forEach(function (k) { bI[k].setAttribute('aria-pressed', st.ion === k ? 'true' : 'false'); });
      bN.forEach(function (b, i) { b.setAttribute('aria-pressed', st.n === i ? 'true' : 'false'); });
    }
    var g3 = api.group();
    api.slider({ parent: g3, id: 'mj-root-ion-uptake-j1', label: '계 Ⅰ Jmax', min: 1, max: 30, step: 0.5, value: st.j1, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.j1 = v; draw(); } });
    api.slider({ parent: g3, id: 'mj-root-ion-uptake-k1', label: '계 Ⅰ Km (mM)', min: 0.005, max: 0.2, step: 0.005, value: st.k1, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.k1 = v; draw(); } });
    api.slider({ parent: g3, id: 'mj-root-ion-uptake-j2', label: '계 Ⅱ Jmax', min: 2, max: 60, step: 1, value: st.j2, format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.j2 = v; draw(); } });
    api.slider({ parent: g3, id: 'mj-root-ion-uptake-k2', label: '계 Ⅱ Km (mM)', min: 1, max: 50, step: 0.5, value: st.k2, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.k2 = v; draw(); } });
    var g4 = api.group();
    api.button('굶김(계 Ⅰ Jmax × 2.5)', function (b) { st.starve = !st.starve; b.setAttribute('aria-pressed', st.starve ? 'true' : 'false'); draw(); }, { parent: g4, toggle: true, pressed: false });
    api.button('이 농도에서 측정', function () { pts.push({ c: C(), j: J(C()) }); draw(); }, { parent: g4, primary: true });
    api.button('측정점 지우기', function () { pts = []; draw(); }, { parent: g4 });

    function J1(c) { return st.j1 * (st.starve ? 2.5 : 1) * c / (st.k1 + c); }
    function J2(c) { return st.j2 * c / (st.k2 + c); }
    function J(c) { return J1(c) + J2(c); }
    function lnRatio() { var z = ION[st.ion].z; return st.n * LN10 * (st.phi - st.pho) - (st.n + z) * st.vm / RTF; }
    function fit() {
      if (pts.length < 2) return null;
      var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
      pts.forEach(function (p) { var x = p.c, y = p.c / p.j; sx += x; sy += y; sxx += x * x; sxy += x * y; });
      var d = n * sxx - sx * sx; if (Math.abs(d) < 1e-30) return null;
      var m = (n * sxy - sx * sy) / d, b = (sy - m * sx) / n;
      return { m: m, b: b };
    }
    function sci(v) {
      if (!isFinite(v)) return '∞';
      if (v < 1000 && v >= 0.01) return v.toPrecision(3);
      var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
      return m.toFixed(1) + '×10' + String(e).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; });
    }
    function txt(s, x, y, col, al, sz, T) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (sz || 12) + 'px ' + T.fontBody; ctx.fillText(s, x, y); }
    function frame(r, T) { ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(r.x, r.y, r.w, r.h); }
    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560, c = C();
      ctx.clearRect(0, 0, W, H);
      var A, B, D;
      if (narrow) {
        var hh = (H - 270) / 2;
        A = { x: 44, y: 20, w: W - 64, h: hh - 44 };
        B = { x: 44, y: 20 + hh, w: W - 64, h: hh - 44 };
        D = { x: 14, y: 2 * hh + 14, w: W - 28, h: 254 };
      } else {
        A = { x: 48, y: 22, w: W * 0.36 - 62, h: H - 70 };
        B = { x: W * 0.36 + 44, y: 22, w: W * 0.3 - 62, h: H - 70 };
        D = { x: W * 0.66 + 10, y: 10, w: W * 0.34 - 20, h: H - 20 };
      }
      // 1. 등온선 (로그 C)
      var jm = Math.max(J(100), 10) * 1.1;
      function XA(lc) { return A.x + (lc + 3) / 5 * A.w; }
      function YA(j) { return A.y + A.h - j / jm * A.h; }
      ctx.lineWidth = 1;
      for (var e = -3; e <= 2; e++) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(XA(e), A.y); ctx.lineTo(XA(e), A.y + A.h); ctx.stroke(); txt(['1 µM', '10 µM', '0.1', '1', '10', narrow ? '100' : '100 mM'][e + 3], XA(e), A.y + A.h + 14, T.figMuted, 'center', 11, T); }
      var step = jm > 60 ? 20 : 10;
      for (var j = 0; j <= jm; j += step) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(A.x, YA(j)); ctx.lineTo(A.x + A.w, YA(j)); ctx.stroke(); txt(String(j), A.x - 5, YA(j) + 4, T.figMuted, 'right', 11, T); }
      frame(A, T);
      txt('J (µmol g⁻¹ h⁻¹)', A.x, A.y - 8, T.figInk, 'left', 12, T);
      txt('바깥 농도 (로그 눈금)', A.x + A.w / 2, A.y + A.h + 29, T.figInk, 'center', 12, T);
      [[J1, T.figBlue, [5, 3]], [J2, T.figAmber, [5, 3]], [J, T.figInk, []]].forEach(function (q) {
        ctx.strokeStyle = q[1]; ctx.lineWidth = q[2].length ? 1.6 : 2.4; ctx.setLineDash(q[2]); ctx.beginPath();
        for (var i = 0; i <= 200; i++) { var lc = -3 + 5 * i / 200, y = YA(q[0](Math.pow(10, lc))); if (i) ctx.lineTo(XA(lc), y); else ctx.moveTo(XA(lc), y); }
        ctx.stroke();
      });
      ctx.setLineDash([]);
      txt('계 Ⅰ', A.x + 8, A.y + 16, T.figBlue, 'left', 11, T);
      txt('계 Ⅱ', A.x + 8, A.y + 30, T.figAmber, 'left', 11, T);
      txt('합', A.x + 8, A.y + 44, T.figInk, 'left', 11, T);
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(XA(st.lc), YA(J(c)), 5, 0, 7); ctx.fill();
      // 2. 헤인스 도표
      txt('C/J', B.x, B.y - 8, T.figInk, 'left', 12, T);
      txt('C (mM)', B.x + B.w / 2, B.y + B.h + 29, T.figInk, 'center', 12, T);
      frame(B, T);
      if (!pts.length) {
        txt('측정점이 없다', B.x + B.w / 2, B.y + B.h / 2 - 8, T.figMuted, 'center', 12, T);
        txt('"이 농도에서 측정"', B.x + B.w / 2, B.y + B.h / 2 + 10, T.figMuted, 'center', 12, T);
      } else {
        var xm = 0, ym = 0;
        pts.forEach(function (p) { xm = Math.max(xm, p.c); ym = Math.max(ym, p.c / p.j); });
        xm *= 1.15; ym *= 1.2;
        function XB(x) { return B.x + x / xm * B.w; }
        function YB(y) { return B.y + B.h - y / ym * B.h; }
        txt('0', B.x, B.y + B.h + 14, T.figMuted, 'center', 11, T);
        txt(xm.toPrecision(2), B.x + B.w, B.y + B.h + 14, T.figMuted, 'right', 11, T);
        txt(ym.toPrecision(2), B.x - 4, B.y + 10, T.figMuted, 'right', 11, T);
        var f = fit();
        if (f) {
          ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y, B.w, B.h); ctx.clip();
          ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(XB(0), YB(f.b)); ctx.lineTo(XB(xm), YB(f.b + f.m * xm)); ctx.stroke(); ctx.restore();
        }
        pts.forEach(function (p) { ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(XB(p.c), YB(p.c / p.j), 4.5, 0, 7); ctx.fill(); });
      }
      var f2 = fit();
      if (!f2) rFit.set(pts.length ? '점을 하나 더' : '측정점 없음');
      else if (f2.m <= 0) rFit.set('기울기 ≤ 0 — 맞춤 불가');
      else rFit.set('Jmax ≈ ' + (1 / f2.m).toPrecision(3) + ', Km ≈ ' + (f2.b / f2.m).toPrecision(3) + ' mM (점 ' + pts.length + '개)');
      // 3. 열역학
      var ion = ION[st.ion], lr = lnRatio(), ratio = Math.exp(lr), inMax = c * ratio, cmin = ion.cin / ratio;
      var ok = inMax > ion.cin;
      var lines = [
        [ion.name + ' · ' + (st.n ? st.n + ' H⁺ 공동 수송' : '통로(n = 0)'), T.figInk, 13],
        ['ln(안/밖) = ' + (st.n * LN10 * (st.phi - st.pho)).toFixed(2) + ' (pH 차) + ' + (-(st.n + ion.z) * st.vm / RTF).toFixed(2) + ' (전위)', T.figMuted, 11],
        ['전하 합 n + z = ' + (st.n + ion.z) + (st.n + ion.z === 0 ? ' → 막 전위의 몫 없음' : ''), T.figMuted, 11],
        ['최대 농축비  ' + sci(ratio), T.figInk, 13],
        ['안에서 도달 가능한 최대  ' + (inMax >= 1e4 ? sci(inMax) + ' mM' : fmtC(inMax)), T.figInk, 12],
        ['세포질 농도  ' + ion.cin + ' mM', T.figInk, 12],
        ['들어올 수 있는 바깥 최저 농도  ' + (cmin < 1e-6 ? sci(cmin * 1e6) + ' nM' : fmtC(cmin)), T.figInk, 12]
      ];
      var ly = D.y + 18;
      lines.forEach(function (l) { txt(l[0], D.x, ly, l[1], 'left', l[2], T); ly += l[2] + 8; });
      // 판정 상자
      ly += 4;
      ctx.fillStyle = ok ? T.figGreen : T.figRed; ctx.globalAlpha = 0.14; ctx.fillRect(D.x, ly, D.w, 46); ctx.globalAlpha = 1;
      ctx.strokeStyle = ok ? T.figGreen : T.figRed; ctx.lineWidth = 1.4; ctx.strokeRect(D.x, ly, D.w, 46);
      txt(ok ? '구동력 > 0 : 이 농도에서 들어올 수 있다' : '구동력 < 0 : 이 방식으로는 못 들어온다', D.x + 8, ly + 19, ok ? T.figGreen : T.figRed, 'left', 12, T);
      txt('바깥 ' + fmtC(c) + ' vs 최저 ' + (cmin < 1e-6 ? sci(cmin * 1e6) + ' nM' : fmtC(cmin)), D.x + 8, ly + 37, T.figInk, 'left', 11, T);
      // 로그 농도 띠: 최저 농도 위치
      var by = ly + 66, bw = D.w;
      if (by + 30 < D.y + D.h) {
        function XD(lc) { return D.x + (Math.max(-9, Math.min(2, lc)) + 9) / 11 * bw; }
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(D.x, by); ctx.lineTo(D.x + bw, by); ctx.stroke();
        [-9, -6, -3, 0, 2].forEach(function (e) { ctx.beginPath(); ctx.moveTo(XD(e), by - 3); ctx.lineTo(XD(e), by + 3); ctx.stroke(); txt(e === -9 ? '1 nM' : e === -6 ? '1 µM' : e === -3 ? '1 mM' : e === 0 ? '1 M' : '', XD(e), by + 16, T.figMuted, 'center', 10, T); });
        var lcm = Math.log10(cmin) - 3, lcc = st.lc - 3; // mM → M
        ctx.fillStyle = T.figRed; ctx.fillRect(D.x, by - 5, XD(lcm) - D.x, 4);
        ctx.fillStyle = T.figGreen; ctx.fillRect(XD(lcm), by - 5, D.x + bw - XD(lcm), 4);
        ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.moveTo(XD(lcc), by - 7); ctx.lineTo(XD(lcc) - 5, by - 15); ctx.lineTo(XD(lcc) + 5, by - 15); ctx.closePath(); ctx.fill();
      }
      rJ.set(J(c).toFixed(2) + ' (계 Ⅰ ' + J1(c).toFixed(2) + ' + 계 Ⅱ ' + J2(c).toFixed(2) + ')');
      rR.set(sci(ratio));
      rV.set(ok ? '들어올 수 있다' : '못 들어온다');
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    draw();
  }
});
