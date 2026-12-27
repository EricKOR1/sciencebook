/* 지구물리학 6 ⑨·⑩: 레일리 수의 문턱과 열 경계층 어림 */
Sims.register('mj-rayleigh-convection', {
  title: '레일리 수와 대류 — 언제 흐르고, 얼마나 얇아지나',
  caption: '점도를 올리거나 층을 얇게 하면 레일리 수가 줄고, 임계값 1000 아래로 내려가면 흐름이 꺼져 온도가 곧은 직선이 된다. 층의 두께만 바꾸어 보라. 레일리 수가 임계값보다 훨씬 큰 동안에는 경계층의 두께(km)가 그대로다. ' +
    '밀도 4500 kg/m³, α = 3×10⁻⁵ K⁻¹, κ = 10⁻⁶ m²/s, g = 9.8 m/s² 로 고정하고, 판이 가는 거리는 층의 두께와 같다고 두었다. 온도 차는 단열 기울기의 몫을 뺀 값이다. 흐름의 무늬와 화살표의 빠르기는 모식이고, 경계층의 두께만 층에 대한 실제 비율로 그렸다. 점도가 어디서나 같다고 본 어림이라 숫자는 자릿수만 믿을 만하고, 레일리 수가 8000 아래이면 두 경계층이 맞닿아 어림이 맞지 않는다.',
  init: function (api) {
    var ID = 'mj-rayleigh-convection', RHO = 4500, AL = 3e-5, KA = 1e-6, G = 9.8, RC = 1000, YR = 3.156e7, ph = 0;
    var st = { dT: 2500, n: 200, e: 22 };
    function dkm(n) { return 10 * Math.pow(290, n / 200); }
    function calc(dT, d, eta) { var D = d * 1e3, o = { Ra: RHO * G * AL * dT * D * D * D / (KA * eta) }; o.on = o.Ra > RC; o.r = Math.pow(RC / o.Ra, 1 / 3); o.del = o.r * d; o.Nu = o.on ? Math.max(1, 0.5 / o.r) : 1; o.v = o.on ? 5.4 * KA * D / Math.pow(o.del * 1e3, 2) * YR * 100 : 0; return o; }
    var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    function sup(n) { return String(n).split('').map(function (c) { return SUP[c]; }).join(''); }
    function sci(x) { var e = Math.floor(Math.log(x) / Math.LN10 + 1e-9), m = x / Math.pow(10, e); if (m >= 9.95) { m = 1; e++; } return m.toFixed(1) + '×10' + sup(e); }
    function sig(x) { return x >= 100 ? x.toFixed(0) : x >= 1 ? x.toFixed(1) : x >= 0.01 ? x.toFixed(2) : sci(x); }
    function raT(x) { return x >= 0.01 && x < 1e4 ? sig(x) : sci(x); }
    var cv = api.canvas({ aspect: function (w) { return w < 560 ? 2.45 : 0.82; }, label: '위 왼쪽은 아래가 뜨겁고 위가 차가운 층의 단면, 위 오른쪽은 깊이에 따른 수평 평균 온도, 아래는 레일리 수에 대한 누셀트 수와 경계층 두께 비의 로그 그래프이다.' }), ctx = cv.ctx;
    var rS = api.readout('상태 '), rR = api.readout('레일리 수 Ra '), rD = api.readout('경계층 두께 δ '), rN = api.readout('누셀트 수 Nu '), rV = api.readout('속도 v ');
    var s1 = api.slider({ id: ID + '-dt', label: '온도 차 ΔT', min: 500, max: 4000, step: 50, value: st.dT, format: function (v) { return v + ' K'; }, onInput: function (v) { st.dT = v; draw(); } });
    var s2 = api.slider({ id: ID + '-d', label: '층의 두께 d', min: 0, max: 200, step: 1, value: st.n, format: function (v) { var d = dkm(v); return (d < 100 ? d.toFixed(1).replace('.0', '') : d.toFixed(0)) + ' km'; }, onInput: function (v) { st.n = v; draw(); } });
    var s3 = api.slider({ id: ID + '-eta', label: '점도 η', min: 19, max: 25, step: 0.1, value: st.e, format: function (v) { return sci(Math.pow(10, v)) + ' Pa·s'; }, onInput: function (v) { st.e = v; draw(); } });
    var g = api.group();
    function pre(a, b, c) { s1.set(a); s2.set(b); s3.set(c); }
    api.button('맨틀 전체', function () { pre(2500, 200, 22); }, { parent: g, primary: true });
    api.button('10 km 층', function () { pre(2500, 0, 22); }, { parent: g });
    function draw() {
      var T = api.tokens(), w = cv.w, h = cv.h, sm = w < 560, d = dkm(st.n), o = calc(st.dT, d, Math.pow(10, st.e)), i, j;
      ctx.clearRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      function lab(s, x, y, al, col, b, sz) { ctx.font = (b ? 'bold ' : '') + (sz || 12) + 'px ' + T.fontBody; ctx.textAlign = al || 'left'; ctx.strokeStyle = T.figPaper; ctx.lineWidth = 4; ctx.strokeText(s, x, y); ctx.fillStyle = col || T.figInk; ctx.fillText(s, x, y); }
      function ln(x1, y1, x2, y2, c, lw, da) { ctx.setLineDash(da || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
      function path(P, c, lw, da) { ctx.setLineDash(da || []); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); P.forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.setLineDash([]); }
      function head(x, y, a, c, z) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x + z * Math.cos(a), y + z * Math.sin(a)); ctx.lineTo(x + z * Math.cos(a + 2.5), y + z * Math.sin(a + 2.5)); ctx.lineTo(x + z * Math.cos(a - 2.5), y + z * Math.sin(a - 2.5)); ctx.closePath(); ctx.fill(); }
      var A, P, B;
      if (sm) { A = { x: 8, y: 48, w: w - 16, h: (w - 16) * 0.62 }; P = { x: 44, y: A.y + A.h + 70, w: w - 60, h: 170 }; B = { x: 48, y: P.y + P.h + 74, w: w - 60 }; B.h = h - B.y - 44; }
      else { var tp = h * 0.52; A = { x: 8, y: 48, w: w * 0.58 - 8, h: tp - 78 }; P = { x: w * 0.58 + 48, y: 48, w: w * 0.42 - 60, h: tp - 78 }; B = { x: 56, y: tp + 34, w: w - 72, h: h - tp - 78 }; }
      var del = Math.min(o.r, 0.5), bh = del * A.h, X0 = A.x, cw = A.w / 2;
      /* ① 단면 */
      lab('층의 단면 (흐름의 무늬는 모식)', A.x, 14, 'left', null, true); lab('위: 차갑다', A.x, 34, 'left', T.figMuted);
      ctx.fillStyle = T.figPanel; ctx.fillRect(A.x, A.y, A.w, A.h);
      if (!o.on) {
        for (i = 1; i < 6; i++) { var y = A.y + A.h * i / 6; ln(A.x, y, A.x + A.w, y, T.figMuted, 1.3, [6, 4]); lab(Math.round(st.dT * i / 6) + ' K', A.x + A.w - 8, y, 'right', null, false, 11); }
        lab('흐름 없음 — 전도로만 열이 나간다', A.x + A.w * 0.42, A.y + A.h / 4, 'center', null, true, sm ? 12 : 13);
        lab('파선: 등온선(위 경계와의 온도 차)', A.x + 8, A.y + A.h - 10, 'left', T.figMuted, false, 11);
      } else {
        [[A.y, T.figSoftBlue, T.figBlue], [A.y + A.h - bh, T.figSoftRed, T.figRed]].forEach(function (b, k) {
          ctx.save(); ctx.beginPath(); ctx.rect(A.x, b[0], A.w, bh); ctx.clip(); ctx.fillStyle = b[1]; ctx.fillRect(A.x, b[0], A.w, bh);
          for (i = -A.h; i < A.w + A.h; i += 11) ln(A.x + i, b[0] + bh, A.x + i + (k ? -bh : bh), b[0], b[2], 0.7); ctx.restore();
          var yy = k ? b[0] : b[0] + bh; ln(A.x, yy, A.x + A.w, yy, b[2], 1.3);
        });
        /* 닫힌 고리: ψ = sin πX sin πY 의 등고선. 가운데가 상승, 양 끝이 하강 */
        [0.12, 0.42, 0.75].forEach(function (c, q) {
          [0, 1].forEach(function (cell) {
            var pts = [], n = 80, x, yv, s, a;
            for (i = 0; i <= n; i++) { a = i / n * 2 * Math.PI; pts.push(loop1(c, a)); }
            var S = pts.map(function (p) { return [X0 + cw * (cell ? 1 + p[0] : 1 - p[0]), A.y + A.h * p[1]]; });
            path(S, T.figMuted, 1.3);
            for (j = 0; j < 4; j++) {
              var u = ((j / 4 + ph + q * 0.09) % 1) * n, k0 = Math.floor(u), f = u - k0, p1 = S[k0], p2 = S[(k0 + 1) % n];
              head(p1[0] + f * (p2[0] - p1[0]), p1[1] + f * (p2[1] - p1[1]), Math.atan2(p2[1] - p1[1], p2[0] - p1[0]), T.figInk, 6);
            }
          });
        });
        var ym = A.y + A.h * 0.5, len = A.h * 0.17;
        [[X0 + cw, -1, T.figRed, [7, 4]], [X0 + 12, 1, T.figBlue, null], [X0 + A.w - 12, 1, T.figBlue, null]].forEach(function (q) { ln(q[0], ym - q[1] * len, q[0], ym + q[1] * len, q[2], 4, q[3]); head(q[0], ym + q[1] * (len + 3), q[1] * Math.PI / 2, q[2], 11); });
        lab('뜨거운 상승', X0 + cw, ym - len - 20, 'center', null, true); lab('차가운 하강', X0 + 22, ym, 'left', null, true, sm ? 11 : 12); lab('차가운 하강', X0 + A.w - 22, ym, 'right', null, true, sm ? 11 : 12);
        if (o.r <= 0.5) { lab('위 열 경계층 δ', X0 + cw, A.y + Math.max(bh / 2, 9), 'center', null, true, 11); lab('아래 열 경계층 δ', X0 + cw, A.y + A.h - Math.max(bh / 2, 9), 'center', null, true, 11); }
        else lab('두 경계층이 맞닿았다 — 어림이 맞지 않는 구간', X0 + cw, A.y + 12, 'center', null, true, 11);
      }
      ln(A.x, A.y, A.x + A.w, A.y, T.figBlue, 3); ln(A.x, A.y + A.h, A.x + A.w, A.y + A.h, T.figRed, 3);
      lab('아래: 뜨겁다', A.x, A.y + A.h + 14, 'left', T.figMuted); lab('층의 두께 d = ' + (d < 100 ? d.toFixed(1).replace('.0', '') : d.toFixed(0)) + ' km', A.x + A.w, A.y + A.h + 14, 'right');
      /* ② 온도 단면 */
      lab('수평으로 평균한 온도', P.x, P.y - 34, 'left', null, true); lab('세로: 깊이/d (아래로 깊다)', P.x, P.y - 14, 'left', T.figMuted);
      ctx.fillStyle = T.figPanel; ctx.fillRect(P.x, P.y, P.w, P.h);
      var px = function (u) { return P.x + u * P.w; }, py = function (u) { return P.y + u * P.h; };
      [0, 0.5, 1].forEach(function (u) { ln(P.x, py(u), P.x + P.w, py(u), T.figLine, 0.6); lab(String(u), P.x - 7, py(u), 'right', T.figMuted, false, 11); ln(px(u), P.y, px(u), P.y + P.h, T.figLine, 0.6); lab(u === 0 ? '0' : Math.round(st.dT * u) + ' K', px(u), P.y + P.h + 14, u === 1 ? 'right' : 'center', T.figMuted, false, 11); });
      lab('위 경계와의 온도 차', P.x + P.w / 2, P.y + P.h + 32, 'center');
      if (o.on) { path([[px(0), py(0)], [px(1), py(1)]], T.figMuted, 1.3, [2, 4]); path([[px(0), py(0)], [px(0.5), py(del)], [px(0.5), py(1 - del)], [px(1), py(1)]], T.figGreen, 3); lab('점선: 전도만일 때', P.x + 8, P.y + P.h - 12, 'left', T.figMuted, false, 11); }
      else { path([[px(0), py(0)], [px(1), py(1)]], T.figGreen, 3); lab('전도: 곧은 직선', P.x + 8, P.y + P.h - 12, 'left', null, false, 11); }
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(P.x, P.y, P.w, P.h);
      /* ④ 로그 그래프 */
      var bx = function (l) { return B.x + (l + 5) / 16 * B.w; }, by = function (v) { return B.y + (3 - Math.log(v) / Math.LN10) / 6 * B.h; };
      lab('레일리 수에 따른 누셀트 수와 경계층의 비', B.x, B.y - 14, 'left', null, true);
      ctx.fillStyle = T.figPanel; ctx.fillRect(B.x, B.y, B.w, B.h);
      for (i = -5; i <= 11; i += sm ? 4 : 2) { ln(bx(i), B.y, bx(i), B.y + B.h, T.figLine, 0.5); lab('10' + sup(i), bx(i), B.y + B.h + 14, 'center', T.figMuted, false, 11); }
      [1000, 100, 10, 1, 0.1, 0.01, 0.001].forEach(function (v) { ln(B.x, by(v), B.x + B.w, by(v), T.figLine, 0.5); lab(String(v), B.x - 6, by(v), 'right', T.figMuted, false, 11); });
      lab('레일리 수 (로그 눈금)', B.x + B.w / 2, B.y + B.h + 32, 'center');
      ln(bx(3), B.y, bx(3), B.y + B.h, T.figInk, 1.4, [2, 4]); lab('임계값 1000', bx(3) - 7, B.y + 12, 'right', null, false, 11);
      var nu = [], dl = []; for (i = 0; i <= 160; i++) { var l = -5 + i / 10, R0 = Math.pow(10, l), r0 = Math.pow(RC / R0, 1 / 3); nu.push([bx(l), by(R0 > RC ? Math.max(1, 0.5 / r0) : 1)]); if (l >= 3) dl.push([bx(l), by(r0)]); }
      path(nu, T.figRed, 2.6); path(dl, T.figBlue, 2.6, [8, 5]);
      lab('누셀트 수 (실선)', bx(sm ? 7.6 : 8.2), by(100), 'right', null, true, 11); lab('δ/d (파선)', bx(sm ? 7.4 : 8), by(0.008), 'right', null, true, 11);
      var lr = Math.log(o.Ra) / Math.LN10;
      function dot(y, f) { ctx.beginPath(); ctx.arc(bx(lr), y, 5.5, 0, 6.29); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.6; ctx.stroke(); }
      dot(by(o.Nu), T.figRed); if (o.on) dot(by(o.r), T.figPaper);
      ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(B.x, B.y, B.w, B.h);
      rS.set(o.on ? '대류' : '전도만 (흐름 없음)'); rR.set(raT(o.Ra)); rD.set(o.on ? sig(o.del) + ' km' : '없음'); rN.set(o.Nu.toFixed(1)); rV.set(o.on ? sig(o.v) + ' cm/년' : '0');
      if (o.on && lp) lp.play(); else if (lp) lp.pause();
    }
    /* sin πx sin πy = c 의 닫힌 곡선 위 점. x=0 이 상승(가운데), x=1 이 하강(바깥) — 각이 늘면 위로 올라 바깥으로 간다 */
    function loop1(c, a) {
      var lo = 0, hi = 0.5, i, m, cx = -Math.cos(a), cy = -Math.sin(a);
      for (i = 0; i < 30; i++) { m = (lo + hi) / 2; var x = 0.5 + m * cx * 1.4143, y = 0.5 + m * cy * 1.4143; if (x > 0 && x < 1 && y > 0 && y < 1 && Math.sin(Math.PI * x) * Math.sin(Math.PI * y) > c) lo = m; else hi = m; }
      return [0.5 + lo * cx * 1.4143, 0.5 + lo * cy * 1.4143];
    }
    var lp = null; draw();
    if (!api.reduced) { lp = api.loop(function (dt) { ph = (ph + dt * 0.05) % 1; draw(); }); if (!calc(st.dT, dkm(st.n), Math.pow(10, st.e)).on) lp.pause(); }
    api.onResize(draw);
  }
});
