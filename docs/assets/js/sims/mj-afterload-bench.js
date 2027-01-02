/* 동물생리학 5 ④ 후부하 등장성 실험대: 추(후부하)를 바꾸어 가며 강축을 일으켜 초기 단축 속도를 재고, 측정점이 힐의 쌍곡선 v/vmax = k(1 − f)/(f + k) 와 일률 곡선 P = F·v 위에 놓이는 것, 최대 일률 지점 f* = √(k² + k) − k, 근섬유 길이·단면적을 두 배로 할 때 곡선이 세로·가로로 늘어나는 것을 보여 준다 */
Sims.register('mj-afterload-bench', {
  title: '후부하 등장성 실험대 — 힐의 식과 최대 일률',
  caption: '추의 무게(후부하)를 정하고 「자극(측정)」을 누르면, 근육은 먼저 길이를 바꾸지 않고 힘을 올리다가(등척성 단계, 힘 상승 시간 상수 20 ms) 힘이 추 무게에 닿는 순간부터 그 힘을 유지하며 일정한 속도로 줄어든다(등장성 단계). 그 초기 단축 속도가 오른쪽 힘–속도 평면에 점으로 찍힌다. 곡선은 힐의 식 v = vmax·k(1 − f)/(f + k)(f = F/F₀), 초록 파선은 일률 P = F·v 이고, 별은 최대 일률 지점 f* = √(k² + k) − k(이때 v*/vmax = f*)이다. 「근섬유 길이 ×2」는 직렬 근절 수를 두 배로 해 vmax 를, 「단면적 ×2」는 병렬 필라멘트 수를 두 배로 해 F₀ 을 두 배로 만든다 — 곡선이 각각 세로·가로로 늘어나는 것을 비교해 보자. 가로축은 기준 근육의 F₀, 세로축은 기준 근육의 근섬유 길이 L₀ 로 잰 값이다. 근육 1 kg 당 일률은 비장력 250 kPa, 밀도 1060 kg/m³ 로 계산했다(길이·단면적을 바꾸어도 1 kg 당 값은 같다). 단순화: 단축하는 동안 길이–장력에 따른 힘 변화와 직렬 탄성은 무시했고, 단축은 기준 L₀ 의 25 % 에서 멈추게 했다.',
  init: function (api) {
    var TAU = 20, TEND = 300, SIGMA = 250e3, RHO = 1060;
    var st = { k: 0.3, vmax: 8, load: 0.4, len2: false, area2: false };
    var pts = [];
    var run = null;   // { t, load, F0, vm, ton, v }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.52; }, label: '근육–지렛대–추 장치, 힘과 길이의 시간 기록, 힘–속도 평면' });
    var ctx = cv.ctx;
    var rM = api.readout('측정 ');
    var rF = api.readout('최대 일률 지점 ');
    var rP = api.readout('근육 1 kg 당 최대 일률 ');

    function F0A() { return st.area2 ? 2 : 1; }
    function vmA() { return st.vmax * (st.len2 ? 2 : 1); }
    function hill(F, F0, vm, k) { if (F >= F0) return 0; var f = F / F0; return vm * k * (1 - f) / (f + k); }
    function fstar(k) { return Math.sqrt(k * k + k) - k; }

    function start() {
      var F0 = F0A(), vm = vmA(), load = st.load;
      var ton = load >= F0 ? Infinity : (load <= 0 ? 0 : -TAU * Math.log(1 - load / F0));
      run = { t: 0, load: load, F0: F0, vm: vm, ton: ton, v: hill(load, F0, vm, st.k), cfg: (st.len2 ? 1 : 0) + (st.area2 ? 2 : 0), done: false };
    }
    function forceAt(r, t) { var f = r.F0 * (1 - Math.exp(-t / TAU)); return Math.min(f, r.load >= r.F0 ? r.F0 : r.load); }
    function shortAt(r, t) { if (!(t > r.ton)) return 0; return Math.min(0.25, r.v * (t - r.ton) / 1000); }
    function finish() {
      if (!run || run.done) return;
      run.done = true; run.t = TEND;
      pts.push({ F: Math.min(run.load, run.F0), v: run.v, cfg: run.cfg });
      if (pts.length > 40) pts.shift();
      readouts();
    }

    var loop = api.loop(function (dt) {
      if (!run || run.done) { loop.pause(); return; }
      run.t += dt * 1000 / 4;     // 실제 시간의 1/4 빠르기로 보여 준다
      if (run.t >= TEND) finish();
      draw();
    });

    function cfgColor(T, c) { return [T.figBlue, T.figViolet, T.figAmber, T.figRed][c]; }
    function layout() {
      var w = cv.w, h = cv.h;
      if (w < 560) {
        var h1 = Math.round(h * 0.42);
        return { app: { x: 8, y: 8, w: w * 0.36, h: h1 - 16 }, tf: { x: w * 0.36 + 40, y: 14, w: w * 0.64 - 54, h: (h1 - 60) / 2 },
          tl: { x: w * 0.36 + 40, y: 14 + (h1 - 60) / 2 + 26, w: w * 0.64 - 54, h: (h1 - 60) / 2 }, fv: { x: 48, y: h1 + 20, w: w - 100, h: h - h1 - 64 } };
      }
      var a = w * 0.2, b = w * 0.33;
      return { app: { x: 8, y: 10, w: a - 16, h: h - 20 }, tf: { x: a + 38, y: 16, w: b - 56, h: (h - 80) / 2 },
        tl: { x: a + 38, y: 16 + (h - 80) / 2 + 30, w: b - 56, h: (h - 80) / 2 }, fv: { x: a + b + 46, y: 16, w: w - a - b - 104, h: h - 60 } };
    }
    function frame(T, R, xr, yr, xt, yt, xl, yl, fx, fy) {
      var X = function (v) { return R.x + (v - xr[0]) / (xr[1] - xr[0]) * R.w; }, Y = function (v) { return R.y + R.h - (v - yr[0]) / (yr[1] - yr[0]) * R.h; };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), R.y); ctx.lineTo(X(v), R.y + R.h); ctx.stroke(); });
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(R.x, Y(v)); ctx.lineTo(R.x + R.w, Y(v)); ctx.stroke(); });
      ctx.strokeStyle = T.figInk; ctx.strokeRect(R.x, R.y, R.w, R.h);
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      xt.forEach(function (v) { ctx.fillText(fx(v), X(v), R.y + R.h + 3); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      yt.forEach(function (v) { ctx.fillText(fy(v), R.x - 4, Y(v)); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      if (xl) ctx.fillText(xl, R.x + R.w / 2, R.y + R.h + 16);
      ctx.save(); ctx.translate(R.x - 30, R.y + R.h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
      return { X: X, Y: Y };
    }
    function nice(v) { var p = Math.pow(10, Math.floor(Math.log10(v))), r = v / p; return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10) * p; }

    function drawApparatus(T, R, F, dL) {
      var cx = R.x + R.w * 0.42, top = R.y + 22, L0 = (R.h * 0.42) * (st.len2 ? 1 : 0.62);
      var wid = (st.area2 ? 1.0 : 0.62) * Math.min(26, R.w * 0.16);
      ctx.fillStyle = T.figMuted; ctx.fillRect(R.x + 6, R.y + 4, R.w - 12, 8);
      ctx.fillStyle = T.figSoftAmber; ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.5;
      ctx.fillRect(cx - 12, R.y + 12, 24, 10); ctx.strokeRect(cx - 12, R.y + 12, 24, 10);
      var len = L0 * (1 - dL / (st.len2 ? 2 : 1) * 1.0);
      var bot = top + len;
      ctx.beginPath(); ctx.moveTo(cx, top);
      ctx.bezierCurveTo(cx - wid * 1.6, top + len * 0.3, cx - wid * 1.6, top + len * 0.7, cx, bot);
      ctx.bezierCurveTo(cx + wid * 1.6, top + len * 0.7, cx + wid * 1.6, top + len * 0.3, cx, top);
      var act = run && !run.done && F > 0.01;
      ctx.fillStyle = act ? T.figRed : T.figSoftRed; ctx.globalAlpha = act ? 0.45 : 1; ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2; ctx.stroke();
      // 지렛대: 받침점 오른쪽 끝
      var pivX = R.x + R.w - 10, armL = pivX - (cx - 14);
      var rest = top + L0 + 4;
      var yAtMuscle = bot + 4, yPiv = rest;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx - 14, yAtMuscle); ctx.lineTo(pivX, yPiv); ctx.stroke();
      ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, bot); ctx.lineTo(cx, yAtMuscle); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(pivX, yPiv); ctx.lineTo(pivX - 7, yPiv + 12); ctx.lineTo(pivX + 7, yPiv + 12); ctx.closePath(); ctx.fill();
      // 추(근육과 받침점 사이)
      var wx = cx + (pivX - cx) * 0.45, wy = yAtMuscle + (yPiv - yAtMuscle) * ((wx - (cx - 14)) / armL);
      var ws = 10 + 14 * Math.min(1, st.load / 2);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx, wy + 18); ctx.stroke();
      ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.5;
      ctx.fillRect(wx - ws / 2, wy + 18, ws, ws); ctx.strokeRect(wx - ws / 2, wy + 18, ws, ws);
      // 받침대(쉴 때 지렛대를 떠받침)
      var sx = cx + (pivX - cx) * 0.75;
      ctx.fillStyle = T.figLine; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
      ctx.fillRect(sx - 5, rest + 4, 10, 26); ctx.strokeRect(sx - 5, rest + 4, 10, 26);
      ctx.fillStyle = T.figInk; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText('추 ' + st.load.toFixed(2) + ' F₀', wx - ws / 2 - 4, wy + 18 + ws / 2);
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillStyle = T.figMuted; ctx.fillText('받침대', sx, rest + 34);
      ctx.textAlign = 'left'; ctx.fillText('힘', cx + 15, R.y + 12);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText((st.len2 ? '길이 ×2 ' : '') + (st.area2 ? '굵기 ×2' : ''), cx, R.y + R.h - 12);
    }

    function draw() {
      var T = api.tokens(), L = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      var F0 = F0A(), vm = vmA(), k = st.k, fs = fstar(k);
      var t = run ? run.t : 0;
      var Fn = run ? forceAt(run, t) : 0, dL = run ? shortAt(run, t) : 0;
      drawApparatus(T, L.app, Fn, dL);
      // 시간 기록
      var A = frame(T, L.tf, [0, TEND], [0, 2.2], [0, 100, 200, 300], [0, 1, 2], '', '힘 (F₀)', String, String);
      var B = frame(T, L.tl, [0, TEND], [0, 0.3], [0, 100, 200, 300], [0, 0.1, 0.2, 0.3], '시간 (ms)', '단축 (L₀)', String, function (v) { return v.toFixed(1); });
      if (run) {
        ctx.strokeStyle = T.figBlue; ctx.setLineDash([4, 4]); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(L.tf.x, A.Y(run.load)); ctx.lineTo(L.tf.x + L.tf.w, A.Y(run.load)); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.2; ctx.beginPath();
        for (var tt = 0; tt <= t; tt += 2) { var y = A.Y(forceAt(run, tt)); if (tt) ctx.lineTo(A.X(tt), y); else ctx.moveTo(A.X(tt), y); }
        ctx.stroke();
        ctx.strokeStyle = T.figInk; ctx.beginPath();
        for (tt = 0; tt <= t; tt += 2) { y = B.Y(shortAt(run, tt)); if (tt) ctx.lineTo(B.X(tt), y); else ctx.moveTo(B.X(tt), y); }
        ctx.stroke();
        if (isFinite(run.ton) && run.ton < t) {
          ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
          ctx.fillText('등장성 단계 →', Math.min(A.X(run.ton) + 3, L.tf.x + L.tf.w - 70), A.Y(Math.min(run.load, F0)) - 2);
        }
      }
      // 힘–속도 평면
      var tgt = 2 * st.vmax * 1.05, step = nice(tgt / 5), ymax = step * Math.ceil(tgt / step - 1e-9);
      var yt = []; for (var v = 0; v <= ymax + 1e-9; v += step) yt.push(+v.toFixed(3));
      var C = frame(T, L.fv, [0, 2.2], [0, ymax], [0, 0.5, 1, 1.5, 2], yt, '하중 F (기준 F₀)', '단축 속도 v (기준 L₀/s)', function (x) { return String(x); }, function (y) { return String(+y.toFixed(1)); });
      function curve(F0c, vmc, col, dash, wdt) {
        ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.setLineDash(dash); ctx.beginPath();
        for (var i = 0; i <= 200; i++) { var F = F0c * i / 200, x = C.X(F), y = C.Y(hill(F, F0c, vmc, k)); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      if (st.len2 || st.area2) curve(1, st.vmax, T.figMuted, [5, 4], 1.6);
      curve(F0, vm, T.figBlue, [], 2.6);
      // 일률(오른쪽 눈금: 현재 근육의 최대 일률을 위에서 1/4 지점에)
      var Pm = fs * fs * F0 * vm, Ptop = Pm / 0.75;
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.beginPath();
      for (var i = 0; i <= 200; i++) { var F = F0 * i / 200, P = F * hill(F, F0, vm, k), x = C.X(F), y = L.fv.y + L.fv.h - P / Ptop * L.fv.h; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figGreen; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      [0, 0.5, 1].forEach(function (q) { ctx.fillText((q * Ptop).toFixed(Ptop < 1 ? 2 : 1), L.fv.x + L.fv.w + 4, L.fv.y + L.fv.h - q * L.fv.h); });
      ctx.save(); ctx.translate(L.fv.x + L.fv.w + 40, L.fv.y + L.fv.h / 2); ctx.rotate(Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('일률 F·v (기준 F₀·L₀/s)', 0, 0); ctx.restore();
      // f* 별
      function star(x, y, r, col) {
        ctx.beginPath();
        for (var j = 0; j < 10; j++) { var rr = j % 2 ? r * 0.45 : r, an = -Math.PI / 2 + j * Math.PI / 5; ctx.lineTo(x + rr * Math.cos(an), y + rr * Math.sin(an)); }
        ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke();
      }
      var xs = C.X(fs * F0);
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(xs, L.fv.y); ctx.lineTo(xs, L.fv.y + L.fv.h); ctx.stroke(); ctx.setLineDash([]);
      star(xs, C.Y(fs * vm), 7, T.figAmber);
      star(xs, L.fv.y + L.fv.h - Pm / Ptop * L.fv.h, 7, T.figGreen);
      // 측정점
      pts.forEach(function (p) { ctx.beginPath(); ctx.arc(C.X(p.F), C.Y(p.v), 4.5, 0, 7); ctx.fillStyle = cfgColor(T, p.cfg); ctx.fill(); ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1.2; ctx.stroke(); });
      if (run && !run.done) { ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(C.X(Math.min(run.load, 2.2)), L.fv.y); ctx.lineTo(C.X(Math.min(run.load, 2.2)), L.fv.y + L.fv.h); ctx.stroke(); ctx.setLineDash([]); }
      // 범례
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      var lx = L.fv.x + L.fv.w - 6, ly = L.fv.y + 12;
      ctx.fillStyle = T.figBlue; ctx.fillText('— 힐의 식(지금 근육)', lx, ly);
      ctx.fillStyle = T.figGreen; ctx.fillText('- - 일률', lx, ly + 15);
      ctx.fillStyle = T.figInk; ctx.fillText('★ 최대 일률 f*', lx, ly + 30);
      if (st.len2 || st.area2) { ctx.fillStyle = T.figMuted; ctx.fillText('- - 기준 근육', lx, ly + 45); }
    }

    function readouts() {
      var fs = fstar(st.k);
      if (pts.length) { var p = pts[pts.length - 1]; rM.set('F = ' + p.F.toFixed(2) + ' F₀ → v = ' + p.v.toFixed(2) + ' L₀/s'); }
      else rM.set('—');
      rF.set('f* = ' + fs.toFixed(3) + ', v* = ' + (fs * vmA()).toFixed(2) + ' L₀/s');
      var perKg = fs * fs * SIGMA * st.vmax / RHO;
      var mult = (st.len2 ? 2 : 1) * (st.area2 ? 2 : 1);
      rP.set(Math.round(perKg) + ' W/kg (근육 전체는 기준의 ' + mult + '배)');
    }
    function update() { readouts(); draw(); }
    api.onResize(draw);

    var g1 = api.group();
    var sL = api.slider({ parent: g1, id: 'mj-afterload-bench-load', label: '후부하(추) F', min: 0, max: 2, step: 0.01, value: st.load,
      format: function (v) { return v.toFixed(2) + ' F₀'; }, onInput: function (v) { st.load = v; if (!run || run.done) { run = null; } draw(); } });
    var sK = api.slider({ parent: g1, id: 'mj-afterload-bench-k', label: '힐 상수 k = a/F₀', min: 0.1, max: 0.5, step: 0.01, value: st.k,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.k = v; pts = []; update(); } });
    var sV = api.slider({ parent: g1, id: 'mj-afterload-bench-vmax', label: 'vmax (근섬유 길이/초)', min: 2, max: 15, step: 0.5, value: st.vmax,
      format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.vmax = v; pts = []; update(); } });
    var g2 = api.group();
    api.button('자극(측정)', function () { start(); if (api.reduced) { finish(); draw(); } else loop.play(); }, { parent: g2, primary: true });
    api.button('여러 추로 8번 측정', function () {
      var F0 = F0A();
      [0.05, 0.15, 0.25, 0.4, 0.55, 0.7, 0.85, 0.95].forEach(function (q) { st.load = +(q * F0).toFixed(2); start(); finish(); });
      sL.set(st.load); update();
    }, { parent: g2 });
    api.button('측정점 지우기', function () { pts = []; run = null; update(); }, { parent: g2 });
    var g3 = api.group();
    var bLen = api.button('근섬유 길이 ×2', function () { st.len2 = !st.len2; bLen.setAttribute('aria-pressed', String(st.len2)); run = null; update(); }, { parent: g3, toggle: true });
    var bArea = api.button('단면적 ×2', function () { st.area2 = !st.area2; bArea.setAttribute('aria-pressed', String(st.area2)); run = null; update(); }, { parent: g3, toggle: true });
    api.button('예제 5 조건(k = 0.25, vmax = 10)', function () {
      st.len2 = st.area2 = false; bLen.setAttribute('aria-pressed', 'false'); bArea.setAttribute('aria-pressed', 'false');
      sK.set(0.25); sV.set(10); pts = []; run = null; update();
    }, { parent: g3 });

    update();
    if (!api.reduced) { start(); loop.play(); }
  },
});
