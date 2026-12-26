/* 생태학 5 ④⑤⑥ 기능 반응·총반응 실험대: 홀링 Ⅰ·Ⅱ·Ⅲ형의 f(N), 1개체당 포식압 f(N)/N,
   그리고 수 반응을 곱한 피식자 1마리당 사망률 f(N)P(N)/N 을 같은 가로축 위에 나란히 그려,
   '조절하는가'는 기능 반응만으로 답할 수 없고 수 반응의 모양이 갈라 놓는다는 것을 보인다. */
Sims.register('mj-functional-total-response', {
  title: '기능 반응과 총반응 — 포식은 언제 피식자를 조절하는가',
  caption: '기능 반응의 유형과 탐색률 a, 처리 시간 h 를 바꾸어 보고(Ⅲ형은 a 대신 N0 를 쓴다), 수 반응을 ‘포화형’과 ‘선형’ 사이에서 ' +
    '바꾸어 보자. 왼쪽은 포식자 1마리의 포식률, 가운데는 피식자 1개체당 포식압, 오른쪽은 수 반응까지 곱한 피식자 1마리당 ' +
    '사망률이다. 조절 여부는 오른쪽 곡선이 밀도와 함께 오르는지로만 판정하며, 같은 Ⅱ형 기능 반응이라도 수 반응이 포화하면 ' +
    '사망률이 곧 내려가고 밀도에 비례해 끝없이 늘어나면 계속 올라가 판정이 뒤집힌다. Ⅲ형에서는 가운데 칸의 N0 왼쪽 구간만 ' +
    '포식이 안정화하는 구간으로 음영을 넣었다. Ⅰ형은 포화 밀도 1/(ah) 까지 직선이고 그 뒤로는 1/h 로 수평이라고 두었다.',
  init: function (api) {
    var TYPES = ['Ⅰ형', 'Ⅱ형', 'Ⅲ형'];
    var DEF = { ty: 1, a: 1.0, h: 0.50, N0: 5.0, sat: true, c: 0.50, k: 5.0, cl: 0.040, Nmax: 50 };
    var par = { ty: DEF.ty, a: DEF.a, h: DEF.h, N0: DEF.N0, sat: DEF.sat,
      c: DEF.c, k: DEF.k, cl: DEF.cl, Nmax: DEF.Nmax };

    var cv = api.canvas({
      aspect: function (w) { return w < 560 ? 2.05 : 0.42; },
      label: '먹이 밀도에 대한 세 곡선: 포식자 1마리의 포식률, 1개체당 포식압, 피식자 1마리당 사망률',
    });
    var ctx = cv.ctx;
    var rF = api.readout('최대·반포화 ');
    var rV = api.readout('판정 ');
    var rP = api.readout('봉우리 ');

    function f2(v) { return v.toFixed(2); }
    function f3(v) { return v.toFixed(3); }

    /* ── 모형 ──────────────────────────────── */
    function fN(N) {
      if (par.ty === 0) return Math.min(par.a * N, 1 / par.h);
      if (par.ty === 1) return par.a * N / (1 + par.a * par.h * N);
      return (1 / par.h) * N * N / (N * N + par.N0 * par.N0);
    }
    function pN(N) {
      return par.sat ? par.c * N / (par.k + N) : par.cl * N;
    }
    function mort(N) { return N > 0 ? fN(N) * pN(N) / N : 0; }

    /* ── 조작부 ────────────────────────────── */
    var gT = api.group();
    var bT = TYPES.map(function (nm, i) {
      return api.button(nm, function () { par.ty = i; syncUI(); draw(); },
        { toggle: true, pressed: i === DEF.ty, parent: gT });
    });
    var sA = api.slider({ id: 'mj-functional-total-response-a', label: '탐색률 a', min: 0.1, max: 2, step: 0.05,
      value: DEF.a, format: function (v) { return f2(v) + ' ha/일'; },
      onInput: function (v) { par.a = v; draw(); } });
    var sH = api.slider({ id: 'mj-functional-total-response-h', label: '처리 시간 h', min: 0.05, max: 1, step: 0.05,
      value: DEF.h, format: function (v) { return f2(v) + ' 일/마리'; },
      onInput: function (v) { par.h = v; draw(); } });
    var sN0 = api.slider({ id: 'mj-functional-total-response-n0', label: 'Ⅲ형의 N0', min: 1, max: 10, step: 0.5,
      value: DEF.N0, format: function (v) { return f2(v) + ' 마리/ha'; },
      onInput: function (v) { par.N0 = v; draw(); } });

    var gN = api.group();
    var bSat = api.button('포화형 수 반응', function () { par.sat = true; syncUI(); draw(); },
      { toggle: true, pressed: true, parent: gN });
    var bLin = api.button('선형 수 반응', function () { par.sat = false; syncUI(); draw(); },
      { toggle: true, pressed: false, parent: gN });

    var sC = api.slider({ id: 'mj-functional-total-response-c', label: '포화형의 c', min: 0.1, max: 1.5, step: 0.05,
      value: DEF.c, format: function (v) { return f2(v) + ' 마리/ha'; },
      onInput: function (v) { par.c = v; draw(); } });
    var sK = api.slider({ id: 'mj-functional-total-response-k', label: '포화형의 k', min: 1, max: 20, step: 0.5,
      value: DEF.k, format: function (v) { return f2(v) + ' 마리/ha'; },
      onInput: function (v) { par.k = v; draw(); } });
    var sCL = api.slider({ id: 'mj-functional-total-response-cl', label: '선형의 c', min: 0.005, max: 0.2, step: 0.005,
      value: DEF.cl, format: function (v) { return f3(v); },
      onInput: function (v) { par.cl = v; draw(); } });
    var sX = api.slider({ id: 'mj-functional-total-response-x', label: '가로축 끝', min: 10, max: 100, step: 5,
      value: DEF.Nmax, format: function (v) { return v + ' 마리/ha'; },
      onInput: function (v) { par.Nmax = v; draw(); } });

    api.button('기본값', function () {
      par.ty = DEF.ty; par.a = DEF.a; par.h = DEF.h; par.N0 = DEF.N0;
      par.sat = DEF.sat; par.c = DEF.c; par.k = DEF.k; par.cl = DEF.cl; par.Nmax = DEF.Nmax;
      sA.input.value = DEF.a; sH.input.value = DEF.h; sN0.input.value = DEF.N0;
      sC.input.value = DEF.c; sK.input.value = DEF.k; sCL.input.value = DEF.cl;
      sX.input.value = DEF.Nmax;
      [sA, sH, sN0, sC, sK, sCL, sX].forEach(function (s) {
        s.input.dispatchEvent(new Event('input'));
      });
      syncUI(); draw();
    });

    function syncUI() {
      bT.forEach(function (b, i) { b.setAttribute('aria-pressed', String(par.ty === i)); });
      bSat.setAttribute('aria-pressed', String(par.sat));
      bLin.setAttribute('aria-pressed', String(!par.sat));
      sN0.input.parentNode.style.display = par.ty === 2 ? '' : 'none';
      sA.input.parentNode.style.display = par.ty === 2 ? 'none' : '';
      sC.input.parentNode.style.display = par.sat ? '' : 'none';
      sK.input.parentNode.style.display = par.sat ? '' : 'none';
      sCL.input.parentNode.style.display = par.sat ? 'none' : '';
    }

    /* ── 읽기 칸 ───────────────────────────── */
    function info() {
      var half = par.ty === 2 ? par.N0 : 1 / (par.a * par.h);
      rF.set('최대 ' + f2(1 / par.h) + ' 마리/일 · '
        + (par.ty === 0 ? '포화 밀도 ' : '반포화 밀도 ') + f2(half) + ' 마리/ha');
      // 사망률 곡선의 봉우리 찾기
      var n = 2000, best = 0, bv = -1, i, N, v;
      for (i = 1; i <= n; i++) {
        N = par.Nmax * i / n; v = mort(N);
        if (v > bv) { bv = v; best = N; }
      }
      var atEnd = best > par.Nmax * 0.995, atStart = best < par.Nmax * 0.005;
      if (atEnd) {
        rV.set('조절함 — 가로축 끝까지 오른다');
        rP.set('봉우리 없음 (상한 ' + f2(bv) + ' /일)');
      } else if (atStart) {
        rV.set('조절 못 함 — 내내 내린다');
        rP.set('—');
      } else {
        rV.set('낮은 밀도에서만 조절함');
        rP.set('N = ' + f2(best) + ' 마리/ha 에서 ' + f3(bv) + ' /일');
      }
    }

    /* ── 그리기 ────────────────────────────── */
    function panel(b, title, ylab, fn, color, dash, shade) {
      var T = api.tokens();
      var L = b[0] + 42, Rr = b[0] + b[2] - 12, B = b[1] + b[3] - 34, Tp = b[1] + 26;
      var n = 400, i, N, v, mx = 0;
      var ys = [];
      for (i = 0; i <= n; i++) {
        N = par.Nmax * i / n; v = fn(N);
        ys.push(v); if (isFinite(v)) mx = Math.max(mx, v);
      }
      mx = mx > 0 ? mx * 1.15 : 1;
      function X(x) { return L + (Rr - L) * x / par.Nmax; }
      function Y(y) { return B - (B - Tp) * y / mx; }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.strokeRect(b[0] + 0.5, b[1] + 0.5, b[2] - 1, b[3] - 1);
      if (shade !== null && shade > 0 && shade < par.Nmax) {
        ctx.fillStyle = T.figSoftAmber;
        ctx.fillRect(L, Tp, X(shade) - L, B - Tp);
      }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(title, b[0] + 8, b[1] + 17);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(L, Tp); ctx.lineTo(L, B); ctx.lineTo(Rr, B); ctx.stroke();
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('먹이 밀도 N (마리/ha)', (L + Rr) / 2, B + 26);
      [0, 0.5, 1].forEach(function (f) {
        var x = par.Nmax * f;
        ctx.beginPath(); ctx.moveTo(X(x), B); ctx.lineTo(X(x), B + 4); ctx.stroke();
        ctx.fillText(x.toFixed(0), X(x), B + 15);
      });
      ctx.textAlign = 'right';
      [0, 0.5, 1].forEach(function (f) {
        var y = mx * f;
        ctx.beginPath(); ctx.moveTo(L - 4, Y(y)); ctx.lineTo(L, Y(y)); ctx.stroke();
        ctx.fillText(y < 0.1 ? y.toFixed(3) : y.toFixed(2), L - 6, Y(y) + 4);
      });
      ctx.save();
      ctx.translate(b[0] + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center'; ctx.fillText(ylab, 0, 0);
      ctx.restore();
      ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.setLineDash(dash || []);
      ctx.beginPath();
      for (i = 0; i <= n; i++) {
        N = par.Nmax * i / n;
        if (!isFinite(ys[i])) continue;
        var xx = X(N), yy = Y(Math.min(ys[i], mx));
        if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.stroke(); ctx.setLineDash([]);
      return { X: X, Y: Y, B: B, Tp: Tp, L: L, R: Rr, mx: mx };
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      var stacked = w < 560, pad = 10, boxes;
      if (stacked) {
        var ph = (h - 4 * pad) / 3;
        boxes = [0, 1, 2].map(function (i) { return [pad, pad + i * (ph + pad), w - 2 * pad, ph]; });
      } else {
        var pw = (w - 4 * pad) / 3;
        boxes = [0, 1, 2].map(function (i) { return [pad + i * (pw + pad), pad, pw, h - 2 * pad]; });
      }
      panel(boxes[0], '① 포식률 f(N)', 'f(N) (마리/일)', fN, T.figBlue, null, null);
      var shade = par.ty === 2 ? par.N0 : null;
      var p2 = panel(boxes[1], '② 1개체당 포식압 f(N)/N', 'f(N)/N (1/일)',
        function (N) { return N > 0 ? fN(N) / N : par.a; }, T.figAmber, [7, 4], shade);
      if (shade) {
        ctx.fillStyle = T.figAmber; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText('N0 왼쪽 = 안정화', p2.L + 5, p2.Tp + 14);
      }
      var p3 = panel(boxes[2], '③ 피식자 1마리당 사망률', 'f(N)P(N)/N (1/일)', mort, T.figRed, null, null);
      // 판정 글자
      var n = 600, i, up = 0, dn = 0, prev = mort(par.Nmax / n);
      for (i = 2; i <= n; i++) {
        var v = mort(par.Nmax * i / n);
        if (v > prev) up++; else dn++;
        prev = v;
      }
      var verdict = up === n - 1 ? '조절함' : (dn === n - 1 ? '조절 못 함' : '낮은 밀도에서만 조절함');
      ctx.font = '13px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = verdict === '조절 못 함' ? T.figMuted : T.figGreen;
      ctx.fillText(verdict, p3.R - 4, p3.Tp + 15);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.fillText(par.sat ? '수 반응 P = cN/(k+N)' : '수 반응 P = cN', p3.R - 4, p3.B - 6);
      info();
    }

    api.onResize(draw);
    api.onTheme(draw);
    syncUI();
    draw();
  },
});
