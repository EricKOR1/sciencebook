/* 전자기학 8 전자기파: 프레넬 반사율 탐색기 — 입사각·두 매질의 굴절률·편광을 바꾸며 반사·투과 광선의 세기, Rs·Rp 곡선, 반사 위상, 브루스터 각·임계각, 전반사의 침투 깊이를 본다 */
Sims.register('mj-fresnel-explorer', {
  title: '프레넬 반사율 탐색기 — 입사각·굴절률·편광과 반사',
  caption: '입사각과 두 매질의 굴절률을 바꿔 보자. 왼쪽 그림의 광선 굵기는 세기에 비례하고(입사광 = 1), 오른쪽은 같은 매질 쌍의 Rs(실선)·Rp(점선)와 반사 위상이다. p 편광은 브루스터 각 θB = arctan(n₂/n₁)에서 반사가 0 이 되고, n₁ > n₂ 로 바꾸면 임계각 θc 부터 R = 1 인 전반사가 되며 반사 위상이 0° 에서 −180° 쪽으로 연속적으로 바뀐다. 이때 둘째 매질에는 침투 깊이 1/κ 의 에바네센트파가 생긴다. 계산은 이 단원의 프레넬 식 그대로이고(수직 입사에서 rp = −rs 인 부호 약속, 위상은 e^(i(k·r − ωt)) 약속에서 arg r), 흡수 없는 비자성(μr = 1) 매질을 가정했다.',
  init: function (api) {
    var st = { th: 45, n1: 1.0, n2: 1.5, pol: 'u', lam: 633 };
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 1.75 : 0.62; }, label: '경계에서의 반사·투과 광선, 입사각에 따른 반사율과 반사 위상 그래프' });
    var ctx = cv.ctx;
    var rR = api.readout('반사율 Rs, Rp');
    var rT = api.readout('투과율 Ts, Tp');
    var rS = api.readout('rs (크기, 위상)');
    var rP = api.readout('rp (크기, 위상)');
    var rA = api.readout('θB, θc');
    var rK = api.readout('침투 깊이 1/κ');

    var gp = api.group();
    var bPol = {};
    [['s', 's 편광'], ['p', 'p 편광'], ['u', '비편광']].forEach(function (q) {
      bPol[q[0]] = api.button(q[1], function () { setPol(q[0]); }, { toggle: true, pressed: q[0] === st.pol, parent: gp });
    });
    var gq = api.group();
    api.button('예제 5 조건(공기 → 유리)', function () { preset(1.0, 1.5, 45, 633); }, { parent: gq });
    api.button('유리 → 공기(n₁ = 1.50)', function () { preset(1.5, 1.0, 45, 633); }, { parent: gq });
    var sTh = api.slider({ id: 'mj-fresnel-explorer-th', label: '입사각 θI', min: 0, max: 89.9, step: 0.1, value: st.th, format: function (v) { return v.toFixed(1) + '°'; }, onInput: function (v) { st.th = v; draw(); } });
    var sN1 = api.slider({ id: 'mj-fresnel-explorer-n1', label: '매질 1 굴절률 n₁', min: 1, max: 4, step: 0.01, value: st.n1, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.n1 = v; draw(); } });
    var sN2 = api.slider({ id: 'mj-fresnel-explorer-n2', label: '매질 2 굴절률 n₂', min: 1, max: 4, step: 0.01, value: st.n2, format: function (v) { return v.toFixed(2); }, onInput: function (v) { st.n2 = v; draw(); } });
    var sL = api.slider({ id: 'mj-fresnel-explorer-lam', label: '진공 파장 λ₀', min: 400, max: 1600, step: 1, value: st.lam, format: function (v) { return v.toFixed(0) + ' nm'; }, onInput: function (v) { st.lam = v; draw(); } });

    function setPol(k) { st.pol = k; for (var q in bPol) bPol[q].setAttribute('aria-pressed', q === k ? 'true' : 'false'); draw(); }
    function preset(n1, n2, th, lam) { sN1.set(n1); sN2.set(n2); sTh.set(th); sL.set(lam); }

    // ── 복소수 ──
    function C(re, im) { return { re: re, im: im || 0 }; }
    function cadd(a, b) { return C(a.re + b.re, a.im + b.im); }
    function csub(a, b) { return C(a.re - b.re, a.im - b.im); }
    function cmulr(a, s) { return C(a.re * s, a.im * s); }
    function cdiv(a, b) { var d = b.re * b.re + b.im * b.im; return C((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); }
    function cabs2(a) { return a.re * a.re + a.im * a.im; }
    // 프레넬 계수 (원고 ⑤의 식). cosθT 는 전반사에서 +iq (감쇠하는 가지)
    function fresnel(n1, n2, thDeg) {
      var th = thDeg * Math.PI / 180, ci = Math.cos(th), s = n1 * Math.sin(th) / n2;
      var ct = (s <= 1) ? C(Math.sqrt(1 - s * s), 0) : C(0, Math.sqrt(s * s - 1));
      var a = C(n1 * ci), b = cmulr(ct, n2), c = C(n2 * ci), d = cmulr(ct, n1);
      var rs = cdiv(csub(a, b), cadd(a, b)), rp = cdiv(csub(c, d), cadd(c, d));
      var ts = cdiv(C(2 * n1 * ci), cadd(a, b)), tp = cdiv(C(2 * n1 * ci), cadd(c, d));
      var tir = s > 1, fac = tir ? 0 : (n2 * ct.re) / (n1 * ci);
      return { rs: rs, rp: rp, ts: ts, tp: tp, Rs: cabs2(rs), Rp: cabs2(rp), Ts: fac * cabs2(ts), Tp: fac * cabs2(tp), tir: tir, thT: tir ? null : Math.asin(s) * 180 / Math.PI, q: tir ? ct.im : 0 };
    }
    function phase(z) {
      if (Math.abs(z.im) < 1e-12) return z.re < 0 ? 180 : 0;
      return Math.atan2(z.im, z.re) * 180 / Math.PI;
    }

    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, narrow = w < 560;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px ' + T.fontBody;
      var n1 = st.n1, n2 = st.n2, F = fresnel(n1, n2, st.th);
      var thB = Math.atan(n2 / n1) * 180 / Math.PI;
      var thc = n1 > n2 ? Math.asin(n2 / n1) * 180 / Math.PI : null;
      var Rsel = st.pol === 's' ? F.Rs : st.pol === 'p' ? F.Rp : (F.Rs + F.Rp) / 2;
      var Tsel = st.pol === 's' ? F.Ts : st.pol === 'p' ? F.Tp : (F.Ts + F.Tp) / 2;

      var A1, A2, A3;
      if (narrow) {
        A1 = { x: 8, y: 8, w: w - 16, h: h * 0.38 };
        A2 = { x: 48, y: h * 0.38 + 28, w: w - 64, h: h * 0.22 };
        A3 = { x: 48, y: h * 0.60 + 62, w: w - 64, h: h * 0.22 };
      } else {
        A1 = { x: 8, y: 8, w: w * 0.42 - 16, h: h - 16 };
        A2 = { x: w * 0.42 + 46, y: 14, w: w * 0.58 - 62, h: h * 0.44 - 18 };
        A3 = { x: w * 0.42 + 46, y: h * 0.44 + 38, w: w * 0.58 - 62, h: h * 0.56 - 80 };
      }
      drawRays(T, A1, F, Rsel, Tsel, thc);
      drawPlot(T, A2, n1, n2, thB, thc, F, true);
      drawPlot(T, A3, n1, n2, thB, thc, F, false);

      function pf(x) { return x.toFixed(4); }
      rR.set('Rs = ' + pf(F.Rs) + ', Rp = ' + pf(F.Rp) + (st.pol === 'u' ? ', 비편광 R = ' + pf((F.Rs + F.Rp) / 2) : ''));
      rT.set('Ts = ' + pf(F.Ts) + ', Tp = ' + pf(F.Tp) + ' (R + T = ' + (Rsel + Tsel).toFixed(4) + ')');
      rS.set(Math.sqrt(F.Rs).toFixed(3) + ', ' + phase(F.rs).toFixed(1).replace('-', '−') + '°');
      rP.set(Math.sqrt(F.Rp).toFixed(3) + ', ' + phase(F.rp).toFixed(1).replace('-', '−') + '°');
      rA.set('θB = ' + thB.toFixed(1) + '°, θc = ' + (thc === null ? '없음 (n₁ ≤ n₂)' : thc.toFixed(1) + '°'));
      if (F.tir) {
        var kap = 2 * Math.PI / st.lam * Math.sqrt(n1 * n1 * Math.pow(Math.sin(st.th * Math.PI / 180), 2) - n2 * n2);
        rK.set((1 / kap).toFixed(0) + ' nm (진폭 1/e), 세기 1/e 는 ' + (0.5 / kap).toFixed(0) + ' nm');
      } else rK.set('전반사가 아님');
    }

    function drawRays(T, A, F, Rsel, Tsel, thc) {
      var cx = A.x + A.w / 2, cy = A.y + A.h / 2, L = Math.min(A.w, A.h) * 0.46;
      function shade(n) { return Math.min(0.55, 0.08 + 0.17 * (n - 1)); }
      ctx.save();
      ctx.globalAlpha = shade(st.n1); ctx.fillStyle = T.figBlue; ctx.fillRect(A.x, A.y, A.w, A.h / 2);
      ctx.globalAlpha = shade(st.n2); ctx.fillRect(A.x, cy, A.w, A.h / 2);
      ctx.restore();
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(A.x, cy); ctx.lineTo(A.x + A.w, cy); ctx.stroke();
      ctx.setLineDash([5, 4]); ctx.strokeStyle = T.figMuted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx, A.y + 6); ctx.lineTo(cx, A.y + A.h - 6); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText('매질 1  n₁ = ' + st.n1.toFixed(2), A.x + 6, A.y + 16);
      ctx.fillText('매질 2  n₂ = ' + st.n2.toFixed(2), A.x + 6, A.y + A.h - 8);
      var th = st.th * Math.PI / 180, W0 = 12;
      // 에바네센트파 (전반사)
      if (F.tir) {
        var kap = 2 * Math.PI / st.lam * Math.sqrt(st.n1 * st.n1 * Math.pow(Math.sin(th), 2) - st.n2 * st.n2);  // nm⁻¹
        var pxPerNm = L / 1200;               // 1200 nm 가 광선 길이
        var depth = Math.min(A.h / 2 - 20, 3 / kap * pxPerNm);
        var g = ctx.createLinearGradient(0, cy, 0, cy + Math.max(depth, 2));
        g.addColorStop(0, T.figAmber); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = g; ctx.fillRect(A.x + 4, cy, A.w - 8, Math.max(depth, 2)); ctx.restore();
        ctx.fillStyle = T.figAmber; ctx.textAlign = 'right';
        ctx.fillText('에바네센트파 (축척: 광선 길이 = 1200 nm)', A.x + A.w - 6, cy + Math.max(depth, 2) + 14);
      }
      function ray(x1, y1, x2, y2, wdt, col) {
        if (wdt <= 0.02) return;
        ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, wdt); ctx.lineCap = 'butt';
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        var ang = Math.atan2(y2 - y1, x2 - x1), mx = (x1 + x2) / 2, my = (y1 + y2) / 2, s = 7 + Math.max(1, wdt) * 0.6;
        ctx.fillStyle = col; ctx.beginPath();
        ctx.moveTo(mx + s * Math.cos(ang), my + s * Math.sin(ang));
        ctx.lineTo(mx + s * Math.cos(ang + 2.5), my + s * Math.sin(ang + 2.5));
        ctx.lineTo(mx + s * Math.cos(ang - 2.5), my + s * Math.sin(ang - 2.5));
        ctx.closePath(); ctx.fill();
      }
      ray(cx - L * Math.sin(th), cy - L * Math.cos(th), cx, cy, W0, T.figRed);
      ray(cx, cy, cx + L * Math.sin(th), cy - L * Math.cos(th), W0 * Rsel, T.figRed);
      if (!F.tir) { var tt = F.thT * Math.PI / 180; ray(cx, cy, cx + L * Math.sin(tt), cy + L * Math.cos(tt), W0 * Tsel, T.figRed); }
      ctx.fillStyle = T.figInk; ctx.textAlign = 'center';
      ctx.fillText('입사 (1)', cx - L * Math.sin(th) * 0.7 + 30, cy - L * Math.cos(th) * 0.7 - 14);
      ctx.fillText('반사 R = ' + Rsel.toFixed(3), cx + L * Math.sin(th) * 0.7 + 10, cy - L * Math.cos(th) * 0.7 - 12);
      if (!F.tir) ctx.fillText('투과 T = ' + Tsel.toFixed(3), cx + L * Math.sin(F.thT * Math.PI / 180) * 0.7 + 34, cy + L * Math.cos(F.thT * Math.PI / 180) * 0.7 + 4);
      else { ctx.fillStyle = T.figRed; ctx.fillText('전반사 (θI > θc)', cx + 70, cy + 34); }
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'left';
      ctx.fillText('θI = ' + st.th.toFixed(1) + '°' + (F.tir ? '' : ',  θT = ' + F.thT.toFixed(1) + '°'), A.x + 6, A.y + A.h - 26);
      ctx.fillText(st.pol === 's' ? 's 편광' : st.pol === 'p' ? 'p 편광' : '비편광', A.x + 6, A.y + 34);
    }

    function drawPlot(T, A, n1, n2, thB, thc, F, isR) {
      var y0 = isR ? 0 : -180, y1 = isR ? 1 : 180;
      function X(t) { return A.x + t / 90 * A.w; }
      function Y(v) { return A.y + A.h - (v - y0) / (y1 - y0) * A.h; }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 0.6; ctx.setLineDash([3, 4]);
      var yt = isR ? [0, 0.25, 0.5, 0.75, 1] : [-180, -90, 0, 90, 180];
      yt.forEach(function (v) { ctx.beginPath(); ctx.moveTo(A.x, Y(v)); ctx.lineTo(A.x + A.w, Y(v)); ctx.stroke(); });
      ctx.setLineDash([]);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.2; ctx.strokeRect(A.x, A.y, A.w, A.h);
      ctx.fillStyle = T.figMuted; ctx.textAlign = 'right';
      yt.forEach(function (v) { ctx.fillText(isR ? String(v) : (v + '°').replace('-', '−'), A.x - 5, Y(v) + 4); });
      ctx.textAlign = 'center';
      for (var t = 0; t <= 90; t += 15) ctx.fillText(t + '°', X(t), A.y + A.h + 14);
      ctx.fillStyle = T.figInk; ctx.textAlign = 'left';
      ctx.fillText(isR ? '반사율 R' : '반사 위상 arg r', A.x + 4, A.y - 4);
      if (!isR) { ctx.textAlign = 'right'; ctx.fillText('입사각 θI', A.x + A.w, A.y + A.h + 28); }
      // 특별한 각
      function vline(t, col, lab, dy) {
        ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(X(t), A.y); ctx.lineTo(X(t), A.y + A.h); ctx.stroke(); ctx.setLineDash([]);
        if (lab) { ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.fillText(lab, X(t), A.y + dy); }
      }
      vline(thB, T.figGreen, isR ? 'θB' : null, A.h * 0.5);
      if (thc !== null) vline(thc, T.figAmber, isR ? 'θc' : null, A.h * 0.5 + 14);
      // 곡선
      var N = 450, ps = [], pp = [];
      for (var i = 0; i <= N; i++) {
        var th = i / N * 89.95, G = fresnel(n1, n2, th);
        ps.push([th, isR ? G.Rs : phase(G.rs)]); pp.push([th, isR ? G.Rp : phase(G.rp)]);
      }
      function curve(P, col, dash, wid) {
        ctx.strokeStyle = col; ctx.lineWidth = wid; ctx.setLineDash(dash);
        ctx.beginPath();
        for (var j = 0; j < P.length; j++) {
          var jump = j > 0 && Math.abs(P[j][1] - P[j - 1][1]) > (isR ? 2 : 90);
          if (j === 0 || jump) ctx.moveTo(X(P[j][0]), Y(P[j][1])); else ctx.lineTo(X(P[j][0]), Y(P[j][1]));
        }
        ctx.stroke(); ctx.setLineDash([]);
      }
      var ws = st.pol === 'p' ? 1.4 : 2.4, wp = st.pol === 's' ? 1.4 : 2.4;
      curve(ps, T.figRed, [], ws);
      curve(pp, T.figBlue, [7, 4], wp);
      if (isR && st.pol === 'u') {
        var pu = ps.map(function (q, j) { return [q[0], (q[1] + pp[j][1]) / 2]; });
        curve(pu, T.figViolet, [2, 3], 1.8);
      }
      // 현재 점
      var vs = isR ? F.Rs : phase(F.rs), vp = isR ? F.Rp : phase(F.rp);
      function dot(v, col) { ctx.fillStyle = col; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X(st.th), Y(v), 5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); }
      dot(vs, T.figRed); dot(vp, T.figBlue);
      if (isR && st.pol === 'u') dot((F.Rs + F.Rp) / 2, T.figViolet);
      // 범례
      ctx.textAlign = 'left'; ctx.font = '12px ' + T.fontBody;
      var lx = A.x + 10, ly = isR ? A.y + 16 : A.y + A.h - 22;
      if (isR) {
        ctx.fillStyle = T.figRed; ctx.fillText('— Rs (s 편광)', lx, ly);
        ctx.fillStyle = T.figBlue; ctx.fillText('- - Rp (p 편광)', lx, ly + 15);
        if (st.pol === 'u') { ctx.fillStyle = T.figViolet; ctx.fillText('··· 비편광 평균', lx, ly + 30); }
      } else {
        ctx.fillStyle = T.figRed; ctx.fillText('— arg rs', lx, ly);
        ctx.fillStyle = T.figBlue; ctx.fillText('- - arg rp', lx + 70, ly);
      }
    }

    api.onResize(draw);
    draw();
  },
});
