/* 미생물학 4 ③ 발효 수지 맞추기 실험대: 기질(포도당·글리세롤·젖산)에서 나온 피루브산을 젖산·에탄올·아세트산·뷰테인다이올·석신산 길로 나누고
   NADH 를 수소화 효소로 H₂ 에 버리는 양을 정하면, 생성물 표(기질 100 mmol 당), 탄소·전자 회수율, NADH 생성·소비 장부, 기질 1 당 ATP 를 계산한다.
   수소 분압을 바꾸면 NADH + H⁺ → NAD⁺ + H₂ 의 ΔG′ = 18.1 + RT ln(p/1 bar) ([NAD⁺] = [NADH]) 가 바뀌고 양수이면 H₂ 출구가 잠긴다.
   과제 모드: 생성물 하나를 재지 못한 실측 수지에서 회수율로 빠진 생성물과 그 양을 찾는다. */
Sims.register('mj-fermentation-balance-bench', {
  title: '발효 수지 맞추기 실험대 — 탄소·전자 회수율과 NADH 장부',
  caption: '기질을 고르고 피루브산이 갈 길의 몫(젖산·에탄올·아세트산·뷰테인다이올·석신산)과 NADH 를 수소화 효소로 H₂ 에 버리는 양을 정해 보자. 전자 회수율(가용 전자 e = 4a + b − 2c − 3d − z)이 100 % 에서 벗어나면 NADH 가 남거나(100 % 아래) 모자라는(위) 것이므로 그 발효는 일어날 수 없다. 아세트산 몫을 늘리면 ATP 는 늘지만 NADH 를 받아 줄 곳이 줄어든다 — 수소 분압을 낮춰 H₂ 출구를 열어 보자(25 °C, [NAD⁺] = [NADH] 에서 약 67 Pa 아래). 과제 모드에서는 생성물 하나를 재지 못한 실측 수지가 주어진다: 후보와 양을 바꾸며 두 회수율이 같은 크기로 모자라게(세포 물질 몫) 맞춰 보자. 가정: 포도당은 EMP(피루브산 2, NADH 2, ATP 2), 글리세롤은 피루브산 1, NADH 2, ATP 1, 젖산은 피루브산 1, NADH 1. 에탄올·아세트산 길의 피루브산 → 아세틸-CoA 단계 전자는 포름산(FHL) 또는 페레독신을 거쳐 H₂ + CO₂ 로 나간다고 보았다(이 낮은 전위의 H₂ 는 잠그지 않는다). 석신산은 PEP 카복실화로 CO₂ 를 하나 받고 피루브산 키네이스의 ATP 하나를 잃는다. 세포 물질로 가는 몫은 자유 실험에서 무시했다.',
  init: function (api) {
    var RT = 8.314e-3 * 298.15;
    var SUB = {
      glc: { name: '포도당', C: 6, e: 24, pyr: 2, nadh: 2, atp: 2 },
      gly: { name: '글리세롤', C: 3, e: 14, pyr: 1, nadh: 2, atp: 1 },
      lac: { name: '젖산', C: 3, e: 12, pyr: 1, nadh: 1, atp: 0 },
    };
    // 피루브산 1 당 길: NADH 소비, ATP, 생성물(분자 수)
    var ROUTES = [
      { key: 'lac', name: '젖산', nadh: 1, atp: 0, prod: { '젖산': 1 } },
      { key: 'eth', name: '에탄올', nadh: 2, atp: 0, prod: { '에탄올': 1, 'H₂': 1, 'CO₂': 1 } },
      { key: 'ace', name: '아세트산', nadh: 0, atp: 1, prod: { '아세트산': 1, 'H₂': 1, 'CO₂': 1 } },
      { key: 'bdo', name: '뷰테인다이올', nadh: 0.5, atp: 0, prod: { '뷰테인다이올': 0.5, 'CO₂': 1 } },
      { key: 'suc', name: '석신산', nadh: 2, atp: -1, prod: { '석신산': 1, 'CO₂': -1 } },
    ];
    var MOL = { '젖산': [3, 12], '에탄올': [2, 12], '아세트산': [2, 8], '뷰테인다이올': [4, 22], '석신산': [4, 14], 'H₂': [0, 2], 'CO₂': [1, 0],
      '뷰티르산': [4, 20], '글리세롤': [3, 14], '포름산': [1, 2] };
    var PLIST = ['젖산', '에탄올', '아세트산', '뷰테인다이올', '석신산', 'H₂', 'CO₂'];
    var TASKS = {
      A: { name: '과제 A — 클로스트리듐의 포도당 발효', sub: 'glc', data: { '뷰티르산': 76, '아세트산': 42, 'CO₂': 190 }, note: '한 가지 기체를 재지 못했다.' },
      B: { name: '과제 B — 효모의 포도당 발효', sub: 'glc', data: { '에탄올': 180, '글리세롤': 8, '석신산': 1 }, note: '한 가지 생성물을 재지 못했다.' },
    };
    var CAND = ['H₂', 'CO₂', '에탄올', '포름산'];
    var st = { sub: 'glc', w: [40, 25, 20, 0, 5], h: 0.2, p: 1e4, mode: 'free', task: 'A', cand: 'H₂', amt: 0 };

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.6 : 0.56; }, label: '발효 생성물 막대, 탄소·전자 회수율, NADH 장부' });
    var ctx = cv.ctx;
    var rR = api.readout('');
    var rN = api.readout('');
    var rA = api.readout('');

    function dGh(p) { return 18.1 + RT * Math.log(p / 1e5); }
    function calc() {
      var S = SUB[st.sub], out = { prod: {}, subName: S.name };
      PLIST.forEach(function (k) { out.prod[k] = 0; });
      if (st.mode !== 'free') {
        var T = TASKS[st.task]; S = SUB[T.sub];
        var pr = {}; Object.keys(T.data).forEach(function (k) { pr[k] = T.data[k]; });
        if (st.amt > 0) pr[st.cand] = (pr[st.cand] || 0) + st.amt;
        var c = 0, e = 0; Object.keys(pr).forEach(function (k) { c += pr[k] * MOL[k][0]; e += pr[k] * MOL[k][1]; });
        return { task: true, prod: pr, C: c / (100 * S.C), E: e / (100 * S.e), subName: S.name };
      }
      var sw = st.w.reduce(function (a, b) { return a + b; }, 0);
      var hOpen = dGh(st.p) < 0;
      var hEff = hOpen ? st.h : 0;
      var cons = 0, atp = S.atp, npyr = S.pyr;
      ROUTES.forEach(function (R, i) {
        var f = sw > 0 ? st.w[i] / sw : 0;
        cons += npyr * f * R.nadh; atp += npyr * f * R.atp;
        Object.keys(R.prod).forEach(function (k) { out.prod[k] += 100 * npyr * f * R.prod[k]; });
      });
      cons += hEff; out.prod['H₂'] += 100 * hEff;
      var c = 0, e = 0; PLIST.forEach(function (k) { c += out.prod[k] * MOL[k][0]; e += out.prod[k] * MOL[k][1]; });
      out.C = sw > 0 ? c / (100 * S.C) : 0; out.E = sw > 0 ? e / (100 * S.e) : 0;
      out.made = S.nadh; out.used = sw > 0 ? cons : hEff; out.atp = sw > 0 ? atp : 0; out.hOpen = hOpen; out.dG = dGh(st.p); out.sw = sw;
      return out;
    }

    function fmt(v, d) { return v.toFixed(d).replace('-', '−'); }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, o = calc();
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560;
      var P1, P2, P3;
      if (narrow) {
        P1 = { x: 12, y: 24, w: w - 24, h: h * 0.42 - 40 };
        P2 = { x: 12, y: h * 0.42 + 34, w: w - 24, h: h * 0.18 };
        P3 = { x: 12, y: h * 0.66 + 20, w: w - 24, h: h * 0.34 - 30 };
      } else {
        P1 = { x: 14, y: 26, w: w * 0.46 - 20, h: h - 44 };
        P2 = { x: w * 0.47 + 6, y: 26, w: w * 0.53 - 20, h: (h - 44) * 0.42 };
        P3 = { x: w * 0.47 + 6, y: 26 + (h - 44) * 0.42 + 26, w: w * 0.53 - 20, h: (h - 44) * 0.58 - 26 };
      }
      ctx.font = '12px ' + T.fontBody; ctx.textBaseline = 'alphabetic';
      // ── 생성물 막대 ──
      var keys = o.task ? Object.keys(o.prod) : PLIST;
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = 'bold 12px ' + T.fontBody;
      ctx.fillText((o.task ? '실측 생성물' : '생성물') + ' (' + o.subName + ' 100 mmol 당, mmol)', P1.x, P1.y - 8);
      var vmax = 50; keys.forEach(function (k) { vmax = Math.max(vmax, Math.abs(o.prod[k])); });
      vmax = Math.ceil(vmax / 50) * 50;
      var lab = narrow ? 78 : 86, bw = P1.w - lab - 44, rowH = Math.min(30, P1.h / Math.max(keys.length, 6));
      var zeroX = P1.x + lab + (vmax > 0 ? bw * 0 : 0);
      keys.forEach(function (k, i) {
        var y = P1.y + 6 + i * rowH, v = o.prod[k];
        var guess = o.task && k === st.cand && st.amt > 0;
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText(k, P1.x + lab - 6, y + rowH * 0.62);
        var L = Math.abs(v) / vmax * bw;
        ctx.fillStyle = guess ? T.figSoftRed : (k === 'H₂' ? T.figSoftGreen : k === 'CO₂' ? T.figPanel : T.figSoftBlue);
        ctx.strokeStyle = guess ? T.figRed : (k === 'H₂' ? T.figGreen : k === 'CO₂' ? T.figMuted : T.figBlue);
        ctx.lineWidth = 1.2;
        if (L > 0.5) { ctx.fillRect(zeroX, y + 3, L, rowH - 8); ctx.strokeRect(zeroX, y + 3, L, rowH - 8); }
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
        ctx.fillText(fmt(v, 0) + (v < 0 ? ' (소비)' : ''), zeroX + L + 4, y + rowH * 0.62);
      });
      if (o.task) {
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(TASKS[st.task].note + ' 빨간 막대 = 내가 보탠 추정', P1.x, P1.y + 6 + keys.length * rowH + 16);
      } else {
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('CO₂ 는 알짜(석신산 길이 받아들인 몫을 뺌)', P1.x, P1.y + 6 + keys.length * rowH + 16);
      }
      // ── 회수율 ──
      ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('회수율 (목표 100 %)', P2.x, P2.y - 8);
      var rmax = 1.3, bx = P2.x + 70, bww = P2.w - 120;
      [['탄소', o.C], ['전자', o.E]].forEach(function (r, i) {
        var y = P2.y + 8 + i * (P2.h / 2), bh = Math.min(22, P2.h / 2 - 10);
        var ok = o.task ? Math.abs(o.C - o.E) < 0.01 && o.C > 0.9 && o.C <= 1.0 : i === 0 ? Math.abs(r[1] - 1) <= 0.005 : Math.abs(o.made - o.used) < 0.02;
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText(r[0], bx - 8, y + bh * 0.72);
        ctx.strokeStyle = T.figLine; ctx.strokeRect(bx, y, bww, bh);
        ctx.fillStyle = ok ? T.figSoftGreen : T.figSoftRed; ctx.strokeStyle = ok ? T.figGreen : T.figRed;
        var L = Math.min(r[1], rmax) / rmax * bww;
        ctx.fillRect(bx, y, L, bh); ctx.lineWidth = 1.4; ctx.strokeRect(bx, y, L, bh);
        ctx.fillStyle = ok ? T.figGreen : T.figRed; ctx.textAlign = 'left'; ctx.font = 'bold 12px ' + T.fontBody;
        ctx.fillText(fmt(r[1] * 100, 1) + ' %', bx + bww + 6, y + bh * 0.72);
      });
      var x100 = bx + bww / rmax;
      ctx.strokeStyle = T.figInk; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x100, P2.y + 2); ctx.lineTo(x100, P2.y + P2.h); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('100 %', x100, P2.y + P2.h + 12);
      // ── NADH 장부 / 과제 안내 ──
      ctx.fillStyle = T.figInk; ctx.font = 'bold 12px ' + T.fontBody; ctx.textAlign = 'left';
      if (o.task) {
        ctx.fillText('과제: 빠진 생성물 찾기', P3.x, P3.y - 8);
        var lines = ['1. 실측값만으로 두 회수율을 본다.', '2. 탄소만 모자라면 CO₂, 전자만 모자라면', '   탄소 없는 환원된 생성물(H₂)을 의심한다.', '3. 후보를 고르고 양을 늘려 두 회수율이', '   같은 크기(수 %)로 모자라게 맞춘다.', '   (모자란 몫 = 세포 물질로 간 기질)'];
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk;
        lines.forEach(function (s, i) { ctx.fillText(s, P3.x, P3.y + 12 + i * 17); });
        var gap = Math.abs(o.C - o.E);
        ctx.font = 'bold 12px ' + T.fontBody;
        var good = gap < 0.01 && o.C > 0.9 && o.C <= 1.0;
        ctx.fillStyle = good ? T.figGreen : T.figMuted;
        ctx.fillText(good ? '두 회수율이 맞아떨어진다 (차이 ' + fmt(gap * 100, 1) + ' %p)' : '두 회수율의 차이 ' + fmt(gap * 100, 1) + ' %p', P3.x, P3.y + 12 + lines.length * 17 + 6);
        return;
      }
      ctx.fillText('NADH 장부 (기질 1 분자 당)', P3.x, P3.y - 8);
      var nmax = 4, nb = P3.x + 70, nw = P3.w - 120, bh2 = 18;
      [['생성', o.made, T.figGreen, T.figSoftGreen], ['소비', o.used, T.figBlue, T.figSoftBlue]].forEach(function (r, i) {
        var y = P3.y + 4 + i * 26;
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right';
        ctx.fillText(r[0], nb - 8, y + 14);
        ctx.fillStyle = r[3]; ctx.strokeStyle = r[2]; ctx.lineWidth = 1.3;
        var L = Math.min(r[1], nmax) / nmax * nw;
        ctx.fillRect(nb, y, L, bh2); ctx.strokeRect(nb, y, L, bh2);
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
        ctx.fillText(fmt(r[1], 2), nb + L + 6, y + 14);
      });
      var bal = o.made - o.used, yb = P3.y + 70;
      ctx.font = 'bold 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = Math.abs(bal) < 0.02 ? T.figGreen : T.figRed;
      ctx.fillText(Math.abs(bal) < 0.02 ? 'NADH 균형이 맞는다' : (bal > 0 ? 'NADH ' + fmt(bal, 2) + ' 남음 → 이 발효는 멈춘다' : 'NADH ' + fmt(-bal, 2) + ' 모자람 → 불가능'), P3.x, yb);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('ATP: 기질 1 당 ' + fmt(o.atp, 2), P3.x, yb + 20);
      ctx.fillStyle = o.hOpen ? T.figGreen : T.figRed;
      ctx.fillText('NADH → H₂: ΔG′ = ' + fmt(o.dG, 1) + ' kJ/mol  ' + (o.hOpen ? '(H₂ 출구 열림)' : '(양수 → H₂ 출구 잠김)'), P3.x, yb + 40);
      if (!o.hOpen && st.h > 0) { ctx.fillStyle = T.figMuted; ctx.fillText('슬라이더의 NADH → H₂ 는 지금 쓰이지 않는다', P3.x, yb + 58); }
    }
    function readouts() {
      var o = calc();
      rR.set('회수율: 탄소 ' + fmt(o.C * 100, 1) + ' %, 전자 ' + fmt(o.E * 100, 1) + ' %');
      if (o.task) { rN.set(TASKS[st.task].name); rA.set('추정: ' + st.cand + ' ' + st.amt.toFixed(0) + ' mmol'); return; }
      rN.set('NADH 생성 ' + fmt(o.made, 2) + ', 소비 ' + fmt(o.used, 2) + ' (기질 1 당)');
      rA.set('ATP ' + fmt(o.atp, 2) + ' /기질, p(H₂) ' + pfmt(st.p));
    }
    function pfmt(p) { return p >= 100 ? Math.round(p).toLocaleString('en-US') + ' Pa' : p >= 1 ? p.toFixed(1) + ' Pa' : p.toFixed(2) + ' Pa'; }
    function update() { draw(); readouts(); }
    api.onResize(draw); api.onTheme(draw);

    // ── 조작 ──
    var gMode = api.group();
    var modeBtns = {};
    function setMode(m, t) {
      st.mode = m;
      if (t && t !== st.task) { st.task = t; sAmt.set(0); candBtns[CAND[0]].click(); }
      Object.keys(modeBtns).forEach(function (k) { modeBtns[k].setAttribute('aria-pressed', k === (m === 'free' ? 'free' : t) ? 'true' : 'false'); });
      gFree.style.display = m === 'free' ? '' : 'none'; gFree2.style.display = m === 'free' ? '' : 'none';
      gTask.style.display = m === 'free' ? 'none' : '';
      update();
    }
    modeBtns.free = api.button('자유 실험', function () { setMode('free'); }, { parent: gMode, toggle: true, pressed: true });
    modeBtns.A = api.button('과제 A', function () { setMode('task', 'A'); }, { parent: gMode, toggle: true });
    modeBtns.B = api.button('과제 B', function () { setMode('task', 'B'); }, { parent: gMode, toggle: true });

    var gFree = api.group();
    var subBtns = {};
    ['glc', 'gly', 'lac'].forEach(function (k) {
      subBtns[k] = api.button(SUB[k].name, function () {
        st.sub = k; Object.keys(subBtns).forEach(function (j) { subBtns[j].setAttribute('aria-pressed', j === k ? 'true' : 'false'); }); update();
      }, { parent: gFree, toggle: true, pressed: k === st.sub });
    });
    var gFree2 = api.group();
    var sl = ROUTES.map(function (R, i) {
      return api.slider({ parent: gFree2, id: 'mj-fermentation-balance-bench-' + R.key, label: R.name + ' 몫', min: 0, max: 100, step: 1, value: st.w[i],
        format: function (v) { var s = st.w.reduce(function (a, b) { return a + b; }, 0) - st.w[i] + v; return (s > 0 ? (100 * v / s).toFixed(0) : '0') + ' %'; },
        onInput: function (v) { st.w[i] = v; refreshFmt(); update(); } });
    });
    function refreshFmt() { sl.forEach(function (s, j) { var out = s.input.parentNode.querySelector('output'); var sum = st.w.reduce(function (a, b) { return a + b; }, 0); out.textContent = (sum > 0 ? (100 * st.w[j] / sum).toFixed(0) : '0') + ' %'; }); }
    var sH = api.slider({ parent: gFree2, id: 'mj-fermentation-balance-bench-h2', label: 'NADH → H₂ (기질 1 당)', min: 0, max: 2, step: 0.01, value: st.h,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.h = v; update(); } });
    var sP = api.slider({ parent: gFree2, id: 'mj-fermentation-balance-bench-ph2', label: '수소 분압 p(H₂)', min: 0, max: 5, step: 0.01, value: Math.log10(st.p),
      format: function (v) { return pfmt(Math.pow(10, v)); }, onInput: function (v) { st.p = Math.pow(10, v); update(); } });
    api.button('동형 젖산 발효로', function () { st.sub = 'glc'; setW([100, 0, 0, 0, 0]); sH.set(0); subBtns.glc.click(); }, { parent: gFree2 });
    function setW(a) { a.forEach(function (v, i) { st.w[i] = v; sl[i].input.value = v; }); refreshFmt(); update(); }

    var gTask = api.group();
    var candBtns = {};
    CAND.forEach(function (k) {
      candBtns[k] = api.button('빠진 것: ' + k, function () {
        st.cand = k; Object.keys(candBtns).forEach(function (j) { candBtns[j].setAttribute('aria-pressed', j === k ? 'true' : 'false'); }); update();
      }, { parent: gTask, toggle: true, pressed: k === st.cand });
    });
    var sAmt = api.slider({ parent: gTask, id: 'mj-fermentation-balance-bench-amt', label: '추정한 양 (mmol)', min: 0, max: 300, step: 1, value: 0,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.amt = v; update(); } });
    gTask.style.display = 'none';
    update();
  },
});
