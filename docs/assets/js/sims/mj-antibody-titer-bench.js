/* immun-7 ⑧·⑫ 항체 역가·반감기 실험대 — 분비 속도와 반감기가 정하는 정상 상태, 그리고 접종 간격 */
Sims.register('mj-antibody-titer-bench', {
  title: '항체 역가·반감기 실험대 — 생산과 소실의 수지',
  caption: '분비 속도 r, 항체 반감기, 형질 세포 수와 그 반감기를 바꾸고 2차 투여 시점을 옮겨 보자. ' +
    '혈청 농도는 늘 그때의 정상 상태 C(ss) = rN/(Nₐ·k·V) 를 뒤쫓으며, 생산이 줄면 반감기를 따라 내려간다. ' +
    '‘접종 간격 훑기’는 2차 투여를 30~720일 사이로 옮겨 가며 투여 직전의 최저 농도를 모아 그린다. ' +
    '수동으로 받은 항체는 따로 그려 간섭이 사라지는 시점과 방어가 비는 시점 사이의 ‘창’을 보인다. ' +
    '가정: 분포 부피 V = 3.0 L 로 고정했고(IgG 는 절반 가까이가 혈관 밖에 있으므로 실제 V 는 더 크다), 항체 몰질량은 150 kDa 이다. ' +
    '투여 때마다 수명 짧은 형질 세포와 장수 형질 세포가 한꺼번에 생겨 각각 반감기 3일과 슬라이더 값으로 줄어든다고 보았다(실제로는 배중심에서 몇 주에 걸쳐 나온다). ' +
    '잠복기·친화도 성숙·항체의 되먹임은 넣지 않았고, 수동 항체의 간섭 수준은 본문 ⑫를 따라 1:16 으로 두었다. 모두 설명용 모형이다.',
  init: function (api) {
    var ID = 'mj-ab-titer', NA = 6.022e23, V = 3.0, MW = 1.5e5, TS = 3.0, TEND = 900;
    var st = { t1: 0, t2: 180, ns: 2.0e7, nl: 4.0e6, r: 2000, tab: 21, tpl: 200, thr: 1.0, pas: 128 };
    var scan = null;

    function k() { return Math.LN2 / st.tab; }                 // 항체 소실 (1/일)
    function q0(n) { return st.r * 86400 * n / NA; }           // mol/일
    // 한 무리(처음 수 n, 반감기 th)가 t_d 에 생겼을 때의 농도 기여 (mol/L)
    function part(t, td, n, th) {
      if (t < td) return 0;
      var tau = t - td, lam = Math.LN2 / th, K = k(), a = q0(n) / V;
      if (Math.abs(K - lam) < 1e-9) return a * tau * Math.exp(-K * tau);
      return a * (Math.exp(-lam * tau) - Math.exp(-K * tau)) / (K - lam);
    }
    function conc(t, t2) {                                      // M
      var d = [st.t1, t2 === undefined ? st.t2 : t2], c = 0;
      for (var i = 0; i < d.length; i++) { c += part(t, d[i], st.ns, TS) + part(t, d[i], st.nl, st.tpl); }
      return c;
    }
    function cells(t, t2) {
      var d = [st.t1, t2 === undefined ? st.t2 : t2], s = 0, l = 0;
      for (var i = 0; i < d.length; i++) {
        if (t >= d[i]) { s += st.ns * Math.pow(0.5, (t - d[i]) / TS); l += st.nl * Math.pow(0.5, (t - d[i]) / st.tpl); }
      }
      return { s: s, l: l };
    }
    function css(t, t2) { var c = cells(t, t2); return q0(c.s + c.l) / (V * k()); }
    function nM(c) { return c * 1e9; }
    function passive(t) { return st.pas * Math.pow(0.5, t / st.tab); }   // 역가(희석 배수)
    function cross(f, lo, hi) {                                 // f 가 0 을 지나는 시각(단조 감소 구간)
      for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
      return (lo + hi) / 2;
    }
    function below() {                                          // 2차 투여 뒤 문턱 아래로 내려가는 시각
      var t = Math.max(st.t2, st.t1) + 1, prev = nM(conc(t));
      for (; t <= TEND; t += 0.5) { var v = nM(conc(t)); if (prev >= st.thr && v < st.thr) return t; prev = v; }
      return null;
    }
    function trough(t2) {                                       // 2차 투여 직전의 최저 농도
      var lo = st.t1 + 1, m = Infinity;
      for (var t = lo; t <= t2; t += 1) { var v = nM(conc(t, t2)); if (v < m) m = v; }
      return m;
    }
    function runScan() { var p = []; for (var d = 30; d <= 720; d += 15) p.push({ d: d, v: trough(st.t1 + d) }); scan = p; }

    // ── 그리기 ──
    var can = api.canvas({ aspect: function (w) { return w < 560 ? 3.3 : 1.0; }, label: '형질 세포 수, 혈청 농도와 정상 상태, 수동 항체의 감쇠와 창, 접종 간격에 따른 최저 농도' });
    var ctx = can.ctx, T, SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    function sup(e) { return String(e).split('').map(function (c) { return c === '-' ? '⁻' : SUP[+c]; }).join(''); }
    function p10(v) { var e = Math.round(Math.log10(v)); return e >= 0 && e <= 3 ? String(Math.round(v)) : '10' + sup(e); }
    function txt(s, x, y, o) { o = o || {}; ctx.font = (o.b ? 'bold ' : '') + (o.z || 12) + 'px ' + T.fontBody; ctx.fillStyle = o.c || T.figInk; ctx.textAlign = o.a || 'left'; ctx.fillText(s, x, y); }
    function seg(x1, y1, x2, y2, c, w, d) { ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1; ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
    function frame(b, s) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(b.x, b.y, b.w, b.h); txt(s, b.x - 30, b.y - 9, { b: 1, z: 13 }); }
    function clipCurve(b, f, c, w, d) {
      ctx.save(); ctx.beginPath(); ctx.rect(b.x - 1, b.y - 1, b.w + 2, b.h + 2); ctx.clip(); ctx.beginPath(); ctx.setLineDash(d || []);
      for (var i = 0; i <= 300; i++) { var y = f(i / 300); if (i) ctx.lineTo(b.x + b.w * i / 300, y); else ctx.moveTo(b.x, y); }
      ctx.strokeStyle = c; ctx.lineWidth = w || 2.4; ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    }
    function taxis(b) {
      for (var d = 0; d <= TEND; d += 150) { var x = b.x + b.w * d / TEND; seg(x, b.y, x, b.y + b.h, T.figLine, 0.35); txt(String(d), x, b.y + b.h + 16, { a: 'center', z: 11, c: T.figMuted }); }
      txt('1차 투여부터의 날짜(일)', b.x + b.w / 2, b.y + b.h + 32, { a: 'center' });
    }
    function doses(b) {
      [st.t1, st.t2].forEach(function (d, i) {
        var x = b.x + b.w * d / TEND; seg(x, b.y, x, b.y + b.h, T.figRed, 1.4, [4, 3]);
        txt((i ? '2차' : '1차'), x + 4, b.y + 13, { z: 11, b: 1, c: T.figRed });
      });
    }
    function pCells(b) {
      frame(b, '살아 있는 형질 세포 수(로그)');
      var LO = 3, HI = 8, Y = function (v) { return b.y + b.h - b.h * (Math.log10(Math.max(v, 1e-3)) - LO) / (HI - LO); };
      for (var e = LO; e <= HI; e++) { seg(b.x, Y(Math.pow(10, e)), b.x + b.w, Y(Math.pow(10, e)), T.figLine, 0.35); txt('10' + sup(e), b.x - 6, Y(Math.pow(10, e)) + 4, { a: 'right', z: 11, c: T.figMuted }); }
      taxis(b); doses(b);
      clipCurve(b, function (u) { return Y(cells(u * TEND).s); }, T.figAmber, 2.2, [6, 4]);
      clipCurve(b, function (u) { return Y(cells(u * TEND).l); }, T.figBlue, 2.4);
      txt('수명 짧은 형질 세포', b.x + b.w - 6, b.y + b.h - 26, { a: 'right', z: 11, b: 1, c: T.figAmber });
      txt('장수 형질 세포', b.x + b.w - 6, b.y + b.h - 10, { a: 'right', z: 11, b: 1, c: T.figBlue });
    }
    function pConc(b) {
      frame(b, '혈청 농도와 그때의 정상 상태(로그)');
      var LO = -3, HI = 3, Y = function (v) { return b.y + b.h - b.h * (Math.log10(Math.max(v, 1e-6)) - LO) / (HI - LO); };
      for (var e = LO; e <= HI; e++) { seg(b.x, Y(Math.pow(10, e)), b.x + b.w, Y(Math.pow(10, e)), T.figLine, 0.35); txt(p10(Math.pow(10, e)), b.x - 6, Y(Math.pow(10, e)) + 4, { a: 'right', z: 11, c: T.figMuted }); }
      taxis(b); doses(b);
      seg(b.x, Y(st.thr), b.x + b.w, Y(st.thr), T.figGreen, 1.6, [5, 4]);
      txt('방어 문턱', b.x + 5, Y(st.thr) - 5, { z: 11, b: 1, c: T.figGreen });
      clipCurve(b, function (u) { return Y(nM(css(u * TEND))); }, T.figViolet, 1.8, [5, 4]);
      clipCurve(b, function (u) { return Y(nM(conc(u * TEND))); }, T.figBlue, 2.6);
      txt('농도 C (nM)', b.x + b.w - 6, b.y + b.h - 26, { a: 'right', z: 11, b: 1, c: T.figBlue });
      txt('정상 상태 C(ss) = rN/(Nₐ·k·V)', b.x + b.w - 6, b.y + b.h - 10, { a: 'right', z: 11, b: 1, c: T.figViolet });
      var tb = below();
      if (tb) { var x = b.x + b.w * tb / TEND; seg(x, b.y, x, Y(st.thr), T.figGreen, 1.8); txt(Math.round(tb) + '일에 문턱 아래', x - 4, b.y + 32, { a: 'right', z: 11, b: 1, c: T.figGreen }); }
    }
    function pPassive(b) {
      frame(b, '수동으로 받은 항체와 ‘창’');
      var LO = 0, HI = 12, Y = function (v) { return b.y + b.h - b.h * (Math.log2(Math.max(v, 1)) - LO) / (HI - LO); };
      for (var e = 0; e <= 12; e += 2) { seg(b.x, Y(Math.pow(2, e)), b.x + b.w, Y(Math.pow(2, e)), T.figLine, 0.35); txt('1:' + Math.pow(2, e), b.x - 6, Y(Math.pow(2, e)) + 4, { a: 'right', z: 11, c: T.figMuted }); }
      var TE = 400;
      for (var d = 0; d <= TE; d += 100) { var x = b.x + b.w * d / TE; seg(x, b.y, x, b.y + b.h, T.figLine, 0.35); txt(String(d), x, b.y + b.h + 16, { a: 'center', z: 11, c: T.figMuted }); }
      txt('출생부터의 날짜(일)', b.x + b.w / 2, b.y + b.h + 32, { a: 'center' });
      var ITF = 16, DEF = 4;
      [[ITF, T.figAmber, '간섭이 사라지는 수준 1:16'], [DEF, T.figGreen, '방어가 비는 수준 1:4']].forEach(function (p) {
        seg(b.x, Y(p[0]), b.x + b.w, Y(p[0]), p[1], 1.4, [5, 4]); txt(p[2], b.x + b.w - 6, Y(p[0]) - 5, { a: 'right', z: 11, b: 1, c: p[1] });
      });
      var t1 = st.pas > ITF ? cross(function (t) { return passive(t) - ITF; }, 0, 4000) : 0;
      var t2 = st.pas > DEF ? cross(function (t) { return passive(t) - DEF; }, 0, 4000) : 0;
      if (t2 > t1) {
        var xa = b.x + b.w * Math.min(t1, TE) / TE, xb = b.x + b.w * Math.min(t2, TE) / TE;
        ctx.fillStyle = T.figTeal; ctx.globalAlpha = 0.18; ctx.fillRect(xa, b.y, Math.max(xb - xa, 1), b.h); ctx.globalAlpha = 1;
        txt('창', (xa + xb) / 2, b.y + 16, { a: 'center', z: 12, b: 1, c: T.figTeal });
      }
      clipCurve(b, function (u) { return Y(passive(u * TE)); }, T.figRed, 2.6);
      txt('수동 항체의 역가', b.x + b.w - 6, b.y + 16, { a: 'right', z: 11, b: 1, c: T.figRed });
    }
    function pScan(b) {
      frame(b, '2차 투여 간격과 투여 직전의 최저 농도');
      var LO = -3, HI = 2, Y = function (v) { return b.y + b.h - b.h * (Math.log10(Math.max(v, 1e-6)) - LO) / (HI - LO); };
      for (var e = LO; e <= HI; e++) { seg(b.x, Y(Math.pow(10, e)), b.x + b.w, Y(Math.pow(10, e)), T.figLine, 0.35); txt(p10(Math.pow(10, e)), b.x - 6, Y(Math.pow(10, e)) + 4, { a: 'right', z: 11, c: T.figMuted }); }
      for (var d = 0; d <= 720; d += 180) { var x = b.x + b.w * d / 720; seg(x, b.y, x, b.y + b.h, T.figLine, 0.35); txt(String(d), x, b.y + b.h + 16, { a: 'center', z: 11, c: T.figMuted }); }
      txt('1차와 2차 사이의 간격(일), 세로는 최저 농도(nM)', b.x + b.w / 2, b.y + b.h + 32, { a: 'center' });
      seg(b.x, Y(st.thr), b.x + b.w, Y(st.thr), T.figGreen, 1.4, [5, 4]);
      if (!scan) { txt('‘접종 간격 훑기’를 누르면 그려진다', b.x + b.w / 2, b.y + b.h / 2, { a: 'center', c: T.figMuted }); return; }
      ctx.save(); ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip(); ctx.beginPath();
      scan.forEach(function (p, i) { var x = b.x + b.w * p.d / 720, y = Y(p.v); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
      var cur = st.t2 - st.t1, x = b.x + b.w * Math.min(cur, 720) / 720;
      seg(x, b.y, x, b.y + b.h, T.figRed, 1.6); txt('지금 간격 ' + Math.round(cur) + '일', x - 5, b.y + 16, { a: 'right', z: 11, b: 1, c: T.figRed });
    }
    function draw() {
      T = api.tokens(); var w = can.w, h = can.h, nar = w < 560; ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'alphabetic';
      var P = [pCells, pConc, pPassive, pScan];
      if (nar) { var ph = (h - 4 * 74) / 4; P.forEach(function (f, i) { f({ x: 48, y: 26 + i * (ph + 74), w: w - 66, h: ph }); }); }
      else { var pw = (w - 130) / 2, H = (h - 2 * 72) / 2; P.forEach(function (f, i) { f({ x: 48 + (i % 2) * (pw + 64), y: 26 + (i >> 1) * (H + 76), w: pw, h: H }); }); }
    }

    var r1 = api.readout('투여 직후의 정상 상태 C(ss) '), r2 = api.readout('900일의 농도 '), r3 = api.readout('최고 농도 '),
        r4 = api.readout('2차 투여 뒤 문턱 아래로 '), r5 = api.readout('2차 투여 직전의 최저 농도 '), r6 = api.readout('창의 구간 ');
    function fmtC(v) { return v >= 100 ? v.toFixed(0) : v >= 1 ? v.toPrecision(3) : v.toExponential(2); }
    function show() {
      r1.set(fmtC(nM(css(st.t1))) + ' nM (' + (nM(css(st.t1)) * MW / 1e6).toPrecision(2) + ' mg/L)');
      r2.set(fmtC(nM(conc(TEND))) + ' nM');
      var mx = 0; for (var t = 0; t <= TEND; t += 1) { var v = nM(conc(t)); if (v > mx) mx = v; }
      r3.set(fmtC(mx) + ' nM');
      var tb = below(); r4.set(tb ? Math.round(tb) + '일' : '900일까지 내려가지 않음');
      r5.set(st.t2 > st.t1 ? fmtC(trough(st.t2)) + ' nM' : '–');
      var ITF = 16, DEF = 4;
      var a = st.pas > ITF ? cross(function (t) { return passive(t) - ITF; }, 0, 4000) : 0;
      var c = st.pas > DEF ? cross(function (t) { return passive(t) - DEF; }, 0, 4000) : 0;
      r6.set(c > a ? Math.round(a) + '일 ~ ' + Math.round(c) + '일' : '열리지 않음');
    }
    function all() { show(); draw(); }

    function sl(id, label, min, max, step, v, fmt, f) { api.slider({ id: ID + '-' + id, label: label, min: min, max: max, step: step, value: v, format: fmt, onInput: f }); }
    sl('t2', '2차 투여 시점', 30, 720, 10, st.t2, function (v) { return v + '일'; }, function (v) { st.t2 = v; all(); });
    sl('ns', '투여마다 생기는 수명 짧은 형질 세포 수', 4, 8, 0.05, Math.log10(st.ns), function (v) { return Math.pow(10, v).toExponential(1) + '개'; }, function (v) { st.ns = Math.pow(10, v); scan = null; all(); });
    sl('nl', '투여마다 생기는 장수 형질 세포 수', 4, 7.5, 0.05, Math.log10(st.nl), function (v) { return Math.pow(10, v).toExponential(1) + '개'; }, function (v) { st.nl = Math.pow(10, v); scan = null; all(); });
    sl('r', '형질 세포 하나의 분비 속도 r', 500, 5000, 50, st.r, function (v) { return v + ' 분자/s'; }, function (v) { st.r = v; scan = null; all(); });
    sl('tab', '항체 반감기', 7, 30, 1, st.tab, function (v) { return v + '일'; }, function (v) { st.tab = v; scan = null; all(); });
    sl('tpl', '장수 형질 세포의 반감기', 10, 1500, 10, st.tpl, function (v) { return v >= 365 ? (v / 365).toFixed(1) + '년' : v + '일'; }, function (v) { st.tpl = v; scan = null; all(); });
    sl('thr', '방어 문턱 농도', -2, 2, 0.05, Math.log10(st.thr), function (v) { return Math.pow(10, v).toPrecision(2) + ' nM'; }, function (v) { st.thr = Math.pow(10, v); all(); });
    sl('pas', '수동으로 받은 항체의 처음 역가', 4, 12, 1, Math.log2(st.pas), function (v) { return '1:' + Math.pow(2, v); }, function (v) { st.pas = Math.pow(2, v); all(); });

    var g2 = api.group();
    api.button('접종 간격 훑기', function () { runScan(); all(); }, { primary: true, parent: g2 });
    api.button('예제 8 의 값', function () {
      set({ r: 2000, nl: 1.0e7, ns: 1.0e4, tab: 21, tpl: 1500, t2: 720, thr: 1.0, pas: 128 });
    }, { parent: g2 });
    api.button('처음으로', function () { scan = null; set({ t2: 180, ns: 2.0e7, nl: 4.0e6, r: 2000, tab: 21, tpl: 200, thr: 1.0, pas: 128 }); }, { parent: g2 });

    function set(o) {
      Object.keys(o).forEach(function (kk) { st[kk] = o[kk]; });
      [['t2', st.t2], ['ns', Math.log10(st.ns)], ['nl', Math.log10(st.nl)], ['r', st.r], ['tab', st.tab],
       ['tpl', st.tpl], ['thr', Math.log10(st.thr)], ['pas', Math.log2(st.pas)]].forEach(function (p) {
        var e = document.getElementById(ID + '-' + p[0]); if (e) { e.value = p[1]; e.dispatchEvent(new Event('input', { bubbles: true })); }
      });
      scan = null; all();
    }
    api.onResize(draw); api.onTheme(draw);
    all();
  },
});
