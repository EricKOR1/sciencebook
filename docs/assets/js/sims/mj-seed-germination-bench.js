/* 식물생리학 6 ⑤: 종자 발아 실험대 — 수분 시간 모형 θH = (Ψ − Ψb)·tg 로 종자 100 개의 발아 시각을 정하고,
   문턱 분포·누적 발아율 G(t) = Φ((Ψ − θH/t − Ψb(50))/σ)·앱시스산–지베렐린 상호 억제 상평면을 함께 본다 */
Sims.register('mj-seed-germination-bench', {
  title: '종자 발아 실험대 — 수분 시간 모형과 문턱의 분포',
  caption: '‘시작’을 누르면 시간이 흐르며 누적 발아율 곡선이 그려지고, 종자 격자에서 싹튼 종자가 하나씩 켜진다. 아래 분포 그림의 빨간 문턱선 Ψ − θH/t 는 시간이 갈수록 오른쪽(바깥 Ψ 쪽)으로 움직이며, 그 왼쪽에 문턱 Ψb 를 가진 종자가 싹튼 종자이다. ' +
    '바깥 수분 퍼텐셜 Ψ, 수분 시간 θH, 집단의 문턱 평균 Ψb(50)·표준 편차 σ 를 바꾸거나 앱시스산(Ψb(50) +0.5 MPa)·지베렐린(−0.2 MPa)·후숙(하루당 −0.02 MPa)을 적용해 곡선이 어떻게 옮겨지는지 보자. ' +
    '모형은 본문 ⑤의 수분 시간 모형이며, 모든 종자의 θH 가 같고 Ψb 가 정규 분포를 따른다고 가정했다(종자 100 개는 분포의 백분위 값으로 정했다). ' +
    '오른쪽 아래 상평면은 본문의 상호 억제 식(sa, sg, n = 3, K = 1.5 의 모식 값)으로, 처리가 앱시스산 합성(sa)·지베렐린 합성(sg)을 바꾸어 휴면 교점이 사라지는지를 보여 주는 정성적 그림이다 — 두 모형 사이의 정량적 대응은 가정하지 않았다.',
  init: function (api) {
    var DEF = { psi: -0.2, th: 60, pb: -0.9, sg: 0.3, days: 0 };
    var st = { psi: DEF.psi, th: DEF.th, pb: DEF.pb, sg: DEF.sg, days: DEF.days, aba: false, ga: false, t: 0 };
    var TMAX = 200;
    var hist = [];   // 지나온 (t, G) 기록 — 처음엔 비어 있다
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.05 : 0.68; }, label: '누적 발아율 곡선, 종자 격자, 문턱 분포, 앱시스산–지베렐린 상평면' });
    var ctx = cv.ctx;
    var rT = api.readout('시간 t ');
    var rL = api.readout('문턱선 Ψ − θH/t ');
    var rG = api.readout('발아율 G(t) · 싹튼 종자 ');
    var rP = api.readout('유효 Ψb(50) · 50 % 시간 ');

    var g1 = api.group();
    var sPsi = api.slider({ parent: g1, id: 'mj-seed-germination-bench-psi', label: '바깥 수분 퍼텐셜 Ψ (MPa)', min: -1.5, max: 0, step: 0.05, value: st.psi,
      format: function (v) { return fs(v, 2); }, onInput: function (v) { st.psi = v; changed(); } });
    var sTh = api.slider({ parent: g1, id: 'mj-seed-germination-bench-th', label: '수분 시간 θH (MPa·h)', min: 20, max: 80, step: 1, value: st.th,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.th = v; changed(); } });
    var g2 = api.group();
    var sPb = api.slider({ parent: g2, id: 'mj-seed-germination-bench-pb', label: '문턱 평균 Ψb(50) (MPa)', min: -1.5, max: -0.2, step: 0.05, value: st.pb,
      format: function (v) { return fs(v, 2); }, onInput: function (v) { st.pb = v; changed(); } });
    var sSg = api.slider({ parent: g2, id: 'mj-seed-germination-bench-sg', label: '문턱의 표준 편차 σ (MPa)', min: 0.1, max: 0.5, step: 0.01, value: st.sg,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.sg = v; changed(); } });
    var g3 = api.group();
    var sDay = api.slider({ parent: g3, id: 'mj-seed-germination-bench-days', label: '후숙 일수 (일)', min: 0, max: 30, step: 1, value: st.days,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { st.days = v; changed(); } });
    var sT = api.slider({ parent: g3, id: 'mj-seed-germination-bench-t', label: '시간 t (h)', min: 0, max: TMAX, step: 1, value: 0,
      format: function (v) { return v.toFixed(0); }, onInput: function (v) { jumpTo(v); } });
    var tOut = sT.input.parentNode.querySelector('output');
    var g4 = api.group();
    var bAba = api.button('앱시스산 처리', function (b) { st.aba = !st.aba; b.setAttribute('aria-pressed', st.aba ? 'true' : 'false'); changed(); }, { parent: g4, toggle: true });
    var bGa = api.button('지베렐린 처리', function (b) { st.ga = !st.ga; b.setAttribute('aria-pressed', st.ga ? 'true' : 'false'); changed(); }, { parent: g4, toggle: true });
    var g5 = api.group();
    var bPlay = api.button('시작', function () { if (L.wanted) { L.pause(); setPlay(false); } else { if (st.t >= TMAX) jumpTo(0); L.play(); setPlay(true); } }, { parent: g5, primary: true });
    api.button('처음으로', function () { L.pause(); setPlay(false); jumpTo(0); }, { parent: g5 });
    api.button('예제 6 조건', function () { setAll(0, 40, -1.0, 0.25, 0, false, false); }, { parent: g5 });
    api.button('처음 값', function () { setAll(DEF.psi, DEF.th, DEF.pb, DEF.sg, DEF.days, false, false); }, { parent: g5 });

    function setPlay(p) { bPlay.textContent = p ? '멈춤' : '시작'; }
    function setAll(psi, th, pb, sg, days, aba, ga) {
      sPsi.set(psi); sTh.set(th); sPb.set(pb); sSg.set(sg); sDay.set(days);
      st.aba = aba; st.ga = ga; bAba.setAttribute('aria-pressed', 'false'); bGa.setAttribute('aria-pressed', 'false');
      L.pause(); setPlay(false); jumpTo(0);
    }
    function fs(v, n) { var s = v.toFixed(n); if (+s === 0) s = (0).toFixed(n); return v < 0 && +s !== 0 ? s.replace('-', '−') : s; }
    // 표준 정규 누적 분포(Abramowitz–Stegun 7.1.26 의 erf 근사, 오차 1.5e-7)
    function Phi(z) {
      var x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
      var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
      return z >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y);
    }
    // 역함수(이분법)
    function PhiInv(p) { var a = -8, b = 8; for (var i = 0; i < 80; i++) { var m = 0.5 * (a + b); if (Phi(m) < p) a = m; else b = m; } return 0.5 * (a + b); }
    var Q = []; for (var i = 0; i < 100; i++) Q.push(PhiInv((i + 0.5) / 100));
    // 격자 자리: 백분위를 섞어 배치(고정된 섞기)
    var ORDER = []; for (i = 0; i < 100; i++) ORDER.push(i);
    var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    for (i = 99; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var tmp = ORDER[i]; ORDER[i] = ORDER[j]; ORDER[j] = tmp; }

    function pbEff() { return st.pb + (st.aba ? 0.5 : 0) + (st.ga ? -0.2 : 0) - 0.02 * st.days; }
    function G(t) { if (t <= 0) return 0; return Phi((st.psi - st.th / t - pbEff()) / st.sg); }
    function tg(i) { var b = pbEff() + st.sg * Q[i]; return st.psi > b ? st.th / (st.psi - b) : Infinity; }
    function t50() { var d = st.psi - pbEff(); return d > 0 ? st.th / d : Infinity; }

    function rebuildHist() {
      hist = [];
      var n = Math.max(1, Math.round(st.t));
      for (var k = 0; k <= n; k++) { var tt = st.t * k / n; hist.push([tt, G(tt)]); }
    }
    function jumpTo(t) { st.t = Math.max(0, Math.min(TMAX, t)); sT.input.value = st.t; tOut.textContent = Math.round(st.t); rebuildHist(); update(); }
    function changed() { rebuildHist(); update(); }

    var L = api.loop(function (dt) {
      if (!(dt > 0)) return;
      st.t = Math.min(TMAX, st.t + dt * 20);   // 1 초에 20 h
      hist.push([st.t, G(st.t)]);
      sT.input.value = Math.round(st.t); tOut.textContent = Math.round(st.t);
      if (st.t >= TMAX) { L.pause(); setPlay(false); }
      update();
    });
    L.pause();

    // ── 상호 억제 상평면(정성 그림) ──
    var NH = 3, KK = 1.5;
    function sA() { return 2.4 + (st.aba ? 1.2 : 0) - 0.03 * st.days; }
    function sGg() { return 2.4 + (st.ga ? 1.0 : 0); }
    function toggleFps(sa, sg) {
      var h = function (a) { return a - sa / (1 + Math.pow(sg / (1 + Math.pow(a / KK, NH)) / KK, NH)); };
      var out = [], prev = h(1e-4), N = 1400, amax = 4.5;
      for (var k = 1; k <= N; k++) {
        var a = 1e-4 + amax * k / N, v = h(a);
        if (prev * v < 0) { var lo = a - amax / N, hi = a; for (var q = 0; q < 50; q++) { var m = 0.5 * (lo + hi); if (h(lo) * h(m) <= 0) hi = m; else lo = m; } var aa = 0.5 * (lo + hi); out.push([aa, sg / (1 + Math.pow(aa / KK, NH))]); }
        prev = v;
      }
      return out;
    }

    function update() {
      var thr = st.t > 0 ? st.psi - st.th / st.t : -Infinity;
      var n = 0; for (var i = 0; i < 100; i++) if (tg(i) <= st.t) n++;
      rT.set(st.t.toFixed(0) + ' h');
      rL.set(st.t > 0 ? fs(thr, 2) + ' MPa' : '— (t = 0)');
      rG.set((100 * G(st.t)).toFixed(0) + ' % · ' + n + ' / 100');
      var tt = t50();
      rP.set(fs(pbEff(), 2) + ' MPa · ' + (isFinite(tt) ? tt.toFixed(0) + ' h' : '도달 못 함'));
      draw();
    }

    function axes(T, r, x0, x1, y0, y1, xt, yt, xlab, ylab, xf, yf) {
      var Lx = r.x + 42, R = r.x + r.w - 10, Tp = r.y + 24, B = r.y + r.h - 32;
      var sx = function (v) { return Lx + (v - x0) / (x1 - x0) * (R - Lx); };
      var sy = function (v) { return B - (v - y0) / (y1 - y0) * (B - Tp); };
      ctx.lineWidth = 1; ctx.strokeStyle = T.rule; ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody;
      ctx.textAlign = 'center';
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(sx(v), Tp); ctx.lineTo(sx(v), B); ctx.stroke(); ctx.fillText(xf(v), sx(v), B + 14); });
      ctx.textAlign = 'right';
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(Lx, sy(v)); ctx.lineTo(R, sy(v)); ctx.stroke(); ctx.fillText(yf(v), Lx - 5, sy(v) + 4); });
      ctx.strokeStyle = T.figInk; ctx.strokeRect(Lx, Tp, R - Lx, B - Tp);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(ylab, Lx, r.y + 14);
      ctx.textAlign = 'right'; ctx.fillText(xlab, R, B + 28);
      return { sx: sx, sy: sy, L: Lx, R: R, Tp: Tp, B: B };
    }

    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var w = cv.w, h = cv.h;
      if (w < 560) {
        curvePanel(T, { x: 0, y: 0, w: w, h: h * 0.27 });
        gridPanel(T, { x: 0, y: h * 0.27, w: w, h: h * 0.24 });
        histPanel(T, { x: 0, y: h * 0.51, w: w, h: h * 0.25 });
        phasePanel(T, { x: w * 0.1, y: h * 0.76, w: w * 0.8, h: h * 0.24 });
      } else {
        curvePanel(T, { x: 0, y: 0, w: w * 0.6, h: h * 0.52 });
        histPanel(T, { x: 0, y: h * 0.52, w: w * 0.6, h: h * 0.48 });
        gridPanel(T, { x: w * 0.6, y: 0, w: w * 0.4, h: h * 0.5 });
        phasePanel(T, { x: w * 0.6, y: h * 0.5, w: w * 0.4, h: h * 0.5 });
      }
    }
    function curvePanel(T, r) {
      var a = axes(T, r, 0, TMAX, 0, 1, [0, 40, 80, 120, 160, 200], [0, 0.25, 0.5, 0.75, 1], '시간 t (h)', '누적 발아율 G(t)', function (v) { return String(v); }, function (v) { return String(v); });
      if (!hist.length || st.t === 0) {
        ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText('‘시작’을 누르면 곡선이 그려진다', (a.L + a.R) / 2, (a.Tp + a.B) / 2);
        return;
      }
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.6; ctx.beginPath();
      hist.forEach(function (p, k) { var X = a.sx(p[0]), Y = a.sy(p[1]); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.stroke();
      var X = a.sx(st.t), Y = a.sy(G(st.t));
      ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(X, Y, 4.5, 0, 2 * Math.PI); ctx.fill();
      ctx.setLineDash([3, 3]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(a.L, a.sy(0.5)); ctx.lineTo(a.R, a.sy(0.5)); ctx.stroke(); ctx.setLineDash([]);
    }
    function gridPanel(T, r) {
      var n = 10, cell = Math.min((r.w - 30) / n, (r.h - 36) / n), x0 = r.x + (r.w - cell * n) / 2, y0 = r.y + 24;
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText('종자 100 개 (초록: 싹틈)', r.x + r.w / 2, r.y + 14);
      for (var k = 0; k < 100; k++) {
        var i = ORDER[k], cx = x0 + (k % n + 0.5) * cell, cy = y0 + (Math.floor(k / n) + 0.5) * cell;
        var done = tg(i) <= st.t;
        ctx.fillStyle = done ? T.figGreen : T.figSoftAmber; ctx.strokeStyle = done ? T.figGreen : T.figAmber; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.ellipse(cx, cy, cell * 0.3, cell * 0.38, 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        if (done) { ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy - cell * 0.3); ctx.quadraticCurveTo(cx + cell * 0.25, cy - cell * 0.55, cx + cell * 0.1, cy - cell * 0.5); ctx.stroke(); }
      }
    }
    function histPanel(T, r) {
      var x0 = -2.5, x1 = 0.5;
      var a = axes(T, r, x0, x1, 0, 1.15, [-2.5, -2, -1.5, -1, -0.5, 0, 0.5], [], '문턱 수분 퍼텐셜 Ψb (MPa)', '종자 수(0.1 MPa 구간)', function (v) { return fs(v, 1); }, function () { return ''; });
      var thr = st.t > 0 ? st.psi - st.th / st.t : -Infinity;
      var bins = {}, mx = 1, i;
      for (i = 0; i < 100; i++) { var b = pbEff() + st.sg * Q[i]; var k = Math.floor((b - x0) / 0.1); bins[k] = (bins[k] || 0) + 1; }
      for (var key in bins) mx = Math.max(mx, bins[key]);
      var top = Math.max(mx, 6);
      for (key in bins) {
        var lo = x0 + (+key) * 0.1, hi = lo + 0.1;
        if (hi < x0 || lo > x1) continue;
        var X0 = a.sx(Math.max(lo, x0)), X1 = a.sx(Math.min(hi, x1)), Y = a.sy(bins[key] / top);
        ctx.fillStyle = hi <= thr ? T.figSoftGreen : T.figSoftAmber; ctx.strokeStyle = hi <= thr ? T.figGreen : T.figAmber; ctx.lineWidth = 1;
        ctx.fillRect(X0 + 0.5, Y, X1 - X0 - 1, a.B - Y); ctx.strokeRect(X0 + 0.5, Y, X1 - X0 - 1, a.B - Y);
      }
      // 정규 분포(같은 눈금: 100 × 0.1 × pdf)
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.beginPath();
      for (i = 0; i <= 300; i++) { var x = x0 + (x1 - x0) * i / 300, z = (x - pbEff()) / st.sg, y = 100 * 0.1 * Math.exp(-0.5 * z * z) / (st.sg * Math.sqrt(2 * Math.PI)); var Y2 = a.sy(Math.min(1.15, y / top)); if (i) ctx.lineTo(a.sx(x), Y2); else ctx.moveTo(a.sx(x), Y2); }
      ctx.stroke();
      // 바깥 Ψ
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(a.sx(st.psi), a.B); ctx.lineTo(a.sx(st.psi), a.B - 12); ctx.stroke();
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = T.paper; ctx.strokeText('바깥 Ψ', a.sx(st.psi), a.B - 16); ctx.fillStyle = T.figAmber; ctx.fillText('바깥 Ψ', a.sx(st.psi), a.B - 16);
      // 문턱선
      if (thr > x0) {
        var tx = a.sx(Math.min(thr, x1));
        ctx.setLineDash([6, 4]); ctx.strokeStyle = T.figRed; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(tx, a.Tp); ctx.lineTo(tx, a.B); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = T.figRed; ctx.textAlign = tx > (a.L + a.R) / 2 ? 'right' : 'left'; ctx.font = '11px ' + T.fontBody;
        var lx = tx + (ctx.textAlign === 'left' ? 4 : -4); ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = T.paper; ctx.strokeText('문턱선 Ψ − θH/t →', lx, a.Tp + 12);
        ctx.fillText('문턱선 Ψ − θH/t →', lx, a.Tp + 12);
      } else {
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(st.t > 0 ? '문턱선은 아직 왼쪽 밖' : '문턱선은 시간이 지나야 나타난다', a.L + 6, a.Tp + 12);
      }
    }
    function phasePanel(T, r) {
      var sa = sA(), sg = sGg();
      var a = axes(T, r, 0, 4, 0, 4, [0, 1, 2, 3, 4], [0, 1, 2, 3, 4], '앱시스산 a', '지베렐린 g (상호 억제, 모식)', function (v) { return String(v); }, function (v) { return String(v); });
      ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.Tp, a.R - a.L, a.B - a.Tp); ctx.clip();
      ctx.lineWidth = 2.2; ctx.strokeStyle = T.figBlue; ctx.beginPath();
      for (var i = 0; i <= 200; i++) { var g = 4 * i / 200, aa = sa / (1 + Math.pow(g / KK, NH)); if (i) ctx.lineTo(a.sx(aa), a.sy(g)); else ctx.moveTo(a.sx(aa), a.sy(g)); }
      ctx.stroke();
      ctx.strokeStyle = T.figRed; ctx.beginPath();
      for (i = 0; i <= 200; i++) { var x = 4 * i / 200, gg = sg / (1 + Math.pow(x / KK, NH)); if (i) ctx.lineTo(a.sx(x), a.sy(gg)); else ctx.moveTo(a.sx(x), a.sy(gg)); }
      ctx.stroke();
      var f = toggleFps(sa, sg);
      f.forEach(function (p, k) {
        var stable = f.length === 1 || k !== 1;
        ctx.fillStyle = stable ? T.figInk : T.paper; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(a.sx(p[0]), a.sy(p[1]), 5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      });
      ctx.restore();
      var dorm = f.some(function (p) { return p[0] > p[1] && (f.length === 1 || f.indexOf(p) !== 1); });
      var germ = f.some(function (p) { return p[1] > p[0] && (f.length === 1 || f.indexOf(p) !== 1); });
      ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillStyle = dorm ? T.figBlue : T.figMuted;
      ctx.fillText(dorm ? '휴면 교점 있음' : '휴면 교점 사라짐', a.R - 4, a.Tp + 14);
      ctx.fillStyle = germ ? T.figRed : T.figMuted;
      ctx.fillText(germ ? '발아 교점 있음' : '발아 교점 없음', a.R - 4, a.Tp + 28);
    }

    api.onResize(draw);
    if (api.onTheme) api.onTheme(draw);
    update();
  }
});
