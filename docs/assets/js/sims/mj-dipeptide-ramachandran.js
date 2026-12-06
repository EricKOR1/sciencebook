/* 생화학 2 아미노산과 단백질의 구조: 이펩타이드 Ac-X-NHMe 의 φ·ψ 를 돌리며 원자 충돌과 라마찬드란 도표를 함께 본다 (3D + 2D) */
Sims.register('mj-dipeptide-ramachandran', {
  title: '이펩타이드의 φ·ψ 돌리기 — 충돌이 라마찬드란 도표를 만든다',
  caption: '슬라이더로 가운데 잔기의 φ(N–Cα 둘레)와 ψ(Cα–C 둘레)를 돌려 보자. 위는 Ac-X-NHMe 의 공-막대 모형(메틸은 공 하나로 줄임)이고, 판데르발스 접촉 거리보다 가까워진 원자쌍은 빨간 반투명 공으로 표시된다. ' +
    '아래 라마찬드란 도표의 색칠은 같은 모형으로 2° 간격마다 계산한 허용 영역이다(진한 색: 완전 허용, 연한 색: 경계 허용 — 정상 접촉 거리보다 가깝지만 바깥 한계보다는 먼 경우). 도표를 눌러도 (φ, ψ) 가 옮겨 간다. ' +
    'Ala ↔ Gly 를 바꾸면 같은 (φ, ψ) 에서 Cβ 충돌이 생기고 사라지며, Pro 는 고리 때문에 φ 가 −63° ± 15° 로 묶인다. 이 고정 모형에서는 αR (−57°, −47°) 이 C(0)···C(1) 접촉 때문에 \'경계 허용\'으로 나온다(라마찬드란의 고전 계산과 같은 결과). 실제 단백질에서는 N–Cα–C 각이 조금 벌어져(약 111°) αR 이 가장 흔한 자리이다. ' +
    '모형: Pauling–Corey 결합 길이·각(N–Cα–C 109.5°, ω = 180°), Ramachandran–Sasisekharan 의 접촉 거리, 세 결합 이상 떨어진 원자쌍만 판정, Cα 의 H 는 판정에서 뺌. 프롤린 지도는 알라닌 지도를 φ 띠로 자른 단순화이다.',
  init: function (api) {
    var N = 'mj-dipeptide-ramachandran';
    // ── geo.py 를 옮긴 주사슬 기하(Pauling–Corey, Å): NeRF 로 φ·ψ·ω 에서 원자 좌표를 세운다 ──
    var BL = { NCA: 1.47, CAC: 1.53, CN: 1.32, CO: 1.24, NH: 1.00, CACB: 1.53, CAHA: 1.09 };
    var BA = { NCAC: 109.5, CACN: 114.0, CNCA: 123.0, CACO: 121.0, NCACB: 110.5, NCAHA: 109.5 };
    var TOR_CB = -122.6, TOR_HA = 117.0;
    function vsub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
    function vadd(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
    function vmul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
    function vdot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function vcross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function vlen(a) { return Math.sqrt(vdot(a, a)); }
    function vnorm(a) { return vmul(a, 1 / vlen(a)); }
    function vdist(a, b) { return vlen(vsub(a, b)); }
    function place(a, b, c, bond, angle, torsion) {
      var bc = vnorm(vsub(c, b)), n = vnorm(vcross(vsub(b, a), bc)), m = vcross(n, bc);
      var th = angle * Math.PI / 180, ph = torsion * Math.PI / 180;
      var d0 = -bond * Math.cos(th), d1 = bond * Math.sin(th) * Math.cos(ph), d2 = bond * Math.sin(th) * Math.sin(ph);
      return vadd(c, vadd(vmul(bc, d0), vadd(vmul(m, d1), vmul(n, d2))));
    }
    function dihedral(p0, p1, p2, p3) {
      var b0 = vsub(p0, p1), b1 = vnorm(vsub(p2, p1)), b2 = vsub(p3, p2);
      var v = vsub(b0, vmul(b1, vdot(b0, b1))), w = vsub(b2, vmul(b1, vdot(b2, b1)));
      return Math.atan2(vdot(vcross(b1, v), w), vdot(v, w)) * 180 / Math.PI;
    }
    function amideH(prevC, N, CA) {
      var u1 = vnorm(vsub(prevC, N)), u2 = vnorm(vsub(CA, N));
      return vadd(N, vmul(vnorm(vmul(vadd(u1, u2), -1)), BL.NH));
    }
    // angles: [[φ, ψ, ω], …], cb: 잔기별 true(Cβ)/false(글라이신: Hα 두 개)
    function build(angles, cb) {
      var th = (180 - BA.CNCA) * Math.PI / 180;
      var N = [0, 0, 0], CA = [BL.NCA, 0, 0], prevC = [-BL.CN * Math.cos(th), BL.CN * Math.sin(th), 0], res = [];
      for (var k = 0; k < angles.length; k++) {
        var phi = angles[k][0], psi = angles[k][1], omg = angles[k][2];
        var C = place(prevC, N, CA, BL.CAC, BA.NCAC, phi);
        var H = amideH(prevC, N, CA);
        var hasCB = cb == null ? true : (cb instanceof Array ? cb[k] : cb);
        var CB = hasCB ? place(C, N, CA, BL.CACB, BA.NCACB, TOR_CB) : null;
        var HA = place(C, N, CA, BL.CAHA, BA.NCAHA, TOR_HA);
        var HA2 = hasCB ? null : place(C, N, CA, BL.CAHA, BA.NCAHA, TOR_CB);
        var Nn = place(N, CA, C, BL.CN, BA.CACN, psi);
        var O = place(Nn, CA, C, BL.CO, BA.CACO, 180);
        var CAn = place(CA, C, Nn, BL.NCA, BA.CNCA, omg);
        res.push({ N: N, H: H, CA: CA, HA: HA, HA2: HA2, CB: CB, C: C, O: O, Cprev: prevC, Nnext: Nn, CAnext: CAn });
        prevC = C; N = Nn; CA = CAn;
      }
      return res;
    }
    // ── 이펩타이드 Ac-X-NHMe 와 단단한 공 접촉 판정(geo.dipeptide / pair_list / contact) ──
    // Ramachandran & Sasisekharan 의 비결합 접촉 거리(Å): [정상 한계, 바깥 한계]
    var CONTACT = { HH: [2.0, 1.9], HO: [2.4, 2.2], HN: [2.4, 2.2], CH: [2.4, 2.2], OO: [2.7, 2.6], NO: [2.7, 2.6], CO: [2.8, 2.7], NN: [2.7, 2.6], CN: [2.9, 2.8], CC: [3.0, 2.9] };
    function contact(e1, e2) { var k = [e1, e2].sort().join(''); return CONTACT[k]; }
    // 원자 이름(판정용 목록): Cα0 C0 O0 N1 H1(Pro: Cδ) Cα1 Hα1 Cβ1(Gly: Hα2) C1 O1 N2 H2 Cα2
    function dipeptide(phi, psi, kind) {
      var r = build([[phi, psi, 180]], kind !== 'Gly')[0];
      var C0 = r.Cprev, N1 = r.N, CA1 = r.CA;
      var CA0 = place(CA1, N1, C0, BL.CAC, BA.CACN, 180), O0 = place(CA1, N1, C0, BL.CO, 123, 0);
      var at = [['Cα0', 'C', CA0], ['C0', 'C', C0], ['O0', 'O', O0], ['N1', 'N', N1]];
      var bonds = [[0, 1], [1, 2], [1, 3]];
      if (kind === 'Pro') at.push(['Cδ', 'C', vadd(N1, vmul(vnorm(vsub(r.H, N1)), 1.473))]); else at.push(['H1', 'H', r.H]);
      bonds.push([3, 4]);
      at.push(['Cα1', 'C', CA1]); bonds.push([3, 5]);
      at.push(['Hα1', 'H', r.HA]); bonds.push([5, 6]);
      if (kind === 'Gly') at.push(['Hα2', 'H', r.HA2]); else at.push(['Cβ1', 'C', r.CB]);
      bonds.push([5, 7]);
      at.push(['C1', 'C', r.C]); bonds.push([5, 8]);
      at.push(['O1', 'O', r.O]); bonds.push([8, 9]);
      at.push(['N2', 'N', r.Nnext]); bonds.push([8, 10]);
      at.push(['H2', 'H', amideH(r.C, r.Nnext, r.CAnext)]); bonds.push([10, 11]);
      at.push(['Cα2', 'C', r.CAnext]); bonds.push([10, 12]);
      return { atoms: at, bonds: bonds };
    }
    // 세 결합 이상 떨어지고 φ·ψ 에 따라 거리가 변하는 쌍. Hα 는 판정에서 뺀다(geo.py 와 같은 단순화)
    function pairList(kind) {
      var d = dipeptide(-60, -45, kind), at = d.atoms, n = at.length, adj = [], out = [];
      for (var i = 0; i < n; i++) adj.push({});
      d.bonds.forEach(function (b) { adj[b[0]][b[1]] = 1; adj[b[1]][b[0]] = 1; });
      var samp = [[-60, -45], [60, 60], [180, 180], [-120, 120], [0, 0], [90, -90]].map(function (p) { return dipeptide(p[0], p[1], kind).atoms; });
      for (i = 0; i < n; i++) {
        var near = {}; Object.keys(adj[i]).forEach(function (j) { near[j] = 1; Object.keys(adj[j]).forEach(function (k) { near[k] = 1; }); });
        for (var j = i + 1; j < n; j++) {
          if (at[i][0].indexOf('Hα') === 0 || at[j][0].indexOf('Hα') === 0 || near[j]) continue;
          var ds = samp.map(function (a) { return vdist(a[i][2], a[j][2]); });
          if (Math.max.apply(null, ds) - Math.min.apply(null, ds) > 1e-3) out.push([i, j, contact(at[i][1], at[j][1])]);
        }
      }
      return out;
    }
    // 0 = 충돌, 1 = 경계 허용, 2 = 완전 허용. 가장 심한 쌍(정상 한계에 대한 비)과 정상 한계보다 가까운 쌍 목록도 준다
    function judge(atoms, pairs) {
      var state = 2, bad = [], worst = null;
      pairs.forEach(function (p) {
        var d = vdist(atoms[p[0]][2], atoms[p[1]][2]), nl = p[2][0], ol = p[2][1];
        if (d < nl) { bad.push({ i: p[0], j: p[1], d: d, nl: nl, ol: ol, hard: d < ol }); state = Math.min(state, d < ol ? 0 : 1); }
        if (!worst || d / nl < worst.r) worst = { i: p[0], j: p[1], d: d, nl: nl, r: d / nl };
      });
      return { state: state, bad: bad, worst: worst };
    }
    function ramaGrid(kind, step) {
      var base = kind === 'Pro' ? 'Ala' : kind, pairs = pairList(base), n = Math.round(360 / step), M = [];
      for (var b = 0; b < n; b++) {
        var row = [];
        for (var a = 0; a < n; a++) {
          var phi = -180 + (a + 0.5) * step, psi = -180 + (b + 0.5) * step;
          var s = judge(dipeptide(phi, psi, base).atoms, pairs).state;
          if (kind === 'Pro' && Math.abs(phi + 63) > 15) s = 0;   // 고리가 φ 를 −63° ± 15° 로 묶는다
          row.push(s);
        }
        M.push(row);   // M[ψ 행][φ 열]
      }
      return M;
    }
    var STEP = 2, maps = {}, pairsOf = {};
    function mapOf(k) { if (!maps[k]) maps[k] = ramaGrid(k, STEP); return maps[k]; }
    function pairs(k) { var b = k === 'Pro' ? 'Ala' : k; if (!pairsOf[b]) pairsOf[b] = pairList(b); return pairsOf[b]; }
    var st = { kind: 'Ala', phi: -57, psi: -47 };
    var NAMES = { 'Cα0': 'Cα(0)', 'C0': 'C(0)', 'O0': 'O(0)', 'N1': 'N(1)', 'H1': 'H(1)', 'Cδ': 'Cδ', 'Cα1': 'Cα(1)', 'Hα1': 'Hα', 'Cβ1': 'Cβ', 'Hα2': 'Hα', 'C1': 'C(1)', 'O1': 'O(1)', 'N2': 'N(2)', 'H2': 'H(2)', 'Cα2': 'Cα(2)' };
    var rA = api.readout('(φ, ψ)'), rS = api.readout('판정'), rW = api.readout('가장 가까운 쌍');
    var gk = api.group();
    var kb = {};
    [['Ala', 'Ac-Ala-NHMe'], ['Gly', 'Ac-Gly-NHMe'], ['Pro', 'Ac-Pro-NHMe']].forEach(function (p) {
      kb[p[0]] = api.button(p[1], function () { setKind(p[0]); }, { parent: gk, primary: p[0] === 'Ala' });
    });
    var sPhi = api.slider({ id: N + '-phi', label: 'φ', min: -180, max: 180, step: 1, value: st.phi, format: function (v) { return v + '°'; }, onInput: function (v) { st.phi = clampPhi(v); if (st.phi !== v) { sPhi.input.value = st.phi; } redraw(); } });
    var sPsi = api.slider({ id: N + '-psi', label: 'ψ', min: -180, max: 180, step: 1, value: st.psi, format: function (v) { return v + '°'; }, onInput: function (v) { st.psi = v; redraw(); } });
    var PRE = [['αR', -57, -47], ['β', -139, 135], ['PPII', -75, 145], ['αL', 57, 47], ['(0, 0)', 0, 0]];
    var gp = api.group();
    PRE.forEach(function (p) { api.button(p[0] + (p[0][0] === '(' ? '' : ' (' + p[1] + ', ' + p[2] + ')'), function () { go(p[1], p[2]); }, { parent: gp }); });
    function clampPhi(v) { return st.kind === 'Pro' ? Math.max(-78, Math.min(-48, v)) : v; }
    function go(phi, psi) { sPsi.set(psi); sPhi.set(clampPhi(phi)); }
    function setKind(k) {
      st.kind = k;
      Object.keys(kb).forEach(function (q) { kb[q].className = 'sim-btn' + (q === k ? ' primary' : ''); });
      sPhi.input.min = k === 'Pro' ? -78 : -180; sPhi.input.max = k === 'Pro' ? -48 : 180;
      go(st.phi, st.psi);
    }
    // 판정은 프롤린도 알라닌 원자 목록으로(지도와 같게), 그림에는 Cδ·Cγ 고리를 그린다
    function judgeNow() { var b = st.kind === 'Pro' ? 'Ala' : st.kind; return judge(dipeptide(st.phi, st.psi, b).atoms, pairs(st.kind)); }
    var EC = function (T, e) { return e === 'O' ? T.figRed : e === 'N' ? T.figBlue : e === 'H' ? (T.dark ? T.figInk : T.figPanel) : T.figMuted; };
    var ER = { C: 0.36, N: 0.34, O: 0.34, H: 0.22 };
    var center = [0, 0, 0];
    var sc = api.scene3d({
      yaw: 0.0, pitch: 0.3, dist: 22, scale: 0.12, label: 'Ac-X-NHMe 이펩타이드 공-막대 모형과 충돌하는 원자쌍',
      aspect: function (w) { return w < 560 ? 0.8 : 0.5; },
      draw: function (g, T) {
        var d = dipeptide(st.phi, st.psi, st.kind), at = d.atoms, J = judgeNow();
        // 가운데 잔기에 고정한 틀: x = N(1)→C(1), y = 그 가운데에서 Cα(1) 쪽. φ 는 왼쪽, ψ 는 오른쪽 토막을 돌린다
        var n1 = at[3][2], c1 = at[8][2], mid = vmul(vadd(n1, c1), 0.5);
        var ex = vnorm(vsub(c1, n1)), ey = vsub(at[5][2], mid); ey = vnorm(vsub(ey, vmul(ex, vdot(ey, ex)))); var ez = vcross(ex, ey);
        var P = at.map(function (a) { var q = vsub(a[2], mid); return [vdot(q, ex), vdot(q, ey) + 0.4, vdot(q, ez)]; });
        d.bonds.forEach(function (b) { g.line(P[b[0]], P[b[1]], T.figInk, { width: 3 }); });
        if (st.kind === 'Pro') {   // 고리: Cα1–Cβ–Cγ–Cδ–N1 (Cγ 는 엔벨로프 어림)
          var cb = P[7], cd = P[4], mid = vmul(vadd(cb, cd), 0.5), out = vnorm(vsub(mid, vmul(vadd(P[3], P[5]), 0.5)));
          var cg = vadd(mid, vmul(out, 0.75));
          g.line(cb, cg, T.figInk, { width: 3 }); g.line(cg, cd, T.figInk, { width: 3 });
          g.sphere(cg, ER.C, T.figAmber, { outline: true });
          g.text(vadd(cg, [0, 0.55, 0]), 'Cγ', { size: 11, color: T.figMuted });
        }
        var hot = {};
        J.bad.forEach(function (b) { hot[b.i] = hot[b.i] || b.hard; hot[b.j] = hot[b.j] || b.hard; });
        at.forEach(function (a, i) {
          var col = (i === 7 && st.kind !== 'Gly') || (i === 4 && st.kind === 'Pro') ? T.figAmber : EC(T, a[1]);
          g.sphere(P[i], ER[a[1]], col, { outline: true });
        });
        J.bad.forEach(function (b) {
          [b.i, b.j].forEach(function (i) { g.sphere(P[i], 0.85, T.figRed, { alpha: b.hard ? 0.38 : 0.2, flat: true }); });
          g.line(P[b.i], P[b.j], T.figRed, { width: 2, dash: [4, 3] });
        });
        [[1, 'C'], [3, 'N'], [5, 'Cα'], [8, 'C'], [10, 'N']].forEach(function (q) { g.text(vadd(P[q[0]], [0, -0.62, 0]), q[1], { size: 11, color: T.figMuted }); });
        g.text(vadd(P[7], [0, 0.6, 0]), st.kind === 'Gly' ? 'Hα' : 'Cβ', { size: 12, bold: true, color: T.figAmber });
        // φ, ψ 축 표시
        var m1 = vmul(vadd(P[3], P[5]), 0.5), m2 = vmul(vadd(P[5], P[8]), 0.5);
        g.text(vadd(m1, [0, 0.7, 0]), 'φ', { size: 15, bold: true, color: T.figGreen });
        g.text(vadd(m2, [0, 0.7, 0]), 'ψ', { size: 15, bold: true, color: T.figViolet });
      },
    });
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.12 : 0.5; }, label: '라마찬드란 도표와 현재 (φ, ψ) 점' });
    var ctx = cv.ctx, box = null;
    function txt(t, x, y, al, col, bold, size) { ctx.fillStyle = col; ctx.textAlign = al || 'center'; ctx.font = (bold ? '600 ' : '') + (size || 12) + 'px ' + api.tokens().fontBody; ctx.fillText(t, x, y); }
    function draw2d() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      ctx.clearRect(0, 0, W, H);
      var side = Math.min(narrow ? W - 70 : H - 60, narrow ? H - 110 : W * 0.5);
      var x0 = narrow ? 50 : Math.max(56, W * 0.08), y0 = 14;
      box = { x0: x0, y0: y0, s: side };
      var M = mapOf(st.kind), n = M.length, cell = side / n;
      ctx.fillStyle = T.figPanel; ctx.fillRect(x0, y0, side, side);
      for (var b = 0; b < n; b++) for (var a = 0; a < n; a++) {
        var s = M[b][a]; if (!s) continue;
        ctx.fillStyle = T.figBlue; ctx.globalAlpha = s === 2 ? 1 : 0.35;
        var xa = Math.round(x0 + a * cell), xb = Math.round(x0 + (a + 1) * cell), ya = Math.round(y0 + side - (b + 1) * cell), yb = Math.round(y0 + side - b * cell);
        ctx.fillRect(xa, ya, xb - xa, yb - ya);
      }
      ctx.globalAlpha = 1;
      if (st.kind === 'Pro') { ctx.strokeStyle = T.figAmber; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2; ctx.strokeRect(x0 + (102 / 360) * side, y0, (30 / 360) * side, side); ctx.setLineDash([]); }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(x0, y0, side, side);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.8;
      [-90, 0, 90].forEach(function (v) {
        var p = x0 + (v + 180) / 360 * side, q = y0 + side - (v + 180) / 360 * side;
        ctx.beginPath(); ctx.moveTo(p, y0); ctx.lineTo(p, y0 + side); ctx.moveTo(x0, q); ctx.lineTo(x0 + side, q); ctx.stroke();
      });
      [-180, -90, 0, 90, 180].forEach(function (v) {
        txt(String(v), x0 + (v + 180) / 360 * side, y0 + side + 15, 'center', T.figMuted, false, 11);
        txt(String(v), x0 - 5, y0 + side - (v + 180) / 360 * side + 4, 'right', T.figMuted, false, 11);
      });
      txt('φ (°)', x0 + side / 2, y0 + side + 31, 'center', T.figInk, true, 12);
      ctx.save(); ctx.translate(x0 - 36, y0 + side / 2); ctx.rotate(-Math.PI / 2); txt('ψ (°)', 0, 0, 'center', T.figInk, true, 12); ctx.restore();
      function XY(phi, psi) { return [x0 + (phi + 180) / 360 * side, y0 + side - (psi + 180) / 360 * side]; }
      PRE.forEach(function (p) { if (p[0][0] === '(') return; var q = XY(p[1], p[2]); ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(q[0], q[1], 2.6, 0, 7); ctx.fill(); txt(p[0], q[0] + 6, q[1] - 5, 'left', T.figInk, true, 11); });
      var c = XY(st.phi, st.psi), J = judgeNow();
      var col = J.state === 2 ? T.figGreen : J.state === 1 ? T.figAmber : T.figRed;
      ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(c[0], y0); ctx.lineTo(c[0], y0 + side); ctx.moveTo(x0, c[1]); ctx.lineTo(x0 + side, c[1]); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = col; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(c[0], c[1], 7, 0, 7); ctx.fill(); ctx.stroke();
      // 범례·설명
      var lx = narrow ? x0 : x0 + side + 26, ly = narrow ? y0 + side + 50 : y0 + 10;
      var LG = [[T.figBlue, '완전 허용', 1], [T.figBlue, '경계 허용', 0.35], [T.figPanel, '충돌(금지)', 1]];
      LG.forEach(function (l, i) {
        var xx = narrow ? lx + i * ((W - lx) / 3) : lx, yy = narrow ? ly : ly + i * 22;
        ctx.fillStyle = T.figPanel; ctx.fillRect(xx, yy - 10, 16, 12); ctx.fillStyle = l[0]; ctx.globalAlpha = l[2]; ctx.fillRect(xx, yy - 10, 16, 12); ctx.globalAlpha = 1; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(xx, yy - 10, 16, 12);
        txt(l[1], xx + 22, yy, 'left', T.figInk, false, 12);
      });
      if (!narrow) {
        var f = [0, 0, 0]; M.forEach(function (r) { r.forEach(function (s) { f[s]++; }); });
        var tot = n * n;
        txt(st.kind === 'Pro' ? 'Ac-Pro-NHMe' : st.kind === 'Gly' ? 'Ac-Gly-NHMe' : 'Ac-Ala-NHMe', lx, ly + 84, 'left', T.figInk, true, 13);
        txt('완전 허용 ' + (100 * f[2] / tot).toFixed(1) + ' %', lx, ly + 106, 'left', T.figMuted, false, 12);
        txt('완전 + 경계 ' + (100 * (f[1] + f[2]) / tot).toFixed(1) + ' %', lx, ly + 124, 'left', T.figMuted, false, 12);
        if (st.kind === 'Pro') txt('주황 점선: φ = −63° ± 15°', lx, ly + 146, 'left', T.figAmber, false, 12);
        if (st.kind === 'Gly') txt('Cβ 가 없어 αL·오른쪽 반이 열린다', lx, ly + 146, 'left', T.figMuted, false, 12);
      }
    }
    function nm(i, kind) { return NAMES[dipeptide(0, 0, kind).atoms[i][0]]; }
    function readouts() {
      var J = judgeNow();
      rA.set('(' + st.phi + '°, ' + st.psi + '°)');
      rS.set(J.state === 2 ? '완전 허용' : J.state === 1 ? '경계 허용(약간 가까움)' : '충돌 — 금지 (' + J.bad.filter(function (b) { return b.hard; }).length + '쌍)');
      var w = J.worst;
      rW.set(w ? nm(w.i, st.kind) + '···' + nm(w.j, st.kind) + ' ' + (w.d / 10).toFixed(3) + ' nm (접촉 ' + (w.nl / 10).toFixed(2) + ')' : '–');
    }
    cv.canvas.addEventListener('click', function (e) {
      if (!box) return;
      var r = cv.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (x < box.x0 || x > box.x0 + box.s || y < box.y0 || y > box.y0 + box.s) return;
      go(Math.round((x - box.x0) / box.s * 360 - 180), Math.round((box.y0 + box.s - y) / box.s * 360 - 180));
    });
    function redraw() { sc.redraw(); draw2d(); readouts(); }
    api.onResize(draw2d); api.onTheme(draw2d);
    redraw();
  },
});
