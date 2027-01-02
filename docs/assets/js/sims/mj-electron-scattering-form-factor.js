/* 핵·입자물리학 1 원자핵의 성질: 전자 산란과 형상 인자 — 전하 분포(고른 구·페르미 분포)의 크기와 표면 두께,
   전자 에너지를 바꾸며 ρ(r), |F(q)|², 미분 단면적(모트 × |F|²)의 회절 극소가 어떻게 움직이는지 본다 */
Sims.register('mj-electron-scattering-form-factor', {
  title: '전자 산란과 형상 인자 — 전하 분포에서 회절 극소로',
  caption: '전하 분포 모양(고른 구 또는 페르미 분포)과 그 크기 R(또는 반밀도 반지름 c)·표면 두께 a, 전자 에너지 E 를 바꾸어 보자. ' +
    '왼쪽은 정규화된 전하 밀도 ρ_c(r)(∫ρ_c d³r = 1), 가운데는 그 푸리에 변환인 형상 인자 |F(q)|²(로그 눈금), 오른쪽은 각 θ 에 따른 미분 단면적 dσ/dΩ = 모트 × |F(q)|²(실선)와 점전하의 모트 단면적(점선)이다. ' +
    '핵이 커지면 극소가 작은 q 로, E 를 키우면 같은 q 가 작은 각에 오므로 극소가 작은 각으로 옮겨 간다. 표면이 흐릿할수록(a 가 클수록) 큰 q 의 극대가 빨리 작아진다. ' +
    '물질 단추는 ¹²C·⁴⁰Ca·²⁰⁸Pb 의 rms 반지름(2.47, 3.48, 5.50 fm)에 맞춘 값을 넣는다. 1차 보른 근사이고 되튐(E′/E)은 무시했다. 무거운 핵에서는 쿨롱 퍼텐셜이 약하지 않아 실제 자료의 극소가 0 까지 내려가지 않고 메워진다.',
  init: function (api) {
    var HBARC = 197.327, ALPHA = 1 / 137.036;
    var NUC = { C: { Z: 6, rms: 2.47, a: 0.42, lab: '¹²C' }, Ca: { Z: 20, rms: 3.48, a: 0.54, lab: '⁴⁰Ca' }, Pb: { Z: 82, rms: 5.50, a: 0.546, lab: '²⁰⁸Pb' } };
    var st = { model: 'fermi', nuc: 'C', Z: 6, R: 3.19, c: 2.3, a: 0.42, E: 500 };
    if (api.__test) api.__test.st = st;
    var NR = 700;
    function rho(r) { return st.model === 'uniform' ? (r < st.R ? 1 : 0) : 1 / (1 + Math.exp((r - st.c) / st.a)); }
    function rmax() { return st.model === 'uniform' ? st.R : st.c + 14 * st.a; }
    var tab = null;      // 정규화된 ρ_c 표
    function build() {
      var rm = rmax(), h = rm / NR, r = [], p = [], s = 0, s2 = 0;
      for (var i = 0; i <= NR; i++) { var x = i * h; r.push(x); p.push(rho(x)); }
      for (i = 0; i <= NR; i++) { var w = (i === 0 || i === NR) ? 1 : (i % 2 ? 4 : 2); s += w * 4 * Math.PI * r[i] * r[i] * p[i]; s2 += w * 4 * Math.PI * Math.pow(r[i], 4) * p[i]; }
      s *= h / 3; s2 *= h / 3;
      for (i = 0; i <= NR; i++) p[i] /= s;
      tab = { r: r, p: p, h: h, rms: Math.sqrt(s2 / s) };
    }
    function FF(q) {
      if (q < 1e-6) return 1;
      if (st.model === 'uniform') { var x = q * st.R; return 3 * (Math.sin(x) - x * Math.cos(x)) / (x * x * x); }
      var s = 0, r = tab.r, p = tab.p;
      for (var i = 0; i <= NR; i++) { var w = (i === 0 || i === NR) ? 1 : (i % 2 ? 4 : 2); s += w * p[i] * r[i] * Math.sin(q * r[i]); }
      return 4 * Math.PI / q * s * tab.h / 3;
    }
    function minima(qmax) {
      var out = [], prev = FF(0.005), qp = 0.005;
      for (var q = 0.01; q <= qmax; q += 0.005) {
        var v = FF(q);
        if (prev * v < 0) { var a = qp, b = q, fa = prev; for (var k = 0; k < 40; k++) { var m = (a + b) / 2, fm = FF(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } out.push((a + b) / 2); }
        prev = v; qp = q;
      }
      return out;
    }
    function mott(th) { var s = Math.sin(th / 2), c = Math.cos(th / 2); var A = st.Z * ALPHA * HBARC / (2 * st.E); return A * A * c * c / Math.pow(s, 4) * 10; }  // mb/sr
    function qOf(th) { return 2 * st.E * Math.sin(th / 2) / HBARC; }
    function thOf(q) { var s = q * HBARC / (2 * st.E); return s <= 1 ? 2 * Math.asin(s) : NaN; }
    function cForRms(rms, a) {   // 페르미 분포의 rms 가 주어진 값이 되는 c (이분법)
      var save = [st.model, st.c, st.a]; st.model = 'fermi'; st.a = a;
      var lo = 0.05, hi = 12;
      for (var k = 0; k < 60; k++) { st.c = (lo + hi) / 2; build(); if (tab.rms > rms) hi = st.c; else lo = st.c; }
      var c = st.c; st.model = save[0]; st.c = save[1]; st.a = save[2]; return c;
    }
    if (api.__test) api.__test.f = { FF: FF, minima: minima, build: build, thOf: thOf, mott: mott, cForRms: cForRms, tab: function () { return tab; } };

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.42; }, label: '전하 분포 ρ(r), 형상 인자 |F(q)|², 미분 단면적 그래프' });
    var ctx = cv.ctx;
    var rRms = api.readout('rms 반지름(분포에서)');
    var rQ1 = api.readout('첫 극소 q₁');
    var rReq = api.readout('4.493/q₁ · √(5/3) r_rms');
    var rTh = api.readout('첫 극소의 각 θ₁ (이 E 에서)');

    var g1 = api.group();
    var bU = api.button('고른 구', function () { setModel('uniform'); }, { parent: g1, toggle: true, pressed: false });
    var bF = api.button('페르미 분포', function () { setModel('fermi'); }, { parent: g1, toggle: true, pressed: true });
    var g2 = api.group(), nb = {};
    Object.keys(NUC).forEach(function (k) { nb[k] = api.button(NUC[k].lab, function () { setNuc(k); }, { parent: g2, toggle: true, pressed: k === 'C' }); });
    var sR = api.slider({ id: 'mj-electron-scattering-form-factor-r', label: '반지름 R 또는 c (fm)', min: 0.5, max: 8, step: 0.01, value: st.c, format: function (v) { return v.toFixed(2) + ' fm'; }, onInput: function (v) { if (st.model === 'uniform') st.R = v; else st.c = v; update(); } });
    var sA = api.slider({ id: 'mj-electron-scattering-form-factor-a', label: '표면 두께 a (페르미)', min: 0.1, max: 1.0, step: 0.002, value: st.a, format: function (v) { return v.toFixed(3) + ' fm'; }, onInput: function (v) { st.a = v; update(); } });
    var sE = api.slider({ id: 'mj-electron-scattering-form-factor-e', label: '전자 에너지 E', min: 100, max: 800, step: 10, value: st.E, format: function (v) { return v.toFixed(0) + ' MeV'; }, onInput: function (v) { st.E = v; draw(); } });

    function setModel(m) {
      st.model = m; bU.setAttribute('aria-pressed', m === 'uniform' ? 'true' : 'false'); bF.setAttribute('aria-pressed', m === 'fermi' ? 'true' : 'false');
      var v = m === 'uniform' ? st.R : st.c; sR.set(v); if (m === 'uniform') st.R = v; else st.c = v;   // 슬라이더 눈금으로 반올림되지 않게 정확한 값을 다시 넣는다
      update();
    }
    function setNuc(k) {
      var n = NUC[k]; st.nuc = k; st.Z = n.Z;
      st.R = Math.sqrt(5 / 3) * n.rms; st.a = n.a; st.c = cForRms(n.rms, n.a);
      Object.keys(nb).forEach(function (j) { nb[j].setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
      var R = st.R, c = st.c, a = st.a;
      sA.set(a); sR.set(st.model === 'uniform' ? R : c); st.R = R; st.c = c; st.a = a;
      update();
    }
    if (api.__test) { api.__test.setNuc = setNuc; api.__test.setModel = setModel; api.__test.ro = function () { return last; }; }

    var mins = [], last = {};
    function update() { build(); mins = minima(3.0); draw(); }

    function panel(i) {
      var w = cv.w, h = cv.h;
      if (w < 560) { var hh = (h - 20) / 3; return { x: 52, y: 14 + i * hh, w: w - 66, h: hh - 52 }; }
      var pw = (w - 30) / 3; return { x: 10 + i * pw + 50, y: 16, w: pw - 62, h: h - 64 };
    }
    function logAxis(T, p, lo, hi, Y) {
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      for (var k = Math.ceil(lo); k <= Math.floor(hi); k++) {
        var y = Y(Math.pow(10, k));
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(p.x, y); ctx.lineTo(p.x + p.w, y); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.fillText(k === 0 ? '1' : '10' + supr(k), p.x - 4, y + 4);
      }
    }
    function supr(k) { var m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(k).split('').map(function (c) { return m[c]; }).join(''); }
    function frame(T, p, xl, yl) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText(xl, p.x + p.w / 2, p.y + p.h + 30);
      ctx.save(); ctx.translate(p.x - 38, p.y + p.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(yl, 0, 0); ctx.restore();
    }
    function xticks(T, p, x0, x1, step, X, fmt) {
      ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      for (var v = x0; v <= x1 + 1e-9; v += step) ctx.fillText(fmt ? fmt(v) : String(+v.toFixed(2)), X(v), p.y + p.h + 14);
    }

    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      // ① ρ(r)
      var p = panel(0), RM = 10, pmax = 0;
      tab.p.forEach(function (v) { pmax = Math.max(pmax, v); });
      var ytop = pmax * 1.15;
      var X = function (r) { return p.x + r / RM * p.w; }, Y = function (v) { return p.y + p.h - v / ytop * p.h; };
      ctx.fillStyle = T.figSoftBlue; ctx.beginPath(); ctx.moveTo(X(0), Y(0));
      for (var i = 0; i <= 200; i++) { var r = RM * i / 200; var v = r <= tab.r[NR] ? interp(r) : 0; ctx.lineTo(X(r), Y(v)); }
      ctx.lineTo(X(RM), Y(0)); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      for (i = 0; i <= 400; i++) { r = RM * i / 400; v = r <= tab.r[NR] ? interp(r) : 0; if (i) ctx.lineTo(X(r), Y(v)); else ctx.moveTo(X(r), Y(v)); }
      ctx.stroke();
      ctx.strokeStyle = T.figRed; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(X(tab.rms), p.y); ctx.lineTo(X(tab.rms), p.y + p.h); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('r_rms', X(tab.rms) + 3, p.y + p.h - 6);
      frame(T, p, 'r (fm)', 'ρ_c (fm⁻³)'); xticks(T, p, 0, 10, 2, X);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.font = '12px ' + T.fontBody;
      ctx.fillText((st.model === 'uniform' ? '고른 구' : '페르미 분포') + ', Z = ' + st.Z, p.x + p.w - 4, p.y + 14);
      if (st.model === 'fermi') ctx.fillText('c = ' + st.c.toFixed(2) + ', a = ' + st.a.toFixed(2) + ' fm', p.x + p.w - 4, p.y + 29); else ctx.fillText('R = ' + st.R.toFixed(2) + ' fm', p.x + p.w - 4, p.y + 29);
      // ② |F|²
      p = panel(1);
      var lo = -7, hi = 0, QM = 3;
      X = function (q) { return p.x + q / QM * p.w; };
      Y = function (v) { var l = Math.log(Math.max(v, Math.pow(10, lo))) / Math.LN10; return p.y + p.h - (l - lo) / (hi - lo) * p.h; };
      logAxis(T, p, lo, hi, Y);
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.beginPath();
      for (i = 0; i <= 360; i++) { var q = QM * i / 360, f = FF(q); if (i) ctx.lineTo(X(q), Y(f * f)); else ctx.moveTo(X(q), Y(f * f)); }
      ctx.stroke();
      mins.forEach(function (m, j) { ctx.fillStyle = j === 0 ? T.figRed : T.figMuted; ctx.beginPath(); ctx.moveTo(X(m), p.y + p.h - 1); ctx.lineTo(X(m) - 5, p.y + p.h + 7); ctx.lineTo(X(m) + 5, p.y + p.h + 7); ctx.closePath(); ctx.fill(); });
      // 측정할 수 있는 q 범위(θ ≤ 120°)
      var qm = qOf(120 * Math.PI / 180);
      if (qm < QM) { ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.6; ctx.fillRect(X(qm), p.y, p.x + p.w - X(qm), p.h); ctx.globalAlpha = 1; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.font = '11px ' + T.fontBody; ctx.fillText('θ > 120°', p.x + p.w - 4, p.y + p.h - 6); }
      frame(T, p, 'q (fm⁻¹)', '|F(q)|²'); xticks(T, p, 0, 3, 0.5, X);
      // ③ dσ/dΩ
      p = panel(2);
      var t0 = 10, t1 = 120, vals = [], mv = [];
      for (i = 0; i <= 330; i++) { var th = (t0 + (t1 - t0) * i / 330) * Math.PI / 180; var mo = mott(th), ff = FF(qOf(th)); vals.push(mo * ff * ff); mv.push(mo); }
      var top = Math.ceil(Math.log(Math.max.apply(null, mv)) / Math.LN10), bot = top - 9;
      X = function (t) { return p.x + (t - t0) / (t1 - t0) * p.w; };
      Y = function (v) { var l = Math.log(Math.max(v, Math.pow(10, bot))) / Math.LN10; return p.y + p.h - (l - bot) / (top - bot) * p.h; };
      logAxis(T, p, bot, top, Y);
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.beginPath();
      mv.forEach(function (v, k) { var t = t0 + (t1 - t0) * k / 330; if (k) ctx.lineTo(X(t), Y(v)); else ctx.moveTo(X(t), Y(v)); }); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      vals.forEach(function (v, k) { var t = t0 + (t1 - t0) * k / 330; if (k) ctx.lineTo(X(t), Y(v)); else ctx.moveTo(X(t), Y(v)); }); ctx.stroke();
      mins.forEach(function (m, j) { var t = thOf(m) * 180 / Math.PI; if (!(t >= t0 && t <= t1)) return; ctx.fillStyle = j === 0 ? T.figRed : T.figMuted; ctx.beginPath(); ctx.moveTo(X(t), p.y + p.h - 1); ctx.lineTo(X(t) - 5, p.y + p.h + 7); ctx.lineTo(X(t) + 5, p.y + p.h + 7); ctx.closePath(); ctx.fill(); });
      frame(T, p, '산란각 θ (도)', 'dσ/dΩ (mb/sr)'); xticks(T, p, 20, 120, 20, X);
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted; ctx.fillText('점선: 모트(점전하)', p.x + p.w - 4, p.y + 13);
      ctx.fillStyle = T.figBlue; ctx.fillText('실선: 모트 × |F|²', p.x + p.w - 4, p.y + 27);
      ctx.fillStyle = T.figInk; ctx.fillText('E = ' + st.E + ' MeV', p.x + p.w - 4, p.y + 41);
      // 읽기 값
      last.rms = tab.rms; last.q1 = mins[0]; last.th1 = mins.length ? thOf(mins[0]) * 180 / Math.PI : NaN;
      rRms.set(tab.rms.toFixed(2) + ' fm');
      rQ1.set(mins.length ? mins[0].toFixed(3) + ' fm⁻¹' : '3 fm⁻¹ 안에 없음');
      rReq.set(mins.length ? (4.493 / mins[0]).toFixed(2) + ' fm · ' + (Math.sqrt(5 / 3) * tab.rms).toFixed(2) + ' fm' : '–');
      rTh.set(mins.length ? (isFinite(last.th1) ? last.th1.toFixed(1) + '°' : '이 에너지로는 닿지 않음') : '–');
    }
    function interp(r) { var i = Math.min(NR - 1, Math.floor(r / tab.h)), t = r / tab.h - i; return tab.p[i] * (1 - t) + tab.p[i + 1] * t; }

    setNuc('C');
    api.onResize(draw);
  },
});
