/* 생화학 2 아미노산과 단백질의 구조: α 나선과 β 병풍(역평행·평행)을 돌려 보며 주사슬 수소 결합 무늬를 확인한다 (3D) */
Sims.register('mj-helix-sheet-3d', {
  title: 'α 나선과 β 병풍 관찰기 — 수소 결합이 무늬를 정한다',
  caption: '구조를 고르고 끌어서 돌려 보자. 주사슬(N 파랑, Cα 회색, C 회색, O 빨강, 아마이드 H 흰색)과 주사슬 수소 결합(초록 점선)을 그렸다. ' +
    '잔기를 누르거나 슬라이더로 고르면 그 잔기가 주거나 받는 수소 결합이 굵게 강조된다(α 나선: C=O(i) ··· H–N(i+4)). ' +
    '\'프롤린으로 바꾸기\'는 나선 가운데 7번 잔기를 Pro 로 바꾼다: 질소에 H 대신 고리의 Cδ 가 붙어 N(7)–H···O(3) 수소 결합이 사라지고, 앞 잔기들의 φ·ψ 가 조금씩 바뀌어 나선 축이 약 26° 꺾인다. ' +
    '좌표는 모두 같은 주사슬 기하(Pauling–Corey 결합 길이·각, ω = 180°)에 φ·ψ 를 넣어 세웠다: α 나선 (−57°, −47°), 역평행 가닥 (−139°, +135°), 평행 가닥 (−119°, +113°). ' +
    '가닥 사이 거리와 어긋남은 수소 결합(N···O 약 0.29 nm)이 가장 많이 생기도록 맞췄고, 프롤린 꺾임의 φ·ψ 는 다른 수소 결합을 유지하는 가장 작은 변화로 계산한 값이다. ' +
    '모형 수치(바퀴당 3.6 잔기, 피치 0.53 nm)는 이상 기하로 세운 모형의 계산값으로, 본문의 0.54 nm(= 3.6 × 0.15)와는 반올림 차이다. ' +
    '"곁사슬 전체"는 곁사슬을 Cβ 너머의 큰 공 하나로 줄여 나타낸 것이다.',
  init: function (api) {
    var N = 'mj-helix-sheet-3d';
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
    var NR = 12, KP = 6;                       // 나선 잔기 수, 프롤린 자리(0부터; 7번 잔기)
    // pro_kink.py 로 구한 꺾인 나선의 φ·ψ (잔기 3~6, 1부터 셈)
    var KINK = { 2: [-44.4, -51.3], 3: [-73.3, -34.6], 4: [-43.1, -38.7], 5: [-53.5, -51.5] };
    // sheet_fit.py 로 구한 가닥 배치(Å): 이웃 가닥 사이 거리 dy, 축 방향 어긋남 dx
    var SHEET = { anti: { pp: [-139, 135], dy: 4.94, dx: -0.5, dy3: 9.70, dx3: 0 }, par: { pp: [-119, 113], dy: 4.88, dx: 0, dy3: 9.76, dx3: 0 } };
    var NS = 7;
    function helixAxis(res) {
      var P = res.map(function (r) { return r.CA; }), bis = [], ax = [0, 0, 0], c = [0, 0, 0];
      for (var i = 1; i < P.length - 1; i++) bis.push(vnorm(vadd(vsub(P[i - 1], P[i]), vsub(P[i + 1], P[i]))));
      for (i = 0; i < bis.length - 1; i++) ax = vadd(ax, vnorm(vcross(bis[i], bis[i + 1])));
      ax = vnorm(ax); if (vdot(ax, vsub(P[P.length - 1], P[0])) < 0) ax = vmul(ax, -1);
      P.forEach(function (p) { c = vadd(c, vmul(p, 1 / P.length)); });
      return { c: c, d: ax };
    }
    function frame(xa, ya) {   // xa 를 x 축으로, ya(xa 에 수직 성분)를 y 축으로
      var x = vnorm(xa), y = vsub(ya, vmul(x, vdot(ya, x))); y = vnorm(y);
      return [x, y, vcross(x, y)];
    }
    function apply(R, c, p) { var q = vsub(p, c); return [vdot(R[0], q), vdot(R[1], q), vdot(R[2], q)]; }
    function xform(res, R, c, sh) {
      return res.map(function (r) {
        var o = {}; Object.keys(r).forEach(function (k) { o[k] = r[k] ? vadd(apply(R, c, r[k]), sh || [0, 0, 0]) : null; }); return o;
      });
    }
    function makeHelix(pro) {
      var a = []; for (var i = 0; i < NR; i++) a.push(pro && KINK[i] ? [KINK[i][0], KINK[i][1], 180] : [-57, -47, 180]);
      var res = build(a, true);
      var ref = helixAxis(pro ? res.slice(0, KP) : res), all = helixAxis(res);
      var R = frame(ref.d, vsub(res[0].CA, all.c));
      var out = xform(res, R, all.c);
      out.forEach(function (r, i) { r.strand = 0; r.idx = i; r.label = String(i + 1); });
      if (pro) {
        var r = out[KP], h = vnorm(vsub(r.H, r.N));
        r.CD = vadd(r.N, vmul(h, 1.47)); r.H = null; r.pro = true;
        var mid = vmul(vadd(r.CB, r.CD), 0.5); r.CG = vadd(mid, vmul(vnorm(vsub(mid, vmul(vadd(r.N, r.CA), 0.5))), 0.75));
      }
      return out;
    }
    function strand(pp) {
      var res = build(Array.apply(null, Array(NS)).map(function () { return [pp[0], pp[1], 180]; }), true);
      var c = [0, 0, 0]; res.forEach(function (r) { c = vadd(c, vmul(r.CA, 1 / NS)); });
      var ax = vnorm(vsub(res[NS - 1].CA, res[0].CA)), co = [0, 0, 0];
      res.forEach(function (r, i) { co = vadd(co, vmul(vsub(r.O, r.C), i % 2 ? -1 : 1)); });
      return xform(res, frame(ax, co), c);
    }
    function makeSheet(kind) {
      var S = SHEET[kind], base = strand(S.pp), out = [];
      function put(k, flip, dx, dy) {
        base.forEach(function (r, i) {
          var o = {}; Object.keys(r).forEach(function (q) { var v = r[q]; o[q] = v ? [(flip ? -v[0] : v[0]) + dx, (flip ? -v[1] : v[1]) + dy, v[2]] : null; });
          o.strand = k; o.idx = out.length; o.label = '가닥 ' + (k + 1) + ' · ' + (i + 1); out.push(o);
        });
      }
      put(0, false, 0, -S.dy); put(1, kind === 'anti', S.dx, 0); put(2, false, S.dx3, S.dy3 - S.dy);
      return out;
    }
    function hbonds(res) {
      var out = [];
      res.forEach(function (d) {
        if (!d.H) return;
        var best = null;
        res.forEach(function (a) {
          if (a === d || (a.strand === d.strand && Math.abs(a.idx - d.idx) < 3)) return;
          var dno = vdist(d.N, a.O); if (dno < 2.5 || dno > 3.3) return;
          var v1 = vsub(d.N, d.H), v2 = vsub(a.O, d.H), cs = vdot(v1, v2) / vlen(v1) / vlen(v2);
          if (cs > Math.cos(120 * Math.PI / 180)) return;   // N–H···O 각 120° 이상
          if (!best || dno < best.dist) best = { d: d, a: a, dist: dno };
        });
        if (best) out.push(best);
      });
      return out;
    }
    var MODELS = {};
    function model() {
      var k = st.mode === 'helix' ? (st.pro ? 'helixP' : 'helix') : st.mode;
      if (!MODELS[k]) {
        var res = st.mode === 'helix' ? makeHelix(st.pro) : makeSheet(st.mode);
        MODELS[k] = { res: res, hb: hbonds(res) };
      }
      return MODELS[k];
    }
    var st = { mode: 'helix', pro: false, hb: true, side: 1, axis: true, dip: true, sel: 0 };
    var rSel = api.readout('고른 잔기'), rHB = api.readout('주사슬 수소 결합'), rGeo = api.readout('모형 수치');
    var gm = api.group(), mb = {};
    [['helix', 'α 나선 (12 잔기)'], ['anti', '역평행 β 병풍'], ['par', '평행 β 병풍']].forEach(function (p) {
      mb[p[0]] = api.button(p[1], function () { setMode(p[0]); }, { parent: gm, primary: p[0] === 'helix' });
    });
    var gt = api.group();
    function tog(label, key, on) { return api.button(label, function (b) { st[key] = !st[key]; b.setAttribute('aria-pressed', st[key] ? 'true' : 'false'); redraw(); }, { parent: gt, toggle: true, pressed: on }); }
    tog('수소 결합', 'hb', true);
    var bAxis = tog('나선 축·피치', 'axis', true), bDip = tog('나선 쌍극자', 'dip', true);
    var SIDE = ['곁사슬: 끔', '곁사슬: Cβ 까지', '곁사슬: 전체'];
    var bSide = api.button(SIDE[1], function (b) { st.side = (st.side + 1) % 3; b.textContent = SIDE[st.side]; redraw(); }, { parent: gt });
    var bPro = api.button('7번 잔기를 프롤린으로 바꾸기', function (b) { st.pro = !st.pro; b.setAttribute('aria-pressed', st.pro ? 'true' : 'false'); redraw(); }, { parent: gt, toggle: true });
    var sSel = api.slider({ id: N + '-sel', label: '잔기 고르기', min: 1, max: NR, step: 1, value: 1, format: function (v) { return model().res[v - 1] ? model().res[v - 1].label : v; }, onInput: function (v) { st.sel = v - 1; redraw(); } });
    function setMode(m) {
      st.mode = m;
      Object.keys(mb).forEach(function (q) { mb[q].className = 'sim-btn' + (q === m ? ' primary' : ''); });
      [bAxis, bDip, bPro].forEach(function (b) { b.disabled = m !== 'helix'; });
      sSel.input.max = model().res.length;
      sSel.set(m === 'helix' ? 1 : NS + 4);
      sc.resetView(); sc.zoom = m === 'helix' ? 1 : 0.62; sc.redraw();
    }
    var hits = [];
    var sc = api.scene3d({
      yaw: 0.25, pitch: 0.35, dist: 60, scale: 0.050, label: 'α 나선 또는 β 병풍의 주사슬 입체 모형과 수소 결합',
      aspect: function (w) { return w < 560 ? 1.05 : 0.56; },
      draw: function (g, T, S) {
        var md = model(), res = md.res, sel = res[st.sel], helix = st.mode === 'helix';
        // 좁은 화면에서는 나선 축(가로 x)을 세로로 세운다
        var M = S.w < 560 && helix ? function (p) { return [-p[1] * 0.74, p[0] * 0.74, p[2] * 0.74]; } : function (p) { return p; };
        hits = [];
        var partner = {};
        md.hb.forEach(function (h) { if (h.d === sel) partner[h.a.idx] = 1; if (h.a === sel) partner[h.d.idx] = 1; });
        res.forEach(function (r, i) {
          var on = i === st.sel, part = partner[i];
          var w = on ? 4.5 : 3, ink = on ? T.figAmber : T.figMuted;
          g.line(M(r.N), M(r.CA), ink, { width: w }); g.line(M(r.CA), M(r.C), ink, { width: w }); g.line(M(r.C), M(r.O), T.figRed, { width: w });
          if (i + 1 < res.length && res[i + 1].strand === r.strand) g.line(M(r.C), M(res[i + 1].N), ink, { width: w });
          if (r.H) g.line(M(r.N), M(r.H), T.figMuted, { width: 2 });
          g.sphere(M(r.N), 0.42, T.figBlue, { outline: part || on ? T.figAmber : false });
          g.sphere(M(r.CA), 0.45, on ? T.figAmber : T.figMuted, { outline: on });
          g.sphere(M(r.C), 0.38, T.figMuted);
          g.sphere(M(r.O), 0.42, T.figRed, { outline: part || on ? T.figAmber : false });
          if (r.H) g.sphere(M(r.H), 0.26, T.dark ? T.figInk : T.figPanel, { outline: true });
          if (st.side && r.CB) {
            g.line(M(r.CA), M(r.CB), T.figAmber, { width: 2.5 });
            g.sphere(M(r.CB), 0.45, T.figAmber, { outline: true });
            if (st.side === 2 && !r.pro) {
              var tip = vadd(r.CB, vmul(vnorm(vsub(r.CB, r.CA)), 1.5));
              g.line(M(r.CB), M(tip), T.figAmber, { width: 2.5 });
              g.sphere(M(tip), 1.0, T.figAmber, { alpha: 0.4, outline: T.figAmber });
            }
          }
          if (r.pro) {
            g.line(M(r.N), M(r.CD), T.figViolet, { width: 3 }); g.line(M(r.CD), M(r.CG), T.figViolet, { width: 3 }); g.line(M(r.CG), M(r.CB), T.figViolet, { width: 3 });
            g.sphere(M(r.CD), 0.45, T.figViolet, { outline: true }); g.sphere(M(r.CG), 0.45, T.figViolet, { outline: true });
            g.text(M(vadd(r.CG, [0, 0, 0])), 'Pro', { bold: true, size: 12, color: T.figViolet, dy: -16 });
            var o3 = res[KP - 4];
            g.line(M(r.N), M(o3.O), T.figRed, { width: 1.6, dash: [2, 5] });
            g.text(M(vmul(vadd(r.N, o3.O), 0.5)), '× 수소 결합 없음', { size: 11, color: T.figRed, bold: true });
          }
          var q = S.project(M(r.CA)); hits.push([q.x, q.y, i]);
        });
        if (st.hb) md.hb.forEach(function (h) {
          var hl = h.d === sel || h.a === sel;
          g.line(M(h.d.H), M(h.a.O), T.figGreen, { width: hl ? 3.2 : 1.6, dash: hl ? [5, 3] : [3, 4] });
          if (hl) g.text(M(vmul(vadd(h.d.H, h.a.O), 0.5)), (h.dist / 10).toFixed(2) + ' nm', { size: 11, color: T.figGreen, bold: true, dy: -10 });
        });
        // 끝 표시
        if (helix) {
          g.text(M(vadd(res[0].N, [-3.0, 0, 0])), 'N-말단', { size: 12, bold: true, color: T.figInk });
          g.text(M(vadd(res[NR - 1].C, [3.2, 0, 0])), 'C-말단', { size: 12, bold: true, color: T.figInk });
        } else {
          [0, 1, 2].forEach(function (k) {
            var a = res[k * NS], b = res[k * NS + NS - 1], dir = vnorm(vsub(b.CA, a.CA));
            g.arrow(M(vadd(a.CA, [0, 0, 2.0])), M(vadd(b.CA, [0, 0, 2.0])), T.figViolet, { width: 2.4 });
            g.text(M(vadd(a.N, vmul(dir, -1.6))), 'N', { size: 12, bold: true, color: T.figBlue });
            g.text(M(vadd(b.C, vmul(dir, 1.6))), 'C', { size: 12, bold: true, color: T.figRed });
          });
        }
        if (helix && (st.axis || st.dip)) {
          var segs = st.pro ? [res.slice(0, KP), res.slice(KP + 1)] : [res];
          segs.forEach(function (sg, si) {
            var ax = helixAxis(sg), P0 = sg[0].CA, P1 = sg[sg.length - 1].CA;
            var t0 = vdot(vsub(P0, ax.c), ax.d) - 1.5, t1 = vdot(vsub(P1, ax.c), ax.d) + 1.5;
            var a0 = vadd(ax.c, vmul(ax.d, t0)), a1 = vadd(ax.c, vmul(ax.d, t1));
            if (st.axis) g.line(M(a0), M(a1), T.figInk, { width: 1.4, dash: [6, 4] });
            if (st.axis && si === 0 && !st.pro) {
              // 피치 치수: 이 모형의 잔기당 상승·회전에서 계산
              var proj = sg.map(function (r) { return vdot(vsub(r.CA, ax.c), ax.d); });
              var rise = (proj[proj.length - 1] - proj[0]) / (proj.length - 1);
              var pitch = rise * resPerTurn(sg, ax);
              var off = vmul(vnorm(vcross(ax.d, [0, 0, 1])), -3.6);
              var b0 = vadd(vadd(ax.c, vmul(ax.d, proj[1])), off), b1 = vadd(b0, vmul(ax.d, pitch));
              g.line(M(b0), M(b1), T.figViolet, { width: 2 });
              [b0, b1].forEach(function (b) { g.line(M(vadd(b, vmul(off, 0.12))), M(vsub(b, vmul(off, 0.12))), T.figViolet, { width: 2 }); });
              g.text(M(vmul(vadd(b0, b1), 0.5)), '피치 ' + (pitch / 10).toFixed(2) + ' nm', { size: 12, bold: true, color: T.figViolet, dy: S.w < 560 ? 0 : -12, dx: S.w < 560 ? 52 : 0 });
            }
            if (st.dip && (si === 0 || st.pro)) {
              var r0 = vadd(a0, vmul(ax.d, -1.0)), r1 = vadd(a1, vmul(ax.d, 1.0));
              if (si === 0) g.text(M(vadd(r0, [0, -2.2, 0])), 'δ+', { size: 16, bold: true, color: T.figBlue });
              if (si === segs.length - 1) g.text(M(vadd(r1, [0, -2.2, 0])), 'δ−', { size: 16, bold: true, color: T.figRed });
            }
          });
          if (st.dip) {
            var first = res[0].CA, last = res[NR - 1].CA;
            var up = [0, 4.6, 0];
            g.arrow(M(vadd(last, up)), M(vadd(first, up)), T.figAmber, { width: 3, head: 11 });
            g.text(M(vadd(vmul(vadd(first, last), 0.5), [0, 5.8, 0])), '나선 쌍극자 (− → +)', { size: 12, bold: true, color: T.figAmber });
          }
        }
      },
    });
    function resPerTurn(sg, ax) {
      var R = frame(ax.d, vsub(sg[0].CA, ax.c)), prev = null, acc = 0;
      sg.forEach(function (r) {
        var q = apply(R, ax.c, r.CA), a = Math.atan2(q[2], q[1]);
        if (prev !== null) { var d = a - prev; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; acc += d; }
        prev = a;
      });
      return 2 * Math.PI / Math.abs(acc / (sg.length - 1));
    }
    var down = null;
    sc.canvas.addEventListener('pointerdown', function (e) { down = [e.clientX, e.clientY]; });
    sc.canvas.addEventListener('click', function (e) {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
      var r = sc.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, best = null;
      hits.forEach(function (h) { var d = Math.hypot(h[0] - x, h[1] - y); if (d < 22 && (!best || d < best[0])) best = [d, h[2]]; });
      if (best) sSel.set(best[1] + 1);
    });
    function readouts() {
      var md = model(), r = md.res[st.sel], helix = st.mode === 'helix';
      var mine = md.hb.filter(function (h) { return h.d === r || h.a === r; });
      rSel.set(r.label + (r.pro ? ' (Pro)' : '') + ' — ' + (mine.length ? mine.map(function (h) { return h.a === r ? 'C=O → ' + h.d.label + ' N–H' : 'N–H → ' + h.a.label + ' C=O'; }).join(', ') : '짝 없음'));
      rHB.set(md.hb.length + '개' + (helix ? (st.pro ? ' (곧은 나선보다 1개 적음)' : ' (i → i+4)') : ''));
      if (helix) {
        if (st.pro) {
          var a = helixAxis(md.res.slice(0, KP)).d, b = helixAxis(md.res.slice(KP + 1)).d;
          rGeo.set('나선 축 꺾임 ' + (Math.acos(Math.max(-1, Math.min(1, vdot(a, b)))) * 180 / Math.PI).toFixed(0) + '°');
        } else {
          var ax = helixAxis(md.res), pr = md.res.map(function (q) { return vdot(vsub(q.CA, ax.c), ax.d); }), rise = (pr[NR - 1] - pr[0]) / (NR - 1), n = resPerTurn(md.res, ax);
          rGeo.set('잔기당 ' + (rise / 10).toFixed(3) + ' nm · 바퀴당 ' + n.toFixed(1) + ' 잔기 · 피치 ' + (rise * n / 10).toFixed(2) + ' nm');
        }
      } else {
        var s0 = md.res.slice(0, NS), per = vdist(s0[0].CA, s0[NS - 1].CA) / (NS - 1);
        rGeo.set('잔기당 ' + (per / 10).toFixed(2) + ' nm · 가닥 간격 ' + (SHEET[st.mode].dy / 10).toFixed(2) + ' nm');
      }
    }
    function redraw() { sSel.input.max = model().res.length; if (st.sel >= model().res.length) st.sel = 0; sc.redraw(); readouts(); }
    redraw();
  },
});
