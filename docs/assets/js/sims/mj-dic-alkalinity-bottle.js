/* 해양학 8 ⑩: DIC–알칼리도 평면의 바닷물 한 병. 상수는 mj-seawater-carbonate-uptake 와 같다: K_H 바이스(1974), K1·K2 뤼커 외(2000), KB 딕슨(1990), KW 밀레로(1995), K*sp 무치(1983), 염분 35, 총 붕소 416 µmol/kg, Ca 10.28 mmol/kg */
Sims.register('mj-dic-alkalinity-bottle', {
  title: 'DIC–알칼리도 평면의 바닷물 한 병',
  caption: '과정 단추를 하나씩 눌러 점이 어느 쪽으로 가는지, 값 넷이 어느 쪽으로 움직이는지 보자. 광합성과 석회화는 DIC 를 똑같이 줄이는데 나머지는 반대로 움직인다. 석회화를 한 뒤 대기에 열어 점이 왼쪽으로 가는지 오른쪽으로 가는지도 보자. 수온을 바꾸면 점은 그대로인데 등치선이 옮겨 간다. ' +
    '단순화: 염분 35, 해면 압력이다. 과정 단추를 누르는 동안 병은 대기와 떨어져 있다. 광합성과 호흡은 질산염을 쓰고 내놓는다(알칼리도는 탄소의 0.15배). 처음 물에서 탄소 20 µmol/kg 으로 과정을 하나만 누르면 예제 11 의 표와 같은 값이 나온다.',
  init: function (api) {
    var ID = 'mj-dic-alkalinity-bottle', S = 35, BT = 416, CA = 10.28e-3, L = Math.log, X0 = 1800, X1 = 2400, Y0 = 2100, Y1 = 2500;
    var st, dC = 20;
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
    function other(k, h) { return k.b * BT / (k.b + h) + (k.w / h - h) * 1e6; }
    function solve(D, A, tc) {
      var k = K(tc), lo = 5, hi = 10.5, h, c, b, o;
      for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; h = Math.pow(10, -m); c = D / (1 + k.k1 / h + k.k1 * k.k2 / h / h); b = c * k.k1 / h; o = b * k.k2 / h; if (b + 2 * o + other(k, h) < A) lo = m; else hi = m; }
      return { pH: lo, p: c / k.H, o: o, om: o * 1e-6 * CA / k.sp };
    }
    function open(p, A, tc) { /* 분압과 알칼리도로 DIC */
      var k = K(tc), c = p * k.H, lo = 5, hi = 10.5, h, b, o;
      for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; h = Math.pow(10, -m); b = c * k.k1 / h; o = b * k.k2 / h; if (b + 2 * o + other(k, h) < A) lo = m; else hi = m; }
      return c + b + o;
    }
    var PR = { gas: ['기체 흡수', 1, 0], photo: ['광합성', -1, 0.15], resp: ['호흡', 1, -0.15], calc: ['석회화', -1, -2], diss: ['용해', 1, 2] };
    function val() { return solve(st.D, st.A, st.t); }
    function reset() { st = { D: 2012, A: 2300, t: 25, tr: [[2012, 2300]], prev: null, msg: '처음 물', why: '' }; }
    reset(); api.model = { solve: solve, open: open, get: function () { return st; } };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.62 : 0.6; }, label: '가로축 DIC, 세로축 총알칼리도의 평면에 이산화 탄소 분압의 등치선과 물의 상태가 옮겨 간 발자취. 옆에 pH, 분압, 탄산 이온, 아라고나이트 포화도의 값과 오르내림.' }), ctx = cv.ctx;
    var rd = api.readout('DIC '), ra = api.readout('알칼리도 '), rm = api.readout('방금 한 일 ');
    function go(D, A, msg) {
      if (D < X0 || D > X1 || A < Y0 || A > Y1) { st.msg = '그림 밖으로 나가므로 멈추었다'; draw(); return; }
      st.prev = val(); st.D = D; st.A = A; st.tr.push([D, A]); st.msg = msg; st.why = 'move'; draw();
    }
    var g1 = api.group(), g2 = api.group();
    Object.keys(PR).forEach(function (k) { var q = PR[k]; api.button(q[0], function () { go(st.D + q[1] * dC, st.A + q[2] * dC, q[0] + ' ' + dC + ' µmol/kg'); }, { parent: g1 }); });
    api.button('대기에 열기(pCO₂ 420 에 맞춤)', function () { var D = open(420, st.A, st.t), d = D - st.D; go(D, st.A, '대기에 열기: 기체 ' + Math.abs(d).toFixed(0) + ' µmol/kg ' + (Math.abs(d) < 0.5 ? '(거의 그대로)' : d > 0 ? '들어옴' : '나감')); }, { parent: g2, primary: true });
    var sT; api.button('처음으로', function () { reset(); st.silent = true; sT.set(25); st.silent = false; st.prev = null; st.msg = '처음 물'; st.why = ''; draw(); }, { parent: g2 });
    api.slider({ id: ID + '-c', label: '한 번에 옮기는 탄소', min: 5, max: 50, step: 5, value: 20, format: function (v) { return v + ' µmol/kg'; }, onInput: function (v) { dC = v; } });
    sT = api.slider({ id: ID + '-t', label: '수온', min: 0, max: 30, step: 1, value: 25, format: function (v) { return v + ' ℃'; }, onInput: function (v) {
      if (st.silent) { st.t = v; return; }
      if (st.why !== 'temp') { st.prev = val(); st.t0 = st.t; st.why = 'temp'; }
      st.t = v; st.msg = '수온 ' + st.t0 + ' → ' + v + ' ℃'; draw();
    } });
    function draw() {
      var t = api.tokens(), w = cv.w, H = cv.h, small = w < 560, r = val(), k = K(st.t);
      ctx.clearRect(0, 0, w, H); ctx.fillStyle = t.figPanel; ctx.fillRect(0, 0, w, H); ctx.textBaseline = 'middle'; ctx.setLineDash([]); ctx.lineJoin = 'round';
      function tx(s, x, y, c, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + t.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = t.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = c || t.figInk; ctx.fillText(s, x, y); }
      function ln(a, b, c, d, col, lw) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); }
      var bx = small ? [48, 26, w - 62, H * 0.62 - 80] : [58, 28, w * 0.66 - 70, H - 82];
      function X(v) { return bx[0] + bx[2] * (v - X0) / (X1 - X0); } function Y(v) { return bx[1] + bx[3] * (Y1 - v) / (Y1 - Y0); }
      for (var v = X0; v <= X1; v += 100) { ln(X(v), bx[1], X(v), bx[1] + bx[3] + 4, t.figLine, 0.6); tx(String(v), X(v), bx[1] + bx[3] + 14, t.figInk, 'center', false, 11); }
      for (v = Y0; v <= Y1; v += 100) { ln(bx[0] - 4, Y(v), bx[0] + bx[2], Y(v), t.figLine, 0.6); tx(String(v), bx[0] - 7, Y(v), t.figInk, 'right', false, 11); }
      tx('DIC (µmol/kg)', bx[0] + bx[2] / 2, bx[1] + bx[3] + 32, t.figInk, 'center', false, 12); tx('알칼리도 (µmol/kg), 실선은 pCO₂ 등치선(µatm)', 8, 12, t.figInk, 'left', false, 12);
      ctx.save(); ctx.beginPath(); ctx.rect(bx[0], bx[1], bx[2], bx[3]); ctx.clip();
      var lab = [];
      [200, 280, 420, 600, 1000, 1500].forEach(function (p, j) {
        var c = p * k.H, on = false, best = null, ya = Y0 + (Y1 - Y0) * (j % 2 ? 0.7 : 0.86); ctx.beginPath();
        for (var ph = 6.6; ph <= 9.2; ph += 0.01) { var h = Math.pow(10, -ph), b = c * k.k1 / h, o = b * k.k2 / h, A = b + 2 * o + other(k, h), D = c + b + o; if (A < Y0 - 60 || A > Y1 + 60) continue; if (on) ctx.lineTo(X(D), Y(A)); else ctx.moveTo(X(D), Y(A)); on = true; if (!best || Math.abs(A - ya) < Math.abs(best[1] - ya)) best = [D, A]; }
        ctx.strokeStyle = t.figRed; ctx.lineWidth = p === 420 ? 2.6 : 1.4; ctx.stroke(); if (best && best[0] > X0 + 15 && best[0] < X1 - 15) lab.push([p, best]);
      });
      lab.forEach(function (q) { tx(String(q[0]), X(q[1][0]), Y(q[1][1]), t.figRed, 'center', true, 11); });
      /* 발자취 */
      for (var i = 1; i < st.tr.length; i++) {
        var a = [X(st.tr[i - 1][0]), Y(st.tr[i - 1][1])], b = [X(st.tr[i][0]), Y(st.tr[i][1])], dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy), last = i === st.tr.length - 1;
        if (m < 1) continue; ln(a[0], a[1], b[0], b[1], t.figInk, last ? 2.6 : 1.4); dx /= m; dy /= m; var e = last ? 6 : 0, hx = b[0] - dx * e, hy = b[1] - dy * e, z = Math.min(8, m * 0.6);
        ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx - dx * z - dy * z * 0.5, hy - dy * z + dx * z * 0.5); ctx.lineTo(hx - dx * z + dy * z * 0.5, hy - dy * z - dx * z * 0.5); ctx.closePath(); ctx.fillStyle = t.figInk; ctx.fill();
      }
      ctx.restore(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(bx[0], bx[1], bx[2], bx[3]);
      if (st.tr.length > 1) { ctx.beginPath(); ctx.arc(X(2012), Y(2300), 4.5, 0, 7); ctx.fillStyle = t.figPanel; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.6; ctx.stroke(); }
      ctx.beginPath(); ctx.arc(X(st.D), Y(st.A), 6, 0, 7); ctx.fillStyle = t.figBlue; ctx.fill(); ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.4; ctx.stroke();
      /* 값 넷 */
      var px = small ? 10 : w * 0.66 + 14, pw = w - px - 10, py = small ? H * 0.62 - 4 : 28, n = [['pH', r.pH, 'pH', 2], ['pCO₂', r.p, 'p', 0, ' µatm'], ['CO₃²⁻', r.o, 'o', 0, ' µmol/kg'], ['Ω_arag', r.om, 'om', 2]], rh = (H - py - 10) / 4;
      n.forEach(function (q, j) {
        var y = py + j * rh, P = st.prev, d = P ? q[1] - P[q[2]] : 0, rel = P ? Math.abs(d) / Math.abs(P[q[2]]) : 0, s = !P ? '' : rel < 1e-5 ? '그대로' : d > 0 ? '▲ 오름' : '▼ 내림';
        ctx.fillStyle = t.figPaper; ctx.fillRect(px, y, pw, rh - 6); ctx.strokeStyle = t.figLine; ctx.lineWidth = 1; ctx.strokeRect(px, y, pw, rh - 6);
        var cy = y + (rh - 6) / 2, f = function (v) { return v.toFixed(q[3]); };
        if (small) { nm(q[0], px + 8, cy, 13); tx(f(q[1]) + (q[4] || ''), px + 70, cy, t.figInk, 'left', true, 14); tx(s, px + pw - 74, cy, d > 0 ? t.figRed : t.figBlue, 'left', true, 12); if (P) tx('앞 ' + f(P[q[2]]), px + pw - 84, cy, t.figInk, 'right', false, 11); }
        else { nm(q[0], px + 10, cy - 14, 13); tx(f(q[1]) + (q[4] || ''), px + 10, cy + 11, t.figInk, 'left', true, 17); tx(s, px + pw - 10, cy - 14, d > 0 ? t.figRed : t.figBlue, 'right', true, 13); if (P) tx('앞 ' + f(P[q[2]]), px + pw - 10, cy + 11, t.figInk, 'right', false, 12); }
      });
      function nm(s, x, y, sz) { if (s.charAt(0) !== 'Ω') { tx(s, x, y, t.figInk, 'left', true, sz); return; } tx('Ω', x, y, t.figInk, 'left', true, sz); tx('arag', x + sz * 0.85, y + 4, t.figInk, 'left', true, 11); }
      rd.set(st.D.toFixed(0) + ' µmol/kg'); ra.set(st.A.toFixed(0) + ' µmol/kg'); rm.set(st.msg);
    }
    api.onResize(draw); api.onTheme(draw); draw();
  }
});
