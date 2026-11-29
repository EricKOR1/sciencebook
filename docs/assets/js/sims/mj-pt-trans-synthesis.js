/* 무기화학 9 배위 화합물의 반응과 메커니즘: 트랜스 효과로 백금(Ⅱ) 이성질체를 골라 만들기 */
Sims.register('mj-pt-trans-synthesis', {
  title: '트랜스 효과로 백금(Ⅱ) 이성질체 합성하기',
  caption: '출발 착물을 고른 뒤 넣을 리간드를 차례로 눌러 보자. 단계마다 위 그림(위에서 본 평면 사각형, 자리 1 위·2 오른쪽·3 아래·4 왼쪽)에 바뀌는 자리(빨간 고리)와 그 자리를 활성화한 맞은편 리간드를 잇는 축(주황)이 나타나고, 아래 3D 모형은 그 단계의 회합 메커니즘 삼각쌍뿔 중간체를 보여 준다(적도면에 들어오는 리간드·떠나는 리간드·트랜스 리간드, 축에 시스 리간드 둘). ' +
    '바뀔 자리는 원고의 두 규칙으로 정한다: 맞은편 리간드의 트랜스 효과(PR₃ > tu > NO₂⁻ > Cl⁻ > py ≈ NH₃)가 클수록, 그리고 떠나는 리간드가 잘 떠날수록(Cl⁻ > NO₂⁻ > tu > N 주개) 먼저 바뀐다. 자리마다 ‘점수 = 트랜스 효과 점수 + 2.5 × 이탈 능력 점수’를 매겨 가장 큰 자리를 바꾸는데, 이 점수와 가중치 2.5는 두 경험 규칙(특히 ‘Cl⁻이 N 주개보다 먼저 떠난다’)을 흉내 내도록 고른 단순 모형의 수이다. 점수가 같은데 서로 다른 생성물이 되면 혼합물로 표시한다. 회합 치환은 입체 보존이므로 들어온 리간드는 떠난 리간드의 자리에 남는다. ' +
    '‘퀴즈’를 누르면 목표 이성질체가 나오고, 순서를 골라 맞히면 된다. 점수는 경향을 나타낼 뿐 실제 속도 상수가 아니며, 활성화되지 않은 자리(맞은편이 N 주개인 N 주개)가 바뀌는 단계는 실제로는 매우 느리다.',
  init: function (api) {
    var TE = { Cl: 4, NH3: 3, NO2: 6, py: 3, PR3: 9, tu: 7 };
    var LG = { Cl: 2.0, NH3: 0, NO2: 1.0, py: 0, PR3: -1.0, tu: 0.3 };
    var W = 2.5, TOL = 0.25, TR = { 1: 3, 3: 1, 2: 4, 4: 2 };
    var LAB = { Cl: 'Cl', NH3: 'NH₃', NO2: 'NO₂', py: 'py', PR3: 'PR₃', tu: 'tu' };
    var ION = { Cl: '⁻', NO2: '⁻' };
    var COLK = { Cl: 'figGreen', NH3: 'figBlue', NO2: 'figAmber', py: 'figViolet', PR3: 'figTeal', tu: 'figAccent' };
    var ORDER = ['Cl', 'NH3', 'NO2', 'py', 'PR3', 'tu'];
    var START = { a: { 1: 'Cl', 2: 'Cl', 3: 'Cl', 4: 'Cl' }, b: { 1: 'NH3', 2: 'NH3', 3: 'NH3', 4: 'NH3' } };
    var st = { start: 'a', states: [clone(START.a)], seq: [], last: null, quiz: null, msg: '' };
    var QUIZ = [
      { name: 'cis-[PtCl₂(NH₃)₂] (시스플라틴)', start: 'a', test: function (c) { return iso(c) === 'cis-[PtCl₂(NH₃)₂]'; } },
      { name: 'trans-[PtCl₂(NH₃)₂] (트랜스플라틴)', start: 'b', test: function (c) { return iso(c) === 'trans-[PtCl₂(NH₃)₂]'; } },
      { name: 'cis-[PtCl₂(NH₃)(NO₂)]⁻', start: 'a', test: function (c) { return iso(c) === 'cis-[PtCl₂(NH₃)(NO₂)]⁻'; } },
      { name: 'trans-[PtCl₂(NH₃)(NO₂)]⁻', start: 'a', test: function (c) { return iso(c) === 'trans-[PtCl₂(NH₃)(NO₂)]⁻'; } },
      { name: '[PtCl(NH₃)(NO₂)(py)]: py가 NO₂의 트랜스', start: 'a', test: function (c) { return isFour(c) && opp(c, 'py') === 'NO2' && opp(c, 'Cl') === 'NH3'; } },
      { name: '[PtCl(NH₃)(NO₂)(py)]: py가 Cl의 트랜스', start: 'a', test: function (c) { return isFour(c) && opp(c, 'py') === 'Cl' && opp(c, 'NO2') === 'NH3'; } },
    ];
    function clone(c) { return { 1: c[1], 2: c[2], 3: c[3], 4: c[4] }; }
    function canon(c) {
      var s = [c[1], c[2], c[3], c[4]], best = null;
      for (var k = 0; k < 4; k++) { var r = s.slice(k).concat(s.slice(0, k)); [r, r.slice().reverse()].forEach(function (x) { var j = x.join(','); if (best === null || j < best) best = j; }); }
      return best;
    }
    function opp(c, a) { for (var s = 1; s <= 4; s++) if (c[s] === a) return c[TR[s]]; return null; }
    function isFour(c) { var u = {}; [1, 2, 3, 4].forEach(function (s) { u[c[s]] = 1; }); return Object.keys(u).length === 4 && u.Cl && u.NH3 && u.NO2 && u.py; }
    function counts(c) { var n = {}; [1, 2, 3, 4].forEach(function (s) { n[c[s]] = (n[c[s]] || 0) + 1; }); return n; }
    function formula(c) {
      var n = counts(c), s = 'Pt', q = 2, sub = ['', '', '₂', '₃', '₄'];
      ORDER.forEach(function (k) { if (n[k]) { s += (k === 'Cl' ? 'Cl' : '(' + LAB[k] + ')') + sub[n[k]]; if (ION[k]) q -= n[k]; } });
      return '[' + s + ']' + ({ 2: '²⁺', 1: '⁺', 0: '', '-1': '⁻', '-2': '²⁻' })[q];
    }
    function iso(c) {
      var n = counts(c), keys = Object.keys(n), f = formula(c);
      if (keys.length === 1 || keys.some(function (k) { return n[k] === 3; })) return f;
      var pair = keys.filter(function (k) { return n[k] === 2; });
      if (pair.length) { var k = pair[0], ss = [1, 2, 3, 4].filter(function (s) { return c[s] === k; }); return (TR[ss[0]] === ss[1] ? 'trans-' : 'cis-') + f; }
      var a = c[1], b = c[3], d = c[2], e = c[4];
      return f + ' (' + LAB[a] + '–Pt–' + LAB[b] + ', ' + LAB[d] + '–Pt–' + LAB[e] + ')';
    }
    function step(c, Y) {
      var sc = {}, best = -1e9;
      [1, 2, 3, 4].forEach(function (s) { if (c[s] === Y) return; sc[s] = TE[c[TR[s]]] + W * LG[c[s]]; if (sc[s] > best) best = sc[s]; });
      var prods = [], seen = {};
      Object.keys(sc).forEach(function (s) {
        if (sc[s] < best - TOL) return;
        var n = clone(c); n[s] = Y; var k = canon(n);
        if (!seen[k]) { seen[k] = 1; prods.push({ c: n, site: +s, from: c, Y: Y, score: sc }); }
      });
      return prods;
    }

    // ── 2D 캔버스: 이전 → 이후
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.08 : 0.36; }, label: '평면 사각 백금 착물의 위에서 본 그림과 치환되는 자리' });
    var ctx = cv.ctx;
    var rS = api.readout('지금: '), rW = api.readout('바뀐 자리의 근거: ');
    var g1 = api.group();
    api.button('[PtCl₄]²⁻에서 시작', function () { reset('a'); }, { parent: g1 });
    api.button('[Pt(NH₃)₄]²⁺에서 시작', function () { reset('b'); }, { parent: g1 });
    var g2 = api.group();
    ORDER.forEach(function (k) { api.button('+' + LAB[k] + (ION[k] || ''), function () { add(k); }, { parent: g2, primary: true }); });
    var g3 = api.group();
    api.button('한 단계 되돌리기', undo, { parent: g3 });
    api.button('퀴즈', function () { var q = QUIZ[Math.floor(Math.random() * QUIZ.length)]; if (st.quiz === q) q = QUIZ[(QUIZ.indexOf(q) + 1) % QUIZ.length]; st.quiz = q; reset(q.start, true); }, { parent: g3 });
    var hist = [];

    function reset(s, keepQuiz) { st.start = s; st.states = [clone(START[s])]; st.seq = []; st.last = null; hist = []; if (!keepQuiz) st.quiz = null; st.msg = ''; refresh(); }
    function add(Y) {
      if (st.seq.length >= 6) { st.msg = '여섯 단계까지만 넣을 수 있다.'; refresh(); return; }
      hist.push({ states: st.states, seq: st.seq.slice(), last: st.last });
      var out = [], last = [];
      st.states.forEach(function (c) { var p = step(c, Y); if (!p.length) out.push(c); p.forEach(function (x) { out.push(x.c); last.push(x); }); });
      var u = {}, uniq = []; out.forEach(function (c) { var k = canon(c); if (!u[k]) { u[k] = 1; uniq.push(c); } });
      st.states = uniq; st.seq.push(Y); st.last = last.length ? last : null;
      st.msg = last.length ? '' : '바꿀 자리가 없다(같은 리간드뿐).';
      refresh();
    }
    function undo() { var h = hist.pop(); if (!h) return; st.states = h.states; st.seq = h.seq; st.last = h.last; st.msg = ''; refresh(); }

    function drawSq(T, cx, cy, R, c, hl, ax, small) {
      if (ax) {
        var a1 = ang(ax[0]), a2 = ang(ax[1]);
        ctx.strokeStyle = T.figAmber; ctx.globalAlpha = 0.5; ctx.lineWidth = 8; ctx.beginPath();
        ctx.moveTo(cx + R * Math.cos(a1), cy - R * Math.sin(a1)); ctx.lineTo(cx + R * Math.cos(a2), cy - R * Math.sin(a2)); ctx.stroke(); ctx.globalAlpha = 1;
      }
      [1, 2, 3, 4].forEach(function (s) {
        var a = ang(s); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.2; ctx.beginPath();
        ctx.moveTo(cx + 12 * Math.cos(a), cy - 12 * Math.sin(a)); ctx.lineTo(cx + (R - 13) * Math.cos(a), cy - (R - 13) * Math.sin(a)); ctx.stroke();
      });
      ctx.fillStyle = T.figLine; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(cx, cy, 12, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.font = '600 11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Pt', cx, cy + 0.5);
      [1, 2, 3, 4].forEach(function (s) {
        var a = ang(s), x = cx + R * Math.cos(a), y = cy - R * Math.sin(a), lab = LAB[c[s]], col = T[COLK[c[s]]];
        ctx.font = '600 12px ' + T.fontBody; var wd = Math.max(26, ctx.measureText(lab).width + 12);
        ctx.fillStyle = T.figPanel; ctx.strokeStyle = col; ctx.lineWidth = 1.6; rr(x - wd / 2, y - 11, wd, 22, 11); ctx.fill(); ctx.stroke();
        ctx.fillStyle = col; ctx.fillText(lab, x, y + 0.5);
        if (hl === s) { ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.6; rr(x - wd / 2 - 4, y - 15, wd + 8, 30, 15); ctx.stroke(); }
        if (!small) { var b = a - 0.5; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.fillText(String(s), cx + (R - 22) * Math.cos(b), cy - (R - 22) * Math.sin(b)); }
      });
      ctx.textBaseline = 'alphabetic';
    }
    function ang(s) { return { 1: Math.PI / 2, 2: 0, 3: -Math.PI / 2, 4: Math.PI }[s]; }
    function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

    function draw2d() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var R = narrow ? 40 : 44;
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      var seqTxt = (st.start === 'a' ? '[PtCl₄]²⁻' : '[Pt(NH₃)₄]²⁺') + st.seq.map(function (k) { return ' → +' + LAB[k] + (ION[k] || ''); }).join('');
      ctx.fillText('순서: ' + seqTxt, 8, 16);
      if (st.quiz) { ctx.fillStyle = T.figViolet; ctx.font = '600 12px ' + T.fontBody; ctx.fillText('목표: ' + st.quiz.name, 8, 34); }
      var L = st.last, cyA = narrow ? h * 0.33 : h * 0.56, cyB = narrow ? h * 0.76 : h * 0.56;
      if (L && L.length) {
        var p = L[0];
        var xa = narrow ? w * 0.5 : w * 0.2;
        drawSq(T, xa, cyA, R, p.from, p.site, [p.site, TR[p.site]]);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(formula(p.from) + ' + ' + LAB[p.Y] + (ION[p.Y] || ''), xa, cyA + R + 26);
        var xb0 = narrow ? w * 0.5 : w * 0.58;
        // 화살표
        ctx.strokeStyle = T.figInk; ctx.fillStyle = T.figInk; ctx.lineWidth = 1.8;
        if (narrow) { ctx.beginPath(); ctx.moveTo(w / 2, cyA + R + 36); ctx.lineTo(w / 2, cyB - R - 22); ctx.stroke(); tri(w / 2, cyB - R - 16, Math.PI / 2); }
        else { ctx.beginPath(); ctx.moveTo(xa + R + 30, cyA); ctx.lineTo(xb0 - R - 46 - (L.length > 1 ? w * 0.08 : 0), cyA); ctx.stroke(); tri(xb0 - R - 40 - (L.length > 1 ? w * 0.08 : 0), cyA, 0); }
        var n = L.length, gap = narrow ? w / (n + 1) : (w - xb0 + w * 0.2) / (n + 1);
        L.forEach(function (q, i) {
          var x = narrow ? gap * (i + 1) : (n === 1 ? xb0 : (xb0 - w * 0.15) + gap * (i + 1));
          drawSq(T, x, cyB, n > 1 ? R * 0.85 : R, q.c, q.site, null, n > 1);
          ctx.fillStyle = T.figInk; ctx.font = (n > 1 ? '11px ' : '12px ') + T.fontBody; ctx.textAlign = 'center';
          var nm = iso(q.c), parts = nm.split(' (');
          if (n > 1 && parts[1]) { var ax2 = parts[1].replace(')', '').split(', '); ctx.fillText(ax2[0], x, cyB + R + 20); ctx.fillText(ax2[1], x, cyB + R + 35); }
          else { ctx.fillText(parts[0], x, cyB + R + 22); if (parts[1]) ctx.fillText('(' + parts[1], x, cyB + R + 37); }
        });
        if (n > 1) { ctx.fillStyle = T.figRed; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center'; if (narrow) { ctx.textAlign = 'left'; ctx.fillText('혼합물: 점수가 같은 두 자리', 8, st.quiz ? 52 : 34); } else ctx.fillText('혼합물: 점수가 같은 두 자리', xb0 + w * 0.05, cyB - R - 12); }
      } else {
        var c = st.states[0];
        drawSq(T, w / 2, narrow ? h * 0.5 : h * 0.56, R, c, null, null);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText(st.states.length > 1 ? '혼합물' : iso(c), w / 2, (narrow ? h * 0.5 : h * 0.56) + R + 26);
        ctx.fillStyle = T.figMuted; ctx.fillText(st.msg || '아래 단추로 넣을 리간드를 고르자', w / 2, h - 10);
      }
    }
    function tri(x, y, a) { ctx.beginPath(); ctx.moveTo(x + 8 * Math.cos(a), y + 8 * Math.sin(a)); ctx.lineTo(x - 6 * Math.cos(a) - 5 * Math.sin(a), y - 6 * Math.sin(a) + 5 * Math.cos(a)); ctx.lineTo(x - 6 * Math.cos(a) + 5 * Math.sin(a), y - 6 * Math.sin(a) - 5 * Math.cos(a)); ctx.closePath(); ctx.fill(); }

    // ── 3D: 삼각쌍뿔 중간체(적도면 = 들어오는 Y, 떠나는 X, 트랜스 리간드 T)
    var S3 = api.scene3d({
      yaw: 0.5, pitch: 0.3, dist: 10, scale: 0.125, viewButtons: true,
      aspect: function (w) { return w < 560 ? 0.85 : 0.42; },
      label: '회합 치환의 삼각쌍뿔 중간체 3D 모형',
      draw: function (g, T) {
        var L = st.last, cur = st.states[0];
        function lig(p, k, ghost) { g.line([0, 0, 0], p, T.figInk, { width: 3, alpha: ghost ? 0.5 : 1, dash: ghost ? [4, 4] : null }); g.sphere(p, 0.42, T[COLK[k]], { label: LAB[k], labelColor: T.figInk, alpha: ghost ? 0.7 : 1 }); }
        g.sphere([0, 0, 0], 0.45, T.figLine, { label: 'Pt', outline: true });
        if (!L || !L.length) {
          // 평면 사각(xz 화면 좌표: x 오른쪽, z 앞) — 자리 1 = 뒤(−z)
          var pos = { 1: [0, 0, -2], 2: [2, 0, 0], 3: [0, 0, 2], 4: [-2, 0, 0] };
          [1, 2, 3, 4].forEach(function (s) { lig(pos[s], cur[s]); });
          g.text([0, 2.0, 0], '평면 사각 착물(단계를 진행하면 중간체를 보여 준다)', { size: 12, color: T.figMuted });
          return;
        }
        var p = L[0], c = p.from, X = p.site, Tt = TR[X], cis = [1, 2, 3, 4].filter(function (s) { return s !== X && s !== Tt; });
        // 적도면 = 화면의 xy 평면(세로로 선 삼각형), 축 = z(앞뒤)
        var eT = [-2, 0, 0], eY = [1, 1.73, 0], eX = [1, -1.73, 0];
        g.poly([eT, eY, eX], T.figSoftAmber, { alpha: 0.55, stroke: T.figAmber });
        lig(eT, c[Tt]); lig(eX, c[X], true); lig(eY, p.Y);
        lig([0, 0, 2], c[cis[0]]); lig([0, 0, -2], c[cis[1]]);
        g.text([1.2, 2.55, 0], '들어오는 ' + LAB[p.Y], { size: 12, color: T.figRed, bold: true });
        g.text([1.2, -2.55, 0], '떠나는 ' + LAB[c[X]], { size: 12, color: T.figGreen, bold: true });
        g.text([-2.6, 0.6, 0], '트랜스 리간드 ' + LAB[c[Tt]], { size: 12, color: T.figAmber, bold: true });
        g.text([0, 0.7, 2.2], '축(시스)', { size: 11, color: T.figMuted });
      },
    });

    function refresh() {
      draw2d(); S3.redraw();
      var c = st.states;
      rS.set(c.length > 1 ? '혼합물 — ' + c.map(iso).join(' + ') : iso(c[0]));
      if (st.last && st.last.length) {
        var p = st.last[0], X = p.site;
        rW.set('자리 ' + X + '의 ' + LAB[p.from[X]] + ' (맞은편 ' + LAB[p.from[TR[X]]] + ', 트랜스 효과 ' + TE[p.from[TR[X]]] + ' + 이탈 능력 ' + (W * LG[p.from[X]]).toFixed(1) + ')' +
          (TE[p.from[TR[X]]] <= 3 && LG[p.from[X]] <= 0 ? ' — 활성화되지 않은 자리라 느리다' : ''));
      } else rW.set('—');
      if (st.quiz) {
        var ok = c.length === 1 && st.quiz.test(c[0]);
        if (ok) rS.set(iso(c[0]) + '  ✔ 목표 달성!');
        else if (st.seq.length >= 3 || c.length > 1) rS.set((c.length > 1 ? '혼합물 — ' : iso(c[0]) + ' ') + '— 목표와 다르다. 되돌리거나 다시 해 보자');
      }
    }
    api.onResize(draw2d);
    refresh();
  },
});
