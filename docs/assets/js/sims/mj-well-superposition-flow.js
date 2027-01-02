/* 양자역학 1 ⑨: 무한 우물(0 < x < a) 두 정상 상태의 중첩 — 확률 밀도 ρ(x,t), 확률 흐름 j(x,t), 왼쪽 절반의 확률 P_left(t),
   그리고 연속 방정식 dP_left/dt = −j(a/2, t) 의 수치 확인. 복소 평면에 c₁e^{−iE₁t/ħ}, c₂e^{−iE₂t/ħ} 두 화살표.
   ψ_n = √(2/a) sin(nπx/a), E_n = n²E₁. 단위: x 는 a, t 는 T₁ = 2πħ/E₁ (그러면 ω_n T₁ = 2πn², ħ/m = 4a²/(πT₁)).
   c₁ = √(1 − w), c₂ = √w e^{iθ} (c₁*c₂ = |c₁c₂|e^{iθ}, 원고 ⑨의 약속).
   j 는 Ψ 와 Ψ' 에서 직접 j = (ħ/m) Im(Ψ*Ψ') 로, dP_left/dt 는 P_left(t) 의 수치 미분(중앙 차분)으로 따로 계산해 겹쳐 그린다. */
Sims.register('mj-well-superposition-flow', {
  title: '두 정상 상태의 중첩 — 출렁이는 확률과 가운데를 지나는 흐름',
  caption: '두 양자수 n₁, n₂ 와 섞는 비율 |c₂|², 상대 위상 θ 를 바꾸고 재생해 보자. 위에서부터 확률 밀도 ρ(x,t), 확률 흐름 j(x,t)(파랑은 오른쪽, 빨강은 왼쪽으로 흐름), 왼쪽 절반의 확률 P_left(t), 그리고 P_left 를 수치로 미분한 dP_left/dt(실선)와 가운데의 흐름에 마이너스를 붙인 −j(a/2,t)(점)이다. 두 곡선이 포개지는 것이 연속 방정식이다. 복소 평면의 두 화살표 c₁e^(−iE₁t/ħ), c₂e^(−iE₂t/ħ) 는 서로 다른 빠르기로 돌고, 그 상대 위상이 밀도를 출렁이게 한다. n₁ + n₂ 가 짝수(우짝성이 같음)이면 확률이 가운데와 가장자리 사이에서만 오가 P_left 가 1/2 로 일정하다. 벽이 무한히 높은 1차원 우물의 입자 하나이고, 시간은 바닥 상태 주기 T₁ = 2πħ/E₁ 단위이다.',
  init: function (api) {
    var NX = 241;
    var st = { n1: 1, n2: 2, w: 0.3, th: 0, t: 0, speed: 1 };
    var xs = []; for (var i = 0; i < NX; i++) xs.push(i / (NX - 1));
    var HM = 4 / Math.PI;                       // ħ/m (a = T₁ = 1)
    function om(n) { return 2 * Math.PI * n * n; }
    function ps(n, x) { return Math.SQRT2 * Math.sin(n * Math.PI * x); }
    function dps(n, x) { return Math.SQRT2 * n * Math.PI * Math.cos(n * Math.PI * x); }
    function same() { return st.n1 === st.n2; }
    function coef() {
      if (same()) return { a1: 1, b1: 0, a2: 0, b2: 0 };
      var r1 = Math.sqrt(1 - st.w), r2 = Math.sqrt(st.w);
      return { a1: r1, b1: 0, a2: r2 * Math.cos(st.th), b2: r2 * Math.sin(st.th) };
    }
    // Ψ(x,t) 와 Ψ'(x,t) → [re, im, dre, dim]
    function psi(x, t, C) {
      var p1 = -om(st.n1) * t, p2 = -om(st.n2) * t;
      var e1r = Math.cos(p1), e1i = Math.sin(p1), e2r = Math.cos(p2), e2i = Math.sin(p2);
      var c1r = C.a1 * e1r - C.b1 * e1i, c1i = C.a1 * e1i + C.b1 * e1r;
      var c2r = C.a2 * e2r - C.b2 * e2i, c2i = C.a2 * e2i + C.b2 * e2r;
      var f1 = ps(st.n1, x), f2 = ps(st.n2, x), g1 = dps(st.n1, x), g2 = dps(st.n2, x);
      return [c1r * f1 + c2r * f2, c1i * f1 + c2i * f2, c1r * g1 + c2r * g2, c1i * g1 + c2i * g2];
    }
    function rho(x, t, C) { var p = psi(x, t, C); return p[0] * p[0] + p[1] * p[1]; }
    function jx(x, t, C) { var p = psi(x, t, C); return HM * (p[0] * p[3] - p[1] * p[2]); }
    // ∫₀^{1/2} ψ_n ψ_m dx (n ≠ m)
    function I(n, m) {
      var d = n - m, s = n + m;
      return Math.sin(d * Math.PI / 2) / (d * Math.PI) - Math.sin(s * Math.PI / 2) / (s * Math.PI);
    }
    function PL(t, C) {
      if (same()) return 0.5;
      var p = (om(st.n2) - om(st.n1)) * t;
      // 2 Re(c₁* c₂ e^{−iω₂₁t}) I₁₂
      var re = C.a1 * (C.a2 * Math.cos(p) + C.b2 * Math.sin(p)) + C.b1 * (C.b2 * Math.cos(p) - C.a2 * Math.sin(p));
      return (C.a1 * C.a1 + C.b1 * C.b1) / 2 + (C.a2 * C.a2 + C.b2 * C.b2) / 2 + 2 * re * I(st.n1, st.n2);
    }
    function dPL(t, C) { var h = 1e-5; return (PL(t + h, C) - PL(t - h, C)) / (2 * h); }
    function T21() { return same() ? 1 : 1 / Math.abs(st.n2 * st.n2 - st.n1 * st.n1); }
    var jScale = 1;
    function rescale() {   // |c₁c₂| = 1/2 일 때의 최대 |j| 로 눈금을 고정
      var m = 0;
      if (!same()) for (var i = 0; i < NX; i++) {
        var x = xs[i];
        var W = ps(st.n2, x) * dps(st.n1, x) - ps(st.n1, x) * dps(st.n2, x);
        m = Math.max(m, Math.abs(HM * 0.5 * W));
      }
      jScale = m > 0 ? 1.12 * m : 1;
    }

    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.78; }, label: '무한 우물 두 상태 중첩의 확률 밀도, 확률 흐름, 왼쪽 절반 확률과 연속 방정식 확인, 복소 평면의 두 회전 화살표' });
    var ctx = cv.ctx;
    var rT = api.readout('시각 t'), rP = api.readout('P_left'), rD = api.readout('dP_left/dt'), rJ = api.readout('−j(a/2, t)'), rS = api.readout('상태');
    function upd() { rescale(); draw(); }
    var s1 = api.slider({ id: 'mj-well-superposition-flow-n1', label: '양자수 n₁', min: 1, max: 5, step: 1, value: st.n1,
      format: function (v) { return v; }, onInput: function (v) { st.n1 = v; upd(); } });
    var s2 = api.slider({ id: 'mj-well-superposition-flow-n2', label: '양자수 n₂', min: 1, max: 5, step: 1, value: st.n2,
      format: function (v) { return v; }, onInput: function (v) { st.n2 = v; upd(); } });
    api.slider({ id: 'mj-well-superposition-flow-w', label: '섞는 비율 |c₂|²', min: 0, max: 1, step: 0.01, value: st.w,
      format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.w = v; draw(); } });
    api.slider({ id: 'mj-well-superposition-flow-th', label: '상대 위상 θ', min: 0, max: 360, step: 5, value: 0,
      format: function (v) { return v + '°'; }, onInput: function (v) { st.th = v * Math.PI / 180; draw(); } });
    api.slider({ id: 'mj-well-superposition-flow-speed', label: '재생 빠르기', min: 0.25, max: 2, step: 0.25, value: 1,
      format: function (v) { return '×' + v; }, onInput: function (v) { st.speed = v; } });
    var gB = api.group();
    var playBtn = api.button(api.reduced ? '재생' : '멈춤', function () { if (loop.wanted) { loop.pause(); playBtn.textContent = '재생'; } else { loop.play(); playBtn.textContent = '멈춤'; } }, { primary: true, parent: gB });
    api.button('한 걸음 (주기의 1/8)', function () { st.t += T21() / 8; draw(); }, { parent: gB });
    api.button('t = 0 으로', function () { st.t = 0; draw(); }, { parent: gB });

    var loop = api.loop(function (dt) {
      if (dt <= 0) return;
      st.t += dt * st.speed * T21() / 4;          // 상대 진동 한 주기를 약 4초에
      draw();
    });
    if (api.reduced) loop.pause();

    function fmtS(v) { var s = (Math.abs(v) < 5e-4 ? 0 : v).toFixed(3); return s.replace('-', '−'); }

    function axisBox(T, x0, y0, w, h) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + h); ctx.lineTo(x0 + w, y0 + h); ctx.stroke();
    }
    function label(T, txt, x, y, col, align, font) {
      ctx.fillStyle = col || T.figInk; ctx.textAlign = align || 'left';
      ctx.font = font || ('12px ' + T.fontBody); ctx.fillText(txt, x, y);
    }

    function draw() {
      var T = api.tokens(), W = cv.w, H = cv.h, narrow = W < 560;
      var C = coef();
      ctx.clearRect(0, 0, W, H);
      var L = 50, R = narrow ? W - 14 : W * 0.70, top = 14;
      var ph = narrow ? { cx: W / 2, cy: H - 0.15 * H + 4, r: Math.min(0.12 * H, W * 0.26) } : { cx: W * 0.855, cy: H * 0.36, r: Math.min(W * 0.11, H * 0.24) };
      var plotH = narrow ? H * 0.68 : H - 46;
      var gaps = 26, hs = [0.30, 0.24, 0.24, 0.22];
      var avail = plotH - top - 3 * gaps - 22;
      var boxes = [], y = top;
      hs.forEach(function (f) { boxes.push({ y: y, h: avail * f }); y += avail * f + gaps; });
      var pw = R - L;
      function X(x) { return L + x * pw; }

      // 1) ρ(x,t)
      var b = boxes[0];
      var Y0 = function (v) { return b.y + b.h - v / 4.2 * b.h; };
      ctx.fillStyle = T.figLine; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(X(0), Y0(0));
      for (var i = 0; i < NX; i++) ctx.lineTo(X(xs[i]), Y0(rho(xs[i], st.t, C)));
      ctx.lineTo(X(1), Y0(0)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.8; ctx.beginPath();
      for (i = 0; i < NX; i++) { var yy = Y0(rho(xs[i], st.t, C)); if (i) ctx.lineTo(X(xs[i]), yy); else ctx.moveTo(X(xs[i]), yy); }
      ctx.stroke();
      axisBox(T, L, b.y, pw, b.h);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(X(1), b.y); ctx.lineTo(X(1), b.y + b.h); ctx.stroke();
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      boxes.slice(0, 2).forEach(function (bb) { ctx.beginPath(); ctx.moveTo(X(0.5), bb.y); ctx.lineTo(X(0.5), bb.y + bb.h); ctx.stroke(); });
      ctx.setLineDash([]);
      label(T, 'ρ(x,t)  (1/a)', L + 6, b.y + 12, T.figMuted);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      [0, 2, 4].forEach(function (v) { ctx.fillText(String(v), L - 5, Y0(v) + 4); });

      // 2) j(x,t)
      b = boxes[1];
      var Yj = function (v) { return b.y + b.h / 2 - v / jScale * (b.h / 2); };
      var js = []; for (i = 0; i < NX; i++) js.push(jx(xs[i], st.t, C));
      [[1, T.figBlue], [-1, T.figRed]].forEach(function (sg) {
        ctx.fillStyle = sg[1]; ctx.globalAlpha = 0.28; ctx.beginPath(); ctx.moveTo(X(0), Yj(0));
        for (var k = 0; k < NX; k++) ctx.lineTo(X(xs[k]), Yj(sg[0] > 0 ? Math.max(js[k], 0) : Math.min(js[k], 0)));
        ctx.lineTo(X(1), Yj(0)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      });
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.beginPath();
      for (i = 0; i < NX; i++) { yy = Yj(js[i]); if (i) ctx.lineTo(X(xs[i]), yy); else ctx.moveTo(X(xs[i]), yy); }
      ctx.stroke();
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(0), Yj(0)); ctx.lineTo(X(1), Yj(0)); ctx.stroke();
      // 흐름 방향 화살표(길이 ∝ j)
      for (var q = 1; q < 10; q++) {
        var xq = q / 10, jq = jx(xq, st.t, C), len = jq / jScale * pw * 0.05;
        if (Math.abs(len) < 2) continue;
        var ya = Yj(0), xa = X(xq);
        ctx.strokeStyle = jq > 0 ? T.figBlue : T.figRed; ctx.fillStyle = ctx.strokeStyle; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(xa - len / 2, ya); ctx.lineTo(xa + len / 2, ya); ctx.stroke();
        var s = len > 0 ? 1 : -1;
        ctx.beginPath(); ctx.moveTo(xa + len / 2 + s * 5, ya); ctx.lineTo(xa + len / 2 - s * 2, ya - 4); ctx.lineTo(xa + len / 2 - s * 2, ya + 4); ctx.closePath(); ctx.fill();
      }
      axisBox(T, L, b.y, pw, b.h);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(X(1), b.y); ctx.lineTo(X(1), b.y + b.h); ctx.stroke();
      label(T, 'j(x,t)', L + 6, b.y + 12, T.figMuted);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      [0, 0.5, 1].forEach(function (v) { ctx.fillText(v === 0 ? '0' : v === 1 ? 'a' : 'a/2', X(v), b.y + b.h + 13); });
      label(T, 'x', X(0.9), b.y + b.h + 13, T.figInk, 'center', 'italic 12px ' + T.fontBody);

      // 3) P_left(t) — 최근 두 주기
      var Wt = 2 * T21(), t0 = st.t - Wt;
      b = boxes[2];
      var Xt = function (t) { return L + (t - t0) / Wt * pw; };
      var Yp = function (v) { return b.y + b.h - v * b.h; };
      ctx.setLineDash([4, 4]); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(L, Yp(0.5)); ctx.lineTo(R, Yp(0.5)); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      var NT = 200;
      for (i = 0; i <= NT; i++) { var tt = t0 + Wt * i / NT; yy = Yp(PL(tt, C)); if (i) ctx.lineTo(Xt(tt), yy); else ctx.moveTo(Xt(tt), yy); }
      ctx.stroke();
      ctx.fillStyle = T.figBlue; ctx.beginPath(); ctx.arc(Xt(st.t), Yp(PL(st.t, C)), 4, 0, 2 * Math.PI); ctx.fill();
      axisBox(T, L, b.y, pw, b.h);
      label(T, 'P_left(t)', L + 6, b.y + 12, T.figBlue);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      [0, 0.5, 1].forEach(function (v) { ctx.fillText(String(v), L - 5, Yp(v) + 4); });

      // 4) dP_left/dt (수치 미분)와 −j(a/2,t)
      b = boxes[3];
      var dmax = jScale;
      var Yd = function (v) { return b.y + b.h / 2 - v / dmax * (b.h / 2); };
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, Yd(0)); ctx.lineTo(R, Yd(0)); ctx.stroke();
      ctx.strokeStyle = T.figViolet; ctx.lineWidth = 2.2; ctx.beginPath();
      for (i = 0; i <= NT; i++) { tt = t0 + Wt * i / NT; yy = Yd(dPL(tt, C)); if (i) ctx.lineTo(Xt(tt), yy); else ctx.moveTo(Xt(tt), yy); }
      ctx.stroke();
      ctx.fillStyle = T.figAmber;
      for (i = 0; i <= 40; i++) { tt = t0 + Wt * i / 40; ctx.beginPath(); ctx.arc(Xt(tt), Yd(-jx(0.5, tt, C)), 2.6, 0, 2 * Math.PI); ctx.fill(); }
      axisBox(T, L, b.y, pw, b.h);
      label(T, '— dP_left/dt (수치 미분)', L + 2, b.y - 6, T.figViolet);
      label(T, '● −j(a/2, t)', L + 170, b.y - 6, T.figAmber);
      ctx.font = '11px ' + T.fontMono; ctx.fillStyle = T.figMuted; ctx.textAlign = 'center';
      ctx.fillText('2T₂₁ 전', L + 24, b.y + b.h + 13);
      ctx.fillText('지금', R - 12, b.y + b.h + 13);
      label(T, '시간 →  (T₂₁ = T₁/|n₂² − n₁²|)', (L + R) / 2, b.y + b.h + 13, T.figMuted, 'center', '11px ' + T.fontBody);

      // 5) 복소 평면
      var cx = ph.cx, cy = ph.cy, r = ph.r;
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - r - 8, cy); ctx.lineTo(cx + r + 8, cy); ctx.moveTo(cx, cy - r - 8); ctx.lineTo(cx, cy + r + 8); ctx.stroke();
      label(T, 'Re', cx + r + 10, cy + 4, T.figMuted, 'left', '11px ' + T.fontBody);
      label(T, 'Im', cx + 4, cy - r - 10, T.figMuted, 'left', '11px ' + T.fontBody);
      function arrow(re, im, col, lab) {
        var ex = cx + re * r, ey = cy - im * r;
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
        var L2 = Math.hypot(ex - cx, ey - cy);
        if (L2 > 6) {
          var ux = (ex - cx) / L2, uy = (ey - cy) / L2;
          ctx.beginPath(); ctx.moveTo(ex + ux * 4, ey + uy * 4); ctx.lineTo(ex - ux * 7 - uy * 5, ey - uy * 7 + ux * 5); ctx.lineTo(ex - ux * 7 + uy * 5, ey - uy * 7 - ux * 5); ctx.closePath(); ctx.fill();
          label(T, lab, ex + ux * 12, ey + uy * 12 + 4, col, 'center', 'bold 12px ' + T.fontBody);
        }
      }
      var p1 = -om(st.n1) * st.t, p2 = -om(st.n2) * st.t;
      arrow(C.a1 * Math.cos(p1) - C.b1 * Math.sin(p1), C.a1 * Math.sin(p1) + C.b1 * Math.cos(p1), T.figTeal, 'c₁');
      if (!same()) arrow(C.a2 * Math.cos(p2) - C.b2 * Math.sin(p2), C.a2 * Math.sin(p2) + C.b2 * Math.cos(p2), T.figViolet, 'c₂');
      label(T, '복소 평면', cx, cy + r + 26, T.figInk, 'center', 'bold 12px ' + T.fontBody);
      label(T, 'c₁e^(−iE₁t/ħ), c₂e^(−iE₂t/ħ)', cx, cy + r + 42, T.figMuted, 'center', '11px ' + T.fontBody);

      // 읽기 값
      var pl = PL(st.t, C), d = dPL(st.t, C), jm = -jx(0.5, st.t, C);
      rT.set(st.t.toFixed(3) + ' T₁');
      rP.set(pl.toFixed(3));
      rD.set(fmtS(d) + ' /T₁');
      rJ.set(fmtS(jm) + ' /T₁');
      if (same() || st.w === 0 || st.w === 1) rS.set('한 정상 상태 — 아무것도 변하지 않는다');
      else if ((st.n1 + st.n2) % 2 === 0) rS.set('우짝성 같음 → P_left = 1/2 로 일정');
      else rS.set('우짝성 다름 → 좌우로 오감, 주기 T₁/' + Math.abs(st.n2 * st.n2 - st.n1 * st.n1));
    }
    rescale();
    api.onResize(draw);
    draw();
  },
});
