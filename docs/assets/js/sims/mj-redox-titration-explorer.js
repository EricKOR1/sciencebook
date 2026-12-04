/* 분석화학 5: 산화환원 적정 곡선과 지시약 오차 탐색기 — 두 짝의 네른스트 식과 전자 균형을 엄밀히 풀어 그린 E–V 곡선 */
Sims.register('mj-redox-titration-explorer', {
  title: '산화환원 적정 곡선과 지시약 오차 탐색기',
  caption: '보기 조건을 고른 뒤 형식 전위, 전자 수, pH, 적정액 농도, 지시약을 바꾸어 보자. 곡선은 매 전위에서 분석물 짝(Red₁ → Ox₁ + n₁e⁻)과 적정액 짝(Ox₂ + mH⁺ + n₂e⁻ → Red₂)의 네른스트 식과 전자 균형 n₁c₁V₁·f₁ = n₂c₂V·f₂를 엄밀히 풀어 계산한다. 굵은 점은 당량점, 보라 띠는 지시약의 변색 범위 E°′_In ± 0.05916/n_In이고, 띠 가운데(E°′_In)에 이르는 부피를 종말점으로 보아 적정 오차를 낸다. 25 ℃, 분석물은 어느 보기나 0.0500 M, 50.00 mL, 반응식의 화학종 계수는 모두 1(다이크로뮴산처럼 Cr³⁺가 2개 생기는 반응은 다루지 않음), pH는 일정, 지시약이 소비하는 전자는 무시했다.',
  init: function (api) {
    var K = 0.05916;
    var P = [
      { n: 'Fe²⁺ ← Ce⁴⁺ (1 M H₂SO₄)', E1: 0.68, n1: 1, E2: 1.44, n2: 1, m: 0, pH: 0, C2: 0.1, Ei: 1.11, ni: 1, ind: '페로인' },
      { n: 'Fe²⁺ ← Ce⁴⁺ (1 M HClO₄)', E1: 0.73, n1: 1, E2: 1.70, n2: 1, m: 0, pH: 0, C2: 0.1, Ei: 1.11, ni: 1, ind: '페로인' },
      { n: 'Fe²⁺ ← MnO₄⁻', E1: 0.68, n1: 1, E2: 1.507, n2: 5, m: 8, pH: 0, C2: 0.02, Ei: 1.25, ni: 1, ind: '나이트로페로인' },
      { n: 'Sn²⁺ ← Fe³⁺ (1 M HCl)', E1: 0.14, n1: 2, E2: 0.70, n2: 1, m: 0, pH: 0, C2: 0.1, Ei: 0.36, ni: 2, ind: '인디고 테트라설폰산' }
    ];
    var st = {}; var C1 = 0.0500, V1 = 50.00;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.0 : 0.56; }, label: '적정액 부피에 대한 전위 곡선' });
    var ctx = cv.ctx;
    var rEq = api.readout('당량점  '), rJump = api.readout('99.9 %~100.1 %  '), rInd = api.readout('지시약  ');
    var gp = api.group();
    var bp = P.map(function (p, k) { return api.button(p.n, function () { load(k); }, { toggle: true, pressed: k === 0, parent: gp }); });
    function nGroup(label, key, opts) {
      var g = api.group(), s = document.createElement('span'); s.textContent = label; s.style.fontSize = '0.9em'; g.appendChild(s);
      var bs = opts.map(function (v) { return api.button(String(v), function () { st[key] = v; syncN(); draw(); }, { toggle: true, parent: g }); });
      return { bs: bs, opts: opts, key: key };
    }
    var gN = [nGroup('n₁: ', 'n1', [1, 2, 5, 6]), nGroup('n₂: ', 'n2', [1, 2, 5, 6]), nGroup('지시약 n: ', 'ni', [1, 2])];
    function syncN() { gN.forEach(function (g) { g.bs.forEach(function (b, i) { b.setAttribute('aria-pressed', String(g.opts[i] === st[g.key])); }); }); }
    function f2(v) { return v.toFixed(2); }
    var sl = {
      E1: api.slider({ id: 'mj-redox-titration-explorer-e1', label: 'E°′₁ 분석물 짝 (V)', min: -0.2, max: 1.2, step: 0.01, value: 0.68, format: f2, onInput: function (v) { st.E1 = v; draw(); } }),
      E2: api.slider({ id: 'mj-redox-titration-explorer-e2', label: 'E°′₂ 적정액 짝 (V)', min: 0.2, max: 1.8, step: 0.001, value: 1.44, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.E2 = v; draw(); } }),
      m: api.slider({ id: 'mj-redox-titration-explorer-m', label: '적정액 짝의 H⁺ 계수 m', min: 0, max: 14, step: 1, value: 0, format: String, onInput: function (v) { st.m = v; draw(); } }),
      pH: api.slider({ id: 'mj-redox-titration-explorer-ph', label: 'pH', min: 0, max: 3, step: 0.1, value: 0, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.pH = v; draw(); } }),
      C2: api.slider({ id: 'mj-redox-titration-explorer-c2', label: '적정액 농도 (M)', min: 0.01, max: 0.2, step: 0.005, value: 0.1, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.C2 = v; draw(); } }),
      Ei: api.slider({ id: 'mj-redox-titration-explorer-ei', label: '지시약 E°′_In (V)', min: 0.2, max: 1.6, step: 0.01, value: 1.11, format: f2, onInput: function (v) { st.Ei = v; st.ind = ''; draw(); } })
    };
    function load(k) {
      var p = P[k]; for (var key in p) st[key] = p[key];
      bp.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === k)); });
      ['E1', 'E2', 'm', 'pH', 'C2'].forEach(function (key) { sl[key].input.value = p[key]; sl[key].input.dispatchEvent(new Event('input')); });
      sl.Ei.input.value = p.Ei; sl.Ei.input.dispatchEvent(new Event('input')); st.ind = p.ind;
      syncN(); draw();
    }
    function E2p() { return st.E2 - st.m / st.n2 * K * st.pH; }
    function Vof(E) {
      var fa = 1 / (1 + Math.pow(10, -st.n1 * (E - st.E1) / K));
      var fb = 1 / (1 + Math.pow(10, st.n2 * (E - E2p()) / K));
      return st.n1 * C1 * V1 * fa / (st.n2 * st.C2 * fb);
    }
    function Eof(V) {   // V(E)가 단조 증가하므로 이분법
      var lo = Math.min(st.E1, E2p()) - 1.5, hi = Math.max(st.E1, E2p()) + 1.5;
      for (var i = 0; i < 90; i++) { var mid = (lo + hi) / 2; if (Vof(mid) < V) lo = mid; else hi = mid; }
      return (lo + hi) / 2;
    }
    function draw() {
      if (st.E1 === undefined) return;
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var Ve = st.n1 * C1 * V1 / (st.n2 * st.C2), Vmax = 2 * Ve;
      var Eeq = Eof(Ve), Elo = Eof(0.999 * Ve), Ehi = Eof(1.001 * Ve);
      var Eform = (st.n1 * st.E1 + st.n2 * E2p()) / (st.n1 + st.n2);
      var ymin = Math.floor((Eof(0.02 * Ve) - 0.08) * 10) / 10, ymax = Math.ceil((Eof(Vmax) + 0.08) * 10) / 10;
      ymin = Math.min(ymin, Math.floor((st.Ei - 0.1) * 10) / 10); ymax = Math.max(ymax, Math.ceil((st.Ei + 0.1) * 10) / 10);
      var L = narrow ? 46 : 58, R = w - (narrow ? 10 : 20), Tp = 18, B = h - 44;
      var X = function (v) { return L + v / Vmax * (R - L); }, Y = function (e) { return B - (e - ymin) / (ymax - ymin) * (B - Tp); };
      // 지시약 띠
      var dEi = K / st.ni;
      ctx.fillStyle = T.figSoftViolet; ctx.fillRect(L, Y(st.Ei + dEi), R - L, Y(st.Ei - dEi) - Y(st.Ei + dEi));
      // 격자
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      var xs = Vmax > 60 ? 20 : 10;
      for (var v = 0; v <= Vmax + 1e-9; v += xs) { ctx.beginPath(); ctx.moveTo(X(v), Tp); ctx.lineTo(X(v), B); ctx.stroke(); ctx.textAlign = 'center'; ctx.fillText(String(Math.round(v)), X(v), B + 14); }
      var ystep = (ymax - ymin) > 1.2 ? 0.2 : 0.1;
      for (var e = Math.ceil(ymin / ystep - 1e-9) * ystep; e <= ymax + 1e-9; e += ystep) { ctx.beginPath(); ctx.moveTo(L, Y(e)); ctx.lineTo(R, Y(e)); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(e.toFixed(1).replace('-', '−'), L - 5, Y(e) + 4); }
      ctx.strokeStyle = T.figLine; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('적정액 부피 (mL)', (L + R) / 2, B + 31);
      ctx.save(); ctx.translate(12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('E (V vs SHE)', 0, 0); ctx.restore();
      // 당량점 세로선
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted;
      ctx.beginPath(); ctx.moveTo(X(Ve), Tp); ctx.lineTo(X(Ve), B); ctx.stroke(); ctx.setLineDash([]);
      // 곡선: 전위를 매개로
      ctx.save(); ctx.beginPath(); ctx.rect(L, Tp, R - L, B - Tp); ctx.clip();
      ctx.strokeStyle = T.figAccent; ctx.lineWidth = 3; ctx.beginPath();
      var e0 = Eof(0.002 * Ve), e1 = Eof(Vmax), first = true;
      for (var i = 0; i <= 1200; i++) {
        var E = e0 + (e1 - e0) * i / 1200, V = Vof(E);
        if (first) { ctx.moveTo(X(V), Y(E)); first = false; } else ctx.lineTo(X(V), Y(E));
      }
      ctx.stroke(); ctx.restore();
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(Ve), Y(Eeq), 6, 0, 7); ctx.fill();
      // 지시약 종말점
      var Vend = Vof(st.Ei), Vs = Vof(st.Ei - dEi), Vf = Vof(st.Ei + dEi);
      if (Vend < Vmax) { ctx.fillStyle = T.figViolet; ctx.beginPath(); ctx.arc(X(Vend), Y(st.Ei), 4.5, 0, 7); ctx.fill(); }
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figViolet; ctx.textAlign = 'left';
      ctx.fillText('변색 범위 ' + (st.Ei - dEi).toFixed(3) + '~' + (st.Ei + dEi).toFixed(3) + ' V', L + 6, Y(st.Ei + dEi) - 4);
      ctx.fillStyle = T.figRed; ctx.textAlign = 'left';
      ctx.fillText('당량점 ' + Eeq.toFixed(3) + ' V', X(Ve) + 8, Y(Eeq) + (Eeq > st.Ei ? -8 : 16));
      // 반당량점·2Ve 표시
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('Ve = ' + Ve.toFixed(2) + ' mL', X(Ve), B - 6);
      rEq.set(Ve.toFixed(2) + ' mL, E = ' + Eeq.toFixed(3) + ' V (식 (n₁E°′₁ + n₂E°′₂)/(n₁ + n₂) = ' + Eform.toFixed(3) + ' V' + (st.m ? ', E°′₂에 −(m/n₂)(0.05916)pH 포함' : '') + ')');
      rJump.set(Elo.toFixed(3) + ' → ' + Ehi.toFixed(3) + ' V (폭 ' + (Ehi - Elo).toFixed(3) + ' V)');
      function pv(x) { return x >= Vmax ? '> ' + Vmax.toFixed(1) : x.toFixed(3); }
      var err = (Vend - Ve) / Ve * 100;
      rInd.set((st.ind ? st.ind + ' ' : '') + 'E°′ ' + st.Ei.toFixed(2) + ' V, n = ' + st.ni + ' · 변색 ' + pv(Vs) + '~' + pv(Vf) + ' mL · 종말점 ' + pv(Vend) + ' mL · 적정 오차 ' + (Vend >= Vmax ? '+100 % 넘음' : (Math.abs(err) < 0.001 ? '|오차| < 0.001 %' : (err >= 0 ? '+' : '−') + Math.abs(err).toPrecision(2) + ' %')));
    }
    api.onResize(draw);
    load(0);
  },
});
