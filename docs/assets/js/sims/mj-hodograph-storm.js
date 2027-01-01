/* 대기과학 8 뇌우의 종류·호도그래프(⑨, 북반구): SRH(0~3 km) = Σ (u2' v1' − u1' v2'), ' = 바람 − C. BRN = CAPE/(½U²), U = 0~6 km 바람의 차. */
Sims.register('mj-hodograph-storm', {
  title: '호도그래프와 뇌우의 환경 (북반구)',
  caption: '네 높이의 바람 점이나 뇌우의 이동 속도 C 를 끌어 옮겨 보자(점을 고르고 막대로 옮겨도 된다). 바람은 그대로 두고 C 만 곡선의 반대편으로 옮기면 SRH 의 부호가 바뀐다. 지면의 바람이 아니라 뇌우에서 본 상대 바람이 회전을 정하기 때문이다. ' +
    '단순화: 네 높이 사이는 직선으로 이었고, BRN 의 U 는 0 km 와 6 km 바람의 차이며, 종류는 본문 표의 시어 경계만으로 어림한다. 들어 올림·습도·억제는 들어 있지 않다. 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-hodograph-storm', NM = ['0 km', '1 km', '3 km', '6 km', 'C'], LO = -30, HI = 40, EX = [[-5, 5], [2, 10], [12, 8], [22, 6], [9, 1]];
    var P = EX.map(function (p) { return p.slice(); }), cape = 2200, sel = 4, lock = false;
    /* calc-begin */
    function calc(P, cape) {
      var r = P.slice(0, 4).map(function (p) { return [p[0] - P[4][0], p[1] - P[4][1]]; });
      var lay = [0, 1].map(function (i) { return r[i + 1][0] * r[i][1] - r[i][0] * r[i + 1][1]; });
      var U = Math.hypot(P[3][0] - P[0][0], P[3][1] - P[0][1]);
      return { rel: r, lay: lay, srh: lay[0] + lay[1], U: U, brn: U > 0 ? cape / (0.5 * U * U) : null, kind: U < 10 ? '단일 세포' : U < 20 ? '다중 세포' : '슈퍼셀' };
    }
    /* calc-end */
    var cv = api.canvas({ aspect: function (w) { var s = Math.min(w, 620); return (s + 58) / w; }, label: '호도그래프. 네 높이의 바람 점과 뇌우의 이동 속도 C, C 에서 각 점까지의 상대 바람 화살표, 0~3 km 층이 C 와 둘러싼 넓이.' }), ctx = cv.ctx;
    var rS = api.readout('0~3 km SRH '), rU = api.readout('0~6 km 시어 '), rB = api.readout('BRN '), rK = api.readout('시어로 본 종류(어림일 뿐, 들어 올림은 따로 본다) ');
    function num(v, d) { var s = Math.abs(v).toFixed(d || 0); return (+s === 0 ? '' : v < 0 ? '−' : '') + s; }
    api.slider({ id: ID + '-cape', label: 'CAPE', min: 0, max: 4000, step: 50, value: cape, format: function (v) { return v + ' J/kg'; }, onInput: function (v) { cape = v; draw(); } });
    var g = api.group(), bs = NM.map(function (n, i) { return api.button(i < 4 ? n + ' 바람' : '이동 속도 C', function () { pick(i); draw(); }, { parent: g, toggle: true, pressed: i === sel }); });
    function sl(k, label) { return api.slider({ id: ID + '-' + (k ? 'v' : 'u'), label: label, min: LO, max: HI, step: 0.5, value: P[sel][k], format: function (v) { return NM[sel] + ': ' + num(v, 1) + ' m/s'; }, onInput: function (v) { if (lock) return; P[sel][k] = v; draw(); } }); }
    var sU = sl(0, '고른 점의 u (동쪽이 +)'), sV = sl(1, '고른 점의 v (북쪽이 +)');
    function sync() { lock = true; sU.set(P[sel][0]); sV.set(P[sel][1]); lock = false; }
    function pick(i) { sel = i; bs.forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === i)); }); sync(); }
    var g2 = api.group();
    api.button('예제 11 의 값으로', function () { EX.forEach(function (p, i) { P[i] = p.slice(); }); sync(); draw(); }, { parent: g2 });
    api.button('네 높이의 바람을 똑같이', function () { for (var i = 1; i < 4; i++) P[i] = P[0].slice(); sync(); draw(); }, { parent: g2 });
    var B = {};
    function X(u) { return B.x + (u - LO) / (HI - LO) * B.s; } function Y(v) { return B.y + B.s - (v - LO) / (HI - LO) * B.s; }
    var c = cv.canvas, drag = -1;
    function at(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left) * cv.w / r.width, (e.clientY - r.top) * cv.h / r.height]; }
    function hit(p) { var best = -1, bd = 24; [sel, 4, 0, 1, 2, 3].forEach(function (i) { var d = Math.hypot(X(P[i][0]) - p[0], Y(P[i][1]) - p[1]); if (d < bd - 0.01) { bd = d; best = i; } }); return best; }
    c.style.touchAction = 'pan-y';
    c.addEventListener('touchstart', function (e) { if (e.touches.length === 1 && hit(at(e.touches[0])) >= 0) e.preventDefault(); }, { passive: false });
    c.addEventListener('pointerdown', function (e) { var i = hit(at(e)); if (i < 0) return; drag = i; pick(i); try { c.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ } e.preventDefault(); draw(); });
    c.addEventListener('pointermove', function (e) {
      var p = at(e); if (drag < 0) { c.style.cursor = hit(p) >= 0 ? 'grab' : 'default'; return; }
      function cl(v) { return Math.max(LO, Math.min(HI, Math.round(v * 2) / 2)); }
      P[drag] = [cl(LO + (p[0] - B.x) / B.s * (HI - LO)), cl(LO + (B.y + B.s - p[1]) / B.s * (HI - LO))]; sync(); draw();
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { drag = -1; }); });
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, q = calc(P, cape), i, small = w < 560;
      B.s = Math.min(w, 620) - 34; B.x = (w - B.s) / 2 + 10; B.y = 6;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(s, x, y, a, b, col, sz, bg) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = a || 'left'; ctx.strokeStyle = bg || T.figPanel; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, col, lw, d) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function head(x1, y1, x2, y2, col, hd) { var L = Math.hypot(x2 - x1, y2 - y1); if (L < 4) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L; hd = Math.min(hd, L * 0.6); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hd * ux - hd * 0.42 * uy, y2 - hd * uy + hd * 0.42 * ux); ctx.lineTo(x2 - hd * ux + hd * 0.42 * uy, y2 - hd * uy - hd * 0.42 * ux); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      ctx.fillStyle = T.figPanel; ctx.fillRect(B.x, B.y, B.s, B.s);
      ctx.save(); ctx.beginPath(); ctx.rect(B.x, B.y, B.s, B.s); ctx.clip();
      for (i = 10; i <= 50; i += 10) { ctx.beginPath(); ctx.arc(X(0), Y(0), i * B.s / (HI - LO), 0, 7); ctx.setLineDash([3, 4]); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]); }
      ln(X(LO), Y(0), X(HI), Y(0), T.figMuted, 1.2); ln(X(0), Y(LO), X(0), Y(HI), T.figMuted, 1.2);
      var cx = X(P[4][0]), cy = Y(P[4][1]);
      [0, 1].forEach(function (k) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(X(P[k][0]), Y(P[k][1])); ctx.lineTo(X(P[k + 1][0]), Y(P[k + 1][1])); ctx.closePath(); ctx.fillStyle = q.lay[k] >= 0 ? T.figSoftAmber : T.figSoftViolet; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1; });
      for (i = 0; i < 3; i++) { var x1 = X(P[i][0]), y1 = Y(P[i][1]), x2 = X(P[i + 1][0]), y2 = Y(P[i + 1][1]); ln(x1, y1, x2, y2, T.figBlue, 3.2); if (Math.hypot(x2 - x1, y2 - y1) > 26) head(x1, y1, x1 + (x2 - x1) * 0.56, y1 + (y2 - y1) * 0.56, T.figBlue, 12); }
      for (i = 0; i < 4; i++) { var px = X(P[i][0]), py = Y(P[i][1]), L = Math.hypot(px - cx, py - cy); if (L < 14) continue; var f = (L - 7) / L; ln(cx, cy, cx + (px - cx) * f * 0.97, cy + (py - cy) * f * 0.97, T.figTeal, 1.8, [6, 3]); head(cx, cy, cx + (px - cx) * f, cy + (py - cy) * f, T.figTeal, 10); }
      [0, 1].forEach(function (k) { var mx = (cx + X(P[k][0]) + X(P[k + 1][0])) / 3, my = (cy + Y(P[k][1]) + Y(P[k + 1][1])) / 3, ar = Math.abs(q.lay[k]) / 2 * Math.pow(B.s / (HI - LO), 2); if (ar > 700) tx(q.lay[k] > 0 ? '+' : '−', mx, my, 'center', true, null, 17); });
      ctx.restore(); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(B.x, B.y, B.s, B.s);
      for (i = -30; i <= 40; i += 10) { tx(num(i), X(i), B.y + B.s + 10, i === 40 ? 'right' : 'center', false, T.figMuted, 11, T.figPaper); if (i > -30) tx(num(i), B.x - 5, Y(i) + (i === 40 ? 6 : 0), 'right', false, T.figMuted, 11, T.figPaper); }
      tx('u (동쪽 →, m/s)', X(HI) - 5, Y(0) + 12, 'right', false, T.figMuted, 11); tx('v (북쪽 ↑, m/s)', X(0) + 5, B.y + 10, 'left', false, T.figMuted, 11);
      for (i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(X(P[i][0]), Y(P[i][1]), i === sel ? 8 : 6, 0, 7); ctx.fillStyle = i === sel ? T.figBlue : T.figPanel; ctx.fill(); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.4; ctx.stroke(); }
      var seen = {}; for (i = 0; i < 4; i++) { var key = P[i].join(); (seen[key] = seen[key] || []).push(NM[i].replace(' km', '')); }
      Object.keys(seen).forEach(function (k) { var p = k.split(','), yy = Y(+p[1]); tx(seen[k].join('·') + ' km', Math.max(B.x + 24, Math.min(B.x + B.s - 24, X(+p[0]))), yy < B.y + 22 ? yy + 18 : yy - 17, 'center', true, null, 12); });
      var R = sel === 4 ? 10 : 8; ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx, cy - R); ctx.lineTo(cx + R, cy); ctx.lineTo(cx, cy + R); ctx.closePath(); ctx.fillStyle = T.figRed; ctx.fill(); ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1.5; ctx.stroke(); var up = q.rel.reduce(function (a, r) { return a + r[1]; }, 0) < 0; if (cy > B.y + B.s - 26) up = true; if (cy < B.y + 26) up = false; tx('C', cx, cy + (up ? -20 : 19), 'center', true, null, 13);
      tx(small ? '파선 = 뇌우에서 본 상대 바람, 칠한 곳 = 0~3 km 층' : '굵은 선 = 호도그래프, 파선 화살표 = 뇌우에서 본 상대 바람, 칠한 곳 = 0~3 km 층이 C 와 둘러싼 넓이(+ / −)', 4, h - 26, 'left', false, T.figMuted, 11, T.figPaper);
      tx('원리를 보는 모형이며 예보·판단에 쓰지 않는다.', 4, h - 10, 'left', true, null, 11, T.figPaper);
      var s0 = Math.round(q.srh); rS.set((s0 > 0 ? '+' : '') + num(q.srh) + ' m²/s²' + (s0 > 0 ? ' (반시계, 저기압성 쪽)' : s0 < 0 ? ' (시계, 고기압성 쪽)' : ' (알짜 회전 없음)'));
      rU.set(q.U.toFixed(1) + ' m/s'); rB.set(q.brn == null ? '정할 수 없음 (시어 0)' : q.brn.toFixed(q.brn < 100 ? 1 : 0));
      rK.set(cape === 0 ? '부력이 없어 깊은 뇌우가 서지 않음' : q.brn != null && q.brn < 1 ? '시어의 에너지가 부력보다 커서 구름이 찢기기 쉬움' : q.kind + ' 쪽의 짜임새');
    }
    api.onResize(draw); draw();
  }
});
