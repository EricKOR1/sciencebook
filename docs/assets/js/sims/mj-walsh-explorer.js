/* 무기화학 3: 월시 도표 탐색기 — AH2(굽힘)·AH3(접힘)의 MO 에너지, 전자 수에 따른 오비탈 에너지 합의 최솟값(예측 결합각), HOMO 모양(3D) */
Sims.register('mj-walsh-explorer', {
  title: '월시 도표 탐색기 — 전자 수가 정하는 AH₂·AH₃의 모양',
  caption: 'AH₂/AH₃를 고르고 결합각과 원자가 전자 수를 바꾸어 보자. 위 왼쪽은 각 MO의 에너지 곡선(세로선이 지금 각도, 화살표가 채워진 전자), 위 오른쪽은 점유 오비탈 에너지의 합을 각도에 따라 그린 것으로 빨간 점이 최솟값, 곧 예측 결합각이다. 아래는 지금 각도의 HOMO 모양(파랑 +, 호박색 −)을 끌어서 돌려 볼 수 있다. ' +
    'AH₂에서 전자를 4개에서 5개로 늘리면 3a₁이 채워지기 시작해 최솟값이 180°에서 굽은 쪽으로 옮겨 가고, AH₃에서는 6전자가 평면(120°), 8전자가 피라미드가 된다. ' +
    '계산은 임의의 2주기 원자 A(2s −20, 2p −15.9 eV)와 H 1s(−13.6 eV)의 겹침을 넣은 확장 휘켈형 모형이며, 빈 반결합 오비탈은 화면 위로 벗어나 그리지 않았다. 예측 각은 이 모형의 값이고 실제 분자의 값과는 조금 다르다.',
  init: function (api) {
    var N = 'mj-walsh-explorer';
    var PAR = { aS: -20.0, aP: -15.9, aH: -13.6, Ss: 0.35, Sp: 0.55, K: 1.75, R: 0.96 };
    function SHH(d) { return 0.5 * Math.exp(-1.0 * (d * PAR.R - 0.74)); }
    var st = { mol: 'AH2', ang: { AH2: 104.5, AH3: 107 }, ne: { AH2: 8, AH3: 8 } };

    // ── 선형대수: 야코비 대각화와 겹침이 있는 고유값 문제(뢰브딘 직교화)
    function jacobi(A) {
      var n = A.length, a = A.map(function (r) { return r.slice(); }), V = [], i, j, k;
      for (i = 0; i < n; i++) { V.push([]); for (j = 0; j < n; j++) V[i].push(i === j ? 1 : 0); }
      for (var sw = 0; sw < 80; sw++) {
        var off = 0; for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) off += a[i][j] * a[i][j];
        if (off < 1e-20) break;
        for (var p = 0; p < n; p++) for (var q = p + 1; q < n; q++) {
          if (Math.abs(a[p][q]) < 1e-14) continue;
          var th = (a[q][q] - a[p][p]) / (2 * a[p][q]), t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
          for (k = 0; k < n; k++) { var akp = a[k][p], akq = a[k][q]; a[k][p] = c * akp - s * akq; a[k][q] = s * akp + c * akq; }
          for (k = 0; k < n; k++) { var apk = a[p][k], aqk = a[q][k]; a[p][k] = c * apk - s * aqk; a[q][k] = s * apk + c * aqk; }
          for (k = 0; k < n; k++) { var vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; }
        }
      }
      var out = [];
      for (i = 0; i < n; i++) { var v = []; for (k = 0; k < n; k++) v.push(V[k][i]); out.push({ e: a[i][i], c: v }); }
      return out.sort(function (x, y) { return x.e - y.e; });
    }
    function mm(A, B) { var n = A.length, C = []; for (var i = 0; i < n; i++) { C.push([]); for (var j = 0; j < n; j++) { var s = 0; for (var k = 0; k < n; k++) s += A[i][k] * B[k][j]; C[i].push(s); } } return C; }
    function geneig(H, S) {
      var n = H.length, es = jacobi(S), X = [], i, j, k;
      for (i = 0; i < n; i++) { X.push([]); for (j = 0; j < n; j++) { var s = 0; for (k = 0; k < n; k++) s += es[k].c[i] * es[k].c[j] / Math.sqrt(es[k].e); X[i].push(s); } }
      var Hp = mm(mm(X, H), X), r = jacobi(Hp);
      return r.map(function (o) { var c = []; for (i = 0; i < n; i++) { var s = 0; for (k = 0; k < n; k++) s += X[i][k] * o.c[k]; c.push(s); } return { e: o.e, c: c }; });
    }
    // ── 모형: 기저 [s, px, py, pz, h1, h2(, h3)] , 화학 좌표 (C2·C3 축 = z, H는 −z 쪽)
    function geom(mol, ang) {
      var H = [];
      if (mol === 'AH2') {
        var t = ang / 2 * Math.PI / 180;
        H = [[Math.sin(t), 0, -Math.cos(t)], [-Math.sin(t), 0, -Math.cos(t)]];
      } else {
        var c2 = 1 - (1 - Math.cos(ang * Math.PI / 180)) / 1.5, cp = Math.sqrt(Math.max(c2, 0)), sp = Math.sqrt(Math.max(0, 1 - c2));
        for (var k = 0; k < 3; k++) { var g = Math.PI / 2 + 2 * Math.PI * k / 3; H.push([sp * Math.cos(g), sp * Math.sin(g), -cp]); }
      }
      return H;
    }
    function solve(mol, ang) {
      var Hs = geom(mol, ang), nh = Hs.length, n = 4 + nh, i, j;
      var d = [PAR.aS, PAR.aP, PAR.aP, PAR.aP]; for (i = 0; i < nh; i++) d.push(PAR.aH);
      var S = [], H = [];
      for (i = 0; i < n; i++) { S.push([]); for (j = 0; j < n; j++) S[i].push(i === j ? 1 : 0); }
      for (i = 0; i < nh; i++) {
        S[0][4 + i] = S[4 + i][0] = PAR.Ss;
        for (j = 0; j < 3; j++) S[1 + j][4 + i] = S[4 + i][1 + j] = PAR.Sp * Hs[i][j];
        for (j = i + 1; j < nh; j++) { var dd = Math.hypot(Hs[i][0] - Hs[j][0], Hs[i][1] - Hs[j][1], Hs[i][2] - Hs[j][2]); S[4 + i][4 + j] = S[4 + j][4 + i] = SHH(dd); }
      }
      for (i = 0; i < n; i++) { H.push([]); for (j = 0; j < n; j++) H[i].push(i === j ? d[i] : PAR.K * S[i][j] * (d[i] + d[j]) / 2); }
      var r = geneig(H, S);
      // 대칭 이름 붙이기
      var lab = r.map(function (o) {
        var c = o.c;
        if (mol === 'AH2') {
          if (Math.abs(c[2]) > 0.3) return 'b2';
          if (Math.abs(c[1]) > 1e-4 || Math.abs(c[4] + c[5]) < 1e-6 && Math.abs(c[4]) > 1e-4) return 'b1';
          return 'a1';
        }
        if (Math.abs(c[1]) > 1e-4 || Math.abs(c[2]) > 1e-4) return 'e';
        return 'a1';
      });
      return { orb: r, lab: lab, H: Hs };
    }
    function levels(mol, ang) {   // 아래 네 오비탈(AH3은 2a1, 1e, 1e, 3a1)과 이름
      var a = Math.min(ang, mol === 'AH2' ? 179.9 : 120), s = solve(mol, a), out = [], na1 = 0, ne_ = 0;
      for (var i = 0; i < 4; i++) {
        var L = s.lab[i], name;
        if (mol === 'AH2') { if (L === 'a1') { na1++; name = na1 === 1 ? '2a1' : '3a1'; } else name = L === 'b1' ? '1b1' : '1b2'; }
        else { if (L === 'a1') { na1++; name = na1 === 1 ? '2a1' : '3a1'; } else { ne_++; name = '1e'; } }
        out.push({ name: name, e: s.orb[i].e, c: s.orb[i].c, idx: ne_ });
      }
      return { lv: out, H: s.H };
    }
    var NAMES = {
      AH2: { '2a1': ['2a₁', '2σg'], '1b1': ['1b₁', '1σu'], '3a1': ['3a₁', '1πu'], '1b2': ['1b₂', '1πu'] },
      AH3: { '2a1': ['2a₁', '2a₁′'], '1e': ['1e', '1e′'], '3a1': ['3a₁', '1a₂″'] },
    };
    var EX = { AH2: { 2: '—', 3: '—', 4: 'BeH₂, BH₂⁺', 5: 'BH₂', 6: 'CH₂(일중항), NH₂⁺', 7: 'NH₂', 8: 'H₂O, NH₂⁻' },
      AH3: { 6: 'BH₃, CH₃⁺', 7: 'CH₃', 8: 'NH₃, H₃O⁺, CH₃⁻' } };
    function nm(mol, k, ang) { return NAMES[mol][k][ang >= (mol === 'AH2' ? 179.9 : 119.9) ? 1 : 0]; }
    function range(mol) { return mol === 'AH2' ? [90, 180] : [90, 120]; }
    function fill(lv, ne) {   // 에너지 순서로 채우기(축퇴는 하나씩 먼저)
      var order = lv.map(function (o, i) { return i; }).sort(function (a, b) { return lv[a].e - lv[b].e; });
      var occ = [0, 0, 0, 0], left = ne, k = 0;
      while (k < 4 && left > 0) {
        var grp = [order[k]];
        while (k + grp.length < 4 && Math.abs(lv[order[k + grp.length]].e - lv[order[k]].e) < 1e-6) grp.push(order[k + grp.length]);
        var put = Math.min(left, 2 * grp.length); left -= put;
        for (var q = 0; q < put; q++) occ[grp[q % grp.length]]++;
        k += grp.length;
      }
      return occ;
    }
    function total(mol, ang, ne) { var L = levels(mol, ang).lv, o = fill(L, ne), s = 0; for (var i = 0; i < 4; i++) s += o[i] * L[i].e; return s; }
    var cache = {};
    function curves(mol) {
      if (cache[mol]) return cache[mol];
      var r = range(mol), pts = [];
      for (var a = r[0]; a <= r[1] + 1e-9; a += (r[1] - r[0]) / 120) pts.push({ a: a, lv: levels(mol, a).lv });
      cache[mol] = pts; return pts;
    }
    function totals(mol, ne) {
      var r = range(mol), pts = [], best = null;
      for (var a = r[0]; a <= r[1] + 1e-9; a += 0.5) { var e = total(mol, a, ne); pts.push([a, e]); if (!best || e < best[1] - 1e-9) best = [a, e]; }
      return { pts: pts, best: best };
    }

    // ── 조작
    var rA = api.readout('예측 결합각(모형)'), rH = api.readout('HOMO'), rX = api.readout('예');
    var g = api.group();
    var b2 = api.button('AH₂ (굽힘)', function () { setMol('AH2'); }, { parent: g, toggle: true, pressed: true });
    var b3 = api.button('AH₃ (접힘)', function () { setMol('AH3'); }, { parent: g, toggle: true, pressed: false });
    var sA = api.slider({ id: N + '-ang', label: 'H–A–H 결합각', min: 90, max: 180, step: 0.5, value: st.ang.AH2, format: function (v) { return v.toFixed(1) + '°'; }, onInput: function (v) { st.ang[st.mol] = v; update(); } });
    var sE = api.slider({ id: N + '-ne', label: '원자가 전자 수', min: 2, max: 8, step: 1, value: st.ne.AH2, format: function (v) { return v + '개'; }, onInput: function (v) { st.ne[st.mol] = v; update(); } });
    api.button('예측 각으로', function () { var t = totals(st.mol, st.ne[st.mol]); sA.set(t.best[0]); }, { parent: g });
    function setMol(m) {
      st.mol = m; b2.setAttribute('aria-pressed', String(m === 'AH2')); b3.setAttribute('aria-pressed', String(m === 'AH3'));
      var r = range(m); sA.input.min = r[0]; sA.input.max = r[1]; sE.input.min = m === 'AH2' ? 2 : 6;
      sA.set(st.ang[m]); sE.set(st.ne[m]);
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.25 : 0.46; }, label: '월시 도표와 오비탈 에너지 합 그래프' });
    var ctx = cv.ctx;
    function draw() {
      var T = api.tokens(), W = cv.w, Hh = cv.h, mol = st.mol, ang = st.ang[mol], ne = st.ne[mol];
      ctx.clearRect(0, 0, W, Hh);
      ctx.font = '12px ' + T.fontBody;
      var narrow = W < 560;
      var P1 = narrow ? { x: 52, y: 22, w: W - 120, h: Hh * 0.52 - 50 } : { x: 56, y: 24, w: W * 0.55 - 120, h: Hh - 70 };
      var P2 = narrow ? { x: 52, y: Hh * 0.52 + 24, w: W - 76, h: Hh * 0.48 - 70 } : { x: W * 0.55 + 40, y: 24, w: W * 0.45 - 60, h: Hh - 70 };
      var r = range(mol), C = curves(mol), lvNow = levels(mol, ang).lv, occ = fill(lvNow, ne);
      var emin = Infinity, emax = -Infinity;
      C.forEach(function (p) { p.lv.forEach(function (o) { emin = Math.min(emin, o.e); emax = Math.max(emax, o.e); }); });
      emin -= 0.6; emax += 0.8;
      function X1(a) { return P1.x + (a - r[0]) / (r[1] - r[0]) * P1.w; }
      function Y1(e) { return P1.y + P1.h - (e - emin) / (emax - emin) * P1.h; }
      // 축
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(P1.x, P1.y); ctx.lineTo(P1.x, P1.y + P1.h); ctx.lineTo(P1.x + P1.w, P1.y + P1.h); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      var step = mol === 'AH2' ? 15 : 5;
      for (var a = r[0]; a <= r[1] + 0.01; a += step) { ctx.fillText(a + '°', X1(a), P1.y + P1.h + 15); }
      ctx.fillText('결합각', P1.x + P1.w / 2, P1.y + P1.h + 30);
      ctx.save(); ctx.translate(P1.x - 30, P1.y + P1.h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('MO 에너지 (eV)', 0, 0); ctx.restore();
      ctx.textAlign = 'right';
      for (var e = Math.ceil(emin); e <= emax; e += 2) { ctx.fillText(String(e).replace('-', '−'), P1.x - 4, Y1(e) + 4); }
      var COL = { '2a1': T.figBlue, '1b1': T.figGreen, '3a1': T.figRed, '1b2': T.figViolet, '1e': T.figGreen };
      // 곡선(축퇴 1e는 한 번만)
      var keys = mol === 'AH2' ? ['2a1', '1b1', '3a1', '1b2'] : ['2a1', '1e', '3a1'];
      keys.forEach(function (k) {
        ctx.strokeStyle = COL[k]; ctx.lineWidth = 2.4; ctx.beginPath();
        C.forEach(function (p, i) { var o = p.lv.filter(function (q) { return q.name === k; })[0]; var x = X1(p.a), y = Y1(o.e); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        ctx.stroke();
        var o0 = C[0].lv.filter(function (q) { return q.name === k; })[0], o1 = C[C.length - 1].lv.filter(function (q) { return q.name === k; })[0];
        ctx.fillStyle = COL[k]; ctx.font = 'bold 12px ' + T.fontBody;
        ctx.textAlign = 'left'; ctx.fillText(NAMES[mol][k][1], P1.x + P1.w + 6, Y1(o1.e) + 4 + (k === '1b2' ? 12 : 0) + (k === '3a1' && mol === 'AH2' ? -2 : 0));
        ctx.textAlign = 'left'; ctx.fillText(NAMES[mol][k][0], P1.x + 4, Y1(o0.e) - 5);
        ctx.font = '12px ' + T.fontBody;
      });
      // 지금 각도
      var xa = X1(ang);
      ctx.strokeStyle = T.figMuted; ctx.setLineDash([4, 4]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(xa, P1.y); ctx.lineTo(xa, P1.y + P1.h); ctx.stroke(); ctx.setLineDash([]);
      // 전자 화살표
      var drawn = {};
      lvNow.forEach(function (o, i) {
        var y = Y1(o.e), off = 0;
        if (o.name === '1e') { off = (drawn['1e'] ? 1 : -1) * 13; drawn['1e'] = 1; }
        var cx = Math.min(Math.max(xa, P1.x + 28), P1.x + P1.w - 28) + off;
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - 10, y); ctx.lineTo(cx + 10, y); ctx.stroke();
        function arr(x, up) { var y1 = up ? y + 7 : y - 7, y2 = up ? y - 7 : y + 7; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x, y2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y2); ctx.lineTo(x - 3, y2 + (up ? 4 : -4)); ctx.lineTo(x + 3, y2 + (up ? 4 : -4)); ctx.closePath(); ctx.fillStyle = T.figInk; ctx.fill(); }
        if (occ[i] === 1) arr(cx, true);
        if (occ[i] === 2) { arr(cx - 3.5, true); arr(cx + 3.5, false); }
      });
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText(mol === 'AH2' ? '← 굽은형 C₂v' : '← 피라미드 C₃v', P1.x, P1.y - 8);
      ctx.textAlign = 'right'; ctx.fillText(mol === 'AH2' ? '직선형 D∞h →' : '평면 D₃h →', P1.x + P1.w, P1.y - 8);
      // 합 그래프
      var tt = totals(mol, ne), emn = tt.best[1], emx = -Infinity;
      tt.pts.forEach(function (p) { emx = Math.max(emx, p[1]); });
      var span = Math.max(emx - emn, 0.5);
      function X2(a) { return P2.x + (a - r[0]) / (r[1] - r[0]) * P2.w; }
      function Y2(e) { return P2.y + P2.h - (e - emn) / (span * 1.1) * P2.h; }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(P2.x, P2.y); ctx.lineTo(P2.x, P2.y + P2.h); ctx.lineTo(P2.x + P2.w, P2.y + P2.h); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      for (a = r[0]; a <= r[1] + 0.01; a += step * (narrow ? 1 : 2)) ctx.fillText(a + '°', X2(a), P2.y + P2.h + 15);
      ctx.fillText('결합각', P2.x + P2.w / 2, P2.y + P2.h + 30);
      ctx.textAlign = 'left'; ctx.fillText('점유 오비탈 에너지의 합 (최솟값 기준, eV)', P2.x, P2.y - 8);
      ctx.textAlign = 'right'; ctx.fillText('0', P2.x - 4, P2.y + P2.h + 4); ctx.fillText((span).toFixed(1), P2.x - 4, Y2(emn + span) + 4);
      ctx.strokeStyle = T.figAccent; ctx.lineWidth = 2.2; ctx.beginPath();
      tt.pts.forEach(function (p, i) { if (i) ctx.lineTo(X2(p[0]), Y2(p[1])); else ctx.moveTo(X2(p[0]), Y2(p[1])); }); ctx.stroke();
      var tnow = total(mol, ang, ne);
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(X2(ang), Y2(tnow), 4, 0, 7); ctx.fill();
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X2(tt.best[0]), Y2(tt.best[1]), 6, 0, 7); ctx.fill();
      ctx.font = 'bold 12px ' + T.fontBody; ctx.textAlign = tt.best[0] > (r[0] + r[1]) / 2 ? 'right' : 'left';
      ctx.fillText('최솟값 ' + tt.best[0].toFixed(0) + '°', X2(tt.best[0]) + (ctx.textAlign === 'right' ? -8 : 8), Y2(tt.best[1]) - 10);
      // 읽기
      var best = tt.best[0];
      var shape = mol === 'AH2' ? (best > 177 ? '직선형' : '굽은형') : (best > 117 ? '평면(또는 거의 평면)' : '피라미드');
      rA.set(best.toFixed(0) + '° · ' + shape);
      var hi = -1; for (var i = 0; i < 4; i++) if (occ[i] > 0 && (hi < 0 || lvNow[i].e >= lvNow[hi].e - 1e-9)) hi = i;
      st.homo = hi;
      rH.set(hi < 0 ? '—' : nm(mol, lvNow[hi].name, ang) + (occ[hi] === 1 ? ' (홀전자)' : '') + (lvNow[hi].name === '1e' ? ' (두 겹 중 하나)' : ''));
      rX.set(EX[mol][ne] || '—');
    }
    // ── 3D HOMO
    var sc = api.scene3d({
      aspect: function (w) { return w < 560 ? 0.85 : 0.42; }, yaw: 0.9, pitch: 0.35, dist: 9, scale: 0.2, label: '지금 각도에서 HOMO의 모양',
      draw: function (g3, T) {
        var mol = st.mol, ang = Math.min(st.ang[mol], mol === 'AH2' ? 179.9 : 120), L = levels(mol, ang), hi = st.homo == null ? 0 : st.homo;
        if (hi < 0) return;
        var o = L.lv[hi], c = o.c.slice(), big = 0, bi = 0;
        c.forEach(function (v, i) { if (Math.abs(v) > big) { big = Math.abs(v); bi = i; } });
        if (c[bi] < 0) c = c.map(function (v) { return -v; });
        function S3(p) { return [p[0] * 1.6, p[2] * 1.6, -p[1] * 1.6]; }
        var ph = function (v) { return v >= 0 ? T.figBlue : T.figAmber; };
        var Hs = L.H.map(S3);
        g3.sphere([0, 0, 0], 0.16, T.figInk, { label: 'A' });
        Hs.forEach(function (h) { g3.line([0, 0, 0], h, T.figMuted, { width: 3 }); g3.sphere(h, 0.1, T.figMuted); });
        // 중심 원자: s + p 혼성 엽
        var pv = [c[1], c[2], c[3]], pn = Math.hypot(pv[0], pv[1], pv[2]), cs = c[0];
        if (pn > 0.04) {
          var u = S3([pv[0] / pn, pv[1] / pn, pv[2] / pn]);
          [[1, cs * 0.6 + pn], [-1, cs * 0.6 - pn]].forEach(function (lb) {
            var Lg = Math.min(1.3, 1.1 * Math.abs(lb[1]) + 0.05);
            if (Math.abs(lb[1]) < 0.03) return;
            for (var k = 1; k <= 6; k++) {
              var t = k / 6, d = Lg * (0.15 + 0.85 * t), rr = Lg * 0.36 * Math.sin(Math.PI * (0.25 + 0.7 * t));
              g3.sphere([u[0] * d * lb[0], u[1] * d * lb[0], u[2] * d * lb[0]], Math.max(rr, 0.05), ph(lb[1]), { alpha: 0.5, flat: true });
            }
          });
        } else if (Math.abs(cs) > 0.04) {
          g3.sphere([0, 0, 0], 0.3 + 0.6 * Math.abs(cs), ph(cs), { alpha: 0.45, flat: true });
        }
        Hs.forEach(function (h, i) { var v = c[4 + i]; if (Math.abs(v) > 0.03) g3.sphere(h, 0.12 + 0.55 * Math.abs(v), ph(v), { alpha: 0.5, flat: true }); });
        g3.text([0, 1.75, 0], 'HOMO ' + nm(mol, o.name, st.ang[mol]) + ' · ' + st.ang[mol].toFixed(1) + '°', { size: 13, bold: true });
      },
    });
    function update() { draw(); sc.redraw(); }
    api.onResize(draw);
    update();
  },
});
