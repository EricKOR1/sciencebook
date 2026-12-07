/* 전자기학 3 물질 속의 전기장: 극성 분자 기체의 정렬 — 볼츠만 가중 몬테카를로와 랑주뱅 함수 */
Sims.register('mj-langevin-alignment', {
  title: '극성 분자 기체의 정렬 — 몬테카를로 표본과 랑주뱅 함수',
  caption: '장 E(위쪽), 온도 T, 쌍극자 모멘트 p₀ 를 바꾸어 보자. 쌍극자 200 개의 방향을 메트로폴리스 몬테카를로(볼츠만 가중치 exp(x cosθ), x = p₀E/k_BT)로 뽑으면, 표본 평균 ⟨cosθ⟩(빨간 점)가 랑주뱅 함수 L(x) = coth x − 1/x(파란 곡선) 위에 놓인다. '
    + '보통의 장(10⁶ V/m 안팎)에서는 x ≪ 1 이라 거의 정렬하지 않고(x/3), 이온 곁처럼 10⁹ V/m 를 넘는 장에서야 포화에 다가간다. '
    + '분자는 3차원에서 아무 방향이나 가질 수 있고(분자 사이 상호작용 없는 묽은 기체), 왼쪽 화살표는 그 방향을 화면에 비춘 모습이라 보는 쪽으로 기운 분자는 짧게 보인다. 표본이 200 개뿐이라 평균은 0.03 안팎으로 흔들리므로 최근 여러 걸음의 평균을 함께 보인다.',
  init: function (api) {
    var N = 200, D = 3.336e-30, KB = 1.381e-23;
    var st = { logE: 9.3, Eon: true, T: 300, p0: 1.86 };
    var ux = new Float64Array(N), uy = new Float64Array(N), uz = new Float64Array(N);
    var avg = 0, wsum = 0, inst = 0, sweeps = 0, acc = 0, tries = 0, step = 0.7;

    function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    function randomize() {
      for (var i = 0; i < N; i++) {
        var z = 2 * Math.random() - 1, ph = 2 * Math.PI * Math.random(), s = Math.sqrt(1 - z * z);
        ux[i] = s * Math.cos(ph); uy[i] = s * Math.sin(ph); uz[i] = z;
      }
      resetAvg();
    }
    function resetAvg() { avg = 0; wsum = 0; }
    function Efield() { return st.Eon ? Math.pow(10, st.logE) : 0; }
    function xval() { return st.p0 * D * Efield() / (KB * st.T); }
    function L(x) { if (Math.abs(x) < 1e-3) return x / 3 - x * x * x / 45; return 1 / Math.tanh(x) - 1 / x; }

    function sweep() {
      var x = xval(), sum = 0;
      for (var i = 0; i < N; i++) {
        var a = ux[i] + step * gauss(), b = uy[i] + step * gauss(), c = uz[i] + step * gauss();
        var n = Math.sqrt(a * a + b * b + c * c);
        if (n < 1e-9) continue;
        a /= n; b /= n; c /= n;
        var dE = x * (c - uz[i]);          // −U/k_BT 의 변화
        tries++;
        if (dE >= 0 || Math.random() < Math.exp(dE)) { ux[i] = a; uy[i] = b; uz[i] = c; acc++; }
        sum += uz[i];
      }
      inst = sum / N;
      // 최근 걸음들의 평균(지수 가중, 약 300 걸음)
      avg = avg * 0.9967 + inst; wsum = wsum * 0.9967 + 1;
      sweeps++;
      if (tries > 4000) { var r = acc / tries; step *= r > 0.5 ? 1.1 : (r < 0.3 ? 0.9 : 1); step = Math.min(Math.max(step, 0.05), 2.5); acc = 0; tries = 0; }
    }
    function equilibrate(n) { for (var k = 0; k < 150; k++) sweep(); resetAvg(); for (var k2 = 0; k2 < n; k2++) sweep(); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.52; }, label: '쌍극자 200 개의 방향과 랑주뱅 함수 그래프' });
    var ctx = cv.ctx;
    var rX = api.readout('x = p₀E/k_BT ');
    var rL = api.readout('L(x) 이론 ');
    var rS = api.readout('표본 ⟨cosθ⟩ (최근 평균) ');
    var rI = api.readout('지금 표본 ');

    function sup(n) { var m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(n).split('').map(function (c) { return m[c] || c; }).join(''); }
    function fmtE(v) { var e = Math.floor(v + 1e-9), m = Math.pow(10, v - e); if (m >= 9.995) { m = 1; e++; } return m.toFixed(1) + '×10' + sup(e) + ' V/m'; }

    var sE = api.slider({ id: 'mj-langevin-alignment-E', label: '장 E (로그 눈금)', min: 5, max: 10, step: 0.005, value: st.logE,
      format: function (v) { return st.Eon ? fmtE(v) : '0 (꺼짐)'; }, onInput: function (v) { st.logE = v; st.Eon = true; bOff.setAttribute('aria-pressed', 'false'); changed(); } });
    var sT = api.slider({ id: 'mj-langevin-alignment-T', label: '온도 T', min: 50, max: 1000, step: 1, value: st.T,
      format: function (v) { return v.toFixed(0) + ' K'; }, onInput: function (v) { st.T = v; changed(); } });
    var sP = api.slider({ id: 'mj-langevin-alignment-p', label: '쌍극자 모멘트 p₀', min: 1, max: 5, step: 0.01, value: st.p0,
      format: function (v) { return v.toFixed(2) + ' D'; }, onInput: function (v) { st.p0 = v; changed(); } });
    var g = api.group();
    var bPlay = api.button(api.reduced ? '재생' : '멈춤', function () { if (loop.wanted) { loop.pause(); bPlay.textContent = '재생'; } else { loop.play(); bPlay.textContent = '멈춤'; } }, { parent: g, primary: true });
    var bOff = api.button('장 끄기 (E = 0)', function () { st.Eon = !st.Eon; bOff.setAttribute('aria-pressed', st.Eon ? 'false' : 'true'); var o = api.root.querySelector('output[for=mj-langevin-alignment-E]'); if (o) o.textContent = st.Eon ? fmtE(st.logE) : '0 (꺼짐)'; changed(); }, { parent: g, toggle: true });
    api.button('무작위 방향에서 다시', function () { randomize(); if (!loop.wanted) { for (var k = 0; k < 3; k++) sweep(); } draw(); }, { parent: g });
    var g2 = api.group();
    api.button('예제 3 의 수화 껍질 조건', function () { st.Eon = true; bOff.setAttribute('aria-pressed', 'false'); sP.set(1.86); sT.set(300); sE.set(Math.log10(9.0e9)); }, { parent: g2 });
    api.button('예제 3 의 실험실 장 조건', function () { st.Eon = true; bOff.setAttribute('aria-pressed', 'false'); sP.set(1.86); sT.set(300); sE.set(6); }, { parent: g2 });

    function changed() { resetAvg(); if (!loop.wanted) equilibrate(400); draw(); }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '13px ' + T.fontBody;
      // 영역
      var A, G;
      if (narrow) { A = { x: 8, y: 8, w: w - 16, h: h * 0.47 }; G = { x: 58, y: h * 0.53, w: w - 70, h: h * 0.47 - 46 }; }
      else { A = { x: 8, y: 8, w: w * 0.48, h: h - 16 }; G = { x: w * 0.585, y: 18, w: w * 0.395, h: h - 66 }; }
      // 쌍극자 상자
      ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.fillRect(A.x, A.y, A.w, A.h); ctx.strokeRect(A.x, A.y, A.w, A.h);
      var cols = narrow ? 16 : 20, rows = Math.ceil(N / cols);
      var cw = A.w / cols, ch = (A.h - 22) / rows, len = Math.min(cw, ch) * 0.42;
      for (var i = 0; i < N; i++) {
        var c = i % cols, r = Math.floor(i / cols);
        var cx = A.x + (c + 0.5) * cw, cy = A.y + 22 + (r + 0.5) * ch;
        var dx = ux[i] * len, dy = -uz[i] * len;
        ctx.strokeStyle = uz[i] > 0.5 ? T.figRed : (uz[i] < -0.5 ? T.figBlue : T.figMuted);
        ctx.fillStyle = ctx.strokeStyle;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(cx - dx, cy - dy); ctx.lineTo(cx + dx, cy + dy); ctx.stroke();
        var pl = Math.hypot(dx, dy);
        if (pl > 2) {
          var a = Math.atan2(dy, dx), hs = Math.min(5, pl * 0.7);
          ctx.beginPath(); ctx.moveTo(cx + dx, cy + dy);
          ctx.lineTo(cx + dx - hs * Math.cos(a - 0.45), cy + dy - hs * Math.sin(a - 0.45));
          ctx.lineTo(cx + dx - hs * Math.cos(a + 0.45), cy + dy - hs * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill();
        } else { ctx.beginPath(); ctx.arc(cx, cy, 1.6, 0, 7); ctx.fill(); }
      }
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText(st.Eon ? '장 E ↑ (위쪽)' : '장 없음', A.x + 8, A.y + 16);
      ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted;
      ctx.fillText('빨강: cosθ > 0.5  파랑: < −0.5', A.x + A.w - 6, A.y + 16);
      // 그래프
      var XM = 15;
      function X(x) { return G.x + x / XM * G.w; }
      function Y(y) { return G.y + G.h - y * G.h; }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.7; ctx.setLineDash([2, 4]);
      for (var gx = 0; gx <= XM; gx += 5) { ctx.beginPath(); ctx.moveTo(X(gx), Y(0)); ctx.lineTo(X(gx), Y(1)); ctx.stroke(); }
      for (var gy = 0; gy <= 1.001; gy += 0.25) { ctx.beginPath(); ctx.moveTo(X(0), Y(gy)); ctx.lineTo(X(XM), Y(gy)); ctx.stroke(); }
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(X(0), Y(1.05)); ctx.lineTo(X(0), Y(0)); ctx.lineTo(X(XM), Y(0)); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (gx = 0; gx <= XM; gx += 5) ctx.fillText(String(gx), X(gx), Y(0) + 16);
      ctx.textAlign = 'right';
      for (gy = 0; gy <= 1.001; gy += 0.25) ctx.fillText(gy.toFixed(2), X(0) - 5, Y(gy) + 4);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText('x = p₀E / k_BT', G.x + G.w / 2, Y(0) + 34);
      ctx.save(); ctx.translate(G.x - 44, G.y + G.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('⟨cos θ⟩', 0, 0); ctx.restore();
      // x/3
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.8; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(3), Y(1)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figAmber; ctx.textAlign = 'left'; ctx.fillText('x/3', X(3) + 4, Y(0.97));
      // L(x)
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.beginPath();
      for (var k = 0; k <= 300; k++) { var xx = XM * k / 300; var yy = L(xx); if (k) ctx.lineTo(X(xx), Y(yy)); else ctx.moveTo(X(xx), Y(yy)); }
      ctx.stroke();
      ctx.fillStyle = T.figBlue; ctx.textAlign = 'right'; ctx.fillText('L(x) = coth x − 1/x', X(XM) - 4, Y(0.78));
      // 점
      var x = xval(), m = wsum > 0 ? avg / wsum : inst;
      var px = Math.min(x, XM), py = Math.max(Math.min(m, 1.05), -0.05);
      ctx.fillStyle = T.figRed; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(X(px), Y(Math.max(py, 0)), 6, 0, 7); ctx.fill(); ctx.stroke();
      if (x > XM) { ctx.fillStyle = T.figRed; ctx.textAlign = 'right'; ctx.fillText('x = ' + x.toFixed(0) + ' → (오른쪽 밖)', X(XM), Y(0.62)); }
      rX.set(x < 0.01 ? x.toExponential(2) : x.toFixed(x < 10 ? 3 : 1));
      var Lx = L(x);
      rL.set(Lx < 0.01 ? Lx.toExponential(2) : Lx.toFixed(3));
      rS.set((m >= 0 ? '' : '−') + Math.abs(m).toFixed(3));
      rI.set((inst >= 0 ? '' : '−') + Math.abs(inst).toFixed(3));
    }

    var loop = api.loop(function (dt) { if (dt <= 0) return; sweep(); sweep(); draw(); });
    api.onResize(draw);
    randomize();
    if (api.reduced) equilibrate(400);
    else { for (var k = 0; k < 3; k++) sweep(); }
    draw();
  },
});
