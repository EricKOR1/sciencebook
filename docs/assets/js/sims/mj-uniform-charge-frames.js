/* 전자기학 10 전기역학과 상대성 이론: 등속 운동하는 점전하의 장 — 정지 기준틀(쿨롱 장)과 실험실(납작한 장)을 나란히 */
Sims.register('mj-uniform-charge-frames', {
  title: '등속 운동하는 점전하의 장 — 두 기준틀에서',
  caption: '속력 β 를 올려 보자. 왼쪽은 전하의 정지 기준틀 S′ 의 둥근 쿨롱 장, 오른쪽은 전하가 +x 쪽으로 등속 운동하는 실험실 S 의 장이다(같은 순간 t = 0 의 단면). 실험실의 관측점(초록 점)을 끌어 옮기면 S′ 의 같은 사건 위치(x′ = γx, y′ = y)가 함께 표시되고, E∥ = E′∥, E⊥ = γE′⊥, cB = βE⊥ 의 변환 값을 읽을 수 있다. 장선은 정지 기준틀에서 고르게 그린 16개를 운동 방향으로 1/γ 만큼 줄인 것으로, 이웃한 장선 사이의 선속이 같다. ⊙·⊗ 는 단면에서 자기장 B = v×E/c² 의 방향이고 크기가 클수록 진하다. 아래 막대는 구면 전체의 선속(늘 q/ε₀)과 그중 적도 ±30° 띠를 지나는 몫이다. "지나가는 전하" 모드는 충격 매개변수 b 인 고정 관측점에서 잰 E⊥, E∥ 를 전하 위치에 따라 그린다(펄스 폭 ∝ 1/γ). 전하는 늘 등속이며 가속·복사는 다루지 않는다. 길이는 임의 단위 a, 장은 kq/a² 단위이다.',
  init: function (api) {
    var H = 3;                                   // 화면 반폭(a 단위)
    var st = { b: 0.6, sgn: 1, mode: 'lines', pulse: false, ox: 1.2, oy: 0.9, xq: -3, play: false };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.25 : 0.6; }, label: '정지 기준틀과 실험실에서 본 등속 점전하의 전기장선, 자기장 방향, 관측점의 장' });
    var ctx = cv.ctx, c = cv.canvas;
    c.style.touchAction = 'none';

    var rObs = api.readout('관측점(S) ');
    var rPrime = api.readout('S′ 의 같은 점 ');
    var rLab = api.readout('S 의 장 ');
    var rFS = api.readout('같은 거리 쿨롱 장 대비 ');
    var rFlux = api.readout('구면 선속 ');
    // 모드에 따라 읽기 값 이름표를 바꾼다
    var LAB = [['관측점(S) ', '전하 위치 '], ['S′ 의 같은 점 ', '관측점의 장 '], ['S 의 장 ', '펄스 '], ['같은 거리 쿨롱 장 대비 ', '쿨롱 장 대비 ']], labMode = null;
    function setLabels(pulse) {
      if (labMode === pulse) return; labMode = pulse;
      var sp = api.readouts.children;
      for (var i = 0; i < LAB.length; i++) if (sp[i] && sp[i].firstChild) sp[i].firstChild.nodeValue = LAB[i][pulse ? 1 : 0];
    }

    api.slider({ id: 'mj-uniform-charge-frames-beta', label: '속력 β', min: 0, max: 0.99, step: 0.01, value: st.b,
      format: function (v) { return v.toFixed(2) + ' (γ = ' + (1 / Math.sqrt(1 - v * v)).toFixed(3) + ')'; },
      onInput: function (v) { st.b = v; draw(); } });
    var g1 = api.group();
    var MODES = [['lines', '장선'], ['arrows', '화살표 격자'], ['map', '|E| 색지도']];
    var mb = MODES.map(function (m) {
      return api.button(m[1], function () { st.mode = m[0]; sync(); draw(); }, { toggle: true, pressed: m[0] === st.mode, parent: g1 });
    });
    var g2 = api.group();
    var bSign = api.button('전하 부호: +', function () { st.sgn = -st.sgn; sync(); draw(); }, { parent: g2 });
    var bPulse = api.button('지나가는 전하(펄스) 모드', function () { st.pulse = !st.pulse; st.xq = -3; st.play = st.pulse && !api.reduced; sync(); if (st.play) loop.play(); draw(); }, { toggle: true, pressed: false, parent: g2 });
    var bPlay = api.button('재생', function () { st.play = !st.play; if (st.play) { if (st.xq >= 3) st.xq = -3; loop.play(); } sync(); }, { parent: g2 });
    var bStep = api.button('한 걸음', function () { st.xq += 0.25; if (st.xq > 3) st.xq = -3; draw(); }, { parent: g2 });

    function sync() {
      mb.forEach(function (b, i) { b.setAttribute('aria-pressed', MODES[i][0] === st.mode ? 'true' : 'false'); });
      bSign.textContent = '전하 부호: ' + (st.sgn > 0 ? '+' : '−');
      bPulse.setAttribute('aria-pressed', st.pulse ? 'true' : 'false');
      bPlay.style.display = st.pulse ? '' : 'none'; bStep.style.display = st.pulse ? '' : 'none';
      bPlay.textContent = st.play ? '멈춤' : '재생';
    }
    var loop = api.loop(function (dt) {
      if (!st.pulse || !st.play) { loop.pause(); return; }
      st.xq += dt * 0.8;
      if (st.xq > 3) { st.xq = 3; st.play = false; sync(); }
      draw();
    });
    loop.pause();

    function gam() { return 1 / Math.sqrt(1 - st.b * st.b); }
    // 실험실 장(전하가 원점, t = 0): E = γ R / r′³, r′² = γ²x² + y²  (kq/a² 단위, 부호 포함)
    function Elab(x, y) {
      var g = gam(), r2 = g * g * x * x + y * y, r3 = Math.pow(r2, 1.5);
      return [st.sgn * g * x / r3, st.sgn * g * y / r3];
    }
    function Erest(x, y) { var r3 = Math.pow(x * x + y * y, 1.5); return [st.sgn * x / r3, st.sgn * y / r3]; }
    function fmt(v, d) {
      if (!isFinite(v)) return '–';
      var a = Math.abs(v);
      if (a !== 0 && (a < 0.01 || a >= 1000)) { var e = Math.floor(Math.log10(a)); return ((v / Math.pow(10, e)).toFixed(2) + '×10' + sup(e)).replace('-', '−'); }
      return v.toFixed(d == null ? 3 : d).replace('-', '−');
    }
    function sup(e) { var m = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }; return String(e).split('').map(function (ch) { return m[ch]; }).join(''); }
    // 구면 선속(심프슨 적분): (1/2)∫(1−β²) sinθ /(1−β² sin²θ)^{3/2} dθ → q/ε₀ 의 몇 배
    function flux(lo, hi) {
      var b2 = st.b * st.b, n = 2000, h = (hi - lo) / n, s = 0;
      for (var i = 0; i <= n; i++) {
        var t = lo + i * h, f = (1 - b2) * Math.sin(t) / Math.pow(1 - b2 * Math.sin(t) * Math.sin(t), 1.5);
        s += f * (i === 0 || i === n ? 1 : (i % 2 ? 4 : 2));
      }
      return s * h / 3 / 2;
    }

    function layout() {
      var w = cv.w, h = cv.h, L = {};
      if (w < 560) {
        var s = Math.min(w - 16, (h - 70) / 2 - 30);
        L.p1 = { x: (w - s) / 2, y: 26, s: s }; L.p2 = { x: (w - s) / 2, y: 26 + s + 34, s: s };
        L.bar = { x: 14, y: L.p2.y + s + 22, w: w - 28 };
      } else {
        var s2 = Math.min((w - 48) / 2, h - 86);
        L.p1 = { x: (w - 2 * s2 - 24) / 2, y: 28, s: s2 }; L.p2 = { x: L.p1.x + s2 + 24, y: 28, s: s2 };
        L.bar = { x: L.p1.x, y: 28 + s2 + 26, w: 2 * s2 + 24 };
      }
      return L;
    }
    function mapper(p, cx) {           // 패널 좌표 변환(cx: 화면 중심이 되는 x 값)
      cx = cx || 0;
      return { X: function (x) { return p.x + p.s / 2 + (x - cx) * p.s / (2 * H); },
        Y: function (y) { return p.y + p.s / 2 - y * p.s / (2 * H); },
        ix: function (X) { return (X - p.x - p.s / 2) * 2 * H / p.s + cx; },
        iy: function (Y) { return (p.y + p.s / 2 - Y) * 2 * H / p.s; }, k: p.s / (2 * H) };
    }
    function arrowHead(x, y, ang, col, s) {
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y);
      ctx.lineTo(x - s * Math.cos(ang - 0.4), y - s * Math.sin(ang - 0.4));
      ctx.lineTo(x - s * Math.cos(ang + 0.4), y - s * Math.sin(ang + 0.4)); ctx.closePath(); ctx.fill();
    }
    function arrow(x1, y1, x2, y2, col, wd) {
      ctx.strokeStyle = col; ctx.lineWidth = wd || 2; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1), col, 8);
    }
    function charge(T, X, Y) {
      ctx.fillStyle = st.sgn > 0 ? T.figRed : T.figBlue; ctx.beginPath(); ctx.arc(X, Y, 9, 0, 7); ctx.fill();
      ctx.strokeStyle = T.figPaper; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X - 4.5, Y); ctx.lineTo(X + 4.5, Y);
      if (st.sgn > 0) { ctx.moveTo(X, Y - 4.5); ctx.lineTo(X, Y + 4.5); } ctx.stroke();
    }
    function symB(T, X, Y, r, out, alpha) {
      ctx.globalAlpha = alpha; ctx.strokeStyle = T.figViolet; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(X, Y, r, 0, 7); ctx.stroke();
      if (out) { ctx.fillStyle = T.figViolet; ctx.beginPath(); ctx.arc(X, Y, Math.max(1.5, r * 0.3), 0, 7); ctx.fill(); }
      else { var d = r * 0.65; ctx.beginPath(); ctx.moveTo(X - d, Y - d); ctx.lineTo(X + d, Y + d); ctx.moveTo(X - d, Y + d); ctx.lineTo(X + d, Y - d); ctx.stroke(); }
      ctx.globalAlpha = 1;
    }

    // 한 패널의 장 그리기. lab: 실험실 여부, q0: 전하 x 위치
    function field(T, p, lab, q0) {
      var M = mapper(p, 0), g = lab ? gam() : 1;
      ctx.save(); ctx.beginPath(); ctx.rect(p.x, p.y, p.s, p.s); ctx.clip();
      ctx.fillStyle = T.figPaper; ctx.fillRect(p.x, p.y, p.s, p.s);
      var Ef = function (x, y) { return lab ? Elab(x - q0, y) : Erest(x - q0, y); };
      if (st.mode === 'map') {
        var cell = Math.max(4, Math.round(p.s / 90));
        ctx.fillStyle = T.figBlue;
        for (var Xp = p.x; Xp < p.x + p.s; Xp += cell) for (var Yp = p.y; Yp < p.y + p.s; Yp += cell) {
          var e = Ef(M.ix(Xp + cell / 2), M.iy(Yp + cell / 2)), m = Math.hypot(e[0], e[1]);
          var a = Math.max(0, Math.min(1, (Math.log10(m) + 1.6) / 2.4));
          ctx.globalAlpha = a * 0.85; ctx.fillRect(Xp, Yp, cell + 0.5, cell + 0.5);
        }
        ctx.globalAlpha = 1;
      }
      if (lab && st.b > 0) {           // 자기장 방향 기호
        var cbMax = 0, pts = [];
        for (var i = -2; i <= 2; i++) for (var j = -2; j <= 2; j++) {
          if (j === 0) continue;
          var x = q0 + i * 1.15 + 0.575, y = j * 1.1 - Math.sign(j) * 0.0;
          var e2 = Ef(x, y), cb = st.b * e2[1];  // cB_z = β E_y (v = +x)
          pts.push([x, y, cb]); cbMax = Math.max(cbMax, Math.abs(cb));
        }
        pts.forEach(function (P) {
          var f = Math.abs(P[2]) / (cbMax || 1);
          symB(T, M.X(P[0]), M.Y(P[1]), 4 + 4 * Math.sqrt(f), P[2] > 0, 0.25 + 0.75 * Math.sqrt(f));
        });
      }
      if (st.mode === 'lines') {
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.8;
        for (var k = 0; k < 16; k++) {
          var t0 = (11.25 + 22.5 * k) * Math.PI / 180, dx = Math.cos(t0), dy = g * Math.sin(t0), n = Math.hypot(dx, dy);
          dx /= n; dy /= n;
          var X1 = M.X(q0 + 0.22 * dx), Y1 = M.Y(0.22 * dy), X2 = M.X(q0 + 6 * dx), Y2 = M.Y(6 * dy);
          ctx.beginPath(); ctx.moveTo(X1, Y1); ctx.lineTo(X2, Y2); ctx.stroke();
          var r = 1.6, hx = M.X(q0 + r * dx), hy = M.Y(r * dy), ang = Math.atan2(-dy, dx) + (st.sgn > 0 ? 0 : Math.PI);
          arrowHead(hx, hy, ang, T.figBlue, 8);
        }
      } else if (st.mode === 'arrows') {
        var Lmax = p.s / 16;
        for (var a1 = -2.75; a1 <= 2.76; a1 += 0.5) for (var b1 = -2.75; b1 <= 2.76; b1 += 0.5) {
          var e3 = Ef(a1, b1), m3 = Math.hypot(e3[0], e3[1]);
          var len = Lmax * Math.max(0.15, Math.min(1, (Math.log10(m3) + 1.6) / 2.4)), ux = e3[0] / m3, uy = e3[1] / m3;
          var X0 = M.X(a1), Y0 = M.Y(b1);
          arrow(X0 - ux * len / 2, Y0 + uy * len / 2, X0 + ux * len / 2, Y0 - uy * len / 2, T.figBlue, 1.5);
        }
      }
      // 운동 축
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(p.x, M.Y(0)); ctx.lineTo(p.x + p.s, M.Y(0)); ctx.stroke(); ctx.setLineDash([]);
      charge(T, M.X(q0), M.Y(0));
      ctx.restore();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(p.x + 0.5, p.y + 0.5, p.s - 1, p.s - 1);
      return M;
    }

    function obsMarker(T, M, x, y, E, lab) {
      var X = M.X(x), Y = M.Y(y), m = Math.hypot(E[0], E[1]);
      var len = Math.min(60, 22 * Math.max(0.4, Math.log10(m * 100) / 1.2));
      if (m > 0) arrow(X, Y, X + E[0] / m * len, Y - E[1] / m * len, T.figGreen, 2.6);
      ctx.fillStyle = T.figGreen; ctx.beginPath(); ctx.arc(X, Y, 6, 0, 7); ctx.fill();
      ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = T.figGreen; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(lab, X + 9, Y + 18);
    }

    function draw() {
      var T = api.tokens(), L = layout(), w = cv.w, h = cv.h, g = gam();
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h);
      ctx.font = '600 14px ' + T.fontBody; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.fillStyle = T.figInk;
      var x = st.ox, y = st.oy;
      setLabels(!!st.pulse);
      if (!st.pulse) {
        ctx.fillText('정지 기준틀 S′ (쿨롱 장)', L.p1.x, L.p1.y - 9);
        ctx.fillText('실험실 S (전하가 +x 로 β = ' + st.b.toFixed(2) + ')', L.p2.x, L.p2.y - 9);
        var M1 = field(T, L.p1, false, 0);
        var M2 = field(T, L.p2, true, 0);
        var xp = g * x, Ep = Erest(xp, y), El = Elab(x, y);
        if (Math.abs(xp) < H) obsMarker(T, M1, xp, y, Ep, 'x′ = γx');
        else { ctx.fillStyle = T.figGreen; ctx.font = '12px ' + T.fontBody; ctx.fillText('같은 점이 화면 밖 (x′ = ' + xp.toFixed(2) + ')', L.p1.x + 6, L.p1.y + L.p1.s - 8); }
        obsMarker(T, M2, x, y, El, '관측점');
        // 속도 화살표
        if (st.b > 0) { var vx = L.p2.x + L.p2.s - 70; arrow(vx, L.p2.y + 16, vx + 50 * st.b + 6, L.p2.y + 16, T.figInk, 2.4); ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.fillText('v', vx - 12, L.p2.y + 21); }
        var R = Math.hypot(x, y), th = Math.atan2(Math.abs(y), x) * 180 / Math.PI;
        var Em = Math.hypot(El[0], El[1]), cB = st.b * Math.abs(El[1]);
        rObs.set('R = ' + R.toFixed(2) + 'a, θ = ' + th.toFixed(1) + '°');
        rPrime.set('r′ = ' + Math.hypot(xp, y).toFixed(2) + 'a, E′∥ = ' + fmt(Ep[0]) + ', E′⊥ = ' + fmt(Ep[1]));
        rLab.set('E∥ = ' + fmt(El[0]) + ', E⊥ = γE′⊥ = ' + fmt(El[1]) + ', |E| = ' + fmt(Em) + ', cB = βE⊥ = ' + fmt(cB));
        rFS.set('관측점 ' + fmt(Em * R * R) + '배 · 앞쪽 1/γ² = ' + fmt(1 / (g * g)) + ' · 옆쪽 γ = ' + fmt(g));
      } else {
        // 펄스 모드: 왼쪽은 그래프, 오른쪽은 지나가는 전하
        var p = L.p1, b0 = 1;
        ctx.fillText('관측점에서 잰 장 (E₀ = kq/b²)', p.x, p.y - 9);
        ctx.fillText('실험실 S: 충격 매개변수 b = 1a', L.p2.x, L.p2.y - 9);
        var M3 = field(T, L.p2, true, st.xq);
        obsMarker(T, M3, 0, b0, Elab(0 - st.xq, b0), 'b');
        ctx.setLineDash([3, 3]); ctx.strokeStyle = T.figGreen; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(M3.X(0), M3.Y(0)); ctx.lineTo(M3.X(0), M3.Y(b0)); ctx.stroke(); ctx.setLineDash([]);
        graph(T, p, g);
        var Ep2 = Elab(-st.xq, b0);
        rObs.set('x_q = vt = ' + st.xq.toFixed(2).replace('-', '−') + 'b');
        rPrime.set('E⊥/E₀ = ' + fmt(Ep2[1]) + ', E∥/E₀ = ' + fmt(Ep2[0]));
        rLab.set('최대 |E⊥|/E₀ = γ = ' + fmt(g) + ', 반치폭 ≈ ' + fmt(1.533 / g) + 'b (∝ b/γ)');
        rFS.set('cB⊥ = βE⊥, 앞쪽 1/γ² = ' + fmt(1 / (g * g)) + ' · 옆쪽 γ = ' + fmt(g));
      }
      // 선속 막대
      var tot = flux(0, Math.PI), band = flux(Math.PI / 3, 2 * Math.PI / 3), B = L.bar;
      ctx.fillStyle = T.figSoftBlue; ctx.fillRect(B.x, B.y, B.w, 16);
      ctx.fillStyle = T.figBlue; var bw = B.w * band / tot; ctx.fillRect(B.x + (B.w - bw) / 2, B.y, bw, 16);
      ctx.strokeStyle = T.figLine; ctx.strokeRect(B.x + 0.5, B.y + 0.5, B.w - 1, 15);
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'left';
      var pc = (100 * band / tot).toFixed(1) + '%';
      ctx.fillText(B.w < 460 ? '선속 ' + tot.toFixed(4) + ' q/ε₀ · 진한 부분(±30° 띠) ' + pc : '구면 선속 전체 = ' + tot.toFixed(4) + ' q/ε₀ · 진한 부분(적도 ±30° 띠) ' + pc, B.x, B.y + 32);
      rFlux.set(tot.toFixed(4) + ' q/ε₀ (±30° 띠 ' + (100 * band / tot).toFixed(1) + '%)');
    }

    function graph(T, p, g) {
      ctx.fillStyle = T.figPaper; ctx.fillRect(p.x, p.y, p.s, p.s);
      var gx = p.x + 40, gy = p.y + 14, gw = p.s - 52, gh = p.s - 54;
      var ymax = st.sgn > 0 ? g * 1.08 : 0.5, ymin = st.sgn > 0 ? -0.5 : -g * 1.08;
      function X(v) { return gx + (v + 3) / 6 * gw; }
      function Y(v) { return gy + gh - (v - ymin) / (ymax - ymin) * gh; }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(gx, gy, gw, gh);
      ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(gx, Y(0)); ctx.lineTo(gx + gw, Y(0)); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'center';
      [-3, -2, -1, 0, 1, 2, 3].forEach(function (v) { ctx.fillText(String(v).replace('-', '−'), X(v), gy + gh + 14); });
      ctx.fillText('전하 위치 x_q / b = vt / b', gx + gw / 2, gy + gh + 30);
      ctx.textAlign = 'right'; ctx.fillText('0', gx - 4, Y(0) + 4); ctx.fillText((st.sgn * g).toFixed(2).replace('-', '−'), gx - 4, Y(st.sgn * g) + 4);
      function curve(fn, col) {
        ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath();
        for (var i = 0; i <= 300; i++) { var v = -3 + 6 * i / 300, f = fn(v); if (i) ctx.lineTo(X(v), Y(f)); else ctx.moveTo(X(v), Y(f)); }
        ctx.stroke();
      }
      var s = st.sgn;
      curve(function (v) { return s * g / Math.pow(1 + g * g * v * v, 1.5); }, T.figBlue);
      curve(function (v) { return -s * g * v / Math.pow(1 + g * g * v * v, 1.5); }, T.figAmber);
      ctx.strokeStyle = T.figGreen; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(st.xq), gy); ctx.lineTo(X(st.xq), gy + gh); ctx.stroke(); ctx.setLineDash([]);
      ctx.textAlign = 'left'; ctx.font = '600 12px ' + T.fontBody;
      ctx.fillStyle = T.figBlue; ctx.fillText('E⊥/E₀', gx + 6, gy + 16);
      ctx.fillStyle = T.figAmber; ctx.fillText('E∥/E₀', gx + 6, gy + 32);
    }

    // 관측점 끌기
    var dragging = false;
    function setFrom(e) {
      if (st.pulse) return;
      var r = c.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top, L = layout();
      var inP = function (p) { return X >= p.x && X <= p.x + p.s && Y >= p.y && Y <= p.y + p.s; };
      var x, y;
      if (inP(L.p2)) { var M = mapper(L.p2); x = M.ix(X); y = M.iy(Y); }
      else if (inP(L.p1)) { var M1 = mapper(L.p1); x = M1.ix(X) / gam(); y = M1.iy(Y); }
      else return;
      if (Math.hypot(x, y) < 0.25) return;
      st.ox = Math.max(-H, Math.min(H, x)); st.oy = Math.max(-H, Math.min(H, y)); draw();
    }
    c.addEventListener('pointerdown', function (e) { dragging = true; try { c.setPointerCapture(e.pointerId); } catch (er) { /* 무시 */ } setFrom(e); });
    c.addEventListener('pointermove', function (e) { if (dragging) setFrom(e); });
    ['pointerup', 'pointercancel'].forEach(function (ev) { c.addEventListener(ev, function () { dragging = false; }); });

    sync();
    api.onResize(draw);
    draw();
  },
});
