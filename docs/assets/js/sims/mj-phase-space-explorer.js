/* 고전역학 2 진동: 위상 공간과 2차원 궤적 탐색기 — (가) 감쇠 진동자 (나) 큰 진폭 진자 (다) 2차원 진동자(리사주 도형) */
Sims.register('mj-phase-space-explorer', {
  title: '위상 공간과 2차원 궤적 탐색기 — 타원, 나선, 분리선, 리사주 도형',
  caption: '위의 단추로 세 모드를 고른다. (가) 1차원 진동자: 오른쪽 위상 공간을 눌러 처음 상태를 고르고 감쇠 β/ω₀를 바꾸면, 감쇠가 없을 때의 타원(이 축에서는 원)이 약감쇠에서는 시계 방향 나선으로, 임계·과감쇠에서는 진동 없이 원점으로 들어가는 곡선으로 바뀌고 에너지 막대 E/E₀가 함께 준다. (나) 큰 진폭 진자: 처음 각 θ₀에서 가만히 놓은 진자의 궤적을 에너지 등고선과 분리선(빨강) 위에 그리고, 정확한 주기 T/T₀ = 2K(sin(θ₀/2))/π 를 1 + θ₀²/16 과 비교한다. θ₀ 가 180°에 가까우면 궤적이 분리선에 붙고 주기가 길어진다. (다) 2차원 진동자: 진동수 비 ω_y/ω_x 와 위상차 δ를 바꾸면 리사주 도형이 그려지고, 비가 유리수 p/q 이면 공통 주기 뒤 닫히며 √2 이면 상자를 채워 간다. 단위는 ω₀ = 1(또는 ω_x = 1), m = k = 1이고, 운동 방정식은 4차 룽게–쿠타법으로 적분한다.',
  init: function (api) {
    var TAU = 2 * Math.PI;
    var st = { mode: 'osc', beta: 0.1, x0: 1, v0: 0, th0: 120, ratio: 2 / 3, irr: false, delta: Math.PI / 2, t: 0 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.52; }, label: '시간 그래프와 위상 공간 궤적' });
    var ctx = cv.ctx;

    // ── 모드 단추
    var gm = api.group();
    var modes = [['osc', '(가) 1차원 감쇠 진동자'], ['pend', '(나) 큰 진폭 진자'], ['liss', '(다) 2차원 진동자']];
    var mBtns = modes.map(function (m) {
      return api.button(m[1], function () { setMode(m[0]); }, { parent: gm, toggle: true });
    });

    // ── 읽기 값 (모드별)
    function ro(label) { var r = api.readout(label); r.el = api.readouts.lastChild; return r; }
    var R = {
      osc: [ro('경우'), ro('Q = ω₀/2β'), ro('E / E₀')],
      pend: [ro('정확한 T / T₀'), ro('근사 1 + θ₀²/16'), ro('운동')],
      liss: [ro('진동수 비 ω_y : ω_x'), ro('궤적'), ro('공통 주기')],
    };

    // ── 조작부 (모드별)
    function lab(s) { return s.input.parentNode; }
    var C = { osc: [], pend: [], liss: [] };
    var sB = api.slider({ id: 'mj-phase-space-explorer-beta', label: '감쇠 β / ω₀', min: 0, max: 1.5, step: 0.01, value: st.beta,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.beta = v; resetOsc(); } });
    C.osc.push(lab(sB));
    var gO = api.group(); C.osc.push(gO);
    api.button('감쇠 없음', function () { sB.set(0); }, { parent: gO });
    api.button('Q = 5 (β = 0.1)', function () { sB.set(0.1); }, { parent: gO });
    api.button('임계 (β = 1)', function () { sB.set(1); }, { parent: gO });
    api.button('과감쇠 (β = 1.5)', function () { sB.set(1.5); }, { parent: gO });
    var sT = api.slider({ id: 'mj-phase-space-explorer-theta', label: '처음 각 θ₀ (°, 가만히 놓음)', min: 1, max: 179, step: 1, value: st.th0,
      format: function (v) { return v.toFixed(0) + '°'; }, onInput: function (v) { st.th0 = v; resetPend(); } });
    C.pend.push(lab(sT));
    var gP = api.group(); C.pend.push(gP);
    [10, 60, 90, 150, 170].forEach(function (d) { api.button(d + '°', function () { sT.set(d); }, { parent: gP }); });
    var sR = api.slider({ id: 'mj-phase-space-explorer-ratio', label: '진동수 비 ω_y / ω_x', min: 0.5, max: 3, step: 0.01, value: st.ratio,
      format: function (v) { return st.irr ? '√2 ≈ 1.414' : v.toFixed(2); }, onInput: function (v) { if (!setting) st.irr = false; st.ratio = v; resetLiss(); } });
    var sD = api.slider({ id: 'mj-phase-space-explorer-delta', label: '위상차 δ', min: 0, max: Math.PI, step: Math.PI / 48, value: st.delta,
      format: function (v) { return (v / Math.PI).toFixed(2) + 'π'; }, onInput: function (v) { st.delta = v; resetLiss(); } });
    C.liss.push(lab(sR), lab(sD));
    var gL = api.group(); C.liss.push(gL);
    var setting = false;
    [['1/1', 1], ['1/2', 0.5], ['2/3', 2 / 3], ['3/4', 0.75], ['√2', Math.SQRT2]].forEach(function (b) {
      api.button(b[0], function () { setting = true; st.irr = b[0] === '√2'; sR.set(b[1]); if (st.irr) st.ratio = Math.SQRT2; setting = false; resetLiss(); }, { parent: gL });
    });
    var gC = api.group();
    var playBtn = api.button('일시 정지', function () { if (loop.wanted) { loop.pause(); } else { loop.play(); } updPlay(); }, { parent: gC, primary: true });
    api.button('처음부터', function () { reset(); }, { parent: gC });
    function updPlay() { playBtn.textContent = loop.wanted ? '일시 정지' : '재생'; }

    // ── 계산
    function rk4(f, y, h) {
      var k1 = f(y), y2 = [], i, n = y.length;
      for (i = 0; i < n; i++) y2[i] = y[i] + h / 2 * k1[i];
      var k2 = f(y2); for (i = 0; i < n; i++) y2[i] = y[i] + h / 2 * k2[i];
      var k3 = f(y2); for (i = 0; i < n; i++) y2[i] = y[i] + h * k3[i];
      var k4 = f(y2), out = [];
      for (i = 0; i < n; i++) out[i] = y[i] + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
      return out;
    }
    var OSC_T = 30, OSC_H = 0.01, osc = [];
    function resetOsc() {
      var b = st.beta, y = [st.x0, st.v0];
      osc = [y];
      var f = function (s) { return [s[1], -2 * b * s[1] - s[0]]; };
      for (var i = 0; i < OSC_T / OSC_H; i++) { y = rk4(f, y, OSC_H); osc.push(y); }
      st.t = startT(); draw();
    }
    function ellK(k) {   // 제1종 완전 타원 적분 (산술–기하 평균)
      var a = 1, g = Math.sqrt(1 - k * k);
      for (var i = 0; i < 40; i++) { var a2 = (a + g) / 2; g = Math.sqrt(a * g); a = a2; }
      return Math.PI / (2 * a);
    }
    var pend = [], pendT = 0;
    function resetPend() {
      var th = st.th0 * Math.PI / 180;
      pendT = 4 * ellK(Math.sin(th / 2));
      var n = 2000, h = pendT / n, y = [th, 0];
      pend = [y];
      var f = function (s) { return [s[1], -Math.sin(s[0])]; };
      for (var i = 0; i < n; i++) { y = rk4(f, y, h); pend.push(y); }
      st.t = startT(); draw();
    }
    function frac(r) {   // 분모 ≤ 100 인 기약 분수
      for (var q = 1; q <= 100; q++) { var p = Math.round(r * q); if (Math.abs(p / q - r) < 1e-6) { var g = gcd(p, q); return [p / g, q / g]; } }
      return null;
    }
    function gcd(a, b) { return b ? gcd(b, a % b) : a; }
    var lissP = null;
    function resetLiss() { lissP = st.irr ? null : frac(st.ratio); st.t = startT(); draw(); }
    function startT() {   // 움직임 줄이기: 최종 상태를 바로 보인다
      if (!api.reduced) return 0;
      return st.mode === 'osc' ? OSC_T : st.mode === 'pend' ? pendT * 0.999 : (lissP ? TAU * lissP[1] : 80 * TAU);
    }
    function reset() { if (st.mode === 'osc') resetOsc(); else if (st.mode === 'pend') resetPend(); else resetLiss(); }

    function setMode(m) {
      st.mode = m;
      mBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', modes[i][0] === m ? 'true' : 'false'); });
      Object.keys(C).forEach(function (k) { C[k].forEach(function (e) { e.style.display = k === m ? '' : 'none'; }); });
      Object.keys(R).forEach(function (k) { R[k].forEach(function (r) { r.el.style.display = k === m ? '' : 'none'; }); });
      reset();
    }

    // ── 그리기 도우미
    function fr(T, x, y, w, h) {
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h);
    }
    function txt(T, s, x, y, al, col, bold) {
      ctx.fillStyle = col || T.figInk; ctx.font = (bold ? '600 ' : '') + '12px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.fillText(s, x, y);
    }
    function layout() {
      var W = cv.w, H = cv.h, nar = W < 560;
      if (nar) { var sN = Math.min(W - 70, H * 0.52); return { nar: true, A: { x: 40, y: 22, w: W - 52, h: H * 0.3 }, B: { x: (W - sN) / 2 + 10, y: 22 + H * 0.3 + 52, s: sN } }; }
      var s = Math.min(H - 50, W * 0.42);
      return { nar: false, A: { x: 46, y: 24, w: W - s - 130, h: H - 60 }, B: { x: W - s - 40, y: 18, s: s } };
    }

    function draw() {
      var T = api.tokens();
      ctx.clearRect(0, 0, cv.w, cv.h);
      if (st.mode === 'osc') drawOsc(T); else if (st.mode === 'pend') drawPend(T); else drawLiss(T);
    }

    function drawOsc(T) {
      var L = layout(), A = L.A, B = L.B, n = Math.min(osc.length - 1, Math.round(st.t / OSC_H));
      var E0 = st.x0 * st.x0 + st.v0 * st.v0 || 1, E = (osc[n][0] * osc[n][0] + osc[n][1] * osc[n][1]) / E0;
      // 시간 그래프
      var bw = L.nar ? 0 : 0;
      var xm = 1.6;
      var X = function (t) { return A.x + t / OSC_T * A.w; }, Y = function (v) { return A.y + A.h / 2 - v / xm * A.h / 2; };
      fr(T, A.x, A.y, A.w, A.h);
      ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(A.x, Y(0)); ctx.lineTo(A.x + A.w, Y(0)); ctx.stroke();
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (var k = 0; k <= 30; k += 10) ctx.fillText(String(k), X(k), A.y + A.h + 13);
      ctx.textAlign = 'right'; [-1, 0, 1].forEach(function (v) { ctx.fillText(v < 0 ? '−1' : String(v), A.x - 4, Y(v) + 4); });
      txt(T, 'x(t)', A.x + 4, A.y - 6, 'left', T.figInk, true);
      txt(T, 't (단위 1/ω₀)', A.x + A.w, A.y + A.h + 26, 'right', T.figMuted);
      if (st.beta < 1 && st.beta > 0) {
        var a0 = Math.sqrt(st.x0 * st.x0 + Math.pow((st.v0 + st.beta * st.x0) / Math.sqrt(1 - st.beta * st.beta), 2));
        ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
        [1, -1].forEach(function (s) { ctx.beginPath(); for (var t = 0; t <= OSC_T; t += 0.2) { var yy = Y(s * a0 * Math.exp(-st.beta * t)); if (t === 0) ctx.moveTo(X(t), yy); else ctx.lineTo(X(t), yy); } ctx.stroke(); });
        ctx.setLineDash([]);
      }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      for (var i = 0; i <= n; i += 2) { var p = osc[i]; if (i === 0) ctx.moveTo(X(i * OSC_H), Y(p[0])); else ctx.lineTo(X(i * OSC_H), Y(p[0])); }
      ctx.stroke();
      // 에너지 막대
      var ex = L.nar ? A.x + A.w - 18 : A.x + A.w + 20, ey = L.nar ? B.y : A.y, eh = L.nar ? B.s : A.h;
      ctx.fillStyle = T.figPanel; ctx.fillRect(ex, ey, 16, eh); fr(T, ex, ey, 16, eh);
      ctx.fillStyle = T.figAmber; ctx.fillRect(ex, ey + eh * (1 - Math.min(E, 1)), 16, eh * Math.min(E, 1));
      txt(T, 'E/E₀', ex + 8, ey + eh + 14, 'center', T.figMuted);
      // 위상 공간
      var pm = 1.6, s = L.nar ? B.s : B.s, bx = L.nar ? B.x - 20 : B.x;
      var PX = function (v) { return bx + (v + pm) / (2 * pm) * s; }, PY = function (v) { return B.y + (pm - v) / (2 * pm) * s; };
      fr(T, bx, B.y, s, s);
      ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(bx, PY(0)); ctx.lineTo(bx + s, PY(0)); ctx.moveTo(PX(0), B.y); ctx.lineTo(PX(0), B.y + s); ctx.stroke();
      ctx.setLineDash([3, 4]); ctx.strokeStyle = T.figLine;
      var r0 = Math.sqrt(E0);
      ctx.beginPath(); ctx.arc(PX(0), PY(0), r0 / (2 * pm) * s, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2; ctx.beginPath();
      for (i = 0; i <= n; i++) { p = osc[i]; if (i === 0) ctx.moveTo(PX(p[0]), PY(p[1])); else ctx.lineTo(PX(p[0]), PY(p[1])); }
      ctx.stroke();
      p = osc[n];
      ctx.beginPath(); ctx.arc(PX(p[0]), PY(p[1]), 5.5, 0, TAU); ctx.fillStyle = T.figRed; ctx.fill();
      ctx.beginPath(); ctx.arc(PX(st.x0), PY(st.v0), 3.5, 0, TAU); ctx.fillStyle = T.figInk; ctx.fill();
      txt(T, '위상 공간 (x, p/mω₀) — 눌러서 처음 상태 고르기', bx, B.y - 5, 'left', T.figInk, true);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('x', bx + s - 4, PY(0) - 4);
      ctx.textAlign = 'left'; ctx.fillText('p/mω₀', PX(0) + 4, B.y + 12);
      ctx.fillText('점선: 처음 에너지의 궤적', bx + 4, B.y + s - 6);
      geomB = { x: bx, y: B.y, s: s, pm: pm };
      var b = st.beta;
      R.osc[0].set(b === 0 ? '감쇠 없음 (닫힌 궤적)' : b < 1 ? '약감쇠 (나선)' : b === 1 ? '임계 감쇠' : '과감쇠');
      R.osc[1].set(b === 0 ? '∞' : (1 / (2 * b)).toFixed(2));
      R.osc[2].set(E.toFixed(3));
    }
    var geomB = null;
    cv.canvas.addEventListener('pointerdown', function (e) {
      if (st.mode !== 'osc' || !geomB) return;
      var r = cv.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, g = geomB;
      if (x < g.x || x > g.x + g.s || y < g.y || y > g.y + g.s) return;
      st.x0 = Math.max(-1.5, Math.min(1.5, (x - g.x) / g.s * 2 * g.pm - g.pm));
      st.v0 = Math.max(-1.5, Math.min(1.5, g.pm - (y - g.y) / g.s * 2 * g.pm));
      resetOsc(); if (!api.reduced) { loop.play(); updPlay(); }
    });

    var CONT = [0.2, 0.5, 0.8, 1.2, 1.5, 1.8, 2.5, 3.0];
    function drawPend(T) {
      var L = layout(), A = L.A, B = L.B;
      var n = pend.length - 1, i = Math.round(((st.t % pendT) / pendT) * n), p = pend[i];
      // 왼쪽: 진자 그림
      var cx = A.x + A.w / 2, cy = A.y + A.h * 0.42, len = Math.min(A.w, A.h) * 0.38;
      ctx.strokeStyle = T.figLine; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.arc(cx, cy, len, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy + len + 10); ctx.stroke(); ctx.setLineDash([]);
      var th0 = st.th0 * Math.PI / 180;
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, len, Math.PI / 2 - th0, Math.PI / 2 + th0); ctx.stroke();
      var bxp = cx + len * Math.sin(p[0]), byp = cy + len * Math.cos(p[0]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(bxp, byp); ctx.stroke();
      ctx.beginPath(); ctx.arc(bxp, byp, 9, 0, TAU); ctx.fillStyle = T.figBlue; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, 3, 0, TAU); ctx.fillStyle = T.figInk; ctx.fill();
      txt(T, '주황 호: 진폭 ±θ₀', A.x + 4, A.y + A.h - 4, 'left', T.figMuted);
      // 오른쪽: 위상 평면
      var s = B.s, bx = L.nar ? B.x - 20 : B.x, thm = 1.15 * Math.PI, wm = 2.6;
      var PX = function (v) { return bx + (v + thm) / (2 * thm) * s; }, PY = function (v) { return B.y + (wm - v) / (2 * wm) * s; };
      fr(T, bx, B.y, s, s);
      ctx.save(); ctx.beginPath(); ctx.rect(bx, B.y, s, s); ctx.clip();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx, PY(0)); ctx.lineTo(bx + s, PY(0)); ctx.moveTo(PX(0), B.y); ctx.lineTo(PX(0), B.y + s); ctx.stroke();
      function contour(e, col, w) {
        ctx.strokeStyle = col; ctx.lineWidth = w;
        [1, -1].forEach(function (sg) {
          ctx.beginPath(); var on = false;
          for (var j = 0; j <= 400; j++) {
            var th = -thm + 2 * thm * j / 400, q = 2 * (e - (1 - Math.cos(th)));
            if (q < 0) { on = false; continue; }
            var xx = PX(th), yy = PY(sg * Math.sqrt(q));
            if (!on) { ctx.moveTo(xx, yy); on = true; } else ctx.lineTo(xx, yy);
          }
          ctx.stroke();
        });
      }
      CONT.forEach(function (e) { contour(e, T.figLine, 1); });
      contour(2, T.figRed, 2.2);
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.4; ctx.beginPath();
      for (var j = 0; j <= i; j++) { var q = pend[j]; if (j === 0) ctx.moveTo(PX(q[0]), PY(q[1])); else ctx.lineTo(PX(q[0]), PY(q[1])); }
      if (st.t >= pendT) { for (j = i; j <= n; j++) { q = pend[j]; ctx.lineTo(PX(q[0]), PY(q[1])); } }
      ctx.stroke();
      ctx.beginPath(); ctx.arc(PX(p[0]), PY(p[1]), 5.5, 0, TAU); ctx.fillStyle = T.figRed; ctx.fill();
      [-Math.PI, Math.PI].forEach(function (th) { ctx.beginPath(); ctx.arc(PX(th), PY(0), 4.5, 0, TAU); ctx.fillStyle = T.figPaper; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.stroke(); });
      ctx.beginPath(); ctx.arc(PX(0), PY(0), 4, 0, TAU); ctx.fillStyle = T.figInk; ctx.fill();
      ctx.restore();
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('−π', PX(-Math.PI), B.y + s + 13); ctx.fillText('0', PX(0), B.y + s + 13); ctx.fillText('π', PX(Math.PI), B.y + s + 13);
      txt(T, 'θ–θ̇/ω₀ 평면 (빨강: 분리선)', bx, B.y - 5, 'left', T.figInk, true);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText('θ', bx + s - 4, PY(0) - 4);
      var ex = 2 * ellK(Math.sin(th0 / 2)) / Math.PI;
      R.pend[0].set(ex.toFixed(4));
      R.pend[1].set((1 + th0 * th0 / 16).toFixed(4));
      R.pend[2].set(st.th0 < 30 ? '거의 조화 진동 (타원)' : '왕복 (닫힌 고리, 분리선 안쪽)');
    }

    function drawLiss(T) {
      var L = layout(), A = L.A, B = L.B, rr = st.irr ? Math.SQRT2 : st.ratio;
      var Tc = lissP ? TAU * lissP[1] : Infinity;      // ω_x = 1: 공통 주기 = q·T_x
      var tmax = Math.min(st.t, isFinite(Tc) ? Tc : 80 * TAU);
      // 왼쪽: x(t), y(t)
      var hh = (A.h - 20) / 2, win = 4 * TAU;
      var t0 = Math.max(0, st.t - win);
      [['x(t) = cos t', function (t) { return Math.cos(t); }, T.figBlue, A.y], ['y(t) = cos(ω_y t − δ)', function (t) { return Math.cos(rr * t - st.delta); }, T.figGreen, A.y + hh + 20]].forEach(function (g) {
        fr(T, A.x, g[3], A.w, hh);
        ctx.strokeStyle = g[2]; ctx.lineWidth = 2; ctx.beginPath();
        for (var j = 0; j <= 300; j++) { var t = t0 + win * j / 300, xx = A.x + j / 300 * A.w, yy = g[3] + hh / 2 - g[1](t) * hh * 0.42; if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
        ctx.stroke();
        txt(T, g[0], A.x + 4, g[3] + 13, 'left', g[2], true);
      });
      txt(T, '시간 창: 최근 4T_x', A.x + A.w, A.y + A.h + 14, 'right', T.figMuted);
      // 오른쪽: 리사주
      var s = B.s, bx = L.nar ? B.x - 20 : B.x, m = 10;
      var PX = function (v) { return bx + m + (v + 1) / 2 * (s - 2 * m); }, PY = function (v) { return B.y + m + (1 - v) / 2 * (s - 2 * m); };
      fr(T, bx, B.y, s, s);
      ctx.strokeStyle = T.figLine; ctx.setLineDash([3, 4]); ctx.strokeRect(PX(-1), PY(1), PX(1) - PX(-1), PY(-1) - PY(1)); ctx.setLineDash([]);
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = isFinite(Tc) ? 2 : 1.2; ctx.beginPath();
      var N = Math.max(2, Math.ceil(tmax / 0.02));
      for (var j = 0; j <= N; j++) { var t = tmax * j / N, X = PX(Math.cos(t)), Y = PY(Math.cos(rr * t - st.delta)); if (j === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
      ctx.stroke();
      var tc = st.t;
      ctx.beginPath(); ctx.arc(PX(Math.cos(tc)), PY(Math.cos(rr * tc - st.delta)), 5.5, 0, TAU); ctx.fillStyle = T.figRed; ctx.fill();
      txt(T, '궤적 (x, y) — 점선 상자 −1 ~ 1', bx, B.y - 5, 'left', T.figInk, true);
      if (lissP) {
        R.liss[0].set(lissP[0] + ' : ' + lissP[1] + ' (ω_x : ω_y = ' + lissP[1] + ' : ' + lissP[0] + ')');
        R.liss[1].set(st.t >= Tc ? '닫힌 곡선 (한 바퀴 완성)' : '닫힌다 — 그리는 중');
        R.liss[2].set(lissP[1] + 'T_x = ' + lissP[0] + 'T_y' + (lissP[1] > 10 ? ' (길다)' : ''));
      } else {
        R.liss[0].set('√2 (무리수)');
        R.liss[1].set('닫히지 않고 상자를 채워 감');
        R.liss[2].set('없음');
      }
    }

    // ── 시간 진행
    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      if (st.mode === 'osc') { st.t += dt * 4; if (st.t > OSC_T) { st.t = OSC_T; } }
      else if (st.mode === 'pend') st.t += dt * 2.5;
      else {
        st.t += dt * 2.5;
        if (!lissP && st.t > 80 * TAU) st.t = 0;
        if (lissP && st.t > 3 * TAU * lissP[1] + 20 * TAU) st.t = TAU * lissP[1];
      }
      draw();
    });
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    setMode('osc');
    if (api.reduced) loop.pause();
    updPlay();
  },
});
