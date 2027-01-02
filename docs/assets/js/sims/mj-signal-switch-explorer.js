/* 세포생물학 7 신호망 스위치 탐색기: 양성 되먹임 모형(속도 균형·분기 도표·이력 궤적·x(t))과 골드베터–코슐런드 순환(r–x 곡선·유효 힐 계수) */
Sims.register('mj-signal-switch-explorer', {
  title: '신호망 스위치 탐색기 — 양성 되먹임의 쌍안정·이력과 영차 초민감성',
  caption: '양성 되먹임 모드: dx/dt = s + k_f·xⁿ/(1 + xⁿ) − δx (무차원). ① 속도 균형 도시에서 생성 곡선(빨강)과 제거 직선 δx(파랑)가 만나는 곳이 고정점이다(꽉 찬 점 안정, 빈 점 불안정). ② 분기 도표: 실선은 안정 가지, 점선은 불안정 가지이고, 보라 선은 지금까지 상태 점 (s, x)가 지나온 길이다. 자극 s 슬라이더를 천천히 올렸다 내리거나 [자동 쓸기]를 누르면, 올라갈 때는 s_on에서 위 가지로 뛰고 내려올 때는 s_off까지 위 가지에 머물러 이력 고리가 그려진다. ③ x(t)의 시간 경과. 원고 값(k_f = 1, n = 2, δ = 0.4)에서 s_on ≈ 0.042(x ≈ 0.22), s_off ≈ −0.110(x ≈ 1.21)이다. s < 0은 꺼짐을 강제하는 수학적 확장이며 x는 0 아래로 내려가지 않게 했다. n = 2, k_f = 1에서는 δ > 3√3/8 ≈ 0.65이면 이력이 사라진다. 골드베터–코슐런드 모드: 정류 상태 r = x(J + 1 − x)/[(1 − x)(J + x)] (J₁ = J₂ = J, r = V₁/V₂). 왼쪽은 켜는 속도 v₁ = r(1 − x)/(J + 1 − x)(빨강)와 끄는 속도 v₂ = x/(J + x)(파랑)의 균형, 오른쪽은 r에 대한 켜짐 분율 x(점선은 J = 100 기준 곡선)이며, 반응 계수 R_v = r(0.9)/r(0.1)과 유효 힐 계수 ln 81/ln R_v를 함께 보인다.',
  init: function (api) {
    var st = { mode: 'pf', kf: 1, n: 2, d: 0.4, s: 0, x: 0, t: 0, lj: -1, lr: 0, sweep: null };
    var trace = [], hist = [];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.0 : 0.74; }, label: '양성 되먹임 스위치의 속도 균형 도시, 분기 도표, 시간 경과 또는 골드베터–코슐런드 곡선' });
    var ctx = cv.ctx;

    function ro(label) { var r = api.readout(label); var span = api.readouts.lastChild; return { set: r.set, span: span }; }
    var rFp = ro('고정점 '), rX = ro('현재 x '), rS = ro('s_on / s_off '), rH = ro('이력 ');
    var rR1 = ro('r(0.1) '), rR9 = ro('r(0.9) '), rRv = ro('R_v '), rNh = ro('유효 n_H '), rXg = ro('켜짐 분율 x ');
    var pfRo = [rFp, rX, rS, rH], gkRo = [rR1, rR9, rRv, rNh, rXg];

    var gM = api.group();
    var bPf = api.button('양성 되먹임', function () { setMode('pf'); }, { parent: gM, toggle: true, pressed: true });
    var bGk = api.button('골드베터–코슐런드', function () { setMode('gk'); }, { parent: gM, toggle: true });

    var gP = api.group();
    var sKf = api.slider({ parent: gP, id: 'mj-signal-switch-explorer-kf', label: '되먹임 세기 k_f', min: 0, max: 2, step: 0.01, value: st.kf,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.kf = v; changed(true); } });
    var sN = api.slider({ parent: gP, id: 'mj-signal-switch-explorer-n', label: '힐 계수 n', min: 1, max: 4, step: 0.1, value: st.n,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.n = v; changed(true); } });
    var sD = api.slider({ parent: gP, id: 'mj-signal-switch-explorer-delta', label: '비활성화 속도 δ', min: 0.1, max: 1, step: 0.01, value: st.d,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.d = v; changed(true); } });
    var sS = api.slider({ parent: gP, id: 'mj-signal-switch-explorer-s', label: '자극 s', min: -0.1, max: 0.3, step: 0.002, value: st.s,
      format: function (v) { return mn(v.toFixed(3)); }, onInput: function (v) { st.s = v; changed(false); } });
    var gP2 = api.group(gP);
    api.button('원고 값(k_f 1, n 2, δ 0.4)', function () { stopSweep(); sKf.set(1); sN.set(2); sD.set(0.4); sS.set(0); st.x = 0; trace = []; changed(false); }, { parent: gP2, primary: true });
    api.button('되돌릴 수 있는 스위치(δ 0.6)', function () { stopSweep(); sKf.set(1); sN.set(2); sD.set(0.6); sS.set(0); st.x = 0; trace = []; changed(false); }, { parent: gP2 });
    api.button('쌍곡선(n 1)', function () { stopSweep(); sKf.set(1); sN.set(1); sD.set(0.4); sS.set(0); st.x = 0; trace = []; changed(false); }, { parent: gP2 });
    var gP3 = api.group(gP);
    var bSw = api.button('자동 쓸기(s: 올렸다 내리기)', function () { if (st.sweep) stopSweep(); else startSweep(); }, { parent: gP3, toggle: true });
    api.button('꺼짐에서 출발(x = 0)', function () { st.x = 0; changed(false); }, { parent: gP3 });
    api.button('켜짐에서 출발(x = 2)', function () { st.x = 2; changed(false); }, { parent: gP3 });
    api.button('궤적 지우기', function () { trace = []; draw(); }, { parent: gP3 });
    var bRun = api.button('멈춤', function () { if (loop.wanted) { loop.pause(); } else { loop.play(); } runLabel(); }, { parent: gP3, toggle: true, pressed: !api.reduced });

    var gG = api.group();
    var sJ = api.slider({ parent: gG, id: 'mj-signal-switch-explorer-j', label: '정규화 미카엘리스 상수 J (로그)', min: -3, max: 2, step: 0.01, value: st.lj,
      format: function (v) { return fmtJ(Math.pow(10, v)); }, onInput: function (v) { st.lj = v; draw(); } });
    var sR = api.slider({ parent: gG, id: 'mj-signal-switch-explorer-r', label: '속도 비 r = V₁/V₂ (로그)', min: -1.3, max: 1.3, step: 0.005, value: st.lr,
      format: function (v) { return fmtJ(Math.pow(10, v)); }, onInput: function (v) { st.lr = v; draw(); } });
    var gG2 = api.group(gG);
    [[-2, '0.01'], [-1, '0.1'], [0, '1'], [2, '100']].forEach(function (p) {
      api.button('J = ' + p[1], function () { sJ.set(p[0]); }, { parent: gG2 });
    });
    api.button('r = 1', function () { sR.set(0); }, { parent: gG2 });

    function mn(s) { return String(s).replace(/-/g, '−'); }
    function fmtJ(v) { return v >= 10 ? v.toFixed(0) : v >= 1 ? v.toFixed(2) : v >= 0.1 ? v.toFixed(3) : v >= 0.01 ? v.toFixed(4) : v.toPrecision(2); }
    function runLabel() { bRun.textContent = loop.wanted ? '멈춤' : '실행'; bRun.setAttribute('aria-pressed', loop.wanted ? 'true' : 'false'); }

    // ---------- 양성 되먹임 모형 ----------
    function hill(x) { if (x <= 0) return 0; var p = Math.pow(x, st.n); return p / (1 + p); }
    function f(x) { return st.s + st.kf * hill(x) - st.d * x; }
    function sOf(x) { return st.d * x - st.kf * hill(x); }
    function xMax() { return Math.max(1.5, (0.3 + st.kf) / st.d * 1.08); }
    function rk4(x, h) {
      var k1 = f(x), k2 = f(Math.max(0, x + h / 2 * k1)), k3 = f(Math.max(0, x + h / 2 * k2)), k4 = f(Math.max(0, x + h * k3));
      return Math.max(0, x + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4));
    }
    function advance(T) { var h = 0.05, n = Math.ceil(T / h); for (var i = 0; i < n; i++) st.x = rk4(st.x, T / n); }
    function fixedPoints() {
      var out = [], X = xMax() * 1.6, N = 1600, prev = f(1e-7), xp = 1e-7;
      if (st.s < 0 || (st.s === 0 && prev < 0)) out.push({ x: 0, stable: true });
      else if (st.s === 0 && prev > 0) out.push({ x: 0, stable: false });
      for (var i = 1; i <= N; i++) {
        var xx = X * i / N, v = f(xx);
        if ((prev > 0 && v <= 0) || (prev < 0 && v >= 0)) {
          var a = xp, b = xx, fa = prev;
          for (var k = 0; k < 60; k++) { var m = (a + b) / 2, fm = f(m); if ((fa > 0) === (fm > 0)) { a = m; fa = fm; } else b = m; }
          out.push({ x: (a + b) / 2, stable: prev > 0 });
        }
        prev = v; xp = xx;
      }
      return out;
    }
    function saddles() {
      var res = { on: null, off: null }, X = Math.max(xMax(), 6) * 2, N = 4000, h = 1e-5;
      var dS = function (x) { return (sOf(x + h) - sOf(Math.max(0, x - h))) / (x > h ? 2 * h : x + h); };
      var prev = dS(2e-5), xp = 2e-5;
      for (var i = 1; i <= N; i++) {
        var xx = X * i / N, v = dS(xx);
        if (prev > 0 && v <= 0 && !res.on) res.on = { x: xx, s: sOf(xx) };
        if (prev < 0 && v >= 0 && !res.off) res.off = { x: xx, s: sOf(xx) };
        prev = v; xp = xx;
      }
      [res.on, res.off].forEach(function (p) {
        if (!p) return; var a = Math.max(1e-6, p.x - X / N * 1.5), b = p.x + X / N * 0.5, fa = dS(a);
        for (var k = 0; k < 60; k++) { var m = (a + b) / 2, fm = dS(m); if ((fa > 0) === (fm > 0)) { a = m; fa = fm; } else b = m; }
        p.x = (a + b) / 2; p.s = sOf(p.x);
      });
      return res;
    }

    function pushTrace() { var l = trace[trace.length - 1]; if (!l || Math.abs(l.s - st.s) > 1e-4 || Math.abs(l.x - st.x) > 1e-3) trace.push({ s: st.s, x: st.x }); if (trace.length > 4000) trace.shift(); }
    function pushHist() { hist.push({ t: st.t, x: st.x }); while (hist.length && hist[0].t < st.t - 120) hist.shift(); }

    function changed(params) {
      if (params) trace = [];
      if (!loop.playing) { advance(400); st.t += 400; hist = []; pushHist(); pushTrace(); }
      draw();
    }
    function startSweep() { st.sweep = { dir: 1, phase: 0 }; bSw.setAttribute('aria-pressed', 'true'); if (!loop.playing) instantSweep(); }
    function stopSweep() { st.sweep = null; bSw.setAttribute('aria-pressed', 'false'); }
    function instantSweep() {
      var s = st.s, step = 0.002;
      var legs = [0.3, -0.1, 0];
      legs.forEach(function (target) {
        var dir = target > s ? 1 : -1;
        while ((target - s) * dir > 1e-9) { s = Math.abs(target - s) < step ? target : s + dir * step; st.s = s; advance(60); pushTrace(); }
      });
      stopSweep(); sS.set(0);
    }

    var acc = 0;
    var loop = api.loop(function (dt) {
      if (st.mode !== 'pf') return;
      var T = dt * 8;
      if (st.sweep) {
        var ds = 0.05 * dt, ns = st.s;
        if (st.sweep.phase === 0) { ns += ds; if (ns >= 0.3) { ns = 0.3; st.sweep.phase = 1; } }
        else if (st.sweep.phase === 1) { ns -= ds; if (ns <= -0.1) { ns = -0.1; st.sweep.phase = 2; } }
        else { ns += ds; if (ns >= 0) { ns = 0; stopSweep(); } }
        sS.set(+ns.toFixed(4));
      }
      advance(T); st.t += T; acc += T;
      if (acc > 0.25) { acc = 0; pushHist(); }
      pushTrace();
      draw();
    });

    function setMode(m) {
      st.mode = m;
      bPf.setAttribute('aria-pressed', m === 'pf' ? 'true' : 'false');
      bGk.setAttribute('aria-pressed', m === 'gk' ? 'true' : 'false');
      gP.style.display = m === 'pf' ? '' : 'none'; gG.style.display = m === 'gk' ? '' : 'none';
      pfRo.forEach(function (r) { r.span.hidden = m !== 'pf'; });
      gkRo.forEach(function (r) { r.span.hidden = m !== 'gk'; });
      if (m === 'gk') stopSweep();
      draw();
    }

    // ---------- 골드베터–코슐런드 ----------
    function rOf(x, J) { return x * (J + 1 - x) / ((1 - x) * (J + x)); }
    function xOf(r, J) { var a = 1e-9, b = 1 - 1e-9; for (var k = 0; k < 80; k++) { var m = (a + b) / 2; if (rOf(m, J) < r) a = m; else b = m; } return (a + b) / 2; }

    // ---------- 그리기 ----------
    function panel(T, b, xr, yr, xt, yt, xl, yl, title, xfmt) {
      var x0 = b[0], y0 = b[1], w = b[2], h = b[3];
      var sx = function (v) { return x0 + (v - xr[0]) / (xr[1] - xr[0]) * w; };
      var sy = function (v) { return y0 + h - (v - yr[0]) / (yr[1] - yr[0]) * h; };
      ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, w, h);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, w, h);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      xt.forEach(function (v) { var X = sx(v); grid(T, X, y0, X, y0 + h); ctx.fillStyle = T.figMuted; ctx.fillText(xfmt ? xfmt(v) : mn(v), X, y0 + h + 3); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      yt.forEach(function (v) { var Y = sy(v); grid(T, x0, Y, x0 + w, Y); ctx.fillStyle = T.figMuted; ctx.fillText(mn(v), x0 - 4, Y); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(xl, x0 + w / 2, y0 + h + 17);
      ctx.save(); ctx.translate(x0 - 34, y0 + h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(title, x0, y0 - 7);
      return { sx: sx, sy: sy, clip: [x0, y0, w, h] };
    }
    function grid(T, a, b, c, d) { ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); ctx.setLineDash([]); }
    function poly(P, pts, col, wdt, dash) {
      ctx.save(); ctx.beginPath(); ctx.rect(P.clip[0], P.clip[1], P.clip[2], P.clip[3]); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.setLineDash(dash || []); ctx.beginPath();
      pts.forEach(function (p, k) { var X = P.sx(p[0]), Y = P.sy(p[1]); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.stroke(); ctx.restore();
    }
    function dot(P, x, y, col, filled, r) {
      var X = P.sx(x), Y = P.sy(y);
      if (X < P.clip[0] - 1 || X > P.clip[0] + P.clip[2] + 1 || Y < P.clip[1] - 1 || Y > P.clip[1] + P.clip[3] + 1) return;
      ctx.beginPath(); ctx.arc(X, Y, r || 5, 0, 7);
      ctx.fillStyle = filled ? col : api.tokens().figPanel; ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
    }
    function legend(T, x, y, items, bg) {
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      if (bg) {
        var wMax = 0; items.forEach(function (it) { wMax = Math.max(wMax, ctx.measureText(it[1]).width); });
        ctx.save(); ctx.globalAlpha = 0.88; ctx.fillStyle = T.figPanel;
        ctx.fillRect(x - 4, y - 9, wMax + 29, items.length * 15 + 3); ctx.restore();
      }
      items.forEach(function (it, k) {
        ctx.strokeStyle = it[0]; ctx.lineWidth = 2.5; ctx.setLineDash(it[2] || []);
        ctx.beginPath(); ctx.moveTo(x, y + k * 15); ctx.lineTo(x + 16, y + k * 15); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figInk; ctx.fillText(it[1], x + 21, y + k * 15);
      });
    }
    function nice(v) { var e = Math.pow(10, Math.floor(Math.log10(v))), m = v / e; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e; }
    function ticks(a, b, n) { var s = nice((b - a) / n), out = []; for (var v = Math.ceil(a / s) * s; v <= b + 1e-9; v += s) out.push(+v.toFixed(6)); return out; }

    function boxes(W, H, narrow, three) {
      if (narrow) {
        var k = three ? 3 : 2, ph = (H - 10) / k;
        var out = []; for (var i = 0; i < k; i++) out.push([50, 26 + i * ph, W - 66, ph - 66]);
        return out;
      }
      if (!three) { var pw = (W - 30) / 2; return [[54, 26, pw - 74, H - 72], [54 + pw + 14, 26, pw - 74, H - 72]]; }
      var pw2 = (W - 30) / 2, h1 = (H - 26) * 0.58;
      return [[54, 26, pw2 - 74, h1 - 46], [54 + pw2 + 14, 26, pw2 - 74, h1 - 46], [54, 26 + h1 + 8, W - 84, H - h1 - 26 - 8 - 46]];
    }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      ctx.clearRect(0, 0, W, H);
      if (st.mode === 'gk') return drawGk(T, W, H, narrow);
      var B = boxes(W, H, narrow, true);
      var X = xMax(), fps = fixedPoints(), sd = saddles();
      // 읽기
      var ns = fps.filter(function (p) { return p.stable; }).length, nu = fps.length - ns;
      rFp.set(fps.length + '개 (안정 ' + ns + ', 불안정 ' + nu + ')');
      rX.set(st.x.toFixed(3));
      rS.set((sd.on ? mn(sd.on.s.toFixed(3)) : '없음') + ' / ' + (sd.off ? mn(sd.off.s.toFixed(3)) : '없음'));
      rH.set(sd.on && sd.off ? (sd.off.s > 0 ? '있음(되돌릴 수 있음)' : '있음(s ≥ 0 에서 되돌릴 수 없음)') : sd.off && sd.off.s < 0 ? '없음(s ≥ 0 에서 단안정)' : '없음(단안정)');
      // ① 속도 균형
      var ymax = Math.max(st.d * X, Math.max(st.s, 0) + st.kf) * 1.05, ymin = Math.min(0, st.s) - 0.02 * ymax;
      var P1 = panel(T, B[0], [0, X], [ymin, ymax], ticks(0, X, 4), ticks(0, ymax, 4), '활성 X 의 양 x', '속도', '① 속도 균형');
      var gen = [], rem = [[0, 0], [X, st.d * X]];
      for (var i = 0; i <= 300; i++) { var xx = X * i / 300; gen.push([xx, st.s + st.kf * hill(xx)]); }
      poly(P1, rem, T.figBlue, 2.2); poly(P1, gen, T.figRed, 2.6);
      fps.forEach(function (p) { dot(P1, p.x, st.d * p.x, T.figInk, p.stable, 5); });
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]);
      var Xc = P1.sx(Math.min(st.x, X)); ctx.beginPath(); ctx.moveTo(Xc, P1.clip[1]); ctx.lineTo(Xc, P1.clip[1] + P1.clip[3]); ctx.stroke(); ctx.setLineDash([]);
      legend(T, P1.clip[0] + 8, P1.clip[1] + 12, [[T.figRed, '생성 s + k_f·xⁿ/(1+xⁿ)'], [T.figBlue, '제거 δx'], [T.figViolet, '현재 x', [3, 3]]]);
      // ② 분기 도표
      var P2 = panel(T, B[1], [-0.15, 0.35], [0, X], [-0.1, 0, 0.1, 0.2, 0.3], ticks(0, X, 4), '자극 s', '정류 상태 x', '② 분기 도표와 궤적');
      ctx.fillStyle = T.figSoftBlue; var x0s = P2.sx(-0.15), x00 = P2.sx(0);
      ctx.globalAlpha = 0.5; ctx.fillRect(x0s, P2.clip[1], x00 - x0s, P2.clip[3]); ctx.globalAlpha = 1;
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText('s < 0: 수학적 확장', x0s + 4, P2.clip[1] + P2.clip[3] - 16);
      var seg = [], prevSt = null, segs = [];
      var Xb = X * 1.0;
      for (var j = 0; j <= 600; j++) {
        var xb = 1e-4 + Xb * j / 600, sb = sOf(xb), stab = (sOf(xb + 1e-5) - sOf(xb - 1e-5)) > 0;
        if (prevSt !== null && stab !== prevSt) { seg.push([sb, xb]); segs.push({ pts: seg, stable: prevSt }); seg = [[sb, xb]]; }
        else seg.push([sb, xb]);
        prevSt = stab;
      }
      segs.push({ pts: seg, stable: prevSt });
      if (st.n > 1) poly(P2, [[-0.15, 0], [0, 0]], T.figInk, 2.4);
      segs.forEach(function (sg) { poly(P2, sg.pts, T.figInk, sg.stable ? 2.4 : 1.6, sg.stable ? null : [5, 4]); });
      if (trace.length > 1) poly(P2, trace.map(function (p) { return [p.s, p.x]; }), T.figViolet, 2, null);
      [sd.on, sd.off].forEach(function (p) { if (p) dot(P2, p.s, p.x, T.figAmber, true, 4); });
      dot(P2, st.s, Math.min(st.x, X), T.figViolet, true, 6);
      // ③ 시간 경과
      var t1 = st.t, t0 = t1 - 120;
      var P3 = panel(T, B[2], [t0, t1], [0, X], [], ticks(0, X, 3), '시간 (최근 120 단위, 무차원)', 'x', '③ x(t)');
      fps.forEach(function (p) { if (p.stable) poly(P3, [[t0, p.x], [t1, p.x]], T.figMuted, 1.2, [4, 4]); });
      if (hist.length > 1) poly(P3, hist.map(function (p) { return [p.t, p.x]; }).concat([[st.t, st.x]]), T.figViolet, 2.4);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
      ctx.fillText('점선: 지금 s 의 안정 고정점', P3.clip[0] + P3.clip[2] - 6, P3.clip[1] + 6);
    }

    function drawGk(T, W, H, narrow) {
      var B = boxes(W, H, narrow, false), J = Math.pow(10, st.lj), r = Math.pow(10, st.lr), x = xOf(r, J);
      var r1 = rOf(0.1, J), r9 = rOf(0.9, J), Rv = r9 / r1, nh = Math.log(81) / Math.log(Rv);
      rR1.set(r1.toPrecision(3)); rR9.set(r9.toPrecision(3)); rRv.set(Rv.toPrecision(3)); rNh.set(nh.toPrecision(3)); rXg.set(x.toFixed(3));
      // 왼쪽: 속도 균형
      var ym = Math.max(r, 1) / (1 + J) * 1.1;
      var P1 = panel(T, B[0], [0, 1], [0, ym], [0, 0.25, 0.5, 0.75, 1], ticks(0, ym, 4), '켜짐 분율 x', '속도 (V₂ 단위)', '① 켜는 속도와 끄는 속도');
      var v1 = [], v2 = [];
      for (var i = 0; i <= 300; i++) { var xx = i / 300; v1.push([xx, r * (1 - xx) / (J + 1 - xx)]); v2.push([xx, xx / (J + xx)]); }
      poly(P1, v2, T.figBlue, 2.4); poly(P1, v1, T.figRed, 2.6);
      legend(T, P1.clip[0] + P1.clip[2] * 0.42, P1.clip[1] + P1.clip[3] - 27, [[T.figRed, 'v₁ = r(1−x)/(J+1−x)'], [T.figBlue, 'v₂ = x/(J+x)']], true);
      dot(P1, x, x / (J + x), T.figInk, true, 5);
      // 오른쪽: r–x 곡선
      var lt = function (v) { return Math.log10(v); };
      var P2 = panel(T, B[1], [lt(0.05), lt(20)], [0, 1], [lt(0.1), 0, 1], [0, 0.1, 0.5, 0.9, 1], 'r = V₁/V₂ (로그)', '켜짐 분율 x', '② 자극에 대한 반응',
        function (v) { return String(+Math.pow(10, v).toPrecision(2)); });
      poly(P2, [[0, 0], [0, 1]], T.figMuted, 1.2, [4, 4]);
      [0.1, 0.9].forEach(function (y) { poly(P2, [[lt(0.05), y], [lt(20), y]], T.figMuted, 1.2, [4, 4]); });
      var ref = [], cur = [];
      for (var k = 1; k < 400; k++) { var xk = k / 400; ref.push([lt(rOf(xk, 100)), xk]); cur.push([lt(rOf(xk, J)), xk]); }
      poly(P2, ref, T.figMuted, 1.8, [6, 4]); poly(P2, cur, T.figRed, 2.8);
      dot(P2, lt(r1), 0.1, T.figRed, false, 4); dot(P2, lt(r9), 0.9, T.figRed, false, 4);
      dot(P2, st.lr, x, T.figInk, true, 6);
      legend(T, P2.clip[0] + P2.clip[2] * 0.56, P2.clip[1] + P2.clip[3] - 27, [[T.figRed, 'J = ' + fmtJ(J) + ' (n_H ' + nh.toPrecision(3) + ')'], [T.figMuted, 'J = 100 (n_H 1.0)', [6, 4]]]);
    }

    api.onResize(draw);
    api.onTheme(draw);
    setMode('pf');
    changed(false);
    runLabel();
  }
});
