/* 무기화학 4 고체의 구조: 휘켈 고리의 준위가 띠가 되는 모습과, 띠틈·온도·도핑에 따른 반도체 운반자 농도 조절기(2D) */
Sims.register('mj-band-carriers', {
  title: '원자 N개의 준위에서 띠로, 띠틈과 도핑으로 운반자 수 조절하기',
  caption: '왼쪽: 원자 수 N과 |β|를 바꾸면 휘켈 고리의 준위 E = α + 2β cos(2πm/N)(N = 2는 이원자 분자 α ± β)가 폭 4|β| 안에 촘촘히 들어차 띠가 된다. 원자당 전자 1개이면 띠의 절반만 차서 E_F 바로 위에 빈 준위가 붙어 있고(금속), 2개이면 꽉 찬다. 오른쪽: 띠틈 E_g, 온도, 도핑을 바꾸면 n_i = √(N_cN_v) e^(−E_g/2k_BT)와 np = n_i²에 따라 전도띠 전자(검은 점)와 원자가띠 정공(흰 원)의 수가 바뀐다. 점 하나는 농도 10배에 해당한다(점의 수 ≈ log₁₀ 농도). 도핑을 바꿔도 n·p는 그대로이다. √(N_cN_v)는 모든 물질에서 300 K 규소 값 2.5×10¹⁹ cm⁻³(n_i ≈ 10¹⁰ cm⁻³이 되게 맞춤)에 (T/300 K)^(3/2)를 곱했고, 도핑 원자는 모두 이온화, E_F는 띠틈 가운데(N_c = N_v 가정)에서 k_BT ln(n/n_i)만큼 옮긴다. 전도도는 규소의 이동도(전자 1350, 정공 480 cm²/(V·s))를 온도와 관계없이 썼다. 오른쪽 띠 도식의 세로 길이는 띠틈 크기와 비례하지 않는다.',
  init: function (api) {
    var st = { N: 8, beta: 1.0, epa: 1, Eg: 1.12, T: 300, dop: 'none', logN: 16 };
    var kB = 8.617e-5;
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.56; }, label: '휘켈 준위 사다리와 반도체 띠 도식' });
    var rW = api.readout('띠 폭'), rGap = api.readout('E_F 근처 준위 간격'), rNi = api.readout('n_i'), rN = api.readout('n (전자)');
    var rP = api.readout('p (정공)'), rNP = api.readout('n·p'), rS = api.readout('전도도 σ');
    function sci(x) {
      if (!(x > 0)) return '0';
      var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e);
      if (m >= 9.95) { m = 1; e += 1; }
      var sup = String(e).replace('-', '⁻').replace(/[0-9]/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; });
      return m.toFixed(1) + '×10' + sup;
    }
    function levels() {
      var N = st.N, b = st.beta, L = [];
      if (N === 1) return [0];
      if (N === 2) return [-b, b];
      for (var m = 0; m < N; m++) L.push(-2 * b * Math.cos(2 * Math.PI * m / N));   // β = −|β|
      return L.sort(function (a, c) { return a - c; });
    }
    function carriers() {
      var T = st.T, kT = kB * T, nc = 2.5e19 * Math.pow(T / 300, 1.5);
      var ni = nc * Math.exp(-st.Eg / (2 * kT)), D = Math.pow(10, st.logN), n, p;
      if (st.dop === 'n') { n = D / 2 + Math.sqrt(D * D / 4 + ni * ni); p = ni * ni / n; }
      else if (st.dop === 'p') { p = D / 2 + Math.sqrt(D * D / 4 + ni * ni); n = ni * ni / p; }
      else { n = ni; p = ni; }
      var dEF = kT * Math.log(n / ni);
      return { ni: ni, n: n, p: p, dEF: dEF, sigma: 1.602e-19 * (n * 1350 + p * 480) };
    }
    function draw() {
      var T = api.tokens(), ctx = cv.ctx, W = cv.w, H = cv.h, narrow = W < 560;
      ctx.clearRect(0, 0, W, H);
      ctx.font = '12px ' + T.fontBody; ctx.textBaseline = 'middle';
      var L = narrow ? { x: 0, y: 0, w: W, h: H * 0.48 } : { x: 0, y: 0, w: W * 0.47, h: H };
      var R = narrow ? { x: 0, y: H * 0.52, w: W, h: H * 0.48 } : { x: W * 0.53, y: 0, w: W * 0.47, h: H };
      // ── 왼쪽: 준위 사다리
      var lv = levels(), Emax = 6.4, top = L.y + 30, bot = L.y + L.h - 26, ym = (top + bot) / 2;
      var Y = function (e) { return ym - e / Emax * (bot - top) / 2; };
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '600 13px ' + T.fontBody;
      ctx.fillText('휘켈 고리 N = ' + st.N + ' (원자당 전자 ' + st.epa + '개)', L.x + 8, L.y + 12);
      ctx.font = '12px ' + T.fontBody;
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L.x + 46, top); ctx.lineTo(L.x + 46, bot); ctx.stroke();
      for (var e = -6; e <= 6; e += 2) {
        ctx.beginPath(); ctx.moveTo(L.x + 42, Y(e)); ctx.lineTo(L.x + 46, Y(e)); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText((e > 0 ? '+' : e < 0 ? '−' : '') + Math.abs(e), L.x + 40, Y(e));
      }
      ctx.save(); ctx.translate(L.x + 10, ym); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('E − α / eV', 0, 0); ctx.restore();
      ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(L.x + 46, Y(0)); ctx.lineTo(L.x + L.w - 8, Y(0)); ctx.stroke(); ctx.setLineDash([]);
      // 띠 영역(±2|β|)
      var x0 = L.x + 70, x1 = L.x + L.w - 70;
      ctx.fillStyle = T.figSoftBlue; ctx.fillRect(x0 - 6, Y(2 * st.beta), x1 - x0 + 12, Y(-2 * st.beta) - Y(2 * st.beta));
      var ne = st.N * st.epa, occ = [];
      for (var i = 0; i < lv.length; i++) { var o = Math.max(0, Math.min(2, ne - 2 * i)); occ.push(o); }
      // 겹친 준위 묶기
      var groups = [];
      lv.forEach(function (e, i) { var gq = groups[groups.length - 1]; if (gq && Math.abs(gq.e - e) < 1e-9) gq.idx.push(i); else groups.push({ e: e, idx: [i] }); });
      var homo = -1, lumo = -1;
      lv.forEach(function (e, i) { if (occ[i] > 0) homo = i; });
      for (i = 0; i < lv.length; i++) if (occ[i] < 2) { lumo = i; break; }
      groups.forEach(function (gq) {
        var k = gq.idx.length, wseg = (x1 - x0 - (k - 1) * 8) / k;
        gq.idx.forEach(function (i, j) {
          var xa = x0 + j * (wseg + 8), y = Y(gq.e);
          ctx.strokeStyle = occ[i] > 0 ? T.figBlue : T.figMuted; ctx.lineWidth = occ[i] > 0 ? 2.2 : 1.4;
          ctx.beginPath(); ctx.moveTo(xa, y); ctx.lineTo(xa + wseg, y); ctx.stroke();
          if (st.N <= 16) {
            ctx.fillStyle = T.figInk;
            for (var q = 0; q < occ[i]; q++) { ctx.beginPath(); ctx.arc(xa + wseg / 2 + (q ? 5 : -5), y - 4, 2.6, 0, 7); ctx.fill(); }
          }
        });
      });
      var EF = lv[homo];
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(x0 - 10, Y(EF)); ctx.lineTo(x1 + 10, Y(EF)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.textAlign = 'left'; ctx.fillText('E_F', x1 + 14, Y(EF));
      ctx.fillStyle = T.figBlue; ctx.textAlign = 'right';
      ctx.fillText('α + 2β', L.x + L.w - 4, Y(-2 * st.beta) + 8); ctx.fillText('α − 2β', L.x + L.w - 4, Y(2 * st.beta) - 8);
      var width = lv[lv.length - 1] - lv[0];
      rW.set(width.toFixed(2) + ' eV (4|β| = ' + (4 * st.beta).toFixed(2) + ' eV)');
      var gapTxt;
      if (lumo < 0) gapTxt = '빈 준위 없음 — 띠가 꽉 참';
      else if (lumo === homo) gapTxt = '0 (E_F 준위가 반만 참)';
      else gapTxt = (lv[lumo] - lv[homo]).toFixed(3) + ' eV (HOMO–LUMO)';
      rGap.set(gapTxt);
      // ── 오른쪽: 반도체 띠 도식
      var c = carriers();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '600 13px ' + T.fontBody;
      ctx.fillText('띠틈 ' + st.Eg.toFixed(2) + ' eV, ' + st.T + ' K, ' + (st.dop === 'none' ? '도핑 없음' : (st.dop === 'n' ? 'n형 ' : 'p형 ') + sci(Math.pow(10, st.logN)) + ' cm⁻³'), R.x + 4, R.y + 12);
      ctx.font = '12px ' + T.fontBody;
      var bx0 = R.x + 50, bx1 = R.x + R.w - 92, rt = R.y + 30, rb = R.y + R.h - 10;
      var hb = (rb - rt) * 0.22, cbTop = rt, cbBot = rt + hb, vbTop = rb - hb, vbBot = rb;
      ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.fillRect(bx0, cbTop, bx1 - bx0, hb); ctx.strokeRect(bx0, cbTop, bx1 - bx0, hb);
      ctx.globalAlpha = 0.8; ctx.fillStyle = T.figBlue; ctx.fillRect(bx0, vbTop, bx1 - bx0, hb); ctx.globalAlpha = 1; ctx.strokeRect(bx0, vbTop, bx1 - bx0, hb);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.textAlign = 'left'; ctx.fillText('전도띠', bx1 + 6, (cbTop + cbBot) / 2); ctx.fillText('원자가띠', bx1 + 6, (vbTop + vbBot) / 2);
      var nd = Math.max(0, Math.min(20, Math.round(Math.log10(c.n)))), pd = Math.max(0, Math.min(20, Math.round(Math.log10(c.p))));
      var step = (bx1 - bx0 - 16) / 20;
      ctx.fillStyle = T.figInk;
      for (i = 0; i < nd; i++) { ctx.beginPath(); ctx.arc(bx0 + 8 + (i + 0.5) * step, cbBot - 8, 3.4, 0, 7); ctx.fill(); }
      for (i = 0; i < pd; i++) {
        ctx.beginPath(); ctx.arc(bx0 + 8 + (i + 0.5) * step, vbTop + 8, 3.8, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.stroke();
      }
      // E_i 와 E_F
      var Yg = function (E) { return cbBot + (vbTop - cbBot) * (1 - E / st.Eg); };
      var Ei = st.Eg / 2, EFs = Ei + c.dEF, clamp = false;
      if (EFs > st.Eg) { EFs = st.Eg; clamp = true; } if (EFs < 0) { EFs = 0; clamp = true; }
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([2, 4]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(bx0, Yg(Ei)); ctx.lineTo(bx1, Yg(Ei)); ctx.stroke();
      ctx.strokeStyle = T.figRed; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(bx0, Yg(EFs)); ctx.lineTo(bx1, Yg(EFs)); ctx.stroke(); ctx.setLineDash([]);
      ctx.textAlign = 'left'; ctx.fillStyle = T.figRed; ctx.fillText('E_F' + (clamp ? '(띠 끝 너머)' : ''), bx1 + 4, Yg(EFs) + (Math.abs(EFs - Ei) < st.Eg * 0.06 ? -9 : 0));
      ctx.fillStyle = T.figMuted; ctx.fillText('띠틈 가운데', bx1 + 4, Yg(Ei) + (Math.abs(EFs - Ei) < st.Eg * 0.06 ? 9 : 0));
      ctx.textAlign = 'right'; ctx.fillStyle = T.figInk; ctx.fillText(st.Eg.toFixed(2) + ' eV', bx0 - 4, (cbBot + vbTop) / 2);
      rNi.set(sci(c.ni) + ' cm⁻³'); rN.set(sci(c.n) + ' cm⁻³'); rP.set(sci(c.p) + ' cm⁻³');
      rNP.set(sci(c.n * c.p) + ' cm⁻⁶ (= n_i², 도핑과 무관)'); rS.set(sci(c.sigma) + ' S/cm');
    }
    api.onResize(draw);
    var gL = api.group();
    api.slider({ id: 'mj-band-carriers-n', label: '원자 수 N', min: 1, max: 64, step: 1, value: st.N, parent: gL, onInput: function (v) { st.N = v; draw(); } });
    api.slider({ id: 'mj-band-carriers-beta', label: '|β| (eV)', min: 0.3, max: 1.5, step: 0.05, value: st.beta, format: function (v) { return v.toFixed(2); }, parent: gL, onInput: function (v) { st.beta = v; draw(); } });
    var eb = [];
    [1, 2].forEach(function (k) {
      eb.push(api.button('원자당 전자 ' + k + '개', function () { st.epa = k; eb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === k - 1 ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: k === 1, parent: gL }));
    });
    var gR = api.group();
    var egS = api.slider({ id: 'mj-band-carriers-eg', label: '띠틈 E_g (eV)', min: 0.1, max: 6, step: 0.01, value: st.Eg, format: function (v) { return v.toFixed(2); }, parent: gR, onInput: function (v) { st.Eg = v; draw(); } });
    [['Ge', 0.66], ['Si', 1.12], ['GaAs', 1.42], ['GaN', 3.4], ['다이아몬드', 5.5]].forEach(function (m) {
      api.button(m[0], function () { egS.set(m[1]); }, { parent: gR });
    });
    api.slider({ id: 'mj-band-carriers-t', label: '온도 (K)', min: 200, max: 600, step: 5, value: st.T, parent: gR, onInput: function (v) { st.T = v; draw(); } });
    var gD = api.group(), db = [];
    [['none', '도핑 없음'], ['n', 'n형(주개)'], ['p', 'p형(받개)']].forEach(function (d, i) {
      db.push(api.button(d[1], function () { st.dop = d[0]; db.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: i === 0, parent: gD }));
    });
    api.slider({ id: 'mj-band-carriers-dop', label: '도핑 농도 (cm⁻³)', min: 12, max: 18, step: 0.1, value: st.logN, parent: gD, format: function (v) { return sci(Math.pow(10, v)); }, onInput: function (v) { st.logN = v; draw(); } });
    draw();
  },
});
