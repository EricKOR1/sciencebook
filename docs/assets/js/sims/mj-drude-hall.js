/* 고체물리학 4 금속의 자유 전자 모형: 드루데 전자와 홀 효과 — 전기장·자기장·이완 시간·운반자 부호를 바꾸며
   막대 속 운반자의 충돌과 떠밀림, 옆면에 쌓이는 전하와 홀 전기장, k 공간에서 밀린 페르미 원을 본다 */
Sims.register('mj-drude-hall', {
  title: '드루데 전자와 홀 효과 — 충돌, 떠밀림, 홀 전기장, 밀린 페르미 원',
  caption: '전기장 E 를 켜면 운반자들이 충돌(노란 깜박임)마다 방향을 잃으면서도 조금씩 한쪽으로 떠밀린다. 자기장 B(⊙ 는 지면에서 나오는 +z)를 켜면 로런츠 힘이 운반자를 한쪽 옆면으로 몰아 전하가 쌓이고, ' +
    '그 전하가 만든 홀 전기장 E_y 가 자라 로런츠 힘을 정확히 지우면 정상 상태가 된다. 그때 R_H = E_y/(J_x B) 는 τ·B 와 상관없이 1/(nq)(전자는 −1/ne) 이고, ρ_xx(B)/ρ_xx(0) 은 1 이다(자기 저항 0). ' +
    '운반자 부호를 바꾸면 홀 전기장의 방향이 뒤집힌다. 오른쪽 k 공간에서는 운반자의 평균 운동량만큼 원이 밀리며, 정상 상태에서 밀림은 전류(x) 방향이고 합 전기장은 그와 홀 각 θ_H = arctan(ω_cτ) 만큼 어긋난다. ' +
    '단위는 m, |q|, n, 기준 이완 시간 τ₀ 를 1 로 둔 환산 단위이고, 떠밀림을 보이도록 열속력에 비해 크게 과장했다(실제 금속에서는 10⁻⁹ 배 정도). 홀 전기장이 자라는 빠르기도 보기 좋게 늦췄다(실제로는 거의 즉시).',
  init: function (api) {
    var VTH = 4, LX = 30, WY = 10, NP = 50;
    var st = { E: 0.5, B: 1.0, tau: 1.0, q: -1, vx: 0, vy: 0, Ey: 0, t: 0, exag: 1 };
    var parts = [], hist = [];
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.45 : 0.6; }, label: '막대 속 운반자의 운동과 홀 전기장, 시간 그래프, k 공간의 밀린 페르미 원' });
    var ctx = cv.ctx;
    var rWc = api.readout('ω_cτ = |q|Bτ/m');
    var rTh = api.readout('홀 각 θ_H: 이론 / 지금(E 와 J 사이)');
    var rRH = api.readout('R_H = E_y/(J_x B): 지금 / 정상 상태 이론 (단위 1/n|q|)');
    var rRho = api.readout('ρ_xx(B)/ρ_xx(0) = E_x/(ρ₀J_x)');
    var rSig = api.readout('σ₀ = nq²τ/m (τ₀ 일 때 1)');

    function rnd() { return Math.random(); }
    function newPart() { var a = rnd() * 2 * Math.PI; return { x: rnd() * LX, y: (rnd() - 0.5) * WY * 0.96, vx: VTH * Math.cos(a), vy: VTH * Math.sin(a), fl: 0 }; }
    function reset() { parts = []; for (var i = 0; i < NP; i++) parts.push(newPart()); st.vx = 0; st.vy = 0; st.Ey = 0; st.t = 0; hist = []; }
    function steady() { st.vx = st.q * st.E * st.tau; st.vy = 0; st.Ey = st.q * st.E * st.tau * st.B; }

    var gp = api.group();
    var bPlay = api.button('멈춤', function () { if (L.playing || L.wanted) { L.pause(); bPlay.textContent = '재생'; } else { L.play(); bPlay.textContent = '멈춤'; } }, { parent: gp, primary: true });
    api.button('처음부터(전하 비우기)', function () { reset(); draw(); }, { parent: gp });
    var bQ = api.button('운반자: 전자(q = −e)', function () { st.q = -st.q; bQ.textContent = st.q < 0 ? '운반자: 전자(q = −e)' : '운반자: 양전하(q = +e)'; reset(); draw(); }, { parent: gp });
    var bX = api.button('k 공간 밀림 3배로 보기', function () { st.exag = st.exag === 1 ? 3 : 1; bX.setAttribute('aria-pressed', st.exag === 3 ? 'true' : 'false'); draw(); }, { parent: gp, toggle: true });

    api.slider({ id: 'mj-drude-hall-e', label: '전기장 E (+x)', min: 0, max: 1, step: 0.05, value: st.E, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.E = v; draw(); } });
    api.slider({ id: 'mj-drude-hall-b', label: '자기장 B (+ 는 지면에서 나옴)', min: -2, max: 2, step: 0.05, value: st.B, format: function (v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(2); }, onInput: function (v) { st.B = v; draw(); } });
    api.slider({ id: 'mj-drude-hall-tau', label: '이완 시간 τ/τ₀ (로그)', min: Math.log10(0.3), max: Math.log10(3), step: 0.01, value: 0, format: function (v) { return Math.pow(10, v).toFixed(2); }, onInput: function (v) { st.tau = Math.pow(10, v); draw(); } });

    // ── 물리: 평균 운동(드루데 방정식) + 옆면 전하(J_y 가 쌓는다) ──
    function stepMean(dt) {
      var wct = st.B * st.tau, kap = 0.2 * (1 + wct * wct) / (st.tau * st.tau);   // 홀 전기장 축적 빠르기(보기 좋게 정한 값: 약 6τ 안에 정상 상태)
      var ax = st.q * (st.E + st.vy * st.B) - st.vx / st.tau;   // (v×B) = (v_y B, −v_x B)
      var ay = st.q * (st.Ey - st.vx * st.B) - st.vy / st.tau;
      var dE = -kap * st.q * st.vy;                      // dE_y/dt = −J_y/ε, J_y = n q v_y
      st.vx += ax * dt; st.vy += ay * dt; st.Ey += dE * dt;
    }
    function stepParts(dt) {
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        var ax = st.q * (st.E + p.vy * st.B), ay = st.q * (st.Ey - p.vx * st.B);
        p.vx += ax * dt; p.vy += ay * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x > LX) p.x -= LX; if (p.x < 0) p.x += LX;
        if (p.y > WY / 2) { p.y = WY - p.y; p.vy = -Math.abs(p.vy); }
        if (p.y < -WY / 2) { p.y = -WY - p.y; p.vy = Math.abs(p.vy); }
        if (rnd() < dt / st.tau) { var a = rnd() * 2 * Math.PI; p.vx = VTH * Math.cos(a); p.vy = VTH * Math.sin(a); p.fl = 0.25; }
        if (p.fl > 0) p.fl -= dt;
      }
    }
    var L = api.loop(function (dt) {
      if (!(dt > 0)) return;
      var T = dt * 1.5, n = Math.ceil(T / 0.004), h = T / n;
      for (var k = 0; k < n; k++) { stepMean(h); stepParts(h); }
      st.t += T;
      hist.push([st.t, st.Ey, st.vx]);
      while (hist.length && hist[0][0] < st.t - 20) hist.shift();
      draw();
    });
    if (api.reduced) bPlay.textContent = '재생';

    function arrow(x1, y1, x2, y2, col, lw) {
      var dx = x2 - x1, dy = y2 - y1, Ln = Math.hypot(dx, dy); if (Ln < 2) return;
      var ux = dx / Ln, uy = dy / Ln, hd = Math.min(9, Ln * 0.5);
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw || 2;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * hd * 0.8, y2 - uy * hd * 0.8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * hd - uy * hd * 0.45, y2 - uy * hd + ux * hd * 0.45); ctx.lineTo(x2 - ux * hd + uy * hd * 0.45, y2 - uy * hd - ux * hd * 0.45); ctx.closePath(); ctx.fill();
    }
    function num(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      var BAR, GR, KS;
      if (narrow) { BAR = { x: 10, y: 30, w: w - 20, h: (w - 20) * WY / LX + 0 }; KS = { x: 10, y: BAR.y + BAR.h + 34, w: w - 20, h: h * 0.36 }; GR = { x: 10, y: KS.y + KS.h + 8, w: w - 20, h: h - KS.y - KS.h - 12 }; }
      else { var bw = w * 0.6; BAR = { x: 12, y: 34, w: bw, h: bw * WY / LX }; GR = { x: 12, y: BAR.y + BAR.h + 30, w: bw, h: h - BAR.y - BAR.h - 34 }; KS = { x: bw + 34, y: 12, w: w - bw - 44, h: h - 24 }; }
      drawBar(T, BAR); drawGraphs(T, GR); drawK(T, KS);
      var wc = Math.abs(st.B) * st.tau;
      rWc.set(wc.toFixed(2));
      var Jx = st.q * st.vx, Jy = st.q * st.vy;          // n = 1
      var angNow = Math.atan2(st.Ey, st.E) - Math.atan2(Jy, Jx);
      rTh.set((Math.atan(wc) * 180 / Math.PI).toFixed(1) + '° / ' + (st.E > 0 && Math.abs(Jx) > 1e-6 ? Math.abs(angNow * 180 / Math.PI).toFixed(1) + '°' : '—'));
      var RH = (Math.abs(st.B) > 1e-6 && Math.abs(Jx) > 1e-6) ? st.Ey / (Jx * st.B) : NaN;
      rRH.set((isFinite(RH) ? num(RH, 3) : '— (E 와 B 가 있어야)') + ' / ' + (st.q < 0 ? '−1' : '+1'));
      rRho.set(st.E > 0 && Math.abs(Jx) > 1e-6 ? (st.E * st.tau / Jx).toFixed(3) : '—');
      rSig.set(st.tau.toFixed(2));
    }
    // ρ_xx(B)/ρ_xx(0) = (E_x/J_x)/(1/σ₀) = E_x σ₀ / J_x, σ₀ = τ

    function drawBar(T, R) {
      var sx = R.w / LX, sy = R.h / WY;
      function X(x) { return R.x + x * sx; } function Y(y) { return R.y + R.h / 2 - y * sy; }
      ctx.fillStyle = T.figPanel; ctx.fillRect(R.x, R.y, R.w, R.h);
      ctx.strokeStyle = T.figAmber; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(R.x, R.y); ctx.lineTo(R.x + R.w, R.y); ctx.moveTo(R.x, R.y + R.h); ctx.lineTo(R.x + R.w, R.y + R.h); ctx.stroke();
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('옆면 +y', R.x + 2, R.y - 6); ctx.fillText('옆면 −y', R.x + 2, R.y + R.h + 14);
      // B 기호
      if (Math.abs(st.B) > 0.01) {
        ctx.strokeStyle = T.figViolet; ctx.fillStyle = T.figViolet; ctx.lineWidth = 1; ctx.globalAlpha = 0.45;
        for (var i = 0; i < 6; i++) for (var j = 0; j < 2; j++) {
          var cx = R.x + R.w * (i + 0.5) / 6, cy = R.y + R.h * (j === 0 ? 0.2 : 0.8), r = 5;
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.stroke();
          if (st.B > 0) { ctx.beginPath(); ctx.arc(cx, cy, 1.6, 0, 2 * Math.PI); ctx.fill(); }
          else { ctx.beginPath(); ctx.moveTo(cx - 3.5, cy - 3.5); ctx.lineTo(cx + 3.5, cy + 3.5); ctx.moveTo(cx - 3.5, cy + 3.5); ctx.lineTo(cx + 3.5, cy - 3.5); ctx.stroke(); }
        }
        ctx.globalAlpha = 1;
      }
      // 쌓인 전하: E_y < 0 이면 위(+y)가 양전하
      var big = Math.max(0.6, Math.abs(st.E * st.tau * st.B) * 1.0);
      var nq = Math.min(14, Math.round(Math.abs(st.Ey) / big * 10));
      var topPos = st.Ey < 0;
      ctx.font = 'bold 14px ' + T.fontBody; ctx.textAlign = 'center';
      for (var k = 0; k < nq; k++) {
        var xx = R.x + R.w * (k + 0.5) / 14;
        ctx.fillStyle = topPos ? T.figRed : T.figBlue; ctx.fillText(topPos ? '+' : '−', xx, R.y + 12);
        ctx.fillStyle = topPos ? T.figBlue : T.figRed; ctx.fillText(topPos ? '−' : '+', xx, R.y + R.h - 3);
      }
      // 운반자
      for (var m = 0; m < parts.length; m++) {
        var p = parts[m];
        if (p.fl > 0) { ctx.fillStyle = T.figAmber; ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), 7, 0, 2 * Math.PI); ctx.fill(); }
        ctx.fillStyle = st.q < 0 ? T.figBlue : T.figRed;
        ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), 3.2, 0, 2 * Math.PI); ctx.fill();
      }
      // 홀 전기장 화살표(가운데)
      var ey = st.Ey / Math.max(0.6, Math.abs(st.E * st.tau * 2)) * R.h * 0.42;
      ey = Math.max(-R.h * 0.45, Math.min(R.h * 0.45, ey));
      if (Math.abs(ey) > 3) { arrow(R.x + R.w * 0.5, R.y + R.h / 2, R.x + R.w * 0.5, R.y + R.h / 2 - ey, T.figAmber, 3); ctx.font = 'bold 13px ' + T.fontBody; ctx.fillStyle = T.figAmber; ctx.textAlign = 'left'; ctx.fillText('E_y', R.x + R.w * 0.5 + 8, R.y + R.h / 2 - ey / 2); }
      // 바깥 전기장
      var ex = st.E * 60;
      if (ex > 2) { arrow(R.x + R.w - 70 - 10, R.y - 14, R.x + R.w - 70 - 10 + ex, R.y - 14, T.figInk, 2); }
      ctx.font = '13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'right'; ctx.fillText('E', R.x + R.w - 86, R.y - 9);
      ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody;
      ctx.fillText('B ' + (st.B > 0 ? '⊙ +z' : st.B < 0 ? '⊗ −z' : '없음'), R.x + R.w * 0.3, R.y - 9);
    }

    function drawGraphs(T, R) {
      var half = (R.w - 20) / 2;
      plot(T, { x: R.x + 34, y: R.y + 4, w: half - 40, h: R.h - 30 }, 1, '홀 전기장 E_y', st.q * st.E * st.tau * st.B, T.figAmber);
      plot(T, { x: R.x + half + 54, y: R.y + 4, w: half - 40, h: R.h - 30 }, 2, '평균 속도 ⟨v_x⟩', st.q * st.E * st.tau, T.figBlue);
    }
    function plot(T, A, idx, name, th, col) {
      var ym = Math.max(0.5, Math.abs(th) * 1.3);
      for (var i = 0; i < hist.length; i++) ym = Math.max(ym, Math.abs(hist[i][idx]) * 1.05);
      function Y(v) { return A.y + A.h / 2 - v / ym * A.h / 2; }
      var t1 = Math.max(20, st.t), t0 = t1 - 20;
      function X(t) { return A.x + (t - t0) / 20 * A.w; }
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.strokeRect(A.x, A.y, A.w, A.h);
      ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(A.x, Y(0)); ctx.lineTo(A.x + A.w, Y(0)); ctx.stroke();
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.beginPath(); ctx.moveTo(A.x, Y(th)); ctx.lineTo(A.x + A.w, Y(th)); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
      for (var k = 0; k < hist.length; k++) { var x = X(hist[k][0]), y = Y(hist[k][idx]); if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.stroke();
      ctx.font = '12px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText(name, A.x + 4, A.y + 14);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      ctx.fillText(num(ym, 1), A.x - 3, A.y + 10); ctx.fillText('0', A.x - 3, Y(0) + 4); ctx.fillText(num(-ym, 1), A.x - 3, A.y + A.h);
      ctx.textAlign = 'center'; ctx.fillText('시간(최근 20τ₀) · 점선: 정상 상태 이론', A.x + A.w / 2, A.y + A.h + 15);
    }

    function drawK(T, R) {
      var cx = R.x + R.w / 2, cy = R.y + R.h / 2 + 6, rad = Math.min(R.w, R.h) * 0.27;
      ctx.font = '13px ' + T.fontBody; ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText('k 공간 (k_x, k_y)', cx, R.y + 14);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx - rad * 1.7, cy); ctx.lineTo(cx + rad * 1.7, cy); ctx.moveTo(cx, cy - rad * 1.6); ctx.lineTo(cx, cy + rad * 1.6); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.fillText('k_x', cx + rad * 1.7 - 8, cy - 6); ctx.fillText('k_y', cx + 14, cy - rad * 1.6 + 10);
      var k = st.exag / VTH * rad;                       // ħδk = m⟨v⟩, 원 반지름은 열속력(환산)
      var dx = st.vx * k, dy = -st.vy * k;
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
      ctx.globalAlpha = 0.25; ctx.fillStyle = st.q < 0 ? T.figBlue : T.figRed; ctx.beginPath(); ctx.arc(cx + dx, cy + dy, rad, 0, 2 * Math.PI); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = st.q < 0 ? T.figBlue : T.figRed; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx + dx, cy + dy, rad, 0, 2 * Math.PI); ctx.stroke();
      if (Math.hypot(dx, dy) > 3) arrow(cx, cy, cx + dx, cy + dy, T.figRed, 2.2);
      // 합 전기장의 방향(운반자가 받는 힘 qE 방향)
      var Ex = st.E, Ey = st.Ey, En = Math.hypot(Ex, Ey);
      if (En > 1e-3) {
        var fx = st.q * Ex / En, fy = st.q * Ey / En, Lf = rad * 1.25;
        ctx.setLineDash([3, 3]); arrow(cx, cy, cx + fx * Lf, cy - fy * Lf, T.figAmber, 1.6); ctx.setLineDash([]);
        ctx.fillStyle = T.figAmber; ctx.textAlign = 'center'; ctx.fillText('qE(합) 방향', cx + fx * Lf * 1.05, cy - fy * Lf * 1.05 + (fy > 0 ? -8 : 16));
      }
      ctx.fillStyle = T.figRed; ctx.textAlign = 'left';
      ctx.fillText('δk ∝ ⟨v⟩' + (st.exag === 3 ? ' (×3)' : ''), R.x + 4, R.y + R.h - 22);
      ctx.fillStyle = T.figMuted; ctx.fillText('점선 원: 평형', R.x + 4, R.y + R.h - 6);
    }

    reset();
    if (api.reduced) { steady(); }
    api.onResize(draw);
    draw();
  },
});
