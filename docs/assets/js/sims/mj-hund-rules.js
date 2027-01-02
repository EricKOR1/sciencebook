/* 고체물리학 7 고체의 자성: 훈트 규칙 채우기 실험실 — 3d·4f 껍질의 m_l 상자 채우기, S·L·J·항 기호·g_J·유효 모멘트, 결정장의 궤도 소멸, 연습 모드 */
(function () {
  var LET = 'SPDFGHIKLMN';
  // 실측 p (본문 ①·② 표의 대표값). 표에 없는 이온은 null
  var ION = {
    3: [null, ['Ti³⁺, V⁴⁺', 1.8], ['V³⁺', 2.8], ['Cr³⁺', 3.8], ['Mn³⁺, Cr²⁺', 4.9], ['Fe³⁺, Mn²⁺', 5.9], ['Fe²⁺', 5.4], ['Co²⁺', 4.8], ['Ni²⁺', 3.2], ['Cu²⁺', 1.9]],
    4: [null, ['Ce³⁺', 2.4], ['Pr³⁺', null], ['Nd³⁺', 3.5], ['Pm³⁺', null], ['Sm³⁺', 1.5], ['Eu³⁺', 3.4], ['Gd³⁺', 8.0], ['Tb³⁺', 9.5], ['Dy³⁺', 10.6], ['Ho³⁺', 10.4], ['Er³⁺', 9.5], ['Tm³⁺', null], ['Yb³⁺', 4.5]],
  };
  function hundOcc(l, n) {   // 훈트 규칙 채우기: 위 스핀을 m_l 큰 쪽부터, 그다음 아래 스핀을 m_l 큰 쪽부터. occ[i] = [위, 아래], i = 0 이 m_l = +l
    var nb = 2 * l + 1, occ = [], i;
    for (i = 0; i < nb; i++) occ.push([0, 0]);
    for (i = 0; i < n; i++) { if (i < nb) occ[i][0] = 1; else occ[i - nb][1] = 1; }
    return occ;
  }
  function order(l, n) {   // 채우는 순서 [상자, 스핀(0 위, 1 아래)]
    var nb = 2 * l + 1, o = [];
    for (var i = 0; i < n; i++) o.push(i < nb ? [i, 0] : [i - nb, 1]);
    return o;
  }
  function SL(l, occ) {
    var up = 0, dn = 0, ml = 0;
    occ.forEach(function (b, i) { var m = l - i; up += b[0]; dn += b[1]; ml += m * (b[0] + b[1]); });
    return { S: Math.abs(up - dn) / 2, L: Math.abs(ml), n: up + dn };
  }
  function calc(l, n) {   // 바닥 항과 모멘트
    var nb = 2 * l + 1, s = SL(l, hundOcc(l, n)), S = s.S, L = s.L, J;
    if (n < nb) J = Math.abs(L - S); else if (n > nb) J = L + S; else J = S;
    var g = J > 0 ? 1 + (J * (J + 1) + S * (S + 1) - L * (L + 1)) / (2 * J * (J + 1)) : null;
    return { S: S, L: L, J: J, g: g, p: J > 0 ? g * Math.sqrt(J * (J + 1)) : 0, ps: 2 * Math.sqrt(S * (S + 1)), term: { mult: 2 * S + 1, L: LET[L], J: J } };
  }
  function frac(x) {   // 반정수는 n/2 로
    if (Math.abs(x - Math.round(x)) < 1e-9) return String(Math.round(x));
    return Math.round(2 * x) + '/2';
  }
  function gfrac(g) {   // g_J 를 작은 분모의 분수로
    for (var d = 1; d <= 40; d++) { var nn = Math.round(g * d); if (Math.abs(nn / d - g) < 1e-9) return d === 1 ? String(nn) : nn + '/' + d; }
    return g.toFixed(3);
  }

  Sims.register('mj-hund-rules', {
    title: '훈트 규칙 채우기 실험실 — 바닥 항과 유효 모멘트',
    caption: '껍질(3d 또는 4f)과 전자 수를 고르면 m_l 상자에 전자가 훈트 규칙 순서(위 스핀을 m_l 이 큰 상자부터 하나씩, 그다음 아래 스핀을 다시 m_l 이 큰 쪽부터)로 들어가고, S, L, J, 바닥 항, 랑데 인자 g_J, 자유 이온의 유효 모멘트 p = g_J√(J(J+1)), 스핀만 값 2√(S(S+1))를 본문 표의 실측과 비교한다. 아래 막대는 그 껍질의 모든 전자 수에 대한 세 값이며, 지금 이온을 강조한다. 3d 에서 \'결정장 켜기\'를 누르면 궤도가 꺼진(L → 0) 예측으로 바꿔 실측과 맞는지 본다. \'연습 모드\'에서는 상자를 눌러 직접 채운다(한 번 누르면 ↑, 두 번이면 ↑↓, 세 번이면 비움). 화살표는 전자 스핀의 방향이다(자기 모멘트는 반대). 실측은 본문 표의 대표값이고, 표에 없는 이온은 비워 두었다. p 는 μ_B 단위.',
    _calc: calc,
    init: function (api) {
      var P = { l: 2, n: 6, cf: false, practice: false };
      var anim = { k: 99, t: 0 };   // 지금까지 그린 전자 수(애니메이션)
      var user = hundOcc(2, 0);
      var msg = '';
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.12 : 0.6; }, label: 'm_l 상자에 채운 전자와 유효 모멘트 막대그래프' });
      var ctx = cv.ctx, boxes = [];
      var rIon = api.readout('이온 '), rSLJ = api.readout('S, L, J '), rTerm = api.readout('바닥 항 '), rG = api.readout('g_J '),
        rP = api.readout('자유 이온 p '), rPs = api.readout('스핀만 p '), rPm = api.readout('실측 p ');
      function nb() { return 2 * P.l + 1; }
      function nmax() { return 2 * nb() - 1; }
      function cur() { return calc(P.l, P.n); }
      function show() {
        var c = cur(), ion = ION[P.l + 1][P.n];
        rIon.set((P.l === 2 ? '3d' : '4f') + sup(P.n) + ' — ' + ion[0]);
        if (P.practice) {
          var u = SL(P.l, user);
          rSLJ.set('내 배치: S = ' + frac(u.S) + ', L = ' + u.L);
          rTerm.set(check() === 'green' ? sup(c.term.mult) + c.term.L + sub(frac(c.term.J)) : '— (맞게 채우면 나온다)');
        } else {
          rSLJ.set('S = ' + frac(c.S) + ', L = ' + c.L + ', J = ' + frac(c.J));
          rTerm.set(sup(c.term.mult) + c.term.L + sub(frac(c.term.J)));
        }
        rG.set(c.g === null ? '— (J = 0)' : gfrac(c.g));
        var pred = (P.cf && P.l === 2);
        if (P.practice && check() !== 'green') { rG.set('—'); rP.set('—'); rPs.set('—'); rPm.set(ion[1] === null ? '— (본문 표에 없음)' : ion[1].toFixed(1)); return; }
        rP.set(c.p.toFixed(2) + (pred ? ' (결정장이 끔)' : ''));
        rPs.set(c.ps.toFixed(2) + (pred ? ' ← 결정장 속 예측' : ''));
        rPm.set(ion[1] === null ? '— (본문 표에 없음)' : ion[1].toFixed(1));
      }
      function sup(n) { return String(n).replace(/[0-9]/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }); }
      function sub(s) { return s.replace(/[0-9]/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[+d]; }); }
      function check() {
        var u = SL(P.l, user), c = cur();
        if (u.n !== P.n) { msg = '전자 ' + u.n + ' 개를 넣었다. ' + P.n + ' 개가 되게 채운다.'; return 'muted'; }
        if (u.S < c.S - 1e-9) { msg = '규칙 1 위반: 짝짓기 전에 빈 상자에 같은 스핀을 먼저 넣어 S 를 최대로.'; return 'red'; }
        if (u.L < c.L) { msg = '규칙 2 위반: S 가 최대인 배치 중 m_l 이 큰 상자를 먼저 채워 L 을 최대로.'; return 'red'; }
        msg = '훈트 규칙에 맞는 바닥 배치이다.'; return 'green';
      }
      function arrow(x, y0, y1, col, w) {
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w;
        ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1 + (y1 < y0 ? 7 : -7)); ctx.stroke();
        var d = y1 < y0 ? 1 : -1;
        ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x - 5, y1 + d * 9); ctx.lineTo(x + 5, y1 + d * 9); ctx.closePath(); ctx.fill();
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
        ctx.clearRect(0, 0, w, h);
        ctx.font = '13px ' + T.fontBody; ctx.textBaseline = 'alphabetic';
        // 상자
        var n_ = nb(), bw = Math.min(52, (w - 60) / n_), bh = 58, bx0 = (w - n_ * bw) / 2, by = 30;
        boxes = [];
        var occ;
        if (P.practice) occ = user;
        else { occ = hundOcc(P.l, 0); order(P.l, Math.min(anim.k, P.n)).forEach(function (o) { occ[o[0]][o[1]] = 1; }); }
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.font = '600 13px ' + T.fontBody;
        ctx.fillText((P.l === 2 ? '3d' : '4f') + ' 껍질의 m_l 상자' + (P.practice ? ' — 눌러서 채우기' : ''), bx0, 18);
        for (var i = 0; i < n_; i++) {
          var x = bx0 + i * bw;
          boxes.push([x, by, bw, bh, i]);
          ctx.fillStyle = T.figPanel; ctx.fillRect(x, by, bw, bh);
          ctx.strokeStyle = P.practice ? T.figAccent : T.figInk; ctx.lineWidth = 1.3; ctx.strokeRect(x, by, bw, bh);
          var m = P.l - i;
          ctx.fillStyle = T.figInk; ctx.font = '13px ' + T.fontBody; ctx.textAlign = 'center';
          ctx.fillText((m > 0 ? '+' : (m < 0 ? '−' : '')) + Math.abs(m), x + bw / 2, by + bh + 17);
          if (occ[i][0]) arrow(x + bw * 0.34, by + bh - 9, by + 9, T.figBlue, 2.4);
          if (occ[i][1]) arrow(x + bw * 0.66, by + 9, by + bh - 9, T.figRed, 2.4);
        }
        ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted; ctx.fillText('m_l', bx0 - 6, by + bh + 17);
        // 상태 글
        var c = cur(), y = by + bh + 42;
        ctx.textAlign = 'center'; ctx.font = '14px ' + T.fontBody;
        if (P.practice) {
          var col = check(); ctx.fillStyle = T['fig' + col.charAt(0).toUpperCase() + col.slice(1)] || T.figInk;
          wrapText(msg, w / 2, y, w - 30, 18);
        } else {
          ctx.fillStyle = T.figInk;
          var half = P.n < n_ ? '절반 미만 → J = |L − S|' : (P.n > n_ ? '절반 넘게 참 → J = L + S' : '꼭 절반 → L = 0, J = S');
          ctx.fillText('S = ' + frac(c.S) + ',  L = ' + c.L + ' (' + c.term.L + '),  ' + half + ' = ' + frac(c.J), w / 2, y);
        }
        // 막대그래프
        var gx0 = narrow ? 42 : 60, gx1 = w - 14, gy0 = y + (narrow ? 58 : 44), gy1 = h - 34, pmax = P.l === 2 ? 7 : 11;
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gx0, gy0); ctx.lineTo(gx0, gy1); ctx.lineTo(gx1, gy1); ctx.stroke();
        ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
        for (var t = 0; t <= pmax; t += (P.l === 2 ? 1 : 2)) {
          var yy = gy1 - t / pmax * (gy1 - gy0);
          ctx.fillText(String(t), gx0 - 5, yy + 4);
          ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(gx0, yy); ctx.lineTo(gx1, yy); ctx.stroke(); ctx.setLineDash([]);
        }
        ctx.save(); ctx.translate(12, (gy0 + gy1) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.fillText('p (μ_B)', 0, 0); ctx.restore();
        var N = nmax(), gw = (gx1 - gx0) / N, bwid = Math.max(2, gw * 0.24);
        var cfOn = P.cf && P.l === 2, hideCur = P.practice && check() !== 'green';   // 연습 모드: 맞게 채우기 전에는 지금 이온의 계산값 막대를 가린다
        for (var k = 1; k <= N; k++) {
          var cc = calc(P.l, k), ion = ION[P.l + 1][k], gxm = gx0 + (k - 0.5) * gw;
          if (k === P.n) { ctx.fillStyle = T.figSoftAmber; ctx.fillRect(gx0 + (k - 1) * gw + 1, gy0, gw - 2, gy1 - gy0); }
          var vals = [[cc.p, T.figViolet, cfOn ? 0.3 : 1], [cc.ps, T.figTeal, 1], [ion[1], T.figMuted, 1]];
          vals.forEach(function (v, j) {
            if (v[0] === null || (hideCur && k === P.n && j < 2)) return;
            ctx.globalAlpha = v[2]; ctx.fillStyle = v[1];
            var hh = v[0] / pmax * (gy1 - gy0);
            ctx.fillRect(gxm + (j - 1.5) * bwid, gy1 - hh, bwid - 1, hh);
            ctx.globalAlpha = 1;
          });
          ctx.fillStyle = k === P.n ? T.figInk : T.figMuted; ctx.textAlign = 'center'; ctx.font = (k === P.n ? '600 ' : '') + '12px ' + T.fontBody;
          if (!narrow || P.l === 2 || k % 2 === 1 || k === P.n) ctx.fillText(String(k), gxm, gy1 + 15);
        }
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
        ctx.fillText((P.l === 2 ? '3d' : '4f') + ' 전자 수', (gx0 + gx1) / 2, gy1 + 30);
        // 범례
        var lg = [['자유 이온 g_J√(J(J+1))' + (cfOn ? ' (꺼짐)' : ''), T.figViolet], ['스핀만 2√(S(S+1))', T.figTeal], ['실측', T.figMuted]];
        var lx = gx0 + 8, ly = gy0 - (narrow ? 34 : 12);
        ctx.textAlign = 'left';
        lg.forEach(function (it, j) {
          var xx = narrow ? lx + (j === 2 ? 0 : j * (w / 2 - 20)) : lx + j * 190, yy2 = narrow ? ly + (j === 2 ? 18 : 0) : ly;
          ctx.fillStyle = it[1]; ctx.fillRect(xx, yy2 - 9, 12, 10); ctx.fillStyle = T.figInk; ctx.fillText(it[0], xx + 16, yy2);
        });
      }
      function wrapText(s, x, y, maxw, lh) {
        var words = s.split(' '), line = '', yy = y;
        words.forEach(function (wd) {
          var t = line ? line + ' ' + wd : wd;
          if (ctx.measureText(t).width > maxw && line) { ctx.fillText(line, x, yy); line = wd; yy += lh; } else line = t;
        });
        if (line) ctx.fillText(line, x, yy);
      }
      var loop = api.loop(function (dt) {
        anim.t += dt;
        if (anim.t > 0.4) { anim.t = 0; anim.k++; draw(); if (anim.k >= P.n) loop.pause(); }
      });
      function refill() {
        if (api.reduced || P.practice) { anim.k = 99; draw(); return; }
        anim.k = 0; anim.t = 0; draw(); loop.play();
      }
      function setShell(l) {
        P.l = l; P.n = Math.min(P.n, nmax());
        sN.input.max = nmax(); sN.set(P.n);
        b3.setAttribute('aria-pressed', l === 2 ? 'true' : 'false'); b4.setAttribute('aria-pressed', l === 3 ? 'true' : 'false');
        bCF.disabled = l !== 2; if (l !== 2) { P.cf = false; bCF.setAttribute('aria-pressed', 'false'); }
        user = hundOcc(P.l, 0); show(); refill();
      }
      cv.canvas.addEventListener('click', function (e) {
        if (!P.practice) return;
        var r = cv.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        boxes.forEach(function (b) {
          if (x >= b[0] && x <= b[0] + b[2] && y >= b[1] && y <= b[1] + b[3]) {
            var o = user[b[4]];
            if (!o[0] && !o[1]) o[0] = 1; else if (o[0] && !o[1]) o[1] = 1; else { o[0] = 0; o[1] = 0; }
            show(); draw();
          }
        });
      });
      var gS = api.group();
      var b3 = api.button('3d 껍질 (철족)', function () { setShell(2); }, { toggle: true, pressed: true, parent: gS });
      var b4 = api.button('4f 껍질 (희토류)', function () { setShell(3); }, { toggle: true, parent: gS });
      var sN = api.slider({ id: 'mj-hund-n', label: '전자 수 n', min: 1, max: 9, step: 1, value: P.n, format: function (v) { return v + ' 개'; },
        onInput: function (v) { if (v === P.n) return; P.n = v; user = hundOcc(P.l, 0); show(); refill(); } });
      var gM = api.group();
      var bCF = api.button('결정장 켜기 (3d: 궤도 소멸)', function () { P.cf = !P.cf; bCF.setAttribute('aria-pressed', P.cf ? 'true' : 'false'); show(); draw(); }, { toggle: true, parent: gM });
      var bPr = api.button('연습 모드 (상자를 눌러 채우기)', function () {
        P.practice = !P.practice; bPr.setAttribute('aria-pressed', P.practice ? 'true' : 'false');
        user = hundOcc(P.l, 0); show(); refill();
      }, { toggle: true, parent: gM });
      api.button('다시 채우기', function () { if (P.practice) { user = hundOcc(P.l, 0); show(); draw(); } else refill(); }, { primary: true, parent: gM });
      api.onResize(draw);
      show(); refill();
    },
  });
})();
