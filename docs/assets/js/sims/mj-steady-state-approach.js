/* 생화학 4 효소: E + S ⇌ ES → E + P 의 시간 경과(수치 적분) — 전정류 → 정류 → 기질 고갈, 정류 상태 근사가 무너지는 조건 */
Sims.register('mj-steady-state-approach', {
  title: 'E + S ⇄ ES → E + P를 시간에 따라 풀어 보기 — 정류 상태 근사는 언제 맞을까?',
  caption: '다섯 슬라이더로 속도 상수와 처음 농도를 바꾸어 보자. 왼쪽 그래프는 로그 시간축에 [E], [ES]([E]₀로 나눔)와 [S], [P]([S]₀로 나눔)를 그린 것으로, ' +
    '[ES]가 시간 상수 τ = 1/(k₁[S]₀ + k₋₁ + k₂)로 솟는 전정류 구간, [ES]가 거의 일정한 정류 구간, 기질이 바닥나는 구간이 차례로 보인다. ' +
    '오른쪽 그래프는 [ES]/[E]₀의 수치해(보라 실선)와 정류 상태 근사 [S]/(K_M + [S])(주황 점선, 그 순간의 [S]를 넣음)를 겹친 것이다. ' +
    '[E]₀를 [S]₀ + K_M에 가깝게 올리면 두 곡선이 벌어진다. 빠른 단계와 느린 단계의 시간 척도가 10¹⁰배 넘게 차이 나는 경우도 있어, ' +
    '4차 룽게–쿠타 대신 이런 강성 방정식에 맞는 2차 로젠브록법으로 단계 크기를 조절하며 적분했다(질량 보존식으로 [E]와 [P]를 구함). ‘MM 식의 [ES] 과대’는 문제 16 해설과 같은 정의로, MM 식의 [ES] = [E]₀[S]₀/(K_M + [S]₀)를 효소에 묶인 기질까지 셈한 이차식(모리슨 식)의 정확한 [ES]와 견준 것이다. ‘수치해 [ES] 최댓값’은 그래프의 보라 실선이 오르는 가장 높은 값으로, 그 사이에도 기질이 생성물로 바뀌므로 이차식의 값보다 조금 작다. 단추로 활동 B와 문제 16의 조건을 불러올 수 있다.',
  init: function (api) {
    var st = { k1: 6, km1: 1, k2: 1, e0: -6, s0: -4 };
    var cv = api.canvas({ aspect: function (w) { return w < 640 ? 1.5 : 0.5; }, label: '효소 반응 농도의 시간 경과와 [ES]/[E]₀의 수치해와 정류 상태 근사 비교 그래프' });
    var ctx = cv.ctx;
    var rK = api.readout('K_M, K_d  '), rT = api.readout('τ  '), rR = api.readout('[E]₀/([S]₀+K_M)  '), rE = api.readout('MM 식의 [ES] 과대(이차식 대비)  '), rP = api.readout('[ES]: MM 식 / 이차식 / 수치해 최댓값  ');
    var quiet = false;
    function fC(lg) { return fmtConc(Math.pow(10, lg) * 1e6); }
    function fR(u) { return function (v) { var k = Math.pow(10, v); return fmtN(k) + ' ' + u; }; }
    var g = api.group();
    var PRE = [
      ['활동 B: [E]₀ = 1 μM', { k1: 6, km1: 1, k2: 1, e0: -6, s0: -4 }],
      ['[E]₀ = 10 μM', { k1: 6, km1: 1, k2: 1, e0: -5, s0: -4 }],
      ['[E]₀ = 50 μM', { k1: 6, km1: 1, k2: 1, e0: Math.log10(5e-5), s0: -4 }],
      ['문제 16 (가)', { k1: 6, km1: Math.log10(40), k2: 1, e0: Math.log10(2e-8), s0: -5 }],
      ['문제 16 (나)', { k1: 6, km1: Math.log10(40), k2: 1, e0: Math.log10(2e-5), s0: -5 }],
    ];
    var S = {};
    S.k1 = api.slider({ id: 'mj-steady-state-approach-k1', label: 'k₁', min: 6, max: 9, step: 0.001, value: st.k1, format: fR('M⁻¹s⁻¹'), onInput: function (v) { st.k1 = v; upd(); } });
    S.km1 = api.slider({ id: 'mj-steady-state-approach-km1', label: 'k₋₁', min: 0, max: 4, step: 0.001, value: st.km1, format: fR('s⁻¹'), onInput: function (v) { st.km1 = v; upd(); } });
    S.k2 = api.slider({ id: 'mj-steady-state-approach-k2', label: 'k₂', min: -1, max: 3, step: 0.001, value: st.k2, format: fR('s⁻¹'), onInput: function (v) { st.k2 = v; upd(); } });
    S.e0 = api.slider({ id: 'mj-steady-state-approach-e0', label: '[E]₀', min: -9, max: -4, step: 0.001, value: st.e0, format: fC, onInput: function (v) { st.e0 = v; upd(); } });
    S.s0 = api.slider({ id: 'mj-steady-state-approach-s0', label: '[S]₀', min: -6, max: -2, step: 0.001, value: st.s0, format: fC, onInput: function (v) { st.s0 = v; upd(); } });
    var pb = PRE.map(function (p, i) {
      return api.button(p[0], function () {
        quiet = true; Object.keys(p[1]).forEach(function (k) { S[k].set(p[1][k]); }); quiet = false;
        pb.forEach(function (b, j) { b.setAttribute('aria-pressed', String(i === j)); });
        draw();
      }, { toggle: true, pressed: i === 0, parent: g });
    });
    function upd() { if (quiet) return; pb.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); draw(); }

    function sup(e) { var m = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }; return String(e).split('').map(function (c) { return m[c]; }).join(''); }
    function fmtN(v) {
      var a = Math.abs(v);
      if (v === 0) return '0';
      if (a >= 1e4 || a < 0.01) { var e = Math.floor(Math.log10(a) + 1e-9), m = v / Math.pow(10, e); return (Math.abs(m - 1) < 0.005 ? '' : m.toFixed(2) + '×') + '10' + sup(e); }
      return String(+v.toPrecision(3));
    }
    function fmtConc(u) {   // u: μM
      if (u >= 1000) return +(u / 1000).toPrecision(3) + ' mM';
      if (u >= 1) return +u.toPrecision(3) + ' μM';
      return +(u * 1000).toPrecision(3) + ' nM';
    }
    function fmtT(t) {
      if (t < 1e-3) return +(t * 1e6).toPrecision(3) + ' μs';
      if (t < 1) return +(t * 1e3).toPrecision(3) + ' ms';
      if (t < 1e4) return +t.toPrecision(3) + ' s';
      return fmtN(t) + ' s';
    }

    // 2차 로젠브록(ROS2, γ = 1 + 1/√2): y = [c(=[ES]), s(=[S])], 농도 μM, k1 μM⁻¹s⁻¹
    function solve(k1, km1, k2, E0, S0) {
      var gm = 1 + 1 / Math.sqrt(2), kk = km1 + k2;
      var tau = 1 / (k1 * S0 + km1 + k2);
      function f(c, s) { var e = E0 - c, a = k1 * e * s; return [a - kk * c, -a + km1 * c]; }
      var t = 0, c = 0, s = S0, h = tau * 1e-3, out = [[0, 0, S0]], n = 0;
      var cm = Math.min(E0, S0);
      while (n < 20000) {
        n++;
        var e = E0 - c;
        var J11 = -k1 * s - kk, J12 = k1 * e, J21 = k1 * s + km1, J22 = -k1 * e;
        var a11 = 1 - gm * h * J11, a12 = -gm * h * J12, a21 = -gm * h * J21, a22 = 1 - gm * h * J22, det = a11 * a22 - a12 * a21;
        var F = f(c, s);
        var q1 = (F[0] * a22 - a12 * F[1]) / det, q2 = (a11 * F[1] - a21 * F[0]) / det;
        var F2 = f(c + h * q1, s + h * q2), r1 = F2[0] - 2 * q1, r2 = F2[1] - 2 * q2;
        var p1 = (r1 * a22 - a12 * r2) / det, p2 = (a11 * r2 - a21 * r1) / det;
        var dc = h * (1.5 * q1 + 0.5 * p1), ds = h * (1.5 * q2 + 0.5 * p2);
        var d = Math.max(Math.abs(dc) / cm, Math.abs(ds) / S0);
        if (d > 0.01 && h > tau * 1e-6) { h *= 0.5; continue; }
        t += h; c = Math.min(Math.max(c + dc, 0), cm); s = Math.min(Math.max(s + ds, 0), S0);
        out.push([t, c, s]);
        h *= Math.min(2, Math.max(0.5, 0.9 * 0.004 / Math.max(d, 1e-12)));
        if (S0 - s - c > 0.999 * S0 && t > 50 * tau) break;
        if (t > 1e10) break;
      }
      return { pts: out, tau: tau };
    }

    var T0;
    function frame(T, r, xr, yr, o) {
      var L = r.x + 50, R = r.x + r.w - 12, Tp = r.y + 26, B = r.y + r.h - 40;
      var lx0 = Math.log10(xr[0]), lx1 = Math.log10(xr[1]);
      var sx = function (x) { return L + (Math.log10(x) - lx0) / (lx1 - lx0) * (R - L); };
      var sy = function (y) { return B - (y - yr[0]) / (yr[1] - yr[0]) * (B - Tp); };
      ctx.fillStyle = T.figPanel; ctx.fillRect(L, Tp, R - L, B - Tp);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(L, Tp, R - L, B - Tp);
      ctx.font = '11px ' + T.fontMono;
      var span = lx1 - lx0, every = span > 12 ? 3 : span > 7 ? 2 : 1;
      for (var p = Math.ceil(lx0); p <= Math.floor(lx1); p++) {
        if ((p - Math.ceil(lx0)) % every) continue;
        var X = sx(Math.pow(10, p));
        grid(X, Tp, X, B);
        ctx.fillStyle = T.figMuted; ctx.textAlign = 'center'; ctx.fillText(p === 0 ? '1' : '10' + sup(p), X, B + 14);
      }
      o.yt.forEach(function (q) { ctx.textAlign = 'right'; ctx.fillStyle = T.figMuted; ctx.fillText(q[1], L - 5, sy(q[0]) + 4); grid(L, sy(q[0]), R, sy(q[0])); });
      function grid(x1, y1, x2, y2) { ctx.save(); ctx.strokeStyle = T.figLine; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); }
      ctx.fillStyle = T.figInk; ctx.font = '12px ' + T.fontBody; ctx.textAlign = 'center';
      ctx.fillText(o.xlab, (L + R) / 2, B + 32);
      ctx.save(); ctx.translate(r.x + 12, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(o.ylab, 0, 0); ctx.restore();
      ctx.font = '600 12px ' + T.fontBody; ctx.textAlign = 'left'; ctx.fillText(o.title, L, r.y + 15);
      return { sx: sx, sy: sy, L: L, R: R, Tp: Tp, B: B };
    }
    function plot(f, pts, col, w, dash) {
      ctx.save(); ctx.beginPath(); ctx.rect(f.L, f.Tp, f.R - f.L, f.B - f.Tp); ctx.clip();
      ctx.beginPath(); var first = true;
      pts.forEach(function (q) { if (!(q[0] > 0)) return; var X = f.sx(q[0]), Y = f.sy(q[1]); if (first) { ctx.moveTo(X, Y); first = false; } else ctx.lineTo(X, Y); });
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.stroke(); ctx.restore();
    }
    function txt(s, x, y, col, al, bold) { ctx.font = (bold ? '600 ' : '') + '11px ' + T0.fontBody; ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.fillText(s, x, y); }
    function vline(f, x, col, lab) {
      if (x < Math.pow(10, -20)) return;
      var X = f.sx(x); if (X < f.L || X > f.R) return;
      ctx.save(); ctx.strokeStyle = col; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(X, f.Tp); ctx.lineTo(X, f.B); ctx.stroke(); ctx.restore();
      if (lab) txt(lab, X + 3, f.Tp + 12, col);
    }

    function draw() {
      var T = T0 = api.tokens(), w = cv.w, h = cv.h, stk = w < 640;
      ctx.clearRect(0, 0, w, h);
      var k1 = Math.pow(10, st.k1) * 1e-6, km1 = Math.pow(10, st.km1), k2 = Math.pow(10, st.k2);
      var E0 = Math.pow(10, st.e0) * 1e6, S0 = Math.pow(10, st.s0) * 1e6;   // μM
      var KM = (km1 + k2) / k1, Kd = km1 / k1, ratio = E0 / (S0 + KM);
      var sol = solve(k1, km1, k2, E0, S0), P = sol.pts, tau = sol.tau;
      var tEnd = P[P.length - 1][0];
      var t0 = Math.pow(10, Math.floor(Math.log10(tau * 0.01))), t1 = Math.pow(10, Math.ceil(Math.log10(tEnd)));
      var r1 = stk ? { x: 0, y: 0, w: w, h: h / 2 } : { x: 0, y: 0, w: w / 2, h: h };
      var r2 = stk ? { x: 0, y: h / 2, w: w, h: h / 2 } : { x: w / 2, y: 0, w: w / 2, h: h };
      var yt = [[0, '0'], [0.25, '0.25'], [0.5, '0.5'], [0.75, '0.75'], [1, '1']];
      var f = frame(T, r1, [t0, t1], [0, 1.08], { title: '농도의 시간 경과', xlab: '시간 t (s, 로그 눈금)', ylab: '[E]·[ES] ÷ [E]₀,  [S]·[P] ÷ [S]₀', yt: yt });
      var Ee = [], ES = [], Ss = [], Pp = [], peak = 0;
      P.forEach(function (q) {
        Ee.push([q[0], (E0 - q[1]) / E0]); ES.push([q[0], q[1] / E0]); Ss.push([q[0], q[2] / S0]); Pp.push([q[0], (S0 - q[2] - q[1]) / S0]);
        if (q[1] > peak) peak = q[1];
      });
      plot(f, Ee, T.figBlue, 2.2); plot(f, ES, T.figViolet, 2.6); plot(f, Ss, T.figGreen, 2.2, [6, 3]); plot(f, Pp, T.figAmber, 2.2, [6, 3]);
      vline(f, tau, T.figMuted, 'τ');
      var lx = f.R, ly = r1.y + 15;
      [['[P]', T.figAmber], ['[S]', T.figGreen], ['[ES]', T.figViolet], ['[E]', T.figBlue]].forEach(function (q) {
        txt(q[0], lx, ly, q[1], 'right', true); lx -= ctx.measureText(q[0]).width + 10;
      });
      // ② [ES]/[E]₀ 수치해와 근사
      var g2 = frame(T, r2, [t0, t1], [0, 1.08], { title: '[ES]/[E]₀: 수치해와 정류 상태 근사', xlab: '시간 t (s, 로그 눈금)', ylab: '[ES] / [E]₀', yt: yt });
      var AP = P.map(function (q) { return [q[0], q[2] / (KM + q[2])]; });
      plot(g2, AP, T.figAmber, 2.2, [6, 4]); plot(g2, ES, T.figViolet, 2.6);
      vline(g2, tau, T.figMuted, 'τ');
      txt('실선: 수치해', g2.L + 6, g2.B - 30, T.figViolet, 'left', true);
      txt('점선: [S]/(K_M + [S])', g2.L + 6, g2.B - 15, T.figAmber, 'left', true);
      if (ratio > 0.1) {
        ctx.font = '600 12px ' + T.fontBody; ctx.fillStyle = T.figRed; ctx.textAlign = 'right';
        ctx.fillText('⚠ [E]₀가 [S]₀ + K_M에 견줄 만큼 커서', g2.R - 6, g2.Tp + 16);
        ctx.fillText('정류 상태 근사(MM 식)가 맞지 않는다', g2.R - 6, g2.Tp + 31);
      }
      var esMM = E0 * S0 / (KM + S0), bq = E0 + S0 + KM,
        esQ = 2 * E0 * S0 / (bq + Math.sqrt(Math.max(bq * bq - 4 * E0 * S0, 0))),   // 이차식의 작은 근(상쇄 오차를 피한 꼴)
        err = (esMM - esQ) / esQ;
      rK.set(fmtConc(KM) + ', ' + fmtConc(Kd));
      rT.set(fmtT(tau));
      rR.set(fmtN(ratio) + (ratio > 0.1 ? ' (근사 붕괴)' : ratio > 0.01 ? ' (주의)' : ' (근사 성립)'));
      rE.set((err >= 0 ? '+' : '') + (Math.abs(err) < 0.001 ? (100 * err).toFixed(2) : (100 * err).toPrecision(2)) + ' %');
      rP.set(fmtConc(esMM) + ' / ' + fmtConc(esQ) + ' / ' + fmtConc(peak));
    }
    api.onResize(draw);
    api.onTheme(draw);
    draw();
  },
});
