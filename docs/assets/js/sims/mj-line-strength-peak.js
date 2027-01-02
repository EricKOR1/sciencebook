/* 천문·천체물리학 3: 들뜸 × 이온화 — 흡수선의 세기가 온도에 대해 봉우리를 갖는 까닭 (사하 식 + 볼츠만 분포) */
Sims.register('mj-line-strength-peak', {
  title: '들뜸 × 이온화 — 선의 세기가 봉우리를 갖는 까닭',
  caption: '선을 고르고 온도와 전자 압력을 바꾸어 보자. 위 칸은 그 원소가 이온화 단계마다 나뉜 몫, 아래 칸은 그 선을 흡수할 수 있는 원자(알맞은 이온화 단계이면서 알맞은 준위에 있는 것)의 몫이다. ' +
    '찬 쪽에서는 들뜨지 못하거나 아직 이온이 되지 못해서, 뜨거운 쪽에서는 한 번 더 이온화되어서 줄기 때문에 봉우리가 생긴다. 전자 압력을 올리면 봉우리가 뜨거운 쪽(왼쪽)으로 옮겨 간다. ' +
    '국소 열역학 평형의 사하 식과 볼츠만 분포로 계산했고, 분배 함수는 온도에 상관없는 상수로 어림했다. 몫은 그 원소 전체에 견준 값이라 원소의 존재도는 들어 있지 않다. 실제 선의 세기는 존재도와 연속 불투명도에도 달렸다.',
  init: function (api) {
    // 사하 식의 상수는 본문 식에 적힌 1.48 을 그대로 쓴다(반올림 전 값은 1.4772)
    // stages: 이온화 단계 이름, ion: [χ(eV), U뒤/U앞], st: 선을 흡수하는 단계, E: 아래 준위(eV), g: 통계적 무게 ÷ 분배 함수
    var LN = [
      { n: '수소 발머선', s: '발머선', el: '수소', stages: ['HI', 'HII'], ion: [[13.6, 1 / 2]], st: 0, E: 10.20, g: 4, c: 'figRed', dash: [], need: '중성(HI)이면서 n = 2' },
      { n: 'CaII K선', s: 'CaII K', el: '칼슘', stages: ['CaI', 'CaII', 'CaIII'], ion: [[6.11, 2.30 / 1.32], [11.87, 1 / 2.30]], st: 1, E: 0, g: 2 / 2.30, c: 'figTeal', dash: [9, 5], need: '한 번 이온화된 것(CaII)의 바닥 준위' },
      { n: 'HeI 선', s: 'HeI', el: '헬륨', stages: ['HeI', 'HeII', 'HeIII'], ion: [[24.59, 2], [54.42, 1 / 2]], st: 0, E: 20.97, g: 9, c: 'figBlue', dash: [3, 4], need: '중성(HeI)이면서 20.97 eV 위의 준위' }];
    var st = { i: 0, T: 7000, lp: 1.7, all: false };
    var TMIN = 3000, TMAX = 30000, YMIN = -12;
    function logSaha(T, Pe, chi, u) { return 2.5 * Math.log10(T) - 5040 / T * chi + Math.log10(2 * u) - Math.log10(Pe) - 1.48; }
    function fracs(L, T, Pe) {
      var lg = [0], i, mx = 0, s = 0;
      for (i = 0; i < L.ion.length; i++) { lg.push(lg[i] + logSaha(T, Pe, L.ion[i][0], L.ion[i][1])); mx = Math.max(mx, lg[i + 1]); }
      var a = lg.map(function (v) { var x = Math.pow(10, v - mx); s += x; return x; });
      return a.map(function (x) { return x / s; });
    }
    function absorb(L, T, Pe) { return fracs(L, T, Pe)[L.st] * L.g * Math.pow(10, -5040 * L.E / T); }
    function peak(L, Pe) {
      var bT = 0, b = -1, T, v;
      for (T = TMIN; T <= TMAX; T += 10) { v = absorb(L, T, Pe); if (v > b) { b = v; bT = T; } }
      return [bT, b];
    }
    var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    function sup(e) { return String(e).replace('-', '⁻').replace(/[0-9]/g, function (d) { return SUP[+d]; }); }
    function sci(v) {
      if (v >= 0.01) return v.toFixed(v >= 0.1 ? 2 : 3);
      if (v < 1e-99) return '거의 0';
      var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
      if (m >= 9.95) { m /= 10; e += 1; }
      return m.toFixed(1) + '×10' + sup(e);
    }
    function pf(v) { return v >= 9.995 ? v.toFixed(0) : v >= 0.995 ? v.toFixed(1) : v.toFixed(2); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.3 : 0.66; }, label: '이온화 단계의 몫 막대와, 선을 흡수할 수 있는 원자의 몫을 온도에 대해 그린 로그 그래프(왼쪽이 뜨겁다)' });
    var ctx = cv.ctx;
    var rS = api.readout('알맞은 이온화 단계의 몫 '), rB = api.readout('그 단계에서 알맞은 준위의 몫 '), rA = api.readout('흡수할 수 있는 몫(곱) '), rP = api.readout('이 전자 압력에서 봉우리 ');
    var gr = api.group();
    var btn = LN.map(function (L, i) {
      return api.button(L.n, function () { st.i = i; btn.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); draw(); }, { parent: gr, toggle: true, pressed: i === st.i });
    });
    api.button('세 선 겹쳐 보기', function (b) { st.all = !st.all; b.setAttribute('aria-pressed', st.all ? 'true' : 'false'); draw(); }, { parent: gr, toggle: true });
    api.slider({ id: 'mj-line-strength-peak-T', label: '온도', min: TMIN, max: TMAX, step: 50, value: st.T, format: function (v) { return v.toFixed(0) + ' K'; }, onInput: function (v) { st.T = v; draw(); } });
    api.slider({ id: 'mj-line-strength-peak-P', label: '전자 압력 Pₑ', min: -1, max: 2.48, step: 0.01, value: st.lp, format: function (v) { return pf(Math.pow(10, v)) + ' Pa'; }, onInput: function (v) { st.lp = v; draw(); } });

    function draw() {
      var T = api.tokens(), w = cv.w, H = cv.h, nr = w < 560, L = LN[st.i], Pe = Math.pow(10, st.lp), i;
      var f = fracs(L, st.T, Pe), lev = L.g * Math.pow(10, -5040 * L.E / st.T), ab = f[L.st] * lev, pk = peak(L, Pe);
      rS.set(L.stages[L.st] + ' ' + sci(f[L.st])); rB.set(sci(lev)); rA.set(sci(ab));
      rP.set(pk[0] >= TMAX ? '30000 K 보다 뜨거운 쪽' : pk[0] <= TMIN ? '3000 K 보다 찬 쪽' : '약 ' + Math.round(pk[0] / 100) * 100 + ' K, ' + sci(pk[1]));
      ctx.clearRect(0, 0, w, H);
      var fs = nr ? 12 : 13; ctx.font = fs + 'px ' + T.fontBody; ctx.textBaseline = 'alphabetic'; ctx.setLineDash([]);
      // 위 칸
      var x0 = nr ? 46 : 60, x1 = w - 12, y = 18;
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText(L.el + '의 이온화 단계 몫 — 필요한 것: ' + (nr ? '' : L.need), 6, y);
      if (nr) { y += 17; ctx.fillText(L.need, 6, y); }
      y += 10;
      for (i = 0; i < f.length; i++) {
        var bh = 16, full = x1 - x0 - 62;
        ctx.textAlign = 'right'; ctx.fillStyle = T.figInk; ctx.fillText(L.stages[i], x0 - 6, y + 13);
        ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillRect(x0, y, full, bh); ctx.strokeRect(x0, y, full, bh);
        ctx.fillStyle = i === L.st ? T[L.c] : T.figMuted; ctx.fillRect(x0, y, full * f[i], bh);
        ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.fillText(sci(f[i]), x0 + full + 6, y + 13);
        y += bh + 6;
      }
      // 아래 칸 (원소마다 막대 수가 달라도 자리를 고정)
      var py0 = (nr ? 45 : 28) + 3 * 22 + 30, py1 = H - 44;
      function X(t) { return x0 + (TMAX - t) / (TMAX - TMIN) * (x1 - x0); }
      function Y(v) { return py1 - (v - YMIN) / (0 - YMIN) * (py1 - py0); }
      ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.fillText(nr ? '흡수할 수 있는 원자의 몫(로그)' : '그 선을 흡수할 수 있는 원자의 몫(그 원소 전체에 견준 것, 로그 눈금)', 6, py0 - 10);
      ctx.fillStyle = T.figPanel; ctx.fillRect(x0, py0, x1 - x0, py1 - py0);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      for (i = 0; i >= YMIN; i -= 2) { ctx.beginPath(); ctx.moveTo(x0, Y(i)); ctx.lineTo(x1, Y(i)); ctx.stroke(); ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.fillText(i ? '10' + sup(i) : '1', x0 - 6, Y(i) + 4); }
      for (i = 5000; i <= 30000; i += 5000) { ctx.beginPath(); ctx.moveTo(X(i), py0); ctx.lineTo(X(i), py1); ctx.stroke(); ctx.textAlign = i === 30000 ? 'left' : 'center'; ctx.fillText(nr ? String(i / 1000) : String(i), i === 30000 ? X(i) - 6 : X(i), py1 + 16); }
      ctx.textAlign = 'center'; ctx.fillText(nr ? '온도(천 K) — 왼쪽이 뜨겁다' : '온도(K) — 왼쪽이 뜨겁다', (x0 + x1) / 2, py1 + 34);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(x0, py0); ctx.lineTo(x0, py1); ctx.lineTo(x1, py1); ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.rect(x0, py0, x1 - x0, py1 - py0); ctx.clip();
      LN.forEach(function (M, j) {
        if (j !== st.i && !st.all) return;
        ctx.strokeStyle = T[M.c]; ctx.lineWidth = j === st.i ? 3 : 1.8; ctx.setLineDash(M.dash); ctx.beginPath();
        for (var t = TMAX; t >= TMIN; t -= 50) { var v = Math.log10(Math.max(absorb(M, t, Pe), 1e-300)); if (t === TMAX) ctx.moveTo(X(t), Y(v)); else ctx.lineTo(X(t), Y(v)); }
        ctx.stroke(); ctx.setLineDash([]);
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(X(st.T), py0); ctx.lineTo(X(st.T), py1); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      // 곡선 이름표: 봉우리 위
      LN.forEach(function (M, j) {
        if (j !== st.i && !st.all) return;
        var q = peak(M, Pe), lx = Math.min(Math.max(X(q[0]), x0 + 34), x1 - 34), ly = Math.max(Y(Math.log10(q[1])) - 9, py0 + 14);
        if (M.st === 1) ly = Y(Math.log10(q[1])) + 20;
        ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = T.figPanel; ctx.strokeText(M.s, lx, ly); ctx.fillStyle = T[M.c]; ctx.fillText(M.s, lx, ly);
      });
      var la = Math.log10(Math.max(ab, 1e-300));
      if (la >= YMIN) { ctx.fillStyle = T[L.c]; ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(st.T), Y(la), 6.5, 0, 6.3); ctx.fill(); ctx.stroke(); }
      else { ctx.fillStyle = T.figInk; ctx.textAlign = X(st.T) > (x0 + x1) / 2 ? 'right' : 'left'; ctx.lineWidth = 4; ctx.strokeStyle = T.figPanel; ctx.strokeText('눈금 아래(10⁻¹² 보다 작다)', X(st.T) + (X(st.T) > (x0 + x1) / 2 ? -6 : 6), py1 - 8); ctx.fillText('눈금 아래(10⁻¹² 보다 작다)', X(st.T) + (X(st.T) > (x0 + x1) / 2 ? -6 : 6), py1 - 8); }
    }
    api.onResize(draw); draw();
  },
});
