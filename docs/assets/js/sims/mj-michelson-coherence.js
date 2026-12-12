/* 광학 3 간섭과 결맞음: 마이컬슨 간섭계와 시간 결맞음 — 광원의 스펙트럼을 고르고 거울을 옮기면 검출 세기(인터페로그램)가 기록되고,
   그 포락선 1 ± |γ(τ)| 과 스펙트럼 S 를 나란히 보며 비너–킨친 정리(스펙트럼 ↔ γ(τ))와 결맞음 길이를 확인한다 */
Sims.register('mj-michelson-coherence', {
  title: '마이컬슨 간섭계와 시간 결맞음 — 스펙트럼과 가시도 곡선',
  caption: '광원을 고르고 거울을 움직여(또는 "거울 훑기") 경로차 Δ 에 따른 검출 세기를 기록해 보자. 점선 포락선 1 ± |γ(τ)| (τ = Δ/c)는 스펙트럼 S 의 푸리에 변환의 크기이다(비너–킨친 정리). ' +
    '띠를 넓히면 포락선이 좁아지고, 나트륨 두 선은 가시도가 주기적으로 줄었다 살아나는 맥놀이를 만든다(세기가 다르면 0 까지 내려가지 않는다). ' +
    '두 팔의 세기가 같고 분산·흡수가 없으며, 가우스·로런츠 띠는 진동수에 대해 그 모양이라고 가정했다. 백색광은 400~700 nm 에서 진동수에 대해 고른 스펙트럼으로 두었다. 전체 범위에서는 무늬가 화면 화소보다 촘촘해 띠(최댓값~최솟값)로 그려진다.',
  init: function (api) {
    var c = 2.998e8;
    var st = { src: 'na', D: 0, q: 1.0, gw: 50, lw: 2.0, zoom: false, scanning: false };
    var NCOL = 600, rec = new Float32Array(NCOL), recOn = new Uint8Array(NCOL), recZ = {};
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.6 : 0.68; }, label: '마이컬슨 간섭계 개략도, 출력 무늬, 스펙트럼, 경로차에 따른 검출 세기' });
    var ctx = cv.ctx;
    var rD = api.readout('경로차 Δ (거울 이동 Δ/2)');
    var rV = api.readout('가시도 |γ(τ)|');
    var rI = api.readout('검출 세기 I/(2I₁)');
    var rL = api.readout('결맞음 길이 λ²/Δλ');

    var g1 = api.group();
    var srcB = {};
    [['mono', '단색 632.8 nm'], ['na', '나트륨 두 선'], ['gauss', '가우스 띠 840 nm'], ['white', '백색광'], ['lor', '로런츠 선']].forEach(function (s) {
      srcB[s[0]] = api.button(s[1], function () { setSrc(s[0]); }, { toggle: true, pressed: s[0] === st.src, parent: g1 });
    });
    var g2 = api.group();
    var bScan = api.button('거울 훑기', function () { st.scanning = !st.scanning; bScan.setAttribute('aria-pressed', st.scanning ? 'true' : 'false'); if (st.scanning) { if (st.D >= Dmax() - 1e-9) sD.set(Dmin()); L.play(); } else L.pause(); }, { toggle: true, parent: g2 });
    var bZoom = api.button('구간 확대(±15 μm)', function () { st.zoom = !st.zoom; bZoom.setAttribute('aria-pressed', st.zoom ? 'true' : 'false'); draw(); }, { toggle: true, parent: g2 });
    api.button('기록 지우기', function () { clearRec(); draw(); }, { parent: g2 });

    var sD = api.slider({ id: 'mj-michelson-coherence-d', label: '경로차 Δ', min: -50, max: 1000, step: 0.01, value: 0, format: function (v) { return v.toFixed(2) + ' μm'; }, onInput: function (v) { st.D = v * 1e-6; record(); draw(); } });
    var sQ = api.slider({ id: 'mj-michelson-coherence-q', label: '세기 비 I(589.6)/I(589.0)', min: 0, max: 1, step: 0.05, value: st.q, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.q = v; clearRec(); draw(); } });
    var sG = api.slider({ id: 'mj-michelson-coherence-g', label: '가우스 띠 너비 Δλ', min: 5, max: 100, step: 1, value: st.gw, format: function (v) { return v.toFixed(0) + ' nm'; }, onInput: function (v) { st.gw = v; clearRec(); draw(); } });
    var sLw = api.slider({ id: 'mj-michelson-coherence-l', label: '로런츠 선폭 Δλ', min: 0.5, max: 20, step: 0.1, value: st.lw, format: function (v) { return v.toFixed(1) + ' nm'; }, onInput: function (v) { st.lw = v; clearRec(); draw(); } });
    function showSl(s, on) { s.input.parentNode.style.display = on ? '' : 'none'; }
    function setSrc(k) {
      st.src = k; for (var q in srcB) srcB[q].setAttribute('aria-pressed', q === k ? 'true' : 'false');
      showSl(sQ, k === 'na'); showSl(sG, k === 'gauss'); showSl(sLw, k === 'lor');
      clearRec(); draw();
    }
    function clearRec() { recOn.fill(0); recZ = {}; }
    function Dmin() { return -50e-6; }
    function Dmax() { return 1000e-6; }

    // ── 광원별 스펙트럼과 결맞음 정도 γ(τ) (원고 ⑨, 디딤돌 4 의 변환 쌍) ──
    function src() {
      var k = st.src;
      if (k === 'mono') return { lines: [[632.8e-9, 1]], lc: Infinity };
      if (k === 'na') return { lines: [[589.0e-9, 1], [589.6e-9, st.q]], lc: Infinity };
      if (k === 'gauss') { var l0 = 840e-9, dl = st.gw * 1e-9; return { nu0: c / l0, dnu: c * dl / (l0 * l0), shape: 'g', lc: l0 * l0 / dl, l0: l0 }; }
      if (k === 'lor') { var l1 = 632.8e-9, d1 = st.lw * 1e-9; return { nu0: c / l1, dnu: c * d1 / (l1 * l1), shape: 'l', lc: l1 * l1 / d1, l0: l1 }; }
      var n1 = c / 700e-9, n2 = c / 400e-9;
      return { nu0: (n1 + n2) / 2, dnu: n2 - n1, shape: 'w', lc: c / (n2 - n1), l0: c / ((n1 + n2) / 2) };
    }
    // γ(τ) 를 {env: |γ|, I: 1 + Re γ} 로
    function gamma(D, S) {
      var tau = D / c;
      if (S.lines) {
        var re = 0, im = 0, sum = 0;
        S.lines.forEach(function (L) { var ph = 2 * Math.PI * c / L[0] * tau; re += L[1] * Math.cos(ph); im -= L[1] * Math.sin(ph); sum += L[1]; });
        return { env: Math.sqrt(re * re + im * im) / sum, I: 1 + re / sum };
      }
      var env;
      if (S.shape === 'g') env = Math.exp(-Math.pow(Math.PI * S.dnu * tau, 2) / (4 * Math.LN2));
      else if (S.shape === 'l') env = Math.exp(-Math.PI * S.dnu * Math.abs(tau));
      else { var x = Math.PI * S.dnu * tau; env = Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x; }
      var I = 1 + env * Math.cos(2 * Math.PI * S.nu0 * tau);
      return { env: Math.abs(env), I: I };
    }
    function range() {
      if (!st.zoom) return [Dmin(), Dmax()];
      return [st.D - 15e-6, st.D + 15e-6];
    }
    function record() {
      var r = range(), S = src();
      if (!st.zoom) {
        var i = Math.round((st.D - r[0]) / (r[1] - r[0]) * (NCOL - 1));
        if (i >= 0 && i < NCOL) recOn[i] = 1;
      } else {
        recZ[Math.round(st.D * 1e9 / 20)] = 1;   // 20 nm 칸
      }
    }

    var L = api.loop(function (dt) {
      if (!st.scanning) return;
      var speed = st.zoom ? 1.5e-6 : 90e-6;            // m/s (경로차)
      var nd = st.D + speed * dt;
      if (nd >= Dmax()) { nd = Dmax(); st.scanning = false; bScan.setAttribute('aria-pressed', 'false'); L.pause(); }
      // 넘어간 칸을 모두 기록
      var steps = Math.max(1, Math.ceil(speed * dt / (st.zoom ? 10e-9 : (Dmax() - Dmin()) / NCOL / 2)));
      var D0 = st.D;
      for (var k = 1; k <= steps; k++) { st.D = D0 + (nd - D0) * k / steps; record(); }
      sD.input.value = st.D * 1e6; sD.input.dispatchEvent(new Event('input'));
    });
    L.pause();

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, S = src();
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody;
      var A1, A2, A3;
      if (narrow) {
        A1 = { x: 8, y: 8, w: w - 16, h: h * 0.27 };
        A2 = { x: 44, y: h * 0.27 + 30, w: w - 56, h: h * 0.2 };
        A3 = { x: 44, y: h * 0.57 + 20, w: w - 56, h: h * 0.35 - 10 };   // 아래 축 이름이 잘리지 않게
      } else {
        A1 = { x: 8, y: 8, w: w * 0.5 - 16, h: h * 0.42 };
        A2 = { x: w * 0.5 + 40, y: 22, w: w * 0.5 - 52, h: h * 0.42 - 50 };
        A3 = { x: 48, y: h * 0.42 + 34, w: w - 60, h: h * 0.58 - 80 };
      }
      var g = gamma(st.D, S);
      drawSetup(T, A1, g);
      drawSpec(T, A2, S);
      drawGram(T, A3, S);
      rD.set((st.D * 1e6).toFixed(2) + ' μm (' + (st.D * 5e5).toFixed(2) + ' μm)');
      rV.set(g.env.toFixed(3));
      rI.set(g.I.toFixed(3));
      rL.set(isFinite(S.lc) ? (S.lc * 1e6 < 1000 ? (S.lc * 1e6).toFixed(1) + ' μm' : (S.lc * 1e3).toFixed(2) + ' mm') : (st.src === 'na' ? '각 선의 폭은 무시(맥놀이 주기: 경로차 ' + (589.0e-9 * 589.6e-9 / 0.6e-9 * 1e3).toFixed(3) + ' mm)' : '선폭 0 으로 가정(무한대)'));
    }

    function drawSetup(T, A, g) {
      var s = Math.min(A.w * 0.56, A.h * 1.5), x0 = A.x + 4, y0 = A.y + 4;
      var bx = x0 + s * 0.42, by = y0 + A.h * 0.45;
      ctx.lineWidth = 1.5;
      // 광원
      ctx.fillStyle = T.figAmber; ctx.beginPath(); ctx.arc(x0 + 10, by, 7, 0, 2 * Math.PI); ctx.fill();
      ctx.strokeStyle = T.figAmber; ctx.beginPath(); ctx.moveTo(x0 + 18, by); ctx.lineTo(bx, by); ctx.stroke();
      // 가르개
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx - 12, by + 12); ctx.lineTo(bx + 12, by - 12); ctx.stroke();
      // 고정 거울 M1 (오른쪽)
      var xM1 = x0 + s * 0.86;
      ctx.lineWidth = 1.2; ctx.strokeStyle = T.figRed; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(xM1, by); ctx.stroke();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xM1, by - 14); ctx.lineTo(xM1, by + 14); ctx.stroke();
      // 움직이는 거울 M2 (위) — 위치를 경로차에 맞춰 과장해 옮긴다
      var L2 = A.h * 0.36, off = Math.max(-6, Math.min(16, st.D / Dmax() * 16));
      var yM2 = by - L2 - off;
      ctx.lineWidth = 1.2; ctx.strokeStyle = T.figBlue; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, yM2); ctx.stroke();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx - 14, yM2); ctx.lineTo(bx + 14, yM2); ctx.stroke();
      ctx.lineWidth = 1.2; ctx.strokeStyle = T.figViolet; ctx.beginPath(); ctx.moveTo(bx + 4, by); ctx.lineTo(bx + 4, by + A.h * 0.36); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('M₁', xM1 + 5, by + 4); ctx.fillText('M₂ (움직임)', bx + 18, yM2 + 4);
      ctx.fillText('광원', x0, by + 22);
      ctx.fillText('검출기', bx + 10, by + A.h * 0.36 + 2);
      // 출력 무늬(동심원): I(r) = 1 + Re γ(Δ cos θ)
      var R = Math.max(20, Math.min(A.h * 0.42, (A.w - s) / 2 - 6, 80)), cx = A.x + A.w - R - 4, cy = A.y + A.h * 0.45;
      var S = src(), th = 0.06;
      for (var i = 40; i >= 1; i--) {
        var rr = R * i / 40, ang = th * i / 40;
        var I = gamma(st.D * Math.cos(ang), S).I / 2;
        var v = Math.round(20 + 225 * Math.max(0, Math.min(1, I)));
        ctx.fillStyle = 'rgb(' + v + ',' + Math.round(v * 0.92) + ',' + Math.round(v * 0.7) + ')';
        ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 2 * Math.PI); ctx.fill();
      }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText('출력 화면', cx, cy + R + 14);
    }

    function drawSpec(T, A, S) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(A.x, A.y + A.h); ctx.lineTo(A.x + A.w, A.y + A.h); ctx.stroke();
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText('스펙트럼 S (진동수에 대해, 파장으로 눈금)', A.x, A.y - 8);
      var l0, l1;
      if (S.lines) { l0 = st.src === 'na' ? 588.6 : 630; l1 = st.src === 'na' ? 590.0 : 635.6; }
      else if (st.src === 'white') { l0 = 380; l1 = 720; }
      else { var half = (st.src === 'gauss' ? 2.2 * st.gw : 6 * st.lw); l0 = S.l0 * 1e9 - half; l1 = S.l0 * 1e9 + half; }
      function X(l) { return A.x + (l - l0) / (l1 - l0) * A.w; }
      function Y(v) { return A.y + A.h - v * A.h * 0.9; }
      ctx.strokeStyle = T.figAmber; ctx.fillStyle = T.figAmber; ctx.lineWidth = 2.2;
      if (S.lines) {
        var mx = Math.max.apply(null, S.lines.map(function (L) { return L[1]; }));
        S.lines.forEach(function (L) { var x = X(L[0] * 1e9); ctx.beginPath(); ctx.moveTo(x, Y(0)); ctx.lineTo(x, Y(L[1] / mx)); ctx.stroke(); ctx.textAlign = 'center'; ctx.fillText((L[0] * 1e9).toFixed(1), x, Y(L[1] / mx) - 4); });
      } else {
        ctx.beginPath();
        for (var i = 0; i <= 300; i++) {
          var l = l0 + (l1 - l0) * i / 300, nu = c / (l * 1e-9), v, x = (nu - S.nu0) / S.dnu;
          if (S.shape === 'g') v = Math.exp(-4 * Math.LN2 * x * x);
          else if (S.shape === 'l') v = 1 / (1 + 4 * x * x);
          else v = (l >= 400 && l <= 700) ? 1 : 0;
          if (i === 0) ctx.moveTo(X(l), Y(v)); else ctx.lineTo(X(l), Y(v));
        }
        ctx.stroke();
      }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.lineWidth = 1;
      var n = 4;
      for (var k = 0; k <= n; k++) { var lv = l0 + (l1 - l0) * k / n; ctx.textAlign = k === n ? 'right' : k === 0 ? 'left' : 'center'; ctx.fillText(lv.toFixed(l1 - l0 < 5 ? 1 : 0), X(lv), A.y + A.h + 14); }
      ctx.textAlign = 'center';
      ctx.fillText('파장 (nm)', A.x + A.w / 2, A.y + A.h + 28);
    }

    function drawGram(T, A, S) {
      var r = range(), x0 = r[0], x1 = r[1];
      function X(D) { return A.x + (D - x0) / (x1 - x0) * A.w; }
      function Y(v) { return A.y + A.h - v / 2.1 * A.h; }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1; ctx.strokeRect(A.x, A.y, A.w, A.h);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      [0, 1, 2].forEach(function (v) { ctx.fillText(String(v), A.x - 5, Y(v) + 4); });
      ctx.save(); ctx.translate(A.x - 30, A.y + A.h / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('I/(2I₁)', 0, 0); ctx.restore();
      var stp = st.zoom ? 5e-6 : (A.w < 420 ? 200e-6 : 100e-6);
      ctx.textAlign = 'center';
      for (var t = Math.ceil(x0 / stp) * stp; t <= x1 + 1e-12; t += stp) {
        ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(X(t), A.y); ctx.lineTo(X(t), A.y + A.h); ctx.stroke(); ctx.setLineDash([]);
        ctx.textAlign = X(t) > A.x + A.w - 14 ? 'right' : 'center';
        ctx.fillText((t * 1e6).toFixed(0).replace('-', '−'), X(t) + (ctx.textAlign === 'right' ? 4 : 0), A.y + A.h + 14);
      }
      ctx.textAlign = 'center';
      ctx.fillText('경로차 Δ (μm)', A.x + A.w / 2, A.y + A.h + 28);
      // 기록된 세기
      ctx.strokeStyle = T.figBlue; ctx.fillStyle = T.figBlue;
      if (!st.zoom) {
        var colW = (x1 - x0) / NCOL;
        for (var i = 0; i < NCOL; i++) {
          if (!recOn[i]) continue;
          var Dc = x0 + i * colW, lo = 3, hi = -1;
          for (var k = 0; k <= 16; k++) { var I = gamma(Dc + colW * (k / 16 - 0.5), S).I; if (I < lo) lo = I; if (I > hi) hi = I; }
          var ge = gamma(Dc, S);
          if (colW > (S.l0 || 6e-7) / 2) { lo = 1 - ge.env; hi = 1 + ge.env; }   // 무늬가 칸보다 촘촘하면 포락선 띠
          var xp = X(Dc), wpx = Math.max(1.2, A.w / NCOL + 0.6);
          ctx.fillRect(xp - wpx / 2, Y(hi), wpx, Math.max(1, Y(lo) - Y(hi)));
        }
      } else {
        ctx.lineWidth = 1.4; ctx.beginPath(); var on = false;
        for (var j = 0; j <= 1500; j++) {
          var D = x0 + (x1 - x0) * j / 1500;
          if (!recZ[Math.round(D * 1e9 / 20)]) { on = false; continue; }
          var y = Y(gamma(D, S).I);
          if (!on) { ctx.moveTo(X(D), y); on = true; } else ctx.lineTo(X(D), y);
        }
        ctx.stroke();
      }
      // 포락선 1 ± |γ|
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]);
      [1, -1].forEach(function (sg) {
        ctx.beginPath();
        for (var j = 0; j <= 800; j++) { var D = x0 + (x1 - x0) * j / 800, y = Y(1 + sg * gamma(D, S).env); if (j === 0) ctx.moveTo(X(D), y); else ctx.lineTo(X(D), y); }
        ctx.stroke();
      });
      ctx.setLineDash([]);
      // 현재 위치
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(st.D), A.y); ctx.lineTo(X(st.D), A.y + A.h); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('파랑: 기록된 세기,  점선: 포락선 1 ± |γ(τ)|', A.x + 6, A.y + 14);
      if (!recOn.some(function (v) { return v; }) && !Object.keys(recZ).length) ctx.fillText('거울을 움직이거나 "거울 훑기"를 눌러 기록해 보세요', A.x + 6, A.y + 30);
    }

    setSrc('na');
    api.onResize(draw);
  },
});
