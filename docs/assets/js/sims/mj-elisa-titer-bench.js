/* immun-1 ⑭ 4PL 표준 곡선의 아래쪽 끝(LOD·LOQ), 역산 오차의 농도 의존, 2배 희석 계단 역가와 보간 역가 */
Sims.register('mj-elisa-titer-bench', {
  title: '면역 분석 표준 곡선과 종말점 역가 실험대 — 어디까지 믿고 읽나',
  caption: '바탕 잡음과 곡선의 모양을 바꾸며 검출 한계(LOD)와 정량 한계(LOQ)가 움직이는 것을 보고, 시료의 농도와 희석 배수를 바꾸어 곡선의 평평한 끝에 놓일 때 되읽은 농도의 오차 막대가 얼마나 커지는지 보자. ‘혈청 30개 재기’는 저마다 참 역가가 다른 혈청을 1:100 부터 2배씩 묽혀 재고, 계단 역가(기준 위에 남는 가장 묽은 희석의 역수)와 보간 역가가 참값에서 몇 계단 벗어나는지 모은다. ' +
    '가정: 신호는 y = d + (a − d)/(1 + (x/c)ᵇ) 이고, 가운데 농도 c 는 포획 항체의 해리 상수와 같다고 두어 분자량 25 kDa 로 바꾼다(실제 c 는 항체의 양과 시간에도 달렸다). ' +
    '측정의 표준 편차는 바탕 잡음 s 와 신호의 3 % 를 제곱합한 것이며 우물 두 개를 평균한다. 되읽기에는 참 곡선을 그대로 써서 맞춤 오차는 넣지 않았다. 컷오프는 a + 3s 이다. 모두 가상의 자료다.',
  init: function (api) {
    var ID = 'mj-elisa-titer-bench', NW = 2, PROP = 0.03, STEPS = 15;
    var st = { a: 0.08, d: 2.2, b: 1, kd: Math.pow(10, 1.5), s: 0.008, conc: 4, dil: 4, d50: 7.4, sp: 2, log: true };
    var std = [], smp = null, serum = null, errs = [];
    var seed = 141224;
    function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    function gauss() { var u = 1 - rnd(), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    // ── 식(본문 디딤돌 4) ──
    function C() { return st.kd * 25; }                       // pM × 25 kDa → pg/mL
    function y4(x, c) { return st.d + (st.a - st.d) / (1 + Math.pow(x / c, st.b)); }
    function inv(y, c) { if (y <= st.a) return 0; if (y >= st.d) return Infinity; return c * Math.pow((st.a - st.d) / (y - st.d) - 1, 1 / st.b); }
    function sd(y) { return Math.sqrt(st.s * st.s + PROP * PROP * (y - st.a) * (y - st.a)); }
    function meas(y) { return y + sd(y) * gauss() / Math.sqrt(NW); }
    function cv(x) { var y = y4(x, C()), h = 1e-4, g = (y4(x * (1 + h), C()) - y4(x * (1 - h), C())) / (2 * h); return sd(y) / Math.sqrt(NW) / g; }
    function range() { var c = C(); return [c / 1000, c * 100]; }

    function standards() {
      var c = C(), n = st.sp === 2 ? 11 : 4, top = c * (st.sp === 2 ? 16 : 20);
      std = []; for (var i = 0; i < n; i++) { var x = top / Math.pow(st.sp, i), y = y4(x, c); std.push({ x: x, y: [y + sd(y) * gauss(), y + sd(y) * gauss()] }); }
    }
    function sample() {
      var x0 = Math.pow(10, st.conc), x = x0 / st.dil, y = meas(y4(x, C())), e = sd(y) / Math.sqrt(NW);
      smp = { x0: x0, x: x, y: y, lo: inv(y - e, C()), mid: inv(y, C()), hi: inv(y + e, C()) };
    }
    // 혈청 희석 계단: 신호의 가운데가 희석 D50 에 놓인다
    function ladder(d50, noisy) {
      var yc = st.a + 3 * st.s, o = { d50: d50, yc: yc, y: [] }, i;
      for (i = 0; i < STEPS; i++) { var D = 100 * Math.pow(2, i), v = y4(1 / D, 1 / d50); o.y.push(noisy ? meas(v) : v); }
      o.truth = d50 * Math.pow((st.a - st.d) / (yc - st.d) - 1, -1 / st.b);
      for (i = 0; i < STEPS && o.y[i] > yc; i++);
      o.n = i;
      if (i > 0 && i < STEPS) { o.step = 100 * Math.pow(2, i - 1); o.interp = o.step * Math.pow(2, (o.y[i - 1] - yc) / (o.y[i - 1] - o.y[i])); }
      return o;
    }

    // ── 그리기 ──
    var can = api.canvas({ aspect: function (w) { return w < 560 ? 3.35 : 1.06; }, label: '표준 곡선과 검출 한계, 되읽은 농도의 상대 오차, 혈청 희석 계단, 역가 오차의 분포' });
    var ctx = can.ctx, T, S = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    function sup(e) { return String(e).split('').map(function (c) { return c === '-' ? '⁻' : S[+c]; }).join(''); }
    function num(v) { if (v === Infinity) return '∞'; if (!(v > 0)) return '0'; if (v >= 1e5 || v < 0.01) { var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (m >= 9.95) { m /= 10; e++; } return m.toFixed(1) + '×10' + sup(e); } return v >= 1000 ? String(+v.toPrecision(3)) : v >= 100 ? v.toFixed(0) : v.toPrecision(2); }
    function txt(s, x, y, o) { o = o || {}; ctx.font = (o.b ? 'bold ' : '') + (o.z || 12) + 'px ' + T.fontBody; ctx.fillStyle = o.c || T.figInk; ctx.textAlign = o.a || 'left'; ctx.fillText(s, x, y); }
    function seg(x1, y1, x2, y2, c, w, d) { ctx.beginPath(); ctx.setLineDash(d || []); ctx.strokeStyle = c; ctx.lineWidth = w || 1; ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
    function dot(x, y, r, c) { ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = c; ctx.fill(); }
    function frame(b, s) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(b.x, b.y, b.w, b.h); txt(s, b.x - 30, b.y - 9, { b: 1, z: 13 }); }
    function curve(b, f, c, w) {
      ctx.save(); ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip(); ctx.beginPath();
      for (var i = 0; i <= 240; i++) { var p = f(i / 240); if (i) ctx.lineTo(b.x + b.w * i / 240, p); else ctx.moveTo(b.x, p); }
      ctx.strokeStyle = c; ctx.lineWidth = w || 2.4; ctx.setLineDash([]); ctx.stroke(); ctx.restore();
    }
    function xaxis(b, R, lin) {
      if (lin) { for (var k = 0; k <= 4; k++) { var xx = b.x + b.w * k / 4; seg(xx, b.y + b.h, xx, b.y + b.h + 4, T.figLine); txt(num(lin * k / 4), xx, b.y + b.h + 17, { a: 'center', z: 11, c: T.figMuted }); } return; }
      var lo = Math.ceil(Math.log10(R[0]) - 1e-9), hi = Math.floor(Math.log10(R[1]) + 1e-9);
      for (var e = lo; e <= hi; e++) { var x = b.x + b.w * (e - Math.log10(R[0])) / (Math.log10(R[1]) - Math.log10(R[0])); seg(x, b.y, x, b.y + b.h, T.figLine, 0.35); txt(e >= -1 && e <= 3 ? String(+Math.pow(10, e).toPrecision(1)) : '10' + sup(e), x, b.y + b.h + 17, { a: 'center', z: 11, c: T.figMuted }); }
    }
    function pStd(b) {
      frame(b, '표준 곡선과 시료');
      var R = range(), lin = st.log ? 0 : C() * 6, top = 2.6 > st.d * 1.08 ? 2.6 : st.d * 1.08;
      var X = function (x) { return lin ? b.x + b.w * x / lin : b.x + b.w * (Math.log10(Math.max(x, 1e-9)) - Math.log10(R[0])) / (Math.log10(R[1]) - Math.log10(R[0])); };
      var Y = function (y) { return b.y + b.h - b.h * y / top; };
      xaxis(b, R, lin); txt('분석물 농도(pg/mL' + (lin ? ')' : ', 로그 눈금)'), b.x + b.w / 2, b.y + b.h + 34, { a: 'center' });
      for (var q = 0; q <= top; q += 0.5) { seg(b.x, Y(q), b.x + b.w, Y(q), T.figLine, 0.35); txt(q.toFixed(1), b.x - 6, Y(q) + 4, { a: 'right', z: 11, c: T.figMuted }); }
      var lod = inv(st.a + 3 * st.s, C()), loq = inv(st.a + 10 * st.s, C());
      seg(b.x, Y(st.a), b.x + b.w, Y(st.a), T.figMuted, 1);
      [[3, lod, T.figAmber, 'LOD'], [10, loq, T.figTeal, 'LOQ']].forEach(function (k, i) {
        var yy = Y(st.a + k[0] * st.s); seg(b.x, yy, b.x + b.w, yy, k[2], 1.2, [5, 4]);
        if (X(k[1]) > b.x && X(k[1]) < b.x + b.w) { seg(X(k[1]), yy, X(k[1]), b.y + b.h, k[2], 1.6); if (!lin) { seg(X(k[1]), yy, X(k[1]), yy - 14 - 16 * i, k[2], 1, [2, 3]); txt(k[3], X(k[1]), yy - 18 - 16 * i, { a: 'center', z: 12, b: 1, c: k[2] }); } }
      });
      curve(b, function (u) { return Y(y4(lin ? lin * u : Math.pow(10, Math.log10(R[0]) + u * (Math.log10(R[1]) - Math.log10(R[0]))), C())); }, T.figBlue);
      std.forEach(function (p) { p.y.forEach(function (v) { var x = X(p.x); if (x >= b.x && x <= b.x + b.w) dot(x, Y(Math.min(Math.max(v, 0), top)), 3, T.figBlue); }); });
      // 시료 되읽기
      var lo = Math.max(X(smp.lo > 0 ? smp.lo : R[0] / 10), b.x), hi = Math.min(X(isFinite(smp.hi) ? smp.hi : R[1] * 10), b.x + b.w), yy = Y(Math.min(Math.max(smp.y, 0), top));
      seg(b.x, yy, hi, yy, T.figRed, 1.2, [4, 3]);
      ctx.fillStyle = T.figRed; ctx.globalAlpha = 0.18; ctx.fillRect(lo, yy, Math.max(hi - lo, 1), b.y + b.h - yy); ctx.globalAlpha = 1;
      seg(lo, b.y + b.h - 5, hi, b.y + b.h - 5, T.figRed, 3);
      if (smp.mid > 0 && isFinite(smp.mid) && X(smp.mid) > b.x && X(smp.mid) < b.x + b.w) dot(X(smp.mid), yy, 5, T.figRed);
      txt('시료', b.x + 6, yy - 5, { z: 12, b: 1, c: T.figRed });
    }
    function pCv(b) {
      frame(b, '되읽은 농도의 상대 오차(%)');
      var R = range(), Y = function (p) { return b.y + b.h - b.h * Math.log10(Math.min(Math.max(p, 1), 1000)) / 3; };
      xaxis(b, R, 0); txt('우물 속 농도(pg/mL, 로그 눈금)', b.x + b.w / 2, b.y + b.h + 34, { a: 'center' });
      [1, 10, 100, 1000].forEach(function (p) { seg(b.x, Y(p), b.x + b.w, Y(p), T.figLine, 0.35); txt(String(p), b.x - 6, Y(p) + 4, { a: 'right', z: 11, c: T.figMuted }); });
      var X = function (x) { return b.x + b.w * (Math.log10(x) - Math.log10(R[0])) / (Math.log10(R[1]) - Math.log10(R[0])); };
      seg(b.x, Y(20), b.x + b.w, Y(20), T.figGreen, 1.2, [5, 4]); txt('20 %', b.x + 5, Y(20) - 5, { z: 11, c: T.figGreen });
      curve(b, function (u) { return Y(100 * cv(Math.pow(10, Math.log10(R[0]) + u * (Math.log10(R[1]) - Math.log10(R[0]))))); }, T.figViolet);
      var x = X(smp.x); if (x > b.x && x < b.x + b.w) { dot(x, Y(100 * cv(smp.x)), 5, T.figRed); txt('시료', x + (x > b.x + b.w - 50 ? -10 : 10), Y(100 * cv(smp.x)) + 14, { b: 1, c: T.figRed, a: x > b.x + b.w - 50 ? 'right' : 'left' }); }
    }
    function pTit(b) {
      frame(b, '혈청의 2배 희석 계단');
      var lt = Math.log10(3), lb = Math.log10(st.a / 1.6), X = function (D) { return b.x + b.w * (Math.log2(D / 100) + 0.6) / (STEPS + 0.2); }, Y = function (y) { return b.y + b.h - b.h * (Math.log10(Math.max(y, 0.001)) - lb) / (lt - lb); };
      [0.05, 0.1, 0.2, 0.5, 1, 2].forEach(function (q) { if (Y(q) < b.y + b.h) { seg(b.x, Y(q), b.x + b.w, Y(q), T.figLine, 0.35); txt(String(q), b.x - 6, Y(q) + 4, { a: 'right', z: 11, c: T.figMuted }); } });
      for (var i = 0; i < STEPS; i += 2) { var D = 100 * Math.pow(2, i); seg(X(D), b.y + b.h, X(D), b.y + b.h + 4, T.figLine); if (i % 4 === 0) txt('1:' + String(D).replace(/(\d)(?=(\d{3})+$)/g, '$1 '), X(D), b.y + b.h + 17, { a: i ? 'center' : 'left', z: 11, c: T.figMuted }); }
      txt('혈청 희석(2배 간격), 세로는 흡광도(로그)', b.x + b.w / 2, b.y + b.h + 34, { a: 'center' });
      curve(b, function (u) { var D = 100 * Math.pow(2, u * (STEPS + 0.2) - 0.6); return Y(y4(1 / D, 1 / serum.d50)); }, T.figLine, 1.4);
      seg(b.x, Y(serum.yc), b.x + b.w, Y(serum.yc), T.figAmber, 1.4, [5, 4]); txt('컷오프', b.x + b.w - 5, Y(serum.yc) - 6, { a: 'right', z: 11, c: T.figAmber });
      serum.y.forEach(function (v, i) { ctx.globalAlpha = i < serum.n ? 1 : 0.45; dot(X(100 * Math.pow(2, i)), Math.min(Y(v), b.y + b.h - 3), 4.2, T.figBlue); ctx.globalAlpha = 1; });
      if (serum.step) {
        seg(X(serum.step), b.y + 38, X(serum.step), b.y + b.h, T.figTeal, 1.8); seg(X(serum.interp), b.y + 20, X(serum.interp), b.y + b.h, T.figRed, 1.8, [3, 3]);
        var rt = X(serum.interp) < b.x + b.w * 0.6; 
        txt('보간 역가', X(serum.interp) + (rt ? 5 : -5), b.y + 26, { z: 12, b: 1, c: T.figRed, a: rt ? 'left' : 'right' }); txt('계단 역가', X(serum.step) + (rt ? 5 : -5) + (rt ? X(serum.interp) - X(serum.step) : 0), b.y + 44, { z: 12, b: 1, c: T.figTeal, a: rt ? 'left' : 'right' });
      }
    }
    function pErr(b) {
      frame(b, '참 역가에서 벗어난 계단 수');
      var X = function (e) { return b.x + b.w * (e + 2.5) / 5; }, mid = b.y + b.h / 2;
      for (var k = -2; k <= 2; k++) { seg(X(k), b.y, X(k), b.y + b.h, k ? T.figLine : T.figInk, k ? 0.4 : 1.2); txt((k > 0 ? '+' : k < 0 ? '−' : '') + Math.abs(k), X(k), b.y + b.h + 17, { a: 'center', z: 11, c: T.figMuted }); }
      txt('log₂(잰 역가 / 참 역가)', b.x + b.w / 2, b.y + b.h + 34, { a: 'center' }); seg(b.x, mid, b.x + b.w, mid, T.figLine, 1);
      txt('계단', b.x - 6, b.y + b.h * 0.25 + 4, { a: 'right' }); txt('보간', b.x - 6, b.y + b.h * 0.75 + 4, { a: 'right' });
      if (!errs.length) { txt('‘혈청 30개 재기’를 누르면 쌓인다', b.x + b.w / 2, mid - 8, { a: 'center', c: T.figMuted }); return; }
      ['s', 'i'].forEach(function (key, r) {
        var base = b.y + b.h * (r ? 1 : 0.5) - 5, H = b.h / 2 - 12, cnt = {}, mx = 1, c = r ? T.figRed : T.figTeal;
        errs.forEach(function (e) { var q = Math.max(-10, Math.min(9, Math.floor(e[key] * 4))); cnt[q] = (cnt[q] || 0) + 1; if (cnt[q] > mx) mx = cnt[q]; });
        ctx.fillStyle = c; ctx.globalAlpha = 0.7;
        Object.keys(cnt).forEach(function (q) { var hh = cnt[q] / mx * H; ctx.fillRect(X(q / 4) + 1, base - hh, b.w / 20 - 2, hh); }); ctx.globalAlpha = 1;
      });
    }
    function draw() {
      T = api.tokens(); var w = can.w, h = can.h, nar = w < 560; ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'alphabetic';
      var P = [pStd, pCv, pTit, pErr];
      if (nar) { var ph = (h - 4 * 74) / 4; P.forEach(function (f, i) { f({ x: 38, y: 24 + i * (ph + 74), w: w - 48, h: ph }); }); } else {
        var pw = (w - 100) / 2, H = (h - 2 * 72) / 2; P.forEach(function (f, i) { f({ x: 38 + (i % 2) * (pw + 54), y: 24 + (i >> 1) * (H + 76), w: pw, h: H }); });
      }
    }
    var r1 = api.readout('LOD / LOQ '), r2 = api.readout('가운데 농도 c '), r3 = api.readout('우물 속 시료의 되읽은 농도 '), r4 = api.readout('× 희석 배수 = 원래 농도(참값) '), r5 = api.readout('계단 역가 / 보간 역가 / 참 역가 '), r6 = api.readout('벗어난 계단 수의 표준 편차(계단 / 보간) ');
    function show() {
      r1.set(num(inv(st.a + 3 * st.s, C())) + ' / ' + num(inv(st.a + 10 * st.s, C())) + ' pg/mL'); r2.set(num(C()) + ' pg/mL');
      r3.set(smp.mid === Infinity ? '포화 — 읽을 수 없음' : smp.mid === 0 ? '바탕 아래 — 읽을 수 없음' : num(smp.mid) + ' (' + num(smp.lo) + ' ~ ' + num(smp.hi) + ') pg/mL'); r4.set((isFinite(smp.mid) && smp.mid > 0 ? num(smp.mid * st.dil) : '–') + ' (' + num(smp.x0) + ') pg/mL');
      r5.set(serum.step ? num(serum.step) + ' / ' + num(serum.interp) + ' / ' + num(serum.truth) : '희석 범위 밖');
      function dev(k) { var m = 0, v = 0; errs.forEach(function (e) { m += e[k]; }); m /= errs.length; errs.forEach(function (e) { v += (e[k] - m) * (e[k] - m); }); return Math.sqrt(v / (errs.length - 1)).toFixed(2); }
      r6.set(errs.length > 1 ? dev('s') + ' / ' + dev('i') + ' (' + errs.length + '개)' : '–');
    }
    function all() { errs = []; standards(); sample(); serum = ladder(Math.pow(2, st.d50), true); show(); draw(); }
    function sl(id, label, min, max, step, v, fmt, f) { api.slider({ id: ID + '-' + id, label: label, min: min, max: max, step: step, value: v, format: fmt, onInput: f }); }
    sl('kd', '포획 항체의 해리 상수', 1, 4, 0.05, Math.log10(st.kd), function (v) { v = Math.pow(10, v); return v < 1000 ? v.toPrecision(2) + ' pM' : (v / 1000).toPrecision(2) + ' nM'; }, function (v) { st.kd = Math.pow(10, v); all(); });
    sl('s', '바탕 잡음의 표준 편차 s', 0.002, 0.03, 0.001, st.s, function (v) { return v.toFixed(3); }, function (v) { st.s = v; all(); });
    sl('a', '바탕 신호 a', 0.02, 0.2, 0.01, st.a, function (v) { return v.toFixed(2); }, function (v) { st.a = v; all(); });
    sl('d', '포화 신호 d', 1, 3, 0.1, st.d, function (v) { return v.toFixed(1); }, function (v) { st.d = v; all(); });
    sl('b', '기울기 인자 b', 0.6, 2, 0.1, st.b, function (v) { return v.toFixed(1); }, function (v) { st.b = v; all(); });
    sl('c', '시료의 참 농도', 0, 6, 0.1, st.conc, function (v) { return num(Math.pow(10, v)) + ' pg/mL'; }, function (v) { st.conc = v; sample(); show(); draw(); });
    sl('dil', '시료 희석 배수', 0, 10, 1, 2, function (v) { return Math.pow(2, v) + '배'; }, function (v) { st.dil = Math.pow(2, v); sample(); show(); draw(); });
    sl('d50', '혈청의 세기(신호가 절반인 희석)', 5, 11, 0.1, st.d50, function (v) { return '1:' + Math.round(Math.pow(2, v)); }, function (v) { st.d50 = v; serum = ladder(Math.pow(2, v), true); show(); draw(); });
    var g = api.group(), b2, b10;
    b2 = api.button('표준점 2배 간격', function () { st.sp = 2; b2.setAttribute('aria-pressed', 'true'); b10.setAttribute('aria-pressed', 'false'); standards(); draw(); }, { toggle: true, pressed: true, parent: g });
    b10 = api.button('표준점 10배 간격', function () { st.sp = 10; b10.setAttribute('aria-pressed', 'true'); b2.setAttribute('aria-pressed', 'false'); standards(); draw(); }, { toggle: true, parent: g });
    api.button('농도 축: 로그 눈금', function (b) { st.log = !st.log; b.setAttribute('aria-pressed', String(st.log)); draw(); }, { toggle: true, pressed: true, parent: g });
    var g2 = api.group();
    api.button('혈청 30개 재기', function () {
      for (var i = 0, k = 0; i < 30 && k < 400; k++) { var o = ladder(Math.pow(2, 6 + 4 * rnd()), true); if (!o.step) continue; errs.push({ s: Math.log2(o.step / o.truth), i: Math.log2(o.interp / o.truth) }); serum = o; i++; }
      show(); draw();
    }, { primary: true, parent: g2 });
    api.button('다시 재기', function () { standards(); sample(); serum = ladder(serum.d50, true); show(); draw(); }, { parent: g2 });
    api.button('기록 지우기', function () { errs = []; show(); draw(); }, { parent: g2 });
    api.onResize(draw);
    all();
  },
});
