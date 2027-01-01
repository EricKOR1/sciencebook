/* 천문·천체물리학 2 천체 역학: 이심 궤도를 도는 두 별 — 하늘에 비친 궤도, 위에서 본 궤도, 시선속도 곡선 */
(function () {
  var TAU = Math.PI * 2, D2R = Math.PI / 180;
  // 고정한 값: 상대 궤도의 빠르기 2πa/P = 100 km/s, 계의 시선속도 +3 km/s, 승교점 경도 40°
  var V0 = 100, GAMMA = 3, NODE = 40 * D2R;
  function trueAnomaly(ph, e) {
    var M = (ph - Math.floor(ph + 0.5)) * TAU, E = M + e * Math.sin(M);
    for (var k = 0; k < 40; k++) { var d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); E -= d; if (Math.abs(d) < 1e-13) break; }
    return 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
  }
  // q = M1/M2. 별 1 의 근점 인수가 w1, 별 2 는 w1 + 180°
  function amps(e, iDeg, q) {
    var k = V0 * Math.sin(iDeg * D2R) / Math.sqrt(1 - e * e);
    return { K1: k / (1 + q), K2: k * q / (1 + q) };
  }
  function vr(ph, e, wDeg, K) {
    var w = wDeg * D2R, f = trueAnomaly(ph, e);
    return GAMMA + K * (Math.cos(w + f) + e * Math.cos(w));
  }
  // 궤도면 안의 자리: u 는 승교점 쪽, w 는 거기서 공전 방향으로 90° 쪽. 상대 궤도 긴반지름 = 1
  function plane(f, e, wDeg, a) { var r = a * (1 - e * e) / (1 + e * Math.cos(f)), t = wDeg * D2R + f; return [r * Math.cos(t), r * Math.sin(t)]; }
  // 하늘: 북 성분, 동 성분(본문의 식)
  function sky(p, iDeg) {
    var ci = Math.cos(iDeg * D2R), c = Math.cos(NODE), s = Math.sin(NODE);
    return [p[0] * c - p[1] * s * ci, p[0] * s + p[1] * c * ci];
  }
  var model = { trueAnomaly: trueAnomaly, amps: amps, vr: vr, plane: plane, sky: sky, GAMMA: GAMMA };
  if (typeof module !== 'undefined' && module.exports) module.exports = model;
  if (typeof Sims === 'undefined') return;

  Sims.register('mj-eccentric-rv', {
    title: '이심 궤도와 시선속도 곡선',
    caption: '이심률과 별 1 의 근점 인수를 바꾸며 곡선의 모양을, 궤도 경사와 질량비를 바꾸며 곡선의 크기를 살펴보자. 모양은 이심률과 근점 인수가 정하고, 경사는 크기만 sin i 배로 줄인다. 곡선 칸을 좌우로 끌면 시각을 옮길 수 있다. 두 별은 점으로, 상대 궤도의 빠르기 2πa/P 는 100 km/s, 계의 시선속도 γ 는 +3 km/s, 승교점 경도는 40° 로 고정했다. 별의 크기와 색은 비례나 온도가 아니다.',
    init: function (api) {
      var st = { e: 0.35, w: 215, i: 65, q: 2, ph: 0.12 };
      var cv = api.canvas({ aspect: function (w) { return w < 620 ? 1.72 : 0.47; }, label: '하늘에 비친 두 별의 궤도, 위에서 본 궤도, 시선속도 곡선' });
      var ctx = cv.ctx;
      var rMax = api.readout('별 1 의 v 최대'), rMin = api.readout('별 1 의 v 최소'), rK = api.readout('K₁, K₂'), rE = api.readout('e cos ω_peri'), rNow = api.readout('지금 v₁, v₂');
      api.slider({ id: 'mj-eccentric-rv-e', label: '이심률 e', min: 0, max: 0.8, step: 0.01, value: st.e, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.e = v; draw(); } });
      api.slider({ id: 'mj-eccentric-rv-w', label: '별 1 의 근점 인수 ω_peri', min: 0, max: 360, step: 1, value: st.w, format: function (v) { return v + '°'; }, onInput: function (v) { st.w = v; draw(); } });
      api.slider({ id: 'mj-eccentric-rv-i', label: '궤도 경사 i', min: 0, max: 90, step: 0.5, value: st.i, format: function (v) { return v.toFixed(1) + '°'; }, onInput: function (v) { st.i = v; draw(); } });
      api.slider({ id: 'mj-eccentric-rv-q', label: '질량비 M₁/M₂', min: 1, max: 5, step: 0.1, value: st.q, format: function (v) { return v.toFixed(1); }, onInput: function (v) { st.q = v; draw(); } });
      var g = api.group(), running = !api.reduced;
      var loop = api.loop(function (dt) { st.ph = (st.ph + dt / 8) % 1; draw(); });
      var bPlay = api.button(running ? '멈춤' : '움직이기', function () { running = !running; bPlay.textContent = running ? '멈춤' : '움직이기'; if (running) loop.play(); else loop.pause(); }, { parent: g, primary: true });
      api.button('1/20 주기 앞으로', function () { if (running) bPlay.click(); st.ph = (st.ph + 0.05) % 1; draw(); }, { parent: g });
      api.button('근점으로', function () { if (running) bPlay.click(); st.ph = 0; draw(); }, { parent: g });
      if (!running) loop.pause();

      function num(v, d) { var s = Math.abs(v).toFixed(d); return (+s === 0 ? '' : v < 0 ? '−' : '+') + s; }
      function layout() {
        var w = cv.w, h = cv.h;
        if (w < 620) { var s = (w - 8) / 2; return { sky: { x: 0, y: 0, s: s }, top: { x: s + 8, y: 0, s: s }, g: { x: 0, y: s + 62, w: w, h: h - s - 62 } }; }
        var q = Math.min(w * 0.275, h - 62);
        return { sky: { x: 0, y: 0, s: q }, top: { x: q + 12, y: 0, s: q }, g: { x: 2 * q + 22, y: 0, w: w - 2 * q - 22, h: h } };
      }
      function text(s, x, y, col, al, f) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = f; ctx.fillText(s, x, y); }
      function arrow(x1, y1, x2, y2, col, lw) {
        var a = Math.atan2(y2 - y1, x2 - x1); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw || 1.6;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 8 * Math.cos(a - 0.45), y2 - 8 * Math.sin(a - 0.45)); ctx.lineTo(x2 - 8 * Math.cos(a + 0.45), y2 - 8 * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill();
      }
      var TT;
      function orbits(T, r, toXY, isSky) {
        var fb = T.fontBody, cx = r.x + r.s / 2, cy = r.y + 22 + r.s / 2, a1 = 1 / (1 + st.q), a2 = st.q / (1 + st.q);
        ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.fillRect(r.x + 1, r.y + 22, r.s - 2, r.s); ctx.strokeRect(r.x + 1, r.y + 22, r.s - 2, r.s);
        var S = r.s / 2 * 0.84 / (Math.max(a1, a2) * (1 + 0.8));
        function P(star, f) { var p = plane(f, st.e, st.w + (star === 2 ? 180 : 0), star === 2 ? a2 : a1), q = toXY(p); return [cx + q[0] * S, cy - q[1] * S]; }
        [[1, T.figBlue, []], [2, T.figRed, [6, 4]]].forEach(function (o) {
          ctx.strokeStyle = o[1]; ctx.lineWidth = 1.8; ctx.setLineDash(o[2]); ctx.beginPath();
          for (var k = 0; k <= 120; k++) { var p = P(o[0], k / 120 * TAU); if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
          ctx.stroke(); ctx.setLineDash([]);
        });
        var f = trueAnomaly(st.ph, st.e), p1 = P(1, f), p2 = P(2, f);
        ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
        ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(cx - 4, cy - 4); ctx.lineTo(cx + 4, cy + 4); ctx.moveTo(cx + 4, cy - 4); ctx.lineTo(cx - 4, cy + 4); ctx.stroke();
        [[p1, T.figBlue, 7, '1'], [p2, T.figRed, 6, '2']].forEach(function (o) {
          ctx.beginPath(); ctx.arc(o[0][0], o[0][1], o[2], 0, TAU); ctx.fillStyle = o[1]; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.stroke();
          var dx = o[0][0] - cx, dy = o[0][1] - cy, m = Math.hypot(dx, dy) || 1; text(o[3], o[0][0] + dx / m * 14, o[0][1] + dy / m * 14 + 4, T.figInk, 'center', '600 12px ' + fb);
        });
        var per = P(1, 0); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(per[0], per[1], 3.2, 0, TAU); ctx.stroke();
        text(isSky ? '하늘에 비친 궤도' : '위에서 본 궤도', r.x + r.s / 2, r.y + 14, T.figInk, 'center', '600 12.5px ' + fb);
        var bx = r.x + 10, by = r.y + 22 + r.s;
        if (isSky) {
          arrow(r.x + r.s - 14, by - 10, r.x + r.s - 14, by - 34, T.figMuted); arrow(r.x + r.s - 14, by - 10, r.x + r.s - 38, by - 10, T.figMuted);
          text('북', r.x + r.s - 14, by - 38, T.figMuted, 'center', '11px ' + fb); text('동', r.x + r.s - 47, by - 6, T.figMuted, 'center', '11px ' + fb);
          text('× 질량 중심', bx - 2, r.y + 37, T.figMuted, 'left', '11px ' + fb);
        } else {
          if (st.i > 0) { arrow(r.x + 16, by - 32, r.x + 16, by - 8, T.figAccent, 2); text('관측자 쪽', r.x + 26, by - 10, T.figAccent, 'left', '11px ' + fb); }
          else text('관측자는 지면에 수직', bx, by - 10, T.figAccent, 'left', '11px ' + fb);
          text('○ 별 1 의 근점', bx - 2, r.y + 37, T.figMuted, 'left', '11px ' + fb);
          // 공전 방향(반시계)
          ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4; ctx.beginPath(); var R = r.s * 0.46; ctx.arc(cx, cy, R, -0.95, -0.72); ctx.stroke();
          var ax = cx + R * Math.cos(-0.95), ay = cy + R * Math.sin(-0.95); arrow(ax + 2 * Math.sin(0.95), ay + 2 * Math.cos(0.95), ax - 7 * Math.sin(0.95), ay - 7 * Math.cos(0.95), T.figMuted, 1.4);
        }
      }
      var gb = null;
      function draw() {
        var T = api.tokens(), L = layout(), fb = T.fontBody, A = amps(st.e, st.i, st.q); TT = T;
        ctx.clearRect(0, 0, cv.w, cv.h); ctx.setLineDash([]);
        orbits(T, L.sky, function (p) { var s = sky(p, st.i); return [-s[1], s[0]]; }, true);
        orbits(T, L.top, function (p) { return p; }, false);
        // 시선속도 곡선
        var r = L.g, lx = r.x + 46, rx = r.x + r.w - 12, ty = r.y + 24, by = r.y + r.h - 40, lim = 20;
        var need = Math.max(A.K1, A.K2) * (1 + st.e) + 4; [20, 50, 100, 150, 200, 250, 300].some(function (v) { lim = v; return v >= need; });
        var X = function (p) { return lx + (p + 0.5) * (rx - lx); }, Y = function (v) { return (ty + by) / 2 - v / lim * (by - ty) / 2; };
        gb = { lx: lx, rx: rx, ty: ty, by: by };
        ctx.fillStyle = T.figPanel; ctx.fillRect(lx, ty, rx - lx, by - ty); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(lx, ty, rx - lx, by - ty);
        [-1, -0.5, 0, 0.5, 1].forEach(function (k) { var v = k * lim; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(lx, Y(v)); ctx.lineTo(rx, Y(v)); ctx.stroke(); ctx.globalAlpha = 1; text(num(v, 0), lx - 5, Y(v) + 4, T.figMuted, 'right', '11px ' + fb); });
        [-0.5, -0.25, 0, 0.25, 0.5].forEach(function (p) { text(String(p).replace('-', '−'), X(p), by + 15, T.figMuted, 'center', '11px ' + fb); });
        text('위상(근점 통과 = 0)', (lx + rx) / 2, by + 32, T.figInk, 'center', '12px ' + fb);
        text('시선속도(km/s) — 위가 멀어짐', lx - 40, r.y + 14, T.figInk, 'left', '600 12px ' + fb);
        ctx.strokeStyle = T.figMuted; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(X(0), ty); ctx.lineTo(X(0), by); ctx.stroke();
        ctx.setLineDash([8, 4]); ctx.beginPath(); ctx.moveTo(lx, Y(GAMMA)); ctx.lineTo(rx, Y(GAMMA)); ctx.stroke(); ctx.setLineDash([]);
        text('γ', rx - 4, Y(GAMMA) - 4, T.figMuted, 'right', '12px ' + fb);
        var now = st.ph >= 0.5 ? st.ph - 1 : st.ph;
        [[st.w, A.K1, T.figBlue, [], '1'], [st.w + 180, A.K2, T.figRed, [6, 4], '2']].forEach(function (o) {
          ctx.strokeStyle = o[2]; ctx.lineWidth = 2.4; ctx.setLineDash(o[3]); ctx.beginPath();
          for (var k = 0; k <= 300; k++) { var p = -0.5 + k / 300, y = Y(vr(p, st.e, o[0], o[1])); if (k) ctx.lineTo(X(p), y); else ctx.moveTo(X(p), y); }
          ctx.stroke(); ctx.setLineDash([]);
          var yy = Y(vr(now, st.e, o[0], o[1])); ctx.beginPath(); ctx.arc(X(now), yy, 5.5, 0, TAU); ctx.fillStyle = o[2]; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.stroke();
          text('별 ' + o[4], X(now) + (now > 0.38 ? -9 : 9), yy + (yy < ty + 18 ? 14 : -8), T.figInk, now > 0.38 ? 'right' : 'left', '600 12px ' + fb);
        });
        var ec = st.e * Math.cos(st.w * D2R);
        rMax.set(num(GAMMA + A.K1 * (ec + 1), 1) + ' km/s'); rMin.set(num(GAMMA + A.K1 * (ec - 1), 1) + ' km/s');
        rK.set(A.K1.toFixed(1) + ', ' + A.K2.toFixed(1) + ' km/s'); rE.set(num(ec, 2));
        rNow.set(num(vr(now, st.e, st.w, A.K1), 1) + ', ' + num(vr(now, st.e, st.w + 180, A.K2), 1) + ' km/s');
      }
      var c = cv.canvas, drag = false; c.style.touchAction = 'pan-y';
      function setPh(ev) { var b = c.getBoundingClientRect(), x = ev.clientX - b.left, p = Math.max(-0.5, Math.min(0.4999, (x - gb.lx) / (gb.rx - gb.lx) - 0.5)); st.ph = (p + 1) % 1; draw(); }
      c.addEventListener('pointerdown', function (ev) { var b = c.getBoundingClientRect(), x = ev.clientX - b.left, y = ev.clientY - b.top; if (!gb || x < gb.lx - 6 || x > gb.rx + 6 || y < gb.ty || y > gb.by) return; drag = true; if (running) bPlay.click(); try { c.setPointerCapture(ev.pointerId); } catch (err) { /* 무시 */ } setPh(ev); });
      c.addEventListener('pointermove', function (ev) { if (drag) setPh(ev); });
      ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { drag = false; }); });
      api.onResize(draw); draw();
    },
  });
})();
