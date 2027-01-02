/* 분석화학 7 ⑥ 체르니–터너 단색화 장치 탐색기: 회절발 식, 역선 분산, 띠너비 = w·D⁻¹, 좁은 흡수 띠의 겉보기 흡광도 */
Sims.register('mj-monochromator-explorer', {
  title: '회절발 단색화 장치 탐색기 — 중심 파장, 띠너비, 빛의 양',
  caption: '홈 밀도·회절발 각도(입사각 θ)·초점 거리·슬릿 너비를 바꾸어 보자. 출구 슬릿을 지나는 중심 파장은 nλ = d(sin θ + sin φ), 띠너비는 w·D⁻¹(D⁻¹ = d cos φ/(nF))로 계산한다. ' +
    '처음 값은 예제 6(1200 /mm, θ = 10.0°, F = 0.300 m, w = 0.50 mm → 500 nm, φ = 25.2°, 2.51 nm/mm, 1.26 nm)이다. 슬릿을 넓히면 빛은 w²에 비례해 많아지지만 띠너비가 넓어져, 반치폭 2 nm인 좁은 흡수 띠의 봉우리가 낮게(겉보기 흡광도) 보인다. ' +
    '입사광과 회절광 사이의 각(φ − θ = 15.24°)은 장치에 고정되어 있다고 보고, 두 슬릿의 너비는 같다고 가정했다(띠 모양은 삼각형).',
  init: function (api) {
    var DEV = 15.2363 * Math.PI / 180;           // φ − θ (고정)
    var BANDW = 2.0, BANDA = 1.0;                 // 시료의 좁은 흡수 띠: 반치폭 2 nm, 봉우리 흡광도 1.0
    var st = { G: 1200, th: 10, F: 0.300, w: 0.50, orders: false };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.95 : 0.84; }, label: '체르니–터너 광로, 출구 슬릿 평면, 겉보기 흡수 띠' });
    var ctx = cv.ctx;
    api.slider({ id: 'mj-monochromator-explorer-g', label: '홈 밀도', min: 300, max: 2400, step: 50, value: st.G, format: function (v) { return v + ' /mm'; }, onInput: function (v) { st.G = v; draw(); } });
    api.slider({ id: 'mj-monochromator-explorer-th', label: '회절발 각도(입사각 θ)', min: 0, max: 40, step: 0.1, value: st.th, format: function (v) { return v.toFixed(1) + '°'; }, onInput: function (v) { st.th = v; draw(); } });
    api.slider({ id: 'mj-monochromator-explorer-f', label: '초점 거리 F', min: 0.1, max: 0.5, step: 0.01, value: st.F, format: function (v) { return v.toFixed(2) + ' m'; }, onInput: function (v) { st.F = v; draw(); } });
    api.slider({ id: 'mj-monochromator-explorer-w', label: '슬릿 너비 w', min: Math.log10(0.01), max: Math.log10(2), step: 0.005, value: Math.log10(st.w),
      format: function (v) { var x = Math.pow(10, v); return (x < 0.1 ? x.toFixed(3) : x.toFixed(2)) + ' mm'; }, onInput: function (v) { st.w = Math.pow(10, v); draw(); } });
    var bo = api.button('고차 빛(2차·3차) 보기', function () { st.orders = !st.orders; bo.setAttribute('aria-pressed', st.orders ? 'true' : 'false'); draw(); }, { toggle: true, pressed: false });
    var rL = api.readout('중심 파장(1차) '), rP = api.readout('회절각 φ '), rD = api.readout('역선 분산 D⁻¹ '), rB = api.readout('띠너비 '),
      rI = api.readout('상대 빛 세기 '), rA = api.readout('겉보기 봉우리 흡광도 '), rO = api.readout('같은 각도의 고차 빛 ');

    function calc() {
      var d = 1e6 / st.G, th = st.th * Math.PI / 180, ph = th + DEV;
      var lam = d * (Math.sin(th) + Math.sin(ph));
      var Dinv = d * Math.cos(ph) / (st.F * 1000);
      return { d: d, th: th, ph: ph, lam: lam, Dinv: Dinv, bw: st.w * Dinv };
    }
    function tri(x, fw) { var a = Math.abs(x) / fw; return a < 1 ? 1 - a : 0; }
    function trueA(dl) { var s = BANDW / 2.3548; return BANDA * Math.exp(-dl * dl / (2 * s * s)); }
    function appA(off, bw) {   // 출구 띠(삼각형, 반치폭 bw)로 잰 겉보기 흡광도, off = 설정 파장 − 흡수 띠 중심
      var n = 400, sw = 0, st2 = 0;
      for (var i = 0; i <= n; i++) { var x = -bw + 2 * bw * i / n, g = tri(x, bw); sw += g; st2 += g * Math.pow(10, -trueA(off + x)); }
      return -Math.log10(st2 / sw);
    }
    function wlColor(nm, T) {
      if (nm < 380 || nm > 780) return T.figMuted;
      var h = Math.max(0, Math.min(1, (650 - nm) / 250)) * 270;
      return 'hsl(' + h.toFixed(0) + ',85%,' + (T.dark ? '62%' : '45%') + ')';
    }
    function txt(s, x, y, col, al, sz, bold) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = (bold ? '600 ' : '') + (sz || 12) + 'px ' + api.tokens().fontBody; ctx.fillText(s, x, y); }
    function line(x1, y1, x2, y2, col, lw, dash) { ctx.strokeStyle = col; ctx.lineWidth = lw || 1; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }

    function drawLayout(T, r, c) {
      // 회절발은 아래 가운데, 두 거울은 위, 슬릿은 양옆 (모식도, 비율 무시)
      var Gx = r.x + r.w * 0.5, Gy = r.y + r.h - 26, L = Math.min(r.h - 60, r.w * 0.55);
      var K = DEV / 2, alpha = c.th + K;
      function up(a, len) { return [Math.sin(a) * len, -Math.cos(a) * len]; }
      var uc = up(K, L), uf = up(-K, L);
      var Cx = Gx + uc[0], Cy = Gy + uc[1], Fx = Gx + uf[0], Fy = Gy + uf[1];
      var Sx = r.x + 16, Sy = Gy - L * 0.42, Ex = r.x + r.w - 16, Ey = Sy;
      ctx.fillStyle = T.figSoftAmber; ctx.globalAlpha = 0.9;
      ctx.beginPath(); ctx.moveTo(Sx, Sy); ctx.lineTo(Cx - 10, Cy); ctx.lineTo(Cx + 10, Cy); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(Cx - 10, Cy); ctx.lineTo(Cx + 10, Cy); ctx.lineTo(Gx + 10, Gy); ctx.lineTo(Gx - 10, Gy); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      line(Sx, Sy, Cx, Cy, T.figAmber, 1.5); line(Cx, Cy, Gx, Gy, T.figAmber, 1.5);
      // 파장별 회절광: 중심 ± 띠너비의 몇 배
      var span = 30;
      [-2, -1, 0, 1, 2].forEach(function (j) {
        var lam = c.lam + j * span, s = lam / c.d - Math.sin(c.th);
        if (Math.abs(s) >= 1) return;
        var ph = Math.asin(s), dphi = ph - c.ph;
        var u = up(alpha - ph, L * Math.cos(dphi));
        var Hx = Gx + u[0], Hy = Gy + u[1];
        var off = Math.tan(dphi) * 160;   // 출구면에서의 퍼짐(모식)
        var ex = Ex - 6, ey = Ey + off * 1.0;
        var col = wlColor(lam, T);
        line(Gx, Gy, Hx, Hy, col, j === 0 ? 2.2 : 1.3); line(Hx, Hy, ex, ey, col, j === 0 ? 2.2 : 1.3);
      });
      // 거울
      function mirror(x, y, ang) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-22, 4); ctx.quadraticCurveTo(0, -6, 22, 4); ctx.stroke(); ctx.restore(); }
      mirror(Cx, Cy - 2, 0); mirror(Fx, Fy - 2, 0);
      // 회절발
      ctx.save(); ctx.translate(Gx, Gy); ctx.rotate(alpha);
      ctx.fillStyle = T.figPanel; ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.fillRect(-30, 0, 60, 8); ctx.strokeRect(-30, 0, 60, 8);
      ctx.beginPath(); for (var i = 0; i <= 10; i++) { ctx.lineTo(-30 + 6 * i, i % 2 ? -3 : 0); } ctx.stroke();
      line(0, 0, 0, -L * 0.62, T.figInk, 1, [5, 4]);
      ctx.restore();
      // 슬릿
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 4;
      [[Sx, Sy], [Ex, Ey]].forEach(function (p) { ctx.beginPath(); ctx.moveTo(p[0], p[1] - 30); ctx.lineTo(p[0], p[1] - 4); ctx.moveTo(p[0], p[1] + 4); ctx.lineTo(p[0], p[1] + 30); ctx.stroke(); });
      txt('입구 슬릿', Sx, Sy + 46, T.figMuted, 'left', 11);
      txt('출구 슬릿', Ex, Ey + 46, T.figMuted, 'right', 11);
      txt('시준 거울', Cx + 26, Cy + 4, T.figMuted, 'left', 11);
      txt('초점 거울', Fx - 26, Fy + 4, T.figMuted, 'right', 11);
      txt('회절발 θ = ' + st.th.toFixed(1) + '°', Gx + 38, Gy + 4, T.figInk, 'left', 11);
      txt('위에서 본 광로(모식도, 빛줄기는 ±30 nm 간격)', r.x + 4, r.y + 12, T.figMuted, 'left', 11);
    }
    function drawStrip(T, r, c) {
      // 출구 슬릿 평면: 위치 y(mm) = (λ − λc)/D⁻¹
      var half = 12;   // ±12 mm
      var x0 = r.x + 10, x1 = r.x + r.w - 10, ym = r.y + r.h * 0.42;
      var sx = function (mm) { return x0 + (mm + half) / (2 * half) * (x1 - x0); };
      txt('출구 슬릿 평면(확대): 1 mm에 ' + c.Dinv.toFixed(2) + ' nm', r.x + 4, r.y + 12, T.figMuted, 'left', 11);
      for (var i = 0; i < 240; i++) {
        var mm = -half + 2 * half * i / 240, lam = c.lam + mm * c.Dinv;
        ctx.fillStyle = wlColor(lam, T); ctx.fillRect(sx(mm), ym - 12, (x1 - x0) / 240 + 0.6, 24);
      }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(x0, ym - 12, x1 - x0, 24);
      // 슬릿 날
      var wl = sx(-st.w / 2), wr = sx(st.w / 2);
      ctx.fillStyle = T.figInk; ctx.globalAlpha = 0.55;
      ctx.fillRect(x0, ym - 18, Math.max(0, wl - x0), 36); ctx.fillRect(wr, ym - 18, Math.max(0, x1 - wr), 36); ctx.globalAlpha = 1;
      for (var t = -10; t <= 10; t += 5) {
        line(sx(t), ym + 18, sx(t), ym + 23, T.figMuted, 1);
        txt((c.lam + t * c.Dinv).toFixed(0), sx(t), ym + 36, T.figMuted, 'center', 11);
      }
      txt('nm', x1, ym + 50, T.figMuted, 'right', 11);
      txt('통과: ' + c.lam.toFixed(1) + ' ± ' + (c.bw / 2).toFixed(2) + ' nm(반치폭 기준)', r.x + r.w / 2, ym - 26, T.figInk, 'center', 12, true);
      if (st.orders) txt('같은 자리에 2차 ' + (c.lam / 2).toFixed(1) + ' nm, 3차 ' + (c.lam / 3).toFixed(1) + ' nm도 겹친다', r.x + r.w / 2, ym + 58, T.figRed, 'center', 11);
    }
    function drawGraph(T, r, c) {
      var L = r.x + 66, R = r.x + r.w - 12, Tp = r.y + 50, B = r.y + r.h - 36;
      var span = Math.max(3 * c.bw, 6);
      var sx = function (x) { return L + (x + span) / (2 * span) * (R - L); };
      var sy = function (a) { return B - a / 1.15 * (B - Tp); };
      ctx.strokeStyle = T.rule; ctx.lineWidth = 1;
      [0, 0.25, 0.5, 0.75, 1.0].forEach(function (a) { line(L, sy(a), R, sy(a), T.figLine, 0.6); txt(a.toFixed(2), L - 6, sy(a) + 4, T.figMuted, 'right', 11); });
      var tk = span > 15 ? 10 : span > 7 ? 5 : span > 3 ? 2 : 1;
      for (var x = -Math.floor(span / tk) * tk; x < span - 1e-9; x += tk) txt((c.lam + x).toFixed(span > 7 ? 0 : 1), sx(x), B + 15, T.figMuted, 'center', 11);
      txt('파장 (nm)', (L + R) / 2, B + 30, T.figInk, 'center', 12);
      ctx.save(); ctx.translate(r.x + 10, (Tp + B) / 2); ctx.rotate(-Math.PI / 2); txt('흡광도', 0, 0, T.figInk, 'center', 12); ctx.restore();
      // 출구 띠(삼각형, 높이 1 = 상대값)
      ctx.beginPath(); ctx.moveTo(sx(-c.bw), sy(0)); ctx.lineTo(sx(0), sy(1)); ctx.lineTo(sx(c.bw), sy(0)); ctx.closePath();
      ctx.fillStyle = T.figSoftAmber; ctx.fill(); ctx.strokeStyle = T.figAmber; ctx.lineWidth = 1.2; ctx.stroke();
      // 참 흡수 띠와 겉보기 흡수 띠
      var n = 160, i, xx;
      ctx.beginPath(); for (i = 0; i <= n; i++) { xx = -span + 2 * span * i / n; ctx.lineTo(sx(xx), sy(trueA(xx))); }
      ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); for (i = 0; i <= n; i++) { xx = -span + 2 * span * i / n; ctx.lineTo(sx(xx), sy(appA(xx, c.bw))); }
      ctx.strokeStyle = T.figAccent; ctx.lineWidth = 2.4; ctx.stroke();
      txt('점선: 시료의 참 흡수 띠(반치폭 2 nm, 봉우리 1.00)', r.x + 8, Tp - 38, T.figMuted, 'left', 11);
      txt('실선: 이 띠너비로 훑어 잰 겉보기 스펙트럼', r.x + 8, Tp - 24, T.figAccent, 'left', 11);
      txt('색 삼각형: 출구 띠(반치폭 ' + c.bw.toFixed(2) + ' nm, 높이는 상대값)', r.x + 8, Tp - 10, T.figAmber, 'left', 11);
    }
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, c = calc();
      ctx.clearRect(0, 0, w, h);
      var narrow = w < 560, P;
      if (narrow) P = { lay: { x: 0, y: 0, w: w, h: h * 0.33 }, strip: { x: 0, y: h * 0.34, w: w, h: h * 0.2 }, gr: { x: 0, y: h * 0.56, w: w, h: h * 0.44 } };
      else P = { lay: { x: 0, y: 0, w: w * 0.48, h: h * 0.5 }, strip: { x: w * 0.5, y: 0, w: w * 0.5, h: h * 0.5 }, gr: { x: 0, y: h * 0.52, w: w, h: h * 0.48 } };
      drawLayout(T, P.lay, c); drawStrip(T, P.strip, c); drawGraph(T, P.gr, c);
      var pk = appA(0, c.bw);
      rL.set(c.lam.toFixed(1) + ' nm'); rP.set((c.ph * 180 / Math.PI).toFixed(1) + '°'); rD.set(c.Dinv.toFixed(2) + ' nm/mm');
      rB.set(c.bw.toFixed(2) + ' nm'); rI.set((st.w * st.w).toFixed(3) + ' (w = 1 mm일 때 1)'); rA.set(pk.toFixed(3) + ' (참값 1.000)');
      rO.set(st.orders ? (c.lam / 2).toFixed(1) + ' nm(2차), ' + (c.lam / 3).toFixed(1) + ' nm(3차)' : '버튼으로 보기');
    }
    api.onResize(draw);
    draw();
  },
});
