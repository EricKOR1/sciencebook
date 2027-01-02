/* 핵·입자물리학 1 원자핵의 성질: 핵종 도표와 반경험적 질량 공식 — 도표에서 (N, Z) 를 골라 다섯 항의 몫, B/A,
   분리 에너지, 같은 A 의 질량 포물선과 예측 붕괴 방향을 보고, 계수·항을 바꾸면 안정선과 묶인 영역이 어떻게 옮겨 가는지 본다 */
Sims.register('mj-nuclide-chart-semf', {
  title: '핵종 도표와 질량 공식 — 다섯 항, 안정선, 질량 포물선',
  caption: '왼쪽 핵종 도표(가로 N, 세로 Z)의 칸을 누르거나 아래 단추로 핵종을 고르면, 가운데에 반경험적 질량 공식의 다섯 항이 핵자당 몇 MeV 씩 더하고 빼는지와 B/A(공식, 그리고 내장한 실측값이 있으면 실측)가, ' +
    '오른쪽에 같은 질량수 A 의 질량 포물선(홀수 A 는 하나, 짝수 A 는 짝–짝·홀–홀 둘)과 공식이 예측하는 β⁻(오른쪽)·β⁺/전자 포획(왼쪽) 방향이 나온다. ' +
    '검은 칸은 실제 안정 핵종, 옅은 파랑은 공식으로 B > 0, S_n > 0, S_p > 0 인 "묶인" 영역(그 경계가 공식의 물방울선), 주황 곡선은 공식의 안정선 Z₀(A) 이다. ' +
    '쿨롱 항을 끄면 안정선이 N = Z 로 눕고, 표면 항을 끄면 가벼운 쪽 B/A 가 평평해진다. 기본 계수는 이 과목의 한 벌(15.75, 17.8, 0.711, 23.7, 11.18 MeV)이다. ' +
    '공식의 정밀도는 몇 MeV 이므로 1 MeV 아래의 판정(예: 어느 동중 원소가 더 무거운가)은 측정한 질량이 한다. 실측 B/A 는 원고의 값과 질량표(AME2020)에서 가져온 일부 안정 핵종만 내장했다.',
  init: function (api) {
    var DEF = { aV: 15.75, aS: 17.8, aC: 0.711, aA: 23.7, aP: 11.18 };
    var MH = 1.007825 * 931.494, MN = 1.008665 * 931.494, DNH = MN - MH;
    var st = { c: { aV: 15.75, aS: 17.8, aC: 0.711, aA: 23.7, aP: 11.18 }, on: { vol: true, surf: true, coul: true, sym: true, pair: true }, N: 70, Z: 50 };
    if (api.__test) api.__test.st = st;
    var SYM = 'n H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm'.split(' ');
    // 안정 핵종(붕괴가 관측되지 않은 251개): Z → 질량수 목록
    var STAB = { 1: [1, 2], 2: [3, 4], 3: [6, 7], 4: [9], 5: [10, 11], 6: [12, 13], 7: [14, 15], 8: [16, 17, 18], 9: [19], 10: [20, 21, 22], 11: [23], 12: [24, 25, 26], 13: [27], 14: [28, 29, 30], 15: [31], 16: [32, 33, 34, 36], 17: [35, 37], 18: [36, 38, 40], 19: [39, 41], 20: [40, 42, 43, 44, 46], 21: [45], 22: [46, 47, 48, 49, 50], 23: [51], 24: [50, 52, 53, 54], 25: [55], 26: [54, 56, 57, 58], 27: [59], 28: [58, 60, 61, 62, 64], 29: [63, 65], 30: [64, 66, 67, 68, 70], 31: [69, 71], 32: [70, 72, 73, 74], 33: [75], 34: [74, 76, 77, 78, 80], 35: [79, 81], 36: [80, 82, 83, 84, 86], 37: [85], 38: [84, 86, 87, 88], 39: [89], 40: [90, 91, 92, 94], 41: [93], 42: [92, 94, 95, 96, 97, 98], 44: [96, 98, 99, 100, 101, 102, 104], 45: [103], 46: [102, 104, 105, 106, 108, 110], 47: [107, 109], 48: [106, 108, 110, 111, 112, 114], 49: [113], 50: [112, 114, 115, 116, 117, 118, 119, 120, 122, 124], 51: [121, 123], 52: [120, 122, 123, 124, 125, 126], 53: [127], 54: [126, 128, 129, 130, 131, 132, 134], 55: [133], 56: [132, 134, 135, 136, 137, 138], 57: [139], 58: [136, 138, 140, 142], 59: [141], 60: [142, 143, 145, 146, 148], 62: [144, 149, 150, 152, 154], 63: [153], 64: [154, 155, 156, 157, 158, 160], 65: [159], 66: [156, 158, 160, 161, 162, 163, 164], 67: [165], 68: [162, 164, 166, 167, 168, 170], 69: [169], 70: [168, 170, 171, 172, 173, 174, 176], 71: [175], 72: [176, 177, 178, 179, 180], 73: [181], 74: [182, 183, 184, 186], 75: [185], 76: [184, 187, 188, 189, 190, 192], 77: [191, 193], 78: [192, 194, 195, 196, 198], 79: [197], 80: [196, 198, 199, 200, 201, 202, 204], 81: [203, 205], 82: [204, 206, 207, 208] };
    var stable = {};
    Object.keys(STAB).forEach(function (z) { STAB[z].forEach(function (a) { stable[(a - z) + ',' + z] = 1; }); });
    // 실측 B/A (MeV): 원고의 값 + 질량표 AME2020. 키 'Z,A'
    var MEAS = { '1,2': 1.112, '2,3': 2.573, '2,4': 7.074, '3,6': 5.332, '3,7': 5.606, '4,9': 6.463, '5,10': 6.475, '5,11': 6.928, '6,12': 7.680, '6,13': 7.470, '7,14': 7.476, '7,15': 7.699, '8,16': 7.976, '10,20': 8.032, '12,24': 8.261, '14,28': 8.448, '16,32': 8.493, '20,40': 8.551, '26,56': 8.790, '28,58': 8.732, '28,60': 8.781, '28,61': 8.765, '28,62': 8.795, '28,64': 8.777, '30,64': 8.736, '34,76': 8.711, '40,90': 8.710, '50,120': 8.505, '54,136': 8.396, '79,197': 7.916, '82,208': 7.867, '92,238': 7.570 };

    function cf(k, t) { return st.on[t] ? st.c[k] : 0; }
    function terms(A, Z) {
      var N = A - Z, a13 = Math.pow(A, 1 / 3);
      var pr = 0;
      if (A % 2 === 0) pr = (Z % 2 === 0 ? 1 : -1) * cf('aP', 'pair') / Math.sqrt(A);
      return { vol: cf('aV', 'vol') * A, surf: -cf('aS', 'surf') * a13 * a13, coul: -cf('aC', 'coul') * Z * (Z - 1) / a13, sym: -cf('aA', 'sym') * (N - Z) * (N - Z) / A, pair: pr };
    }
    function Bf(A, Z) { if (A < 1 || Z < 0 || Z > A) return NaN; var t = terms(A, Z); return t.vol + t.surf + t.coul + t.sym + t.pair; }
    function Mf(A, Z) { return Z * MH + (A - Z) * MN - Bf(A, Z); }
    function Sn(N, Z) { return N < 1 ? NaN : Bf(N + Z, Z) - (N - 1 + Z >= 1 ? Bf(N - 1 + Z, Z) : 0); }
    function Sp(N, Z) { return Z < 1 ? NaN : Bf(N + Z, Z) - (N + Z - 1 >= 1 ? Bf(N + Z - 1, Z - 1) : 0); }
    function Z0(A) {
      var a13 = Math.pow(A, -1 / 3), aC = cf('aC', 'coul'), aA = cf('aA', 'sym');
      var den = 2 * aC * a13 + 8 * aA / A;
      if (den <= 1e-9) return NaN;
      return (4 * aA + DNH + aC * a13) / den;
    }
    function bound(N, Z) {
      var A = N + Z; if (A < 2 || Z < 1) return false;
      var b = Bf(A, Z); if (!(b > 0)) return false;
      if (N >= 1 && !(Sn(N, Z) > 0)) return false;
      if (!(Sp(N, Z) > 0)) return false;
      return true;
    }
    var NMAX = 160, ZMAX = 100, grid = null;
    function computeGrid() {
      grid = [];
      for (var z = 0; z <= ZMAX; z++) { var row = []; for (var n = 0; n <= NMAX; n++) row.push(bound(n, z) ? 1 : 0); grid.push(row); }
    }
    function decay(A, Z) {   // 공식이 예측하는 붕괴(Q 값, MeV)
      var M = Mf(A, Z), out = { bm: null, ec: null };
      if (Z + 1 <= A) { var q = M - Mf(A, Z + 1); if (q > 0) out.bm = q; }
      if (Z - 1 >= 0) { var q2 = M - Mf(A, Z - 1); if (q2 > 0) out.ec = q2; }
      return out;
    }
    if (api.__test) api.__test.f = { Bf: Bf, Mf: Mf, Sn: Sn, Sp: Sp, Z0: Z0, terms: terms, decay: decay, bound: bound };

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.52; }, label: '핵종 도표, 선택한 핵종의 질량 공식 다섯 항 막대, 같은 질량수의 질량 포물선' });
    var ctx = cv.ctx;
    var rSel = api.readout('선택한 핵종');
    var rB = api.readout('B (공식) · B/A');
    var rM = api.readout('B/A 실측');
    var rS = api.readout('S_n · S_p (공식)');
    var rD = api.readout('같은 A 의 Z₀ · 공식의 예측');

    var g1 = api.group();
    var TOG = [['vol', '부피'], ['surf', '표면'], ['coul', '쿨롱'], ['sym', '대칭'], ['pair', '짝지음']];
    var tbtn = {};
    TOG.forEach(function (p) {
      tbtn[p[0]] = api.button(p[1] + ' 항 켜짐', function (b) { st.on[p[0]] = !st.on[p[0]]; b.setAttribute('aria-pressed', st.on[p[0]] ? 'true' : 'false'); b.textContent = p[1] + (st.on[p[0]] ? ' 항 켜짐' : ' 항 꺼짐'); changed(); }, { parent: g1, toggle: true, pressed: true });
    });
    var g2 = api.group();
    function mv(dn, dz) { var n = st.N + dn, z = st.Z + dz; if (n >= 0 && n <= NMAX && z >= 1 && z <= ZMAX) { st.N = n; st.Z = z; draw(); } }
    api.button('Z − 1', function () { mv(0, -1); }, { parent: g2 });
    api.button('Z + 1', function () { mv(0, 1); }, { parent: g2 });
    api.button('N − 1', function () { mv(-1, 0); }, { parent: g2 });
    api.button('N + 1', function () { mv(1, 0); }, { parent: g2 });
    var sl = {};
    function f2(v) { return v.toFixed(2) + ' MeV'; }
    [['aV', 'a_V 부피', 10, 20, 0.05], ['aS', 'a_S 표면', 10, 25, 0.1], ['aC', 'a_C 쿨롱', 0.3, 1.2, 0.001], ['aA', 'a_A 대칭', 10, 35, 0.1], ['aP', 'a_P 짝지음', 0, 20, 0.02]].forEach(function (p) {
      sl[p[0]] = api.slider({ id: 'mj-nuclide-chart-semf-' + p[0].toLowerCase(), label: p[1], min: p[2], max: p[3], step: p[4], value: DEF[p[0]], format: p[0] === 'aC' ? function (v) { return v.toFixed(3) + ' MeV'; } : f2, onInput: function (v) { st.c[p[0]] = v; changed(); } });
    });
    api.button('계수·항 기본값으로', function () {
      Object.keys(DEF).forEach(function (k) { sl[k].set(DEF[k]); st.c[k] = DEF[k]; });
      TOG.forEach(function (p) { st.on[p[0]] = true; tbtn[p[0]].setAttribute('aria-pressed', 'true'); tbtn[p[0]].textContent = p[1] + ' 항 켜짐'; });
      changed();
    }, { parent: api.group() });

    var L = {};
    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        var h1 = h * 0.43, h2 = h * 0.27;
        L.ch = { x: 40, y: 22, w: w - 52, h: h1 - 60 };
        L.br = { x: 40, y: h1 + 18, w: w - 52, h: h2 - 70 };
        L.pb = { x: 40, y: h1 + h2 + 26, w: w - 52, h: h - h1 - h2 - 64 };
      } else {
        L.ch = { x: 42, y: 22, w: w * 0.40 - 50, h: h - 62 };
        L.br = { x: w * 0.43 + 24, y: 22, w: w * 0.25 - 26, h: h - 96 };
        L.pb = { x: w * 0.70 + 38, y: 22, w: w * 0.30 - 46, h: h - 62 };
      }
    }
    function cx(n) { return L.ch.x + (n + 0.5) / (NMAX + 1) * L.ch.w; }
    function cy(z) { return L.ch.y + L.ch.h - (z + 0.5) / (ZMAX + 1) * L.ch.h; }
    function num(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    function name(A, Z) { return sup(A) + (SYM[Z] || ('Z' + Z)); }
    function sup(A) { var s = '⁰¹²³⁴⁵⁶⁷⁸⁹'; return String(A).split('').map(function (d) { return s[+d]; }).join(''); }

    cv.canvas.addEventListener('click', function (e) {
      var r = cv.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (x < L.ch.x || x > L.ch.x + L.ch.w || y < L.ch.y || y > L.ch.y + L.ch.h) return;
      var n = Math.floor((x - L.ch.x) / L.ch.w * (NMAX + 1)), z = Math.floor((L.ch.y + L.ch.h - y) / L.ch.h * (ZMAX + 1));
      if (z >= 1 && z <= ZMAX && n >= 0 && n <= NMAX) { st.N = n; st.Z = z; draw(); }
    });
    if (api.__test) api.__test.select = function (N, Z) { st.N = N; st.Z = Z; draw(); };

    function changed() { computeGrid(); draw(); }

    function drawChart(T) {
      var c = L.ch, cw = c.w / (NMAX + 1), chh = c.h / (ZMAX + 1);
      ctx.fillStyle = T.figPanel; ctx.fillRect(c.x, c.y, c.w, c.h);
      ctx.fillStyle = T.figSoftBlue;
      for (var z = 0; z <= ZMAX; z++) {
        var n = 0;
        while (n <= NMAX) {
          if (grid[z][n]) { var n0 = n; while (n <= NMAX && grid[z][n]) n++; ctx.fillRect(c.x + n0 * cw, cy(z) - chh / 2, (n - n0) * cw + 0.3, chh + 0.3); } else n++;
        }
      }
      ctx.fillStyle = T.figInk;
      Object.keys(stable).forEach(function (k) { var p = k.split(','); ctx.fillRect(cx(+p[0]) - cw / 2, cy(+p[1]) - chh / 2, cw + 0.2, chh + 0.2); });
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.setLineDash([2, 3]);
      [8, 20, 28, 50, 82].forEach(function (m) { ctx.beginPath(); ctx.moveTo(c.x, cy(m)); ctx.lineTo(c.x + c.w, cy(m)); ctx.stroke(); });
      [8, 20, 28, 50, 82, 126].forEach(function (m) { ctx.beginPath(); ctx.moveTo(cx(m), c.y); ctx.lineTo(cx(m), c.y + c.h); ctx.stroke(); });
      ctx.setLineDash([6, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cx(0), cy(0)); ctx.lineTo(cx(100), cy(100)); ctx.stroke(); ctx.setLineDash([]);
      // 공식의 안정선 Z₀(A)
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2.2; ctx.beginPath();
      var first = true;
      for (var A = 2; A <= 260; A++) {
        var z0 = Z0(A); if (!isFinite(z0)) continue;
        var nn = A - z0; if (nn < 0 || nn > NMAX + 0.5 || z0 > ZMAX + 0.5 || z0 < 0) { first = true; continue; }
        if (first) { ctx.moveTo(cx(nn), cy(z0)); first = false; } else ctx.lineTo(cx(nn), cy(z0));
      }
      ctx.stroke();
      // 선택
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2;
      ctx.strokeRect(cx(st.N) - 5, cy(st.Z) - 5, 10, 10);
      ctx.setLineDash([3, 3]); ctx.lineWidth = 0.8; ctx.beginPath();
      ctx.moveTo(c.x, cy(st.Z)); ctx.lineTo(cx(st.N) - 6, cy(st.Z)); ctx.moveTo(cx(st.N), c.y + c.h); ctx.lineTo(cx(st.N), cy(st.Z) + 6); ctx.stroke(); ctx.setLineDash([]);
      // 축
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(c.x, c.y, c.w, c.h);
      ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      [0, 40, 80, 120, 160].forEach(function (n) { ctx.fillText(String(n), cx(n), c.y + c.h + 13); });
      ctx.textAlign = 'right';
      [0, 20, 40, 60, 80, 100].forEach(function (z) { ctx.fillText(String(z), c.x - 4, cy(z) + 4); });
      ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('중성자 수 N', c.x + c.w / 2, c.y + c.h + 28);
      ctx.save(); ctx.translate(c.x - 28, c.y + c.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('양성자 수 Z', 0, 0); ctx.restore();
      ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody;
      var ly = c.y + 12;
      ctx.fillStyle = T.figInk; ctx.fillRect(c.x + 8, ly - 8, 9, 9); ctx.fillText('실제 안정 핵종', c.x + 21, ly);
      ctx.fillStyle = T.figSoftBlue; ctx.fillRect(c.x + 8, ly + 6, 9, 9); ctx.fillStyle = T.figInk; ctx.fillText('공식으로 묶인 영역', c.x + 21, ly + 14);
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(c.x + 6, ly + 24); ctx.lineTo(c.x + 19, ly + 24); ctx.stroke();
      ctx.fillText('공식의 안정선 Z₀(A)', c.x + 21, ly + 28);
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(c.x + 6, ly + 38); ctx.lineTo(c.x + 19, ly + 38); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillText('N = Z', c.x + 21, ly + 42);
    }

    function drawBars(T, A, Z) {
      var b = L.br, t = terms(A, Z), Bv = t.vol + t.surf + t.coul + t.sym + t.pair;
      var items = [['부피', t.vol / A, T.figInk], ['표면', t.surf / A, T.figBlue], ['쿨롱', t.coul / A, T.figRed], ['대칭', t.sym / A, T.figAmber], ['짝지음', t.pair / A, T.figViolet], ['B/A', Bv / A, T.figGreen]];
      var meas = MEAS[Z + ',' + A];
      var ymin = -8, ymax = Math.max(16, Math.ceil(items[0][1] / 4) * 4);
      items.forEach(function (it) { ymin = Math.min(ymin, Math.floor(it[1] / 4) * 4); });
      function Y(v) { return b.y + b.h - (v - ymin) / (ymax - ymin) * b.h; }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      for (var v = ymin; v <= ymax; v += 4) { ctx.beginPath(); ctx.moveTo(b.x, Y(v)); ctx.lineTo(b.x + b.w, Y(v)); ctx.stroke(); ctx.fillText(num(v, 0), b.x - 4, Y(v) + 4); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(b.x, Y(0)); ctx.lineTo(b.x + b.w, Y(0)); ctx.stroke();
      var n = items.length, bw = b.w / n;
      items.forEach(function (it, i) {
        var x = b.x + i * bw + bw * 0.16, ww = bw * 0.68, y0 = Y(0), y1 = Y(it[1]);
        ctx.fillStyle = it[2]; ctx.globalAlpha = i === 5 ? 0.9 : 0.75;
        ctx.fillRect(x, Math.min(y0, y1), ww, Math.max(1, Math.abs(y1 - y0))); ctx.globalAlpha = 1;
        ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontBody;
        var dz = (b.w / n < 44 && i % 2) ? 11 : 0;
        ctx.fillText(num(it[1], 2), x + ww / 2, it[1] >= 0 ? y1 - 4 - dz : y1 + 12 + dz);
        ctx.fillText(it[0], x + ww / 2, b.y + b.h + (b.w / n < 44 && i % 2 ? 26 : 14));
      });
      if (meas !== undefined) {
        var x = b.x + 5 * bw + bw * 0.08, ym = Y(meas);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.setLineDash([4, 2]); ctx.beginPath(); ctx.moveTo(x, ym); ctx.lineTo(x + bw * 0.84, ym); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.textAlign = 'center'; ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk;
      ctx.fillText('핵자당 몫 (MeV) — ' + name(A, Z), b.x + b.w / 2, b.y + b.h + 44);
      if (meas !== undefined) { ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.fillText('점선: 실측 B/A', b.x + b.w / 2, b.y + b.h + 59); }
    }

    function drawParab(T, A, Z) {
      var p = L.pb, z0 = Z0(A), zc = isFinite(z0) ? Math.round(z0) : Z;
      var zlo = Math.max(0, Math.min(Z, zc) - 4), zhi = Math.min(A, Math.max(Z, zc) + 4);
      if (zhi - zlo > 12) { zlo = Math.max(0, Z - 6); zhi = Math.min(A, Z + 6); }
      var pts = [], mmin = Infinity;
      for (var z = zlo; z <= zhi; z++) { var m = Mf(A, z); if (isFinite(m)) { pts.push([z, m]); mmin = Math.min(mmin, m); } }
      var ymax = 0;
      pts.forEach(function (q) { q[1] -= mmin; ymax = Math.max(ymax, q[1]); });
      ymax = Math.min(Math.max(4, Math.ceil(ymax / 2) * 2), 30);
      function X(z) { return p.x + (z - zlo + 0.5) / (zhi - zlo + 1) * p.w; }
      function Y(v) { return p.y + p.h - v / ymax * p.h * 0.92; }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      var stp = ymax > 12 ? 5 : 2;
      for (var v = 0; v <= ymax; v += stp) { ctx.fillText(String(v), p.x - 4, Y(v) + 4); ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(p.x, Y(v)); ctx.lineTo(p.x + p.w, Y(v)); ctx.stroke(); }
      // 연속 포물선(짝지음 ±)
      var pa = cf('aP', 'pair') / Math.sqrt(A);
      var curves = A % 2 ? [[0, T.figBlue]] : [[-pa, T.figBlue], [pa, T.figRed]];
      curves.forEach(function (cc) {
        ctx.strokeStyle = cc[1]; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]); ctx.beginPath();
        var started = false;
        for (var k = 0; k <= 120; k++) {
          var z = zlo - 0.4 + (zhi - zlo + 0.8) * k / 120;
          var nn = A - z, a13 = Math.pow(A, 1 / 3);
          var Bc = cf('aV', 'vol') * A - cf('aS', 'surf') * a13 * a13 - cf('aC', 'coul') * z * (z - 1) / a13 - cf('aA', 'sym') * (nn - z) * (nn - z) / A;
          var m = z * MH + nn * MN - Bc + cc[0] - mmin, y = Y(m);
          if (y < p.y || m > ymax * 1.05) { started = false; continue; }
          if (!started) { ctx.moveTo(X(z), y); started = true; } else ctx.lineTo(X(z), y);
        }
        ctx.stroke(); ctx.setLineDash([]);
      });
      // 화살표와 점
      pts.forEach(function (q) {
        var z = q[0], d = decay(A, z);
        [[d.bm, 1, T.figBlue], [d.ec, -1, T.figRed]].forEach(function (a) {
          if (a[0] === null) return;
          var z2 = z + a[1], m2 = Mf(A, z2) - mmin; if (m2 > ymax || q[1] > ymax) return;
          arrow(X(z) + 5 * a[1], Y(q[1]) + 2, X(z2) - 6 * a[1], Y(m2) - 4, a[2], z === Z ? 2.2 : 1.1);
        });
      });
      pts.forEach(function (q) {
        var z = q[0]; if (q[1] > ymax) return;
        var ee = A % 2 === 0 && z % 2 === 0;
        ctx.beginPath(); ctx.arc(X(z), Y(q[1]), z === Z ? 6 : 4.5, 0, 2 * Math.PI);
        ctx.fillStyle = (A % 2 === 1 || ee) ? T.figInk : T.figPaper; ctx.fill();
        ctx.strokeStyle = z === Z ? T.figRed : T.figInk; ctx.lineWidth = z === Z ? 2.2 : 1.3; ctx.stroke();
      });
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center'; ctx.font = '11px ' + T.fontBody;
      var zs = p.w / (zhi - zlo + 1) < 22 ? 2 : 1;
      for (var z = zlo; z <= zhi; z++) if ((z - zlo) % zs === 0) ctx.fillText(String(z), X(z), p.y + p.h + 13);
      ctx.font = '12px ' + T.fontBody;
      ctx.fillText('A = ' + A + ' 의 동중 원소: Z', p.x + p.w / 2, p.y + p.h + 28);
      ctx.save(); ctx.translate(p.x - 30, p.y + p.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('질량 에너지 (최소 기준, MeV)', 0, 0); ctx.restore();
      ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody;
      ctx.fillStyle = T.figBlue; ctx.fillText('→ β⁻', p.x + 6, p.y + 13);
      ctx.fillStyle = T.figRed; ctx.fillText('← β⁺·EC', p.x + 6, p.y + 27);
      if (A % 2 === 0) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('파랑 짝–짝, 빨강 홀–홀', p.x + p.w - 4, p.y + 13); }
    }
    function arrow(x1, y1, x2, y2, col, lw) {
      var dx = x2 - x1, dy = y2 - y1, Ln = Math.hypot(dx, dy); if (Ln < 4) return;
      var ux = dx / Ln, uy = dy / Ln, hd = Math.min(8, Ln * 0.5);
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * hd * 0.8, y2 - uy * hd * 0.8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * hd - uy * hd * 0.45, y2 - uy * hd + ux * hd * 0.45); ctx.lineTo(x2 - ux * hd + uy * hd * 0.45, y2 - uy * hd - ux * hd * 0.45); ctx.closePath(); ctx.fill();
    }

    function readouts(A, Z) {
      var N = A - Z, Bv = Bf(A, Z), meas = MEAS[Z + ',' + A];
      rSel.set(name(A, Z) + '  (Z = ' + Z + ', N = ' + N + ', A = ' + A + ')' + (stable[N + ',' + Z] ? ' — 실제로 안정' : ''));
      rB.set(num(Bv, 1) + ' MeV · ' + num(Bv / A, 3) + ' MeV');
      rM.set(meas !== undefined ? meas.toFixed(3) + ' MeV (공식 − 실측 = ' + num(Bv / A - meas, 3) + ')' : '자료 없음(내장하지 않음)');
      rS.set((N >= 1 ? num(Sn(N, Z), 2) : '–') + ' · ' + num(Sp(N, Z), 2) + ' MeV');
      var z0 = Z0(A), d = decay(A, Z), s;
      if (!(Bv > 0) || (N >= 1 && !(Sn(N, Z) > 0)) || !(Sp(N, Z) > 0)) s = '묶이지 않음(공식의 물방울선 밖)';
      else if (d.bm === null && d.ec === null) s = '베타 안정(공식)';
      else {
        var a = [];
        if (d.bm !== null) a.push('β⁻ (Q = ' + d.bm.toFixed(2) + ' MeV)');
        if (d.ec !== null) a.push((d.ec > 1.022 ? 'β⁺·EC' : 'EC') + ' (Q_EC = ' + d.ec.toFixed(2) + ' MeV)');
        s = a.join(', ');
      }
      rD.set((isFinite(z0) ? z0.toFixed(1) : '없음') + ' · ' + s);
    }

    function draw() {
      var T = api.tokens(); layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      var A = st.N + st.Z, Z = st.Z;
      drawChart(T); drawBars(T, A, Z); drawParab(T, A, Z); readouts(A, Z);
    }
    computeGrid();
    api.onResize(draw);
    draw();
  },
});
