/* 생화학 12 유전 정보의 흐름: 속도론적 교정 시뮬레이터 — 무작위 tRNA 도착을 몬테카를로로 따라가며 오류율·GTP 소비·신장 속도의 맞바꿈을 본다 */
Sims.register('mj-kinetic-proofreading', {
  title: '속도론적 교정 — GTP 를 써서 한 번 더 고르면 오류율은 얼마나 내려갈까?',
  caption: '단순 모형(문제 17 과 같은 꼴): 결합한 삼중 복합체는 해리(k_off) 또는 GTP 가수 분해(m)로 가고, 가수 분해 뒤에는 해리(같은 k_off) 또는 펩타이드 전이(속도 상수 = m 과 같게 둠)로 간다. ' +
    '올바른 tRNA 의 k_off = 1 s⁻¹, 틀린 tRNA 의 k_off = e^(ΔΔG/RT) s⁻¹ (310 K)이고, 각 tRNA 의 도착 속도는 10 s⁻¹ × 농도 비이다. 통과 확률은 단계마다 m/(m + k_off). ' +
    '점 하나가 tRNA 한 번의 도착이다: 회색 = 초기 선택에서 해리, 호박색 = GTP 를 쓴 뒤 교정에서 버림, 초록 = 올바른 아미노산 결합, 빨강 = 틀린 아미노산 결합. ' +
    '아래 그래프는 m 에 따른 이론 오류율(실선)과 기준선 f₀ = e^(−ΔΔG/RT)·(농도 비), f₀²·(농도 비)(점선), 그리고 신장 속도·GTP 소비를 보여 준다. 주황 점은 몬테카를로로 센 값이다. ' +
    '‘예제 15’는 f₀ = 1/100(ΔΔG = 11.9 kJ/mol), 틀린 tRNA 10배, m 을 느리게 하여 오류율 ≈ 10⁻³ 을 재현하고, ‘문제 17 조건’은 문제 17 의 수치(k_off = 1·100 s⁻¹, m = 0.1 s⁻¹)만 불러온다. 몬테카를로는 틀린 결합이 몇 개 쌓이지 않으면 값이 크게 흔들리므로, 그때는 이론값을 읽는다.',
  init: function (api) {
    var RT = 8.314e-3 * 310, KC = 1, ARR = 10;
    var st = { ddg: 11.87, ratio: 1, pr: true, lm: -1, run: true };
    var cnt;
    function reset() { cnt = { arr: 0, d1: 0, d2: 0, c: 0, w: 0, gtp: 0, t: 0 }; }
    reset();
    var dots = [];
    var cv = api.canvas({ aspect: function (w) { return w < 640 ? 1.55 : 0.62; }, label: 'tRNA 도착의 운명을 점으로 보여 주는 흐름도와 m 에 따른 오류율·신장 속도 그래프' });
    var ctx = cv.ctx;
    var rE = api.readout('오류율 (이론)  '), rM = api.readout('몬테카를로  '), rS = api.readout('단계별 오류 비  '), rG = api.readout('아미노산당 GTP  '), rV = api.readout('신장 속도  ');
    function sup(e) { var map = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(e).split('').map(function (c) { return map[c]; }).join(''); }
    function sci(v, d) {
      if (!(v > 0)) return '0';
      var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
      if (+m.toFixed((d || 2) - 1) >= 10) { m /= 10; e += 1; }
      if (e >= -2 && e <= 2) { var ps = v.toPrecision(d || 2); return ps.indexOf('e') >= 0 ? String(+ps) : ps; }
      return m.toFixed((d || 2) - 1) + '×10' + sup(e);
    }
    var sD = api.slider({ id: 'mj-kinetic-proofreading-ddg', label: 'ΔΔG', min: 0, max: 20, step: 0.01, value: st.ddg, format: function (v) { return v.toFixed(1) + ' kJ/mol (f₀ = ' + sci(Math.exp(-v / RT)) + ')'; }, onInput: function (v) { st.ddg = v; reset(); draw(); } });
    var sR = api.slider({ id: 'mj-kinetic-proofreading-ratio', label: '틀린 tRNA 농도 비', min: 1, max: 20, step: 1, value: st.ratio, format: function (v) { return v + '배'; }, onInput: function (v) { st.ratio = v; reset(); draw(); } });
    var sM = api.slider({ id: 'mj-kinetic-proofreading-m', label: 'GTP 가수 분해 m', min: -2, max: 3, step: 0.02, value: st.lm, format: function (v) { var m = Math.pow(10, v); return (m < 1 ? m.toPrecision(2) : m < 100 ? m.toFixed(1) : m.toFixed(0)) + ' s⁻¹ ' + (v < -0.5 ? '(느림)' : v > 1.5 ? '(빠름)' : ''); }, onInput: function (v) { st.lm = v; reset(); draw(); } });
    var g = api.group();
    var pb = api.button('교정 단계 켜짐', function () { st.pr = !st.pr; pb.setAttribute('aria-pressed', String(st.pr)); pb.textContent = st.pr ? '교정 단계 켜짐' : '교정 단계 꺼짐'; reset(); draw(); }, { toggle: true, pressed: true, parent: g });
    var playB = api.button('멈춤', function () { st.run = !st.run; playB.textContent = st.run ? '멈춤' : '재생'; if (st.run) loop.play(); else loop.pause(); }, { parent: g });
    api.button('10만 번 한꺼번에', function () { batch(100000); draw(); }, { parent: g });
    var g2 = api.group();
    function preset(ddg, ratio, lm) { st.pr = true; pb.setAttribute('aria-pressed', 'true'); pb.textContent = '교정 단계 켜짐'; sD.set(ddg); sR.set(ratio); sM.set(lm); reset(); batch(200000); draw(); }
    api.button('예제 15 (f₀ = 1/100, 10배, 느린 m)', function () { preset(RT * Math.log(100), 10, -2); }, { parent: g2 });
    api.button('문제 17 조건 (m = 0.1 s⁻¹)', function () { preset(RT * Math.log(100), 1, -1); }, { parent: g2 });
    function par(lm) {
      var m = Math.pow(10, lm === undefined ? st.lm : lm), kw = KC * Math.exp(st.ddg / RT), r = st.ratio;
      var p1c = m / (m + KC), p1w = m / (m + kw);
      var p2c = st.pr ? m / (m + KC) : 1, p2w = st.pr ? m / (m + kw) : 1;
      var pc = 1 / (1 + r), pw = r / (1 + r);
      var incC = pc * p1c * p2c, incW = pw * p1w * p2w;
      var err = incW / (incC + incW);
      var gtp = (pc * p1c + pw * p1w) / (incC + incW);
      // 도착 한 번에 걸리는 평균 시간: 기다림 + 결합 상태 + (가수 분해 뒤 상태)
      var aTot = ARR * (1 + r);
      var tc = 1 / (m + KC) + (st.pr ? p1c / (m + KC) : 0), tw = 1 / (m + kw) + (st.pr ? p1w / (m + kw) : 0);
      var tAtt = 1 / aTot + pc * tc + pw * tw;
      var speed = (incC + incW) / tAtt;
      return { m: m, kw: kw, p1c: p1c, p1w: p1w, p2c: p2c, p2w: p2w, pc: pc, err: err, gtp: gtp, speed: speed, step: p1w / p1c, tAtt: tAtt };
    }
    function one(P, show) {
      var cor = Math.random() < P.pc, fate;
      cnt.arr++;
      if (Math.random() >= (cor ? P.p1c : P.p1w)) fate = 0;
      else {
        cnt.gtp++;
        if (Math.random() >= (cor ? P.p2c : P.p2w)) fate = 1; else fate = cor ? 2 : 3;
      }
      if (fate === 0) cnt.d1++; else if (fate === 1) cnt.d2++; else if (fate === 2) cnt.c++; else cnt.w++;
      if (show) dots.push({ cor: cor, fate: fate, t: 0, y: Math.random() });
    }
    function batch(n) { var P = par(); for (var i = 0; i < n; i++) one(P, false); }
    var acc = 0;
    var loop = api.loop(function (dt) {
      var P = par();
      acc += dt * 14;
      while (acc >= 1) { one(P, true); acc -= 1; }
      for (var i = 0; i < 400; i++) one(P, false);   // 보이지 않는 시행을 함께 쌓아 통계를 빨리 모은다
      dots.forEach(function (d) { d.t += dt / 2.2; });
      dots = dots.filter(function (d) { return d.t < 1; });
      draw();
    });
    if (api.reduced) { st.run = false; playB.textContent = '재생'; loop.pause(); batch(20000); }
    var T0;
    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + T0.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = col; ctx.fillText(s, x, y); }
    function box(x, y, w, h, s, col) {
      ctx.fillStyle = T0.figPanel; ctx.strokeStyle = col || T0.figLine; ctx.lineWidth = 1.2;
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, 8); else ctx.rect(x, y, w, h); ctx.fill(); ctx.stroke();
      txt(s, x + w / 2, y + h / 2 + 4, T0.figInk, 'center', true, 12);
    }
    function arrow(x1, y1, x2, y2, col, wd) {
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = wd || 1.6;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      var a = Math.atan2(y2 - y1, x2 - x1), hl = 6 + wd * 1.5;
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); ctx.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill();
    }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function draw() {
      var T = T0 = api.tokens(), w = cv.w, h = cv.h, stk = w < 640;
      ctx.clearRect(0, 0, w, h);
      var P = par();
      // ── 흐름도 (위)
      var fh = stk ? h * 0.36 : h * 0.44;
      var bw = Math.min(104, w * 0.2), bh = 30, yb = fh * 0.38;
      var xs = [8, w * 0.27, w * 0.55, w - bw - 8];
      var labs = ['도착', 'R·T₃', stk ? 'GDP 상태' : 'GTP 가수 분해 뒤', '결합'], ly = stk ? yb - bh / 2 - 8 : yb - 12;
      xs.forEach(function (x, k) { box(x, yb - bh / 2, bw, bh, labs[k], k === 3 ? T.figGreen : null); });
      arrow(xs[0] + bw + 2, yb, xs[1] - 4, yb, T.figInk, 1.6);
      arrow(xs[1] + bw + 2, yb, xs[2] - 4, yb, T.figInk, 4);
      txt(stk ? 'm (GTP)' : 'm (비가역, GTP)', (xs[1] + bw + xs[2]) / 2, ly, T.figInk, 'center', false, 11);
      arrow(xs[2] + bw + 2, yb, xs[3] - 4, yb, T.figInk, 1.6);
      txt(st.pr ? (stk ? '교정' : '교정 통과') : (stk ? '(꺼짐)' : '(교정 꺼짐)'), (xs[2] + bw + xs[3]) / 2, ly, T.figInk, 'center', false, 11);
      var yd = fh - 18;
      txt('해리 (초기 선택)', xs[1] + bw / 2, yd + 4, T.figMuted, 'center', false, 11);
      txt('버림 (GTP 소비)', xs[2] + bw / 2, yd + 4, T.figAmber, 'center', false, 11);
      arrow(xs[1] + bw / 2, yb + bh / 2 + 2, xs[1] + bw / 2, yd - 12, T.figMuted, 1.2);
      if (st.pr) arrow(xs[2] + bw / 2, yb + bh / 2 + 2, xs[2] + bw / 2, yd - 12, T.figAmber, 1.2);
      // 점
      dots.forEach(function (d) {
        var col = d.fate === 0 ? T.figMuted : d.fate === 1 ? T.figAmber : d.fate === 2 ? T.figGreen : T.figRed;
        var x, y, t = d.t, jit = (d.y - 0.5) * 14;
        var c0 = xs[0] + bw / 2, c1 = xs[1] + bw / 2, c2 = xs[2] + bw / 2, c3 = xs[3] + bw / 2;
        if (t < 0.33) { x = lerp(c0, c1, t / 0.33); y = yb + jit; }
        else if (d.fate === 0) { x = c1 + jit; y = lerp(yb, yd - 14, (t - 0.33) / 0.67); }
        else if (t < 0.66) { x = lerp(c1, c2, (t - 0.33) / 0.33); y = yb + jit; }
        else if (d.fate === 1) { x = c2 + jit; y = lerp(yb, yd - 14, (t - 0.66) / 0.34); }
        else { x = lerp(c2, c3, (t - 0.66) / 0.34); y = yb + jit; }
        ctx.beginPath(); ctx.arc(x, y, d.cor ? 4 : 4, 0, 7); ctx.fillStyle = col; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
        if (!d.cor) { ctx.strokeStyle = T.figRed; ctx.lineWidth = 1; ctx.stroke(); }
      });
      txt('도착 ' + cnt.arr.toLocaleString('ko-KR') + ' · 초록 ' + cnt.c.toLocaleString('ko-KR') + ' · 빨강 ' + cnt.w.toLocaleString('ko-KR') + ' · GTP ' + cnt.gtp.toLocaleString('ko-KR'), 8, 14, T.figMuted, 'left', false, 11);
      // ── 그래프 (아래)
      var gy = fh + 6, gh = h - gy;
      var ra = stk ? { x: 0, y: gy, w: w, h: gh / 2 } : { x: 0, y: gy, w: w / 2, h: gh };
      var rb = stk ? { x: 0, y: gy + gh / 2, w: w, h: gh / 2 } : { x: w / 2, y: gy, w: w / 2, h: gh };
      var f0 = Math.exp(-st.ddg / RT) * st.ratio;
      var lo = Math.min(-8, Math.floor(Math.log10(Math.max(1e-12, f0 * f0 / st.ratio * 0.5))));
      lo = Math.max(lo, -12);
      var fa = frame(T, ra, [-2, 3], [lo, 0], '오류율 (로그)', 'm (s⁻¹, 로그)');
      function lineAt(f, yv, col, dash, lab) {
        if (yv < lo || yv > 0) return;
        ctx.save(); ctx.strokeStyle = col; ctx.setLineDash(dash); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(f.L, f.sy(yv)); ctx.lineTo(f.R, f.sy(yv)); ctx.stroke(); ctx.restore();
        txt(lab, f.R - 4, f.sy(yv) - 4, col, 'right', false, 11);
      }
      lineAt(fa, Math.log10(Math.min(1, f0 / (1 + f0))), T.figMuted, [5, 4], 'f₀ 한계 (한 번 선택)');
      lineAt(fa, Math.log10(Math.min(1, f0 * f0 / st.ratio / (1 + f0 * f0 / st.ratio))), T.figViolet, [5, 4], 'f₀² 한계 (두 번 선택)');
      plotF(fa, function (lm) { return Math.log10(par(lm).err); }, T.figRed, 2.4);
      dotAt(fa, st.lm, Math.log10(P.err), T.figRed);
      if (cnt.c + cnt.w > 0 && cnt.w > 0) dotAt(fa, st.lm, Math.log10(cnt.w / (cnt.c + cnt.w)), T.figAmber, true);
      // 속도와 GTP
      var vmax = 0, gmax = 1;
      for (var j = 0; j <= 50; j++) { var q = par(-2 + 5 * j / 50); vmax = Math.max(vmax, q.speed); gmax = Math.max(gmax, Math.min(q.gtp, 1e4)); }
      var fb = frame(T, rb, [-2, 3], [-3, Math.ceil(Math.log10(Math.max(vmax, gmax)) + 0.2)], '신장 속도 (aa/s) · aa 당 GTP (로그)', 'm (s⁻¹, 로그)');
      plotF(fb, function (lm) { return Math.log10(par(lm).speed); }, T.figGreen, 2.4);
      plotF(fb, function (lm) { return Math.log10(par(lm).gtp); }, T.figAmber, 2.0, [6, 3]);
      dotAt(fb, st.lm, Math.log10(P.speed), T.figGreen); dotAt(fb, st.lm, Math.log10(P.gtp), T.figAmber);
      txt('초록: 속도', fb.R - 4, fb.Tp + 14, T.figGreen, 'right', true, 11);
      txt('호박 점선: GTP', fb.R - 4, fb.Tp + 28, T.figAmber, 'right', true, 11);
      rE.set(sci(P.err));
      rM.set(cnt.c + cnt.w > 0 ? sci(cnt.w / (cnt.c + cnt.w)) + ' (' + (cnt.c + cnt.w).toLocaleString('ko-KR') + '개 결합 중 ' + cnt.w + '개' + (cnt.w < 10 ? ', 표본이 적어 아직 믿기 어렵다' : '') + ')' : '– (아직 결합 없음)');
      rS.set(sci(P.step, 3) + (st.pr ? ' (두 번 → ' + sci(P.step * P.step, 2) + ')' : ' (한 번)'));
      rG.set(P.gtp.toFixed(P.gtp < 100 ? 1 : 0) + (cnt.c + cnt.w > 0 ? ' (센 값 ' + (cnt.gtp / (cnt.c + cnt.w)).toFixed(1) + ')' : ''));
      rV.set(sci(P.speed, 2) + ' aa/s');
    }
    function frame(T, r, xr, yr, title, xlab) {
      var L = r.x + 46, R = r.x + r.w - 10, Tp = r.y + 22, B = r.y + r.h - 34;
      var sx = function (x) { return L + (x - xr[0]) / (xr[1] - xr[0]) * (R - L); }, sy = function (y) { return B - (y - yr[0]) / (yr[1] - yr[0]) * (B - Tp); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Tp, R - L, B - Tp); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.font = '11px ' + T.fontMono;
      for (var x = xr[0]; x <= xr[1]; x++) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText(x === 0 ? '1' : x === 1 ? '10' : x === 2 ? '100' : '10' + sup(x), sx(x), B + 13); }
      var stp = (yr[1] - yr[0]) > 6 ? 2 : 1;
      for (var y = yr[0]; y <= yr[1]; y += stp) { ctx.fillStyle = T.figMuted; ctx.textAlign = 'right'; ctx.fillText(y === 0 ? '1' : '10' + sup(y), L - 4, sy(y) + 4);
        ctx.save(); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(L, sy(y)); ctx.lineTo(R, sy(y)); ctx.stroke(); ctx.restore(); }
      txt(title, L, r.y + 14, T.figInk, 'left', true, 12);
      txt(xlab, (L + R) / 2, B + 28, T.figInk, 'center', false, 11);
      var f = { L: L, R: R, Tp: Tp, B: B, sx: sx, sy: sy, yr: yr };
      ctx.save(); ctx.strokeStyle = T.figInk; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(sx(st.lm), Tp); ctx.lineTo(sx(st.lm), B); ctx.stroke(); ctx.restore();
      return f;
    }
    function plotF(f, fn, col, wd, dash) {
      ctx.save(); ctx.beginPath(); ctx.rect(f.L, f.Tp, f.R - f.L, f.B - f.Tp); ctx.clip(); ctx.beginPath();
      for (var j = 0; j <= 160; j++) { var x = -2 + 5 * j / 160, y = fn(x); var X = f.sx(x), Y = f.sy(Math.max(f.yr[0] - 1, Math.min(f.yr[1] + 1, y))); if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.setLineDash(dash || []); ctx.stroke(); ctx.restore();
    }
    function dotAt(f, x, y, col, ring) {
      if (!(y >= f.yr[0] && y <= f.yr[1])) return;
      ctx.beginPath(); ctx.arc(f.sx(x), f.sy(y), ring ? 7 : 5, 0, 7);
      if (ring) { ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.stroke(); } else { ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = T0.figPaper; ctx.lineWidth = 1.5; ctx.stroke(); }
    }
    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
