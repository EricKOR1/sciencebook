/* 양자역학 2 ③: 무한 우물(0 < x < a) 속 가우스 묶음의 되살아남과 양자 융단.
   처음 Ψ₀ ∝ exp(−(x−x₀)²/2σ²) e^{i n₀ π x/a} (활동 B 와 같은 폭 약속), c_n = ∫ψ_n Ψ₀ dx (n = 1~120, 수치 적분).
   Ψ(x,t) = Σ c_n ψ_n(x) e^{−iφ_n}, φ_n = 2π n² t/T_rev. '준위 비틀기'를 켜면 E_n ∝ n²(1 + εn), ε = 5×10⁻⁴ 로
   φ_n = 2π n²(1 + εn) t/T_rev (T_rev 는 비틀기 전 값). 단위: x 는 a, t 는 T_rev = 4ma²/πħ.
   아래 창의 융단은 t = 0 → 1 을 400줄로 미리 계산해 두고, 지금까지 지난 시간만큼만 위에서 아래로 보인다. */
Sims.register('mj-quantum-revival', {
  title: '무한 우물 속 묶음의 되살아남과 양자 융단',
  caption: '처음 묶음의 자리 x₀, 폭 σ, 중심 양자수 n₀(처음 운동량)를 정하고 재생하거나 시간 막대를 움직여 보자. 위 창은 확률 밀도 |Ψ|²(회색 칠)와 실수부 Re Ψ(파랑), 아래 창은 지금까지 지나온 시간의 |Ψ(x,t)|² 를 진하기로 쌓은 양자 융단(위가 t = 0)이고, 오른쪽 막대는 에너지 측정 확률 |c_n|² 이다. 묶음은 처음 몇 번 고전 입자처럼 벽 사이를 왕복하다 퍼지지만, 모든 위상 진동수가 n² 의 정수배라서 T_rev/4 에 두 복제본, T_rev/2 에 거울상, T_rev 에 처음 모양이 정확히 돌아온다. "준위 비틀기"로 E_n 을 n²(1 + εn) 으로 조금 바꾸면 위상이 다시 맞지 않아 되살아남이 흐려진다. 많은 상태(n = 1~120)의 위상 재정렬이 핵심이며, 시간은 T_rev = 4ma²/πħ 단위이다.',
  init: function (api) {
    var NN = 120, NX = 200, NT = 400, EPS = 5e-4;
    var st = { x0: 0.25, sig: 0.05, n0: 20, t: 0, twist: false };
    var cr = new Float64Array(NN + 1), ci = new Float64Array(NN + 1), P = new Float64Array(NN + 1);
    var SX = [];   // ψ_n(x_i) 표
    for (var n = 1; n <= NN; n++) { var row = new Float64Array(NX); for (var i = 0; i < NX; i++) row[i] = Math.SQRT2 * Math.sin(n * Math.PI * (i + 0.5) / NX); SX[n] = row; }
    var sumP = 1, dmax = 1, carpet = null, img = null, imgTheme = '';
    function coefs() {
      var M = 1600, dx = 1 / M, re = new Float64Array(M), im = new Float64Array(M), xs = new Float64Array(M), nrm = 0, i, n;
      for (i = 0; i < M; i++) {
        var x = (i + 0.5) * dx, g = Math.exp(-(x - st.x0) * (x - st.x0) / (2 * st.sig * st.sig)), ph = st.n0 * Math.PI * x;
        xs[i] = x; re[i] = g * Math.cos(ph); im[i] = g * Math.sin(ph); nrm += g * g * dx;
      }
      nrm = Math.sqrt(nrm); sumP = 0;
      for (n = 1; n <= NN; n++) {
        var a = 0, b = 0;
        for (i = 0; i < M; i++) { var s = Math.SQRT2 * Math.sin(n * Math.PI * xs[i]); a += s * re[i]; b += s * im[i]; }
        cr[n] = a * dx / nrm; ci[n] = b * dx / nrm; P[n] = cr[n] * cr[n] + ci[n] * ci[n]; sumP += P[n];
      }
      dmax = 1 / (Math.sqrt(Math.PI) * st.sig);
    }
    function phase(n, t) { return 2 * Math.PI * n * n * (st.twist ? 1 + EPS * n : 1) * t; }
    // Ψ 를 NX 점에서 계산 → [re[], im[]]
    function field(t, R, I) {
      var ar = new Float64Array(NN + 1), ai = new Float64Array(NN + 1), n, i;
      for (n = 1; n <= NN; n++) { var p = phase(n, t), c = Math.cos(p), s = Math.sin(p); ar[n] = cr[n] * c + ci[n] * s; ai[n] = ci[n] * c - cr[n] * s; }
      for (i = 0; i < NX; i++) { R[i] = 0; I[i] = 0; }
      for (n = 1; n <= NN; n++) { if (P[n] < 1e-12) continue; var row = SX[n], x = ar[n], y = ai[n]; for (i = 0; i < NX; i++) { R[i] += x * row[i]; I[i] += y * row[i]; } }
    }
    function buildCarpet() {
      carpet = new Float32Array(NT * NX);
      var R = new Float64Array(NX), I = new Float64Array(NX);
      for (var j = 0; j < NT; j++) { field(j / (NT - 1), R, I); for (var i = 0; i < NX; i++) carpet[j * NX + i] = R[i] * R[i] + I[i] * I[i]; }
      for (var i0 = 0; i0 < NX; i0++) dmax = Math.max(dmax, carpet[i0]);   // 벽에 걸려 잘린 묶음은 처음 봉우리가 1/(√π σ) 보다 높다
      img = null;
    }
    function rgb(c) {
      var m = /^#([0-9a-f]{6})/i.exec(c);
      if (m) return [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16)];
      m = /rgba?\(([^)]+)\)/.exec(c); if (m) { var p = m[1].split(/[\s,\/]+/).map(parseFloat); return [p[0], p[1], p[2]]; }
      return [128, 128, 128];
    }
    function buildImage(T) {
      var c = document.createElement('canvas'); c.width = NX; c.height = NT;
      var g = c.getContext('2d'), id = g.createImageData(NX, NT), p0 = rgb(T.figPaper), p1 = rgb(T.figViolet);
      for (var k = 0; k < NT * NX; k++) {
        var q = Math.min(1, carpet[k] / dmax); q = Math.pow(q, 0.75);
        id.data[4 * k] = p0[0] + (p1[0] - p0[0]) * q; id.data[4 * k + 1] = p0[1] + (p1[1] - p0[1]) * q;
        id.data[4 * k + 2] = p0[2] + (p1[2] - p0[2]) * q; id.data[4 * k + 3] = 255;
      }
      g.putImageData(id, 0, 0); img = c; imgTheme = T.figPaper + T.figViolet;
    }
    function rebuild() { coefs(); buildCarpet(); draw(); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.55 : 0.62; }, label: '무한 우물 속 파동 묶음의 확률 밀도와 실수부, 지나온 시간의 양자 융단, 에너지 측정 확률 막대그래프' });
    var ctx = cv.ctx;
    var rT = api.readout('t/T_rev'), rO = api.readout('처음 상태와의 겹침 |⟨Ψ₀|Ψ(t)⟩|²'), rC = api.readout('고전 왕복 주기'), rS = api.readout('Σ|c_n|²');

    api.slider({ id: 'mj-quantum-revival-x0', label: '처음 자리 x₀/a', min: 0.1, max: 0.9, step: 0.01, value: st.x0, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.x0 = v; rebuild(); } });
    api.slider({ id: 'mj-quantum-revival-sig', label: '폭 σ/a', min: 0.02, max: 0.15, step: 0.005, value: st.sig, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.sig = v; rebuild(); } });
    api.slider({ id: 'mj-quantum-revival-n0', label: '중심 양자수 n₀', min: 0, max: 40, step: 1, value: st.n0, format: function (v) { return String(v); }, onInput: function (v) { st.n0 = v; rebuild(); } });
    var sT = api.slider({ id: 'mj-quantum-revival-t', label: '시간 t/T_rev', min: 0, max: 1, step: 0.001, value: 0, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.t = v; draw(); } });
    var gB = api.group();
    var playBtn = api.button(api.reduced ? '재생' : '멈춤', function () { if (loop.wanted) { loop.pause(); playBtn.textContent = '재생'; } else { if (st.t >= 1) sT.set(0); loop.play(); playBtn.textContent = '멈춤'; } }, { primary: true, parent: gB });
    [['1/4', 0.25], ['1/3', 1 / 3], ['1/2', 0.5], ['1', 1]].forEach(function (b) {
      api.button('t = ' + b[0], function () { loop.pause(); playBtn.textContent = '재생'; sT.set(b[1]); }, { parent: gB });
    });
    var bTw = api.button('준위 비틀기', function () { st.twist = !st.twist; bTw.setAttribute('aria-pressed', st.twist ? 'true' : 'false'); buildCarpet(); draw(); }, { toggle: true, parent: gB });

    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      var t = st.t + dt / 30;           // T_rev 를 30 초에
      if (t >= 1) { t = 1; loop.pause(); playBtn.textContent = '재생'; }
      sT.set(t);
    });
    if (api.reduced) loop.pause();

    function text(t, x, y, col, align, font) { ctx.fillStyle = col; ctx.textAlign = align || 'left'; ctx.font = font; ctx.fillText(t, x, y); }
    function line(x1, y1, x2, y2, col, w, dash) { ctx.strokeStyle = col; ctx.lineWidth = w || 1; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      var F12 = '12px ' + T.fontBody, F11 = '11px ' + T.fontBody, M11 = '11px ' + T.fontMono;
      ctx.clearRect(0, 0, W, H);
      var L = 44, colW = narrow ? W - L - 14 : W * 0.68 - L - 10;
      var A = narrow ? { y: 18, h: H * 0.24 } : { y: 18, h: H * 0.32 };
      var Cp = narrow ? { y: A.y + A.h + 30, h: H * 0.40 } : { y: A.y + A.h + 30, h: H - A.y - A.h - 56 };
      var Bp = narrow ? { x: L, y: Cp.y + Cp.h + 40, w: colW, h: H - (Cp.y + Cp.h + 40) - 30 } : { x: W * 0.68 + 30, y: 18, w: W * 0.32 - 44, h: H * 0.5 };
      var X = function (x) { return L + x * colW; };
      // 1) |Ψ|² 와 Re Ψ
      var R = new Float64Array(NX), I = new Float64Array(NX);
      field(st.t, R, I);
      var ymax = dmax * 1.08, yA = A.y + A.h * 0.62;    // 0 선을 조금 아래에 두고 Re Ψ 가 위아래로 움직이게
      var sR = (A.h * 0.36) / Math.sqrt(dmax), sD = (A.h * 0.6) / ymax;
      ctx.fillStyle = T.figLine; ctx.globalAlpha = 0.45; ctx.beginPath(); ctx.moveTo(X(0), yA);
      for (var i = 0; i < NX; i++) ctx.lineTo(X((i + 0.5) / NX), yA - (R[i] * R[i] + I[i] * I[i]) * sD);
      ctx.lineTo(X(1), yA); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.6; ctx.beginPath();
      for (i = 0; i < NX; i++) { var yy = yA - R[i] * sR; if (i) ctx.lineTo(X((i + 0.5) / NX), yy); else ctx.moveTo(X((i + 0.5) / NX), yy); }
      ctx.stroke();
      line(X(0), yA, X(1), yA, T.figMuted, 1);
      line(X(0), A.y, X(0), A.y + A.h, T.figInk, 2.4); line(X(1), A.y, X(1), A.y + A.h, T.figInk, 2.4);
      text('|Ψ|²', X(0) + 6, A.y + 10, T.figMuted, 'left', 'bold 12px ' + T.fontBody);
      text('Re Ψ', X(0) + 40, A.y + 10, T.figBlue, 'left', 'bold 12px ' + T.fontBody);
      text('t = ' + st.t.toFixed(3) + ' T_rev' + (st.twist ? '  (준위 비틀림)' : ''), X(1) - 4, A.y + 10, T.figInk, 'right', F12);
      // 2) 융단
      if (!img || imgTheme !== T.figPaper + T.figViolet) buildImage(T);
      var rows = Math.max(1, Math.round(st.t * (NT - 1)) + 1);
      ctx.fillStyle = T.figPanel; ctx.fillRect(X(0), Cp.y, colW, Cp.h);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, 0, 0, NX, rows, X(0), Cp.y, colW, Cp.h * rows / NT);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(X(0), Cp.y, colW, Cp.h);
      var Yt = function (t) { return Cp.y + t * Cp.h; };
      [0.25, 0.5, 0.75].forEach(function (t) { line(X(0), Yt(t), X(1) + 6, Yt(t), T.figAmber, 1, [4, 4]); });
      line(X(0) - 4, Yt(st.t), X(1) + 4, Yt(st.t), T.figRed, 1.6);
      ctx.font = M11; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      [0, 0.25, 0.5, 0.75, 1].forEach(function (t) { ctx.fillText(String(t), X(0) - 5, Yt(t) + 4); });
      ctx.textAlign = 'center';
      [0, 0.25, 0.5, 0.75, 1].forEach(function (x) { ctx.fillText(x === 0 ? '0' : x === 1 ? 'a' : x === 0.5 ? 'a/2' : x === 0.25 ? 'a/4' : '3a/4', X(x), Cp.y + Cp.h + 14); });
      text('t/T_rev ↓', X(0) - 4, Cp.y - 6, T.figInk, 'right', F11);
      text('양자 융단: 지나온 시간의 |Ψ(x,t)|²', X(0), Cp.y - 6, T.figInk, 'left', F12);
      // 3) |c_n|² 막대
      var pm = 0; for (var n = 1; n <= NN; n++) pm = Math.max(pm, P[n]);
      var bw = Bp.w / NN;
      line(Bp.x, Bp.y + Bp.h, Bp.x + Bp.w, Bp.y + Bp.h, T.figInk, 1.1);
      ctx.fillStyle = T.figTeal;
      for (n = 1; n <= NN; n++) { var hh = P[n] / pm * (Bp.h - 16); ctx.fillRect(Bp.x + (n - 1) * bw, Bp.y + Bp.h - hh, Math.max(bw - 0.4, 0.8), hh); }
      ctx.font = M11; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [1, 40, 80, 120].forEach(function (k) { ctx.fillText(String(k), Bp.x + (k - 0.5) * bw, Bp.y + Bp.h + 13); });
      text('|c_n|² (최댓값 ' + pm.toFixed(3) + ')', Bp.x, Bp.y + 6, T.figTeal, 'left', F12);
      text('n', Bp.x + Bp.w, Bp.y + Bp.h + 26, T.figInk, 'right', 'italic 12px ' + T.fontBody);
      if (!narrow) {
        var ty = Bp.y + Bp.h + 50;
        ['주황 점선: t = T_rev/4, /2, 3/4', '빨간 선: 지금 시각',
          st.twist ? 'E_n ∝ n²(1 + εn), ε = 5×10⁻⁴' : 'E_n ∝ n² (정확한 정수비)'].forEach(function (s, k) { text(s, Bp.x, ty + 18 * k, k === 2 ? T.figInk : T.figMuted, 'left', F11); });
      }
      // 읽기 값
      var ore = 0, oim = 0;
      for (n = 1; n <= NN; n++) { var p = phase(n, st.t); ore += P[n] * Math.cos(p); oim -= P[n] * Math.sin(p); }
      rT.set(st.t.toFixed(3));
      rO.set(((ore * ore + oim * oim) / (sumP * sumP)).toFixed(3));
      rC.set(st.n0 > 0 ? 'T_rev/2n₀ = ' + (1 / (2 * st.n0)).toFixed(4) + ' T_rev' : 'n₀ = 0 (멈춘 묶음)');
      rS.set(sumP.toFixed(4) + ' (n = 1~' + NN + ')');
    }
    api.onResize(draw);
    coefs(); buildCarpet(); draw();
  },
});
