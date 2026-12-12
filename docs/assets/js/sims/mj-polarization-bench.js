/* 광학 2 빛의 파동성과 편광: 편광 광학대 + 3D 푸앵카레 구 — 존스 행렬 → 뮐러 행렬로 스토크스 벡터를 전파, 소자마다 편광 타원·존스 벡터·스토크스·세기, 구 위의 점과 자취 */
Sims.register('mj-polarization-bench', {
  title: '편광 광학대와 푸앵카레 구',
  caption: '입력 편광을 고르고 네 자리에 소자(선편광기·반파장판·사분파장판·위상 지연판 Γ·회전자)를 놓은 뒤 방위각을 돌려 보자. 소자마다 뒤의 창에 광원을 바라보는 시점(x 오른쪽, y 위)의 편광 타원과 회전 방향(E(t) = Re[J e^{−iωt}] 를 계산해 화살표로, 시계 = 오른쪽), 존스 벡터(E_x 가 양의 실수가 되게 공통 위상을 뺌), 스토크스 매개변수 S₀~S₃, 편광도 P, 세기(입력 = 1)가 나온다. 아래 푸앵카레 구(S₁ = H, S₂ = +45°, 북극 S₃ = +1 = 오른쪽 원편광 (1, −i)/√2)에는 각 소자 뒤의 점과, 파장판의 위상 지연(회전자의 회전각)을 0 에서 끝값까지 늘릴 때 점이 지나는 자취를 그렸다. 파장판은 빠른 축 점(적도, 경도 2θ)을 축으로 그 점에서 중심을 바라볼 때 시계 방향으로 Γ 만큼, 회전자는 S₃ 축 둘레로 2β 만큼 돌린다. 선편광기는 회전이 아니라 투영이므로 점선 화살표로 나타냈다. 약속: 복소 표현 e^{i(kz−ωt)}, 방위 θ 인 소자 = R(−θ)T₀R(θ), 소자는 이상적(손실·반사 없음)이다.',
  init: function (api) {
    var D2R = Math.PI / 180;
    // ── 복소 2×2 계산 (복소수 = [re, im])
    function cm(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
    function ca(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
    function cj(a) { return [a[0], -a[1]]; }
    function ex(p) { return [Math.cos(p), Math.sin(p)]; }
    function mm(A, B) { var C = [[0, 0], [0, 0]]; for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) C[i][j] = ca(cm(A[i][0], B[0][j]), cm(A[i][1], B[1][j])); return C; }
    function dag(A) { return [[cj(A[0][0]), cj(A[1][0])], [cj(A[0][1]), cj(A[1][1])]]; }
    function R(t) { var c = Math.cos(t), s = Math.sin(t); return [[[c, 0], [s, 0]], [[-s, 0], [c, 0]]]; }   // 좌표 회전 R(θ)
    function el(T0, th) { return mm(R(-th), mm(T0, R(th))); }
    function retM(G, th) { return el([[[1, 0], [0, 0]], [[0, 0], ex(G)]], th); }
    function polM(th) { return el([[[1, 0], [0, 0]], [[0, 0], [0, 0]]], th); }
    var SIG = [[[[1, 0], [0, 0]], [[0, 0], [1, 0]]], [[[1, 0], [0, 0]], [[0, 0], [-1, 0]]], [[[0, 0], [1, 0]], [[1, 0], [0, 0]]], [[[0, 0], [0, 1]], [[0, -1], [0, 0]]]];
    // S_i = J† σ_i J  (S₃ = −2 Im(E_x* E_y): 오른쪽 = (1, −i) 가 +1)
    function mueller(T) {
      var Td = dag(T), M = [];
      for (var i = 0; i < 4; i++) { M.push([]); for (var j = 0; j < 4; j++) { var P = mm(SIG[i], mm(T, mm(SIG[j], Td))); M[i].push(0.5 * (P[0][0][0] + P[1][1][0])); } }
      return M;
    }
    function mv(M, S) { return M.map(function (r) { return r[0] * S[0] + r[1] * S[1] + r[2] * S[2] + r[3] * S[3]; }); }
    function jonesOf(S) {   // 완전 편광일 때만
      var a = Math.sqrt(Math.max(0, (S[0] + S[1]) / 2)), b = Math.sqrt(Math.max(0, (S[0] - S[1]) / 2));
      var d = Math.atan2(-S[3], S[2]);
      if (a < 1e-9) return [[0, 0], [b, 0]];
      return [[a, 0], [b * Math.cos(d), b * Math.sin(d)]];
    }
    // 자체 점검: (1, −i)/√2 → S₃ = +1, 빠른 축 수평 사분파장판은 +S₂ → 남극
    (function () {
      var Mq = mueller(retM(Math.PI / 2, 0)), s = mv(Mq, [1, 0, 1, 0]);
      if (Math.abs(s[3] + 1) > 1e-9) throw new Error('mj-polarization-bench: 부호 약속 오류');
    })();

    var TYPES = { none: '없음', pol: '선편광기', hwp: '반파장판', qwp: '사분파장판', ret: '위상 지연판 Γ', rot: '회전자 β' };
    var INPUTS = { H: '수평 (H)', D: '+45° 선편광', A: '방위 α 선편광', R: '오른쪽 원편광', L: '왼쪽 원편광', U: '비편광' };
    var st = { inp: 'H', alpha: 10, G: 60, slots: [{ t: 'hwp', th: 22.5 }, { t: 'qwp', th: 0 }, { t: 'none', th: 0 }, { t: 'none', th: 0 }] };

    function inputS() {
      var s2 = Math.SQRT1_2;
      switch (st.inp) {
        case 'H': return [1, 1, 0, 0];
        case 'D': return [1, 0, 1, 0];
        case 'A': return [1, Math.cos(2 * st.alpha * D2R), Math.sin(2 * st.alpha * D2R), 0];
        case 'R': return [1, 0, 0, 1];
        case 'L': return [1, 0, 0, -1];
        default: return [1, 0, 0, 0];
      }
    }
    function elemT(s, f) {   // f: 0~1 (자취용 비율)
      var th = s.th * D2R;
      if (s.t === 'pol') return polM(th);
      if (s.t === 'hwp') return retM(Math.PI * f, th);
      if (s.t === 'qwp') return retM(Math.PI / 2 * f, th);
      if (s.t === 'ret') return retM(st.G * D2R * f, th);
      if (s.t === 'rot') return R(-s.th * D2R * f);
      return null;
    }
    var stages = [];
    function compute() {
      var S = inputS();
      stages = [{ name: '입력', S: S, arc: null }];
      st.slots.forEach(function (s, i) {
        var T = elemT(s, 1);
        if (!T) { stages.push({ name: '자리 ' + (i + 1) + ': 비어 있음', S: S, arc: null, empty: true }); return; }
        var arc = [];
        if (s.t !== 'pol') for (var k = 0; k <= 40; k++) arc.push(mv(mueller(elemT(s, k / 40)), S));
        var S2 = mv(mueller(T), S);
        var nm = TYPES[s.t] + (s.t === 'rot' ? ' β = ' + fs(s.th, 1) + '°' : ' θ = ' + fs(s.th, 1) + '°');
        stages.push({ name: (i + 1) + '. ' + nm, S: S2, arc: arc, from: S, pol: s.t === 'pol', slot: s });
        S = S2;
      });
    }
    function fs(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    function fc(c) { var re = Math.abs(c[0]) < 0.005 ? 0 : c[0], im = Math.abs(c[1]) < 0.005 ? 0 : c[1]; return fs(re, 2) + (im < 0 ? ' − ' : ' + ') + Math.abs(im).toFixed(2) + 'i'; }
    function Pdeg(S) { return S[0] < 1e-9 ? 0 : Math.sqrt(S[1] * S[1] + S[2] * S[2] + S[3] * S[3]) / S[0]; }
    function stateName(S) {
      if (S[0] < 1e-6) return '빛 없음';
      var P = Pdeg(S);
      if (P < 0.01) return '비편광';
      var psi = 0.5 * Math.atan2(S[2], S[1]) / D2R, c = 0.5 * Math.asin(Math.max(-1, Math.min(1, S[3] / (P * S[0])))) / D2R;
      var pre = P < 0.99 ? '부분 편광, ' : '';
      if (Math.abs(c) < 0.3) return pre + '선편광 ψ = ' + fs(psi, 1) + '°';
      if (Math.abs(c) > 44.7) return pre + (c > 0 ? '오른쪽 원편광' : '왼쪽 원편광');
      return pre + (c > 0 ? '오른쪽' : '왼쪽') + ' 타원 ψ = ' + fs(psi, 1) + '°, χ = ' + fs(c, 1) + '°';
    }

    // ── 2D 광학대
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.95 : 0.5; }, label: '광학대 위 각 소자 뒤의 편광 타원, 존스 벡터, 스토크스 매개변수' });
    var ctx = cv.ctx;
    function drawBench() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560, cols = narrow ? 2 : 5, rows = narrow ? 3 : 1;
      var cw = w / cols, chh = (h - 18) / rows;
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText('타원: 광원을 바라보는 시점 (x 오른쪽, y 위) · 시계 방향 = 오른쪽', 6, h - 5);
      stages.forEach(function (sg, i) {
        var x0 = (i % cols) * cw, y0 = Math.floor(i / cols) * chh;
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0 + 3, y0 + 3, cw - 6, chh - 6);
        ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left';
        ctx.fillText(sg.name, x0 + 8, y0 + 18, cw - 14);
        var r = Math.max(14, Math.min(cw * 0.28, (chh - 128) / 2)), cx = x0 + cw / 2, cy = y0 + 30 + r;
        ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(cx - r - 6, cy); ctx.lineTo(cx + r + 6, cy); ctx.moveTo(cx, cy - r - 6); ctx.lineTo(cx, cy + r + 6); ctx.stroke();
        if (sg.slot && sg.slot.t !== 'rot') {   // 소자의 축(빠른 축·투과축)
          var a = sg.slot.th * D2R;
          ctx.strokeStyle = T.figTeal; ctx.setLineDash([4, 3]); ctx.beginPath();
          ctx.moveTo(cx - (r + 8) * Math.cos(a), cy + (r + 8) * Math.sin(a)); ctx.lineTo(cx + (r + 8) * Math.cos(a), cy - (r + 8) * Math.sin(a)); ctx.stroke(); ctx.setLineDash([]);
        }
        var S = sg.S, P = Pdeg(S), ty = cy + r + 22;
        ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figInk;
        if (S[0] < 1e-6) { ctx.textAlign = 'center'; ctx.fillText('빛 없음', cx, cy - 4); }
        else if (P < 0.01) {
          ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.3;
          for (var k = 0; k < 4; k++) { var b = k * Math.PI / 4, rr = r * Math.sqrt(S[0]); ctx.beginPath(); ctx.moveTo(cx - rr * Math.cos(b), cy + rr * Math.sin(b)); ctx.lineTo(cx + rr * Math.cos(b), cy - rr * Math.sin(b)); ctx.stroke(); }
        } else {
          var J = jonesOf(S), n = 72, pts = [], sc = r;   // 크기 ∝ 진폭(입력 진폭 = r)
          for (var k2 = 0; k2 <= n; k2++) {
            var t = 2 * Math.PI * k2 / n, e = ex(-t);
            var Ex = J[0][0] * e[0] - J[0][1] * e[1], Ey = J[1][0] * e[0] - J[1][1] * e[1];
            pts.push([cx + sc * Ex, cy - sc * Ey]);
          }
          ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
          pts.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke();
          var lin = Math.abs(S[3]) / S[0] < 0.01;
          [8, 44].forEach(function (k3) {   // 화살촉: 시간이 흐르는 방향(선편광이면 양끝)
            var p = pts[k3], q = pts[k3 + 3];
            if (lin) { p = pts[k3 === 8 ? 3 : 39]; q = pts[k3 === 8 ? 0 : 36]; }
            arrowHead(q[0], q[1], Math.atan2(q[1] - p[1], q[0] - p[0]), T.figBlue);
          });
          var J2 = jonesOf(S);
          ctx.fillText('J = (' + fc(J2[0]) + ',', x0 + 8, ty); ctx.fillText('       ' + fc(J2[1]) + ')', x0 + 8, ty + 14);
          ty += 28;
        }
        if (S[0] >= 1e-6 && P < 0.01) { ctx.fillText('J: 없음 (비편광)', x0 + 8, ty); ty += 14; }
        ctx.fillText('S = (' + [0, 1, 2, 3].map(function (q) { return fs(Math.abs(S[q]) < 5e-4 ? 0 : S[q], 2); }).join(', ') + ')', x0 + 8, ty, cw - 12);
        ctx.fillText('P = ' + P.toFixed(2) + ',  세기 ' + S[0].toFixed(3), x0 + 8, ty + 14, cw - 12);
        ctx.fillStyle = T.figViolet; ctx.fillText(stateName(S), x0 + 8, ty + 28, cw - 12);
      });
      function arrowHead(x, y, a, col) {
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + 7 * Math.cos(a), y + 7 * Math.sin(a));
        ctx.lineTo(x - 5 * Math.cos(a) - 4.5 * Math.sin(a), y - 5 * Math.sin(a) + 4.5 * Math.cos(a));
        ctx.lineTo(x - 5 * Math.cos(a) + 4.5 * Math.sin(a), y - 5 * Math.sin(a) - 4.5 * Math.cos(a)); ctx.fill();
      }
    }
    api.onResize(drawBench);

    // ── 3D 푸앵카레 구: (S₁, S₂, S₃) → 장면 (S₂, S₃, S₁) (오른손 좌표 유지)
    function sc3(s, k) { k = k || 1; return [s[2] * k, s[3] * k, s[1] * k]; }
    function nrm(S) { return S[0] < 1e-9 ? [0, 0, 0, 0] : [1, S[1] / S[0], S[2] / S[0], S[3] / S[0]]; }
    var COLS = ['figInk', 'figRed', 'figViolet', 'figGreen', 'figAmber'];
    var S3 = api.scene3d({
      yaw: 0.55, pitch: 0.32, dist: 9, scale: 0.21,
      aspect: function (w) { return w < 560 ? 1.0 : 0.62; },
      label: '푸앵카레 구 위의 편광 상태와 소자가 만드는 자취',
      draw: function (g, T) {
        g.circle([0, 0, 0], 1, [0, 1, 0], T.figLine, { width: 1.3 });
        g.circle([0, 0, 0], 1, [1, 0, 0], T.figLine, { width: 0.8, dash: [3, 4] });
        g.circle([0, 0, 0], 1, [0, 0, 1], T.figLine, { width: 0.8, dash: [3, 4] });
        [[[0, 1, 0, 0], 'S₁'], [[0, 0, 1, 0], 'S₂'], [[0, 0, 0, 1], 'S₃']].forEach(function (a) {
          g.line(sc3(a[0], -1.25), sc3(a[0], 1), T.figMuted, { width: 0.8, dash: [3, 3] });
          g.arrow(sc3(a[0], 1), sc3(a[0], 1.3), T.figMuted, { width: 1.2, head: 7 });
          g.text(sc3(a[0], 1.45), a[1], { color: T.figMuted, size: 13 });
        });
        [[[0, 1, 0, 0], 'H'], [[0, -1, 0, 0], 'V'], [[0, 0, 1, 0], '+45°'], [[0, 0, -1, 0], '135°'], [[0, 0, 0, 1], 'R 오른쪽 (북극)'], [[0, 0, 0, -1], 'L 왼쪽 (남극)']].forEach(function (a) {
          g.sphere(sc3(a[0]), 0.03, T.figBlue, { flat: true });
          g.text(sc3(a[0], 1.1), a[1], { color: T.figBlue, size: 12, dy: a[0][3] ? 0 : -8 });
        });
        stages.forEach(function (sg, i) {
          if (sg.empty) return;
          var col = T[COLS[Math.min(i, COLS.length - 1)]];
          if (sg.arc) g.path(sg.arc.map(function (S) { return sc3(nrm(S)); }), col, { width: 3 });
          else if (sg.pol && sg.S[0] > 1e-9) g.line(sc3(nrm(sg.from)), sc3(nrm(sg.S)), col, { width: 2, dash: [5, 4] });
          if (sg.S[0] > 1e-9) {
            g.sphere(sc3(nrm(sg.S)), 0.055, col, { flat: true });
            g.text(sc3(nrm(sg.S), 1.0), i === 0 ? '입력' : String(i), { color: col, size: 13, bold: true, dy: 16 });
          }
          if (sg.slot && (sg.slot.t === 'hwp' || sg.slot.t === 'qwp' || sg.slot.t === 'ret')) {   // 빠른 축 점
            var a2 = 2 * sg.slot.th * D2R, ax = [0, Math.cos(a2), Math.sin(a2), 0];
            g.line(sc3(ax, 0), sc3(ax, 1.15), col, { width: 1.2, dash: [2, 3] });
          }
        });
      },
    });

    // ── 조작부
    function select(id, label, opts, val, onChange, parent) {
      var lab = api.el('label'); lab.setAttribute('for', id);
      lab.appendChild(api.el('span', null, label + ' '));
      var sel = api.el('select'); sel.id = id;
      Object.keys(opts).forEach(function (k) { var o = api.el('option', null, opts[k]); o.value = k; if (k === val) o.selected = true; sel.appendChild(o); });
      sel.addEventListener('change', function () { onChange(sel.value); });
      lab.appendChild(sel); (parent || api.controls).appendChild(lab); return sel;
    }
    function update() { compute(); drawBench(); S3.redraw(); var f = stages[stages.length - 1].S; rOut.set(stateName(f)); rI.set(f[0].toFixed(3)); }
    var gI = api.group();
    var selIn = select('mj-polarization-bench-in', '입력', INPUTS, st.inp, function (v) { st.inp = v; update(); }, gI);
    var sA = api.slider({ id: 'mj-polarization-bench-alpha', label: '입력 방위 α (‘방위 α 선편광’일 때)', min: -90, max: 90, step: 0.5, value: st.alpha, parent: gI, format: function (v) { return fs(v, 1) + '°'; }, onInput: function (v) { st.alpha = v; if (st.inp === 'A') update(); } });
    var sG = api.slider({ id: 'mj-polarization-bench-gamma', label: '위상 지연판의 Γ', min: 0, max: 360, step: 1, value: st.G, parent: gI, format: function (v) { return v.toFixed(0) + '°'; }, onInput: function (v) { st.G = v; update(); } });
    var sels = [], sls = [];
    st.slots.forEach(function (s, i) {
      var g = api.group();
      sels.push(select('mj-polarization-bench-t' + i, '자리 ' + (i + 1), TYPES, s.t, function (v) { s.t = v; update(); }, g));
      sls.push(api.slider({ id: 'mj-polarization-bench-th' + i, label: '방위각 θ (회전자는 β)', min: -90, max: 90, step: 0.5, value: s.th, parent: g, format: function (v) { return fs(v, 1) + '°'; }, onInput: function (v) { s.th = v; update(); } }));
    });
    var rOut = api.readout('마지막 상태: '), rI = api.readout('세기 (입력 = 1): ');
    function preset(inp, list) {
      st.inp = inp; selIn.value = inp;
      for (var i = 0; i < 4; i++) { var p = list[i] || ['none', 0]; st.slots[i].t = p[0]; sels[i].value = p[0]; st.slots[i].th = p[1]; sls[i].input.value = p[1]; sls[i].set(p[1]); }
      update();
    }
    var gP = api.group();
    api.button('예제 5', function () { preset('H', [['hwp', 22.5], ['qwp', 0]]); }, { parent: gP });
    api.button('예제 6', function () { preset('H', [['qwp', 30]]); }, { parent: gP });
    api.button('문제 2 조건', function () { preset('U', [['pol', 0], ['hwp', 22.5], ['pol', 90]]); }, { parent: gP });
    api.button('문제 16 소자', function () { preset('H', [['qwp', 0], ['rot', 45]]); }, { parent: gP });
    api.button('모두 비우기', function () { preset(st.inp, []); }, { parent: gP });
    update();
  },
});
