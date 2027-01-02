/* 무기화학 1 주기적 경향 탐색기 (Z = 1~86)
   자료(ichem-1 scratchpad 의 data.py·export_js.py 로 생성): 원고 표의 값은 원고 그대로, 나머지는
   1차 이온화 에너지 NIST, 반지름은 금속(배위수 12)·공유(코르데로) 반지름, 폴링·올레드–로코(휴이 표) 전기 음성도,
   전자 친화도 표준 표(kJ/mol, 방출이 양수), 멀리컨 = (IE + E_ea)/2 (eV), 슬레이터 Z_eff = 가장 바깥 전자.
   행: [기호, 반지름 pm, IE kJ/mol, E_ea kJ/mol, 폴링, 멀리컨 eV, 올레드–로코, 슬레이터 Z_eff, 바닥 배치] */
Sims.register('mj-periodic-trends', {
  title: '주기적 경향 탐색기 — 슬레이터 Z_eff, 수축, 여러 전기 음성도 척도',
  caption: '위 단추로 성질을, 아래 단추로 보기 방식(주기율표 색 지도 / Z에 대한 꺾은선 / 폴링 값과의 산점도)을 고르고 원소를 눌러 보자. 누른 원소의 값과 바닥 전자 배치가 아래에 뜬다. ‘예외 강조’를 누르면 Be–B, N–O, Al–Ga, Zr–Hf, Ag–Au, In–Tl 쌍을 테두리로 표시하고 원인을 한 줄씩 보여 준다. 산점도에서는 고른 척도와 폴링 척도의 상관 계수 r을 계산해, 척도들이 비례에 가깝지만 같지는 않음(H, 전이 금속, 6주기의 벗어남)을 확인할 수 있다. 값은 원고의 표와 표준 자료(이온화 에너지 NIST, 금속·공유 반지름, 휴이의 올레드–로코 값)이며, 빈 칸(회색)은 자료가 없거나 정의되지 않는 곳(전자 친화도에서는 Be·Mg·Zn·비활성 기체처럼 안정한 음이온을 만들지 않아 값이 0 이하인 원소도 여기에 든다), 빗금은 전자 친화도가 음수 값으로 실린 곳이다.',
  init: function (api) {
    var D = [["H",31,1312.0,72.8,2.2,7.18,2.2,1.0,"1s¹"],["He",null,2372.3,null,null,null,null,1.7,"1s²"],["Li",152,520.2,59.6,0.98,3.0,0.97,1.3,"[He] 2s¹"],["Be",112,899.5,null,1.57,null,1.47,1.95,"[He] 2s²"],["B",84,800.6,26.7,2.04,4.29,2.01,2.6,"[He] 2s² 2p¹"],["C",76,1086.5,122,2.55,6.26,2.5,3.25,"[He] 2s² 2p²"],["N",71,1402.3,-7,3.04,7.23,3.07,3.9,"[He] 2s² 2p³"],["O",66,1313.9,141,3.44,7.54,3.5,4.55,"[He] 2s² 2p⁴"],["F",57,1681.0,328,3.98,10.41,4.1,5.2,"[He] 2s² 2p⁵"],["Ne",null,2080.7,null,null,null,null,5.85,"[He] 2s² 2p⁶"],["Na",186,495.8,52.8,0.93,2.84,1.01,2.2,"[Ne] 3s¹"],["Mg",160,737.7,null,1.31,null,1.23,2.85,"[Ne] 3s²"],["Al",121,577.5,41.8,1.61,3.21,1.47,3.5,"[Ne] 3s² 3p¹"],["Si",111,786.5,134.1,1.9,4.77,1.74,4.15,"[Ne] 3s² 3p²"],["P",107,1011.8,72.0,2.19,5.62,2.06,4.8,"[Ne] 3s² 3p³"],["S",105,999.6,200,2.58,6.22,2.44,5.45,"[Ne] 3s² 3p⁴"],["Cl",99,1251.2,349,3.16,8.29,2.83,6.1,"[Ne] 3s² 3p⁵"],["Ar",null,1520.6,null,null,null,null,6.75,"[Ne] 3s² 3p⁶"],["K",227,418.8,48.4,0.82,2.42,0.91,2.2,"[Ar] 4s¹"],["Ca",197,589.8,2.4,1.0,3.07,1.04,2.85,"[Ar] 4s²"],["Sc",162,633.1,18.1,1.36,3.37,1.2,3.0,"[Ar] 3d¹ 4s²"],["Ti",147,658.8,7.6,1.54,3.45,1.32,3.15,"[Ar] 3d² 4s²"],["V",134,650.9,50.9,1.63,3.64,1.45,3.3,"[Ar] 3d³ 4s²"],["Cr",128,652.9,65.2,1.66,3.72,1.56,2.95,"[Ar] 3d⁵ 4s¹"],["Mn",127,717.3,null,1.55,null,1.6,3.6,"[Ar] 3d⁵ 4s²"],["Fe",126,762.5,15.7,1.83,4.03,1.64,3.75,"[Ar] 3d⁶ 4s²"],["Co",125,760.4,63.7,1.88,4.27,1.7,3.9,"[Ar] 3d⁷ 4s²"],["Ni",124,737.1,112.0,1.91,4.4,1.75,4.05,"[Ar] 3d⁸ 4s²"],["Cu",128,745.5,118,1.9,4.47,1.75,3.7,"[Ar] 3d¹⁰ 4s¹"],["Zn",134,906.4,null,1.65,null,1.66,4.35,"[Ar] 3d¹⁰ 4s²"],["Ga",122,578.8,41,1.81,3.21,1.82,5.0,"[Ar] 3d¹⁰ 4s² 4p¹"],["Ge",120,762.2,118.9,2.01,4.57,2.02,5.65,"[Ar] 3d¹⁰ 4s² 4p²"],["As",119,947.0,78,2.18,5.31,2.2,6.3,"[Ar] 3d¹⁰ 4s² 4p³"],["Se",120,941.0,195,2.55,5.89,2.48,6.95,"[Ar] 3d¹⁰ 4s² 4p⁴"],["Br",120,1139.9,325,2.96,7.59,2.74,7.6,"[Ar] 3d¹⁰ 4s² 4p⁵"],["Kr",null,1350.8,null,3.0,null,null,8.25,"[Ar] 3d¹⁰ 4s² 4p⁶"],["Rb",248,403.0,46.9,0.82,2.33,0.89,2.2,"[Kr] 5s¹"],["Sr",215,549.5,5.0,0.95,2.87,0.99,2.85,"[Kr] 5s²"],["Y",180,600.0,29.6,1.22,3.26,1.11,3.0,"[Kr] 4d¹ 5s²"],["Zr",160,640.1,41.1,1.33,3.53,1.22,3.15,"[Kr] 4d² 5s²"],["Nb",146,652.1,86.1,1.6,3.83,1.23,2.8,"[Kr] 4d⁴ 5s¹"],["Mo",139,684.3,71.9,2.16,3.92,1.3,2.95,"[Kr] 4d⁵ 5s¹"],["Tc",136,702.0,53,1.9,3.91,1.36,3.6,"[Kr] 4d⁵ 5s²"],["Ru",134,710.2,101.3,2.2,4.21,1.42,3.25,"[Kr] 4d⁷ 5s¹"],["Rh",134,719.7,109.7,2.28,4.3,1.45,3.4,"[Kr] 4d⁸ 5s¹"],["Pd",137,804.4,53.7,2.2,4.45,1.35,6.85,"[Kr] 4d¹⁰"],["Ag",144,731.0,126,1.93,4.44,1.42,3.7,"[Kr] 4d¹⁰ 5s¹"],["Cd",151,867.8,null,1.69,null,1.46,4.35,"[Kr] 4d¹⁰ 5s²"],["In",142,558.3,37,1.78,3.08,1.49,5.0,"[Kr] 4d¹⁰ 5s² 5p¹"],["Sn",139,708.6,107.3,1.96,4.23,1.72,5.65,"[Kr] 4d¹⁰ 5s² 5p²"],["Sb",139,834.0,101,2.05,4.85,1.82,6.3,"[Kr] 4d¹⁰ 5s² 5p³"],["Te",138,869.3,190.2,2.1,5.49,2.01,6.95,"[Kr] 4d¹⁰ 5s² 5p⁴"],["I",139,1008.4,295,2.66,6.75,2.21,7.6,"[Kr] 4d¹⁰ 5s² 5p⁵"],["Xe",null,1170.4,null,2.6,null,null,8.25,"[Kr] 4d¹⁰ 5s² 5p⁶"],["Cs",265,375.7,45.5,0.79,2.18,0.86,2.2,"[Xe] 6s¹"],["Ba",222,502.9,14.0,0.89,2.68,0.97,2.85,"[Xe] 6s²"],["La",187,538.1,53,1.1,3.06,1.08,3.0,"[Xe] 5d¹ 6s²"],["Ce",182,534.4,null,1.12,null,null,3.0,"[Xe] 4f¹ 5d¹ 6s²"],["Pr",182,527.0,null,1.13,null,null,2.85,"[Xe] 4f³ 6s²"],["Nd",181,533.1,null,1.14,null,null,2.85,"[Xe] 4f⁴ 6s²"],["Pm",183,540.0,null,null,null,null,2.85,"[Xe] 4f⁵ 6s²"],["Sm",180,544.5,null,1.17,null,null,2.85,"[Xe] 4f⁶ 6s²"],["Eu",208,547.1,null,null,null,null,2.85,"[Xe] 4f⁷ 6s²"],["Gd",180,593.4,null,1.2,null,null,3.0,"[Xe] 4f⁷ 5d¹ 6s²"],["Tb",177,565.8,null,null,null,null,2.85,"[Xe] 4f⁹ 6s²"],["Dy",178,573.0,null,1.22,null,null,2.85,"[Xe] 4f¹⁰ 6s²"],["Ho",176,581.0,null,1.23,null,null,2.85,"[Xe] 4f¹¹ 6s²"],["Er",176,589.3,null,1.24,null,null,2.85,"[Xe] 4f¹² 6s²"],["Tm",176,596.7,null,1.25,null,null,2.85,"[Xe] 4f¹³ 6s²"],["Yb",193,603.4,null,null,null,null,2.85,"[Xe] 4f¹⁴ 6s²"],["Lu",174,523.5,null,1.27,null,null,3.0,"[Xe] 4f¹⁴ 5d¹ 6s²"],["Hf",159,658.5,17.2,1.3,3.5,1.23,3.15,"[Xe] 4f¹⁴ 5d² 6s²"],["Ta",146,761.0,31,1.5,4.1,1.33,3.3,"[Xe] 4f¹⁴ 5d³ 6s²"],["W",139,770.0,78.8,2.36,4.4,1.4,3.45,"[Xe] 4f¹⁴ 5d⁴ 6s²"],["Re",137,760.0,14.5,1.9,4.01,1.46,3.6,"[Xe] 4f¹⁴ 5d⁵ 6s²"],["Os",135,840.0,106.1,2.2,4.9,1.52,3.75,"[Xe] 4f¹⁴ 5d⁶ 6s²"],["Ir",136,880.0,151,2.2,5.34,1.55,3.9,"[Xe] 4f¹⁴ 5d⁷ 6s²"],["Pt",139,870.0,205.3,2.28,5.57,1.44,3.55,"[Xe] 4f¹⁴ 5d⁹ 6s¹"],["Au",144,890.1,223,2.54,5.77,1.42,3.7,"[Xe] 4f¹⁴ 5d¹⁰ 6s¹"],["Hg",151,1007.1,null,2.0,null,1.44,4.35,"[Xe] 4f¹⁴ 5d¹⁰ 6s²"],["Tl",145,589.4,36.4,1.62,3.24,1.44,5.0,"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹"],["Pb",146,715.6,35.1,2.33,3.89,1.55,5.65,"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²"],["Bi",148,703.0,91.2,2.02,4.12,1.67,6.3,"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³"],["Po",140,812.1,136,2.0,4.91,1.76,6.95,"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴"],["At",150,899.0,233,2.2,5.87,1.9,7.6,"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵"],["Rn",null,1037.0,null,null,null,null,8.25,"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶"]];
    var PROPS = [
      { k: 1, n: '원자 반지름', u: 'pm', d: 0 },
      { k: 2, n: '1차 이온화 에너지', u: 'kJ/mol', d: 0 },
      { k: 3, n: '전자 친화도', u: 'kJ/mol', d: 0 },
      { k: 4, n: '폴링 χ', u: '', d: 2 },
      { k: 5, n: '멀리컨 χ', u: 'eV', d: 2 },
      { k: 6, n: '올레드–로코 χ', u: '', d: 2 },
      { k: 7, n: '슬레이터 Z_eff', u: '', d: 2 },
    ];
    var EXC = [
      ['Be', 'B', '⑦ Be > B(IE): B는 침투가 작은 2p 전자를 뗀다'],
      ['N', 'O', '⑦ N > O(IE): O는 짝지은 전자를 떼어 짝지음 반발이 풀린다'],
      ['Al', 'Ga', '⑥ Al ≈ Ga(크기·IE): 3d¹⁰의 약한 가려막기(d 블록 수축)'],
      ['Zr', 'Hf', '⑩ Zr ≈ Hf(크기): 4f¹⁴ 뒤 란타넘족 수축'],
      ['Ag', 'Au', '⑨ Ag < Au(IE·E_ea·χ): 6s의 상대론적 수축·안정화'],
      ['In', 'Tl', '⑪ In < Tl(IE): 란타넘족 수축 + 6s² 안정화(비활성 전자쌍)'],
    ];
    function pos(Z) {   // [행, 열] (0부터). 란타넘족은 8번째 줄
      if (Z === 1) return [0, 0]; if (Z === 2) return [0, 17];
      if (Z <= 10) return [1, Z <= 4 ? Z - 3 : Z + 7]; if (Z <= 18) return [2, Z <= 12 ? Z - 11 : Z - 1];
      if (Z <= 36) return [3, Z - 19]; if (Z <= 54) return [4, Z - 37];
      if (Z <= 56) return [5, Z - 55]; if (Z <= 71) return [7, Z - 57 + 2]; return [5, Z - 72 + 3];
    }
    var st = { p: 1, view: 0, sel: 31, exc: false };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.55; }, label: '주기율표 색 지도 또는 원자 번호에 대한 그래프' });
    var ctx = cv.ctx, hit = [];
    var rV = api.readout('고른 원소'), rC = api.readout('바닥 전자 배치'), rS = api.readout('보기');
    var g1 = api.group(), pb = [];
    PROPS.forEach(function (P, i) { pb.push(api.button(P.n, function () { st.p = i; pb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: i === st.p, parent: g1 })); });
    var g2 = api.group(), vb = [];
    ['주기율표', 'Z에 대한 꺾은선', '폴링 값과 비교'].forEach(function (t, i) { vb.push(api.button(t, function () { st.view = i; vb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: i === st.view, parent: g2 })); });
    var eb = api.button('예외 강조', function () { st.exc = !st.exc; eb.setAttribute('aria-pressed', st.exc ? 'true' : 'false'); draw(); }, { toggle: true, pressed: false });
    function val(Z, k) { var v = D[Z - 1][k === undefined ? PROPS[st.p].k : k]; return v === null || v === undefined ? null : v; }
    function fmt(v, P) { return v === null ? '자료 없음' : (v < 0 ? '−' + Math.abs(v).toFixed(P.d) : v.toFixed(P.d)) + (P.u ? ' ' + P.u : ''); }
    function parse(c) {
      var m; c = (c || '').trim();
      if ((m = /^#([0-9a-f]{6})/i.exec(c))) return [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16)];
      if ((m = /^rgba?\(([^)]+)\)/i.exec(c))) { var p = m[1].split(/[\s,\/]+/).map(parseFloat); return [p[0], p[1], p[2]]; }
      return [128, 128, 128];
    }
    function mix(a, b, t) { return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * t) + ',' + Math.round(a[1] + (b[1] - a[1]) * t) + ',' + Math.round(a[2] + (b[2] - a[2]) * t) + ')'; }
    function range() { var lo = 1e9, hi = -1e9; for (var Z = 1; Z <= 86; Z++) { var v = val(Z); if (v !== null && v >= 0) { lo = Math.min(lo, v); hi = Math.max(hi, v); } } return [lo, hi]; }
    function excSet() { var s = {}; if (st.exc) EXC.forEach(function (e) { s[e[0]] = 1; s[e[1]] = 1; }); return s; }
    function symZ(s) { for (var i = 0; i < 86; i++) if (D[i][0] === s) return i + 1; return 0; }

    function drawTable(T, w, h, top) {
      var narrow = w < 560, cw = Math.min((w - 16) / 18, 46), ch = cw * 0.92, x0 = (w - cw * 18) / 2, y0 = top;
      var rg = range(), lo = parse(T.figPaper), hiC = parse(T.figBlue), ES = excSet();
      for (var Z = 1; Z <= 86; Z++) {
        var p = pos(Z), x = x0 + p[1] * cw, y = y0 + p[0] * ch + (p[0] === 7 ? ch * 0.25 : 0), v = val(Z);
        if (v === null) ctx.fillStyle = T.rule;
        else if (v < 0) ctx.fillStyle = T.figSoftAmber;
        else ctx.fillStyle = mix(lo, hiC, 0.12 + 0.88 * (v - rg[0]) / (rg[1] - rg[0] || 1));
        ctx.fillRect(x + 1, y + 1, cw - 2, ch - 2);
        if (v !== null && v < 0) { ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 2, y + ch - 2); ctx.lineTo(x + cw - 2, y + 2); ctx.stroke(); }
        var t = v === null ? 0 : (v - rg[0]) / (rg[1] - rg[0] || 1);
        ctx.fillStyle = t > 0.62 && !T.dark ? '#ffffff' : T.figInk;
        ctx.font = (narrow ? '' : '600 ') + Math.max(11, Math.min(13, cw * 0.36)) + 'px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText(D[Z - 1][0], x + cw / 2, y + ch * (narrow ? 0.66 : 0.48));
        if (!narrow && cw > 34) { ctx.font = '11px ' + T.fontMono; ctx.fillText(v === null ? '—' : (Math.abs(v) >= 100 ? Math.round(v) : v.toFixed(v >= 10 ? 1 : 2)).toString().replace('-', '−'), x + cw / 2, y + ch * 0.84); }
        if (Z === st.sel) { ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.5; ctx.strokeRect(x + 1.5, y + 1.5, cw - 3, ch - 3); }
        else if (ES[D[Z - 1][0]]) { ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.5; ctx.strokeRect(x + 1.5, y + 1.5, cw - 3, ch - 3); }
        hit.push({ Z: Z, x: x, y: y, w: cw, h: ch });
      }
      // 란타넘족 자리 표시
      var px = x0 + 2 * cw, py = y0 + 5 * ch; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('La–Lu', px + cw / 2, py + ch * 0.6);
      // 색 막대
      var by = y0 + 8.4 * ch, bx = x0 + 3 * cw, bw2 = cw * 9;
      for (var i = 0; i < 60; i++) { ctx.fillStyle = mix(lo, hiC, 0.12 + 0.88 * i / 59); ctx.fillRect(bx + bw2 * i / 60, by, bw2 / 60 + 1, 10); }
      ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right'; ctx.fillText(rg[0].toFixed(PROPS[st.p].d), bx - 4, by + 9);
      ctx.textAlign = 'left'; ctx.fillText(rg[1].toFixed(PROPS[st.p].d) + (PROPS[st.p].u ? ' ' + PROPS[st.p].u : ''), bx + bw2 + 4, by + 9);
      return by + 22;
    }
    function axesBox(T, G, xr, yr, xl, yl) {
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.strokeRect(G.x, G.y, G.w, G.h);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted;
      var X = function (v) { return G.x + (v - xr[0]) / (xr[1] - xr[0]) * G.w; }, Y = function (v) { return G.y + G.h - (v - yr[0]) / (yr[1] - yr[0]) * G.h; };
      [0, 0.25, 0.5, 0.75, 1].forEach(function (t) {
        var yv = yr[0] + t * (yr[1] - yr[0]), xv = xr[0] + t * (xr[1] - xr[0]);
        ctx.strokeStyle = T.rule; ctx.beginPath(); ctx.moveTo(G.x, Y(yv)); ctx.lineTo(G.x + G.w, Y(yv)); ctx.stroke();
        ctx.textAlign = 'right'; ctx.fillText((Math.abs(yv) >= 100 ? Math.round(yv) : yv.toFixed(1)).toString().replace('-', '−'), G.x - 4, Y(yv) + 4);
        ctx.textAlign = 'center'; ctx.fillText((Math.abs(xv) >= 10 ? Math.round(xv) : xv.toFixed(1)).toString().replace('-', '−'), X(xv), G.y + G.h + 14);
      });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(xl, G.x + G.w / 2, G.y + G.h + 30);
      ctx.save(); ctx.translate(G.x - 40, G.y + G.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(yl, 0, 0); ctx.restore();
      return { X: X, Y: Y };
    }
    function drawLine(T, w, h, top, bottom) {
      var G = { x: 58, y: top + 6, w: w - 74, h: bottom - top - 44 }, P = PROPS[st.p], lo = 1e9, hi = -1e9, Z, v;
      for (Z = 1; Z <= 86; Z++) { v = val(Z); if (v !== null) { lo = Math.min(lo, v); hi = Math.max(hi, v); } }
      var pad = (hi - lo) * 0.08, A = axesBox(T, G, [0, 87], [Math.min(0, lo - pad), hi + pad], '원자 번호 Z', P.n + (P.u ? ' (' + P.u + ')' : ''));
      ctx.fillStyle = T.figMuted; ctx.globalAlpha = 0.15; ctx.fillRect(A.X(56.5), G.y, A.X(71.5) - A.X(56.5), G.h); ctx.globalAlpha = 1;
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('란타넘족', A.X(64), G.y + 14);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.6; ctx.beginPath(); var pen = false;
      for (Z = 1; Z <= 86; Z++) { v = val(Z); if (v === null) { pen = false; continue; } if (pen) ctx.lineTo(A.X(Z), A.Y(v)); else ctx.moveTo(A.X(Z), A.Y(v)); pen = true; }
      ctx.stroke();
      var ES = excSet();
      for (Z = 1; Z <= 86; Z++) {
        v = val(Z); if (v === null) continue;
        var x = A.X(Z), y = A.Y(v), s = D[Z - 1][0];
        ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(x, y, 2.8, 0, 2 * Math.PI); ctx.fill();
        if (ES[s] || Z === st.sel) { ctx.strokeStyle = Z === st.sel ? T.figRed : T.figViolet; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 6, 0, 2 * Math.PI); ctx.stroke(); ctx.fillStyle = ctx.strokeStyle; ctx.font = '600 11px ' + T.fontBody; ctx.fillText(s, x, y - 9); }
        hit.push({ Z: Z, x: x - 6, y: y - 6, w: 12, h: 12 });
      }
    }
    function drawScatter(T, w, h, top, bottom) {
      var P = PROPS[st.p], yk = st.p === 3 ? 6 : 4, yname = st.p === 3 ? '올레드–로코 χ' : '폴링 χ';
      var pts = [], Z, xs = 0, ys = 0;
      for (Z = 1; Z <= 86; Z++) { var a = val(Z), b = val(Z, yk); if (a !== null && b !== null) pts.push([Z, a, b]); }
      var xlo = 1e9, xhi = -1e9; pts.forEach(function (p) { xlo = Math.min(xlo, p[1]); xhi = Math.max(xhi, p[1]); });
      var pad = (xhi - xlo) * 0.06;
      var G = { x: 58, y: top + 6, w: w - 74, h: bottom - top - 44 };
      var A = axesBox(T, G, [xlo - pad, xhi + pad], [0.5, 4.3], P.n + (P.u ? ' (' + P.u + ')' : ''), yname);
      var n = pts.length; pts.forEach(function (p) { xs += p[1]; ys += p[2]; }); var mx = xs / n, my = ys / n, sxy = 0, sxx = 0, syy = 0;
      pts.forEach(function (p) { sxy += (p[1] - mx) * (p[2] - my); sxx += (p[1] - mx) * (p[1] - mx); syy += (p[2] - my) * (p[2] - my); });
      var r = sxy / Math.sqrt(sxx * syy), k = sxy / sxx, c0 = my - k * mx;
      ctx.setLineDash([6, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(A.X(xlo - pad), A.Y(c0 + k * (xlo - pad))); ctx.lineTo(A.X(xhi + pad), A.Y(c0 + k * (xhi + pad))); ctx.stroke(); ctx.setLineDash([]);
      var ES = excSet();
      pts.forEach(function (p) {
        var x = A.X(p[1]), y = A.Y(p[2]), s = D[p[0] - 1][0];
        var pr = p[0] <= 2 || (p[0] >= 5 && p[0] <= 10) || (p[0] >= 13 && p[0] <= 18) || (p[0] >= 31 && p[0] <= 36) || (p[0] >= 49 && p[0] <= 54) || p[0] >= 81 || [3, 4, 11, 12, 19, 20, 37, 38, 55, 56].indexOf(p[0]) >= 0;
        ctx.fillStyle = pr ? T.figBlue : T.figAmber; ctx.beginPath(); ctx.arc(x, y, 3.6, 0, 2 * Math.PI); ctx.fill();
        if (ES[s] || p[0] === st.sel || s === 'H') { ctx.strokeStyle = p[0] === st.sel ? T.figRed : T.figViolet; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 6.5, 0, 2 * Math.PI); ctx.stroke(); ctx.fillStyle = ctx.strokeStyle; ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(s, x + 8, y - 6); }
        hit.push({ Z: p[0], x: x - 6, y: y - 6, w: 12, h: 12 });
      });
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
      ctx.fillText('상관 계수 r = ' + r.toFixed(2) + ' (원소 ' + n + '개)', G.x + 8, G.y + 16);
      ctx.fillStyle = T.figBlue; ctx.fillText('● 주족', G.x + 8, G.y + 32); ctx.fillStyle = T.figAmber; ctx.fillText('● 전이·란타넘족', G.x + 62, G.y + 32);
      return r;
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h; hit = [];
      ctx.clearRect(0, 0, w, h);
      var excH = st.exc ? (w < 560 ? 6 * 30 : 6 * 17) + 8 : 0, bottom = h - excH;
      var info = '';
      if (st.view === 0) drawTable(T, w, h, 8);
      else if (st.view === 1) drawLine(T, w, h, 8, bottom);
      else { var r = drawScatter(T, w, h, 8, bottom); info = ', 폴링(또는 올레드–로코)과 r = ' + r.toFixed(2); }
      if (st.exc) {
        ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillStyle = T.figViolet;
        EXC.forEach(function (e, i) {
          var a = val(symZ(e[0])), b = val(symZ(e[1])), P = PROPS[st.p];
          var t = e[2] + '  [' + e[0] + ' ' + (a === null ? '—' : a.toFixed(P.d)) + ' / ' + e[1] + ' ' + (b === null ? '—' : b.toFixed(P.d)) + ']';
          if (w < 560) { var cut = t.indexOf(':'); ctx.fillText(t.slice(0, cut + 1), 8, bottom + 12 + i * 30); ctx.fillText('  ' + t.slice(cut + 1).trim(), 8, bottom + 26 + i * 30); }
          else ctx.fillText(t, 12, bottom + 14 + i * 17);
        });
      }
      var Z = st.sel, P = PROPS[st.p];
      rV.set(D[Z - 1][0] + ' (Z = ' + Z + '): ' + P.n + ' ' + fmt(val(Z), P));
      rC.set(D[Z - 1][8]);
      rS.set(['주기율표 색 지도', 'Z에 대한 꺾은선', '산점도'][st.view] + info);
    }
    cv.canvas.addEventListener('click', function (e) {
      var rc = cv.canvas.getBoundingClientRect(), x = e.clientX - rc.left, y = e.clientY - rc.top;
      for (var i = 0; i < hit.length; i++) { var b = hit[i]; if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { st.sel = b.Z; draw(); return; } }
    });
    api.onResize(draw);
    draw();
  },
});
