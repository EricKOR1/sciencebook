/* 식물생리학 6 ⑧: 과실 저장고 실험대 — 열매마다 자가 촉매 성숙 모형 dE/dt = s + V E²/(K² + E²) − δ(E − C) 를 두고,
   열매들이 저장고 공기 C 를 공유(dC/dt = φ Σ δ(E − C) − λC)할 때의 연쇄 성숙과 1-MCP 처리 뒤의 회복을 본다 */
Sims.register('mj-fruit-store-cascade', {
  title: '과실 저장고 실험대 — 공기를 나눠 쓰는 열매들의 연쇄 성숙과 1-MCP',
  caption: '‘시작’을 누른 뒤 ‘익은 열매 하나 넣기’나 ‘에틸렌 펄스’를 눌러 보자. 먼저 넘어간 열매가 내는 에틸렌이 저장고 공기 C 에 쌓이고, 공기는 다른 열매로 다시 들어가(구획 공유) 그 열매들의 문턱을 넘기면 연쇄적으로 익는다. ' +
    '환기 λ 를 키우거나 열매 수를 줄이면 연쇄가 멈추는지, 1-MCP 를 익기 전·후에 처리했을 때 결과가 어떻게 다른지, 시간이 지나 수용체가 새로 만들어지면(회복) 다시 익기 시작하는지 확인해 보자. ' +
    '오른쪽 위 속도 균형 도시는 가장 덜 성숙한 열매의 생산 곡선(공기에서 들어오는 δC 포함)과 제거 직선 δE 로, 교점이 셋이면 쌍안정, 하나면 한 상태뿐이다. ' +
    '모형(상대 단위, K = 1): 열매마다 발달 정도가 달라 V 에 0.9 ~ 1.1 배를 곱했다. 열매 하나의 부피는 공기의 φ = 0.01 배, 1-MCP 는 V 를 0.6 배로 낮추고 그 효과가 시간 상수 15 로 사라진다고 두었다. ' +
    '온도는 효소 반응인 생산(s, V)과 성숙 진행에만 Q10 = 2 로 곱했고, 확산 손실 δ 와 환기 λ 는 물리 과정이라 그대로 두었다. 열매 색은 하류의 성숙 진행(세포벽 분해·색소 합성)을 나타내며 되돌아가지 않는다.',
  init: function (api) {
    var NMAX = 12, PHI = 0.01, TAU_R = 15, TMAX = 100;
    var DEF = { V: 1.0, s: 0.02, d: 0.4, lam: 0.2, n: 6, ps: 0.8, pl: 2, T: 20 };
    var st = { V: DEF.V, s: DEF.s, d: DEF.d, lam: DEF.lam, n: DEF.n, ps: DEF.ps, pl: DEF.pl, T: DEF.T };
    var E = [], R = [], C = 0, t = 0, tm = null, pulseEnd = -1, hist = [];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.66; }, label: '저장고의 열매와 공기, 속도 균형 도시, 에틸렌 시간 경과' });
    var ctx = cv.ctx;
    var rT = api.readout('시간 ');
    var rC = api.readout('저장고 공기 C ');
    var rN = api.readout('익은 열매 ');
    var rF = api.readout('가장 덜 성숙한 열매의 교점 ');

    var g1 = api.group();
    var sV = api.slider({ parent: g1, id: 'mj-fruit-store-cascade-v', label: '발달 단계 V', min: 0.5, max: 2.5, step: 0.05, value: st.V, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.V = v; redraw(); } });
    var sS = api.slider({ parent: g1, id: 'mj-fruit-store-cascade-s', label: '체계 1 기본 생산 s', min: 0, max: 0.06, step: 0.005, value: st.s, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.s = v; redraw(); } });
    var sD = api.slider({ parent: g1, id: 'mj-fruit-store-cascade-d', label: '확산 손실 δ (열매 크기 · 껍질)', min: 0.2, max: 0.6, step: 0.01, value: st.d, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.d = v; redraw(); } });
    var g2 = api.group();
    var sL = api.slider({ parent: g2, id: 'mj-fruit-store-cascade-lam', label: '저장고 환기 λ', min: 0.02, max: 1, step: 0.01, value: st.lam, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.lam = v; redraw(); } });
    var sN = api.slider({ parent: g2, id: 'mj-fruit-store-cascade-n', label: '열매 수', min: 2, max: NMAX, step: 1, value: st.n, format: function (v) { return v.toFixed(0); }, onInput: function (v) { setN(v); } });
    var sTe = api.slider({ parent: g2, id: 'mj-fruit-store-cascade-temp', label: '온도 (°C)', min: 0, max: 30, step: 1, value: st.T, format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.T = v; redraw(); } });
    var g3 = api.group();
    var sPs = api.slider({ parent: g3, id: 'mj-fruit-store-cascade-ps', label: '펄스 세기 (공기 C)', min: 0.1, max: 2, step: 0.05, value: st.ps, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.ps = v; } });
    var sPl = api.slider({ parent: g3, id: 'mj-fruit-store-cascade-pl', label: '펄스 길이', min: 0.5, max: 8, step: 0.5, value: st.pl, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.pl = v; } });
    var g4 = api.group();
    var bPlay = api.button('시작', function () { if (L.wanted) { L.pause(); setPlay(false); } else { if (t >= TMAX) reset(); L.play(); setPlay(true); } }, { parent: g4, primary: true });
    api.button('처음으로', function () { L.pause(); setPlay(false); reset(); }, { parent: g4 });
    api.button('익은 열매 하나 넣기', function () { var k = st.n - 1; E[k] = 2.6; R[k] = 1; mark('익은 열매'); redraw(); }, { parent: g4 });
    api.button('에틸렌 펄스', function () { pulseEnd = t + st.pl; C = Math.max(C, st.ps); mark('펄스'); redraw(); }, { parent: g4 });
    api.button('1-MCP 처리', function () { tm = t; mark('1-MCP'); redraw(); }, { parent: g4 });
    api.button('처음 값', function () {
      sV.set(DEF.V); sS.set(DEF.s); sD.set(DEF.d); sL.set(DEF.lam); sN.set(DEF.n); sTe.set(DEF.T); sPs.set(DEF.ps); sPl.set(DEF.pl);
      L.pause(); setPlay(false); reset();
    }, { parent: g4 });
    var marks = [];
    function mark(lab) { marks.push([t, lab]); }
    function setPlay(p) { bPlay.textContent = p ? '멈춤' : '시작'; }
    function fs(v, n) { var s = v.toFixed(n); if (+s === 0) s = (0).toFixed(n); return v < 0 && +s !== 0 ? s.replace('-', '−') : s; }
    function fac(i, n) { return n > 1 ? 0.9 + 0.2 * i / (n - 1) : 1; }
    function q10() { return Math.pow(2, (st.T - 20) / 10); }
    function mcp(tt) { return tm === null || tt < tm ? 0 : Math.exp(-(tt - tm) / TAU_R); }
    function Vi(i, tt) { return st.V * fac(i, st.n) * q10() * (1 - 0.4 * mcp(tt)); }
    function hill(x) { return x * x / (1 + x * x); }
    // 고정점(열매 하나, 공기 C 를 입력으로): q s + δC + V h(E) − δE = 0
    function roots(V, Cin) {
      var f = function (x) { return q10() * st.s + st.d * Cin + V * hill(x) - st.d * x; };
      var out = [], N = 1200, xm = 8, prev = f(0);
      for (var k = 1; k <= N; k++) {
        var x = xm * k / N, v = f(x);
        if (prev === 0 || prev * v < 0) { var lo = x - xm / N, hi = x; for (var j = 0; j < 50; j++) { var m = 0.5 * (lo + hi); if (f(lo) * f(m) <= 0) hi = m; else lo = m; } out.push(0.5 * (lo + hi)); }
        prev = v;
      }
      return out;
    }
    function lowState(i) { var r = roots(Vi(i, 0), 0); return r.length ? r[0] : 0.05; }
    function reset() {
      t = 0; C = 0; tm = null; pulseEnd = -1; marks = []; hist = [];
      for (var i = 0; i < NMAX; i++) { E[i] = i < st.n ? lowState(i) : 0; R[i] = 0; }
      record(); update();
    }
    function setN(v) {
      var old = st.n; st.n = v;
      for (var i = old; i < v; i++) { E[i] = lowState(i); R[i] = 0; }
      hist = []; record(); redraw();
    }
    function record() { var row = { t: t, C: C, E: E.slice(0, st.n) }; hist.push(row); }
    function deriv(Ev, Cv, tt, out) {
      var q = q10(), flux = 0;
      for (var i = 0; i < st.n; i++) {
        var lossI = st.d * (Ev[i] - Cv);
        out[i] = q * st.s + Vi(i, tt) * hill(Ev[i]) - lossI;
        flux += lossI;
      }
      out[st.n] = PHI * flux - st.lam * Cv;
    }
    var k1 = [], k2 = [], k3 = [], k4 = [], tmpE = [];
    function step(h) {
      var n = st.n, i;
      deriv(E, C, t, k1);
      for (i = 0; i < n; i++) tmpE[i] = E[i] + 0.5 * h * k1[i];
      deriv(tmpE, C + 0.5 * h * k1[n], t + 0.5 * h, k2);
      for (i = 0; i < n; i++) tmpE[i] = E[i] + 0.5 * h * k2[i];
      deriv(tmpE, C + 0.5 * h * k2[n], t + 0.5 * h, k3);
      for (i = 0; i < n; i++) tmpE[i] = E[i] + h * k3[i];
      deriv(tmpE, C + h * k3[n], t + h, k4);
      for (i = 0; i < n; i++) {
        E[i] = Math.max(0, E[i] + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
        R[i] = Math.min(1, R[i] + h * q10() * 0.08 * hill(E[i]) * (1 - R[i]));
      }
      C = Math.max(0, C + h / 6 * (k1[n] + 2 * k2[n] + 2 * k3[n] + k4[n]));
      t += h;
      if (t < pulseEnd) C = Math.max(C, st.ps);
    }
    var acc = 0;
    var L = api.loop(function (dt) {
      if (!(dt > 0)) return;
      var adv = dt * 5;   // 1 초에 상대 시간 5
      while (adv > 1e-9 && t < TMAX) { var h = Math.min(0.02, adv); step(h); adv -= h; acc += h; if (acc >= 0.25) { acc = 0; record(); } }
      if (t >= TMAX) { record(); L.pause(); setPlay(false); }
      update();
    });
    L.pause();

    function minIdx() { return 0; }
    function redraw() { update(); }
    function update() {
      var ripe = 0; for (var i = 0; i < st.n; i++) if (R[i] > 0.5) ripe++;
      rT.set(t.toFixed(1));
      rC.set(C.toFixed(3) + (t < pulseEnd ? ' (펄스 중)' : ''));
      rN.set(ripe + ' / ' + st.n);
      var r = roots(Vi(minIdx(), t), C);
      rF.set(r.length === 3 ? '셋 (쌍안정)' : r.length === 1 ? '하나' : r.length + '개');
      draw();
    }

    function axes(T, r, x0, x1, y0, y1, xt, yt, xlab, ylab, xf, yf) {
      var Lx = r.x + 42, Rr = r.x + r.w - 10, Tp = r.y + 24, B = r.y + r.h - 32;
      var sx = function (v) { return Lx + (v - x0) / (x1 - x0) * (Rr - Lx); };
      var sy = function (v) { return B - (v - y0) / (y1 - y0) * (B - Tp); };
      ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.textAlign = 'center';
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(sx(v), Tp); ctx.lineTo(sx(v), B); ctx.stroke(); ctx.fillText(xf(v), sx(v), B + 14); });
      ctx.textAlign = 'right';
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(Lx, sy(v)); ctx.lineTo(Rr, sy(v)); ctx.stroke(); ctx.fillText(yf(v), Lx - 5, sy(v) + 4); });
      ctx.strokeStyle = T.figInk; ctx.strokeRect(Lx, Tp, Rr - Lx, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(ylab, Lx, r.y + 14);
      ctx.textAlign = 'right'; ctx.fillText(xlab, Rr, B + 28);
      return { sx: sx, sy: sy, L: Lx, R: Rr, Tp: Tp, B: B };
    }
    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var w = cv.w, h = cv.h;
      if (w < 560) {
        store(T, { x: 0, y: 0, w: w, h: h * 0.27 });
        balance(T, { x: 0, y: h * 0.27, w: w, h: h * 0.33 });
        series(T, { x: 0, y: h * 0.6, w: w, h: h * 0.4 });
      } else {
        store(T, { x: 0, y: 0, w: w * 0.5, h: h * 0.46 });
        balance(T, { x: w * 0.5, y: 0, w: w * 0.5, h: h * 0.46 });
        series(T, { x: 0, y: h * 0.46, w: w, h: h * 0.54 });
      }
    }
    function store(T, r) {
      var bx = r.x + 16, by = r.y + 26, bw = r.w - 32, bh = r.h - 44;
      ctx.fillStyle = T.figSoftTeal; ctx.fillRect(bx, by, bw, bh);
      ctx.globalAlpha = Math.min(0.85, C / 1.2); ctx.fillStyle = T.figSoftAmber; ctx.fillRect(bx, by, bw, bh); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('저장고 (공기 색: 에틸렌 C)', bx, r.y + 16);
      // 환기 화살표
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2;
      var ay = by + 14; ctx.beginPath(); ctx.moveTo(bx + bw - 28, ay); ctx.lineTo(bx + bw + 8, ay); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx + bw + 8, ay); ctx.lineTo(bx + bw + 2, ay - 4); ctx.lineTo(bx + bw + 2, ay + 4); ctx.closePath(); ctx.fillStyle = T.figBlue; ctx.fill();
      ctx.fillStyle = T.figBlue; ctx.textAlign = 'right'; ctx.font = '11px ' + T.fontBody; ctx.fillText('환기 λ', bx + bw - 32, ay + 4);
      var n = st.n, cols = Math.min(n, 6), rows = Math.ceil(n / 6);
      var cell = Math.min((bw - 20) / cols, (bh - 30) / rows), rad = Math.min(cell * 0.36, 20);
      for (var i = 0; i < n; i++) {
        var c = i % 6, rr = Math.floor(i / 6);
        var cx = bx + 10 + (c + 0.5) * (bw - 20) / cols, cy = by + 30 + (rr + 0.5) * cell;
        ctx.fillStyle = T.figGreen; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 2 * Math.PI); ctx.fill();
        ctx.globalAlpha = R[i]; ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 2 * Math.PI); ctx.fill(); ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 2 * Math.PI); ctx.stroke();
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(cx, cy - rad); ctx.lineTo(cx + 3, cy - rad - 6); ctx.stroke();
        ctx.fillStyle = T.paper; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillText(String(i + 1), cx, cy + 4);
      }
    }
    function balance(T, r) {
      var Vmin = Vi(minIdx(), t);
      var a = axes(T, r, 0, 3.5, 0, 1.6, [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5], [0, 0.4, 0.8, 1.2, 1.6], '열매 속 에틸렌 E', '속도 — 열매 1(가장 덜 성숙)', function (v) { return String(v); }, function (v) { return String(v); });
      ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.Tp, a.R - a.L, a.B - a.Tp); ctx.clip();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a.sx(0), a.sy(0)); ctx.lineTo(a.sx(3.5), a.sy(st.d * 3.5)); ctx.stroke();
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.6; ctx.beginPath();
      for (var k = 0; k <= 200; k++) { var x = 3.5 * k / 200, y = q10() * st.s + st.d * C + Vmin * hill(x); if (k) ctx.lineTo(a.sx(x), a.sy(y)); else ctx.moveTo(a.sx(x), a.sy(y)); }
      ctx.stroke();
      var rts = roots(Vmin, C);
      rts.forEach(function (x, j) {
        var stable = rts.length === 1 || j !== 1;
        ctx.fillStyle = stable ? T.figInk : T.paper; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(a.sx(x), a.sy(st.d * x), 5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      });
      ctx.restore();
      // 열매 1 의 현재 E
      var xe = Math.min(E[0], 3.5);
      ctx.fillStyle = T.figGreen; ctx.beginPath(); ctx.moveTo(a.sx(xe), a.B - 2); ctx.lineTo(a.sx(xe) - 6, a.B + 8); ctx.lineTo(a.sx(xe) + 6, a.B + 8); ctx.closePath(); ctx.fill();
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figRed; ctx.fillText('생산 (δC 포함)', a.L + 6, a.Tp + 14);
      ctx.fillStyle = T.figInk; ctx.fillText('제거 δE', a.L + 6, a.Tp + 28);
      ctx.fillStyle = T.figGreen; ctx.fillText('▲ 지금의 E', a.L + 6, a.Tp + 42);
    }
    function series(T, r) {
      var ymax = 3;
      var a = axes(T, r, 0, TMAX, 0, ymax, [0, 20, 40, 60, 80, 100], [0, 1, 2, 3], '시간 (상대 단위)', '열매 속 에틸렌 E (실선) · 저장고 공기 C (점선)', function (v) { return String(v); }, function (v) { return String(v); });
      if (hist.length < 2) {
        ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('‘시작’을 누르면 시간 경과가 그려진다', (a.L + a.R) / 2, (a.Tp + a.B) / 2);
        return;
      }
      ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.Tp, a.R - a.L, a.B - a.Tp); ctx.clip();
      // 펄스·1-MCP 표시
      marks.forEach(function (m, mi) {
        ctx.strokeStyle = T.figMuted; ctx.setLineDash([2, 3]); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(a.sx(m[0]), a.Tp); ctx.lineTo(a.sx(m[0]), a.B); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(m[1], a.sx(m[0]) + 3, a.Tp + 12 + 13 * (mi % 4));
      });
      var n = hist[hist.length - 1].E.length;
      for (var i = 0; i < n; i++) {
        var u = n > 1 ? i / (n - 1) : 0;
        ctx.strokeStyle = u < 0.5 ? T.figGreen : T.figRed; ctx.globalAlpha = 0.45 + 0.55 * Math.abs(u - 0.5) * 2; ctx.lineWidth = 1.8; ctx.beginPath();
        var started = false;
        hist.forEach(function (p) { if (i >= p.E.length) return; var X = a.sx(p.t), Y = a.sy(Math.min(ymax, p.E[i])); if (started) ctx.lineTo(X, Y); else { ctx.moveTo(X, Y); started = true; } });
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]); ctx.beginPath();
      hist.forEach(function (p, k) { var X = a.sx(p.t), Y = a.sy(Math.min(ymax, p.C)); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = T.paper;
      [['초록: 덜 성숙한 열매', T.figGreen, 14], ['빨강: 더 성숙한 열매', T.figRed, 28], ['점선: 공기 C', T.figAmber, 42]].forEach(function (q) {
        ctx.strokeText(q[0], a.R - 6, a.Tp + q[2]); ctx.fillStyle = q[1]; ctx.fillText(q[0], a.R - 6, a.Tp + q[2]);
      });
    }
    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    reset();
  }
});
