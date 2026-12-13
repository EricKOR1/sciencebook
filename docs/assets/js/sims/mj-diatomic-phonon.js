/* 고체물리학 3 ④: 이원자 사슬 포논 탐색기 — 원자 운동, 분산 곡선 위의 점, q 와 q − 2π/a 겹쳐 보기, 상태 밀도, 틈 안의 에바네센트파
   단위: M₂ = 1, 기준 힘 상수 K₀ = 1, a = 1. ω 는 √(K₀/M₂), q 는 π/a, 군속도는 a√(K₀/M₂) 단위.
   운동 방정식(원고 ④): M₁ü_n = K(w_n + w_{n−1} − 2u_n), M₂ẅ_n = K(u_{n+1} + u_n − 2w_n), u_n = U e^{i(qna − ωt)}, w_n = W e^{i(qna − ωt)}. */
(function () {
  // ── 계산(그림·검산 스크립트와 같은 식) ──
  function branches(qa, M1, M2, K) {
    var s = 1 / M1 + 1 / M2, d = s * s - 4 * Math.pow(Math.sin(qa / 2), 2) / (M1 * M2), r = Math.sqrt(Math.max(d, 0));
    return [Math.sqrt(Math.max(K * (s - r), 0)), Math.sqrt(K * (s + r))];
  }
  // 고유 벡터 (U, W) — 복소수 [re, im]. 두 행 중 크기가 큰 쪽의 영공간을 쓴다
  function eigvec(qa, w, M1, M2, K) {
    var c = Math.cos(qa), sn = Math.sin(qa);
    // 1행: (2K − M1ω²)U − K(1 + e^{−iqa})W = 0  →  (U, W) = (K(1 + e^{−iqa}), 2K − M1ω²)
    var a1 = [K * (1 + c), -K * sn], b1 = [2 * K - M1 * w * w, 0];
    // 2행: −K(1 + e^{iqa})U + (2K − M2ω²)W = 0  →  (U, W) = (2K − M2ω², K(1 + e^{iqa}))
    var a2 = [2 * K - M2 * w * w, 0], b2 = [K * (1 + c), K * sn];
    var n1 = Math.hypot(a1[0], a1[1]) + Math.hypot(b1[0], b1[1]), n2 = Math.hypot(a2[0], a2[1]) + Math.hypot(b2[0], b2[1]);
    var U = n1 >= n2 ? a1 : a2, W = n1 >= n2 ? b1 : b2;
    if (n1 < 1e-12 && n2 < 1e-12) { U = [1, 0]; W = [0, 0]; }
    var m = Math.max(Math.hypot(U[0], U[1]), Math.hypot(W[0], W[1]));
    return { U: [U[0] / m, U[1] / m], W: [W[0] / m, W[1] / m] };
  }
  // 틈 안의 진동수: e^{iqa} = λ (실수, 음수), |λ| < 1
  function evanescent(w, M1, M2, K) {
    var s = (2 * K * (M1 + M2) * w * w - M1 * M2 * w * w * w * w) / (4 * K * K);
    if (s <= 1) return null;
    var eta = Math.acosh(Math.sqrt(s)), lam = -Math.exp(-2 * eta);
    var U = 1, W = (2 * K - M1 * w * w) / (K * (1 + 1 / lam));
    var m = Math.max(Math.abs(U), Math.abs(W));
    return { lam: lam, U: U / m, W: W / m };
  }
  var CALC = { branches: branches, eigvec: eigvec, evanescent: evanescent };

  Sims.register('mj-diatomic-phonon', {
    _calc: CALC,
    title: '이원자 사슬 포논 탐색기',
    caption: '질량 비 M₁/M₂, 힘 상수 K, 파수 q 를 바꾸고 음향·광학 가지를 골라 보자. 위 창은 원자 16개(세포 8개)의 실제 움직임이고(큰 파란 원 = 무거운 원자 M₁, 작은 주황 원 = 가벼운 원자 M₂), '
      + '아래 왼쪽은 분산 곡선 위의 현재 점, 아래 오른쪽은 같은 세로축의 상태 밀도 g(ω) 히스토그램이다. ‘q ∓ 2π/a 겹쳐 보기’를 켜면 파수 q 와 q ∓ 2π/a 의 연속 곡선(실선·점선)이 원자 자리에서 만나 두 파수가 같은 운동임을 보여 준다. '
      + '‘틈 안의 진동수’를 고르면 사슬 왼쪽 끝을 그 진동수로 흔들 때 진폭이 세포마다 같은 비로 줄어드는 에바네센트파(이웃 세포는 반대 부호)가 나온다. '
      + '가까운 이웃 용수철만 있는 1차원 조화 사슬이고, 변위는 보기 쉽게 크게 그렸다. ω 는 √(K₀/M₂) 단위(K₀ 는 K = 1 일 때의 힘 상수), q 는 π/a 단위이다.',
    init: function (api) {
      var st = { r: 3, K: 1, q: 0.3, br: 0, mode: 'wave', trans: false, over: false, gf: 0.5, t: 0 };
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.66; }, label: '이원자 사슬의 원자 운동, 분산 곡선, 상태 밀도' });
      var ctx = cv.ctx;
      var sR = api.slider({ id: 'mj-diatomic-phonon-ratio', label: '질량 비 M₁/M₂', min: 1, max: 10, step: 0.01, value: st.r,
        format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.r = v; dosCache = null; update(); } });
      var sK = api.slider({ id: 'mj-diatomic-phonon-k', label: '힘 상수 K (상대값)', min: 0.5, max: 2, step: 0.01, value: st.K,
        format: function (v) { return v.toFixed(2) + ' K₀'; }, onInput: function (v) { st.K = v; dosCache = null; update(); } });
      var sQ = api.slider({ id: 'mj-diatomic-phonon-q', label: '파수 q', min: -3, max: 3, step: 0.01, value: st.q,
        format: function (v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(2) + ' π/a'; }, onInput: function (v) { st.q = v; if (st.mode !== 'wave') setMode('wave'); update(); } });
      var sG = api.slider({ id: 'mj-diatomic-phonon-gap', label: '틈 안의 진동수 (아래 끝 → 위 끝)', min: 0.02, max: 0.98, step: 0.01, value: st.gf,
        format: function (v) { return Math.round(v * 100) + ' %'; }, onInput: function (v) { st.gf = v; if (st.mode !== 'gap') setMode('gap'); update(); } });
      var gB = api.group();
      var bAc = api.button('음향 가지', function () { st.br = 0; setMode('wave'); }, { toggle: true, pressed: true, parent: gB });
      var bOp = api.button('광학 가지', function () { st.br = 1; setMode('wave'); }, { toggle: true, pressed: false, parent: gB });
      var bGap = api.button('틈 안의 진동수', function () { setMode('gap'); }, { toggle: true, pressed: false, parent: gB });
      var gV = api.group();
      var bTr = api.button('세로 변위로 바꿔 보기', function () { st.trans = !st.trans; if (!st.trans) st.over = false; sync(); draw(); }, { toggle: true, pressed: false, parent: gV });
      var bOv = api.button('q ∓ 2π/a 겹쳐 보기', function () { st.over = !st.over; if (st.over) st.trans = true; sync(); draw(); }, { toggle: true, pressed: false, parent: gV });
      var playBtn = api.button('멈춤', function () { if (loop.playing) { loop.pause(); playBtn.textContent = '재생'; if (st.mode === 'gap') { st.t = 0; draw(); } } else { loop.play(); playBtn.textContent = '멈춤'; } }, { parent: gV });
      var gP = api.group();
      function preset(r) { st.r = r; sR.set(r); st.r = r; dosCache = null; update(); }
      api.button('M₁/M₂ = 1', function () { preset(1); }, { parent: gP });
      api.button('M₁/M₂ = 2 (활동 A)', function () { preset(2); }, { parent: gP });
      api.button('Cl/Na 질량 비 (예제 5)', function () { preset(35.45 / 22.99); }, { parent: gP });
      var rW = api.readout('진동수 ω'), rVg = api.readout('군속도 dω/dq'), rA = api.readout('진폭 비 W/U'), rGap = api.readout('틈의 아래·위 끝');

      function setMode(m) { if (m === 'gap' && st.mode !== 'gap') { st.trans = true; if (!loop.playing) st.t = 0; } st.mode = m; sync(); update(); }
      function sync() {
        bAc.setAttribute('aria-pressed', st.mode === 'wave' && st.br === 0 ? 'true' : 'false');
        bOp.setAttribute('aria-pressed', st.mode === 'wave' && st.br === 1 ? 'true' : 'false');
        bGap.setAttribute('aria-pressed', st.mode === 'gap' ? 'true' : 'false');
        bTr.setAttribute('aria-pressed', st.trans ? 'true' : 'false');
        bOv.setAttribute('aria-pressed', st.over ? 'true' : 'false');
      }
      function M1() { return st.r; }
      function gapEdges() { var lo = Math.sqrt(2 * st.K / Math.max(M1(), 1)), hi = Math.sqrt(2 * st.K); return [Math.min(lo, hi), Math.max(lo, hi)]; }
      function cur() {
        var qa = st.q * Math.PI, w;
        if (st.mode === 'gap') {
          var g = gapEdges(); w = g[0] + (g[1] - g[0]) * st.gf;
          return { w: w, ev: evanescent(w, M1(), 1, st.K) };
        }
        w = branches(qa, M1(), 1, st.K)[st.br];
        return { w: w, v: eigvec(qa, w, M1(), 1, st.K) };
      }
      var dosCache = null;
      function dos() {
        if (dosCache) return dosCache;
        var NB = 90, top = branches(0, M1(), 1, st.K)[1] * 1.04, h = new Array(NB).fill(0), N = 6000;
        for (var i = 0; i < N; i++) {
          var qa = -Math.PI + 2 * Math.PI * (i + 0.5) / N, b = branches(qa, M1(), 1, st.K);
          for (var j = 0; j < 2; j++) { var k = Math.floor(b[j] / top * NB); if (k >= 0 && k < NB) h[k]++; }
        }
        var ref = 0; for (i = 1; i < 8; i++) ref += h[i]; ref = Math.max(ref / 7, 1);
        dosCache = { h: h.map(function (x) { return x / ref; }), top: top, NB: NB };
        return dosCache;
      }
      function vgroup() {
        var hq = 1e-4, a = branches((st.q + hq) * Math.PI, M1(), 1, st.K)[st.br], b = branches((st.q - hq) * Math.PI, M1(), 1, st.K)[st.br];
        return (a - b) / (2 * hq * Math.PI);
      }
      function update() {
        var c = cur(), g = gapEdges();
        rGap.set(g[0].toFixed(3) + ' · ' + g[1].toFixed(3) + ' √(K₀/M₂)' + (st.r === 1 ? ' (틈 없음)' : ''));
        if (st.mode === 'gap') {
          rW.set(c.w.toFixed(3) + ' √(K₀/M₂) (틈 안)');
          rVg.set(c.ev ? '진행파 없음 — 세포마다 진폭 × ' + c.ev.lam.toFixed(3).replace('-', '−') : '틈이 닫혀 있다');
          rA.set(c.ev ? (c.ev.W / c.ev.U).toFixed(3).replace('-', '−') + ' (실수)' : '—');
        } else {
          rW.set(c.w.toFixed(3) + ' √(K₀/M₂)');
          rVg.set(vgroup().toFixed(3) + ' a√(K₀/M₂)');
          var U = c.v.U, W = c.v.W, du = U[0] * U[0] + U[1] * U[1];
          if (du < 1e-10) rA.set('U = 0 (가벼운 원자만 움직임)');
          else {
            var re = (W[0] * U[0] + W[1] * U[1]) / du, im = (W[1] * U[0] - W[0] * U[1]) / du;
            var mag = Math.hypot(re, im), ph = Math.atan2(im, re) * 180 / Math.PI;
            rA.set('|W/U| = ' + mag.toFixed(3) + ', 위상차 ' + (Math.abs(ph) < 0.05 ? '0' : ph.toFixed(1)) + '°');
          }
        }
        draw();
      }
      // ── 그리기 ──
      function layout() {
        var W = cv.w, H = cv.h;
        if (W < 560) return { a: { x: 0, y: 0, w: W, h: H * 0.42 }, b: { x: 0, y: H * 0.44, w: W * 0.66, h: H * 0.56 }, c: { x: W * 0.66, y: H * 0.44, w: W * 0.34, h: H * 0.56 } };
        return { a: { x: 0, y: 0, w: W, h: H * 0.44 }, b: { x: 0, y: H * 0.46, w: W * 0.68, h: H * 0.54 }, c: { x: W * 0.68, y: H * 0.46, w: W * 0.32, h: H * 0.54 } };
      }
      function cre(z, ph) { return z[0] * Math.cos(ph) - z[1] * Math.sin(ph); }   // Re[z e^{iph}]
      function drawChain(T, r) {
        var L = r.x + 22, R = r.x + r.w - 22, yc = r.y + r.h * 0.56, sp = (R - L) / 15.6, amp = st.trans ? Math.min(r.h * 0.3, sp * 1.1) : sp * 0.32;
        var c = cur(), wt = c.w * st.t;
        ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
        var head = st.mode === 'gap' ? '틈 안의 진동수: 왼쪽 끝을 흔들면 안쪽으로 줄어든다(에바네센트파)' : (st.br ? '광학 가지' : '음향 가지') + ' — q = ' + (st.q < 0 ? '−' : '') + Math.abs(st.q).toFixed(2) + ' π/a';
        ctx.fillText(head, L, r.y + 16);
        if (st.trans) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('가로 변위를 세로로 그림', R, r.y + 16); }
        ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L - 10, yc); ctx.lineTo(R + 10, yc); ctx.stroke();
        var disp = [];
        for (var j = 0; j < 16; j++) {
          var n = j >> 1, heavy = (j % 2 === 0), d;
          if (st.mode === 'gap') {
            if (!c.ev) d = 0; else d = (heavy ? c.ev.U : c.ev.W) * Math.pow(c.ev.lam, n) * Math.cos(wt);
          } else {
            d = cre(heavy ? c.v.U : c.v.W, st.q * Math.PI * n - wt);
          }
          disp.push(d);
        }
        // 겹쳐 보기: 무거운 원자 곡선 Re[U e^{i(qx − ωt)}], 가벼운 원자 곡선 Re[W e^{−iqa/2} e^{i(qx − ωt)}] (x 는 a 단위, 원자 j 는 x = j/2)
        if (st.over && st.mode === 'wave') {
          var qs = [st.q, st.q - 2 * Math.sign(st.q || 1)];
          [0, 1].forEach(function (k) {
            var qq = qs[k] * Math.PI;
            [[c.v.U, T.figBlue, 0], [c.v.W, T.figAmber, 1]].forEach(function (e) {
              // 가벼운 원자(x = n + 1/2) 곡선의 계수는 W e^{−iq′a/2} (q′ = q 또는 q ∓ 2π/a)
              var z = e[0], ph0 = -qq / 2, coef = e[2] ? [z[0] * Math.cos(ph0) - z[1] * Math.sin(ph0), z[0] * Math.sin(ph0) + z[1] * Math.cos(ph0)] : z;
              ctx.strokeStyle = e[1]; ctx.lineWidth = k ? 1.2 : 1.6; ctx.setLineDash(k ? [5, 4] : []);
              ctx.beginPath();
              for (var i = 0; i <= 600; i++) { var x = -0.15 + 7.8 * i / 600; var y = cre(coef, qq * x - wt); ctx[i ? 'lineTo' : 'moveTo'](L + x * 2 * sp, yc - amp * y); }
              ctx.stroke(); ctx.setLineDash([]);
            });
          });
          ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.font = '11px ' + T.fontBody;
          ctx.fillText('실선: q,  점선: q ' + (st.q >= 0 ? '−' : '+') + ' 2π/a  (파랑 = 무거운 원자, 주황 = 가벼운 원자)', L, r.y + r.h - 6);
        }
        for (j = 0; j < 16; j++) {
          var heavy2 = (j % 2 === 0), x0 = L + j * sp, x = st.trans ? x0 : x0 + amp * disp[j], y = st.trans ? yc - amp * disp[j] : yc;
          if (!st.trans) { ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, yc - 14); ctx.lineTo(x0, yc + 14); ctx.stroke(); }
          ctx.fillStyle = heavy2 ? T.figSoftBlue : T.figSoftAmber; ctx.strokeStyle = heavy2 ? T.figBlue : T.figAmber; ctx.lineWidth = 1.6;
          var rad = heavy2 ? Math.min(11, sp * 0.36) : Math.min(7, sp * 0.24);
          ctx.beginPath(); ctx.arc(x, y, rad, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        }
        if (st.mode === 'gap') {
          ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L - 18, yc - 18); ctx.lineTo(L - 18, yc + 18); ctx.stroke();
          ctx.fillStyle = T.figRed; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('흔드는 끝', L - 18, yc + 32);
        }
      }
      function drawDisp(T, r) {
        var L = r.x + 46, R = r.x + r.w - 8, Tp = r.y + 22, B = r.y + r.h - 34;
        var top = dos().top, qmin = -3, qmax = 3;
        var sx = function (q) { return L + (q - qmin) / (qmax - qmin) * (R - L); }, sy = function (w) { return B - w / top * (B - Tp); };
        ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('분산 곡선 ω(q)', r.x + 8, r.y + 12);
        var g = gapEdges();
        if (g[1] - g[0] > 1e-6) { ctx.fillStyle = T.figSoftAmber; ctx.fillRect(L, sy(g[1]), R - L, sy(g[0]) - sy(g[1])); }
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, Tp); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();
        ctx.strokeStyle = T.rule; ctx.setLineDash([4, 4]);
        [-1, 1].forEach(function (q) { ctx.beginPath(); ctx.moveTo(sx(q), Tp); ctx.lineTo(sx(q), B); ctx.stroke(); });
        ctx.setLineDash([]);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
        [-3, -2, -1, 0, 1, 2, 3].forEach(function (q) { ctx.fillText(q === 0 ? '0' : (q < 0 ? '−' : '') + Math.abs(q), sx(q), B + 13); });
        ctx.textAlign = 'right';
        for (var wv = 0; wv <= top; wv += top > 3 ? 1 : 0.5) ctx.fillText(wv.toFixed(1), L - 4, sy(wv) + 4);
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('q (π/a)', (L + R) / 2, B + 28);
        ctx.save(); ctx.translate(r.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('ω (√(K₀/M₂))', 0, 0); ctx.restore();
        for (var b = 0; b < 2; b++) {
          [[-3, -1, 0.35], [-1, 1, 1], [1, 3, 0.35]].forEach(function (sg) {
            ctx.globalAlpha = sg[2]; ctx.strokeStyle = b ? T.figRed : T.figBlue; ctx.lineWidth = sg[2] === 1 ? 2.4 : 1.6;
            ctx.beginPath();
            for (var i = 0; i <= 200; i++) { var q = sg[0] + (sg[1] - sg[0]) * i / 200; ctx[i ? 'lineTo' : 'moveTo'](sx(q), sy(branches(q * Math.PI, M1(), 1, st.K)[b])); }
            ctx.stroke();
          });
        }
        ctx.globalAlpha = 1;
        var c = cur();
        if (st.mode === 'gap') {
          ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(L, sy(c.w)); ctx.lineTo(R, sy(c.w)); ctx.stroke(); ctx.setLineDash([]);
        } else {
          ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(sx(st.q), sy(c.w), 5.5, 0, 2 * Math.PI); ctx.fill();
          if (st.over) { var q2 = st.q - 2 * Math.sign(st.q || 1); if (q2 >= -3 && q2 <= 3) { ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(sx(q2), sy(c.w), 5.5, 0, 2 * Math.PI); ctx.stroke(); } }
        }
        ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted; ctx.fillText('첫째 영역', sx(0), Tp - 6);
      }
      function drawDos(T, r) {
        var L = r.x + 8, R = r.x + r.w - 10, Tp = r.y + 22, B = r.y + r.h - 34, d = dos();
        var sy = function (w) { return B - w / d.top * (B - Tp); }, gmax = 6;
        ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('상태 밀도 g(ω)', L, r.y + 12);
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, Tp); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();
        ctx.fillStyle = T.figViolet; ctx.globalAlpha = 0.55; ctx.lineWidth = 1;
        for (var k = 0; k < d.NB; k++) {
          var w0 = d.top * k / d.NB, w1 = d.top * (k + 1) / d.NB, len = Math.min(d.h[k] / gmax, 1) * (R - L);
          if (len > 0) ctx.fillRect(L, sy(w1), len, sy(w0) - sy(w1));
        }
        ctx.globalAlpha = 1;
        var c = cur();
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(L, sy(c.w)); ctx.lineTo(R, sy(c.w)); ctx.stroke();
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText('상대값(긴 막대는 자름)', (L + R) / 2, B + 14);
      }
      function draw() {
        var T = api.tokens(), P = layout();
        ctx.clearRect(0, 0, cv.w, cv.h);
        drawChain(T, P.a); drawDisp(T, P.b); drawDos(T, P.c);
      }
      var loop = api.loop(function (dt) { if (!(dt > 0)) return; st.t += dt * 1.6; draw(); });
      api.onResize(draw);
      sync(); update();
      if (api.reduced) { loop.pause(); playBtn.textContent = '재생'; st.t = 0.4; draw(); }
      else loop.play();
    },
  });
})();
