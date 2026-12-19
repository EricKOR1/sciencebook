/* cbio-1 세포를 보는 방법: FRAP 모의실험 — 2차원 마구걷기 입자, 균일 원판 표백, 회복 곡선에서 t½·D·이동 분율 읽기, 확산 지배와 결합 지배 가리기 */
(function () {
  var LN2 = Math.log(2);
  // 지수 배율 변형 베셀 함수 e^{-x} I0(x), e^{-x} I1(x) (Abramowitz–Stegun 9.8.1~9.8.4)
  function i0e(x) {
    var ax = Math.abs(x), y;
    if (ax < 3.75) { y = (x / 3.75) * (x / 3.75); return Math.exp(-ax) * (1 + y * (3.5156229 + y * (3.0899424 + y * (1.2067492 + y * (0.2659732 + y * (0.0360768 + y * 0.0045813)))))); }
    y = 3.75 / ax;
    return (0.39894228 + y * (0.01328592 + y * (0.00225319 + y * (-0.00157565 + y * (0.00916281 + y * (-0.02057706 + y * (0.02635537 + y * (-0.01647633 + y * 0.00392377)))))))) / Math.sqrt(ax);
  }
  function i1e(x) {
    var ax = Math.abs(x), y, a;
    if (ax < 3.75) { y = (x / 3.75) * (x / 3.75); a = ax * (0.5 + y * (0.87890594 + y * (0.51498869 + y * (0.15084934 + y * (0.02658733 + y * (0.00301532 + y * 0.00032411)))))); return Math.exp(-ax) * a; }
    y = 3.75 / ax;
    return (0.39894228 + y * (-0.03988024 + y * (-0.00362018 + y * (0.00163801 + y * (-0.01031555 + y * (0.02282967 + y * (-0.02895312 + y * (0.01787654 - y * 0.00420059)))))))) / Math.sqrt(ax);
  }
  // 균일 원판 표백·2차원 자유 확산의 회복 모양(솜파시스): f(u) = e^{-2/u}[I0(2/u) + I1(2/u)], u = t/τD, τD = w²/4D
  function soump(u) { if (u <= 0) return 0; var z = 2 / u; return i0e(z) + i1e(z); }
  var SOUMP_HALF = (function () { var lo = 0.1, hi = 10; for (var i = 0; i < 60; i++) { var m = Math.sqrt(lo * hi); if (soump(m) < 0.5) lo = m; else hi = m; } return Math.sqrt(lo * hi); })();   // ≈ 0.894 → D = (SOUMP_HALF/4)·w²/t½ ≈ 0.224 w²/t½

  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  var NPOST = 300, NPRE = 24, DEPTH = 0.70, TAU_FREE = 0.5;

  // p: { D, w, fim, bind, koff, acq, seed }
  function makeRun(p) {
    var rnd = mulberry(p.seed * 7919 + 17), spare = null;
    function gauss() { if (spare !== null) { var s = spare; spare = null; return s; } var u = 0, v = 0; while (u === 0) u = rnd(); v = rnd(); var r = Math.sqrt(-2 * Math.log(u)); spare = r * Math.sin(2 * Math.PI * v); return r * Math.cos(2 * Math.PI * v); }
    var NP = p.np || 40000, L = 6 * p.w, w2 = p.w * p.w, cx = L / 2, cy = L / 2;
    var tdiff = 0.224 * w2 / p.D, texp = p.bind ? Math.max(LN2 / p.koff, tdiff) : tdiff;
    var T = 10 * texp, dt = T / NPOST;
    var X = new Float32Array(NP), Y = new Float32Array(NP), bl = new Uint8Array(NP), im = new Uint8Array(NP);
    for (var i = 0; i < NP; i++) { X[i] = rnd() * L; Y[i] = rnd() * L; im[i] = rnd() < p.fim ? 1 : 0; }
    var run = { p: p, NP: NP, L: L, T: T, dt: dt, X: X, Y: Y, bl: bl, im: im, step: 0, ts: [], Fs: [], pre: 0, done: false };
    var sdStep = Math.sqrt(2 * p.D * dt), pOff = 1 - Math.exp(-p.koff * dt);
    function inside() { var n = 0; for (var i = 0; i < NP; i++) { var dx = X[i] - cx, dy = Y[i] - cy; if (!bl[i] && dx * dx + dy * dy < w2) n++; } return n; }
    function move(i, sd) {
      X[i] += sd * gauss(); Y[i] += sd * gauss();
      if (X[i] < 0 || X[i] >= L || Y[i] < 0 || Y[i] >= L) {            // 밖으로 나가면 바깥 저장소의 표백되지 않은 분자로 바뀌어 반대쪽에서 들어온다
        X[i] = ((X[i] % L) + L) % L; Y[i] = ((Y[i] % L) + L) % L; bl[i] = 0;
      }
    }
    run.advance = function (k) {
      for (var s = 0; s < k && !run.done; s++) {
        var st = run.step;
        if (st === NPRE) {                                                  // t = 0: 표백
          for (var i = 0; i < NP; i++) { var dx = X[i] - cx, dy = Y[i] - cy; if (dx * dx + dy * dy < w2 && rnd() < DEPTH) bl[i] = 1; }
        }
        if (st > 0) {
          for (i = 0; i < NP; i++) {
            if (im[i]) continue;
            if (!p.bind) { move(i, sdStep); continue; }
            if (rnd() < pOff) {                                             // 떨어져서 짧게 확산한 뒤 다시 붙는다
              var tf = 0, nev = 1;
              if (pOff > 0.2) { nev = 0; var lam = p.koff * dt, e = Math.exp(-lam), q = 1; do { nev++; q *= rnd(); } while (q > e); nev = Math.max(1, nev - 1); }
              for (var m = 0; m < nev; m++) tf -= TAU_FREE * Math.log(1 - rnd());
              move(i, Math.sqrt(2 * p.D * tf));
            }
          }
          if (p.acq > 0 && st >= NPRE) for (i = 0; i < NP; i++) if (!bl[i] && rnd() < p.acq) bl[i] = 1;
        }
        var n = inside();
        if (st < NPRE) run.pre += n;
        var t = (st - NPRE) * dt;
        run.ts.push(t); run.Fs.push(n);
        run.step++;
        if (run.step >= NPRE + NPOST + 1) { run.done = true; analyse(); }
      }
    };
    function analyse() {
      var Fi = run.pre / NPRE, ts = [], F = [];
      for (var k = NPRE; k < run.ts.length; k++) { ts.push(run.ts[k]); F.push(run.Fs[k] / Fi); }
      run.norm = { t: run.ts.slice(), F: run.Fs.map(function (v) { return v / Fi; }) };
      var best = null;
      for (var model = 0; model < 2; model++) {
        for (var g = 0; g <= 160; g++) {
          var tau = T / 400 * Math.pow(10, g / 160 * Math.log10(2000));
          var n = 0, sg = 0, sy = 0, sgg = 0, sgy = 0, gs = [];
          for (k = 0; k < F.length; k++) { var gv = model ? soump(ts[k] / tau) : 1 - Math.exp(-ts[k] / tau); gs.push(gv); n++; sg += gv; sy += F[k]; sgg += gv * gv; sgy += gv * F[k]; }
          var det = n * sgg - sg * sg; if (!(det > 0)) continue;
          var A = (n * sgy - sg * sy) / det, B = (sy - A * sg) / n, res = 0;
          for (k = 0; k < F.length; k++) { var r = F[k] - B - A * gs[k]; res += r * r; }
          if (!best || res < best.res) best = { res: res, model: model, tau: tau, A: A, F0: B };
        }
      }
      var F0 = best.F0;
      var th = best.model ? best.tau * SOUMP_HALF : best.tau * LN2;
      run.fit = { F0: F0, Finf: F0 + best.A, th: th, model: best.model, tau: best.tau, A: best.A };
      run.fit.D = (SOUMP_HALF / 4) * w2 / th;
      run.fit.Mf = best.A / (1 - F0);
    }
    run.fitCurve = function (t) { var f = run.fit; if (!f || t < 0) return null; return f.F0 + f.A * (f.model ? soump(t / f.tau) : 1 - Math.exp(-t / f.tau)); };
    return run;
  }
  if (typeof module !== 'undefined') module.exports = { makeRun: makeRun, SOUMP_HALF: SOUMP_HALF, soump: soump };
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-frap-diffusion-binding', {
    title: 'FRAP 모의실험 — 표백한 원이 다시 차는 빠르기로 확산과 결합을 가리기',
    caption: '초록 점은 형광 분자, 회색 점은 표백된 분자이다. t = 0 에 반지름 w 인 원 안의 분자를 70 % 표백하고, 원 안의 형광을 표백 전 값으로 나눠 회복 곡선(초록)을 그린다. 끝나면 곡선에 맞춘 선(점선)에서 F∞ 와 t½ 을 읽고 이동 분율과 D = 0.224w²/t½ 을 계산한다. ‘w = 1·2·3 µm 비교’를 누르면 같은 조건에서 반지름만 바꿔 t½–w² 그래프에 점을 찍는다. 확산 지배라면 점이 원점을 지나는 직선(t½ ∝ w²)에, 결합 지배라면 수평선(t½ ≈ ln2/k_off)에 놓인다. 단순화: 2차원 자유 확산, 순간·균일 원판 표백, 관찰 영역 밖은 표백되지 않은 분자의 무한 저장소(가장자리를 넘은 분자는 새 분자로 바뀜). 결합 모형에서는 모든 이동 가능 분자가 결합해 있다가 k_off 로 떨어져 평균 0.5 s 동안 D 로 확산한 거리만큼 옮겨 곧바로 다시 붙는다(자유 상태의 시간은 시계에 넣지 않음). 관찰 중 표백은 한 장 찍을 때마다 모든 형광 분자에 같은 확률로 일어난다. 분자 수가 유한해 같은 조건에서도 실행마다 t½ 이 10–20 % 달라진다. 관찰 중 표백 값을 키우면 곡선이 끝에서 다시 내려가 이동 분율이 작게(심하면 0 으로) 나온다.',
    init: function (api) {
      var P = 'mj-frap-diffusion-binding';
      var st = { D: 0.56, w: 1.5, fim: 0.2, bind: false, koff: 0.77, acq: 0, seed: 1 };
      var run = null, comp = [], compKey = '';
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.5; }, label: '표백 영역 입자 화면, 회복 곡선, 반회복 시간과 표백 반지름 제곱의 관계 그래프' });
      var ctx = cv.ctx;
      var rT = api.readout('시각 t ');
      var rTh = api.readout('t½ ');
      var rD = api.readout('D = 0.224w²/t½ ');
      var rM = api.readout('이동 분율 ');
      var g1 = api.group();
      var bRun = api.button('다시 표백', function () { start(); }, { primary: true, parent: g1 });
      var bBind = api.button('결합 모형: 꺼짐', function () {
        st.bind = !st.bind; bBind.setAttribute('aria-pressed', st.bind ? 'true' : 'false');
        bBind.textContent = '결합 모형: ' + (st.bind ? '켜짐' : '꺼짐'); start();
      }, { toggle: true, parent: g1 });
      api.button('w = 1·2·3 µm 비교', function () { compare(); }, { parent: g1 });
      api.slider({ id: P + '-d', label: '확산 계수 D', min: -2, max: Math.log10(50), step: 0.01, value: Math.log10(0.56),
        format: function (v) { var d = Math.pow(10, v); return (d < 0.1 ? d.toFixed(3) : d < 10 ? d.toFixed(2) : d.toFixed(1)) + ' µm²/s'; },
        onInput: function (v) { st.D = Math.pow(10, v); start(); } });
      api.slider({ id: P + '-w', label: '표백 반지름 w', min: 0.5, max: 3, step: 0.1, value: 1.5,
        format: function (v) { return v.toFixed(1) + ' µm'; }, onInput: function (v) { st.w = v; start(); } });
      api.slider({ id: P + '-im', label: '고정 분율', min: 0, max: 0.8, step: 0.05, value: 0.2,
        format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.fim = v; start(); } });
      api.slider({ id: P + '-koff', label: '해리 속도 상수 k_off(결합 모형)', min: -2, max: 1, step: 0.01, value: Math.log10(0.77),
        format: function (v) { var k = Math.pow(10, v); return (k < 0.1 ? k.toFixed(3) : k.toFixed(2)) + ' s⁻¹'; },
        onInput: function (v) { st.koff = Math.pow(10, v); if (st.bind) start(); } });
      api.slider({ id: P + '-acq', label: '관찰 중 표백(한 장마다)', min: 0, max: 2, step: 0.1, value: 0,
        format: function (v) { return v.toFixed(1) + ' %'; }, onInput: function (v) { st.acq = v / 100; start(); } });

      var acc = 0;
      var loop = api.loop(function (dt) {
        if (!(dt > 0) || !run) return;
        acc += dt * 55;
        var k = Math.floor(acc); acc -= k;
        if (k > 0) { run.advance(Math.min(k, 6)); draw(); }
        if (run.done) loop.pause();
      });
      function params() { return { D: st.D, w: st.w, fim: st.fim, bind: st.bind, koff: st.koff, acq: st.acq, seed: st.seed }; }
      function key() { return [st.D, st.fim, st.bind, st.koff, st.acq].join('|'); }
      function start() {
        st.seed++;
        if (key() !== compKey) comp = [];
        run = makeRun(params());
        if (api.reduced) { run.advance(1e6); draw(); return; }
        draw(); loop.play();
      }
      var busy = false;
      function compare() {
        if (busy) return;
        busy = true; comp = []; compKey = key(); draw();
        var ws = [1, 2, 3], j = 0, base = st.seed;
        (function next() {
          if (j >= ws.length || compKey !== key()) { busy = false; draw(); return; }
          var p = params(); p.w = ws[j]; p.seed = 1000 + j + base;
          var r = makeRun(p); r.advance(1e6); comp.push({ w: ws[j], th: r.fit.th }); j++;
          draw(); setTimeout(next, 30);
        })();
      }
      function layout() {
        var w = cv.w, h = cv.h;
        if (w < 560) {
          var s = Math.min(w - 40, h * 0.44);
          return { sq: { x: (w - s) / 2, y: 6, w: s, h: s }, rec: { x: 52, y: s + 30, w: w - 66, h: h * 0.22 }, cmp: { x: 52, y: s + 70 + h * 0.22, w: w - 66, h: h - s - 112 - h * 0.22 } };
        }
        var sq = Math.min(h - 12, w * 0.3);
        var x1 = sq + 74, rw = (w - x1) * 0.6, x2 = x1 + rw + 62;
        return { sq: { x: 6, y: 6, w: sq, h: sq }, rec: { x: x1, y: 18, w: rw, h: h - 70 }, cmp: { x: x2, y: 18, w: w - x2 - 10, h: h - 70 } };
      }
      function axes(T, r, xl, yl) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x, r.y + r.h); ctx.lineTo(r.x + r.w, r.y + r.h); ctx.stroke();
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ctx.fillText(xl, r.x + r.w / 2, r.y + r.h + 20);
        ctx.save(); ctx.translate(r.x - 38, r.y + r.h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
      }
      function tick(T, x, y, s, al, bl) { ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = al; ctx.textBaseline = bl; ctx.fillText(s, x, y); }
      function fmt(v) { return v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v >= 1 ? v.toFixed(2) : v >= 0.1 ? v.toFixed(3) : v.toPrecision(2); }
      function niceStep(x) { var e = Math.pow(10, Math.floor(Math.log10(x))), f = x / e; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e; }
      function draw() {
        var T = api.tokens(), Lw = layout();
        ctx.clearRect(0, 0, cv.w, cv.h);
        if (!run) return;
        // 입자 화면
        var q = Lw.sq, sc = q.w / run.L;
        ctx.fillStyle = T.figPanel; ctx.fillRect(q.x, q.y, q.w, q.h); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(q.x, q.y, q.w, q.h);
        var ds = q.w > 260 ? 1.8 : 1.4;
        ctx.globalAlpha = 0.45; ctx.fillStyle = T.figMuted;
        for (var i = 0; i < run.NP; i++) if (run.bl[i]) ctx.fillRect(q.x + run.X[i] * sc - ds / 2, q.y + run.Y[i] * sc - ds / 2, ds, ds);
        ctx.globalAlpha = 0.8; ctx.fillStyle = T.figGreen;
        for (i = 0; i < run.NP; i++) if (!run.bl[i]) ctx.fillRect(q.x + run.X[i] * sc - ds / 2, q.y + run.Y[i] * sc - ds / 2, ds, ds);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.arc(q.x + q.w / 2, q.y + q.h / 2, run.p.w * sc, 0, 7); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figPaper; ctx.globalAlpha = 0.85; ctx.fillRect(q.x + 3, q.y + 3, 128, 34); ctx.globalAlpha = 1;
        ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText('한 변 ' + run.L.toFixed(1) + ' µm', q.x + 6, q.y + 6);
        ctx.fillStyle = T.figRed; ctx.fillText('표백 원 w = ' + run.p.w.toFixed(1) + ' µm', q.x + 6, q.y + 22);
        // 회복 곡선
        var r = Lw.rec, tmin = -NPRE * run.dt, tmax = run.T;
        axes(T, r, '시간 t (s)', '정규화 형광');
        var mx = function (t) { return r.x + (t - tmin) / (tmax - tmin) * r.w; }, my = function (v) { return r.y + r.h - Math.max(0, Math.min(1.15, v)) / 1.15 * r.h; };
        var stp = niceStep(tmax / 4);
        for (var tv = 0; tv <= tmax * 1.001; tv += stp) tick(T, mx(tv), r.y + r.h + 4, fmt(tv), 'center', 'top');
        [0, 0.5, 1].forEach(function (v) { tick(T, r.x - 5, my(v), String(v), 'right', 'middle'); ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(r.x, my(v)); ctx.lineTo(r.x + r.w, my(v)); ctx.stroke(); });
        var Fi = run.pre > 0 && run.step > NPRE ? run.pre / NPRE : null;
        if (Fi === null && run.step > 0) { var ss = 0; for (i = 0; i < run.Fs.length; i++) ss += run.Fs[i]; Fi = ss / run.Fs.length; }
        ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.8; ctx.beginPath();
        for (i = 0; i < run.ts.length; i++) { var X_ = mx(run.ts[i]), Y_ = my(run.Fs[i] / Fi); if (i) ctx.lineTo(X_, Y_); else ctx.moveTo(X_, Y_); }
        ctx.stroke();
        if (run.done) {
          var f = run.fit;
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]); ctx.beginPath();
          for (i = 0; i <= 200; i++) { var tt = tmax * i / 200, v = run.fitCurve(tt); if (i) ctx.lineTo(mx(tt), my(v)); else ctx.moveTo(mx(tt), my(v)); }
          ctx.stroke();
          ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(mx(0), my(f.Finf)); ctx.lineTo(r.x + r.w, my(f.Finf)); ctx.stroke();
          ctx.setLineDash([3, 3]); ctx.strokeStyle = T.figRed; ctx.beginPath();
          var yh = f.F0 + 0.5 * (f.Finf - f.F0);
          ctx.moveTo(mx(f.th), my(0)); ctx.lineTo(mx(f.th), my(yh)); ctx.lineTo(mx(0), my(yh)); ctx.stroke(); ctx.setLineDash([]);
          ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillStyle = T.figInk;
          ctx.fillText('F∞ = ' + f.Finf.toFixed(2), r.x + r.w - 4, my(f.Finf) - 3);
          ctx.textAlign = 'left'; ctx.fillStyle = T.figRed; ctx.fillText('t½', mx(f.th) + 4, my(0) - 4);
        }
        ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
        ctx.fillStyle = T.figGreen; ctx.fillText('측정(원 안의 형광)', r.x + r.w - 6, r.y + r.h - 34);
        ctx.fillStyle = T.figInk; ctx.fillText('점선: 맞춘 곡선', r.x + r.w - 6, r.y + r.h - 18);
        // t½–w² 비교
        var c = Lw.cmp;
        axes(T, c, 'w² (µm²)', 't½ (s)');
        var thmax = 0; comp.forEach(function (o) { thmax = Math.max(thmax, o.th); });
        if (!comp.length) {
          ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          if (busy) { ctx.fillText('계산 중…', c.x + c.w / 2, c.y + c.h / 2); } else { ctx.fillText('‘w = 1·2·3 µm 비교’', c.x + c.w / 2, c.y + c.h / 2 - 9); ctx.fillText('를 눌러 보자', c.x + c.w / 2, c.y + c.h / 2 + 9); }
        } else {
          var ym = thmax * 1.3, cx_ = function (v) { return c.x + v / 10 * c.w; }, cy_ = function (v) { return c.y + c.h - v / ym * c.h; };
          [0, 4, 9].forEach(function (v) { tick(T, cx_(v), c.y + c.h + 4, String(v), 'center', 'top'); });
          var ys = niceStep(ym / 3); for (var yv = 0; yv <= ym; yv += ys) tick(T, c.x - 5, cy_(yv), fmt(yv), 'right', 'middle');
          ctx.save(); ctx.beginPath(); ctx.rect(c.x, c.y, c.w, c.h); ctx.clip();
          ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]); ctx.beginPath();
          ctx.moveTo(cx_(0), cy_(0)); var sxy = 0, sxx = 0; comp.forEach(function (o) { sxy += o.w * o.w * o.th; sxx += Math.pow(o.w, 4); });
          ctx.lineTo(cx_(9), cy_(sxy / sxx * 9)); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
          comp.forEach(function (o) { ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(cx_(o.w * o.w), cy_(o.th), 4.5, 0, 7); ctx.fill(); });
          ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
          ctx.fillText('점선: t½ ∝ w² 맞춤', c.x + 6, c.y + 2);
        }
        // 읽기 값
        rT.set(run.step > NPRE ? fmt(Math.max(0, run.ts[run.ts.length - 1])) + ' s' : '표백 전');
        if (run.done) {
          rTh.set(fmt(run.fit.th) + ' s'); rD.set(fmt(run.fit.D) + ' µm²/s'); rM.set(Math.max(0, Math.min(1, run.fit.Mf)).toFixed(2));
        } else { rTh.set('측정 중'); rD.set('–'); rM.set('–'); }
      }
      api.onResize(draw);
      if (api.onTheme) api.onTheme(draw);
      start();
    }
  });
})();
