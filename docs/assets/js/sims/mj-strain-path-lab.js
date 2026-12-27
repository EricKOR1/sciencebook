/* 구조지질학 1: 변형 경로 실험실. F = F₂F₁, B = FFᵀ 의 고유값 = 주신장비의 제곱 */
Sims.register('mj-strain-path-lab', {
  title: '변형 경로 실험실 — 줄었다가 늘어나는 암맥',
  caption: '경로를 고르고 진행 정도를 움직이거나 재생해 보자. 단순 전단에서 처음 각 135° 인 암맥은 줄었다가, 전단이 더 커지면 다시 늘어난다. 두 변형을 잇는 순서를 바꾸면 같은 S 와 γ 라도 도착한 타원이 다르다. 각은 가로 전단 방향에서 반시계로 재고, 단순 전단은 위쪽이 오른쪽으로 가는 오른쪽 어긋남(γ > 0)이다. 넓이가 변하지 않는 고른 변형이며, 두 경로를 이을 때는 앞 절반에 먼저 일어난 변형, 뒤 절반에 나중 변형을 진행시킨다. 암맥은 둘레와 함께 수동적으로 움직인다고 본다.',
  init: function (api) {
    var st = { S: 1.5, g: 1, p: 100, al: 135, mode: 1 };
    var names = ['순수 전단만', '단순 전단만', '순수 뒤 단순', '단순 뒤 순수'];
    var cv = api.canvas({ aspect: function (w) { return w < 620 ? 1.75 : 0.5; }, label: '변형하는 원과 정사각형, 암맥의 신장비 그래프' });
    var ctx = cv.ctx, T;
    var rE = api.readout('축비 R, 장축의 각 '), rV = api.readout('암맥의 신장비 S, 지금의 방향 '), rH = api.readout('암맥의 이력 ');
    function fm(v, d) { var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? '−' : '') + s; }
    var g = api.group(), btn = names.map(function (n, i) {
      return api.button(n, function () { st.mode = i; btn.forEach(function (b, j) { b.setAttribute('aria-pressed', i === j ? 'true' : 'false'); }); draw(); }, { toggle: true, pressed: i === st.mode, parent: g });
    });
    api.slider({ id: 'mj-strain-path-lab-s', label: '순수 전단 신장비', min: 1, max: 3, step: 0.05, value: st.S, format: function (v) { return fm(v, 2); }, onInput: function (v) { st.S = v; draw(); } });
    api.slider({ id: 'mj-strain-path-lab-g', label: '단순 전단 γ', min: 0, max: 4, step: 0.05, value: st.g, format: function (v) { return fm(v, 2); }, onInput: function (v) { st.g = v; draw(); } });
    api.slider({ id: 'mj-strain-path-lab-al', label: '암맥의 처음 각 α', min: 0, max: 180, step: 1, value: st.al, format: function (v) { return v + '°'; }, onInput: function (v) { st.al = v; draw(); } });
    var sp = api.slider({ id: 'mj-strain-path-lab-p', label: '진행 정도', min: 0, max: 100, step: 0.5, value: st.p, format: function (v) { return fm(v, 0) + ' %'; }, onInput: function (v) { st.p = v; draw(); } });
    var loop = api.loop(function (dt) { if (!(dt > 0)) return; var v = Math.min(100, st.p + dt * 22); sp.set(v); if (v >= 100) loop.pause(); });
    loop.pause();
    api.button('처음부터 재생', function () { if (api.reduced) { sp.set(st.p >= 100 ? 0 : Math.min(100, st.p + 10)); return; } sp.set(0); loop.play(); }, { primary: true });

    function mul(A, B) { return [A[0] * B[0] + A[1] * B[2], A[0] * B[1] + A[1] * B[3], A[2] * B[0] + A[3] * B[2], A[2] * B[1] + A[3] * B[3]]; }
    function F(p) {   // p: 0~1. [xx, xy, yx, yy]
      var a = p, b = p;
      if (st.mode === 2) { a = Math.min(1, 2 * p); b = Math.max(0, 2 * p - 1); }
      if (st.mode === 3) { b = Math.min(1, 2 * p); a = Math.max(0, 2 * p - 1); }
      var s = Math.pow(st.S, a), P = [s, 0, 0, 1 / s], G = [1, st.g * b, 0, 1];
      return st.mode === 0 ? P : st.mode === 1 ? G : st.mode === 2 ? mul(G, P) : mul(P, G);   // 나중 것이 왼쪽
    }
    function ellipse(f) {
      var a = f[0] * f[0] + f[1] * f[1], c = f[0] * f[2] + f[1] * f[3], b = f[2] * f[2] + f[3] * f[3], m = (a + b) / 2, h = Math.hypot((a - b) / 2, c);
      return { S1: Math.sqrt(m + h), S3: Math.sqrt(Math.max(1e-12, m - h)), ang: 0.5 * Math.atan2(2 * c, a - b), iso: h < 1e-6 };
    }
    function vein(p) { var f = F(p), t = st.al * Math.PI / 180, x = Math.cos(t), y = Math.sin(t); return [f[0] * x + f[1] * y, f[2] * x + f[3] * y]; }
    function len(p) { var v = vein(p); return Math.hypot(v[0], v[1]); }
    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.fillText(s, x, y); }
    function ln(P, col, w, dash, close, fill) { ctx.setLineDash(dash || []); ctx.beginPath(); P.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); if (close) ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (col) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.stroke(); } ctx.setLineDash([]); }

    function history(p) {   // 늘고 준 토막을 차례대로 모은다(순서를 이은 경로에서는 셋 이상일 수 있다)
      var N = 400, R = [], last = 1, big = 0, now = len(p), i, s, d;
      for (i = 1; i <= N; i++) {
        s = len(p * i / N); if (Math.abs(s - last) < 1e-9) continue; d = s > last ? 1 : -1;
        if (R.length && R[R.length - 1].d === d) R[R.length - 1].b = s; else R.push({ d: d, a: last, b: s });
        last = s;
      }
      R.forEach(function (q) { big = Math.max(big, Math.abs(q.b - q.a)); });
      if (big < 1e-6) return '길이가 변하지 않음';
      var Q = []; R.forEach(function (q) { if (Math.abs(q.b - q.a) < 0.005 * big) return; if (!Q.length || Q[Q.length - 1] !== q.d) Q.push(q.d); });
      if (Q.length === 1) return Q[0] > 0 ? '줄곧 늘어남' : '줄곧 줄어듦';
      var cmp = Math.abs(now - 1) < 0.005 ? '처음과 같은 길이' : now > 1 ? '지금은 처음보다 길다' : '지금은 처음보다 짧다';
      return Q.map(function (q, k) { return k === Q.length - 1 ? (q > 0 ? '늘어남' : '줄어듦') : q > 0 ? '늘었다가' : '줄었다가'; }).join(' ') + ' — ' + cmp;
    }

    function draw() {
      if (!cv.w) return;
      T = api.tokens(); var w = cv.w, h = cv.h, nar = w < 620, p = st.p / 100, f = F(p), E = ellipse(f), i;
      ctx.clearRect(0, 0, w, h);
      var A = nar ? { x: 0, y: 0, w: w, h: h * 0.52 } : { x: 0, y: 0, w: w * 0.56, h: h }, B = nar ? { x: 0, y: h * 0.52, w: w, h: h * 0.48 } : { x: w * 0.56, y: 0, w: w * 0.44, h: h };
      [A, B].forEach(function (q) { ctx.fillStyle = T.figPaper; ctx.fillRect(q.x + 4, q.y + 4, q.w - 8, q.h - 8); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(q.x + 4, q.y + 4, q.w - 8, q.h - 8); });
      // ── 변형하는 모습. 배율은 경로 전체가 들어가게 한 번에 정한다
      var mx = 1.45, my = 1.45; for (i = 0; i <= 20; i++) { var ff = F(i / 20); mx = Math.max(mx, Math.abs(ff[0]) + Math.abs(ff[1])); my = Math.max(my, Math.abs(ff[2]) + Math.abs(ff[3])); }
      var k = Math.min((A.w / 2 - 18) / mx, (A.h / 2 - 62) / my), cx = A.x + A.w / 2, cy = A.y + A.h / 2 + 2;
      function S(q) { return [cx + q[0] * k, cy - q[1] * k]; }
      function map(q) { return S([f[0] * q[0] + f[1] * q[1], f[2] * q[0] + f[3] * q[1]]); }
      txt(names[st.mode] + ', 진행 ' + fm(st.p, 0) + ' %', A.x + 14, A.y + 24, T.figInk, 'left', true, 14);
      ln([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(map), T.figInk, 1.6, null, true, T.figSoftBlue);
      var C = [], D = []; for (i = 0; i < 100; i++) { var t = i / 100 * 2 * Math.PI, u = [Math.cos(t), Math.sin(t)]; C.push(S(u)); D.push(map(u)); }
      ln(D, T.figAccent, 2.4, null, true, T.figPanel); ln(C, T.figMuted, 1.4, [5, 4], true);
      ln([S([-mx, 0]), S([mx, 0])], T.figLine, 1);
      if (!E.iso) { var c = Math.cos(E.ang), s = Math.sin(E.ang); ln([S([-E.S1 * c, -E.S1 * s]), S([E.S1 * c, E.S1 * s])], T.figRed, 2); ln([S([E.S3 * s, -E.S3 * c]), S([-E.S3 * s, E.S3 * c])], T.figViolet, 2); }
      var v = vein(p), z = [Math.cos(st.al * Math.PI / 180), Math.sin(st.al * Math.PI / 180)];
      ln([S([-z[0], -z[1]]), S(z)], T.figInk, 1.6, [2, 4]); ln([S([-v[0], -v[1]]), S(v)], T.figGreen, 5);
      if (st.mode !== 0 && st.g > 0) [1, -1].forEach(function (d) {
        var y = d > 0 ? A.y + 40 : A.y + A.h - 40, a = Math.min(60, A.w * 0.16); ln([[cx - d * a, y], [cx + d * a, y], [cx + d * (a - 13), y - d * 7]], T.figInk, 2.4); });
      txt(st.mode === 0 ? '가로로 늘고 세로로 준다' : '반쪽 화살표: 위쪽이 오른쪽으로 (오른쪽 어긋남)', cx, A.y + A.h - 14, T.figMuted, 'center', false, 12);
      // ── 신장비 그래프
      txt('암맥의 신장비 S', B.x + 14, B.y + 24, T.figInk, 'left', true, 14);
      var N = 200, L = [], top = 1.2, mn = 0; for (i = 0; i <= N; i++) { L.push(len(i / N)); top = Math.max(top, L[i]); if (L[i] < L[mn] - 1e-9) mn = i; }
      var step = top > 6 ? 2 : top > 3 ? 1 : 0.5; top = Math.ceil((top + 0.05) / step) * step;
      var gx = B.x + 44, gw = B.w - 64, gy = B.y + B.h - (nar ? 88 : 100), gh = gy - B.y - 40;
      function G(q, y) { return [gx + q * gw, gy - y / top * gh]; }
      for (var y = 0; y <= top + 1e-9; y += step) { ln([G(0, y), G(1, y)], T.figLine, 0.6); txt(step < 1 ? y.toFixed(1) : String(y), gx - 6, G(0, y)[1] + 4, T.figMuted, 'right', false, 11.5); }
      [0, 50, 100].forEach(function (q) { txt(q + ' %', G(q / 100, 0)[0] + (q === 100 ? 10 : 0), gy + 16, T.figMuted, q === 100 ? 'right' : 'center', false, 11.5); });
      ln([G(0, top), G(0, 0), G(1, 0)], T.figInk, 1.3); ln([G(0, 1), G(1, 1)], T.figInk, 1.5, [6, 4]); 
      var best = null, bd = -1, lw = 56 / gw;   // 곡선에서 가장 먼 자리에 이름표를 놓는다
      for (var a0 = 0; a0 <= 1 - lw; a0 += 0.05) [-1, 1].forEach(function (up) {
        var c0 = G(0, 1)[1] + (up < 0 ? -10 : 11), dm = 1e9; for (var j = Math.floor(a0 * N); j <= Math.min(N, (a0 + lw) * N); j++) dm = Math.min(dm, Math.abs(G(0, L[j])[1] - c0)); if (dm > bd) { bd = dm; best = [a0, up]; } });
      txt('처음 길이', G(best[0], 1)[0], G(0, 1)[1] + (best[1] < 0 ? -6 : 15), T.figMuted, 'left', false, 11.5);
      ln(L.map(function (q, i) { return G(i / N, q); }), T.figGreen, 2.6);
      if (mn > 0 && L[mn] < 0.999) { var m = G(mn / N, L[mn]); ctx.beginPath(); ctx.arc(m[0], m[1], 5, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2; ctx.stroke(); txt('최소 ' + fm(L[mn], 3), Math.min(m[0], G(1, 0)[0] - 28), m[1] + 19, T.figInk, 'center', false, 12); }
      var pt = G(p, len(p)); ctx.beginPath(); ctx.arc(pt[0], pt[1], 5.5, 0, 7); ctx.fillStyle = T.figRed; ctx.fill();
      txt('진행 정도', gx + gw / 2, gy + 32, T.figMuted, 'center', false, 12);
      var dA = E.iso ? null : E.ang * 180 / Math.PI, dv = Math.atan2(v[1], v[0]) * 180 / Math.PI; if (dv < -1e-9) dv += 180;
      var y1 = B.y + B.h - (nar ? 34 : 42), hs = history(p);
      txt('타원: R = ' + fm(E.S1 / E.S3, 2) + (dA == null ? ' (원)' : ', 장축 ' + fm(dA, 1) + '°'), B.x + 14, y1, T.figInk, 'left', true, 13);
      var hc = hs; ctx.font = '12.5px ' + T.fontBody; if (ctx.measureText('암맥: ' + hc).width > B.w - 26) hc = hc.split(' — ')[0];   // 좁으면 짧게(전체는 아래 읽을 값에)
      txt('암맥: ' + hc, B.x + 14, y1 + 20, T.figInk, 'left', false, 12.5);
      rE.set(fm(E.S1 / E.S3, 2) + (dA == null ? ', 원이라 정해지지 않음' : ', ' + fm(dA, 1) + '°')); rV.set(fm(len(p), 3) + ', ' + fm(dv, 1) + '°'); rH.set(hs);
    }
    api.onResize(draw); draw();
  },
});
