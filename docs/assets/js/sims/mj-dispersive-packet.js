/* 고전역학 8 ⑪: 분산 매질 속의 가우스 파동 묶음 — 위상 속도, 군속도, 퍼짐
   y(x,t) = Re ∫ A(q) e^{i(kx − ω(k)t)} dq,  k = k₀ + q,  A(q) = exp(−σ₀²q²)
   → t = 0 에서 y = exp(−x²/4σ₀²) cos(k₀x). 적분은 q 를 촘촘히 나눈 합으로 매 순간 직접 계산한다
   (근사 전개 없이 분산 관계 전체를 쓴다). σ(t) 와 중심은 |y|² 분포의 표준 편차·평균. */
Sims.register('mj-dispersive-packet', {
  title: '분산 매질 속의 파동 묶음 — 마루와 묶음은 다른 속력으로',
  caption: '분산 관계를 고르고 중심 파수 k₀, 처음 폭 σ₀, 분산 세기를 바꾼 뒤 재생해 보자. 위 창의 빨간 점은 마루 하나(위상 속도 v_p 로 움직임), 파란 점은 포락선의 중심(군속도 v_g 로 움직임)이며, 마루가 묶음 밖으로 나가면 반대쪽 끝의 새 마루로 옮겨 따라간다. 아래 창은 분산 관계 ω(k) 위의 k₀ 점과, 원점까지의 할선(기울기 v_p)·접선(기울기 v_g)이다. 줄에서는 묶음이 모양을 유지하고, 구슬 사슬에서 k₀ 를 π/a 로 보내면 묶음이 멈추며, 강성 있는 줄에서는 v_g > v_p 라 마루가 묶음 뒤로 빠진다. 파동은 선형이고 감쇠가 없으며, 줄·구슬 사슬·강성 있는 줄·클라인–고든의 v 는 0.80 m/s, 깊은 물의 g 는 9.8 m/s² 로 두었다.',
  init: function (api) {
    var V = 0.8, G = 9.8;
    var models = [
      { key: 'string', name: '줄 ω = vk' },
      { key: 'bead', name: '구슬 사슬' },
      { key: 'stiff', name: '강성 있는 줄' },
      { key: 'kg', name: '클라인–고든' },
      { key: 'water', name: '깊은 물 ω = √(gk)' },
    ];
    var st = { m: 'kg', k0: Math.PI, s0: 1, a: 0.5, alpha: 0.02, wp: 6.26, t: 0, speed: 1, off: 0, done: false };
    var XL = -5, XW = 30, NX = 640, NQ = 161;
    var re = new Float64Array(NX), im = new Float64Array(NX);

    function om(k) {
      var ak = Math.abs(k);
      switch (st.m) {
        case 'string': return V * ak;
        case 'bead': return 2 * V / st.a * Math.abs(Math.sin(k * st.a / 2));
        case 'stiff': return Math.sqrt(V * V * k * k + st.alpha * k * k * k * k);
        case 'kg': return Math.sqrt(st.wp * st.wp + V * V * k * k);
        default: return Math.sqrt(G * ak);
      }
    }
    function k0max() { return st.m === 'bead' ? Math.PI / st.a : 8; }
    function vp() { return om(st.k0) / st.k0; }
    function vg() { var h = 1e-4; return (om(st.k0 + h) - om(st.k0 - h)) / (2 * h); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.62; }, label: '파동 묶음의 움직임과 분산 관계 그래프' });
    var ctx = cv.ctx;
    var gM = api.group();
    var mb = models.map(function (m) {
      return api.button(m.name, function () { st.m = m.key; syncModel(); restart(); }, { toggle: true, pressed: m.key === st.m, parent: gM });
    });
    var sK = api.slider({ id: 'mj-dispersive-packet-k0', label: '중심 파수 k₀', min: 0.3, max: 8, step: 0.01, value: st.k0,
      format: function (v) { return v.toFixed(2) + ' m⁻¹'; }, onInput: function (v) { st.k0 = v; restart(); } });
    var sS = api.slider({ id: 'mj-dispersive-packet-s0', label: '처음 폭 σ₀', min: 0.4, max: 3, step: 0.05, value: st.s0,
      format: function (v) { return v.toFixed(2) + ' m'; }, onInput: function (v) { st.s0 = v; restart(); } });
    var sA = api.slider({ id: 'mj-dispersive-packet-a', label: '구슬 간격 a', min: 0.2, max: 1, step: 0.01, value: st.a,
      format: function (v) { return v.toFixed(2) + ' m'; }, onInput: function (v) { st.a = v; clampK(); restart(); } });
    var sAl = api.slider({ id: 'mj-dispersive-packet-alpha', label: '강성 α', min: 0, max: 0.05, step: 0.001, value: st.alpha,
      format: function (v) { return v.toFixed(3) + ' m⁴/s²'; }, onInput: function (v) { st.alpha = v; restart(); } });
    var sW = api.slider({ id: 'mj-dispersive-packet-wp', label: 'ωₚ', min: 0, max: 8, step: 0.01, value: st.wp,
      format: function (v) { return v.toFixed(2) + ' s⁻¹'; }, onInput: function (v) { st.wp = v; restart(); } });
    var sV = api.slider({ id: 'mj-dispersive-packet-speed', label: '재생 빠르기', min: 0.5, max: 5, step: 0.5, value: 1,
      format: function (v) { return '×' + v; }, onInput: function (v) { st.speed = v; } });
    var gB = api.group();
    var playBtn = api.button('재생', function () { if (st.done) restart(); toggle(); }, { primary: true, parent: gB });
    api.button('처음부터', function () { restart(); }, { parent: gB });
    api.button('t = 20 s 로', function () { st.t = 20; compute(); draw(); }, { parent: gB });
    api.button('예제 12 점검 조건', function () {
      st.m = 'kg'; syncModel(); sW.set(6.26); sS.set(1); sK.set(Math.PI); restart();
    }, { parent: gB });
    var rT = api.readout('시간 t'), rVp = api.readout('위상 속도 v_p'), rVg = api.readout('군속도 v_g'), rC = api.readout('묶음 중심'), rSg = api.readout('폭 σ(t)');

    function show(s, on) { s.input.parentNode.style.display = on ? '' : 'none'; }
    function syncModel() {
      mb.forEach(function (b, i) { b.setAttribute('aria-pressed', models[i].key === st.m ? 'true' : 'false'); });
      show(sA, st.m === 'bead'); show(sAl, st.m === 'stiff'); show(sW, st.m === 'kg');
      clampK();
    }
    function clampK() {
      var mx = k0max(); sK.input.max = mx.toFixed(3);
      if (st.k0 > mx) { st.k0 = mx; sK.input.value = mx; }
      sK.input.dispatchEvent(new Event('input'));
    }
    function toggle() {
      if (loop.playing) { loop.pause(); playBtn.textContent = '재생'; } else { loop.play(); playBtn.textContent = '멈춤'; }
    }

    var cen = 0, sig = 1, norm = 1;
    function compute() {
      var dq = 8 / st.s0 / (NQ - 1), dx = XW / (NX - 1), i, n;
      for (i = 0; i < NX; i++) { re[i] = 0; im[i] = 0; }
      var sumA = 0;
      for (n = 0; n < NQ; n++) {
        var q = -4 / st.s0 + n * dq, k = st.k0 + q, A = Math.exp(-st.s0 * st.s0 * q * q);
        sumA += A;
        var ph = k * XL - om(k) * st.t, c = Math.cos(ph), s = Math.sin(ph), dc = Math.cos(k * dx), ds = Math.sin(k * dx);
        for (i = 0; i < NX; i++) {
          re[i] += A * c; im[i] += A * s;
          var c2 = c * dc - s * ds; s = s * dc + c * ds; c = c2;
        }
      }
      norm = sumA;
      var p0 = 0, p1 = 0, p2 = 0;
      for (i = 0; i < NX; i++) { re[i] /= norm; im[i] /= norm; var p = re[i] * re[i] + im[i] * im[i], x = XL + i * dx; p0 += p; p1 += p * x; p2 += p * x * x; }
      cen = p1 / p0; sig = Math.sqrt(Math.max(0, p2 / p0 - cen * cen));
      // 따라갈 마루: x = v_p t + off (off 는 파장의 정수배). 마루가 묶음 앞(뒤)으로 빠져나가면
      // 묶음 반대쪽 끝(뒤·앞) 가장자리 안쪽의 마루로 옮겨, 마루가 묶음을 가로지르는 모습을 되풀이해 보여 준다
      var lam = 2 * Math.PI / st.k0, xc = vp() * st.t + st.off, edge = 1.6 * sig;
      if (xc - cen > edge + lam / 2) { while (xc - cen > lam - edge) { st.off -= lam; xc -= lam; } }
      else if (cen - xc > edge + lam / 2) { while (cen - xc > lam - edge) { st.off += lam; xc += lam; } }
      readouts();
    }
    function readouts() {
      rT.set(st.t.toFixed(1) + ' s'); rVp.set(vp().toFixed(3) + ' m/s'); rVg.set(vg().toFixed(3) + ' m/s');
      rC.set(cen.toFixed(2) + ' m'); rSg.set(sig.toFixed(2) + ' m');
    }
    function restart() { st.t = 0; st.off = 0; st.done = false; compute(); draw(); }

    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      st.t += dt * st.speed; compute();
      if (cen + 2.5 * sig > XL + XW || cen - 2.5 * sig < XL || st.t > 400) { st.done = true; loop.pause(); playBtn.textContent = '다시 재생'; }
      draw();
    });
    loop.pause();

    function layout() {
      var W = cv.w, H = cv.h;
      return W < 560 ? { a: { x: 0, y: 0, w: W, h: H * 0.5 }, b: { x: 0, y: H * 0.52, w: W, h: H * 0.48 } }
        : { a: { x: 0, y: 0, w: W, h: H * 0.56 }, b: { x: W * 0.12, y: H * 0.58, w: W * 0.76, h: H * 0.42 } };
    }
    function draw() {
      var T = api.tokens(), P = layout();
      ctx.clearRect(0, 0, cv.w, cv.h);
      drawPacket(T, P.a); drawDisp(T, P.b);
    }
    function drawPacket(T, r) {
      var narrow = r.w < 560, L = r.x + 30, R = r.x + r.w - 10, Tp = r.y + (narrow ? 42 : 26), B = r.y + r.h - 30, yc = (Tp + B) / 2, A = (B - Tp) / 2 * 0.92;
      var dx = XW / (NX - 1);
      var X = function (x) { return L + (x - XL) / XW * (R - L); };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, yc); ctx.lineTo(R, yc); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'center';
      for (var gx = 0; gx <= 25; gx += 5) { ctx.fillText(gx, X(gx), B + 14); ctx.beginPath(); ctx.moveTo(X(gx), B - 3); ctx.lineTo(X(gx), B + 3); ctx.stroke(); }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.fillText('x (m)', (L + R) / 2, B + 28);
      // 포락선
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.2;
      [1, -1].forEach(function (sg) {
        ctx.beginPath();
        for (var i = 0; i < NX; i++) { var e = Math.sqrt(re[i] * re[i] + im[i] * im[i]); ctx[i ? 'lineTo' : 'moveTo'](X(XL + i * dx), yc - sg * A * e); }
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.8; ctx.beginPath();
      for (var i = 0; i < NX; i++) ctx[i ? 'lineTo' : 'moveTo'](X(XL + i * dx), yc - A * re[i]);
      ctx.stroke();
      // 묶음 중심(파란 점)과 마루(빨간 점)
      ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(X(cen), B - 4, 6, 0, 2 * Math.PI); ctx.fill();
      var xc = vp() * st.t + st.off, ic = Math.round((xc - XL) / dx);
      if (ic >= 0 && ic < NX) {
        // 가장 가까운 실제 극대점으로 맞춘다
        for (var s = 0; s < 6; s++) { if (ic > 0 && re[ic - 1] > re[ic]) ic--; else if (ic < NX - 1 && re[ic + 1] > re[ic]) ic++; }
        ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(XL + ic * dx), yc - A * re[ic], 6, 0, 2 * Math.PI); ctx.fill();
      }
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figRed; ctx.fillText('● 마루 하나 (v_p)', L, r.y + 14);
      ctx.fillStyle = T.figBlue; ctx.fillText('● 묶음 중심 (v_g)', L + 128, r.y + 14);
      ctx.fillStyle = T.figInk; ctx.textAlign = narrow ? 'left' : 'right'; ctx.fillText('t = ' + st.t.toFixed(1) + ' s,  σ = ' + sig.toFixed(2) + ' m', narrow ? L : R, r.y + (narrow ? 32 : 14));
    }
    function drawDisp(T, r) {
      var L = r.x + 44, R = r.x + r.w - 10, Tp = r.y + 12, B = r.y + r.h - 32;
      var kmax = st.m === 'bead' ? Math.PI / st.a * 1.0 : Math.max(8, st.k0 * 1.3);
      var wmax = 0; for (var i = 0; i <= 100; i++) wmax = Math.max(wmax, om(kmax * i / 100)); wmax *= 1.12;
      var sx = function (k) { return L + k / kmax * (R - L); }, sy = function (w) { return B - w / wmax * (B - Tp); };
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, Tp); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText(st.m === 'bead' ? '파수 k (0 ~ π/a)' : '파수 k (0 ~ ' + kmax.toFixed(1) + ' m⁻¹)', (L + R) / 2, B + 22);
      ctx.save(); ctx.translate(r.x + 14, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('ω (s⁻¹)', 0, 0); ctx.restore();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontMono; ctx.textAlign = 'right';
      ctx.fillText(wmax.toFixed(1), L - 4, Tp + 8); ctx.fillText('0', L - 4, B);
      ctx.save(); ctx.beginPath(); ctx.rect(L, Tp, R - L, B - Tp); ctx.clip();
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      for (var j = 0; j <= 200; j++) { var k = kmax * j / 200; ctx[j ? 'lineTo' : 'moveTo'](sx(k), sy(om(k))); }
      ctx.stroke();
      var w0 = om(st.k0), g = vg();
      ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(sx(0), sy(0)); ctx.lineTo(sx(st.k0 * 3), sy(w0 * 3)); ctx.stroke();
      ctx.setLineDash([7, 3]); ctx.strokeStyle = T.figAmber; ctx.beginPath();
      ctx.moveTo(sx(st.k0 - kmax), sy(w0 - g * kmax)); ctx.lineTo(sx(st.k0 + kmax), sy(w0 + g * kmax)); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(sx(st.k0), sy(w0), 5, 0, 2 * Math.PI); ctx.fill();
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillStyle = T.figGreen; ctx.fillText('할선 기울기 v_p = ' + vp().toFixed(3) + ' m/s', L + 8, Tp + 12);
      ctx.fillStyle = T.figAmber; ctx.fillText('접선 기울기 v_g = ' + g.toFixed(3) + ' m/s', L + 8, Tp + 28);
    }
    api.onResize(draw);
    syncModel(); restart();
    if (!api.reduced) { loop.play(); playBtn.textContent = '멈춤'; }
  },
});
