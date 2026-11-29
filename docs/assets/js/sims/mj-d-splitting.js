/* 무기화학 8: d 오비탈 갈라짐 탐색기 — 기하·d 전자 수·Δ·P 에 따른 준위, 전자 배치, CFSE, 홀전자 수, 자기 모멘트, 흡수와 보이는 색 */
(function () {
  var ON = ['d_xy', 'd_xz', 'd_yz', 'd_x²−y²', 'd_z²'];
  var OLAB = ['xy', 'xz', 'yz', 'x²−y²', 'z²'];
  // 점전하 모형의 각 인자(Dq 단위): 적도 리간드 4개(4차·2차), 축 리간드 2개(4차·2차). 2차 항 계수 11.99 는 평면 사각형 값(12.28, 2.28, −4.28, −5.14 Dq)에 맞춘 값
  var A4E = [-32 / 7, -12 / 7, -12 / 7, 38 / 7, 18 / 7], A4A = [4 / 7, -16 / 7, -16 / 7, 4 / 7, 24 / 7];
  var A2E = [4 / 7, -2 / 7, -2 / 7, 4 / 7, -4 / 7], G2 = 11.99;
  // 실제 평면 사각형 착물은 결합이 짧아(리간드 4개) 같은 금속·리간드의 팔면체보다 갈라짐이 크다. 점전하 값의 무늬는 두고 크기만 KSP 배(Dq′ = KSP·Dq)로 키운다.
  // → [Ni(CN)₄]²⁻: Δ₁ = 10Dq′ ≈ 1.7 × 14 800 ≈ 25 000 cm⁻¹ (실제 강한장 평면 사각형 착물의 d(xy)→d(x²−y²) 간격 규모)
  var KSP = 1.7;
  var METALS = [
    { n: 'Mn²⁺', d: 5, g: 8000, P: 25500 }, { n: 'Ni²⁺', d: 8, g: 8700, P: 20000, est: 1 }, { n: 'Co²⁺', d: 7, g: 9000, P: 22500 },
    { n: 'V²⁺', d: 3, g: 12000 }, { n: 'Fe³⁺', d: 5, g: 14000, P: 30000 }, { n: 'Cr³⁺', d: 3, g: 17400 },
    { n: 'Co³⁺', d: 6, g: 18200, P: 21000 }, { n: 'Rh³⁺', d: 6, g: 27000, P: 15000, est: 1 }, { n: 'Pt⁴⁺', d: 6, g: 36000, P: 15000, est: 1 }];
  var LIGS = [{ n: 'Br⁻', f: 0.72 }, { n: 'Cl⁻', f: 0.78 }, { n: 'F⁻', f: 0.9 }, { n: 'H₂O', f: 1.0 }, { n: 'NH₃', f: 1.25 }, { n: 'en', f: 1.28 }, { n: 'CN⁻', f: 1.7 }];
  var GEO = [{ k: 'oh', n: '팔면체' }, { k: 'td', n: '사면체' }, { k: 'sp', n: '평면 사각형' }, { k: 'tet', n: '정방 늘어난 팔면체' }];

  function levels(geo, D, rho) {   // 다섯 오비탈 에너지(cm⁻¹, 무게 중심 0)
    var Dq = D / 10, i, e = [];
    if (geo === 'oh') return [-4, -4, -4, 6, 6].map(function (v) { return v * Dq; });
    if (geo === 'td') { var Dt = 4 / 9 * D; return [0.4, 0.4, 0.4, -0.6, -0.6].map(function (v) { return v * Dt; }); }
    var r5 = geo === 'sp' ? 0 : Math.pow(rho, -5), r3 = geo === 'sp' ? 0 : Math.pow(rho, -3);
    var k = geo === 'sp' ? KSP : 1;
    for (i = 0; i < 5; i++) e.push(k * Dq * (A4E[i] + r5 * A4A[i] + G2 * A2E[i] * (1 - r3)));
    return e;
  }
  function fill(eps, n, P, forceHigh) {   // 0/1/2 점유 전부를 훑어 Σnε + (쌍 수)P 가 최소인 배치(같으면 홀전자 많은 쪽)
    var best = null, occ = [0, 0, 0, 0, 0];
    (function rec(i, left) {
      if (i === 5) {
        if (left) return;
        var E = 0, pr = 0, un = 0;
        for (var k = 0; k < 5; k++) { E += occ[k] * eps[k]; if (occ[k] === 2) pr++; if (occ[k] === 1) un++; }
        if (forceHigh && un !== (n <= 5 ? n : 10 - n)) return;
        var tot = E + pr * P;
        if (!best || tot < best.tot - 1e-6 || (Math.abs(tot - best.tot) < 1e-6 && un > best.un)) best = { occ: occ.slice(), tot: tot, E: E, pr: pr, un: un };
        return;
      }
      for (var v = 0; v <= Math.min(2, left); v++) { occ[i] = v; rec(i + 1, left - v); }
    })(0, n);
    return best;
  }
  function seen(l) {
    if (l < 400) return null; if (l < 430) return ['노랑', '#e8d33a', 2]; if (l < 490) return ['주황', '#f08a2c', 1];
    if (l < 560) return ['빨강–자주', '#b8337a', 0]; if (l < 590) return ['보라', '#7b3fb8', 5]; if (l < 650) return ['파랑', '#2f62d8', 4];
    if (l <= 750) return ['청록', '#1aa6a0', 3]; return null;
  }
  var WHEEL = [['빨강', '#d8343a'], ['주황', '#f08a2c'], ['노랑', '#e8d33a'], ['초록', '#3aa655'], ['파랑', '#2f62d8'], ['보라', '#7b3fb8']];
  function absIdx(l) { if (l < 430) return 5; if (l < 490) return 4; if (l < 560) return 3; if (l < 590) return 2; if (l < 650) return 1; return 0; }

  Sims.register('mj-d-splitting', {
    title: 'd 오비탈 갈라짐 탐색기 — 기하, 전자 배치, 자기 모멘트, 색',
    caption: '기하와 d 전자 수, Δ(같은 금속·리간드로 만든 팔면체의 Δo), 짝지음 에너지 P를 바꾸거나 금속 이온·리간드를 골라(Δo ≈ f × g) 보자. 위는 돌려 볼 수 있는 착물과 고른 d 오비탈(파랑 +, 호박색 −), 아래는 준위 도표와 전자 배치이다. ' +
      '전자는 Σ(전자 수 × 오비탈 에너지) + (쌍 수) × P 가 가장 작은 배치로 채우므로 팔면체에서는 Δo > P이면 저스핀이 된다. 사면체(Δt = 4/9 Δo)는 실제로 Δt < P 이므로 언제나 고스핀으로 두었다. 정방 늘어남은 점전하 모형의 값이다. 평면 사각형은 점전하 모형의 무늬(+12.28, +2.28, −4.28, −5.14 Dq′)를 쓰되, 실제 평면 사각형 착물은 결합이 짧아 같은 금속·리간드의 팔면체보다 갈라짐이 크므로 Dq′ = 1.7 Dq로 어림했다. 평면 사각형의 스핀은 맨 위 d(x²−y²)와 그 아래 d(xy)의 간격 Δ₁과 P의 비교로 정해진다(Δ₁ > P이면 d⁸은 반자성, 예: [Ni(CN)₄]²⁻). ' +
      '원고 표에 P가 없는 이온은 어림값(Ni²⁺ 20 000, 4d·5d 이온은 오비탈이 퍼져 작으므로 15 000 cm⁻¹)을 넣는다. ' +
      '흡수 파장은 스핀을 바꾸지 않는 가장 낮은 한 전자 들뜸 에너지로 어림했고(전자가 여럿이면 실제 띠는 여러 개이며 위치도 다르다), 보이는 색은 그 흡수색의 보색으로 어림한 것이다.',
    init: function (api) {
      var st = { geo: 'oh', n: 6, D: 10400, P: 17600, rho: 1.3, orb: 3 };
      var S3 = api.scene3d({ yaw: 0.55, pitch: 0.32, dist: 10, scale: 0.2, label: '착물의 리간드 배치와 고른 d 오비탈',
        aspect: function (w) { return w < 560 ? 0.8 : 0.42; }, draw: draw3d });
      var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.15 : 0.46; }, label: 'd 오비탈 준위 도표, 전자 배치, 보색 원' });
      var ctx = cv.ctx;
      var rC = api.readout('배치 '), rU = api.readout('홀전자 / μ(스핀만) '), rE = api.readout('CFSE '), rA = api.readout('흡수 → 보이는 색 ');
      var gG = api.group(), gb = GEO.map(function (g) { return api.button(g.n, function () { setGeo(g.k); }, { toggle: true, pressed: g.k === st.geo, parent: gG }); });
      var sR = api.slider({ id: 'mj-d-splitting-rho', label: 'z축 결합 길이 (적도의 배수)', min: 1, max: 2, step: 0.01, value: st.rho, format: function (v) { return v.toFixed(2) + '배'; },
        onInput: function (v) { st.rho = v; if (st.geo !== 'tet') setGeo('tet'); else upd(); } });
      var sN = api.slider({ id: 'mj-d-splitting-n', label: 'd 전자 수', min: 0, max: 10, step: 1, value: st.n, format: function (v) { return 'd' + '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt(v) + (v === 10 ? '¹⁰'.slice(0) : ''); },
        onInput: function (v) { st.n = v; upd(); } });
      var sD = api.slider({ id: 'mj-d-splitting-delta', label: 'Δo', min: 5000, max: 40000, step: 100, value: st.D, format: function (v) { return fmt(v) + ' cm⁻¹'; },
        onInput: function (v) { st.D = v; upd(); } });
      var sP = api.slider({ id: 'mj-d-splitting-p', label: '짝지음 에너지 P', min: 10000, max: 30000, step: 100, value: st.P, format: function (v) { return fmt(v) + ' cm⁻¹'; },
        onInput: function (v) { st.P = v; upd(); } });
      var gS = api.group();
      function sel(id, lab, opts) {
        var l = api.el('label'); l.setAttribute('for', id); l.textContent = lab + ' ';
        var s = api.el('select'); s.id = id;
        var o0 = api.el('option', null, '—'); o0.value = ''; s.appendChild(o0);
        opts.forEach(function (o, i) { var e = api.el('option', null, o); e.value = i; s.appendChild(e); });
        l.appendChild(s); gS.appendChild(l); return s;
      }
      var selM = sel('mj-d-splitting-metal', '금속 이온', METALS.map(function (m) { return m.n + ' (d' + '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt(m.d) + ', g ' + (m.g / 1000) + (m.est ? ', P 어림' : '') + ')'; }));
      var selL = sel('mj-d-splitting-lig', '리간드', LIGS.map(function (l) { return l.n + ' (f ' + l.f + ')'; }));
      function fromFG() {
        var m = METALS[+selM.value], l = LIGS[+selL.value];
        if (selM.value !== '') { sN.set(m.d); if (m.P) sP.set(m.P); }
        if (selM.value !== '' && selL.value !== '') { var D = l.f * m.g; st.fg = D; sD.set(Math.max(5000, Math.min(40000, Math.round(D / 100) * 100))); }
        upd();
      }
      selM.addEventListener('change', fromFG); selL.addEventListener('change', fromFG);
      var gO = api.group();
      var ob = OLAB.map(function (o, i) { return api.button('d' + o, function () { st.orb = st.orb === i ? -1 : i; ob.forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === st.orb)); }); S3.redraw(); draw(); }, { toggle: true, pressed: i === st.orb, parent: gO }); });

      function fmt(v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
      function setGeo(k) { st.geo = k; gb.forEach(function (b, i) { b.setAttribute('aria-pressed', String(GEO[i].k === k)); }); upd(); }
      function upd() { S3.redraw(); draw(); }

      // ── 3D: 화학 좌표 (x, y, z) → 장면 좌표 (y, z, x)  (z 위, x 앞, y 오른쪽)
      function W(p) { return [p[1], p[2], p[0]]; }
      function ligPos() {
        var L = [];
        if (st.geo === 'td') { var c = 1.8 / Math.sqrt(3); [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].forEach(function (p) { L.push([p[0] * c, p[1] * c, p[2] * c]); }); return L; }
        L = [[1.8, 0, 0], [-1.8, 0, 0], [0, 1.8, 0], [0, -1.8, 0]];
        if (st.geo === 'oh') L.push([0, 0, 1.8], [0, 0, -1.8]);
        if (st.geo === 'tet') L.push([0, 0, 1.8 * st.rho], [0, 0, -1.8 * st.rho]);
        return L;
      }
      function lobe(g, u, sign, T, L) {
        var col = sign > 0 ? T.figBlue : T.figAmber;
        [[0.22, 0.1], [0.4, 0.17], [0.6, 0.22], [0.8, 0.22], [0.97, 0.15], [1.07, 0.07]].forEach(function (q) {
          g.sphere(W([u[0] * q[0] * L, u[1] * q[0] * L, u[2] * q[0] * L]), q[1] * L, col, { alpha: 0.78 });
        });
      }
      function draw3d(g, T) {
        var L = 1.45, s2 = Math.SQRT1_2, i;
        [[1, 0, 0, 'x'], [0, 1, 0, 'y'], [0, 0, 1, 'z']].forEach(function (a) {
          g.line(W([-2.6 * a[0], -2.6 * a[1], -2.6 * a[2]]), W([2.6 * a[0], 2.6 * a[1], 2.6 * a[2]]), T.figLine, { width: 1 });
          g.text(W([2.8 * a[0], 2.8 * a[1], 2.8 * a[2]]), a[3], { color: T.figMuted, size: 12 });
        });
        if (st.orb >= 0) {
          var o = st.orb;
          if (o === 0) { lobe(g, [s2, s2, 0], 1, T, L); lobe(g, [-s2, -s2, 0], 1, T, L); lobe(g, [s2, -s2, 0], -1, T, L); lobe(g, [-s2, s2, 0], -1, T, L); }
          if (o === 1) { lobe(g, [s2, 0, s2], 1, T, L); lobe(g, [-s2, 0, -s2], 1, T, L); lobe(g, [s2, 0, -s2], -1, T, L); lobe(g, [-s2, 0, s2], -1, T, L); }
          if (o === 2) { lobe(g, [0, s2, s2], 1, T, L); lobe(g, [0, -s2, -s2], 1, T, L); lobe(g, [0, s2, -s2], -1, T, L); lobe(g, [0, -s2, s2], -1, T, L); }
          if (o === 3) { lobe(g, [1, 0, 0], 1, T, L); lobe(g, [-1, 0, 0], 1, T, L); lobe(g, [0, 1, 0], -1, T, L); lobe(g, [0, -1, 0], -1, T, L); }
          if (o === 4) {
            lobe(g, [0, 0, 1], 1, T, L * 1.05); lobe(g, [0, 0, -1], 1, T, L * 1.05);
            for (i = 0; i < 14; i++) { var a = i / 14 * 2 * Math.PI; g.sphere(W([0.5 * L * Math.cos(a), 0.5 * L * Math.sin(a), 0]), 0.12 * L, T.figAmber, { alpha: 0.78 }); }
          }
        }
        ligPos().forEach(function (p) {
          g.line([0, 0, 0], W(p), T.figInk, { width: 2 });
          g.sphere(W(p), 0.2, T.figLine, {});
        });
        g.sphere([0, 0, 0], 0.22, T.figTeal, {});
      }

      function state() {
        var e = levels(st.geo, st.D, st.rho), c = fill(e, st.n, st.P, st.geo === 'td');
        var hiPairs = Math.max(0, st.n - 5);
        var cf = c.E + (c.pr - hiPairs) * st.P;
        // 스핀을 바꾸지 않는 가장 낮은 한 전자 들뜸
        var best = null, i, j;
        for (i = 0; i < 5; i++) for (j = 0; j < 5; j++) {
          if (!c.occ[i] || e[j] - e[i] < 300) continue;
          var ok = (c.occ[j] === 0) || (c.occ[j] === 1 && c.occ[i] === 2);
          if (ok && (!best || e[j] - e[i] < best)) best = e[j] - e[i];
        }
        return { e: e, c: c, cf: cf, ex: best };
      }
      function draw() {
        var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560, s = state(), f = T.fontBody;
        ctx.clearRect(0, 0, w, h);
        var dw = narrow ? w : w * 0.66, top = 18, bot = narrow ? h * 0.6 : h - 16;
        var lo = Math.min.apply(null, s.e), hi = Math.max.apply(null, s.e), span = Math.max(hi - lo, 24000) * 1.12;
        var sc = (bot - top - 20) / span, cen = (hi + lo) / 2;
        var Y = function (E) { return (top + bot) / 2 + 6 - (E - cen) * sc; }, mid = Y(0);
        ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(10, mid); ctx.lineTo(dw - 10, mid); ctx.stroke(); ctx.setLineDash([]);
        ctx.font = '11px ' + f; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.fillText('무게 중심', 12, mid - 4);
        // 겹치는 준위는 나란히
        var groups = [];
        s.e.forEach(function (E, i) {
          var gq = groups.filter(function (q) { return Math.abs(q.E - E) < 1; })[0];
          if (gq) gq.m.push(i); else groups.push({ E: E, m: [i] });
        });
        var bw = narrow ? 28 : 36, gap = narrow ? 8 : 10, cx = narrow ? dw * 0.3 : dw * 0.42, prevG = null;
        var Dunit = st.geo === 'td' ? 4 / 9 * st.D : st.D, uname = st.geo === 'td' ? 'Δt' : 'Δo';
        groups.sort(function (a, b) { return b.E - a.E; });
        var lastLy = -1e9, colX = 0;
        groups.forEach(function (q) {
          var tot = q.m.length * bw + (q.m.length - 1) * gap, x0 = cx - tot / 2, y = Y(q.E);
          if (prevG && Math.abs(prevG.y - y) < 24) x0 = prevG.x1 + 14;
          prevG = { y: y, x1: x0 + tot }; q.x0 = x0; q.tot = tot; colX = Math.max(colX, x0 + tot + 12);
        });
        groups.forEach(function (q) {
          var tot = q.tot, x0 = q.x0, y = Y(q.E);
          q.m.forEach(function (i, k) {
            var x = x0 + k * (bw + gap);
            ctx.strokeStyle = i === st.orb ? T.figAccent : T.figInk; ctx.lineWidth = i === st.orb ? 4 : 2.6;
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + bw, y); ctx.stroke();
            var o = s.c.occ[i]; ctx.strokeStyle = T.figInk; ctx.fillStyle = T.figInk; ctx.lineWidth = 1.6;
            function arr(ax, up) {
              var y1 = up ? y + 9 : y - 12, y2 = up ? y - 12 : y + 9;
              ctx.beginPath(); ctx.moveTo(ax, y1); ctx.lineTo(ax, y2); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(ax, y2); ctx.lineTo(ax - 3.5, y2 + (up ? 5 : -5)); ctx.lineTo(ax + 3.5, y2 + (up ? 5 : -5)); ctx.closePath(); ctx.fill();
            }
            if (o >= 1) arr(x + bw / 2 - (o === 2 ? 5 : 0), true);
            if (o === 2) arr(x + bw / 2 + 5, false);
          });
          ctx.textAlign = 'left'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + f;
          var lbl = q.m.map(function (i) { return OLAB[i]; }).join(', ');
          var frac = q.E / Dunit, ftxt = (st.geo === 'sp' || st.geo === 'tet') ? (q.E >= 0 ? '+' : '−') + Math.abs(q.E / (st.D / 10) / (st.geo === 'sp' ? KSP : 1)).toFixed(2) + (st.geo === 'sp' ? 'Dq′' : 'Dq') : (q.E >= 0 ? '+' : '−') + Math.abs(frac).toFixed(1) + uname;
          var ly = Math.max(y, lastLy + 28); lastLy = ly;
          var lx = Math.max(colX, cx + 1.5 * bw + gap + 10);
          if (Math.abs(ly - y) > 1) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(x0 + tot + 3, y); ctx.lineTo(lx - 3, ly - 6); ctx.stroke(); }
          ctx.fillText(lbl, lx, ly - 2);
          ctx.fillStyle = T.figMuted; ctx.font = '11px ' + f; ctx.fillText(ftxt + ' (' + (q.E >= 0 ? '+' : '−') + fmt(Math.abs(q.E)) + ')', lx, ly + 12);
        });
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'left'; ctx.font = '11px ' + f; ctx.fillText('에너지 (cm⁻¹, 무게 중심 0)', 12, top + 2);
        // 보색 원
        var wx = narrow ? w * 0.5 : w * 0.84, wy = narrow ? h * 0.83 : h * 0.42, R = narrow ? Math.min(w * 0.17, 56) : Math.min(w * 0.11, 62);
        var lam = s.ex ? 1e7 / s.ex : null, see = lam ? seen(lam) : null, ai = lam && lam >= 400 && lam <= 750 ? absIdx(lam) : -1;
        WHEEL.forEach(function (c, i) {
          var a0 = -Math.PI / 2 + (i - 0.5) * Math.PI / 3, a1 = a0 + Math.PI / 3;
          ctx.beginPath(); ctx.moveTo(wx, wy); ctx.arc(wx, wy, R, a0, a1); ctx.closePath(); ctx.fillStyle = c[1]; ctx.globalAlpha = (ai < 0 || i === ai || i === (ai + 3) % 6) ? 1 : 0.3; ctx.fill(); ctx.globalAlpha = 1;
          var am = (a0 + a1) / 2;
          ctx.fillStyle = T.figInk; ctx.font = '11px ' + f; ctx.textAlign = 'center'; ctx.fillText(c[0], wx + (R + 14) * Math.cos(am), wy + (R + 14) * Math.sin(am) + 4);
        });
        if (ai >= 0) {
          var aa = -Math.PI / 2 + ai * Math.PI / 3, ab = aa + Math.PI;
          ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(wx + R * 0.6 * Math.cos(aa), wy + R * 0.6 * Math.sin(aa)); ctx.lineTo(wx + R * 0.6 * Math.cos(ab), wy + R * 0.6 * Math.sin(ab)); ctx.stroke();
          ctx.font = 'bold 11px ' + f; ctx.lineWidth = 3; ctx.strokeStyle = '#1d2638'; ctx.fillStyle = '#fff';
          [['흡수', aa], ['보임', ab]].forEach(function (t) { var tx = wx + R * 0.62 * Math.cos(t[1]), ty = wy + R * 0.62 * Math.sin(t[1]) + 4; ctx.strokeText(t[0], tx, ty); ctx.fillText(t[0], tx, ty); });
        }
        ctx.fillStyle = T.figMuted; ctx.font = '11px ' + f; ctx.textAlign = 'center'; ctx.fillText('보색 원(어림)', wx, wy + R + 32);
        // 읽기
        function spTxt() {   // 평면 사각형: Δ₁ = E(x²−y²) − E(xy) 와 P 의 비교
          if (st.geo !== 'sp') return '';
          var d1 = s.e[3] - s.e[0], t = ' — Δ₁ = ' + fmt(d1) + ' cm⁻¹ ' + (d1 > st.P ? '> P' : '< P');
          if (st.n === 8) t += c.un === 0 ? ', 반자성' : ', 상자성 — 실제로 이런 약한장 d⁸ 은 평면 사각형보다 사면체(예: [NiCl₄]²⁻)나 팔면체가 안정';
          return t;
        }
        var c = s.c, cfD = s.cf / Dunit, cfP = c.pr - Math.max(0, st.n - 5);
        rC.set(s.e.map(function (E, i) { return { E: E, i: i }; }).sort(function (a, b) { return a.E - b.E; }).filter(function (q) { return c.occ[q.i]; })
          .map(function (q) { return OLAB[q.i] + (c.occ[q.i] === 2 ? '²' : '¹'); }).join(' ') + (st.n === 0 ? '비어 있음' : '') +
          ((st.n >= 4 && st.n <= 7 && st.geo === 'oh') ? (c.un === (st.n <= 5 ? st.n : 10 - st.n) ? ' — 고스핀 (Δo < P)' : ' — 저스핀 (Δo > P)') : '') + (st.geo === 'td' && st.n > 2 && st.n < 8 ? ' — 고스핀' : '') + spTxt());
        rU.set(c.un + '개 / ' + Math.sqrt(c.un * (c.un + 2)).toFixed(2) + ' μB');
        var unitTxt = (st.geo === 'sp' || st.geo === 'tet') ? (s.cf - cfP * st.P) / (st.D / 10) / (st.geo === 'sp' ? KSP : 1) : null;
        rE.set((unitTxt !== null ? (unitTxt >= 0 ? '' : '−') + Math.abs(unitTxt).toFixed(2) + (st.geo === 'sp' ? 'Dq′' : 'Dq') : ((s.cf - cfP * st.P) / Dunit).toFixed(1).replace('-', '−') + uname) +
          (cfP > 0 ? ' + ' + cfP + 'P' : '') + ' = ' + (s.cf < 0 ? '−' : '') + fmt(Math.abs(s.cf)) + ' cm⁻¹');
        if (st.n === 0 || st.n === 10) rA.set('색 없음 — d–d 전이 없음 (d' + (st.n ? '¹⁰' : '⁰') + ')');
        else if (!s.ex) rA.set('스핀 허용 d–d 전이 없음 → 스핀 금지로 매우 옅음' + (st.n === 5 ? ' (d⁵ 고스핀)' : ''));
        else if (lam > 750) rA.set(Math.round(lam) + ' nm (근적외선) → 가시광 흡수가 약함');
        else if (lam < 400) rA.set(Math.round(lam) + ' nm (자외선) → 거의 무색');
        else rA.set(Math.round(lam) + ' nm → ' + see[0] + ' 계열');
      }
      api.onResize(draw);
      draw();
    },
  });
})();
