/* 핵·입자물리학 4 ⑦~⑨: 4인자 공식과 1묶음 점 동특성 — 즉발 도약, 원자로 주기, 지발 중성자의 역할, 도플러 되먹임, 제논 */
Sims.register('mj-reactor-kinetics', {
  title: '원자로 동특성 실험실 — 4인자, 반응도, 지발 중성자',
  caption: '왼쪽 막대는 4인자 공식 k∞ = ηεpf 와 누설을 피할 확률 P_NL = 1/(1 + M²(π/R)²) 이다. 농축도·감속재·노심 반지름(맨 구)을 바꾸면 막대와 k_eff 가 바뀐다(η 는 예제 8 의 단면적으로 계산하고, ε·p·f·M² 는 감속재마다 정한 교육용 어림값이다). 처음에는 보상 흡수체(붕산·제어봉 뱅크)로 임계에 맞춰 두었고, 조절 제어봉을 빼거나 넣으면 반응도 ρ_k 가 생긴다. 오른쪽은 1묶음 점 동특성 방정식 dn/dt = ((ρ_k − β)/Λ)n + λC, dC/dt = (β/Λ)n − λC(β = 0.0065, λ = 0.077 s⁻¹, Λ = 10⁻⁴ s)를 짧은 구간마다 정확한 행렬 지수로 풀어 그린 상대 출력이다: 즉발 도약 뒤 느린 주기가 이어진다. ‘예제 10 조건’은 ρ_k = 0.0010 을 정확히 넣는다. ‘지발 중성자 끄기’를 누르면 같은 반응도에서 출력이 순식간에 치솟아 자동 정지한다. ‘도플러 되먹임’은 연료 온도 계수 −3 pcm/K(온도 상승은 출력에 비례해 몇 초 늦게 따라감)를, ‘제논’은 정지 뒤 ¹³⁵I → ¹³⁵Xe 의 양을 시간 가속으로 보인다. 모두 원자로 물리 입문용의 단순 모형이다.',
  init: function (api) {
    var BETA = 0.0065, LAM = 0.077, GEN = 1e-4;
    var MOD = [
      { n: '경수 H₂O', eps: 1.05, p: 0.78, am: 2.2, M2: 60 },
      { n: '중수 D₂O', eps: 1.03, p: 0.90, am: 0.25, M2: 250 },
      { n: '흑연', eps: 1.03, p: 0.90, am: 0.75, M2: 700 },
    ];
    var st = { e: 3.0, m: 0, R: 100, rod: 0.5, rhoOv: null, beta: true, dop: false, xe: false, fast: false,
      n: 1, C: BETA / (LAM * GEN), t: 0, dT: 0, hist: [[0, 1]], stopped: '', shim: 0, xt: 0 };
    function factors() {
      var e = st.e / 100, M = MOD[st.m];
      var fuel = e * 684 + (1 - e) * 2.7;
      var eta = 2.43 * e * 585 / fuel, f = fuel / (fuel + M.am);
      var B = Math.PI / st.R, PNL = 1 / (1 + M.M2 * B * B);
      var kinf = eta * M.eps * M.p * f;
      return { eta: eta, eps: M.eps, p: M.p, f: f, PNL: PNL, kinf: kinf, keff: kinf * PNL };
    }
    function rhoStatic() { var k = factors().keff; return (k - 1) / k; }
    function g(d) { return d - Math.sin(2 * Math.PI * d) / (2 * Math.PI); }
    var WROD = 0.016;
    function rhoRod() { return WROD * (g(0.5) - g(st.rod)); }
    function rhoExt() { return st.rhoOv !== null ? st.rhoOv : rhoStatic() - st.shim + rhoRod(); }
    function rhoTot() { return rhoExt() + (st.dop ? -3e-5 * st.dT : 0); }
    function critical() { st.shim = Math.max(0, rhoStatic()); }
    function reset() {
      st.n = 1; st.C = st.beta ? BETA / (LAM * GEN) : 0; st.t = 0; st.dT = 0; st.hist = [[0, 1]]; st.stopped = ''; st.xt = 0;
    }
    critical();

    // 한 구간(ρ 일정)의 정확한 풀이: x(h) = exp(Ah) x(0)
    function step(h, rho) {
      var b = st.beta ? BETA : 0;
      var a = (rho - b) / GEN, c = b / GEN, d = -LAM;
      var tr = a + d, det = a * d - LAM * c, disc = Math.sqrt(Math.max(tr * tr - 4 * det, 0));
      var w1 = (tr + disc) / 2, w2 = (tr - disc) / 2;
      var n = st.n, C = st.C, e1 = Math.exp(w1 * h), e2 = Math.exp(w2 * h), nn, CC;
      if (Math.abs(w1 - w2) < 1e-9) { nn = n * Math.exp(a * h); CC = C; }
      else {
        // exp(Ah) = [e1 (A − w2 I) − e2 (A − w1 I)] / (w1 − w2)
        var q = 1 / (w1 - w2);
        nn = q * (e1 * ((a - w2) * n + LAM * C) - e2 * ((a - w1) * n + LAM * C));
        CC = q * (e1 * (c * n + (d - w2) * C) - e2 * (c * n + (d - w1) * C));
      }
      st.n = nn; st.C = CC;
      if (st.dop) { var tgt = 150 * (st.n - 1), tau = 4; st.dT = tgt + (st.dT - tgt) * Math.exp(-h / tau); }
    }
    function advance(simDt) {
      var hmax = 0.01;
      while (simDt > 1e-12 && !st.stopped) {
        var h = Math.min(hmax, simDt);
        step(h, rhoTot()); st.t += h; simDt -= h;
        var last = st.hist[st.hist.length - 1];
        if (st.t - last[0] >= 0.05 || st.n > 1e3) st.hist.push([st.t, st.n]);
        if (st.n > 1e4) st.stopped = '출력이 10⁴ 배를 넘어 자동 정지(t = ' + st.t.toFixed(st.t < 1 ? 3 : 1) + ' s)';
        if (st.t >= 120) st.stopped = '120 s 끝';
      }
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.5 : 0.62; }, label: '4인자 막대와 k_eff, 상대 출력의 시간 변화(로그), 제논' });
    var ctx = cv.ctx;
    var rK = api.readout('k_eff '), rRho = api.readout('반응도 ρ_k '), rP = api.readout('주기 '), rN = api.readout('출력 n ');
    var g1 = api.group(), mb = [];
    MOD.forEach(function (M, i) { mb.push(api.button(M.n, function () { st.m = i; syncB(); poke(); }, { toggle: true, pressed: i === st.m, parent: g1 })); });
    api.slider({ id: 'mj-reactor-kinetics-e', label: '농축도', min: 0.72, max: 5, step: 0.01, value: st.e, format: function (v) { return v.toFixed(2) + ' %'; }, onInput: function (v) { st.e = v; poke(); } });
    api.slider({ id: 'mj-reactor-kinetics-R', label: '노심 반지름 R', min: 20, max: 500, step: 1, value: st.R, format: function (v) { return v.toFixed(0) + ' cm'; }, onInput: function (v) { st.R = v; poke(); } });
    var sRod = api.slider({ id: 'mj-reactor-kinetics-rod', label: '조절 제어봉 삽입 깊이', min: 0, max: 1, step: 0.005, value: st.rod,
      format: function (v) { return (v * 100).toFixed(1) + ' %'; }, onInput: function (v) { st.rod = v; st.rhoOv = null; poke(); } });
    var g2 = api.group();
    api.button('임계로 맞춤·처음부터', function () { critical(); sRod.set(0.5); reset(); play(); }, { parent: g2, primary: true });
    api.button('예제 10 조건(ρ_k = 0.0010)', function () { critical(); st.rhoOv = 0.0010; reset(); play(); }, { parent: g2 });
    var bB = api.button('지발 중성자 끄기', function (b) { st.beta = !st.beta; b.setAttribute('aria-pressed', st.beta ? 'false' : 'true'); reset(); play(); }, { parent: g2, toggle: true });
    var g3 = api.group();
    api.button('도플러 되먹임', function (b) { st.dop = !st.dop; b.setAttribute('aria-pressed', st.dop ? 'true' : 'false'); draw(); }, { parent: g3, toggle: true });
    api.button('제논(정지 뒤)', function (b) { st.xe = !st.xe; st.xt = 0; b.setAttribute('aria-pressed', st.xe ? 'true' : 'false'); play(); }, { parent: g3, toggle: true });
    api.button('빠르게 ×10', function (b) { st.fast = !st.fast; b.setAttribute('aria-pressed', st.fast ? 'true' : 'false'); }, { parent: g3, toggle: true });
    function poke() { if (st.stopped) reset(); play(); }
    function syncB() { mb.forEach(function (b, i) { b.setAttribute('aria-pressed', i === st.m ? 'true' : 'false'); }); }

    // 제논(정지 뒤): 평형에서 φ = 10¹⁴ cm⁻²s⁻¹ 로 운전하다 정지
    var lI = Math.LN2 / (6.57 * 3600), lX = Math.LN2 / (9.14 * 3600), sX = 2.6e-18, phi = 1e14, gI = 0.0639, gX = 0.00237;
    var I0 = gI * phi / lI, X0 = (gI + gX) * phi / (lX + sX * phi);
    function xe(th) { var t = th * 3600; return (X0 * Math.exp(-lX * t) + lI * I0 / (lX - lI) * (Math.exp(-lI * t) - Math.exp(-lX * t))) / X0; }
    var xpk = 0, tpk = 0; for (var h = 0; h <= 48; h += 0.05) { var v = xe(h); if (v > xpk) { xpk = v; tpk = h; } }

    var lp = api.loop(function (dt) {
      var speed = st.fast ? 20 : 2;
      if (!st.stopped) advance(dt * speed);
      if (st.xe && st.xt < 48) st.xt = Math.min(48, st.xt + dt * 4);
      draw();
      if (st.stopped && (!st.xe || st.xt >= 48)) lp.pause();
    });
    function play() { if (api.reduced) { advance(st.beta ? 120 : 5); st.xt = 48; draw(); } else { lp.play(); draw(); } }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      ctx.clearRect(0, 0, W, H);
      var F = factors(), rho = rhoTot();
      rK.set(F.keff.toFixed(3) + ' (k∞ ' + F.kinf.toFixed(3) + ')');
      rRho.set((rho * 1e5).toFixed(0) + ' pcm = ' + (rho / BETA).toFixed(2) + ' 달러');
      rN.set(st.n < 1e4 ? st.n.toPrecision(3) : '10⁴ 넘음');
      // 주기: 최근 1 s 의 ln n 기울기
      var hs = st.hist, per = '–';
      if (hs.length > 3) { var j = hs.length - 1, k = j; while (k > 0 && hs[j][0] - hs[k][0] < 1) k--; var dtt = hs[j][0] - hs[k][0];
        if (dtt > 0.04) { var sl = Math.log(hs[j][1] / hs[k][1]) / dtt; per = Math.abs(sl) < 1e-4 ? '무한대(일정)' : (Math.abs(1 / sl) < 1 ? (1000 / sl).toFixed(0) + ' ms' : (1 / sl).toFixed(1) + ' s'); } }
      rP.set(per);
      var A, B, C;
      if (narrow) { A = { x: 0, y: 0, w: W, h: H * 0.33 }; B = { x: 0, y: H * 0.34, w: W, h: st.xe ? H * 0.4 : H * 0.66 }; C = { x: 0, y: H * 0.75, w: W, h: H * 0.25 }; }
      else { A = { x: 0, y: 0, w: W * 0.33, h: H }; B = { x: W * 0.34, y: 0, w: W * 0.66, h: st.xe ? H * 0.62 : H }; C = { x: W * 0.34, y: H * 0.64, w: W * 0.66, h: H * 0.36 }; }
      // ── 4인자 막대
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('4인자와 누설 (' + MOD[st.m].n + ')', A.x + 6, A.y + 14);
      var items = [['η', F.eta], ['ε', F.eps], ['p', F.p], ['f', F.f], ['P_NL', F.PNL], ['k_eff', F.keff]];
      var l = A.x + 28, r = A.x + A.w - 10, t = A.y + 30, b = A.y + A.h - 34, ymax = 2.2;
      var Y = function (v) { return b - v / ymax * (b - t); };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      [0, 0.5, 1, 1.5, 2].forEach(function (v) { ctx.beginPath(); ctx.moveTo(l, Y(v)); ctx.lineTo(r, Y(v)); ctx.stroke(); ctx.fillText(String(v), l - 4, Y(v) + 4); });
      ctx.strokeStyle = T.figInk; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(l, Y(1)); ctx.lineTo(r, Y(1)); ctx.stroke(); ctx.setLineDash([]);
      var bw = (r - l) / items.length;
      items.forEach(function (it, i) {
        var x = l + i * bw + bw * 0.18, w = bw * 0.64, last = i === 5;
        ctx.fillStyle = last ? (it[1] >= 1 ? T.figRed : T.figBlue) : T.figTeal; ctx.globalAlpha = last ? 0.9 : 0.75;
        ctx.fillRect(x, Y(it[1]), w, Y(0) - Y(it[1])); ctx.globalAlpha = 1;
        ctx.fillStyle = T.figInk; ctx.font = '10px ' + T.fontMono; ctx.textAlign = 'center';
        ctx.fillText(it[1].toFixed(2), x + w / 2, Y(it[1]) - 4);
        ctx.font = (last ? '600 ' : '') + '12px ' + T.fontBody; ctx.fillText(it[0], x + w / 2, b + 15);
      });
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      var sh = st.shim, msg = rhoStatic() < 0 ? '보상 흡수체를 다 빼도 미임계' : '보상 흡수체 약 ' + (Math.round(sh * 1e3) * 100) + ' pcm (Δk/k ' + sh.toFixed(2) + ')';
      ctx.fillText(msg, A.x + 6, b + 30);
      // ── 출력 n(t)
      var lt = B.x + 50, rt = B.x + B.w - 10, tt = B.y + 26, bt = B.y + B.h - 30;
      var y0 = -2, y1 = 4, tmax = st.beta ? 120 : Math.max(2, Math.min(120, Math.ceil(st.t * 1.2 + 0.5)));
      var X = function (v) { return lt + v / tmax * (rt - lt); }, YN = function (v) { return bt - (Math.log10(Math.max(v, 1e-3)) - y0) / (y1 - y0) * (bt - tt); };
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('상대 출력 n(t) (로그)' + (st.beta ? '' : ' — 지발 중성자 없음'), B.x + 6, B.y + 14);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      for (var e = y0; e <= y1; e++) {
        ctx.textAlign = 'right'; ctx.fillText(e === 0 ? '1' : '10' + sup(e), lt - 4, YN(Math.pow(10, e)) + 4);
        ctx.strokeStyle = T.rule; ctx.beginPath(); ctx.moveTo(lt, YN(Math.pow(10, e))); ctx.lineTo(rt, YN(Math.pow(10, e))); ctx.stroke();
      }
      ctx.textAlign = 'center';
      var tk = tmax > 60 ? 20 : tmax > 20 ? 5 : tmax > 5 ? 1 : 0.5;
      for (var u = 0; u <= tmax + 1e-9; u += tk) ctx.fillText(String(+u.toFixed(1)), X(u), bt + 14);
      ctx.font = '11px ' + T.fontBody; ctx.fillText('시간 t (s)', (lt + rt) / 2, bt + 26);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(lt, tt); ctx.lineTo(lt, bt); ctx.lineTo(rt, bt); ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.rect(lt, tt - 2, rt - lt, bt - tt + 4); ctx.clip();
      ctx.strokeStyle = st.beta ? T.figBlue : T.figRed; ctx.lineWidth = 2.4; ctx.beginPath();
      hs.forEach(function (p, i) { if (i === 0) ctx.moveTo(X(p[0]), YN(p[1])); else ctx.lineTo(X(p[0]), YN(p[1])); });
      ctx.lineTo(X(st.t), YN(st.n)); ctx.stroke();
      ctx.restore();
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figMuted;
      ctx.fillText('t = ' + st.t.toFixed(st.t < 2 ? 3 : 1) + ' s' + (st.dop ? ', 연료 온도 변화 ' + st.dT.toFixed(0) + ' K' : ''), lt + 6, tt + 12);
      if (st.stopped) { ctx.fillStyle = T.figRed; ctx.font = '600 12px ' + T.fontBody; ctx.fillText(st.stopped, lt + 6, tt + 28); }
      if (rho >= BETA) { ctx.fillStyle = T.figRed; ctx.font = '600 12px ' + T.fontBody; ctx.fillText('ρ_k ≥ β: 즉발 임계', lt + 6, tt + 44); }
      // ── 제논
      if (st.xe) {
        var l2 = C.x + 50, r2 = C.x + C.w - 10, t2 = C.y + 24, b2 = C.y + C.h - 28, ym = Math.ceil(xpk * 2) / 2;
        var X2 = function (h) { return l2 + h / 48 * (r2 - l2); }, Y2 = function (v) { return b2 - v / ym * (b2 - t2); };
        ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('정지 뒤 ¹³⁵Xe 양(운전 중 평형 = 1, 시간 가속)', C.x + 6, C.y + 13);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(l2, t2); ctx.lineTo(l2, b2); ctx.lineTo(r2, b2); ctx.stroke();
        ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
        for (var vv = 0; vv <= ym + 1e-9; vv += 1) ctx.fillText(String(vv), l2 - 4, Y2(vv) + 4);
        ctx.textAlign = 'center';
        [0, 12, 24, 36, 48].forEach(function (hh) { ctx.fillText(hh + ' h', X2(hh), b2 + 13); });
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.2; ctx.beginPath();
        for (var q = 0; q <= 200; q++) { var hh = st.xt * q / 200; if (q === 0) ctx.moveTo(X2(hh), Y2(xe(hh))); else ctx.lineTo(X2(hh), Y2(xe(hh))); }
        ctx.stroke();
        ctx.fillStyle = T.figViolet; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        if (st.xt >= tpk) ctx.fillText('봉우리 약 ' + tpk.toFixed(0) + ' 시간 뒤, 평형의 ' + xpk.toFixed(1) + ' 배', X2(tpk) + 6, Y2(xpk) + 4);
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
        ctx.fillText('정지 뒤 ' + st.xt.toFixed(0) + ' 시간', r2, t2 + 2);
      }
    }
    function sup(v) { var m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴' }; return String(v).split('').map(function (c) { return m[c] || c; }).join(''); }
    api.onResize(draw);
    play();
    // node 시험용
    api._test = { st: st, advance: advance, reset: reset, critical: critical, rhoTot: rhoTot, factors: factors, xe: xe, tpk: function () { return tpk; } };
  },
});
