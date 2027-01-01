/* 천문·천체물리학 2 천체 역학: 제한 삼체 문제 — 영속도 곡선, 라그랑주 점, 궤도 적분 */
(function () {
  var TAU = Math.PI * 2;
  function Phi(x, y, b) { return -(1 - b) / Math.hypot(x + b, y) - b / Math.hypot(x - 1 + b, y) - (x * x + y * y) / 2; }
  function CJ(s, b) { return (s[2] * s[2] + s[3] * s[3]) / 2 + Phi(s[0], s[1], b); }
  function lagrange(b) {
    function g(x) { var p = x + b, q = x - 1 + b; return (1 - b) * p / Math.pow(Math.abs(p), 3) + b * q / Math.pow(Math.abs(q), 3) - x; }
    function root(lo, hi) { var fl = g(lo); for (var k = 0; k < 80; k++) { var m = (lo + hi) / 2, fm = g(m); if (fl * fm <= 0) hi = m; else { lo = m; fl = fm; } } return (lo + hi) / 2; }
    return [[root(-b + 1e-6, 1 - b - 1e-6), 0], [root(1 - b + 1e-6, 2.5), 0], [root(-2.5, -b - 1e-6), 0], [0.5 - b, Math.sqrt(3) / 2], [0.5 - b, -Math.sqrt(3) / 2]];
  }
  function rhs(s, b) {
    var x = s[0], y = s[1], u = s[2], v = s[3], r1 = Math.hypot(x + b, y), r2 = Math.hypot(x - 1 + b, y), a = (1 - b) / (r1 * r1 * r1), c = b / (r2 * r2 * r2);
    return [u, v, 2 * v + x - a * (x + b) - c * (x - 1 + b), -2 * u + y - a * y - c * y];
  }
  function add(s, k, h) { return [s[0] + h * k[0], s[1] + h * k[1], s[2] + h * k[2], s[3] + h * k[3]]; }
  function rk4(s, b, h) {
    var k1 = rhs(s, b), k2 = rhs(add(s, k1, h / 2), b), k3 = rhs(add(s, k2, h / 2), b), k4 = rhs(add(s, k3, h), b);
    return [0, 1, 2, 3].map(function (i) { return s[i] + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
  }
  // 걸음: 보통 0.005, 큰 천체 가까이에서는 줄인다
  function stepSize(s, b) {
    var r1 = Math.hypot(s[0] + b, s[1]), r2 = Math.hypot(s[0] - 1 + b, s[1]);
    var h = 0.005, t1 = 0.02 * Math.sqrt(r1 * r1 * r1 / (1 - b)), t2 = 0.02 * Math.sqrt(r2 * r2 * r2 / b);
    return Math.max(1e-7, Math.min(h, t1, t2));
  }
  var HIT1 = 0.01, HIT2 = 0.002, FAR = 3;
  function advance(S, b, tEnd, each) {   // S: { s, t, end, err, c0, far }
    var n = 0;
    while (!S.end && S.t < tEnd - 1e-12 && n < 400000) {
      var h = Math.min(stepSize(S.s, b), tEnd - S.t); S.s = rk4(S.s, b, h); S.t += h; n++;
      var er = Math.abs(CJ(S.s, b) - S.c0); if (er > S.err) S.err = er;
      if (S.ref) { var d = Math.hypot(S.s[0] - S.ref[0], S.s[1] - S.ref[1]); if (d > S.far) S.far = d; }
      if (Math.hypot(S.s[0] + b, S.s[1]) < HIT1) S.end = 'M₁ 에 너무 가까워 멈춤';
      else if (Math.hypot(S.s[0] - 1 + b, S.s[1]) < HIT2) S.end = 'M₂ 에 너무 가까워 멈춤';
      else if (Math.hypot(S.s[0], S.s[1]) > FAR) S.end = '멀리 달아남';
      if (each) each(S);
    }
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { Phi: Phi, CJ: CJ, lagrange: lagrange, advance: advance };
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-zero-velocity', {
    title: '제한 삼체 문제 — 영속도 곡선과 궤도',
    caption: '큰 칸에서 출발점(속 빈 동그라미)을 끌어 옮기고 속력과 방향을 정한 뒤 출발시켜 보자. 빗금 친 곳은 퍼텐셜이 야코비 상수보다 높아 갈 수 없는 영역이다. 속력을 올리면 빗금의 담장이 차례로 열린다. 열려 있다고 해서 꼭 나가는 것은 아니다. 가벼운 셋째 물체는 두 큰 천체를 끌지 않고, 두 천체는 원 궤도를 돈다고 본다. 거리는 두 천체 사이를 1, 시간은 공전 한 번을 2π 로 잡고 4차 룽게–쿠타법으로 적분한다. 큰 천체에 아주 가까워지거나 중심에서 3 넘게 멀어지면 셈을 멈춘다. 큰 천체를 가까이 스치는 궤도는 걸음의 크기에 민감해서, 걸음이 다른 셈과는 그 뒤의 길과 달아나는 시각이 다를 수 있다.',
    init: function (api) {
      var V = 1.6, st = { b: 0.2, x: -0.65, y: 0, v: 0.75, dir: 270, run: false, L4: false }, S, trail, LP, geo;
      var cv = api.canvas({ aspect: function (w) { return w < 620 ? 1.5 : 0.62; }, label: '함께 도는 기준틀의 영속도 곡선과 궤도, 관성 기준틀의 궤도' }), ctx = cv.ctx;
      var rC = api.readout('C_J'), rE = api.readout('C_J 의 오차(최대)'), rP = api.readout('Φ(L₁), Φ(L₂), Φ(L₃), Φ(L₄)'), rO = api.readout('담장'), rT = api.readout('공전 횟수'), rF = api.readout('L₄ 에서 가장 멀어진 거리');
      var sB = api.slider({ id: 'mj-zero-velocity-b', label: '질량 몫 β', min: 0.001, max: 0.5, step: 0.001, value: st.b, format: function (v) { return v.toFixed(3); }, onInput: function (v) { st.b = v; if (st.L4) putL4(); reset(true); } });
      var sV = api.slider({ id: 'mj-zero-velocity-v', label: '출발 속력(함께 도는 기준틀)', min: 0, max: 2, step: 0.01, value: st.v, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.v = v; if (v > 0) st.L4 = false; reset(); } });
      var sD = api.slider({ id: 'mj-zero-velocity-d', label: '출발 방향(+x 에서 반시계)', min: 0, max: 360, step: 5, value: st.dir, format: function (v) { return v + '°'; }, onInput: function (v) { st.dir = v; reset(); } });
      var g = api.group();
      var bGo = api.button('출발', function () {
        if (api.reduced) { advanceTo(S.t + TAU); draw(); return; }
        st.run = !st.run; if (st.run && S.end) { reset(); st.run = true; } sync();
      }, { parent: g, primary: true });
      api.button('100번 공전까지 바로 셈하기', function () { if (S.end) return; st.run = false; advanceTo(100 * TAU); sync(); draw(); }, { parent: g });
      api.button('출발점으로', function () { reset(); }, { parent: g });
      api.button('L₄ 에서 조금 벗어나 정지', function () { st.L4 = true; putL4(); sV.set(0); st.L4 = true; reset(); }, { parent: g });
      var loop = api.loop(function (dt) { if (!st.run) return; advanceTo(S.t + dt * TAU * 0.5); if (S.end) { st.run = false; sync(); } draw(); });
      loop.pause();
      function sync() { bGo.textContent = api.reduced ? '한 번 공전만큼 앞으로' : st.run ? '멈춤' : '출발'; if (st.run) loop.play(); else loop.pause(); }
      function putL4() { st.x = 0.5 - st.b + 0.005; st.y = Math.sqrt(3) / 2; }
      function reset(newB) {
        st.run = false; if (newB || !LP) LP = lagrange(st.b);
        var a = st.dir * Math.PI / 180, s = [st.x, st.y, st.v * Math.cos(a), st.v * Math.sin(a)];
        S = { s: s, t: 0, end: '', err: 0, far: 0, ref: LP[3] }; S.c0 = CJ(s, st.b); trail = [[s[0], s[1], 0]]; geo = contour(S.c0); sync(); draw();
      }
      function advanceTo(t) {
        var last = trail[trail.length - 1];
        advance(S, st.b, t, function (Q) { if (Math.hypot(Q.s[0] - last[0], Q.s[1] - last[1]) > (st.L4 && S.far < 0.4 ? 0.002 : 0.008) || Q.end) { last = [Q.s[0], Q.s[1], Q.t]; trail.push(last); } });
        if (trail.length > 30000) trail.splice(0, trail.length - 30000);
      }
      // 영속도 곡선(사각 격자 위의 선형 보간)과 빗금
      function contour(c) {
        var n = 200, d = 2 * V / n, f = [], i, j, seg = [], hat = [];
        for (j = 0; j <= n; j++) { f.push([]); for (i = 0; i <= n; i++) f[j].push(Math.max(-1e3, Phi(-V + i * d, -V + j * d, st.b)) - c); }
        for (j = 0; j < n; j++) for (i = 0; i < n; i++) {
          var x = -V + i * d, y = -V + j * d, q = [f[j][i], f[j][i + 1], f[j + 1][i + 1], f[j + 1][i]], p = [];
          if ((q[0] > 0) !== (q[1] > 0)) p.push([x + d * q[0] / (q[0] - q[1]), y]);
          if ((q[1] > 0) !== (q[2] > 0)) p.push([x + d, y + d * q[1] / (q[1] - q[2])]);
          if ((q[2] > 0) !== (q[3] > 0)) p.push([x + d * q[3] / (q[3] - q[2]), y + d]);
          if ((q[3] > 0) !== (q[0] > 0)) p.push([x, y + d * q[0] / (q[0] - q[3])]);
          for (var k = 0; k + 1 < p.length; k += 2) seg.push([p[k], p[k + 1]]);
        }
        for (var o = -2 * V; o <= 2 * V; o += 0.09) {
          var on = null, m = 260;
          for (i = 0; i <= m; i++) {
            var xx = -V + 2 * V * i / m, yy = xx + o, inn = Math.abs(yy) <= V && Phi(xx, yy, st.b) > c;
            if (inn && !on) on = [xx, yy]; if (on && (!inn || i === m)) { hat.push([on, [xx, yy]]); on = null; }
          }
        }
        return { seg: seg, hat: hat };
      }
      function layout() {
        var w = cv.w, h = cv.h;
        if (w < 620) return { m: { x: 0, y: 22, s: w }, n: { x: w * 0.02, y: w + 52, s: h - w - 54 }, tx: { x: h - w - 54 + w * 0.02 + 12, y: w + 70 } };
        var s = h - 24, r = Math.min(w - s - 24, h * 0.56); return { m: { x: 0, y: 22, s: s }, n: { x: s + 20, y: 22, s: r }, tx: { x: s + 20, y: r + 46 } };
      }
      function text(s, x, y, col, al, f) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = f; ctx.fillText(s, x, y); }
      function sgn(v, d) { return v.toFixed(d).replace('-', '−'); }
      function dot(x, y, r, col, T) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.stroke(); }
      function draw() {
        var T = api.tokens(), L = layout(), fb = T.fontBody, b = st.b, r = L.m, X = function (v) { return r.x + (v + V) / (2 * V) * r.s; }, Y = function (v) { return r.y + (V - v) / (2 * V) * r.s; };
        ctx.clearRect(0, 0, cv.w, cv.h);
        text('함께 도는 기준틀(두 천체가 멈춰 보인다)', r.x + 2, 14, T.figInk, 'left', '600 12.5px ' + fb);
        ctx.fillStyle = T.figPanel; ctx.fillRect(r.x, r.y, r.s, r.s);
        ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.s, r.s); ctx.clip();
        function segs(a, col, lw, al) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.globalAlpha = al; ctx.beginPath(); a.forEach(function (q) { ctx.moveTo(X(q[0][0]), Y(q[0][1])); ctx.lineTo(X(q[1][0]), Y(q[1][1])); }); ctx.stroke(); ctx.globalAlpha = 1; }
        segs(geo.hat, T.figRed, 1, 0.55); segs(geo.seg, T.figRed, 2, 1);
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = trail.length > 6000 ? 0.8 : 1.5; ctx.beginPath(); trail.forEach(function (p, i) { if (i) ctx.lineTo(X(p[0]), Y(p[1])); else ctx.moveTo(X(p[0]), Y(p[1])); }); ctx.lineTo(X(S.s[0]), Y(S.s[1])); ctx.stroke();
        dot(X(-b), Y(0), 7, T.figAmber, T); dot(X(1 - b), Y(0), 5, T.figAmber, T);
        function lab(s, x, y, al) { ctx.textAlign = al || 'center'; ctx.font = '600 12px ' + fb; ctx.lineWidth = 3.5; ctx.strokeStyle = T.figPanel; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); ctx.fillStyle = T.figInk; ctx.fillText(s, x, y); }
        lab('M₁', X(-b), Y(0) + 21); lab('M₂', X(1 - b), Y(0) + 20);
        LP.forEach(function (p, i) { ctx.beginPath(); ctx.arc(X(p[0]), Y(p[1]), 3, 0, TAU); ctx.fillStyle = T.figInk; ctx.fill(); lab('L' + '₁₂₃₄₅'[i], X(p[0]) + [0, 4, -4, 0, 0][i], Y(p[1]) + (i === 4 ? 17 : -8), ['center', 'left', 'right', 'center', 'center'][i]); });
        // 출발점과 속도
        {
          var a = st.dir * Math.PI / 180, px = X(st.x), py = Y(st.y), ln = st.v * r.s * 0.11;
          if (st.v > 0) { var ex = px + ln * Math.cos(a), ey = py - ln * Math.sin(a), an = Math.atan2(ey - py, ex - px); ctx.strokeStyle = ctx.fillStyle = T.figGreen; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ex + 7 * Math.cos(an), ey + 7 * Math.sin(an)); ctx.lineTo(ex - 5 * Math.cos(an - 0.9), ey - 5 * Math.sin(an - 0.9)); ctx.lineTo(ex - 5 * Math.cos(an + 0.9), ey - 5 * Math.sin(an + 0.9)); ctx.closePath(); ctx.fill(); }
          ctx.beginPath(); ctx.arc(px, py, 7, 0, TAU); ctx.strokeStyle = T.figGreen; ctx.lineWidth = 2.4; ctx.stroke();
        }
        dot(X(S.s[0]), Y(S.s[1]), 4, T.figBlue, T);
        ctx.restore(); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(r.x, r.y, r.s, r.s);
        // L₄ 둘레 확대(가까이 머무는 동안만)
        if (st.L4 && S.far < 0.4) {
          var hw = S.far < 0.12 ? 0.13 : 0.42, bs = r.s * 0.3, bx = r.x + 6, by = r.y + r.s - bs - 6, ZX = function (v) { return bx + bs / 2 + (v - LP[3][0]) / hw * bs / 2; }, ZY = function (v) { return by + bs / 2 - (v - LP[3][1]) / hw * bs / 2; };
          ctx.fillStyle = T.figPaper; ctx.fillRect(bx, by, bs, bs); ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bs, bs); ctx.clip();
          ctx.strokeStyle = T.figBlue; ctx.lineWidth = 0.9; ctx.beginPath(); trail.forEach(function (p, i) { if (i) ctx.lineTo(ZX(p[0]), ZY(p[1])); else ctx.moveTo(ZX(p[0]), ZY(p[1])); }); ctx.stroke();
          ctx.beginPath(); ctx.arc(ZX(LP[3][0]), ZY(LP[3][1]), 3, 0, TAU); ctx.fillStyle = T.figInk; ctx.fill(); dot(ZX(S.s[0]), ZY(S.s[1]), 3.5, T.figBlue, T); ctx.restore();
          ctx.strokeStyle = T.figInk; ctx.strokeRect(bx, by, bs, bs); lab('L₄ 둘레 확대(반 폭 ' + hw + ')', bx + 2, by - 6, 'left');
        }
        // 관성 기준틀
        var q = L.n, IV = 1.75, cx = q.x + q.s / 2, cy = q.y + q.s / 2, k = q.s / 2 / IV, rot = function (x, y, t) { var c = Math.cos(t), s = Math.sin(t); return [cx + k * (x * c - y * s), cy - k * (x * s + y * c)]; };
        text('관성 기준틀(최근 3번 공전)', q.x, q.y - 8, T.figInk, 'left', '600 12.5px ' + fb);
        ctx.fillStyle = T.figPanel; ctx.fillRect(q.x, q.y, q.s, q.s); ctx.save(); ctx.beginPath(); ctx.rect(q.x, q.y, q.s, q.s); ctx.clip();
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; [b, 1 - b].forEach(function (R) { ctx.beginPath(); ctx.arc(cx, cy, k * R, 0, TAU); ctx.stroke(); });
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.3; ctx.beginPath(); var st0 = true;
        for (var i = 0; i < trail.length; i++) {
          var p = trail[i]; if (p[2] < S.t - 3 * TAU) continue;
          var nx = trail[i + 1] || [S.s[0], S.s[1], S.t], m = Math.max(1, Math.ceil((nx[2] - p[2]) / 0.05));
          for (var j = 0; j < m; j++) { var w = j / m, z = rot(p[0] + (nx[0] - p[0]) * w, p[1] + (nx[1] - p[1]) * w, p[2] + (nx[2] - p[2]) * w); if (st0) { ctx.moveTo(z[0], z[1]); st0 = false; } else ctx.lineTo(z[0], z[1]); }
        }
        var e = rot(S.s[0], S.s[1], S.t); if (!st0) ctx.lineTo(e[0], e[1]); ctx.stroke();
        var c1 = rot(-b, 0, S.t), c2 = rot(1 - b, 0, S.t); dot(c1[0], c1[1], 5, T.figAmber, T); dot(c2[0], c2[1], 4, T.figAmber, T); dot(e[0], e[1], 3.5, T.figBlue, T);
        ctx.restore(); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(q.x, q.y, q.s, q.s);
        ['빗금: 갈 수 없는 영역', '○ 와 화살표: 출발점과 속도', '공전: 반시계 방향', S.end ? '상태: ' + S.end : ''].forEach(function (s, n) { text(s, L.tx.x, L.tx.y + n * 19, n === 3 ? T.figRed : T.figMuted, 'left', (n === 3 ? '600 ' : '') + '12px ' + fb); });
        var ph = LP.map(function (p) { return Phi(p[0], p[1], b); });
        rC.set(sgn(S.c0, 3)); rE.set(S.t === 0 ? '–' : S.err < 1e-15 ? '0' : S.err.toExponential(0).replace(/e([-+])(\d+)/, function (z, m, d) { return ' × 10' + (m === '-' ? '⁻' : '') + d.replace(/\d/g, function (k) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[k]; }); }));
        rP.set(ph.slice(0, 4).map(function (v) { return sgn(v, 3); }).join(', '));
        var open = [0, 1, 2].filter(function (n) { return S.c0 > ph[n]; });
        rO.set(S.c0 > ph[3] ? '금지된 곳이 없다' : open.length ? '열린 곳 ' + open.map(function (n) { return 'L' + '₁₂₃'[n]; }).join(', ') : 'L₁ 도 닫힘');
        rT.set((S.t / TAU).toFixed(1)); rF.set(st.L4 ? S.far.toFixed(3) : '– (L₄ 단추에서)');
      }
      // 출발점 끌기
      var c = cv.canvas, drag = false; c.style.touchAction = 'pan-y'; c.tabIndex = 0;
      function world(ev) { var bb = c.getBoundingClientRect(), r = layout().m; return [(ev.clientX - bb.left - r.x) / r.s * 2 * V - V, V - (ev.clientY - bb.top - r.y) / r.s * 2 * V]; }
      function put(x, y) {
        x = Math.round(Math.max(-1.55, Math.min(1.55, x)) * 100) / 100; y = Math.round(Math.max(-1.55, Math.min(1.55, y)) * 100) / 100;
        if (Math.hypot(x + st.b, y) < 0.06 || Math.hypot(x - 1 + st.b, y) < 0.04) return;
        st.x = x; st.y = y; st.L4 = false; reset();
      }
      c.addEventListener('pointerdown', function (ev) { var p = world(ev), tol = 26 / layout().m.s * 2 * V; if (Math.hypot(p[0] - st.x, p[1] - st.y) > tol) return; drag = true; ev.preventDefault(); try { c.setPointerCapture(ev.pointerId); } catch (err) { /* 무시 */ } });
      c.addEventListener('touchstart', function (ev) { var p = world(ev.touches[0]), tol = 26 / layout().m.s * 2 * V; if (Math.hypot(p[0] - st.x, p[1] - st.y) <= tol) ev.preventDefault(); }, { passive: false });
      c.addEventListener('pointermove', function (ev) { if (drag) { var p = world(ev); put(p[0], p[1]); } });
      ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { drag = false; }); });
      c.addEventListener('keydown', function (ev) { var d = { ArrowLeft: [-0.01, 0], ArrowRight: [0.01, 0], ArrowUp: [0, 0.01], ArrowDown: [0, -0.01] }[ev.key]; if (!d) return; ev.preventDefault(); put(st.x + d[0], st.y + d[1]); });
      api.onResize(function () { draw(); }); reset(true);
    },
  });
})();
