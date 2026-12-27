/* 퇴적·층서학 2 ⑫: 고수류 되돌리기. 축 x=동, y=북, z=위. 본문의 로드리게스 식 그대로.
   뒤집힌 층은 180° − δ 를 반대쪽으로 돌리고, 되돌린 법선이 아래를 향하면 부호를 바꾸어 읽는다. */
Sims.register('mj-paleocurrent-restore', {
  title: '고수류 되돌리기 — 층리를 눕히고 장미 도표를 다시 그린다',
  caption: '처음 자료는 예제 14 다. 되돌림 막대를 끌어 앞층리의 극점이 옮겨 가는 길을 따라가 보자(「되돌린 뒤」의 장미 도표와 값은 막대와 상관없이 끝까지 되돌린 결과다). 자료 여덟 개를 넣으면 되돌리기 전에 일관성 비 R̄ 가 더 큰데도 방향은 크게 틀린다. R̄ 는 모인 정도이지 옳은 정도가 아니다. ' +
    '「뒤집힌 층」을 켜면 돌리는 각이 180° − 경사로 바뀌고 도는 방향도 반대가 된다. 극점이 망의 둘레를 넘으면 맞은편에서 다시 들어온다. ' +
    '단순화: 한 번의 회전만 다룬다. 기운 습곡축 둘레로 접힌 층에는 쓸 수 없다. 되돌린 경사가 1° 보다 작은 자료는 방향이 정해지지 않아 셈에서 뺀다.',
  init: function (api) {
    var D = Math.PI / 180, id = 'mj-paleocurrent-restore-', st = { a: 90, d: 30, ov: false, k: 100, na: 120, nd: 25 }, data = [[139, 31]];
    function nrm(a, q) { return [Math.sin(q * D) * Math.sin(a * D), Math.sin(q * D) * Math.cos(a * D), Math.cos(q * D)]; }
    function rot(v, w) {
      var k = [Math.cos(st.a * D), -Math.sin(st.a * D), 0], c = Math.cos(w * D), s = Math.sin(w * D), q = (k[0] * v[0] + k[1] * v[1]) * (1 - c);
      return [v[0] * c + k[1] * v[2] * s + k[0] * q, v[1] * c - k[0] * v[2] * s + k[1] * q, v[2] * c + (k[0] * v[1] - k[1] * v[0]) * s];
    }
    function omega() { return st.ov ? -(180 - st.d) : st.d; }
    function read(v) { if (v[2] < 0) v = [-v[0], -v[1], -v[2]]; return [(Math.atan2(v[0], v[1]) / D + 360) % 360, Math.acos(Math.min(1, v[2])) / D]; }
    function back(o) { return read(rot(nrm(o[0], o[1]), omega())); }
    function stat(L) {
      var S = 0, C = 0, A = 0, n = L.length; if (!n) return null;
      L.forEach(function (o) { S += Math.sin(o[0] * D); C += Math.cos(o[0] * D); A += o[0]; });
      return { R: Math.hypot(S, C) / n, m: (Math.atan2(S, C) / D + 360) % 360, a: A / n, n: n };
    }
    function a3(v) { v = Math.round(v) % 360; return (v < 10 ? '00' : v < 100 ? '0' : '') + v; }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.53; }, label: '되돌리기 전과 후의 장미 도표와, 가운데(좁은 화면에서는 아래) 등면적 망 위 극점의 이동.' });
    var ctx = cv.ctx, r1 = api.readout('되돌리기 전 '), r2 = api.readout('되돌린 뒤 '), r3 = api.readout('회전 ');
    var sa = api.slider({ id: id + 'a', label: '층리의 경사 방향', min: 0, max: 359, step: 1, value: st.a, format: function (v) { return a3(v) + '°'; }, onInput: function (v) { st.a = v; draw(); } });
    var sd = api.slider({ id: id + 'd', label: '층리의 경사', min: 0, max: 80, step: 1, value: st.d, format: function (v) { return v + '°'; }, onInput: function (v) { st.d = v; draw(); } });
    var sk = api.slider({ id: id + 'k', label: '되돌림', min: 0, max: 100, step: 1, value: st.k, format: function (v) { return v + ' %'; }, onInput: function (v) { st.k = v; draw(); } });
    var g0 = api.group(), bo = api.button('뒤집힌 층', function () { flip(!st.ov); }, { parent: g0, toggle: true });
    function flip(v) { st.ov = v; bo.setAttribute('aria-pressed', v ? 'true' : 'false'); draw(); }
    function load(a, d, ov, L) { data = L.map(function (o) { return o.slice(); }); st.ov = ov; bo.setAttribute('aria-pressed', ov ? 'true' : 'false'); sa.set(a); sd.set(d); sk.set(100); list(); }
    api.button('자료 하나(예제 14)', function () { load(90, 30, false, [[139, 31]]); }, { parent: g0 });
    api.button('자료 여덟', function () { load(100, 35, false, SET8); }, { parent: g0 });
    api.button('뒤집힌 층의 자료', function () { load(270, 70, true, SETO); }, { parent: g0 });
    /* 연습용으로 지어낸 자료(정수로 반올림) */
    var SET8 = [[65, 41], [72, 52], [60, 36], [81, 55], [73, 42], [68, 47], [74, 54], [58, 41]], SETO = [[294, 60], [298, 69], [289, 56], [294, 74], [291, 64]];
    api.slider({ id: id + 'na', label: '더할 앞층리의 경사 방향', min: 0, max: 359, step: 1, value: st.na, format: function (v) { return a3(v) + '°'; }, onInput: function (v) { st.na = v; } });
    api.slider({ id: id + 'nd', label: '더할 앞층리의 경사', min: 1, max: 90, step: 1, value: st.nd, format: function (v) { return v + '°'; }, onInput: function (v) { st.nd = v; } });
    var g1 = api.group(); api.button('앞층리 더하기', function () { if (data.length < 24) data.push([st.na, st.nd]); list(); }, { parent: g1, primary: true });
    api.button('모두 지우기', function () { data = []; list(); }, { parent: g1 });
    var g2 = api.group();
    function list() {
      g2.innerHTML = '';
      g2.appendChild(api.el('span', null, data.length ? '재어 놓은 앞층리(누르면 지운다): ' : '앞층리 자료가 없다.'));
      data.forEach(function (o, i) { var b = api.button(a3(o[0]) + '°/' + o[1] + '° ×', function () { data.splice(i, 1); list(); }, { parent: g2 }); b.setAttribute('aria-label', '앞층리 ' + a3(o[0]) + '도 경사 ' + o[1] + '도 지우기'); });
      draw();
    }
    function draw() {
      var t = api.tokens(), w = cv.w, h = cv.h, small = w < 560;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      var before = data.map(function (o) { return [o[0], o[1]]; }), aft = data.map(back), after = aft.filter(function (o) { return o[1] >= 1; }), sb = stat(before), sf = stat(after);
      function txt(s, x, y, col, al, bold) { ctx.font = (bold ? 'bold ' : '') + '13px ' + t.fontBody; ctx.textAlign = al || 'center'; ctx.strokeStyle = t.surface; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || t.figInk; ctx.fillText(s, x, y); }
      function ring(cx, cy, R, fill) { ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.fillStyle = fill; ctx.fill(); }
      function arr(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - 7 * Math.cos(a), y2 - 7 * Math.sin(a)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 11 * Math.cos(a - 0.42), y2 - 11 * Math.sin(a - 0.42)); ctx.lineTo(x2 - 11 * Math.cos(a + 0.42), y2 - 11 * Math.sin(a + 0.42)); ctx.closePath(); ctx.fill(); }
      function rose(cx, cy, R, L, s, name, col, soft) {
        var n = [], i, mx = 0; for (i = 0; i < 12; i++) n[i] = 0; L.forEach(function (o) { n[Math.floor((o[0] + 1e-7) % 360 / 30)]++; }); n.forEach(function (v) { mx = Math.max(mx, v); });
        ring(cx, cy, R, t.figPanel); ctx.strokeStyle = t.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.stroke();
        for (i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + R * Math.sin(i * 30 * D), cy - R * Math.cos(i * 30 * D)); ctx.lineWidth = 0.6; ctx.stroke(); }
        for (i = 0; i < 12; i++) if (n[i]) { var r = R * Math.sqrt(n[i] / mx); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, (i * 30 - 90) * D, (i * 30 - 60) * D); ctx.closePath(); ctx.fillStyle = soft; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke(); }
        if (s && s.R > 0.1) arr(cx, cy, cx + R * 0.94 * Math.sin(s.m * D), cy - R * 0.94 * Math.cos(s.m * D), t.figInk);
        txt('북', cx, cy - R - 10); txt(name, cx, cy - R - 28, col, 'center', true);
        txt(s ? '벡터 평균 ' + (s.R > 0.1 ? a3(s.m) + '°' : '뜻이 없음') : '자료 없음', cx, cy + R + 18, t.figInk, 'center', true);
        if (s) { txt('R̄ = ' + s.R.toFixed(2) + ',  N = ' + s.n, cx, cy + R + 37); txt('산술 평균 ' + s.a.toFixed(0) + '°', cx, cy + R + 56, t.figMuted); }
      }
      var R, R2, c1, c2, c3;
      if (small) { R = Math.min(w * 0.205, 92); R2 = Math.min(w * 0.36, 150); c1 = [w * 0.25, R + 44]; c2 = [w * 0.75, R + 44]; c3 = [w / 2, 2 * R + 160 + R2]; }
      else { R = Math.min(w * 0.125, h * 0.32); R2 = Math.min(w * 0.17, h * 0.34); c1 = [w * 0.16, h * 0.47]; c2 = [w * 0.84, h * 0.47]; c3 = [w * 0.5, h * 0.46]; }
      rose(c1[0], c1[1], R, before, sb, small ? '되돌리기 전' : '되돌리기 전(잰 그대로)', t.figRed, t.figSoftRed);
      rose(c2[0], c2[1], R, after, sf, '되돌린 뒤', t.figBlue, t.figSoftBlue);
      /* 등면적 망(아래 반구) */
      var cx = c3[0], cy = c3[1], i; ring(cx, cy, R2, t.figPanel); ctx.strokeStyle = t.figLine; ctx.lineWidth = 0.8; ctx.setLineDash([2, 3]);
      [30, 60].forEach(function (q) { ctx.beginPath(); ctx.arc(cx, cy, R2 * Math.SQRT2 * Math.sin((90 - q) / 2 * D), 0, 6.2832); ctx.stroke(); }); ctx.setLineDash([]);
      ctx.strokeStyle = t.figInk; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, R2, 0, 6.2832); ctx.stroke();
      var ax = [Math.cos(st.a * D), -Math.sin(st.a * D)]; ctx.strokeStyle = t.figGreen; ctx.lineWidth = 2; ctx.setLineDash([9, 4]); ctx.beginPath(); ctx.moveTo(cx - R2 * ax[0], cy + R2 * ax[1]); ctx.lineTo(cx + R2 * ax[0], cy - R2 * ax[1]); ctx.stroke(); ctx.setLineDash([]);
      function pole(v) { var s = v[2] > 0 ? -1 : 1, p = [v[0] * s, v[1] * s, v[2] * s], q = Math.hypot(p[0], p[1]), r = R2 * Math.SQRT2 * Math.sin(Math.acos(Math.min(1, -p[2])) / 2); return q < 1e-9 ? [cx, cy] : [cx + r * p[0] / q, cy - r * p[1] / q]; }
      function path(v, col, big) {
        var w0 = omega(), N = 90, p, q, j; ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.beginPath();
        for (j = 0; j <= N; j++) { q = pole(rot(v, w0 * j / N)); if (!p || Math.hypot(q[0] - p[0], q[1] - p[1]) > R2 * 0.5) ctx.moveTo(q[0], q[1]); else ctx.lineTo(q[0], q[1]); p = q; } ctx.stroke(); ctx.setLineDash([]);
        q = pole(v); ctx.beginPath(); ctx.arc(q[0], q[1], big ? 4 : 3, 0, 6.3); ctx.fillStyle = col; ctx.fill();
        q = pole(rot(v, w0 * st.k / 100)); ctx.beginPath(); if (big) ctx.rect(q[0] - 6, q[1] - 6, 12, 12); else ctx.arc(q[0], q[1], 5.5, 0, 6.3); ctx.fillStyle = t.figPanel; ctx.fill(); ctx.lineWidth = 2.4; ctx.stroke();
      }
      data.forEach(function (o) { path(nrm(o[0], o[1]), t.figRed, false); }); path(nrm(st.a, st.d), t.figInk, true);
      txt('극점의 이동(등면적 망, 아래 반구)', cx, cy - R2 - 28, t.figInk, 'center', true); txt('북', cx, cy - R2 - 10);
      txt('네모: 층리   동그라미: 앞층리', cx, cy + R2 + 17); txt('긴 점선: 회전축(층리의 주향)', cx, cy + R2 + 35, t.figGreen);
      if (!small) txt('꽃잎은 흐름이 가는 쪽, 30° 칸, 반지름 ∝ √횟수', w / 2, h - 10, t.figMuted); else txt('꽃잎: 흐름이 가는 쪽, 30° 칸, 반지름 ∝ √횟수', w / 2, h - 10, t.figMuted);
      function one(L, s) { return !s ? '자료 없음' : L.length === 1 ? a3(L[0][0]) + '°, 경사 ' + L[0][1].toFixed(0) + '°' : s.R > 0.1 ? a3(s.m) + '°, R̄ = ' + s.R.toFixed(3) : 'R̄ = ' + s.R.toFixed(3) + ' (평균 방향은 뜻이 없음)'; }
      r1.set(one(before, sb)); r2.set(after.length < aft.length && !after.length && aft.length ? '방향이 정해지지 않음(거의 수평)' : one(after, sf));
      r3.set((st.ov ? '180° − ' + st.d + '° = ' + (180 - st.d) + '°, 반대쪽으로' : st.d + '°') + (st.k < 100 ? ' 가운데 ' + st.k + ' %' : ''));
    }
    api.onResize(draw); api.onTheme(draw); list();
  }
});
