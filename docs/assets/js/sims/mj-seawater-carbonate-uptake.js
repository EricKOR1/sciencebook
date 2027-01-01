/* 해양학 2 ⑭: 이산화 탄소를 받는 바닷물. K_H 바이스(1974), K1·K2 뤼커 외(2000), KB 딕슨(1990), KW 밀레로(1995), K*sp 무치(1983), 총 붕소 416 µmol/kg, Ca 10.28 mmol/kg, 염분 35 */
Sims.register('mj-seawater-carbonate-uptake', {
  title: '이산화 탄소를 받는 바닷물',
  caption: '분압을 올리면서 세 화학종이 어느 쪽으로 움직이는지 보자. 용존 무기 탄소는 늘지만 탄산 이온·pH·포화도는 내려가고, 알칼리도는 그대로이다. 분압은 그대로 두고 수온만 낮추어 찬 바다가 왜 포화도 1 에 더 가까운지도 확인해 보자. ' +
    '단순화: 염분은 35 이고, 물은 그 분압의 공기와 완전히 비겼다고 본다. 알칼리도는 탄산·붕산·물의 몫만 센다. 해면 압력의 겉보기 평형 상수를 썼으므로 깊은 물에는 맞지 않는다. 생물과 탄산 칼슘의 침전·용해는 넣지 않았다. 상수를 반올림하는 자리에 따라 본문 표와 끝자리가 1 만큼 다를 수 있다.',
  init: function (api) {
    var ID = 'mj-seawater-carbonate-uptake', S = 35, B = 416, CA = 10.28e-3, st = { p: 280, t: 25, a: 2300 }, L = Math.log;
    function K(tc) {
      var T = tc + 273.15, s = Math.sqrt(S), p10 = function (x) { return Math.pow(10, x); };
      return {
        H: Math.exp(-60.2409 + 9345.17 / T + 23.3585 * L(T / 100) + S * (0.023517 - 0.00023656 * T + 0.0047036 * T * T / 1e4)),
        k1: p10(-(3633.86 / T - 61.2172 + 9.6777 * L(T) - 0.011555 * S + 0.0001152 * S * S)),
        k2: p10(-(471.78 / T + 25.929 - 3.16967 * L(T) - 0.01781 * S + 0.0001122 * S * S)),
        b: Math.exp((-8966.9 - 2890.53 * s - 77.942 * S + 1.728 * S * s - 0.0996 * S * S) / T + 148.0248 + 137.1942 * s + 1.62142 * S - (24.4344 + 25.085 * s + 0.2474 * S) * L(T) + 0.053105 * s * T),
        w: Math.exp(148.9652 - 13847.26 / T - 23.6521 * L(T) + (118.67 / T - 5.977 + 1.0495 * L(T)) * s - 0.01615 * S),
        sp: p10(-171.945 - 0.077993 * T + 2903.293 / T + 71.595 * Math.log10(T) + (-0.068393 + 0.0017276 * T + 88.135 / T) * s - 0.10018 * S + 0.0059415 * S * s)
      };
    }
    function solve(p, tc, A) {
      var k = K(tc), lo = 5, hi = 10.5, h, c = k.H * p, b = 0, o = 0;
      for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; h = Math.pow(10, -m); b = k.k1 * c / h; o = k.k2 * b / h; if (b + 2 * o + k.b * B / (k.b + h) + (k.w / h - h) * 1e6 < A) lo = m; else hi = m; }
      return { pH: lo, c: c, b: b, o: o, dic: c + b + o, om: o * 1e-6 * CA / k.sp };
    }
    function rev(p, tc, A) { var d = solve(p, tc, A).dic; return 0.01 * d / (solve(p * 1.01, tc, A).dic - d); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.5; }, label: '이산화 탄소, 탄산수소 이온, 탄산 이온의 농도를 로그 눈금 막대로, 포화도와 pH 를 가로 눈금으로 보인다.' }), ctx = cv.ctx;
    var rp = api.readout('pH '), rd = api.readout('DIC '), ro = api.readout('아라고나이트 포화도 '), rr = api.readout('레벨 인자 '), rx = api.readout('280 µatm 일 때와 견주면 ');
    function sl(k, label, min, max, step, fmt) { api.slider({ id: ID + '-' + k, label: label, min: min, max: max, step: step, value: st[k], format: fmt, onInput: function (v) { st[k] = v; draw(); } }); }
    sl('p', '이산화 탄소 분압', 180, 1000, 5, function (v) { return v + ' µatm'; });
    sl('t', '수온', 0, 30, 1, function (v) { return v + ' ℃'; });
    sl('a', '총알칼리도', 2000, 2600, 10, function (v) { return v + ' µmol/kg'; });
    function sg(v, k) { var s = Math.abs(v).toFixed(k); return (+s === 0 ? '' : v < 0 ? '−' : '+') + s; }
    function draw() {
      var t = api.tokens(), w = cv.w, H = cv.h, small = w < 560, r = solve(st.p, st.t, st.a), z = solve(280, st.t, st.a), R = rev(st.p, st.t, st.a);
      ctx.clearRect(0, 0, w, H); ctx.fillStyle = t.figPanel; ctx.fillRect(0, 0, w, H); ctx.textBaseline = 'middle'; ctx.setLineDash([]);
      function tx(s, x, y, c, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function ln(a, b, c, d, col, lw, ds) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.setLineDash(ds || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      var x0 = 52, bw = small ? w - 66 : w * 0.56 - 60, y0 = 38, ph = small ? H * 0.5 - 60 : H - 76, Y = function (v) { return y0 + ph * (1 - L(v) / L(1e4)); };
      tx('세 화학종의 농도 (µmol/kg, 로그 눈금)', small ? 10 : x0 - 30, 17, t.figInk, 'left', true, small ? 12 : 13);
      [1, 10, 100, 1000, 10000].forEach(function (v) { ln(x0, Y(v), x0 + bw, Y(v), t.figLine, 0.6); tx(String(v), x0 - 5, Y(v), t.figInk, 'right', false, 11); });
      [['CO₂', r.c, z.c, t.figAmber], ['HCO₃⁻', r.b, z.b, t.figBlue], ['CO₃²⁻', r.o, z.o, t.figRed]].forEach(function (q, i) {
        var cx = x0 + bw * (i + 0.5) / 3, b = bw * 0.17; ctx.fillStyle = q[3]; ctx.fillRect(cx - b / 2, Y(q[1]), b, y0 + ph - Y(q[1])); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(cx - b / 2, Y(q[1]), b, y0 + ph - Y(q[1]));
        ln(cx - b * 0.95, Y(q[2]), cx + b * 0.95, Y(q[2]), t.figInk, 2, [4, 3]); tx(q[1] < 100 ? q[1].toFixed(1) : q[1].toFixed(0), cx, Math.min(Y(q[1]), Y(q[2])) - 11, t.figInk, 'center', true, 12); tx(q[0], cx, y0 + ph + 14, t.figInk, 'center', true, 12);
      });
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x0, y0, bw, ph); tx('가로 파선: 280 µatm 일 때', x0 + 6, y0 + 12, t.figInk, 'left', false, 11);
      /* 오른쪽 눈금 셋 */
      var gx = small ? 24 : w * 0.56 + 34, gw = w - gx - 24, gy = small ? H * 0.5 + 24 : 38, gh = small ? (H * 0.5 - 30) / 3 : (H - 50) / 3;
      function gauge(i, title, lo, hi, ticks, v, v0, col, mark) {
        var y = gy + i * gh + Math.min(gh * 0.5, 46), X = function (q) { return gx + (Math.max(lo, Math.min(hi, q)) - lo) / (hi - lo) * gw; };
        tx(title, gx, y - 30, t.figInk, 'left', true, 12); ln(gx, y, gx + gw, y, t.figInk, 1.4);
        ticks.forEach(function (q) { ln(X(q), y, X(q), y + 5, t.figInk, 1); tx(String(q), X(q), y + 15, t.figInk, 'center', false, 11); });
        if (mark) ln(X(1), y - 14, X(1), y + 6, t.figInk, 2, [3, 2]);
        ln(X(v0), y - 9, X(v0), y, t.figInk, 2); ctx.beginPath(); ctx.moveTo(X(v), y - 2); ctx.lineTo(X(v) - 7, y - 15); ctx.lineTo(X(v) + 7, y - 15); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1; ctx.stroke();
      }
      gauge(0, 'pH ' + r.pH.toFixed(2), 7.5, 8.5, [7.5, 7.7, 7.9, 8.1, 8.3, 8.5], r.pH, z.pH, t.figBlue);
      gauge(1, '아라고나이트 포화도 ' + r.om.toFixed(1) + (r.om < 1 ? ' (녹는 쪽)' : ' (녹지 않는 쪽)'), 0, 8, [0, 1, 2, 4, 6, 8], r.om, z.om, t.figRed, true);
      gauge(2, 'DIC ' + r.dic.toFixed(0) + ' µmol/kg', 1600, 2600, [1600, 1800, 2000, 2200, 2400, 2600], r.dic, z.dic, t.figGreen);
      if (!small) tx('세모: 지금, 짧은 세로선: 280 µatm 일 때', gx, H - 10, t.figInk, 'left', false, 11); else tx('세모: 지금, 짧은 세로선: 280 µatm 일 때', gx, H - 8, t.figInk, 'left', false, 11);
      rp.set(r.pH.toFixed(2)); rd.set(r.dic.toFixed(0) + ' µmol/kg'); ro.set(r.om.toFixed(1)); rr.set(R.toFixed(1));
      rx.set('pH ' + sg(r.pH - z.pH, 2) + ', DIC ' + sg(r.dic - z.dic, 0) + ', CO₃²⁻ ' + sg(r.o - z.o, 0) + ', 알칼리도 0');
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
