/* 고전역학 9 해밀턴 역학과 비선형 동역학: 위상 공간 탐색기 — 흐름의 화살표장, 고정점, 궤적, 앙상블 넓이(리우빌 정리) */
Sims.register('mj-phase-space-explorer', {
  title: '위상 공간 탐색기 — 흐름, 고정점, 앙상블의 넓이',
  caption: '계를 고르고 위상 평면을 누르면 그 점에서 출발한 궤적이 그려진다. 「앙상블」을 켠 뒤 누르면 그 점 둘레 반지름 0.3인 원판 속 점 500개가 함께 흘러가고, 원판 경계(처음 원 위의 점들을 따라가며 벌어지면 사이 점을 다시 계산해 채움)로 잰 넓이 A/A₀를 보여 준다. 조화 진동자와 단진자(해밀턴계)에서는 모양이 늘어나도 넓이가 1로 유지되고(리우빌 정리), 감쇠 진자에서는 발산이 어디서나 −γ이므로 e^(−γt)로 줄며, 반데르폴 진동자에서는 발산 μ(1 − x²)의 부호가 곳에 따라 바뀐다. 단위는 m = 1, 진자는 시간을 1/ω₀ 단위로 잰 무차원 식 θ̈ + γθ̇ + sin θ = 0이고, 4차 룽게–쿠타법(Δt = 0.01)으로 적분한다. 화살표는 흐름의 방향만 나타낸다(길이는 일정).',
  init: function (api) {
    var SYS = {
      ho: { name: '조화 진동자', xl: 'x', yl: 'p', xr: [-3.2, 3.2], yr: [-3, 3],
        f: function (x, y) { return [y, -x]; }, div: function () { return 0; }, divTxt: function () { return '0'; } },
      pend: { name: '단진자', xl: 'θ', yl: 'p', xr: [-7, 7], yr: [-3.2, 3.2],
        f: function (x, y) { return [y, -Math.sin(x)]; }, div: function () { return 0; }, divTxt: function () { return '0'; } },
      damp: { name: '감쇠 진자', xl: 'θ', yl: 'p', xr: [-7, 7], yr: [-3.2, 3.2],
        f: function (x, y) { return [y, -Math.sin(x) - st.gam * y]; }, div: function () { return -st.gam; }, divTxt: function () { return '−γ = ' + fmt(-st.gam, 2); } },
      vdp: { name: '반데르폴 진동자', xl: 'x', yl: 'ẋ', xr: [-4, 4], yr: [-6, 6],
        f: function (x, y) { return [y, st.mu * (1 - x * x) * y - x]; }, div: function (x) { return st.mu * (1 - x * x); }, divTxt: function () { return 'μ(1 − x²)'; } },
    };
    var st = { sys: 'pend', gam: 0.2, mu: 1.0, ens: true, trajs: [], E: null, playing: !api.reduced, speed: 2 };
    var DT = 0.01, R0 = 0.3;
    function S() { return SYS[st.sys]; }
    function fmt(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.58; }, label: '위상 평면의 흐름 화살표, 고정점, 궤적과 앙상블' });
    var ctx = cv.ctx, c = cv.canvas;
    c.style.cursor = 'crosshair';
    c.style.touchAction = 'none';

    var rSys = api.readout('계 ');
    var rT = api.readout('t ');
    var rA = api.readout('앙상블 넓이 A/A₀ ');
    var rTh = api.readout('이론값 ');
    var rDiv = api.readout('발산 ∇·v ');

    var gSys = api.group();
    var sysBtns = {};
    ['ho', 'pend', 'damp', 'vdp'].forEach(function (k) {
      sysBtns[k] = api.button(SYS[k].name, function () { setSys(k); }, { toggle: true, parent: gSys, pressed: k === st.sys });
    });
    var gPar = api.group();
    var sG = api.slider({ id: 'mj-phase-space-explorer-gam', label: '감쇠 γ', min: 0, max: 1, step: 0.01, value: st.gam, parent: gPar,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.gam = v; restartAll(); } });
    var sM = api.slider({ id: 'mj-phase-space-explorer-mu', label: '반데르폴 μ', min: 0, max: 3, step: 0.05, value: st.mu, parent: gPar,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.mu = v; restartAll(); } });
    var gAct = api.group();
    var bEns = api.button('앙상블', function () { st.ens = !st.ens; bEns.setAttribute('aria-pressed', st.ens ? 'true' : 'false'); }, { toggle: true, parent: gAct, pressed: st.ens });
    var bPlay = api.button(st.playing ? '멈춤' : '재생', function () {
      st.playing = !st.playing; bPlay.textContent = st.playing ? '멈춤' : '재생';
      if (st.playing) loop.play(); else loop.pause();
    }, { parent: gAct });
    api.button('지우기', function () { st.trajs = []; st.E = null; draw(); }, { parent: gAct });

    function updSliders() {
      sG.input.disabled = st.sys !== 'damp';
      sM.input.disabled = st.sys !== 'vdp';
      sG.input.parentNode.style.opacity = st.sys === 'damp' ? 1 : 0.45;
      sM.input.parentNode.style.opacity = st.sys === 'vdp' ? 1 : 0.45;
    }

    // ── 적분 ──
    function rk4(x, y, h) {
      var f = S().f;
      var k1 = f(x, y), k2 = f(x + h / 2 * k1[0], y + h / 2 * k1[1]);
      var k3 = f(x + h / 2 * k2[0], y + h / 2 * k2[1]), k4 = f(x + h * k3[0], y + h * k3[1]);
      return [x + h * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]) / 6, y + h * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]) / 6];
    }
    function flowTo(x, y, t) {   // 처음 점에서 시간 t 만큼(정확히 DT 걸음 수만큼)
      var n = Math.round(t / DT), p = [x, y];
      for (var i = 0; i < n; i++) p = rk4(p[0], p[1], DT);
      return p;
    }

    // ── 궤적 ──
    function addTraj(x, y) {
      st.trajs.push({ x0: x, y0: y, x: x, y: y, pts: [[x, y]], t: 0, done: false });
      if (st.trajs.length > 10) st.trajs.shift();
    }
    function inRange(x, y) {
      var s = S(), wx = s.xr[1] - s.xr[0], wy = s.yr[1] - s.yr[0];
      return x > s.xr[0] - wx && x < s.xr[1] + wx && y > s.yr[0] - wy && y < s.yr[1] + wy;
    }
    function stepTraj(tr, nsteps) {
      for (var i = 0; i < nsteps && !tr.done; i++) {
        var p = rk4(tr.x, tr.y, DT); tr.x = p[0]; tr.y = p[1]; tr.t += DT;
        if (i % 3 === 0) tr.pts.push([tr.x, tr.y]);
        if (!inRange(tr.x, tr.y) || tr.t > 80 || tr.pts.length > 9000) tr.done = true;
      }
    }

    // ── 앙상블 ──
    function makeEns(x, y) {
      var pts = [], i, j;
      for (i = 1; i <= 10; i++) {       // 고리 10개 × 50점 = 500점
        var r = R0 * (i - 0.5) / 10;
        for (j = 0; j < 50; j++) { var a = 2 * Math.PI * (j + 0.5 * (i % 2)) / 50; pts.push([x + r * Math.cos(a), y + r * Math.sin(a)]); }
      }
      var M = 400, bnd = [];
      for (i = 0; i < M; i++) { var a2 = 2 * Math.PI * i / M; bnd.push({ a: a2, x: x + R0 * Math.cos(a2), y: y + R0 * Math.sin(a2) }); }
      st.E = { cx: x, cy: y, pts: pts, bnd: bnd, t: 0, A0: area(bnd), done: false };
    }
    function area(b) {
      var s = 0, n = b.length;
      for (var i = 0; i < n; i++) { var p = b[i], q = b[(i + 1) % n]; s += p.x * q.y - q.x * p.y; }
      return Math.abs(s) / 2;
    }
    function refine(E) {   // 경계 점 사이가 벌어지면 처음 원 위의 가운데 각에서 다시 적분해 채운다
      var s = S(), sx = cv.w / (s.xr[1] - s.xr[0]), sy = cv.h / (s.yr[1] - s.yr[0]);
      var tol2 = 36, added = 0;
      for (var i = 0; i < E.bnd.length && E.bnd.length < 6000 && added < 400; i++) {
        var p = E.bnd[i], q = E.bnd[(i + 1) % E.bnd.length];
        var dx = (q.x - p.x) * sx, dy = (q.y - p.y) * sy;
        if (dx * dx + dy * dy > tol2) {
          var qa = q.a < p.a ? q.a + 2 * Math.PI : q.a, am = (p.a + qa) / 2;
          var z = flowTo(E.cx + R0 * Math.cos(am), E.cy + R0 * Math.sin(am), E.t);
          E.bnd.splice(i + 1, 0, { a: am % (2 * Math.PI), x: z[0], y: z[1] }); added++; i++;
        }
      }
    }
    function stepEns(E, nsteps) {
      for (var k = 0; k < nsteps; k++) {
        var i, p;
        for (i = 0; i < E.pts.length; i++) { p = E.pts[i]; var z = rk4(p[0], p[1], DT); p[0] = z[0]; p[1] = z[1]; }
        for (i = 0; i < E.bnd.length; i++) { p = E.bnd[i]; var w = rk4(p.x, p.y, DT); p.x = w[0]; p.y = w[1]; }
        E.t += DT;
      }
      refine(E);
      if (E.t > 40 || E.bnd.length >= 6000) E.done = true;
    }

    // ── 고정점 ──
    function fixedPoints() {
      var s = st.sys, out = [];
      if (s === 'ho') out.push({ x: 0, y: 0, k: 'center' });
      else if (s === 'pend' || s === 'damp') {
        for (var k = -2; k <= 2; k++) {
          var kind = s === 'pend' || st.gam === 0 ? 'center' : (st.gam >= 2 ? 'snode' : 'sspiral');
          out.push({ x: 2 * Math.PI * k, y: 0, k: kind });
        }
        for (var m = -2; m <= 1; m++) out.push({ x: Math.PI * (2 * m + 1), y: 0, k: 'saddle' });
      } else {
        out.push({ x: 0, y: 0, k: st.mu === 0 ? 'center' : (st.mu >= 2 ? 'unode' : 'uspiral') });
      }
      return out;
    }
    var KIND = { center: '중심', sspiral: '안정 나선점', snode: '안정 마디점', uspiral: '불안정 나선점', unode: '불안정 마디점', saddle: '안장점' };

    // ── 그리기 ──
    function X(x) { var s = S(); return (x - s.xr[0]) / (s.xr[1] - s.xr[0]) * cv.w; }
    function Y(y) { var s = S(); return cv.h - (y - s.yr[0]) / (s.yr[1] - s.yr[0]) * cv.h; }
    function symbol(T, x, y, k) {
      ctx.lineWidth = 2;
      if (k === 'saddle') {
        ctx.beginPath(); ctx.moveTo(x, y - 7); ctx.lineTo(x + 7, y); ctx.lineTo(x, y + 7); ctx.lineTo(x - 7, y); ctx.closePath();
        ctx.fillStyle = T.figPaper; ctx.fill(); ctx.strokeStyle = T.figRed; ctx.stroke();
      } else if (k === 'center') {
        ctx.beginPath(); ctx.arc(x, y, 6, 0, 2 * Math.PI); ctx.fillStyle = T.figPaper; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.stroke();
      } else if (k === 'sspiral' || k === 'snode') {
        ctx.beginPath(); ctx.arc(x, y, 6, 0, 2 * Math.PI); ctx.fillStyle = T.figInk; ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(x, y, 6.5, 0, 2 * Math.PI); ctx.fillStyle = T.figPaper; ctx.fill(); ctx.strokeStyle = T.figAmber; ctx.stroke();
        ctx.beginPath(); ctx.arc(x, y, 2, 0, 2 * Math.PI); ctx.fillStyle = T.figAmber; ctx.fill();
      }
    }
    function draw() {
      var T = api.tokens(), s = S(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.figPaper; ctx.fillRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody;
      // 눈금선과 축
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.setLineDash([2, 4]);
      var xt = (s.xl === 'θ') ? [-2 * Math.PI, -Math.PI, Math.PI, 2 * Math.PI] : [];
      if (!xt.length) for (var q = Math.ceil(s.xr[0]); q <= s.xr[1]; q++) if (q) xt.push(q);
      xt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(X(v), 0); ctx.lineTo(X(v), h); ctx.stroke(); });
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, Y(0)); ctx.lineTo(w, Y(0)); ctx.moveTo(X(0), 0); ctx.lineTo(X(0), h); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      xt.forEach(function (v) {
        var lab = s.xl === 'θ' ? ({ '-2': '−2π', '-1': '−π', '1': 'π', '2': '2π' })[Math.round(v / Math.PI)] : (v < 0 ? '−' + (-v) : '' + v);
        ctx.fillText(lab, X(v), Y(0) + 15);
      });
      ctx.textAlign = 'left';
      ctx.fillText(s.yl, X(0) + 6, 14); ctx.textAlign = 'right'; ctx.fillText(s.xl, w - 6, Y(0) - 6); ctx.textAlign = 'left';
      // 화살표장
      var nx = w < 560 ? 15 : 24, ny = Math.round(nx * h / w);
      ctx.strokeStyle = T.figLine; ctx.fillStyle = T.figLine; ctx.lineWidth = 1.1;
      for (var i = 0; i < nx; i++) for (var j = 0; j < ny; j++) {
        var px = (i + 0.5) / nx * w, py = (j + 0.5) / ny * h;
        var xx = s.xr[0] + px / w * (s.xr[1] - s.xr[0]), yy = s.yr[1] - py / h * (s.yr[1] - s.yr[0]);
        var v = s.f(xx, yy), vx = v[0] / (s.xr[1] - s.xr[0]) * w, vy = -v[1] / (s.yr[1] - s.yr[0]) * h, L = Math.hypot(vx, vy);
        if (L < 1e-9) continue;
        var ux = vx / L, uy = vy / L, a = Math.min(w / nx, h / ny) * 0.36;
        ctx.beginPath(); ctx.moveTo(px - ux * a, py - uy * a); ctx.lineTo(px + ux * a, py + uy * a); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(px + ux * a, py + uy * a); ctx.lineTo(px + ux * a - ux * 4 - uy * 2.6, py + uy * a - uy * 4 + ux * 2.6);
        ctx.lineTo(px + ux * a - ux * 4 + uy * 2.6, py + uy * a - uy * 4 - ux * 2.6); ctx.closePath(); ctx.fill();
      }
      // 궤적
      st.trajs.forEach(function (tr) {
        ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.8; ctx.beginPath();
        tr.pts.forEach(function (p, k) { if (k) ctx.lineTo(X(p[0]), Y(p[1])); else ctx.moveTo(X(p[0]), Y(p[1])); });
        ctx.lineTo(X(tr.x), Y(tr.y)); ctx.stroke();
        ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(X(tr.x0), Y(tr.y0), 3, 0, 2 * Math.PI); ctx.fill();
        if (!tr.done) { ctx.beginPath(); ctx.arc(X(tr.x), Y(tr.y), 4.5, 0, 2 * Math.PI); ctx.fill(); }
      });
      // 앙상블
      if (st.E) {
        var E = st.E;
        ctx.beginPath();
        E.bnd.forEach(function (p, k) { if (k) ctx.lineTo(X(p.x), Y(p.y)); else ctx.moveTo(X(p.x), Y(p.y)); });
        ctx.closePath();
        ctx.fillStyle = T.figSoftRed; ctx.fill(); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.fillStyle = T.figRed;
        E.pts.forEach(function (p) { ctx.fillRect(X(p[0]) - 1, Y(p[1]) - 1, 2, 2); });
        ctx.strokeStyle = T.figRed; ctx.setLineDash([3, 3]); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(X(E.cx), Y(E.cy), R0 / (s.xr[1] - s.xr[0]) * w, R0 / (s.yr[1] - s.yr[0]) * h, 0, 0, 2 * Math.PI); ctx.stroke();
        ctx.setLineDash([]);
      }
      // 고정점과 범례
      var fps = fixedPoints(), used = {};
      fps.forEach(function (fp) { if (fp.x >= s.xr[0] && fp.x <= s.xr[1]) { symbol(T, X(fp.x), Y(fp.y), fp.k); used[fp.k] = 1; } });
      var lx = 10, ly = h - 12;
      ctx.font = '12px ' + T.fontBody;
      Object.keys(used).forEach(function (k) {
        var tw = ctx.measureText(KIND[k]).width;
        ctx.fillStyle = T.figPaper; ctx.globalAlpha = 0.85; ctx.fillRect(lx - 4, ly - 12, tw + 26, 18); ctx.globalAlpha = 1;
        symbol(T, lx + 6, ly - 3, k);
        ctx.fillStyle = T.figInk; ctx.textAlign = 'left'; ctx.fillText(KIND[k], lx + 16, ly + 1);
        lx += tw + 34;
      });
      if (!st.trajs.length && !st.E) {
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.font = '13px ' + T.fontBody;
        ctx.fillText('평면을 눌러 궤적(또는 앙상블)을 출발시키세요', w / 2, 20); ctx.textAlign = 'left';
      }
      readouts();
    }
    function readouts() {
      var s = S();
      rSys.set(s.name + (st.sys === 'damp' ? ' (γ = ' + st.gam.toFixed(2) + ')' : st.sys === 'vdp' ? ' (μ = ' + st.mu.toFixed(2) + ')' : ''));
      rDiv.set(s.divTxt());
      if (st.E) {
        var r = area(st.E.bnd) / st.E.A0;
        rT.set(st.E.t.toFixed(2));
        rA.set(r.toFixed(3));
        if (st.sys === 'ho' || st.sys === 'pend') rTh.set('1 (리우빌)');
        else if (st.sys === 'damp') rTh.set('e^(−γt) = ' + Math.exp(-st.gam * st.E.t).toFixed(3));
        else rTh.set('식 없음(발산이 곳마다 다름)');
      } else { rT.set('–'); rA.set('–'); rTh.set('–'); }
    }

    // ── 진행 ──
    var loop = api.loop(function (dt) {
      if (!st.playing) return;
      var n = Math.max(1, Math.round(st.speed * dt / DT));
      st.trajs.forEach(function (tr) { stepTraj(tr, n); });
      if (st.E && !st.E.done) stepEns(st.E, n);
      draw();
    });
    function restartAll() {
      var old = st.trajs.map(function (t) { return [t.x0, t.y0]; });
      st.trajs = []; old.forEach(function (p) { addTraj(p[0], p[1]); });
      if (st.E) makeEns(st.E.cx, st.E.cy);
      if (api.reduced) finish();
      draw();
    }
    function finish() {   // 움직임 줄이기: 바로 t = 10 상태를 그린다
      st.trajs.forEach(function (tr) { stepTraj(tr, 4000); });
      if (st.E) { while (!st.E.done && st.E.t < 10 - 1e-9) stepEns(st.E, 50); }
    }
    function setSys(k) {
      st.sys = k; st.trajs = []; st.E = null;
      Object.keys(sysBtns).forEach(function (q) { sysBtns[q].setAttribute('aria-pressed', q === k ? 'true' : 'false'); });
      updSliders();
      seed();
      draw();
    }
    function seed() {   // 처음 화면: 몇 개의 궤적과 앙상블 하나
      var s = st.sys;
      if (s === 'ho') { addTraj(1, 0); addTraj(2, 0); makeEns(1.5, 0); }
      else if (s === 'pend') { addTraj(1.0, 0); addTraj(Math.PI - 0.01, 0); addTraj(-6.8, 2.3); makeEns(2.0, 0); }
      else if (s === 'damp') { addTraj(-6.5, 2.6); addTraj(3.0, 0); makeEns(2.0, 0); }
      else { addTraj(0.1, 0); addTraj(3.8, 0); makeEns(1.0, 1.0); }
      // 궤적은 미리 끝까지 그려 둔다(정지 화면에서도 위상 초상이 보이게)
      st.trajs.forEach(function (tr) { stepTraj(tr, 3000); });
      if (api.reduced) finish();
    }
    function pick(ev) {
      var r = c.getBoundingClientRect(), s = S();
      var x = s.xr[0] + (ev.clientX - r.left) / r.width * (s.xr[1] - s.xr[0]);
      var y = s.yr[1] - (ev.clientY - r.top) / r.height * (s.yr[1] - s.yr[0]);
      if (st.ens) makeEns(x, y); else addTraj(x, y);
      if (api.reduced || !st.playing) { finish(); }
      draw();
    }
    c.addEventListener('pointerdown', pick);

    updSliders();
    seed();
    api.onResize(draw);
    draw();
    if (!st.playing) loop.pause();
  },
});
