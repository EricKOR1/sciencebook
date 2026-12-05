/* 생화학 10: β 산화와 지방산 합성을 나란히 — 같은 네 화학 단계(포화 ↔ trans 이중 결합 ↔ 3-하이드록시 ↔ 3-케토)를 반대 방향으로 지나는 두 길을 한 단계씩 넘겨 본다. 말로닐-CoA 가 CPT Ⅰ 을 막는 되먹임 포함 */
Sims.register('mj-oxidation-synthesis-mirror', {
  title: 'β 산화와 지방산 합성, 거울처럼 나란히',
  caption: '‘다음 단계’를 누르면 왼쪽(미토콘드리아 기질, CoA)의 β 산화와 오른쪽(세포질, ACP)의 지방산 합성이 한 단계씩 나아간다. 두 판의 같은 높이에는 같은 종류의 중간체(아래부터 포화 아실, trans-Δ²-엔오일, 3-하이드록시아실, 3-케토아실)가 놓이고, β 산화는 아래에서 위로(산화 FAD → 수화 → 산화 NAD⁺ → 싸이올 분해), 합성은 위에서 아래로(축합 → 환원 NADPH → 탈수 → 환원 NADPH)지난다. 3-하이드록시 중간체는 β 산화에서 L(S), 합성에서 D(R)이다(그림의 OH 쐐기·점선 결합). 왼쪽은 팔미토일-CoA(C₁₆)에서 시작해 일곱 바퀴 뒤 아세틸-CoA 8개, 오른쪽은 아세틸–ACP 에서 시작해 일곱 바퀴 뒤 TE 가 팔미트산을 떼어 낸다. 말로닐-CoA 1개를 만드는 데 ATP 1개(ACC)를 센다. ‘말로닐-CoA 수준’ 슬라이더는 CPT Ⅰ 활성을 1/(1 + [말로닐-CoA]/K_I), K_I = 3.0 μM(문항 8 의 모의 값)으로 줄이며, 활성이 20 % 아래이면 긴 사슬 아실-CoA 가 기질로 들어가지 못해 왼쪽 판이 멈춘다.',
  init: function (api) {
    // 그림 스크립트(f07 β 산화, f12 지방산 합성)와 같은 단계 자료: [행 이동, 효소, 드나드는 조효소]
    var OX = [
      { to: 2, enz: '① 아실-CoA 탈수소 효소', co: 'FAD → FADH₂', k: 'F' },
      { to: 1, enz: '② 엔오일-CoA 수화 효소', co: '+ H₂O', k: '' },
      { to: 0, enz: '③ L-3-하이드록시아실-CoA 탈수소 효소', co: 'NAD⁺ → NADH', k: 'N' },
      { to: 3, enz: '④ 싸이올레이스', co: '+ CoA-SH → 아세틸-CoA', k: 'A' }];
    var SY = [
      { to: 0, enz: '① 축합 (KS)', co: '말로닐–ACP, − CO₂', k: 'M' },
      { to: 1, enz: '② 환원 (KR)', co: 'NADPH → NADP⁺', k: 'P' },
      { to: 2, enz: '③ 탈수 (DH)', co: '− H₂O', k: '' },
      { to: 3, enz: '④ 환원 (ER)', co: 'NADPH → NADP⁺', k: 'P' }];
    var ROWN = ['3-케토아실', '3-하이드록시아실', 'trans-Δ²-엔오일', '아실'];
    var KI = 3.0;
    var st, gate = { open: 1, shown: 1 }, mal = 0;
    function reset() {
      st = { step: 0, L: { n: 16, row: 3, last: -1, F: 0, N: 0, A: 0, done: false }, R: { n: 2, row: 3, last: -1, M: 0, P: 0, ATP: 0, done: false, freed: false } };
    }
    reset();
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.7; }, label: 'β 산화(왼쪽)와 지방산 합성(오른쪽)의 중간체를 같은 높이에 나란히 놓은 그림과 CPT Ⅰ 입구, 누적 계수판' });
    var ctx = cv.ctx;
    var rL = api.readout('β 산화  '), rR = api.readout('합성  '), rG = api.readout('CPT Ⅰ  ');
    var g1 = api.group();
    api.button('다음 단계 ▶', function () { next(); }, { primary: true, parent: g1 });
    api.button('처음으로', function () { reset(); draw(); }, { parent: g1 });
    api.slider({ id: 'mj-oxidation-synthesis-mirror-mal', label: '말로닐-CoA 수준 (μM)', min: 0, max: 20, step: 0.5, value: 0,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { mal = v; gate.open = 1 / (1 + mal / KI); anim.play(); draw(); } });
    var anim = api.loop(function (dt) {
      var d = gate.open - gate.shown;
      if (Math.abs(d) < 0.005) { gate.shown = gate.open; anim.pause(); } else gate.shown += d * Math.min(1, dt * 6);
      draw();
    });
    function blocked() { return gate.open < 0.2; }
    function next() {
      var L = st.L, R = st.R;
      if (!L.done && !blocked()) {
        var s = OX[stepIdx(L)];
        L.last = stepIdx(L); L.row = s.to;
        if (s.k === 'F') L.F++; if (s.k === 'N') L.N++;
        if (s.k === 'A') { L.A++; L.n -= 2; if (L.n === 2) { L.A++; L.done = true; } }
      }
      if (!R.done) {
        if (R.n === 16 && R.row === 3) { R.freed = true; R.done = true; R.last = -1; }
        else {
          var t = SY[stepIdx(R)];
          R.last = stepIdx(R); R.row = t.to;
          if (t.k === 'M') { R.M++; R.ATP++; R.n += 2; }
          if (t.k === 'P') R.P++;
        }
      }
      st.step++;
      draw();
    }
    function stepIdx(P) { return P === st.L ? ({ 3: 0, 2: 1, 1: 2, 0: 3 })[P.row] : ({ 3: 0, 0: 1, 1: 2, 2: 3 })[P.row]; }
    var SUB = '₀₁₂₃₄₅₆₇₈₉';
    function sub(n) { return String(n).split('').map(function (c) { return SUB[+c]; }).join(''); }

    // 사슬 그리기: C1 이 오른쪽, 지그재그. kind: 0 케토, 1 OH, 2 엔오일, 3 포화. side: 'L' 또는 'D'
    function chain(x1, y, n, kind, tag, side, bl, T, fs, hi) {
      var pts = [], nShow = Math.min(n, 4);
      for (var i = 1; i <= nShow; i++) pts.push([x1 - (i - 1) * bl * 0.87, y + ((i % 2) ? 0 : -bl * 0.5)]);
      ctx.lineWidth = 2; ctx.strokeStyle = T.figInk; ctx.lineCap = 'round';
      ctx.beginPath(); pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke();
      // C1: C=O 아래, S– 오른쪽 위
      var c1 = pts[0];
      dbl(c1, [c1[0], c1[1] + bl * 0.8], T.figInk);
      txt('O', c1[0], c1[1] + bl * 0.8 + fs * 0.75, T.figRed, fs, 'center');
      var sP = [c1[0] + bl * 0.87, c1[1] - bl * 0.5];
      line(c1, [sP[0] - fs * 0.35, sP[1] + fs * 0.2], T.figInk);
      txt('S', sP[0], sP[1] + fs * 0.35, T.figAmber, fs, 'center');
      txt(tag, sP[0] + fs * 0.55, sP[1] + fs * 0.35, T.figInk, fs, 'left', true);
      if (n >= 4) {
        var c2 = pts[1], c3 = pts[2];
        if (kind === 2) { dbl(c2, c3, hi ? T.figAmber : T.figInk, true); }
        if (kind === 0) { dbl(c3, [c3[0], c3[1] + bl * 0.8], T.figInk); txt('O', c3[0], c3[1] + bl * 0.8 + fs * 0.75, T.figRed, fs, 'center'); }
        if (kind === 1) {
          var oP = [c3[0], c3[1] + bl * 0.85], col = side === 'L' ? T.figBlue : T.figRed;
          if (side === 'L') wedge(c3, oP, col); else hash(c3, oP, col);
          txt('OH', oP[0], oP[1] + fs * 0.8, col, fs, 'center', true);
          txt(side === 'L' ? 'L (S)' : 'D (R)', c3[0] - bl * 0.9, c3[1] + bl * 0.95 + fs * 0.6, col, fs * 0.85, 'right', true);
        }
      }
      var end = pts[pts.length - 1];
      if (n > 4) {
        var rest = n - 4, lab = rest === 1 ? 'CH₃' : 'CH₃(CH₂)' + sub(rest - 1);
        txt(lab, end[0] - 3, end[1] + fs * 0.35, T.figInk, fs, 'right');
      } else if (n === 2) {
        // 아세틸: C2 가 끝(메틸)
      }
    }
    function line(a, b, c) { ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    function dbl(a, b, c, inner) {
      line(a, b, c);
      var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ox = -dy / L * 4, oy = dx / L * 4;
      if (inner && oy < 0) { ox = -ox; oy = -oy; }
      var t0 = inner ? 0.18 : 0, t1 = inner ? 0.82 : 1;
      line([a[0] + dx * t0 + ox, a[1] + dy * t0 + oy], [a[0] + dx * t1 + ox, a[1] + dy * t1 + oy], c);
    }
    function wedge(a, b, c) {
      var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), px = -dy / L * 4, py = dx / L * 4;
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0] + px, b[1] + py); ctx.lineTo(b[0] - px, b[1] - py); ctx.closePath(); ctx.fill();
    }
    function hash(a, b, c) {
      var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), px = -dy / L, py = dx / L;
      ctx.strokeStyle = c; ctx.lineWidth = 1.4;
      for (var k = 1; k <= 6; k++) { var t = k / 6, hw = 4 * t; ctx.beginPath(); ctx.moveTo(a[0] + dx * t + px * hw, a[1] + dy * t + py * hw); ctx.lineTo(a[0] + dx * t - px * hw, a[1] + dy * t - py * hw); ctx.stroke(); }
    }
    function txt(s, x, y, c, fs, al, bold) { ctx.fillStyle = c; ctx.font = (bold ? '600 ' : '') + fs + 'px ' + api.tokens().fontBody; ctx.textAlign = al; ctx.fillText(s, x, y); }
    function arrowV(x, y0, y1, c, w) {
      ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke();
      var d = y1 > y0 ? 1 : -1; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x - 5, y1 - 9 * d); ctx.lineTo(x + 5, y1 - 9 * d); ctx.closePath(); ctx.fill();
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var fs = narrow ? 10 : 13, bl = narrow ? 15 : 22;
      var top = narrow ? 92 : 84, foot = narrow ? 92 : 66;
      var rowH = (h - top - foot) / 4, mid = w / 2;
      var pw = narrow ? w / 2 - 6 : w * 0.42;
      var PX = { L: 6, R: w - pw - 6 };
      // 판
      ['L', 'R'].forEach(function (k) {
        ctx.fillStyle = k === 'L' ? T.figSoftBlue : T.figSoftGreen; ctx.globalAlpha = 0.35;
        ctx.fillRect(PX[k], top - 26, pw, h - top - foot + 26); ctx.globalAlpha = 1;
        ctx.strokeStyle = k === 'L' ? T.figBlue : T.figGreen; ctx.lineWidth = 1.2; ctx.strokeRect(PX[k], top - 26, pw, h - top - foot + 26);
        txt(k === 'L' ? 'β 산화 · 미토콘드리아 기질 (CoA)' : '지방산 합성 · 세포질 (ACP)', PX[k] + pw / 2, top - 10, k === 'L' ? T.figBlue : T.figGreen, narrow ? 10 : 13, 'center', true);
      });
      // 같은 화학 단계를 잇는 가로선 + 가운데 이름
      for (var r = 0; r < 4; r++) {
        var yy = top + rowH * (r + 0.5);
        ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(PX.L + pw, yy); ctx.lineTo(PX.R, yy); ctx.stroke(); ctx.setLineDash([]);
        if (!narrow) txt(ROWN[r], mid, yy - 4, T.figMuted, 11, 'center');
      }
      // CPT Ⅰ 입구(왼쪽 판 위)
      var gx = PX.L + 10, gy = 8, gw = narrow ? pw - 20 : pw - 20;
      ctx.fillStyle = T.figSoftAmber; ctx.fillRect(gx, gy + 22, gw, 10);
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1; ctx.strokeRect(gx, gy + 22, gw, 10);
      var doorX = gx + gw * 0.62, doorW = 34, op = gate.shown;
      ctx.fillStyle = T.figPaper; ctx.fillRect(doorX, gy + 21, doorW, 12);
      ctx.fillStyle = blocked() ? T.figRed : T.figBlue;
      ctx.fillRect(doorX, gy + 21, doorW * (1 - op) / 2, 12); ctx.fillRect(doorX + doorW - doorW * (1 - op) / 2, gy + 21, doorW * (1 - op) / 2, 12);
      txt('CPT Ⅰ', doorX + doorW / 2, gy + 14, T.figInk, narrow ? 10 : 12, 'center', true);
      txt('바깥막 · 내막', gx + 2, gy + 14, T.figMuted, narrow ? 9 : 11, 'left');
      if (mal > 0) {
        txt('말로닐-CoA ⊣', doorX + doorW + 6, gy + 31, T.figRed, narrow ? 9 : 11, 'left', true);
      }
      txt('활성 ' + Math.round(gate.open * 100) + ' %', doorX + doorW / 2, gy + 48, blocked() ? T.figRed : T.figInk, narrow ? 10 : 12, 'center', true);
      // 오른쪽 판 위: 말로닐-ACP 공급
      txt('아세틸-CoA → (ACC, ATP) → 말로닐-CoA', PX.R + pw / 2, gy + 20, T.figMuted, narrow ? 9 : 11, 'center');
      // 두 판의 중간체 4줄
      ['L', 'R'].forEach(function (k) {
        var P = st[k], x0 = PX[k];
        var tag = k === 'L' ? 'CoA' : 'ACP';
        var steps = k === 'L' ? OX : SY;
        for (var r = 0; r < 4; r++) {
          var yy = top + rowH * (r + 0.5);
          var cur = P.row === r && !(k === 'R' && P.freed);
          var n = cur ? P.n : (k === 'L' ? Math.max(4, P.n) : Math.max(4, P.n + (P.row === 3 ? 2 : 0)));
          if (cur) {
            ctx.fillStyle = k === 'L' ? T.figSoftBlue : T.figSoftGreen; ctx.fillRect(x0 + 4, yy - rowH / 2 + 4, pw - 8, rowH - 8);
            ctx.strokeStyle = k === 'L' ? T.figBlue : T.figGreen; ctx.lineWidth = 2; ctx.strokeRect(x0 + 4, yy - rowH / 2 + 4, pw - 8, rowH - 8);
          }
          ctx.globalAlpha = cur ? 1 : 0.35;
          var nn = cur ? P.n : n;
          var kind = nn < 4 ? 3 : r;
          var cx = x0 + pw * (narrow ? 0.62 : 0.6);
          chain(cx, yy - (narrow ? 2 : 4), nn, kind, tag, k === 'L' ? 'L' : 'D', bl, T, fs, cur);
          var nm = (r === 1 ? (k === 'L' ? 'L-' : 'D-') : '') + (nn === 2 ? '아세틸' : ROWN[r]) + (k === 'L' ? '-CoA' : '–ACP') + ' (C' + sub(nn) + ')';
          txt(nm, x0 + pw / 2, yy + rowH / 2 - (narrow ? 6 : 8), T.figInk, narrow ? 9 : 12, 'center', cur);
          ctx.globalAlpha = 1;
        }
        // 직전 단계 화살표
        if (P.last >= 0) {
          var s = steps[P.last], fromRow = k === 'L' ? ({ 2: 3, 1: 2, 0: 1, 3: 0 })[s.to] : ({ 0: 3, 1: 0, 2: 1, 3: 2 })[s.to];
          var ax = k === 'L' ? x0 + 14 : x0 + pw - 14;
          var y0 = top + rowH * (fromRow + 0.5), y1 = top + rowH * (s.to + 0.5);
          var col = k === 'L' ? T.figBlue : T.figGreen;
          arrowV(ax, y0, y1 + (y1 > y0 ? -8 : 8), col, 3);
          var ly = (y0 + y1) / 2, al = k === 'L' ? 'left' : 'right', lx = k === 'L' ? ax + 6 : ax - 6;
          if (Math.abs(y1 - y0) > rowH * 1.5) ly = top + rowH * (k === 'L' ? 1.5 : 1.5);
          txt(s.enz, lx, ly - 3, col, narrow ? 9 : 11, al, true);
          txt(s.co, lx, ly + (narrow ? 9 : 12), T.figInk, narrow ? 9 : 11, al);
        }
      });
      if (blocked() && !st.L.done) {
        txt('입구 닫힘: 지방산이 기질로 못 들어와 β 산화 멈춤', PX.L + pw / 2, top + 14, T.figRed, narrow ? 9 : 12, 'center', true);
      }
      if (st.L.done) txt('끝: 아세틸-CoA 8개', PX.L + pw / 2, top + 14, T.figBlue, narrow ? 10 : 12, 'center', true);
      if (st.R.freed) txt('TE: 팔미트산(C₁₆) 방출', PX.R + pw / 2, top + 14, T.figGreen, narrow ? 10 : 12, 'center', true);
      // 계수판
      var fy = h - foot + 8;
      var cL = [['FADH₂', st.L.F, T.figAmber], ['NADH', st.L.N, T.figBlue], ['아세틸-CoA', st.L.A, T.figInk]];
      var cR = [['ATP', st.R.ATP, T.figRed], ['NADPH', st.R.P, T.figViolet], ['말로닐-CoA', st.R.M, T.figInk]];
      [[cL, PX.L, '만든 것'], [cR, PX.R, '쓴 것']].forEach(function (g) {
        txt(g[2], g[1] + 4, fy + 10, T.figMuted, narrow ? 9 : 11, 'left');
        var cw = pw / 3;
        g[0].forEach(function (c, i) {
          var x = g[1] + cw * (i + 0.5);
          txt(String(c[1]), x, fy + (narrow ? 34 : 34), c[2], narrow ? 16 : 20, 'center', true);
          txt(c[0], x, fy + (narrow ? 50 : 52), T.figInk, narrow ? 9 : 11, 'center');
        });
      });
      rL.set(st.L.done ? '끝 · 아세틸-CoA 8, FADH₂ 7, NADH 7' : (blocked() ? '멈춤 (CPT Ⅰ 닫힘)' : 'C' + st.L.n + ' · ' + ROWN[st.L.row]));
      rR.set(st.R.freed ? '팔미트산 방출 · 말로닐-CoA 7, ATP 7, NADPH 14' : 'C' + st.R.n + ' · ' + ROWN[st.R.row]);
      rG.set('활성 ' + Math.round(gate.open * 100) + ' % ([말로닐-CoA] ' + mal.toFixed(1) + ' μM, K_I 3.0 μM)');
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    draw();
  },
});
