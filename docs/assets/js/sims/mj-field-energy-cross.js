/* 전자기학 1 정전기학: 두 점전하의 정전기 에너지 밀도 지도 — 전체 ε₀E²/2와 교차 항 ε₀E₁·E₂ */
Sims.register('mj-field-energy-cross', {
  title: '에너지는 중첩되지 않는다 — 두 점전하의 에너지 밀도와 교차 항',
  caption: '두 전하를 끌어 옮기고 슬라이더로 크기와 부호를 바꾸어 보자. 「전체」는 에너지 밀도 ε₀E²/2(언제나 양수, 로그 색 눈금), 「교차 항」은 ε₀E₁·E₂(빨강 양수, 파랑 음수, 대칭 로그 색 눈금)이다. 교차 항은 두 분리 벡터가 이루는 각이 90°인 곳, 곧 두 전하를 지름으로 하는 원(점선) 위에서 0이 되어, 같은 부호이면 원 안이 음수·밖이 양수이고 부호가 반대이면 뒤집힌다. 아래 읽기 값은 교차 항을 전하를 지나는 축 둘레의 3차원 공간 전체에서 수치 적분한 값(장구 좌표의 중점 규칙, 격자를 두 번 나누어 외삽)과 상호작용 에너지 q₁q₂/(4πε₀d)이다. 그림은 두 전하를 지나는 평면의 단면이고, 단위는 1/(4πε₀) = 1(길이·전하는 임의 단위)이다.',
  init: function (api) {
    var st = { q1: 2, q2: 1, p1: [-1.2, 0], p2: [1.2, 0], mode: 'cross', drag: null };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.58; }, label: '두 점전하 주위 평면의 에너지 밀도 색 지도. 전하를 끌어 옮길 수 있다' });
    var ctx = cv.ctx, c = cv.canvas;
    c.style.cursor = 'grab'; c.style.touchAction = 'none';
    var off = document.createElement('canvas'), octx = off.getContext('2d');
    var rD = api.readout('간격 d '), rNum = api.readout('수치 적분 ε₀∫E₁·E₂ dτ '), rAn = api.readout('q₁q₂/(4πε₀d) '), rRel = api.readout('상대 차이 ');

    function parse(col) {
      col = (col || '').trim(); var m;
      if ((m = /^#([0-9a-f]{6})/i.exec(col))) return [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16)];
      if ((m = /^#([0-9a-f]{3})$/i.exec(col))) return [0, 1, 2].map(function (i) { return parseInt(m[1][i] + m[1][i], 16); });
      if ((m = /^rgba?\(([^)]+)\)/i.exec(col))) { var p = m[1].split(/[\s,\/]+/).map(parseFloat); return [p[0], p[1], p[2]]; }
      return [128, 128, 128];
    }
    function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }

    function view() {
      var w = cv.w, h = cv.h, hw = w < 560 ? 3.2 : 5;   // 가로 반폭(길이 단위)
      var s = w / (2 * hw);
      return { s: s, X: function (x) { return w / 2 + x * s; }, Y: function (y) { return h / 2 - y * s; }, ix: function (X) { return (X - w / 2) / s; }, iy: function (Y) { return (h / 2 - Y) / s; } };
    }
    function fields(x, y) {
      var a = x - st.p1[0], b = y - st.p1[1], r1 = Math.sqrt(a * a + b * b) + 1e-9, k1 = st.q1 / (r1 * r1 * r1);
      var cc = x - st.p2[0], d = y - st.p2[1], r2 = Math.sqrt(cc * cc + d * d) + 1e-9, k2 = st.q2 / (r2 * r2 * r2);
      return [k1 * a, k1 * b, k2 * cc, k2 * d];
    }
    // 교차 항의 3차원 적분: 장구 좌표 ξ = (r₁ + r₂)/d, η = (r₁ − r₂)/d, dτ = (d/2)³(ξ² − η²) dξ dη dφ
    function crossInt(n, d) {
      var s = 0;
      for (var i = 0; i < n; i++) {
        var t = (i + 0.5) / n, xi = 1 + t / (1 - t), dxi = 1 / ((1 - t) * (1 - t)) / n;
        for (var j = 0; j < n; j++) {
          var eta = -1 + 2 * (j + 0.5) / n;
          var r1 = d * (xi + eta) / 2, r2 = d * (xi - eta) / 2;
          var cg = (r1 * r1 + r2 * r2 - d * d) / (2 * r1 * r2);
          s += cg / (r1 * r1 * r2 * r2) * (xi * xi - eta * eta) * dxi;
        }
      }
      // ε₀ = 1/4π, φ 적분 2π, dη = 2/n
      return st.q1 * st.q2 * (1 / (4 * Math.PI)) * 2 * Math.PI * Math.pow(d / 2, 3) * (2 / n) * s;
    }
    function fmt(v) { var a = Math.abs(v); var s = a >= 100 ? a.toFixed(1) : a >= 1 ? a.toFixed(4) : a.toFixed(5); return (v < 0 ? '−' : '') + s; }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, V = view();
      var cell = 3, nx = Math.ceil(w / cell), ny = Math.ceil(h / cell);
      off.width = nx; off.height = ny;
      var img = octx.createImageData(nx, ny), D = img.data;
      var paper = parse(T.figPaper), blue = parse(T.figBlue), red = parse(T.figRed), amber = parse(T.figAmber), violet = parse(T.figViolet);
      var LO = -3.5, HI = 1.5;
      for (var j = 0; j < ny; j++) {
        for (var i = 0; i < nx; i++) {
          var x = V.ix((i + 0.5) * cell), y = V.iy((j + 0.5) * cell), F = fields(x, y), col;
          if (st.mode === 'total') {
            var ex = F[0] + F[2], ey = F[1] + F[3], u = (ex * ex + ey * ey) / (8 * Math.PI);
            var t = u > 0 ? Math.max(0, Math.min(1, (Math.log10(u) - LO) / (HI - LO))) : 0;
            col = t < 0.5 ? mix(paper, blue, t * 2) : t < 0.8 ? mix(blue, violet, (t - 0.5) / 0.3) : mix(violet, amber, (t - 0.8) / 0.2);
          } else {
            var cu = (F[0] * F[2] + F[1] * F[3]) / (4 * Math.PI), a = Math.abs(cu);
            var tt = a > 0 ? Math.max(0, Math.min(1, (Math.log10(a) - LO) / (HI - LO))) : 0;
            col = mix(paper, cu >= 0 ? red : blue, Math.pow(tt, 0.9));
          }
          var k = 4 * (j * nx + i); D[k] = col[0]; D[k + 1] = col[1]; D[k + 2] = col[2]; D[k + 3] = 255;
        }
      }
      octx.putImageData(img, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.imageSmoothingEnabled = true; ctx.drawImage(off, 0, 0, nx * cell, ny * cell);
      // 교차 항이 0인 원(두 전하를 지름으로)
      var mx = (st.p1[0] + st.p2[0]) / 2, my = (st.p1[1] + st.p2[1]) / 2, d = Math.hypot(st.p2[0] - st.p1[0], st.p2[1] - st.p1[1]);
      if (st.q1 !== 0 && st.q2 !== 0) {
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.arc(V.X(mx), V.Y(my), d / 2 * V.s, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      }
      // 전하
      [[st.p1, st.q1, 'q₁'], [st.p2, st.q2, 'q₂']].forEach(function (o) {
        var X = V.X(o[0][0]), Y = V.Y(o[0][1]), q = o[1];
        ctx.beginPath(); ctx.arc(X, Y, 13, 0, 7);
        ctx.fillStyle = q > 0 ? T.figRed : q < 0 ? T.figBlue : T.figPaper; ctx.fill();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = q === 0 ? T.figInk : T.figPaper; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'center';
        ctx.fillText((q > 0 ? '+' : q < 0 ? '−' : '') + String(Math.abs(q)), X, Y + 4);
        ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody;
        ctx.lineWidth = 3; ctx.strokeStyle = T.figPaper; ctx.strokeText(o[2], X, Y - 19); ctx.fillText(o[2], X, Y - 19);
      });
      // 범례
      ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      var lg = st.mode === 'total' ? '전체 ε₀E²/2 (로그 눈금: 옅음 → 파랑 → 보라 → 주황 = 작음 → 큼)' : '교차 항 ε₀E₁·E₂ — 빨강 양수, 파랑 음수, 점선 원 위에서 0';
      var tw = ctx.measureText(lg).width;
      if (tw > w - 16) { lg = st.mode === 'total' ? '전체 ε₀E²/2 (로그 눈금)' : '교차 항: 빨강 +, 파랑 −, 점선 원에서 0'; tw = ctx.measureText(lg).width; }
      ctx.fillStyle = T.figPaper; ctx.globalAlpha = 0.85; ctx.fillRect(6, h - 26, tw + 12, 20); ctx.globalAlpha = 1;
      ctx.fillStyle = T.figInk; ctx.fillText(lg, 12, h - 11);
      // 읽기 값
      var n1 = crossInt(150, d), n2 = crossInt(300, d), num = 2 * n2 - n1, an = st.q1 * st.q2 / d;
      rD.set(d.toFixed(2));
      rNum.set(fmt(num)); rAn.set(fmt(an));
      rRel.set(an === 0 ? '–(q = 0)' : (Math.abs(num - an) / Math.abs(an) * 100).toFixed(3) + ' %');
    }

    var fq = function (v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1); };
    var s1 = api.slider({ id: 'mj-field-energy-cross-q1', label: '전하 q₁', min: -3, max: 3, step: 0.5, value: st.q1, format: fq, onInput: function (v) { st.q1 = v; draw(); } });
    var s2 = api.slider({ id: 'mj-field-energy-cross-q2', label: '전하 q₂', min: -3, max: 3, step: 0.5, value: st.q2, format: fq, onInput: function (v) { st.q2 = v; draw(); } });
    var g = api.group();
    var bT = api.button('전체 ε₀E²/2', function () { setMode('total'); }, { toggle: true, pressed: false, parent: g });
    var bC = api.button('교차 항 ε₀E₁·E₂', function () { setMode('cross'); }, { toggle: true, pressed: true, parent: g });
    function setMode(m) { st.mode = m; bT.setAttribute('aria-pressed', m === 'total' ? 'true' : 'false'); bC.setAttribute('aria-pressed', m === 'cross' ? 'true' : 'false'); draw(); }
    var g2 = api.group();
    api.button('부호 바꾸기(q₂ → −q₂)', function () { s2.set(-st.q2); }, { parent: g2 });
    api.button('처음 배치', function () { st.p1 = [-1.2, 0]; st.p2 = [1.2, 0]; s1.set(2); s2.set(1); }, { parent: g2 });

    function pos(e) { var r = c.getBoundingClientRect(), V = view(); return [V.ix(e.clientX - r.left), V.iy(e.clientY - r.top)]; }
    c.addEventListener('pointerdown', function (e) {
      var p = pos(e), V = view(), best = null, bd = 26 / V.s;
      ['p1', 'p2'].forEach(function (k) { var dd = Math.hypot(p[0] - st[k][0], p[1] - st[k][1]); if (dd < bd) { bd = dd; best = k; } });
      if (best) { st.drag = best; c.style.cursor = 'grabbing'; try { c.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ } e.preventDefault(); }
    });
    c.addEventListener('pointermove', function (e) {
      if (!st.drag) return;
      var p = pos(e), V = view(), hx = cv.w / 2 / V.s - 0.2, hy = cv.h / 2 / V.s - 0.2;
      p[0] = Math.max(-hx, Math.min(hx, p[0])); p[1] = Math.max(-hy, Math.min(hy, p[1]));
      var o = st.drag === 'p1' ? st.p2 : st.p1;
      if (Math.hypot(p[0] - o[0], p[1] - o[1]) < 0.3) return;
      st[st.drag] = p; draw();
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) { c.addEventListener(ev, function () { st.drag = null; c.style.cursor = 'grab'; }); });
    api.onResize(draw);
    draw();
    window.__mjFEC = { st: st, draw: draw, crossInt: crossInt };
  },
});
