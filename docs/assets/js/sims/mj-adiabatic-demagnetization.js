/* 열·통계물리학 1: 단열 소자 냉각 순환 — S–T 도표에서 등온 자기화 → 단열 소자, 되풀이하면 도달 불가능성 */
Sims.register('mj-adiabatic-demagnetization', {
  title: '단열 소자 냉각 순환 — S–T 도표 위의 지그재그',
  caption: '처음 온도(열원), 최대 자기장, 내부 자기장 b 를 정하고 「① 등온 자기화」로 열원 온도에서 자기장을 올려 엔트로피를 줄인 뒤(그만큼의 열 T|ΔS| 가 열원으로 나간다), 「② 단열 소자」로 열 접촉을 끊고 자기장을 0 으로 줄여 보자. 엔트로피가 일정한 채로 √(B² + b²)/T 가 유지되어 B = 0 곡선까지 식는다. 「한 번 더」는 방금 얻은 온도를 새 열원으로 삼아 같은 순환을 되풀이한다. 온도축을 선형으로 바꾸면 걸음이 점점 작아져 유한한 횟수로는 0 K 에 닿지 못함이 보인다. 내부 자기장 b 가 클수록 냉각의 바닥이 높다. 모형: 스핀 1/2, g = 2 인 이상적 상자성체 1 mol, S/R = ln(2cosh y) − y tanh y, y = μ_B√(B² + b²)/(k_BT), μ_B/k_B = 0.6717 K/T. 내부 자기장은 현상론적 모형이고 격자의 열용량은 무시했다.',
  init: function (api) {
    var MU = 0.6717, R = 8.314;
    var st = { Ti: 1.0, Bi: 1.0, lb: -2, Tres: 1.0, phase: 'A', u: 0, B: 0, T: 1.0, path: [], Q: null, Tf: null, n: 0, lin: false };
    function b() { return Math.pow(10, st.lb); }
    function Sr(T, B) {
      var y = MU * Math.sqrt(B * B + b() * b()) / T;
      if (y > 300) return 0;
      return y + Math.log1p(Math.exp(-2 * y)) - y * Math.tanh(y);
    }
    function fmtT(T) {
      if (T >= 0.9995) return T.toFixed(2) + ' K';
      if (T >= 0.9995e-3) return (T * 1e3).toPrecision(3) + ' mK';
      if (T >= 0.9995e-6) return (T * 1e6).toPrecision(3) + ' μK';
      return (T * 1e9).toPrecision(3) + ' nK';
    }
    function fmtTick(e) {   // 로그 축 눈금 10^e K
      var u = e >= 0 ? [0, ' K'] : e >= -3 ? [3, ' mK'] : e >= -6 ? [6, ' μK'] : [9, ' nK'];
      return Math.round(Math.pow(10, e + u[0])) + u[1];
    }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.52; }, label: '상자성 염의 S–T 도표와 냉각 경로' });
    var ctx = cv.ctx;
    var rT = api.readout('온도 T ');
    var rB = api.readout('자기장 B ');
    var rS = api.readout('S/R ');
    var rQ = api.readout('열원으로 나간 열 ');
    var rF = api.readout('나중 온도 T_f ');
    var sTi = api.slider({ id: 'mj-adiabatic-demagnetization-ti', label: '처음 온도 T_i', min: 0.3, max: 4, step: 0.1, value: st.Ti,
      format: function (v) { return v.toFixed(1) + ' K'; }, onInput: function (v) { st.Ti = v; restart(); } });
    var sBi = api.slider({ id: 'mj-adiabatic-demagnetization-bi', label: '최대 자기장 B_i', min: 0.1, max: 8, step: 0.1, value: st.Bi,
      format: function (v) { return v.toFixed(1) + ' T'; }, onInput: function (v) { st.Bi = v; restart(); } });
    var sb = api.slider({ id: 'mj-adiabatic-demagnetization-b', label: '내부 자기장 b', min: -3, max: -1, step: 0.1, value: st.lb,
      format: function (v) { return (+Math.pow(10, v).toPrecision(2)) + ' T'; }, onInput: function (v) { st.lb = Math.round(v * 10) / 10; restart(); } });
    var g = api.group();
    var bMag = api.button('① 등온 자기화', function () { go('mag'); }, { primary: true, parent: g });
    var bDem = api.button('② 단열 소자', function () { go('demag'); }, { primary: true, parent: g });
    var bAgain = api.button('한 번 더', function () { again(); }, { parent: g });
    api.button('처음으로', function () { restart(); }, { parent: g });
    var g2 = api.group();
    var bAxis = api.button('온도축: 로그', function () { st.lin = !st.lin; bAxis.textContent = st.lin ? '온도축: 선형' : '온도축: 로그'; draw(); }, { parent: g2 });
    api.button('예제 13 조건', function () { preset(1.0, 1.0, -2); }, { parent: g2 });

    function preset(Ti, Bi, lb) { st.Ti = Ti; st.Bi = Bi; sTi.input.value = Ti; sBi.input.value = Bi; sb.input.value = lb;
      sTi.set(Ti); sBi.set(Bi); sb.set(lb); st.lb = lb; restart(); }
    function restart() {
      loop.pause(); st.Tres = st.Ti; st.T = st.Ti; st.B = 0; st.phase = 'A'; st.u = 0; st.n = 0;
      st.path = [[st.T, Sr(st.T, 0)]]; st.Q = null; st.Tf = null; ui(); draw();
    }
    function again() {
      if (st.phase !== 'C') return;
      st.Tres = st.T; st.phase = 'A'; st.u = 0; st.B = 0; ui(); draw();
    }
    function go(kind) {
      if ((kind === 'mag' && st.phase !== 'A') || (kind === 'demag' && st.phase !== 'B')) return;
      st.phase = kind; st.u = 0;
      if (kind === 'mag') st.S0 = Sr(st.Tres, 0);
      ui();
      if (api.reduced) { advance(1); return; }
      loop.play();
    }
    function advance(du) {
      st.u = Math.min(1, st.u + du);
      if (st.phase === 'mag') {
        st.B = st.Bi * st.u; st.T = st.Tres;
        st.Q = st.Tres * R * (st.S0 - Sr(st.T, st.B));
      } else if (st.phase === 'demag') {
        st.B = st.Bi * (1 - st.u);
        st.T = st.Tres * Math.sqrt(st.B * st.B + b() * b()) / Math.sqrt(st.Bi * st.Bi + b() * b());
      }
      st.path.push([st.T, Sr(st.T, st.B)]);
      if (st.u >= 1) {
        loop.pause();
        if (st.phase === 'mag') st.phase = 'B';
        else { st.phase = 'C'; st.Tf = st.T; st.n += 1; }
        ui();
      }
      draw();
    }
    var loop = api.loop(function (dt) { advance(dt / 1.4); });
    loop.pause();
    function ui() {
      bMag.disabled = st.phase !== 'A'; bDem.disabled = st.phase !== 'B'; bAgain.disabled = st.phase !== 'C';
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, h);
      var r = { x: 52, y: 14, w: w - 70, h: h - 56 };
      /* 로그 축의 왼쪽 끝: 되풀이해 더 식으면 넓힌다(10 μK 보다 낮아질 때) */
      var tlow = st.T; st.path.forEach(function (q) { if (q[0] < tlow) tlow = q[0]; });
      var lo = Math.max(-12, Math.min(-5, Math.floor(Math.log10(Math.max(tlow, 1e-12)) - 0.3))), hi = 1, tmax = Math.max(st.Ti * 1.15, 0.35);
      function X(Tk) {
        if (st.lin) return r.x + Tk / tmax * r.w;
        return r.x + (Math.log10(Math.max(Tk, 1e-12)) - lo) / (hi - lo) * r.w;
      }
      function Y(s) { return r.y + r.h - s / 0.75 * r.h; }
      // 눈금
      ctx.font = '12px ' + T.fontBody; ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted;
      ctx.textAlign = 'center';
      var xt = st.lin ? niceTicks(tmax) : []; if (!st.lin) for (var e = lo; e <= hi; e++) xt.push(e);
      xt.forEach(function (v, i) {
        var Tk = st.lin ? v : Math.pow(10, v), x = X(Tk);
        ctx.beginPath(); ctx.moveTo(x, r.y); ctx.lineTo(x, r.y + r.h); ctx.stroke();
        if (st.lin ? (!narrow || i % 2 === 0) : ((!narrow && xt.length <= 8) || (hi - v) % 2 === 0)) ctx.fillText(st.lin ? (v === 0 ? '0' : fmtT(v)) : fmtTick(v), x, r.y + r.h + 14);
      });
      ctx.textAlign = 'right';
      [0, 0.2, 0.4, 0.6].forEach(function (s) { ctx.beginPath(); ctx.moveTo(r.x, Y(s)); ctx.lineTo(r.x + r.w, Y(s)); ctx.stroke(); ctx.fillText(s.toFixed(1), r.x - 5, Y(s) + 4); });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = T.figInk; ctx.font = '13px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('온도 T (' + (st.lin ? '선형' : '로그') + ' 눈금)', r.x + r.w / 2, r.y + r.h + 32);
      ctx.save(); ctx.translate(16, r.y + r.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('S/R', 0, 0); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
      // ln 2
      ctx.setLineDash([6, 4]); ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(r.x, Y(Math.LN2)); ctx.lineTo(r.x + r.w, Y(Math.LN2)); ctx.stroke(); ctx.setLineDash([]);
      // 두 곡선
      function crv(B, col) {
        ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.beginPath();
        for (var i = 0; i <= 400; i++) {
          var Tk = st.lin ? 1e-6 + tmax * i / 400 : Math.pow(10, lo + (hi - lo) * i / 400);
          var x = X(Tk), y = Y(Sr(Tk, B));
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      crv(0, T.figBlue); crv(st.Bi, T.figRed);
      // 지나온 경로
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2; ctx.beginPath();
      st.path.forEach(function (p, i) { var x = X(p[0]), y = Y(p[1]); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
      ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(X(st.T), Y(Sr(st.T, st.B)), 5.5, 0, 2 * Math.PI); ctx.fill();
      ctx.restore();
      ctx.font = 'italic 13px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.lineWidth = 3; ctx.strokeStyle = T.figPaper;
      var lb0 = 'B = 0', lb1 = 'B = ' + st.Bi.toFixed(1) + ' T';
      ctx.strokeText(lb0, r.x + 8, r.y + 16); ctx.fillStyle = T.figBlue; ctx.fillText(lb0, r.x + 8, r.y + 16);
      ctx.strokeText(lb1, r.x + 74, r.y + 16); ctx.fillStyle = T.figRed; ctx.fillText(lb1, r.x + 74, r.y + 16);
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText('ln 2', r.x + r.w - 6, Y(Math.LN2) - 5);
      rT.set(fmtT(st.T)); rB.set(st.B.toFixed(2) + ' T'); rS.set(Sr(st.T, st.B).toFixed(3));
      rQ.set(st.Q == null ? '–' : st.Q < 1e-3 ? '≈ 0 J/mol' : (st.Q < 0.1 ? st.Q.toPrecision(2) : st.Q.toFixed(2)) + ' J/mol'); rF.set(st.Tf == null ? '–' : fmtT(st.Tf) + ' (' + st.n + '번째)');
    }
    function niceTicks(tmax) {
      var steps = [0.05, 0.1, 0.2, 0.5, 1], s = 1;
      for (var i = 0; i < steps.length; i++) if (tmax / steps[i] <= 6) { s = steps[i]; break; }
      var out = []; for (var v = 0; v <= tmax + 1e-9; v += s) out.push(+v.toFixed(3)); return out;
    }
    api.onResize(draw);
    restart();
  },
});
