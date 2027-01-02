/* 무기화학 2: 기준 진동 관찰기 — 분자와 기준 진동을 고르면 원자의 진동, 쌍극자 벡터, 분극률 타원체가 함께 움직이고 적외선·라만 활성을 비교한다.
   변위 벡터는 scratchpad/v-ichem-2/modes.py 에서 간단한 원자가 힘장으로 계산(질량 가중 헤세 행렬, 병진·회전 제거, 기약 표현 판정)한 자료.
   쌍극자는 부분 전하 모형, 분극률은 결합 분극률 모형으로 이 자리에서 계산하며, 두 모형의 활성 판정이 지표표와 같음을 check_activity.py 로 확인했다. */
(function () {
  var D = {"H2O":{"el":["O","H","H"],"p":[[0.0,0.0,0.0],[0.7591,0.0,-0.5877],[-0.7591,0.0,-0.5877]],"bonds":[[0,1,1],[0,2,1]],"q":[-0.66,0.33,0.33],"modes":[{"irrep":"A₁","nu":3657,"approx":false,"ir":true,"raman":true,"comps":[[[0.0,-0.0,0.1002],[1.0,0.0,-0.7954],[-1.0,0.0,-0.7954]]]},{"irrep":"A₁","nu":1595,"approx":false,"ir":true,"raman":true,"comps":[[[0.0,0.0,-0.126],[0.8956,-0.0,1.0],[-0.8956,0.0,1.0]]]},{"irrep":"B₁","nu":3756,"approx":false,"ir":true,"raman":true,"comps":[[[0.126,0.0,0.0],[-1.0,-0.0,0.7743],[-1.0,-0.0,-0.7743]]]}]},"CO2":{"el":["C","O","O"],"p":[[0.0,0.0,0.0],[0.0,0.0,1.16],[0.0,0.0,-1.16]],"bonds":[[0,1,2],[0,2,2]],"q":[0.6,-0.3,-0.3],"modes":[{"irrep":"Σg⁺","nu":1333,"approx":true,"ir":false,"raman":true,"comps":[[[0.0,0.0,0.0],[-0.0,0.0,-1.0],[0.0,-0.0,1.0]]]},{"irrep":"Πu","nu":667,"approx":false,"ir":true,"raman":false,"comps":[[[-1.0,0.0,0.0],[0.3751,-0.0,0.0],[0.3751,0.0,0.0]],[[0.0,-1.0,0.0],[-0.0,0.3751,0.0],[0.0,0.3751,0.0]]]},{"irrep":"Σu⁺","nu":2349,"approx":false,"ir":true,"raman":false,"comps":[[[0.0,0.0,-1.0],[0.0,-0.0,0.3751],[-0.0,0.0,0.3751]]]}]},"NH3":{"el":["N","H","H","H"],"p":[[0.0,0.0,0.0],[0.9375,0.0,-0.381],[-0.4688,0.8119,-0.381],[-0.4688,-0.8119,-0.381]],"bonds":[[0,1,1],[0,2,1],[0,3,1]],"q":[-0.9,0.3,0.3,0.3],"modes":[{"irrep":"A₁","nu":3337,"approx":false,"ir":true,"raman":true,"comps":[[[0.0,0.0,0.0899],[1.0,-0.0,-0.4163],[-0.5,0.866,-0.4163],[-0.5,-0.866,-0.4163]]]},{"irrep":"A₁","nu":950,"approx":false,"ir":true,"raman":true,"comps":[[[0.0,-0.0,0.2159],[-0.5062,0.0,-1.0],[0.2531,-0.4384,-1.0],[0.2531,0.4384,-1.0]]]},{"irrep":"E","nu":3444,"approx":false,"ir":true,"raman":true,"comps":[[[-0.11,0.0,0.0],[1.0,-0.0,-0.4142],[0.2644,-0.4247,0.2071],[0.2644,0.4247,0.2071]],[[-0.0,0.1458,-0.0],[-0.0,-0.0255,0.0],[0.5626,-1.0,0.4753],[-0.5626,-1.0,-0.4753]]]},{"irrep":"E","nu":1627,"approx":false,"ir":true,"raman":true,"comps":[[[-0.1197,-0.0,0.0],[-0.3365,0.0,-0.4507],[1.0,0.7716,0.2254],[1.0,-0.7716,0.2254]],[[-0.0,-0.0828,-0.0],[0.0,1.0,0.0],[0.5338,0.0754,-0.27],[-0.5338,0.0754,0.27]]]}]},"BF3":{"el":["B","F","F","F"],"p":[[0.0,0.0,0.0],[1.31,0.0,0.0],[-0.655,1.1345,0.0],[-0.655,-1.1345,0.0]],"bonds":[[0,1,1],[0,2,1],[0,3,1]],"q":[1.2,-0.4,-0.4,-0.4],"modes":[{"irrep":"A₁′","nu":888,"approx":false,"ir":false,"raman":true,"comps":[[[0.0,0.0,0.0],[1.0,-0.0,-0.0],[-0.5,0.866,0.0],[-0.5,-0.866,0.0]]]},{"irrep":"E′","nu":1454,"approx":false,"ir":true,"raman":true,"comps":[[[1.0,-0.0,-0.0],[-0.3453,0.0,0.0],[-0.1171,0.1318,-0.0],[-0.1171,-0.1318,-0.0]],[[-0.0,1.0,-0.0],[-0.0,-0.041,0.0],[0.1318,-0.2692,0.0],[-0.1318,-0.2692,0.0]]]},{"irrep":"E′","nu":480,"approx":false,"ir":true,"raman":true,"comps":[[[-0.7568,-0.0,0.0],[-1.0,0.0,-0.0],[0.7193,0.9926,-0.0],[0.7193,-0.9926,-0.0]],[[0.0,0.5856,0.0],[-0.0,-1.0,-0.0],[-0.7681,0.3303,-0.0],[0.7681,0.3303,-0.0]]]},{"irrep":"A₂″","nu":691,"approx":false,"ir":true,"raman":false,"comps":[[[-0.0,0.0,-1.0],[-0.0,-0.0,0.1932],[-0.0,0.0,0.1932],[0.0,-0.0,0.1932]]]}]},"CH4":{"el":["C","H","H","H","H"],"p":[[0.0,0.0,0.0],[0.6293,0.6293,0.6293],[0.6293,-0.6293,-0.6293],[-0.6293,0.6293,-0.6293],[-0.6293,-0.6293,0.6293]],"bonds":[[0,1,1],[0,2,1],[0,3,1],[0,4,1]],"q":[-0.4,0.1,0.1,0.1,0.1],"modes":[{"irrep":"A₁","nu":2917,"approx":false,"ir":false,"raman":true,"comps":[[[-0.0,0.0,0.0],[-1.0,-1.0,-1.0],[-1.0,1.0,1.0],[1.0,-1.0,1.0],[1.0,1.0,-1.0]]]},{"irrep":"E","nu":1534,"approx":false,"ir":false,"raman":true,"comps":[[[0.0,-0.0,-0.0],[0.0008,0.9992,-1.0],[0.0008,-0.9992,1.0],[-0.0008,0.9992,1.0],[-0.0008,-0.9992,-1.0]],[[-0.0,-0.0,-0.0],[-1.0,0.5006,0.4994],[-1.0,-0.5006,-0.4994],[1.0,0.5006,-0.4994],[1.0,-0.5006,0.4994]]]},{"irrep":"T₂","nu":3019,"approx":false,"ir":true,"raman":true,"comps":[[[0.0,0.0,0.336],[-0.9337,-0.9337,-1.0],[0.9337,-0.9337,-1.0],[-0.9337,0.9337,-1.0],[0.9337,0.9337,-1.0]],[[-0.0316,-0.3065,-0.0],[0.9458,1.0,0.9396],[-0.758,0.8246,0.7642],[-0.758,0.8246,-0.7642],[0.9458,1.0,-0.9396]],[[-0.3065,0.0316,0.0],[0.8246,0.758,0.7642],[1.0,-0.9458,-0.9396],[1.0,-0.9458,0.9396],[0.8246,0.758,-0.7642]]]},{"irrep":"T₂","nu":1306,"approx":false,"ir":true,"raman":true,"comps":[[[-0.0,-0.0,-0.336],[-0.7154,-0.7154,1.0],[0.7154,-0.7154,1.0],[-0.7154,0.7154,1.0],[0.7154,0.7154,1.0]],[[0.3352,0.0011,0.0],[-0.9954,0.7105,0.7161],[-1.0,-0.717,-0.7114],[-1.0,-0.717,0.7114],[-0.9954,0.7105,-0.7161]],[[0.0011,-0.3352,0.0],[-0.717,1.0,-0.7114],[0.7105,0.9954,-0.7161],[0.7105,0.9954,0.7161],[-0.717,1.0,0.7114]]]}]},"SF6":{"el":["S","F","F","F","F","F","F"],"p":[[0.0,0.0,0.0],[1.56,0.0,0.0],[-1.56,-0.0,-0.0],[0.0,1.56,0.0],[-0.0,-1.56,-0.0],[0.0,0.0,1.56],[-0.0,-0.0,-1.56]],"bonds":[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[0,5,1],[0,6,1]],"q":[1.8,-0.3,-0.3,-0.3,-0.3,-0.3,-0.3],"modes":[{"irrep":"A₁g","nu":774,"approx":false,"ir":false,"raman":true,"comps":[[[-0.0,0.0,-0.0],[-1.0,0.0,0.0],[1.0,0.0,0.0],[-0.0,-1.0,-0.0],[0.0,1.0,-0.0],[-0.0,0.0,-1.0],[-0.0,0.0,1.0]]]},{"irrep":"Eg","nu":642,"approx":false,"ir":false,"raman":true,"comps":[[[-0.0,0.0,0.0],[-0.5,-0.0,0.0],[0.5,0.0,0.0],[-0.0,-0.5,-0.0],[-0.0,0.5,0.0],[-0.0,0.0,1.0],[-0.0,0.0,-1.0]],[[0.0,0.0,-0.0],[1.0,0.0,0.0],[-1.0,-0.0,-0.0],[-0.0,-1.0,0.0],[-0.0,1.0,0.0],[0.0,-0.0,0.0],[0.0,-0.0,-0.0]]]},{"irrep":"T₂g","nu":525,"approx":false,"ir":false,"raman":true,"comps":[[[0.0,-0.0,-0.0],[0.0,0.0,-1.0],[-0.0,0.0,1.0],[0.0,-0.0,0.0],[0.0,-0.0,0.0],[-1.0,0.0,-0.0],[1.0,0.0,-0.0]],[[-0.0,-0.0,0.0],[-0.0,1.0,-0.0],[0.0,-1.0,-0.0],[1.0,-0.0,-0.1852],[-1.0,-0.0,0.1852],[-0.0,-0.1852,0.0],[0.0,0.1852,0.0]],[[0.0,0.0,0.0],[0.0,-0.1852,-0.0],[-0.0,0.1852,-0.0],[-0.1852,0.0,-1.0],[0.1852,0.0,1.0],[-0.0,-1.0,0.0],[0.0,1.0,0.0]]]},{"irrep":"T₁u","nu":948,"approx":false,"ir":true,"raman":false,"comps":[[[0.0,1.0,0.0],[0.0,-0.0824,-0.0],[-0.0,-0.0824,0.0],[-0.0,-0.6766,-0.0],[-0.0,-0.6766,-0.0],[-0.0,-0.0824,0.0],[-0.0,-0.0824,-0.0]],[[1.0,-0.0,0.084],[-0.6766,-0.0,-0.0069],[-0.6766,0.0,-0.0069],[-0.0824,-0.0,-0.0069],[-0.0824,0.0,-0.0069],[-0.0824,0.0,-0.0569],[-0.0824,-0.0,-0.0569]],[[-0.084,0.0,1.0],[0.0569,-0.0,-0.0824],[0.0569,0.0,-0.0824],[0.0069,-0.0,-0.0824],[0.0069,0.0,-0.0824],[0.0069,0.0,-0.6766],[0.0069,0.0,-0.6766]]]},{"irrep":"T₁u","nu":615,"approx":false,"ir":true,"raman":false,"comps":[[[0.0,0.6524,-0.0],[-0.0,-0.7745,-0.0],[0.0,-0.7745,0.0],[0.0,1.0,0.0],[0.0,1.0,-0.0],[-0.0,-0.7745,-0.0],[0.0,-0.7745,-0.0]],[[0.173,-0.0,-0.6524],[0.2652,0.0,0.7745],[0.2652,-0.0,0.7745],[-0.2054,0.0,0.7745],[-0.2054,-0.0,0.7745],[-0.2054,-0.0,-1.0],[-0.2054,-0.0,-1.0]],[[-0.6524,-0.0,-0.173],[-1.0,-0.0,0.2054],[-1.0,-0.0,0.2054],[0.7745,-0.0,0.2054],[0.7745,-0.0,0.2054],[0.7745,0.0,-0.2652],[0.7745,0.0,-0.2652]]]},{"irrep":"T₂u","nu":347,"approx":true,"ir":false,"raman":false,"comps":[[[-0.0,0.0,0.0],[-0.0,1.0,0.0],[-0.0,1.0,0.0],[0.0,0.0,-0.0],[-0.0,0.0,0.0],[0.0,-1.0,0.0],[0.0,-1.0,0.0]],[[-0.0,0.0,-0.0],[-0.0,0.0,-1.0],[-0.0,-0.0,-1.0],[-0.0331,-0.0,1.0],[-0.0331,0.0,1.0],[0.0331,0.0,0.0],[0.0331,-0.0,-0.0]],[[0.0,-0.0,-0.0],[0.0,-0.0,-0.0331],[0.0,-0.0,-0.0331],[1.0,-0.0,0.0331],[1.0,0.0,0.0331],[-1.0,-0.0,-0.0],[-1.0,-0.0,-0.0]]]}]},"XeF4":{"el":["Xe","F","F","F","F"],"p":[[0.0,0.0,0.0],[1.95,0.0,0.0],[0.0,1.95,0.0],[-1.95,-0.0,-0.0],[-0.0,-1.95,-0.0]],"bonds":[[0,1,1],[0,2,1],[0,3,1],[0,4,1]],"q":[1.6,-0.4,-0.4,-0.4,-0.4],"modes":[{"irrep":"A₁g","nu":554,"approx":true,"ir":false,"raman":true,"comps":[[[-0.0,-0.0,0.0],[-1.0,-0.0,-0.0],[-0.0,-1.0,0.0],[1.0,-0.0,-0.0],[0.0,1.0,-0.0]]]},{"irrep":"B₁g","nu":524,"approx":true,"ir":false,"raman":true,"comps":[[[0.0,0.0,-0.0],[1.0,0.0,0.0],[0.0,-1.0,0.0],[-1.0,0.0,0.0],[-0.0,1.0,0.0]]]},{"irrep":"B₂g","nu":218,"approx":true,"ir":false,"raman":true,"comps":[[[0.0,0.0,-0.0],[0.0,1.0,-0.0],[1.0,0.0,-0.0],[0.0,-1.0,-0.0],[-1.0,0.0,-0.0]]]},{"irrep":"A₂u","nu":291,"approx":true,"ir":true,"raman":false,"comps":[[[0.0,-0.0,0.5761],[0.0,-0.0,-1.0],[0.0,-0.0,-1.0],[-0.0,0.0,-1.0],[-0.0,0.0,-1.0]]]},{"irrep":"B₂u","nu":221,"approx":true,"ir":false,"raman":false,"comps":[[[-0.0,-0.0,-0.0],[0.0,-0.0,-1.0],[0.0,-0.0,1.0],[-0.0,0.0,-1.0],[-0.0,-0.0,1.0]]]},{"irrep":"Eu","nu":586,"approx":true,"ir":true,"raman":false,"comps":[[[-0.3073,0.0,0.0],[1.0,-0.0,0.0],[0.0668,0.0,0.0],[1.0,-0.0,0.0],[0.0668,0.0,0.0]],[[0.0,0.3073,-0.0],[-0.0,-0.0668,-0.0],[-0.0,-1.0,0.0],[0.0,-0.0668,-0.0],[-0.0,-1.0,-0.0]]]},{"irrep":"Eu","nu":161,"approx":true,"ir":true,"raman":false,"comps":[[[-0.2056,-0.0,0.0],[-0.2861,0.0,-0.0],[1.0,-0.0,-0.0],[-0.2861,-0.0,-0.0],[1.0,-0.0,-0.0]],[[-0.0,-0.2056,-0.0],[-0.0,1.0,0.0],[0.0,-0.2861,0.0],[0.0,1.0,0.0],[-0.0,-0.2861,0.0]]]}]}};
  var ORDER = [['H2O', 'H₂O (C₂v)'], ['CO2', 'CO₂ (D∞h)'], ['NH3', 'NH₃ (C₃v)'], ['BF3', 'BF₃ (D₃h)'], ['CH4', 'CH₄ (Td)'], ['SF6', 'SF₆ (Oh)'], ['XeF4', 'XeF₄ (D₄h)']];
  var RAD = { H: 0.24, C: 0.32, N: 0.32, O: 0.32, F: 0.31, B: 0.32, S: 0.38, Xe: 0.42 };
  function alpha(P, bonds) {   // 결합 분극률 모형(임의 단위)
    var A = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    bonds.forEach(function (b) {
      var p = P[b[0]], q = P[b[1]], d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], r = Math.hypot(d[0], d[1], d[2]);
      var u = [d[0] / r, d[1] / r, d[2] / r], par = 1.5 + 2.0 * (r - 1), per = 0.7 + 0.6 * (r - 1);
      for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) A[3 * i + j] += (i === j ? per : 0) + (par - per) * u[i] * u[j];
    });
    return A;
  }
  function add(P, d, s) { return P.map(function (p, i) { return [p[0] + s * d[i][0], p[1] + s * d[i][1], p[2] + s * d[i][2]]; }); }

  Sims.register('mj-normal-modes', {
    title: '기준 진동 관찰기 — 쌍극자가 변하면 적외선, 분극률이 변하면 라만',
    caption: '분자와 진동을 고르면 원자가 변위 화살표를 따라 진동하고, 빨간 화살표(쌍극자 벡터)와 파란 타원체(분극률)가 함께 변한다. 쌍극자가 흔들리면 적외선 활성, 타원체의 크기나 모양이 흔들리면 라만 활성이다. ' +
      '축퇴 진동은 "짝 섞기" 각도로 두 성분을 섞어 볼 수 있다. 변위는 간단한 힘장으로 계산한 기준 진동이고 화면의 진동은 실제보다 매우 느리며, 쌍극자(부분 전하)와 분극률(결합 분극률)의 변화는 보이도록 크게 키웠다. 파수는 실측값이고 \'약\'을 붙인 것은 문헌에 따라 조금씩 다른 근삿값이다(CO₂의 대칭 신축 약 1333 cm⁻¹은 굽힘의 배음과 섞여 라만에서 1285·1388 cm⁻¹ 두 띠로 나타난다). 아래 막대의 높이는 세기와 무관하다.',
    init: function (api) {
      var st = { key: 'H2O', mi: 0, amp: 0.6, phi: 0, t: 0, play: !api.reduced };
      function W(p) { var k = st.k || 1; return [p[0] * k, p[2] * k, -p[1] * k]; }
      function mol() { return D[st.key]; }
      function mode() { return mol().modes[st.mi]; }
      function disp() {
        var md = mode(), c = md.comps;
        if (c.length === 1) return c[0];
        var a = Math.cos(st.phi), b = Math.sin(st.phi);
        return c[0].map(function (v, i) { return [a * v[0] + b * c[1][i][0], a * v[1] + b * c[1][i][1], a * v[2] + b * c[1][i][2]]; });
      }
      function ext(m) { var e = 0; m.p.forEach(function (p) { e = Math.max(e, Math.hypot(p[0], p[1], p[2])); }); return e + 0.4; }
      var cache = null;
      function derivs() {   // 쌍극자·분극률의 1차 변화(정확히 선형 부분만)
        var m = mol(), d = disp(), mu = [0, 0, 0], e = 1e-4;
        m.q.forEach(function (q, i) { mu[0] += q * d[i][0]; mu[1] += q * d[i][1]; mu[2] += q * d[i][2]; });
        var a1 = alpha(add(m.p, d, e), m.bonds), a2 = alpha(add(m.p, d, -e), m.bonds), da = a1.map(function (x, i) { return (x - a2[i]) / (2 * e); });
        var mu0 = [0, 0, 0]; m.q.forEach(function (q, i) { mu0[0] += q * m.p[i][0]; mu0[1] += q * m.p[i][1]; mu0[2] += q * m.p[i][2]; });
        var a0 = alpha(m.p, m.bonds), tr = (a0[0] + a0[4] + a0[8]) / 3;
        return { mu: mu, mu0: mu0, da: da, a0: a0, tr: tr, nmu: Math.hypot(mu[0], mu[1], mu[2]), nda: Math.sqrt(da.reduce(function (s, x) { return s + x * x; }, 0)) };
      }

      var S = api.scene3d({ yaw: 0.55, pitch: 0.3, dist: 14, scale: 0.13, label: '진동하는 분자, 쌍극자 벡터, 분극률 타원체', aspect: function (w) { return w < 560 ? 0.9 : 0.52; }, draw: draw });
      function draw(g, T) {
        if (!cache) cache = derivs();
        var m = mol(), d = disp(), s = Math.sin(st.t * 2 * Math.PI * 0.6), A = st.amp * 0.35;
        var P = add(m.p, d, A * s), R0 = ext(m) * 1.05, c = cache;
        // 분극률 타원체: 단위 구를 M = R0 (I + G Δα/ᾱ) 로 옮긴 모양(세 단면)
        var G = 2.2 * st.amp;
        var M = c.a0.map(function (x, i) { return R0 * ((i % 4 === 0 ? 1 : 0) + G * s * c.da[i] / c.tr * 0.16); });
        [[0, 1], [1, 2], [0, 2]].forEach(function (ij) {
          var pts = [];
          for (var k = 0; k < 48; k++) {
            var th = k / 48 * 2 * Math.PI, u = [0, 0, 0]; u[ij[0]] = Math.cos(th); u[ij[1]] = Math.sin(th);
            pts.push(W([M[0] * u[0] + M[1] * u[1] + M[2] * u[2], M[3] * u[0] + M[4] * u[1] + M[5] * u[2], M[6] * u[0] + M[7] * u[1] + M[8] * u[2]]));
          }
          g.path(pts, T.figBlue, { closed: true, width: 1.4, alpha: 0.55 });
        });
        m.bonds.forEach(function (b) { g.line(W(P[b[0]]), W(P[b[1]]), T.figInk, { width: b[2] > 1 ? 3.4 : 2.2 }); });
        m.el.forEach(function (e, i) {
          var col = { H: T.figPanel, C: T.figLine, N: T.figBlue, O: T.figRed, F: T.figTeal, B: T.figAmber, S: T.figAmber, Xe: T.figViolet }[e];
          g.sphere(W(P[i]), (RAD[e] || 0.32) * (st.k || 1), col, { label: e, outline: true });
          var v = d[i], L = Math.hypot(v[0], v[1], v[2]);
          if (L > 0.04) g.arrow(W(P[i]), W([P[i][0] + v[0] * 0.75, P[i][1] + v[1] * 0.75, P[i][2] + v[2] * 0.75]), T.figGreen, { width: 2.2, head: 8 });
        });
        // 쌍극자: μ0 + 크게 키운 Δμ
        var gm = 3.0 * st.amp, mu = [c.mu0[0] * 0.8 + gm * s * c.mu[0], c.mu0[1] * 0.8 + gm * s * c.mu[1], c.mu0[2] * 0.8 + gm * s * c.mu[2]];
        var ml = Math.hypot(mu[0], mu[1], mu[2]);
        if (ml > 0.03) g.arrow(W([0, 0, 0]), W(mu), T.figRed, { width: 3.6, head: 11 });
        else g.sphere(W([0, 0, 0]), 0.06, T.figRed, { flat: true });
      }
      var L = api.loop(function (dt) { st.t += dt; S.redraw(); });
      if (!st.play) L.pause();

      function sel(id, lab, parent) {
        var l = api.el('label'); l.setAttribute('for', id); l.textContent = lab + ' ';
        var s = api.el('select'); s.id = id; l.appendChild(s); (parent || api.controls).appendChild(l); return s;
      }
      var g1 = api.group();
      var selM = sel('mj-normal-modes-mol', '분자', g1);
      ORDER.forEach(function (o) { var e = api.el('option', null, o[1]); e.value = o[0]; selM.appendChild(e); });
      var selV = sel('mj-normal-modes-mode', '진동', g1);
      var playBtn = api.button(st.play ? '멈춤' : '진동 재생', function () { st.play = !st.play; playBtn.textContent = st.play ? '멈춤' : '진동 재생'; if (st.play) L.play(); else { L.pause(); } }, { parent: g1 });
      var sA = api.slider({ id: 'mj-normal-modes-amp', label: '진폭', min: 0.2, max: 1, step: 0.05, value: st.amp, format: function (v) { return Math.round(v * 100) + '%'; }, onInput: function (v) { st.amp = v; S.redraw(); } });
      var sP = api.slider({ id: 'mj-normal-modes-phi', label: '짝 섞기(축퇴 진동)', min: 0, max: 180, step: 5, value: 0, format: function (v) { return v + '°'; }, onInput: function (v) { st.phi = v * Math.PI / 180; cache = derivs(); info(); S.redraw(); } });
      var rIrr = api.readout('기약 표현 '), rIR = api.readout('적외선 '), rRa = api.readout('라만 ');
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.62 : 0.3; }, label: '적외선(위)·라만(아래) 막대 스펙트럼' });

      function fillModes() {
        var m = mol(); selV.innerHTML = '';
        m.modes.forEach(function (md, i) {
          var o = api.el('option', null, md.irrep + ' · ' + (md.approx ? '약 ' : '') + md.nu + ' cm⁻¹' + (md.comps.length > 1 ? ' (' + md.comps.length + '겹)' : '') + ' — 적외선 ' + (md.ir ? '○' : '×') + ' / 라만 ' + (md.raman ? '○' : '×'));
          o.value = i; selV.appendChild(o);
        });
        selV.value = 0;
      }
      function info() {
        var md = mode(), c = cache;
        rIrr.set(md.irrep + (md.comps.length > 1 ? ' (' + md.comps.length + '겹 축퇴)' : ''));
        rIR.set((md.ir ? '활성' : '불활성') + ' — 쌍극자 변화 ' + (c.nmu > 1e-6 ? '있음' : '없음'));
        rRa.set((md.raman ? '활성' : '불활성') + ' — 분극률 변화 ' + (c.nda > 1e-5 ? '있음' : '없음'));
        sP.input.disabled = md.comps.length < 2;
        spec();
      }
      function spec() {
        var ctx = cv.ctx, w = cv.w, h = cv.h, T = api.tokens(), m = mol();
        ctx.clearRect(0, 0, w, h);
        var top = 22, mid = h / 2 + 4, bh = h / 2 - 40, x0 = 54, x1 = w - 16;
        var max = 0; m.modes.forEach(function (md) { max = Math.max(max, md.nu); });
        max = Math.ceil(max * 1.12 / 500) * 500;
        function X(nu) { return x0 + (max - nu) / max * (x1 - x0); }
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText('적외선', 4, mid - bh / 2); ctx.fillText('라만', 4, mid + bh / 2);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, mid); ctx.lineTo(x1, mid); ctx.stroke();
        ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        var step = max > 2500 ? 1000 : 250;
        for (var nu = 0; nu <= max; nu += step) { var x = X(nu); ctx.beginPath(); ctx.moveTo(x, mid); ctx.lineTo(x, mid + 4); ctx.stroke(); ctx.fillStyle = T.figMuted; ctx.fillText(String(nu), x, h - 16); }
        ctx.fillText('파수 (cm⁻¹, 왼쪽이 높음)', (x0 + x1) / 2, 2);
        m.modes.forEach(function (md, i) {
          var x = X(md.nu), on = i === st.mi;
          if (md.ir) { ctx.fillStyle = T.figRed; ctx.globalAlpha = on ? 1 : 0.55; ctx.fillRect(x - (on ? 3 : 2), mid - bh, on ? 6 : 4, bh); }
          if (md.raman) { ctx.fillStyle = T.figBlue; ctx.globalAlpha = on ? 1 : 0.55; ctx.fillRect(x - (on ? 3 : 2), mid, on ? 6 : 4, bh); }
          ctx.globalAlpha = 1;
          if (!md.ir && !md.raman) { ctx.strokeStyle = T.figMuted; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(x, mid - 14); ctx.lineTo(x, mid + 14); ctx.stroke(); ctx.setLineDash([]); ctx.strokeStyle = T.figInk; }
          if (on) { ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textBaseline = 'bottom'; ctx.fillText(md.irrep, x, mid - bh - 2); ctx.textBaseline = 'top'; ctx.font = '12px ' + T.fontBody; }
        });
        var both = m.modes.filter(function (md) { return md.ir && md.raman; }).length;
        ctx.fillStyle = T.figAccent; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
        ctx.fillText(both ? '같은 진동이 두 쪽에 모두: ' + both + '개' : '겹치는 진동 없음 (상호 배제)', x1, top - 6);
      }
      function setMol(k) { st.key = k; st.mi = 0; st.phi = 0; st.k = Math.min(1.0, 1.9 / ext(mol())); fillModes(); cache = derivs(); sP.set(0); info(); S.redraw(); }
      selM.addEventListener('change', function () { setMol(selM.value); });
      selV.addEventListener('change', function () { st.mi = +selV.value; st.phi = 0; cache = derivs(); sP.set(0); info(); S.redraw(); });
      api.onResize(function () { spec(); S.redraw(); });
      setMol('H2O');
      if (!st.play) { st.t = 0.25 / 0.6 * 1; S.redraw(); }   // 움직임 줄이기: 최대 변위 순간을 보여 준다
    },
  });
})();
