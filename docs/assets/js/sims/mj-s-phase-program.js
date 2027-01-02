/* mbio-2 DNA 복제: S 기 복제 프로그램 — 1 Mb 구간에서 후보 원점의 발화, 분기점 진행, 복제된 분율, 마지막 구간, 두 색 섬유 무늬 */
(function () {
  function mulberry(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var G = 1000, BIN = 0.5, NB = 2000, TMAX = 900;
  // p: { rho(/kb), even, mode('once'|'const'|'ramp'), k(/kb/min², ramp), I0(/kb/min, const), v(kb/min), stall(100 kb 당 정지 확률), seed }
  function run(p) {
    var rnd = mulberry(p.seed * 9973 + 11);
    var cand = [];
    if (p.even) {
      var d = 1 / p.rho, off = rnd() * d;
      for (var x = off; x < G; x += d) cand.push(x);
    } else {
      var lam = G * p.rho, n;
      if (lam > 60) { var u1 = rnd(), u2 = rnd(); n = Math.max(0, Math.round(lam + Math.sqrt(lam) * Math.sqrt(-2 * Math.log(u1 || 1e-12)) * Math.cos(2 * Math.PI * u2))); }
      else { n = 0; var L = Math.exp(-lam), q = 1; do { n++; q *= rnd(); } while (q > L); n--; }
      for (var i = 0; i < n; i++) cand.push(rnd() * G);
      cand.sort(function (a, b) { return a - b; });
    }
    var ev = cand.map(function (x) {
      var U = rnd() || 1e-12, t;
      if (p.mode === 'once') t = 0;
      else if (p.mode === 'const') t = -Math.log(U) * p.rho / p.I0;          // 후보마다 위험률 I0/ρ
      else t = Math.sqrt(-2 * p.rho * Math.log(U) / p.k);                      // 후보마다 위험률 k·t/ρ
      return { b: Math.min(NB - 1, Math.floor(x / BIN)), t: t };
    }).sort(function (a, b) { return a.t - b.t; });
    var dt = BIN / p.v, rt = new Float64Array(NB).fill(Infinity), nrep = 0;
    var forks = [], segs = [], fired = [], stalls = [], curve = [[0, 0]];
    var qStall = p.stall * BIN / 100, ei = 0, t = 0, step = 0, done = false;
    function mark(b, tt) { rt[b] = tt; nrep++; }
    while (t < TMAX) {
      // 발화: 발화 시각이 지난 후보 가운데 아직 복제되지 않은 자리
      while (ei < ev.length && ev[ei].t <= t) {
        var e = ev[ei++];
        if (rt[e.b] === Infinity) {
          mark(e.b, e.t); fired.push({ b: e.b, t: e.t });
          forks.push({ b: e.b, d: -1, t0: e.t, b0: e.b }); forks.push({ b: e.b, d: 1, t0: e.t, b0: e.b });
        }
      }
      if (nrep >= NB) { done = true; break; }
      t += dt; step++;
      var keep = [];
      for (var j = 0; j < forks.length; j++) {
        var f = forks[j], nb = (f.b + f.d + NB) % NB;                     // 구간의 두 끝은 이어 붙인다(긴 염색체의 한 부분, 가장자리 효과 없음)
        if (rt[nb] !== Infinity) { segs.push({ b0: f.b0, d: f.d, t0: f.t0, t1: t, b1: f.b }); continue; }
        f.b = nb; mark(nb, t);
        if (qStall > 0 && rnd() < qStall) { stalls.push({ b: nb, t: t }); segs.push({ b0: f.b0, d: f.d, t0: f.t0, t1: t, b1: nb }); continue; }
        keep.push(f);
      }
      forks = keep;
      if (step % 2 === 0) curve.push([t, nrep / NB]);
      if (nrep >= NB) { done = true; break; }
      if (!forks.length && ei >= ev.length) break;
    }
    forks.forEach(function (f) { segs.push({ b0: f.b0, d: f.d, t0: f.t0, t1: t, b1: f.b }); });
    curve.push([t, nrep / NB]);
    // 가장 늦게 끝난 자리와 그 간격(양옆에서 가장 가까운 발화 원점)
    var last = -1, tl = -1;
    for (var b = 0; b < NB; b++) if (rt[b] !== Infinity && rt[b] > tl) { tl = rt[b]; last = b; }
    var fb = fired.map(function (o) { return o.b; }).sort(function (a, c) { return a - c; });
    var gl = fb.length ? fb[fb.length - 1] - NB : 0, gr = fb.length ? fb[0] + NB : NB - 1, maxGap = 0;
    for (var i2 = 0; i2 < fb.length; i2++) { if (fb[i2] <= last) gl = fb[i2]; if (fb[i2] >= last) { gr = fb[i2]; break; } }
    for (i2 = 1; i2 < fb.length; i2++) maxGap = Math.max(maxGap, (fb[i2] - fb[i2 - 1]) * BIN);
    if (fb.length) maxGap = Math.max(maxGap, (fb[0] + NB - fb[fb.length - 1]) * BIN);
    return { rt: rt, fired: fired, segs: segs, stalls: stalls, curve: curve, done: done, tEnd: done ? t : null, tStop: t, dt: dt,
      last: last, gap: [gl, gr], maxGap: maxGap, nCand: cand.length, frac: nrep / NB };
  }
  if (typeof module !== 'undefined') module.exports = { run: run };
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-s-phase-program', {
    title: 'S 기 복제 프로그램 — 원점 발화의 시간표가 S 기의 끝을 정한다',
    caption: '1 Mb 구간에 후보 원점을 놓고, 발화 규칙에 따라 원점이 켜지면 두 분기점이 일정한 속도로 양쪽으로 나아가 이웃 분기점과 만나면 멈춘다. 위 띠는 시각 t 까지 복제된 곳(파랑)과 발화한 원점(보라 ▼), 움직이는 분기점(빨강)이다. 가운데 그래프는 자리마다 복제된 시각(골짜기 = 원점), 아래는 복제된 분율이다. 빨간 테두리는 가장 늦게 끝난 간격이다. ‘한꺼번에’는 모든 후보가 S 기 시작에 발화하므로(이 방식을 고르면 후보 밀도가 예제 10 의 1/10 kb 로 바뀌어 발화하는 원점 수가 ‘증가’와 비슷해진다) 평균 간격이 같아도 무작위 배치의 가장 큰 간격이 끝을 늦추고, ‘증가’(I(t) = k·t)는 아직 복제되지 않은 큰 간격 안에서 늦게라도 새 원점이 켜져 꼬리를 줄인다. ‘섬유 분석 무늬’는 IdU(빨강) 20 분 → CldU(초록) 20 분을 지정한 시각에 주었을 때 섬유에 남는 무늬이다. 가정: 이미 복제된 후보는 발화하지 않음, 분기점 속도 일정, 분기점 정지는 100 kb 당 확률로 일어나는 영구 정지, 구간의 두 끝은 이어 붙여 가장자리 효과를 없앴다(긴 염색체의 한 부분으로 본다).',
    init: function (api) {
      var P = 'mj-s-phase-program';
      var st = { rho: 1, even: false, mode: 'ramp', ks: Math.log10(5e-4), v: 0.5, stall: 0, seed: 1, t1: 10, fiber: false, tv: 0 };
      var res = null, prev = null;
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.35 : 0.62; }, label: '1 Mb 구간의 복제 띠, 자리별 복제 시각, 복제된 분율 곡선과 섬유 분석 무늬' });
      var ctx = cv.ctx;
      var rT = api.readout('시각 t ');
      var rF = api.readout('복제된 분율 ');
      var rE = api.readout('완료 시각 ');
      var rN = api.readout('발화한 원점 ');
      var rG = api.readout('가장 큰 원점 간격 ');
      var g1 = api.group(), g2 = api.group();
      var modes = [['once', '한꺼번에(S 기 시작)'], ['const', '일정한 발화율'], ['ramp', '발화율 증가 I = k·t']];
      var mb = {};
      modes.forEach(function (m) { mb[m[0]] = api.button(m[1], function () { st.mode = m[0]; setRho(m[0] === 'once' ? 1 : 0); syncModes(); start(); }, { toggle: true, parent: g1 }); });
      function syncModes() { modes.forEach(function (m) { mb[m[0]].setAttribute('aria-pressed', st.mode === m[0] ? 'true' : 'false'); }); kS.input.disabled = st.mode === 'once'; var o = kS.input.parentNode.querySelector('output'); if (o) o.textContent = kFmt(kS.value); }
      var bEven = api.button('배치: 무작위', function () { st.even = !st.even; bEven.textContent = '배치: ' + (st.even ? '고르게' : '무작위'); bEven.setAttribute('aria-pressed', st.even); start(); }, { toggle: true, parent: g2 });
      api.button('다시(새 난수)', function () { st.seed++; start(); }, { primary: true, parent: g2 });
      var bFib = api.button('섬유 분석 무늬: 꺼짐', function () { st.fiber = !st.fiber; bFib.textContent = '섬유 분석 무늬: ' + (st.fiber ? '켜짐' : '꺼짐'); bFib.setAttribute('aria-pressed', st.fiber); draw(); }, { toggle: true, parent: g2 });
      function rhoFmt(v) { var d = Math.pow(10, v); return '1 / ' + (d < 10 ? d.toFixed(1) : d.toFixed(0)) + ' kb'; }
      var rhoS = api.slider({ id: P + '-rho', label: '후보 원점 밀도', min: 0, max: 2, step: 0.05, value: 0,
        format: rhoFmt, onInput: function (v) { st.rho = 1 / Math.pow(10, v); start(); } });
      // 방식을 바꾸면 밀도를 그 방식의 기준값으로: 한꺼번에 = 후보가 모두 발화하므로 1/10 kb(예제 10), 나머지 = 후보 1/kb(발화는 약 1/10 kb)
      function setRho(v) { rhoS.input.value = v; st.rho = 1 / Math.pow(10, v); var o = rhoS.input.parentNode.querySelector('output'); if (o) o.textContent = rhoFmt(v); }
      var kS = api.slider({ id: P + '-k', label: '발화율 계수', min: -5, max: -1.5, step: 0.05, value: st.ks,
        format: function (v) { return kFmt(v); }, onInput: function (v) { st.ks = v; start(); } });
      function kFmt(v) {
          if (st.mode === 'once') return '(한꺼번에: 쓰지 않음)';
          var k = Math.pow(10, v);
          return st.mode === 'ramp' ? 'k = ' + k.toExponential(1) + ' /kb/min²' : 'I = ' + (10 * k).toExponential(1) + ' /kb/min';
      }
      api.slider({ id: P + '-v', label: '분기점 속도', min: 0.3, max: 3, step: 0.1, value: st.v, format: function (v) { return v.toFixed(1) + ' kb/min'; }, onInput: function (v) { st.v = v; start(); } });
      api.slider({ id: P + '-stall', label: '분기점 정지 확률', min: 0, max: 50, step: 1, value: 0, format: function (v) { return v + ' % / 100 kb'; }, onInput: function (v) { st.stall = v; start(); } });
      var t1S = api.slider({ id: P + '-t1', label: 'IdU 를 넣는 시각', min: 0, max: 200, step: 1, value: st.t1, format: function (v) { return v + ' min'; }, onInput: function (v) { st.t1 = v; if (!st.fiber) { st.fiber = true; bFib.textContent = '섬유 분석 무늬: 켜짐'; bFib.setAttribute('aria-pressed', true); } draw(); } });
      syncModes();

      var loop = api.loop(function (dt) {
        if (!(dt > 0) || !res) return;
        var tEnd = res.tStop;
        st.tv = Math.min(tEnd, st.tv + dt * Math.max(tEnd / 7, 4));
        draw();
        if (st.tv >= tEnd) loop.pause();
      });
      function params() {
        var k = Math.pow(10, st.ks);
        return { rho: st.rho, even: st.even, mode: st.mode, k: k, I0: 10 * k, v: st.v, stall: st.stall, seed: st.seed };
      }
      function start() {
        if (res && res.done) prev = { curve: res.curve, tEnd: res.tEnd, mode: res.mode };
        res = run(params()); res.mode = st.mode;
        st.tv = api.reduced ? res.tStop : 0;
        draw();
        if (!api.reduced) loop.play();
      }
      function txt(T, s, x, y, al, col, sz, bold) { ctx.fillStyle = col || T.figInk; ctx.font = (bold ? '600 ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
      function niceStep(x) { var e = Math.pow(10, Math.floor(Math.log10(x))), f = x / e; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e; }
      function layout() {
        var w = cv.w, h = cv.h, gx = 54, gw = w - gx - 16;
        if (w < 560) return { band: { x: gx, y: 26, w: gw, h: 22 }, fib: { x: gx, y: 62, w: gw, h: 12 }, prof: { x: gx, y: 104, w: gw, h: h * 0.36 }, cur: { x: gx, y: 104 + h * 0.36 + 62, w: gw, h: h - (104 + h * 0.36 + 62) - 40 } };
        var ph = (h - 140) * 0.55;
        return { band: { x: gx, y: 24, w: gw, h: 24 }, fib: { x: gx, y: 62, w: gw, h: 12 }, prof: { x: gx, y: 100, w: gw * 0.62, h: h - 150 }, cur: { x: gx + gw * 0.62 + 64, y: 100, w: gw * 0.38 - 64, h: h - 150 } };
      }
      function draw() {
        var T = api.tokens(), L = layout();
        ctx.clearRect(0, 0, cv.w, cv.h);
        if (!res) return;
        var tv = st.tv, rt = res.rt, B = L.band, X = function (b) { return B.x + b / 2000 * B.w; };
        // 위 띠
        ctx.fillStyle = T.figPanel; ctx.fillRect(B.x, B.y, B.w, B.h); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(B.x, B.y, B.w, B.h);
        ctx.fillStyle = T.figBlue;
        var run0 = -1;
        for (var b = 0; b <= 2000; b++) {
          var on = b < 2000 && rt[b] <= tv;
          if (on && run0 < 0) run0 = b;
          if (!on && run0 >= 0) { ctx.fillRect(X(run0), B.y + 3, X(b) - X(run0), B.h - 6); run0 = -1; }
        }
        ctx.fillStyle = T.figViolet;
        res.fired.forEach(function (o) { if (o.t <= tv) { var x = X(o.b + 0.5); ctx.beginPath(); ctx.moveTo(x - 3.5, B.y - 8); ctx.lineTo(x + 3.5, B.y - 8); ctx.lineTo(x, B.y - 2); ctx.closePath(); ctx.fill(); } });
        ctx.fillStyle = T.figRed;
        var dt = res.dt;
        res.segs.forEach(function (s) {
          if (s.t0 <= tv && tv < s.t1) { var bb = ((s.b0 + s.d * Math.floor((tv - s.t0) / dt)) % 2000 + 2000) % 2000; var x = X(bb + 0.5); ctx.fillRect(x - 1.5, B.y - 2, 3, B.h + 4); }
        });
        ctx.fillStyle = T.figAmber;
        res.stalls.forEach(function (s) { if (s.t <= tv) { var x = X(s.b + 0.5); txt(T, '×', x, B.y + B.h + 8, 'center', T.figAmber, 13, true); } });
        // 가장 늦게 끝난 간격
        if (res.done && tv >= res.tStop) {
          ctx.strokeStyle = T.figRed; ctx.lineWidth = 2;
          var g0 = res.gap[0], g1 = res.gap[1] + 1;
          if (g0 < 0) { ctx.strokeRect(X(0), B.y - 3, X(g1) - X(0), B.h + 6); ctx.strokeRect(X(2000 + g0), B.y - 3, X(2000) - X(2000 + g0), B.h + 6); }
          else if (g1 > 2000) { ctx.strokeRect(X(g0), B.y - 3, X(2000) - X(g0), B.h + 6); ctx.strokeRect(X(0), B.y - 3, X(g1 - 2000) - X(0), B.h + 6); }
          else ctx.strokeRect(X(g0), B.y - 3, Math.max(3, X(g1) - X(g0)), B.h + 6);
        }
        txt(T, '0', B.x, B.y + B.h + 10, 'center', T.figMuted, 11); txt(T, '1 Mb', B.x + B.w, B.y + B.h + 10, 'center', T.figMuted, 11);
        txt(T, '복제된 곳', B.x - 6, B.y + B.h / 2, 'right', T.figBlue, 11);
        // 섬유 무늬
        var F = L.fib;
        if (st.fiber) {
          var t1 = st.t1, t2 = st.t1 + 20, t3 = st.t1 + 40;
          ctx.fillStyle = T.figLine; ctx.fillRect(F.x, F.y + F.h / 2 - 1, F.w, 2);
          for (b = 0; b < 2000; b++) {
            var r = rt[b];
            if (r >= t1 && r < t2) ctx.fillStyle = T.figRed; else if (r >= t2 && r < t3) ctx.fillStyle = T.figGreen; else continue;
            ctx.fillRect(X(b), F.y, Math.max(1, X(b + 1) - X(b)), F.h);
          }
          txt(T, '섬유', F.x - 6, F.y + F.h / 2, 'right', T.figMuted, 11);
          txt(T, 'IdU ' + t1 + '–' + t2 + ' min(빨강) → CldU ' + t2 + '–' + t3 + ' min(초록)', F.x + F.w / 2, F.y + F.h + 10, 'center', T.figMuted, 11);
        }
        // 자리별 복제 시각
        var Pr = L.prof, tTop = Math.max(20, res.tStop);
        var yStep = niceStep(tTop / 4), tMaxAx = Math.ceil(tTop / yStep) * yStep;
        var PX = function (b) { return Pr.x + b / 2000 * Pr.w; }, PY = function (t) { return Pr.y + t / tMaxAx * Pr.h; };
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(Pr.x, Pr.y); ctx.lineTo(Pr.x, Pr.y + Pr.h); ctx.lineTo(Pr.x + Pr.w, Pr.y + Pr.h); ctx.stroke();
        for (var tt = 0; tt <= tMaxAx + 1e-9; tt += yStep) txt(T, String(Math.round(tt)), Pr.x - 6, PY(tt), 'right', T.figMuted, 11);
        txt(T, '자리(0 ~ 1 Mb)', Pr.x + Pr.w / 2, Pr.y + Pr.h + 14, 'center', T.figInk, 12);
        ctx.save(); ctx.translate(Pr.x - 38, Pr.y + Pr.h / 2); ctx.rotate(-Math.PI / 2); txt(T, '복제된 시각(min, 아래로)', 0, 0, 'center', T.figInk, 12); ctx.restore();
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.6; ctx.beginPath();
        var pen = false;
        for (b = 0; b < 2000; b++) {
          if (rt[b] <= tv) { if (!pen) { ctx.moveTo(PX(b), PY(rt[b])); pen = true; } else ctx.lineTo(PX(b), PY(rt[b])); }
          else pen = false;
        }
        ctx.stroke();
        if (res.done && tv >= res.tStop) {
          ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(PX(res.last), PY(rt[res.last]), 5, 0, 7); ctx.fill();
          txt(T, '마지막 구간', PX(res.last), PY(rt[res.last]) + (PY(rt[res.last]) > Pr.y + Pr.h - 20 ? -14 : 14), 'center', T.figRed, 12, true);
        }
        ctx.strokeStyle = T.figMuted; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(Pr.x, PY(tv)); ctx.lineTo(Pr.x + Pr.w, PY(tv)); ctx.stroke(); ctx.setLineDash([]);
        // 복제된 분율 곡선
        var Cu = L.cur, tAx = Math.max(tMaxAx, prev && prev.tEnd ? prev.tEnd : 0);
        var CX = function (t) { return Cu.x + t / tAx * Cu.w; }, CY = function (v) { return Cu.y + Cu.h - v * Cu.h; };
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(Cu.x, Cu.y); ctx.lineTo(Cu.x, Cu.y + Cu.h); ctx.lineTo(Cu.x + Cu.w, Cu.y + Cu.h); ctx.stroke();
        [0, 0.5, 1].forEach(function (v) { txt(T, String(v), Cu.x - 6, CY(v), 'right', T.figMuted, 11); });
        var xs = niceStep(tAx / 3);
        for (tt = 0; tt <= tAx + 1e-9; tt += xs) txt(T, String(Math.round(tt)), CX(tt), Cu.y + Cu.h + 12, 'center', T.figMuted, 11);
        txt(T, '시각(min)', Cu.x + Cu.w / 2, Cu.y + Cu.h + 28, 'center', T.figInk, 12);
        txt(T, '복제된 분율', Cu.x, Cu.y - 12, 'left', T.figInk, 12);
        if (prev && prev.curve) {
          ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.beginPath();
          prev.curve.forEach(function (c, i) { var x = CX(Math.min(c[0], tAx)); if (i === 0) ctx.moveTo(x, CY(c[1])); else ctx.lineTo(x, CY(c[1])); });
          ctx.stroke(); ctx.setLineDash([]);
        }
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.beginPath();
        var first = true;
        for (var i = 0; i < res.curve.length; i++) { var c = res.curve[i]; if (c[0] > tv) break; var px = CX(c[0]), py = CY(c[1]); if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py); }
        ctx.stroke();
        if (res.done && tv >= res.tStop) { ctx.strokeStyle = T.figRed; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(CX(res.tEnd), Cu.y); ctx.lineTo(CX(res.tEnd), Cu.y + Cu.h); ctx.stroke(); ctx.setLineDash([]); }
        if (prev && prev.curve) txt(T, '점선: 바로 앞 실행', Cu.x + Cu.w, Cu.y + Cu.h - 12, 'right', T.figMuted, 11);
        // 읽기 값
        var nf = 0; res.fired.forEach(function (o) { if (o.t <= tv) nf++; });
        var fr = 0; for (b = 0; b < 2000; b++) if (rt[b] <= tv) fr++;
        rT.set(Math.round(tv) + ' min');
        rF.set((fr / 20).toFixed(1) + ' %');
        rE.set(res.done ? Math.round(res.tEnd) + ' min' : (tv >= res.tStop ? '끝나지 않음(분기점 정지)' : '…'));
        rN.set(nf + ' / 후보 ' + res.nCand);
        rG.set(res.maxGap.toFixed(0) + ' kb');
      }
      api.onResize(draw);
      if (api.onTheme) api.onTheme(draw);
      start();
    }
  });
})();
