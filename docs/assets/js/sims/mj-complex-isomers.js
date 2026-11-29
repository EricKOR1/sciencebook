/* 무기화학 7 배위 화학 Ⅰ: 착물 이성질체 3D 탐색기 — 조성을 고르면 회전군으로 입체 이성질체를 모두 세어 보여 주고,
   거울상을 옆에 놓거나 포개어 돌려 보며 카이랄 여부를 확인한다. Δ/Λ 는 두 킬레이트가 이루는 꼬인 직선의 나선 방향(IUPAC)으로 판정한다. */
Sims.register('mj-complex-isomers', {
  title: '착물 이성질체 3D 탐색기 — 돌려서 겹치면 같은 것',
  caption: '조성을 고르면 그 조성의 입체 이성질체가 모두 단추로 나온다. 개수는 실행할 때마다 팔면체의 회전 24개(평면 사각형·사면체는 그 다면체의 회전)로 배치를 묶어 직접 센 것으로, 본문 ⑧의 표와 같다. 단추를 눌러 모형을 끌어 돌려 보고, ‘거울상 옆에 놓기’로 거울에 비친 모습을 띄운 뒤 ‘겹쳐 보기’를 켜고 x·y·z축 90° 회전 단추로 거울상을 돌려 원래 모형과 포개어 보자. 빨간 고리는 리간드가 어긋난 자리이다. 어떤 회전으로 완전히 겹치면 카이랄하지 않고, 24개 회전 어느 것으로도 겹치지 않으면 카이랄하다(‘겹치는 회전 찾기’). 킬레이트가 둘 이상이면 Δ/Λ를 함께 적고, C₃ 축이 있으면 ‘C₃ 축으로 보기’로 가까운 꼭짓점 → 먼 꼭짓점의 감김 방향을 화살표로 본다. 결합 길이는 모두 같게, 킬레이트 고리의 주름은 무시했다.',
  init: function (api) {
    // ── 자리와 대칭 조작(화학 좌표: z 위) ──
    var s3 = 1 / Math.sqrt(3);
    var GEO = {
      oct: { name: '팔면체', sites: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], lbl: ['+x', '−x', '+y', '−y', '+z', '−z'] },
      sq: { name: '평면 사각형', sites: [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, -1, 0]], lbl: ['+x', '+y', '−x', '−y'] },
      tet: { name: '사면체', sites: [[s3, s3, s3], [-s3, -s3, s3], [-s3, s3, -s3], [s3, -s3, -s3]], lbl: ['1', '2', '3', '4'] },
    };
    var FORMULAS = [
      ['oct', 'MA₅B', 'AAAAAB', []], ['oct', 'MA₄B₂', 'AAAABB', []], ['oct', 'MA₄BC', 'AAAABC', []], ['oct', 'MA₃B₃', 'AAABBB', []],
      ['oct', 'MA₃B₂C', 'AAABBC', []], ['oct', 'MA₃BCD', 'AAABCD', []], ['oct', 'MA₂B₂C₂', 'AABBCC', []], ['oct', 'MA₂B₂CD', 'AABBCD', []],
      ['oct', 'MA₂BCDE', 'AABCDE', []], ['oct', 'MABCDEF', 'ABCDEF', []],
      ['oct', 'M(AA)B₄', 'BBBB', ['AA']], ['oct', 'M(AA)₂B₂', 'BB', ['AA', 'AA']], ['oct', 'M(AA)₂BC', 'BC', ['AA', 'AA']],
      ['oct', 'M(AA)₃', '', ['AA', 'AA', 'AA']], ['oct', 'M(AB)₃', '', ['AB', 'AB', 'AB']], ['oct', 'M(AA)B₂C₂', 'BBCC', ['AA']],
      ['oct', 'M(AB)₂C₂', 'CC', ['AB', 'AB']],
      ['sq', 'MA₂B₂', 'AABB', []], ['sq', 'MA₂BC', 'AABC', []], ['sq', 'MABCD', 'ABCD', []],
      ['tet', 'MA₂B₂', 'AABB', []], ['tet', 'MA₂BC', 'AABC', []], ['tet', 'MABCD', 'ABCD', []],
    ];
    function det3(m) { return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]); }
    function mv(m, v) { return [m[0][0] * v[0] + m[0][1] * v[1] + m[0][2] * v[2], m[1][0] * v[0] + m[1][1] * v[1] + m[1][2] * v[2], m[2][0] * v[0] + m[2][1] * v[1] + m[2][2] * v[2]]; }
    function mm(a, b) { var r = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) for (var k = 0; k < 3; k++) r[i][j] += a[i][k] * b[k][j]; return r; }
    function tr(a) { return [[a[0][0], a[1][0], a[2][0]], [a[0][1], a[1][1], a[2][1]], [a[0][2], a[1][2], a[2][2]]]; }
    var SIGNED = [];
    [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].forEach(function (p) {
      for (var s = 0; s < 8; s++) {
        var m = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
        for (var i = 0; i < 3; i++) m[i][p[i]] = (s >> i) & 1 ? -1 : 1;
        SIGNED.push(m);
      }
    });
    function close(a, b) { return Math.abs(a[0] - b[0]) < 1e-6 && Math.abs(a[1] - b[1]) < 1e-6 && Math.abs(a[2] - b[2]) < 1e-6; }
    function permOf(m, sites) {
      var p = [];
      for (var i = 0; i < sites.length; i++) {
        var w = mv(m, sites[i]), k = -1;
        for (var j = 0; j < sites.length; j++) if (close(w, sites[j])) k = j;
        if (k < 0) return null;
        p.push(k);
      }
      return p;
    }
    Object.keys(GEO).forEach(function (k) {
      var G = GEO[k]; G.ops = [];
      SIGNED.forEach(function (m) { var p = permOf(m, G.sites); if (p) G.ops.push({ m: m, p: p, det: det3(m) }); });
      G.rot = G.ops.filter(function (o) { return o.det > 0; });
      G.improper = G.ops.filter(function (o) { return o.det < 0; })[0];
      G.cis = [];
      for (var i = 0; i < G.sites.length; i++) for (var j = 0; j < G.sites.length; j++) {
        var d = G.sites[i][0] * G.sites[j][0] + G.sites[i][1] * G.sites[j][1] + G.sites[i][2] * G.sites[j][2];
        if (i !== j && d > -0.9) G.cis.push([i, j]);
      }
    });
    // ── 배치: { lab: [...], ed: [[type, i, j], ...] } ──
    function apply(p, c) {
      var lab = []; for (var i = 0; i < c.lab.length; i++) lab[p[i]] = c.lab[i];
      var ed = c.ed.map(function (e) { var a = p[e[1]], b = p[e[2]]; if (e[0][0] === e[0][1] && a > b) { var t = a; a = b; b = t; } return [e[0], a, b]; });
      return { lab: lab, ed: ed };
    }
    function key(c) { return c.lab.join(',') + '|' + c.ed.map(function (e) { return e.join(':'); }).sort().join(';'); }
    function canon(G, c) { var best = null, bk = null; G.rot.forEach(function (o) { var d = apply(o.p, c), k = key(d); if (bk === null || k < bk) { bk = k; best = d; } }); return { c: best, k: bk }; }
    function uniqPerms(str) {
      var out = {}, a = str.split('');
      (function rec(pre, rest) {
        if (!rest.length) { out[pre.join('')] = 1; return; }
        for (var i = 0; i < rest.length; i++) { if (i && rest[i] === rest[i - 1]) continue; rec(pre.concat(rest[i]), rest.slice(0, i).concat(rest.slice(i + 1))); }
      })([], a.sort());
      return Object.keys(out);
    }
    function enumerate(G, mono, chel) {
      var seen = {}, list = [], n = chel.length, N = G.sites.length;
      var monos = uniqPerms(mono);
      (function rec(k, used, edges) {
        if (k === n) {
          var free = []; for (var v = 0; v < N; v++) if (used.indexOf(v) < 0) free.push(v);
          monos.forEach(function (ms) {
            var lab = [], ed = [];
            edges.forEach(function (e, t) { var ty = chel[t]; lab[e[0]] = ty[0].toLowerCase(); lab[e[1]] = ty[1].toLowerCase(); var a = e[0], b = e[1]; if (ty[0] === ty[1] && a > b) { a = e[1]; b = e[0]; } ed.push([ty, a, b]); });
            free.forEach(function (v, i) { lab[v] = ms[i]; });
            var cc = canon(G, { lab: lab, ed: ed });
            if (!seen[cc.k]) { seen[cc.k] = 1; list.push(cc.c); }
          });
          return;
        }
        G.cis.forEach(function (e) { if (used.indexOf(e[0]) < 0 && used.indexOf(e[1]) < 0) rec(k + 1, used.concat(e), edges.concat([e])); });
      })(0, [], []);
      return list;
    }
    function mirrorOf(G, c) { return apply(G.improper.p, c); }
    function isChiral(G, c) { return canon(G, mirrorOf(G, c)).k !== canon(G, c).k; }
    function stabilizer(G, c) { var k = key(c); return G.ops.filter(function (o) { return key(apply(o.p, c)) === k; }); }
    function pointGroup(G, c) {
      var S = stabilizer(G, c), n = S.length, cnt = {};
      S.forEach(function (o) {
        var t = o.m[0][0] + o.m[1][1] + o.m[2][2], ty = o.det > 0 ? { 3: 'E', '-1': 'C2', 0: 'C3', 1: 'C4' }[t] : { '-3': 'i', 1: 's', '-1': 'S4', 0: 'S6' }[t];
        cnt[ty] = (cnt[ty] || 0) + 1;
      });
      var g = function (t) { return cnt[t] || 0; };
      if (n === 48) return 'Oh'; if (n === 24) return g('C4') ? 'O' : (g('i') ? 'Th' : 'Td'); if (n === 16) return 'D4h';
      if (n === 12) return 'D3d';
      if (n === 8) return g('C4') ? 'C4v' : (g('i') ? 'D2h' : 'D2d');
      if (n === 6) return g('s') === 3 ? 'C3v' : (g('C2') === 3 ? 'D3' : 'S6');
      if (n === 4) return g('i') ? 'C2h' : (g('s') === 2 ? 'C2v' : (g('C2') === 3 ? 'D2' : (g('C4') ? 'C4' : 'S4')));
      if (n === 3) return 'C3'; if (n === 2) return g('i') ? 'Ci' : (g('s') ? 'Cs' : 'C2'); return 'C1';
    }
    function pgText(s) { var map = { 1: '₁', 2: '₂', 3: '₃', 4: '₄', h: 'ₕ', v: 'ᵥ', s: 'ₛ', i: 'ᵢ', d: 'd' }; return s[0] + s.slice(1).split('').map(function (ch) { return map[ch] || ch; }).join(''); }
    function helicity(G, c) {
      if (c.ed.length < 2) return null;
      var sg = null, P = G.sites;
      for (var a = 0; a < c.ed.length; a++) for (var b = a + 1; b < c.ed.length; b++) {
        var e1 = c.ed[a], e2 = c.ed[b];
        var u = sub(P[e1[2]], P[e1[1]]), w = sub(P[e2[2]], P[e2[1]]);
        var p1 = mid(P[e1[1]], P[e1[2]]), p2 = mid(P[e2[1]], P[e2[2]]);
        var val = dot(u, w) * dot(cross(u, w), sub(p2, p1));
        if (Math.abs(val) < 1e-9) continue;
        sg = val < 0 ? 'Δ' : 'Λ';   // 오른손 나선(Δ)이면 음수
      }
      return sg;
    }
    function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
    function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]; }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function transPairs(G, c) {
      if (G !== GEO.oct || c.ed.length) return null;
      var out = []; for (var k = 0; k < 3; k++) out.push([c.lab[2 * k], c.lab[2 * k + 1]].sort().join(''));
      return '⟨' + out.sort().join(', ') + '⟩';
    }
    function c3Axis(G, c) {
      var S = stabilizer(G, c), ax = null;
      S.forEach(function (o) {
        if (o.det > 0 && o.m[0][0] + o.m[1][1] + o.m[2][2] === 0 && !ax) {
          [[1, 1, 1], [1, 1, -1], [1, -1, 1], [-1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1], [-1, -1, -1]].forEach(function (v) { if (!ax && close(mv(o.m, v), v)) ax = v; });
        }
      });
      return ax;
    }
    window.__mjComplexIsomers = { GEO: GEO, FORMULAS: FORMULAS, enumerate: enumerate, isChiral: isChiral, pointGroup: pointGroup, helicity: helicity };

    // ── 상태 ──
    var st = { f: 1, list: [], info: [], sel: 0, mirror: false, overlay: false, R: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], anim: null, c3: null };
    var I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    // 화학 좌표 → 화면 장면 좌표 (x_s, y_s, z_s) = (y, z, x)  (고유 회전)
    function S3(v) { return [v[1], v[2], v[0]]; }
    var L = 1.55;
    function colorOf(T, l) {
      return { A: T.figRed, B: T.figBlue, C: T.figGreen, D: T.figAmber, E: T.figViolet, F: T.figTeal, a: T.figViolet, b: T.figTeal }[l] || T.figMuted;
    }
    function drawComplex(g, T, G, c, R, off, alpha, withLabels, highlight, arrowsAxis) {
      var P = G.sites.map(function (v) { var w = mv(R, v); return [w[0] * L, w[1] * L, w[2] * L]; });
      var o = S3(off);
      function at(p) { var q = S3(p); return [q[0] + o[0], q[1] + o[1], q[2] + o[2]]; }
      if (withLabels) {
        for (var i = 0; i < P.length; i++) for (var j = i + 1; j < P.length; j++) {
          var d = dot(G.sites[i], G.sites[j]);
          if ((G === GEO.oct && Math.abs(d) < 1e-6) || (G === GEO.sq && Math.abs(d) < 1e-6) || G === GEO.tet) g.line(at(P[i]), at(P[j]), T.figLine, { width: 1, dash: [3, 4], alpha: 0.7 });
        }
      }
      g.sphere(at([0, 0, 0]), 0.42, T.figMuted, { label: 'M', alpha: alpha });
      P.forEach(function (p, i) {
        g.line(at([0, 0, 0]), at(p), T.figInk, { width: 2.5, alpha: alpha });
        var l = c.lab[i];
        g.sphere(at(p), l === l.toLowerCase() ? 0.3 : 0.36, colorOf(T, l), { label: l.toUpperCase(), alpha: alpha, labelColor: T.figPaper });
        if (highlight && highlight[i]) g.circle(at(p), 0.5, S3([1, 1, 1]), T.figRed, { width: 3 });
        if (withLabels) { var q = [p[0] * 1.32, p[1] * 1.32, p[2] * 1.32]; g.text(at(q), G.lbl[i], { color: T.figMuted, size: 12 }); }
      });
      c.ed.forEach(function (e) {
        var a = P[e[1]], b = P[e[2]], m = mid(a, b), n = Math.hypot(m[0], m[1], m[2]) || 1, k = (n + 0.55) / n;
        var ctl = [m[0] * k, m[1] * k, m[2] * k], pts = [];
        var A = a, B = b;
        if (arrowsAxis) { if (dot(a, arrowsAxis) < dot(b, arrowsAxis)) { A = a; B = b; } else { A = b; B = a; } }
        for (var t = 0; t <= 16; t++) {
          var s = t / 16, u = 1 - s;
          pts.push(at([u * u * A[0] + 2 * u * s * ctl[0] + s * s * B[0], u * u * A[1] + 2 * u * s * ctl[1] + s * s * B[1], u * u * A[2] + 2 * u * s * ctl[2] + s * s * B[2]]));
        }
        g.path(pts, T.figViolet, { width: 6, alpha: alpha * 0.85 });
        if (arrowsAxis) g.arrow(pts[9], pts[12], T.figInk, { width: 2.5, head: 11 });
      });
    }
    var S = api.scene3d({
      yaw: 0.55, pitch: 0.3, dist: 12, scale: 0.13, label: '착물 이성질체 입체 모형',
      aspect: function (w) { return w < 560 ? 1.0 : 0.56; },
      draw: function (g, T) {
        var F = FORMULAS[st.f], G = GEO[F[0]], c = st.list[st.sel];
        if (!c) return;
        var mirC = mirrorOf(G, c);
        var axis = st.c3;
        if (!st.mirror) { drawComplex(g, T, G, c, I3, [0, 0, 0], 1, true, null, axis); return; }
        if (st.overlay) {
          var Rm = st.anim ? st.anim.cur : st.R;
          var mis = mismatch(G, c, mirC, st.anim ? null : st.R);
          drawComplex(g, T, G, c, I3, [0, 0, 0], 1, true, mis, null);
          drawComplex(g, T, G, mirC, Rm, [0, 0, 0], 0.42, false, null, null);
        } else {
          drawComplex(g, T, G, c, I3, [0, -1.9, 0], 1, true, null, null);
          // 거울: 화학 y = 0 면(화면의 세로면). 거울상은 y → −y 반사로 만든 배치를 그대로 그린다.
          var refl = reflectY(G, c);
          drawComplex(g, T, G, refl, I3, [0, 1.9, 0], 1, true, null, null);
          var h = 2.3; g.poly([S3([-h, 0, -h]), S3([h, 0, -h]), S3([h, 0, h]), S3([-h, 0, h])], T.figSoftTeal, { alpha: 0.35, stroke: T.figTeal });
          g.text(S3([0, 0, h + 0.3]), '거울', { color: T.figTeal, size: 12 });
        }
      },
    });
    function reflectY(G, c) {
      var m = [[1, 0, 0], [0, -1, 0], [0, 0, 1]], p = permOf(m, G.sites);
      if (!p) p = G.improper.p;   // (사면체 등) 그 다면체를 보존하는 다른 반사
      return apply(p, c);
    }
    function mismatch(G, c, mirC, R) {
      if (!R) return null;
      var p = permOf(R, G.sites); if (!p) return null;
      var d = apply(p, mirC), out = [], bad = 0;
      for (var i = 0; i < c.lab.length; i++) { out[i] = d.lab[i] !== c.lab[i]; if (out[i]) bad++; }
      var ek = function (x) { return x.ed.map(function (e) { return e.join(':'); }).sort().join(';'); };
      st.lastBad = bad + (ek(d) !== ek(c) && !bad ? 1 : 0);
      st.edgeBad = ek(d) !== ek(c);
      return out;
    }

    // ── 조작 ──
    var lab = api.el('label'); lab.setAttribute('for', 'mj-complex-isomers-f');
    lab.appendChild(api.el('span', null, '조성 '));
    var sel = api.el('select'); sel.id = 'mj-complex-isomers-f';
    ['oct', 'sq', 'tet'].forEach(function (gk) {
      var og = document.createElement('optgroup'); og.label = GEO[gk].name;
      FORMULAS.forEach(function (F, i) { if (F[0] !== gk) return; var o = api.el('option', null, GEO[gk].name + ' ' + F[1]); o.value = i; og.appendChild(o); });
      sel.appendChild(og);
    });
    sel.value = st.f;
    sel.addEventListener('change', function () { setFormula(+sel.value); });
    lab.appendChild(sel); api.controls.appendChild(lab);
    var chips = api.group();
    var gb = api.group();
    var bMir = api.button('거울상 옆에 놓기', function () { st.mirror = !st.mirror; if (!st.mirror) st.overlay = false; st.c3 = null; st.R = I3; refresh(); }, { toggle: true, parent: gb });
    var bOv = api.button('겹쳐 보기', function () { st.mirror = true; st.overlay = !st.overlay; st.c3 = null; st.R = I3; refresh(); }, { toggle: true, parent: gb });
    var bC3 = api.button('C₃ 축으로 보기', function () { toggleC3(); }, { toggle: true, parent: gb });
    var gr = api.group();
    var rotBtns = [['x', [1, 0, 0]], ['y', [0, 1, 0]], ['z', [0, 0, 1]]].map(function (a) {
      return api.button('거울상을 ' + a[0] + '축 둘레로 90°', function () { rotateMirror(a[1]); }, { parent: gr });
    });
    var bFind = api.button('겹치는 회전 찾기', function () { findRotation(); }, { primary: true, parent: gr });
    var rN = api.readout('입체 이성질체 '), rA = api.readout('카이랄하지 않은 것 / 거울상 쌍 '), rG = api.readout('기하 이성질체 '), rS = api.readout('선택 '), rO = api.readout('겹침 ');

    function setFormula(i) {
      st.f = i; var F = FORMULAS[i], G = GEO[F[0]];
      st.list = enumerate(G, F[2], F[3]);
      // 카이랄하지 않은 것 먼저, 거울상 쌍은 나란히
      var used = {}, ordered = [];
      st.list.forEach(function (c) { if (!isChiral(G, c)) ordered.push({ c: c, pair: null }); });
      st.list.forEach(function (c) {
        if (!isChiral(G, c) || used[key(c)]) return;
        var mk = canon(G, mirrorOf(G, c)).k, m = null;
        st.list.forEach(function (d) { if (key(d) === mk) m = d; });
        used[key(c)] = used[mk] = 1;
        var h1 = helicity(G, c);
        if (h1 === 'Λ') { var t = c; c = m; m = t; }
        ordered.push({ c: c, pair: 'a' }); ordered.push({ c: m, pair: 'b' });
      });
      st.list = ordered.map(function (o) { return o.c; });
      st.info = ordered;
      st.sel = 0; st.mirror = false; st.overlay = false; st.c3 = null; st.R = I3;
      chips.innerHTML = '';
      var num = 0;
      ordered.forEach(function (o, k) {
        if (o.pair !== 'b') num++;
        var c = o.c, hl = helicity(G, c);
        var t = String(num) + (o.pair ? (hl ? ' ' + hl : (o.pair === 'a' ? ' (가)' : ' (나)')) : '') + ' · ' + pgText(pointGroup(G, c));
        var b = api.button(t, function () { st.sel = k; st.mirror = false; st.overlay = false; st.c3 = null; st.R = I3; refresh(); }, { toggle: true, parent: chips });
        b.setAttribute('data-k', k);
      });
      var ach = ordered.filter(function (o) { return !o.pair; }).length, pairs = (ordered.length - ach) / 2;
      rN.set(ordered.length + '가지');
      rA.set(ach + ' / ' + pairs);
      rG.set((ach + pairs) + '가지');
      refresh();
    }
    function refresh() {
      var F = FORMULAS[st.f], G = GEO[F[0]], c = st.list[st.sel], o = st.info[st.sel];
      [].forEach.call(chips.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-k') === st.sel ? 'true' : 'false'); });
      bMir.setAttribute('aria-pressed', st.mirror && !st.overlay ? 'true' : 'false');
      bOv.setAttribute('aria-pressed', st.overlay ? 'true' : 'false');
      var ax = c3Axis(G, c);
      bC3.disabled = !ax; bC3.setAttribute('aria-pressed', st.c3 ? 'true' : 'false');
      rotBtns.concat([bFind]).forEach(function (b) { b.disabled = !st.overlay; });
      var parts = [];
      var tp = transPairs(G, c); if (tp) parts.push('trans 쌍 ' + tp);
      parts.push('점군 ' + pgText(pointGroup(G, c)));
      var ch = isChiral(G, c); parts.push(ch ? '카이랄' : '카이랄하지 않음');
      var hl = helicity(G, c); if (hl) parts.push(hl);
      rS.set(parts.join(' · '));
      if (st.overlay) {
        mismatch(G, c, mirrorOf(G, c), st.R);
        rO.set(st.lastBad === 0 && !st.edgeBad ? '완전히 겹친다 → 이 회전으로 거울상과 같다' : (st.lastBad ? st.lastBad + '자리가 어긋남' : '킬레이트 위치가 어긋남'));
      } else rO.set(st.mirror ? '‘겹쳐 보기’를 눌러 포개어 보자' : '–');
      S.redraw();
    }
    function toggleC3() {
      var F = FORMULAS[st.f], G = GEO[F[0]], c = st.list[st.sel], ax = c3Axis(G, c);
      if (st.c3 || !ax) { st.c3 = null; S.resetView(); refresh(); return; }
      st.mirror = false; st.overlay = false; st.c3 = ax;
      var a = S3(ax), h = Math.hypot(a[0], a[2]);
      S.yaw = Math.atan2(-a[0], a[2]); S.pitch = Math.atan2(a[1], h);
      refresh();
    }
    function axisAngle(Rel) {
      var t = (Rel[0][0] + Rel[1][1] + Rel[2][2] - 1) / 2, ang = Math.acos(Math.max(-1, Math.min(1, t)));
      if (ang < 1e-6) return { ax: [0, 0, 1], ang: 0 };
      var ax;
      if (Math.abs(ang - Math.PI) < 1e-6) {
        var xx = Math.sqrt(Math.max(0, (Rel[0][0] + 1) / 2)), yy = Math.sqrt(Math.max(0, (Rel[1][1] + 1) / 2)), zz = Math.sqrt(Math.max(0, (Rel[2][2] + 1) / 2));
        if (xx > 1e-6) { yy = Rel[0][1] / (2 * xx); zz = Rel[0][2] / (2 * xx); } else if (yy > 1e-6) { zz = Rel[1][2] / (2 * yy); }
        ax = [xx, yy, zz];
      } else ax = [Rel[2][1] - Rel[1][2], Rel[0][2] - Rel[2][0], Rel[1][0] - Rel[0][1]];
      var n = Math.hypot(ax[0], ax[1], ax[2]); return { ax: [ax[0] / n, ax[1] / n, ax[2] / n], ang: ang };
    }
    function rodrigues(ax, a) {
      var c = Math.cos(a), s = Math.sin(a), C = 1 - c, x = ax[0], y = ax[1], z = ax[2];
      return [[c + x * x * C, x * y * C - z * s, x * z * C + y * s], [y * x * C + z * s, c + y * y * C, y * z * C - x * s], [z * x * C - y * s, z * y * C + x * s, c + z * z * C]];
    }
    function rnd(m) { return m.map(function (r) { return r.map(function (v) { return Math.round(v); }); }); }
    function animateTo(target) {
      var from = st.R, rel = mm(target, tr(from)), aa = axisAngle(rel);
      if (api.reduced || aa.ang < 1e-6) { st.R = rnd(target); st.anim = null; refresh(); return; }
      st.anim = { from: from, to: rnd(target), aa: aa, t: 0, cur: from };
      S.onFrame(frame);
    }
    function frame(dt) {
      if (!st.anim) return;
      st.anim.t = Math.min(1, st.anim.t + dt / 0.6);
      st.anim.cur = mm(rodrigues(st.anim.aa.ax, st.anim.aa.ang * st.anim.t), st.anim.from);
      if (st.anim.t >= 1) { st.R = st.anim.to; st.anim = null; refresh(); }
    }
    function rotateMirror(axis) { if (st.anim) return; animateTo(mm(rodrigues(axis, Math.PI / 2), st.R)); }
    function findRotation() {
      var F = FORMULAS[st.f], G = GEO[F[0]], c = st.list[st.sel], mirC = mirrorOf(G, c), best = null, bb = 99;
      G.rot.forEach(function (o) { mismatch(G, c, mirC, o.m); var s = st.lastBad + (st.edgeBad ? 0.5 : 0); if (s < bb) { bb = s; best = o.m; } });
      animateTo(best);
      setTimeout(function () {
        rO.set(bb === 0 ? '겹치는 회전을 찾았다 → 카이랄하지 않다' : G.rot.length + '개 회전을 모두 시험: 어느 것으로도 겹치지 않는다 → 카이랄(가장 가까운 회전 표시)');
      }, api.reduced ? 0 : 700);
    }
    setFormula(st.f);
  },
});
