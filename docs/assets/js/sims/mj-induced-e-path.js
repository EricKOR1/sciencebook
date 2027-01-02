/* 전자기학 6 패러데이 법칙: 긴 솔레노이드 둘레의 유도 전기장과 경로에 따른 선적분 */
Sims.register('mj-induced-e-path', {
  title: '솔레노이드의 유도 전기장 — 닫힌 경로의 ∮E·dl 과 두 갈래의 ∫E·dl',
  caption: 'dB/dt 와 솔레노이드 반지름 a 를 바꾸고, 경로를 고르거나 "직접 그리기"로 화면에 닫힌 곡선을 그려 보자. 그린 경로를 따라 수치 적분한 ∮E·dl 은 언제나 경로가 감싼 선속의 −dΦ/dt 와 같다. 솔레노이드를 감싸지 않은 경로는 둘 다 0이지만, 일부만 감싸면 그 겹친 넓이만큼의 값이 나온다. 경로 위 두 점 P, Q 를 옮기면, P 에서 Q 로 가는 두 갈래의 ∫E·dl 이 감싼 선속만큼 서로 다르다. 유도 전기장에는 전위차를 정할 수 없다는 뜻이다(문제 10). 솔레노이드는 무한히 길고 속의 자기장은 고르며, 장이 천천히 변한다고(준정적) 보았다. 경로의 방향은 그린 방향이고, 시계 반대 방향이면 면의 방향이 종이에서 나오는 쪽(⊙)이다.',
  init: function (api) {
    var st = { dBdt: 0.5, a: 3.0, fp: 0.0, fq: 0.5, path: null, drawMode: false, drawing: null };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.05 : 0.62; }, label: '솔레노이드 단면, 유도 전기장 화살표, 닫힌 경로와 두 점 P, Q' });
    var ctx = cv.ctx, c = cv.canvas;
    c.style.touchAction = 'none';
    var rLoop = api.readout('∮E·dl ');
    var rFlux = api.readout('−dΦ/dt ');
    var rA = api.readout('∫ P→Q (빨강 갈래) ');
    var rB = api.readout('∫ P→Q (초록 갈래) ');
    var rDir = api.readout('경로 ');

    function fmt(v, d) { var s = (Math.abs(v) < 0.5 * Math.pow(10, -d) ? 0 : v).toFixed(d); return s.replace('-', '−'); }
    api.slider({ id: 'mj-induced-e-path-dbdt', label: 'dB/dt', min: -1, max: 1, step: 0.05, value: st.dBdt,
      format: function (v) { return fmt(v, 2) + ' T/s'; }, onInput: function (v) { st.dBdt = v; update(); } });
    api.slider({ id: 'mj-induced-e-path-a', label: '솔레노이드 반지름 a', min: 1, max: 4, step: 0.1, value: st.a,
      format: function (v) { return v.toFixed(1) + ' cm'; }, onInput: function (v) { st.a = v; update(); } });
    var sP = api.slider({ id: 'mj-induced-e-path-p', label: 'P 위치', min: 0, max: 100, step: 1, value: 0,
      format: function (v) { return Math.round(v) + ' %'; }, onInput: function (v) { st.fp = v / 100; update(); } });
    var sQ = api.slider({ id: 'mj-induced-e-path-q', label: 'Q 위치', min: 0, max: 100, step: 1, value: 50,
      format: function (v) { return Math.round(v) + ' %'; }, onInput: function (v) { st.fq = v / 100; update(); } });
    var g1 = api.group();
    api.button('원: 감쌈', function () { setPath(circlePath(0, 0, 5.2)); }, { parent: g1 });
    api.button('사각형: 감싸지 않음', function () { setPath(rectPath(4.6, -2.5, 8.6, 2.5)); }, { parent: g1 });
    api.button('타원: 일부만 감쌈', function () { setPath(ellipsePath(3.0, 1.0, 3.2, 2.4)); }, { parent: g1 });
    var g2 = api.group();
    var drawBtn = api.button('직접 그리기', function () { st.drawMode = !st.drawMode; drawBtn.setAttribute('aria-pressed', st.drawMode ? 'true' : 'false'); draw(); }, { toggle: true, parent: g2 });
    api.button('경로 방향 뒤집기', function () { if (st.path) { setPath(st.path.slice().reverse()); } }, { parent: g2 });

    function circlePath(x0, y0, r) { var p = []; for (var i = 0; i < 240; i++) { var t = i / 240 * 2 * Math.PI; p.push([x0 + r * Math.cos(t), y0 + r * Math.sin(t)]); } return p; }
    function ellipsePath(x0, y0, rx, ry) { var p = []; for (var i = 0; i < 240; i++) { var t = i / 240 * 2 * Math.PI; p.push([x0 + rx * Math.cos(t), y0 + ry * Math.sin(t)]); } return p; }
    function rectPath(x1, y1, x2, y2) { return [[x1, y1], [x2, y1], [x2, y2], [x1, y2]]; }

    // 닫힌 경로를 호 길이로 고르게 다시 나눈다
    function resample(pts, N) {
      var n = pts.length, L = [0], i;
      for (i = 0; i < n; i++) { var a = pts[i], b = pts[(i + 1) % n]; L.push(L[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
      var tot = L[n], out = [], j = 0;
      for (i = 0; i < N; i++) {
        var s = tot * i / N;
        while (L[j + 1] < s) j++;
        var a2 = pts[j], b2 = pts[(j + 1) % n], f = (s - L[j]) / Math.max(L[j + 1] - L[j], 1e-12);
        out.push([a2[0] + (b2[0] - a2[0]) * f, a2[1] + (b2[1] - a2[1]) * f]);
      }
      return { pts: out, len: tot };
    }
    var P = null;   // { pts, len }
    function setPath(pts) { P = resample(pts, 720); st.path = pts; update(); }

    // 유도 전기장 (SI). x, y 는 cm. E = E_φ φ̂, E_φ = −(dB/dt)s/2 (안), −(dB/dt)a²/2s (밖)
    function Efield(x, y) {
      var s = Math.hypot(x, y) / 100, a = st.a / 100, Ep;
      if (s < 1e-9) return [0, 0];
      Ep = s < a ? -st.dBdt * s / 2 : -st.dBdt * a * a / (2 * s);
      return [Ep * (-y / 100) / s, Ep * (x / 100) / s];
    }
    // 경로 i → i+1 조각의 ∫E·dl (V), 가운데 점 규칙
    function segInt(i) {
      var p = P.pts, n = p.length, A = p[i], B = p[(i + 1) % n];
      var m = Efield((A[0] + B[0]) / 2, (A[1] + B[1]) / 2);
      return m[0] * (B[0] - A[0]) / 100 + m[1] * (B[1] - A[1]) / 100;
    }
    // 원(반지름 a, 원점)과 다각형의 겹친 넓이(부호 있음, cm²): 변마다 삼각형 O-A-B 와 원의 교집합
    function circSegArea(A, B, r) {
      var dx = B[0] - A[0], dy = B[1] - A[1];
      var qa = dx * dx + dy * dy, qb = 2 * (A[0] * dx + A[1] * dy), qc = A[0] * A[0] + A[1] * A[1] - r * r;
      var ts = [0], disc = qb * qb - 4 * qa * qc;
      if (disc > 0 && qa > 0) {
        var sq = Math.sqrt(disc), t1 = (-qb - sq) / (2 * qa), t2 = (-qb + sq) / (2 * qa);
        if (t1 > 0 && t1 < 1) ts.push(t1);
        if (t2 > 0 && t2 < 1) ts.push(t2);
      }
      ts.push(1);
      var area = 0;
      for (var k = 0; k < ts.length - 1; k++) {
        var p1 = [A[0] + dx * ts[k], A[1] + dy * ts[k]], p2 = [A[0] + dx * ts[k + 1], A[1] + dy * ts[k + 1]];
        var mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
        var cr = p1[0] * p2[1] - p1[1] * p2[0];
        if (mx * mx + my * my <= r * r) area += cr / 2;
        else area += r * r / 2 * Math.atan2(cr, p1[0] * p2[0] + p1[1] * p2[1]);
      }
      return area;
    }
    function overlapArea() {
      var p = st.path, n = p.length, s = 0;
      for (var i = 0; i < n; i++) s += circSegArea(p[i], p[(i + 1) % n], st.a);
      return s;
    }
    function shoelace() { var p = st.path, n = p.length, s = 0; for (var i = 0; i < n; i++) { var a = p[i], b = p[(i + 1) % n]; s += a[0] * b[1] - a[1] * b[0]; } return s / 2; }

    var res = {};
    function compute() {
      var n = P.pts.length, ip = Math.round(st.fp * n) % n, iq = Math.round(st.fq * n) % n, i, tot = 0, A = 0;
      for (i = 0; i < n; i++) tot += segInt(i);
      for (i = ip; i !== iq; i = (i + 1) % n) A += segInt(i);         // P → Q 경로 방향
      res = { loop: tot, flux: -st.dBdt * overlapArea() * 1e-4, A: A, B: A - tot, ip: ip, iq: iq, area: shoelace() };
    }
    function update() { if (!P) return; compute(); readouts(); draw(); }
    function readouts() {
      rLoop.set(fmt(res.loop * 1e3, 3) + ' mV');
      rFlux.set(fmt(res.flux * 1e3, 3) + ' mV');
      rA.set(fmt(res.A * 1e3, 3) + ' mV');
      rB.set(fmt(res.B * 1e3, 3) + ' mV');
      rDir.set(res.area >= 0 ? '시계 반대 방향 (면 ⊙)' : '시계 방향 (면 ⊗)');
    }

    // ── 그리기 ──
    var view = {};
    function setView() { var w = cv.w, h = cv.h; view.k = w / 20; view.cx = w / 2; view.cy = h / 2; view.ymax = h / 2 / view.k; }
    function X(x) { return view.cx + x * view.k; }
    function Y(y) { return view.cy - y * view.k; }
    function arrow(x1, y1, x2, y2, col, w, hs) {
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      var an = Math.atan2(y2 - y1, x2 - x1); ctx.beginPath(); ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - hs * Math.cos(an - 0.42), y2 - hs * Math.sin(an - 0.42)); ctx.lineTo(x2 - hs * Math.cos(an + 0.42), y2 - hs * Math.sin(an + 0.42)); ctx.closePath(); ctx.fill();
    }
    function draw() {
      var T = api.tokens(); setView();
      ctx.clearRect(0, 0, cv.w, cv.h);
      ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, cv.w, cv.h);
      var a = st.a, k = view.k;
      // 솔레노이드
      ctx.fillStyle = T.figSoftBlue; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(X(0), Y(0), a * k, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      var dots = [[0, 0], [0.5, 0.5], [-0.5, 0.5], [0.5, -0.5], [-0.5, -0.5]];
      dots.forEach(function (d) {
        var px = X(d[0] * a), py = Y(d[1] * a), r = Math.max(4, Math.min(8, a * k * 0.12));
        ctx.fillStyle = T.figPaper; ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(px, py, r, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(px, py, r * 0.3, 0, 2 * Math.PI); ctx.fill();
      });
      // 장선(동심원, 점선)과 방향
      var sgn = st.dBdt > 0 ? -1 : 1;    // E_φ 부호: dB/dt > 0 이면 시계 방향
      ctx.setLineDash([3, 5]); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      [0.5, 1, 1.6, 2.4].forEach(function (f) {
        var r = f * a * k; ctx.beginPath(); ctx.arc(X(0), Y(0), r, 0, 2 * Math.PI); ctx.stroke();
      });
      ctx.setLineDash([]);
      // 전기장 화살표 격자
      var cell = 1.25, Emax = Math.abs(st.dBdt) * (a / 100) / 2;
      if (Emax > 0) {
        for (var gx = -10 + cell / 2; gx < 10; gx += cell) {
          for (var gy = -Math.floor(view.ymax / cell) * cell - cell / 2; gy < view.ymax; gy += cell) {
            var E = Efield(gx, gy), m = Math.hypot(E[0], E[1]) / Emax;
            if (m < 0.04) continue;
            var L = 0.85 * cell * k * Math.min(m, 1), ux = E[0] / (m * Emax), uy = E[1] / (m * Emax);
            arrow(X(gx) - ux * L / 2, Y(gy) + uy * L / 2, X(gx) + ux * L / 2, Y(gy) - uy * L / 2, T.figAmber, 1.6, Math.max(4, Math.min(7, L * 0.35)));
          }
        }
      }
      // 글자
      ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = T.figBlue; ctx.fillText('B ⊙ ' + (st.dBdt > 0 ? '증가' : st.dBdt < 0 ? '감소' : '일정'), 10, 20);
      ctx.fillStyle = T.figAmber; ctx.fillText('유도 전기장 E', 10, 38);
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.fillText('눈금 1칸 = ' + cell + ' cm', 10, 55);
      // 경로
      if (P) {
        var n = P.pts.length, p = P.pts;
        function strokeRange(i0, i1, col, w) {
          ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(X(p[i0][0]), Y(p[i0][1]));
          for (var i = i0; i !== i1; i = (i + 1) % n) { var q = p[(i + 1) % n]; ctx.lineTo(X(q[0]), Y(q[1])); }
          ctx.stroke();
        }
        if (res.ip === res.iq) { strokeRange(0, n - 1, T.figViolet, 3); ctx.beginPath(); ctx.moveTo(X(p[n - 1][0]), Y(p[n - 1][1])); ctx.lineTo(X(p[0][0]), Y(p[0][1])); ctx.stroke(); }
        else { strokeRange(res.ip, res.iq, T.figRed, 3.2); strokeRange(res.iq, res.ip, T.figGreen, 3.2); }
        // 방향 화살촉
        for (var j = 0; j < 6; j++) {
          var i = Math.floor((j + 0.25) * n / 6), A = p[i], B = p[(i + 3) % n];
          var an = Math.atan2(-(B[1] - A[1]), B[0] - A[0]), hx = X(A[0]), hy = Y(A[1]);
          ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.moveTo(hx + 8 * Math.cos(an), hy + 8 * Math.sin(an));
          ctx.lineTo(hx - 6 * Math.cos(an - 0.6), hy - 6 * Math.sin(an - 0.6)); ctx.lineTo(hx - 6 * Math.cos(an + 0.6), hy - 6 * Math.sin(an + 0.6)); ctx.closePath(); ctx.fill();
        }
        [[res.ip, 'P'], [res.iq, 'Q']].forEach(function (o) {
          var q = p[o[0]], px = X(q[0]), py = Y(q[1]);
          ctx.fillStyle = T.figInk; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(px, py, 5.5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
          ctx.font = '700 14px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          var ox = q[0], oy = q[1], r = Math.hypot(ox, oy) || 1;
          ctx.lineWidth = 4; ctx.strokeText(o[1], px + 15 * ox / r, py - 15 * oy / r);
          ctx.fillText(o[1], px + 15 * ox / r, py - 15 * oy / r);
        });
        ctx.textBaseline = 'alphabetic';
      }
      if (st.drawing && st.drawing.length > 1) {
        ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.5; ctx.beginPath();
        st.drawing.forEach(function (q, i) { if (i) ctx.lineTo(X(q[0]), Y(q[1])); else ctx.moveTo(X(q[0]), Y(q[1])); });
        ctx.stroke();
      }
      if (st.drawMode) {
        ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'right'; ctx.fillStyle = T.figViolet;
        ctx.fillText('화면에 닫힌 곡선을 그려 보세요', cv.w - 10, 20); ctx.textAlign = 'left';
      }
    }
    // 그리기 입력
    function toWorld(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left - view.cx) / view.k, -(e.clientY - r.top - view.cy) / view.k]; }
    c.addEventListener('pointerdown', function (e) {
      if (!st.drawMode) return;
      e.preventDefault(); st.drawing = [toWorld(e)];
      try { c.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ }
    });
    c.addEventListener('pointermove', function (e) {
      if (!st.drawing) return;
      var q = toWorld(e), l = st.drawing[st.drawing.length - 1];
      if (Math.hypot(q[0] - l[0], q[1] - l[1]) > 0.12) { st.drawing.push(q); draw(); }
    });
    function finish() {
      if (!st.drawing) return;
      var d = st.drawing, len = 0; st.drawing = null;
      for (var i = 1; i < d.length; i++) len += Math.hypot(d[i][0] - d[i - 1][0], d[i][1] - d[i - 1][1]);
      if (d.length > 8 && len > 3) { setPath(d); st.drawMode = false; drawBtn.setAttribute('aria-pressed', 'false'); }
      draw();
    }
    ['pointerup', 'pointercancel'].forEach(function (ev) { c.addEventListener(ev, finish); });

    api.onResize(draw);
    setPath(circlePath(0, 0, 5.2));
  },
});
