/* 구조지질학 3 ⑧: 모어 원과 파괴 — 압축이 양. 포락선 셋(그리피스, 쿨롱 C = 2T, 둘을 이은 것)
   닿는 자리는 식으로 구한다: 그리피스 σn' = σm' − 2T, cos2β = 2T/ρ, 쿨롱 β = 45° − φ/2.
   어긋남의 감각은 σ1 쪽으로 줄고 σ3 쪽으로 늘어나는 변형 E 에서 E·n 의 면 성분으로 정한다. */
Sims.register('mj-mohr-failure-lab', {
  title: '모어 원과 파괴 실험기 — 유체압을 올리면 무엇이 깨지는가',
  caption: '공극 유체압을 올려 보자. 원은 크기가 그대로인 채 왼쪽으로 가고, 포락선에 닿는 순간 암석이 깨진다. 그리피스 포락선이나 둘을 이은 포락선에서는 차등 응력이 4T 보다 작으면 언제나 σ₃ 에 수직인 인장 균열이, 크면 어긋나는 틈이 난다. 쿨롱 직선만 쓰면 당겨지는 쪽을 제대로 그리지 못한다. 연직 주응력을 바꾸면 같은 원이 정단층·역단층·주향 이동 단층으로 달라진다. 이 화면은 압축이 양(+)이다 — 인장을 양으로 잡는 수학 도구의 모어 원 시뮬레이션과는 가로축의 부호가 반대다. 균질하고 등방인 암석, 2차원 응력, 새 틈은 σ₂ 를 품는다고 놓은 모형이며, 원이 포락선을 넘은 상태는 실제로는 이르지 못하므로 닿을 때의 원을 점선으로 함께 그린다.',
  init: function (api) {
    var D = Math.PI / 180, id = 'mj-mohr-failure-lab-';
    var st = { s1: 65, s3: 25, P: 0, T: 5, phi: 30, env: 0, v: 1, old: false, b: 30, mu: 0.6 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.5; }, label: '모어 원과 포락선, 깨지는 블록' }), ctx = cv.ctx, K;
    var rD = api.readout('차등 응력 '), rS = api.readout('상태 '), rF = api.readout('새로 깨질 때의 파괴 '), rO = api.readout('묵은 단층 ');
    function n1(v) { var t = (Math.round(v * 10) / 10).toFixed(1); if (t === '-0.0') t = '0.0'; return t.replace('-', '−'); }
    // 이 크기의 원이 왼쪽으로 가다 처음 닿는 자리
    function touch(rho, T, phi, env) {
      var f = phi * D, C = 2 * T, m, g;
      if (rho < 1e-9 && env === 1) { m = -C / Math.tan(f); return { m: m, sn: m, tau: 0, beta: 0, kind: 'open' }; }
      if (env !== 1) {
        if (rho < 2 * T) return { m: rho - T, sn: -T, tau: 0, beta: 0, kind: 'open', where: '꼭짓점' };
        if (env === 0 || rho <= 2 * Math.SQRT2 * T) { m = rho * rho / (4 * T); g = { m: m, sn: m - 2 * T, tau: Math.sqrt(rho * rho - 4 * T * T), beta: 0.5 * Math.acos(2 * T / rho) / D }; g.kind = g.sn < -1e-9 ? 'hyb' : 'shear'; return g; }
      }
      m = (rho - C * Math.cos(f)) / Math.sin(f); var sn = m - rho * Math.sin(f);
      if (env === 2 && sn < 0) { m = Math.sqrt(rho * rho - C * C); return { m: m, sn: 0, tau: C, beta: 0.5 * Math.acos(m / rho) / D, kind: 'shear' }; }
      return { m: m, sn: sn, tau: rho * Math.cos(f), beta: 45 - phi / 2, kind: sn < 0 ? 'ext' : 'shear' };
    }
    var TOL = 0.05;   // 화면의 값이 0.1 MPa 단위이므로 그 반올림 폭 안이면 닿은 것으로 본다
    function solve() {
      var rho = (st.s1 - st.s3) / 2, sm = (st.s1 + st.s3) / 2, t = touch(rho, st.T, st.phi, st.env), o = { rho: rho, sm: sm, m: sm - st.P, t: t, Pc: sm - t.m };
      o.fail = st.P >= o.Pc - TOL;
      var th = 2 * (90 - st.b) * D; o.on = sm + rho * Math.cos(th); o.ot = rho * Math.sin(th); o.one = o.on - st.P;
      o.oPc = o.on - o.ot / st.mu; o.oslip = st.old && (o.one <= 0 || (o.ot > 1e-9 && st.P >= o.oPc - TOL)); return o;
    }
    // σ1 방향 s, 블록 쪽 법선 n → 그 블록의 움직임(면에 나란)
    function slip(s, n) { var q = [-s[1], s[0]], a = n[0] * q[0] + n[1] * q[1], b = n[0] * s[0] + n[1] * s[1], d = [a * q[0] - b * s[0], a * q[1] - b * s[1]], k = d[0] * n[0] + d[1] * n[1]; d = [d[0] - k * n[0], d[1] - k * n[1]]; k = Math.hypot(d[0], d[1]); return k < 1e-6 ? null : [d[0] / k, d[1] / k]; }
    function faultWord(beta) {   // 새 틈·묵은 단층의 이름
      if (st.v === 1) return '정단층 · 경사 ' + n1(90 - beta) + '° · 상반이 아래로';
      if (st.v === 3) return '역단층 · 경사 ' + n1(beta) + '° · 상반이 위로';
      return '주향 이동 단층 · 연직 · 주향이 σ₁ 과 ' + n1(beta) + '°';
    }
    function kindWord(t, rho) {
      if (rho < 1e-9) return '벌어진 틈 · 차등 응력이 0 이라 방향은 정해지지 않는다';
      if (t.kind === 'open') return '인장 균열 · β = 0° · ' + (st.v === 1 ? '연직으로 서서 벌어짐' : st.v === 3 ? '수평으로 누워 벌어짐' : '연직, σ₁ 과 나란하게 벌어짐');
      return (t.kind === 'hyb' ? '혼합 파괴(벌어지며 어긋남)' : t.kind === 'ext' ? '전단 파괴(쿨롱 직선을 당겨지는 쪽으로 늘인 값 — 믿기 어렵다)' : '전단 파괴(눌린 채 어긋남)') + ' · β = ' + n1(t.beta) + '° · ' + faultWord(t.beta);
    }
    function text(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + K.fontBody; ctx.textAlign = al || 'left'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = K.figPaper; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); }
    function line(a, b, col, lw, dash) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); }
    function arrow(a, b, col, lw) { var L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 2) return; var u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], h = 6 + 2 * lw; line(a, [b[0] - u[0] * h * 0.7, b[1] - u[1] * h * 0.7], col, lw); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] - u[0] * h - u[1] * h * 0.42, b[1] - u[1] * h + u[0] * h * 0.42); ctx.lineTo(b[0] - u[0] * h + u[1] * h * 0.42, b[1] - u[1] * h - u[0] * h * 0.42); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
    function half(m, d, n, col) { m = [m[0] + n[0] * 8, m[1] + n[1] * 8]; var a = [m[0] - d[0] * 18, m[1] - d[1] * 18], b = [m[0] + d[0] * 18, m[1] + d[1] * 18]; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(b[0] - d[0] * 9 + n[0] * 6, b[1] - d[1] * 9 + n[1] * 6); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.stroke(); }
    function draw() {
      K = api.tokens(); var w = cv.w, h = cv.h, nar = w < 560, o = solve(), t = o.t; ctx.clearRect(0, 0, w, h);
      var gw = nar ? w : w * 0.64, gh = nar ? h * 0.44 : h, L = 34, B = 44, topY = 26;
      var x1 = Math.max(30, st.s1 * 1.08), x0 = Math.min(-x1 * 0.12, -st.T * 1.6, o.m - o.rho - 4), k = Math.min((gw - L - 12) / (x1 - x0), (gh - B - topY) / Math.max(20, o.rho * 1.35, x1 * 0.42));
      var ox = L - x0 * k, oy = gh - B, X = function (s, q) { return [ox + s * k, oy - q * k]; };
      // 축
      arrow(X(x0, 0), [X(x1, 0)[0] + 6, oy], K.figInk, 1.2); arrow([ox, oy], [ox, topY - 6], K.figInk, 1.2);
      var span = x1 - x0, sp = span > 160 ? 40 : span > 80 ? 20 : 10, v, q;
      for (v = Math.ceil(x0 / sp) * sp; v <= x1; v += sp) { q = X(v, 0); line(q, [q[0], q[1] + 5], K.figInk, 1); text(String(v).replace('-', '−'), q[0], q[1] + 19, K.figInk, 'center', false, 12); }
      for (v = sp; oy - v * k > topY; v += sp) { q = X(0, v); line([q[0] - 4, q[1]], q, K.figInk, 1); text(String(v), q[0] - 7, q[1] + 4, K.figInk, 'right', false, 12); }
      text('유효 수직 응력 σₙ′ (MPa, 압축이 +)', L + (gw - L) / 2, oy + 37, K.figInk, 'center', false, 12.5); text('전단 응력 τ (MPa)', ox + 8, topY - 10, K.figInk, 'left', false, 12.5);
      // 포락선
      ctx.save(); ctx.beginPath(); ctx.rect(0, topY - 4, gw, oy - topY + 5); ctx.clip();
      var i, tn = Math.tan(st.phi * D), C = 2 * st.T, a0 = st.env === 1 ? Math.max(x0, -C / tn) : -st.T;
      ctx.beginPath(); for (i = 0; i <= 160; i++) { v = a0 + (x1 - a0) * Math.pow(i / 160, 2); q = X(v, st.env === 1 || (st.env === 2 && v > 0) ? C + v * tn : Math.sqrt(Math.max(0, 4 * st.T * (v + st.T)))); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }
      ctx.strokeStyle = K.figBlue; ctx.lineWidth = 2.6; ctx.stroke();
      function circ(m, col, lw, dash, fill) { q = X(m, 0); ctx.beginPath(); ctx.arc(q[0], q[1], o.rho * k, Math.PI, 0); if (fill) { ctx.globalAlpha = 0.5; ctx.fillStyle = fill; ctx.fill(); ctx.globalAlpha = 1; } ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); }
      if (st.P > 0) circ(o.sm, K.figMuted, 1.2, [2, 4]);
      if (st.old) { q = X(x1, st.mu * x1); line(X(0, 0), q, K.figViolet, 1.8, [8, 4]); }
      circ(o.m, o.fail ? K.figRed : K.figGreen, 2.6, null, o.fail ? K.figSoftRed : K.figSoftGreen);
      if (o.fail && st.P > o.Pc + 0.3) circ(t.m, K.figRed, 1.6, [6, 4]);
      if (o.fail) { q = X(t.sn, t.tau); ctx.beginPath(); ctx.arc(q[0], q[1], 5, 0, 7); ctx.fillStyle = K.figRed; ctx.fill(); }
      ctx.restore();
      if (st.old) { q = X(o.one, o.ot); ctx.fillStyle = K.figViolet; ctx.fillRect(q[0] - 5, q[1] - 5, 10, 10); text('묵은 단층', q[0], q[1] - 10, K.figViolet, 'center', true, 12); }
      if (st.P > 0) { arrow([X(o.sm, 0)[0], oy - 10], [X(o.m, 0)[0], oy - 10], K.figAmber, 2.2); text('Pf = ' + n1(st.P), (X(o.sm, 0)[0] + X(o.m, 0)[0]) / 2, oy - 18, K.figAmber, 'center', true, 12); }
      text('σ₃′', X(o.m - o.rho, 0)[0] + 4, oy - 5, K.figInk, 'left', true, 12); text('σ₁′', X(o.m + o.rho, 0)[0] - 4, oy - 5, K.figInk, 'right', true, 12);
      // 블록
      var bx = nar ? w / 2 : w * 0.82, by = nar ? gh + (h - gh) * 0.4 : h * 0.42, s = Math.min(nar ? w * 0.2 : w * 0.085, (nar ? h - gh : h) * 0.2), S = st.v === 1 ? [0, 1] : [1, 0];   // 화면 좌표(y 아래). σ1 방향
      ctx.fillStyle = K.figSoftAmber; ctx.fillRect(bx - s, by - s, 2 * s, 2 * s); ctx.strokeStyle = K.figInk; ctx.lineWidth = 1.5; ctx.strokeRect(bx - s, by - s, 2 * s, 2 * s);
      var vert = st.v === 1, l1 = 40, l3 = 24, up = vert ? l1 : l3, sd = vert ? l3 : l1;
      arrow([bx, by - s - 4 - up], [bx, by - s - 4], K.figInk, vert ? 3.4 : 1.8); arrow([bx, by + s + 4 + up], [bx, by + s + 4], K.figInk, vert ? 3.4 : 1.8);
      arrow([bx - s - 4 - sd, by], [bx - s - 4, by], K.figInk, vert ? 1.8 : 3.4); arrow([bx + s + 4 + sd, by], [bx + s + 4, by], K.figInk, vert ? 1.8 : 3.4);
      text(vert ? 'σ₁' : 'σ₃', bx + 9, by - s - 4 - up + 10, K.figInk, 'left', true, 14); text(vert ? 'σ₃' : 'σ₁', bx + s + 4 + sd - 4, by - 9, K.figInk, 'center', true, 14);
      function plane(beta, sg, col, dash, arr, open) {   // σ1 에서 beta 만큼 돌아간 면
        var a = beta * D * sg, d = [S[0] * Math.cos(a) - S[1] * Math.sin(a), S[0] * Math.sin(a) + S[1] * Math.cos(a)], n = [-d[1], d[0]], l = Math.min(s / Math.max(1e-6, Math.abs(d[0])), s / Math.max(1e-6, Math.abs(d[1]))), A = [bx - d[0] * l, by - d[1] * l], E = [bx + d[0] * l, by + d[1] * l];
        if (open) { var g = open / 2; ctx.beginPath(); ctx.moveTo(A[0] + n[0] * g, A[1] + n[1] * g); ctx.lineTo(E[0] + n[0] * g, E[1] + n[1] * g); ctx.lineTo(E[0] - n[0] * g, E[1] - n[1] * g); ctx.lineTo(A[0] - n[0] * g, A[1] - n[1] * g); ctx.closePath(); ctx.fillStyle = K.figPaper; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); }
        else line(A, E, col, 2.8, dash);
        if (arr) [1, -1].forEach(function (z) { var m = [n[0] * z, n[1] * z], p = slip(S, m); if (p) half([bx, by], p, m, col); });
        if (open && !arr) [1, -1].forEach(function (z) { var p = [bx + d[0] * l * 0.5 + n[0] * z * 6, by + d[1] * l * 0.5 + n[1] * z * 6]; arrow(p, [p[0] + n[0] * z * 22, p[1] + n[1] * z * 22], col, 2); });
      }
      if (st.old) plane(st.b, vert ? 1 : -1, K.figViolet, o.oslip ? null : [7, 4], o.oslip && !o.fail, 0);
      if (o.fail && o.rho > 0) { if (t.kind === 'open') plane(0, 1, K.figRed, null, false, 8); else { plane(t.beta, vert ? -1 : 1, K.figRed, [6, 4], false, 0); plane(t.beta, vert ? 1 : -1, K.figRed, null, true, t.kind === 'hyb' ? 5 : 0); } }
      text(st.v === 2 ? '위에서 본 평면 (σ₂ 가 연직)' : '연직 단면 (σ₂ 는 화면에 수직)', bx, by + s + up + 24, K.figMuted, 'center', false, 12);
      var ln = o.fail && o.rho < 1e-9 ? ['벌어진 틈', '방향은 정해지지 않는다'] : o.fail ? (t.kind === 'open' ? ['벌어진 틈', st.v === 3 ? '수평으로 눕는다' : '연직으로 선다'] : [st.v === 1 ? '정단층' : st.v === 3 ? '역단층' : '주향 이동 단층', st.v === 1 ? '상반이 아래로' : st.v === 3 ? '상반이 위로' : '실선 면은 오른쪽 어긋남, 점선은 왼쪽'])
        : o.oslip && o.one <= 0 ? ['묵은 단층이 벌어진다', '면의 유효 수직 응력이 0 이하'] : o.oslip ? ['묵은 단층이 미끄러진다', st.v === 2 ? '이 면은 오른쪽 어긋남' : st.v === 1 ? '상반이 아래로' : '상반이 위로'] : ['깨지지 않음', st.old ? '점선: 멈춰 있는 묵은 단층' : ''];
      text(ln[0], bx, by + s + up + 46, o.fail ? K.figRed : o.oslip ? K.figViolet : K.figGreen, 'center', true, 14.5); text(ln[1], bx, by + s + up + 65, K.figInk, 'center', false, 12.5);
      var r = 2 * o.rho / st.T; rD.set(n1(2 * o.rho) + ' MPa = ' + n1(r) + 'T' + (r < 4 ? ' (4T 보다 작다)' : r > 4 ? ' (4T 보다 크다)' : ' (= 4T)'));
      rS.set(o.fail ? (Math.abs(o.Pc) < TOL ? '파괴 — 유체압이 0 일 때 꼭 포락선에 닿는다' : o.Pc < 0 ? '파괴 — 유체압이 0 이어도 이미 포락선을 넘는다' : '파괴 — Pf = ' + n1(o.Pc) + ' MPa 에서 포락선에 닿았다') : '안전 — Pf 를 ' + n1(o.Pc - st.P) + ' MPa 더 올리면 닿는다');
      rF.set(kindWord(t, o.rho));
      rO.set(!st.old ? '끔' : 'β = ' + st.b + '°, σₙ′ = ' + n1(o.one) + ', τ = ' + n1(o.ot) + ' MPa → ' + (o.oslip ? (o.one <= 0 ? '벌어진다' : '미끄러진다') : '멈춤 (Pf ' + n1(o.oPc) + ' MPa 에서 ' + (o.ot < 1e-9 ? '벌어짐)' : '미끄러짐)')));
    }
    var mp = function (v) { return n1(v) + ' MPa'; }, sl = {}, busy = false;
    function mk(key, label, a, b, step, f) { sl[key] = api.slider({ id: id + key, label: label, min: a, max: b, step: step, value: st[key], format: f, onInput: function (v) {
      st[key] = v; if (!busy) { busy = true; if (key === 's1' && st.s3 > v) sl.s3.set(v); if (key === 's3' && st.s1 < v) sl.s1.set(v); busy = false; } draw(); } }); }
    mk('s1', 'σ₁', 0, 200, 0.1, mp); mk('s3', 'σ₃', 0, 100, 0.1, mp); mk('P', '공극 유체압 Pf', 0, 100, 0.1, mp); mk('T', '인장 강도 T', 1, 15, 0.5, mp); mk('phi', '내부 마찰각 φ', 20, 45, 1, function (v) { return v + '°'; });
    function radio(items, key) { var g = api.group(), bs = items.map(function (it) { return api.button(it[0], function () { st[key] = it[1]; bs.forEach(function (b, i) { b.setAttribute('aria-pressed', items[i][1] === it[1]); }); draw(); }, { toggle: true, pressed: st[key] === it[1], parent: g }); }); }
    radio([['그리피스', 0], ['쿨롱 (C = 2T)', 1], ['둘을 이은 것', 2]], 'env'); radio([['σ₁ 이 연직', 1], ['σ₂ 가 연직', 2], ['σ₃ 가 연직', 3]], 'v');
    api.button('묵은 단층', function (b) { st.old = !st.old; b.setAttribute('aria-pressed', st.old); draw(); }, { toggle: true });
    mk('b', '묵은 단층의 β', 0, 90, 1, function (v) { return v + '°'; }); mk('mu', '묵은 단층의 마찰 계수 μ', 0.1, 1, 0.05, function (v) { return v.toFixed(2); });
    api.onResize(draw); draw();
  }
});
