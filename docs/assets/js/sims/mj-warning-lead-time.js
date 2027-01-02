/* 지구물리학 4 ⑩: 조기 경보의 여유 시간과 사각지대
   t_w = √(Δ₁² + h²)/V_P + t_a, τ_w = √(Δ² + h²)/V_S − t_w, Δ_b = √((V_S t_w)² − h²). 지표의 파면 반지름 √((Vt)² − h²) */
Sims.register('mj-warning-lead-time', {
  title: '조기 경보 여유 시간 — 경보와 S파의 달리기',
  caption: '재생을 눌러 P파의 원(점선)이 첫 관측소에 닿고, 처리 시간이 지나 경보가 뜨는 순간 S파의 원(굵은 실선)이 어디까지 갔는지 보자. 그 안쪽이 사각지대다. 관측소가 가깝고 처리가 빠를수록 사각지대가 줄지만 진앙 둘레가 늘 가장 불리하다. 이미 시작된 지진을 알리는 것이지 예지가 아니다. 지도는 가상이며, 속도가 고르고(P파 6.0, S파 3.5 km/s) 한 점에서 떠난 파로 보았다. 관측소 하나만으로 알리고 어림이 틀리는 일(오경보·놓침)은 넣지 않았다.',
  init: function (api) {
    var id = 'mj-warning-lead-time-', VP = 6.0, VS = 3.5, TMAX = 40, D = Math.PI / 180, st = { h: 10, a: 4, d1: 15, t: 4 }, T;
    var polar = function (r, a) { return [r * Math.cos(a * D), r * Math.sin(a * D)]; };   // (동, 북) km
    var others = [polar(45, 100), polar(52, 160), polar(60, -60), polar(75, 40), polar(80, 186)];
    var city = [['A', 20, 62], ['B', 60, -15], ['C', 100, 8]].map(function (c) { return { n: c[0], r: c[1], p: polar(c[1], c[2]) }; });
    function R(d) { return Math.hypot(d, st.h); }
    function tw() { return R(st.d1) / VP + st.a; }
    function front(V, t) { var q = V * V * t * t - st.h * st.h; return q > 0 ? Math.sqrt(q) : 0; }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.13 : 0.52; }, label: '위에서 본 가상의 지도: 진앙, 관측소, 도시와 퍼지는 파면' }), ctx = cv.ctx;
    var rT = api.readout('발진 뒤 시간 '), rW = api.readout('경보 시각 '), rB = api.readout('사각지대 반지름 '), rC = city.map(function (c) { return api.readout('도시 ' + c.n + '(' + c.r + ' km) '); });
    function f1(v) { v = Math.round(v * 10) / 10; return (v < 0 ? '−' : '') + Math.abs(v).toFixed(1); }
    function text(s, x, y, o) {
      o = o || {}; ctx.font = (o.b ? '600 ' : '') + (o.z || 13) + 'px ' + T.fontBody; ctx.textAlign = o.a || 'left';
      if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = T.figPaper; ctx.strokeText(s, x, y); }
      ctx.fillStyle = o.c || T.figInk; ctx.fillText(s, x, y);
    }
    function status(c) {
      var W = tw(), s = R(c.r) / VS;
      if (st.t < W) return st.t >= s ? '흔들림이 닿음 (경보 전)' : '경보 전';
      return s < W ? f1(s - W) + ' s — 경보보다 먼저 흔들림' : '여유 ' + f1(s - W) + ' s' + (st.t >= s ? ' (이제 흔들림)' : '');
    }
    function draw() {
      T = api.tokens(); var w = cv.w, h = cv.h, nar = w < 560, k = nar ? w / 200 : Math.min(h / 140, w * 0.7 / 200), W = 200 * k, H = 140 * k, t = st.t, wt = tw(), on = t >= wt;
      ctx.clearRect(0, 0, w, h);
      function X(p) { return [(p[0] + 90) * k, (70 - p[1]) * k]; }
      var o = X([0, 0]);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.fillStyle = T.figPaper; ctx.fill(); ctx.clip();
      if (on) { var b = front(VS, wt); if (b > 0) { ctx.beginPath(); ctx.arc(o[0], o[1], b * k, 0, 7); ctx.fillStyle = T.figSoftRed; ctx.fill(); ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.4; ctx.setLineDash([2, 4]); ctx.stroke(); ctx.setLineDash([]); } }
      var rp = front(VP, t), rs = front(VS, t);
      if (rp) { ctx.beginPath(); ctx.arc(o[0], o[1], rp * k, 0, 7); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]); }
      if (rs) { ctx.beginPath(); ctx.arc(o[0], o[1], rs * k, 0, 7); ctx.strokeStyle = T.figRed; ctx.lineWidth = 4; ctx.stroke(); }
      function lab(r, s, c, a, dy) { if (r * k < 12) return; var q = polar(r, a), z = X(q); z[1] += dy; if (z[0] > 14 && z[0] < W - 20 && z[1] > 14 && z[1] < H - 8) text(s, z[0], z[1] + 4, { c: c, b: true, a: 'center', halo: true }); }
      lab(rp, 'P파', T.figBlue, 128, 0); lab(rs, 'S파', T.figRed, 270, 13);   // S파 이름은 원 바로 아래 바깥에(「진앙」 글자와 겹치지 않게)
      [polar(st.d1, 215)].concat(others).forEach(function (p, i) {
        var q = X(p), hit = rp >= Math.hypot(p[0], p[1]) - 1e-9 && rp > 0; ctx.beginPath(); ctx.moveTo(q[0], q[1] - 7); ctx.lineTo(q[0] + 7, q[1] + 5); ctx.lineTo(q[0] - 7, q[1] + 5); ctx.closePath();
        ctx.fillStyle = hit ? T.figBlue : T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.stroke();
        if (!i) text('첫 관측소', q[0] - 11, q[1] + 5, { a: 'right', z: 12, halo: true });
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(o[0] - 6, o[1] - 6); ctx.lineTo(o[0] + 6, o[1] + 6); ctx.moveTo(o[0] + 6, o[1] - 6); ctx.lineTo(o[0] - 6, o[1] + 6); ctx.stroke();
      text('진앙', o[0] + 10, o[1] + 15, { z: 12, halo: true });
      city.forEach(function (c) {
        var q = X(c.p), sh = t >= R(c.r) / VS; ctx.fillStyle = sh ? T.figRed : T.figPanel; ctx.fillRect(q[0] - 6, q[1] - 6, 12, 12); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.8; ctx.strokeRect(q[0] - 6, q[1] - 6, 12, 12);
        text(c.n, q[0], q[1] - 11, { a: 'center', b: true, z: 14, halo: true });
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(12, H - 12); ctx.lineTo(12 + 50 * k, H - 12); ctx.stroke(); text('50 km', 12 + 25 * k, H - 18, { a: 'center', z: 12, halo: true });
      if (on) text('경보!', W - 12, 26, { a: 'right', b: true, z: 18, c: T.figRed, halo: true });
      ctx.restore(); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1.2; ctx.strokeRect(0.6, 0.6, W - 1.2, H - 1.2);
      var x = nar ? 4 : W + 16, y = nar ? H + 24 : 24, dy = nar ? 21 : Math.min(27, h / 14), n = 0;
      function row(s, o2) { text(s, x, y + dy * n++, o2); }
      row('발진 뒤 ' + f1(t) + ' s', { b: true, z: 16 });
      var hitT = R(st.d1) / VP;
      row(t < hitT ? 'P파가 첫 관측소로 가는 중' : !on ? '첫 관측소가 잡음, 셈하는 중' : '경보가 나갔다', { b: true, c: on ? T.figRed : T.figInk });
      if (!nar) n += 0.3;
      row('점선 원: P파, 굵은 원: S파', { c: T.figMuted, z: 12 }); row('세모: 관측소(칠하면 P파가 닿음)', { c: T.figMuted, z: 12 }); row('네모: 도시(칠하면 S파가 닿음)', { c: T.figMuted, z: 12 });
      if (on) row(front(VS, wt) > 0 ? '칠한 원판: 경보 사각지대' : '이 조건에서는 사각지대가 없다', { c: T.figMuted, z: 12 });
      rT.set(f1(t) + ' s'); rW.set(on ? f1(wt) + ' s' : '재생하면 나온다'); rB.set(!on ? '재생하면 나온다' : front(VS, wt) > 0 ? f1(front(VS, wt)) + ' km' : '없음');
      city.forEach(function (c, i) { rC[i].set(status(c)); });
    }
    var bP, loop = api.loop(function (dt) { st.t = Math.min(TMAX, st.t + dt * 2); if (st.t >= TMAX) stop(); draw(); });
    function stop() { loop.pause(); bP.textContent = '재생(2배 빠르기)'; }
    loop.pause();
    var km = function (v) { return v + ' km'; };
    api.slider({ id: id + 'h', label: '진원 깊이', min: 0, max: 40, step: 1, value: st.h, format: km, onInput: function (v) { st.h = v; draw(); } });
    api.slider({ id: id + 'a', label: '처리 시간', min: 0, max: 10, step: 0.5, value: st.a, format: function (v) { return v.toFixed(1) + ' s'; }, onInput: function (v) { st.a = v; draw(); } });
    api.slider({ id: id + 'd', label: '첫 관측소의 진앙 거리', min: 5, max: 40, step: 1, value: st.d1, format: km, onInput: function (v) { st.d1 = v; draw(); } });
    var g = api.group();
    bP = api.button('재생(2배 빠르기)', function () { if (loop.wanted) { stop(); return; } if (st.t >= TMAX) st.t = 0; bP.textContent = '멈춤'; loop.play(); }, { primary: true, parent: g });
    api.button('1초 앞으로', function () { stop(); st.t = Math.min(TMAX, Math.round(st.t * 10) / 10 + 1); draw(); }, { parent: g });
    api.button('경보 순간으로', function () { stop(); st.t = tw(); draw(); }, { parent: g });
    api.button('처음으로', function () { stop(); st.t = 0; draw(); }, { parent: g });
    api.onResize(draw); draw();
  }
});
