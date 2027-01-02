/* 구조지질학 1: 지질 부호(압축 양)의 모어 원 — 면의 법선 각 θ, 엇갈림의 감각. σn = c + r cos2θ, τ = r sin2θ */
Sims.register('mj-geo-mohr-sense', {
  title: '면을 돌리면 응력과 엇갈림의 감각이 어떻게 바뀔까 — 지질 부호의 모어 원',
  caption: '법선 각 θ 를 움직여 면을 돌려 보자. 왼쪽 칸은 실제 공간, 오른쪽 칸은 모어 원이다. 겹줄 호로 짝지은 두 각을 견주면 면을 돌린 쪽과 점이 도는 쪽이 같고 각은 두 배임을 볼 수 있다. 점이 원의 위쪽 반에 있으면(τ > 0) 왼쪽 어긋남, 아래쪽 반에 있으면(τ < 0) 오른쪽 어긋남이다. 압축을 양으로 하며, σ₂ 축에 나란한 면만 다룬다. 반쪽 화살표의 길이는 |τ| 에 비례하고, 실제로 미끄러지는지는 따지지 않는다.',
  init: function (api) {
    var st = { s1: 100, s3: 40, th: 30, vert: false }, busy = false;
    var cv = api.canvas({ aspect: function (w) { return w < 620 ? 1.95 : 0.5; }, label: '면에 걸리는 응력과 모어 원' });
    var ctx = cv.ctx, T;
    var rA = api.readout('θ, β, 2θ '), rS = api.readout('σₙ, τ '), rG = api.readout('감각 ');
    function fm(v, d) { var s = Math.abs(v).toFixed(d == null ? 1 : d); return (v < 0 && +s !== 0 ? '−' : '') + s; }
    function sg(v, d) { var s = fm(v, d); return v > 0 && +s !== 0 ? '+' + s : s; }
    var a = api.slider({ id: 'mj-geo-mohr-sense-s1', label: 'σ₁', min: 20, max: 150, step: 1, value: st.s1, format: function (v) { return fm(v, 0) + ' MPa'; },
      onInput: function (v) { st.s1 = v; if (st.s3 > v) b.set(v); draw(); } });
    var b = api.slider({ id: 'mj-geo-mohr-sense-s3', label: 'σ₃', min: -20, max: 100, step: 1, value: st.s3, format: function (v) { return fm(v, 0) + ' MPa'; },
      onInput: function (v) { st.s3 = v; if (st.s1 < v) a.set(v); draw(); } });
    var c = api.slider({ id: 'mj-geo-mohr-sense-th', label: '법선 각 θ', min: -90, max: 90, step: 1, value: st.th, format: function (v) { return sg(v, 0) + '°'; }, onInput: function (v) { st.th = v; draw(); } });
    var g = api.group();
    var bh = api.button('σ₁ 을 가로로', function () { dir(false); }, { toggle: true, pressed: true, parent: g });
    var bv = api.button('σ₁ 을 세로로', function () { dir(true); }, { toggle: true, pressed: false, parent: g });
    function dir(v) { st.vert = v; bh.setAttribute('aria-pressed', v ? 'false' : 'true'); bv.setAttribute('aria-pressed', v ? 'true' : 'false'); draw(); }
    api.button('예제 6의 값', function () { a.set(100); b.set(40); c.set(60); dir(true); }, { parent: g });

    function calc() {
      var t2 = 2 * st.th * Math.PI / 180, m = (st.s1 + st.s3) / 2, r = (st.s1 - st.s3) / 2;
      var tau = r * Math.sin(t2); if (Math.abs(tau) < 1e-9) tau = 0;
      return { m: m, r: r, sn: m + r * Math.cos(t2), tau: tau, beta: 90 - Math.abs(st.th) };
    }
    function word(x, y) {   // 화면에서 본 방향(수학 좌표, y 위)
      var h = Math.abs(x) < 0.05 ? '' : (x < 0 ? '왼쪽' : '오른쪽'), v = Math.abs(y) < 0.05 ? '' : (y > 0 ? '위' : '아래');
      return h && v ? h + ' ' + v + '로' : h ? h + '으로' : v + '로';
    }
    function txt(s, x, y, col, al, bold, size) { ctx.font = (bold ? '600 ' : '') + (size || 13) + 'px ' + T.fontBody; ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.fillText(s, x, y); }
    function ln(x1, y1, x2, y2, col, w, dash) { ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); ctx.setLineDash([]); }
    function arrow(x1, y1, x2, y2, col, w) {
      var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = 7 + w * 1.6;
      ln(x1, y1, x2 - ux * h * 0.8, y2 - uy * h * 0.8, col, w);
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * h - uy * h * 0.45, y2 - uy * h + ux * h * 0.45); ctx.lineTo(x2 - ux * h + uy * h * 0.45, y2 - uy * h - ux * h * 0.45); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
    }
    function arc(x, y, r, d0, d1, col, w, dash) { ctx.setLineDash(dash || []); ctx.beginPath(); ctx.arc(x, y, r, -d0 * Math.PI / 180, -d1 * Math.PI / 180, d1 > d0); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); ctx.setLineDash([]); }

    function draw() {
      if (!cv.w) return;
      T = api.tokens(); var w = cv.w, h = cv.h, nar = w < 620, R = calc();
      ctx.clearRect(0, 0, w, h);
      var A = nar ? { x: 0, y: 0, w: w, h: h / 2 } : { x: 0, y: 0, w: w * 0.44, h: h }, B = nar ? { x: 0, y: h / 2, w: w, h: h / 2 } : { x: w * 0.44, y: 0, w: w * 0.56, h: h };
      [A, B].forEach(function (p) { ctx.fillStyle = T.figPaper; ctx.fillRect(p.x + 4, p.y + 4, p.w - 8, p.h - 8); ctx.strokeStyle = T.figLine; ctx.lineWidth = 1; ctx.strokeRect(p.x + 4, p.y + 4, p.w - 8, p.h - 8); });
      // ── 실제 공간
      txt('실제 공간', A.x + 14, A.y + 24, T.figInk, 'left', true, 14);
      var H = Math.min(A.w * 0.23, A.h * 0.25), cx = A.x + A.w / 2, cy = A.y + A.h * 0.46;
      var p0 = st.vert ? 90 : 0, na = (p0 + st.th) * Math.PI / 180, n = [Math.cos(na), Math.sin(na)], s = [-n[1], n[0]];
      function S(q) { return [cx + q[0], cy - q[1]]; }
      function half(sign, col) {   // n 의 sign 쪽 반
        var P = [[-H, -H], [H, -H], [H, H], [-H, H]], o = [];
        P.forEach(function (p, i) { var q = P[(i + 1) % 4], da = sign * (p[0] * n[0] + p[1] * n[1]), db = sign * (q[0] * n[0] + q[1] * n[1]); if (da >= 0) o.push(p); if (da * db < 0) { var k = da / (da - db); o.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]); } });
        ctx.beginPath(); o.forEach(function (p, i) { var q = S(p); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
      }
      half(1, T.figSoftAmber); half(-1, T.figSoftBlue);
      ctx.strokeStyle = T.figInk; ctx.lineWidth = 1.5; ctx.strokeRect(cx - H, cy - H, 2 * H, 2 * H);
      var L = Math.min(H / Math.max(1e-9, Math.abs(s[0])), H / Math.max(1e-9, Math.abs(s[1]))), p1 = S([s[0] * L, s[1] * L]), p2 = S([-s[0] * L, -s[1] * L]);
      ln(p1[0], p1[1], p2[0], p2[1], T.figRed, 3);
      // 누르는 화살표(인장이면 바깥쪽). 길이는 크기에 비례
      [[p0, st.s1, 'σ₁'], [p0 + 90, st.s3, 'σ₃']].forEach(function (q) {
        var d = [Math.round(Math.cos(q[0] * Math.PI / 180)), Math.round(Math.sin(q[0] * Math.PI / 180))], len = 10 + Math.abs(q[1]) / 150 * H * 0.6;
        [1, -1].forEach(function (k) {
          var i = S([k * d[0] * (H + 5), k * d[1] * (H + 5)]), o = S([k * d[0] * (H + 5 + len), k * d[1] * (H + 5 + len)]);
          if (q[1] > 0) arrow(o[0], o[1], i[0], i[1], T.figInk, 3); else if (q[1] < 0) arrow(i[0], i[1], o[0], o[1], T.figInk, 3);
          if (k * (d[0] + d[1]) > 0) { if (d[0]) txt(q[2], o[0] + 5, o[1] + 5, T.figInk, 'left', true, 14); else txt(q[2], o[0] + 9, o[1] + 10, T.figInk, 'left', true, 14); }
        });
      });
      var ax = S([Math.cos(p0 * Math.PI / 180) * H, Math.sin(p0 * Math.PI / 180) * H]); ln(cx, cy, ax[0], ax[1], T.figMuted, 1.3, [5, 4]);
      var nt = S([n[0] * H * 0.86, n[1] * H * 0.86]); arrow(cx, cy, nt[0], nt[1], T.figAccent, 2.4); var ns = st.th < 0 ? -13 : 13, nl = S([n[0] * H * 0.78 + s[0] * ns, n[1] * H * 0.78 + s[1] * ns]); txt('n', nl[0], nl[1] + 5, T.figAccent, 'center', true, 15);
      if (Math.abs(st.th) > 2) { [H * 0.36, H * 0.36 + 3].forEach(function (r) { arc(cx, cy, r, p0, p0 + st.th, T.figGreen, 1.6); });
        if (Math.abs(st.th) > 14) { var m = (p0 + st.th / 2) * Math.PI / 180, q = S([Math.cos(m) * H * 0.52, Math.sin(m) * H * 0.52]); txt('θ', q[0], q[1] + 5, T.figGreen, 'center', true, 14); } }
      if (R.beta > 2 && R.beta < 88) {   // 면 자체와 σ₁ 의 각: 법선 반대쪽으로 잰다
        var e = st.th > 0 ? st.th - 90 : st.th + 90; arc(cx, cy, H * 0.26, p0, p0 + e, T.figViolet, 1.6, [3, 2.5]);
        if (R.beta > 14) { var mb = (p0 + e / 2) * Math.PI / 180, qb = S([Math.cos(mb) * H * 0.42, Math.sin(mb) * H * 0.42]); txt('β', qb[0], qb[1] + 5, T.figViolet, 'center', true, 14); }
      }
      // 엇갈림 반쪽 화살표: 법선 쪽 덩어리는 sign(τ)·s 로
      var hl = Math.abs(R.tau) / 85 * H * 0.6, tsg = R.tau > 0 ? 1 : -1, sh = (st.th > 0 ? 1 : -1) * H * 0.62;   // β 호의 반대쪽으로 비켜 그린다
      if (hl > 1.5) [1, -1].forEach(function (k) {
        var o = [k * n[0] * 10 + s[0] * sh, k * n[1] * 10 + s[1] * sh], d = [k * tsg * s[0], k * tsg * s[1]], P = [o[0] - d[0] * hl, o[1] - d[1] * hl], Q = [o[0] + d[0] * hl, o[1] + d[1] * hl], hh = Math.min(13, hl * 0.9);
        var C = S([Q[0] - d[0] * hh + k * n[0] * hh * 0.55, Q[1] - d[1] * hh + k * n[1] * hh * 0.55]), p = S(P), q = S(Q);
        ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.lineTo(C[0], C[1]); ctx.strokeStyle = T.figInk; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke();
      });
      var zero = Math.abs(R.tau) < 0.05, sense = zero ? '엇갈리려 하지 않음 (주평면)' : R.tau > 0 ? '왼쪽 어긋남 (τ > 0)' : '오른쪽 어긋남 (τ < 0)';
      if (R.r < 0.05) sense = '전단 응력 없음 (모어 원이 점)';
      txt(sense, cx, A.y + A.h - 36, T.figInk, 'center', true, 14);
      txt(zero ? '전단 응력이 0' : '법선(n) 쪽 덩어리가 ' + word(tsg * s[0], tsg * s[1]) + ' 가려 한다', cx, A.y + A.h - 16, T.figMuted, 'center', false, 12.5);
      // ── 모어 원
      txt('모어 원 (단위 MPa)', B.x + 14, B.y + 24, T.figInk, 'left', true, 14);
      var x0 = -30, x1 = 165, k = Math.min((B.w - 34) / (x1 - x0), (B.h - 76) / 178), ox = B.x + (B.w - (x1 - x0) * k) / 2 - x0 * k, oy = B.y + B.h / 2 + 4;
      function M(u, v) { return [ox + u * k, oy - v * k]; }
      var q1 = M(x0, 0), q2 = M(x1, 0); arrow(q1[0], q1[1], q2[0], q2[1], T.figInk, 1.2); q1 = M(0, -87); q2 = M(0, 89); arrow(q1[0], q1[1], q2[0], q2[1], T.figInk, 1.2);
      [50, 100, 150].forEach(function (v) { var q = M(v, 0); ln(q[0], q[1] - 3, q[0], q[1] + 3, T.figInk, 1); txt(String(v), q[0], q[1] + 16, T.figMuted, 'center', false, 11.5); });
      [50, -50].forEach(function (v) { var q = M(0, v); ln(q[0] - 3, q[1], q[0] + 3, q[1], T.figInk, 1); txt(fm(v, 0), q[0] - 6, q[1] + 4, T.figMuted, 'right', false, 11.5); });
      q2 = M(x1, 0); txt('σₙ', q2[0], q2[1] - 9, T.figInk, 'right', true, 13); q2 = M(0, 89); txt('τ', q2[0] + 8, q2[1] + 10, T.figInk, 'left', true, 14);
      txt('위쪽 반: 왼쪽 어긋남', B.x + B.w - 14, B.y + 44, T.figMuted, 'right', false, 12); txt('아래쪽 반: 오른쪽 어긋남', B.x + B.w - 14, B.y + B.h - 16, T.figMuted, 'right', false, 12);
      var C0 = M(R.m, 0), rr = R.r * k, P1 = M(R.sn, R.tau);
      ctx.beginPath(); ctx.arc(C0[0], C0[1], rr, 0, 2 * Math.PI); ctx.strokeStyle = T.figBlue; ctx.lineWidth = 2.2; ctx.stroke();
      [[st.s3, 'σ₃', 'right', -7], [st.s1, 'σ₁', 'left', 7]].forEach(function (q) { var z = M(q[0], 0); ctx.beginPath(); ctx.arc(z[0], z[1], 3.5, 0, 7); ctx.fillStyle = T.figInk; ctx.fill(); txt(q[1], z[0] + q[3], z[1] - 7, T.figInk, q[2], true, 13); });
      ln(C0[0], C0[1], P1[0], P1[1], T.figAccent, 2); ln(P1[0], P1[1], P1[0], oy, T.figMuted, 1, [4, 3]);
      if (Math.abs(st.th) > 2 && rr > 14) { var ra = Math.min(rr * 0.4, 24); [ra, ra + 3].forEach(function (r) { arc(C0[0], C0[1], r, 0, 2 * st.th, T.figGreen, 1.6); });
        if (rr > 34) { var mm = st.th * Math.PI / 180, z2 = [C0[0] + Math.cos(mm) * (ra + 16), C0[1] - Math.sin(mm) * (ra + 16)]; txt('2θ', z2[0], z2[1] + 5, T.figGreen, 'center', true, 13); } }
      ctx.beginPath(); ctx.arc(P1[0], P1[1], 6, 0, 2 * Math.PI); ctx.fillStyle = T.figRed; ctx.fill();
      rA.set(sg(st.th, 0) + '°, ' + fm(R.beta, 0) + '°, ' + sg(2 * st.th, 0) + '°');
      rS.set(fm(R.sn) + ' MPa' + (R.sn < -0.05 ? '(인장)' : '') + ', ' + sg(R.tau) + ' MPa');
      rG.set(sense);
    }
    api.onResize(draw); draw();
  },
});
