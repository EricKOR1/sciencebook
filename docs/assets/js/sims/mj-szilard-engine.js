/* tstat-8 ⑪ 실라르드 엔진: 열원 위 상자 속 분자 하나로 칸막이 넣기 → 측정 → 등온 팽창 → 칸막이 빼기 → 기억 지우기를 돌리며
   일·열·정보의 장부를 쌓는다. 팽창의 일은 움직이는 칸막이에 분자가 부딪힐 때 넘겨준 에너지를 하나하나 더해 센다. */
Sims.register('mj-szilard-engine', {
  title: '실라르드 엔진 — 일·열·정보의 장부',
  caption: '열원(아래 붉은 띠) 위 상자에 분자가 하나 있다. 분자는 다른 벽에서는 탄성 충돌하고, 바닥(열원)에 닿을 때마다 온도 T 의 맥스웰 분포에서 속도를 새로 받는다. '
    + '단추를 차례로 눌러 한 순환을 돌려 보자: 칸막이를 왼쪽에서 q 인 자리에 넣고, 분자가 어느 쪽인지 기억 칸에 적은 뒤, 분자가 없는 쪽으로 칸막이를 천천히 밀려나게 한다. 이때의 일은 움직이는 칸막이에 분자가 부딪힐 때마다 넘겨준 에너지를 더한 값이고, 열은 바닥에서 분자가 얻은 에너지의 합이다. '
    + '기억 지우기의 열은 란다우어 원리의 최솟값 k_BT ln2·H_S(q)(아주 천천히 지울 때)로 셈했다. "자동 순환"으로 여러 번 돌리면 꺼낸 일의 평균은 k_BT ln2·H_S(q) 로, 지우기까지 넣은 알짜 평균은 0 으로 모인다(실제 칸막이는 유한한 빠르기로 움직여 꺼낸 일이 조금 모자라므로 0 보다 약간 아래). 순환이 적을 때 알짜가 0 위로 출렁이는 것은 분자가 어느 쪽에 있었는지의 우연 때문이다. '
    + '"측정 없이 팽창"은 추를 어느 쪽에 걸지 모르는 채 칸막이를 그냥 놓아 주는 경우(자유 팽창, 일 0)이고, "지우기 빼먹기"를 켜면 기억 칸 8개가 차서 더 돌릴 수 없다(이 단추를 다시 누르거나 온도·q 를 바꾸면 기억 칸과 장부가 비워진다). 일과 열은 k_BT 단위로 적었다.',
  init: function (api) {
    var LX = 1, LY = 0.62, NSLOT = 8;
    var st = { T: 300, q: 0.5, skipErase: false };
    var mol = { x: 0.3, y: 0.3, vx: 0.7, vy: -0.4 };
    var trail = [];
    // 순환 상태: 0 칸막이 없음, 1 칸막이 넣음, 2 측정함, 3 팽창 중, 4 팽창 끝, 5 칸막이 뺌(지우기 전)
    var cyc = null, tape = [], stats = null, auto = false, paused = false;
    var hist = [];
    function kT() { return st.T / 300; }               // 환산 단위: 300 K 에서 k_BT = 1, m = 1
    function HS(p) { return (p <= 0 || p >= 1) ? 0 : -(p * Math.log(p) + (1 - p) * Math.log(1 - p)) / Math.LN2; }
    function gauss() { var u = 0; while (u === 0) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); }
    function newCycle() { cyc = { stage: 0, xp: null, side: null, rec: null, W: [0, 0, 0, 0, 0], Q: [0, 0, 0, 0, 0], H: [0, 0, 0, 0, 0], exp: null, measured: false }; }
    function resetStats() { stats = { n: 0, W: 0, E: 0, nu: 0, Wu: 0 }; hist = []; }

    // ── 분자 운동(한 걸음). 칸막이가 있으면 그 자리에서 튕긴다(움직이면 움직이는 벽으로).
    function stepMol(dt) {
      var k = kT(), u = (cyc.exp ? cyc.exp.u : 0), xp0 = cyc.xp;
      if (cyc.exp) cyc.xp += u * dt;
      mol.x += mol.vx * dt; mol.y += mol.vy * dt;
      if (mol.y < 0) {   // 열원: 바닥에서 나가는 분자의 맥스웰 분포(법선 성분은 선속 가중)로 새로 뽑는다
        var e0 = 0.5 * (mol.vx * mol.vx + mol.vy * mol.vy);
        mol.y = -mol.y; mol.vx = Math.sqrt(k) * gauss(); mol.vy = Math.sqrt(-2 * k * Math.log(1 - Math.random()));
        var dE = 0.5 * (mol.vx * mol.vx + mol.vy * mol.vy) - e0;
        if (cyc.exp) cyc.Q[2] += dE;
      }
      if (mol.y > LY) { mol.y = 2 * LY - mol.y; mol.vy = -Math.abs(mol.vy); }
      if (mol.x < 0) { mol.x = -mol.x; mol.vx = Math.abs(mol.vx); }
      if (mol.x > LX) { mol.x = 2 * LX - mol.x; mol.vx = -Math.abs(mol.vx); }
      if (cyc.xp !== null) {
        var left = cyc.side === 'L';
        if (left && mol.x > cyc.xp) { var v = mol.vx, v2 = 2 * u - v; if (cyc.exp) cyc.W[2] += 0.5 * (v * v - v2 * v2); mol.vx = v2; mol.x = 2 * cyc.xp - mol.x; if (mol.x < 0) mol.x = 0; }
        else if (!left && mol.x < cyc.xp) { var w = mol.vx, w2 = 2 * u - w; if (cyc.exp) cyc.W[2] += 0.5 * (w * w - w2 * w2); mol.vx = w2; mol.x = 2 * cyc.xp - mol.x; if (mol.x > LX) mol.x = LX; }
      }
    }
    function dtStep() { return 0.004 / Math.sqrt(kT()); }

    // ── 단계
    function insert() {
      cyc.xp = st.q * LX; cyc.side = mol.x < cyc.xp ? 'L' : 'R'; cyc.stage = 1;
    }
    function measure() {
      if (tape.length >= NSLOT) return;
      cyc.rec = cyc.side; tape.push(cyc.side); cyc.H[1] = HS(st.q); cyc.measured = true; cyc.stage = 2;
    }
    function startExpand(free) {
      var target = cyc.side === 'L' ? LX : 0, d = target - cyc.xp;
      if (free) { cyc.xp = target; cyc.free = true; cyc.stage = 4; cyc.H[2] = cyc.H[1]; return; }
      var dur = 600 / Math.sqrt(kT());
      cyc.exp = { u: d / dur, left: dur / dtStep(), target: target }; cyc.stage = 3; cyc.H[2] = cyc.H[1];
    }
    function runExpand(nsteps) {
      var dt = dtStep();
      for (var i = 0; i < nsteps && cyc.exp; i++) {
        stepMol(dt); cyc.exp.left--;
        if (cyc.exp.left <= 0) { cyc.xp = cyc.exp.target; cyc.exp = null; cyc.stage = 4; }
      }
    }
    function removePart() {
      cyc.xp = null; cyc.stage = 5; cyc.H[3] = cyc.H[2];
      if (!cyc.measured) { stats.nu++; stats.Wu += cyc.W[2]; finish(); }
      else if (st.skipErase) { finish(); }
    }
    function erase() {
      var c = kT() * Math.LN2 * HS(st.q);              // 란다우어 최솟값(일 c 를 넣고 열 c 를 열원으로 내보냄), k_BT 단위
      tape.pop(); cyc.W[4] = -c / kT(); cyc.Q[4] = -c / kT(); cyc.erased = true;
      finish();
    }
    function finish() {
      if (cyc.measured) {
        stats.n++; stats.W += cyc.W[2] / kT(); stats.E += (cyc.W[2] / kT() + cyc.W[4]);
        hist.push({ n: stats.n, w: stats.W / stats.n, e: st.skipErase ? null : stats.E / stats.n });
        if (hist.length > 400) hist = hist.filter(function (p, i) { return i % 2 === 1; });
      }
      cyc.done = true; cyc.stage = 6;
    }
    function oneCycleFast() {   // 자동 순환: 한 순환을 한꺼번에 계산
      newCycle();
      if (tape.length >= NSLOT) { auto = false; bAuto.textContent = '자동 순환'; bAuto.setAttribute('aria-pressed', 'false'); return false; }
      for (var i = 0; i < 300; i++) stepMol(dtStep());     // 넣기 전에 분자가 잠시 돌아다닌다
      insert(); measure(); startExpand(false); runExpand(1e9); removePart(); if (!cyc.done) erase();
      return true;
    }

    // ── 조작부
    var rE = api.readout('k_BT ln2 = '), rN = api.readout('순환 '), rW = api.readout('평균 일 ⟨W⟩ = '), rT = api.readout('이론 k_BT ln2·H_S(q) = '), rNet = api.readout('⟨W⟩ − 지우기 = ');
    api.slider({ id: 'mj-szilard-engine-T', label: '열원 온도 T', min: 100, max: 600, step: 10, value: st.T, format: function (v) { return v + ' K'; }, onInput: function (v) { st.T = v; if (cyc.exp) { cyc.exp = null; } newCycle(); tape = []; resetStats(); show(); } });
    api.slider({ id: 'mj-szilard-engine-q', label: '칸막이 위치 q (왼쪽 몫)', min: 0.1, max: 0.9, step: 0.05, value: st.q, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.q = v; cyc.exp = null; newCycle(); tape = []; resetStats(); show(); } });
    var g1 = api.group();
    var names = ['① 칸막이 넣기', '② 측정', '③ 팽창', '④ 칸막이 빼기', '⑤ 기억 지우기'];
    var B = names.map(function (n, i) { return api.button(n, function () { doStage(i); }, { parent: g1, primary: true }); });
    var g2 = api.group();
    var bFree = api.button('측정 없이 팽창', function () { if (cyc.stage === 1) { startExpand(true); show(); } }, { parent: g2 });
    var bAuto = api.button('자동 순환', function (b) { auto = !auto; b.setAttribute('aria-pressed', auto); b.textContent = auto ? '자동 순환 멈춤' : '자동 순환'; if (auto) { if (cyc.measured && !cyc.done) tape.pop(); newCycle(); if (api.reduced) { for (var k = 0; k < 200 && oneCycleFast(); k++); auto = false; b.textContent = '자동 순환'; b.setAttribute('aria-pressed', 'false'); } else loop.play(); } show(); }, { parent: g2, toggle: true });
    var bSkip = api.button('지우기 빼먹기', function (b) { st.skipErase = !st.skipErase; b.setAttribute('aria-pressed', st.skipErase); cyc.exp = null; newCycle(); tape = []; resetStats(); show(); }, { parent: g2, toggle: true });
    var bPause = api.button('멈춤', function (b) { paused = !paused; b.textContent = paused ? '재개' : '멈춤'; if (paused) loop.pause(); else loop.play(); }, { parent: g2 });
    function doStage(i) {
      if (cyc.done) { newCycle(); }
      if (i === 0 && cyc.stage === 0) insert();
      else if (i === 1 && cyc.stage === 1) measure();
      else if (i === 2 && cyc.stage === 2) { startExpand(false); if (api.reduced) runExpand(1e9); }
      else if (i === 3 && cyc.stage === 4) removePart();
      else if (i === 4 && cyc.stage === 5 && cyc.measured && !st.skipErase) erase();
      show();
    }
    function enable() {
      var s = cyc.done ? 0 : cyc.stage, full = tape.length >= NSLOT;
      B[0].disabled = !(s === 0) || auto; B[1].disabled = !(s === 1) || full || auto; B[2].disabled = !(s === 2) || auto;
      B[3].disabled = !(s === 4) || auto; B[4].disabled = !(s === 5 && cyc.measured && !st.skipErase && !cyc.done) || auto;
      bFree.disabled = !(s === 1) || auto;
    }

    // ── 그리기
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.8 : 0.6; }, label: '열원 위의 한 분자 상자, 단계별 장부, 평균 일의 그래프' });
    var ctx = cv.ctx;
    function txt(T, s, x, y, col, al, size, bold) { ctx.fillStyle = col || T.figInk; ctx.textAlign = al || 'left'; ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T.fontBody; ctx.fillText(s, x, y); }
    function f3(v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(3); }
    function show() {
      var k = kT(), e = 1.380649e-23 * st.T * Math.LN2;
      rE.set((e * 1e21).toFixed(2) + '×10⁻²¹ J');
      rN.set(stats.n + '회' + (stats.nu ? ' (측정 없이 ' + stats.nu + '회, 평균 일 ' + f3(stats.Wu / stats.nu / k) + ')' : ''));
      rW.set(stats.n ? f3(stats.W / stats.n) + ' k_BT' : '–');
      rT.set(f3(Math.LN2 * HS(st.q)) + ' k_BT');
      rNet.set(st.skipErase ? '(지우지 않음)' : (stats.n ? f3(stats.E / stats.n) + ' k_BT' : '–'));
      enable(); draw();
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, wide = w >= 560;
      ctx.clearRect(0, 0, w, h);
      var A, L, G;
      if (wide) { A = { x: 10, y: 34, w: w * 0.4, h: h * 0.52 }; L = { x: w * 0.44 + 6, y: 8, w: w * 0.56 - 14, h: h * 0.5 }; G = { x: 46, y: h * 0.66 + 4, w: w - 60, h: h * 0.34 - 34 }; }
      else { A = { x: 10, y: 34, w: w - 20, h: h * 0.32 }; L = { x: 8, y: A.y + A.h + 8, w: w - 16, h: h * 0.3 }; G = { x: 46, y: L.y + L.h + 40, w: w - 60, h: h - (L.y + L.h + 40) - 26 }; }
      drawBox(T, A); drawLedger(T, L); drawGraph(T, G);
    }
    function drawBox(T, A) {
      var bh = A.h - 74, bw = Math.min(A.w, bh / LY), x0 = A.x + (A.w - bw) / 2, y0 = A.y + 4, sx = bw / LX, sy = (bh) / LY;
      // 기억 테이프
      var cw = Math.min(26, bw / NSLOT - 3);
      txt(T, '기억 칸', x0, A.y - 18, T.figAmber, 'left', 12, true);
      for (var i = 0; i < NSLOT; i++) {
        var cx = x0 + 52 + i * (cw + 3); if (cx + cw > x0 + bw + 40) break;
        ctx.fillStyle = T.figSoftAmber; ctx.fillRect(cx, A.y - 32, cw, 20); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1; ctx.strokeRect(cx, A.y - 32, cw, 20);
        if (tape[i]) txt(T, tape[i], cx + cw / 2, A.y - 17, T.figInk, 'center', 13, true);
      }
      ctx.fillStyle = T.figPaper; ctx.fillRect(x0, y0, bw, bh); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.strokeRect(x0, y0, bw, bh);
      ctx.fillStyle = T.figSoftRed; ctx.fillRect(x0 - 4, y0 + bh, bw + 8, 12); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1; ctx.strokeRect(x0 - 4, y0 + bh, bw + 8, 12);
      txt(T, '열원 T = ' + st.T + ' K', x0, y0 + bh + 26, T.figRed, 'left', 12);
      // q 자리 표시
      var qx = x0 + st.q * bw; ctx.strokeStyle = T.figMuted; ctx.setLineDash([2, 3]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(qx, y0 - 6); ctx.lineTo(qx, y0); ctx.stroke(); ctx.setLineDash([]);
      txt(T, 'q', qx, y0 - 8, T.figMuted, 'center', 11);
      if (cyc.xp !== null) {
        var px = x0 + cyc.xp * sx; ctx.strokeStyle = T.figInk; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(px, y0); ctx.lineTo(px, y0 + bh); ctx.stroke();
        if (cyc.stage === 3) txt(T, cyc.side === 'L' ? '→' : '←', px + (cyc.side === 'L' ? 4 : -4), y0 + 14, T.figInk, cyc.side === 'L' ? 'left' : 'right', 14);
      }
      // 분자와 자취
      if (!cyc.exp && !auto) { trail.push([mol.x, mol.y]); if (trail.length > 24) trail.shift(); } else trail = [];
      ctx.strokeStyle = T.figBlue; ctx.globalAlpha = 0.35; ctx.lineWidth = 1; ctx.beginPath();
      trail.forEach(function (p, j) { var X = x0 + p[0] * sx, Y = y0 + bh - p[1] * sy; if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(x0 + mol.x * sx, y0 + bh - mol.y * sy, 5, 0, 7); ctx.fill();
      // 이번 순환의 일(추를 들어 올린 높이)
      var Wk = cyc.W[2] / kT();
      txt(T, '이번 순환 W = ' + f3(Wk) + ' k_BT', x0, y0 + bh + 44, T.figGreen, 'left', 12, true);
      var msg = '';
      if (tape.length >= NSLOT && (cyc.done || cyc.stage <= 1)) msg = '기억 칸이 가득 찼다 — 지우지 않으면 더 돌릴 수 없다';
      else if (cyc.free && cyc.stage >= 4) msg = '측정 없이 놓아 줌: 자유 팽창, 일 0';
      else if (cyc.stage === 3) msg = '팽창 중 — 칸막이에 부딪힌 에너지를 더하는 중';
      if (msg) txt(T, msg, A.x, y0 + bh + 62, T.figRed, 'left', 12);
    }
    function drawLedger(T, L) {
      var cols = [0, 0.42, 0.62, 0.82], heads = ['단계 (k_BT, 비트)', 'W 꺼냄', 'Q 받음', '기억 ΔH_S'], rows = ['① 칸막이 넣기', '② 측정', '③ 팽창', '④ 칸막이 빼기', '⑤ 지우기', '합'];
      var rh = (L.h - 22) / 7, k = kT();
      heads.forEach(function (hd, j) { txt(T, hd, L.x + cols[j] * L.w + (j ? 44 : 0), L.y + 14, T.figInk, j ? 'right' : 'left', 12, true); });
      var cur = cyc.done ? 6 : cyc.stage, sumW = 0, sumQ = 0, sumH = 0;
      for (var r = 0; r < 6; r++) {
        var y = L.y + 22 + rh * (r + 1);
        if (r === 5) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L.x, y - rh * 0.7); ctx.lineTo(L.x + L.w, y - rh * 0.7); ctx.stroke(); }
        var reached = r < 5 ? reachedStage(r) : (cur >= 5);
        txt(T, rows[r], L.x, y, reached ? T.figInk : T.figMuted, 'left', 12, r === 5);
        if (!reached) continue;
        var W = r < 5 ? cyc.W[r] / (r === 2 ? k : 1) : sumW, Q = r < 5 ? cyc.Q[r] / (r === 2 ? k : 1) : sumQ, H = r === 1 ? cyc.H[1] : (r === 4 ? -cyc.H[1] : 0);
        if (r < 5) { sumW += W; sumQ += Q; sumH += H; }
        if (r === 5) { W = sumW; Q = sumQ; H = sumH; }
        txt(T, f3(W), L.x + cols[1] * L.w + 44, y, T.figGreen, 'right', 12);
        txt(T, f3(Q), L.x + cols[2] * L.w + 44, y, T.figRed, 'right', 12);
        txt(T, (H > 1e-9 ? '+' : '') + f3(H), L.x + cols[3] * L.w + 44, y, T.figAmber, 'right', 12);
      }
      var yb = L.y + 22 + rh * 7 + 4, q = st.q, side = cyc.side;
      var th = side ? 'k_BT ln(1/' + (side === 'L' ? 'q' : '(1−q)') + ') = ' + Math.log(1 / (side === 'L' ? q : 1 - q)).toFixed(3) + ' k_BT (분자 ' + (side === 'L' ? '왼쪽' : '오른쪽') + ')' : '분자 쪽에 따라 k_BT ln(1/q) 또는 k_BT ln(1/(1−q))';
      txt(T, '③ 이론: ' + th, L.x, yb, T.figMuted, 'left', 11);
    }
    function reachedStage(r) {
      if (cyc.done) return r === 1 ? cyc.measured : (r === 4 ? !!cyc.erased : true);
      if (r === 0) return cyc.stage >= 1; if (r === 1) return cyc.stage >= 2 && cyc.measured; if (r === 2) return cyc.stage >= 3; if (r === 3) return cyc.stage >= 5; return false;
    }
    function drawGraph(T, G) {
      var hn = Math.LN2 * HS(st.q), ymin = -0.4, ymax = Math.max(1, 1.7 * hn + 0.3), n = Math.max(20, stats.n);
      function PX(i) { return G.x + i / n * G.w; }
      function PY(v) { return G.y + G.h - (v - ymin) / (ymax - ymin) * G.h; }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(G.x, G.y); ctx.lineTo(G.x, G.y + G.h); ctx.lineTo(G.x + G.w, G.y + G.h); ctx.stroke();
      ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(G.x, PY(0)); ctx.lineTo(G.x + G.w, PY(0)); ctx.stroke();
      txt(T, '0', G.x - 4, PY(0) + 4, T.figInk, 'right', 11);
      ctx.strokeStyle = T.figBlue; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(G.x, PY(hn)); ctx.lineTo(G.x + G.w, PY(hn)); ctx.stroke(); ctx.setLineDash([]);
      txt(T, hn.toFixed(2), G.x - 4, PY(hn) + 4, T.figBlue, 'right', 11);
      txt(T, '평균 (k_BT): ⟨W⟩ 초록 · 지우기 더한 알짜 빨강 · 이론 파랑', G.x, G.y - 8, T.figInk, 'left', 11);
      txt(T, '순환 수 (0 ~ ' + n + ')', G.x + G.w, G.y + G.h + 14, T.figMuted, 'right', 11);
      ['w', 'e'].forEach(function (key) {
        ctx.strokeStyle = key === 'w' ? T.figGreen : T.figRed; ctx.lineWidth = 2; ctx.beginPath(); var first = true;
        hist.forEach(function (p) { if (p[key] === null) return; var X = PX(p.n), Y = PY(Math.max(ymin, Math.min(ymax, p[key]))); if (first) { ctx.moveTo(X, Y); first = false; } else ctx.lineTo(X, Y); });
        ctx.stroke();
      });
    }

    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      if (auto) { for (var k = 0; k < 3; k++) if (!oneCycleFast()) break; }
      else if (cyc.exp) runExpand(Math.ceil(cyc.exp.left > 0 ? 150000 / Math.sqrt(kT()) * dt / 3 : 0));
      else { for (var j = 0; j < 4; j++) stepMol(dtStep() * 1.5); }
      show();
    });
    newCycle(); resetStats();
    api.onResize(show);
    show();
  },
});
