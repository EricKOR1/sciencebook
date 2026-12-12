/* 양자역학 11 ⑦: 들뜬 원자 무리의 자발 붕괴(지수 감쇠, 개수 세기)와 내보낸 광자의 진동수 히스토그램(로런츠, 반치 전폭 Γ/2π)이 푸리에 짝임을 함께 보인다 */
Sims.register('mj-lifetime-linewidth', {
  title: '수명 ↔ 선폭 — 들뜬 원자 무리 실험실',
  caption: '‘펄스로 들뜨게 하기’를 누르면 모든 원자가 한꺼번에 위 준위로 올라간다(밝은 점). 각 원자는 단위 시간당 1/τ 의 확률로, 곧 아무도 미리 알 수 없는 순간에 깜박이며 광자 하나를 무작위 방향으로 내고 아래 준위(회색)로 돌아간다. 가운데 그래프는 남은 들뜬 원자 수(계단)와 N e^(−t/τ)(점선), 오른쪽은 내보낸 광자의 진동수(ν − ν₀) 히스토그램과 로런츠 함수(반치 전폭 Γ/2π, 점선)이다. 수명 τ 를 줄이면 붕괴가 빨라지는 것과 동시에 히스토그램이 넓어진다. 아래 준위 수명을 켜면(τ_a = 5 ns) 위 준위의 붕괴는 그대로인데 선폭은 Γ = 1/τ + 1/τ_a 로 넓어진다. 단순화: 광자 진동수는 로런츠 분포에서 하나씩 뽑았고(실제로는 한 원자가 낸 빛의 스펙트럼 자체가 그 모양이다), 도플러·충돌 넓어짐과 구동하는 빛은 없다. 진동수 축은 ±60 MHz 로 고정했다.',
  init: function (api) {
    var TAU_A = 5;
    var st = { tau: 10, N: 500, lower: false, logy: false };
    var cv = api.canvas({ aspect: function (w) { return w < 620 ? 1.75 : 0.42; }, label: '들뜬 원자 상자, 남은 원자 수 그래프, 광자 진동수 히스토그램' });
    var ctx = cv.ctx;
    var rT = api.readout('수명 ');
    var rW = api.readout('반치 전폭 Γ/2π ');
    var rN = api.readout('남은 들뜬 원자 ');
    var rP = api.readout('낸 광자 (창 밖) ');
    api.slider({ id: 'mj-lifetime-linewidth-tau', label: '수명 τ', min: Math.log10(0.5), max: Math.log10(50), step: 0.01, value: 1,
      format: function (v) { var t = Math.pow(10, v); return (t < 10 ? t.toFixed(2) : t.toFixed(1)) + ' ns'; },
      onInput: function (v) { st.tau = Math.pow(10, v); start(); } });
    api.slider({ id: 'mj-lifetime-linewidth-n', label: '원자 수 N', min: 10, max: 2000, step: 10, value: st.N,
      format: function (v) { return String(v); }, onInput: function (v) { st.N = v; start(); } });
    var g = api.group();
    api.button('펄스로 들뜨게 하기', function () { start(); }, { primary: true, parent: g });
    var bL = api.button('아래 준위 수명 켜기 (τ_a = 5 ns)', function () { st.lower = !st.lower; bL.setAttribute('aria-pressed', st.lower ? 'true' : 'false'); start(); }, { toggle: true, pressed: false, parent: g });
    var bY = api.button('세로축 로그 눈금', function () { st.logy = !st.logy; bY.setAttribute('aria-pressed', st.logy ? 'true' : 'false'); draw(); }, { toggle: true, pressed: false, parent: g });

    var NB = 60, FMAX = 60, BW = 2 * FMAX / NB;          // 진동수 칸: ±60 MHz, 2 MHz 간격
    var atoms = [], hist = [], out = 0, emitted = 0, tsim = 0, photons = [], tlog = [], onCount = 0;
    function fwhm() { return (1 / st.tau + (st.lower ? 1 / TAU_A : 0)) * 1000 / (2 * Math.PI); }   // MHz (τ 는 ns)
    function tAxis() { if (st.tau <= 12) return 60; var v = 5 * st.tau; return Math.ceil(v / 50) * 50; }
    function speed() { return Math.min(tAxis() / 8, 5 * st.tau / 3); }                               // 시뮬레이션 ns / 실제 s
    var seed = 12345;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return (seed + 0.5) / 2147483648; }
    function start() {
      atoms = []; hist = []; for (var i = 0; i < NB; i++) hist.push(0);
      out = 0; emitted = 0; tsim = 0; photons = []; tlog = [[0, st.N]]; onCount = st.N;
      for (var k = 0; k < st.N; k++) {
        atoms.push({ x: rnd(), y: rnd(), td: -st.tau * Math.log(rnd()), on: true, flash: 0 });
      }
      atoms.sort(function (a, b) { return a.td - b.td; });
      if (api.reduced) { advance(1e9, true); draw(); return; }
      loop.play();
    }
    function emit(a, anim) {
      a.on = false; emitted++; onCount--;
      var hw = fwhm() / 2, f = hw * Math.tan(Math.PI * (rnd() - 0.5));
      var b = Math.floor((f + FMAX) / BW);
      if (b >= 0 && b < NB) hist[b]++; else out++;
      if (anim) { a.flash = 0.35; if (photons.length < 250) photons.push({ x: a.x, y: a.y, ang: 2 * Math.PI * rnd(), age: 0 }); }
    }
    function advance(dtSim, instant) {
      tsim += dtSim;
      for (var i = 0; i < atoms.length; i++) {          // atoms 는 붕괴 시각 순으로 정렬되어 있다
        var a = atoms[i];
        if (a.td > tsim) break;
        if (a.on) { emit(a, !instant); tlog.push([a.td, onCount]); }
      }
    }
    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      var nOn = onCount;
      advance(dt * speed(), false);
      for (var i = 0; i < atoms.length; i++) if (atoms[i].flash > 0) atoms[i].flash -= dt;
      for (var j = photons.length - 1; j >= 0; j--) { photons[j].age += dt; if (photons[j].age > 0.7) photons.splice(j, 1); }
      draw();
      if (nOn === 0 && photons.length === 0 && tsim > tAxis()) loop.pause();
    });
    loop.pause();

    function fmt(v) { var s = String(v); return s.charAt(0) === '-' ? '−' + s.slice(1) : s; }
    function axes(T, r, xs, ys, xl, yl, X, Y, ylab) {
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.setLineDash([2, 4]);
      xs.forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), r.y); ctx.lineTo(X(v), r.y + r.h); ctx.stroke(); });
      ys.forEach(function (v) { ctx.beginPath(); ctx.moveTo(r.x, Y(v)); ctx.lineTo(r.x + r.w, Y(v)); ctx.stroke(); });
      ctx.setLineDash([]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x, r.y + r.h); ctx.lineTo(r.x + r.w, r.y + r.h); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
      xs.forEach(function (v) { ctx.fillText(fmt(v), X(v), r.y + r.h + 14); });
      ctx.textAlign = 'right';
      ys.forEach(function (v, i) { ctx.fillText(ylab ? ylab[i] : fmt(v), r.x - 4, Y(v) + 4); });
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.textAlign = 'right'; ctx.fillText(xl, r.x + r.w, r.y + r.h + 30);
      ctx.textAlign = 'left'; ctx.fillText(yl, r.x - 6, r.y - 8);
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 620;
      ctx.clearRect(0, 0, w, h);
      var Bx, Gr, Hs;
      if (narrow) {
        var ph = (h - 40) / 3;
        Bx = { x: 16, y: 24, w: w - 32, h: ph - 34 };
        Gr = { x: 46, y: 24 + ph + 6, w: w - 62, h: ph - 54 };
        Hs = { x: 46, y: 24 + 2 * ph + 6, w: w - 62, h: ph - 54 };
      } else {
        var pw = (w - 40) / 3;
        Bx = { x: 12, y: 26, w: pw - 22, h: h - 66 };
        Gr = { x: 12 + pw + 34, y: 26, w: pw - 44, h: h - 66 };
        Hs = { x: 12 + 2 * pw + 40, y: 26, w: pw - 44, h: h - 66 };
      }
      // 상자
      ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.fillRect(Bx.x, Bx.y, Bx.w, Bx.h); ctx.strokeRect(Bx.x, Bx.y, Bx.w, Bx.h);
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('원자 상자 (밝은 점: 들뜬 원자)', Bx.x, Bx.y - 8);
      var rr = atoms.length > 800 ? 1.6 : atoms.length > 200 ? 2.2 : 3;
      var pad = 8;
      function AX(a) { return Bx.x + pad + a.x * (Bx.w - 2 * pad); }
      function AY(a) { return Bx.y + pad + a.y * (Bx.h - 2 * pad); }
      for (var i = 0; i < atoms.length; i++) {
        var a = atoms[i];
        ctx.fillStyle = a.on ? T.figAmber : T.figLine;
        ctx.beginPath(); ctx.arc(AX(a), AY(a), rr, 0, 2 * Math.PI); ctx.fill();
        if (a.flash > 0) {
          ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.5; ctx.globalAlpha = Math.min(1, a.flash / 0.35);
          ctx.beginPath(); ctx.arc(AX(a), AY(a), rr + 5 * (1 - a.flash / 0.35) + 2, 0, 2 * Math.PI); ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
      ctx.save(); ctx.beginPath(); ctx.rect(Bx.x, Bx.y, Bx.w, Bx.h); ctx.clip();
      photons.forEach(function (p) {
        var x0 = AX(p), y0 = AY(p), d = 8 + p.age * 90, L = 16, c = Math.cos(p.ang), s = Math.sin(p.ang);
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.3; ctx.globalAlpha = Math.max(0, 1 - p.age / 0.7);
        ctx.beginPath();
        for (var k = 0; k <= 16; k++) {
          var u = d + L * k / 16, o = 2.5 * Math.sin(k / 16 * 4 * Math.PI);
          var px = x0 + c * u - s * o, py = y0 + s * u + c * o;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      });
      ctx.globalAlpha = 1; ctx.restore();
      // 남은 들뜬 원자 수
      var TA = tAxis(), N = st.N, logy = st.logy;
      var GX = function (t) { return Gr.x + t / TA * Gr.w; };
      var GY = logy ? function (n) { var lo = 0, hi = Math.log10(N); return Gr.y + Gr.h - (Math.log10(Math.max(n, 1)) - lo) / (hi - lo) * Gr.h; }
                    : function (n) { return Gr.y + Gr.h - n / N * Gr.h; };
      var xt = []; var step = TA <= 60 ? 10 : TA <= 150 ? 25 : 50; for (var v = 0; v <= TA + 1e-9; v += step) xt.push(v);
      var yt, yl = null;
      if (logy) { yt = []; yl = []; for (var e = 0; Math.pow(10, e) <= N; e++) { yt.push(Math.pow(10, e)); yl.push(String(Math.pow(10, e))); } }
      else { yt = [0, N / 2, N]; yl = ['0', String(Math.round(N / 2)), String(N)]; }
      axes(T, Gr, xt, yt, '시간 t (ns)', '남은 들뜬 원자 수', GX, GY, yl);
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]); ctx.beginPath();
      for (var q = 0; q <= 200; q++) { var tt = TA * q / 200, nn = N * Math.exp(-tt / st.tau); if (logy && nn < 1) break; if (q === 0) ctx.moveTo(GX(tt), GY(nn)); else ctx.lineTo(GX(tt), GY(nn)); }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 2; ctx.beginPath();
      var prev = N, tEnd = Math.min(tsim, TA);
      ctx.moveTo(GX(0), GY(N));
      for (var m = 1; m < tlog.length; m++) {
        if (tlog[m][0] > TA) break;
        ctx.lineTo(GX(tlog[m][0]), GY(prev)); ctx.lineTo(GX(tlog[m][0]), GY(tlog[m][1])); prev = tlog[m][1];
        if (logy && prev < 1) break;
      }
      if (!(logy && prev < 1)) ctx.lineTo(GX(tEnd), GY(prev));
      ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('점선: N e^(−t/τ)', Gr.x + Gr.w, Gr.y + 14);
      // 히스토그램
      var nEm = emitted, hw = fwhm() / 2;
      var cdf = function (x) { return 0.5 + Math.atan(x / hw) / Math.PI; };
      var thBin = []; for (var b = 0; b < NB; b++) thBin.push(nEm * (cdf(-FMAX + (b + 1) * BW) - cdf(-FMAX + b * BW)));
      var hmax = 1; for (b = 0; b < NB; b++) { if (hist[b] > hmax) hmax = hist[b]; if (thBin[b] > hmax) hmax = thBin[b]; }
      hmax *= 1.12;
      var HX = function (f) { return Hs.x + (f + FMAX) / (2 * FMAX) * Hs.w; };
      var HY = function (c) { return Hs.y + Hs.h - c / hmax * Hs.h; };
      axes(T, Hs, [-60, -30, 0, 30, 60], [0], 'ν − ν₀ (MHz)', '광자 수', HX, HY, ['0']);
      ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 0.8;
      for (b = 0; b < NB; b++) {
        if (!hist[b]) continue;
        var x0 = HX(-FMAX + b * BW), x1 = HX(-FMAX + (b + 1) * BW);
        ctx.fillRect(x0, HY(hist[b]), x1 - x0, Hs.y + Hs.h - HY(hist[b]));
        ctx.strokeRect(x0, HY(hist[b]), x1 - x0, Hs.y + Hs.h - HY(hist[b]));
      }
      if (nEm > 0) {
        ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.8; ctx.setLineDash([5, 3]); ctx.beginPath();
        for (q = 0; q <= 240; q++) {
          var f = -FMAX + 2 * FMAX * q / 240, c = nEm * BW / Math.PI * hw / (f * f + hw * hw);
          if (q === 0) ctx.moveTo(HX(f), HY(c)); else ctx.lineTo(HX(f), HY(c));
        }
        ctx.stroke(); ctx.setLineDash([]);
        if (2 * hw < 2 * FMAX) {
          var yh = HY(nEm * BW / (Math.PI * hw) / 2);
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(HX(-hw), yh); ctx.lineTo(HX(hw), yh); ctx.stroke();
        }
      }
      ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right';
      ctx.fillText('점선: 로런츠', Hs.x + Hs.w, Hs.y + 14);
      // 읽기 값
      rT.set('τ = ' + (st.tau < 10 ? st.tau.toFixed(2) : st.tau.toFixed(1)) + ' ns' + (st.lower ? ', τ_a = 5 ns' : ''));
      var fw = fwhm();
      rW.set(fw.toFixed(fw < 10 ? 2 : 1) + ' MHz');
      rN.set(onCount + ' / ' + st.N);
      rP.set(emitted + ' (' + out + ')');
    }
    api.onResize(draw);
    api.onTheme(draw);
    // 첫 화면: 한 번의 붕괴가 끝난 결과를 바로 보여 준다
    atoms = []; start(); loop.pause(); advance(1e9, true); draw();
  },
});
