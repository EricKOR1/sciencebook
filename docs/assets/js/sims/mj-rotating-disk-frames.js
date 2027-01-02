/* 고전역학 5 비관성 기준틀: 회전 원판 위 퍽의 운동을 관성 기준틀과 원판 기준틀에서 나란히 보기 (2D) */
Sims.register('mj-rotating-disk-frames', {
  title: '회전 원판 위의 퍽 — 관성 기준틀과 원판 기준틀에서 본 같은 운동',
  caption: '원판의 각속도 ω, 발사 위치(중심에서의 거리), 원판에 대한 발사 속력과 방향을 정하고 \'발사\'를 눌러 보자. 왼쪽(관성 기준틀)에서 마찰 없는 퍽은 곧게 가지만, 오른쪽(원판 기준틀)에서는 같은 운동이 휘어 보이고, 그 휨을 원심력(빨강)과 코리올리 힘(보라)이 설명한다. 화살표 길이는 단위 질량당 힘(가속도)에 비례한다. 마찰이 없으면 야코비 적분 ½v′² − ½ω²r²이 일정하고, \'약한 마찰\'을 켜면 원판에 대한 속도에 비례하는 저항(계수 0.3 s⁻¹)을 넣어 그 값이 줄어든다. 원판 반지름 2 m, 퍽은 점으로 보며 원판 가장자리에 닿으면 멈춘다. 4차 룽게–쿠타법(시간 간격 2 ms)으로 원판 기준틀의 운동 방정식을 적분하고 회전 변환으로 관성 기준틀 경로를 얻는다.',
  init: function (api) {
    var RD = 2.0, KF = 0.3, DT = 0.002, TMAX = 40;
    var st = { w: 0.5, r0: 0, u: 1.0, dir: 0, fric: false, obs: true, t: 0, s: null, trR: [], trI: [], done: false, playing: false };
    function fmt(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    function acc(s) {   // s = [x, y, vx, vy] (원판 기준틀)
      var w = st.w, k = st.fric ? KF : 0;
      return [s[2], s[3], 2 * w * s[3] + w * w * s[0] - k * s[2], -2 * w * s[2] + w * w * s[1] - k * s[3]];
    }
    function rk4(s, h) {
      var k1 = acc(s);
      var s2 = s.map(function (v, i) { return v + h / 2 * k1[i]; }), k2 = acc(s2);
      var s3 = s.map(function (v, i) { return v + h / 2 * k2[i]; }), k3 = acc(s3);
      var s4 = s.map(function (v, i) { return v + h * k3[i]; }), k4 = acc(s4);
      return s.map(function (v, i) { return v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
    }
    function toInertial(s, t) {   // 원판 기준틀 → 관성 기준틀(원판은 관성 기준틀에서 ωt 만큼 반시계로 돌아 있다)
      var a = st.w * t, c = Math.cos(a), sn = Math.sin(a);
      var vx = s[2] - st.w * s[1], vy = s[3] + st.w * s[0];
      return [c * s[0] - sn * s[1], sn * s[0] + c * s[1], c * vx - sn * vy, sn * vx + c * vy];
    }
    function jac(s) { return 0.5 * (s[2] * s[2] + s[3] * s[3]) - 0.5 * st.w * st.w * (s[0] * s[0] + s[1] * s[1]); }
    function reset() {
      var d = st.dir * Math.PI / 180;
      st.s = [st.r0, 0, st.u * Math.cos(d), st.u * Math.sin(d)];
      st.t = 0; st.done = false; st.J0 = jac(st.s);
      st.trR = [[st.s[0], st.s[1]]]; var I = toInertial(st.s, 0); st.trI = [[I[0], I[1]]];
    }
    function advance(T) {
      var done = 0, n = 0;
      while (done < T - 1e-12 && !st.done) {
        var h = Math.min(DT, T - done);
        var ns = rk4(st.s, h);
        var r1 = Math.hypot(ns[0], ns[1]);
        if (r1 >= RD) {   // 가장자리: 선형 보간으로 r = R 에 맞춘다
          var r0 = Math.hypot(st.s[0], st.s[1]), f = (RD - r0) / (r1 - r0);
          ns = st.s.map(function (v, i) { return v + f * (ns[i] - v); }); h *= f; st.done = true;
        }
        st.s = ns; st.t += h; done += h; n++;
        if (n % 5 === 0 || st.done) {
          st.trR.push([st.s[0], st.s[1]]); var I = toInertial(st.s, st.t); st.trI.push([I[0], I[1]]);
        }
        if (st.t >= TMAX) st.done = true;
      }
    }
    function runAll() { reset(); advance(TMAX); }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.9 : 0.5; }, label: '관성 기준틀과 원판 기준틀에서 본 퍽의 경로' });
    var ctx = cv.ctx;
    var rT = api.readout('경과 시간 '), rAng = api.readout('원판 기준틀 위치각(표시선에서, 반시계 +) '), rVI = api.readout('관성 속력 |v| '), rVR = api.readout('원판 기준틀 속력 |v′| '), rJ = api.readout('야코비 적분 ½v′² − ½ω²r² ');
    function panels() {
      var w = cv.w, h = cv.h;
      if (w < 560) { var s = Math.min(w, h / 2); return [{ x: (w - s) / 2, y: 0, s: s }, { x: (w - s) / 2, y: s, s: s }]; }
      var s2 = Math.min(w / 2, h); return [{ x: w / 2 - s2, y: (h - s2) / 2, s: s2 }, { x: w / 2, y: (h - s2) / 2, s: s2 }];
    }
    function arrow(x1, y1, x2, y2, col, lw) {
      var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return;
      var a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(9, L * 0.5);
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw || 2.2;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - hd * 0.8 * Math.cos(a), y2 - hd * 0.8 * Math.sin(a)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hd * Math.cos(a - 0.4), y2 - hd * Math.sin(a - 0.4)); ctx.lineTo(x2 - hd * Math.cos(a + 0.4), y2 - hd * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill();
    }
    function drawPanel(P, inertial, T) {
      var cx = P.x + P.s / 2, cy = P.y + P.s / 2 + 8, sc = (P.s / 2 - 22) / 2.3;
      function X(x) { return cx + x * sc; } function Y(y) { return cy - y * sc; }
      ctx.fillStyle = T.figPanel; ctx.fillRect(P.x + 3, P.y + 3, P.s - 6, P.s - 6);
      // 원판
      ctx.beginPath(); ctx.arc(cx, cy, RD * sc, 0, 7); ctx.fillStyle = T.figSoftTeal; ctx.fill(); ctx.strokeStyle = T.figTeal; ctx.lineWidth = 1.5; ctx.stroke();
      var rot = inertial ? st.w * st.t : 0;   // 원판(표시선)의 방향
      // 표시선(원판의 +x′ 축)
      ctx.setLineDash([6, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(RD * Math.cos(rot)), Y(RD * Math.sin(rot))); ctx.stroke(); ctx.setLineDash([]);
      // 회전 방향(관성 기준틀 화면에만)
      if (inertial && Math.abs(st.w) > 1e-6) {
        var a0 = -Math.PI * 0.62, a1 = a0 + (st.w > 0 ? -0.5 : 0.5) * 1;   // 화면 각(아래로 +)
        var rr = RD * sc + 9; ctx.strokeStyle = T.figTeal; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, rr, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke();
        var ex = cx + rr * Math.cos(a1), ey = cy + rr * Math.sin(a1), tg = a1 + (st.w > 0 ? -Math.PI / 2 : Math.PI / 2);
        arrow(ex - 8 * Math.cos(tg), ey - 8 * Math.sin(tg), ex, ey, T.figTeal, 2);
      }
      // 관찰자(원판 가장자리의 사람)
      if (st.obs) {
        var oa = rot + Math.PI / 2, ox = X(RD * Math.cos(oa)), oy = Y(RD * Math.sin(oa));
        ctx.beginPath(); ctx.arc(ox, oy, 6, 0, 7); ctx.fillStyle = T.figGreen; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke();
        ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figGreen; ctx.textAlign = 'center'; ctx.fillText('관찰자', ox, oy - 10);
      }
      // 경로
      var tr = inertial ? st.trI : st.trR;
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 2.2; ctx.beginPath();
      tr.forEach(function (p, i) { if (i) ctx.lineTo(X(p[0]), Y(p[1])); else ctx.moveTo(X(p[0]), Y(p[1])); });
      ctx.stroke();
      var cur = inertial ? toInertial(st.s, st.t) : st.s;
      var px = X(cur[0]), py = Y(cur[1]);
      // 원판 기준틀: 관성력 화살표(가속도 1 m/s² 당 32 px)
      if (!inertial) {
        var w = st.w, s = st.s, k = 32;
        var cfx = w * w * s[0], cfy = w * w * s[1];
        var cox = 2 * w * s[3], coy = -2 * w * s[2];      // −2ω × v′
        arrow(px, py, px + k * cfx, py - k * cfy, T.figRed, 2.4);
        arrow(px, py, px + k * cox, py - k * coy, T.figViolet, 2.4);
        arrow(px, py, px + 14 * s[2], py - 14 * s[3], T.figBlue, 1.6);
      } else {
        arrow(px, py, px + 14 * cur[2], py - 14 * cur[3], T.figBlue, 1.6);
      }
      ctx.beginPath(); ctx.arc(px, py, 6, 0, 7); ctx.fillStyle = T.figAmber; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.arc(X(0), Y(0), 2.5, 0, 7); ctx.fillStyle = T.figInk; ctx.fill();
      ctx.font = 'bold 13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText(inertial ? '관성 기준틀' : '원판 기준틀(원판과 함께 돈다)', P.x + 10, P.y + 20);
      ctx.font = '11px ' + T.fontBody; ctx.fillStyle = T.figMuted;
      ctx.fillText('점선: 원판의 표시선, 파랑: 속도', P.x + 10, P.y + P.s - 12);
      if (!inertial) {
        ctx.textAlign = 'right'; ctx.fillStyle = T.figRed; ctx.fillText('원심력', P.x + P.s - 10, P.y + 20);
        ctx.fillStyle = T.figViolet; ctx.fillText('코리올리 힘', P.x + P.s - 10, P.y + 36);
      }
    }
    function draw() {
      var T = api.tokens(); ctx.clearRect(0, 0, cv.w, cv.h);
      var Ps = panels(); drawPanel(Ps[0], true, T); drawPanel(Ps[1], false, T);
      var I = toInertial(st.s, st.t);
      rT.set(st.t.toFixed(2) + ' s' + (st.done && Math.hypot(st.s[0], st.s[1]) >= RD - 1e-6 ? ' (가장자리)' : ''));
      rAng.set(Math.hypot(st.s[0], st.s[1]) < 1e-9 ? '—' : fmt(Math.atan2(st.s[1], st.s[0]) * 180 / Math.PI, 1) + '°');
      rVI.set(Math.hypot(I[2], I[3]).toFixed(3) + ' m/s');
      rVR.set(Math.hypot(st.s[2], st.s[3]).toFixed(3) + ' m/s');
      rJ.set(fmt(jac(st.s), 4) + ' J/kg (처음 ' + fmt(st.J0, 4) + ')');
    }
    var loop = api.loop(function (dt) {
      if (!(dt > 0)) return;
      advance(Math.min(dt, 0.05)); draw();
      if (st.done) { loop.pause(); st.playing = false; bGo.textContent = '발사'; }
    });
    function changed() { loop.pause(); st.playing = false; bGo.textContent = '발사'; runAll(); draw(); }
    var sW = api.slider({ id: 'mj-rotating-disk-frames-w', label: '원판 각속도 ω', min: -1, max: 1, step: 0.05, value: 0.5, format: function (v) { return fmt(v, 2) + ' rad/s' + (v > 0 ? ' (반시계)' : v < 0 ? ' (시계)' : ''); }, onInput: function (v) { st.w = v; changed(); } });
    var sR = api.slider({ id: 'mj-rotating-disk-frames-r', label: '발사 위치(중심에서)', min: 0, max: 1.8, step: 0.1, value: 0, format: function (v) { return v.toFixed(1) + ' m'; }, onInput: function (v) { st.r0 = v; changed(); } });
    var sU = api.slider({ id: 'mj-rotating-disk-frames-u', label: '원판에 대한 발사 속력', min: 0.2, max: 2, step: 0.1, value: 1, format: function (v) { return v.toFixed(1) + ' m/s'; }, onInput: function (v) { st.u = v; changed(); } });
    var sD = api.slider({ id: 'mj-rotating-disk-frames-dir', label: '발사 방향(표시선에서 반시계)', min: 0, max: 360, step: 5, value: 0, format: function (v) { return v + '°'; }, onInput: function (v) { st.dir = v; changed(); } });
    var bGo = api.button('발사', function () {
      if (api.reduced) { runAll(); draw(); return; }
      if (st.playing) { loop.pause(); st.playing = false; bGo.textContent = '이어서'; return; }
      if (st.done || st.t === 0 || bGo.textContent === '발사') reset();
      st.playing = true; bGo.textContent = '멈추기'; loop.play();
    }, { primary: true });
    var g = api.group();
    var bF = api.button('약한 마찰', function () { st.fric = !st.fric; bF.setAttribute('aria-pressed', st.fric ? 'true' : 'false'); changed(); }, { toggle: true, parent: g });
    var bO = api.button('관찰자 표시', function () { st.obs = !st.obs; bO.setAttribute('aria-pressed', st.obs ? 'true' : 'false'); draw(); }, { toggle: true, pressed: true, parent: g });
    api.button('예제 3 조건', function () {
      st.fric = false; bF.setAttribute('aria-pressed', 'false');
      sW.set(0.5); sR.set(0); sU.set(1); sD.set(0);
    }, { parent: g });
    api.onResize(draw);
    runAll(); draw();
    window.__mjRDF = { st: st, runAll: runAll, reset: reset, advance: advance, draw: draw, jac: jac, toInertial: toInertial, sW: sW, sR: sR, sU: sU, sD: sD };
  },
});
