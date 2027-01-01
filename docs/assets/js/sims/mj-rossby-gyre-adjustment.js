/* 해양학 3 ⑩⑪: ∂h′/∂t − c_R ∂h′/∂x = −w_Ek, 동해안에서 h′ = 0, 처음에 h′ = 0.
   해: h′ = −w t (t < d/c_R), −w d/c_R (t ≥ d/c_R), d = 동해안에서 서쪽으로 잰 거리. c_R = βL_R², L_R = c1/|f|, η = 0.003 h′,
   위층의 남북 지형류 v = (g/f)∂η/∂x: 로스비파가 지나간 곳에서 0.003 g w/(f c_R), 아직 지나지 않은 곳에서 0. */
Sims.register('mj-rossby-gyre-adjustment', {
  title: '로스비파와 환류의 조정 — 동해안에서 온 소식',
  caption: '「시간 보내기」를 누르고, 관측점에 로스비파가 이르는 순간 수온 약층의 변화가 멈추는지 보자. 위도를 낮추면 얼마나 빨리 끝나는지, 반구를 바꾸면 신호가 가는 쪽과 남북 흐름의 방향이 각각 어떻게 되는지 견주어 보자. 신호는 어느 반구에서나 서쪽으로 가고, 위층의 남북 흐름은 에크만 펌핑이 누르면(음) 두 반구 모두 적도 쪽이다. ' +
    '단순화: 본문의 선형 식 그대로이며, 폭 10 000 km 에 걸쳐 에크만 펌핑이 고르고 아래층은 멈추어 있다고 둔다. 해면의 높이는 수온 약층이 깊어진 양의 0.003 배이다(밀도 차의 비 0.003). 위층 두께의 변화가 크면 이 식은 실제와 멀어진다. 적도 부근에서는 이 식을 쓸 수 없어 위도 10° 안쪽은 제외한다. 원리를 보는 모형이며 예보·판단에 쓰지 않는다.',
  init: function (api) {
    var ID = 'mj-rossby-gyre-adjustment', W = 1e7, YR = 3.156e7, R = 0.003, G = 9.81, TM = 40;
    var st = { lat: 30, c1: 2.1, w: -20.25, t: 5, d: 5000, north: true }, run = false, self = false;
    function calc() {
      var p = st.lat * Math.PI / 180, f = 2 * 7.292e-5 * Math.sin(p) * (st.north ? 1 : -1), b = 2 * 7.292e-5 * Math.cos(p) / 6.371e6, L = st.c1 / Math.abs(f), c = b * L * L;
      return { f: f, b: b, L: L, c: c, v: G / f * R * (st.w / YR) / c, h1: st.c1 * st.c1 / (G * R) };
    }
    function hp(d, t, c) { return -st.w * Math.min(t, d / c / YR); }           // m, d: m, t: 년
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.86; }, label: '해면 높이의 동서 단면, 시간–경도 도표, 수온 약층 깊이 변화의 동서 단면.' }), ctx = cv.ctx;
    var oL = api.readout('로스비 변형 반지름 '), oC = api.readout('긴 로스비파 '), oW = api.readout('폭 10 000 km 를 건너는 시간 '), oA = api.readout('관측점에 이르는 시간 '), oH = api.readout('관측점의 수온 약층 변화 '), oE = api.readout('관측점의 해면 '), oV = api.readout('지나간 곳의 위층 남북 지형류 ');
    function sl(k, lab, a, b, s, f) { return api.slider({ id: ID + '-' + k, label: lab, min: a, max: b, step: s, value: st[k], format: f, onInput: function (v) { st[k] = v; if (k === 't' && !self && run) toggle(); draw(); } }); }
    var sg = function (v, n) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(n); };
    sl('lat', '위도', 10, 45, 1, function (v) { return v + '°'; }); sl('c1', '내부 중력파의 속력', 1.5, 3.0, 0.1, function (v) { return v.toFixed(1) + ' m/s'; });
    sl('w', '에크만 펌핑(위가 양)', -60, 60, 0.25, function (v) { return sg(v, 2) + ' m/년' + (v < 0 ? ' (누름)' : v > 0 ? ' (끌어올림)' : ''); });
    var sT = sl('t', '바람이 바뀐 뒤의 시간', 0, TM, 0.1, function (v) { return v.toFixed(1) + '년'; }); sl('d', '관측점(동해안에서 서쪽으로)', 0, 10000, 100, function (v) { return v + ' km'; });
    var g = api.group(), bP = api.button('시간 보내기', function () { if (!run && st.t >= TM) { self = true; sT.set(0); self = false; } toggle(); }, { primary: true, parent: g });
    api.button('처음으로', function () { if (run) toggle(); sT.set(0); }, { parent: g });
    var bH = api.button('반구: 북반구', function () { st.north = !st.north; bH.textContent = '반구: ' + (st.north ? '북반구' : '남반구'); draw(); }, { parent: g });
    function toggle() { run = !run; bP.textContent = run ? '멈춤' : '시간 보내기'; if (run) loop.play(); else loop.pause(); }
    function nice(v) { var e = Math.pow(10, Math.floor(Math.log10(v))), m = v / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * e; }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, small = w < 560, c = calc(), i, yrs = W / c.c / YR, tp = st.d * 1e3 / c.c / YR, H = hp(st.d * 1e3, st.t, c.c), sW = st.w < 0 ? 1 : -1;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      function tx(t, x, y, col, al, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPanel; ctx.lineWidth = 4; ctx.strokeText(t, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(t, x, y); }
      function ln(p, col, lw, d) { ctx.beginPath(); p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.setLineDash(d || []); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.setLineDash([]); }
      function arrowW(x, y, L, col, lw) { ln([[x, y], [x - L + 7, y]], col, lw); ctx.beginPath(); ctx.moveTo(x - L, y); ctx.lineTo(x - L + 10, y - 5); ctx.lineTo(x - L + 10, y + 5); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      function sym(x, y, r, inn, col) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); if (inn) { var k = r * 0.7; ln([[x - k, y - k], [x + k, y + k]], col, 2); ln([[x - k, y + k], [x + k, y - k]], col, 2); } else { ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 7); ctx.fillStyle = col; ctx.fill(); } }
      var x0 = small ? 46 : 62, x1 = w - 14, X = function (d) { return x1 - (x1 - x0) * d / W; };                 // d 는 동해안에서 서쪽으로: 서쪽이 왼쪽
      var y0 = 50, A = (h - 50 - 96) , p1 = y0 + A * 0.2, q0 = p1 + 32, q1 = q0 + A * 0.4, r0 = q1 + 32, r1 = h - 34;
      var xf = Math.min(W, c.c * st.t * YR), hmax = Math.max(20, Math.abs(st.w) * Math.min(TM, yrs)), hs = nice(hmax / 4), P = [[W, hp(W, st.t, c.c)], [xf, hp(xf, st.t, c.c)], [0, 0]];
      tx((st.north ? '북위 ' : '남위 ') + st.lat + '°, ' + st.t.toFixed(1) + '년 뒤 (북쪽을 바라본 동서 단면)', x0, 13, T.figInk, 'left', true, 13);
      tx('서', x0, 34, T.figInk, 'left', true, 12); tx('동해안', x1, 34, T.figInk, 'right', true, 12); tx(small ? '해면 높이의 변화 (m)' : '해면 높이의 변화 (m, 크게 과장)', (x0 + x1) / 2, 34, T.figInk, 'center', false, 12);
      var lo = sW > 0 ? -0.08 : -1.08, E = function (v) { return p1 - (p1 - y0) * (v / (R * hmax) - lo) / 1.16; };
      function box(a, b) { ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, a, x1 - x0, b - a); }
      function grid(a, b) { for (var i = 0; i <= 10; i += 2) ln([[X(i * 1e6), a], [X(i * 1e6), b]], T.figLine, 0.5); }
      [[y0, p1], [q0, q1], [r0, r1]].forEach(function (q) { grid(q[0], q[1]); });
      var es = nice(R * hmax / 2.2); for (i = 0; i * es <= R * hmax * 1.05; i++) { ln([[x0, E(sW * i * es)], [x1, E(sW * i * es)]], i ? T.figLine : T.figInk, i ? 0.6 : 1); tx(sg(i ? sW * i * es : 0, es < 0.1 ? 2 : es < 1 ? 1 : 0), x0 - 5, E(sW * i * es), T.figInk, 'right', false, 11); }
      ln(P.map(function (q) { return [X(q[0]), E(R * q[1])]; }), T.figBlue, 2.6); box(y0, p1);
      /* 시간–경도 도표: 왼쪽은 −wt(가로선), 오른쪽은 −wd/c_R(세로선)이 로스비파의 선에서 만난다 */
      var TY = function (t) { return q1 - (q1 - q0) * t / TM; }, tE = Math.min(TM, yrs);
      tx(small ? '시간(년)–경도: h′ 의 등치선 (간격 ' + hs + ' m)' : '시간(년)–경도 도표: 수온 약층 변화의 등치선 (간격 ' + hs + ' m), 굵은 선은 로스비파', small ? x0 : (x0 + x1) / 2, q0 - 13, T.figInk, small ? 'left' : 'center', false, small ? 11 : 12);
      ctx.save(); ctx.beginPath(); ctx.rect(x0, q0, x1 - x0, q1 - q0); ctx.clip();
      if (st.w) for (i = 1; i < 60; i++) { var tt = i * hs / Math.abs(st.w), dd = c.c * tt * YR; if (tt > TM && dd > W) break; if (dd <= W) ln([[X(W), TY(tt)], [X(dd), TY(tt)], [X(dd), q0]], sW > 0 ? T.figRed : T.figBlue, 1.3, sW > 0 ? [] : [5, 4]); else ln([[X(W), TY(tt)], [X(0), TY(tt)]], T.figLine, 0); }
      ln([[X(0), TY(0)], [X(Math.min(W, c.c * tE * YR)), TY(tE)]], T.figGreen, 3.4); ln([[x0, TY(st.t)], [x1, TY(st.t)]], T.figInk, 1.6, [7, 4]); ctx.restore();
      for (i = 0; i <= TM; i += 10) { ln([[x0 - 4, TY(i)], [x0, TY(i)]], T.figInk, 1); tx(String(i), x0 - 6, TY(i), T.figInk, 'right', false, 11); } box(q0, q1);
      ctx.beginPath(); ctx.arc(X(xf), TY(Math.min(st.t, xf / c.c / YR)), 5, 0, 7); ctx.fillStyle = T.figGreen; ctx.fill();
      tx('지금', x1 - 4, TY(st.t) + (st.t > 36 ? 10 : -9), T.figInk, 'right', true, 11);
      /* 수온 약층: 깊어진 양이 아래로 커진다 */
      var HY = function (v) { var a = sW > 0 ? -0.12 : -1.1; return r0 + (r1 - r0) * (v / hmax - a) / 1.22; };
      tx(small ? '수온 약층이 깊어진 양 (m, 아래가 양)' : '수온 약층이 깊어진 양 h′ (m, 아래로 갈수록 깊다)', small ? x0 : (x0 + x1) / 2, r0 - 13, T.figInk, small ? 'left' : 'center', false, small ? 11 : 12);
      for (i = 0; i * hs <= hmax * 1.05; i++) { ln([[x0, HY(sW * i * hs)], [x1, HY(sW * i * hs)]], i ? T.figLine : T.figInk, i ? 0.6 : 1, i ? [] : [4, 4]); tx(sg(i ? sW * i * hs : 0, 0), x0 - 5, HY(sW * i * hs), T.figInk, 'right', false, 11); }
      ln(P.map(function (q) { return [X(q[0]), HY(q[1])]; }), T.figRed, 2.8); box(r0, r1);
      for (i = 0; i <= 10; i += 2) tx(String(i * 1000), Math.min(x1 - 4, X(i * 1e6)), r1 + 12, T.figInk, 'center', false, 11);
      tx('동해안에서 서쪽으로 잰 거리 (km)', (x0 + x1) / 2, r1 + 26, T.figInk, 'center', false, 11);
      if (xf < W && st.t > 0) { arrowW(X(xf), HY(P[1][1]), 30, T.figGreen, 3.4); arrowW(X(xf), E(R * P[1][1]), 30, T.figGreen, 3.4); }
      ctx.beginPath(); ctx.arc(X(st.d * 1e3), HY(H), 5.5, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.2; ctx.stroke(); ctx.beginPath(); ctx.arc(X(st.d * 1e3), E(R * H), 5.5, 0, 7); ctx.fillStyle = T.figPanel; ctx.fill(); ctx.stroke();
      /* 지나간 곳의 위층 흐름: 북쪽을 바라보므로 v > 0 은 ⊗, v < 0 은 ⊙ */
      var sy = sW > 0 ? HY(-0.0 * hmax) + 16 : r1 - 14, nm = c.v > 0 ? '북쪽' : '남쪽', eq = (c.v < 0) === (c.f > 0) ? '적도 쪽' : '극 쪽';
      if (st.w && (x1 - X(xf)) > 30) { sym(X(Math.min(xf * 0.75, xf)), sW > 0 ? r0 + 12 : r1 - 12, 8, c.v > 0, T.figBlue); }
      if (st.w) { var ty = sW > 0 ? r1 - 12 : r0 + 12; sym(small ? x0 + 14 : x0 + 20, ty, 7, c.v > 0, T.figBlue); tx((c.v > 0 ? '지면으로 들어감: ' : '지면에서 나옴: ') + nm + ' (' + eq + ')', x0 + (small ? 26 : 34), ty, T.figInk, 'left', false, 11); }
      oL.set((c.L / 1e3).toFixed(0) + ' km'); oC.set('서쪽으로 ' + (c.c >= 0.1 ? (c.c * 100).toFixed(1) : (c.c * 100).toPrecision(2)) + ' cm/s'); oW.set(yrs.toPrecision(2) * 1 + '년'); oA.set(tp.toFixed(1) + '년' + (st.t >= tp ? ' (이미 지났다)' : ' (아직)'));
      oH.set(Math.abs(H) < 0.5 ? '0 m' : Math.abs(H).toFixed(0) + ' m ' + (H > 0 ? '깊어짐' : '얕아짐')); oE.set(Math.abs(H) < 0.5 ? '0 m' : (R * Math.abs(H)).toFixed(2) + ' m ' + (H > 0 ? '높아짐' : '낮아짐'));
      oV.set(st.w ? nm + ' (' + eq + ') ' + (Math.abs(c.v) * 100).toFixed(1) + ' cm/s' : '0'); warn.textContent = -Math.min(0, P[0][1]) > c.h1 ? '⚠ 위층이 평균 두께(약 ' + c.h1.toFixed(0) + ' m)보다 더 얕아져야 하는 값이다. 이 선형 식을 쓸 수 있는 범위를 벗어났다.' : P[0][1] > 2 * c.h1 ? '⚠ 위층의 변화가 평균 두께(약 ' + c.h1.toFixed(0) + ' m)의 두 배를 넘었다. 선형 식의 값은 크기를 짐작하는 데에만 쓴다.' : '실선·점선의 모양은 본문의 해를 그대로 셈한 것이다. 적도 부근(위도 10° 안쪽)은 제외한다.';
    }
    var warn = api.el('p', 'sim-hint', ''); api.stage.appendChild(warn);
    var loop = api.loop(function (dt) { if (!run || !(dt > 0)) return; self = true; sT.set(Math.min(TM, st.t + dt * 2)); self = false; if (st.t >= TM) toggle(); });
    loop.pause(); api.onResize(draw); draw();
  }
});
