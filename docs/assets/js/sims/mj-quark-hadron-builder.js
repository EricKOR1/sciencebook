/* 핵·입자물리학 5 ⑥·⑦·⑩·⑪: 쿼크로 강입자 짓기 — 쿼크·반쿼크를 골라 넣으면 양자수(Q, B, S, 맵시, I₃, Y)와 가능한 Jᴾ,
   가장 가벼운 실제 입자(원고의 질량)를 보이고 (I₃, Y) 다중항 도표에 점을 찍는다. 색 단일항이 될 수 없는 조합은 '관측되지 않음'.
   둘째 화면 '반응 점검기'는 보존 법칙 점검표와 상호작용 판정을 보인다 */
(function () {
  // 쿼크: Q(3배), I3(2배), S, C
  var Q = {
    u: { q3: 2, i2: 1, S: 0, C: 0 }, d: { q3: -1, i2: -1, S: 0, C: 0 }, s: { q3: -1, i2: 0, S: -1, C: 0 }, c: { q3: 2, i2: 0, S: 0, C: 1 },
  };
  function qn(list) {   // list: ['u', 'dbar', ...]
    var r = { q3: 0, b3: 0, i2: 0, S: 0, C: 0, nq: 0, na: 0 };
    list.forEach(function (x) {
      var anti = x.length > 1, f = Q[x[0]], sg = anti ? -1 : 1;
      r.q3 += sg * f.q3; r.i2 += sg * f.i2; r.S += sg * f.S; r.C += sg * f.C; r.b3 += sg;
      if (anti) r.na++; else r.nq++;
    });
    r.Y3 = r.b3 + 3 * (r.S + r.C);    // 3Y = 3(B + S + C)
    return r;
  }
  function key(list) { return list.slice().sort().join(' '); }
  // 실제 입자(원고 값, MeV). 질량이 원고에 없으면 null.
  var MES = {   // [유사 스칼라 0⁻, 벡터 1⁻]
    'dbar u': [['π⁺', 139.6], ['ρ⁺', 775]], 'd ubar': [['π⁻', 139.6], ['ρ⁻', 775]],
    'u ubar': [['π⁰ (·η 와 섞임)', 135.0], ['ρ⁰ (·ω 와 섞임)', 775]], 'd dbar': [['π⁰ (·η 와 섞임)', 135.0], ['ρ⁰ (·ω 와 섞임)', 775]],
    's sbar': [['η′ 에 주로 섞임', 957.8], ['φ', 1019.5]],
    'sbar u': [['K⁺', 493.7], ['K*⁺', 892]], 'd sbar': [['K⁰', 497.6], ['K*⁰', 892]],
    's ubar': [['K⁻', 493.7], ['K*⁻', 892]], 'dbar s': [['K̄⁰', 497.6], ['K̄*⁰', 892]],
    'c ubar': [['D⁰', 1864.8], ['D*⁰', null]], 'cbar u': [['D̄⁰', 1864.8], ['D̄*⁰', null]],
    'c dbar': [['D⁺', null], ['D*⁺', null]], 'cbar d': [['D⁻', null], ['D*⁻', null]],
    'c sbar': [['D_s⁺', null], ['D_s*⁺', null]], 'cbar s': [['D_s⁻', null], ['D_s*⁻', null]],
    'c cbar': [['η_c', 2984], ['J/ψ', 3096.9]],
  };
  var BAR = {   // [1/2⁺, 3/2⁺]
    'u u u': [null, ['Δ⁺⁺', 1232]], 'd u u': [['p', 938.3], ['Δ⁺', 1232]], 'd d u': [['n', 939.6], ['Δ⁰', 1232]], 'd d d': [null, ['Δ⁻', 1232]],
    's u u': [['Σ⁺', 1189.4], ['Σ*⁺', 1385]], 'd s u': [['Λ (·Σ⁰ 1192.6)', 1115.7], ['Σ*⁰', 1385]], 'd d s': [['Σ⁻', 1197.4], ['Σ*⁻', 1385]],
    's s u': [['Ξ⁰', 1314.9], ['Ξ*⁰', 1533]], 'd s s': [['Ξ⁻', 1321.7], ['Ξ*⁻', 1533]], 's s s': [null, ['Ω⁻', 1672.5]],
    'c d u': [['Λ_c⁺', null], ['Σ_c*⁺', null]], 'c u u': [['Σ_c⁺⁺', null], ['Σ_c*⁺⁺', null]], 'c d d': [['Σ_c⁰', null], ['Σ_c*⁰', null]],
    'c s u': [['Ξ_c⁺', null], ['Ξ_c*⁺', null]], 'c d s': [['Ξ_c⁰', null], ['Ξ_c*⁰', null]], 'c s s': [['Ω_c⁰', null], ['Ω_c*⁰', null]],
    'c c u': [['Ξ_cc⁺⁺', null], null], 'c c d': [['Ξ_cc⁺', null], null], 'c c s': [['Ω_cc⁺', null], null], 'c c c': [null, ['Ω_ccc⁺⁺', null]],
  };
  function antiName(n) { return '반입자 ' + n; }
  // 조합 판정
  function build(list) {
    var r = qn(list), out = { qn: r, list: list };
    var n = list.length;
    if (n === 0) { out.kind = 'empty'; return out; }
    if ((r.nq - r.na) % 3 !== 0) {
      out.kind = 'none';
      out.why = '쿼크 수 − 반쿼크 수(' + (r.nq - r.na) + ')가 3의 배수가 아니면 색을 상쇄한 색 단일항을 만들 수 없다 → 관측되지 않음';
      return out;
    }
    if (n === 2) { out.kind = 'meson'; out.JP = ['0⁻', '1⁻']; var k = key(list); out.real = MES[k] || null; }
    else if (n === 3) {
      out.kind = r.nq === 3 ? 'baryon' : 'antibaryon';
      var base = list.map(function (x) { return x[0]; }), kk = key(base), same = base[0] === base[1] && base[1] === base[2];
      out.JP = same ? ['3/2⁺'] : ['1/2⁺', '3/2⁺'];
      out.same = same;
      var rr = BAR[kk] || null;
      if (rr && out.kind === 'antibaryon') rr = rr.map(function (p) { return p ? [antiName(p[0]), p[1]] : null; });
      out.real = rr;
    }
    return out;
  }
  // 반응 점검기 입자 표: Q, B, Le, Lμ, Lτ, S, 질량(MeV), 종류(h 강입자, l 렙톤, g 광자)
  var P = {
    'p': [1, 1, 0, 0, 0, 0, 938.27, 'h'], 'p̄': [-1, -1, 0, 0, 0, 0, 938.27, 'h'], 'n': [0, 1, 0, 0, 0, 0, 939.57, 'h'],
    'π⁺': [1, 0, 0, 0, 0, 0, 139.57, 'h'], 'π⁻': [-1, 0, 0, 0, 0, 0, 139.57, 'h'], 'π⁰': [0, 0, 0, 0, 0, 0, 134.98, 'h'],
    'K⁺': [1, 0, 0, 0, 0, 1, 493.68, 'h'], 'K⁻': [-1, 0, 0, 0, 0, -1, 493.68, 'h'], 'K⁰': [0, 0, 0, 0, 0, 1, 497.61, 'h'],
    'η': [0, 0, 0, 0, 0, 0, 547.9, 'h'], 'Λ': [0, 1, 0, 0, 0, -1, 1115.68, 'h'], 'Σ⁻': [-1, 1, 0, 0, 0, -1, 1197.4, 'h'],
    'Ξ⁰': [0, 1, 0, 0, 0, -2, 1314.9, 'h'], 'Ξ⁻': [-1, 1, 0, 0, 0, -2, 1321.7, 'h'], 'Ω⁻': [-1, 1, 0, 0, 0, -3, 1672.5, 'h'],
    'e⁻': [-1, 0, 1, 0, 0, 0, 0.511, 'l'], 'e⁺': [1, 0, -1, 0, 0, 0, 0.511, 'l'], 'μ⁻': [-1, 0, 0, 1, 0, 0, 105.66, 'l'],
    'ν_e': [0, 0, 1, 0, 0, 0, 0, 'n'], 'ν̄_e': [0, 0, -1, 0, 0, 0, 0, 'n'], 'ν_μ': [0, 0, 0, 1, 0, 0, 0, 'n'], 'ν̄_μ': [0, 0, 0, -1, 0, 0, 0, 'n'],
    'γ': [0, 0, 0, 0, 0, 0, 0, 'g'],
  };
  // 원고의 예제·문제와 겹치지 않는 반응
  var RX = [
    [['K⁻', 'p'], ['Ξ⁻', 'K⁺']], [['Σ⁻'], ['Λ', 'π⁻']], [['Ω⁻'], ['Ξ⁰', 'π⁻']], [['Ξ⁰'], ['p', 'π⁻']],
    [['η'], ['γ', 'γ']], [['p', 'p̄'], ['π⁺', 'π⁻', 'π⁰']], [['K⁺'], ['π⁺', 'π⁺', 'π⁻']], [['ν_e', 'n'], ['e⁻', 'p']],
    [['n'], ['p', 'e⁻', 'ν_e']], [['μ⁻'], ['e⁻', 'γ']], [['p'], ['n', 'e⁺', 'ν_e']], [['Λ'], ['n', 'π⁰']], [['π⁻', 'p'], ['K⁻', 'K⁺', 'n']],
  ];
  var NAMES = ['Q', 'B', 'L_e', 'L_μ', 'L_τ', 'S'];
  function check(ini, fin) {
    function sum(a) { var s = [0, 0, 0, 0, 0, 0, 0]; a.forEach(function (x) { for (var i = 0; i < 6; i++) s[i] += P[x][i]; s[6] += P[x][6]; }); return s; }
    var a = sum(ini), b = sum(fin), r = { a: a, b: b };
    var bad = [];
    for (var i = 0; i < 5; i++) if (a[i] !== b[i]) bad.push(NAMES[i]);
    var dS = b[5] - a[5];
    var hasNu = ini.concat(fin).some(function (x) { return P[x][7] === 'n'; }), hasG = ini.concat(fin).some(function (x) { return P[x][7] === 'g'; });
    var hasL = ini.concat(fin).some(function (x) { return P[x][7] === 'l'; });
    if (ini.length === 1 && a[6] < b[6]) { r.ok = false; r.why = '질량 합이 모입자보다 커서 에너지가 모자란다(운동학 금지)'; r.inter = '—'; return r; }
    if (bad.length) { r.ok = false; r.why = bad.join(', ') + ' 가 보존되지 않는다 → 금지'; r.inter = '—'; return r; }
    if (Math.abs(dS) >= 2) { r.ok = false; r.why = '|ΔS| = ' + Math.abs(dS) + ' — 약한 상호작용도 첫 차수에서 한 번에 1까지만 바꾼다 → 금지'; r.inter = '—'; return r; }
    r.ok = true;
    if (hasNu || dS !== 0) { r.inter = '약한'; r.why = hasNu ? '중성미자가 있다' : '기묘도가 1 바뀐다'; }
    else if (hasG || hasL) { r.inter = '전자기'; r.why = '광자(또는 대전 렙톤)가 있고 맛이 보존된다'; }
    else { r.inter = '강한'; r.why = '강입자만 있고 맛이 보존된다'; }
    if (ini.length === 2) r.thr = b[6];
    return r;
  }
  var HB = { qn: qn, build: build, check: check, RX: RX, P: P };
  if (typeof module !== 'undefined') module.exports = HB;
  if (typeof Sims === 'undefined') return;

  var SYM = { u: 'u', d: 'd', s: 's', c: 'c', ubar: 'ū', dbar: 'd̄', sbar: 's̄', cbar: 'c̄' };
  function frac(n3) { if (n3 % 3 === 0) return String(n3 / 3).replace('-', '−'); return (n3 < 0 ? '−' : '+') + Math.abs(n3) + '/3'; }
  function half(n2) { if (n2 % 2 === 0) return String(n2 / 2).replace('-', '−'); return (n2 < 0 ? '−' : '+') + Math.abs(n2) + '/2'; }
  // 다중항 도표(I₃, Y) 자리
  var MULT = {
    ps: { name: '유사 스칼라 아홉 겹 0⁻', pts: [[-1, 1, 'K⁰'], [1, 1, 'K⁺'], [-2, 0, 'π⁻'], [0, 0, 'π⁰ η η′'], [2, 0, 'π⁺'], [-1, -1, 'K⁻'], [1, -1, 'K̄⁰']] },
    v: { name: '벡터 아홉 겹 1⁻', pts: [[-1, 1, 'K*⁰'], [1, 1, 'K*⁺'], [-2, 0, 'ρ⁻'], [0, 0, 'ρ⁰ ω φ'], [2, 0, 'ρ⁺'], [-1, -1, 'K*⁻'], [1, -1, 'K̄*⁰']] },
    oct: { name: '바리온 여덟 겹 1/2⁺', pts: [[-1, 1, 'n'], [1, 1, 'p'], [-2, 0, 'Σ⁻'], [0, 0, 'Σ⁰ Λ'], [2, 0, 'Σ⁺'], [-1, -1, 'Ξ⁻'], [1, -1, 'Ξ⁰']] },
    dec: { name: '바리온 열 겹 3/2⁺', pts: [[-3, 1, 'Δ⁻'], [-1, 1, 'Δ⁰'], [1, 1, 'Δ⁺'], [3, 1, 'Δ⁺⁺'], [-2, 0, 'Σ*⁻'], [0, 0, 'Σ*⁰'], [2, 0, 'Σ*⁺'], [-1, -1, 'Ξ*⁻'], [1, -1, 'Ξ*⁰'], [0, -2, 'Ω⁻']] },
  };

  Sims.register('mj-quark-hadron-builder', {
    title: '쿼크로 강입자 짓기 — 양자수, 다중항, 색 단일항, 반응 점검기',
    caption: '쿼크·반쿼크 단추를 눌러 최대 셋까지 넣으면 전하 Q, 바리온 수 B, 기묘도 S, 맵시 C, I₃, 초전하 Y = B + S + C 와 겔만–니시지마 관계 Q = I₃ + Y/2 를 바로 셈하고, '
      + '가능한 Jᴾ(메손은 L = 0 의 0⁻·1⁻, 바리온은 1/2⁺·3/2⁺ — 같은 맛 셋이면 3/2⁺ 만)와 그에 해당하는 가장 가벼운 실제 입자를 원고의 질량으로 보인다(원고에 없는 맵시 입자는 이름만). '
      + 'u, d, s 로 만든 입자는 (I₃, Y) 다중항 도표(넓은 화면은 오른쪽, 휴대폰은 아래)에서 자리가 빛난다. 색 단일항이 될 수 없는 조합(qq, qqq̄ 등)은 ‘관측되지 않음’과 그 까닭을 보인다. '
      + '‘반응 점검기’는 몇 가지 반응의 보존량 점검표와 상호작용 판정(약한: 중성미자 또는 |ΔS| = 1, 전자기: 광자, 강한: 강입자만)을 보여 준다. 운동학 외의 선택 규칙(각운동량, C, 아이소스핀)은 따지지 않는다.',
    init: function (api) {
      var T = api.tokens();
      var st = { list: ['u', 'sbar'], jp: 0, mode: 'build', rx: 0 };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.62; }, label: '양자수 표와 다중항 도표' });
      var ctx = cv.ctx;
      var g1 = api.group(), g1b = api.group();
      ['u', 'd', 's', 'c'].forEach(function (q) { api.button(q, function () { addQ(q); }, { parent: g1 }); });
      ['ubar', 'dbar', 'sbar', 'cbar'].forEach(function (q) { api.button(SYM[q], function () { addQ(q); }, { parent: g1 }); });
      api.button('하나 빼기', function () { st.list.pop(); draw(); }, { parent: g1b });
      api.button('비우기', function () { st.list = []; draw(); }, { parent: g1b });
      var bJ = api.button('Jᴾ 바꾸기', function () { st.jp = 1 - st.jp; draw(); }, { parent: g1b });
      var g2 = api.group();
      var bMode = api.button('반응 점검기', function (b) { st.mode = st.mode === 'build' ? 'rx' : 'build'; b.setAttribute('aria-pressed', st.mode === 'rx' ? 'true' : 'false'); vis(); draw(); }, { toggle: true, parent: g2 });
      var g3 = api.group(), bR = [];
      RX.forEach(function (r, i) {
        bR.push(api.button(r[0].join(' ') + ' → ' + r[1].join(' '), function () { st.rx = i; bR.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: i === 0, parent: g3 }));
      });
      function vis() { var b = st.mode === 'build'; g1.style.display = b ? '' : 'none'; g1b.style.display = b ? '' : 'none'; g3.style.display = b ? 'none' : ''; }
      vis();
      var rO = api.readout('조합 '), rK = api.readout('판정 ');
      function addQ(q) { if (st.list.length >= 3) st.list.shift(); st.list.push(q); draw(); }

      function txt(s, x, y, o) {
        o = o || {};
        ctx.font = (o.bold ? '600 ' : '') + (o.size || 13) + 'px ' + T.fontBody;
        ctx.fillStyle = o.color || T.figInk; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(s, x, y);
      }
      function drawBuild(W, H) {
        var out = build(st.list), r = out.qn, narrow = W < 560;
        rO.set(st.list.length ? st.list.map(function (x) { return SYM[x]; }).join(' ') : '(비어 있음)');
        // 쿼크 칸
        var x = 16, y = 24;
        txt('넣은 쿼크:', x, y, { bold: true });
        st.list.forEach(function (q, i) {
          var cx = x + 100 + i * 46;
          ctx.fillStyle = q.length > 1 ? T.figSoftRed : T.figSoftBlue; ctx.strokeStyle = q.length > 1 ? T.figRed : T.figBlue; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(cx, y, 17, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
          txt(SYM[q], cx, y + 1, { align: 'center', size: 16, bold: true });
        });
        if (out.kind === 'empty') { rK.set('—'); txt('위 단추로 쿼크·반쿼크를 넣어 보자(최대 셋).', 16, 70, { color: T.figMuted }); return drawMult(W, H, null); }
        // 양자수 표
        var rows = [['전하 Q', frac(r.q3)], ['바리온 수 B', frac(r.b3)], ['기묘도 S', String(r.S).replace('-', '−')], ['맵시 C', String(r.C).replace('-', '−')],
          ['I₃', half(r.i2)], ['초전하 Y = B + S + C', frac(r.Y3)], ['I₃ + Y/2', frac(r.i2 * 3 / 2 + r.Y3 / 2)]];
        var tx = 16, ty = 60, cw = narrow ? (W - 32) / 2 : 160;
        rows.forEach(function (q, i) {
          var cx = narrow ? tx + (i % 2) * cw : tx, cy = narrow ? ty + Math.floor(i / 2) * 22 : ty + i * 22;
          txt(q[0], cx, cy, { color: T.figMuted }); txt(q[1], cx + (narrow ? cw - 14 : 210), cy, { align: 'right', bold: true });
        });
        var okQ = r.i2 * 3 / 2 + r.Y3 / 2 === r.q3;
        var by = narrow ? ty + 4 * 22 + 6 : ty + 7 * 22 + 4;
        txt(okQ ? '겔만–니시지마 Q = I₃ + Y/2 ✓' : '겔만–니시지마 어긋남', 16, by, { color: okQ ? T.figGreen : T.figRed, bold: true });
        var iy = by + 28, ix = 16, iw = narrow ? W - 32 : W * 0.44;
        if (out.kind === 'none') {
          rK.set('관측되지 않음');
          txt('관측되지 않음', ix, iy, { color: T.figRed, bold: true, size: 15 });
          wrap(out.why, ix, iy + 22, iw, T.figInk);
          return drawMult(W, H, null);
        }
        var kindName = { meson: '메손 (q q̄)', baryon: '바리온 (qqq)', antibaryon: '반바리온 (q̄q̄q̄)' }[out.kind];
        var jp = out.JP[Math.min(st.jp, out.JP.length - 1)];
        txt(kindName + ' — 가능한 Jᴾ: ' + out.JP.join(', '), ix, iy, { bold: true });
        txt('보는 중: ' + jp + ' (‘Jᴾ 바꾸기’)', ix, iy + 22, { color: T.figMuted });
        var real = out.real ? out.real[out.JP.length === 1 ? 1 : st.jp % 2] : null;
        if (out.same) wrap('같은 맛 셋: 색이 반대칭이면 스핀·맛·공간(L = 0)은 대칭이어야 해 스핀 3/2 만 된다.', ix, iy + 44, iw, T.figAmber);
        var ry = iy + (out.same ? 88 : 48);
        if (real) {
          txt('가장 가벼운 실제 입자: ' + real[0], ix, ry, { bold: true, color: T.figBlue, size: 15 });
          txt(real[1] ? '질량 ' + real[1] + ' MeV' : '질량은 이 단원 원고에 없음', ix, ry + 22, { color: T.figInk });
          rK.set(real[0] + ' (' + jp + ')');
        } else {
          txt('이 Jᴾ 로는 해당 입자가 없다', ix, ry, { color: T.figMuted });
          rK.set(jp + ': 해당 없음');
        }
        var hl = null, mk = null, I = r.i2, Y = r.Y3 / 3;
        var hasC = st.list.some(function (q) { return q[0] === 'c'; });   // c c̄ 는 맵시 합이 0 이어도 u, d, s 다중항 밖
        if (hasC) { mk = null; }
        else if (out.kind !== 'antibaryon') {
          if (out.kind === 'meson') mk = st.jp % 2 ? 'v' : 'ps';
          else mk = (out.JP.length === 1 || st.jp % 2) ? 'dec' : 'oct';
          hl = [I, Y];
        } else { mk = 'anti'; }
        drawMult(W, H, mk, hl);
      }
      function wrap(s, x, y, w, col) {
        ctx.font = '13px ' + T.fontBody;
        var words = s.split(' '), line = '', yy = y;
        words.forEach(function (wd) {
          var t = line ? line + ' ' + wd : wd;
          if (ctx.measureText(t).width > w && line) { txt(line, x, yy, { color: col }); line = wd; yy += 18; } else line = t;
        });
        if (line) txt(line, x, yy, { color: col });
      }
      function drawMult(W, H, mk, hl) {
        var narrow = W < 560;
        var x0 = narrow ? 20 : W * 0.52, y0 = narrow ? H * 0.58 : 20, w = narrow ? W - 40 : W * 0.46, h = narrow ? H * 0.4 : H - 40;
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, w, h);
        if (!mk || mk === 'anti') {
          txt(mk === 'anti' ? '반바리온: 다중항은 거울에 비친 꼴(I₃, Y 부호 반대)' : '(I₃, Y) 다중항 도표: u, d, s 로 만든 강입자', x0 + w / 2, y0 + h / 2, { align: 'center', color: T.figMuted });
          if (mk !== 'anti' && st.list.some(function (q) { return q[0] === 'c'; })) txt('맵시 쿼크가 들어가면 u, d, s 다중항 밖이다', x0 + w / 2, y0 + h / 2 + 22, { align: 'center', color: T.figMuted });
          return;
        }
        var M = MULT[mk], cx = x0 + w / 2, cy = y0 + h / 2 + (mk === 'dec' ? -h * 0.1 : 0);
        var ux = Math.min(w / 8.5, 60), uy = Math.min(h / 5.2, 70);
        txt(M.name, x0 + 8, y0 + 14, { bold: true });
        // 축
        ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0 + 10, cy); ctx.lineTo(x0 + w - 10, cy); ctx.moveTo(cx, y0 + 26); ctx.lineTo(cx, y0 + h - 8); ctx.stroke();
        txt('I₃', x0 + w - 12, cy - 10, { align: 'right', color: T.figMuted }); txt('Y', cx + 8, y0 + 32, { color: T.figMuted });
        M.pts.forEach(function (p) {
          var px = cx + p[0] / 2 * ux * 2, py = cy - p[1] * uy;
          var on = hl && Math.abs(p[0] - hl[0]) < 1e-9 && Math.abs(p[1] - hl[1]) < 1e-9;
          ctx.beginPath(); ctx.arc(px, py, on ? 11 : 6, 0, 2 * Math.PI);
          ctx.fillStyle = on ? T.figRed : T.figBlue; ctx.fill();
          if (on) { ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, py, 17, 0, 2 * Math.PI); ctx.stroke(); }
          txt(p[2], px, py - (on ? 28 : 20), { align: 'center', size: 12, color: on ? T.figRed : T.figInk, bold: on });
        });
      }
      function drawRx(W, H) {
        var r = RX[st.rx], c = check(r[0], r[1]), narrow = W < 560;
        rO.set(r[0].join(' ') + ' → ' + r[1].join(' '));
        rK.set(c.ok ? '허용 — ' + c.inter + ' 상호작용' : '금지');
        txt(r[0].join(' ') + '  →  ' + r[1].join(' '), 16, 26, { bold: true, size: 16 });
        var x0 = 16, y0 = 64, cw = narrow ? (W - 32) / 4 : 110;
        ['보존량', '처음', '나중', ''].forEach(function (h, i) { txt(h, x0 + i * cw, y0, { bold: true, color: T.figMuted }); });
        NAMES.forEach(function (n, k) {
          var y = y0 + 26 + k * 24, a = c.a[k], b = c.b[k], same = a === b;
          txt(n, x0, y); txt(String(a).replace('-', '−'), x0 + cw, y); txt(String(b).replace('-', '−'), x0 + 2 * cw, y);
          txt(k === 5 ? (same ? '같음' : 'ΔS = ' + String(b - a).replace('-', '−')) : (same ? '✓' : '✗'), x0 + 3 * cw, y, { color: same ? T.figGreen : (k === 5 ? T.figAmber : T.figRed), bold: true });
        });
        var y = y0 + 26 + 6 * 24 + 6;
        txt('질량 합 (MeV): 처음 ' + c.a[6].toFixed(1) + ', 나중 ' + c.b[6].toFixed(1), x0, y);
        if (c.thr) txt('충돌이면 문턱: √s ≥ ' + c.thr.toFixed(1) + ' MeV', x0, y + 22, { color: T.figMuted });
        var vy = y + 54;
        txt(c.ok ? '허용 — ' + c.inter + ' 상호작용' : '금지', x0, vy, { bold: true, size: 16, color: c.ok ? T.figGreen : T.figRed });
        wrap('까닭: ' + c.why, x0, vy + 24, W - 32, T.figInk);
      }
      function draw() {
        T = api.tokens();
        var W = cv.w, H = cv.h;
        ctx.clearRect(0, 0, W, H); ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, W, H);
        if (st.mode === 'build') drawBuild(W, H); else drawRx(W, H);
      }
      api.onResize(draw);
      api.onTheme && api.onTheme(draw);
      draw();
    },
  });
})();
