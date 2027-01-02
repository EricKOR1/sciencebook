/* 고전역학 7 강체의 운동: 무거운 대칭 팽이의 세차와 장동 (3D) — 고정점 위의 원판 팽이, 대칭축 끝의 자취, U_eff 와 θ(t)·φ̇(t) 그래프 */
Sims.register('mj-heavy-top-nutation', {
  title: '무거운 대칭 팽이 — 세차와 장동, 잠자는 팽이',
  caption: '끝이 바닥의 한 점에 고정된 원판 팽이(고정점에 대한 I₁ = 6.34×10⁻⁵ kg·m², 처음 값 I₃/I₁ = 0.296, Mgℓ = 0.01764 N·m: 예제 13의 팽이)를 자전 각속도 ω₃, 기울기 θ₀, 처음 세차 각속도 φ̇₀ 로 놓고(θ̇₀ = 0), 공간 성분으로 쓴 운동 방정식(L̇ = Mgℓ ẑ × ê₃, ê̇₃ = ω × ê₃)을 4차 룽게–쿠타법(시간 간격 0.05 ms)으로 적분했다. 파란 선은 대칭축 끝의 자취이다. 장동이 잘 보이게 하려면 ω₃ 를 150 rad/s 쯤으로 낮추고, φ̇₀ 를 바꿔 물결·고리·뾰족점 모양을 비교해 보자. 아래 왼쪽 그래프는 지금 운동의 U_eff(θ) 와 E′ 수평선(두 전환점 θ₁, θ₂), 오른쪽은 θ(t)·φ̇(t) 이다. \'정상 세차로 놓기\'는 정상 세차 조건의 두 근을 φ̇₀ 로 넣는다. \'똑바로 세우기\'는 θ₀ = 0.5° 로 놓으므로, ω₃ 를 바꿔 가며 팽이가 잠자는지 쓰러지는지 보자. 바닥과의 마찰·충돌과 공기 저항은 없다고 두었고, 팽이가 수평 아래로 내려가도 그대로 계산한다. 보존량(E′, p_φ, p_ψ)의 상대 변화는 수치 적분의 점검이다.',
  init: function (api) {
    var I1 = 6.34e-5, H = 5e-5, D2R = Math.PI / 180, ELL = 3.0, RD = 2.5, TIP = 4.6;   // 장면 길이 단위: cm
    var P = { w3: 300, th0: 20, k: 0, mgl: 0.01764, ratio: 1.875e-5 / 6.34e-5, mode: 'k' };   // mode: k(느린 세차의 k배) | slow | fast
    var st = { playing: true, speed: 0.05, t: 0 };
    var e3 = [0, 0, 1], Lv = [0, 0, 1e-3], e1 = [1, 0, 0], I3 = 1.875e-5, E0 = 1, pphi0 = 1, ppsi0 = 1, acc = 0, trail = [], hist = [], sampleAcc = 0, phid0 = 0, note = '';
    var rT = api.readout('시간 '), rTh = api.readout('θ '), rPd = api.readout('φ̇ '), rP0 = api.readout('처음 φ̇₀ '), rC = api.readout('E′·p_φ·p_ψ 의 상대 변화 ');

    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function omega(L, e) { var c = (1 / I3 - 1 / I1) * dot(L, e); return [L[0] / I1 + c * e[0], L[1] / I1 + c * e[1], L[2] / I1 + c * e[2]]; }
    function deriv(s) {   // s = [e3(3), L(3), e1(3)] 공간 성분, z 위
      var e = s.slice(0, 3), L = s.slice(3, 6), f = s.slice(6, 9), w = omega(L, e);
      var de = cross(w, e), dL = [-P.mgl * e[1], P.mgl * e[0], 0], df = cross(w, f);   // τ = Mgℓ ẑ × ê₃
      return de.concat(dL, df);
    }
    function rk4() {
      var s = e3.concat(Lv, e1), k1 = deriv(s), i;
      var s2 = s.map(function (x, j) { return x + H / 2 * k1[j]; }), k2 = deriv(s2);
      var s3 = s.map(function (x, j) { return x + H / 2 * k2[j]; }), k3 = deriv(s3);
      var s4 = s.map(function (x, j) { return x + H * k3[j]; }), k4 = deriv(s4);
      for (i = 0; i < 9; i++) s[i] += H / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
      e3 = s.slice(0, 3); Lv = s.slice(3, 6); e1 = s.slice(6, 9);
      st.t += H;
    }
    function renorm() {
      var n = Math.hypot(e3[0], e3[1], e3[2]); e3 = e3.map(function (x) { return x / n; });
      var c = dot(e1, e3); e1 = [e1[0] - c * e3[0], e1[1] - c * e3[1], e1[2] - c * e3[2]];
      n = Math.hypot(e1[0], e1[1], e1[2]); e1 = e1.map(function (x) { return x / n; });
    }
    function Eprime() { var p3 = dot(Lv, e3); return 0.5 * dot(Lv, Lv) / I1 + 0.5 * (1 / I3 - 1 / I1) * p3 * p3 + P.mgl * e3[2] - 0.5 * p3 * p3 / I3; }
    function theta() { return Math.acos(Math.max(-1, Math.min(1, e3[2]))); }
    function phidot() { var de = cross(Lv, e3).map(function (x) { return x / I1; }), r2 = e3[0] * e3[0] + e3[1] * e3[1]; return r2 < 1e-14 ? 0 : (e3[0] * de[1] - e3[1] * de[0]) / r2; }
    function steady(sign) {   // I1 cosθ Ω² − I3ω3 Ω + Mgℓ = 0
      var c = Math.cos(P.th0 * D2R), A = I1 * c, B = I3 * P.w3, D = B * B - 4 * A * P.mgl;
      if (Math.abs(c) < 1e-9) return sign < 0 ? P.mgl / B : null;
      if (D < 0) return null;
      return (B + sign * Math.sqrt(D)) / (2 * A);
    }
    function reset() {
      I3 = P.ratio * I1;
      var slow = P.mgl / (I3 * P.w3);
      note = '';
      if (P.mode === 'slow' || P.mode === 'fast') {
        var r = steady(P.mode === 'slow' ? -1 : 1);
        if (r === null) { note = '이 조건에서는 정상 세차가 없음'; phid0 = 0; } else phid0 = r;
      } else phid0 = P.k * slow;
      var th = P.th0 * D2R;
      e3 = [Math.sin(th), 0, Math.cos(th)];
      e1 = [Math.cos(th), 0, -Math.sin(th)];
      // ω = φ̇₀ ẑ + ψ̇ ê₃ 로 ê₃ 성분이 ω₃ 가 되게: L = I1 φ̇₀ (ẑ − cosθ ê₃) + I3 ω3 ê₃
      var c = Math.cos(th);
      Lv = [I1 * phid0 * (0 - c * e3[0]) + I3 * P.w3 * e3[0], I1 * phid0 * (0 - c * e3[1]) + I3 * P.w3 * e3[1], I1 * phid0 * (1 - c * e3[2]) + I3 * P.w3 * e3[2]];
      E0 = Eprime(); pphi0 = Lv[2]; ppsi0 = dot(Lv, e3);
      st.t = 0; acc = 0; sampleAcc = 0; trail = []; hist = [];
      sample(); show();
    }
    function sample() {
      trail.push([e3[0] * TIP, e3[1] * TIP, e3[2] * TIP]);
      if (trail.length > 2400) trail.shift();
      hist.push([st.t, theta() / D2R, phidot()]);
      var win = 6 * st.speed;
      while (hist.length > 2 && hist[0][0] < st.t - win) hist.shift();
    }
    function sci(x) { if (x < 1e-12) return '< 10⁻¹²'; var e = Math.floor(Math.log10(x)); return (x / Math.pow(10, e)).toFixed(1) + '×10' + String(e).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; }); }
    function fmt(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
    function show() {
      rT.set(st.t.toFixed(3) + ' s');
      rTh.set(fmt(theta() / D2R, 2) + '°');
      rPd.set(fmt(phidot(), 2) + ' rad/s');
      rP0.set(note || fmt(phid0, 2) + ' rad/s');
      var d = Math.max(Math.abs(Eprime() - E0) / Math.max(Math.abs(E0), 1e-9), Math.abs(Lv[2] - pphi0) / Math.abs(ppsi0), Math.abs(dot(Lv, e3) - ppsi0) / Math.abs(ppsi0));
      rC.set(sci(d));
    }

    // ── 3D 장면 (물리 (x, y, z) → 장면 (x, z, −y), 바닥 고정점을 아래쪽으로 옮겨 그림)
    var OFF = -2.2;
    function sc(p) { return [p[0], p[2] + OFF, -p[1]]; }
    function scd(v) { return [v[0], v[2], -v[1]]; }
    var S = api.scene3d({
      yaw: 0.5, pitch: 0.35, dist: 40, scale: 0.075,
      label: '고정점 위에서 세차하고 장동하는 원판 팽이와 대칭축 끝의 자취',
      aspect: function (wd) { return wd < 560 ? 1.0 : 0.55; },
      draw: function (g, T) {
        g.circle(sc([0, 0, 0]), 3.2, [0, 1, 0], T.figLine, { fill: T.figLine, alpha: 0.35, width: 1 });
        g.line(sc([0, 0, 0]), sc([0, 0, 6.2]), T.figMuted, { width: 1.2, dash: [5, 4] });
        g.text(sc([0, 0, 6.6]), 'z (연직)', { color: T.figMuted, size: 12 });
        if (trail.length > 1) g.path(trail.map(sc), T.figBlue, { width: 1.6 });
        var c = [e3[0] * ELL, e3[1] * ELL, e3[2] * ELL];
        g.line(sc([0, 0, 0]), sc([e3[0] * TIP, e3[1] * TIP, e3[2] * TIP]), T.figInk, { width: 3 });
        g.circle(sc(c), RD, scd(e3), T.figBlue, { fill: T.figSoftBlue, alpha: 0.75, width: 1.8 });
        // 자전이 보이는 표시: 원판 위의 반지름 두 개(ê₁ 방향)
        var e2 = cross(e3, e1);
        [[e1, T.figRed], [e2, T.figAmber]].forEach(function (m) {
          var v = m[0];
          g.line(sc([c[0] - v[0] * RD, c[1] - v[1] * RD, c[2] - v[2] * RD]), sc([c[0] + v[0] * RD, c[1] + v[1] * RD, c[2] + v[2] * RD]), m[1], { width: 2 });
        });
        g.sphere(sc([0, 0, 0]), 0.18, T.figInk, { flat: true });
        g.sphere(sc([e3[0] * TIP, e3[1] * TIP, e3[2] * TIP]), 0.16, T.figBlue, { flat: true });
      },
    });

    // ── 2D 창: U_eff(θ) 와 θ(t), φ̇(t)
    var cv = api.canvas({ aspect: function (wd) { return wd < 560 ? 1.25 : 0.42; }, label: '유효 퍼텐셜과 에너지 수평선, 기울기와 세차 각속도의 시간 그래프' });
    var ctx = cv.ctx;
    function ueff(th, a, b) { var s = Math.sin(th); return 0.5 * I1 * Math.pow(b - a * Math.cos(th), 2) / (s * s) + P.mgl * Math.cos(th); }
    function axes(T, x0, y0, w, h, xl, yl, xr, yr, xt, yt, ylab) {
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + h); ctx.lineTo(x0 + w, y0 + h); ctx.stroke();
      ctx.fillStyle = T.figMuted; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(yr, x0 - 4, y0 + 4); ctx.fillText(yl, x0 - 4, y0 + h - 4);
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(xl, x0, y0 + h + 3); ctx.fillText(xr, x0 + w, y0 + h + 3);
      ctx.fillStyle = T.figInk; ctx.font = '600 13px ' + T.fontBody; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(ylab, x0 + 6, y0 - 6);
      if (xt) { ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.fillStyle = T.figMuted; ctx.fillText(xt, x0 + w / 2, y0 + h + 15); }
    }
    function drawU(T, x0, y0, w, h) {
      var a = dot(Lv, e3) / I1, b = Lv[2] / I1, Ep = E0;   // 처음 E′ (보존량)
      var thc = theta(), lo = 0, hi = 0, umin = Infinity, thm = thc, N = 1800, i, th, u;
      var t1 = null, t2 = null, prevIn = false;
      for (i = 1; i < N; i++) {
        th = i / N * Math.PI; u = ueff(th, a, b);
        if (u < umin) { umin = u; thm = th; }
        var inn = u <= Ep + 1e-12 * Math.abs(Ep);
        if (inn && !prevIn && t1 === null) t1 = th;
        if (!inn && prevIn) t2 = th;
        prevIn = inn;
      }
      if (t1 === null) { t1 = thc; t2 = thc; }
      if (t2 === null) t2 = Math.PI;
      var span = Math.max(t2 - t1, 6 * D2R);
      lo = Math.max(0.2 * D2R, Math.min(t1, thm) - 0.6 * span); hi = Math.min(Math.PI - 0.2 * D2R, Math.max(t2, thm) + 0.6 * span);
      var du = Math.max(Ep - umin, 1e-7) * 1e3, ylo = umin * 1e3 - 0.4 * du, yhi = umin * 1e3 + 2.6 * du;
      function X(t) { return x0 + (t - lo) / (hi - lo) * w; }
      function Y(v) { return y0 + h - (v - ylo) / (yhi - ylo) * h; }
      axes(T, x0, y0, w, h, (lo / D2R).toFixed(1) + '°', ylo.toFixed(2), (hi / D2R).toFixed(1) + '°', yhi.toFixed(2), 'θ', '', 'U_eff (mJ)');
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
      ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2; ctx.beginPath();
      for (i = 0; i <= 200; i++) { th = lo + (hi - lo) * i / 200; var yy = Y(ueff(th, a, b) * 1e3); if (i) ctx.lineTo(X(th), yy); else ctx.moveTo(X(th), yy); }
      ctx.stroke();
      ctx.strokeStyle = T.figRed; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(x0, Y(Ep * 1e3)); ctx.lineTo(x0 + w, Y(Ep * 1e3)); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
      [t1, t2].forEach(function (t) { ctx.beginPath(); ctx.moveTo(X(t), Y(Ep * 1e3)); ctx.lineTo(X(t), y0 + h); ctx.stroke(); });
      ctx.setLineDash([]);
      ctx.fillStyle = T.figRed; ctx.beginPath(); ctx.arc(X(thc), Y(Ep * 1e3), 5, 0, 2 * Math.PI); ctx.fill();
      ctx.restore();
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillText('θ₁', X(t1), Y(Ep * 1e3) - 6); ctx.fillText('θ₂', X(t2), Y(Ep * 1e3) - 6);
      ctx.fillStyle = T.figRed; ctx.textAlign = 'right'; ctx.fillText('E′', x0 + w - 2, Y(Ep * 1e3) - 6);
    }
    function drawT(T, x0, y0, w, h, k, col, lab, unit) {
      if (hist.length < 2) return;
      var t0 = hist[0][0], t1 = Math.max(hist[hist.length - 1][0], t0 + 1e-6), mn = Infinity, mx = -Infinity;
      hist.forEach(function (r) { mn = Math.min(mn, r[k]); mx = Math.max(mx, r[k]); });
      var pad = Math.max((mx - mn) * 0.12, k === 1 ? 0.05 : 0.05 * Math.max(1, Math.abs(mx)));
      mn -= pad; mx += pad;
      function X(t) { return x0 + (t - t0) / (t1 - t0) * w; }
      function Y(v) { return y0 + h - (v - mn) / (mx - mn) * h; }
      var dg = k === 1 ? 1 : 1;
      axes(T, x0, y0, w, h, fmt(t0, 2) + ' s', fmt(mn, dg) + unit, fmt(t1, 2) + ' s', fmt(mx, dg) + unit, '', '', lab);
      if (mn < 0 && mx > 0 && k === 2) { ctx.strokeStyle = T.figLine; ctx.beginPath(); ctx.moveTo(x0, Y(0)); ctx.lineTo(x0 + w, Y(0)); ctx.stroke(); }
      ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.beginPath();
      hist.forEach(function (r, i) { if (i) ctx.lineTo(X(r[0]), Y(r[k])); else ctx.moveTo(X(r[0]), Y(r[k])); });
      ctx.stroke();
    }
    function draw2d() {
      var T = api.tokens(), wd = cv.w, ht = cv.h;
      ctx.clearRect(0, 0, wd, ht);
      if (wd < 560) {
        var hh = (ht - 40) / 3;
        drawU(T, 52, 24, wd - 70, hh - 40);
        drawT(T, 52, 24 + hh + 10, wd - 70, hh - 40, 1, T.figGreen, 'θ(t)', '°');
        drawT(T, 52, 24 + 2 * hh + 10, wd - 70, hh - 40, 2, T.figViolet, 'φ̇(t) (rad/s)', '');
      } else {
        var uw = wd * 0.4;
        drawU(T, 56, 26, uw - 76, ht - 60);
        drawT(T, uw + 56, 26, wd - uw - 72, (ht - 70) / 2 - 12, 1, T.figGreen, 'θ(t)', '°');
        drawT(T, uw + 56, 26 + (ht - 70) / 2 + 22, wd - uw - 72, (ht - 70) / 2 - 12, 2, T.figViolet, 'φ̇(t) (rad/s)', '');
      }
    }
    api.onResize(draw2d);

    S.onFrame(function (dt) {
      if (st.playing) {
        acc += dt * st.speed;
        var n = Math.min(Math.floor(acc / H), 4000); acc -= Math.floor(acc / H) * H;
        var sEvery = Math.max(H, 2e-4 * st.speed / 0.05);
        for (var i = 0; i < n; i++) {
          rk4();
          if ((i & 63) === 63) renorm();
          sampleAcc += H;
          if (sampleAcc >= sEvery - 1e-12) { sampleAcc = 0; sample(); }
        }
        renorm();
        show();
      }
      draw2d();
    });

    // ── 조작부
    var sW = api.slider({ id: 'mj-htn-w3', label: '자전 각속도 ω₃', min: 50, max: 600, step: 5, value: P.w3, format: function (v) { return v + ' rad/s'; }, onInput: function (v) { P.w3 = v; reset(); } });
    var sTh = api.slider({ id: 'mj-htn-th', label: '처음 기울기 θ₀', min: 0.5, max: 80, step: 0.5, value: P.th0, format: function (v) { return v.toFixed(1) + '°'; }, onInput: function (v) { P.th0 = v; reset(); } });
    var sK = api.slider({ id: 'mj-htn-k', label: '처음 세차 φ̇₀ (느린 세차 Mgℓ/I₃ω₃ 의 몇 배)', min: -2, max: 2, step: 0.05, value: 0, format: function (v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(2) + ' 배'; }, onInput: function (v) { P.k = v; P.mode = 'k'; reset(); } });
    var sM = api.slider({ id: 'mj-htn-mgl', label: 'Mgℓ', min: 0.005, max: 0.04, step: 0.00002, value: P.mgl, format: function (v) { return v.toFixed(5) + ' N·m'; }, onInput: function (v) { P.mgl = v; reset(); } });
    var sR = api.slider({ id: 'mj-htn-ratio', label: 'I₃/I₁', min: 0.1, max: 1.5, step: 0.001, value: +P.ratio.toFixed(3), format: function (v) { return v.toFixed(3); }, onInput: function (v) { P.ratio = v; reset(); } });
    var gB = api.group();
    api.button('다시 놓기', function () { reset(); st.playing = true; pb.setAttribute('aria-pressed', 'false'); }, { primary: true, parent: gB });
    var pb = api.button('멈춤', function () { st.playing = !st.playing; pb.setAttribute('aria-pressed', st.playing ? 'false' : 'true'); }, { toggle: true, parent: gB });
    api.button('똑바로 세우기 (θ₀ = 0.5°)', function () { sTh.set(0.5); sK.set(0); }, { parent: gB });
    api.button('정상 세차로 놓기 (느린 근)', function () { P.mode = 'slow'; reset(); }, { parent: gB });
    api.button('정상 세차로 놓기 (빠른 근)', function () { P.mode = 'fast'; reset(); }, { parent: gB });
    api.button('예제 13의 팽이로', function () {
      sM.set(0.01764); sR.set(0.296); P.ratio = 1.875e-5 / 6.34e-5;
      sW.set(300); sTh.set(20); sK.set(0);
    }, { parent: gB });
    var gS = api.group();
    var spb = [[0.05, '아주 느리게 (×0.05)'], [0.2, '느리게 (×0.2)'], [1, '실제 빠르기 (×1)']].map(function (m, i) {
      return api.button(m[1], function () { st.speed = m[0]; hist = []; spb.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); }, { toggle: true, pressed: i === 0, parent: gS });
    });
    if (api.reduced) st.playing = false;
    reset();
    draw2d();
  },
});
