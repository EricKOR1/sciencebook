/* 전자기학 4 정자기학: 교차한 전기장·자기장 속 하전 입자의 궤도 — E×B 표류, 사이클로이드, 트로코이드 */
Sims.register('mj-exb-drift', {
  title: '교차장 속 하전 입자 — 표류하는 바퀴',
  caption: '전기장 E(+y), 자기장 B(+z 가 ⊙, 음수이면 ⊗), 입자와 처음 속도를 바꿔 보자. 궤도는 표류틀(속도 v_d = E×B/B²)에서 반지름 |v₀ − v_d|/|ω_c| 로 도는 회전(점선 바퀴)에 일정한 표류를 더한 것이다. 처음 속도를 v_d 로 맞추면 직선(속도 선택기), 0 이면 뾰족점이 있는 사이클로이드, x 방향으로 2v_d 보다 크면 고리가 생긴다. 입자를 바꾸면 표류 속도는 그대로이고 바퀴의 크기와 회전 방향만 바뀐다(화면은 처음 세 주기가 들어오도록 자동으로 확대·축소된다). 비상대론적 운동의 정확한 해를 그렸고, ‘B 에 나란한 E 성분’을 켜면 E 의 20 % 를 z 방향으로 더해 그 방향으로 가속되는 속도를 읽기 값으로 보인다.',
  init: function (api) {
    var E_CH = 1.602176634e-19, U = 1.66053907e-27;
    var PARTS = [
      { id: 'e', name: '전자', q: -E_CH, m: 9.1093837e-31 },
      { id: 'p', name: '양성자', q: E_CH, m: 1.67262192e-27 },
      { id: 'a', name: '알파 입자', q: 2 * E_CH, m: 4.001506 * U }
    ];
    var st = { part: PARTS[0], E: 1.0e4, B: 0.010, v0: 0, ang: 0, wheel: true, par: false, t: 0 };

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 0.95 : 0.56; }, label: '교차장 속 입자 궤도, 굴러가는 바퀴와 안내 중심의 경로' });
    var ctx = cv.ctx;

    var g1 = api.group();
    var pbtn = PARTS.map(function (P) {
      return api.button(P.name, function () { st.part = P; restart(); }, { toggle: true, pressed: P === st.part, parent: g1 });
    });
    var g2 = api.group();
    var bWheel = api.button('바퀴 보이기', function () { st.wheel = !st.wheel; sync(); draw(); }, { toggle: true, pressed: true, parent: g2 });
    var bPar = api.button('B 에 나란한 E 성분 더하기', function () { st.par = !st.par; restart(); }, { toggle: true, pressed: false, parent: g2 });
    api.button('처음부터', function () { restart(); }, { parent: g2 });

    var sE = api.slider({ id: 'mj-exb-drift-e', label: '전기장 E (V/m)', min: 0, max: 20000, step: 100, value: st.E,
      format: function (v) { return sci(v, 2); }, onInput: function (v) { st.E = v; restart(); } });
    var sB = api.slider({ id: 'mj-exb-drift-b', label: '자기장 B_z (T)', min: -0.05, max: 0.05, step: 0.001, value: st.B,
      format: function (v) { var b = clampB(v); return b.toFixed(3).replace('-', '−') + (b > 0 ? ' (⊙)' : ' (⊗)'); },
      onInput: function (v) { st.B = clampB(v); restart(); } });
    var sV = api.slider({ id: 'mj-exb-drift-v', label: '처음 속력 v₀ (km/s)', min: 0, max: 4000, step: 10, value: 0,
      format: function (v) { return String(v); }, onInput: function (v) { st.v0 = v * 1e3; restart(); } });
    var sA = api.slider({ id: 'mj-exb-drift-ang', label: 'v₀ 의 방향(+x 에서 잰 각, °)', min: -180, max: 180, step: 5, value: 0,
      format: function (v) { return String(v).replace('-', '−'); }, onInput: function (v) { st.ang = v; restart(); } });

    var g3 = api.group();
    function preset(name, o) {
      api.button(name, function () {
        st.part = PARTS[o.p]; sE.set(o.E); sB.set(o.B); sA.set(o.ang || 0); sV.set(o.v0kms); restart();
      }, { parent: g3 });
    }
    preset('예제 2 (전자)', { p: 0, E: 10000, B: 0.010, v0kms: 0 });
    preset('예제 2 (양성자)', { p: 1, E: 10000, B: 0.010, v0kms: 0 });
    preset('v₀ = v_d', { p: 1, E: 10000, B: 0.010, v0kms: 1000 });
    preset('v₀ = 2.5v_d', { p: 1, E: 10000, B: 0.010, v0kms: 2500 });

    var rVd = api.readout('표류 속도 E/B ');
    var rW = api.readout('사이클로트론 진동수 |ω_c| ');
    var rT = api.readout('주기 ');
    var rR = api.readout('회전 반지름 |v₀ − v_d|/|ω_c| ');
    var rS = api.readout('궤도 ');
    var rZ = api.readout('B 방향 속도 v_∥ ');

    function clampB(v) { if (Math.abs(v) < 0.005) return v < 0 ? -0.005 : 0.005; return v; }
    function sci(v, d) {
      if (v === 0) return '0';
      var a = Math.abs(v), e = Math.floor(Math.log10(a));
      if (e >= -2 && e < 4) return (v.toPrecision(d + 1) * 1).toString().replace('-', '−');
      var m = v / Math.pow(10, e);
      return (m.toFixed(d) + '×10' + sup(e)).replace('-', '−');
    }
    function sup(e) { var S = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }; return String(e).split('').map(function (c) { return S[c]; }).join(''); }
    function len(v) {
      var a = Math.abs(v);
      if (a >= 1) return v.toPrecision(3) + ' m';
      if (a >= 1e-3) return (v * 1e3).toPrecision(3) + ' mm';
      if (a >= 1e-6) return (v * 1e6).toPrecision(3) + ' μm';
      return sci(v, 2) + ' m';
    }
    function tm(v) {
      if (v >= 1e-3) return (v * 1e3).toPrecision(3) + ' ms';
      if (v >= 1e-6) return (v * 1e6).toPrecision(3) + ' μs';
      if (v >= 1e-9) return (v * 1e9).toPrecision(3) + ' ns';
      return sci(v, 2) + ' s';
    }

    /* 정확한 해: 복소 표기 w = u_x + i u_y (표류틀 속도), dw/dt = −iω w */
    function model() {
      var P = st.part, B = st.B, E = st.E;
      var w = P.q * B / P.m;                         // 부호 있는 사이클로트론 진동수
      var vd = E / B;                                // E ŷ × B ẑ / B² = (E/B) x̂
      var a = st.ang * Math.PI / 180;
      var ux = st.v0 * Math.cos(a) - vd, uy = st.v0 * Math.sin(a);
      var Epar = st.par ? 0.2 * E : 0;
      return { w: w, vd: vd, ux: ux, uy: uy, r: Math.hypot(ux, uy) / Math.abs(w), T: 2 * Math.PI / Math.abs(w), az: P.q * Epar / P.m };
    }
    // z(t) = v_d t + (i w0/ω)(e^{−iωt} − 1),   i w0 = (−u_y, u_x)
    function pos(M, t) {
      var c = Math.cos(M.w * t), s = -Math.sin(M.w * t);           // e^{−iωt}
      var ax = -M.uy / M.w, ay = M.ux / M.w;                         // i w0 / ω
      return [M.vd * t + ax * (c - 1) - ay * s, ay * (c - 1) + ax * s];
    }
    function center(M, t) {          // 안내 중심 = v_d t − i w0/ω
      return [M.vd * t + M.uy / M.w, -M.ux / M.w];
    }

    var M, box, NP = 3;
    function restart() {
      M = model(); st.t = 0;
      // 세 주기 동안의 범위
      var x0 = 0, x1 = 0, y0 = 0, y1 = 0;
      for (var i = 0; i <= 600; i++) {
        var p = pos(M, NP * M.T * i / 600), c = center(M, NP * M.T * i / 600);
        x0 = Math.min(x0, p[0], c[0] - M.r); x1 = Math.max(x1, p[0], c[0] + M.r);
        y0 = Math.min(y0, p[1], c[1] - M.r); y1 = Math.max(y1, p[1], c[1] + M.r);
      }
      if (x1 - x0 < 1e-12 && y1 - y0 < 1e-12) { x0 = -1e-3; x1 = 1e-3; y0 = -1e-3; y1 = 1e-3; }
      box = [x0, x1, y0, y1];
      sync(); readouts();
      if (api.reduced) { st.t = NP * M.T; draw(); } else { draw(); L.play(); }
    }
    function sync() {
      pbtn.forEach(function (b, i) { b.setAttribute('aria-pressed', PARTS[i] === st.part ? 'true' : 'false'); });
      bWheel.setAttribute('aria-pressed', st.wheel ? 'true' : 'false');
      bPar.setAttribute('aria-pressed', st.par ? 'true' : 'false');
    }
    function readouts() {
      rVd.set(sci(Math.abs(M.vd), 3) + ' m/s' + (M.vd >= 0 ? ' (+x)' : ' (−x)'));
      rW.set(sci(Math.abs(M.w), 3) + ' s⁻¹' + (M.w > 0 ? ' (+z 에서 보아 시계 방향)' : ' (+z 에서 보아 시계 반대 방향)'));
      rT.set(tm(M.T));
      rR.set(len(M.r));
      var u = Math.hypot(M.ux, M.uy), vd = Math.abs(M.vd), k;
      if (u < 1e-6 * Math.max(vd, 1)) k = vd < 1e-9 ? '정지(힘이 0)' : '직선(속도 선택기)';
      else if (vd < 1e-9) k = '원(표류 없음)';
      else if (Math.abs(u - vd) / vd < 0.005) k = '뾰족점이 있는 사이클로이드';
      else if (u < vd) k = '물결 모양 트로코이드';
      else k = '고리가 있는 트로코이드';
      rS.set(k);
      setZ();
    }
    function setZ() { rZ.set(st.par ? sci(M.az * st.t, 3) + ' m/s (계속 커짐)' : '0'); }

    var L = api.loop(function (dt) {
      st.t += dt * M.T / 2.4;                        // 한 주기 2.4 초
      if (st.t > NP * M.T) { st.t = NP * M.T; L.pause(); }
      setZ(); draw();
    });

    function nice(span) {
      var raw = span / 5, e = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / e;
      return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e;
    }
    function unit(span) {
      if (span >= 0.5) return [1, 'm'];
      if (span >= 5e-4) return [1e3, 'mm'];
      return [1e6, 'μm'];
    }
    function arrow(x1, y1, x2, y2, col, w) {
      var a = Math.atan2(y2 - y1, x2 - x1), h = 8;
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - h * 0.7 * Math.cos(a), y2 - h * 0.7 * Math.sin(a)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - h * Math.cos(a - 0.4), y2 - h * Math.sin(a - 0.4));
      ctx.lineTo(x2 - h * Math.cos(a + 0.4), y2 - h * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill();
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.figPanel; ctx.fillRect(0, 0, w, h);
      var padL = 54, padR = 18, padT = 34, padB = 40;
      var bx0 = box[0], bx1 = box[1], by0 = box[2], by1 = box[3];
      var sx = (w - padL - padR) / (bx1 - bx0), sy = (h - padT - padB) / (by1 - by0), s = Math.min(sx, sy);
      var cx = (bx0 + bx1) / 2, cy = (by0 + by1) / 2;
      var X = function (x) { return padL + (w - padL - padR) / 2 + (x - cx) * s; };
      var Y = function (y) { return padT + (h - padT - padB) / 2 - (y - cy) * s; };
      var xl = cx - (w - padL - padR) / 2 / s, xr = cx + (w - padL - padR) / 2 / s;
      var yb = cy - (h - padT - padB) / 2 / s, yt = cy + (h - padT - padB) / 2 / s;
      // 눈금
      var span = Math.max(xr - xl, yt - yb), st_ = nice(span), U = unit(span);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.globalAlpha = 0.45;
      for (var gx = Math.ceil(xl / st_) * st_; gx <= xr; gx += st_) { ctx.beginPath(); ctx.moveTo(X(gx), Y(yt)); ctx.lineTo(X(gx), Y(yb)); ctx.stroke(); }
      for (var gy = Math.ceil(yb / st_) * st_; gy <= yt; gy += st_) { ctx.beginPath(); ctx.moveTo(X(xl), Y(gy)); ctx.lineTo(X(xr), Y(gy)); ctx.stroke(); }
      ctx.globalAlpha = 1;
      ctx.textAlign = 'center';
      for (gx = Math.ceil(xl / st_) * st_; gx <= xr; gx += st_) ctx.fillText(fmtTick(gx * U[0]), X(gx), h - padB + 14);
      ctx.textAlign = 'right';
      for (gy = Math.ceil(yb / st_) * st_; gy <= yt; gy += st_) ctx.fillText(fmtTick(gy * U[0]), padL - 6, Y(gy) + 4);
      ctx.textAlign = 'center'; ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('x (' + U[1] + ')', padL + (w - padL - padR) / 2, h - 8);
      ctx.save(); ctx.translate(13, padT + (h - padT - padB) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('y (' + U[1] + ')', 0, 0); ctx.restore();
      // 축(원점)
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1;
      if (yb < 0 && yt > 0) { ctx.beginPath(); ctx.moveTo(X(xl), Y(0)); ctx.lineTo(X(xr), Y(0)); ctx.stroke(); }
      // 안내 중심의 경로
      var c0 = center(M, 0), c1 = center(M, NP * M.T);
      ctx.setLineDash([6, 5]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(X(c0[0]), Y(c0[1])); ctx.lineTo(X(c1[0]), Y(c1[1])); ctx.stroke(); ctx.setLineDash([]);
      // 궤적(이미 지나온 부분)
      ctx.strokeStyle = st.part.q > 0 ? T.figRed : T.figBlue; ctx.lineWidth = 2.4; ctx.beginPath();
      var n = 900, tEnd = st.t;
      for (var i = 0; i <= n; i++) { var p = pos(M, tEnd * i / n); if (i) ctx.lineTo(X(p[0]), Y(p[1])); else ctx.moveTo(X(p[0]), Y(p[1])); }
      ctx.stroke();
      var pc = pos(M, st.t), cc = center(M, st.t);
      if (st.wheel && M.r * s > 2) {
        ctx.fillStyle = T.figSoftBlue; ctx.globalAlpha = 0.45;
        ctx.beginPath(); ctx.arc(X(cc[0]), Y(cc[1]), M.r * s, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
        ctx.setLineDash([4, 3]); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 1.2; ctx.stroke(); ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(X(cc[0]), Y(cc[1])); ctx.lineTo(X(pc[0]), Y(pc[1])); ctx.stroke();
        ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(X(cc[0]), Y(cc[1]), 2.5, 0, 7); ctx.fill();
      }
      ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(X(pc[0]), Y(pc[1]), 5, 0, 7); ctx.fill();
      ctx.strokeStyle = T.figPanel; ctx.lineWidth = 1.5; ctx.stroke();
      // 장 표시(오른쪽 위)
      var ex = w - 70, ey = 14;
      ctx.fillStyle = T.figPanel; ctx.globalAlpha = 0.85; ctx.fillRect(ex - 8, ey - 6, 74, 54); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(ex + 8, ey + 12, 8, 0, 7); ctx.stroke();
      if (st.B > 0) { ctx.fillStyle = T.figInk; ctx.beginPath(); ctx.arc(ex + 8, ey + 12, 2.4, 0, 7); ctx.fill(); }
      else { ctx.beginPath(); ctx.moveTo(ex + 3, ey + 7); ctx.lineTo(ex + 13, ey + 17); ctx.moveTo(ex + 13, ey + 7); ctx.lineTo(ex + 3, ey + 17); ctx.stroke(); }
      ctx.fillStyle = T.figInk; ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText('B', ex + 20, ey + 16);
      if (st.E > 0) { arrow(ex + 44, ey + 40, ex + 44, ey + 4, T.figAmber, 2); ctx.fillStyle = T.figAmber; ctx.fillText('E', ex + 50, ey + 30); }
      ctx.fillStyle = T.figMuted; ctx.font = '11px ' + T.fontBody; ctx.textAlign = 'left';
      ctx.fillText('점선: 안내 중심의 경로 · 원: 표류틀의 회전(바퀴)', padL, 16);
    }
    function fmtTick(v) {
      var a = Math.abs(v); var s = a >= 100 ? v.toFixed(0) : a >= 1 ? (+v.toPrecision(3)).toString() : (+v.toPrecision(2)).toString();
      return s.replace('-', '−');
    }

    api.onResize(draw); api.onTheme(draw);
    restart();
  }
});
