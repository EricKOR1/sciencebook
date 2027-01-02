/* 지구물리학 5 ⑬: 6×6(또는 2×2) 칸의 속도 이상을 곧은 파선의 주시 잔차로 되찾는다(감쇠 최소 제곱) */
Sims.register('mj-block-tomography', {
  title: '작은 단층 촬영 — 파선의 방향이 그림을 정한다',
  caption: '왼쪽 「참 모형」의 칸을 누르면 이상이 0, +4, −4 % 로 바뀐다. 가운데에서 어느 방향의 파선을 쓸지 고르면, 오른쪽에 그 잔차만으로 되찾은 모형이 나온다. 「한 칸만」을 고르고 세로 줄만 켠 뒤 다른 방향을 하나씩 더해 보자. 「네 칸」은 예제 12 와 같은 배치이다. '
    + '잔차를 잘 맞추는 것과 참 모형을 되찾는 것이 다른 일임을 두 읽을거리로 견준다. 파선은 곧은 선이고(휨과 파장은 무시), 대각선은 두 칸 이상을 모서리에서 모서리로 지나는 것만 쓴다. 감쇠 0 은 자료를 맞추는 답 가운데 이상의 제곱합이 가장 작은 것이다.',
  init: function (api) {
    var ID = 'mj-block-tomography', N = 6, m = [], on = { h: false, v: true, d: false, u: false }, gap = false, lam = 0, sig = 0, noise = [], G = [], d = [], rec = [], cells = null, lock = false;
    var S1 = 200 / 8 / 100, S2 = S1 * Math.SQRT2;   // 칸 하나를 지나는 시간의 1 %(s)
    function zero(n) { var a = []; for (var i = 0; i < n * n; i++) a.push(0); return a; }
    function rays() {
      var o = [], i, j, c; function idx(x, y) { return y * N + x; }
      if (on.h) for (j = 0; j < N; j++) { c = []; for (i = 0; i < N; i++) c.push(idx(i, j)); o.push({ c: c, s: S1, a: [0, j + 0.5], b: [N, j + 0.5], k: 'h' }); }
      if (on.v) for (i = 0; i < N; i++) { c = []; for (j = 0; j < N; j++) c.push(idx(i, j)); o.push({ c: c, s: S1, a: [i + 0.5, 0], b: [i + 0.5, N], k: 'v' }); }
      for (var q = -(N - 2); q <= N - 2; q++) {   // 두 칸 이상을 지나는 대각선
        var x0 = Math.max(0, q), y0 = Math.max(0, -q), L = N - Math.abs(q);
        if (on.d) { c = []; for (i = 0; i < L; i++) c.push(idx(x0 + i, y0 + i)); o.push({ c: c, s: S2, a: [x0, y0], b: [x0 + L, y0 + L], k: 'd' }); }
        if (on.u) { c = []; for (i = 0; i < L; i++) c.push(idx(x0 + i, N - 1 - y0 - i)); o.push({ c: c, s: S2, a: [x0, N - y0], b: [x0 + L, N - y0 - L], k: 'u' }); }
      }
      if (gap && N === 6) o = o.filter(function (r) { return !r.c.some(function (k) { return k % N >= 4 && Math.floor(k / N) >= 4; }); });
      return o;
    }
    function gauss(A, b) { var n = b.length, i, j, k; for (i = 0; i < n; i++) { var p = i; for (j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j; k = A[i]; A[i] = A[p]; A[p] = k; k = b[i]; b[i] = b[p]; b[p] = k; for (j = i + 1; j < n; j++) { var f = A[j][i] / A[i][i]; if (!f) continue; for (k = i; k < n; k++) A[j][k] -= f * A[i][k]; b[j] -= f * b[i]; } } for (i = n - 1; i >= 0; i--) { for (j = i + 1; j < n; j++) b[i] -= A[i][j] * b[j]; b[i] /= A[i][i]; } return b; }
    function solve() {   // m = Gᵀ(GGᵀ + λ²I)⁻¹ d,  G 의 원소 = −L/V (s/%)
      G = rays(); var n = G.length, i, j;
      d = G.map(function (r, k) { return -r.s * r.c.reduce(function (s, c) { return s + m[c]; }, 0) + sig * noise[k]; });
      rec = zero(N); if (!n) return;
      var A = []; for (i = 0; i < n; i++) { A.push([]); for (j = 0; j < n; j++) A[i].push(G[i].s * G[j].s * G[i].c.filter(function (c) { return G[j].c.indexOf(c) >= 0; }).length + (i === j ? lam * lam + 1e-9 : 0)); }
      var y = gauss(A, d.slice()); G.forEach(function (r, k) { r.c.forEach(function (c) { rec[c] -= r.s * y[k]; }); });
    }
    function draw0() { noise = []; for (var i = 0; i < 60; i++) { var a = Math.random() || 0.5, b = Math.random(); noise.push(Math.sqrt(-2 * Math.log(a)) * Math.cos(6.2832 * b)); } }
    /* ── 화면 ── */
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 3.27 : 0.4; }, label: '세 칸: 참 모형, 쓴 파선, 되찾은 모형. 칸마다 이상(%)을 수로 적었다.' }), ctx = cv.ctx, B = [];
    var rN = api.readout('쓴 파선 '), rF = api.readout('자료와의 어긋남(제곱 평균의 제곱근) '), rM = api.readout('참 모형과의 차이(제곱 평균의 제곱근) ');
    var g0 = api.group();
    function preset(n, f, o) { N = n; m = zero(n); f(); on = o || on; if (N === 2) gap = false; sync(); draw(); }
    api.button('한 칸만', function () { preset(6, function () { m[2 * 6 + 2] = 4; }); }, { parent: g0 });
    api.button('바둑판', function () { preset(6, function () { for (var i = 0; i < 36; i++) m[i] = (i % 6 + Math.floor(i / 6)) % 2 ? -4 : 4; }); }, { parent: g0 });
    api.button('기둥', function () { preset(6, function () { for (var j = 0; j < 6; j++) m[j * 6 + 3] = -4; }); }, { parent: g0 });
    api.button('네 칸(예제 12)', function () { lam = 0; sig = 0; preset(2, function () { m[0] = 4; }, { h: true, v: true, d: false, u: false }); }, { parent: g0 });
    api.button('모두 0 으로', function () { m = zero(N); draw(); }, { parent: g0 });
    var g1 = api.group(), tb = {};
    [['h', '가로 줄'], ['v', '세로 줄'], ['d', '대각선 ↘'], ['u', '대각선 ↗']].forEach(function (a) { tb[a[0]] = api.button(a[1], function () { on[a[0]] = !on[a[0]]; sync(); draw(); }, { toggle: true, pressed: on[a[0]], parent: g1 }); });
    var bG = api.button('오른쪽 아래 구석은 비우기', function () { gap = !gap; sync(); draw(); }, { toggle: true, pressed: false, parent: g1 });
    var sL = api.slider({ id: ID + '-lam', label: '감쇠의 세기', min: 0, max: 1.5, step: 0.01, value: 0, format: function (v) { return v ? v.toFixed(2) + ' s/%' : '0'; }, onInput: function (v) { if (lock) return; lam = v; draw(); } });
    var sN = api.slider({ id: ID + '-sig', label: '잔차의 잡음(표준 편차)', min: 0, max: 0.3, step: 0.01, value: 0, format: function (v) { return v.toFixed(2) + ' s'; }, onInput: function (v) { if (lock) return; sig = v; draw(); } });
    api.button('잡음 다시 뽑기', function () { draw0(); draw(); });
    function sync() { lock = true; Object.keys(tb).forEach(function (k) { tb[k].setAttribute('aria-pressed', on[k] ? 'true' : 'false'); }); bG.setAttribute('aria-pressed', gap ? 'true' : 'false'); bG.disabled = N === 2; sL.set(lam); sN.set(sig); lock = false; }
    function num(v, n) { var s = v.toFixed(n); if (+s === 0) return (0).toFixed(n); return (v > 0 ? '+' : '−') + s.replace('-', ''); }
    function draw() {
      solve(); var T = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, L = sm ? Math.min(w - 40, (h - 180) / 3) : (w - 76) / 3, i, j;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle';
      function lab(s, x, y, al, c, b, z) { ctx.font = (b ? 'bold ' : '') + (z || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.fillStyle = c || T.figInk; ctx.fillText(s, x, y); }
      B = [0, 1, 2].map(function (q) { return sm ? { x: (w - L) / 2, y: 26 + q * (L + 60) } : { x: 12 + q * (L + 26), y: 28 }; });
      var c = L / N, names = ['참 모형 (칸을 눌러 바꾼다)', '쓴 파선', '되찾은 모형']; if (!sm && L < 230) names[0] = '참 모형(누르기)';
      names.forEach(function (t, q) { lab(t, B[q].x, B[q].y - 14, 'left', null, true, 13); ctx.fillStyle = T.figPanel; ctx.fillRect(B[q].x, B[q].y, L, L); });
      function field(b, f, dg) {
        for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
          var v = f[j * N + i], x = b.x + i * c, y = b.y + j * c, a = Math.min(1, Math.abs(v) / 4);
          if (a > 0.02) { ctx.globalAlpha = 0.12 + 0.55 * a; ctx.fillStyle = v > 0 ? T.figBlue : T.figRed; ctx.fillRect(x, y, c, c); ctx.globalAlpha = 1; }
          if (Math.abs(v) >= 0.05) lab(num(v, dg), x + c / 2, y + c / 2, 'center', null, Math.abs(v) > 1.95, N === 2 ? 18 : Math.max(11, Math.min(14, c * 0.34))); else lab('0', x + c / 2, y + c / 2, 'center', T.figMuted, false, N === 2 ? 18 : 11);
        }
      }
      field(B[0], m, 0); field(B[2], rec, 1);
      B.forEach(function (b) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; for (i = 0; i <= N; i++) { ctx.beginPath(); ctx.moveTo(b.x + i * c, b.y); ctx.lineTo(b.x + i * c, b.y + L); ctx.moveTo(b.x, b.y + i * c); ctx.lineTo(b.x + L, b.y + i * c); ctx.stroke(); } ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.strokeRect(b.x, b.y, L, L); });
      var col = { h: T.figBlue, v: T.figGreen, d: T.figRed, u: T.figViolet }, dash = { h: [], v: [], d: [6, 4], u: [2, 3] };
      G.forEach(function (r) { ctx.strokeStyle = col[r.k]; ctx.lineWidth = 2; ctx.setLineDash(dash[r.k]); ctx.beginPath(); ctx.moveTo(B[1].x + r.a[0] * c, B[1].y + r.a[1] * c); ctx.lineTo(B[1].x + r.b[0] * c, B[1].y + r.b[1] * c); ctx.stroke(); ctx.setLineDash([]); });
      if (N === 2) ['가', '나', '다', '라'].forEach(function (t, q) { [0, 2].forEach(function (z) { lab(t, B[z].x + (q % 2) * c + 8, B[z].y + Math.floor(q / 2) * c + 14, 'left', T.figMuted, true, 13); }); });
      if (!G.length) lab('파선이 하나도 없다', B[1].x + L / 2, B[1].y + L / 2, 'center', T.figRed, true, 13);
      lab('수: 표준 속도와의 차(%). +는 빠름, −는 느림', B[0].x, B[0].y + L + 15, 'left', T.figMuted, false, sm || L > 240 ? 12 : 11);
      if (sm) { lab('칸 하나 200 km, 표준 속도 8.0 km/s', B[1].x, B[1].y + L + 15, 'left', T.figMuted); lab('위 파선의 잔차만으로 셈한 값(%)', B[2].x, B[2].y + L + 15, 'left', T.figMuted); }
      else { lab('칸 하나 200 km, 표준 속도 8.0 km/s', B[2].x, B[2].y + L + 15, 'left', T.figMuted); }
      var e = 0, f = 0; G.forEach(function (r, k) { var y = -r.s * r.c.reduce(function (s, q) { return s + rec[q]; }, 0); e += (y - d[k]) * (y - d[k]); }); rec.forEach(function (v, k) { f += (v - m[k]) * (v - m[k]); });
      rN.set(G.length + '개 / 모르는 값 ' + N * N + '개'); rF.set(G.length ? Math.sqrt(e / G.length).toFixed(3) + ' s' : '–'); rM.set(Math.sqrt(f / rec.length).toFixed(2) + ' %');
    }
    cv.canvas.style.cursor = 'pointer';
    cv.canvas.addEventListener('click', function (e) { var q = cv.canvas.getBoundingClientRect(), sm = cv.w < 560, L = sm ? Math.min(cv.w - 40, (cv.h - 180) / 3) : (cv.w - 76) / 3, i = Math.floor((e.clientX - q.left - B[0].x) / L * N), j = Math.floor((e.clientY - q.top - B[0].y) / L * N); if (i < 0 || j < 0 || i >= N || j >= N) return; var k = j * N + i; m[k] = m[k] === 0 ? 4 : m[k] === 4 ? -4 : 0; draw(); });
    draw0(); m = zero(6); m[14] = 4; sync(); draw(); api.onResize(draw); api.onTheme(draw);
  }
});
